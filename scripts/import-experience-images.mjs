/**
 * One-off importer: converts the photos dropped in public/images/experience/
 * (folders named after projects) into the project gallery convention:
 * public/images/projects/<slug>/<name>.webp
 *
 * Naming rules:
 *   - <timestamp>.jpg|jpeg|png  → screenshot-N.webp (numeric order)
 *   - architecture.*            → architecture.webp
 *   - page_de_garde.*           → report-cover.webp
 *   - attestation_stage.*       → attestation-stage.webp
 *
 * Usage: node scripts/import-experience-images.mjs
 */
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import sharp from 'sharp';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceDir = path.join(projectRoot, 'public', 'images', 'experience');
const targetDir = path.join(projectRoot, 'public', 'images', 'projects');

/** Folder name → project slug (same slugify rule as the GitHub sync). */
function slugify(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function targetName(file) {
  const base = path.basename(file).toLowerCase();
  if (base.startsWith('architecture')) return 'architecture.webp';
  if (base.startsWith('page_de_garde') || base.includes('page-de-garde')) return 'report-cover.webp';
  if (base.startsWith('attestation')) return 'attestation-stage.webp';
  return null; // numbered screenshots, renamed below
}

const MAX_IMAGE_WIDTH = 1280;
const MAX_DOC_WIDTH = 1100;

let folders = [];
try {
  folders = await readdir(sourceDir, { withFileTypes: true });
} catch {
  console.error(`No source folder: ${sourceDir}`);
  process.exit(1);
}

for (const folder of folders.filter((entry) => entry.isDirectory())) {
  const slug = slugify(folder.name);
  const destination = path.join(targetDir, slug);
  await mkdir(destination, { recursive: true });

  const files = (await readdir(path.join(sourceDir, folder.name)))
    .filter((file) => /\.(jpe?g|png|webp)$/i.test(file))
    .sort((a, b) => {
      // Timestamp-like names keep their numeric order; named files come last.
      const number = (name) => Number((name.match(/^\d+/) || [Infinity])[0]);
      return number(a) - number(b) || a.localeCompare(b);
    });

  let screenshotIndex = 0;
  for (const file of files) {
    const named = targetName(file);
    const output = named ?? `screenshot-${++screenshotIndex}.webp`;
    const isDocument = output === 'attestation-stage.webp' || output === 'report-cover.webp';
    const maxWidth = isDocument ? MAX_DOC_WIDTH : MAX_IMAGE_WIDTH;

    const source = path.join(sourceDir, folder.name, file);
    const target = path.join(destination, output);
    await sharp(source, { failOn: 'none' })
      .rotate()
      .resize(maxWidth, null, { withoutEnlargement: true, fit: 'inside' })
      .webp({ quality: 78, effort: 4 })
      .toFile(target);

    const info = await sharp(target).metadata();
    const { size } = await import('node:fs/promises').then(async (fs) => fs.stat(target));
    console.log(`${slug}/${output.padEnd(24)} ${String(info.width).padStart(4)}x${String(info.height)} ${(size / 1024).toFixed(0).padStart(5)} kB`);
  }
  console.log(`→ ${slug}: ${files.length} images\n`);
}

// The source folders are removed only when everything converted cleanly.
await rm(sourceDir, { recursive: true, force: true });
console.log('Cleaned public/images/experience/ (now unused).');