#!/usr/bin/env node
// build-article-foodbev.js — 生成 2026-12-19 的 B2B 英文文章：
// Custom Ribbon for Food & Beverage Packaging: OEM Sourcing Guide
const fs = require('fs');
const path = require('path');

const SLUG = 'custom-ribbon-food-beverage-packaging-oem-sourcing-guide';
const DATE = '2026-12-19';
const DATE_PRETTY = '19 December 2026';

const TITLE = 'Custom Ribbon Manufacturer for Food and Beverage Packaging: OEM Sourcing Guide';
const TITLE_FULL = 'Custom Ribbon Manufacturer for Food and Beverage Packaging: An OEM Sourcing Guide for Confectionery Brands, Bakeries, Gift Box Producers and Retailers';
const DESC = 'Custom ribbon for food and beverage packaging: food-grade materials, certification, colour transfer and odour risks, MOQ, lead times and pricing for OEM buyers.';

const FAQ = JSON.parse(fs.readFileSync(path.join(__dirname, 'blog', '_foodbev_faq.json'), 'utf8'));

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
        'Custom ribbon for food packaging',
        'Food grade ribbon manufacturer',
        'Confectionery packaging ribbon',
        'Gift box ribbon supplier',
        'Bakery ribbon OEM',
        'Food contact ribbon'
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

const LEDE = `There is a category of ribbon work that looks trivial on a shelf and is quietly among the most regulated products you can specify. A ribbon that closes a confectionery gift box, wraps a chocolate bar, ties a bakery carton or bands a bottle of sparkling wine is not simply a branded accessory; depending on where it sits, it may be a food-contact article, and it will be handled, stored and displayed in conditions that a textile trim in a gift box never experiences. That combination — regulatory exposure on one side, and heat, grease, moisture, odour and cold-stored handling on the other — is why food and beverage packaging ribbon is often one of the last trims a brand team specifies and one of the first ones they get wrong. A ribbon that bleeds colour onto a white chocolate bar, that carries a chemical odour into a confectionery carton, or that delaminates after a fortnight in a refrigerated display case will be discovered by the customer, in the shop, in front of your brand. This guide is written for the people who own that outcome: confectionery and chocolate brands, bakery and artisan food producers, gift-box and hamper companies, beverage and sparkling-wine labels, co-branded supermarket programmes and the procurement teams supporting them. It covers how to choose a material that survives contact with food, what documentation actually has to travel with the ribbon, how to avoid the three failure modes that recur in this category, how to plan MOQ and lead time around a seasonal launch date, and how to read a quotation so that two suppliers can be compared line for line. We manufacture custom ribbon and pre-tied bows in Xiamen since 2007 and supply food, beverage, gift-box and cosmetics programmes into more than fifty countries, so the detail here comes out of actual production and documentation conversations rather than a generic overview of the trim category.`;

const BODY_TPL = fs.readFileSync(path.join(__dirname, 'blog', '_foodbev_body.tpl'), 'utf8');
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
    <meta property="article:tag" content="food packaging ribbon"> content="confectionery ribbon manufacturer">
    <meta property="article:tag" content="food grade ribbon">
    <meta property="article:tag" content="gift box ribbon supplier">
    <meta property="article:tag" content="bakery packaging ribbon">
    <meta property="article:tag" content="OEM ribbon buyer">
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
    </article>
</body>
</html>
`;

const outDir = path.join(__dirname, 'blog');
const outFile = path.join(outDir, SLUG + '.html');
fs.writeFileSync(outFile, html, 'utf8');
console.log('written:', outFile, (html.length / 1024).toFixed(1) + 'KB');
console.log('desc length:', DESC.length);
console.log('title length:', TITLE.length);
console.log('FAQ count:', FAQ.length);
console.log('wordCount claim:', wordCount);
const bodyWords = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
console.log('rendered visible word count:', bodyWords);
