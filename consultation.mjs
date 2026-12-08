import { createHash, randomBytes } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const emailPattern = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const requestKeyPattern = /^[a-f0-9-]{36}$/i;
const referencePattern = /^GM-[0-9A-F]{16}$/;
const topics = {
  renew: ['Gia hạn giấy phép lao động, visa hoặc TRC', 'Work permit, visa or TRC renewal'],
  exit: ['Visa xuất cảnh hoặc chuyến bay hồi hương', 'Exit visa or repatriation flight']
};
export const demoConsultationRecipient = 's3967528@rmit.edu.vn';
const tenMinutes = 10 * 60_000;
const retryDelays = [60_000, 5 * 60_000, 15 * 60_000, 30 * 60_000];
const maxMailAge = 20 * 60 * 60_000;
const maxImageBytes = 3 * 1024 * 1024;
const maxImageBase64Length = Math.ceil(maxImageBytes / 3) * 4;
const maxRequestBytes = maxImageBase64Length + 16_384;
const imageTypes = new Map([
  ['image/jpeg', { extension: 'jpg', matches: bytes => bytes.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff])) }],
  ['image/png', { extension: 'png', matches: bytes => bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) }],
  ['image/webp', { extension: 'webp', matches: bytes => bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP' }]
]);

function respond(response, status, payload) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  response.end(JSON.stringify(payload));
}

async function readJson(request, maxBytes = 8192) {
  const site = request.headers['sec-fetch-site'];
  if (request.headers['content-type']?.split(';')[0] !== 'application/json'
    || (site && site !== 'same-origin' && site !== 'none')) {
    throw Object.assign(new Error('invalid'), { status: 403 });
  }
  let size = 0;
  const chunks = [];
  for await (const chunk of request) {
    size += chunk.length;
    if (size > maxBytes) throw Object.assign(new Error('invalid'), { status: 413 });
    chunks.push(chunk);
  }
  const body = JSON.parse(Buffer.concat(chunks).toString());
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new SyntaxError('invalid');
  return body;
}

function validEmail(value) {
  return typeof value === 'string' && value.length <= 200 && emailPattern.test(value);
}

function validDate(value) {
  if (value === '') return true;
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const epoch = Date.parse(value + 'T00:00:00Z');
  return Number.isFinite(epoch) && new Date(epoch).toISOString().slice(0, 10) === value;
}

function imageAttachment(image) {
  const format = imageTypes.get(image?.type);
  const content = image?.content;
  if (!format || typeof content !== 'string' || content.length > maxImageBase64Length) return;
  const bytes = Buffer.from(content, 'base64');
  if (bytes.length > maxImageBytes || bytes.toString('base64') !== content || !format.matches(bytes)) return;
  return { filename: 'consultation-image.' + format.extension, content };
}

function emailMessages(data, reference, recipient, sender, statusUrl) {
  const topic = topics[data.topic][data.language === 'en' ? 1 : 0];
  const team = {
    from: sender,
    to: [recipient],
    reply_to: data.email,
    subject: '[Demo] Global Mobility consultation request · ' + reference,
    text: [
      'Consultation request / Yêu cầu tư vấn',
      'Reference / Mã yêu cầu: ' + reference,
      'Name / Họ và tên: ' + data.name,
      'Work email / Email công việc: ' + data.email,
      'Topic / Nội dung: ' + topic,
      ...(data.date ? ['Preferred date / Ngày mong muốn: ' + data.date] : []),
      ...(data.details ? ['', 'Details / Mô tả vấn đề:', data.details] : []),
      '',
      'Please reply to the requester to arrange a time.'
    ].join('\n'),
    ...(data.attachment ? { attachments: [data.attachment] } : {})
  };
  const trackingUrl = statusUrl ? new URL(statusUrl) : null;
  if (trackingUrl) trackingUrl.searchParams.set('reference', reference);
  const confirmation = {
    from: sender,
    to: [data.email],
    reply_to: recipient,
    subject: (data.language === 'en' ? '[Demo] Consultation request received · ' : '[Demo] Đã nhận yêu cầu tư vấn · ') + reference,
    text: (data.language === 'en'
      ? ['Your request was sent to the demo consultation mailbox.', 'Reference: ' + reference, 'Topic: ' + topic,
        ...(data.date ? ['Preferred date: ' + data.date] : []),
        '', 'This email acknowledges the demo request.',
        ...(trackingUrl ? ['Check request status: ' + trackingUrl] : ['Use your reference and work email on the website’s status page.'])]
      : ['Yêu cầu của bạn đã được gửi đến hộp thư tư vấn demo.', 'Mã yêu cầu: ' + reference, 'Nội dung: ' + topic,
        ...(data.date ? ['Ngày mong muốn: ' + data.date] : []),
        '', 'Email này xác nhận đã gửi yêu cầu demo.',
        ...(trackingUrl ? ['Tra cứu trạng thái: ' + trackingUrl] : ['Dùng mã yêu cầu và email công việc để tra cứu trên website.'])]).join('\n')
  };
  return [team, confirmation];
}

export function createConsultationService({ directory, recipient, sender, statusUrl, sendEmail }) {
  const enabled = Boolean(sendEmail && validEmail(recipient) && sender);
  mkdirSync(directory, { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(join(directory, 'requests.sqlite'), { enableForeignKeyConstraints: true });
  db.exec(`
    PRAGMA busy_timeout = 3000;
    CREATE TABLE IF NOT EXISTS requests (
      reference TEXT PRIMARY KEY, request_key TEXT NOT NULL UNIQUE, email TEXT NOT NULL, created_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS requests_created ON requests(created_at);
    CREATE INDEX IF NOT EXISTS requests_email_created ON requests(email, created_at);
    CREATE TABLE IF NOT EXISTS forum_suggestions (
      request_key TEXT PRIMARY KEY, digest TEXT NOT NULL, created_at INTEGER NOT NULL, sent INTEGER NOT NULL DEFAULT 0
    );
    CREATE INDEX IF NOT EXISTS forum_suggestions_created ON forum_suggestions(created_at);
    CREATE TABLE IF NOT EXISTS outbox (
      reference TEXT REFERENCES requests(reference), kind TEXT CHECK(kind IN ('team','confirmation')),
      payload TEXT NOT NULL, attempts INTEGER NOT NULL DEFAULT 0, due_at INTEGER NOT NULL,
      accepted_at INTEGER, failed INTEGER NOT NULL DEFAULT 0,
      PRIMARY KEY(reference, kind)
    );
  `);

  const existing = db.prepare('SELECT reference, email FROM requests WHERE request_key = ?');
  const insertRequest = db.prepare('INSERT INTO requests VALUES (?, ?, ?, ?)');
  const insertMail = db.prepare('INSERT INTO outbox(reference, kind, payload, due_at) VALUES (?, ?, ?, ?)');
  const byReference = db.prepare('SELECT created_at FROM requests WHERE reference = ? AND email = ?');
  const recent = db.prepare('SELECT COUNT(*) AS count FROM requests WHERE created_at > ?');
  const recentEmail = db.prepare('SELECT COUNT(*) AS count FROM requests WHERE email = ? AND created_at > ?');
  const mailStatus = db.prepare('SELECT kind, accepted_at AS accepted, failed FROM outbox WHERE reference = ?');
  const expireMail = db.prepare(`
    UPDATE outbox SET failed = 1, payload = '' WHERE accepted_at IS NULL AND failed = 0
    AND reference IN (SELECT reference FROM requests WHERE created_at <= ?)
  `);
  const nextMail = db.prepare(`
    SELECT o.reference, o.kind, o.payload, o.attempts FROM outbox o
    WHERE o.accepted_at IS NULL AND o.failed = 0 AND o.due_at <= ?
    AND (o.kind = 'team' OR EXISTS (
      SELECT 1 FROM outbox team WHERE team.reference = o.reference AND team.kind = 'team' AND team.accepted_at IS NOT NULL
    ))
    ORDER BY o.due_at, o.kind LIMIT 1
  `);
  const claim = db.prepare(`
    UPDATE outbox SET attempts = attempts + 1, due_at = ?
    WHERE reference = ? AND kind = ? AND attempts = ? AND failed = 0 AND accepted_at IS NULL
  `);
  const complete = db.prepare('UPDATE outbox SET accepted_at = ?, payload = ? WHERE reference = ? AND kind = ?');
  const retry = db.prepare(`
    UPDATE outbox SET due_at = ?, failed = ?, payload = CASE WHEN ? THEN '' ELSE payload END
    WHERE reference = ? AND kind = ?
  `);

  let running;
  function flush() {
    if (!enabled || running) return running;
    running = (async () => {
      expireMail.run(Date.now() - maxMailAge);
      while (true) {
        const now = Date.now();
        const item = nextMail.get(now);
        if (!item) break;
        if (!claim.run(now + 60_000, item.reference, item.kind, item.attempts).changes) continue;
        try {
          await sendEmail(JSON.parse(item.payload), `consultation/${item.reference}/${item.kind}`);
          complete.run(Date.now(), '', item.reference, item.kind);
        } catch (error) {
          const delay = retryDelays[item.attempts];
          const failed = error.permanent || !delay ? 1 : 0;
          retry.run(Date.now() + (delay || 0), failed, failed, item.reference, item.kind);
          console.error('Consultation email attempt failed:', item.kind, error.status || error.name);
        }
      }
    })().catch(error => console.error('Consultation queue failed:', error.code || error.name))
      .finally(() => { running = undefined; });
    return running;
  }

  const interval = enabled ? setInterval(flush, 5000).unref() : null;
  if (enabled) setImmediate(flush);

  const pendingSuggestions = new Map();
  async function sendSuggestion(body, response) {
    const question = typeof body.question === 'string' ? body.question.trim() : '';
    if (!question || question.length > 600 || !/[\p{L}\p{N}]/u.test(question) || (typeof body.requestKey !== 'string' || !requestKeyPattern.test(body.requestKey))) {
      return respond(response, 400, { error: 'faqSuggestRequired' });
    }
    if (!question.endsWith('?')) return respond(response, 400, { error: 'faqSuggestPunctuation' });
    if (!enabled) return respond(response, 503, { error: 'faqSendError' });

    const key = body.requestKey;
    const digest = createHash('sha256').update(question).digest('hex');
    const now = Date.now();
    db.prepare('DELETE FROM forum_suggestions WHERE created_at < ?').run(now - 86400000);
    const record = db.prepare('SELECT digest, sent FROM forum_suggestions WHERE request_key = ?').get(key);
    if (record && record.digest !== digest) return respond(response, 409, { error: 'faqSendError' });
    if (record?.sent) return respond(response, 200, { sent: true });
    if (!record) {
      const inserted = db.prepare(`INSERT INTO forum_suggestions (request_key, digest, created_at)
        SELECT ?, ?, ? WHERE (SELECT count(*) FROM forum_suggestions WHERE created_at > ?) < 60`
      ).run(key, digest, now, now - tenMinutes);
      if (!inserted.changes) return respond(response, 429, { error: 'faqSendLimited' });
    }

    if (!pendingSuggestions.has(key)) {
      const delivery = Promise.resolve().then(() => sendEmail({
        from: sender, to: [demoConsultationRecipient],
        subject: 'RMIT Global Mobility · Đề xuất câu hỏi mới',
        text: ['Chào bạn,', '', 'Có người vừa đề xuất một câu hỏi cho mục Hỏi đáp trên website RMIT Global Mobility.',
          '', question, '', 'Bạn có thể xem xét câu hỏi này khi cập nhật mục Hỏi đáp.'].join('\n')
      }, 'forum-suggestion/' + key)).then(() => {
        db.prepare('UPDATE forum_suggestions SET sent = 1 WHERE request_key = ?').run(key);
      }).finally(() => pendingSuggestions.delete(key));
      pendingSuggestions.set(key, delivery);
    }
    try {
      await pendingSuggestions.get(key);
      return respond(response, 200, { sent: true });
    } catch {
      return respond(response, 502, { error: 'faqSendError' });
    }
  }

  async function handle(request, response, path) {
    if (path === '/api/consultation/config' && request.method === 'GET') {
      return respond(response, 200, { enabled, detailsAndImage: true, forumSuggestions: enabled });
    }
    if (request.method !== 'POST') return respond(response, 404, { error: 'consultationServerError' });
    try {
      const body = await readJson(request, path === '/api/consultation/requests' ? maxRequestBytes : undefined);
      if (path === '/api/consultation/forum-suggestions') return await sendSuggestion(body, response);
      const emailInput = typeof body.email === 'string' ? body.email.trim() : '';
      if (!validEmail(emailInput)) return respond(response, 400, { error: 'consultationInvalid' });
      const email = emailInput.toLowerCase();

      if (path === '/api/consultation/status') {
        const reference = typeof body.reference === 'string' ? body.reference.trim().toUpperCase() : '';
        if (!referencePattern.test(reference)) return respond(response, 400, { error: 'consultationInvalid' });
        const row = byReference.get(reference, email);
        if (!row) return respond(response, 404, { error: 'consultationNotFound' });
        const mail = Object.fromEntries(mailStatus.all(reference).map(job => [job.kind, job]));
        const stage = job => job.accepted ? 'accepted' : job.failed ? 'failed' : 'pending';
        return respond(response, 200, {
          reference,
          createdAt: row.created_at,
          team: stage(mail.team),
          confirmation: mail.team.failed ? 'blocked' : stage(mail.confirmation)
        });
      }

      if (path !== '/api/consultation/requests') return respond(response, 404, { error: 'consultationServerError' });
      if (!enabled) return respond(response, 503, { error: 'consultationEmailUnavailable' });
      const name = typeof body.name === 'string' ? body.name.trim() : '';
      const details = body.details === undefined ? '' : body.details;
      if (!name || name.length > 100 || /[\u0000-\u001f\u007f]/.test(name)
        || typeof details !== 'string' || details.length > 2000 || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(details)
        || typeof body.topic !== 'string' || !Object.hasOwn(topics, body.topic)
        || !validDate(body.date) || typeof body.requestKey !== 'string' || !requestKeyPattern.test(body.requestKey)) {
        return respond(response, 400, { error: 'consultationInvalid' });
      }
      const attachment = imageAttachment(body.image);
      if (body.image !== undefined && !attachment) return respond(response, 400, { error: 'consultationImageInvalid' });

      const now = Date.now();
      let reference;
      db.exec('BEGIN IMMEDIATE');
      try {
        const previous = existing.get(body.requestKey);
        if (previous) {
          if (previous.email !== email) {
            db.exec('ROLLBACK');
            return respond(response, 409, { error: 'consultationInvalid' });
          }
          reference = previous.reference;
        } else {
          if (recentEmail.get(email, now - tenMinutes).count >= 3 || recent.get(now - tenMinutes).count >= 60) {
            db.exec('ROLLBACK');
            return respond(response, 429, { error: 'consultationRateLimited' });
          }
          reference = 'GM-' + randomBytes(8).toString('hex').toUpperCase();
          const data = { name, email: emailInput, topic: body.topic, date: body.date, language: body.language, details: details.trim(), attachment };
          const [team, confirmation] = emailMessages(data, reference, recipient, sender, statusUrl);
          insertRequest.run(reference, body.requestKey, email, now);
          insertMail.run(reference, 'team', JSON.stringify(team), now);
          insertMail.run(reference, 'confirmation', JSON.stringify(confirmation), now);
        }
        db.exec('COMMIT');
      } catch (error) {
        db.exec('ROLLBACK');
        throw error;
      }
      respond(response, 202, { reference });
      flush();
    } catch (error) {
      if (error instanceof SyntaxError || error.status) {
        return respond(response, error.status || 400, { error: 'consultationInvalid' });
      }
      console.error('Consultation endpoint failed:', error.code || error.name);
      respond(response, 500, { error: 'consultationServerError' });
    }
  }

  return { handle, async close() { clearInterval(interval); await running; db.close(); } };
}

export function configuredConsultationService() {
  const key = process.env.RESEND_API_KEY?.trim();
  const sender = process.env.CONSULTATION_FROM?.trim();
  const recipient = demoConsultationRecipient;
  const directory = fileURLToPath(new URL('./consultation-private/', import.meta.url));
  let statusUrl;
  if (process.env.CONSULTATION_STATUS_URL) {
    const url = new URL(process.env.CONSULTATION_STATUS_URL);
    if (url.protocol === 'https:') statusUrl = url.href;
  }

  const sendEmail = key && sender ? async (message, idempotencyKey) => {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + key,
        'Content-Type': 'application/json',
        'Idempotency-Key': idempotencyKey
      },
      body: JSON.stringify(message),
      signal: AbortSignal.timeout(15000)
    });
    if (!response.ok) {
      await response.body?.cancel();
      throw Object.assign(new Error('Mail provider rejected the request'), {
        status: response.status,
        permanent: response.status < 500 && ![408, 409, 429].includes(response.status)
      });
    }
    await response.body?.cancel();
  } : null;

  return createConsultationService({ directory, recipient, sender, statusUrl, sendEmail });
}
