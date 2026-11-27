import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { decodePng } from './png.mjs';
import { screen, pngOfForm } from './scale.mjs';
import * as libdeflate from './vendor/libdeflate/index.js';

await libdeflate.init();

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

for (const id of readdirSync(I).sort()) {
  const image = decodePng(new Uint8Array(readFileSync(join(I, id, 'image.png'))));
  if (!image.ok) throw new Error(`${id}/image.png: ${image.why}`);
  
  const winner = screen(image.rgba, image.width, image.height, { brute: true });
  const finalZlib = libdeflate.zlib(winner.data, 12);
  const compressed = pngOfForm(image.width, image.height, winner.form, finalZlib);
  
  if (!compressed || compressed.length === 0) {
    throw new Error(`Compression produced empty output for ${id}`);
  }
  const outDir = join(O, id);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'image.png'), compressed);
  console.log(`Successfully squeezed ${id}: ${compressed.length} bytes`);
}
