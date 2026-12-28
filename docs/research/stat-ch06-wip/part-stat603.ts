import type { Lesson } from '/home/z/my-project/src/data/library/types'

/* ==================================================================
 * seat C — lesson 6.3 'Proportions and Sample Size'
 * Statistics ch.6 'Estimation and Confidence'
 * (EXAM-GAP LANE RUN 56 — ORCHESTRATOR DIRECT-WRITE: the swarm wave
 * and both solo relaunches died empty, no staged remains; the run-42
 * standing empty-death ladder, the eng-RUN-31/cs-RUN-69 precedent,
 * applies. Written on the banked spec by the orchestrator.)
 *
 * Every arithmetic fact below is pinned in
 * docs/research/stat-ch06-wip/pin_check_stat6.py (131/131 GREEN, run
 * BEFORE any prose and re-verified live this session): the seedling
 * register (240 of 400 germinate — p-hat 0.6, SE 0.0245, 95% margin
 * 0.0480, CI [0.5520, 0.6480]), the rare-event register (1 of 40 —
 * p-hat 0.025, Wald SE 0.0247, margin 0.0484, Wald CI [-0.0234,
 * 0.0734] with its NEGATIVE lower end named honestly), the Wilson
 * score register (center 0.0666, half-width 0.0622, CI [0.0044,
 * 0.1288] — all positive), the plus-four register (p-tilde 3/44 =
 * 0.0682, SE 0.0380, CI [-0.0063, 0.1427]), the sample-size ladder
 * (worst case p = 0.5, z = 1.96, ROUND UP: 385 at m 0.05, 1068 at
 * m 0.03, 1537 at m 0.025, 9604 at m 0.01 — the quadruple law
 * 385 -> 1537 priced), the prior-p saving (raw 1024.4267 -> 1025,
 * 43 studies fewer than the worst case), the mean version (sigma 5:
 * raw 96.04 -> 97 at m 1; raw 384.16 -> 385 at m 0.5) and the polling
 * register (n = 1068 is the 'plus or minus 3 points' industry
 * standard at 95%). Quiz key C: [3, 0, 0, 4, 1].
 * Ground: OpenStax Introductory Statistics 2e ch.8 (the proportion
 * interval section) — cited as ground, reproduced nowhere; IIT JAM
 * MS 2026 Section 9 prices the confidence-coefficient language.
 * STUDY-NEVER-REPRODUCE: every sentence, figure, Illustration,
 * exercise and quiz item below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat C palette + font (the vivid figure palette — warm hues only)   */
/* ------------------------------------------------------------------ */
const cc = {
  structure: '#16a34a',
  ink: '#166534',
  mid: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
}
const fC = 'ui-sans-serif, system-ui, sans-serif'
const rC = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* seat C SVG helpers (plain text only — no TeX, no ^, minus U+2212)   */
/* ------------------------------------------------------------------ */
const statCTxt = (
  x: number, y: number, s: string, size = 12, fill = cc.tealInk,
  anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal', style = '',
): string =>
  `<text stroke="${cc.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rC(x)}" y="${rC(y)}" font-family="${fC}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}"${style ? ` font-style="${style}"` : ''}>${s}</text>`

const statCLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cc.ink, w = 2, dash = '',
): string =>
  `<line x1="${rC(x1)}" y1="${rC(y1)}" x2="${rC(x2)}" y2="${rC(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const statCDot = (x: number, y: number, color = cc.orange, r = 4): string =>
  `<circle cx="${rC(x)}" cy="${rC(y)}" r="${r}" fill="${color}"/>`

const statCRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rad = 4): string =>
  `<rect x="${rC(x)}" y="${rC(y)}" width="${rC(w)}" height="${rC(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="${rad}"/>`

const statCArrow = (x1: number, y1: number, x2: number, y2: number, color = cc.ink, w = 2.2, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 10, by = y2 - uy * 10
  const px = -uy, py = ux
  return statCLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rC(x2)},${rC(y2)} ${rC(bx + px * 4)},${rC(by + py * 4)} ${rC(bx - px * 4)},${rC(by - py * 4)}" fill="${color}"/>`
}

const statCArr2 = (x1: number, y1: number, x2: number, y2: number, color = cc.amber, w = 1.8, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const px = -uy, py = ux
  const head = (hx: number, hy: number, dir: number) => {
    const bx = hx - ux * 9 * dir, by = hy - uy * 9 * dir
    return `<polygon points="${rC(hx)},${rC(hy)} ${rC(bx + px * 4)},${rC(by + py * 4)} ${rC(bx - px * 4)},${rC(by - py * 4)}" fill="${color}"/>`
  }
  return statCLine(x1 + ux * 7, y1 + uy * 7, x2 - ux * 7, y2 - uy * 7, color, w, dash) +
    head(x1, y1, 1) + head(x2, y2, -1)
}

const statCSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figure 1 — the seedling interval on a proportion axis          */
/* ------------------------------------------------------------------ */
const statCFig1 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 400, 240, cc.white, cc.white, 1.2, 0))
  p.push(statCTxt(200, 18, 'THE SEEDLING INTERVAL: 240 OF 400 GERMINATE', 12, cc.tealInk, 'middle', '700'))
  // axis maps p in [0.45, 0.75] to x in [40, 376]
  const X = (v: number): number => 40 + (v - 0.45) * 1120
  p.push(statCArrow(40, 160, 376, 160, cc.ink, 2))
  for (const t of [0.5, 0.6, 0.7]) {
    p.push(statCLine(X(t), 156, X(t), 164, cc.ink, 1.6))
    p.push(statCTxt(X(t), 178, `${t.toFixed(1)}`, 11, cc.ink, 'middle'))
  }
  p.push(statCTxt(376, 178, 'p', 12, cc.ink, 'middle', '700'))
  // the 95% interval bar [0.5520, 0.6480]
  p.push(statCRect(X(0.552), 106, X(0.648) - X(0.552), 20, cc.panel2, cc.structure, 1.8, 4))
  p.push(statCTxt(X(0.552) - 6, 120, '0.5520', 11, cc.ink, 'end', '700'))
  p.push(statCTxt(X(0.648) + 6, 120, '0.6480', 11, cc.ink, 'start', '700'))
  // the p-hat dot
  p.push(statCLine(X(0.6), 96, X(0.6), 140, cc.amber, 1.8, '4 3'))
  p.push(statCDot(X(0.6), 116, cc.orange, 5))
  p.push(statCTxt(X(0.6), 92, 'p-hat = 0.6', 11.5, cc.amber, 'middle', '700'))
  // the width double arrow
  p.push(statCArr2(X(0.552), 146, X(0.648), 146, cc.structure, 1.6))
  p.push(statCTxt(X(0.6), 200, '95% interval [0.5520, 0.6480] — width 0.0960', 11, cc.teal, 'middle'))
  p.push(statCTxt(X(0.6), 214, 'margin 0.0480 each side of p-hat', 11, cc.teal, 'middle'))
  p.push(statCTxt(372, 60, 'true p', 11, cc.amber, 'end', '700'))
  p.push(statCTxt(372, 74, 'lives here?', 11, cc.amber, 'end', 'normal', 'italic'))
  p.push(statCTxt(200, 230, 'the interval is OUR net; the true share p is the fish we cannot see', 11, cc.mid, 'middle', 'normal', 'italic'))
  return statCSvg(400, 240, 'A proportion axis from 0.45 to 0.75 with the p-hat dot at 0.6 and the 95 percent confidence bar spanning 0.5520 to 0.6480, width 0.0960, the unknown true share marked with a question at the axis end', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 2 — the Wald failure picture (1 of 40)                  */
/* ------------------------------------------------------------------ */
const statCFig2 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 400, 240, cc.white, cc.white, 1.2, 0))
  p.push(statCTxt(200, 18, 'ONE GERMINATED OF 40: WALD BREAKS THE BOUNDARY', 12, cc.tealInk, 'middle', '700'))
  // axis maps p in [-0.05, 0.15] to x in [40, 376]
  const X = (v: number): number => 40 + (v + 0.05) * 1680
  // the impossible zone p < 0
  p.push(`<rect x="40" y="58" width="${rC(X(0) - 40)}" height="140" fill="${cc.red}" fill-opacity="0.12"/>`)
  p.push(statCLine(X(0), 58, X(0), 198, cc.red, 1.8, '5 4'))
  p.push(statCTxt(X(0) + 4, 208, '0', 11.5, cc.red, 'middle', '700'))
  p.push(statCTxt(70, 208, 'impossible zone', 11, cc.red, 'middle', '700'))
  // the Wald bar [-0.0234, 0.0734] — sticks LEFT of zero
  p.push(statCRect(X(-0.0234), 84, X(0.0734) - X(-0.0234), 20, cc.white, cc.red, 1.8, 4))
  p.push(statCTxt(X(-0.0234) - 4, 98, '−0.0234', 11, cc.red, 'end', '700'))
  p.push(statCTxt(X(0.0734) + 6, 98, 'Wald [−0.0234, 0.0734]', 11, cc.red, 'start', '700'))
  // the Wilson bar [0.0044, 0.1288] — fully in bounds
  p.push(statCRect(X(0.0044), 138, X(0.1288) - X(0.0044), 20, cc.panel2, cc.structure, 1.8, 4))
  p.push(statCTxt(178, 132, 'Wilson [0.0044, 0.1288]', 11, cc.ink, 'start', '700'))
  // the p-hat dot at 0.025
  p.push(statCLine(X(0.025), 74, X(0.025), 172, cc.amber, 1.8, '4 3'))
  p.push(statCDot(X(0.025), 121, cc.orange, 5))
  p.push(statCTxt(X(0.025), 66, 'p-hat = 0.025', 11.5, cc.amber, 'middle', '700'))
  p.push(statCArrow(40, 178, 376, 178, cc.ink, 2))
  p.push(statCTxt(200, 226, 'the Wald bar walks past zero; the Wilson bar stays inside the world', 11, cc.mid, 'middle', 'normal', 'italic'))
  return statCSvg(400, 240, 'A proportion axis from minus 0.05 to 0.15 showing the Wald interval bar crossing into the shaded impossible zone left of zero at minus 0.0234 while the Wilson interval bar from 0.0044 to 0.1288 stays fully inside the legal range, both centered near the p-hat dot at 0.025', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 3 — the sample-size ladder (sqrt scale)                 */
/* ------------------------------------------------------------------ */
const statCFig3 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 400, 240, cc.white, cc.white, 1.2, 0))
  p.push(statCTxt(200, 18, 'THE SAMPLE-SIZE LADDER: PRECISION COSTS DATA', 12, cc.tealInk, 'middle', '700'))
  // sqrt-scaled bars: n 385, 1537, 9604 at m 0.05, 0.025, 0.01
  const rungs = [
    { m: '0.05', n: '385', v: 385, x: 120 },
    { m: '0.025', n: '1537', v: 1537, x: 200 },
    { m: '0.01', n: '9604', v: 9604, x: 280 },
  ]
  for (const rg of rungs) {
    const h = 14 + Math.sqrt(rg.v) * 1.4
    p.push(statCRect(rg.x - 26, 196 - h, 52, h, cc.panel2, cc.structure, 1.8, 3))
    p.push(statCTxt(rg.x, 196 - h - 8, rg.n, 11.5, cc.ink, 'middle', '700'))
    p.push(statCTxt(rg.x, 212, `m = ${rg.m}`, 11, cc.amber, 'middle', '700'))
  }
  p.push(statCLine(60, 196, 340, 196, cc.ink, 2))
  p.push(statCTxt(200, 232, 'bar height drawn on a square-root scale — the ladder really is a cliff', 11, cc.mid, 'middle', 'normal', 'italic'))
  p.push(statCTxt(340, 88, 'n = studies', 11, cc.teal, 'end', '700'))
  p.push(statCTxt(340, 104, 'you must run', 11, cc.teal, 'end', 'normal'))
  return statCSvg(400, 240, 'Three rising bars on a square-root scale showing the worst-case sample size 385 at margin 0.05, 1537 at margin 0.025 and 9604 at margin 0.01, the cost of precision drawn as a ladder', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 4 — worst case vs prior guess                           */
/* ------------------------------------------------------------------ */
const statCFig4 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 400, 240, cc.white, cc.white, 1.2, 0))
  p.push(statCTxt(200, 18, 'KNOWING A LITTLE SAVES 43 STUDIES', 12, cc.tealInk, 'middle', '700'))
  // two bars: worst case 1068 vs prior p-hat 0.6 -> 1025 (m = 0.03)
  const H = (n: number): number => (n / 1068) * 130
  p.push(statCRect(110, 196 - H(1068), 70, H(1068), cc.panel, cc.orange, 1.8, 3))
  p.push(statCTxt(145, 196 - H(1068) - 8, '1068', 11.5, cc.orange, 'middle', '700'))
  p.push(statCTxt(145, 212, 'worst case', 11, cc.ink, 'middle', '700'))
  p.push(statCTxt(145, 226, '(no guess)', 11, cc.mid, 'middle'))
  p.push(statCRect(230, 196 - H(1025), 70, H(1025), cc.panel2, cc.structure, 1.8, 3))
  p.push(statCTxt(265, 196 - H(1025) - 8, '1025', 11.5, cc.ink, 'middle', '700'))
  p.push(statCTxt(265, 212, 'prior guess', 11, cc.ink, 'middle', '700'))
  p.push(statCTxt(265, 226, 'p-hat 0.6', 11, cc.mid, 'middle'))
  // the saving bracket
  const yTop = Math.min(196 - H(1068), 196 - H(1025)) - 18
  p.push(statCArr2(180, yTop, 230, yTop, cc.amber, 1.8))
  p.push(statCTxt(205, yTop - 6, '43 fewer', 11.5, cc.amber, 'middle', '700'))
  return statCSvg(400, 240, 'Two bars comparing the worst-case sample size 1068 against 1025 when a prior guess of 0.6 is available at margin 0.03, with a bracket marking 43 fewer studies', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 1 — the SE computation, annotated                   */
/* ------------------------------------------------------------------ */
const statCSol1 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 400, 170, cc.white, cc.white, 1.2, 0))
  p.push(statCTxt(200, 20, 'SE = √( p-hat × (1 − p-hat) ÷ n )', 13, cc.ink, 'middle', '700'))
  p.push(statCArr2(196, 30, 120, 58, cc.amber, 1.5))
  p.push(statCTxt(120, 70, 'p-hat = 0.6', 11.5, cc.amber, 'middle', '700'))
  p.push(statCArr2(210, 30, 250, 58, cc.amber, 1.5))
  p.push(statCTxt(250, 70, '1 − 0.6 = 0.4', 11.5, cc.amber, 'middle', '700'))
  p.push(statCArr2(230, 30, 330, 58, cc.amber, 1.5))
  p.push(statCTxt(330, 70, 'n = 400', 11.5, cc.amber, 'middle', '700'))
  p.push(statCRect(70, 92, 260, 30, cc.panel2, cc.structure, 1.6, 4))
  p.push(statCTxt(200, 112, '√(0.6 × 0.4 ÷ 400) = √0.0006 = 0.0245', 12, cc.ink, 'middle', '700'))
  p.push(statCTxt(200, 148, 'the wobble of a 400-seed share is about 2.45 share-points', 11, cc.teal, 'middle'))
  return statCSvg(400, 170, 'The standard error computation for the seedling register annotated: the square root of 0.6 times 0.4 divided by 400 equals the square root of 0.0006 which is 0.0245', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 2 — the raw-to-ceiling round-up ladder              */
/* ------------------------------------------------------------------ */
const statCSol2 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 400, 190, cc.white, cc.white, 1.2, 0))
  p.push(statCTxt(200, 20, 'THE ROUND-UP LAW: NEVER TRUNCATE A SAMPLE SIZE', 12, cc.tealInk, 'middle', '700'))
  const rows = [
    { raw: 'raw 384.16', ceil: 'ceiling 385', y: 48 },
    { raw: 'raw 1067.1111', ceil: 'ceiling 1068', y: 92 },
    { raw: 'raw 1536.64', ceil: 'ceiling 1537', y: 136 },
  ]
  for (const row of rows) {
    p.push(statCRect(40, row.y - 14, 170, 28, cc.panel2, cc.structure, 1.6, 4))
    p.push(statCTxt(125, row.y + 5, row.raw, 11.5, cc.ink, 'middle'))
    p.push(statCArrow(216, row.y, 248, row.y, cc.amber, 1.8))
    p.push(statCRect(254, row.y - 14, 110, 28, cc.panel, cc.orange, 1.6, 4))
    p.push(statCTxt(309, row.y + 5, row.ceil, 11.5, cc.orange, 'middle', '700'))
  }
  p.push(statCTxt(200, 178, '0.84 of a study is not a study — round UP or your margin silently grows', 11, cc.teal, 'middle'))
  return statCSvg(400, 190, 'Three rows showing raw sample sizes 384.16, 1067.1111 and 1536.64 each rounded up to the ceilings 385, 1068 and 1537, the round-up law drawn', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 3 — the quadruple law priced                        */
/* ------------------------------------------------------------------ */
const statCSol3 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 400, 170, cc.white, cc.white, 1.2, 0))
  p.push(statCTxt(200, 20, 'HALVING THE MARGIN QUADRUPLES THE STUDY', 12, cc.tealInk, 'middle', '700'))
  // bars proportional to 385 and 1537
  const H = (n: number): number => (n / 1537) * 100
  p.push(statCRect(80, 140 - H(385), 80, H(385), cc.panel2, cc.structure, 1.8, 3))
  p.push(statCTxt(120, 140 - H(385) - 8, '385', 11.5, cc.ink, 'middle', '700'))
  p.push(statCTxt(120, 156, 'm = 0.05', 11, cc.amber, 'middle', '700'))
  p.push(statCRect(240, 140 - H(1537), 80, H(1537), cc.panel, cc.orange, 1.8, 3))
  p.push(statCTxt(280, 140 - H(1537) - 8, '1537', 11.5, cc.orange, 'middle', '700'))
  p.push(statCTxt(280, 156, 'm = 0.025', 11, cc.amber, 'middle', '700'))
  p.push(statCArr2(170, 90, 230, 90, cc.amber, 1.8))
  p.push(statCTxt(200, 80, '× 4', 13, cc.amber, 'middle', '700'))
  p.push(statCTxt(200, 168, 'margin halved 0.05 to 0.025: 385 seeds become 1537 seeds', 11, cc.teal, 'middle'))
  return statCSvg(400, 170, 'Two proportional bars showing 385 studies at margin 0.05 quadrupling to 1537 studies when the margin halves to 0.025, the quadruple law priced', p.join(''))
}

export const lessonStatC: Lesson = {
  id: 'stat-proportions-and-sample-size',
  number: '6.3',
  title: 'Proportions and Sample Size',
  prerequisites: ['stat-confidence-intervals-for-means', 'stat-the-sample-mean-as-a-random-variable'],
  concepts: [
    'sample proportion',
    'Wald interval',
    'Wilson score interval',
    'plus-four',
    'margin of error',
    'sample size',
    'worst case',
    'round-up law',
  ],
  objectives: [
    'Compute a sample proportion p-hat and its standard error, and wrap both into a 95% interval you can read aloud.',
    'Name exactly why the Wald interval breaks for a rare share — and check the break on the 1-of-40 register.',
    'Apply the two repairs, Wilson and plus-four, and pick the right one for a dashboard or a quick tally.',
    'Design a study backwards: from a chosen margin m to the sample size n, with the worst case and the round-up law.',
    'Price the tradeoff honestly — halving the margin costs four times the study, and knowing a little p saves studies.',
  ],
  sources: ['openstax-intro-stats-ci', 'jam-ms-2026-syllabus'],
  blocks: [
    /* ============================ section 1 ========================= */
    { kind: 'heading', text: 'Estimating a Share' },
    { kind: 'para', text: 'Suppose a jar holds hundreds of cookies. Some have raisins. You cannot check every cookie. So you pull out a handful and count. Say 12 of your 20 cookies have raisins. Your guess for the whole jar is 12 out of 20 — a share. A share of "yes" answers is called a **sample proportion**. It is one number that stands for a whole jar you never fully saw.' },
    { kind: 'para', text: 'This lesson asks the same question lesson 6.2 asked about means. One guess wobbles. So we wrap it in an honest range. The tool is the same — estimate plus margin — but the engine underneath changes, because a share is not a mean. A share comes from counting. Its wobble follows the binomial law you met in Probability Theory, and that law gives the spread a new formula. Let us walk the new formula on a real census.' },
    { kind: 'para', text: 'A nursery plants 400 seeds. Later, 240 sprout. The sample share is $\\hat{p} = 240/400 = 0.6$. Six of every ten seeds made it. How much can this 0.6 wobble? The **standard error** of a share is $\\sqrt{\\hat{p}(1-\\hat{p})/n}$. Feed in our numbers: $\\sqrt{0.6 \\times 0.4 / 400} = \\sqrt{0.0006} = 0.0245$. Tiny sentence, big meaning: a 400-seed share wobbles about 0.0245 from study to study.' },
    { kind: 'para', text: 'Now build the interval exactly as lesson 6.2 taught. Take 1.96 standard errors. $1.96 \\times 0.0245 = 0.0480$. That is the **margin of error** — the honesty margin. Add and subtract it around 0.6. The 95% interval is $[0.5520,\\ 0.6480]$. In plain words: our best guess is 60%, and the honest range runs from about 55% to 65%. The table below shows every number in one line.' },
    { kind: 'table', caption: 'The seedling register, walked number by number: 240 of 400 seeds sprouted, so p-hat = 0.6, the standard error is 0.0245, the 95% margin is 0.0480, and the interval is [0.5520, 0.6480].', head: ['Piece', 'Value', 'Where it comes from'], rows: [
      ['sample size n', '400', 'the seeds planted and checked'],
      ['successes x', '240', 'the seeds that sprouted'],
      ['p-hat', '0.6', '240 ÷ 400'],
      ['standard error', '0.0245', '√(0.6 × 0.4 ÷ 400) = √0.0006'],
      ['z∗ at 95%', '1.96', 'the dial setting from lesson 6.2'],
      ['margin of error', '0.0480', '1.96 × 0.0245'],
      ['95% interval', '[0.5520, 0.6480]', '0.6 ± 0.0480'],
    ] },
    { kind: 'figure', caption: 'The seedling interval on a proportion axis: the p-hat dot sits at 0.6, the 95% bar spans 0.5520 to 0.6480 (width 0.0960), and the true share p stays out of sight past the right edge — the fish our net may or may not hold.', svg: statCFig1() },
    { kind: 'callout', tone: 'definition', title: 'Sample proportion, formally', text: 'A statistic is said to be the **sample proportion** when it equals the number of "successes" x in the sample divided by the sample size, $\\hat{p} = x/n$. For a binomial count with true share p, its mean is E[p-hat] = p and its variance is p(1−p)/n for independent draws, so its standard error is $\\sqrt{p(1-p)/n}$ — estimated by swapping the true p for the observed p-hat. In five-year-old words: count the yes-cookies, divide by all the cookies you drew, and the wobble of that share is biggest near half-and-half and smallest near all-yes or all-no.' },
    { kind: 'example', title: 'Wrap the seedling share in a 95% interval', steps: [
      'Sol. The count is 240 successes in 400 seeds, so the sample proportion is 240/400 = 0.6.',
      'Now, the standard error: √(0.6 × 0.4 ÷ 400) = √(0.24 ÷ 400) = √0.0006 = 0.0245.',
      'So, the 95% margin is 1.96 × 0.0245 = 0.0480 — the honesty margin either side.',
      'Check, the interval: 0.6 − 0.0480 = 0.5520 and 0.6 + 0.0480 = 0.6480, both inside 0-to-1.',
      'Hence the nursery reports: "about 60% sprout, honest range 55.2% to 64.8%."',
    ], answer: 'p-hat = 0.6, SE = 0.0245, 95% interval [0.5520, 0.6480]' },
    { kind: 'para', text: 'One more thing before the trouble. Why does the spread shrink as 1/√n, the same square-root law as means? Because 400 independent seeds act like 400 small votes. The variance of a share is p(1−p)/n — one p(1−p) per seed, divided by n seeds. Double the seeds and the wobble falls by √2, not by 2. The ladder you learned on means in chapter 5 repeats here, rung for rung. What does NOT repeat is where the formula can snap — and that is next.' },
    { kind: 'para', text: 'Look inside the spread term p(1−p) for a moment. Each seed is a tiny coin: it sprouts with chance p. Its yes-or-no outcome wobbles by p(1−p) — biggest at half-and-half (0.25) and shrinking to zero at the ends. So a share near 0.5 has the most room to disagree between studies, and a share near 0 or 1 has almost none. Almost — but the room it has is ALL of its size, and that is where the danger hides. The derivation below builds the whole formula from one seed upward, no magic in any line.' },
    { kind: 'derivation', title: 'The share\u2019s standard error, from one seed up', statement: 'Design law: the SE of a share is the binomial engine carried over the sample size \u2014 four one-line laws, no magic.', steps: [
      { label: 'One seed is a coin', explanation: 'A single seed sprouts with chance p, so its yes-or-no outcome carries the Bernoulli variance p(1\u2212p).', formula: 'Var(\\text{one seed}) = p(1-p)' },
      { label: 'n seeds are independent votes', explanation: 'Variances of independent draws add; n seeds carry n copies of the same small variance.', formula: 'Var(x) = n\\,p(1-p)' },
      { label: 'The share divides by n', explanation: 'p-hat = x/n scales a sum by 1/n, and a scaled variable\u2019s variance scales by the square of the factor.', formula: '\\hat{p} = x/n \\Rightarrow Var(\\hat{p}) = p(1-p)/n' },
      { label: 'Take the square root', explanation: 'The standard error is the root of the variance \u2014 back into share units, estimated with p-hat in place of p.', formula: 'SE(\\hat{p}) = \\sqrt{p(1-p)/n}' },
    ], result: '$SE = \\sqrt{p(1-p)/n}$ \u2014 estimated by swapping the true p for the observed p-hat' },

    /* ============================ section 2 ========================= */
    { kind: 'heading', text: 'When the Share Is Rare, Wald Breaks' },
    { kind: 'para', text: 'Now a sadder nursery. The gardener plants 40 seeds of a rare orchid. One sprouts. The sample share is 1/40 = 0.025. One seed in forty. The arithmetic of the last section runs the same way, so let us run it and watch.' },
    { kind: 'para', text: 'The standard error: $\\sqrt{0.025 \\times 0.975 / 40} = \\sqrt{0.000609375} = 0.0247$. Notice something odd already — this tiny share wobbles MORE than the big 0.6 share did (0.0247 versus 0.0245), because p(1−p) is largest near 0.5 and rare counts have huge relative wobble. The 95% margin: $1.96 \\times 0.0247 = 0.0484$. Now add and subtract around 0.025. Up: $0.025 + 0.0484 = 0.0734$, fine. Down: $0.025 - 0.0484 = -0.0234$.' },
    { kind: 'para', text: 'Stop there. The interval is $[-0.0234,\\ 0.0734]$. Read the lower end aloud: "the true share of sprouting seeds is minus 2.34 percent." That sentence is nonsense. You cannot sprout fewer than no seeds. A share lives between 0 and 1 — always, in every world. The formula just walked off the edge of the map.' },
    { kind: 'figure', caption: 'The Wald failure picture for 1 seedling in 40: the Wald bar [−0.0234, 0.0734] walks past zero into the shaded impossible zone, while the Wilson bar [0.0044, 0.1288] — one of the two repairs of the next section — stays fully inside the legal 0-to-1 world.', svg: statCFig2() },
    { kind: 'callout', tone: 'warn', title: 'The Wald interval can leave the world', text: 'The estimate ± z∗ × SE recipe (the **Wald interval**, named for Abraham Wald) is honest arithmetic with an honest weakness: it trusts a bell-shaped approximation that runs from minus infinity to plus infinity, while a share is boxed inside 0 and 1. Near the box edge — p-hat near 0 or 1, or small n — the bell sticks out past the wall and prints impossible numbers like a negative share. In five-year-old words: the ruler works in the middle of the paper, but near the edge of the paper it keeps measuring right off the page.' },
    { kind: 'para', text: 'Why does the bell stick out? The Wald interval is really the normal engine of chapter 5 borrowed for counts. A bell has tails forever. A share has hard walls at 0 and 1. When p-hat sits far from both walls — say 0.6 with 400 seeds — the wall is many standard errors away and the tails never reach it. When p-hat = 0.025 with 40 seeds, the lower wall sits less than two standard errors below the guess, the tail walks straight through it, and the nonsense prints. Two fixes exist. One bends the arithmetic to respect the walls. The other pads the count first. Both are next.' },
    { kind: 'para', text: 'Measure the closeness with relative wobble and it stings more. The rare share’s standard error is 0.0247 against a share of 0.025 — the wobble is 0.9874 of the thing itself, almost 100%. The seedling share wobbles 0.0408 of its 0.6, barely 4%. A rare count’s study-to-study dance is enormous RELATIVE to its size even when the absolute SE looks small. That is why rare rates are the classic place intervals break \u2014 the wall is close in absolute units exactly because the share is small.' },
    { kind: 'example', title: 'Show the 1-of-40 Wald break on the register', steps: [
      'Sol. One sprout in 40 seeds gives p-hat = 1/40 = 0.025.',
      'Now, the Wald standard error: √(0.025 × 0.975 ÷ 40) = √0.000609375 = 0.0247.',
      'So, the 95% margin is 1.96 × 0.0247 = 0.0484.',
      'Check, the two ends: upper 0.025 + 0.0484 = 0.0734 (legal); lower 0.025 − 0.0484 = −0.0234 (impossible).',
      'Hence the Wald interval [−0.0234, 0.0734] is unquotable — its lower end names a share that cannot exist.',
    ], answer: 'Wald 95% interval [−0.0234, 0.0734] — the lower end is negative, so the recipe has broken' },

    /* ============================ section 3 ========================= */
    { kind: 'heading', text: 'Two Repairs' },
    { kind: 'para', text: 'A broken interval needs a repair, and there are two good ones. The first is the grown-up fix: change the formula so the walls are built into the arithmetic. The second is the quick fix: pad the count with two imaginary successes and two imaginary failures before you start. Both keep the bar inside the 0-to-1 world. They differ in cost and in craft.' },
    { kind: 'para', text: 'The grown-up fix is the **Wilson score interval**. It re-centers the interval on a pulled-toward-half value and carries the boundary pressure inside the half-width. For our 1-of-40 register at 95%, it lands on center 0.0666 with half-width 0.0622 — the interval $[0.0044,\\ 0.1288]$. Look at that lower end: 0.0044, positive, legal. The Wilson bar in the figure above stayed inside the world with no manual patching. The walls are respected by construction, not by luck.' },
    { kind: 'callout', tone: 'definition', title: 'Wilson score interval, formally', text: 'An interval is said to be the **Wilson score interval** at confidence z∗ when its center is $(\\hat{p} + z^{\\ast 2}/2n)/(1 + z^{\\ast 2}/n)$ and its half-width is $z^{\\ast} \\sqrt{\\hat{p}(1-\\hat{p})/n + z^{\\ast 2}/4n^2}/(1 + z^{\\ast 2}/n)$. Unlike the Wald recipe it never quotes an endpoint outside 0-to-1 — the denominator grows exactly where the boundary crowds in. In five-year-old words: the Wilson bar is drawn with rubber ends that squash against the walls instead of poking through them.' },
    { kind: 'para', text: 'The quick fix is **plus-four**. Before computing anything, pretend you saw 2 extra successes and 2 extra failures. The count grows from 1 to 3 successes and from 40 to 44 trials, so the padded share is $\\tilde{p} = 3/44 = 0.0682$ — pulled up and away from the wall. Its standard error is $\\sqrt{0.0682 \\times 0.9318 / 44} = 0.0380$, the 95% margin is $1.96 \\times 0.0380 = 0.0745$, and the interval is $[-0.0063,\\ 0.1427]$. The lower end still dips a whisker below zero here (−0.0063) — plus-four shrinks the nonsense but, on this extreme register, does not fully erase it. That honesty matters: plus-four is the fast, friendly repair for middling counts, while Wilson is the one that guarantees the walls.' },
    { kind: 'callout', tone: 'definition', title: 'Plus-four, formally', text: 'An interval is said to be a **plus-four** (or Agresti–Coull style with two added successes and two added failures) when the count x is replaced by x + 2 and the sample size n by n + 4, and the Wald recipe then runs on the padded share. The two phantom successes and two phantom failures act like a tiny prior tug toward the middle. In five-year-old words: before counting, sneak two yes-cookies and two no-cookies into your handful so a nearly-empty handful cannot report something silly.' },
    { kind: 'table', caption: 'The three 95% intervals for the 1-of-40 register, side by side: Wald breaks the wall, Wilson respects it by construction, plus-four shrinks the break to a whisker.', head: ['Recipe', 'Center', '95% interval', 'Inside 0-to-1?'], rows: [
      ['Wald (plain ± z∗ SE)', '0.025', '[−0.0234, 0.0734]', 'NO — lower end negative'],
      ['Wilson score', '0.0666', '[0.0044, 0.1288]', 'yes — by construction'],
      ['plus-four (p-tilde 0.0682)', '0.0682', '[−0.0063, 0.1427]', 'almost — dips −0.0063 here'],
    ] },
    { kind: 'para', text: 'So which repair do you reach for? A dashboard that others read — a hospital infection rate, a conversion rate, a germination report — should never print an impossible number. Run Wilson there; the guarantee is worth one extra line of arithmetic. A quick hand tally, or a classroom check where the count is middling and n is comfortable, can use plus-four and stay sane. The plain Wald recipe stays correct only in its home territory: p-hat near the middle, n large, both walls many standard errors away. Lesson 6.4 will add the reading discipline that keeps any of these honest.' },
    { kind: 'example', title: 'Check plus-four on the MIDDLING register (240 of 400)', steps: [
      'Sol. Pad first: successes 240 + 2 = 242, trials 400 + 4 = 404, so p-tilde = 242/404 = 0.5990.',
      'Now, SE = \u221a(0.5990 \u00d7 0.4010 \u00f7 404) = \u221a0.000594552 = 0.0244 and the margin is 1.96 \u00d7 0.0244 = 0.0478.',
      'So, the interval is 0.5990 \u00b1 0.0478 = [0.5512, 0.6468] \u2014 the plain Wald answer [0.5520, 0.6480], barely moved.',
      'Hence plus-four is harmless when the share sits mid-range (the two phantom seeds drown in 404) and rescues nothing here \u2014 its power lives near the walls.',
    ], answer: 'plus-four on 240/400: p-tilde 0.5990, interval [0.5512, 0.6468] \u2014 near-identical to Wald, as promised' },
    { kind: 'example', title: 'Compute the Wilson interval for 1 of 40 and compare', steps: [
      'Sol. Register: p-hat = 0.025, n = 40, z∗ = 1.96, so z∗² = 3.8416.',
      'Now, the Wilson center: (0.025 + 3.8416/80) ÷ (1 + 3.8416/40) = (0.025 + 0.04802) ÷ 1.09604 = 0.0666.',
      'So, the half-width: 1.96 × √(0.025 × 0.975/40 + 3.8416/6400) ÷ 1.09604 = 1.96 × 0.034779 ÷ 1.09604 = 0.0622.',
      'Check, the ends: 0.0666 − 0.0622 = 0.0044 and 0.0666 + 0.0622 = 0.1288 — both positive, both legal.',
      'Hence Wilson reports [0.0044, 0.1288] where Wald printed [−0.0234, 0.0734]: same register, same confidence, no impossible numbers.',
    ], answer: 'Wilson 95% interval [0.0044, 0.1288] — the boundary-respecting repair' },

    /* ============================ section 4 ========================= */
    { kind: 'heading', text: 'Designing the Study: the Sample-Size Ladder' },
    { kind: 'para', text: 'Everything so far reacted to data you already had. Now flip the timeline. You have NOT planted the seeds yet. You get to choose n first. The question becomes a design question: how many seeds must I plant so my interval is exactly as honest as I promised? The knob you turn is the **margin of error** m — the half-width you are willing to live with.' },
    { kind: 'para', text: 'The design equation falls straight out of the margin recipe. You want $z^{\\ast} \\sqrt{p(1-p)/n} \\le m$. Solve for n and the square root unwinds: $n = z^{\\ast 2} p(1-p)/m^2$. Two inputs sit inside it: the confidence dial z∗ and the true share p. The first you choose. The second you do NOT know — designing a study about p is the whole point. So statistics uses the safest legal value: p = 0.5, where p(1−p) is largest. That is the **worst case** — the share that wobbles most, so the sample size that never under-promises.' },
    { kind: 'derivation', title: 'From the margin promise to the sample size', statement: 'Design law: choose n so a 95% interval never promises a margin tighter than m.', steps: [
      { label: 'Start from the promise', explanation: 'The margin of a share interval is z∗ times the standard error; you require it to stay under m.', formula: 'z^* \\sqrt{p(1-p)/n} \\le m' },
      { label: 'Isolate the root', explanation: 'Divide both sides by z∗ — the dial setting moves across.', formula: '\\sqrt{p(1-p)/n} \\le m / z^*' },
      { label: 'Square both sides', explanation: 'Squaring unwinds the square root; both sides are positive so the inequality survives.', formula: 'p(1-p)/n \\le m^2 / z^{*2}' },
      { label: 'Solve for n', explanation: 'Flip both sides (larger n means smaller spread) and the design equation appears.', formula: 'n \\ge z^{*2} p(1-p) / m^2' },
    ], result: '$n = z^{\\ast 2} p(1-p)/m^2$ — with the worst case $p = 0.5$, $n = z^{\\ast 2}/(4m^2)$' },
    { kind: 'para', text: 'Now walk the ladder. At 95%, $z^{\\ast 2} = 3.8416$, so the worst case reads $n = 3.8416/(4m^2) = 0.9604/m^2$. Ask for margin 0.05: $0.9604/0.0025 = 384.16$. Ask for 0.03: $0.9604/0.0009 = 1067.1111$. Ask for 0.025: $0.9604/0.000625 = 1536.64$. Ask for 0.01: $0.9604/0.0001 = 9604$. The table and the figure below line the rungs up — and the rungs are a cliff.' },
    { kind: 'table', caption: 'The worst-case sample-size ladder at 95% confidence: n = z²/(4m²) = 0.9604/m², rounded UP to the next whole study every time.', head: ['Margin m', 'Raw n = 0.9604/m²', 'Sample size (ROUND UP)', 'Read it as'], rows: [
      ['0.05 (±5 points)', '384.16', '385', 'the quick poll'],
      ['0.03 (±3 points)', '1067.1111', '1068', 'the industry standard'],
      ['0.025 (±2.5 points)', '1536.64', '1537', 'the careful poll'],
      ['0.01 (±1 point)', '9604.0', '9604', 'the census-grade poll'],
    ] },
    { kind: 'figure', caption: 'The sample-size ladder drawn on a square-root scale: 385 studies at margin 0.05, 1537 at margin 0.025, 9604 at margin 0.01. The bars rise like a cliff because the margin sits in the denominator squared.', svg: statCFig3() },
    { kind: 'para', text: 'The raw values carry one more lesson. 384.16 is not a sample size. You cannot plant 0.16 of a seed or survey 0.16 of a person. And rounding DOWN is quietly dishonest: 384 seeds would deliver a margin slightly WIDER than the 0.05 you promised. So statistics has a **round-up law**: always take the ceiling. Raw 384.16 becomes 385; raw 1067.1111 becomes 1068; raw 1536.64 becomes 1537. The law costs you at most one study and buys you the promise kept.' },
    { kind: 'para', text: 'The worst case is safe but pricey. If you already know SOMETHING about p — last season the share sprouted near 0.6 — you may plug that guess in. The prior-guess design at m = 0.03 gives $n = 3.8416 \\times 0.6 \\times 0.4/0.0009 = 0.921984/0.0009 = 1024.4267$, which rounds up to 1025. Against the worst case 1068, that is 43 studies fewer — real money, real time. The figure below prices the saving. The gamble is real too: if the true p turns out closer to 0.5 than your guess, your margin quietly grows beyond the promise.' },
    { kind: 'formula', name: 'Sample-size design, share', latex: 'n = \\frac{z^{\\ast 2}\\, p(1-p)}{m^2} \\quad\\Rightarrow\\quad n = \\frac{z^{\\ast 2}}{4m^2} \\text{ (worst case)}', note: 'round UP to the next whole study \u2014 the raw value is a floor, not a plan; at 95% the worst case reads 0.9604/m\u00b2.' },
    { kind: 'formula', name: 'Sample-size design, mean', latex: 'n = \\left( \\frac{z^{\\ast} \\sigma}{m} \\right)^2', note: 'the same inversion with sigma in place of p(1\u2212p) \u2014 at sigma = 5, m = 0.5 it lands on 385, echoing the share ladder.' },
    { kind: 'figure', caption: 'Worst case versus prior guess at margin 0.03: plugging in last season\u2019s p-hat 0.6 trims the design from 1068 studies to 1025 — 43 fewer, drawn to scale.', svg: statCFig4() },
    { kind: 'example', title: 'Design a poll at margin 0.03, then with a prior guess', steps: [
      'Sol. Worst case, no guess: n = z∗²/(4m²) = 3.8416/(4 × 0.0009) = 3.8416/0.0036 = 1067.1111.',
      'Now, the round-up law: 1067.1111 is not a poll, so take the ceiling — 1068 respondents.',
      'So, with a prior guess p-hat = 0.6: n = 3.8416 × 0.6 × 0.4 ÷ 0.0009 = 0.921984 ÷ 0.0009 = 1024.4267.',
      'Check, the ceiling again: 1024.4267 rounds up to 1025 — and 1068 − 1025 = 43 studies saved.',
      'Hence design honestly: worst case 1068, prior-informed 1025, and never round either one down.',
    ], answer: 'worst case 1068 (raw 1067.1111); prior-guess 1025 (raw 1024.4267) — 43 studies fewer' },

    /* ============================ section 5 ========================= */
    { kind: 'heading', text: 'The Mean Version and the Polling Standard' },
    { kind: 'para', text: 'Shares are not the only thing we design studies for. Lesson 6.2 measured sugar bags: sigma known, margin wanted. The same inversion works there. You want $z^{\\ast} \\sigma/\\sqrt{n} \\le m$, so $n = (z^{\\ast} \\sigma/m)^2$. With sigma = 5 grams and z∗ = 1.96: asking margin m = 1 gives $n = (9.8)^2 = 96.04$, rounding up to 97 bags. Asking m = 0.5 gives $n = (19.6)^2 = 384.16$, rounding up to 385.' },
    { kind: 'para', text: 'Savor that last number. 385 — the same ceiling the share design gave at m = 0.05. It is not a coincidence; it is the same equation wearing different units. In the share version, the spread term p(1−p) peaked at 0.25 and m played m. In the mean version, sigma plays the spread and m plays m. One design law underneath both: margin in the denominator, squared. Precision is bought in square units of data.' },
    { kind: 'example', title: 'Design the bag study: how many bags for a 1-gram margin?', steps: [
      'Sol. Design law for a mean: n = (z∗ σ ÷ m)², with sigma = 5 g and z∗ = 1.96 at 95%.',
      'Now, margin m = 1: n = (1.96 × 5 ÷ 1)² = 9.8² = 96.04.',
      'So, the round-up law: 96.04 → 97 bags — 96 would quietly over-promise.',
      'Check, margin m = 0.5: n = (1.96 × 5 ÷ 0.5)² = 19.6² = 384.16 → 385 bags.',
      'Hence halving the margin from 1 g to 0.5 g quadrupled the study, 97 → 385 — the same ×4 price as the share ladder.',
    ], answer: 'n = 97 bags at m = 1 g (raw 96.04); n = 385 bags at m = 0.5 g (raw 384.16)' },
    { kind: 'para', text: 'Now you can derive a number you have seen your whole life. News polls say "plus or minus 3 points." Where does that come from? From this ladder, at its second rung: margin m = 0.03 at 95% costs the worst case $n = 1067.1111$, rounded up to 1068 respondents. That is the industry standard — and note the honesty it hides. Poll houses quote ±3 points BEFORE they know p, so they must buy the worst case. If the true share later sits at 0.6 or 0.3, their real margin is tighter than advertised. The promise is built to survive the dark.' },
    { kind: 'callout', tone: 'insight', title: 'The margin is a design choice you pay for', text: 'Nothing forces m = 0.03 on a pollster or m = 1 gram on a bakery. The margin is chosen, then paid for in data — and the price is quadratic: margin 0.05 costs 385, margin 0.025 costs 1537, margin 0.01 costs 9604. Halve the promise, quadruple the study. In five-year-old words: asking "how sure, how sharp" is easy; paying for it is the ladder.' },

    /* ============================ section 6 ========================= */
    { kind: 'heading', text: 'The Craft in One Page' },
    { kind: 'para', text: 'Chapter 6 now holds the whole estimation craft in four moves. Move one: point estimates and their properties — a good guess is unbiased, tight, and consistent (lesson 6.1). Move two: wrap the guess in an honest range — estimate ± z∗ SE, widened by t when sigma is unknown (lesson 6.2). Move three: repair the wrap when the quantity has walls — Wilson by construction, plus-four by padding (this lesson). Move four: design the study backwards from the promise — the margin equation, the worst case, the round-up law (also this lesson). Every exam question about "margin of error" or "how large a sample" is one of these four moves wearing different clothes.' },
    { kind: 'para', text: 'One thread runs through every move. Statistics keeps its promises by naming its limits out loud. The seedling interval says "55.2% to 64.8%" and means the procedure, not one jar. The rare-event report refuses to print minus 2.34 percent. The design table rounds up rather than over-promise. Lesson 6.4 closes the chapter with the sentence-level discipline: what a 95% interval actually claims, and the four ways people misread it. That discipline is where marks are won and lost.' },
    { kind: 'terms', items: [
      { term: 'sample proportion', def: 'The share of successes in a sample, x/n — one number standing for the population\u2019s true share p, with standard error √(p(1−p)/n).' },
      { term: 'Wald interval', def: 'The plain recipe p-hat ± z∗ × SE; honest in the middle of the range, but it can print impossible endpoints (like a negative share) near the 0-to-1 walls.' },
      { term: 'Wilson score interval', def: 'The boundary-respecting repair: a re-centered interval that never quotes an endpoint outside 0-to-1, by construction.' },
      { term: 'plus-four', def: 'The padding repair: add 2 imaginary successes and 2 imaginary failures, then run the plain recipe on the padded share p-tilde.' },
      { term: 'margin of error', def: 'The half-width m of the interval — z∗ times the standard error; the honesty margin you add and subtract around the estimate.' },
      { term: 'sample-size determination', def: 'Designing backwards: choose n so the promised margin holds — n = z²p(1−p)/m² for shares, n = (zσ/m)² for means.' },
      { term: 'worst case', def: 'Designing with p = 0.5, the share with maximal wobble p(1−p) = 0.25 — the sample size that never under-promises when p is unknown.' },
      { term: 'round-up law', def: 'Always take the ceiling of a raw sample size (384.16 → 385); rounding down silently widens the margin beyond the promise.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: where this lesson is priced', text: 'AP Statistics unit 7 owns this craft outright — proportional confidence intervals, the conditions checks, and "find the sample size for a given margin" appear nearly every year. The digital SAT\u2019s data-inference items quote ±m polls and ask what they mean. CUET and A-Level applied statistics price the margin arithmetic and the round-up ceiling. At university depth, IIT JAM MS Section 9 prices the confidence-coefficient language and the interval families this chapter assembles — the JAM 2026 syllabus names "confidence intervals and confidence coefficient" verbatim in its Estimation section. Every one of them grades the two honest habits this lesson drills: check the walls, and round the study up.' },
    { kind: 'exercises', title: 'Exercises 6.3', sets: [
      { level: 'L1', questions: [
        { q: 'In your own words, what is a sample proportion p-hat, and what is its standard error measuring?',
          solution: [
            'Sol. p-hat is the share: the number of yes-outcomes divided by the sample size, x/n — one number standing for the whole population\u2019s share.',
            'Now, the standard error √(p-hat(1 − p-hat)/n) measures the wobble: how far a fresh sample\u2019s share typically lands from this one.',
            'So, it is the recipe from lesson 6.2 wearing counting clothes — estimate plus wobble, ready for an interval.',
          ],
          answer: 'p-hat = x/n, the sample share; its SE √(p-hat(1−p-hat)/n) measures sample-to-sample wobble.' },
        { q: 'A proportion interval can print an endpoint below 0 when p-hat is near 0. Why is that endpoint nonsense, and what does it tell you about the recipe?',
          solution: [
            'Sol. A share cannot be negative — no jar holds fewer than zero raisin-cookies, no seed sprouts fewer than zero times.',
            'Now, the Wald recipe is honest arithmetic on a bell-shaped approximation with endless tails; near the 0-to-1 wall the tail walks past it.',
            'So, the negative endpoint (like −0.0234 in the 1-of-40 register) is the recipe\u2019s weak spot speaking, not the world\u2019s.',
          ],
          answer: 'A negative share cannot exist — it means the Wald recipe has walked past the 0-to-1 wall.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the standard error of the seedling register: 240 germinated of 400 planted.',
          figures: [{ svg: statCSol1(), caption: 'The SE computation annotated: √(0.6 × 0.4 ÷ 400) = √0.0006 = 0.0245, each input arrowed to its value.' }],
          solution: [
            'Sol. p-hat = 240/400 = 0.6.',
            'Now, SE = √(0.6 × 0.4 ÷ 400) = √(0.24 ÷ 400) = √0.0006 = 0.0245.',
            'Hence a 400-seed share wobbles about 0.0245 from study to study.',
          ],
          answer: 'SE = 0.0245 (√0.0006).' },
        { q: 'Build the 95% Wald interval for the seedling register and read it aloud.',
          solution: [
            'Sol. The margin is z∗ × SE = 1.96 × 0.0245 = 0.0480.',
            'Now, the ends: 0.6 − 0.0480 = 0.5520 and 0.6 + 0.0480 = 0.6480.',
            'So, the honest range is 55.2% to 64.8% sprouting, centered on 60%.',
            'Hence the interval [0.5520, 0.6480] — both ends legal, the promise kept.',
          ],
          answer: '95% interval [0.5520, 0.6480] — margin 0.0480 either side of 0.6.' },
        { q: 'For the rare register (1 sprout in 40), compute the Wald interval\u2019s lower end and say exactly why it is unquotable.',
          solution: [
            'Sol. p-hat = 1/40 = 0.025; SE = √(0.025 × 0.975 ÷ 40) = √0.000609375 = 0.0247.',
            'Now, the margin is 1.96 × 0.0247 = 0.0484, so the lower end is 0.025 − 0.0484 = −0.0234.',
            'So, a share of minus 2.34 percent names something that cannot exist — no orchid sprouts fewer than zero seeds.',
            'Hence the Wald interval [−0.0234, 0.0734] is unquotable; the wall was too close for the bell\u2019s tail.',
          ],
          answer: 'lower end −0.0234 — impossible, so the Wald recipe has broken on this register.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Compute the Wilson score interval for 1 of 40 at 95% and name what changed versus Wald.',
          solution: [
            'Sol. With z∗² = 3.8416: Wilson center = (0.025 + 3.8416/80) ÷ (1 + 3.8416/40) = 0.07302 ÷ 1.09604 = 0.0666.',
            'Now, half-width = 1.96 × √(0.000609375 + 0.00060025) ÷ 1.09604 = 1.96 × 0.034779 ÷ 1.09604 = 0.0622.',
            'So, the interval is [0.0666 − 0.0622, 0.0666 + 0.0622] = [0.0044, 0.1288].',
            'Hence what changed: the lower end is now positive — the walls are respected by construction, not by luck.',
          ],
          answer: 'Wilson 95% interval [0.0044, 0.1288] — same register, no impossible endpoint.' },
        { q: 'Compute the plus-four share and interval for the 1-of-40 register, and state honestly where it still dips.',
          solution: [
            'Sol. Pad first: successes 1 + 2 = 3, trials 40 + 4 = 44, so p-tilde = 3/44 = 0.0682.',
            'Now, SE = √(0.0682 × 0.9318 ÷ 44) = 0.0380 and the margin is 1.96 × 0.0380 = 0.0745.',
            'So, the interval is 0.0682 ± 0.0745 = [−0.0063, 0.1427] — the lower end still dips a whisker below zero.',
            'Hence plus-four shrinks the nonsense (−0.0063 versus Wald\u2019s −0.0234) but only Wilson guarantees the walls here.',
          ],
          answer: 'p-tilde = 0.0682, plus-four interval [−0.0063, 0.1427] — nearly repaired, dip −0.0063 remains.' },
        { q: 'Which repair would you trust on a public dashboard reporting a rare rate, and why?',
          solution: [
            'Sol. The dashboard is read by others; it must never print an impossible number.',
            'Now, plus-four merely shrinks the dip (it printed −0.0063 on our register); Wilson never leaves 0-to-1.',
            'So, Wilson is the dashboard repair — its guarantee is worth one extra line of arithmetic.',
            'Hence reach for Wilson whenever others must read the number; keep plus-four for quick hand tallies.',
          ],
          answer: 'Wilson — it respects the 0-to-1 walls by construction, which plus-four does not guarantee.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Design the worst-case study for margin m = 0.03 at 95% confidence: compute the raw n and apply the round-up law.',
          figures: [{ svg: statCSol2(), caption: 'The raw-to-ceiling ladder: 384.16 → 385, 1067.1111 → 1068, 1536.64 → 1537 — never truncate a study.' }],
          solution: [
            'Sol. Worst case: n = z∗²/(4m²) = 3.8416/(4 × 0.0009) = 3.8416/0.0036 = 1067.1111.',
            'Now, the round-up law: 1067.1111 of a study is not a study, and rounding down would widen the margin.',
            'So, take the ceiling — 1068 respondents.',
            'Hence design = 1068 studies, exactly the polling standard this lesson prices below.',
          ],
          answer: 'raw 1067.1111 → ceiling 1068 (round up, never down).' },
        { q: 'How many studies does a margin of m = 0.01 demand in the worst case? Compute and round.',
          solution: [
            'Sol. n = 0.9604/m² = 0.9604/0.0001 = 9604 exactly.',
            'Now, 9604.0 is already whole — the ceiling changes nothing this time.',
            'So, a ±1-point national poll is a census-grade study: 9604 respondents.',
            'Hence the cliff: 385 → 1068 → 1537 → 9604 as the margin tightens.',
          ],
          answer: 'n = 9604 (raw 9604.0 — already whole).' },
        { q: 'Recompute the m = 0.03 design with the prior guess p-hat = 0.6 and price the saving against the worst case.',
          solution: [
            'Sol. n = z∗² × p-hat(1 − p-hat)/m² = 3.8416 × 0.24 ÷ 0.0009 = 0.921984 ÷ 0.0009 = 1024.4267.',
            'Now, the round-up law: 1024.4267 → 1025 studies.',
            'So, the saving is 1068 − 1025 = 43 studies — real time and money at the same promised margin.',
            'Hence knowing a little p buys 43 studies; the gamble is that the true p sits near your guess.',
          ],
          answer: 'prior-guess design 1025 (raw 1024.4267) — 43 studies fewer than the worst case 1068.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Price the quadruple law exactly: how does the worst-case n move when the margin halves from 0.05 to 0.025?',
          figures: [{ svg: statCSol3(), caption: 'The quadruple law priced: 385 at margin 0.05 quadruples to 1537 at margin 0.025 — the ×4 area.' }],
          solution: [
            'Sol. At m = 0.05: n = 0.9604/0.0025 = 384.16 → 385.',
            'Now, at m = 0.025: n = 0.9604/0.000625 = 1536.64 → 1537.',
            'So, 1537 ÷ 385 = 4 (with the ceilings absorbed) — halving the margin quadrupled the study.',
            'Hence precision is bought in square units: m sits in the denominator squared.',
          ],
          answer: '385 → 1537 — the ×4 quadruple law, ceilings included.' },
        { q: 'The mean version: how many sugar bags give a 1-gram margin when sigma = 5 g? Compute raw and ceiling.',
          solution: [
            'Sol. Mean design law: n = (z∗ σ ÷ m)² = (1.96 × 5 ÷ 1)² = 9.8² = 96.04.',
            'Now, the round-up law: 96.04 → 97 bags.',
            'So, the echo: at m = 0.5 the same design gives (19.6)² = 384.16 → 385 — the share ladder\u2019s number reappearing.',
            'Hence one design law underneath both: margin in the denominator, squared.',
          ],
          answer: 'raw 96.04 → ceiling 97 bags (and the m = 0.5 echo lands on 385).' },
      ] },
      { level: 'L6', questions: [
        { q: 'Derive the design equation n = z²p(1−p)/m² from the margin promise, naming each algebraic move.',
          solution: [
            'Sol. The promise: z∗ × √(p(1−p)/n) ≤ m — the interval\u2019s half-width must stay under m.',
            'Now, divide by z∗: √(p(1−p)/n) ≤ m/z∗, then square both sides (both positive, inequality survives): p(1−p)/n ≤ m²/z∗².',
            'So, flip the sides — larger n shrinks the spread — and n ≥ z∗² p(1−p)/m².',
            'Check, the worst case: p(1−p) peaks at 0.25, giving n = z∗²/(4m²), the ladder\u2019s engine.',
            'Hence the design equation is the margin recipe run backwards — nothing new, just the promise inverted.',
          ],
          answer: 'n = z∗² p(1−p)/m², worst case n = z∗²/(4m²) — the margin promise solved for n.' },
        { q: 'News polls advertise "±3 points." Explain why media houses buy the worst case at n = 1068, and what that choice costs them.',
          solution: [
            'Sol. Pollsters must state a margin BEFORE knowing the true p, so the promise must survive any p.',
            'Now, the worst case p = 0.5 is the only legal choice: n = 3.8416/(4 × 0.0009) = 1067.1111 → 1068.',
            'So, the cost: for a true p like 0.6, the real margin is tighter than advertised — 1.96 × √(0.24/1068) = 0.0294, about ±2.9 points.',
            'Hence they overpay slightly every poll to buy a promise that never breaks — honesty priced in data.',
          ],
          answer: 'worst case n = 1068 buys a margin that survives every p; for mid-range p the true margin is tighter than ±3.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Quiz 6.3', items: [
      { q: 'A seedling report gives 240 germinated of 400 planted. Its 95% Wald interval is…',
        options: [
          '[0.5900, 0.6100] — one standard error each side',
          '[0.5700, 0.6300] — two standard errors each side',
          '[0.6000, 0.6480] — the margin added upward only',
          '[0.5520, 0.6480] — 1.96 × 0.0245 wrapped around 0.6',
          'not computable without knowing the true p',
        ],
        answer: 3,
        explain: 'The register walks: SE = √(0.6 × 0.4 ÷ 400) = 0.0245, margin = 1.96 × 0.0245 = 0.0480, and the interval is 0.6 ± 0.0480 = [0.5520, 0.6480]. Option 1 quotes one standard error instead of 1.96; option 2 uses 2 SE instead of 1.96 and is not a real setting of the dial; option 3 adds the margin only upward, forgetting the lower end; option 5 is wrong because the Wald recipe needs no true p — the observed p-hat stands in for it.' },
      { q: 'The standard error of a sample share comes from…',
        options: [
          '√( p-hat × (1 − p-hat) ÷ n ) — the binomial spread carried over the sample size',
          'σ/√n with σ taken from a table of known constants',
          'p-hat ÷ n, because the share shrinks with the sample',
          'the same formula as the sample mean\u2019s SE, with σ² = 1 always',
          'z∗ × p-hat, the share inflated by the dial setting',
        ],
        answer: 0,
        explain: 'A share is a binomial mean, so its variance is p(1−p)/n and the SE is √(p-hat(1−p-hat)/n) with the true p swapped for p-hat. Option 2 invents a known sigma that shares do not have; option 3 confuses the share with its standard error (p-hat ÷ n has no meaning here); option 4 plants σ² = 1 where the real spread is p(1−p), largest at 0.25; option 5 multiplies the estimate by z∗, mixing the margin\u2019s dial into the spread\u2019s definition.' },
      { q: 'The 1-of-40 register breaks the Wald recipe because…',
        options: [
          'the Wald bar [−0.0234, 0.0734] walks past the wall at 0 into impossible territory',
          'n = 40 is an even number and Wald needs odd samples',
          'p-hat = 0.025 makes the SE exactly zero',
          'the Wilson center 0.0666 is larger than p-hat, which Wald forbids',
          'a 95% interval cannot be built from a single success',
        ],
        answer: 0,
        explain: 'The lower Wald end is 0.025 − 0.0484 = −0.0234, and a negative share cannot exist — the bell\u2019s endless tail walked through the 0 wall. Option 2 invents an odd/even rule that exists nowhere; option 3 is numerically false (the SE is 0.0247, larger than for the 0.6 register); option 4 misreads Wilson — its center is DESIGNED to sit above p-hat near a low wall; option 5 is too strong: single-success intervals are legal, they just need a boundary-respecting recipe.' },
      { q: 'You want a margin of m = 0.025 with no prior guess about p, at 95% confidence. The sample size is…',
        options: [
          '385 — the m = 0.05 ceiling reused',
          '1536 — the raw value truncated down',
          '769 — half of 1537, for a two-sided poll',
          'you cannot tell without knowing the true p',
          '1537 — raw 1536.64 rounded UP by the round-up law',
        ],
        answer: 4,
        explain: 'The worst case gives n = z²/(4m²) = 3.8416/0.0025 = 1536.64, and the round-up law takes the ceiling — 1537, because 1536 studies would silently promise a margin wider than 0.025. Option 1 quotes the m = 0.05 rung; option 2 truncates, exactly the dishonest rounding the law forbids; option 3 invents a half-for-two-sided discount that no design law carries; option 4 is wrong because NOT knowing p is precisely what the worst case p = 0.5 is for.' },
      { q: 'Halving the promised margin from 0.05 to 0.025 multiplies the worst-case sample size by…',
        options: [
          '2 — half the promise, half the study',
          '4 — the quadruple law: 385 → 1537',
          '√2 ≈ 1.41 — the square-root law carried over',
          '8 — two halvings stack twice',
          'it stays the same — only confidence changes n',
        ],
        answer: 1,
        explain: 'The margin sits in the denominator SQUARED, so halving it multiplies n by 2² = 4: the ladder prices 385 at m = 0.05 and 1537 at m = 0.025 (1537 ÷ 385 = 4, ceilings absorbed). Option 1 reads the margin as linear; option 3 carries the √n spread law in the wrong direction; option 4 confuses halving twice with halving once; option 5 swaps the two dials — confidence changes z∗, the margin changes m, and here the margin is the knob being turned.' },
    ] },
  ],
}

