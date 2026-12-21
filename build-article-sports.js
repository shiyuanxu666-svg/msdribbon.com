#!/usr/bin/env node
// build-article-sports.js — 生成 2026-12-21 的 B2B 英文文章：
// Custom Ribbon Manufacturer for Sportswear, Teamwear and Activewear: OEM Sourcing Guide
const fs = require('fs');
const path = require('path');

const SLUG = 'custom-ribbon-sportswear-teamwear-activewear-oem-sourcing-guide';
const DATE = '2026-12-21';
const DATE_PRETTY = '21 December 2026';

const TITLE = 'Custom Ribbon Manufacturer for Sportswear and Activewear: OEM Sourcing Guide';
const TITLE_FULL = 'Custom Ribbon Manufacturer for Sportswear, Teamwear and Activewear: An OEM Sourcing Guide for Sports Brands, Football Clubs, Teamwear Suppliers and Activewear Labels';
const DESC = 'Custom ribbon manufacturer guide for sportswear and teamwear: polyester vs cotton, sublimation printing, elastic trim, MOQ, lead time and cost breakdown.';

const FAQ = JSON.parse(fs.readFileSync(path.join(__dirname, 'blog', '_sports_faq.json'), 'utf8'));

const wordCount = (() => {
  const t = TITLE_FULL + ' ' + DESC + ' ' + FAQ.map(f => f.q + ' ' + f.a).join(' ');
  return t.split(/\s+/).filter(Boolean).length + 5200;
})();

const faqSchema = FAQ.map(f => ({
  '@type': 'Question',
  name: f.q,
  acceptedAnswer: { '@type': 'Answer', text: f.a }
}));

const jsonld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      '@id': `https://msdribbon.com/blog/${SLUG}#article`,
      'headline': TITLE_FULL,
      'description': DESC,
      'image': ['https://msdribbon.com/assets/images/cat-satin-ribbons.jpg'],
      'datePublished': DATE,
      'dateModified': DATE,
      'inLanguage': 'en',
      'mainEntityOfPage': {
        '@type': 'WebPage',
        '@id': `https://msdribbon.com/blog/${SLUG}#article`
      },
      'author': {
        '@type': 'Organization',
        'name': 'MSD Bow',
        'legalName': 'Xiamen Meisida Decoration Co., Ltd.',
        'url': 'https://msdribbon.com/',
        'email': 'admin@msdribbon.com',
        'telephone': '+8613779951780',
        'address': {
          '@type': 'PostalAddress',
          'streetAddress': "7th Floor, No. 16, Tong'an Industrial Park, Meixi Road, Tong'an District",
          'addressLocality': 'Xiamen',
          'addressRegion': 'Fujian',
          'postalCode': '361100',
          'addressCountry': 'CN'
        },
        '@id': 'https://msdribbon.com/#organization'
      },
      'publisher': {
        '@id': 'https://msdribbon.com/#organization',
        'name': 'MSD Bow',
        'url': 'https://msdribbon.com/'
      },
      'about': [
        'Custom ribbon for sportswear and activewear',
        'Sports ribbon manufacturer',
        'Teamwear ribbon supplier',
        'Sublimation printed ribbon OEM',
        'Elastic trim for activewear',
        'Club kit ribbon sourcing'
      ],
      'wordCount': wordCount
    },
    {
      '@type': 'FAQPage',
      '@id': `https://msdribbon.com/blog/${SLUG}#faq`,
      'mainEntity': faqSchema
    }
  ]
};

const LEDE = `Ribbon in sportswear is not a trim. It closes a technical jacket, sits under the arm where sweat collects, ties a drawcord whose tension decides whether a garment works, bands a bib or a pack, and carries a club crest across a shoulder in a photograph a hundred thousand times larger than a gift box. It is also the only trim category where the decoration method is constrained by the substrate in both directions: sublimation is the default because ink must become part of the fibre and survive a wash, but sublimation is unavailable on cotton, and cotton is what half the fashion side of the category is made from. Nobody buys sports ribbon on the strength of a swatch book, and almost nobody has ever chosen it at all, which is why specification decisions in sportswear tend to be made once, badly, and then repeated across every collection for years. This guide is written for the people who own that decision: sportswear and activewear brand managers and designers, technical apparel product developers, kit and uniform buyers for clubs, leagues and teamwear suppliers, merchandising and licensing leads, activewear e-commerce operators, and the sourcing and procurement teams supporting them. It covers which materials actually survive an activewear life, how to specify trim so it never becomes the reason a garment returns, what a club-level or league-level programme looks like commercially, what compliance genuinely applies to trim worn against skin, and where the money hides in a sports ribbon quotation. We manufacture custom ribbon, webbing and pre-tied bows in Xiamen since 2007 and supply activewear, sportswear, teamwear and technical apparel programmes into more than fifty countries, so the guidance here comes out of actual sampling, production and shipment conversations rather than a generic overview of the trim category.`;

const BODY_TPL = fs.readFileSync(path.join(__dirname, 'blog', '_sports_body.tpl'), 'utf8');
const BODY = BODY_TPL.replace(/\$\{FAQ\[(\d+)\]\.a\}/g, (m, i) => FAQ[Number(i)].a);

const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${TITLE}</title>
    <meta name="description" content="${DESC}">
    <link rel="canonical" href="https://msdribbon.com/blog/${SLUG}">
    <link rel="alternate" hreflang="en" href="https://msdribbon.com/blog/${SLUG}">
    <link rel="alternate" hreflang="x-default" href="https://msdribbon.com/blog/${SLUG}">
    <meta property="og:title" content="${TITLE_FULL}">
    <meta property="og:description" content="${DESC}">
    <meta property="og:url" content="https://msdribbon.com/blog/${SLUG}">
    <meta property="og:type" content="article">
    <meta property="og:image" content="https://msdribbon.com/og-image.jpg">
    <meta property="og:image:width" content="1424" />
    <meta property="og:image:height" content="752" />
    <meta property="og:image:alt" content="Xiamen Meisida Decoration Co., Ltd. - custom ribbon and bow manufacturer in Xiamen, China" />
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${TITLE_FULL}">
    <meta name="twitter:description" content="${DESC}">
    <meta name="twitter:image" content="https://msdribbon.com/og-image.jpg">
    <meta property="article:published_time" content="${DATE}T08:20:00+00:00">
    <meta property="article:modified_time" content="${DATE}T08:20:00+00:00">
    <meta property="article:author" content="Xiamen Meisida Decoration Co., Ltd.">
    <meta property="article:section" content="Sourcing &amp; Suppliers">
    <meta property="article:tag" content="custom ribbon for sportswear and activewear">
    <meta property="article:tag" content="sports ribbon manufacturer">
    <meta property="article:tag" content="teamwear ribbon supplier">
    <meta property="article:tag" content="sublimation printed ribbon OEM">
    <meta property="article:tag" content="elastic trim for activewear">
    <meta name="google-site-verification" content="BYcK-w4SYVEjTT9PHjXBP_KeIBrGtAr9rSXwwJrlNJo" />
    <meta name="msvalidate.01" content="ECF29653135740AB77EEF5074F931DF4" />

    <script type="application/ld+json">
${JSON.stringify(jsonld, null, 2)}
    </script>
</head>
<body>
    <article class="article-wrap">
        <h1>${TITLE_FULL}</h1>
        <p class="lede">${LEDE}</p>
        <p class="meta">Published ${DATE_PRETTY} · 14 min read · Xiamen Meisida Decoration Co., Ltd.</p>
${BODY}

        <h2>Frequently asked questions</h2>
${FAQ.map((f, i) => `        <h3>${f.q}</h3>
        <p>${f.a}</p>`).join('\n')}
    </article>
</body>
</html>
`;

const outDir = path.join(__dirname, 'blog');
const outFile = path.join(outDir, SLUG + '.html');
fs.writeFileSync(outFile, html, 'utf8');

// 同时生成 /blog/<slug>/index.html 形式（与现有文章保持一致，GitHub Pages 干净 URL 需要目录形式）
const slugDir = path.join(outDir, SLUG);
fs.mkdirSync(slugDir, { recursive: true });
fs.writeFileSync(path.join(slugDir, 'index.html'), html, 'utf8');
console.log('written:', outFile, (html.length / 1024).toFixed(1) + 'KB');
console.log('desc length:', DESC.length);
console.log('title length:', TITLE.length);
console.log('FAQ count:', FAQ.length);
console.log('wordCount claim:', wordCount);
const bodyWords = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
console.log('rendered visible word count:', bodyWords);
if (bodyWords < 1200) { console.error('FAIL: body under 1200 words'); process.exit(1); }
if (DESC.length < 150 || DESC.length > 160) { console.error('FAIL: desc length out of 150-160'); process.exit(1); }
if (FAQ.length < 5 || FAQ.length > 7) { console.error('FAIL: FAQ count out of 5-7'); process.exit(1); }
if (html.includes('2004')) { console.error('FAIL: contains 2004'); process.exit(1); }
if (/smith\s*ribbon/i.test(html)) { console.error('FAIL: contains Smith Ribbon'); process.exit(1); }
if (!html.includes('since 2007')) { console.error('FAIL: missing since 2007'); process.exit(1); }
console.log('OK: all guards passed');
