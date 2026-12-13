// cg153-crops.mjs — maths RUN 153 VLM crop collector for COORDINATE
// GEOMETRY ch.2 (the five lessons): loads each lesson on the prod-standalone
// server, expands every exercise solution, tags every figure svg's parent
// <figure> with vlmfig<i> (DOM order), and screenshots every figure in LIGHT
// + DARK via Playwright element captures (the agent-browser CDP texture wall
// on these tall pages returns blank frames — the RUN 151 lesson).
// Output: /tmp/vlm-cg153/<slug>-vlmfig<i>-<theme>.png
import { chromium } from 'playwright';

const OUT = '/tmp/vlm-cg153';
const TARGETS = [
  'cg-line-slope-and-the-forms-of-its-equation',
  'cg-angles-distances-and-concurrency',
  'cg-the-family-of-lines',
  'cg-shifting-the-axes-to-the-origin',
  'cg-rotation-of-axes-and-the-invariants',
];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

for (const slug of TARGETS) {
  const url = `http://localhost:3000/book/coordinate-geometry/lesson/${slug}`;
  let ok = false;
  for (let a = 0; a < 4 && !ok; a++) {
    try {
      await page.goto(url, { waitUntil: 'networkidle', timeout: 90000 });
      ok = true;
    } catch { await new Promise(r => setTimeout(r, 5000)); }
  }
  if (!ok) { console.log(`lesson ${slug}: NAV FAIL`); continue; }
  await new Promise(r => setTimeout(r, 2500));
  // settle KaTeX
  for (let i = 0; i < 6; i++) {
    const k1 = await page.evaluate(() => document.querySelectorAll('.lesson-body .katex').length);
    await new Promise(r => setTimeout(r, 900));
    const k2 = await page.evaluate(() => document.querySelectorAll('.lesson-body .katex').length);
    if (k1 === k2) break;
  }
  // expand every exercise solution so the solution figures mount
  await page.evaluate(() => {
    Array.from(document.querySelectorAll('button'))
      .filter(b => /show solution/i.test(b.textContent || ''))
      .forEach(b => b.click());
  });
  await new Promise(r => setTimeout(r, 900));
  const NF = await page.evaluate(() => {
    const figs = Array.from(document.querySelectorAll('figure svg')).filter(x => !x.closest('.katex'));
    figs.forEach((f, i) => f.closest('figure').id = 'vlmfig' + i);
    return figs.length;
  });
  console.log(`lesson ${slug}: ${NF} figures tagged`);

  const shootTheme = async (theme) => {
    for (let k = 0; k < NF; k++) {
      const el = page.locator(`#vlmfig${k}`);
      try {
        await el.scrollIntoViewIfNeeded({ timeout: 15000 });
      } catch { /* keep going — element capture clips anyway */ }
      await new Promise(r => setTimeout(r, 250));
      const file = `${OUT}/${slug}-vlmfig${k}-${theme}.png`;
      try {
        await el.screenshot({ path: file, timeout: 30000 });
      } catch (e) {
        console.log(`  crop fail ${slug} vlmfig${k} ${theme}: ${String(e).slice(0, 60)}`);
      }
    }
  };
  await shootTheme('light');
  await page.evaluate(() => document.documentElement.classList.add('dark'));
  await new Promise(r => setTimeout(r, 900));
  await shootTheme('dark');
  await page.evaluate(() => document.documentElement.classList.remove('dark'));
  await new Promise(r => setTimeout(r, 400));
}
await browser.close();
console.log('DONE cg153-crops');
