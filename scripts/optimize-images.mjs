/**
 * Image pipeline (build-time tool, never shipped to the browser).
 *
 * Reads the master portrait from reference/ (git-ignored) and generates
 * responsive variants into public/images/:
 *   - 400 / 800 / 1200 px widths in AVIF and WebP
 *   - an 800 px JPEG fallback for browsers without either format
 *
 * Usage: npm run images
 */
import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import sharp from 'sharp';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(projectRoot, 'reference', 'portrait-master.jpg');
const outputDir = path.join(projectRoot, 'public', 'images');

const WIDTHS = [400, 800, 1200];
const FALLBACK_WIDTH = 800;

const jobs = [];

async function checkSource() {
  try {
    await readFile(source);
  } catch {
    console.error(
      `Source image not found: ${source}\n` +
        'Place the verified master portrait at reference/portrait-master.jpg first.',
    );
    process.exit(1);
  }
}

await checkSource();
await mkdir(outputDir, { recursive: true });

for (const width of WIDTHS) {
  jobs.push({ format: 'avif', width, file: `charaf-azizi-portrait-${width}.avif` });
  jobs.push({ format: 'webp', width, file: `charaf-azizi-portrait-${width}.webp` });
}
jobs.push({ format: 'jpeg', width: FALLBACK_WIDTH, file: `charaf-azizi-portrait-${FALLBACK_WIDTH}.jpg` });

for (const job of jobs) {
  const target = path.join(outputDir, job.file);
  let pipeline = sharp(source, { failOn: 'none' })
    .rotate() // respect EXIF orientation
    .resize(job.width, null, { withoutEnlargement: true, fit: 'inside' });

  pipeline =
    job.format === 'avif'
      ? pipeline.avif({ quality: 62, effort: 4 })
      : job.format === 'webp'
        ? pipeline.webp({ quality: 78, effort: 4 })
        : pipeline.jpeg({ quality: 76, mozjpeg: true, progressive: true });

  const info = await pipeline.toFile(target);
  console.log(
    `${job.file.padEnd(38)} ${String(info.width).padStart(4)}x${String(info.height).padEnd(4)} ${(info.size / 1024).toFixed(1).padStart(7)} kB`,
  );
}

console.log(`\n${jobs.length} variants written to public/images/`);