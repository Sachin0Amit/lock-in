"""RUN 24 debt re-audit stage 2: DOM geometry probe over the six patched
figures (l64 f1/f3, l65 f1/f3, l67 f1/f3) rendered from the wrapper HTML."""
import json
from playwright.sync_api import sync_playwright

CHECKS_JS = """
(mode) => {
  const g = (tag, sel) => {
    const cell = document.getElementById(tag)
    if (!cell) throw new Error('no cell ' + tag)
    const el = [...cell.querySelectorAll('text')].find(t => t.textContent.trim().includes(sel))
    if (!el) return null
    const b = el.getBoundingClientRect()
    const cb = cell.querySelector('svg').getBoundingClientRect()
    return { x: b.x - cb.x, y: b.y - cb.y, w: b.width, h: b.height, canvasW: cb.width, canvasH: cb.height }
  }
  const out = {}
  // l64 f1: caption below the frame bottom (frame = box 20,20,640,380 -> bottom 400)
  const cap1 = g('l64f1', 'rotation(t) =')
  out.l64f1 = { cap: cap1, straddle: cap1 ? (cap1.y < 400 && cap1.y + cap1.h > 400) : null, insideCanvas: cap1 ? cap1.y + cap1.h <= cap1.canvasH : null }
  // l64 f3: 9.00h label vs amber guide line at x=360 (y 296..340); label bbox must sit left/above clear
  const lab = g('l64f3', '9.00 h')
  out.l64f3 = { lab, crossX360: lab ? (lab.x < 361 && lab.x + lab.w > 359 && lab.y + lab.h > 296) : null }
  // l65 f1: the two amber labels vs the trend line y(x) = 195 + (x-90)*(112/540)
  const lineY = (x) => 195 + (x - 90) * (112 / 540)
  const a = g('l65f1', '700 K')
  const b = g('l65f1', '500 K')
  const crosses = (L) => {
    if (!L) return null
    const yAtL = lineY(L.x), yAtR = lineY(L.x + L.w)
    const lo = Math.min(yAtL, yAtR), hi = Math.max(yAtL, yAtR)
    return L.y < hi && L.y + L.h > lo
  }
  out.l65f1 = { a, b, aCross: crosses(a), bCross: crosses(b) }
  // l65 f3: three top labels pairwise disjoint
  const t1 = g('l65f3', 'Ex 3.9')
  const t2 = g('l65f3', 'doubling')
  const t3 = g('l65f3', 'intext 3.9')
  const ov = (p, q) => p && q && p.x < q.x + q.w && q.x < p.x + p.w && p.y < q.y + q.h && q.y < p.y + p.h
  out.l65f3 = { t1, t2, t3, ov12: ov(t1, t2), ov23: ov(t2, t3), ov13: ov(t1, t3) }
  // l67 f1: right-edge labels inside frame (20..660) clear of dashed guides (end x=590); caption not straddling y=400
  const r1 = g('l67f1', 'reactants 6')
  const r2 = g('l67f1', 'products 2')
  const cap2 = g('l67f1', 'barriers 26')
  out.l67f1 = { r1, r2, rClear: r1 && r2 ? r1.x >= 591 && r1.x + r1.w <= 658 && r2.x >= 591 && r2.x + r2.w <= 658 : null,
                capStraddle: cap2 ? (cap2.y < 400 && cap2.y + cap2.h > 400) : null,
                capInside: cap2 ? cap2.y + cap2.h <= cap2.canvasH : null }
  // l67 f3: gas B label vs arrow line (250,126)-(300,240): x(y) = 250 + (y-126)*(50/114)
  const gb = g('l67f3', 'gas B')
  const axX = (y) => 250 + (y - 126) * (50 / 114)
  let gbCross = null
  if (gb) {
    const yLo = gb.y, yHi = gb.y + gb.h
    const xLo = axX(Math.max(126, yLo)), xHi = axX(Math.min(240, yHi))
    const lx = Math.min(axX(yLo), axX(yHi)), rx = Math.max(xLo, xHi)
    gbCross = gb.x < rx && 250 < gb.x + gb.w && yHi > 126 && yLo < 240 && gb.x + gb.w > Math.min(xLo, xHi)
    gbCross = (gb.y + gb.h > 126) && (gb.y < 240) && (gb.x < Math.max(axX(gb.y), axX(gb.y + gb.h))) && (gb.x + gb.w > Math.min(axX(gb.y), axX(gb.y + gb.h)))
  }
  out.l67f3 = { gb, gbCross }
  // amendment-16 quick flags across all six figures: any rendered text below 9.5 units
  const tiny = []
  for (const tag of ['l64f1', 'l64f3', 'l65f1', 'l65f3', 'l67f1', 'l67f3']) {
    const cell = document.getElementById(tag)
    for (const t of cell.querySelectorAll('text')) {
      const fs = parseFloat(getComputedStyle(t).fontSize)
      if (fs && fs < 9.5) tiny.push(tag + ':' + t.textContent.slice(0, 24) + ':' + fs)
    }
  }
  out.tinyText = tiny
  return out
}
"""

with sync_playwright() as p:
    browser = p.chromium.launch()
    results = {}
    for mode in ('light', 'dark'):
        pg = browser.new_page(viewport={'width': 760, 'height': 3200})
        pg.goto(f'file:///tmp/fphys6-reaudit/{mode}.html')
        pg.wait_for_timeout(300)
        results[mode] = pg.evaluate(CHECKS_JS, mode)
        pg.close()
    browser.close()

verdicts = []
r = results['light']
d = results['dark']
def add(name, ok, note=''):
    verdicts.append((name, ok, note))

add('l64f1 caption clear of frame bottom + inside canvas', r['l64f1']['straddle'] is False and r['l64f1']['insideCanvas'], json.dumps(r['l64f1']))
add('l64f3 9.00h label clear of guide line', r['l64f3']['crossX360'] is False, json.dumps(r['l64f3']))
add('l65f1 700K label clear of trend line', r['l65f1']['aCross'] is False, json.dumps(r['l65f1']['a']))
add('l65f1 500K label clear of trend line', r['l65f1']['bCross'] is False, json.dumps(r['l65f1']['b']))
add('l65f3 three labels pairwise disjoint (light)', not (r['l65f3']['ov12'] or r['l65f3']['ov23'] or r['l65f3']['ov13']), json.dumps({k: v for k, v in r['l65f3'].items() if k.startswith('ov')}))
add('l65f3 three labels pairwise disjoint (dark)', not (d['l65f3']['ov12'] or d['l65f3']['ov23'] or d['l65f3']['ov13']), 'dark check')
add('l67f1 right-edge labels inside frame clear of guides', r['l67f1']['rClear'], json.dumps({'r1': r['l67f1']['r1'], 'r2': r['l67f1']['r2']}))
add('l67f1 caption clear of frame bottom + inside canvas', r['l67f1']['capStraddle'] is False and r['l67f1']['capInside'], json.dumps({'capStraddle': r['l67f1']['capStraddle'], 'capInside': r['l67f1']['capInside']}))
add('l67f3 gas B label clear of arrow', r['l67f3']['gbCross'] is False, json.dumps(r['l67f3']['gb']))
add('amendment-16 tiny-text sweep (both modes)', not r['tinyText'] and not d['tinyText'], json.dumps(r['tinyText'] + d['tinyText']))

fails = 0
for name, ok, note in verdicts:
    print(f"[{'PASS' if ok else 'FAIL'}] {name}" + (f"  -- {note}" if not ok else ''))
    if not ok:
        fails += 1
print(f"RE-AUDIT: {len(verdicts) - fails} PASS / {fails} FAIL")
