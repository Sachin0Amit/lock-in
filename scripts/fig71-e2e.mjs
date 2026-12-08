// fig71-e2e.mjs — figures lane run 28 E2E: quiz drive with intended picks,
// KaTeX error census, console error census, overflow checks at 1280 and 390,
// light + dark, plus every figure/svg/img render sanity.
// Usage: node scripts/fig71-e2e.mjs
import { chromium } from 'playwright';

const LESSON = 'fm-negative-numbers-why-they-exist';
const URL = `http://localhost:3000/book/foundation-mathematics/lesson/${LESSON}`;
const PICKS = [1, 2, 2, 0, 1]; // expected quiz keys
const results = {};
const consoleErrors = [];

const browser = await chromium.launch();

async function session(width, height, dark) {
  const page = await browser.newPage({ viewport: { width, height } });
  page.on('console', (m) => {
    if (m.type() === 'error') consoleErrors.push(m.text().slice(0, 160));
  });
  page.on('pageerror', (e) => consoleErrors.push('pageerror: ' + String(e).slice(0, 160)));
  await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(800);
  if (dark) {
    await page.evaluate(() => document.documentElement.classList.add('dark'));
    await page.waitForTimeout(500);
  }
  const overflow = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    innerW: window.innerWidth,
    bodyScrollW: document.body.scrollWidth,
  }));
  const katexErrors = await page.evaluate(() => document.querySelectorAll('.katex-error').length);
  const svgs = await page.evaluate(() => document.querySelectorAll('figure svg').length);
  await page.close();
  return { overflow, katexErrors, svgs };
}

// 1280 light + dark
results.d1280 = await session(1280, 900, false);
results.d1280dark = await session(1280, 900, true);
// 390 light + dark
results.d390 = await session(390, 844, false);
results.d390dark = await session(390, 844, true);

// quiz drive at 1280 light — real option buttons live inside div.grid parents
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
page.on('console', (m) => {
  if (m.type() === 'error') consoleErrors.push(m.text().slice(0, 160));
});
await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForTimeout(900);

// clear persisted quiz state (localStorage) and reload for a clean drive
await page.evaluate(() => { try { localStorage.clear(); sessionStorage.clear(); } catch (e) {} });
await page.reload({ waitUntil: 'networkidle', timeout: 60000 });
await page.waitForTimeout(900);

// snapshot button HANDLES before any click (answered options lose their
// letter text to a check icon, so a live filtered locator would shrink and
// shift indices mid-drive)
const handles = await page.$$('div.grid button');
const quizHandles = [];
for (const h of handles) {
  const t = (await h.textContent()) || '';
  if (/^(A|B|C|D)/.test(t.trim())) quizHandles.push(h);
}
const n = quizHandles.length;
// click intended picks: buttons grouped in order of questions (4 per question)
for (let qi = 0; qi < PICKS.length; qi++) {
  const idx = qi * 4 + PICKS[qi];
  await quizHandles[idx].click();
  await page.waitForTimeout(250);
}
await page.waitForTimeout(1500);
const banner = await page.evaluate(() => {
  const t = document.body.textContent || '';
  const m = t.match(/You scored[^|\n]{0,40}/);
  return m ? m[0] : '(no banner found)';
});
results.quiz = { optionButtons: n, banner };

// figure/img render census on the quiz session page
results.figures = await page.evaluate(() => {
  const svgs = Array.from(document.querySelectorAll('figure svg'));
  const imgs = Array.from(document.querySelectorAll('figure img'));
  return {
    svgs: svgs.length,
    imgs: imgs.length,
    imgsLoaded: imgs.filter((i) => i.complete && i.naturalWidth > 0).length,
    zeroSizeSvgs: svgs.filter((s) => { const r = s.getBoundingClientRect(); return r.width < 5 || r.height < 5; }).length,
  };
});
await page.close();

await browser.close();
console.log(JSON.stringify(results, null, 2));
const relevant = consoleErrors.filter((e) => !/\/api\/auth\/me|401|Failed to load resource.*401/.test(e));
console.log('console errors (excl. signed-out /api/auth/me 401):', relevant.length ? relevant : 'NONE');
