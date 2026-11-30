#!/usr/bin/env node
// build-article-ordermgmt.js — 生成「Custom Ribbon Order Management & Communication Protocol」B2B 文章
const fs = require('fs');
const path = require('path');

const SLUG = 'custom-ribbon-order-management-communication-protocol-guide';
const SITE = 'https://msdribbon.com';
const URL = `${SITE}/blog/${SLUG}`;
const DATE = '2026-11-30T08:20:00+00:00';

const TITLE = 'Custom Ribbon Order Management: Communication Protocol | MSD Ribbon';
const OG_TITLE = 'Custom Ribbon Order Management: A Buyer-Supplier Communication Protocol for Ribbon Manufacturers';
const DESC = 'Custom ribbon order management guide for OEM buyers: order records, update cadence, change control, shortage handling and supplier escalation for ribbon makers.';

const BODY = fs.readFileSync('/tmp/om_body.html', 'utf8');
const FAQ = JSON.parse(fs.readFileSync('/tmp/om_faq.json', 'utf8'));

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      '@id': `${URL}#article`,
      headline: OG_TITLE,
      description: DESC,
      url: URL,
      mainEntityOfPage: { '@type': 'WebPage', '@id': URL },
      datePublished: DATE,
      dateModified: DATE,
      inLanguage: 'en',
      image: `${SITE}/og-image.jpg`,
      author: { '@id': `${SITE}/#organization` },
      publisher: { '@id': `${SITE}/#organization` },
      about: [
        'Custom ribbon order management',
        'Ribbon manufacturer communication protocol',
        'Custom ribbon purchase order specification',
        'Ribbon production status updates',
        'Ribbon order change control',
        'Ribbon shortage and substitution handling',
        'Ribbon supplier escalation path',
        'Buyer supplier order acknowledgement',
        'Custom ribbon lead time tracking',
        'Custom ribbon manufacturer'
      ],
      wordCount: 3900
    },
    {
      '@type': 'FAQPage',
      '@id': `${URL}#faq`,
      mainEntity: FAQ.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    }
  ]
};

const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${TITLE}</title>
    <meta name="description" content="${DESC}">
    <link rel="canonical" href="${URL}">
    <link rel="alternate" hreflang="en" href="${URL}">
    <link rel="alternate" hreflang="x-default" href="${URL}">
    <meta property="og:title" content="${OG_TITLE}">
    <meta property="og:description" content="${DESC}">
    <meta property="og:url" content="${URL}">
    <meta property="og:type" content="article">
    <meta property="og:image" content="${SITE}/og-image.jpg">
    <meta property="og:image:width" content="1424">
    <meta property="og:image:height" content="752">
    <meta property="og:image:alt" content="Xiamen Meisida Decoration Co., Ltd. - custom ribbon and bow manufacturer in Xiamen, China">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${OG_TITLE}">
    <meta name="twitter:description" content="${DESC}">
    <meta name="twitter:image" content="${SITE}/og-image.jpg">
    <meta property="article:published_time" content="${DATE}">
    <meta property="article:modified_time" content="${DATE}">
    <meta property="article:author" content="Xiamen Meisida Decoration Co., Ltd.">
    <meta property="article:section" content="Sourcing Guides">
    <meta property="article:tag" content="custom ribbon order management">
    <meta property="article:tag" content="ribbon manufacturer communication protocol">
    <meta property="article:tag" content="custom ribbon purchase order">
    <meta property="article:tag" content="ribbon production status updates">
    <meta property="article:tag" content="ribbon order change control">
    <meta property="article:tag" content="ribbon shortage handling">
    <meta property="article:tag" content="ribbon supplier escalation">
    <meta property="article:tag" content="ribbon order acknowledgement">
    <meta property="article:tag" content="ribbon lead time tracking">
    <meta property="article:tag" content="custom ribbon manufacturer">
</head>
    <meta name="google-site-verification" content="BYcK-w4SYVEjTT9PHjXBP_KeIBrGtAr9rSXwwJrlNJo" />
    <meta name="msvalidate.01" content="ECF29653135740CD77EEF5074F931DF4" />

    <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
    </script>

    <article>
        <h1>Custom Ribbon Order Management: A Buyer-Supplier Communication Protocol for Ribbon Manufacturers</h1>
${BODY}
</html>
`;

const OUT = path.join(__dirname, 'blog', `${SLUG}.html`);
fs.writeFileSync(OUT, html, 'utf8');

const DIR = path.join(__dirname, 'blog', SLUG);
fs.mkdirSync(DIR, { recursive: true });
fs.writeFileSync(path.join(DIR, 'index.html'), html, 'utf8');

const text = html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const words = text.split(' ').filter(w => /[A-Za-z0-9]/.test(w)).length;
console.log('written:', OUT);
console.log('written:', path.join(DIR, 'index.html'));
console.log('bytes:', fs.statSync(OUT).size);
console.log('approx words:', words);
console.log('FAQ count:', FAQ.length);
console.log('desc length:', DESC.length);
console.log('title length:', TITLE.length);
console.log('og_title length:', OG_TITLE.length);
if (DESC.length < 150 || DESC.length > 160) console.log('WARN: desc length outside 150-160');
if (TITLE.length > 70) console.log('WARN: title longer than 70');
