#!/usr/bin/env node
// build-article-ecommerce.js — 生成「Custom Ribbon E-commerce Fulfilment & Packaging Requirements」B2B 文章
const fs = require('fs');
const path = require('path');

const SLUG = 'custom-ribbon-ecommerce-fulfilment-packaging-requirements-guide';
const SITE = 'https://msdribbon.com';
const URL = `${SITE}/blog/${SLUG}`;
const DATE = '2026-12-03T08:20:00+00:00';

const TITLE = 'Custom Ribbon E-commerce Packaging & Fulfilment Guide | MSD Ribbon';
const OG_TITLE = 'Custom Ribbon E-commerce Fulfilment: Packaging, Polybag and Carton Requirements for OEM Sellers';
const DESC = 'Custom ribbon e-commerce packaging guide for OEM sellers: polybag suffocation warnings, FNSKU label placement, carton dimensions and dimensional weight';

const BODY = fs.readFileSync('/tmp/ec_body.html', 'utf8');
const FAQ = JSON.parse(fs.readFileSync('/tmp/ec_faq.json', 'utf8'));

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
        'Custom ribbon e-commerce packaging',
        'Ribbon polybag suffocation warning',
        'Custom ribbon FNSKU label placement',
        'Ribbon carton specification',
        'Custom ribbon dimensional weight',
        'Ribbon multi-market packaging compliance',
        'Custom ribbon label data management',
        'Ribbon fulfilment centre requirements',
        'Custom ribbon manufacturer'
      ],
      wordCount: 5216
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

const faqHtml = FAQ.map(f => `<div class="faq-item">
<h3>${f.q}</h3>
<p>${f.a}</p>
</div>`).join('\n\n');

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
    <meta property="article:tag" content="custom ribbon e-commerce packaging">
    <meta property="article:tag" content="ribbon polybag suffocation warning">
    <meta property="article:tag" content="custom ribbon FNSKU label">
    <meta property="article:tag" content="ribbon carton specification">
    <meta property="article:tag" content="custom ribbon dimensional weight">
    <meta property="article:tag" content="ribbon multi-market packaging compliance">
    <meta property="article:tag" content="custom ribbon label data">
    <meta property="article:tag" content="ribbon fulfilment centre requirements">
    <meta property="article:tag" content="custom ribbon manufacturer">
</head>
    <meta name="google-site-verification" content="BYcK-w4SYVEjTT9PHjXBP_KeIBrGtAr9rSXwwJrlNJo" />
    <meta name="msvalidate.01" content="ECF29653135740CD77EEF5074F931DF4" />

    <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
    </script>

    <article>
        <h1>${OG_TITLE}</h1>
${BODY}
<div class="faq-list">

${faqHtml}

</div>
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
if (words < 1200) console.log('WARN: word count under 1200');
