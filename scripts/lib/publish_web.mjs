import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));

export function publishWeb(source = path.join(ROOT, 'dist')) {
  if (!fs.existsSync(path.join(source, 'index.html'))) throw new Error(`Web bundle missing index.html in ${source}`);

  const docs = path.join(ROOT, 'docs');
  const staging = fs.mkdtempSync(path.join(ROOT, 'dist-publish-'));
  const previous = path.join(staging, 'previous');
  const next = path.join(staging, 'next');
  try {
    fs.cpSync(source, next, { recursive: true });
    fs.closeSync(fs.openSync(path.join(next, '.nojekyll'), 'a'));
    if (fs.existsSync(docs)) fs.renameSync(docs, previous);
    try {
      fs.renameSync(next, docs);
    } catch (err) {
      if (fs.existsSync(previous)) fs.renameSync(previous, docs);
      throw err;
    }
  } finally {
    if (!fs.existsSync(previous) || fs.existsSync(docs)) fs.rmSync(staging, { recursive: true, force: true });
  }
  console.log('Published web bundle to docs/.');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) publishWeb();
