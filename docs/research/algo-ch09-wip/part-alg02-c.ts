import type { Block } from '../../../src/data/library/types'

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
export const blocks02c: Block[] = [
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
