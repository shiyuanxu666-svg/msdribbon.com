#!/usr/bin/env node
// update-blog-index-audit.js — 在 blog/index.html 的 news-list 首位插入新文章卡片
const fs = require('fs');
const path = require('path');

const P = path.join(__dirname, 'blog', 'index.html');
const SLUG = 'custom-ribbon-manufacturer-factory-audit-social-compliance-guide';

let h = fs.readFileSync(P, 'utf8');
if (h.includes(SLUG)) {
  console.log('card already present, nothing to do');
  process.exit(0);
}

// 锚点：news-list 内第一张卡片的 media div
const anchor = `<div class="news-list"><article class="news-card" data-component="article-card"><div class="news-card__media"><img src="/assets/images/art-a-a-step-by-step-guide-to-making-festive-christmas-ribbon.jpg"`;
if (!h.includes(anchor)) {
  console.error('ANCHOR NOT FOUND — aborting without changes');
  process.exit(1);
}

const card = `<div class="news-list"><article class="news-card" data-component="article-card"><div class="news-card__media"><img src="/assets/images/cat-satin-ribbons.jpg" alt="Custom ribbon manufacturer factory audit and social compliance guide from a ribbon factory in Xiamen, China" width="800" height="800" loading="lazy" decoding="async"></div><div class="news-card__body"><p class="news-card__meta">15 min read</p><h2 class="news-card__title">Custom Ribbon Manufacturer Factory Audit and Social Compliance Guide</h2><p class="t-body-sm muted-text">Custom ribbon manufacturer factory audit guide: BSCI, SEDEX SMETA and SA8000 codes decoded, preparation checklist, findings, closures and traceability for overseas buyers.</p><a class="inline-link news-card__link" href="/blog/${SLUG}">Read more<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg></a></div></article>`;

h = h.replace(anchor, card, 1);

const m = h.match(/<p class="result-count" aria-live="polite">(\d+) items<\/p>/);
if (m) {
  h = h.replace(
    `<p class="result-count" aria-live="polite">${m[1]} items</p>`,
    `<p class="result-count" aria-live="polite">${Number(m[1]) + 1} items</p>`
  );
}

fs.writeFileSync(P, h, 'utf8');
console.log('inserted card into blog/index.html');
console.log('result-count now:', (h.match(/<p class="result-count" aria-live="polite">(\d+) items<\/p>/) || [])[1]);
console.log('slug occurrences:', (h.match(new RegExp(SLUG, 'g')) || []).length);
