import type { Block } from '../../../src/data/library/types'

/* ================================================================== */
/* 9.2 STRING MATCHING: KMP AND RABIN-KARP — CS RUN 79, seat alg02.     */
/* Part A: the letter and the name, the naive scan (16 = 7 + 1 + 8 on   */
/* T = ababababca, P = abababca), the prefix function                   */
/* pi(abababca) = [0,0,1,2,3,4,0,1], the KMP walk (shift 2, 10          */
/* comparisons, 1 fall-back) and the table builder. 4 body figures.     */
/* Every number is the pin engine's (pin_check_alg9.py, section 9.2).   */
/* Born-ELI5 per amendment 17. SVG builders are module-private.         */
/* ================================================================== */

/* ---------- tiny SVG helpers (module-private) ---------- */
type Anchor = 'start' | 'middle' | 'end'
type CellKind = 't' | 'm' | 'x' | 's'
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
  if (kind === 'm') return { ch, fill: '#dcfce7', stroke: '#059669', ink: '#1e293b' }
  if (kind === 'x') return { ch, fill: '#fee2e2', stroke: '#dc2626', ink: '#1e293b' }
  return { ch, fill: '#ffffff', stroke: '#cbd5e1', ink: '#94a3b8' }
}
function cell(x: number, y: number, w: number, h: number, c: CellSpec, size = 13, sw = 1.5): string {
  return box(x, y, w, h, c.fill, c.stroke, sw) + txt(x + w / 2, y + h / 2 + size * 0.36, c.ch, c.ink, size, 'middle', 700)
}
function pillW(label: string, size = 10.5): number {
  return label.length * size * 0.62 + 14
}
function pill(x: number, y: number, label: string, fill: string, ink: string, size = 10.5): string {
  const w = pillW(label, size)
  const h = size + 10
  return box(x, y, w, h, fill, fill, 1, h / 2) + txt(x + w / 2, y + h / 2 + size * 0.36, label, ink, size, 'middle', 700)
}
function bracket(x1: number, x2: number, y: number, color: string, tick: number, dir: 1 | -1): string {
  return line(x1, y, x2, y, color, 1.5) + line(x1, y, x1, y + tick * dir, color, 1.5) + line(x2, y, x2, y + tick * dir, color, 1.5)
}

const T_WITNESS = 'ababababca'.split('')
const P_WITNESS = 'abababca'.split('')

/* ---------- Body figure 1 — the naive alignment strip (7 / 1 / 8) ---------- */
function figNaiveSvg(): string {
  const W = 560
  const H = 316
  const x0 = 70
  const cw = 34
  const ch = 30
  const top = 76
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 22, 'The naive scan: lay the pattern down, compare, slide one place, repeat', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 40, 'text T = ababababca (10 letters) and pattern P = abababca (8 letters)', '#64748b', 10, 'middle')
  out += txt(W / 2, 56, 'green = agree · red = disagree · grey = never compared', '#64748b', 10, 'middle')
  out += txt(x0 - 10, top + 20, 'text T', '#334155', 10.5, 'end', 700)
  for (let j = 0; j < T_WITNESS.length; j++) {
    out += txt(x0 + j * cw + cw / 2, top - 5, String(j), '#64748b', 9.5, 'middle')
    out += cell(x0 + j * cw, top, cw, ch, mk('t', T_WITNESS[j]))
  }
  for (let j = 0; j <= T_WITNESS.length; j++) out += line(x0 + j * cw, top + ch, x0 + j * cw, 264, '#e2e8f0', 1)
  const rows = [
    { s: 0, st: 'mmmmmmxs', n: 7, tone: '#dc2626', note: 'stops: a against c' },
    { s: 1, st: 'xsssssss', n: 1, tone: '#334155', note: 'b against a at once' },
    { s: 2, st: 'mmmmmmmm', n: 8, tone: '#059669', note: 'a match! all 8 agree' },
  ]
  rows.forEach((row, r) => {
    const y = 130 + r * 46
    out += txt(x0 - 10, y + 20, `shift ${row.s}`, '#334155', 10.5, 'end', 700)
    for (let j = 0; j < P_WITNESS.length; j++) out += cell(x0 + (row.s + j) * cw, y, cw, ch, mk(row.st[j] as CellKind, P_WITNESS[j]))
    const px = x0 + T_WITNESS.length * cw + 18
    out += pill(px, y + 3, `${row.n} comparison${row.n === 1 ? '' : 's'}`, row.tone, '#ffffff')
    out += txt(px + 4, y + 39, row.note, row.tone, 9.5, 'start')
  })
  out += txt(W / 2, 284, 'total: 7 + 1 + 8 = 16 comparisons', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 302, 'shift 2 is the only valid shift of abababca in ababababca', '#334155', 10.5, 'middle')
  return svgWrap(
    W,
    H,
    'The naive string scan on the text ababababca with the pattern abababca. At shift 0 six letters agree and the seventh comparison fails with text letter a against pattern letter c: 7 comparisons. At shift 1 the first comparison fails, b against a: 1 comparison. At shift 2 all eight letters agree: 8 comparisons and a match. The total is 7 plus 1 plus 8 equals 16 comparisons.',
    out,
  )
}

/* ---------- Body figure 2 — the self-overlap that makes the slide safe ---------- */
function figOverlapSvg(): string {
  const W = 560
  const H = 322
  const x0 = 88
  const cw = 40
  const ch = 30
  const ty = 80
  const y1 = 128
  const y2 = 222
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 22, 'Why the pattern may slide two places without losing a chance', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 40, 'the end of the six matched letters (ababab) already spells the start of the pattern (abab)', '#64748b', 10, 'middle')
  out += txt(x0 - 10, ty + 20, 'text T', '#334155', 10.5, 'end', 700)
  for (let j = 0; j < 8; j++) {
    out += cell(x0 + j * cw, ty, cw, ch, mk('t', T_WITNESS[j]))
  }
  out += bracket(x0 + 2 * cw, x0 + 6 * cw, ty - 8, '#2563eb', 6, 1)
  out += txt(x0 + 4 * cw, ty - 14, 'end of the match: abab', '#2563eb', 10, 'middle', 700)
  out += txt(x0 - 10, y1 + 20, 'P, shift 0', '#334155', 10.5, 'end', 700)
  for (let j = 0; j < 6; j++) out += cell(x0 + j * cw, y1, cw, ch, mk('m', P_WITNESS[j]))
  out += cell(x0 + 6 * cw, y1, cw, ch, mk('x', P_WITNESS[6]))
  out += txt(x0 + 7 * cw + 8, y1 + 20, 'a ≠ c: mismatch', '#dc2626', 10, 'start', 700)
  out += line(x0 + 6 * cw + cw / 2, y1 + ch, x0 + 6 * cw + cw / 2, y2 - 2, '#dc2626', 1.5, '4 3')
  out += bracket(x0, x0 + 4 * cw, y1 + ch + 10, '#7c3aed', 5, 1)
  out += txt(x0 + 2 * cw, y1 + ch + 27, 'start of the pattern: abab', '#7c3aed', 10, 'middle', 700)
  out += arrow(x0 + cw / 2, y1 + ch + 34, x0 + 2 * cw + cw / 2, y2 - 4, '#7c3aed', 2)
  out += txt(x0 + 3 * cw, 210, 'slide 2 · q: 6 → 4', '#7c3aed', 10, 'start', 700)
  out += txt(x0 - 10, y2 + 20, 'P, shift 2', '#334155', 10.5, 'end', 700)
  for (let j = 0; j < 6; j++) out += cell(x0 + (2 + j) * cw, y2, cw, ch, mk('m', P_WITNESS[j]), 13, j === 4 ? 2.5 : 1.5)
  out += txt(x0 + 8 * cw + 8, y2 + 20, 're-check: a = a', '#059669', 10, 'start', 700)
  out += txt(W / 2, 286, 'four letters (abab) match for free; the text letter a that beat c now meets a and agrees', '#334155', 10.5, 'middle')
  out += txt(W / 2, 304, 'the slide is 6 − 4 = 2 places: the largest slide that cannot skip a possible match', '#334155', 10.5, 'middle')
  return svgWrap(
    W,
    H,
    'The self-overlap of the pattern abababca. After six letters ababab match and the text letter a defeats the pattern letter c, the pattern slides two places. Its first four letters abab land on the last four matched letters abab, and its fifth letter a sits under the same text letter a and agrees. The slide is six minus four equals two places.',
    out,
  )
}

/* ---------- Body figure 3 — the prefix table as a ladder ---------- */
function figPrefixLadderSvg(): string {
  const PI = [0, 0, 1, 2, 3, 4, 0, 1]
  const W = 560
  const H = 322
  const x0 = 60
  const cw = 55
  const ch = 28
  const ty = 56
  const base = 262
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 22, 'The prefix table of abababca drawn as a ladder: bar height = π value', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 40, 'π = [0, 0, 1, 2, 3, 4, 0, 1] · bar = longest piece that is both a beginning and an ending', '#64748b', 10, 'middle')
  for (let q = 0; q < 8; q++) out += cell(x0 + q * cw, ty, cw, ch, mk('t', P_WITNESS[q]), 14)
  out += line(x0 + 6 * cw + cw / 2, ty + ch + 2, x0 + 6 * cw + cw / 2, ty + ch + 20, '#dc2626', 2)
  out += line(x0 + 6 * cw + cw / 2, ty + ch + 20, x0 + 4 * cw + cw / 2, ty + ch + 20, '#dc2626', 2)
  out += arrow(x0 + 4 * cw + cw / 2, ty + ch + 20, x0 + 4 * cw + cw / 2, ty + ch + 4, '#dc2626', 2)
  out += txt(x0 + 5 * cw + cw / 2, ty + ch + 36, 'mismatch on c: fall back to index π[5] = 4', '#dc2626', 10, 'middle', 700)
  out += line(x0 - 4, base, x0 + 8 * cw + 4, base, '#94a3b8', 1.5)
  for (let q = 0; q < 8; q++) {
    const h = PI[q] * 24 + 8
    const bx = x0 + q * cw + 10
    const bw = cw - 20
    out += box(bx, base - h, bw, h, '#dbeafe', '#2563eb', 1.5, 2)
    out += txt(bx + bw / 2, base - h - 5, String(PI[q]), q === 6 ? '#dc2626' : '#1e293b', 11, 'middle', 700)
    out += txt(x0 + q * cw + cw / 2, base + 16, `index ${q}`, '#64748b', 9.5, 'middle')
  }
  out += txt(W / 2, 296, 'a tall bar means a big overlap and a small slide; the zero under c means no overlap at all', '#334155', 10.5, 'middle')
  out += txt(W / 2, 312, 'fall-back rule: on a mismatch at pattern index q, set q = π[q − 1]', '#334155', 10.5, 'middle')
  return svgWrap(
    W,
    H,
    'The prefix function of the pattern abababca shown as a ladder of bars under the eight pattern letters. The bar heights are the values 0, 0, 1, 2, 3, 4, 0 and 1. A red arrow starts under the letter c at index 6 and points back to index 4, because a mismatch there falls back to pi of 5, which equals 4.',
    out,
  )
}

/* ---------- Body figure 4 — the KMP fall-back walk on the witness ---------- */
function figWalkSvg(): string {
  const WALK = [1, 2, 3, 4, 5, 6, 5, 6, 7, 8]
  const W = 560
  const H = 316
  const x0 = 100
  const cw = 34
  const ch = 30
  const ty = 70
  const y1 = 122
  const y2 = 190
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 22, 'The KMP walk on T = ababababca with P = abababca: one fall-back, then a match', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 40, 'green = agree · red = disagree · the text is read once, from left to right', '#64748b', 10, 'middle')
  out += txt(x0 - 10, ty + 20, 'text T', '#334155', 10.5, 'end', 700)
  for (let j = 0; j < T_WITNESS.length; j++) {
    out += txt(x0 + j * cw + cw / 2, ty - 5, String(j), '#64748b', 9.5, 'middle')
    out += cell(x0 + j * cw, ty, cw, ch, mk('t', T_WITNESS[j]))
  }
  for (let j = 0; j <= T_WITNESS.length; j++) out += line(x0 + j * cw, ty + ch, x0 + j * cw, y2 + ch, '#e2e8f0', 1)
  out += txt(x0 - 10, y1 + 20, 'q = 6 before', '#334155', 10.5, 'end', 700)
  for (let j = 0; j < 6; j++) out += cell(x0 + j * cw, y1, cw, ch, mk('m', P_WITNESS[j]))
  out += cell(x0 + 6 * cw, y1, cw, ch, mk('x', P_WITNESS[6]))
  out += txt(x0 + 8 * cw + 12, y1 + 20, 'mismatch: a ≠ c', '#dc2626', 10.5, 'start', 700)
  out += txt(x0 - 10, y2 + 20, 'q = 4 after', '#334155', 10.5, 'end', 700)
  for (let j = 0; j < 8; j++) out += cell(x0 + (2 + j) * cw, y2, cw, ch, mk('m', P_WITNESS[j]), 13, j === 4 ? 2.5 : 1.5)
  out += txt(x0 + 10 * cw + 12, y2 + 20, 'match at shift 2', '#059669', 10.5, 'start', 700)
  out += arrow(x0 + 6 * cw + cw / 2, y1 + ch + 2, x0 + 4 * cw + cw / 2, y2 - 3, '#dc2626', 2)
  out += txt(x0 + 7.2 * cw, y1 + ch + 20, 'fall-back: q = π[5] = 4', '#dc2626', 10, 'start', 700)
  out += txt(x0 - 10, 259, 'q values', '#334155', 10.5, 'end', 700)
  WALK.forEach((v, i) => {
    const label = String(v)
    const w = pillW(label)
    const fill = i === 6 ? '#fee2e2' : i === 9 ? '#dcfce7' : '#e2e8f0'
    const ink = i === 6 ? '#dc2626' : i === 9 ? '#047857' : '#1e293b'
    out += pill(x0 + i * cw + cw / 2 - w / 2, 246, label, fill, ink)
  })
  out += txt(W / 2, 286, 'the seventh text letter: q drops from 6 to 4, then the same letter a matches again (q = 5)', '#334155', 10.5, 'middle')
  out += txt(W / 2, 304, 'read the text once: 10 letters, 10 comparisons, 1 fall-back (naive scan: 16)', '#1e293b', 11, 'middle', 700)
  return svgWrap(
    W,
    H,
    'The Knuth-Morris-Pratt search on the witness text. In the before row six pattern letters match and the text letter a defeats the pattern letter c, so q equals 6. The pattern falls back to q equals 4 and slides two places. In the after row the same text letter a meets the pattern letter a and agrees, and the match completes at shift 2. A row of pills shows q after each of the ten text letters: 1, 2, 3, 4, 5, 6, 5, 6, 7 and 8.',
    out,
  )
}

/* ---------- Part A blocks ---------- */
export const blocks02a: Block[] = [
  {
    kind: 'para',
    text: 'Imagine a long letter from a friend. You want to find one name in it: *Anaya*. You could read the letter once, slowly, with your finger under every word. That works for one page. Now imagine a thousand pages. Or a million letters of DNA. Your finger needs a smarter way to move. This lesson builds two smarter ways.',
  },
  {
    kind: 'para',
    text: 'Here is the home picture. The letter is a long row of beads. The name is a short row of beads. You slide the short row along the long row, one bead at a time, and check whether the beads line up. Finding a word inside a longer word is called **string matching**. A string is just a row of letters. Matching means finding every place where the short row hides inside the long row.',
  },
  {
    kind: 'para',
    text: 'Let us name the pieces, gently. The long row is the **text** $T$. It has $n$ letters. The short row is the **pattern** $P$. It has $m$ letters, and $m \\le n$. A **shift** $s$ is a place where we lay the pattern down. The shift is **valid** when every pattern letter agrees with the text letter under it. Our job is to list all the valid shifts.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Valid shift (the string-matching problem)',
    text: 'A pattern $P$ is said to occur with shift $s$ in text $T$ if $T[s + j] = P[j]$ for every $j$ from $0$ to $m - 1$; such an $s$ is called a valid shift. The string-matching problem is the problem of finding all valid shifts of $P$ in $T$. In five-year-old words: the stencil fits at this spot because every letter of the stencil matches the letter underneath. We want every spot where it fits.',
  },
  { kind: 'heading', text: 'The Naive Scan: Slide, Check, Slide Again' },
  {
    kind: 'para',
    text: 'The first tool is the honest one. Lay the pattern at shift 0. Compare letter by letter from the left. Stop at the first disagreement. Slide one place. Start again from the pattern\'s first letter. This is the **naive string-matching algorithm**. Naive means simple and a little innocent: the moment it slides, it forgets everything it just learned.',
  },
  {
    kind: 'algorithm',
    title: 'Naive string matcher',
    lines: [
      { code: 'for s = 0 to n − m:', note: 'try every shift, one place at a time' },
      { code: '    j = 0', note: 'begin at the first letter of the pattern' },
      { code: '    while j < m and T[s + j] == P[j]:', note: 'keep going while the letters agree' },
      { code: '        j = j + 1', note: 'one more letter matched at this shift' },
      { code: '    if j == m: report shift s', note: 'all m letters agreed, so s is valid' },
    ],
    note: 'The loop over j restarts at 0 for every shift. Nothing is remembered from one shift to the next.',
  },
  {
    kind: 'para',
    text: 'Let us watch it on our witness. The text is $T = \\texttt{ababababca}$, ten letters. The pattern is $P = \\texttt{abababca}$, eight letters. Ten letters minus eight letters, plus one, leaves three shifts to try: 0, 1 and 2. Look at the figure first. Then read the count beside each row.',
  },
  {
    kind: 'figure',
    caption:
      'The naive scan on T = ababababca with P = abababca. Green cells agree, red cells disagree, and grey cells are never compared. Shift 0 compares 7 letters and stops with text letter a against pattern letter c. Shift 1 fails at once after 1 comparison. Shift 2 matches all 8 letters. The total is 7 + 1 + 8 = 16 comparisons.',
    svg: figNaiveSvg(),
  },
  {
    kind: 'example',
    title: 'Naive scan on the witness: 16 comparisons',
    steps: [
      'Sol. Lay the pattern at shift 0. Six letters agree: a, b, a, b, a, b. The seventh pattern letter is c, and the text has a there. So the scan stops after 7 comparisons.',
      'Now, slide one place to shift 1. The pattern begins with a, but the text has b in that spot. One comparison, and this shift is dead.',
      'So, slide to shift 2. This time all 8 letters agree: abababca sits under abababca. The scan spends 8 comparisons and reports shift 2.',
      'Hence the naive scan makes 7 + 1 + 8 = 16 comparisons and finds the pattern once, at shift 2.',
    ],
    answer: '16 comparisons (7 + 1 + 8); the pattern occurs at shift 2',
  },
  {
    kind: 'equation',
    latex: '\\text{naive comparisons} \\le (n - m + 1) \\cdot m',
    note: 'Every one of the n − m + 1 shifts may need all m comparisons before it fails. On the witness this ceiling is 3 × 8 = 24. The honest count was 16, because two shifts gave up early.',
  },
  {
    kind: 'para',
    text: 'When does the honest tool turn slow? Picture ten red beads in a row. The pattern is red, red, blue. Every shift compares all three beads before the blue fails. Eight shifts, three comparisons each: 24 comparisons for a ten-letter text. Now make the text a million letters and the pattern a thousand. The work grows to about a thousand million comparisons. That is far too much for a tool that only reads once.',
  },
  {
    kind: 'para',
    text: 'The waste has a shape. At shift 0 the scan compared six letters and learned that the text reads ababab right there. Then it threw the lesson away and slid a single place. Could it not slide further? Could it not remember? Yes to both. Remembering is the whole idea of the next tool.',
  },
  { kind: 'heading', text: 'Remembering the Match: The Prefix Function' },
  {
    kind: 'para',
    text: 'Here is the trick in home words. You are copying a friend\'s bracelet pattern onto a long thread. You have matched six beads when a bead refuses to fit. You could move one bead along and start over. Or you could look at the six beads you already matched and ask a clever question. Does the end of what I matched look like the beginning of my pattern? If it does, you may slide the pattern forward until its beginning sits under that matching end. Nothing is lost.',
  },
  {
    kind: 'para',
    text: 'Why is nothing lost? The letters you skip past were never going to start a match. Look at our pattern, abababca. It begins with abab. The six matched letters, ababab, end with abab. So the pattern may slide two places. Its first four letters, abab, land on the last four matched letters, abab. Those four match for free. Then the pattern\'s fifth letter, a, meets the text letter a that beat the c. This time the letter agrees.',
  },
  {
    kind: 'figure',
    caption:
      'Why sliding by two is safe. The six matched letters ababab end with abab, and the pattern begins with abab. Sliding the pattern two places puts its beginning under the matching end. Four letters match for free, and the text letter a that defeated c now meets a and agrees. The slide equals 6 − 4 = 2 places.',
    svg: figOverlapSvg(),
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Prefix function (the failure function)',
    text: 'The prefix function $\\pi$ of a pattern $P$ is defined by $\\pi[q] = \\max \\{ k \\lt q : P[0..k-1] \\text{ is a suffix of } P[0..q] \\}$ for $q = 0, 1, \\ldots, m-1$. In five-year-old words: $\\pi[q]$ is the length of the longest piece that is both the beginning of the pattern and the ending of the part that ends at letter $q$. It tells you how much of the pattern still fits after a slide. By convention $\\pi[0] = 0$.',
  },
  {
    kind: 'para',
    text: 'Many books call $\\pi$ the **failure function**, because it says what to do when a letter fails. We prefer a friendlier name: the *how far can I slide without losing a chance* table. A large value means a large overlap, so a small slide. A zero means no overlap at all. Then the pattern must slide until its very first letter stands under the text letter that failed.',
  },
  {
    kind: 'para',
    text: 'For our pattern abababca the table reads $\\pi = [0, 0, 1, 2, 3, 4, 0, 1]$. Read it slowly, one letter at a time. The first entry is always 0. The second letter, b, does not begin the pattern, so 0 again. The third letter, a, does begin it: the piece a is both a start and an ending, so 1. Then come ab, aba and abab, and the ladder climbs 2, 3, 4. The seventh letter, c, is a stranger. No beginning of the pattern ends with c, so 0. The last letter, a, brings back the one-letter overlap, so 1.',
  },
  {
    kind: 'figure',
    caption:
      'The prefix table of abababca drawn as a ladder. Under each pattern letter stands a bar as tall as its π value: [0, 0, 1, 2, 3, 4, 0, 1]. The red arrow shows the witness fall-back. A mismatch on the letter c at index 6 sends the pattern back to index π[5] = 4, which is a slide of two places.',
    svg: figPrefixLadderSvg(),
  },
  { kind: 'heading', text: 'The Search That Never Looks Back' },
  {
    kind: 'para',
    text: 'The search keeps one number, $q$: how many pattern letters are matched right now. Read the text from left to right, one letter at a time, and never go back. If the text letter equals $P[q]$, add one to $q$. If it does not, and $q$ is positive, fall back: set $q = \\pi[q-1]$ and try the same text letter again. If $q$ is zero and the letters disagree, simply move on. When $q$ reaches $m$, the whole pattern is matched. It sits at shift $i - m + 1$. Report it, set $q = \\pi[m-1]$, and keep going.',
  },
  {
    kind: 'algorithm',
    title: 'KMP search (after Knuth, Morris and Pratt)',
    lines: [
      { code: 'q = 0', note: 'no pattern letters matched yet' },
      { code: 'for i = 0 to n − 1:', note: 'read each text letter once; the text pointer never goes back' },
      { code: '    while q > 0 and T[i] ≠ P[q]: q = π[q − 1]', note: 'fall back along the pattern\'s own overlap' },
      { code: '    if T[i] == P[q]: q = q + 1', note: 'a letter agrees, so one more letter is matched' },
      { code: '    if q == m: report shift i − m + 1;  q = π[m − 1]', note: 'a full match; keep the overlap and continue' },
    ],
    note: 'Invariant: q is always the length of the longest pattern prefix that matches the text letters ending at position i. Falling back through π visits every shorter candidate, so no possible match is skipped.',
  },
  {
    kind: 'figure',
    caption:
      'The KMP walk on the witness. Before: six letters match and the text letter a defeats the pattern letter c. The fall-back sends q from 6 to 4, which slides the pattern two places. After: the same text letter a meets the pattern letter a and agrees, and the match completes at shift 2. The pill row shows q after each text letter: 1, 2, 3, 4, 5, 6, 5, 6, 7, 8.',
    svg: figWalkSvg(),
  },
  {
    kind: 'example',
    title: 'KMP on the witness: 10 comparisons, 1 fall-back',
    steps: [
      'Sol. Read the text letters a, b, a, b, a, b. Each one agrees with the pattern, so q climbs 1, 2, 3, 4, 5, 6. That is six comparisons.',
      'Now, the seventh text letter is a, and the pattern letter at index 6 is c. They disagree, so the pattern falls back: q becomes π[5] = 4. That is the one and only fall-back.',
      'So, the same text letter a is tried against the pattern letter at index 4, which is a. It agrees, and q becomes 5. Then b, c and a agree in turn, and q reaches 8, the full pattern.',
      'Hence KMP finds abababca at shift 2 with 10 comparisons and 1 fall-back, against 16 comparisons for the naive scan.',
    ],
    answer: 'shift 2 found; 10 comparisons; 1 fall-back (the naive scan needed 16)',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'An honest word about counting',
    text: 'Our engine charges one comparison per text letter: ten letters, so 10 comparisons. After a fall-back the same text letter is tried again against a different pattern letter, and our engine counts that re-try inside the same step. If you count the re-try as a comparison of its own, the witness costs 11. Either way the story is the same: the text is read once, and the total stays below two comparisons per text letter.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'Linear time, guaranteed',
    text: 'KMP computes the prefix function in $\\Theta(m)$ time and scans the text in $\\Theta(n)$ time, whatever the letters are. The total is $\\Theta(n + m)$, and the text pointer never moves backwards. In five-year-old words: however sneaky the letter is, you read it once, and you slide the stencil without starting over.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The invariant in one sentence',
    text: 'At every moment, $q$ is the length of the longest prefix of the pattern that matches the text letters ending at the current position. Every shorter candidate start is still on the table, and following $\\pi$ from $q$ visits them one by one. That is why a fall-back never skips a possible match, and why the text never needs a second reading.',
  },
  { kind: 'heading', text: 'Building the Table: The Pattern Searches Itself' },
  {
    kind: 'para',
    text: 'One question is left. Where does the table come from? Here is the lovely answer: the pattern searches itself. Run the same KMP search with the pattern playing both roles. The text is abababca. The pattern is also abababca. When letter $q$ of the text agrees with letter $k$ of the pattern, the overlap grows by one, and $\\pi[q] = k$. When they disagree, fall back using the entries you have already written. The table fills from left to right, and each entry needs only the entries before it.',
  },
  {
    kind: 'algorithm',
    title: 'Computing the prefix function',
    lines: [
      { code: 'π[0] = 0;  k = 0', note: 'the first letter has no proper overlap' },
      { code: 'for q = 1 to m − 1:', note: 'extend the known overlap one letter at a time' },
      { code: '    while k > 0 and P[q] ≠ P[k]: k = π[k − 1]', note: 'shorten the overlap until the letters agree' },
      { code: '    if P[q] == P[k]: k = k + 1', note: 'the overlap grows by one letter' },
      { code: '    π[q] = k', note: 'record the length of the overlap ending at q' },
    ],
    note: 'The same fall-back rule runs here, with the pattern as its own text. The work is Θ(m): k grows at most m times and so can fall back at most m times.',
  },
  {
    kind: 'para',
    text: 'Try the two interesting letters of abababca. At the sixth letter, b, the overlap before it is aba, three letters long. Compare that b with the pattern\'s fourth letter, which is also b. They agree, so the overlap becomes abab, and $\\pi[5] = 4$. At the seventh letter, c, the overlap is abab. Shorten it step by step: ab does not help, a does not help. The overlap is empty, so $\\pi[6] = 0$. The last letter, a, starts the pattern again, so $\\pi[7] = 1$. The table is done, and it cost no more than a careful reading of eight letters.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'Text $T$', def: 'The long string of $n$ letters that we search in. KMP reads it exactly once, from left to right.' },
      { term: 'Pattern $P$', def: 'The short string of $m$ letters that we want to find. Its self-overlap is what the prefix table records.' },
      { term: 'Valid shift', def: 'A shift $s$ where every pattern letter agrees with the text letter beneath it. On our witness the only valid shift is 2.' },
      { term: 'Prefix function $\\pi$', def: 'For each pattern position, the length of the longest piece that is both a beginning and an ending of the pattern so far: [0, 0, 1, 2, 3, 4, 0, 1] for abababca.' },
      { term: 'Fall-back', def: 'The move $q \\leftarrow \\pi[q-1]$ after a mismatch. The pattern slides forward while the text letter stays put. The witness needs exactly 1 fall-back.' },
      { term: 'Border', def: 'A piece that is both a proper prefix and a suffix of a string. $\\pi[q]$ is the length of the longest border of $P[0..q]$.' },
    ],
  },
]
