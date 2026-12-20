// cg155-crops.mjs — maths RUN 155 VLM crop collector for COORDINATE
// GEOMETRY ch.1 (the six re-rendered lessons, the RUN 154 SVG pass's owed
// sweep): loads each lesson on the dev server, expands every exercise
// solution, tags every figure svg's parent <figure> with vlmfig<i> (DOM
// order), and screenshots every figure in LIGHT + DARK via Playwright
// element captures (the agent-browser CDP texture wall on these tall pages
// returns blank frames — the RUN 151 lesson). Output:
// /tmp/vlm-cg155/<slug>-vlmfig<i>-<theme>.png
import { chromium } from 'playwright';

const OUT = '/tmp/vlm-cg155';
const TARGETS = [
  'cg-axes-quadrants-and-the-address-of-a-point',
  'cg-distance-section-and-the-area-of-a-polygon',
  'cg-the-centres-of-a-triangle-in-coordinates',
  'cg-polar-coordinates',
  'cg-locus-and-its-equation',
  'cg-cartesian-coordinates',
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
  if (!ok) { console.log(`LOAD-FAIL ${slug}`); continue; }

  // expand every exercise solution so solution figures are in the DOM
  const expanded = await page.evaluate(() => {
    let n = 0;
    document.querySelectorAll('.lesson-body button, .lesson-body [role=button]').forEach(b => {
      const t = (b.textContent || '').toLowerCase();
      if (/show|solution|reveal|answer/.test(t)) { try { b.click(); n++; } catch {} }
    });
    return n;
  });
  await page.waitForTimeout(1200);

  const themes = ['light', 'dark'];
  for (const theme of themes) {
    if (theme === 'dark') {
      await page.evaluate(() => { document.documentElement.classList.add('dark'); });
      await page.waitForTimeout(800);
    }
    const count = await page.evaluate(() => {
      const figs = Array.from(document.querySelectorAll('.lesson-body figure'));
      let i = 0;
      figs.forEach(f => {
        if (f.querySelector('svg')) { i++; f.setAttribute('data-vlm-tag', `vlmfig${i}`); }
      });
      return i;
    });
    for (let i = 1; i <= count; i++) {
      const el = await page.$(`[data-vlm-tag="vlmfig${i}"]`);
      if (!el) continue;
      try {
        await el.scrollIntoViewIfNeeded();
        await page.waitForTimeout(250);
        await el.screenshot({ path: `${OUT}/${slug}-vlmfig${i}-${theme}.png` });
      } catch (e) { console.log(`SHOT-FAIL ${slug} fig${i} ${theme}: ${e.message}`); }
    }
    console.log(`${slug} ${theme}: ${count} figures captured`);
    if (theme === 'dark') {
      await page.evaluate(() => { document.documentElement.classList.remove('dark'); });
    }
  }
}
await browser.close();
console.log('DONE cg155 crops');
