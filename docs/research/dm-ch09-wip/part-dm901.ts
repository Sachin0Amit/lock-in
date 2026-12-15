import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* part-dm901.ts — DM RUN 9 seat 9.1 'Languages and Grammars'.         */
/* Engine pins (scripts/pins_dm9.py, dm901 section — 38/38 ALL GREEN) */
/* honoured throughout: the grammar G1 S -> 0S1 | 01 deriving         */
/* 0ⁿ1ⁿ — 01, 0011, 000111 — with the derivation census (n = 3     */
/* takes S -> 0S1 exactly 2 times then the base S -> 01 once — 3      */
/* steps, 6 symbols) and the UNIQUE parse per n; G1's language NOT    */
/* regular (the pumping lemma's classic target, named); G2            */
/* S -> aSb | bSa | SS | epsilon deriving the balanced world — ab,     */
/* ba, abab, abba, baab, baba, aabb, bbaa all engine-enumerated, aa,   */
/* bb, aba, abb refused; the Chomsky hierarchy type 0 phrase-         */
/* structure, type 1 context-sensitive, type 2 context-free (G1 AND    */
/* G2 both), type 3 regular — the strict inclusions with the witness   */
/* pair (0ⁿ1ⁿ context-free not regular; aⁿbⁿcⁿ context-       */
/* sensitive not context-free, named forward); the regular register   */
/* 0*1* with its type-3 grammar S -> 0S | T, T -> 1T | epsilon; the   */
/* grammar-automaton bridge named (each type pairs with a machine      */
/* class — 9.2-9.3); ambiguity named (two parse trees for one         */
/* string — the compiler's warning).                                  */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the ch-9 register hues; consts named dm901c / f901  */
/* — the cross-seat collision law)                                     */
/* ------------------------------------------------------------------ */
const dm901c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the register
  teal: '#0d9488', // vivid teal — secondary structure, the machine
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, verdicts, traced walks
  red: '#dc2626', // vivid red — warnings, the honest limits
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // amber-200 separators
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f901 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm901 SVG helpers (plain text only — no carets, minus is U+2212;    */
/* the halo variant strokes white BEHIND the glyph via paint-order)    */
/* ------------------------------------------------------------------ */
const dm901Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm901c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f901}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm901Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm901c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f901}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm901c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm901Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm901c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm901Dot = (x: number, y: number, color = dm901c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm901Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm901Badge = (
  x: number, y: number, s: string,
  fill = dm901c.panel, stroke = dm901c.teal, color = dm901c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm901Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm901Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm901Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm901c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm901Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm901Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* the pinned registers, computed in code — G1's 0ⁿ1ⁿ engine, the   */
/* G2 balanced-world closure census, the 0*1* regular register        */
/* ------------------------------------------------------------------ */
/** G1: S -> 0S1 | 01 — the engine derives 0ⁿ1ⁿ (n = 1: 01; n = 2: 0011; n = 3: 000111) */
const dm901G1 = (n: number): string => '0'.repeat(n) + '1'.repeat(n)
/** G1's derivation census: (n − 1) applications of S -> 0S1 then the base S -> 01 once — n steps, 2n symbols */
const dm901G1steps = (n: number): number => n
const dm901G1symbols = (n: number): number => 2 * n

/** the engine closure of G2: S -> aSb | bSa | SS | epsilon — mirrors scripts/pins_dm9.py */
const dm901G2closure = (rounds: number): Set<string> => {
  let strings = new Set<string>([''])
  for (let r = 0; r < rounds; r++) {
    const next = new Set(strings)
    for (const s of strings) {
      next.add('a' + s + 'b')
      next.add('b' + s + 'a')
      for (const t of strings) next.add(s + t)
    }
    strings = next
  }
  return strings
}
/** the engine census through length 4: exactly the eight pinned strings (and ε) */
const dm901Balanced = new Set<string>(
  [...dm901G2closure(4)].filter((s) => s.length > 0 && s.length <= 4),
)
/** the pinned display order — every member engine-verified inside dm901Balanced */
const dm901In8 = ['ab', 'ba', 'abab', 'abba', 'baab', 'baba', 'aabb', 'bbaa']
/** the refused four — engine-verified OUTSIDE the closure */
const dm901Refused = ['aa', 'bb', 'aba', 'abb']
/** the honest engine checks the figures print: 8 in, 4 out */
const dm901EightIn = dm901In8.every((s) => dm901Balanced.has(s))
const dm901FourOut = dm901Refused.every((s) => !dm901Balanced.has(s))

/** the regular register 0*1*: any number of 0s then any number of 1s (ε included) */
const dm901Is01star = (w: string): boolean => {
  const i = w.indexOf('1')
  return i === -1 || w.slice(i).indexOf('0') === -1
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the derivation of 0011 written as a rewrite        */
/* chain: S ⇒ 0S1 ⇒ 0011, the sentential forms boxed, the census strip  */
/* ------------------------------------------------------------------ */
const dm901F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm901Txt(380, 18, 'G1 — THE DERIVATION OF 0011, WRITTEN AS A REWRITE CHAIN', 12.5, dm901c.ink, 'middle', '700'))
  // left panel — the grammar
  parts.push(dm901Rect(26, 36, 196, 210, 10, dm901c.panel, 0.4, dm901c.sep, 1.6))
  parts.push(dm901Txt(124, 58, 'THE GRAMMAR G1', 10.5, dm901c.tealInk, 'middle', '700'))
  parts.push(dm901Rect(44, 74, 160, 40, 6, dm901c.white, 0.95, dm901c.green, 1.8))
  parts.push(dm901Txt(124, 92, 'S → 0S1', 12.5, dm901c.ink, 'middle', '700'))
  parts.push(dm901Txt(124, 104, 'the recursive wrap', 8.5, dm901c.mid, 'middle'))
  parts.push(dm901Rect(44, 124, 160, 40, 6, dm901c.white, 0.95, dm901c.teal, 1.8))
  parts.push(dm901Txt(124, 142, 'S → 01', 12.5, dm901c.ink, 'middle', '700'))
  parts.push(dm901Txt(124, 154, 'the base — no S survives', 8.5, dm901c.mid, 'middle'))
  parts.push(dm901Txt(124, 186, 'two productions only, and', 9, dm901c.ink, 'middle'))
  parts.push(dm901Txt(124, 200, 'one variable S — yet a whole', 9, dm901c.ink, 'middle'))
  parts.push(dm901Txt(124, 214, 'infinite language falls out', 9, dm901c.ink, 'middle'))
  parts.push(dm901Txt(124, 232, 'alphabet {0, 1} · start S', 8.5, dm901c.tealInk, 'middle', '700'))
  // right panel — the chain of sentential forms
  parts.push(dm901Rect(238, 36, 496, 210, 10, dm901c.white, 0.9, dm901c.sep, 1.6))
  parts.push(dm901Txt(486, 58, 'SENTENTIAL FORMS, ONE PRODUCTION APPLIED PER STEP', 10, dm901c.tealInk, 'middle', '700'))
  const sentBox = (cy: number, chars: Array<[string, boolean]>, label: string): void => {
    const cellW = 30, gap = 6, pad = 10
    const w = chars.length * cellW + (chars.length - 1) * gap + 2 * pad
    const x0 = 486 - w / 2
    parts.push(dm901Rect(x0, cy - 19, w, 38, 8, dm901c.panel, 0.55, dm901c.sep, 1.4))
    chars.forEach((c, i) => {
      const cx = x0 + pad + i * (cellW + gap) + cellW / 2
      parts.push(dm901Rect(cx - 12, cy - 12, 24, 24, 5,
        c[1] ? dm901c.panel2 : dm901c.white, 1, c[1] ? dm901c.orange : dm901c.sep, c[1] ? 1.8 : 1.1))
      parts.push(dm901Txt(cx, cy + 4, c[0], 12, c[1] ? dm901c.orange : dm901c.ink, 'middle', '700'))
    })
    parts.push(dm901Txt(x0 + w + 14, cy + 4, label, 9, dm901c.mid, 'start', '600'))
  }
  sentBox(96, [['S', true]], 'the start symbol')
  parts.push(dm901Arrow(486, 118, 486, 140, dm901c.orange, 2.2))
  parts.push(dm901Txt(497, 132, 'apply S → 0S1 — wrap the form once', 8.5, dm901c.orange, 'start', '700'))
  sentBox(160, [['0', false], ['S', true], ['1', false]], 'still one S alive')
  parts.push(dm901Arrow(486, 182, 486, 204, dm901c.orange, 2.2))
  parts.push(dm901Txt(497, 196, 'apply S → 01 — the base lands inside', 8.5, dm901c.orange, 'start', '700'))
  sentBox(224, [['0', false], ['0', false], ['1', false], ['1', false]], '0011 — the yield')
  // census strip
  parts.push(dm901Rect(26, 258, 708, 46, 8, dm901c.panel2, 0.9, dm901c.amber, 1.8))
  parts.push(dm901Txt(380, 276, 'the derivation census: n = 2 applies S → 0S1 once then the base once — 2 steps, 4 symbols; at n = 3 it applies the wrap exactly 2 times then the base once — 3 steps, 6 symbols', 9.5, dm901c.ink, 'middle', '700'))
  parts.push(dm901Txt(380, 294, 'the general law: n steps and 2n symbols for 0ⁿ1ⁿ — the engine computed every line of this chain before the prose existed', 9.5, dm901c.tealInk, 'middle'))
  return dm901Svg(760, 312, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the parse tree of 000111: the unique tree G1       */
/* leaves per n — root S, three wraps deep, frontier 000111           */
/* ------------------------------------------------------------------ */
const dm901F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm901Txt(380, 18, 'G1 — THE PARSE TREE OF 000111 — THE UNIQUE TREE, PER n', 12.5, dm901c.ink, 'middle', '700'))
  // the tree panel
  parts.push(dm901Rect(26, 34, 464, 296, 10, dm901c.panel, 0.4, dm901c.sep, 1.6))
  const varNode = (x: number, y: number, s: string): void => {
    parts.push(dm901Rect(x - 15, y - 13, 30, 26, 7, dm901c.white, 1, dm901c.green, 2))
    parts.push(dm901Txt(x, y + 4, s, 12.5, dm901c.ink, 'middle', '700'))
  }
  const termNode = (x: number, y: number, s: string): void => {
    parts.push(`<circle cx="${x}" cy="${y}" r="12.5" fill="${dm901c.panel2}" fill-opacity="1" stroke="${dm901c.orange}" stroke-width="1.8"/>`)
    parts.push(dm901Txt(x, y + 4, s, 11, dm901c.orange, 'middle', '700'))
  }
  const edge = (x1: number, y1: number, x2: number, y2: number): void => {
    parts.push(dm901Line(x1, y1 + 13, x2, y2 - 13, dm901c.teal, 1.8))
  }
  // level 0: root S
  varNode(254, 62, 'S')
  // level 1: 0 S 1
  edge(254, 62, 158, 128); edge(254, 62, 254, 128); edge(254, 62, 350, 128)
  termNode(158, 128, '0'); varNode(254, 128, 'S'); termNode(350, 128, '1')
  // level 2: under the middle S
  edge(254, 128, 206, 194); edge(254, 128, 254, 194); edge(254, 128, 302, 194)
  termNode(206, 194, '0'); varNode(254, 194, 'S'); termNode(302, 194, '1')
  // level 3: the base S → 01
  edge(254, 194, 228, 260); edge(254, 194, 280, 260)
  termNode(228, 260, '0'); termNode(280, 260, '1')
  // the frontier bracket
  parts.push(dm901Line(146, 288, 362, 288, dm901c.amber, 1.6))
  parts.push(dm901Line(146, 288, 146, 282, dm901c.amber, 1.6))
  parts.push(dm901Line(362, 288, 362, 282, dm901c.amber, 1.6))
  parts.push(dm901Txt(254, 312, 'the frontier, read left to right: 000111', 10, dm901c.mid, 'middle', '700'))
  // right panel — the census
  parts.push(dm901Rect(506, 34, 228, 296, 10, dm901c.white, 0.9, dm901c.sep, 1.6))
  parts.push(dm901Txt(620, 58, 'THE UNIQUE-PARSE CENSUS', 10, dm901c.tealInk, 'middle', '700'))
  parts.push(dm901Rect(520, 74, 200, 66, 7, dm901c.panel2, 0.95, dm901c.amber, 1.8))
  parts.push(dm901Txt(620, 96, 'n = 3: S → 0S1 twice,', 10, dm901c.ink, 'middle', '700'))
  parts.push(dm901Txt(620, 112, 'then the base S → 01 once', 10, dm901c.ink, 'middle', '700'))
  parts.push(dm901Txt(620, 130, '3 steps · 6 symbols', 10.5, dm901c.orange, 'middle', '700'))
  parts.push(dm901Txt(620, 160, 'the wrap is forced at every', 9, dm901c.ink, 'middle'))
  parts.push(dm901Txt(620, 174, 'step until the base is chosen:', 9, dm901c.ink, 'middle'))
  parts.push(dm901Txt(620, 188, 'while an S lives, the only', 9, dm901c.ink, 'middle'))
  parts.push(dm901Txt(620, 202, 'questions are how many', 9, dm901c.ink, 'middle'))
  parts.push(dm901Txt(620, 216, 'wraps, then the exit —', 9, dm901c.ink, 'middle'))
  parts.push(dm901Txt(620, 236, 'exactly ONE tree per n:', 9.5, dm901c.tealInk, 'middle', '700'))
  parts.push(dm901Txt(620, 252, 'the engine counted one', 9, dm901c.tealInk, 'middle', '700'))
  parts.push(dm901Txt(620, 266, 'derivation per n — a', 9, dm901c.tealInk, 'middle', '700'))
  parts.push(dm901Txt(620, 280, 'deterministic grammar', 9, dm901c.tealInk, 'middle', '700'))
  parts.push(dm901Badge(620, 306, 'UNAMBIGUOUS BY CONSTRUCTION', dm901c.panel, dm901c.green, dm901c.green, 8))
  return dm901Svg(760, 344, title, desc, parts)
}

/** the engine's nestedness check — well-nested bracket reading: no prefix closes more than it opened */
const dm901Nested = (s: string): boolean => {
  let d = 0
  for (const ch of s) {
    d += ch === 'a' ? 1 : -1
    if (d < 0) return false
  }
  return d === 0
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — G2's balanced world as a bracket census: the eight */
/* engine-enumerated strings in a grid, the four refused struck        */
/* ------------------------------------------------------------------ */
const dm901F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm901Txt(380, 18, 'G2 — THE BALANCED WORLD AS A BRACKET CENSUS', 12.5, dm901c.ink, 'middle', '700'))
  // the grammar band
  parts.push(dm901Rect(26, 28, 708, 36, 8, dm901c.panel, 0.5, dm901c.sep, 1.4))
  parts.push(dm901Txt(380, 44, 'the grammar G2: S → aSb | bSa | SS | ε', 12, dm901c.ink, 'middle', '700'))
  parts.push(dm901Txt(380, 58, 'a/b read as brackets — a opens, b closes — and the engine closed the productions from ε through four rounds to census the world', 8.8, dm901c.tealInk, 'middle'))
  // the eight-cell grid
  const hints: Record<string, string> = {
    ab: 'aSb · S → ε', ba: 'bSa · S → ε', abab: 'SS: ab·ab', abba: 'SS: ab·ba',
    baab: 'SS: ba·ab', baba: 'SS: ba·ba', aabb: 'aSb over ab', bbaa: 'bSa over ba',
  }
  dm901In8.forEach((s, i) => {
    const col = i % 4, row = Math.floor(i / 4)
    const x = 27 + col * 178, y = 74 + row * 122
    const cx = x + 86
    const nest = dm901Nested(s)
    parts.push(dm901Rect(x, y, 172, 116, 9, dm901c.white, 0.95, dm901c.sep, 1.5))
    parts.push(dm901Txt(cx, y + 26, s, 16, dm901c.ink, 'middle', '700'))
    parts.push(dm901Txt(cx, y + 48, s.split('').map((c) => (c === 'a' ? '(' : ')')).join(' '), 11.5, dm901c.tealInk, 'middle', '700'))
    parts.push(dm901Txt(cx, y + 70, hints[s], 9, dm901c.mid, 'middle', '700'))
    if (nest) {
      parts.push(dm901Rect(x + 34, y + 82, 104, 22, 6, dm901c.panel, 0.95, dm901c.green, 1.6))
      parts.push(dm901Txt(cx, y + 97, 'NESTED ✓', 8.5, dm901c.green, 'middle', '700'))
    } else {
      parts.push(dm901Rect(x + 26, y + 82, 120, 22, 6, dm901c.white, 1, dm901c.red, 1.3))
      parts.push(dm901Txt(cx, y + 97, 'NOT NESTED', 8.5, dm901c.red, 'middle', '700'))
    }
  })
  // the refused strip
  parts.push(dm901Rect(26, 324, 708, 64, 8, dm901c.panel2, 0.85, dm901c.amber, 1.8))
  parts.push(dm901Txt(380, 342, 'THE REFUSED FOUR — STRUCK OUT, WITH THE COUNT LEDGER a − b', 10.5, dm901c.ink, 'middle', '700'))
  const ledgers: Record<string, string> = { aa: '2 − 0', bb: '0 − 2', aba: '2 − 1', abb: '1 − 2' }
  dm901Refused.forEach((s, i) => {
    const x = 102 + i * 164, y = 368
    parts.push(dm901Txt(x, y, s, 15, dm901c.red, 'middle', '700'))
    parts.push(dm901Line(x - 15, y - 5, x + 15, y - 5, dm901c.red, 1.8))
    parts.push(dm901Txt(x, y + 14, 'a − b = ' + ledgers[s], 8.5, dm901c.mid, 'middle', '700'))
  })
  // census strip — engine-verified
  parts.push(dm901Rect(26, 396, 708, 46, 8, dm901c.panel2, 0.9, dm901c.amber, 1.8))
  parts.push(dm901Txt(380, 414, 'the census, engine-enumerated: ' + (dm901EightIn ? 'all eight strings are IN the closure' : 'closure check failed') + ' — ab, ba, abab, abba, baab, baba, aabb, bbaa — and ' + (dm901FourOut ? 'all four refused strings are OUTSIDE it' : 'refusal check failed') + ': aa, bb, aba, abb', 9.5, dm901c.ink, 'middle', '700'))
  parts.push(dm901Txt(380, 432, 'three of the eight are well-nested brackets (ab, abab, aabb) — the counting contract is what G2 pins; the nesting contract is the parser\u2019s door, and the prose below prices it', 9.5, dm901c.tealInk, 'middle'))
  return dm901Svg(760, 458, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the parse tree(s) of abab in G2: the SS tree and   */
/* the wrap tree — one string, two shapes (ambiguity foreshadowed)     */
/* ------------------------------------------------------------------ */
const dm901F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm901Txt(380, 18, 'G2 — ABAB OWNS TWO PARSE TREES — ONE STRING, TWO SHAPES', 12.5, dm901c.ink, 'middle', '700'))
  const varNode = (x: number, y: number, s: string): void => {
    parts.push(dm901Rect(x - 15, y - 13, 30, 26, 7, dm901c.white, 1, dm901c.green, 2))
    parts.push(dm901Txt(x, y + 4, s, 12.5, dm901c.ink, 'middle', '700'))
  }
  const termNode = (x: number, y: number, s: string, hot: boolean): void => {
    parts.push(`<circle cx="${x}" cy="${y}" r="12.5" fill="${hot ? dm901c.panel2 : dm901c.panel}" fill-opacity="1" stroke="${hot ? dm901c.orange : dm901c.teal}" stroke-width="1.8"/>`)
    parts.push(dm901Txt(x, y + 4, s, 11, hot ? dm901c.orange : dm901c.tealInk, 'middle', '700'))
  }
  const edge = (x1: number, y1: number, x2: number, y2: number): void => {
    parts.push(dm901Line(x1, y1 + 13, x2, y2 - 13, dm901c.teal, 1.8))
  }
  // left tree — the SS parse
  parts.push(dm901Rect(26, 32, 346, 300, 10, dm901c.panel, 0.4, dm901c.sep, 1.6))
  parts.push(dm901Txt(199, 52, 'TREE 1 — THE SS PARSE: (ab)(ab)', 10, dm901c.tealInk, 'middle', '700'))
  varNode(199, 78, 'S')
  edge(199, 78, 129, 140); edge(199, 78, 269, 140)
  varNode(129, 140, 'S'); varNode(269, 140, 'S')
  edge(129, 140, 79, 202); edge(129, 140, 129, 202); edge(129, 140, 179, 202)
  termNode(79, 202, 'a', false); varNode(129, 202, 'S'); termNode(179, 202, 'b', false)
  edge(129, 202, 129, 258); termNode(129, 258, 'ε', true)
  edge(269, 140, 219, 202); edge(269, 140, 269, 202); edge(269, 140, 319, 202)
  termNode(219, 202, 'a', false); varNode(269, 202, 'S'); termNode(319, 202, 'b', false)
  edge(269, 202, 269, 258); termNode(269, 258, 'ε', true)
  parts.push(dm901Txt(199, 292, 'concatenation: ab glued to ab', 9.5, dm901c.mid, 'middle', '700'))
  parts.push(dm901Txt(199, 310, 'S ⇒ SS ⇒ ab · ab = abab', 9.5, dm901c.mid, 'middle'))
  // right tree — the wrap parse
  parts.push(dm901Rect(388, 32, 346, 300, 10, dm901c.panel, 0.4, dm901c.sep, 1.6))
  parts.push(dm901Txt(561, 52, 'TREE 2 — THE WRAP PARSE: a(ba)b', 10, dm901c.tealInk, 'middle', '700'))
  varNode(561, 78, 'S')
  edge(561, 78, 491, 140); edge(561, 78, 561, 140); edge(561, 78, 631, 140)
  termNode(491, 140, 'a', false); varNode(561, 140, 'S'); termNode(631, 140, 'b', false)
  edge(561, 140, 511, 202); edge(561, 140, 561, 202); edge(561, 140, 611, 202)
  termNode(511, 202, 'b', false); varNode(561, 202, 'S'); termNode(611, 202, 'a', false)
  edge(561, 202, 561, 258); termNode(561, 258, 'ε', true)
  parts.push(dm901Txt(561, 292, 'nesting: the wrap aSb over a bSa inside', 9.5, dm901c.mid, 'middle', '700'))
  parts.push(dm901Txt(561, 310, 'S ⇒ aSb ⇒ abSab ⇒ abab', 9.5, dm901c.mid, 'middle'))
  // census strip
  parts.push(dm901Rect(26, 342, 708, 44, 8, dm901c.panel2, 0.9, dm901c.amber, 1.8))
  parts.push(dm901Txt(380, 360, 'one string, two trees — ambiguity already lives inside the balanced world: the SS production and the two wraps give the grammar two roads to abab', 9.5, dm901c.ink, 'middle', '700'))
  parts.push(dm901Txt(380, 378, 'and more shapes exist (a wrap around an ε-sided split: a·ab·ε·b) — section five names the property, and the compiler\u2019s warning that comes with it', 9.5, dm901c.tealInk, 'middle'))
  return dm901Svg(760, 396, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the Chomsky hierarchy as nested boxes: types       */
/* 3-in-2-in-1-in-0, the witness labels in the rings                   */
/* ------------------------------------------------------------------ */
const dm901F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm901Txt(380, 18, 'THE CHOMSKY HIERARCHY — EACH TYPE NESTED STRICTLY INSIDE THE NEXT', 12.5, dm901c.ink, 'middle', '700'))
  const ring = (x: number, y: number, w: number, h: number, stroke: string, label: string, right: string): void => {
    parts.push(dm901Rect(x, y, w, h, 12, dm901c.white, 0.6, stroke, 2.4))
    parts.push(dm901Txt(x + 20, y + 20, label, 10.5, stroke, 'start', '700'))
    parts.push(dm901Txt(x + w - 20, y + 20, right, 8.5, dm901c.mid, 'end'))
  }
  // the four nested rings
  ring(26, 34, 708, 352, dm901c.red, 'TYPE 0 · PHRASE-STRUCTURE', 'unrestricted productions')
  ring(56, 74, 648, 288, dm901c.orange, 'TYPE 1 · CONTEXT-SENSITIVE', 'productions never shrink')
  ring(86, 114, 588, 224, dm901c.amber, 'TYPE 2 · CONTEXT-FREE — G1 AND G2 BOTH', 'one variable, left side')
  ring(116, 154, 528, 160, dm901c.green, 'TYPE 3 · REGULAR', 'right-linear: A → aB | a')
  // strict-inclusion glyphs at the left seams
  parts.push(dm901Txt(45, 68, '⊊', 13, dm901c.red, 'middle', '700'))
  parts.push(dm901Txt(75, 108, '⊊', 13, dm901c.orange, 'middle', '700'))
  parts.push(dm901Txt(105, 148, '⊊', 13, dm901c.amber, 'middle', '700'))
  // the type-3 interior — the regular register
  parts.push(dm901Txt(380, 200, '0*1* — the pinned regular register', 11.5, dm901c.ink, 'middle', '700'))
  parts.push(dm901Txt(380, 222, 'S → 0S | T    T → 1T | ε', 11.5, dm901c.green, 'middle', '700'))
  parts.push(dm901Txt(380, 246, 'any 0s then any 1s — 001, 0111, ε included — G1\u2019s language strictly inside it', 9, dm901c.ink, 'middle'))
  parts.push(dm901Txt(380, 268, 'also here: even-length strings · binary divisible by 3 (9.3\u2019s pinned recognizer)', 9, dm901c.ink, 'middle'))
  parts.push(dm901Txt(380, 292, 'Kleene\u2019s theorem: regular = exactly what finite automata recognize', 9, dm901c.tealInk, 'middle', '700'))
  // the witness chips in the ring seams
  const chip = (cy: number, text: string, color: string): void => {
    parts.push(dm901Rect(146, cy - 13, 468, 26, 6, dm901c.panel2, 0.95, color, 1.8))
    parts.push(dm901Txt(380, cy + 4, text, 9.3, dm901c.ink, 'middle', '700'))
  }
  chip(326, 'WITNESS 0ⁿ1ⁿ — context-free (G1), NOT regular: the pumping lemma\u2019s classic target', dm901c.amber)
  chip(350, 'WITNESS aⁿbⁿcⁿ — context-sensitive, NOT context-free (named forward)', dm901c.orange)
  parts.push(dm901Txt(380, 374, 'beyond type 1 — the Turing ground: Theory of Computation\u2019s shelf, named forward', 9.3, dm901c.red, 'middle', '700'))
  // census strip
  parts.push(dm901Rect(26, 398, 708, 44, 8, dm901c.panel2, 0.9, dm901c.amber, 1.8))
  parts.push(dm901Txt(380, 416, 'the chain: regular ⊊ context-free ⊊ context-sensitive ⊊ phrase-structure — every inclusion STRICT, each wall priced by a witness language of the outer type that no inner grammar can reach', 9.5, dm901c.ink, 'middle', '700'))
  parts.push(dm901Txt(380, 434, 'G1 and G2 both sit in type 2 — the mirrored wrap is exactly the shape right-linear productions cannot afford', 9.5, dm901c.tealInk, 'middle'))
  return dm901Svg(760, 456, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the type table-figure: types, productions,         */
/* machines, exemplars — the hierarchy's register page                 */
/* ------------------------------------------------------------------ */
const dm901F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm901Txt(380, 18, 'THE TYPE REGISTER — PRODUCTIONS, MACHINES, EXEMPLARS', 12.5, dm901c.ink, 'middle', '700'))
  // header band
  parts.push(dm901Rect(26, 34, 708, 26, 6, dm901c.tealInk, 0.12, dm901c.tealInk, 1.3))
  parts.push(dm901Txt(52, 51, 'TYPE', 9.5, dm901c.tealInk, 'middle', '700'))
  parts.push(dm901Txt(120, 51, 'THE NAME', 9.5, dm901c.tealInk, 'middle', '700'))
  parts.push(dm901Txt(295, 51, 'THE PRODUCTIONS', 9.5, dm901c.tealInk, 'middle', '700'))
  parts.push(dm901Txt(500, 51, 'THE MACHINE PAIR', 9.5, dm901c.tealInk, 'middle', '700'))
  parts.push(dm901Txt(654, 51, 'EXEMPLARS', 9.5, dm901c.tealInk, 'middle', '700'))
  const types: Array<[string, string, string, string, string, string]> = [
    ['0', 'phrase-structure', 'α → β, unrestricted', 'the Turing machine — Theory of Computation\u2019s shelf', 'every recursively enumerable language', dm901c.red],
    ['1', 'context-sensitive', 'α → β with |α| ≤ |β| — never shrink', 'the linear bounded automaton', 'aⁿbⁿcⁿ — in, and not type 2', dm901c.orange],
    ['2', 'context-free', 'A → γ — one variable on the left', 'the pushdown automaton — the stack', 'G1: 0ⁿ1ⁿ · G2: the balanced world', dm901c.amber],
    ['3', 'regular', 'A → aB | a — right-linear', 'the finite-state machine — 9.2/9.3\u2019s register', '0*1*: S → 0S | T, T → 1T | ε', dm901c.green],
  ]
  types.forEach((t, i) => {
    const y = 62 + i * 64
    parts.push(dm901Rect(26, y, 708, 64, 0, i % 2 === 0 ? dm901c.panel : dm901c.white, i % 2 === 0 ? 0.45 : 1, dm901c.sep, 1.1))
    parts.push(dm901Rect(34, y + 8, 36, 48, 7, dm901c.white, 1, t[5], 1.8))
    parts.push(dm901Txt(52, y + 38, t[0], 15, t[5], 'middle', '700'))
    parts.push(dm901Txt(120, y + 30, t[1], 10, dm901c.ink, 'middle', '700'))
    parts.push(dm901Txt(120, y + 46, 'the least restriction', 7.5, dm901c.mid, 'middle'))
    parts.push(dm901Txt(295, y + 30, t[2], 9.3, dm901c.ink, 'middle', '700'))
    parts.push(dm901Txt(295, y + 46, 'S → ε allowed at the start', 7.5, dm901c.mid, 'middle'))
    parts.push(dm901Txt(500, y + 38, t[3], 9.3, dm901c.ink, 'middle', '700'))
    parts.push(dm901Txt(654, y + 30, t[4], 8.8, dm901c.ink, 'middle', '700'))
    parts.push(dm901Txt(654, y + 46, i === 3 ? 'also: even-length, divisible by 3' : i === 1 ? 'named forward, 9.3 and the CS shelf' : i === 2 ? 'both of this lesson\u2019s grammars' : 'the whole computable ocean', 7.5, dm901c.mid, 'middle'))
  })
  // census strip
  parts.push(dm901Rect(26, 330, 708, 44, 8, dm901c.panel2, 0.9, dm901c.amber, 1.8))
  parts.push(dm901Txt(380, 348, 'reading the register bottom-up is the honest order: type 3 is the most restricted and the most mechanizable — 9.2 and 9.3 build its machines — and each step outward buys power and pays in machinery', 9.5, dm901c.ink, 'middle', '700'))
  parts.push(dm901Txt(380, 366, 'the pairing is exact at every rung: the languages a type\u2019s grammars generate are precisely the languages the paired machines recognize — Kleene\u2019s theorem names the type-3 rung', 9.5, dm901c.tealInk, 'middle'))
  return dm901Svg(760, 386, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the grammar-automaton bridge panel: generators on  */
/* the left, recognizers on the right, the pairing row by row          */
/* ------------------------------------------------------------------ */
const dm901F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm901Txt(380, 18, 'THE GRAMMAR-AUTOMATON BRIDGE — GENERATORS LEFT, RECOGNIZERS RIGHT', 12.5, dm901c.ink, 'middle', '700'))
  parts.push(dm901Rect(26, 32, 304, 28, 7, dm901c.tealInk, 0.12, dm901c.teal, 1.6))
  parts.push(dm901Txt(178, 50, 'THE GRAMMAR SIDE — MAKES STRINGS', 10, dm901c.tealInk, 'middle', '700'))
  parts.push(dm901Rect(430, 32, 304, 28, 7, dm901c.green, 0.1, dm901c.green, 1.6))
  parts.push(dm901Txt(582, 50, 'THE MACHINE SIDE — TESTS STRINGS', 10, dm901c.tealInk, 'middle', '700'))
  const rows: Array<[string, string, string, string, string]> = [
    ['type 3 — regular', '0*1*: S → 0S | T, T → 1T | ε', 'the finite-state machine', '9.2\u2019s outputs · 9.3\u2019s recognizers — Kleene\u2019s theorem: regular exactly when some finite automaton recognizes it (9.3 names it)', dm901c.green],
    ['type 2 — context-free', 'G1: S → 0S1 | 01 · G2: aSb | bSa | SS | ε', 'the pushdown automaton', 'a stack — the parser\u2019s machine, Data Structures\u2019 doorstep; the wrap is what the stack affords', dm901c.amber],
    ['type 1 — context-sensitive', 'the aⁿbⁿcⁿ grammar — never shrinking', 'the linear bounded automaton', 'a tape bounded by the input — the CS shelf\u2019s ground, named forward', dm901c.orange],
    ['type 0 — phrase-structure', 'unrestricted productions', 'the Turing machine', 'the unbounded tape — named forward: Theory of Computation and Mathematical Logic\u2019s computability chapter', dm901c.red],
  ]
  rows.forEach((r, i) => {
    const y = 72 + i * 74
    parts.push(dm901Rect(26, y, 304, 68, 9, dm901c.white, 0.95, r[4], 1.8))
    parts.push(dm901Txt(178, y + 20, r[0], 10, dm901c.ink, 'middle', '700'))
    parts.push(dm901Txt(178, y + 40, r[1], 8.8, dm901c.tealInk, 'middle', '700'))
    parts.push(dm901Txt(178, y + 56, 'a finite recipe, top-down from S', 7.8, dm901c.mid, 'middle'))
    parts.push(dm901Arrow(338, y + 34, 422, y + 34, dm901c.orange, 2.4, '', true))
    parts.push(dm901Rect(430, y, 304, 68, 9, dm901c.panel, 0.5, r[4], 1.8))
    parts.push(dm901Txt(582, y + 20, r[2], 10, dm901c.ink, 'middle', '700'))
    parts.push(dm901Txt(582, y + 42, r[3], 7.8, dm901c.tealInk, 'middle'))
    parts.push(dm901Txt(582, y + 58, 'reads left to right, symbol by symbol', 7.8, dm901c.mid, 'middle'))
  })
  // census strip
  parts.push(dm901Rect(26, 372, 708, 44, 8, dm901c.panel2, 0.9, dm901c.amber, 1.8))
  parts.push(dm901Txt(380, 390, 'the chapter\u2019s contract: 9.2 owns the machines with output (the transducers — Mealy, Moore); 9.3 owns the recognizers (the DFA, Kleene\u2019s theorem, the pumping lemma); this lesson owns the generators', 9.5, dm901c.ink, 'middle', '700'))
  parts.push(dm901Txt(380, 408, 'a grammar makes a string, a machine tests one — the two directions of the bridge — and the pairing is exact at every rung of the hierarchy', 9.5, dm901c.tealInk, 'middle'))
  return dm901Svg(760, 428, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the ambiguous expression grammar E → E + E |       */
/* E * E on a + b * c: the two parse trees and their two values        */
/* ------------------------------------------------------------------ */
const dm901F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm901Txt(380, 18, 'E → E + E | E * E — ONE STRING, TWO TREES, TWO VALUES', 12.5, dm901c.ink, 'middle', '700'))
  // grammar band
  parts.push(dm901Rect(26, 28, 708, 30, 7, dm901c.panel, 0.5, dm901c.sep, 1.4))
  parts.push(dm901Txt(380, 47, 'the grammar: E → E + E | E * E | a | b | c — three operands, two operators, and a string a + b * c that owns BOTH trees', 9.5, dm901c.tealInk, 'middle', '700'))
  const eNode = (x: number, y: number): void => {
    parts.push(dm901Rect(x - 14, y - 12, 28, 24, 6, dm901c.white, 1, dm901c.green, 2))
    parts.push(dm901Txt(x, y + 4, 'E', 11.5, dm901c.ink, 'middle', '700'))
  }
  const leaf = (x: number, y: number, s: string): void => {
    parts.push(`<circle cx="${x}" cy="${y}" r="12" fill="${dm901c.panel2}" fill-opacity="1" stroke="${dm901c.orange}" stroke-width="1.8"/>`)
    parts.push(dm901Txt(x, y + 4, s, 11, dm901c.orange, 'middle', '700'))
  }
  const op = (x: number, y: number, s: string): void => {
    parts.push(dm901Rect(x - 12, y - 11, 24, 22, 4, dm901c.panel, 1, dm901c.teal, 1.8))
    parts.push(dm901Txt(x, y + 4, s, 12, dm901c.tealInk, 'middle', '700'))
  }
  const edge = (x1: number, y1: number, x2: number, y2: number): void => {
    parts.push(dm901Line(x1, y1 + 12, x2, y2 - 12, dm901c.teal, 1.8))
  }
  // left tree — the + at the root
  parts.push(dm901Rect(26, 66, 346, 282, 10, dm901c.panel, 0.4, dm901c.sep, 1.6))
  parts.push(dm901Txt(199, 86, 'TREE 1 — THE + AT THE ROOT', 10, dm901c.tealInk, 'middle', '700'))
  eNode(199, 104)
  edge(199, 104, 109, 162); edge(199, 104, 199, 162); edge(199, 104, 289, 162)
  eNode(109, 162); op(199, 162, '+'); eNode(289, 162)
  edge(109, 162, 109, 220); leaf(109, 228, 'a')
  edge(289, 162, 219, 220); edge(289, 162, 289, 220); edge(289, 162, 339, 220)
  eNode(219, 228); op(289, 228, '*'); eNode(339, 228)
  edge(219, 228, 219, 286); leaf(219, 294, 'b')
  edge(339, 228, 339, 286); leaf(339, 294, 'c')
  parts.push(dm901Txt(199, 330, 'reads a + (b × c) — multiply first', 9.5, dm901c.mid, 'middle', '700'))
  // right tree — the * at the root
  parts.push(dm901Rect(388, 66, 346, 282, 10, dm901c.panel, 0.4, dm901c.sep, 1.6))
  parts.push(dm901Txt(561, 86, 'TREE 2 — THE * AT THE ROOT', 10, dm901c.tealInk, 'middle', '700'))
  eNode(561, 104)
  edge(561, 104, 461, 162); edge(561, 104, 561, 162); edge(561, 104, 661, 162)
  eNode(461, 162); op(561, 162, '*'); eNode(661, 162)
  edge(461, 162, 471, 220); edge(461, 162, 541, 220); edge(461, 162, 611, 220)
  eNode(471, 228); op(541, 228, '+'); eNode(611, 228)
  edge(661, 162, 661, 220); leaf(661, 228, 'c')
  edge(471, 228, 471, 286); leaf(471, 294, 'a')
  edge(611, 228, 611, 286); leaf(611, 294, 'b')
  parts.push(dm901Txt(561, 330, 'reads (a + b) × c — add first', 9.5, dm901c.mid, 'middle', '700'))
  // verdict strip
  parts.push(dm901Rect(26, 358, 708, 46, 8, dm901c.panel2, 0.9, dm901c.amber, 1.8))
  parts.push(dm901Txt(380, 376, 'with a = 2, b = 3, c = 4 the two trees DISAGREE: tree 1 values 2 + (3 × 4) = 14, tree 2 values (2 + 3) × 4 = 20 — one string, two meanings', 9.5, dm901c.ink, 'middle', '700'))
  parts.push(dm901Txt(380, 394, 'the compiler cannot shrug: it must pick one tree — and the grammar as written gives it no way to choose. The disambiguation move is the next box', 9.5, dm901c.tealInk, 'middle'))
  return dm901Svg(760, 412, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — a derivation of a new string in G1-style:      */
/* 00001111 (n = 4) — the census at work, engine-computed              */
/* ------------------------------------------------------------------ */
const dm901S1 = (): string => {
  const parts: string[] = []
  const n = 4
  const yieldStr = dm901G1(n) // '00001111'
  const steps = dm901G1steps(n) // 4
  const symbols = dm901G1symbols(n) // 8
  parts.push(dm901Txt(380, 16, 'S1 — THE DERIVATION OF ' + yieldStr + ' (n = ' + n + ') — THE CENSUS AT WORK', 11.5, dm901c.ink, 'middle', '700'))
  // left panel — the chain of sentential forms
  parts.push(dm901Rect(26, 30, 420, 268, 10, dm901c.panel, 0.4, dm901c.sep, 1.6))
  parts.push(dm901Txt(236, 50, 'THE REWRITE CHAIN — WRAP, WRAP, WRAP, THEN THE BASE', 9.5, dm901c.tealInk, 'middle', '700'))
  const forms: Array<Array<[string, boolean]>> = [
    [['S', true]],
    [['0', false], ['S', true], ['1', false]],
    [['0', false], ['0', false], ['S', true], ['1', false], ['1', false]],
    [['0', false], ['0', false], ['0', false], ['S', true], ['1', false], ['1', false], ['1', false]],
    [['0', false], ['0', false], ['0', false], ['0', false], ['1', false], ['1', false], ['1', false], ['1', false]],
  ]
  const labels = ['the start', 'after wrap 1', 'after wrap 2', 'after wrap 3', 'after the base — the yield']
  forms.forEach((chars, i) => {
    const cy = 84 + i * 44
    const cellW = 22, gap = 4, pad = 8
    const w = chars.length * cellW + (chars.length - 1) * gap + 2 * pad
    const x0 = 210 - w / 2
    if (i < forms.length - 1) parts.push(dm901Rect(x0, cy - 15, w, 30, 7, dm901c.white, 0.95, dm901c.sep, 1.2))
    else parts.push(dm901Rect(x0, cy - 15, w, 30, 7, dm901c.panel2, 0.95, dm901c.amber, 1.8))
    chars.forEach((c, j) => {
      const cx = x0 + pad + j * (cellW + gap) + cellW / 2
      parts.push(dm901Txt(cx, cy + 4, c[0], 11, c[1] ? dm901c.orange : dm901c.ink, 'middle', '700'))
    })
    parts.push(dm901Txt(x0 + w + 10, cy + 3, labels[i], 8.3, dm901c.mid, 'start', '600'))
    if (i < forms.length - 1) {
      parts.push(dm901Arrow(210, cy + 16, 210, cy + 26, dm901c.orange, 1.8))
    }
  })
  // right panel — the census
  parts.push(dm901Rect(460, 30, 274, 268, 10, dm901c.white, 0.9, dm901c.sep, 1.6))
  parts.push(dm901Txt(597, 50, 'THE CENSUS, ENGINE-COMPUTED', 9.5, dm901c.tealInk, 'middle', '700'))
  parts.push(dm901Rect(474, 62, 246, 58, 7, dm901c.panel2, 0.95, dm901c.amber, 1.8))
  parts.push(dm901Txt(597, 82, 'the wrap S → 0S1 exactly ' + (n - 1) + ' times,', 9.5, dm901c.ink, 'middle', '700'))
  parts.push(dm901Txt(597, 96, 'then the base S → 01 once', 9.5, dm901c.ink, 'middle', '700'))
  parts.push(dm901Txt(597, 112, steps + ' steps · ' + symbols + ' symbols', 11, dm901c.orange, 'middle', '700'))
  parts.push(dm901Txt(597, 140, 'the general law: n steps, 2n symbols —', 9, dm901c.ink, 'middle'))
  parts.push(dm901Txt(597, 156, 'each wrap deposits one 0 far left,', 9, dm901c.ink, 'middle'))
  parts.push(dm901Txt(597, 172, 'one 1 far right; the base fuses', 9, dm901c.ink, 'middle'))
  parts.push(dm901Txt(597, 188, 'the middle into the final pair', 9, dm901c.ink, 'middle'))
  parts.push(dm901Line(484, 204, 710, 204, dm901c.sep, 1.3))
  parts.push(dm901Txt(597, 224, 'and the parse is unique: while an S', 9, dm901c.tealInk, 'middle'))
  parts.push(dm901Txt(597, 240, 'lives the form is 0-to-the-k S 1-to-the-k —', 9, dm901c.tealInk, 'middle'))
  parts.push(dm901Txt(597, 256, 'one variable, wrap-or-exit only,', 9, dm901c.tealInk, 'middle'))
  parts.push(dm901Txt(597, 272, 'so exactly ONE tree per n', 9, dm901c.tealInk, 'middle', '700'))
  // census strip
  parts.push(dm901Rect(26, 308, 708, 40, 8, dm901c.panel2, 0.9, dm901c.amber, 1.8))
  parts.push(dm901Txt(380, 331, 'the same census at n = 1, 2, 3: 01 (1 step, 2 symbols), 0011 (2 steps, 4 symbols), 000111 (3 steps, 6 symbols) — the pattern the exam prices, and the engine pinned before the prose', 9.5, dm901c.ink, 'middle', '700'))
  return dm901Svg(760, 356, 'The derivation of 00001111 in G1 — the wrap three times then the base, 4 steps, 8 symbols', 'Left panel: the rewrite chain of sentential forms — S, then 0S1, then 00S11, then 000S111, then the yield 00001111 — each arrow one production, the surviving S highlighted. Right panel: the engine-computed census — the wrap exactly 3 times then the base once, 4 steps, 8 symbols; the general law n steps, 2n symbols; and the unique-parse note. A strip prices the n = 1, 2, 3 cases: 01 in 1 step, 0011 in 2 steps, 000111 in 3 steps and 6 symbols.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — a membership decision on a new balanced-world  */
/* string: aababb accepted (with its tree), abbaa refused by the      */
/* count invariant                                                     */
/* ------------------------------------------------------------------ */
const dm901S2 = (): string => {
  const parts: string[] = []
  parts.push(dm901Txt(380, 16, 'S2 — MEMBERSHIP DECISIONS ON NEW BALANCED-WORLD STRINGS', 11.5, dm901c.ink, 'middle', '700'))
  // left panel — accept aababb
  parts.push(dm901Rect(26, 30, 400, 300, 10, dm901c.panel, 0.4, dm901c.sep, 1.6))
  parts.push(dm901Txt(226, 50, 'ACCEPT aababb — bal = 3 − 3 = 0', 10, dm901c.green, 'middle', '700'))
  const prefixRuns = ['a +1', 'aa +2', 'aab +1', 'aaba +2', 'aabab +1', 'aababb 0']
  prefixRuns.forEach((p, i) => {
    const x = 62 + (i % 3) * 122, y = 68 + Math.floor(i / 3) * 26
    parts.push(dm901Rect(x - 56, y - 10, 112, 21, 4, dm901c.white, 0.95, dm901c.sep, 1))
    parts.push(dm901Txt(x, y + 4, p, 8.6, dm901c.ink, 'middle', '700'))
  })
  parts.push(dm901Txt(226, 128, 'no proper prefix balances → the wrap aSb applies; the inside abab splits', 8.6, dm901c.mid, 'middle', '700'))
  // the tree
  const varNode = (x: number, y: number, s: string): void => {
    parts.push(dm901Rect(x - 12, y - 10, 24, 20, 6, dm901c.white, 1, dm901c.green, 1.8))
    parts.push(dm901Txt(x, y + 4, s, 10.5, dm901c.ink, 'middle', '700'))
  }
  const termNode = (x: number, y: number, s: string, hot: boolean): void => {
    parts.push(`<circle cx="${x}" cy="${y}" r="10.5" fill="${hot ? dm901c.panel2 : dm901c.panel}" fill-opacity="1" stroke="${hot ? dm901c.orange : dm901c.teal}" stroke-width="1.6"/>`)
    parts.push(dm901Txt(x, y + 3.5, s, 10, hot ? dm901c.orange : dm901c.tealInk, 'middle', '700'))
  }
  const edge = (x1: number, y1: number, x2: number, y2: number): void => {
    parts.push(dm901Line(x1, y1 + 10, x2, y2 - 10, dm901c.teal, 1.6))
  }
  varNode(226, 156, 'S')
  edge(226, 156, 116, 196); edge(226, 156, 226, 196); edge(226, 156, 336, 196)
  termNode(116, 202, 'a', false); varNode(226, 202, 'S'); termNode(336, 202, 'b', false)
  edge(226, 202, 176, 240); edge(226, 202, 276, 240)
  varNode(176, 246, 'S'); varNode(276, 246, 'S')
  edge(176, 246, 126, 284); edge(176, 246, 176, 284); edge(176, 246, 226, 284)
  termNode(126, 290, 'a', false); varNode(176, 290, 'S'); termNode(226, 290, 'b', false)
  edge(276, 246, 256, 284); edge(276, 246, 306, 284)
  termNode(256, 290, 'a', false); varNode(306, 290, 'S')
  edge(176, 290, 166, 320); termNode(166, 322, 'ε', true)
  edge(306, 290, 316, 320); termNode(316, 322, 'ε', true)
  // right panel — refuse abbaa
  parts.push(dm901Rect(440, 30, 294, 300, 10, dm901c.white, 0.9, dm901c.sep, 1.6))
  parts.push(dm901Txt(587, 50, 'REFUSE abbaa — bal = 3 − 2 = 1', 10, dm901c.red, 'middle', '700'))
  parts.push(dm901Txt(587, 80, 'the count ledger, first and last:', 9, dm901c.ink, 'middle', '700'))
  parts.push(dm901Rect(460, 92, 254, 30, 6, dm901c.panel2, 0.95, dm901c.amber, 1.6))
  parts.push(dm901Txt(587, 111, 'a\u2019s = 3 · b\u2019s = 2 · bal = +1', 10, dm901c.ink, 'middle', '700'))
  parts.push(dm901Txt(587, 142, 'and the invariant: every G2 production', 9, dm901c.ink, 'middle'))
  parts.push(dm901Txt(587, 158, 'is balance-neutral — aSb, bSa', 9, dm901c.ink, 'middle'))
  parts.push(dm901Txt(587, 174, 'deposit +1 − 1 and −1 + 1; SS', 9, dm901c.ink, 'middle'))
  parts.push(dm901Txt(587, 190, 'glues two neutrals; ε deposits', 9, dm901c.ink, 'middle'))
  parts.push(dm901Txt(587, 206, 'nothing — so balance 0 holds at', 9, dm901c.ink, 'middle'))
  parts.push(dm901Txt(587, 222, 'every sentential form of every', 9, dm901c.ink, 'middle'))
  parts.push(dm901Txt(587, 238, 'derivation, whatever it tries', 9, dm901c.ink, 'middle'))
  parts.push(dm901Txt(587, 268, 'a yield of balance 1 is unreachable —', 9.5, dm901c.red, 'middle', '700'))
  parts.push(dm901Txt(587, 284, 'refused at every length at once,', 9.5, dm901c.red, 'middle', '700'))
  parts.push(dm901Txt(587, 300, 'no derivation attempt needed', 9.5, dm901c.red, 'middle', '700'))
  // census strip
  parts.push(dm901Rect(26, 340, 708, 40, 8, dm901c.panel2, 0.9, dm901c.amber, 1.8))
  parts.push(dm901Txt(380, 363, 'the decision walk: counts first — bal ≠ 0 refuses at once; then prefix scan — a balanced proper prefix means SS, none means the matching wrap; the induction closes either way (the balance theorem as an algorithm)', 9.5, dm901c.ink, 'middle', '700'))
  return dm901Svg(760, 388, 'A membership decision on new balanced-world strings: aababb accepted with its parse tree, abbaa refused by the count invariant', 'Left panel: accepting aababb — the prefix-scan ledger a, aa, aab, aaba, aabab, aababb with running balances +1, +2, +1, +2, +1, 0 — no proper prefix balances, so the wrap aSb applies over the inside abab, which splits: the parse tree drawn beneath, frontier aababb. Right panel: refusing abbaa — the count ledger a-count 3, b-count 2, balance +1, and the balance-neutral invariant of the four productions: unreachable, refused at every length at once. A strip states the decision walk: counts first, prefix scan second, the two-case induction closing either way.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — a type-classification walk: three languages   */
/* through the classifier ladder, each verdict with its witness        */
/* ------------------------------------------------------------------ */
const dm901S3 = (): string => {
  const parts: string[] = []
  parts.push(dm901Txt(380, 16, 'S3 — THE TYPE-CLASSIFICATION WALK — THREE LANGUAGES, RUNG BY RUNG', 11.5, dm901c.ink, 'middle', '700'))
  // header band
  parts.push(dm901Rect(26, 28, 708, 24, 6, dm901c.tealInk, 0.12, dm901c.tealInk, 1.3))
  parts.push(dm901Txt(96, 44, 'THE LANGUAGE', 8.6, dm901c.tealInk, 'middle', '700'))
  parts.push(dm901Txt(288, 44, 'THE CLASSIFIER\u2019S QUESTIONS, IN ORDER', 8.6, dm901c.tealInk, 'middle', '700'))
  parts.push(dm901Txt(562, 44, 'THE VERDICT AND ITS WITNESS', 8.6, dm901c.tealInk, 'middle', '700'))
  const rows: Array<[string, string, string, string, string, string]> = [
    ['0*1*', 'S → 0S | T, T → 1T | ε', 'right-linear grammar? YES — the handover grammar itself', 'TYPE 3 — REGULAR', 'member 001 · non-member 10', dm901c.green],
    ['0ⁿ1ⁿ', 'S → 0S1 | 01 (G1)', 'right-linear? NO — the pumping lemma (the 0-reading loops, the loop pumps the count). single-variable-left? YES', 'TYPE 2 — NOT TYPE 3', 'member 000111 · non-member 001; the wall\u2019s witness', dm901c.amber],
    ['aⁿbⁿcⁿ', 'a never-shrinking grammar (three matched blocks)', 'right-linear? NO. single-variable-left? NO — the CFL pumping argument, named forward. never-shrinking? YES', 'TYPE 1 — NOT TYPE 2', 'member aabbcc · non-member aabcc; named forward', dm901c.orange],
  ]
  rows.forEach((r, i) => {
    const y = 58 + i * 88
    parts.push(dm901Rect(26, y, 708, 88, 0, i % 2 === 0 ? dm901c.panel : dm901c.white, i % 2 === 0 ? 0.45 : 1, dm901c.sep, 1.1))
    parts.push(dm901Txt(96, y + 26, r[0], 15, dm901c.ink, 'middle', '700'))
    parts.push(dm901Txt(96, y + 48, r[1], 8, dm901c.tealInk, 'middle', '700'))
    parts.push(dm901Txt(96, y + 68, 'the language', 7.5, dm901c.mid, 'middle'))
    parts.push(dm901Txt(288, y + 22, 'the walk, in order:', 8.4, dm901c.ink, 'middle', '700'))
    const qas = r[2].split('. ')
    qas.forEach((qa, j) => {
      parts.push(dm901Txt(288, y + 42 + j * 17, qa + (j < qas.length - 1 ? '.' : ''), 8.3, dm901c.ink, 'middle'))
    })
    parts.push(dm901Rect(484, y + 12, 158, 26, 6, dm901c.white, 1, r[5], 1.8))
    parts.push(dm901Txt(563, y + 29, r[3], 9, r[5], 'middle', '700'))
    parts.push(dm901Txt(563, y + 56, r[4], 8.2, dm901c.ink, 'middle', '700'))
    parts.push(dm901Txt(563, y + 74, i === 0 ? 'Kleene\u2019s theorem pairs it with 9.3\u2019s machines' : i === 1 ? 'the pumping lemma\u2019s classic target' : 'the CS shelf owns the exhibit', 7.6, dm901c.mid, 'middle'))
  })
  // census strip
  parts.push(dm901Rect(26, 330, 708, 44, 8, dm901c.panel2, 0.9, dm901c.amber, 1.8))
  parts.push(dm901Txt(380, 348, 'the walk\u2019s law: ask the rungs in order 3, 2, 1 — and every NO needs its pumping argument, never a shrug; the grammar in front of you is not the language\u2019s fate', 9.5, dm901c.ink, 'middle', '700'))
  parts.push(dm901Txt(380, 366, 'the balanced world walks the same ladder: right-linear? no — single-variable-left? yes — type 2, both wraps on a single-variable left side', 9.5, dm901c.tealInk, 'middle'))
  return dm901Svg(760, 386, 'A type-classification walk: 0-star-1-star, 0-to-the-n 1-to-the-n, and a-to-the-n b-to-the-n c-to-the-n rung by rung', 'Three rows, one per language. Row one: 0-star-1-star, grammar S to 0S or T, T to 1T or epsilon — the classifier asks does a right-linear grammar exist, answer yes, so type 3 regular, member 001, non-member 10, Kleene\u2019s theorem pairing it with 9.3\u2019s machines. Row two: 0-to-the-n 1-to-the-n, grammar G1 — right-linear no, by the pumping lemma; single-variable-left yes — so type 2 not type 3, member 000111, non-member 001, the pumping lemma\u2019s classic target. Row three: a-to-the-n b-to-the-n c-to-the-n — right-linear no, single-variable-left no by the CFL pumping argument named forward, never-shrinking yes — type 1 not type 2, member aabbcc, non-member aabcc, the CS shelf owning the exhibit. A strip states the walk\u2019s law: ask the rungs in order, every no needs its pumping argument, and the balanced world walks the same ladder to type 2.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 9.1 — languages and grammars            */
/* ------------------------------------------------------------------ */
export const lessonDm901: Lesson = {
  id: 'dm-languages-and-grammars',
  number: '9.1',
  title: 'Languages and Grammars',
  concepts: [
    'the alphabet, string, and language',
    'the phrase-structure grammar',
    'derivations and parse trees',
    'the Chomsky hierarchy (types 0-3)',
    'the balanced world as the pinned register',
    'ambiguity named',
  ],
  objectives: [
    'Define the alphabet, the string, the empty string ε and the language as a set of strings, run the countability census over a finite alphabet, and read the chapter\u2019s owned languages — $0^n 1^n$, the balanced world, $0^*1^*$ — as sets first and machines second.',
    'Write a phrase-structure grammar $G = (V, T, S, P)$ as a finite machine for making strings, derive strings production by production, and draw the parse tree each derivation leaves behind.',
    'Derive 01, 0011 and 000111 in the pinned grammar $S \\to 0S1 \\mid 01$, price the derivation census — $n$ steps, $2n$ symbols, and at $n = 3$ exactly 3 steps and 6 symbols — and state the unique-parse guarantee the engine counted.',
    'Place a grammar on the Chomsky hierarchy by its production restrictions — type 0 phrase-structure, type 1 context-sensitive, type 2 context-free, type 3 regular — and price the strict inclusions with the witness pair $0^n 1^n$ and $a^n b^n c^n$.',
    'Decide membership in the balanced world $S \\to aSb \\mid bSa \\mid SS \\mid \\varepsilon$ — the eight engine-enumerated strings, the four refused — and read the SS production as the concatenation closure with the compiler\u2019s parser at the door.',
    'Define ambiguity — one string, two parse trees — exhibit the classic $E \\to E + E \\mid E * E$ on $a + b * c$, name the disambiguation move, and price the GATE CS register\u2019s derivation, classification and membership-census items.',
  ],
  prerequisites: ['dm-sets-functions-and-sequences-at-work', 'dm-boolean-expressions-and-their-algebra'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter gate                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The ninth chapter opens the mathematics of computation — the discrete book\u2019s closing arc, where the objects the first eight chapters built (sets, functions, sequences, trees, algebras of symbols) are turned loose on one question: what can a machine do, and what can it never do? The meeting is deliberately a DISCRETE meeting. A machine, in this chapter, is not a physical thing with voltages and clocks — that is Digital Logic Design\u2019s register, named as a neighbour — but a mathematical object: a finite description that either MAKES strings (a grammar) or TESTS strings (an automaton). This first lesson owns the generative side entirely and names the recognition side forward: lesson 9.2 builds the machines with output, the transducers that read a string and write one back; lesson 9.3 builds the recognizers, the machines whose final state is a verdict, and closes the bridge this lesson only names. The book\u2019s positioning contract stands behind the whole arc and is honoured line by line: the Turing ground and the full proof machinery belong to the Theory of Computation shelf on the computer-science side, named forward and never re-taught; Mathematical Logic owns computability; Data Structures owns the parser and the lexer that put these grammars to work; this chapter owns the discrete meeting itself — the languages, the grammars, the machines, the hierarchy.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it was pinned by the engine before a word of the prose existed. First, the vocabulary: the alphabet, the string, the empty string $\\varepsilon$, the language as a SET of strings, the countability census — finitely many strings of each length over a finite alphabet, countably many strings in all — and the table of the languages this chapter owns. Second, the grammar as a machine for making strings: the phrase-structure grammar $G = (V, T, S, P)$, the pinned grammar $G_1$ with productions $S \\to 0S1 \\mid 01$, its three derivations written out in full on $n = 1, 2, 3$ — 01, 0011, 000111 — the derivation census (at $n = 3$: the wrap $S \\to 0S1$ exactly 2 times, then the base once — 3 steps, 6 symbols), and the unique parse tree per $n$. Third, the balanced world: the grammar $G_2$ with productions $S \\to aSb \\mid bSa \\mid SS \\mid \\varepsilon$, its eight engine-enumerated strings ab, ba, abab, abba, baab, baba, aabb, bbaa, its four refused strings aa, bb, aba, abb, the concatenation closure the SS production buys, and the compiler\u2019s parser waiting at the Data Structures door. Fourth, the Chomsky hierarchy: types 0, 1, 2, 3, the strict-inclusion chain with the witness pair — $0^n 1^n$ context-free but not regular, $a^n b^n c^n$ context-sensitive but not context-free — the regular register $0^*1^*$ with its type-3 grammar $S \\to 0S \\mid T$, $T \\to 1T \\mid \\varepsilon$, and the grammar-automaton bridge each type crosses. Fifth, ambiguity: one string, two parse trees, the classic $E \\to E + E \\mid E * E$ on $a + b * c$, and the disambiguation move. Sixth, the exam shape and the chapter arc.',
    },
    /* -------------------------------------------------------------- */
    /* 1. THE VOCABULARY OF LANGUAGES                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Vocabulary of Languages' },
    {
      kind: 'para',
      text: 'Begin with the vocabulary, because every machine in this chapter is downstream of three definitions — the alphabet, the string, and the language — and the three are set-theory and sequence objects wearing new names. An ALPHABET is a finite, nonempty set of symbols: $\\{0, 1\\}$ is the binary alphabet the machine world lives on; $\\{a, b\\}$ is the two-letter alphabet this lesson\u2019s balanced world runs on; the alphabet of English is the 26 letters and its punctuation. A STRING over an alphabet is a finite sequence of symbols from it — 0011 is a string over $\\{0, 1\\}$; abba is a string over $\\{a, b\\}$. The finiteness is load-bearing: no string is infinite, and the chapter never asks about one that is. The LENGTH of a string is the number of symbols in the sequence, written $|w|$ — so $|0011| = 4$ — and there is exactly one string of length 0: the EMPTY STRING $\\varepsilon$, the sequence with no symbols, the additive identity of the string world. Chapter 2 already built sequences as functions from initial segments of the integers; a string is that object with a finite alphabet for its codomain, and concatenation is the sequence-gluing operation defined there. Nothing here is new machinery — it is old machinery re-pointed at symbols.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Alphabet, string, language',
      text: 'An ALPHABET $V$ is a finite, nonempty set of symbols. A STRING over $V$ is a finite sequence of symbols from $V$; its LENGTH $|w|$ is the number of symbols in it, and the one string of length 0 is the EMPTY STRING $\\varepsilon$. The CONCATENATION of strings $u$ and $w$, written $uw$, is the sequence $u$ followed by the sequence $w$, with $|uw| = |u| + |w|$ and $\\varepsilon w = w\\varepsilon = w$. A LANGUAGE over $V$ is any SET of strings over $V$ — any subset of the set $V^*$ of ALL strings over $V$, finite or infinite, empty or full. Thus $\\{01, 10\\}$ is a language, $\\{0^n 1^n : n \\geq 1\\}$ is a language, and $V^*$ itself is a language — the one that contains every string there is over $V$. The engine\u2019s census for the binary alphabet: exactly $2^n$ strings of length $n$, so $\\varepsilon$, 0, 1, 00, 01, 10, 11 are the seven strings of length at most 2.',
    },
    {
      kind: 'para',
      text: 'The set $V^*$ — all strings over $V$, every length at once — deserves its own name, because every language in this chapter is a subset of it. It is the KLEENE STAR of $V$ (named for Stephen Kleene, whose theorem closes the bridge in 9.3): $V^* = V^0 \\cup V^1 \\cup V^2 \\cup \\cdots$, where $V^n$ is the set of strings of length exactly $n$. Two facts about $V^*$ price everything downstream. First, it is CLOSED under concatenation — glue two strings over $V$ and you have another string over $V$, the closure property in exactly the sense chapter 5 defined. Second, it is COUNTABLE, and the census argument is worth writing out slowly because it is the model for every counting argument the chapter makes. List the strings by length: length 0 contributes 1 string, length 1 contributes $k$ (for an alphabet of size $k$), length 2 contributes $k^2$, and so on — each length is a FINITE set, and a countable union of finite sets is countable (the set-theory chapter\u2019s own register). So $V^*$ is infinite but listable: given any string, the list reaches it eventually. For the binary alphabet the count is $1 + 2 + 4 + 8 + \\cdots$ — countably many strings in all.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The Kleene star and the countability census',
      text: 'The KLEENE STAR of an alphabet $V$ is $V^* = \\bigcup_{n \\geq 0} V^n$ — all strings over $V$, every length at once; $V^*$ is closed under concatenation and contains $\\varepsilon$. THE COUNTABILITY CENSUS: over a finite alphabet there are COUNTABLY MANY STRINGS — finitely many ($k^n$) of each length $n$, and the union over lengths is a countable union of finite sets. Thus $V^*$ is countable. The honest companion note: the LANGUAGES over $V$ are the subsets of $V^*$, and there are UNCOUNTABLY MANY of them — the powerset of a countably infinite set is uncountable, Cantor\u2019s diagonal argument, which the Set Theory shelf owns. Since a grammar is itself a finite object — a finite string over a finite alphabet of symbols — there are only countably many grammars. Hence MOST LANGUAGES HAVE NO GRAMMAR AT ALL: the grammars are a countable drop in an uncountable ocean. What the hierarchy of section four prices is exactly how much of that ocean the four grammar types can scoop.',
    },
    {
      kind: 'para',
      text: 'Run the vocabulary cold before the machines arrive. The example block walks the binary alphabet through length 2, tests membership in a concrete language, and builds one concatenation by hand. Then look ahead at the languages this chapter owns, tabled below — they are the registers the engine pinned and the ones the two later lessons will mechanize. Notice what the table is really saying: a language can be pinned by a GRAMMAR (a finite recipe that makes exactly its strings) or by a MACHINE (a finite device that tests strings), and the chapter\u2019s two halves are those two pins. The type column is section four\u2019s subject in advance — read it now as a promise: by the end of this lesson you will be able to place every row of the table on the hierarchy, and to say for two of the rows why the placement is PROPER — why the inner type cannot reach them.',
    },
    {
      kind: 'example',
      title: 'Illustration — reading the vocabulary cold',
      steps: [
        'Take the binary alphabet $V = \\{0, 1\\}$ — the machine world\u2019s home base.',
        'List $V^*$ by length: length 0 owns one string, $\\varepsilon$; length 1 owns 0 and 1; length 2 owns 00, 01, 10, 11 — so seven strings of length at most 2, and $2^n$ of each length $n$ in general.',
        'Test membership: the strings 01 and 001 are both in $V^*$; the language $L = \\{01, 10\\}$ contains 01 but not 001 — membership is a question about a set, answered string by string.',
        'Concatenate: $01$ followed by $10$ is the string 0110, of length 4 — the operation that builds $V^*$ out of nothing, and the same operation the SS production of section three will install inside a grammar.',
        'Now the two views on $L = \\{01, 10\\}$: a GENERATOR for it is the two-production grammar $S \\to 01 \\mid 10$ — every string it makes is in $L$, and both members are made; a RECOGNIZER for it is any machine that answers YES on exactly those two strings and NO on every other — the two halves of the chapter in miniature.',
      ],
      answer: 'Over $\\{0, 1\\}$: the strings through length 2 are $\\varepsilon$, 0, 1, 00, 01, 10, 11 — $2^n$ per length, countably many in all; $L = \\{01, 10\\}$ is a language; 0110 is the concatenation of 01 with 10; and every language pins to a generator (grammar) or a recognizer (machine) — the chapter\u2019s two halves.',
    },
    {
      kind: 'table',
      caption: 'The languages this chapter owns — the registers the engine pinned and the ones the sibling lessons mechanize. The type column is section four\u2019s promise: by the end of this lesson every row is placeable on the Chomsky hierarchy, and two of the placements are provably proper.',
      head: ['the language', 'the description', 'the grammar or machine that owns it', 'its type', 'its home'],
      rows: [
        ['$\\{0^n 1^n : n \\geq 1\\}$', 'all 0s before all 1s, in equal numbers', '$G_1$: $S \\to 0S1 \\mid 01$', 'type 2 — context-free, NOT regular', 'this lesson, section two'],
        ['the balanced world', 'as many a\u2019s as b\u2019s, any order', '$G_2$: $S \\to aSb \\mid bSa \\mid SS \\mid \\varepsilon$', 'type 2 — context-free', 'this lesson, section three'],
        ['$0^*1^*$', 'any number of 0s, then any number of 1s', '$S \\to 0S \\mid T$, $T \\to 1T \\mid \\varepsilon$', 'type 3 — regular', 'this lesson + 9.3\u2019s recognizer'],
        ['even-length binary strings', 'length divisible by 2', '$S \\to 0A \\mid 1A \\mid \\varepsilon$, $A \\to 0S \\mid 1S$', 'type 3 — regular', 'this lesson\u2019s exercises'],
        ['palindromes over $\\{a, b\\}$', 'reads the same both directions', '$S \\to aSa \\mid bSb \\mid a \\mid b \\mid \\varepsilon$', 'type 2 — NOT type 3', 'named forward, the exercises'],
        ['binary strings divisible by 3', 'the value read as binary, mod 3, is 0', 'the three-state recognizer of 9.3', 'type 3 — regular', 'lesson 9.3\u2019s pinned machine'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Two views of one language — generation and recognition',
      text: 'A language is a SET, and the set-theory chapter taught that a set can be pinned two ways: by a GENERATOR that manufactures exactly the members, or by a RECOGNIZER that answers membership questions. This lesson builds the generators — the GRAMMARS, finite recipes whose productions make strings; lesson 9.2 and lesson 9.3 build the machines — the transducers that write output strings and the recognizers whose final state is a verdict. The bridge between the two views is the chapter\u2019s deepest theorem-shaped fact: each rung of the Chomsky hierarchy pairs a grammar type with a machine class — type 3 grammars with finite-state machines, type 2 with stack machines, type 1 with bounded-tape machines, type 0 with Turing machines — and the pairing is EXACT: the languages the grammars of a type generate are precisely the languages the machines of the paired class recognize. For type 3 that theorem has a name — Kleene\u2019s theorem, 9.3\u2019s summit. Keep the two directions straight from the first page: a grammar MAKES a string (top-down, from the start symbol outward); a machine TESTS a string (left to right, symbol by symbol). Confusing the two directions is the classic gate error, and section four\u2019s warn box prices it.',
    },
    /* -------------------------------------------------------------- */
    /* 2. THE GRAMMAR AS A MACHINE FOR MAKING STRINGS                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Grammar as a Machine for Making Strings' },
    {
      kind: 'para',
      text: 'A PHRASE-STRUCTURE GRAMMAR is a finite machine for making strings — a rewrite system with four parts. The VARIABLES $V$ (also called nonterminals) are the working symbols, the scaffolding that will be consumed before the string is finished; the TERMINALS $T$ are the alphabet of the target language, and the two sets are disjoint. The START SYMBOL $S$ is the variable every run begins from. The PRODUCTIONS $P$ are the machine\u2019s move set: each is an instruction $u \\to v$ saying that in any working string, an occurrence of $u$ may be replaced by $v$. A grammar RUNS by rewriting: begin with the single symbol $S$, apply productions one at a time to the working string, and every time a replacement removes the last remaining variable, a finished terminal string drops out. The set of all strings that can drop out this way is the language the grammar generates. The miracle of compression — the whole reason the model is worth a chapter — is that a FINITE object, four parts and a finite move set, can pin an INFINITE language: two well-chosen productions can encode a pattern that runs forever, and the grammar never grows a symbol to do it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Phrase-structure grammar, derivation, language of a grammar',
      text: 'A PHRASE-STRUCTURE GRAMMAR is a 4-tuple $G = (V, T, S, P)$: a finite set $V$ of VARIABLES, a finite alphabet $T$ of TERMINALS with $V \\cap T = \\emptyset$, a START SYMBOL $S \\in V$, and a finite set $P$ of PRODUCTIONS $u \\to v$ where $u$ is a string over $V \\cup T$ containing at least one variable and $v$ is any string over $V \\cup T$. If a working string $x$ contains $u$ and $y$ is obtained from $x$ by replacing one occurrence of $u$ with $v$, then $x$ DIRECTLY DERIVES $y$, written $x \\Rightarrow y$; a chain $S = w_0 \\Rightarrow w_1 \\Rightarrow \\cdots \\Rightarrow w_n = w$ is a DERIVATION of $w$ ($n$ steps), written $S \\Rightarrow^* w$; each intermediate $w_i$ is a SENTENTIAL FORM. The LANGUAGE of $G$ is $L(G) = \\{w \\in T^* : S \\Rightarrow^* w\\}$ — exactly the terminal strings reachable from the start symbol. Thus a grammar is a GENERATOR: it manufactures its language, member by member, and every member arrives with its derivation as a certificate.',
    },
    {
      kind: 'para',
      text: 'Now meet the engine\u2019s first pinned grammar, and give it a name for the rest of the chapter: $G_1$ has variables $V = \\{S\\}$, terminals $T = \\{0, 1\\}$, start symbol $S$, and exactly two productions: $S \\to 0S1$ and $S \\to 01$. Read them as a pair of moves. The first is the WRAP: replace $S$ by 0 on the left, $S$ in the middle, 1 on the right — whatever the inner $S$ eventually becomes, the wrap will deposit one more 0 on the far left and one more 1 on the far right of it. The second is the BASE, the exit: replace $S$ by the finished pair 01 and leave no variables behind. A derivation of $G_1$ is therefore a dialogue between wrapping and exiting: wrap $k$ times, then exit, and the string that drops out is $k$ 0s fused to $k$ 1s. Three derivations, written out in full — the engine verified each line, and the example block runs them cold.',
    },
    {
      kind: 'example',
      title: 'Illustration — the three derivations of G1, written out',
      steps: [
        'Take $n = 1$ — the base alone: $S \\Rightarrow 01$. One step, two symbols: the shortest member of the language, a single 0 fused to a single 1.',
        'Take $n = 2$ — one wrap, then the base: $S \\Rightarrow 0S1 \\Rightarrow 0\\,01\\,1 = 0011$. Two steps, four symbols: the wrap deposits the outer 0 and the outer 1, the base fills the middle with 01.',
        'Take $n = 3$ — two wraps, then the base: $S \\Rightarrow 0S1 \\Rightarrow 00S11 \\Rightarrow 000111$. The production $S \\to 0S1$ is applied exactly 2 times, then $S \\to 01$ once — 3 steps, 6 symbols, and the yield is 000111.',
        'Read the three side by side: every derivation of $G_1$ has the same shape — wrap $n - 1$ times, then exit — and the sentential forms grow as $S$, $0S1$, $00S11$, $\\ldots$, $0^{n-1} S\\, 1^{n-1}$, then finish as $0^n 1^n$: the strings 01, 0011, 000111, and onward forever.',
        'And the parse is UNIQUE per $n$: while an $S$ is alive the only question is wrap-again or exit, and the number of wraps decides $n$ outright — the engine counted exactly one derivation per $n$.',
      ],
      answer: 'G1 derives 01 in 1 step, 0011 in 2 steps, and 000111 in 3 steps — at $n = 3$ the wrap $S \\to 0S1$ exactly 2 times then the base once, 3 steps and 6 symbols — and every derivation is unique per $n$.',
    },
    {
      kind: 'figure',
      caption: 'The derivation of 0011, written as a rewrite chain. Left: the grammar $G_1$ — two productions only, one variable, terminals $\\{0, 1\\}$. Right: the sentential forms boxed in sequence — $S$, then $0S1$ after one wrap, then $0011$ after the base lands inside — each arrow labelled with the production applied. The census strip prices the general law: $n$ steps and $2n$ symbols for $0^n 1^n$; at $n = 3$ the wrap exactly 2 times then the base once — 3 steps, 6 symbols, engine-verified line by line.',
      svg: dm901F1(
        'The derivation of 0011 in G1 as a rewrite chain of sentential forms',
        'Left panel: the grammar G1 — the wrap production S to 0S1 and the base production S to 01, with the alphabet 0 and 1 and start symbol S. Right panel: three boxed sentential forms stacked vertically and joined by orange arrows — S, then 0S1 after applying the wrap, then 0011 after the base replaces the inner S — with the surviving S highlighted in each form. A strip beneath states the derivation census: n equals 2 applies the wrap once then the base once, 2 steps and 4 symbols; n equals 3 applies the wrap exactly 2 times then the base once, 3 steps and 6 symbols; in general n steps and 2n symbols for the string of n 0s fused to n 1s.',
      ),
    },
    {
      kind: 'para',
      text: 'Every derivation leaves a tree behind, and the tree is often the more useful record. Build it as the derivation runs: each time a production $u \\to v$ is applied to an occurrence of the variable, draw the left side as a parent node and the symbols of the right side as its children, left to right. When the derivation finishes, the interior nodes are exactly the variables the derivation consumed, the leaves are the terminal symbols, and the frontier — the leaves read left to right — is the derived string. The tree carries what the bare chain does not: STRUCTURE. The chain $S \\Rightarrow 0S1 \\Rightarrow 0011$ records what happened; the tree records what the string is MADE OF — which 1 belongs to which 0, which wrap contains which. A compiler cares about exactly this: to evaluate, or translate, or optimize a string, the machine needs the shape, not just the membership verdict — and section five shows what happens when one string owns two different shapes. Figure F2 draws the parse tree of 000111 — three levels of wrapping, the base at the bottom, the frontier 000111.',
    },
    {
      kind: 'figure',
      caption: 'The parse tree of 000111 — the UNIQUE tree $G_1$ leaves for $n = 3$. The root $S$ wraps once ($S \\to 0S1$), its middle $S$ wraps again, the innermost $S$ exits by the base $S \\to 01$; the frontier, read left to right, is 000111. The census panel: at $n = 3$ the wrap exactly 2 times then the base once — 3 steps, 6 symbols — and the engine counted exactly ONE derivation per $n$: while an $S$ lives, the only choice is wrap-or-exit, and the wrap count IS $n$. A deterministic grammar, unambiguous by construction.',
      svg: dm901F2(
        'The parse tree of 000111 in G1 — the unique tree per n, with frontier 000111',
        'A parse tree panel: the root S at the top expands by the production S to 0S1 into children 0, S, 1; the middle S expands again into 0, S, 1; the innermost S expands by the base S to 01 into leaves 0 and 1. The frontier bracket beneath gathers the six leaves — 0, 0, 0, 1, 1, 1 — the derived string 000111. A census panel to the right states: n equals 3 applies the wrap twice then the base once, 3 steps and 6 symbols; the wrap is forced at every step until the base is chosen, so there is exactly one tree per n — the engine counted one derivation per n, a deterministic grammar, unambiguous by construction.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The derivation census of G1',
      statement: 'Claim: the derivation of $0^n 1^n$ in $G_1$ takes exactly $n$ steps — the production $S \\to 0S1$ applied exactly $n - 1$ times, then $S \\to 01$ applied once — and the derived string carries exactly $2n$ symbols.',
      steps: [
        {
          label: 'Each wrap goes to the outside',
          formula: 'S \\Rightarrow 0S1 \\Rightarrow 00S11 \\Rightarrow \\;\\cdots\\; \\Rightarrow 0^{k}\\,S\\,1^{k}',
          explanation: 'After $k$ wraps the sentential form is $0^k S 1^k$: each application of $S \\to 0S1$ deposits one more 0 on the far left and one more 1 on the far right of the surviving $S$.',
        },
        {
          label: 'The base is the only exit',
          formula: '0^{n-1}\\,S\\,1^{n-1} \\Rightarrow 0^{n-1}\\,01\\,1^{n-1} = 0^n 1^n',
          explanation: 'The base $S \\to 01$ replaces the last surviving variable, and its two symbols fuse with the flanks: $n - 1$ 0s plus one more, then $n - 1$ 1s with one more in front of them — $n$ 0s before $n$ 1s.',
        },
        {
          label: 'Count the steps and the symbols',
          formula: '(n - 1) \\text{ wraps} + 1 \\text{ base} = n \\text{ steps}, \\qquad 2n \\text{ symbols}',
          explanation: 'The engine\u2019s pinned census: at $n = 3$ the wrap exactly 2 times then the base once — 3 steps, 6 symbols; at $n = 2$, 2 steps and 4 symbols; at $n = 1$, 1 step and 2 symbols — the pair (01, 0011, 000111) each priced.',
        },
        {
          label: 'The parse is unique per n',
          formula: '\\text{exactly one parse tree per } n',
          explanation: 'While an $S$ lives, the sentential form is $0^k S 1^k$ — one variable, two productions, and the only choice is wrap-again or exit. The number of wraps IS $n$, so each $n$ owns exactly one derivation; the engine counted one per $n$, and $G_1$ is deterministic.',
        },
      ],
      result: 'The census, closed: $n$ steps, $2n$ symbols, exactly one tree per $n$ — a deterministic, unambiguous grammar whose language is $\\{0^n 1^n : n \\geq 1\\}$, pinned string by string as 01, 0011, 000111, and onward.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The language of G1 — and its first honest wall',
      text: '$L(G_1) = \\{0^n 1^n : n \\geq 1\\}$ — every string with all its 0s before all its 1s, in EQUAL numbers. Thus 01, 0011 and 000111 are in (the derivations above), while 001 is NOT (two 0s, one 1 — the base fuses in equal numbers, always), 0101 is NOT (the wraps never interleave: each 0 lands left of every 1), and 10 is NOT (the wrap always opens with 0). The wall this language hits: $L(G_1)$ is NOT REGULAR — it is the PUMPING LEMMA\u2019s classic target, named here and priced in section four. The intuition, one line: a finite machine has a finite number of states, and to enforce equal numbers of two symbols it must COUNT to $n$ — the 0s must be remembered against the 1s, and no fixed pile of states can hold an unbounded count. The formal lemma and its proof are 9.3\u2019s register and the CS shelf\u2019s ground — named forward, never re-taught here.',
    },
    {
      kind: 'para',
      text: 'Stand back and read what $G_1$ just demonstrated, because it is the chapter\u2019s compactness contract in miniature. The grammar is four small parts and two productions — a finite object you can write on a coin. Its language is infinite — 01, 0011, 000111, and one more member for every $n$ you will ever name. Nothing in the grammar grew to make that happen: the recursion $S \\to 0S1$ IS the infinity, and the base $S \\to 01$ is the door out of it. This is the sense in which a grammar is a machine for making strings: not a machine that runs forever, but a finite recipe whose unfoldings never run out. And the two views of section one are already visible — $G_1$ GENERATES $\\{0^n 1^n\\}$ by wrapping; the question a recognizer must answer is membership, and 9.3\u2019s machines will answer it for the regular registers while the pumping lemma holds this one outside their door. One more door opens here: the parse tree is the compiler\u2019s currency. The parser of Data Structures — the lexer\u2019s downstream partner — is exactly a machine that turns a token stream into a parse tree, and every ambiguity (section five\u2019s subject) is a place where the tree is not determined. The grammar-makes, machine-tests contract of section one is the whole chapter, already running.',
    },
    /* -------------------------------------------------------------- */
    /* 3. THE BALANCED WORLD                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Balanced World' },
    {
      kind: 'para',
      text: 'The second pinned grammar trades $G_1$\u2019s one-sided order for a two-sided balance. Call it $G_2$: variables $V = \\{S\\}$, terminals $T = \\{a, b\\}$, start $S$, and four productions — $S \\to aSb$, $S \\to bSa$, $S \\to SS$, $S \\to \\varepsilon$. Read the two terminal letters as BRACKETS: a opens, b closes. Then the four productions read: WRAP LEFT — put an opening bracket outside and a closing bracket inside ($aSb$: whatever $S$ becomes gets an a on the left and a b on the right); WRAP RIGHT — the mirror ($bSa$: close outside, open inside — the right-to-left bracket, the thing $G_1$ could never say); SPLIT — the concatenation $SS$, two independent balanced pieces glued side by side; and EXIT — $S \\to \\varepsilon$, the empty string, so the world\u2019s floor $\\varepsilon$ is a member too (one step from the start). The language this grammar generates is the BALANCED WORLD, and the engine closed the productions from $\\varepsilon$ through four rounds to census it: exactly eight strings of length 2 or 4 — every one engine-enumerated, and every refusal engine-confirmed.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The balanced-world grammar G2, and the census',
      text: 'The BALANCED-WORLD GRAMMAR is $G_2$: $V = \\{S\\}$, $T = \\{a, b\\}$, start $S$, productions $S \\to aSb \\mid bSa \\mid SS \\mid \\varepsilon$ — read a/b as brackets, a opening and b closing. The engine\u2019s census of $L(G_2)$ through length 4 — the closure of the four productions started from $S$, every derivation enumerated — is exactly the EIGHT strings ab, ba, abab, abba, baab, baba, aabb, bbaa (together with $\\varepsilon$ itself), and the four test strings aa, bb, aba, abb are OUTSIDE — refused. Thus ab and ba are the two one-wrap strings; the six strings with two a\u2019s and two b\u2019s are ALL in; and no string with unequal counts can ever be in — the balance invariant of the theorem box below. The honest naming: this is the COUNTING half of the bracket contract; the nesting half (never close more than has been opened) is a stronger language, the parser\u2019s door, priced two boxes down.',
    },
    {
      kind: 'para',
      text: 'Walk the census. Length 2 first: ab is one left-wrap around nothing — $S \\Rightarrow aSb \\Rightarrow a\\varepsilon b = ab$ — and ba is one right-wrap around nothing — $S \\Rightarrow bSa \\Rightarrow b\\varepsilon a = ba$. Note the honest surprise hiding in ba: the right-to-left bracket is IN the balanced world, and $G_1$ could never produce its analogue — the price of the $bSa$ production. Length 4 next, all six strings with two a\u2019s and two b\u2019s, each with a derivation you can check in one line: abba by the split — $S \\Rightarrow SS \\Rightarrow ab \\cdot ba$; baab by the split — $SS \\Rightarrow ba \\cdot ab$; baba by the split — $SS \\Rightarrow ba \\cdot ba$; aabb by the left-wrap over ab — $S \\Rightarrow aSb \\Rightarrow a(ab)b$; bbaa by the right-wrap over ba — $S \\Rightarrow bSa \\Rightarrow b(ba)a$; and abab by EITHER road — the split $SS \\Rightarrow ab \\cdot ab$ or the wrap $S \\Rightarrow aSb \\Rightarrow abSab \\Rightarrow abab$ (a right-wrap inside a left-wrap). Figure F3 lays the whole census out as a bracket grid: the eight members with their derivations and their nesting verdicts, the four refusals struck out with their count ledgers.',
    },
    {
      kind: 'figure',
      caption: 'The balanced world as a bracket census. The grammar band: $S \\to aSb \\mid bSa \\mid SS \\mid \\varepsilon$, a/b read as brackets. The eight engine-enumerated members in the grid — ab, ba, abab, abba, baab, baba, aabb, bbaa — each with its bracket reading, its one-line derivation, and its nesting verdict: three are well-nested brackets (ab, abab, aabb), five are not (ba, abba, baab, baba, bbaa — the right-wrap\u2019s honest price). The refused four struck out below with their count ledgers: aa ($2 - 0$), bb ($0 - 2$), aba ($2 - 1$), abb ($1 - 2$) — no equal counts, no membership. The census strip: the engine closed the productions from $\\varepsilon$ through four rounds — all eight in, all four refused outside.',
      svg: dm901F3(
        'The balanced world of G2 as a bracket census: eight members, four refusals, with derivations and nesting verdicts',
        'A grammar band states the four productions S to aSb, bSa, SS, and epsilon, with a and b read as brackets. A grid of eight cells shows the members ab, ba, abab, abba, baab, baba, aabb, bbaa — each with its bracket reading (open and close parens), a one-line derivation such as SS gives ab times ba for abba, and a nesting tag: nested for ab, abab and aabb; not nested for ba, abba, baab, baba and bbaa. A refusal strip shows aa, bb, aba and abb struck out with count ledgers a minus b equal to 2 minus 0, 0 minus 2, 2 minus 1 and 1 minus 2. A census strip states that the engine-enumerated closure confirms all eight members in and all four refusals outside, and that the counting contract is what the grammar pins while the nesting contract is the parser\u2019s door.',
      ),
    },
    {
      kind: 'para',
      text: 'Now the refusals, and the reason they are refused. The four test strings aa, bb, aba, abb are not in the balanced world, and the engine\u2019s closure never reaches them — but the deeper reason is an INVARIANT, the kind of counting argument the discrete toolkit exists to run. Define the balance of a string, $\\text{bal}(w)$, as the number of a\u2019s minus the number of b\u2019s. Every one of $G_2$\u2019s four productions is balance-neutral: $aSb$ deposits one a and one b ($+1 - 1 = 0$), $bSa$ deposits one b and one a ($-1 + 1 = 0$), $SS$ glues two neutral pieces, and $\\varepsilon$ deposits nothing. Start from $S$ — balance 0, no terminals — and every sentential form the grammar can ever reach carries balance 0, because each rewrite swaps one neutral piece for another. So every derivable string has EQUAL COUNTS, and the refusals die on their ledgers: aa has balance 2, bb has balance $-2$, aba has balance 1, abb has balance $-1$ — none of them can be the yield of a derivation whose every step preserved zero. The example block walks three derivations and one refusal by hand.',
    },
    {
      kind: 'example',
      title: 'Illustration — three members derived, one refusal priced',
      steps: [
        'Derive abba by the split: $S \\Rightarrow SS \\Rightarrow (aSb)(bSa) \\Rightarrow (a\\varepsilon b)(b\\varepsilon a) = ab \\cdot ba = abba$ — two one-wrap pieces, glued.',
        'Derive baab the same road: $S \\Rightarrow SS \\Rightarrow (bSa)(aSb) \\Rightarrow ba \\cdot ab = baab$ — and note the reading: )( () — not well-nested, but balanced: the grammar never asked for nesting, only for counts.',
        'Derive bbaa by the right-wrap over ba: $S \\Rightarrow bSa \\Rightarrow b\\,(bSa)\\,a \\Rightarrow b\\,(b\\varepsilon a)\\,a = bbaa$ — the mirror wrap doing what $G_1$ never could.',
        'Now refuse aa: its ledger reads bal(aa) $= 2 - 0 = 2$, and every sentential form of $G_2$ has balance 0 — each production is balance-neutral, so 0 is preserved from the start symbol to the yield. A string of balance 2 is unreachable, whatever the derivation tries.',
        'Hence the census reads two ways at once: enumeration (the engine closed the world and aa is not in it) and INVARIANT (no derivation can ever end at balance 2) — the second is a proof for all lengths at once, and the L6 ladder runs it formally.',
      ],
      answer: 'abba $\\Rightarrow SS \\Rightarrow ab \\cdot ba$; baab $\\Rightarrow SS \\Rightarrow ba \\cdot ab$; bbaa $\\Rightarrow bSa \\Rightarrow b(ba)a$ — all three members by hand; and aa is refused because bal(aa) $= 2 \\neq 0$ while every $G_2$ production preserves balance 0: the invariant kills it at every length at once.',
    },
    {
      kind: 'para',
      text: 'The invariant prices one direction of a theorem, and the theorem is worth stating whole because it is the lesson\u2019s first characterization: the balanced world is EXACTLY the equal-count strings. Direction one you have already seen: every derivable string has equal counts (the balance invariant — closure under the productions). Direction two is the converse, and its proof is a two-case induction that doubles as a MEMBERSHIP ALGORITHM: given any equal-count string, the grammar can build it. The split: if some proper prefix of $w$ is itself balanced, cut there — $SS$ glues the two halves, each shorter, each still equal-count, and induction finishes them. The wrap: if no proper prefix is balanced, then the running balance — which moves by $\\pm 1$ per symbol and returns to 0 only at the very end — never touches 0 in between, so it keeps one constant sign on proper prefixes. If the a\u2019s lead, the string starts with a and must end with b, so $w = a\\,u\\,b$ with $u$ still equal-count — the wrap $aSb$ finishes it; if the b\u2019s lead, $w = b\\,u\\,a$ and $bSa$ does. Either way the induction closes, and the SS production IS the concatenation closure of section one installed inside a grammar: if $u$ and $v$ are balanced, so is $uv$ — the same glue that built $V^*$, now a production.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The balance theorem',
      text: 'THE BALANCED WORLD IS EXACTLY THE EQUAL-COUNT STRINGS: $L(G_2) = \\{w \\in \\{a, b\\}^* : |w|_a = |w|_b\\}$. Thus the eight-string census of the figure is not a coincidence of length 4 — it is the first two layers of a pattern that runs forever, and every refusal is a count away from membership. Direction 1 (closure): every production is balance-neutral, so every derivable string has $\\text{bal} = 0$ — hence aa, bb, aba, abb are refused, and every unbalanced string with them. Direction 2 (the converse, by induction on length): a nonempty equal-count string either has a balanced proper prefix — cut and let $SS$ glue the two shorter halves — or has no balanced proper prefix, in which case the running balance keeps a constant sign: a-heavy forces $w = aub$ for the wrap $aSb$, b-heavy forces $w = bua$ for the wrap $bSa$; either way the inner $u$ is shorter and still equal-count, and the induction closes. The two-case proof doubles as a membership algorithm — the exercise ladder runs it on new strings.',
    },
    {
      kind: 'para',
      text: 'The parenthesis reading deserves its own careful paragraph, because here is where the honest note matters. Read a as ( and b as ). The balanced world — equal-count strings — is the COUNTING half of the bracket contract a compiler actually checks: as many opens as closes. But the compiler checks a second, stronger half as well: NESTING — no prefix may close more than it has opened. The two contracts are different languages. The string ba reads )( — equal counts, in $L(G_2)$, but badly nested: it closes a bracket that was never opened. So is abba: it reads ())( — after the first pair closes, a second close arrives with nothing open to meet it. The properly-nested language — every prefix carries opens $\\geq$ closes, and the totals match — is the classic DYCK language, and it is ALSO context-free: its grammar is $S \\to (S) \\mid SS \\mid \\varepsilon$ — the same shape as $G_2$ with the two one-sided wraps $aSb$, $bSa$ replaced by the single nested wrap $(S)$. In the eight-string census exactly THREE members are well-nested — ab as (), abab as ()(), aabb as (()) — and five are balanced but not nested: ba as )(, abba as ())(, baab as )((), baba as )()(, bbaa as ))((. The parser of Data Structures — the compiler\u2019s bracket-checker, the doorway lesson — owns the nested contract: when it checks your brackets, it is running the Dyck membership test, and the stack it uses is the pushdown machine of section four\u2019s type-2 pairing. This lesson pins the counting core; the nesting door is named forward.',
    },
    {
      kind: 'para',
      text: 'One more face of the SS production, because it opens the door section five walks through. The split production gives the grammar a CHOICE that $G_1$ never had: abab can arrive by the split $SS \\Rightarrow ab \\cdot ab$, or by the left-wrap around a right-wrap — $S \\Rightarrow aSb \\Rightarrow abSab \\Rightarrow abab$ — and these are two genuinely different DERIVATIONS, not one derivation written twice: they leave two different PARSE TREES behind. Tree 1 has SS at the root, two independent ab branches; tree 2 has aSb at the root with bSa nested inside. Same string, two shapes — and further shapes exist besides (a left-wrap around a split with an empty right half also yields abab). Figure F4 draws the two cleanest trees. A grammar in which one string owns two parse trees has a name — AMBIGUOUS — and the name comes with a compiler\u2019s warning: if the tree is what a program MEANS, two trees is two meanings. That is section five\u2019s whole subject; the balanced world has already shown you the phenomenon.',
    },
    {
      kind: 'figure',
      caption: 'The parse trees of abab in $G_2$ — one string, two shapes. Tree 1, the SS parse: the root splits into two independent one-wrap subtrees, each yielding ab — the concatenation reading (ab)(ab), chain $S \\Rightarrow SS \\Rightarrow ab \\cdot ab$. Tree 2, the wrap parse: the root is the left-wrap $aSb$, its middle is the right-wrap $bSa$, the empty string at the heart — the nesting reading a(ba)b, chain $S \\Rightarrow aSb \\Rightarrow abSab \\Rightarrow abab$. Both frontiers read abab. One string, two trees — ambiguity inside the balanced world, section five\u2019s door already open (and further shapes exist: a wrap around an $\\varepsilon$-sided split).',
      svg: dm901F4(
        'Two parse trees for abab in G2 — the SS split and the nested wrap, two shapes for one string',
        'Two parse trees side by side. Left tree, the SS parse: root S splits by the SS production into two S children, each expanding by aSb with the inner S going to epsilon — leaves a and b in each half, frontier abab, the concatenation reading. Right tree, the wrap parse: root S expands by aSb into a, S, b; the middle S expands by bSa into b, S, a; the innermost S goes to epsilon — frontier abab, the nesting reading. A strip beneath states that one string owning two trees is ambiguity — already alive inside the balanced world — with further shapes existing, and that section five names the property and the compiler\u2019s warning that comes with it.',
      ),
    },
    /* -------------------------------------------------------------- */
    /* 4. THE CHOMSKY HIERARCHY                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chomsky Hierarchy' },
    {
      kind: 'para',
      text: 'Two grammars are now on the table, and the natural question is a classification question: WHICH LANGUAGES CAN WHICH GRAMMARS REACH? The answer is the Chomsky hierarchy, and its genius is that the classification runs on the SHAPE OF THE PRODUCTIONS alone — no machines needed, no derivations run, just a look at what stands on the two sides of each arrow. Four types, numbered 0, 1, 2, 3 from the least restricted to the most. Type 0, PHRASE-STRUCTURE: productions $u \\to v$ unrestricted — this section\u2019s own definition, the grammar as defined. Type 1, CONTEXT-SENSITIVE: productions never shrink — the left side is at least as long as the right, $|u| \\leq |v|$ (with $S \\to \\varepsilon$ permitted at the start when $S$ never appears on a right side). Type 2, CONTEXT-FREE: a single VARIABLE on the left — $A \\to \\gamma$, the rest free. Type 3, REGULAR: the right side is a single terminal, or a terminal then a variable — $A \\to aB$ or $A \\to a$, the RIGHT-LINEAR shape (the mirror left-linear shape has the same power). Every restriction is a loss: each type\u2019s grammars are also grammars of every less-restricted type, so the four language classes nest — and the nesting is STRICT at every wall, which is the theorem this section prices.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The four types, by their productions',
      text: 'TYPE 0 — PHRASE-STRUCTURE (unrestricted): productions $u \\to v$ with no restriction; generates the RECURSIVELY ENUMERABLE languages. TYPE 1 — CONTEXT-SENSITIVE: $u \\to v$ with $|u| \\leq |v|$ — productions never shrink (with $S \\to \\varepsilon$ allowed at the start when $S$ stays off every right side). TYPE 2 — CONTEXT-FREE: a single variable on the left, $A \\to \\gamma$ — the wrap shape. TYPE 3 — REGULAR: right-linear, $A \\to aB \\mid a$ (left-linear has the same power). Thus $G_1$ ($S \\to 0S1 \\mid 01$) and $G_2$ ($S \\to aSb \\mid bSa \\mid SS \\mid \\varepsilon$) are BOTH type 2 — every production has the single variable $S$ on the left — and the regular register $S \\to 0S \\mid T$, $T \\to 1T \\mid \\varepsilon$ is type 3 — every right side is a terminal, a terminal then a variable, or empty. And the nesting is strict: regular $\\subsetneq$ context-free $\\subsetneq$ context-sensitive $\\subsetneq$ recursively enumerable, each wall witnessed by a language of the outer type no inner grammar can reach.',
    },
    {
      kind: 'para',
      text: 'Walk the walls with the engine\u2019s witness pair. THE FIRST WALL — regular inside context-free, properly: the witness is $0^n 1^n$, this lesson\u2019s own $G_1$-language. It is context-free: $G_1$ derives it (section two, the derivations 01, 0011, 000111). It is NOT regular — the pumping lemma\u2019s classic target, named — and the pigeonhole intuition is worth a whole derivation block below: a recognizer with finitely many states cannot enforce equal counts, because somewhere its 0-reading must loop, and whatever a loop can do once it can do again, breaking the count. THE SECOND WALL — context-free inside context-sensitive, properly: the witness is $a^n b^n c^n$, named forward. It is context-sensitive (a never-shrinking grammar for it exists — three matched blocks, the CS shelf exhibits it and Theory of Computation owns the exhibit). It is NOT context-free: a context-free grammar matches its wraps nested, inside-out, pair against pair — two matched groups it can hold, but three groups matched ACROSS each other force it to match one pair while a third group straddles the seam, and no nesting of pairs can do that. The honest note: the formal proof is the CFL pumping argument, the CS shelf\u2019s ground — named forward, never re-taught. THE THIRD WALL — context-sensitive inside recursively enumerable, properly: the witnesses live on the Turing ground, the halting register among them — Theory of Computation\u2019s shelf and Mathematical Logic\u2019s computability chapter own that ground, named forward once and honoured.',
    },
    {
      kind: 'derivation',
      title: 'Why $0^n 1^n$ is not regular — the pumping intuition',
      statement: 'The classic non-regularity argument, run on $G_1$\u2019s own language. The formal pumping lemma is 9.3\u2019s register and the CS shelf\u2019s ground; what follows is the intuition, priced by the pigeonhole principle — the counting toolkit\u2019s oldest tool.',
      steps: [
        {
          label: 'Suppose a finite recognizer exists',
          formula: '\\text{a machine with } p \\text{ states decides } \\{0^n 1^n\\}',
          explanation: 'Assume, for contradiction, that some finite-state recognizer decides the language: finitely many states — say $p$ of them — and a verdict on every input string.',
        },
        {
          label: 'Feed it the 0-half',
          formula: '0, 00, 000, \\ldots, 0^p \\text{ read from state } s_0',
          explanation: 'Run the $p + 1$ prefixes $0, 00, \\ldots, 0^p$ from the start. There are only $p$ states, so by the PIGEONHOLE PRINCIPLE two different prefixes land in the same state: say $0^i$ and $0^j$ with $i \\neq j$.',
        },
        {
          label: 'The loop can be repeated',
          formula: '0^i \\equiv 0^j \\;\\Longrightarrow\\; 0^{i + k} 1^n \\text{ gets the same verdict as } 0^{j + k} 1^n',
          explanation: 'If two prefixes end in the same state, the machine cannot tell them apart — whatever verdict it gives a continuation after $0^i$, it gives the SAME verdict after $0^j$, because its future depends only on its current state. The stretch $0^{j-i}$ between them is a pump: repeatable any number of times.',
        },
        {
          label: 'Pump and break the contract',
          formula: '0^n 1^n \\text{ accepted} \\;\\Longrightarrow\\; 0^{\\,n + (j-i)} 1^n \\text{ also accepted} \\;\\Longrightarrow\\; \\text{equal counts broken}',
          explanation: 'Take $n \\geq i$ with $0^n 1^n$ accepted. Pumping the loop adds $j - i \\geq 1$ extra 0s: the machine must also accept $0^{n + (j-i)} 1^n$ — which has MORE 0s than 1s and is not in the language. Contradiction: no finite recognizer exists, and $\\{0^n 1^n\\}$ is not regular.',
        },
      ],
      result: 'The equal-count contract is exactly what regularity cannot afford — finitely many states means a loop in the 0-reading, and a loop means the count can be pumped off its target. $0^n 1^n$ is context-free (G1 wraps it) and not regular: the first wall of the hierarchy, witnessed.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The strict inclusions, with the witness pair',
      text: 'THE CHOMSKY HIERARCHY IS A PROPER CHAIN: $\\mathcal{L}_3 \\subsetneq \\mathcal{L}_2 \\subsetneq \\mathcal{L}_1 \\subsetneq \\mathcal{L}_0$ — the regular languages, the context-free, the context-sensitive, the recursively enumerable. Each wall is witnessed: $0^n 1^n$ is context-free (grammar $G_1$: $S \\to 0S1 \\mid 01$) and NOT regular (the pumping lemma\u2019s classic target); $a^n b^n c^n$ is context-sensitive (a never-shrinking grammar exists) and NOT context-free (the CFL pumping argument, the CS shelf\u2019s ground, named forward); and the outermost wall\u2019s witnesses live on the Turing ground — Theory of Computation\u2019s shelf, named forward. Thus the two grammars of this lesson, $G_1$ and $G_2$, both sit at type 2: the mirrored wrap is exactly the shape that right-linear productions cannot afford, and the balanced world is context-free for the same reason — the wraps $aSb$, $bSa$ count inside themselves. The hierarchy is a statement about LANGUAGES, the classification of a grammar is a statement about PRODUCTIONS — and the bridge between the two is the honest note of the next paragraph.',
    },
    {
      kind: 'figure',
      caption: 'The Chomsky hierarchy as nested boxes — type 3 inside type 2 inside type 1 inside type 0, every inclusion strict. Inside type 3: the pinned regular register $0^*1^*$ with its grammar $S \\to 0S \\mid T$, $T \\to 1T \\mid \\varepsilon$ — any 0s then any 1s, 001 and $\\varepsilon$ included — beside the even-length strings and 9.3\u2019s divisible-by-3 recognizer, with Kleene\u2019s theorem named. In the ring seams, the witness pair: $0^n 1^n$ context-free (G1) but NOT regular — the pumping lemma\u2019s classic target — and $a^n b^n c^n$ context-sensitive but NOT context-free, named forward; beyond type 1, the Turing ground named forward. The strip: the chain regular $\\subsetneq$ context-free $\\subsetneq$ context-sensitive $\\subsetneq$ phrase-structure.',
      svg: dm901F5(
        'The Chomsky hierarchy as nested boxes with the witness pair labelled in the rings',
        'Four nested rounded rectangles. The outermost, type 0 phrase-structure: unrestricted productions, every recursively enumerable language. Inside it, type 1 context-sensitive: productions never shrink, the linear bounded automaton its machine. Inside that, type 2 context-free: one variable on the left, G1 and G2 both here, its machine the pushdown automaton. Innermost, type 3 regular: right-linear productions A to aB or a; its interior holds the pinned regular register 0-star-1-star with grammar S to 0S or T, T to 1T or epsilon, any 0s then any 1s, with 001 and epsilon included, the even-length strings, the divisible-by-3 recognizer of 9.3, and Kleene\u2019s theorem named. Witness chips in the seams: 0-to-the-n 1-to-the-n is context-free, not regular — the pumping lemma\u2019s classic target; a-to-the-n b-to-the-n c-to-the-n is context-sensitive, not context-free, named forward; beyond type 1 the Turing ground is named forward. A strip states the strict chain.',
      ),
    },
    {
      kind: 'para',
      text: 'Now the regular register deserves its own close reading, because it is the rung the chapter\u2019s machines will stand on. The language $0^*1^*$ — any number of 0s followed by any number of 1s, INCLUDING zero of either — is pinned by the engine with its type-3 grammar: two variables, $S \\to 0S \\mid T$ and $T \\to 1T \\mid \\varepsilon$. Read the two-variable dance: $S$ is still allowed to emit 0s (the production $S \\to 0S$); the moment $S$ hands over to $T$ (the production $S \\to T$), the 0s are over — $T$ only emits 1s or exits. Derive 0011: $S \\Rightarrow 0S \\Rightarrow 00S \\Rightarrow 00T \\Rightarrow 001T \\Rightarrow 0011T \\Rightarrow 0011$ — six steps, and note what the grammar CAN\u2019T say: there is no road back from $T$ to $S$, so once a 1 is emitted no 0 can follow. That one-way handover is the whole difference between $0^*1^*$ and the full $\\{0,1\\}^*$, and it is why the register derives 001 (two 0s, one 1 — $G_1$ refuses it, the register accepts it) and $\\varepsilon$ ($S \\Rightarrow T \\Rightarrow \\varepsilon$) and 0111. The containment is strict and one-line: $L(G_1) = \\{0^n 1^n\\} \\subsetneq 0^*1^*$, witnessed by 001 — in the register, never in $G_1$, because the counts differ. And the hierarchy contrast is the section\u2019s sharpest single sentence: $0^*1^*$ is regular — a three-state machine of 9.3 will recognize it — while $0^n 1^n$, its equal-counts core, is not: the star\u2019s freedom is cheap, the count is what costs.',
    },
    {
      kind: 'example',
      title: 'Illustration — the register at work, and the star trap',
      steps: [
        'Derive 0011 in the register grammar: $S \\Rightarrow 0S \\Rightarrow 00S \\Rightarrow 00T \\Rightarrow 001T \\Rightarrow 0011T \\Rightarrow 0011$ — the 0s under $S$, the handover, the 1s under $T$, the exit by $T \\to \\varepsilon$.',
        'Derive 001: $S \\Rightarrow 0S \\Rightarrow 00S \\Rightarrow 00T \\Rightarrow 001T \\Rightarrow 001$ — the same road, one 1 short: unequal counts are FINE in the register — the register never counts.',
        'Refuse 10 in the register: to emit the leading 1 the derivation must be in $T$, and from $T$ no 0 can ever follow — the one-way handover. Every member has all 0s before all 1s: 10 is out, and with it every interleaving.',
        'Now the star trap, priced: the tempting grammar $S \\to 0S \\mid 1S \\mid \\varepsilon$ is right-linear in SHAPE — but it generates ALL of $\\{0,1\\}^*$: after emitting a 1 it may still emit a 0 (the $1S$ production returns an $S$ that owns both moves). The register\u2019s second variable $T$ is exactly what forbids the return — shape alone is not power; the handover structure is.',
        'Hence the placement: $0^*1^*$ is type 3 — regular — and $L(G_1) \\subsetneq 0^*1^*$ with 001 the separator: the register is the wider language at the LOWER type, and that is the hierarchy\u2019s first honest surprise.',
      ],
      answer: 'The register derives 0011 ($S \\Rightarrow 00T \\Rightarrow 0011$), 001, $\\varepsilon$ and 0111 — but never 10 (the $S$-to-$T$ handover is one-way); the star trap $S \\to 0S \\mid 1S \\mid \\varepsilon$ generates all of $\\{0,1\\}^*$; and 001 witnesses $L(G_1) \\subsetneq 0^*1^*$ — the equal-counts core is the part that is not regular.',
    },
    {
      kind: 'para',
      text: 'The bridge closes the section. Each type pairs with a MACHINE CLASS — that is the second half of the hierarchy, the half this chapter\u2019s title owns: MODELS OF COMPUTATION. Type 3 pairs with the FINITE-STATE MACHINE — and the pairing is exact by KLEENE\u2019S THEOREM (named here, proved in 9.3): a language is regular EXACTLY when some finite automaton recognizes it. Lesson 9.2 builds these machines with output — the transducers, Mealy and Moore, that read a string and write one back — and lesson 9.3 builds them as recognizers, whose final state is a verdict on the input string. Type 2 pairs with the PUSHDOWN AUTOMATON — a finite machine plus a stack, one unbounded memory with one door; the stack is exactly the affordance a wrap needs (push on the way in, match on the way out), which is why $G_1$ and $G_2$ live at type 2 and their languages sit at the door of the stack machine — the parser\u2019s machine, Data Structures\u2019 doorstep. Type 1 pairs with the LINEAR BOUNDED AUTOMATON — a tape bounded by the input. Type 0 pairs with the TURING MACHINE — the unbounded tape, the whole computable ocean — and that ground belongs to Theory of Computation and Mathematical Logic\u2019s computability chapter, named forward and never re-taught here. Figure F8 draws the panel; the warn box beneath prices the confusion the pairing invites.',
    },
    {
      kind: 'figure',
      caption: 'The grammar-automaton bridge — generators on the left, recognizers on the right, the pairing row by row. Type 3: the register $S \\to 0S \\mid T$, $T \\to 1T \\mid \\varepsilon$ against the finite-state machine — 9.2\u2019s outputs and 9.3\u2019s recognizers, Kleene\u2019s theorem the exact pairing. Type 2: $G_1$ and $G_2$ against the pushdown automaton — a stack, the parser\u2019s machine, Data Structures\u2019 doorstep. Type 1: the never-shrinking grammars against the linear bounded automaton. Type 0: unrestricted productions against the Turing machine — named forward to Theory of Computation and Mathematical Logic\u2019s computability chapter. The strip: the chapter\u2019s contract — 9.2 owns the transducers, 9.3 owns the recognizers, this lesson owns the generators.',
      svg: dm901F8(
        'The grammar-automaton bridge: generators left, recognizers right, paired by hierarchy type',
        'A two-column panel with four rows. Left column header: the grammar side, makes strings; right column header: the machine side, tests strings. Row type 3: the register grammar S to 0S or T, T to 1T or epsilon, paired by a two-headed orange arrow with the finite-state machine — 9.2\u2019s outputs and 9.3\u2019s recognizers, Kleene\u2019s theorem naming the exact pairing. Row type 2: G1 and G2 paired with the pushdown automaton, a stack — the parser\u2019s machine, the Data Structures doorstep. Row type 1: the never-shrinking grammars paired with the linear bounded automaton. Row type 0: unrestricted productions paired with the Turing machine, named forward to Theory of Computation and Mathematical Logic. A strip states the chapter contract: 9.2 the transducers, 9.3 the recognizers, this lesson the generators.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The grammar-automaton confusion, and two traps beside it',
      text: '(1) THE DIRECTIONS. A grammar GENERATES — top-down, from the start symbol outward, manufacturing members; an automaton RECOGNIZES — left to right, symbol by symbol, delivering a verdict. Do not say a grammar \u201caccepts\u201d a string or a machine \u201cderives\u201d one: the bridge pairs the two sides, it does not identify them. (2) THE GRAMMAR HANDED TO YOU IS NOT THE LANGUAGE\u2019S FATE. Classification asks for the BEST grammar a language owns, not the one in front of you: a regular language can be written WITH an unrestricted type-0 grammar — that does not demote it; the type of a LANGUAGE is the least restrictive type some grammar achieves, so to demote you must prove no better grammar exists — which is exactly what the pumping lemma does to $0^n 1^n$. (3) THE STAR TRAP. $0^*1^*$ (any counts: 001, 0111, $\\varepsilon$ in) and $0^n 1^n$ (equal counts: 001 OUT) are different languages at different types — the star is the register, the power is the witness, and 001 is the string that separates them.',
    },
    {
      kind: 'table',
      caption: 'The type register — the hierarchy in one table, each row a rung: its production restriction, its machine pair, and its exemplars. Read it bottom-up for the honest order: type 3 is the most restricted and the most mechanizable — 9.2 and 9.3 build its machines — and each step outward buys generative power and pays in machinery.',
      head: ['the type', 'the productions', 'the machine pair', 'the exemplars'],
      rows: [
        ['type 0 — phrase-structure', '$u \\to v$, unrestricted', 'the Turing machine — Theory of Computation\u2019s shelf, named forward', 'every recursively enumerable language'],
        ['type 1 — context-sensitive', '$u \\to v$ with $|u| \\leq |v|$ — never shrink', 'the linear bounded automaton', '$a^n b^n c^n$ — in, and not type 2 (named forward)'],
        ['type 2 — context-free', '$A \\to \\gamma$ — one variable on the left', 'the pushdown automaton — the stack, the parser\u2019s machine', '$G_1$: $0^n 1^n$ · $G_2$: the balanced world — this lesson\u2019s two grammars'],
        ['type 3 — regular', '$A \\to aB \\mid a$ — right-linear', 'the finite-state machine — 9.2\u2019s transducers, 9.3\u2019s recognizers; Kleene\u2019s theorem', '$0^*1^*$: $S \\to 0S \\mid T$, $T \\to 1T \\mid \\varepsilon$ · even-length · divisible by 3'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The type register as a table-figure: type 0 phrase-structure (unrestricted, the Turing machine), type 1 context-sensitive (never shrink, the linear bounded automaton, $a^n b^n c^n$ its witness), type 2 context-free (one variable on the left, the pushdown automaton with its stack, $G_1$ and $G_2$ both here), type 3 regular (right-linear, the finite-state machine of 9.2 and 9.3, the register $S \\to 0S \\mid T$, $T \\to 1T \\mid \\varepsilon$). The strip: the pairing is exact at every rung — the languages a type\u2019s grammars generate are precisely the languages the paired machines recognize, Kleene\u2019s theorem naming the type-3 rung.',
      svg: dm901F6(
        'The type register: four rows — productions, machines, exemplars for each Chomsky type',
        'A table figure with four rows. Type 0, phrase-structure: productions alpha to beta unrestricted; machine pair the Turing machine, Theory of Computation\u2019s shelf; exemplar every recursively enumerable language. Type 1, context-sensitive: productions never shrink, left side no longer than right; machine the linear bounded automaton; exemplar a-to-the-n b-to-the-n c-to-the-n, in and not type 2, named forward. Type 2, context-free: one variable on the left; machine the pushdown automaton with its stack; exemplars G1\u2019s 0-to-the-n 1-to-the-n and G2\u2019s balanced world — this lesson\u2019s two grammars. Type 3, regular: right-linear productions A to aB or a; machine the finite-state machine, 9.2 and 9.3\u2019s register; exemplars the regular register 0-star-1-star with its grammar, even-length strings, divisible-by-3 strings. A strip states the exact pairing at every rung with Kleene\u2019s theorem naming the type-3 rung.',
      ),
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Chomsky 1956 and 1959 — and the grammar that built ALGOL',
      text: 'The hierarchy is named for Noam Chomsky, the linguist who asked the founding question: how much of natural language can a finite mechanical description capture? \u201cThree Models for the Description of Language\u201d (1956) set phrase-structure grammars against finite-state models and found the finite ones wanting; \u201cOn Certain Formal Properties of Grammars\u201d (1959) drew the full four-type classification this section has priced — the production-shape restrictions, the nesting, the witnesses\u2019 ground. Two years later the computer scientists arrived at the same object from the other side: John Backus\u2019s notation for the ALGOL 58 report — polished by Peter Naur for ALGOL 60 into what the field calls BNF, Backus-Naur Form — described the programming language\u2019s syntax as productions, $\\langle \\text{expression} \\rangle ::= \\langle \\text{term} \\rangle \\mid \\langle \\text{expression} \\rangle + \\langle \\text{term} \\rangle$, exactly a context-free grammar. Section five\u2019s ambiguous expression grammar is a miniature ALGOL: the precedence problem BNF was invented to solve. The precedent is older than all of it — Panini\u2019s grammar of Sanskrit, some two and a half millennia back, generated the language\u2019s forms by production-like rules — but the modern hierarchy is Chomsky\u2019s, and the compiler\u2019s parser stands on it.',
    },
    {
      kind: 'para',
      text: 'One honest paragraph on what the hierarchy does NOT say, because the exam and the shelf both test exactly this seam. The hierarchy classifies LANGUAGES by the least type that reaches them, and a language\u2019s type is often far below the type of the grammar you first meet for it — the star trap of the example block is the small case, and the general lesson is that DEMOTION NEEDS A PROOF (a pumping argument), never just an inspection of one grammar. The hierarchy also does not say that bigger is better: type 3 is the rung every engineer wants — 9.3\u2019s recognizers for it are tiny, fast, and closed under every operation the exam prices — and each step outward buys generative power at the price of machinery: the stack, the bounded tape, the unbounded tape. And the hierarchy does not reach the whole ocean of languages: section one\u2019s countability census showed most languages have NO grammar at all — the hierarchy only prices the countable scoop. Where the scoop ends is the Turing ground — the halting register, undecidability — Theory of Computation\u2019s shelf and Mathematical Logic\u2019s computability chapter, named forward, and the door this book deliberately does not open.',
    },
    /* -------------------------------------------------------------- */
    /* 5. AMBIGUITY AND THE PARSE                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Ambiguity and the Parse' },
    {
      kind: 'para',
      text: 'Section three ended with a string — abab — owning two parse trees in $G_2$, and promised the property a name. Here is the name, and the definition that carries it. A grammar is AMBIGUOUS when some string in its language has TWO DISTINCT parse trees — two different shapes with the same frontier — and UNAMBIGUOUS otherwise. The two trees of abab were a curiosity; in the expression world the same phenomenon is a BUG, because in the compiler\u2019s world the tree IS the meaning. An expression\u2019s parse tree is not decoration: it is the evaluation order. Multiply at the root means multiply last; add at the root means add last. One string with two trees is one program with two behaviours, and the machine must not be allowed to flip a coin between them. The classic exhibit is four productions long, and it is worth every line: $E \\to E + E \\mid E * E \\mid a \\mid b \\mid c$ — expressions from the three operands a, b, c with the two binary operators + and *, no parentheses.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Ambiguity',
      text: 'A grammar $G$ is AMBIGUOUS if some string $w \\in L(G)$ has TWO DISTINCT parse trees — two derivations that leave different shapes with the same frontier $w$; if every string owns exactly one tree, the grammar is UNAMBIGUOUS. Thus ambiguity is a property of the GRAMMAR, not of the string alone and not of the language by itself: a language may be generated by both an ambiguous grammar and an unambiguous one (disambiguation rewrites the recipe, not the menu), while some rare languages — the INHERENTLY AMBIGUOUS ones, the classic witness $\\{a^i b^j c^k : i = j \\text{ or } j = k\\}$ — own no unambiguous grammar at all (the exhibit is the CS shelf\u2019s ground, named forward). Of this lesson\u2019s grammars: $G_1$ is unambiguous by construction — the engine counted exactly one derivation per $n$ — while $G_2$ is ambiguous — abab owns at least two trees.',
    },
    {
      kind: 'para',
      text: 'Now the exhibit, on the pinned string $a + b * c$. Tree 1 puts the $+$ at the root: the whole string reads $E + E$, the left $E$ is the operand a, and the right $E$ is the product $E * E$ — b times c. The frontier is a + b * c and the reading is ADD LAST: $a + (b \\times c)$. Tree 2 puts the $*$ at the root: the string reads $E * E$, the left $E$ is the sum $a + b$, the right $E$ is c — the frontier is the same a + b * c and the reading is MULTIPLY LAST: $(a + b) \\times c$. Both trees are legal parses under the four productions — check them: every expansion uses $E \\to E + E$, $E \\to E * E$, or one of the three base productions, nothing else. Both frontiers read a + b * c. And the two readings DISAGREE about the value the moment the operands carry numbers: with $a = 2$, $b = 3$, $c = 4$, tree 1 evaluates to $2 + (3 \\times 4) = 2 + 12 = 14$ and tree 2 evaluates to $(2 + 3) \\times 4 = 5 \\times 4 = 20$. Fourteen versus twenty — the same string, the same grammar, two honest derivations, two different answers. That is the ambiguity problem in one exhibit: the grammar CERTIFIES the string twice, and the two certificates disagree.',
    },
    {
      kind: 'figure',
      caption: 'The ambiguous grammar $E \\to E + E \\mid E * E \\mid a \\mid b \\mid c$ on the string $a + b * c$ — the two parse trees side by side. Tree 1, the + at the root: reads $a + (b \\times c)$, the multiply-first shape. Tree 2, the * at the root: reads $(a + b) \\times c$, the add-first shape. Both frontiers read a + b * c; both trees are legal parses under the same four productions. With $a = 2$, $b = 3$, $c = 4$ the trees DISAGREE: $2 + 12 = 14$ against $5 \\times 4 = 20$ — one string, two meanings, and the compiler must not flip a coin.',
      svg: dm901F7(
        'The two parse trees of a plus b times c in the ambiguous expression grammar, with their two values',
        'A grammar band states the productions E to E plus E, E times E, a, b, c. Two parse trees side by side on the same string. Tree 1: plus at the root — left child the operand a, right child a product of b and c — reading a plus (b times c), multiply first. Tree 2: times at the root — left child a sum of a and b, right child the operand c — reading (a plus b) times c, add first. Both frontiers read a plus b times c. A verdict strip states that with a equal 2, b equal 3, c equal 4 the trees disagree: 14 versus 20 — one string, two meanings, and the disambiguation move is the next step.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration — the two derivations, written out',
      steps: [
        'Tree 1\u2019s derivation, top-down: $E \\Rightarrow E + E \\Rightarrow a + E \\Rightarrow a + E * E \\Rightarrow a + b * E \\Rightarrow a + b * c$ — the sum first, the product grown inside its right arm.',
        'Tree 2\u2019s derivation: $E \\Rightarrow E * E \\Rightarrow E + E * E \\Rightarrow a + E * E \\Rightarrow a + b * E \\Rightarrow a + b * c$ — the product first, the sum grown inside its left arm.',
        'Check both chains: five steps each, every step one of the four productions, and both end at the same string — the grammar owns both roads.',
        'Price them with numbers ($a = 2$, $b = 3$, $c = 4$): tree 1\u2019s shape evaluates bottom-up as $b \\times c = 12$ first, then $a + 12 = 14$; tree 2\u2019s shape evaluates $a + b = 5$ first, then $5 \\times c = 20$.',
        'Hence the ambiguity, priced: the grammar derives the SAME string twice with two different shapes, the shapes disagree about evaluation order, and no amount of grammar-checking removes either tree — both are legal. The repair must REWRITE the grammar.',
      ],
      answer: 'Tree 1: $E \\Rightarrow E + E \\Rightarrow a + E \\Rightarrow a + E * E \\Rightarrow a + b * c$, reading $a + (b \\times c) = 14$; tree 2: $E \\Rightarrow E * E \\Rightarrow E + E * E \\Rightarrow a + b * c$, reading $(a + b) \\times c = 20$ — same string, same grammar, two trees, two values.',
    },
    {
      kind: 'para',
      text: 'Why the compiler cares, in one paragraph, because it is the reason this section exists in a discrete-mathematics book. A compiler\u2019s front end — the lexer, then the PARSER of Data Structures, the doorstep this chapter keeps naming — turns your program text into a parse tree, and everything downstream (type checking, optimization, code generation) reads the TREE, not the text. An ambiguous grammar hands the parser two trees, so the same program could evaluate two ways — 14 or 20 — and the language specification is broken at the exact seam. Every real language definition is written to forbid it: the BNF of ALGOL (the historical callout\u2019s register) layered its expression grammar precisely to make every expression own one tree. And notice the honest echo of section two: $G_1$ was unambiguous FOR FREE — the engine counted one derivation per $n$, because with a single variable and a single wrap the shape is forced. Ambiguity is the price of EXPRESSIVE productions — the $SS$ split, the two-sided wrap, the $E + E$ with its symmetric arms — and the art is to keep the expressiveness while paying the ambiguity back.',
    },
    {
      kind: 'table',
      caption: 'The two readings of a + b * c, priced. The two trees agree on the frontier and disagree on everything that matters: the grouping, the evaluation order, and — the moment the operands carry numbers — the value. The last row names the repair: the layered grammar, one tree per expression.',
      head: ['the parse tree', 'the grouping it reads', 'the evaluation order', 'the value, with a = 2, b = 3, c = 4'],
      rows: [
        ['tree 1 — the + at the root', '$a + (b \\times c)$', 'multiply first, then add', '$2 + (3 \\times 4) = 2 + 12 = 14$'],
        ['tree 2 — the * at the root', '$(a + b) \\times c$', 'add first, then multiply', '$(2 + 3) \\times 4 = 5 \\times 4 = 20$'],
        ['the layered repair: $E \\to E + T \\mid T$, $T \\to T * F \\mid F$, $F \\to a \\mid b \\mid c$', 'the conventional precedence reading only', 'one order, forced by the layers', 'one tree, one value: 14 — the multiply-first reading survives'],
      ],
    },
    {
      kind: 'para',
      text: 'The repair has a name and a shape, and both are worth stating exactly, because the move is the exam\u2019s and the compiler\u2019s favourite. DISAMBIGUATION does not change the language: the layered grammar $E \\to E + T \\mid T$, $T \\to T * F \\mid F$, $F \\to a \\mid b \\mid c$ generates exactly the same strings as the ambiguous four-production grammar — every expression over a, b, c with binary + and *. What changes is the SHAPE COUNT. The layers install PRECEDENCE: an $E$ (an expression) may be a sum of TERMS, and only of terms; a $T$ may be a product of FACTORS, and only of factors; a factor is a single operand. Read what the layering forbids: for the product $T * F$ to reach the top, its whole left arm must be a $T$ — but a bare sum is an $E$, never a $T$, so $(a + b) * c$ can no longer be grown with the * at the root: the left arm of a product cannot be a sum without parentheses around it. The sum-at-the-root tree, by contrast, grows happily: $E \\to E + T$, the right arm a term, the product inside it. One tree survives per expression, and it is the conventional one — multiply binds tighter. Every programming-language grammar you will ever read is built of exactly such layers — expression levels stacked tightest-binding-up — and every precedence rule you ever learned is a disambiguated grammar wearing a schoolroom costume.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The disambiguation move — precedence as grammar layers',
      text: 'THE LAYERED GRAMMAR: $E \\to E + T \\mid T$ (an expression is a sum of terms), $T \\to T * F \\mid F$ (a term is a product of factors), $F \\to a \\mid b \\mid c$ (a factor is a single operand) — generates the SAME language as the ambiguous $E \\to E + E \\mid E * E \\mid a \\mid b \\mid c$, and every expression in it owns EXACTLY ONE parse tree. Thus precedence is a grammatical fact, not a convention pasted on top: \u201cmultiplication binds tighter\u201d is the statement that a product\u2019s arms must be terms and a sum is not a term. The move generalizes: one layer per precedence level, tightest binding at the bottom; associativity is layered the same way (left recursion $T \\to T * F$ gives left-to-right chaining); parentheses, when wanted, enter at the factor level ($F \\to (E)$) — and then $(a + b) * c$ is a different, well-formed string that owns its own single tree. $G_1$ of section two needed no layers — its wrap forced one tree per $n$ for free — and $G_2$\u2019s abab shows what happens when the split production runs untamed.',
    },
    {
      kind: 'para',
      text: 'Close the section by placing the phenomenon on the map the last section drew. Ambiguity is a type-2 world\u2019s disease: it lives in the parse trees, and parse trees belong to the context-free rung — a right-linear grammar\u2019s derivations are chains with no branching to disagree (a type-3 recognizer\u2019s verdict on a string is one verdict), while the wrap shapes of type 2 are exactly what grows two arms that can trade places. $G_1$ and $G_2$ sit at type 2; $G_1$ is unambiguous by construction, $G_2$ is ambiguous on abab, and the ambiguous $E$-grammar is the compiler\u2019s daily bread. The parser\u2019s job — Data Structures\u2019 doorstep, named one last time — is to find the tree; the grammar-writer\u2019s job is to make sure only one tree is findable; and the theory\u2019s honest limit — that deciding ambiguity of a context-free grammar is itself undecidable in general — is the Turing ground\u2019s business, Theory of Computation\u2019s shelf, named forward and never re-taught here. What this lesson pins is the definition, the exhibit, and the repair: one string, two trees, two values — and the layers that force one tree back.',
    },
    /* -------------------------------------------------------------- */
    /* 6. THE EXAM SHAPE                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape' },
    {
      kind: 'para',
      text: 'Languages and grammars are a steady presence on the GATE CS register — not the heaviest territory the chapter will own (that belongs to 9.3\u2019s machines), but a mark-per-minute one, because every question reduces to a register this lesson has already pinned, boxed, and engine-verified. Three costumes, in order of frequency. THE DERIVATION ITEM: a grammar is offered and a string is named — derive it or refuse it — and the move is always the census first (how many wraps, then the base) or the invariant first (what does every production preserve). THE TYPE-CLASSIFICATION ITEM: a language is described and its hierarchy rung is asked, and the distractors are one-rung displacements — the star handed the power\u2019s rung, the witness lifted one level — each killed by knowing which witness lives on which wall. THE MEMBERSHIP CENSUS: a small family of strings is offered over a pinned grammar, and the answer is a census — who is in, who is refused, and the one-line reason for each refusal. Every one of the three is answered by a box above; every distractor is imported from a wrong register. The callout prices all three with the pinned numbers; the ladder drills them at levels four and five; the L6 summits prove the censuses\u2019 own foundations.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The three costumes, every number engine-pinned',
      text: '(1) THE DERIVATION ITEM. Derive 000111 in $G_1$: $S \\Rightarrow 0S1 \\Rightarrow 00S11 \\Rightarrow 000111$ — the wrap $S \\to 0S1$ exactly 2 times then the base once, 3 steps, 6 symbols; refuse 00111 in one line (odd length — or unequal counts — the base fuses in equal numbers only). (2) THE TYPE-CLASSIFICATION ITEM. $0^*1^*$: type 3, grammar $S \\to 0S \\mid T$, $T \\to 1T \\mid \\varepsilon$, 001 and $\\varepsilon$ in; $0^n 1^n$: type 2 NOT type 3 — $G_1$ derives it, the pumping lemma refuses it to type 3; $a^n b^n c^n$: type 1 NOT type 2, named forward; the balanced world: type 2, both wraps on the left side a single variable. (3) THE MEMBERSHIP CENSUS. The balanced world through length 4: IN — ab, ba, abab, abba, baab, baba, aabb, bbaa; OUT — aa, bb, aba, abb, each refused in one line by the balance invariant ($\\text{bal} \\neq 0$). And the placement question the exam always appends: which machine class recognizes which rung — type 3 the finite-state machine (Kleene\u2019s theorem, 9.3), type 2 the pushdown, type 1 the bounded-tape, type 0 the Turing machine, named forward.',
    },
    {
      kind: 'para',
      text: 'Name the chapter arc, because the exam\u2019s last costume is always the placement question — which lesson owns which machine. This lesson, 9.1, owns the generative side: the vocabulary of languages, the phrase-structure grammar, the two pinned grammars $G_1$ and $G_2$, the derivations and parse trees, the Chomsky hierarchy with its witness pair, and ambiguity. Lesson 9.2 owns the machines with output — the TRANSDUCERS: the finite-state machine that reads a string and writes one back, the Mealy form and the Moore form, the unit-delay register, the vending machine — machines that compute FUNCTIONS from strings to strings. Lesson 9.3 owns the recognizers — the machines whose final state is a verdict: the deterministic finite automaton, Kleene\u2019s theorem closing the bridge this lesson only named, the pumping lemma proving $0^n 1^n$ outside the regular door, and the pinned recognizer for binary strings divisible by 3. The book\u2019s contract stands behind all three seats: Theory of Computation owns the Turing ground and the proofs; Mathematical Logic owns computability; Data Structures owns the parser; Digital Logic Design owns the state machine as circuit — 9.2\u2019s register, named there. This lesson is the gate: the languages every later machine tests, and the grammars that make them.',
    },
    /* -------------------------------------------------------------- */
    /* quiz — 5 × 5 on the pinned key [0, 1, 3, 4, 3]                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Quiz — the languages, censused',
      items: [
        {
          q: 'The grammar G1 has productions S → 0S1 and S → 01. Which statement is the engine-verified truth about its derivations?',
          options: [
            'G1 derives exactly $0^n 1^n$ for $n \\geq 1$ — the derivations 01, 0011, 000111 — and the $n = 3$ derivation applies $S \\to 0S1$ exactly 2 times then the base once: 3 steps, 6 symbols',
            'G1 derives every string of 0s followed by 1s — 001 and 00011 included, any number of each',
            'G1 derives 000111 in 6 steps — one step per symbol — with the base applied first',
            'G1 derives 000111 by applying $S \\to 0S1$ exactly 3 times then the base once — 4 steps in all',
            'G1 derives $0^n 1^n$, but the parse is not unique — 000111 owns two parse trees',
          ],
          answer: 0,
          explain: 'The engine ran the census before the prose: 01 in 1 step, 0011 in 2 steps, 000111 in 3 steps — at $n = 3$ the wrap $S \\to 0S1$ exactly 2 times then the base $S \\to 01$ once, 3 steps and 6 symbols, and exactly ONE parse tree per $n$ — so option (a) holds every register at once. Option (b) hands $G_1$ the regular register\u2019s menu: 001 carries two 0s and one 1, and the base fuses in equal numbers only — the grammar that derives 001 is $S \\to 0S \\mid T$, $T \\to 1T \\mid \\varepsilon$, not $G_1$. Option (c) counts the YIELD\u2019s symbols (6) as steps — the derivation takes 3 steps for its 6-symbol yield. Option (d) miscounts the wraps: $n = 3$ needs the wrap exactly $n - 1 = 2$ times, not 3. Option (e) kills the determinism: while an $S$ lives the sentential form is $0^k S 1^k$ — one variable, wrap-or-exit only — so the engine counted one derivation per $n$, unambiguous by construction.',
        },
        {
          q: 'The balanced world G2: S → aSb | bSa | SS | ε. Which of these strings is NOT in the language?',
          options: [
            'baab — the split SS gives ba · ab, two length-2 members glued',
            'aa — two a\u2019s and no b at all: balance 2, and every production preserves balance 0, so no derivation can end there',
            'abba — the split SS gives ab · ba, two one-wrap members glued',
            'bbaa — the right-wrap bSa over ba: b·(bεa)·a',
            'baba — the split SS gives ba · ba',
          ],
          answer: 1,
          explain: 'The engine closed the four productions from $\\varepsilon$ through four rounds and the length-at-most-4 census is exactly ab, ba, abab, abba, baab, baba, aabb, bbaa — with aa, bb, aba, abb outside — so option (b) is the refused one: $\\text{bal}(\\text{aa}) = 2 - 0 = 2$, while $aSb$ ($+1$ then $-1$), $bSa$ ($-1$ then $+1$), $SS$ (two neutrals) and $\\varepsilon$ (nothing) are all balance-neutral — balance 0 is an invariant from the start symbol to the yield, and aa is unreachable at every length at once. Options (a), (c), (d) and (e) each carry a working one-line derivation — the split gluing two engine-enumerated members, or the right-wrap $bSa$ over ba — and all four strings sit in the pinned census.',
        },
        {
          q: 'The Chomsky hierarchy\u2019s strict inclusions. Which witness pair prices the two inner walls exactly as the engine pins them?',
          options: [
            '$0^*1^*$ is context-free but not regular, and $0^n 1^n$ is regular but not context-free — the star and the power swap registers',
            '$0^n 1^n$ is context-sensitive but not context-free, and $a^n b^n c^n$ is context-free but not regular — both witnesses one rung too high',
            'the balanced world is regular, and every context-free language is regular — the hierarchy collapses at type 2',
            '$0^n 1^n$ is context-free but NOT regular — G1 derives it and the pumping lemma\u2019s classic target holds it outside type 3 — while $a^n b^n c^n$ is context-sensitive but NOT context-free, named forward',
            'all four types generate the same languages — the hierarchy orders grammars by variable count, not by power',
          ],
          answer: 3,
          explain: 'The pinned witness pair, wall by wall: $0^n 1^n$ sits in type 2 outside type 3 — $G_1$ ($S \\to 0S1 \\mid 01$) derives it, and the pumping lemma (the pigeonhole: a finite recognizer\u2019s 0-reading must loop, and a loop pumps the count off target) proves no type-3 grammar reaches it; $a^n b^n c^n$ sits in type 1 outside type 2, named forward — so option (d). Option (a) swaps the pair\u2019s roles: $0^*1^*$ IS the regular register with its grammar $S \\to 0S \\mid T$, $T \\to 1T \\mid \\varepsilon$, and $0^n 1^n$ is its equal-counts core, context-free, not regular. Option (b) lifts both witnesses one rung — $G_1$ exists, so $0^n 1^n$ is context-free, not context-sensitive-only; and $a^n b^n c^n$ is not context-free. Option (c) collapses the chain — every inclusion is strict, each wall priced. Option (e) reads the hierarchy as a size census — it is a POWER census: each rung out generates strictly more languages, witnessed at every wall.',
        },
        {
          q: 'The regular register 0*1*. Which grammar is its type-3 witness — and which string separates the register from G1\u2019s language?',
          options: [
            '$S \\to 0S1 \\mid 01$ — G1 itself, the wrap grammar, with 000111 the separator',
            '$S \\to 0S \\mid 1S \\mid \\varepsilon$ — right-linear in shape, one variable, no handover',
            '$S \\to SS \\mid 0 \\mid 1$ — the split production carries the register',
            '$S \\to 1S \\mid T$, $T \\to 0T \\mid \\varepsilon$ — the mirror register, and 001 the separator',
            '$S \\to 0S \\mid T$, $T \\to 1T \\mid \\varepsilon$ — the pinned type-3 grammar, and 001 the separator: two 0s and one 1, in the register, refused by G1',
          ],
          answer: 4,
          explain: 'The engine pins the register\u2019s grammar: $S \\to 0S \\mid T$, $T \\to 1T \\mid \\varepsilon$ — $S$ owns the 0s, the one-way handover to $T$ closes them, $T$ owns the 1s — and the separator is 001: in $0^*1^*$ (any counts) but not in $\\{0^n 1^n\\}$ (equal counts), so option (e). Option (a) is $G_1$ — a type-2 grammar — and its 000111 sits in BOTH languages, separating nothing. Option (b) is the star trap: right-linear in shape but it generates ALL of $\\{0,1\\}^*$ — after a 1 the returned $S$ may still emit a 0. Option (c) imports the $SS$ split — a context-free shape; the register runs on no splits. Option (d) is the mirror register for $1^*0^*$: it refuses 001 (a 0 after a 1) and cannot own the 0s-then-1s world.',
        },
        {
          q: 'Ambiguity, priced on this lesson\u2019s grammars. Which statement is the honest one?',
          options: [
            '$E \\to E + E \\mid E * E \\mid a \\mid b \\mid c$ is unambiguous — precedence resolves $a + b * c$ into one tree',
            'G1 is ambiguous — the engine counted two parse trees for 000111',
            'Ambiguity is a property of the language, not the grammar — the tree count cannot be changed by rewriting',
            'The grammar $E \\to E + E \\mid E * E \\mid a \\mid b \\mid c$ is ambiguous — $a + b * c$ owns two trees reading $a + (b \\times c) = 14$ and $(a + b) \\times c = 20$ with $a = 2$, $b = 3$, $c = 4$ — while G1 owns exactly one tree per n',
            'G2 is unambiguous — each of the eight census strings owns a single tree',
          ],
          answer: 3,
          explain: 'The exhibit, priced: $a + b * c$ parses twice — the + at the root reads $a + (b \\times c) = 2 + 12 = 14$, the * at the root reads $(a + b) \\times c = 5 \\times 4 = 20$ — one string, two trees, two values, and $G_1$ by contrast owns exactly one derivation per $n$ (the engine\u2019s census: wrap-or-exit is forced), so option (d). Option (a) confuses the repair with the disease: precedence must be BUILT IN by the layered grammar $E \\to E + T \\mid T$, $T \\to T * F \\mid F$, $F \\to a \\mid b \\mid c$ — the raw grammar owns both trees, which is the whole problem. Option (b) inverts $G_1$\u2019s determinism — with a single variable and a single wrap, one tree per $n$ is forced. Option (c) inverts the definition: ambiguity belongs to the GRAMMAR — the recipe — and disambiguation rewrites the recipe while the language stands; the inherently ambiguous languages (the CS shelf\u2019s exhibit) are the rare residue that no rewrite can save. Option (e) claims $G_2$ unambiguous — but abab alone owns at least two trees (the $SS$ split ab·ab and the wrap a(ba)b), with further shapes besides.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Grammar Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the definitions of the alphabet, the string and the language; then run the countability census over the binary alphabet — how many strings of each length, how many strings in all, how many languages exist over it — and name the honest consequence for grammars.',
            solution: [
              'Split the definitions: an ALPHABET is a finite, nonempty set of symbols; a STRING is a finite sequence of symbols from it, its length the count of symbols, with $\\varepsilon$ the one string of length 0; a LANGUAGE is any SET of strings — a subset of $V^*$.',
              'Count strings of each length: an alphabet of size $k$ owns exactly $k^n$ strings of length $n$ — for $\\{0, 1\\}$: 1, 2, 4, 8, and so on, $2^n$ per length.',
              'Count all strings: each length is a finite set, and a countable union of finite sets is countable — so $V^*$ is COUNTABLE: infinite but listable, and the binary count runs $1 + 2 + 4 + 8 + \\cdots$.',
              'Count languages: the languages over $V$ are the subsets of $V^*$, and the powerset of a countably infinite set is UNCOUNTABLE — Cantor\u2019s diagonal, the Set Theory shelf\u2019s ground — while a grammar is itself a finite string, so only countably many grammars exist.',
              'Hence the honest consequence: MOST LANGUAGES HAVE NO GRAMMAR AT ALL — the grammars are a countable drop in an uncountable ocean, and the hierarchy of section four prices exactly how much of that ocean the four types scoop.',
            ],
            answer: 'Alphabet: a finite nonempty symbol set; string: a finite sequence, $\\varepsilon$ the length-0 one; language: a set of strings. Over $\\{0, 1\\}$: $2^n$ strings per length, countably many strings in all — but uncountably many languages and only countably many grammars: most languages have no grammar at all.',
          },
          {
            q: 'Write out G1\u2019s three derivations in full — 01, 0011, 000111 — and price each with the derivation census: applications of $S \\to 0S1$, applications of the base, steps, symbols. Then state the unique-parse guarantee and where it comes from.',
            solution: [
              'Take $n = 1$: $S \\Rightarrow 01$ — the base alone: 0 wraps, 1 base application, 1 step, 2 symbols.',
              'Take $n = 2$: $S \\Rightarrow 0S1 \\Rightarrow 0011$ — the wrap once, then the base: 1 wrap + 1 base = 2 steps, 4 symbols.',
              'Take $n = 3$: $S \\Rightarrow 0S1 \\Rightarrow 00S11 \\Rightarrow 000111$ — the wrap exactly 2 times, then the base once: 3 steps, 6 symbols.',
              'Generalize the census: the wrap $n - 1$ times then the base once — $n$ steps, $2n$ symbols — the engine\u2019s derivation census, computed before the prose existed.',
              'Hence the guarantee: the parse is UNIQUE per $n$ — while an $S$ lives, the sentential form is $0^k S 1^k$, one variable, wrap-or-exit only, and the wrap count IS $n$ — the engine counted exactly one derivation per $n$: a deterministic grammar.',
            ],
            answer: '01: 1 step, 2 symbols; 0011: 2 steps, 4 symbols; 000111: 3 steps, 6 symbols — the wrap $n - 1$ times then the base once, $n$ steps and $2n$ symbols in general, and exactly ONE parse tree per $n$: G1 is deterministic, unambiguous by construction.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'The regular register: derive 0011 and 001 in the type-3 grammar $S \\to 0S \\mid T$, $T \\to 1T \\mid \\varepsilon$; refuse 10 with the one-way handover; and exhibit the string that witnesses $L(G_1) \\subsetneq 0^*1^*$ — saying which strings lie in both languages.',
            solution: [
              'Derive 0011: $S \\Rightarrow 0S \\Rightarrow 00S \\Rightarrow 00T \\Rightarrow 001T \\Rightarrow 0011T \\Rightarrow 0011$ — the 0s under $S$, the handover, the 1s under $T$, the exit by $T \\to \\varepsilon$.',
              'Derive 001: $S \\Rightarrow 0S \\Rightarrow 00S \\Rightarrow 00T \\Rightarrow 001T \\Rightarrow 001$ — the same road, one 1 short: unequal counts are FINE in the register, which never counts.',
              'Refuse 10: to emit the leading 1 the derivation must have handed over to $T$ — and from $T$ no 0 can ever follow — so every member carries all 0s before all 1s, and 10 is out with every interleaving.',
              'Exhibit the separator: 001 — two 0s, one 1 — is IN the register (the derivation above) and REFUSED by $G_1$ (the base fuses in equal numbers only): 001 witnesses $L(G_1) \\subsetneq 0^*1^*$.',
              'Hence the census of the overlap: 01, 0011, 000111 sit in BOTH — equal counts are still 0s-then-1s; 001, 0111, $\\varepsilon$ are register-only; nothing is $G_1$-only — the wider language at the LOWER type, the hierarchy\u2019s first honest surprise.',
            ],
            answer: '0011 and 001 both derived (the $S$-to-$T$ handover is one-way, so 10 is refused); the separator is 001 — in $0^*1^*$, refused by $G_1$ — so $L(G_1) \\subsetneq 0^*1^*$: the equal-counts core of a regular register, and itself not regular.',
          },
          {
            q: 'Describe, node by node, the unique parse tree $G_1$ leaves for 000111, and then the two parse trees of abab in $G_2$ — and name the property the second pair exhibits that the first tree can never show.',
            solution: [
              'G1 on 000111, node by node: the root $S \\to 0\\,S\\,1$; its middle $S \\to 0\\,S\\,1$ again; the innermost $S \\to 0\\,1$ — the frontier, leaves left to right, reads 000111; three interior nodes, one tree only.',
              'G2 on abab, tree 1 — the split: the root $S \\to S\\,S$; each child $S \\to a\\,S\\,b$; each inner $S \\to \\varepsilon$ — frontier a b a b, the concatenation reading (ab)(ab).',
              'G2 on abab, tree 2 — the wrap: the root $S \\to a\\,S\\,b$; the middle $S \\to b\\,S\\,a$; the innermost $S \\to \\varepsilon$ — frontier a b a b, the nesting reading a(ba)b.',
              'Check both are legal: every expansion is one of the four productions, both frontiers read abab — and further shapes exist besides (a wrap around an $\\varepsilon$-sided split also yields abab).',
              'Hence the property: one string, two (or more) trees — AMBIGUITY, and $G_2$ owns it on abab; $G_1$ never does — with one variable and wrap-or-exit only, exactly one tree per $n$ — so the two grammars sit at the same hierarchy rung and differ exactly on the shape count.',
            ],
            answer: 'G1\u2019s tree for 000111: three nested wraps with the base at the heart — the UNIQUE tree (frontier 000111). G2\u2019s abab: the SS tree (ab)(ab) and the wrap tree a(ba)b — two legal shapes for one string: ambiguity, the property $G_1$\u2019s forced wrap can never exhibit.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'The derivation census, generalized to a new string: derive 00001111 in $G_1$ ($n = 4$), count the applications of each production, and state the general census and the uniqueness argument — the figure walks the chain beside you.',
            solution: [
              'Derive: $S \\Rightarrow 0S1 \\Rightarrow 00S11 \\Rightarrow 000S111 \\Rightarrow 00001111$ — the sentential forms $0^k S 1^k$ growing to $k = 3$, then the base fusing the middle.',
              'Count: the wrap $S \\to 0S1$ exactly 3 times ($n - 1$), then the base $S \\to 01$ once — 4 steps, 8 symbols.',
              'Generalize: $n$ steps and $2n$ symbols for $0^n 1^n$ — each wrap deposits one 0 on the far left and one 1 on the far right; the base contributes the final inner pair.',
              'Argue uniqueness: after $k$ wraps the form is always $0^k S 1^k$ — exactly one variable, so no choice of WHICH variable to rewrite; the only choice is wrap-again or exit, and the number of wraps IS $n$.',
              'Hence the census at every $n$: $(n - 1)$ wraps + 1 base = $n$ steps, $2n$ symbols, exactly one parse tree — the engine\u2019s derivation census run here at $n = 4$.',
            ],
            answer: '$S \\Rightarrow 0S1 \\Rightarrow 00S11 \\Rightarrow 000S111 \\Rightarrow 00001111$: the wrap exactly 3 times then the base once — 4 steps, 8 symbols; in general $n$ steps, $2n$ symbols, and exactly one parse tree per $n$ (the form $0^k S 1^k$ forces wrap-or-exit).',
            figures: [
              {
                caption: 'Solved on the figure: the rewrite chain for 00001111 — the sentential forms $S$, $0S1$, $00S11$, $000S111$, then the yield 00001111, each arrow one production, the surviving $S$ highlighted — with the engine-computed census panel: the wrap exactly 3 times then the base once, 4 steps, 8 symbols, and the $n$ steps / $2n$ symbols law with the unique-parse note.',
                svg: dm901S1(),
              },
            ],
          },
          {
            q: 'Membership decisions on new balanced-world strings: decide aababb and abbaa — run the count invariant first, then the two-case decision (balanced proper prefix $\\to$ split; constant-sign prefixes $\\to$ wrap), and exhibit a full derivation for the member.',
            solution: [
              'Run the invariant: aababb has three a\u2019s and three b\u2019s — $\\text{bal} = 0$, a candidate; abbaa has three a\u2019s and two b\u2019s — $\\text{bal} = 1$, REFUSED at once: every $G_2$ production is balance-neutral, so balance 0 is an invariant and no derivation can end at balance 1.',
              'Scan aababb\u2019s prefixes for a split: a ($+1$), aa ($+2$), aab ($+1$), aaba ($+2$), aabab ($+1$), aababb (0) — no PROPER prefix balances, so $SS$ cannot cut this string.',
              'Read the constant sign: every proper prefix is a-heavy, so the string opens with a and closes with b — $w = a\\,u\\,b$ with $u = abab$ still equal-count: the wrap $aSb$ applies.',
              'Recurse on the inside: abab is a pinned member — it splits, $SS \\Rightarrow ab \\cdot ab$ — so the full tree is a wrap around a split, and a derivation runs: $S \\Rightarrow aSb \\Rightarrow aSSb \\Rightarrow a\\,(aSb)\\,(aSb)\\,b \\Rightarrow a(ab)(ab)b = aababb$.',
              'Hence the decisions: aababb is IN — the derivation above, the balance theorem\u2019s two-case induction as an algorithm; abbaa is OUT — refused by the invariant before any scan, at every length at once.',
            ],
            answer: 'aababb is IN — $S \\Rightarrow aSb \\Rightarrow aSSb \\Rightarrow a(aSb)(aSb)b \\Rightarrow a(ab)(ab)b = aababb$, a wrap over the split $ab \\cdot ab$; abbaa is OUT — $\\text{bal} = 3 - 2 = 1 \\neq 0$, and balance 0 is an invariant of every derivation, so no derivation can reach it.',
            figures: [
              {
                caption: 'Solved on the figure: the membership decision on the two new strings — left, ACCEPT aababb with the prefix-scan ledger ($+1, +2, +1, +2, +1, 0$: no proper prefix balances, so the wrap $aSb$ over the splitting $abab$) and its parse tree; right, REFUSE abbaa with the count ledger ($3 - 2 = 1$) and the balance-neutral invariant that kills it at every length at once.',
                svg: dm901S2(),
              },
            ],
          },
          {
            q: 'All six length-4 strings with two a\u2019s and two b\u2019s are in the balanced world. Derive each of aabb, abba, baab, baba, abab, bbaa — at least one by a wrap and at least two by the split — and give each string\u2019s nesting verdict with its bracket reading.',
            solution: [
              'aabb by the left-wrap: $S \\Rightarrow aSb \\Rightarrow a(ab)b$ — the wrap over the length-2 member ab; brackets (()): well-nested.',
              'bbaa by the right-wrap: $S \\Rightarrow bSa \\Rightarrow b(ba)a$ — the mirror wrap over ba; brackets ))(( — not nested.',
              'abba by the split: $S \\Rightarrow SS \\Rightarrow ab \\cdot ba$; baab by the split: $SS \\Rightarrow ba \\cdot ab$; baba by the split: $SS \\Rightarrow ba \\cdot ba$ — three splits, three derivations.',
              'abab by either road: the split $SS \\Rightarrow ab \\cdot ab$, or the wrap $S \\Rightarrow aSb \\Rightarrow abSab \\Rightarrow abab$ — two trees, the ambiguity door of section five; brackets ()(): well-nested.',
              'Hence the census, nesting included: all six derivable (the engine enumerated every one) — well-nested: aabb as (()) and abab as ()() — balanced but not nested: abba as ())(, baab as )((), baba as )()(, bbaa as ))(( — the counting contract is what $G_2$ pins, the nesting contract is the Dyck door.',
            ],
            answer: 'aabb: $aSb$ over ab — (()), nested; bbaa: $bSa$ over ba — ))((, not; abba, baab, baba: $SS$ splits — ())(, )((), )()(, not; abab: both roads, $SS \\Rightarrow ab \\cdot ab$ or the wrap $a(ba)b$ — ()(), nested. All six in; two well-nested, four balanced-not-nested.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). Derive 000111 in $G_1$, then refuse 00111 and 0101 — each refusal in one line — and state the census facts the refusals ran on.',
            solution: [
              'Derive 000111: $S \\Rightarrow 0S1 \\Rightarrow 00S11 \\Rightarrow 000111$ — the wrap exactly 2 times, then the base once: 3 steps, 6 symbols.',
              'Refuse 00111 in one line: five symbols — odd length, and every $G_1$ yield has even length $2n$; or count: two 0s against three 1s, unequal — the base fuses in equal numbers only.',
              'Refuse 0101 in one line: every wrap deposits its 0 left of every 1, so every yield carries all 0s before all 1s — 0101 interleaves, so no derivation ends there.',
              'Collect the census facts used: $n$ steps, $2n$ symbols (even length always); all 0s before all 1s; equal counts — the three registers every $G_1$ refusal runs.',
              'Hence the exam shape: derive by the census (count the wraps), refuse by the invariant (parity, order, counts) — one line each, no enumeration ever needed.',
            ],
            answer: '000111: $S \\Rightarrow 0S1 \\Rightarrow 00S11 \\Rightarrow 000111$ (3 steps, 6 symbols). 00111 refused — five symbols, odd length, counts 2 against 3; 0101 refused — the yield always carries all 0s before all 1s. The registers: $n$ steps, $2n$ symbols, equal counts, 0s-before-1s.',
          },
          {
            q: 'Exam-style (GATE CS register). Classify the three languages $0^*1^*$, $0^n 1^n$ and $a^n b^n c^n$ on the Chomsky hierarchy: for each, its type, its grammar or the reason no lower type reaches it, and one member with one non-member — the figure walks the classifier ladder beside you.',
            solution: [
              'Classify $0^*1^*$: type 3 — the right-linear grammar $S \\to 0S \\mid T$, $T \\to 1T \\mid \\varepsilon$ generates it; members 0011, 001, $\\varepsilon$; non-member 10 (a 1 before a 0).',
              'Classify $0^n 1^n$: type 2 — $G_1$ derives it ($S \\to 0S1 \\mid 01$: 01, 0011, 000111); NOT type 3 — the pumping lemma\u2019s classic target: a finite recognizer\u2019s 0-reading loops by pigeonhole, the loop pumps, the equal count breaks; non-member 001.',
              'Classify $a^n b^n c^n$: type 1 — a never-shrinking grammar reaches it (three matched blocks; the CS shelf exhibits it); NOT type 2 — the CFL pumping argument, named forward: nested wraps match pair inside pair, and three groups matched across each other cannot nest; members abc, aabbcc; non-member aabcc.',
              'Assemble the walk: ask the rungs in order — right-linear? single-variable-left? never-shrinking? — and let each NO carry its pumping argument, never a shrug: the grammar in front of you is not the language\u2019s fate.',
              'Hence the placements: $0^*1^*$ at type 3 with Kleene\u2019s theorem pairing it to 9.3\u2019s machines; $0^n 1^n$ at type 2 not 3 — the first wall\u2019s witness; $a^n b^n c^n$ at type 1 not 2 — the second wall\u2019s witness, named forward.',
            ],
            answer: '$0^*1^*$: type 3 — grammar $S \\to 0S \\mid T$, $T \\to 1T \\mid \\varepsilon$ (001 in, 10 out). $0^n 1^n$: type 2 NOT type 3 — $G_1$ derives it, the pumping lemma refuses it to type 3 (000111 in, 001 out). $a^n b^n c^n$: type 1 NOT type 2 — never-shrinking grammar, the CFL pumping argument named forward (aabbcc in, aabcc out).',
            figures: [
              {
                caption: 'Solved on the figure: the type-classification walk — $0^*1^*$ through the right-linear question to type 3 (Kleene\u2019s theorem pairing it with 9.3\u2019s machines); $0^n 1^n$ through right-linear NO (the pumping lemma: the 0-reading loops, the loop pumps the count) then single-variable-left YES to type 2; $a^n b^n c^n$ through two NOs (the CFL pumping argument, named forward) then never-shrinking YES to type 1 — every verdict with member, non-member and witness.',
                svg: dm901S3(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register). The placement item: name the machine class each hierarchy type pairs with, the theorem that closes the type-3 pairing and where it is proved, what each of 9.2 and 9.3 owns — and which machine class the compiler\u2019s parser of Data Structures essentially runs.',
            solution: [
              'Pair the rungs: type 3 — the FINITE-STATE MACHINE; type 2 — the PUSHDOWN AUTOMATON (a stack, one unbounded memory with one door); type 1 — the LINEAR BOUNDED AUTOMATON (a tape bounded by the input); type 0 — the TURING MACHINE (the unbounded tape, named forward).',
              'Close the type-3 pairing: KLEENE\u2019S THEOREM — a language is regular EXACTLY when some finite automaton recognizes it — 9.3\u2019s summit, named here, proved there.',
              'Place the chapter: 9.2 owns the machines WITH OUTPUT — the transducers (Mealy, Moore) that compute string functions; 9.3 owns the RECOGNIZERS — the DFA whose final state is a verdict, and the pumping lemma that walls $0^n 1^n$ out of the regular world.',
              'Place the parser: the compiler\u2019s parser is essentially a stack machine — the type-2 pairing — running the context-free grammar of the language definition (the BNF register of the historical callout).',
              'Hence the map: a grammar makes a string, a machine tests one — the two directions of the bridge — and the pairing is exact at every rung: this lesson\u2019s generator, 9.2\u2019s transducer, 9.3\u2019s recognizer.',
            ],
            answer: 'Type 3 — the finite-state machine (Kleene\u2019s theorem the exact pairing, 9.3); type 2 — the pushdown automaton; type 1 — the linear bounded automaton; type 0 — the Turing machine, named forward. 9.2 owns the transducers, 9.3 the recognizers; the Data Structures parser runs the type-2 pairing — a stack machine on a context-free grammar.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'The membership census, engine-style: over $\\{a, b\\}$, enumerate all sixteen length-4 strings and classify each as IN or OUT of the balanced world; state both counts and the general length-$2m$ law the balance theorem prices.',
            solution: [
              'Run the invariant first: a length-4 candidate must carry two a\u2019s and two b\u2019s — $\\text{bal} = 0$ — and there are exactly $\\binom{4}{2} = 6$ such strings.',
              'The six, all IN with one-line derivations: aabb ($aSb$ over ab), abab ($SS$: $ab \\cdot ab$, or the wrap), abba ($SS$: $ab \\cdot ba$), baab ($SS$: $ba \\cdot ab$), baba ($SS$: $ba \\cdot ba$), bbaa ($bSa$ over ba) — the engine enumerated every one.',
              'The ten, all OUT by their ledgers: aaaa and bbbb (balance $\\pm 4$); aaab, aaba, abaa, baaa (three a\u2019s, one b — balance $+2$); abbb, babb, bbab, bbba (one a, three b\u2019s — balance $-2$).',
              'Refuse each in one line: $\\text{bal} \\neq 0$ kills all ten at once — the invariant needs no enumeration, which is exactly why it is the better proof.',
              'Hence the census and the law: 6 IN, 10 OUT at length 4; at length $2m$ the members are exactly the $\\binom{2m}{m}$ equal-count strings, ALL of them derivable — the balance theorem\u2019s two-case induction — and the pinned refusals aa, bb, aba, abb sit at lengths 2 and 3 outside it.',
            ],
            answer: '6 IN — aabb, abab, abba, baab, baba, bbaa, each with a one-line derivation — and 10 OUT: aaaa, bbbb, aaab, aaba, abaa, baaa, abbb, babb, bbab, bbba, every one refused by $\\text{bal} \\neq 0$. The general law: at length $2m$, exactly the $\\binom{2m}{m}$ equal-count strings are in — all derivable by the balance theorem.',
          },
          {
            q: 'The ambiguity exhibit, exam-style: with $E \\to E + E \\mid E * E \\mid a \\mid b \\mid c$, exhibit BOTH parse trees of $a + b * c$ as derivation chains, evaluate each with $a = 2$, $b = 3$, $c = 4$, and write the disambiguated layered grammar — saying exactly what the layers forbid.',
            solution: [
              'Tree 1, the + at the root: $E \\Rightarrow E + E \\Rightarrow a + E \\Rightarrow a + E * E \\Rightarrow a + b * E \\Rightarrow a + b * c$ — reads $a + (b \\times c)$, evaluating $3 \\times 4 = 12$ first, then $2 + 12 = 14$.',
              'Tree 2, the * at the root: $E \\Rightarrow E * E \\Rightarrow E + E * E \\Rightarrow a + E * E \\Rightarrow a + b * E \\Rightarrow a + b * c$ — reads $(a + b) \\times c$, evaluating $2 + 3 = 5$ first, then $5 \\times 4 = 20$.',
              'Price the disagreement: same string, same grammar, five steps each, two legal trees, two values — 14 versus 20 — and no reading of the four productions removes either tree.',
              'Write the repair: $E \\to E + T \\mid T$, $T \\to T * F \\mid F$, $F \\to a \\mid b \\mid c$ — the same language, and every expression owns exactly one tree.',
              'Say what the layers forbid: a product\u2019s arms must be TERMS, and a bare sum is an $E$, never a $T$ — so the * at the root cannot take the sum as its left arm; the + at the root survives, multiply binds tighter, and $a + b * c$ owns one tree valued 14.',
            ],
            answer: 'Tree 1: $E \\Rightarrow E + E \\Rightarrow a + E \\Rightarrow a + E * E \\Rightarrow a + b * c$, reading $a + (b \\times c) = 14$. Tree 2: $E \\Rightarrow E * E \\Rightarrow E + E * E \\Rightarrow a + b * c$, reading $(a + b) \\times c = 20$. The repair: $E \\to E + T \\mid T$, $T \\to T * F \\mid F$, $F \\to a \\mid b \\mid c$ — the layers forbid a sum as a product\u2019s arm, so one tree survives: 14.',
          },
          {
            q: 'The witness chain, priced: state the strict-inclusion chain of the hierarchy with the language-class notation; then for each of the two inner walls name the pinned witness and give the one-line reason the inner type cannot reach it; and place both of this lesson\u2019s grammars and the regular register on the chain.',
            solution: [
              'State the chain: $\\mathcal{L}_3 \\subsetneq \\mathcal{L}_2 \\subsetneq \\mathcal{L}_1 \\subsetneq \\mathcal{L}_0$ — regular, context-free, context-sensitive, recursively enumerable — every inclusion strict, every wall witnessed.',
              'Wall 1, type 3 inside type 2: the witness $0^n 1^n$ — $G_1$ derives it, so context-free; and no type-3 grammar reaches it: a finite recognizer has $p$ states, two of the prefixes among $0, 00, \\ldots, 0^p$ land in one state by pigeonhole, and the loop between them pumps — $0^{n+k} 1^n$ breaks the equal count — the pumping lemma\u2019s classic target, named.',
              'Wall 2, type 2 inside type 1: the witness $a^n b^n c^n$ — a never-shrinking grammar reaches it, so context-sensitive; and no context-free grammar does: the wraps nest pair-inside-pair, and three groups matched ACROSS each other cannot nest (the CFL pumping argument, the CS shelf\u2019s ground, named forward).',
              'Place the grammars: $G_1$ ($S \\to 0S1 \\mid 01$) and $G_2$ ($S \\to aSb \\mid bSa \\mid SS \\mid \\varepsilon$) both sit at type 2 — every production carries the single variable $S$ on the left — and the register $S \\to 0S \\mid T$, $T \\to 1T \\mid \\varepsilon$ sits at type 3.',
              'Hence the honest closing note: the outermost wall — type 1 inside type 0 — is witnessed on the Turing ground (the halting register), Theory of Computation\u2019s shelf and Mathematical Logic\u2019s computability chapter, named forward and never re-taught here.',
            ],
            answer: 'The chain: $\\mathcal{L}_3 \\subsetneq \\mathcal{L}_2 \\subsetneq \\mathcal{L}_1 \\subsetneq \\mathcal{L}_0$. Wall 1: $0^n 1^n$ — context-free by $G_1$, not regular by the pumping lemma (the 0-reading loops, the loop pumps the count off target). Wall 2: $a^n b^n c^n$ — context-sensitive by a never-shrinking grammar, not context-free (no nesting matches three across-groups; named forward). $G_1$ and $G_2$ at type 2; the register at type 3.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research proof. Prove that $G_1$\u2019s language is exactly $\\{0^n 1^n : n \\geq 1\\}$ — both directions: (i) every derivation of $G_1$ yields a string $0^n 1^n$ (induct on the derivation); (ii) every $0^n 1^n$ is derivable (induct on $n$). State the census facts that follow.',
            solution: [
              '(i) The invariant: claim every sentential form derivable from $S$ has the shape $0^i S 1^i$ (one variable, $i \\geq 0$) or is its terminal image $0^{i+1} 1^{i+1}$. Prove it by induction on the number of steps.',
              '(i) Base: the start form $S$ itself is $0^0 S 1^0$ — the shape holds with $i = 0$.',
              '(i) Step: from $0^i S 1^i$, the wrap gives $0^{i+1} S 1^{i+1}$ — the shape preserved with one more flank pair; the base gives $0^i\\,01\\,1^i = 0^{i+1} 1^{i+1}$ — terminal, all 0s before all 1s, equal counts $i + 1$. No other productions exist, so every yield is some $0^n 1^n$ with $n \\geq 1$: $L(G_1) \\subseteq \\{0^n 1^n : n \\geq 1\\}$.',
              '(ii) Induct on $n$: $n = 1$ — $S \\Rightarrow 01$, the base alone. Step: given a derivation of $0^n 1^n$ ($n - 1$ wraps then the base), prepend one more wrap: $S \\Rightarrow 0S1 \\Rightarrow 0\\,(0^n 1^n)\\,1 = 0^{n+1} 1^{n+1}$ — the induction closes, $\\{0^n 1^n : n \\geq 1\\} \\subseteq L(G_1)$.',
              'Hence equality — and the census rides along: the yield takes $n - 1$ wraps and one base — $n$ steps, $2n$ symbols — and the invariant\u2019s forced shape (one variable, wrap-or-exit) makes the parse unique per $n$: exactly one tree, the engine\u2019s count.',
            ],
            answer: '(i) By induction on derivation length, every sentential form is $0^i S 1^i$ or its terminal image $0^{i+1} 1^{i+1}$: the wrap preserves the shape, the base finishes it — every yield is $0^n 1^n$, $n \\geq 1$. (ii) By induction on $n$: $01$ by the base; $0^{n+1} 1^{n+1}$ by wrapping a derivation of $0^n 1^n$ once more. Hence $L(G_1) = \\{0^n 1^n : n \\geq 1\\}$ exactly — with $n$ steps, $2n$ symbols, one parse tree per $n$.',
          },
          {
            q: 'Research proof. Prove the balanced world\u2019s closure: (i) if $w$ has equal counts then $awb$ and $bwa$ do, and if $u$, $v$ have equal counts then $uv$ does — the closure under the two productions; (ii) by induction on derivations, every string $G_2$ derives has equal counts; (iii) conclude that aa is not derivable, and state the balance theorem\u2019s converse honestly.',
            solution: [
              '(i) The arithmetic of the count: define $\\text{bal}(w) = |w|_a - |w|_b$. Then $\\text{bal}(awb) = 1 + \\text{bal}(w) - 1 = \\text{bal}(w)$ and $\\text{bal}(bwa) = -1 + \\text{bal}(w) + 1 = \\text{bal}(w)$; and $\\text{bal}(uv) = \\text{bal}(u) + \\text{bal}(v)$ by counting the a\u2019s and b\u2019s of the two halves separately. All three constructions preserve $\\text{bal} = 0$ — the balanced world is closed under the two wraps and the split.',
              '(ii) The invariant, by induction on derivation steps: the start form $S$ carries $\\text{bal} = 0$ (an $S$ contributes no terminals); and if a form carries $\\text{bal} = 0$, so does every one-step successor — each production replaces one $S$ (terminal contribution 0) by a right side whose terminal contribution is 0 ($aSb$: $+1 - 1$; $bSa$: $-1 + 1$; $SS$: two fresh variables, 0; $\\varepsilon$: nothing).',
              '(ii) concluded: so every sentential form of every derivation carries $\\text{bal} = 0$, and every terminal yield has equal counts — the engine\u2019s census (all eight members in, aa, bb, aba, abb out) is the length-at-most-4 shadow of this invariant.',
              '(iii) Conclude for aa: $\\text{bal}(\\text{aa}) = 2 \\neq 0$, and $\\text{bal} = 0$ is invariant, so NO derivation ends at aa — refused at every length at once, the stronger proof the census only witnesses.',
              'State the converse honestly: the balance theorem\u2019s other direction — every equal-count string IS derivable — holds by the two-case induction (a balanced proper prefix cuts the string for $SS$; none means constant-sign prefixes, and the matching wrap $aSb$ or $bSa$ peels the outer pair), so $L(G_2) = \\{w : |w|_a = |w|_b\\}$ in full: closure proved here, converse stated, both engine-witnessed through length 4.',
            ],
            answer: '(i) $\\text{bal}(awb) = \\text{bal}(bwa) = \\text{bal}(w)$ and $\\text{bal}(uv) = \\text{bal}(u) + \\text{bal}(v)$ — the wraps and the split preserve $\\text{bal} = 0$. (ii) By induction on steps, every sentential form carries $\\text{bal} = 0$ (the start has it; every production\u2019s terminal contribution is 0), so every yield has equal counts. (iii) $\\text{bal}(\\text{aa}) = 2 \\neq 0$, so aa is not derivable — and the converse (every equal-count string derivable, by the two-case induction) completes $L(G_2) = \\{w : |w|_a = |w|_b\\}$.',
          },
        ] },
      ],
    },
    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The phrase-structure grammar',
      latex: 'G = (V, T, S, P), \\qquad L(G) = \\{w \\in T^* : S \\Rightarrow^* w\\}',
      note: 'V the variables, T the terminals (disjoint), S the start symbol, P the finite production set $u \\to v$. A grammar is a finite GENERATOR: its language is exactly the terminal strings reachable from S by rewriting, and every member arrives with its derivation as a certificate. A grammar makes strings top-down; an automaton tests them left-to-right — the two directions of the chapter\u2019s bridge.',
    },
    {
      kind: 'formula',
      name: 'G1 and its language, with the derivation census',
      latex: 'S \\to 0S1 \\mid 01 \\qquad \\Longrightarrow \\qquad L(G_1) = \\{0^n 1^n : n \\geq 1\\}, \\quad n \\text{ steps, } 2n \\text{ symbols}',
      note: 'The wrap $S \\to 0S1$ deposits a 0 on the far left, a 1 on the far right; the base $S \\to 01$ is the only exit. At $n = 3$: the wrap exactly 2 times then the base once — 3 steps, 6 symbols — and the derivations run 01, 0011, 000111, onward forever. One parse tree per n (wrap-or-exit is forced), and the language is NOT regular — the pumping lemma\u2019s classic target.',
    },
    {
      kind: 'formula',
      name: 'G2 and the balanced world',
      latex: 'S \\to aSb \\mid bSa \\mid SS \\mid \\varepsilon \\qquad \\Longrightarrow \\qquad L(G_2) = \\{w \\in \\{a,b\\}^* : |w|_a = |w|_b\\}',
      note: 'a/b as brackets, a opening and b closing. The census through length 4: ab, ba, abab, abba, baab, baba, aabb, bbaa all in — engine-enumerated — and aa, bb, aba, abb refused, each by the balance invariant (every production preserves bal = 0). The SS production is the concatenation closure; the world is the COUNTING half of the bracket contract — the nesting half is the Dyck language, the parser\u2019s door. Ambiguous: abab owns at least two trees.',
    },
    {
      kind: 'formula',
      name: 'The Chomsky hierarchy, with the witness pair',
      latex: '\\mathcal{L}_3 \\subsetneq \\mathcal{L}_2 \\subsetneq \\mathcal{L}_1 \\subsetneq \\mathcal{L}_0, \\qquad 0^n 1^n \\in \\mathcal{L}_2 \\setminus \\mathcal{L}_3, \\qquad a^n b^n c^n \\in \\mathcal{L}_1 \\setminus \\mathcal{L}_2',
      note: 'Type 0 phrase-structure (unrestricted), type 1 context-sensitive (never shrink, $|u| \\leq |v|$), type 2 context-free (one variable on the left — G1 and G2 both), type 3 regular (right-linear). Every inclusion strict, every wall witnessed: $0^n 1^n$ by the pumping lemma (the classic target), $a^n b^n c^n$ named forward, and the outermost wall on the Turing ground. Each type pairs with a machine class — Kleene\u2019s theorem names the type-3 rung.',
    },
    {
      kind: 'formula',
      name: 'The regular register and its type-3 grammar',
      latex: '0^*1^* = \\{0^i 1^j : i, j \\geq 0\\}, \\qquad S \\to 0S \\mid T, \\quad T \\to 1T \\mid \\varepsilon',
      note: 'S owns the 0s, the one-way handover to T closes them, T owns the 1s — so every member carries all 0s before all 1s, and 10 is refused. The register contains $G_1$\u2019s language strictly: 001 is in the star, refused by the power — the equal-counts core is what is not regular. The star trap: $S \\to 0S \\mid 1S \\mid \\varepsilon$ is right-linear in shape but generates ALL of $\\{0,1\\}^*$ — shape is not power.',
    },
    {
      kind: 'formula',
      name: 'Ambiguity, and the disambiguation move',
      latex: 'E \\to E + E \\mid E * E \\; \\text{(ambiguous on } a + b * c\\text{)} \\qquad \\longrightarrow \\qquad E \\to E + T \\mid T, \\; T \\to T * F \\mid F, \\; F \\to a \\mid b \\mid c',
      note: 'One string, two trees, two values: the + at the root reads $a + (b \\times c) = 14$, the * at the root reads $(a + b) \\times c = 20$ (with $a = 2, b = 3, c = 4$). The layered grammar generates the SAME language with ONE tree per expression — a product\u2019s arms must be terms, and a bare sum is not a term. Precedence is a grammatical fact: one layer per level, tightest binding at the bottom.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'alphabet', def: 'A finite, nonempty set of symbols — the raw material of the string world. The binary alphabet $\\{0, 1\\}$ runs the machine register of this chapter; $\\{a, b\\}$ runs the balanced world; the alphabet of a programming language is its token set. Finiteness is load-bearing: the countability census (finitely many strings of each length, countably many in all) needs it, and so does the grammar-automaton bridge.' },
        { term: 'string', def: 'A finite sequence of symbols from an alphabet. Length $|w|$ counts the symbols; the empty string $\\varepsilon$ is the one string of length 0, the identity for concatenation ($\\varepsilon w = w \\varepsilon = w$, and $|uv| = |u| + |v|$). Over $\\{0,1\\}$ there are exactly $2^n$ strings of length $n$ — the seven strings through length 2 are $\\varepsilon$, 0, 1, 00, 01, 10, 11.' },
        { term: 'language', def: 'Any SET of strings over an alphabet — a subset of the Kleene star $V^*$. $\\{0^n 1^n : n \\geq 1\\}$ is a language; the balanced world is a language; $V^*$ itself is the maximal one. Over a finite alphabet there are countably many strings but UNCOUNTABLY many languages, while only countably many grammars exist — hence most languages have no grammar at all.' },
        { term: 'Kleene star', def: '$V^* = \\bigcup_{n \\geq 0} V^n$ — all strings over $V$, every length at once. Closed under concatenation, contains $\\varepsilon$, countable. Named for Stephen Kleene, whose theorem (9.3\u2019s summit) closes the bridge: a language is regular exactly when some finite automaton recognizes it. The regular register $0^*1^*$ is a Kleene-star-shaped language: any 0s then any 1s.' },
        { term: 'phrase-structure grammar', def: 'A 4-tuple $G = (V, T, S, P)$: variables $V$, terminals $T$ (disjoint from $V$), a start symbol $S \\in V$, and a finite set of productions $u \\to v$. A derivation rewrites the working string one production at a time from $S$ outward; the language $L(G)$ is the set of terminal strings reachable. Type 0 on the Chomsky hierarchy when the productions are unrestricted — the most general generator this lesson defines.' },
        { term: 'derivation', def: 'A chain $S = w_0 \\Rightarrow w_1 \\Rightarrow \\cdots \\Rightarrow w_n = w$, each step one production applied to one occurrence of its left side; $S \\Rightarrow^* w$ allows any number of steps. Each intermediate string is a sentential form. G1\u2019s census: the derivation of $0^n 1^n$ takes $n - 1$ wraps then the base once — $n$ steps, $2n$ symbols — 3 steps and 6 symbols at $n = 3$.' },
        { term: 'parse tree', def: 'The tree a derivation leaves behind: each applied production becomes a family — the left-side variable the parent, the right-side symbols the children — and the frontier (leaves read left to right) is the derived string. The tree records STRUCTURE, which the bare chain does not: it is the compiler\u2019s currency, and one string owning two trees is ambiguity. G1 leaves exactly one tree per $n$; G2 leaves at least two for abab.' },
        { term: 'type 3 — regular', def: 'The most restricted rung: right-linear productions, $A \\to aB \\mid a$ (left-linear has the same power). Generates the regular languages — the rung Kleene\u2019s theorem pairs with the finite-state machine (9.3\u2019s recognizers, 9.2\u2019s transducers). Exemplars: $0^*1^*$ with grammar $S \\to 0S \\mid T$, $T \\to 1T \\mid \\varepsilon$; the even-length strings; binary strings divisible by 3. The equal-count language $0^n 1^n$ is NOT here — the pumping lemma\u2019s classic refusal.' },
        { term: 'type 2 — context-free', def: 'A single VARIABLE on the left of every production, $A \\to \\gamma$: the wrap shape. Both of this lesson\u2019s grammars live here — G1 ($S \\to 0S1 \\mid 01$) and G2 ($S \\to aSb \\mid bSa \\mid SS \\mid \\varepsilon$) — and so do the palindromes and the properly-nested Dyck language of the parser\u2019s door. Pairs with the pushdown automaton (the stack). $0^n 1^n$ witnesses this rung\u2019s reach beyond type 3; $a^n b^n c^n$ (three matched blocks) witnesses its limit.' },
        { term: 'type 1 — context-sensitive', def: 'Productions never shrink — $u \\to v$ with $|u| \\leq |v|$ (with $S \\to \\varepsilon$ allowed at the start when S stays off every right side). Reaches the three-block language $a^n b^n c^n$, which no context-free grammar can generate (the CFL pumping argument, the CS shelf\u2019s ground, named forward). Pairs with the linear bounded automaton — a tape bounded by the input.' },
        { term: 'type 0 — phrase-structure (unrestricted)', def: 'Productions $u \\to v$ with no restriction at all. Generates the recursively enumerable languages — the whole countable scoop the grammar world can reach, with the Turing machine as its paired recognizer. The ground beyond type 1 (the halting register, undecidability) belongs to Theory of Computation and Mathematical Logic\u2019s computability chapter — named forward, never re-taught here.' },
        { term: 'the Chomsky hierarchy', def: 'The four-type classification by production shape, named for Noam Chomsky (Three Models 1956; On Certain Formal Properties 1959): $\\mathcal{L}_3 \\subsetneq \\mathcal{L}_2 \\subsetneq \\mathcal{L}_1 \\subsetneq \\mathcal{L}_0$ — every inclusion strict, every wall witnessed. The classification of a LANGUAGE is the least type that reaches it — demotion needs a proof (a pumping argument), never an inspection of one grammar. Compiler grammars (BNF, since ALGOL) are context-free: the rung the parser works on.' },
        { term: 'the balanced world', def: 'The language of G2 — exactly the equal-count strings $\\{w : |w|_a = |w|_b\\}$, the balance theorem. The engine census through length 4: ab, ba, abab, abba, baab, baba, aabb, bbaa all in; aa, bb, aba, abb refused — every refusal one count away. The COUNTING half of the bracket contract; the NESTING half (every prefix opens before it closes) is the Dyck language $S \\to (S) \\mid SS \\mid \\varepsilon$, the compiler\u2019s bracket-checker — Data Structures\u2019 doorstep. Three of the eight members are well-nested: ab, abab, aabb.' },
        { term: 'the regular register 0*1*', def: 'Any number of 0s then any number of 1s — type 3, with the pinned grammar $S \\to 0S \\mid T$, $T \\to 1T \\mid \\varepsilon$: S owns the 0s, the one-way handover closes them, T owns the 1s. Strictly contains $L(G_1)$: 001 witnesses (in the star, refused by the power). The star trap: $S \\to 0S \\mid 1S \\mid \\varepsilon$ generates all of $\\{0,1\\}^*$ — right-linear shape is not the register.' },
        { term: 'the grammar-automaton bridge', def: 'Each hierarchy rung pairs a grammar type with a machine class, exactly: type 3 with the finite-state machine (Kleene\u2019s theorem, 9.3), type 2 with the pushdown automaton (the parser\u2019s stack machine), type 1 with the linear bounded automaton, type 0 with the Turing machine. A grammar GENERATES (top-down, from S outward); an automaton TESTS (left to right, symbol by symbol) — the two directions of one contract, and 9.2\u2019s transducers and 9.3\u2019s recognizers are the machine side\u2019s two halves.' },
        { term: 'ambiguity', def: 'A grammar is ambiguous when some string in its language owns TWO DISTINCT parse trees — one string, two shapes. The classic exhibit: $E \\to E + E \\mid E * E \\mid a \\mid b \\mid c$ on $a + b * c$ — the + at the root values 14, the * at the root values 20 ($a = 2, b = 3, c = 4$): the tree is the meaning, and the compiler cannot flip a coin. The repair: precedence layers ($E \\to E + T \\mid T$, $T \\to T * F \\mid F$, $F \\to a \\mid b \\mid c$) — same language, one tree each. A property of the GRAMMAR; the inherently ambiguous languages (no unambiguous grammar exists) are the CS shelf\u2019s rare residue.' },
        { term: 'sentential form', def: 'Any working string that appears mid-derivation — variables and terminals mixed, $w_i$ in the chain $S = w_0 \\Rightarrow \\cdots \\Rightarrow w_n$. G1\u2019s sentential forms are always $0^k S 1^k$ (one variable, k flanking pairs); G2\u2019s always carry balance 0 among their terminals. The census of forms is the backbone of every invariant proof this lesson runs.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one built the vocabulary: the alphabet, the string with $\\varepsilon$ at length 0, the language as a set of strings, the Kleene star, the countability census (countably many strings, uncountably many languages, most languages with no grammar at all), and the table of the languages this chapter owns. Section two built the generator: the phrase-structure grammar $G = (V, T, S, P)$, the pinned $G_1$ with its three derivations written out — 01 in 1 step, 0011 in 2, 000111 in 3 with the wrap exactly 2 times then the base once, 3 steps and 6 symbols — the rewrite chain of Figure F1, the unique parse tree of Figure F2, the derivation census ($n$ steps, $2n$ symbols, one tree per $n$), and the first honest wall: $0^n 1^n$ is not regular, the pumping lemma\u2019s classic target. Section three built the balanced world: $G_2$ with its four productions read as brackets, the eight engine-enumerated members and the four refused, the balance invariant and the balance theorem with its two-case induction, the Dyck door of the parser, and abab\u2019s two trees — ambiguity foreshadowed. Section four built the hierarchy: the four types by production shape, the strict chain with the witness pair — $0^n 1^n$ context-free not regular, $a^n b^n c^n$ context-sensitive not context-free, named forward — the regular register $0^*1^*$ with its type-3 grammar and its star trap, the pumping intuition priced by the pigeonhole principle, and the grammar-automaton bridge with Kleene\u2019s theorem named forward to 9.3. Section five named ambiguity: the definition, the classic exhibit on $a + b * c$ with its two values 14 and 20, the compiler\u2019s stake, and the layered disambiguation that forces one tree. Section six priced the GATE CS register\u2019s three costumes and named the chapter arc. The languages are on the table, the grammars generate them, the hierarchy places them — and lesson 9.2 now builds the first machines that read them: the transducers, with output at every step. The strings are waiting.',
    },
  ],
}
