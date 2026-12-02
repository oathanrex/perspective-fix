import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { build as viteBuild } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = __dirname;
const distDir = path.join(rootDir, 'dist');
const templateHtmlPath = path.join(distDir, 'index.html');
const SITE_ORIGIN = 'https://oathanrex.github.io/perspective-fix';

function escapeHtmlAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildJsonLd(route, canonical) {
  const breadcrumbs = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://oathanrex.github.io/' },
    { '@type': 'ListItem', position: 2, name: 'PerspectiveFix', item: `${SITE_ORIGIN}/` },
  ];
  if (route.slug) {
    breadcrumbs.push({ '@type': 'ListItem', position: 3, name: route.navLabel, item: canonical });
  }

  return JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          name: route.appName,
          applicationCategory: route.appCategory,
          operatingSystem: 'Any (Web Browser)',
          inLanguage: route.lang,
          url: canonical,
          image: `${SITE_ORIGIN}/perspective-correction-tool-preview.png`,
          description: route.description,
          author: {
            '@type': 'Person',
            name: 'Oathan Rex',
            url: 'https://oathanrex.github.io/',
          },
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
          isAccessibleForFree: true,
        },
        {
          '@type': 'FAQPage',
          mainEntity: route.faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.answer,
            },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbs,
        },
      ],
    },
    null,
    2
  );
}

function buildHreflangLinks(route) {
  if (route.slug === '' || route.slug === 'id') {
    return [
      `<link rel="alternate" hreflang="en" href="${SITE_ORIGIN}/" />`,
      `<link rel="alternate" hreflang="id" href="${SITE_ORIGIN}/id/" />`,
      `<link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}/" />`,
    ].join('\n    ');
  }
  return '';
}

function buildRouteHtml(baseHtml, route, ssrMarkup) {
  const canonical = route.slug ? `${SITE_ORIGIN}/${route.slug}/` : `${SITE_ORIGIN}/`;
  const escTitle = escapeHtmlAttr(route.title);
  const escDesc = escapeHtmlAttr(route.description);
  const locale = route.lang === 'id' ? 'id_ID' : 'en_US';
  const hreflangs = buildHreflangLinks(route);
  const jsonLd = buildJsonLd(route, canonical);

  let html = baseHtml;
  html = html.replace(/<html\s+lang="[^"]*"/i, `<html lang="${route.lang}"`);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${escDesc}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${canonical}" />`
  );
  html = html.replace('<!--HREFLANG_LINKS-->', hreflangs);
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${canonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:locale"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:locale" content="${locale}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${escDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:url" content="${canonical}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${escDesc}" />`
  );
  html = html.replace(
    /<script\s+id="route-jsonld"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script id="route-jsonld" type="application/ld+json">\n${jsonLd}\n    </script>`
  );
  html = html.replace('<div id="root"></div>', `<div id="root">${ssrMarkup}</div>`);
  return html;
}

function buildSitemapXml(routes, lastmod) {
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ];

  for (const r of routes) {
    const loc = r.slug ? `${SITE_ORIGIN}/${r.slug}/` : `${SITE_ORIGIN}/`;
    const priority = r.slug === '' ? '1.0' : r.slug === 'id' ? '0.9' : '0.85';
    lines.push('  <url>');
    lines.push(`    <loc>${loc}</loc>`);
    if (r.slug === '' || r.slug === 'id') {
      lines.push(`    <xhtml:link rel="alternate" hreflang="en" href="${SITE_ORIGIN}/" />`);
      lines.push(`    <xhtml:link rel="alternate" hreflang="id" href="${SITE_ORIGIN}/id/" />`);
      lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}/" />`);
    }
    lines.push(`    <lastmod>${lastmod}</lastmod>`);
    lines.push('    <changefreq>weekly</changefreq>');
    lines.push(`    <priority>${priority}</priority>`);
    lines.push('  </url>');
  }

  lines.push('</urlset>', '');
  return lines.join('\n');
}

async function run() {
  if (!fs.existsSync(templateHtmlPath)) {
    throw new Error(`Missing built template at ${templateHtmlPath}`);
  }
  const baseHtml = fs.readFileSync(templateHtmlPath, 'utf8');

  const ssrDir = path.join(rootDir, 'dist-ssr');
  await viteBuild({
    root: rootDir,
    logLevel: 'silent',
    build: {
      ssr: path.join(rootDir, 'src', 'entry-server.tsx'),
      outDir: ssrDir,
      emptyOutDir: true,
    },
  });

  const ssrOut = path.join(ssrDir, 'entry-server.js');
  const modPath = fs.existsSync(ssrOut) ? ssrOut : path.join(ssrDir, 'entry-server.mjs');
  const { PERSPECTIVE_ROUTES, renderRouteMarkup } = await import(pathToFileURL(modPath).href);

  for (const route of PERSPECTIVE_ROUTES) {
    const markup = renderRouteMarkup(route.routePath);
    const fullHtml = buildRouteHtml(baseHtml, route, markup);
    const outDir = route.slug ? path.join(distDir, ...route.slug.split('/')) : distDir;
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), fullHtml, 'utf8');
  }

  const today = new Date().toISOString().slice(0, 10);
  const sitemapXml = buildSitemapXml(PERSPECTIVE_ROUTES, today);
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(rootDir, 'sitemap.xml'), sitemapXml, 'utf8');

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`SSG pre-rendered ${PERSPECTIVE_ROUTES.length} routes + synced sitemap.xml.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
