import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.set('trust proxy', true);

// Do not expose server internals or package metadata over HTTP
const BLOCKED_PATHS = new Set([
  '/server.js',
  '/package.json',
  '/package-lock.json',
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

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const IMAGE_METADATA = {
  'favicon.jpeg': {
    title: 'Project Resilience — Help her rebuild',
    caption: 'About Project Resilience campaign card featuring a smiling widowed mother and her daughter',
  },
  'img/family-cut.webp': {
    title: 'Widowed mother and daughter smiling together',
    caption: 'A smiling mother in a purple and orange headwrap hugged by her daughter for Project Resilience',
  },
  'img/hero-mother.jpg': {
    title: 'Project Resilience widowed mother portrait',
    caption: 'A smiling widowed mother in a purple and orange headwrap',
  },
  'img/hero-family.jpg': {
    title: 'Mother and child smiling together',
    caption: 'Project Resilience portrait celebrating family strength and healing',
  },
  'img/cut-hug.webp': {
    title: 'Mother and daughter embrace',
    caption: 'Warm embrace representing psychosocial healing and family resilience',
  },
  'img/cut-hug-bw.webp': {
    title: 'Mother and daughter monochrome portrait',
    caption: 'Black and white portrait highlighting the dignity and strength of widowed mothers',
  },
  'img/mark.jpg': {
    title: 'Project Resilience logo emblem',
    caption: 'Official logo mark of Project Resilience Nigeria',
  },
  'img/banner.jpg': {
    title: 'Project Resilience campaign banner',
    caption: 'Official Project Resilience outreach and advocacy banner',
  },
  'img/rollup.jpg': {
    title: 'Project Resilience rollup stand banner',
    caption: 'Campaign rollup banner displayed at Project Resilience events',
  },
  'img/briefing-panel.jpg': {
    title: 'Project Resilience press briefing panel',
    caption: 'Panel seated at the Project Resilience press briefing with partners and sponsors',
  },
  'img/outreach.jpg': {
    title: 'Project Resilience Widows Outreach',
    caption: 'Two women smiling beside a Project Resilience banner during community outreach',
  },
  'img/outreach-books1.jpg': {
    title: 'Six Plus One reflection workbooks session',
    caption: 'Women writing in their Six Plus One reflection workbooks under the canopy',
  },
  'img/outreach-books2.jpg': {
    title: 'Widowed mothers holding Six Plus One workbooks',
    caption: 'Widowed mothers holding their Six Plus One workbooks during the outreach',
  },
  'img/outreach-session.jpg': {
    title: 'Facilitated widow outreach session',
    caption: 'Facilitator speaking with widowed mothers holding workbooks at the outreach',
  },
  'img/team.jpg': {
    title: 'Project Resilience volunteer team',
    caption: 'Volunteers in purple Project Resilience shirts supporting widowed mothers',
  },
  'img/team6.jpg': {
    title: 'Six Project Resilience team members',
    caption: 'Six people standing in front of the Project Resilience campaign banner',
  },
  'img/women6.jpg': {
    title: 'Six women standing for Project Resilience',
    caption: 'Six women standing together in solidarity at the Project Resilience event',
  },
  'img/three.jpg': {
    title: 'Three women smiling at Project Resilience launch',
    caption: 'Three women smiling in front of the Project Resilience campaign banner',
  },
  'img/trio.jpg': {
    title: 'Three Project Resilience volunteers',
    caption: 'Three volunteers standing around the Project Resilience campaign banner',
  },
  'img/duo.jpg': {
    title: 'Two Project Resilience advocates',
    caption: 'Two advocates smiling together at a Project Resilience event',
  },
  'img/speaker.jpg': {
    title: 'Project Resilience campaign speaker',
    caption: 'A woman in a Project Resilience shirt speaking in front of the banner',
  },
  'img/prayer.jpg': {
    title: 'Opening prayer at Project Resilience launch',
    caption: 'Guests standing with heads bowed in prayer at the Project Resilience launch',
  },
  'img/handshake.jpg': {
    title: 'Institutional partnership handshake',
    caption: 'An officer and a Project Resilience representative shaking hands',
  },
  'img/officers.jpg': {
    title: 'Stakeholder engagement with officers',
    caption: 'Two officers standing with a Project Resilience representative in a red suit',
  },
  'img/visit1.jpg': {
    title: 'Federal Road Safety advocacy visit',
    caption: 'A Project Resilience representative standing with a Road Safety officer in his office',
  },
  'img/visit2.jpg': {
    title: 'Road Safety partnership handshake',
    caption: 'A Project Resilience representative shaking hands with a Road Safety officer',
  },
  'img/immigration-visit.jpg': {
    title: 'Nigeria Immigration advocacy visit',
    caption: 'A Project Resilience representative standing with an Immigration officer in his office',
  },
  'img/poster-comeback.jpg': {
    title: 'Poster: Be part of her comeback',
    caption: 'She deserves more than survival. Be part of her comeback.',
  },
  'img/poster-wonder.jpg': {
    title: 'Poster: What happens after widowhood',
    caption: 'What happens after widowhood? It is more than just moving on.',
  },
  'img/poster-briefing.jpg': {
    title: 'Poster: Project Resilience press briefing',
    caption: 'Press briefing on 19 December 2026 with partners and sponsors',
  },
  'img/poster-outreach.jpg': {
    title: 'Poster: Annual Widows Outreach',
    caption: 'Annual Widows Outreach on 16 December 2026',
  },
  'img/poster-volunteer.jpg': {
    title: 'Poster: Call for volunteers',
    caption: 'Call for volunteers to join the Project Resilience team',
  },
  'img/video-cover.jpg': {
    title: 'Project Resilience outreach video cover',
    caption: 'Highlights from the Project Resilience widows outreach program',
  },
  'six-plusone.jpg': {
    title: 'Six Plus One book cover',
    caption: 'Six Plus One: Lessons From the Eyes of the Storm by Chisom Nwanoro',
  },
  'beauty-beyond-bruises.jpg': {
    title: 'Beauty Beyond Bruises book cover',
    caption: 'Beauty Beyond Bruises: Reflection, hope, and healing by Chisom Nwanoro',
  },
  'prj-resilience.jpg': {
    title: 'Project Resilience emblem card',
    caption: 'Project Resilience — Restore. Rebuild. Rise.',
  },
  'cover.png': {
    title: 'Project Resilience campaign cover',
    caption: 'Project Resilience hero cover graphic',
  },
  'hero-img.jpeg': {
    title: 'Project Resilience featured portrait',
    caption: 'Featured campaign image for Project Resilience',
  },
  'hero-laptop.png': {
    title: 'Project Resilience desktop hero banner',
    caption: 'Desktop hero artwork for Project Resilience',
  },
  'hero-mobile.png': {
    title: 'Project Resilience mobile hero banner',
    caption: 'Mobile hero artwork for Project Resilience',
  },
  'image1.jpg': {
    title: 'Let’s Talk with Chisom highlight',
    caption: 'Honest conversation on becoming, healing, and purpose',
  },
  'image2.jpg': {
    title: 'Six Plus One story highlight',
    caption: 'The story behind Six Plus One and the lessons within it',
  },
  'image3.jpg': {
    title: 'Beyond the Conversation highlight',
    caption: 'A closer look at the ideas shaping Chisom Nwanoro’s work',
  },
  'dea7ed7e-b27d-473d-86fc-753e6e06c428.jpg': {
    title: 'Project Resilience campaign artwork',
    caption: 'Supporting visual artwork for Project Resilience Nigeria',
  },
};

const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp']);

function collectAllImages() {
  const results = [];
  const scanDir = (relDir) => {
    const absDir = path.join(__dirname, relDir);
    if (!fs.existsSync(absDir)) return;
    const entries = fs.readdirSync(absDir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith('.')) continue;
      if (entry.isDirectory()) continue;
      const ext = path.extname(entry.name).toLowerCase();
      if (!IMAGE_EXTS.has(ext)) continue;
      const relPath = relDir ? `${relDir}/${entry.name}` : entry.name;
      const meta = IMAGE_METADATA[relPath] || {
        title: `Project Resilience — ${entry.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ')}`,
        caption: 'Project Resilience campaign image for widowed mothers in Nigeria',
      };
      results.push({ path: relPath, ...meta });
    }
  };
  scanDir('');
  scanDir('img');
  // Put favicon.jpeg first so crawlers prioritize the primary social preview image
  results.sort((a, b) => (a.path === 'favicon.jpeg' ? -1 : b.path === 'favicon.jpeg' ? 1 : a.path.localeCompare(b.path)));
  return results;
}

const ALL_IMAGES = collectAllImages();

function buildImageTag(baseUrl, img) {
  return [
    '    <image:image>',
    `      <image:loc>${escapeXml(`${baseUrl}/${img.path}`)}</image:loc>`,
    `      <image:title>${escapeXml(img.title)}</image:title>`,
    `      <image:caption>${escapeXml(img.caption)}</image:caption>`,
    '    </image:image>',
  ].join('\n');
}

function serveHtmlWithSeo(req, res, fileName, canonicalPath) {
  const filePath = path.join(__dirname, fileName);
  fs.readFile(filePath, 'utf8', (err, html) => {
    if (err) {
      return res.status(404).end();
    }
    const baseUrl = getBaseUrl(req);
    const absoluteFavicon = `${baseUrl}/favicon.jpeg`;
    const canonicalUrl = `${baseUrl}${canonicalPath}`;

    const rewritten = html
      .replaceAll('__SITE_ORIGIN__', baseUrl)
      .replace('<link rel="canonical" href="">', `<link rel="canonical" href="${canonicalUrl}">`)
      .replace('<meta property="og:url" content="">', `<meta property="og:url" content="${canonicalUrl}">`)
      .replace('<link rel="image_src" href="favicon.jpeg">', `<link rel="image_src" href="${absoluteFavicon}">`)
      .replace('<meta itemprop="image" content="favicon.jpeg">', `<meta itemprop="image" content="${absoluteFavicon}">`)
      .replace('<meta name="msapplication-TileImage" content="favicon.jpeg">', `<meta name="msapplication-TileImage" content="${absoluteFavicon}">`)
      .replace('<meta property="og:image" content="favicon.jpeg">', `<meta property="og:image" content="${absoluteFavicon}">`)
      .replace('<meta property="og:image:secure_url" content="favicon.jpeg">', `<meta property="og:image:secure_url" content="${absoluteFavicon}">`)
      .replace('<meta name="twitter:image" content="favicon.jpeg">', `<meta name="twitter:image" content="${absoluteFavicon}">`);

    res.set('Content-Type', 'text/html; charset=utf-8');
    res.set('X-Robots-Tag', 'index, follow, max-image-preview:large');
    res.send(rewritten);
  });
}

app.use((req, res, next) => {
  const normalized = path.posix.normalize(req.path).toLowerCase();
  if (BLOCKED_PATHS.has(normalized) || path.posix.basename(normalized).startsWith('.')) {
    return res.status(404).end();
  }
  next();
});

// Explicit headers for social preview / favicon image crawlers (WhatsApp, Facebook, X, Googlebot-Image)
app.get('/favicon.jpeg', (req, res) => {
  res.set('Content-Type', 'image/jpeg');
  res.set('Cache-Control', 'public, max-age=86400');
  res.set('Access-Control-Allow-Origin', '*');
  res.sendFile(path.join(__dirname, 'favicon.jpeg'));
});

app.get('/robots.txt', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const content = [
    'User-agent: *',
    'Allow: /',
    'Allow: /img/',
    'Allow: /favicon.jpeg',
    'Disallow: /server.js',
    'Disallow: /package.json',
    '',
    'User-agent: Googlebot-Image',
    'Allow: /',
    '',
    'User-agent: WhatsApp',
    'Allow: /',
    '',
    'User-agent: facebookexternalhit',
    'Allow: /',
    '',
    'User-agent: Twitterbot',
    'Allow: /',
    '',
    `Sitemap: ${baseUrl}/sitemap.xml`,
    `Sitemap: ${baseUrl}/image-sitemap.xml`,
    '',
  ].join('\n');
  res.type('text/plain').send(content);
});

app.get('/sitemap.xml', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const lastmod = new Date().toISOString().split('T')[0];

  const homeImages = ALL_IMAGES.filter((img) =>
    img.path === 'favicon.jpeg' || img.path.startsWith('img/')
  );
  const aboutImages = ALL_IMAGES.filter((img) =>
    ['favicon.jpeg', 'six-plusone.jpg', 'beauty-beyond-bruises.jpg', 'prj-resilience.jpg', 'image1.jpg', 'image2.jpg', 'image3.jpg'].includes(img.path)
  );
  const volunteerImages = ALL_IMAGES.filter((img) =>
    ['favicon.jpeg', 'img/team.jpg', 'img/poster-volunteer.jpg'].includes(img.path)
  );
  const sponsorImages = ALL_IMAGES.filter((img) =>
    ['favicon.jpeg', 'img/hero-mother.jpg', 'img/poster-comeback.jpg'].includes(img.path)
  );

  const pages = [
    { loc: '/', priority: '1.0', changefreq: 'weekly', images: homeImages },
    { loc: '/about.html', priority: '0.8', changefreq: 'monthly', images: aboutImages },
    { loc: '/volunteer.html', priority: '0.9', changefreq: 'weekly', images: volunteerImages },
    { loc: '/sponsor.html', priority: '0.9', changefreq: 'weekly', images: sponsorImages },
  ];

  const body = pages
    .map((page) => [
      '  <url>',
      `    <loc>${escapeXml(`${baseUrl}${page.loc}`)}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${page.changefreq}</changefreq>`,
      `    <priority>${page.priority}</priority>`,
      ...page.images.map((img) => buildImageTag(baseUrl, img)),
      '  </url>',
    ].join('\n'))
    .join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    body,
    '</urlset>',
  ].join('\n');

  res.set('Content-Type', 'application/xml; charset=utf-8');
  res.send(xml);
});

app.get('/image-sitemap.xml', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const lastmod = new Date().toISOString().split('T')[0];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    '  <url>',
    `    <loc>${escapeXml(`${baseUrl}/`)}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    ...ALL_IMAGES.map((img) => buildImageTag(baseUrl, img)),
    '  </url>',
    '</urlset>',
  ].join('\n');

  res.set('Content-Type', 'application/xml; charset=utf-8');
  res.send(xml);
});

app.get('/manifest.webmanifest', (req, res) => {
  res.set('Content-Type', 'application/manifest+json; charset=utf-8');
  res.sendFile(path.join(__dirname, 'manifest.webmanifest'));
});

// Serve SEO-enhanced HTML routes with absolute live URLs
const HTML_ROUTES = [
  [['/', '/index.html'], 'index.html', '/'],
  [['/about', '/about.html'], 'about.html', '/about.html'],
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
