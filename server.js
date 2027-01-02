import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  applySeoToHtml,
  buildImageSitemapXml,
  buildRobotsTxt,
  buildSitemapXml,
  collectAllImages,
  IMAGE_EXTS,
} from './seo.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.set('trust proxy', true);

// Do not expose server internals, build scripts, or package metadata over HTTP
const BLOCKED_PATHS = new Set([
  '/server.js',
  '/build.js',
  '/seo.js',
  '/package.json',
  '/package-lock.json',
  '/vercel.json',
  '/firebase-blueprint.json',
  '/firestore.rules',
  '/draft_firestore.rules',
  '/firestore.rules.test.ts',
  '/security_spec.md',
  '/eslint.config.js',
]);

function getBaseUrl(req) {
  const forwardedHost = req.get('x-forwarded-host');
  const host = (forwardedHost ? forwardedHost.split(',')[0].trim() : req.get('host')) || '';
  const isLocal = !host || /^localhost(?::|$)|^127\./.test(host);
  if (!isLocal) {
    return `https://${host}`;
  }
  if (process.env.APP_URL) {
    return process.env.APP_URL.replace(/\/+$/, '');
  }
  const forwardedProto = req.get('x-forwarded-proto');
  const proto = (forwardedProto ? forwardedProto.split(',')[0].trim() : req.protocol) || 'http';
  return `${proto}://${host || `localhost:${PORT}`}`;
}

const ALL_IMAGES = collectAllImages(__dirname);

function serveHtmlWithSeo(req, res, fileName, canonicalPath) {
  const filePath = path.join(__dirname, fileName);
  fs.readFile(filePath, 'utf8', (err, html) => {
    if (err) {
      return res.status(404).end();
    }
    res.set('Content-Type', 'text/html; charset=utf-8');
    res.set('X-Robots-Tag', 'index, follow, max-image-preview:large');
    res.send(applySeoToHtml(html, getBaseUrl(req), canonicalPath));
  });
}

app.use((req, res, next) => {
  const normalized = path.posix.normalize(req.path).toLowerCase();
  if (BLOCKED_PATHS.has(normalized) || path.posix.basename(normalized).startsWith('.')) {
    return res.status(404).end();
  }
  next();
});

app.get('/favicon.jpeg', (req, res) => {
  res.set('Content-Type', 'image/jpeg');
  res.set('Cache-Control', 'public, max-age=86400');
  res.set('Access-Control-Allow-Origin', '*');
  res.sendFile(path.join(__dirname, 'favicon.jpeg'));
});

app.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(buildRobotsTxt(getBaseUrl(req)));
});

app.get('/sitemap.xml', (req, res) => {
  res.set('Content-Type', 'application/xml; charset=utf-8');
  res.send(buildSitemapXml(getBaseUrl(req), ALL_IMAGES));
});

app.get('/image-sitemap.xml', (req, res) => {
  res.set('Content-Type', 'application/xml; charset=utf-8');
  res.send(buildImageSitemapXml(getBaseUrl(req), ALL_IMAGES));
});

app.get('/manifest.webmanifest', (req, res) => {
  res.set('Content-Type', 'application/manifest+json; charset=utf-8');
  res.sendFile(path.join(__dirname, 'manifest.webmanifest'));
});

const HTML_ROUTES = [
  [['/', '/index.html'], 'index.html', '/'],
  [['/about', '/about.html'], 'about.html', '/about.html'],
  [['/hall-of-fame', '/hall-of-fame.html'], 'hall-of-fame.html', '/hall-of-fame.html'],
  [['/volunteer', '/volunteer.html'], 'volunteer.html', '/volunteer.html'],
  [['/sponsor', '/sponsor.html'], 'sponsor.html', '/sponsor.html'],
];

for (const [paths, file, canonical] of HTML_ROUTES) {
  app.get(paths, (req, res) => serveHtmlWithSeo(req, res, file, canonical));
}

app.use(
  express.static(__dirname, {
    extensions: ['html'],
    setHeaders: (res, filePath) => {
      if (IMAGE_EXTS.has(path.extname(filePath).toLowerCase())) {
        res.set('Cache-Control', 'public, max-age=86400');
        res.set('Access-Control-Allow-Origin', '*');
      }
    },
  })
);

app.get('*', (req, res) => {
  if (path.extname(req.path)) {
    return res.status(404).end();
  }
  serveHtmlWithSeo(req, res, 'index.html', '/');
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
