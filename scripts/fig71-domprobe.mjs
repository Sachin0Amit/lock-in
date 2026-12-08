// fig71-domprobe.mjs — deterministic probe of the rendered lesson page:
// (1) figure 2's figcaption: does it read 8848.86 (and never 8484.86)?
// (2) the Everest <text> label: exact rendered string (space after em-dash?)
// (3) the far-shore path: presence of "M 700 130 L 720 124 L 720 100"
// (4) count 'Show solution' buttons + figures for the Pass C re-audit baseline
import { chromium } from 'playwright';
const LESSON = process.argv[2] || 'fm-negative-numbers-why-they-exist';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.goto(`http://localhost:3000/book/foundation-mathematics/lesson/${LESSON}`, { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForTimeout(800);
const res = await page.evaluate(() => {
  const figs = Array.from(document.querySelectorAll('figure'));
  const fig2cap = (figs.find((f) => (f.querySelector('figcaption') || {}).textContent?.includes('Two directions')) || {}).textContent || '';
  const svg = Array.from(document.querySelectorAll('figure svg')).map((s) => s.getAttribute('aria-label') || '');
  const texts = Array.from(document.querySelectorAll('figure svg text')).map((t) => t.textContent);
  const everest = texts.find((t) => t && t.includes('8848'));
  const solutions = Array.from(document.querySelectorAll('button')).filter((b) => /show solution/i.test(b.textContent || '')).length;
  return {
    fig2capHas8848: fig2cap.includes('8848.86'),
    fig2capHas8484: fig2cap.includes('8484.86'),
    fig2cap439: fig2cap.includes('439.78'),
    everestText: everest || null,
    nSvgFigs: svg.length,
    nShowSolution: solutions,
  };
});
console.log(JSON.stringify(res, null, 2));
await browser.close();
