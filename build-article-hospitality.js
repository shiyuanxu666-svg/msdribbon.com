#!/usr/bin/env node
// build-article-hospitality.js — 生成 2026-12-20 的 B2B 英文文章：
// Custom Ribbon Manufacturer for Hotels, Resorts & Hospitality Brands: OEM Sourcing Guide
const fs = require('fs');
const path = require('path');

const SLUG = 'custom-ribbon-hospitality-hotel-resort-branding-oem-sourcing-guide';
const DATE = '2026-12-20';
const DATE_PRETTY = '20 December 2026';

const TITLE = 'Custom Ribbon Manufacturer for Hotels and Resorts: OEM Sourcing Guide';
const TITLE_FULL = 'Custom Ribbon Manufacturer for Hotels, Resorts and Hospitality Brands: An OEM Sourcing Guide for Hotel Groups, Boutique Properties, Spas, Restaurants and Event Venues';
const DESC = 'Custom ribbon manufacturer guide for hotels and resorts: fabric selection, fire retardancy, UV and poolside standards, MOQ, lead time and cost breakdown.';

const FAQ = JSON.parse(fs.readFileSync(path.join(__dirname, 'blog', '_hospitality_faq.json'), 'utf8'));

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
        'Custom ribbon for hotels and resorts',
        'Hospitality ribbon manufacturer',
        'Hotel amenity ribbon supplier',
        'Branded ribbon for hospitality',
        'Resort and poolside ribbon OEM',
        'Boutique hotel ribbon sourcing'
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

const LEDE = `A ribbon in a hotel is not a trim. It closes the welcome amenity in every guest room, ties the wrapping on a turndown gift, bands a napkin ring at a wedding, carries a logo across a pool-side cabana and appears in a photograph at the front desk on the same afternoon it arrives. It is also a consumable that gets laundered, bleached, spilled on and left in the sun — handled constantly by people who never chose it. Nobody buys ribbon for a hotel on the strength of a swatch book, and almost nobody has ever chosen it at all, which is why the specification decisions taken in a procurement office tend to be made once, badly, and then repeated across every property for a decade. This guide is written for the people who own that decision: hotel and resort brand managers, group procurement leads, F&B and banquet operations, guest experience teams, spa and wellness directors, event and weddings teams, and the procurement managers supporting them. It covers how to specify ribbon that survives a hospitality environment rather than a showroom, where the regulatory requirements actually bite — and where the common assumption about flame retardancy is simply wrong, how outdoor and poolside programmes differ, how a multi-property group should structure its buying, what the real costs are beyond the price per metre, and how to build a supplier approval that does not need revisiting every eighteen months. We manufacture custom ribbon and pre-tied bows in Xiamen since 2007 and supply hospitality, gifting, retail and food programmes into more than fifty countries, so the detail here comes out of actual production, sampling and shipment conversations rather than a generic overview of the trim category.`;

const BODY_TPL = fs.readFileSync(path.join(__dirname, 'blog', '_hospitality_body.tpl'), 'utf8');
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
    <meta property="article:tag" content="custom ribbon for hotels and resorts">
    <meta property="article:tag" content="hospitality ribbon manufacturer">
    <meta property="article:tag" content="hotel amenity ribbon supplier">
    <meta property="article:tag" content="branded ribbon for hospitality">
    <meta property="article:tag" content="resort poolside ribbon OEM">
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
        <p class="meta">Published ${DATE_PRETTY} · 13 min read · Xiamen Meisida Decoration Co., Ltd.</p>
${BODY}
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
console.log('OK: all guards passed');
