#!/usr/bin/env node
// verify-article-wedding.js — 校验新文章的 SEO / 结构 / 口径
const fs = require('fs');
const path = require('path');

const SLUG = 'custom-ribbon-wedding-bridal-industry-oem-sourcing-guide';
const P = path.join(__dirname, 'blog', `${SLUG}.html`);
const h = fs.readFileSync(P, 'utf8');

const fail = [];
const ok = [];
function chk(name, cond, extra = '') {
  (cond ? ok : fail).push(name + (extra ? ` — ${extra}` : ''));
}

// canonical / hreflang
chk('canonical', h.includes(`<link rel="canonical" href="https://msdribbon.com/blog/${SLUG}">`));
chk('hreflang en', h.includes(`<link rel="alternate" hreflang="en" href="https://msdribbon.com/blog/${SLUG}">`));
chk('hreflang x-default', h.includes(`<link rel="alternate" hreflang="x-default" href="https://msdribbon.com/blog/${SLUG}">`));

// title
const titleM = h.match(/<title>([^<]*)<\/title>/);
chk('title exists', !!titleM);
chk('title has "Custom ribbon"', /Custom ribbon/i.test(titleM[1]), titleM[1]);
chk('title has manufacturer keyword', /manufacturer/i.test(titleM[1]), titleM[1]);

// description
const descM = h.match(/<meta name="description" content="([^"]*)">/);
chk('desc exists', !!descM);
const dl = descM[1].length;
chk('desc 150-160 chars', dl >= 150 && dl <= 160, `${dl} chars`);

// OG + Twitter
chk('og:title', h.includes('<meta property="og:title"'));
chk('og:description', h.includes('<meta property="og:description"'));
chk('og:url', h.includes(`<meta property="og:url" content="https://msdribbon.com/blog/${SLUG}">`));
chk('og:type article', h.includes('<meta property="og:type" content="article">'));
chk('og:image', h.includes('<meta property="og:image"'));
chk('twitter:card', h.includes('<meta name="twitter:card" content="summary_large_image">'));
chk('twitter:title', h.includes('<meta name="twitter:title"'));
chk('twitter:description', h.includes('<meta name="twitter:description"'));
chk('twitter:image', h.includes('<meta name="twitter:image"'));

// JSON-LD
const ldM = h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
chk('jsonld present', !!ldM);
let ld = null;
try { ld = JSON.parse(ldM[1]); } catch (e) { fail.push('jsonld parse: ' + e.message); }
if (ld) {
  const g = ld['@graph'] || [];
  const art = g.find(x => x['@type'] === 'Article');
  const faq = g.find(x => x['@type'] === 'FAQPage');
  chk('Article schema', !!art);
  chk('FAQPage schema', !!faq);
  if (art) {
    chk('article @id = canonical#article', art['@id'] === `https://msdribbon.com/blog/${SLUG}#article`);
    chk('article mainEntityOfPage', art.mainEntityOfPage?.['@id'] === `https://msdribbon.com/blog/${SLUG}#article`);
    chk('article publisher @id', art.publisher?.['@id'] === 'https://msdribbon.com/#organization');
    chk('article author legalName', art.author?.legalName === 'Xiamen Meisida Decoration Co., Ltd.');
    chk('article datePublished', art.datePublished === '2026-12-18');
    chk('article wordCount > 1200', (art.wordCount || 0) > 1200, String(art.wordCount));
  }
  if (faq) {
    const n = faq.mainEntity?.length || 0;
    chk('faq 5-7 items', n >= 5 && n <= 7, `${n}`);
    chk('faq @id = canonical#faq', faq['@id'] === `https://msdribbon.com/blog/${SLUG}#faq`);
  }
}

// visible FAQ section in body
const bodyM = h.match(/<section class="faq">([\s\S]*?)<\/section>/);
chk('visible FAQ section in body', !!bodyM);
if (bodyM) {
  const visQ = (bodyM[1].match(/class="faq-q"/g) || []).length;
  chk('visible FAQ 5-7 items', visQ >= 5 && visQ <= 7, `${visQ}`);
}

// schema FAQ count == visible FAQ count
if (ld) {
  const faq = (ld['@graph'] || []).find(x => x['@type'] === 'FAQPage');
  const visQ = bodyM ? (bodyM[1].match(/class="faq-q"/g) || []).length : 0;
  chk('schema FAQ count == visible FAQ count', (faq?.mainEntity?.length || 0) === visQ, `${faq?.mainEntity?.length} vs ${visQ}`);
}

// brand / date 口径
chk('no "2004"', !/2004/.test(h));
chk('no "Smith Ribbon"', !/Smith\s*Ribbon/i.test(h));
chk('no "Smith Ribbon&Bow"', !/Ribbon&Bow/i.test(h));
chk('since 2007 present', /since 2007/i.test(h));
chk('MSD Ribbon brand present', /MSD Ribbon/.test(h));

// content sanity
const text = h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ');
const words = text.split(/\s+/).filter(Boolean).length;
chk('body word count > 1200', words > 1200, `${words} words`);
chk('h1 present', /<h1>/.test(h));
chk('h2 count >= 8', (h.match(/<h2>/g) || []).length >= 8, String((h.match(/<h2>/g) || []).length));
chk('faq h2 present', /<h2>Frequently asked questions<\/h2>/.test(h));
chk('no unresolved template vars', !/\$\{/.test(h));

console.log('PASS (' + ok.length + '):');
ok.forEach(o => console.log('  ✓', o));
if (fail.length) {
  console.log('\nFAIL (' + fail.length + '):');
  fail.forEach(f => console.log('  ✗', f));
  process.exit(1);
}
console.log('\nAll checks passed. Body words:', words);
