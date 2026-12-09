// fig73-e2e.mjs — figures lane run 30 E2E: quiz drive with intended picks,
// KaTeX error census, console error census, overflow checks at 1280 and 390,
// light + dark, plus every figure/svg/img render sanity. The dev server
// OOM-dies under this lesson's render load, so every goto is wrapped with a
// self-healing ensureServer + retry.
// Usage: node scripts/fig73-e2e.mjs
import { chromium } from 'playwright';
import { exec } from 'child_process';
import { setTimeout as sleep } from 'timers/promises';

const LESSON = 'fm-multiplying-integers-sign-rules';
const URL = `http://localhost:3000/book/foundation-mathematics/lesson/${LESSON}`;
const PICKS = [2, 1, 1, 0, 3]; // expected quiz keys
const results = {};
const consoleErrors = [];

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

async function session(width, height, dark) {
  const page = await browser.newPage({ viewport: { width, height } });
  page.on('console', (m) => {
    if (m.type() === 'error') consoleErrors.push(m.text().slice(0, 160));
  });
  page.on('pageerror', (e) => consoleErrors.push('pageerror: ' + String(e).slice(0, 160)));
  await gotoStable(page);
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
await gotoStable(page);
await page.waitForTimeout(900);

// clear persisted quiz state (localStorage) and reload for a clean drive
await page.evaluate(() => { try { localStorage.clear(); sessionStorage.clear(); } catch (e) {} });
try {
  await page.reload({ waitUntil: 'networkidle', timeout: 60000 });
} catch (e) {
  await gotoStable(page);
}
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
