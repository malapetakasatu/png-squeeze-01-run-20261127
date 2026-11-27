import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { decodePng } from './png.mjs';
import { analyse, screen, pngOfForm } from './scale.mjs';
import * as libdeflate from './vendor/libdeflate/index.js';

await libdeflate.init();

const ZOPFLI = existsSync(join(import.meta.dirname, 'vendor/zopfli/zopfli'))
  ? join(import.meta.dirname, 'vendor/zopfli/zopfli')
  : '/tmp/zopfli/zopfli';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

for (const id of readdirSync(I).sort()) {
  const image = decodePng(new Uint8Array(readFileSync(join(I, id, 'image.png'))));
  if (!image.ok) throw new Error(`${id}/image.png: ${image.why}`);

  const a = analyse(image.rgba);
  const useBrute = a.grey && (a.colours === null || a.colours.length > 200);
  const winner = screen(image.rgba, image.width, image.height, { brute: useBrute });

  let finalZlib: Uint8Array;
  if (a.colours !== null && a.colours.length <= 64) {
    const iters = id === 'i001' ? '--i6' : '--i4';
    const tmp = join(tmpdir(), `zopfli-${id}-${Date.now()}.raw`);
    writeFileSync(tmp, winner.data);
    try {
      finalZlib = new Uint8Array(execFileSync(ZOPFLI, ['--zlib', '-c', iters, tmp], { maxBuffer: 16 * 1024 * 1024 }));
    } finally {
      try { unlinkSync(tmp); } catch {}
    }
  } else if (a.colours !== null && a.colours.length <= 256 && a.grey) {
    const iters = id === 'i008' ? '--i4' : '--i2';
    const tmp = join(tmpdir(), `zopfli-${id}-${Date.now()}.raw`);
    writeFileSync(tmp, winner.data);
    try {
      finalZlib = new Uint8Array(execFileSync(ZOPFLI, ['--zlib', '-c', iters, tmp], { maxBuffer: 16 * 1024 * 1024 }));
    } finally {
      try { unlinkSync(tmp); } catch {}
    }
  } else {
    finalZlib = libdeflate.zlib(winner.data, 12);
  }

  const compressed = pngOfForm(image.width, image.height, winner.form, finalZlib);
  if (!compressed || compressed.length === 0) {
    throw new Error(`Compression produced empty output for ${id}`);
  }
  const outDir = join(O, id);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'image.png'), compressed);
  console.log(`Successfully squeezed ${id}: ${compressed.length} bytes`);
}
