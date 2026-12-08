import fs from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const siteUrl = 'https://axyl-casc.github.io';
const issues = [];

async function collectHtmlFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await collectHtmlFiles(fullPath)));
    } else if (entry.name.endsWith('.html')) {
      files.push(fullPath);
    }
  }

  return files;
}

function urlToFile(url) {
  const pathname = new URL(url).pathname;

  if (pathname === '/') {
    return path.join(distDir, 'index.html');
  }

  return path.join(distDir, `${pathname.replace(/^\/+|\/+$/g, '')}.html`);
}

for (const requiredFile of [
  '404.html',
  'robots.txt',
  'sitemap.xml',
  '.nojekyll',
  'icon.ico',
  'og-image.jpg'
]) {
  try {
    await fs.access(path.join(distDir, requiredFile));
  } catch {
    issues.push(`missing required build file: ${requiredFile}`);
  }
}

const notFoundHtml = await fs.readFile(path.join(distDir, '404.html'), 'utf8');

if (!notFoundHtml.includes('content="noindex, follow"')) {
  issues.push('404.html is missing the noindex, follow directive');
}

const sitemap = await fs.readFile(path.join(distDir, 'sitemap.xml'), 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const htmlFiles = (await collectHtmlFiles(distDir)).filter(
  (file) => path.basename(file) !== '404.html'
);

for (const file of htmlFiles) {
  const html = await fs.readFile(file, 'utf8');
  const relative = path.relative(distDir, file);
  const pathname =
    relative === 'index.html'
      ? '/'
      : `/${relative.replace(/\.html$/, '').replace(/\\/g, '/')}`;
  const expectedUrl = `${siteUrl}${pathname}`;
  const titleCount = (html.match(/<title>/g) ?? []).length;
  const canonicalCount = (html.match(/rel="canonical"/g) ?? []).length;
  const descriptionCount = (html.match(/name="description"/g) ?? []).length;
  const h1Count = (html.match(/<h1\b/g) ?? []).length;
  const canonical = (html.match(/rel="canonical" href="([^"]+)"/) ?? [])[1] ?? '';
  const ogUrl = (html.match(/property="og:url" content="([^"]+)"/) ?? [])[1] ?? '';
  const ogImage = (html.match(/property="og:image" content="([^"]+)"/) ?? [])[1] ?? '';
  const twitterImage = (html.match(/name="twitter:image" content="([^"]+)"/) ?? [])[1] ?? '';
  const title = (html.match(/<title>([^<]+)<\/title>/) ?? [])[1] ?? '';
  const description = (html.match(/name="description" content="([^"]+)"/) ?? [])[1] ?? '';
  const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);

  if (titleCount !== 1) issues.push(`${relative}: expected 1 title, found ${titleCount}`);
  if (canonicalCount !== 1) issues.push(`${relative}: expected 1 canonical, found ${canonicalCount}`);
  if (descriptionCount !== 1) {
    issues.push(`${relative}: expected 1 meta description, found ${descriptionCount}`);
  }
  if (h1Count !== 1) issues.push(`${relative}: expected 1 h1, found ${h1Count}`);
  if (!html.includes('data-prerendered="true"')) {
    issues.push(`${relative}: missing data-prerendered marker`);
  }
  if (!/<div id="root">\s*<[^/]/.test(html)) {
    issues.push(`${relative}: root container is empty`);
  }
  if (canonical !== expectedUrl) {
    issues.push(`${relative}: canonical is "${canonical}", expected "${expectedUrl}"`);
  }
  if (ogUrl !== expectedUrl) {
    issues.push(`${relative}: og:url is "${ogUrl}", expected "${expectedUrl}"`);
  }
  if (!ogImage.startsWith(siteUrl)) {
    issues.push(`${relative}: og:image is not absolute`);
  }
  if (!twitterImage.startsWith(siteUrl)) {
    issues.push(`${relative}: twitter:image is not absolute`);
  }

  for (const socialImage of [ogImage, twitterImage]) {
    if (!socialImage.startsWith(siteUrl)) {
      continue;
    }

    const imagePath = decodeURIComponent(new URL(socialImage).pathname);

    try {
      await fs.access(path.join(distDir, imagePath));
    } catch {
      issues.push(`${relative}: social image does not exist: ${socialImage}`);
    }
  }
  if (title.length > 75) {
    issues.push(`${relative}: title is ${title.length} characters (${title})`);
  }
  if (description.length < 50 || description.length > 170) {
    issues.push(`${relative}: description is ${description.length} characters (${description})`);
  }

  if (jsonLd) {
    try {
      JSON.parse(jsonLd[1]);
    } catch {
      issues.push(`${relative}: JSON-LD is not valid JSON`);
    }
  }
}

for (const url of sitemapUrls) {
  const file = urlToFile(url);

  try {
    await fs.access(file);
  } catch {
    issues.push(`sitemap URL has no static file: ${url} -> ${path.relative(root, file)}`);
  }
}

for (const file of htmlFiles) {
  const html = await fs.readFile(file, 'utf8');
  const relative = path.relative(distDir, file);
  const robots = (html.match(/name="robots" content="([^"]+)"/) ?? [])[1] ?? '';
  const pathname = relative === 'index.html' ? '/' : `/${relative.replace(/\.html$/, '').replace(/\\/g, '/')}`;
  const canonicalUrl = `${siteUrl}${pathname === '/' ? '/' : pathname}`;
  const inSitemap = sitemapUrls.includes(canonicalUrl);

  if (robots.startsWith('noindex') && inSitemap) {
    issues.push(`${relative}: noindex page is present in sitemap`);
  }

  if (!robots.startsWith('noindex') && !inSitemap) {
    issues.push(`${relative}: indexable page is missing from sitemap`);
  }
}

const internalLinks = new Set();

for (const file of htmlFiles) {
  const html = await fs.readFile(file, 'utf8');

  for (const match of html.matchAll(/href="(\/[^"]*)"/g)) {
    const pathname = match[1].split('#')[0].split('?')[0];

    if (pathname) {
      internalLinks.add(pathname);
    }
  }
}

for (const pathname of internalLinks) {
  const decodedPath = decodeURIComponent(pathname);
  const target =
    decodedPath === '/'
      ? path.join(distDir, 'index.html')
      : path.extname(decodedPath)
        ? path.join(distDir, decodedPath)
        : path.join(distDir, `${decodedPath.replace(/^\/+|\/+$/g, '')}.html`);

  try {
    await fs.access(target);
  } catch {
    issues.push(`broken internal link: ${pathname}`);
  }
}

const tagFiles = htmlFiles.filter((file) => path.relative(distDir, file).startsWith('tags'));
const indexableTags = tagFiles.filter((file) =>
  sitemapUrls.includes(
    `${siteUrl}/${path.relative(distDir, file).replace(/\.html$/, '').replace(/\\/g, '/')}`
  )
);

console.log(`HTML pages checked: ${htmlFiles.length}`);
console.log(`Sitemap URLs: ${sitemapUrls.length}`);
console.log(`Tag pages: ${tagFiles.length} (${indexableTags.length} indexable, ${tagFiles.length - indexableTags.length} noindex)`);

if (issues.length > 0) {
  console.error('\nSEO build verification failed:');
  issues.forEach((issue) => console.error(`- ${issue}`));
  process.exitCode = 1;
} else {
  console.log('\nSEO build verification passed.');
}