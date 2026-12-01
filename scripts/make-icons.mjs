// Makes every size of the logo the site needs from the master file,
// docs/kendsa-logo.png (spec section 9.2). The logo is only resized: it is not
// redrawn, recoloured or cropped. Run it again if the client sends new artwork:
//
//   node scripts/make-icons.mjs

import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = fileURLToPath(new URL("..", import.meta.url));
const master = `${root}docs/kendsa-logo.png`;

/** The logo, resized to fit a square of `size` pixels, on a clear background. */
const resized = (size) =>
  sharp(master)
    .resize(size, size, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png({ compressionLevel: 9 });

/** An .ico file is a small table of contents followed by PNG images. */
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);

  let offset = 6 + 16 * images.length;
  const entries = images.map(({ size, data }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size, 0); // width
    entry.writeUInt8(size, 1); // height
    entry.writeUInt16LE(1, 4); // colour planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += data.length;
    return entry;
  });

  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

mkdirSync(`${root}public/brand`, { recursive: true });

// The master, as supplied.
copyFileSync(master, `${root}public/brand/logo.png`);

// Header and footer. 192px covers a 64px logo on a 3x screen.
await resized(192).toFile(`${root}public/brand/logo-192.png`);

// Browser tab icon and app icon.
await resized(192).toFile(`${root}src/app/icon.png`);

// iPhone home screen. iOS paints clear areas black, so the logo sits on white
// with clear space around it.
await sharp({
  create: { width: 180, height: 180, channels: 4, background: "#ffffff" },
})
  .composite([{ input: await resized(148).toBuffer() }])
  .png({ compressionLevel: 9 })
  .toFile(`${root}src/app/apple-icon.png`);

// favicon.ico for older browsers.
const icoImages = await Promise.all(
  [16, 32, 48].map(async (size) => ({
    size,
    data: await resized(size).toBuffer(),
  })),
);
writeFileSync(`${root}src/app/favicon.ico`, ico(icoImages));

console.log("Logo sizes written to public/brand/ and src/app/.");
