}

let blocks02a: Block[]
{ // seat 02 part a (CS RUN 79 swarm)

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
blocks02a = [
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
}

let blocks02b: Block[]
{ // seat 02 part b (CS RUN 79 swarm)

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
blocks02b = [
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
}

let blocks02c: Block[]
{ // seat 02 part c (CS RUN 79 swarm)

/* ================================================================== */
/* 9.2 STRING MATCHING: KMP AND RABIN-KARP — CS RUN 79, seat alg02.     */
/* Part C: the exercises block, 4 / 4 / 4 (L1 / L2 / L3), every         */
/* solution a Sol. / Now, / So, / Hence chain. 3 solution figures: the  */
/* rehash arithmetic (drop 2, add 5 -> 65), the pi-table construction   */
/* walk for abababca = [0,0,1,2,3,4,0,1], the slide-candidate strip.    */
/* Own witnesses, all verified with the pin engine's own functions:     */
/* naive aaaaa/aab = 3+3+3 = 9; KMP on abababcabababca -> shifts 0, 7   */
/* with 0 fall-backs; RK on 31415926535 vs 26 (mod 101) -> shift 6,     */
/* 0 false; RK on 3626 vs 26 (mod 10) -> 1 false, 1 true; naive on      */
/* a*10 vs aab = 24, pi(aab) = [0,1,0], 8 fall-backs; h(314) = 11,      */
/* h(141) = 40; expected false hits 9993/101 ~ 99.                      */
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
function cell(x: number, y: number, w: number, h: number, c: CellSpec, size = 13): string {
  return box(x, y, w, h, c.fill, c.stroke, 1.5, 3) + txt(x + w / 2, y + h / 2 + size * 0.36, c.ch, c.ink, size, 'middle', 700)
}
function pillW(label: string, size = 10.5): number {
  return label.length * size * 0.62 + 14
}
function pill(x: number, y: number, label: string, fill: string, ink: string, size = 10.5): string {
  const w = pillW(label, size)
  const h = size + 10
  return box(x, y, w, h, fill, fill, 1, h / 2) + txt(x + w / 2, y + h / 2 + size * 0.36, label, ink, size, 'middle', 700)
}

/* ---------- Solution figure 1 — the rehash arithmetic (drop 2, add 5 -> 65) ---------- */
function solRehashSvg(): string {
  const W = 560
  const H = 246
  const rows: Array<[string, string, string, string]> = [
    ['old window "26"', 'h = 26', '#dbeafe', '#2563eb'],
    ['drop the 2: subtract 2 × 10', '26 − 20 = 6', '#fee2e2', '#dc2626'],
    ['slide one place: multiply by 10', '6 × 10 = 60', '#fef9c3', '#94a3b8'],
    ['add the entering 5', '60 + 5 = 65', '#dcfce7', '#059669'],
    ['wrap round the clock: mod 101', '65 mod 101 = 65', '#dbeafe', '#2563eb'],
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 22, 'Rolling the hash from "26" to "65": drop, slide, add, wrap', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 40, 'window length 2 · base 10 · modulus 101 · the leaving digit weighs 10', '#64748b', 10, 'middle')
  rows.forEach((r, i) => {
    const y = 56 + i * 36
    out += txt(36, y + 18, r[0], '#334155', 10.5, 'start')
    out += arrow(262, y + 13, 296, y + 13, '#64748b', 1.5)
    out += box(304, y, 150, 26, r[2], r[3], 1.5, 5)
    out += txt(379, y + 18, r[1], '#1e293b', 11.5, 'middle', 700)
    if (i < rows.length - 1) out += line(379, y + 26, 379, y + 36, '#94a3b8', 1.5)
  })
  out += txt(474, 56 + 4 * 36 + 18, '= h("65")', '#7c3aed', 11.5, 'start', 700)
  out += txt(W / 2, 238, 'four moves: one subtraction, one multiplication, one addition, one mod; no letter compared', '#334155', 10.5, 'middle')
  return svgWrap(
    W,
    H,
    'The rolling rehash arithmetic as a ladder. Start from the hash 26 of the window 26. Drop the leaving 2 with its weight: 26 minus 20 is 6. Slide: 6 times 10 is 60. Add the entering 5: 65. Wrap round the clock of 101: 65 stays 65, which is the hash of the window 65.',
    out,
  )
}

/* ---------- Solution figure 2 — the pi-table construction walk ---------- */
function solPiWalkSvg(): string {
  const P = 'abababca'.split('')
  const PI = [0, 0, 1, 2, 3, 4, 0, 1]
  const W = 560
  const H = 376
  const x0 = 76
  const cw = 32
  const ch = 16
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 22, 'Building the table: the pattern abababca searches itself, one letter at a time', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 40, 'the small row above each line is the pattern\'s beginning slid over its own ending', '#64748b', 10, 'middle')
  out += txt(W / 2, 54, 'green = agree · red = no overlap · "both" = ending of the line and beginning of the pattern', '#64748b', 10, 'middle')
  const notes: Record<number, string> = {
    1: 'π[1] = 0 · b starts nothing',
    2: 'π[2] = 1 · "a" is both',
    3: 'π[3] = 2 · "ab" is both',
    4: 'π[4] = 3 · "aba" is both',
    5: 'π[5] = 4 · "abab" is both',
    6: 'π[6] = 0 · c starts nothing',
    7: 'π[7] = 1 · "a" is both',
  }
  for (let q = 1; q < 8; q++) {
    const yb = 90 + (q - 1) * 40
    const yt = yb - 19
    const k = PI[q]
    out += txt(x0 - 8, yb + 12, `q = ${q}`, '#334155', 10.5, 'end', 700)
    for (let j = 0; j <= q; j++) {
      const inSuffix = k > 0 && j >= q + 1 - k
      out += cell(x0 + j * cw, yb, cw, ch, mk(inSuffix ? 'g' : j === q && k === 0 ? 'x' : 't', P[j]), 11.5)
    }
    if (k > 0) {
      for (let j = 0; j < k; j++) out += cell(x0 + (q + 1 - k + j) * cw, yt, cw, ch, mk('g', P[j]), 11.5)
    }
    const lx = x0 + 8 * cw + 14
    out += txt(lx, yb + 12, notes[q], q === 6 ? '#dc2626' : '#1e293b', 10.5, 'start', 700)
  }
  out += txt(W / 2, 366, 'with π[0] = 0 first, the right column reads [0, 0, 1, 2, 3, 4, 0, 1]', '#7c3aed', 11, 'middle', 700)
  return svgWrap(
    W,
    H,
    'The construction of the prefix table for the pattern abababca. Each line shows the pattern read up to letter q, with the ending that matches a beginning coloured green and the matching beginning drawn as a small row above it. The values down the right column are pi 1 equals 0, pi 2 equals 1, pi 3 equals 2, pi 4 equals 3, pi 5 equals 4, pi 6 equals 0 and pi 7 equals 1. With pi 0 equal to 0 the table is 0, 0, 1, 2, 3, 4, 0, 1.',
    out,
  )
}

/* ---------- Solution figure 3 — the slide candidates (1, 2, 3) ---------- */
function solSlideSvg(): string {
  const T = 'abababab'.split('')
  const P = 'ababab'.split('')
  const W = 560
  const H = 312
  const x0 = 100
  const cw = 34
  const ch = 28
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 22, 'After six matched letters ababab and a mismatch on c: which slide is safe?', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 40, 'the pattern ababab is laid under the already matched text letters at slides 1, 2 and 3', '#64748b', 10, 'middle')
  out += txt(x0 - 10, 82, 'text T', '#334155', 10.5, 'end', 700)
  for (let j = 0; j < 8; j++) out += cell(x0 + j * cw, 62, cw, ch, mk('t', T[j]))
  const rows: Array<{ s: number; ok: boolean; note: string }> = [
    { s: 1, ok: false, note: 'unsafe: a meets b' },
    { s: 2, ok: true, note: 'safe: 4 letters agree' },
    { s: 3, ok: false, note: 'unsafe: a meets b' },
  ]
  rows.forEach((row, r) => {
    const y = 112 + r * 56
    out += txt(x0 - 10, y + 19, `slide ${row.s}`, '#334155', 10.5, 'end', 700)
    for (let j = 0; j < 6; j++) {
      const agree = P[j] === T[row.s + j]
      out += cell(x0 + (row.s + j) * cw, y, cw, ch, mk(agree ? 'g' : 'x', P[j]))
    }
    out += txt(x0 + 9 * cw + 12, y + 19, row.note, row.ok ? '#059669' : '#dc2626', 10.5, 'start', 700)
  })
  out += txt(W / 2, 290, 'the ending abab of the match is the pattern\'s beginning: slide 2 keeps four letters', '#334155', 10.5, 'middle')
  out += txt(W / 2, 306, 'the table says the same thing: q = 6 falls back to π[5] = 4, a slide of 2', '#7c3aed', 11, 'middle', 700)
  return svgWrap(
    W,
    H,
    'Three candidate slides of the pattern ababab under the matched text letters abababab. A slide of 1 fails at once because the pattern letter a meets the text letter b. A slide of 2 is safe: the four letters abab agree and the pattern letter a meets the text letter a. A slide of 3 fails again, a against b, and would skip the match found at a slide of 2.',
    out,
  )
}

/* ---------- Part C blocks: the exercises ---------- */
blocks02c = [
  {
    kind: 'exercises',
    title: 'Exercises: string matching with KMP and Rabin-Karp',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'A row of five beads reads aaaaa. The pattern is aab. Run the naive scan by hand. How many comparisons does each shift cost, and what is the total?',
            solution: [
              'Sol. Lay the pattern at shift 0. The first two letters agree, a and a. The third pattern letter is b, and the text has a. So this shift costs 3 comparisons.',
              'Now, slide to shift 1 and then to shift 2. Each time the same thing happens: two agreements, then a against b. Each shift costs 3 comparisons.',
              'So, a text of 5 letters and a pattern of 3 letters leave 5 − 3 + 1 = 3 shifts, and each costs 3 comparisons.',
              'Hence the total is 3 + 3 + 3 = 9 comparisons, and the pattern never occurs.',
            ],
            answer: '9 comparisons (3 + 3 + 3); aab does not occur in aaaaa',
          },
          {
            q: 'The prefix table of abababca is [0, 0, 1, 2, 3, 4, 0, 1]. During a search, a mismatch happens on the pattern letter c at index 6, after six letters matched. To which index does the pattern fall back, and how far does it slide?',
            solution: [
              'Sol. A mismatch at pattern index q falls back to index π[q − 1]. Here q = 6, because c sits at index 6.',
              'Now, read the table: π[5] = 4. The pattern falls back to index 4.',
              'So, the matched count drops from 6 letters to 4 letters, and the pattern slides 6 − 4 = 2 places.',
              'Hence the fall-back goes to index 4, a slide of 2 places, and the text letter that beat c is tried against the pattern letter a.',
            ],
            answer: 'fall back to index π[5] = 4; the pattern slides 2 places',
          },
          {
            q: 'Compute the fingerprint of the window "65" directly with Horner\'s rule, base 10, modulus 101. Then say what this tells you about the rolling rehash from "26" to "65" in this lesson.',
            solution: [
              'Sol. Start with h = 0 and read the first digit: h = 0 × 10 + 6 = 6.',
              'Now, read the second digit: h = 6 × 10 + 5 = 65.',
              'So, wrap the number round the clock: 65 mod 101 = 65, because 65 is smaller than 101.',
              'Hence h("65") = 65, which is exactly the number the rolling rehash produced when it dropped the 2 and added the 5.',
            ],
            answer: 'h("65") = 65, the same value the rolling rehash gave',
          },
          {
            q: 'A window of two digits reads "26" and has hash 26 in base 10 with modulus 101. The window slides one place: the 2 leaves, a 5 enters, and the window reads "65". Use the rolling rehash to find the new hash.',
            solution: [
              'Sol. The window has length 2, so the leaving digit sat in the tens place. Its weight is 10, and it carries away 2 × 10 = 20.',
              'Now, subtract: 26 − 20 = 6. What is left is the 6.',
              'So, slide one place and add the newcomer: 6 × 10 = 60, and then 60 + 5 = 65.',
              'Hence the new hash is ((26 − 2 × 10) × 10 + 5) mod 101 = 65.',
            ],
            answer: '((26 − 2 × 10) × 10 + 5) mod 101 = 65',
            figures: [
              {
                caption: 'The rehash arithmetic as a ladder: drop the 2 (26 − 20 = 6), slide (6 × 10 = 60), add the 5 (65), wrap round the clock of 101 (still 65).',
                svg: solRehashSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Build the prefix function of the pattern abababca letter by letter, using the rule that the pattern searches itself. Write the full table.',
            solution: [
              'Sol. Start with π[0] = 0 and no overlap. At the second letter, b, compare with the first letter, a: they differ, so π[1] = 0.',
              'Now, the third letter, a, agrees with the first letter, so the overlap is a and π[2] = 1. The next three letters, b, a, b, each extend the overlap: π[3] = 2, π[4] = 3, π[5] = 4.',
              'So, at the seventh letter, c, shorten the overlap abab step by step: ab fails, a fails, nothing is left, so π[6] = 0.',
              'Hence the last letter, a, matches the first letter again, π[7] = 1, and the table is [0, 0, 1, 2, 3, 4, 0, 1].',
            ],
            answer: 'π(abababca) = [0, 0, 1, 2, 3, 4, 0, 1]',
            figures: [
              {
                caption: 'The table built letter by letter: the green ending of each line matches a beginning of the pattern, drawn as the small row above it. The right column reads 0, 1, 2, 3, 4, 0, 1 after π[0] = 0.',
                svg: solPiWalkSvg(),
              },
            ],
          },
          {
            q: 'Run KMP with the pattern abababca and its table [0, 0, 1, 2, 3, 4, 0, 1] on the text abababcabababca (15 letters). Where does the pattern occur, and how many fall-backs happen?',
            solution: [
              'Sol. Read the first eight letters, abababca. Every letter agrees, so q reaches 8 and a match is reported at shift 8 − 8 = 0.',
              'Now, keep the overlap after the hit: q = π[7] = 1. The ninth text letter is b, and it agrees with the pattern\'s second letter, so q becomes 2.',
              'So, each of the next six letters, a, b, a, b, c, a, extends the match, and q climbs 3, 4, 5, 6, 7, 8. A second match is reported at shift 15 − 8 = 7.',
              'Hence the pattern occurs at shifts 0 and 7 with 0 fall-backs: no text letter ever disagreed with the pattern.',
            ],
            answer: 'shifts 0 and 7; 0 fall-backs',
          },
          {
            q: 'Use Rabin-Karp with base 10 and modulus 101 to search the text 31415926535 for the pattern 26. List the fingerprint of every window, and say where the pattern occurs and how many false hits there are.',
            solution: [
              'Sol. The pattern has fingerprint h("26") = 26. A window of two digits is simply its value, because every two-digit number is below 101.',
              'Now, read the windows in order: 31, 14, 41, 15, 59, 92, 26, 65, 53, 35. Their fingerprints are 31, 14, 41, 15, 59, 92, 26, 65, 53 and 35.',
              'So, only the seventh window, 26, has the fingerprint 26. Its letters are checked and they agree, so it is a true hit at shift 6.',
              'Hence "26" occurs once, at shift 6, and there are 0 false hits: no other window shares the fingerprint.',
            ],
            answer: 'one true hit at shift 6; 0 false hits',
          },
          {
            q: 'Rabin-Karp searches the text 3626 for the pattern 26 with base 10 and modulus 10. Find the fingerprint of each window. Count the false hits and the true hits.',
            solution: [
              'Sol. The pattern has fingerprint h("26") = 26 mod 10 = 6.',
              'Now, the windows are 36, 62 and 26, with fingerprints 6, 2 and 6. The first and the third window match the pattern\'s number.',
              'So, the first window, 36, is compared letter by letter: 3 is not 2, so it is a false hit. The third window, 26, agrees in both letters, so it is a true hit at shift 2.',
              'Hence the text 3626 gives 1 false hit and 1 true hit.',
            ],
            answer: '1 false hit (window "36") and 1 true hit (shift 2)',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Six letters of the text ababababca have matched the first six letters of abababca, and the text letter a at index 6 defeats the pattern letter c. A slide of 1, 2 or 3 places is proposed. Check each slide against the already matched letters. Which is the first safe slide, and how does it agree with the prefix table?',
            solution: [
              'Sol. Try a slide of 1. The pattern\'s first letter, a, would sit under the text\'s second letter, b. They disagree, so a slide of 1 cannot match.',
              'Now, try a slide of 2. The pattern\'s first four letters, abab, sit under the matched letters abab, and the pattern\'s fifth letter, a, sits under the text letter a that defeated c. Everything agrees, so the slide of 2 is safe.',
              'So, a slide of 3 is unsafe and too far: its first letter, a, would sit under the text letter b, and it would also skip the match that begins at a slide of 2.',
              'Hence the first safe slide is 2 places, which is exactly what the table says: fall back from index 6 to π[5] = 4, a drop of 2.',
            ],
            answer: 'the first safe slide is 2 places; it matches the fall-back q = 6 to π[5] = 4',
            figures: [
              {
                caption: 'The three candidate slides under the matched letters abababab. Slides 1 and 3 fail at their first letter, a against b. Slide 2 keeps four matched letters and wins.',
                svg: solSlideSvg(),
              },
            ],
          },
          {
            q: 'Take the text aaaaaaaaaa (ten letters a) and the pattern aab. How many comparisons does the naive scan make? Then build the prefix table of aab and run KMP: how many fall-backs occur, and is the pattern found?',
            solution: [
              'Sol. The naive scan tries 10 − 3 + 1 = 8 shifts. At every shift two letters a agree and the third fails, a against b. So each shift costs 3 comparisons, and the total is 8 × 3 = 24.',
              'Now, build the table for aab: the second letter a matches the first, so π[1] = 1, and the third letter b matches no beginning, so π = [0, 1, 0].',
              'So, run KMP: the first two letters a, a match and q becomes 2. Each later text letter a defeats the pattern letter b at index 2, so the pattern falls back to π[1] = 1, and the same letter a then matches the pattern\'s second letter, returning q to 2.',
              'Hence KMP makes 8 fall-backs, one for each text letter at indices 2 to 9, finds no match, and still reads each text letter only once.',
            ],
            answer: 'naive: 24 comparisons; KMP: π(aab) = [0, 1, 0], 8 fall-backs, no match',
          },
          {
            q: 'A window of three digits reads 314 in base 10 with modulus 101, so its hash is 11. The window slides to 141. Compute the new hash with the rolling rehash, taking care with the negative remainder, and check it with Horner\'s rule.',
            solution: [
              'Sol. The leaving digit is 3 and the window has length 3, so its weight is 100. The leaving amount is 3 × 100 = 300.',
              'Now, subtract: 11 − 300 = −289. The value is negative, so add the modulus until it lands between 0 and 100: −289 + 101 + 101 + 101 = 14.',
              'So, slide and add the entering digit 1: 14 × 10 + 1 = 141, and 141 mod 101 = 40.',
              'Hence h("141") = ((11 − 3 × 100) × 10 + 1) mod 101 = 40, and Horner\'s rule agrees: 141 mod 101 = 40.',
            ],
            answer: 'h("141") = ((11 − 3 × 100) × 10 + 1) mod 101 = 40',
          },
          {
            q: 'A text of 10,000 letters is searched for a pattern of 8 letters with Rabin-Karp, base 10, modulus q = 101. About how many false hits are expected if remainders behave like random draws? How many letter comparisons do they cost, and how does that compare with the naive scan\'s ceiling?',
            solution: [
              'Sol. The number of windows is n − m + 1 = 10,000 − 8 + 1 = 9,993.',
              'Now, each window has about a 1/q chance of sharing the pattern\'s fingerprint by accident, so the expected number of false hits is about 9,993 / 101, which is close to 99.',
              'So, each false hit costs one letter-by-letter check of 8 letters: about 99 × 8 = 792 wasted comparisons in all.',
              'Hence about 99 false hits are expected, costing roughly 792 comparisons, against a naive ceiling of 9,993 × 8 = 79,944 comparisons.',
            ],
            answer: 'about 99 false hits, roughly 792 wasted comparisons, against a naive ceiling of 79,944',
          },
        ],
      },
    ],
  },
]
