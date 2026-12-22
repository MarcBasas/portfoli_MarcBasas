// Genera una versión vertical (3:5) de las portadas para pantallas de móvil. La portada ocupa
// toda la altura y recorta los lados: así no se descarga la parte que no se ve.
// Se ejecuta antes de cada build y solo procesa las imágenes nuevas o modificadas.
import { promises as fs } from 'fs';
import path from 'path';
import sharp from 'sharp';

const IMAGES_DIR = 'public/img';
const OUTPUT_DIR = 'public/img/portrait';
const MANIFEST = 'src/data/portraitImages.json';
const RATIO = 3 / 5;

const source = await fs.readFile('src/data/projects.js', 'utf8');
const names = [...source.matchAll(/previewImage: .*?"([^"]+)"/g)].map(([, image]) => path.basename(image));

await fs.mkdir(OUTPUT_DIR, { recursive: true });
const available = [];

for (const name of new Set(names)) {
  const input = path.join(IMAGES_DIR, name);
  const output = path.join(OUTPUT_DIR, `${path.parse(name).name}.webp`);
  const [original, existing] = await Promise.all([input, output].map((file) => fs.stat(file).catch(() => null)));
  if (!original) {
    console.warn(`Portada no encontrada: ${input}`);
    continue;
  }

  if (!existing || existing.mtimeMs < original.mtimeMs) {
    const { width, height } = await sharp(input).metadata();
    const cropWidth = Math.round(height * RATIO);
    if (cropWidth >= width) continue; // Ya es vertical

    const image = await sharp(input)
      .resize({ width: cropWidth, height, fit: 'cover', position: 'centre' })
      .webp({ quality: 85, effort: 6 })
      .toBuffer();
    if (image.length >= original.size) continue; // Recortar no ahorra nada
    await fs.writeFile(output, image);
    console.log(`${name}: ${Math.round(original.size / 1024)} kB -> ${Math.round(image.length / 1024)} kB`);
  }
  available.push(name);
}

await fs.writeFile(MANIFEST, `${JSON.stringify(available.sort(), null, 2)}\n`);
