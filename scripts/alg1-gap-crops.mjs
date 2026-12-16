// alg1-gap-crops.mjs — CS RUN 66: Playwright collector for the remaining
// alg ch.1 crops (the agent-browser CDP blank-crop wall on these tall lazy
// pages — the RUN 153 cg153-crops.mjs pattern): correctness figs 1-6 LIGHT,
// review figs 3-4 LIGHT, review fig4 DARK (element captures).
import { chromium } from 'playwright';

const OUT = '/tmp/vlm-alg1';

const JOBS = [
  {
    slug: 'alg-correctness-induction-invariants',
    theme: 'light',
    figs: [1, 2, 3, 4, 5, 6],
  },
  {
    slug: 'alg-unit-1-completion-review',
    theme: 'light',
    figs: [3, 4],
  },
  {
    slug: 'alg-unit-1-completion-review',
    theme: 'dark',
    figs: [4],
  },
];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

for (const job of JOBS) {
  const url = `http://localhost:3000/book/algorithms/lesson/${job.slug}`;
  let ok = false;
  for (let a = 0; a < 4 && !ok; a++) {
    try {
      await page.goto(url, { waitUntil: 'networkidle', timeout: 90000 });
      ok = true;
    } catch {
      await new Promise(r => setTimeout(r, 5000));
    }
  }
  if (!ok) {
    console.log(`lesson ${job.slug}: NAV FAIL`);
    continue;
  }
  if (job.theme === 'dark') {
    await page.evaluate(() => { try { localStorage.setItem('theme', 'dark'); } catch (e) {} });
    await page.reload({ waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
  }
  await new Promise(r => setTimeout(r, 2500));
  // settle KaTeX
  for (let i = 0; i < 6; i++) {
    const k1 = await page.evaluate(() => document.querySelectorAll('.lesson-body .katex').length);
    await new Promise(r => setTimeout(r, 900));
    const k2 = await page.evaluate(() => document.querySelectorAll('.lesson-body .katex').length);
    if (k1 === k2) break;
  }
  // expand every exercise solution (ONE pass — the label does not toggle)
  await page.evaluate(() => {
    Array.from(document.querySelectorAll('button'))
      .filter(b => /show solution/i.test(b.textContent || ''))
      .forEach(b => b.click());
  });
  await new Promise(r => setTimeout(r, 900));
  const NF = await page.evaluate(() => {
    const figs = Array.from(document.querySelectorAll('figure svg')).filter(x => !x.closest('.katex'));
    figs.forEach((f, i) => { f.closest('figure').id = 'vlmfig' + i; });
    return figs.length;
  });
  console.log(`lesson ${job.slug} (${job.theme}): ${NF} figures tagged`);
  for (const k of job.figs) {
    const sel = `#vlmfig${k}`;
    const f = await page.$(sel);
    if (!f) {
      console.log(`  fig${k}: NOT FOUND`);
      continue;
    }
    await f.scrollIntoViewIfNeeded();
    await new Promise(r => setTimeout(r, 800));
    const suffix = job.theme === 'dark' ? 'dark2' : 'light';
    const file = `${OUT}/${job.slug}-vlmfig${k}-${suffix}.png`;
    try {
      await f.screenshot({ path: file, timeout: 30000 });
      console.log(`  got ${file.split('/').pop()}`);
    } catch (e) {
      console.log(`  fig${k} element capture failed: ${String(e).slice(0, 80)}`);
    }
  }
}
await browser.close();
console.log('DONE alg1-gap-crops');
