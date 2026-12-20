#!/usr/bin/env node
// update-blog-index-hospitality.js — 在 blog/index.html 的 B2B 指南卡片区块首位插入新文章卡片
// 该区块位于 </footer> 之后、<noscript> 之前（12 篇 B2B 指南静态卡片）
const fs = require('fs');
const path = require('path');

const P = path.join(__dirname, 'blog', 'index.html');
const SLUG = 'custom-ribbon-hospitality-hotel-resort-branding-oem-sourcing-guide';

let h = fs.readFileSync(P, 'utf8');
if (h.includes(`href="/blog/${SLUG}"`)) {
  console.log('card already present, nothing to do');
  process.exit(0);
}

// B2B 卡片区块锚点：</footer> 之后紧跟第一张 B2B 卡片的 <div class="news-card__body">
const FOOTER_END = '</footer></div>';
const footIdx = h.indexOf(FOOTER_END);
if (footIdx === -1) { console.error('footer end anchor NOT FOUND'); process.exit(1); }

const insertAt = footIdx + FOOTER_END.length;

// 该区块第一张卡片的 media 部分（被上游脚本截断，仅保留 body），这里保持一致：仅插入 body 段
const card = `
        <div class="news-card__body">
          <p class="news-card__meta">13 min read</p>
          <h3 class="news-card__title">Custom Ribbon Manufacturer for Hotels, Resorts and Hospitality Brands: An OEM Sourcing Guide</h3>
          <p class="t-body-sm muted-text">Custom ribbon manufacturer guide for hotels and resorts: fabric selection, fire retardancy, UV and poolside standards, MOQ, lead time and cost breakdown.</p>
          <a class="inline-link news-card__link" href="/blog/${SLUG}">Read more<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg></a>
        </div>
`;

h = h.slice(0, insertAt) + card + h.slice(insertAt);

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
console.log('inserted card into blog/index.html (B2B guides block, position 1)');

const h2 = fs.readFileSync(P, 'utf8');
const i = h2.indexOf('</footer></div>');
const j = h2.indexOf('<noscript>');
const block = h2.slice(i, j);
const order = [...block.matchAll(/href="\/blog\/([^"]+)"/g)].map(m => m[1]);
console.log('B2B block count:', order.length);
console.log('B2B first 3:', order.slice(0, 3));
console.log('slug present:', order.includes(SLUG));
if (!order.includes(SLUG)) { console.error('FAIL: slug not in block'); process.exit(1); }
