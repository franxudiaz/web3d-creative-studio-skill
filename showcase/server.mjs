import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 5174);
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
};

const GHOST_UPSTREAM = 'https://halloween.filipzrnzevic.com';
const ghostCache = new Map();

async function handleGhostProxy(req, res, urlPath) {
  const sub = urlPath.replace(/^\/proxy\/spectral-ghost\/?/, '');
  const targetUrl = `${GHOST_UPSTREAM}/${sub}`;
  try {
    let entry = ghostCache.get(targetUrl);
    if (!entry) {
      const upstream = await fetch(targetUrl);
      const buf = Buffer.from(await upstream.arrayBuffer());
      const contentType = upstream.headers.get('content-type') || 'application/octet-stream';
      entry = { status: upstream.status, contentType, buf };
      if (upstream.ok) ghostCache.set(targetUrl, entry);
    }

    let body = entry.buf;
    if (sub === '' || sub === 'index.html') {
      let html = body.toString('utf8');
      html = html.replace(
        '</head>',
        '<style>.occasion,.study-link{display:none!important}</style></head>'
      );
      body = Buffer.from(html, 'utf8');
    } else if (sub === 'script.js') {
      let js = body.toString('utf8');
      js = js.replace(
        'const LINES = ["VEIL OF DUST", "TRAIL OF ASH", "HEART OF ICE"];',
        'const LINES = ["FRANXU,", "MAKE IT", "EASY"];'
      );
      body = Buffer.from(js, 'utf8');
    }

    res.writeHead(entry.status, {
      'Content-Type': entry.contentType,
      'Cache-Control': 'no-store',
    });
    res.end(body);
  } catch (err) {
    res.writeHead(502, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Upstream proxy error: ' + String(err?.message || err));
  }
}

http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  if (urlPath === '/proxy/spectral-ghost') {
    res.writeHead(302, { Location: '/proxy/spectral-ghost/' });
    res.end();
    return;
  }
  if (urlPath.startsWith('/proxy/spectral-ghost/')) {
    handleGhostProxy(req, res, urlPath);
    return;
  }

  const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const full = path.join(__dirname, rel);
  if (!full.startsWith(__dirname) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
    return;
  }
  const ext = path.extname(full).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': 'no-store',
  });
  fs.createReadStream(full).pipe(res);
}).listen(PORT, '127.0.0.1', () => {
  console.log(`Web3D Creative Studio Showcase listo en http://localhost:${PORT}/`);
});
