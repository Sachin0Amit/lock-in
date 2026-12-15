import type { Chapter, Lesson } from '../../../types'

/**
 * Discrete Mathematics — chapter 9 "Models of Computation" (CLOSED
 * COMPLETE by the MATHS LANE DM RUN 9, 2026-12-15 — the owner's
 * whole-book directive; the three-seat chapter with one
 * orchestrator-completed tail after the wall — dm902's formula cards and
 * terms — and two reports dead at the deadline with files complete on
 * disk; every seat pushed the moment it landed).
 *
 * The three seats: 9.1 'Languages and Grammars' (dm901 — 17,840 words,
 * G1 S -> 0S1 | 01 deriving 0^n 1^n with the unique parse, G2's balanced
 * world engine-enumerated with the eight derivable and four refused
 * strings, the Chomsky hierarchy with the witness pair, ambiguity named,
 * key 01343); 9.2 'Finite-State Machines with Output' (dm902 — 16,301
 * words, the pinned Mealy machine with the runs 1010 -> A/0100 and
 * 1001000 -> B/0100101, the Moore twin's 00110, the unit delay 1011 ->
 * 0101, the vending machine, the transducer census, key 01344); 9.3
 * 'Finite-State Machines without Output and Language Recognition'
 * (dm903 — 15,913 words, the mod-3 recognizer with the 512-word engine
 * audit, Kleene's theorem, the pumping lemma with the 0^n 1^n witness,
 * the NFA, the minimal-machine census, the Turing doorstep, key 01413).
 *
 * Chapter total 50,054 words; 27 body + 11 solution code-computed SVGs
 * (38 total, XML-audited clean); 45 exercises in the pinned ladder; pins
 * engine scripts/pins_dm9.py 38/38 ALL GREEN; the three keys
 * 01343/01344/01413 free + one-repeat + pairwise distinct. Chapter 10
 * planned (the book's closing chapter). Lesson ids use the dm- prefix.
 */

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
  parts.push(dm901Txt(380, 276, 'the derivation census: n = 2 applies S → 0S1 once then the base once — 2 steps, 4 symbols; at n = 3 it applies the wrap exactly 2 times then the base once — 3 steps, 6 symbols', 8.35, dm901c.ink, 'middle', '700'))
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
  parts.push(dm901Rect(26, 396, 708, 60, 8, dm901c.panel2, 0.9, dm901c.amber, 1.8))
  parts.push(dm901Txt(380, 414, 'the census, engine-enumerated: ' + (dm901EightIn ? 'all eight strings are IN the closure' : 'closure check failed') + ' — ab, ba, abab, abba, baab, baba, aabb, bbaa —', 9.5, dm901c.ink, 'middle', '700'))
  parts.push(dm901Txt(380, 427, 'and ' + (dm901FourOut ? 'all four refused strings are OUTSIDE it' : 'refusal check failed') + ': aa, bb, aba, abb', 9.5, dm901c.ink, 'middle', '700'))
  parts.push(dm901Txt(380, 446, 'three of the eight are well-nested brackets (ab, abab, aabb) — the counting contract is what G2 pins; the nesting contract is the parser\u2019s door, and the prose below prices it', 8.62, dm901c.tealInk, 'middle'))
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
  parts.push(dm901Txt(380, 416, 'the chain: regular ⊊ context-free ⊊ context-sensitive ⊊ phrase-structure — every inclusion STRICT, each wall priced by a witness language of the outer type that no inner grammar can reach', 8.0, dm901c.ink, 'middle', '700'))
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
  parts.push(dm901Txt(380, 348.1, 'reading the register bottom-up is the honest order: type 3 is the most restricted and the most mechanizable', 8.0, dm901c.ink, 'middle', '700'),
  dm901Txt(380, 358.6, '— 9.2 and 9.3 build its machines — and each step outward buys power and pays in machinery', 8.0, dm901c.ink, 'middle', '700'))
  parts.push(dm901Txt(380, 366, 'the pairing is exact at every rung: the languages a type\u2019s grammars generate are precisely the languages the paired machines recognize — Kleene\u2019s theorem names the type-3 rung', 8.19, dm901c.tealInk, 'middle'))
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
  const rows: Array<[string, string, string, string[], string]> = [
    ['type 3 — regular', '0*1*: S → 0S | T, T → 1T | ε', 'the finite-state machine', ['9.2\u2019s outputs · 9.3\u2019s recognizers — Kleene\u2019s theorem:', 'regular exactly when some finite automaton recognizes it (9.3 names it)'], dm901c.green],
    ['type 2 — context-free', 'G1: S → 0S1 | 01 · G2: aSb | bSa | SS | ε', 'the pushdown automaton', ['a stack — the parser\u2019s machine, Data Structures\u2019 doorstep; the wrap is what the stack affords'], dm901c.amber],
    ['type 1 — context-sensitive', 'the aⁿbⁿcⁿ grammar — never shrinking', 'the linear bounded automaton', ['a tape bounded by the input — the CS shelf\u2019s ground, named forward'], dm901c.orange],
    ['type 0 — phrase-structure', 'unrestricted productions', 'the Turing machine', ['the unbounded tape — named forward:', 'Theory of Computation and Mathematical Logic\u2019s computability chapter'], dm901c.red],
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
    const detail = r[3]
    detail.forEach((s, k) => parts.push(dm901Txt(582, detail.length === 1 ? y + 42 : y + 34 + k * 11, s, detail.length === 1 ? 7.8 : 8.0, dm901c.tealInk, 'middle')))
    parts.push(dm901Txt(582, y + 58, 'reads left to right, symbol by symbol', 7.8, dm901c.mid, 'middle'))
  })
  // census strip
  parts.push(dm901Rect(26, 372, 708, 44, 8, dm901c.panel2, 0.9, dm901c.amber, 1.8))
  parts.push(dm901Txt(380, 386.5, 'the chapter’s contract: 9.2 owns the machines with output (the transducers — Mealy, Moore); 9.3 owns', 9.5, dm901c.ink, 'middle', '700'),
  dm901Txt(380, 399, 'the recognizers (the DFA, Kleene’s theorem, the pumping lemma); this lesson owns the generators', 9.5, dm901c.ink, 'middle', '700'))
  parts.push(dm901Txt(380, 412, 'a grammar makes a string, a machine tests one — the two directions of the bridge — and the pairing is exact at every rung of the hierarchy', 9.5, dm901c.tealInk, 'middle'))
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
  parts.push(dm901Txt(380, 331, 'the same census at n = 1, 2, 3: 01 (1 step, 2 symbols), 0011 (2 steps, 4 symbols), 000111 (3 steps, 6 symbols) — the pattern the exam prices, and the engine pinned before the prose', 8.24, dm901c.ink, 'middle', '700'))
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
  parts.push(dm901Txt(380, 363.1, 'the decision walk: counts first — bal ≠ 0 refuses at once; then prefix scan — a balanced proper prefix means', 8.0, dm901c.ink, 'middle', '700'),
  dm901Txt(380, 373.6, 'SS, none means the matching wrap; the induction closes either way (the balance theorem as an algorithm)', 8.0, dm901c.ink, 'middle', '700'))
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

/* ------------------------------------------------------------------ */
/* part-dm902.ts — DM RUN 9 seat 9.2 'Finite-State Machines with       */
/* Output'.  Engine pins (scripts/pins_dm9.py, dm902 section, 38/38    */
/* green) honoured throughout: the pinned Mealy register — two states  */
/* A (even 0s) and B (odd 0s), output 1 exactly on the transition INTO */
/* odd — with its three engine-verified runs: 0 gives state B and the  */
/* output tape 1; 1010 gives state A and the tape 0100 (the four-      */
/* transition trace written out: 1: A to A out 0, 0: A to B out 1,     */
/* 1: B to B out 0, 0: B to A out 0); 1001000 gives state B and the   */
/* tape 0100101; the Moore twin — same two states, output on entry —  */
/* answering 00110 on 1010 (the initial state's 0, then 0, 1, 1, 0);   */
/* the unit-delay register turning 1011 into 0101 (each bit echoed    */
/* one step late, leading 0); the vending machine named (the          */
/* textbook Mealy: coins in, change out); the transducer census —      */
/* Mealy |output| = |input|, Moore |output| = |input| + 1; and the     */
/* state-diagram census — two circles, four arrows, every arrow        */
/* labelled in / out.                                                  */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the standing book hues; consts named dm902c / f902   */
/* — the cross-seat collision law)                                     */
/* ------------------------------------------------------------------ */
const dm902c = {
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
const f902 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm902 SVG helpers (plain text only — no carets, no raw angle        */
/* brackets, minus is U+2212 if ever needed; the halo variant strokes  */
/* white BEHIND the glyph via paint-order)                              */
/* ------------------------------------------------------------------ */
const dm902Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm902c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f902}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm902Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm902c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f902}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm902c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm902Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm902c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm902Dot = (x: number, y: number, color = dm902c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm902Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm902Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm902c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm902Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** an arrowhead at a point, travelling in the unit direction (ux, uy) — for curved walks */
const dm902Head = (x: number, y: number, ux: number, uy: number, color = dm902c.orange, w = 2.2): string => {
  const hx = x - 9 * ux, hy = y - 9 * uy
  const p1x = x - 11 * ux + 4.5 * uy, p1y = y - 11 * uy - 4.5 * ux
  const p2x = x - 11 * ux - 4.5 * uy, p2y = y - 11 * uy + 4.5 * ux
  return `<line x1="${hx.toFixed(1)}" y1="${hy.toFixed(1)}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>` +
    `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** a curved Bézier arc with an arrowhead at its end (controls c1, c2) */
const dm902Arc = (
  x1: number, y1: number, c1x: number, c1y: number, c2x: number, c2y: number, x2: number, y2: number,
  color = dm902c.ink, w = 2.4,
): string => {
  const dx = x2 - c2x, dy = y2 - c2y
  const len = Math.hypot(dx, dy) || 1
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>` +
    dm902Head(x2, y2, dx / len, dy / len, color, w)
}

/** a self-loop on a state circle, bulging in the direction dirDeg (SVG degrees: -90 = above) */
const dm902Loop = (
  cx: number, cy: number, r: number, lift: number,
  color = dm902c.ink, w = 2.2, dirDeg = -90,
): string => {
  const b = dirDeg * Math.PI / 180
  const t = 34 * Math.PI / 180
  const a1 = b + t, a2 = b - t
  const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1)
  const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2)
  const ox = cx + (r + lift) * Math.cos(b), oy = cy + (r + lift) * Math.sin(b)
  const c1x = x1 + (ox - x1) * 0.55 + (cx - x1) * 0.2
  const c1y = y1 + (oy - y1) * 0.55 + (cy - y1) * 0.2
  const c2x = x2 + (ox - x2) * 0.55 + (cx - x2) * 0.2
  const c2y = y2 + (oy - y2) * 0.55 + (cy - y2) * 0.2
  const dx = x2 - c2x, dy = y2 - c2y
  const len = Math.hypot(dx, dy) || 1
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>` +
    dm902Head(x2, y2, dx / len, dy / len, color, w)
}

/** a state circle with its letter and a small sublabel inside */
const dm902State = (
  cx: number, cy: number, r: number, letter: string, sub: string,
  subColor = dm902c.mid, letterColor = dm902c.ink, letterSize = 20,
): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${dm902c.paper}" fill-opacity="0.95" stroke="${dm902c.ink}" stroke-width="2.6"/>` +
  dm902Txt(cx, cy + (sub ? 2 : 7), letter, letterSize, letterColor, 'middle', '700') +
  (sub ? dm902Txt(cx, cy + 18, sub, 8.5, subColor, 'middle', '600') : '')

/** svg wrapper: role="img" + aria-label + <title> + <desc> */
const dm902Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* THE ENGINE'S REGISTERS, computed in code — every figure and every  */
/* traced number in the prose is this machine's actual behaviour,     */
/* not a hand-drawn claim (pins_dm9.py, dm902 section, all green)      */
/* ------------------------------------------------------------------ */

/** the pinned Mealy register: A = even 0s, B = odd 0s; the single 1-output is (A, 0) — into odd */
const dm902Mealy: Record<string, Record<string, [string, number]>> = {
  A: { '0': ['B', 1], '1': ['A', 0] },
  B: { '0': ['A', 0], '1': ['B', 0] },
}

/** walk the pinned Mealy register: the states visited and the outputs printed */
const dm902MealyWalk = (word: string): { states: string[]; outs: string[]; end: string; tape: string } => {
  let cur = 'A'
  const states = [cur]
  const outs: string[] = []
  for (const ch of word) {
    const entry = dm902Mealy[cur][ch]
    cur = entry[0]
    outs.push(String(entry[1]))
    states.push(cur)
  }
  return { states, outs, end: cur, tape: outs.join('') }
}
/* engine pins, restated: dm902MealyWalk('0') = B / '1'; ('1010') = A / '0100'; ('1001000') = B / '0100101' */

/** the Moore twin: same two states and transitions, output on entry — h(A) = 0, h(B) = 1 */
const dm902Moore: Record<string, Record<string, string>> = {
  A: { '0': 'B', '1': 'A' },
  B: { '0': 'A', '1': 'B' },
}
const dm902MooreOut: Record<string, number> = { A: 0, B: 1 }

/** walk the Moore twin: the states entered and the prints — engine pin: '1010' gives A / '00110' */
const dm902MooreWalk = (word: string): { states: string[]; prints: string[]; end: string; tape: string } => {
  let cur = 'A'
  const states = [cur]
  const prints = [String(dm902MooreOut.A)]
  for (const ch of word) {
    cur = dm902Moore[cur][ch]
    prints.push(String(dm902MooreOut[cur]))
    states.push(cur)
  }
  return { states, prints, end: cur, tape: prints.join('') }
}

/** the unit-delay register: two states = the last bit; print the memory, then remember the new bit */
const dm902UnitWalk = (word: string): { outs: string[]; end: string; tape: string } => {
  let last = '0'
  const outs: string[] = []
  for (const ch of word) {
    outs.push(last)
    last = ch
  }
  return { outs, end: last, tape: outs.join('') }
}
/* engine pin: dm902UnitWalk('1011') = tape '0101' — each bit one step late, leading 0 */

/** the third-1 machine (exercise register): counts 1s mod 3, prints 1 on every third 1; 0s are ignored */
const dm902Third: Record<string, Record<string, [string, number]>> = {
  P0: { '0': ['P0', 0], '1': ['P1', 0] },
  P1: { '0': ['P1', 0], '1': ['P2', 0] },
  P2: { '0': ['P2', 0], '1': ['P0', 1] },
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the pinned Mealy register's state diagram: two     */
/* circles, four arrows, every arrow labelled in / out                 */
/* ------------------------------------------------------------------ */
const dm902F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm902Txt(380, 20, 'THE PINNED MEALY REGISTER — TWO CIRCLES, FOUR ARROWS, EVERY ARROW LABELLED IN / OUT', 12, dm902c.ink, 'middle', '700'))
  const ax = 228, bx = 532, cy = 196, r = 46
  // the start arrow into A
  parts.push(dm902Arrow(96, cy, ax - r - 6, cy, dm902c.ink, 2.2))
  parts.push(dm902Txt(92, cy - 13, 'start (A)', 9.5, dm902c.tealInk, 'middle', '700'))
  // the two states
  parts.push(dm902State(ax, cy, r, 'A', 'even 0s'))
  parts.push(dm902State(bx, cy, r, 'B', 'odd 0s'))
  // the 1-self-loops (input 1, output 0)
  parts.push(dm902Loop(ax, cy, r, 58, dm902c.teal, 2.2, -90))
  parts.push(dm902Halo(ax, cy - r - 64, '1 / 0', 11, dm902c.tealInk))
  parts.push(dm902Loop(bx, cy, r, 58, dm902c.teal, 2.2, -90))
  parts.push(dm902Halo(bx, cy - r - 64, '1 / 0', 11, dm902c.tealInk))
  // A to B — input 0, output 1: the register's only 1-output, drawn orange
  const a1 = -0.66
  const lx = ax + r * Math.cos(a1), ly = cy + r * Math.sin(a1)
  const a2 = Math.PI + 0.66
  const ex = bx + r * Math.cos(a2), ey = cy + r * Math.sin(a2)
  parts.push(dm902Arc(lx, ly, lx + 48, ly - 48, ex - 48, ey - 48, ex, ey, dm902c.orange, 2.6))
  parts.push(dm902Halo((ax + bx) / 2, cy - 64, '0 / 1', 13, dm902c.orange))
  // B to A — input 0, output 0 (the return)
  const b1 = Math.PI - 0.66
  const lx2 = bx + r * Math.cos(b1), ly2 = cy + r * Math.sin(b1)
  const b2 = 0.66
  const ex2 = ax + r * Math.cos(b2), ey2 = cy + r * Math.sin(b2)
  parts.push(dm902Arc(lx2, ly2, lx2 + 48, ly2 + 48, ex2 - 48, ey2 + 48, ex2, ey2, dm902c.teal, 2.2))
  parts.push(dm902Halo((ax + bx) / 2, cy + 76, '0 / 0', 12, dm902c.tealInk))
  // the census strip
  parts.push(dm902Rect(26, 288, 708, 64, 8, dm902c.panel2, 0.9, dm902c.amber, 1.8))
  parts.push(dm902Txt(380, 309, 'the state-diagram census: two circles, four arrows — one arrow per state per input symbol — and every arrow labelled with its pair in / out', 9.5, dm902c.ink, 'middle', '700'))
  parts.push(dm902Txt(380, 327, 'A = an even number of 0s seen, B = an odd number; the orange arrow is the table\u2019s only 1-output — the transition INTO odd, read from the even state', 9.5, dm902c.tealInk, 'middle'))
  parts.push(dm902Txt(380, 344, 'engine-verified runs: 0 gives B / 1; 1010 gives A / 0100; 1001000 gives B / 0100101', 9.5, dm902c.mid, 'middle', '700'))
  return dm902Svg(760, 362, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the run 1010 drawn as a walk with the output tape  */
/* ------------------------------------------------------------------ */
const dm902F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  const word = '1010'
  const w = dm902MealyWalk(word) // states A, A, B, B, A; outs 0, 1, 0, 0; tape 0100
  parts.push(dm902Txt(380, 18, 'THE RUN 1010 — FOUR TRANSITIONS, FOUR OUTPUT SYMBOLS, THE TAPE 0100', 12, dm902c.ink, 'middle', '700'))
  const xs = [92, 242, 392, 542, 692], ny = 158, r = 23
  // the input tape above the arrows
  w.outs.forEach((_, i) => {
    const mx = (xs[i] + xs[i + 1]) / 2
    parts.push(dm902Rect(mx - 15, 46, 30, 30, 6, dm902c.white, 1, dm902c.tealInk, 1.5))
    parts.push(dm902Txt(mx, 66, word[i], 12, dm902c.tealInk, 'middle', '700'))
  })
  parts.push(dm902Txt(44, 66, 'input', 9.5, dm902c.tealInk, 'end', '700'))
  // the walk itself
  w.states.forEach((s, i) => {
    parts.push(dm902State(xs[i], ny, r, s, ''))
    if (i < w.outs.length) {
      const hot = w.outs[i] === '1'
      parts.push(dm902Arrow(xs[i] + r + 3, ny, xs[i + 1] - r - 5, ny, hot ? dm902c.orange : dm902c.ink, hot ? 2.6 : 2))
      parts.push(dm902Halo((xs[i] + xs[i + 1]) / 2, ny - 13, word[i] + ' / ' + w.outs[i], 11, hot ? dm902c.orange : dm902c.ink))
    }
  })
  parts.push(dm902Txt(44, ny + 5, 'walk', 9.5, dm902c.tealInk, 'end', '700'))
  // the output tape below the arrows
  w.outs.forEach((o, i) => {
    const mx = (xs[i] + xs[i + 1]) / 2
    const hot = o === '1'
    parts.push(dm902Rect(mx - 15, 212, 30, 30, 6, hot ? dm902c.panel2 : dm902c.white, hot ? 0.95 : 1, hot ? dm902c.amber : dm902c.tealInk, hot ? 2 : 1.5))
    parts.push(dm902Txt(mx, 232, o, 12, hot ? dm902c.orange : dm902c.tealInk, 'middle', '700'))
  })
  parts.push(dm902Txt(44, 232, 'output', 9.5, dm902c.tealInk, 'end', '700'))
  // the census strip — the four transitions written out
  parts.push(dm902Rect(26, 262, 708, 92, 8, dm902c.panel, 0.55, dm902c.sep, 1.6))
  parts.push(dm902Txt(380, 284, 'the four transitions, written out:  1: A → A, out 0  ·  0: A → B, out 1  ·  1: B → B, out 0  ·  0: B → A, out 0', 10.5, dm902c.ink, 'middle', '700'))
  parts.push(dm902Txt(380, 306, 'output tape 0100, final state A — the input\u2019s two 0s leave the count even; the single 1 lands on the first 0, the only one read from the even state', 9.5, dm902c.tealInk, 'middle'))
  parts.push(dm902Txt(380, 326, 'census: four input symbols, four output symbols — |output| = |input| — the Mealy machine answers symbol for symbol, never early, never late', 9.5, dm902c.mid, 'middle'))
  return dm902Svg(760, 368, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the run 1001000 as the seven-transition table       */
/* ------------------------------------------------------------------ */
const dm902F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  const word = '1001000'
  const w = dm902MealyWalk(word) // tape 0100101, ends B
  parts.push(dm902Txt(380, 18, 'THE RUN 1001000 — SEVEN TRANSITIONS, THE OUTPUT TAPE 0100101, ENDS ODD (B)', 12, dm902c.ink, 'middle', '700'))
  const headY = 58
  const heads = ['step', 'input', 'from', 'to', 'output', 'the tape so far']
  const cx = [70, 150, 240, 330, 420, 560]
  parts.push(dm902Rect(36, headY - 16, 688, 26, 5, dm902c.tealInk, 0.12, dm902c.tealInk, 1.2))
  heads.forEach((h, j) => parts.push(dm902Txt(cx[j], headY, h, 9.5, dm902c.tealInk, 'middle', '700')))
  let run = ''
  word.split('').forEach((ch, i) => {
    run += w.outs[i]
    const y = headY + 26 + i * 34
    const hot = w.outs[i] === '1'
    if (hot) parts.push(dm902Rect(38, y - 14, 684, 29, 5, dm902c.panel2, 0.95, dm902c.amber, 1.8))
    else parts.push(dm902Rect(38, y - 14, 684, 29, 5, i % 2 === 0 ? dm902c.white : dm902c.panel, 0.9, dm902c.sep, 1))
    const cells = [String(i + 1), ch, w.states[i], w.states[i + 1], w.outs[i], run]
    cells.forEach((c, j) => parts.push(dm902Txt(cx[j], y + 5, c, 10.5, j === 4 && hot ? dm902c.orange : dm902c.ink, 'middle', '700')))
  })
  const bottom = headY + 26 + word.length * 34
  parts.push(dm902Rect(26, bottom + 8, 708, 66, 8, dm902c.panel2, 0.9, dm902c.amber, 1.8))
  parts.push(dm902Txt(380, bottom + 30, 'the tape reads 0100101 and the machine stops in B — five 0s, odd — the parity invariant held at every one of the seven steps', 9.5, dm902c.ink, 'middle', '700'))
  parts.push(dm902Txt(380, bottom + 48, 'the 1s land on the highlighted steps 2, 5 and 7 — the 1st, 3rd and 5th zeros: every 0 read from the even state prints 1, every other symbol prints 0', 9.5, dm902c.tealInk, 'middle'))
  return dm902Svg(760, bottom + 84, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the Moore twin's diagram: the output lives inside  */
/* the circles; the arrows carry inputs only                           */
/* ------------------------------------------------------------------ */
const dm902F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm902Txt(380, 20, 'THE MOORE TWIN — THE OUTPUT HAS MOVED INTO THE CIRCLES', 12, dm902c.ink, 'middle', '700'))
  const ax = 228, bx = 532, cy = 196, r = 46
  parts.push(dm902Arrow(96, cy, ax - r - 6, cy, dm902c.ink, 2.2))
  parts.push(dm902Txt(92, cy - 13, 'start (A)', 9.5, dm902c.tealInk, 'middle', '700'))
  parts.push(dm902State(ax, cy, r, 'A', 'out 0', dm902c.tealInk))
  parts.push(dm902State(bx, cy, r, 'B', 'out 1', dm902c.orange))
  parts.push(dm902Loop(ax, cy, r, 58, dm902c.teal, 2.2, -90))
  parts.push(dm902Halo(ax, cy - r - 64, '1', 11.5, dm902c.tealInk))
  parts.push(dm902Loop(bx, cy, r, 58, dm902c.teal, 2.2, -90))
  parts.push(dm902Halo(bx, cy - r - 64, '1', 11.5, dm902c.tealInk))
  const a1 = -0.66, a2 = Math.PI + 0.66
  const lx = ax + r * Math.cos(a1), ly = cy + r * Math.sin(a1)
  const ex = bx + r * Math.cos(a2), ey = cy + r * Math.sin(a2)
  parts.push(dm902Arc(lx, ly, lx + 48, ly - 48, ex - 48, ey - 48, ex, ey, dm902c.orange, 2.6))
  parts.push(dm902Halo((ax + bx) / 2, cy - 66, '0', 13, dm902c.orange))
  parts.push(dm902Txt((ax + bx) / 2, cy - 44, 'entering B prints 1', 8.5, dm902c.orange, 'middle', '700'))
  const b1 = Math.PI - 0.66, b2 = 0.66
  const lx2 = bx + r * Math.cos(b1), ly2 = cy + r * Math.sin(b1)
  const ex2 = ax + r * Math.cos(b2), ey2 = cy + r * Math.sin(b2)
  parts.push(dm902Arc(lx2, ly2, lx2 + 48, ly2 + 48, ex2 - 48, ey2 + 48, ex2, ey2, dm902c.teal, 2.2))
  parts.push(dm902Halo((ax + bx) / 2, cy + 78, '0', 12, dm902c.tealInk))
  parts.push(dm902Txt((ax + bx) / 2, cy + 100, 'entering A prints 0', 8.5, dm902c.tealInk, 'middle', '700'))
  parts.push(dm902Rect(26, 306, 708, 64, 8, dm902c.panel2, 0.9, dm902c.amber, 1.8))
  parts.push(dm902Txt(380, 327, 'the Moore census: print on ENTRY — the start state prints before anything is read, then each state entered: |output| = |input| + 1', 9.5, dm902c.ink, 'middle', '700'))
  parts.push(dm902Txt(380, 345, 'the arrows carry inputs only — the output map h(A) = 0, h(B) = 1 lives inside the circles; same two states, same transitions as the Mealy register', 9.5, dm902c.tealInk, 'middle'))
  parts.push(dm902Txt(380, 362, 'the twin\u2019s run on 1010: the initial 0, then 0, 1, 1, 0 — tape 00110, five symbols for four inputs', 9.5, dm902c.mid, 'middle', '700'))
  return dm902Svg(760, 380, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the Moore twin's run on 1010: five prints for      */
/* four inputs, the tape 00110                                          */
/* ------------------------------------------------------------------ */
const dm902F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  const word = '1010'
  const w = dm902MooreWalk(word) // prints 0, 0, 1, 1, 0 — tape 00110; states A, A, B, B, A
  parts.push(dm902Txt(380, 18, 'THE TWIN\u2019S RUN ON 1010 — FIVE PRINTS FOR FOUR INPUTS: THE TAPE 00110', 12, dm902c.ink, 'middle', '700'))
  const xs = [92, 242, 392, 542, 692], ny = 158, r = 23
  word.split('').forEach((ch, i) => {
    const mx = (xs[i] + xs[i + 1]) / 2
    parts.push(dm902Rect(mx - 15, 46, 30, 30, 6, dm902c.white, 1, dm902c.tealInk, 1.5))
    parts.push(dm902Txt(mx, 66, ch, 12, dm902c.tealInk, 'middle', '700'))
  })
  parts.push(dm902Txt(44, 66, 'input', 9.5, dm902c.tealInk, 'end', '700'))
  w.states.forEach((s, i) => {
    parts.push(dm902State(xs[i], ny, r, s, ''))
    if (i < word.length) {
      parts.push(dm902Arrow(xs[i] + r + 3, ny, xs[i + 1] - r - 5, ny, dm902c.ink, 2))
      parts.push(dm902Halo((xs[i] + xs[i + 1]) / 2, ny - 13, word[i], 11.5, dm902c.ink))
    }
  })
  parts.push(dm902Txt(44, ny + 5, 'walk', 9.5, dm902c.tealInk, 'end', '700'))
  w.prints.forEach((p, i) => {
    const hot = p === '1'
    parts.push(dm902Line(xs[i], ny + r + 2, xs[i], 212, dm902c.faint, 1.4, '2,3'))
    parts.push(dm902Rect(xs[i] - 15, 214, 30, 30, 6, hot ? dm902c.panel2 : dm902c.white, hot ? 0.95 : 1, hot ? dm902c.amber : dm902c.tealInk, hot ? 2 : 1.5))
    parts.push(dm902Txt(xs[i], 234, p, 12, hot ? dm902c.orange : dm902c.tealInk, 'middle', '700'))
  })
  parts.push(dm902Txt(44, 234, 'output', 9.5, dm902c.tealInk, 'end', '700'))
  parts.push(dm902Txt(92, 262, 'the initial print — before any input', 8, dm902c.mid, 'middle', '700'))
  parts.push(dm902Rect(26, 276, 708, 84, 8, dm902c.panel, 0.55, dm902c.sep, 1.6))
  parts.push(dm902Txt(380, 298, 'the tape 00110, read as it prints: the initial state\u2019s 0, then 0 on re-entering A, 1 on entering B, 1 on staying in B, 0 on returning to A', 9.5, dm902c.ink, 'middle', '700'))
  parts.push(dm902Txt(380, 318, 'the twin announces the RUNNING PARITY — the parity of every prefix, the empty one included — where the Mealy register announces only the zeros that tip odd', 9.19, dm902c.tealInk, 'middle'))
  parts.push(dm902Txt(380, 338, 'census: four inputs, five prints — |output| = |input| + 1, the +1 the initial state\u2019s own', 9.5, dm902c.mid, 'middle', '700'))
  return dm902Svg(760, 374, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the unit-delay register: the machine, and the      */
/* tapes with each bit echoed one step late                            */
/* ------------------------------------------------------------------ */
const dm902F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  const word = '1011'
  const w = dm902UnitWalk(word) // outs 0, 1, 0, 1 — tape 0101
  parts.push(dm902Txt(380, 20, 'THE UNIT-DELAY REGISTER — TWO STATES, ONE BIT OF MEMORY, 1011 IN AND 0101 OUT', 12, dm902c.ink, 'middle', '700'))
  // left panel — the machine
  parts.push(dm902Rect(24, 44, 336, 238, 10, dm902c.panel, 0.4, dm902c.sep, 1.6))
  parts.push(dm902Txt(192, 66, 'THE MACHINE — THE LAST BIT AS STATE', 10, dm902c.tealInk, 'middle', '700'))
  const sx = 108, tx = 276, my = 172, rr = 36
  parts.push(dm902Arrow(46, my, sx - rr - 5, my, dm902c.ink, 2))
  parts.push(dm902Txt(44, my - 12, 'start', 9, dm902c.tealInk, 'middle', '700'))
  parts.push(dm902State(sx, my, rr, '0', 'last 0'))
  parts.push(dm902State(tx, my, rr, '1', 'last 1'))
  parts.push(dm902Loop(sx, my, rr, 46, dm902c.teal, 2.2, -90))
  parts.push(dm902Halo(sx, my - rr - 52, '0 / 0', 10.5, dm902c.tealInk))
  parts.push(dm902Loop(tx, my, rr, 46, dm902c.orange, 2.2, -90))
  parts.push(dm902Halo(tx, my - rr - 52, '1 / 1', 10.5, dm902c.orange))
  parts.push(dm902Arrow(sx + rr + 4, my - 9, tx - rr - 5, my - 9, dm902c.ink, 2))
  parts.push(dm902Halo((sx + tx) / 2, my - 21, '1 / 0', 10.5, dm902c.ink))
  parts.push(dm902Arrow(tx - rr - 4, my + 11, sx + rr + 5, my + 11, dm902c.orange, 2.2))
  parts.push(dm902Halo((sx + tx) / 2, my + 27, '0 / 1', 10.5, dm902c.orange))
  parts.push(dm902Txt(192, 266, 'print the remembered bit, then remember the new one', 8.5, dm902c.mid, 'middle'))
  // right panel — the tapes
  parts.push(dm902Rect(376, 44, 360, 238, 10, dm902c.panel, 0.4, dm902c.sep, 1.6))
  parts.push(dm902Txt(556, 66, 'THE TAPES — EACH BIT ONE STEP LATE', 10, dm902c.tealInk, 'middle', '700'))
  const inX = [414, 498, 582, 666]
  word.split('').forEach((b, i) => {
    parts.push(dm902Rect(inX[i] - 14, 88, 28, 28, 6, dm902c.white, 1, dm902c.tealInk, 1.5))
    parts.push(dm902Txt(inX[i], 107, b, 12, dm902c.tealInk, 'middle', '700'))
  })
  parts.push(dm902Txt(388, 107, 'in', 9.5, dm902c.tealInk, 'end', '700'))
  const outX = [456, 540, 624, 708]
  w.outs.forEach((o, i) => {
    parts.push(dm902Rect(outX[i] - 14, 176, 28, 28, 6, i === 0 ? dm902c.panel2 : dm902c.white, i === 0 ? 0.95 : 1, i === 0 ? dm902c.amber : dm902c.tealInk, i === 0 ? 2 : 1.5))
    parts.push(dm902Txt(outX[i], 195, o, 12, i === 0 ? dm902c.orange : dm902c.tealInk, 'middle', '700'))
  })
  parts.push(dm902Txt(388, 195, 'out', 9.5, dm902c.tealInk, 'end', '700'))
  for (let i = 0; i < 3; i++) {
    parts.push(dm902Arc(inX[i], 118, inX[i] + 6, 148, outX[i + 1] - 6, 148, outX[i + 1], 172, dm902c.faint, 1.6))
  }
  parts.push(dm902Dot(inX[0], 118, dm902c.faint, 3.5))
  parts.push(dm902Dot(inX[1], 118, dm902c.faint, 3.5))
  parts.push(dm902Dot(inX[2], 118, dm902c.faint, 3.5))
  parts.push(dm902Txt(452, 228, 'the leading 0 — the start state\u2019s memory', 8.5, dm902c.orange, 'middle', '700'))
  parts.push(dm902Txt(566, 250, 'each input bit echoed one step late; the last bit is still owed', 8.5, dm902c.mid, 'middle'))
  // the census strip
  parts.push(dm902Rect(24, 298, 712, 92, 8, dm902c.panel2, 0.9, dm902c.amber, 1.8))
  parts.push(dm902Txt(380, 320, 'the pinned run: 1011 in, 0101 out — the output at each step is the input bit one step earlier; the first output is 0, the convention for nothing-has-arrived-yet', 9.5, dm902c.ink, 'middle', '700'))
  parts.push(dm902Txt(380, 340, 'census: four inputs, four outputs — a Mealy machine, |output| = |input|; the leading 0 is the FIRST transition\u2019s output, not an extra print', 9.5, dm902c.tealInk, 'middle'))
  parts.push(dm902Txt(380, 360, 'two states = one bit of memory — exactly enough to remember the previous bit, and not one bit more', 9.5, dm902c.mid, 'middle'))
  return dm902Svg(760, 406, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the vending-machine register: coins in, change     */
/* out, credit levels as states (price 15 cents)                        */
/* ------------------------------------------------------------------ */
const dm902F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm902Txt(380, 18, 'THE VENDING-MACHINE REGISTER — COINS IN, CHANGE OUT, CREDIT AS STATE (PRICE 15 CENTS)', 11.5, dm902c.ink, 'middle', '700'))
  const c0x = 168, c0y = 268, c5x = 560, c5y = 128, cx0 = 560, cy0 = 408, r = 42
  parts.push(dm902Arrow(58, c0y, c0x - r - 6, c0y, dm902c.ink, 2.2))
  parts.push(dm902Txt(56, c0y - 13, 'start', 9.5, dm902c.tealInk, 'middle', '700'))
  parts.push(dm902State(c0x, c0y, r, 'C0', '0\u00a2 credit', dm902c.mid, dm902c.ink, 16))
  parts.push(dm902State(c5x, c5y, r, 'C5', '5\u00a2 credit', dm902c.mid, dm902c.ink, 16))
  parts.push(dm902State(cx0, cy0, r, 'C10', '10\u00a2 credit', dm902c.mid, dm902c.ink, 15))
  // the C0–C5 band
  const dx01 = c5x - c0x, dy01 = c5y - c0y
  const d01 = Math.hypot(dx01, dy01)
  const u01x = dx01 / d01, u01y = dy01 / d01
  const p01x = -u01y, p01y = u01x
  const s1x = c0x + r * u01x + 16 * p01x, s1y = c0y + r * u01y + 16 * p01y
  const e1x = c5x - r * u01x + 16 * p01x, e1y = c5y - r * u01y + 16 * p01y
  parts.push(dm902Arrow(s1x, s1y, e1x, e1y, dm902c.teal, 2.2))
  parts.push(dm902Halo((s1x + e1x) / 2 + 30 * p01x, (s1y + e1y) / 2 + 30 * p01y, 'N / 0', 11, dm902c.tealInk))
  const s2x = c5x - r * u01x - 16 * p01x, s2y = c5y - r * u01y - 16 * p01y
  const e2x = c0x + r * u01x - 16 * p01x, e2y = c0y + r * u01y - 16 * p01y
  parts.push(dm902Arrow(s2x, s2y, e2x, e2y, dm902c.orange, 2.4))
  parts.push(dm902Halo((s2x + e2x) / 2 - 30 * p01x, (s2y + e2y) / 2 - 30 * p01y, 'D / X', 11, dm902c.orange))
  // the C0–C10 band
  const dx02 = cx0 - c0x, dy02 = cy0 - c0y
  const d02 = Math.hypot(dx02, dy02)
  const u02x = dx02 / d02, u02y = dy02 / d02
  const p02x = -u02y, p02y = u02x
  const s3x = c0x + r * u02x - 26 * p02x, s3y = c0y + r * u02y - 26 * p02y
  const e3x = cx0 - r * u02x - 26 * p02x, e3y = cy0 - r * u02y - 26 * p02y
  parts.push(dm902Arrow(s3x, s3y, e3x, e3y, dm902c.teal, 2.2))
  parts.push(dm902Halo((s3x + e3x) / 2 - 13 * p02x, (s3y + e3y) / 2 - 13 * p02y, 'D / 0', 11, dm902c.tealInk))
  // the two C10 → C0 returns: N / X (dispense) and D / X5 (dispense + nickel change)
  const ux = -u02x, uy = -u02y // C10 → C0 direction
  const mk = (off: number, labOff: number, lab: string, color: string): void => {
    const a1x = cx0 + r * ux + off * p02x, a1y = cy0 + r * uy + off * p02y
    const a2x = c0x - r * ux + off * p02x, a2y = c0y - r * uy + off * p02y
    parts.push(dm902Arrow(a1x, a1y, a2x, a2y, color, 2.4))
    parts.push(dm902Halo((a1x + a2x) / 2 + labOff * p02x, (a1y + a2y) / 2 + labOff * p02y, lab, 11, color))
  }
  mk(10, 24, 'N / X', dm902c.orange)
  mk(30, 46, 'D / X5', dm902c.red)
  // C5 → C10, bowed into the middle
  const s5x = c5x + r * Math.cos(2.0), s5y = c5y + r * Math.sin(2.0)
  const e5x = cx0 + r * Math.cos(-2.0), e5y = cy0 + r * Math.sin(-2.0)
  parts.push(dm902Arc(s5x, s5y, s5x - 50, s5y + 56, e5x - 50, e5y - 56, e5x, e5y, dm902c.teal, 2.2))
  parts.push(dm902Halo(488, 272, 'N / 0', 11, dm902c.tealInk))
  // the legend strip
  parts.push(dm902Rect(24, 458, 712, 46, 8, dm902c.panel2, 0.9, dm902c.amber, 1.8))
  parts.push(dm902Txt(380, 477, 'inputs: N = a nickel (5 cents), D = a dime (10 cents) · outputs: 0 = silence, X = dispense the 15-cent drink, X5 = dispense and return a nickel in change (20 cents inserted)', 9, dm902c.ink, 'middle', '700'))
  parts.push(dm902Txt(380, 495, 'the census: three circles, six arrows, each labelled coin / action — the states are CREDIT LEVELS, and every coin is answered: a Mealy transducer, coins in, change out', 9, dm902c.tealInk, 'middle'))
  return dm902Svg(760, 514, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the Mealy-versus-Moore comparison panel            */
/* ------------------------------------------------------------------ */
const dm902F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm902Txt(380, 18, 'MEALY VERSUS MOORE — WHERE THE OUTPUT LIVES', 12.5, dm902c.ink, 'middle', '700'))
  parts.push(dm902Rect(24, 34, 352, 326, 10, dm902c.panel, 0.4, dm902c.sep, 1.6))
  parts.push(dm902Rect(384, 34, 352, 326, 10, dm902c.panel, 0.4, dm902c.sep, 1.6))
  parts.push(dm902Txt(200, 56, 'MEALY — OUTPUT ON TRANSITIONS', 10.5, dm902c.tealInk, 'middle', '700'))
  parts.push(dm902Txt(560, 56, 'MOORE — OUTPUT ON STATES', 10.5, dm902c.tealInk, 'middle', '700'))
  // the mini diagrams
  parts.push(dm902State(120, 112, 22, 's', ''))
  parts.push(dm902State(280, 112, 22, 't', ''))
  parts.push(dm902Arrow(146, 112, 254, 112, dm902c.orange, 2.2))
  parts.push(dm902Halo(200, 99, 'a / g(s, a)', 10, dm902c.orange))
  parts.push(dm902State(486, 112, 26, 's', ''))
  parts.push(dm902Txt(486, 134, 'out h(s)', 8.5, dm902c.orange, 'middle', '700'))
  parts.push(dm902Arrow(604, 112, 516, 112, dm902c.ink, 2))
  parts.push(dm902Halo(560, 99, 'a', 10, dm902c.ink))
  const row = (y: number, left: string, right: string, size = 9): void => {
    parts.push(dm902Txt(200, y, left, size, dm902c.ink, 'middle', '700'))
    parts.push(dm902Txt(560, y, right, size, dm902c.ink, 'middle', '700'))
  }
  row(168, 'prints once per input symbol,', 'prints on ENTRY — the initial state')
  row(182, 'never before the first, never after the last', 'prints before anything is read')
  parts.push(dm902Txt(200, 214, '|output| = |input|', 11, dm902c.tealInk, 'middle', '700'))
  parts.push(dm902Txt(560, 214, '|output| = |input| + 1', 11, dm902c.tealInk, 'middle', '700'))
  row(244, 'the register on 1010: tape 0100,', 'the twin on 1010: tape 00110 —')
  row(258, 'four symbols, ends in A', 'five symbols: the initial 0, then 0, 1, 1, 0')
  row(288, 'Moore into Mealy: the SAME states,', 'Mealy into Moore: states (s, o) — at most')
  row(302, 'g(s, a) = h(f(s, a)); the tape drops', '|S| × |O| of them; the tape gains')
  row(316, 'its leading symbol', 'one chosen leading symbol')
  parts.push(dm902Rect(24, 376, 712, 42, 8, dm902c.panel2, 0.9, dm902c.amber, 1.8))
  parts.push(dm902Txt(380, 394, 'either form simulates the other with a bounded state change — identity in one direction, a factor of the output alphabet in the other', 9.5, dm902c.ink, 'middle', '700'))
  parts.push(dm902Txt(380, 410, 'the two tapes differ by exactly one leading symbol — the same functions either way; the costume is engineering, not mathematics', 9.5, dm902c.tealInk, 'middle'))
  return dm902Svg(760, 430, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — a new input, 0110, traced on the pinned        */
/* register (the exercise walk with its output tape)                   */
/* ------------------------------------------------------------------ */
const dm902S1 = (): string => {
  const word = '0110'
  const w = dm902MealyWalk(word) // states A, B, B, B, A; outs 1, 0, 0, 0; tape 1000
  const parts: string[] = []
  parts.push(dm902Txt(380, 16, 'THE NEW INPUT 0110 ON THE PINNED REGISTER — TAPE 1000, ENDS EVEN (A)', 11.5, dm902c.ink, 'middle', '700'))
  const xs = [88, 232, 376, 520, 664], ny = 116, r = 20
  w.states.forEach((s, i) => {
    parts.push(dm902State(xs[i], ny, r, s, ''))
    if (i < w.outs.length) {
      const hot = w.outs[i] === '1'
      parts.push(dm902Arrow(xs[i] + r + 3, ny, xs[i + 1] - r - 5, ny, hot ? dm902c.orange : dm902c.ink, hot ? 2.6 : 2))
      parts.push(dm902Halo((xs[i] + xs[i + 1]) / 2, ny - 12, word[i] + ' / ' + w.outs[i], 10.5, hot ? dm902c.orange : dm902c.ink))
    }
  })
  w.outs.forEach((o, i) => {
    const mx = (xs[i] + xs[i + 1]) / 2
    const hot = o === '1'
    parts.push(dm902Rect(mx - 14, 158, 28, 28, 6, hot ? dm902c.panel2 : dm902c.white, hot ? 0.95 : 1, hot ? dm902c.amber : dm902c.tealInk, hot ? 2 : 1.4))
    parts.push(dm902Txt(mx, 177, o, 11.5, hot ? dm902c.orange : dm902c.tealInk, 'middle', '700'))
  })
  parts.push(dm902Rect(24, 204, 712, 74, 8, dm902c.panel, 0.55, dm902c.sep, 1.6))
  parts.push(dm902Txt(380, 226, 'the walk: 0: A → B, out 1 · 1: B → B, out 0 · 1: B → B, out 0 · 0: B → A, out 0 — the lone 1 lands on the first 0', 9.5, dm902c.ink, 'middle', '700'))
  parts.push(dm902Txt(380, 246, 'output tape 1000, final state A — two 0s, even — the parity invariant checked at every step', 9.5, dm902c.tealInk, 'middle'))
  parts.push(dm902Txt(380, 264, 'census: 4 inputs, 4 outputs — the Mealy register answers symbol for symbol', 9.5, dm902c.mid, 'middle', '700'))
  return dm902Svg(760, 290,
    'The new input 0110 traced on the pinned Mealy register',
    'A five-node walk diagram: states A, B, B, B, A joined by four arrows labelled 0 slash 1, 1 slash 0, 1 slash 0 and 0 slash 0, with the first arrow and its output highlighted orange; the output tape 1000 beneath, its leading 1 highlighted; a strip notes the final state A — two 0s, even — and the Mealy census of four outputs for four inputs.',
    parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the three-state third-1 machine, read and      */
/* traced on 110111                                                     */
/* ------------------------------------------------------------------ */
const dm902S2 = (): string => {
  const word = '110111'
  let cur = 'P0'
  const states = [cur]
  const outs: string[] = []
  for (const ch of word) {
    const entry = dm902Third[cur][ch]
    cur = entry[0]
    outs.push(String(entry[1]))
    states.push(cur)
  }
  const parts: string[] = []
  parts.push(dm902Txt(380, 16, 'THE THIRD-1 MACHINE — THREE STATES, OUTPUT 1 ON EVERY THIRD 1', 11.5, dm902c.ink, 'middle', '700'))
  const px = [140, 380, 620], py = 118, r = 26
  px.forEach((x, i) => {
    parts.push(dm902State(x, py, r, 'P' + i, i === 0 ? 'count ≡ 0' : (i === 1 ? 'count ≡ 1' : 'count ≡ 2')))
    parts.push(dm902Loop(x, py, r, 36, dm902c.teal, 2, -90))
    parts.push(dm902Halo(x, py - r - 42, '0 / 0', 9.5, dm902c.tealInk))
  })
  parts.push(dm902Arrow(px[0] + r + 4, py, px[1] - r - 5, py, dm902c.teal, 2.2))
  parts.push(dm902Halo((px[0] + px[1]) / 2, py - 12, '1 / 0', 10.5, dm902c.tealInk))
  parts.push(dm902Arrow(px[1] + r + 4, py, px[2] - r - 5, py, dm902c.teal, 2.2))
  parts.push(dm902Halo((px[1] + px[2]) / 2, py - 12, '1 / 0', 10.5, dm902c.tealInk))
  parts.push(dm902Arc(px[2], py + r + 2, px[2] - 60, py + 98, px[0] + 60, py + 98, px[0], py + r + 2, dm902c.orange, 2.6))
  parts.push(dm902Halo(380, 218, '1 / 1', 11.5, dm902c.orange))
  const line = word.split('').map((ch, i) => ch + ': ' + states[i] + ' → ' + states[i + 1] + ', out ' + outs[i]).join('  ·  ')
  parts.push(dm902Rect(24, 246, 712, 84, 8, dm902c.panel, 0.55, dm902c.sep, 1.6))
  parts.push(dm902Txt(380, 268, 'the run 110111: ' + line, 8.6, dm902c.ink, 'middle', '700'))
  parts.push(dm902Txt(380, 290, 'output tape ' + outs.join('') + ', final state ' + states[states.length - 1] + ' — the 0s are ignored (self-loops); the 1s are counted mod 3, and every third 1 prints', 9, dm902c.tealInk, 'middle'))
  parts.push(dm902Txt(380, 310, 'a three-state Mealy machine — three circles, six arrows in the diagram census, one arrow per state per input symbol', 9, dm902c.mid, 'middle'))
  return dm902Svg(760, 346,
    'The three-state third-1 machine and its run on 110111',
    'A diagram with three states P0, P1, P2 in a row, each with a silent 0 self-loop above; arrows labelled 1 slash 0 from P0 to P1 and P1 to P2; a long orange return arc from P2 to P0 labelled 1 slash 1. Beneath, the run 110111 is written out transition by transition: outputs 000100, final state P2 — the machine counts 1s modulo 3 and prints on every third 1.',
    parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the Moore-form conversion of the one-state     */
/* complementer: one Mealy state becomes three Moore states             */
/* ------------------------------------------------------------------ */
const dm902S3 = (): string => {
  const parts: string[] = []
  parts.push(dm902Txt(380, 16, 'THE COMPLEMENTER CONVERTED — ONE MEALY STATE, THREE MOORE STATES', 11.5, dm902c.ink, 'middle', '700'))
  // left — the Mealy complementer
  parts.push(dm902Rect(24, 32, 336, 296, 10, dm902c.panel, 0.4, dm902c.sep, 1.6))
  parts.push(dm902Txt(192, 54, 'MEALY — ONE STATE', 10, dm902c.tealInk, 'middle', '700'))
  parts.push(dm902State(192, 172, 40, 'S', 'the gate state'))
  parts.push(dm902Loop(192, 172, 40, 44, dm902c.orange, 2.2, 180))
  parts.push(dm902Halo(102, 176, '0 / 1', 10.5, dm902c.orange, 'end'))
  parts.push(dm902Loop(192, 172, 40, 44, dm902c.teal, 2.2, 0))
  parts.push(dm902Halo(284, 176, '1 / 0', 10.5, dm902c.tealInk, 'start'))
  parts.push(dm902Txt(192, 244, 'out = NOT in — the memoryless', 9, dm902c.ink, 'middle'))
  parts.push(dm902Txt(192, 258, 'bitwise complementer', 9, dm902c.ink, 'middle'))
  parts.push(dm902Txt(192, 292, 'on 101: tape 010 — three symbols', 9.5, dm902c.mid, 'middle', '700'))
  // right — the Moore form
  parts.push(dm902Rect(384, 32, 352, 296, 10, dm902c.panel, 0.4, dm902c.sep, 1.6))
  parts.push(dm902Txt(560, 54, 'MOORE — THREE STATES', 10, dm902c.tealInk, 'middle', '700'))
  parts.push(dm902State(456, 100, 26, 'C', 'out 0', dm902c.tealInk, dm902c.ink, 15))
  parts.push(dm902State(456, 240, 28, 'M0', 'out 1', dm902c.orange, dm902c.ink, 15))
  parts.push(dm902State(664, 170, 28, 'M1', 'out 0', dm902c.tealInk, dm902c.ink, 15))
  parts.push(dm902Arrow(456, 128, 456, 210, dm902c.ink, 2))
  parts.push(dm902Txt(444, 174, '0', 10, dm902c.ink, 'middle', '700'))
  parts.push(dm902Arrow(480, 108, 636, 162, dm902c.ink, 2))
  parts.push(dm902Halo(552, 122, '1', 10, dm902c.ink))
  parts.push(dm902Arrow(486, 226, 634, 182, dm902c.teal, 2))
  parts.push(dm902Halo(558, 196, '1', 10, dm902c.tealInk))
  parts.push(dm902Arrow(630, 192, 488, 248, dm902c.teal, 2))
  parts.push(dm902Halo(566, 232, '0', 10, dm902c.tealInk))
  parts.push(dm902Loop(456, 240, 28, 34, dm902c.teal, 2, 135))
  parts.push(dm902Txt(406, 286, '0', 9.5, dm902c.tealInk, 'middle', '700'))
  parts.push(dm902Loop(664, 170, 28, 34, dm902c.teal, 2, 0))
  parts.push(dm902Txt(722, 174, '1', 9.5, dm902c.tealInk, 'middle', '700'))
  parts.push(dm902Txt(560, 292, 'on 101: tape 0010 — the start\u2019s 0, then the same 010', 9, dm902c.mid, 'middle', '700'))
  // the strip
  parts.push(dm902Rect(24, 344, 712, 68, 8, dm902c.panel2, 0.9, dm902c.amber, 1.8))
  parts.push(dm902Txt(380, 366, 'the blow-up: 1 Mealy state becomes 3 Moore states — the pair (state, incoming output) construction, bounded by |S| × |O| plus the start convention', 9.5, dm902c.ink, 'middle', '700'))
  parts.push(dm902Txt(380, 386, 'the two tapes differ by exactly the one leading symbol — the census pair |output| = |input| and |output| = |input| + 1 witnessed on one input', 9.5, dm902c.tealInk, 'middle'))
  parts.push(dm902Txt(380, 404, 'the conversion\u2019s cost: the Moore machine must REMEMBER what it is about to print — memory is the price of moving the output\u2019s home', 9.5, dm902c.mid, 'middle'))
  return dm902Svg(760, 424,
    'The one-state Mealy complementer and its three-state Moore form',
    'Left panel: a single Mealy state S with two self-loops — 0 slash 1 on the left in orange, 1 slash 0 on the right — the memoryless bitwise complementer, printing 010 on the input 101. Right panel: the Moore form with three states — the start C printing 0, M0 printing 1 (entered after a 0), M1 printing 0 (entered after a 1) — with transitions C on 0 to M0, C on 1 to M1, M0 on 0 to itself, M0 on 1 to M1, M1 on 0 to M0, M1 on 1 to itself; it prints 0010 on 101. A strip states the state blow-up 1 to 3 and the one-leading-symbol tape difference.',
    parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 9.2 — finite-state machines with output */
/* ------------------------------------------------------------------ */
export const lessonDm902: Lesson = {
  id: 'dm-finite-state-machines-with-output',
  number: '9.2',
  title: 'Finite-State Machines with Output',
  concepts: [
    'the finite-state machine as a transducer',
    'Mealy machines — output on transitions',
    'Moore machines — output on states',
    'the state diagram',
    'the unit-delay register',
    'the vending-machine register',
  ],
  objectives: [
    'Define the finite-state machine with output as a five-part transducer — states, input alphabet, output alphabet, transition function, output function — and trace a string in becoming a string out, with the Mealy and Moore output-length censuses priced.',
    'Run the pinned two-state Mealy register — A even, B odd, output 1 exactly on the transition into odd — through the engine-verified runs 0, 1010 and 1001000, and read its state diagram: two circles, four labelled arrows.',
    'Distinguish the Moore machine — output on states, printed on entry — from the Mealy machine, run the Moore twin on 1010 to meet the census |output| = |input| + 1, and convert either form into the other.',
    'Build the unit-delay register — two states, one bit of memory, 1011 in and 0101 out — and argue why finitely many states can delay any fixed number of steps yet never remember an unbounded past.',
    'Read the vending-machine register — coins in, change out, credit levels as states — and census the model family: elevator controllers, traffic lights, protocol handlers, each a finite-state transducer with an output tape.',
    'State the honest boundary — output machines compute functions, not languages; recognition is lesson 9.3\u2019s business — and price the GATE CS trace-the-machine items with the pinned runs and the Mealy/Moore distinction.',
  ],
  prerequisites: ['dm-languages-and-grammars', 'dm-gates-and-combinational-circuits'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter gate                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The ninth chapter turns from strings to the machines that read them. Lesson 9.1 built the language side of the meeting: alphabets, grammars, derivations, the Chomsky hierarchy, with the grammar\u2013automaton bridge named at every storey and left deliberately uncrossed. This lesson crosses it and builds the book\u2019s first machine \u2014 not yet a recognizer, but a TRANSDUCER: a finite-state machine with output, a device that reads an input string one symbol at a time and answers with an output string, symbol for symbol, never pausing and never guessing. The idea deserves its own gate, because a machine that only answers \u2014 a vending machine, a lift controller, a serial-line register \u2014 is the oldest machine species in engineering practice, older than the stored-program computer and still counting coins and dispensing change in every corridor of the world. The chapter\u2019s positioning contract stands behind the seat, stated once and honoured throughout: Theory of Computation owns the Turing ground and the proofs about unbounded machines, named forward and never re-taught; Mathematical Logic owns computability; Digital Logic Design owns the hardware depth \u2014 the flip-flop, the timing diagram, the sequential circuit \u2014 named here as the mirror and built there; and this chapter owns the discrete meeting: the finite-state machines themselves, in both costumes, with the output machines of this lesson first and the recognizers of 9.3 after. Every number in the prose was pinned by the engine before a word of it was written: the two-state register and its three runs \u2014 the input 0 giving state B and the output 1; the input 1010 giving state A and the output tape 0100; the input 1001000 giving state B and the tape 0100101; the Moore twin answering 00110 where the Mealy register answers 0100; the unit-delay register turning 1011 into 0101; and the two censuses \u2014 $|\\text{output}| = |\\text{input}|$ for Mealy, $|\\text{output}| = |\\text{input}| + 1$ for Moore \u2014 that price every machine in the lesson.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every run in them was executed by the engine before the prose existed. First, the machine as a transducer: the five-part definition \u2014 states, input alphabet, output alphabet, transition function, output function \u2014 the census of how a string in becomes a string out, and the hardware mirror: chapter 8\u2019s gates were memoryless, and the one new ingredient a finite-state machine adds is memory \u2014 one bit of it in the pinned register, with the flip-flop of Digital Logic Design standing behind the circle. Second, the Mealy machine: output on transitions; the pinned register introduced, tabled and drawn; its three runs traced transition by transition; and the state-diagram census \u2014 two circles, four arrows, every arrow labelled with its in/out pair. Third, the Moore machine: output on states, printed on entry; the same register in Moore costume with the twin\u2019s 00110 set against the Mealy\u2019s 0100; and the conversion theorem \u2014 either form simulates the other with a bounded state change. Fourth, the unit-delay register: the one-bit-memory application that turns 1011 into 0101, and the honest wall \u2014 finitely many states can delay any fixed number of steps and can never remember an unbounded past. Fifth, the vending machine and the model census: coins in, change out, credit levels as states \u2014 and the honest door: output machines compute functions, not languages; recognition is 9.3\u2019s business. Sixth, the exam shape and the chapter arc.',
    },
    /* -------------------------------------------------------------- */
    /* 1. THE MACHINE AS A TRANSDUCER                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Machine as a Transducer' },
    {
      kind: 'para',
      text: 'Begin with what chapter 8 already built, because the new machine is exactly one ingredient away from it. Lesson 8.2\u2019s combinational circuits \u2014 the gates AND, OR and NOT, the half adder, the multiplexer \u2014 are MEMORYLESS: at every instant the outputs are a function of the present inputs alone, and the circuit holds nothing. Feed a combinational circuit the same inputs twice and it answers the same way twice; it has no past, only a present. Lesson 9.1 built the other half of the stage: strings, alphabets, grammars \u2014 the objects a machine reads, and the hierarchy that classifies the languages they generate. A finite-state machine with output joins the two. It is a gate network PLUS memory: a finite collection of states, one of them the start, and a rule that reads the input string one symbol at a time, moving between states and printing output symbols as it goes. The memory is the whole difference. Because the machine remembers a summary of what it has read, its answer can depend on the past, not only on the present \u2014 a gate cannot count anything, and the two-state register of this lesson counts. And the memory is FINITE \u2014 a fixed, finite set of states, chosen when the machine is built and never grown \u2014 which is exactly what makes the model honest, tabulated, and, as lesson 9.3 will prove, limited in a way the Turing machine is not.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Finite-state machine with output (a transducer)',
      text: 'A FINITE-STATE MACHINE WITH OUTPUT is a five-part object $M = (S, I, O, f, g, s_0)$: a finite set $S$ of STATES, one of which is the START STATE $s_0$; an INPUT ALPHABET $I$, the finite symbol set the machine reads; an OUTPUT ALPHABET $O$, the finite symbol set the machine prints; a TRANSITION FUNCTION $f : S \\times I \\to S$, naming the next state for every state\u2013symbol pair; and an OUTPUT FUNCTION $g$, whose placement is the whole subject of the next two sections \u2014 on the transitions (Mealy) or on the states (Moore). Thus the machine is a TRANSDUCER: it eats a string over $I$ and produces a string over $O$ \u2014 string in, string out \u2014 and the two functions together fix the output string and the final state for every input string completely. The machine has no accepting states and no verdict: it answers, which is a different job from deciding, and lesson 9.3 owns the difference.',
    },
    {
      kind: 'para',
      text: 'State the census before either machine appears, because it prices everything downstream. The question is exact: on an input string of length $m$, how many output symbols does the machine print? The answer depends on where the output function lives, and there are exactly two homes. If $g$ lives on the TRANSITIONS \u2014 $g : S \\times I \\to O$, one output symbol printed per input symbol read \u2014 the machine is a MEALY machine, and the census is $|\\text{output}| = |\\text{input}|$: an input of length $m$ yields an output of length $m$, the machine answering every symbol it reads, never pausing and never printing unsolicited. If $g$ lives on the STATES \u2014 $g : S \\to O$, one output symbol per state, printed on ENTRY \u2014 the machine is a MOORE machine, and the census is $|\\text{output}| = |\\text{input}| + 1$: the machine prints the initial state\u2019s output BEFORE reading anything, then one output per symbol read, so the tape runs one symbol longer than the input. Both censuses are engine-pinned, both are honoured by every figure in this lesson, and the pair is the first thing an examiner asks about any machine with output \u2014 asked about an input of length 7, a Mealy machine prints 7 symbols and a Moore machine prints 8, and the difference is always and only the initial state\u2019s own print.',
    },
    {
      kind: 'algorithm',
      title: 'Trace a finite-state machine with output (either form)',
      lines: [
        { code: 'state := the start state;  tape := empty', note: 'the run begins before the first symbol is read' },
        { code: 'for each input symbol a, left to right:', note: 'one pass \u2014 the machine never re-reads, never backs up' },
        { code: '    next := f(state, a)', note: 'the transition function names the destination' },
        { code: '    append g(state, a) to tape   (Mealy)', note: 'the Mealy form prints on the transition \u2014 what the pair (state, a) says' },
        { code: '    append g(next) to tape      (Moore)', note: 'the Moore form prints on entry \u2014 what the state being entered says' },
        { code: '    state := next', note: 'the memory updates; the past symbol is gone forever' },
        { code: 'return tape and the final state', note: 'a transducer answers with BOTH \u2014 the output string and where it stands' },
      ],
      note: 'On an input of length m the loop runs m times: m table lookups, and m prints for a Mealy machine \u2014 the census |output| = |input| executed as code. A Moore machine performs the same loop plus one print before it, the initial state\u2019s own: m + 1 prints, the census |output| = |input| + 1. The two branches of line 4 are the entire difference between the two costumes; everything else is shared.',
    },
    {
      kind: 'para',
      text: 'The hardware mirror deserves its own paragraph, because it is the bridge back to chapter 8 and the door into Digital Logic Design. In that shelf\u2019s register, the FLIP-FLOP is the element that holds one bit across a clock tick; a machine built with $k$ flip-flops has at most $2^k$ reachable states \u2014 the stored bits ARE the state \u2014 and every finite-state machine of this chapter can be built exactly that way: a combinational gate network (lesson 8.2\u2019s silicon) computing the next-state logic and the output logic from the inputs and the stored bits, feeding the flip-flops and reading them back each tick. That object is the SEQUENTIAL CIRCUIT, and the correspondence is exact, piece by piece: the state set $S$ is the set of bit patterns the flip-flops can hold; the transition function $f$ is the network\u2019s next-value logic; the output function $g$ is its output logic \u2014 on the transitions for a Mealy-built circuit, registered on the state for a Moore-built one. The pinned register of this lesson has two states, which is one flip-flop, one bit of memory: the smallest honest machine that can count anything at all. Digital Logic Design owns the timing, the clocks, the hazards and the silicon; this chapter owns the mathematics of the machine itself. The mirror is named here; the depth is theirs.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One bit of memory \u2014 the whole difference',
      text: 'A GATE NETWORK ALONE CANNOT COUNT. Chapter 8\u2019s circuits answer from the present inputs only: however many 0s have arrived, an AND gate\u2019s output at this instant depends on this instant\u2019s inputs alone. Add ONE BIT of memory \u2014 one flip-flop, two states \u2014 and the machine can tell odd from even, first from third, arrived from not-yet-arrived: the pinned register of this lesson is exactly one bit, and it is already a counter. THE STATE IS A SUMMARY OF THE PAST, written in the smallest alphabet that can express it: not the whole past \u2014 just the part the future needs. The parity of the 0s seen so far is one bit; the credit level of a vending machine is a few bits; the current floor of a lift is a few more. The finiteness is the honesty: a finite memory holds only finitely many summaries, and lesson 9.3\u2019s wall \u2014 some languages need unboundedly many \u2014 is already visible in this one design fact, previewed in section four.',
    },
    /* -------------------------------------------------------------- */
    /* 2. THE MEALY MACHINE                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Mealy Machine' },
    {
      kind: 'para',
      text: 'The first home for the output function is the transition itself: $g : S \\times I \\to O$. Reading the symbol $a$ in state $s$, the machine moves to $f(s, a)$ AND prints $g(s, a)$ \u2014 the move and the answer happen together, one output per input symbol, never a print before the first input and never one after the last. This is the MEALY machine, named for George Mealy and drawn in Figure F1 below. It is the form engineering reaches for by default, for a reason the vending machine of section five will make concrete: the answer can depend on the coin being inserted right now, not only on the credit already banked \u2014 input and state cooperate in the print. The cost of that cooperation is bookkeeping only: because $g$ reads the pair $(s, a)$, a Mealy diagram must label every arrow with TWO things \u2014 the input that triggers it and the output it prints \u2014 and the census is exact: $|\\text{output}| = |\\text{input}|$, symbol for symbol, the machine answering everything it is asked and volunteering nothing.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Mealy machine (output on transitions)',
      text: 'A MEALY MACHINE is a finite-state machine with output $M = (S, I, O, f, g, s_0)$ whose output function sits on the transitions: $g : S \\times I \\to O$. On reading $a$ in state $s$ the machine prints $g(s, a)$ and moves to $f(s, a)$. Thus an input string $a_1 a_2 \\cdots a_m$ produces EXACTLY $m$ output symbols \u2014 $|\\text{output}| = |\\text{input}|$, the Mealy census \u2014 one print per input symbol, the machine never pausing, never printing early and never printing after the tape runs out. The output can depend on both where the machine stands and what it is reading \u2014 the defining strength of the form, and the reason its state-diagram arrows carry the pair in / out.',
    },
    {
      kind: 'para',
      text: 'Here is the register the engine pinned for this lesson, and every number about it in this book is the engine\u2019s output, not a hand-drawn claim. Two states: $A$ \u2014 an even number of 0s has been seen so far \u2014 and $B$ \u2014 an odd number. Input alphabet $\\{0, 1\\}$; output alphabet $\\{0, 1\\}$; start state $A$, because the empty string has seen zero 0s and zero is even. The four entries of the table: on input 0 from $A$, go to $B$ and print 1; on input 1 from $A$, stay in $A$ and print 0; on input 0 from $B$, return to $A$ and print 0; on input 1 from $B$, stay in $B$ and print 0. Read the output column before any run is traced: the single 1 in the machine\u2019s entire table is the transition INTO the odd state \u2014 a 0 arriving while the count so far is even, tipping it odd. Everything else \u2014 both 1-entries, and the 0 that returns odd to even \u2014 prints 0. The machine is a parity counter for the symbol 0 that announces, on its output tape, exactly the zeros that tip the count odd. Table 1 lays the four entries out; the state diagram of Figure F1 wears the same machine as a picture.',
    },
    {
      kind: 'table',
      caption: 'The pinned Mealy register as a table \u2014 two states, two input symbols, four entries: the complete definition, engine-verified. The output column carries a single 1: the transition into the odd state. In the engine\u2019s own form, (A, 0) maps to the pair (B, 1); (A, 1) to (A, 0); (B, 0) to (A, 0); (B, 1) to (B, 0).',
      head: ['state (meaning)', 'input', 'next state', 'output'],
      rows: [
        ['$A$ \u2014 even number of 0s seen (start)', '$0$', '$B$', '$1$ \u2014 the transition into odd'],
        ['$A$ \u2014 even number of 0s seen', '$1$', '$A$', '$0$'],
        ['$B$ \u2014 odd number of 0s seen', '$0$', '$A$', '$0$'],
        ['$B$ \u2014 odd number of 0s seen', '$1$', '$B$', '$0$'],
      ],
    },
    {
      kind: 'para',
      text: 'Draw the machine, and count what you have drawn \u2014 the census is the discipline. Every state is a circle: two circles. Every state\u2013symbol pair is an arrow \u2014 two states, two input symbols, four arrows \u2014 and a pair whose two ends coincide is a self-loop, an arrow that leaves a state and returns to it. Every arrow is labelled with its pair IN / OUT: the input that triggers it and the output it prints, written together, slash between. That is the STATE-DIAGRAM CENSUS, engine-pinned for this register: two circles, four arrows, each arrow labelled in / out. The diagram is not a decoration of the table \u2014 it IS the machine, complete, and an engineer can trace it with a finger: put the finger on the start circle, walk the arrows as the input symbols arrive, and read off the printed output at every step. Figure F1 draws the pinned register; read the orange arrow first, because it is the machine\u2019s only 1-output \u2014 the arrow from the even circle to the odd circle, labelled 0 / 1: the transition into odd.',
    },
    {
      kind: 'figure',
      caption: 'The pinned Mealy register\u2019s state diagram \u2014 the state-diagram census on display: two circles, four arrows, every arrow labelled with its pair in / out. State $A$ (even number of 0s seen, the start) and state $B$ (odd); the two self-loops carry 1 / 0; the return from $B$ to $A$ carries 0 / 0; and the orange arc from $A$ to $B$ carries 0 / 1 \u2014 the machine\u2019s single 1-output, the transition INTO odd. Beneath: the engine\u2019s three pinned runs \u2014 0 gives $B$ / 1; 1010 gives $A$ / 0100; 1001000 gives $B$ / 0100101.',
      svg: dm902F1(
        'The pinned Mealy register: two circles A and B, four labelled arrows \u2014 the state-diagram census',
        'A state diagram with two circles: A, marked even 0s, with a start arrow entering it and a self-loop labelled 1 slash 0; B, marked odd 0s, with a self-loop labelled 1 slash 0. An orange arc from A to B labelled 0 slash 1 \u2014 the machine\u2019s only 1-output \u2014 and a return arc from B to A labelled 0 slash 0. A strip beneath states the census: two circles, four arrows, one per state per input symbol, every arrow labelled in slash out; the states\u2019 meanings; and the three engine-verified runs \u2014 0 gives B with output 1, 1010 gives A with tape 0100, 1001000 gives B with tape 0100101.',
      ),
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'George H. Mealy \u2014 Bell Labs, 1955',
      text: 'GEORGE H. MEALY, an engineer at Bell Laboratories, published \u201cA Method for Synthesizing Sequential Circuits\u201d in the Bell System Technical Journal in 1955, and the machine with output on transitions has carried his name ever since. The setting is the one this lesson keeps meeting: switching circuits that must remember \u2014 telephone logic, exchanges, control units \u2014 and the paper\u2019s contribution was to make the STATE the object of design: specify the machine as states, inputs, outputs and a transition table, then synthesize the circuit from the specification. Mealy\u2019s name attaches to the form whose output function reads the state AND the input together \u2014 $g : S \\times I \\to O$ \u2014 the placement that lets the answer respond to the coin being inserted right now. The historical irony is gentle: the 1955 paper belongs to circuit synthesis, and the machine it named now lives mostly in the mathematics of computation \u2014 this chapter\u2019s register \u2014 with Digital Logic Design keeping the original hardware ground, named forward.',
    },
    {
      kind: 'para',
      text: 'Run the machine on the shortest input that does anything at all: the string 0. Start in $A$; read the 0; the table\u2019s first entry fires \u2014 move to $B$ and print 1. The run is over after one transition: one input symbol, one output symbol, final state $B$, output tape 1. The machine has been asked, in effect, \u201cis the number of 0s odd?\u201d and has answered with a 1 \u2014 and the answer was printed ON the very transition that made it true, which is the Mealy form\u2019s signature economy: no separate step to announce the new parity, the move and the announcement are one event. Contrast the empty string: no symbols, no transitions, no output at all \u2014 the Mealy machine prints nothing until something is read, the tape is empty, and the state is still $A$. Even this tiny run already shows the census at work \u2014 $|\\text{output}| = |\\text{input}|$ holds at $m = 1$ because one input fired one transition fired one print \u2014 and it shows the register\u2019s meaning: the tape 1 says \u201cthis zero tipped the count odd\u201d.',
    },
    {
      kind: 'example',
      title: 'Illustration \u2014 the three shortest runs',
      steps: [
        'Take the run 0: start in $A$; the 0 is read; move to $B$, print 1 \u2014 final state $B$, output tape 1.',
        'Take the run 00: the first 0 moves $A \\to B$ printing 1; the second 0 moves $B \\to A$ printing 0 \u2014 final state $A$, tape 10.',
        'Take the run 000: $A \\to B$ printing 1, $B \\to A$ printing 0, $A \\to B$ printing 1 again \u2014 final state $B$, tape 101.',
        'Now read the three tapes side by side \u2014 1, 10, 101: the 1s sit exactly on the odd-numbered 0s, the first and the third, and every other position prints 0.',
        'Hence the register\u2019s meaning in one line: a parity counter for the symbol 0, announcing on its output tape exactly the zeros that tip the count odd \u2014 the 1st, 3rd, 5th, and so on.',
      ],
      answer: '0 gives final state B with tape 1; 00 gives A with tape 10; 000 gives B with tape 101 \u2014 1 exactly on the odd-numbered 0s.',
    },
    {
      kind: 'para',
      text: 'Now the engine\u2019s second pinned run, the one worth writing out in full because it exercises three of the four arrows and shows the self-loop doing its job. The input is 1010: two 1s, two 0s, interleaved. Transition by transition: the 1 is read in state $A$ \u2014 the entry $(A, 1)$ fires: $A \\to A$, output 0 (the self-loop, silent). The 0 is read in state $A$ \u2014 the entry $(A, 0)$ fires: $A \\to B$, output 1 \u2014 the tipping transition, the machine\u2019s only 1-output, announcing the first zero. The 1 is read in state $B$ \u2014 the entry $(B, 1)$ fires: $B \\to B$, output 0 (the second self-loop, equally silent). The 0 is read in state $B$ \u2014 the entry $(B, 0)$ fires: $B \\to A$, output 0 \u2014 the count returns to even, and the machine says nothing about it. The output tape reads 0100 and the final state is $A$: two 0s seen, even. Notice what the tape does NOT contain: any record of the second zero, or of either 1 \u2014 the register prints 1 only on the zeros that ENTER the odd state, and this input\u2019s second zero leaves it. Figure F2 draws the four transitions as a walk, with the input tape above and the output tape below, one box per symbol, and the single 1 highlighted where it landed.',
    },
    {
      kind: 'figure',
      caption: 'The run 1010 drawn as a walk: the states visited \u2014 $A, A, B, B, A$ \u2014 with the four transitions labelled by their pairs, the input tape above and the output tape below. The four transitions written out: 1: $A \\to A$, out 0; 0: $A \\to B$, out 1 (orange \u2014 the tipping zero); 1: $B \\to B$, out 0; 0: $B \\to A$, out 0. The output tape reads 0100, the final state is $A$ (two 0s, even), and the census holds: four input symbols, four output symbols.',
      svg: dm902F2(
        'The run 1010 on the pinned Mealy register, drawn as a walk with its output tape',
        'A five-node walk diagram: the states A, A, B, B, A in circles left to right, joined by four arrows labelled 1 slash 0, 0 slash 1, 1 slash 0 and 0 slash 0, with the second arrow highlighted orange. Above the walk, the input tape 1010 in four boxes; below it, the output tape 0100 in four boxes with the 1 highlighted. A strip writes out the four transitions \u2014 1: A to A out 0, 0: A to B out 1, 1: B to B out 0, 0: B to A out 0 \u2014 notes the final state A with two 0s, even, and states the Mealy census: four outputs for four inputs.',
      ),
    },
    {
      kind: 'para',
      text: 'The engine\u2019s third pinned run is longer, and its table \u2014 Figure F3 \u2014 is the shape every trace-the-machine examination question takes. The input is 1001000: seven symbols, five 0s and two 1s. Transition by transition: the 1 is read in $A$: $A \\to A$, out 0. The 0 is read in $A$: $A \\to B$, out 1 \u2014 the first zero, tipping odd. The 0 is read in $B$: $B \\to A$, out 0 \u2014 the second zero, returning even, unannounced. The 1 is read in $A$: $A \\to A$, out 0. The 0 is read in $A$: $A \\to B$, out 1 \u2014 the third zero, tipping odd again. The 0 is read in $B$: $B \\to A$, out 0 \u2014 the fourth zero, silent. The 0 is read in $A$: $A \\to B$, out 1 \u2014 the fifth zero, tipping odd a third time. The output tape reads 0100101 and the machine stops in $B$: five 0s, odd. Check where the 1s sit: on the first, third and fifth zeros \u2014 every zero that ENTERS the odd state \u2014 and nowhere else; the two 1s and the even-numbered zeros all print 0. The final state is the parity of the whole input, the tape is the parity of each growing prefix tipped into oddness, and both were computed in one left-to-right pass with two states of memory.',
    },
    {
      kind: 'figure',
      caption: 'The run 1001000 as the seven-transition table \u2014 the examination shape, filled in: step, input, from, to, output, and the tape as it grows. The highlighted steps 2, 5 and 7 are the 1-outputs \u2014 the 1st, 3rd and 5th zeros, every zero read from the even state. The tape reads 0100101, the final state is $B$ (five 0s, odd), and the parity invariant held at every one of the seven steps.',
      svg: dm902F3(
        'The run 1001000 as a seven-row transition table with the output tape 0100101',
        'A table figure with columns step, input, from, to, output and the tape so far. Seven rows: 1 from A to A output 0; 2, the first 0, from A to B output 1, highlighted; 3 from B to A output 0; 4 from A to A output 0; 5, the third zero, from A to B output 1, highlighted; 6 from B to A output 0; 7, the fifth zero, from A to B output 1, highlighted. The tape column grows 0, 01, 010, 0100, 01001, 010010, 0100101. A strip beneath notes the final state B \u2014 five 0s, odd \u2014 and that the 1s land on the first, third and fifth zeros.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The parity invariant \u2014 by induction on the input length',
      statement: 'Claim: after reading any prefix $w$, the pinned register sits in state $A$ exactly when $w$ contains an even number of 0s, and in $B$ exactly when odd \u2014 whatever the rest of the input brings.',
      steps: [
        {
          label: 'The invariant',
          formula: '\\text{state}(w) = A \\iff \\#_0(w) \\text{ is even}',
          explanation: 'The state is claimed to summarize exactly the parity of the 0-count of the prefix read so far \u2014 the one-bit summary the machine is built to keep.',
        },
        {
          label: 'Base \u2014 the empty prefix',
          formula: '\\text{state}(\\varepsilon) = A, \\qquad \\#_0(\\varepsilon) = 0',
          explanation: 'The run starts in $A$, and the empty string carries zero 0s; zero is even, so the invariant holds before any symbol is read.',
        },
        {
          label: 'Step \u2014 read a 1',
          formula: 'f(A, 1) = A, \\qquad f(B, 1) = B',
          explanation: 'A 1 leaves the state fixed wherever the machine sits, and it adds no 0: both sides of the invariant are unchanged, so it survives.',
        },
        {
          label: 'Step \u2014 read a 0',
          formula: 'f(A, 0) = B, \\qquad f(B, 0) = A',
          explanation: 'A 0 flips the state \u2014 $A$ to $B$, $B$ back to $A$ \u2014 and it adds one to the 0-count, flipping the parity: even becomes odd, odd becomes even. Both sides flip together, so the invariant survives this case too.',
        },
        {
          label: 'Close \u2014 induction',
          formula: '\\text{every length } m \\geq 0',
          explanation: 'The invariant holds at $m = 0$ and survives every one-symbol extension; by induction on the input length it holds after every prefix of every input.',
        },
      ],
      result: 'Hence the register ends in $A$ exactly on inputs carrying an even number of 0s, and in $B$ exactly on odd \u2014 1010, with two 0s, ends in $A$, and 1001000, with five, ends in $B$, exactly as the engine verified; and the L6 ladder extends the invariant into the full output law below.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The pinned register\u2019s output law (the odd-numbered zeros)',
      text: 'THE ODD-NUMBERED-ZEROS LAW. On any input string, the pinned register\u2019s output tape carries 1 exactly in the positions of the odd-numbered 0s \u2014 the 1st, 3rd, 5th, and so on \u2014 and 0 everywhere else. Thus 1010, whose zeros are (among themselves) the 1st and 2nd, prints 0100; 1001000, whose five zeros make the 1st, 3rd and 5th odd-numbered, prints 0100101; and the single 0 of the input 0 is the 1st, printing 1. The proof is the parity invariant above plus one observation \u2014 the machine\u2019s single 1-entry fires exactly on the transitions INTO $B$, and a 0 enters $B$ precisely when the count including it is odd \u2014 and the L6 ladder writes the full induction. Thus the output tape is a pulse train marking the odd-numbered zeros, and the final state is the whole input\u2019s parity: the register answers two parity questions about its input in one pass, one symbol of answer per symbol of input.',
    },
    /* -------------------------------------------------------------- */
    /* 3. THE MOORE MACHINE                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Moore Machine' },
    {
      kind: 'para',
      text: 'Move the output function to its other home, and a different machine appears with the same five parts. A MOORE machine prints on the STATES: its output function is $h : S \\to O$, one output symbol per state, and the machine prints $h(s)$ on ENTERING $s$ \u2014 every entry counts, and the start is an entry: before reading a single symbol, the machine prints $h(s_0)$. Nothing else changes \u2014 the states, the input alphabet, the transition function are exactly as before \u2014 yet the tape changes shape in a way the census pins down immediately: an input of length $m$ is answered with $m + 1$ symbols, the initial state\u2019s print plus one per symbol read. The placement has a real engineering meaning, and Digital Logic Design keeps its depths: a Moore-built circuit registers its outputs on the state itself, so the prints are clocked and stable for the whole tick, where a Mealy-built circuit\u2019s outputs can wiggle mid-tick with the input. The mathematics prices only the tape \u2014 $|\\text{output}| = |\\text{input}| + 1$ \u2014 and that census is the first thing to check on any diagram the examiner hands you.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Moore machine (output on states, printed on entry)',
      text: 'A MOORE MACHINE is a finite-state machine with output $M = (S, I, O, f, h, s_0)$ whose output function sits on the states: $h : S \\to O$, one output symbol per state. On entering a state $s$ \u2014 including the start state, before any input is read \u2014 the machine prints $h(s)$. Thus an input string of length $m$ produces $m + 1$ output symbols \u2014 $|\\text{output}| = |\\text{input}| + 1$, the Moore census \u2014 the initial state\u2019s print, then one per state entered. The output can depend only on where the machine stands, never on what it is currently reading \u2014 the defining restriction of the form, and the reason its state-diagram arrows carry inputs only, with the output written inside each circle.',
    },
    {
      kind: 'para',
      text: 'Build the MOORE TWIN of the pinned register: keep the two states, keep the transition function entry for entry, and only move the output\u2019s home. The output map: $h(A) = 0$ and $h(B) = 1$ \u2014 the even state announces 0, the odd state announces 1. Table 2 lays the twin beside Table 1 of section two, and the comparison is the whole lesson in one row-count: the transition columns are IDENTICAL, the arrows of the diagram carry inputs only, and the output column has migrated from the arrow-labels into the circles. Figure F4 draws the twin \u2014 read it against Figure F1 and find every arrow of the one in the other, carrying the same input, with the outputs relocated: in the Mealy diagram the arrow $A \\to B$ carried the pair 0 / 1; in the Moore diagram it carries only the 0, and the 1 sits inside circle $B$, printed on every entry. The twin is a different function from the register \u2014 section four\u2019s comparison panel prices the difference precisely \u2014 but it is the same state graph wearing the other costume, and it is the machine the engine pinned: on 1010, the twin answers 00110.',
    },
    {
      kind: 'table',
      caption: 'The Moore twin as a table \u2014 same two states, same transition function as the pinned register of Table 1; only the output\u2019s home has moved. The middle column is the new data: each state carries the output it prints on entry, and the arrows carry no output of their own. Engine form: h(A) = 0, h(B) = 1, with f exactly the register\u2019s f.',
      head: ['state', 'output on entry', 'on input 0', 'on input 1'],
      rows: [
        ['$A$ \u2014 even 0s (start)', '$0$', '$B$', '$A$'],
        ['$B$ \u2014 odd 0s', '$1$', '$A$', '$B$'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The Moore twin\u2019s state diagram \u2014 the output labels have moved inside the circles. The arrows carry inputs only: the self-loops carry 1, the arcs both carry 0. Circle $A$ carries out 0, circle $B$ carries out 1 (orange \u2014 printed on every entry), and entering $B$ prints 1 while entering $A$ prints 0. The census strip: print on entry, the start state prints before anything is read \u2014 $|\\text{output}| = |\\text{input}| + 1$ \u2014 and the twin\u2019s run on 1010 gives the tape 00110: the initial 0, then 0, 1, 1, 0.',
      svg: dm902F4(
        'The Moore twin: same two states as the pinned register, with the output moved inside the circles',
        'A state diagram with two circles: A, marked out 0, with a start arrow and a self-loop labelled 1; B, marked out 1 in orange, with a self-loop labelled 1. An orange arc from A to B labelled 0 with the note entering B prints 1, and a return arc from B to A labelled 0 with the note entering A prints 0. A strip beneath states the Moore census \u2014 print on entry, the start state prints before anything is read, output length = input length + 1 \u2014 notes that the arrows carry inputs only with the output map h(A) = 0 and h(B) = 1 inside the circles, and gives the twin\u2019s run on 1010: the initial 0, then 0, 1, 1, 0 \u2014 tape 00110, five symbols for four inputs.',
      ),
    },
    {
      kind: 'para',
      text: 'Run the twin on 1010 and watch the census pay before the first input is even read. The machine stands in $A$; entering $A$ at the start is an entry, so it prints $h(A) = 0$ \u2014 the tape opens with the initial state\u2019s own symbol, the one print a Mealy machine never makes. Now the four symbols, one state entered each: read 1 \u2014 $f(A, 1) = A$: enter $A$, print 0. Read 0 \u2014 $f(A, 0) = B$: enter $B$, print 1. Read 1 \u2014 $f(B, 1) = B$: enter $B$ again, print 1 again \u2014 a Moore machine prints on EVERY entry, and staying put is entering. Read 0 \u2014 $f(B, 0) = A$: enter $A$, print 0. The tape reads 00110 \u2014 five symbols for four inputs, the +1 the initial state\u2019s 0 \u2014 and the final state is $A$, exactly as the Mealy register\u2019s was, because the transitions never changed. Read the two tapes against each other: the Mealy answered 0100 (announcing the zeros that tip odd); the twin answers 00110 (announcing the parity of EVERY prefix, the empty one included \u2014 0 for even, 1 for odd, step by step: $\\varepsilon$ even, 1 even, 10 odd, 101 odd, 1010 even). Same state graph, different function: the output\u2019s home decides what the machine can see when it prints.',
    },
    {
      kind: 'figure',
      caption: 'The twin\u2019s run on 1010 \u2014 five prints for four inputs, the tape 00110. The walk $A, A, B, B, A$ with the input tape above; beneath each state circle its print, joined by a dotted line: the FIRST print sits under the FIRST node, before any input \u2014 the initial state\u2019s own 0 \u2014 then 0 on re-entering $A$, 1 on entering $B$, 1 on staying in $B$ (staying is entering), 0 on returning to $A$. The twin announces the RUNNING PARITY of every prefix where the Mealy register announces the zeros that tip odd; the census: four inputs, five prints, $|\\text{output}| = |\\text{input}| + 1$.',
      svg: dm902F5(
        'The Moore twin\u2019s run on 1010: five prints for four inputs, the tape 00110',
        'A walk diagram: the states A, A, B, B, A in circles left to right, joined by arrows labelled 1, 0, 1, 0 with the input tape 1010 above. Below each of the five circles an output box joined by a dotted line: 0, 0, 1, 1, 0, the two 1s highlighted, the first box annotated as the initial print made before any input. A strip beneath reads the tape 00110 print by print, contrasts the twin\u2019s running parity with the Mealy register\u2019s tipping announcements, and states the census: four inputs, five prints \u2014 output length = input length + 1.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration \u2014 the twin on the short runs',
      steps: [
        'Take the run 0: print the initial $h(A) = 0$ first; read 0: enter $B$, print 1 \u2014 tape 01, final state $B$: two symbols for one input.',
        'Take the run 00: initial 0; read 0: enter $B$, print 1; read 0: enter $A$, print 0 \u2014 tape 010, final state $A$: three symbols for two inputs.',
        'Check the census on both: $1 + 1 = 2$ and $2 + 1 = 3$ \u2014 the Moore tape always runs one longer, and the extra symbol is always the leading $h(s_0)$, never a trailing print.',
        'Compare with the Mealy register on the same inputs \u2014 tapes 1 and 10 \u2014 and read the difference: the register announces the tipping zeros, the twin announces the parity of every prefix.',
        'Hence the twin\u2019s tapes on the family 0, 00, 000: 01, 010, 0101 \u2014 the running parity of every prefix, ending in the whole input\u2019s parity.',
      ],
      answer: '0 gives tape 01 (ends B); 00 gives tape 010 (ends A); 000 gives tape 0101 (ends B) \u2014 always |input| + 1 symbols, the leading one the start state\u2019s own.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Edward F. Moore \u2014 Gedanken-experiments, 1956',
      text: 'EDWARD F. MOORE published \u201cGedanken-experiments on Sequential Machines\u201d in 1956, in the AUTOMATA STUDIES volume edited by Claude Shannon and John McCarthy \u2014 the collection that also carried some of the earliest papers on what became automata theory and neural nets. The German word in the title \u2014 thought-experiments \u2014 marks the paper\u2019s question: how many experiments, how many input strings fed to a machine whose insides you cannot see, does it take to know the machine \u2014 to tell its hidden states apart from its behaviour? The machine with output on states carries Moore\u2019s name, and the two 1950s papers \u2014 Mealy at Bell Labs in 1955, Moore in the automata-studies circle in 1956 \u2014 fixed the two costumes this lesson trades between. The honest historical note: neither machine out-computes the other, as the conversion result below testifies; the names label two placements of one idea, not two ideas. Moore\u2019s question \u2014 what can behaviour reveal about state \u2014 returns in lesson 9.3 as the minimality question, and Digital Logic Design keeps the testing ground.',
    },
    {
      kind: 'para',
      text: 'The two forms are not two theories, and the conversion theorem is the proof. MOORE INTO MEALY: keep the very same state set, keep $f$, and define the Mealy output by looking ahead one step \u2014 $g(s, a) = h(f(s, a))$: print, on the transition, what the Moore machine will print on arrival. The converted machine\u2019s tape is the Moore tape minus its leading symbol, symbol for symbol; the state count does not change at all \u2014 the state change is the identity. MEALY INTO MOORE: the states split into PAIRS $(s, o)$ \u2014 the Mealy state $s$ together with the output $o$ that was printed on the most recent transition into it \u2014 and the Moore machine enters $(f(s, a),\\, g(s, a))$ on input $a$, printing the stored $o$ of the state it enters; a start state $(s_0, c)$ is added with a chosen leading symbol $c$ from $O$. At most $|S| \\times |O|$ states are needed, and the Moore tape is the chosen $c$ followed by the Mealy tape exactly. Either direction, the tape changes by at most one leading symbol and the state count changes by at most a factor of the output alphabet \u2014 a BOUNDED state change, which is what makes the two forms the same model in two costumes. Figure F8 sets the two machines side by side, row against row; the exercise ladder runs both conversions on concrete machines, and the L6 summit proves the theorem in full.',
    },
    {
      kind: 'figure',
      caption: 'The Mealy-versus-Moore panel \u2014 the two costumes, row against row: where the output lives (the mini-diagrams \u2014 an arrow labelled $a / g(s, a)$ against a circle carrying its own $h(s)$), when it prints (once per input symbol against on entry, the initial state before any input), the tape census ($|\\text{output}| = |\\text{input}|$ against $|\\text{output}| = |\\text{input}| + 1$), the pinned witness (1010 gives 0100 against 00110), and the conversion (same states with $g(s, a) = h(f(s, a))$ against pairs $(s, o)$, at most $|S| \\times |O|$). The strip: either form simulates the other with a bounded state change \u2014 the same functions either way.',
      svg: dm902F8(
        'The Mealy-versus-Moore comparison panel: where the output lives, when it prints, and the two censuses',
        'A two-column panel. Left column, Mealy \u2014 output on transitions: a mini diagram of two states s and t with an orange arrow labelled a slash g of s and a; prints once per input symbol, never before the first; the census output length = input length; the witness 1010 gives tape 0100; and the conversion rule \u2014 Moore into Mealy keeps the same states with g(s, a) = h(f(s, a)), the tape dropping its leading symbol. Right column, Moore \u2014 output on states: a mini diagram of one state s carrying its own out h of s with an incoming arrow labelled a; prints on entry, the initial state printing before anything is read; the census output length = input length + 1; the witness 1010 gives tape 00110; and the conversion rule \u2014 Mealy into Moore splits the states into pairs (s, o), at most |S| times |O| of them, the tape gaining a chosen leading symbol. A strip beneath: either form simulates the other with a bounded state change, the tapes differing by exactly one leading symbol.',
      ),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The Mealy/Moore equivalence',
      text: 'EITHER FORM SIMULATES THE OTHER, WITH A BOUNDED STATE CHANGE. Moore into Mealy: the SAME state set, with $g(s, a) = h(f(s, a))$ \u2014 print on the transition what Moore prints on arrival; the tape drops its leading symbol and the state count is unchanged. Mealy into Moore: the states become the pairs $(s, o)$ \u2014 at most $|S| \\times |O|$ of them \u2014 with the stored $o$ printed on entry and a start $(s_0, c)$ contributing the chosen leading symbol; the tape gains exactly that one symbol. Thus the two tapes always differ by at most the one leading symbol, and the census pair $|\\text{output}| = |\\text{input}|$ and $|\\text{output}| = |\\text{input}| + 1$ is a bookkeeping convention, not a difference in computing power. The choice between the costumes is engineering \u2014 clocked Moore outputs against Mealy economy \u2014 never mathematics. The L6 ladder proves both constructions and witnesses both bounds: a conversion that keeps the state count, and one that grows it.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Mealy or Moore \u2014 read the label before you trace',
      text: '(1) WHERE THE OUTPUT LIVES. Mealy prints ON TRANSITIONS, $g : S \\times I \\to O$; Moore prints ON STATES, $h : S \\to O$, on entry. An arrow carrying an in/out PAIR is a Mealy diagram; a circle carrying its own output, with arrows labelled by inputs alone, is a Moore diagram. (2) THE TAPE LENGTHS. Mealy: $|\\text{output}| = |\\text{input}|$; Moore: $|\\text{output}| = |\\text{input}| + 1$. A five-symbol answer to the four-symbol input 1010 \u2014 the tape 00110 \u2014 is the twin being CORRECT, not careless: the Moore machine owes the extra leading print, and the census is how you know. (3) THE FIRST SYMBOL. The Moore machine prints BEFORE reading \u2014 $h(s_0)$ leads every Moore tape; the Mealy machine prints nothing until the first input arrives. The classic examination error is reporting four symbols from a Moore machine \u2014 0110 where the twin owes 00110 \u2014 which is really the answer of the twin\u2019s Mealy CONVERSION, a different machine, worn as the wrong label. Check the diagram\u2019s labels first, count the input\u2019s length second, and the census tells you exactly how many symbols your tape owes.',
    },
    /* -------------------------------------------------------------- */
    /* 4. THE UNIT-DELAY REGISTER                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Unit-Delay Register' },
    {
      kind: 'para',
      text: 'The first application is the smallest useful transducer in engineering: a machine that echoes its input one step late. The wish is exact: on input $a_1 a_2 \\cdots a_m$, the machine should print $0, a_1, a_2, \\cdots, a_{m-1}$ \u2014 the output at each step is the input bit of the PREVIOUS step, and the first output is a 0, the convention for \u201cnothing has arrived yet\u201d. Serial hardware meets this register everywhere: a line that must be delayed by one clock tick, a synchronizer that realigns a stream, the pipeline stage that holds one symbol while its neighbour computes \u2014 the one-step delay is the atom of them all, and it is a Mealy machine with exactly two states. The behaviour is a shift of the whole tape: in 1011, out 0101 \u2014 each input bit echoed one step late, the leading 0 standing where the (nonexistent) previous bit would have printed, and the input\u2019s LAST bit still owed, one step beyond the tape\u2019s end. The register is the engine\u2019s pinned example, and every number in the paragraph is the engine\u2019s output.',
    },
    {
      kind: 'para',
      text: 'Build it, and the state set falls out of the specification. The machine must remember exactly one thing \u2014 the previous input bit \u2014 so its states ARE the bits: state 0, \u201cthe last bit was 0\u201d (the start state, because before any input the memory reads 0 by convention), and state 1, \u201cthe last bit was 1\u201d. The rule: on reading $b$ from the state that remembers $s$, print $s$ \u2014 the remembered bit \u2014 and move to the state that remembers $b$. The four entries: from state 0 on input 0: print 0, stay in state 0; from state 0 on input 1: print 0, move to state 1; from state 1 on input 0: print 1, move to state 0; from state 1 on input 1: print 1, stay in state 1. Read the table before tracing it: every transition prints the OLD state\u2019s name, and every transition moves to the NEW input\u2019s name \u2014 the machine is its own memory diagram, and it never prints a bit it has not yet seen. Figure F6 draws the machine on the left and the tapes on the right, with the echo drawn out: each input box connected to the output box one column later, and the leading 0 standing alone.',
    },
    {
      kind: 'figure',
      caption: 'The unit-delay register \u2014 left: the machine, two states that ARE the last bit, start at 0 (the convention \u201cnothing has arrived\u201d), every transition printing the remembered bit; the two 1-outputs in orange (from state 1, on either input). Right: the tapes \u2014 1011 in, 0101 out, each input bit echoed one step late, the leading 0 the start state\u2019s memory, the input\u2019s last bit still owed. The census: four inputs, four outputs \u2014 a Mealy machine, $|\\text{output}| = |\\text{input}|$; two states, one bit of memory, exactly enough for one step of look-back.',
      svg: dm902F6(
        'The unit-delay register: the two-state machine and the tapes 1011 in, 0101 out',
        'Left panel: the machine \u2014 two circles labelled 0 (last 0, the start, with a self-loop 0 slash 0) and 1 (last 1, with an orange self-loop 1 slash 1), an arrow from 0 to 1 labelled 1 slash 0, and an orange arrow from 1 to 0 labelled 0 slash 1. Right panel: the input tape 1011 in four boxes, and beneath it, shifted one column right, the output tape 0101 in four boxes, the leading 0 highlighted as the start state\u2019s memory, with faint arrows connecting each input bit to the output box one step later. A strip beneath states the pinned run 1011 to 0101, the census \u2014 four outputs for four inputs, a Mealy machine \u2014 and the memory count: two states, one bit.',
      ),
    },
    {
      kind: 'para',
      text: 'Trace the engine\u2019s pinned run, 1011, symbol by symbol. The machine starts in state 0 \u2014 the empty memory. Read 1: print the remembered 0, move to state 1. Read 0: print the remembered 1, move to state 0. Read 1: print the remembered 0, move to state 1. Read 1: print the remembered 1, stay in state 1. The output tape reads 0101 \u2014 the leading 0 is the start state\u2019s memory, nothing-has-arrived-yet read as 0, and then each input bit surfaces one step later: the first 1 as the second output, the 0 as the third, the third 1 as the fourth, while the input\u2019s last 1 is still in the machine\u2019s memory, one step beyond the end of the tape, owed to a reader who never asks. Note carefully what the leading 0 is NOT: it is not a Moore-style extra print. The delay register is a Mealy machine, the census is $|\\text{output}| = |\\text{input}|$, and the leading 0 is the FIRST transition\u2019s output \u2014 the answer to the first input symbol, computed from the memory the machine had when that symbol arrived. This is the distinction the examination probes: both machines open a tape with a 0 on this input, but for different reasons \u2014 the twin because it prints before reading, the delay because its first print remembers.',
    },
    {
      kind: 'example',
      title: 'Illustration \u2014 the delay traced cold',
      steps: [
        'Take the pinned run 1011: state 0, read 1 \u2014 print 0, enter state 1; read 0 \u2014 print 1, enter state 0; read 1 \u2014 print 0, enter state 1; read 1 \u2014 print 1, stay \u2014 tape 0101, ends remembering 1.',
        'Take a new input, 0010: state 0, read 0 \u2014 print 0, stay in 0; read 0 \u2014 print 0, stay; read 1 \u2014 print 0, enter state 1; read 0 \u2014 print 1, enter state 0 \u2014 tape 0001.',
        'Check 0010\u2019s tape against the shift rule: leading 0, then the first three input bits 0, 0, 1 \u2014 exactly 0001, and the input\u2019s final 0 still owed.',
        'Now read both tapes as delays: 1011 shifted one step with the leading 0 is 0101; 0010 shifted the same way is 0001 \u2014 the register never misses and never invents.',
        'Hence the general law of the register: out$_1 = 0$ and out$_i = \\text{in}_{i-1}$ for every later step \u2014 one bit of memory, one step of delay, priced exactly.',
      ],
      answer: '1011 gives tape 0101 (ends remembering 1); 0010 gives tape 0001 (ends remembering 0) \u2014 out at each step is the input bit one step earlier, the leading 0 the start state\u2019s convention.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The unit-delay register',
      text: 'THE UNIT DELAY is the two-state Mealy machine whose states are the previous input bit: on reading $b$ from the state remembering $s$, it prints $s$ and moves to the state remembering $b$. Thus $\\text{out}_1 = 0$ \u2014 the start state\u2019s memory, nothing-has-arrived read as 0 \u2014 and $\\text{out}_i = \\text{in}_{i-1}$ for every later step: the input 1011 yields the output 0101, each bit echoed one step late. The census is Mealy\u2019s, $|\\text{output}| = |\\text{input}|$: the leading 0 is the FIRST transition\u2019s output, not an extra print. Thus one bit of memory buys exactly one step of look-back \u2014 and the family generalizes honestly: a $k$-step delay remembers the last $k$ bits and needs $2^k$ states, the price the memory wall prices.',
    },
    {
      kind: 'para',
      text: 'Now the honest question, the one that makes this small machine a doorway to lesson 9.3: how far can the trick go? A FIXED delay is cheap, at a fixed price: to delay by two steps the machine must remember the last TWO bits \u2014 four states, $D_{00}$ through $D_{11}$ \u2014 and the L4 ladder traces the two-step delay on 1011 to the tape 0010; to delay by $k$ steps the machine must remember the last $k$ bits, and $2^k$ states do it, exactly. Any fixed look-back, any fixed price. But an UNBOUNDED look-back \u2014 \u201cremember everything\u201d, or even \u201cremember the first bit, however long the input\u201d \u2014 is not a machine at any finite price: a machine with $n$ states, reading an input longer than $n$, must revisit some state (the pigeonhole principle, chapter 6\u2019s register), and two different prefixes that land in the same state owe the same future answers to two different pasts \u2014 the machine cannot deliver. The delay family is the exact price tag of finiteness: any fixed number of most-recent bits, $2^k$ states; every bit, no machine. Lesson 9.3 turns this pigeonhole into the pumping lemma and prices the wall as a theorem \u2014 some languages are beyond every finite machine \u2014 and the Turing machine walks through it with unbounded tape, on Theory of Computation\u2019s ground, named forward.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The memory wall, priced',
      text: 'A FINITE MACHINE CAN REMEMBER ANY FIXED NUMBER OF ITS MOST RECENT BITS \u2014 2 STATES FOR ONE, 4 FOR TWO, $2^k$ FOR $k$ \u2014 BUT NO FINITE MACHINE CAN REMEMBER AN UNBOUNDED PAST. Thus the unit delay generalizes honestly and stops honestly: a two-step delay is a four-state machine, a ten-step delay costs a thousand and twenty-four states, and \u201cremember everything\u201d is not a machine at any price \u2014 the pigeonhole principle forbids it: past $n$ symbols, some state repeats, and the machine owes one future to two different pasts. This is not an engineering failure; it is a theorem in the making. Lesson 9.3\u2019s pumping lemma turns exactly this argument into the proof that some languages \u2014 $0^n 1^n$ among them, the grammar G1 of lesson 9.1 \u2014 are beyond every finite machine, and the Turing doorstep stands at the end of that road.',
    },
    /* -------------------------------------------------------------- */
    /* 5. THE VENDING MACHINE AND THE MODEL CENSUS                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Vending Machine and the Model Census' },
    {
      kind: 'para',
      text: 'The textbook\u2019s named application is the one humming in every corridor: the VENDING MACHINE, the classic Mealy transducer \u2014 coins in, change out. Here is a small honest one, priced at 15 cents, and the design reads like everything this lesson has taught. The STATES are the credit levels: $C_0$ \u2014 no credit; $C_5$ \u2014 a nickel banked; $C_{10}$ \u2014 a dime banked (ten cents of credit). The INPUT ALPHABET is the coin set: $N$, a nickel worth five cents, and $D$, a dime worth ten. The OUTPUT ALPHABET is the answer set: $0$ \u2014 silence, nothing happens; $X$ \u2014 dispense the drink (the price is met); $X_5$ \u2014 dispense and return a nickel in change (a dime on ten cents of credit crosses the price by five). The entries: $C_0$ on $N$ goes to $C_5$ in silence; $C_0$ on $D$ goes to $C_{10}$ in silence; $C_5$ on $N$ goes to $C_{10}$ in silence; $C_{10}$ on $N$ dispenses and resets to $C_0$; $C_5$ on $D$ dispenses and resets to $C_0$; $C_{10}$ on $D$ dispenses with change, $X_5$, and resets to $C_0$. Three circles, six arrows, every arrow labelled coin / action \u2014 the same diagram census as the register\u2019s, one storey up: one arrow per state per coin. Figure F7 draws the machine.',
    },
    {
      kind: 'figure',
      caption: 'The vending-machine register \u2014 the textbook Mealy machine: coins in, change out, credit levels as states. Three states $C_0$ (0\u00a2, the start), $C_5$ (5\u00a2), $C_{10}$ (10\u00a2); inputs N (nickel) and D (dime); outputs 0 (silence), X (dispense the 15\u00a2 drink, orange) and X5 (dispense and return a nickel, red). Six arrows, each labelled coin / action \u2014 the credit climbs silently until the price is crossed, then the machine answers with a drink and returns the change. The census: three circles, six arrows, every coin answered.',
      svg: dm902F7(
        'The vending-machine register: three credit-level states, six labelled coin arrows, dispense and change outputs',
        'A state diagram with three circles \u2014 C0 at lower left, the start, with 0 cents credit; C5 at upper right with 5 cents; C10 at lower right with 10 cents. Teal arrows: C0 to C5 labelled N slash 0; C5 to C10 labelled N slash 0; C0 to C10 labelled D slash 0; and an arrow bowed into the middle from C5 to C10 labelled N slash 0. Orange arrows: C5 back to C0 labelled D slash X, and C10 back to C0 labelled N slash X \u2014 dispense. A red arrow: C10 back to C0 labelled D slash X5 \u2014 dispense and return a nickel. A legend strip names the coins and the outputs and states the census: three circles, six arrows, each labelled coin slash action, the states credit levels, every coin answered \u2014 a Mealy transducer, coins in, change out.',
      ),
    },
    {
      kind: 'para',
      text: 'Walk the machine the way a customer would. Nickel then dime: $C_0$ takes the $N$ in silence to $C_5$; the $D$ arrives \u2014 five plus ten crosses the price exactly \u2014 the machine dispenses, prints $X$, and resets to $C_0$. Dime then dime: $C_0$ takes the first $D$ in silence to $C_{10}$; the second $D$ overshoots by five \u2014 the machine dispenses AND prints $X_5$, the nickel of change, resetting to $C_0$. Nickel three times: $C_0 \\to C_5 \\to C_{10}$, then the third $N$ dispenses \u2014 $X$ \u2014 and resets. The machine is deterministic \u2014 the same coin sequence always buys the same answer \u2014 and it is a Mealy machine for the reason section two named: the answer depends on the coin being inserted RIGHT NOW (a dime at $C_{10}$ prints $X_5$; a nickel at $C_{10}$ prints $X$ \u2014 same state, different coin, different answer), so the output cannot live on the states alone. And the credit levels are exactly what a state is: a summary of the past \u2014 the coins already banked \u2014 kept in the smallest form the future needs, the amount still owed. The customer\u2019s whole history of coins collapses into one of three states; that collapse IS the finite-state idea.',
    },
    {
      kind: 'table',
      caption: 'The model census \u2014 five transducers, one shape. Every row is a finite-state machine with output: an input tape, an output tape, and a finite memory whose states summarize exactly as much of the past as the future needs. Read the last column as the lesson\u2019s whole teaching: states are summaries, and different jobs need different summaries.',
      head: ['the transducer', 'input alphabet', 'output alphabet', 'what the states remember'],
      rows: [
        ['the vending machine', 'coins \u2014 nickel N, dime D', 'silence 0, dispense X, dispense + change X5', 'the credit level \u2014 how much is banked toward the price'],
        ['the unit-delay register', 'bits \u2014 0, 1', 'bits \u2014 0, 1', 'the previous input bit \u2014 one bit of memory'],
        ['an elevator controller', 'floor calls, door events', 'motor commands \u2014 up, down, stop, open', 'the current floor and the direction of travel'],
        ['a traffic-light controller', 'timer pulses, sensor calls', 'lamp changes \u2014 green, amber, red', 'the phase in the cycle and the time within it'],
        ['a protocol handler', 'packets and signals \u2014 data, acknowledgement, reset', 'packets and signals \u2014 acknowledgement, retransmit', 'the connection phase \u2014 idle, awaiting, established, closing'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the census row by row and the shape repeats. The elevator controller eats floor calls and door events, prints motor commands, and remembers the current floor and the direction of travel \u2014 a few bits, a few dozen states, the same machine in a taller building. The traffic-light controller eats timer pulses and pedestrian calls, prints lamp changes, and remembers where it is in the fixed cycle \u2014 the ring of states is literally drawn on the intersection\u2019s controller cabinet. The protocol handler eats packets and prints acknowledgements and retransmissions, remembering which phase the connection is in \u2014 idle, awaiting, established, closing \u2014 and that handler is the TCP engine\u2019s doorstep, the same finite-state mathematics wearing a network badge; Data Structures keeps the parser beside it, and a compiler\u2019s lexer \u2014 the machine that turns a character stream into a token stream \u2014 is a finite-state transducer almost verbatim, named forward. Five costumes, one mathematics: an input tape, an output tape, and a finite memory whose state set was chosen, once, by the designer, to summarize exactly the past the future needs \u2014 and nothing more. That is the engineering lesson of the model: choose the state set right, and a handful of circles answers every question the job can ask.',
    },
    {
      kind: 'para',
      text: 'And now the honest door \u2014 the boundary of what these machines are, stated once and priced. An output machine computes a FUNCTION: input string to output string, the same answer to the same input every time, defined on every string over the input alphabet. It has NO accepting states, NO final-state verdict, NO membership question. Asking whether the vending machine \u201caccepts\u201d the coin sequence ND is a category error: it answers ND with a drink and a tape reading $0X$ \u2014 that is all it does, and all it was ever asked to do. RECOGNITION \u2014 deciding whether a string belongs to a language, the final state delivering the verdict \u2014 is a different machine and a different mathematics, and it is lesson 9.3\u2019s business in full: there the output tape is dropped, a set of accepting states is gained, the grammar\u2013automaton bridge that lesson 9.1 named is completed by Kleene\u2019s theorem \u2014 a language is regular exactly when some finite automaton recognizes it \u2014 and the pumping lemma prices the wall this lesson\u2019s pigeonhole already showed. The door is honest in both directions: the transducer is not a weakened recognizer, it is a different job \u2014 richer in output, poorer in verdict \u2014 and the two jobs meet again only at the Turing doorstep, on Theory of Computation\u2019s and Mathematical Logic\u2019s ground, named forward.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The honest door \u2014 functions, not languages',
      text: 'OUTPUT MACHINES COMPUTE FUNCTIONS; RECOGNIZERS DECIDE LANGUAGES. A transducer $M$ maps every input string to an output string \u2014 same input, same output, every time \u2014 and the question \u201cwhich strings does $M$ accept?\u201d has no answer, because $M$ asks no such question. Thus the pinned register does not \u201crecognize\u201d the even-zero strings; it ANSWERS every string \u2014 with a pulse tape marking the odd-numbered zeros and a final state holding the parity \u2014 and the Moore twin answers with the running parity of every prefix. If you want a verdict \u2014 accepted or rejected, in or out of the language \u2014 you need lesson 9.3\u2019s machine: no output tape, a marked set of accepting states, Kleene\u2019s theorem, the pumping lemma, and the wall. The distinction is the examiner\u2019s favourite boundary question, and the census pair prices it: a transducer\u2019s answer is a STRING; a recognizer\u2019s answer is a VERDICT.',
    },
    /* -------------------------------------------------------------- */
    /* 6. THE EXAM SHAPE                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape' },
    {
      kind: 'para',
      text: 'Finite-state machines with output hold a quiet but steady place on the GATE CS register \u2014 the sequential half of the digital-logic family, and the ground the theory questions stand on \u2014 and every item reduces to a machine, a census or a run this lesson has already pinned, tabled and traced. The three favourite costumes, in order of frequency. TRACE-THE-MACHINE: a state diagram is handed over with an input string, and the deliverables are the output tape and the final state \u2014 one print per transition for a Mealy diagram, one per entry for a Moore diagram, and the census is the discipline that catches the dropped and invented symbols. THE MEALY/MOORE DISTINCTION: which form a diagram shows, how many output symbols an input of a given length earns, and what the first symbol of a Moore tape is doing there. THE DELAY REGISTER: the two-state one-step delay, its leading 0, and the state count of its generalizations. Every one of the three is answered by a box, a table or a figure above; every distractor is imported from the wrong register \u2014 the Moore tape missing its head, the Mealy tape carrying an extra print, the delay echoing a bit it has not yet seen. The callout prices all three costumes with the engine\u2019s own numbers; the ladder drills them at levels four and five, and the L6 summits prove the lesson\u2019s two theorems.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The GATE CS costumes, every number engine-pinned',
      text: '(1) TRACE-THE-MACHINE. Given the diagram and the input, write the output tape and the final state \u2014 one output per transition (Mealy) or per state entered (Moore), no more, no fewer. The pinned drills: 1010 on the register gives the tape 0100 and ends in $A$; 1001000 gives 0100101 and ends in $B$ (five 0s, odd); the twin on 1010 gives 00110 \u2014 the initial state\u2019s 0, then 0, 1, 1, 0; the unit delay on 1011 gives 0101. (2) THE MEALY/MOORE DISTINCTION. Arrows labelled with in/out pairs = Mealy, $|\\text{output}| = |\\text{input}|$; output inside the circles = Moore, $|\\text{output}| = |\\text{input}| + 1$. On an input of length 7: a Mealy machine prints 7 symbols, a Moore machine 8 \u2014 and the standing distractors swap the pair or grant the Mealy a leading symbol it does not print. The conversion: Moore into Mealy keeps the states, $g(s, a) = h(f(s, a))$; Mealy into Moore splits into pairs $(s, o)$, at most $|S| \\times |O|$ states. (3) THE DELAY REGISTER. The one-step delay is TWO states with the leading 0 \u2014 1011 gives 0101; the two-step delay is FOUR states \u2014 1011 gives 0010; the general law is $2^k$ states for a $k$-step delay, and the exam prices $k = 1$ and $k = 2$ with the state count as the twist. And the census behind all three: the state-diagram census \u2014 two circles, four arrows, each labelled in / out \u2014 scales to any machine on the paper: one circle per state, one arrow per state\u2013symbol pair.',
    },
    {
      kind: 'para',
      text: 'Name the chapter arc, because the register\u2019s last question is always the placement question \u2014 which lesson owns which machine. Lesson 9.1 owned the strings: grammars, derivations, the Chomsky hierarchy, the balanced world and the $0^n 1^n$ witness, with the grammar\u2013automaton bridge named and left uncrossed. This lesson, 9.2, owns the transducers: the five-part definition with its output function, the Mealy costume with the pinned register and its three runs, the Moore costume with the twin\u2019s 00110, the conversion theorem, the unit delay with its memory wall, the vending machine with the model census, and the honest door \u2014 functions, not languages. Lesson 9.3 owns the recognizers: machines WITHOUT output, with a verdict instead of a tape \u2014 the mod-3 register is pinned there, accepting 0, 11 and 110 and rejecting 1 and 10; Kleene\u2019s theorem completes 9.1\u2019s bridge; the pumping lemma turns this lesson\u2019s pigeonhole into the proof that $0^n 1^n$ is beyond every finite machine; the NFA and the subset construction are named there, on the CS shelf\u2019s ground; and the Turing doorstep closes the arc \u2014 the unbounded tape, named forward to Theory of Computation and Mathematical Logic\u2019s computability chapter, never re-taught here. Digital Logic Design keeps the flip-flop and the sequential circuit; Data Structures keeps the lexer\u2019s doorstep; and this chapter keeps the meeting itself \u2014 the machines, both costumes, the censuses that price them.',
    },
    /* -------------------------------------------------------------- */
    /* quiz — 5 × 5 on the pinned key [0, 1, 3, 4, 4]                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Quiz — the transducers, censused',
      items: [
        {
          q: 'The pinned Mealy register runs on the input 1010. What are the output tape and the final state?',
          options: [
            'Tape 0100, final state A \u2014 the four transitions: 1: A to A out 0, 0: A to B out 1, 1: B to B out 0, 0: B to A out 0',
            'Tape 0011, final state B \u2014 the machine counts 1s, and this input carries two of them, so it ends odd',
            'Tape 0101, final state B \u2014 every 0 prints 1, because 0 is the symbol the register watches',
            'Tape 1000, final state A \u2014 the first output announces the first input symbol, and the rest of the run is silent',
            'Tape 0000, final state B \u2014 the register never fires on an input that ends with an even count of 0s',
          ],
          answer: 0,
          explain: 'The engine ran it before the prose: the 1 is read in A (A to A, out 0); the first 0 is read in A (A to B, out 1 \u2014 the table\u2019s only 1-output, the tipping zero); the second 1 is read in B (B to B, out 0); the second 0 is read in B (B to A, out 0): tape 0100, final state A \u2014 the input\u2019s two 0s leave the count even, so option (a) holds. Option (b) counts 1s \u2014 the register counts 0s, and two 1s would leave it in A anyway. Option (c) makes every 0 print 1, forgetting that a 0 read FROM the odd state returns to even and prints 0 \u2014 the second zero is silent. Option (d) has the machine echo its first input symbol \u2014 outputs are transition answers, not echoes; the unit delay is the echoing machine, and even it leads with 0. Option (e) reports a total silence the table forbids: the first 0 tips the count odd and MUST print 1 \u2014 a tape of 0000 would require the single 1-entry never to fire on an input that reads a 0 from the even state.',
        },
        {
          q: 'The transducer census: on an input string of length 7, how many output symbols does a Mealy machine print, and how many a Moore machine?',
          options: [
            'Mealy 7, Moore 7 \u2014 both forms answer once per input symbol; the census pair is a bookkeeping myth',
            'Mealy 7, Moore 8 \u2014 one print per transition for Mealy; the Moore machine also prints the initial state\u2019s output before reading anything',
            'Mealy 8, Moore 7 \u2014 the Mealy machine prints a leading symbol, and the Moore machine does not',
            'Mealy 7, Moore 14 \u2014 the Moore machine prints once on entry and once on exit of each state, doubling the tape',
            'Mealy 8, Moore 8 \u2014 both print a leading symbol before the first input, then one per input symbol',
          ],
          answer: 1,
          explain: 'The census pair, engine-pinned: the Mealy output function sits on the transitions, so seven input symbols fire seven transitions and print seven symbols; the Moore output function sits on the states, printed on ENTRY \u2014 the start state prints before the first symbol is read, then each of the seven entered states prints: 7 + 1 = 8, so option (b) holds. The witnesses run through the whole lesson: on 1010 the register prints 4 symbols (the tape 0100), the twin 5 (the tape 00110). Option (a) denies the +1 the twin visibly pays. Option (c) swaps the pair \u2014 it is the MOORE form that leads with the initial print. Option (d) invents exit prints \u2014 neither form prints on leaving a state; the Moore +1 comes entirely from the initial entry. Option (e) grants the Mealy machine a leading symbol it does not print \u2014 the Mealy census |output| = |input| is exact, and its first print happens ON the first transition, never before it.',
        },
        {
          q: 'The engine\u2019s third pinned run: 1001000 on the Mealy register. The output tape and the final state?',
          options: [
            'Tape 0100101, final state A \u2014 the run ends even because the input begins with 1',
            'Tape 0100010, final state B \u2014 the 1s land on the even-numbered zeros',
            'Tape 0010010, final state A \u2014 the register answers one step late, like the unit delay',
            'Tape 0100101, final state B \u2014 five 0s, odd; the 1s land on the 1st, 3rd and 5th zeros',
            'Tape 1001000, final state B \u2014 the register copies its input and ends on its parity',
          ],
          answer: 3,
          explain: 'Seven transitions: 1: A to A out 0; the first 0: A to B out 1 (the 1st zero); the second 0: B to A out 0; 1: A to A out 0; the third 0: A to B out 1; the fourth 0: B to A out 0; the fifth 0: A to B out 1 \u2014 tape 0100101, and five 0s leave the count odd, so the machine stops in B: option (d). Option (a) keeps the right tape but the wrong state \u2014 the parity invariant says five 0s end ODD, in B, and the leading 1 of the input has nothing to do with the final parity. Option (b) misplaces the pulses: they land on the ODD-numbered zeros, because the table\u2019s single 1-entry fires only on the transition INTO odd. Option (c) borrows the unit delay\u2019s costume \u2014 the register is a parity counter and answers immediately, never one step late. Option (e) has the machine copy its input \u2014 no two-state register can echo an arbitrary string, and even the unit delay opens with 0, never with the input itself.',
        },
        {
          q: 'The unit-delay register runs on the input 1011. The output tape?',
          options: [
            'Tape 1011 \u2014 the register copies its input, delay and all',
            'Tape 1101 \u2014 the register rotates the input, moving the last bit to the front',
            'Tape 0100 \u2014 the parity register\u2019s answer to this input',
            'Tape 1110 \u2014 the input shifted left, with the last bit repeated at the end',
            'Tape 0101 \u2014 the leading 0 (nothing has arrived), then each input bit echoed one step late',
          ],
          answer: 4,
          explain: 'The delay\u2019s two states remember the previous bit and print that memory on every transition: from state 0 read 1 \u2014 print 0, enter state 1; read 0 \u2014 print 1, enter state 0; read 1 \u2014 print 0, enter state 1; read 1 \u2014 print 1, stay: tape 0101, so option (e) holds. Option (a) is the copy \u2014 no machine can print a bit it has not yet read, and the first output must be the start state\u2019s memory, which is 0. Option (b) is the rotation \u2014 moving the LAST bit to the front would require remembering the entire string, exactly the unbounded memory the section\u2019s wall forbids. Option (c) is the PINNED PARITY REGISTER\u2019s tape on this input (its 1011 run would read 0010 \u2014 and 0100 belongs to 1010), a different machine wearing the wrong badge: on 1011 the parity register prints 0010, not 0100, and never 0101. Option (d) opens with 1 \u2014 but the first output is always the convention 0 (nothing has arrived), never an input bit.',
        },
        {
          q: 'The Moore twin of the pinned register runs on 1010. The output tape?',
          options: [
            'Tape 0100 \u2014 the twin prints exactly what the Mealy register prints; the two forms agree tape for tape',
            'Tape 0011 \u2014 the twin prints nothing until the first 0 arrives, then answers in pairs',
            'Tape 10100 \u2014 five symbols: the initial state\u2019s 1 followed by the Mealy tape 0100',
            'Tape 0000 \u2014 the twin has no transitions that print until it returns to A, and this input never does',
            'Tape 00110 \u2014 the initial state\u2019s 0, then 0, 1, 1, 0: one print per state entered, starting at the start',
          ],
          answer: 4,
          explain: 'The Moore census pays before the first input: print h(A) = 0, the initial state\u2019s own symbol; then read 1 \u2014 re-enter A, print 0; read 0 \u2014 enter B, print 1; read 1 \u2014 stay in B, print 1 again (staying is entering); read 0 \u2014 re-enter A, print 0: tape 00110, the initial 0 then 0, 1, 1, 0, so option (e) holds. Option (a) misses the leading print \u2014 the twin owes FIVE symbols for four inputs, |output| = |input| + 1, never the Mealy\u2019s four. Option (b) invents a silence \u2014 a Moore machine prints on EVERY entry, the start\u2019s included, before a single symbol is read. Option (c) leads with 1 \u2014 the start state is A, whose entry-output is 0; a leading 1 would require starting in B. Option (d) reports an all-silent tape \u2014 but the run enters B twice, and B prints 1 on both entries; the twin\u2019s tape carries the count\u2019s running parity, and this input\u2019s parity changes.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Transducer Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the five parts of a finite-state machine with output, then read the pinned Mealy register\u2019s table entry by entry: name the states with their meanings, the input and output alphabets, the start state, and the single table entry that prints 1.',
            solution: [
              'Split the definition into its five parts: a finite set $S$ of states with a start state $s_0$; an input alphabet $I$; an output alphabet $O$; a transition function $f : S \\times I \\to S$; and an output function $g$ \u2014 on the transitions for the Mealy form, $g : S \\times I \\to O$.',
              'Take the register\u2019s states: $A$ \u2014 an even number of 0s has been seen \u2014 and $B$ \u2014 an odd number; the start is $A$, because the empty string has seen zero 0s and zero is even.',
              'Check the alphabets: input $\\{0, 1\\}$, output $\\{0, 1\\}$ \u2014 the machine reads bits and prints bits.',
              'Now the four entries: $(A, 0)$ gives next state $B$ and output 1; $(A, 1)$ gives $A$ and 0; $(B, 0)$ gives $A$ and 0; $(B, 1)$ gives $B$ and 0.',
              'Hence the single 1-entry is $(A, 0)$ \u2014 a 0 read from the even state: the transition INTO odd, the machine\u2019s only announcement.',
            ],
            answer: 'Five parts: states $S$ with start $s_0$, input alphabet, output alphabet, transition $f : S \\times I \\to S$, output $g : S \\times I \\to O$. The register: $A$ = even 0s (start), $B$ = odd 0s; input $\\{0, 1\\}$, output $\\{0, 1\\}$; entries $(A,0) \\to B$ printing 1, $(A,1) \\to A$ printing 0, $(B,0) \\to A$ printing 0, $(B,1) \\to B$ printing 0 \u2014 the lone 1 sits on the transition into odd.',
          },
          {
            q: 'Trace the pinned register on the inputs 0, 00 and 000 \u2014 final state and output tape each time \u2014 then say in one sentence what the machine computes about its input.',
            solution: [
              'Take 0: start in $A$; the 0 is read: move to $B$ and print 1 \u2014 final state $B$, output tape 1.',
              'Take 00: the first 0 moves $A \\to B$ printing 1; the second 0 moves $B \\to A$ printing 0 \u2014 final state $A$, tape 10.',
              'Take 000: $A \\to B$ printing 1, $B \\to A$ printing 0, $A \\to B$ printing 1 again \u2014 final state $B$, tape 101.',
              'Check the pattern across the three tapes \u2014 1, 10, 101: the 1s sit exactly on the odd-numbered 0s and nothing else ever prints 1.',
              'Hence the sentence: the machine is a parity counter for the symbol 0 that prints 1 exactly on the zeros tipping the count odd \u2014 the 1st, 3rd, 5th, and so on.',
            ],
            answer: '0 gives final state $B$ with tape 1; 00 gives $A$ with tape 10; 000 gives $B$ with tape 101. The machine counts 0s modulo 2 and prints 1 exactly on the odd-numbered 0s.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Trace the pinned register on the new input 0110 \u2014 write out each transition, the output tape, and the final state \u2014 and check the parity invariant at every step.',
            solution: [
              'Take the input 0110 symbol by symbol from the start state $A$ (even \u2014 the empty prefix has seen zero 0s).',
              'Read 0: $A \\to B$, output 1 \u2014 the first 0 tips the count odd; invariant: one 0 seen, state $B$ (odd) \u2014 holds.',
              'Read 1: $B \\to B$, output 0 \u2014 a 1 changes neither the state nor the count; three symbols seen, one 0, still $B$ \u2014 holds.',
              'Read 1: $B \\to B$, output 0 \u2014 unchanged again; still one 0, still $B$ \u2014 holds.',
              'Read 0: $B \\to A$, output 0 \u2014 the second 0 returns the count to even; final state $A$, output tape 1000.',
              'Hence the run: tape 1000, ends $A$ \u2014 two 0s, even \u2014 and the tape\u2019s single 1 landed on the first 0, the only zero read from the even state.',
            ],
            answer: 'Transitions: 0: A \u2192 B out 1; 1: B \u2192 B out 0; 1: B \u2192 B out 0; 0: B \u2192 A out 0. Output tape 1000, final state $A$ \u2014 two 0s, even; the lone 1 sits on the first 0, the only transition into odd.',
            figures: [
              {
                caption: 'Solved on the figure: the new input 0110 walked on the pinned register \u2014 the states $A, B, B, B, A$, the four arrows labelled 0 / 1, 1 / 0, 1 / 0, 0 / 0 with the single 1-output orange on the first 0, and the output tape 1000 beneath \u2014 ending even in $A$ with the parity invariant checked at every step.',
                svg: dm902S1(),
              },
            ],
          },
          {
            q: 'Run the Moore twin on the inputs 110 and 00 \u2014 write each print in order \u2014 then reconcile the tape lengths with the Moore census $|\\text{output}| = |\\text{input}| + 1$.',
            solution: [
              'Take 110 on the twin: the initial print comes first \u2014 $h(A) = 0$ \u2014 so the tape opens 0 before any input is read.',
              'Read 1: $A \\to A$, enter $A$, print 0; read 1: $A \\to A$, enter $A$, print 0; read 0: $A \\to B$, enter $B$, print 1 \u2014 tape 0001, final state $B$.',
              'Check the census: input length 3, output length 4 \u2014 exactly $3 + 1$, the initial print plus one per symbol read.',
              'Take 00: initial print 0; read 0: enter $B$, print 1; read 0: enter $A$, print 0 \u2014 tape 010, final state $A$.',
              'Check again: length 2 in, length 3 out \u2014 $2 + 1$; hence the census holds on both runs, and the extra symbol is always the start state\u2019s own, leading the tape.',
            ],
            answer: '110 gives tape 0001, ends $B$; 00 gives tape 010, ends $A$. Tape lengths 4 and 3 for inputs of 3 and 2 \u2014 $|\\text{output}| = |\\text{input}| + 1$ on both, the +1 the initial state\u2019s print $h(A) = 0$.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Build the unit-delay register\u2019s table from its two states \u2014 \u201clast bit 0\u201d (the start) and \u201clast bit 1\u201d \u2014 then trace it on the new input 0010 and confirm the tape is the input delayed one step with the leading 0.',
            solution: [
              'Split the rule: on reading $b$ from the state that remembers $s$, print $s$ \u2014 the remembered bit \u2014 and move to the state that remembers $b$.',
              'Take the four entries: state 0 on 0: print 0, stay in state 0; state 0 on 1: print 0, move to state 1; state 1 on 0: print 1, move to state 0; state 1 on 1: print 1, stay in state 1.',
              'Trace 0010 from the start state 0: read 0 \u2014 print 0, stay in 0; read 0 \u2014 print 0, stay in 0; read 1 \u2014 print 0, move to 1; read 0 \u2014 print 1, move to 0.',
              'Check the tape: 0001 \u2014 the leading 0 (the start state\u2019s memory), then the first three input bits 0, 0, 1 echoed one step late; the input\u2019s final 0 is still owed at a fifth step the tape does not have.',
              'Hence the census: four inputs, four outputs \u2014 a Mealy machine, $|\\text{output}| = |\\text{input}|$ \u2014 with two states, one bit of memory, exactly one step of look-back.',
            ],
            answer: 'Table: state-0 on 0 \u2192 print 0, stay; state-0 on 1 \u2192 print 0, go to state-1; state-1 on 0 \u2192 print 1, go to state-0; state-1 on 1 \u2192 print 1, stay. On 0010: tape 0001, ends in the state remembering 0 \u2014 the input echoed one step late, leading 0, the last bit still owed.',
          },
          {
            q: 'A new machine, read: three states $P_0$ (count of 1s $\\equiv 0 \\bmod 3$), $P_1$ ($\\equiv 1$), $P_2$ ($\\equiv 2$), start $P_0$; on input 1 the machine advances $P_0 \\to P_1 \\to P_2 \\to P_0$, printing 0, 0, 1 on those transitions; on input 0 it stays put and prints 0. Trace 110111 and say what the machine computes.',
            solution: [
              'Take the table first: $(P_0, 1) \\to P_1$ out 0; $(P_1, 1) \\to P_2$ out 0; $(P_2, 1) \\to P_0$ out 1 \u2014 the single 1-output, on the closing arrow of the cycle; every 0-entry is a self-loop printing 0.',
              'Trace 110111 from $P_0$: 1: $P_0 \\to P_1$, out 0; 1: $P_1 \\to P_2$, out 0; 0: $P_2 \\to P_2$, out 0; 1: $P_2 \\to P_0$, out 1; 1: $P_0 \\to P_1$, out 0; 1: $P_1 \\to P_2$, out 0.',
              'Check the tape: 000100 \u2014 the single 1 fires on the third 1 read, exactly when the count of 1s returns to a multiple of 3.',
              'Read the behaviour: the machine counts 1s modulo 3, ignoring 0s entirely, and prints 1 on every THIRD 1 \u2014 a mod-3 counter as a transducer.',
              'Hence the run\u2019s bookkeeping: tape 000100, final state $P_2$ (five 1s, and $5 \\equiv 2 \\bmod 3$) \u2014 a three-state Mealy machine, three circles and six arrows in the diagram census.',
            ],
            answer: 'On 110111: transitions $P_0 \\to P_1$ (0), $P_1 \\to P_2$ (0), $P_2 \\to P_2$ (0), $P_2 \\to P_0$ (1), $P_0 \\to P_1$ (0), $P_1 \\to P_2$ (0); tape 000100, final state $P_2$. The machine counts 1s mod 3 \u2014 printing 1 on every third 1, ignoring 0s.',
            figures: [
              {
                caption: 'Solved on the figure: the third-1 machine \u2014 the states $P_0, P_1, P_2$ counting 1s modulo 3, the 0-arrows as silent self-loops, the 1-cycle $P_0 \\to P_1 \\to P_2 \\to P_0$ with the single 1-output orange on the closing arrow \u2014 and beneath it the run 110111 written out: tape 000100, ends $P_2$.',
                svg: dm902S2(),
              },
            ],
          },
          {
            q: 'The one-state complementer: a Mealy machine with a single state $S$, input alphabet $\\{0, 1\\}$, output alphabet $\\{0, 1\\}$, entries $(S, 0) \\to S$ out 1 and $(S, 1) \\to S$ out 0. Trace it on 101, explain why ONE state suffices, and name the chapter-8 object it mirrors.',
            solution: [
              'Take the table: both entries keep the machine in $S$; the output is the flipped input \u2014 a 0 prints 1, a 1 prints 0.',
              'Trace 101: read 1: $S \\to S$, out 0; read 0: $S \\to S$, out 1; read 1: $S \\to S$, out 0 \u2014 tape 010, final state $S$.',
              'Check the meaning: the machine computes the bitwise complement \u2014 NOT applied to every symbol of the input \u2014 with no memory at all.',
              'Now why one state suffices: the output at each step depends only on the PRESENT input \u2014 nothing about the past matters, so there is nothing to remember, and the single state \u2014 the empty memory \u2014 is exactly enough.',
              'Hence the mirror: the machine is a NOT gate wearing a machine costume \u2014 the memoryless complementer; every one-state Mealy machine is a gate, and every gate is a one-state Mealy machine with a tape attached.',
            ],
            answer: 'On 101: tape 010, final state $S$. One state suffices because the complement of the present bit needs no past \u2014 the machine is memoryless: a one-state Mealy machine is exactly a gate, the NOT gate of lesson 8.2 with an input tape and an output tape attached.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). The pinned register runs on 111000. Write the output tape and the final state, mark which output positions carry the 1s, and justify the final state by the parity invariant.',
            solution: [
              'Take 111000 from the start state $A$: the three 1s are read first, and every 1-entry prints 0 while leaving the state fixed \u2014 the machine sits in $A$ after them, having seen zero 0s.',
              'Check the 1-half: 1: $A \\to A$ out 0; 1: $A \\to A$ out 0; 1: $A \\to A$ out 0 \u2014 tape so far 000, state still $A$.',
              'Now the 0-half: 0: $A \\to B$ out 1 (the 1st zero); 0: $B \\to A$ out 0 (the 2nd); 0: $A \\to B$ out 1 (the 3rd) \u2014 tape 000101, final state $B$.',
              'Mark the 1-positions: output steps 4 and 6 \u2014 the first and third zeros, the odd-numbered ones, exactly as the output law demands.',
              'Hence the invariant check: three 0s is odd, so the final state is $B$ \u2014 and the tape 000101, with its 1s on the odd-numbered zeros, is the law\u2019s signature on this input.',
            ],
            answer: 'Tape 000101, final state $B$ (three 0s \u2014 odd). The 1s sit at output positions 4 and 6: the 1st and 3rd zeros \u2014 every zero read from the even state prints 1, and this input offers two of them.',
          },
          {
            q: 'Exam-style (GATE CS register). Convert the Moore twin into Mealy form by the rule $g(s, a) = h(f(s, a))$: give the four entries, run the converted machine on 1010, and reconcile its tape with the twin\u2019s by the census pair.',
            solution: [
              'Take the twin\u2019s data: states $A$ (entry-output $h(A) = 0$) and $B$ ($h(B) = 1$), start $A$; transitions $f(A, 0) = B$, $f(A, 1) = A$, $f(B, 0) = A$, $f(B, 1) = B$.',
              'Convert by the rule \u2014 print on the transition what the twin prints on arrival: $g(A, 0) = h(B) = 1$; $g(A, 1) = h(A) = 0$; $g(B, 0) = h(A) = 0$; $g(B, 1) = h(B) = 1$.',
              'Check the converted table against the pinned register\u2019s: three entries agree, and $(B, 1)$ differs \u2014 the conversion prints 1 there, the pinned register 0 \u2014 so this is a new machine, not the register: the twin\u2019s function, in Mealy costume.',
              'Run it on 1010: 1: $A \\to A$, out 0; 0: $A \\to B$, out 1; 1: $B \\to B$, out 1; 0: $B \\to A$, out 0 \u2014 tape 0110, four symbols, ends $A$.',
              'Hence the reconciliation: the twin\u2019s tape on 1010 is 00110 \u2014 five symbols \u2014 and the converted machine\u2019s tape 0110 is exactly the twin\u2019s tape minus its leading symbol: the census pair $|\\text{output}| = |\\text{input}| + 1$ and $|\\text{output}| = |\\text{input}|$ witnessed on one input, with the same states throughout.',
            ],
            answer: 'Converted entries: $g(A,0) = 1$ (to $B$), $g(A,1) = 0$ (to $A$), $g(B,0) = 0$ (to $A$), $g(B,1) = 1$ (to $B$). On 1010: tape 0110, ends $A$ \u2014 exactly the twin\u2019s tape 00110 minus its leading symbol; the twin owes $4 + 1$ prints, the conversion $4$, the same two states doing both jobs.',
          },
          {
            q: 'Exam-style (GATE CS register). A two-step delay register has four states \u2014 $D_{00}, D_{01}, D_{10}, D_{11}$, remembering the last two input bits, with $D_{00}$ the start (nothing reads as 00). From state $D_{xy}$ on input $b$ it prints $x$ \u2014 the bit two steps back \u2014 and moves to $D_{yb}$. Trace 1011 and confirm the tape is the input delayed two steps with two leading 0s.',
            solution: [
              'Take the rule from the start state $D_{00}$: on input $b$, print the FIRST component of the state \u2014 the bit from two steps ago \u2014 and slide the window: the new state keeps the old second component and takes $b$ as its second.',
              'Trace 1011: read 1: from $D_{00}$ print 0, move to $D_{01}$; read 0: from $D_{01}$ print 0, move to $D_{10}$.',
              'Check the middle: read 1: from $D_{10}$ print 1, move to $D_{01}$; read 1: from $D_{01}$ print 0, move to $D_{11}$.',
              'Read the tape: 0010 \u2014 two leading 0s (the two missing previous bits), then 1 and 0, the input\u2019s first two bits surfaced two steps late; the input\u2019s last two bits (1 and 1) are still owed, at steps five and six the tape does not have.',
              'Hence the census: four inputs, four outputs \u2014 a Mealy machine \u2014 and four states $= 2^2$, the delay-family state law: the memory holds exactly the last two bits.',
            ],
            answer: 'Tape 0010, ends in $D_{11}$. The four transitions: 1: $D_{00}$ prints 0 \u2192 $D_{01}$; 0: $D_{01}$ prints 0 \u2192 $D_{10}$; 1: $D_{10}$ prints 1 \u2192 $D_{01}$; 1: $D_{01}$ prints 0 \u2192 $D_{11}$ \u2014 the input echoed two steps late, two leading 0s, the final 11 still owed; four states, the $2^2$ law.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (GATE CS register). Convert the one-state Mealy complementer \u2014 $(S, 0) \\to S$ out 1, $(S, 1) \\to S$ out 0 \u2014 into Moore form: give the states with their entry-outputs and the transition table, run both machines on the input 101, and explain the state blow-up 1 to 3 by the pair construction.',
            solution: [
              'Split the Moore states into pairs (Mealy state, incoming output): the complementer prints 1 when it reads 0 and 0 when it reads 1 \u2014 so the states entered after a 0 and after a 1 print DIFFERENTLY and must be split.',
              'Take the Moore states: $C$ \u2014 the start, chosen to print 0 (the leading symbol); $M_0$ \u2014 entered after reading a 0, so it prints 1; $M_1$ \u2014 entered after reading a 1, so it prints 0.',
              'Build the table: $C$ on 0 goes to $M_0$; $C$ on 1 goes to $M_1$; $M_0$ on 0 goes to $M_0$, on 1 to $M_1$; $M_1$ on 0 goes to $M_0$, on 1 to $M_1$ \u2014 six arrows, three circles, the inputs on the arrows and the outputs in the circles.',
              'Run 101 on the Moore form: print $h(C) = 0$; read 1 \u2014 enter $M_1$, print 0; read 0 \u2014 enter $M_0$, print 1; read 1 \u2014 enter $M_1$, print 0: tape 0010.',
              'Check against the Mealy: tape 010 \u2014 and the Moore tape is the Mealy tape with one leading symbol added, exactly; the blow-up 1 to 3 is the pair construction priced: one state per (state, incoming output) pair actually reached, plus the start convention \u2014 bounded in general by $|S| \\times |O|$.',
            ],
            answer: 'Moore form: $C$ (start, prints 0), $M_0$ (prints 1), $M_1$ (prints 0); $C$ on 0 \u2192 $M_0$, $C$ on 1 \u2192 $M_1$, $M_0$ on 0 \u2192 $M_0$, $M_0$ on 1 \u2192 $M_1$, $M_1$ on 0 \u2192 $M_0$, $M_1$ on 1 \u2192 $M_1$. On 101: the Mealy prints 010, the Moore prints 0010 \u2014 the same tape plus the start\u2019s leading 0. The blow-up 1 to 3: the (state, incoming output) pair construction, at most $|S| \\times |O|$ states plus a start.',
            figures: [
              {
                caption: 'Solved on the figure: the complementer converted \u2014 left, the one-state Mealy form with its two loops 0 / 1 and 1 / 0 (the memoryless bitwise complementer, printing 010 on 101); right, the three-state Moore form $C$ (out 0), $M_0$ (out 1), $M_1$ (out 0) printing 0010 on the same input \u2014 the pair construction\u2019s blow-up witnessed, and the two tapes differing by exactly the one leading symbol.',
                svg: dm902S3(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register). State and prove the delay-family state law: a $k$-step delay register \u2014 out at step $i$ = the input bit at step $i - k$, with $k$ leading 0s \u2014 needs exactly $2^k$ states. Verify the law at $k = 1$ and $k = 2$, and explain why no machine with fewer states can do the job.',
            solution: [
              'Take the construction first: let the states be the possible contents of the window \u2014 the last $k$ bits \u2014 so $2^k$ states suffice: from window $w$ on input $b$, print the oldest bit of $w$ and slide: the new window is the last $k - 1$ bits of $w$ followed by $b$.',
              'Check the witnesses: $k = 1$ \u2014 two states, the unit delay of the lesson, 1011 gives 0101; $k = 2$ \u2014 four states $D_{00}$ to $D_{11}$, 1011 gives 0010 \u2014 the law holds at both storeys.',
              'Now necessity: suppose fewer than $2^k$ states \u2014 then two DIFFERENT windows $w \\neq w\u2019$ share a state, by the pigeonhole principle.',
              'Take the distinguishing continuation: whatever inputs follow, the machine\u2019s next $k$ prints are exactly its current window \u2014 the delay owes the window\u2019s bits before any new input can surface \u2014 so the same state on the same continuation would have to print two different tapes at some step among the first $k$: a deterministic machine cannot.',
              'Hence the count is exact: $2^k$ states, no fewer \u2014 memory is the whole job, and the delay needs all of it; the pigeonhole principle prices every shortcut attempt.',
            ],
            answer: 'Sufficiency: the $2^k$ windows as states, slide and print the oldest bit. Necessity: two windows sharing a state would owe different next-$k$ outputs on the same continuation \u2014 impossible for a deterministic machine, so all $2^k$ windows are distinct states. $k = 1$: two states (1011 \u2192 0101); $k = 2$: four (1011 \u2192 0010); the law $2^k$ is exact.',
          },
          {
            q: 'Exam-style (GATE CS register). Run the pinned Mealy register and its Moore twin on 1001000; show that the twin\u2019s tape minus its leading symbol EQUALS the Mealy tape on this input; then exhibit an input on which the two tapes differ, and name the exact table entry that makes the difference.',
            solution: [
              'Run the Mealy register: the seven transitions of the lesson\u2019s third pinned run \u2014 tape 0100101, final state $B$ (five 0s, odd).',
              'Run the twin: print $h(A) = 0$ first; then one print per state entered: 1: enter $A$, print 0; 0: enter $B$, print 1; 0: enter $A$, print 0; 1: enter $A$, print 0; 0: enter $B$, print 1; 0: enter $A$, print 0; 0: enter $B$, print 1 \u2014 tape 00100101, final state $B$.',
              'Compare: the twin\u2019s tape minus its leading symbol reads 0100101 \u2014 the Mealy tape, symbol for symbol, on THIS input.',
              'Name the reason: the two machines\u2019 output rules agree on every entry except $(B, 1)$ \u2014 the Mealy prints $g(B, 1) = 0$ there, the twin prints $h(B) = 1$ \u2014 and 1001000 never reads a 1 from $B$: both of its 1s arrive while the machine sits in $A$, so the disagreeing entry never fires.',
              'Take the divergent input 1010: its third symbol is a 1 read from $B$ \u2014 the Mealy prints 0 there (tape 0100), the twin prints 1 (tape 00110, whose tail reads 0110) \u2014 the census pair and the entry-level disagreement both visible on one input.',
            ],
            answer: 'Mealy tape 0100101 (ends $B$); twin tape 00100101 (ends $B$) \u2014 equal after the leading symbol, because 1001000 never reads a 1 from $B$. They differ on 1010, whose third symbol is a 1 from $B$: there $g(B,1) = 0$ but $h(B) = 1$, so the Mealy prints 0100 and the twin 00110 (tail 0110).',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research proof. Prove the pinned register\u2019s output law by induction on the input length: on every input string, the output tape carries 1 exactly in the positions of the odd-numbered 0s \u2014 the 1st, 3rd, 5th, and so on \u2014 and 0 everywhere else. Conclude the engine\u2019s three pinned runs as instances.',
            solution: [
              'State the two claims together \u2014 the state invariant and the output law: (I) after any prefix $w$, the machine is in $A$ iff $w$ carries an even number of 0s, and in $B$ iff odd; (O) the $i$-th output symbol is 1 iff the $i$-th input symbol is the $(2j+1)$-th 0 of the input for some $j \\geq 0$.',
              'Base, length 0: the empty run sits in the start state $A$, and the empty string carries zero 0s \u2014 even \u2014 so (I) holds; there are no output positions, so (O) holds vacuously.',
              'Step, part one \u2014 the state: extend the prefix by one symbol. If it is a 1, the entries $(A,1)$ and $(B,1)$ keep the state fixed and add no 0 \u2014 both sides of (I) unchanged. If it is a 0, the entries $(A,0)$ and $(B,0)$ flip the state while the count gains one \u2014 both sides of (I) flip together. Either way (I) survives the extension.',
              'Step, part two \u2014 the output: a 1 is read only through $(A,1)$ or $(B,1)$, both printing 0 \u2014 so positions carrying a 1 in the input never print 1. A 0 read from $B$ (odd before, by (I)) goes to $A$ and prints 0 \u2014 an even-numbered 0, silent. A 0 read from $A$ (even before) goes to $B$ and prints 1 \u2014 and by (I) the count including this 0 is odd, so this 0 is the $(2j+1)$-th for some $j$: exactly the odd-numbered 0s print 1.',
              'Close the induction: (I) and (O) hold at length 0 and survive every one-symbol extension, so both hold for every input length \u2014 the law is proved.',
              'Conclude the instances: 0 \u2014 its single 0 is the 1st, tape 1; 1010 \u2014 the zeros are the 1st and 2nd, tape 0100; 1001000 \u2014 five 0s, so the 1st, 3rd and 5th print, tape 0100101: the engine\u2019s three runs, derived as well as verified.',
            ],
            answer: 'By induction on input length: the state invariant ($A$ iff an even number of 0s) survives every extension, and the output claim rides it \u2014 1s print 0 always; 0s from $B$ print 0 (even-numbered); 0s from $A$ print 1 (odd-numbered, the $(2j+1)$-th). Hence the tape carries 1 exactly on the odd-numbered 0s: 0 \u2192 1, 1010 \u2192 0100, 1001000 \u2192 0100101.',
          },
          {
            q: 'Research proof. Prove the Mealy/Moore equivalence: each form simulates the other with a bounded state change, and the two output tapes differ by at most one leading symbol. Then witness both bounds \u2014 a conversion that keeps the state count, and one that grows it.',
            solution: [
              'Take the objects: a Mealy machine $M = (S, I, O, f, g, s_0)$ and a Moore machine $N = (T, I, O, f\u2019, h, t_0)$, both over the same alphabets.',
              'Moore into Mealy \u2014 the same states: set $T = S$ with $t_0 = s_0$, keep $f\u2019 = f$, and define the transition-output $g\u2019(s, a) = h(f(s, a))$ \u2014 print on the transition exactly what $N$ prints on arriving at $f(s, a)$.',
              'Check the tape: on input $a_1 \\cdots a_m$, the machine $N$ prints $h(t_0)$, then $h$ of each state entered \u2014 $m + 1$ symbols; the conversion prints $g\u2019(s_{i-1}, a_i) = h(f(s_{i-1}, a_i))$ for $i = 1$ to $m$ \u2014 the Moore tape minus its first symbol, symbol for symbol. The state change is the identity: bounded by 1.',
              'Mealy into Moore \u2014 the pairs: let the states be pairs $(s, o)$ \u2014 $s$ the Mealy state, $o$ the output printed on entering it \u2014 with entry-output $h((s, o)) = o$; on input $a$ from $(s, o)$, move to $(f(s, a), g(s, a))$, and choose the start $(s_0, c)$ with any $c \\in O$ as the leading symbol.',
              'Check the tape and the count: the Moore machine prints $c$, then $h$ of each entered pair \u2014 which is, step by step, the Mealy tape \u2014 so the Moore tape is $c$ followed by the Mealy tape; and the pairs number at most $|S| \\times |O|$, a bounded blow-up.',
              'Witness the bounds: the twin\u2019s conversion (the L4 item) keeps the count \u2014 two states in, two states out; the complementer\u2019s conversion (the L5 item) grows it \u2014 one Mealy state becomes three Moore states, $|S| \\times |O| = 1 \\times 2$ plus the start convention. Hence either form simulates the other, the tapes differ by at most the one leading symbol, and the census pair is a convention, not a divide.',
            ],
            answer: 'Moore \u2192 Mealy: the same state set, $g\u2019(s,a) = h(f(s,a))$; the Mealy tape is the Moore tape minus its leading symbol \u2014 state change bounded by 1. Mealy \u2192 Moore: states $(s, o)$ with entry-output $o$, start $(s_0, c)$; at most $|S| \\times |O|$ states, and the Moore tape is $c$ followed by the Mealy tape. Either form simulates the other; the two tapes differ by at most one leading symbol \u2014 the same functions in two costumes.',
          },
        ] },
      ],
    },
    /* -------------------------------------------------------------- */
    /* formula cards + terms                                           */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The Mealy machine',
      latex: 'M = (S, I, O, f, g, s_0): \quad g(s, i) \text{ fires on the transition } f(s, i)',
      note: 'The six-tuple: states S, input alphabet I, output alphabet O, transition function f, OUTPUT function g on the state-input pair, start s0 — output fires on every TRANSITION. The pinned register: S = {A, B}, the odd-0 counter; run 1010 gives outputs 0100 — one output per input symbol, |output| = |input| exactly.',
    },
    {
      kind: 'formula',
      name: 'The Moore machine',
      latex: "M = (S, I, O, f, h, s_0): \quad h(s) \text{ fires on entering } s \implies |\text{output}| = |\text{input}| + 1",
      note: 'The output function h maps STATES to symbols: the machine announces its state on entry — the initial state\u2019s announcement comes first, so the output tape runs one longer than the input. The pinned twin: the same two-state odd-0 register reads 1010 to 00110 (the leading 0 is A\u2019s own announcement). Either form simulates the other — the conversion is bounded and classical (Mealy 1955, Moore 1956).',
    },
    {
      kind: 'formula',
      name: 'The unit delay',
      latex: '\text{out}_t = \text{in}_{t-1}, \qquad \text{out}_1 = 0',
      note: 'The one-bit memory as a machine: each output echoes the PREVIOUS input, the first output a standing 0. The register 1011 gives 0101. One flip-flop\u2019s worth of state suffices — but an unbounded delay would need unbounded state, the finiteness wall 9.3 turns into the pumping lemma.',
    },
    {
      kind: 'formula',
      name: 'The state diagram census',
      latex: '\text{Mealy: one circle per state, one arrow per (state, input) pair, each arrow labelled } i/o',
      note: 'The pinned register\u2019s census: 2 circles, 4 arrows (the complete function demanded — every state, every input has exactly one arrow), each arrow labelled with its input symbol and its output. The Moore diagram moves the output inside the circle (state labels) and leaves the arrows input-only.',
    },
    {
      kind: 'formula',
      name: 'The transducer reading',
      latex: '\text{Mealy: } |\text{out}| = |\text{in}|; \qquad \text{Moore: } |\text{out}| = |\text{in}| + 1',
      note: 'The tape census that separates the two forms on sight: a Mealy machine answers each input symbol with exactly one output; a Moore machine announces its initial state first and then one per transition. Same expressiveness — a Moore machine with n states and m inputs converts to a Mealy machine with n states; the Mealy-to-Moore conversion at most multiplies states by the output alphabet.',
    },
    {
      kind: 'formula',
      name: 'The finiteness wall (the honest limit)',
      latex: 'n \text{ states} \implies \text{after } n{+}1 \text{ symbols some state has repeated}',
      note: 'The pigeonhole law that 9.3 sharpens into the pumping lemma: a machine with n states reading n+1 symbols must revisit a state — the loop it closes is pumpable. Finiteness is the resource and the cage: it makes the machine real (finite hardware, 8.2\u2019s gates) and it caps what the machine can remember (the $0^n 1^n$ wall).',
    },
    {
      kind: 'terms',
      items: [
        { term: 'finite-state machine with output', def: 'A transducer: states, input alphabet, output alphabet, transition function, output function, start state — a string in yields a string out. The machine reads one input symbol per step, moves along its transition function, and emits output; it computes a function from strings to strings, never a verdict (that is 9.3\u2019s recognizer).'},
        { term: 'Mealy machine', def: 'The transition-output form: output fires on every transition, the output function reading the (state, input) pair — the pinned odd-0 register fires 1 exactly on the A-to-B edge (the transition into odd). George Mealy, 1955, Bell Labs. Output tape length equals input tape length, symbol for symbol.'},
        { term: 'Moore machine', def: 'The state-output form: output fires on entering a state, the output function reading the state alone — the twin register announces 0 in A, 1 in B. Edward Moore, 1956. The output tape runs one symbol longer (the initial state\u2019s announcement), and the form is the natural fit for sequential circuit design (Digital Logic Design\u2019s flip-flop outputs).'},
        { term: 'transducer', def: 'The machine-as-function reading: input string to output string, the generalization of 8.2\u2019s combinational circuit (which is the memoryless special case — one state, no memory). The census of the model: vending machines (coins to change), elevators (requests to floors), protocol handlers (packets to packets), traffic controllers (sensors to lights).'},
        { term: 'state diagram', def: 'The machine drawn: one circle per state, one labelled arrow per (state, input) pair — the completeness demanded by the transition function being total. Mealy arrows carry in/out pairs; Moore arrows carry only the input, the output living inside the circle. The double circle (9.3\u2019s acceptance mark) does not appear here — no verdicts, only outputs.'},
        { term: 'the unit delay', def: 'The one-bit-memory application: output the previous input, opening with a standing 0 — 1011 yields 0101. The register shows what finite memory CAN do (echo one step) and previews what it cannot (echo an unbounded history — the pumping lemma\u2019s wall, 9.3\u2019s business).'},
        { term: 'transition function', def: 'The engine\u2019s first table: (state, input symbol) to next state — total on its domain (every pair has exactly one image; no dead ends unless drawn deliberately). The pinned register\u2019s: (A, 0) to B, (A, 1) to A, (B, 0) to A, (B, 1) to B — the four arrows of the census.'},
        { term: 'output function', def: 'The engine\u2019s second table: Mealy\u2019s reads (state, input) and fires on the transition; Moore\u2019s reads the state and fires on entry. The distinction IS the Mealy/Moore distinction — everything else (states, transitions, start) is shared.'},
        { term: 'the vending-machine register', def: 'The textbook Mealy: states as credit levels (0, 5, 10 rupees), inputs as coins, outputs as product/change — the five-rupee-coffee machine is the classical drawing. The register shows the model\u2019s economics: finite states, priced transitions, the exact vending behavior in eight arrows.'},
        { term: 'the finiteness wall', def: 'The pigeonhole shadow over the whole chapter: n states reading n+1 symbols must revisit a state, closing a loop — the loop is the machine\u2019s only memory of its past, and it is a finite resource. 9.3 sharpens this wall into the pumping lemma and prices exactly which languages finite memory can recognize.'},
      ],
    },
  ],
}

/* ------------------------------------------------------------------ */
/* part-dm903.ts — DM RUN 9 seat 9.3 'Finite-State Machines without    */
/* Output and Language Recognition'.  Engine pins (scripts/pins_dm9.py, */
/* dm903 section — 38/38 ALL GREEN) honoured throughout: the pinned    */
/* recognizer — binary strings divisible by 3 (states S0/S1/S2, accept */
/* S0): 0 accepts (0 IS divisible by 3); 1 and 10 reject; 11 accepts   */
/* (3); 110 accepts (6); 111 rejects (7); 1001 accepts (9); the engine */
/* audit — agreement with int(w, 2) % 3 == 0 on every word up to       */
/* length 9 (all 512 words); the empty string accepted (S0: 0 IS       */
/* divisible by 3); the state-diagram census — 3 circles, 6 arrows, 1  */
/* accepting state (double circle); Kleene's theorem named — a        */
/* language is regular exactly when some finite automaton recognizes   */
/* it; the pumping lemma named with the classic witness 0ⁿ1ⁿ (9.1's G1 */
/* derives it, no automaton recognizes it); the NFA named (accepts if */
/* SOME path accepts; the subset construction converts to a DFA); the */
/* minimal-machine census (the mod-3 machine minimal — 3 states, no    */
/* two equivalent, each pair distinguished by some suffix); the dead   */
/* state named (the machine that must track unbounded structure        */
/* cannot close); the Turing doorstep (the unbounded tape recognizes   */
/* exactly the recursively enumerable languages — named forward to     */
/* Theory of Computation and Mathematical Logic's computability        */
/* chapter).                                                          */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the ch-9 register hues; consts named dm903c / f903   */
/* — the cross-seat collision law)                                     */
/* ------------------------------------------------------------------ */
const dm903c = {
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
const f903 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm903 SVG helpers (plain text only — no carets, minus is U+2212;    */
/* the halo variant strokes white BEHIND the glyph via paint-order)    */
/* ------------------------------------------------------------------ */
const dm903Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm903c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f903}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm903Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm903c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f903}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm903c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm903Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm903c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm903Dot = (x: number, y: number, color = dm903c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm903Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm903Badge = (
  x: number, y: number, s: string,
  fill = dm903c.panel, stroke = dm903c.teal, color = dm903c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm903Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm903Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm903Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm903c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm903Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm903Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* state-diagram helpers — circles (accepting = double), self-loops   */
/* drawn as quadratic arcs, paired edge arrows with per side labels   */
/* ------------------------------------------------------------------ */
const dm903State = (
  x: number, y: number, r: number, name: string,
  accept = false, stroke = dm903c.tealInk,
): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${dm903c.white}" fill-opacity="1" stroke="${stroke}" stroke-width="2.4"/>` +
  (accept ? `<circle cx="${x}" cy="${y}" r="${r - 6.5}" fill="none" stroke="${stroke}" stroke-width="2"/>` : '') +
  dm903Txt(x, y + 4.5, name, 14, dm903c.ink, 'middle', '700')

const dm903Loop = (
  cx: number, cy: number, r: number, angDeg: number,
  label: string, color = dm903c.orange,
): string => {
  const a = (angDeg * Math.PI) / 180
  const rl = 16
  const a1 = a - 0.55, a2 = a + 0.55
  const p1x = cx + Math.cos(a1) * r, p1y = cy + Math.sin(a1) * r
  const p2x = cx + Math.cos(a2) * r, p2y = cy + Math.sin(a2) * r
  const qx = cx + Math.cos(a) * (r + 2.1 * rl), qy = cy + Math.sin(a) * (r + 2.1 * rl)
  const path = `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} Q ${qx.toFixed(1)} ${qy.toFixed(1)} ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round"/>`
  const tx = p2x - qx, ty = p2y - qy
  const tl = Math.hypot(tx, ty)
  const ux = tx / tl, uy = ty / tl
  const bxx = p2x - 5 * ux, byy = p2y - 5 * uy
  const h1x = bxx + 4.5 * uy, h1y = byy - 4.5 * ux
  const h2x = bxx - 4.5 * uy, h2y = byy + 4.5 * ux
  const head = `<polygon points="${p2x.toFixed(1)},${p2y.toFixed(1)} ${h1x.toFixed(1)},${h1y.toFixed(1)} ${h2x.toFixed(1)},${h2y.toFixed(1)}" fill="${color}"/>`
  const lx = cx + Math.cos(a) * (r + 2.1 * rl + 13), ly = cy + Math.sin(a) * (r + 2.1 * rl + 13)
  return path + head + dm903Txt(lx, ly + 3.5, label, 11.5, color, 'middle', '700')
}

const dm903EdgeArrow = (
  ax: number, ay: number, bx: number, by: number, r: number, off: number,
  label: string, color = dm903c.orange,
): string => {
  const dx = bx - ax, dy = by - ay
  const len = Math.hypot(dx, dy)
  const ux = dx / len, uy = dy / len
  const px = -uy, py = ux
  const sx = ax + ux * r + px * off, sy = ay + uy * r + py * off
  const ex = bx - ux * r + px * off, ey = by - uy * r + py * off
  const ls = off >= 0 ? 1 : -1
  const lx = (sx + ex) / 2 + px * ls * 13
  const ly = (sy + ey) / 2 + py * ls * 13
  return dm903Arrow(sx, sy, ex, ey, color, 2.2) +
    dm903Txt(lx, ly + 3.5, label, 11.5, color, 'middle', '700')
}

/* ------------------------------------------------------------------ */
/* the pinned registers, computed in code — the mod-3 transition       */
/* table, the run, the value map, the pinned census words, and 9.2's   */
/* A/B machine recalled for the recognizer re-read                     */
/* ------------------------------------------------------------------ */
/** the pinned recognizer's transition table — engine-verified */
const dm903Rec: Record<string, Record<string, string>> = {
  S0: { '0': 'S0', '1': 'S1' },
  S1: { '0': 'S2', '1': 'S0' },
  S2: { '0': 'S1', '1': 'S2' },
}
const dm903States = ['S0', 'S1', 'S2']
const dm903Accepting = ['S0']

/** run any table-driven machine on a word — the run protocol itself */
const dm903RunOn = (
  rec: Record<string, Record<string, string>>, word: string, start: string,
): string => {
  let cur = start
  for (const ch of word) cur = rec[cur][ch]
  return cur
}
const dm903Run = (w: string): string => dm903RunOn(dm903Rec, w, 'S0')
const dm903Val = (w: string): number => (w === '' ? 0 : parseInt(w, 2))
const dm903IsAcc = (w: string): boolean => dm903Accepting.includes(dm903Run(w))

/** the eight pinned census words — ε first, then the engine's list */
const dm903CensusWords = ['', '0', '1', '10', '11', '110', '111', '1001']

/** 9.2's A/B machine (even/odd count of 0s), output tape dropped */
const dm903ABRec: Record<string, Record<string, string>> = {
  A: { '0': 'B', '1': 'A' },
  B: { '0': 'A', '1': 'B' },
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — 9.2's machine re-read as a recognizer: the same   */
/* two circles and four arrows, the output labels dropped, the double  */
/* circle on A — the acceptance question replacing the output          */
/* ------------------------------------------------------------------ */
const dm903F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 20, '9.2\u2019S MACHINE, RE-READ AS A RECOGNIZER — THE OUTPUT TAPE DROPPED, THE VERDICT ADDED', 11.5, dm903c.ink, 'middle', '700'))
  const ax = 220, ay = 150, bx = 540, by = 150, r = 36
  parts.push(dm903State(ax, ay, r, 'A', true, dm903c.tealInk))
  parts.push(dm903State(bx, by, r, 'B', false, dm903c.tealInk))
  parts.push(dm903Arrow(122, 90, ax - 25, ay - 24, dm903c.ink, 2.2))
  parts.push(dm903Txt(112, 80, 'start', 10, dm903c.ink, 'middle', '700'))
  parts.push(dm903Loop(ax, ay, r, -90, '1', dm903c.orange))
  parts.push(dm903Loop(bx, by, r, -90, '1', dm903c.orange))
  parts.push(dm903EdgeArrow(ax, ay, bx, by, r, 14, '0', dm903c.orange))
  parts.push(dm903EdgeArrow(bx, by, ax, ay, r, 14, '0', dm903c.orange))
  parts.push(dm903Txt(ax, ay + 60, 'even number of 0s — the ACCEPTING state', 9.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(bx, by + 60, 'odd number of 0s — reject', 9.5, dm903c.mid, 'middle', '700'))
  // the traced runs, computed by the same run protocol
  const runs: Array<[string, string]> = [
    ['1010', 'accepts — two 0s, an even count'],
    ['1001000', 'rejects — three 0s, an odd count'],
  ]
  runs.forEach((rn, i) => {
    const x = 140 + i * 372
    parts.push(dm903Rect(x - 118, 222, 236, 42, 8, i === 0 ? dm903c.panel2 : dm903c.white, 0.95, i === 0 ? dm903c.amber : dm903c.sep, 1.6))
    parts.push(dm903Txt(x, 239, 'run ' + rn[0] + ' — ends in ' + dm903RunOn(dm903ABRec, rn[0], 'A'), 10, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(x, 256, rn[1], 9, i === 0 ? dm903c.orange : dm903c.red, 'middle', '700'))
  })
  parts.push(dm903Rect(26, 276, 708, 56, 8, dm903c.panel2, 0.9, dm903c.amber, 1.8))
  parts.push(dm903Txt(380, 296, 'the same diagram 9.2 drew — two circles, four arrows, the output labels dropped — with the question changed: not WHAT DOES IT PRINT but WHERE DOES IT END', 8.99, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 315.1, 'the census: every word over {0, 1} now receives a VERDICT — accept when the run ends in the double circle A,', 8.0, dm903c.tealInk, 'middle'),
  dm903Txt(380, 325.6, 'reject when it ends in B — no third answer; and the empty string accepts, for it ends where it starts: in A', 8.0, dm903c.tealInk, 'middle'))
  return dm903Svg(760, 348, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the mod-3 state diagram: 3 circles, 6 arrows, 1    */
/* accepting state (S0 double-circled) — the engine's own table drawn  */
/* ------------------------------------------------------------------ */
const dm903F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 22, 'THE MOD-3 RECOGNIZER — 3 CIRCLES, 6 ARROWS, 1 ACCEPTING STATE', 12.5, dm903c.ink, 'middle', '700'))
  const s0x = 380, s0y = 128, s1x = 185, s1y = 322, s2x = 575, s2y = 322, r = 36
  parts.push(dm903State(s0x, s0y, r, 'S0', true, dm903c.tealInk))
  parts.push(dm903State(s1x, s1y, r, 'S1', false, dm903c.tealInk))
  parts.push(dm903State(s2x, s2y, r, 'S2', false, dm903c.tealInk))
  parts.push(dm903Arrow(258, 56, s0x - 31, s0y - 17, dm903c.ink, 2.2))
  parts.push(dm903Txt(246, 46, 'start', 10, dm903c.ink, 'middle', '700'))
  // the six arrows — each engine-checked against dm903Rec
  parts.push(dm903Loop(s0x, s0y, r, -90, '0', dm903c.orange))
  parts.push(dm903Loop(s2x, s2y, r, -30, '1', dm903c.orange))
  parts.push(dm903EdgeArrow(s0x, s0y, s1x, s1y, r, 15, '1', dm903c.orange))
  parts.push(dm903EdgeArrow(s1x, s1y, s0x, s0y, r, 15, '1', dm903c.orange))
  parts.push(dm903EdgeArrow(s1x, s1y, s2x, s2y, r, 15, '0', dm903c.orange))
  parts.push(dm903EdgeArrow(s2x, s2y, s1x, s1y, r, 15, '0', dm903c.orange))
  parts.push(dm903Txt(452, 110, '\u2261 0 (mod 3) — ACCEPTING', 10, dm903c.orange, 'start', '700'))
  parts.push(dm903Txt(s1x, s1y + 62, '\u2261 1 (mod 3) — reject', 9.5, dm903c.mid, 'middle', '700'))
  parts.push(dm903Txt(s2x, s2y + 62, '\u2261 2 (mod 3) — reject', 9.5, dm903c.mid, 'middle', '700'))
  parts.push(dm903Rect(26, 404, 708, 58, 8, dm903c.panel2, 0.9, dm903c.amber, 1.8))
  parts.push(dm903Txt(380, 424, 'the census: 3 circles, 6 arrows, 1 accepting state — S0 drawn as the DOUBLE circle — and every state owns exactly one arrow per symbol: the map is complete, the machine never stalls', 8.0, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 445, 'the empty string: its run has no steps and ends where it begins — in S0 — so ε IS accepted: its value is 0, and 0 IS divisible by 3', 9.5, dm903c.tealInk, 'middle'))
  return dm903Svg(760, 474, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the doubling-rule panel: why reading a bit maps    */
/* mod 3 as it does — value update 2v + b, residue update (2r+b) mod 3, */
/* the six cells, and the walk on 1001                                  */
/* ------------------------------------------------------------------ */
const dm903F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 18, 'THE DOUBLING RULE — READING A BIT DOUBLES THE VALUE AND ADDS THE BIT', 12, dm903c.ink, 'middle', '700'))
  // left panel — the update and the six cells
  parts.push(dm903Rect(26, 38, 430, 272, 10, dm903c.panel, 0.4, dm903c.sep, 1.6))
  parts.push(dm903Txt(241, 58, 'THE UPDATE, ON THE VALUE', 10.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(241, 78, 'append bit b to a numeral of value v:', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Rect(146, 88, 190, 26, 6, dm903c.white, 1, dm903c.green, 1.8))
  parts.push(dm903Txt(241, 106, 'new value = 2v + b', 11.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(241, 130, '101 = 5; append 1: 1011 = 11 = 2 \u00d7 5 + 1', 9.5, dm903c.mid, 'middle', '700'))
  parts.push(dm903Txt(241, 152, 'and on the residue r = v mod 3:', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(120, 174, 'from state', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(250, 174, 'read 0', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(376, 174, 'read 1', 9, dm903c.tealInk, 'middle', '700'))
  for (let r = 0; r < 3; r++) {
    const y = 196 + r * 36
    parts.push(dm903Txt(120, y + 4, 'S' + r + ' (r = ' + r + ')', 9.5, dm903c.ink, 'middle', '700'))
    for (let b = 0; b < 2; b++) {
      const val = 2 * r + b
      const res = val % 3
      const cell = '2 \u00d7 ' + r + ' + ' + b + ' = ' + val + ' \u2261 ' + res + ' \u2192 S' + res
      const hot = res === 0
      parts.push(dm903Rect(b === 0 ? 176 : 306, y - 12, 148, 25, 5, hot ? dm903c.panel2 : dm903c.white, 0.95, hot ? dm903c.amber : dm903c.sep, 1.2))
      parts.push(dm903Txt(b === 0 ? 250 : 380, y + 4, cell, 8.6, hot ? dm903c.orange : dm903c.ink, 'middle', '700'))
    }
  }
  // right panel — the walk on 1001, computed
  parts.push(dm903Rect(470, 38, 264, 272, 10, dm903c.white, 0.9, dm903c.sep, 1.6))
  parts.push(dm903Txt(602, 58, 'THE WALK ON 1001', 10.5, dm903c.tealInk, 'middle', '700'))
  const word = '1001'
  parts.push(dm903Txt(516, 80, 'prefix', 8.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(590, 80, 'value', 8.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(654, 80, 'mod 3', 8.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(710, 80, 'state', 8.5, dm903c.tealInk, 'middle', '700'))
  for (let k = 0; k <= word.length; k++) {
    const pre = word.slice(0, k)
    const v = dm903Val(pre)
    const y = 100 + k * 32
    const acc = k === word.length
    if (acc) parts.push(dm903Rect(478, y - 13, 248, 27, 5, dm903c.panel2, 0.95, dm903c.amber, 1.8))
    else parts.push(dm903Rect(478, y - 13, 248, 27, 5, k % 2 === 0 ? dm903c.panel : dm903c.white, 0.8, dm903c.sep, 1))
    parts.push(dm903Txt(516, y + 4, k === 0 ? '\u03b5' : pre, 10, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(590, y + 4, String(v), 10, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(654, y + 4, String(v % 3), 10, dm903c.mid, 'middle', '700'))
    parts.push(dm903Txt(710, y + 4, dm903Run(pre), 10, acc ? dm903c.orange : dm903c.ink, 'middle', '700'))
  }
  parts.push(dm903Txt(602, 292, 'the state is always the value mod 3', 8.8, dm903c.mid, 'middle', '700'))
  // census strip
  parts.push(dm903Rect(26, 322, 708, 46, 8, dm903c.panel2, 0.9, dm903c.amber, 1.8))
  parts.push(dm903Txt(380, 342, 'reading a bit b transforms the value v into 2v + b — the old bits shift one place left, the new bit rides in at the units place — so the residue r becomes (2r + b) mod 3', 9.02, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 360, 'six cells of arithmetic ARE the machine\u2019s six arrows — nothing was memorized: the transition table is the doubling rule worn as a diagram', 9.5, dm903c.tealInk, 'middle'))
  return dm903Svg(760, 380, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the accept/reject census table: the eight pinned   */
/* words with their lengths, values, final states and verdicts         */
/* ------------------------------------------------------------------ */
const dm903F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 18, 'THE ACCEPT/REJECT CENSUS — THE EIGHT PINNED WORDS AND THEIR FINAL STATES', 12, dm903c.ink, 'middle', '700'))
  parts.push(dm903Rect(26, 34, 708, 26, 6, dm903c.tealInk, 0.12, dm903c.tealInk, 1.3))
  parts.push(dm903Txt(90, 51, 'WORD', 9.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(230, 51, 'LENGTH', 9.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(350, 51, 'VALUE (DECIMAL)', 9.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(490, 51, 'FINAL STATE', 9.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(630, 51, 'VERDICT', 9.5, dm903c.tealInk, 'middle', '700'))
  dm903CensusWords.forEach((w, i) => {
    const y = 64 + i * 36
    const acc = dm903IsAcc(w)
    if (acc) parts.push(dm903Rect(28, y, 704, 34, 5, dm903c.panel2, 0.95, dm903c.amber, 1.8))
    else parts.push(dm903Rect(28, y, 704, 34, 5, i % 2 === 0 ? dm903c.white : dm903c.panel, 0.9, dm903c.sep, 1.1))
    parts.push(dm903Txt(90, y + 21, w === '' ? '\u03b5 (the empty string)' : w, 11, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(230, y + 21, String(w.length), 10, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(350, y + 21, String(dm903Val(w)), 10, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(490, y + 21, dm903Run(w) + (acc ? ' — accepting' : ''), 10, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(630, y + 21, acc ? 'ACCEPT' : 'reject', 10.5, acc ? dm903c.orange : dm903c.red, 'middle', '700'))
  })
  parts.push(dm903Rect(26, 360, 708, 56, 8, dm903c.panel2, 0.9, dm903c.amber, 1.8))
  parts.push(dm903Txt(380, 380, 'accepts: \u03b5 and 0 (0 IS divisible by 3), 11 (3), 110 (6), 1001 (9) — every accepted value is a multiple of 3, every multiple of the census IS accepted', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 400, 'rejects: 1 (1), 10 (2), 111 (7) — final states S1, S2, S1, none accepting — and every verdict is one fact: the final state is or is not the double circle S0', 9.5, dm903c.tealInk, 'middle'))
  return dm903Svg(760, 424, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the 512-word engine audit, summarized: the          */
/* per-length census computed, the totals, and the agreement line      */
/* ------------------------------------------------------------------ */
const dm903F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 18, 'THE ENGINE AUDIT — ALL 512 WORDS UP TO LENGTH 9, MACHINE AGAINST ARITHMETIC', 11.5, dm903c.ink, 'middle', '700'))
  // left panel — the per-length census, computed
  parts.push(dm903Rect(26, 38, 400, 330, 10, dm903c.panel, 0.4, dm903c.sep, 1.6))
  parts.push(dm903Txt(226, 58, 'THE PER-LENGTH CENSUS, COMPUTED', 10.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(90, 82, 'length', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(190, 82, 'words', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(296, 82, 'accepted', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(376, 82, 'rejected', 9, dm903c.tealInk, 'middle', '700'))
  let totN = 0, totA = 0
  for (let L = 1; L <= 9; L++) {
    let n = 0, a = 0
    for (let i = 0; i < 512; i++) {
      const w = i.toString(2)
      if (w.length !== L) continue
      n++
      if (dm903IsAcc(w)) a++
    }
    totN += n
    totA += a
    const y = 100 + (L - 1) * 28
    parts.push(dm903Rect(38, y - 12, 376, 25, 5, L % 2 === 0 ? dm903c.white : dm903c.panel, 0.9, dm903c.sep, 1))
    parts.push(dm903Txt(90, y + 4, String(L), 10, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(190, y + 4, String(n), 10, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(296, y + 4, String(a), 10, dm903c.green, 'middle', '700'))
    parts.push(dm903Txt(376, y + 4, String(n - a), 10, dm903c.red, 'middle', '700'))
  }
  // right panel — the totals
  parts.push(dm903Rect(446, 38, 288, 330, 10, dm903c.white, 0.9, dm903c.sep, 1.6))
  parts.push(dm903Txt(590, 58, 'THE TOTALS', 10.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Rect(462, 72, 256, 36, 7, dm903c.panel, 1, dm903c.green, 1.8))
  parts.push(dm903Txt(590, 95, totN + ' words — every word up to length 9', 10.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(590, 128, 'the 512 binary numerals from 0', 9.5, dm903c.mid, 'middle'))
  parts.push(dm903Txt(590, 144, 'to 111111111 — lengths 1 through 9', 9.5, dm903c.mid, 'middle'))
  parts.push(dm903Txt(590, 176, totA + ' accepted \u00b7 ' + (totN - totA) + ' rejected', 11, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(590, 194, 'the accepts are exactly the values', 9.5, dm903c.mid, 'middle'))
  parts.push(dm903Txt(590, 210, 'that int(w, 2) % 3 == 0 certifies', 9.5, dm903c.mid, 'middle'))
  parts.push(dm903Rect(462, 226, 256, 40, 7, dm903c.panel2, 0.95, dm903c.amber, 1.8))
  parts.push(dm903Txt(590, 242, 'agreement: 512 of 512', 11, dm903c.orange, 'middle', '700'))
  parts.push(dm903Txt(590, 258, 'zero disagreements — the audit is total', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(590, 292, '\u03b5 is in the census — accepted,', 9.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(590, 308, 'for its value is 0 and 0 IS divisible', 9.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(590, 324, 'by 3: S0\u2019s double circle is earned', 9.5, dm903c.tealInk, 'middle', '700'))
  // census strip
  parts.push(dm903Rect(26, 380, 708, 46, 8, dm903c.panel2, 0.9, dm903c.amber, 1.8))
  parts.push(dm903Txt(380, 400.1, 'the engine wrote out the 512 binary numerals from 0 to 111111111 — every word up to length 9 — ran each through', 8.0, dm903c.ink, 'middle', '700'),
  dm903Txt(380, 410.6, 'the machine and through the arithmetic, and the recognizer agreed with int(w, 2) % 3 == 0 on every one', 8.0, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 418, '512 checks, 512 agreements — and the L6 proof explains why the census could never have failed: the state is always the value mod 3, so agreement is a theorem, not a lucky sample', 8.13, dm903c.tealInk, 'middle'))
  return dm903Svg(760, 438, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the closure constructions: union as the product    */
/* machine (both at once), complement as the swapped accepting set —   */
/* drawn on the pinned machine for the complement side                 */
/* ------------------------------------------------------------------ */
const dm903F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 18, 'THE CLOSURE CENSUS — UNION AND COMPLEMENT, ONE-LINE CONSTRUCTIONS', 12, dm903c.ink, 'middle', '700'))
  // left panel — union via the product machine
  parts.push(dm903Rect(26, 40, 352, 282, 10, dm903c.panel, 0.4, dm903c.sep, 1.6))
  parts.push(dm903Txt(202, 60, 'UNION — RUN BOTH MACHINES AT ONCE', 10.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(202, 76, 'M\u2081 — any regular machine, states p:', 8.5, dm903c.mid, 'middle', '700'))
  const p1 = [[74, 100], [136, 100], [198, 100], [260, 100]]
  p1.forEach((c, i) => {
    parts.push(dm903State(c[0], c[1], 14, 'p' + i, i === 2 || i === 3))
    if (i < 3) parts.push(dm903Arrow(c[0] + 15, c[1], c[0] + 45, c[1], dm903c.teal, 1.6))
  })
  parts.push(dm903Txt(202, 134, 'M\u2082 — any regular machine, states q:', 8.5, dm903c.mid, 'middle', '700'))
  const q1 = [[96, 158], [158, 158], [220, 158], [282, 158]]
  q1.forEach((c, i) => {
    parts.push(dm903State(c[0], c[1], 14, 'q' + i, i === 1))
    if (i < 3) parts.push(dm903Arrow(c[0] + 15, c[1], c[0] + 45, c[1], dm903c.teal, 1.6))
  })
  parts.push(dm903Arrow(202, 184, 202, 204, dm903c.orange, 2.2))
  parts.push(dm903Txt(202, 224, 'the pair (p, q) — ONE state of the product machine', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Rect(46, 236, 312, 30, 7, dm903c.panel2, 0.95, dm903c.amber, 1.8))
  parts.push(dm903Txt(202, 256, 'accept when p \u2208 A\u2081 OR q \u2208 A\u2082', 10.5, dm903c.orange, 'middle', '700'))
  parts.push(dm903Txt(202, 286, 'at most |S\u2081| \u00d7 |S\u2082| states — finite \u00d7 finite is finite', 8.5, dm903c.mid, 'middle', '700'))
  // right panel — complement by swapping the accepting set
  parts.push(dm903Rect(398, 40, 336, 282, 10, dm903c.white, 0.9, dm903c.sep, 1.6))
  parts.push(dm903Txt(604, 60, 'COMPLEMENT — SWAP THE DOUBLE CIRCLES', 10.5, dm903c.tealInk, 'middle', '700'))
  const c0x = 470, c0y = 128, c1x = 662, c1y = 128, c2x = 566, c2y = 236, rr = 24
  parts.push(dm903State(c0x, c0y, rr, 'S0', false, dm903c.tealInk))
  parts.push(dm903State(c1x, c1y, rr, 'S1', true, dm903c.tealInk))
  parts.push(dm903State(c2x, c2y, rr, 'S2', true, dm903c.tealInk))
  parts.push(dm903Loop(c0x, c0y, rr, -90, '0', dm903c.orange))
  parts.push(dm903Loop(c2x, c2y, rr, 30, '1', dm903c.orange))
  parts.push(dm903EdgeArrow(c0x, c0y, c1x, c1y, rr, 11, '1', dm903c.orange))
  parts.push(dm903EdgeArrow(c1x, c1y, c0x, c0y, rr, 11, '1', dm903c.orange))
  parts.push(dm903EdgeArrow(c1x, c1y, c2x, c2y, rr, 11, '0', dm903c.orange))
  parts.push(dm903EdgeArrow(c2x, c2y, c1x, c1y, rr, 11, '0', dm903c.orange))
  parts.push(dm903Txt(566, 288, 'A = {S1, S2} — accepts exactly the strings NOT divisible by 3', 9, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(566, 306, 'same states, same six arrows, one flipped set', 8.5, dm903c.mid, 'middle', '700'))
  // census strip
  parts.push(dm903Rect(26, 336, 708, 46, 8, dm903c.panel2, 0.9, dm903c.amber, 1.8))
  parts.push(dm903Txt(380, 356.1, 'union: the product machine, both at once · complement: swap A with S − A · intersection: the product', 8.0, dm903c.ink, 'middle', '700'),
  dm903Txt(380, 366.6, 'with BOTH accepting, or De Morgan — L₁ ∩ L₂ = complement of (complement of L₁ ∪ complement of L₂)', 8.0, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 374, 'each construction is ONE LINE, and each stays finite — the regular languages are CLOSED under union, complement and intersection', 9.5, dm903c.tealInk, 'middle'))
  return dm903Svg(760, 394, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the NFA for strings ending in 01 (some-path        */
/* acceptance) and the subset construction converting it to a DFA       */
/* ------------------------------------------------------------------ */
const dm903Nfa: Record<string, Record<string, string[]>> = {
  q0: { '0': ['q0', 'q1'], '1': ['q0'] },
  q1: { '0': [], '1': ['q2'] },
  q2: { '0': [], '1': [] },
}
const dm903NfaStep = (set: string[], ch: string): string[] => {
  const nxt = new Set<string>()
  for (const s of set) for (const t of dm903Nfa[s][ch]) nxt.add(t)
  return [...nxt].sort()
}
const dm903NfaRun = (w: string): string[] => {
  let cur = ['q0']
  for (const ch of w) cur = dm903NfaStep(cur, ch)
  return cur
}

const dm903F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 18, 'THE NFA — ACCEPTS IF SOME PATH ACCEPTS — AND THE SUBSET CONSTRUCTION', 11.5, dm903c.ink, 'middle', '700'))
  // left panel — the NFA
  parts.push(dm903Rect(26, 38, 396, 300, 10, dm903c.panel, 0.4, dm903c.sep, 1.6))
  parts.push(dm903Txt(224, 58, 'THE NFA FOR STRINGS ENDING IN 01', 10.5, dm903c.tealInk, 'middle', '700'))
  const qx = [104, 240, 368], qy = 168, qr = 26
  parts.push(dm903State(qx[0], qy, qr, 'q0', false, dm903c.tealInk))
  parts.push(dm903State(qx[1], qy, qr, 'q1', false, dm903c.tealInk))
  parts.push(dm903State(qx[2], qy, qr, 'q2', true, dm903c.tealInk))
  parts.push(dm903Arrow(40, 128, qx[0] - 19, qy - 18, dm903c.ink, 2.2))
  parts.push(dm903Txt(34, 118, 'start', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Loop(qx[0], qy, qr, -90, '0, 1', dm903c.orange))
  parts.push(dm903EdgeArrow(qx[0], qy, qx[1], qy, qr, 10, '0', dm903c.orange))
  parts.push(dm903EdgeArrow(qx[1], qy, qx[2], qy, qr, 10, '1', dm903c.orange))
  parts.push(dm903Txt(224, 232, 'on 0 from q0: the loop AND the advance — the machine takes BOTH', 8.6, dm903c.amber, 'middle', '700'))
  parts.push(dm903Txt(224, 246, 'it does not choose: every branch is explored, and the word', 8.6, dm903c.mid, 'middle'))
  parts.push(dm903Txt(224, 259, 'is accepted when SOME branch ends in the double circle q2', 8.6, dm903c.mid, 'middle'))
  // the two runs, computed by the set-run
  const runs: Array<[string, string]> = [['1001', 'ends in 01 — ACCEPT'], ['11', 'no path reaches q2 — reject']]
  runs.forEach((rn, i) => {
    const y = 280 + i * 26
    const set = dm903NfaRun(rn[0])
    parts.push(dm903Rect(40, y - 12, 368, 23, 5, i === 0 ? dm903c.panel2 : dm903c.white, 0.95, i === 0 ? dm903c.amber : dm903c.sep, 1.4))
    parts.push(dm903Txt(224, y + 3, 'run ' + rn[0] + ': the reachable set ends ' + '{' + set.join(', ') + '}' + ' — ' + rn[1], 8.4, i === 0 ? dm903c.orange : dm903c.red, 'middle', '700'))
  })
  // right panel — the subset construction, computed
  parts.push(dm903Rect(442, 38, 292, 300, 10, dm903c.white, 0.9, dm903c.sep, 1.6))
  parts.push(dm903Txt(588, 58, 'THE SUBSET CONSTRUCTION, COMPUTED', 10, dm903c.tealInk, 'middle', '700'))
  const sets: string[][] = [['q0'], ['q0', 'q1'], ['q0', 'q2']]
  const show = (s: string[]): string => '{' + s.join(', ') + '}'
  parts.push(dm903Txt(488, 82, 'state', 8.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(588, 82, 'on 0', 8.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(678, 82, 'on 1', 8.5, dm903c.tealInk, 'middle', '700'))
  sets.forEach((s, i) => {
    const y = 100 + i * 46
    const acc = s.includes('q2')
    if (acc) parts.push(dm903Rect(450, y - 13, 276, 40, 6, dm903c.panel2, 0.95, dm903c.amber, 1.8))
    else parts.push(dm903Rect(450, y - 13, 276, 40, 6, i % 2 === 0 ? dm903c.white : dm903c.panel, 0.9, dm903c.sep, 1))
    parts.push(dm903Txt(488, y + 4, show(s), 9, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(588, y + 4, show(dm903NfaStep(s, '0')), 9, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(678, y + 4, show(dm903NfaStep(s, '1')), 9, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(488, y + 16, '', 8, dm903c.mid, 'middle'))
    parts.push(dm903Txt(588, y + 18, acc ? 'ACCEPTING — contains q2' : 'not accepting', 7.8, acc ? dm903c.orange : dm903c.mid, 'middle', '700'))
  })
  parts.push(dm903Txt(588, 258, 'three reachable subsets — the DFA', 9, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(588, 272, 'has three states; the construction', 9, dm903c.mid, 'middle'))
  parts.push(dm903Txt(588, 286, 'allows 2 to the n — 8 — three reached', 9, dm903c.mid, 'middle'))
  parts.push(dm903Txt(588, 310, 'same language: strings ending in 01', 8.8, dm903c.green, 'middle', '700'))
  // census strip
  parts.push(dm903Rect(26, 352, 708, 46, 8, dm903c.panel2, 0.9, dm903c.amber, 1.8))
  parts.push(dm903Txt(380, 372, 'the NFA is easier to DESIGN — guess and check — and the DFA is easier to RUN: the subset construction converts any NFA into a DFA whose states are SETS of NFA states', 8.55, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 390.1, 'the two models recognize EXACTLY the same languages — nondeterminism buys no new language, only', 8.0, dm903c.tealInk, 'middle'),
  dm903Txt(380, 400.6, 'shorter designs — and the depth belongs to the CS shelf’s Theory of Computation, named forward', 8.0, dm903c.tealInk, 'middle'))
  return dm903Svg(760, 410, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the minimal-machine census: the three pairs, each   */
/* distinguished by a suffix — computed by running the suffixes         */
/* ------------------------------------------------------------------ */
const dm903F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 18, 'THE MINIMAL-MACHINE CENSUS — EACH PAIR DISTINGUISHED BY A SUFFIX', 12, dm903c.ink, 'middle', '700'))
  const pairs: Array<[string, string, string]> = [
    ['S0', 'S1', '0'],
    ['S0', 'S2', '0'],
    ['S1', 'S2', '1'],
  ]
  parts.push(dm903Rect(26, 36, 492, 208, 10, dm903c.panel, 0.4, dm903c.sep, 1.6))
  parts.push(dm903Txt(272, 56, 'THE PAIRWISE SUFFIX WITNESS, COMPUTED', 10.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(88, 80, 'pair', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(184, 80, 'suffix', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(316, 80, 'from the first', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(452, 80, 'from the second', 9, dm903c.tealInk, 'middle', '700'))
  pairs.forEach((p, i) => {
    const a = dm903RunOn(dm903Rec, p[2], p[0])
    const b = dm903RunOn(dm903Rec, p[2], p[1])
    const av = dm903Accepting.includes(a)
    const bv = dm903Accepting.includes(b)
    const y = 100 + i * 44
    parts.push(dm903Rect(36, y - 13, 472, 38, 6, dm903c.panel2, 0.95, dm903c.amber, 1.6))
    parts.push(dm903Txt(88, y + 4, '(' + p[0] + ', ' + p[1] + ')', 10, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(184, y + 4, p[2], 11, dm903c.orange, 'middle', '700'))
    parts.push(dm903Txt(316, y + 4, p[0] + ' \u2192 ' + a + (av ? ' — ACCEPT' : ' — reject'), 9.5, av ? dm903c.green : dm903c.red, 'middle', '700'))
    parts.push(dm903Txt(452, y + 4, p[1] + ' \u2192 ' + b + (bv ? ' — ACCEPT' : ' — reject'), 9.5, bv ? dm903c.green : dm903c.red, 'middle', '700'))
    parts.push(dm903Txt(272, y + 28, 'the same suffix, two different verdicts — the states are NOT equivalent', 8.2, dm903c.mid, 'middle'))
  })
  // right panel — the meaning
  parts.push(dm903Rect(534, 36, 200, 208, 10, dm903c.white, 0.9, dm903c.sep, 1.6))
  parts.push(dm903Txt(634, 58, 'THE MEANING', 10.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(634, 84, 'EQUIVALENT states:', 9, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(634, 99, 'no suffix separates', 8.6, dm903c.mid, 'middle'))
  parts.push(dm903Txt(634, 113, 'them — merge them', 8.6, dm903c.mid, 'middle'))
  parts.push(dm903Txt(634, 140, 'DISTINGUISHABLE states:', 9, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(634, 155, 'some suffix does', 8.6, dm903c.mid, 'middle'))
  parts.push(dm903Txt(634, 169, 'separate them —', 8.6, dm903c.mid, 'middle'))
  parts.push(dm903Txt(634, 183, 'keep both', 8.6, dm903c.mid, 'middle'))
  parts.push(dm903Rect(546, 196, 176, 34, 6, dm903c.panel2, 0.95, dm903c.amber, 1.8))
  parts.push(dm903Txt(634, 212, 'here: no two equivalent', 9, dm903c.orange, 'middle', '700'))
  parts.push(dm903Txt(634, 226, '3 states is the census — MINIMAL', 9, dm903c.orange, 'middle', '700'))
  // census strip
  parts.push(dm903Rect(26, 258, 708, 46, 8, dm903c.panel2, 0.9, dm903c.amber, 1.8))
  parts.push(dm903Txt(380, 278, 'three states, no two equivalent, each pair distinguished by a suffix of length 1 — the mod-3 machine is MINIMAL: merging any two would break the suffix witness and change the language', 8.0, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 296, 'the method — distinguish every pair, merge the indistinguishable, keep the survivors — is machine minimization; the theorem behind it (Myhill\u2013Nerode) is the CS shelf\u2019s register, named forward', 8.0, dm903c.tealInk, 'middle'))
  return dm903Svg(760, 314, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — the pumping-lemma panel: the revisited state, the   */
/* pumpable loop, and the pumped family — every variant accepted        */
/* ------------------------------------------------------------------ */
const dm903F9 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 18, 'THE PUMPING LEMMA — A LONG ENOUGH ACCEPTED WORD REVISITS A STATE, AND THE LOOP PUMPS', 11.5, dm903c.ink, 'middle', '700'))
  // the state path — q0..q7, with q2 = q5 the revisit
  const n = 8
  const stx = (i: number): number => 60 + i * 92
  const sty = 100
  const labels = ['q0', 'q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7']
  for (let i = 0; i < n; i++) {
    const repeat = i === 2 || i === 5
    parts.push(dm903State(stx(i), sty, 17, labels[i], false, repeat ? dm903c.amber : dm903c.tealInk))
    if (i < n - 1) parts.push(dm903Arrow(stx(i) + 18, sty, stx(i + 1) - 18, sty, dm903c.teal, 1.6))
  }
  // the revisit arc — the same state, revisited
  parts.push(`<path d="M ${stx(2)} ${sty - 26} Q ${(stx(2) + stx(5)) / 2} ${sty - 74} ${stx(5)} ${sty - 26}" fill="none" stroke="${dm903c.amber}" stroke-width="2.2" stroke-dasharray="6 4" stroke-linecap="round"/>`)
  parts.push(dm903Txt(380, 42, 'the loop y — the SAME state, revisited', 10.5, dm903c.amber, 'middle', '700'))
  parts.push(dm903Halo(stx(2), sty - 34, 'state q2', 9, dm903c.amber, 'middle', '700'))
  parts.push(dm903Halo(stx(5), sty - 34, 'state q2 again', 9, dm903c.amber, 'middle', '700'))
  // the brackets — x, y, z
  parts.push(dm903Line(60, 134, stx(2), 134, dm903c.tealInk, 1.8))
  parts.push(dm903Line(stx(2), 134, stx(5), 134, dm903c.amber, 2.6))
  parts.push(dm903Line(stx(5), 134, 704, 134, dm903c.tealInk, 1.8))
  parts.push(dm903Line(60, 128, 60, 140, dm903c.tealInk, 1.8))
  parts.push(dm903Line(704, 128, 704, 140, dm903c.tealInk, 1.8))
  parts.push(dm903Txt(150, 156, 'x — before the loop', 9.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(382, 156, 'y — the loop, at least one symbol', 9.5, dm903c.amber, 'middle', '700'))
  parts.push(dm903Txt(612, 156, 'z — after the loop', 9.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(380, 184, 'p states on the board, a word of length at least p — some state repeats along the run (pigeonhole), and the repeat closes a loop', 9.5, dm903c.ink, 'middle', '700'))
  // the pumped family — computed widths
  const unit = 26
  const bx = 120
  const fam: Array<[number, string]> = [
    [0, 'xz — the loop CUT OUT — still in L'],
    [1, 'xyz — the word itself'],
    [2, 'xyyz — the loop TWICE — still in L'],
    [3, 'xyyyz — the loop three times — in L'],
  ]
  fam.forEach((f, i) => {
    const y = 216 + i * 42
    const wX = 3 * unit, wY = f[0] * unit, wZ = 2 * unit
    parts.push(dm903Rect(bx, y, wX, 20, 4, dm903c.teal, 0.25, dm903c.tealInk, 1.6))
    for (let k = 0; k < f[0]; k++) {
      parts.push(dm903Rect(bx + wX + k * unit, y, unit, 20, 4, dm903c.panel2, 0.95, dm903c.amber, 1.8))
    }
    parts.push(dm903Rect(bx + wX + wY, y, wZ, 20, 4, dm903c.teal, 0.25, dm903c.tealInk, 1.6))
    parts.push(dm903Txt(76, y + 14, 'i = ' + f[0], 10, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(bx + wX + wY + wZ + 16, y + 14, '\u2208 L', 11, dm903c.green, 'start', '700'))
    parts.push(dm903Txt(bx + wX + wY + wZ + 56, y + 14, f[1], 8.8, dm903c.mid, 'start'))
  })
  // census strip
  parts.push(dm903Rect(26, 372, 708, 46, 8, dm903c.panel2, 0.9, dm903c.amber, 1.8))
  parts.push(dm903Txt(380, 392, 'every pumped variant lands the machine in the SAME final state — cut the loop out (i = 0) or repeat it (i = 2, 3, ...): after the loop the machine is exactly where it was, and the rest of the run is identical', 8.0, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 410, 'the pigeonhole reading of finiteness: p states, an accepted word of length at least p, a repeated state — the segment between the two visits is the pumpable loop y, with |xy| at most p', 8.11, dm903c.tealInk, 'middle'))
  return dm903Svg(760, 430, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F10 — the strict chain: nested boxes DFA ⊂ PDA ⊂ TM,    */
/* each class witnessed at its boundary                                */
/* ------------------------------------------------------------------ */
const dm903F10 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 18, 'THE STRICT CHAIN — DFA \u2282 PDA \u2282 TM, EACH CLASS WITNESSED', 12, dm903c.ink, 'middle', '700'))
  // nested boxes, outer to inner
  parts.push(dm903Rect(26, 40, 708, 304, 10, dm903c.white, 1, dm903c.tealInk, 2.2))
  parts.push(dm903Txt(380, 62, 'TURING MACHINES \u2014 unbounded tape, read/write head \u2014 the RECURSIVELY ENUMERABLE languages (type 0)', 9.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Rect(66, 96, 628, 222, 10, dm903c.panel, 0.5, dm903c.amber, 2))
  parts.push(dm903Txt(380, 118, 'PUSHDOWN AUTOMATA \u2014 finite control + one unbounded STACK \u2014 the CONTEXT-FREE languages (type 2)', 9.5, dm903c.amber, 'middle', '700'))
  parts.push(dm903Rect(106, 152, 548, 140, 10, dm903c.panel2, 0.85, dm903c.orange, 2))
  parts.push(dm903Txt(380, 174, 'FINITE AUTOMATA (DFA / NFA) \u2014 finite memory only \u2014 the REGULAR languages (type 3)', 9.5, dm903c.orange, 'middle', '700'))
  parts.push(dm903Txt(380, 200, '0*1* \u2014 the type-3 register of 9.1, machine-drawn', 9, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 222, 'the mod-3 language \u2014 divisible by 3, three states, this lesson\u2019s register', 9, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 244, 'even length \u00b7 strings ending in 01 \u00b7 strings containing 11 \u2014 all regular', 9, dm903c.ink, 'middle', '700'))
  parts.push(dm903Badge(380, 274, 'THIS LESSON\u2019S MACHINES', dm903c.panel, dm903c.green, dm903c.green, 8.5))
  // the boundary witnesses, in the annuli
  parts.push(dm903Rect(116, 294, 528, 21, 5, dm903c.white, 1, dm903c.amber, 1.6))
  parts.push(dm903Txt(380, 308, 'WITNESS 0\u207f1\u207f \u2014 context-free (G1 derives it), NOT regular \u2014 over the finite wall (this lesson\u2019s pumping lemma)', 8.5, dm903c.amber, 'middle', '700'))
  parts.push(dm903Rect(76, 320, 608, 21, 5, dm903c.white, 1, dm903c.tealInk, 1.6))
  parts.push(dm903Txt(380, 334, 'WITNESS a\u207fb\u207fc\u207f \u2014 context-sensitive, NOT context-free \u2014 over the stack wall (9.1\u2019s named-forward register)', 8.5, dm903c.tealInk, 'middle', '700'))
  // census strip
  parts.push(dm903Rect(26, 356, 708, 42, 8, dm903c.panel2, 0.9, dm903c.amber, 1.8))
  parts.push(dm903Txt(380, 374, 'each inclusion strict, each class witnessed: a STACK beats finite memory (matched counting), and a TAPE beats a stack (three matched blocks)', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 391, 'the proofs and the machines above the wall belong to the CS shelf\u2019s Theory of Computation and Mathematical Logic\u2019s computability chapter \u2014 named forward, never re-taught', 8.41, dm903c.tealInk, 'middle'))
  return dm903Svg(760, 406, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F11 — the Turing doorstep panel: the unbounded tape, the   */
/* read/write head, the finite control, and the census of the three     */
/* machines — the book ends at the door                                 */
/* ------------------------------------------------------------------ */
const dm903F11 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 18, 'THE TURING DOORSTEP \u2014 UNBOUNDED TAPE, READ/WRITE HEAD', 12.5, dm903c.ink, 'middle', '700'))
  // the tape
  const tape = ['1', '0', '1', '1', '0', '1', '0', '0']
  parts.push(dm903Txt(110, 92, '...', 13, dm903c.mid, 'middle', '700'))
  parts.push(dm903Txt(600, 92, '...', 13, dm903c.mid, 'middle', '700'))
  tape.forEach((sym, i) => {
    const x = 180 + i * 50
    parts.push(dm903Rect(x, 64, 50, 44, 4, dm903c.white, 1, dm903c.tealInk, 1.8))
    parts.push(dm903Txt(x + 25, 92, sym, 15, dm903c.ink, 'middle', '700'))
  })
  parts.push(dm903Txt(685, 46, 'the tape: unbounded', 9, dm903c.mid, 'middle', '700'))
  parts.push(dm903Txt(685, 60, 'in both directions', 9, dm903c.mid, 'middle', '700'))
  // the head
  parts.push(dm903Arrow(455, 34, 455, 60, dm903c.orange, 2.6))
  parts.push(dm903Txt(462, 44, 'the read/write head', 10, dm903c.orange, 'start', '700'))
  // the finite control
  parts.push(dm903Arrow(416, 148, 450, 118, dm903c.orange, 2))
  parts.push(dm903Rect(250, 150, 260, 62, 8, dm903c.panel, 0.5, dm903c.tealInk, 1.8))
  parts.push(dm903Txt(380, 170, 'THE FINITE CONTROL \u2014 a DFA\u2019s soul: states + transitions', 9.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(380, 188, 'each step: READ the scanned cell \u00b7 WRITE a symbol \u00b7', 8.2, dm903c.ink, 'middle'))
  parts.push(dm903Txt(380, 200, 'move LEFT or RIGHT \u00b7 change state', 8.2, dm903c.ink, 'middle'))
  // the census of the three machines
  const chips: Array<[number, string, string]> = [
    [140, 'DFA \u2014 finite memory', 'the regular languages'],
    [380, 'PDA \u2014 + a stack', 'the context-free languages'],
    [620, 'TM \u2014 + unbounded tape', 'the recursively enumerable'],
  ]
  chips.forEach((c, i) => {
    parts.push(dm903Rect(c[0] - 112, 224, 224, 44, 7, i === 2 ? dm903c.panel2 : dm903c.white, 0.95, i === 2 ? dm903c.amber : dm903c.sep, 1.6))
    parts.push(dm903Txt(c[0], 242, c[1], 9.5, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(c[0], 258, c[2], 8.6, i === 2 ? dm903c.orange : dm903c.mid, 'middle', '700'))
  })
  // the Church\u2013Turing thesis
  parts.push(dm903Rect(126, 282, 508, 30, 7, dm903c.panel, 1, dm903c.green, 1.8))
  parts.push(dm903Txt(380, 301, 'the CHURCH\u2013TURING THESIS: every effectively computable function is Turing-computable \u2014 named, not proved', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 330, 'this book stops at the door \u2014 Theory of Computation and Mathematical Logic\u2019s computability chapter own the room', 9.5, dm903c.tealInk, 'middle', '700'))
  // census strip
  parts.push(dm903Rect(26, 344, 708, 44, 8, dm903c.panel2, 0.9, dm903c.amber, 1.8))
  parts.push(dm903Txt(380, 364, 'the Turing machine recognizes exactly the RECURSIVELY ENUMERABLE languages \u2014 9.1\u2019s type-0 storey \u2014 and the unbounded tape falls the finite wall', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 382, 'the machine can COUNT without limit by writing on its tape: the 0\u207f1\u207f wall falls too, and matched blocks of every height are writable \u2014 the doorstep is genuine', 9.5, dm903c.tealInk, 'middle'))
  return dm903Svg(760, 398, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the new word 10010 classified: the state path,  */
/* the prefix values, and the verdict — computed                         */
/* ------------------------------------------------------------------ */
const dm903S1 = (): string => {
  const parts: string[] = []
  const w = '10010'
  parts.push(dm903Txt(380, 16, 'S1 \u2014 THE NEW WORD 10010, CLASSIFIED: VALUE 18, FINAL STATE S0, ACCEPT', 11, dm903c.ink, 'middle', '700'))
  const xs = [90, 218, 346, 474, 602]
  for (let k = 0; k <= 4; k++) {
    const pre = w.slice(0, k)
    const st = dm903Run(pre)
    const acc = dm903Accepting.includes(st)
    parts.push(dm903State(xs[k], 104, 30, st, acc, dm903c.tealInk))
    if (k < 4) {
      parts.push(dm903Arrow(xs[k] + 32, 104, xs[k + 1] - 32, 104, dm903c.orange, 2.2))
      parts.push(dm903Halo((xs[k] + xs[k + 1]) / 2, 96, w[k], 11, dm903c.ink, 'middle', '700'))
    } else {
      parts.push(dm903Loop(xs[4], 104, 30, -90, w[4], dm903c.orange))
    }
    parts.push(dm903Txt(xs[k], 158, (k === 0 ? '\u03b5' : pre) + ' = ' + dm903Val(pre), 9, dm903c.mid, 'middle', '700'))
    parts.push(dm903Txt(xs[k], 174, 'value ' + dm903Val(pre) + ' \u2261 ' + (dm903Val(pre) % 3), 8.5, dm903c.mid, 'middle'))
  }
  parts.push(dm903Arrow(16, 66, xs[0] - 26, 88, dm903c.ink, 2))
  parts.push(dm903Txt(14, 56, 'start', 9, dm903c.ink, 'middle', '700'))
  parts.push(dm903Rect(120, 196, 520, 30, 7, dm903c.panel2, 0.95, dm903c.amber, 1.8))
  parts.push(dm903Txt(380, 216, '10010 = 18 = 3 \u00d7 6 \u2014 divisible by 3 \u2014 final state S0, accepting: ACCEPT', 10, dm903c.orange, 'middle', '700'))
  return dm903Svg(760, 240, 'The word 10010 traced through the mod-3 recognizer, accepting at value 18', 'A five-state run: S0 start, arrow 1 to S1, arrow 0 to S2, arrow 0 to S1, arrow 1 to S0 drawn as a double circle, then a self-loop on 0 back into S0; under each state the prefix with its value and residue — epsilon 0, 1 is 1, 10 is 2, 100 is 4 congruent 1, 1001 is 9 congruent 0; a highlighted strip concludes 10010 equals 18 equals 3 times 6 — divisible by 3 — final state S0, accept.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the mod-2 recognizer: the last bit is the       */
/* state, traced on 1010 and 1011 — the decoupled doubling rule          */
/* ------------------------------------------------------------------ */
const dm903S2 = (): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 16, 'S2 \u2014 THE MOD-2 RECOGNIZER: THE LAST BIT IS THE STATE', 11.5, dm903c.ink, 'middle', '700'))
  const t0x = 240, t1x = 520, ty = 118, r = 34
  parts.push(dm903State(t0x, ty, r, 'T0', true, dm903c.tealInk))
  parts.push(dm903State(t1x, ty, r, 'T1', false, dm903c.tealInk))
  parts.push(dm903Arrow(150, 78, t0x - 24, ty - 22, dm903c.ink, 2))
  parts.push(dm903Txt(144, 68, 'start', 9, dm903c.ink, 'middle', '700'))
  parts.push(dm903Loop(t0x, ty, r, -90, '0', dm903c.orange))
  parts.push(dm903Loop(t1x, ty, r, -90, '1', dm903c.orange))
  parts.push(dm903EdgeArrow(t0x, ty, t1x, ty, r, 14, '1', dm903c.orange))
  parts.push(dm903EdgeArrow(t1x, ty, t0x, ty, r, 14, '0', dm903c.orange))
  parts.push(dm903Txt(t0x, ty + 56, 'value \u2261 0 (mod 2) \u2014 even \u2014 ACCEPTING', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(t1x, ty + 56, 'value \u2261 1 (mod 2) \u2014 odd \u2014 reject', 9, dm903c.mid, 'middle', '700'))
  const runs: Array<[string, string, string]> = [
    ['1010', 'T0 \u2192 T1 \u2192 T1 \u2192 T0 \u2192 T0', 'ends T0 \u2014 value 10, even \u2014 ACCEPT'],
    ['1011', 'T0 \u2192 T1 \u2192 T1 \u2192 T0 \u2192 T1', 'ends T1 \u2014 value 11, odd \u2014 reject'],
  ]
  runs.forEach((rn, i) => {
    const y = 216 + i * 30
    parts.push(dm903Rect(60, y - 13, 640, 26, 6, i === 0 ? dm903c.panel2 : dm903c.white, 0.95, i === 0 ? dm903c.amber : dm903c.sep, 1.5))
    parts.push(dm903Txt(380, y + 4, 'run ' + rn[0] + ': ' + rn[1] + ' \u2014 ' + rn[2], 9.5, i === 0 ? dm903c.orange : dm903c.red, 'middle', '700'))
  })
  parts.push(dm903Txt(380, 290, '2r \u2261 0 (mod 2), so the update is (2r + b) mod 2 = b: the state IS the last bit read', 9, dm903c.tealInk, 'middle', '700'))
  return dm903Svg(760, 306, 'The mod-2 recognizer with states T0 and T1, traced on 1010 accepting and 1011 rejecting', 'A two-state diagram: T0 drawn as a double circle and marked start, with a self-loop on 0; T1 with a self-loop on 1; an arrow labelled 1 from T0 to T1 and an arrow labelled 0 from T1 back to T0. Captions read the residues: T0 even accepting, T1 odd reject. Two run strips trace 1010 (T0 to T1 to T1 to T0 to T0 — ends T0, value 10 even, accept) and 1011 (T0 to T1 to T1 to T0 to T1 — ends T1, value 11 odd, reject). A closing line states that 2r is congruent to 0 mod 2, so the update is the bit itself: the state is the last bit read.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the pumping-lemma application on the witness     */
/* word walked: y forced into the 0-block, the pump breaking the counts  */
/* ------------------------------------------------------------------ */
const dm903S3 = (): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 16, 'S3 \u2014 THE PUMPING ARGUMENT ON THE WITNESS WORD, WALKED', 11.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(210, 52, 'p zeros', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(430, 52, 'p ones', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Rect(100, 60, 220, 34, 5, dm903c.teal, 0.25, dm903c.tealInk, 1.8))
  parts.push(dm903Txt(152, 82, 'x', 10, dm903c.ink, 'middle', '700'))
  parts.push(dm903Rect(178, 60, 66, 34, 5, dm903c.panel2, 1, dm903c.amber, 2))
  parts.push(dm903Txt(211, 82, 'y', 10, dm903c.orange, 'middle', '700'))
  parts.push(dm903Txt(288, 82, '0 ... 0', 10, dm903c.ink, 'middle', '700'))
  parts.push(dm903Rect(340, 60, 220, 34, 5, dm903c.teal, 0.25, dm903c.tealInk, 1.8))
  parts.push(dm903Txt(450, 82, '1 ... 1', 10, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(210, 111.8, 'the window |xy| at most p keeps x and y inside the 0-block,', 8.6, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(210, 123.4, 'and |y| at least 1 forces y = a block of k zeros', 8.6, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(211, 136, 'y = 0 ... 0 \u2014 k zeros, 1 \u2264 k \u2264 p \u2014 the loop, pumpable', 8.6, dm903c.amber, 'middle', '700'))
  // the pumped word at i = 0
  parts.push(dm903Txt(380, 168, 'pump at i = 0 \u2014 the loop cut out:', 10, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(190, 186, 'p \u2212 k zeros', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Rect(100, 194, 154, 34, 5, dm903c.teal, 0.25, dm903c.tealInk, 1.8))
  parts.push(dm903Txt(177, 216, '0 ... 0', 10, dm903c.ink, 'middle', '700'))
  parts.push(dm903Rect(340, 194, 220, 34, 5, dm903c.teal, 0.25, dm903c.tealInk, 1.8))
  parts.push(dm903Txt(430, 186, 'p ones', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(450, 216, '1 ... 1', 10, dm903c.ink, 'middle', '700'))
  parts.push(dm903Rect(96, 240, 568, 28, 6, dm903c.white, 1, dm903c.red, 1.8))
  parts.push(dm903Txt(380, 259, 'p \u2212 k zeros against p ones \u2014 counts unequal \u2014 NOT in the language: the all-i guarantee fails at i = 0', 9.5, dm903c.red, 'middle', '700'))
  parts.push(dm903Txt(380, 292, 'no split survives \u2014 no machine exists: 0\u207f1\u207f is NOT regular, though G1 derives it', 9.5, dm903c.tealInk, 'middle', '700'))
  return dm903Svg(760, 310, 'The pumping argument on the witness word: y forced into the zero block, pumping at i = 0 breaking the equal counts', 'Top: the witness word drawn as two blocks, p zeros then p ones, with the window of x and y kept inside the zero block and the segment y highlighted amber as a block of k zeros; a caption states that any split forces y to be zeros. Below: the pumped word at i = 0 drawn as a shorter zero block of p minus k zeros against the same p ones, followed by a red strip reading counts unequal, not in the language, the all-i guarantee fails at i = 0. A closing line concludes that no split survives and no machine exists: 0 to the n 1 to the n is not regular though G1 derives it.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — the balanced world pumped: a^p b^p and the      */
/* same witness shape — the parser needs a stack                        */
/* ------------------------------------------------------------------ */
const dm903S4 = (): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 16, 'S4 \u2014 THE BALANCED WORLD PUMPED: THE SAME WITNESS SHAPE', 11.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(210, 52, 'p a\u2019s', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(430, 52, 'p b\u2019s', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Rect(100, 60, 220, 34, 5, dm903c.teal, 0.25, dm903c.tealInk, 1.8))
  parts.push(dm903Txt(140, 82, 'a ... a', 10, dm903c.ink, 'middle', '700'))
  parts.push(dm903Rect(178, 60, 66, 34, 5, dm903c.panel2, 1, dm903c.amber, 2))
  parts.push(dm903Txt(211, 82, 'y', 10, dm903c.orange, 'middle', '700'))
  parts.push(dm903Rect(340, 60, 220, 34, 5, dm903c.teal, 0.25, dm903c.tealInk, 1.8))
  parts.push(dm903Txt(450, 82, 'b ... b', 10, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 116, 'w = a ... a b ... b is IN the balanced world \u2014 derive it: S \u21d2 aSb p times, then S \u2192 \u03b5 \u2014 and |w| = 2p \u2265 p', 8.8, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 134, 'the window |xy| at most p forces y = a block of k a\u2019s, 1 \u2264 k \u2264 p \u2014 pump at i = 0:', 8.8, dm903c.amber, 'middle', '700'))
  parts.push(dm903Rect(100, 150, 154, 34, 5, dm903c.teal, 0.25, dm903c.tealInk, 1.8))
  parts.push(dm903Txt(190, 142, 'p \u2212 k a\u2019s', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(177, 172, 'a ... a', 10, dm903c.ink, 'middle', '700'))
  parts.push(dm903Rect(340, 150, 220, 34, 5, dm903c.teal, 0.25, dm903c.tealInk, 1.8))
  parts.push(dm903Txt(430, 142, 'p b\u2019s', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(450, 172, 'b ... b', 10, dm903c.ink, 'middle', '700'))
  parts.push(dm903Rect(96, 196, 568, 28, 6, dm903c.white, 1, dm903c.red, 1.8))
  parts.push(dm903Txt(380, 215, 'unequal counts \u2014 NOT balanced \u2014 not in L(G2): the contradiction', 9.5, dm903c.red, 'middle', '700'))
  parts.push(dm903Txt(380, 248, 'the balanced world is NOT regular \u2014 the parenthesis matcher needs a STACK: the pushdown automaton, named forward', 9.5, dm903c.tealInk, 'middle', '700'))
  return dm903Svg(760, 266, 'The balanced world pumped: the word a-to-the-p b-to-the-p with y forced into the a-block and the counts broken', 'Top: the witness word drawn as a block of p a-symbols then a block of p b-symbols, with the segment y highlighted amber inside the a-block; captions state the word is in the balanced world by the derivation S to aSb p times then S to epsilon, and that the pumping window forces y to be a block of k a-symbols. Below: the pumped word at i = 0 drawn as a shorter a-block of p minus k a-symbols against the same p b-symbols, followed by a red strip reading unequal counts, not balanced, not in the language of G2 — the contradiction. A closing line concludes the balanced world is not regular and the parenthesis matcher needs a stack, the pushdown automaton, named forward.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S5 — the induction ladder on 1001: the invariant      */
/* 'the state is the value mod 3' climbed rung by rung                  */
/* ------------------------------------------------------------------ */
const dm903S5 = (): string => {
  const parts: string[] = []
  const w = '1001'
  parts.push(dm903Txt(380, 16, 'S5 \u2014 THE INVARIANT LADDER: THE STATE IS THE VALUE MOD 3', 11.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Rect(190, 30, 380, 24, 6, dm903c.panel, 1, dm903c.green, 1.8))
  parts.push(dm903Txt(380, 47, 'the step: reading bit b, value v \u2192 2v + b, residue r \u2192 (2r + b) mod 3', 9.5, dm903c.ink, 'middle', '700'))
  for (let k = 0; k <= 4; k++) {
    const pre = w.slice(0, k)
    const v = dm903Val(pre)
    const st = dm903Run(pre)
    const x = 26 + k * 148
    const y = 178 - k * 26
    const last = k === 4
    parts.push(dm903Rect(x, y, 132, 48, 7, last ? dm903c.panel2 : dm903c.white, 0.96, last ? dm903c.amber : dm903c.sep, 1.6))
    parts.push(dm903Txt(x + 66, y + 15, (k === 0 ? '\u03b5' : pre) + ' \u2014 value ' + v, 9.5, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(x + 66, y + 33, v + ' mod 3 = ' + (v % 3) + ' \u2192 ' + st, 9.5, last ? dm903c.orange : dm903c.mid, 'middle', '700'))
    if (k < 4) parts.push(dm903Arrow(x + 132, y + 24, x + 148, y + 24, dm903c.orange, 2))
  }
  parts.push(dm903Txt(380, 236, 'base: \u03b5 has value 0 and the machine starts in S0, the residue-0 state \u2014 the invariant holds before any bit is read', 9, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 254, 'step: the transition table IS the update r \u2192 (2r + b) mod 3, so the invariant climbs every rung \u2014 9 mod 3 = 0, S0, ACCEPT', 9, dm903c.tealInk, 'middle', '700'))
  return dm903Svg(760, 272, 'The induction ladder on 1001: each prefix with its value, residue and state, climbing to the accepting final state', 'A five-step staircase, one rung per prefix of 1001: epsilon value 0 residue 0 state S0; 1 value 1 residue 1 state S1; 10 value 2 residue 2 state S2; 100 value 4 residue 1 state S1; 1001 value 9 residue 0 state S0, the last rung highlighted amber as accepting. A top banner states the step rule — reading bit b, value v goes to 2v plus b and residue r to (2r plus b) mod 3 — and two closing lines state the base case and the inductive step that make the invariant a theorem.', parts)
}


export const lessonDm903: Lesson = {
  id: 'dm-finite-state-machines-without-output',
  number: '9.3',
  title: 'Finite-State Machines without Output and Language Recognition',
  concepts: [
    'the deterministic finite automaton',
    'acceptance and rejection',
    'Kleene’s theorem named',
    'the pumping lemma named',
    'the non-regular witness $0^n 1^n$',
    'the Turing doorstep'
  ],
  objectives: [
    'Define the deterministic finite automaton as a five-part object — states, input alphabet, total transition function, start state, accepting set — and run words through it to the verdict census: every word accepted or rejected, no third answer.',
    'Trace the pinned mod-3 recognizer on the census words 0, 1, 10, 11, 110, 111 and 1001, derive its six transitions from the doubling rule, and audit it against int(w, 2) % 3 == 0 on all 512 words up to length 9.',
    'State Kleene’s theorem — a language is regular exactly when some finite automaton recognizes it — completing 9.1’s type-3 bridge, and build the closure census: union, complement and intersection of regular languages are regular.',
    'Name the NFA and its some-path acceptance, run the subset construction to a DFA, and prove the mod-3 machine minimal — three states, no two equivalent, each pair distinguished by some suffix.',
    'State the pumping lemma as the pigeonhole price of finiteness, apply it to the classic witness $0^n 1^n$ — 9.1’s G1 derives it, no automaton recognizes it — and bring down the balanced world with the same argument.',
    'Meet the Turing machine at the doorstep — unbounded tape, read/write head — name the Church–Turing thesis, census the strict chain DFA ⊂ PDA ⊂ TM with each class witnessed, and price the GATE CS register.',
  ],
  prerequisites: ['dm-languages-and-grammars', 'dm-finite-state-machines-with-output'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter gate                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The ninth chapter closes where it opened: on the bridge between strings and machines. Lesson 9.1 built the generative side — alphabets, grammars, derivations, the Chomsky hierarchy — and named the recognition side forward without crossing it: which machines test which languages? Lesson 9.2 crossed halfway: it built the finite-state machines WITH output — the transducers, Mealy and Moore, that read a string and answer with a string, coin by coin, bit by bit. This lesson drops the output tape and sharpens the question to a verdict: not WHAT does the machine print, but DOES it accept. The machine that answers is the deterministic finite automaton — the finite-state machine without output — and it is the chapter\u2019s most important object, because the question it answers is the oldest question of computation: is this string in the language? The meeting is the chapter\u2019s whole design. The grammars of 9.1 MAKE strings; the machines of this lesson TEST them; and Kleene\u2019s theorem completes the bridge — the type-3 grammars generate exactly what the finite automata recognize. And the lesson owns two honest limits. The first is the wall: the pumping lemma proves that finiteness has a price, and the classic witness is $0^n 1^n$ — the language 9.1\u2019s grammar $G_1$ derives effortlessly and that NO automaton recognizes, the proof that the hierarchy\u2019s bottom edge is genuinely strict. The second is the doorstep: beyond the wall stands the Turing machine, whose unbounded tape recognizes exactly the recursively enumerable languages — ground owned by the Theory of Computation shelf and Mathematical Logic\u2019s computability chapter, named forward and never re-taught. The positioning contract holds to the last line of the chapter: this book owns the discrete meeting — the languages, the machines, the hierarchy; Data Structures owns the parser and the lexer; the Turing ground belongs to the CS shelf.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it was pinned by the engine before the prose existed. First, from transducer to recognizer: the five-part definition — states, input alphabet, transition function, start state, accepting set — the verdict census (every word accepted or rejected, no third answer), and 9.2\u2019s machine recalled: the same diagram, the acceptance question replacing the output. Second, the pinned recognizer: binary strings divisible by 3 — states $S_0$, $S_1$, $S_2$, with $S_0$ accepting — built by the doubling rule, censused on the eight words ($0$, $11$, $110$ and $1001$ accept; $1$, $10$ and $111$ reject; the empty string accepts, for 0 IS divisible by 3), and audited by the engine against the arithmetic $\\text{int}(w, 2) \\,\\%\\, 3 = 0$ on every word up to length 9 — all 512 words. Third, Kleene\u2019s bridge: the regular languages defined, the theorem named, the closure census (union, complement and intersection — one-line constructions), the NFA named with its some-path acceptance and the subset construction that converts it, and the minimal-machine census: three states, no two equivalent, each pair distinguished by some suffix. Fourth, the wall: the pumping lemma stated honestly as the pigeonhole reading of finiteness, the witness $0^n 1^n$, the dead state named, the balanced world brought down with it, and the honest door — pushdown automata, Turing machines. Fifth, the Turing doorstep: the unbounded tape, the Church–Turing thesis, and the strict chain DFA ⊂ PDA ⊂ TM, each class witnessed. Sixth, the exam shape and the book\u2019s closing arc.',
    },
    /* -------------------------------------------------------------- */
    /* 1. FROM TRANSDUCER TO RECOGNIZER                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'From Transducer to Recognizer' },
    {
      kind: 'para',
      text: 'Drop the output tape, and what remains is almost exactly the machine of 9.2. Recall that machine precisely, because this lesson re-reads it twice. The pinned Mealy register of 9.2 had two states — $A$, holding an even count of 0s read so far, and $B$, holding an odd count — with transitions $A \\xrightarrow{0} B$, $A \\xrightarrow{1} A$, $B \\xrightarrow{0} A$, $B \\xrightarrow{1} B$, and an output function printing $1$ exactly on the transition into odd: on input $0$ it answered $B$ with output $1$; on $1010$ it ended in $A$ printing $0100$; on $1001000$ it ended in $B$ printing $0100101$; and its Moore twin answered $00110$ where the Mealy answered $0100$. Now take away the output alphabet and the output function. What remains: the finite set of states, the input alphabet $\\{0, 1\\}$, the transition function, and the start state $A$. Then add ONE new ingredient — a designated set of ACCEPTING STATES, a subset of the states whose membership is the whole verdict. The two circles and four arrows of the diagram do not change at all; the only new mark is that $A$ is drawn as a DOUBLE circle. The question the machine answers changes from what does it print to where does it end — and that single change turns a transducer into a recognizer.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Deterministic finite automaton (a finite-state machine with no output)',
      text: 'A DETERMINISTIC FINITE AUTOMATON is a five-part object $M = (S, I, f, s_0, A)$: a finite set $S$ of STATES; an INPUT ALPHABET $I$; a TRANSITION FUNCTION $f : S \\times I \\to S$, which is TOTAL — every state\u2013symbol pair has exactly one image, so the machine can never stall; a START STATE $s_0 \\in S$; and a set $A \\subseteq S$ of ACCEPTING STATES (the final states). On a word $w = a_1 a_2 \\cdots a_n$ over $I$ the machine RUNS: it starts in $s_0$ and moves $s_0 \\to f(s_0, a_1) \\to f(f(s_0, a_1), a_2) \\to \\cdots$, one state per symbol read, and $f$ applied $n$ times lands it in a single final state $\\hat{f}(s_0, w)$. Thus the machine\u2019s entire memory at any instant is its state: the next move depends only on the present state and the present symbol, and the whole past is compressed into the present state — exactly the compression 9.2 built, now asked to decide rather than to answer.',
    },
    {
      kind: 'para',
      text: 'The verdict census comes next, and it deserves its name because it is a theorem of the definition rather than a policy choice. After reading a word $w$, the machine stands in exactly one state — totality guarantees the run exists for every word, and determinism guarantees the run is unique, with no choices, no guessing, no backtracking. That final state either belongs to $A$ or it does not. If it does, the machine ACCEPTS $w$; if not, it REJECTS $w$. These are the only two answers — no third verdict, no maybe, no abstention, no timeout — and every word over the input alphabet receives exactly one of them. The set of accepted words is the LANGUAGE RECOGNIZED by the machine: $L(M) = \\{w : \\hat{f}(s_0, w) \\in A\\}$, a genuine language in the exact sense of 9.1 — a set of strings over the alphabet. Recognition is thus the mirror job of generation: a grammar GENERATES a language (membership by derivation, $G_1$ deriving $01$, $0011$, $000111$); an automaton RECOGNIZES one (membership by run). Both answer the same question — is $w$ in the language? — and the two answers meet in Kleene\u2019s theorem, the bridge this lesson crosses in section three.',
    },
    {
      kind: 'example',
      title: 'Illustration — 9.2\u2019s register, re-read as a recognizer',
      steps: [
        'Take the pinned machine of 9.2 — states $A$ (even number of 0s so far) and $B$ (odd), start $A$ — drop the output function, and double-circle $A$: the one accepting state.',
        'Run 1010: $A \\xrightarrow{1} A \\xrightarrow{0} B \\xrightarrow{1} B \\xrightarrow{0} A$ — the run ends in $A$, an accepting state: ACCEPT. The word carries two 0s, an even count, and the verdict matches the property.',
        'Run 1001000: $A \\xrightarrow{1} A \\xrightarrow{0} B \\xrightarrow{0} A \\xrightarrow{1} A \\xrightarrow{0} B \\xrightarrow{0} A \\xrightarrow{0} B$ — the run ends in $B$: REJECT. Three 0s, an odd count.',
        'Run $\\varepsilon$: the run has no steps and ends where it began, in $A$: ACCEPT — the empty string carries zero 0s, and zero is even.',
        'Hence the language recognized: exactly the strings over $\\{0, 1\\}$ with an even number of 0s — the property 9.2\u2019s transducer was tracking all along, now decided by a verdict instead of printed as a tape.',
      ],
      answer: 'The transducer of 9.2, its output tape dropped and $A$ double-circled, recognizes the even-0s language: 1010 and $\\varepsilon$ accept (even counts of 0s), 1001000 rejects (odd count) — the same diagram, the acceptance question replacing the output.',
    },
    {
      kind: 'figure',
      caption: 'The machine of 9.2 re-read as a recognizer. The two circles and four arrows are the pinned Mealy register\u2019s own diagram with the output labels dropped; the one new mark is the double circle on $A$ — the accepting state. Run 1010: the run ends in $A$ — accept (two 0s, an even count). Run 1001000: the run ends in $B$ — reject (three 0s, an odd count). The census: every word over $\\{0, 1\\}$ receives exactly one verdict, accept or reject, no third answer — and the empty string accepts, for its run ends where it begins, in the accepting state.',
      svg: dm903F1(
        'The two-state even-0s machine of 9.2 drawn as a recognizer: states A (double-circled, accepting) and B, four labelled arrows, with the runs 1010 accepting and 1001000 rejecting',
        'A state diagram with two circles. A on the left is drawn as a double circle and marked as the start; B on the right is a plain circle. A loops on 1, B loops on 1, and two arrows labelled 0 run between A and B in both directions. Beneath each state a caption reads the residue: A, the even number of 0s, the accepting state; B, the odd number of 0s, reject. Two run boxes trace the words 1010 (ends in A, accepts, two 0s an even count) and 1001000 (ends in B, rejects, three 0s an odd count). A strip states that the question changed from what does the machine print to where does it end, that every word receives one verdict with no third answer, and that the empty string accepts because it ends in the start state, which is accepting.',
      ),
    },
    {
      kind: 'algorithm',
      title: 'Run a deterministic finite automaton on a word',
      lines: [
        { code: 'state := s0', note: 'the run begins in the start state, before any symbol is read' },
        { code: 'for each input symbol a of w, left to right:', note: 'one pass — the machine never re-reads, never backs up, never skips' },
        { code: '    state := f(state, a)', note: 'the transition function names the destination — exactly one, always, by totality' },
        { code: 'return the final state', note: 'the verdict follows: accept when the final state is in A, reject otherwise' },
      ],
      note: 'Total and deterministic: every word has a run, and exactly one run. The verdict census — accept or reject, no third answer — is not a convention but a consequence of the definition: the run always exists, is always unique, and always ends in exactly one state, which either is or is not accepting.',
    },
    {
      kind: 'para',
      text: 'Two diagram conventions complete the definition, and both earn their keep in every figure that follows. A state is drawn as a circle, and an ACCEPTING state as a double circle — the outer ring is the verdict made visible; the start state receives an incoming arrow from nowhere. Between the states, one arrow leaves every state for every input symbol — the totality of $f$, drawn: the diagram of a DFA is a COMPLETE map, and any diagram that is not complete is not yet a DFA. Completeness is where a new character enters, one that section four will make central: the DEAD STATE (also called the trap state). When a natural partial design has no sensible destination for some state\u2013symbol pair — a machine looking for the pattern 11 that has just fallen off the trail — the honest completion adds one extra non-accepting state whose every transition returns to itself: once the run enters the dead state it can never leave, and it never accepts. The dead state is the diagram\u2019s way of saying the attempt is over. And there is a deeper wall behind it, named now and proved in section four: a machine forced to TRACK UNBOUNDED STRUCTURE — to count without a bound — cannot close its chain of states at all, because every closure is a loop, and loops, as the pumping lemma will prove, can be pumped. Finiteness is not just smallness; it is a genuine mathematical limitation, and the rest of the lesson prices it exactly.',
    },
    /* -------------------------------------------------------------- */
    /* 2. THE MOD-3 RECOGNIZER                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Mod-3 Recognizer' },
    {
      kind: 'para',
      text: 'Now build the machine the engine pinned, and build it the honest way — from the property outward. The target language is arithmetic itself: the set of binary strings whose value, read as a binary numeral, is divisible by 3. So $0$ has value $0$ and is in; $11$ has value $3$ and is in; $110$ has value $6$ and is in; $1001$ has value $9$ and is in; while $1$, $10$ and $111$, with values $1$, $2$ and $7$, are out. At first sight the property looks unbounded: the values of binary strings grow without limit — $1001$ already reaches $9$, and nine more bits reach past a thousand — and a machine with a fixed, finite set of states cannot remember an unbounded value. The design move is the lesson\u2019s first genuine idea, and it is worth watching closely: the machine does not need the value — it needs only the value MOD 3. Divisibility by 3 is a property of the residue, and there are exactly three residues: $0$, $1$ and $2$. So give the machine three states — $S_0$ for value $\\equiv 0 \\pmod 3$, $S_1$ for $\\equiv 1$, $S_2$ for $\\equiv 2$ — start it in $S_0$ (nothing read, value $0$, residue $0$), and make $S_0$ the one accepting state, for $0$ IS divisible by $3$. The whole unbounded property has been compressed into three states. What remains is the transitions — and they are not a design choice but an algebra, the doubling rule of the next paragraph.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The pinned recognizer — binary strings divisible by 3',
      text: 'The MOD-3 RECOGNIZER is the deterministic finite automaton $M_3 = (S, I, f, s_0, A)$ with states $S = \\{S_0, S_1, S_2\\}$, input alphabet $I = \\{0, 1\\}$, start state $s_0 = S_0$, accepting set $A = \\{S_0\\}$, and transition function $f$ given by the six arrows $S_0 \\xrightarrow{0} S_0$, $S_0 \\xrightarrow{1} S_1$, $S_1 \\xrightarrow{0} S_2$, $S_1 \\xrightarrow{1} S_0$, $S_2 \\xrightarrow{0} S_1$, $S_2 \\xrightarrow{1} S_2$. Thus each state $S_i$ holds the residue $i$ — the value read so far, taken mod 3 — and the single accepting state is $S_0$: the empty string, whose value is $0$, is accepted, because $0$ IS divisible by $3$; the machine\u2019s language is $L(M_3) = \\{w : \\text{the binary value of } w \\text{ is divisible by } 3\\}$, the language 9.1 could only name on the far side of the grammar bridge.',
    },
    {
      kind: 'figure',
      caption: 'The mod-3 recognizer\u2019s state diagram. Three circles — $S_0$, $S_1$, $S_2$, the three residues mod 3 — and six arrows, one per state\u2013symbol pair: the map is complete. One accepting state, $S_0$, drawn as the double circle: the value read so far is $\\equiv 0 \\pmod 3$. The empty string\u2019s run has no steps and ends in $S_0$, so $\\varepsilon$ IS accepted — its value is $0$, and $0$ IS divisible by $3$.',
      svg: dm903F2(
        'The mod-3 state diagram: three circles S0, S1 and S2 with six labelled arrows, S0 double-circled as the accepting state',
        'A triangle-shaped state diagram. S0 sits at the top drawn as a double circle with an incoming start arrow and a self-loop labelled 0; a caption marks it as residue 0 mod 3 and accepting. S1 sits at the bottom left with caption residue 1; S2 sits at the bottom right with caption residue 2 and a self-loop labelled 1. Two arrows labelled 1 run between S0 and S1 in both directions, and two arrows labelled 0 run between S1 and S2 in both directions. A strip states the census — 3 circles, 6 arrows, 1 accepting state, every state owning exactly one arrow per symbol — and that the empty string is accepted because its run ends in S0 and 0 is divisible by 3.',
      ),
    },
    {
      kind: 'table',
      caption: 'The transition table of the mod-3 recognizer — six entries, three states, one per state\u2013symbol pair. Read each row as a residue: from the state holding $i \\pmod 3$, the listed state is where the machine lands on the bit. Section two\u2019s doubling rule derives every entry from one line of arithmetic.',
      head: ['state', 'reads 0', 'reads 1', 'what the state holds'],
      rows: [
        ['$S_0$', '$S_0$', '$S_1$', 'value so far $\\equiv 0 \\pmod 3$ — the ACCEPTING state'],
        ['$S_1$', '$S_2$', '$S_0$', 'value so far $\\equiv 1 \\pmod 3$'],
        ['$S_2$', '$S_1$', '$S_2$', 'value so far $\\equiv 2 \\pmod 3$'],
      ],
    },
    {
      kind: 'para',
      text: 'Why exactly these six arrows? Because reading a bit is an arithmetic event, and the arithmetic is forced. When a binary numeral of value $v$ reads one more bit $b$, the new numeral is the old one shifted one place left with $b$ appended — and shifting left in base 2 is doubling. The new value is $2v + b$: $101$ has value $5$; append a $1$ and $1011$ has value $2 \\times 5 + 1 = 11$. This is the DOUBLING RULE, and it is the whole design of the machine. Reduce it mod 3: if the state holds the residue $r = v \\bmod 3$, then the new residue is $(2r + b) \\bmod 3$ — the doubling rule on residues, one doubling, one addition, one remainder, nothing else. The six cells of this little table are the six arrows: from $S_0$ (residue $0$): bit $0$ gives $0$ — stay in $S_0$; bit $1$ gives $1$ — move to $S_1$. From $S_1$ (residue $1$): bit $0$ gives $2$ — move to $S_2$; bit $1$ gives $3 \\equiv 0$ — move to $S_0$. From $S_2$ (residue $2$): bit $0$ gives $4 \\equiv 1$ — move to $S_1$; bit $1$ gives $5 \\equiv 2$ — stay in $S_2$. Nobody chose those transitions. They are the arithmetic of doubling, read as a diagram.',
    },
    {
      kind: 'figure',
      caption: 'The doubling rule. Left — the update on the value: appending bit $b$ transforms value $v$ into $2v + b$ (shift left, add the bit; $101 = 5$, append $1$: $1011 = 11 = 2 \\times 5 + 1$), and on the residue $r$: $(2r + b) \\bmod 3$ — the six cells, each landing in the state the engine\u2019s table names. Right — the walk on $1001$: prefix by prefix, value $1, 2, 4, 9$ with residues $1, 2, 1, 0$ and states $S_1, S_2, S_1, S_0$ — the state is always the value mod 3.',
      svg: dm903F3(
        'The doubling-rule panel: the value update 2v + b, the residue update (2r + b) mod 3 in six cells, and the walk on 1001',
        'Left panel: the update new value = 2v + b with the worked example 101 equals 5 and appending 1 gives 1011 equals 11, then a six-cell grid — for each state S0, S1, S2 and each bit 0, 1, the cell 2 times r plus b equals value, congruent mod 3 to the residue, arrow to the resulting state; the two cells landing in S0 are highlighted. Right panel: the walk on 1001 listing each prefix with its value, its value mod 3, and the state — epsilon 0 0 S0, then 1 1 S1, 10 2 S2, 100 4 S1, 1001 9 S0 — the final row highlighted as accepted, with the note that the state is always the value mod 3. A strip states that six cells of arithmetic are the machine\u2019s six arrows: the transition table is the doubling rule worn as a diagram.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The doubling rule derives the table',
      statement: 'The transition table of the pinned machine is not a list to memorize — every entry is one line of arithmetic. Claim: from the state holding $r = $ the value read so far, mod 3, reading bit $b$ must lead to the state holding $(2r + b) \\bmod 3$.',
      steps: [
        {
          label: 'Appending doubles',
          formula: '\\text{value}(wb) = 2\\,\\text{value}(w) + b',
          explanation: 'Reading one more bit $b$ onto a numeral of value $v$ gives value $2v + b$: every old bit shifts one place left (doubling the value it carries) and the new bit rides in at the units place (adding $b$). The example to carry: $101 = 5$ and $1011 = 11 = 2 \\times 5 + 1$.',
        },
        {
          label: 'Reduce mod 3',
          formula: 'v \\equiv r \\pmod 3 \\;\\Longrightarrow\\; 2v + b \\equiv 2r + b \\pmod 3',
          explanation: 'Doubling preserves shared residues and so does adding a constant: if $v$ and $r$ agree mod 3, then $2v + b$ and $2r + b$ agree mod 3. The state needs only the residue, so the update on residues is $r \\mapsto (2r + b) \\bmod 3$ — the mod-3 algebra of the doubling rule.',
        },
        {
          label: 'Compute the six cells',
          formula: '(r, b) \\mapsto (2r + b) \\bmod 3, \\quad r \\in \\{0, 1, 2\\},\\; b \\in \\{0, 1\\}',
          explanation: 'Cell by cell: $(0,0) \\mapsto 0$; $(0,1) \\mapsto 1$; $(1,0) \\mapsto 2$; $(1,1) \\mapsto 3 \\equiv 0$; $(2,0) \\mapsto 4 \\equiv 1$; $(2,1) \\mapsto 5 \\equiv 2$. Six cells, six arrows, two of them loops.',
        },
        {
          label: 'The table is the rule',
          formula: 'f(S_r,\\, b) = S_{(2r + b) \\bmod 3}',
          explanation: 'Each computed cell matches the engine-pinned table exactly — $S_0 \\xrightarrow{0} S_0$, $S_0 \\xrightarrow{1} S_1$, $S_1 \\xrightarrow{0} S_2$, $S_1 \\xrightarrow{1} S_0$, $S_2 \\xrightarrow{0} S_1$, $S_2 \\xrightarrow{1} S_2$ — so nothing was memorized and nothing was guessed: the diagram is the algebra.',
        },
      ],
      result: 'From the state holding residue $r$, reading bit $b$ leads to the state holding $(2r + b) \\bmod 3$ — and the pinned table is exactly these six cells.',
    },
    {
      kind: 'para',
      text: 'Walk the census words through it, prefix by prefix, and the verdicts fall out. $0$: from $S_0$ read $0$ — residue $(2 \\times 0 + 0) \\bmod 3 = 0$ — the run ends in $S_0$: ACCEPT, for the value is $0$ and $0$ IS divisible by $3$. $1$: from $S_0$ read $1$ — residue $1$ — ends in $S_1$: reject, value $1$. $10$: $S_0 \\xrightarrow{1} S_1 \\xrightarrow{0} S_2$ — ends in $S_2$: reject, value $2$. $11$: $S_0 \\xrightarrow{1} S_1 \\xrightarrow{1} S_0$ — ends in $S_0$: ACCEPT, value $3$. $110$: $S_0 \\xrightarrow{1} S_1 \\xrightarrow{1} S_0 \\xrightarrow{0} S_0$ — ACCEPT, value $6$. $111$: $S_0 \\xrightarrow{1} S_1 \\xrightarrow{1} S_0 \\xrightarrow{1} S_1$ — ends in $S_1$: reject, value $7 \\equiv 1$. $1001$: $S_0 \\xrightarrow{1} S_1 \\xrightarrow{0} S_2 \\xrightarrow{0} S_1 \\xrightarrow{1} S_0$ — ACCEPT, value $9$. The engine-pinned census: $0$, $11$, $110$ and $1001$ accept; $1$, $10$ and $111$ reject. Notice what the three states are doing: $111$ ends in $S_1$ (not $S_2$) because $7 \\equiv 1$, and $1001$ ends in $S_0$ because $9 \\equiv 0$ — the states are residues, and residues are all that divisibility ever needed.',
    },
    {
      kind: 'figure',
      caption: 'The accept/reject census, tabled by the engine: the eight pinned words with their lengths, values, final states and verdicts. The accepts — $\\varepsilon$, $0$, $11$, $110$, $1001$ — all end in the double circle $S_0$, and their values $0, 0, 3, 6, 9$ are exactly the multiples of $3$ in the census; the rejects — $1$, $10$, $111$ — end in $S_1$, $S_2$, $S_1$, and their values $1, 2, 7$ are exactly the non-multiples.',
      svg: dm903F4(
        'The accept/reject census table: eight pinned words with lengths, values, final states and verdicts',
        'A table with eight rows, one per pinned word. The header reads word, length, value in decimal, final state, verdict. The rows list the empty string epsilon (length 0, value 0, final state S0, accept), then 0 (1, 0, S0, accept), 1 (1, 1, S1, reject), 10 (2, 2, S2, reject), 11 (2, 3, S0, accept), 110 (3, 6, S0, accept), 111 (3, 7, S1, reject), 1001 (4, 9, S0, accept). Accepting rows are highlighted amber with the verdict in orange; rejecting rows are plain with the verdict in red. A strip summarizes: accepts are epsilon, 0, 11, 110, 1001 — the multiples of 3 — and rejects are 1, 10, 111 with final states S1, S2, S1, none accepting.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration — the full trace of 1001, value by value',
      steps: [
        'Take $w = 1001$ and run it prefix by prefix, carrying the value alongside the state — the two columns the doubling rule keeps in step.',
        'Read $1$: the prefix $1$ has value $1$, and $1 \\bmod 3 = 1$ — the machine moves $S_0 \\to S_1$, the state holding residue $1$.',
        'Read $0$: the prefix $10$ has value $2 = 2 \\times 1 + 0$, and $2 \\bmod 3 = 2$ — the machine moves $S_1 \\to S_2$, residue $2$.',
        'Read $0$: the prefix $100$ has value $4 = 2 \\times 2 + 0$, and $4 \\bmod 3 = 1$ — the machine moves $S_2 \\to S_1$, residue $1$ again: the value grew from $2$ to $4$ while the residue came back around.',
        'Read $1$: the prefix $1001$ has value $9 = 2 \\times 4 + 1$, and $9 \\bmod 3 = 0$ — the machine moves $S_1 \\to S_0$, the accepting state: ACCEPT, for $9 = 3 \\times 3$.',
        'Hence the trace $S_0 \\to S_1 \\to S_2 \\to S_1 \\to S_0$ with values $1, 2, 4, 9$: at every step the state names the value mod 3 — the invariant the L6 proof makes a theorem.',
      ],
      answer: 'On $1001$ the run is $S_0 \\to S_1 \\to S_2 \\to S_1 \\to S_0$ — final state $S_0$, accepting: the value is $9 = 3 \\times 3$, divisible by $3$, and every intermediate state matched its prefix\u2019s value mod 3.',
    },
    {
      kind: 'para',
      text: 'One census word deserves its own paragraph, because it tests the definition rather than the machine: the empty string. A run of $\\varepsilon$ has no steps — the machine starts in $S_0$ and reads nothing — so the final state is the start state, $S_0$. Since $S_0 \\in A$, the machine ACCEPTS $\\varepsilon$, and the engine pins the reason it should: the value of the empty string is $0$ (the empty sum, exactly as 9.1 read the empty string\u2019s length), and $0$ IS divisible by $3$. The convention is not arbitrary bookkeeping — the arithmetic and the machine agree on it, and both agree with the algebra: the strings of value $\\equiv 0 \\pmod 3$ include $\\varepsilon$ because $0 \\equiv 0 \\pmod 3$. This matters for the audit that follows, and it matters for the grammar bridge of section three: the type-3 grammar of 9.1 with the production $S \\to 0S \\mid T$, $T \\to 1T \\mid \\varepsilon$ generates $0^*1^*$ INCLUDING $\\varepsilon$, and a machine for a language with $\\varepsilon$ in it must accept $\\varepsilon$ — which pins a design rule worth stating once: $\\varepsilon \\in L(M)$ exactly when the start state is accepting.',
    },
    {
      kind: 'para',
      text: 'Now the audit — the engine\u2019s own census, run before the prose existed. A trace on eight words is evidence; it is not a proof, and the engine does the honest thing a census can do: it tries everything in reach. It wrote out the $512$ binary numerals from $0$ to $111111111$ — every binary word up to length $9$ — and ran each one through the recognizer, recording the final state and the verdict; then it ran each one through the arithmetic test $\\text{int}(w, 2) \\,\\%\\, 3 = 0$ — read the string as a binary integer, reduce mod 3 — and compared. The two witnesses agreed on every single word: $512$ checks, $512$ agreements, zero disagreements. The census counted $171$ accepted and $341$ rejected, and the accepted set was, on every word, exactly the set the arithmetic certified. The audit includes $\\varepsilon$ (accepted — value $0$), includes all eight census words, and reaches every word up to length $9$. What the audit does NOT do is prove the machine correct — a census never can, because the words are infinite and the census is finite; the proof is the L6 induction on the input, whose invariant the walk on $1001$ already drew: the state is always the value mod 3. The audit is the engine\u2019s floor of honesty; the theorem is the ceiling.',
    },
    {
      kind: 'figure',
      caption: 'The 512-word engine audit, summarized. Left — the per-length census, computed: for each length $1$ through $9$, the number of words, the accepted and the rejected (length $9$ alone carries $256$ words, $85$ of them accepted). Right — the totals: $512$ words, $171$ accepted, $341$ rejected, and agreement with $\\text{int}(w, 2) \\,\\%\\, 3 = 0$ on all $512$ — the recognizer and the arithmetic never once disagreed.',
      svg: dm903F5(
        'The 512-word engine audit: per-length census of words, accepted and rejected counts, and total agreement with the arithmetic',
        'Left panel: a nine-row table, one row per length from 1 to 9, with columns length, words, accepted, rejected — the word counts grow as 2, 2, 4, 8, 16, 32, 64, 128, 256 and the accepted counts track the multiples of 3 in each range. Right panel: the totals — 512 words, every word up to length 9, described as the 512 binary numerals from 0 to 111111111; 171 accepted and 341 rejected; a highlighted box reads agreement 512 of 512, zero disagreements; and a note that the empty string is in the census and is accepted because its value is 0, which is divisible by 3. A strip explains that the engine ran each word through the machine and through the arithmetic int(w, 2) percent 3 equals 0, with agreement on every one, and that the L6 induction explains why the census could never have failed.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why three states — and why no fewer',
      text: 'The mod-3 machine wears exactly one state per residue, and the count is earned twice. It is ENOUGH: three residues carry the whole unbounded property, because the doubling rule never needs more than the current residue — the update $(2r + b) \\bmod 3$ looks no deeper. And it is NECESSARY: the three words $\\varepsilon$, $1$ and $10$ land the machine in three different states $S_0$, $S_1$, $S_2$, and no two of those states behave alike on every suffix — the suffix $0$ takes $S_0$ to acceptance (the value doubles to a multiple of 3) but takes $S_1$ to $S_2$ and $S_2$ to $S_1$, both rejecting; the suffix $1$ takes $S_1$ to acceptance but leaves $S_2$ rejecting. No two states are equivalent, so no two can merge: three is the floor — the machine is MINIMAL, and section three turns the observation into a method: distinguish every pair of states with a suffix, and the unmergeable survivors are the whole machine.',
    },
    /* -------------------------------------------------------------- */
    /* 3. REGULAR LANGUAGES AND KLEENE'S BRIDGE                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Regular Languages and Kleene\u2019s Bridge' },
    {
      kind: 'para',
      text: 'The recognizer built, a class question appears: which languages can a finite automaton recognize at all? The answer is a definition wearing a theorem. In 9.1 the REGULAR languages were carved out by the grammars: type 3, the right-linear grammars whose productions never let the variable stray leftward — $S \\to 0S \\mid T$, $T \\to 1T \\mid \\varepsilon$, deriving $0^*1^*$ — and 9.1 named the bridge without crossing it: each grammar type pairs with an automaton class, and type 3\u2019s partner is the finite automaton. This lesson crosses. The class defined by the machines and the class defined by the grammars turn out to be THE SAME CLASS — not by coincidence but by theorem, and the theorem has a name the exam register prices: Kleene\u2019s theorem. Before stating it, notice how much it settles. It says the bottom storey of 9.1\u2019s hierarchy — type 3, the smallest class — is exactly the reach of the smallest machine; and it says the two descriptions are interchangeable: a grammar can be read off a machine and a machine can be read off a grammar, so GENERATION and RECOGNITION meet at the bottom of the hierarchy. Every higher storey keeps its own, larger machine class — the pushdown automata and Turing machines of section five — and the pairing becomes the whole chapter\u2019s map.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Regular language',
      text: 'A language is REGULAR when some finite automaton recognizes it — when there exists a deterministic finite automaton $M$ with $L(M) = L$, so that membership in $L$ is decided, word by word, by running a fixed finite machine and reading its final state\u2019s verdict. Thus regular is the machine-side name for the type-3 storey of 9.1\u2019s hierarchy: the mod-3 language (divisible by 3) is regular, witnessed by the three-state machine of section two; $0^*1^*$ is regular, witnessed by its type-3 grammar and by a small machine; and the even-0s language of section one is regular, witnessed by 9.2\u2019s re-read register. The definition is honest about its own shape: it is an existence claim — SOME machine — and the theorem that makes the grammar-side description equivalent is Kleene\u2019s theorem, next.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Kleene\u2019s theorem',
      text: 'A LANGUAGE IS REGULAR EXACTLY WHEN SOME FINITE AUTOMATON RECOGNIZES IT. The type-3 grammars of 9.1 generate precisely the languages the finite automata recognize: the right-linear grammars and the finite machines carve the same class from the two sides — generation and recognition agree at the bottom storey of the hierarchy. Thus the bridge 9.1 named is crossed: every type-3 grammar converts into an automaton that recognizes its language, and every automaton converts into a type-3 grammar that generates its language, so neither description outruns the other. The theorem is named for Stephen Cole Kleene, who proved it in 1956 in the costume of regular expressions — the algebra of union, concatenation and the star (the Kleene star, the $*$ of $0^*1^*$) — and the three costumes (grammar, machine, expression) describe one class.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Kleene 1956 — nerve nets, and the star',
      text: 'Stephen Cole Kleene — a logician, Church\u2019s student at Princeton, and the eponym of the Kleene star that 9.1 met in $0^*1^*$ — published Representation of Events in Nerve Nets and Finite Automata in 1956. The question behind the paper was early mathematical neuroscience: Warren McCulloch and Walter Pitts had proposed a 1943 model of nerve nets as on/off units wired in circuits, and Kleene, analyzing what such nets could represent, invented the regular expressions and proved that their languages and the finite automata\u2019s languages coincide. The result became a foundation stone of theoretical computer science: it is why lexical analyzers are built on regular expressions, why the GATE CS register prices it every year, and why this lesson names it on the grammar bridge it completes. The deeper ground — the proofs in full, the algorithmic conversions, the state of the art — belongs to the CS shelf\u2019s Theory of Computation; this book owns the meeting.',
    },
    {
      kind: 'para',
      text: 'Kleene\u2019s theorem equips the regular class with a second inheritance: closure. If $L_1$ and $L_2$ are regular — witnessed by machines $M_1$ and $M_2$ — then three new languages are regular, and each witness is a ONE-LINE CONSTRUCTION. UNION: run both machines at once. Build the PRODUCT machine whose states are pairs $(p, q)$ — $p$ a state of $M_1$, $q$ a state of $M_2$ — moving on each symbol by running both components; the new machine accepts when $p$ accepts OR $q$ accepts. It has at most $|S_1| \\times |S_2|$ states, still finite, and it recognizes $L_1 \\cup L_2$. COMPLEMENT: the same machine, one swap. Keep every state and every transition of $M$ and replace $A$ with $S \\setminus A$ — the accepting and rejecting states trade places, and the modified machine accepts exactly where the original rejected, recognizing the complement $\\overline{L}$. INTERSECTION: the product machine again, accepting when BOTH components accept — or, if you prefer the algebraic route, De Morgan: $L_1 \\cap L_2 = \\overline{\\overline{L_1} \\cup \\overline{L_2}}$, two closures and three one-liners. Each construction is finite, and the moral is worth boxing: the regular languages form a Boolean algebra — closed under union, complement and intersection — and the proof of each closure is a construction you can draw.',
    },
    {
      kind: 'figure',
      caption: 'The closure constructions. Left — union: the product machine runs $M_1$ and $M_2$ in parallel, its states the pairs $(p, q)$, accepting when either component accepts; finite $\\times$ finite stays finite. Right — complement on the pinned machine: the same three circles and six arrows with the accepting set swapped from $\\{S_0\\}$ to $\\{S_1, S_2\\}$ — the machine for binary strings NOT divisible by 3. Union, complement, intersection: each a one-line construction, each still finite.',
      svg: dm903F6(
        'The closure constructions: the product machine for union, and the swapped accepting set for complement',
        'Left panel, union: two rows of small state circles — a machine of p-states and a machine of q-states, some double-circled — with an arrow down to a band reading the pair (p, q), one state of the product machine; a highlighted chip reads accept when p is in A1 OR q is in A2, with the note that at most the product of the state counts is needed, finite times finite is finite. Right panel, complement: the mod-3 machine drawn small with the same six arrows but the double circles moved to S1 and S2 instead of S0 — accepting set A equals S1 and S2 — with the caption that it accepts exactly the strings not divisible by 3, same states, same arrows, one flipped set. A strip states all three closures as one-line constructions and that the regular languages are closed under union, complement and intersection.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration — the complement, on the pinned machine',
      steps: [
        'Take the mod-3 recognizer: three states, $A = \\{S_0\\}$ — the language of binary strings divisible by 3, $\\varepsilon$ included.',
        'Swap the accepting set: $A\u2019 = S \\setminus A = \\{S_1, S_2\\}$ — same states, same six arrows, only the double circles move.',
        'Run the census words through the flipped machine: $1$ (value 1) ends in $S_1$ — ACCEPT; $10$ (2) ends in $S_2$ — ACCEPT; $111$ (7) ends in $S_1$ — ACCEPT.',
        'Check the flips: $0$ (0), $11$ (3), $110$ (6), $1001$ (9) all end in $S_0$ — now rejecting; and $\\varepsilon$ ends in $S_0$ — now rejecting too.',
        'Hence the flipped machine recognizes the strings NOT divisible by 3 — the exact complement, values $\\equiv 1$ or $2 \\pmod 3$ — and the construction was one swap.',
      ],
      answer: 'The complement of the mod-3 language is regular by the one-line construction: swap $A = \\{S_0\\}$ for $\\{S_1, S_2\\}$ — the flipped machine accepts $1$, $10$, $111$ (values 1, 2, 7) and rejects $\\varepsilon$, $0$, $11$, $110$, $1001$ (the multiples of 3).',
    },
    {
      kind: 'para',
      text: 'One more species of machine must be named before the section closes, because the exam register and the CS shelf both lean on it: the NONDETERMINISTIC FINITE AUTOMATON. Designing a DFA is bookkeeping — the machine must track every possibility at once, and the design errors are missed cases. The NFA relaxes exactly that: a state\u2013symbol pair may carry SEVERAL moves, or none; on reading a symbol the machine branches, all branches running at once; and the word is ACCEPTED IF SOME PATH ACCEPTS — one accepting branch suffices, no matter how many others die. The canonical small example: strings ending in $01$. Three states suffice for the guess — $q_0$ looping on both symbols, a $0$-branch from $q_0$ to $q_1$, a $1$-branch from $q_1$ to the accepting $q_2$ — and the design reads exactly like the English: guess that THIS 0 is the one before the final 1. The deterministic machine for the same language needs no guessing but more care: it tracks what the last two symbols were. The two models recognize EXACTLY the same languages — the SUBSET CONSTRUCTION converts any NFA into a DFA whose states are SETS of NFA states (the reachable subsets), at most $2^n$ of them — so nondeterminism buys no new language, only shorter designs. The construction, its cost analysis, and the simulations beyond it are the CS shelf\u2019s Theory of Computation ground — named forward, never re-taught.',
    },
    {
      kind: 'figure',
      caption: 'The NFA for strings ending in $01$, and the subset construction. Left — three states: $q_0$ loops on $0, 1$; on $0$ from $q_0$ the machine takes BOTH the loop and the advance to $q_1$ (the nondeterminism, amber); $q_1$ advances to the accepting $q_2$ on $1$. Run $1001$: the reachable set ends $\\{q_0, q_2\\}$ — some path accepts — ACCEPT; run $11$: the reachable set ends $\\{q_0\\}$ — reject. Right — the subset construction, computed: three reachable subsets $\\{q_0\\}$, $\\{q_0, q_1\\}$, $\\{q_0, q_2\\}$, the last accepting — a three-state DFA for the same language.',
      svg: dm903F7(
        'The NFA for strings ending in 01 with some-path acceptance, and the subset construction computing its DFA',
        'Left panel: a three-state machine — q0 with a loop labelled 0, 1 and a start arrow; an arrow labelled 0 from q0 to q1; an arrow labelled 1 from q1 to q2, drawn as a double circle; a note highlights that on 0 from q0 the machine takes both the loop and the advance, and that a word is accepted when some branch ends in the double circle. Two run boxes: run 1001, the reachable set ends q0 and q2 — ends in 01, accept; run 11, the reachable set ends q0 — no path reaches q2, reject. Right panel: the subset construction as a three-row table — state, on 0, on 1 — the set q0 going to q0 q1 on 0 and q0 on 1; the set q0 q1 going to q0 q1 on 0 and q0 q2 on 1; the set q0 q2 going to q0 q1 on 0 and q0 on 1, highlighted as accepting because it contains q2 — three reachable subsets, a three-state DFA for the same language. A strip states that the NFA is easier to design, the DFA easier to run, that the two models recognize exactly the same languages, and that the depth belongs to the CS shelf.',
      ),
    },
    {
      kind: 'para',
      text: 'Close the section with the question every engineer asks of a machine: can it be smaller? Two states of a DFA are EQUIVALENT when no suffix separates them — when every continuation leads both to the same verdict, accept together or reject together. Equivalent states are redundant: merge them and the language does not change, so the honest machine has no two of them. The census for the pinned recognizer: NO TWO STATES ARE EQUIVALENT, each pair distinguished by some suffix — the suffix $0$ separates $S_0$ from $S_1$ (from $S_0$ it ends accepting in $S_0$; from $S_1$ it ends rejecting in $S_2$) and also $S_0$ from $S_2$ (from $S_2$ it ends rejecting in $S_1$); the suffix $1$ separates $S_1$ from $S_2$ (from $S_1$ it ends accepting in $S_0$; from $S_2$ it ends rejecting in $S_2$). So the mod-3 machine is MINIMAL — three states, no two equivalent, no merge survives — and the minimal-machine census is exactly what its name says: the fewest states any recognizer of the language can carry, priced by the pairwise suffix witnesses. The general method — test every pair, merge the indistinguishable, keep the survivors — is machine minimization, and the theorem behind it (the Myhill–Nerode theorem) is the CS shelf\u2019s register, named forward. One caution the exam loves: minimality is about STATES, not arrows — the three-state census is earned by distinguishability, never by counting edges.',
    },
    {
      kind: 'figure',
      caption: 'The minimal-machine census, computed. Each pair of states, run on its separating suffix: $0$ separates $S_0$ from $S_1$ ($S_0 \\to S_0$ accept, $S_1 \\to S_2$ reject) and $S_0$ from $S_2$ ($S_2 \\to S_1$ reject); $1$ separates $S_1$ from $S_2$ ($S_1 \\to S_0$ accept, $S_2 \\to S_2$ reject). No two states equivalent — each pair distinguished by some suffix of length 1 — so no merge survives: the mod-3 machine is minimal, three states, and that is the census.',
      svg: dm903F8(
        'The pairwise suffix witnesses: each of the three state pairs distinguished by a one-symbol suffix, proving the mod-3 machine minimal',
        'A table of three rows, one per state pair. Row one, the pair S0 and S1, suffix 0: from S0 the suffix ends in S0, accept; from S1 it ends in S2, reject. Row two, the pair S0 and S2, suffix 0: from S0 the suffix ends in S0, accept; from S2 it ends in S1, reject. Row three, the pair S1 and S2, suffix 1: from S1 the suffix ends in S0, accept; from S2 it ends in S2, reject. Each row notes that the same suffix gives two different verdicts, so the states are not equivalent. A side panel defines equivalent states as mergeable and distinguishable states as keep-both, and concludes that here no two are equivalent, so three states is the census and the machine is minimal. A strip states the minimization method and names Myhill-Nerode as the CS shelf\u2019s register.',
      ),
    },
    /* -------------------------------------------------------------- */
    /* 4. THE WALL: WHAT FINITENESS CANNOT DO                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Wall: What Finiteness Cannot Do' },
    {
      kind: 'para',
      text: 'Three states recognized divisibility by 3 — an unbounded arithmetic property — and the natural next question is: can a finite machine recognize EVERYTHING? The answer is no, and the proof is one of the most beautiful pigeonhole arguments in the undergraduate canon. Fix any deterministic finite automaton and call its number of states $p$. Run any word $w$ with $|w| \\geq p$: the run visits $|w| + 1$ states — the start state, plus one more per symbol — which is more states than the machine owns. So SOME STATE REPEATS along the run: pigeonhole, nothing deeper. Now read the repeat as a loop: the segment $y$ of the word between the two visits starts and ends in the same state, which means the machine cannot tell $y$ from no $y$ or from two copies of $y$ — after the loop it is exactly where it was, and the rest of the run proceeds identically. Write $w = xyz$ with $x$ before the loop, $y$ the loop, $z$ the remainder: then the whole family $xz$, $xyz$, $xyyz$, $xyyyz$, $\\ldots$ — the loop cut out, the word itself, the loop twice, three times — shares ONE verdict. If $w$ is accepted, every pumped variant is accepted; if $w$ is rejected, every variant is rejected. A regular language cannot contain one long word without containing its whole pumped family. That is the price of finiteness, and it has a name.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The pumping lemma (for regular languages)',
      text: 'If $L$ is a regular language, then there exists a PUMPING LENGTH $p$ such that every word $w \\in L$ with $|w| \\geq p$ can be written $w = xyz$ with three properties: (1) $|xy| \\leq p$ — the loop lives in the first $p$ symbols; (2) $|y| \\geq 1$ — the loop is nonempty; (3) $xy^i z \\in L$ for every $i \\geq 0$ — the loop can be cut out ($i = 0$), left alone ($i = 1$) or repeated ($i = 2, 3, \\ldots$). Thus every sufficiently long word of a regular language carries, near its head, a pumpable loop whose every repetition stays in the language. The lemma\u2019s direction is ONE WAY — regular implies pumpable — and that single direction is exactly what a non-regularity proof needs, as the classic witness is about to show.',
    },
    {
      kind: 'equation',
      latex: 'L \\text{ regular} \\;\\Longrightarrow\\; \\exists p \\geq 1 \\;\\forall w \\in L,\\; |w| \\geq p:\\; \\exists x, y, z \\;\\big( w = xyz \\;\\wedge\\; |xy| \\leq p \\;\\wedge\\; |y| \\geq 1 \\;\\wedge\\; xy^i z \\in L \\;\\forall i \\geq 0 \\big)',
      note: 'The pumping lemma as one sentence. Contrapositive (the working form): if for every $p$ some word $w \\in L$ with $|w| \\geq p$ has NO valid split — every candidate $y$ fails some $i$ — then $L$ is NOT regular.',
    },
    {
      kind: 'figure',
      caption: 'The pumping lemma, drawn. Top — a run of $|w| \\geq p$ symbols through $p$ states: some state repeats (here $q_2$, at positions 2 and 5 — the amber circles), and the segment between the two visits is the loop $y$. Beneath the brackets: $x$ before the loop, $y$ the loop, at least one symbol, within the first $p$ symbols, $z$ the remainder. The pumped family: $i = 0$ cuts the loop out, $i = 1$ is the word itself, $i = 2, 3, \\ldots$ repeat it — every variant lands the machine in the SAME final state, so every variant is accepted.',
      svg: dm903F9(
        'The pumping-lemma panel: a repeated state along a long run, the loop between the two visits, and the pumped family all accepted',
        'Top: a row of eight small state circles connected by arrows, with the third and sixth drawn in amber and labelled the same state q2 revisited; a dashed amber arc spans them, labelled the loop y. Brackets beneath split the word into x before the loop, y the loop of at least one symbol, and z after the loop, with a note that p states and a word of length at least p force a repeated state by pigeonhole. Below: four bars labelled i = 0, 1, 2, 3, each a strip with a teal x-block, amber y-blocks (none, one, two, three), and a teal z-block, each ending with the note that the variant is in L — cut out, the word itself, the loop twice, the loop three times. A strip states that every pumped variant lands the machine in the same final state, so all are accepted together, and gives the pigeonhole reading of finiteness.',
      ),
    },
    {
      kind: 'para',
      text: 'Now the classic witness — the language 9.1 has carried since its first section: $0^n 1^n$, the equal blocks, all the 0s then all the 1s, in equal number — $01$, $0011$, $000111$, derived by 9.1\u2019s grammar $G_1$ with productions $S \\to 0S1 \\mid 01$, one derivation per $n$, the unique parse. The grammar makes the language look easy; the wall says no automaton recognizes it. The proof, sketched here in full costume and proved carefully at the top of the exercise ladder: suppose, for contradiction, that some DFA with $p$ states recognized $0^n 1^n$. Take $w = 0^p 1^p$ — in the language, and of length $2p \\geq p$. The pumping lemma\u2019s split forces $y$ inside the first $p$ symbols — and the first $p$ symbols of $w$ are all 0s — so $y = 0^k$ for some $1 \\leq k \\leq p$. Pump with $i = 0$: the word $0^{p-k} 1^p$ has fewer 0s than 1s, so it is NOT in the language. But the lemma demands $xy^0 z \\in L$ for ALL $i$ — contradiction. No split survives; no machine exists. And the dead state returns to explain the failure in engineering terms: to recognize the equal blocks, a machine must track HOW MANY 0s it has seen — one fresh state per count, an unbounded chain — and any attempt to reuse a state (to close the chain) creates a loop, and the loop pumps: the machine that must track unbounded structure CANNOT CLOSE. Every closure is a lie about the count.',
    },
    {
      kind: 'derivation',
      title: 'The witness falls — $0^n 1^n$ is not regular',
      statement: 'Claim: no finite automaton recognizes $L = \\{0^n 1^n : n \\geq 1\\}$. The proof is the pumping lemma run as a contradiction, and every step is forced.',
      steps: [
        {
          label: 'Suppose a machine exists',
          formula: '\\text{assume } L \\text{ regular, with pumping length } p',
          explanation: 'For contradiction: if $L$ were regular, Kleene\u2019s theorem would hand us a finite automaton, and the pumping lemma would hand us its pumping length $p$ — the state count works.',
        },
        {
          label: 'Choose the word',
          formula: 'w = 0^p 1^p \\in L, \\quad |w| = 2p \\geq p',
          explanation: 'The witness word: equal blocks of length $p$, genuinely in the language, and long enough for the lemma to apply.',
        },
        {
          label: 'Force the split',
          formula: '|xy| \\leq p \\;\\wedge\\; |y| \\geq 1 \\;\\Longrightarrow\\; y = 0^k,\\; 1 \\leq k \\leq p',
          explanation: 'The first $p$ symbols of $w$ are all 0s, so both $x$ and $y$ sit entirely in the 0-block: $y$ is a nonempty block of 0s. This is the step the witness was built for.',
        },
        {
          label: 'Pump and break',
          formula: 'xy^0 z = 0^{p-k} 1^p \\notin L \\;\\text{ but the lemma demands } xy^0 z \\in L',
          explanation: 'Cutting the loop removes $k$ zeros: the counts go unequal, $p - k \\neq p$, and an unequal-count word is not in $L$. The lemma\u2019s all-$i$ guarantee fails at $i = 0$.',
        },
      ],
      result: 'The assumed machine cannot exist: $0^n 1^n$ is NOT regular — the classic witness, engine-pinned and derived by 9.1\u2019s $G_1$, recognized by no automaton.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The regular/non-regular confusion — three traps',
      text: '(1) NOT REGULAR IS NOT NON-COMPUTABLE. $0^n 1^n$ is not regular but IS context-free — 9.1\u2019s $G_1$ derives it — and it is recognized easily by a machine with a stack. The pumping lemma kills the FINITE machine, never the grammar and never the computability. (2) THE LEMMA RUNS ONE WAY. Regular implies pumpable — but pumpable does NOT imply regular: there exist non-regular languages all of whose long words pump. So the lemma proves NON-regularity (by contrapositive) and can never prove regularity; the exam\u2019s classic distractor claims the reverse direction. To prove a language regular, EXHIBIT a machine — the mod-3 register is the model answer. (3) NON-REGULARITY IS CLOSED UNDER COMPLEMENT. If $L$ is non-regular and $\\overline{L}$ were regular, then the complement of $\\overline{L}$ — which is $L$ itself — would be regular by the closure census, a contradiction. So the complement of $0^n 1^n$ is non-regular too, and any distractor that calls it regular dies on one line of closure.',
    },
    {
      kind: 'para',
      text: 'The balanced world falls with it. Lesson 9.1\u2019s second pinned grammar, $G_2$ with productions $S \\to aSb \\mid bSa \\mid SS \\mid \\varepsilon$, derives the balanced strings — ab, ba, abab, abba, baab, baba, aabb, bbaa engine-enumerated at length 4 — and the balanced world contains $a^p b^p$ (derive it: $S \\Rightarrow aSb$ taken $p$ times, then $S \\to \\varepsilon$ — all the $a$s, then all the $b$s, equal counts). The pumping argument transfers without modification: any split of $w = a^p b^p$ with $|xy| \\leq p$ puts $y = a^k$ in the $a$-block, pumping at $i = 0$ gives $a^{p-k} b^p$, the counts go unequal, and no balanced string has unequal counts — contradiction. The balanced world is NOT regular, and the honest consequence lands where the compiler lives: the parenthesis matcher — the heart of every parser — needs a STACK, not a finite memory, because matching counts is tracking unbounded structure. That is the pushdown automaton, 9.1\u2019s type-2 partner, and Data Structures owns the parser that implements it, named forward. A DFA cannot parse parentheses; this is not an engineering shortcoming but a theorem.',
    },
    {
      kind: 'para',
      text: 'Stand at the wall and look over it honestly, because the map matters as much as the limit. Beyond the regular languages the hierarchy of 9.1 continues upward, and every storey has its own machine: the CONTEXT-FREE languages (type 2) are recognized by the PUSHDOWN AUTOMATON — a finite automaton plus one unbounded stack, exactly the counter the parenthesis matcher needs; the CONTEXT-SENSITIVE languages (type 1) by the linear bounded automaton, 9.1\u2019s named forward register; and at the top, the RECURSIVELY ENUMERABLE languages (type 0) by the Turing machine, whose unbounded tape is the doorstep of the next section. The wall this section proved is the hierarchy\u2019s first strict edge made machine-visible: finite memory recognizes exactly the regular storey, no more — $0^n 1^n$ is over the wall, and a stack lifts a machine over it. What the machines over the wall are, what they can and cannot do, and the proofs about them belong to the Theory of Computation shelf and Mathematical Logic\u2019s computability chapter — the no-duplication contract of this book, named forward, never re-taught. This section\u2019s own ground is the wall itself: stated, proved, and walked on the classic witness.',
    },
    /* -------------------------------------------------------------- */
    /* 5. THE TURING DOORSTEP                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Turing Doorstep' },
    {
      kind: 'para',
      text: 'Meet, in one paragraph, the machine that lives over the wall. A TURING MACHINE is a finite automaton with two promotions. First, the memory: instead of a fixed set of states alone, the machine owns a TAPE of cells stretching without bound in both directions, each cell holding one symbol, and a READ/WRITE HEAD scanning exactly one cell. Second, the step: on each move the machine READS the scanned symbol, WRITES a symbol into that cell (possibly the same one), moves the head ONE CELL LEFT or ONE CELL RIGHT, and changes state — all four acts in one step, governed by the transition function on the present state and the scanned symbol. The finite control is a DFA\u2019s soul; the tape is the difference. Where the finite automaton\u2019s memory is its state and nothing else — the wall of section four — the Turing machine writes its memory on the tape as it goes: it can COUNT without limit, tally without limit, remember without limit, because the tape never runs out. The wall falls: matched blocks of every height — the $0^n 1^n$ register the pumping lemma closed to finite machines — are writable, countable and checkable by a machine with tape. What such machines recognize is pinned exactly: the RECURSIVELY ENUMERABLE languages, 9.1\u2019s type-0 storey — the top of the grammar hierarchy, the top of the machine hierarchy, and the top of this book\u2019s ambition.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Turing machine (a compact meeting)',
      text: 'A TURING MACHINE is a five-part object $M = (S, I, \\Gamma, f, s_0)$: a finite set $S$ of states; an input alphabet $I$; a TAPE ALPHABET $\\Gamma \\supseteq I$ containing a distinguished BLANK symbol; a transition function $f : S \\times \\Gamma \\to S \\times \\Gamma \\times \\{L, R\\}$ — read the scanned symbol, write a symbol, move one cell left or right, change state, all at once; and the start state. The machine recognizes the words on which some run reaches an accepting state. Thus a Turing machine recognizes exactly the RECURSIVELY ENUMERABLE languages — the type-0 storey of 9.1\u2019s Chomsky hierarchy — and the recognition is honest about halting: a word outside the language may be rejected or may run forever; decidability (always halting) is the sharper register the CS shelf owns, named forward with the rest.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Turing 1936 — and the Church\u2013Turing thesis',
      text: 'Alan Turing, at twenty-three, published On Computable Numbers, with an Application to the Entscheidungsproblem in 1936 — before any stored-program computer existed. The paper defined the machine now called the Turing machine, proved the universal machine exists (one machine that simulates any other, given its description on tape — the mathematical seed of the stored-program computer), and answered Hilbert\u2019s decision problem in the negative. Alonzo Church, Turing\u2019s doctoral supervisor, had reached the same negative answer through the lambda calculus months earlier, and the equivalence of the two models is stated as the CHURCH\u2013TURING THESIS: every effectively computable function — every computation a human or machine can carry out by mechanical rule — is computable by a Turing machine. A thesis, not a theorem: it pins a definition, not a proof, and the exam register respects the distinction. The war years at Bletchley Park, the ACE, and the founding of computer science itself are Mathematical Logic\u2019s and the CS shelf\u2019s story to tell — this book names them at the door and stops.',
    },
    {
      kind: 'para',
      text: 'Now the census, drawn once and named honestly: the strict chain of machines, DFA ⊂ PDA ⊂ TM — each inclusion strict, each class witnessed. At the bottom, the FINITE AUTOMATA of this lesson: finite memory only, recognizing exactly the REGULAR languages (type 3) — $0^*1^*$, the even-0s language, the mod-3 register, every machine this chapter drew. One step up, the PUSHDOWN AUTOMATA: a finite control plus one unbounded stack, recognizing the CONTEXT-FREE languages (type 2) — and the strictness of the first inclusion is witnessed by $0^n 1^n$ itself: context-free (9.1\u2019s $G_1$ derives it), not regular (this lesson\u2019s pumping lemma), so the stack genuinely beats the finite memory. At the top, the TURING MACHINES: finite control plus unbounded tape, recognizing the RECURSIVELY ENUMERABLE languages (type 0) — and the second strictness is witnessed by $a^n b^n c^n$, the three matched blocks: context-sensitive, not context-free (9.1 named it forward), recognized by a Turing machine, so the tape genuinely beats the stack. And there is honest ground beyond even the top: there exist languages NO Turing machine recognizes — the counting argument (countably many machines, uncountably many languages) — and the halting problem lives on that boundary; both are the Theory of Computation\u2019s and Mathematical Logic\u2019s computability chapter\u2019s own ground, named forward, never re-taught.',
    },
    {
      kind: 'table',
      caption: 'The machine\u2013language hierarchy census — 9.1\u2019s grammar types and this chapter\u2019s machine classes, one row per storey, with the boundary witness that proves each inclusion strict. The bottom row is this lesson\u2019s own ground; the two above it are named forward to the CS shelf.',
      head: ['the machine', 'its memory', 'the languages it recognizes', 'grammar type (9.1)', 'the boundary witness'],
      rows: [
        ['finite automaton (DFA / NFA)', 'a finite set of states', 'the regular languages', 'type 3', '0ⁿ1ⁿ — context-free, NOT regular (this lesson\u2019s pumping lemma)'],
        ['pushdown automaton', 'states + one unbounded stack', 'the context-free languages', 'type 2', 'aⁿbⁿcⁿ — context-sensitive, NOT context-free (named forward)'],
        ['Turing machine', 'states + an unbounded tape', 'the recursively enumerable languages', 'type 0', 'beyond: languages no TM recognizes — the counting argument (CS shelf)'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The strict chain. Inner box — the finite automata, this lesson\u2019s machines: $0^*1^*$, the mod-3 language, even length, ends in 01, contains 11 — all regular. The first boundary witness, in the annulus: $0^n 1^n$ — context-free ($G_1$ derives it), not regular — over the finite wall. Middle box — the pushdown automata and the context-free languages. The second boundary witness: $a^n b^n c^n$ — context-sensitive, not context-free — over the stack wall. Outer box — the Turing machines and the recursively enumerable languages. Each inclusion strict, each class witnessed.',
      svg: dm903F10(
        'The strict chain drawn as nested boxes: finite automata inside pushdown automata inside Turing machines, each boundary witnessed',
        'Three nested rounded boxes. The outer box is labelled Turing machines, unbounded tape, read/write head, the recursively enumerable languages, type 0. The middle box is labelled pushdown automata, finite control plus one unbounded stack, the context-free languages, type 2. The inner box is labelled finite automata, DFA and NFA, finite memory only, the regular languages, type 3, and lists the regular registers: 0 star 1 star, the mod-3 language divisible by 3, even length, strings ending in 01, strings containing 11 — with a badge reading this lesson\u2019s machines. Between the inner and middle boxes, a witness strip reads 0 to the n 1 to the n — context-free, not regular — over the finite wall by this lesson\u2019s pumping lemma. Between the middle and outer boxes, a second witness strip reads a to the n b to the n c to the n — context-sensitive, not context-free — over the stack wall. A strip states that each inclusion is strict and each class witnessed, and that the proofs above the wall belong to the CS shelf, named forward.',
      ),
    },
    {
      kind: 'figure',
      caption: 'The Turing doorstep. The unbounded tape with the read/write head scanning one cell; the finite control — a DFA\u2019s soul — driving it; each step: read the scanned cell, write a symbol, move left or right, change state. The census of the three machines beneath — DFA: finite memory, regular; PDA: plus a stack, context-free; TM: plus unbounded tape, recursively enumerable — with the Church\u2013Turing thesis named: every effectively computable function is Turing-computable. This book stops at the door.',
      svg: dm903F11(
        'The Turing doorstep panel: the unbounded tape, the read/write head, the finite control, and the census of the three machine classes',
        'A row of eight tape cells holding the symbols 1 0 1 1 0 1 0 0, with ellipses on both sides and a note that the tape is unbounded in both directions; an arrow labelled the read/write head points into one cell. Below, a rounded box labelled the finite control, a DFA\u2019s soul of states and transitions, with the step rule: read the scanned cell, write a symbol, move left or right, change state. Three chips census the machines: DFA with finite memory and the regular languages; PDA plus a stack and the context-free languages; TM plus unbounded tape and the recursively enumerable. A highlighted band names the Church-Turing thesis — every effectively computable function is Turing-computable, named, not proved — and a line states that this book stops at the door, with Theory of Computation and Mathematical Logic\u2019s computability chapter owning the room. A strip notes that the Turing machine recognizes exactly the recursively enumerable languages and that the unbounded tape falls the finite wall.',
      ),
    },
    {
      kind: 'para',
      text: 'The doorstep metaphor earns one paragraph of honesty about this book\u2019s arc. Chapter 1 assembled the logic toolkit; chapters 2 through 8 built the discrete structures — sets and functions, sequences and sums, induction, counting, relations, graphs, trees, Boolean algebra, combinatorial arguments — and chapter 9 has now turned them on computation itself: 9.1 the languages and the grammars that generate them, 9.2 the transducers that answer, and this lesson the recognizers that decide, the wall that bounds them, and the doorstep where the bigger machines begin. Everything on this side of the door — the DFA, the verdict census, the doubling rule, Kleene\u2019s bridge, the closure constructions, the pumping lemma, the witness — is discrete mathematics: finite structures, total functions, induction, pigeonhole. Everything on the far side — the Turing machine\u2019s theory, decidability and the halting problem, computability and its limits — is the Theory of Computation shelf\u2019s and Mathematical Logic\u2019s computability chapter\u2019s own ground, and this book hands it over the threshold with the table and the two figures above. Chapter 10, The Synthesis and the Doorstep, closes the book: the craft census — which structure, which proof — the book in one page, from toolkit to circuits and machines, and the doorsteps named honestly, computation among them. This lesson is the last technical door of chapter 9, and the quiz and the ladder that follow are the keys.',
    },
    /* -------------------------------------------------------------- */
    /* 6. THE EXAM SHAPE AND THE CLOSING ARC                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exam Shape and the Closing Arc' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The GATE CS register — four costumes, every number engine-pinned',
      text: '(1) TRACE-THE-DFA. Given the diagram and a word, give the final state and the verdict — the pinned register is the model answer: on the mod-3 machine, run $10101$: $S_0 \\to S_1 \\to S_2 \\to S_2 \\to S_1 \\to S_0$ — value $21 = 3 \\times 7$, ACCEPT; run $1110$: $S_0 \\to S_1 \\to S_0 \\to S_1 \\to S_2$ — value $14 \\equiv 2$, reject; and the census words 0, 1, 10, 11, 110, 111, 1001 are the drills to run cold. (2) REGULAR-OR-NOT. The standing pairs: even length — REGULAR, two states alternating; contains 11 — REGULAR, three states with a dead-state sink; $0^n 1^n$ — NOT regular (pump); the balanced world — NOT regular (pump $a^p b^p$); $0^*1^*$ — REGULAR, the type-3 grammar of 9.1. The two-step discipline: try to build the machine; if the property forces unbounded counting, pump. (3) THE MINIMAL-MACHINE CENSUS. Distinguish every state pair with a suffix — the mod-3 register: $0$ separates $S_0$ from $S_1$ and from $S_2$; $1$ separates $S_1$ from $S_2$ — three states, no two equivalent, MINIMAL. (4) STATEMENT-MATCHING. Kleene\u2019s theorem (regular iff recognizable — both directions), the pumping lemma (regular implies pumpable — ONE direction only), the closure census (union, complement, intersection — all three closed): each is matched against near-miss distractors that swap a direction or drop a complement.',
    },
    {
      kind: 'para',
      text: 'Name the chapter\u2019s arc one last time, because the placement question is the exam\u2019s final costume and the book\u2019s own census. Lesson 9.1 owned the generative side: alphabets, strings, grammars, derivations, the Chomsky hierarchy with the strict inclusions and the witness pair, ambiguity named. Lesson 9.2 owned the transducers: Mealy and Moore, output on transitions and on states, the unit-delay register, the vending machine, the census $|\\text{output}| = |\\text{input}|$ versus $+1$. This lesson owned the recognizers and the meeting itself: the DFA and the verdict census, the mod-3 machine with its doubling rule, its census and its 512-word audit, Kleene\u2019s theorem completing the grammar bridge, the closure constructions, the NFA and the subset construction, minimality, and the wall — the pumping lemma, the witness $0^n 1^n$, the dead state, the balanced world, the honest door. The chapter\u2019s contract held at every line: this book owns the discrete meeting; Theory of Computation owns the Turing ground and the proofs; Mathematical Logic owns computability; Data Structures owns the parser; Digital Logic Design owns the sequential circuit. The book\u2019s closing arc stands behind the chapter: next comes chapter 10, The Synthesis and the Doorstep — the craft census, the book in one page, the doorsteps named honestly — and the mathematics you carry there is the mathematics this lesson just finished building: a finite machine, an honest verdict, and a proof that the wall is real.',
    },
    /* -------------------------------------------------------------- */
    /* quiz — 5 × 5 on the pinned key [0, 1, 4, 1, 3]                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Quiz — the recognizer, censused',
      items: [
        {
          q: 'The pinned mod-3 recognizer — which census of verdicts is the engine-pinned one?',
          options: [
            '0, 11, 110 and 1001 accept — 1, 10 and 111 reject — and the empty string accepts too, for its value is 0 and 0 IS divisible by 3',
            '0, 10, 111 and 1001 accept — 1, 11 and 110 reject — the census of even values',
            'every word ending in 0 accepts — divisibility by 3 reads straight off the last bit, as it does for mod 2',
            'all seven non-empty census words accept — three states remember the whole value, so nothing is refused',
            'none of the eight census words accepts — the machine recognizes only the empty string',
          ],
          answer: 0,
          explain: 'The engine ran the census before the prose: reading each word as a binary numeral, 0 has value 0, 11 has 3, 110 has 6 and 1001 has 9 — all divisible by 3, all ending in the accepting state S0, the double circle — while 1 (value 1, final state S1), 10 (value 2, final state S2) and 111 (value 7 ≡ 1, final state S1) all reject — and the empty string is accepted because its run ends where it starts, in S0, with value 0. So option (a) is the pinned register. Option (b) swaps the classes: 10 is 2 (rejects in S2) and 111 is 7 (rejects in S1), while 11 = 3 and 110 = 6 accept — the option reads an even-value census that the mod-3 machine never produces. Option (c) is the MOD-2 machine\u2019s law: for divisibility by 2 the last bit IS the verdict, but for mod 3 the doubling rule couples all three states, and 10 ends in 0 yet rejects. Option (d) forgets finiteness: three states hold three residues, not unbounded values — the census pins four acceptors among the seven non-empty words, not seven. Option (e) inverts the register: the machine accepts exactly the multiples of 3, ε among them — 0, 11, 110 and 1001 are all accepted.',
        },
        {
          q: 'The doubling rule: a state holds r, the value read so far taken mod 3. The machine reads the next bit b. Which residue does the new state hold?',
          options: [
            '(r + b) mod 3 — the bit is added to the residue, with no doubling',
            '(2r + b) mod 3 — appending a bit doubles the value and adds the bit',
            '(2b + r) mod 3 — the bit doubles and the residue rides along',
            '(3r + b) mod 3 — appending triples the residue in this base',
            'r — one bit cannot change the residue',
          ],
          answer: 1,
          explain: 'Appending a bit b to a binary numeral of value v gives the new value 2v + b — the old bits shift one place left and the new bit rides in at the units place (101 = 5; append 1: 1011 = 11 = 2 × 5 + 1). Reducing mod 3, if v ≡ r then 2v + b ≡ 2r + b, so the residue update is r → (2r + b) mod 3 — option (b) — and its six cells ARE the machine\u2019s six transitions. Option (a) forgets the doubling: (r + b) mod 3 would send the prefix 10 to residue 1, but 10 has value 2 and the census pins it rejecting in S2, the residue-2 state. Option (c) doubles the wrong quantity — the bit is the addend, not the factor; (2b + r) mod 3 would make both states after 0 and 1 read the same on the next bit, collapsing the census the engine audited. Option (d) trips over the base: appending triples nothing — in base 2, appending is doubling — and (3r + b) mod 3 = b mod 3 collapses the machine to the last bit, which is the mod-2 story. Option (e) freezes the machine: residues change on every bit — 111 walks S0 → S1 → S0 → S1 — and a frozen machine would contradict the 512-word audit, on which residues change constantly.',
        },
        {
          q: 'The engine audit of the pinned recognizer — what exactly did it verify?',
          options: [
            'agreement with int(w, 2) % 3 == 0 on all 128 words up to length 7',
            'agreement on all 256 words up to length 8, with the empty string excluded as having no value',
            'that every accepted word has even length — the audit\u2019s census of lengths',
            'that the machine halts on every input — no transition is ever undefined',
            'agreement with int(w, 2) % 3 == 0 on every word up to length 9 — all 512 words, the empty string included',
          ],
          answer: 4,
          explain: 'The pin: the engine ran the recognizer against the arithmetic test int(w, 2) % 3 == 0 on every word up to length 9 — all 512 of them, the binary numerals from 0 to 111111111 — and the two witnesses agreed on every one: 512 checks, 512 agreements, 171 accepted, 341 rejected. Option (e) states exactly this. Option (a) undercounts the census twice — length 9, not 7, and 512 words, not 128. Option (b) is doubly wrong: the census reaches length 9 with 512 words, and the empty string is not an exception — its value is 0 and 0 IS divisible by 3, so ε is accepted, matching S0\u2019s double circle. Option (c) misprices what was audited: the audit compares the machine to arithmetic, not word to length — the accepted words include 11 and 1001 (even length) but also 0 and 110 (odd length). Option (d) is true of every DFA by definition — the transition function is total, so halting is never in question — but it is not the audit, which tested arithmetic agreement on all 512 words.',
        },
        {
          q: 'Kleene\u2019s theorem — which statement is the theorem, the way the engine pins it?',
          options: [
            'Every language is recognized by some finite automaton — finitely many states always suffice',
            'A language is regular exactly when some finite automaton recognizes it — the type-3 grammars and the machines carve the same class',
            'A language is regular exactly when some context-free grammar generates it — the hierarchy\u2019s middle storey',
            'If every sufficiently long word of a language can be pumped, the language is regular — the pumping lemma, reversed',
            'The regular languages are closed under union and intersection but not complement — the closure census',
          ],
          answer: 1,
          explain: 'Kleene\u2019s theorem (Stephen Cole Kleene, 1956): a language is regular EXACTLY when some finite automaton recognizes it — an iff with both directions, completing the bridge 9.1 named: the type-3 grammars generate precisely the recognizable languages, so generation and recognition agree at the hierarchy\u2019s bottom storey. Option (b) is the pinned statement. Option (a) is the wall this lesson proves false: $0^n 1^n$ is derived by 9.1\u2019s G1 yet NO automaton recognizes it — the pumping lemma\u2019s classic witness. Option (c) misprices the storey: context-free grammars reach the whole type-2 class, which is strictly larger — the regular languages are type 3, and G1 itself witnesses the gap. Option (d) runs the pumping lemma BACKWARDS: the lemma says regular implies pumpable, one direction only — pumpability does not force regularity, which is why the lemma proves non-regularity and never regularity. Option (e) breaks the closure census: the regular languages are closed under union, intersection AND complement — the complement construction is the one-line swap of the accepting set.',
        },
        {
          q: 'The mod-3 machine is minimal — 3 states, no two equivalent. What does that mean, and why does it hold here?',
          options: [
            'It has the fewest arrows of any equivalent machine — six is the floor',
            'Its states are pairwise inequivalent because S0 is the only accepting state — one accepting state forces minimality',
            'It cannot be minimized because its states are unreachable — every minimization stalls',
            'No two states are equivalent: each pair is distinguished by some suffix — 0 separates S0 from S1 and from S2, and 1 separates S1 from S2 — so no merge survives',
            'It is minimal because it recognizes a finite language — finite languages need exactly three states',
          ],
          answer: 3,
          explain: 'Two states are equivalent when no suffix leads one to accept and the other to reject; equivalent states could merge without changing the language. The census here, computed by running the suffixes: the suffix 0 takes S0 to S0 (accept) but takes S1 to S2 (reject) and S2 to S1 (reject) — so 0 separates S0 from both partners; the suffix 1 takes S1 to S0 (accept) but leaves S2 in S2 (reject) — so 1 separates the last pair. No two states equivalent, each pair distinguished by some suffix: no merge survives, and three states is the floor — option (d). Option (a) counts arrows, not states — minimality is priced by distinguishability, never by the edge count. Option (b) has it backwards: one accepting state forces nothing — a machine can carry one accepting state and still have mergeable rejecting states; it is the suffix witnesses that earn the census. Option (c) is the opposite of the truth: all three states are reachable (ε reaches S0, 1 reaches S1, 10 reaches S2), and minimization is exactly the merge that succeeds between EQUIVALENT states — here no pair qualifies. Option (d) misprices the language: the mod-3 language is infinite — infinitely many binary multiples of 3 — and the state count tracks the three residues, not any finiteness.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Recognizer Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the five-part definition of a deterministic finite automaton; then run the mod-3 recognizer on the census words 1 and 10, giving the final state and the verdict for each.',
            solution: [
              'Split the definition: $M = (S, I, f, s_0, A)$ — a finite set $S$ of states, an input alphabet $I$, a transition function $f : S \\times I \\to S$ (total — every state\u2013symbol pair has an image), a start state $s_0$, and an accepting set $A \\subseteq S$.',
              'Check what changed from 9.2\u2019s transducer: the output alphabet and output function are gone, and the accepting set is new — the verdict replaces the tape.',
              'Run $1$: from the start state $S_0$ read the bit 1 — the table sends $S_0 \\xrightarrow{1} S_1$ — final state $S_1 \\notin A$: REJECT (the value is 1, not divisible by 3).',
              'Run $10$: $S_0 \\xrightarrow{1} S_1 \\xrightarrow{0} S_2$ — final state $S_2 \\notin A$: REJECT (the value is 2).',
              'Hence both census words reject — one final state per non-zero residue, and the verdict census holds: two words in, two verdicts out, no third answer.',
            ],
            answer: 'A DFA is $M = (S, I, f, s_0, A)$ with $f$ total; on 1 the mod-3 machine ends in $S_1$ (reject — value 1); on 10 it ends in $S_2$ (reject — value 2).',
          },
          {
            q: 'Explain why a deterministic finite automaton gives every word exactly one of two verdicts — no third answer — and why the empty string receives a verdict at all; then state the verdict the mod-3 machine gives ε and why.',
            solution: [
              'Take any word $w = a_1 a_2 \\cdots a_n$: the run starts at $s_0$ and applies $f$ once per symbol — totality guarantees the run exists for every word, determinism guarantees it is unique.',
              'Check where it ends: in exactly one state, $\\hat{f}(s_0, w)$ — the run is a function of the word, so it has one value.',
              'So the verdict is one fact: that final state either belongs to $A$ (ACCEPT) or does not (REJECT) — two answers, and no third: no maybe, no abstention, no timeout.',
              'Now $\\varepsilon$: its run has $n = 0$ steps, so it ends where it begins, in the start state — the empty string is judged by the start state\u2019s membership in $A$.',
              'Hence on the mod-3 machine $\\varepsilon$ ends in $S_0 \\in A$ — ACCEPT — and the engine pins the reason: its value is 0, and 0 IS divisible by 3; the machine and the arithmetic agree on the convention.',
            ],
            answer: 'Every word has exactly one run (totality + determinism) ending in exactly one state, which either is or is not accepting — accept or reject, no third answer; ε ends in the start state, and on the mod-3 machine that is the accepting S0, so ε is accepted: its value is 0, and 0 IS divisible by 3.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Classify the new word 10010: trace it through the mod-3 recognizer prefix by prefix (value, residue, state), give the final state and verdict, and confirm the verdict by arithmetic.',
            solution: [
              'Take $w = 10010$ and read the prefixes: $1$, $10$, $100$, $1001$, $10010$, carrying the value: $1, 2, 4, 9, 18$.',

              'Check each residue: $1 \\bmod 3 = 1$ — $S_0 \\to S_1$; $2 \\bmod 3 = 2$ — $S_1 \\to S_2$; $4 \\bmod 3 = 1$ — $S_2 \\to S_1$; $9 \\bmod 3 = 0$ — $S_1 \\to S_0$; $18 \\bmod 3 = 0$ — $S_0 \\to S_0$ on the 0-loop.',
              'Check the final state: $S_0 \\in A$ — ACCEPT.',
              'Confirm by arithmetic: $10010 = 16 + 2 = 18 = 3 \\times 6$ — divisible by 3, so the language and the machine agree, exactly as the 512-word audit guarantees for every word in reach.',
              'Hence the classification: 10010 is IN the mod-3 language — accepted, final state S0.',
            ],
            answer: '10010 traces $S_0 \\to S_1 \\to S_2 \\to S_1 \\to S_0 \\to S_0$ with prefix values 1, 2, 4, 9, 18 — final state S0, accepting: 18 = 3 × 6 is divisible by 3.',
            figures: [
              {
                caption: 'Solved on the figure: the word 10010 walked through the mod-3 machine — each prefix with its value and residue, the final loop into the double circle S0, and the verdict: 18 = 3 × 6, divisible by 3, ACCEPT.',
                svg: dm903S1(),
              },
            ],
          },
          {
            q: 'Build the mod-2 recognizer for binary strings divisible by 2 by the same residue design: give its states and transition table, trace 1010 and 1011, and explain why mod 2 decouples where mod 3 couples.',
            solution: [
              'Design by the residue move: two residues mod 2, so two states — $T_0$ (value $\\equiv 0$, ACCEPTING) and $T_1$ (value $\\equiv 1$), start $T_0$ (nothing read, value 0, even).',
              'Apply the doubling rule: new residue $= (2r + b) \\bmod 2 = b \\bmod 2 = b$, because $2r \\equiv 0 \\pmod 2$ whatever $r$ is — the doubling term VANISHES mod 2.',
              'So the table is $T_0 \\xrightarrow{0} T_0$, $T_0 \\xrightarrow{1} T_1$, $T_1 \\xrightarrow{0} T_0$, $T_1 \\xrightarrow{1} T_1$ — the state IS the last bit read: the machine forgets everything but it.',
              'Run $1010$: $T_0 \\to T_1 \\to T_1 \\to T_0 \\to T_0$ — ends in $T_0$: ACCEPT (value 10, even). Run $1011$: $T_0 \\to T_1 \\to T_1 \\to T_0 \\to T_1$ — ends in $T_1$: reject (value 11, odd).',
              'Hence the contrast: mod 2 decouples — the update reads only the new bit — while mod 3 couples — $(2r + b) \\bmod 3$ needs the old residue, so all three states interlock; same design move, different algebra.',
            ],
            answer: 'States T0 (even, accepting) and T1 (odd); table $T_0$–0→$T_0$, $T_0$–1→$T_1$, $T_1$–0→$T_0$, $T_1$–1→$T_1$ — the state is the last bit; 1010 ends T0, accept (10 even); 1011 ends T1, reject (11 odd); mod 2 decouples because 2r ≡ 0 (mod 2), mod 3 couples because 2r ≠ 0 (mod 3).',
            figures: [
              {
                caption: 'Solved on the figure: the mod-2 recognizer — T0 accepting, T1 rejecting, the state the last bit read — traced on 1010 (accept, even) and 1011 (reject, odd), with the decoupled doubling rule $2r \\equiv 0 \\pmod 2$ stated.',
                svg: dm903S2(),
              },
            ],
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Derive the entire transition table of the mod-3 recognizer from the doubling rule: state the value update, reduce it mod 3, compute all six cells, and check each cell against the engine-pinned table.',
            solution: [
              'State the value update: appending bit $b$ to a numeral of value $v$ gives $2v + b$ — the old bits shift one place left (doubling), the new bit rides in at the units place.',
              'Reduce mod 3: if $v \\equiv r \\pmod 3$ then $2v + b \\equiv 2r + b \\pmod 3$ — doubling and adding both respect shared residues, so the update on residues is $r \\mapsto (2r + b) \\bmod 3$.',
              'Compute the six cells: $(0,0) \\mapsto 0$; $(0,1) \\mapsto 1$; $(1,0) \\mapsto 2$; $(1,1) \\mapsto 3 \\equiv 0$; $(2,0) \\mapsto 4 \\equiv 1$; $(2,1) \\mapsto 5 \\equiv 2$.',
              'Check against the engine\u2019s table: $S_0 \\xrightarrow{0} S_0$, $S_0 \\xrightarrow{1} S_1$, $S_1 \\xrightarrow{0} S_2$, $S_1 \\xrightarrow{1} S_0$, $S_2 \\xrightarrow{0} S_1$, $S_2 \\xrightarrow{1} S_2$ — all six match, cell for cell.',
              'Hence the table is the rule worn as a diagram: nothing memorized, nothing guessed — the six arrows ARE six lines of arithmetic.',
            ],
            answer: 'From $r \\mapsto (2r + b) \\bmod 3$: $(0,0) \\to 0$, $(0,1) \\to 1$, $(1,0) \\to 2$, $(1,1) \\to 3 \\equiv 0$, $(2,0) \\to 4 \\equiv 1$, $(2,1) \\to 5 \\equiv 2$ — exactly the engine-pinned table, six cells, six arrows.',
          },
          {
            q: 'State the closure census of the regular languages (union, complement, intersection) as one-line constructions, apply the complement construction to the mod-3 machine, and run the eight census words through the flipped machine.',
            solution: [
              'State the constructions: UNION — the product machine on pairs $(p, q)$, accepting when either component accepts; COMPLEMENT — the SAME machine with $A$ swapped for $S \\setminus A$; INTERSECTION — the product with both components accepting, or De Morgan on the other two.',
              'Apply the complement to the mod-3 machine: replace $A = \\{S_0\\}$ with $\\{S_1, S_2\\}$ — same three states, same six arrows, the double circles moved.',
              'Run the former rejects: $1$ ends in $S_1$ — ACCEPT; $10$ ends in $S_2$ — ACCEPT; $111$ ends in $S_1$ — ACCEPT — values 1, 2, 7, none divisible by 3.',
              'Run the former accepts: $\\varepsilon$, $0$, $11$, $110$, $1001$ all end in $S_0$ — now REJECT — values 0, 0, 3, 6, 9, all divisible by 3.',
              'Hence the flipped machine recognizes exactly the binary strings NOT divisible by 3 — the complement, by one line of construction, and regular by the census.',
            ],
            answer: 'Union: the product machine (pairs, either-accepts); complement: swap $A$ with $S \\setminus A$; intersection: the product with both, or De Morgan. The flipped mod-3 machine accepts 1, 10, 111 (values 1, 2, 7) and rejects ε, 0, 11, 110, 1001 (the multiples of 3) — the language of strings NOT divisible by 3.',
          },
          {
            q: 'The NFA for strings ending in 01 has three states — q0 looping on both symbols, a 0-branch from q0 to q1, and a 1-branch from q1 to the accepting q2. Run 1001 through it by tracking sets of states, run 11, then build the subset-construction DFA.',
            solution: [
              'Take the NFA\u2019s rule: a word is accepted when SOME path ends accepting — the machine does not choose; every branch runs, and one accepting branch suffices.',
              'Run $1001$ by sets: $\\{q_0\\} \\xrightarrow{1} \\{q_0\\} \\xrightarrow{0} \\{q_0, q_1\\} \\xrightarrow{0} \\{q_0, q_1\\} \\xrightarrow{1} \\{q_0, q_2\\}$ — the final set contains $q_2$: ACCEPT (1001 does end in 01).',
              'Run $11$: $\\{q_0\\} \\xrightarrow{1} \\{q_0\\} \\xrightarrow{1} \\{q_0\\}$ — no $q_2$ in reach: reject.',
              'Now the subset construction: from $\\{q_0\\}$: on 0 → $\\{q_0, q_1\\}$, on 1 → $\\{q_0\\}$; from $\\{q_0, q_1\\}$: on 0 → $\\{q_0, q_1\\}$, on 1 → $\\{q_0, q_2\\}$; from $\\{q_0, q_2\\}$: on 0 → $\\{q_0, q_1\\}$, on 1 → $\\{q_0\\}$.',
              'Hence three reachable subsets — $\\{q_0\\}$, $\\{q_0, q_1\\}$, $\\{q_0, q_2\\}$, the last accepting — a three-state DFA recognizing the same language: nondeterminism bought a shorter design, not a new language.',
            ],
            answer: '1001: $\\{q_0\\} \\to \\{q_0\\} \\to \\{q_0,q_1\\} \\to \\{q_0,q_1\\} \\to \\{q_0,q_2\\}$ — accept; 11: $\\{q_0\\} \\to \\{q_0\\} \\to \\{q_0\\}$ — reject. The subset DFA has three states $\\{q_0\\}$, $\\{q_0,q_1\\}$, $\\{q_0,q_2\\}$ with $\\{q_0,q_2\\}$ accepting — the same language, no more, no less.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). Run the mod-3 recognizer on the words 10101, 10110, 110011 and 1110: give each final state, each verdict, and the decimal value that justifies it.',
            solution: [
              'Convert first, check later: $10101 = 16 + 4 + 1 = 21$; $10110 = 22$; $110011 = 32 + 16 + 2 + 1 = 51$; $1110 = 14$.',
              'Trace $10101$ (bits 1, 0, 1, 0, 1): $S_0 \\xrightarrow{1} S_1 \\xrightarrow{0} S_2 \\xrightarrow{1} S_2 \\xrightarrow{0} S_1 \\xrightarrow{1} S_0$ — final state $S_0$, accepting: ACCEPT ($21 = 3 \\times 7$).',
              'Trace $10110$ (1, 0, 1, 1, 0): $S_0 \\to S_1 \\to S_2 \\to S_2 \\to S_2 \\to S_1$ — final state $S_1$: reject ($22 = 3 \\times 7 + 1$).',
              'Trace $110011$ (1, 1, 0, 0, 1, 1): $S_0 \\to S_1 \\to S_0 \\to S_0 \\to S_0 \\to S_1 \\to S_0$ — final state $S_0$: ACCEPT ($51 = 3 \\times 17$).',
              'Trace $1110$ (1, 1, 1, 0): $S_0 \\to S_1 \\to S_0 \\to S_1 \\to S_2$ — final state $S_2$: reject ($14 = 3 \\times 4 + 2$). Hence: accepts 10101 and 110011; rejects 10110 and 1110 — the final states are the residues, one look each.',
            ],
            answer: '10101 → S0, accept (21 = 3 × 7); 10110 → S1, reject (22 ≡ 1); 110011 → S0, accept (51 = 3 × 17); 1110 → S2, reject (14 ≡ 2) — final states are the residues mod 3.',
          },
          {
            q: 'Exam-style (GATE CS register). Classify each language over {0, 1} as regular or not, with a one-line witness: (i) strings of even length; (ii) $0^n 1^n$; (iii) strings containing 11 as a substring; (iv) 9.1\u2019s balanced world; (v) $0^*1^*$.',
            solution: [
              'Take (i) even length: REGULAR — two states $E$ (accepting) and $O$ alternating on every symbol; a word has even length exactly when it ends in $E$.',
              'Take (ii) $0^n 1^n$: NOT regular — the pumping lemma\u2019s classic witness: on $w = 0^p 1^p$ any split forces $y = 0^k$ inside the 0-block, and $i = 0$ breaks the equal counts.',
              'Take (iii) contains 11: REGULAR — three states tracking the recent 1s ($a$: no recent 1; $b$: one; $c$: seen 11, accepting and absorbing on both symbols) — the dead state\u2019s accepting mirror.',
              'Take (iv) the balanced world: NOT regular — $a^p b^p$ is balanced (derive $S \\Rightarrow aSb$ $p$ times, then $S \\to \\varepsilon$), and the same pump breaks the counts: $a^{p-k} b^p$ is not balanced.',
              'Take (v) $0^*1^*$: REGULAR — 9.1\u2019s type-3 grammar $S \\to 0S \\mid T$, $T \\to 1T \\mid \\varepsilon$ derives it, and a three-state machine recognizes it (0-loop, one-way 0-door, 1-loop). Hence the discipline: build the machine first; when the property forces unbounded counting, pump.',
            ],
            answer: '(i) Regular — 2-state alternator. (ii) Not regular — pump $0^p 1^p$. (iii) Regular — 3-state matcher with an absorbing accepting state. (iv) Not regular — pump the balanced $a^p b^p$. (v) Regular — the type-3 register of 9.1, three states.',
          },
          {
            q: 'Exam-style (GATE CS register). Prove the mod-3 machine minimal: give a distinguishing suffix for each pair of states with the verdict it produces from each state, and argue that no two-state machine can recognize the language.',
            solution: [
              'Test the pair $(S_0, S_1)$ with the suffix 0: from $S_0$, run 0 — ends in $S_0$, accepting; from $S_1$, run 0 — ends in $S_2$, rejecting — one suffix, two verdicts: distinguished.',
              'Test $(S_0, S_2)$ with the suffix 0: from $S_0$ — accept (ends $S_0$); from $S_2$, run 0 — ends in $S_1$, rejecting: distinguished.',
              'Test $(S_1, S_2)$ with the suffix 1: from $S_1$, run 1 — ends in $S_0$, accepting; from $S_2$, run 1 — ends in $S_2$ (the 1-loop), rejecting: distinguished.',
              'So no two states are equivalent — every pair has a suffix witness, no merge survives, and 3 states is the census: the machine is minimal.',
              'Now the two-state bound: the three prefixes $\\varepsilon$, $1$, $10$ end in the three pairwise-distinguishable states $S_0$, $S_1$, $S_2$ (the suffix 0 separates $S_0$ from the other two; the suffix 1 separates $S_1$ from $S_2$) — so ANY recognizer of the language needs at least three states, and a two-state machine is impossible.',
            ],
            answer: 'Suffix 0 distinguishes (S0, S1): S0 → S0 accept, S1 → S2 reject; and (S0, S2): S2 → S1 reject. Suffix 1 distinguishes (S1, S2): S1 → S0 accept, S2 → S2 reject. No two equivalent — minimal; and since ε, 1, 10 land in three pairwise-distinguishable states, no two-state machine recognizes the language.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (GATE CS register). Use the pumping lemma to prove that the language of strings with an equal number of 0s and 1s is not regular: state the lemma\u2019s working form, choose the witness word, force the split, and derive the contradiction.',
            solution: [
              'State the working form: if $L$ is regular, some pumping length $p$ exists such that every $w \\in L$ with $|w| \\geq p$ splits as $w = xyz$ with $|xy| \\leq p$, $|y| \\geq 1$, and $xy^i z \\in L$ for all $i \\geq 0$.',
              'Choose the witness: $w = 0^p 1^p$ — equal counts, so $w \\in L$, and $|w| = 2p \\geq p$, so the lemma applies to it.',
              'Force the split: $|xy| \\leq p$ keeps $x$ and $y$ inside the first $p$ symbols, which are all 0s; with $|y| \\geq 1$, necessarily $y = 0^k$ for some $1 \\leq k \\leq p$.',
              'Pump at $i = 0$: $xy^0 z = 0^{p-k} 1^p$ carries $p - k$ zeros against $p$ ones — unequal counts, so it is NOT in $L$: the all-$i$ guarantee fails at the very first step.',
              'Hence the language is NOT regular — and note the economy: the argument used only the witness word, never the rest of the language; the exam\u2019s follow-up asks exactly this — which sub-languages the witness needed.',
            ],
            answer: 'Assume regularity with pumping length $p$; take $w = 0^p 1^p \\in L$, $|w| \\geq p$; the split forces $y = 0^k$ ($1 \\leq k \\leq p$); pumping at $i = 0$ gives $0^{p-k} 1^p$ with unequal counts, not in $L$ — contradiction: the equal-count language is not regular.',
          },
          {
            q: 'Exam-style (GATE CS register). Prove that the balanced world of 9.1\u2019s G2 is not regular: exhibit the balanced witness word inside it, force the pumping split, and conclude honestly about the compiler\u2019s parser.',
            solution: [
              'Exhibit the witness: $a^p b^p$ IS balanced — derive it in $G_2$: $S \\Rightarrow aSb$ taken $p$ times, then $S \\to \\varepsilon$, giving all the $a$s, then all the $b$s, in equal counts.',
              'Suppose the balanced world were regular, with pumping length $p$; apply the lemma to $w = a^p b^p \\in L(G_2)$, $|w| = 2p \\geq p$.',
              'Force the split: $|xy| \\leq p$ keeps $y$ inside the $a$-block, and $|y| \\geq 1$ makes $y = a^k$, $1 \\leq k \\leq p$.',
              'Pump at $i = 0$: $a^{p-k} b^p$ has unequal counts, and every balanced string has equal counts — NOT in the language: the contradiction.',
              'Hence the balanced world is NOT regular, and the honest conclusion: the parenthesis matcher — the compiler\u2019s parser core — needs a STACK, the pushdown automaton; a DFA cannot parse parentheses, and Data Structures owns the parser at the door, named forward.',
            ],
            answer: '$a^p b^p$ is balanced ($S \\Rightarrow aSb$ $p$ times, then $S \\to \\varepsilon$); any split with $|xy| \\leq p$ forces $y = a^k$; pumping at $i = 0$ yields $a^{p-k} b^p$ — unequal counts, not balanced — contradiction: the balanced world is not regular, and the parser needs a stack (the pushdown automaton), named forward.',
            figures: [
              {
                caption: 'Solved on the figure: the balanced witness $a^p b^p$ with the pumpable $y = a^k$ highlighted inside the $a$-block, the pumped word $a^{p-k} b^p$ refused for unequal counts, and the honest conclusion — the parenthesis matcher needs a stack.',
                svg: dm903S4(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register). Build the product machine recognizing binary strings divisible by 3 AND even — that is, divisible by 6: census its states, name its accepting set, and run the words 110, 1110, 1001 and 10010 through it.',
            solution: [
              'Set up the product: states are the pairs $(S_i, T_j)$ — the mod-3 state and the mod-2 (last-bit) state — moving on each symbol in both components at once: $3 \\times 2 = 6$ states.',
              'Name the accepting set: both components accepting — $(S_0, T_0)$ — the value is $\\equiv 0 \\pmod 3$ AND even, i.e. divisible by 6; regular by the closure census (intersection of regular languages).',
              'Run $110$ (value 6): mod-3 ends $S_0$ ($6 = 2 \\times 3$), mod-2 ends $T_0$ (last bit 0) — the pair $(S_0, T_0)$: ACCEPT ($6 = 6 \\times 1$).',
              'Run $1110$ (14): mod-3 ends $S_2$ — reject, though even; run $1001$ (9): mod-2 ends $T_1$ (last bit 1, odd) — reject, though divisible by 3; run $10010$ (18): mod-3 ends $S_0$, mod-2 ends $T_0$ — ACCEPT ($18 = 6 \\times 3$).',
              'Hence the intersection language is the binary multiples of 6 — a 6-state machine, and one accepting pair: the product census at work, both filters in one run.',
            ],
            answer: 'Six states $(S_i, T_j)$, accepting exactly $(S_0, T_0)$: divisible by 3 and even = divisible by 6. Runs: 110 (6) — accept; 1110 (14, even but $\\equiv 2$) — reject; 1001 (9, divisible by 3 but odd) — reject; 10010 (18) — accept.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research proof. Prove the mod-3 recognizer correct by induction on the input length, with the invariant: after reading any prefix, the machine\u2019s state is the value of that prefix, taken mod 3 — and conclude that the machine accepts exactly the words with int(w, 2) % 3 == 0.',
            solution: [
              'State the invariant $P(k)$: after reading any prefix $u$ with $|u| = k$, the state is $S_{\\text{value}(u) \\bmod 3}$ — the residue state of the prefix\u2019s binary value.',
              'Prove the base $P(0)$: the only prefix of length 0 is $\\varepsilon$; its value is 0 (the empty sum), $0 \\bmod 3 = 0$, and the machine stands in the start state $S_0$ — the residue-0 state: the invariant holds before any bit is read.',
              'Set up the step: assume $P(k)$ for an arbitrary prefix $u$ of length $k$, with value $v$ and residue $r = v \\bmod 3$, so the machine stands in $S_r$; read one more bit $b$.',
              'Apply the arithmetic: the new prefix $ub$ has value $\\text{value}(ub) = 2v + b$ — the doubling rule — so $\\text{value}(ub) \\bmod 3 = (2v + b) \\bmod 3 = (2r + b) \\bmod 3$ by the hypothesis $v \\equiv r$.',
              'Apply the table: from $S_r$ on bit $b$ the transition table lands in $S_{(2r + b) \\bmod 3}$ — verified on all six cells $(r, b)$, $r \\in \\{0, 1, 2\\}$, $b \\in \\{0, 1\\}$ — which is exactly $S_{\\text{value}(ub) \\bmod 3}$: $P(k+1)$ holds, and the induction climbs.',
              'Conclude: after the whole word $w$, the state is $S_{\\text{value}(w) \\bmod 3}$, so the machine accepts exactly when $\\text{value}(w) \\equiv 0 \\pmod 3$ — when $\\text{int}(w, 2) \\,\\%\\, 3 = 0$: the 512-word audit is a theorem, not a sample, and the empty string\u2019s acceptance (value 0) is the base case wearing its verdict.',
            ],
            answer: 'Invariant: after any prefix $u$, state $= S_{\\text{value}(u) \\bmod 3}$. Base: $\\varepsilon$ has value 0 and the machine starts in $S_0$. Step: from $S_r$ on bit $b$ the table lands in $S_{(2r+b) \\bmod 3}$, and $\\text{value}(ub) = 2v + b \\equiv 2r + b \\pmod 3$ — so the invariant climbs every rung. Hence the machine accepts exactly the $w$ with $\\text{int}(w, 2) \\,\\%\\, 3 = 0$.',
            figures: [
              {
                caption: 'Solved on the figure: the induction ladder on 1001 — each prefix with its value, residue and state, from the ε-base to the accepting 9 ≡ 0 rung, with the doubling-rule step stated as the rung-climber.',
                svg: dm903S5(),
              },
            ],
          },
          {
            q: 'Research proof. Prove that $0^n 1^n$ is not regular by the pumping lemma — the full argument: state the lemma, assume regularity, choose the witness, force every split, pump, and draw the contradiction, naming where the language nevertheless lives in the hierarchy.',
            solution: [
              'State the lemma (working form): if $L$ is regular, there is a pumping length $p$ such that every $w \\in L$ with $|w| \\geq p$ splits as $w = xyz$ with $|xy| \\leq p$, $|y| \\geq 1$, and $xy^i z \\in L$ for ALL $i \\geq 0$.',
              'Assume for contradiction that $L = \\{0^n 1^n : n \\geq 1\\}$ is regular, and let $p$ be its pumping length.',
              'Choose the witness: $w = 0^p 1^p$ — in $L$ (equal blocks; $G_1$ derives it: $S \\Rightarrow 0S1$ $p-1$ times, then $S \\to 01$), and $|w| = 2p \\geq p$, so the lemma applies to it.',
              'Force every split: $|xy| \\leq p$ confines $x$ and $y$ to the first $p$ symbols, which are all 0s — so whatever the split, $y = 0^k$ for some $1 \\leq k \\leq p$; there is no other shape a valid split can take.',
              'Pump at $i = 0$: $xy^0 z = 0^{p-k} 1^p$ carries $p - k$ zeros against $p$ ones — unequal counts, and every word of $L$ has equal counts — so $xy^0 z \\notin L$: the all-$i$ guarantee fails at its first test.',
              'Conclude the contradiction: the assumed regularity is impossible — $0^n 1^n$ is NOT regular — and the honest placement stands: $G_1$ derives it, so it IS context-free, the first strict edge of 9.1\u2019s hierarchy, engine-pinned and now proved in full: the finite machine cannot track the unbounded count, the stack can, and the closed chain of 0-reading states was never there to close.',
            ],
            answer: 'If $0^n 1^n$ were regular with pumping length $p$, then $w = 0^p 1^p \\in L$ with $|w| \\geq p$ would split with $y = 0^k$ ($1 \\leq k \\leq p$) forced by $|xy| \\leq p$; pumping at $i = 0$ gives $0^{p-k} 1^p$ with unequal counts, not in $L$ — contradiction. So $0^n 1^n$ is not regular; it is context-free ($G_1$), the hierarchy\u2019s first strict edge.',
            figures: [
              {
                caption: 'Solved on the figure: the pumping application walked — $y$ forced into the 0-block by the $|xy| \\leq p$ window, the pumped word $0^{p-k} 1^p$ refused for unequal counts, and the contradiction that leaves no machine standing.',
                svg: dm903S3(),
              },
            ],
          },
        ] },
      ],
    },
    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The deterministic finite automaton',
      latex: 'M = (S, I, f, s_0, A), \\qquad f : S \\times I \\to S \\text{ total}, \\qquad A \\subseteq S',
      note: 'Five parts: states, input alphabet, total transition function, start state, accepting set. The pinned register: $S = \\{S_0, S_1, S_2\\}$, $I = \\{0, 1\\}$, $s_0 = S_0$, $A = \\{S_0\\}$ — the machine for binary strings divisible by 3. Word-register: a finite map, read left to right, one move per symbol, never a choice.',
    },
    {
      kind: 'formula',
      name: 'The acceptance rule — the verdict census',
      latex: 'M \\text{ accepts } w \\iff \\hat{f}(s_0, w) \\in A; \\qquad L(M) = \\{w : \\hat{f}(s_0, w) \\in A\\}',
      note: 'The extended transition $\\hat{f}$ runs the word to its unique final state; the verdict is membership in $A$ — accept or reject, no third answer, every word judged. The empty string is judged by the start state: ε is accepted exactly when $s_0 \\in A$ (the pinned machine: yes — value 0, and 0 IS divisible by 3).',
    },
    {
      kind: 'formula',
      name: 'The doubling rule (the mod-3 update)',
      latex: '\\text{value}(wb) = 2\\,\\text{value}(w) + b \\quad\\Longrightarrow\\quad r \\mapsto (2r + b) \\bmod 3',
      note: 'Appending a bit doubles the value and adds the bit (101 = 5; append 1: 1011 = 11 = 2 × 5 + 1); reduced mod 3, the whole update needs only the current residue — six cells of arithmetic ARE the six arrows: $f(S_r, b) = S_{(2r+b) \\bmod 3}$. Mod 2 the same rule decouples: $2r \\equiv 0$, so the state is the last bit.',
    },
    {
      kind: 'formula',
      name: 'Kleene\u2019s theorem',
      latex: 'L \\text{ is regular} \\iff \\text{some finite automaton recognizes } L',
      note: 'Both directions: the type-3 grammars of 9.1 generate exactly what the finite automata recognize — generation and recognition agree at the bottom storey of the hierarchy. Named for Stephen Cole Kleene (1956), proved in the regular-expression costume; the GATE CS register prices the iff — a distractor that drops a direction dies on $0^n 1^n$ (context-free, not regular).',
    },
    {
      kind: 'formula',
      name: 'The closure census',
      latex: 'L_1, L_2 \\text{ regular} \\;\\Longrightarrow\\; L_1 \\cup L_2,\\; \\overline{L_1},\\; L_1 \\cap L_2 \\text{ regular}',
      note: 'One-line constructions: union — the product machine on pairs, either-accepts; complement — the SAME machine with $A$ swapped for $S \\setminus A$; intersection — the product with both, or De Morgan. Finite × finite is finite, so the constructions close. The regular languages form a Boolean algebra — and non-regularity is closed under complement too.',
    },
    {
      kind: 'formula',
      name: 'The pumping lemma (regular languages)',
      latex: 'L \\text{ regular} \\Rightarrow \\exists p: \\; w = xyz,\\; |xy| \\leq p,\\; |y| \\geq 1,\\; xy^i z \\in L \\;\\forall i \\geq 0',
      note: 'The pigeonhole price of finiteness: p states, an accepted word of length at least p, a repeated state — the loop between the two visits pumps. ONE direction only: the lemma proves NON-regularity (contrapositive), never regularity. The classic witness: $w = 0^p 1^p$ forces $y = 0^k$, and $i = 0$ breaks the equal counts — no split survives, no machine exists.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'deterministic finite automaton (DFA)', def: 'The finite-state machine with no output: a five-part object $M = (S, I, f, s_0, A)$ — a finite set of states, an input alphabet, a TOTAL transition function $f : S \\times I \\to S$ (every state\u2013symbol pair has exactly one image, so the machine never stalls), a start state, and an accepting set. On each word the machine makes exactly one run — no choices, no backtracking — ending in one final state whose membership in $A$ is the verdict. The pinned register: the mod-3 machine with states $S_0, S_1, S_2$, start $S_0$, accepting $\\{S_0\\}$, recognizing the binary strings divisible by 3.' },
        { term: 'accepting state (final state)', def: 'A member of the accepting set $A \\subseteq S$, drawn as a DOUBLE circle in the state diagram. The verdict is one fact: the run\u2019s final state is or is not accepting. The mod-3 machine\u2019s single accepting state is $S_0$ — the residue-0 state — and its double circle is earned by arithmetic: the empty string, value 0, is accepted because 0 IS divisible by 3. A DFA\u2019s diagram census counts them: the pinned machine has 3 circles, 6 arrows, 1 accepting state.' },
        { term: 'acceptance and rejection — the verdict census', def: 'The two-answer census that replaces the output tape: every word over the input alphabet receives exactly one verdict — ACCEPT when the run ends in $A$, REJECT when it does not — with no third answer. Totality gives every word a run; determinism gives it exactly one; the final state is unique; membership in $A$ is a yes-or-no fact. The language recognized is the set of accepted words, $L(M) = \\{w : \\hat{f}(s_0, w) \\in A\\}$.' },
        { term: 'the recognized language', def: 'The set $L(M)$ of exactly those words whose runs end in accepting states — a language in 9.1\u2019s exact sense, decided word by word by a finite machine. The mod-3 machine recognizes the binary multiples of 3 ($\\varepsilon$ included); its flipped twin (accepting set $\\{S_1, S_2\\}$) recognizes the complement. Recognition is the mirror of generation: grammars make strings, machines test them; Kleene\u2019s theorem says the two jobs meet exactly at the regular storey.' },
        { term: 'regular language', def: 'A language recognized by some finite automaton — equivalently (Kleene\u2019s theorem) generated by some type-3, right-linear grammar. The regular languages are the bottom storey of the Chomsky hierarchy and the exact reach of finite memory: $0^*1^*$, even length, contains-11, the mod-3 register; NOT $0^n 1^n$, NOT the balanced world. Closed under union, complement and intersection — a Boolean algebra of languages, each closure a one-line construction.' },
        { term: 'Kleene\u2019s theorem', def: 'A language is regular EXACTLY when some finite automaton recognizes it — the grammar/automaton bridge completed: type-3 grammars and finite machines carve the same class from both sides, generation meeting recognition at the hierarchy\u2019s bottom storey. Stephen Cole Kleene, 1956, Representation of Events in Nerve Nets and Finite Automata — the regular-expression costume (union, concatenation, the Kleene star) proved equivalent to the machines. The exam prices the iff: both directions, never one.' },
        { term: 'the doubling rule', def: 'Reading a bit b onto a binary numeral of value v gives the new value 2v + b — the old bits shift left (doubling) and the new bit rides in at the units place. Reduced mod 3 the update is r → (2r + b) mod 3, six cells of arithmetic that ARE the mod-3 machine\u2019s six arrows — nothing memorized. Mod 2 the same rule decouples (2r ≡ 0): the state is the last bit, the mod-2 machine\u2019s whole secret.' },
        { term: 'nondeterministic finite automaton (NFA)', def: 'The DFA\u2019s relaxed cousin: a state\u2013symbol pair may carry SEVERAL moves, or none; on each symbol every branch runs; the word is ACCEPTED IF SOME PATH ACCEPTS — one accepting branch suffices. The canonical small register: strings ending in 01 — three states, guess-and-check. Easier to design, no stronger: the subset construction converts any NFA to a DFA over sets of NFA states, so the two models recognize exactly the same languages. The deeper ground is the CS shelf\u2019s.' },
        { term: 'the subset construction', def: 'The conversion that pays for nondeterminism: given an NFA, build the DFA whose states are SETS of NFA states — on symbol a, the set moves to the union of the members\u2019 moves — with a set accepting when it contains an accepting NFA state. At most 2 to the n states, only the reachable ones built; on the ending-in-01 register, three reachable subsets give a three-state DFA. The census: same languages, finite cost, deterministic output — the theory\u2019s standard move.' },
        { term: 'equivalent states and the minimal machine', def: 'Two DFA states are EQUIVALENT when no suffix leads one to accept and the other to reject — mergeable without changing the language; DISTINGUISHABLE when some suffix separates them. The mod-3 machine\u2019s census: no two equivalent — the suffix 0 separates $S_0$ from $S_1$ and from $S_2$, the suffix 1 separates $S_1$ from $S_2$ — so 3 states is the floor: the machine is MINIMAL. Minimization (distinguish, merge, keep) is the CS shelf\u2019s method, Myhill–Nerode its theorem.' },
        { term: 'the dead state (trap state)', def: 'The non-accepting state whose every transition returns to itself: once a run enters it, the run can never leave and never accept — the honest completion that makes a partial design total, the diagram\u2019s way of saying the attempt is over. The deeper wall it names: a machine forced to track UNBOUNDED STRUCTURE cannot close its chain of states at all — every closure is a loop, and loops pump; the $0^n 1^n$ machine was never there to build.' },
        { term: 'the pumping lemma', def: 'The pigeonhole price of finiteness, stated for regular languages: if L is regular there is a pumping length p such that every word $w \\in L$ with $|w| \\geq p$ splits as w = xyz with $|xy| \\leq p$, $|y| \\geq 1$, and $xy^i z \\in L$ for all $i \\geq 0$ — the segment between a repeated state pumps up or cuts out without the machine noticing. ONE direction only: regular implies pumpable. The working form is the contrapositive — no valid split, no regularity — and the classic witness is $0^n 1^n$: G1 derives it, no automaton recognizes it.' },
        { term: 'pushdown automaton (PDA)', def: 'A finite automaton plus one unbounded STACK: the pushdown store that recognizes exactly the CONTEXT-FREE languages (9.1\u2019s type-2 storey) — the machine the parenthesis matcher needs, since matching counts is tracking unbounded structure. The strict chain\u2019s middle term: stronger than any DFA (it recognizes $0^n 1^n$), weaker than a Turing machine ($a^n b^n c^n$ is over its wall). The parser that implements it is Data Structures\u2019 ground, named forward.' },
        { term: 'Turing machine', def: 'A finite control plus an UNBOUNDED TAPE of cells with a read/write head: each step reads the scanned symbol, writes a symbol, moves one cell left or right, and changes state. The tape removes the finite wall — the machine can count, tally and remember without limit — and what it recognizes is pinned exactly: the RECURSIVELY ENUMERABLE languages, 9.1\u2019s type-0 storey. Named forward: the theory, decidability and the halting problem belong to Theory of Computation and Mathematical Logic\u2019s computability chapter — this book stops at the doorstep.' },
        { term: 'recursively enumerable language', def: 'A language recognized by some Turing machine — a word is in the language exactly when some run of the machine accepts it (a non-member may be rejected or may run forever: recognition, not always decision). The top storey of the Chomsky hierarchy (type 0) and of the machine hierarchy: regular ⊂ context-free ⊂ recursively enumerable, each inclusion strict and witnessed. Beyond it, honestly: there are languages no Turing machine recognizes — the counting argument — and that ground is the CS shelf\u2019s.' },
        { term: 'Church\u2013Turing thesis', def: 'The claim that every effectively computable function — every computation carryable out by mechanical rule — is computable by a Turing machine. A THESIS, not a theorem: it pins a definition of computable rather than proving one, proposed as Church\u2019s lambda calculus and Turing\u2019s machine were proving equivalent in 1936. The exam register prices the distinction — named, not proved — and the deeper computability ground belongs to Mathematical Logic\u2019s computability chapter, named forward.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one dropped the output tape: the DFA defined as five parts, the verdict census — accept or reject, no third answer — and 9.2\u2019s machine recalled with the acceptance question replacing the output. Section two built the pinned recognizer: binary strings divisible by 3, three states for three residues, the doubling rule deriving all six arrows, the census walked ($0$, $11$, $110$, $1001$ accept; $1$, $10$, $111$ reject), the empty string accepted for its value is 0, and the engine\u2019s audit — all 512 words up to length 9 agreeing with int(w, 2) % 3 == 0. Section three crossed Kleene\u2019s bridge: regular defined, the theorem named — a language is regular exactly when some finite automaton recognizes it — the closure census with its one-line constructions, the NFA with some-path acceptance and the subset construction, and the minimal-machine census — three states, no two equivalent, each pair distinguished by a suffix. Section four proved the wall: the pumping lemma as the pigeonhole price of finiteness, the classic witness $0^n 1^n$ — G1 derives it, no automaton recognizes it — the dead state named, the balanced world fallen with it, and the honest door to the pushdown automaton and the Turing machine. Section five stood on the Turing doorstep: the unbounded tape and the read/write head, the Church\u2013Turing thesis named, and the strict chain DFA ⊂ PDA ⊂ TM, each class witnessed. Section six priced the GATE CS register and named the book\u2019s closing arc. The recognizer is built, audited and proved; the wall is proved real; the doorstep is named. Lesson 9.3 was the last technical door of the chapter — chapter 10, The Synthesis and the Doorstep, closes the book, and the machines you built here are the ones it will census.',
    },
  ],
}

export const chapter9: Chapter = {
  number: 9,
  slug: 'models-of-computation',
  title: 'Models of Computation',
  summary:
    'Rosen\u2019s closing arc given its own room: languages and grammars (phrase-structure grammars, the hierarchy of language types), finite-state machines with output (Mealy machines and their state diagrams), and finite-state machines without output with language recognition (Kleene\u2019s theorem named, regular languages and their limits) — the discrete bridge to the computer-science shelf\u2019s Theory of Computation, with the Turing machine named forward to Mathematical Logic\u2019s computability chapter.',
  status: 'complete',
  lessons: [lessonDm901, lessonDm902, lessonDm903],
}
