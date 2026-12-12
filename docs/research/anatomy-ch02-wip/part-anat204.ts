import type { Lesson } from '../../../src/data/library/types';

/* =====================================================================
 * anat204 · lesson 2.4 · The Vascular Register Named
 * Palette anat2DPAL (house allow-list only) + font anat2DFONT + anat2D svg
 * helpers on the proven anat1D pattern, seat 12-d prefix anat2D.
 * All svg text is plain: no $, no TeX, no minus hyphens, arrows as "→".
 * ===================================================================== */

const anat2DPAL = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff', inkOnPaper: '#1c1917', paper: '#fffdf5',
} as const;

const anat2DFONT = 'Georgia, serif';

function anat2DSvg(w: number, h: number, aria: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${body}</svg>`;
}

function anat2DTxt(x: number, y: number, s: string, size = 13, fill = anat2DPAL.inkOnPaper, weight = 400, anchor = 'start'): string {
  return `<text x="${x}" y="${y}" font-family="${anat2DFONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${s}</text>`;
}

function anat2DLine(x1: number, y1: number, x2: number, y2: number, stroke = anat2DPAL.inkOnPaper, w = 1.6, dash = ''): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`;
}

function anat2DDot(cx: number, cy: number, r: number, fill: string): string {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
}

function anat2DBox(x: number, y: number, w: number, h: number, fill: string, stroke: string, rx = 10): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
}

function anat2DArrow(x: number, y: number, len: number, stroke: string): string {
  return anat2DLine(x, y, x + len, y, stroke, 2) + `<polygon points="${x + len},${y} ${x + len - 9},${y - 5} ${x + len - 9},${y + 5}" fill="${stroke}"/>`;
}

/* Step-number badge: dark digit on a light disc, the disc RING carries the
 * colour, disc radius >= 10.5 units, anchored beside its item. */
const anat2DBADGE_R = 12;

function anat2DBadge(cx: number, cy: number, digit: string, ring: string): string {
  return `<circle cx="${cx}" cy="${cy}" r="${anat2DBADGE_R}" fill="${anat2DPAL.white}" stroke="${ring}" stroke-width="2.5"/>`
    + anat2DTxt(cx, cy + 4.5, digit, 13, anat2DPAL.inkOnPaper, 700, 'middle');
}

function anat2DChip(x: number, y: number, w: number, h: number, label: string, stroke: string): string {
  return anat2DBox(x, y, w, h, anat2DPAL.white, stroke, 8) + anat2DTxt(x + w / 2, y + h / 2 + 4.5, label, 12.5, anat2DPAL.inkOnPaper, 400, 'middle');
}

/* F1: the axillary 1-2-3 ladder behind pectoralis minor */
function anat2DFig1({ aria }: { aria: string }): string {
  const b: string[] = [];
  b.push(anat2DTxt(350, 26, 'The axillary artery behind pectoralis minor: 3 parts, 6 branches', 16, anat2DPAL.ink, 700, 'middle'));
  // arterial rail (drawn first, boxes pass over it)
  b.push(anat2DLine(110, 40, 110, 316, anat2DPAL.structure, 3.5));
  b.push(`<polygon points="110,322 104,312 116,312" fill="${anat2DPAL.structure}"/>`);
  b.push(anat2DTxt(110, 338, 'axillary artery', 12.5, anat2DPAL.ink, 700, 'middle'));
  // row 1: first part
  b.push(anat2DBox(88, 44, 564, 58, anat2DPAL.tintA, anat2DPAL.ink, 10));
  b.push(anat2DTxt(146, 66, 'first part · 1 branch', 13.5, anat2DPAL.inkOnPaper, 700));
  b.push(anat2DTxt(146, 86, 'above the upper border', 11.5, anat2DPAL.ink, 400));
  b.push(anat2DChip(400, 52, 200, 40, 'supreme thoracic', anat2DPAL.teal));
  // pectoralis minor band between rows 1 and 2
  b.push(anat2DLine(88, 108, 340, 108, anat2DPAL.teal, 2, '6 5'));
  b.push(anat2DLine(88, 114, 340, 114, anat2DPAL.teal, 2, '6 5'));
  b.push(anat2DTxt(352, 115, 'pectoralis minor', 12, anat2DPAL.tealInk, 700));
  // row 2: second part
  b.push(anat2DBox(88, 122, 564, 78, anat2DPAL.tintB, anat2DPAL.ink, 10));
  b.push(anat2DTxt(146, 148, 'second part · 2 branches', 13.5, anat2DPAL.inkOnPaper, 700));
  b.push(anat2DTxt(146, 168, 'behind the muscle', 11.5, anat2DPAL.ink, 400));
  b.push(anat2DChip(400, 130, 200, 28, 'thoracoacromial', anat2DPAL.accent));
  b.push(anat2DChip(400, 164, 200, 28, 'lateral thoracic', anat2DPAL.accent));
  // pectoralis minor lower border between rows 2 and 3
  b.push(anat2DLine(88, 206, 340, 206, anat2DPAL.teal, 2, '6 5'));
  b.push(anat2DTxt(362, 192, 'lower border', 12, anat2DPAL.tealInk, 700, 'middle'));
  // row 3: third part
  b.push(anat2DBox(88, 214, 564, 100, anat2DPAL.tintA, anat2DPAL.ink, 10));
  b.push(anat2DTxt(146, 240, 'third part · 3 branches', 13.5, anat2DPAL.inkOnPaper, 700));
  b.push(anat2DTxt(146, 260, 'below the lower border', 11.5, anat2DPAL.ink, 400));
  b.push(anat2DTxt(146, 278, 'the surgical part', 11.5, anat2DPAL.warn, 700));
  b.push(anat2DChip(400, 220, 240, 24, 'subscapular', anat2DPAL.conn));
  b.push(anat2DChip(400, 250, 240, 24, 'anterior circumflex humeral', anat2DPAL.conn));
  b.push(anat2DChip(400, 280, 240, 24, 'posterior circumflex humeral', anat2DPAL.conn));
  // part badges on the rail
  b.push(anat2DBadge(110, 73, '1', anat2DPAL.teal));
  b.push(anat2DBadge(110, 161, '2', anat2DPAL.accent));
  b.push(anat2DBadge(110, 264, '3', anat2DPAL.conn));
  b.push(anat2DTxt(350, 344, '1 + 2 + 3 = 6 named branches', 15, anat2DPAL.accent, 700, 'middle'));
  return anat2DSvg(700, 360, aria, b.join(''));
}

/* F2: the brachial course, pressure point and cubital bifurcation */
function anat2DFig2({ aria }: { aria: string }): string {
  const b: string[] = [];
  b.push(anat2DTxt(350, 26, 'The brachial artery: teres major to the cubital bifurcation', 16, anat2DPAL.ink, 700, 'middle'));
  // left panel: the medial arm schematic
  b.push(anat2DLine(88, 50, 300, 50, anat2DPAL.ink, 1.6, '4 4'));
  b.push(anat2DTxt(88, 42, 'lower border of teres major', 11.5, anat2DPAL.ink, 400));
  // humerus shaft
  b.push(anat2DBox(200, 50, 26, 234, anat2DPAL.white, anat2DPAL.inkOnPaper, 6));
  b.push(anat2DTxt(214, 300, 'humerus', 12, anat2DPAL.inkOnPaper, 700, 'middle'));
  // artery hugging the medial side of the shaft
  b.push(anat2DLine(178, 50, 178, 288, anat2DPAL.structure, 3.5));
  b.push(`<polygon points="178,294 172,284 184,284" fill="${anat2DPAL.structure}"/>`);
  b.push(anat2DTxt(88, 92, 'brachial artery', 12.5, anat2DPAL.ink, 700));
  b.push(anat2DTxt(88, 110, 'in the anterior sleeve', 11, anat2DPAL.ink, 400));
  // pressure point: squeeze toward the bone (labels ride clear of the
  // arrow's line and head: the name above it, the qualifier below the disc)
  b.push(anat2DArrow(120, 168, 40, anat2DPAL.warn));
  b.push(`<circle cx="178" cy="168" r="13" fill="${anat2DPAL.white}" stroke="${anat2DPAL.warn}" stroke-width="3"/>`);
  b.push(anat2DDot(178, 168, 5, anat2DPAL.warn));
  b.push(anat2DTxt(88, 156, 'pressure point', 12, anat2DPAL.warn, 700));
  b.push(anat2DTxt(88, 190, 'artery vs humerus', 11, anat2DPAL.warn, 400));
  // cubital fossa line and bifurcation
  b.push(anat2DLine(88, 296, 300, 296, anat2DPAL.ink, 1.6, '4 4'));
  b.push(anat2DTxt(88, 312, 'cubital fossa', 11.5, anat2DPAL.ink, 400));
  b.push(anat2DLine(178, 288, 240, 330, anat2DPAL.teal, 3));
  b.push(anat2DLine(178, 288, 124, 330, anat2DPAL.tealInk, 3));
  b.push(anat2DDot(240, 330, 6, anat2DPAL.teal));
  b.push(anat2DDot(124, 330, 6, anat2DPAL.tealInk));
  b.push(anat2DTxt(248, 334, 'radial', 12.5, anat2DPAL.tealInk, 700));
  b.push(anat2DTxt(116, 334, 'ulnar', 12.5, anat2DPAL.tealInk, 700, 'end'));
  // right panel: the walk in four lines
  b.push(anat2DBox(360, 44, 300, 292, anat2DPAL.paper, anat2DPAL.ink, 12));
  b.push(anat2DTxt(510, 70, 'the medial-arm walk', 14.5, anat2DPAL.ink, 700, 'middle'));
  b.push(anat2DBadge(392, 104, '1', anat2DPAL.teal));
  b.push(anat2DTxt(412, 108, 'begins at teres major’s lower border', 12, anat2DPAL.inkOnPaper, 400));
  b.push(anat2DBadge(392, 144, '2', anat2DPAL.accent));
  b.push(anat2DTxt(412, 148, 'runs the medial arm, hugging the shaft', 12, anat2DPAL.inkOnPaper, 400));
  b.push(anat2DBadge(392, 184, '3', anat2DPAL.conn));
  b.push(anat2DTxt(412, 188, 'compressible where it hugs the bone', 12, anat2DPAL.inkOnPaper, 400));
  b.push(anat2DBadge(392, 224, '4', anat2DPAL.warn));
  b.push(anat2DTxt(412, 228, 'ends in the cubital fossa', 12, anat2DPAL.inkOnPaper, 400));
  b.push(anat2DLine(470, 250, 470, 268, anat2DPAL.structure, 3));
  b.push(anat2DLine(470, 268, 530, 300, anat2DPAL.teal, 3));
  b.push(anat2DLine(470, 268, 410, 300, anat2DPAL.tealInk, 3));
  b.push(anat2DDot(530, 300, 6, anat2DPAL.teal));
  b.push(anat2DDot(410, 300, 6, anat2DPAL.tealInk));
  b.push(anat2DTxt(538, 304, 'radial', 12.5, anat2DPAL.tealInk, 700));
  b.push(anat2DTxt(402, 304, 'ulnar', 12.5, anat2DPAL.tealInk, 700, 'end'));
  b.push(anat2DTxt(510, 330, '2 terminals, no more', 12.5, anat2DPAL.accent, 700, 'middle'));
  b.push(anat2DTxt(350, 350, 'one pipe, one hug-point, two terminals', 13.5, anat2DPAL.tealInk, 700, 'middle'));
  return anat2DSvg(700, 364, aria, b.join(''));
}

/* F3: the superficial venous map */
function anat2DFig3({ aria }: { aria: string }): string {
  const b: string[] = [];
  b.push(anat2DTxt(350, 26, 'The superficial venous map: two majors, one crossing', 16, anat2DPAL.ink, 700, 'middle'));
  // limb outline
  b.push(anat2DBox(240, 70, 180, 250, anat2DPAL.paper, anat2DPAL.ink, 60));
  // dorsal arch (hand, bottom)
  b.push(anat2DLine(292, 306, 380, 306, anat2DPAL.teal, 3));
  b.push(anat2DTxt(336, 334, 'dorsal venous arch', 12, anat2DPAL.tealInk, 700, 'middle'));
  // cephalic: lateral edge, up to the axillary vein
  b.push(anat2DLine(380, 306, 404, 200, anat2DPAL.teal, 3));
  b.push(anat2DLine(404, 200, 404, 92, anat2DPAL.teal, 3));
  b.push(anat2DLine(404, 92, 344, 74, anat2DPAL.teal, 3));
  b.push(anat2DTxt(426, 150, 'cephalic', 13, anat2DPAL.tealInk, 700));
  b.push(anat2DTxt(426, 168, 'lateral · to the', 11, anat2DPAL.ink, 400));
  b.push(anat2DTxt(426, 184, 'deltopectoral', 11, anat2DPAL.ink, 400));
  b.push(anat2DTxt(426, 200, 'groove', 11, anat2DPAL.ink, 400));
  // basilic: medial edge, dives to the deep join
  b.push(anat2DLine(292, 306, 256, 200, anat2DPAL.tealInk, 3));
  b.push(anat2DLine(256, 200, 256, 140, anat2DPAL.tealInk, 3));
  b.push(anat2DLine(256, 140, 306, 86, anat2DPAL.tealInk, 3));
  b.push(anat2DTxt(238, 150, 'basilic', 13, anat2DPAL.tealInk, 700, 'end'));
  b.push(anat2DTxt(238, 168, 'medial · dives to', 11, anat2DPAL.ink, 400, 'end'));
  b.push(anat2DTxt(238, 184, 'the deep join', 11, anat2DPAL.ink, 400, 'end'));
  // axillary vein box at the top
  b.push(anat2DBox(268, 44, 170, 32, anat2DPAL.tintB, anat2DPAL.tealInk, 8));
  b.push(anat2DTxt(353, 65, 'axillary vein', 13, anat2DPAL.tealInk, 700, 'middle'));
  // median cubital crossing at the elbow
  b.push(anat2DLine(256, 236, 404, 236, anat2DPAL.conn, 3.5));
  b.push(anat2DDot(330, 236, 8, anat2DPAL.conn));
  b.push(anat2DTxt(330, 260, 'median cubital', 12.5, anat2DPAL.conn, 700, 'middle'));
  b.push(anat2DTxt(330, 276, 'tethered by fascia', 11, anat2DPAL.conn, 400, 'middle'));
  // right panel: the census
  b.push(anat2DBox(520, 70, 150, 230, anat2DPAL.tintA, anat2DPAL.ink, 12));
  b.push(anat2DTxt(595, 96, 'the venous census', 13, anat2DPAL.ink, 700, 'middle'));
  b.push(anat2DBadge(548, 130, '2', anat2DPAL.teal));
  b.push(anat2DTxt(568, 134, 'superficial majors', 11.5, anat2DPAL.inkOnPaper, 400));
  b.push(anat2DBadge(548, 170, '1', anat2DPAL.conn));
  b.push(anat2DTxt(568, 174, 'tethered crossing', 11.5, anat2DPAL.inkOnPaper, 400));
  b.push(anat2DBadge(548, 210, '2', anat2DPAL.tealInk));
  b.push(anat2DTxt(568, 214, 'arch destinations', 11.5, anat2DPAL.inkOnPaper, 400));
  b.push(anat2DTxt(595, 256, 'the venipuncture', 12, anat2DPAL.accent, 700, 'middle'));
  b.push(anat2DTxt(595, 274, 'register lives here', 12, anat2DPAL.accent, 700, 'middle'));
  b.push(anat2DTxt(350, 362, 'the arch feeds both majors; the crossing links them', 13.5, anat2DPAL.tealInk, 700, 'middle'));
  return anat2DSvg(700, 380, aria, b.join(''));
}

/* F4: the BP register drawn as anatomy */
function anat2DFig4({ aria }: { aria: string }): string {
  const b: string[] = [];
  b.push(anat2DTxt(350, 26, 'The BP register drawn as anatomy: cuff and listening point', 16, anat2DPAL.ink, 700, 'middle'));
  // arm (horizontal), medial side to the right
  b.push(anat2DBox(60, 120, 420, 110, anat2DPAL.paper, anat2DPAL.ink, 40));
  b.push(anat2DTxt(92, 250, 'lateral end', 11.5, anat2DPAL.ink, 400, 'end'));
  b.push(anat2DTxt(468, 262, 'medial end', 11.5, anat2DPAL.ink, 400, 'end'));
  // cuff
  b.push(anat2DBox(96, 92, 160, 166, anat2DPAL.tintB, anat2DPAL.accent, 14));
  b.push(anat2DTxt(176, 76, 'cuff squeezes the arm', 12.5, anat2DPAL.accent, 700, 'middle'));
  // brachial artery inside the arm
  b.push(anat2DLine(256, 175, 448, 175, anat2DPAL.structure, 4));
  b.push(anat2DTxt(300, 196, 'brachial artery', 12.5, anat2DPAL.ink, 700));
  // biceps tendon and listening point
  b.push(anat2DLine(414, 128, 414, 175, anat2DPAL.conn, 3.5));
  b.push(anat2DTxt(414, 112, 'biceps tendon', 11.5, anat2DPAL.conn, 700, 'middle'));
  b.push(`<circle cx="448" cy="175" r="16" fill="${anat2DPAL.white}" stroke="${anat2DPAL.teal}" stroke-width="3.5"/>`);
  b.push(anat2DDot(448, 175, 6, anat2DPAL.teal));
  b.push(anat2DTxt(436, 222, 'listening point', 12.5, anat2DPAL.tealInk, 700, 'middle'));
  b.push(anat2DTxt(436, 246, 'medial to the tendon', 11, anat2DPAL.tealInk, 400, 'middle'));
  // right panel: three anchors
  b.push(anat2DBox(520, 60, 150, 250, anat2DPAL.tintA, anat2DPAL.ink, 12));
  b.push(anat2DTxt(595, 86, 'three anchors', 13, anat2DPAL.ink, 700, 'middle'));
  b.push(anat2DBadge(548, 122, '1', anat2DPAL.accent));
  b.push(anat2DTxt(568, 126, 'cuff on the arm', 11.5, anat2DPAL.inkOnPaper, 400));
  b.push(anat2DBadge(548, 162, '2', anat2DPAL.conn));
  b.push(anat2DTxt(568, 166, 'medial to the', 11.5, anat2DPAL.inkOnPaper, 400));
  b.push(anat2DTxt(568, 182, 'biceps tendon', 11.5, anat2DPAL.inkOnPaper, 400));
  b.push(anat2DBadge(548, 218, '3', anat2DPAL.teal));
  b.push(anat2DTxt(568, 222, 'over the brachial', 11.5, anat2DPAL.inkOnPaper, 400));
  b.push(anat2DTxt(568, 238, 'in the fossa', 11.5, anat2DPAL.inkOnPaper, 400));
  b.push(anat2DTxt(595, 286, 'one reading,', 12, anat2DPAL.accent, 700, 'middle'));
  b.push(anat2DTxt(595, 302, 'one anatomy', 12, anat2DPAL.accent, 700, 'middle'));
  b.push(anat2DTxt(350, 350, 'the cuff is a circumferential thumb; the ear replaces the finger', 13.5, anat2DPAL.tealInk, 700, 'middle'));
  return anat2DSvg(700, 366, aria, b.join(''));
}

/* F5: both pipe families on one rail */
function anat2DFig5({ aria }: { aria: string }): string {
  const b: string[] = [];
  b.push(anat2DTxt(360, 26, 'One rail, two families: arteries above, veins below', 16, anat2DPAL.ink, 700, 'middle'));
  // border markers (shared addresses)
  b.push(anat2DLine(250, 56, 250, 236, anat2DPAL.ink, 1.6, '4 4'));
  b.push(anat2DTxt(250, 50, 'rib 1', 12, anat2DPAL.ink, 700, 'middle'));
  b.push(anat2DLine(430, 56, 430, 236, anat2DPAL.ink, 1.6, '4 4'));
  b.push(anat2DTxt(430, 50, 'teres major', 12, anat2DPAL.ink, 700, 'middle'));
  b.push(anat2DLine(600, 56, 600, 236, anat2DPAL.ink, 1.6, '4 4'));
  b.push(anat2DTxt(600, 50, 'cubital fossa', 12, anat2DPAL.ink, 700, 'middle'));
  // arterial rail (top)
  b.push(anat2DLine(40, 92, 672, 92, anat2DPAL.structure, 3.5));
  const aStops: [number, string, string][] = [
    [80, 'subclavian', 'from the root of the neck'],
    [340, 'axillary', '6 branches in the 1-2-3 ladder'],
    [520, 'brachial', 'the pressure-point pipe'],
    [668, 'radial + ulnar', '2 terminals'],
  ];
  for (const [x, name, note] of aStops) {
    b.push(anat2DDot(x, 92, 7, anat2DPAL.structure));
    b.push(anat2DTxt(x, 76, name, 12.5, anat2DPAL.ink, 700, 'middle'));
    b.push(anat2DTxt(x, 112, note, 10.5, anat2DPAL.ink, 400, 'middle'));
  }
  // venous rail (bottom): arch to two majors to axillary to subclavian
  b.push(anat2DLine(40, 196, 168, 196, anat2DPAL.tealInk, 3));
  b.push(anat2DLine(168, 196, 168, 180, anat2DPAL.teal, 3));
  b.push(anat2DLine(168, 180, 430, 180, anat2DPAL.teal, 3));
  b.push(anat2DLine(168, 196, 168, 212, anat2DPAL.tealInk, 3));
  b.push(anat2DLine(168, 212, 430, 212, anat2DPAL.tealInk, 3));
  b.push(anat2DLine(340, 180, 340, 212, anat2DPAL.conn, 3));
  b.push(anat2DLine(430, 180, 430, 212, anat2DPAL.inkOnPaper, 1.2, '2 3'));
  b.push(anat2DLine(430, 196, 672, 196, anat2DPAL.tealInk, 3.5));
  const vStops: [number, number, number, string, string][] = [
    [80, 196, 80, 'dorsal arch', 'the hand’s return'],
    [300, 180, 200, 'cephalic', 'lateral major'],
    [300, 212, 200, 'basilic', 'medial major'],
    [540, 196, 540, 'axillary vein', 'the families merged'],
    [664, 196, 664, 'subclavian vein', 'through rib 1'],
  ];
  // [x, y, dotX, name, note] — the two majors' stop DOTS ride at dotX so
  // the between-rails label stack at x=300 never touches a disc
  for (const [x, y, dx, name, note] of vStops) {
    b.push(anat2DDot(dx, y, 6, anat2DPAL.tealInk));
    b.push(anat2DTxt(x, y - 16, name, 12.5, anat2DPAL.tealInk, 700, 'middle'));
    b.push(anat2DTxt(x, y + 30, note, 10.5, anat2DPAL.ink, 400, 'middle'));
  }
  b.push(anat2DTxt(340, 226, 'median cubital crossing', 11, anat2DPAL.conn, 700, 'middle'));
  b.push(anat2DTxt(360, 262, 'arteries hug bones · veins cross fossae · the same borders price both', 13.5, anat2DPAL.accent, 700, 'middle'));
  return anat2DSvg(720, 268, aria, b.join(''));
}

/* SF1: the 1-2-3 branch-count arithmetic */
function anat2DSF1({ aria }: { aria: string }): string {
  const b: string[] = [];
  const cells: [number, string, string, string][] = [
    [40, '1', 'first part', 'supreme thoracic'],
    [190, '2', 'second part', 'thoracoacromial · lateral thoracic'],
    [370, '3', 'third part', 'subscapular · both circumflex humerals'],
  ];
  for (const [x, n, part, list] of cells) {
    b.push(anat2DBox(x, 20, 140, 76, anat2DPAL.tintA, anat2DPAL.ink, 10));
    b.push(anat2DBadge(x + 24, 44, n, anat2DPAL.accent));
    b.push(anat2DTxt(x + 44, 48, part, 12.5, anat2DPAL.inkOnPaper, 700));
    b.push(anat2DTxt(x + 14, 72, list, 10, anat2DPAL.ink, 400));
  }
  b.push(anat2DTxt(280, 122, '1 + 2 + 3 = 6 named branches', 14, anat2DPAL.accent, 700, 'middle'));
  return anat2DSvg(520, 140, aria, b.join(''));
}

/* SF2: the pressure-point deduction */
function anat2DSF2({ aria }: { aria: string }): string {
  const b: string[] = [];
  b.push(anat2DBox(330, 30, 26, 84, anat2DPAL.white, anat2DPAL.inkOnPaper, 6));
  b.push(anat2DTxt(343, 132, 'humerus', 11.5, anat2DPAL.inkOnPaper, 700, 'middle'));
  b.push(anat2DLine(300, 30, 300, 114, anat2DPAL.structure, 4));
  b.push(anat2DTxt(252, 84, 'brachial', 11.5, anat2DPAL.ink, 700, 'end'));
  b.push(anat2DArrow(224, 72, 56, anat2DPAL.warn));
  b.push(anat2DTxt(222, 52, 'thumb', 11.5, anat2DPAL.warn, 700, 'end'));
  const steps: [string, string][] = [
    ['1', 'the artery hugs the bone'],
    ['2', 'the bone is rigid'],
    ['3', 'the squeeze flattens the pipe'],
  ];
  let yy = 40;
  for (const [n, t] of steps) {
    b.push(anat2DBadge(60, yy, n, anat2DPAL.warn));
    b.push(anat2DTxt(80, yy + 4.5, t, 12, anat2DPAL.inkOnPaper, 400));
    yy += 34;
  }
  b.push(anat2DTxt(220, 152, 'hug + rigid wall = compressible', 12.5, anat2DPAL.accent, 700, 'middle'));
  return anat2DSvg(460, 168, aria, b.join(''));
}

/* SF3: the venipuncture site map */
function anat2DSF3({ aria }: { aria: string }): string {
  const b: string[] = [];
  b.push(anat2DLine(90, 24, 90, 120, anat2DPAL.tealInk, 3));
  b.push(anat2DLine(370, 24, 370, 120, anat2DPAL.teal, 3));
  b.push(anat2DTxt(78, 138, 'basilic', 12, anat2DPAL.tealInk, 700, 'end'));
  b.push(anat2DTxt(90, 16, 'medial major', 10.5, anat2DPAL.ink, 400, 'end'));
  b.push(anat2DTxt(382, 138, 'cephalic', 12, anat2DPAL.tealInk, 700));
  b.push(anat2DTxt(370, 16, 'lateral major', 10.5, anat2DPAL.ink, 400));
  b.push(anat2DLine(90, 72, 370, 72, anat2DPAL.conn, 4));
  b.push(anat2DDot(230, 72, 9, anat2DPAL.conn));
  b.push(anat2DTxt(230, 56, 'median cubital', 12.5, anat2DPAL.conn, 700, 'middle'));
  b.push(anat2DTxt(230, 96, 'tethered by fascia', 11, anat2DPAL.conn, 400, 'middle'));
  b.push(anat2DTxt(230, 130, 'the needle aims at the anchored crossing', 11.5, anat2DPAL.accent, 700, 'middle'));
  return anat2DSvg(460, 152, aria, b.join(''));
}

/* SF4: the venous handover at rib 1 */
function anat2DSF4({ aria }: { aria: string }): string {
  const b: string[] = [];
  b.push(anat2DLine(40, 60, 200, 60, anat2DPAL.tealInk, 4));
  b.push(anat2DLine(230, 60, 420, 60, anat2DPAL.teal, 4));
  b.push(anat2DLine(215, 24, 215, 100, anat2DPAL.ink, 1.6, '4 4'));
  b.push(anat2DTxt(215, 16, 'rib 1', 12, anat2DPAL.ink, 700, 'middle'));
  b.push(anat2DTxt(120, 44, 'axillary vein', 12.5, anat2DPAL.tealInk, 700, 'middle'));
  b.push(anat2DTxt(330, 44, 'subclavian vein', 12.5, anat2DPAL.tealInk, 700, 'middle'));
  b.push(anat2DTxt(230, 122, 'the venous mirror of the arterial handover at the same border', 12, anat2DPAL.accent, 700, 'middle'));
  return anat2DSvg(460, 138, aria, b.join(''));
}

export const lessonAnat204: Lesson = {
  id: 'anat-the-vascular-register-named',
  number: '2.4',
  title: 'The Vascular Register Named',
  concepts: [
    'axillary artery branches',
    'brachial artery',
    'cubital fossa',
    'cephalic vein',
    'basilic vein',
    'median cubital vein',
  ],
  objectives: [
    'Name the six axillary branches in the 1-2-3 ladder behind pectoralis minor and say which part gives each.',
    'Trace the brachial artery from the lower border of teres major to its cubital bifurcation into radial and ulnar terminals.',
    'Use the pressure-point rule to explain how the brachial artery is compressed against the humerus shaft on the medial arm.',
    'Distinguish the cephalic and basilic vein majors and the fascia-tethered median cubital crossing at the venipuncture register.',
    'Walk the limb’s whole venous return from the dorsal arch to the axillary-into-subclavian handover at the first rib.',
  ],
  prerequisites: ['anat-the-compartment-and-territory-honesty'],
  blocks: [
    { kind: 'heading', text: 'Why the Vascular Register: the Sleeves Carry Pipes Too' },
    { kind: 'para', text: 'Lesson 2.2 walked the upper limb’s compartments and priced their territories: each sleeve of fascia carried nerves with a fixed address, and every nerve lesion was diagnosed by level plus territory. The same sleeves carry the pipes. A principal artery runs the length of each compartment under the fascia its nerve shares, and two vein families drain the limb — a superficial set lying in the fat beneath the skin, and a deep set of companions that ride the arteries pairwise. The vascular register is therefore not a new map to memorise but the old map read in different ink: where 2.2 asked which nerve pierces which septum, 2.4 asks which artery hugs which bone and which vein crosses which fossa. The register pays out the way the plexus did: name the pipe, name its border, count its branches, and the clinical consequence prices itself without further effort.' },
    { kind: 'para', text: 'The pipes also change names at fixed borders, exactly as the plexus did. The subclavian artery becomes the axillary artery at the lateral border of the first rib; the axillary becomes the brachial at the lower border of the teres major; the brachial descends the medial arm and ends in the cubital fossa by bifurcating into the radial and ulnar arteries — 2 terminals, no more. Learn the borders and the census follows on its own: 3 named arterial segments from rib 1 to the elbow crease, then the forearm split. Every branch rule in this lesson counts aloud, because in an exam hall an uncounted list is an unearned mark. The same discipline governs the veins, and by the final section one border-list will price both families at once.' },
    { kind: 'callout', tone: 'insight', title: 'One tube, three names', text: 'The limb’s main arterial pipe is a single continuous tube that changes labels at borders you already own from lesson 2.2: subclavian to axillary at rib 1, axillary to brachial at teres major’s lower border, brachial to radial plus ulnar in the cubital fossa. When a question renames the vessel, find the border first — the anatomy does not change, only the address does. The border-list also gives triage: name the segment and you know which branches ride it before any diagram is opened. That is the register’s triage, and it is the habit the drills below rehearse.' },
    { kind: 'heading', text: 'The Axillary Artery’s 1-2-3 Ladder Behind Pectoralis Minor' },
    { kind: 'para', text: 'Behind pectoralis minor the axillary artery is boxed into 3 parts by that muscle’s two borders: everything above the upper border of pectoralis minor is the first part, everything behind the muscle is the second, and everything below the lower border down to teres major is the third. The branches climb the same ladder — 1, then 2, then 3 — 6 named branches in all. The first part gives the supreme thoracic alone. The second part gives the thoracoacromial and the lateral thoracic. The third part gives the subscapular with the anterior circumflex humeral and the posterior circumflex humeral. 1 + 2 + 3 = 6, and the ladder is the whole register. The borders also explain the axillary’s clinical feel: the artery is most accessible where it is least guarded, which is exactly where it carries most.' },
    {
      kind: 'derivation',
      title: 'The 1-2-3 ladder, derived',
      statement:
        'Derive the branch census from the borders instead of memorizing it: pectoralis minor’s two edges cut the artery into 3 parts, and each part’s branch count climbs the ladder.',
      steps: [
        { label: 'Cut with the borders', explanation: 'The upper border of pectoralis minor ends the first part, the muscle’s back is the second, the lower border down to teres major is the third — 3 parts by 2 edges.' },
        { label: 'Climb the ladder', explanation: 'Part 1 gives 1 branch (supreme thoracic); part 2 gives 2 (thoracoacromial + lateral thoracic); part 3 gives 3 (subscapular + anterior circumflex humeral + posterior circumflex humeral).' },
        { label: 'Total the census', explanation: '1 + 2 + 3 = 6 named branches, and every one of the 6 sits on exactly one part of the ladder — nothing double-counted, nothing missing.' },
        { label: 'Price the pattern', explanation: 'The third part’s 3 branches are the shoulder’s surgeons’ register — both circumflex vessels hug the humeral neck — which is why the ladder’s last rung carries the surgical territory.' },
      ],
      result: '3 parts behind pectoralis minor, branches climbing 1 → 2 → 3, six named branches in all.',
    },
    {
      kind: 'formula',
      name: 'The axillary branch ladder',
      latex: '1 + 2 + 3 = 6',
      note: 'Six branches in the 1-2-3 ladder behind pectoralis minor; the borders give the parts, the parts give the counts.',
    },
    { kind: 'para', text: 'The ladder is priced, not decorative. The first part’s single branch makes it the easiest segment to identify on a diagram: one vessel, the supreme thoracic, drifting to the first two intercostal spaces along the chest wall. The second part’s pair hems the muscle that divides the artery — the thoracoacromial pierces the clavipectoral fascia to crown the pectoralis minor, while the lateral thoracic follows the muscle’s lower border to the breast and serratus anterior territory. Because the branches sit in the same planes as the parts, a wrong branch count is almost always a wrong part boundary, which is why the exam hall asks the ladder rather than a bare list. Notice how the names do double duty: thoracoacromial announces the territories it crowns, lateral thoracic announces the wall it follows, and the circumflex pair announces the neck it wraps — the nomenclature is a compass, not a memory tax.' },
    { kind: 'para', text: 'Reading the ladder clinically: the supreme thoracic drifts medially to the first two intercostal spaces and is forgotten until an axillary dissection strips the chest wall. The thoracoacromial pierces the clavipectoral fascia and radiates to the pectoral, acromial, clavicular and deltoid territories — the artery a breast or shoulder approach must anticipate. The lateral thoracic rides pectoralis minor’s lower border to the breast and the serratus anterior plane. The subscapular, the largest of the six, follows the lower border of the subscapularis toward the scapula, and the circumflex pair wraps the surgical neck of the humerus, completing a collateral circle around the shoulder that lesson 2.2’s rotator cuff leans on. When a question hands you a named branch and asks for its part, walk the ladder in your head rather than guessing: three steps, six names, no second pass needed.' },
    { kind: 'figure', caption: 'Figure 1 · The axillary artery’s 1-2-3 ladder behind pectoralis minor: 3 parts, 6 named branches, each branch in exactly one part.', svg: anat2DFig1({ aria: 'The axillary artery ladder: three parts behind pectoralis minor with six branches grouped one, two, three, ending at one plus two plus three equals six' }) },
    { kind: 'para', text: 'The third part is the surgical part, and the price is worth stating. It carries 3 of the 6 branches — more than both other parts combined — it is the longest segment exposed in an axillary approach, and its circumflex humerals hug the surgical neck, the fracture zone of the proximal humerus. A surgeon entering the axilla therefore counts the third part’s three branches first, then works back up the ladder; a student reversing the walk from first part to third is memorising in the safe direction, from one to three. The nickname also carries into practice: in axillary approaches the third part’s branches are sought first precisely because they are the ones a careless instrument is most likely to meet.' },
    { kind: 'heading', text: 'The Brachial Artery Down the Medial Arm: the Pressure-Point Arithmetic' },
    { kind: 'para', text: 'At teres major’s lower border the axillary register closes and the brachial opens. The artery descends the medial arm inside the anterior-compartment sleeve you met in 2.2 — the same fascial roof over the biceps, the same medial intermuscular septum behind it — and it runs the whole length of the arm before ending in the cubital fossa by bifurcating into the radial and ulnar arteries. Exactly 2 terminals. The median nerve of 2.2 rides with it, crossing from lateral to medial as the pipe descends, which is why the nerve’s address is quoted with the artery’s at every level of the arm. The sleeve also explains the surgery: open the medial arm and the pipe, the nerve and the basilic’s deep join all arrive in one field, so the register from 2.2 becomes the operator’s checklist as much as the student’s.' },
    { kind: 'figure', caption: 'Figure 2 · The brachial artery’s course: from the lower border of teres major, medial to the humerus, to the cubital bifurcation into radial and ulnar terminals.', svg: anat2DFig2({ aria: 'The brachial artery descending the medial arm beside the humerus shaft with a marked pressure point and a bifurcation in the cubital fossa into radial and ulnar arteries' }) },
    { kind: 'para', text: 'The pressure point is arithmetic, not lore. On the medial arm the artery hugs the humerus shaft; the bone is rigid and will not yield; a thumb pressed into the medial groove therefore flattens the pipe against the wall behind it. The artery that hugs the bone is the one you can squeeze against it — the same logic prices every arterial hug-point in the body. And the same medial course explains the exam-room consequence before we draw it: the pipe that ends in the cubital fossa is the one a blood-pressure cuff and stethoscope interrogate, medial to the biceps tendon. Compression is a temporary manoeuvre — the collateral circles the ladder built buy the limb its minutes — but in the first-aid bay it is the difference between a story and a capability.' },
    { kind: 'callout', tone: 'warn', title: 'Count the part before you count the branch', text: 'The commonest ladder error is handing the thoracoacromial to the first part, or the subscapular to the second. Fix the borders first: pectoralis minor’s upper border ends the first part, its lower border ends the second. Once the parts are placed the ladder locks — 1 + 2 + 3 = 6 — and each named branch sits in exactly one part, with no branch left over and no part left empty. The discipline costs one breath and saves the mark: borders, then parts, then branches, in that order. One breath, one order, one mark saved.' },
    { kind: 'terms', items: [
      { term: 'axillary artery', def: 'The artery of the axilla, from the lateral border of the first rib to the lower border of teres major; pectoralis minor divides it into 3 parts carrying 6 branches in the 1-2-3 ladder.' },
      { term: 'brachial artery', def: 'The arm’s main pipe, from teres major’s lower border to the cubital fossa, ending by bifurcation into the radial and ulnar arteries; compressible against the humerus shaft — the limb’s pressure point.' },
      { term: 'teres major', def: 'The muscle whose lower border hands the pipe from axillary to brachial — one of the fixed borders of the vascular register.' },
      { term: 'cubital fossa', def: 'The elbow’s triangle where the brachial artery bifurcates, where the BP cuff’s listening point sits medial to the biceps tendon, and where the median cubital vein crosses.' },
      { term: 'venae comitantes', def: 'The deep veins that ride each named artery as a pair, named for the artery they accompany; the deep half of the limb’s venous return.' },
    ] },
    { kind: 'table', caption: 'The axillary ladder at a glance', head: ['Part', 'Position vs pectoralis minor', 'Branches', 'Count'], rows: [
      ['First', 'above the upper border', 'supreme thoracic', '1'],
      ['Second', 'behind the muscle', 'thoracoacromial · lateral thoracic', '2'],
      ['Third', 'below the lower border', 'subscapular · anterior circumflex humeral · posterior circumflex humeral', '3'],
      ['Total', 'one ladder, two borders', 'six named branches', '1 + 2 + 3 = 6'],
    ] },
    { kind: 'heading', text: 'The Two Vein Majors and the Tethered Crossing' },
    { kind: 'para', text: 'Turn the register over and the veins run their own two-family census. The superficial family has exactly 2 majors, one per border of the forearm and arm: the cephalic climbs the lateral side, crosses the anatomical snuff-box territory and finally climbs the deltopectoral groove — the cleft between deltoid and pectoralis major — to pierce the clavipectoral fascia and reach the axillary vein. The basilic climbs the medial side, then dives through the deep fascia about mid-arm to join the brachial veins and help form the axillary vein from below. Lateral major to the groove, medial major to the deep join: the borders price the veins as surely as they priced the arteries. The two majors are also the limb’s teaching pair: learn their borders and every venous question collapses into laterality — which side, which groove, which join.' },
    { kind: 'figure', caption: 'Figure 3 · The superficial venous map: the dorsal arch feeds both majors, the cephalic climbs laterally, the basilic medially, and the median cubital tethers them across the cubital fossa.', svg: anat2DFig3({ aria: 'The superficial venous map with a dorsal arch feeding two majors, a cephalic vein climbing laterally to the axillary vein, a basilic vein medially, and a median cubital crossing the cubital fossa' }) },
    { kind: 'para', text: 'Between the majors, at the elbow, runs the register’s most examined vessel: the median cubital vein, linking cephalic to basilic across the cubital fossa. It is not the widest vessel the limb owns, and it is not the deepest — it is chosen because it is held down. Fascia between the two majors tethers the crossing, so the vein does not roll away from a needle the way free superficial veins do. The venipuncture register is therefore a fascial fact before it is a skill fact: phlebotomists aim at the crossing because the crossing is anchored. The choice also explains the misses: a vein approached where it runs free rolls, collapses or scatters, while the tethered crossing holds its ground — fixation, not width, is the register’s criterion.' },
    { kind: 'para', text: 'The deep family completes the map. The venae comitantes ride the arteries as pairs — 2 companions per named artery, named for the artery they accompany — so the brachial artery carries its own paired veins up the medial arm, and the forearm’s radial and ulnar pipes carry theirs. Where the basilic dives to meet the brachial pair, the superficial and deep families merge and the axillary vein is born. Name the pattern and resist inventing totals: the pattern is two companions per artery, repeated along the whole arterial tree. The pattern also keeps the deep return honest under load: every arterial pulse you learn in this lesson carries its paired drain, so the two families are learned in one pass rather than two. Learn the pattern once and every deep vein of the limb is named for free: brachial veins, radial veins, ulnar veins — companions all, riding their arteries in pairs.' },
    { kind: 'para', text: 'Keep the planes separate as the map deepens. The superficial majors ride in the fat above the deep fascia, the venae comitantes ride below it beside their arteries, and the two families trade only at fixed exchanges: the basilic’s dive at mid-arm, the cephalic’s pierce at the clavipectoral fascia, and the median cubital’s tether at the fossa. Three exchanges, and each is an exam fact precisely because each is a fascial fact — the fascia decides where blood may change families, and therefore where the registers of access and compression may be practised.' },
    { kind: 'terms', items: [
      { term: 'cephalic vein', def: 'The lateral superficial major: climbs the lateral border territory up the deltopectoral groove, pierces the clavipectoral fascia, and joins the axillary vein.' },
      { term: 'basilic vein', def: 'The medial superficial major: climbs the medial side, dives through the deep fascia about mid-arm, and joins the brachial venae comitantes to form the axillary vein.' },
      { term: 'median cubital vein', def: 'The tethered crossing linking the two majors across the cubital fossa — the venipuncture register, fixed by fascia so it cannot roll from a needle.' },
      { term: 'dorsal venous arch', def: 'The hand’s venous collector on the dorsum, draining into both majors: cephalic laterally, basilic medially.' },
      { term: 'deltopectoral groove', def: 'The cleft between deltoid and pectoralis major that the cephalic vein climbs to reach the axillary vein.' },
      { term: 'bicipital aponeurosis', def: 'The aponeurosis passing from the biceps tendon medially across the fossa, roofing the brachial artery beneath the venipuncture plane.' },
    ] },
    { kind: 'heading', text: 'The Exam Room, Drawn as Anatomy: the Cuff and the Crossing' },
    { kind: 'para', text: 'Every blood-pressure reading in every clinic is the pressure point rehearsed with instruments. The cuff wraps the arm and squeezes everything beneath it, artery included; the stethoscope is placed over the brachial artery medial to the biceps tendon in the cubital fossa, because that is where the pipe runs closest to the surface before it splits. Inflate until the pulse sound dies, deflate slowly, and the artery’s reappearance is heard as the reading. The stethoscope hears the artery, not the vein: the reading is arterial by design, which is why the cuff’s squeeze targets the deep pipe. Nothing in the manoeuvre is new anatomy: the cuff is a circumferential thumb, and the listening point is the same cubital-fossa territory the venipuncture register uses one plane more superficial. That is why a misread cuff is usually a placement miss: the cuff belongs on the arm, the ear belongs medial to the tendon, and the anatomy forgives neither being guessed.' },
    { kind: 'figure', caption: 'Figure 4 · The BP register drawn as anatomy: a cuff on the arm, and the listening point over the brachial artery medial to the biceps tendon in the cubital fossa.', svg: anat2DFig4({ aria: 'A blood pressure scene drawn as anatomy with a cuff around the arm and a listening point over the brachial artery medial to the biceps tendon in the cubital fossa' }) },
    { kind: 'example', title: 'Reading a cuff the anatomist’s way', steps: [
      'Setup: a cuff is wrapped around the arm and a stethoscope is held in the cubital fossa — name the two anatomy anchors before touching any dial.',
      'Now: the cuff inflates and squeezes the brachial artery flat, silencing the flow sound, exactly as a thumb would at the pressure point but from every side at once.',
      'So: the cuff deflates slowly; when systolic pressure momentarily pushes blood past the squeezed pipe, the artery’s reappearance is heard at the listening point.',
      'Check: the listening point sits over the brachial artery medial to the biceps tendon in the cubital fossa — the same fossa that holds the bifurcation one plane deeper.',
      'Hence: a blood-pressure reading is the brachial pressure point staged with instruments, and the anatomy explains both the cuff’s place and the stethoscope’s.',
      'Check the plane: the artery sits deep beneath the bicipital aponeurosis while the median cubital sits above it, so the cuff’s squeeze and the needle’s aim never meet.',
    ], answer: 'The cuff squeezes the brachial artery and the stethoscope listens medial to the biceps tendon in the cubital fossa — every reading is the pressure point rehearsed.' },
    { kind: 'para', text: 'The two exam-room registers share the fossa and never the plane: the artery lies deep beneath the bicipital aponeurosis, the median cubital vein lies superficial above it. That layering is why a needle at the crossing and a stethoscope at the tendon do not meet, and it is why the exam hall can ask about both with a single diagram. Lateral major, medial major, tethered crossing between them, artery beneath the aponeurosis — four facts that turn the fossa into the limb’s most concentrated examination territory. Draw the fossa once from memory — majors, crossing, aponeurosis, artery — and both exam-room registers can be rebuilt from it for the rest of a career.' },
    { kind: 'heading', text: 'The Arch and the Exit: the Venous Return Walked Once' },
    { kind: 'para', text: 'Begin the whole return at the hand. On the dorsum the veins collect into the dorsal venous arch, and the arch drains into BOTH majors — cephalic laterally, basilic medially. The hand’s venous blood therefore splits at the arch, climbs one or the other major, and reunites in the axillary vein. Walk it once aloud: arch to cephalic or basilic, majors to the axillary join, basilic via the deep merge with the venae comitantes, and the axillary vein becomes the subclavian vein at the lateral border of the first rib — the exact border where the subclavian artery had handed itself to the axillary. The arch is also the limb’s most forgiving venous territory: blood may climb either major, so the return survives the loss of either channel alone.' },
    { kind: 'para', text: 'That mirror is the register’s last economy: at rib 1 the arterial pipe was renamed subclavian-into-axillary and the venous pipe is renamed axillary-into-subclavian, the same border running the handover in both directions. Every border the arteries used — rib 1, teres major, the cubital bifurcation — has a venous counterpart at the same address or its neighbourhood, so one border-list prices both families. The limb’s whole return has now been walked once, and nothing in it required a new map: only the old map read in venous ink. The walk also explains the clinical asymmetries: the superficial majors are long and reachable, so they host access; the deep companions are short and paired, so they carry the return under load; and the handover at rib 1 is the customs post every drop of returning blood must clear.' },
    { kind: 'callout', tone: 'definition', title: 'The rule the chapter prices', text: 'Arteries hug bones — compressible at their hug-points, as the brachial artery is squeezed against the humerus shaft. Veins cross joints and fossae — accessible at their crossings, as the median cubital is tethered across the cubital fossa. Hug versus cross: one line that predicts where a pipe can be squeezed and where it can be entered. It is the register’s one-sentence form, and it prices the pressure point, the venipuncture site and the cuff in a single breath. Hold it as the lesson’s one-line takeaway and the rest of the register falls into place.' },
    { kind: 'heading', text: 'The Exam Register and the Chapter’s Ledger' },
    { kind: 'para', text: 'Put both families on one rail and the ledger closes. Above: subclavian to axillary at rib 1, axillary behind pectoralis minor with its 6-branch 1-2-3 ladder, axillary to brachial at teres major, brachial to radial plus ulnar in the cubital fossa. Below: dorsal arch to cephalic and basilic, the median cubital tethered across the fossa, the basilic merging with the deep pair to form the axillary vein, and the axillary handing to the subclavian at rib 1. The upper limb has now been walked twice — nerves in 2.1 to 2.3, pipes in 2.4 — along the same sleeves, at the same borders, in the same professional census-voice. Read the rail once more and the priced rule hums beneath it: every artery on the top line has a bone behind some stretch of it, and every vein on the bottom line has a fossa or joint under some crossing of it.' },
    { kind: 'figure', caption: 'Figure 5 · The limb’s two pipe families on one rail: the arterial handovers above, the venous return below, sharing the same border addresses.', svg: anat2DFig5({ aria: 'One rail showing the arterial handovers from subclavian through axillary and brachial to radial and ulnar above, and the venous return from the dorsal arch through the majors to the subclavian below' }) },
    { kind: 'table', caption: 'The shared borders, both families priced at once', head: ['Border', 'Arterial event', 'Venous event'], rows: [
      ['lateral border of the first rib', 'subclavian becomes axillary', 'axillary vein becomes subclavian'],
      ['lower border of teres major', 'axillary becomes brachial', 'the basilic’s deep join lies just below'],
      ['cubital fossa', 'brachial bifurcates into radial + ulnar', 'the median cubital crosses, fascia-tethered'],
      ['dorsum of the hand', 'no renaming border', 'the dorsal arch feeds both majors'],
    ] },
    { kind: 'callout', tone: 'exam', title: 'What the exam hall asks of the register', text: 'The NEET PG and FMGE registers return to the same four draws: the 1-2-3 branch census with each branch in its part, the axillary-to-brachial border at teres major, the brachial pressure point against the humerus, and the median cubital venipuncture site with its fascial tether. USMLE Step 1 tends to stage the same anatomy in vignettes of cuff reading and venous access. These are honest register questions — no paper is being quoted here — and the engine of this lesson re-counts every census before the part ships. Answering by ladder — part first, branch second — converts each of these from recall to a two-step check that cannot slip.' },
    { kind: 'para', text: 'And so the chapter closes its limb. The sleeves of 2.2 carried nerves, and now they have carried pipes; the borders that priced the plexus have priced the arteries and veins; the pressure points and the crossings have earned their exam-room consequences. But the pipes do not end at the limb. At the first rib the register hands upward into the root of the neck, and inward toward the chest that owns the heart, the great veins and the two circuits — which is where the next chapter waits, and the thorax opens its own register with the heart first in line. The chapter’s promise is kept: the limb priced honestly, every census counted aloud, every consequence carried to the exam room or the bedside.' },
    { kind: 'exercises', title: 'Drills — the vascular register priced', sets: [
      { level: 'L1', questions: [
        {
          q: 'State the axillary artery’s part count and its total branch census, and name the muscle whose borders divide the parts.',
          solution: [
            'Setup: the axillary artery runs from the lateral border of the first rib to the lower border of teres major, passing behind pectoralis minor, and that muscle owns two borders.',
            'Now: two borders divide a continuous pipe into 3 parts — the first above the upper border, the second behind the muscle, the third below the lower border.',
            'So: each part carries its share of the branches on a ladder: 1, then 2, then 3.',
            'Check: 1 + 2 + 3 = 6 named branches, each sitting in exactly one part, no part left empty.',
            'Hence: the axillary artery has 3 parts divided by pectoralis minor and 6 branches in the 1-2-3 ladder.',
            'Pectoralis minor is the divider — its two borders, three parts, six branches.',
          ],
          answer: '3 parts behind pectoralis minor, carrying 6 branches in the 1-2-3 ladder (1 + 2 + 3 = 6).',
        },
        {
          q: 'Name the two superficial vein majors of the upper limb and give the border each one owns.',
          solution: [
            'Setup: the superficial venous family holds exactly 2 majors, one per border of the limb — count them before naming them.',
            'Now: the lateral border is the cephalic’s, which climbs to the deltopectoral groove and pierces the clavipectoral fascia to reach the axillary vein.',
            'So: the medial border is the basilic’s, which dives through the deep fascia to join the brachial deep veins and help form the axillary vein.',
            'Check: both majors end at the axillary vein — one from the groove above, one from the deep join below — so the census closes at 2.',
            'Hence: cephalic lateral, basilic medial.',
            'Two majors, one per border, and both closing at the axillary vein — the census that starts the venous half of the lesson.',
          ],
          answer: 'The cephalic vein climbs the lateral side to the deltopectoral groove and the axillary vein; the basilic climbs the medial side and dives to the deep join.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Recompute the axillary branch census part by part, naming every branch in order from the first part to the third.',
          solution: [
            'Setup: place the parts first, because the branch ladder follows the parts, not a free list.',
            'Now: the first part gives 1 branch, the supreme thoracic; the second gives 2, the thoracoacromial and the lateral thoracic; the third gives 3, the subscapular with the anterior circumflex humeral and the posterior circumflex humeral.',
            'So: the census arithmetic is 1 + 2 + 3.',
            'Check: 1 + 2 + 3 = 6, and all 6 names are distinct, so no branch is counted twice and none is left over.',
            'Hence: 6 branches — supreme thoracic; thoracoacromial + lateral thoracic; subscapular + anterior circumflex humeral + posterior circumflex humeral.',
            'Every name announces its territory, which is how the list is proofread in an exam hall.',
          ],
          answer: '1 + 2 + 3 = 6: supreme thoracic; thoracoacromial and lateral thoracic; subscapular, anterior circumflex humeral and posterior circumflex humeral.',
          figures: [{ caption: 'The 1-2-3 arithmetic: each part’s share of the six branches, summed to the census.', svg: anat2DSF1({ aria: 'The branch count arithmetic with three part boxes carrying one, two and three branches, summing to six' }) }],
        },
        {
          q: 'Trace the brachial artery’s course and name the borders that open and close the pipe plus its two terminals.',
          solution: [
            'Setup: a pipe trace needs a start border, a course and an end split — name all three.',
            'Now: the pipe opens at the lower border of teres major, where the axillary artery’s register ends, and runs the medial arm inside the anterior-compartment sleeve.',
            'So: it ends in the cubital fossa by bifurcating into the radial and ulnar arteries.',
            'Check: the two terminals are distinct and final — no third trunk continues the pipe into the forearm.',
            'Hence: teres major’s lower border → medial arm → cubital fossa → radial + ulnar, exactly 2 terminals.',
            'The same walk read backwards is the venous return’s spine, which the ledger section prices.',
          ],
          answer: 'The brachial artery runs from the lower border of teres major down the medial arm and bifurcates in the cubital fossa into the radial and ulnar arteries.',
        },
        {
          q: 'A revision diagram attaches the lateral thoracic artery to the first part of the axillary artery. Correct the error and restate the ladder’s arithmetic.',
          solution: [
            'Setup: a misplaced branch is almost always a misplaced part boundary, so fix the borders first.',
            'Now: pectoralis minor’s upper border ends the first part and its lower border ends the second; the lateral thoracic follows the muscle’s lower border, which is second-part territory.',
            'So: the first part’s branch is the supreme thoracic alone, and the lateral thoracic belongs to the second part beside the thoracoacromial.',
            'Check: re-count the ladder — 1 + 2 + 3 = 6 — and every branch now sits in exactly one part.',
            'Hence: the lateral thoracic is a second-part branch; the ladder stays 1 + 2 + 3 = 6.',
          ],
          answer: 'The lateral thoracic belongs to the second part; the first part carries the supreme thoracic alone, and the ladder remains 1 + 2 + 3 = 6.',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Deduce why the brachial artery can be compressed on the medial arm, deriving the pressure point from the hug rule.',
          solution: [
            'Setup: the hug rule says an artery that hugs a bone is compressible at the hug-point — test the brachial against it.',
            'Now: on the medial arm the brachial artery hugs the humerus shaft, running inside the anterior-compartment sleeve with the bone directly behind it.',
            'So: the bone is rigid and will not yield; a thumb pressed into the medial groove flattens the pipe against that wall.',
            'Check: where an artery runs free in fat the squeeze displaces it instead — the compression works only because the bone backs the pipe.',
            'Hence: the brachial pressure point is the artery squeezed against the humerus shaft on the medial arm.',
            'The rule scales: the axillary is backed by rib 1, and forearm pipes are backed at the wrist — hug-points all the way down.',
          ],
          answer: 'The artery hugs the rigid humerus shaft, so a thumb flattens it against the bone — that hug-point is the limb’s pressure point.',
          figures: [{ caption: 'The pressure-point deduction: hug, rigid wall, compressible pipe.', svg: anat2DSF2({ aria: 'The pressure point deduction with an artery hugging a rigid bone and a thumb flattening the pipe against it' }) }],
        },
        {
          q: 'Explain why the third part of the axillary artery is called the surgical part, using the branch census in the answer.',
          solution: [
            'Setup: a part earns its nickname from what it carries and what surgery meets there — count both.',
            'Now: the third part carries 3 of the 6 branches — the subscapular and both circumflex humerals — more than the first and second parts combined.',
            'So: it is also the longest segment exposed in an axillary approach, and the circumflex pair hugs the surgical neck of the humerus, the fracture zone of the proximal humerus.',
            'Check: the first part carries 1 branch and the second 2, so the third’s 3 is the ladder’s heavy end — the census itself prices the nickname.',
            'Hence: the third part is the surgical part: 3 branches, the longest exposed reach, and the circumflex hug around the surgical neck.',
          ],
          answer: 'The third part carries 3 of the 6 branches, is the longest exposed segment, and its circumflex pair hugs the surgical neck — hence the surgical part.',
        },
        {
          q: 'Explain why the median cubital vein does not roll away from a needle while most free superficial veins do.',
          solution: [
            'Setup: rolling is a fixation question — ask what holds each vein down before asking where the needle goes.',
            'Now: the median cubital links the cephalic to the basilic across the cubital fossa, and fascia between the two majors tethers the crossing.',
            'So: the crossing is anchored at both ends and along its course, so it cannot slide aside under a needle.',
            'Check: free superficial veins in fat have no such tether, which is exactly why other sites need anchoring tricks the fossa does not.',
            'Hence: the median cubital is chosen because fascial tether fixes it — the venipuncture register is a fascial fact.',
            'Width and depth never enter the argument; fixation is the whole case.',
          ],
          answer: 'Fascia between the cephalic and basilic majors tethers the median cubital across the cubital fossa, so it cannot roll from the needle.',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Map the venipuncture site completely: name the vessel, its two parents, and the reason it is the chosen target.',
          solution: [
            'Setup: a site map needs the vessel, its connections and its fixation — three facts, one diagram.',
            'Now: the vessel is the median cubital vein; its parents are the two superficial majors, cephalic lateral and basilic medial, which it links across the cubital fossa.',
            'So: the reason it is chosen is the fascial tether between the majors, which stops the rolling a free vein would do.',
            'Check: the same fossa carries the brachial artery one plane deeper, beneath the bicipital aponeurosis, so vein and artery never share the needle’s plane.',
            'Hence: venipuncture targets the fascia-tethered median cubital between the cephalic and basilic majors in the cubital fossa.',
          ],
          answer: 'The median cubital vein, linking the cephalic and basilic majors across the cubital fossa, is chosen because the fascial tether prevents rolling.',
          figures: [{ caption: 'The venipuncture site map: the tethered median cubital between the two majors.', svg: anat2DSF3({ aria: 'The venipuncture site map with the cephalic and basilic majors linked by a tethered median cubital vein across the cubital fossa' }) }],
        },
        {
          q: 'State the deep venous pattern of the upper limb and describe how the axillary vein is formed.',
          solution: [
            'Setup: the deep family is a pattern question, not a count-fabrication — name the pattern.',
            'Now: the venae comitantes ride the arteries as pairs, 2 companions per named artery, named for the artery they accompany.',
            'So: the brachial artery carries its own paired veins, and the basilic dives through the deep fascia about mid-arm to join them.',
            'Check: the merge of a superficial major with the deep pair is the axillary vein’s birth — the cephalic joins the same vein higher, at the groove.',
            'Hence: 2 venae comitantes per artery, and the axillary vein forms when the basilic joins the brachial pair.',
            'The cephalic needs no such dive — it keeps the superficial plane to the groove and joins the axillary vein from above.',
          ],
          answer: 'Venae comitantes ride the arteries 2 per artery; the axillary vein forms where the basilic dives to join the brachial pair.',
        },
        {
          q: 'Name the hand’s venous collector and state its two destinations, with the border each destination owns.',
          solution: [
            'Setup: begin the limb’s return at the hand, where the veins collect into one arch.',
            'Now: the dorsal venous arch drains into BOTH majors — cephalic laterally, basilic medially.',
            'So: the lateral destination is the cephalic, bound for the deltopectoral groove; the medial destination is the basilic, bound for the deep join.',
            'Check: the arch’s two streams reunite later in the axillary vein, so the split is temporary and the census closes.',
            'Hence: the dorsal venous arch feeds both majors — cephalic lateral, basilic medial.',
            'The arch’s split is temporary: the two streams reunite in the axillary vein, so the census closes at the same vessel it opened on.',
          ],
          answer: 'The dorsal venous arch drains into both majors: the cephalic laterally and the basilic medially.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Walk the limb’s arterial pipe from the root of the neck to the cubital fossa, giving each renaming border and the terminal split.',
          solution: [
            'Setup: one tube, three names — the walk is a border-list, not a new map.',
            'Now: subclavian to axillary at the lateral border of the first rib; the axillary runs the 6-branch 1-2-3 ladder behind pectoralis minor.',
            'So: axillary to brachial at the lower border of teres major; the brachial runs the medial arm as the pressure-point pipe.',
            'Check: in the cubital fossa the pipe bifurcates into the radial and ulnar arteries — exactly 2 terminals, no third trunk.',
            'Hence: subclavian → axillary at rib 1 → brachial at teres major → radial + ulnar in the cubital fossa.',
          ],
          answer: 'Subclavian becomes axillary at rib 1, axillary becomes brachial at teres major’s lower border, and the brachial splits into radial plus ulnar in the cubital fossa.',
        },
        {
          q: 'Walk the limb’s venous return from the dorsal arch to the root of the neck, naming both handover borders in order.',
          solution: [
            'Setup: the return is the arterial walk read backwards in venous ink — start at the hand.',
            'Now: the dorsal venous arch drains into both majors, cephalic laterally and basilic medially.',
            'So: the basilic dives to join the brachial venae comitantes and the axillary vein forms; the cephalic reaches the same vein at the deltopectoral groove.',
            'Check: the axillary vein becomes the subclavian vein at the lateral border of the first rib — the mirror of the arterial handover at the same border.',
            'Hence: arch → cephalic and basilic → axillary vein → subclavian vein at rib 1.',
            'Two handover borders — the fossa’s crossings below, rib 1’s customs post above — and the return is complete.',
          ],
          answer: 'Arch to both majors, majors to the axillary vein, and the axillary vein becomes the subclavian vein at the lateral border of the first rib.',
          figures: [{ caption: 'The venous handover: the axillary vein becomes the subclavian vein at rib 1.', svg: anat2DSF4({ aria: 'The venous handover with the axillary vein becoming the subclavian vein at a marked first rib border' }) }],
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'A deep laceration in the axilla injures the posterior circumflex humeral artery. Place the vessel in the ladder, name the part, and predict the region put at risk.',
          solution: [
            'Setup: a named branch is located by the ladder, then its territory is read from what it hugs or feeds.',
            'Now: the posterior circumflex humeral is one of the third part’s 3 branches, alongside the subscapular and the anterior circumflex humeral.',
            'So: the pair of circumflex humerals wraps the surgical neck of the humerus, the fracture zone of the proximal humerus.',
            'Check: losing one of the pair embarrasses the collateral circle around the shoulder — the same circle the rotator cuff’s territory leans on from lesson 2.2.',
            'Hence: third-part branch, paired around the surgical neck, with the shoulder region’s supply put at risk.',
          ],
          answer: 'It is a third-part branch; the circumflex pair hugs the surgical neck, so the shoulder region’s collateral circle is put at risk.',
        },
        {
          q: 'Apply the priced rule — arteries hug bones, veins cross fossae — to predict where the limb’s pipes can be squeezed and where they can be entered.',
          solution: [
            'Setup: the rule pairs compressibility with hug-points and accessibility with crossings; test each family against it.',
            'Now: the brachial artery hugs the humerus shaft on the medial arm, so its hug-point is the squeeze site — the pressure point.',
            'So: the median cubital vein crosses the cubital fossa, tethered by fascia between the majors, so its crossing is the entry site — the venipuncture register.',
            'Check: the two sites share one fossa but not one plane — the artery lies deep beneath the bicipital aponeurosis, the vein superficial above it.',
            'Hence: squeeze where the artery hugs the bone; enter where the vein crosses the fossa — one rule, both families priced.',
            'The rule is the lesson’s shortest summary, and the last line to recall before any vascular question is answered.',
          ],
          answer: 'Squeeze arteries at their hug-points (brachial against the humerus) and enter veins at their tethered crossings (median cubital in the fossa).',
        },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself — 5 items', items: [
      {
        q: 'The second part of the axillary artery gives which branches?',
        options: [
          'the supreme thoracic alone',
          'the subscapular with both circumflex humerals',
          'the thoracoacromial, lateral thoracic and subscapular',
          'the supreme thoracic and the thoracoacromial',
          'the thoracoacromial and the lateral thoracic',
        ],
        answer: 4,
        explain: 'The ladder is 1 + 2 + 3 behind pectoralis minor. The second part, behind the muscle, gives exactly 2 branches — thoracoacromial and lateral thoracic. The supreme thoracic alone (first option) is the first part’s single branch; the subscapular with both circumflex humerals (second option) is the third part’s 3; the trio with the subscapular added (third option) mixes parts across the wrong border; and pairing the supreme thoracic with the thoracoacromial (fourth option) straddles the upper border, which no part does. Lock the borders first and every wrong pairing dissolves on sight.',
      },
      {
        q: 'At which border does the axillary artery become the brachial artery?',
        options: [
          'the lateral border of the first rib',
          'the lower border of the teres major',
          'the lower border of pectoralis minor',
          'the lateral border of the humerus',
          'the distal edge of the cubital fossa',
        ],
        answer: 1,
        explain: 'The pipe renames at teres major’s lower border — that is the axillary-to-brachial handover. The lateral border of the first rib (first option) is where the subclavian becomes the axillary; pectoralis minor’s lower border (third option) ends the axillary’s second part, not the artery itself; the lateral border of the humerus (fourth option) is not a renaming border of the register; and the cubital fossa’s edge (fifth option) is where the brachial ends by bifurcation, not where it began. Two borders do all the arterial renaming between rib 1 and the fossa, and this item asks for the second of them.',
      },
      {
        q: 'The brachial pressure point works because the artery can be compressed against which structure?',
        options: [
          'the humerus shaft on the medial arm',
          'the free fat of the anterior arm',
          'the ulnar nerve in its groove',
          'the cubital tunnel at the elbow',
          'the biceps tendon in the fossa',
        ],
        answer: 0,
        explain: 'The artery hugs the humerus shaft, and the rigid bone lets a thumb flatten the pipe — the hug-point is the pressure point. Fat (second option) yields and lets the artery roll away instead of compressing; the ulnar nerve (third option) is a nerve of 2.2, not a backing wall; the cubital tunnel (fourth option) is an ulnar address, not a brachial one; and the biceps tendon (fifth option) is the cuff-listening landmark medial to which the artery runs, not the bone it is squeezed against. The tendon is a landmark for the listening point; the shaft is the wall for the squeeze — keep the two facts in their lanes.',
      },
      {
        q: 'Why is the median cubital vein the chosen venipuncture site?',
        options: [
          'it is the widest vein in the limb',
          'it runs alongside the median nerve',
          'it drains directly into the subclavian vein',
          'fascia between the two majors tethers it, so it does not roll',
          'it is the deepest vein of the fossa',
        ],
        answer: 3,
        explain: 'The crossing is chosen because fascia between the cephalic and basilic majors holds the median cubital down — a tethered vein cannot slide from a needle. Width (first option) is not the reason and is not a pinned claim; the median nerve (second option) rides the brachial artery deep to the aponeurosis, not the superficial vein; direct subclavian drainage (third option) is false — it links the two majors across the fossa; and depth (fifth option) is backwards, since it is superficial, which is precisely what makes it reachable. Tether, parents and plane are the three facts the venipuncture register prices.',
      },
      {
        q: 'The axillary vein becomes the subclavian vein at which border?',
        options: [
          'the lower border of the teres major',
          'the lateral border of the first rib',
          'the deltopectoral groove',
          'the cubital fossa',
          'the dorsal venous arch',
        ],
        answer: 1,
        explain: 'At the lateral border of the first rib the axillary vein hands over to the subclavian vein — the mirror of the arterial handover at the same border. Teres major’s lower border (first option) is where the axillary artery begins, an arterial address; the deltopectoral groove (third option) is where the cephalic vein reaches the axillary vein, not where the axillary vein ends; the cubital fossa (fourth option) is where the brachial artery bifurcates and the basilic’s join lies far above; and the dorsal arch (fifth option) is the hand’s collector, the return’s starting point. One border, two handovers, directions reversed — the register’s neatest mirror.',
      },
    ] },
  ],
}
