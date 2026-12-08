// fig71-capture.mjs — figures lane run 28: capture the fm-negative-numbers-why-they-exist
// lesson page full-height (light or dark), with every "Show solution" expanded,
// then crop each <figure> block into /tmp/fig/<mode>fig<k>.png per bbox.
// Usage: node scripts/fig71-capture.mjs light|dark [lessonId]
import { chromium } from 'playwright';
import fs from 'fs';

const MODE = process.argv[2] || 'light';
const LESSON = process.argv[3] || 'fm-negative-numbers-why-they-exist';
const URL = `http://localhost:3000/book/foundation-mathematics/lesson/${LESSON}`;
const OUT = '/tmp/fig';
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForTimeout(1200);

// expand every exercise solution so solution figures mount
await page.evaluate(() => {
  Array.from(document.querySelectorAll('button'))
    .filter((b) => /show solution/i.test(b.textContent || ''))
    .forEach((b) => b.click());
});
await page.waitForTimeout(800);

if (MODE === 'dark') {
  await page.evaluate(() => document.documentElement.classList.add('dark'));
  await page.waitForTimeout(700);
}

const finalLoc = await page.evaluate(() => location.pathname);
if (!finalLoc.includes(LESSON)) {
  console.error('NAV FAIL on', finalLoc);
  process.exit(1);
}

// scroll through the page in steps so every lazy image loads before the shot
await page.evaluate(async () => {
  const step = 800;
  for (let y = 0; y < document.body.scrollHeight; y += step) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 220));
  }
  window.scrollTo(0, 0);
});
await page.waitForTimeout(1500);
// wait until every <img> is complete (or 12s cap)
await page.waitForFunction(
  () => Array.from(document.querySelectorAll('img')).every((i) => i.complete),
  { timeout: 12000 }
).catch(() => console.error('warn: some images still incomplete after 12s'));

// full-page shot
await page.screenshot({ path: `${OUT}/${MODE}-full.png`, fullPage: true });

// figure bboxes
const bboxes = await page.evaluate(() => {
  const figs = Array.from(document.querySelectorAll('figure'));
  return figs.map((f, i) => {
    const r = f.getBoundingClientRect();
    const y = window.scrollY;
    return {
      i,
      x: Math.max(0, r.x - 8),
      y: r.y + y - 8,
      w: r.width + 16,
      h: r.height + 16,
      aria: f.getAttribute('aria-label') || (f.querySelector('svg') ? f.querySelector('svg').getAttribute('aria-label') : '') || '',
      caption: (f.querySelector('figcaption') || {}).textContent || '',
    };
  });
});
fs.writeFileSync(`${OUT}/${MODE}-bboxes.json`, JSON.stringify(bboxes, null, 2));
console.log(`${MODE}: ${bboxes.length} figures, page height ${await page.evaluate(() => document.body.scrollHeight)}`);
await browser.close();
