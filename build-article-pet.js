#!/usr/bin/env node
// build-article-pet.js — 生成新文章的目录形式 (dir/index.html) 并校验
// 站点以 GitHub Pages 根目录发布，扁平 .html 与目录形式同时存在以兼容两种路径解析
const fs = require('fs');
const path = require('path');

const SLUG = 'custom-ribbon-pet-accessories-grooming-sourcing-guide';
const ROOT = __dirname;
const FLAT = path.join(ROOT, 'blog', `${SLUG}.html`);
const DIR = path.join(ROOT, 'blog', SLUG, 'index.html');

if (!fs.existsSync(FLAT)) {
  console.error('FAIL: flat article missing:', FLAT);
  process.exit(1);
}

const html = fs.readFileSync(FLAT, 'utf8');
fs.mkdirSync(path.dirname(DIR), { recursive: true });
fs.writeFileSync(DIR, html, 'utf8');
console.log('wrote dir form:', path.relative(ROOT, DIR));

// ---- 校验 ----
const checks = [];
const push = (name, ok, extra = '') => checks.push({ name, ok, extra });

push('title 含 Custom ribbon / manufacturer 关键词',
  /<title>[^<]*(Custom Ribbon|custom ribbon)[^<]*(manufacturer|Manufacturer)[^<]*<\/title>/.test(html) ||
  /<title>[^<]*(manufacturer|Manufacturer)[^<]*(Custom Ribbon|custom ribbon)[^<]*<\/title>/.test(html),
  (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');

const md = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
push('meta description 150-160 字符', md.length >= 150 && md.length <= 160, `${md.length} chars`);

const canon = (html.match(/rel="canonical" href="([^"]*)"/) || [])[1] || '';
push('canonical 正确', canon === `https://msdribbon.com/blog/${SLUG}`, canon);

const hl = [...html.matchAll(/hreflang="([^"]*)" href="([^"]*)"/g)].map(m => m[1]);
push('hreflang en + x-default', hl.includes('en') && hl.includes('x-default'), hl.join(', '));

push('OG tags 完整',
  html.includes('property="og:title"') && html.includes('property="og:description"') &&
  html.includes('property="og:url"') && html.includes('property="og:type"') &&
  html.includes('property="og:image"'));

push('Twitter Card 完整',
  html.includes('name="twitter:card"') && html.includes('name="twitter:title"') &&
  html.includes('name="twitter:description"') && html.includes('name="twitter:image"'));

const types = [...new Set([...html.matchAll(/"\@type": "([A-Za-z]+)"/g)].map(m => m[1]))];
push('JSON-LD 含 Article', types.includes('Article'), types.join(', '));
push('JSON-LD 含 FAQPage', types.includes('FAQPage'));

const qs = (html.match(/"\@type": "Question"/g) || []).length;
push('FAQ 5-7 条', qs >= 5 && qs <= 7, `${qs} questions`);
push('正文含可见 FAQ 板块', html.includes('<section class="faq">'));
push('可见 FAQ 条目数匹配', (html.match(/class="faq-item"/g) || []).length === qs,
  `${(html.match(/class="faq-item"/g) || []).length} visible / ${qs} jsonld`);

// 口径
push('无 2004', !html.includes('2004'));
push('无 Smith Ribbon', !/Smith\s*Ribbon/i.test(html));
push('含 since 2007', html.includes('since 2007'));

// 字数
const body = html.split('<body>')[1] || '';
const words = (body.replace(/<[^>]+>/g, ' ').match(/[A-Za-z][A-Za-z'-]*/g) || []).length;
push('正文 1200 词以上', words >= 1200, `${words} words`);

let fail = 0;
for (const c of checks) {
  if (!c.ok) fail++;
  console.log(`${c.ok ? 'OK  ' : 'FAIL'} ${c.name}${c.extra ? ' — ' + c.extra : ''}`);
}
console.log(fail === 0 ? '\nALL CHECKS PASSED' : `\n${fail} CHECK(S) FAILED`);
process.exit(fail === 0 ? 0 : 1);
