import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 68 · algorithms ch.3 · seat 3.4 'The Census: Subarray,      */
/*  Strassen, Closest Pair' — part A: the two part-A SVG builders      */
/*  (DLD slate palette, ABSOLUTE COORDINATES — the getBBox local-frame */
/*  law) + the first third of the lesson blocks (the opening, the      */
/*  maximum-subarray census, the crossing-window frame).               */
/* ------------------------------------------------------------------ */

/* Body figure — the delta register: the 16-day net-checkout line with
   the best window (days 5-13) shaded and its sum 10 bracketed. */
function alg34DeltaRegisterSvg(): string {
  const reg = [4, -2, 3, -7, 6, -1, 2, -3, 5, -4, 3, -6, 8, -2, 1, -5]
  let art = ''
  const cellW = 56
  for (let i = 0; i < 16; i++) {
    const x = 60 + i * cellW
    const inWin = i >= 4 && i <= 12
    const v = reg[i]
    const h = Math.abs(v) * 9 + 6
    const y = v >= 0 ? 120 - h : 126
    const fill = inWin ? (v >= 0 ? '#059669' : '#dc2626') : (v >= 0 ? '#94a3b8' : '#e2e8f0')
    art += `<rect x="${x + 8}" y="${y}" width="34" height="${h}" rx="3" fill="${fill}" fill-opacity="${inWin ? 0.85 : 0.45}" stroke="${fill}" stroke-width="1"/>`
    art += `<text x="${x + 25}" y="208" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">${v}</text>`
    art += `<text x="${x + 25}" y="222" text-anchor="middle" font-size="9.5" fill="#64748b">${i + 1}</text>`
  }
  art += `<rect x="${60 + 4 * cellW - 6}" y="44" width="${9 * cellW + 4}" height="116" rx="9" fill="#059669" fill-opacity="0.08" stroke="#059669" stroke-width="1.4"/>`
  art += `<text x="${60 + 4 * cellW + (9 * cellW) / 2}" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">the best window: days 5–13 (9 days)</text>`
  art += `<text x="520" y="252" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">6 − 1 + 2 − 3 + 5 − 4 + 3 − 6 + 8 = 10 — the engine's brute force and the divide census agree</text>`
  art += `<text x="520" y="272" text-anchor="middle" font-size="11.5" fill="#64748b">grey bars sit outside the window; every day inside is weighed, the negatives included — dropping day 11's −4 or day 14's −2 opens a hole the sum cannot afford</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 292" role="img" aria-label="The delta register: sixteen daily net-checkout bars from 4 down to minus 5, with the best window days 5 to 13 shaded green — the nine values 6, minus 1, 2, minus 3, 5, minus 4, 3, minus 6, 8 summing to 10 — the maximum subarray on our register, priced by brute force and by the divide census in agreement." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE DELTA REGISTER — 16 days of net checkout, the best window priced</text>
  ${art}
</svg>`
}

/* Body figure — the Strassen panel: the 2x2 matrices, the seven
   products M1..M7 as a ledger, and the recombination into C. */
function alg34StrassenPanelSvg(): string {
  const mat = (x: number, y: number, title: string, cells: string[]): string => {
    let art = `<text x="${x + 60}" y="${y - 6}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${title}</text>`
    art += `<path d="M ${x} ${y} L ${x - 8} ${y + 40} L ${x} ${y + 80}" fill="none" stroke="#334155" stroke-width="1.6"/>`
    art += `<path d="M ${x + 120} ${y} L ${x + 128} ${y + 40} L ${x + 120} ${y + 80}" fill="none" stroke="#334155" stroke-width="1.6"/>`
    const pos = [[0, 0], [62, 0], [0, 42], [62, 42]]
    for (let i = 0; i < 4; i++) {
      art += `<rect x="${x + 6 + pos[i][0]}" y="${y + 2 + pos[i][1]}" width="52" height="34" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="1.1"/>`
      art += `<text x="${x + 32 + pos[i][0]}" y="${y + 24 + pos[i][1]}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${cells[i]}</text>`
    }
    return art
  }
  const row = (y: number, name: string, expr: string, val: string): string =>
    `<text x="70" y="${y}" font-size="12" font-weight="700" fill="#2563eb">${name}</text>` +
    `<text x="170" y="${y}" font-size="11.5" fill="#334155">${expr}</text>` +
    `<text x="520" y="${y}" font-size="12.5" font-weight="700" fill="#059669">${val}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 380" role="img" aria-label="The Strassen panel: matrices A of 3, 1, 2, 4 and B of 5, 2, 1, 6 feed the seven products M1 through M7 valued 77, 30, minus 12, minus 16, 24, minus 7, minus 21, and the recombination C11 = M1 + M4 - M5 + M7, C12 = M3 + M5, C21 = M2 + M4, C22 = M1 - M2 + M3 + M6 reproduces the classical product 16, 12, 14, 28 exactly — seven multiplications against the classical eight." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="440" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE STRASSEN PANEL — seven products reproduce the classical product</text>
  ${mat(40, 52, 'A', ['3', '1', '2', '4'])}
  ${mat(240, 52, 'B', ['5', '2', '1', '6'])}
  ${mat(470, 52, 'C (classical)', ['16', '12', '14', '28'])}
  <text x="640" y="72" font-size="11" fill="#64748b">8 mults</text>
  <text x="640" y="88" font-size="11" fill="#64748b">4 adds</text>
  <text x="440" y="168" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">the seven products — each one TWO additions around ONE multiplication</text>
  ${row(196, 'M1', '(a₁₁ + a₂₂)(b₁₁ + b₂₂) = 7 · 11', '77')}
  ${row(220, 'M2', '(a₂₁ + a₂₂)·b₁₁ = 6 · 5', '30')}
  ${row(244, 'M3', 'a₁₁·(b₁₂ − b₂₂) = 3 · (−4)', '−12')}
  ${row(268, 'M4', 'a₂₂·(b₂₁ − b₁₁) = 4 · (−4)', '−16')}
  ${row(292, 'M5', '(a₁₁ + a₁₂)·b₂₂ = 4 · 6', '24')}
  ${row(316, 'M6', '(a₂₁ − a₁₁)(b₁₁ + b₁₂) = (−1)·12', '−7')}
  ${row(340, 'M7', '(a₁₂ − a₂₂)(b₂₁ + b₂₂) = (−3)·7', '−21')}
  <text x="680" y="196" font-size="11.5" font-weight="700" fill="#7c3aed">C₁₁ = 77−16−24−21 = 16</text>
  <text x="680" y="220" font-size="11.5" font-weight="700" fill="#7c3aed">C₁₂ = −12+24 = 12</text>
  <text x="680" y="244" font-size="11.5" font-weight="700" fill="#7c3aed">C₂₁ = 30−16 = 14</text>
  <text x="680" y="268" font-size="11.5" font-weight="700" fill="#7c3aed">C₂₂ = 77−30−12−7 = 28</text>
  <text x="440" y="370" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">7 multiplications + 18 additions reproduce the classical 4×4 bill exactly — the exponent drops 3 → lg 7 ≈ 2.807</text>
</svg>`
}

export const blocks34a: Block[] = [
  {
    kind: 'heading',
    text: 'The frame meets real problems: a sum, a product, a distance',
  },
  {
    kind: 'para',
    text: 'The first three seats built the machinery: the three-step frame ($T(n) = a \\cdot T(n/b) + f(n)$), the three pricing instruments (substitution, the recursion tree, the master method), and the minimal case where the machinery collapses to a logarithm. This seat runs the census — three genuinely hard problems, each solved by the SAME frame, each priced by the SAME master method, each one a landmark in the discipline\'s history. The maximum-subarray problem (a sum) is the chapter\'s gentlest divide win and the counterexample to greed; Strassen\'s matrix multiplication (a product) is the idea that shocked 1969 by beating a method everyone believed optimal; the closest-pair problem (a distance) is the frame\'s finest hour, where the combine step invents a geometric argument (the δ-strip) to stay linear. Three problems, one frame, one instrument — and by the end, the census will have priced them all.',
  },
  {
    kind: 'para',
    text: 'The discipline of the seat is the one chapter 3 has practiced throughout: OUR OWN registers, matrices and point sets replace the books\' examples, and every number is engine-verified before it is printed. The 16-day register below, the 2×2 matrices, and the 8-point set all belong to this chapter — their census answers are pinned, and the exercises will re-derive them.',
  },
  {
    kind: 'heading',
    text: 'The maximum subarray: the frame on a sum',
  },
  {
    kind: 'para',
    text: 'The problem: a register of signed daily deltas — here the engine\'s 16-day line $[4, -2, 3, -7, 6, -1, 2, -3, 5, -4, 3, -6, 8, -2, 1, -5]$ — and the question is which contiguous window has the largest sum. The honest brute force prices every window: $n(n+1)/2 = 136$ windows at $n = 16$, each summed — $\\Theta(n^2)$ work, and the engine\'s brute-force census prices the best at **10, over days 5 through 13**, the nine-day span $[6, -1, 2, -3, 5, -4, 3, -6, 8]$. The window is worth reading before any method touches it: it contains THREE negative days (−1, −3, −6) — and none of them can be dropped — the window must stay contiguous, so excising any negative would split it into two non-contiguous pieces. The negatives are load-bearing: each one buys bigger positives on both sides of it. That is why the problem defeats the obvious greedy (take the positives, drop the negatives): a greedy scan of this register abandons the window the moment day 4\'s −7 arrives, missing everything after it.',
  },
  {
    kind: 'figure',
    caption: 'The delta register: sixteen signed daily bars with the best window (days 5–13) shaded — the nine days sum to 10, negatives included and load-bearing; the greedy scan that drops negatives abandons this exact window on day 4\'s −7.',
    svg: alg34DeltaRegisterSvg(),
  },
  {
    kind: 'para',
    text: 'The divide frame prices it differently, and the pricing is the seat\'s first census row. Split the register at the midpoint: any best window must do one of THREE things — lie **wholly left** of the mid, lie **wholly right**, or **cross** the mid. The first two are the same problem on half the data (self-similarity, the checklist\'s first yes); the third is NEW work, but new work of a tame kind: a crossing window consists of a best left-arm ending exactly at mid and a best right-arm starting exactly at mid+1, and each arm is found by ONE linear scan outward from the mid — $\\Theta(n)$ combine work, the checklist\'s third yes. The recurrence is the archetype again: $T(n) = 2T(n/2) + \\Theta(n)$ — and the master method\'s case 2 (f linear on the $n^{\\lg 2} = n$ watershed) prices it at $\\Theta(n \\lg n)$, mergesort\'s own class. The census row: quadratic brute force against linearithmic divide — the frame wins by a factor of $n/\\lg n$, twenty thousandfold at the million-day register.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The crossing-window census on the delta register, walked',
    steps: [
      'Take the split: 16 days split at mid — the left half days 1–8, the right half days 9–16; the best window must be wholly left, wholly right, or crossing day 8|9.',
      'Now, the engine\'s census: the best wholly-left window is days 5–8 ($6 - 1 + 2 - 3 = 4$); the best wholly-right window is days 9–13 ($5 - 4 + 3 - 6 + 8 = 6$); the best CROSSING window has left arm days 5–8 summing 4 and right arm days 9–13 summing 6 — total 10.',
      'So, the crossing window IS the global best: $\\max(4, 6, 10) = 10$ — the two halves\' bests do not compose (4 + 6 would be a non-contiguous pair of windows), and the crossing census is the only lawful way to stitch them.',
      'Check the arms\' honesty: the left arm 4 is the best SUFFIX-sum of the left half (it must END at day 8) and the right arm 6 is the best PREFIX-sum of the right half (it must START at day 9) — the linear scans price exactly these, walking outward from the mid.',
      'Hence the census: the divide method returns 10 over days 5–13, agreeing with the brute force — and it got there by pricing three windows instead of 136, the $\\Theta(n \\lg n)$ frame doing its work.',
    ],
    answer: 'wholly-left 4, wholly-right 6, crossing 10 — the crossing census composes the arms lawfully and matches the brute force\'s 10 over days 5–13.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What the crossing step teaches about the frame',
    text: 'The maximum-subarray is the cleanest illustration of the frame\'s third step carrying REAL weight: the combine is not bookkeeping (mergesort\'s merge) nor a discard (binary search\'s two index writes) but a small theorem of its own — the best crossing window decomposes into a best suffix and a best prefix, each findable in one linear pass. When you meet a problem that resists divide-and-conquer, this is the usual fault line: the crossing case is either unpriceable (the combine explodes) or uncomputable (no linear scan finds it). The census\'s next two problems — Strassen and the closest pair — are both stories of a crossing step made cheap by an insight, and both inherit the archetype\'s $T(n) = 2T(n/2) + \\Theta(n) = \\Theta(n \\lg n)$ verdict.',
  },
  {
    kind: 'heading',
    text: 'The crossing arms priced cell by cell',
  },
  {
    kind: 'para',
    text: 'The example composed the arms; this section shows the scans that FIND them, because the combine\'s $\\Theta(n)$ promise is only honest when the scan is. The left arm is a best SUFFIX of the left half — a window that must END at day 8 — so the scan walks leftward from the mid, summing as it goes and keeping the running sum\'s maximum; the right arm is a best PREFIX of the right half, scanned symmetrically rightward from day 9. Each scan is one pass over half the register, the two passes together touch every cell at most twice, and that is the entire bill: $\\Theta(n)$ combine, priced in visits. The table below carries every one of the sixteen running sums on our register — no cell hidden, because the scans\' honesty IS the combine\'s honesty.',
  },
  {
    kind: 'table',
    caption: 'The two crossing scans on the delta register, every running sum priced. Left: suffix sums walking from day 8 leftward — the maximum 4 lands at days 5–8. Right: prefix sums walking from day 9 rightward — the maximum 6 lands at days 9–13. The arms compose to the global best 10 over days 5–13.',
    head: ['the left scan (ends at day 8)', 'sum', 'the right scan (starts at day 9)', 'sum'],
    rows: [
      ['days 8–8: −3', '−3', 'days 9–9: 5', '5'],
      ['days 7–8: 2 − 3', '−1', 'days 9–10: 5 − 4', '1'],
      ['days 6–8: −1 + 2 − 3', '−2', 'days 9–11: 5 − 4 + 3', '4'],
      ['days 5–8: 6 − 1 + 2 − 3', '4 ← best', 'days 9–12: 5 − 4 + 3 − 6', '−2'],
      ['days 4–8: −7 + 4', '−3', 'days 9–13: 5 − 4 + 3 − 6 + 8', '6 ← best'],
      ['days 3–8: 3 − 3', '0', 'days 9–14: 6 − 2', '4'],
      ['days 2–8: −2 + 0', '−2', 'days 9–15: 4 + 1', '5'],
      ['days 1–8: 2 + 2', '2', 'days 9–16: 5 − 5', '0'],
    ],
  },
  {
    kind: 'para',
    text: 'The table repays a slow read on three counts. First, **the winners are not where a greedy eye expects them**: the left arm\'s best window includes two negatives (−1 on day 6, −3 on day 8) because the suffix contract forbids stopping early — the arm must END at day 8, so day 4\'s −7 can be skipped but day 8\'s −3 cannot, and the −1 is carried because the 6 that follows it outweighs the carry. The brute force\'s own best window is recovered only because the crossing scans price exactly the windows the contract permits. Second, **each running sum is O(1) work on top of the previous one**: the scan never re-adds a window from scratch — it adds one cell to the running sum — which is why the whole combine is one linear pass and not one quadratic one; the naive "price every crossing window" reading would have spent the 136-window bill again, merely shifted to the mid. Third, the sixteen sums are the register\'s complete crossing census: no crossing window exists outside this table, the maxima 4 and 6 are its arms, and their sum 10 is the crossing verdict the recursion composes with the wholly-left 4 and wholly-right 6 — max(4, 6, 10) = 10, the global best, delivered at linearithmic cost.',
  },
]
