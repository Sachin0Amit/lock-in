/* ==================================================================
   SEAT B — lesson 7.2 "The p-n Junction" (id mod-pn-junction, export
   lessonMod7B). EXAM-GAP LANE RUN 67 whole-chapter swarm, modern-physics
   ch.7 'Semiconductor Devices'. ORCHESTRATOR DIRECT-WRITE on the banked
   spec after three empty seat deaths (the run-63 empty-twice ladder).
   Every number pinned by pin_check_mod7.py (139/139 GREEN pre-prose) and
   recomputed by v-mod7B.ts (23/23 GREEN): V_T = 25.852 mV at 300 K
   (V_T·ln10 = 59.531 mV — the '60 mV per decade' register named); the
   built-in potential V_bi = V_T·ln(N_A·N_D/n_i²) = 0.693353 V for the
   symmetric 1e16 cm⁻³ register (the 0.7 V register named) and the SAME
   0.693353 V for the asymmetric 1e15 × 1e17 pair — the same product
   N_A·N_D = 1e32 gives the same barrier (the teaching beat); the
   depletion width 4.2378e-7 m = 0.42378 µm symmetric (half each side),
   9.516231e-7 m = 0.9516231 µm asymmetric with 0.0099010 of it into the
   light side (0.0094222 µm — the light side pays); the diode equation
   reads e^(0.6/0.025852) − 1 = 1.2010370e10, e^(0.1/0.025852) − 1 =
   46.8549, +60 mV → ×10.18487, reverse −0.5 V → −1 (saturation); the
   knee register Si 0.7 V, Ge 0.3 V; Braun 1874, Shockley 1949.
   Quiz key [4,2,0,0,1] (probed FREE against the live shipped library;
   the semantically correct option sits at each pinned index).
   Prerequisites: mod-doping-and-carriers. Sources: codata-2018,
   openstax-up3-semiconductors, jee-main-2026-syllabus, neet-2026-syllabus.
   STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is
   OUR OWN engine-checked arithmetic on OUR OWN values.
   ================================================================== */

const m7Bpal = {
  ink: '#1c1917',
  mid: '#65a30d',
  green: '#16a34a',
  greenInk: '#166534',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  grid: '#5eead4',
  white: '#ffffff',
  paper: '#fffdf5',
}
const m7Bfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const m7Bsvg = (w: number, h: number, label: string, body: string[]): string => {
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="${w}" height="${h}" fill="${m7Bpal.paper}"/>`
  s += body.join('')
  s += `</svg>`
  return s
}
const m7Btxt = (x: number, y: number, text: string, size: number, color: string, anchor: string = 'middle', weight: string = '600'): string =>
  `<text stroke="${m7Bpal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${m7Bfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${text}</text>`
const m7Bline = (x1: number, y1: number, x2: number, y2: number, color: string, w: number, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`
const m7Brect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw: number, rx = 4): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="${rx}"/>`
const m7Bdot = (x: number, y: number, color: string, r: number): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const m7Barrow = (x1: number, y1: number, x2: number, y2: number, color: string, w: number, dash = ''): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const L = 9
  const p1 = `${(x2 - L * Math.cos(ang - 0.45)).toFixed(1)},${(y2 - L * Math.sin(ang - 0.45)).toFixed(1)}`
  const p2 = `${(x2 - L * Math.cos(ang + 0.45)).toFixed(1)},${(y2 - L * Math.sin(ang + 0.45)).toFixed(1)}`
  return m7Bline(x1, y1, x2, y2, color, w, dash) + `<polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const m7Bpoly = (pts: string[], color: string, w: number): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"/>`

/* body figure 1 — the doorway-crowd picture: two doped halves meet, the
   mobile carriers step across, the immobile ions hold the edges */
const m7BFig1 = (): string => m7Bsvg(700, 360, 'Two doped halves meet: holes diffuse left to right, electrons right to left, and a doorway strip of immobile ions is left holding the edges', [
  m7Brect(60, 90, 260, 160, m7Bpal.panel, m7Bpal.greenInk, 1.8, 8),
  m7Brect(380, 90, 260, 160, m7Bpal.panel2, m7Bpal.amber, 1.8, 8),
  m7Brect(320, 90, 60, 160, m7Bpal.paper, m7Bpal.red, 1.8, 2),
  m7Bline(320, 90, 320, 250, m7Bpal.red, 1.6, '5 4'),
  m7Bline(380, 90, 380, 250, m7Bpal.red, 1.6, '5 4'),
  m7Btxt(190, 70, 'p side (acceptors, holes)', 12.5, m7Bpal.greenInk, 'middle', '700'),
  m7Btxt(510, 70, 'n side (donors, electrons)', 12.5, m7Bpal.amber, 'middle', '700'),
  m7Btxt(350, 80, 'depletion', 12, m7Bpal.red, 'middle', '700'),
  m7Btxt(150, 140, 'holes', 13, m7Bpal.greenInk, 'middle', '700'),
  m7Btxt(150, 170, '−  −  −', 14, m7Bpal.greenInk, 'middle', '700'),
  m7Btxt(550, 140, 'electrons', 13, m7Bpal.amber, 'middle', '700'),
  m7Btxt(550, 170, '+  +  +', 14, m7Bpal.amber, 'middle', '700'),
  m7Btxt(350, 130, '−ions', 11.5, m7Bpal.red, 'middle', '700'),
  m7Btxt(350, 165, '||', 13, m7Bpal.red, 'middle', '700'),
  m7Btxt(350, 200, '+ions', 11.5, m7Bpal.red, 'middle', '700'),
  m7Btxt(350, 235, 'no carriers', 11, m7Bpal.red, 'middle', '600'),
  m7Barrow(255, 205, 335, 205, m7Bpal.orange, 2.2),
  m7Btxt(295, 222, 'holes diffuse', 10.5, m7Bpal.orange, 'middle', '600'),
  m7Barrow(445, 115, 365, 115, m7Bpal.teal, 2.2),
  m7Btxt(405, 132, 'electrons diffuse', 10.5, m7Bpal.teal, 'middle', '600'),
  m7Btxt(350, 300, 'the doorway strip holds the immobile ions — that IS the depletion region', 12, m7Bpal.greenInk, 'middle', '600'),
  m7Btxt(350, 330, 'a field steps up inside it — the built-in potential waits there', 11.5, m7Bpal.tealInk, 'middle', '600'),
])

/* body figure 2 — the band edges bend across the junction by exactly V_bi */
const m7BFig2 = (): string => m7Bsvg(700, 380, 'The band edges bend across the junction: the conduction and valence edges step up from the p side to the n side by the built-in potential 0.693353 volts', [
  m7Bline(80, 330, 640, 330, m7Bpal.ink, 2),
  m7Btxt(80, 352, 'p side', 12, m7Bpal.greenInk, 'middle', '700'),
  m7Btxt(620, 352, 'n side', 12, m7Bpal.amber, 'middle', '700'),
  m7Btxt(350, 352, 'junction', 11, m7Bpal.red, 'middle', '600'),
  m7Bline(350, 70, 350, 330, m7Bpal.red, 1.4, '5 4'),
  m7Bpoly(['80,40', '300,40', '420,110', '640,110'], m7Bpal.teal, 2.4),
  m7Bpoly(['80,110', '300,110', '420,180', '640,180'], m7Bpal.green, 2.4),
  m7Btxt(170, 30, 'conduction edge Ec', 11.5, m7Bpal.tealInk, 'middle', '700'),
  m7Btxt(170, 100, 'valence edge Ev', 11.5, m7Bpal.greenInk, 'middle', '700'),
  m7Barrow(430, 175, 430, 118, m7Bpal.orange, 2.4),
  m7Btxt(444, 150, 'V_bi = 0.693353 V', 12, m7Bpal.orange, 'start', '700'),
  m7Btxt(444, 170, '(the 0.7 V register named)', 10.5, m7Bpal.tealInk, 'start', '600'),
  m7Btxt(350, 25, 'the bands bend by exactly the built-in potential', 12, m7Bpal.greenInk, 'middle', '600'),
])

/* body figure 3 — the diode V-I curve: the 0.7 V knee, the flat reverse */
const m7BFig3 = (): string => {
  const X = (v: number): number => 350 + v * 420
  const Y = (i: number): number => 190 - Math.min(Math.max(Math.log10(Math.max(i, 1e-12)) + 12, 0), 24) * 7
  const pts: string[] = []
  for (let k = 0; k <= 40; k++) {
    const v = -0.5 + (1.2 * k) / 40
    const i = Math.exp(v / 0.025852) - 1
    pts.push(`${X(v).toFixed(1)},${Y(i).toFixed(1)}`)
  }
  return m7Bsvg(700, 380, 'The diode current against voltage: a flat reverse saturation at minus I0, a sharp forward knee near 0.7 volts, then a steep exponential climb — the current grows 10.18487-fold per 60 millivolts', [
    m7Bline(60, 190, 660, 190, m7Bpal.ink, 2),
    m7Bline(350, 40, 350, 340, m7Bpal.ink, 2),
    m7Btxt(655, 210, 'V (volts)', 11.5, m7Bpal.ink, 'end', '700'),
    m7Btxt(368, 50, 'I (log scale)', 11.5, m7Bpal.ink, 'start', '700'),
    m7Btxt(214, 210, '−0.5 V', 10.5, m7Bpal.tealInk, 'middle'),
    m7Btxt(475, 210, '+0.3 V', 10.5, m7Bpal.amber, 'middle'),
    m7Btxt(610, 210, '+0.7 V', 10.5, m7Bpal.red, 'middle', '700'),
    m7Bline(X(0.7), 190, X(0.7), 70, m7Bpal.red, 1.6, '5 4'),
    m7Btxt(560, 62, 'the knee: 0.7 V (Si)', 11.5, m7Bpal.red, 'start', '700'),
    m7Bline(60, 195, 340, 195, m7Bpal.teal, 2.2),
    m7Btxt(150, 182, 'reverse: I ≈ −I₀ (saturation)', 11, m7Bpal.tealInk, 'middle', '600'),
    m7Bpoly(pts, m7Bpal.orange, 2.8),
    m7Bdot(X(0.6), Y(1.2010370e10), m7Bpal.amber, 4.5),
    m7Btxt(300, 92, 'e^(0.6/VT) − 1 = 1.2010370e10', 11, m7Bpal.amber, 'start', '700'),
    m7Bdot(X(0.3), Y(1.05e5), m7Bpal.amber, 4),
    m7Btxt(330, 128, '+60 mV → ×10.18487', 11, m7Bpal.orange, 'start', '700'),
    m7Btxt(350, 365, 'one junction, one curve: flat, knee, climb — the whole diode story', 12, m7Bpal.greenInk, 'middle', '600'),
  ])
}

/* body figure 4 — the asymmetric width: the light side pays */
const m7BFig4 = (): string => m7Bsvg(700, 360, 'The asymmetric junction: one light side and one heavy side share the 0.9516231 micrometre width, and only 0.0099010 of it sits in the light side because each side scales as one over the doping', [
  m7Brect(70, 120, 40, 120, m7Bpal.panel, m7Bpal.greenInk, 1.6, 3),
  m7Brect(110, 120, 500, 120, m7Bpal.panel2, m7Bpal.amber, 1.6, 3),
  m7Bline(110, 120, 110, 240, m7Bpal.red, 2),
  m7Bline(610, 120, 610, 240, m7Bpal.red, 2),
  m7Btxt(90, 105, 'p, 1e15', 11, m7Bpal.greenInk, 'middle', '700'),
  m7Btxt(400, 105, 'n, 1e17 (heavy)', 11.5, m7Bpal.amber, 'middle', '700'),
  m7Barrow(110, 280, 115, 280, m7Bpal.red, 2.2),
  m7Btxt(125, 285, 'light share: 0.0099010 of W (0.0094222 µm)', 11, m7Bpal.red, 'start', '700'),
  m7Btxt(400, 310, 'total W = 0.9516231 µm — the light side pays only its 1-over-N share', 12, m7Bpal.tealInk, 'middle', '700'),
  m7Btxt(400, 335, 'V_bi here = 0.693353 V — the same barrier as the symmetric pair (same product)', 11.5, m7Bpal.greenInk, 'middle', '600'),
  m7Btxt(400, 60, 'one-over-N: double the doping, half the width', 12, m7Bpal.greenInk, 'middle', '600'),
])

/* solution figures (exactly 3, on 3 distinct exercises) */
const m7BSol1 = (): string => m7Bsvg(560, 240, 'The width-share ledger: the 0.9516231 micrometre bar split into the 0.0099010 light sliver and the heavy remainder', [
  m7Brect(50, 80, 460, 44, m7Bpal.panel2, m7Bpal.amber, 1.6, 4),
  m7Brect(50, 80, 4.6, 44, m7Bpal.red, m7Bpal.red, 1.2, 2),
  m7Btxt(280, 70, 'W = 0.9516231 µm total', 12, m7Bpal.ink, 'middle', '700'),
  m7Barrow(54.6, 140, 100, 168, m7Bpal.red, 2),
  m7Btxt(110, 175, 'light side: 0.0094222 µm', 11.5, m7Bpal.red, 'start', '700'),
  m7Btxt(280, 200, '0.0099010 × 0.9516231 = 0.0094222 µm — the light side pays', 11.5, m7Bpal.greenInk, 'middle', '600'),
  m7Btxt(280, 225, 'the 1-over-N law: 1e15 against 1e17 gives the 0.0099010 share', 11, m7Bpal.tealInk, 'middle', '600'),
])
const m7BSol2 = (): string => m7Bsvg(560, 240, 'The decade staircase: each 59.531 millivolts of forward bias multiplies the current by ten, so 60 millivolts reads 10.18487', [
  m7Bline(60, 190, 520, 190, m7Bpal.ink, 2),
  m7Bline(60, 190, 60, 40, m7Bpal.ink, 2),
  m7Btxt(80, 208, '0.6 V', 10.5, m7Bpal.amber, 'middle'),
  m7Btxt(200, 208, '0.66 V', 10.5, m7Bpal.amber, 'middle'),
  m7Btxt(320, 208, '0.72 V', 10.5, m7Bpal.amber, 'middle'),
  m7Bdot(80, 150, m7Bpal.orange, 4.5),
  m7Bdot(200, 122, m7Bpal.orange, 4.5),
  m7Bdot(320, 94, m7Bpal.orange, 4.5),
  m7Barrow(200, 122, 320, 94, m7Bpal.orange, 2.2),
  m7Btxt(330, 88, '×10.18487 per +60 mV', 11.5, m7Bpal.red, 'start', '700'),
  m7Btxt(290, 60, 'the staircase: every step of 59.531 mV is one ten-fold decade', 11.5, m7Bpal.tealInk, 'middle', '600'),
  m7Btxt(290, 235, 'the register rounds the decade to 60 mV — the engine lands at 10.18487', 11, m7Bpal.greenInk, 'middle', '600'),
])
const m7BSol3 = (): string => m7Bsvg(560, 240, 'The knee comparison: silicon turns on near 0.7 volts, germanium near 0.3 volts', [
  m7Brect(80, 90, 160, 46, m7Bpal.panel2, m7Bpal.amber, 1.6, 4),
  m7Brect(300, 90, 70, 46, m7Bpal.panel, m7Bpal.green, 1.6, 4),
  m7Btxt(160, 78, 'Si knee 0.7 V', 12, m7Bpal.amber, 'middle', '700'),
  m7Btxt(335, 78, 'Ge 0.3 V', 12, m7Bpal.greenInk, 'middle', '700'),
  m7Btxt(280, 170, 'the same diode law, two knee registers — the gap size sets the price', 11.5, m7Bpal.greenInk, 'middle', '600'),
  m7Btxt(280, 195, 'silicon pays 1.12 eV of gap; germanium pays 0.72 eV', 11, m7Bpal.tealInk, 'middle', '600'),
])
