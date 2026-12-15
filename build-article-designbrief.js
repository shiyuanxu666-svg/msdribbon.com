#!/usr/bin/env node
// build-article-designbrief.js — 注入 JSON-LD / 更新 blog/index.html / sitemap.xml / _routes.txt
const fs = require('fs');
const path = require('path');

const ROOT = '/workspace/new-site';
const SLUG = 'custom-ribbon-design-brief-writing-guide';
const URL = `https://msdribbon.com/blog/${SLUG}`;
const DATE = '2026-12-15';
const IMG = 'https://msdribbon.com/assets/images/cat-satin-ribbons.jpg';
const TITLE_FULL = 'Custom Ribbon Design Brief: How to Write a Specification That Gets Quoted Accurately the First Time';
const DESC = 'Write a custom ribbon design brief a manufacturer can quote accurately: 14 fields to specify, common omissions that cause rework, and a ready template.';

// ---- FAQ (与正文一致) ----
const FAQS = [
  ['What is the minimum information a ribbon manufacturer needs to quote accurately?',
   'At a practical minimum, five fields: the material and construction, the finished width, the colour reference, the decoration method, and the quantity per colourway. That is enough for an indicative quotation. For a binding quotation that you can compare against a competitor, add the artwork status, the logo size and repeat interval, the delivery form, the compliance requirements and the destination. The fourteen-field template in this guide is the full version, but buyers who start with the five core fields and add the rest progressively find it becomes the default after two or three programmes. The single most valuable field, if you only add one, is the end use — it lets the factory propose the right construction rather than quoting a standard product.'],
  ['How detailed should a ribbon specification be for a first enquiry versus a production order?',
   'For a first enquiry, be complete on the fourteen fields but flexible on the numeric tolerances, because you are establishing what is technically possible and what the unit economics look like. You do not need to know the exact repeat interval for a trial order; you do need to know the decoration method and the colour. For a production order, the brief should be a frozen document: every field filled, every tolerance stated, every approval evidenced by a signed sample. The practical workflow is to send the full brief as a quotation request, then convert it into a specification annex attached to the purchase order, listing the approved sample reference and the confirmed tolerances. That annex is what protects both parties during a production run and during a claim.'],
  ['What mistakes do buyers most often make when specifying custom printed ribbon?',
   'The three we see most are: naming the visual effect rather than the process, so that "gold logo" is quoted as a metallic screen ink when a foil was intended; stating a total quantity across colourways instead of a quantity per colourway, which understates the production requirement by a factor of the number of colours; and treating a nominal width as a finished width, which produces ribbon that does not fit the die or the pre-set wrap. A fourth common one is sending artwork as a low-resolution image and expecting a screen print, which forces the factory into a separation it did not price. Beyond those, the most expensive habit is adding requirements after the quotation has been accepted, because every change to a brief after that point is a change order.'],
  ['Should I ask for a physical sample before placing a production order?',
   'Yes, and for a printed ribbon the sample should be a printed strike-off from the actual production setup rather than a digital proof. A digital proof confirms the artwork and the layout but tells you nothing about how the ink sits on the ribbon face, whether the coverage is too heavy for the hand, or whether the colour reads correctly against the base fabric under retail lighting. The practical sequence is: approve the artwork, receive a physical base-ribbon swatch for colour approval, then receive a printed strike-off for appearance approval, and only then release production. Budget two to three weeks for that sequence on a new colourway, because dye development and sample production are the two longest steps in the chain. On a programme where the colour is already approved and you are repeating a known setup, a single strike-off is usually sufficient.'],
  ['How many suppliers should I request quotations from before comparing them?',
   'Three is generally sufficient for a meaningful comparison, provided all three receive the identical brief. Fewer than three and you cannot distinguish a real price difference from a misunderstanding of the specification; more than three rarely adds information and usually adds delay, because a factory that does not receive the brief properly will not correct it. Send the identical brief to all three, and require each to confirm the fields it has interpreted as you intended before quoting, which is a one-line request that eliminates most of the divergence. If the three quotations cluster tightly, the brief is doing its job. If they are spread across a wide range, the gap is usually in the compliance scope, the artwork preparation or the finishing rather than in the ribbon itself.'],
  ['Can a ribbon manufacturer help me write the design brief?',
   'Yes, and a good factory will, because it reduces the risk on both sides. When a buyer sends a partially specified enquiry, the useful response is a set of targeted questions against the fourteen fields rather than a number. The best practice is to ask for the clarification questions up front and agree them in writing before the quotation is issued, then ask the factory to issue the quotation against the agreed interpretation, referencing it explicitly. A quotation that states its own assumptions is far more useful to you than one that quietly absorbs them, because you can then compare that quotation against another factory\'s quotation on the same basis. At MSD Ribbon we will send a short clarification list with every first enquiry, and we issue quotations against the agreed brief rather than against a guess.'],
  ['What should be in the specification annex attached to the purchase order?',
   'Six things: the approved artwork file with its version and date, the approved physical sample reference with its date and the signatory, the colour reference for every colourway, the construction and width with tolerance, the decoration method with the repeat interval and coverage, and the packing and labelling format. Add the agreed AQL or inspection level and the tolerance band for each defect class, the delivery window and the roll split, and the compliance scope with the certificate numbers. The annex should be signed by both parties and referenced in the purchase order as the governing document. Its purpose is to make the acceptance decision mechanical rather than interpretive: when a container arrives, the inspection is against a document that both sides agreed before the goods were made, not against a recollection of an email thread.']
];

// ---- 校验：正文 FAQ 必须与 JSON-LD 一致 ----
const artPath = path.join(ROOT, 'blog', `${SLUG}.html`);
let html = fs.readFileSync(artPath, 'utf8');

const bodyFaqQs = [...html.matchAll(/<p class="faq-q">([\s\S]*?)<\/p>/g)].map(m => m[1].trim());
const bodyFaqAs = [...html.matchAll(/<p class="faq-a">([\s\S]*?)<\/p>/g)].map(m => m[1].trim());
if (bodyFaqQs.length !== FAQS.length || bodyFaqAs.length !== FAQS.length) {
  console.error(`FATAL: FAQ 数量不一致 正文=${bodyFaqQs.length}/${bodyFaqAs.length} jsonld=${FAQS.length}`);
  process.exit(1);
}
for (let i = 0; i < FAQS.length; i++) {
  if (bodyFaqQs[i] !== FAQS[i][0] || bodyFaqAs[i] !== FAQS[i][1]) {
    console.error(`FATAL: FAQ #${i + 1} 正文与 JSON-LD 不一致`);
    process.exit(1);
  }
}
console.log(`✓ FAQ 一致性校验通过 (${FAQS.length} 条)`);

// ---- 词数校验 ----
const body = html.split('<body>')[1] || '';
const text = body.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ');
const words = (text.match(/[A-Za-z][A-Za-z'-]*/g) || []).length;
console.log(`正文词数(含 FAQ): ${words}`);
if (words < 1200) { console.error('FATAL: 正文不足 1200 词'); process.exit(1); }

// ---- meta description 长度 ----
const md = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
console.log(`meta description: ${md.length} 字符`);
if (md.length < 150 || md.length > 160) { console.error('FATAL: meta description 不在 150-160 区间'); process.exit(1); }

// ---- JSON-LD ----
const jsonld = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${URL}#article`,
      "headline": TITLE_FULL,
      "description": DESC,
      "image": [IMG],
      "datePublished": DATE,
      "dateModified": DATE,
      "inLanguage": "en",
      "mainEntityOfPage": { "@type": "WebPage", "@id": `${URL}#article` },
      "author": {
        "@type": "Organization",
        "name": "MSD Bow",
        "legalName": "Xiamen Meisida Decoration Co., Ltd.",
        "url": "https://msdribbon.com/",
        "email": "admin@msdribbon.com",
        "telephone": "+8613779951780",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "7th Floor, No. 16, Tong'an Industrial Park, Meixi Road, Tong'an District",
          "addressLocality": "Xiamen",
          "addressRegion": "Fujian",
          "postalCode": "361100",
          "addressCountry": "CN"
        },
        "@id": "https://msdribbon.com/#organization"
      },
      "publisher": {
        "@id": "https://msdribbon.com/#organization",
        "name": "MSD Bow",
        "url": "https://msdribbon.com/"
      },
      "about": [
        "Custom ribbon design brief",
        "Ribbon specification writing",
        "Custom ribbon manufacturer quotation",
        "OEM ribbon sourcing",
        "Ribbon brief fields",
        "Ribbon quotation comparison"
      ],
      "wordCount": words
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      "mainEntity": FAQS.map(([q, a]) => ({
        "@type": "Question", "name": q,
        "acceptedAnswer": { "@type": "Answer", "text": a }
      }))
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://msdribbon.com/" },
        { "@type": "ListItem", "position": 2, "name": "Blogs", "item": "https://msdribbon.com/" },
        { "@type": "ListItem", "position": 3, "name": TITLE_FULL, "item": URL }
      ]
    }
  ]
}, null, 2);

if (!html.includes('__JSONLD__')) { console.error('FATAL: 占位符未找到'); process.exit(1); }
html = html.replace('__JSONLD__', jsonld);
fs.writeFileSync(artPath, html, 'utf8');
console.log(`✓ JSON-LD 已注入: ${artPath}`);

// ---- 口径检查：禁止 2004 / Smith Ribbon ----
const bad = [];
if (/\b2004\b/.test(html)) bad.push('2004');
if (/Smith\s*Ribbon/i.test(html)) bad.push('Smith Ribbon');
if (bad.length) { console.error('FATAL: 口径违规: ' + bad.join(', ')); process.exit(1); }
if (!html.includes('since 2007')) { console.error('FATAL: 缺少 since 2007 口径'); process.exit(1); }
console.log('✓ 口径检查通过 (since 2007, 无 Smith Ribbon, 无 2004)');

// ---- 目录形式 (dir/index.html) ----
const dirPath = path.join(ROOT, 'blog', SLUG, 'index.html');
fs.mkdirSync(path.dirname(dirPath), { recursive: true });
fs.writeFileSync(dirPath, html, 'utf8');
console.log(`✓ 目录形式已写入: ${dirPath}`);

// ---- blog/index.html: 在 "Featured sourcing guides" 区块首位插入卡片 ----
const idxPath = path.join(ROOT, 'blog', 'index.html');
let idx = fs.readFileSync(idxPath, 'utf8');
if (!idx.includes(SLUG)) {
  const anchor = `<article class="news-card" data-component="article-card">
        <div class="news-card__media"><img src="/assets/images/cat-satin-ribbons.jpg" alt="Custom ribbon manufacturer guide for corporate gifting and promotional merchandise" width="800" height="800" loading="lazy" decoding="async"></div>`;
  if (!idx.includes(anchor)) { console.error('FATAL: blog/index.html 锚点未找到'); process.exit(1); }
  const card = `<article class="news-card" data-component="article-card">
        <div class="news-card__media"><img src="/assets/images/cat-satin-ribbons.jpg" alt="Custom ribbon design brief and specification template for OEM buyers" width="800" height="800" loading="lazy" decoding="async"></div>
        <div class="news-card__body">
          <p class="news-card__meta">13 min read</p>
          <h2 class="news-card__title">Custom Ribbon Design Brief: How to Write a Spec That Gets Quoted Right</h2>
          <p class="t-body-sm muted-text">A custom ribbon manufacturer&#39;s guide to writing a specification that gets quoted accurately: 14 fields to specify, the omissions that cause requotes and rework, and a reusable template.</p>
          <a class="inline-link news-card__link" href="/blog/${SLUG}">Read more<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg></a>
        </div>
      </article>
`;
  idx = idx.replace(anchor, card + anchor, 1);
  const m = idx.match(/<p class="result-count" aria-live="polite">(\d+) items<\/p>/);
  if (m) {
    idx = idx.replace(
      `<p class="result-count" aria-live="polite">${m[1]} items</p>`,
      `<p class="result-count" aria-live="polite">${Number(m[1]) + 1} items</p>`
    );
  }
  fs.writeFileSync(idxPath, idx, 'utf8');
  console.log('✓ blog/index.html 已插入新文章卡片');
} else {
  console.log('✓ blog/index.html 卡片已存在');
}

// ---- _routes.txt ----
const routesPath = path.join(ROOT, '_routes.txt');
let routes = fs.readFileSync(routesPath, 'utf8');
const route = `/blog/${SLUG}`;
if (!routes.includes(route)) {
  routes = routes.replace(/\s*$/, '\n') + route + '\n';
  fs.writeFileSync(routesPath, routes, 'utf8');
  console.log('✓ _routes.txt 已追加路由');
} else {
  console.log('✓ _routes.txt 路由已存在');
}

// ---- sitemap.xml: lastmod 全部更新 + 新增文章 ----
const smPath = path.join(ROOT, 'sitemap.xml');
let sm = fs.readFileSync(smPath, 'utf8');
sm = sm.replace(/<lastmod>[^<]*<\/lastmod>/g, `<lastmod>${DATE}</lastmod>`);
if (!sm.includes(route)) {
  const entry = `    <url>\n        <loc>${URL}</loc>\n        <lastmod>${DATE}</lastmod>\n        <changefreq>monthly</changefreq>\n        <priority>0.8</priority>\n    </url>\n`;
  const idx2 = sm.lastIndexOf('</urlset>');
  if (idx2 === -1) { console.error('FATAL: </urlset> 未找到'); process.exit(1); }
  sm = sm.slice(0, idx2) + entry + sm.slice(idx2);
}
fs.writeFileSync(smPath, sm, 'utf8');
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const dupes = locs.filter((v, i) => locs.indexOf(v) !== i);
console.log(`✓ sitemap.xml 已更新: ${locs.length} URLs, 重复 ${dupes.length}`);
if (dupes.length) { console.error('FATAL: sitemap 有重复 URL: ' + [...new Set(dupes)].join(', ')); process.exit(1); }

console.log('\n全部完成 ✅');
