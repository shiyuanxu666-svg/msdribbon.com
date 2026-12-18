#!/usr/bin/env bash
# build-and-verify-wedding.sh — 构建并校验 2026-12-18 新文章
set -u
cd /workspace/new-site
SLUG="custom-ribbon-wedding-bridal-industry-oem-sourcing-guide"

echo "===== 1. 文章源文件存在性 ====="
ls -la blog/${SLUG}.html blog/${SLUG}/index.html

echo
echo "===== 2. 启动静态服务器 ====="
pkill -f static-server.js 2>/dev/null
sleep 1
node static-server.js > /tmp/static-server.log 2>&1 &
sleep 2
curl -s -o /dev/null -w "server root: %{http_code}\n" http://127.0.0.1:8790/
curl -s -o /dev/null -w "server /blog/${SLUG}: %{http_code}\n" http://127.0.0.1:8790/blog/${SLUG}

echo
echo "===== 3. prerender 只跑新路由 ====="
cp _routes.txt /tmp/routes-backup.txt
printf '/blog/%s\n' "$SLUG" > _routes.txt
node prerender.js 2>&1 | tail -6
cp /tmp/routes-backup.txt _routes.txt
echo "routes restored: $(wc -l < _routes.txt) lines"

echo
echo "===== 4. 校验 prerender 产物 ====="
P="_prerendered/blog/${SLUG}/index.html"
if [ -f "$P" ]; then
  echo "产物存在: $P ($(wc -c < "$P") bytes)"
  echo "--- title ---"; grep -o '<title>[^<]*</title>' "$P" | head -1
  echo "--- canonical ---"; grep -o 'rel="canonical" href="[^"]*"' "$P" | head -1
  echo "--- hreflang ---"; grep -o 'hreflang="[^"]*" href="[^"]*"' "$P" | head -3
  echo "--- JSON-LD types ---"; grep -o '"@type": "[A-Za-z]*"' "$P" | sort -u | tr '\n' ' '; echo
  echo "--- FAQ count ---"; grep -o '"@type": "Question"' "$P" | wc -l
  echo "--- 口径检查 ---"
  if grep -q '2004' "$P"; then echo "FAIL: 含 2004"; else echo "OK: 无 2004"; fi
  if grep -qi 'Smith *Ribbon' "$P"; then echo "FAIL: 含 Smith Ribbon"; else echo "OK: 无 Smith Ribbon"; fi
  if grep -q 'since 2007' "$P"; then echo "OK: 含 since 2007"; else echo "WARN: 未见 since 2007"; fi
else
  echo "FAIL: 产物缺失 $P"
fi

echo
echo "===== 5. sitemap 校验 ====="
python3 - <<'PY'
import re
sm=open('/workspace/new-site/sitemap.xml',encoding='utf-8').read()
locs=re.findall(r'<loc>([^<]+)</loc>',sm)
dupes=[l for i,l in enumerate(locs) if l in locs[:i]]
print(f"URL 总数: {len(locs)}")
print(f"重复 URL: {len(dupes)}")
new='https://msdribbon.com/blog/custom-ribbon-wedding-bridal-industry-oem-sourcing-guide'
print(f"新文章已收录: {new in locs}")
print(f"lastmod 日期种类: {sorted(set(re.findall(r'<lastmod>([^<]+)</lastmod>',sm)))}")
PY

echo
echo "===== 6. blog 列表页新卡片 ====="
grep -c "custom-ribbon-wedding-bridal-industry-oem-sourcing-guide" blog/index.html
grep -o '<p class="result-count"[^>]*>[^<]*</p>' blog/index.html

echo
echo "===== 7. 源文件 SEO 断言 ====="
node verify-article-wedding.js

echo
echo "===== 8. git 状态 ====="
git status --porcelain | head -20

pkill -f static-server.js 2>/dev/null
echo "完成"
