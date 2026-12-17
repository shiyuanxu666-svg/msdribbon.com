#!/usr/bin/env node
// build-article-retaildisplay.js
// 生成 Custom Ribbon for Retail Display 文章，并注入 JSON-LD、更新 blog/index.html / sitemap.xml / _routes.txt
const fs = require('fs');
const path = require('path');

const ROOT = '/workspace/new-site';
const SLUG = 'custom-ribbon-retail-display-visual-merchandising-guide';
const URL = `https://msdribbon.com/blog/${SLUG}`;
const DATE = '2026-12-17';
const IMG = 'https://msdribbon.com/assets/images/cat-satin-ribbons.jpg';
const TITLE_SEO = 'Custom Ribbon for Retail Display: Visual Merchandising Sourcing Guide | MSD Ribbon';
const TITLE_FULL = 'Custom Ribbon for Retail Display and Visual Merchandising: A Sourcing Guide for Brand Merchandisers';
const DESC = 'Custom ribbon for retail display explained: material and width selection, POS and gift-with-purchase specs, colour strategy, and a sourcing checklist.';

const FAQS = JSON.parse(fs.readFileSync(path.join(ROOT, '.art_parts', '_retail_faq.json'), 'utf8'));
let BODY = fs.readFileSync(path.join(ROOT, '.art_parts', '_retail_body.part'), 'utf8');
// 展开正文里的 FAQ 模板片段
BODY = BODY.replace(/\$\{FAQS\.map\(\(\[q, a\]\) => `([\s\S]*?)`\)\.join\('\\n'\)\}/, () =>
  FAQS.map(([q, a]) => `            <div class="faq-item">
                <p class="faq-q">${q}</p>
                <p class="faq-a">${a}</p>
            </div>`).join('\n')
);

// ---------- 正文 FAQ 与 JSON-LD 一致性校验 ----------
const bodyFaqQs = [...BODY.matchAll(/<p class="faq-q">([\s\S]*?)<\/p>/g)].map(m => m[1].trim());
const bodyFaqAs = [...BODY.matchAll(/<p class="faq-a">([\s\S]*?)<\/p>/g)].map(m => m[1].trim());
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
if (FAQS.length < 5 || FAQS.length > 7) { console.error('FATAL: FAQ 数量需在 5-7'); process.exit(1); }

// ---------- 词数校验 ----------
const text = BODY.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ');
const words = (text.match(/[A-Za-z][A-Za-z'-]*/g) || []).length;
console.log(`正文词数(含 FAQ): ${words}`);
if (words < 1200) { console.error('FATAL: 正文不足 1200 词'); process.exit(1); }

// ---------- meta description 长度 ----------
console.log(`meta description: ${DESC.length} 字符`);
if (DESC.length < 150 || DESC.length > 160) { console.error('FATAL: meta description 不在 150-160 区间'); process.exit(1); }

// ---------- JSON-LD ----------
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
        "Custom ribbon for retail display",
        "Visual merchandising ribbon",
        "Custom ribbon manufacturer",
        "Gift with purchase ribbon",
        "Pre-tied bows wholesale",
        "Retail display sourcing"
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

// ---------- 组装 ----------
const styleBlock = `
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; line-height: 1.7; color: #333; }
        .article-wrap { max-width: 820px; margin: 0 auto; padding: 32px 20px 64px; }
        h1 { font-size: 2rem; line-height: 1.25; margin-bottom: 12px; }
        h2 { font-size: 1.4rem; margin-top: 40px; margin-bottom: 12px; }
        h3 { font-size: 1.1rem; margin-top: 26px; margin-bottom: 8px; }
        .lede { font-size: 1.08rem; color: #555; margin-bottom: 10px; }
        .meta { font-size: 0.85rem; color: #888; margin-bottom: 28px; }
        table { width: 100%; border-collapse: collapse; margin: 18px 0; font-size: 0.92rem; }
        th, td { border: 1px solid #e2e2e2; padding: 9px 11px; text-align: left; vertical-align: top; }
        th { background: #f6f6f6; font-weight: 600; }
        ul, ol { padding-left: 22px; margin: 14px 0; }
        li { margin-bottom: 7px; }
        .callout { background: #f5f7fa; border-left: 4px solid #2b5d8c; padding: 14px 18px; margin: 20px 0; }
        .faq { margin-top: 44px; padding-top: 24px; border-top: 2px solid #eee; }
        .faq-item { margin-bottom: 16px; }
        .faq-q { font-weight: 600; margin-bottom: 4px; }
        .faq-a { color: #555; }
        code { background: #f2f2f2; padding: 1px 5px; border-radius: 3px; font-size: 0.9em; }
    </style>
`;

const head = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${TITLE_SEO}</title>
    <meta name="description" content="${DESC}">
    <link rel="canonical" href="${URL}">
    <link rel="alternate" hreflang="en" href="${URL}">
    <link rel="alternate" hreflang="x-default" href="${URL}">
    <meta property="og:title" content="${TITLE_FULL}">
    <meta property="og:description" content="${DESC}">
    <meta property="og:url" content="${URL}">
    <meta property="og:type" content="article">
    <meta property="og:image" content="https://msdribbon.com/og-image.jpg">
    <meta property="og:image:width" content="1424" />
    <meta property="og:image:height" content="752" />
    <meta property="og:image:alt" content="Xiamen Meisida Decoration Co., Ltd. - custom ribbon and bow manufacturer in Xiamen, China" />
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${TITLE_FULL}">
    <meta name="twitter:description" content="${DESC}">
    <meta name="twitter:image" content="https://msdribbon.com/og-image.jpg">
    <meta property="article:published_time" content="2026-12-17T08:20:00+00:00">
    <meta property="article:modified_time" content="2026-12-17T08:20:00+00:00">
    <meta property="article:author" content="Xiamen Meisida Decoration Co., Ltd.">
    <meta property="article:section" content="Sourcing &amp; Suppliers">
    <meta property="article:tag" content="retail display ribbon">
    <meta property="article:tag" content="custom ribbon manufacturer">
    <meta property="article:tag" content="visual merchandising">
    <meta property="article:tag" content="gift with purchase ribbon">
    <meta property="article:tag" content="OEM ribbon buyer">
    <meta property="article:tag" content="pre-tied bows wholesale">
    <meta name="google-site-verification" content="BYcK-w4SYVEjTT9PHjXBP_KeIBrGtAr9rSXwwJrlNJo" />
    <meta name="msvalidate.01" content="ECF29653135740AB77EEF5074F931DF4" />

    <script type="application/ld+json">
${jsonld}
    </script>
${styleBlock}
</head>
`;

const html = `${head}<body>
    <article class="article-wrap">${BODY}    </article>
</body>
</html>
`;

// ---------- 口径检查 ----------
const bad = [];
if (/\b2004\b/.test(html)) bad.push('2004');
if (/Smith\s*Ribbon/i.test(html)) bad.push('Smith Ribbon');
if (bad.length) { console.error('FATAL: 口径违规: ' + bad.join(', ')); process.exit(1); }
if (!html.includes('since 2007')) { console.error('FATAL: 缺少 since 2007 口径'); process.exit(1); }
console.log('✓ 口径检查通过 (since 2007, 无 Smith Ribbon, 无 2004)');

// ---------- SEO 完整性 ----------
for (const [label, needle] of [
  ['canonical', `<link rel="canonical" href="${URL}">`],
  ['hreflang en', `<link rel="alternate" hreflang="en" href="${URL}">`],
  ['hreflang x-default', `<link rel="alternate" hreflang="x-default" href="${URL}">`],
  ['og:title', 'og:title'], ['og:description', 'og:description'], ['og:url', 'og:url'],
  ['og:image', 'og:image'], ['og:type', 'og:type'],
  ['twitter:card', 'twitter:card'], ['twitter:title', 'twitter:title'],
  ['twitter:description', 'twitter:description'], ['twitter:image', 'twitter:image'],
  ['JSON-LD Article', '"@type": "Article"'],
  ['JSON-LD FAQPage', '"@type": "FAQPage"'],
  ['FAQ 板块', '<section class="faq">']
]) {
  if (!html.includes(needle)) { console.error(`FATAL: 缺少 ${label}`); process.exit(1); }
}
console.log('✓ SEO 完整性校验通过');

// ---------- 写文件（flat + dir 两种形式）----------
const artPath = path.join(ROOT, 'blog', `${SLUG}.html`);
fs.writeFileSync(artPath, html, 'utf8');
console.log(`✓ 已写入: ${artPath}`);
const dirPath = path.join(ROOT, 'blog', SLUG, 'index.html');
fs.mkdirSync(path.dirname(dirPath), { recursive: true });
fs.writeFileSync(dirPath, html, 'utf8');
console.log(`✓ 已写入: ${dirPath}`);

// ---------- blog/index.html 卡片 ----------
const idxPath = path.join(ROOT, 'blog', 'index.html');
let idx = fs.readFileSync(idxPath, 'utf8');
if (!idx.includes(SLUG)) {
  const anchor = `<article class="news-card" data-component="article-card">
        <div class="news-card__media"><img src="/assets/images/cat-satin-ribbons.jpg" alt="Custom ribbon design brief and specification template for OEM buyers" width="800" height="800" loading="lazy" decoding="async"></div>`;
  if (!idx.includes(anchor)) { console.error('FATAL: blog/index.html 锚点未找到'); process.exit(1); }
  const card = `<article class="news-card" data-component="article-card">
        <div class="news-card__media"><img src="/assets/images/cat-satin-ribbons.jpg" alt="Custom ribbon for retail display and visual merchandising sourcing guide" width="800" height="800" loading="lazy" decoding="async"></div>
        <div class="news-card__body">
          <p class="news-card__meta">14 min read</p>
          <h2 class="news-card__title">Custom Ribbon for Retail Display and Visual Merchandising</h2>
          <p class="t-body-sm muted-text">A sourcing guide for brand merchandisers: choosing ribbon construction for in-store display, gift-with-purchase constraints, colour strategy across colourways and the cost structure behind the quote.</p>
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

// ---------- _routes.txt ----------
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

// ---------- sitemap.xml ----------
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
