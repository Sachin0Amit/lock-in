// e2e-cs70.mjs — CS RUN 74: the RUN 73 deferred E2E battery for algorithms
// ch.5 'Searching: Structures as Machinery' — the four seats on the
// PROD-STANDALONE server (the e2e-cs69 contract, ridden by the Playwright
// collector because agent-browser dies on these tall lazy pages — the
// alg4-crops.mjs instrument, THEME LAW carried: localStorage per job + reload).
// Per lesson: body renders, quiz 5/5 LIVE on the pinned keys
// [0,1,2,4,3]/[4,0,2,3,1]/[0,2,3,1,4]/[1,3,4,2,0], solutions expand,
// KaTeX 0 errors, raw-$ 0, figure floors, tables, no overflow at 1280 AND
// 390, console 0; dark passes on ALL FOUR seats (the dark-x4 law).
import { chromium } from 'playwright';

const OUT = '/tmp/e2e-cs70';
import { mkdirSync, writeFileSync } from 'fs';
mkdirSync(OUT, { recursive: true });

const LESSONS = [
  { id: 'alg-symbol-tables-bst-claims', label: '5.1', keys: [0, 1, 2, 4, 3], figs: 6 },
  { id: 'alg-red-black-guarantees', label: '5.2', keys: [4, 0, 2, 3, 1], figs: 6 },
  { id: 'alg-augmenting-os-intervals', label: '5.3', keys: [0, 2, 3, 1, 4], figs: 6 },
  { id: 'alg-hashing-randomized-analysis', label: '5.4', keys: [1, 3, 4, 2, 0], figs: 6 },
];
const BASE = 'http://localhost:3000/book/algorithms/lesson/';
let fails = 0;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

async function nav(url) {
  for (let a = 0; a < 4; a++) {
    try { await page.goto(url, { waitUntil: 'networkidle', timeout: 90000 }); return true; }
    catch { await new Promise(r => setTimeout(r, 5000)); }
  }
  return false;
}
async function settle() {
  for (let i = 0; i < 8; i++) {
    const k1 = await page.evaluate(() => document.querySelectorAll('.lesson-body .katex').length);
    await new Promise(r => setTimeout(r, 900));
    const k2 = await page.evaluate(() => document.querySelectorAll('.lesson-body .katex').length);
    if (k1 === k2 && k1 > 0) break;
  }
  // scroll to bottom to force lazy content, then back
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await new Promise(r => setTimeout(r, 1200));
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 600));
}

// ---------- LIGHT PASSES ×4 ----------
for (const L of LESSONS) {
  const errors = [];
  const onConsole = (m) => { if (m.type() === 'error') errors.push(m.text()); };
  page.on('console', onConsole);
  const ok = await nav(BASE + L.id);
  if (!ok) { console.log(`FAIL ${L.label} nav`); fails++; page.off('console', onConsole); continue; }
  // THEME LAW: explicit light for this job + reload
  await page.evaluate(() => { try { localStorage.setItem('theme', 'light'); localStorage.setItem('color-theme', 'light'); } catch (e) {} });
  await page.reload({ waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
  await new Promise(r => setTimeout(r, 2500));
  await settle();
  await page.waitForTimeout(400);
  const r = await page.evaluate((keys) => {
    const out = {};
    const body = document.querySelector('.lesson-body');
    out.hasBody = !!body;
    // quiz: click the intended answer per question, collect score.
    // STRUCTURAL finder (custom quiz titles defeat the header regex — the
    // 5.3 'Five checks on the augmentation principle' class): the quiz
    // section is the one whose px-5 blocks are ≥5 question rows each with
    // exactly 5 option buttons; take the LAST such section (the quiz
    // follows the exercises section, which never has 5×5 rows).
    const quizSection = (() => {
      const secs = Array.prototype.slice.call(document.querySelectorAll('section')).reverse();
      return secs.find(s => {
        const rows = Array.prototype.slice.call(s.querySelectorAll('div.px-5'));
        return rows.filter(d => d.querySelectorAll('button').length === 5).length >= 5 &&
          rows.filter(d => d.querySelectorAll('button').length > 0).length >= 5;
      });
    })();
    let clicked = 0;
    if (quizSection) {
      const groups = {};
      Array.prototype.slice.call(quizSection.querySelectorAll('button'))
        .filter(b => !/retake/i.test(b.textContent || ''))
        .forEach(b => {
          const wrap = b.closest('div.px-5') || b.closest('div');
          const key = Array.prototype.indexOf.call(quizSection.querySelectorAll('div.px-5'), wrap);
          (groups[key] = groups[key] || []).push(b);
        });
      Object.keys(groups).sort((a, b) => a - b).forEach((kk, i) => {
        const idx = keys[i] !== undefined ? keys[i] : 0;
        if (groups[kk][idx]) { groups[kk][idx].click(); clicked++; }
      });
    }
    out.quizClicked = clicked;
    const scoreEl = Array.prototype.slice.call(document.querySelectorAll('*'))
      .map(e => e.textContent || '')
      .find(t => t.length < 300 && /You scored|YOUR SCORE|scored/i.test(t) && /\d+\s*\/\s*5/.test(t));
    out.quizScoreText = scoreEl ? (scoreEl.match(/\d+\s*\/\s*5/) || [''])[0] : '';
    // solutions expand
    const showBtns = Array.prototype.slice.call(document.querySelectorAll('button'))
      .filter(b => /show solution/i.test(b.textContent || ''));
    out.showButtons = showBtns.length;
    showBtns.forEach(b => b.click());
    out.katexNodes = document.querySelectorAll('.lesson-body .katex').length;
    out.katexErrors = document.querySelectorAll('.katex-error').length;
    out.dollarInText = body ? (body.textContent.match(/\$/g) || []).length : -1;
    const figs = Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure svg'))
      .filter(x => !x.closest('.katex'));
    out.svgFigs = figs.length;
    out.svgRendered = figs.filter(s => { const bb = s.getBoundingClientRect(); return bb.width > 50 && bb.height > 40; }).length;
    out.tables = document.querySelectorAll('.lesson-body table').length;
    out.docScrollW = document.documentElement.scrollWidth;
    out.innerWidth = window.innerWidth;
    return out;
  }, L.keys);
  // score re-read with retries — the quiz score renders after the state
  // update settles (the cs69 two-pass, made patient)
  let exp = { scoreText: '', svgFigs2: 0, svgRendered2: 0 };
  for (let a = 0; a < 5 && !/\d\s*\/\s*5/.test(exp.scoreText || ''); a++) {
    await new Promise(r => setTimeout(r, 1100));
    exp = await page.evaluate(() => {
    const s = Array.prototype.slice.call(document.querySelectorAll('*'))
      .map(e => e.textContent || '')
      .find(t => t.length < 300 && /You scored|scored/i.test(t) && /\d+\s*\/\s*5/.test(t));
    const figs = Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure svg'))
      .filter(x => !x.closest('.katex'));
      return { scoreText: s ? (s.match(/\d+\s*\/\s*5/) || [''])[0] : '', svgFigs2: figs.length,
        svgRendered2: figs.filter(x => { const bb = x.getBoundingClientRect(); return bb.width > 50; }).length };
    });
  }
  // 390 overflow re-check
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload({ waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
  await new Promise(r => setTimeout(r, 2000));
  const narrow = await page.evaluate(() => ({ docScrollW: document.documentElement.scrollWidth, innerWidth: window.innerWidth }));
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.reload({ waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
  await new Promise(r => setTimeout(r, 1500));
  page.off('console', onConsole);
  // ---- checks ----
  const svgFigs = Math.max(r.svgFigs || 0, exp.svgFigs2 || 0);
  const svgRendered = Math.max(r.svgRendered || 0, exp.svgRendered2 || 0);
  const scoreText = exp.scoreText || r.quizScoreText;
  const checks = [
    ['hasBody', r.hasBody === true],
    ['quizClicked=5', r.quizClicked === 5],
    ['score=5/5', /5\s*\/\s*5/.test(scoreText)],
    ['katexErrors=0', r.katexErrors === 0],
    ['rawDollar=0', r.dollarInText === 0],
    [`svgFigs>=${L.figs}`, svgFigs >= L.figs],
    ['svgRendered=svgFigs', svgRendered === svgFigs],
    ['noOverflow1280', r.docScrollW <= (r.innerWidth || 1280) + 1],
    ['noOverflow390', narrow.docScrollW <= (narrow.innerWidth || 390) + 1],
    ['consoleErrors=0', errors.filter(e => !/Failed to load resource/.test(e)).length === 0],
  ];
  const bad = checks.filter(c => !c[1]);
  console.log((bad.length ? 'FAIL ' : 'PASS ') + L.label + ' ' + L.id +
    ' :: score ' + (scoreText || '?') + ' · svgs ' + svgFigs + '/' + L.figs +
    ' · katex ' + r.katexNodes + ' · tables ' + r.tables +
    (bad.length ? ' :: ' + bad.map(c => c[0]).join(',') : ''));
  if (bad.length) { fails++; writeFileSync(`${OUT}/${L.label}-fail.json`, JSON.stringify({ r, exp, narrow, errors }, null, 1)); }
}

// ---------- DARK ×4 (the dark-x4 law) ----------
for (const L of LESSONS) {
  const ok = await nav(BASE + L.id);
  if (!ok) { console.log(`FAIL dark-${L.label} nav`); fails++; continue; }
  await page.evaluate((t) => { try { localStorage.setItem('theme', t); localStorage.setItem('color-theme', t); document.documentElement.classList.add('dark'); } catch (e) {} }, 'dark');
  await page.reload({ waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
  await new Promise(r => setTimeout(r, 2000));
  await settle();
  await page.evaluate(() => {
    Array.from(document.querySelectorAll('button')).filter(b => /show solution/i.test(b.textContent || '')).forEach(b => b.click());
  });
  await new Promise(r => setTimeout(r, 1200));
  const d = await page.evaluate(() => {
    const figs = Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure svg')).filter(x => !x.closest('.katex'));
    return { darkClass: document.documentElement.classList.contains('dark'), svgFigs: figs.length,
      svgRendered: figs.filter(s => { const bb = s.getBoundingClientRect(); return bb.width > 50; }).length,
      docScrollW: document.documentElement.scrollWidth, innerWidth: window.innerWidth,
      katexErrors: document.querySelectorAll('.katex-error').length };
  });
  const okD = d.darkClass === true && d.svgFigs > 0 && d.svgRendered === d.svgFigs &&
    d.docScrollW <= (d.innerWidth || 1280) + 1 && d.katexErrors === 0;
  void 0;
  console.log((okD ? 'PASS ' : 'FAIL ') + 'dark-' + L.label + ' :: dark ' + d.darkClass +
    ' · svgs ' + d.svgRendered + '/' + d.svgFigs + ' · scrollW ' + d.docScrollW);
  if (!okD) fails++;
}
// restore light for any later visitor
await page.evaluate(() => { try { localStorage.setItem('theme', 'light'); localStorage.setItem('color-theme', 'light'); } catch (e) {} }).catch(() => {});

// ---------- routes census ----------
for (const R of ['/book/algorithms', ...LESSONS.map(l => '/book/algorithms/lesson/' + l.id)]) {
  const resp = await fetch('http://localhost:3000' + R).catch(() => null);
  const code = resp ? resp.status : 0;
  console.log((code === 200 ? 'PASS ' : 'FAIL ') + 'route ' + R + ' -> ' + code);
  if (code !== 200) fails++;
}

console.log(fails === 0 ? 'E2E-CS70 ALL PASS' : 'E2E-CS70 FAILURES: ' + fails);
process.exit(fails === 0 ? 0 : 1);
