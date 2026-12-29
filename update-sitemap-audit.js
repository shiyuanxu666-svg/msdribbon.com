#!/usr/bin/env node
// update-sitemap-audit.js — 向 sitemap.xml 追加新文章 URL，更新 lastmod，保证 0 重复 URL
const fs = require('fs');
const path = require('path');

const P = path.join(__dirname, 'sitemap.xml');
const SLUG = 'custom-ribbon-manufacturer-factory-audit-social-compliance-guide';
const LOC = `https://msdribbon.com/blog/${SLUG}`;
const LASTMOD = '2026-12-29';

let s = fs.readFileSync(P, 'utf8');

const locs = [...s.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const dupes = locs.filter((l, i) => locs.indexOf(l) !== i);
if (dupes.length) {
  console.error('existing duplicate locs detected:', dupes);
  process.exit(1);
}
console.log('before: total', locs.length, '| dupes', dupes.length);

// 全量刷新 lastmod 到今日（与既有发布节奏一致）
s = s.replace(/<lastmod>[^<]*<\/lastmod>/g, `<lastmod>${LASTMOD}</lastmod>`);

if (!s.includes(LOC)) {
  const entry = `    <url>
        <loc>${LOC}</loc>
        <lastmod>${LASTMOD}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.8</priority>
    </url>
`;
  const idx = s.lastIndexOf('</urlset>');
  if (idx === -1) { console.error('</urlset> not found'); process.exit(1); }
  s = s.slice(0, idx) + entry + s.slice(idx);
  console.log('inserted', LOC);
} else {
  console.log('sitemap already contains', LOC);
}

fs.writeFileSync(P, s, 'utf8');

const s2 = fs.readFileSync(P, 'utf8');
const l2 = [...s2.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const d2 = l2.filter((l, i) => l2.indexOf(l) !== i);
console.log('after: total', l2.length, '| dupes', d2.length);
console.log('new url present:', l2.includes(LOC));
console.log('lastmod values:', [...new Set([...s2.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(m => m[1]))].sort());
if (d2.length) { console.error('FATAL: duplicate locs'); process.exit(1); }

// _routes.txt
const RP = path.join(__dirname, '_routes.txt');
let r = fs.readFileSync(RP, 'utf8');
const route = `/blog/${SLUG}`;
if (!r.includes(route)) {
  r = r.replace(/\s*$/, '\n') + route + '\n';
  fs.writeFileSync(RP, r, 'utf8');
  console.log('appended route to _routes.txt');
} else {
  console.log('route already present');
}
console.log('routes total:', r.split('\n').filter(Boolean).length);
