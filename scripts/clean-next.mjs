import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

for (const name of ['next-dist', '.next']) {
  const dir = path.join(root, name);
  try {
    fs.rmSync(dir, { recursive: true, force: true });
    console.log('removed:', name);
  } catch {
    // ignore
  }
}
