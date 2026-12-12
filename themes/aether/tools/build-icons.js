'use strict';
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const dir = path.resolve(__dirname, '../source/images');
// Raster outputs use a solid tile; adaptive colors stay in the SVG favicon.
const source = fs.readFileSync(path.join(dir, 'aether-icon.svg'), 'utf8').replace(/@media[\s\S]*?(?=<\/style>)/, '');
async function png(size, maskable = false) {
  let input = source;
  if (maskable) {
    const body = source.match(/<g[\s\S]*<\/svg>/)[0].replace('</svg>', '');
    input = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#365448"/><g transform="translate(32 32) scale(.75) translate(-32 -32)" fill="#f2f5ed" stroke="#365448">${body}</g></svg>`;
  }
  return sharp(Buffer.from(input)).resize(size, size).png({ palette: true, colors: 128, compressionLevel: 9, effort: 10 }).toBuffer();
}
(async () => {
  for (const [name, size] of [['favicon-16x16-next.png', 16], ['favicon-32x32-next.png', 32], ['apple-touch-icon-next.png', 180], ['aether-icon-192.png', 192], ['aether-icon-512.png', 512]]) {
    fs.writeFileSync(path.join(dir, name), await png(size));
  }
  fs.writeFileSync(path.join(dir, 'aether-icon-maskable.png'), await png(512, true));
  fs.writeFileSync(path.join(dir, 'aether-mask.svg'), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M20 14h24v36H20z"/></svg>');
  const frames = []; for (const size of [16, 32, 48, 64]) frames.push({ size, data: await png(size) });
  const header = Buffer.alloc(6 + (frames.length * 16)); header.writeUInt16LE(1, 2); header.writeUInt16LE(frames.length, 4); let offset = header.length;
  frames.forEach(({ size, data }, i) => { const p = 6 + (i * 16); header[p] = size; header[p + 1] = size; header.writeUInt16LE(1, p + 4); header.writeUInt16LE(32, p + 6); header.writeUInt32LE(data.length, p + 8); header.writeUInt32LE(offset, p + 12); offset += data.length; });
  fs.writeFileSync(path.join(dir, 'aether-favicon.ico'), Buffer.concat([header, ...frames.map(f => f.data)]));
})();
