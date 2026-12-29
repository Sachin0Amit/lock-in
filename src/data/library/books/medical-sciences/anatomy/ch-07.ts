import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Anatomy — chapter 7 "The Embryology for the Clinic"
 * (whole-chapter 4-of-4: EXAM-GAP LANE RUN 58, 2026-12-29 — the ALL-SUBJECTS
 * rotation slot 3's medical-sciences visit, the consecutive-fires law held
 * (RUN 57 authored biology); the STATE-time collision checks were NEGATIVE —
 * no dedicated medical sibling exists and every sibling pointer read clean.
 * Seat A staged whole by the swarm (the wave landed it twice); seats B/C/D
 * ORCHESTRATOR-WRITTEN on the banked specs after the empty-death ladder
 * (the run-42/56/57 precedent). A mid-fire sandbox recycle reverted the
 * tree once; the ground was re-derived from the orchestrator's context and
 * re-committed. Helpers a71..a74 with disjoint prefixes.)
 *
 * THE PIN REGISTER: docs/research/anatomy-ch07-wip/pin_check_anat7.py
 * (103/103 GREEN, run BEFORE any prose and re-verified post-staging).
 * Pinned census this chapter: the gamete registers (diploid 46 = 23 pairs,
 * gametes haploid 23; sperm ~200-300 million per ejaculate; oocytes ~2M at
 * birth -> ~400,000 at puberty = 20% -> ~400 ovulated = 0.1% of the
 * pubertal pool); the week-one ladder (ampulla; morula ~day 3 at 12-16
 * cells; blastocyst ~day 5; implantation begins ~day 6-7, completed
 * ~day 11-12, a ~5-day window); the week of twos (2 trophoblast + 2
 * embryonic layers + 2 cavities = 6); the streak ~day 15 and the three
 * germ layers; the neurulation windows (neural plate ~day 18; fusion
 * begins ~day 22; rostral neuropore ~day 25; caudal ~day 27-28, a ~2.5-day
 * spread); somites ~day 20 at ~3/day, ~42-44 pairs (4+8+12+5+5+8 = 42,
 * +2 = 44); NTDs ~1 per 1000 (population-dependent); the folate honesty
 * (MRC 1991: 4 mg/day -> 72% recurrence; the public register 400 ug/day ->
 * ~70% first occurrence; 72 > 70 priced straight); the heart registers
 * (cords day 18-19; fusion ~day 22; first beats day 22-23; five segments;
 * looping days 23-28; cushions ~week 5; muscular septum week 4; membranous
 * complete end of week 7; CHD ~1% = 10/1000; VSD ~25-30% of CHD with the
 * membranous subtype leading; the spiral septum weeks 5-7 with neural
 * crest; TGA the non-spiral failure; TOF the unequal division — four
 * features, the most common cyanotic defect; the ductus from the left 6th
 * arch — functional closure 10-15 h, anatomical weeks 1-3 = 168-504 h, the
 * ligamentum arteriosum; the three fetal shunts); the arch-and-pouch
 * census (6 arches numbered, the 5th absent -> 5 contribute; 5 pouches
 * numbered, the 5th vestigial -> 4 work; the nerve pairs 1->V, 2->VII,
 * 3->IX, 4->X superior laryngeal, 6->X recurrent; Meckel's four drops;
 * Reichert's four drops; arch 3 the hyoid's lower part; arch 4 the thyroid
 * cartilage, arch 6 the cricoid + arytenoids; pouches 1-4 with the descent
 * irony — inferior parathyroids from pouch 3 by the thymus's drag;
 * DiGeorge = 3rd + 4th pouch failure, 22q11.2, the triad; first-arch
 * syndrome; groove 1 the survivor, membrane 1 the eardrum); the twin
 * registers (dizygotic ~2/3, monozygotic ~1/3; the four-rung split ladder
 * days 1-3 / 3-8 / 8-13 / 13+ -> DC-DA ~25-30% / MC-DA ~65-70% the most
 * common / MC-MA ~1-2% / conjoined ~1 per 50,000-100,000; the all-twins
 * share 0.30 x 0.70 = 0.21); the critical-period register (weeks 3-8 =
 * days 15-56; week 3 = days 15-21; 8 x 7 = 56; all-or-none before; growth
 * + function after, the CNS the longest tail; thalidomide days 20-36
 * INSIDE the band, withdrawn 1961, ~10,000 affected; alcohol the leading
 * PREVENTABLE cause with no demonstrated safe floor; isotretinoin the
 * retinoid class; warfarin weeks 6-9; valproate NTD risk ~1-2%; rubella
 * the early-weeks triad; genotype + dose + timing).
 * Quiz keys — 7.1 [1,3,0,0,2]; 7.2 [0,4,2,0,1]; 7.3 [4,3,0,1,3];
 * 7.4 [2,3,4,1,4] — pairwise distinct across the WHOLE book (ch.1-6's
 * twenty-five included, 29 total) and FREE against the LIVE shipped bank
 * (the run-58 probe, census dumped 1175 lessons, 827 distinct keys).
 * Official ground: Moore's The Developing Human and Langman's registers
 * as named in SOURCE_LOG (cited as ground, reproduced nowhere); the MRC
 * Vitamin Study 1991 (Lancet) and the CDC folic-acid register; the
 * thalidomide-trust register. STUDY-NEVER-REPRODUCE: every roster, figure,
 * Illustration, quiz item and exercise below is OUR OWN.
 */
/* ================================================================
   ANATOMY 7.1 · The Neural-Tube and the Folate Honesty — seat A
   Vivid palette + svg helpers, all prefixed a71 / f71 (collision-safe).
   The embryo read as a clinic ledger: the gamete census halves, the
   week of twos counts to six, the tube zips shut — and folate pays
   the receipt. Every number pinned in pin_check_anat7.py section (A).
   ================================================================ */

const a71 = {
  structure: '#16a34a',
  ink: '#166534',
  mid: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  conn: '#d97706',
  accent: '#ea580c',
  warn: '#dc2626',
  tintA: '#fef3c7',
  tintB: '#ffedd5',
  sep: '#fcd34d',
  grid: '#5eead4',
  white: '#ffffff',
  inkOnPaper: '#1c1917',
  paper: '#fffdf5',
} as const

const a71FONT = 'system-ui, sans-serif'

function f71Svg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${a71FONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${a71.paper}"/>` +
    inner +
    '</svg>'
  )
}

function f71Txt(
  x: number,
  y: number,
  s: string,
  o?: { size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; bold?: boolean } | number,
  posFill?: string,
  posAnchor?: 'start' | 'middle' | 'end',
  posBold?: boolean | string,
): string {
  const opts = typeof o === 'number'
    ? { size: o, fill: posFill, anchor: posAnchor, bold: posBold === true || posBold === '700' }
    : (o ?? {})
  const size = opts.size ?? 13
  const fill = opts.fill ?? a71.ink
  const anchor = opts.anchor ?? 'start'
  const weight = opts.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function f71Line(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function f71Dot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function f71Arrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
  const sw = w ?? 2
  const dx = x2 - x1
  const dy = y2 - y1
  const L = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / L
  const uy = dy / L
  const hx = x2 - ux * 8
  const hy = y2 - uy * 8
  const px = -uy * 3.6
  const py = ux * 3.6
  return (
    `<line x1="${x1}" y1="${y1}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>` +
    `<polygon points="${x2},${y2} ${(hx + px).toFixed(1)},${(hy + py).toFixed(1)} ${(hx - px).toFixed(1)},${(hy - py).toFixed(1)}" fill="${stroke}"/>`
  )
}

function f71Rrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function f71Label(x: number, y: number, s: string, color: string): string {
  const wBox = Math.max(28, s.length * 7.2 + 16)
  return (
    f71Rrect(x, y - 15, wBox, 22, 11, a71.tintB, color, 1.4) +
    f71Txt(x + wBox / 2, y, s, { size: 11.5, fill: a71.inkOnPaper, anchor: 'middle', bold: true })
  )
}

/* ---------------- body figures ---------------- */

function f71Fig1(o: { aria: string }): string {
  const W = 820
  const H = 540
  const p: string[] = []
  p.push(f71Txt(410, 26, 'the oocyte census ladder: the pool narrows from birth to puberty to the ovulated few', { size: 13.5, fill: a71.ink, anchor: 'middle', bold: true }))
  p.push(f71Rrect(60, 60, 320, 70, 10, a71.tintA, a71.structure, 1.8))
  p.push(f71Txt(220, 88, 'AT BIRTH · about 2,000,000 oocytes', { size: 12, fill: a71.ink, anchor: 'middle', bold: true }))
  p.push(f71Txt(220, 110, 'the whole pool a baby girl is born holding', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Arrow(220, 136, 220, 158, a71.teal, 2))
  p.push(f71Txt(236, 152, 'the 0.20 share survives', { size: 10, fill: a71.accent, bold: true }))
  p.push(f71Rrect(100, 164, 240, 70, 10, a71.paper, a71.teal, 1.8))
  p.push(f71Txt(220, 192, 'AT PUBERTY · about 400,000', { size: 12, fill: a71.teal, anchor: 'middle', bold: true }))
  p.push(f71Txt(220, 214, 'the pool the grown body keeps', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Arrow(220, 240, 220, 262, a71.conn, 2))
  p.push(f71Txt(245, 254, 'the 0.001 share ovulates', { size: 10, fill: a71.accent, bold: true }))
  p.push(f71Rrect(140, 268, 160, 70, 10, a71.tintB, a71.accent, 1.8))
  p.push(f71Txt(220, 296, 'OVULATED · about 400', { size: 12, fill: a71.accent, anchor: 'middle', bold: true }))
  p.push(f71Txt(220, 318, 'in a whole lifetime', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Arrow(220, 344, 220, 366, a71.accent, 2))
  p.push(f71Rrect(120, 372, 200, 44, 8, a71.paper, a71.conn, 1.6))
  p.push(f71Txt(220, 398, 'each meets the ampulla', { size: 10.5, fill: a71.ink, anchor: 'middle', bold: true }))
  p.push(f71Rrect(400, 60, 400, 160, 10, a71.paper, a71.structure, 1.8))
  p.push(f71Txt(420, 84, 'THE TWO SHARES, COMPUTED', { size: 12, fill: a71.structure, bold: true }))
  p.push(f71Txt(420, 110, 'puberty share = 400,000 / 2,000,000 = 0.20', { size: 10.5, fill: a71.ink }))
  p.push(f71Txt(420, 130, 'ovulated share = 400 / 400,000 = 0.001', { size: 10.5, fill: a71.ink }))
  p.push(f71Txt(420, 150, '0.001 of the pool = 0.1% — one in a thousand', { size: 10.5, fill: a71.accent, bold: true }))
  p.push(f71Txt(420, 178, 'the gamete census halves once: 46 / 2 = 23', { size: 10.5, fill: a71.tealInk }))
  p.push(f71Txt(420, 196, 'the ladder narrows twice more: 0.20, then 0.001', { size: 10.5, fill: a71.tealInk }))
  p.push(f71Rrect(400, 240, 400, 120, 10, a71.tintB, a71.accent, 1.8))
  p.push(f71Txt(420, 266, 'WHY THE CLINIC CARES', { size: 12, fill: a71.accent, bold: true }))
  p.push(f71Txt(420, 292, 'sperm: 200–300 million per ejaculate — a flood', { size: 10.5, fill: a71.ink }))
  p.push(f71Txt(420, 312, 'oocytes: about 400 in a lifetime — a rationed list', { size: 10.5, fill: a71.ink }))
  p.push(f71Txt(420, 340, 'the meeting happens in the ampulla of the uterine tube', { size: 10.5, fill: a71.ink, bold: true }))
  p.push(f71Rrect(400, 380, 400, 110, 10, a71.paper, a71.teal, 1.6))
  p.push(f71Txt(590, 404, 'the funnel is the census', { size: 11, fill: a71.teal, anchor: 'middle', bold: true }))
  p.push(f71Txt(420, 430, 'every later structure the other chapters walked', { size: 10, fill: a71.ink }))
  p.push(f71Txt(420, 448, 'was once one cell among two million — then', { size: 10, fill: a71.ink }))
  p.push(f71Txt(420, 466, 'one cell among 400 — the funnel chose', { size: 10, fill: a71.ink }))
  return f71Svg(W, H, o.aria, p.join(''))
}

function f71Fig2(o: { aria: string }): string {
  const W = 820
  const H = 560
  const p: string[] = []
  p.push(f71Txt(410, 26, 'the week of twos: 2 trophoblast layers, 2 disc layers, 2 cavities — the census of 6', { size: 13.5, fill: a71.ink, anchor: 'middle', bold: true }))
  p.push(f71Rrect(40, 70, 470, 50, 8, a71.tintA, a71.structure, 1.8))
  p.push(f71Txt(275, 99, 'syncytiotrophoblast — the digging front', { size: 11.5, fill: a71.ink, anchor: 'middle', bold: true }))
  p.push(f71Rrect(40, 122, 470, 44, 8, a71.paper, a71.teal, 1.8))
  p.push(f71Txt(275, 148, 'cytotrophoblast — the tidy layer beneath', { size: 11.5, fill: a71.teal, anchor: 'middle', bold: true }))
  p.push(`<ellipse cx="275" cy="205" rx="150" ry="28" fill="${a71.grid}" stroke="${a71.teal}" stroke-width="1.8"/>`)
  p.push(f71Txt(275, 209, 'amniotic cavity', { size: 11.5, fill: a71.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(f71Rrect(115, 245, 320, 42, 8, a71.tintB, a71.accent, 1.8))
  p.push(f71Txt(275, 270, 'epiblast · the upper plate', { size: 11.5, fill: a71.accent, anchor: 'middle', bold: true }))
  p.push(f71Rrect(115, 295, 320, 42, 8, a71.paper, a71.accent, 1.8))
  p.push(f71Txt(275, 320, 'hypoblast · the lower plate', { size: 11.5, fill: a71.accent, anchor: 'middle', bold: true }))
  p.push(`<ellipse cx="275" cy="380" rx="160" ry="30" fill="${a71.tintA}" stroke="${a71.conn}" stroke-width="1.8"/>`)
  p.push(f71Txt(275, 384, 'yolk sac · the packed lunch', { size: 11.5, fill: a71.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(f71Txt(275, 445, 'the disc is the embryo proper; the wall layers build the exchange', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Txt(275, 463, 'the cavities cushion it above and feed it below', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Rrect(530, 70, 260, 40, 8, a71.structure, a71.structure, 1.6))
  p.push(f71Txt(660, 95, 'THE WEEK OF TWOS', { size: 12.5, fill: a71.white, anchor: 'middle', bold: true }))
  p.push(f71Rrect(530, 124, 260, 64, 8, a71.paper, a71.structure, 1.6))
  p.push(f71Txt(660, 148, '2 trophoblast layers', { size: 11, fill: a71.ink, anchor: 'middle', bold: true }))
  p.push(f71Txt(660, 168, 'syncytiotrophoblast · cytotrophoblast', { size: 9.5, fill: a71.inkOnPaper, anchor: 'middle' }))
  p.push(f71Rrect(530, 196, 260, 64, 8, a71.tintB, a71.accent, 1.6))
  p.push(f71Txt(660, 220, '2 disc layers', { size: 11, fill: a71.ink, anchor: 'middle', bold: true }))
  p.push(f71Txt(660, 240, 'epiblast · hypoblast', { size: 9.5, fill: a71.inkOnPaper, anchor: 'middle' }))
  p.push(f71Rrect(530, 268, 260, 64, 8, a71.paper, a71.teal, 1.6))
  p.push(f71Txt(660, 292, '2 cavities', { size: 11, fill: a71.ink, anchor: 'middle', bold: true }))
  p.push(f71Txt(660, 312, 'amniotic cavity · yolk sac', { size: 9.5, fill: a71.inkOnPaper, anchor: 'middle' }))
  p.push(f71Rrect(530, 348, 260, 48, 8, a71.tintA, a71.conn, 1.8))
  p.push(f71Txt(660, 378, '2 + 2 + 2 = 6 structures', { size: 12, fill: a71.accent, anchor: 'middle', bold: true }))
  p.push(f71Rrect(530, 412, 260, 88, 8, a71.paper, a71.structure, 1.4))
  p.push(f71Txt(660, 438, 'the embryo proper is the disc', { size: 10.5, fill: a71.ink, anchor: 'middle' }))
  p.push(f71Txt(660, 458, 'the wall layers build the placenta’s front', { size: 9.5, fill: a71.inkOnPaper, anchor: 'middle' }))
  p.push(f71Txt(660, 478, 'the cavities cushion and feed it', { size: 9.5, fill: a71.inkOnPaper, anchor: 'middle' }))
  return f71Svg(W, H, o.aria, p.join(''))
}

function f71Fig3(o: { aria: string }): string {
  const W = 820
  const H = 560
  const p: string[] = []
  p.push(f71Txt(410, 26, 'neurulation: the plate folds, the tube closes, the neuropores shut last', { size: 13.5, fill: a71.ink, anchor: 'middle', bold: true }))
  p.push(f71Rrect(25, 60, 230, 240, 10, a71.paper, a71.structure, 1.6))
  p.push(f71Txt(140, 84, 'day 18 · the neural plate', { size: 11.5, fill: a71.accent, anchor: 'middle', bold: true }))
  p.push(f71Txt(140, 150, 'a flat slab of ectoderm', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Rrect(70, 170, 140, 18, 6, a71.accent, a71.accent, 1.8))
  p.push(f71Txt(140, 210, 'on the back of the embryo', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Arrow(258, 180, 292, 180, a71.conn, 2.2))
  p.push(f71Rrect(295, 60, 230, 240, 10, a71.paper, a71.structure, 1.6))
  p.push(f71Txt(410, 84, 'the folds rise', { size: 11.5, fill: a71.accent, anchor: 'middle', bold: true }))
  p.push(f71Line(330, 165, 350, 215, a71.accent, 2.4))
  p.push(f71Line(350, 215, 440, 215, a71.accent, 2.4))
  p.push(f71Line(440, 215, 460, 165, a71.accent, 2.4))
  p.push(f71Dot(330, 165, 4, a71.conn))
  p.push(f71Dot(460, 165, 4, a71.conn))
  p.push(f71Txt(335, 150, 'neural folds', { size: 10, fill: a71.accent, bold: true }))
  p.push(f71Txt(468, 152, 'neural crest cells', { size: 10, fill: a71.conn, bold: true }))
  p.push(f71Txt(395, 237, 'the neural groove between them', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Txt(410, 262, 'the crests will set the crest cells free', { size: 9.5, fill: a71.conn, anchor: 'middle' }))
  p.push(f71Arrow(528, 180, 562, 180, a71.conn, 2.2))
  p.push(f71Rrect(565, 60, 230, 240, 10, a71.paper, a71.structure, 1.6))
  p.push(f71Txt(680, 84, 'the tube closes', { size: 11.5, fill: a71.accent, anchor: 'middle', bold: true }))
  p.push(f71Txt(680, 130, 'neural tube', { size: 11.5, fill: a71.accent, anchor: 'middle', bold: true }))
  p.push(`<circle cx="680" cy="185" r="42" fill="${a71.tintB}" stroke="${a71.accent}" stroke-width="2.2"/>`)
  p.push(f71Dot(630, 155, 4, a71.conn))
  p.push(f71Dot(730, 155, 4, a71.conn))
  p.push(f71Txt(680, 250, 'the crests ride along and detach', { size: 9.5, fill: a71.conn, anchor: 'middle' }))
  p.push(f71Line(40, 400, 780, 400, a71.structure, 2))
  p.push(f71Line(90, 392, 90, 408, a71.teal, 2))
  p.push(f71Txt(90, 378, 'day 18', { size: 10.5, fill: a71.teal, anchor: 'middle', bold: true }))
  p.push(f71Txt(90, 428, 'the plate', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Line(290, 392, 290, 408, a71.conn, 2))
  p.push(f71Txt(290, 378, 'day 22', { size: 10.5, fill: a71.conn, anchor: 'middle', bold: true }))
  p.push(f71Txt(290, 428, 'fusion begins · cervical region', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Line(470, 392, 470, 408, a71.accent, 2))
  p.push(f71Txt(470, 378, 'day 25', { size: 10.5, fill: a71.accent, anchor: 'middle', bold: true }))
  p.push(f71Txt(470, 428, 'rostral neuropore closes', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Line(700, 392, 700, 408, a71.warn, 2))
  p.push(f71Txt(700, 378, 'day 27–28', { size: 10.5, fill: a71.warn, anchor: 'middle', bold: true }))
  p.push(f71Txt(700, 428, 'caudal neuropore closes', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Arrow(470, 352, 700, 352, a71.accent, 1.8))
  p.push(f71Arrow(700, 352, 470, 352, a71.accent, 1.8))
  p.push(f71Txt(585, 340, 'the 2.5 day spread', { size: 10.5, fill: a71.accent, anchor: 'middle', bold: true }))
  p.push(f71Rrect(40, 470, 740, 60, 8, a71.tintB, a71.warn, 1.6))
  p.push(f71Txt(410, 494, 'both ends stay open together for the last 2.5 days — the tube zips from the cervical region outward', { size: 10.5, fill: a71.warn, anchor: 'middle', bold: true }))
  p.push(f71Txt(410, 514, 'a gap at the top is anencephaly; a gap at the tail is spina bifida — see the failure map next', { size: 10, fill: a71.ink, anchor: 'middle' }))
  return f71Svg(W, H, o.aria, p.join(''))
}

function f71Fig4(o: { aria: string }): string {
  const W = 820
  const H = 520
  const p: string[] = []
  p.push(f71Txt(410, 26, 'the failure map: where the tube stays open decides the defect’s name', { size: 13.5, fill: a71.ink, anchor: 'middle', bold: true }))
  p.push(f71Rrect(150, 100, 520, 60, 26, a71.paper, a71.structure, 2))
  p.push(f71Txt(170, 88, 'rostral · the head end', { size: 10.5, fill: a71.accent, bold: true }))
  p.push(f71Txt(650, 88, 'caudal · the tail end', { size: 10.5, fill: a71.accent, anchor: 'end', bold: true }))
  p.push(f71Txt(410, 136, 'the closed tube · the brain and cord ahead', { size: 10.5, fill: a71.structure, anchor: 'middle', bold: true }))
  p.push(f71Line(410, 160, 410, 185, a71.conn, 1.6))
  p.push(f71Txt(410, 205, 'fusion begins here · the cervical region', { size: 10.5, fill: a71.conn, anchor: 'middle', bold: true }))
  p.push(f71Line(150, 90, 150, 170, a71.warn, 2, '6 4'))
  p.push(f71Line(670, 90, 670, 170, a71.warn, 2, '6 4'))
  p.push(f71Arrow(180, 172, 180, 224, a71.warn, 2))
  p.push(f71Arrow(640, 172, 640, 224, a71.warn, 2))
  p.push(f71Rrect(40, 230, 360, 130, 10, a71.paper, a71.warn, 1.8))
  p.push(f71Txt(220, 256, 'rostral neuropore stays open', { size: 11.5, fill: a71.warn, anchor: 'middle', bold: true }))
  p.push(f71Txt(220, 284, 'anencephaly', { size: 13.5, fill: a71.warn, anchor: 'middle', bold: true }))
  p.push(f71Txt(220, 310, 'the brain roof never closes', { size: 9.5, fill: a71.inkOnPaper, anchor: 'middle' }))
  p.push(f71Txt(220, 328, 'the failure is fatal', { size: 9.5, fill: a71.inkOnPaper, anchor: 'middle' }))
  p.push(f71Rrect(420, 230, 360, 130, 10, a71.tintB, a71.warn, 1.8))
  p.push(f71Txt(600, 256, 'caudal neuropore stays open', { size: 11.5, fill: a71.warn, anchor: 'middle', bold: true }))
  p.push(f71Txt(600, 284, 'spina bifida (myelomeningocele)', { size: 13, fill: a71.warn, anchor: 'middle', bold: true }))
  p.push(f71Txt(600, 310, 'the tail end of the tube stays open', { size: 9.5, fill: a71.inkOnPaper, anchor: 'middle' }))
  p.push(f71Txt(600, 328, 'meninges and cord bulge into a sac', { size: 9.5, fill: a71.inkOnPaper, anchor: 'middle' }))
  p.push(f71Rrect(40, 380, 740, 70, 8, a71.tintB, a71.warn, 1.6))
  p.push(f71Txt(410, 408, 'the receipt: neural tube defects touch about 1 per 1000 births — population dependent', { size: 11.5, fill: a71.warn, anchor: 'middle', bold: true }))
  p.push(f71Txt(410, 432, 'the map is the exam’s favourite: rostral up, caudal down, and folate helps close both', { size: 10.5, fill: a71.ink, anchor: 'middle' }))
  return f71Svg(W, H, o.aria, p.join(''))
}

/* ---------------- solution figures ---------------- */

function f71Sol1(o: { aria: string }): string {
  const W = 460
  const H = 250
  const p: string[] = []
  p.push(f71Rrect(30, 30, 400, 56, 8, a71.tintA, a71.structure, 1.8))
  p.push(f71Txt(230, 63, 'the birth pool · about 2,000,000', { size: 11.5, fill: a71.ink, anchor: 'middle', bold: true }))
  p.push(f71Arrow(230, 90, 230, 106, a71.teal, 2))
  p.push(f71Rrect(70, 110, 320, 56, 8, a71.paper, a71.teal, 1.8))
  p.push(f71Txt(230, 135, 'the pubertal pool · about 400,000', { size: 11.5, fill: a71.teal, anchor: 'middle', bold: true }))
  p.push(f71Txt(230, 155, 'the 0.20 share of the birth pool', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Arrow(230, 170, 230, 186, a71.conn, 2))
  p.push(f71Rrect(110, 190, 240, 50, 8, a71.tintB, a71.accent, 1.8))
  p.push(f71Txt(230, 220, 'ovulated · about 400 · the 0.001 share', { size: 10.5, fill: a71.accent, anchor: 'middle', bold: true }))
  return f71Svg(W, H, o.aria, p.join(''))
}

function f71Sol2(o: { aria: string }): string {
  const W = 460
  const H = 230
  const p: string[] = []
  p.push(f71Line(40, 120, 420, 120, a71.structure, 2))
  p.push(f71Line(70, 112, 70, 128, a71.teal, 2))
  p.push(f71Txt(70, 100, 'day 18', { size: 10.5, fill: a71.teal, anchor: 'middle', bold: true }))
  p.push(f71Txt(70, 146, 'the plate', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Line(170, 112, 170, 128, a71.conn, 2))
  p.push(f71Txt(170, 100, 'day 22', { size: 10.5, fill: a71.conn, anchor: 'middle', bold: true }))
  p.push(f71Txt(170, 146, 'fusion begins', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Line(290, 112, 290, 128, a71.accent, 2))
  p.push(f71Txt(290, 100, 'day 25', { size: 10.5, fill: a71.accent, anchor: 'middle', bold: true }))
  p.push(f71Txt(290, 146, 'rostral closes', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Line(390, 112, 390, 128, a71.warn, 2))
  p.push(f71Txt(390, 100, 'day 27–28', { size: 10.5, fill: a71.warn, anchor: 'middle', bold: true }))
  p.push(f71Txt(390, 146, 'caudal closes', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Arrow(290, 80, 390, 80, a71.accent, 1.8))
  p.push(f71Arrow(390, 80, 290, 80, a71.accent, 1.8))
  p.push(f71Txt(340, 70, '2.5 days', { size: 10.5, fill: a71.accent, anchor: 'middle', bold: true }))
  p.push(f71Rrect(40, 180, 380, 34, 8, a71.tintB, a71.accent, 1.6))
  p.push(f71Txt(230, 202, 'both ends open together for the last 2.5 days', { size: 10.5, fill: a71.warn, anchor: 'middle', bold: true }))
  return f71Svg(W, H, o.aria, p.join(''))
}

function f71Sol3(o: { aria: string }): string {
  const W = 460
  const H = 280
  const p: string[] = []
  p.push(f71Txt(230, 24, 'the fate strip of the three layers', { size: 11.5, fill: a71.ink, anchor: 'middle', bold: true }))
  p.push(f71Rrect(30, 40, 400, 64, 8, a71.tintB, a71.accent, 1.8))
  p.push(f71Txt(50, 68, 'ectoderm', { size: 12, fill: a71.accent, bold: true }))
  p.push(f71Txt(50, 90, 'the neural tube · the skin’s epidermis', { size: 10, fill: a71.ink }))
  p.push(f71Rrect(30, 116, 400, 64, 8, a71.paper, a71.structure, 1.8))
  p.push(f71Txt(50, 144, 'mesoderm', { size: 12, fill: a71.structure, bold: true }))
  p.push(f71Txt(50, 166, 'muscle · bone · vessels · the heart', { size: 10, fill: a71.ink }))
  p.push(f71Rrect(30, 192, 400, 64, 8, a71.tintA, a71.conn, 1.8))
  p.push(f71Txt(50, 220, 'endoderm', { size: 12, fill: a71.conn, bold: true }))
  p.push(f71Txt(50, 242, 'the gut lining · the airway', { size: 10, fill: a71.ink }))
  p.push(f71Txt(230, 272, 'gastrulation sorts the body into these three streams', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  return f71Svg(W, H, o.aria, p.join(''))
}

export const lessonAnat701: Lesson = {
  id: 'anat-the-neural-tube-and-the-folate-honesty',
  number: '7.1',
  title: 'The Neural-Tube and the Folate Honesty',
  concepts: [
    'gamete census',
    'blastocyst',
    'bilaminar disc',
    'primitive streak',
    'gastrulation',
    'neural plate',
    'neuropore closure',
    'neural tube defect',
  ],
  objectives: [
    'Recompute the gamete census — 46 halves to 23 — and price the oocyte ladder: about 2,000,000 at birth, about 400,000 at puberty (the 0.20 share), about 400 ovulated in a lifetime (the 0.001 share).',
    'Walk week one from the ampulla to the implantation window — morula about day 3 at 12–16 cells, blastocyst about day 5, implantation day 6–7 to day 11–12, a window of 5.0 days.',
    'Count the week of twos — 2 trophoblast layers, 2 disc layers, 2 cavities, $2 + 2 + 2 = 6$ — and trace gastrulation from the primitive streak to the three germ layers.',
    'Recompute the closure window: fusion about day 22, the rostral neuropore about day 25, the caudal about day 27–28 — a spread of 2.5 days — and map each failure to its named defect.',
    'Price the folate receipt straight: the MRC trial gave 4 mg/day and a 72% recurrence cut; the public register gives 400 µg/day and up to about 70% for first occurrences — and keep the two registers honest.',
  ],
  prerequisites: ['anat-the-circle-and-the-stroke-register'],
  sources: ['moore-developing-human-register', 'langman-embryology-register', 'mrc-vitamin-study-1991', 'cdc-folic-acid-register', 'openstax-anatomy-development'],
  blocks: [
    {
      kind: 'para',
      text:
        'Chapter 6 ended by pricing the circle and the stroke register straight — the grown brain, fed by the circle of Willis, paying in deficits when a vessel fails. This chapter steps back. Way back. Every structure the other chapters walked — the cord and its segments, the tracts with their crossings, the skull and the circle — was once a flat plate of cells, no bigger than a stamp. The clinic meets that plate at the very start. A pregnant person asks one question: is my baby building its tube? And the tube’s whole story — when it folds, when it closes, what happens if it does not — is priced in days and in one vitamin. That is this lesson: the embryo’s first month, read the way the clinic reads it, as a ledger with receipts.',
    },
    {
      kind: 'para',
      text:
        'The route is mechanical on purpose. First the gamete registers: how the census halves, and how the oocyte pool narrows from two million to 400. Then week one, the journey: fertilisation, the morula, the blastocyst, the implantation window. Then week two, the week of twos: the bilaminar disc and its census of six. Then week three: gastrulation lays the three germ layers, and neurulation folds the neural plate into the tube — the lesson’s spine. Then the failure map and the folate honesty: what an open neuropore costs, and what 400 µg a day actually buys. Worked illustrations rehearse the arithmetic, the drill set rehearses the days, and the quiz audits both.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — the neural tube',
      text:
        '**the neural tube** is said to be the embryonic structure formed when the neural plate — a flat slab of ectoderm on the back of the embryo — folds, fuses along its top, and closes into a hollow tube; it is the whole ancestor of the brain and the spinal cord. Thus, the plate closes rostrally about day 25 and caudally about day 27–28, and every name in neuroanatomy — cord, brainstem, cortex — is a later address inside this one tube. In five-year-old words: imagine a flat strip of dough. You curl its two long edges up until they kiss, and the strip becomes a little sealed pipe. That pipe is the neural tube — and the pipe’s sealed-ness is what folate is for.',
    },
    { kind: 'heading', text: 'The gamete registers: the census halves' },
    {
      kind: 'para',
      text:
        'Start with the census every clinic inherits. A body cell holds 46 chromosomes. Picture two school bags. Each bag holds 23 chromosomes — one bag came from the mother, one from the father. Two bags of 23 make 46, the **diploid** count — think of the two-bag pair, one from each parent. Now the hand-off rule. A **gamete** — a sperm or an oocyte — carries only one bag: 23 chromosomes, the **haploid** count — think of a single bag, packed ready to meet another. The halving law is the first arithmetic of the lesson: $46 \\div 2 = 23$. When gametes meet, the bags combine, and $23 + 23$ restores 46. The census closes. The next person gets the full ledger.',
    },
    {
      kind: 'para',
      text:
        'The two gamete registers could not be more different in traffic. The sperm register is a flood: 200–300 million per ejaculate, a crowd the size of a city, most of whom will never reach the door. The oocyte register is a rationed list that narrows twice — a funnel. A baby girl is born holding about $2{,}000{,}000$ oocytes, the whole endowment, made before birth and never restocked. At puberty the pool has narrowed to about $400{,}000$. In a whole reproductive life, only about 400 will ever ovulate. For example, read the ladder by its shares:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'at birth the pool stands at about $2{,}000{,}000$ oocytes — the full ledger, already written',
        'at puberty the pool has narrowed to about $400{,}000$ — the 0.20 share, a fifth of the birth pool',
        'across a lifetime only about 400 ovulate — the 0.001 share, just 0.1% of the pubertal pool, one in a thousand',
      ],
    },
    {
      kind: 'equation',
      latex: '\\text{halving: } 46 \\div 2 = 23 \\qquad \\text{puberty share: } \\frac{400{,}000}{2{,}000{,}000} = 0.20 \\qquad \\text{ovulated share: } \\frac{400}{400{,}000} = 0.001 \\tag{1}',
      note: 'the gamete census halves once (46 to 23) and the oocyte funnel narrows twice (the 0.20 share, then the 0.001 share) — every week-window in this lesson is priced on top of these counts.',
    },
    {
      kind: 'derivation',
      title: 'The oocyte share ladder',
      statement:
        'Derive the two shares of the oocyte funnel from the pool counts alone — the narrowing is arithmetic, not decoration.',
      steps: [
        { label: 'Fix the birth pool', explanation: 'The birth pool stands at about $2{,}000{,}000$ oocytes — the whole endowment, built before birth and never restocked.' },
        { label: 'The puberty step', explanation: 'At puberty the pool is about $400{,}000$, so the surviving share is $400{,}000 \\div 2{,}000{,}000 = 0.20$ — a fifth of the pool reaches the starting line.' },
        { label: 'The ovulation step', explanation: 'Across a reproductive life about 400 ovulate, so the ovulated share is $400 \\div 400{,}000 = 0.001$ — the 0.1% ration, one in a thousand of the pubertal pool.' },
        { label: 'Read the funnel upward', explanation: 'Each narrowing is a selection the body runs on its own clock; the clinic only ever meets the last row — the roughly 400 cells that could ever meet a sperm.' },
      ],
      result: 'The ladder closes: $0.20$ survive to puberty and $0.001$ ever ovulate — the funnel is the census.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 · The oocyte census ladder: the birth pool of about $2{,}000{,}000$ narrows to about $400{,}000$ at puberty — the 0.20 share — and to about 400 ovulated in a lifetime — the 0.1% ration, one in a thousand. The gamete census starts it: 46 halves to 23.',
      svg: f71Fig1({ aria: 'the oocyte census ladder with three narrowing bars, about two million at birth, about 400,000 at puberty with the 0.20 share, and about 400 ovulated with the 0.001 share, beside panels computing the two shares and the clinic meaning' }),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the funnel matters at the bedside',
      text:
        'A census memorised by rote decays; a funnel re-derived from its shares does not. Fix the two pinned counts and the exam’s favourite asymmetry falls out for free: sperm arrive in floods of 200–300 million, oocytes arrive one at a time from a lifetime list of about 400. So the oocyte is the scarce register. Every step that touches it — the monthly ovulation, the tube’s cilia sweeping, the ampulla’s waiting room — is a bottleneck the clinic can actually lose patients at. Keep the funnel in your head and the next lesson’s fertility arithmetic reads itself.',
    },
    {
      kind: 'para',
      text:
        'Where do the two registers meet? In the ampulla. The **ampulla** — think of a wide waiting room just past the uterine tube’s narrow entrance — is where sperm and oocyte usually meet. One sperm from the flood enters the one oocyte from the ration, and the census closes: $23 + 23$ back to 46. That single restored cell is the **zygote** — think of the two school bags zipped into one backpack, ready to be copied again and again. The journey that follows is week one, and it runs on a clock the clinic can read in days.',
    },
    { kind: 'heading', text: 'Week one, the journey: from the ampulla to the wall' },
    {
      kind: 'para',
      text:
        'Week one is a journey with a timetable. The zygote does not travel as a single cell for long — it copies itself while it drifts down the tube. By about day 3 the copies form the **morula** — think of a mulberry: a tight little ball of round cells, which is exactly what the name means. The census at this stop is 12–16 cells. By about day 5 the ball has secretly filled with fluid and become the **blastocyst** — think of a water balloon with a cluster of grapes tucked into one wall: the grapes are the cells that will become the body, the balloon wall is the layer that will dig in. Then the journey ends at the wall of the womb. **Implantation** — the burrowing-in — begins about day 6–7 and finishes about day 11–12. The whole window is $11.5 - 6.5 = 5.0$ days wide. Can you picture the balloon pressing into soft soil? That is the whole scene.',
    },
    {
      kind: 'para',
      text:
        'Read the timetable as a clinic ledger, not a poem. Each stop has a pinned mark: the ampulla hosts fertilisation; about day 3 the morula stands at 12–16 cells; about day 5 the blastocyst is ready; implantation opens about day 6–7 and is complete about day 11–12 — a 5-day window in total. Why does the ledger matter? Because everything the tube builds later happens in the same narrow days: the plate that folds into the neural tube is laid while the journey’s house is still being built. One week of days, and the body’s whole address book is written.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Dates are windows, not appointments',
      text:
        'The day-marks in this lesson are census marks, not clocks you can hold to the hour. Implantation opens about day 6–7 and completes about day 11–12 — that is a 5-day window, and a healthy embryo can sit anywhere inside it. The common exam trap is to treat a day-number as an appointment and answer a question about one embryo with the midpoint only. Price the window first, then the mark: the pin is that implantation is complete by about day 11–12, not that it happens on a named hour. Ward practice agrees — pregnancies are dated from the last period and the scan, never from the morula.',
    },
    { kind: 'heading', text: 'Week two: the week of twos' },
    {
      kind: 'para',
      text:
        'Week two has a nickname worth keeping: the week of twos. Everything in it comes in pairs. The implanted blastocyst settles into the wall, and its inner cluster flattens into two stacked plates — the **bilaminar disc** — think of two pancakes stacked one on the other. The upper pancake is the **epiblast** — think of the top slice of bread; the lower is the **hypoblast** — think of the plate under it. Meanwhile the balloon wall splits into two layers: the **cytotrophoblast** — think of the tidy inner wallpaper of neat cells — and the **syncytiotrophoblast** — think of the digging front, a merged mass with no cell borders that burrows into the wall. And the embryo grows two cavities: the **amniotic cavity** above the disc — think of a water cushion hugging the top pancake — and the **yolk sac** below — think of a packed lunch sack under the bottom pancake. Count them: $2 + 2 + 2 = 6$. Two trophoblast layers, two disc layers, two cavities. That is the whole census of week two.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 · The bilaminar disc cross-section: the two trophoblast layers — syncytiotrophoblast as the digging front, cytotrophoblast as the tidy layer beneath; the two disc layers — epiblast over hypoblast; and the two cavities — the amniotic cavity above the disc, the yolk sac below. The census reads 2 + 2 + 2 = 6.',
      svg: f71Fig2({ aria: 'the bilaminar disc cross-section with syncytiotrophoblast and cytotrophoblast bands, epiblast and hypoblast plates, the amniotic cavity above and the yolk sac below, beside the week of twos census panel' }),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The week of twos also opens the placenta’s ledger',
      text:
        'The trophoblast split is the placenta’s opening move, priced in the same census as the disc. The syncytiotrophoblast is the digging front — it erodes into the wall’s vessels and does the exchanging work; the cytotrophoblast is the tidy layer beneath it, feeding the front with fresh cells. So the week-of-twos census prices both ledgers at once: the embryo’s two plates will build the body, and the wall’s two layers will build the exchange. Keep the pairs straight and the next lessons’ placental receipts read cleanly.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'morula', def: 'the berry-stage embryo of about day 3: a solid ball of 12–16 cells — the name means little mulberry.' },
        { term: 'blastocyst', def: 'the fluid-filled stage of about day 5: a sphere whose wall will dig in, with the body-building cell cluster tucked at one pole.' },
        { term: 'implantation', def: 'the burrowing of the blastocyst into the womb wall: it begins about day 6–7 and completes about day 11–12 — a 5-day window.' },
        { term: 'bilaminar disc', def: 'the week-two embryo proper: two stacked plates of cells, epiblast above and hypoblast below.' },
        { term: 'epiblast', def: 'the upper plate of the bilaminar disc; every germ layer of the body will be built from it.' },
        { term: 'hypoblast', def: 'the lower plate of the bilaminar disc; it lines the yolk sac and is replaced as gastrulation proceeds.' },
      ],
    },
    { kind: 'heading', text: 'Week three: gastrulation and the three germ layers' },
    {
      kind: 'para',
      text:
        'Week three is the week the body chooses its plans. About day 15, a seam appears down the middle of the epiblast — the **primitive streak** — think of a finger-drawn seam down the middle of the top pancake. Cells pour through that seam and settle into three floors. The sorting is **gastrulation** — think of one batter poured into three pans: it is the single most important event of the first month, because every organ the reader will ever study starts in one of the three pans. The pans are the **germ layers**, and there are exactly three. For example, name the streams:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'the **ectoderm** — the outer stream, the cells that stayed out; it will fold the neural tube and cover the body',
        'the **mesoderm** — the middle stream, the cells that poured through and filled the space between; it builds muscle, bone, vessels and the heart',
        'the **endoderm** — the inner stream, the cells that lined the bottom; it lines the gut and the airway',
      ],
    },
    {
      kind: 'table',
      caption: 'The germ-layer fate table — the exam’s favourite three-row map.',
      head: ['germ layer', 'what it becomes', 'the exam handle'],
      rows: [
        ['ectoderm', 'the neural tube, the neural crest, the skin’s epidermis', 'the outside coat and the whole CNS'],
        ['mesoderm', 'muscle, bone, vessels, the heart, the kidneys, blood', 'the middle machinery'],
        ['endoderm', 'the gut lining, the airway, the liver, the pancreas', 'the lining layers'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why gastrulation is the book’s hinge',
      text:
        'Every later chapter of this book walks a structure whose first address is one of the three germ layers. The cord and its tracts — ectoderm, folded. The heart — mesoderm, tubed. The gut — endoderm, lined. So the fate table is not trivia; it is the book’s own map folded into three rows. A census memorised by rote decays, but a three-row map re-derived from the seam does not: name the streak, follow the pour, and each organ’s floor answers itself.',
    },
    { kind: 'heading', text: 'Neurulation: the plate folds into the tube' },
    {
      kind: 'para',
      text:
        'Now the lesson’s spine. About day 18, a slab of the ectoderm on the embryo’s back thickens into the **neural plate** — think of a flat strip of dough laid on the back. Under it sits a stiff rod from the mesoderm, the notochord — think of a steel wire inside a soft beanbag — and the wire whispers one instruction: fold. The plate’s long edges rise as the **neural folds**, and the crests of those folds carry a special cargo, the **neural crest** cells. The folds lean in and fuse, and the fusion starts at one zip point: about day 22, in the cervical region — the future neck. From there the zip runs in both directions, and the tube’s two open ends — the **neuropores** — think of the zip’s two open ends — close last: the rostral neuropore about day 25, the caudal neuropore about day 27–28. When the last end seals, the tube is a closed pipe — the whole ancestor of the brain and the spinal cord.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 · Neurulation: the neural plate (about day 18) folds, the neural folds rise with the neural crest riding the crests, and the tube closes; fusion begins about day 22 in the cervical region, the rostral neuropore closes about day 25 and the caudal about day 27–28 — both ends stay open together for the last 2.5 days.',
      svg: f71Fig3({ aria: 'the neurulation stages from flat neural plate at day 18 to rising neural folds with neural crest cells to the closed neural tube, over a day timeline from day 18 through day 22 fusion to day 25 rostral and day 27 to 28 caudal closure with the 2.5 day spread marked' }),
    },
    {
      kind: 'derivation',
      title: 'The closure window, priced in days',
      statement:
        'Derive the tube’s closing spread from the two neuropore dates alone — the zip’s timing is arithmetic, not decoration.',
      steps: [
        { label: 'Fix the rostral mark', explanation: 'The rostral neuropore closes about day 25 — the head end seals first.' },
        { label: 'Fix the caudal mark', explanation: 'The caudal neuropore closes about day 27–28, so price the pair’s midpoint at $27.5$ days.' },
        { label: 'Take the spread', explanation: 'The spread is $27.5 - 25 = 2.5$ days — for the last 2.5 days, both ends of the tube are open at once while the zip runs.' },
        { label: 'Read the clinical meaning', explanation: 'Any insult landing inside that spread can reach a tube that is still open at one or both ends — the failure map below is the receipt of exactly these days.' },
      ],
      result: 'The window closes in stages: rostral by day 25, caudal by day 27–28 — a $2.5$-day spread in which the tube is never fully sealed.',
    },
    {
      kind: 'equation',
      latex: '\\text{closure spread} = 27.5 - 25 = 2.5 \\text{ days} \\tag{2}',
      note: 'the rostral neuropore seals about day 25 and the caudal about day 27–28 — the zip that starts in the cervical region at day 22 needs about 2.5 more days to reach both ends.',
    },
    {
      kind: 'para',
      text:
        'While the tube closes, another metronome ticks on the embryo’s back. About day 20, blocks of mesoderm begin appearing beside the tube — the **somites** — think of buttons being sewn on a little shirt, three at a time, one row per day. The button census closes by region: 4 pairs in the head region, then 8 in the neck, 12 in the chest, 5 in the loin, 5 in the sacrum, and finally 8 to 10 tail pairs — a total of $4 + 8 + 12 + 5 + 5 + 8 = 42$ at the low end, rising to 44 with the extra tail pairs. Somites are the body’s block receipts: the vertebrae, the ribs, the back muscles and the limb muscles all take their addresses from them, which is why the exam asks the census and the rate together.',
    },
    {
      kind: 'para',
      text:
        'And the folds kept one more gift for last — their fourth. When the folds fuse, the cells riding their crests are set free into the body: the **neural crest** — think of the glitter sprinkled along the zip that scatters as the zip closes. Crest cells wander wide and build much of the peripheral nervous system, the face’s cartilage-and-bone framework, and the body’s pigment cells. So the folding plate pays four ways: the tube itself, the cavities and coverings that come with it, the somite blocks beside it, and the crest’s wandering gift. Hold all four and the tube’s ledger balances.',
    },
    { kind: 'heading', text: 'The failure map and the folate honesty' },
    {
      kind: 'para',
      text:
        'Now price the failure. If the rostral neuropore never closes, the brain roof never forms: that failure is **anencephaly**, and it is fatal. If the caudal neuropore never closes, the tail end stays open and the coverings of the cord bulge through: that failure is **spina bifida** — in its open, most examined form, the **myelomeningocele**, a sac of meninges and cord sitting proud of the back. One map, two names, decided entirely by which end stayed open: rostral up, caudal down. The receipt for all neural tube defects together is about 1 per 1000 births — population dependent, meaning the number moves with region, diet and fortification policy, but never to zero. Every neuropore date you priced above is the map’s coordinate system.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 · The failure map: the tube zips from the cervical region outward; a rostral neuropore that stays open is anencephaly (fatal), a caudal neuropore that stays open is spina bifida (myelomeningocele) — and the combined receipt is about 1 per 1000 births, population dependent.',
      svg: f71Fig4({ aria: 'the failure map with the closed tube between a rostral head end and a caudal tail end, fusion beginning at the cervical region, arrows to the anencephaly box for rostral failure and the spina bifida myelomeningocele box for caudal failure, and the receipt of about 1 per 1000 births' }),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — neural tube defect',
      text:
        '**a neural tube defect** is said to be any congenital malformation caused by incomplete closure of the neural tube: failure at the rostral neuropore produces anencephaly, and failure at the caudal neuropore produces spina bifida, of which myelomeningocele is the open and most examined form. Thus, the defect’s name and level are read straight off the closure map — rostral failure up, caudal failure down — at a population incidence of about 1 per 1000 births. In five-year-old words: remember the dough strip that becomes a sealed pipe? If the pipe’s top end never gets sealed, the brain’s roof is missing — that is anencephaly. If the bottom end never gets sealed, the back stays open in a little sac — that is spina bifida. One zip, two ways to fail.',
    },
    {
      kind: 'para',
      text:
        'And now the lesson’s honesty, priced straight. Does folate help? Yes — and the evidence comes in two registers that must never be swapped. The trial register: the MRC Vitamin Study, published in 1991, gave women who had already had one affected pregnancy a periconceptional dose of 4 mg folic acid a day, and the recurrence of neural tube defects fell by 72% — the strongest preventive receipt in prenatal care. The public register: the public-health recommendation prices 400 µg a day, periconceptional, for everybody planning a pregnancy, and buys up to about 70% reduction of first occurrences at the population level. Two numbers, two registers, one honesty: the 72% belongs to a selected high-risk trial group taking a large dose, and the about-70% belongs to the whole population taking the small one — and still $0.72 > 0.70$, so the two claims do not even compete for the same crown.',
    },
    {
      kind: 'para',
      text:
        'Price the dose honestly too. The trial dose is 4 mg — that is 4000 µg, ten times the public 400 µg. The two doses are not interchangeable prescriptions; they are two different registers, trial and public, with the trial’s 10-times dose buying the 72% recurrence receipt inside a monitored study. Why must the registers stay separate? Because a person quoting 72% for the public 400 µg dose is promising a trial’s result at a population’s dose — and a person quoting about-70% for the 4 mg trial dose is underselling a study that priced recurrence, not first occurrence. The honesty is the receipt: name the register, then the number. In five-year-old words: the trial is a special class with a bigger glass of juice; the public rule is the whole school with a small glass. Both glasses help. They are not the same glass.',
    },
    {
      kind: 'derivation',
      title: 'The folate receipt, priced straight',
      statement:
        'Derive the two folate numbers from their own registers and the dose ratio from one conversion — the honesty survives the arithmetic.',
      steps: [
        { label: 'Convert the trial dose', explanation: 'The MRC trial dose is 4 mg a day: $4 \\text{ mg} = 4000 \\text{ µg}$ — write both units before comparing anything.' },
        { label: 'Price the ratio', explanation: 'Against the public 400 µg a day, the ratio is $4000 \\div 400 = 10$ — the trial dose is 10 times the public dose.' },
        { label: 'Price the trial receipt', explanation: 'In the trial register — women with a previous affected pregnancy — recurrence fell by 72%: $0.72$ of the expected recurrences prevented.' },
        { label: 'Price the public receipt', explanation: 'In the population register, 400 µg a day periconceptional buys up to about 70% reduction of first occurrences: $0.70$ — and $0.72 > 0.70$, the two registers honestly separated.' },
      ],
      result: 'Trial: 4 mg, recurrence, 72%. Public: 400 µg, first occurrences, up to about 70% — a dose 10 times apart and two registers that never swap.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The register-swapping trap',
      text:
        'The most common exam and counselling error in this lesson is quoting 72% as what the public 400 µg dose delivers, or quoting about-70% as the trial’s own result. Both swaps are register frauds: the 72% is the trial’s recurrence receipt at 4 mg a day in a selected high-risk group, and the about-70% is the population’s first-occurrence register at the public dose. The second trap is the dose itself — 4 mg is 4000 µg, ten times the public dose, so the two prescriptions are not the same glass. Price the register first, then the number, and neither trap closes on you.',
    },
    {
      kind: 'formula',
      name: 'The halving law (gamete census)',
      latex: '\\text{gamete chromosomes} = \\frac{\\text{diploid}}{2} = \\frac{46}{2} = 23',
      note: 'every gamete carries one bag of 23 — the meeting of two gametes restores the diploid 46.',
    },
    {
      kind: 'formula',
      name: 'The share law (the oocyte funnel)',
      latex: '\\text{share} = \\frac{\\text{part}}{\\text{pool}} \\qquad \\frac{400{,}000}{2{,}000{,}000} = 0.20, \\quad \\frac{400}{400{,}000} = 0.001',
      note: 'the funnel’s two shares: a fifth survives to puberty, one in a thousand of that pool ever ovulates (0.1%).',
    },
    {
      kind: 'formula',
      name: 'The dose ratio (the folate receipt)',
      latex: '\\frac{4 \\text{ mg}}{400 \\text{ µg}} = \\frac{4000}{400} = 10',
      note: 'the trial dose is 10 times the public dose — two registers, never swapped: 72% recurrence vs up to about 70% of first occurrences.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner — where this lesson pays',
      text:
        'NEET PG, FMGE and NEXT love the closure map: fusion about day 22 in the cervical region, rostral neuropore about day 25, caudal about day 27–28, then one-line stems asking which end stayed open — anencephaly up, spina bifida (myelomeningocele) down — and the somite census of 42–44 pairs arriving about day 20 at about 3 per day. USMLE Step 1 prices the folate receipt: 4 mg a day for 72% recurrence reduction in the MRC Vitamin Study, 400 µg a day periconceptional for the population, with the register distinction as the tested subtlety. The MCAT asks the germ-layer fate table — ectoderm, mesoderm, endoderm — and the gamete halving law of 46 to 23. One lesson, five drivers, all paid.',
    },
    {
      kind: 'para',
      text:
        'The chapter now climbs back forward: the tube is closed, the somites are ticking, and the next lesson — 7.2, The Heart’s Septation Registers — walks the mesoderm’s most examined build, the heart, as its paired tube fuses, loops and septates in the very weeks this lesson just priced. The tube first, the heart next, the arches after that — the chapter’s order is the embryo’s order.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'primitive streak', def: 'the seam that appears in the epiblast about day 15 — the doorway through which gastrulation pours.' },
        { term: 'gastrulation', def: 'the week-three sorting of the epiblast into the three germ layers: ectoderm, mesoderm, endoderm.' },
        { term: 'neural plate', def: 'the thickened ectoderm slab of about day 18 that folds to become the neural tube.' },
        { term: 'neuropore', def: 'either open end of the closing tube: the rostral closes about day 25, the caudal about day 27–28.' },
        { term: 'neural crest', def: 'cells that ride the fold crests and detach as the tube closes; they build much of the peripheral nervous system, the face’s framework and the pigment cells.' },
        { term: 'neural tube defect', def: 'any malformation from incomplete tube closure: anencephaly rostrally, spina bifida (myelomeningocele) caudally — about 1 per 1000 births, population dependent.' },
      ],
    },
    { kind: 'heading', text: 'Worked illustrations' },
    {
      kind: 'example',
      title: 'Worked illustration — the oocyte-share arithmetic',
      steps: [
        'Take the question: a stem hands you the oocyte ladder — about 2,000,000 at birth, about 400,000 at puberty, about 400 ovulated in a lifetime — and asks for both shares.',
        'Now the puberty step: the share is part over pool, so $400{,}000 \\div 2{,}000{,}000 = 0.20$ — a fifth of the birth pool survives to puberty.',
        'So the ovulation step: $400 \\div 400{,}000 = 0.001$ — and 0.001 of a pool is 0.1%, one in a thousand.',
        'Check the reading: the funnel narrows twice, and the two shares price different pools — 0.20 of the birth pool, 0.001 of the pubertal pool; never mix the denominators.',
        'Hence the ladder prices at 0.20 then 0.001 — the funnel is the census, computed not recited.',
      ],
      answer: 'The puberty share is 0.20 (400,000 of 2,000,000) and the lifetime ovulated share is 0.001 — 0.1% of the pubertal pool, one in a thousand.',
    },
    {
      kind: 'example',
      title: 'Worked illustration — the closure-window arithmetic',
      steps: [
        'Take the question: the rostral neuropore closes about day 25 and the caudal about day 27–28 — how long does the tube stay open at one end?',
        'Now the caudal mark: the window 27–28 is a range, so price its midpoint at $27.5$ days.',
        'So the spread: $27.5 - 25 = 2.5$ days — the rostral end is sealed while the caudal end still zips.',
        'Check the zip: fusion began about day 22 in the cervical region, so the whole closing program runs from day 22 to day 27.5 — about 5.5 days from first zip to last seal.',
        'Hence the spread is 2.5 days — both ends open together for those last days, which is the window the failure map prices.',
      ],
      answer: 'About 2.5 days — rostral sealed at day 25 while the caudal neuropore closes about day 27–28 (midpoint 27.5), with fusion begun about day 22 in the cervical region.',
    },
    {
      kind: 'example',
      title: 'Worked illustration — the folate receipt',
      steps: [
        'Take the question: separate the trial receipt from the public receipt — doses first, then reductions, then the honesty.',
        'Now the doses: the trial gave 4 mg a day, and $4 \\text{ mg} = 4000 \\text{ µg}$; the public register gives 400 µg a day.',
        'So the ratio: $4000 \\div 400 = 10$ — the trial dose is 10 times the public dose.',
        'Check the reductions: the trial priced recurrence in a selected high-risk group and found 72% ($0.72$); the population register prices first occurrences at up to about 70% ($0.70$).',
        'Hence the honesty: 72% is the trial’s recurrence number at the 10-times dose, and about-70% is the public first-occurrence register — name the register, then the number.',
      ],
      answer: 'Trial register: 4 mg (4000 µg), recurrence, 72%. Public register: 400 µg, first occurrences, up to about 70% — a dose 10 times apart, two receipts never swapped.',
    },
    {
      kind: 'quiz',
      title: 'Check yourself — the tube and the receipt, 5 items',
      items: [
        {
          q: 'A body cell holds 46 chromosomes. A gamete — sperm or oocyte — holds:',
          options: [
            '46, the same as the body cell',
            '23 — one bag, half the diploid census',
            'twice the body count',
            '23 pairs — the same census as the body cell',
            '46 pairs',
          ],
          answer: 1,
          explain:
            'The halving law prices the hand-off: the diploid body cell holds two bags of 23 (46 = 23 pairs), and the gamete carries one bag — $46 \\div 2 = 23$: option (b). Why the wrong options fail: (a) forgets the halving law and would hand the zygote a doubled census; (c) invents a doubling no gamete performs; (d) keeps the count at 23 but calls them pairs — 23 pairs would be 46 again, the diploid census; (e) doubles both bags. Only (b) carries the haploid 23, one of each pair, ready to restore 46 at fertilisation.',
        },
        {
          q: 'Week two is the week of twos, and the embryo proper is the bilaminar disc. The full week-two census is:',
          options: [
            'one disc layer and one cavity',
            'three germ layers and one cavity',
            'two disc layers and one trophoblast layer',
            '2 trophoblast layers, 2 disc layers, 2 cavities — 2 + 2 + 2 = 6',
            'a closed neural tube with somites budding beside it',
          ],
          answer: 3,
          explain:
            'Week two counts in pairs: the trophoblast splits into cytotrophoblast and syncytiotrophoblast; the disc forms epiblast and hypoblast; and two cavities — the amniotic cavity and the yolk sac — so the census is 2 + 2 + 2 = 6: option (d). Why the wrong options fail: (a) drops four of the six structures; (b) jumps to week three, where gastrulation builds the three germ layers; (c) counts the disc but forgets the trophoblast split and the second cavity; (e) describes a later week — the tube and somites close the story, not open it. Only (d) prices all six structures in one census.',
        },
        {
          q: 'A newborn has an open lesion at the tail end of the back, with meninges and cord bulging in a sac. The unclosed structure and the named defect are:',
          options: [
            'the caudal neuropore — spina bifida (myelomeningocele)',
            'the rostral neuropore — anencephaly',
            'the cervical zip point — a duplication of the tube',
            'the yolk sac — a persistent opening into the gut',
            'the amniotic cavity — a rupture of the cushion',
          ],
          answer: 0,
          explain:
            'The tail end is the caudal end of the tube, so the unclosed structure is the caudal neuropore and the sac of meninges and cord is the myelomeningocele form of spina bifida: option (a). Why the wrong options fail: (b) puts the failure at the head end — a rostral failure is anencephaly, the fatal absence of the brain roof; (c) blames the zip point, but the cervical region is where fusion starts, not a named failure site; (d) invents a gut connection the tube never had; (e) blames a cushion cavity that never closes in the first place. Only (a) reads the map: caudal failure down, spina bifida.',
        },
        {
          q: 'In the MRC Vitamin Study (1991), the periconceptional dose that cut neural tube defect recurrence by 72% was:',
          options: [
            '4 mg folic acid a day',
            '400 µg folic acid a day',
            '4 µg folic acid a day',
            '8 mg folic acid a day',
            'not reported in the study',
          ],
          answer: 0,
          explain:
            'The trial register prices both the dose and the receipt: 4 mg a day, periconceptional, in women with a previous affected pregnancy, and recurrence fell 72%: option (a). Why the wrong options fail: (b) is the public register’s dose — 400 µg buys up to about 70% of first occurrences, not the trial’s recurrence receipt; (c) is a hundred times smaller than the trial dose and no register pinned it; (d) invents a doubled dose the trial never gave; (e) is false — the dose is the receipt’s other half. Only (a) keeps dose, register and receipt together: 4 mg, recurrence, 72%.',
        },
        {
          q: 'A colleague tells a planning patient that 400 µg a day makes the baby’s risk fall by 72%. The honest correction is:',
          options: [
            'agree — 72% is exactly what 400 µg delivers',
            'correct the number upward, since folate closes every tube',
            'separate the registers: 72% is the trial’s recurrence receipt at 4 mg; the public 400 µg register buys up to about 70% of first occurrences',
            'correct the dose instead: the public register recommends 4000 µg',
            'drop both numbers — no register exists for first occurrences',
          ],
          answer: 2,
          explain:
            'The honesty is the register separation: the 72% belongs to the MRC trial’s recurrence receipt at 4 mg a day in a selected high-risk group, while the public 400 µg dose belongs to the population register, which prices up to about 70% of first occurrences: option (c). Why the wrong options fail: (a) commits the register swap the lesson warns about — trial number, population dose; (b) overpromises — no dose closes every tube, and the defects still touch about 1 per 1000 births; (d) swaps the registers in the other direction, handing the trial’s dose to the public; (e) erases the public register that the recommendations actually price. Only (c) names the register before the number.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Drill set — the tube and the receipt, 15 questions',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'A body cell holds 46 chromosomes. How many does a gamete carry, and by what single move?',
              solution: [
                'Setup: the hand-off rule is the halving law, so apply it once.',
                'Now the census: the body cell is diploid — two bags of 23, which is 46.',
                'So the gamete: it carries one bag, and $46 \\div 2 = 23$ — the haploid count.',
                'Check the restoration: two gametes meet and $23 + 23$ returns 46 — the census closes at the zygote.',
                'Hence the gamete carries 23 chromosomes, by the halving law.',
              ],
              answer: '23 — half the diploid 46; two gametes restore the 46.',
            },
            {
              q: 'Name the two plates of the bilaminar disc, top and bottom, with a one-line job for each.',
              solution: [
                'Setup: the week-two embryo is two pancakes stacked, so name them in order.',
                'Now the top plate: the epiblast — the upper plate of the disc, the one every germ layer of the body will be built from.',
                'So the bottom plate: the hypoblast — the lower plate, which lines the yolk sac and is replaced as gastrulation proceeds.',
                'Check the pairing: two plates, epiblast over hypoblast — the disc is the whole embryo proper in week two.',
                'Hence epiblast above, hypoblast below — the two plates of the bilaminar disc.',
              ],
              answer: 'Epiblast above (the body’s builder), hypoblast below (the yolk sac’s liner).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The oocyte ladder reads about $2{,}000{,}000$ at birth, about $400{,}000$ at puberty, about 400 ovulated in a lifetime. Compute both shares the funnel prices.',
              solution: [
                'Setup: the funnel prices two shares, each part over pool, so compute them in order.',
                'Now the puberty share: $400{,}000 \\div 2{,}000{,}000 = 0.20$ — a fifth of the birth pool survives to puberty.',
                'So the ovulated share: $400 \\div 400{,}000 = 0.001$ — and 0.001 is 0.1%, one in a thousand of the pubertal pool.',
                'Check the denominators: 0.20 belongs to the birth pool, 0.001 belongs to the pubertal pool — never mix them.',
                'Hence the funnel prices 0.20 and 0.001 — the census computed, not recited.',
              ],
              answer: 'The puberty share is 0.20; the lifetime ovulated share is 0.001 — 0.1%, one in a thousand.',
              figures: [
                {
                  caption: 'Figure 5 (solution) · The oocyte funnel mini: the birth pool narrows to the pubertal pool at the 0.20 share, then to the ovulated few at the 0.001 share.',
                  svg: f71Sol1({ aria: 'the oocyte funnel mini with three narrowing bars showing the birth pool, the pubertal pool and the ovulated few with their shares' }),
                },
              ],
            },
            {
              q: 'Implantation begins about day 6–7 and completes about day 11–12. Price the width of the implantation window.',
              solution: [
                'Setup: a window’s width is the completion midpoint minus the start midpoint.',
                'Now the midpoints: the start 6–7 prices at $6.5$ days; the completion 11–12 prices at $11.5$ days.',
                'So the width: $11.5 - 6.5 = 5.0$ days — the window is five days wide.',
                'Check the meaning: a healthy embryo can sit anywhere inside the window; the dates are census marks, not appointments.',
                'Hence the implantation window spans 5.0 days.',
              ],
              answer: 'About 5.0 days — 6.5 to 11.5, the midpoints of the pinned day ranges.',
            },
            {
              q: 'List the week-of-twos census: the three pairs and the six structures, in the order the embryo builds them.',
              solution: [
                'Setup: the week of twos counts 2 + 2 + 2, so name each pair in turn.',
                'Now the wall pair: the trophoblast splits into the cytotrophoblast beneath and the syncytiotrophoblast digging in front.',
                'So the disc pair: the epiblast above and the hypoblast below — the bilaminar disc itself.',
                'Check the cavity pair: the amniotic cavity above the disc and the yolk sac below it.',
                'Hence the census: 2 trophoblast layers, 2 disc layers, 2 cavities — 2 + 2 + 2 = 6 structures.',
              ],
              answer: 'Cytotrophoblast and syncytiotrophoblast; epiblast and hypoblast; amniotic cavity and yolk sac — six structures.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The rostral neuropore closes about day 25; the caudal closes about day 27–28. What is the closure spread, and what does it mean for the tube during those days?',
              solution: [
                'Setup: the spread is the caudal midpoint minus the rostral mark.',
                'Now the marks: the rostral end prices at 25 days; the caudal range 27–28 prices at $27.5$ days.',
                'So the spread: $27.5 - 25 = 2.5$ days.',
                'Check the state of the tube: fusion began about day 22 in the cervical region, so for the last 2.5 days both ends are open at once while the zip runs outward.',
                'Hence the closure spread is 2.5 days — the window during which the tube is never fully sealed.',
              ],
              answer: 'About 2.5 days — rostral sealed at 25, caudal closing at 27–28, both ends open together for the last stretch.',
              figures: [
                {
                  caption: 'Figure 6 (solution) · The closure timeline mini: day 18 plate, day 22 fusion, day 25 rostral, day 27–28 caudal — the 2.5 day spread marked.',
                  svg: f71Sol2({ aria: 'the closure timeline mini with day ticks for the plate, fusion, rostral closure and caudal closure and the 2.5 day spread arrow' }),
                },
              ],
            },
            {
              q: 'Gastrulation builds three germ layers. Name them and give one fate each — then say which layer folds the neural tube.',
              solution: [
                'Setup: the fate strip has three rows, so name each layer with its stream.',
                'Now the outer stream: ectoderm — it folds the neural tube and covers the body as the skin’s epidermis.',
                'So the middle stream: mesoderm — muscle, bone, vessels and the heart; and the inner stream: endoderm — the gut lining and the airway.',
                'Check the spine of the lesson: the tube comes from the ectoderm — the neural plate is a slab of ectoderm thickened about day 18.',
                'Hence ectoderm folds the tube; mesoderm builds the middle machinery; endoderm lines the gut and the airway.',
              ],
              answer: 'Ectoderm (neural tube and epidermis — the tube layer), mesoderm (muscle, bone, vessels, heart), endoderm (gut lining, airway).',
              figures: [
                {
                  caption: 'Figure 7 (solution) · The fate strip of the three layers: ectoderm to the tube and epidermis, mesoderm to the middle machinery, endoderm to the linings.',
                  svg: f71Sol3({ aria: 'the three layer fate strip with ectoderm, mesoderm and endoderm rows and their fates' }),
                },
              ],
            },
            {
              q: 'The neural plate appears about day 18 and fusion begins about day 22 in the cervical region. Restate the closing program with all four pinned marks in order.',
              solution: [
                'Setup: the closing program is a timeline, so lay the marks left to right.',
                'Now the first mark: about day 18 the neural plate thickens in the back’s ectoderm.',
                'So the second: about day 22 fusion begins at the cervical region — the zip point.',
                'Check the last two: the rostral neuropore seals about day 25 and the caudal about day 27–28.',
                'Hence the program: plate at 18, zip at 22, rostral sealed at 25, caudal sealed at 27–28.',
              ],
              answer: 'Plate about day 18, fusion about day 22 (cervical), rostral neuropore about day 25, caudal neuropore about day 27–28.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Recompute the somite census: the regional counts are 4, 8, 12, 5 and 5 pairs, with 8 to 10 tail pairs. Give the range and the daily rate.',
              solution: [
                'Setup: the census closes by region, so sum the five trunk counts first.',
                'Now the trunk sum: $4 + 8 + 12 + 5 + 5 = 34$ pairs.',
                'So the tail range: 8 to 10 pairs takes the total from $34 + 8 = 42$ to $34 + 10 = 44$ — the pinned 42–44.',
                'Check the rate: the blocks appear from about day 20 at about 3 pairs a day — the metronome behind the census.',
                'Hence about 42–44 somite pairs, arriving at about 3 per day from day 20.',
              ],
              answer: 'About 42–44 pairs — 4 + 8 + 12 + 5 + 5 = 34 trunk pairs plus 8 to 10 tail pairs, at about 3 per day from day 20.',
            },
            {
              q: 'One map, two failures. State the unclosed structure and the named defect for a rostral failure and for a caudal failure, and price the combined receipt.',
              solution: [
                'Setup: the failure map reads by end, so price each end separately.',
                'Now the rostral end: an open rostral neuropore means the brain roof never forms — anencephaly, fatal.',
                'So the caudal end: an open caudal neuropore leaves the tail end open with meninges and cord bulging — spina bifida, the myelomeningocele form.',
                'Check the receipt: all neural tube defects together touch about 1 per 1000 births, population dependent.',
                'Hence rostral failure is anencephaly, caudal failure is spina bifida (myelomeningocele), and the combined receipt is about 1 per 1000 births.',
              ],
              answer: 'Rostral open: anencephaly (fatal). Caudal open: spina bifida — myelomeningocele. Together: about 1 per 1000 births.',
            },
            {
              q: 'Convert the folate doses: the trial gave 4 mg a day; the public register gives 400 µg a day. Price the ratio and name the registers each dose belongs to.',
              solution: [
                'Setup: convert to one unit before any ratio — micrograms on both sides.',
                'Now the conversion: $4 \\text{ mg} = 4000 \\text{ µg}$.',
                'So the ratio: $4000 \\div 400 = 10$ — the trial dose is 10 times the public dose.',
                'Check the registers: 4 mg belongs to the trial register (recurrence, selected high-risk group); 400 µg belongs to the public register (the whole planning population).',
                'Hence the ratio is 10, and the doses are not interchangeable — trial and public never swap.',
              ],
              answer: '4 mg = 4000 µg; the trial dose is 10 times the public 400 µg — two different registers.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Separate the two folate receipts: the trial’s 72% and the population’s up-to-about-70%. What does each number price, and why does $0.72 > 0.70$ not make the trial the public advice?',
              solution: [
                'Setup: each receipt has three parts — dose, population, outcome — so price all three for each register.',
                'Now the trial register: 4 mg a day, women with a previous affected pregnancy, and the outcome is recurrence — reduced by 72% ($0.72$).',
                'So the public register: 400 µg a day periconceptional, the whole planning population, and the outcome is first occurrence — reduced by up to about 70% ($0.70$).',
                'Check the comparison: $0.72 > 0.70$ compares a selected high-risk recurrence group at a 10-times dose against everyone else at the small dose — different groups, different doses, different outcomes.',
                'Hence 72% prices the trial’s recurrence receipt and about-70% prices the public first-occurrence register — the numbers never swap registers.',
              ],
              answer: 'Trial: 4 mg, high-risk recurrence, 72%. Public: 400 µg, first occurrences, up to about 70% — the comparison crosses dose, group and outcome, so neither number substitutes for the other.',
            },
            {
              q: 'Design the clinic’s one-minute route from gametes to a closed tube: list the pinned marks in order and the honest folate line you would say aloud.',
              solution: [
                'Setup: a route must be re-derivable, so hang every stop on a pinned mark.',
                'Now the gamete stops: 46 halves to 23; the ampulla hosts the meeting; the oocyte funnel prices 0.20 at puberty and 0.001 ovulated.',
                'So the journey stops: morula about day 3 (12–16 cells), blastocyst about day 5, implantation day 6–7 to day 11–12.',
                'Check the week-three stops: primitive streak about day 15, three germ layers, neural plate about day 18, fusion about day 22, neuropores closed by day 25 and day 27–28.',
                'Hence the spoken line: take your 400 µg a day periconceptional — it buys up to about 70% fewer first-occurrence tube defects; the 72% belongs to the 4 mg trial register for recurrence.',
              ],
              answer: 'Halve 46 to 23; morula day 3; blastocyst day 5; implantation to day 11–12; streak day 15; plate day 18; fusion day 22; neuropores 25 and 27–28 — and say the public line: 400 µg, up to about 70% of first occurrences.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Audit the zip: why does the tube stay vulnerable for the last 2.5 days, and what does each end’s failure price? Justify with the pinned marks.',
              solution: [
                'Setup: an audit must close every claim on a mark, so take the marks in order.',
                'Now the zip point: fusion begins about day 22 in the cervical region and runs in both directions.',
                'So the ends: the rostral neuropore seals about day 25 and the caudal about day 27–28 — midpoint $27.5$, a spread of $27.5 - 25 = 2.5$ days.',
                'Check the vulnerability: during those 2.5 days both ends are open at once, so an insult can reach a tube still open at one or both ends.',
                'Check the receipts: a rostral failure is anencephaly; a caudal failure is spina bifida (myelomeningocele); together about 1 per 1000 births.',
                'Hence the zip’s last 2.5 days are the lesson’s danger window, and each end carries its own named receipt.',
              ],
              answer: 'Fusion starts day 22 (cervical); rostral seals day 25, caudal day 27–28 — a 2.5-day spread with both ends open; rostral failure prices anencephaly, caudal failure spina bifida, about 1 per 1000 births together.',
            },
            {
              q: 'Audit the two folate registers as a whole: dose conversion, ratio, receipts, and the honesty that lets both numbers be quoted together.',
              solution: [
                'Setup: the audit has four moves — convert, ratio, receipts, honesty — so run them in order.',
                'Now the conversion and ratio: $4 \\text{ mg} = 4000 \\text{ µg}$, and $4000 \\div 400 = 10$ — the trial dose is 10 times the public dose.',
                'So the receipts: the trial prices recurrence in a selected high-risk group at 72% ($0.72$); the public register prices first occurrences at up to about 70% ($0.70$).',
                'Check the honesty: $0.72 > 0.70$ is not a competition — the two numbers price different groups, doses and outcomes, so quoting both together is honest only with the registers named.',
                'Check the clinic line: for a planning patient the public register speaks — 400 µg a day, periconceptional — while the 4 mg trial receipt stays a studied high-risk protocol.',
                'Hence the two registers quote together cleanly: trial 4 mg, recurrence, 72%; public 400 µg, first occurrences, up to about 70% — one dose ratio of 10, zero swaps.',
              ],
              answer: 'Convert 4 mg to 4000 µg; ratio 10; trial receipt 72% recurrence, public receipt up to about 70% of first occurrences; the honesty is naming the register before every number.',
            },
          ],
        },
      ],
    },
  ],
}

/* ================================================================
   ANATOMY 7.2 · The Heart’s Septation Registers — seat B (orchestrator
   direct-write, RUN 58: the wave and the first solo relaunch died EMPTY —
   the run-56/57 ladder). Vivid palette + svg helpers, prefixed a72/f72.
   The beat comes first: tube -> loop -> septa -> the shunt flip at birth.
   ================================================================ */

const a72 = {
  structure: '#16a34a',
  ink: '#166534',
  mid: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  conn: '#d97706',
  accent: '#ea580c',
  warn: '#dc2626',
  tintA: '#fef3c7',
  tintB: '#ffedd5',
  sep: '#fcd34d',
  grid: '#5eead4',
  white: '#ffffff',
  inkOnPaper: '#1c1917',
  paper: '#fffdf5',
} as const

const a72FONT = 'system-ui, sans-serif'

function f72Svg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${a72FONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${a72.paper}"/>` +
    inner +
    '</svg>'
  )
}

function f72Txt(
  x: number, y: number, s: string,
  o?: { size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; bold?: boolean },
): string {
  const size = o?.size ?? 13
  const fill = o?.fill ?? a72.ink
  const anchor = o?.anchor ?? 'start'
  const weight = o?.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function f72Line(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function f72Dot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function f72Arrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
  const sw = w ?? 2
  const dx = x2 - x1
  const dy = y2 - y1
  const L = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / L
  const uy = dy / L
  const hx = x2 - ux * 8
  const hy = y2 - uy * 8
  const px = -uy * 3.6
  const py = ux * 3.6
  return (
    `<line x1="${x1}" y1="${y1}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>` +
    `<polygon points="${x2},${y2} ${(hx + px).toFixed(1)},${(hy + py).toFixed(1)} ${(hx - px).toFixed(1)},${(hy - py).toFixed(1)}" fill="${stroke}"/>`
  )
}

function f72Rrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function f72Label(x: number, y: number, s: string, color: string): string {
  const wBox = Math.max(28, s.length * 7.2 + 16)
  return (
    f72Rrect(x, y - 15, wBox, 22, 11, a72.tintB, color, 1.4) +
    f72Txt(x + wBox / 2, y, s, { size: 11.5, fill: a72.inkOnPaper, anchor: 'middle', bold: true })
  )
}

/* ---------- body figures ---------- */

function f72Fig1(): string {
  const parts: string[] = []
  parts.push(f72Txt(200, 24, 'The heart tube and its loop', { size: 15, fill: a72.ink, anchor: 'middle', bold: true }))
  const names = ['truncus', 'bulbus', 'ventricle', 'atrium', 'sinus']
  const xs = [24, 102, 180, 258, 336]
  for (let i = 0; i < 5; i++) {
    parts.push(f72Rrect(xs[i], 46, 64, 40, 8, i % 2 === 0 ? a72.tintA : a72.tintB, a72.structure, 1.6))
    parts.push(f72Txt(xs[i] + 32, 70, names[i], { size: 10.5, fill: a72.tealInk, anchor: 'middle', bold: true }))
  }
  parts.push(f72Txt(200, 104, 'five segments, days 21 to 22 — the tubes fuse', { size: 11.5, fill: a72.mid, anchor: 'middle' }))
  parts.push(f72Line(60, 150, 60, 330, a72.structure, 2))
  parts.push(f72Line(60, 330, 190, 330, a72.structure, 2))
  parts.push(f72Line(190, 330, 190, 170, a72.accent, 2))
  parts.push(f72Arrow(190, 170, 190, 156, a72.accent, 2))
  parts.push(f72Label(66, 158, 'bulbus grows', a72.conn))
  parts.push(f72Label(100, 322, 'the U-bend, days 23 to 28', a72.accent))
  parts.push(f72Txt(122, 205, 'ventricle', { size: 11.5, fill: a72.warn, anchor: 'start', bold: true }))
  parts.push(f72Txt(30, 205, 'atrium', { size: 11.5, fill: a72.tealInk, anchor: 'start' }))
  parts.push(f72Txt(196, 300, 'the ventricle swings left and down', { size: 11.5, fill: a72.mid, anchor: 'start' }))
  parts.push(f72Txt(200, 376, 'cords day 18-19 — tube day 22 — first beats day 22-23', { size: 11.5, fill: a72.tealInk, anchor: 'middle' }))
  return f72Svg(400, 396, 'The heart tube segments and the U loop with day windows', parts.join(''))
}

function f72Fig2(): string {
  const parts: string[] = []
  parts.push(f72Txt(210, 24, 'The foramen ovale: a two-door window', { size: 15, fill: a72.ink, anchor: 'middle', bold: true }))
  parts.push(f72Rrect(40, 50, 340, 250, 12, a72.tintA, a72.structure, 2))
  parts.push(f72Txt(210, 76, 'right atrium side', { size: 11.5, fill: a72.tealInk, anchor: 'middle' }))
  parts.push(f72Rrect(70, 100, 130, 170, 8, a72.white, a72.teal, 2))
  parts.push(f72Txt(135, 196, 'septum', { size: 12, fill: a72.tealInk, anchor: 'middle', bold: true }))
  parts.push(f72Txt(135, 212, 'primum', { size: 12, fill: a72.tealInk, anchor: 'middle', bold: true }))
  parts.push(f72Txt(135, 228, 'the soft door', { size: 10.5, fill: a72.mid, anchor: 'middle' }))
  parts.push(f72Rrect(200, 92, 150, 40, 8, a72.tintB, a72.accent, 2))
  parts.push(f72Txt(275, 117, 'septum secundum', { size: 11.5, fill: a72.accent, anchor: 'middle', bold: true }))
  parts.push(f72Txt(275, 160, 'the stiff rim', { size: 10.5, fill: a72.warn, anchor: 'middle' }))
  parts.push(f72Txt(275, 176, 'leaves a gap', { size: 10.5, fill: a72.warn, anchor: 'middle' }))
  parts.push(f72Arrow(320, 200, 220, 200, a72.conn, 2.4))
  parts.push(f72Txt(268, 192, 'fetal flow', { size: 11, fill: a72.conn, anchor: 'middle', bold: true }))
  parts.push(f72Txt(268, 216, 'right to left', { size: 10.5, fill: a72.conn, anchor: 'middle' }))
  parts.push(f72Arrow(200, 240, 250, 240, a72.warn, 1.6))
  parts.push(f72Txt(292, 244, 'at birth: the flip', { size: 10.5, fill: a72.warn, anchor: 'start' }))
  parts.push(f72Line(200, 250, 200, 300, a72.accent, 1.4, '4 3'))
  parts.push(f72Txt(206, 282, 'the door shuts against the rim', { size: 10.5, fill: a72.tealInk, anchor: 'start' }))
  parts.push(f72Txt(210, 326, 'the overlap is the craft — the rim hangs over the door', { size: 11.5, fill: a72.tealInk, anchor: 'middle' }))
  parts.push(f72Txt(210, 356, 'function: closed at the first breath — anatomy: fused within about a year', { size: 11.5, fill: a72.mid, anchor: 'middle' }))
  return f72Svg(420, 384, 'The two septa and the foramen ovale overlap with the birth flip', parts.join(''))
}

function f72Fig3(): string {
  const parts: string[] = []
  parts.push(f72Txt(230, 24, 'Where each septation defect sits', { size: 15, fill: a72.ink, anchor: 'middle', bold: true }))
  parts.push(f72Rrect(60, 44, 150, 140, 10, a72.tintA, a72.structure, 2))
  parts.push(f72Rrect(250, 44, 150, 140, 10, a72.tintB, a72.accent, 2))
  parts.push(f72Txt(135, 66, 'right atrium', { size: 11.5, fill: a72.tealInk, anchor: 'middle', bold: true }))
  parts.push(f72Txt(325, 66, 'left atrium', { size: 11.5, fill: a72.accent, anchor: 'middle', bold: true }))
  parts.push(f72Line(210, 44, 210, 184, a72.teal, 2.6))
  parts.push(f72Dot(210, 96, 7, a72.conn, a72.ink))
  parts.push(f72Line(210, 103, 110, 183, a72.conn, 1.3, '3 3'))
  parts.push(f72Label(20, 201, 'primum or secundum ASD', a72.conn))
  parts.push(f72Rrect(60, 210, 150, 150, 10, a72.tintA, a72.structure, 2))
  parts.push(f72Rrect(250, 210, 150, 150, 10, a72.tintB, a72.accent, 2))
  parts.push(f72Txt(135, 232, 'right ventricle', { size: 11.5, fill: a72.tealInk, anchor: 'middle', bold: true }))
  parts.push(f72Txt(325, 232, 'left ventricle', { size: 11.5, fill: a72.accent, anchor: 'middle', bold: true }))
  parts.push(f72Line(210, 210, 210, 360, a72.teal, 2.6))
  parts.push(f72Dot(210, 236, 7, a72.warn, a72.ink))
  parts.push(f72Line(210, 243, 300, 205, a72.warn, 1.3, '3 3'))
  parts.push(f72Label(228, 201, 'membranous VSD', a72.warn))
  parts.push(f72Dot(210, 330, 6, a72.conn, a72.ink))
  parts.push(f72Line(210, 336, 130, 362, a72.conn, 1.3, '3 3'))
  parts.push(f72Label(60, 381, 'muscular VSD', a72.conn))
  parts.push(f72Rrect(430, 60, 210, 130, 10, a72.white, a72.warn, 2))
  parts.push(f72Txt(535, 84, 'tetralogy of Fallot — four', { size: 11.5, fill: a72.warn, anchor: 'middle', bold: true }))
  const tof = ['pulmonary stenosis', 'overriding aorta', 'ventricular septal defect', 'right ventricle muscle grows']
  for (let i = 0; i < 4; i++) {
    parts.push(f72Txt(446, 110 + i * 20, tof[i], { size: 11, fill: a72.ink, anchor: 'start' }))
  }
  parts.push(f72Rrect(430, 214, 210, 96, 10, a72.white, a72.teal, 2))
  parts.push(f72Txt(535, 240, 'AVSD — the cushions fail', { size: 11.5, fill: a72.tealInk, anchor: 'middle', bold: true }))
  parts.push(f72Txt(535, 262, 'a hole at the crossing', { size: 11, fill: a72.ink, anchor: 'middle' }))
  parts.push(f72Txt(535, 282, 'Down syndrome link', { size: 11, fill: a72.ink, anchor: 'middle' }))
  parts.push(f72Txt(400, 408, 'CHD touches about one in a hundred newborns — VSD is the most common single defect', { size: 11.5, fill: a72.tealInk, anchor: 'middle' }))
  return f72Svg(660, 426, 'The septation defect map on a four chambered heart', parts.join(''))
}

function f72Fig4(): string {
  const parts: string[] = []
  parts.push(f72Txt(210, 24, 'The ductus arteriosus and the shunt flip', { size: 15, fill: a72.ink, anchor: 'middle', bold: true }))
  parts.push(f72Rrect(30, 50, 150, 110, 10, a72.tintA, a72.structure, 2))
  parts.push(f72Txt(105, 74, 'in the fetus', { size: 12, fill: a72.tealInk, anchor: 'middle', bold: true }))
  parts.push(f72Line(50, 110, 100, 110, a72.conn, 3))
  parts.push(f72Arrow(100, 110, 150, 110, a72.conn, 3))
  parts.push(f72Txt(105, 100, 'blood skips', { size: 10.5, fill: a72.conn, anchor: 'middle' }))
  parts.push(f72Txt(105, 140, 'the lungs', { size: 10.5, fill: a72.conn, anchor: 'middle' }))
  parts.push(f72Rrect(240, 50, 150, 110, 10, a72.tintB, a72.accent, 2))
  parts.push(f72Txt(315, 74, 'after birth', { size: 12, fill: a72.accent, anchor: 'middle', bold: true }))
  parts.push(f72Line(260, 110, 310, 110, a72.warn, 3, '5 4'))
  parts.push(f72Txt(285, 96, 'the tube closes', { size: 10.5, fill: a72.warn, anchor: 'middle' }))
  parts.push(f72Txt(285, 140, 'the cord forms', { size: 10.5, fill: a72.warn, anchor: 'middle' }))
  parts.push(f72Line(105, 180, 345, 180, a72.structure, 1.6))
  parts.push(f72Dot(105, 180, 5, a72.teal))
  parts.push(f72Dot(345, 180, 5, a72.warn))
  parts.push(f72Txt(105, 200, 'birth', { size: 11, fill: a72.tealInk, anchor: 'middle', bold: true }))
  parts.push(f72Txt(345, 200, 'week 3', { size: 11, fill: a72.warn, anchor: 'middle', bold: true }))
  parts.push(f72Rrect(128, 170, 62, 20, 6, a72.conn, a72.ink, 1.4))
  parts.push(f72Txt(159, 184, '10 to 15 h', { size: 9.5, fill: a72.inkOnPaper, anchor: 'middle', bold: true }))
  parts.push(f72Line(255, 170, 75, 170, a72.accent, 1.4))
  parts.push(f72Txt(300, 172, 'weeks 1 to 3', { size: 10.5, fill: a72.accent, anchor: 'middle' }))
  parts.push(f72Txt(210, 236, 'function shuts fast — anatomy seals slow', { size: 12, fill: a72.ink, anchor: 'middle', bold: true }))
  parts.push(f72Txt(210, 262, 'three fetal shunts: ductus venosus, foramen ovale, ductus arteriosus', { size: 11.5, fill: a72.tealInk, anchor: 'middle' }))
  return f72Svg(420, 286, 'The ductus arteriosus closing timeline', parts.join(''))
}

/* ---------- solution mini-figures ---------- */

function f72Sol1(): string {
  const parts: string[] = []
  parts.push(f72Rrect(20, 20, 320, 120, 10, a72.tintA, a72.structure, 2))
  parts.push(f72Rrect(50, 50, 110, 60, 6, a72.white, a72.teal, 2))
  parts.push(f72Txt(105, 86, 'primum', { size: 11, fill: a72.tealInk, anchor: 'middle', bold: true }))
  parts.push(f72Rrect(180, 42, 130, 30, 6, a72.tintB, a72.accent, 2))
  parts.push(f72Txt(245, 62, 'secundum rim', { size: 10.5, fill: a72.accent, anchor: 'middle', bold: true }))
  parts.push(f72Arrow(320, 96, 240, 96, a72.conn, 2))
  parts.push(f72Txt(282, 88, 'the flap', { size: 10, fill: a72.conn, anchor: 'middle' }))
  parts.push(f72Txt(180, 158, 'the door sits UNDER the rim — pressure flips it shut at birth', { size: 11, fill: a72.tealInk, anchor: 'middle' }))
  return f72Svg(360, 172, 'The two door window mini diagram', parts.join(''))
}

function f72Sol2(): string {
  const parts: string[] = []
  parts.push(f72Line(30, 110, 370, 110, a72.structure, 1.6))
  parts.push(f72Dot(30, 110, 5, a72.teal))
  parts.push(f72Txt(30, 130, 'birth', { size: 11, fill: a72.tealInk, anchor: 'middle', bold: true }))
  parts.push(f72Rrect(50, 96, 62, 28, 6, a72.conn, a72.ink, 1.4))
  parts.push(f72Txt(81, 114, '10 to 15 h', { size: 9.5, fill: a72.inkOnPaper, anchor: 'middle', bold: true }))
  parts.push(f72Rrect(140, 96, 150, 28, 6, a72.tintB, a72.accent, 1.6))
  parts.push(f72Txt(215, 114, 'weeks 1 to 3: 168 to 504 h', { size: 9.5, fill: a72.inkOnPaper, anchor: 'middle', bold: true }))
  parts.push(f72Txt(340, 130, 'sealed', { size: 11, fill: a72.warn, anchor: 'middle', bold: true }))
  parts.push(f72Dot(340, 110, 5, a72.warn))
  parts.push(f72Txt(200, 160, 'one day to stop flowing — three weeks to become a ligament', { size: 11, fill: a72.tealInk, anchor: 'middle' }))
  return f72Svg(400, 174, 'The ductus closing hours bar', parts.join(''))
}

function f72Sol3(): string {
  const parts: string[] = []
  const feats = ['pulmonary stenosis', 'overriding aorta', 'VSD', 'RV muscle grows']
  for (let i = 0; i < 4; i++) {
    parts.push(f72Rrect(20, 20 + i * 34, 250, 26, 6, i % 2 === 0 ? a72.tintA : a72.tintB, a72.warn, 1.6))
    parts.push(f72Txt(34, 38 + i * 34, feats[i], { size: 11, fill: a72.inkOnPaper, anchor: 'start', bold: true }))
    parts.push(f72Dot(292, 33 + i * 34, 8, a72.white, a72.warn))
    parts.push(f72Txt(292, 37 + i * 34, String(i + 1), { size: 10, fill: a72.warn, anchor: 'middle', bold: true }))
  }
  parts.push(f72Txt(160, 172, 'the tetralogy: four defects, one shifted septum', { size: 11, fill: a72.tealInk, anchor: 'middle' }))
  return f72Svg(320, 186, 'The four features of tetralogy of Fallot', parts.join(''))
}

/* ================================================================
   the lesson object
   ================================================================ */

export const lessonAnat702: Lesson = {
  id: 'anat-the-hearts-septation-registers',
  number: '7.2',
  title: 'The Heart’s Septation Registers',
  concepts: [
    'heart tube',
    'looping',
    'endocardial cushions',
    'septum primum',
    'foramen ovale',
    'aorticopulmonary septum',
    'tetralogy of Fallot',
    'ductus arteriosus',
  ],
  objectives: [
    'Recount the heart-tube census: five segments, the fusion day, the first-beat window and the looping days.',
    'Explain the two-door craft of the atrial septum and the foramen ovale’s birth flip.',
    'Place each septation defect on the finished four-chambered heart and price the CHD census.',
    'Walk the spiral outflow septum and name the four features of tetralogy of Fallot.',
    'Convert the ductus arteriosus closure into hours and weeks and name the three fetal shunts.',
  ],
  prerequisites: ['anat-the-neural-tube-and-the-folate-honesty'],
  sources: ['moore-developing-human-register', 'langman-embryology-register', 'statpearls-cardiac-septation', 'cdc-chd-register'],
  blocks: [
    { kind: 'para', text: 'Lesson 7.1 built a flat plate and rolled it into a tube — the brain’s ancestor. This lesson follows the other tube, the one that starts pushing blood before the brain exists. A home picture first: imagine a long balloon of dough that begins to squeeze by itself on day 22 or 23, folds into a little U, and then builds four walls inside itself while it keeps beating. Nobody pauses the beating to renovate. That is the craft this lesson prices: five rooms rearranged into four chambers, with every seam named and every failure of every seam carrying a clinic consequence. The register is the exam’s favourite embryology because the answers map one-to-one onto real hearts on real wards.' },
    { kind: 'heading', text: 'The Tube That Beat First' },
    { kind: 'para', text: 'Start the clock at day 18 or 19. In the embryo’s middle, a horseshoe of cells decides to become blood vessels — the **cardiogenic cords** (cardio = heart; genic = born from). Think of two garden hoses laid side by side in the mud. By day 22 the two hoses zip together into one tube, and by day 22 or 23 the tube squeezes for the first time. The heart is the first working organ in the whole build. It has to be: from now on, every other construction site depends on delivered blood.' },
    { kind: 'callout', tone: 'definition', title: 'The heart tube', text: 'The heart tube is the single fused vessel that forms by day 22 and begins to contract by day 22 to 23. In five-year-old words: it is the first little pump — a soft straw that squeezes on its own before anything else in the body works.' },
    { kind: 'para', text: 'The tube is not one plain straw. Read it from head-end to tail-end and you meet five named segments. The **truncus arteriosus** exits at the top. The **bulbus cordis** follows. Then the **primitive ventricle**, then the **primitive atrium**, then the **sinus venosus** collecting at the back. Five rooms, pinned in the register: truncus, bulbus, ventricle, atrium, sinus. The engine re-counts them: five. Hold the order in your hand — it is the map for every later seam.' },
    { kind: 'para', text: 'Now the balloon folds. The bulbus and ventricle grow fastest, swing toward the right and then tuck under, forming a U between days 23 and 28. The ventricle ends up at the bottom-left; the atrium ends up on top, behind. This is **looping** — the heart’s origami fold. Why does it matter? Because the five rooms are now stacked in adult positions, and the internal walls that follow must be built to the NEW address list, not the old one. A wall built to the old addresses ends up in the wrong place — that is the deepest cause of the outflow defects later in this lesson.' },
    { kind: 'para', text: 'A word on how to carry these windows. Do not memorise them as loose trivia; chain them. The cords appear at day 18 to 19, so fusion CANNOT be earlier. Fusion completes by day 22, so the first beat CANNOT precede it. The loop spans days 23 to 28, so the internal walls that need adult addresses CANNOT start before the fold is under way. Each window leans on the last, and that chain is what the engine re-derives and what you should rehearse — a build schedule you can walk, not a list you can drop.' },
    { kind: 'figure', caption: 'Figure 7.2-1 — The heart tube’s five segments in their day 21-to-22 row, then the U-loop of days 23 to 28. The first-beat window (day 22 to 23) and the fusion day (day 22) are pinned; the ventricle’s swing is the fold every later wall must respect.', svg: f72Fig1() },
    { kind: 'callout', tone: 'insight', title: 'The beat precedes the blueprint', text: 'The heart beats from about day 22 to 23 — before the blood cells exist in number, before the brain, before the bones. Every seam you are about to study is welded on a running pump. That single fact explains why septation tolerates no pause and why defects are common: the crew renovates at speed.' },
    { kind: 'heading', text: 'The Atrial Septum: A Door Built in Two Pieces' },
    { kind: 'para', text: 'Between the two atria a wall must grow. The body builds it as a two-piece door with a deliberate overlap, and the overlap is the whole trick. Piece one: the **septum primum** (primum = first) — a thin sheet that grows down from the roof toward the cushions at the end of week 4. Piece two: the **septum secundum** (secundum = second) — a thick, stiff rim that grows down a little later, beside the first. Neither piece finishes the job alone, and that is on purpose. Two weak pieces make one clever wall.' },
    { kind: 'para', text: 'Follow piece one. As the primum grows down, the gap under its leading edge — the **ostium primum** (the first opening) — shrinks. But before it fully closes, small holes open IN the primum’s upper sheet and merge into a second opening, the **ostium secundum**. The sheet never becomes a solid plug. It stays a soft flap with a hole. Why? Because in the fetus the two atria must keep talking to each other: blood arriving from the placenta has to cross to the left side, since the fetal lungs do not work yet.' },
    { kind: 'para', text: 'Now piece two. The secundum grows down as a stiff rim — but it STOPS short, leaving a gap near the bottom. Picture a curtain rod that ends before the window does. The soft flap of the primum hangs under the stiff rim of the secundum. The **foramen ovale** (the oval window) is exactly this: the secundum’s rim over the primum’s flap. In the fetus, right-atrium pressure is higher, so blood pushes the flap open and crosses leftward. At birth the pressure flips — the left side now wins — and the flap is pushed UP against the rim, closing the door. Functionally it shuts at the first breath; anatomically, the two pieces usually fuse within about the first year.' },
    { kind: 'figure', caption: 'Figure 7.2-2 — The two-door window: the soft primum flap under the stiff secundum rim, the fetal right-to-left flow, and the birth flip that presses the flap shut. Functional closure at the first breath; anatomical fusion within about a year.', svg: f72Fig2() },
    { kind: 'callout', tone: 'definition', title: 'Foramen ovale', text: 'The foramen ovale is the fetal opening between the atria, formed by the offset overlap of the stiff septum secundum above and the soft septum primum below. In five-year-old words: it is a flap door — the wind of the womb holds it open, and the first breath slams it gently shut.' },
    { kind: 'heading', text: 'The Cushions and the Ventricular Wall' },
    { kind: 'para', text: 'Midway down the heart, where atrium meets ventricle, two swelling banks grow toward each other — the **endocardial cushions** (endo = inner; a cushion is a soft pad). They meet and fuse around week 5. Their fusion does three jobs at once: it splits the single atrioventricular canal into right and left canals, it forms the upper board of the ventricular wall, and it seals the lowest edge of the atrial primum. When the cushions fail, the defect sits exactly at the crossing point — the **atrioventricular septal defect** (AVSD), the signature hole of Down syndrome. One seam, three consequences.' },
    { kind: 'para', text: 'Below the cushions, the big ventricle must split in two. A muscular ridge grows up from the floor at week 4 — the **muscular ventricular septum**. It rises like a mountain range but cannot reach the roof by itself; a gap remains at the top. The gap is closed by teamwork: the fused cushions come down and the bulbar ridges of the outflow tract come around, and by the END OF WEEK 7 the **membranous septum** — the thin, sheet-like top panel — is complete. Week 4 starts the muscular wall; week 7 finishes the membranous top. Both numbers are pinned.' },
    { kind: 'para', text: 'Here is the census the clinic prices. Congenital heart defects touch about one in a hundred newborns — roughly ten in a thousand, about one percent. Within that pool, the **ventricular septal defect (VSD)** is the most common single defect, around a quarter to nearly a third of all cases. And within VSDs, the membranous type — the late-finishing panel — is the most common subtype. Learn the ladder: one percent of births, VSD the leader, membranous VSD the leader’s leader. Each rung is pinned arithmetic the engine re-derives.' },
    { kind: 'figure', caption: 'Figure 7.2-3 — The defect map: primum and secundum atrial defects on the atrial wall, the membranous and muscular VSD sites on the ventricular wall, the cushion-failure AVSD, and the tetralogy panel. The CHD census — about one in a hundred births, VSD the most common — is pinned beneath.', svg: f72Fig3() },
    { kind: 'callout', tone: 'warn', title: 'The top panel finishes last', text: 'The membranous septum is the last seam to close in the whole heart — end of week 7. Last-seamed places fail most often. When you later meet a ventricular septal defect in a child, remember the builder’s order: the mountain rose in week 4, the ceiling only arrived in week 7, and the joint between them is the classic hole.' },
    { kind: 'heading', text: 'The Outflow Tract Spirals' },
    { kind: 'para', text: 'At the top of the heart, one great vessel must become two — the aorta and the pulmonary artery. The trick is a **spiral septum**: two ridges in the truncus grow toward each other while TWISTING around each other, like a barber’s pole, during weeks 5 to 7. The cells that steer the twist migrate in from the **neural crest** — the same fold-crest cells 7.1 named. The spiral is not decoration: it lands the aorta on the LEFT ventricle and the pulmonary artery on the RIGHT ventricle, crossed like a proper plumber’s crossover.' },
    { kind: 'para', text: 'Now the two classic failures. If the septum grows straight instead of spiralling, the vessels connect to the wrong ventricles: the aorta leaves the right ventricle and the pulmonary artery leaves the left — **transposition of the great arteries (TGA)**. Two separate circuits that never meet; the baby survives only on the shunts this lesson already knows. If the septum divides UNEQUALLY — shifted forward and to the right — the pulmonary exit is squeezed and four findings gather at once: **pulmonary stenosis** (the squeezed exit), an **overriding aorta** (the aorta straddles the wall), a **ventricular septal defect** (the wall under it fails to close) and **right ventricular hypertrophy** (the right pump’s muscle grows from pushing hard). Four features, one shifted septum: the **tetralogy of Fallot** — the most common cyanotic congenital heart disease. The engine counts the four; you should too.' },
    { kind: 'example', title: 'Counting the tetralogy from one shift', steps: [
        'Setup: the aorticopulmonary septum divides the outflow tract unequally, shifted toward the front and the right.',
        'Now, the pulmonary exit under the shift is narrowed — that is the pulmonary stenosis, feature one.',
        'So, the aorta, not fully separated, straddles the ventricular wall — the overriding aorta, feature two.',
        'So, the wall beneath the straddling aorta cannot close — the ventricular septal defect, feature three.',
        'Hence, the right ventricle pumps against the narrow exit and its muscle thickens — right ventricular hypertrophy, feature four. One shift, four features: the tetralogy.',
      ] },
    { kind: 'heading', text: 'The Ductus Arteriosus and the Shunt Flip' },
    { kind: 'para', text: 'One vessel of the arch system deserves its own register: the **ductus arteriosus**, built from the distal part of the LEFT sixth arch. In the fetus it is a bypass road — it connects the pulmonary artery to the aorta so blood skips the unopened lungs. At birth three shunts are running: the **ductus venosus** (bypassing the liver), the **foramen ovale** (atria to atria) and the **ductus arteriosus** (pulmonary artery to aorta). The engine pins the count at three; the exams ask for the trio by name.' },
    { kind: 'para', text: 'When the first breath floods the lungs, lung pressure collapses, blood rushes INTO the lungs, and the bypass road loses its traffic. The ductus closes FUNCTIONALLY fast — within about 10 to 15 hours, well inside the first day. (Check the arithmetic: 15 hours is under half of 24.) Anatomical sealing is slower: fibrous knitting turns the closed tube into a cord over about one to three weeks — 168 to 504 hours — and the finished cord is the **ligamentum arteriosum**. Fast function, slow anatomy: the two clocks are pinned separately, and the exams price them separately.' },
    { kind: 'figure', caption: 'Figure 7.2-4 — The shunt flip: the fetal bypass skips the lungs; after birth the tube closes — function in 10 to 15 hours, anatomy over weeks 1 to 3 as the ligamentum arteriosum. The three fetal shunts are named beneath.', svg: f72Fig4() },
    { kind: 'callout', tone: 'warn', title: 'A patent bypass is a real finding', text: 'If the ductus stays open — a patent ductus arteriosus — blood keeps shunting after birth. The register you already have explains the levers: prostaglandins keep the bypass open, so a prostaglandin blocker (an anti-inflammatory such as indomethacin or ibuprofen) can close it in some babies. Know the two clocks from Figure 7.2-4 before you meet the drug decisions on the ward.' },
    { kind: 'heading', text: 'The Valves Are Cushion Work Too' },
    { kind: 'para', text: 'One more product of the same soft pads deserves its own paragraph, because the exams slide it in sideways. The **atrioventricular valves** — the tricuspid on the right and the mitral on the left — are carved out of cushion tissue and the ventricular walls beneath it. Picture a soft pad being trimmed from its edges while its centre stays tethered by thin strands, the future chordae, that anchor it to the pump pillars below. The valve is literally the leftover of the pad after the carving — which is why cushion failure can produce both a hole (the AVSD you met) and a leaky or stuck valve in the same child. One material, two failure families.' },
    { kind: 'para', text: 'The semilunar valves — the three-cusp doors of the aorta and the pulmonary artery — belong to the outflow story instead. They arise from the same bulbar ridges that finish the membranous panel and the spiral, hollowed at their junctions into three little pockets each. This is why outflow defects so often travel with valve problems: the ridge that builds the wall also builds the door. When a stem pairs a murmur with a septal finding, the shared cushion-and-ridge origin is usually the reason — one construction crew, two products, one disturbance touching both.' },
    { kind: 'para', text: 'Put the whole lesson’s crew on one clipboard. The cushions work the middle: canals, AV septum, AV valves, the membranous top. The bulbar ridges work the top: spiral, outflow valves, the membranous panel’s share. The muscular floor works itself, rising at week 4. And the neural crest supervises the spiral at weeks 5 to 7. Every septation defect you will ever be asked about is a disturbance of one of those four crews — and every window you quote must come from this register, not from memory. That is what it means to price embryology for the clinic.' },
    { kind: 'table', caption: 'Table 7.2-B — The three fetal shunts and their after-birth receipts: what each bypasses, what it becomes, and its pinned clock.', head: ['Fetal shunt', 'What it bypasses', 'The after-birth receipt'], rows: [
        ['ductus venosus', 'the liver’s sinus network', 'the ligamentum venosum — a cord on the liver’s under-surface'],
        ['foramen ovale', 'the lungs (atria to atria)', 'the flap pressed onto the rim at the first breath; fusion within about a year'],
        ['ductus arteriosus', 'the lungs (vessel to vessel)', 'function closes in 10 to 15 hours; the cord is the ligamentum arteriosum by weeks 1 to 3'],
      ] },
    { kind: 'callout', tone: 'historical', title: 'The bypass Galen saw but could not explain', text: 'Galen dissected the fetal bypass vessels in the second century and could not say why they existed. Harvey’s circulation (1628) framed the question, and only the embryology answers it: the bypass runs because the lungs are not yet working, and it seals when they begin.' },
    { kind: 'heading', text: 'Worked Illustrations' },
    { kind: 'example', title: 'Walk the first-beat ladder (days 18-19 to 23-28)', steps: [
        'Setup: the pin register gives four windows — cords at days 18 to 19, fusion at day 22, first beats at day 22 to 23, looping across days 23 to 28.',
        'Now, check the order: 18.5 to 22 to 22.5 to a loop ending at 28 — each window opens after the last one closes. The ladder climbs without overlap.',
        'So, read the ladder aloud as a build: vessels named, tubes joined, pump started, rooms rotated.',
        'Hence, any question asking what the heart does by day 23 has a pinned answer: it is already beating, inside a loop that finishes by day 28.',
      ] },
    { kind: 'example', title: 'Convert the ductus clocks into hours', steps: [
        'Setup: functional closure is pinned at 10 to 15 hours; anatomical closure at 1 to 3 weeks.',
        'Now, convert the weeks: one week is 168 hours (24 times 7) and three weeks are 504 hours.',
        'So, the function clock reads 10 to 15 hours and the anatomy clock reads 168 to 504 hours — the anatomy clock is more than ten times longer.',
        'Hence, the honest sentence for the ward: the bypass stops within the first day, but the scar that proves it takes weeks — and the proof is called the ligamentum arteriosum.',
      ], figures: [{ svg: f72Sol2(), caption: 'The two clocks on one axis: the fast functional bar and the slow anatomical bar.' }] },
    { kind: 'example', title: 'Price the CHD census ladder', steps: [
        'Setup: the register pins congenital heart disease at about one percent of live births.',
        'Now, convert: one percent is ten per thousand births — a hospital with 4,000 births a year expects about 40 affected newborns.',
        'So, inside that pool the most common single defect is the ventricular septal defect, roughly a quarter to a third of all congenital heart disease — and its most common subtype is the membranous VSD, the panel finished last in week 7.',
        'Hence, the ladder — one percent, then VSD, then membranous — re-derives the three pinned numbers from one another; each rung is checkable arithmetic, not memory.',
      ] },
    { kind: 'example', title: 'Build the two-door window on paper', steps: [
        'Setup: draw two atria and grow the primum sheet downward from the roof, leaving an opening below.',
        'Now, open small holes in the primum’s upper sheet and merge them — the ostium secundum. The flap stays perforated on purpose.',
        'So, grow the secundum as a thick rim that stops short, leaving a gap near the floor. The rim hangs OVER the flap.',
        'Hence, you have drawn the foramen ovale: fetal flow pushes the flap open; the birth flip presses it against the rim. A door and a doorstop — both pieces named, both jobs pinned.',
      ], figures: [{ svg: f72Sol1(), caption: 'The finished window: the soft door under the stiff rim, with the flap direction marked.' }] },
    { kind: 'heading', text: 'The Register Table' },
    { kind: 'table', caption: 'Table 7.2-A — The septation register at a glance: every event with its pinned window and its failure receipt.', head: ['Event', 'Window', 'The receipt when it fails'], rows: [
        ['Cardiogenic cords named', 'days 18-19', '— (the ground, not a seam)'],
        ['Tubes fuse; first beats', 'day 22; day 22-23', 'early failure is incompatible with the build'],
        ['Looping', 'days 23-28', 'rooms at wrong addresses; outflow misalignment'],
        ['Cushions fuse (AV septum)', 'week 5', 'AVSD — the Down syndrome signature'],
        ['Muscular ventricular septum rises', 'week 4', 'large muscular VSD (less common)'],
        ['Membranous panel completed', 'end of week 7', 'membranous VSD — the most common defect'],
        ['Spiral outflow septum', 'weeks 5-7', 'TGA (no twist) or tetralogy (unequal split)'],
        ['Ductus closes — function', '10-15 hours after birth', 'patent ductus — the bypass keeps running'],
        ['Ductus seals — anatomy', 'weeks 1-3', 'the ligamentum arteriosum is the proof'],
      ] },
    { kind: 'terms', items: [
        { term: 'bulbus cordis', def: 'The outflow segment of the heart tube; its walls help finish the membranous septum and remodel into the right ventricle’s outflow.' },
        { term: 'ostium secundum', def: 'The opening that forms IN the septum primum by coalescing perforations — the designed hole that keeps the fetal atria talking.' },
        { term: 'endocardial cushion', def: 'A soft pad of mesenchyme in the atrioventricular canal; the fused pair forms the AV septum, the valve skeletons and the membranous septum’s top.' },
        { term: 'aorticopulmonary septum', def: 'The spiral wall dividing the truncus into aorta and pulmonary artery, steered by neural crest cells across weeks 5 to 7.' },
        { term: 'ligamentum arteriosum', def: 'The fibrous cord that the closed ductus arteriosus becomes within weeks 1 to 3; the anatomical receipt of the shunt flip.' },
        { term: 'transposition of the great arteries', def: 'The non-spiral failure: aorta from the right ventricle, pulmonary artery from the left — two circuits that only the fetal shunts connect.' },
      ] },
    { kind: 'derivation', title: 'Why the flap door needs a rim', statement: 'Show that the foramen ovale requires BOTH the perforated flap and the overhanging rim — and what each piece contributes at birth.', steps: [
        { label: 'The fetal need', explanation: 'The lungs are closed for business, so most returning blood must cross from the right atrium to the left. A solid wall would strand the circulation.' },
        { label: 'The primum’s job', explanation: 'A soft, perforated flap lets flow pass when pushed from the right — the ostium secundum keeps even the flap from blocking the traffic.' },
        { label: 'The secundum’s job', explanation: 'A stiff rim provides the surface the flap can be pressed against — without it, a flap has no doorstop and closure is sloppy.' },
        { label: 'The birth flip', explanation: 'First breath drops the lung pressure; left-atrial pressure rises above right. The pressure difference pins the flap onto the rim.' },
        { label: 'The clocks', explanation: 'Function closes at the first breath (hours); the pieces fuse within about a year. Two clocks, two meanings — both pinned.' },
      ], result: 'Flap + rim + pressure flip = a one-way fetal valve that closes politely at birth — $10$ to $15$ hours for function, about a year for anatomy.' },
    { kind: 'formula', name: 'CHD census ladder', latex: '\\text{CHD} \\approx 1\\% \\; \\Rightarrow \\; 10 \\text{ per } 1000', note: 'About one in a hundred newborns; VSD the most common single defect (about a quarter to a third of cases), membranous VSD the leading subtype.' },
    { kind: 'formula', name: 'Ductus clocks', latex: '10\\text{–}15\\ \\text{h function} \\; < \\; 168\\text{–}504\\ \\text{h anatomy}', note: 'Functional closure inside the first day; anatomical closure over weeks 1 to 3 (168 to 504 hours) as the ligamentum arteriosum.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'NEET PG and FMGE/NEXT price the table directly: match each defect to its seam (cushions to AVSD, membranous panel to the common VSD, spiral septum to TGA versus tetralogy). USMLE Step 1 loves the shunt flip — expect a stem where a newborn turns blue only when the ductus closes, and expect the 10-to-15-hour functional clock. MCAT asks the pressure logic: why does higher right-atrial pressure in the fetus push the flap open, and what does the first breath change. Walk Figure 7.2-3 once before any exam; the map answers five question families at once.' },
    { kind: 'quiz', items: [
        { q: 'By which window has the heart tube already begun to beat?', options: ['day 22 to 23', 'week 6', 'day 35 to 38', 'week 10', 'only at birth'], answer: 0, explain: 'The register pins the first beats at day 22 to 23 — the heart is the first working organ. Week 6 and beyond are far too late, and the build could not wait for birth.' },
        { q: 'The foramen ovale stays open in the fetus because of which arrangement?', options: ['the septum primum is solid muscle', 'the cushions never fuse', 'the sinus venosus pumps across it', 'the truncus arteriosus stretches it', 'the secundum rim hangs over a soft primum flap'], answer: 4, explain: 'The craft is the offset overlap: a stiff rim (secundum) above a soft perforated flap (primum). The cushions fuse independently at the AV canal, and the truncus is outflow, not atrial.' },
        { q: 'The membranous ventricular septum is completed by the end of which week?', options: ['week 3', 'week 4', 'week 7', 'week 12', 'week 16'], answer: 2, explain: 'The muscular wall starts at week 4, but the membranous top panel is finished by the cushions and bulbar ridges at the end of week 7 — the last seam, hence the commonest VSD site.' },
        { q: 'Which set is the correct tetralogy of Fallot?', options: ['pulmonary stenosis, overriding aorta, VSD, right ventricular hypertrophy', 'ASD, VSD, PDA, pulmonary stenosis', 'TGA, VSD, aortic stenosis, RVH', 'pulmonary stenosis, ASD, VSD, LVH', 'overriding aorta, AVSD, TGA, RVH'], answer: 0, explain: 'One forward shift of the spiral septum gathers four findings: stenosis, overriding aorta, VSD and right ventricular hypertrophy — counted as four in the register and the most common cyanotic defect.' },
        { q: 'After birth, the ductus arteriosus closes functionally within about:', options: ['one week', '10 to 15 hours', 'one month', 'three months', 'it never closes'], answer: 1, explain: 'Function shuts fast — 10 to 15 hours, inside the first day. Anatomy takes weeks 1 to 3 (168 to 504 hours) to become the ligamentum arteriosum. The two clocks are pinned separately.' },
      ] },
    { kind: 'exercises', sets: [
        { level: 'L1', questions: [
            { q: 'Name the five segments of the heart tube in order, from the outflow end back.', solution: ['Setup: walk the tube from head-end to tail-end as the register lists them.', 'Now, the outflow pair first: truncus arteriosus, then bulbus cordis.', 'So, the chambers next: primitive ventricle, then primitive atrium.', 'Hence, the collector last: sinus venosus — five segments, in order.'], answer: 'Truncus arteriosus, bulbus cordis, primitive ventricle, primitive atrium, sinus venosus.' },
            { q: 'Which structure connects the pulmonary artery to the aorta in the fetus, and from which arch does it come?', solution: ['Setup: the fetal lungs are closed, so a bypass road is needed.', 'Now, the bypass is the ductus arteriosus.', 'So, the register pins its origin: the distal part of the LEFT sixth arch.', 'Hence, name both: the ductus arteriosus, from the left sixth arch.'], answer: 'The ductus arteriosus, from the distal left sixth arch.' },
          ] },
        { level: 'L2', questions: [
            { q: 'A newborn’s echo shows a hole at the atrioventricular crossing. Which embryological seam failed, and which genetic association is classic?', solution: ['Setup: locate the hole — at the crossing of atria and ventricles, the AV canal.', 'Now, the seam that splits that canal is the endocardial cushion pair, fused around week 5.', 'So, cushion failure produces the atrioventricular septal defect (AVSD).', 'Hence, the classic association is Down syndrome; the receipt is one seam, three jobs lost.'], answer: 'Failure of endocardial cushion fusion (week 5); classically associated with Down syndrome.' },
            { q: 'State the two clocks of ductus arteriosus closure with their pinned numbers.', solution: ['Setup: separate function from anatomy.', 'Now, function — the stop of flow — takes 10 to 15 hours after birth, inside the first day.', 'So, anatomy — the fibrous seal — takes 1 to 3 weeks, which is 168 to 504 hours.', 'Hence, the finished cord is the ligamentum arteriosum.'], answer: 'Function: 10 to 15 hours. Anatomy: weeks 1 to 3 (168 to 504 hours), becoming the ligamentum arteriosum.', figures: [{ svg: f72Sol2(), caption: 'The two clocks on one axis, re-drawn for the answer.' }] },
            { q: 'Why does the septum primum never become a solid plug?', solution: ['Setup: ask what the fetus needs the atrial wall to do.', 'Now, blood must keep crossing right-to-left while the lungs are unused.', 'So, holes open in the primum and merge into the ostium secundum — the flap stays perforated on purpose.', 'Hence, a solid plug would strand the fetal circulation; the perforation is the design.'], answer: 'Because fetal blood must keep crossing between the atria; the coalescing perforations (ostium secundum) keep the flap open by design.' },
          ] },
        { level: 'L3', questions: [
            { q: 'Draw the foramen ovale from its two pieces and explain the birth flip in four steps.', solution: ['Setup: grow the primum downward from the atrial roof — a soft sheet with an opening below.', 'Now, open merged holes in its upper part (the ostium secundum) and stop the growing secundum rim short, leaving a gap.', 'So, the rim now overhangs the flap: fetal right-atrial pressure pushes the flap open, blood crosses leftward.', 'Hence, at the first breath left pressure rises, the flap is pressed onto the rim — function closed in hours; fusion follows within about a year.'], answer: 'Primum flap under secundum rim; the birth pressure flip closes the door functionally at the first breath, anatomically within about a year.', figures: [{ svg: f72Sol1(), caption: 'The two-door window, the answer’s own drawing.' }] },
            { q: 'A baby presents blue at day 3 with a single second sound; imaging shows the aorta leaving the right ventricle. Name the embryological failure and the register that explains the timing.', solution: ['Setup: the aorta from the right ventricle means the outflow vessels did not swap — no spiral.', 'Now, the spiral septum (aorticopulmonary) twists during weeks 5 to 7, steered by neural crest cells.', 'So, a straight, non-spiralling septum produces transposition of the great arteries.', 'Hence, the baby survives on the fetal shunts — and the timing register says the ductus closes functionally in 10 to 15 hours, so prostaglandins keep it open until surgery.'], answer: 'Non-spiral aorticopulmonary septum — transposition of the great arteries; survival rides the shunts, and the ductus clock (10 to 15 hours) sets the emergency.' },
            { q: 'Compute the expected number of congenital heart defects in a hospital with 6,000 births per year.', solution: ['Setup: the register pins CHD at about one percent of live births.', 'Now, one percent of 6,000 is 0.01 times 6,000.', 'So, the product is 60.', 'Hence, expect about 60 affected newborns per year — and the most common single defect among them will be a VSD.'], answer: 'About 60 newborns per year (1% of 6,000).' },
          ] },
        { level: 'L4', questions: [
            { q: 'Explain, seam by seam, how one forward shift of the spiral septum yields all four tetralogy features.', solution: ['Setup: place the shift — the aorticopulmonary septum divides unequally, displaced forward and right.', 'Now, the pulmonary exit beneath the shift narrows: pulmonary stenosis (feature one).', 'So, the aorta is left straddling the incomplete wall: the overriding aorta (feature two), and the wall under it — the membranous panel — fails: the VSD (feature three).', 'Hence, the right ventricle pumps against the narrowed exit and its wall thickens: right ventricular hypertrophy (feature four). One shift, four features — the tetralogy.'], answer: 'The forward-right shift narrows the pulmonary exit (stenosis), straddles the aorta, leaves the membranous wall open (VSD), and drives right ventricular hypertrophy.', figures: [{ svg: f72Sol3(), caption: 'The four features, counted one by one.' }] },
            { q: 'A stem gives day 24 of development and asks what the heart is doing. Answer with the pinned ladder.', solution: ['Setup: place day 24 among the windows.', 'Now, fusion completed day 22; first beats day 22 to 23; looping runs days 23 to 28.', 'So, at day 24 the heart is beating AND looping — the ventricle is mid-swing toward its adult corner.', 'Hence, the honest answer: a working pump in the middle of its origami fold.'], answer: 'At day 24 the heart beats and loops — the U-fold (days 23 to 28) is in progress.' },
            { q: 'Why is the membranous VSD the most common subtype? Answer with the builder’s order.', solution: ['Setup: rank the ventricular seams by completion date.', 'Now, the muscular wall rises at week 4; the membranous panel is the LAST seam, finished at the end of week 7 by cushions plus bulbar ridges.', 'So, the last-finished joint has the largest crew-coordination burden — three sources must meet (cushions, bulbar ridges, muscular rim).', 'Hence, failure concentrates at the late joint: the membranous VSD leads, and within the CHD pool VSD itself leads at a quarter to a third of cases.'], answer: 'It is the last seam to close (end of week 7) and needs three sources to meet; late joints fail most, so membranous VSD leads.' },
          ] },
        { level: 'L5', questions: [
            { q: 'Two newborns: one with TGA, one with a large VSD. Both are blue in the first week. Explain, with the shunt register, why their blue has different mechanics.', solution: ['Setup: separate the two circulations.', 'Now, in TGA the circuits are parallel and separated — the only mixing is through the fetal shunts: the foramen ovale and the ductus arteriosus.', 'So, TGA-blue comes from TOO LITTLE mixing; the ductus and the flap door are life-support, and the 10-to-15-hour ductus clock is an emergency clock.', 'Hence, in the VSD baby the blue comes from admixed blood through the hole itself — mixing is excessive, not absent; the ductus is not the lifeline. Same colour, opposite mechanics.'], answer: 'TGA-blue is under-mixing (the shunts are the only bridge; the ductus clock is the emergency), while VSD-blue is over-mixing through the hole — opposite mechanics, same colour.' },
            { q: 'Prostaglandin keeps the ductus open; anti-inflammatory drugs close it. Explain the physiology in five steps and give the honest limits.', solution: ['Setup: the ductus is fetal plumbing that closes when its traffic stops.', 'Now, prostaglandins (placenta-made) keep the ductus muscle relaxed and open in the fetus.', 'So, at birth the placenta is gone and lung pressure flips — the natural trigger for closure in 10 to 15 hours.', 'Hence, extra prostaglandin can hold a needed bypass open (in duct-dependent lesions), while a prostaglandin blocker (indomethacin, ibuprofen) can close an unwanted patent ductus — within the honest limits of the anatomy clock, weeks 1 to 3, and of each baby’s own response.'], answer: 'Prostaglandins relax the ductus; birth removes them and flips the pressure. Exogenous prostaglandin holds the bypass open; blockers close it — bounded by the 168-to-504-hour anatomy clock.' },
          ] },
        { level: 'L6', questions: [
            { q: 'Design the shortest self-check a student can run in their head to separate TGA from TOF on an exam stem, using only this lesson’s registers.', solution: ['Setup: both are outflow failures of the spiral septum; the stem must be decided by one question.', 'Now, ask: are there FOUR findings or ONE wrong connection? The tetralogy is four features gathered at one shift; TGA is one vessel-to-ventricle swap with no twist at all.', 'So, count findings: four named findings point to the shifted septum (TOF); a clean swap with intact septa points to TGA.', 'Hence, the one-question probe — “four features or one swap?” — decides the stem, and the shunt clock (10 to 15 hours) then decides the emergency order.'], answer: 'Ask “four features or one swap?”: four findings = TOF (unequal division); one clean swap = TGA (no spiral); then the ductus clock sets urgency.' },
            { q: 'A researcher deletes the neural crest contribution in an embryo model. Predict the heart findings using the registers of this lesson and 7.1, and justify each with its pinned window.', solution: ['Setup: 7.1 named the neural crest as the fold-crest cells; this lesson priced one of their jobs — steering the spiral septum across weeks 5 to 7.', 'Now, without crest cells the aorticopulmonary septum cannot spiral — expect transposition-type outflow connections and truncal defects.', 'So, the same cells contribute to the arch remodelling; outflow and arch findings travel together, while the day-22 fusion and the first beats (days 22 to 23) proceed untouched — those windows precede crest migration.', 'Hence, the prediction: an early, beating, looping heart whose outflow fails to divide properly — the crest-dependent registers (weeks 5 to 7) fail; the crest-independent clocks (day 22 to 23) hold.'], answer: 'A beating heart with a failed outflow division — TGA/truncus-class findings from the crest-dependent weeks 5-to-7 spiral, while the day-22 fusion and the first beats remain normal.' },
          ] },
      ] },
    { kind: 'para', text: 'Close the lesson by re-tallying the registers. The heart began as five rooms (truncus, bulbus, ventricle, atrium, sinus) joined by day 22 and beating by day 22 to 23. The loop of days 23 to 28 moved the rooms to their adult addresses. The atrial wall became a two-piece door with a designed overlap; the cushions split the canals at week 5; the ventricular wall rose at week 4 and finished its last panel at week 7; the outflow spiralled at weeks 5 to 7. At birth, the pressure flip shut the flap door in hours and the ductus in a day, with the ligamentum as the weeks-later receipt. Every number in that paragraph is pinned, re-derived, and mapped to a defect you can now place on the four-chambered heart — the clinic’s map is complete.' },
    { kind: 'para', text: 'And carry one habit into 7.3. This lesson’s defects all sit on seams — walls built by crews on clocks. The next lesson walks a different craft: the throat’s stacked bars and pockets, where the derivatives DROP and DRAG rather than seal. The recurrent laryngeal nerve you met in chapter 5 will return there as the arch-six remnant it truly is, and the parathyroids will teach the same lesson this one did — that position in the adult is a receipt of the journey, not the address the builder was first given. The heart taught you to ask WHEN each seam closed; the arches will teach you to ask WHERE each piece travelled. Same pin register, new direction.' },
    { kind: 'para', text: 'One final honesty about the fold. Looping looks like a curiosity, but it is the reason the clinic’s heart questions are asked the way they are: after the fold, the outflow exits sit side by side ON TOP of the ventricular septum’s future roof, so the membranous panel and the spiral share a construction corner. That shared corner is exactly where the membranous VSD, the overriding aorta and the tetralogy’s gather all live. The fold made the plumbing compact — and compactness is the price of adjacency: neighbouring crews on neighbouring clocks, whose failures arrive together in one child. Keep that adjacency in your pocket when you read the defect map in Figure 7.2-3; the clustering on the map is the fold’s own signature, drawn once and read for a lifetime.' },
  ],
}

/* ================================================================
   ANATOMY 7.3 · The Arch-and-Pouch Craft — seat C (orchestrator
   direct-write, RUN 58: both waves died EMPTY — the run-56/57 ladder).
   Vivid palette + svg helpers, prefixed a73/f73. The throat's stacked
   bars and pockets: every derivative DROPS and DRAGS; the adult position
   is the receipt of the journey.
   ================================================================ */

const a73 = {
  structure: '#16a34a',
  ink: '#166534',
  mid: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  conn: '#d97706',
  accent: '#ea580c',
  warn: '#dc2626',
  tintA: '#fef3c7',
  tintB: '#ffedd5',
  sep: '#fcd34d',
  grid: '#5eead4',
  white: '#ffffff',
  inkOnPaper: '#1c1917',
  paper: '#fffdf5',
} as const

const a73FONT = 'system-ui, sans-serif'

function f73Svg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${a73FONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${a73.paper}"/>` +
    inner +
    '</svg>'
  )
}

function f73Txt(
  x: number, y: number, s: string,
  o?: { size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; bold?: boolean },
): string {
  const size = o?.size ?? 13
  const fill = o?.fill ?? a73.ink
  const anchor = o?.anchor ?? 'start'
  const weight = o?.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function f73Line(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function f73Dot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function f73Arrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
  const sw = w ?? 2
  const dx = x2 - x1
  const dy = y2 - y1
  const L = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / L
  const uy = dy / L
  const hx = x2 - ux * 8
  const hy = y2 - uy * 8
  const px = -uy * 3.6
  const py = ux * 3.6
  return (
    `<line x1="${x1}" y1="${y1}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>` +
    `<polygon points="${x2},${y2} ${(hx + px).toFixed(1)},${(hy + py).toFixed(1)} ${(hx - px).toFixed(1)},${(hy - py).toFixed(1)}" fill="${stroke}"/>`
  )
}

function f73Rrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function f73Label(x: number, y: number, s: string, color: string): string {
  const wBox = Math.max(28, s.length * 7.2 + 16)
  return (
    f73Rrect(x, y - 15, wBox, 22, 11, a73.tintB, color, 1.4) +
    f73Txt(x + wBox / 2, y, s, { size: 11.5, fill: a73.inkOnPaper, anchor: 'middle', bold: true })
  )
}

/* ---------- body figures ---------- */

function f73Fig1(): string {
  const parts: string[] = []
  parts.push(f73Txt(230, 24, 'The arch stack and the pouch pockets', { size: 15, fill: a73.ink, anchor: 'middle', bold: true }))
  const archNerve = ['V', 'VII', 'IX', 'X sup.', 'X rec.']
  const ys = [44, 104, 164, 224, 284]
  for (let i = 0; i < 5; i++) {
    parts.push(f73Rrect(60, ys[i], 170, 40, 10, i % 2 === 0 ? a73.tintA : a73.tintB, a73.structure, 1.8))
    parts.push(f73Txt(76, ys[i] + 25, `arch ${[1, 2, 3, 4, 6][i]}`, { size: 11.5, fill: a73.tealInk, anchor: 'start', bold: true }))
    parts.push(f73Label(252, ys[i] + 25, archNerve[i], a73.conn))
  }
  parts.push(f73Txt(45, 350, 'the fifth arch never forms in humans', { size: 11.5, fill: a73.warn, anchor: 'start' }))
  parts.push(f73Line(60, 298, 230, 298, a73.warn, 1.4, '5 4'))
  const pouches = ['middle ear + tube', 'palatine tonsil', 'inf. parathyroids + thymus', 'sup. parathyroids + C cells']
  for (let i = 0; i < 4; i++) {
    parts.push(f73Rrect(330, 44 + i * 60, 230, 44, 8, a73.white, a73.accent, 1.6))
    parts.push(f73Txt(344, 62 + i * 60, `pouch ${i + 1}`, { size: 11, fill: a73.accent, anchor: 'start', bold: true }))
    parts.push(f73Txt(344, 78 + i * 60, pouches[i], { size: 10, fill: a73.inkOnPaper, anchor: 'start' }))
  }
  parts.push(f73Rrect(330, 284, 230, 24, 8, a73.paper, a73.warn, 1.2))
  parts.push(f73Txt(445, 300, 'pouch five — vestigial, dashes only', { size: 9.5, fill: a73.warn, anchor: 'middle' }))
  parts.push(f73Txt(300, 396, 'five bars contribute; five pockets numbered; four pockets work', { size: 11.5, fill: a73.tealInk, anchor: 'middle' }))
  return f73Svg(600, 420, 'The pharyngeal arch bars with their nerves and the pouch pockets', parts.join(''))
}

function f73Fig2(): string {
  const parts: string[] = []
  parts.push(f73Txt(220, 24, 'The skeletal drop of each arch', { size: 15, fill: a73.ink, anchor: 'middle', bold: true }))
  const drops: [string, string, string][] = [
    ['arch 1 (Meckel)', 'malleus, incus, mandible, sphenomandibular lig.', a73.conn],
    ['arch 2 (Reichert)', 'stapes, styloid, stylohyoid lig., lesser horn + upper hyoid', a73.accent],
    ['arch 3', 'greater horn + lower body of the hyoid', a73.teal],
    ['arch 4', 'thyroid cartilage', a73.structure],
    ['arch 6', 'cricoid + arytenoid cartilages', a73.mid],
  ]
  for (let i = 0; i < 5; i++) {
    const y = 50 + i * 62
    parts.push(f73Rrect(40, y, 150, 34, 8, a73.tintA, drops[i][2], 1.8))
    parts.push(f73Txt(50, y + 22, drops[i][0], { size: 11, fill: a73.inkOnPaper, anchor: 'start', bold: true }))
    parts.push(f73Line(115, y + 34, 115, y + 50, drops[i][2], 1.6))
    parts.push(f73Arrow(115, y + 50, 115, y + 56, drops[i][2], 1.6))
    parts.push(f73Txt(198, y + 22, drops[i][1], { size: 10.5, fill: a73.ink, anchor: 'start' }))
  }
  parts.push(f73Txt(220, 386, 'the drop ends in bone and cartilage — the ladder the ward names', { size: 11.5, fill: a73.tealInk, anchor: 'middle' }))
  return f73Svg(560, 404, 'Each arch bar and its skeletal derivatives as a vertical drop', parts.join(''))
}

function f73Fig3(): string {
  const parts: string[] = []
  parts.push(f73Txt(220, 24, 'The descent irony of pouches three and four', { size: 15, fill: a73.ink, anchor: 'middle', bold: true }))
  parts.push(f73Rrect(40, 50, 130, 46, 8, a73.tintA, a73.accent, 1.8))
  parts.push(f73Txt(105, 70, 'pouch 3', { size: 11.5, fill: a73.accent, anchor: 'middle', bold: true }))
  parts.push(f73Txt(105, 86, 'inf. parathyroids + thymus', { size: 9, fill: a73.inkOnPaper, anchor: 'middle' }))
  parts.push(f73Rrect(222, 50, 148, 46, 8, a73.tintB, a73.structure, 1.8))
  parts.push(f73Txt(296, 70, 'pouch 4', { size: 11.5, fill: a73.tealInk, anchor: 'middle', bold: true }))
  parts.push(f73Txt(296, 86, 'sup. parathyroids + C cells', { size: 8.5, fill: a73.inkOnPaper, anchor: 'middle' }))
  parts.push(f73Arrow(105, 100, 105, 220, a73.accent, 2.4))
  parts.push(f73Txt(24, 190, 'the thymus drags its partners down', { size: 10.5, fill: a73.accent, anchor: 'start' }))
  parts.push(f73Arrow(295, 100, 295, 150, a73.structure, 1.6))
  parts.push(f73Rrect(60, 230, 90, 36, 8, a73.white, a73.accent, 2))
  parts.push(f73Txt(105, 252, 'inferior glands', { size: 9.5, fill: a73.inkOnPaper, anchor: 'middle', bold: true }))
  parts.push(f73Rrect(250, 160, 90, 36, 8, a73.white, a73.structure, 2))
  parts.push(f73Txt(295, 182, 'superior glands', { size: 9.5, fill: a73.inkOnPaper, anchor: 'middle', bold: true }))
  parts.push(f73Rrect(420, 190, 130, 76, 8, a73.white, a73.warn, 2))
  parts.push(f73Txt(485, 212, 'the irony', { size: 11, fill: a73.warn, anchor: 'middle', bold: true }))
  parts.push(f73Txt(485, 232, 'pouch 3 (lower number', { size: 9.5, fill: a73.inkOnPaper, anchor: 'middle' }))
  parts.push(f73Txt(485, 248, 'of the pair) ends LOWER', { size: 9.5, fill: a73.inkOnPaper, anchor: 'middle' }))
  parts.push(f73Txt(220, 306, 'the drag writes the gland names', { size: 11.5, fill: a73.tealInk, anchor: 'middle' }))
  return f73Svg(600, 330, 'The descent of pouch three and four derivatives', parts.join(''))
}

function f73Fig4(): string {
  const parts: string[] = []
  parts.push(f73Txt(230, 24, 'The grooves and the membranes: the one survivor', { size: 15, fill: a73.ink, anchor: 'middle', bold: true }))
  parts.push(f73Rrect(40, 46, 180, 240, 12, a73.tintA, a73.structure, 2))
  parts.push(f73Txt(130, 68, 'the neck’s outside', { size: 11.5, fill: a73.tealInk, anchor: 'middle', bold: true }))
  parts.push(f73Rrect(60, 84, 50, 60, 6, a73.white, a73.accent, 1.8))
  parts.push(f73Txt(85, 118, 'groove 1', { size: 9.5, fill: a73.accent, anchor: 'middle', bold: true }))
  parts.push(f73Arrow(85, 150, 85, 190, a73.accent, 2))
  parts.push(f73Rrect(60, 196, 50, 40, 6, a73.tintB, a73.accent, 1.8))
  parts.push(f73Txt(85, 220, 'ear canal', { size: 9.5, fill: a73.inkOnPaper, anchor: 'middle', bold: true }))
  parts.push(f73Rrect(140, 84, 60, 60, 6, a73.paper, a73.warn, 1.4))
  parts.push(f73Txt(170, 118, 'grooves 2-4', { size: 9, fill: a73.warn, anchor: 'middle', bold: true }))
  parts.push(f73Arrow(170, 150, 170, 185, a73.warn, 1.6))
  parts.push(f73Txt(170, 205, 'buried as the', { size: 9.5, fill: a73.warn, anchor: 'middle' }))
  parts.push(f73Txt(170, 219, 'cervical sinus', { size: 9.5, fill: a73.warn, anchor: 'middle', bold: true }))
  parts.push(f73Txt(170, 233, 'then gone', { size: 9.5, fill: a73.warn, anchor: 'middle' }))
  parts.push(f73Rrect(280, 84, 150, 90, 8, a73.white, a73.conn, 2))
  parts.push(f73Txt(355, 106, 'membrane 1', { size: 11, fill: a73.conn, anchor: 'middle', bold: true }))
  parts.push(f73Txt(355, 126, 'groove 1 meets', { size: 10, fill: a73.inkOnPaper, anchor: 'middle' }))
  parts.push(f73Txt(355, 142, 'pouch 1 here', { size: 10, fill: a73.inkOnPaper, anchor: 'middle' }))
  parts.push(f73Txt(355, 162, 'the eardrum', { size: 10.5, fill: a73.conn, anchor: 'middle', bold: true }))
  parts.push(f73Txt(230, 320, 'one groove survives as the ear canal — its floor is the eardrum', { size: 11.5, fill: a73.tealInk, anchor: 'middle' }))
  return f73Svg(460, 344, 'The groove and membrane fate map', parts.join(''))
}

/* ---------- solution mini-figures ---------- */

function f73Sol1(): string {
  const parts: string[] = []
  const nerves = ['V', 'VII', 'IX', 'X sup', 'X rec']
  for (let i = 0; i < 5; i++) {
    parts.push(f73Rrect(20, 18 + i * 26, 90, 20, 5, i % 2 === 0 ? a73.tintA : a73.tintB, a73.structure, 1.4))
    parts.push(f73Txt(30, 32 + i * 26, `arch ${[1, 2, 3, 4, 6][i]}`, { size: 10, fill: a73.inkOnPaper, anchor: 'start', bold: true }))
    parts.push(f73Label(130, 32 + i * 26, nerves[i], a73.conn))
  }
  parts.push(f73Txt(120, 158, 'five bars, five nerve pairs', { size: 11, fill: a73.tealInk, anchor: 'middle' }))
  return f73Svg(300, 172, 'The arch nerve ladder mini', parts.join(''))
}

function f73Sol2(): string {
  const parts: string[] = []
  const rows = ['1: middle ear + auditory tube', '2: palatine tonsil', '3: inferior parathyroids + thymus', '4: superior parathyroids + C cells']
  for (let i = 0; i < 4; i++) {
    parts.push(f73Rrect(20, 20 + i * 30, 260, 24, 6, i % 2 === 0 ? a73.tintB : a73.tintA, a73.accent, 1.6))
    parts.push(f73Txt(32, 37 + i * 30, rows[i], { size: 10.5, fill: a73.inkOnPaper, anchor: 'start', bold: true }))
  }
  parts.push(f73Txt(150, 156, 'four pockets work; the fifth is a dash in the builder’s notes', { size: 11, fill: a73.tealInk, anchor: 'middle' }))
  return f73Svg(300, 170, 'The pouch pocket strip mini', parts.join(''))
}

function f73Sol3(): string {
  const parts: string[] = []
  parts.push(f73Dot(60, 40, 10, a73.tintB, a73.accent))
  parts.push(f73Txt(60, 70, 'pouch 3 pair', { size: 10.5, fill: a73.inkOnPaper, anchor: 'middle', bold: true }))
  parts.push(f73Dot(180, 40, 10, a73.tintA, a73.structure))
  parts.push(f73Txt(180, 70, 'pouch 4 pair', { size: 10.5, fill: a73.inkOnPaper, anchor: 'middle', bold: true }))
  parts.push(f73Line(60, 52, 60, 120, a73.accent, 2))
  parts.push(f73Arrow(60, 120, 60, 130, a73.accent, 2))
  parts.push(f73Line(180, 52, 180, 90, a73.structure, 1.6))
  parts.push(f73Arrow(180, 90, 180, 100, a73.structure, 1.6))
  parts.push(f73Dot(60, 140, 8, a73.accent))
  parts.push(f73Txt(60, 166, 'ends INFERIOR', { size: 10, fill: a73.accent, anchor: 'middle', bold: true }))
  parts.push(f73Dot(180, 110, 8, a73.structure))
  parts.push(f73Txt(180, 136, 'ends SUPERIOR', { size: 10, fill: a73.tealInk, anchor: 'middle', bold: true }))
  parts.push(f73Txt(120, 196, 'the thymus drags pouch three down', { size: 11, fill: a73.tealInk, anchor: 'middle' }))
  return f73Svg(240, 210, 'The descent irony mini panel', parts.join(''))
}

/* ================================================================
   the lesson object
   ================================================================ */

export const lessonAnat703: Lesson = {
  id: 'anat-the-arch-and-pouch-craft',
  number: '7.3',
  title: 'The Arch-and-Pouch Craft',
  concepts: [
    'pharyngeal arch',
    'Meckel cartilage',
    'Reichert cartilage',
    'arch-nerve pairs',
    'pharyngeal pouch',
    'ultimobranchial body',
    'DiGeorge syndrome',
    'first-arch syndrome',
  ],
  objectives: [
    'Recount the census: six arches numbered, five that contribute; five pouches numbered, four that work.',
    'Name all five arch-nerve pairs and walk each arch’s skeletal derivatives as a vertical drop.',
    'List the four working pouches’ products and price the descent irony of the parathyroids.',
    'Assemble the failure receipts: DiGeorge’s triad and the first-arch syndromes.',
    'Trace the grooves and membranes — the one survivor and the tympanic membrane.',
  ],
  prerequisites: ['anat-the-hearts-septation-registers'],
  sources: ['moore-developing-human-register', 'langman-embryology-register', 'teachmeanatomy-pharyngeal-arches', 'statpearls-digeorge'],
  blocks: [
    { kind: 'para', text: 'Lesson 7.2 left a heart beating inside a folded tube. Now look at the throat side of the same embryo. Picture a stack of thick cushion-like bars pressed into the wall of the neck, like the ribs of a paper lantern, each bar carrying its own nerve, artery and cartilage core. Between the bars, little pockets bulge inward from the throat’s lining. These bars are the **pharyngeal arches** (pharynx = the throat; an arch is a supporting bar), and the pockets are the **pharyngeal pouches**. Every structure chapter 5 walked — the parotid and its nerve, the hyoid and its horns, the larynx and its cartilages — began its life on one of these bars or in one of these pockets. This lesson reads the builder’s ledger.' },
    { kind: 'para', text: 'A promise about method before the census. This chapter has priced windows and seams — WHEN things happen. The throat’s craft prices something different: WHO drops WHERE. Almost every hard question in this lesson is a journey question — which bar did it drop from, which pocket did it bud from, who dragged it, where did it land. So as you read, keep two columns in your head: the builder’s address (the bar or pocket of origin) and the adult’s address (where you find it on a patient). The lesson’s best receipts are the pairs where the two columns disagree.' },
    { kind: 'heading', text: 'The Census: Six Named, Five Built' },
    { kind: 'callout', tone: 'definition', title: 'The pharyngeal apparatus', text: 'The pharyngeal apparatus is the repeating bar-and-pocket construction of the embryo’s throat in weeks 4 to 5: bars (arches) outside, pockets (pouches) inside, grooves between the bars outside. In five-year-old words: it is the throat’s own brick wall — rows of soft bricks with the mortar pockets hidden between them, each brick carrying its own electric wire.' },
    { kind: 'para', text: 'Count with the register. SIX arches are numbered in the human embryo. But the FIFTH never forms — or forms as a whisper and vanishes — so FIVE bars actually contribute. The engine runs the arithmetic: 6 − 1 = 5. Now the pockets: FIVE pouches are numbered, and the fifth is vestigial — a dash in the notes — so FOUR pockets do real work: 5 − 1 = 4. Two subtractions, one lesson. Every exam question about “how many” starts here, and the answer always comes from this ledger, never from memory alone.' },
    { kind: 'para', text: 'Why would a builder number a bar that never exists? Because the numbering follows the blood-vessel pattern of our ancestors — the fishy plan of paired throat supports. Humans inherited the numbering, dropped the fifth bar, and repurposed the rest. That is the deep reason the arch nerves look untidy in the adult: they are the wiring of an older machine, kept by descent. Hold that thought; the nerve pairs below are the receipt.' },
    { kind: 'para', text: 'Here is the rehearsal trick that makes the census stick. Say it as a story of subtraction, not a list of facts. The builder planned six bars and five pockets; evolution trimmed one of each; the trim is the whole census. Then hang the wirings on the trimmed frame: five bars that remain, five wires, four pockets that work. Any exam question that seems to ask for a list is really asking for this frame — and a frame survives exam nerves far better than a list, because you can rebuild a lost piece from the neighbours, exactly as this chapter rebuilds every number from the register.' },
    { kind: 'figure', caption: 'Figure 7.3-1 — The five contributing bars with their nerves beside the four working pockets (the fifth pocket dashed). The two census subtractions — 6 − 1 = 5 arches, 5 − 1 = 4 pouches — are pinned beneath.', svg: f73Fig1() },
    { kind: 'heading', text: 'The Nerve Pairs: Five Wires, Five Bars' },
    { kind: 'para', text: 'Each contributing bar carries exactly one cranial nerve, and the pairing is the most-asked embryology ladder in the neck. Arch one is served by the **trigeminal** (CN V) — its mandibular branch (V3) runs the muscles that chew. Arch two is served by the **facial** (CN VII). Arch three by the **glossopharyngeal** (CN IX). Arch four by the **vagus** (CN X) through its superior laryngeal branch. Arch six by the vagus again, through its **recurrent laryngeal** branch. Five wires, five bars — the engine counts the map: five entries, one nerve per bar.' },
    { kind: 'para', text: 'Chapter 5 priced the recurrent laryngeal nerve’s long detour around the great vessels; now you can finally say WHY the detour exists. The nerve belongs to arch six, whose bar sits low in the neck. The arches’ blood vessels remodel dramatically — the sixth arch’s distal vessel becomes the ductus arteriosus you met in 7.2 — and the nerve, hooked under that vessel, is dragged along with the heart’s descent. The adult’s detour is the embryo’s receipt. The same honesty you learned from the parathyroid journey below applies to the nerve: adult position is travel history.' },
    { kind: 'callout', tone: 'insight', title: 'One nerve per bar, and no more', text: 'The tidy one-nerve-per-bar rule is the lantern’s wiring diagram. When a disorder hits a bar, the nerve tells you WHICH bar was hit: chewing trouble with V (arch one), facial expression with VII (arch two), swallowing sensation with IX (arch three), and the two laryngeal branches of X for arches four and six. The ladder is diagnostic, not decorative.' },
    { kind: 'para', text: 'One refinement on the first bar’s wire, because the exam likes the split. The trigeminal carries three big branches, but only ONE of them is the arch-one nerve: the mandibular (V3) runs the bar’s muscles and carries its general sensation. The other two branches serve territories that grew nearby rather than the bar itself. The honest reading of any trigeminal question is therefore “which branch?” first — the bar’s payroll is V3 only, and the ladder’s first row is V3, not V-the-whole.' },
    { kind: 'heading', text: 'The Skeletal Drop of Each Bar' },
    { kind: 'para', text: 'Each bar’s cartilage core drops into named bone and cartilage. Arch one’s core is **Meckel’s cartilage** — named for the anatomist who mapped it. Its drop: the **malleus** and **incus** (two of the three ear bones), the **mandible** formed around the cartilage, and the **sphenomandibular ligament** that still ties jaw to skull. Four items — the engine pins the census. The muscles of mastication ride V3, one nerve, one bar, one job.' },
    { kind: 'para', text: 'Arch two’s core is **Reichert’s cartilage**, and its drop is just as crisp: the **stapes** (the third ear bone — the one from a different bar than its two partners!), the **styloid process**, the **stylohyoid ligament**, and the **lesser horn and upper body of the hyoid**. Four items again. Notice the ear-bone split: two hearing bones from arch one, one from arch two. Exams adore that split because it is the kind of fact only a ledger explains. The muscles of facial expression ride VII — the nerve that chapter 5 walked through the parotid.' },
    { kind: 'para', text: 'Arch three drops the **greater horn and lower body of the hyoid** — the part of the hyoid you did NOT get from arch two — and its muscle, the stylopharyngeus, rides IX. Arch four drops the **thyroid cartilage**, and its muscle, the cricothyroid, rides the superior laryngeal branch. Arch six drops the **cricoid and arytenoid cartilages**, and every other intrinsic laryngeal muscle rides the recurrent branch. Figure 7.3-2 draws the whole drop as a ladder; read it once and the hyoid’s two-part parentage becomes impossible to forget.' },
    { kind: 'para', text: 'The ladder also settles an argument you will eventually meet on a ward round: which arch “owns” the larynx? The honest answer is that the larynx is a four-and-six partnership — bar four builds its shield (the thyroid cartilage) and its pitch-raiser (the cricothyroid), while bar six builds its door-frame (cricoid and arytenoids) and every muscle that opens and closes the door except the pitch-raiser. One structure, two bars, two branches of one nerve. Splitting the larynx between its bars is not pedantry; it explains why a superior-laryngeal injury and a recurrent-laryngeal injury produce COMPLETELY different voices — one hits the pitch, the other hits the door.' },
    { kind: 'figure', caption: 'Figure 7.3-2 — The skeletal drop: arch one lands the malleus, incus, mandible and its ligament; arch two the stapes, styloid, its ligament and the hyoid’s upper part; arch three the hyoid’s lower part; arches four and six the laryngeal cartilages.', svg: f73Fig2() },
    { kind: 'callout', tone: 'warn', title: 'The hyoid is a two-bar composite', text: 'The hyoid’s upper part comes from arch two and its lower part from arch three — a composite bone straddling a boundary. When a question pins a hyoid part to “the” arch, the honest answer names the part first: lesser horn and upper body = arch two; greater horn and lower body = arch three. Composite structures need composite answers.' },
    { kind: 'para', text: 'The ear-bone trio deserves one more sentence of assembly logic, because the split across bars is the trio’s most-asked fact. The three bones work as one chain in the adult — drum to stapes to inner ear — yet the ledger shows the chain assembled from TWO bars, with malleus and incus dropping from Meckel’s core and the stapes from Reichert’s. Working together does not mean built together. Whenever an adult structure behaves as one machine, this chapter’s discipline is to ask for its parts’ BARS first — the parts carry their own birthplaces, and the birthplaces carry the nerves, and the nerves carry the clinic.' },
    { kind: 'heading', text: 'The Pockets and the Descent Irony' },
    { kind: 'para', text: 'Turn to the pockets. Pouch one becomes the **middle ear cavity** and the **auditory tube** — the space and the corridor that chapter 5’s ear lessons walked. Pouch two becomes the **palatine tonsil**, its crypts lined by pocket epithelium. Pouch three grows TWO products: the **inferior parathyroids** and the **thymus**. Pouch four also grows two: the **superior parathyroids** and the **ultimobranchial body**, which dives into the thyroid to become the **C cells** — the calcitonin makers. Four pockets, seven products; the engine pins each mapping.' },
    { kind: 'para', text: 'Pause on the thymus, pouch three’s chestward product, because its job explains the journey’s urgency. The thymus is the school where the immune system’s T cells learn their lessons — self from intruder — and the body cannot wait long for it. So the pouch does not wait for the neck to finish; it grows and descends early, carrying its parathyroid hitch-hikers on the way down. The urgency of the immune curriculum is why the drag exists at all, and why its receipt — the inferior parathyroids’ low address — is written into every neck surgeon’s map.' },
    { kind: 'para', text: 'Now the irony the lesson prices straight. The inferior parathyroids come from pouch THREE, and the superior parathyroids come from pouch FOUR. Read that again: the pouch with the SMALLER number (three) delivers the gland with the LOWER adult name. How? The thymus — pouch three’s other product — descends a long way into the chest, and the inferior parathyroids ride along before dropping off early. The superior parathyroids, from pouch four, barely travel at all, so they end up higher. The names superior and inferior are receipts of the JOURNEY, not labels of the builder’s order. The engine’s descent walk prices it step by step.' },
    { kind: 'figure', caption: 'Figure 7.3-3 — The descent: pouch three’s thymus drags its parathyroid partners down past pouch four’s barely-travelling pair — so the inferior glands come from the smaller-numbered pouch. The irony panel sits beside.', svg: f73Fig3() },
    { kind: 'callout', tone: 'definition', title: 'Ultimobranchial body', text: 'The ultimobranchial body is pouch four’s deep product that migrates INTO the thyroid gland and becomes the C cells, the source of calcitonin. In five-year-old words: a little travel case from pocket four that moves into the thyroid house and grows up to be the house’s calcium-counter.' },
    { kind: 'para', text: 'Pocket four’s second gift deserves its job description too. The C cells’ work — lowering blood calcium by damping bone’s release — is the quiet counterweight to the parathyroids’ raising work, and both regulators now live in one neighbourhood: the C cells inside the thyroid, the parathyroids on its back surface. The clinic’s calcium questions walk this neighbourhood daily, and the embryology explains the geography: one pocket sent the glands, the other sent the counterweight, and the thyroid simply hosted both. Two organs’ worth of regulation, one pocket pair’s journey.' },
    { kind: 'heading', text: 'The Failure Receipts' },
    { kind: 'para', text: 'The craft’s failures have names, and each name is a ledger line. **DiGeorge syndrome** is a failure of pouches three and four together — the thymus fails (no T-cell school), the parathyroids fail (low calcium, twitchy nerves), and — cross-reference 7.2 — the outflow tract often fails too, because the same neural-crest-steered construction corner is nearby: conotruncal defects travel with the pouch failure. The genetic receipt is a deletion at chromosome 22q11.2. Triad: thymic aplasia, hypocalcaemia, conotruncal defects. Three failures, one address.' },
    { kind: 'para', text: 'Notice how the triad TEACHES rather than lists. Each of the three failures is the loss of a product you already mapped: no thymus means no immune school (pouch three), low calcium means no parathyroid brake (pouches three and four), and the heart’s truncal defect means the neighbouring construction corner faltered with them. DiGeorge is the ledger read backwards — the failures pointing to their shared address. When you can derive a syndrome from the map, you stop memorising it; that is the craft’s whole reward.' },
    { kind: 'para', text: 'The first bar has its own receipt, named the **first-arch syndrome**: under-built first-arch structures produce facial and jaw malformations, with Treacher Collins syndrome and Pierre Robin sequence as the classic named forms. The bar’s bones and its chewing muscles share the failure because they share the bar — the under-built mandible, the displaced ear bones and the weak masticators are one finding read at three depths. Name the bar and the family; the individual syndromes are its variants.' },
    { kind: 'heading', text: 'The Grooves and the One Survivor' },
    { kind: 'para', text: 'The grooves between the bars have their own honest ledger, and it is the shortest in the chapter. Of the four outside grooves, only the FIRST survives as a real structure — it deepens into the **external acoustic meatus**, the ear canal. The first membrane between groove and pocket becomes the **tympanic membrane**, the eardrum — the meeting point where groove one’s outside world touches pouch one’s middle ear space. Grooves two to four are buried by the growing overhang of arch two into a temporary neck dimple, the **cervical sinus**, which normally vanishes without a trace.' },
    { kind: 'para', text: 'Persistence, of course, is a receipt too. A cervical sinus that fails to vanish is the classical branchial cleft cyst — a smooth lump in the neck that follows the buried groove’s address. And the arch arteries tell the same after-story on the vessel side: each bar carried its own artery, most of those vessels remodel away, and the survivors are the great vessels you already know — including the sixth arch’s distal piece, which 7.2 priced as the ductus arteriosus. One lantern, three ledgers: bones, pockets, vessels — and the nerves wait on all three.' },
    { kind: 'figure', caption: 'Figure 7.3-4 — The groove-and-membrane fate: groove one survives as the ear canal with membrane one as its floor (the eardrum); grooves two to four sink into the cervical sinus and normally vanish.', svg: f73Fig4() },
    { kind: 'callout', tone: 'historical', title: 'The cartilage names are biographies', text: 'Meckel’s cartilage (1780s) and Reichert’s cartilage (1830s) are named for embryologists who traced the bars by dissection and comparison — Reichert even followed the arch cores into the ear bones across species. The names you memorise are the receipts of two centuries of the same ledger-walking this lesson just did.' },
    { kind: 'heading', text: 'The Muscle Craft on Each Bar' },
    { kind: 'para', text: 'The bars also pre-hire their muscles, and the hiring list is examinable in one line per bar. Arch one hires the **muscles of mastication** — plus two small helpers with odd addresses, the tensor tympani in the middle ear and the anterior belly of the digastric and the mylohyoid in the floor of the mouth — all waiting for V3’s wiring. Arch two hires the **muscles of facial expression**, plus the stapedius, the stylohyoid and the posterior belly of the digastric — all VII-wired. Arch three hires exactly one muscle, the **stylopharyngeus**, on IX. Arch four hires the soft palate’s and throat’s constrictor team plus the **cricothyroid** on the superior laryngeal branch; arch six hires every OTHER intrinsic laryngeal muscle on the recurrent branch.' },
    { kind: 'para', text: 'Read the hiring list as a diagnostic ladder and it earns its keep twice. First, each muscle’s nerve is determined by its BAR, not by where the muscle ends up — that is why the cricothyroid (an intrinsically laryngeal muscle that lives with the arch-six cartilages) is wired by the arch-four branch instead: it was hired by bar four. Second, the tiny middle-ear muscles carry their bar numbers with them: the tensor tympani is a V3 muscle inside the ear because bar one built the ear’s walls, and the stapedius is a VII muscle there because bar two built the stapes it dampens. The bar travels; the payroll follows.' },
    { kind: 'para', text: 'The digastric muscle is the payroll’s neatest party trick. Its two bellies — one in front, one behind the hyoid — are hired by DIFFERENT bars: the anterior belly is arch one’s hire on V3, the posterior belly arch two’s hire on VII. The adult muscle looks like one strap; the ledger shows two crews joining at a shared tendon. Meet any question that asks “which nerve to the digastric?” and you now know the honest answer refuses to choose: it splits by belly, and the split is a two-line embryology receipt rather than a memorised oddity.' },
    { kind: 'table', caption: 'Table 7.3-B — The groove-and-vessel ledger after the bars: the one groove survivor, the buried pair, and the vessel survivors you already met.', head: ['Piece', 'Its fate', 'The receipt in the adult'], rows: [
        ['groove 1', 'deepens', 'the external acoustic meatus'],
        ['membrane 1', 'thins at the meeting of groove 1 and pouch 1', 'the tympanic membrane — the eardrum'],
        ['grooves 2 to 4', 'buried by arch two’s overgrowth into the cervical sinus', 'normally gone; persistence = a branchial cleft cyst'],
        ['arch arteries 1, 2, 5', 'largely remodel away', '— the lantern’s spare wires'],
        ['arch artery 6 (left, distal)', 'persists as the fetal bypass', 'the ductus arteriosus (7.2), later the ligamentum arteriosum'],
      ] },
    { kind: 'heading', text: 'Worked Illustrations' },
    { kind: 'example', title: 'Walk the census arithmetic (6 − 1 = 5; 5 − 1 = 4)', steps: [
        'Setup: the register numbers six arches and five pouches.',
        'Now, strike the fifth arch: it never forms in humans — 6 − 1 = 5 bars contribute.',
        'So, strike the fifth pouch: vestigial — 5 − 1 = 4 pockets work.',
        'Hence, the two subtractions are the chapter’s first receipt: five bars, four pockets, every later mapping built on this census.',
      ] },
    { kind: 'example', title: 'Walk the nerve-pair table, row by row', steps: [
        'Setup: one nerve per bar — build the five-row table.',
        'Now, arch one to V (chewing), arch two to VII (face), arch three to IX (stylopharyngeus).',
        'So, arch four to X via the superior laryngeal (cricothyroid), arch six to X via the recurrent (the other intrinsics).',
        'Hence, five rows, five wires — and every row a diagnostic route: name the nerve, name the bar, name the muscle.',
      ], figures: [{ svg: f73Sol1(), caption: 'The nerve ladder, the table walked as a picture.' }] },
    { kind: 'example', title: 'Price the descent irony, step by step', steps: [
        'Setup: pouch three grows the inferior parathyroids AND the thymus; pouch four grows the superior pair.',
        'Now, the thymus descends far into the chest, dragging pouch three’s parathyroids with it part of the way.',
        'So, pouch three’s pair drops off LOWER in the neck than pouch four’s pair, which barely travels.',
        'Hence, the inferior parathyroids come from the smaller-numbered pouch — the name is a journey receipt, exactly like the recurrent nerve’s detour.',
      ], figures: [{ svg: f73Sol3(), caption: 'The two journeys compared: the long drag and the short drop.' }] },
    { kind: 'heading', text: 'The Ledger Table' },
    { kind: 'table', caption: 'Table 7.3-A — The full craft ledger: each bar with its nerve and skeletal drop; each pocket with its products.', head: ['Bar / pocket', 'Nerve', 'The drop / the product'], rows: [
        ['arch 1 (Meckel)', 'CN V', 'malleus + incus + mandible + sphenomandibular ligament; chewing muscles'],
        ['arch 2 (Reichert)', 'CN VII', 'stapes + styloid + stylohyoid ligament + lesser horn and upper hyoid; facial muscles'],
        ['arch 3', 'CN IX', 'greater horn + lower body of hyoid; stylopharyngeus'],
        ['arch 4', 'CN X (superior laryngeal)', 'thyroid cartilage; cricothyroid'],
        ['arch 6', 'CN X (recurrent laryngeal)', 'cricoid + arytenoid cartilages; the other intrinsic laryngeals'],
        ['pouch 1', '—', 'middle ear cavity + auditory tube'],
        ['pouch 2', '—', 'palatine tonsil (crypts)'],
        ['pouch 3', '—', 'inferior parathyroids + thymus'],
        ['pouch 4', '—', 'superior parathyroids + ultimobranchial body (C cells)'],
      ] },
    { kind: 'terms', items: [
        { term: 'pharyngeal arch', def: 'One of the throat’s repeated bars in weeks 4 to 5 — mesenchyme around a cartilage core, carrying its own nerve and artery; five contribute in humans.' },
        { term: 'pharyngeal pouch', def: 'An inward pocket between two bars, lined by throat endoderm; four of the five numbered pouches produce named organs.' },
        { term: 'Meckel cartilage', def: 'Arch one’s cartilage core, whose surround forms the mandible and whose remnants are the malleus, incus and sphenomandibular ligament.' },
        { term: 'Reichert cartilage', def: 'Arch two’s cartilage core, dropping into the stapes, styloid process, stylohyoid ligament and the hyoid’s upper part.' },
        { term: 'ultimobranchial body', def: 'Pouch four’s deep product that enters the thyroid and becomes the calcitonin-secreting C cells.' },
        { term: 'DiGeorge syndrome', def: 'The third-and-fourth pouch failure: thymic aplasia, hypocalcaemia and conotruncal defects, classically on a 22q11.2 deletion.' },
      ] },
    { kind: 'derivation', title: 'Why the pouch names invert their numbers', statement: 'Show that pouch three’s products end up INFERIOR to pouch four’s, using only the drag register.', steps: [
        { label: 'The pairing', explanation: 'Pouch three buds two organs — parathyroids and thymus; pouch four buds two — parathyroids and the ultimobranchial body.' },
        { label: 'The drag', explanation: 'The thymus descends deep into the chest; pouch three’s parathyroids travel with it before releasing partway down.' },
        { label: 'The contrast', explanation: 'Pouch four’s parathyroids travel only a short way with their small partner, so they settle higher.' },
        { label: 'The receipt', explanation: 'Final positions: pouch three’s pair INFERIOR, pouch four’s pair SUPERIOR — inverted relative to the pouch numbers.' },
      ], result: 'Inferior glands from pouch $3$, superior glands from pouch $4$ — the descent, not the numbering, names the adult glands.' },
    { kind: 'derivation', title: 'Why the hyoid needs two bars', statement: 'Show that the hyoid is necessarily a composite of arch two and arch three, using the drop ladder only.', steps: [
        { label: 'The upper piece', explanation: 'The lesser horn and upper body drop from Reichert’s core — arch two’s gift, riding the VII bar’s territory.' },
        { label: 'The lower piece', explanation: 'The greater horn and lower body drop from arch three — the IX bar’s gift, arriving with the stylopharyngeus’s bar.' },
        { label: 'The junction', explanation: 'The two pieces fuse at the hyoid’s waist — a bone straddling the bar boundary exactly where the two bars meet.' },
        { label: 'The consequence', explanation: 'A hyoid question without a part named has no single-arch answer — the honest answer always splits by part first.' },
      ], result: 'Upper hyoid from arch $2$, lower hyoid from arch $3$ — one bone, two bars, a boundary you can point to.' },
    { kind: 'formula', name: 'The craft census', latex: '6 - 1 = 5 \\text{ arches}; \\quad 5 - 1 = 4 \\text{ pouches}', note: 'The fifth arch never forms in humans; the fifth pouch is vestigial. Two subtractions pin the whole chapter’s count.' },
    { kind: 'formula', name: 'One nerve per bar', latex: '\\text{arch} \\in \\{1,2,3,4,6\\} \\leftrightarrow \\{V, VII, IX, X_{sup}, X_{rec}\\}', note: 'Five contributing bars, five nerve pairs; the X split carries arches four and six.' },
    { kind: 'formula', name: 'The descent law', latex: '\\text{pouch } 3 \\text{ travels} \\; > \\; \\text{pouch } 4 \\text{ travels}', note: 'The thymus’s long drag drops pouch three’s glands lower than pouch four’s barely-travelling pair — the names are journeys.' },
    { kind: 'para', text: 'A final clinic paragraph before the exam corner, because the craft’s receipts are operationally real. A surgeon removing a neck lump first asks WHICH groove it came from; a paediatrician hearing a hoarse cry asks WHICH branch was hit — pitch (superior laryngeal, bar four) or door (recurrent, bar six); an immunologist meeting a baby with infections and low calcium asks about the pouches at one address. The throat’s embryology is not background reading for these moments — it IS the diagnostic instrument. That is the anatomy book’s whole bargain: walk the build, and the adult body reads as a map you can navigate from either end.' },
    { kind: 'terms', items: [
        { term: 'stylopharyngeus', def: 'Arch three’s single hired muscle — the IX-wired lifter of the throat, and the ladder’s cleanest one-bar-one-muscle example.' },
        { term: 'cervical sinus', def: 'The temporary neck dimple where grooves two to four are buried by arch two’s overgrowth; persistence is the branchial cleft cyst.' },
        { term: 'branchial cleft cyst', def: 'A neck lump that follows a buried groove’s address — the receipt of a cervical sinus that failed to vanish.' },
        { term: 'stapedius', def: 'Arch two’s tiny middle-ear muscle on VII, damping the stapes it helped build — the payroll following the bar into the ear.' },
        { term: 'tensor tympani', def: 'Arch one’s middle-ear muscle on V3 — the second proof that the ear’s muscles keep their bar numbers.' },
        { term: '22q11.2 deletion', def: 'The genetic address of DiGeorge syndrome — the pouches three-and-four failure with its conotruncal partner.' },
      ] },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'NEET PG and FMGE/NEXT price the pouch table and the descent irony directly — “inferior parathyroids come from which pouch?” is a perennial one-marker. USMLE Step 1 loves DiGeorge: expect the triad assembled from 22q11.2, and expect the conotruncal link to 7.2’s spiral septum in the same stem. MCAT asks the mapping logic — one nerve per bar, and which ear bones come from which arch. Walk Figure 7.3-1 the night before; the bars-with-nerves picture answers three question families.' },
    { kind: 'quiz', items: [
        { q: 'How many pharyngeal arches contribute to human structures?', options: ['six', 'four', 'seven', 'three', 'five'], answer: 4, explain: 'Six are numbered, but the fifth never forms in humans — 6 − 1 = 5 bars contribute. Four is the pouch count, not the arch count.' },
        { q: 'Which cranial nerve serves the second pharyngeal arch?', options: ['the trigeminal (CN V)', 'the glossopharyngeal (CN IX)', 'the vagus (CN X)', 'the facial (CN VII)', 'the hypoglossal (CN XII)'], answer: 3, explain: 'One nerve per bar: arch two is the facial nerve’s bar — its muscles of facial expression ride VII. V serves arch one, IX arch three, X arches four and six.' },
        { q: 'The inferior parathyroids come from which pouch?', options: ['pouch three', 'pouch four', 'pouch one', 'pouch two', 'pouch five'], answer: 0, explain: 'The descent irony: pouch three’s thymus drags its parathyroids down past pouch four’s pair — so the inferior glands come from the SMALLER-numbered pouch.' },
        { q: 'DiGeorge syndrome pairs which failures?', options: ['a first-arch failure alone', 'a third-and-fourth pouch failure', 'a fifth-arch failure', 'a groove-one failure', 'a membrane-one failure'], answer: 1, explain: 'DiGeorge is the third-and-fourth pouch failure: thymic aplasia, hypocalcaemia and conotruncal defects — on a 22q11.2 deletion. The first-arch failures are the Treacher Collins family.' },
        { q: 'The ultimobranchial body becomes which adult structure?', options: ['the thymus cortex', 'the tonsillar crypts', 'the middle ear lining', 'the C cells that make calcitonin', 'the tympanic membrane'], answer: 3, explain: 'Pouch four’s deep product dives into the thyroid to become the C cells — the calcitonin source. The thymus cortex is pouch three, the tonsil pouch two, and the middle ear pouch one.' },
      ] },
    { kind: 'exercises', sets: [
        { level: 'L1', questions: [
            { q: 'Name the four pouch products of pouches one and two.', solution: ['Setup: walk the pockets from the top.', 'Now, pouch one gives the middle ear cavity and the auditory tube.', 'So, pouch two gives the palatine tonsil with its crypts.', 'Hence, four products named: middle ear cavity, auditory tube, palatine tonsil, and its crypt lining.'], answer: 'Middle ear cavity, auditory tube, palatine tonsil (with crypts).', figures: [{ svg: f73Sol2(), caption: 'The pocket strip, walked top to bottom.' }] },
            { q: 'Which cartilage core belongs to arch one, and which to arch two?', solution: ['Setup: the two named cores.', 'Now, arch one carries Meckel’s cartilage.', 'So, arch two carries Reichert’s cartilage.', 'Hence, the names drop with the bars: Meckel first, Reichert second.'], answer: 'Arch one: Meckel cartilage. Arch two: Reichert cartilage.' },
          ] },
        { level: 'L2', questions: [
            { q: 'List arch two’s four skeletal drops.', solution: ['Setup: Reichert’s core drops into four named pieces.', 'Now, the ear piece: the stapes.', 'So, the skull piece: the styloid process; the tie: the stylohyoid ligament.', 'Hence, the hyoid piece: the lesser horn and upper body — four drops, one bar.'], answer: 'Stapes, styloid process, stylohyoid ligament, lesser horn and upper body of the hyoid.' },
            { q: 'Which muscles ride the recurrent laryngeal branch, and which bar hired them?', solution: ['Setup: the intrinsic laryngeal team splits by bar.', 'Now, the cricothyroid alone rides the superior laryngeal branch — bar four’s hire.', 'So, every OTHER intrinsic laryngeal muscle rides the recurrent branch — bar six’s crew.', 'Hence, the recurrent’s payroll: all the intrinsics except the cricothyroid, hired by arch six.'], answer: 'All intrinsic laryngeal muscles except the cricothyroid; hired by arch six.' },
            { q: 'Which nerve serves each of arches one, two and three?', solution: ['Setup: one nerve per bar.', 'Now, arch one is the trigeminal’s bar (V, with V3 to the chewing muscles).', 'So, arch two is the facial’s (VII); arch three the glossopharyngeal’s (IX).', 'Hence, the ladder: V, VII, IX — the first three wires of the throat’s map.'], answer: 'Arch 1: CN V. Arch 2: CN VII. Arch 3: CN IX.', figures: [{ svg: f73Sol1(), caption: 'The ladder the answer walks.' }] },
          ] },
        { level: 'L3', questions: [
            { q: 'Explain why the inferior parathyroids end up lower than the superior ones, naming both pouches.', solution: ['Setup: pouch three buds the inferior parathyroids and the thymus; pouch four buds the superior pair.', 'Now, the thymus descends deep, dragging pouch three’s parathyroids partway.', 'So, pouch three’s pair releases LOW; pouch four’s pair travels little and settles HIGH.', 'Hence, the adult names are journey receipts: inferior from pouch three, superior from pouch four — the numbering inverted by the drag.'], answer: 'Inferior parathyroids from pouch three (dragged by the descending thymus); superior parathyroids from pouch four (short travel).', figures: [{ svg: f73Sol3(), caption: 'The two journeys, the answer’s own picture.' }] },
            { q: 'A child has low calcium, no thymic shadow, and a truncal heart defect. Assemble the diagnosis from the ledger.', solution: ['Setup: three findings, three ledger lines.', 'Now, low calcium = parathyroid failure; no thymic shadow = thymic aplasia; a truncal defect = the conotruncal corner of 7.2.', 'So, the third-and-fourth pouch failure joins all three: DiGeorge syndrome.', 'Hence, the genetic receipt is the 22q11.2 deletion — one address, three failures.'], answer: 'DiGeorge syndrome — the 3rd-and-4th pouch failure on 22q11.2: hypocalcaemia, thymic aplasia, conotruncal defect.' },
            { q: 'Which muscles ride the recurrent laryngeal branch, and which bar hired them?', solution: ['Setup: the intrinsic laryngeal team splits by bar.', 'Now, the cricothyroid alone rides the superior laryngeal branch — bar four’s hire.', 'So, every OTHER intrinsic laryngeal muscle rides the recurrent branch — bar six’s crew.', 'Hence, the recurrent’s payroll: all the intrinsics except the cricothyroid, hired by arch six.'], answer: 'All intrinsic laryngeal muscles except the cricothyroid; hired by arch six.' },
          ] },
        { level: 'L4', questions: [
            { q: 'Build the full arch-to-nerve table from memory, then justify the X split.', solution: ['Setup: five bars, one nerve each.', 'Now, rows: arch 1 to V, arch 2 to VII, arch 3 to IX.', 'So, arches 4 and 6 both to X — the superior laryngeal branch serves 4 (cricothyroid), the recurrent branch serves 6 (the other intrinsics).', 'Hence, the split is one nerve with two branch names — the bar count is five, the nerve count is four, the branch count is five.'], answer: '1–V, 2–VII, 3–IX, 4–X (superior laryngeal), 6–X (recurrent laryngeal); CN X carries two bars on two named branches.' },
            { q: 'Why do the stapes and the malleus come from different arches when all three ear bones work together?', solution: ['Setup: the three hearing bones are malleus, incus, stapes.', 'Now, the ledger: malleus and incus drop from Meckel’s core (arch one); the stapes drops from Reichert’s core (arch two).', 'So, the working chain spans a bar boundary — the team was assembled from two crews.', 'Hence, the composite answer: two bones from arch one, one from arch two — a ledger fact no adult anatomy alone can explain.'], answer: 'Malleus + incus from arch one (Meckel); stapes from arch two (Reichert) — the ear’s chain is a two-bar composite.' },
            { q: 'A stem describes a jaw and ear-bone malformation with chewing-muscle weakness. Price it on the ledger.', solution: ['Setup: jaw, ear bones and chewing muscles all ride one bar.', 'Now, arch one drops the mandible, the malleus and incus, and its V3 runs the chewing muscles.', 'So, all three findings are arch-one findings — the first-arch syndrome family (Treacher Collins, Pierre Robin).', 'Hence, the receipt: one bar under-built, its nerve route still routed, its drops named.'], answer: 'A first-arch (Meckel) failure: mandible + malleus/incus + V3 findings — the first-arch syndrome family.' },
          ] },
        { level: 'L5', questions: [
            { q: 'DiGeorge joins a pouch failure to a heart failure. Explain the join using both lessons’ registers.', solution: ['Setup: 7.3 owns the pouches; 7.2 owns the outflow corner.', 'Now, pouches three and four fail together (22q11.2): thymus and parathyroids absent.', 'So, the same developmental corner is patrolled by neural-crest cells that also steer the spiral septum — their disruption brings conotruncal defects alongside.', 'Hence, one address (22q11.2), two lessons’ receipts: the pouch ledger and the outflow ledger fail in the same child — which is exactly why DiGeorge stems feel like two exams in one.'], answer: 'Pouches 3 + 4 fail (thymus, parathyroids) while the neural-crest-steered outflow fails alongside (conotruncal defects) — one 22q11.2 address, two ledgers.' },
            { q: 'Two students argue: “The inferior parathyroids are named for their pouch.” Referee with the drag register.', solution: ['Setup: the claim — inferior glands come from a “lower” pouch.', 'Now, the ledger: pouch three (numerically lower than four) delivers the INFERIOR glands — so the claim is backwards.', 'So, the names track the journey, not the number: the thymus’s drag, not the pouch’s label, set the adult position.', 'Hence, the honest ruling: adult position is travel history — the student who quoted the journey wins, and the same referee call applies to the recurrent nerve’s detour from 7.2.'], answer: 'The claim is inverted: inferior glands come from pouch three — the name records the thymus-drag journey, not the pouch number.' },
          ] },
        { level: 'L6', questions: [
            { q: 'Design the one-question probe that separates a first-arch failure from a DiGeorge failure on a stem, using only this lesson.', solution: ['Setup: both are “something in the throat failed” — the stem must be split by one question.', 'Now, ask: are the failures SKELETAL (jaw, ear bones, chewing) or ORGAN-POCKET (thymus, calcium, heart)?', 'So, skeletal findings = the first-arch family (Meckel, Treacher Collins/Pierre Robin); organ-pocket findings = the 3rd/4th pouch failure (DiGeorge, 22q11.2).', 'Hence, the probe — “bones or organs?” — routes the stem to the right ledger in one move.'], answer: 'Ask “bones or organs?”: skeletal = first-arch syndrome; organ-pocket (thymus/calcium/heart) = DiGeorge, 22q11.2.' },
            { q: 'A model embryo loses its neural crest migration entirely. Using 7.1, 7.2 and this lesson, predict the throat-and-heart receipt in order.', solution: ['Setup: three lessons share one cell type.', 'Now, 7.1: the crest buds from the fold crests — the plate still folds, the tube still closes (crest-independent windows hold: day 22 to 25 to 27-28).', 'So, 7.2: the spiral septum (weeks 5 to 7) fails — truncal/TGA-class outflow findings; 7.3: arch remodelling falters — arch-derivative findings ride the same loss.', 'Hence, the ordered receipt: a closed neural tube with a beating heart, then outflow and arch failures together — exactly the DiGeorge-shaped corner, arrived at by a different door.'], answer: 'Tube closes and beats on schedule; then the crest-dependent weeks 5-to-7 work fails together — outflow (7.2) and arch derivatives (7.3) — the DiGeorge-shaped corner by another door.' },
          ] },
      ] },
    { kind: 'para', text: 'Close the craft with its ledger restated. Five bars contributed (the fifth never formed) with five nerve pairs — V, VII, IX, and X’s two branches for arches four and six. The skeletal drops: Meckel to malleus, incus and mandible; Reichert to stapes, styloid and the hyoid’s upper part; arch three to the hyoid’s lower part; arches four and six to the laryngeal cartilages. Four pockets worked: ear and tube, tonsil, inferior parathyroids with the thymus, superior parathyroids with the C-cell body — and the thymus’s drag inverted the gland names. The failures have addresses: first-arch syndromes on the bar, DiGeorge on the pockets with 22q11.2, a buried groove leaving its cyst. Every line is pinned; the throat’s whole adult map now reads as one receipt.' },
        { kind: 'para', text: 'One last walk before the hand-off, the whole ladder in a breath. Six numbered, five built, five wired, four pockets working; malleus and incus from Meckel, stapes from Reichert, the hyoid split at its waist, the larynx split between bar four and bar six; pouches to ear, tonsil, thymus and glands, the drag inverting the gland names; groove one surviving as the ear canal, its floor the eardrum; DiGeorge at the one address, first-arch syndromes on their bar. If you can say that breath back, you own the craft — and the exam can only ask you for pieces of it.' },
{ kind: 'para', text: 'And the hand-off to 7.4. This lesson followed pieces as they DROPPED and DRAGGED; the last lesson of the chapter asks the doctor’s two remaining questions — how twins come to share (or not share) the same house, and WHEN the whole build is fragile enough that one bad exposure rewrites the receipts. The critical period you will meet sits inside the same weeks this chapter has been walking; the split ladder repeats the lesson’s oldest rule — timing decides the outcome. Bring the census discipline; the receipt page closes the chapter.' },
  ],
}

/* ================================================================
   ANATOMY 7.4 · The Critical-Period Receipt Priced Straight — seat D
   (orchestrator direct-write, RUN 58: every wave died EMPTY — the
   run-56/57 ladder). Vivid palette + svg helpers, prefixed a74/f74.
   The chapter's receipt page: the twin ladder and the fragile weeks.
   ================================================================ */

const a74 = {
  structure: '#16a34a',
  ink: '#166534',
  mid: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  conn: '#d97706',
  accent: '#ea580c',
  warn: '#dc2626',
  tintA: '#fef3c7',
  tintB: '#ffedd5',
  sep: '#fcd34d',
  grid: '#5eead4',
  white: '#ffffff',
  inkOnPaper: '#1c1917',
  paper: '#fffdf5',
} as const

const a74FONT = 'system-ui, sans-serif'

function f74Svg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${a74FONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${a74.paper}"/>` +
    inner +
    '</svg>'
  )
}

function f74Txt(
  x: number, y: number, s: string,
  o?: { size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; bold?: boolean },
): string {
  const size = o?.size ?? 13
  const fill = o?.fill ?? a74.ink
  const anchor = o?.anchor ?? 'start'
  const weight = o?.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function f74Line(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function f74Dot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function f74Arrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
  const sw = w ?? 2
  const dx = x2 - x1
  const dy = y2 - y1
  const L = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / L
  const uy = dy / L
  const hx = x2 - ux * 8
  const hy = y2 - uy * 8
  const px = -uy * 3.6
  const py = ux * 3.6
  return (
    `<line x1="${x1}" y1="${y1}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>` +
    `<polygon points="${x2},${y2} ${(hx + px).toFixed(1)},${(hy + py).toFixed(1)} ${(hx - px).toFixed(1)},${(hy - py).toFixed(1)}" fill="${stroke}"/>`
  )
}

function f74Rrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function f74Label(x: number, y: number, s: string, color: string): string {
  const wBox = Math.max(28, s.length * 7.2 + 16)
  return (
    f74Rrect(x, y - 15, wBox, 22, 11, a74.tintB, color, 1.4) +
    f74Txt(x + wBox / 2, y, s, { size: 11.5, fill: a74.inkOnPaper, anchor: 'middle', bold: true })
  )
}

/* ---------- body figures ---------- */

function f74Fig1(): string {
  const parts: string[] = []
  parts.push(f74Txt(200, 24, 'The twin census: two kinds of twinning', { size: 15, fill: a74.ink, anchor: 'middle', bold: true }))
  parts.push(f74Rrect(50, 50, 130, 220, 10, a74.tintA, a74.structure, 2))
  parts.push(f74Txt(115, 76, 'dizygotic', { size: 12.5, fill: a74.tealInk, anchor: 'middle', bold: true }))
  parts.push(f74Txt(115, 94, 'two eggs, two houses', { size: 10, fill: a74.inkOnPaper, anchor: 'middle' }))
  parts.push(f74Rrect(58, 150, 114, 100, 8, a74.white, a74.teal, 2))
  parts.push(f74Txt(115, 205, 'about two thirds', { size: 10, fill: a74.tealInk, anchor: 'middle', bold: true }))
  parts.push(f74Rrect(220, 50, 130, 110, 10, a74.tintB, a74.accent, 2))
  parts.push(f74Txt(285, 76, 'monozygotic', { size: 12.5, fill: a74.accent, anchor: 'middle', bold: true }))
  parts.push(f74Txt(285, 94, 'one egg, split late', { size: 10, fill: a74.inkOnPaper, anchor: 'middle' }))
  parts.push(f74Rrect(240, 110, 90, 50, 8, a74.white, a74.accent, 2))
  parts.push(f74Txt(285, 140, 'about one third', { size: 10, fill: a74.accent, anchor: 'middle', bold: true }))
  parts.push(f74Txt(285, 205, 'risk rises with maternal age', { size: 10.5, fill: a74.ink, anchor: 'middle' }))
  parts.push(f74Txt(285, 222, 'and with assisted reproduction', { size: 10.5, fill: a74.ink, anchor: 'middle' }))
  parts.push(f74Txt(200, 306, 'the census: roughly two thirds dizygotic, one third monozygotic', { size: 11.5, fill: a74.tealInk, anchor: 'middle' }))
  return f74Svg(400, 330, 'The twin census bars', parts.join(''))
}

function f74Fig2(): string {
  const parts: string[] = []
  parts.push(f74Txt(210, 24, 'The split ladder: timing writes the house plan', { size: 15, fill: a74.ink, anchor: 'middle', bold: true }))
  const rungs = [
    ['days 1 to 3', 'two houses, two rooms', 'DC + DA', a74.conn],
    ['days 3 to 8', 'one house, two rooms', 'MC + DA', a74.accent],
    ['days 8 to 13', 'one house, one room', 'MC + MA', a74.warn],
    ['after day 13', 'the split cannot finish', 'conjoined', a74.teal],
  ]
  for (let i = 0; i < 4; i++) {
    const y = 46 + i * 64
    parts.push(f74Rrect(30, y, 120, 44, 8, a74.tintA, rungs[i][3], 1.8))
    parts.push(f74Txt(40, y + 20, rungs[i][0], { size: 11, fill: a74.inkOnPaper, anchor: 'start', bold: true }))
    parts.push(f74Txt(40, y + 36, rungs[i][1], { size: 9, fill: a74.inkOnPaper, anchor: 'start' }))
    parts.push(f74Label(170, y + 22, rungs[i][2], rungs[i][3]))
  }
  parts.push(f74Txt(335, 66, 'two houses', { size: 10, fill: a74.conn, anchor: 'middle', bold: true }))
  parts.push(f74Rrect(310, 74, 50, 30, 5, a74.white, a74.conn, 1.6))
  parts.push(f74Rrect(332, 74, 6, 30, 2, a74.tintB, a74.conn, 1))
  parts.push(f74Txt(335, 128, 'one house, two rooms', { size: 10, fill: a74.accent, anchor: 'middle', bold: true }))
  parts.push(f74Rrect(310, 136, 50, 30, 5, a74.white, a74.accent, 1.6))
  parts.push(f74Line(335, 136, 335, 166, a74.accent, 1.4))
  parts.push(f74Txt(335, 190, 'one house, one room', { size: 10, fill: a74.warn, anchor: 'middle', bold: true }))
  parts.push(f74Rrect(310, 198, 50, 30, 5, a74.white, a74.warn, 1.6))
  parts.push(f74Txt(320, 290, 'the 3-to-8 rung: most common', { size: 10.5, fill: a74.accent, anchor: 'middle', bold: true }))
  parts.push(f74Txt(210, 316, 'four rungs — the calendar decides the address', { size: 11.5, fill: a74.tealInk, anchor: 'middle' }))
  parts.push(f74Txt(210, 338, 'the ladder finishes before the band begins — twinning is pre-band business', { size: 10.5, fill: a74.mid, anchor: 'middle' }))
  return f74Svg(420, 358, 'The monozygotic split ladder with house drawings', parts.join(''))
}

function f74Fig3(): string {
  const parts: string[] = []
  parts.push(f74Txt(210, 24, 'The sensitivity curve and the fragile band', { size: 15, fill: a74.ink, anchor: 'middle', bold: true }))
  parts.push(f74Line(40, 230, 380, 230, a74.structure, 2))
  parts.push(f74Line(40, 230, 40, 50, a74.structure, 2))
  parts.push(f74Txt(44, 62, 'sensitivity', { size: 10, fill: a74.ink, anchor: 'start' }))
  parts.push(f74Txt(395, 224, 'weeks', { size: 10.5, fill: a74.tealInk, anchor: 'end' }))
  parts.push(f74Rrect(140, 50, 150, 180, 6, a74.tintA, a74.warn, 1.6))
  parts.push(f74Txt(215, 44, 'weeks 3 to 8 — the fragile band', { size: 10.5, fill: a74.warn, anchor: 'middle', bold: true }))
  const pts: [number, number][] = [
    [70, 225], [110, 200], [160, 90], [220, 70], [270, 110], [320, 170], [370, 200],
  ]
  for (let i = 0; i < pts.length - 1; i++) {
    parts.push(f74Line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], a74.accent, 2.4))
    parts.push(f74Dot(pts[i][0], pts[i][1], 3, a74.accent))
  }
  parts.push(f74Dot(pts[pts.length - 1][0], pts[pts.length - 1][1], 3, a74.accent))
  parts.push(f74Label(70, 260, 'all-or-none', a74.conn))
  parts.push(f74Label(185, 268, 'structure', a74.warn))
  parts.push(f74Label(275, 262, 'growth + function', a74.teal))
  parts.push(f74Txt(215, 300, 'the band spans days 15 to 56 — organogenesis lives here', { size: 11.5, fill: a74.tealInk, anchor: 'middle' }))
  return f74Svg(420, 324, 'The teratogen sensitivity curve with the weeks 3 to 8 band', parts.join(''))
}

function f74Fig4(): string {
  const parts: string[] = []
  parts.push(f74Txt(220, 24, 'The three principles, one clipboard', { size: 15, fill: a74.ink, anchor: 'middle', bold: true }))
  const prims: [string, string, string][] = [
    ['GENOTYPE', 'who is exposed — mother and embryo each carry a susceptibility', a74.conn],
    ['DOSE', 'how much — the receipt grows with the exposure', a74.accent],
    ['TIMING', 'when — the calendar picks the receipt the band can write', a74.warn],
  ]
  for (let i = 0; i < 3; i++) {
    const y = 50 + i * 74
    parts.push(f74Rrect(40, y, 180, 52, 8, a74.tintA, prims[i][2], 2))
    parts.push(f74Txt(52, y + 22, prims[i][0], { size: 12, fill: a74.inkOnPaper, anchor: 'start', bold: true }))
    parts.push(f74Txt(52, y + 40, prims[i][1].slice(0, 34), { size: 8.5, fill: a74.inkOnPaper, anchor: 'start' }))
    parts.push(f74Txt(52, y + 50, prims[i][1].slice(34), { size: 8.5, fill: a74.inkOnPaper, anchor: 'start' }))
    parts.push(f74Arrow(230, y + 26, 260, y + 26, prims[i][2], 1.8))
    parts.push(f74Label(270, y + 26, ['the who', 'the how much', 'the when'][i], prims[i][2]))
  }
  parts.push(f74Txt(220, 292, 'ask all three of any agent — the stem always hides at least one', { size: 11.5, fill: a74.tealInk, anchor: 'middle' }))
  return f74Svg(440, 312, 'The three teratogen principles panel', parts.join(''))
}

/* ---------- solution mini-figures ---------- */

function f74Sol1(): string {
  const parts: string[] = []
  const rows = ['1 to 3: two houses', '3 to 8: one house two rooms', '8 to 13: one house one room', '13+: unfinished — conjoined']
  for (let i = 0; i < 4; i++) {
    parts.push(f74Rrect(20, 20 + i * 30, 250, 24, 6, i % 2 === 0 ? a74.tintA : a74.tintB, a74.accent, 1.6))
    parts.push(f74Txt(32, 37 + i * 30, rows[i], { size: 10.5, fill: a74.inkOnPaper, anchor: 'start', bold: true }))
  }
  parts.push(f74Txt(145, 156, 'the ladder walked top to bottom', { size: 10.5, fill: a74.tealInk, anchor: 'middle' }))
  return f74Svg(290, 170, 'The split ladder strip mini', parts.join(''))
}

function f74Sol2(): string {
  const parts: string[] = []
  parts.push(f74Line(30, 110, 370, 110, a74.structure, 1.8))
  parts.push(f74Txt(38, 128, 'week 3', { size: 10, fill: a74.tealInk, anchor: 'middle', bold: true }))
  parts.push(f74Txt(215, 128, 'week 8', { size: 10, fill: a74.warn, anchor: 'middle', bold: true }))
  parts.push(f74Rrect(115, 92, 200, 18, 5, a74.tintA, a74.warn, 1.6))
  parts.push(f74Txt(215, 105, 'days 15 to 56: the fragile band', { size: 9.5, fill: a74.inkOnPaper, anchor: 'middle', bold: true }))
  parts.push(f74Rrect(115, 130, 52, 18, 5, a74.conn, a74.ink, 1.4))
  parts.push(f74Txt(141, 143, '20 to 36', { size: 9.5, fill: a74.inkOnPaper, anchor: 'middle', bold: true }))
  parts.push(f74Txt(210, 66, 'thalidomide: inside the band', { size: 10.5, fill: a74.tealInk, anchor: 'middle' }))
  parts.push(f74Arrow(141, 112, 141, 128, a74.conn, 1.6))
  parts.push(f74Txt(200, 164, 'the receipt: an exposure is judged by its CALENDAR', { size: 11, fill: a74.tealInk, anchor: 'middle' }))
  return f74Svg(400, 174, 'The band with the thalidomide window mini', parts.join(''))
}

function f74Sol3(): string {
  const parts: string[] = []
  parts.push(f74Rrect(30, 40, 200, 60, 8, a74.tintA, a74.structure, 2))
  parts.push(f74Txt(130, 64, 'all twins', { size: 11, fill: a74.tealInk, anchor: 'middle', bold: true }))
  parts.push(f74Txt(130, 82, 'the whole census', { size: 9.5, fill: a74.inkOnPaper, anchor: 'middle' }))
  parts.push(f74Arrow(230, 70, 290, 70, a74.accent, 2))
  parts.push(f74Rrect(300, 40, 110, 60, 8, a74.tintB, a74.accent, 2))
  parts.push(f74Txt(355, 64, 'one third × 0.70', { size: 10, fill: a74.accent, anchor: 'middle', bold: true }))
  parts.push(f74Txt(355, 82, 'about 21 in 100', { size: 10, fill: a74.inkOnPaper, anchor: 'middle' }))
  parts.push(f74Txt(200, 140, 'the mono-di share: one third of twins, times the 0.70 rung share', { size: 11, fill: a74.tealInk, anchor: 'middle' }))
  return f74Svg(440, 156, 'The all twins share bar mini', parts.join(''))
}

/* ================================================================
   the lesson object
   ================================================================ */

export const lessonAnat704: Lesson = {
  id: 'anat-the-critical-period-receipt-priced',
  number: '7.4',
  title: 'The Critical-Period Receipt Priced Straight',
  concepts: [
    'dizygotic',
    'monozygotic',
    'chorionicity',
    'amnionicity',
    'critical period',
    'teratogen',
    'thalidomide',
    'fetal alcohol spectrum',
  ],
  objectives: [
    'State the twin census and the dizygotic risk register honestly.',
    'Walk the four-rung monozygotic split ladder and its chorion-and-amnion consequences.',
    'Convert weeks to days and place the critical period at weeks 3 to 8 (days 15 to 56).',
    'Price the classic teratogens against the band — thalidomide’s receipt included.',
    'Close the chapter: four lessons, one map, the ch.8 hand-off.',
  ],
  prerequisites: ['anat-the-arch-and-pouch-craft'],
  sources: ['moore-developing-human-register', 'langman-embryology-register', 'cdc-fasd-register', 'thalidomide-trust-register'],
  blocks: [
    { kind: 'para', text: 'Lesson 7.3 finished the head’s scaffolding from bars and pockets. This closing lesson is the chapter’s receipt page — the two registers every clinic asks about at its most anxious moments. First: how do twins come to share, or not share, the same house? Second: WHEN is the build fragile enough that one bad exposure rewrites every receipt we have written? Both registers reward the same discipline you have practised all chapter — timing decides the outcome. The embryo’s calendar is not a background detail; it is the diagnosis.' },
    { kind: 'para', text: 'Notice how the two registers are really one. The twin ladder reads the FIRST days; the critical period reads the FIRST weeks; both ask the same question — what has been built by now, and what can still be changed? A split at day 9 cannot make two houses because the house exists; an exposure at day 30 cannot miss the tube because the tube is closing that week. Once you see the chapter this way, the receipt page is less a new topic than the whole build, read through its most sensitive lens. Keep the build in your pocket; the receipts will name themselves.' },
    { kind: 'heading', text: 'The Twin Census' },
    { kind: 'para', text: 'Start with the census. Twins come in two kinds, and the kinds are built differently from the first minute. **Dizygotic** twins (di = two; zygote = the fertilised egg) are two eggs, fertilised separately — two whole builds running side by side. **Monozygotic** twins (mono = one) are one egg that split after fertilisation — one build that became two. The register’s split: roughly TWO THIRDS of twins are dizygotic, about ONE THIRD monozygotic. The engine checks the pair: two thirds beats one third, and together they account for the whole census.' },
    { kind: 'callout', tone: 'definition', title: 'Dizygotic and monozygotic', text: 'Dizygotic twins arise from two separately fertilised eggs; monozygotic twins arise from ONE fertilised egg that splits. In five-year-old words: dizygotic twins are two seedlings from two seeds planted the same day; monozygotic twins are one seedling that forked into two stems after it sprouted.' },
    { kind: 'para', text: 'The dizygotic risk has an honest register of its own. Two eggs released in one cycle becomes MORE likely as the mother ages — the ovary’s braking fades over the years — and fertility medicine can deliberately multiply the eggs. So dizygotic twinning is the kind that family history and fertility treatment move. Monozygotic twinning, by contrast, is largely a chance event of the early build — the split rate stays remarkably steady across populations. The clinic’s first question about any twin pair, “identical or fraternal?”, is really asking which build happened — and each build has different house plans, which the next section walks.' },
    { kind: 'para', text: 'How does one build split in the first place? The honest register says: mostly a mystery of the early ball — the inner cell mass parts ways, or the disc folds in two, and the forces behind it are not fully pinned by any single mechanism. What IS pinned is the consequence table: whenever the split happened, the house plan follows. This is a recurring shape in embryology — mechanism uncertain, consequence table exact — and the clinic lives comfortably on consequence tables. The ladder is therefore strong medicine even where its cause is soft ground, and the exam never needs the mechanism to ask the consequence.' },
    { kind: 'para', text: 'One honest wrinkle before the ladder: the census words and the HOUSE words do not always agree. A dizygotic pair always has two houses — separate eggs cannot share one — but two houses do NOT prove dizygotic, because an early monozygotic split (the ladder’s first rung) also makes two houses. And the everyday words have their own drift: twins who look different are usually dizygotic, but genetics occasionally surprises. That is why the register keeps the two questions separate — the egg count answers WHAT happened; the house count answers WHEN it happened. Confusing the two is the ladder’s classic exam trap, and the ladder itself is the referee.' },
    { kind: 'para', text: 'When the everyday words must be settled — for transplant matching, for research cohorts, for the family’s own curiosity — the referee is DNA: same fertilisation, near-identical genome; two fertilisations, siblings who happened to share a womb. The clinic’s formal answer rides on genetics, the embryology explains the house plans, and the two together settle what the mirror only suggests. The lesson’s discipline is to keep the three languages straight: census words, house words, and the genome’s own verdict.' },
    { kind: 'figure', caption: 'Figure 7.4-1 — The census: about two thirds dizygotic (two eggs, two houses), one third monozygotic (one egg, split). The dizygotic risk rises with maternal age and with assisted reproduction; the monozygotic rate stays steady.', svg: f74Fig1() },
    { kind: 'heading', text: 'The Split Ladder' },
    { kind: 'para', text: 'Here is the lesson’s spine. A monozygotic twin’s chorion and amnion — the outer house and the inner rooms — depend on WHEN the split happened. The register gives FOUR rungs, ordered by the calendar. Split at days 1 to 3 (the morula stage): the two halves are complete builds, each growing its own outer house and its own rooms — **dichorionic-diamniotic**. Split at days 3 to 8 (the blastocyst’s inner cell mass): the outer house is already one, but the rooms separate — **monochorionic-diamniotic**, the MOST common rung. Split at days 8 to 13 (the bilaminar disc of 7.1): even the rooms are shared — **monochorionic-monoamniotic**. And a split attempted after day 13 cannot finish — **conjoined** twins.' },
    { kind: 'para', text: 'The engine prices the ladder’s arithmetic. The rungs are ordered: 1, then 3, then 8, then 13. The shares: about a quarter to nearly a third of monozygotic pairs on the first rung, roughly two thirds on the second — the most common — and only a few percent on the third. Sum them and the census closes to one whole, with the conjoined rung the rare remainder. One more piece of arithmetic the exams love: since monozygotic twins are about one third of ALL twins, and the mono-di rung is about 0.70 of those, the share of all twins that is monochorionic-diamniotic monozygotic is 0.30 × 0.70 = 0.21 — about one in five of all twin pairs.' },
    { kind: 'figure', caption: 'Figure 7.4-2 — The split ladder: four rungs by split-day, each with its house plan — two houses; one house two rooms; one house one room; unfinished. The days-3-to-8 rung is the most common.', svg: f74Fig2() },
    { kind: 'callout', tone: 'warn', title: 'The house plan is a surveillance plan', text: 'Chorionicity is not trivia — it is the obstetric risk register. Monochorionic pairs SHARE the one placenta’s plumbing, so one twin can out-take the other; the monochorionic-monoamniotic pair also shares one room, with cord-entanglement risk on top. Reading the house plan from an early scan tells the obstetric team WHICH surveillance schedule to run — the ladder is a monitoring decision, not a memory test.' },
    { kind: 'para', text: 'The shared-house risk has a name worth carrying: when one monochorionic twin’s vessels out-take the other’s across their shared placenta, the imbalance is the twin-to-twin transfusion picture — one twin grows and urinates more while the other under-fills. The ladder explains why this is a MONOchorionic disease only: two houses means two independent plumbings, so no imbalance can flow between them. The obstetric answer is surveillance on the shared house — and, in severe cases, treatment on the shared plumbing itself. The house plan, again, is the plan of care.' },
    { kind: 'para', text: 'One more honesty for completeness. A pregnancy that began as twins sometimes continues as one — an early twin can stop developing and be absorbed, the picture old textbooks called the vanishing twin. The register’s lesson is to read the FINAL house plan, not the first: what the scan shows at the monitoring visits is what the surveillance must answer. The ladder classifies what EXISTS; the calendar explains what happened; neither is embarrassed by the other.' },
    { kind: 'heading', text: 'The Critical Period' },
    { kind: 'para', text: 'Now the second register. Convert weeks to days first — the arithmetic the whole band hangs on: week 3 spans days 15 to 21, and week 8 ends at day 56 (8 × 7 = 56). The **critical period** — the window of maximum structural sensitivity — is WEEKS 3 TO 8, exactly days 15 to 56. Inside that band, the organs are being assembled (the chapter’s own evidence: the tube closed, the heart beat, the septa were welded, the arches dropped — all inside weeks 3 to 8). An insult during the band lands on a construction site: it can leave a structural receipt.' },
    { kind: 'para', text: 'Before and after the band, the rules change. Before week 3, the embryo is mostly a small cluster of still-versatile cells; a big insult usually ends the pregnancy or the embryo repairs completely — the **all-or-none law**. After week 8, the organs exist; the fetus grows and refines them, so exposures leave mostly GROWTH and FUNCTION receipts — smaller size, slower wiring — rather than brand-new malformations. But the honesty the register prices straight: the central nervous system keeps building long after week 8, so functional brain receipts can follow exposures late into pregnancy. The curve rises into the band, peaks inside it, and falls — but never to zero for the brain.' },
    { kind: 'figure', caption: 'Figure 7.4-3 — The sensitivity curve: the all-or-none zone before week 3, the structural peak inside the shaded weeks-3-to-8 band (days 15 to 56), and the growth-and-function zone after — with the CNS’s long tail named honestly.', svg: f74Fig3() },
    { kind: 'callout', tone: 'definition', title: 'Critical period', text: 'The critical period is the weeks-3-to-8 window (days 15 to 56 post-fertilisation) during which organs are assembled and exposures can produce structural malformations. In five-year-old words: it is the weeks when the house’s walls are being raised — knock a wall then and the house keeps the dent; knock it before the walls exist or after they are built, and the damage is different.' },
        { kind: 'derivation', title: 'Why the early cells obey all-or-none', statement: 'Show from 7.1’s build state that a pre-week-3 insult ends the build or is repaired completely.', steps: [
        { label: 'The cells are versatile', explanation: 'Before day 15 the embryo is a small cluster whose cells have not yet committed to jobs — 7.1’s week of twos is layered, not yet locked.' },
        { label: 'A heavy insult', explanation: 'Enough damage simply ends the build — nothing specific was built yet, so nothing specific can be dented.' },
        { label: 'A modest insult', explanation: 'The versatile cells redistribute the work — the surviving build carries on whole, no receipt left.' },
        { label: 'The contrast', explanation: 'After day 15 the jobs are assigned — the tube, the heart, the arches each on their clock — so an insult now hits a committed crew and leaves a named receipt.' },
      ], result: 'Versatile cells give all-or-none; committed crews give named receipts — the band begins when the assignments begin ($\text{day } 15$).' },
    { kind: 'heading', text: 'The Receipt Priced Straight' },
    { kind: 'para', text: 'The agents. **Thalidomide** is the classic receipt, priced straight: its sensitive window is about days 20 to 36 post-fertilisation — check the placement, 20 sits inside days 15 to 56, and 36 does too, so the whole window sits INSIDE the fragile band — and the limb receipts it left were the shortened, seal-flipper limbs named phocomelia. Withdrawn in 1961 after roughly ten thousand affected children worldwide, it rebuilt the rules of drug testing in pregnancy: every agent now is judged by its CALENDAR first. One drug, one window, one decade — and a permanent change in how the world asks the question.' },
    { kind: 'para', text: 'Carry the limb story one level deeper, because it shows the band working at its finest grain. The limbs are being assembled across the band’s own weeks — the buds rise, the paddles flatten, the fingers separate — and thalidomide’s days-20-to-36 window lands on the buds’ most committed days, which is why the receipts are LIMB receipts and why their severity tracks the exposure day within the window. The three principles in action: one agent (identity), one mother population (genotype), one medicine cabinet of doses (dose), and a six-day calendar that decides everything (timing). The limb weeks are the band’s clearest teaching window, and they belong to the same chapter that priced the tube and the heart.' },
    { kind: 'para', text: 'The thalidomide story also taught the deeper method. The drug passed the tests of its era because those tests never imagined a build calendar — the adult animal tolerated it fine. The children’s receipts clustered by EXPOSURE WEEK, and clinicians who noticed the pattern had to fight the obvious conclusion for months before the withdrawal. The lesson you inherit is procedural: a new agent’s pregnancy register is built from calendars, not averages — which is exactly the three-principles clipboard of Figure 7.4-4. History did the costly experiment once; the register is how the cost stays paid for.' },
    { kind: 'para', text: '**Alcohol** is the register’s hardest honesty: fetal alcohol spectrum disorders are the leading PREVENTABLE cause of intellectual disability, and the honest floor is that no safe amount in pregnancy has been demonstrated. The receipts span growth restriction, facial findings and lifelong learning effects — a functional-heavy spectrum, exactly as the post-band rules predict, though the band’s own exposures can add to it.' },
    { kind: 'para', text: 'Say the floor sentence carefully, because it is the register’s most-quoted line and it deserves its exact shape: no amount of alcohol in pregnancy has been demonstrated safe. Not “any amount is deadly” — the spectrum is dose-shaped like any other register — but the SAFE floor is undemonstrated, so the counsel is zero, honestly held. The same shape recurs for many quiet exposures: the honest register distinguishes “harm demonstrated” from “harm ruled out”, and only the second would license a floor. Most agents never earn the second sentence; alcohol is the register’s standing example of the first half only.' },
    { kind: 'para', text: 'Now the named classics: **isotretinoin** (a retinoid — the vitamin-A class, with a strong malformation receipt), **warfarin** (the weeks-6-to-9 nasal-and-limb receipt), **valproate** (an anti-epileptic carrying a neural-tube risk of about one to two percent — cross-reference 7.1’s folate honesty), and **rubella** (the early-weeks infection whose triad is cataract, deafness and heart disease — three organ receipts from one virus).' },
    { kind: 'para', text: 'The rubella line deserves its own paragraph because it carries the register’s best prevention story. The triad’s three organs — eye, ear, heart — are exactly the early builders of weeks 3 to 8, which is why the infection’s worst receipts cluster there; the honest corollary is that prevention happens BEFORE pregnancy, at the vaccination clinic, not during it. Warfarin’s line carries a twin-shaped lesson of its own: the anticoagulant trade — the medicine that crosses and the substitute that does not — is a calendar decision as much as a pharmacy decision, priced week by week against the band.' },
    { kind: 'para', text: 'And the three principles that organise every agent question. GENOTYPE: the same exposure hits different genomes differently — the mother and the embryo each contribute susceptibility. DOSE: more of the agent, more of the receipt — the dose-response is real and measurable. TIMING: the calendar decides WHICH receipt — the band makes structural findings; later weeks make growth and function ones. Three principles, three questions you can ask about ANY new agent: who is exposed, how much, and when. The engine pins the count at three and the thalidomide window at 20 to 36.' },
    { kind: 'para', text: 'A paragraph of honesty about the census numbers themselves, because you will meet them quoted differently in different books. The twin census rides on populations — the two-thirds share shifts with the population’s age structure and its fertility practices, so textbooks range around the register’s anchor while keeping the ORDER: dizygotic always the majority, monozygotic the steady minority. The ladder shares carry the same population honesty. What never shifts is the ladder’s ORDER and its house plans — those are calendar facts, not population facts. When a stem disagrees with a book, check which kind of number is being quoted: the register’s order is bedrock; the shares are regional.' },
        { kind: 'figure', caption: 'Figure 7.4-4 — The three principles on one clipboard: genotype (the who), dose (the how much), timing (the when) — the working order puts timing first, because the calendar frames every other answer.', svg: f74Fig4() },
    { kind: 'callout', tone: 'insight', title: 'The calendar is the diagnosis', text: 'Every teratology stem in every exam is secretly a calendar question: “exposure at week X — what receipt?” Place X inside days 15 to 56 and expect structure; before it, all-or-none; after it, growth and function. The register you already hold — tube day 25/27-28, heart day 22-23, septa weeks 4 to 7, arches weeks 4 to 5 — tells you WHICH structure each week is building. The two registers interlock, and the interlock is the exam’s favourite lock.' },
    { kind: 'heading', text: 'Worked Illustrations' },
    { kind: 'example', title: 'Walk the ladder with the share arithmetic', steps: [
        'Setup: the ladder’s four rungs, by split-day: 1 to 3, 3 to 8, 8 to 13, after 13.',
        'Now, attach the house plans: two houses; one house two rooms; one house one room; unfinished — conjoined.',
        'So, attach the shares: about a quarter to a third; about 0.70 (the most common); a few percent; the rare remainder — summing to the whole monozygotic census.',
        'Hence, a scan shows ONE house with TWO rooms — you name the rung (days 3 to 8), the chorionicity (mono), the amnionicity (di), and the surveillance schedule that follows.',
      ], figures: [{ svg: f74Sol1(), caption: 'The ladder strip, walked as the answer walks it.' }] },
    { kind: 'example', title: 'Convert the calendar and place the thalidomide window', steps: [
        'Setup: the band is weeks 3 to 8; convert: week 3 starts at day 15, week 8 ends at day 56.',
        'Now, thalidomide’s sensitive window is days 20 to 36 post-fertilisation.',
        'So, check the placement: 20 is at or after 15, and 36 is before 56 — the whole window sits INSIDE the band.',
        'Hence, the receipt is structural (limbs), exactly as the band predicts — and the honest historical note: withdrawn 1961, about ten thousand affected children worldwide.',
      ], figures: [{ svg: f74Sol2(), caption: 'The band with the thalidomide window seated inside it.' }] },
    { kind: 'example', title: 'Price the all-twins share (0.30 × 0.70 = 0.21)', steps: [
        'Setup: monozygotic twins are about 0.30 of all twins; the mono-di rung takes about 0.70 of those.',
        'Now, multiply: 0.30 × 0.70 = 0.21.',
        'So, about 21 in every 100 twin pairs are monochorionic-diamniotic monozygotic — the most common MZ house plan in the whole census.',
        'Hence, the obstetric corollary: one-fifth of twins share one placenta’s plumbing, which is why chorionicity is read early and monitored hard.',
      ], figures: [{ svg: f74Sol3(), caption: 'The share bar: the census filtered twice.' }] },
    { kind: 'heading', text: 'The Agents Table' },
    { kind: 'table', caption: 'Table 7.4-A — The classic agents against the band: each with its window and its receipt, all priced from the register.', head: ['Agent', 'The window', 'The receipt'], rows: [
        ['thalidomide', 'days 20-36 post-fertilisation', 'limb reductions (phocomelia); withdrawn 1961; about 10,000 affected worldwide'],
        ['alcohol', 'no demonstrated safe floor', 'fetal alcohol spectrum — the leading preventable cause of intellectual disability'],
        ['isotretinoin', 'the band and beyond', 'a retinoid’s malformation receipt — the vitamin-A class honesty'],
        ['warfarin', 'weeks 6-9', 'nasal and limb findings — the anticoagulant swap question'],
        ['valproate', 'the band', 'neural-tube risk about 1-2% — the 7.1 folate honesty cross-reference'],
        ['rubella', 'the early weeks', 'cataract + deafness + heart disease — one virus, three organ receipts'],
      ] },
    { kind: 'para', text: 'The interlock table is the exam’s engine room, because every teratology stem names a WEEK and the week names the BUILD. Week 3 to 4: the tube is closing and the heart begins to beat — 7.1 and 7.2’s registers — so a receipt here reads as neural-tube or early-heart findings. Week 4 to 5: the arches and pouches rise — 7.3’s territory. Week 5 to 7: the septa weld and the outflow spirals. Week 6 to 9: warfarin’s named window. Place any agent against this column and the stem answers itself — the chapter’s four lessons are also the teratology index.' },
    { kind: 'table', caption: 'Table 7.4-B — The interlock: each week’s build (from 7.1-7.3) beside the agent windows that ride it.', head: ['The calendar', 'The build that week', 'The agent riding it'], rows: [
        ['weeks 3-4', 'neural tube closing; heart fusing, then beating', 'valproate’s tube risk sits at the tube’s own window'],
        ['weeks 4-5', 'arches and pockets rising; cushions fusing', 'rubella’s early triad rides the heart-and-eye weeks'],
        ['weeks 5-7', 'septa welded; outflow spirals; the last membranous panel', 'the conotruncal corner the DiGeorge receipt shares'],
        ['weeks 6-9', 'palate and limb plates refining', 'warfarin’s named window (nasal and limb findings)'],
        ['days 20-36', 'the limb buds’ own early weeks inside the band', 'thalidomide’s window — the historical anchor'],
      ] },
    { kind: 'para', text: 'Two honesties the agents table carries quietly. First, the retinoid line: isotretinoin belongs to the vitamin-A class, and the class itself is the honesty — enough vitamin-A-family activity, at the wrong time, carries a malformation receipt; the lesson prices the CLASS behaviour, and the named drug is its prescription-strength member. Second, the quiet-agents line: many everyday exposures ride below any measurable receipt, and the honest register says so — the discipline is to judge each agent by the three principles rather than by rumour. The receipt page prices evidence, and where the evidence has no floor (alcohol), it says exactly that.' },
    { kind: 'terms', items: [
        { term: 'chorionicity', def: 'How many outer houses (chorions) a twin pair shares — the ladder’s first split and the obstetric surveillance switch.' },
        { term: 'amnionicity', def: 'How many inner rooms (amnions) the pair shares — the ladder’s second split, deciding cord-sharing risk.' },
        { term: 'all-or-none law', def: 'The pre-week-3 rule: a heavy insult ends the build or is fully repaired — no partial receipts from the versatile early cells.' },
        { term: 'teratogen', def: 'An agent that produces a developmental receipt when the calendar places it badly — judged by genotype, dose and timing.' },
        { term: 'phocomelia', def: 'The seal-limb receipt — shortened limbs with hands or feet close to the trunk; thalidomide’s classic signature inside days 20 to 36.' },
        { term: 'organogenesis', def: 'The weeks-3-to-8 assembly of organs — the band that makes the critical period critical.' },
      ] },
    { kind: 'derivation', title: 'Why the ladder is ordered by day', statement: 'Show that the split ladder MUST run two-houses → one-house-two-rooms → one-house-one-room, using only the build order from 7.1.', steps: [
        { label: 'The house first', explanation: 'The trophoblast (the outer house) is the FIRST tissue to commit — 7.1’s week of twos put its two layers down before the disc deepened.' },
        { label: 'Then the rooms', explanation: 'The amniotic cavity forms after the house exists — so a split after the house is built shares it, but before the rooms are fixed still splits them.' },
        { label: 'Then the disc', explanation: 'By day 13 the bilaminar disc is one committed plate — a split from here cannot make two whole bodies, so it stops partway: conjoined.' },
        { label: 'The receipt', explanation: 'The ladder is the build order read backwards — later split, more shared. No memorising needed: the calendar and 7.1’s construction sequence derive it.' },
      ], result: 'Split day decides what is already built — $1$ to $3$: nothing; $3$ to $8$: the house; $8$ to $13$: the rooms — the ladder is the build order, reversed.' },
    { kind: 'formula', name: 'The band in days', latex: '\\text{weeks } 3\\text{–}8 = \\text{days } 15\\text{–}56', note: '3 × 7 = 21 (week 3 ends), 8 × 7 = 56 (week 8 ends) — the critical period’s whole calendar, one multiplication each.' },
    { kind: 'formula', name: 'The share law', latex: '0.30 \\times 0.70 = 0.21', note: 'One third of twins monozygotic, times the mono-di rung’s 0.70 share — about 21 in 100 twin pairs share one house with two rooms.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'NEET PG and FMGE/NEXT price the ladder and the band directly: name chorionicity from a scan description, and place a week-numbered exposure inside or outside days 15 to 56. USMLE Step 1 loves the interlock — a week-6 exposure plus a named agent (isotretinoin, valproate) expects the structure receipt named. MCAT asks the all-or-none logic and the three principles (genotype, dose, timing). The thalidomide window — days 20 to 36, inside the band, withdrawn 1961 — is the historical anchor both NEET and Step 1 reuse.' },
    { kind: 'para', text: 'Rehearse the interlock the way the exams ask it — as a chain of three moves. Move one: place the exposure week. Move two: read that week’s build from the chapter’s registers — tube, heart, arches, palate. Move three: name the receipt class the band predicts and the agent’s own window refines. Three moves, one line each. A stem that gives “week 6, isotretinoin” resolves to retinoid-class findings on the week-6 build; a stem that gives “week 2, anything” resolves to all-or-none. The chain is short because the chapter already walked the long way.' },
    { kind: 'para', text: 'And keep one personal habit from this lesson: ask the calendar in ordinary conversation too. “Twins — how wonderful; did they share a house?” sounds like small talk and is actually the ladder’s first move. “How many weeks along?” sounds like routine and is actually the band’s threshold question. The registers you built this chapter are not only for exam day; they are the quiet structure under almost every question a pregnancy clinic hears. That is what it means to have priced embryology for the clinic rather than for the shelf.' },
    { kind: 'para', text: 'One more block of rehearsal before the exercises, the ladder and the band in parallel columns — because the exams will interleave them. Column one, the ladder: day 1 to 3, two houses; day 3 to 8, one house two rooms; day 8 to 13, one house one room; day 13 plus, unfinished. Column two, the band: day 15 to 21, the tube closes; day 22 to 23, the first beats; weeks 4 to 5, the arches; weeks 4 to 7, the septa; weeks 6 to 9, the palate refines. Notice the ladder FINISHES before the band begins — twinning is decided entirely inside the pre-band days, which is why no exposure makes twins and no split needs a band. Two registers, one calendar, zero overlap — a fact the exams love and this chapter finally makes obvious.' },
    { kind: 'quiz', items: [
        { q: 'What share of twins is monozygotic?', options: ['about two thirds', 'about nine tenths', 'about one third', 'about one tenth', 'all twins'], answer: 2, explain: 'The census: roughly two thirds dizygotic (two eggs) and one third monozygotic (one egg split). The two-thirds share belongs to the dizygotic kind.' },
        { q: 'A split at days 3 to 8 produces which house plan?', options: ['dichorionic-monoamniotic', 'monochorionic-monoamniotic', 'conjoined twins', 'monochorionic-diamniotic', 'dichorionic-diamniotic'], answer: 3, explain: 'Days 3 to 8: the outer house is already one (mono-chorion) but the rooms still separate (di-amnion) — the ladder’s most common rung, about 0.70 of monozygotic pairs.' },
        { q: 'The critical period of maximum structural sensitivity spans:', options: ['weeks 1 to 3', 'weeks 9 to 20', 'weeks 13 to 24', 'birth to week 4', 'weeks 3 to 8'], answer: 4, explain: 'The band is weeks 3 to 8 — days 15 to 56 — the organogenesis window. Before it is all-or-none; after it is growth and function, with the CNS’s honest tail.' },
        { q: 'The thalidomide-sensitive window runs:', options: ['days 1 to 10', 'days 20 to 36 post-fertilisation', 'weeks 9 to 16', 'only during labour', 'after day 60'], answer: 1, explain: 'Days 20 to 36 — entirely inside the band (15 to 56), which is why the receipt is structural (limbs). Withdrawn 1961 after about ten thousand affected children worldwide.' },
        { q: 'Before week 3, a heavy exposure most often produces:', options: ['a specific organ malformation', 'phocomelia', 'twins', 'a cleft palate', 'the all-or-none outcome'], answer: 4, explain: 'Pre-band cells are still versatile: the build ends or repairs completely — all-or-none. Organ-specific receipts belong to the band itself (weeks 3 to 8).' },
      ] },
    { kind: 'exercises', sets: [
        { level: 'L1', questions: [
            { q: 'Name the two kinds of twins and the census share of each.', solution: ['Setup: the census has two rows.', 'Now, dizygotic — two eggs — about two thirds.', 'So, monozygotic — one egg split — about one third.', 'Hence, two thirds plus one third: the whole census, two builds.'], answer: 'Dizygotic about two thirds; monozygotic about one third.' },
            { q: 'Convert weeks 3 and 8 into days.', solution: ['Setup: one week is seven days.', 'Now, week 3 ends at 21 days; the band starts at day 15.', 'So, week 8 ends at 56 days (8 times 7).', 'Hence, the band is days 15 to 56.'], answer: 'Week 3 spans days 15-21; week 8 ends at day 56 — the band is days 15 to 56.' },
          ] },
        { level: 'L2', questions: [
            { q: 'Name the four rungs of the split ladder in order, with each house plan.', solution: ['Setup: the ladder is ordered by split-day.', 'Now, days 1 to 3: two houses, two rooms (dichorionic-diamniotic).', 'So, days 3 to 8: one house, two rooms; days 8 to 13: one house, one room.', 'Hence, after day 13 the split cannot finish — conjoined. Four rungs, one calendar.'], answer: 'Days 1-3 DC/DA; days 3-8 MC/DA; days 8-13 MC/MA; after day 13 conjoined.', figures: [{ svg: f74Sol1(), caption: 'The ladder strip, the answer’s own walk.' }] },
            { q: 'Which rung is the most common, and what share of monozygotic pairs does it take?', solution: ['Setup: the middle rungs carry the census.', 'Now, days 3 to 8 is the most common — the mono-di house plan.', 'So, its share is about 0.70 of monozygotic pairs — roughly two thirds.', 'Hence, the answer names rung, plan and share together.'], answer: 'Days 3 to 8 (monochorionic-diamniotic), about 0.70 of monozygotic pairs.', figures: [{ svg: f74Sol2(), caption: 'The band with the agent window seated, the calendar the share rides.' }] },
            { q: 'State the three teratogen principles.', solution: ['Setup: organise every agent question.', 'Now, genotype — who is exposed; dose — how much.', 'So, timing — when in the calendar; the band decides structure versus function.', 'Hence, three principles: genotype, dose, timing.'], answer: 'Genotype, dose, timing.' },
          ] },
        { level: 'L3', questions: [
            { q: 'A scan at 9 weeks shows one chorion and two amnions. Name the rung and the surveillance consequence.', solution: ['Setup: count what the scan shows: one house, two rooms.', 'Now, the house plan matches the days-3-to-8 rung — monochorionic-diamniotic.', 'So, the pair shares one placenta’s plumbing: one twin can out-take the other.', 'Hence, the surveillance follows the shared house — tighter growth monitoring than a two-house pair needs.'], answer: 'Monochorionic-diamniotic (split days 3-8); shared placental plumbing mandates closer growth surveillance.' },
            { q: 'Compute the share of ALL twins that is monochorionic-diamniotic monozygotic.', solution: ['Setup: two registers, two multiplications.', 'Now, monozygotic share of twins: about 0.30.', 'So, the mono-di rung’s share of monozygotic pairs: about 0.70.', 'Hence, 0.30 times 0.70 = 0.21 — about 21 in 100 twin pairs.'], answer: '0.30 × 0.70 = 0.21 — about 21 in 100 twin pairs.', figures: [{ svg: f74Sol3(), caption: 'The share bar, the arithmetic drawn.' }] },
            { q: 'An exposure occurs at week 5. Name the rule that applies and the kind of receipt expected.', solution: ['Setup: place week 5 in days — days 29 to 35.', 'Now, that sits inside the band (days 15 to 56): organogenesis is running.', 'So, the structural rule applies — the receipt is a malformation of whatever that week is building.', 'Hence, week 5’s own register (7.1 and 7.2) names the candidates: the tube is closing, the heart is septating.'], answer: 'The band rule (structural receipt expected); week 5 is tube-closure and heart-septation territory.' },
          ] },
        { level: 'L4', questions: [
            { q: 'Derive the ladder’s order from 7.1’s build sequence — no ladder memorised.', solution: ['Setup: ask what is built first: the trophoblast house, then the rooms, then the disc.', 'Now, a split before the house exists makes two complete builds — two houses.', 'So, a split after the house but before the rooms share the house; after the rooms, share everything; after the disc, the split cannot finish.', 'Hence, the ladder is the build order read backwards — later split, more shared — derived, not memorised.'], answer: 'House built first, rooms second, disc last — so later splits share progressively more: DC/DA → MC/DA → MC/MA → conjoined.' },
            { q: 'Why does the CNS break the “after week 8 is safe for structure” simplification?', solution: ['Setup: the post-band rule says growth and function, not new malformations.', 'Now, the honest exception: the central nervous system keeps building long after week 8.', 'So, an exposure late in pregnancy can still leave functional brain receipts — wiring, learning, behaviour.', 'Hence, the curve falls after the band but never to zero for the brain — the register’s longest tail.'], answer: 'Because the CNS keeps organising beyond week 8, late exposures still write functional brain receipts — the tail never reaches zero.' },
            { q: 'A mother asks about a medicine she took at week 2. Walk the honest answer.', solution: ['Setup: place week 2 — days 8 to 14 — BEFORE the band.', 'Now, the all-or-none law governs: a heavy insult ends the build or repairs completely.', 'So, the honest answer has two halves: the pre-band rule, AND the follow-up plan — because the calendar only prices what is built so far.', 'Hence, reassure with the rule, schedule the surveillance, and never promise the calendar cannot be revisited — honesty is the register’s style.'], answer: 'Week 2 is pre-band: all-or-none — the build ends or repairs; answer honestly, then arrange the standard follow-up.' },
          ] },
        { level: 'L5', questions: [
            { q: 'Two monozygotic pairs: one DC/DA, one MC/MA. Explain why their obstetric risks differ using the house plans.', solution: ['Setup: the same genome, different houses.', 'Now, the DC/DA pair: two houses means two placentas — separate plumbing, no shared supply.', 'So, the MC/MA pair: one house, one room — shared plumbing AND shared space; the growth-steal risk plus cord-entanglement risk ride the shared address.', 'Hence, the genome never changed — the CALENDAR of the split wrote the risk difference. The ladder is a surveillance plan.'], answer: 'DC/DA has separate placentas (independent plumbing); MC/MA shares one placenta and one room — growth-steal plus cord risk. The split-day wrote the difference.' },
            { q: 'Valproate’s neural-tube risk is about 1 to 2 percent. Connect it to 7.1’s folate honesty and to the band.', solution: ['Setup: place the agent: an anti-epileptic, exposure in the band.', 'Now, the tube closes days 25 to 27-28 — inside the band; the folate receipt (7.1) prices prevention up to about 70 percent.', 'So, valproate’s 1-to-2 percent NTD risk is a band receipt at the tube’s own window — the folate honesty is the counter-register.', 'Hence, the clinical join: counsel the risk, price the folate counter-register, and review the medicine’s calendar against the band.'], answer: 'Valproate’s 1-2% NTD risk is a band receipt at the tube-closure window; the folate counter-register (about 70%) is the prevention side of the same receipt.' },
          ] },
        { level: 'L6', questions: [
            { q: 'Design the one-question teratology probe that splits any exam stem, then justify it with the three principles.', solution: ['Setup: every stem hides one decision — where in the calendar.', 'Now, the probe: “HOW MANY weeks post-fertilisation?” — place it inside days 15 to 56 or not.', 'So, inside: expect a structural receipt and name the week’s own build (tube, heart, arches) from the chapter’s registers; outside: all-or-none before, growth-function after — with the CNS tail named.', 'Hence, one question routes every stem, and genotype plus dose then refine the answer the calendar has already framed — the three principles in working order: timing first.'], answer: 'Ask “how many weeks?” first: in-band = structural (name the week’s build); pre-band = all-or-none; post-band = growth-function with the CNS tail. Timing first, then genotype and dose.' },
            { q: 'A history argues thalidomide “proved week 8 is the deadline”. Referee with the registers.', solution: ['Setup: the claim — a single deadline at week 8.', 'Now, thalidomide’s window is days 20 to 36 — INSIDE the band, at the LIMB-building weeks, not the band’s end.', 'So, the drug proved the calendar logic — receipts follow the exposure’s week — not a single deadline; different agents carry different windows inside (and beyond) the band.', 'Hence, the honest ruling: the claim confuses one agent’s window with the band’s end. The register stands: weeks 3 to 8 is the structural band, each organ on its own week, the CNS the longest tail.'], answer: 'Overruled: thalidomide’s days-20-to-36 window is a limb-week receipt inside the band — it proves calendar logic, not a week-8 deadline.' },
          ] },
      ] },
    { kind: 'para', text: 'The chapter’s close. Four lessons, one map: 7.1 rolled a flat plate into the brain’s tube and priced the folate receipt straight — 400 micrograms daily, about seventy percent, seventy-two in the trial. 7.2 welded the heart’s four chambers on a beating pump and flipped the shunts at birth. 7.3 dropped the throat’s bars and pockets and dragged the glands to their receipts. And 7.4 priced the calendar itself — the twin ladder and the fragile band — so every register in the chapter now carries its own exposure rules. The ch.8 hand-off is a straight line: the sectional-and-imaging correlate reads the body THIS chapter built, slice by slice. Build first, then read — the anatomy book’s oldest order, kept.' },
    { kind: 'para', text: 'Before the exercises, one last tally of the chapter’s pinned numbers — the audit the engines re-run and the exams re-ask. From 7.1: forty-six chromosomes, twenty-three pairs; two million at birth, four hundred thousand at puberty, four hundred ovulated; the tube closing at day twenty-five and twenty-seven to twenty-eight; four hundred micrograms, about seventy percent, seventy-two in the trial. From 7.2: day twenty-two, day twenty-two to twenty-three; weeks four, five and seven; one percent; ten to fifteen hours; one hundred sixty-eight to five hundred four. From 7.3: five bars, four pockets, five nerve pairs, one drag. From 7.4: two thirds and one third; four rungs; days fifteen to fifty-six; twenty to thirty-six; 1961 and ten thousand; 0.30 times 0.70. Twenty-two pinned numbers, four lessons, zero invented — the chapter’s own receipt of receipts, and the reason it can be trusted in the exam hall.' },
  ],
}


/* ==================================================================
 * the chapter export — anatomy ch.7, COMPLETE
 * ================================================================== */

export const chapter7: Chapter = {
  number: 7,
  slug: 'embryology-clinical',
  title: 'The Embryology for the Clinic',
  summary:
    'The congenital register (the arc cross-referenced to developmental-biology — the clinic owns the malformation’s consequences): the gametogenesis-and-fertilisation preview; the first three weeks’ arc (the gastrulation-and-neurulation craft with the neural-tube defect’s folate honesty priced straight); the organogenesis highlights (the heart’s septation with the congenital-heart registers — the septal-and-ductal defects priced for the paediatric clinic; the pharyngeal arches-and-pouches with the branchial consequence; the urogenital-and-palatal crafts); the twinning register (the monozygotic’s dizygotic honesty with the chorion-and-amnion consequence); and the teratology register (the critical-period honesty with the classic agents — the thalidomide receipt priced straight).',
  status: 'complete',
  lessons: [lessonAnat701, lessonAnat702, lessonAnat703, lessonAnat704],
}
