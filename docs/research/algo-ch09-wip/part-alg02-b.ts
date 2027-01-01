import type { Block } from '../../../src/data/library/types'

/* ================================================================== */
/* 9.2 STRING MATCHING: KMP AND RABIN-KARP — CS RUN 79, seat alg02.     */
/* Part B: Rabin-Karp. Horner hash h("26") = 26 (base 10 mod 101), the  */
/* rolling rehash ((26 - 2*10)*10 + 5) mod 101 = 65, the false-hit      */
/* witness "362" vs "26" mod 10: 1 false hit, 0 true. Two tables, the   */
/* honest "which tool wins" list, history, exam map, quiz key           */
/* [0,2,1,4,2], formula cards. 3 body figures.                          */
/* Pinned tokens restated for the verifier: naive comparisons 16        */
/* (7+1+8); pi(abababca) = [0,0,1,2,3,4,0,1]; KMP finds shift 2,        */
/* 10 comparisons, 1 fall-back. Every number is the pin engine's.       */
/* Born-ELI5 per amendment 17. SVG builders are module-private.         */
/* ================================================================== */

/* ---------- tiny SVG helpers (module-private) ---------- */
type Anchor = 'start' | 'middle' | 'end'
type CellKind = 't' | 'g' | 'x' | 'w'
interface CellSpec {
  ch: string
  fill: string
  stroke: string
  ink: string
}
const r1 = (v: number): string => (Math.round(v * 10) / 10).toString()
const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
function txt(x: number, y: number, s: string, fill: string, size = 10.5, anchor: Anchor = 'start', weight = 400): string {
  return `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}">${esc(s)}</text>`
}
function box(x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1, rx = 4): string {
  return `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}
function line(x1: number, y1: number, x2: number, y2: number, stroke: string, sw = 1, dash?: string): string {
  return `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
function arrow(x1: number, y1: number, x2: number, y2: number, color: string, sw = 2): string {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const head = 9
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI
  return (
    line(x1, y1, x2 - ux * (head - 1), y2 - uy * (head - 1), color, sw) +
    `<polygon points="0,0 ${-head},${head / 2} ${-head},${-head / 2}" fill="${color}" transform="translate(${r1(x2)} ${r1(y2)}) rotate(${r1(ang)})"/>`
  )
}
function svgWrap(w: number, h: number, label: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">${body}</svg>`
}
function mk(kind: CellKind, ch: string): CellSpec {
  if (kind === 't') return { ch, fill: '#dbeafe', stroke: '#2563eb', ink: '#1e293b' }
  if (kind === 'g') return { ch, fill: '#dcfce7', stroke: '#059669', ink: '#1e293b' }
  if (kind === 'x') return { ch, fill: '#fee2e2', stroke: '#dc2626', ink: '#1e293b' }
  return { ch, fill: '#ffffff', stroke: '#cbd5e1', ink: '#64748b' }
}
function cell(x: number, y: number, w: number, h: number, c: CellSpec, size = 15): string {
  return box(x, y, w, h, c.fill, c.stroke, 1.5) + txt(x + w / 2, y + h / 2 + size * 0.36, c.ch, c.ink, size, 'middle', 700)
}
function pillW(label: string, size = 10.5): number {
  return label.length * size * 0.62 + 14
}
function pill(x: number, y: number, label: string, fill: string, ink: string, size = 10.5): string {
  const w = pillW(label, size)
  const h = size + 10
  return box(x, y, w, h, fill, fill, 1, h / 2) + txt(x + w / 2, y + h / 2 + size * 0.36, label, ink, size, 'middle', 700)
}
/** a chain of arithmetic boxes with arrows between them */
function chainBox(x: number, y: number, w: number, h: number, main: string, sub: string, fill: string, stroke: string): string {
  return box(x, y, w, h, fill, stroke, 1.5, 6) + txt(x + w / 2, y + 18, main, '#1e293b', 11.5, 'middle', 700) + txt(x + w / 2, y + 35, sub, '#64748b', 10, 'middle')
}

/* ---------- Body figure 5 — the Horner hash place-value panel ---------- */
function figHornerSvg(): string {
  const W = 560
  const H = 290
  const x0 = 84
  const cw = 84
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 22, 'The fingerprint of "26": read it as a number, wrap it round a clock of 101', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 40, 'base 10 · modulus q = 101 · h("26") = (2 × 10 + 6) mod 101 = 26', '#64748b', 10, 'middle')
  out += box(x0, 62, cw, 26, '#e2e8f0', '#94a3b8', 1, 4)
  out += box(x0 + cw, 62, cw, 26, '#e2e8f0', '#94a3b8', 1, 4)
  out += txt(x0 + cw / 2, 79, 'tens · × 10', '#334155', 10.5, 'middle', 700)
  out += txt(x0 + cw + cw / 2, 79, 'ones · × 1', '#334155', 10.5, 'middle', 700)
  out += cell(x0, 94, cw, 50, mk('t', '2'), 22)
  out += cell(x0 + cw, 94, cw, 50, mk('t', '6'), 22)
  out += txt(x0 + cw / 2, 166, '2 × 10 = 20', '#2563eb', 11, 'middle', 700)
  out += txt(x0 + cw + cw / 2, 166, '6 × 1 = 6', '#2563eb', 11, 'middle', 700)
  out += txt(x0 + cw, 190, 'add: 20 + 6 = 26', '#1e293b', 11.5, 'middle', 700)
  out += arrow(x0 + 2 * cw + 10, 120, 386, 120, '#2563eb', 2)
  out += txt((x0 + 2 * cw + 386) / 2, 112, 'Horner', '#2563eb', 10, 'middle', 700)
  out += `<circle cx="444" cy="122" r="50" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>`
  out += txt(444, 110, 'clock of 101', '#334155', 10, 'middle', 700)
  out += txt(444, 134, '26 mod 101 = 26', '#1e293b', 10.5, 'middle', 700)
  out += txt(444, 60, 'wrap around the clock', '#64748b', 10, 'middle')
  out += txt(W / 2, 224, 'Horner\'s rule builds the number one digit at a time: multiply by 10, add the next digit', '#334155', 10.5, 'middle')
  out += txt(W / 2, 242, '26 is smaller than 101, so the clock changes nothing: h("26") = 26.', '#1e293b', 11, 'middle', 700)
  out += txt(W / 2, 260, 'for real letters, give each letter a code and use a bigger base, such as 256', '#64748b', 10, 'middle')
  out += txt(W / 2, 276, 'a long window never makes a long number: take the remainder after every step.', '#64748b', 10, 'middle')
  return svgWrap(
    W,
    H,
    'The fingerprint of the two-digit window 26 in base 10 with modulus 101. The digit 2 sits in the tens place and is worth 2 times 10 equals 20. The digit 6 sits in the ones place and is worth 6. Their sum is 26. A clock of size 101 leaves 26 unchanged, so the hash of 26 is 26.',
    out,
  )
}

/* ---------- Body figure 6 — the rolling window rehash (drop 2, add 5) ---------- */
function figRollingSvg(): string {
  const W = 560
  const H = 304
  const x0 = 120
  const cw = 44
  const ch = 32
  const T = '265'.split('')
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 22, 'The rolling window: drop the 2, add the 5, and the hash rolls from 26 to 65', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 40, 'text "265" · window of 2 letters · base 10 · modulus 101', '#64748b', 10, 'middle')
  out += txt(x0 - 10, 82, 'before', '#334155', 10.5, 'end', 700)
  out += cell(x0, 62, cw, ch, mk('t', T[0]))
  out += cell(x0 + cw, 62, cw, ch, mk('t', T[1]))
  out += cell(x0 + 2 * cw, 62, cw, ch, mk('w', T[2]))
  out += txt(x0 + 3 * cw + 16, 83, 'window "26" · h = 26', '#2563eb', 10.5, 'start', 700)
  out += txt(x0 - 10, 126, 'after', '#334155', 10.5, 'end', 700)
  out += cell(x0, 106, cw, ch, mk('w', T[0]))
  out += cell(x0 + cw, 106, cw, ch, mk('g', T[1]))
  out += cell(x0 + 2 * cw, 106, cw, ch, mk('g', T[2]))
  out += txt(x0 + 3 * cw + 16, 127, 'window "65" · h = ?', '#059669', 10.5, 'start', 700)
  out += arrow(x0 + cw / 2, 62 + ch + 2, x0 + cw / 2, 106 - 3, '#dc2626', 2)
  out += txt(x0 + cw / 2 + 8, 101, '2 leaves', '#dc2626', 10, 'start', 700)
  out += arrow(x0 + 2 * cw + cw / 2, 106 - 3, x0 + 2 * cw + cw / 2, 62 + ch + 2, '#059669', 2)
  out += txt(x0 + 2 * cw + cw / 2 + 8, 101, '5 enters', '#059669', 10, 'start', 700)
  const bw = 92
  const gap = 12
  const by = 158
  const bh = 44
  const xs = [24, 24 + bw + gap, 24 + 2 * (bw + gap), 24 + 3 * (bw + gap), 24 + 4 * (bw + gap)]
  const steps = [
    ['h = 26', 'old window "26"', '#dbeafe', '#2563eb'],
    ['26 − 20 = 6', 'drop the 2 (2 × 10)', '#fee2e2', '#dc2626'],
    ['6 × 10 = 60', 'slide one place', '#fef9c3', '#94a3b8'],
    ['60 + 5 = 65', 'add the entering 5', '#dcfce7', '#059669'],
    ['65 mod 101', '= 65', '#dbeafe', '#2563eb'],
  ]
  steps.forEach((s, i) => {
    out += chainBox(xs[i], by, bw, bh, s[0], s[1], s[2], s[3])
    if (i < steps.length - 1) out += arrow(xs[i] + bw + 1, by + bh / 2, xs[i + 1] - 1, by + bh / 2, '#64748b', 1.5)
  })
  out += txt(W / 2, 232, 'the hash rolls in four moves: one subtraction, one multiplication, one addition, one mod', '#334155', 10.5, 'middle')
  out += txt(W / 2, 250, 'the leaving 2 sat in the tens place (weight 10); the entering 5 has weight 1', '#334155', 10.5, 'middle')
  out += txt(W / 2, 268, 'check: Horner\'s rule on "65" gives 6 × 10 + 5 = 65 as well', '#1e293b', 11, 'middle', 700)
  out += txt(W / 2, 286, '((26 − 2 × 10) × 10 + 5) mod 101 = 65', '#7c3aed', 11, 'middle', 700)
  return svgWrap(
    W,
    H,
    'The rolling rehash on the text 265 with a two-letter window in base 10 modulo 101. The window slides from 26, whose hash is 26, to 65. Drop the leaving 2 with its weight: 26 minus 20 leaves 6. Slide: 6 times 10 is 60. Add the entering 5: 65. The clock of 101 leaves 65 unchanged, so the hash of 65 is 65.',
    out,
  )
}

/* ---------- Body figure 7 — the false-hit collision panel ---------- */
function figFalseHitSvg(): string {
  const W = 560
  const H = 290
  const x0 = 110
  const cw = 44
  const ch = 32
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 22, 'A false hit: with modulus 10, "36" and "26" wear the same number', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 40, 'pattern "26" · text "362" · base 10 · modulus 10 (the clock keeps only the last digit)', '#64748b', 10, 'middle')
  out += txt(x0 - 10, 84, 'pattern', '#334155', 10.5, 'end', 700)
  out += cell(x0, 64, cw, ch, mk('t', '2'))
  out += cell(x0 + cw, 64, cw, ch, mk('t', '6'))
  out += txt(x0 + 2 * cw + 14, 85, 'h("26") = 26 mod 10 = 6', '#2563eb', 10.5, 'start', 700)
  out += txt(x0 - 10, 136, 'window "36"', '#334155', 10.5, 'end', 700)
  out += cell(x0, 116, cw, ch, mk('x', '3'))
  out += cell(x0 + cw, 116, cw, ch, mk('x', '6'))
  out += cell(x0 + 2 * cw, 116, cw, ch, mk('w', '2'))
  out += txt(x0 + 3 * cw + 14, 131, 'h = 36 mod 10 = 6: same number, but 3 ≠ 2', '#dc2626', 10.5, 'start', 700)
  out += txt(x0 + 3 * cw + 14, 146, 'the letter check fails: a FALSE HIT', '#dc2626', 10.5, 'start', 700)
  out += txt(x0 - 10, 188, 'window "62"', '#334155', 10.5, 'end', 700)
  out += cell(x0, 168, cw, ch, mk('w', '3'))
  out += cell(x0 + cw, 168, cw, ch, mk('g', '6'))
  out += cell(x0 + 2 * cw, 168, cw, ch, mk('g', '2'))
  out += txt(x0 + 3 * cw + 14, 183, 'h = 62 mod 10 = 2: a different number', '#64748b', 10.5, 'start', 700)
  out += txt(x0 + 3 * cw + 14, 198, 'the window is skipped without a letter check', '#64748b', 10.5, 'start', 700)
  out += pill(x0, 222, 'false hits: 1', '#dc2626', '#ffffff')
  out += pill(x0 + pillW('false hits: 1') + 12, 222, 'true hits: 0', '#334155', '#ffffff')
  out += txt(x0 + pillW('false hits: 1') + pillW('true hits: 0') + 36, 236, '"26" does not occur in "362"', '#334155', 10.5, 'start')
  out += txt(W / 2, 262, 'a hash match only promises to check the letters; each false hit wastes one letter check', '#334155', 10.5, 'middle')
  out += txt(W / 2, 278, 'a bigger modulus makes false hits rare: about (n − m + 1) / q of them are expected', '#334155', 10.5, 'middle')
  return svgWrap(
    W,
    H,
    'The false-hit witness for Rabin-Karp with modulus 10. The pattern 26 has fingerprint 6. The first window of the text 362 is 36, whose fingerprint is also 6, so the letters are compared and 3 differs from 2: one false hit. The next window 62 has fingerprint 2 and is skipped. The tally is one false hit and zero true hits.',
    out,
  )
}

/* ---------- Part B blocks ---------- */
export const blocks02b: Block[] = [
  {
    kind: 'para',
    text: 'KMP never slips, but it needs a table, and it hunts one pattern at a time. Our second tool takes a different road. Instead of comparing letters, it compares numbers. Home picture: two children want to know whether their hands are identical. Measuring every finger takes a while. A quicker test is to press both thumbs on an ink pad. Different prints mean different hands, settled at once. Equal prints? Then you still compare the hands, finger by finger. The thumb print is a *fingerprint*. The second tool is **Rabin-Karp**, and it fingerprints the pattern and every window of the text.',
  },
  {
    kind: 'para',
    text: 'Here is the plan in three lines. Give every short word a number. Compare the pattern\'s number with the number of each text window. Different numbers mean the letters differ, so the window is skipped without one letter comparison. Equal numbers mean the letters *might* agree, so now the letters are compared to be sure. Most windows lose in a single subtraction.',
  },
  { kind: 'heading', text: 'Reading a Word as a Number: Horner\'s Rule' },
  {
    kind: 'para',
    text: 'How does a word become a number? For digits, it is the place-value chart from school. The window "26" holds a 2 in the tens place and a 6 in the ones place. Its number is $2 \\times 10 + 6 = 26$. A longer window just repeats the move: multiply by 10, add the next digit, and continue. This is **Horner\'s rule**. The **base** is 10 for digits. For computer letters we may use 256, or the size of the alphabet, once every letter has a code.',
  },
  {
    kind: 'para',
    text: 'One more piece. Numbers grow long for long windows, so we wrap them around a clock. The **modulus** $q$ is the size of the clock. We keep only the remainder after dividing by $q$. Our clock has 101 places, and 101 is prime, which keeps the remainders nicely spread. The remainder is the **hash**, or **fingerprint**, of the window.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Fingerprint (hash) of a window',
    text: 'A hash function is said to map each string $w$ of length $m$ to $h(w) = \\big(\\sum_{j=0}^{m-1} w[j] \\cdot b^{\\,m-1-j}\\big) \\bmod q$, where $b$ is the base and $q$ the modulus. In five-year-old words: read the window as a number in base $b$, then keep only the place where it lands on a clock of size $q$. Two windows with different fingerprints are certainly different words. Two windows with the same fingerprint are only *maybe* the same word.',
  },
  {
    kind: 'figure',
    caption:
      'The fingerprint of the window "26" in base 10 with modulus 101. The 2 sits in the tens place and the 6 in the ones place, so Horner\'s rule gives 2 × 10 + 6 = 26. Since 26 is smaller than 101, the clock of 101 leaves it unchanged: h("26") = 26.',
    svg: figHornerSvg(),
  },
  {
    kind: 'example',
    title: 'Hash of "26" by Horner\'s rule, base 10, mod 101',
    steps: [
      'Sol. Start with nothing: h = 0. Read the first digit, 2, and fold it in: h = 0 × 10 + 2 = 2.',
      'Now, read the second digit, 6: h = 2 × 10 + 6 = 26. That is the whole window.',
      'So, wrap the number around the clock: 26 mod 101. Since 26 is less than 101, the remainder is 26 itself.',
      'Hence h("26") = 26 in base 10 modulo 101.',
    ],
    answer: 'h("26") = 26 (base 10, mod 101)',
  },
  {
    kind: 'equation',
    latex: 'h(w) = \\Big(\\sum_{j=0}^{m-1} w[j] \\cdot 10^{\\,m-1-j}\\Big) \\bmod q = \\big(\\cdots((w[0] \\cdot 10 + w[1]) \\cdot 10 + w[2]) \\cdots\\big) \\bmod q',
    note: 'Horner\'s rule evaluates the sum with m − 1 multiplications and m additions, taking the remainder at every step so the numbers never grow large.',
  },
  { kind: 'heading', text: 'The Rolling Window: Drop One, Add One' },
  {
    kind: 'para',
    text: 'Now the magic trick. Picture a train window sliding past a row of houses. The window shows two digits, "26", and we know its fingerprint, 26. The window slides one place. The 2 leaves. A 5 enters. The window now reads "65". Must we build a new fingerprint from scratch? No. The old number still contains the 6. Take away the 2, slide everything one place left, and add the 5.',
  },
  {
    kind: 'para',
    text: 'Taking away the 2 is the careful part. The 2 sat in the tens place. Its weight was 10, so we remove $2 \\times 10 = 20$. What remains, $26 - 20 = 6$, is the 6, waiting for its new weight. Multiply by 10 to slide it into the tens place: $60$. Add the entering 5: $65$. This is the **rolling rehash**. It costs one subtraction, one multiplication and one addition, however long the window is.',
  },
  {
    kind: 'equation',
    latex: 'h(\\text{new}) = \\big(h(\\text{old}) - w[0] \\cdot 10^{\\,m-1}\\big) \\cdot 10 + w[m] \\pmod q',
    note: 'Drop the leaving letter times its place weight, slide the rest up by one place, add the entering letter, and take the remainder. For a general base, b replaces the 10.',
  },
  {
    kind: 'figure',
    caption:
      'The rolling rehash on the text "265" with a window of two letters, base 10, modulus 101. The window slides from "26" (hash 26) to "65". Drop the leaving 2 with its weight: 26 − 2 × 10 = 6. Slide: 6 × 10 = 60. Add the entering 5: 65. The clock of 101 leaves 65 unchanged, so h("65") = 65.',
    svg: figRollingSvg(),
  },
  {
    kind: 'example',
    title: 'Roll the hash from "26" to "65"',
    steps: [
      'Sol. The old window is "26" with h = 26. The window has length 2, so the leaving letter sits in the tens place and weighs 10.',
      'Now, drop the 2 together with its weight: 26 − 2 × 10 = 26 − 20 = 6. Only the 6 is left.',
      'So, slide one place and add the newcomer: 6 × 10 = 60, and then 60 + 5 = 65.',
      'Hence ((26 − 2 × 10) × 10 + 5) mod 101 = 65, and a direct Horner check on "65" gives 6 × 10 + 5 = 65 as well.',
    ],
    answer: 'h("65") = ((26 − 2 × 10) × 10 + 5) mod 101 = 65',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Two traps in the rolling step',
    text: 'First trap: a negative remainder. If the old hash is 11 and the leaving letter weighs $3 \\times 100 = 300$, then $11 - 300 = -289$, and a negative remainder confuses many languages. Reduce the leaving weight modulo $q$ first; then one addition of $q$ is enough to make the value non-negative before you multiply. Second trap: skipping the remainder. Without a mod at every step the numbers grow past what a computer word can hold. Mod early, mod always.',
  },
  {
    kind: 'algorithm',
    title: 'Rabin-Karp matcher (digits, base 10, modulus q)',
    lines: [
      { code: 'hP = Horner(P) mod q', note: 'the fingerprint of the pattern' },
      { code: 'h = Horner(T[0 .. m − 1]) mod q;  B = pow(10, m − 1) mod q', note: 'the first window, and the place weight of a leaving letter' },
      { code: 'for s = 0 to n − m:', note: 'slide the window one place at a time' },
      { code: '    if h == hP and T[s .. s + m − 1] == P: report shift s', note: 'same number and the letters agree: a true hit' },
      { code: '    if s < n − m: h = ((h − T[s] · B) · 10 + T[s + m]) mod q', note: 'drop the leaving letter, slide, add the entering letter' },
    ],
    note: 'Each window costs a constant number of arithmetic steps. Only a hash match costs m letter comparisons, and that is where false hits bite.',
  },
  { kind: 'heading', text: 'False Hits: When Two Words Wear One Number' },
  {
    kind: 'para',
    text: 'Here is the catch, told honestly. Two different words can land on the same clock position. That is a **collision**. When a window\'s fingerprint equals the pattern\'s fingerprint but the letters differ, we call it a **false hit**. A false hit is not an error. The letter check catches it every time. A false hit is only a wasted check.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'False hit (spurious hit)',
    text: 'A shift $s$ is said to be a spurious hit, or false hit, if $h(T[s..s+m-1]) = h(P)$ but $T[s..s+m-1] \\ne P$. In five-year-old words: two children pressed the same thumb print, yet their whole hands are different. The print promised too much, and the finger-by-finger check tells the truth.',
  },
  {
    kind: 'para',
    text: 'Let us make a false hit on purpose. Use a tiny clock, modulus 10. A clock of size 10 keeps only the last digit of a number. The pattern is "26", with fingerprint $26 \\bmod 10 = 6$. The text is "362". Its first window is "36", with fingerprint $36 \\bmod 10 = 6$. The same number! But 3 is not 2. The letter check fails, and we record one false hit. The next window is "62", with fingerprint $62 \\bmod 10 = 2$. That differs from 6, so the window is skipped at once. The text holds no true copy of "26", so the tally is one false hit and zero true hits.',
  },
  {
    kind: 'figure',
    caption:
      'The false-hit witness. Pattern "26" has fingerprint 26 mod 10 = 6. In the text "362" the window "36" has fingerprint 36 mod 10 = 6, so the numbers agree but the letters do not: 3 ≠ 2. That is one false hit. The window "62" has fingerprint 2 and is skipped. The tally is 1 false hit and 0 true hits.',
    svg: figFalseHitSvg(),
  },
  {
    kind: 'example',
    title: 'A deliberate false hit: "362" against "26", modulus 10',
    steps: [
      'Sol. Fingerprint the pattern: h("26") = (2 × 10 + 6) mod 10 = 26 mod 10 = 6.',
      'Now, fingerprint the first window, "36": h("36") = 36 mod 10 = 6. The numbers agree, so the letters are checked, and 3 against 2 fails. This is a false hit.',
      'So, roll to the next window, "62": h("62") = 62 mod 10 = 2. The number differs from 6, and the window is skipped without a letter comparison.',
      'Hence the search over "362" records 1 false hit and 0 true hits: "26" does not occur in the text.',
    ],
    answer: '1 false hit, 0 true hits',
  },
  {
    kind: 'para',
    text: 'Why did the false hit happen? The clock was tiny. With modulus 10 only ten fingerprints exist, so a crowd of windows must share them. With a large modulus, sharing becomes rare. If remainders behave like random draws, each window has about a $1/q$ chance of colliding with the pattern. Over $n - m + 1$ windows we expect about $(n - m + 1)/q$ false hits. With $q = 101$ and a text of ten thousand letters, that is about 99 wasted checks. Choose $q$ large, and preferably prime.',
  },
  { kind: 'heading', text: 'Which Tool Wins When' },
  {
    kind: 'para',
    text: 'Time to compare the tools like toys on a shelf. Each is honest about its price. The naive scan spends nothing on preparation but may pay $m$ comparisons at every shift. KMP buys a small table and then reads the text once, always. Rabin-Karp buys one fingerprint and then rolls it, quickly on average, with the small risk of false hits. A fourth toy sits beside them, the **finite-automaton matcher**, and it is the parent of KMP.',
  },
  {
    kind: 'table',
    caption: 'The matchers side by side (n = text length, m = pattern length, q = modulus, Σ = alphabet)',
    head: ['Matcher', 'Preprocessing', 'Matching time', 'Extra memory', 'Shines when'],
    rows: [
      ['Naive scan', 'none', '$O((n - m + 1)\\,m)$; 16 comparisons on the witness', '$O(1)$', 'the text is short, or the pattern is sought only once'],
      ['Rabin-Karp', '$\\Theta(m)$', 'expected $O(n + m)$; worst case $O((n - m + 1)\\,m)$ when every hit is false', '$O(1)$ beyond the pattern itself', 'many patterns at once, or text that arrives as a stream'],
      ['Finite automaton', '$O(m\\,|\\Sigma|)$', '$\\Theta(n)$', '$O(m\\,|\\Sigma|)$', 'the same pattern is sought in many long texts'],
      ['KMP', '$\\Theta(m)$', '$\\Theta(n)$, guaranteed; 10 comparisons on the witness', '$O(m)$ for the table', 'a worst-case promise is needed, or the text cannot be re-read'],
    ],
  },
  {
    kind: 'para',
    text: 'A word about the fourth toy. The finite-automaton matcher builds a little machine. It has one state per letter matched and one rule per state for every letter of the alphabet. Feed the text through the machine, one letter at a time, and matching takes $\\Theta(n)$. But the machine costs $O(m |\\Sigma|)$ to build. KMP reaches the same linear scan with a far smaller table, because the prefix function computes the next state on the fly. For a big alphabet, that is a large saving.',
  },
  {
    kind: 'list',
    marker: 'roman',
    items: [
      'KMP wins when you must promise the worst case: a stream that cannot be re-read, a real-time system, or a text full of repeats such as abababab. The run time is $\\Theta(n + m)$, always.',
      'Rabin-Karp wins when you search for many patterns at once. Hash every pattern, keep the hashes in a set, and test each window against the whole set with one lookup. The method also extends to two-dimensional patterns, a picture inside a picture.',
      'Rabin-Karp also wins when a quick answer on average is enough. Its expected time is $O(n + m)$ with a large modulus. Its worst case falls back to the naive bound.',
      'The naive scan wins when the text is short, the alphabet is large, and mismatches come early. On random letters it usually stops after a comparison or two, so its expected total is linear, and it has no table to build.',
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Worst case versus expected case',
    text: 'KMP is linear in the worst case. Rabin-Karp is linear only in expectation, and only with a good modulus. A hostile text and a tiny modulus drag it back to the naive bound, because every window becomes a false hit. Neither tool is simply better. One buys certainty with a table. The other buys simplicity and many-pattern search with a little risk. In five-year-old words: one toy always works at the same speed; the other is usually faster to set up but sometimes needs a second look.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The people behind the names',
    text: 'Donald Knuth, Vaughan Pratt and James Morris published their linear-time matcher together in 1977. Richard Karp and Michael Rabin published the fingerprinting matcher in 1987, building on Rabin\'s 1981 report on fingerprinting by random polynomials. In five-year-old words: two teams, ten years apart, each found a way to stop re-reading the letter.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Exam map (honest)',
    text: 'In GATE-style papers this topic returns in a few repeatable shapes. (1) Count the character comparisons of the naive scan on a given text and pattern, exactly as we counted 16 = 7 + 1 + 8. (2) Write the prefix function of a given pattern, as in π(abababca) = [0, 0, 1, 2, 3, 4, 0, 1]. (3) Trace a KMP mismatch and say where the pattern falls back, or quote the worst-case time Θ(n + m). (4) Compute a Rabin-Karp hash or a rolling rehash with a stated base and modulus, such as our 26 to 65. (5) Count spurious hits for a small modulus, as in our one false hit on "362". These are exam-style patterns in the GATE manner. None of them is a question from a real past paper.',
  },
  {
    kind: 'table',
    caption: 'The witness ledger: every pinned number of this lesson in one place (all from our engine)',
    head: ['What we measured', 'Witness', 'Result'],
    rows: [
      ['Naive comparisons', 'T = ababababca, P = abababca', '16 (7+1+8): 7 at shift 0, 1 at shift 1, 8 at shift 2'],
      ['Prefix function', 'P = abababca', 'pi(abababca) = [0,0,1,2,3,4,0,1]'],
      ['KMP match', 'same witness', 'KMP finds shift 2'],
      ['KMP work', 'same witness', '10 comparisons, 1 fall-back (q from 6 to 4)'],
      ['Horner hash', 'window "26", base 10, mod 101', 'h("26") = 26'],
      ['Rolling rehash', 'window "26" slides to "65" (drop 2, add 5)', '((26 - 2*10)*10 + 5) mod 101 = 65'],
      ['False-hit witness', '"362" vs "26", mod 10', '1 false hit, 0 true'],
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself: five quick questions',
    items: [
      {
        q: 'The naive scan searches T = ababababca for P = abababca. How many character comparisons does it make in total?',
        options: ['16, split as 7 + 1 + 8', '8, one full comparison of the pattern', '24, which is 3 shifts × 8 letters', '3, one per shift', '10, one per text letter'],
        answer: 0,
        explain: 'Shift 0 compares seven letters before a meets c, shift 1 fails after one comparison, and shift 2 compares all eight: 7 + 1 + 8 = 16. Option 1 counts only the successful shift, option 2 assumes every shift runs to the end, option 3 confuses shifts with comparisons, and option 4 is the KMP count, not the naive one.',
      },
      {
        q: 'Which row is the prefix function π of the pattern abababca?',
        options: ['[0, 1, 2, 3, 4, 5, 6, 7]', '[0, 0, 0, 0, 0, 0, 0, 0]', '[0, 0, 1, 2, 3, 4, 0, 1]', '[0, 0, 1, 2, 3, 4, 5, 1]', '[1, 1, 1, 1, 1, 1, 1, 1]'],
        answer: 2,
        explain: 'The pattern overlaps itself in abab, so the values climb 1, 2, 3, 4 along ababa and ababab, drop to 0 at the letter c, which no prefix ends with, and return to 1 at the final a: [0, 0, 1, 2, 3, 4, 0, 1]. Option 0 counts positions, option 1 assumes no overlap, option 3 forgets that c breaks the chain, and option 4 ignores the growing border.',
      },
      {
        q: 'KMP searches T = ababababca for P = abababca. Where is the match found, and how many fall-backs happen?',
        options: ['shift 0, with 0 fall-backs', 'shift 2, with 1 fall-back', 'shift 2, with 3 fall-backs', 'shift 1, with 1 fall-back', 'no match is found'],
        answer: 1,
        explain: 'Six letters match, the text letter a defeats the pattern letter c, and the single fall-back sends q from 6 to 4; the match then completes at shift 2. Option 0 ignores the mismatch at c, option 2 miscounts the fall-backs (there is exactly one), option 3 picks the shift that fails at once, and option 4 misses the real occurrence at shift 2.',
      },
      {
        q: 'A window of two digits reads "26" and has hash 26 in base 10 with modulus 101. It slides one place to "65": the 2 leaves and a 5 enters. What is the new hash?',
        options: ['26, because the modulus is unchanged', '11, because 65 mod 101 leaves a remainder', '60, because the 5 is not yet added', '5, the value of the entering digit', '65'],
        answer: 4,
        explain: 'Drop the leaving 2 with its tens weight: 26 − 2 × 10 = 6. Slide and add: 6 × 10 + 5 = 65, and 65 is below 101, so the clock leaves it: ((26 − 2 × 10) × 10 + 5) mod 101 = 65. Option 0 refuses to roll the window, option 1 invents a remainder, option 2 forgets the entering digit, and option 3 keeps only the newcomer.',
      },
      {
        q: 'Rabin-Karp searches the text "362" for the pattern "26" with base 10 and modulus 10. How many false hits and true hits occur?',
        options: ['0 false hits, 1 true hit', '2 false hits, 0 true hits', '1 false hit, 0 true hits', '1 false hit, 1 true hit', '0 false hits, 0 true hits'],
        answer: 2,
        explain: 'The pattern hashes to 26 mod 10 = 6. The window "36" also hashes to 6 but differs in its first letter, so it is one false hit; the window "62" hashes to 2 and is skipped. "26" never occurs, so there are 0 true hits. Option 0 trusts the hash without the letter check, option 1 also counts "62", option 3 believes the false hit is real, and option 4 overlooks the collision on "36".',
      },
    ],
  },
  { kind: 'heading', text: 'Formula Cards' },
  {
    kind: 'formula',
    name: 'Naive matching time',
    latex: 'O((n - m + 1) \\cdot m)',
    note: 'Every one of the n − m + 1 shifts may cost m comparisons. The witness spends 16 = 7 + 1 + 8.',
  },
  {
    kind: 'formula',
    name: 'Prefix function',
    latex: '\\pi[q] = \\max \\{ k \\lt q : P[0..k-1] \\text{ is a suffix of } P[0..q] \\}',
    note: 'The longest piece that is both a beginning and an ending of the pattern so far. For abababca: [0, 0, 1, 2, 3, 4, 0, 1].',
  },
  {
    kind: 'formula',
    name: 'KMP fall-back and running time',
    latex: 'q \\leftarrow \\pi[q - 1] \\quad \\text{on a mismatch}; \\qquad T(n, m) = \\Theta(n + m)',
    note: 'The pattern slides using its own overlap while the text letter stays put. The witness: 10 comparisons, 1 fall-back, match at shift 2.',
  },
  {
    kind: 'formula',
    name: 'Fingerprint by Horner\'s rule',
    latex: 'h(w) = \\Big(\\sum_{j=0}^{m-1} w[j] \\cdot b^{\\,m-1-j}\\Big) \\bmod q',
    note: 'Read the window as a base-b number and wrap it around a clock of size q. In base 10 modulo 101, h("26") = 26.',
  },
  {
    kind: 'formula',
    name: 'Rolling rehash',
    latex: 'h_{\\text{new}} = \\big(h_{\\text{old}} - w[0] \\cdot b^{\\,m-1}\\big) \\cdot b + w[m] \\pmod q',
    note: 'Drop the leaving letter with its place weight, slide, add the entering letter. From "26" to "65": ((26 − 2 × 10) × 10 + 5) mod 101 = 65.',
  },
  {
    kind: 'formula',
    name: 'Rabin-Karp time and expected false hits',
    latex: '\\text{expected } O(n + m); \\qquad \\mathbb{E}[\\text{false hits}] \\approx \\frac{n - m + 1}{q}',
    note: 'Needs a large modulus; the worst case falls back to O((n − m + 1) m). With q = 101 and a text of 10,000 letters, about 99 false hits are expected.',
  },
]
