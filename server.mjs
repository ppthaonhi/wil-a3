import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { configuredConsultationService } from './consultation.mjs';

const files = new Map([
  ['index.html', 'text/html; charset=utf-8'],
  ['style.css', 'text/css; charset=utf-8'],
  ['VNMuseo-500.woff', 'font/woff'],
  ['Museo500-Regular-webfont.woff2', 'font/woff2'],
  ['content.js', 'text/javascript; charset=utf-8'],
  ['app.js', 'text/javascript; charset=utf-8'],
  ['hero.svg', 'image/svg+xml'],
  ['mascot-bow.webp', 'image/webp'],
  ['mascot-polo.webp', 'image/webp'],
  ['mascot-bow-wave.webp', 'image/webp'],
  ['mascot-polo-wave.webp', 'image/webp'],
  ['mascot-irises.webp', 'image/webp'],
  ['plan-renewal-mascot.webp', 'image/webp'],
  ['plan-departure-mascot.webp', 'image/webp'],
  ['rmit-global-mobility.svg', 'image/svg+xml'],
  ['narration.mp3', 'audio/mpeg']
]);

export function createMobilityServer(consultation = configuredConsultationService()) {
  const server = createServer((request, response) => {
    const pathname = new URL(request.url, 'http://localhost').pathname;
    if (pathname === '/api/planner/answer') {
      import('./planner-ai/answer.mjs')
        .then(({handlePlanner}) => handlePlanner(request, response))
        .catch(() => { if (!response.headersSent) response.writeHead(503); response.end(); });
      return;
    }
    if (pathname === '/api/consultation/forum-suggestions') return consultation.handle(request, response, pathname);
    if (!['GET', 'HEAD'].includes(request.method)) return response.writeHead(405).end();
    if (/^\/(contact|status)\/?$/.test(pathname)) {
      const params = new URL(request.url, 'http://localhost').searchParams;
      const oldStatusPage = pathname.startsWith('/status');
      params.set('page', 'contact');
      if (oldStatusPage) params.delete('reference');
      return response.writeHead(302, {Location: '/?' + params.toString() + (oldStatusPage ? '#staff-support-portal' : '')}).end();
    }
    const name = pathname === '/' ? 'index.html' : pathname.slice(1);
    if (!files.has(name)) return response.writeHead(404).end();
    const path = fileURLToPath(new URL('./docs/' + name, import.meta.url));
    const { size } = statSync(path);
    const headers = {'Content-Type': files.get(name), 'Accept-Ranges': 'bytes'};
    const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.range || '');
    const start = range ? Number(range[1]) : 0;
    const end = range?.[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
    if (start > end) return response.writeHead(416, {'Content-Range': `bytes */${size}`}).end();
    if (range) headers['Content-Range'] = `bytes ${start}-${end}/${size}`;
    headers['Content-Length'] = end - start + 1;
    response.writeHead(range ? 206 : 200, headers);
    if (request.method === 'HEAD') return response.end();
    createReadStream(path, {start, end}).pipe(response);
  });
  server.on('close', () => { void consultation.close(); });
  return server;
}

if (import.meta.main) createMobilityServer().listen(Number(process.env.APP_PORT || 3000), '0.0.0.0');
