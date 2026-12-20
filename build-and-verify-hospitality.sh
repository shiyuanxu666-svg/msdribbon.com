#!/usr/bin/env bash
# build-and-verify-hospitality.sh — 构建 msdribbon.com 静态产物到 dist/ 并验证新文章
set -u
cd /workspace/new-site

SLUG="custom-ribbon-hospitality-hotel-resort-branding-oem-sourcing-guide"
URL="https://msdribbon.com/blog/${SLUG}"

echo "===== 1. 启动静态服务器 ====="
pkill -f static-server.js 2>/dev/null
sleep 1
nohup node static-server.js > /tmp/static-server.log 2>&1 &
sleep 2
curl -s -o /dev/null -w "server root: %{http_code}\n" http://127.0.0.1:8790/

echo
echo "===== 2. prerender 只跑新路由 ====="
cp _routes.txt /tmp/routes-backup.txt
printf '/blog/%s\n' "$SLUG" > _routes.txt
node prerender.js 2>&1 | tail -6
cp /tmp/routes-backup.txt _routes.txt
echo "routes restored: $(wc -l < _routes.txt) lines"

echo
echo "===== 3. 校验 prerender 产物 ====="
P="_prerendered/blog/${SLUG}/index.html"
if [ -f "$P" ]; then
  echo "产物存在: $P ($(wc -c < "$P") bytes)"
  echo "--- title ---";      grep -o '<title>[^<]*</title>' "$P" | head -1
  echo "--- canonical ---";  grep -o 'rel="canonical" href="[^"]*"' "$P" | head -1
  echo "--- hreflang ---";   grep -o 'hreflang="[^"]*" href="[^"]*"' "$P" | head -3
  echo "--- JSON-LD types ---"; grep -o '"@type": "[A-Za-z]*"' "$P" | sort -u | tr '\n' ' '; echo
  echo "--- FAQ count ---";  grep -o '"@type": "Question"' "$P" | wc -l
  echo "--- desc len ---";   python3 -c "
import re,sys
h=open('$P',encoding='utf-8').read()
m=re.search(r'<meta name=\"description\" content=\"([^\"]*)\"',h)
print(len(m.group(1)) if m else 'MISSING')"
  echo "--- 口径检查 ---"
  if grep -q '2004' "$P"; then echo "FAIL: 含 2004"; else echo "OK: 无 2004"; fi
  if grep -qi 'Smith *Ribbon' "$P"; then echo "FAIL: 含 Smith Ribbon"; else echo "OK: 无 Smith Ribbon"; fi
  if grep -q 'since 2007' "$P"; then echo "OK: 含 since 2007"; else echo "WARN: 未见 since 2007"; fi
else
  echo "FAIL: 产物缺失 $P"
fi

echo
echo "===== 4. 构建 dist 产物 ====="
rm -rf dist
mkdir -p dist
tar --exclude='./dist' --exclude='./_prerendered' --exclude='./node_modules' \
    --exclude='./.git' --exclude="./blog/${SLUG}" --exclude="./blog/${SLUG}.html" \
    --exclude='./blog/_hospitality_faq.json' --exclude='./blog/_hospitality_body.tpl' \
    -cf - . | (cd dist && tar -xf -)
mkdir -p "dist/blog/${SLUG}"
cp "blog/${SLUG}.html" "dist/blog/${SLUG}/index.html"
cp "blog/${SLUG}.html" "dist/blog/${SLUG}.html"
echo "dist 文件数: $(find dist -type f | wc -l)"
echo "dist 大小:   $(du -sh dist | cut -f1)"
echo "dist 索引:   $(ls dist/index.html dist/sitemap.xml dist/CNAME 2>&1 | tr '\n' ' ')"

echo
echo "===== 5. dist 内新文章校验 ====="
for f in "dist/blog/${SLUG}.html" "dist/blog/${SLUG}/index.html"; do
  if [ -f "$f" ]; then
    echo "$f -> $(wc -c < "$f") bytes, title: $(grep -o '<title>[^<]*</title>' "$f" | head -1)"
  else
    echo "FAIL: 缺失 $f"
  fi
done

echo
echo "===== 6. sitemap 校验 ====="
python3 - <<'PY'
import re
sm=open('/workspace/new-site/sitemap.xml',encoding='utf-8').read()
locs=re.findall(r'<loc>([^<]+)</loc>',sm)
dupes=[l for i,l in enumerate(locs) if l in locs[:i]]
print(f"URL 总数: {len(locs)}")
print(f"重复 URL: {len(dupes)}")
new='https://msdribbon.com/blog/custom-ribbon-hospitality-hotel-resort-branding-oem-sourcing-guide'
print(f"新文章已收录: {new in locs}")
print(f"最新 lastmod: {max(re.findall(r'<lastmod>([^<]+)</lastmod>',sm))}")
PY

echo
echo "===== 7. blog 列表页新卡片 ====="
echo "slug 出现次数: $(grep -c "custom-ribbon-hospitality-hotel-resort-branding-oem-sourcing-guide" blog/index.html)"
grep -o '<p class="result-count" aria-live="polite">[0-9]* items</p>' blog/index.html | head -1

echo
echo "===== 8. CNAME 校验 ====="
cat CNAME

pkill -f static-server.js 2>/dev/null
echo "完成"
