#!/usr/bin/env node
// Check local links, anchors, and asset paths in the site files.
// No network calls: external URLs are only checked for a valid scheme.
// Run: node scripts/check-links.mjs

import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pages = ['index.html', '404.html', 'guide.html'];
const errors = [];
const idsByPage = {};

for (const page of pages) {
  const html = readFileSync(join(root, page), 'utf8');
  idsByPage[page] = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
}

for (const page of pages) {
  const html = readFileSync(join(root, page), 'utf8');
  // Skip script code, so template strings such as href="${url}" are not treated as links.
  const markup = html.replace(/<script[\s\S]*?<\/script>/gi, '');

  // href and src values
  for (const m of markup.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const url = m[1].trim();
    if (!url) { errors.push(`${page}: empty href/src`); continue; }
    if (/^(https?:|mailto:|tel:|data:|javascript:)/i.test(url)) continue;

    if (url.startsWith('#')) {
      const id = decodeURIComponent(url.slice(1));
      if (id && !idsByPage[page].has(id)) errors.push(`${page}: missing anchor #${id}`);
      continue;
    }

    const [pathPart, hash] = url.split('#');
    const clean = pathPart.split('?')[0].replace(/^\.\//, '');
    if (!clean) continue;

    if (clean.startsWith('/')) {
      const abs = clean.replace(/^\/K-BNG-M-Hoster\//, '').replace(/^\/+/, '');
      if (abs && !existsSync(join(root, abs))) errors.push(`${page}: missing file ${clean}`);
      continue;
    }

    if (!existsSync(join(root, clean))) {
      errors.push(`${page}: missing file ${url}`);
      continue;
    }
    if (hash && clean.endsWith('.html') && idsByPage[clean] && !idsByPage[clean].has(hash)) {
      errors.push(`${page}: missing anchor ${url}`);
    }
  }

  // CSS url(...) values in the page
  for (const m of markup.matchAll(/url\((["']?)([^)"']+)\1\)/g)) {
    const url = m[2].trim();
    if (!url || url.startsWith('#') || /^(https?:|data:)/i.test(url)) continue;
    const clean = url.split(/[?#]/)[0].replace(/^\.\//, '');
    if (!existsSync(join(root, clean))) errors.push(`${page}: missing CSS file ${url}`);
  }

  // JSON-LD blocks must parse
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { errors.push(`${page}: invalid JSON-LD (${e.message})`); }
  }
}

// Manifest icons and start URL
try {
  const manifest = JSON.parse(readFileSync(join(root, 'manifest.webmanifest'), 'utf8'));
  for (const icon of manifest.icons || []) {
    if (!existsSync(join(root, icon.src))) errors.push(`manifest: missing icon ${icon.src}`);
  }
} catch (e) {
  errors.push(`manifest: read error (${e.message})`);
}

// Sitemap must list the canonical URL of every indexable page
const sitemap = readFileSync(join(root, 'sitemap.xml'), 'utf8');
for (const page of pages) {
  const html = readFileSync(join(root, page), 'utf8');
  const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
  if (page === 'index.html' && !canonical) errors.push('index.html: missing canonical link');
  if (canonical && !sitemap.includes(`<loc>${canonical}</loc>`)) {
    errors.push(`sitemap.xml: missing canonical URL ${canonical}`);
  }
}

// README local links, images and anchors
const readme = readFileSync(join(root, 'README.md'), 'utf8');
const readmeNoCode = readme.replace(/```[\s\S]*?```/g, '');
const slug = s => s.toLowerCase().replace(/[^\w\- ]/g, '').replace(/ /g, '-');
const readmeAnchors = new Set([...readmeNoCode.matchAll(/^#+\s+(.+)$/gm)].map(m => slug(m[1].trim())));
for (const m of readmeNoCode.matchAll(/!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
  const url = m[1].trim();
  if (!url || url === '#' || /^(https?:|mailto:)/i.test(url)) continue;
  if (url.startsWith('#')) {
    if (!readmeAnchors.has(url.slice(1).toLowerCase())) errors.push(`README.md: missing anchor ${url}`);
    continue;
  }
  const [pathPart, hash] = url.split('#');
  if (pathPart && !existsSync(join(root, pathPart))) {
    errors.push(`README.md: missing file ${url}`);
    continue;
  }
  if (hash && pathPart === 'README.md' && !readmeAnchors.has(hash.toLowerCase())) {
    errors.push(`README.md: missing anchor ${url}`);
  }
}

if (errors.length) {
  console.error('Link check failed:');
  for (const e of errors) console.error(' - ' + e);
  process.exit(1);
}
console.log(`Links OK: ${pages.length} pages, README, anchors, assets, manifest, sitemap.`);
