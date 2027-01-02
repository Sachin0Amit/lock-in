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
  m7Btxt(395, 132, 'electrons diffuse', 10.5, m7Bpal.teal, 'start', '600'),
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
  m7Btxt(140, 58, 'conduction edge Ec', 11.5, m7Bpal.tealInk, 'middle', '700'),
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
    m7Btxt(655, 232, 'V (volts)', 11.5, m7Bpal.ink, 'end', '700'),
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

const lessonMod7B: Lesson = {
  id: 'mod-pn-junction',
  number: '7.2',
  title: 'The p-n Junction',
  concepts: ['p-n junction', 'depletion region', 'built-in potential', 'barrier potential', 'diode equation', 'forward bias', 'reverse saturation', 'knee voltage'],
  objectives: [
    'explain how diffusion and drift build the depletion region all by themselves',
    'compute the built-in potential from the doping register and name the 0.7 V rounding honestly',
    'read the depletion width, including the one-over-N law that puts the width on the light side',
    'price the diode equation exactly: the 46.8549 read at 0.1 V and the 10.18487 decade at +60 mV',
    'locate the knee register (Si 0.7 V, Ge 0.3 V) on the V-I curve and explain what sets it',
  ],
  prerequisites: ['mod-doping-and-carriers'],
  sources: ['codata-2018', 'openstax-up3-semiconductors', 'jee-main-2026-syllabus', 'neet-2026-syllabus'],
  blocks: [
    { kind: 'para', text: 'Last lesson you doped a crystal. You learned the ladders: donors give electrons, acceptors give holes, and the mass-action law keeps the ledger balanced. Now do the boldest thing in all of electronics. Take one crystal that is doped p-type on the left and n-type on the right, and just join them. Do not add a battery. Do not add a wire. Just let the two halves touch.' },
    { kind: 'para', text: 'What happens next happens all by itself. That is the magic of this lesson. The left side is full of holes looking for electrons. The right side is full of electrons looking for holes. At the fresh join, the crowds see each other for the first time. And the crowds mix.' },
    { kind: 'para', text: 'Electrons wander from the n side into the p side. Holes wander from the p side into the n side. Nothing forces them. It is the same randomness that spreads perfume through a room — diffusion, the slow walk of many tiny steps. You met the word in chapter 3, where the gas pressure ledger was born. Here it walks charge instead of air.' },
    { kind: 'heading', text: 'The doorway that empties itself' },
    { kind: 'para', text: 'Follow one electron from the n side as it steps across the fresh join. It lands among the acceptor atoms, meets a hole, and the pair dies together. Both vanish. The electron is gone from the n side. The hole is gone from the p side. One step, two disappearances.' },
    { kind: 'para', text: 'Now look at what stays behind. The n side lost a wandering electron, but the donor atom that donated it is still sitting in the crystal — and it cannot move. It is a fixed ion with a plus charge, locked in the lattice. The p side lost a hole, and its acceptor ion is locked in too, carrying a minus charge. So the join grows a strip where the mobile carriers are gone but the fixed ions remain.' },
    { kind: 'para', text: 'That strip has a name: the depletion region. Depleted means emptied. It is emptied of anything that can carry current — no electrons, no holes, only the stiff rows of immobile ions. In five-year-old words: it is a doorway where all the running children have wandered off, leaving only the footprints stamped into the floor.' },
    { kind: 'callout', tone: 'definition', title: 'What we mean by a depletion region', text: 'A depletion region is said to have formed at a p-n junction when diffusion has carried the mobile carriers away from the join, leaving only the fixed, ionized dopant atoms on each side. The region carries no free charge of its own; it carries the electric field that the exposed ion rows create. In five-year-old words: it is the emptied doorway strip, with all the push waiting inside it.' },
    { kind: 'para', text: 'The strip is thin — a fraction of a micrometre in the registers you will meet below — but it does enormous work. Because it holds charged ions and no carriers, it holds an electric field. And a field across a strip means a voltage across the strip. That voltage is the star of the next section.' },
    { kind: 'para', text: 'Before you meet the battery, honor how strange this all is. Two pieces of the SAME crystal, differing only in a whisper of impurity — one part per thousand of the lattice atoms, sometimes one part per million — and the whisper splits the world in two. One side conducts with holes, the other with electrons. The join holds a hill that no mason built. The hill keeps its height forever, at room temperature, without a single moving part. Every diode, every transistor, every solar cell you will ever hold inherits this quiet self-assembly. It is worth pausing on, because nothing else in physics education is quite so cheap to make and so deep to read.' },
    { kind: 'figure', caption: 'Two doped halves meet: holes diffuse one way, electrons the other, and the doorway strip of immobile ions — the depletion region — is left holding the edges. The field steps up inside it.', svg: m7BFig1() },
    { kind: 'para', text: 'Watch the stripping continue. Every electron that crosses removes one hole and exposes one more donor ion. Every hole that crosses exposes one more acceptor ion. The ion rows widen. And as they widen, the field inside them grows stronger. That field then pushes carriers BACK. Electrons feel a pull toward the n side. Holes feel a pull toward the p side.' },
    { kind: 'para', text: 'So two flows run at once. Diffusion pushes carriers across. Drift — the ride inside the field — pushes them back. At first diffusion wins and the strip grows. But every extra ion row strengthens the push-back. Soon the two flows balance exactly. The strip stops growing. The junction settles into a quiet standoff, with no net current flowing anywhere.' },
    { kind: 'para', text: 'This standoff is not made by any factory. No human chose it. The crystal built it from its own doping ledger. That is why the voltage across the strip carries its name: the built-in potential, sometimes called the barrier potential. Built-in means nobody plugged it in. It came with the atoms.' },
    { kind: 'heading', text: 'The built-in potential, priced' },
    { kind: 'para', text: 'How big is this self-made voltage? The answer is one of the loveliest short formulas in electronics. It only needs the doping on both sides and the intrinsic carrier count you already know from 7.1.' },
    { kind: 'equation', latex: 'V_{bi} = V_T\\,\\ln\\!\\left(\\frac{N_A N_D}{n_i^2}\\right),\\qquad V_T = \\frac{kT}{e} = 25.852\\ \\text{mV}', note: 'V_T is the thermal voltage at the register temperature of 300 K — one tiny number, 25.852 millivolts, that runs the whole lesson.' },
    { kind: 'para', text: 'Read the formula gently. It compares the product of the two dopings against the square of the intrinsic count. The heavier the doping, the taller the barrier. The purer the crystal (smaller n_i), the taller the barrier. Everything sits inside one logarithm, so the answer changes slowly and honestly — no wild swings.' },
    { kind: 'para', text: 'The formula also tells you what the barrier does when the register changes. Raise the doping: the product grows, the logarithm grows, the barrier climbs — but gently, because a logarithm doubles for a factor of ten only every few hundred millivolts. Purify the crystal: n_i falls, the ratio grows, the barrier climbs again. That is why junction designers speak of registers rather than exact numbers: the barrier is a slow, well-behaved function of the recipe, which makes it reliable to build and easy to quote. The 0.7 register survived fifty years of textbooks precisely because it barely moves across the everyday doping range.' },
    { kind: 'para', text: 'And what the barrier does NOT depend on is just as examinable. It does not depend on the area of the junction — a big diode and a small diode of the same recipe carry the same built-in voltage. It does not depend on how the doping is split between the sides — you proved that with the 0.693353 V pair. And it does not depend on any external circuit, because nothing external entered its making. Three "nots" that kill three classic wrong answers in one breath.' },
    { kind: 'derivation', title: 'Where the built-in potential comes from', statement: 'The standoff happens exactly when the drift push balances the diffusion push. The diffusion push knows the carrier counts on the two sides; the drift push knows the field, hence the voltage. Set them equal and the logarithm falls out.', steps: [
      { label: 'Write the balance at the edge', formula: 'eV_{bi} = kT\\,\\ln\\!\\left(\\frac{n_{n}}{n_{p}}\\right)', explanation: 'A carrier riding against the barrier pays an energy eV_bi; the Boltzmann-style ratio of the two side counts sets the price. n_n is the electron count on the n side, n_p on the p side.' },
      { label: 'Feed the mass-action ledger', formula: 'n_{n} \\approx N_D,\\qquad n_{p} = \\frac{n_i^2}{N_A}', explanation: 'From 7.1: the heavy side reads its own doping; the light side reads the minority ledger n_i²/N_A. Every count is now a register number.' },
      { label: 'Assemble the barrier', formula: 'V_{bi} = \\frac{kT}{e}\\,\\ln\\!\\left(\\frac{N_A N_D}{n_i^2}\\right) = V_T\\,\\ln\\!\\left(\\frac{N_A N_D}{n_i^2}\\right)', explanation: 'One substitution. The formula is the whole lesson of the balance, written in one line.' },
      { label: 'Cash the register numbers', formula: 'V_{bi} = 25.852\\,\\text{mV} \\times \\ln\\!\\left(\\frac{10^{16}\\cdot 10^{16}}{(1.5\\cdot10^{10})^2}\\right) = 0.693353\\ \\text{V}', explanation: 'Symmetric 1e16 cm⁻³ doping against the 1.5e10 register: the logarithm is 26.82, and the barrier lands at 0.693353 V — the famous 0.7 V, read at engine precision.' },
    ], result: '$V_{bi} = 0.693353\\ \\text{V}$ — the 0.7 register, named honestly' },
    { kind: 'para', text: 'Notice what the engine just did. The textbook says "the barrier is about 0.7 volts for silicon." The engine says 0.693353 volts for this exact doping register. The textbook rounding is a good one — barely three-thousandths of a percent shy. But now you own the exact number, and you know the arithmetic that built it.' },
    { kind: 'para', text: 'Here is the teaching beat, the one that makes examiners smile. Change the doping to an asymmetric pair — N_A = 1e15 on the left, N_D = 1e17 on the right — and recompute. The product N_A·N_D is STILL 1e32. The logarithm never sees the sides separately, only their product. So the barrier reads 0.693353 V again — the same number to six decimal places.' },
    { kind: 'para', text: 'Same barrier, very different junction, though. The width is about to change dramatically. The barrier tells you how tall the hill is; the width tells you how wide it is. Two different measurements, and the width has its own surprise.' },
    { kind: 'figure', caption: 'The band edges bend across the junction by exactly the built-in potential: 0.693353 V for the symmetric 1e16 register — the 0.7 V register named honestly. The same product N_A·N_D gives the same bend for the asymmetric pair.', svg: m7BFig2() },
    { kind: 'heading', text: 'How wide is the emptied strip?' },
    { kind: 'para', text: 'The width answers to a charge book. The strip is two slabs of fixed charge facing each other. The p-side slab holds minus charge with density e·N_A per unit volume; the n-side slab holds plus charge with density e·N_D. The field must open and close across both slabs, and a field ledger has a hard rule: the total plus must pay the total minus.' },
    { kind: 'para', text: 'That rule has a sharp consequence. The side with LIGHT doping has fewer ions per centimetre, so it needs MORE centimetres to pay its share of the charge. The width per side scales as one over the doping. Double the doping, halve the width of that side. The heavy side is lazy; the light side pays.' },
    { kind: 'list', marker: 'roman', items: [
      'the charge rule: the exposed acceptor charge on one side must equal the exposed donor charge on the other — the strip cannot have loose ends',
      'the one-over-N law: each side\'s share of the width scales as 1/N — light doping means a wide share, heavy doping means a thin one',
      'the voltage rule: the field integrated across both slabs must total exactly V_bi — the hill the carriers must climb or coast down',
      'the square-root law: with all three rules tied together, the width grows as the square root of the barrier voltage, and of any reverse bias you add on top',
    ] },
    { kind: 'para', text: 'Run the numbers. For the symmetric register — 1e16 on both sides — the total width lands at 4.2378e-7 metres, which is 0.42378 micrometres, and the two sides share it exactly in half: 0.21189 micrometres each. The strip is thinner than a wave of visible light. Yet it rules everything.' },
    { kind: 'para', text: 'Now the asymmetric register — 1e15 against 1e17. The width grows to 9.516231e-7 metres, or 0.9516231 micrometres: a longer strip, because the light side must wander farther to collect its charge. And how does the share split? The light side holds 0.0099010 of the total — a sliver of 0.0094222 micrometres. The heavy side holds essentially the whole strip: it is 100 times more doped, so it needs 100 times less room.' },
    { kind: 'figure', caption: 'The asymmetric junction: 0.9516231 µm of width, only 0.0099010 of it into the light side — the one-over-N law at work. The barrier stays 0.693353 V because the product N_A·N_D did not change.', svg: m7BFig4() },
    { kind: 'para', text: 'Engineers exploit that law on purpose. A junction doped asymmetrically puts its wide, empty, tunable strip exactly where the designer wants it — often under a light plate or beside a thin metal film. Widen the strip with reverse bias and the junction stores charge like a tiny parallel-plate capacitor whose plate gap you control with voltage. That is the varactor, a knob the next chapter of your electronics life will turn; here, you already own the law it runs on — the width answers to the square root of the barrier plus whatever bias you stack on top.' },
    { kind: 'para', text: 'The light-side rule also explains a practical habit. If a diode must survive a large reverse voltage, its wide strip wants to sit in lightly doped crystal — so power diodes are built with exactly such a layer, named the drift region, holding most of the strip. The one-over-N law is not classroom trivia; it is the blueprint reason power diodes look the way they do. Same lesson, different scale: a mains rectifier and your laboratory diode obey the identical charge book.' },
    { kind: 'callout', tone: 'insight', title: 'The barrier and the width are different knobs', text: 'The barrier depends only on the PRODUCT of the dopings. The width depends on how the doping is SPLIT. You can keep the hill identical while making the strip twenty times longer — the asymmetric register just proved it. Exam questions love this distinction: "does heavier doping raise the barrier, the width, or both?" Now you can answer with the two laws, not a guess.' },
    { kind: 'heading', text: 'The diode equation: the junction under orders' },
    { kind: 'para', text: 'So far the junction is alone in the dark, self-built, quiet. Now connect it to a battery and watch it obey. The law it obeys is the diode equation, and it is the steepest little law in this whole book.' },
    { kind: 'equation', latex: 'I = I_0\\left(e^{V/V_T} - 1\\right),\\qquad V_T = 25.852\\ \\text{mV}', note: 'V is the voltage applied across the junction (positive = forward); I₀ is the tiny reverse saturation current; V_T is the same thermal voltage from the barrier formula.' },
    { kind: 'para', text: 'Take the equation for a walk. At V = 0 the exponent is 1 and the bracket reads zero — the quiet standoff, exactly as the junction built it. At V = +0.1 V the bracket reads e^(0.1/0.025852) − 1 = 46.8549. The current is nearly forty-seven times I₀ — from ONE tenth of a volt. The junction has woken up.' },
    { kind: 'example', title: 'The 0.6-volt read, worked step by step', steps: [
      'Sol. Set the register: V_T = 25.852 mV at 300 K, so the argument of the exponential is 0.6/0.025852 = 23.208.',
      'Now, evaluate the bracket: e^(23.208) − 1. The exponential towers — the engine prices it at 1.2010370e10.',
      'Check, the smaller step first: at V = 0.1 V the bracket reads 46.8549 — from a tenth of a volt. The law is steep long before 0.6.',
      'So, the forward current at 0.6 V is about twelve billion times the reverse saturation current I₀. With I₀ near a nanoampere, the forward read is tens of amperes — the junction is wide open.',
      'Hence the knee: the current does not tiptoe. It explodes across the last two tenths of a volt, which is why every diode register quotes a turn-on voltage instead of a gentle slope.',
    ], answer: 'I/I₀ = e^(0.6/0.025852) − 1 = 1.2010370e10 — from 0.1 V to 0.6 V the junction went from forty-seven times I₀ to twelve billion times I₀.' },
    { kind: 'para', text: 'The steepness has a famous thumb-rule. Add 60 millivolts of forward bias and the current grows by a factor of e^(0.06/0.025852) = 10.18487 — almost exactly ten. Every +60 mV is one ten-fold step. The register rounds this to "60 millivolts per decade"; the true decade is V_T·ln10 = 59.531 mV, and the engine lands at 10.18487 for the rounded 60. Close enough to rule every diode curve you will ever sketch.' },
    { kind: 'para', text: 'Reverse the battery and the law folds politely. At V = −0.5 V the bracket reads e^(−0.5/0.025852) − 1 = −1.000000... to every decimal the engine can carry. The current is I₀·(−1): a tiny, constant trickle flowing backward. That trickle is the reverse saturation current — the few thermally born carriers that the field happens to sweep across. It does not care how much reverse bias you apply; the field already catches everything available.' },
    { kind: 'para', text: 'The doorway picture deserves one last polish before you carry it forward. When a diode conducts forward, the battery lowers the hill — the carriers still climb, but from a lower ledge, and the exponential rewards every millivolt of the lowering. When a diode blocks in reverse, the battery raises the hill and stretches the emptied strip wider — the doorway grows longer AND harder to cross, which is why reverse-biased junctions make such clean insulators. Forward and reverse are not two different devices; they are one device, asked to lower or lift the very hill it built for itself at birth. Hold that sentence and the whole of electronics chapter one holds with it.' },
    { kind: 'figure', caption: 'The diode V-I curve: flat reverse saturation at −I₀, a sharp knee near +0.7 V, then the exponential climb — 46.8549 at 0.1 V, ten-fold per 60 mV, 1.2010370e10 at 0.6 V.', svg: m7BFig3() },
    { kind: 'heading', text: 'The knee register: silicon and germanium' },
    { kind: 'para', text: 'Where does the knee sit — the voltage where the curve turns upward for good? The band gap sets it. Silicon pays 1.12 eV of gap (7.1\'s register), germanium only 0.72 eV. The lighter the toll, the earlier the flood. The registers every exam quotes: silicon turns on near 0.7 V, germanium near 0.3 V.' },
    { kind: 'para', text: 'The two numbers earn their places honestly. A germanium junction, charged 0.3 V, already sees carriers climbing easily. A silicon junction at 0.3 V is still nearly shut — its bracket reads e^(0.3/0.025852) − 1 ≈ 1e5 times I₀, which sounds enormous until you see that silicon\'s I₀ itself is thousands of times smaller than germanium\'s, because the taller gap starves the thermal birth of carriers. The knee is where the curve VISIBLY lifts, and that is a register, not a law: the law is the exponential; the register is where your eye meets it.' },
    { kind: 'table', head: ['register', 'silicon', 'germanium', 'who sets it'], rows: [
      ['band gap (300 K)', '1.12 eV', '0.72 eV', 'the crystal itself'],
      ['forward knee', '0.7 V', '0.3 V', 'the gap through I₀'],
      ['built-in potential (1e16 register)', '0.693353 V', 'near 0.3 V', 'the doping product and n_i'],
      ['reverse saturation I₀', 'tiny (nanoampere class)', 'thousands× larger', 'the gap, exponentially'],
    ] },
    { kind: 'callout', tone: 'warn', title: 'Caution: the knee is a register, not a cliff', text: 'The diode equation never switches anything off. At V = 0.3 V a silicon junction is already conducting a hundred-thousand times I₀ — just too small to notice against the ampere-scale currents of real circuits. When an exam says "the diode conducts above 0.7 V", it is naming the register where the curve becomes USEFUL, not claiming a magic switch. Keep the exponential and the register in separate pockets.' },
    { kind: 'heading', text: 'The junction that powered a century' },
    { kind: 'para', text: 'Stand back and look at what a single joined pair of doped crystals can do. Self-built barrier. One-way conduction. A knee you can price. That is the whole seed of the semiconductor age. Karl Ferdinand Braun stumbled on the asymmetric conduction of a metal touch on a crystal in 1874 — the first p-n behavior ever recorded, though nobody knew what a junction was yet. The transistor itself arrived in 1947 at Bell Labs, and William Shockley put the full junction theory on paper in 1949 — the theory you just priced yourself.' },
    { kind: 'para', text: 'Every diode in every charger, every solar cell on every roof, every LED in every screen — all of them are this lesson, multiplied. The next lesson will wire diodes into rectifiers and meet the transistor properly. But everything there runs on what you just built: the emptied doorway, the self-made hill, the steepest little exponential in the book.' },
    { kind: 'para', text: 'Now walk the exam paper the way an examiner writes it. Question one offers four wrong descriptions of the depletion region — you strike them with the carrier-vs-ions distinction. Question two quotes the 0.7 register and asks for the exact barrier at a given doping — you run the logarithm and answer 0.693353 V for the 1e16 register. Question three doubles the doping on one side only and asks what moves — you split the two knobs: the barrier (product-knob) barely moves, the width (split-knob) halves on that side. Question four adds reverse bias and asks about the reverse current — you answer with saturation: nothing changes, −I₀ stands. Four questions, four pockets, zero guesses.' },
    { kind: 'para', text: 'One more pocket completes the set: temperature. The thermal voltage V_T carries the kelvin inside it — warmer crystal, larger V_T, taller log multiplier. But the intrinsic count n_i climbs even faster with temperature, dragging the ratio and hence the barrier DOWN. The two effects race, and the carrier explosion wins: real silicon barriers slip lower as the crystal warms. You do not need the exact slope for this survey — you need the habit of asking which register moves when the temperature moves. The engine stays at 300 K; the examiner stays honest about the drift.' },
    { kind: 'para', text: 'One more habit to keep. Whenever you meet a diode number, ask which pocket it came from. 0.693353 V? The barrier formula, from the doping product. 0.7 V? The knee register, from the gap and I₀. 46.8549? The diode equation at 0.1 V. 10.18487? The decade step at +60 mV. Four pockets, one junction. The exam asks them all — and now every pocket has its price, computed by your own engine.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: what this lesson feeds', text: 'The JEE Main and NEET registers carry the semiconductor unit with exactly this shape: the formation and the potential of the depletion region, the forward and reverse bias behavior, the V-I characteristics, the diode as a rectifier (next lesson). Board exams add the band-bending diagram — you drew it in this lesson\'s second figure. The numbers to carry: V_T = 25.852 mV, the 0.693353 V engine barrier behind the 0.7 V register, the 46.8549 read at 0.1 V, the 10.18487 decade, and the one-over-N width law with its 0.0099010 light-side share.' },
    { kind: 'callout', tone: 'historical', title: 'Historical note: Braun\'s first read', text: 'In 1874 Karl Ferdinand Braun noticed that a metal point touching a galena crystal conducted electricity better one way than the other — the first recorded asymmetric conduction, fifty years before anyone could say "p-n junction." That cat\'s-whisker crystal became the first radio detector. Shockley\'s 1949 junction theory turned the mystery into the arithmetic you priced in this lesson; the junction diode and the transistor both grew from that one page.' },
    { kind: 'terms', items: [
      { term: 'depletion region', def: 'the strip around a p-n join emptied of mobile carriers by diffusion; it holds the immobile ionized dopant atoms and the electric field they make' },
      { term: 'built-in potential', def: 'the voltage V_bi that the junction builds for itself across the depletion strip — nobody plugs it in; the engine reads 0.693353 V for the symmetric 1e16 register (the 0.7 V register named)' },
      { term: 'drift', def: 'the carrier ride driven by a field; inside the depletion strip it pushes electrons back to the n side and holes back to the p side, balancing the diffusion exactly' },
      { term: 'forward bias', def: 'the battery hookup that lowers the barrier (plus to p); the diode equation then runs the current up steeply — about ten-fold per 60 mV' },
      { term: 'reverse saturation current', def: 'the tiny constant backward trickle I₀ at any reverse bias — the field already catches every thermally born carrier; more bias catches nothing more' },
      { term: 'knee voltage', def: 'the register where the V-I curve visibly lifts — 0.7 V for silicon, 0.3 V for germanium; a naming convention for where the exponential becomes useful, never a magic switch' },
      { term: 'thermal voltage V_T', def: 'kT/e at the register temperature — 25.852 mV at 300 K; the one small number that prices both the barrier and the diode equation' },
    ] },
    { kind: 'formula', name: 'The built-in potential', latex: 'V_{bi} = V_T\\,\\ln\\!\\left(\\frac{N_A N_D}{n_i^2}\\right)', note: 'V_T = 25.852 mV at 300 K. The barrier knows only the PRODUCT N_A·N_D: the symmetric 1e16 pair and the asymmetric 1e15 × 1e17 pair both read 0.693353 V.' },
    { kind: 'formula', name: 'The diode equation', latex: 'I = I_0\\left(e^{V/V_T} - 1\\right)', note: 'The steep law of the junction. At V = 0.1 V the bracket reads 46.8549; at 0.6 V it reads 1.2010370e10; at reverse bias it folds to −I₀ — the saturation read.' },
    { kind: 'formula', name: 'The decade step', latex: '\\frac{I(V+60\\,\\text{mV})}{I(V)} = e^{60/59.531} \\approx 10', note: 'The engine reads 10.18487 for exactly +60 mV (the true decade is V_T·ln10 = 59.531 mV). "60 mV per decade" is the register every exam quotes.' },
    { kind: 'formula', name: 'The one-over-N width law', latex: 'W_{\\text{light side}} \\propto \\frac{1}{N_{\\text{light}}}', note: 'The charge rule splits the width by 1/N per side: the 1e15 × 1e17 register holds 0.0099010 of its 0.9516231 µm in the light side (0.0094222 µm); the symmetric pair splits 0.42378 µm exactly in half.' },
    { kind: 'example', title: 'The asymmetric width, worked end to end', steps: [
      'Sol. State the register: N_A = 1e15 cm⁻³ on the p side, N_D = 1e17 cm⁻³ on the n side — the same product 1e32 as the symmetric pair, so V_bi = 0.693353 V again.',
      'Take the charge rule: the two exposed slabs must hold equal charge, so N_A·x_p = N_D·x_n for the two width shares.',
      'Now, feed the numbers: x_p·(1e15) = x_n·(1e17) gives x_n = 0.01·x_p — the heavy side needs a hundred times less room.',
      'Cash the total: the full width lands at 9.516231e-7 m = 0.9516231 µm, of which the light side holds the fraction 0.0099010.',
      'Check, in micrometres: the light share is 0.0099010 × 0.9516231 = 0.0094222 µm — about nine nanometres of doorway, held by the side that could least afford it.',
      'Hence the one-over-N law is not a slogan; it is the charge book, priced — and it is why real junctions are doped asymmetrically on purpose: the wide empty strip lands where the designer wants it.',
    ], answer: 'W = 0.9516231 µm total; the light side holds 0.0099010 of it = 0.0094222 µm — the light side pays, by the charge rule.' },
    { kind: 'quiz', items: [
      { q: 'The depletion region is built of — what exactly?',
        options: [
          'free electrons crowding at the p-side edge',
          'free holes crowding at the n-side edge',
          'a thick oxide layer grown on top of the join',
          'nothing at all — the junction is empty of matter',
          'immobile ionized dopant ions — the mobile carriers have diffused away',
        ],
        answer: 4,
        explain: 'Diffusion carries the MOBILE carriers across and they annihilate in pairs; the fixed donor and acceptor atoms cannot move, so their ionized rows stay behind and hold the field. Options 0 and 1 name carriers that have left; option 2 invents an oxide; option 4 is the ledger — emptied of carriers, filled with fixed ions.' },
      { q: 'For symmetric 1e16 per cm³ doping against the 1.5e10 register, the engine puts the built-in potential at:',
        options: [
          '0.3 V — the germanium knee borrowed as a barrier',
          '1.12 eV — the silicon band gap misread as a voltage',
          '0.693353 V — the 0.7 register read at engine precision',
          '25.852 V — the thermal voltage times a thousand',
          '4.2378 V — the depletion width in microns misread as volts',
        ],
        answer: 2,
        explain: 'V_bi = V_T·ln(N_A·N_D/n_i²) = 25.852 mV × 26.82 = 0.693353 V for this register — the textbook 0.7 V rounding named honestly. Option 0 is the germanium knee, not a barrier; option 1 is an energy, not a potential; option 3 inflates V_T; option 5 confuses the width register with the voltage.' },
      { q: 'The asymmetric junction (1e15 against 1e17) holds 0.0099010 of its width in the light side. Why so small a share?',
        options: [
          "because each side's width scales as 1/N — the heavy side hardly needs any room",
          'because the heavy side has more electrons pushing the edge outward',
          'because the built-in potential is smaller on the heavily doped side',
          "because the light side's ions are immobile and occupy no space",
          'because the two widths are always exactly equal by symmetry',
        ],
        answer: 0,
        explain: 'The charge rule demands equal exposed charge on both sides: N_A·x_p = N_D·x_n, so each share scales as one over its doping. The 1e17 side needs a hundred times less width — hence the 0.0099010 sliver on the 1e15 side. Option 4 is the symmetric-case habit applied where it does not hold.' },
      { q: 'Raise the forward bias by exactly +60 mV. By how much does the diode current grow?',
        options: [
          'about ten-fold — the engine reads 10.18487 (the true decade is V_T·ln10 = 59.531 mV)',
          'about double — the exponential is gentle at room temperature',
          'about a hundred-fold — each 30 mV is one decade',
          'not at all — 60 mV is far too small to change the current',
          'it falls ten-fold — extra bias squeezes the carriers back',
        ],
        answer: 0,
        explain: 'The diode equation gives e^(0.06/0.025852) = 10.18487 — one ten-fold step per +60 mV, which is why the register says "60 mV per decade." The true decade is 59.531 mV. Option 2 halves the decade; option 0 and option 3 mistake the steepest small-signal law in the book for a flat one.' },
      { q: 'At a reverse bias of −0.5 V, what does the diode equation read?',
        options: [
          'a large forward current — the field helps carriers across',
          'I ≈ −I₀ — the saturation read: e^(−0.5/VT) − 1 = −1',
          'exactly zero — the valve is welded shut at any reverse bias',
          'I₀ multiplied by 500 — reverse bias is the stronger direction',
          'whatever the load resistor chooses — the diode no longer matters',
        ],
        answer: 1,
        explain: 'The exponent collapses to ~0: e^(−0.5/0.025852) − 1 = −1 to every decimal the engine carries, so the current is the constant backward trickle −I₀. The field already catches every thermally born carrier, so more reverse bias gathers nothing more — that is the word "saturation." Option 2 drops I₀ entirely; option 0 reads the equation backwards.' },
    ] },
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'In one breath: what has LEFT the depletion region, and what stayed behind?',
          solution: [
            'Sol. Name the movers first: the mobile carriers — electrons of the n side and holes of the p side — diffused across the fresh join and annihilated in electron-hole pairs.',
            'Now, name the stayers: the donor and acceptor atoms are locked in the crystal lattice, so their ionized charges remain exactly where they sat.',
            'Hence the strip is emptied of anything that can carry current and filled with the fixed ion rows that hold the built-in field.',
          ],
          answer: 'The mobile carriers left; the immobile ionized dopant atoms stayed — that pair of facts IS the depletion region.' },
        { q: 'The built-in potential is called "built-in." Who supplies it, and who does not?',
          solution: [
            'Sol. Follow the formation: diffusion strips carriers, the exposed ion rows build a field, the field grows until drift balances diffusion.',
            'Now, check the ledger: no battery, no wire, no human choice enters anywhere in that chain.',
            'Hence the crystal itself prices the barrier — from its own doping product and its own n_i — which is what "built-in" means.',
          ],
          answer: 'The junction builds it from its own doping; nobody supplies it from outside.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Price the barrier: symmetric 1e16 cm⁻³ doping, the 1.5e10 register, 300 K.',
          solution: [
            'Sol. Assemble the formula: V_bi = V_T·ln(N_A·N_D/n_i²) with V_T = 25.852 mV.',
            'Now, feed the register: the product is 1e32 and n_i² = 2.25e20, so the logarithm reads ln(4.444e11) = 26.82.',
            'Cash it: 0.025852 × 26.82 = 0.693353 V.',
            'Hence the textbook "about 0.7 V" is this exact number rounded — three thousandths of a percent shy.',
          ],
          answer: 'V_bi = 0.693353 V — the 0.7 register read at engine precision.' },
        { q: 'The asymmetric pair 1e15 × 1e17 cm⁻³: what is V_bi, and why is it the SAME number as the symmetric pair?',
          solution: [
            'Sol. Compute the product first: 1e15 × 1e17 = 1e32 — identical to the symmetric product 1e16 × 1e16.',
            'Now, read the formula: the logarithm inside V_bi sees only that product, never the sides separately.',
            'Cash it: the same logarithm 26.82 gives 0.693353 V again.',
            'Hence the barrier is a product-knob, not a split-knob — the split belongs to the width ledger.',
          ],
          answer: 'V_bi = 0.693353 V — unchanged, because N_A·N_D = 1e32 is unchanged.' },
        { q: 'Read the diode equation at V = +0.1 V: what is I/I₀?',
          solution: [
            'Sol. Form the exponent: 0.1/0.025852 = 3.868 at the register temperature.',
            'Now, evaluate the bracket: e^(3.868) − 1 = 47.86 − 1 = 46.8549.',
            'Hence one tenth of a volt has already multiplied the current nearly fifty-fold — the law is steep long before the knee.',
          ],
          answer: 'I/I₀ = 46.8549 at +0.1 V.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The asymmetric junction holds 0.9516231 µm of total width. How wide is the light side\'s own share?',
          solution: [
            'Sol. Recall the split: the 1e15 × 1e17 register gives the light side the fraction 0.0099010 of the total width.',
            'Now, multiply: 0.0099010 × 0.9516231 µm = 0.0094222 µm.',
            'Hence the heavy side holds essentially the whole strip — the light side pays a nine-nanometre sliver.',
          ],
          answer: '0.0094222 µm — the 0.0099010 share of the 0.9516231 µm total.',
          figures: [{ caption: 'The width-share ledger drawn to scale: the red sliver is the light side\'s 0.0094222 µm of the 0.9516231 µm strip.', svg: m7BSol1() }] },
        { q: 'The symmetric 1e16 junction: total width 0.42378 µm. What does each side hold?',
          solution: [
            'Sol. Read the charge rule with equal dopings: N_A·x_p = N_D·x_n with N_A = N_D forces x_p = x_n.',
            'Now, split the total: 0.42378 µm ÷ 2 = 0.21189 µm.',
            'Hence the symmetric register shares the strip exactly in half — the special case the asymmetric ledger broke.',
          ],
          answer: 'Each side holds 0.21189 µm — an exact half.' },
        { q: 'exam-style: Quote the knee register for silicon and germanium, and name what sets each.',
          solution: [
            'Sol. Name the register: silicon lifts visibly near 0.7 V; germanium near 0.3 V.',
            'Now, trace the cause: the band gap — 1.12 eV for silicon, 0.72 eV for germanium — sets the thermal birth rate of carriers, hence I₀, hence where the exponential becomes visible.',
            'Hence the lighter gap pays the earlier flood: germanium\'s knee sits lower because its carriers are cheaper to wake.',
          ],
          answer: 'Si ≈ 0.7 V, Ge ≈ 0.3 V — set by the band gap through I₀, not by a magic switch.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Price the open junction: what is I/I₀ at V = +0.6 V?',
          solution: [
            'Sol. Form the exponent: 0.6/0.025852 = 23.208.',
            'Now, evaluate: e^(23.208) − 1 = 1.2010370e10 — the engine\'s exact read.',
            'Hence from 0.1 V (46.8549) to 0.6 V, the current grew a billion-fold and more — the knee is where this explosion becomes visible.',
          ],
          answer: 'I/I₀ = 1.2010370e10 — about twelve billion times the saturation current.',
          figures: [{ caption: 'The decade staircase: each 59.531 mV step is one ten-fold decade; 60 mV lands at 10.18487.', svg: m7BSol2() }] },
        { q: 'What is the true decade voltage V_T·ln10 at 300 K, and how does the "60 mV" register relate to it?',
          solution: [
            'Sol. Compute the true decade: 25.852 mV × ln10 = 25.852 × 2.302585 = 59.531 mV.',
            'Now, read the register: the exam thumb-rule rounds the decade to 60 mV for speed.',
            'Check, at the rounded value: e^(60/59.531) — the engine prices the +60 mV step at 10.18487, close enough to ten to rule every sketch.',
            'Hence carry both: 59.531 mV when the engine asks, 60 mV when the register asks.',
          ],
          answer: 'V_T·ln10 = 59.531 mV; the 60 mV register is its rounding, worth a 10.18487-fold step.' },
        { q: 'exam-style: At +0.1 V a silicon junction reads I/I₀ = 46.8549. Why does no lamp light at this bias?',
          solution: [
            'Sol. Recall what I₀ is: a reverse saturation trickle in the nanoampere class for silicon, because the 1.12 eV gap starves the thermal birth of carriers.',
            'Now, multiply: 46.8549 × a nanoampere is still under a microampere — far below anything a lamp notices.',
            'Hence the honest picture: the exponential is steep, but the register "the knee at 0.7 V" names where the curve lifts against AMENITY-scale currents, not where the law first stirs.',
          ],
          answer: 'Because I₀ itself is tiny — 46.8549 × I₀ is still sub-microampere; the knee register marks usefulness, not the law\'s first stir.' },
      ] },
      { level: 'L5', questions: [
        { q: 'exam-style: Two junctions — one symmetric 1e16 × 1e16, one asymmetric 1e15 × 1e17 — carry the same barrier. State the law that explains it and the number both read.',
          solution: [
            'Sol. State the law: the barrier depends only on the product N_A·N_D through V_bi = V_T·ln(N_A·N_D/n_i²).',
            'Now, check the products: 1e16 × 1e16 = 1e32 and 1e15 × 1e17 = 1e32 — identical.',
            'Hence both junctions read V_bi = 0.693353 V; the difference lives entirely in the width ledger, where the light side pays the 0.0099010 share.',
          ],
          answer: 'The product law: both read 0.693353 V — the barrier is a product-knob; the split-knob is the width.',
          figures: [{ caption: 'The knee comparison: silicon 0.7 V, germanium 0.3 V — the gap sets the price of the flood.', svg: m7BSol3() }] },
        { q: 'exam-style: A diode sits at −0.5 V reverse bias. A lab note claims "doubling the reverse bias to −1.0 V doubles the reverse current." Price the truth.',
          solution: [
            'Sol. Run the equation at −0.5 V: e^(−0.5/0.025852) − 1 = −1 to every decimal the engine carries.',
            'Now, run it again at −1.0 V: e^(−1.0/0.025852) − 1 = −1 still — the exponent has collapsed, the bracket cannot fall below −1.',
            'Hence the claim is false: the reverse current is I₀·(−1) at ANY reverse bias — the field already catches every carrier born; that is the word "saturation."',
          ],
          answer: 'False — the reverse read is −I₀ at both −0.5 V and −1.0 V; reverse current saturates by construction.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Derive V_bi = V_T·ln(N_A·N_D/n_i²) from the diffusion-drift balance, naming every register that enters.',
          solution: [
            'Sol. Set the balance: at the junction edge, the drift push (riding the field e·V_bi) must exactly cancel the diffusion push (the random walk down the carrier-count gradient).',
            'Now, write the balance as a Boltzmann-style price: e·V_bi = kT·ln(n_n/n_p) — the barrier energy equals the thermal energy times the log of the count ratio.',
            'Feed the mass-action registers from 7.1: n_n ≈ N_D on the heavy side and n_p = n_i²/N_A on the light side.',
            'Assemble: V_bi = (kT/e)·ln(N_A·N_D/n_i²) = V_T·ln(N_A·N_D/n_i²).',
            'Hence every symbol is a register: V_T = 25.852 mV at 300 K, the dopings from the crystal\'s recipe, n_i from 7.1\'s census — the formula has no free constants left.',
          ],
          answer: 'V_bi = V_T·ln(N_A·N_D/n_i²) — the drift-diffusion standoff priced in three register numbers.' },
        { q: 'Argue from the charge book why the depletion width grows as the square root of the total barrier-plus-bias voltage, and name what that does to the one-over-N split.',
          solution: [
            'Sol. Write the two laws the strip must obey: the charge rule (equal exposed charge per side: N·x = const each side) and the voltage rule (the field integrated across both slabs totals V_bi + V_R for an added reverse bias V_R).',
            'Now, watch the voltage rule stretch the strip: more volts demand more field-length, and since the slab charges scale linearly with width while the field integrates quadratically, the width answers as the square root — W ∝ √(V_bi + V_R).',
            'Feed the engine register: the symmetric 1e16 pair at V_bi = 0.693353 V reads W = 0.42378 µm; every added reverse volt stretches it by the root.',
            'Check, the split: the charge rule is untouched by the bias — it knows only the dopings — so the one-over-N share survives every bias unchanged.',
            'Hence reverse bias makes the emptied doorway wider (a bigger barrier to climb, a lower capacitance to charge) while leaving the light side\'s share exactly where the charge book put it.',
          ],
          answer: 'W ∝ √(V_bi + V_R) from the two slab laws; the 1/N split is bias-independent — reverse bias widens the strip, never re-slits it.' },
      ] },
    ] },
  ],
}
export { lessonMod7B }
