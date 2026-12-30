#!/bin/sh
set -eu

if [ ! -s deploy.local.conf ] || [ ! -r deploy.local.conf ]; then
  echo "Для публикации нужен локальный файл deploy.local.conf" >&2
  exit 1
fi

python3 -B scripts/test-deploy.py -b
npm run check
npm run build
test -s out/index.html && test -s out/.htaccess && test -s out/404.html || {
  echo "В сборке отсутствует index.html, .htaccess или 404.html" >&2
  exit 1
}

transport='ssh -F deploy.local.conf'
rsync -rc --exclude='*.html' -e "$transport" out/ deploy:.
rsync -rc -e "$transport" out/ deploy:.
node scripts/finish-deploy.mjs
echo "Сайт загружен на REG.RU"
