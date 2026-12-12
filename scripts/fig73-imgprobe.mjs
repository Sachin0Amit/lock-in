// fig73-imgprobe.mjs — scroll-prime the lesson page so the lazy raster loads,
// then verify it in context (naturalWidth, render size) and capture light+dark
// crops of the embedded figure region for the VLM in-context audit.
// Usage: node scripts/fig73-imgprobe.mjs
import { chromium } from 'playwright';
import { exec } from 'child_process';
import { setTimeout as sleep } from 'timers/promises';

const LESSON = 'fm-multiplying-integers-sign-rules';
const URL = `http://localhost:3000/book/foundation-mathematics/lesson/${LESSON}`;

async function probe() {
  try {
    const r = await fetch('http://localhost:3000', { signal: AbortSignal.timeout(4000) });
    return r.status;
  } catch {
    return 0;
  }
}

async function ensureServer() {
  for (let i = 0; i < 8; i++) {
    let code = await probe();
    if (code === 200) return true;
    exec('(setsid nohup bun run dev > dev.log 2>&1 &)');
    await sleep(12000);
    for (let j = 0; j < 6; j++) {
      code = await probe();
      if (code === 200) return true;
      await sleep(3000);
    }
  }
  return false;
}

async function gotoStable(page) {
  for (let i = 0; i < 4; i++) {
    await ensureServer();
    try {
      await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
      return;
    } catch (e) {
      console.log(`goto attempt ${i + 1} failed: ${String(e).slice(0, 80)}`);
    }
  }
  throw new Error('goto failed after 4 attempts');
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await gotoStable(page);

// scroll-prime: walk the page in viewport steps so every lazy img loads
const pageH = await page.evaluate(() => document.body.scrollHeight);
for (let y = 0; y < pageH; y += 700) {
  await page.evaluate((yy) => window.scrollTo(0, yy), y);
  await sleep(120);
}
await page.evaluate(() => window.scrollTo(0, 0));
await sleep(800);

async function census() {
  return page.evaluate(() => {
    const img = document.querySelector('figure img[src*="fm-7-3"]');
    if (!img) return { found: false };
    const r = img.getBoundingClientRect();
    return {
      found: true,
      naturalWidth: img.naturalWidth,
      complete: img.complete,
      w: Math.round(r.width),
      h: Math.round(r.height),
      top: Math.round(r.top + window.scrollY),
    };
  });
}
const light = await census();
console.log('light:', JSON.stringify(light));

// capture the image block region (with its caption) in light, then dark
async function shoot(mode) {
  const info = await page.evaluate(() => {
    const img = document.querySelector('figure img[src*="fm-7-3"]');
    if (!img) return null;
    const fig = img.closest('figure') || img.parentElement;
    const r = fig.getBoundingClientRect();
    return { top: r.top + window.scrollY, height: r.height };
  });
  if (!info) { console.log(mode + ': img not found'); return false; }
  await page.evaluate((y) => window.scrollTo(0, y - 80), info.top);
  await sleep(500);
  if (mode === 'dark') {
    await page.evaluate(() => document.documentElement.classList.add('dark'));
    await sleep(500);
  }
  await page.screenshot({ path: `/tmp/fig/fm73-embedded-${mode}.png` });
  if (mode === 'dark') {
    await page.evaluate(() => document.documentElement.classList.remove('dark'));
    await sleep(400);
  }
  return true;
}

await shoot('light');
const dark = await census();
await shoot('dark');
console.log('dark:', JSON.stringify(dark));
await browser.close();
process.exit(light.found && light.naturalWidth > 0 && light.w > 100 ? 0 : 2);
