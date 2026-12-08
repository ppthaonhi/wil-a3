// Serve the preview while the existing consultation service continues sending mail.
import http from 'node:http';
import { loadPlanner, usesLocalModel } from './answer.mjs';
import { createMobilityServer } from '../server.mjs';

const existing = {
  handle(req,res) {
    const upstream = http.request({
      host:'127.0.0.1', port:3000, method:req.method, path:req.url,
      headers:{...req.headers, host:'127.0.0.1:3000'}, timeout:35000
    }, reply => {res.writeHead(reply.statusCode,reply.headers); reply.pipe(res);});
    upstream.on('error', () => {if (!res.headersSent) res.writeHead(502); res.end();});
    upstream.on('timeout', () => upstream.destroy());
    res.on('close', () => {if (!res.writableEnded) upstream.destroy();});
    req.pipe(upstream);
  },
  async close() {}
};
export function startPreview(port = 3104, host = '0.0.0.0') {
  const server = createMobilityServer(existing).listen(port, host);
  if (usesLocalModel) void loadPlanner().catch(() => console.error('Planner model could not be loaded.'));
  return server;
}

if (import.meta.main) startPreview();
