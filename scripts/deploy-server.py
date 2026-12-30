"""Ограниченная команда SSH для публикации статики. Запускается вне каталога сайта."""

import fcntl
import hashlib
import json
import os
from pathlib import Path
import stat
import subprocess
import sys
import time

DAY = 24 * 60 * 60
REQUIRED = {'index.html', '404.html', '.htaccess', 'sitemap.xml', 'robots.txt'}


def site_file(root, name):
  path = root
  for part in name.split('/'):
    if not part or part in ('.', '..') or '\\' in part:
      raise ValueError('Некорректный путь в списке файлов')
    path = path / part
    if path.is_symlink():
      raise ValueError('Символическая ссылка в пути ' + name)
  return path


def fingerprint(path):
  info = path.stat()
  if not stat.S_ISREG(info.st_mode) or info.st_nlink != 1:
    raise ValueError('Ожидался обычный файл ' + str(path))
  return {
    'sha256': hashlib.sha256(path.read_bytes()).hexdigest(),
    'inode': info.st_ino,
    'mtime': info.st_mtime_ns,
  }


def protected(name):
  return any(part.startswith('.') for part in name.split('/'))


def finish(root, state, files, now):
  if not isinstance(files, dict) or not REQUIRED.issubset(files):
    raise ValueError('Неполная сборка. Очистка отменена')

  previous = {}
  if state.exists():
    snapshot = json.loads(state.read_text())
    if snapshot['root'] != str(root) or not REQUIRED.difference({'.htaccess'}).issubset(snapshot['files']):
      raise ValueError('Неверный список предыдущей публикации')
    previous = snapshot['files']
  current = {}
  for name, digest in files.items():
    path = site_file(root, name)
    info = fingerprint(path)
    if info['sha256'] != digest or (name in REQUIRED and not path.stat().st_size):
      raise ValueError('Не совпадает файл ' + name)
    if not protected(name):
      current[name] = info

  # Проверяем только известные пути. Каталоги и чужие файлы не обходим.
  stale = []
  for name, saved in previous.items():
    if name in files or protected(name):
      continue
    try:
      path = site_file(root, name)
      info = fingerprint(path)
    except FileNotFoundError:
      continue
    except (ValueError, NotADirectoryError):
      print('Пропущен заменённый путь', name)
      continue
    if any(saved[key] != value for key, value in info.items()):
      print('Сохранён изменённый вручную файл', name)
      continue
    if name.startswith('_next/static/') or name.endswith(('.js', '.css')):
      expires = saved.get('expires', now + DAY)
      if now < expires:
        current[name] = dict(info, expires=expires)
        continue
    stale.append(name)

  temp = state.with_suffix('.tmp')
  temp.write_text(json.dumps({'root': str(root), 'files': current}, sort_keys=True))
  for name in stale:
    path = site_file(root, name)
    if fingerprint(path) != {k: v for k, v in previous[name].items() if k != 'expires'}:
      print('Файл изменился во время проверки', name)
      continue
    path.unlink()
    print('Удалён устаревший файл', name)
  temp.replace(state)
  print('Проверено файлов:', len(files), 'Удалено:', len(stale))


if __name__ == '__main__':
  command = os.environ.get('SSH_ORIGINAL_COMMAND', '')
  root = Path(sys.argv[1]).absolute()
  if not root.is_dir() or root.resolve() != root:
    sys.exit('Проверьте каталог сайта')

  state = Path(__file__).resolve().with_suffix('.json')
  with state.with_suffix('.lock').open('a') as lock:
    fcntl.flock(lock, fcntl.LOCK_EX)
    if command.startswith('rsync --server '):
      sys.exit(subprocess.call([
        sys.executable, '/usr/share/doc/rsync/support/rrsync', '-wo', '-no-del', str(root),
      ]))
    if command != 'finish':
      sys.exit('Разрешена только публикация сайта')

    os.umask(0o077)
    finish(root, state, json.load(sys.stdin), int(time.time()))
