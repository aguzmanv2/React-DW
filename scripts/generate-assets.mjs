import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { deflateSync } from 'node:zlib';

const outDir = join(process.cwd(), 'src', 'assets');
mkdirSync(outDir, { recursive: true });

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) {
      const mask = -(crc & 1);
      crc = (crc >>> 1) ^ (0xedb88320 & mask);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const typeBuffer = Buffer.from(type);
  const lengthBuffer = Buffer.alloc(4);
  lengthBuffer.writeUInt32BE(data.length, 0);
  const crcBuffer = Buffer.alloc(4);
  const crc = crc32(Buffer.concat([typeBuffer, data]));
  crcBuffer.writeUInt32BE(crc, 0);
  return Buffer.concat([lengthBuffer, typeBuffer, data, crcBuffer]);
}

function createPng(width, height, pixels) {
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y += 1) {
    const rowOffset = y * (width * 4 + 1);
    raw[rowOffset] = 0;
    for (let x = 0; x < width; x += 1) {
      const [r, g, b, a] = pixels(x, y, width, height);
      const offset = rowOffset + 1 + x * 4;
      raw[offset] = r;
      raw[offset + 1] = g;
      raw[offset + 2] = b;
      raw[offset + 3] = a;
    }
  }

  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  return Buffer.concat([signature, chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

function circle(x, y, cx, cy, radius) {
  const dx = x - cx;
  const dy = y - cy;
  return dx * dx + dy * dy <= radius * radius;
}

function roundedRect(x, y, left, top, width, height, radius) {
  const right = left + width;
  const bottom = top + height;
  const insideX = x >= left + radius && x <= right - radius;
  const insideY = y >= top + radius && y <= bottom - radius;
  if (insideX && y >= top && y <= bottom) return true;
  if (insideY && x >= left && x <= right) return true;
  return (
    circle(x, y, left + radius, top + radius, radius) ||
    circle(x, y, right - radius, top + radius, radius) ||
    circle(x, y, left + radius, bottom - radius, radius) ||
    circle(x, y, right - radius, bottom - radius, radius)
  );
}

function baseAvatar(x, y, width, height, variant) {
  const cx = width / 2;
  const cy = height / 2;
  const dx = (x - cx) / width;
  const dy = (y - cy) / height;
  const dist = Math.sqrt(dx * dx + dy * dy);
  const alpha = dist < 0.5 ? 255 : 0;

  if (!alpha) return [0, 0, 0, 0];

  const tone = Math.max(18, 238 - Math.floor(dist * 220));
  const hue = variant === 1 ? tone - 18 : variant === 2 ? tone - 10 : tone - 24;
  return [hue, hue, hue, 255];
}

function avatarPixels(variant) {
  return (x, y, width, height) => {
    const cx = width / 2;
    const cy = height / 2;
    let [r, g, b, a] = baseAvatar(x, y, width, height, variant);
    if (!a) return [0, 0, 0, 0];

    const head = circle(x, y, cx, cy - 10, 16);
    const body = circle(x, y, cx, cy + 20, 27) && y > cy - 6;
    const shoulder = y > cy + 2 && Math.abs(x - cx) < 28;
    const rim = circle(x, y, cx, cy, 42) && !circle(x, y, cx, cy, 38);

    if (rim) return [255, 255, 255, 90];
    if (head) return [248, 248, 248, 255];
    if (body || shoulder) return [236, 236, 236, 255];

    if ((variant === 1 && circle(x, y, cx - 10, cy - 6, 3)) || (variant === 2 && circle(x, y, cx + 8, cy - 7, 3))) {
      return [20, 20, 20, 255];
    }
    if (variant === 3 && y > cy + 2 && Math.abs(x - cx) < 16) {
      return [18, 18, 18, 255];
    }
    return [r, g, b, a];
  };
}

function iconChatgpt(x, y, width, height) {
  const cx = width / 2;
  const cy = height / 2;
  const outer = circle(x, y, cx, cy, 46);
  if (!outer) return [0, 0, 0, 0];
  const ring = circle(x, y, cx, cy, 39) && !circle(x, y, cx, cy, 31);
  const core = circle(x, y, cx, cy, 17);
  const accent = roundedRect(x, y, cx - 4, cy - 28, 8, 56, 4) || roundedRect(x, y, cx - 28, cy - 4, 56, 8, 4);
  if (core) return [255, 255, 255, 255];
  if (ring || accent) return [220, 220, 220, 255];
  return [14, 14, 14, 255];
}

function iconPerplexity(x, y, width, height) {
  const cx = width / 2;
  const cy = height / 2;
  const outer = circle(x, y, cx, cy, 46);
  if (!outer) return [0, 0, 0, 0];
  const diagonal = Math.abs(x - y) < 6 || Math.abs((width - x) - y) < 6;
  const center = circle(x, y, cx, cy, 10);
  if (center) return [255, 255, 255, 255];
  if (diagonal && x > 26 && x < width - 26 && y > 26 && y < height - 26) return [220, 220, 220, 255];
  return [15, 15, 15, 255];
}

function iconGoogle(x, y, width, height) {
  const cx = width / 2;
  const cy = height / 2;
  const outer = circle(x, y, cx, cy, 46);
  if (!outer) return [0, 0, 0, 0];
  const ring = circle(x, y, cx, cy, 37) && !circle(x, y, cx, cy, 31);
  const slash = x > width / 2 - 3 && x < width / 2 + 3 && y > 28 && y < 84;
  if (slash) return [255, 255, 255, 255];
  if (ring) return [222, 222, 222, 255];
  return [14, 14, 14, 255];
}

function writeAsset(name, pixels) {
  const png = createPng(96, 96, pixels);
  writeFileSync(join(outDir, name), png);
}

writeAsset('avatar-1.png', avatarPixels(1));
writeAsset('avatar-2.png', avatarPixels(2));
writeAsset('avatar-3.png', avatarPixels(3));
writeAsset('icon-chatgpt.png', iconChatgpt);
writeAsset('icon-perplexity.png', iconPerplexity);
writeAsset('icon-google.png', iconGoogle);

console.log(`Generated assets in ${outDir}`);
