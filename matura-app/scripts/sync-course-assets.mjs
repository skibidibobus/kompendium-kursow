import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const appRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(appRoot, '..');
const coursesRoot = path.join(repoRoot, 'courses');
const publicDest = path.join(appRoot, 'public');

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return 0;
  let count = 0;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src)) {
    if (entry === '.DS_Store') continue;
    const s = path.join(src, entry);
    const d = path.join(dest, entry);
    if (fs.statSync(s).isDirectory()) {
      count += copyDir(s, d);
    } else {
      fs.copyFileSync(s, d);
      count++;
    }
  }
  return count;
}

if (!fs.existsSync(coursesRoot)) {
  console.warn('[sync-course-assets] Brak katalogu courses/ — uruchom: git submodule update --init --recursive');
  process.exit(0);
}

let totalCopied = 0;
for (const repo of fs.readdirSync(coursesRoot)) {
  const pubDir = path.join(coursesRoot, repo, 'public');
  if (fs.existsSync(pubDir) && fs.statSync(pubDir).isDirectory()) {
    const copied = copyDir(pubDir, publicDest);
    totalCopied += copied;
  }
}

console.log(`[sync-course-assets] Zsynchronizowano ${totalCopied} zasobów statycznych z submodułów kursowych.`);
