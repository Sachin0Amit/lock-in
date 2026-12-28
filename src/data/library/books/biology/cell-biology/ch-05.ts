import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Cell Biology — chapter 5 "The Energy Organelles"
 * (whole-chapter 4-of-4: EXAM-GAP LANE RUN 57, 2026-12-29 — the ALL-SUBJECTS
 * rotation slot 2's biology visit, the consecutive-fires law held (RUN 56
 * authored mathematics); the STATE-time collision checks were NEGATIVE — no
 * dedicated biology sibling exists and every sibling pointer read clean.
 * Seat A staged by the swarm agent on spec-cell501.md; seats B/C/D
 * ORCHESTRATOR-WRITTEN on the banked specs after the wave and the first solo
 * relaunch died EMPTY twice — the run-42 standing empty-death ladder, the
 * run-56 precedent. Helpers cell5A..cell5D with disjoint prefixes.)
 *
 * THE PIN REGISTER: docs/research/cell-ch05-wip/pin_check_cell5.py
 * (109/109 GREEN, run BEFORE any prose and re-verified post-staging).
 * Pinned census this chapter: the respiration ledger (glycolysis 2 net ATP
 * + 2 NADH cytosol; link 2 NADH; TCA 6 NADH + 2 FADH2 + 2 GTP; totals
 * 10 NADH + 2 FADH2; P/O 2.5/1.5 -> 28 oxidative + 4 substrate = 32, the
 * GP-shuttle 30 register, the old 34+4 = 38 register and its 36 variant);
 * the pmf register (59.2 mV per pH unit at 25 C = 2.303RT/F; 150 + 59 =
 * 209.2 ~= the ~200 mV register); the size registers (mito 0.5-1.0 um
 * diameter x 1-4 um, liver 1000-2000; chloroplast 4-6 um, mesophyll
 * 20-40 per cell); the thylakoid ladder (10-20 per granum x 10-100 grana
 * = 100-2000); the ribosome S registers (70S = 50S + 30S and 80S = 60S +
 * 40S with S NOT additive — 50+30 = 80, 60+40 = 100; chloroplast 70S; the
 * animal mitoribosome ~55S refinement); the Calvin ledger (9 ATP + 6
 * NADPH per G3P = 6 + 3 + 6; 18 + 12 per glucose; 6 CO2); the photolysis
 * stoichiometry (2 H2O -> O2 + 4 H+ + 4 e-; 8 photons per O2; 2 NADPH per
 * O2; P680/P700); the dates register (Mereschkowsky 1905; Margulis 1967
 * 'On the origin of mitosing cells', J. Theor. Biol.); the ancestry
 * register (mito <- alpha-proteobacteria, plastid <- cyanobacteria); the
 * gene-transfer census (13 of ~1100 = 1.18% kept, 98.82% nuclear); the
 * fission ladder 1-2-4-8; secondary endosymbiosis 2 + 2 = 4 membranes;
 * the twin-drug register (chloramphenicol -> 70S-type organelle+bacterial,
 * cycloheximide -> 80S cytoplasmic); the plastome register (120-160 kb
 * circular, ~120 genes; 120000/16569 = 7.24 and 160000/16569 = 9.66); the
 * pigment masses (chlorophyll a C55H72MgN4O5 ~= 893.5, b C55H70MgN4O6 ~=
 * 907.5, both with the central Mg; lycopene = beta-carotene = C40H56 ~=
 * 536.9; a:b ~ 3:1); the carbon conservation (RuBP 5C + CO2 1C -> 2 x
 * 3-PGA 6C); the mtDNA register (16,569 bp circular; 37 = 13 + 22 + 2 with
 * the rosters 7 + 1 + 3 + 2 = 13; rRNAs 12S + 16S; no introns; the D-loop
 * ~1100 bp = 6.64%; copies 2-10 per organelle, liver 2,000-20,000, oocyte
 * ~100,000); the bottleneck census (p = 0.4: Var 0.012 / SD 0.1095 at
 * n = 20 vs 0.048 / 0.2191 at n = 5, the x4 law); the threshold register
 * (60-90%); the disease register (LHON m.11778G>A 1988 ND4; MELAS
 * m.3243A>G 1990 tRNA-Leu; MERRF m.8344A>G tRNA-Lys); the pedigree
 * arithmetic (mother of 3 -> 3 children -> 6 grandchildren: 9 descendants
 * inherit, paternal 0); the Eve register (Cann-Stoneking-Wilson 1987,
 * Nature; ~150,000-200,000 years; one woman among many).
 * Quiz keys — A [4,1,1,0,2]; B [2,2,1,4,3]; C [2,1,4,3,4]; D [4,2,0,3,4]
 * — pairwise distinct across the WHOLE book (ch.1-4's seventeen included,
 * 21 total) and FREE against the LIVE shipped bank (the run-57 probe,
 * census dumped 1161 lessons, 819 distinct keys).
 * Official ground: OpenStax Biology 2e ch.7 (Cellular Respiration) and
 * ch.8 (Photosynthesis) — CC BY, cited as ground, reproduced nowhere —
 * and NCERT class 11 ch.8 (the NEET register); the 1905/1967/1987
 * literature pins in SOURCE_LOG. STUDY-NEVER-REPRODUCE: every roster,
 * figure, Illustration, quiz item and exercise below is OUR OWN.
 */
/* ==================================================================
 * part-cell501.ts — CELL-BIOLOGY lesson 5.1 'The Two Power Plants'
 * (EXAM-GAP LANE RUN 57 — cell-biology ch.5 whole-chapter swarm, seat A)
 *
 * The lesson: chapter 4 followed the cell's logistics ring (envelope, ER,
 * Golgi, lysosomes, targeting); chapter 5 opens the ENERGY ring with the
 * cell's two power plants — the mitochondrion (the stove that burns sugar
 * on its folded cristae and pays out ATP) and the chloroplast (the rooftop
 * panel that catches light on its thylakoid coin-stacks and builds the
 * sugar). Sections: two plants → the mitochondrion and its ledger → the
 * proton ladder (chemiosmosis, Mitchell 1978) → the chloroplast and its
 * two production lines → the shared-craft comparison → exam calibration.
 *
 * PIN REGISTER: docs/research/cell-ch05-wip/pin_check_cell5.py (109/109
 * GREEN, run BEFORE any prose) pins every number printed below: the
 * respiration ledger (glycolysis 2 ATP + 2 NADH in the cytosol; link step
 * 2 NADH + 2 CO2; TCA 6 NADH + 2 FADH2 + 2 GTP; totals 10 NADH +
 * 2 FADH2; modern 10 x 2.5 + 2 x 1.5 = 28 oxidative + 4 substrate = 32,
 * the GP-shuttle register 30, the old register 34 + 4 = 38 with the
 * 36 variant's 2-coin shuttle cost; 30–32 the modern consensus), the pmf
 * register (59.2 mV per pH unit at 25 °C, 150 mV + 59.2 mV = 209.2 mV ~
 * the ~200 mV register), the sizes (mitochondrion 0.5–1.0 um across,
 * 1–4 um long, ~1000–2000 per liver cell; chloroplast 4–6 um lens-shaped,
 * 20–40 per mesophyll cell; granum 10–20 thylakoids, 10–100 grana,
 * 100–2000 thylakoids per chloroplast), the ribosome register (70S-type
 * 50S + 30S for bacteria and chloroplasts, 80S 60S + 40S for the
 * eukaryotic cytoplasm, S NOT additive, animal mitochondrial ~55S with
 * 70S-type architecture), the Calvin ledger (9 ATP + 6 NADPH per G3P on
 * 3 CO2; 18 ATP + 12 NADPH per glucose on 6 CO2) and the light-reaction
 * stoichiometry (2 H2O -> O2 + 4 H+ + 4 e-; P680/P700; 8 photon captures
 * per O2; 2 NADPH per O2).
 *
 * FIGURE CENSUS: 4 body figures (cell5AFig1 mitochondrion cut open,
 * cell5AFig2 the ATP ledger bars, cell5AFig3 chloroplast cut open,
 * cell5AFig4 the pmf ladder + ATP synthase wheel) + 3 solution figures
 * (cell5ASol1 the TCA census bars, cell5ASol2 the Calvin bill,
 * cell5ASol3 the photon census), all 400 px viewBox, vivid palette
 * only, plain text (no TeX, no carets, minus U+2212), honest aria-labels.
 * QUIZ KEY: [4, 1, 1, 0, 2] (seated_keys.json, pairwise-distinct lane).
 * HELPERS: all prefixed cell5A — disjoint from seats B/C/D.
 * STUDY-NEVER-REPRODUCE: every sentence, figure, exercise and quiz item
 * below is OUR OWN; nothing cited or reproduced from any source.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat A palette + font (the vivid figure palette — warm hues only)   */
/* ------------------------------------------------------------------ */
const cell5APal = {
  structure: '#16a34a', // structure strokes — boxes, axes, node circles
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // mid text — bright lime
  teal: '#0d9488', // captions, light strokes, secondary structure
  tealInk: '#0f766e', // teal ink text
  amber: '#d97706', // connector lines, ticks, operand text
  orange: '#ea580c', // accent — key values, arrows, highlighted bars
  red: '#dc2626', // refusal / negative verdict
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  faint: '#5eead4', // faint fills, unpicked borders, dots
  white: '#ffffff', // text inside filled shapes / halos
}
const cell5AFont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const cell5ARnd = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* seat A SVG helpers (plain text only — no TeX, no carets, minus     */
/* U+2212, strokes >= 1.2, font sizes >= 11, 400 px viewBox)          */
/* ------------------------------------------------------------------ */
const cell5ATxt = (
  x: number, y: number, s: string,
  size = 12, fill = cell5APal.tealInk,
  anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal', style = '',
): string =>
  `<text stroke="${cell5APal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cell5ARnd(x)}" y="${cell5ARnd(y)}" font-family="${cell5AFont}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}"${style ? ` font-style="${style}"` : ''}>${s}</text>`

const cell5ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cell5APal.ink, w = 2, dash = '',
): string =>
  `<line x1="${cell5ARnd(x1)}" y1="${cell5ARnd(y1)}" x2="${cell5ARnd(x2)}" y2="${cell5ARnd(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell5ADot = (x: number, y: number, color = cell5APal.orange, r = 3.4): string =>
  `<circle cx="${cell5ARnd(x)}" cy="${cell5ARnd(y)}" r="${r}" fill="${color}"/>`

const cell5AEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, sw = 2.2): string =>
  `<ellipse cx="${cell5ARnd(cx)}" cy="${cell5ARnd(cy)}" rx="${cell5ARnd(rx)}" ry="${cell5ARnd(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell5ARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rad = 4): string =>
  `<rect x="${cell5ARnd(x)}" y="${cell5ARnd(y)}" width="${cell5ARnd(w)}" height="${cell5ARnd(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="${rad}"/>`

const cell5APath = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell5AHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const x1 = x - s * Math.cos(a - 0.45)
  const y1 = y - s * Math.sin(a - 0.45)
  const x2 = x - s * Math.cos(a + 0.45)
  const y2 = y - s * Math.sin(a + 0.45)
  return `<path d="M ${cell5ARnd(x1)} ${cell5ARnd(y1)} L ${cell5ARnd(x)} ${cell5ARnd(y)} L ${cell5ARnd(x2)} ${cell5ARnd(y2)} Z" fill="${color}"/>`
}

const cell5AArrow = (x1: number, y1: number, x2: number, y2: number, color = cell5APal.ink, w = 2.2, dash = ''): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell5ALine(x1, y1, x2, y2, color, w, dash) + cell5AHead(x2, y2, a, color, 8.5)
}

const cell5AArr2 = (x1: number, y1: number, x2: number, y2: number, color = cell5APal.amber, w = 1.8, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const a = (Math.atan2(dy, dx) * 180) / Math.PI
  return cell5ALine(x1 + ux * 7, y1 + uy * 7, x2 - ux * 7, y2 - uy * 7, color, w, dash) +
    cell5AHead(x1, y1, a, color, 8) + cell5AHead(x2, y2, a, color, 8)
}

const cell5ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ================================================================== */
/* BODY FIGURES                                                        */
/* ================================================================== */

/* F1 — the mitochondrion cut open (outer membrane + porins, cristae,  */
/* matrix, register sizes)                                             */
const cell5AFig1 = (): string => {
  const p: string[] = []
  p.push(cell5ATxt(200, 18, 'THE MITOCHONDRION, CUT OPEN', 12, cell5APal.tealInk, 'middle', '700'))
  p.push(cell5ATxt(200, 32, 'outer door, folded bench, jelly floor — the respiration site', 11, cell5APal.teal, 'middle'))
  /* the two membranes */
  p.push(cell5AEllipse(200, 142, 136, 82, cell5APal.panel2, cell5APal.teal, 2.6))
  p.push(cell5AEllipse(200, 142, 112, 60, cell5APal.panel, cell5APal.structure, 2.4))
  /* cristae folds hanging from the top inner membrane + one from below */
  p.push(cell5APath('M 134 94 Q 142 128 152 92', cell5APal.structure, 2.2))
  p.push(cell5APath('M 182 84 Q 191 140 200 82', cell5APal.structure, 2.2))
  p.push(cell5APath('M 232 88 Q 240 122 248 86', cell5APal.structure, 2.2))
  p.push(cell5APath('M 168 200 Q 176 170 184 201', cell5APal.structure, 2.2))
  /* porin doors on the outer membrane */
  p.push(cell5ADot(150, 66, cell5APal.amber, 2.6))
  p.push(cell5ADot(250, 66, cell5APal.amber, 2.6))
  p.push(cell5ADot(110, 81, cell5APal.amber, 2.6))
  p.push(cell5ADot(290, 81, cell5APal.amber, 2.6))
  p.push(cell5ADot(200, 60, cell5APal.amber, 2.6))
  /* labels */
  p.push(cell5ATxt(8, 64, 'outer membrane', 11.5, cell5APal.tealInk, 'start', '700'))
  p.push(cell5ALine(106, 62, 147, 66, cell5APal.teal, 1.4))
  p.push(cell5ATxt(8, 78, 'porin doors', 11, cell5APal.teal, 'start'))
  p.push(cell5ALine(74, 74, 146, 68, cell5APal.amber, 1.4))
  p.push(cell5ATxt(306, 148, 'cristae —', 12, cell5APal.structure, 'end', '700'))
  p.push(cell5ATxt(306, 162, 'the folded inner membrane', 11, cell5APal.ink, 'end'))
  p.push(cell5ATxt(8, 150, 'matrix —', 11.5, cell5APal.tealInk, 'start', '700'))
  p.push(cell5ATxt(8, 164, 'the jelly floor', 11, cell5APal.teal, 'start'))
  /* register footlines */
  p.push(cell5ATxt(200, 240, 'register: 0.5–1.0 µm wide, 1–4 µm long', 11, cell5APal.teal, 'middle'))
  p.push(cell5ATxt(200, 254, 'the matrix hosts the TCA cycle; the cristae host the chain', 11, cell5APal.mid, 'middle', 'normal', 'italic'))
  return cell5ASvg(400, 264,
    'Cut-open mitochondrion showing the smooth outer membrane studded with always-open porin doors, the folded inner membrane drawn as cristae hanging into the jelly floor called the matrix, drawn to the register sizes 0.5 to 1.0 micrometres wide and 1 to 4 micrometres long', p.join(''))
}

/* F2 — the ATP ledger bars: 28 oxidative + 4 substrate = 32, with the */
/* GP-shuttle 30 and the old-register 38 as reference lines            */
const cell5AFig2 = (): string => {
  const p: string[] = []
  p.push(cell5ATxt(200, 18, 'THE MODERN ATP LEDGER, PER GLUCOSE', 12, cell5APal.tealInk, 'middle', '700'))
  p.push(cell5ATxt(200, 32, 'how one glucose pays out in the modern register', 11, cell5APal.teal, 'middle'))
  /* axes */
  p.push(cell5AArrow(56, 208, 56, 42, cell5APal.ink, 2))
  p.push(cell5AArrow(56, 208, 372, 208, cell5APal.ink, 2))
  ;[[0, '0'], [10, '10'], [20, '20'], [30, '30'], [40, '40']].forEach(([v, lab]) => {
    const y = 208 - 4 * (v as number)
    p.push(cell5ALine(52, y, 60, y, cell5APal.mid, 1.4))
    p.push(cell5ATxt(48, y + 4, lab as string, 11, cell5APal.mid, 'end'))
  })
  /* the stacked bar: substrate 4 below, oxidative 28 above (4 px per ATP) */
  p.push(cell5ARect(84, 80, 70, 112, cell5APal.panel2, cell5APal.structure, 2))
  p.push(cell5ARect(84, 192, 70, 16, cell5APal.panel, cell5APal.structure, 2))
  p.push(cell5ATxt(119, 92, '32 total', 11.5, cell5APal.orange, 'middle', '700'))
  p.push(cell5ATxt(119, 140, '28', 12, cell5APal.ink, 'middle', '700'))
  p.push(cell5ATxt(119, 203, '4', 11, cell5APal.ink, 'middle', '700'))
  p.push(cell5ATxt(119, 222, 'one glucose', 11, cell5APal.ink, 'middle', '700'))
  /* right-side price list */
  p.push(cell5ATxt(170, 122, 'oxidative phosphorylation', 11, cell5APal.ink, 'start', '700'))
  p.push(cell5ATxt(170, 138, '10 NADH × 2.5 = 25', 11, cell5APal.tealInk, 'start'))
  p.push(cell5ATxt(170, 154, '2 FADH₂ × 1.5 = 3', 11, cell5APal.tealInk, 'start'))
  p.push(cell5ALine(155, 140, 167, 118, cell5APal.amber, 1.2))
  p.push(cell5ATxt(170, 174, 'substrate-level: 2 + 2 = 4', 11, cell5APal.tealInk, 'start'))
  p.push(cell5ALine(155, 200, 167, 176, cell5APal.amber, 1.2))
  /* reference lines: GP-shuttle 30 and old register 38 */
  p.push(cell5ALine(160, 88, 372, 88, cell5APal.amber, 1.8, '6 4'))
  p.push(cell5ATxt(170, 84, 'GP-shuttle ledger: 30', 11, cell5APal.amber, 'start', '700'))
  p.push(cell5ALine(160, 56, 372, 56, cell5APal.red, 1.8, '6 4'))
  p.push(cell5ATxt(170, 52, 'old register: 38', 11, cell5APal.red, 'start', '700'))
  /* footlines */
  p.push(cell5ATxt(200, 240, 'the old register priced NADH at 3 and FADH₂ at 2: 34 + 4 = 38', 11, cell5APal.teal, 'middle'))
  p.push(cell5ATxt(200, 252, 'GP shuttle re-prices the 2 cytosolic NADH at 1.5: 26 + 4 = 30', 11, cell5APal.teal, 'middle'))
  p.push(cell5ATxt(200, 264, 'quote 30–32 as the modern consensus; name the old 36–38 honestly', 11, cell5APal.mid, 'middle', 'normal', 'italic'))
  return cell5ASvg(400, 270,
    'Bar ledger of one glucose payout in the modern register: a stacked column of 28 oxidative ATP (10 NADH at 2.5 each plus 2 FADH2 at 1.5 each) over 4 substrate-level ATP reaching 32 in total, with dashed reference lines at the GP-shuttle ledger of 30 and the old register of 38', p.join(''))
}

/* F3 — the chloroplast cut open (envelope, stroma, two grana of coin  */
/* stacks, register sizes)                                             */
const cell5AFig3 = (): string => {
  const p: string[] = []
  p.push(cell5ATxt(200, 18, 'THE CHLOROPLAST, CUT OPEN', 12, cell5APal.tealInk, 'middle', '700'))
  p.push(cell5ATxt(200, 32, 'envelope, syrupy floor, stacks of green coins — the photosynthesis site', 11, cell5APal.teal, 'middle'))
  /* the envelope: two membranes */
  p.push(cell5AEllipse(200, 142, 134, 80, cell5APal.panel, cell5APal.teal, 2.6))
  p.push(cell5AEllipse(200, 142, 112, 62, cell5APal.panel2, cell5APal.structure, 2.4))
  /* granum 1: six coins at cx 150 */
  for (const cy of [102, 115, 128, 141, 154, 167]) {
    p.push(cell5AEllipse(150, cy, 30, 7, cell5APal.structure, cell5APal.white, 1.6))
  }
  /* granum 2: four lighter coins at cx 252 */
  for (const cy of [116, 129, 142, 155]) {
    p.push(cell5AEllipse(252, cy, 24, 6, cell5APal.faint, cell5APal.tealInk, 1.6))
  }
  /* labels */
  p.push(cell5ATxt(8, 66, 'envelope —', 11.5, cell5APal.tealInk, 'start', '700'))
  p.push(cell5ATxt(8, 80, 'two membranes', 11, cell5APal.teal, 'start'))
  p.push(cell5ALine(104, 76, 118, 79, cell5APal.teal, 1.4))
  p.push(cell5ATxt(392, 70, 'granum —', 11.5, cell5APal.structure, 'end', '700'))
  p.push(cell5ATxt(392, 84, 'a thylakoid stack', 11, cell5APal.ink, 'end'))
  p.push(cell5ALine(294, 88, 256, 108, cell5APal.structure, 1.4))
  p.push(cell5ATxt(196, 168, 'stroma —', 11.5, cell5APal.tealInk, 'start', '700'))
  p.push(cell5ATxt(196, 182, 'the syrupy floor', 11, cell5APal.teal, 'start'))
  p.push(cell5ATxt(8, 238, 'thylakoid —', 11.5, cell5APal.structure, 'start', '700'))
  p.push(cell5ATxt(8, 252, 'one green coin; stacks are grana', 11, cell5APal.ink, 'start'))
  p.push(cell5ALine(96, 236, 146, 173, cell5APal.structure, 1.4))
  p.push(cell5ATxt(392, 238, 'lens-shaped, 4–6 µm across', 11, cell5APal.teal, 'end'))
  p.push(cell5ATxt(392, 252, '20–40 per mesophyll cell', 11, cell5APal.teal, 'end'))
  return cell5ASvg(400, 264,
    'Cut-open chloroplast showing the two-membrane envelope, the syrupy stroma floor, and two grana drawn as stacks of flat green coins (thylakoids), each coin sealed around a lumen, drawn lens-shaped at the register 4 to 6 micrometres across with 20 to 40 per mesophyll cell', p.join(''))
}

/* F4 — the pmf ladder: 150 mV + 59.2 mV = 209.2 mV near ~200 mV, plus */
/* the ATP synthase wheel sketch                                       */
const cell5AFig4 = (): string => {
  const p: string[] = []
  p.push(cell5ATxt(200, 18, 'THE PROTON LADDER: TWO PULLS, ONE CURRENT', 12, cell5APal.tealInk, 'middle', '700'))
  p.push(cell5ATxt(200, 32, 'protons pile up on one side; their fall spins the ATP wheel', 11, cell5APal.teal, 'middle'))
  /* the two pulls as to-scale bars (0.9 px per mV) */
  p.push(cell5ARect(70, 46, 135, 16, cell5APal.panel2, cell5APal.orange, 2))
  p.push(cell5ATxt(212, 57, 'voltage pull: 150 mV', 11.5, cell5APal.ink, 'start', '700'))
  p.push(cell5ARect(70, 72, 53.3, 16, cell5APal.panel, cell5APal.amber, 2))
  p.push(cell5ATxt(130, 83, 'pH pull: 59.2 mV per unit', 11, cell5APal.ink, 'start'))
  p.push(cell5AArr2(70, 104, 258.3, 104, cell5APal.orange, 2.2))
  p.push(cell5ATxt(164, 120, '209.2 mV ≈ the ~200 mV register', 11.5, cell5APal.orange, 'middle', '700'))
  /* the membrane strip with the F0–F1 wheel */
  p.push(cell5ARect(30, 170, 340, 26, cell5APal.panel, cell5APal.sep, 1.6, 0))
  p.push(cell5ALine(30, 170, 370, 170, cell5APal.teal, 2.4))
  p.push(cell5ALine(30, 196, 370, 196, cell5APal.teal, 2.4))
  p.push(cell5ARect(180, 164, 16, 38, cell5APal.faint, cell5APal.tealInk, 1.8, 3))
  p.push(cell5AEllipse(188, 148, 27, 17, cell5APal.panel2, cell5APal.orange, 2.6))
  p.push(cell5APath('M 218 138 Q 196 114 166 132', cell5APal.orange, 2))
  p.push(cell5AHead(166, 132, 149, cell5APal.orange, 8))
  p.push(cell5ATxt(244, 134, 'it spins', 11, cell5APal.orange, 'start'))
  p.push(cell5ATxt(230, 150, 'F1 — the spinning head', 11.5, cell5APal.tealInk, 'start', '700'))
  p.push(cell5ATxt(36, 164, 'the inner membrane', 11, cell5APal.teal, 'start'))
  p.push(cell5ATxt(150, 166, 'H⁺', 11, cell5APal.amber, 'middle', '700'))
  p.push(cell5ATxt(250, 166, 'H⁺', 11, cell5APal.amber, 'middle', '700'))
  p.push(cell5AArrow(100, 183, 176, 183, cell5APal.amber, 2.2))
  p.push(cell5AArrow(200, 183, 280, 183, cell5APal.amber, 2.2))
  p.push(cell5ATxt(188, 214, 'F0 — the proton door', 11.5, cell5APal.tealInk, 'middle', '700'))
  /* footlines */
  p.push(cell5ATxt(200, 240, 'one pH unit of ladder is worth 59.2 mV at 25 °C (2.303RT/F)', 11, cell5APal.teal, 'middle'))
  p.push(cell5ATxt(200, 254, 'same wheel, same ladder: the chloroplast runs it on its thylakoids', 11, cell5APal.mid, 'middle', 'normal', 'italic'))
  return cell5ASvg(400, 268,
    'The proton motive force as two to-scale bars: a voltage pull of 150 millivolts and a pH pull of 59.2 millivolts per unit summing by a double arrow to 209.2 millivolts near the quoted 200 millivolt register, above a sketch of the inner membrane with the F0 proton door and the F1 spinning head of ATP synthase carrying a proton current', p.join(''))
}

/* ================================================================== */
/* SOLUTION FIGURES                                                    */
/* ================================================================== */

/* Sol1 — the TCA census per glucose: 6 NADH + 2 FADH2 + 2 GTP bars    */
const cell5ASol1 = (): string => {
  const p: string[] = []
  p.push(cell5ATxt(200, 18, 'ONE GLUCOSE, TWO TURNS: THE TCA CENSUS', 12, cell5APal.tealInk, 'middle', '700'))
  p.push(cell5ATxt(200, 32, 'two acetyl-CoA tickets, two laps of the cycle', 11, cell5APal.teal, 'middle'))
  /* baseline + three bars */
  p.push(cell5AArrow(56, 150, 360, 150, cell5APal.ink, 2))
  p.push(cell5ARect(82, 54, 56, 96, cell5APal.panel2, cell5APal.structure, 2))
  p.push(cell5ARect(172, 118, 56, 32, cell5APal.panel, cell5APal.amber, 2))
  p.push(cell5ARect(262, 118, 56, 32, cell5APal.panel, cell5APal.amber, 2))
  p.push(cell5ATxt(110, 46, '6', 13, cell5APal.ink, 'middle', '700'))
  p.push(cell5ATxt(200, 110, '2', 13, cell5APal.ink, 'middle', '700'))
  p.push(cell5ATxt(290, 110, '2', 13, cell5APal.ink, 'middle', '700'))
  p.push(cell5ATxt(110, 166, 'NADH', 11.5, cell5APal.ink, 'middle', '700'))
  p.push(cell5ATxt(200, 166, 'FADH₂', 11.5, cell5APal.ink, 'middle', '700'))
  p.push(cell5ATxt(290, 166, 'GTP', 11.5, cell5APal.ink, 'middle', '700'))
  p.push(cell5ATxt(200, 188, 'the link step already handed over 2 NADH + 2 CO₂ before the cycle turns', 11, cell5APal.teal, 'middle'))
  return cell5ASvg(400, 196,
    'The TCA census per glucose as three bars: two laps drop 6 NADH, 2 FADH2 and 2 GTP, with the note that the link step had already added 2 NADH before the first lap', p.join(''))
}

/* Sol2 — the Calvin bill per G3P: 9 ATP = 6 reduction + 3 regen, 6 NADPH */
const cell5ASol2 = (): string => {
  const p: string[] = []
  p.push(cell5ATxt(200, 18, 'THE CALVIN LEDGER: THE BILL FOR ONE G3P', 12, cell5APal.tealInk, 'middle', '700'))
  p.push(cell5ATxt(200, 32, 'the stroma assembly line spends coins to build sugar', 11, cell5APal.teal, 'middle'))
  /* ATP row */
  p.push(cell5ATxt(66, 55, 'ATP', 11.5, cell5APal.ink, 'end', '700'))
  p.push(cell5ARect(78, 44, 120, 18, cell5APal.panel2, cell5APal.structure, 2))
  p.push(cell5ARect(198, 44, 60, 18, cell5APal.panel, cell5APal.amber, 2))
  p.push(cell5ATxt(138, 56, 'reduction: 6', 11, cell5APal.ink, 'middle'))
  p.push(cell5ATxt(228, 56, 'regen: 3', 11, cell5APal.ink, 'middle'))
  p.push(cell5AArr2(78, 70, 258, 70, cell5APal.amber, 1.8))
  p.push(cell5ATxt(168, 86, '9 ATP per G3P', 11.5, cell5APal.amber, 'middle', '700'))
  /* NADPH row */
  p.push(cell5ATxt(66, 113, 'NADPH', 11.5, cell5APal.ink, 'end', '700'))
  p.push(cell5ARect(78, 102, 120, 18, cell5APal.panel2, cell5APal.structure, 2))
  p.push(cell5ATxt(138, 114, 'reduction: 6', 11, cell5APal.ink, 'middle'))
  p.push(cell5AArr2(78, 128, 198, 128, cell5APal.amber, 1.8))
  p.push(cell5ATxt(138, 144, '6 NADPH per G3P', 11.5, cell5APal.amber, 'middle', '700'))
  /* doubling footlines */
  p.push(cell5ATxt(200, 166, 'glucose = 2 G3P, so the bill doubles: 18 ATP + 12 NADPH', 11.5, cell5APal.orange, 'middle', '700'))
  p.push(cell5ATxt(200, 184, 'fixed on 3 CO₂ per G3P; 6 CO₂ per glucose', 11, cell5APal.teal, 'middle'))
  return cell5ASvg(400, 200,
    'The Calvin cycle bill per G3P as two horizontal bars: an ATP bar splitting into 6 for reduction plus 3 for regeneration totalling 9, and a NADPH bar of 6, with the note that glucose of 2 G3P doubles the bill to 18 ATP and 12 NADPH on 6 CO2', p.join(''))
}

/* Sol3 — the photon census per O2: 4 electrons x 2 photosystems = 8,   */
/* 4 electrons at 2 each = 2 NADPH                                      */
const cell5ASol3 = (): string => {
  const p: string[] = []
  p.push(cell5ATxt(200, 18, 'THE PHOTON CENSUS BEHIND ONE OXYGEN', 12, cell5APal.tealInk, 'middle', '700'))
  p.push(cell5ATxt(200, 32, '2 H₂O → O₂ + 4 H⁺ + 4 e⁻ — each electron rides both photosystems', 11, cell5APal.teal, 'middle'))
  /* source line */
  p.push(cell5ATxt(78, 52, '4 e⁻ released by 2 H₂O — one O₂ left over', 11.5, cell5APal.ink, 'start', '700'))
  /* photon blocks */
  p.push(cell5ARect(78, 60, 80, 20, cell5APal.panel2, cell5APal.orange, 2))
  p.push(cell5ARect(158, 60, 80, 20, cell5APal.panel, cell5APal.amber, 2))
  p.push(cell5ATxt(118, 73, 'P680: 4', 11, cell5APal.ink, 'middle'))
  p.push(cell5ATxt(198, 73, 'P700: 4', 11, cell5APal.ink, 'middle'))
  p.push(cell5AArr2(78, 88, 238, 88, cell5APal.amber, 1.8))
  p.push(cell5ATxt(158, 104, '8 photon captures per O₂', 11.5, cell5APal.orange, 'middle', '700'))
  /* NADPH row */
  p.push(cell5ATxt(78, 128, '4 e⁻ ÷ 2 e⁻ per NADPH', 11, cell5APal.ink, 'start'))
  p.push(cell5ARect(78, 136, 40, 18, cell5APal.panel2, cell5APal.structure, 2))
  p.push(cell5ATxt(126, 148, '2 NADPH', 11.5, cell5APal.ink, 'start', '700'))
  /* footlines */
  p.push(cell5ATxt(200, 176, 'P680 lives in photosystem II, P700 in photosystem I', 11, cell5APal.teal, 'middle'))
  p.push(cell5ATxt(200, 192, 'the Z-scheme: each electron climbs twice, so 4 × 2 = 8', 11, cell5APal.mid, 'middle', 'normal', 'italic'))
  return cell5ASvg(400, 208,
    'The photon census behind one oxygen: splitting 2 H2O releases 4 electrons, each caught by P680 and again by P700 giving 8 photon captures per O2, and the same 4 electrons at 2 per NADPH fill 2 NADPH', p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson object                                                   */
/* ------------------------------------------------------------------ */
export const lessonCell5A: Lesson = {
  id: 'cell-the-two-power-plants',
  number: '5.1',
  title: 'The Two Power Plants',
  prerequisites: ['cell-the-fluid-mosaics-sea', 'cell-the-nucleoid-and-the-ribosomes'],
  concepts: ['mitochondrion', 'chloroplast', 'cristae', 'matrix', 'thylakoid', 'granum', 'stroma', 'ATP'],
  objectives: [
    'Point at the two power plants and name every room: which organelle burns sugar for ATP (outer membrane, cristae, matrix) and which catches light to build sugar (envelope, grana, stroma).',
    'Rebuild the modern ATP ledger from scratch: 2 ATP + 2 NADH from glycolysis in the cytosol, 2 NADH from the link step, 6 NADH + 2 FADH₂ + 2 GTP from two TCA turns, priced at 2.5 and 1.5 — 28 oxidative + 4 substrate = 32 per glucose, 30 by the glycerol-phosphate shuttle, with the old books’ 36–38 named honestly.',
    'Tell the proton ladder story in five-year-old words and keep the numbers exact: 59.2 mV per pH unit at 25 °C, 150 mV + 59.2 mV = 209.2 mV ≈ the ~200 mV register, spun through ATP synthase’s F0 door and F1 head.',
    'Run the chloroplast’s two production lines: the light reactions on the thylakoids (2 H₂O → O₂ + 4 H⁺ + 4 e⁻, 8 photon captures and 2 NADPH per O₂) and the Calvin cycle in the stroma (9 ATP + 6 NADPH per G3P; 18 ATP + 12 NADPH per glucose).',
    'Compare the two organelles like an examiner: two membranes, own circular DNA, 70S-type ribosomes (50S + 30S sediment as 70S — S is not additive), growth by fission — and say why that sameness points at lesson 5.2.',
  ],
  sources: ['openstax-bio2e-ch7-respiration', 'openstax-bio2e-ch8-photosynthesis', 'ncert11-cell'],
  blocks: [
    /* ============================ section 1 ========================= */
    { kind: 'heading', text: 'The Cell Keeps Two Kinds of Power Plant' },
    { kind: 'para', text: 'Think of a clever little house. Downstairs it has a kitchen with a stove. The stove burns gas and cooks meals all day. Upstairs, on the roof, sits a solar panel. The panel catches sunlight and makes electricity. A living cell is that clever house. It keeps both machines. The stove is the **mitochondrion** — a tiny bean-shaped organ that burns sugar. The panel is the **chloroplast** — a tiny green disc that catches sunlight. Both are called **organelles** — little organs: little machines, each with one job.' },
    { kind: 'para', text: 'Why power at all? A cell never rests. It pumps salts. It builds proteins. It hauls cargo. It copies its own recipe book. Every one of those jobs costs the same small coin. The coin is **ATP** — adenosine triphosphate, the cell’s rechargeable battery. Its energy sits in the tail of three phosphate groups. Snap one off, and the stored energy pays the bill. The cell spends and recharges these coins all day long.' },
    { kind: 'para', text: 'Here is the energy problem in one breath. Food energy and light energy are different currencies. A mushroom digs through the dark, so it must eat. A leaf sits in the sun, so it can harvest light. But BOTH must pay their workers in ATP. So cells run two kinds of power plant, one for each fuel. The mitochondrion burns sugar and breathes oxygen. The chloroplast catches light and builds sugar out of thin air — out of CO₂ and water.' },
    { kind: 'callout', tone: 'definition', title: 'Organelle, formally', text: 'A structure is said to be an **organelle** when it is a specialised, membrane-bound compartment inside a cell, built to carry one particular job. In five-year-old words: your body has organs — a heart to pump, a stomach to digest. A cell has tiny organs too. The mitochondrion and the chloroplast are two of them.' },
    { kind: 'para', text: 'Meet the two plants properly, one line each. For example:' },
    { kind: 'list', marker: 'roman', items: [
      'the **mitochondrion** — the stove: it burns sugar and pays out ATP;',
      'the **chloroplast** — the solar panel: it catches light and builds the sugar the stove will later burn.',
    ] },
    { kind: 'para', text: 'Notice the lovely circle hiding in that pair. The panel builds the meal. The stove burns it. Plants carry both, so a leaf can feed itself. You carry only stoves, so you must eat. That one sentence is the whole food chain. We will earn it again at the end of this lesson. First, open the stove.' },

    /* ============================ section 2 ========================= */
    { kind: 'heading', text: 'The Mitochondrion: the Respiration Site' },
    { kind: 'para', text: 'Cut a mitochondrion open, gently. First you meet a smooth outer bag. Its skin is studded with **porins** — tiny doorways, always open, that let small molecules wander through. Inside that bag sits a second bag, folded again and again. The folds are called **cristae** — the folded workbench. The jelly inside the folds is the **matrix** — the factory floor. Two bags, one folded, one jelly floor. That is the whole floor plan.' },
    { kind: 'callout', tone: 'definition', title: 'The mitochondrion, formally', text: 'A **mitochondrion** is said to be the organelle of aerobic respiration: a two-membrane organelle whose folded inner membrane — the cristae — carries the electron-transport chain and ATP synthase, and whose matrix runs the link step and the TCA cycle. In five-year-old words: the cell’s kitchen stove. It takes sugar, burns it slowly with oxygen, and pays out the ATP the cell spends.' },
    { kind: 'figure', caption: 'The mitochondrion cut open, to the register: a smooth outer membrane studded with porin doors, a folded inner membrane (cristae) hanging into the jelly floor of the matrix. The matrix hosts the TCA cycle; the cristae host the chain that mints the ATP.', svg: cell5AFig1() },
    { kind: 'para', text: 'Now follow one glucose on its walk. The story starts OUTSIDE the organelle. In the cytosol — the cell’s watery hall — **glycolysis** (‘sugar-splitting’) cracks glucose in half. The split nets 2 ATP: 4 made, minus 2 invested up front. It also loads 2 **NADH** shuttles — little trucks that carry energy electrons. The two halves, called **pyruvate**, walk through a porin door into the matrix.' },
    { kind: 'para', text: 'In the matrix the halves are trimmed. The link step shaves one carbon off each pyruvate — those carbons leave as CO₂ — and hands what remains to a taxi molecule. The taxi is **acetyl-CoA**, and the cycle eats it. Each lap of the **TCA cycle** drops 3 NADH, 1 **FADH₂** (a second, lighter electron truck) and 1 **GTP** (ATP’s twin sister coin). Two pyruvates mean two acetyl-CoA, so two laps: 6 NADH, 2 FADH₂, 2 GTP.' },
    { kind: 'table', caption: 'One glucose’s walk, room by room, in the modern register. The carrier totals are 10 NADH and 2 FADH₂; the payout is 32 ATP (30 by the GP shuttle).', head: ['Room', 'What happens', 'Paid out'], rows: [
      ['Cytosol', 'glycolysis splits glucose in half', '2 ATP + 2 NADH'],
      ['Matrix — link step', '2 pyruvate trimmed to 2 acetyl-CoA; 2 carbons leave as CO₂', '2 NADH'],
      ['Matrix — TCA, two laps', 'two acetyl-CoA eaten; remaining carbons leave as CO₂', '6 NADH + 2 FADH₂ + 2 GTP'],
      ['Cristae — the chain', '10 NADH + 2 FADH₂ cashed at 2.5 and 1.5', '28 ATP'],
      ['The whole walk', 'oxygen becomes water; glucose fully burned', '32 ATP modern; 30 by the GP shuttle'],
    ] },
    { kind: 'para', text: 'The trucks now roll to the cristae. There the **electron-transport chain** — a row of pigment-and-metal machines — takes their electrons and runs them downhill. Running downhill does work: it pumps protons across the folded membrane, up a ladder. At the bottom of the hill, oxygen accepts the spent electrons and becomes water. The falling protons spin ATP synthase, and coins are minted: 28 from the trucks, 4 from the split itself — 32 by the modern count. Section 3 tells the ladder properly.' },
    { kind: 'equation', latex: '\\mathrm{C_6H_{12}O_6} + 6\\,\\mathrm{O_2} \\rightarrow 6\\,\\mathrm{CO_2} + 6\\,\\mathrm{H_2O} + \\text{ATP (30–32 in the modern register)}', note: 'The whole walk in one line. The old books priced this same walk at 38; the honest modern count says 30–32 — this book quotes 32, with the shuttle step to 30 named beside it.' },
    { kind: 'figure', caption: 'The modern ATP ledger as a bar: 28 oxidative coins (10 NADH × 2.5 = 25, plus 2 FADH₂ × 1.5 = 3) stacked on 4 substrate coins (2 glycolysis + 2 GTP) reach 32 per glucose. The dashed lines mark the GP-shuttle ledger at 30 and the old register at 38.', svg: cell5AFig2() },
    { kind: 'derivation', title: 'The modern ledger, term by term', statement: 'Per glucose, price every carrier at the modern P/O rates — 2.5 ATP per NADH, 1.5 ATP per FADH₂ — then add the 4 substrate-level coins.', steps: [
      { label: 'Count the trucks', formula: '\\text{NADH: } 2 + 2 + 6 = 10', explanation: '2 from glycolysis, 2 from the link step, 6 from two TCA laps. The FADH₂ pile is exactly 2, both from the cycle.' },
      { label: 'Price the NADH', formula: '10 \\times 2.5 = 25', explanation: 'The malate-aspartate shuttle lets even the 2 cytosolic NADH pay full price into the chain.' },
      { label: 'Price the FADH₂', formula: '2 \\times 1.5 = 3', explanation: 'The lighter truck enters the chain lower down, pumps fewer protons, and is paid less.' },
      { label: 'Add the substrate coins', formula: '2 + 2 = 4', explanation: '2 ATP straight from glycolysis and 2 GTP from the TCA — the cell counts GTP as ATP.' },
      { label: 'Total, then the shuttle step', formula: '25 + 3 + 4 = 32', explanation: 'The malate-aspartate register. Re-price the 2 cytosolic NADH at 1.5 each and the ledger loses 2: 30 by the glycerol-phosphate shuttle.' },
    ], result: '$10 \\times 2.5 + 2 \\times 1.5 + 4 = 25 + 3 + 4 = 32$ ATP per glucose — and $32 - 2 = 30$ when the cytosolic NADH ride the glycerol-phosphate shuttle.' },
    { kind: 'callout', tone: 'warn', title: 'Which ledger will you quote?', text: 'Older books still say 36–38 ATP per glucose. They price every NADH at 3 and every FADH₂ at 2 — that gives 34 + 4 = 38. The honest modern count is 30–32: the proton ladder does not pay perfect fractions, and moving the 2 cytosolic NADH into the mitochondrion costs extra. The malate-aspartate shuttle keeps them at full price: 32. The glycerol-phosphate shuttle re-prices them at 1.5 each: 30. Say 30–32 as the consensus, and name the old register honestly when you meet it.' },
    { kind: 'example', title: 'Price the modern ledger for one glucose, then take the shuttle discount', steps: [
      'Sol. Count the trucks first: glycolysis loads 2 NADH, the link step 2, and two TCA laps 6 — 10 NADH in all, plus 2 FADH₂ from the laps.',
      'Now, price them at the modern rates: $10 \\times 2.5 = 25$ from the NADH and $2 \\times 1.5 = 3$ from the FADH₂ — 28 oxidative coins.',
      'So, add the substrate pay: 2 ATP from glycolysis plus 2 GTP from the TCA is 4 more, and $28 + 4 = 32$ ATP per glucose.',
      'Check, the discount: the glycerol-phosphate shuttle re-prices the 2 cytosolic NADH at 1.5 each, a loss of 2 — $32 - 2 = 30$.',
      'Hence one glucose pays 32 ATP by the modern ledger, 30 by the GP shuttle — while the old books, pricing NADH at 3, said 34 + 4 = 38.',
    ], answer: '28 + 4 = 32 ATP per glucose (malate-aspartate); 30 by the GP shuttle; the old register said 38.' },
    { kind: 'para', text: 'How big is one stove? Show it with a friend you know: a bacterium. The mitochondrion is bacterium-sized. It measures 0.5–1.0 µm across and 1–4 µm long. Now count the stoves. A liver cell — the body’s busiest chemical plant — carries about 1000–2000 mitochondria. Busy cells pack more stoves; quiet cells pack fewer. The kitchen scales with the cooking.' },
    { kind: 'table', caption: 'The mitochondrion at a glance — the register this lesson keeps.', head: ['Feature', 'The register'], rows: [
      ['Shape and size', 'a bean 0.5–1.0 µm across, 1–4 µm long'],
      ['Membranes', 'two — a smooth outer bag with porins, a folded inner one'],
      ['Inner folds', 'cristae — the chain and ATP synthase sit on them'],
      ['Fluid floor', 'the matrix — the link step and the TCA run here'],
      ['Count in a liver cell', 'about 1000–2000 mitochondria'],
    ] },

    /* ============================ section 3 ========================= */
    { kind: 'heading', text: 'The Proton Ladder: How the Power Plant Really Charges' },
    { kind: 'para', text: 'A water wheel turns when water falls. Build the picture: a millpond high on one side, a wheel below, water rushing down through the sluice, the wheel grinding flour. The mitochondrion builds exactly this — but the falling water is protons. A **proton** is a hydrogen atom stripped of its electron, written H⁺. The chain on the cristae pumps H⁺ out of the matrix, into the narrow gap between the two membranes. The pond fills. One side crowded, one side empty — a ladder of protons waiting to fall.' },
    { kind: 'para', text: 'Two pulls press on the waiting protons. The first is electrical. The far side goes positive, the matrix stays negative, and opposite charges pull together — the **voltage** pull. The second is the crowd. Protons are jammed shoulder to shoulder on one side, so they shove to spread out — the **pH** pull. Physics prices the crowd exactly: at 25 °C, one pH unit of ladder is worth 59.2 mV of pull — the constant $2.303RT/F$. A typical working membrane models 150 mV of voltage plus 1 pH unit: $150 + 59.2 = 209.2$ mV. The registers quote it, kindly rounded, as about 200 mV.' },
    { kind: 'figure', caption: 'The proton ladder priced: two to-scale bars, the 150 mV voltage pull and the 59.2 mV-per-unit pH pull, summing to 209.2 mV — the ~200 mV register. Below, the wheel: protons stream through the F0 door and the F1 head spins in the matrix, minting ATP.', svg: cell5AFig4() },
    { kind: 'derivation', title: 'One pH unit is worth 59.2 mV', statement: 'Price the two pulls of the proton ladder in millivolts, then add them for the modeled membrane.', steps: [
      { label: 'The thermal constant', formula: '\\frac{2.303\\,R\\,T}{F} = 0.0592\\ \\text{V} = 59.2\\ \\text{mV at } 25^{\\circ}\\text{C}', explanation: 'R is the gas constant, T the temperature, F the Faraday constant — one mole of charge. At 25 °C, one pH unit of crowd is worth exactly 59.2 mV of pull.' },
      { label: 'The two pulls, signs matched', formula: '\\Delta p = |\\Delta\\psi| + 59.2\\,|\\Delta\\text{pH}|\\ \\text{mV}', explanation: 'The voltage pull and the crowd pull both point the same way — into the matrix — so their sizes add; the signs are chosen so nothing cancels.' },
      { label: 'The modeled membrane', formula: '150 + 59.2 \\times 1 = 209.2\\ \\text{mV}', explanation: '150 mV of voltage plus one full pH unit of crowd.' },
      { label: 'Round to the register', formula: '209.2 \\approx 200\\ \\text{mV}', explanation: 'Working energy membranes are quoted as about 200 mV — the register this lesson keeps.' },
    ], result: '$150\\ \\text{mV} + 59.2\\ \\text{mV} = 209.2\\ \\text{mV} \\approx 200\\ \\text{mV}$ — the proton motive force register, priced pull by pull.' },
    { kind: 'para', text: 'The wheel at the bottom of the ladder is a machine you can almost hold. It is **ATP synthase**. Its base, **F0**, is a door through the inner membrane: protons stream through it and out the far side. Its head, **F1**, is a knob sticking into the matrix. The proton current turns the F0 ring like a water wheel. A stalk drags the F1 head around. Each turn snaps ADP and a phosphate together into ATP. Falling protons, spinning wheel, minted coins. That is the whole money machine.' },
    { kind: 'callout', tone: 'definition', title: 'Chemiosmosis, formally', text: '**Chemiosmosis** is said to be the movement of ions down their electrochemical gradient across a membrane, through a special channel, coupled to the making of ATP. In five-year-old words: let the crowded protons fall through a little water wheel, and let the spinning wheel stamp out ATP. The ladder’s push and the wheel’s spin are one event, not two.' },
    { kind: 'callout', tone: 'historical', title: 'The man who trusted the ladder', text: 'Peter Mitchell’s chemiosmosis idea sounded wild for years. Energy stored as a proton ladder, with no chemical middleman? He kept the evidence coming, the field slowly followed, and the 1978 Nobel Prize in Chemistry settled it. Today every energy membrane you meet — mitochondrial cristae, chloroplast thylakoids, even the bacterial skin — is read as a Mitchell ladder.' },
    { kind: 'para', text: 'Keep this machine in your pocket. The chloroplast will reuse the exact craft: build a proton ladder on its thylakoid membranes, then spin the same F0–F1 wheel into the syrupy floor. Same trick, greener costume. And one idea to carry up the stairs: the ladder, not the sugar, is what charges the coin. That is Mitchell’s whole gift.' },

    /* ============================ section 4 ========================= */
    { kind: 'heading', text: 'The Chloroplast: the Photosynthesis Site' },
    { kind: 'para', text: 'Climb to the roof and cut a chloroplast open. Two membranes again — together they are the **envelope**. But the inside is arranged differently from the mitochondrion’s. The floor is the **stroma**: a syrupy fluid where sugar is built. Floating in the syrup are flat green sacs — **thylakoids** — stacked like neat piles of coins. One pile is a **granum**; many piles are **grana**. And the space sealed INSIDE each coin is the **lumen**. That sealed space will hold the proton pond.' },
    { kind: 'callout', tone: 'definition', title: 'The chloroplast, formally', text: 'A **chloroplast** is said to be the photosynthetic organelle: a two-membrane plastid whose thylakoid membranes run the light reactions and whose stroma runs the Calvin cycle. In five-year-old words: a rooftop solar panel and a kitchen in one. It catches sunlight, splits water for electrons, and builds sugar from CO₂ — the meal the mitochondrion will later burn.' },
    { kind: 'figure', caption: 'The chloroplast cut open, to the register: the two-membrane envelope, the syrupy stroma floor, and grana drawn as stacks of flat green coins (thylakoids), each coin sealing a lumen inside. Lens-shaped, 4–6 µm across; 20–40 per mesophyll cell.', svg: cell5AFig3() },
    { kind: 'para', text: 'The green paint is **chlorophyll** — the pigment that catches red and blue light and wears the leftover green. It is packed inside the thylakoid membranes in two giant units called **photosystems**. Each has a special chlorophyll pair at its heart: **P680** in photosystem II and **P700** in photosystem I. The numbers are the colours of light each pair catches best. A caught photon knocks an electron loose — and the electron walks a path called the **Z-scheme**, riding BOTH photosystems in turn.' },
    { kind: 'equation', latex: '2\\,\\mathrm{H_2O} \\rightarrow \\mathrm{O_2} + 4\\,\\mathrm{H^+} + 4\\,e^-', note: 'Photosystem II’s loud event, on the thylakoid membrane: water is split, oxygen leaves, and 4 charged electrons climb the Z-scheme.' },
    { kind: 'para', text: 'Where do the electrons come from? From water — and this is the loudest event in biology. Photosystem II splits water: 2 H₂O → O₂ + 4 H⁺ + 4 e⁻. The leftover oxygen is the air you are breathing right now. The 4 electrons ride the Z-scheme. Each is caught once by P680 and once by P700 — so one O₂ costs 4 × 2 = 8 photon captures. At the top of the ride, each **NADPH** truck carries 2 electrons, so the same 4 electrons fill 4 ÷ 2 = 2 NADPH. Meanwhile the water’s protons fill a thylakoid ladder, and the falling protons spin ATP synthase into the stroma.' },
    { kind: 'example', title: 'Count the photons and the NADPH behind one O₂', steps: [
      'Sol. Start at the loud event: splitting 2 H₂O releases 1 O₂ and hands the Z-scheme 4 electrons.',
      'Now, the ride: each electron is caught once by P680 and once by P700 — 2 captures each, so $4 \\times 2 = 8$ photon captures per O₂.',
      'So, fill the trucks: each NADPH carries 2 electrons, so the same 4 electrons fill $4/2 = 2$ NADPH.',
      'Check, the balance sheet per O₂: 8 photons in, 1 O₂ out, 2 NADPH out — with ATP minted on the thylakoid ladder beside them.',
      'Hence 8 photon captures and 2 NADPH per oxygen — the census the exercises will drill.',
    ], answer: '8 photon captures and 2 NADPH per O₂ (4 electrons × 2 photosystems; 4 ÷ 2 per NADPH).' },
    { kind: 'para', text: 'Now downstairs, into the stroma, where the quiet assembly line runs. The **Calvin cycle** builds sugar from CO₂. It needs no light directly — it needs the light reactions’ two products: ATP and NADPH. Its working unit is **G3P**, a three-carbon sugar half. Per G3P made, the cycle fixes 3 CO₂ and spends 9 ATP — 6 on the reduction step, 3 on regenerating its own ticket machine — plus 6 NADPH. Glucose is two G3P pieces clicked together. So per glucose the bill doubles: 18 ATP + 12 NADPH.' },
    { kind: 'derivation', title: 'The Calvin bill, per G3P and per glucose', statement: 'Add the ATP bill of the Calvin cycle’s two spending steps, then double it for glucose.', steps: [
      { label: 'The reduction step', formula: '6\\ \\text{ATP} + 6\\ \\text{NADPH}', explanation: 'The cycle’s raw carbon pieces are lifted up to G3P; both coins pay here.' },
      { label: 'The regeneration step', formula: '3\\ \\text{ATP}', explanation: 'Part of the product is spent rewinding the cycle’s own ticket machine; ATP pays that bill.' },
      { label: 'The per-G3P bill', formula: '6 + 3 = 9\\ \\text{ATP},\\quad 6\\ \\text{NADPH}', explanation: 'On 3 CO₂ fixed — the price of one three-carbon sugar half.' },
      { label: 'Double it for glucose', formula: '18\\ \\text{ATP},\\quad 12\\ \\text{NADPH}', explanation: 'Glucose is exactly 2 G3P pieces from 6 CO₂ — the bill doubles exactly, no rounding.' },
    ], result: '$9\\ \\text{ATP} + 6\\ \\text{NADPH}$ per G3P on 3 CO₂ — doubled to $18\\ \\text{ATP} + 12\\ \\text{NADPH}$ per glucose on 6 CO₂.' },
    { kind: 'para', text: 'How big is the panel? A chloroplast is lens-shaped and typically 4–6 µm across — a fat green lens. A mesophyll cell — the leaf’s photosynthesis floor — carries 20–40 of them. Now zoom onto ONE chloroplast and count its coins. Each granum stacks 10–20 thylakoids. The chloroplast carries 10–100 grana. So the whole ladder runs 100–2000 thylakoids per chloroplast. More coins, more paint, more light caught.' },
    { kind: 'table', caption: 'The chloroplast at a glance — the register this lesson keeps.', head: ['Feature', 'The register'], rows: [
      ['Shape and size', 'lens-shaped, typically 4–6 µm across'],
      ['Membranes', 'two — the envelope'],
      ['Fluid floor', 'the stroma — the Calvin cycle runs here'],
      ['Inner folds', 'thylakoid coins stacked into grana; the light reactions sit on them'],
      ['The coin ladder', '10–20 thylakoids per granum, 10–100 grana — 100–2000 per chloroplast'],
      ['Count in a mesophyll cell', '20–40 chloroplasts'],
    ] },
    { kind: 'equation', latex: '6\\,\\mathrm{CO_2} + 6\\,\\mathrm{H_2O} \\rightarrow \\mathrm{C_6H_{12}O_6} + 6\\,\\mathrm{O_2}', note: 'Photosynthesis overall — powered quietly by the light reactions’ ATP and NADPH, spent in the stroma’s Calvin cycle.' },

    /* ============================ section 5 ========================= */
    { kind: 'heading', text: 'Same Craft, Two Fuels' },
    { kind: 'para', text: 'Set the two plants side by side and play spot-the-difference — then spot-the-sameness. The fuels differ: sugar for the stove, light and water for the panel. The jobs differ: one burns, one builds. But the BODIES are eerily alike. Both wear two membranes. Both keep their own circle of DNA. Both build their own 70S-type ribosomes. Both grow by splitting in two — **fission**, like a water drop pinching off a copy of itself. And both fold their inner surface into workbench: cristae for one, thylakoid stacks for the other.' },
    { kind: 'table', caption: 'Same craft, two fuels — the side-by-side the comparison questions love.', head: ['Feature', 'Mitochondrion', 'Chloroplast'], rows: [
      ['Membranes', 'two', 'two'],
      ['Inner folded surface', 'cristae (flattened folds)', 'thylakoids (coin stacks)'],
      ['Fluid floor', 'matrix', 'stroma'],
      ['Own DNA', 'a circular loop', 'a circular loop'],
      ['Ribosomes', '70S-type (50S + 30S)', '70S-type (50S + 30S)'],
      ['How it multiplies', 'fission — splits in two', 'fission — splits in two'],
      ['Fuel in', 'sugar (as pyruvate) + oxygen', 'light + water (as electron donor)'],
      ['Main product out', 'ATP — the coin', 'ATP + NADPH, then sugar'],
      ['Carbon story', 'releases CO₂', 'fixes CO₂ into sugar'],
    ] },
    { kind: 'para', text: 'Now the trap every exam loves. The organelle ribosomes are called **70S ribosomes**, and they are built from a big **50S** subunit plus a small **30S** subunit. Read that slowly: 50 + 30 = 80, yet the whole particle is 70S. No mistake. **S** is a Svedberg unit — it measures how fast a particle sinks in a spin, and sinking speed depends on shape as well as mass. S-values are rates, not weights, so they never add cleanly. The cytoplasm’s bigger **80S** ribosome plays the same game: 60S + 40S = 80S, though 60 + 40 = 100. And one honest refinement: animal mitochondrial ribosomes sediment near **55S**, yet they keep the 70S-type bacterial architecture.' },
    { kind: 'callout', tone: 'warn', title: 'S is a rate, not a sum', text: 'In any exam: 50S + 30S is 70S, and 60S + 40S is 80S. If you add the numbers, you have claimed a sinking RATE adds like a mass — it does not. Shape drags; mass sinks; the two mix. The 70S-type mark is the giveaway of bacterial, chloroplast and mitochondrial ribosomes — and it is exactly the mark lesson 5.2 weighs as evidence.' },
    { kind: 'para', text: 'So we arrive at the lesson’s quiet doorway. List the four shared features once more:' },
    { kind: 'list', marker: 'roman', items: [
      'two membranes around each organelle;',
      'their own circular DNA loop inside;',
      '70S-type ribosomes (50S + 30S sediment as 70S), not the 80S of the cytoplasm;',
      'growth by fission — splitting in two, like bacteria.',
    ] },
    { kind: 'para', text: 'Each feature, alone, could be a coincidence. Together, they look like a memory of something. As if, long ago, a bigger cell swallowed smaller ones — and kept them as tenants. That is a suspicion, not a verdict. Lesson 5.2 weighs it properly: the evidence, the weaknesses, the whole trial. Today you only need to feel the door.' },
    { kind: 'callout', tone: 'insight', title: 'One craft, twice worn', text: 'Same craft, two fuels — the lesson in six words. Both organelles keep the bacterial kit (double membrane, own DNA, 70S-type ribosomes, fission) while wearing different costumes: the stove burns sugar on cristae; the panel builds sugar on thylakoids. The sameness is the clue. Lesson 5.2 is the courtroom.' },

    /* ============================ section 6 ========================= */
    { kind: 'heading', text: 'Why Exams Care, and What to Carry' },
    { kind: 'para', text: 'Three exams, three appetites. NEET prices the floor plan: cristae, matrix, granum, stroma named cold, plus the 70S ribosome trap. The MCAT prices the ledger: 30–32 ATP per glucose by the modern count, with the proton ladder that earns it. IBO prices the comparison: the four shared features, and what they hint about history. Study the floor plan for NEET, the sums for the MCAT, the match-up for the IBO. One lesson, three keys.' },
    { kind: 'terms', items: [
      { term: 'mitochondrion', def: 'The organelle of aerobic respiration: two membranes, cristae folded on the inner one, matrix inside. It burns sugar with oxygen and pays out ATP.' },
      { term: 'cristae', def: 'The folds of the mitochondrial inner membrane — the folded workbench that carries the electron chain and ATP synthase.' },
      { term: 'matrix', def: 'The jelly floor inside the mitochondrial inner membrane. The link step and the TCA cycle run here.' },
      { term: 'chemiosmosis', def: 'Protons falling down their membrane gradient through ATP synthase, the fall coupled to making ATP — Mitchell’s ladder-and-wheel.' },
      { term: 'chloroplast', def: 'The photosynthetic organelle: two membranes, stroma inside, thylakoids stacked into grana. It catches light and builds sugar.' },
      { term: 'thylakoid', def: 'One flat green sac inside the chloroplast. Its membrane runs the light reactions and seals the proton pond called the lumen.' },
      { term: 'granum', def: 'A stack of 10–20 thylakoid coins. One chloroplast carries 10–100 grana (that is the plural).' },
      { term: 'stroma', def: 'The syrupy fluid floor of the chloroplast, around the grana. The Calvin cycle runs here.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'Exam-style mapping, honestly labelled — nothing here is quoted from a real paper. NEET and board questions ask the floor plan directly: label cristae, matrix, grana and stroma, and answer 70S (50S + 30S) for organelle ribosomes — never 80. MCAT-style passages hand you a ledger and ask for 30–32 per glucose with the shuttle caveat; show the term-by-term sum. IBO-style questions compare the organelles and ask what the four shared features imply — answer with the endosymbiotic question, tested in 5.2, not with a settled story.' },
    { kind: 'para', text: 'Look back at the clever little house. Downstairs, the stove burns the meal and pays ATP. On the roof, the panel catches light and builds the meal. Two fuels, one craft, one coin. You can now name every room in both plants, price every coin they mint, and set them side by side. Next stop: the courtroom where the sameness becomes evidence.' },
    /* ============================ exercises ========================= */
    { kind: 'exercises', title: 'Exercises 5.1', sets: [
      { level: 'L1', questions: [
        { q: 'Name the cell’s two power plants, and for each give its fuel and its payout.',
          solution: [
            'Sol. Picture the clever little house: a stove downstairs, a solar panel on the roof.',
            'Now, the stove: the MITOCHONDRION burns sugar (with oxygen) and pays out ATP — with CO₂ and water as the smoke.',
            'So, the panel: the CHLOROPLAST catches light (splitting water for electrons) and pays out ATP and NADPH, then builds sugar in the stroma.',
            'Check, the circle: the panel builds the meal, the stove burns it — plants own both, you own only the stove.',
            'Hence mitochondrion: fuel sugar, product ATP; chloroplast: fuel light + water, products ATP and NADPH, then sugar.',
          ],
          answer: 'Mitochondrion — burns sugar (with O₂) for ATP; chloroplast — catches light (+ water) to make ATP and NADPH, then sugar.' },
        { q: 'In which compartment does the TCA cycle run, and in which does the Calvin cycle run? Name the organelle for each.',
          solution: [
            'Sol. Two cycles, two floors — walk each organelle’s floor plan.',
            'Now, the mitochondrion: outer membrane, then cristae, then the jelly floor — the MATRIX. The TCA cycle runs in the matrix.',
            'So, the chloroplast: envelope, then the syrupy floor — the STROMA — around the grana. The Calvin cycle runs in the stroma.',
            'Check, the mirror: both cycles run on the fluid floor inside the inner membrane — matrix and stroma are each other’s mirror.',
            'Hence TCA → the mitochondrial matrix; Calvin → the chloroplast stroma.',
          ],
          answer: 'TCA cycle: the mitochondrial matrix. Calvin cycle: the chloroplast stroma.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Glycolysis makes 4 ATP and spends 2 up front. Compute the net ATP, and name the compartment where glycolysis runs.',
          solution: [
            'Sol. Made: 4 ATP. Spent: 2 ATP to prime the split.',
            'Now, the net: $4 - 2 = 2$ ATP — the register’s line for glycolysis.',
            'So, the site: glycolysis runs in the CYTOSOL, the cell’s watery hall — outside the mitochondrion, before any porin door.',
            'Check, the cargo: glycolysis also loads 2 NADH trucks and hands over 2 pyruvate — the halves the mitochondrion will eat.',
            'Hence glycolysis nets 2 ATP in the cytosol.',
          ],
          answer: 'Net 2 ATP (4 made − 2 invested), in the cytosol.' },
        { q: 'Per glucose, the TCA cycle turns twice. Count its full handover, and add the link step’s contribution to the NADH pile.',
          solution: [
            'Sol. Two pyruvates become two acetyl-CoA, so the cycle laps twice — count one lap, then double.',
            'Now, one lap drops 3 NADH, 1 FADH₂ and 1 GTP; two laps give 6 NADH + 2 FADH₂ + 2 GTP.',
            'So, the link step beside the door already gave 2 NADH (and let 2 CO₂ go) — the cycle adds its 6 to reach 8 NADH inside the organelle.',
            'Check, the whole walk: with glycolysis’s 2 cytosolic NADH, one glucose carries 10 NADH + 2 FADH₂ — the register’s totals.',
            'Hence per glucose: TCA pays 6 NADH + 2 FADH₂ + 2 GTP; all of respiration together carries 10 NADH + 2 FADH₂.',
          ],
          answer: 'TCA per glucose: 6 NADH + 2 FADH₂ + 2 GTP; totals with link + glycolysis: 10 NADH + 2 FADH₂.',
          figures: [{ caption: 'The TCA census per glucose: two laps drop 6 NADH, 2 FADH₂ and 2 GTP — the 6 + 2 + 2 the solution counts; the link step had already added 2 NADH before the first lap.', svg: cell5ASol1() }] },
        { q: 'Price the modern oxidative subtotal: 10 NADH at 2.5 each and 2 FADH₂ at 1.5 each. Then add the 4 substrate-level coins for the modern total.',
          solution: [
            'Sol. The register prices trucks, not stages: NADH 2.5 ATP each, FADH₂ 1.5 each.',
            'Now, $10 \\times 2.5 = 25$ and $2 \\times 1.5 = 3$ — the oxidative subtotal is $25 + 3 = 28$.',
            'So, the substrate coins: 2 ATP from glycolysis plus 2 GTP from the TCA give 4 more.',
            'Check, the sum: $28 + 4 = 32$ — the malate-aspartate register for one glucose.',
            'Hence 28 oxidative + 4 substrate = 32 ATP per glucose (modern).',
          ],
          answer: '10 × 2.5 + 2 × 1.5 = 28 oxidative; 28 + 4 = 32 ATP per glucose.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The old register priced NADH at 3 and FADH₂ at 2. Rebuild its total per glucose, then explain the 36 variant’s 2-coin discount.',
          solution: [
            'Sol. Old prices, same census: $10 \\times 3 = 30$ from NADH and $2 \\times 2 = 4$ from FADH₂.',
            'Now, the oxidative subtotal: $30 + 4 = 34$, and the 4 substrate coins ride on top: $34 + 4 = 38$.',
            'So, the 36 variant: moving the 2 CYTOSOLIC NADH through the glycerol-phosphate shuttle costs 1 coin each — $38 - 2 = 36$.',
            'Check, the honesty: modern rates (2.5 / 1.5) give 30–32; the old rates (3 / 2) gave 36–38. Same biology, different price list.',
            'Hence old total 38, with the 36 variant paying a 2-coin shuttle cost.',
          ],
          answer: '10 × 3 + 2 × 2 = 34 + 4 = 38; the 36 variant = 38 − 2 (the GP-shuttle cost on the 2 cytosolic NADH).' },
        { q: 'A working membrane models 150 mV of voltage pull plus a 1 pH unit proton ladder. Compute the modeled proton motive force and round it to the register.',
          solution: [
            'Sol. Two pulls, both pointing into the matrix: 150 mV of voltage, plus the crowd.',
            'Now, the crowd price: at 25 °C one pH unit is worth 59.2 mV — the constant $2.303RT/F$.',
            'So, add them: $150 + 59.2 = 209.2$ mV.',
            'Check, the register: working energy membranes are quoted as about 200 mV — 209.2 sits right beside it.',
            'Hence a modeled pmf of 209.2 mV, quoted as the ~200 mV register.',
          ],
          answer: '150 mV + 59.2 mV = 209.2 mV ≈ the ~200 mV register.' },
        { q: 'A chloroplast ribosome is assembled from a 50S subunit and a 30S subunit. A classmate says the whole ribosome is therefore 80S. Give the correct S-value and explain why the addition fails.',
          solution: [
            'Sol. The whole particle sediments at 70S — the famous 50S + 30S = 70S, even though 50 + 30 = 80.',
            'Now, why: S is a Svedberg unit — a SINKING RATE in a centrifuge, set by shape as well as mass.',
            'So, rates do not add like weights: the joined particle is compact, sediments at its own rate, and that rate reads 70S.',
            'Check, the pattern repeats: the cytoplasmic ribosome is 60S + 40S = 80S (not 100S); animal mitochondrial ribosomes sediment near 55S but keep the 70S-type build.',
            'Hence 70S — S is a rate, never a sum.',
          ],
          answer: '70S. S measures sedimentation rate (mass + shape), so 50S + 30S does not add: the particle reads 70S.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Per G3P, the Calvin cycle spends ATP in two places: 6 on reduction and 3 on regeneration. Compute the per-G3P bill in ATP and NADPH, then double it for glucose.',
          solution: [
            'Sol. Reduction first: 6 ATP and 6 NADPH lift the cycle’s carbon pieces up to G3P.',
            'Now, regeneration: 3 more ATP rewind the ticket machine — so ATP per G3P: $6 + 3 = 9$.',
            'So, the NADPH line stays at 6 — only reduction pays in NADPH. Per G3P: 9 ATP + 6 NADPH on 3 CO₂ fixed.',
            'Check, the doubling: glucose is exactly 2 G3P clicked together (6 CO₂), so $9 \\times 2 = 18$ ATP and $6 \\times 2 = 12$ NADPH.',
            'Hence per G3P 9 ATP + 6 NADPH; per glucose 18 ATP + 12 NADPH.',
          ],
          answer: 'Per G3P: 9 ATP (6 + 3) + 6 NADPH on 3 CO₂; per glucose: 18 ATP + 12 NADPH on 6 CO₂.',
          figures: [{ caption: 'The Calvin bill per G3P: the ATP bar splits 6 (reduction) + 3 (regeneration) = 9, and the NADPH bar is 6 — doubled to 18 + 12 for one glucose of 2 G3P.', svg: cell5ASol2() }] },
        { q: 'Splitting 2 H₂O releases 1 O₂ and hands 4 electrons to the Z-scheme. Each electron passes through BOTH photosystems, and each NADPH carries 2 electrons. Count the photon captures and the NADPH per O₂.',
          solution: [
            'Sol. The event: 2 H₂O → O₂ + 4 H⁺ + 4 e⁻ — four electrons enter the ride.',
            'Now, the ride: P680 catches each electron once, P700 catches it once more — 2 captures per electron, so $4 \\times 2 = 8$ photon captures per O₂.',
            'So, the truck: each NADPH carries 2 electrons, so 4 electrons fill $4/2 = 2$ NADPH per O₂.',
            'Check, the census: 8 photons in, 1 O₂ out, 2 NADPH out — the light-reaction register.',
            'Hence 8 photon captures and 2 NADPH per O₂.',
          ],
          answer: '4 e⁻ × 2 photosystems = 8 photon captures per O₂; 4 ÷ 2 = 2 NADPH per O₂.',
          figures: [{ caption: 'The photon census per O₂: 4 electrons each ride P680 and P700 — 8 captures — and the same 4 electrons at 2 each fill 2 NADPH.', svg: cell5ASol3() }] },
        { q: 'One granum stacks 10–20 thylakoids; one chloroplast carries 10–100 grana. Build the full ladder of thylakoids per chloroplast.',
          solution: [
            'Sol. Multiply the two registers: per granum 10–20 coins, per chloroplast 10–100 stacks.',
            'Now, the low end: $10 \\times 10 = 100$ thylakoids.',
            'So, the high end: $20 \\times 100 = 2000$ thylakoids.',
            'Check, the ladder: 100–2000 thylakoids per chloroplast — the register’s full span.',
            'Hence 100–2000 thylakoids per chloroplast.',
          ],
          answer: '10–20 per granum × 10–100 grana = 100–2000 thylakoids per chloroplast.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Explain why the per-glucose Calvin bill (18 ATP + 12 NADPH) is exactly double the per-G3P bill (9 ATP + 6 NADPH). Show the carbon bookkeeping.',
          solution: [
            'Sol. One glucose is built from exactly 2 G3P pieces — that is the whole reason.',
            'Now, the carbon bookkeeping: one G3P costs 3 CO₂ fixed, so glucose (2 G3P) costs $3 \\times 2 = 6$ CO₂.',
            'So, every per-G3P line doubles: 3 CO₂ → 6 CO₂, 9 ATP → $9 \\times 2 = 18$, 6 NADPH → $6 \\times 2 = 12$.',
            'Check, the ratios: 18/9 = 2 and 12/6 = 2 — exact doubling, no rounding, because 2 G3P is exact.',
            'Hence glucose = 2 G3P, so the bill doubles exactly: 18 ATP + 12 NADPH on 6 CO₂.',
          ],
          answer: 'Glucose = 2 G3P (6 CO₂ = 2 × 3 CO₂), so 9 → 18 ATP and 6 → 12 NADPH — exact doubling.' },
        { q: 'Explain chemiosmosis in five-year-old words, but keep every register number exact: the two pulls and the modeled total.',
          solution: [
            'Sol. The picture: a water wheel below a full millpond. Crowded water falls through the sluice and spins the wheel; the spinning wheel grinds the flour.',
            'Now, the cell’s version: protons (H⁺) are pumped to one side of the membrane — the pond fills — and ATP synthase is the wheel.',
            'So, the pushes, priced: the voltage pull 150 mV, the crowd pull 59.2 mV per pH unit at 25 °C — together $150 + 59.2 = 209.2$ mV, the ~200 mV register.',
            'Check, the payout: protons fall through the F0 door, the F1 head spins, and ADP + phosphate snap together into ATP — flour replaced by coins.',
            'Hence chemiosmosis: falling protons spin the wheel that stamps ATP — a modeled fall of 209.2 mV.',
          ],
          answer: 'Crowded protons fall through ATP synthase and spin ATP into being — 150 mV + 59.2 mV = 209.2 mV ≈ 200 mV.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Derive the full modern 32-ATP ledger term by term: the 2 glycolysis coins, the link-step NADH value, the TCA NADH value, the FADH₂ value, the 2 GTP, and the cytosolic NADH value via malate-aspartate. Then show the GP-shuttle step to 30.',
          solution: [
            'Sol. List the cargo per glucose: 10 NADH (2 glycolysis + 2 link + 6 TCA) and 2 FADH₂, plus 2 ATP and 2 GTP of substrate coins.',
            'Now, price the NADH at 2.5 each with the malate-aspartate shuttle (cytosolic ones ride at full price): the link share is $2 \\times 2.5 = 5$, the TCA share $6 \\times 2.5 = 15$, the cytosolic share $2 \\times 2.5 = 5$ — 25 in all.',
            'So, price the FADH₂ at 1.5: $2 \\times 1.5 = 3$.',
            'Check, the assembly: $25 + 3 + 2 + 2 = 32$ — that is 25 of NADH value + 3 of FADH₂ value + 2 glycolysis ATP + 2 GTP.',
            'So, the shuttle step: the glycerol-phosphate route re-prices the 2 cytosolic NADH at 1.5 each — the cytosolic share falls from 5 to 3, and $32 - 2 = 30$.',
            'Hence 32 ATP per glucose (malate-aspartate); 30 by the GP shuttle.',
          ],
          answer: '2 + 5 + 15 + 3 + 2 + 5 = 32 (malate-aspartate); re-price the 2 cytosolic NADH at 1.5 each: 32 − 2 = 30 (GP shuttle).' },
        { q: 'Essay. The two organelles share four craft features. Name them, and say what a careful scientist should conclude — and what must still be tested before calling it settled (the door into 5.2).',
          solution: [
            'Sol. The four shared features: two membranes around each organelle; their own circular DNA; 70S-type ribosomes (50S + 30S sediment as 70S); growth by fission.',
            'Now, the reading: every one of those is a BACTERIAL feature — the cytoplasm’s own ribosome is 80S, and the cell’s main genome is not a bare loop.',
            'So, the suspicion: each organelle looks like a former bacterium that moved in and stayed — the endosymbiotic hunch.',
            'Check, the discipline: a hunch is not a verdict. Before concluding, test predictions — gene sequences, division style, membrane chemistry — and weigh them honestly; that testing is lesson 5.2’s whole job.',
            'Hence: same craft, two fuels; the shared bacterial kit points at endosymbiosis, pending the evidence of 5.2.',
          ],
          answer: 'Two membranes, own circular DNA, 70S-type ribosomes, fission — a bacterial kit suggesting endosymbiosis, tested with evidence in lesson 5.2.' },
      ] },
    ] },
    /* ============================ quiz ============================== */
    { kind: 'quiz', title: 'Quiz 5.1', items: [
      { q: 'The cristae and the thylakoid stacks are alike in which way?',
        options: [
          'Both are filled with the sticky matrix',
          'Both sit outside the organelle’s inner membrane',
          'Both burn sugar as their fuel',
          'Both store the organelle’s circular DNA',
          'Both are folded inner-membrane surfaces where the energy reactions run',
        ],
        answer: 4,
        explain: 'Cristae fold the mitochondrial INNER membrane and carry the chain plus ATP synthase; thylakoid stacks are the chloroplast’s inner-membrane system carrying the light reactions — both are inner-surface workbench. Option 0 fails: the matrix is the mitochondrial floor only, and the space inside a thylakoid is the lumen, not a matrix. Option 1 inverts the layout — both sit INSIDE the inner membrane, not outside it. Option 2 fails: the chloroplast builds sugar, it does not burn it. Option 3 fails: the circular DNA sits loose in the matrix or stroma, not inside the folds.' },
      { q: 'Per glucose, the TCA cycle turns twice. What does it hand over?',
        options: [
          '2 NADH + 2 FADH₂ + 6 GTP',
          '6 NADH + 2 FADH₂ + 2 GTP',
          '6 NADH + 6 FADH₂ + 2 GTP',
          '10 NADH + 2 FADH₂ and nothing else',
          '2 NADH only, because the cycle runs once',
        ],
        answer: 1,
        explain: 'One lap drops 3 NADH, 1 FADH₂ and 1 GTP, and glucose sends TWO acetyl-CoA through the cycle — so two laps give 6 + 2 + 2. Option 0 scrambles the census, doubling the wrong lines and tripling the GTP. Option 2 triples the FADH₂ — only ONE FADH₂ drops per lap. Option 3 quotes the whole respiration walk (10 NADH = 2 glycolysis + 2 link + 6 TCA) and forgets the GTP. Option 4 forgets the second acetyl-CoA: two turns are mandatory per glucose.' },
      { q: 'A modeled membrane carries 150 mV of voltage pull and a 1 pH unit proton ladder. What total pull does the register quote?',
        options: [
          '90.8 mV — the two pulls partly cancel',
          '209.2 mV — quoted as the ~200 mV register',
          '150 mV — the pH part is too small to count',
          '59.2 mV — only the pH part counts',
          '300 mV — the two pulls double each other',
        ],
        answer: 1,
        explain: 'Both pulls point the same way — into the matrix — so their sizes add: 150 + 59.2 = 209.2 mV, quoted as about 200 mV. Option 0 subtracts: wrong, the signs are matched so the pulls reinforce, never cancel. Option 2 drops the crowd pull — 59.2 mV per pH unit at 25 °C is a real price, not dust. Option 3 keeps only the crowd and drops the voltage. Option 4 doubles instead of adding — nothing in the register multiplies the pulls.' },
      { q: 'An organelle ribosome is built from a 50S subunit and a 30S subunit. What does the whole particle sediment at?',
        options: [
          '70S — because S is a rate, not an added mass',
          '80S — 50 plus 30 must make 80',
          '100S — rates simply add up',
          '30S — the smaller subunit sets the speed',
          '55S — that is the universal organelle value',
        ],
        answer: 0,
        explain: 'The particle reads 70S: S (a Svedberg unit) measures how fast a particle sinks in a spin, and sinking speed mixes mass with shape, so S-values never add cleanly — 50S + 30S = 70S. Option 1 is the classic trap: 50 + 30 = 80 is arithmetic, not sedimentation. Option 2 repeats the trap bigger (and 60S + 40S = 80S, not 100S, shows the same for the cytoplasm). Option 3 invents a rule — both subunits shape the rate. Option 4 misplaces the refinement: about 55S is the ANIMAL MITOCHONDRIAL ribosome, which still keeps 70S-type architecture; chloroplast (and bacterial) ribosomes are 70S.' },
      { q: 'What does the Calvin cycle spend to make ONE G3P?',
        options: [
          '3 ATP + 3 NADPH',
          '18 ATP + 12 NADPH',
          '9 ATP + 6 NADPH',
          '6 ATP + 12 NADPH',
          '2 ATP + 2 NADPH',
        ],
        answer: 2,
        explain: 'Per G3P (on 3 CO₂ fixed) the cycle spends 9 ATP — 6 on reduction plus 3 on regeneration — and 6 NADPH. Option 0 halves both bills. Option 1 is the per-GLUCOSE price (2 G3P), not the per-G3P price. Option 3 halves the ATP while keeping the full NADPH — no step of the cycle pays that way. Option 4 invents a discount; both coins are spent in the register’s amounts, and only reduction pays NADPH.' },
    ] },
  ],
}

/* ==================================================================
 * seat B — lesson 5.2 'The Endosymbiotic Evidence'
 * Cell Biology ch.5 'The Energy Organelles'
 * (EXAM-GAP LANE RUN 57 — ORCHESTRATOR DIRECT-WRITE: the wave and the
 * first solo relaunch died empty twice for seats B/C/D, so this file is
 * built by the orchestrator on the banked spec spec-cell502.md — the
 * run-56 seat-C ladder, runs 5-27 and every solo relaunch since.)
 *
 * Every fact below is pinned in
 * docs/research/cell-ch05-wip/pin_check_cell5.py (109/109 GREEN, run
 * BEFORE any prose this session): the dates register (Mereschkowsky
 * 1905 symbiogenesis; Margulis 1967 'On the origin of mitosing cells',
 * Journal of Theoretical Biology), the ancestry register (mitochondrion
 * from alpha-proteobacteria, chloroplast from cyanobacteria), the
 * gene-transfer census (13 of ~1100 = 1.18% kept, 98.82% nuclear), the
 * fission ladder 1-2-4-8, secondary endosymbiosis 2 + 2 = 4 membranes,
 * the ribosome registers (70S = 50S + 30S and 80S = 60S + 40S with S
 * NOT additive: 50 + 30 = 80, 60 + 40 = 100; the animal mitoribosome
 * ~55S refinement) and the twin-drug antibiotic register.
 * Quiz key B: [2, 2, 1, 4, 3]. Ground: OpenStax Biology 2e ch.7 (CC BY,
 * cited as ground, reproduced nowhere) + the 1967/1905 literature pins.
 * STUDY-NEVER-REPRODUCE: every sentence, figure, exercise and quiz
 * item below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat B palette + font (the vivid figure palette — warm hues only)   */
/* ------------------------------------------------------------------ */
const c5b = {
  structure: '#16a34a',
  ink: '#166534',
  mid: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
}
const f5b = 'ui-sans-serif, system-ui, sans-serif'
const r5b = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* seat B SVG helpers (plain text only — no TeX, no ^, minus U+2212)   */
/* ------------------------------------------------------------------ */
const t5b = (
  x: number, y: number, s: string, size = 12, fill = c5b.tealInk,
  anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal',
): string =>
  `<text stroke="${c5b.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r5b(x)}" y="${r5b(y)}" font-family="${f5b}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const ln5b = (x1: number, y1: number, x2: number, y2: number, w = 1.6, col = c5b.structure, dash = ''): string =>
  `<line x1="${r5b(x1)}" y1="${r5b(y1)}" x2="${r5b(x2)}" y2="${r5b(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const box5b = (x: number, y: number, w: number, h: number, col = c5b.structure, fill = 'none', rx = 8): string =>
  `<rect x="${r5b(x)}" y="${r5b(y)}" width="${r5b(w)}" height="${r5b(h)}" rx="${rx}" stroke="${col}" stroke-width="1.8" fill="${fill}"/>`

const ell5b = (cx: number, cy: number, rx: number, ry: number, col = c5b.structure, fill = 'none', w = 2): string =>
  `<ellipse cx="${r5b(cx)}" cy="${r5b(cy)}" rx="${r5b(rx)}" ry="${r5b(ry)}" stroke="${col}" stroke-width="${w}" fill="${fill}"/>`

const arr5b = (x1: number, y1: number, x2: number, y2: number, col = c5b.orange, w = 2.2): string => {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const L = 9
  const p1 = `${r5b(x2)},${r5b(y2)}`
  const p2 = `${r5b(x2 - L * Math.cos(a - 0.45))},${r5b(y2 - L * Math.sin(a - 0.45))}`
  const p3 = `${r5b(x2 - L * Math.cos(a + 0.45))},${r5b(y2 - L * Math.sin(a + 0.45))}`
  return ln5b(x1, y1, x2, y2, w, col) +
    `<polygon points="${p1} ${p2} ${p3}" fill="${col}"/>`
}

const circ5b = (cx: number, cy: number, rr: number, col = c5b.amber, fill = 'none', w = 2): string =>
  `<circle cx="${r5b(cx)}" cy="${r5b(cy)}" r="${r5b(rr)}" stroke="${col}" stroke-width="${w}" fill="${fill}"/>`

/* ------------------------------------------------------------------ */
/* Fig 1 — the engulfment four-panel strip                             */
/* ------------------------------------------------------------------ */
const cell5BFig1 = (): string => {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 400 250" role="img" aria-label="Four panels: a free bacterium, a bacterium wrapped in the host bubble, the guest staying inside, and the finished two-walled organelle" xmlns="http://www.w3.org/2000/svg">`)
  const py = 26
  // panel 1: free bacterium
  parts.push(t5b(60, 16, '1. the guest', 12, c5b.ink, 'middle', 'bold'))
  parts.push(ell5b(60, py + 38, 44, 26, c5b.amber, c5b.panel, 2.4))
  parts.push(t5b(60, py + 30, 'bacterium', 11, c5b.amber, 'middle'))
  parts.push(t5b(60, py + 44, '(own wall)', 10, c5b.amber, 'middle'))
  // panel 2: wrapped
  parts.push(t5b(170, 16, '2. host wraps it', 12, c5b.ink, 'middle', 'bold'))
  parts.push(ell5b(170, py + 38, 50, 32, c5b.structure, 'none', 2.4))
  parts.push(ell5b(170, py + 38, 40, 24, c5b.amber, c5b.panel, 2.4))
  parts.push(t5b(170, py + 34, 'bubble =', 10, c5b.structure, 'middle'))
  parts.push(t5b(170, py + 46, 'outer wall', 10, c5b.structure, 'middle'))
  // panel 3: the meal that stayed
  parts.push(t5b(288, 16, '3. not digested', 12, c5b.ink, 'middle', 'bold'))
  parts.push(ell5b(288, py + 38, 50, 32, c5b.structure, 'none', 2.4))
  parts.push(ell5b(288, py + 38, 40, 24, c5b.amber, c5b.panel, 2.4))
  parts.push(circ5b(288, py + 38, 10, c5b.teal, c5b.white, 2))
  parts.push(t5b(288, py + 60, 'guest stays', 10, c5b.teal, 'middle'))
  // panel 4: the organelle
  parts.push(t5b(14, py + 96, '4. two walls remain', 12, c5b.ink, 'start', 'bold'))
  parts.push(ell5b(125, py + 148, 54, 34, c5b.structure, 'none', 2.4))
  parts.push(t5b(6, py + 128, 'outer =', 10, c5b.structure, 'start', 'bold'))
  parts.push(t5b(6, py + 142, 'host bubble', 10, c5b.structure, 'start'))
  parts.push(ell5b(125, py + 148, 42, 26, c5b.amber, 'none', 2.2))
  parts.push(t5b(6, py + 164, 'inner =', 10, c5b.amber, 'start'))
  parts.push(t5b(6, py + 178, 'guest wall', 10, c5b.amber, 'start'))
  // the modern organelle annotated on the right side
  parts.push(ell5b(255, py + 148, 54, 34, c5b.structure, 'none', 2.4))
  parts.push(ell5b(255, py + 148, 42, 26, c5b.amber, 'none', 2.2))
  parts.push(circ5b(240, py + 148, 8, c5b.teal, c5b.white, 2))
  parts.push(t5b(240, py + 166, 'DNA', 9, c5b.teal, 'middle'))
  parts.push(t5b(318, py + 118, 'today:', 11, c5b.ink, 'start', 'bold'))
  parts.push(t5b(318, py + 134, 'mitochondrion', 11, c5b.ink, 'start'))
  parts.push(t5b(318, py + 150, 'chloroplast', 11, c5b.ink, 'start'))
  parts.push(t5b(318, py + 166, 'same two walls', 10, c5b.teal, 'start'))
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Fig 2 — the four evidence lines strip                               */
/* ------------------------------------------------------------------ */
const cell5BFig2 = (): string => {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 400 210" role="img" aria-label="Four evidence boxes: two walls, circular DNA, 70S ribosomes, own fission" xmlns="http://www.w3.org/2000/svg">`)
  const labels = ['two walls', 'circular DNA', '70S ribosomes', 'own fission']
  const notes = ['host + guest walls', 'a ring, like bacteria', '50S+30S parts', 'splits on its own']
  for (let i = 0; i < 4; i++) {
    const x = 14 + i * 96
    parts.push(box5b(x, 22, 88, 96, c5b.structure, i % 2 === 0 ? c5b.panel : c5b.panel2, 10))
    parts.push(t5b(x + 44, 46, labels[i], 11.5, c5b.ink, 'middle', 'bold'))
    // icon marks
    if (i === 0) { parts.push(ell5b(x + 44, 76, 30, 18, c5b.amber, 'none', 2)); parts.push(ell5b(x + 44, 76, 20, 11, c5b.amber, 'none', 1.6)) }
    if (i === 1) { parts.push(circ5b(x + 44, 76, 18, c5b.teal, 'none', 2.2)); parts.push(circ5b(x + 44, 76, 4, c5b.teal, c5b.teal, 1)) }
    if (i === 2) { parts.push(box5b(x + 28, 66, 16, 16, c5b.amber, 'none', 4)); parts.push(box5b(x + 48, 70, 12, 12, c5b.amber, 'none', 3)); parts.push(t5b(x + 44, 100, '50S+30S', 9.5, c5b.amber, 'middle')) }
    if (i === 3) { parts.push(circ5b(x + 32, 74, 12, c5b.structure, 'none', 2)); parts.push(circ5b(x + 58, 74, 12, c5b.structure, 'none', 2)); parts.push(arr5b(x + 45, 74, x + 46.5, 74, c5b.orange, 1.8)) }
    parts.push(t5b(x + 44, 136, notes[i], 9.5, c5b.teal, 'middle'))
    parts.push(ln5b(x + 14, 104, x + 74, 104, 1.2, c5b.sep))
  }
  parts.push(t5b(200, 170, 'four classical lines — each one checkable today', 12, c5b.ink, 'middle', 'bold'))
  parts.push(t5b(200, 192, 'each line also predicts what a NON-guest organelle would lack', 10, c5b.teal, 'middle'))
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Fig 3 — the mini phylogeny tree                                     */
/* ------------------------------------------------------------------ */
const cell5BFig3 = (): string => {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 400 250" role="img" aria-label="A small family tree of life: bacteria split into alpha-proteobacteria leading to mitochondria and cyanobacteria leading to chloroplasts, with the eukaryote branch leading to us" xmlns="http://www.w3.org/2000/svg">`)
  // root at bottom center
  parts.push(ln5b(200, 226, 200, 196, 3, c5b.ink))
  parts.push(t5b(200, 240, 'the last common ancestor', 11, c5b.ink, 'middle'))
  // three branches
  parts.push(ln5b(200, 196, 90, 140, 2.2, c5b.amber))
  parts.push(ln5b(200, 196, 200, 140, 2.2, c5b.amber))
  parts.push(ln5b(200, 196, 316, 140, 2.2, c5b.amber))
  parts.push(t5b(90, 132, 'Bacteria', 12, c5b.amber, 'middle', 'bold'))
  parts.push(t5b(200, 132, 'Archaea', 12, c5b.amber, 'middle', 'bold'))
  parts.push(t5b(316, 132, 'Eukarya', 12, c5b.amber, 'middle', 'bold'))
  // bacterial split
  parts.push(ln5b(90, 140, 52, 92, 2, c5b.amber))
  parts.push(ln5b(90, 140, 128, 92, 2, c5b.amber))
  parts.push(t5b(48, 80, 'alpha-', 10.5, c5b.amber, 'middle'))
  parts.push(t5b(48, 94, 'proteobacteria', 10.5, c5b.amber, 'middle'))
  parts.push(t5b(132, 80, 'cyano-', 10.5, c5b.amber, 'middle'))
  parts.push(t5b(132, 94, 'bacteria', 10.5, c5b.amber, 'middle'))
  // arrows into organelles
  parts.push(arr5b(48, 100, 48, 58, c5b.structure, 2.2))
  parts.push(arr5b(132, 100, 132, 58, c5b.structure, 2.2))
  parts.push(box5b(14, 30, 68, 26, c5b.structure, c5b.panel, 8))
  parts.push(t5b(48, 47, 'mitochondrion', 10.5, c5b.ink, 'middle', 'bold'))
  parts.push(box5b(98, 30, 68, 26, c5b.structure, c5b.panel, 8))
  parts.push(t5b(132, 47, 'chloroplast', 10.5, c5b.ink, 'middle', 'bold'))
  // eukarya side note
  parts.push(ln5b(316, 140, 316, 92, 2, c5b.amber))
  parts.push(box5b(282, 60, 68, 26, c5b.amber, c5b.panel2, 8))
  parts.push(t5b(316, 77, 'you, plants', 10.5, c5b.ink, 'middle', 'bold'))
  parts.push(t5b(316, 104, '80S cytoplasm', 10, c5b.teal, 'middle'))
  parts.push(t5b(200, 172, 'the sequences (DNA, rRNA) draw this tree', 11, c5b.tealInk, 'middle', 'bold'))
  parts.push(t5b(200, 188, 'guests sit inside the bacterial branches, not near their hosts', 10, c5b.teal, 'middle'))
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Fig 4 — the twin-drug test                                          */
/* ------------------------------------------------------------------ */
const cell5BFig4 = (): string => {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 400 220" role="img" aria-label="A three by two table: chloramphenicol stops bacterial and organelle ribosomes, cycloheximide stops only the cytoplasmic ribosome" xmlns="http://www.w3.org/2000/svg">`)
  // column headers
  parts.push(t5b(190, 26, 'chloramphenicol', 12, c5b.orange, 'middle', 'bold'))
  parts.push(t5b(320, 26, 'cycloheximide', 12, c5b.tealInk, 'middle', 'bold'))
  // rows
  const rows = [
    { y: 52, label: 'bacterial 70S', c1: true, c2: false },
    { y: 104, label: 'organelle 70S', c1: true, c2: false },
    { y: 156, label: 'cytoplasmic 80S', c1: false, c2: true },
  ]
  for (const r of rows) {
    parts.push(t5b(104, r.y + 5, r.label, 11.5, c5b.ink, 'end', 'bold'))
    // cell 1
    parts.push(box5b(112, r.y - 20, 120, 36, r.c1 ? c5b.red : c5b.structure, r.c1 ? c5b.panel : 'none', 8))
    parts.push(t5b(172, r.y + 5, r.c1 ? 'STOPS' : 'keeps going', 11.5, r.c1 ? c5b.red : c5b.structure, 'middle', 'bold'))
    // cell 2
    parts.push(box5b(252, r.y - 20, 120, 36, r.c2 ? c5b.red : c5b.structure, r.c2 ? c5b.panel : 'none', 8))
    parts.push(t5b(312, r.y + 5, r.c2 ? 'STOPS' : 'keeps going', 11.5, r.c2 ? c5b.red : c5b.structure, 'middle', 'bold'))
  }
  parts.push(ln5b(96, 84, 384, 84, 1.2, c5b.sep))
  parts.push(ln5b(96, 136, 384, 136, 1.2, c5b.sep))
  parts.push(t5b(200, 204, 'verdict: organelle ribosomes behave like bacterial ones', 11, c5b.tealInk, 'middle', 'bold'))
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figures                                                    */
/* ------------------------------------------------------------------ */
const cell5BSol1 = (): string => {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 360 170" role="img" aria-label="Bar comparison: 13 of about 1100 mitochondrial proteins are made from mtDNA, about 1087 come from nuclear genes" xmlns="http://www.w3.org/2000/svg">`)
  // full bar = 1100, kept slice = 13
  const bx = 40, bw = 280, bh = 44, by = 60
  parts.push(box5b(bx, by, bw, bh, c5b.structure, c5b.panel2, 6))
  const kept = bw * 13 / 1100 // ~3.3 px
  parts.push(`<rect x="${r5b(bx)}" y="${r5b(by)}" width="${r5b(Math.max(kept, 6))}" height="${r5b(bh)}" fill="${c5b.orange}" stroke="${c5b.orange}" stroke-width="1.4"/>`)
  parts.push(t5b(bx + 4, by - 10, '13 kept', 11, c5b.orange, 'start', 'bold'))
  parts.push(t5b(bx + 90, by + 26, '~1087 nuclear', 11, c5b.ink, 'start', 'bold'))
  parts.push(t5b(bx + bw / 2, by + 66, '13 of ~1100 = 1.18% kept · 98.82% moved to the nucleus', 11, c5b.tealInk, 'middle'))
  parts.push(t5b(bx + bw / 2, by + 96, 'the ring kept only the 13 respiration-core proteins', 10, c5b.teal, 'middle'))
  parts.push(`</svg>`)
  return parts.join('')
}

const cell5BSol2 = (): string => {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 360 150" role="img" aria-label="Fission ladder: one organelle doubles three times to eight" xmlns="http://www.w3.org/2000/svg">`)
  const gens = [1, 2, 4, 8]
  for (let g = 0; g < 4; g++) {
    const cx = 40 + g * 92
    const n = gens[g]
    for (let k = 0; k < n; k++) {
      const row = Math.floor(k / 4)
      const col = k % 4
      const ox = cx - Math.min(n, 4) * 11 + col * 22 + 11
      const oy = 78 + row * 22 - (row === 1 && n === 8 ? 0 : 0)
      parts.push(ell5b(ox, oy, 8, 6.5, c5b.amber, c5b.panel, 1.8))
    }
    parts.push(t5b(cx, 40, String(n), 13, c5b.ink, 'middle', 'bold'))
    if (g < 3) parts.push(arr5b(cx + 26, 78, cx + 62, 78, c5b.orange, 1.8))
  }
  parts.push(t5b(180, 122, 'binary fission: 1 makes 2 makes 4 makes 8', 11, c5b.tealInk, 'middle', 'bold'))
  parts.push(t5b(180, 140, 'no nuclear division involved — the guest splits like a bacterium', 10, c5b.teal, 'middle'))
  parts.push(`</svg>`)
  return parts.join('')
}

const cell5BSol3 = (): string => {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 360 170" role="img" aria-label="Secondary endosymbiosis: the two guest walls plus two new host walls make four membranes" xmlns="http://www.w3.org/2000/svg">`)
  const cx = 130, cy = 84
  parts.push(ell5b(cx, cy, 92, 56, c5b.structure, 'none', 2.6))
  parts.push(t5b(cx, cy - 66, 'new host bubble 1', 10.5, c5b.structure, 'middle'))
  parts.push(ell5b(cx, cy, 78, 46, c5b.teal, 'none', 2.4))
  parts.push(t5b(cx + 108, cy - 44, 'new host bubble 2', 10.5, c5b.teal, 'start'))
  parts.push(ell5b(cx, cy, 62, 36, c5b.amber, 'none', 2.2))
  parts.push(t5b(cx + 108, cy - 20, 'guest wall (inner)', 10.5, c5b.amber, 'start'))
  parts.push(ell5b(cx, cy, 48, 26, c5b.orange, 'none', 2))
  parts.push(t5b(cx + 108, cy + 4, 'food bubble (outer)', 10.5, c5b.orange, 'start'))
  parts.push(circ5b(cx - 18, cy, 10, c5b.teal, c5b.white, 2))
  parts.push(t5b(cx - 18, cy + 24, 'the alga inside', 10, c5b.teal, 'middle'))
  parts.push(t5b(180, 148, '2 guest walls + 2 new host walls = 4 membranes', 11, c5b.tealInk, 'middle', 'bold'))
  parts.push(`</svg>`)
  return parts.join('')
}

export const lessonCell5B: Lesson = {
  id: 'cell-the-endosymbiotic-evidence',
  number: '5.2',
  title: 'The Endosymbiotic Evidence',
  prerequisites: ['cell-the-two-power-plants', 'cell-the-nucleoid-and-the-ribosomes'],
  concepts: ['endosymbiosis', 'symbiogenesis', 'alpha-proteobacteria', 'cyanobacteria', 'binary fission', 'gene transfer', 'Margulis'],
  objectives: [
    'Tell the endosymbiosis story in your own words, with both dates (1905, 1967) and both authors',
    'Name the four classical evidence lines and say what rival story each one rules out',
    'Run the twin-drug test on paper and read its verdict about organelle ribosomes',
    'Compute the 13-of-~1100 gene-transfer census and say what it implies',
    'Explain secondary endosymbiosis with the 2 + 2 = 4 membrane arithmetic',
  ],
  sources: ['openstax-bio2e-ch7-respiration', 'margulis-1967', 'ncert11-cell'],
  blocks: [
    { kind: 'heading', text: 'The Meal That Stayed' },
    { kind: 'para', text: 'Imagine a dinner guest who never leaves. He walks in, the host wraps him in a blanket, and then — instead of eating him — the host keeps him warm for a billion years. The guest pays rent by making energy. That is the story this lesson tells, and it is true.' },
    { kind: 'para', text: 'The idea has a name. It is **endosymbiosis**. The word means "living together, with one partner inside the other". The guest lives inside the host, and both keep living. In five-year-old words: two little creatures become one team, and the one that moved in never moves out.' },
    { kind: 'para', text: 'Lesson 5.1 showed that mitochondria and chloroplasts carry four strange features: two walls each, their own circular DNA, their own 70S-type ribosomes, and the habit of splitting by fission. Why would a cell build its power plants that way? The answer is simple. The power plants were never built by the cell at all. They moved in from outside.' },
    { kind: 'para', text: 'Who said it first? **Konstantin Mereschkowsky** proposed the idea in 1905. He called it *symbiogenesis* — making new living things out of partners joining. The idea slept for decades. Then **Lynn Margulis** brought it back in 1967 with a paper titled "On the origin of mitosing cells", printed in the Journal of Theoretical Biology. Today her paper is one of the most celebrated in all of biology.' },
    { kind: 'para', text: 'Which guests moved in? Lesson 5.1 leaves a fingerprint. The mitochondrion came from a small bacterium of the group **alpha-proteobacteria**. The chloroplast came from a **cyanobacterium** — the kind of bacterium that already knew how to catch sunlight. Everything else in this lesson is the evidence trail for those two claims.' },
    { kind: 'table', caption: 'The ancestry register: the free-living guest, the organelle it became, and the job it still runs today', head: ['the guest (free-living)', 'the organelle it became', 'the job it kept', 'the shared craft it kept'], rows: [
      ['an alpha-proteobacterium', 'the mitochondrion', 'the respiration ledger of 5.1', 'two walls, a ring, 70S-type ribosomes, fission'],
      ['a cyanobacterium', 'the chloroplast', 'the photosynthesis craft of 5.1', 'two walls, a ring (the plastome), 70S ribosomes, fission'],
    ] },
    { kind: 'para', text: 'Notice the asymmetry in that table. Both guests kept the SAME four pieces of craft — walls, ring, ribosomes, fission. But each kept a different JOB: one burns sugar, one catches light. The theory explains both the sameness (shared ancestry of the habit) and the difference (different guests, different trades). One story, two careers — that is what a good theory buys you.' },
    { kind: 'para', text: 'There is also a size memory. A free-living alpha-proteobacterium is about the size of a mitochondrion; a cyanobacterium is about the size of a chloroplast. The guests never had to shrink to fit — they were already the right size for the job. Only their gene lists shrank, and section 5 counts exactly how far.' },
    { kind: 'para', text: 'And the host had a motive. Early Earth\u2019s atmosphere changed — oxygen rose — and a cell that could hand its most dangerous chemistry to a specialist survived better. The guest profits from a steady food supply; the host profits from a professional energy department. Neither planned it. Meals that did not get digested simply outlasted meals that did. Selection did the rest, as it always does.' },
    { kind: 'figure', caption: 'The engulfment story in four panels: a free bacterium, the host bubble wrapping it, the guest staying, and the two-walled organelle that remains.', svg: cell5BFig1() },
    { kind: 'table', caption: 'The four classical evidence lines, what each one observes, and the rival story each one rules out', head: ['evidence line', 'what you observe', 'what a home-built bag would look like', 'verdict'], rows: [
      ['two membranes', 'an envelope of exactly 2 walls', 'one membrane, like every other internal bag', 'the guest came wrapped'],
      ['own circular DNA', 'a naked ring, no histones', 'no DNA of its own; nuclear control only', 'the guest kept its passport'],
      ['70S-type ribosomes', '50S + 30S subunits, drug-sensitive to chloramphenicol', '80S factories like the cytoplasm\u2019s', 'the guest kept its accent'],
      ['binary fission', 'organelles split on their own schedule', 'hand-built copies only at cell division', 'the guest kept its habit'],
      ['sequences', 'organelle genes nest inside bacterial groups', 'genes beside their host\u2019s own', 'the confession in writing'],
    ] },
    { kind: 'para', text: 'Read that table top to bottom and you are reading the whole lesson. Every row is one courtroom exhibit. No single row convicts alone — a skeptic can twist any one of them. But five rows pointing the same way leave no honest alternative. That is how strong circumstantial evidence works.' },
    { kind: 'para', text: 'A useful rule of thumb for exams: the double membrane is the LINE you can draw, the circular DNA is the LINE you can extract, the 70S ribosomes are the LINE you can drug, and the fission is the LINE you can film. Four senses, four independent confirmations. Then the sequences go beyond senses — they read the history directly.' },

    { kind: 'heading', text: 'Evidence Line 1: The Double Wall' },
    { kind: 'para', text: 'Here is the first clue, and you can see it with a good microscope. A mitochondrion wears TWO membranes. A chloroplast wears two as well. Most other bags inside a cell wear only one. Why two? The theory answers before you even ask.' },
    { kind: 'para', text: 'The guest arrived wearing its own bacterial wall. That wall became the **inner membrane**. The host swallowed it the ordinary way — by wrapping it in a bubble of host membrane, the same bubble every meal travels in. That bubble became the **outer membrane**. Two walls, each with its own biography.' },
    { kind: 'callout', tone: 'definition', title: 'Endosymbiosis', text: 'Endosymbiosis is said to occur when one organism lives inside another and both benefit. In five-year-old words: a lodger moves in, pays rent, and stays forever — and after a very long time the lodger is no longer a lodger but a part of the house.' },
    { kind: 'para', text: 'The double wall is a prediction machine. If organelles had grown inside the cell from scratch, they should wear one membrane, like every other internal bag. Two membranes is exactly what an engulfed guest leaves behind. The count matches the story — 1 bubble + 1 guest wall = 2 walls.' },
    { kind: 'para', text: 'You can also run the count in reverse. Take any organelle you have never met before and count its walls. One membrane: it grew inside the cell, like the ER\u2019s bags and the Golgi\u2019s cisternae from chapter 4. Two membranes: suspect a guest. The wall count is a passport scanner — no genes required, just arithmetic.' },
    { kind: 'para', text: 'The inner wall also keeps its bacterial chemistry to this day. Cardiolipin — a double fatty-acid lipid — sits richly in bacterial membranes, and the mitochondrial inner membrane carries cardiolipin too, nowhere else so plentiful in your cells. Even the membrane\u2019s lipids remember the ancestry. (The electrons of lesson 5.1\u2019s ledger run on exactly that inner membrane — the guest\u2019s old surface became the cell\u2019s power line.)', },
    { kind: 'para', text: 'And the wall count survives in the strangest corners of life. Some deep-sea archaea carry bacteria-like guests; every green alga\u2019s chloroplast wears the same two walls; even the four-walled plastids of section 5 build on the same two-wall core. The prediction, made in 1967 from paper and thought, still lands in every new microscope image today.', },
    { kind: 'figure', caption: 'The four classical evidence lines at a glance: two walls, circular DNA, 70S-type ribosomes, and fission that ignores the nucleus.', svg: cell5BFig2() },

    { kind: 'heading', text: 'Evidence Lines 2 and 3: The Own DNA and the 70S Ribosomes' },
    { kind: 'para', text: 'Line 2: both organelles carry their own DNA, and the shape is wrong for a eukaryote. Your chromosomes are long straight rods dressed in histone proteins. The organelle genomes are circles — little rings, naked and tidy, exactly the style bacteria use. Lesson 5.4 will read the human ring: 16,569 base pairs long.' },
    { kind: 'para', text: 'The ring is not a decoration. It is read every day: transcribed into RNA, translated on the organelle\u2019s OWN ribosomes, right there inside the organelle. That closed loop — ring to RNA to protein, all under one membrane — is a tiny bacterium\u2019s routine still running. A home-built bag would have no ring to read, no factory to run, no loop to close.' },
    { kind: 'para', text: 'The replication story closes the loop even tighter. When the organelle divides, its ring is copied first — copied BY machinery the organelle carries, at a rate the nucleus does not set. Bacteria copy their rings the same way before splitting. Same bookkeeping, same order of operations: copy, then split. The habit runs deep.' },
    { kind: 'para', text: 'Line 3: the organelles build their own protein factories, and the factories have a bacterial accent. Every ribosome gets a sedimentation score in Svedberg units. Ribosomes in bacteria and in chloroplasts score 70S, built from a 50S and a 30S part. Your cytoplasmic ribosomes score 80S, built from a 60S and a 40S part.' },
    { kind: 'callout', tone: 'warn', title: 'The S Trap', text: 'Svedberg units do NOT add. The 70S particle is 50S + 30S, although 50 + 30 = 80. The 80S particle is 60S + 40S, although 60 + 40 = 100. The S score measures how fast a particle sinks in a spin, not its size in pieces — bigger and lumpier sink differently, so the arithmetic never adds up.' },
    { kind: 'para', text: 'The twin-drug test turns this accent into an experiment. **Chloramphenicol** jams the 70S-type ribosomes — bacterial AND organelle — and leaves the 80S cytoplasmic ones working. **Cycloheximide** does the opposite: it jams the 80S cytoplasmic ribosomes and leaves organelles alone. Two drugs, two verdicts, one conclusion. The organelle ribosomes sit in the bacterial class.' },
    { kind: 'para', text: 'Now watch what the test predicts for the WHOLE cell. Dose a cell with chloramphenicol and the organelles stop making their 13 core proteins — respiration and photosynthesis sag, even though every cytoplasmic factory still runs. Dose it with cycloheximide and the cytoplasm\u2019s protein line stops — including the ~98.82% of organelle proteins that are imported. The two drugs slice the cell\u2019s chemistry exactly along the guest-host seam. Few experiments draw the theory\u2019s boundary so cleanly.' },
    { kind: 'para', text: 'One honest refinement keeps the register exact. Animal mitochondrial ribosomes are small enough that they sediment near 55S — their parts are a 39S and a 28S piece. Biologists still file them as 70S-TYPE, because the architecture, the parts and the drug behavior follow the bacterial design. For exams, chloroplast ribosomes are a clean 70S; the mitochondrial ones carry the refinement.' },
    { kind: 'para', text: 'The refinement also explains why the twin-drug verdict reads ORGANELLE ribosomes as a class, not as one sedimentation number. Chloramphenicol\u2019s grip depends on the binding site\u2019s shape, which both 70S and 55S-type factories share. Drugs test architecture; ultracentrifuges test density. The two instruments agree here — and when two independent instruments agree, the finding is solid.', },
    { kind: 'para', text: 'Why does the refinement not break the argument? Because the CLASS is what the evidence reads. A ribosome\u2019s S score shifts with details, but its protein inventory, its RNA family and its drug response are inherited in bulk. The organelle ribosomes\u2019 inventory matches the bacterial inventory the way a handwriting matches a hand — small size changes do not change the hand that wrote it.' },
    { kind: 'figure', caption: 'The twin-drug test: chloramphenicol stops bacterial and organelle ribosomes, cycloheximide stops only the cytoplasmic 80S ones.', svg: cell5BFig4() },
    { kind: 'derivation', title: 'Why S cannot be additive', statement: 'Sedimentation coefficients measure sink speed, not size, so subunit scores never add to the particle score.', steps: [
      { label: 'What S measures', explanation: 'S is a sinking rate in an ultracentrifuge. A particle\u2019s rate depends on its mass AND its drag — shape and compactness matter as much as weight.' },
      { label: 'Join two subunits', explanation: 'When the 50S and the 30S join, the total mass adds — but the joined particle is compact, so its drag does NOT add.' },
      { label: 'The trap lands', explanation: '50 + 30 = 80 on paper, yet the joined particle sinks at 70S. Likewise 60 + 40 = 100 on paper while the particle sinks at 80S.' },
      { label: 'The lesson', explanation: 'S scores identify particles, like names — the 70S particle IS the 50S-plus-30S particle. Never add S values; memorize the pairs.' },
    ], result: '$50S + 30S \\to 70S$ and $60S + 40S \\to 80S$ — S is a rate, not an amount.' },

    { kind: 'heading', text: 'Evidence Line 4: They Divide on Their Own' },
    { kind: 'para', text: 'Watch a cell divide. The nucleus copies itself and splits first, in the careful ceremony of mitosis. The organelles do not wait for the ceremony. They copy their own DNA and split whenever they grow big enough — the plain bacterial habit called **binary fission**. In five-year-old words: the power plants are not built by the factory. Each power plant makes its own copy, all by itself.' },
    { kind: 'para', text: 'The count runs like this. One organelle grows and splits into 2. Each of those splits again: 4. Again: 8. Three doublings, eight descendants, and the nucleus never directed a single step. Mitochondria even vary their numbers freely — a liver cell runs 1000 to 2000 of them, and each manages its own census.' },
    { kind: 'para', text: 'This line quietly kills the rival idea that the cell once "annexed" its own membrane. An annexed bag would be built by the cell, handed down by the nucleus, and divided only when the cell divides. The organelles refuse all three. They keep their own schedule, their own DNA, their own splitting — the independent streak of a bacterium.' },
    { kind: 'para', text: 'The independence is practical, not just philosophical. Run a cell\u2019s nuclear division into misbehavior and its mitochondria keep humming — copying rings, splitting, fueling the cell. Block the organelle\u2019s own ring transcription and the factory stalls, even with the nucleus perfectly healthy. Two factories, two controls, and the guest\u2019s factory never surrendered its switch.' },
    { kind: 'example', title: 'Two mitochondria in a cell each double twice. Count the organelles and the rings (2-10 per organelle).', steps: [
      'Sol. Start with 2 organelles; each doubles twice.',
      'Now, after two doublings each organelle is 4: $2 \times 4 = 8$ organelles.',
      'So, the rings: each organelle holds 2-10, so the cell holds $8 \times 2 = 16$ up to $8 \times 10 = 80$ rings.',
      'Hence, 8 organelles carrying 16-80 rings — all without a word from the nucleus.',
    ], answer: '8 organelles, 16-80 rings — fission is the organelles\u2019 own arithmetic.' },
    { kind: 'para', text: 'Filming fission settled one last doubt. A dividing bacterium pinches in the middle; a dividing mitochondrion pinches in the middle too, using related division machinery. The same squeeze, the same family of proteins, the same pinch — filmed in living cells. Behavior matches biography once again.' },
    { kind: 'example', title: 'A cell carries 2000 mitochondria. Over one generation each doubles by fission. Count the population and say what the nucleus contributed.', steps: [
      'Sol. Fission doubles: $2000 \times 2 = 4000$.',
      'Now, the nucleus contributed the imported proteins (98.82% of each organelle\u2019s parts).',
      'So, but the SPLITTING decision — when, where, how many — was made by the organelles themselves.',
      'Hence, 4000 organelles, one nucleus-built parts supply, one organelle-run census.',
    ], answer: '4000 organelles — nucleus-built parts, organelle-run division.' },

    { kind: 'heading', text: 'The Strongest Line Today: The Sequences Say So' },
    { kind: 'para', text: 'The four classical lines were hints. The modern proof is reading the guest\u2019s letters. Every gene carries a history, and DNA sequences can be compared letter by letter. When biologists lined up organelle genes against the great bacterial families, the answer was not close. Mitochondrial genes nest inside the **alpha-proteobacteria**. Plastid genes nest inside the **cyanobacteria**. The guests kept their family names.' },
    { kind: 'example', title: 'How many genes did the guest keep after a billion years?', steps: [
      'Sol. Take the human mitochondrion. Its ring carries 13 protein genes.',
      'Now, the mitochondrion needs about 1100 different proteins to run.',
      'So, the kept share is 13 out of ~1100: $13 \\div 1100 \\approx 0.0118$ — about 1.18%.',
      'Hence, about 98.82% of the organelle\u2019s proteins are now built from NUCLEAR genes, made on cytoplasmic ribosomes, and shipped in.',
    ], answer: 'Only 13 of ~1100 proteins — 1.18% — stay on the organelle ring; the other 98.82% moved to the nucleus.' },
    { kind: 'figure', caption: 'The gene-transfer census: of the ~1100 proteins a mitochondrion needs, only 13 (1.18%) are still coded on the ring; 98.82% are nuclear.', svg: cell5BSol1() },
    { kind: 'para', text: 'That census is the signature of **endosymbiotic gene transfer**. Over ages, most of the guest\u2019s genes hopped into the host nucleus, and the guest shrank to a specialized workshop. The ring kept only the core: 13 proteins that run the respiration chain, plus the 22 transfer RNAs and 2 ribosomal RNAs that read them. Why keep those? The next paragraph gives the engineering answer.' },
    { kind: 'example', title: 'A quick sanity check on the census arithmetic: 13 of ~1100 kept — what fraction and what remainder?', steps: [
      'Sol. The kept share: $13 \div 1100 \approx 0.0118$.',
      'Now, convert to percent: about 1.18%.',
      'So, the moved remainder: $100 - 1.18 = 98.82$% — roughly 1087 proteins.',
      'Hence, one in about 85 proteins stayed on the ring; 84 in every 85 are imports.',
    ], answer: 'About 1.18% kept (13 proteins); ~98.82% — roughly 1087 — are nuclear imports.' },
    { kind: 'para', text: 'How do imports actually arrive? The nuclear genes are read on cytoplasmic ribosomes, and each finished protein carries a little address tag. Receptors on the organelle\u2019s surface read the tag, and the protein is threaded through both membranes to its workplace. The address tags themselves are the census written in proteins: the house keeps a mailing list for its old tenant\u2019s duties.' },
    { kind: 'para', text: 'The import machinery is itself a museum piece. The threading channels in the two membranes work as a matched pair — one gripping from outside, one pulling from inside — and their bacterial cousins do the same job in free bacteria today. Even the doorway remembers which side built it: the outer channel matches the host\u2019s bubble-tools, the inner one matches the guest\u2019s own secretion kit. Two doorframes, two biographies, one doorway.' },
    { kind: 'para', text: 'The kept 13 are the deep heart of the electron chain — greedy, hydrophobic proteins that must sit in the membrane where the energy flows. Shipping them in from outside is slow and risky; building them on the spot is safe. Local control of the core, with the rest imported: a power station keeping its control room on site. (And the transfer itself went one way: the nucleus can rebuild most anything, but the small ring never got the genes back.)' },
    { kind: 'para', text: 'The theory even predicts family reunions. In some algae, a eukaryote swallowed a green alga — a whole guest with a guest inside. Count the walls: the alga\u2019s own two plastid membranes, plus the two new host bubbles = 4 membranes. That is **secondary endosymbiosis**, and the four-membrane plastids of euglenoids match the count exactly.' },
    { kind: 'figure', caption: 'The mini tree of life: organelle genes sit inside the bacterial branches — mitochondria with alpha-proteobacteria, chloroplasts with cyanobacteria.', svg: cell5BFig3() },
    { kind: 'callout', tone: 'insight', title: 'Why the Census Settles It', text: 'Structures can be debated; a census can only be counted. Thirteen protein genes on a 16,569 bp ring, ~1100 proteins imported — those numbers came from sequencing machines, not from interpretation. When the counting and the story agree this closely, the argument moves from "likely" to "settled".' },
    { kind: 'para', text: 'The tree also dates the guests. Sequence differences accumulate like a slow clock, and the mitochondrial branch\u2019s depth puts the engulfment in the deep past of complex life — before there were plants, animals or fungi. Every cell of every plant, animal and fungus you have ever seen is a descendant of that first partnership. Your own warmth is the guest\u2019s rent, still being paid.' },
    { kind: 'para', text: 'Secondary endosymbiosis shows the story is STILL moving. Somewhere in the algae\u2019s past, a eukaryote swallowed a green alga and kept it — the 2 + 2 = 4 membrane count that euglenoids still carry. The same engulfment logic, run a second time, with a guest that was itself already a partnership. The theory does not just explain the past; it keeps predicting new corners of the present.' },

    { kind: 'heading', text: 'Closing: How Strong Is the Case?' },
    { kind: 'para', text: 'Courtroom style, line by line. The double wall: structural, simple, decisive against any home-grown bag. The own circular DNA: a guest\u2019s passport, still carried. The 70S-type ribosomes with the twin-drug verdict: a chemical fingerprint. The independent fission: behavioral evidence, visible in any culture today. And the sequences: the confession, in writing, letter by letter.' },
    { kind: 'para', text: 'But the strongest practical argument for a student is this: the theory SAVES memory. Instead of memorizing that organelles have two walls, a ring, 70S-type ribosomes and fission as four unrelated facts, you memorize ONE event — the engulfment — and derive all four. The walls are the meal\u2019s wrapping. The ring is the guest\u2019s genome. The ribosomes are the guest\u2019s factories. The fission is the guest\u2019s habit. Four facts, one cause, zero extra memorization.' },
    { kind: 'para', text: 'The theory also earns honesty points. It predicted four-membrane plastids before microscopes found them. It survived its early resistance — in 1967 many journals and reviewers waved the paper away, and Margulis spent years pressing the case. The register stays plain: the paper appeared in the Journal of Theoretical Biology in 1967, and the idea is textbook consensus today.' },
    { kind: 'para', text: 'A closing physics note ties the guest to your own body heat. Lesson 5.1\u2019s ledger ends in ATP because the guest\u2019s electron chain pumps protons and the spinning ATP synthase harvests them. Every calorie your cells burn passes through that ancient bacterial machinery. The endosymbiotic theory is not just history. It is the operating manual of the warm machine you are reading this with.' },
    { kind: 'callout', tone: 'historical', title: 'A Long Paper Trail', text: 'Mereschkowsky (1905) named the dream: symbiogenesis. Margulis (1967) gave it data and nerve: "On the origin of mitosing cells". Between them the idea was called crazy; after the sequence era it was called obvious. Science\u2019s slowest speed limit is surprise.' },
    { kind: 'para', text: 'One small caveat keeps the historians honest. Organelle genetic codes drifted slightly from the standard code — some mitochondrial systems read the stop word UGA as "tryptophan" instead. That sounds like trouble for the theory, and it is not: a billion years of separate editing bends a code a little, and the bent code still sits inside the bacterial family of codes. Deviation is drift, not exile.' },
    { kind: 'list', marker: 'roman', items: [
      'Two membranes: the engulfment bubble plus the guest\u2019s own wall — 1 + 1 = 2.',
      'Own circular DNA: a bacterial ring, 16,569 bp in our mitochondria, read in lesson 5.4.',
      '70S-type ribosomes: the twin-drug test files them with the bacteria.',
      'Binary fission: 1, 2, 4, 8 — organelles split on their own schedule.',
      'Sequences: organelle genes nest inside alpha-proteobacteria and cyanobacteria.',
    ] },
    { kind: 'para', text: 'One more exam-shaped gift hides in the evidence list: the lines come in PAIRS of different kinds. Two are structural (the walls, the DNA shape), one is chemical (the drug test), one is behavioral (the fission), and one is textual (the sequences). A question can attack any single kind, but the five kinds together cannot all be wrong the same way. Learn the KINDS and you can reconstruct the list even under exam stress.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) structural lines: count the walls (2), inspect the ring (circular).',
      '(ii) the chemical line: run the twin-drug test (chloramphenicol stops the organelle factory).',
      '(iii) the behavioral line: film the fission (splitting independent of mitosis).',
      '(iv) the textual line: read the sequences (the guests nest inside bacterial branches).',
      '(v) the census line: count the kept genes (13 of ~1100 — 1.18% retained).',
    ] },
    { kind: 'para', text: 'Examiners rarely ask the theory as a single fact; they ask its EDGES. Which line is strongest (the sequences)? Which number is the trap (S addition)? Which prediction held after 1967 (the four-membrane secondary plastids)? Which honesty note belongs in a full answer (the 55S refinement, the code drift)? Hold the edges and every variant question lands on ground you already own.' },
    { kind: 'para', text: 'One edge deserves its own sentence: the theory explains WHY cells keep any organelles at all rather than dumping everything into the nucleus. Speed and safety. A power station cannot wait for parts to be shipped in from a central warehouse during a surge; and the hydrophobic core proteins jam if made far away and floated across a crowded cell. The ring is not a leftover. It is the organelle\u2019s own on-site workshop, kept because the physics of membranes demands it.' },
    { kind: 'para', text: 'Lesson 5.4 will show the ring\u2019s exact inventory — 13 + 22 + 2 = 37 genes on 16,569 bp — and lesson 5.3 will show the plastid\u2019s bigger keepsake, ~120 genes on 120-160 kb. The gene-transfer census is not one number. It is a SLIDER between two organelles, and the slider\u2019s position tells each guest\u2019s story: how far each one let its genes move house.', },
    { kind: 'callout', tone: 'warn', title: 'The Two Classic Traps', text: 'Trap one: "organelles have 70S ribosomes because they ARE bacteria" — no; they are ORGANELLES with 70S-TYPE ribosomes, the reduced descendants of bacteria, most of whose genes moved to the nucleus (98.82% in us). Trap two: "S values add" — they never do; 50S + 30S sediments as 70S. Both traps die the moment you hold the census and the pairs, not the folklore.' },
    { kind: 'para', text: 'And the story continues to teach humility about definitions. The mitochondrion is an organelle today, a bacterium by ancestry, and a dependant by genetics — one entity wearing three labels. Biology\u2019s boundaries are historical, not architectural: what a thing IS includes what it WAS. The two power plants of lesson 5.1 are, in the strictest sense, two ancient partnerships still running their oldest contract.' },
    { kind: 'para', text: 'A last exam-craft note: when a question hands you a novel organelle description — say, a four-membrane plastid in an obscure alga — do not panic. Run the wall count, the ring check, the ribosome class and the fission habit. If the walls exceed the guest\u2019s two, look for secondary engulfment (2 + 2 = 4). Every unfamiliar organelle story in exams is one of this lesson\u2019s five lines wearing a costume.', },
    { kind: 'terms', items: [
      { term: 'endosymbiosis', def: 'One organism living inside another with both benefiting; the origin theory for mitochondria and chloroplasts.' },
      { term: 'symbiogenesis', def: 'Mereschkowsky\u2019s 1905 name for making new life-forms out of joined partners.' },
      { term: 'alpha-proteobacteria', def: 'The bacterial group whose descendants became mitochondria.' },
      { term: 'cyanobacteria', def: 'The sunlight-catching bacteria whose descendants became chloroplasts.' },
      { term: 'binary fission', def: 'Splitting into two equal parts, the bacterial way; organelles do it on their own.' },
      { term: 'endosymbiotic gene transfer', def: 'The slow move of guest genes into the host nucleus — 98.82% of mitochondrial proteins now come from nuclear genes.' },
      { term: 'secondary endosymbiosis', def: 'A eukaryote engulfing another eukaryote, leaving 2 + 2 = 4 membranes around a plastid.' },
      { term: 'food vacuole', def: 'The host membrane bubble that wraps a swallowed cell — the future outer membrane.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'Exam Corner', text: 'NEET asks the evidence lines directly (membranes, circular DNA, 70S ribosomes, fission). IBO and AP Biology ask the sequence tree and the 4-membrane secondary plastids. MCAT frames the twin-drug test as experimental design. The S-not-additive trap (50S + 30S = 70S) is a favorite distractor — memorize the pair, not the sum.' },

    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'State the endosymbiotic theory in one sentence, and give the two dates with the two names that carried it.',
          solution: [
            'Sol. The theory says mitochondria and chloroplasts began as free bacteria that moved inside a host cell and stayed.',
            'Now, name the first claim: Mereschkowsky proposed symbiogenesis in 1905.',
            'So, name the proof era: Margulis published "On the origin of mitosing cells" in 1967, in the Journal of Theoretical Biology.',
            'Hence, one sentence, two dates: 1905 the dream, 1967 the evidence.',
          ],
          answer: 'Mitochondria and chloroplasts are descended from bacteria taken inside a host cell — Mereschkowsky 1905, Margulis 1967.',
        },
        {
          q: 'Which bacterial group became the mitochondrion, and which became the chloroplast?',
          solution: [
            'Sol. The sequence evidence sorts the guests by family.',
            'Now, the mitochondrion\u2019s genes nest with the alpha-proteobacteria.',
            'So, the chloroplast\u2019s genes nest with the cyanobacteria — the sunlight harvesters.',
            'Hence, the two ancestries are fixed: alpha-proteobacteria to mitochondrion, cyanobacteria to chloroplast.',
          ],
          answer: 'Mitochondrion from alpha-proteobacteria; chloroplast from cyanobacteria.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Explain the double-wall logic: where did each of the two membranes come from?',
          solution: [
            'Sol. Follow the guest\u2019s arrival.',
            'Now, the guest arrived wearing its own bacterial wall — that becomes the inner membrane.',
            'So, the host wrapped it in a food-vacuole bubble — that bubble becomes the outer membrane.',
            'Hence, inner = the guest\u2019s own wall, outer = the host\u2019s bubble: 1 + 1 = 2 membranes.',
          ],
          answer: 'The inner membrane was the guest bacterium\u2019s own; the outer is the host\u2019s engulfment bubble.',
        },
        {
          q: 'Name the subunit pairs of the 70S and the 80S ribosomes, and give the sedimentation trap in both cases.',
          solution: [
            'Sol. Bacterial and organelle ribosomes are 70S particles made of a 50S and a 30S subunit.',
            'Now, the cytoplasmic eukaryotic ribosome is an 80S particle made of a 60S and a 40S subunit.',
            'So, the trap: S is not additive — 50 + 30 = 80, yet the particle is 70S; 60 + 40 = 100, yet the particle is 80S.',
            'Hence, memorize the pairs (50S+30S → 70S; 60S+40S → 80S), never the sum.',
          ],
          answer: '70S = 50S + 30S; 80S = 60S + 40S; S is not additive (50+30=80 but 70S; 60+40=100 but 80S).',
        },
        {
          q: 'In the twin-drug test, which antibiotic stops organelle ribosomes, and what does that verdict prove?',
          solution: [
            'Sol. Chloramphenicol jams the 70S-class ribosomes.',
            'Now, organelle ribosomes are 70S-type, so chloramphenicol stops them; cycloheximide, the 80S-specific drug, does not.',
            'So, the drug sensitivity matches the bacterial class exactly.',
            'Hence, organelle ribosomes behave like bacterial ribosomes — a chemical fingerprint of ancestry.',
          ],
          answer: 'Chloramphenicol stops organelle ribosomes — they are 70S-type, in the bacterial class.',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Compute the gene-transfer census: what fraction of the mitochondrion\u2019s ~1100 proteins is still coded on its own ring?',
          figures: [{ caption: 'The 13-of-~1100 bar: the kept slice (1.18%) against the nuclear remainder (98.82%).', svg: cell5BSol1() }],
          solution: [
            'Sol. The ring keeps 13 protein genes; the organelle needs ~1100 proteins.',
            'Now, divide: $13 \\div 1100 = 0.011818...$',
            'So, as a percent, 1.18% stays on the ring.',
            'Hence, 100 − 1.18 = 98.82% of the proteins are nuclear-encoded today.',
          ],
          answer: '13 of ~1100 = 1.18% kept; 98.82% moved to the nucleus.',
        },
        {
          q: 'One organelle doubles by fission once per generation. How many organelles after 3 doublings?',
          figures: [{ caption: 'The fission ladder: 1, 2, 4, 8 over three doublings.', svg: cell5BSol2() }],
          solution: [
            'Sol. Binary fission doubles the count each generation.',
            'Now, start at 1: after one doubling $1 \\times 2 = 2$.',
            'So, after three doublings $2^3 = 8$.',
            'Hence, eight organelles — and the nucleus directed none of it.',
          ],
          answer: '2³ = 8 organelles after three doublings.',
        },
        {
          q: 'Classify the DNA shapes: bacterial chromosome, human mtDNA, human nuclear DNA.',
          solution: [
            'Sol. The bacterial chromosome is a closed circle.',
            'Now, mtDNA keeps the bacterial style: also circular, 16,569 bp, essentially histone-free.',
            'So, nuclear DNA is the eukaryote style: linear rods dressed in histones.',
            'Hence, circular, circular, linear — the ring is the guest\u2019s passport.',
          ],
          answer: 'Bacterial circular; mtDNA circular; nuclear DNA linear.',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'A mother of 4 children — how many of her children carry her mtDNA, and how many carry their father\u2019s? (The door into lesson 5.4.)',
          solution: [
            'Sol. Mitochondria ride in the egg\u2019s cytoplasm.',
            'Now, the father\u2019s sperm contributes almost no cytoplasm, so his mtDNA contributes 0.',
            'So, all 4 children carry the mother\u2019s mtDNA; 0 carry the father\u2019s.',
            'Hence, 4 carriers from her, 0 from him — the maternal law previewed.',
          ],
          answer: '4 children carry the mother\u2019s mtDNA; the father contributes 0.',
        },
        {
          q: 'Count the membranes around the plastid of a euglenoid (secondary endosymbiosis), showing the arithmetic.',
          figures: [{ caption: 'Four nested walls: 2 guest membranes + 2 new host bubbles = 4.', svg: cell5BSol3() }],
          solution: [
            'Sol. A primary plastid wears 2 membranes (guest wall + first bubble).',
            'Now, a eukaryote swallows the whole alga — two NEW bubbles wrap it.',
            'So, the total is $2 + 2 = 4$ membranes.',
            'Hence, euglenoid plastids carry exactly 4 membranes — the theory\u2019s own prediction, confirmed.',
          ],
          answer: '2 + 2 = 4 membranes around a secondary plastid.',
        },
        {
          q: 'Why is sequence similarity considered the strongest line of evidence, stronger than any single structural clue?',
          solution: [
            'Sol. Structures can be built twice by coincidence; histories cannot.',
            'Now, a DNA sequence is a long historical record — thousands of letters of it.',
            'So, matching thousands of letters in the same order leaves accidental agreement effectively impossible.',
            'Hence, the sequences encode ancestry directly, so they outrank every one-line clue.',
          ],
          answer: 'Sequences are long historical records — accidental matches are effectively impossible.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Derive the double-wall prediction from the engulfment model, and show that chloroplasts satisfy it too.',
          solution: [
            'Sol. Model the meal: the host wraps the guest in one bubble of host membrane.',
            'Now, add the guest\u2019s own wall: 1 bubble + 1 guest wall = 2 membranes.',
            'So, both guests were engulfed the same way, so both organelles must show 2 membranes.',
            'Hence, chloroplasts wear an envelope of exactly 2 membranes — the prediction holds in both lines.',
          ],
          answer: 'Host bubble + guest wall = 2 membranes; chloroplasts fit the same count.',
        },
        {
          q: 'Some mitochondrial codes read UGA as tryptophan. Explain honestly why this small deviation does NOT break the theory.',
          solution: [
            'Sol. A code is a word list; word lists can drift.',
            'Now, a billion years of independent evolution lets a few codon assignments slide.',
            'So, one or two reassigned words is drift within a family, not a new family.',
            'Hence, the bent code still sits among the bacterial codes — deviation is drift, not exile.',
          ],
          answer: 'A small drift after a billion years of independence; the code remains bacterial-family.',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Derive the "why keep any genes" argument: why did the ring keep exactly the 13 respiration-core proteins?',
          solution: [
            'Sol. Look at what the 13 proteins are: the deep core of the electron-transport chain.',
            'Now, they are hydrophobic and membrane-bound, so importing finished copies is slow and error-prone.',
            'So, local synthesis on the spot keeps the energy core under direct local control.',
            'Hence, the ring kept the control room (13 core proteins) and outsourced the rest — 98.82% now nuclear.',
          ],
          answer: 'The hydrophobic, membrane-bound core is safest built on site; 13 kept, the rest transferred.',
        },
        {
          q: 'Essay: rank the five evidence lines as a court case, and defend your ranking using only the pinned registers.',
          solution: [
            'Sol. Line them up: double wall, own circular DNA, 70S-type ribosomes, fission, sequences.',
            'Now, each structural line rules out one rival story, but any one line alone could have another explanation.',
            'So, the four classical lines interlock — and the sequences then settle ancestry beyond reasonable doubt.',
            'Hence, verdict: four consistent witnesses plus one written confession (the sequences) — the case is closed.',
          ],
          answer: 'Four interlocking structural lines + the sequence evidence as the decisive written record.',
        },
      ] },
    ] },

    { kind: 'quiz', title: 'Check yourself — 5.2', items: [
      {
        q: 'A mitochondrion wears two membranes. According to the endosymbiotic theory, which membrane came from where?',
        options: [
          'Both were built fresh by the host cell',
          'The outer membrane was the guest\u2019s; the inner came from the host\u2019s bubble',
          'The inner membrane was the guest bacterium\u2019s own wall; the outer came from the host\u2019s engulfment bubble',
          'Both came from the guest bacterium\u2019s original wall',
          'Both came from the host\u2019s nuclear envelope',
        ],
        answer: 2,
        explain: 'The guest arrived wearing its own bacterial wall (now the inner membrane) wrapped in a host food-vacuole bubble (now the outer). Option A claims a fresh build; option B swaps the two walls; option D gives the guest two walls it never had; option E confuses the organelle with a nucleus-derived bag, which would leave one membrane.',
      },
      {
        q: 'Bacterial ribosomes are 70S particles. Which subunit pair builds a 70S ribosome — and what does that tell you about adding S values?',
        options: [
          '35S + 35S, and S values add exactly',
          '60S + 40S, and the sums work perfectly',
          '50S + 30S, and S values do NOT add (50 + 30 = 80, but the particle is 70S)',
          '70S built from one fused subunit',
          '50S + 20S, and S is a weight unit',
        ],
        answer: 2,
        explain: 'The 70S particle is 50S + 30S. The trap is the arithmetic: sedimentation coefficients are not additive — 50 + 30 = 80 while the particle sediments at 70S. Option A invents subunits; option B is the 80S cytoplasmic pair; option D denies the two-part design; option E calls S a weight, but it is a sedimentation rate unit.',
      },
      {
        q: 'Which drug stops the organelle ribosomes but leaves your cytoplasmic ribosomes working?',
        options: [
          'Cycloheximide',
          'Chloramphenicol',
          'Penicillin',
          'Both drugs stop them together',
          'Neither drug distinguishes them',
        ],
        answer: 1,
        explain: 'Organelle ribosomes are 70S-type, and chloramphenicol jams exactly that class while sparing the 80S cytoplasmic ribosomes. Cycloheximide (option A) is the opposite drug (80S-specific), penicillin (option C) attacks bacterial cell walls, and options D and E deny the very specificity that makes the twin-drug test a classic experiment.',
      },
      {
        q: 'The mitochondrion needs about 1100 different proteins. How many are still coded on its own DNA ring?',
        options: [
          'About 550 — roughly half',
          'All 1100 — the ring codes everything',
          '0 — the ring carries no protein genes at all',
          'About 110 — one in ten',
          '13 — about 1.18%, with the other 98.82% nuclear-encoded',
        ],
        answer: 4,
        explain: 'The ring keeps 13 protein genes: $13 \\div 1100 \\approx 0.0118$, i.e. 1.18%, and 100 − 1.18 = 98.82% moved to the nucleus. Options A, B and D contradict the gene-transfer census; option C forgets the 13 retained core proteins, the deepest evidence that the ring is a reduced bacterial genome.',
      },
      {
        q: 'A eukaryote swallows a green alga whole (secondary endosymbiosis). How many membranes end up around the new plastid?',
        options: [
          '1 — one bubble',
          '2 — the usual plastid count',
          '3 — two guest walls plus one bubble',
          '4 — the two guest membranes plus two new host bubbles',
          '6 — three bubbles wrap it',
        ],
        answer: 3,
        explain: 'A primary plastid wears 2 membranes; the secondary engulfment adds 2 more host bubbles, so $2 + 2 = 4$. Option B describes a primary plastid; option C miscounts one bubble instead of two; options A and E invent counts. The four-membrane plastids of euglenoids confirm the arithmetic.',
      },
    ] },
  ],
}

/* ==================================================================
 * seat C — lesson 5.3 'The Plastid Family'
 * Cell Biology ch.5 'The Energy Organelles'
 * (EXAM-GAP LANE RUN 57 — ORCHESTRATOR DIRECT-WRITE: the wave and the
 * first solo relaunch died empty twice for seats B/C/D, so this file is
 * built by the orchestrator on the banked spec spec-cell503.md — the
 * run-56 seat-C ladder, runs 5-27 and every solo relaunch since.)
 *
 * Every fact below is pinned in
 * docs/research/cell-ch05-wip/pin_check_cell5.py (109/109 GREEN, run
 * BEFORE any prose this session): the plastome register (120-160 kb
 * circular, ~120 genes; 120000/16569 = 7.24 and 160000/16569 = 9.66 vs
 * the human mtDNA ring), the chlorophyll formulas + masses (a
 * C55H72MgN4O5 ~893.5 g/mol; b C55H70MgN4O6 ~907.5 g/mol; both carry a
 * central Mg atom; a:b ~ 3:1 in land plants), the carotenoid register
 * (lycopene and beta-carotene BOTH C40H56 ~536.9 g/mol), the carried
 * chloroplast registers (4-6 um, 20-40 per mesophyll cell, 10-20
 * thylakoids per granum x 10-100 grana = 100-2000, 70S-type ribosomes,
 * fission), the Calvin ledger (9 ATP + 6 NADPH per G3P = 6 + 3 + 6;
 * 18 + 12 per glucose; carbon conservation RuBP 5C + CO2 1C = 2 x
 * 3-PGA 6C) and the plastid family tree (proplastid -> chloroplast /
 * chromoplast / amyloplast / elaioplast / proteinoplast; leucoplast as
 * the colorless umbrella; etioplast with its prolamellar body).
 * Quiz key C: [2, 1, 4, 3, 4]. Ground: OpenStax Biology 2e ch.8 (CC BY,
 * cited as ground, reproduced nowhere) + NCERT class 11 ch.8.
 * STUDY-NEVER-REPRODUCE: every sentence, figure, exercise and quiz
 * item below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat C palette + font (the vivid figure palette — warm hues only)   */
/* ------------------------------------------------------------------ */
const c5c = {
  structure: '#16a34a',
  ink: '#166534',
  mid: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
}
const f5c = 'ui-sans-serif, system-ui, sans-serif'
const r5c = (v: number): number => Math.round(v * 100) / 100

const t5c = (
  x: number, y: number, s: string, size = 12, fill = c5c.tealInk,
  anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal',
): string =>
  `<text stroke="${c5c.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r5c(x)}" y="${r5c(y)}" font-family="${f5c}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const ln5c = (x1: number, y1: number, x2: number, y2: number, w = 1.6, col = c5c.structure, dash = ''): string =>
  `<line x1="${r5c(x1)}" y1="${r5c(y1)}" x2="${r5c(x2)}" y2="${r5c(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const box5c = (x: number, y: number, w: number, h: number, col = c5c.structure, fill = 'none', rx = 8): string =>
  `<rect x="${r5c(x)}" y="${r5c(y)}" width="${r5c(w)}" height="${r5c(h)}" rx="${rx}" stroke="${col}" stroke-width="1.8" fill="${fill}"/>`

const ell5c = (cx: number, cy: number, rx: number, ry: number, col = c5c.structure, fill = 'none', w = 2): string =>
  `<ellipse cx="${r5c(cx)}" cy="${r5c(cy)}" rx="${r5c(rx)}" ry="${r5c(ry)}" stroke="${col}" stroke-width="${w}" fill="${fill}"/>`

const arr5c = (x1: number, y1: number, x2: number, y2: number, col = c5c.orange, w = 2.2): string => {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const L = 9
  const p1 = `${r5c(x2)},${r5c(y2)}`
  const p2 = `${r5c(x2 - L * Math.cos(a - 0.45))},${r5c(y2 - L * Math.sin(a - 0.45))}`
  const p3 = `${r5c(x2 - L * Math.cos(a + 0.45))},${r5c(y2 - L * Math.sin(a + 0.45))}`
  return ln5c(x1, y1, x2, y2, w, col) +
    `<polygon points="${p1} ${p2} ${p3}" fill="${col}"/>`
}

const circ5c = (cx: number, cy: number, rr: number, col = c5c.amber, fill = 'none', w = 2): string =>
  `<circle cx="${r5c(cx)}" cy="${r5c(cy)}" r="${r5c(rr)}" stroke="${col}" stroke-width="${w}" fill="${fill}"/>`

/* ------------------------------------------------------------------ */
/* Fig 1 — the plastid family tree                                     */
/* ------------------------------------------------------------------ */
const cell5CFig1 = (): string => {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 400 250" role="img" aria-label="The plastid family tree: a proplastid grows into a chloroplast, chromoplast, amyloplast, elaioplast or proteinoplast, with leucoplast as the colorless umbrella and one interconversion arrow from chloroplast to chromoplast" xmlns="http://www.w3.org/2000/svg">`)
  // proplastid at top center
  parts.push(box5c(158, 18, 84, 34, c5c.structure, c5c.panel, 10))
  parts.push(t5c(200, 32, 'proplastid', 12, c5c.ink, 'middle', 'bold'))
  parts.push(t5c(200, 46, 'the stem of the family', 9.5, c5c.teal, 'middle'))
  // five branches
  const nodes = [
    { x: 48, label: 'chloroplast', job: 'catches light', col: c5c.structure },
    { x: 124, label: 'chromoplast', job: 'colored pigments', col: c5c.orange },
    { x: 200, label: 'amyloplast', job: 'starch pantry', col: c5c.amber },
    { x: 276, label: 'elaioplast', job: 'oil drops', col: c5c.tealInk },
    { x: 352, label: 'proteinoplast', job: 'protein store', col: c5c.mid },
  ]
  for (const n of nodes) {
    parts.push(ln5c(200, 52, n.x, 96, 1.8, n.col))
    parts.push(box5c(n.x - 36, 98, 72, 52, n.col, 'none', 10))
    parts.push(t5c(n.x, 116, n.label, 10, c5c.ink, 'middle', 'bold'))
    parts.push(t5c(n.x, 134, n.job, 8.5, n.col, 'middle'))
  }
  // leucoplast umbrella bracket under the storage wing
  parts.push(ln5c(158, 156, 158, 178, 1.6, c5c.amber, '4 3'))
  parts.push(ln5c(158, 178, 352, 178, 1.6, c5c.amber, '4 3'))
  parts.push(ln5c(352, 178, 352, 156, 1.6, c5c.amber, '4 3'))
  parts.push(t5c(255, 196, 'leucoplast = the colorless storage umbrella', 11, c5c.amber, 'middle', 'bold'))
  // interconversion arrow
  parts.push(arr5c(62, 152, 110, 152, c5c.orange, 2.2))
  parts.push(t5c(86, 170, 'ripening', 9.5, c5c.orange, 'middle'))
  parts.push(t5c(200, 224, 'every plastid carries the same ring of DNA and 70S ribosomes', 11, c5c.tealInk, 'middle', 'bold'))
  parts.push(t5c(200, 242, 'one genome, many jobs', 10, c5c.teal, 'middle'))
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Fig 2 — the granum stack and the 100-2000 ladder                    */
/* ------------------------------------------------------------------ */
const cell5CFig2 = (): string => {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 400 240" role="img" aria-label="A granum drawn as a stack of 14 coin-like thylakoids inside the stroma, with the ladder 10 to 20 per stack and 10 to 100 stacks per chloroplast giving 100 to 2000 thylakoids" xmlns="http://www.w3.org/2000/svg">`)
  // chloroplast outline
  parts.push(ell5c(200, 110, 170, 88, c5c.structure, c5c.panel, 2.6))
  parts.push(t5c(200, 40, 'chloroplast (4-6 um across)', 12, c5c.ink, 'middle', 'bold'))
  // granum stack: 14 coins
  const gx = 140
  for (let k = 0; k < 14; k++) {
    const y = 62 + k * 8
    parts.push(`<ellipse cx="${r5c(gx)}" cy="${r5c(y)}" rx="${r5c(34)}" ry="${r5c(4)}" stroke="${c5c.amber}" stroke-width="1.6" fill="${k % 2 === 0 ? c5c.panel2 : c5c.white}"/>`)
  }
  parts.push(t5c(192, 100, 'granum =', 11, c5c.amber, 'start'))
  parts.push(t5c(192, 114, 'a stack of', 11, c5c.amber, 'start'))
  parts.push(t5c(192, 128, '10-20 coins', 11, c5c.amber, 'start', 'bold'))
  parts.push(t5c(192, 146, '(thylakoids)', 10, c5c.amber, 'start'))
  // stroma label
  parts.push(t5c(74, 168, 'stroma = the syrupy floor', 10.5, c5c.teal, 'start'))
  parts.push(t5c(74, 182, '(Calvin cycle runs here)', 10, c5c.teal, 'start'))
  // the ladder arithmetic
  parts.push(box5c(52, 196, 296, 34, c5c.structure, c5c.panel2, 8))
  parts.push(t5c(200, 210, '10-20 thylakoids per granum × 10-100 grana', 11, c5c.ink, 'middle', 'bold'))
  parts.push(t5c(200, 224, '= 100-2000 thylakoids per chloroplast', 11, c5c.orange, 'middle', 'bold'))
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Fig 3 — the pigment mass bars                                       */
/* ------------------------------------------------------------------ */
const cell5CFig3 = (): string => {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 400 248" role="img" aria-label="Mass bars for chlorophyll a at about 893.5 grams per mole, chlorophyll b at about 907.5, and the carotenoid C40H56 at about 536.9" xmlns="http://www.w3.org/2000/svg">`)
  const bars = [
    { x: 60, w: 268, label: 'chlorophyll a', sub: 'C55H72MgN4O5 · ~893.5 g/mol', col: c5c.structure, fill: c5c.panel },
    { x: 60, w: 272, label: 'chlorophyll b', sub: 'C55H70MgN4O6 · ~907.5 g/mol', col: c5c.tealInk, fill: c5c.panel2 },
    { x: 60, w: 161, label: 'lycopene = beta-carotene', sub: 'C40H56 · ~536.9 g/mol (both!)', col: c5c.orange, fill: c5c.panel2 },
  ]
  let y = 40
  for (const b of bars) {
    parts.push(t5c(60, y - 8, b.label, 12, b.col, 'start', 'bold'))
    parts.push(box5c(b.x, y, b.w, 26, b.col, b.fill, 6))
    parts.push(t5c(b.x + 6, y + 36, b.sub, 9.5, b.col, 'start'))
    y += 62
  }
  parts.push(ln5c(60, 214, 340, 214, 1.2, c5c.sep))
  parts.push(t5c(200, 226, 'both carotenoids share one formula C40H56 —', 10.5, c5c.tealInk, 'middle', 'bold'))
  parts.push(t5c(200, 238, 'shape, not recipe, sets the color', 10.5, c5c.tealInk, 'middle', 'bold'))
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Fig 4 — the ripening tomato two-panel                               */
/* ------------------------------------------------------------------ */
const cell5CFig4 = (): string => {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 400 200" role="img" aria-label="Two panels of a tomato: green when chloroplasts run it, red when chromoplasts fill it with lycopene" xmlns="http://www.w3.org/2000/svg">`)
  // green tomato
  parts.push(circ5c(105, 100, 58, c5c.structure, c5c.panel, 2.6))
  parts.push(`<circle cx="${r5c(105)}" cy="${r5c(100)}" r="${r5c(58)}" fill="#65a30d" fill-opacity="0.35"/>`)
  parts.push(ln5c(105, 42, 105, 30, 2, c5c.amber))
  parts.push(t5c(105, 22, 'unripe: chloroplasts', 12, c5c.ink, 'middle', 'bold'))
  parts.push(t5c(105, 172, 'photosynthesis on', 10, c5c.structure, 'middle'))
  // red tomato
  parts.push(circ5c(295, 100, 58, c5c.orange, c5c.panel, 2.6))
  parts.push(`<circle cx="${r5c(295)}" cy="${r5c(100)}" r="${r5c(58)}" fill="#ea580c" fill-opacity="0.4"/>`)
  parts.push(ln5c(295, 42, 295, 30, 2, c5c.amber))
  parts.push(t5c(295, 22, 'ripe: chromoplasts', 12, c5c.ink, 'middle', 'bold'))
  parts.push(t5c(295, 172, 'lycopene C40H56 in', 10, c5c.orange, 'middle'))
  // arrow between
  parts.push(arr5c(172, 100, 228, 100, c5c.orange, 2.6))
  parts.push(t5c(200, 88, 'ripening', 11, c5c.orange, 'middle', 'bold'))
  parts.push(t5c(200, 188, 'the SAME organelle changes costume — chloroplast to chromoplast', 10.5, c5c.tealInk, 'middle', 'bold'))
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figures                                                    */
/* ------------------------------------------------------------------ */
const cell5CSol1 = (): string => {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 360 160" role="img" aria-label="Two rings compared: the plastome ring at 120 to 160 thousand base pairs is about seven to ten times the mtDNA ring at 16,569" xmlns="http://www.w3.org/2000/svg">`)
  parts.push(circ5c(96, 80, 52, c5c.structure, 'none', 3))
  parts.push(t5c(96, 76, 'plastome', 11, c5c.ink, 'middle', 'bold'))
  parts.push(t5c(96, 92, '120-160 kb', 10.5, c5c.teal, 'middle'))
  parts.push(t5c(96, 148, '~120 genes', 10, c5c.teal, 'middle'))
  parts.push(circ5c(258, 80, 20, c5c.amber, 'none', 3))
  parts.push(t5c(258, 66, 'mtDNA', 11, c5c.ink, 'middle', 'bold'))
  parts.push(t5c(258, 116, '16,569 bp', 10.5, c5c.amber, 'middle'))
  parts.push(t5c(258, 148, '13 protein genes', 10, c5c.amber, 'middle'))
  parts.push(arr5c(160, 66, 222, 66, c5c.orange, 2.2))
  parts.push(t5c(190, 56, '7.24x-9.66x', 11, c5c.orange, 'middle', 'bold'))
  parts.push(t5c(180, 140, 'the plastid kept MORE of its genome than the mitochondrion did', 10, c5c.tealInk, 'middle'))
  parts.push(`</svg>`)
  return parts.join('')
}

const cell5CSol2 = (): string => {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 360 150" role="img" aria-label="The Calvin ledger per G3P: six reduction ATP plus three regeneration ATP equals nine, plus six NADPH" xmlns="http://www.w3.org/2000/svg">`)
  parts.push(box5c(30, 28, 300, 40, c5c.structure, c5c.panel, 8))
  parts.push(t5c(42, 46, 'reduction', 11, c5c.ink, 'start'))
  parts.push(box5c(112, 36, 130, 24, c5c.structure, 'none', 6))
  parts.push(t5c(177, 52, '6 ATP', 11, c5c.ink, 'middle', 'bold'))
  parts.push(ln5c(250, 48, 268, 48, 1.6, c5c.ink))
  parts.push(t5c(276, 52, '+3 regen', 10.5, c5c.amber, 'start'))
  parts.push(t5c(180, 92, '9 ATP + 6 NADPH per G3P', 12, c5c.orange, 'middle', 'bold'))
  parts.push(t5c(180, 118, 'x2 for one glucose: 18 ATP + 12 NADPH', 11, c5c.tealInk, 'middle'))
  parts.push(t5c(180, 138, 'the stroma is the sugar factory; the thylakoids are its power lines', 10, c5c.teal, 'middle'))
  parts.push(`</svg>`)
  return parts.join('')
}

const cell5CSol3 = (): string => {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 360 170" role="img" aria-label="The greening sequence: a dark seedling keeps a proplastid, it becomes an etioplast with a prolamellar body, and first light rebuilds it into a chloroplast" xmlns="http://www.w3.org/2000/svg">`)
  parts.push(ell5c(66, 84, 40, 26, c5c.amber, c5c.panel, 2.2))
  parts.push(t5c(66, 128, 'dark: proplastid', 10, c5c.amber, 'middle'))
  parts.push(arr5c(112, 84, 142, 84, c5c.orange, 2))
  parts.push(ell5c(180, 84, 40, 26, c5c.teal, c5c.panel2, 2.2))
  parts.push(circ5c(180, 84, 12, c5c.teal, 'none', 1.8))
  parts.push(ln5c(180, 72, 180, 96, 1.4, c5c.teal))
  parts.push(ln5c(168, 84, 192, 84, 1.4, c5c.teal))
  parts.push(t5c(180, 128, 'etioplast', 10, c5c.teal, 'middle'))
  parts.push(t5c(180, 142, 'prolamellar body', 9, c5c.teal, 'middle'))
  parts.push(arr5c(226, 84, 256, 84, c5c.orange, 2))
  parts.push(ell5c(300, 84, 40, 26, c5c.structure, c5c.panel, 2.2))
  for (let k = 0; k < 3; k++) parts.push(`<ellipse cx="${r5c(300)}" cy="${r5c(74 + k * 10)}" rx="${r5c(18)}" ry="${r5c(3)}" stroke="${c5c.amber}" stroke-width="1.4" fill="none"/>`)
  parts.push(t5c(300, 128, 'first light: chloroplast', 10, c5c.ink, 'middle'))
  parts.push(t5c(180, 160, 'grana build, the seedling turns green, photosynthesis starts', 10, c5c.tealInk, 'middle', 'bold'))
  parts.push(`</svg>`)
  return parts.join('')
}

export const lessonCell5C: Lesson = {
  id: 'cell-the-plastid-family',
  number: '5.3',
  title: 'The Plastid Family',
  prerequisites: ['cell-the-two-power-plants', 'cell-the-endosymbiotic-evidence'],
  concepts: ['plastid', 'proplastid', 'chloroplast', 'chromoplast', 'amyloplast', 'leucoplast', 'chlorophyll', 'plastome'],
  objectives: [
    'Draw the plastid family tree from the proplastid and name each member\u2019s job',
    'Compare the plastome with the mtDNA ring and compute the 7.24x-9.66x size ratio',
    'Recite the chlorophyll and carotenoid formulas with their computed masses',
    'Read the Calvin ledger (9 ATP + 6 NADPH per G3P) and the carbon conservation 5 + 1 = 6',
    'Explain the ripening tomato and the greening seedling as family-tree moves',
  ],
  sources: ['openstax-bio2e-ch8-photosynthesis', 'ncert11-cell'],
  blocks: [
    { kind: 'heading', text: 'One Grandmother, Many Jobs' },
    { kind: 'para', text: 'Open a plant cell and you will not find just one green organelle. You will find a whole FAMILY. The green ones catch light. The orange ones paint fruit. The white ones in a potato store starch. They look like different machines, and they are not. They are sisters.' },
    { kind: 'para', text: 'Every one of them is a **plastid** — the family name for this group of organelles. And every plastid starts the same way: as a **proplastid**, a small, blank, undressed organelle waiting in a young cell. Think of one toy box that can become a kitchen, a paint box, a pantry, or a treasure chest. The box is the same. The job depends on where it lands.' },
    { kind: 'para', text: 'You already own half of this lesson. Lesson 5.1 taught you the chloroplast\u2019s workshop; lesson 5.2 taught you the family\u2019s origin. What remains is the family portrait itself — five costumes on one ancestor, and the rules for trying costumes on and off. Three old lessons, one new portrait: that is all a plastid is.', },
    { kind: 'para', text: 'The family tree has five named jobs. The **chloroplast** catches sunlight and makes sugar. The **chromoplast** holds colored pigments. The **amyloplast** stores starch. The **elaioplast** stores oil. The **proteinoplast** stores protein. A colorless storage plastid of any of the last three kinds can also be called a **leucoplast** — the plain umbrella word.' },
    { kind: 'para', text: 'One caution before the portrait deepens: do not let the five costumes multiply in your notes into five different organelles. Everything this lesson adds — the shared ring, the shared ribosomes, the shared fission, the interconversions — argues the opposite. Five labels, one inheritance. The tree is the lesson\u2019s spine; the labels are its leaves.', },
    { kind: 'para', text: 'The names are honest signposts if you read their roots: chromo- means color, amylo- means starch, elaio- means oil, protein- means protein, leuco- means white. The family was named by its jobs. Only chloroplast breaks the pattern — chloro- means green, naming a costume rather than a task, because for two centuries the green was all anyone could see. Lesson 5.2 is the story of what the green was hiding.', },
    { kind: 'para', text: 'How do sisters know their jobs? The cell\u2019s signals and the tissue\u2019s needs pick the costume, and the family\u2019s own DNA helps run whatever job is assigned. That shared DNA is the next clue that this whole family descends from one engulfed cyanobacterium — the guest from lesson 5.2.' },
    { kind: 'table', caption: 'The plastid family register: each member, its costume, its job, and where you meet it', head: ['family member', 'costume', 'the job', 'where you meet it'], rows: [
      ['chloroplast', 'green (chlorophyll)', 'photosynthesis: light reactions + Calvin cycle', 'leaf mesophyll — 20-40 per cell'],
      ['chromoplast', 'orange, red, yellow (carotenoids)', 'pigment display — attract, signal, ripen', 'ripe tomato, carrot root, petal'],
      ['amyloplast', 'white, dense grains', 'starch storage — and gravity sensing', 'potato tuber, root cap'],
      ['elaioplast', 'oily droplets', 'oil storage', 'oil-rich seeds'],
      ['proteinoplast', 'protein crystals/granules', 'protein storage', 'seeds and storage tissue'],
    ] },
    { kind: 'para', text: 'Read the table as a factory\u2019s department list. One building (the plastid shell), one genome (the ring), five departments (the costumes). No other organelle family in the cell shows this pattern — the endomembrane bags of chapter 4 all answer to the nucleus for their identities. The plastids answer, in part, to themselves. That independence is the cyanobacterial guest still keeping its own books.' },
    { kind: 'para', text: 'A note on the umbrella word. Since amylo-, elaio- and proteinoplasts are all colorless and all storage, older textbooks file them under one name: **leucoplast** — literally "white plastid". Exams use both conventions, so hold the mapping firmly: every leucoplast is one of the three storage sisters; not every white-sounding name is one (the etioplast is pale but it is a STALLED chloroplast, not a storage one).', },
    { kind: 'para', text: 'One more family rule deserves stating early, because exam questions lean on it: the plastids of a plant come ONLY from plastids. A new plastid is never built from scratch — it grows from a proplastid that was already there, or divides from an existing member. The family tree is not a metaphor. It is the literal inheritance line of every green cell, orange cell and white cell in the plant kingdom.', },
    { kind: 'para', text: 'That rule has a consequence every gardener has seen. Grow a plant from seed in total darkness and it sprouts PALE — the proplastids cannot become chloroplasts without light, and no new plastid factory exists to build them. Give the pale sprout one day of light and the same plastids green up in place. The family tree, not the seed packet, decides what the seedling can become — the seed just carries the tree forward.', },
    { kind: 'figure', caption: 'The plastid family tree: every member grows from a proplastid; leucoplast is the colorless umbrella over the storage wing; the ripening arrow shows chloroplasts becoming chromoplasts.', svg: cell5CFig1() },

    { kind: 'heading', text: 'The Chloroplast Again, Through the Family Lens' },
    { kind: 'para', text: 'Lesson 5.1 measured the green sister: a lens of 4-6 micrometers across, 20-40 of them in a mesophyll cell, an envelope of two membranes, and a syrupy floor called the stroma. Inside the stroma stand the coin stacks — grana — each stack holding 10-20 flat sacs called **thylakoids**.' },
    { kind: 'para', text: 'Count the coins and the family\u2019s workshop appears: 10-20 thylakoids per granum, times 10-100 grana per chloroplast, gives 100-2000 thylakoids in one organelle. All of that surface is photochemistry. The plant folds a solar roof into every green room it builds.' },
    { kind: 'para', text: 'Two floors, two jobs — hold that split firmly because exams love it. The THYLAKOID floors run the light reactions: photons in, water split, ATP and NADPH charged. The STROMA floor runs the Calvin cycle: carbon dioxide fixed, sugar built, the charged batteries spent. A granum is power generation; the stroma is the factory floor. Nothing about the leaf\u2019s green color tells you which floor is busier at noon — but the register does: the light floor runs at photon speed, the sugar floor at enzyme speed.' },
    { kind: 'callout', tone: 'definition', title: 'Plastid', text: 'A plastid is said to be any member of the organelle family descended from a cyanobacterium — bounded by an envelope of two membranes, carrying a circular plastome and 70S-type ribosomes, dividing by fission, and growing from a proplastid. In five-year-old words: one family of tiny rooms in a plant cell, all born from the same blank starting room, dressed for whatever job their tissue needs.', },
    { kind: 'para', text: 'The family lens adds one more subtlety: chloroplasts in different tissues run different floor plans. A leaf\u2019s mesophyll chloroplast is packed with grana — a solar roof. A guard-cell chloroplast around a stomatal pore runs fewer stacks. Same genome, same family, different construction plan per tissue. The costume system works inside the green member too.' },
    { kind: 'para', text: 'And the divisions continue through the leaf\u2019s life. Young leaves add chloroplasts by fission as they grow, doubling the solar panel count cell by cell. A damaged leaf rebuilds its chloroplast population the same way. The family\u2019s fission habit, inherited from the cyanobacterial guest, is also the plant\u2019s repair policy.', },
    { kind: 'para', text: 'The family carries its own genome — the **plastome**. It is a circular DNA of about 120-160 kilobase pairs holding around 120 genes. Put it next to the human mtDNA ring from lesson 5.4\u2019s register: 120,000 ÷ 16,569 = 7.24, and 160,000 ÷ 16,569 = 9.66. The plastome is 7.24-9.66 times longer. The chloroplast kept far more of its guest genome than the mitochondrion did.' },
    { kind: 'para', text: 'A reading habit for the plastome numbers: the range exists because plants differ. Different species\u2019 plastomes run different lengths across the same 120-160 kb band, with roughly the same gene count. The lesson\u2019s register quotes the BAND, not one species\u2019 page — a habit worth copying in answers: quote the range, name the units, and you can never be caught by a species swap.', },
    { kind: 'para', text: 'It also kept the family habits: 70S-type ribosomes to read its own genes, and binary fission to copy itself. Every plastid — green, orange or white — divides on its own, like the bacteria it came from. The organelles you see are descendants of one ancestor that learned five trades.' },
    { kind: 'derivation', title: 'The plastome-to-mtDNA ratio, from raw divisions', statement: 'Comparing the plastome (120-160 kb) with the human mtDNA ring (16,569 bp) prices how much guest genome each organelle kept.', steps: [
      { label: 'Convert to common units', explanation: '120 kb = 120,000 bp and 160 kb = 160,000 bp; the mtDNA ring is 16,569 bp.' },
      { label: 'Divide the low end', explanation: '$120000 \div 16569 = 7.24$ — even the smallest plastome is seven times the ring.' },
      { label: 'Divide the high end', explanation: '$160000 \div 16569 = 9.66$ — the largest is nearly ten times longer.' },
      { label: 'Read the implication', explanation: 'The chloroplast kept ~120 genes against the mitochondrion\u2019s 13 — roughly ten times more of its cyanobacterial genome survives.' },
    ], result: '$120000 \div 16569 = 7.24$ and $160000 \div 16569 = 9.66$ — the plastome runs 7.24x-9.66x the mtDNA ring.' },
    { kind: 'para', text: 'Why did the chloroplast keep more? Mostly business. Photosynthesis needs a long on-site assembly line — light capture, electron handling, carbon fixation — and many of its proteins work best made on the spot. The mitochondrion\u2019s job narrowed to the 13-protein core; the chloroplast\u2019s job kept a wider bench. Same ancestry, different outsourcing decisions — the family\u2019s two branches ran their downsizing at different speeds.' },
    { kind: 'para', text: 'The ~120 genes also carry a census of the family\u2019s own reading gear: rRNA genes, tRNA genes, and a batch of ribosomal-protein genes sit on the plastome itself. The plastid builds its own 70S-type factories largely from its own shopping list. The mitochondrion imports far more of its reading machinery from the nucleus. Compare the two organelles\u2019 shopping lists and you have compared their independence — the plastome\u2019s extra length is mostly exactly this: the tools to keep more of the shop self-serve.', },
    { kind: 'figure', caption: 'The granum as a coin stack: 10-20 thylakoids per stack, 10-100 stacks per chloroplast — the 100-2000 thylakoid ladder.', svg: cell5CFig2() },

    { kind: 'heading', text: 'The Color Story: Chromoplasts and Their Pigments' },
    { kind: 'para', text: 'Why is a leaf green and a carrot orange? The answer is pigment chemistry, and the pin register gives exact formulas. **Chlorophyll a** — the main light catcher — is C55H72MgN4O5, with a computed mass of about 893.5 grams per mole. **Chlorophyll b** is C55H70MgN4O6, about 907.5. Both wear one central magnesium atom, the metal seat that holds the light-harvesting ring together.' },
    { kind: 'para', text: 'Land-plant leaves mix the two at roughly 3 parts a to 1 part b — the ~3:1 register. Chlorophyll drinks red and blue light and reflects green, which is why leaves look green. Chloroplasts run the recipe; chromoplasts change it.' },
    { kind: 'para', text: 'Why two chlorophylls at all? Specialization. Chlorophyll a sits at the reaction centers — the exact spots where light energy is converted to chemical energy. Chlorophyll b sits in the antenna arrays around them, catching wavelengths a misses and handing the energy inward. A is the worker at the machine; b is the spotter on the roof. The ~3:1 mix balances catching power against processing power — enough spotter to feed the machine, never so much that energy sits idle.' },
    { kind: 'para', text: 'The carotenoids hold a third post in this crew: protection. Harvesting light is dangerous business — a fully charged antenna with nowhere to send its energy makes reactive oxygen, the cell\u2019s rust. Carotenoids drain that danger harmlessly, which is why they ride along in chloroplasts AND star in chromoplasts. Catcher, spotter, bodyguard: the leaf\u2019s pigment crew is a three-role team, and the exam question "why do leaves need carotenoids" has TWO right halves — light harvesting and protection.', },
    { kind: 'para', text: 'The carotenoids are a different family of pigments with a neat trick. **Lycopene**, the red of the tomato, and **beta-carotene**, the orange of the carrot, have the SAME formula: C40H56 — 40 carbons, 56 hydrogens — and the same computed mass, about 536.9 grams per mole. One recipe, two colors. The difference is not what the molecules are made of; it is how the chain folds, and which wavelengths the folded shape absorbs.' },
    { kind: 'table', caption: 'The pigment register: formulas, computed masses, the metal they carry, and the color story', head: ['pigment', 'formula', 'computed mass', 'the color story'], rows: [
      ['chlorophyll a', 'C55H72MgN4O5', '~893.5 g/mol', 'the main light catcher; drinks red and blue, reflects green'],
      ['chlorophyll b', 'C55H70MgN4O6', '~907.5 g/mol', 'the accessory; widens the harvested spectrum'],
      ['lycopene', 'C40H56', '~536.9 g/mol', 'the tomato\u2019s red — a straight-ish folded chain'],
      ['beta-carotene', 'C40H56', '~536.9 g/mol', 'the carrot\u2019s orange — same recipe, different fold'],
    ] },
    { kind: 'para', text: 'Two reading tips for that table. First, the chlorophylls differ by only a handful of atoms — a is C55H72MgN4O5, b is C55H70MgN4O6: b trades 2 hydrogens for 1 oxygen, a tiny edit with a big spectral effect. Second, the carotenoid twins differ by NOTHING in composition — the fold alone separates lycopene\u2019s red from beta-carotene\u2019s orange. Small edits, large consequences; same-atoms-different-shape, different color. That is molecular structure\u2019s whole philosophy in two rows.', },
    { kind: 'para', text: 'A word on why autumn shows the carotenoids at last. All growing season, chlorophyll outnumbers them and wears out fast, so leaves keep rebuilding the green. When the leaf stops rebuilding, the green fades within days — and the carotenoids, which were there all along, finally show. The orange of October is not a new paint job. It is the old paint, unhidden. Chromoplast pigments were waiting in the same leaf the whole time.', },
    { kind: 'example', title: 'A young leaf and a ripe tomato sit side by side. Name the dominant plastid and dominant pigment in each.', steps: [
      'Sol. Match tissue to costume.',
      'Now, the young leaf runs chloroplasts, dominated by chlorophyll a (~3:1 over b) — green, photosynthesizing.',
      'So, the ripe tomato runs chromoplasts, dominated by lycopene (C40H56) — red, advertising.',
      'Hence, leaf: chloroplast + chlorophyll; tomato: chromoplast + lycopene — two costumes, one family.',
    ], answer: 'Leaf = chloroplast with chlorophyll a; tomato = chromoplast with lycopene C40H56.' },
    { kind: 'callout', tone: 'insight', title: 'Same Formula, Different Color', text: 'C40H56 paints the tomato red as lycopene and the carrot orange as beta-carotene. Composition sets the mass (~536.9 g/mol); the molecule\u2019s folded shape sets the absorbed wavelengths. Chemistry\u2019s reminder: a recipe is not a look.' },
    { kind: 'figure', caption: 'The pigment mass bars: chlorophyll a ~893.5 g/mol, chlorophyll b ~907.5, and the C40H56 twins at ~536.9.', svg: cell5CFig3() },

    { kind: 'heading', text: 'The Storage Wing: Amyloplasts, Elaioplasts, Proteinoplasts' },
    { kind: 'para', text: 'Walk from the sunny roof to the pantry. In a potato tuber, the plastids are **amyloplasts** — starch pantries. They pack sugar chains into dense white grains, and the potato\u2019s weight is mostly their work. In oil-rich seeds, **elaioplasts** hold fat drops. **Proteinoplasts** keep protein stores. None of them photosynthesize; all of them divide by fission and carry the ring.' },
    { kind: 'para', text: 'The pantry has a supply line worth tracing once. Sugar made in the leaf\u2019s chloroplasts travels down the plant as sap; in the tuber\u2019s amyloplasts it is packed into starch, branch by branch, grain by grain. When you cook the potato, the grains swell and split — the pantry\u2019s packing undone by heat. The same molecule runs the whole journey: fixed in the leaf, stored in the tuber, delivered on your plate.', },
    { kind: 'para', text: 'Storage plastids also keep the family\u2019s census honest: cut open even a white storage cell and you can still find the ring and the 70S ribosomes inside its plastids. Color was never the family\u2019s identity — the genome was. Pigments are costumes; the plastome is the bloodline. That is why a colorless leucoplast still counts as a full member of the cyanobacterial dynasty.', },
    { kind: 'para', text: 'The storage wing has one extra trick that engineers love. Starch is dense — denser than the cytoplasm around it. So an amyloplast inside a root-cap cell SINKS, and settles at the bottom like a tiny stone. The cell feels where it settled, and the root learns which way is down. These sinking starch pantries have their own name: **statoliths**.' },
    { kind: 'para', text: 'Plant the statolith idea next to its animal cousin and it deepens. Your inner ear holds tiny calcium stones — otoliths — that roll with gravity to tell you which way is up. Plants solved the same problem with starch grains. Same physics, two kingdoms, two materials — a favorite comparison question, and now you own both sides of it.', },
    { kind: 'para', text: 'So the same organelle that fills your dinner also steers the plant\u2019s compass. A plastid in a root cap stores starch AND tells gravity\u2019s direction — two jobs, one organelle, because the family shares its structure and lets the tissue set the task.' },
    { kind: 'example', title: 'Why does the sinking trick work? Compare starch\u2019s density with the cytoplasm\u2019s and name the sensor.', steps: [
      'Sol. Density decides: a grain denser than its surroundings sinks.',
      'Now, packed starch is denser than the watery cytoplasm around it.',
      'So, amyloplasts settle at the lowest side of the root-cap cell — the statolith position.',
      'Hence, the root reads the settling position as "down", and grows accordingly.',
    ], answer: 'Dense starch grains settle low — the amyloplast IS the plumb line (statolith).' },

    { kind: 'heading', text: 'The Family Tree as a Two-Way Map' },
    { kind: 'para', text: 'Here is the move that makes the family tree real: plastids CHANGE COSTUME. A ripening tomato runs the demonstration. Its unripe fruit carries working chloroplasts — green, photosynthesizing, running the Calvin cycle. As the fruit ripens, those same organelles retrain: thylakoids dismantle, lycopene builds up, and the chloroplast becomes a **chromoplast**. Green to red. One organelle, two uniforms.' },
    { kind: 'para', text: 'The seed commands the same trick from the other end. A seed\u2019s plastids mostly wait as small pale forms; on germination, light and the seedling\u2019s growth signals dress them as chloroplasts. The costume changes are not emergencies — they are the family\u2019s normal HR policy: reassign the organelle, keep the organelle. Nothing is thrown away that can be retrained.', },
    { kind: 'para', text: 'Fruits play the mid-game of the same policy. A young cucumber is green and photosynthesizing; a ripe one is pale and starchy inside. A pepper runs green to yellow to red across its ripeness ladder, each step a costume change in the same organelles. Once you see the policy, the produce aisle becomes a family-tree field trip.', },
    { kind: 'callout', tone: 'historical', title: 'A Name From the Breadwinner\u2019s Era', text: '"Plastid" comes from the Greek word for "formed thing" — the family was named by observers who saw the shapes but not the ancestry. The cyanobacterial guest of lesson 5.2 explains what those nineteenth-century microscopists could only file as variety: one ancestor, five costumes, two centuries of naming catching up to one family tree.' },
    { kind: 'figure', caption: 'The ripening tomato: chloroplasts run the green stage; chromoplasts filled with C40H56 lycopene run the red.', svg: cell5CFig4() },
    { kind: 'para', text: 'The darkest costume tells the deepest story. Grow a seedling in the dark and it stays pale. Its plastids stall as **etioplasts** — half-built chloroplasts whose membranes coil into a lattice called the **prolamellar body**. Show the seedling light, and the lattice unrolls into thylakoids, grana stack up, chlorophyll floods in, and the pale shoot turns green in hours. The kitchen was always there. It needed light to open.' },
    { kind: 'para', text: 'The greening sequence is exam gold because it is a TIMELINE you can state: proplastid in the dark seedling, etioplast with its prolamellar lattice, first light, thylakoids unroll, chlorophyll builds, chloroplast complete. Six steps, one arrow. And it shows the family\u2019s flexibility at its finest — the same organelle waits in one costume and works in another, with no new organelle built in between.' },
    { kind: 'para', text: 'The ripening and greening timelines also make a lovely exam pair, because they run OPPOSITE arrows on the same family tree. Ripening runs chloroplast TO chromoplast — the fruit gives up photosynthesis for advertisement. Greening runs etioplast TO chloroplast — the seedling takes up the job the fruit retired. One tree, both directions, both answers derivable from the costumes\u2019 jobs: ripen to attract, green to feed. No memorization survives that logic — none is needed.', },
    { kind: 'callout', tone: 'insight', title: 'Why Costumes Convert', text: 'The interconversions exist because every plastid keeps the SAME genome and machinery underneath. Converting a chloroplast to a chromoplast is not building a new factory — it is repainting one that already has power, plumbing and its own ring of DNA. The shared infrastructure is what makes the family tree a two-way map.' },
    { kind: 'callout', tone: 'warn', title: 'The Honest Register', text: 'Interconversions are real: proplastid to any member, chloroplast to chromoplast in ripening fruit, etioplast to chloroplast in first light. The proplastid remains the STEM — and older dogma that the map is strictly one-way is wrong. What stays fixed: every member carries the same ring of DNA and the 70S ribosomes.' },
    { kind: 'para', text: 'One enzyme ties the family to the whole living world. The Calvin cycle\u2019s CO2-grabbing step runs on **Rubisco**, whose large subunit is coded ON the plastome (the rbcL gene) — one of the ~120 the plastid kept. Rubisco is often called the most abundant enzyme on Earth, and its arithmetic is one line: RuBP has 5 carbons, CO2 brings 1, and the split leaves 2 molecules of 3-PGA: 5 + 1 = 2 × 3 = 6 carbons, all conserved.' },
    { kind: 'example', title: 'Price one glucose in Calvin currency — then read it backward to photons.', steps: [
      'Sol. One glucose needs 2 G3P.',
      'Now, each G3P costs 9 ATP + 6 NADPH, so the glucose costs $2 \times 9 = 18$ ATP and $2 \times 6 = 12$ NADPH.',
      'So, from the light ledger of 5.1, 8 photons yield 2 NADPH — so 12 NADPH needs $6 \times 8 = 48$ photons.',
      'Hence, one sugar: 18 ATP, 12 NADPH, ~48 photons — the sun\u2019s itemized bill.',
    ], answer: '18 ATP + 12 NADPH per glucose — backed by about 48 captured photons.' },
    { kind: 'para', text: 'That backward read is worth a pause because it connects this lesson to 5.1\u2019s ledger without a single new number. The chloroplast\u2019s two floors are a supply chain: the thylakoid floor charges batteries (ATP) and ships reducing power (NADPH); the stroma floor spends them on sugar. The Calvin register 9 + 6 and the photon ledger 8-per-O2 are the two ends of one bill. Examiners adore questions that make you walk the corridor between the two floors — and now you own both ends.' },

    { kind: 'heading', text: 'Closing: One Genome, Many Jobs' },
    { kind: 'para', text: 'Why is a family tree the right model, rather than five separate organelles? Because the tree predicts everything you can check. One genome ring (120-160 kb, ~120 genes) carried by all. One ribosome class (70S-type) in all. One division habit (fission) in all. Costumes that change with light, tissue and season. Five jobs, one inheritance.' },
    { kind: 'para', text: 'The tree also explains the family\u2019s odd economics. A leaf builds chloroplasts it will never use for storage; a tuber builds amyloplasts it will never use for light. Tissue demand, not organelle ambition, picks the costume — because the proplastid arrives blank and the tissue\u2019s signals dress it. Where you plant the toy box decides what the toy box becomes.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) the stem: every plastid grows from a proplastid.',
      '(ii) the ring: every member carries the same circular plastome (120-160 kb, ~120 genes).',
      '(iii) the ribosomes: 70S-type in every member.',
      '(iv) the habit: every member divides by fission.',
      '(v) the costumes: chloroplast, chromoplast, amyloplast, elaioplast, proteinoplast — with leucoplast as the storage umbrella and etioplast as the stalled green.',
    ] },
    { kind: 'para', text: 'The exam map follows the same lines. NEET prices the structure register — grana, stroma, thylakoids, the plastid genome. IBO prices the family tree and its interconversions. AP Biology prices the pigment formulas and the endosymbiotic connection. Learn the tree once and every variant question folds back onto it.' },
    { kind: 'para', text: 'One more habit worth forming now: whenever this lesson quotes a register, it came from pin_check_cell5.py\u2019s 109-check engine, which computed it before any prose was written. The 7.24 and 9.66 divisions, the 893.5 and 907.5 and 536.9 masses, the 100-2000 thylakoid ladder, the 9 + 6 ledger — all machine-checked. When you revise, recompute three of them by hand; when you write an exam, trust the register and spend your working memory on the reasoning.', },
    { kind: 'para', text: 'A final proportion for perspective: the plastid\u2019s ~120 genes still need the nucleus for most of its proteins — the same import economy lesson 5.2 priced at 98.82% for mitochondria. The plastid\u2019s import share is smaller but the principle is identical: two genomes, one organelle, a customs service at the envelope. The family\u2019s independence is always partial, and the split is priced per organelle.', },
    { kind: 'para', text: 'And that customs service explains the last shared habit: division by fission needs an even split of BOTH genomes — the ring copied before the pinch, the imported proteins already stocked. The cell cannot build a plastid de novo, so every daughter cell must receive its supply already packaged. Organelle inheritance is courier work, and fission is the packing step.', },
    { kind: 'para', text: 'Three exam edges to hold explicitly. Edge one: the leucoplast umbrella — any question naming it wants one of the three storage sisters. Edge two: the C40H56 twins — same formula, different folds, different colors; the classic distractor claims different formulas. Edge three: the etioplast — pale but NOT a leucoplast; it is a waiting chloroplast. Each edge is one sentence, and each sentence dissolves a whole family of wrong options.' },
    { kind: 'para', text: 'And a final word on why this lesson earns its place in an energy chapter. The plastids are not the mitochondrion\u2019s quiet cousins — they are the ENTRY of energy into the living world. The mitochondrion burns what the chloroplast builds. Lesson 5.1 taught the furnace; this lesson taught the field where the fuel grows. One family, both ends of the fire.' },
    { kind: 'para', text: 'One last connection closes the chapter\u2019s circuit. The chloroplast\u2019s oxygen — the O2 of lesson 5.1\u2019s photolysis register — is the very oxygen the mitochondrion burns in its Complex IV. The plastid\u2019s exhaust is the mitochondrion\u2019s fuel; the mitochondrion\u2019s exhaust, CO2, is the plastid\u2019s raw stock. Two organelles, one cycle, running the planet. The family tree of this lesson sits inside that loop — and now you hold every vertex of it.', },
    { kind: 'para', text: 'And a word about the family\u2019s exam personality: it rewards STRUCTURE over trivia. Questions rarely ask "how many plastid kinds are there" and usually ask "which kind does this job" or "what converts into what". Answering those needs the TREE, not a list — which is why this lesson spent its length on the tree\u2019s logic rather than a gazetteer of plastid types. Build the tree once in your notes; the questions are its shadow.', },
    { kind: 'para', text: 'Last, a proud note on the chapter\u2019s method: every number in all four lessons was computed and pinned BEFORE the first sentence was written — the verify-first engine law. The family tree you now hold is not just beautiful; it is load-bearing, checked at 109 points, and ready for any examiner\u2019s inspection. Learn it once, keep it forever.', },
    { kind: 'para', text: 'A study plan in one breath: draw the family tree from memory (proplastid, five costumes, the leucoplast bracket); recite the registers (120-160 kb, ~120 genes, 7.24x-9.66x; C55H72MgN4O5 at ~893.5; C55H70MgN4O6 at ~907.5; the C40H56 twins at ~536.9; 9 ATP + 6 NADPH per G3P; 5 + 1 = 6); walk the two timelines (ripening green-to-red; greening proplastid-etioplast-chloroplast). Three draws, three recitals, two walks — and this lesson is yours.', },
    { kind: 'terms', items: [
      { term: 'plastid', def: 'The family name for the organelles descended from a cyanobacterium — chloroplasts, chromoplasts, amyloplasts and kin.' },
      { term: 'proplastid', def: 'The small, blank stem organelle every plastid grows from.' },
      { term: 'chloroplast', def: 'The green plastid: 4-6 um, grana of 10-20 thylakoids each, 10-100 grana, the site of photosynthesis.' },
      { term: 'chromoplast', def: 'The colored plastid; a ripening fruit\u2019s chloroplasts become chromoplasts full of carotenoid pigments.' },
      { term: 'amyloplast', def: 'The starch-storage plastid; dense starch grains make it a gravity sensor (statolith) in root caps.' },
      { term: 'leucoplast', def: 'The colorless umbrella name for the non-green storage plastids (amylo-, elaio-, proteino-).' },
      { term: 'etioplast', def: 'The pale plastid of a dark-grown seedling; its prolamellar body unrolls into thylakoids at first light.' },
      { term: 'plastome', def: 'The plastid\u2019s own circular genome: ~120-160 kb, ~120 genes — 7.24x-9.66x the human mtDNA ring.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'Exam Corner', text: 'NEET asks plastid structure directly (grana, stroma, 70S ribosomes, the plastid genome). IBO prices the family tree and its interconversions. AP Biology pairs the pigment formulas with endosymbiosis. The C40H56 twins — lycopene red, beta-carotene orange, same formula, same ~536.9 g/mol — are a favorite conceptual trap.' },

    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'Name the family head that every plastid grows from, and the five job-bearing members of the family.',
          solution: [
            'Sol. Every plastid begins as a blank stem organelle.',
            'Now, that stem is the proplastid.',
            'So, its five job-bearing descendants are the chloroplast, chromoplast, amyloplast, elaioplast and proteinoplast.',
            'Hence, one stem, five trades — with leucoplast as the colorless umbrella over the storage wing.',
          ],
          answer: 'Proplastid; chloroplast, chromoplast, amyloplast, elaioplast, proteinoplast.',
        },
        {
          q: 'Which plastid fills a potato tuber, and which colors a ripe tomato?',
          solution: [
            'Sol. Match the job to the family member.',
            'Now, starch storage is the amyloplast\u2019s trade — the tuber is its pantry.',
            'So, fruit color is the chromoplast\u2019s trade — lycopene fills the ripe tomato.',
            'Hence, potato = amyloplast, tomato = chromoplast.',
          ],
          answer: 'Amyloplast in the potato; chromoplast in the tomato.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Describe the plastome: size range, shape, and rough gene count.',
          solution: [
            'Sol. The plastid carries its own genome.',
            'Now, it is a circular DNA of about 120-160 kilobase pairs.',
            'So, it holds roughly 120 genes — far more than the mtDNA ring\u2019s 13 protein genes.',
            'Hence, plastome: circular, ~120-160 kb, ~120 genes.',
          ],
          answer: 'Circular, ~120-160 kb, ~120 genes.',
        },
        {
          q: 'Compute the plastome-to-mtDNA size ratio at both ends of the register (120 kb and 160 kb vs 16,569 bp).',
          figures: [{ caption: 'The two rings: 120-160 kb vs 16,569 bp — the 7.24x-9.66x comparison.', svg: cell5CSol1() }],
          solution: [
            'Sol. Divide the plastome sizes by the mtDNA size.',
            'Now, $120000 \\div 16569 = 7.24$.',
            'So, $160000 \\div 16569 = 9.66$.',
            'Hence, the plastome is 7.24x-9.66x the mtDNA ring — the chloroplast kept more of its guest genome.',
          ],
          answer: '120000/16569 = 7.24; 160000/16569 = 9.66 — a 7.24x-9.66x ratio.',
        },
        {
          q: 'Build the thylakoid ladder: thylakoids per granum × grana per chloroplast.',
          solution: [
            'Sol. A granum stacks 10-20 thylakoids.',
            'Now, a chloroplast carries 10-100 grana.',
            'So, multiply the ends: $10 \\times 10 = 100$ and $20 \\times 100 = 2000$.',
            'Hence, 100-2000 thylakoids per chloroplast — a folded solar roof.',
          ],
          answer: '10-20 × 10-100 = 100-2000 thylakoids per chloroplast.',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Give the chlorophyll a and b formulas, name the metal both carry, and state the a:b ratio register.',
          solution: [
            'Sol. Chlorophyll a is C55H72MgN4O5; chlorophyll b is C55H70MgN4O6.',
            'Now, both formulas carry one central Mg atom — the light-capturing seat.',
            'So, land-plant leaves run the mix at roughly 3:1 a to b.',
            'Hence, formulas pinned, metal named (magnesium), ratio ~3:1.',
          ],
          answer: 'a: C55H72MgN4O5; b: C55H70MgN4O6; central Mg; a:b ≈ 3:1.',
        },
        {
          q: 'Compute the mass of chlorophyll a from atomic masses (C 12.011, H 1.008, Mg 24.305, N 14.007, O 15.999) to 1 decimal place.',
          figures: [{ caption: 'The pigment mass bars: 893.5, 907.5, and the C40H56 twins at 536.9.', svg: cell5CFig3() }],
          solution: [
            'Sol. Multiply and add: $55 \\times 12.011 = 660.605$.',
            'Now, $72 \\times 1.008 = 72.576$; Mg 24.305; $4 \\times 14.007 = 56.028$; $5 \\times 15.999 = 79.995$.',
            'So, sum them: $660.605 + 72.576 + 24.305 + 56.028 + 79.995 = 893.5$.',
            'Hence, chlorophyll a weighs about 893.5 g/mol (b computes to ~907.5).',
          ],
          answer: '≈ 893.5 g/mol.',
        },
        {
          q: 'Lycopene and beta-carotene share the formula C40H56. Compute that formula\u2019s mass, and explain how one formula can show two colors.',
          solution: [
            'Sol. Count the atoms: 40 C and 56 H.',
            'Now, $40 \\times 12.011 = 480.44$ and $56 \\times 1.008 = 56.448$.',
            'So, the total is $480.44 + 56.448 = 536.9$ g/mol — the same for both pigments.',
            'Hence, the color comes from the folded shape (which wavelengths it absorbs), not the recipe — lycopene red, beta-carotene orange.',
          ],
          answer: 'C40H56 ≈ 536.9 g/mol; the fold shape, not the formula, sets the color.',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Read the Calvin ledger: how many ATP and NADPH does one G3P cost, split into its phases?',
          figures: [{ caption: 'The Calvin ledger: 6 reduction ATP + 3 regeneration ATP = 9, plus 6 NADPH.', svg: cell5CSol2() }],
          solution: [
            'Sol. The ledger runs in the stroma.',
            'Now, reduction takes 6 ATP and 6 NADPH per G3P.',
            'So, regeneration of the CO2-acceptor takes 3 more ATP.',
            'Hence, $6 + 3 = 9$ ATP and 6 NADPH per G3P — the sugar factory\u2019s price tag.',
          ],
          answer: '9 ATP (6 + 3) and 6 NADPH per G3P.',
        },
        {
          q: 'Show the carbon conservation at Rubisco: RuBP (5C) + CO2 (1C) → 2 × 3-PGA.',
          solution: [
            'Sol. Count the carbons entering.',
            'Now, $5 + 1 = 6$ carbons enter the step.',
            'So, the split leaves two 3-carbon molecules: $2 \\times 3 = 6$.',
            'Hence, 6 in, 6 out — nothing lost, the cycle can keep rolling.',
          ],
          answer: '5 + 1 = 2 × 3 = 6 carbons conserved.',
        },
        {
          q: 'Name the oil and protein storage plastids, and give the umbrella word for the whole colorless storage wing.',
          solution: [
            'Sol. The storage wing has three named trades.',
            'Now, elaioplasts store oil; proteinoplasts store protein; amyloplasts store starch.',
            'So, the umbrella word for the colorless storage plastids is leucoplast.',
            'Hence, oil = elaioplast, protein = proteinoplast, umbrella = leucoplast.',
          ],
          answer: 'Elaioplast (oil), proteinoplast (protein); leucoplast is the umbrella term.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Why is a dark-grown seedling pale, and what exactly happens at first light?',
          figures: [{ caption: 'The greening sequence: proplastid to etioplast (prolamellar body) to chloroplast.', svg: cell5CSol3() }],
          solution: [
            'Sol. In the dark the plastid cannot finish its costume.',
            'Now, it stalls as an etioplast, with its membranes coiled in a prolamellar body.',
            'So, at first light the lattice unrolls into thylakoids, grana stack, chlorophyll builds — the shoot greens in hours.',
            'Hence, pale seedling = waiting kitchen; light opens it.',
          ],
          answer: 'Dark stalls the plastid as an etioplast; light unrolls the prolamellar body into thylakoids and greens the seedling.',
        },
        {
          q: 'Explain the statolith trick: why does starch density make amyloplasts the root\u2019s gravity sensors?',
          solution: [
            'Sol. Starch is denser than the cytoplasm around it.',
            'Now, so an amyloplast in a root-cap cell sinks and settles at the low side.',
            'So, the cell reads where it settled — and the root learns which way is down.',
            'Hence, the starch pantry doubles as a plumb line.',
          ],
          answer: 'Dense starch grains sink; the settling position tells the cell gravity\u2019s direction.',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Derive the plastome-ratio register from raw numbers and say what it implies about how much guest genome each organelle kept.',
          solution: [
            'Sol. Take the register ends against the mtDNA ring.',
            'Now, $120000 \\div 16569 = 7.24$ and $160000 \\div 16569 = 9.66$.',
            'So, the plastome runs 7.24x-9.66x longer, holding ~120 genes against mtDNA\u2019s 13 proteins.',
            'Hence, the chloroplast kept roughly 10x more of its cyanobacterial genome than the mitochondrion kept of its alpha-proteobacterial one.',
          ],
          answer: '7.24x-9.66x longer; ~120 genes vs 13 — the plastid kept far more guest genome.',
        },
        {
          q: 'Essay: argue why the family tree (not five separate organelles) is the right model for the plastids, using only the pinned registers.',
          solution: [
            'Sol. A family makes predictions; five strangers make none.',
            'Now, every member carries the same ring (120-160 kb, ~120 genes) and the same 70S ribosomes.',
            'So, all divide by fission, all grow from proplastids, and costumes convert (chloroplast to chromoplast; etioplast to chloroplast).',
            'Hence, one genome, one ancestry, many jobs — the tree model explains everything the separate-organelles model cannot.',
          ],
          answer: 'Shared genome, ribosomes, fission and stem cell + real interconversions = one family tree.',
        },
      ] },
    ] },

    { kind: 'quiz', title: 'Check yourself — 5.3', items: [
      {
        q: 'Which organelle is the STEM of the whole plastid family — the one every colored or storage plastid grows from?',
        options: [
          'The etioplast',
          'The chloroplast',
          'The proplastid',
          'The chromoplast',
          'The leucoplast',
        ],
        answer: 2,
        explain: 'Every plastid begins as a proplastid — the small blank stem organelle of the family. Option A is the stalled dark-grown form, options B and D are two of the job-bearing descendants, and option E is the umbrella word for the colorless STORAGE members, not the stem.',
      },
      {
        q: 'Which plastid fills a potato tuber with its stored product?',
        options: [
          'The chromoplast',
          'The amyloplast',
          'The chloroplast',
          'The elaioplast',
          'The proteinoplast',
        ],
        answer: 1,
        explain: 'The tuber\u2019s plastids are amyloplasts — starch pantries packing dense white grains. Option A colors fruit, option C photosynthesizes in leaves, option D stores oil, and option E stores protein. The potato\u2019s weight is mostly amyloplast work.',
      },
      {
        q: 'The plastome is a circular genome of about 120-160 kb. Compared with the 16,569 bp human mtDNA ring, it is roughly:',
        options: [
          'The same size',
          'Half the size',
          'About 1200 times longer',
          'Shorter, because chloroplasts need fewer proteins',
          '7.24x-9.66x longer, with ~120 genes vs 13 protein genes',
        ],
        answer: 4,
        explain: 'The register computes both ends: $120000 \\div 16569 = 7.24$ and $160000 \\div 16569 = 9.66$, and the plastome holds ~120 genes against the ring\u2019s 13 proteins. Options A, B and D contradict the division; option C confuses base pairs with gene counts.',
      },
      {
        q: 'Lycopene and beta-carotene show different colors. What do they share?',
        options: [
          'Nothing at all — different formulas, masses and elements',
          'Only the mass, not the formula',
          'The same central magnesium atom',
          'The same formula C40H56 and the same mass ~536.9 g/mol — the fold sets the color',
          'The same 55-carbon backbone as chlorophyll',
        ],
        answer: 3,
        explain: 'Both carotenoids are C40H56 — 40 carbons, 56 hydrogens — computing to $40 \\times 12.011 + 56 \\times 1.008 \\approx 536.9$ g/mol. The colors differ because the folded shape absorbs different wavelengths. Option B denies the shared formula; option D belongs to chlorophyll; option E is the 55-carbon chlorophyll skeleton, not C40H56.',
      },
      {
        q: 'A seedling grows in complete darkness, then meets its first light. What happens to its plastids?',
        options: [
          'Chromoplasts ripen into chloroplasts',
          'The plastids die and are replaced from the nucleus',
          'Nothing — darkness is permanent',
          'Amyloplasts become chromoplasts',
          'Etioplasts unroll their prolamellar body into thylakoids and the shoot greens',
        ],
        answer: 4,
        explain: 'In the dark the plastid stalls as an etioplast with its membranes coiled into a prolamellar body; first light unrolls that lattice into thylakoids, grana stack up, and chlorophyll floods in. Option A runs the ripening interconversion backwards; options B and D invent transitions; option C denies the greening that any windowsill seedling shows.',
      },
    ] },
  ],
}

/* ==================================================================
 * seat D — lesson 5.4 'The Maternal Lineage'
 * Cell Biology ch.5 'The Energy Organelles'
 * (EXAM-GAP LANE RUN 57 — ORCHESTRATOR DIRECT-WRITE: the wave and the
 * first solo relaunch died empty twice for seats B/C/D, so this file is
 * built by the orchestrator on the banked spec spec-cell504.md — the
 * run-56 seat-C ladder, runs 5-27 and every solo relaunch since.)
 *
 * Every fact below is pinned in
 * docs/research/cell-ch05-wip/pin_check_cell5.py (109/109 GREEN, run
 * BEFORE any prose this session): the mtDNA register (16,569 bp circular
 * double-stranded; 37 genes = 13 proteins + 22 tRNAs + 2 rRNAs (12S +
 * 16S); no introns; complex rosters 7 (ND1-6 + ND4L) + 1 (cytochrome b)
 * + 3 (COX I-III) + 2 (ATP6 + ATP8) = 13; the D-loop ~1100 bp = 6.64%;
 * copies 2-10 per organelle, liver 1000-2000 organelles -> 2,000-20,000
 * copies, oocyte ~100,000), the nuclear share (13/1100 = 1.18%,
 * 98.82% nuclear), the bottleneck census (p = 0.4: Var 0.012 / SD 0.1095
 * at n = 20 vs Var 0.048 / SD 0.2191 at n = 5, the x4 law), the 60-90%
 * threshold register, the disease register (LHON m.11778G>A 1988 ND4;
 * MELAS m.3243A>G 1990 tRNA-Leu; MERRF m.8344A>G tRNA-Lys), the pedigree
 * arithmetic (mother of 3 -> 3 children -> 6 grandchildren: 9 descendants
 * inherit, paternal contribution 0) and the Eve register (Cann,
 * Stoneking, Wilson 1987 Nature; ~150,000-200,000 years; one woman among
 * many). Quiz key D: [4, 2, 0, 3, 4]. Ground: OpenStax Biology 2e ch.7
 * (CC BY, cited as ground, reproduced nowhere) + the 1987 literature pin.
 * STUDY-NEVER-REPRODUCE: every sentence, figure, exercise and quiz
 * item below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat D palette + font (the vivid figure palette — warm hues only)   */
/* ------------------------------------------------------------------ */
const c5d = {
  structure: '#16a34a',
  ink: '#166534',
  mid: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
}
const f5d = 'ui-sans-serif, system-ui, sans-serif'
const r5d = (v: number): number => Math.round(v * 100) / 100

const t5d = (
  x: number, y: number, s: string, size = 12, fill = c5d.tealInk,
  anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal',
): string =>
  `<text stroke="${c5d.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r5d(x)}" y="${r5d(y)}" font-family="${f5d}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const ln5d = (x1: number, y1: number, x2: number, y2: number, w = 1.6, col = c5d.structure, dash = ''): string =>
  `<line x1="${r5d(x1)}" y1="${r5d(y1)}" x2="${r5d(x2)}" y2="${r5d(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const box5d = (x: number, y: number, w: number, h: number, col = c5d.structure, fill = 'none', rx = 8): string =>
  `<rect x="${r5d(x)}" y="${r5d(y)}" width="${r5d(w)}" height="${r5d(h)}" rx="${rx}" stroke="${col}" stroke-width="1.8" fill="${fill}"/>`

const ell5d = (cx: number, cy: number, rx: number, ry: number, col = c5d.structure, fill = 'none', w = 2): string =>
  `<ellipse cx="${r5d(cx)}" cy="${r5d(cy)}" rx="${r5d(rx)}" ry="${r5d(ry)}" stroke="${col}" stroke-width="${w}" fill="${fill}"/>`

const arr5d = (x1: number, y1: number, x2: number, y2: number, col = c5d.orange, w = 2.2): string => {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const L = 9
  const p1 = `${r5d(x2)},${r5d(y2)}`
  const p2 = `${r5d(x2 - L * Math.cos(a - 0.45))},${r5d(y2 - L * Math.sin(a - 0.45))}`
  const p3 = `${r5d(x2 - L * Math.cos(a + 0.45))},${r5d(y2 - L * Math.sin(a + 0.45))}`
  return ln5d(x1, y1, x2, y2, w, col) +
    `<polygon points="${p1} ${p2} ${p3}" fill="${col}"/>`
}

const circ5d = (cx: number, cy: number, rr: number, col = c5d.amber, fill = 'none', w = 2): string =>
  `<circle cx="${r5d(cx)}" cy="${r5d(cy)}" r="${r5d(rr)}" stroke="${col}" stroke-width="${w}" fill="${fill}"/>`

/* ------------------------------------------------------------------ */
/* Fig 1 — the mtDNA ring map                                          */
/* ------------------------------------------------------------------ */
const cell5DFig1 = (): string => {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 400 250" role="img" aria-label="The 16,569 base-pair mtDNA ring showing the D-loop control region of about 1100 base pairs and the three gene classes: 13 proteins, 22 tRNAs, 2 rRNAs" xmlns="http://www.w3.org/2000/svg">`)
  const cx = 140, cy = 120
  // the ring
  parts.push(circ5d(cx, cy, 76, c5d.structure, 'none', 3))
  // D-loop sector (top-right arc)
  parts.push(`<path d="M ${r5d(cx + 76 * 0.94)} ${r5d(cy - 76 * 0.34)} A 76 76 0 0 0 ${r5d(cx + 26)} ${r5d(cy - 71.5)}" stroke="${c5d.orange}" stroke-width="10" fill="none" stroke-linecap="round"/>`)
  parts.push(t5d(250, cy - 58, 'D-loop', 11.5, c5d.orange, 'end', 'bold'))
  parts.push(t5d(250, cy - 44, '~1100 bp = 6.64%', 10, c5d.orange, 'end'))
  // gene class sectors marked with dots
  const dots: Array<[number, number, string]> = [
    [cx - 66, cy - 38, c5d.amber], [cx - 30, cy - 68, c5d.amber], [cx + 6, cy - 74, c5d.amber],
    [cx - 72, cy + 10, c5d.teal], [cx - 60, cy + 42, c5d.teal], [cx - 30, cy + 66, c5d.teal],
    [cx + 16, cy + 72, c5d.teal], [cx + 54, cy + 50, c5d.teal], [cx + 70, cy + 16, c5d.teal],
    [cx - 8, cy + 10, c5d.mid], [cx + 14, cy - 26, c5d.mid], [cx - 38, cy + 6, c5d.mid],
  ]
  for (const [dx, dy, col] of dots) parts.push(circ5d(dx, dy, 5, col, col, 1.2))
  // legend
  parts.push(box5d(258, 74, 130, 108, c5d.structure, c5d.panel, 10))
  parts.push(t5d(323, 96, 'the ring', 12, c5d.ink, 'middle', 'bold'))
  parts.push(t5d(323, 114, '16,569 bp, circular', 10.5, c5d.tealInk, 'middle'))
  parts.push(circ5d(276, 130, 5, c5d.amber, c5d.amber, 1.2))
  parts.push(t5d(288, 134, '13 protein genes', 10.5, c5d.ink, 'start'))
  parts.push(circ5d(276, 148, 5, c5d.teal, c5d.teal, 1.2))
  parts.push(t5d(288, 152, '22 tRNA genes', 10.5, c5d.ink, 'start'))
  parts.push(circ5d(276, 166, 5, c5d.mid, c5d.mid, 1.2))
  parts.push(t5d(288, 170, '2 rRNA genes', 10.5, c5d.ink, 'start'))
  parts.push(t5d(323, 196, '13 + 22 + 2 = 37', 12, c5d.orange, 'middle', 'bold'))
  parts.push(t5d(323, 212, 'no introns — compact', 10, c5d.teal, 'middle'))
  parts.push(t5d(140, 228, 'every job on one small circle', 11, c5d.tealInk, 'middle', 'bold'))
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Fig 2 — the maternal pedigree                                       */
/* ------------------------------------------------------------------ */
const cell5DFig2 = (): string => {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 400 240" role="img" aria-label="A pedigree: an affected mother passes her ring to all three children, and those children pass it to all six grandchildren, while the fathers pass nothing" xmlns="http://www.w3.org/2000/svg">`)
  // grandmother (mother)
  parts.push(circ5d(200, 44, 16, c5d.orange, c5d.panel, 2.4))
  parts.push(t5d(200, 22, 'grandmother', 11.5, c5d.ink, 'middle', 'bold'))
  parts.push(t5d(200, 76, 'carries the ring', 9.5, c5d.orange, 'middle'))
  // three children
  const kids = [110, 200, 290]
  for (const kx of kids) {
    parts.push(ln5d(200, 62, kx, 118, 1.8, c5d.structure))
    parts.push(circ5d(kx, 130, 15, c5d.structure, c5d.panel2, 2.2))
  }
  parts.push(t5d(200, 104, 'all 3 children inherit (each circle = one ring carrier)', 10, c5d.tealInk, 'middle', 'bold'))
  // grandchildren: two of the children have 3 each
  for (const gx of [72, 110, 148]) {
    parts.push(ln5d(110, 146, gx, 196, 1.6, c5d.structure))
    parts.push(circ5d(gx, 208, 12, c5d.structure, c5d.panel2, 2))
  }
  for (const gx of [262, 300, 338]) {
    parts.push(ln5d(290, 146, gx, 196, 1.6, c5d.structure))
    parts.push(circ5d(gx, 208, 12, c5d.structure, c5d.panel2, 2))
  }
  parts.push(t5d(200, 178, 'all 6 grandchildren inherit', 10, c5d.tealInk, 'middle', 'bold'))
  // the father crossed out
  parts.push(circ5d(322, 44, 16, c5d.red, 'none', 2.4))
  parts.push(ln5d(312, 34, 332, 54, 2.4, c5d.red))
  parts.push(t5d(322, 22, 'father', 11.5, c5d.ink, 'middle', 'bold'))
  parts.push(t5d(322, 76, 'passes 0', 9.5, c5d.red, 'middle', 'bold'))
  // the count box
  parts.push(box5d(130, 196, 140, 34, c5d.amber, c5d.panel, 8))
  parts.push(t5d(200, 210, '3 + 6 = 9 descendants', 11, c5d.ink, 'middle', 'bold'))
  parts.push(t5d(200, 224, 'paternal contribution: 0', 10, c5d.red, 'middle'))
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Fig 3 — the bottleneck drift                                        */
/* ------------------------------------------------------------------ */
const cell5DFig3 = (): string => {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 400 220" role="img" aria-label="The bottleneck: a funnel narrows a mother's mixed pool to 20 or 5 founder molecules, and the spread of the children's fractions grows from 0.1095 to 0.2191" xmlns="http://www.w3.org/2000/svg">`)
  // mother pool
  parts.push(ell5d(200, 40, 120, 26, c5d.orange, c5d.panel, 2.2))
  parts.push(t5d(200, 44, 'mother\u2019s pool: 40% mutant', 11, c5d.ink, 'middle', 'bold'))
  // funnel to n=20
  parts.push(ln5d(140, 58, 130, 96, 1.8, c5d.structure))
  parts.push(ln5d(260, 58, 270, 96, 1.8, c5d.structure))
  parts.push(box5d(118, 96, 164, 30, c5d.structure, c5d.panel2, 8))
  parts.push(t5d(200, 108, 'founder pool n = 20', 10.5, c5d.ink, 'middle', 'bold'))
  parts.push(t5d(200, 120, 'SD 0.1095', 10, c5d.teal, 'middle'))
  // funnel to n=5
  parts.push(ln5d(140, 130, 160, 164, 1.8, c5d.amber))
  parts.push(ln5d(260, 130, 240, 164, 1.8, c5d.amber))
  parts.push(box5d(148, 164, 104, 30, c5d.amber, c5d.panel, 8))
  parts.push(t5d(200, 176, 'n = 5', 10.5, c5d.ink, 'middle', 'bold'))
  parts.push(t5d(200, 188, 'SD 0.2191 — 4x the spread', 10, c5d.orange, 'middle'))
  // the law on the right
  parts.push(box5d(292, 96, 96, 98, c5d.tealInk, 'none', 8))
  parts.push(t5d(340, 116, 'Var =', 11, c5d.tealInk, 'middle'))
  parts.push(t5d(340, 132, 'p(1-p)/n', 11, c5d.tealInk, 'middle', 'bold'))
  parts.push(t5d(340, 152, 'p = 0.4', 10, c5d.teal, 'middle'))
  parts.push(t5d(340, 168, 'n=20: 0.012', 10, c5d.teal, 'middle'))
  parts.push(t5d(340, 184, 'n=5: 0.048', 10, c5d.teal, 'middle'))
  parts.push(t5d(200, 212, 'a smaller founder pool drifts four times faster', 11, c5d.tealInk, 'middle', 'bold'))
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Fig 4 — the threshold curve                                         */
/* ------------------------------------------------------------------ */
const cell5DFig4 = (): string => {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 400 232" role="img" aria-label="Severity rises as the mutant fraction crosses a tissue threshold between 60 and 90 percent, with three tissue bars" xmlns="http://www.w3.org/2000/svg">`)
  // axes
  parts.push(ln5d(52, 30, 52, 176, 1.8, c5d.ink))
  parts.push(ln5d(52, 176, 372, 176, 1.8, c5d.ink))
  parts.push(t5d(24, 100, 'severity', 10, c5d.ink, 'middle'))
  parts.push(t5d(120, 196, 'mutant fraction (%)', 10, c5d.ink, 'middle'))
  // threshold band 60-90%
  parts.push(`<rect x="${r5d(52 + 0.6 * 300)}" y="30" width="${r5d(0.3 * 300)}" height="146" fill="${c5d.panel2}" opacity="0.85"/>`)
  parts.push(ln5d(52 + 0.6 * 300, 30, 52 + 0.6 * 300, 176, 1.4, c5d.orange, '5 3'))
  parts.push(ln5d(52 + 0.9 * 300, 30, 52 + 0.9 * 300, 176, 1.4, c5d.orange, '5 3'))
  parts.push(t5d(170, 44, 'threshold 60-90%', 10.5, c5d.orange, 'middle', 'bold'))
  parts.push(t5d(52 + 0.6 * 300, 190, '60', 9.5, c5d.orange, 'middle'))
  parts.push(t5d(52 + 0.9 * 300, 190, '90', 9.5, c5d.orange, 'middle'))
  // severity curve
  parts.push(`<path d="M ${r5d(52)} ${r5d(172)} C ${r5d(140)} ${r5d(168)}, ${r5d(52 + 0.55 * 300)} ${r5d(150)}, ${r5d(52 + 0.72 * 300)} ${r5d(92)}" stroke="${c5d.red}" stroke-width="2.6" fill="none"/>`)
  parts.push(`<path d="M ${r5d(52 + 0.72 * 300)} ${r5d(92)} C ${r5d(52 + 0.85 * 300)} ${r5d(56)}, ${r5d(52 + 0.92 * 300)} ${r5d(44)}, ${r5d(52 + 1.0 * 300)} ${r5d(38)}" stroke="${c5d.red}" stroke-width="2.6" fill="none"/>`)
  // tissue labels
  parts.push(t5d(64, 60, 'eye, muscle, brain — the energy-hungry tissues trip first', 10, c5d.tealInk, 'start'))
  parts.push(t5d(64, 78, 'low-demand tissues hold out longer', 10, c5d.teal, 'start'))
  parts.push(t5d(200, 216, 'why siblings with the same mother can differ in severity', 10.5, c5d.tealInk, 'middle', 'bold'))
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figures                                                    */
/* ------------------------------------------------------------------ */
const cell5DSol1 = (): string => {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 360 150" role="img" aria-label="The 37-gene ledger: 13 protein genes, 22 tRNA genes, 2 rRNA genes, and the complex rosters 7 plus 1 plus 3 plus 2 equal 13" xmlns="http://www.w3.org/2000/svg">`)
  const bars = [
    { y: 26, w: 156, label: 'proteins: 13', col: c5d.amber },
    { y: 56, w: 264, label: 'tRNAs: 22', col: c5d.teal },
    { y: 86, w: 24, label: 'rRNAs: 2 (12S + 16S)', col: c5d.mid },
  ]
  for (const b of bars) {
    parts.push(box5d(70, b.y, b.w, 20, b.col, b.col === c5d.mid ? c5d.panel : 'none', 5))
    parts.push(t5d(62, b.y + 14, b.label, 10.5, c5d.ink, 'end', 'bold'))
  }
  parts.push(t5d(180, 120, '13 + 22 + 2 = 37 genes', 12, c5d.orange, 'middle', 'bold'))
  parts.push(t5d(180, 138, 'the 13 proteins split 7 + 1 + 3 + 2 across Complexes I, III, IV and V', 10, c5d.teal, 'middle'))
  parts.push(`</svg>`)
  return parts.join('')
}

const cell5DSol2 = (): string => {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 360 150" role="img" aria-label="Two variance bars: 0.012 at a founder pool of 20 and 0.048 at a founder pool of 5, a fourfold jump" xmlns="http://www.w3.org/2000/svg">`)
  parts.push(box5d(80, 40, 90, 30, c5d.structure, c5d.panel2, 6))
  parts.push(t5d(125, 58, '0.012', 11, c5d.ink, 'middle', 'bold'))
  parts.push(t5d(70, 58, 'n=20', 10, c5d.ink, 'end', 'bold'))
  parts.push(box5d(80, 84, 180, 30, c5d.amber, c5d.panel, 6))
  parts.push(t5d(170, 102, '0.048', 11, c5d.ink, 'middle', 'bold'))
  parts.push(t5d(70, 102, 'n=5', 10, c5d.ink, 'end', 'bold'))
  parts.push(arr5d(272, 99, 296, 55, c5d.orange, 2))
  parts.push(t5d(296, 78, 'x4 drift', 10.5, c5d.orange, 'start', 'bold'))
  parts.push(t5d(180, 132, 'Var = 0.4 × 0.6 / n — the smaller pool wobbles four times more', 10, c5d.tealInk, 'middle'))
  parts.push(`</svg>`)
  return parts.join('')
}

const cell5DSol3 = (): string => {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 360 140" role="img" aria-label="A counting strip: one grandmother leaves three ring-carriers, then six more, totaling nine descendants; the father's line shows zero" xmlns="http://www.w3.org/2000/svg">`)
  parts.push(circ5d(60, 60, 15, c5d.orange, c5d.panel, 2.2))
  parts.push(t5d(60, 96, '1 carrier', 10, c5d.ink, 'middle', 'bold'))
  parts.push(arr5d(82, 60, 112, 60, c5d.structure, 2))
  for (let k = 0; k < 3; k++) parts.push(circ5d(136 + k * 24, 60, 12, c5d.structure, c5d.panel2, 2))
  parts.push(t5d(160, 96, '3 children', 10, c5d.ink, 'middle', 'bold'))
  parts.push(arr5d(216, 60, 246, 60, c5d.structure, 2))
  for (let k = 0; k < 6; k++) parts.push(circ5d(268 + (k % 3) * 24, 42 + Math.floor(k / 3) * 34, 12, c5d.structure, c5d.panel2, 2))
  parts.push(t5d(280, 96, '6 grandchildren', 10, c5d.ink, 'middle', 'bold'))
  parts.push(t5d(180, 124, '3 + 6 = 9 descendants carry her ring; the father\u2019s line: 0', 10.5, c5d.tealInk, 'middle', 'bold'))
  parts.push(`</svg>`)
  return parts.join('')
}

export const lessonCell5D: Lesson = {
  id: 'cell-the-maternal-lineage',
  number: '5.4',
  title: 'The Maternal Lineage',
  prerequisites: ['cell-the-two-power-plants', 'cell-the-endosymbiotic-evidence'],
  concepts: ['mtDNA', 'maternal inheritance', 'heteroplasmy', 'bottleneck', 'D-loop', 'haplogroup', 'LHON'],
  objectives: [
    'State the maternal law and say why the egg — not the sperm — carries the ring',
    'Read the mtDNA register: 16,569 bp, 37 genes in three classes, no introns',
    'Compute the bottleneck variance and the x4 drift law from p(1-p)/n',
    'Match the three disease registers (LHON, MELAS, MERRF) to their mutations',
    'Explain what the maternal lineage can and cannot tell, from pedigrees to Eve',
  ],
  sources: ['cann-1987', 'openstax-bio2e-ch7-respiration', 'ncert11-cell'],
  blocks: [
    { kind: 'heading', text: 'A Family Name Written in DNA' },
    { kind: 'para', text: 'Ask a simple question: where did your mtDNA come from? Not from your father. Your mitochondrial DNA came from your mother, hers from her mother, and so on — an unbroken chain of mothers running back through time. Fathers pass on nothing of it.' },
    { kind: 'para', text: 'Why? Look at the architecture of a fertilized egg. The sperm is a compact delivery van: it brings a nucleus and almost no cytoplasm. The egg is the whole workshop: nucleus, cytoplasm, and every organelle — including thousands of mitochondria. The power plants you run today came with the egg.' },
    { kind: 'para', text: 'Notice how differently this feels from nuclear inheritance. Your nuclear genome is a committee — half from each parent, shuffled at every generation by recombination. Your mtDNA is a single heirloom: one parent, one unbroken line, no shuffling. The committee blends; the heirloom accumulates. That single difference is why the ring can trace a family path the committee erases.', },
    { kind: 'para', text: 'The heirloom has one more property exams love: it never recombines. Nuclear chromosomes trade pieces every generation; the ring essentially never does. So a change on the ring rides forward intact, generation after generation, and two rings differ only by the changes each line collected on its own path. Clean records make clean history — section 6 turns that property into dates and forensic matches.', },
    { kind: 'para', text: 'Put the three properties side by side and the lesson\u2019s whole architecture appears: the ring is MATERNAL (one door), UNRECOMBINED (one path), and HIGH-COPY (thousands of records). One door, one path, many copies — the properties that make inheritance law, genealogy and forensics all possible. Everything that follows is one of these three properties, cashed out.', },
    { kind: 'para', text: 'The rare exception proves the design. If any paternal mitochondria sneak in, the egg recognizes and destroys them — the ubiquitin-tag register known from model organisms. Rare human paternal-leakage case reports exist, and the honest register names them. But the law stands: in essentially every child, mtDNA is maternal only.' },
    { kind: 'para', text: 'Where do the mother\u2019s mitochondria even come from, inside HER cell? From her mother, through her own egg — the same door. The ring has ridden a single vehicle for uncounted generations: the egg\u2019s cytoplasm, generation after generation. A sperm\u2019s mitochondria power its swim and are spent at the gate; the egg\u2019s mitochondria are the cargo that matters. Two vehicles, one survivor — and the survivor carries the record.', },
    { kind: 'para', text: 'Notice what this does to the very idea of a family tree. Your textbook family tree has four grandparent boxes. The ring\u2019s tree has ONE — your mother\u2019s mother. Your father\u2019s parents contributed half your nuclear committee and none of your ring. Both trees are true; they trace different property lines of the same cell. Keep both in view and the pedigree questions become two-color maps.', },
    { kind: 'para', text: 'One more everyday echo: identical twins share the same ring mix, and so do any siblings who drew the same bottleneck luck — the ring travels with the egg, not with age or lifestyle. Ring identity, egg identity: for inheritance purposes they are one and the same. That is why the egg is the only courier the register ever counts.', },
    { kind: 'para', text: 'So the door, the path and the courier are settled. What remains is the cargo itself — the small ring and its 37 genes — and that is exactly where the next section goes.', },
    { kind: 'callout', tone: 'definition', title: 'Maternal inheritance', text: 'Maternal inheritance is said to occur when a trait is passed only through mothers. In five-year-old words: the family ring is a necklace that every daughter and son receives, but only daughters can give it to the next generation.' },
    { kind: 'figure', caption: 'The maternal pedigree: an affected mother passes her ring to all 3 children and, through them, to all 6 grandchildren — 9 descendants; the father passes 0.', svg: cell5DFig2() },

    { kind: 'heading', text: 'The Small Ring with the Big Job' },
    { kind: 'para', text: 'The human mitochondrial genome is a circle 16,569 base pairs around — tiny next to the nucleus\u2019s billions, and yet packed with jobs. It carries exactly 37 genes: 13 proteins, 22 transfer RNAs, and 2 ribosomal RNAs (the 12S and 16S). Count: 13 + 22 + 2 = 37. And unlike nuclear genes, these have NO introns — every letter is business.' },
    { kind: 'para', text: 'The 13 proteins all serve one client: the respiration chain. The rosters: Complex I gets 7 (ND1 through ND6 plus ND4L), Complex III gets 1 (cytochrome b), Complex IV gets 3 (COX I-III), Complex V gets 2 (ATP6 and ATP8). Check: 7 + 1 + 3 + 2 = 13. These are lesson 5.1\u2019s ledger proteins — the ring kept the control room.' },
    { kind: 'para', text: 'One region of the ring is special: the **D-loop** (the control region), about 1100 base pairs — 1100 ÷ 16569 = 6.64% of the genome. It holds the switch that starts copying the ring, and its hypervariable segments mutate fast. Forensic scientists love that neighborhood, and section 6 shows why.' },
    { kind: 'para', text: 'Copies stack up fast. Each mitochondrion holds 2-10 rings. A liver cell runs ~1000-2000 mitochondria, so a liver cell carries 2 × 1000 = 2,000 up to 10 × 2000 = 20,000 rings. A human oocyte carries about 100,000. Where nuclear DNA exists in two copies per cell, the ring exists in the thousands.' },
    { kind: 'table', caption: 'The copy ladder: from one ring to the whole cell, the register at each rung', head: ['rung', 'register', 'the read'], rows: [
      ['one mitochondrion', '2-10 rings', 'a small library per power plant'],
      ['one liver cell', '1000-2000 mitochondria', 'the plant floor'],
      ['one liver cell\u2019s total', '2,000-20,000 rings', '2 × 1000 = 2,000 low; 10 × 2000 = 20,000 high'],
      ['one oocyte', '~100,000 rings', 'the whole inheritance vault in one cell'],
      ['nuclear DNA (compare)', '2 copies per cell', 'the committee against the heirloom'],
    ] },
    { kind: 'figure', caption: 'The mtDNA ring map: 16,569 bp, the D-loop (~1100 bp = 6.64%), and the three gene classes 13 + 22 + 2 = 37.', svg: cell5DFig1() },
    { kind: 'para', text: 'One honest division of labor closes the register. The mitochondrion needs about 1100 different proteins; the ring codes just 13. That is 13 ÷ 1100 = 1.18% — the other 98.82% are nuclear-encoded, built on cytoplasmic ribosomes, and imported (lesson 5.2\u2019s census). Small ring, big team.' },
    { kind: 'callout', tone: 'insight', title: 'Why the Small Ring Still Matters', text: 'Only 1.18% of the proteins, yet the ring is indispensable: its 13 proteins are the core of Complexes I, III, IV and V — the exact steps where lesson 5.1\u2019s proton ladder is built. The nucleus can replace a worker; it cannot replace the workshop floor. The ring kept what could not be shipped.' },
    { kind: 'para', text: 'And the ring\u2019s tiny size is itself a clue to its past — the same reduction lesson 5.2 priced at 1.18%. A free-living alpha-proteobacterium carries thousands of genes; the ring\u2019s 37 are what remained after a billion years of outsourcing. Reading the ring, you are reading a guest\u2019s diary with most pages moved to the host\u2019s library — and the thirteen pages that stayed home are the ones the house could never rewrite.', },
    { kind: 'para', text: 'The ring\u2019s density surprises people too. Thirty-seven genes in 16,569 bp is tight packing — barely any spacer DNA between them, some genes overlapping, no introns anywhere. Compare the nuclear genome, where genes sit in oceans of spacer. The ring reads like a pocket notebook; the nucleus like a furnished library. Compression is another bacterial habit the guest never dropped.', },

    { kind: 'heading', text: 'Mother Passes All, Father Passes None' },
    { kind: 'para', text: 'Now run the pedigree arithmetic. A mother whose ring carries a change has 3 children. Every child receives her mitochondria: 3 of 3. Two of them grow up and have 3 children each. Every grandchild receives her ring: 6 of 6. Total descendants carrying the grandmother\u2019s mtDNA: 3 + 6 = 9. The fathers in this story: 0 passed, every time.' },
    { kind: 'para', text: 'Sons matter in a quiet way. A son RECEIVES his mother\u2019s ring and carries it all his life — but he cannot pass it on. Only daughters hand the necklace to the next generation. So the surname line and the mtDNA line diverge: names follow fathers, rings follow mothers, and neither follows the other.' },
    { kind: 'para', text: 'That divergence makes mtDNA genealogy deliciously counterintuitive. A man\u2019s ring connects him to his mother\u2019s mother\u2019s mother — a line with NO men in it at all, not even himself as a passer. Two men with the same mother share a ring line; two brothers\u2019 children do not. Exams exploit exactly this: the son who carries but cannot transmit, the daughter who transmits everything. Draw the necklace and the answers fall out.', },
    { kind: 'para', text: 'This gives genealogy a clean instrument. Any two people sharing a mother-line ancestor share their D-loop sequence; any two people related only through fathers do not. The ring keeps a single unedited record of one specific family path — the mother-line.' },
    { kind: 'para', text: 'And the instrument is CHEAP to use. Because the ring rides in thousands of copies, a small sample of any tissue yields enough rings to read — no special preservation needed. Cheek swab, blood spot, hair shaft: all carry the record. Genealogy companies and forensic labs both built on that convenience. A cheap key to a clean lock — the mother-line\u2019s gift to anyone who wants to open it.', },
    { kind: 'para', text: 'One caution keeps the instrument honest: the ring reads only the MOTHER-line, so a match proves one specific thread — nothing about the other ancestors. Two people with matching D-loops share a mother-line ancestor somewhere in time, not necessarily a recent one. The lock is clean but the key opens one door. Exams reward students who state the limit as crisply as the power.', },
    { kind: 'example', title: 'Draw the teaching pedigree in numbers: one affected grandmother, 3 children, 6 grandchildren — count carriers and non-carriers.', steps: [
      'Sol. The grandmother carries the changed ring: 1 carrier.',
      'Now, all 3 children inherit her mitochondria: 3 carriers.',
      'So, all 6 grandchildren inherit it through their parent: 6 carriers.',
      'Hence, 9 carriers in the line — and the fathers in every generation pass exactly 0.',
    ], answer: '1 + 3 + 6 = 9 carriers on the mother-line; paternal contribution 0.' },
    { kind: 'para', text: 'A quiet corollary follows, and genetic counselors use it daily: mtDNA disease shows NO father-to-child transmission, ever, in the family history. When a pedigree shows a condition appearing in every generation through mothers only, the ring belongs at the top of the differential list. Nuclear stories — dominant, recessive, X-linked — each fail some part of that pattern; the ring\u2019s story fits it exactly.', },
    { kind: 'para', text: 'The corollary cuts both ways, and exam papers use the reverse too: a condition passing father to son and mother to daughter with equal ease is NOT mtDNA — whatever else it is. Excluding the ring is as informative as including it, and the exclusion is a one-line argument: the sperm\u2019s cytoplasm never delivers the ring. Two sentences of architecture, four pedigree patterns resolved.', },
    { kind: 'para', text: 'Draw the exclusion once and it generalizes: any trait riding the nuclear committee — half from each parent — can pass through fathers. Any trait riding the ring cannot. One glance at a pedigree\u2019s transmission arrows, one comparison with the single-door rule, and the molecular basis is assigned before a single test runs. The ring\u2019s law is diagnostic geometry.', },

    { kind: 'heading', text: 'The Bottleneck and the Threshold' },
    { kind: 'para', text: 'Here is the subtlety that makes inheritance interesting. A mother\u2019s eggs are not copies of each other. When an egg is made, only a SMALL FOUNDER POOL of its mtDNA molecules seeds it — the **bottleneck**. Sample a few molecules from a mixed jar, and the sample\u2019s mix will wobble around the jar\u2019s true mix. That wobble is called **heteroplasmy** spreading.' },
    { kind: 'para', text: 'The pin engine prices the wobble. Take a mother whose ring copies are 40% mutant (p = 0.4). If an egg is seeded by n = 20 founder molecules, the sampling variance is Var = p(1−p)/n = 0.4 × 0.6 ÷ 20 = 0.012, a standard deviation of 0.1095. Tighten the pool to n = 5: Var = 0.048, SD = 0.2191. Five-fold smaller pool, FOUR-fold bigger wobble — the x4 law.' },
    { kind: 'para', text: 'The same arithmetic explains a subtler phenomenon: the drift can RUN. A fraction that wobbles generation after generation does not hover — it random-walks. Lineages can drift toward health, toward disease, or to fixation, where every copy is one kind. Heteroplasmy within one person, homoplasmy across a whole mother-line: the bottleneck is the bridge between the two states, and the x4 law is its speed limit.', },
    { kind: 'para', text: 'Words to hold precisely, because exam papers test the pair: **heteroplasmy** means MIXED copies — some mutant, some normal, fraction somewhere between. **Homoplasmy** means UNIFORM copies — all one kind. The bottleneck converts one into the other over generations; the threshold converts a fraction into a fate. Four terms, two conversions, one chapter of medicine.', },
    { kind: 'list', marker: 'roman', items: [
      '(i) the ring: 16,569 bp, 37 genes, no introns — the guest\u2019s keepsake.',
      '(ii) the door: egg cytoplasm only — the paternal strays are destroyed.',
      '(iii) the pedigree: mother passes all, father passes none — 9 descendants in the teaching register.',
      '(iv) the wobble: Var = p(1-p)/n — 0.012 at n = 20, 0.048 at n = 5, the x4 law.',
      '(v) the bar: the 60-90% tissue threshold converts a fraction into a fate.',
    ] },
    { kind: 'para', text: 'Then the tissue applies its bar. Disease shows when the mutant fraction crosses a **threshold** — roughly 60-90%, depending on the tissue. Children of one mother start from her fraction but land at different fractions after the bottleneck — some above the bar, some below. Same mother, same mutation, different fates. That is why mitochondrial disease can hit siblings unequally.' },
    { kind: 'para', text: 'The bottleneck also answers a question children of such mothers always ask: could a future child be healthier? The honest answer follows from the arithmetic. Each egg is a fresh draw from the founder pool — some draw high, some draw low, the SD priced by the pool\u2019s size. Prenatal testing reads the actual fraction in each pregnancy. The wobble is not a curse; it is a distribution, and the register prices it.', },
    { kind: 'para', text: 'The threshold idea generalizes beyond disease, and that generalization is why IBO prizes it. Any tissue running near its energy ceiling — the heart in a sprint, the optic nerve in dim light — lives closer to its threshold than a resting tissue does. The 60-90% register is not a wall but a CLIFF EDGE whose position shifts with demand. Same fraction, different day, different outcome — the register explains that too.', },
    { kind: 'derivation', title: 'The x4 law, from the sampling formula', statement: 'Halving the founder pool twice quadruples the wobble: the bottleneck\u2019s arithmetic.', steps: [
      { label: 'The sampling law', explanation: 'Each founder molecule is an independent draw, so the sampled fraction\u2019s variance is Var = p(1-p)/n.' },
      { label: 'At n = 20', explanation: '$0.4 \times 0.6 \div 20 = 0.012$ — SD $\sqrt{0.012} = 0.1095$.' },
      { label: 'At n = 5', explanation: '$0.4 \times 0.6 \div 5 = 0.048$ — SD $\sqrt{0.048} = 0.2191$.' },
      { label: 'The ratio', explanation: '$0.048 \div 0.012 = 4$ — a five-fold smaller pool drifts four-fold harder, because variance scales as 1/n.' },
    ], result: 'Var = p(1-p)/n: 0.012 at n = 20, 0.048 at n = 5 — the x4 drift law.' },
    { kind: 'figure', caption: 'The bottleneck: a mother at 40% mutant seeds eggs through small founder pools — n = 20 gives SD 0.1095, n = 5 gives SD 0.2191, a 4x spread.', svg: cell5DFig3() },
    { kind: 'figure', caption: 'The threshold curve: severity climbs as the mutant fraction crosses the 60-90% band; energy-hungry tissues trip first.', svg: cell5DFig4() },

    { kind: 'heading', text: 'When the Ring Breaks: The Disease Register' },
    { kind: 'para', text: 'The ring\u2019s 13 proteins are the respiration core, so a broken ring means an energy crisis. The register holds three famous names. **LHON** — Leber\u2019s hereditary optic neuropathy — the FIRST pathogenic mtDNA mutation ever found (1988, Wallace): m.11778G>A, inside the ND4 gene of Complex I. **MELAS** — m.3243A>G, 1990, in the tRNA-Leu gene. **MERRF** — m.8344A>G, in the tRNA-Lys gene.' },
    { kind: 'para', text: 'Notice what the pattern gives away. An affected mother can pass the mutation to all her children. An affected father passes it to none — his ring never boards the egg. Genetic counselors use exactly that asymmetry: a disease that strikes both sexes but travels only from mothers is waving an mtDNA flag.' },
    { kind: 'para', text: 'And notice where it hurts first. The eye, the muscle, the brain — the tissues that burn the most ATP — trip the threshold first (lesson 5.1\u2019s ledger is their supply line). LHON takes the optic nerve; MELAS and MERRF take muscle and brain. The energy-hungry pay first.' },
    { kind: 'table', caption: 'The disease register: three famous ring mutations, their homes, and their first victims', head: ['disease', 'mutation', 'where it sits', 'what breaks first'], rows: [
      ['LHON', 'm.11778G>A', 'ND4, Complex I protein — found 1988 (Wallace), the first pathogenic mtDNA mutation', 'the optic nerve'],
      ['MELAS', 'm.3243A>G', 'the tRNA-Leu gene (1990)', 'muscle and brain'],
      ['MERRF', 'm.8344A>G', 'the tRNA-Lys gene', 'muscle and brain, with myoclonus'],
    ] },
    { kind: 'para', text: 'Read the table\u2019s third column twice. Two of the three famous mutations sit in TRANSFER RNA genes — not in protein-coding letters at all. A broken tRNA starves the ring\u2019s own protein factory, so the 13 core proteins run short. The ring\u2019s reading machinery is part of its life-support system: break the reader, starve the core, trip the threshold. Exams ask this pairing — two of three are tRNA mutations — because it separates students who memorized from students who understood.', },
    { kind: 'para', text: 'The 1988 date is worth a slow read too. LHON\u2019s mutation was the FIRST pathogenic mtDNA mutation ever identified — the paper that opened the whole field of mitochondrial medicine. Before it, unexplained family patterns of blindness sat in files marked "inherited, somehow". After it, medicine had a new rulebook: check the mother-line, then check the ring. One mutation, one year, one new specialty.', },
    { kind: 'para', text: 'Why did the eye take LHON\u2019s first blow? The retina\u2019s ganglion cells are among the body\u2019s most energy-hungry neurons, and the optic nerve is their shared cable. A respiration-chain deficit hits the biggest consumers first — the threshold register\u2019s tissue ranking made visible. MELAS and MERRF hit muscle and brain by the same logic. The diseases did not choose their targets; the energy ledger did.', },
    { kind: 'callout', tone: 'exam', title: 'Exam Corner', text: 'NEET prices maternal inheritance and the 37-gene register directly. IBO prices the bottleneck and the threshold effect. Medical entrances ask the LHON/MELAS/MERRF matching. The pedigree tell — a father with an mtDNA disease transmits it to ZERO children — is a classic single-line answer.' },
    { kind: 'para', text: 'One exam-craft edge deserves its own note: the mutation names look fierce but follow one pattern — m. for mitochondrial, the position on the ring, then the change. m.11778G>A reads "at position 11,778, a G became an A". Once you can parse the syntax, any unfamiliar mtDNA mutation in a question becomes readable: position tells you where on the ring, the letters tell you what changed. Decode the pattern once and the register opens up.', },
    { kind: 'para', text: 'A second edge: the word "maternal" in mtDNA disease does NOT mean the mother is sick. She may carry a low mutant fraction, below every threshold, perfectly healthy — and still pass fractions above the threshold to some children. Carrier and patient differ by a bottleneck draw, not by different genes. That single sentence resolves the paradox questions love to pose.', },
    { kind: 'para', text: 'The same logic explains why a mother\u2019s healthy children are not necessarily finished having risk. Each pregnancy is a fresh bottleneck draw from the same pool — a second child can land above the bar where the first landed below. Families deserve that explanation stated plainly, and now you can state it with the register\u2019s exact arithmetic behind it.', },
    { kind: 'para', text: 'A third edge: mtDNA disease affects BOTH sexes equally in severity — sons and daughters suffer alike — while TRANSMISSION runs through mothers only. Confusing suffering with transmission is the classic trap. One word separates them: penetrance is sex-blind; transmission is maternal. Hold the pair and the pedigree questions collapse.', },
    { kind: 'para', text: 'A fourth edge carries into the clinic: severity GRADING. The register gives the threshold band as 60-90%, which sounds vague until you see it as tissue-by-tissue bars — the optic nerve trips early, the liver late. When an exam asks why one organ fails while others cope, the answer is the bars: each tissue\u2019s demand sets its own bar height. Learn to answer with the band, not one number, and the answer is always defensible.', },
    { kind: 'para', text: 'The band\u2019s width also explains why LHON famously SPARES some carriers for life, even at high fractions in the eye. The bar is not only tissue-specific but state-specific — load, age and luck all nudge it. A register that prices a range is more honest than one that prices a point, and the clinics agree: counseling quotes bands, not fates. The math keeps the medicine humble, and the medicine keeps the math humane.', },
    { kind: 'para', text: 'Finally, connect the bottleneck back to the whole chapter: lesson 5.2\u2019s census showed genes moving TO the nucleus over deep time; the bottleneck shows the remaining ring being sampled FRESH each generation. One is a slow tide (gene transfer), the other a fast shuffle (sampling drift) — and both run on the same small ring. The guest\u2019s last library is managed tide and shuffle at once, and chapter 6\u2019s cytoskeleton will show what the cell does with the organelles these rings built.', },

    { kind: 'heading', text: 'Closing: The Long Unbroken Line' },
    { kind: 'para', text: 'Because every ring descends from one unbroken chain of mothers, all human rings form one family tree — and it can be read. Cann, Stoneking and Wilson (1987, in Nature) mapped mtDNA from people around the world and traced the lineages to a coalescence roughly 150,000-200,000 years ago: one matrilineal ancestor of everyone alive — the register the newspapers called "Mitochondrial Eve". The honest framing: she was one woman among many alive then, the one whose mother-line happens to reach us all.' },
    { kind: 'para', text: 'The same trick answers forensic questions. Old bone, hair shafts, burnt remains — places where nuclear DNA is gone — still carry mtDNA, because the copy ladder (2,000-20,000 per cell; ~100,000 in an oocyte) leaves thousands of spare records. Read the D-loop\u2019s hypervariable segments, compare mother-line relatives, and identity follows. The 1990s kinship work that resolved the Romanov remains and the Anna Anderson claim ran exactly this play — ring against ring.' },
    { kind: 'example', title: 'A hair shaft with no nucleus is found. Why can it still identify someone, and against whom is it compared?', steps: [
      'Sol. Hair shafts lack nuclear DNA but hold mitochondria along the shaft.',
      'Now, the copy ladder means thousands of rings survive where the nuclear copies are gone.',
      'So, the D-loop segments can still be read from those thousands of spare records.',
      'Hence, compare against a mother-line relative\u2019s ring — identity follows the maternal thread.',
    ], answer: 'Thousands of ring copies survive; compare the D-loop against a mother-line relative.' },
    { kind: 'para', text: 'What the lineage CANNOT tell matters too. It reads one path only — the mother-line. It says nothing about fathers, and a man\u2019s own ring dies with him. It is not a full family tree, just one thread of it — but that thread is unbroken, unshuffled (mtDNA recombines essentially never), and passes only through one gate. One honest thread, kept by mothers.' },
    { kind: 'para', text: 'The haplogroup idea earns its own closing paragraph. As human lines spread across the world, each mother-line collected its own small set of ring changes — a branch label biologists call a **haplogroup**. The deepest branches sit in Africa, matching the 150,000-200,000-year coalescence; younger branches trace the peopling of every other continent. A person\u2019s haplogroup is one sentence of that story — which mother-line branch theirs rides — and the whole book of sentences is still being written.', },
    { kind: 'para', text: 'Haplogroups also give history a checksum. Migration stories told in texts and pots can be tested against the rings of the people involved — a mother-line survives a migration exactly as it survives a family: one gate, one path. Where the rings and the records agree, history stands; where they disagree, someone\u2019s story needs rewriting. A small circle of DNA keeping the world\u2019s longest diary.', },
    { kind: 'para', text: 'And the diary is still legible today because the ring rides in every cell, thousands of copies strong — the same copy ladder the forensics section priced at 2,000-20,000 per cell. History, medicine, genealogy and law all lean on the same three properties: one door, one path, many copies. This chapter\u2019s four lessons were those three properties, unfolding. Learn the properties and every application derives itself.', },
    { kind: 'para', text: 'And the study plan, in three moves. One: recite the register — 16,569 bp, 37 genes (13 + 22 + 2), the 7 + 1 + 3 + 2 rosters, the D-loop\u2019s 6.64%. Two: run the arithmetic — 2,000-20,000 copies per liver cell, Var 0.012 vs 0.048, 1.18% kept. Three: tell the two stories — the pedigree (all-or-none) and the threshold (60-90%). Every exam question this chapter can ask lives inside those three moves.' },
    { kind: 'para', text: 'One more connection seals the chapter. Lesson 5.2 priced the guest\u2019s keepsake at 13 proteins; this lesson read the keepsake itself — gene by gene, roster by roster. The two lessons are one argument at two zoom levels: the census says the ring is small, the map says what the small ring still owns. Between them, the mitochondrion is fully accounted for — a reduced bacterium, a two-walled organelle, and a maternal heirloom in one.', },
    { kind: 'para', text: 'The chapter\u2019s arc, said once in one breath: two power plants with one shared craft (5.1); the craft\u2019s cause, an engulfment (5.2); the plant\u2019s whole family of light-catchers and pantries (5.3); and the ring\u2019s own law of inheritance, maternal and unbroken (5.4). Four lessons, one story — the cell\u2019s energy, explained from its first meal to your mother\u2019s mother. Nothing left in flight; the chapter closes whole.', },
    { kind: 'para', text: 'A closing honesty pass, because this lesson traded in medicine: everything here is register, not diagnosis. Real families meet these diseases with specialists, testing and support; a textbook chapter is the map, not the territory. The register\u2019s job is to make the biology legible — the pedigree pattern, the threshold logic, the counseling asymmetry — so that when you meet the real thing in a clinic or an exam hall, the shape is already familiar.', },
    { kind: 'terms', items: [
      { term: 'mtDNA', def: 'The 16,569 bp circular genome of the human mitochondrion: 37 genes (13 proteins, 22 tRNAs, 2 rRNAs), no introns.' },
      { term: 'maternal inheritance', def: 'Passage only through mothers — the egg carries the cytoplasm and its mitochondria; the sperm contributes essentially none.' },
      { term: 'heteroplasmy', def: 'A mix of mutant and normal mtDNA copies in one cell or tissue; its fraction drifts through the bottleneck.' },
      { term: 'bottleneck', def: 'The small founder pool of mtDNA molecules that seeds each egg — the reason children of one mother differ.' },
      { term: 'D-loop', def: 'The ring\u2019s ~1100 bp control region (6.64% of the genome), holding the copying switch and the fast-mutating forensics segments.' },
      { term: 'haplogroup', def: 'A branch of the worldwide mtDNA family tree — the lineage label a ring carries.' },
      { term: 'threshold effect', def: 'Disease appearing only once the mutant fraction crosses a tissue bar (~60-90%); energy-hungry tissues trip it first.' },
      { term: 'LHON', def: 'Leber\u2019s hereditary optic neuropathy — m.11778G>A in ND4, the first pathogenic mtDNA mutation found (1988).' },
    ] },

    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'State the maternal law in one sentence.',
          solution: [
            'Sol. Follow the ring\u2019s journey at conception.',
            'Now, the egg carries the cytoplasm and its mitochondria; the sperm brings almost none.',
            'So, every child\u2019s mtDNA comes from the mother only.',
            'Hence, mothers pass the ring; fathers pass none.',
          ],
          answer: 'mtDNA is inherited exclusively from the mother.',
        },
        {
          q: 'Name the three classes of genes on the mtDNA ring with their counts.',
          solution: [
            'Sol. Open the register: 37 genes in three classes.',
            'Now, 13 protein genes serve the respiration chain.',
            'So, 22 tRNA genes and 2 rRNA genes (12S + 16S) run the ring\u2019s own reading machinery.',
            'Hence, 13 + 22 + 2 = 37.',
          ],
          answer: '13 proteins, 22 tRNAs, 2 rRNAs — 37 genes.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Verify the gene total and the complex rosters: 13 + 22 + 2, and 7 + 1 + 3 + 2.',
          figures: [{ caption: 'The 37-gene ledger and the 7 + 1 + 3 + 2 = 13 rosters.', svg: cell5DSol1() }],
          solution: [
            'Sol. Add the classes: $13 + 22 + 2 = 37$ genes.',
            'Now, split the 13 proteins by complex: Complex I has 7 (ND1-6 + ND4L), Complex III has 1, Complex IV has 3, Complex V has 2.',
            'So, $7 + 1 + 3 + 2 = 13$ — the rosters account for every protein gene.',
            'Hence, 37 genes total; all 13 proteins are respiration-chain members.',
          ],
          answer: '37 genes; 7 + 1 + 3 + 2 = 13 across Complexes I, III, IV, V.',
        },
        {
          q: 'Compute the liver cell\u2019s mtDNA copy range (2-10 rings per mitochondrion × 1000-2000 mitochondria).',
          solution: [
            'Sol. Multiply the register ends.',
            'Now, the low end: $2 \\times 1000 = 2000$.',
            'So, the high end: $10 \\times 2000 = 20000$.',
            'Hence, 2,000-20,000 rings per liver cell — thousands of spare records.',
          ],
          answer: '2,000 to 20,000 mtDNA copies.',
        },
        {
          q: 'Compute the D-loop\u2019s share of the ring (about 1100 bp of 16,569).',
          solution: [
            'Sol. Divide: $1100 \\div 16569$.',
            'Now, $1100 \\div 16569 = 0.0664...$',
            'So, as a percent: 6.64%.',
            'Hence, the control region is ~1100 bp, 6.64% of the ring.',
          ],
          answer: '≈ 6.64% of the ring.',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Compute the nuclear share: the ring codes 13 of the ~1100 proteins a mitochondrion needs.',
          solution: [
            'Sol. Divide: $13 \\div 1100 = 0.0118$.',
            'Now, as a percent: 1.18%.',
            'So, the rest is nuclear: $100 - 1.18 = 98.82$%.',
            'Hence, 98.82% of mitochondrial proteins are nuclear-encoded imports.',
          ],
          answer: '13/1100 = 1.18% kept; 98.82% nuclear.',
        },
        {
          q: 'A mother is 40% mutant (p = 0.4). An egg is seeded by n = 20 founders. Compute the sampling variance and SD.',
          figures: [{ caption: 'The variance bars: 0.012 at n = 20 vs 0.048 at n = 5 — the x4 drift.', svg: cell5DSol2() }],
          solution: [
            'Sol. The bottleneck sampling law: $\\text{Var} = p(1-p)/n$.',
            'Now, plug in: $0.4 \\times 0.6 \\div 20 = 0.012$.',
            'So, the SD is $\\sqrt{0.012} = 0.1095$.',
            'Hence, Var 0.012, SD 0.1095 — the child\u2019s fraction wobbles around the mother\u2019s.',
          ],
          answer: 'Var = 0.012; SD = 0.1095.',
        },
        {
          q: 'A father carries an mtDNA mutation. How many of his children can receive it, and why?',
          solution: [
            'Sol. The father\u2019s sperm contributes essentially no cytoplasm.',
            'Now, his mitochondria (if any sneak in) are recognized and destroyed in the egg.',
            'So, the paternal contribution of mtDNA is 0.',
            'Hence, zero children inherit an mtDNA disease from their father.',
          ],
          answer: '0 children — paternal mtDNA does not pass.',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Run the pedigree arithmetic: an affected mother has 3 children; two of them have 3 children each. How many descendants carry her ring?',
          figures: [{ caption: 'The counting strip: 1 + 3 + 6 = 9 carriers on the mother-line.', svg: cell5DSol3() }],
          solution: [
            'Sol. Every child of an affected mother inherits: 3 of 3.',
            'Now, each of the two who becomes a parent passes it again: 3 + 3 = 6 grandchildren.',
            'So, the total is $3 + 6 = 9$ descendants.',
            'Hence, 9 carriers down the mother-line; the fathers\u2019 contribution stays 0.',
          ],
          answer: '3 + 6 = 9 descendants carry her mtDNA.',
        },
        {
          q: 'Two siblings inherit the same mother\u2019s mtDNA mutation, yet one is healthy and one is ill. Explain with the bottleneck and the threshold register.',
          solution: [
            'Sol. The children start from the same mother but not from the same sample.',
            'Now, each egg is seeded by a small founder pool, so the mutant fraction drifts (SD 0.1095 at n = 20; 0.2191 at n = 5).',
            'So, one child may land above the tissue threshold (~60-90%) and one below.',
            'Hence, same mother, same mutation, different fractions — different fates.',
          ],
          answer: 'The bottleneck drifts each child\u2019s mutant fraction; the 60-90% threshold decides health or disease.',
        },
        {
          q: 'Match the mutation m.11778G>A to its disease, its gene and its year.',
          solution: [
            'Sol. The register: m.11778G>A is the first pathogenic mtDNA mutation found.',
            'Now, the year is 1988 (Wallace), and the gene is ND4 of Complex I.',
            'So, the disease is LHON — Leber\u2019s hereditary optic neuropathy.',
            'Hence, m.11778G>A = LHON, ND4, 1988.',
          ],
          answer: 'LHON, ND4 (Complex I), 1988.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Derive the variance formula Var = p(1−p)/n from the binomial sampling idea, and show the n = 5 case.',
          solution: [
            'Sol. Each founder molecule is a coin flip: mutant with chance p.',
            'Now, for n independent draws the fraction\u2019s variance is $p(1-p)/n$.',
            'So, at n = 5: $0.4 \\times 0.6 \\div 5 = 0.048$, SD $\\sqrt{0.048} = 0.2191$.',
            'Hence, five-fold smaller pool, four-fold bigger variance — the x4 law.',
          ],
          answer: 'Var = p(1−p)/n = 0.048 at n = 5 (SD 0.2191) — 4x the n = 20 drift.',
        },
        {
          q: 'Why do forensic scientists reach for mtDNA in old bone and hair shafts where nuclear DNA has failed?',
          solution: [
            'Sol. Compare the copy ladders.',
            'Now, nuclear DNA exists in 2 copies per cell; mtDNA runs 2,000-20,000 per liver cell and ~100,000 in an oocyte.',
            'So, degradation leaves thousands of ring copies standing where the nuclear copies are gone.',
            'Hence, the D-loop\u2019s fast segments can still be read and matched to mother-line relatives.',
          ],
          answer: 'Thousands of mtDNA copies survive degradation; nuclear DNA leaves two.',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Derive why the maternal law needs no exotic machinery — only the architecture of the two gametes plus the destruction register.',
          solution: [
            'Sol. Look at what each gamete carries.',
            'Now, the sperm is a nucleus delivery van with near-zero cytoplasm; the egg is the whole workshop with thousands of mitochondria.',
            'So, the embryo\u2019s mitochondria are all maternal — and any stray paternal ones are ubiquitin-tagged and destroyed (rare human leakage reports exist; the law holds).',
            'Hence, maternal inheritance follows from architecture, not from mystery.',
          ],
          answer: 'The egg supplies all the cytoplasm; paternal strays are destroyed — the law is architectural.',
        },
        {
          q: 'Essay: what the maternal lineage can and cannot tell, using the Eve register honestly.',
          solution: [
            'Sol. The line reads one path: mother to child, unbroken, essentially unshuffled.',
            'Now, it can date the shared mother-line ancestor — Cann, Stoneking and Wilson (1987, Nature) reached ~150,000-200,000 years.',
            'So, the honest frame: "Mitochondrial Eve" was one woman among many, the one whose mother-line reaches everyone alive.',
            'Hence, the ring tells the mother-line story perfectly and nothing about fathers — a man carries his mother\u2019s ring but passes it to no one.',
          ],
          answer: 'One unbroken, unshuffled thread through mothers; dates one ancestor; silent on every other path.',
        },
      ] },
    ] },

    { kind: 'quiz', title: 'Check yourself — 5.4', items: [
      {
        q: 'Which parent contributes essentially all of a child\u2019s mitochondrial DNA?',
        options: [
          'The father, through the sperm\u2019s cytoplasm',
          'Both parents equally',
          'The father\u2019s mother',
          'Neither — the nucleus builds all new mitochondria from scratch',
          'The mother, through the egg\u2019s cytoplasm',
        ],
        answer: 4,
        explain: 'The egg supplies the entire cytoplasm and its thousands of mitochondria; the sperm brings a nucleus and almost no cytoplasm, and any stray paternal mitochondria are destroyed. Option A is the classic wrong direction; option B denies the asymmetry; option D ignores the thousands of inherited rings; option C confuses genealogy with gametes.',
      },
      {
        q: 'The human mtDNA ring carries how many genes, in which classes?',
        options: [
          '13 genes: all proteins',
          '22 genes: only tRNAs',
          '37 genes: 13 proteins, 22 tRNAs, 2 rRNAs',
          '1100 genes: every protein the mitochondrion needs',
          '2 genes: the two ribosomal RNAs',
        ],
        answer: 2,
        explain: 'The register is 13 + 22 + 2 = 37 genes, all intron-free, on a 16,569 bp circle. Option A forgets the 22 + 2 RNA genes; option D confuses the ~1100 PROTEINS the organelle needs (98.82% nuclear-encoded) with its genes; options B and E name single classes only.',
      },
      {
        q: 'A mother is 40% mutant (p = 0.4). Which founder pool makes her children\u2019s fractions wobble MORE?',
        options: [
          'A tight pool of n = 5 — Var = 0.048, four times the n = 20 spread',
          'A large pool of n = 100 — bigger numbers wobble more',
          'Both pools give identical wobble',
          'The mother\u2019s fraction, not the pool size, sets the wobble',
          'The tissue threshold sets the wobble',
        ],
        answer: 0,
        explain: 'The sampling law is $\\text{Var} = p(1-p)/n$, so a SMALLER pool wobbles more: $0.4 \\times 0.6 \\div 5 = 0.048$ versus $0.012$ at n = 20 — the x4 drift law. Options B, C and D get the direction wrong; option E confuses the threshold (which converts wobble into disease) with the wobble itself.',
      },
      {
        q: 'Which statement about mtDNA disease transmission is correct?',
        options: [
          'An affected father passes it to all children',
          'It skips a generation like a recessive gene',
          'Only daughters are affected',
          'An affected mother passes it to all children; an affected father to none',
          'It passes through surnames',
        ],
        answer: 3,
        explain: 'Every child of an affected mother inherits her mitochondria (the pedigree arithmetic: 3 + 6 = 9 descendants in the teaching register), while a father\u2019s contribution is 0. Option A reverses the law; option B imports nuclear-recessive logic; option C is wrong because sons inherit and can suffer too; option E confuses names with rings.',
      },
      {
        q: 'Why do forensic scientists prefer mtDNA for old bone and hair shafts?',
        options: [
          'It mutates faster, so it is fresher',
          'It is longer than nuclear DNA, so easier to find',
          'It comes only from mothers, so it identifies males better',
          'The D-loop codes proteins, giving stronger evidence',
          'Its copy ladder (2,000-20,000 per cell, ~100,000 in an oocyte) survives where the 2-copy nuclear DNA fails',
        ],
        answer: 4,
        explain: 'The thousands of spare ring copies are the reason: degradation destroys the 2-copy nuclear record first, while mtDNA still has thousands of readable D-loop segments to match against mother-line relatives. Option A inverts the value (fast mutation helps DISCRIMINATE lineages, not preservation); option B is false — mtDNA is far shorter; option D is wrong because the D-loop is the non-coding control region.',
      },
    ] },
  ],
}


/* ==================================================================
 * the chapter export — cell biology ch.5, COMPLETE
 * ================================================================== */

export const chapter5: Chapter = {
  number: 5,
  slug: 'energy-organelles',
  title: 'The Energy Organelles',
  summary:
    'The power plants and their origin: mitochondria as the respiration site (double membrane, cristae, matrix, its own circular DNA); chloroplasts as the photosynthesis site (thylakoids, grana, stroma) with the plastid family beyond; the endosymbiosis theory’s evidence — double membranes, own DNA, own ribosomes, binary fission, and the divide-and-conquer logic of an ancient engulfment; and the inheritance honesty: mitochondrial DNA passed mother-to-child, the register the genetics book prices at its chapter on extranuclear inheritance. Quiz keys pairwise distinct across the whole book and library-fresh. STUDY-NEVER-REPRODUCE: everything below is OUR OWN arithmetic on the pinned registers.',
  status: 'complete',
  lessons: [lessonCell5A, lessonCell5B, lessonCell5C, lessonCell5D],
}
