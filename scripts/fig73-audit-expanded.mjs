// fig71-audit-expanded.mjs — run the repo's audit-svg-overlaps.page.js detector
// inside a live page WITH every 'Show solution' expanded, so solution figures
// are audited too. Usage: node scripts/fig71-audit-expanded.mjs [lessonId]
import { chromium } from 'playwright';
import fs from 'fs';
import { exec } from 'child_process';
import { setTimeout as sleep } from 'timers/promises';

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
async function gotoStable(page, URL) {
  for (let i = 0; i < 4; i++) {
    await ensureServer();
    try { await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 }); return; }
    catch (e) { console.log(`goto attempt ${i + 1} failed`); }
  }
  throw new Error('goto failed after 4 attempts');
}

const LESSON = process.argv[2] || 'fm-adding-subtracting-integers';
const DETECTOR = fs.readFileSync('scripts/audit-svg-overlaps.page.js', 'utf8');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await gotoStable(page, `http://localhost:3000/book/foundation-mathematics/lesson/${LESSON}`);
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
