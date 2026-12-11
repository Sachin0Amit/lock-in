import type { Lesson } from '../../../src/data/library/types'

/**
 * part-anat202.ts — part file for ANATOMY lesson 2.2
 * "The Compartment-and-Territory Honesty" (EXAM-GAP LANE RUN 12, seat 12-b).
 *
 * The lesson: the compartment principle — fascia wraps function, one muscle
 * family per sleeve, one main nerve per sleeve, the compartment IS the
 * nerve’s territory. The arm’s two sleeves (3 anterior under musculocutaneous
 * vs 1-with-3-heads posterior under radial), the forearm’s 4+1+3 ladder, the
 * 1.5 exception (FCU + medial half FDP → ulnar; median 6.5), the carpal
 * tunnel’s 10-structure census (9 tendons + 1 median nerve), the cubital
 * fossa’s TAN triangle, and the hand’s 18 intrinsics (3+3+4+8).
 *
 * Pinned numbers all recomputed in v-anat202.ts; palette = the spec vivid
 * warm table only; helpers prefixed anat2B so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (SPEC-CORE vivid table — warm hues only)       */
/* ------------------------------------------------------------------ */
const anat2BPAL = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff', inkOnPaper: '#1c1917', paper: '#fffdf5',
} as const
const anat2BFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* anat2B SVG helpers (plain text only inside <text> — no $, no TeX;   */
/* negatives use the Unicode minus U+2212; strokes >= 1.2)             */
/* ------------------------------------------------------------------ */
const r2B = (v: number): number => Math.round(v * 10) / 10

const anat2BSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${r2B(w)} ${r2B(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${anat2BFONT}">${body}</svg>`

const anat2BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = anat2BPAL.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r2B(x)}" y="${r2B(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const anat2BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = anat2BPAL.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r2B(x1)}" y1="${r2B(y1)}" x2="${r2B(x2)}" y2="${r2B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const anat2BDot = (x: number, y: number, color: string = anat2BPAL.ink, r = 3.4): string =>
  `<circle cx="${r2B(x)}" cy="${r2B(y)}" r="${r}" fill="${color}"/>`

const anat2BRect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${r2B(x)}" y="${r2B(y)}" width="${r2B(w)}" height="${r2B(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

/* arrow: line + solid triangular head at the target */
const anat2BArrow = (x1: number, y1: number, x2: number, y2: number, color: string = anat2BPAL.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${r2B(x2)},${r2B(y2)} ${r2B(hx + px)},${r2B(hy + py)} ${r2B(hx - px)},${r2B(hy - py)}`
  return `<line x1="${r2B(x1)}" y1="${r2B(y1)}" x2="${r2B(hx)}" y2="${r2B(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

/* pill: chip label with the pill width COMPUTED from the label */
const anat2BPill = (x: number, y: number, label: string, color: string = anat2BPAL.teal, size = 10, fill: string = anat2BPAL.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${r2B(x)}" y="${r2B(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${r2B(x + w / 2)}" y="${r2B(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

/* step-number badge: dark digit on a light disc, the disc RING carries the
   color; disc diameter 18 units (>= 10.5), digit font-size 11 (>= 10.5) */
const anat2BBadge = (cx: number, cy: number, digit: string, color: string = anat2BPAL.mid): string =>
  `<circle cx="${r2B(cx)}" cy="${r2B(cy)}" r="9" fill="#fef3c7" stroke="${color}" stroke-width="2"/>` +
  `<text x="${r2B(cx)}" y="${r2B(cy + 3.9)}" font-size="11" fill="#1c1917" text-anchor="middle" font-weight="700">${digit}</text>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the arm’s cross-section: two sleeves, 3 + 1 muscles, MC vs radial */
const anat2BFig1 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2BRect(10, 10, 660, 340, anat2BPAL.paper, anat2BPAL.structure, 1.4, 10))
  parts.push(anat2BTxt(340, 42, 'the arm (brachium) in cross-section: two sleeves', 13, anat2BPAL.ink, 'middle', '700'))
  // anterior sleeve
  parts.push(anat2BRect(50, 66, 250, 236, anat2BPAL.tintA, anat2BPAL.structure, 2.6, 16))
  parts.push(anat2BTxt(175, 90, 'ANTERIOR sleeve \u00b7 flexor family', 11.5, anat2BPAL.tealInk, 'middle', '700'))
  const chipA = (y: number, badge: string, name: string): void => {
    parts.push(anat2BRect(74, y, 202, 42, anat2BPAL.paper, anat2BPAL.mid, 1.8, 8))
    parts.push(anat2BBadge(94, y + 21, badge, anat2BPAL.mid))
    parts.push(anat2BTxt(116, y + 25, name, 12, anat2BPAL.ink, 'start', '600'))
  }
  chipA(102, '1', 'coracobrachialis')
  chipA(152, '2', 'biceps brachii')
  chipA(202, '3', 'brachialis')
  parts.push(anat2BTxt(175, 272, 'one nerve runs all three:', 11, anat2BPAL.tealInk))
  parts.push(anat2BTxt(175, 289, 'the musculocutaneous nerve', 11.5, anat2BPAL.tealInk, 'middle', '700'))
  // posterior sleeve
  parts.push(anat2BRect(390, 66, 250, 236, anat2BPAL.tintB, anat2BPAL.structure, 2.6, 16))
  parts.push(anat2BTxt(515, 90, 'POSTERIOR sleeve \u00b7 extensor family', 11.5, anat2BPAL.accent, 'middle', '700'))
  parts.push(anat2BRect(414, 104, 202, 88, anat2BPAL.paper, anat2BPAL.conn, 1.8, 8))
  parts.push(anat2BBadge(434, 124, '1', anat2BPAL.conn))
  parts.push(anat2BTxt(452, 128, 'triceps brachii', 12.5, anat2BPAL.ink, 'start', '700'))
  parts.push(anat2BTxt(452, 148, 'one muscle, three heads:', 10.5, anat2BPAL.mid, 'start'))
  parts.push(anat2BTxt(452, 165, 'long \u00b7 lateral \u00b7 medial', 11, anat2BPAL.mid, 'start', '600'))
  parts.push(anat2BTxt(515, 218, 'one nerve runs it:', 11, anat2BPAL.accent))
  parts.push(anat2BTxt(515, 235, 'the radial nerve', 11.5, anat2BPAL.accent, 'middle', '700'))
  parts.push(anat2BTxt(515, 252, '(with the profunda brachii artery)', 10.5, anat2BPAL.mid))
  parts.push(anat2BTxt(515, 272, 'exits the spiral groove', 10.5, anat2BPAL.mid))
  // brachial artery between the sleeves (label rides BELOW both sleeve
  // boxes so it crosses neither sleeve edge nor the MC-nerve line)
  parts.push(anat2BLine(340, 110, 340, 250, anat2BPAL.warn, 3))
  parts.push(anat2BDot(340, 130, anat2BPAL.warn, 4))
  parts.push(anat2BDot(340, 175, anat2BPAL.warn, 4))
  parts.push(anat2BDot(340, 220, anat2BPAL.warn, 4))
  parts.push(anat2BTxt(340, 315, 'brachial artery between the sleeves', 11, anat2BPAL.warn, 'middle', '600'))
  // footer law
  parts.push(anat2BLine(50, 323, 640, 323, anat2BPAL.sep, 1.6, '6 5'))
  parts.push(anat2BTxt(345, 336, 'the compartment is the nerve\u2019s territory: one sleeve, one muscle family, one main nerve', 11.5, anat2BPAL.accent, 'middle', '700'))
  return anat2BSvg(680, 360, aria, parts.join(''))
}

/* F2 — the forearm’s 4+1+3 ladder with the 1.5 exception shaded */
const anat2BFig2 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2BRect(10, 10, 660, 360, anat2BPAL.paper, anat2BPAL.structure, 1.4, 10))
  parts.push(anat2BTxt(340, 42, 'the anterior forearm\u2019s ladder: 4 + 1 + 3 = 8 muscles', 13, anat2BPAL.ink, 'middle', '700'))
  // superficial row: 4 chips
  parts.push(anat2BTxt(70, 66, 'superficial layer \u2014 4', 11.5, anat2BPAL.tealInk, 'start', '700'))
  const chip = (x: number, y: number, w: number, h: number, badge: string, l1: string, l2: string, stroke: string = anat2BPAL.mid, shade = false): void => {
    parts.push(anat2BRect(x, y, w, h, anat2BPAL.paper, stroke, 1.8, 8))
    if (shade) parts.push(anat2BRect(x + w / 2, y, w / 2, h, anat2BPAL.tintB, stroke, 1.2, 8))
    parts.push(anat2BBadge(x + 16, y + 15, badge, stroke))
    // labels START after the badge (x+30) so long names can never touch the
    // badge disc; two-line labels stack at y+21 / y+36
    if (l2) {
      parts.push(anat2BTxt(x + 30, y + 21, l1, 11, anat2BPAL.ink, 'start'))
      parts.push(anat2BTxt(x + 30, y + 36, l2, 11, anat2BPAL.ink, 'start'))
    } else {
      parts.push(anat2BTxt(x + 30, y + 28, l1, 11, anat2BPAL.ink, 'start'))
    }
  }
  chip(70, 74, 132, 46, '1', 'pronator teres', '', anat2BPAL.mid)
  chip(212, 74, 132, 46, '2', 'flexor carpi', 'radialis', anat2BPAL.mid)
  chip(354, 74, 132, 46, '3', 'palmaris longus', '', anat2BPAL.mid)
  chip(496, 74, 132, 46, '4', 'flexor carpi', 'ulnaris', anat2BPAL.warn)
  parts.push(anat2BTxt(628, 40, 'ulnar!', 10.5, anat2BPAL.warn, 'middle', '700'))
  // intermediate row: 1 chip
  parts.push(anat2BTxt(70, 158, 'intermediate layer \u2014 1', 11.5, anat2BPAL.tealInk, 'start', '700'))
  chip(274, 166, 132, 52, '5', 'flexor digitorum', 'superficialis', anat2BPAL.conn)
  parts.push(anat2BTxt(416, 196, 'the gateway: splits into four tendons', 10.5, anat2BPAL.conn, 'start'))
  // deep row: 3 chips
  parts.push(anat2BTxt(70, 250, 'deep layer \u2014 3', 11.5, anat2BPAL.tealInk, 'start', '700'))
  // chip 6 gets a custom three-line stack that lives wholly inside the
  // shaded right half (the shade edge x+70 can never cut a label)
  parts.push(anat2BRect(180, 258, 140, 52, anat2BPAL.paper, anat2BPAL.warn, 1.8, 8))
  parts.push(anat2BRect(250, 258, 70, 52, anat2BPAL.tintB, anat2BPAL.warn, 1.2, 8))
  parts.push(anat2BBadge(196, 273, '6', anat2BPAL.warn))
  parts.push(anat2BTxt(254, 273, 'flexor', 10.5, anat2BPAL.ink, 'start'))
  parts.push(anat2BTxt(254, 289, 'digitorum', 10.5, anat2BPAL.ink, 'start'))
  parts.push(anat2BTxt(254, 304, 'profundus', 10.5, anat2BPAL.ink, 'start'))
  chip(330, 258, 140, 52, '7', 'flexor pollicis', 'longus', anat2BPAL.conn)
  chip(480, 258, 140, 52, '8', 'pronator', 'quadratus', anat2BPAL.conn)
  parts.push(anat2BTxt(285, 240, 'medial half \u2192 ulnar', 10.5, anat2BPAL.warn, 'middle', '700'))
  // exception ledger
  parts.push(anat2BLine(60, 326, 640, 326, anat2BPAL.sep, 1.6, '6 5'))
  parts.push(anat2BTxt(70, 348, 'the ulnar concession: flexor carpi ulnaris (1) + medial half of FDP (0.5)', 11, anat2BPAL.warn, 'start', '600'))
  parts.push(anat2BTxt(630, 365, 'median territory: 8 \u2212 1.5 = 6.5', 12, anat2BPAL.accent, 'end', '700'))
  return anat2BSvg(680, 382, aria, parts.join(''))
}

/* F3 — the carpal tunnel: carpal arch floor, retinaculum roof, 9+1=10 */
const anat2BFig3 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2BRect(10, 10, 660, 340, anat2BPAL.paper, anat2BPAL.structure, 1.4, 10))
  parts.push(anat2BTxt(340, 42, 'the carpal tunnel at the wrist: 9 tendons + 1 nerve = 10 structures', 13, anat2BPAL.ink, 'middle', '700'))
  // roof: flexor retinaculum
  parts.push(anat2BRect(170, 118, 340, 16, anat2BPAL.tintB, anat2BPAL.conn, 2.4, 8))
  parts.push(anat2BTxt(340, 108, 'roof: the flexor retinaculum', 12, anat2BPAL.tealInk, 'middle', '700'))
  // tunnel contents: 4 FDS + 4 FDP + 1 FPL + median nerve
  for (const x of [210, 252, 294, 336]) parts.push(anat2BDot(x, 168, anat2BPAL.mid, 12))
  for (const x of [228, 270, 312, 354]) parts.push(anat2BDot(x, 202, anat2BPAL.conn, 12))
  parts.push(anat2BDot(404, 185, anat2BPAL.accent, 12))
  parts.push(anat2BDot(452, 170, anat2BPAL.warn, 15))
  parts.push(anat2BTxt(452, 174, 'V', 11, anat2BPAL.warn, 'middle', '700'))
  parts.push(anat2BLine(452, 148, 508, 138, anat2BPAL.warn, 1.6))
  parts.push(anat2BTxt(516, 134, 'median nerve', 10.5, anat2BPAL.warn, 'start', '700'))
  // floor: the carpal arch of bones
  const bones: Array<[number, number, number]> = [[152, 242, 22], [242, 266, 24], [340, 272, 25], [438, 266, 24], [528, 242, 22]]
  for (const [x, y, r] of bones) parts.push(`<circle cx="${r2B(x)}" cy="${r2B(y)}" r="${r}" fill="#fef3c7" stroke="${anat2BPAL.structure}" stroke-width="2.2"/>`)
  // census pills, right column
  parts.push(anat2BPill(556, 148, '4 \u00d7 FDS', anat2BPAL.mid))
  parts.push(anat2BPill(556, 184, '4 \u00d7 FDP', anat2BPAL.conn))
  parts.push(anat2BPill(556, 220, '1 \u00d7 FPL', anat2BPAL.accent))
  parts.push(anat2BPill(556, 256, '1 \u00d7 median nerve', anat2BPAL.warn))
  parts.push(anat2BLine(386, 168, 552, 160, anat2BPAL.mid, 1.4, '4 4'))
  parts.push(anat2BLine(396, 206, 552, 192, anat2BPAL.conn, 1.4, '4 4'))
  parts.push(anat2BLine(420, 188, 552, 228, anat2BPAL.accent, 1.4, '4 4'))
  parts.push(anat2BLine(468, 178, 552, 264, anat2BPAL.warn, 1.4, '4 4'))
  // census chain (below the bone arch's lowest arc, above the floor note)
  parts.push(anat2BTxt(340, 310, 'census: 4 + 4 + 1 = 9 tendons, + 1 median nerve = 10 structures', 12.5, anat2BPAL.accent, 'middle', '700'))
  parts.push(anat2BTxt(340, 330, 'floor: the carpal bones\u2019 arch', 12, anat2BPAL.tealInk, 'middle', '700'))
  return anat2BSvg(680, 352, aria, parts.join(''))
}

/* F4 — the cubital fossa triangle: brachioradialis / pronator teres, TAN */
const anat2BFig4 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2BRect(10, 10, 660, 340, anat2BPAL.paper, anat2BPAL.structure, 1.4, 10))
  parts.push(anat2BTxt(340, 42, 'the cubital fossa: the elbow\u2019s TAN triangle', 13, anat2BPAL.ink, 'middle', '700'))
  // triangle: base between the epicondyles, apex distal
  parts.push(anat2BLine(190, 100, 490, 100, anat2BPAL.teal, 2.6))
  parts.push(anat2BTxt(340, 92, 'base: the line between the two epicondyles', 10.5, anat2BPAL.tealInk, 'middle', '600'))
  parts.push(anat2BLine(190, 100, 340, 285, anat2BPAL.conn, 2.6))
  parts.push(anat2BLine(490, 100, 340, 285, anat2BPAL.conn, 2.6))
  // boundary labels with leaders (leaders start BELOW their label bboxes;
  // the legend block moved down clear of the medial-boundary stack)
  parts.push(anat2BTxt(118, 148, 'brachioradialis', 11, anat2BPAL.conn, 'middle', '700'))
  parts.push(anat2BTxt(118, 163, 'lateral boundary', 10, anat2BPAL.tealInk))
  parts.push(anat2BLine(128, 170, 238, 178, anat2BPAL.tealInk, 1.4, '3 3'))
  parts.push(anat2BTxt(572, 150, 'pronator teres', 11, anat2BPAL.conn, 'middle', '700'))
  parts.push(anat2BTxt(572, 164, 'medial boundary', 10, anat2BPAL.tealInk))
  parts.push(anat2BLine(552, 190, 426, 180, anat2BPAL.tealInk, 1.4, '3 3'))
  // contents lateral to medial: T · A · N
  parts.push(anat2BTxt(340, 132, 'read lateral \u2192 medial: T \u00b7 A \u00b7 N', 11.5, anat2BPAL.accent, 'middle', '700'))
  const disc = (x: number, y: number, letter: string, color: string): void => {
    parts.push(`<circle cx="${r2B(x)}" cy="${r2B(y)}" r="16" fill="#fef3c7" stroke="${color}" stroke-width="2.2"/>`)
    parts.push(anat2BTxt(x, y + 4.5, letter, 13, anat2BPAL.inkOnPaper, 'middle', '700'))
  }
  disc(268, 172, 'T', anat2BPAL.conn)
  disc(330, 198, 'A', anat2BPAL.warn)
  disc(370, 220, 'N', anat2BPAL.accent)
  // legend, right of the triangle
  parts.push(anat2BTxt(498, 180, 'contents, lateral \u2192 medial', 10.5, anat2BPAL.tealInk, 'start', '700'))
  parts.push(anat2BTxt(536, 204, 'T \u2014 biceps tendon', 11, anat2BPAL.ink, 'start'))
  parts.push(anat2BTxt(536, 228, 'A \u2014 brachial artery', 11, anat2BPAL.warn, 'start'))
  parts.push(anat2BTxt(536, 252, 'N \u2014 median nerve', 11, anat2BPAL.ink, 'start'))
  parts.push(anat2BTxt(536, 276, 'hold the order: TAN', 10.5, anat2BPAL.accent, 'start', '700'))
  // floor note
  parts.push(anat2BTxt(340, 312, 'floor: brachialis (above) + supinator (below)', 11.5, anat2BPAL.ink, 'middle', '700'))
  parts.push(anat2BTxt(340, 332, 'the exam\u2019s favourite boundary-and-contents question', 10.5, anat2BPAL.mid))
  return anat2BSvg(680, 352, aria, parts.join(''))
}

/* F5 — the hand’s intrinsic census: 3 + 3 + 4 + 8 = 18 */
const anat2BFig5 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2BRect(10, 10, 660, 310, anat2BPAL.paper, anat2BPAL.structure, 1.4, 10))
  parts.push(anat2BTxt(340, 42, 'the hand\u2019s intrinsic census: 3 + 3 + 4 + 8 = 18', 13, anat2BPAL.ink, 'middle', '700'))
  // thenar box
  parts.push(anat2BRect(40, 66, 300, 104, anat2BPAL.tintA, anat2BPAL.mid, 2.2, 10))
  parts.push(anat2BBadge(62, 84, '3', anat2BPAL.mid))
  parts.push(anat2BTxt(82, 88, 'thenar \u2014 3', 11.5, anat2BPAL.tealInk, 'start', '700'))
  parts.push(anat2BTxt(76, 110, 'abductor pollicis brevis', 10.5, anat2BPAL.ink, 'start'))
  parts.push(anat2BTxt(76, 128, 'flexor pollicis brevis', 10.5, anat2BPAL.ink, 'start'))
  parts.push(anat2BTxt(76, 146, 'opponens pollicis', 10.5, anat2BPAL.ink, 'start'))
  // hypothenar box
  parts.push(anat2BRect(360, 66, 290, 104, anat2BPAL.tintB, anat2BPAL.conn, 2.2, 10))
  parts.push(anat2BBadge(382, 84, '3', anat2BPAL.conn))
  parts.push(anat2BTxt(402, 88, 'hypothenar \u2014 3', 11.5, anat2BPAL.tealInk, 'start', '700'))
  parts.push(anat2BTxt(396, 110, 'abductor digiti minimi', 10.5, anat2BPAL.ink, 'start'))
  parts.push(anat2BTxt(396, 128, 'flexor digiti minimi brevis', 10.5, anat2BPAL.ink, 'start'))
  parts.push(anat2BTxt(396, 146, 'opponens digiti minimi', 10.5, anat2BPAL.ink, 'start'))
  // lumbricals box
  parts.push(anat2BRect(40, 186, 300, 84, anat2BPAL.paper, anat2BPAL.teal, 2.2, 10))
  parts.push(anat2BBadge(62, 204, '4', anat2BPAL.teal))
  parts.push(anat2BTxt(82, 208, 'lumbricals \u2014 4', 11.5, anat2BPAL.tealInk, 'start', '700'))
  parts.push(anat2BTxt(76, 232, 'numbered 1 to 4 from the radial side', 10.5, anat2BPAL.ink, 'start'))
  parts.push(anat2BTxt(76, 250, 'flex the knuckles, straighten the fingers', 10.5, anat2BPAL.mid, 'start'))
  // interossei box
  parts.push(anat2BRect(360, 186, 290, 84, anat2BPAL.paper, anat2BPAL.accent, 2.2, 10))
  parts.push(anat2BBadge(382, 204, '8', anat2BPAL.accent))
  parts.push(anat2BTxt(402, 208, 'interossei \u2014 8 (4 + 4)', 11.5, anat2BPAL.tealInk, 'start', '700'))
  parts.push(anat2BTxt(396, 232, '4 dorsal \u2014 spread the fingers', 10.5, anat2BPAL.ink, 'start'))
  parts.push(anat2BTxt(396, 250, '4 palmar \u2014 squeeze the fingers', 10.5, anat2BPAL.ink, 'start'))
  // total chain
  parts.push(anat2BTxt(340, 298, '3 + 3 + 4 + 8 = 18 muscles \u2014 the census the claw lessons of 2.3 will price', 12, anat2BPAL.accent, 'middle', '700'))
  return anat2BSvg(680, 320, aria, parts.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES                                                    */
/* ------------------------------------------------------------------ */

/* SF1 — the 1.5 exception deduction: median 6.5 vs ulnar 1.5 */
const anat2BSF1 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2BRect(10, 10, 380, 210, anat2BPAL.paper, anat2BPAL.structure, 1.4, 10))
  parts.push(anat2BTxt(200, 38, 'the 1.5 deduction, both columns', 12, anat2BPAL.ink, 'middle', '700'))
  // median column
  parts.push(anat2BLine(110, 56, 110, 168, anat2BPAL.teal, 2))
  parts.push(anat2BTxt(110, 50, 'median nerve', 11.5, anat2BPAL.tealInk, 'middle', '700'))
  parts.push(anat2BTxt(110, 76, '8 anterior forearm muscles', 10.5, anat2BPAL.ink))
  parts.push(anat2BTxt(110, 98, 'concede 1.5', 10.5, anat2BPAL.warn))
  parts.push(anat2BTxt(110, 126, '8 \u2212 1.5', 13, anat2BPAL.ink, 'middle', '700'))
  parts.push(anat2BTxt(110, 150, '= 6.5 in median territory', 12, anat2BPAL.accent, 'middle', '700'))
  // ulnar column
  parts.push(anat2BLine(290, 56, 290, 168, anat2BPAL.warn, 2))
  parts.push(anat2BTxt(290, 50, 'ulnar nerve', 11.5, anat2BPAL.warn, 'middle', '700'))
  parts.push(anat2BTxt(290, 76, 'flexor carpi ulnaris: 1', 10.5, anat2BPAL.ink))
  parts.push(anat2BTxt(290, 96, 'medial half of FDP: 0.5', 10.5, anat2BPAL.ink))
  parts.push(anat2BTxt(290, 126, '1 + 0.5 = 1.5', 13, anat2BPAL.warn, 'middle', '700'))
  parts.push(anat2BTxt(290, 150, 'the whole concession', 10.5, anat2BPAL.mid))
  // footer
  parts.push(anat2BTxt(200, 196, 'the single most-examined fraction of the upper limb', 10.5, anat2BPAL.mid))
  return anat2BSvg(400, 220, aria, parts.join(''))
}

/* SF2 — the tunnel census arithmetic: 4 + 4 + 1 = 9, + 1 = 10 */
const anat2BSF2 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2BRect(10, 10, 380, 200, anat2BPAL.paper, anat2BPAL.structure, 1.4, 10))
  parts.push(anat2BTxt(200, 38, 'the tunnel census, step by step', 12, anat2BPAL.ink, 'middle', '700'))
  for (const x of [56, 84, 112, 140]) parts.push(anat2BDot(x, 68, anat2BPAL.mid, 9))
  parts.push(anat2BTxt(156, 72, '4 \u00d7 FDS', 11, anat2BPAL.ink, 'start'))
  for (const x of [56, 84, 112, 140]) parts.push(anat2BDot(x, 98, anat2BPAL.conn, 9))
  parts.push(anat2BTxt(156, 102, '4 \u00d7 FDP', 11, anat2BPAL.ink, 'start'))
  parts.push(anat2BDot(56, 128, anat2BPAL.accent, 9))
  parts.push(anat2BTxt(76, 132, '1 \u00d7 FPL', 11, anat2BPAL.ink, 'start'))
  parts.push(anat2BTxt(276, 76, '4 + 4 + 1', 13, anat2BPAL.ink, 'middle', '700'))
  parts.push(anat2BTxt(276, 100, '= 9 tendons', 12.5, anat2BPAL.ink, 'middle', '700'))
  parts.push(anat2BTxt(276, 132, '+ 1 median nerve = 10', 13, anat2BPAL.accent, 'middle', '700'))
  parts.push(anat2BLine(196, 58, 196, 150, anat2BPAL.sep, 1.6))
  parts.push(anat2BTxt(200, 182, 'ten structures under one roof \u2014 the roof squeezes the nerve', 10.5, anat2BPAL.mid))
  return anat2BSvg(400, 210, aria, parts.join(''))
}

/* SF3 — compartment-matching map: muscle → compartment → nerve */
const anat2BSF3 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2BRect(10, 10, 430, 220, anat2BPAL.paper, anat2BPAL.structure, 1.4, 10))
  parts.push(anat2BTxt(225, 40, 'match the muscle \u2192 its compartment \u2192 its nerve', 12, anat2BPAL.ink, 'middle', '700'))
  const row = (y: number, muscle: string, l2: string, comp: string, nerve: string): void => {
    parts.push(anat2BRect(28, y, 118, 28, anat2BPAL.paper, anat2BPAL.mid, 1.8, 8))
    if (l2) {
      parts.push(anat2BTxt(87, y + 12, muscle, 10, anat2BPAL.ink))
      parts.push(anat2BTxt(87, y + 24, l2, 10, anat2BPAL.ink))
    } else {
      parts.push(anat2BTxt(87, y + 18, muscle, 10.5, anat2BPAL.ink))
    }
    parts.push(anat2BArrow(150, y + 14, 176, y + 14, anat2BPAL.teal, 2))
    parts.push(anat2BRect(180, y, 108, 28, anat2BPAL.tintA, anat2BPAL.teal, 1.8, 8))
    parts.push(anat2BTxt(234, y + 18, comp, 10.5, anat2BPAL.tealInk))
    parts.push(anat2BArrow(292, y + 14, 318, y + 14, anat2BPAL.accent, 2))
    parts.push(anat2BRect(322, y, 110, 28, anat2BPAL.tintB, anat2BPAL.accent, 1.8, 8))
    parts.push(anat2BTxt(377, y + 18, nerve, 10.5, anat2BPAL.accent))
  }
  row(56, 'biceps brachii', '', 'anterior arm', 'musculocutaneous')
  row(106, 'triceps brachii', '', 'posterior arm', 'radial')
  row(156, 'flexor carpi', 'ulnaris', 'anterior forearm', 'ulnar')
  parts.push(anat2BTxt(225, 202, 'territory is read off the sleeve, never guessed', 10.5, anat2BPAL.mid))
  return anat2BSvg(450, 212, aria, parts.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonAnat202: Lesson = {
  id: 'anat-the-compartment-and-territory-honesty',
  number: '2.2',
  title: 'The Compartment-and-Territory Honesty',
  concepts: [
    'compartment', 'musculocutaneous nerve', 'median nerve', 'ulnar nerve',
    'carpal tunnel', 'cubital fossa',
  ],
  objectives: [
    'State the compartment principle and name the two muscle families that every level of the limb wraps in fascia',
    'Count the arm’s sleeves: 3 anterior muscles under the musculocutaneous nerve against 1 three-headed posterior muscle under the radial',
    'Build the forearm’s 4+1+3 ladder and deduce the 1.5-muscle ulnar concession from the median territory of 6.5',
    'Audit the carpal tunnel’s 10-structure census and the cubital fossa’s TAN order without looking',
    'Map any muscle to its compartment, nerve and artery before predicting what a deficit must look like',
  ],
  prerequisites: ['anat-the-plexus-walked-once'],
  blocks: [
    { kind: 'heading', text: 'From the plexus to the territory' },
    { kind: 'para', text: 'Lesson 2.1 walked the brachial plexus once: five roots funnelled into three trunks, split into six divisions behind the clavicle, regrouped into three cords named around the axillary artery’s second part, and paid out five terminal branches — musculocutaneous, axillary, radial, median, ulnar, in MARMU order. But a walk is not a map. The plexus tells you where the wires run; it does not yet tell you what the wires own. This lesson supplies the ownership. At every level of the limb the muscles divide into exactly 2 families — an anterior flexor family and a posterior extensor family — each wrapped in its own fascial sleeve and each served by one main nerve. The honesty promised by the title is that a nerve’s territory is not a matter of chance wandering: it is the compartment, read off the sleeve. Name the sleeve, name the nerve; name the nerve, predict the deficit. That chain — compartment, nerve, deficit — is the chapter’s spine, and this lesson builds its first two links.' },
    { kind: 'callout', tone: 'definition', title: 'Rule 1 — the compartment is the nerve’s territory', text: 'Every level of the upper limb organises its muscles into exactly 2 families: an anterior flexor family and a posterior extensor family. Each family sits in its own fascial sleeve and takes one main motor nerve. Name the sleeve and you have named the nerve. The exceptions are few, and the lesson prices each where it occurs — the largest is the forearm’s 1.5-muscle concession to the ulnar nerve.' },
    { kind: 'para', text: 'Begin with the wrapping itself, because the wrapping is what makes the rule mechanical. The limb’s deep fascia does not merely cover muscle — it plunges inward as intermuscular septa that anchor fascia to bone, closing one sleeve in front of the septum and another behind it. Inside a sleeve, a muscle family can work as a unit: the flexors of the elbow contract against a shared wall, the extensors return the limb against the opposite wall. And because each sleeve is a closed corridor, its nerve and artery can be laid down once and run the whole length — the musculocutaneous nerve never needs to guess where the flexors are, because the flexors are exactly what its sleeve contains. Anatomy did not wire the limb by strolling randomly; it drew the territories first, as sleeves, and then laid one main wire into each.' },
    { kind: 'para', text: 'The sorting was already visible in 2.1’s walk, and it is worth naming now because it is the compartment rule in embryo. Behind the clavicle, each trunk split into 6 divisions — an anterior and a posterior set — and the two sets went to different futures: the anterior divisions served the flexor compartments, the posterior divisions the extensor ones. The cords then gathered those sorted fibres into the five terminals, and the terminals inherited the sorting: musculocutaneous out of the anterior gather, radial out of the posterior one, median and ulnar carrying the anterior line down the forearm. So the sleeve law is not a new fact bolted onto the plexus — it is the plexus’ own division plan, finally given its muscles. A student who understood the walk owns the map; this lesson merely writes the muscle names onto the wires the walk already traced.' },
    { kind: 'para', text: 'Why should a clinician care about sleeves before muscles? Because the exam question is almost never "what does this muscle do" in isolation — it is "which nerve, which compartment, which deficit", and that question is answered by the sleeve, not by the muscle’s celebrity. The biceps brachii is famous, but it is famous inside a sleeve of three; the brachialis is anonymous, but it does most of the elbow’s flexion and lives in the same sleeve, under the same nerve. Learn the sleeve first and the census inside it second, and every later question in this chapter — the postures of 2.3, the pulses of 2.4 — reads itself off the map. The arm is the cleanest place to see the principle, so start there.' },

    { kind: 'heading', text: 'The arm’s two sleeves: three against one-with-three-heads' },
    { kind: 'para', text: 'The arm, the brachium, holds exactly 4 muscles, and the cross-section shows them as two sleeves divided by septa. The anterior sleeve carries the flexor family: **coracobrachialis**, **biceps brachii** and **brachialis** — 3 muscles, all served by the **musculocutaneous nerve**, which enters the sleeve by piercing coracobrachialis itself and then runs between biceps and brachialis to the elbow. The posterior sleeve carries the extensor family: **triceps brachii** alone — 1 muscle with 3 heads (long, lateral, medial) — served by the **radial nerve**, which shares the sleeve with the **profunda brachii artery** in the spiral groove of the humerus. Count it aloud: 3 against 1-with-3-heads, musculocutaneous against radial. The brachial artery runs between the sleeves on the medial side, which is why lesson 2.4 will find it compressible against the humerus — the artery hugs the bone at the septum’s neighbourhood.' },
    { kind: 'figure', caption: 'Figure 1 · The arm’s cross-section: the anterior sleeve (3 muscles, musculocutaneous nerve) and the posterior sleeve (1 three-headed muscle, radial nerve with the profunda brachii artery), with the brachial artery between.', svg: anat2BFig1({ aria: 'Cross-section of the arm as two sleeves: the anterior flexor sleeve lists coracobrachialis, biceps brachii and brachialis under the musculocutaneous nerve; the posterior extensor sleeve lists the three-headed triceps brachii under the radial nerve with the profunda brachii artery; the brachial artery runs between the sleeves.' }) },
    { kind: 'para', text: 'Read the three anterior muscles as one team with three jobs. The brachialis is the workhorse: it springs from the humeral shaft in front, is the purest flexor of the elbow, and asks the musculocutaneous nerve for nothing but work. The biceps brachii is the specialist: two heads, a long tendon through the shoulder joint and a short from the coracoid process, it flexes the elbow and — its real trick — supinates the forearm, the motion of turning a screwdriver. The coracobrachialis is the landmark: it springs from the coracoid process, and the musculocutaneous nerve pierces it near its middle, a piercing that examiners love because it converts a muscle into a road sign. Three muscles, one sleeve, one wire — and the wire announces itself by spearing the third muscle on the list.' },
    { kind: 'para', text: 'The posterior sleeve is a study in economy: one muscle does the sleeve’s whole work, and it hires three heads to do it. The long head springs from the scapula, the lateral and medial heads from the humerus, and all three pour into one tendon to the olecranon — the elbow’s extension. The radial nerve enters the sleeve high, rides the spiral groove between the heads with the profunda brachii artery, and exits the groove to run the posterior forearm as well. Note the geography, because 2.3 will price it: a nerve that tunnels in a groove can be crushed there, and the groove-level lesion is the wrist drop. For now, hold the territory: posterior arm, triceps, radial. The sleeve said so before any individual branch did.' },
    { kind: 'callout', tone: 'exam', title: 'The exam register: which nerve, which compartment, which deficit', text: 'NEET PG, FMGE and USMLE Step 1 all frame the upper limb as a nerve-to-compartment matching exercise, and the arm is its cleanest item: the flexors of the arm ride the musculocutaneous nerve, the extensor of the arm rides the radial nerve, the axillary nerve belongs to the shoulder register (deltoid, teres minor), and the median and ulnar nerves give the arm nothing motor and descend to the forearm. Match by sleeve first; only then argue about individual branches. It is honest framing, not a shortcut — the sleeve rule reproduces every branch list of the arm correctly.' },
    { kind: 'terms', items: [
      { term: 'compartment', def: 'The fascial sleeve that wraps one muscle family — anterior flexor or posterior extensor — at one level of the limb; the unit on which the nerve map is drawn.' },
      { term: 'intermuscular septum', def: 'The sheet of deep fascia anchoring sleeve to bone, walling the anterior family off from the posterior and closing each sleeve’s corridor.' },
      { term: 'musculocutaneous nerve', def: 'The arm’s anterior-sleeve nerve: pierces coracobrachialis, supplies biceps and brachialis, then continues past the elbow as the lateral cutaneous nerve of the forearm.' },
      { term: 'profunda brachii', def: 'The radial nerve’s arterial companion in the posterior arm; the pair rides the spiral groove of the humerus together.' },
      { term: 'posterior interosseous nerve', def: 'The radial nerve’s deep branch that descends to run the forearm’s extensor family — the posterior forearm sleeve’s own runner.' },
    ] },

    { kind: 'heading', text: 'The forearm’s 4+1+3 ladder' },
    { kind: 'para', text: 'The forearm doubles the arm’s census and splits it into layers, and the layers are the ladder. The anterior (flexor) sleeve holds exactly 8 muscles arranged 4 + 1 + 3. The **superficial layer — 4**: pronator teres, flexor carpi radialis, palmaris longus, flexor carpi ulnaris, all springing by a shared origin from the medial epicondyle’s common flexor tendon and named for where their tendons reach. The **intermediate layer — 1**: flexor digitorum superficialis, the gateway muscle, whose upper edge hides the ladder’s deep storey and whose four tendons dive into the carpal tunnel for the fingers. The **deep layer — 3**: flexor digitorum profundus, flexor pollicis longus and pronator quadratus, tucked against the radius, ulna and interosseous membrane. Count it aloud once more: 4 + 1 + 3 = 8 — the most-cited census in the forearm.' },
    { kind: 'figure', caption: 'Figure 2 · The anterior forearm’s 4+1+3 ladder, with the ulnar nerve’s 1.5 concession shaded: flexor carpi ulnaris whole and the medial half of flexor digitorum profundus, leaving the median nerve 8 − 1.5 = 6.5 muscles.', svg: anat2BFig2({ aria: 'The anterior forearm as three labelled layers: superficial four chips pronator teres, flexor carpi radialis, palmaris longus and flexor carpi ulnaris; the intermediate chip flexor digitorum superficialis; the deep three chips flexor digitorum profundus, flexor pollicis longus and pronator quadratus, with the ulnar concession shaded and the arithmetic median 8 minus 1.5 equals 6.5.' }) },
    { kind: 'para', text: 'The ladder is not decorative — it explains why the forearm behaves as it does. The superficial 4 are the wrist’s flexors and the forearm’s pronators, crossing elbow or wrist or both; the intermediate 1 splits into four independent finger flexors; the deep 3 grip the finger-tips, the thumb and the rotation of the distal radius. And the ladder explains the nerve supply with unusual honesty. The median nerve enters the forearm between the heads of pronator teres and then runs the whole ladder, top to bottom — except for a single, examinable concession at the sleeve’s medial edge. That concession is the next heading, because it is the single most-examined fraction of the upper limb: 1.5.' },
    { kind: 'callout', tone: 'warn', title: 'The half-honesty trap', text: 'Two miscounts spoil the ladder. First, giving flexor carpi ulnaris to the median nerve: the ulnaris in its name is the giveaway — it belongs, whole, to the ulnar nerve. Second, conceding the whole of flexor digitorum profundus to the ulnar nerve: the muscle has two owners, and the ulnar buys only the medial half (the part that flexes the ring and little fingers’ tips). The honest ledger: ulnar owns 1 + 0.5 = 1.5; median owns the remaining 6.5 of the 8. Any answer that moves the fraction whole in either direction is wrong.' },
    { kind: 'heading', text: 'The 1.5 exception: the ulnar nerve’s concession' },
    { kind: 'para', text: 'Now price the exception exactly. The median nerve supplies ALL of the anterior forearm EXCEPT 1.5 muscles: **flexor carpi ulnaris** (1 muscle, whole) and the **medial half of flexor digitorum profundus** (0.5) — the two structures the **ulnar nerve** owns as it slides down the sleeve’s medial border. The median’s remaining territory is 8 − 1.5 = 6.5 muscles: the other 3 superficial, the superficialis, and the deep trio’s remainder, which the median’s deep branch — the **anterior interosseous nerve** — carries as flexor pollicis longus, pronator quadratus and the profundus’ lateral half, the side that flexes the index and middle fingers’ tips. One muscle belly, the profundus, is therefore shared by two nerves down its middle — the limb’s only such partnership. And the exception’s existence is honestly plain: the ulnar nerve runs the sleeve’s medial border, and the two structures it owns sit precisely at that border — the ulnaris named for its bone, the profundus’ medial half bound for the ulnar two fingers. The nerve that travels the border keeps the border, and the exam exploits the plainness by asking for the pair, with the half stated as a half.' },
    {
      kind: 'derivation',
      title: 'The 1.5 ledger, derived',
      statement:
        'Derive the fraction from the muscle’s two owners instead of memorizing it: the census of 8 anterior-forearm muscles splits by nerve territory.',
      steps: [
        { label: 'Count the sleeve', explanation: 'The anterior forearm holds exactly 8 muscles: 4 superficial + 1 intermediate + 3 deep.' },
        { label: 'Split by owner', explanation: 'The median nerve runs every one of them except the two structures named ulnar: flexor carpi ulnaris (1 whole muscle) and the medial half of flexor digitorum profundus (0.5 of a two-owner muscle).' },
        { label: 'Add the concession', explanation: 'The ulnar ledger is therefore 1 + 0.5 = 1.5 muscles — the fraction the whole upper limb is examined on.' },
        { label: 'Take the remainder', explanation: 'The median keeps 8 − 1.5 = 6.5 muscles, and the two halves of the sleeve sum back to 8, closing the ledger.' },
      ],
      result: 'Ulnar 1 + 0.5 = 1.5; median 8 − 1.5 = 6.5; the sleeve’s two ledgers always sum to 8.',
    },
    {
      kind: 'formula',
      name: 'The 1.5 exception (territory arithmetic)',
      latex: '1 + 0.5 = 1.5 \\quad\\text{ulnar},\\qquad 8 - 1.5 = 6.5 \\quad\\text{median}',
      note: 'The sleeve census 8 = 6.5 + 1.5 closes both ledgers; any answer that moves the fraction whole in either direction is wrong.',
    },
    { kind: 'para', text: 'The posterior sleeve of the forearm needs one sentence and then one more: it is the radial territory, plain and whole. Every extensor family member — the wrist’s extensors, the finger extensors, the thumb’s long extensors, the supinator and its neighbours — is read off the radial nerve, whose deep branch, the posterior interosseous nerve, descends through and around the supinator to run the sleeve. The honesty here is symmetric with the arm’s: anterior forearm median (less 1.5), posterior forearm radial. The compartment table, held as a single line, prices the forearm without a single branch-by-branch detour — and it is the same line the wrist-drop register of 2.3 will invoke.' },

    { kind: 'heading', text: 'The wrist’s checkpoint: the tunnel’s census of ten' },
    { kind: 'para', text: 'At the wrist the anterior sleeve’s work funnels through a checkpoint, and the checkpoint has a census. The **carpal tunnel** is the passage between the carpal bones’ arch below — the floor — and the **flexor retinaculum** above — the roof. Into that closed passage run exactly 10 structures: 9 tendons and 1 nerve. Count the tendons by their owners: 4 tendons of flexor digitorum superficialis (one per finger), 4 tendons of flexor digitorum profundus (one per finger), and 1 tendon of flexor pollicis longus (for the thumb) — 4 + 4 + 1 = 9. The tenth structure is the **median nerve**, the only nerve in the tunnel, running where the flexors run because its territory (the thenar block and the lateral fingers’ sense) demands passage into the palm. Nine pipes and one wire, under one roof.' },
    { kind: 'figure', caption: 'Figure 3 · The carpal tunnel at the wrist: floor the carpal bones’ arch, roof the flexor retinaculum, and the 10-structure census inside — 4 superficialis tendons + 4 profundus tendons + 1 long flexor of the thumb = 9 tendons, plus the median nerve.', svg: anat2BFig3({ aria: 'The carpal tunnel: a roof bar labelled flexor retinaculum above, an arch of five carpal bones below, and inside the passage nine tendon circles grouped as four superficialis, four profundus and one flexor pollicis longus with the median nerve disc, census pills reading four FDS, four FDP, one FPL and one median nerve.' }) },
    { kind: 'para', text: 'The census is not arithmetic for its own sake — it is the anatomy that makes 2.3’s carpal-tunnel register inevitable. Of the 10 structures under the roof, 9 are tendons: structures that can be squeezed and merely grumble. The tenth is a nerve: a structure that, squeezed, reports — tingling in the lateral three and a half digits, thenar weakness, the postures the next lesson prices. A roof that holds ten structures in a closed passage is a compression waiting for a cause; the tunnel’s honesty is that it was built to move tendons and accidentally carries the nerve that serves the hand’s precision block. When 2.3 asks why a median nerve lesion at the wrist spares the forearm’s flexors, the answer is this checkpoint: the nerve’s muscular work is finished above the roof, and only its terminal fibres pass under it.' },
    { kind: 'para', text: 'The wrist’s checkpoint also marks where the other two forearm nerves leave the standard corridors, and both departures are examinable geography. The radial nerve, having exited the spiral groove and run the posterior sleeve, is already at work in the extensor family by the time the wrist is reached. The ulnar nerve, meanwhile, made its own checkpoint at the elbow: it passes behind the medial epicondyle, the shallow groove where a knock produces the electric tingling into the little finger that everyone calls the funny bone. That register is not slang to be ashamed of — it is the nerve’s course announcing itself in everyday life, and 2.3 prices the groove-level lesion as the cubital-tunnel story. Territory, again, before deficit: the nerve behind the epicondyle owns the 1.5 muscles and the hand’s medial estate, and the funny bone is merely the map’s most public landmark.' },

    { kind: 'heading', text: 'The cubital fossa: TAN, read lateral to medial' },
    { kind: 'para', text: 'At the elbow, the anterior sleeves of arm and forearm meet in a triangular window — the **cubital fossa** — and the exam’s favourite boundary-and-contents question lives here. The boundaries first, always in the same order: the **lateral boundary** is brachioradialis, the **medial boundary** is pronator teres, and the **floor** is brachialis above and supinator below. The roof is the deep fascia of the region. Into the triangle, read from lateral to medial, run the three contents that give the mnemonic its name: the **biceps tendon** (T), the **brachial artery** (A), the **median nerve** (N) — TAN. Three letters, one order, and the order is the answer: lateral to medial, tendon then artery then nerve.' },
    { kind: 'figure', caption: 'Figure 4 · The cubital fossa triangle: brachioradialis as the lateral boundary, pronator teres as the medial, brachialis and supinator as the floor, and the contents TAN read lateral to medial — biceps tendon, brachial artery, median nerve.', svg: anat2BFig4({ aria: 'A triangle for the cubital fossa with the base labelled as the line between the two epicondyles, the left side labelled brachioradialis lateral boundary, the right side labelled pronator teres medial boundary, three lettered discs T A N inside for biceps tendon, brachial artery and median nerve, and the floor note brachialis above supinator below.' }) },
    { kind: 'para', text: 'Two courtesies make the fossa clinically honest. First, the bicipital aponeurosis — the biceps tendon’s thin medial expansion — spreads across the fossa and shelters the median nerve and brachial artery from the superficial veins above; it is why venipuncture over the median cubital vein rarely disturbs the deep contents. Second, the brachial artery ends here: it bifurcates into the radial and ulnar arteries in the fossa itself, which is why the artery you palpate for the blood-pressure register sits just medial to the biceps tendon — lesson 2.4 walks that pipe. And the median nerve’s position, medial-most, is the sleeve law again: the nerve heading for the anterior forearm’s ladder runs medial to the artery, beside the border where pronator teres waits to receive it between its heads.' },
    { kind: 'table', caption: 'The cubital fossa at a glance — boundaries, floor, contents in exam order', head: ['Question', 'Answer', 'The honesty behind it'], rows: [
      ['lateral boundary', 'brachioradialis', 'the mobile wad’s flat belly forms the fossa’s lateral wall'],
      ['medial boundary', 'pronator teres', 'the superficial flexor that receives the median nerve between its heads'],
      ['floor', 'brachialis, then supinator', 'arm flexor above, forearm supinator below — the sleeve handover in one floor'],
      ['contents, lateral to medial', 'biceps tendon, brachial artery, median nerve', 'TAN — tendon, artery, nerve in that order, never reversed'],
      ['clinical rider', 'median cubital vein crosses the roof', 'the venipuncture register of 2.4, shielded by the bicipital aponeurosis'],
    ] },

    { kind: 'heading', text: 'The hand’s last census: 18 intrinsics' },
    { kind: 'para', text: 'Past the tunnel, the census finishes in the hand, where the muscles stop moving other people’s joints and work their own. The intrinsic muscles of the hand number exactly 18, grouped 3 + 3 + 4 + 8. The **thenar — 3**: abductor pollicis brevis, flexor pollicis brevis, opponens pollicis — the thumb’s precision block, and the median nerve’s distal motor prize. The **hypothenar — 3**: abductor digiti minimi, flexor digiti minimi brevis, opponens digiti minimi — the little finger’s mirror block, ulnar throughout. The **lumbricals — 4**, numbered 1 to 4 from the radial side, the worm-shaped flexors of the knuckles and straighteners of the fingers. And the **interossei — 8**: 4 dorsal to spread the fingers, 4 palmar to squeeze them, the ulnar nerve’s largest motor estate. 3 + 3 + 4 + 8 = 18 — say the sum, not the vibe.' },
    { kind: 'figure', caption: 'Figure 5 · The hand’s intrinsic census: thenar 3, hypothenar 3, lumbricals 4, interossei 8 (4 dorsal + 4 palmar) — 18 muscles, the census whose loss the claw registers of 2.3 will price.', svg: anat2BFig5({ aria: 'Four group boxes for the hand intrinsics: the thenar box lists abductor pollicis brevis, flexor pollicis brevis and opponens pollicis; the hypothenar box lists abductor digiti minimi, flexor digiti minimi brevis and opponens digiti minimi; the lumbricals box counts four numbered from the radial side; the interossei box counts eight as four dorsal spreaders and four palmar squeezers; the total chain reads three plus three plus four plus eight equals eighteen.' }) },
    { kind: 'para', text: 'The ownership inside the 18 follows the sleeve law to its conclusion, with one refinement worth an honesty flag: address is not territory. The median nerve, arriving through the tunnel, owns the thenar 3 and the first two lumbricals; the ulnar nerve owns the hypothenar 3, the interossei 8, the last two lumbricals — and the adductor pollicis, which sits in the thenar region, wears the thenar address, and still rides the ulnar nerve. A muscle’s postcode is not its postal service. That single refinement explains why an ulnar lesion hollows the gutters between the knuckles while a median lesion flattens the thenar eminence, and it is exactly the sort of distinction 2.3 turns into a posture. Census first, ownership second, address last: the hand keeps its books in that order.' },
    { kind: 'callout', tone: 'insight', title: 'Address is not territory', text: 'The thenar region hosts 4 muscles but the thenar census is 3: abductor pollicis brevis, flexor pollicis brevis and opponens pollicis ride the median nerve, while the adductor pollicis — same neighbourhood, deeper floor — belongs to the ulnar. The lesson generalises: read ownership off the nerve’s territory map, never off a muscle’s mailing address. The same discipline keeps the profundus split straight and keeps the brachialis out of the biceps’ spotlight.' },
    { kind: 'table', caption: 'The territory table — the lesson’s spine: compartment × muscles × nerve × artery', head: ['Compartment (sleeve)', 'Muscle census', 'Main motor nerve', 'Artery riding the sleeve'], rows: [
      ['anterior arm (flexor family)', '3 — coracobrachialis, biceps brachii, brachialis', 'musculocutaneous', 'brachial, between the sleeves'],
      ['posterior arm (extensor family)', '1 — triceps brachii, 3 heads', 'radial', 'profunda brachii, in the spiral groove'],
      ['anterior forearm (flexor family)', '8 — 4 superficial + 1 intermediate + 3 deep', 'median, except 1.5 conceded to the ulnar (FCU + medial half of FDP)', 'radial and ulnar, born in the cubital fossa'],
      ['posterior forearm (extensor family)', 'the extensor family, radial territory', 'radial — its posterior interosseous branch runs the sleeve', 'posterior interosseous'],
      ['hand intrinsics', '18 — thenar 3 + hypothenar 3 + lumbricals 4 + interossei 8', 'median for the thenar 3 and lumbricals 1-2; ulnar for the rest', 'the palmar arches, downstream of 2.4'],
    ] },
    { kind: 'example', title: 'Walking the census at the bedside: the tunnel checkpoint', steps: [
      'Setup: a patient reports night tingling in the thumb, index and middle fingers, with a weak thumb grip; the forearm flexors are strong.',
      'Name the checkpoint first: the complaint sits in the median nerve’s territory below the flexor retinaculum — the roof of the carpal tunnel.',
      'Count the census under the roof: 9 tendons (4 superficialis + 4 profundus + 1 flexor pollicis longus) and 1 median nerve — 10 structures in a closed passage.',
      'Now, reason from the census: nine of the ten are tendons that tolerate crowding; the tenth is a nerve that reports crowding — so the deficit is sensory tingling plus thenar weakness, not loss of tendon glide.',
      'So, test the honesty: the forearm flexors are strong because the median’s muscular work is finished above the roof; only the terminal fibres pass under it.',
      'Hence: the sleeve law plus the 10-structure census predicts the pattern without a branch list — and 2.3 prices the posture this predicts.',
    ], answer: 'median nerve compressed under the flexor retinaculum — sensory loss in the lateral 3.5 digits with thenar weakness, forearm flexors spared' },
    { kind: 'example', title: 'Building the forearm ladder from a blank cross-section', steps: [
      'Setup: reconstruct the anterior forearm’s 8 muscles from memory, layer by layer, with the nerve verdict attached.',
      'Superficial layer — 4: pronator teres, flexor carpi radialis, palmaris longus, flexor carpi ulnaris; median owns the first three, and the ulnaris is the ulnar nerve’s first forearm prize.',
      'Intermediate layer — 1: flexor digitorum superficialis, the gateway; median supplies it and its four tendons pass under the retinaculum.',
      'Deep layer — 3: flexor digitorum profundus, flexor pollicis longus, pronator quadratus; the anterior interosseous branch of the median carries FPL and pronator quadratus and the profundus’ lateral half, while the profundus’ medial half rides the ulnar.',
      'Check, the ledger: ulnar 1 + 0.5 = 1.5; median 8 − 1.5 = 6.5; the total is 8, and every muscle appears exactly once.',
      'Hence: the ladder rebuilt is 4 + 1 + 3 with the 1.5 concession on the medial edge — the forearm’s whole motor map in six lines.',
    ], answer: '4 superficial + 1 intermediate + 3 deep = 8; median 6.5, ulnar 1.5 (FCU + medial half of FDP)' },

    { kind: 'heading', text: 'The territory table and the hand-off' },
    { kind: 'para', text: 'Hold the whole lesson on one page now, because the page is the point. The territory table above is the chapter’s spine: five sleeves, five censuses, five nerves, five riding arteries — read any row left to right and you have a clinical sentence; read it right to left and you have a diagnosis. The arm rows are clean: 3 under musculocutaneous, 1-with-3-heads under radial. The forearm rows carry the exception: 8 under median-less-1.5, the extensor family under radial. The hand row finishes the estate: 18 intrinsics split between a median minority and an ulnar majority. The exam register, stated honestly, asks this material in three recurring shapes — a direct census (how many muscles, tendons, intrinsics), a territory match (which nerve runs which compartment), and a deficit prediction (what a named nerve loses at a named level) — and NEET PG, FMGE and USMLE Step 1 all frame it exactly so. The first two shapes are answered by this lesson’s tables and figures alone; the third is answered by the chain this lesson completed — compartment, nerve, deficit — the shape the next lesson builds on. Nothing here required invented statistics or borrowed past papers; the registers reward precisely the censuses and matches this lesson has already made you count aloud.' },
    { kind: 'para', text: 'So the chapter’s chain now has all its links. Lesson 2.1 walked the wires once — 5 roots to 5 terminals, the plexus as regrouping station. This lesson drew the territories those wires own — sleeves at every level, the 1.5 exception priced, the tunnel’s 10 counted, the fossa’s TAN ordered, the hand’s 18 inventoried. What remains is the accident register: what each territory looks like when its wire is cut, crushed or compressed — the waiter’s tip, the wrist drop, the claw, the ape hand, each a lesion level plus a territory read as a posture. That pricing is the next lesson’s work, and it needs nothing but the map you now hold. The Compartment-and-Territory Honesty ends where the Nerve-Injury Registers Priced begins: at the moment a sleeve loses its nerve.' },
    { kind: 'quiz', title: 'Check yourself — 5 items', items: [
      { q: 'Which single nerve supplies all three muscles of the arm’s anterior compartment?',
        options: ['the radial nerve', 'the musculocutaneous nerve', 'the median nerve', 'the ulnar nerve', 'the axillary nerve'],
        answer: 1,
        explain: 'The anterior sleeve’s nerve is the musculocutaneous — it pierces coracobrachialis and runs all three flexors — so option B is correct. Option A, the radial nerve, owns the posterior sleeve (triceps) and the extensor forearm, not the arm’s flexors. Option C, the median nerve, gives the arm nothing motor and descends to run the forearm ladder. Option D, the ulnar nerve, likewise supplies no arm muscle, running the medial border to its 1.5 forearm concession. Option E, the axillary nerve, belongs to the shoulder register — deltoid and teres minor.' },
      { q: 'The ulnar nerve’s complete motor territory in the forearm is:',
        options: ['the whole of flexor digitorum profundus', 'flexor carpi ulnaris alone', 'flexor carpi radialis and flexor carpi ulnaris', 'flexor carpi ulnaris and the lateral half of flexor digitorum profundus', 'flexor carpi ulnaris and the medial half of flexor digitorum profundus'],
        answer: 4,
        explain: 'The honest ledger is flexor carpi ulnaris whole (1) plus the MEDIAL half of the profundus (0.5) — option E. Option A concedes the whole profundus, forgetting that the lateral half rides the median’s anterior interosseous branch. Option B forgets the 0.5 and keeps only the 1. Option C invents a share of flexor carpi radialis, which is median territory through and through. Option D steals the wrong half — the lateral half flexes the index and middle fingers’ tips and stays median.' },
      { q: 'Structures passing through the carpal tunnel number:',
        options: ['8 tendons and 2 nerves', '7 tendons and 1 nerve', '9 tendons and 1 nerve', '10 tendons and 1 nerve', '6 tendons and 2 nerves'],
        answer: 2,
        explain: 'The census is 4 superficialis + 4 profundus + 1 flexor pollicis longus = 9 tendons, plus the median nerve alone — 10 structures — so option C is correct. Option A invents a second nerve; the ulnar passes outside the tunnel, across the retinaculum’s medial side. Option B loses a tendon from the nine. Option D double-counts a flexor — the plan carries exactly 9 tendons. Option E drops the thumb’s flexor pollicis longus and invents an extra nerve at one stroke.' },
      { q: 'The contents of the cubital fossa, read lateral to medial, are:',
        options: ['biceps tendon, brachial artery, median nerve', 'median nerve, brachial artery, biceps tendon', 'brachial artery, biceps tendon, median nerve', 'biceps tendon, median nerve, brachial artery', 'brachial artery, median nerve, biceps tendon'],
        answer: 0,
        explain: 'TAN — tendon, artery, nerve from lateral to medial — so option A is correct. Option B reverses the whole order end to end. Option C places the artery lateral to the tendon, which the fossa’s geometry forbids. Option D slips the nerve between tendon and artery, breaking the pair that runs together. Option E keeps the nerve central but ends with the tendon medial-most — the reversed T of a list memorised without the picture.' },
      { q: 'The intrinsic muscles of the hand number:',
        options: ['12 (3 + 3 + 4 + 2)', '15 (3 + 3 + 4 + 5)', '16 (3 + 3 + 4 + 6)', '20 (4 + 4 + 4 + 8)', '18 (3 + 3 + 4 + 8)'],
        answer: 4,
        explain: 'The census is thenar 3 + hypothenar 3 + lumbricals 4 + interossei 8 (4 dorsal + 4 palmar) = 18 — option E. Option A counts only 2 interossei, losing six muscles. Option B counts 5 interossei. Option C counts 6. Option D inflates both thenar and hypothenar to 4 — the adductor pollicis is a single muscle that borrows the thenar address while riding the ulnar nerve, not a fourth member of two blocks. Count the four groups separately and the sum 18 arrives every time.' },
    ] },
    { kind: 'exercises', title: 'Drills — the territory exam, graded', sets: [
      { level: 'L1', questions: [
        { q: 'State the compartment principle in one sentence, and name the two sleeve families every level of the limb wraps.',
          solution: [
            'Setup: the principle is a rule about sleeves, not about individual muscles.',
            'Now, state it: every level of the limb wraps its muscles in exactly 2 fascial sleeves — an anterior flexor family and a posterior extensor family.',
            'So, each sleeve carries one main motor nerve, and naming the sleeve names the nerve: the compartment is the nerve’s territory.',
            'Hence: anterior flexor family and posterior extensor family — one fascial sleeve and one main nerve each.',
          ],
          answer: 'two families — anterior flexor and posterior extensor — each in its own fascial sleeve with one main motor nerve' },
        { q: 'Name the three muscles of the arm’s anterior compartment in order, and the nerve that serves all three.',
          solution: [
            'Setup: the arm’s anterior sleeve is the flexor family; count its members.',
            'Now, the census is 3: coracobrachialis first, biceps brachii second, brachialis third.',
            'So, the musculocutaneous nerve serves all three — it announces itself by piercing coracobrachialis, then runs between biceps and brachialis.',
            'Check, the sleeve law: no other nerve supplies these three in the standard plan.',
            'Hence: coracobrachialis, biceps brachii, brachialis — under the musculocutaneous nerve.',
          ],
          answer: 'coracobrachialis, biceps brachii, brachialis; musculocutaneous nerve' },
      ] },
      { level: 'L2', questions: [
        { q: 'Build the anterior forearm’s 8 muscles by layer, naming all 8.',
          solution: [
            'Setup: the ladder reads 4 + 1 + 3 — count each storey aloud.',
            'Superficial 4: pronator teres, flexor carpi radialis, palmaris longus, flexor carpi ulnaris.',
            'Now, intermediate 1: flexor digitorum superficialis, the gateway whose four tendons reach the fingers.',
            'Deep 3: flexor digitorum profundus, flexor pollicis longus, pronator quadratus.',
            'Check, the sum: 4 + 1 + 3 = 8, each muscle named exactly once.',
            'Hence: 8 muscles in three layers — 4 superficial, 1 intermediate, 3 deep.',
          ],
          answer: '4 superficial + 1 intermediate + 3 deep = 8 anterior forearm muscles' },
        { q: 'How many tendons and how many nerves pass through the carpal tunnel under the flexor retinaculum? Show the census arithmetic.',
          solution: [
            'Setup: count the tunnel’s contents by owner — flexor tendons first.',
            'Now, 4 tendons of flexor digitorum superficialis (one per finger) plus 4 tendons of flexor digitorum profundus (one per finger): 4 + 4 = 8.',
            'So, add the thumb’s single tendon of flexor pollicis longus: 8 + 1 = 9 tendons.',
            'Then the single nerve: the median, the only wire in the passage — 9 + 1 = 10 structures.',
            'Check, the walls: the carpal bones’ arch is the floor and the flexor retinaculum is the roof closing the passage.',
            'Hence: 9 tendons and 1 nerve — 10 structures under the retinacular roof.',
          ],
          answer: '9 tendons (4 FDS + 4 FDP + 1 FPL) + 1 median nerve = 10 structures',
          figures: [{ caption: 'The tunnel census arithmetic: four superficialis, four profundus and one long thumb flexor make 9 tendons; the median nerve makes 10.', svg: anat2BSF2({ aria: 'The tunnel census step by step: rows of tendon dots labelled four FDS, four FDP and one FPL on the left, and on the right the sums four plus four plus one equals nine tendons and plus one median nerve equals ten.' }) }] },
        { q: 'Name the cubital fossa’s two muscular boundaries, its floor, and its three contents in lateral-to-medial order.',
          solution: [
            'Setup: the fossa is a triangle — read boundaries, floor, then contents.',
            'Now, boundaries: brachioradialis laterally, pronator teres medially.',
            'So, the floor is brachialis above with supinator below, roofed by the region’s deep fascia.',
            'Next, contents lateral to medial: biceps tendon (T), brachial artery (A), median nerve (N) — TAN.',
            'Check, the order: the tendon is most lateral, the nerve most medial — never reverse TAN.',
            'Hence: brachioradialis and pronator teres as sides, a brachialis-plus-supinator floor, TAN contents.',
          ],
          answer: 'lateral brachioradialis, medial pronator teres; floor brachialis + supinator; contents TAN — biceps tendon, brachial artery, median nerve' },
      ] },
      { level: 'L3', questions: [
        { q: 'Deduce the median nerve’s muscle territory in the anterior forearm from the 1.5 exception, stating the arithmetic.',
          solution: [
            'Setup: start from the whole sleeve — 8 anterior forearm muscles — and subtract the concession.',
            'Now, the ulnar nerve owns flexor carpi ulnaris whole: 1 muscle off the median’s ledger.',
            'So, the ulnar also owns the medial half of flexor digitorum profundus: 0.5 more — 1 + 0.5 = 1.5 conceded.',
            'Then the median’s remainder: 8 − 1.5 = 6.5 muscles, including the profundus’ lateral half under the anterior interosseous branch.',
            'Check, the split: every one of the 8 appears once — 6.5 median plus 1.5 ulnar equals 8.',
            'Hence: the median supplies 6.5 of 8; the ulnar’s whole forearm territory is 1.5.',
          ],
          answer: 'median 6.5 of 8; ulnar 1.5 — flexor carpi ulnaris and the medial half of flexor digitorum profundus',
          figures: [{ caption: 'The 1.5 deduction in both columns: the median’s 8 minus 1.5 leaves 6.5; the ulnar’s 1 plus 0.5 is the whole concession.', svg: anat2BSF1({ aria: 'Two columns for the 1.5 deduction: the median column shows eight anterior forearm muscles conceding one point five leaving six point five, and the ulnar column shows flexor carpi ulnaris one plus the medial half of the profundus zero point five equaling one point five.' }) }] },
        { q: 'The arm’s posterior compartment: how many muscles, what are its heads, and which nerve and artery ride the sleeve?',
          solution: [
            'Setup: the posterior sleeve is the extensor family of the brachium.',
            'Now, the census is 1 muscle — triceps brachii — with 3 heads: long, lateral, medial.',
            'So all three heads pour into one tendon to the olecranon for elbow extension.',
            'Next, the sleeve’s riders: the radial nerve with the profunda brachii artery, together in the spiral groove.',
            'Check, the exit: the radial nerve leaves the groove to continue into the posterior forearm.',
            'Hence: 1 muscle, 3 heads, radial nerve plus profunda brachii artery.',
          ],
          answer: '1 muscle (triceps brachii, 3 heads: long, lateral, medial); radial nerve with profunda brachii artery' },
        { q: 'Follow the musculocutaneous nerve through the arm: what does it pierce, what does it supply, and what does it become at the elbow?',
          solution: [
            'Setup: the nerve’s course is the anterior sleeve’s story told as a journey.',
            'Now, it enters the sleeve by piercing coracobrachialis near the muscle’s middle.',
            'So it then runs between biceps brachii and brachialis, supplying all three anterior-arm muscles on the way.',
            'Next, at the elbow it leaves the sleeve and continues as the lateral cutaneous nerve of the forearm.',
            'Check, the territory: motor to the 3 flexors of the arm, then cutaneous to the lateral forearm — the sleeve’s nerve start to finish.',
            'Hence: pierces coracobrachialis, supplies the 3 anterior-arm muscles, becomes the lateral cutaneous nerve of the forearm.',
          ],
          answer: 'pierces coracobrachialis; supplies coracobrachialis, biceps, brachialis; continues as the lateral cutaneous nerve of the forearm' },
      ] },
      { level: 'L4', questions: [
        { q: 'Match each muscle to its compartment and its main motor nerve: biceps brachii, triceps brachii, flexor carpi ulnaris.',
          solution: [
            'Setup: three muscles, three verdicts — read each off its sleeve.',
            'Now, biceps brachii sits in the anterior arm: flexor family, musculocutaneous nerve.',
            'So triceps brachii sits in the posterior arm: extensor family, radial nerve.',
            'Next, flexor carpi ulnaris sits in the anterior forearm: flexor family, but on the medial border — the ulnar nerve owns it whole.',
            'Check, the exceptions: the FCU verdict is the 1.5 exception’s first half; the other two are clean sleeve readings.',
            'Hence: biceps to anterior arm and musculocutaneous; triceps to posterior arm and radial; FCU to anterior forearm and ulnar.',
          ],
          answer: 'biceps — anterior arm, musculocutaneous; triceps — posterior arm, radial; flexor carpi ulnaris — anterior forearm, ulnar',
          figures: [{ caption: 'The compartment-matching map: each muscle routes through its sleeve to its nerve, with the FCU verdict landing on the ulnar by the 1.5 exception.', svg: anat2BSF3({ aria: 'Three matching rows: biceps brachii to anterior arm to musculocutaneous, triceps brachii to posterior arm to radial, and flexor carpi ulnaris to anterior forearm to ulnar, each row as muscle chip arrow compartment chip arrow nerve chip.' }) }] },
        { q: 'One muscle, two nerves: explain how flexor digitorum profundus is shared, and why the split follows the fingers.',
          solution: [
            'Setup: the profundus is one belly with tendons to all four fingers, yet two nerves own it.',
            'Now, the lateral half (index and middle fingers’ tendons) takes the anterior interosseous branch of the median.',
            'So the medial half (ring and little fingers’ tendons) takes the ulnar nerve, running the sleeve’s medial border.',
            'Next, the geometry explains the ownership: each nerve serves the digits its half moves — the split follows the fingers.',
            'Check, the ledger: 0.5 median + 0.5 ulnar = 1 whole muscle, and the 1.5 exception stays intact.',
            'Hence: lateral half to the median via its anterior interosseous branch, medial half to the ulnar — one belly, two owners, four fingers.',
          ],
          answer: 'lateral half (index, middle) via the median’s anterior interosseous branch; medial half (ring, little) via the ulnar nerve' },
        { q: 'Build the hand’s intrinsic census: how many muscles, in which four groups, and which nerve owns each group?',
          solution: [
            'Setup: the intrinsics are counted 3 + 3 + 4 + 8.',
            'Now, thenar 3 — abductor pollicis brevis, flexor pollicis brevis, opponens pollicis — rides the median arriving under the retinaculum.',
            'So lumbricals 1-2 join the median’s share; the remaining lumbricals 3-4 ride the ulnar.',
            'Next, hypothenar 3 and interossei 8 (4 dorsal + 4 palmar) are ulnar throughout, as is the adductor pollicis despite its thenar address.',
            'Check, the sum: 3 + 3 + 4 + 8 = 18, the ulnar holding the clear majority of the estate.',
            'Hence: 18 intrinsics — median for the thenar 3 plus lumbricals 1-2, ulnar for the rest.',
          ],
          answer: '18 = thenar 3 + hypothenar 3 + lumbricals 4 + interossei 8; median thenar 3 + lumbricals 1-2, ulnar the rest (including adductor pollicis)' },
      ] },
      { level: 'L5', questions: [
        { q: 'Why does flexor digitorum superficialis deserve its own intermediate layer? Describe its gateway role and its tunnel cargo.',
          solution: [
            'Setup: the ladder gives the superficialis a private floor — ask what the floor is for.',
            'Now, it is the gateway: lift its upper edge and the deep layer (profundus, FPL, pronator quadratus) is exposed.',
            'So its four tendons split for the four fingers, each perforated by the corresponding profundus tendon — the chiasm that lets the deep flexor reach the finger-tip.',
            'Next, the tunnel cargo: its 4 tendons form the first count of the carpal tunnel’s 9 — 4 + 4 + 1.',
            'Check, the census: without the superficialis storey, the tunnel’s 10-structure ledger loses its first 4.',
            'Hence: the intermediate layer is the gateway between the epicondylar flexors and the deep trio, and its four tendons are the tunnel’s first count.',
          ],
          answer: 'FDS is the gateway layer: hides the deep 3, splits into 4 tendons (the tunnel’s first 4), perforated by the profundus at the chiasm' },
        { q: 'A lesion knocks out the ulnar nerve at the elbow. List the muscle families its territory loses, forearm and hand, using this lesson’s map.',
          solution: [
            'Setup: the ulnar territory is the 1.5 exception plus the hand’s medial estate.',
            'Now, forearm: flexor carpi ulnaris (1) and the medial half of flexor digitorum profundus (0.5) — the ring and little fingers’ tip flexion.',
            'So hand intrinsics: the hypothenar 3, the interossei 8, lumbricals 3-4, and the adductor pollicis.',
            'Next, the spare lines: the thenar 3 and lumbricals 1-2 remain median; the forearm’s other 6.5 remain median; the extensor sleeve remains radial.',
            'Check, the census: nothing outside the ulnar’s map is lost — territory predicts deficit exactly.',
            'Hence: forearm 1.5 plus hypothenar 3, interossei 8, lumbricals 3-4 and adductor pollicis — the map 2.3 prices as the claw.',
          ],
          answer: 'ulnar loss = FCU + medial half FDP in the forearm; hypothenar 3, interossei 8, lumbricals 3-4, adductor pollicis in the hand' },
      ] },
      { level: 'L6', questions: [
        { q: 'Derive the carpal tunnel’s census from function: why exactly 9 tendons and 1 nerve must share the passage, and why the nerve is the structure that complains.',
          solution: [
            'Setup: ask what the hand needs through a single wrist passage — power flexion of five digits and feeling in the palm’s lateral half.',
            'Now, five digits need flexors: 4 superficialis + 4 profundus tendons for the fingers, 1 flexor pollicis longus for the thumb — 9 tendons, the minimum set.',
            'So the nerve must pass where its territory goes: the median’s thenar block and lateral sensation live in the palm, beyond the roof.',
            'Next, the packing: the carpal arch is the floor and the retinaculum the roof — a closed, unexpandable passage for all 10.',
            'Check, the consequence: 9 tendons tolerate crowding; the 1 nerve reports it — tingling in the lateral 3.5 digits, thenar weakness.',
            'Hence: 4 + 4 + 1 = 9 tendons plus the 1 median nerve = 10, and the nerve is the census’s only complaining member.',
          ],
          answer: '9 tendons (4+4+1) + 1 median nerve = 10 structures; the nerve complains, the tendons merely crowd' },
        { q: 'From the territory table alone, explain why a median nerve lesion cannot mean loss of the whole forearm’s flexion, and why a radial nerve lesion spares elbow flexion entirely. Hand the argument to the next lesson.',
          solution: [
            'Setup: read the table’s anterior-forearm row as arithmetic, then its arm rows.',
            'Now, median lesion: the median owns 6.5 of the anterior forearm’s 8 — flexion weakens but the ulnar’s 1.5 (FCU, medial FDP) keeps working, so the little finger’s tip flexion survives.',
            'So a radial lesion at the arm: the posterior sleeve (triceps) and the posterior forearm lose, while the anterior sleeves — arm flexors under musculocutaneous, forearm flexors under median and ulnar — are untouched, so elbow flexion is spared.',
            'Next, the honesty: no branch-list memorisation was used — only sleeve ownership, the compartment law, and the 1.5 fraction.',
            'Check, the prediction: what remains is to name the postures — wrist drop for radial, claw patterns for ulnar, ape hand for median.',
            'Hence: the territory table prices the deficit’s geography, and lesson 2.3 prices the postures — compartment to nerve to deficit, the chapter’s chain.',
          ],
          answer: 'median lesion spares the ulnar 1.5 (FCU + medial half FDP); radial lesion spares all anterior-sleeve flexion — the postures are 2.3’s ledger' },
      ] },
    ] },
  ],
}
