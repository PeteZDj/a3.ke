// One-off: process real staff photos into consistent square, warm-toned portraits.
// Source: C:\Users\Administrator\Downloads\a3 images
import sharp from 'sharp';
import { join } from 'node:path';

const SRC = 'C:/Users/Administrator/Downloads/a3 images';
const OUT = 'public/images/people';
const SIZE = 800;

const jobs = [
  { src: 'Pete Njagi.jpg', slug: 'pete-njagi' },
  { src: 'Diana Gakuya.jpg', slug: 'diana-gakuya' },
  { src: 'Dennis.jpg', slug: 'dennis-githua' },
  { src: 'Philip Njagi.JPG', slug: 'philip-njagi' },
  { src: 'Ron Mathai.jpg', slug: 'ron-mathai' },
  { src: '20230622_125653 (1).jpg', slug: 'moses-kariuki' },
];

for (const { src, slug } of jobs) {
  const input = join(SRC, src);
  const output = join(OUT, `${slug}.webp`);
  await sharp(input)
    .rotate() // auto-orient from EXIF
    .resize(SIZE, SIZE, { fit: 'cover', position: sharp.strategy.attention })
    .modulate({ saturation: 0.82, brightness: 1.03 })
    .tint({ r: 255, g: 232, b: 200 })
    .webp({ quality: 86 })
    .toFile(output);
  console.log(`done: ${slug}.webp`);
}
