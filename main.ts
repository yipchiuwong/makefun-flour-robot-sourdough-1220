// Flour-dusted kitchen robot proudly holding a crooked sourdough loaf.
// Writes the finished 1024x1024 illustration to /output/entry.png.
// The picture is hand-drawn SVG (art/robot.svg), rendered once to art/entry.png.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const here = import.meta.dirname;
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const SIZE = 1024;
const MAX_BYTES = 1024 * 1024;
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

// Fail loudly instead of writing a file the gate would reject:
// it must be a PNG, exactly 1024x1024, and no larger than 1 MiB.
function checkPng(png: Buffer): void {
  const isPng = PNG_SIGNATURE.every((byte, i) => png[i] === byte);
  if (!isPng || png.toString('latin1', 12, 16) !== 'IHDR') {
    throw new Error('art/entry.png is not a PNG file');
  }
  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  if (width !== SIZE || height !== SIZE) {
    throw new Error(`art/entry.png is ${width}x${height}, expected ${SIZE}x${SIZE}`);
  }
  if (png.length > MAX_BYTES) {
    throw new Error(`art/entry.png is ${png.length} bytes, over the ${MAX_BYTES}-byte limit`);
  }
}

const png = readFileSync(join(here, 'art', 'entry.png'));
checkPng(png);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.png'), png);
console.log(`wrote ${join(outDir, 'entry.png')} (${SIZE}x${SIZE}, ${png.length} bytes)`);
