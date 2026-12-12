// fig81-e2e.mjs — figures lane run 32 E2E battery for fm-points-lines-and-planes:
// dark-engagement pixel probe, zero-size SVG census, solutions expand, quiz driven
// live on the intended picks [3,1,1,2,3] expecting 5/5, overflow checks at 390px
// and 1280px in light AND dark, console error collection.
// Usage: node scripts/fig81-e2e.mjs
import { chromium } from 'playwright';
import { exec } from 'child_process';
import { setTimeout as sleep } from 'timers/promises';

const LESSON = 'fm-points-lines-and-planes';
const URL = `http://localhost:3000/book/foundation-mathematics/lesson/${LESSON}`;
const PICKS = [3, 1, 1, 2, 3];

async function probe() {
  try { const r = await fetch('http://localhost:3000', { signal: AbortSignal.timeout(4000) }); return r.status; } catch { return 0; }
}
async function ensureServer() {
  for (let i = 0; i < 8; i++) {
    let code = await probe();
    if (code === 200) return true;
    exec('(setsid nohup bun run dev > dev.log 2>&1 &)');
    await sleep(12000);
    for (let j = 0; j < 6; j++) { code = await probe(); if (code === 200) return true; await sleep(3000); }
  }
  return false;
}
async function gotoStable(page, url) {
  for (let i = 0; i < 5; i++) {
    await ensureServer();
    try { await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 }); return; }
    catch (e) { console.log(`goto attempt ${i + 1} failed`); await sleep(4000); }
  }
  throw new Error('goto failed after 5 attempts');
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const consoleErrors = [];
page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text().slice(0, 160)); });
page.on('pageerror', (e) => consoleErrors.push('PAGEERROR ' + String(e).slice(0, 160)));

await gotoStable(page, URL);
await page.waitForTimeout(1000);

// -- expand every solution
await page.evaluate(() => {
  Array.from(document.querySelectorAll('button'))
    .filter((b) => /show solution/i.test(b.textContent || ''))
    .forEach((b) => b.click());
});
await page.waitForTimeout(900);

// -- SVG census (rendered size > 0)
const svgCensus = await page.evaluate(() =>
  Array.from(document.querySelectorAll('figure svg')).map((s) => ({
    w: s.getBoundingClientRect().width, h: s.getBoundingClientRect().height,
  }))
);
const zeroSvgs = svgCensus.filter((s) => s.w < 10 || s.h < 10).length;
console.log(`SVGs rendered: ${svgCensus.length}, zero-size: ${zeroSvgs}`);

// -- KaTeX error census
const katexErrors = await page.evaluate(() =>
  Array.from(document.querySelectorAll('.katex-error')).length);
console.log(`KaTeX errors: ${katexErrors}`);

// -- overflow helper
async function overflowScan(mode) {
  if (mode === 'dark') {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.evaluate(() => {
      localStorage.setItem('theme', 'dark');
      document.documentElement.classList.add('dark');
    });
  } else {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.evaluate(() => {
      localStorage.setItem('theme', 'light');
      document.documentElement.classList.remove('dark');
    });
  }
  await page.waitForTimeout(500);
  const out = {};
  for (const w of [390, 1280]) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.waitForTimeout(600);
    out[w] = await page.evaluate(() => {
      const doc = document.documentElement;
      return { scrollW: doc.scrollWidth, clientW: doc.clientWidth };
    });
  }
  return out;
}
const lightOf = await overflowScan('light');
const darkOf = await overflowScan('dark');
console.log(`overflow light 390: ${lightOf[390].scrollW}/${lightOf[390].clientW} 1280: ${lightOf[1280].scrollW}/${lightOf[1280].clientW}`);
console.log(`overflow dark  390: ${darkOf[390].scrollW}/${darkOf[390].clientW} 1280: ${darkOf[1280].scrollW}/${darkOf[1280].clientW}`);

// -- dark-engagement pixel probe (at 1280, dark still engaged)
await page.setViewportSize({ width: 1280, height: 900 });
const probe_ = await page.evaluate(() => {
  const de = document.documentElement;
  const body = getComputedStyle(document.body);
  const card = document.querySelector('figure svg');
  let cardBg = null, ink = null;
  if (card) {
    const holder = card.closest('figure') || card.parentElement;
    cardBg = getComputedStyle(holder).backgroundColor;
    const t = card.querySelector('text');
    if (t) ink = getComputedStyle(t).fill;
  }
  return { dark: de.classList.contains('dark'), bodyBg: body.backgroundColor, cardBg, ink };
});
console.log(`dark probe: html.dark=${probe_.dark} body=${probe_.bodyBg} figureCard=${probe_.cardBg} ink=${probe_.ink}`);

// -- quiz drive on the intended picks
await page.setViewportSize({ width: 1280, height: 900 });
await page.evaluate(() => {
  localStorage.setItem('theme', 'light');
  document.documentElement.classList.remove('dark');
});
await page.waitForTimeout(400);
const quizBlock = await page.$$('button');
// find quiz option buttons: they live inside the quiz section; drive by option text index
const picked = await page.evaluate((picks) => {
  const qBlocks = Array.from(document.querySelectorAll('section, div')).filter((d) =>
    d.querySelector && Array.from(d.querySelectorAll('button')).some((b) => /check answers|submit/i.test(b.textContent || '')));
  // simpler: the quiz renders option buttons with the option text; find all buttons that look like options
  const btns = Array.from(document.querySelectorAll('button')).filter((b) => b.closest('[class*="quiz"], fieldset, form') || /Option|^A$|^B$|^C$|^D$|^E$/.test((b.textContent || '').trim()));
  return btns.length;
}, PICKS);
console.log(`quiz option-ish buttons seen: ${picked}`);
// Drive via the app's real structure: the quiz is a <section> whose header says
// "Check yourself"; its 25 option buttons appear in question order, 5 per question.
const result = await page.evaluate((picks) => {
  const section = Array.from(document.querySelectorAll('section')).find((s) =>
    /check yourself/i.test((s.querySelector('h3') || {}).textContent || ''));
  if (!section) return { error: 'quiz section not found' };
  const optBtns = Array.from(section.querySelectorAll('button'));
  if (optBtns.length !== picks.length * 4) return { error: 'option count ' + optBtns.length };
  picks.forEach((p, qi) => { optBtns[qi * 4 + p].click(); });
  return { clicked: picks.length, options: optBtns.length };
}, PICKS);
console.log('quiz picks:', JSON.stringify(result));
await page.waitForTimeout(1200);
const score = await page.evaluate(() => {
  const t = document.body.innerText;
  const m = t.match(/You scored[^\n]*/);
  return m ? m[0] : 'SCORE BANNER NOT FOUND';
});
console.log('SCORE:', score);

console.log('console errors:', consoleErrors.length);
consoleErrors.slice(0, 6).forEach((e) => console.log('   !', e));
await browser.close();
const overflowBad =
  lightOf[390].scrollW > lightOf[390].clientW || lightOf[1280].scrollW > lightOf[1280].clientW ||
  darkOf[390].scrollW > darkOf[390].clientW || darkOf[1280].scrollW > darkOf[1280].clientW;
process.exit((zeroSvgs === 0 && katexErrors === 0 && !overflowBad && /5 \/ 5|5\/5/.test(score)) ? 0 : 2);
