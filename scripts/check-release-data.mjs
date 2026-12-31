#!/usr/bin/env node
// Check that the release version and fallback release data agree across the
// site files: index.html (markup, schema, fallbackRelease) and README.md.
// Run: node scripts/check-release-data.mjs

import { readFileSync } from 'node:fs';

const root = new URL('..', import.meta.url);
const html = readFileSync(new URL('index.html', root), 'utf8');
const readme = readFileSync(new URL('README.md', root), 'utf8');

const errors = [];
const grab = (re, text, label) => {
  const m = text.match(re);
  if (!m) errors.push(`Missing ${label}`);
  return m ? m[1].trim() : null;
};

const fallbackBlock = html.match(/fallbackRelease:\s*\{[\s\S]*?\n  \}\n\};/);
if (!fallbackBlock) errors.push('Missing fallbackRelease block');
const fallback = fallbackBlock ? fallbackBlock[0] : '';

const tag = grab(/tag_name:\s*'([^']+)'/, fallback, 'fallbackRelease.tag_name');
const version = tag ? tag.replace(/^v/, '') : null;
const schemaVersion = grab(/"softwareVersion":\s*"([^"]+)"/, html, 'softwareVersion');
const readmeBadge = grab(/badge\/version-([0-9.]+)-blue/, readme, 'README version badge');
const readmeInstall = grab(/\*v([0-9.]+) \(Installer Edition\)\*/, readme, 'README title version');
const readmeChangelog = grab(/## What's New in ([0-9.]+)/, readme, "README What's New version");

const releaseName = grab(/name:\s*'([^']+)'/, fallback, 'fallbackRelease.name');
if (version && releaseName && !releaseName.includes(version)) {
  errors.push(`fallbackRelease.name "${releaseName}" does not include version ${version}`);
}

for (const [label, value] of [
  ['softwareVersion', schemaVersion],
  ['README version badge', readmeBadge],
  ['README title', readmeInstall],
  ["README What's New", readmeChangelog],
]) {
  if (version && value && value !== version) {
    errors.push(`${label} is ${value}, fallbackRelease tag is ${tag}`);
  }
}

const publishedAt = grab(/published_at:\s*'([^']+)'/, fallback, 'fallbackRelease.published_at');
if (publishedAt && Number.isNaN(Date.parse(publishedAt))) {
  errors.push(`fallbackRelease.published_at "${publishedAt}" is not a valid date`);
}

const assetUrl = grab(/browser_download_url:\s*'([^']+)'/, fallback, 'fallbackRelease asset URL');
if (assetUrl && version) {
  if (!assetUrl.includes(`/releases/download/${tag}/`)) {
    errors.push(`Fallback asset URL does not use tag ${tag}: ${assetUrl}`);
  }
  if (!/\.exe$/i.test(assetUrl)) {
    errors.push(`Fallback asset URL is not an installer: ${assetUrl}`);
  }
}

const digest = grab(/digest:\s*'sha256:([0-9a-f]{64})'/, fallback, 'fallbackRelease asset digest');
const hashLabel = grab(/data-installer-hash>([0-9a-f]{64})</, html, 'installer hash label');
if (digest && hashLabel && digest !== hashLabel) {
  errors.push(`Installer hash label is ${hashLabel}, fallback digest is ${digest}`);
}
const vtLink = grab(/data-virustotal-link href="([^"]+)"/, html, 'VirusTotal link');
if (digest && vtLink && !vtLink.endsWith(`/gui/file/${digest}`)) {
  errors.push(`VirusTotal link does not use hash ${digest}: ${vtLink}`);
}
const assetName = grab(/name:\s*'([^']+\.exe)'/, fallback, 'fallbackRelease asset name');
const nameLabels = [...html.matchAll(/data-installer-name>([^<]+)</g)].map(m => m[1].trim());
if (assetName) {
  if (!nameLabels.length) errors.push('Missing installer name label');
  for (const n of nameLabels) {
    if (n !== assetName) errors.push(`Installer name label "${n}" does not match ${assetName}`);
  }
}
const hashOnlyCount = (html.match(/data-hash-only/g) || []).length;
if (hashOnlyCount < 4) {
  errors.push(`Expected 4 data-hash-only elements (label, hash, copy, VirusTotal), found ${hashOnlyCount}`);
}
if (!/id="trustHashMissing"[^>]*\bhidden\b/.test(html)) {
  errors.push('Missing hidden #trustHashMissing note');
}
if (!/\bdata-hash-missing\b/.test(html)) {
  errors.push('Missing data-hash-missing elements');
}
const missingNote = html.match(/id="trustHashMissing"[\s\S]*?<\/p>/);
if (missingNote && !/data-release-link/.test(missingNote[0])) {
  errors.push('#trustHashMissing note does not link to the release page');
}
const datePublished = grab(/"datePublished":\s*"([^"]+)"/, html, 'datePublished');
if (publishedAt && datePublished && datePublished !== publishedAt.slice(0, 10)) {
  errors.push(`datePublished ${datePublished} does not match release date ${publishedAt.slice(0, 10)}`);
}

const reportLink = grab(/data-report-link href="([^"]+)"/, html, 'pre-filled issue link');
if (reportLink) {
  if (!reportLink.includes('/issues/new?')) errors.push('Report link is not a new-issue URL');
  const decoded = decodeURIComponent(reportLink.replace(/&amp;/g, '&'));
  if (tag && !decoded.includes(`App version:** ${tag}`)) {
    errors.push(`Report link body (App version) does not match ${tag}`);
  }
}
if (!/id="copyCmd"/.test(html)) errors.push('Missing #copyCmd button');
if (!/id="certutilCmd"/.test(html)) errors.push('Missing #certutilCmd text');
const sitemapXml = readFileSync(new URL('sitemap.xml', root), 'utf8');
const lastmod = grab(/<lastmod>([^<]+)<\/lastmod>/, sitemapXml, 'sitemap lastmod');
if (lastmod) {
  if (Number.isNaN(Date.parse(lastmod))) errors.push(`sitemap lastmod "${lastmod}" is not a valid date`);
  else if (publishedAt && lastmod < publishedAt.slice(0, 10)) {
    errors.push(`sitemap lastmod ${lastmod} is older than release date ${publishedAt.slice(0, 10)}`);
  }
}

const titleVersion = grab(/<h3 data-release-title>([^<]+)</, html, 'changelog title');
if (version && titleVersion && !titleVersion.includes(version)) {
  errors.push(`Changelog title "${titleVersion}" does not include version ${version}`);
}

const staticVersions = [...html.matchAll(/data-release-version>([^<]+)</g)].map(m => m[1].trim());
for (const v of staticVersions) {
  if (tag && v !== tag) errors.push(`Static version label "${v}" does not match ${tag}`);
}

if (errors.length) {
  console.error('Release data check failed:');
  for (const e of errors) console.error(' - ' + e);
  process.exit(1);
}
console.log(`Release data OK: ${tag}, ${staticVersions.length} static labels, README and schema match.`);
