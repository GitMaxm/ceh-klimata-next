import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { relative, resolve, sep } from 'node:path';

const root = resolve('out');
const files = {};

for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) {
    continue;
  }

  const path = resolve(entry.parentPath, entry.name);
  const name = relative(root, path).split(sep).join('/');
  files[name] = createHash('sha256').update(readFileSync(path)).digest('hex');
}

// Передаём список только после успешной загрузки ресурсов и HTML.
execFileSync('ssh', ['-F', 'deploy.local.conf', 'deploy', 'finish'], {
  input: JSON.stringify(files),
  stdio: ['pipe', 'inherit', 'inherit'],
});
