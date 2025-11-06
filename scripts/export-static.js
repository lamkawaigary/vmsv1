/**
 * Minimal exporter for Next.js App Router static output.
 * Copies generated HTML and static assets from `.next` to `out/` so Firebase Hosting can serve them.
 */
const fs = require('fs');
const path = require('path');

const root = process.cwd();
const nextServerApp = path.join(root, '.next', 'server', 'app');
const nextStatic = path.join(root, '.next', 'static');
const publicDir = path.join(root, 'public');
const appFavicon = path.join(root, 'src', 'app', 'favicon.ico');
const outDir = path.join(root, 'out');

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

function copyFile(src, dest) {
  ensureDir(path.dirname(dest));
  fs.copyFileSync(src, dest);
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else if (entry.isFile()) {
      copyFile(srcPath, destPath);
    }
  }
}

function main() {
  ensureDir(outDir);

  // Copy main static HTML
  const indexHtml = path.join(nextServerApp, 'index.html');
  if (!fs.existsSync(indexHtml)) {
    console.error('Export failed: .next/server/app/index.html not found.');
    process.exit(1);
  }
  copyFile(indexHtml, path.join(outDir, 'index.html'));

  // Copy 404
  const notFoundHtml = path.join(nextServerApp, '_not-found.html');
  if (fs.existsSync(notFoundHtml)) {
    copyFile(notFoundHtml, path.join(outDir, '404.html'));
  }

  // Copy Next static assets to expected path
  copyDir(nextStatic, path.join(outDir, '_next', 'static'));

  // Copy public assets
  copyDir(publicDir, outDir);

  // Copy favicon
  if (fs.existsSync(appFavicon)) {
    copyFile(appFavicon, path.join(outDir, 'favicon.ico'));
  }

  console.log('Export complete: out/ ready for Firebase Hosting.');
}

main();