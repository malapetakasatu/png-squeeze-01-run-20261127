import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { constants, deflateSync } from 'node:zlib';
import { join } from 'node:path';
import { decodePng } from './png.mjs';
import { formsOf, filtered, pngOfForm } from './scale.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

export function compressImage(rgba: Uint8Array, width: number, height: number): Uint8Array {
  const forms = formsOf(rgba);
  let best: { form: any; zlib: Uint8Array; bytes: number } | null = null;
  
  for (const form of forms) {
    const chunks = (form.plte === null ? 0 : 12 + form.plte.length) + (form.trns === null ? 0 : 12 + form.trns.length);
    for (const choice of form.filters) {
      const data = filtered(form.samples, width, height, form.bpp, choice);
      let bestZ = deflateSync(data, { level: 9, memLevel: 9, strategy: constants.Z_DEFAULT_STRATEGY });
      try {
        const z1 = deflateSync(data, { level: 9, memLevel: 9, strategy: constants.Z_FILTERED });
        if (z1.length < bestZ.length) bestZ = z1;
      } catch {}
      const totalBytes = bestZ.length + chunks;
      if (best === null || totalBytes < best.bytes) {
        best = { form, zlib: new Uint8Array(bestZ.buffer, bestZ.byteOffset, bestZ.length), bytes: totalBytes };
      }
    }
  }
  
  if (!best) throw new Error('Failed to compress image');
  return pngOfForm(width, height, best.form, best.zlib);
}

for (const id of readdirSync(I).sort()) {
  const inputPath = join(I, id, 'image.png');
  const rawBytes = new Uint8Array(readFileSync(inputPath));
  const decoded = decodePng(rawBytes);
  if (!decoded.ok) throw new Error(`Failed to decode ${id}: ${decoded.why}`);
  
  const compressed = compressImage(decoded.rgba, decoded.width, decoded.height);
  const outDir = join(O, id);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'image.png'), compressed);
}
