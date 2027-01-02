import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  applySeoToHtml,
  buildImageSitemapXml,
  buildRobotsTxt,
  buildSitemapXml,
  collectAllImages,
  normalizeOrigin,
} from './seo.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.join(__dirname, 'dist');

const EXCLUDED_FILES = new Set([
  'server.js',
  'build.js',
  'seo.js',
  'package.json',
  'package-lock.json',
  'vercel.json',
  'paystack links doc.txt',
]);

const STATIC_EXTS = new Set([
  '.html',
  '.css',
  '.js',
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.gif',
  '.svg',
  '.ico',
  '.otf',
  '.ttf',
  '.woff',
  '.woff2',
  '.mp4',
  '.webmanifest',
]);

const SEO_HTML_PAGES = new Map([
  ['index.html', '/'],
  ['about.html', '/about.html'],
  ['hall-of-fame.html', '/hall-of-fame.html'],
  ['volunteer.html', '/volunteer.html'],
  ['sponsor.html', '/sponsor.html'],
]);

const ALLOWED_EXTRA_FILES = new Set([
  'firebase-applet-config.json',
]);

function resolveBuildOrigin() {
  const candidates = [
    process.env.SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_URL,
    process.env.APP_URL,
  ];
  for (const candidate of candidates) {
    const normalized = normalizeOrigin(candidate);
    if (normalized) return normalized;
  }
  return '';
}

function copyDirRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

const origin = resolveBuildOrigin();
const allImages = collectAllImages(__dirname);

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

// Copy allowed root files
for (const entry of fs.readdirSync(__dirname, { withFileTypes: true })) {
  if (entry.isDirectory() || entry.name.startsWith('.')) continue;
  if (EXCLUDED_FILES.has(entry.name)) continue;
  const ext = path.extname(entry.name).toLowerCase();
  if (!STATIC_EXTS.has(ext) && !ALLOWED_EXTRA_FILES.has(entry.name)) continue;

  const srcPath = path.join(__dirname, entry.name);
  const destPath = path.join(distDir, entry.name);

  if (SEO_HTML_PAGES.has(entry.name)) {
    const html = fs.readFileSync(srcPath, 'utf8');
    fs.writeFileSync(destPath, applySeoToHtml(html, origin, SEO_HTML_PAGES.get(entry.name)), 'utf8');
  } else {
    fs.copyFileSync(srcPath, destPath);
  }
}

// Copy static asset directories
copyDirRecursive(path.join(__dirname, 'img'), path.join(distDir, 'img'));
copyDirRecursive(path.join(__dirname, 'fonts'), path.join(distDir, 'fonts'));

// Generate static SEO discovery files for Vercel / static hosting
fs.writeFileSync(path.join(distDir, 'robots.txt'), buildRobotsTxt(origin), 'utf8');
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), buildSitemapXml(origin, allImages), 'utf8');
fs.writeFileSync(path.join(distDir, 'image-sitemap.xml'), buildImageSitemapXml(origin, allImages), 'utf8');

console.log(`Built dist/ (${allImages.length} images indexed${origin ? `, origin: ${origin}` : ''})`);
