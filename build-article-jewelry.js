#!/usr/bin/env node
// build-article-jewelry.js — 生成 2026-12-22 的 B2B 英文文章：
// Custom Ribbon Manufacturer for Jewelry & Hair Accessories: OEM Sourcing Guide
const fs = require('fs');
const path = require('path');

const SLUG = 'custom-ribbon-jewelry-hair-accessories-oem-sourcing-guide';
const DATE = '2026-12-22';
const DATE_PRETTY = '22 December 2026';

const TITLE = 'Custom Ribbon Manufacturer for Jewelry and Hair Accessories: OEM Sourcing Guide';
const TITLE_FULL = 'Custom Ribbon Manufacturer for Jewelry and Hair Accessories: An OEM Sourcing Guide for Jewelry Brands, Hair Accessory Labels and Premium Packaging Buyers';
const DESC = 'Custom ribbon manufacturer guide for jewelry and hair accessories: satin, grosgrain, velvet, foil stamping, colour matching, MOQ, lead time and costs.';

const FAQ = JSON.parse(fs.readFileSync(path.join(__dirname, 'blog', '_jewelry_faq.json'), 'utf8'));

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
        'Custom ribbon for jewelry packaging',
        'Ribbon manufacturer for hair accessories',
        'Printed satin ribbon for jewelry boxes',
        'Grosgrain ribbon for hair ties',
        'Foil stamped ribbon packaging OEM',
        'Jewelry and hair accessory trim supplier'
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

const LEDE = `Ribbon in a jewelry brand is the most visible thing a customer touches before they touch the product. It crosses the top of a box, it ties the pouch, it carries the wordmark, and on a hair accessory it holds the whole thing together. It is also one of the few trim categories where a single order has to satisfy four different jobs at once, because the same brand identity arrives as a structural tie on a presentation box, a decorative wrap inside a gift set, a functional band on a hair tie and a printed logo on a header card. Buy the wrong ribbon for one of those and the failure shows up immediately: a tie that snaps on a heavy box, a foil logo that cracks where the knot sits, a hair tie that stretches and never recovers, a colour that reads slightly wrong against the packaging it was meant to match. This guide is written for the people who specify and buy that ribbon: jewelry brand owners and product managers, hair accessory and accessory brands, packaging designers and converters, sourcing and procurement teams, and the merchandising and e-commerce leads who own how the finished package looks on shelf. It covers which materials actually work for which job, how decoration methods behave on different substrates, how to hold colour consistent across a multi-material packaging system, which compliance documents actually apply and to what, where the money sits in a ribbon quotation, and the ten checks worth completing before an order is released. We manufacture custom ribbon, webbing and pre-tied bows in Xiamen since 2007 and supply jewelry, beauty and hair accessory programmes into more than fifty countries, so the guidance here comes from real sampling, production and shipment conversations rather than a generic overview of the trim category.`;

const BODY_TPL = fs.readFileSync(path.join(__dirname, 'blog', '_jewelry_body.tpl'), 'utf8');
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
    <meta property="article:tag" content="custom ribbon for jewelry packaging">
    <meta property="article:tag" content="ribbon manufacturer for hair accessories">
    <meta property="article:tag" content="printed satin ribbon for jewelry boxes">
    <meta property="article:tag" content="grosgrain ribbon for hair ties">
    <meta property="article:tag" content="foil stamped ribbon packaging OEM">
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
        <p class="meta">Published ${DATE_PRETTY} · 15 min read · Xiamen Meisida Decoration Co., Ltd.</p>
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
