// Renders every brand image from the logo geometry. Run it after changing the logo:
//   pnpm brand:assets
// It needs Google Chrome and network access, because the share image uses the Geist web font.
import { writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";
import { logoGeometry, smallLogoGeometry } from "../src/lib/logo-geometry.ts";

const DARK = "#0b0d12";
const LIGHT = "#f5f7fa";
const TAIL_ON_DARK = "#818cf8";
const TAIL_ON_LIGHT = "#6366f1";

const app = (name) => new URL(`../src/app/${name}`, import.meta.url);
const brand = (name) => new URL(`../public/brand/${name}`, import.meta.url);

function logoSvg({ geometry = logoGeometry, layers, tail, style = "", head = "" }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${geometry.viewBox}"${style && ` style="${style}"`}>${head}<path class="layers" fill="${layers}" fill-rule="evenodd" d="${geometry.layers}"/><path class="tail" fill="${tail}" d="${geometry.tail}"/></svg>\n`;
}

/** Wraps PNG images in an ICO container. */
function toIco(images) {
  const header = Buffer.alloc(6 + images.length * 16);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, png }, index) => {
    const entry = 6 + index * 16;
    header.writeUInt8(size, entry);
    header.writeUInt8(size, entry + 1);
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(png.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += png.length;
  });
  return Buffer.concat([header, ...images.map(({ png }) => png)]);
}

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();

async function render(width, height, body, { transparent = false } = {}) {
  await page.setViewportSize({ width, height });
  await page.setContent(
    `<!doctype html><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@600&display=block"><style>*{box-sizing:border-box}html,body{margin:0;height:100%}svg{display:block}</style>${body}`,
    { waitUntil: "networkidle" },
  );
  await page.evaluate(() => document.fonts.ready);
  return page.screenshot({ omitBackground: transparent });
}

const onDark = { layers: LIGHT, tail: TAIL_ON_DARK };
const onLight = { layers: DARK, tail: TAIL_ON_LIGHT };

/** The logo is slightly higher than the center of its frame; the padding evens that out. */
const tile = (scale) =>
  `<div style="display:grid;place-items:center;height:100%;padding-top:2%;background:${DARK}">${logoSvg({ ...onDark, style: `width:${scale}%` })}</div>`;

// Follows the color scheme of the browser, so it stays legible on light and dark tabs.
await writeFile(
  app("icon.svg"),
  logoSvg({
    geometry: smallLogoGeometry,
    ...onLight,
    head: `<style>@media (prefers-color-scheme:dark){.layers{fill:${LIGHT}}.tail{fill:${TAIL_ON_DARK}}}</style>`,
  }),
);

const favicons = [];
for (const size of [16, 32, 48]) {
  const mark = logoSvg({ geometry: smallLogoGeometry, ...onDark });
  const png = await render(
    size,
    size,
    `<div style="height:100%;padding:6%;border-radius:18%;background:${DARK}">${mark}</div>`,
    { transparent: true },
  );
  favicons.push({ size, png });
}
await writeFile(app("favicon.ico"), toIco(favicons));

await writeFile(app("apple-icon.png"), await render(180, 180, tile(66)));
await writeFile(brand("quantumstask-social.png"), await render(1024, 1024, tile(64)));
await writeFile(brand("quantumstask-logo-dark.svg"), logoSvg(onDark));
await writeFile(brand("quantumstask-logo-light.svg"), logoSvg(onLight));

await writeFile(
  app("opengraph-image.png"),
  await render(
    1200,
    630,
    `<div style="position:relative;height:100%;overflow:hidden;padding:72px;background:${DARK};color:${LIGHT};font-family:Geist;font-weight:600">
      ${logoSvg({ layers: "#1a2131", tail: TAIL_ON_LIGHT, style: "position:absolute;width:640px;right:-90px;bottom:-130px" })}
      <div style="position:relative;display:flex;align-items:center;gap:18px;font-size:36px;letter-spacing:-.02em">${logoSvg({ ...onDark, style: "width:64px" })}QuantumStask</div>
      <div style="position:absolute;left:72px;bottom:72px;width:760px;font-size:112px;line-height:.98;letter-spacing:-.05em">Build Beyond Boundaries.</div>
    </div>`,
  ),
);

await browser.close();
