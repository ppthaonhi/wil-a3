import { createHash } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const requestKeyPattern = /^[a-f0-9-]{36}$/i;
const forumSuggestionRecipient = 's3967528@rmit.edu.vn';
const tenMinutes = 10 * 60_000;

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

export function createConsultationService({ directory, sender, sendEmail }) {
  const enabled = Boolean(sendEmail && sender);
  mkdirSync(directory, { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(join(directory, 'requests.sqlite'), { enableForeignKeyConstraints: true });
  db.exec(`
    PRAGMA busy_timeout = 3000;
    CREATE TABLE IF NOT EXISTS forum_suggestions (
      request_key TEXT PRIMARY KEY, digest TEXT NOT NULL, created_at INTEGER NOT NULL, sent INTEGER NOT NULL DEFAULT 0
    );
    CREATE INDEX IF NOT EXISTS forum_suggestions_created ON forum_suggestions(created_at);
  `);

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
        from: sender, to: [forumSuggestionRecipient],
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
    if (path !== '/api/consultation/forum-suggestions' || request.method !== 'POST') {
      return respond(response, 404, { error: 'faqSendError' });
    }
    try {
      return await sendSuggestion(await readJson(request), response);
    } catch (error) {
      if (error instanceof SyntaxError || error.status) {
        return respond(response, error.status || 400, { error: 'faqSendError' });
      }
      console.error('FAQ suggestion endpoint failed:', error.code || error.name);
      return respond(response, 500, { error: 'faqSendError' });
    }
  }

  return {
    handle,
    async close() {
      await Promise.allSettled(pendingSuggestions.values());
      db.close();
    }
  };
}

export function configuredConsultationService() {
  const key = process.env.RESEND_API_KEY?.trim();
  const sender = process.env.CONSULTATION_FROM?.trim();
  const directory = fileURLToPath(new URL('./consultation-private/', import.meta.url));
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
        status: response.status
      });
    }
    await response.body?.cancel();
  } : null;

  return createConsultationService({ directory, sender, sendEmail });
}
