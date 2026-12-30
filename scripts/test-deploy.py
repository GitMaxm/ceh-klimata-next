import hashlib
from pathlib import Path
import runpy
import tempfile
import unittest

server = runpy.run_path(str(Path(__file__).with_name('deploy-server.py')))
finish = server['finish']
DAY = server['DAY']


class DeploymentTest(unittest.TestCase):
  def setUp(self):
    directory = tempfile.TemporaryDirectory()
    self.addCleanup(directory.cleanup)
    self.root = Path(directory.name) / 'site'
    self.state = self.root.with_suffix('.json')
    self.files = {}
    for name in server['REQUIRED']:
      self.add(name)

  def add(self, name):
    path = self.root / name
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(b'published')
    self.files[name] = hashlib.sha256(path.read_bytes()).hexdigest()
    return path

  def publish(self, now=0):
    finish(self.root, self.state, self.files, now)

  def test_only_previous_unchanged_files_are_removed(self):
    manual = self.root / 'notes.txt'
    manual.write_text('manual')
    old = self.add('img/before.webp')
    page = self.add('old/index.html')
    changed = self.add('img/changed.webp')
    hidden = self.add('.well-known/token')
    self.publish()
    self.assertTrue(old.exists())
    changed.write_text('manual')
    new = self.add('img/after.webp')
    for name in ['img/before.webp', 'old/index.html', 'img/changed.webp', '.well-known/token']:
      del self.files[name]
    self.publish()
    self.assertFalse(old.exists())
    self.assertFalse(page.exists())
    for path in [manual, changed, hidden, new, self.root / '.htaccess']:
      self.assertTrue(path.exists())

  def test_unchanged_html_remains_after_multiple_deployments(self):
    page = self.add('contacts/index.html')
    self.publish()
    self.add('img/new.webp')
    self.publish(2 * DAY)
    self.assertEqual(page.read_bytes(), b'published')
    self.assertEqual((self.root / 'index.html').read_bytes(), b'published')

  def test_invalid_upload_keeps_files_and_state(self):
    old = self.add('image.jpg')
    self.publish()
    before = self.state.read_bytes()
    del self.files['image.jpg']
    for name in ['index.html', 'robots.txt']:
      invalid = dict(self.files)
      del invalid[name]
      with self.assertRaises(ValueError):
        finish(self.root, self.state, invalid, 1)
    self.files['404.html'] = 'mismatch'
    with self.assertRaises(ValueError):
      self.publish()
    self.assertTrue(old.exists())
    self.assertEqual(self.state.read_bytes(), before)

  def test_static_files_expire_and_reused_files_are_kept(self):
    old = self.add('_next/static/chunks/old.js')
    reused = self.add('_next/static/media/font.woff2')
    self.publish()
    del self.files['_next/static/chunks/old.js']
    del self.files['_next/static/media/font.woff2']
    self.publish(5)
    self.publish(DAY)
    self.assertTrue(old.exists())
    self.add('_next/static/media/font.woff2')
    self.publish(DAY + 5)
    self.assertFalse(old.exists())
    self.assertTrue(reused.exists())

  def test_symlinks_and_parent_paths_are_never_followed(self):
    self.add('img/photo.jpg')
    self.publish()
    del self.files['img/photo.jpg']
    outside = self.root.parent / 'outside'
    (self.root / 'img').rename(outside)
    (self.root / 'img').symlink_to(outside)
    self.publish()
    self.assertTrue((outside / 'photo.jpg').exists())
    for name in ['../outside/photo.jpg', '/tmp/example', 'img/photo.jpg']:
      with self.assertRaises(ValueError):
        server['site_file'](self.root, name)


if __name__ == '__main__':
  unittest.main()
