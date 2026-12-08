// fig71-audit-expanded.mjs — run the repo's audit-svg-overlaps.page.js detector
// inside a live page WITH every 'Show solution' expanded, so solution figures
// are audited too. Usage: node scripts/fig71-audit-expanded.mjs [lessonId]
import { chromium } from 'playwright';
import fs from 'fs';

const LESSON = process.argv[2] || 'fm-negative-numbers-why-they-exist';
const DETECTOR = fs.readFileSync('scripts/audit-svg-overlaps.page.js', 'utf8');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.goto(`http://localhost:3000/book/foundation-mathematics/lesson/${LESSON}`, { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForTimeout(900);
await page.evaluate(() => {
  Array.from(document.querySelectorAll('button'))
    .filter((b) => /show solution/i.test(b.textContent || ''))
    .forEach((b) => b.click());
});
await page.waitForTimeout(900);

const report = await page.evaluate(DETECTOR);
const rows = JSON.parse(report);
let total = 0;
for (const r of rows) {
  total += r.issues.length;
  console.log(`svg${rows.indexOf(r)} [${r.W}x${r.H}] texts=${r.texts.length} issues=${r.issues.length} «${(r.cap || '').slice(0, 60)}»`);
  for (const it of r.issues) console.log('   !!', JSON.stringify(it));
}
console.log(`TOTAL ISSUES: ${total} over ${rows.length} svgs`);
fs.writeFileSync('/tmp/fig/audit-expanded.json', report);
await browser.close();
process.exit(total === 0 ? 0 : 2);
