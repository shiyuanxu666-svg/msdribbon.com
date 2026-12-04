#!/usr/bin/env node
// build-article-customs.js — 生成「Custom Ribbon Customs Classification & HS Code Guide」B2B 文章
const fs = require('fs');
const path = require('path');

const SLUG = 'custom-ribbon-customs-classification-hs-code-guide';
const SITE = 'https://msdribbon.com';
const URL = `${SITE}/blog/${SLUG}`;
const DATE = '2026-12-04T08:20:00+00:00';

const TITLE = 'Custom Ribbon HS Code & Customs Classification Guide | MSD Ribbon';
const OG_TITLE = 'Custom Ribbon Customs Classification: HS Codes, Duty and Origin Rules for OEM Buyers';
const DESC = 'Custom ribbon HS code guide for OEM buyers: classifying satin, grosgrain and organza ribbon, duty rates, origin rules and customs paperwork for importers.';

const BODY = fs.readFileSync('/tmp/cu_body.html', 'utf8');
const FAQ = JSON.parse(fs.readFileSync('/tmp/cu_faq.json', 'utf8'));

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
        'Custom ribbon HS code',
        'Ribbon customs classification',
        'Satin ribbon tariff code',
        'Grosgrain ribbon duty rate',
        'Organza ribbon HS code',
        'Custom ribbon country of origin',
        'Ribbon import documentation',
        'Custom ribbon manufacturer',
        'Ribbon importer of record'
      ],
      wordCount: 5400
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
    <meta property="article:tag" content="custom ribbon HS code">
    <meta property="article:tag" content="ribbon customs classification">
    <meta property="article:tag" content="satin ribbon tariff code">
    <meta property="article:tag" content="grosgrain ribbon duty rate">
    <meta property="article:tag" content="organza ribbon HS code">
    <meta property="article:tag" content="custom ribbon country of origin">
    <meta property="article:tag" content="ribbon import documentation">
    <meta property="article:tag" content="ribbon importer of record">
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
if (FAQ.length < 5 || FAQ.length > 7) console.log('WARN: FAQ count outside 5-7');
if (/2004/i.test(html)) console.log('FAIL: contains 2004');
if (/smith\s*ribbon/i.test(html)) console.log('FAIL: contains Smith Ribbon');
