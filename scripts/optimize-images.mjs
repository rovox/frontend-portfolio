// Genera .avif y .webp junto a cada imagen raster de public/ y recomprime los JPG/PNG sin pérdida visible.
// Uso: pnpm optimize:images [carpeta ...]   (por defecto: public)
// Las imágenes de src/assets las optimiza Astro en el build (<Picture formats={['avif','webp']}>).
import { readdir, stat, rename, unlink } from 'node:fs/promises';
import { join, extname, basename } from 'node:path';
import sharp from 'sharp';

const roots = process.argv.slice(2).length ? process.argv.slice(2) : ['public'];
const SOURCE = new Set(['.jpg', '.jpeg', '.png']);
const SKIP = new Set(['og.jpg']); // vista previa social: debe seguir siendo JPG, no se generan variantes
const fmt = (n) => `${(n / 1024).toFixed(1)} KiB`;

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else yield path;
  }
}

const isFresh = async (out, src) => {
  try { return (await stat(out)).mtimeMs >= (await stat(src)).mtimeMs; } catch { return false; }
};

let before = 0;
let after = 0;
for (const root of roots) {
  for await (const file of walk(root)) {
    const ext = extname(file).toLowerCase();
    const isWebp = ext === '.webp';
    if (!SOURCE.has(ext) && !isWebp) continue;
    const base = file.slice(0, -ext.length);
    if (SKIP.has(basename(file))) continue;
    const size = (await stat(file)).size;
    before += size;
    const jobs = [];

    // AVIF para todas las rasters (también para .webp existentes: se lee como origen).
    if (!(await isFresh(`${base}.avif`, file))) jobs.push(sharp(file).avif({ quality: 55, effort: 6 }).toFile(`${base}.avif`));
    // WebP a partir de JPG/PNG.
    if (!isWebp && !(await isFresh(`${base}.webp`, file))) jobs.push(sharp(file).webp({ quality: 78, effort: 6 }).toFile(`${base}.webp`));
    await Promise.all(jobs);
    // Si el AVIF no mejora al WebP existente, se descarta.
    const avif = `${base}.avif`;
    const webp = isWebp ? file : `${base}.webp`;
    if ((await stat(avif)).size >= (await stat(webp)).size) await unlink(avif);

    // Recompresión del original solo si baja de tamaño.
    if (!isWebp) {
      const tmp = `${file}.tmp`;
      const img = sharp(file);
      await (ext === '.png' ? img.png({ compressionLevel: 9, palette: true }) : img.jpeg({ quality: 82, mozjpeg: true })).toFile(tmp);
      if ((await stat(tmp)).size < size * 0.97) await rename(tmp, file);
      else await unlink(tmp);
    }
    const out = [file, ...(await Promise.all([`${base}.avif`, ...(isWebp ? [] : [`${base}.webp`])].map((f) => stat(f).then(() => f, () => null)))).filter(Boolean)];
    const sizes = await Promise.all(out.map(async (f) => `${basename(f)} ${fmt((await stat(f)).size)}`));
    after += (await stat(file)).size;
    console.log(sizes.join('  |  '));
  }
}
console.log(`\nOriginales: ${fmt(before)} → ${fmt(after)}`);
