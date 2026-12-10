// Puts a raw app capture inside a plain window frame with a hairline border and soft shadow.
// Usage: node scripts/frame-screenshot.mjs <in.jpg> <out.png> [light|dark]
import sharp from "sharp";

const [input, output, theme = "light"] = process.argv.slice(2);
if (!input || !output) {
  console.error("usage: frame-screenshot.mjs <in> <out> [light|dark]");
  process.exit(1);
}

const palette =
  theme === "dark"
    ? { border: "#27272A", bar: "#18181B", dot: "#3F3F46", shadow: 0.6 }
    : { border: "#E5E5E5", bar: "#F7F7F7", dot: "#D4D4D4", shadow: 0.18 };

const BAR = 34;
const PAD = 56;
const R = 12;

const { width, height } = await sharp(input).metadata();
const w = width + 2;
const h = height + BAR + 3;

const svg = (rw, rh, body) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${rw}" height="${rh}">${body}</svg>`,
  );
const roundRect = (fill, extra = "") =>
  svg(w, h, `<rect width="${w}" height="${h}" rx="${R}" fill="${fill}" ${extra}/>`);

const body = await sharp({
  create: { width: w, height: h, channels: 4, background: palette.bar },
})
  .composite([
    {
      input: svg(
        w,
        BAR + 1,
        `<rect y="${BAR}" width="${w}" height="1" fill="${palette.border}"/>` +
          [22, 40, 58]
            .map((x) => `<circle cx="${x}" cy="${BAR / 2}" r="5" fill="${palette.dot}"/>`)
            .join(""),
      ),
      left: 0,
      top: 0,
    },
    { input: await sharp(input).png().toBuffer(), left: 1, top: BAR + 1 },
  ])
  .png()
  .toBuffer();

const rounded = await sharp(body)
  .composite([{ input: roundRect("#fff"), blend: "dest-in" }])
  .png()
  .toBuffer();

const bordered = await sharp(rounded)
  .composite([
    {
      input: svg(
        w,
        h,
        `<rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="${R}" fill="none" stroke="${palette.border}"/>`,
      ),
    },
  ])
  .png()
  .toBuffer();

const shadow = await sharp({
  create: { width: w + PAD * 2, height: h + PAD * 2, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
})
  .composite([{ input: roundRect("#000", `fill-opacity="${palette.shadow}"`), left: PAD, top: PAD + 14 }])
  .png()
  .toBuffer();

await sharp(await sharp(shadow).blur(20).png().toBuffer())
  .composite([{ input: bordered, left: PAD, top: PAD }])
  .png({ compressionLevel: 9 })
  .toFile(output);
