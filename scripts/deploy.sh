#!/bin/sh
set -eu

for file in "$HOME/.ssh/ceh-klimata-deploy" "$HOME/.ssh/ceh-klimata-hosts"; do
  if [ ! -r "$file" ]; then
    echo "Для деплоя нужен файл $file" >&2
    exit 1
  fi
done

npm run check
npm run build
test -s out/index.html && test -s out/.htaccess && test -s out/404.html || {
  echo "В сборке отсутствует index.html, .htaccess или 404.html" >&2
  exit 1
}

# Сервер ограничивает ключ каталогом www/ceh-klimata.ru.
remote='u3787374@server178.hosting.reg.ru:.'
transport='ssh -F /dev/null -i ~/.ssh/ceh-klimata-deploy -o IdentitiesOnly=yes -o BatchMode=yes -o StrictHostKeyChecking=yes -o UserKnownHostsFile=~/.ssh/ceh-klimata-hosts -o ConnectTimeout=12'
rsync -rc --exclude='*.html' -e "$transport" out/ "$remote"
rsync -rc -e "$transport" out/ "$remote"
echo "Сайт загружен на REG.RU"
