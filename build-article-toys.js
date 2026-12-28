#!/usr/bin/env node
// build-article-toys.js — 生成 2026-12-23 的 B2B 英文文章：
// Custom Ribbon Manufacturer for Toys, Games & Children's Products (OEM Sourcing Guide)
const fs = require('fs');
const path = require('path');

const SLUG = 'custom-ribbon-toys-games-childrens-products-oem-sourcing-guide';
const DATE = '2026-12-23';
const DATE_PRETTY = '23 December 2026';

const TITLE = 'Custom Ribbon Manufacturer for Toys and Children Products';
const TITLE_FULL = 'Custom Ribbon Manufacturer for Toys, Games and Children\u2019s Products: An OEM Sourcing Guide for Toy Brands, Game Publishers and Children\u2019s Packaging Buyers';
const DESC = 'Custom ribbon manufacturer guide for toys and children products: satin, grosgrain, elastic, printed trim, REACH and CPSIA compliance, MOQ, lead time and cost.';

const FAQ = JSON.parse(fs.readFileSync(path.join(__dirname, 'blog', '_toys_faq.json'), 'utf8'));

const faqSchema = FAQ.map(f => ({
  '@type': 'Question',
  name: f.q,
  acceptedAnswer: { '@type': 'Answer', text: f.a }
}));

const BODY_TPL = fs.readFileSync(path.join(__dirname, 'blog', '_toys_body.tpl'), 'utf8');
const BODY = BODY_TPL
  .replace(/\$\{FAQ\[(\d+)\]\.a\}/g, (m, i) => FAQ[Number(i)].a)
  .replace(/\$\{FAQ\[(\d+)\]\.q\}/g, (m, i) => FAQ[Number(i)].q);

const wordCount = (() => {
  const t = BODY.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  return (t.match(/[A-Za-z][A-Za-z'-]*/g) || []).length;
})();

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
        'Custom ribbon for toy packaging',
        'Ribbon manufacturer for children products',
        'Printed ribbon for board game boxes',
        'Elastic ribbon for doll accessories',
        'REACH and CPSIA compliant ribbon',
        'Children product trim supplier'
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

const LEDE = `Ribbon reaches a child in more ways than most packaging buyers realise. It is the tie on the retail bag, the printed band around the gift box, the hang tag loop on a soft toy, the elastic band on a doll\u2019s hair, the woven logo on a licensed character costume, and occasionally the actual handle on a keepsake tin. What makes children\u2019s products different is not the volume but the obligation: a ribbon inside a toy has to survive a pull from a three-year-old, a cycle in a washing machine, and a chemical standard written for the age band it is sold into. That is a materially different specification from a ribbon that only ties a box, and it is why this guide exists. It is written for toy brand owners and product managers, board game publishers, children\u2019s apparel and stationery brands, packaging designers, and the sourcing and quality teams who have to sign off on the paperwork before a programme ships. It covers how to classify the job before you specify the material, which compliance standards actually apply to ribbon in a children\u2019s product and what the test report has to say, which print methods survive being played with, where the money sits in a ribbon quotation, the sampling sequence that catches problems before production starts, and the seasonal calendar that decides whether a Christmas programme is tight or late. We manufacture custom ribbon, webbing, elastic and pre-tied bows in Xiamen since 2007 and supply toy, games and party programmes into more than fifty countries, so the guidance here comes from running those programmes rather than from a general overview of the trim category.`;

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
    <meta property="article:tag" content="custom ribbon for toy packaging">
    <meta property="article:tag" content="ribbon manufacturer for children products">
    <meta property="article:tag" content="printed ribbon for board game boxes">
    <meta property="article:tag" content="elastic ribbon for doll accessories">
    <meta property="article:tag" content="REACH and CPSIA compliant ribbon">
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
        <p class="meta">Published ${DATE_PRETTY} \u00b7 15 min read \u00b7 Xiamen Meisida Decoration Co., Ltd.</p>
${BODY}

        <h2>Frequently asked questions</h2>
${FAQ.map((f, i) => `        <h3 class="faq-q">${f.q}</h3>
        <p class="faq-a">${f.a}</p>`).join('\n')}
    </article>
</body>
</html>
`;

const outDir = path.join(__dirname, 'blog');
const outFile = path.join(outDir, SLUG + '.html');
fs.writeFileSync(outFile, html, 'utf8');

// 目录形式（GitHub Pages 干净 URL 需要 dir/index.html）
const slugDir = path.join(outDir, SLUG);
fs.mkdirSync(slugDir, { recursive: true });
fs.writeFileSync(path.join(slugDir, 'index.html'), html, 'utf8');
console.log('written:', outFile, (html.length / 1024).toFixed(1) + 'KB');
console.log('desc length:', DESC.length);
console.log('title length:', TITLE.length);
console.log('FAQ count:', FAQ.length);
console.log('wordCount claim:', wordCount);

const bodyWords = html.split('<body>')[1].replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
console.log('rendered visible word count:', bodyWords);
if (bodyWords < 1200) { console.error('FAIL: body under 1200 words'); process.exit(1); }
if (DESC.length < 150 || DESC.length > 160) { console.error('FAIL: desc length out of 150-160 (' + DESC.length + ')'); process.exit(1); }
if (FAQ.length < 5 || FAQ.length > 7) { console.error('FAIL: FAQ count out of 5-7'); process.exit(1); }
if (html.includes('2004')) { console.error('FAIL: contains 2004'); process.exit(1); }
if (/smith\s*ribbon/i.test(html)) { console.error('FAIL: contains Smith Ribbon'); process.exit(1); }
if (!html.includes('since 2007')) { console.error('FAIL: missing since 2007'); process.exit(1); }
if (html.includes('${FAQ')) { console.error('FAIL: unresolved template placeholder'); process.exit(1); }
console.log('OK: all guards passed');
