#!/usr/bin/env node
// update-blog-index-foodbev.js — 在 blog/index.html 的 "Featured sourcing guides" 区块首位插入新文章卡片
const fs = require('fs');
const path = require('path');

const P = path.join(__dirname, 'blog', 'index.html');
const SLUG = 'custom-ribbon-food-beverage-packaging-oem-sourcing-guide';

let h = fs.readFileSync(P, 'utf8');
if (h.includes(`href="/blog/${SLUG}"`)) {
  console.log('card already present, nothing to do');
  process.exit(0);
}

const featIdx = h.indexOf('data-component="featured-guides"');
if (featIdx === -1) { console.error('featured-guides section NOT FOUND'); process.exit(1); }

const cardIdx = h.indexOf('<article class="news-card"', featIdx);
if (cardIdx === -1) { console.error('news-card anchor NOT FOUND in featured section'); process.exit(1); }

const card = `<article class="news-card" data-component="article-card">
        <div class="news-card__media"><img src="/assets/images/cat-satin-ribbons.jpg" alt="Custom ribbon manufacturer guide for food and beverage packaging" width="800" height="800" loading="lazy" decoding="async"></div>
        <div class="news-card__body">
          <p class="news-card__meta">14 min read</p>
          <h3 class="news-card__title">Custom Ribbon Manufacturer for Food and Beverage Packaging: An OEM Sourcing Guide</h3>
          <p class="t-body-sm muted-text">Custom ribbon for food and beverage packaging: food-grade materials, certification, colour transfer and odour risks, MOQ, lead times and pricing for OEM buyers.</p>
          <a class="inline-link news-card__link" href="/blog/${SLUG}">Read more<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg></a>
        </div>
      </article>
`;

h = h.slice(0, cardIdx) + card + h.slice(cardIdx);

const cntM = h.match(/<p class="result-count" aria-live="polite">(\d+) items<\/p>/);
if (cntM) {
  const oldN = parseInt(cntM[1], 10);
  h = h.replace(
    `<p class="result-count" aria-live="polite">${oldN} items</p>`,
    `<p class="result-count" aria-live="polite">${oldN + 1} items</p>`
  );
  console.log(`result-count: ${oldN} -> ${oldN + 1}`);
}

fs.writeFileSync(P, h, 'utf8');
console.log('inserted card into blog/index.html (featured guides, position 1)');

const h2 = fs.readFileSync(P, 'utf8');
const feat2 = h2.slice(h2.indexOf('data-component="featured-guides"'));
const order = [...feat2.matchAll(/href="\/blog\/([^"]+)"/g)].map(m => m[1]);
console.log('featured first 3:', order.slice(0, 3));
console.log('slug present:', order.includes(SLUG));
console.log('result-count now:', (h2.match(/<p class="result-count"[^>]*>([^<]*)<\/p>/) || [])[1]);
