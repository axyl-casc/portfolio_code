import { execSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');
const template = await fs.readFile(templatePath, 'utf8');

const serverEntry = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const { allRoutePaths, resolveRoute, getSeo, renderRoute } = serverEntry;

const SITE_NAME = 'Axyl Carefoot-Schulz';
const THEME_SCRIPT = `<script>
      (function () {
        try {
          var theme = localStorage.getItem('page-theme');
          document.documentElement.setAttribute('data-theme', theme === 'light' ? 'light' : 'dark');
        } catch (error) {
          document.documentElement.setAttribute('data-theme', 'dark');
        }
      })();
    </script>`;

const headEnd = template.search(/<\/head>/i);

const extractTags = (regex) => [...template.matchAll(regex)].map((match) => match[0]);
const inHead = (tag) => {
  const index = template.indexOf(tag);
  return index !== -1 && index < headEnd;
};

const iconTags = extractTags(/<link\b[^>]*\brel=["']icon["'][^>]*>/gi).filter(inHead);
const stylesheetTags = extractTags(/<link\b[^>]*\brel=["']stylesheet["'][^>]*>/gi).filter(inHead);
const preloadTags = extractTags(/<link\b[^>]*\brel=["']modulepreload["'][^>]*>/gi).filter(inHead);
const scriptTags = extractTags(/<script\b[^>]*\bsrc=["'][^"']+["'][^>]*>\s*<\/script>/gi).filter(inHead);
const verificationTag =
  extractTags(/<meta\b[^>]*\bname=["']google-site-verification["'][^>]*>/gi)[0] ?? '';

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const escapeAttr = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const metaProperty = (property, content) =>
  `<meta property="${escapeAttr(property)}" content="${escapeAttr(content)}" />`;

const metaName = (name, content) =>
  `<meta name="${escapeAttr(name)}" content="${escapeAttr(content)}" />`;

function buildHead(seo) {
  const tags = [
    '<meta charset="UTF-8" />',
    '<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
    THEME_SCRIPT,
    `<title>${escapeHtml(seo.title)}</title>`,
    metaName('description', seo.description),
    metaName('author', SITE_NAME),
    metaName('robots', seo.robots),
    metaName('theme-color', '#0f172a'),
    `<link rel="canonical" href="${escapeAttr(seo.canonicalUrl)}" />`
  ];

  if (seo.keywords) {
    tags.push(metaName('keywords', seo.keywords));
  }

  tags.push(
    metaProperty('og:site_name', SITE_NAME),
    metaProperty('og:locale', 'en_CA'),
    metaProperty('og:type', seo.ogType),
    metaProperty('og:title', seo.title),
    metaProperty('og:description', seo.description),
    metaProperty('og:url', seo.canonicalUrl),
    metaProperty('og:image', seo.image),
    metaProperty('og:image:alt', seo.imageAlt)
  );

  if (seo.imageType) {
    tags.push(metaProperty('og:image:type', seo.imageType));
  }

  if (seo.imageWidth && seo.imageHeight) {
    tags.push(
      metaProperty('og:image:width', String(seo.imageWidth)),
      metaProperty('og:image:height', String(seo.imageHeight))
    );
  }

  tags.push(
    metaName('twitter:card', 'summary_large_image'),
    metaName('twitter:title', seo.title),
    metaName('twitter:description', seo.description),
    metaName('twitter:image', seo.image),
    metaName('twitter:image:alt', seo.imageAlt)
  );

  if (verificationTag) {
    tags.push(verificationTag);
  }

  if (iconTags.length > 0) {
    tags.push(...iconTags);
  } else {
    tags.push('<link rel="icon" type="image/x-icon" href="/icon.ico" />');
  }

  tags.push(...preloadTags, ...stylesheetTags, ...scriptTags);

  if (seo.jsonLd) {
    tags.push(
      `<script type="application/ld+json">${JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c')}</script>`
    );
  }

  return tags.map((tag) => `    ${tag}`).join('\n');
}

function routeToFilePath(routePath) {
  if (routePath === '/') {
    return path.join(distDir, 'index.html');
  }

  return path.join(distDir, `${routePath.replace(/^\/+|\/+$/g, '')}.html`);
}

function renderPage(routePath) {
  const result = renderRoute(routePath);
  let page = template;

  page = page.replace(/<html\b([^>]*)>/i, (_match, attributes) => {
    const cleaned = attributes
      .replace(/\sdata-prerendered=["'][^"']*["']/gi, '')
      .replace(/\sdata-theme=["'][^"']*["']/gi, '');

    return `<html${cleaned} data-prerendered="true" data-theme="dark">`;
  });

  page = page.replace(/<head\b[^>]*>[\s\S]*?<\/head>/i, `<head>\n${buildHead(result.seo)}\n  </head>`);
  page = page.replace(/<div id="root">\s*<\/div>/i, `<div id="root">${result.html}</div>`);

  return page;
}

function getLastModified() {
  try {
    const gitDate = execSync('git log -1 --format=%cs', {
      cwd: root,
      stdio: ['ignore', 'pipe', 'ignore']
    })
      .toString()
      .trim();

    if (gitDate) {
      return gitDate;
    }
  } catch {
    // Fall back to the build date when git history is unavailable.
  }

  return new Date().toISOString().slice(0, 10);
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const routePaths = allRoutePaths();
const lastmod = getLastModified();

for (const routePath of routePaths) {
  const filePath = routeToFilePath(routePath);
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, renderPage(routePath), 'utf8');
}

const sitemapEntries = new Map();

for (const routePath of routePaths) {
  const route = resolveRoute(routePath);
  const seo = getSeo(route);

  if (seo.robots.toLowerCase().startsWith('noindex')) {
    continue;
  }

  sitemapEntries.set(seo.canonicalUrl, seo.priority);
}

const sitemapUrls = [...sitemapEntries.entries()]
  .map(
    ([url, priority]) =>
      `  <url><loc>${escapeXml(url)}</loc><lastmod>${lastmod}</lastmod><priority>${priority.toFixed(1)}</priority></url>`
  )
  .join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls}
</urlset>
`;

await fs.writeFile(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8');
await fs.writeFile(path.join(distDir, '.nojekyll'), '', 'utf8');
// Keep previously shared résumé links current when Vite changes the asset hash.
await fs.copyFile(
  path.join(root, 'src/assets/Axyl - Resume.pdf'),
  path.join(distDir, 'assets/Axyl - Resume-Dipju8qt.pdf')
);
await fs.rm(ssrDir, { recursive: true, force: true });

console.log(
  `Prerendered ${routePaths.length} routes; sitemap contains ${sitemapEntries.size} indexable URLs.`
);
