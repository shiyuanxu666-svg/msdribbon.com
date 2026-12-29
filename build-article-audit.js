#!/usr/bin/env node
// build-article-audit.js — 生成 2026-12-29 的 B2B 英文文章：
// Custom Ribbon Manufacturer Factory Audit & Social Compliance Guide
const fs = require('fs');
const path = require('path');

const SLUG = 'custom-ribbon-manufacturer-factory-audit-social-compliance-guide';
const DATE = '2026-12-29';
const DATE_PRETTY = '29 December 2026';

const TITLE = 'Custom Ribbon Manufacturer Factory Audit Guide';
const TITLE_FULL = 'Custom Ribbon Manufacturer Factory Audit and Social Compliance Guide: BSCI, SEDEX SMETA and SA8000 Decoded for Overseas Buyers';
const DESC = 'Custom ribbon manufacturer factory audit guide: BSCI, SEDEX SMETA and SA8000 codes decoded, audit preparation checklist, findings, closures and traceability.';

const FAQ = JSON.parse(fs.readFileSync(path.join(__dirname, 'blog', '_audit_faq.json'), 'utf8'));

const faqSchema = FAQ.map(f => ({
  '@type': 'Question',
  name: f.q,
  acceptedAnswer: { '@type': 'Answer', text: f.a }
}));

const BODY_TPL = fs.readFileSync(path.join(__dirname, 'blog', '_audit_body.tpl'), 'utf8');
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
      'image': ['https://msdribbon.com/og-image.jpg'],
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
        'Custom ribbon manufacturer factory audit',
        'BSCI audit for ribbon suppliers',
        'SEDEX SMETA social compliance audit',
        'SA8000 social certification',
        'Ribbon supplier audit preparation checklist',
        'Subcontractor traceability for ribbon'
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

const LEDE = `A social compliance audit is the only point in the ribbon supply chain where a buyer walks inside the factory instead of reading a description of it. Everything before that — the certificate forwarded by email, the compliance statement on the website, the questionnaire returned in a week — is a claim about a facility rather than a verification of one, and the gap between the two is where the risk sits. For custom ribbon the gap is unusually wide, because a single finished roll often passes through weaving, dyeing, printing, finishing and packing, frequently at different facilities, so the buyer who assumes that "the manufacturer" is one building is frequently negotiating with a chain they have never seen. This guide is written for overseas brand owners, importers, retailers and procurement managers who buy custom ribbon, webbing, elastic, cord or pre-tied bows and who need to know what a factory audit actually establishes, how to prepare for one, and how to read what comes back. It covers why the audit belongs in risk management rather than in someone else's paperwork, how to decide whether a programme justifies one, how to decode BSCI, SEDEX SMETA, SA8000 and the environmental certifications that buyers routinely mix up with social codes, what auditors physically look at in a ribbon plant, why chemical storage and traceability are the two highest-value outputs of the visit, how to classify and close a nonconformity without overreacting or underreacting, and how to structure a risk-based audit programme that produces evidence rather than a certificate drawer. We manufacture custom ribbon, webbing, elastic, cord and pre-tied bows in Xiamen since 2007 and host buyer audits on our own site, so the guidance here is drawn from running those programmes rather than from a general overview of the topic.`;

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
    <meta property="article:tag" content="custom ribbon manufacturer factory audit">
    <meta property="article:tag" content="BSCI audit for ribbon suppliers">
    <meta property="article:tag" content="SEDEX SMETA social compliance audit">
    <meta property="article:tag" content="ribbon supplier audit preparation checklist">
    <meta property="article:tag" content="subcontractor traceability for ribbon">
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
if (!html.includes('"FAQPage"')) { console.error('FAIL: missing FAQPage schema'); process.exit(1); }
if (!html.includes('"Article"')) { console.error('FAIL: missing Article schema'); process.exit(1); }
console.log('OK: all guards passed');
