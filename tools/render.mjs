// Render the README screenshots from the SVGs and slides.
//
//   npm install --no-save playwright && npx playwright install chromium
//   node tools/render.mjs
//
// Needs a network connection, because the slides load their fonts from Google Fonts.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path) => readFileSync(join(root, path), 'utf8');
const deck = JSON.parse(read('slides/deck.json'));
const fonts = Object.values(deck.faces).map((f) => `<link rel="stylesheet" href="${f.href}">`).join('');

const browser = await chromium.launch();

async function shoot(out, html, width, height, scale) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale });
  await page.setContent(`<!doctype html><meta charset="utf-8">${html}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  if (html.includes(fonts)) {
    const missing = await page.evaluate(() => [...document.fonts].every((f) => f.status !== 'loaded'));
    if (missing) throw new Error(`${out}: the web fonts did not load`);
  }
  // Jump every one-off animation to its end; looping ones have none, so leave them.
  await page.evaluate(() => document.getAnimations().forEach((a) => {
    if (a.effect.getComputedTiming().endTime !== Infinity) a.finish();
  }));
  await page.screenshot({ path: join(root, out) });
  await page.close();
  console.log(out);
}

const shots = [];
for (const name of ['scene-ink', 'scene-color', 'tent-ink', 'tent-color']) {
  shots.push(shoot(`examples/${name}.png`, `<style>body{margin:0}</style>${read(`examples/${name}.svg`)}`, 1280, 720, 1));
}

// A slide is one <section>; show it at its real size with every click already played.
for (const name of ['journey', 'review']) {
  const slide = read(`slides/${name}.html`).replace(/\bfragment\b/g, 'fragment visible');
  shots.push(shoot(`docs/slide-${name}.png`,
    `${fonts}<style>${read('slides/deck.css')}
     body{margin:0} section{position:relative;width:1920px;height:1080px;box-sizing:border-box;overflow:hidden}
     aside{display:none}</style>${slide}`, 1920, 1080, 2 / 3));
}

// The card shown when the repository is shared. Upload it in Settings > General > Social preview.
shots.push(shoot('docs/social-preview.png',
  `${fonts}<style>
     body{margin:0;width:1280px;height:640px;overflow:hidden;position:relative;background:#3B2391}
     svg{position:absolute;left:0;top:-60px}
     h1{position:absolute;left:72px;top:56px;margin:0;color:#FFF1CF;font:700 84px/1.02 'Bricolage Grotesque';letter-spacing:-2px}
   </style>${read('examples/scene-color.svg')}<h1>Noodle<br>and Egg</h1>`, 1280, 640, 1));

await Promise.all(shots);

await browser.close();
