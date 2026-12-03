import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Chemistry — chapter 3 "Atomic Structure at First Pass"
 * (OPENED and CLOSED COMPLETE by the CHEMISTRY LANE RUN 5, 2026-12-02 —
 * the chemistry lane of the owner's 2026-11-29 physics+chemistry directive;
 * the whole chapter as a six-seat swarm, one lesson per seat, the four
 * empty-response seats relaunched fast-tier per the staged-seats law and
 * landed green on their relaunches).
 *
 * The six seats: 3.1 'The Model Ladder' (fchem301 — 8/8 + 25/25, 6,910
 * words); 3.2 'Bohr and the Spectrum' (fchem302 — 9/9 + 25/25, 6,990
 * words); 3.3 'The Electron's Address' (fchem303 — 9/9 + 25/25, 6,416
 * words); 3.4 'Isotopes Counted' (fchem304 — 8/8 + 25/25, 6,860 words);
 * 3.5 'The Bohr Model Worked and Its Limits' (fchem305 — 9/9 + 25/25,
 * 6,890 words); 3.R 'Unit 3 Completion Review' (fchem3R — 7/7 + 25/25,
 * 4,935 words) — ~39,000 chapter words.
 *
 * THE PIN REGISTER: docs/research/fchem-ch03-wip (pin_check_fchem3.py ALL
 * GREEN before any prose; the six seat harnesses v-fchem301..3R all ENGINE
 * + PINS green; the six AI rasters cleared the NO-WATERMARK GATE by
 * native-resolution inspection + VLM audit — the ch.2 debt-first riders ran
 * FIRST this run: the deferred e2e battery + the seven-raster VLM
 * adjudication, two real regeneration fixes banked). Engine law held:
 * verify-first, every engine green before assembly. The assembler keeps
 * each seat's prefixed helpers (fcA/fB3..fcR/fR3 — no shared consts); the
 * shipped lesson objects are byte-pass-through from the parts. Ch.3's
 * plannedLessons block was trimmed AT THE CHAPTER OPEN (the RUN 5 step-(a)
 * bank commit): the five real spine titles fold as the written lessons and
 * the THIRTEEN Drive-TOC leak lines were trimmed before any seat wrote.
 */


const fcA = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fB3 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fchem3ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const fA3Txt = (x: number, y: number, s: string, size = 13, color = fcA.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fB3}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const fA3Line = (x1: number, y1: number, x2: number, y2: number, color = fcA.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const fA3Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const fA3Circle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const fA3Arrow = (x1: number, y1: number, x2: number, y2: number, color = fcA.ink, w = 1.8): string =>
  fA3Line(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`


const fcB = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fC3 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fchem3BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const fB3Txt = (x: number, y: number, s: string, size = 13, color = fcB.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fC3}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const fB3Line = (x1: number, y1: number, x2: number, y2: number, color = fcB.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const fB3Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const fB3Circle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const fB3Arrow = (x1: number, y1: number, x2: number, y2: number, color = fcB.ink, w = 1.8): string =>
  fB3Line(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`


const fcC = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fD3 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fchem3CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const fC3Txt = (x: number, y: number, s: string, size = 13, color = fcC.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fD3}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const fC3Line = (x1: number, y1: number, x2: number, y2: number, color = fcC.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const fC3Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const fC3Circle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const fC3Arrow = (x1: number, y1: number, x2: number, y2: number, color = fcC.ink, w = 1.8): string =>
  fC3Line(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const fC3Ell = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, rot = 0): string =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="2"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ''}/>`
const fC3Elec = (x: number, y: number, up: boolean, color: string): string =>
  up
    ? fC3Line(x, y + 9, x, y - 7, color, 2) + `<polygon points="${x},${y - 13} ${x - 4},${y - 6} ${x + 4},${y - 6}" fill="${color}"/>`
    : fC3Line(x, y - 9, x, y + 7, color, 2) + `<polygon points="${x},${y + 13} ${x - 4},${y + 6} ${x + 4},${y + 6}" fill="${color}"/>`

const orbitalPanelSvg = fchem3CSvg(760, 270, 'Orbital shape panel: the spherical s cloud, the two-lobed p dumbbell and the four-lobed d clover, each drawn with axes', [
  fC3Txt(130, 24, 's — spherical cloud', 12.5, fcC.tealInk, 'middle', '700'),
  fC3Line(30, 140, 230, 140, fcC.mid, 1.2, '3 5'),
  fC3Line(130, 55, 130, 225, fcC.mid, 1.2, '3 5'),
  fC3Circle(130, 140, 60, fcC.panel, fcC.tealInk, 2),
  fC3Circle(130, 140, 42, fcC.white),
  fC3Circle(130, 140, 3.5, fcC.amber),
  fC3Txt(130, 250, 'one lane, ml = 0, no orientation', 10.5, fcC.ink),
  fC3Txt(380, 24, 'p — dumbbell cloud', 12.5, fcC.amber, 'middle', '700'),
  fC3Line(270, 140, 490, 140, fcC.mid, 1.2, '3 5'),
  fC3Line(380, 60, 380, 220, fcC.mid, 1.2, '3 5'),
  fC3Ell(330, 140, 44, 22, fcC.panel2, fcC.amber),
  fC3Ell(430, 140, 44, 22, fcC.panel2, fcC.amber),
  fC3Circle(380, 140, 3.5, fcC.amber),
  fC3Txt(380, 250, 'two lobes, three lanes ml = −1, 0, +1', 10.5, fcC.ink),
  fC3Txt(630, 24, 'd — clover cloud', 12.5, fcC.orange, 'middle', '700'),
  fC3Line(540, 140, 720, 140, fcC.mid, 1.2, '3 5'),
  fC3Line(630, 50, 630, 230, fcC.mid, 1.2, '3 5'),
  fC3Ell(660, 112, 30, 15, fcC.panel2, fcC.orange, -45),
  fC3Ell(600, 168, 30, 15, fcC.panel2, fcC.orange, -45),
  fC3Ell(600, 112, 30, 15, fcC.panel2, fcC.orange, 45),
  fC3Ell(660, 168, 30, 15, fcC.panel2, fcC.orange, 45),
  fC3Circle(630, 140, 3.5, fcC.amber),
  fC3Txt(630, 250, 'four lobes of one d orbital set', 10.5, fcC.ink),
])

const fillMapSvg = fchem3CSvg(760, 330, 'The n plus l filling map: subshell boxes 1s 2s 2p 3s 3p 4s 3d arranged by n and n plus l, with six numbered arrows giving the filling order', [
  fC3Txt(380, 22, 'THE n + l FILLING MAP — READ ALONG THE ARROWS', 12.5, fcC.ink, 'middle', '700'),
  fC3Txt(110, 48, 'n + l = 1', 10, fcC.mid),
  fC3Txt(210, 48, 'n + l = 2', 10, fcC.mid),
  fC3Txt(310, 48, 'n + l = 3', 10, fcC.mid),
  fC3Txt(410, 48, 'n + l = 4', 10, fcC.mid),
  fC3Txt(510, 48, 'n + l = 5', 10, fcC.mid),
  fC3Txt(610, 48, 'n + l = 6', 10, fcC.mid),
  fC3Txt(710, 48, 'n + l = 7', 10, fcC.mid),
  fC3Box(80, 69, 60, 42, fcC.white, fcC.tealInk),
  fC3Txt(110, 94, '1s · 2', 12.5, fcC.ink, 'middle', '700'),
  fC3Box(180, 127, 60, 42, fcC.white, fcC.tealInk),
  fC3Txt(210, 152, '2s · 2', 12.5, fcC.ink, 'middle', '700'),
  fC3Box(280, 127, 60, 42, fcC.panel, fcC.amber),
  fC3Txt(310, 152, '2p · 6', 12.5, fcC.ink, 'middle', '700'),
  fC3Box(280, 185, 60, 42, fcC.white, fcC.tealInk),
  fC3Txt(310, 210, '3s · 2', 12.5, fcC.ink, 'middle', '700'),
  fC3Box(380, 185, 60, 42, fcC.panel, fcC.amber),
  fC3Txt(410, 210, '3p · 6', 12.5, fcC.ink, 'middle', '700'),
  fC3Box(380, 243, 60, 42, fcC.white, fcC.tealInk),
  fC3Txt(410, 268, '4s · 2', 12.5, fcC.ink, 'middle', '700'),
  fC3Box(480, 185, 60, 42, fcC.panel2, fcC.orange),
  fC3Txt(510, 210, '3d · 10', 12.5, fcC.ink, 'middle', '700'),
  fC3Arrow(140, 100, 180, 127, fcC.orange, 1.8),
  fC3Circle(160, 113, 9, fcC.white, fcC.orange, 2),
  fC3Txt(160, 117, '1', 10, fcC.orange, 'middle', '700'),
  fC3Arrow(240, 148, 280, 148, fcC.orange, 1.8),
  fC3Circle(260, 148, 9, fcC.white, fcC.orange, 2),
  fC3Txt(260, 152, '2', 10, fcC.orange, 'middle', '700'),
  fC3Arrow(310, 169, 310, 185, fcC.orange, 1.8),
  fC3Circle(310, 177, 9, fcC.white, fcC.orange, 2),
  fC3Txt(310, 181, '3', 10, fcC.orange, 'middle', '700'),
  fC3Arrow(340, 206, 380, 206, fcC.orange, 1.8),
  fC3Circle(360, 206, 9, fcC.white, fcC.orange, 2),
  fC3Txt(360, 210, '4', 10, fcC.orange, 'middle', '700'),
  fC3Arrow(410, 227, 410, 243, fcC.orange, 1.8),
  fC3Circle(410, 235, 9, fcC.white, fcC.orange, 2),
  fC3Txt(410, 239, '5', 10, fcC.orange, 'middle', '700'),
  fC3Arrow(440, 258, 488, 232, fcC.orange, 1.8),
  fC3Circle(464, 245, 9, fcC.white, fcC.orange, 2),
  fC3Txt(464, 249, '6', 10, fcC.orange, 'middle', '700'),
  fC3Txt(410, 315, 'Ties in the sum — 2p and 3s both give n + l = 3 — go to the lower n: 2p fills before 3s', 11, fcC.ink),
])

const nitrogenBookSvg = fchem3CSvg(660, 250, 'Nitrogen address book: 1s and 2s boxes with opposed-spin pairs and three 2p boxes with single parallel-spin electrons, Hund rule arrangement', [
  fC3Txt(330, 22, 'NITROGEN — 1s2 2s2 2p3, THREE UNPAIRED ELECTRONS', 12.5, fcC.ink, 'middle', '700'),
  fC3Txt(78, 60, '1s', 13, fcC.ink, 'middle', '700'),
  fC3Box(100, 36, 84, 40, fcC.white, fcC.tealInk),
  fC3Elec(122, 56, true, fcC.green),
  fC3Elec(162, 56, false, fcC.amber),
  fC3Txt(200, 60, 'paired — opposed spins, lane full', 10.5, fcC.mid, 'start'),
  fC3Txt(78, 129, '2s', 13, fcC.ink, 'middle', '700'),
  fC3Box(100, 105, 84, 40, fcC.white, fcC.tealInk),
  fC3Elec(122, 125, true, fcC.green),
  fC3Elec(162, 125, false, fcC.amber),
  fC3Txt(200, 129, 'paired — opposed spins, lane full', 10.5, fcC.mid, 'start'),
  fC3Txt(78, 198, '2p', 13, fcC.ink, 'middle', '700'),
  fC3Box(100, 174, 84, 40, fcC.panel2, fcC.amber),
  fC3Elec(122, 194, true, fcC.green),
  fC3Box(194, 174, 84, 40, fcC.panel2, fcC.amber),
  fC3Elec(216, 194, true, fcC.green),
  fC3Box(288, 174, 84, 40, fcC.panel2, fcC.amber),
  fC3Elec(310, 194, true, fcC.green),
  fC3Txt(388, 198, 'singly filled, spins parallel — Hund', 10.5, fcC.amber, 'start'),
  fC3Txt(330, 238, 'Pauli caps each box at two opposed spins; Hund spreads 2p singly before pairing', 10.5, fcC.ink),
])

const ladderSvg = fchem3CSvg(520, 230, 'Shell capacity ladder: boxes for n equal 1 to 4 growing in height, labelled 2, 8, 18 and 32 electrons', [
  fC3Txt(260, 20, 'THE SHELL-CAPACITY LADDER — CAPACITY 2n²', 12, fcC.ink, 'middle', '700'),
  fC3Box(40, 150, 100, 40, fcC.white, fcC.tealInk),
  fC3Txt(90, 168, 'n = 1', 10, fcC.mid),
  fC3Txt(90, 183, '2 electrons', 11, fcC.ink, 'middle', '700'),
  fC3Box(155, 125, 100, 65, fcC.panel, fcC.tealInk),
  fC3Txt(205, 143, 'n = 2', 10, fcC.mid),
  fC3Txt(205, 158, '8 electrons', 11, fcC.ink, 'middle', '700'),
  fC3Box(270, 100, 100, 90, fcC.panel, fcC.amber),
  fC3Txt(320, 118, 'n = 3', 10, fcC.amber),
  fC3Txt(320, 133, '18 electrons', 11, fcC.ink, 'middle', '700'),
  fC3Box(385, 75, 100, 115, fcC.panel2, fcC.amber),
  fC3Txt(435, 93, 'n = 4', 10, fcC.amber),
  fC3Txt(435, 108, '32 electrons', 11, fcC.ink, 'middle', '700'),
  fC3Txt(260, 212, '2n² doubled at every rung: 2, 8, 18, 32', 10.5, fcC.mid),
])

const crWalkSvg = fchem3CSvg(680, 210, 'Chromium census walk: argon core box of 18 electrons, then 4s1 box at 19, then 3d5 box at 24, matching Z', [
  fC3Txt(340, 20, 'CHROMIUM (Z = 24) — CENSUS WALK TO THE HALF-FILLED 3d STREET', 12, fcC.ink, 'middle', '700'),
  fC3Box(30, 55, 200, 64, fcC.panel, fcC.tealInk),
  fC3Txt(130, 77, 'argon core', 10.5, fcC.mid),
  fC3Txt(130, 95, '1s2 2s2 2p6 3s2 3p6', 12, fcC.ink, 'middle', '700'),
  fC3Txt(130, 112, 'census 18', 9.5, fcC.ink),
  fC3Arrow(230, 87, 280, 87, fcC.orange, 1.8),
  fC3Box(280, 55, 90, 64, fcC.white, fcC.amber),
  fC3Txt(325, 92, '4s1', 13, fcC.ink, 'middle', '700'),
  fC3Txt(325, 110, 'census 19', 9.5, fcC.ink),
  fC3Arrow(370, 87, 420, 87, fcC.orange, 1.8),
  fC3Box(420, 55, 100, 64, fcC.panel2, fcC.orange),
  fC3Txt(470, 92, '3d5', 13, fcC.ink, 'middle', '700'),
  fC3Txt(470, 110, 'census 24', 9.5, fcC.ink),
  fC3Arrow(520, 87, 560, 87, fcC.orange, 1.8),
  fC3Box(560, 55, 100, 64, fcC.white, fcC.green),
  fC3Txt(610, 92, '24', 15, fcC.green, 'middle', '700'),
  fC3Txt(610, 110, 'matches Z', 9.5, fcC.ink),
  fC3Txt(340, 175, 'The naive 3d4 4s2 gives way to 3d5 4s1 — five parallel spins, census still 24.', 10.5, fcC.ink),
  fC3Txt(340, 195, 'Pauli and Hund hold throughout; near-equal 4s and 3d energies let the symmetry win.', 9.5, fcC.mid),
])

/* part-fchem304 — seat 304, lesson 3.4 'Isotopes Counted' */

const fcD = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fE3 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const fchem3DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const fD3Txt = (x: number, y: number, s: string, size = 13, color = fcD.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fE3}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const fD3Line = (x1: number, y1: number, x2: number, y2: number, color = fcD.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const fD3Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const fD3Circle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const fD3Arrow = (x1: number, y1: number, x2: number, y2: number, color = fcD.ink, w = 1.8): string =>
  fD3Line(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

/* body SVG (i): the hydrogen isotope census panel */
const figD_Hcensus = fchem3DSvg(660, 316, 'The hydrogen isotope census panel: protium, deuterium and tritium with proton and neutron counts and A values', [
  fD3Txt(330, 26, 'The hydrogen family: same Z = 1, three neutron counts', 15, fcD.ink, 'middle', '700'),
  fD3Txt(100, 56, 'isotope', 11, fcD.tealInk, 'middle', '700'),
  fD3Txt(300, 56, 'nucleus census', 11, fcD.tealInk, 'middle', '700'),
  fD3Txt(520, 56, 'census grammar', 11, fcD.tealInk, 'middle', '700'),
  fD3Line(24, 66, 636, 66, fcD.sep, 1.5),
  fD3Box(28, 82, 144, 44, fcD.panel, fcD.amber),
  fD3Txt(100, 100, 'protium', 13, fcD.ink, 'middle', '700'),
  fD3Txt(100, 118, 'H-1', 11, fcD.orange, 'middle', '700'),
  fD3Circle(216, 104, 11, fcD.amber, fcD.ink, 1.5),
  fD3Txt(216, 108, 'p', 10, fcD.white, 'middle', '700'),
  fD3Txt(244, 108, '0 neutrons', 11, fcD.tealInk, 'start', '600'),
  fD3Txt(430, 98, '1 proton + 0 neutrons', 12, fcD.ink, 'start', '600'),
  fD3Txt(430, 118, 'A = 1 + 0 = 1', 12, fcD.orange, 'start', '700'),
  fD3Line(28, 140, 632, 140, fcD.sep, 1.5),
  fD3Box(28, 164, 144, 44, fcD.panel, fcD.amber),
  fD3Txt(100, 182, 'deuterium', 13, fcD.ink, 'middle', '700'),
  fD3Txt(100, 200, 'H-2', 11, fcD.orange, 'middle', '700'),
  fD3Circle(216, 186, 11, fcD.amber, fcD.ink, 1.5),
  fD3Txt(216, 190, 'p', 10, fcD.white, 'middle', '700'),
  fD3Circle(246, 186, 11, fcD.teal, fcD.ink, 1.5),
  fD3Txt(246, 190, 'n', 10, fcD.white, 'middle', '700'),
  fD3Txt(430, 180, '1 proton + 1 neutron', 12, fcD.ink, 'start', '600'),
  fD3Txt(430, 200, 'A = 1 + 1 = 2', 12, fcD.orange, 'start', '700'),
  fD3Line(28, 222, 632, 222, fcD.sep, 1.5),
  fD3Box(28, 246, 144, 44, fcD.panel, fcD.amber),
  fD3Txt(100, 264, 'tritium', 13, fcD.ink, 'middle', '700'),
  fD3Txt(100, 282, 'H-3', 11, fcD.orange, 'middle', '700'),
  fD3Circle(216, 268, 11, fcD.amber, fcD.ink, 1.5),
  fD3Txt(216, 272, 'p', 10, fcD.white, 'middle', '700'),
  fD3Circle(246, 268, 11, fcD.teal, fcD.ink, 1.5),
  fD3Txt(246, 272, 'n', 10, fcD.white, 'middle', '700'),
  fD3Circle(276, 268, 11, fcD.teal, fcD.ink, 1.5),
  fD3Txt(276, 272, 'n', 10, fcD.white, 'middle', '700'),
  fD3Txt(430, 262, '1 proton + 2 neutrons', 12, fcD.ink, 'start', '600'),
  fD3Txt(430, 282, 'A = 1 + 2 = 3', 12, fcD.orange, 'start', '700'),
  fD3Txt(330, 306, 'Z = 1 for all three — the neutron column alone climbs 0, 1, 2', 11.5, fcD.tealInk, 'middle', '600')
])

/* body SVG (ii): the chloride weighted-average see-saw, 35.5 with 35.45 beside it */
const figD_Seesaw = fchem3DSvg(660, 330, 'The chloride weighted average drawn as a see-saw: 75 percent chlorine-35 and 25 percent chlorine-37 balance at 35.5, with the precise ladder mark at 35.45 beside it', [
  fD3Txt(330, 26, 'The chloride weighted average as a see-saw', 14, fcD.ink, 'middle', '700'),
  fD3Box(104, 64, 96, 44, fcD.panel2, fcD.orange),
  fD3Txt(152, 82, 'Cl-35', 13, fcD.ink, 'middle', '700'),
  fD3Txt(152, 100, '75%', 12, fcD.orange, 'middle', '700'),
  fD3Box(456, 64, 96, 44, fcD.panel2, fcD.orange),
  fD3Txt(504, 82, 'Cl-37', 13, fcD.ink, 'middle', '700'),
  fD3Txt(504, 100, '25%', 12, fcD.orange, 'middle', '700'),
  fD3Line(90, 112, 570, 112, fcD.ink, 2),
  fD3Line(270, 114, 248, 154, fcD.ink, 1.8),
  fD3Line(270, 114, 292, 154, fcD.ink, 1.8),
  fD3Line(248, 154, 292, 154, fcD.ink, 1.8),
  fD3Line(90, 212, 570, 212, fcD.ink, 2),
  fD3Line(90, 206, 90, 218, fcD.ink, 2),
  fD3Line(210, 206, 210, 218, fcD.ink, 2),
  fD3Line(330, 206, 330, 218, fcD.ink, 2),
  fD3Line(450, 206, 450, 218, fcD.ink, 2),
  fD3Line(570, 206, 570, 218, fcD.ink, 2),
  fD3Txt(90, 234, '34', 12, fcD.ink),
  fD3Txt(210, 234, '35', 12, fcD.ink),
  fD3Txt(330, 234, '36', 12, fcD.ink),
  fD3Txt(450, 234, '37', 12, fcD.ink),
  fD3Txt(570, 234, '38', 12, fcD.ink),
  fD3Arrow(270, 158, 270, 204, fcD.orange, 1.8),
  fD3Txt(282, 172, 'school ladder lands at 35.5', 12, fcD.orange, 'start', '700'),
  fD3Circle(264, 212, 4, fcD.teal),
  fD3Line(264, 220, 264, 252, fcD.teal, 2, '5 4'),
  fD3Txt(264, 272, 'precise ladder lands beside it at 35.45', 11.5, fcD.tealInk, 'middle', '600')
])

/* body SVG (iii): the Ca-40 vs Ar-40 isobar boxes */
const figD_Isobars = fchem3DSvg(660, 318, 'Isobar boxes for calcium-40 and argon-40: different Z and N routes that both reach mass number 40', [
  fD3Txt(330, 26, 'Isobars: calcium-40 and argon-40 share A = 40', 14, fcD.ink, 'middle', '700'),
  fD3Box(40, 48, 286, 196, fcD.white, fcD.amber),
  fD3Txt(183, 76, 'calcium-40', 14, fcD.ink, 'middle', '700'),
  fD3Txt(183, 104, 'Z = 20 protons', 12.5, fcD.ink),
  fD3Txt(183, 126, 'N = 20 neutrons', 12.5, fcD.ink),
  fD3Txt(183, 150, 'A = 20 + 20 = 40', 12.5, fcD.orange, 'middle', '700'),
  fD3Txt(183, 186, 'element: calcium (Z = 20)', 11.5, fcD.tealInk),
  fD3Box(334, 48, 286, 196, fcD.white, fcD.teal),
  fD3Txt(477, 76, 'argon-40', 14, fcD.ink, 'middle', '700'),
  fD3Txt(477, 104, 'Z = 18 protons', 12.5, fcD.ink),
  fD3Txt(477, 126, 'N = 22 neutrons', 12.5, fcD.ink),
  fD3Txt(477, 150, 'A = 18 + 22 = 40', 12.5, fcD.orange, 'middle', '700'),
  fD3Txt(477, 186, 'element: argon (Z = 18)', 11.5, fcD.tealInk),
  fD3Box(140, 262, 380, 40, fcD.panel, fcD.sep),
  fD3Txt(330, 288, 'same A = 40, different Z — the isobar pair', 13, fcD.ink, 'middle', '700')
])

/* body SVG (iv): the N = A − Z census ladder on gold */
const figD_GoldLadder = fchem3DSvg(560, 310, 'The census ladder for gold: mass number 197, atomic number 79, neutron number 118', [
  fD3Txt(280, 26, 'The census ladder on gold: N = A − Z', 14, fcD.ink, 'middle', '700'),
  fD3Box(120, 48, 320, 58, fcD.panel, fcD.amber),
  fD3Txt(280, 72, 'A = 197', 14, fcD.ink, 'middle', '700'),
  fD3Txt(280, 92, 'mass number — protons + neutrons', 11, fcD.tealInk),
  fD3Arrow(280, 106, 280, 138, fcD.ink, 1.8),
  fD3Txt(294, 126, 'subtract the protons', 11.5, fcD.orange, 'start', '600'),
  fD3Box(120, 138, 320, 58, fcD.panel2, fcD.orange),
  fD3Txt(280, 162, 'Z = 79', 14, fcD.ink, 'middle', '700'),
  fD3Txt(280, 182, 'the protons', 11, fcD.tealInk),
  fD3Arrow(280, 196, 280, 228, fcD.ink, 1.8),
  fD3Txt(294, 216, 'whatever remains is the neutrons', 11.5, fcD.orange, 'start', '600'),
  fD3Box(120, 228, 320, 62, fcD.white, fcD.teal),
  fD3Txt(280, 254, 'N = 197 − 79 = 118', 14, fcD.tealInk, 'middle', '700'),
  fD3Txt(280, 274, 'check: 79 + 118 = 197', 11, fcD.ink)
])

/* solution SVG: the carbon ladder rung by rung (used inside an L3 exercise) */
const figD_CarbonWalk = fchem3DSvg(620, 232, 'The carbon weighted-average ladder: 12 times 0.9893 plus 13.00335 times 0.0107 sums to 12.0107, printed as 12.011', [
  fD3Txt(310, 24, 'The carbon ladder, rung by rung', 13, fcD.ink, 'middle', '700'),
  fD3Box(60, 44, 500, 44, fcD.panel, fcD.sep),
  fD3Txt(310, 64, '12 × 0.9893 = 11.8716', 12.5, fcD.ink, 'middle', '600'),
  fD3Txt(310, 80, 'the carbon-12 share of the average', 10.5, fcD.tealInk),
  fD3Box(60, 100, 500, 44, fcD.panel, fcD.sep),
  fD3Txt(310, 120, '13.00335 × 0.0107 = 0.139136', 12.5, fcD.ink, 'middle', '600'),
  fD3Txt(310, 136, 'the carbon-13 share', 10.5, fcD.tealInk),
  fD3Box(60, 156, 500, 52, fcD.panel2, fcD.orange),
  fD3Txt(310, 178, 'sum: 12.010736 ≈ 12.0107', 13, fcD.ink, 'middle', '700'),
  fD3Txt(310, 196, 'the table prints this as 12.011', 11, fcD.orange, 'middle', '600')
])


const fcE = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fF3 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fchem3ESvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const fE3Txt = (x: number, y: number, s: string, size = 13, color = fcE.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fF3}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const fE3Line = (x1: number, y1: number, x2: number, y2: number, color = fcE.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const fE3Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const fE3Circle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const fE3Arrow = (x1: number, y1: number, x2: number, y2: number, color = fcE.ink, w = 1.8): string =>
  fE3Line(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`


const fcR = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fR3 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const fchemRSvg3 = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const fR3Txt = (x: number, y: number, s: string, size = 13, color = fcR.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fR3}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const fR3Line = (x1: number, y1: number, x2: number, y2: number, color = fcR.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const fR3Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const fR3Circle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const fR3Arrow = (x1: number, y1: number, x2: number, y2: number, color = fcR.ink, w = 1.8): string =>
  fR3Line(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonFchem301: Lesson = {
  id: 'fchem-model-ladder',
  number: '3.1',
  title: 'The Model Ladder',
  concepts: ["Dalton's indivisible atom", 'Cathode rays and the electron', "Thomson's plum-pudding model", "Rutherford's alpha-scattering rescue", 'The nuclear atom', 'Protons and neutrons'],
  objectives: [
    'State the model ladder as a chain of evidence-driven rescues — Dalton to Thomson to Rutherford to Bohr — naming what each rung explained and what evidence forced the next climb',
    'Read the discharge-tube evidence for the electron: deflection by electric and magnetic fields, the universal e/m value, and the charge measurement that fixes the electron’s mass',
    'Place the nucleus inside the atom using the radius arithmetic, and explain why the atom is almost entirely empty space',
    'Name the sub-atomic census — electron, proton, neutron — with charges and masses, and close the neutron ledger N = A − Z for gold',
  ],
  prerequisites: ['fchem-particulate-nature', 'fchem-unit-discipline'],
  sources: ['ncert-class11-chem-u2', 'openstax-chem2e-ch6'],
  blocks: [
    { kind: 'heading', text: 'Ladders, Not Portraits' },
    { kind: 'para', text: 'What is an atom really like? The honest answer is that no human eye has ever seen one, and yet chemistry behaves, in every bench and every ledger, as if it knows. The way out of that paradox is the idea of a model: a working structure built in the mind, load-bearing enough to explain what the instruments report and sturdy enough to predict what the next instrument will find. This chapter opens with three such structures standing side by side like specimens on museum display stands — a uniform fuzzy sphere, a sphere with electrons dotted through a spread-out positive paste, and a sphere with a dense core carrying everything heavy and a vast emptiness around it. They are not three portraits of the same sitter. They are three rungs of a ladder, and the picture below is worth a long look before we climb it, because each sphere was, for its decade, the best answer physics could give.' },
    { kind: 'image', src: '/figures/foundation-chemistry/fchem-3-1-models.webp', alt: 'Three atomic-model spheres on tall display stands against a warm pale background: the first a uniform fuzzy-dotted sphere, the second a sphere with small electron dots embedded through a soft positive paste, the third a sphere with a dense glowing central core and thin orbit rings around it', caption: 'Three rungs of the model ladder on display: the uniform indivisible sphere, the plum-pudding sphere with electrons dotted through positive paste, and the nuclear atom with its dense core and orbit rings — the structures this lesson climbs through, in the order science built them.' },
    { kind: 'para', text: 'The ladder is the metaphor this whole chapter will keep. Its bottom rung is Dalton’s indivisible sphere of 1803. The next rung is Thomson’s plum pudding of 1897, built when cathode rays forced a crack in indivisibility. Above it stands Rutherford’s nuclear atom of 1911, a rescue forced by alpha particles that did the unthinkable. And the top rung visible from here is Bohr’s quantum atom of 1913, whose story is lesson 3.2. Each rung was reached the same way: the rung below served faithfully, then evidence arrived that it could not carry, and the model was rebuilt — not discarded wholesale, but rescued, keeping everything the old rung explained and adding exactly the structure the new evidence demanded. That is why no rung on this ladder was ever a waste. The pudding was not a stupidity; it was the scaffold Rutherford needed in order to knock it down.' },
    { kind: 'callout', tone: 'insight', title: 'A model is a scaffold, not a portrait', text: 'A good atomic model owes three things: it must explain the evidence already collected, it must make a prediction sharp enough to be caught failing, and it must die honestly when that failure arrives. Every rung on the model ladder kept those terms. Dalton explained whole-number chemistry and died on electricity through gases; Thomson explained neutrality and died on backscattered alpha particles; Rutherford explained the scattering and will die, in the next lesson, on the stability of orbiting electrons. The ladder climbs because scaffolds are built to be outgrown.' },
    { kind: 'para', text: 'The route of this lesson follows the ladder rung by rung. First, Dalton’s sphere: what it explained so well that chemists still lean on it, and the one phenomenon it could not survive — electricity pushed through gases. Second, the discharge tube and the cathode rays it produced, ending in the most consequential weighing in physics: the electron’s mass, pinned from the charge-to-mass ratio and the electron’s charge. Third, Thomson’s honest attempt to house the electron inside the atom. Fourth, Rutherford’s alpha-scattering experiment, the astonishment it caused, and the nuclear rescue that followed, complete with the radius arithmetic that shows how empty an atom really is. Finally the census completes: proton, neutron, and the ledger N = A − Z that every later chapter will use without thinking. Examiners in every register draw their atomic-structure questions from exactly this ladder, so each pinned number on the way down deserves to be memorised on the way past.' },

    { kind: 'heading', text: 'Dalton’s Sphere: The First Rung' },
    { kind: 'para', text: 'In 1803, John Dalton rebuilt the ancient guess that matter is granular into a quantitative theory with weights attached. His atoms were tiny, solid, indivisible spheres: every atom of a given element was identical in mass and character, atoms of different elements differed in those properties, and compounds formed when whole atoms of one kind combined in simple whole-number ratios with whole atoms of another. Nothing in his instruments could cut, dent, or split such a sphere, and so nothing in his theory allowed it. The sphere was not laziness — it was the tightest structure the evidence of 1803 could carry. Dalton chose the smallest machine that explained the largest share of his data, which is precisely what a model is for.' },
    { kind: 'para', text: 'And the sphere carried a great deal. It explained why an element is what it is: identity reduced to the mass and character of one repeated sphere, so a sample of copper is copper because every sphere in it is the same. It explained the laws of chemical combination you met in the particulate chapter — conservation of mass, because atoms merely rearrange; constant composition, because a compound is always the same whole-number recipe; multiple proportions, because two elements can combine in 1:1 or 1:2 but never in fractional measures. It underwrites the mole ledger of chapter 2 as well: reactions trade in whole atoms, which is exactly why the mole counts in whole particles and why molar masses can be tabulated element by element. Every balanced equation you have ever written is the Dalton rung holding weight.' },
    { kind: 'callout', tone: 'historical', title: 'The word itself said “uncuttable”', text: 'The Greek word atomos means “cannot be cut”, and for centuries the term named a philosophical stance rather than a measurement. Dalton turned the stance into numbers — atomic weights inferred from combining ratios — which is why 1803, not antiquity, earns the date on the ladder. Indivisibility was not a stray guess; it was the theory’s load-bearing wall, which is why the evidence that eventually broke it mattered so much.' },
    { kind: 'para', text: 'But a load-bearing wall is also the theory’s vulnerability, and by the middle of the nineteenth century laboratory benches were generating a phenomenon Dalton’s wall could not carry: electricity driven through gases at low pressure. If atoms are indivisible and electrically neutral, then matter inside a sealed tube has no charged fragments to give — yet the tubes glowed, conducted, and sprayed what looked like a charged ray from their cathodes. Either the electricity was conjuring charge from nothing, which physics forbids, or the atom was not indivisible after all. The ladder’s rule was about to be enforced for the first time: a rung survives until evidence forces a climb, and this evidence was not asking politely.' },

    { kind: 'heading', text: 'Cathode Rays: The Evidence That Broke Indivisibility' },
    { kind: 'para', text: 'The instrument that broke indivisibility is almost embarrassingly simple: a sealed glass tube, a gas inside at very low pressure, two metal electrodes, and thousands of volts across them. When the pressure drops low enough and the voltage switches on, the residual gas glows, and a faint beam leaves the cathode — the negative electrode — and travels across the tube. The glow inside such tubes had been noticed early, and better vacuum pumps gradually made the beam itself visible; soon a catalogue of behaviours had accumulated: the rays travelled in straight lines and cast sharp shadows of objects placed in their path; they turned a small paddle wheel mounted in the tube, so they carried momentum — they were particles of some kind; they made glass and certain minerals fluoresce where they struck; and, decisively for what follows, they were deflected by both electric and magnetic fields, bending always toward the positive plate. Charge and particles in one beam: something charged and material was flying out of solid matter.' },
    { kind: 'figure', caption: 'The discharge tube that ended indivisibility: the beam leaves the cathode, passes the anode slit, and bends toward the positive deflection plate — the deflection that exposed the electron and its negative charge.', svg: fchem3ASvg(760, 300, 'Discharge tube: beam leaving the negative cathode, passing the anode slit, bending toward the positive deflection plate and striking a fluorescent screen', [
      fA3Txt(380, 26, 'THE DISCHARGE TUBE', 13, fcA.ink, 'middle', '700'),
      fA3Txt(380, 46, 'a gas at low pressure, thousands of volts, and a glowing beam that answers to fields', 11, fcA.mid),
      fA3Box(60, 92, 640, 118, fcA.white, fcA.tealInk, 16),
      fA3Box(172, 104, 12, 96, fcA.tealInk, 'none', 2),
      fA3Line(178, 200, 178, 218, fcA.ink, 1.5),
      fA3Txt(178, 232, 'cathode (−)', 11, fcA.tealInk),
      fA3Box(312, 104, 12, 38, fcA.amber, 'none', 2),
      fA3Box(312, 158, 12, 42, fcA.amber, 'none', 2),
      fA3Line(318, 200, 318, 218, fcA.ink, 1.5),
      fA3Txt(318, 232, 'anode (+)', 11, fcA.amber),
      fA3Txt(308, 172, 'anode slit', 10, fcA.ink, 'end'),
      fA3Line(186, 150, 428, 150, fcA.red, 1.8),
      fA3Circle(230, 150, 2.2, fcA.red),
      fA3Circle(270, 150, 2.2, fcA.red),
      fA3Circle(300, 150, 2.2, fcA.red),
      fA3Txt(240, 140, 'cathode rays', 11, fcA.red),
      fA3Box(430, 112, 130, 10, fcA.amber, 'none', 2),
      fA3Txt(495, 106, 'positive plate (+)', 11, fcA.amber),
      fA3Box(430, 188, 130, 10, fcA.tealInk, 'none', 2),
      fA3Txt(495, 226, 'negative plate (−)', 11, fcA.tealInk),
      fA3Line(430, 150, 540, 138, fcA.red, 1.8),
      fA3Arrow(540, 138, 658, 124, fcA.red, 1.8),
      fA3Txt(560, 160, 'bends toward the + plate', 10.5, fcA.red),
      fA3Box(660, 104, 14, 96, fcA.sep, fcA.amber, 4),
      fA3Circle(667, 124, 4, fcA.red),
      fA3Txt(667, 232, 'fluorescent screen', 11, fcA.amber),
      fA3Txt(380, 278, 'the beam bends toward the positive plate — the rays carry negative charge', 11, fcA.ink),
    ]) },
    { kind: 'para', text: 'The deflection in the figure above is the whole discovery compressed into one bent line. An electric field between two plates pushes a charged particle toward the plate of opposite sign, and the cathode ray bent toward the positive plate, so the ray’s particles carry negative charge. A magnetic field deflected them too, and the two deflections could be played against each other in a single tube: set the electric and magnetic forces to cancel exactly, and the speed of the particles follows; then remove one field, measure the remaining curvature, and the ratio of charge to mass falls out. That ratio is written e/m, and when J. J. Thomson ran the balance in 1897 he pinned a remarkable number: the electron’s charge-to-mass ratio is $1.758820 \\times 10^{11}$ C/kg. Read the units aloud — coulombs of charge packed into every kilogram of mass — and the number says the particles are ferociously light for the charge they carry.' },
    { kind: 'para', text: 'Then came the result that made the particle universal rather than merely curious. Thomson varied everything a sceptic could name: he filled the tube with hydrogen, with air, with carbon dioxide; he swapped cathodes of aluminium and platinum and other metals. The ratio did not move. Every gas and every cathode delivered the same e/m of $1.758820 \\times 10^{11}$ C/kg, to the precision the tubes allowed. Whatever these particles were, they were not a property of the electrode, or of the gas, or of the apparatus — they were being shaken loose from matter itself, everywhere the same. Matter, of every element on the periodic table, was shedding one identical charged grain. Dalton’s indivisible sphere could not host that fact, because an indivisible sphere has no parts to shed. The grain needed a name — the electron — and the atom needed a new rung on the ladder.' },
    { kind: 'para', text: 'But notice what the ratio alone cannot give. The number e/m collapses two unknowns into one: a particle carrying twice the charge and twice the mass would leave exactly the same trace across the deflection plates, and a hundred charge-and-mass pairs could hide behind the same $1.758820 \\times 10^{11}$ C/kg. To weigh the particle — to turn the ratio into a mass in kilograms — Thomson needed the charge itself, measured independently, and no deflection tube could supply that, because every deflection in the tube answers to the same ratio. The missing instrument came later: the oil-drop balance, which holds a charged droplet suspended between gravity and an electric field and reads the droplet’s charge directly from the voltage that holds it still. With the two pins in hand — charge from the droplets, ratio from the tube — the electron’s mass was one division away, and the worked chain below runs exactly that division.' },
    { kind: 'example', title: 'The electron’s mass, worked once', steps: [
      'Take the charge pin: a Millikan-type experiment fixes the electron’s charge at $1.6022 \\times 10^{-19}$ C.',
      'Take the e/m pin from the discharge tube: $1.758820 \\times 10^{11}$ C/kg.',
      'Divide charge by the ratio: charge ÷ (charge/mass) = mass, so $1.6022 \\times 10^{-19} \\div 1.758820 \\times 10^{11} = 9.109 \\times 10^{-31}$ kg.',
      'Check the sense: a proton’s mass is $1.6726 \\times 10^{-27}$ kg, so the electron is about 1836 times lighter — the lightest known constituent of matter.',
    ], answer: 'The electron’s mass is $9.109 \\times 10^{-31}$ kg — about 1836 times lighter than a proton.' },
    { kind: 'derivation', title: 'From e/m and charge to mass: weighing the lightest thing', statement: 'Two pins — the charge-to-mass ratio from the discharge tube and the charge itself from the oil-drop type measurement — divide to give the electron’s mass. The arithmetic is worth walking slowly, because it is the standard school derivation of $9.109 \\times 10^{-31}$ kg.', steps: [
      { label: 'Split', explanation: 'the measured ratio e/m carries units of C/kg, which is charge divided by mass; so mass = charge ÷ (e/m).', formula: 'm = \\frac{q}{(e/m)}' },
      { label: 'Take', explanation: 'substitute the two pins, the charge $1.6022 \\times 10^{-19}$ C and the ratio $1.758820 \\times 10^{11}$ C/kg, and divide the numbers and the powers of ten separately.', formula: 'm = \\frac{1.6022 \\times 10^{-19}\\ \\text{C}}{1.758820 \\times 10^{11}\\ \\text{C/kg}}' },
      { label: 'So', explanation: 'the number part gives 1.6022 ÷ 1.758820 ≈ 0.9109, and the power part gives $10^{-19} \\div 10^{11} = 10^{-30}$; reassemble as $0.9109 \\times 10^{-30} = 9.109 \\times 10^{-31}$ kg.', formula: 'm = 9.109 \\times 10^{-31}\\ \\text{kg}' },
      { label: 'Check', explanation: 'convert to atomic mass units by dividing by $1.6605 \\times 10^{-27}$ kg/u: the electron weighs about 0.00055 u — which is why, next to a proton’s $1.6726 \\times 10^{-27}$ kg, it is the featherweight of the census.', formula: '\\frac{9.109 \\times 10^{-31}}{1.6605 \\times 10^{-27}} \\approx 5.5 \\times 10^{-4}\\ \\text{u}' },
    ], result: 'The electron’s mass is $9.109 \\times 10^{-31}$ kg, about 0.00055 u — a value the rest of chemistry will treat as almost too small to carry.' },
    { kind: 'para', text: 'The charge deserved its own experiment, and Millikan’s oil-drop measurement supplied it: tiny charged droplets suspended between plates, gravity balanced against the electric force, and a beautiful pattern in the ledger of readings: every droplet carried a charge that was a whole-number multiple of one smallest value, $1.6022 \\times 10^{-19}$ C. Never a fraction, never an odd amount — always one, two, three units of the same elementary charge. Charge, in other words, is quantised: it comes in indivisible lumps, and the lump on a single electron is $1.6022 \\times 10^{-19}$ C. The proton carries exactly one lump in the positive direction, and the neutron carries none at all. With charge and ratio both pinned, the electron’s mass followed by simple division, as the example above showed — and for the first time in history, a constituent inside the atom had been weighed.' },
    { kind: 'terms', items: [
      { term: 'discharge tube', def: 'A sealed glass tube holding gas at low pressure with electrodes at each end; at high voltage, the residual gas glows and a ray leaves the cathode — the instrument that exposed the electron.' },
      { term: 'cathode rays', def: 'The beam that travels from cathode to anode in a discharge tube: straight-travelling, momentum-carrying, negatively charged particles, identical for every gas and cathode material.' },
      { term: 'electron', def: 'The universal negatively charged constituent of all matter, charge $-1.6022 \\times 10^{-19}$ C and mass $9.109 \\times 10^{-31}$ kg — about 0.00055 u.' },
      { term: 'e/m ratio', def: 'Charge divided by mass, measured by balancing electric and magnetic deflections; for the electron it is $1.758820 \\times 10^{11}$ C/kg, independent of gas and cathode material.' },
      { term: 'quantisation of charge', def: 'The finding that all free charges are whole-number multiples of $1.6022 \\times 10^{-19}$ C — the elementary charge carried by one electron (negative) or one proton (positive).' },
    ] },
    { kind: 'heading', text: 'Thomson’s Plum Pudding: An Honest Second Rung' },
    { kind: 'para', text: 'An electron inside an atom had to live somewhere, and in the years after his 1897 discovery Thomson built the simplest house that fit. His model, nicknamed the plum pudding, pictured the atom as a sphere of positively charged matter with the negative electrons embedded through it like fruit through a pudding — the positive paste supplying the bulk and the neutrality, the electron plums sitting in stable spots within it. The sphere was still the atom’s whole extent, exactly as Dalton had drawn it; what changed was that the sphere now had interior structure. For the first time, an atom was a thing with parts, and the parts were arranged rather than merely packed. Examiners describe this model in one line — positive charge spread uniformly through the sphere, electrons dotted within — and then, in the next breath, ask what killed it, so keep both halves of the story together.' },
    { kind: 'para', text: 'The pudding deserves honest credit, because it carried real weight before it fell. It explained neutrality elegantly: the negative plums exactly balance the positive paste, so atoms are neutral, as every experiment demanded. It explained why atoms can be ionised: an electron plum can be pulled out of the paste, leaving a positive ion behind — which is precisely the process running inside every discharge tube, and the reason the tubes emitted electrons in the first place. It even gestured at why atoms of an element are identical: the same paste with the same plums in the same arrangement. What the pudding could not do was say anything sharp about how the plums were arranged or how much of the atom’s mass the paste actually held — and physics was about to ask exactly those questions, with a beam of particles heavy enough to get an answer.' },
    { kind: 'callout', tone: 'insight', title: 'A good model dies by prediction', text: 'The plum pudding made a prediction sharp enough to be caught failing: if the positive charge is spread out softly through the whole sphere, then a fast, heavy, positively charged particle fired into the atom should glide through, suffering only gentle nudges from the diffuse paste. It should never, ever be thrown backwards. That is a real, testable, falsifiable prediction — and it is exactly what made the pudding’s death scientifically valuable. Models that predict nothing cannot be rescued from; the pudding could.' },
    { kind: 'para', text: 'And so the stage was set for the most consequential particle beam in history. In those years the alpha particle — a heavy, fast, positively charged projectile spat out by radioactive atoms — had become a standard laboratory tool, and Rutherford’s team decided to fire alpha particles at gold foil to probe, gently, the interior of Thomson’s atom. Gold was chosen because it can be beaten into foil thinner than almost anything else, and because its heavy atoms would interact strongly with anything they met. The expectation was modest and the pudding demanded it: every alpha should pass through the diffuse positive sphere with, at most, a small wobble. What the detector actually saw rewrote the atom.' },

    { kind: 'heading', text: 'The Alpha-Scattering Rescue: Finding the Nucleus' },
    { kind: 'para', text: 'The experiment is a story in three acts, and the figure below stages it. A source fires a spray of alpha particles at a whisper-thin gold foil; a movable fluorescent screen waits around the foil to catch wherever the alphas end up. Act one went as expected: the overwhelming majority of the alphas sailed straight through the foil without any sensible deflection, as if the foil were mostly nothing at all. Act two brought a surprise: a small fraction came out bent, deflected by measurable angles from their original line. And act three brought the astonishment that Rutherford would spend the rest of his career remarking on: a very small number of alphas bounced almost straight back toward the source. In his own famous image, it was as startling as firing a shell at a sheet of tissue paper and having it come back and hit you.' },
    { kind: 'figure', caption: 'The alpha-scattering experiment: most alphas pass straight through the gold foil, a few bend by small angles, and — impossibly for a pudding atom — a rare few rebound almost the way they came.', svg: fchem3ASvg(760, 320, 'Alpha-scattering experiment: alpha source fires at a thin gold foil; most alphas pass straight through, a few bend by small angles, and a rare few bounce back; a tiny nucleus sits at the foil', [
      fA3Txt(380, 26, 'THE ALPHA-SCATTERING EXPERIMENT', 13, fcA.ink, 'middle', '700'),
      fA3Txt(380, 46, 'a spray of fast, heavy, positively charged alpha particles meets a whisper-thin gold foil', 11, fcA.mid),
      fA3Box(40, 138, 80, 44, fcA.panel2, fcA.orange, 6),
      fA3Txt(80, 158, 'alpha', 11, fcA.orange),
      fA3Txt(80, 174, 'source', 11, fcA.orange),
      fA3Arrow(122, 160, 414, 160, fcA.orange, 1.8),
      fA3Circle(180, 160, 2.5, fcA.orange),
      fA3Circle(240, 160, 2.5, fcA.orange),
      fA3Circle(300, 160, 2.5, fcA.orange),
      fA3Circle(360, 160, 2.5, fcA.orange),
      fA3Box(420, 88, 9, 144, fcA.sep, fcA.amber, 3),
      fA3Txt(424, 78, 'gold foil', 11, fcA.amber),
      fA3Circle(424, 160, 5, fcA.red),
      fA3Line(430, 166, 468, 196, fcA.red, 1.5, '3 2'),
      fA3Txt(472, 200, 'nucleus: all the + charge, tiny and heavy', 10.5, fcA.red, 'start'),
      fA3Arrow(429, 160, 700, 160, fcA.green, 1.8),
      fA3Txt(566, 152, 'most pass straight through', 11, fcA.green),
      fA3Arrow(429, 152, 668, 88, fcA.teal, 1.8),
      fA3Txt(590, 74, 'a few bend by small angles', 11, fcA.tealInk),
      fA3Arrow(420, 150, 330, 92, fcA.red, 1.8),
      fA3Txt(298, 76, 'rarely, one rebounds', 11, fcA.red),
      fA3Txt(380, 262, 'the pudding prediction: every alpha should slide through with barely a nudge', 11, fcA.ink),
      fA3Txt(380, 288, 'what the foil delivered: only a tiny, heavy, positive core could turn an alpha around', 11.5, fcA.amber),
    ]) },
    { kind: 'para', text: 'Why was the rebound so impossible? Run the physics honestly. An alpha particle is thousands of times heavier than an electron, so electron plums could no more reverse its flight than a pebble could turn a cannonball; the plums are irrelevant to the outcome. That leaves the positive paste — and a paste spread through the entire atomic volume pushes back gently, gradually, from all sides at once. Newtonian mechanics is merciless here: the maximum deflection a diffuse positive sphere can deliver to a fast heavy alpha is a small fraction of a degree, nowhere near the small angles observed, and utterly incapable of the head-on rebounds. Each rebounding alpha had met, in one collision, a force enormous enough to reverse thousands of times its own momentum — a force that could only come from a charge far more concentrated than any paste. The pudding did not merely mispredict; it mispredicted by an entire order of physical reality.' },
    { kind: 'para', text: 'Rutherford’s rescue kept everything the scattering data forced and nothing it forbade. Almost all alphas passing straight through meant the atom is almost all empty — whatever holds the mass and charge is confined to a region tiny compared with the atom’s whole span. Small deflections meant alphas passing near that region felt its concentrated charge. The rare rebounds meant head-on encounters with something carrying the entire positive charge and essentially the entire mass of the atom in one spot. The structure that fits all three observations is the nuclear atom: a minute, dense, positively charged nucleus at the centre, with the electrons occupying the vast outer space. The positive charge did not vanish from the model; it withdrew — condensed from a spread-out paste into a compact core. Every hard observation was carried by the new rung, and the pudding’s genuine successes — neutrality, ionisation — survived intact, since a nucleus plus outer electrons is still neutral and still loses electrons when struck.' },
    { kind: 'derivation', title: 'The radius arithmetic: how empty is an atom?', statement: 'Two radius pins — the atomic radius at about $10^{-10}$ m and the nuclear radius at about $10^{-15}$ m — turn into a volume verdict with one division and one cube. This is the standard school computation, and its honest headline is that the nucleus fills about 1 part in $10^{15}$ of the atom’s volume.', steps: [
      { label: 'Split', explanation: 'the radius ratio divides the two pinned radii; the volume ratio then follows by cubing it, because volume scales as the cube of a length.', formula: '\\frac{r_{\\text{atom}}}{r_{\\text{nucleus}}} = \\frac{10^{-10}\\ \\text{m}}{10^{-15}\\ \\text{m}}' },
      { label: 'Take', explanation: 'divide the powers of ten: $10^{-10} \\div 10^{-15} = 10^{5}$, so the atom is one hundred thousand times wider than its nucleus.', formula: '\\frac{r_{\\text{atom}}}{r_{\\text{nucleus}}} = 10^{5}' },
      { label: 'So', explanation: 'cube the ratio for volume: $(10^{5})^{3} = 10^{15}$. The nucleus fills 1 part in $10^{15}$ of the atom’s volume — everything else is, in the strict volumetric sense, emptiness traversed by alphas without a scratch.', formula: '\\left(10^{5}\\right)^{3} = 10^{15}' },
      { label: 'Check', explanation: 'run the same ratio as a scale-up: a nucleus swollen to marble size — radius 1 cm — sits in an atom of radius $1\\ \\text{cm} \\times 10^{5} = 1$ km, a marble on the edge of a kilometre-wide sphere. The arithmetic is the same ratio at a hand-held scale, and it is why “mostly empty atom” is a statement about volume, not about the mass: the marble and the kilometre both belong to the atom, and the mass almost all lives in the marble.' },
    ], result: 'Radius ratio $10^{5}$; volume ratio $(10^{5})^{3} = 10^{15}$ — the nucleus occupies about 1 part in $10^{15}$ of the atom’s volume.' },
    { kind: 'callout', tone: 'warn', title: 'Mostly empty, never nothing', text: '“The atom is empty space” is a true sentence about volume and a false sentence about physics. The outer volume is occupied — by the electrons and, more fundamentally, by the electric fields and forces those electrons carry. Matter feels solid because the outer electron regions of one atom repel those of its neighbour, not because atoms are packed with stuff. So say it precisely, as examiners want it: the nucleus holds essentially all the mass in roughly one part in $10^{15}$ of the volume, and the remaining volume is where the electrons live and where chemistry happens.' },
    { kind: 'heading', text: 'The Census Completes: Protons and Neutrons' },
    { kind: 'para', text: 'The nuclear atom answered where the positive charge lives, and that immediately raised the next question: what is the nucleus made of? Since the atom is neutral, and its electrons each carry one negative elementary charge of $1.6022 \\times 10^{-19}$ C, the nucleus must contain positive charge in exactly matching lumps — which pointed to a positive counterpart particle, one lump of charge bound to a heavy mass. The discharge tube itself supplied the clue. Run the same tube with a perforated cathode, and a new ray appears behind it, travelling in the opposite direction to the cathode ray: the canal ray, made of positively charged particles streaming through the holes in the cathode. Their charge-to-mass ratio depended on the gas filling the tube — the canal particles were ions of that gas itself — and for hydrogen the ratio came out highest, marking the smallest mass any particle carrying one positive elementary charge could have. That lightest positive particle is the proton: charge $+1.6022 \\times 10^{-19}$ C, mass $1.6726 \\times 10^{-27}$ kg, and it is the name Rutherford gave the hydrogen nucleus when he pinned it down in 1919.' },
    { kind: 'para', text: 'But one particle per lump of charge still did not balance the mass books. Step up the periodic table and the mismatch grows fast: element after element carried far more mass than its proton count could explain, and nothing charged, however cleverly hunted, could fill the gap. Something else heavy had to be hiding in the nucleus — something with mass but no charge, which is exactly why every charge-based detection method walked straight past it. The break came through a strange radiation: when alpha particles struck beryllium, the metal emitted a penetrating ray that knocked protons out of the hydrogen-rich wax in front of a detector. Rays that could eject protons had to be heavy themselves; rays unaffected by electric and magnetic fields had to carry no charge. In 1932 James Chadwick measured the effect carefully and announced the missing particle: the neutron, mass $1.6750 \\times 10^{-27}$ kg — a shade heavier than the proton, neutral in every instrument sense — completing the census of the atom’s interior.' },
    { kind: 'terms', items: [
      { term: 'canal rays', def: 'Positive rays that stream through holes in a perforated cathode of a discharge tube; their lightest variety, from hydrogen gas, revealed the proton.' },
      { term: 'proton', def: 'The nucleus’s positive particle: charge $+1.6022 \\times 10^{-19}$ C and mass $1.6726 \\times 10^{-27}$ kg, named by Rutherford in 1919.' },
      { term: 'neutron', def: 'The nucleus’s neutral particle, announced by Chadwick in 1932: no charge, mass $1.6750 \\times 10^{-27}$ kg — slightly heavier than the proton.' },
      { term: 'atomic number (Z)', def: 'The number of protons in a nucleus; it fixes the element’s identity and, for a neutral atom, the number of electrons as well.' },
      { term: 'mass number (A)', def: 'The count of nucleons — protons plus neutrons — in a nucleus; with Z it closes the neutron ledger, N = A − Z.' },
      { term: 'nucleon', def: 'A collective name for the particles in the nucleus: protons and neutrons together, the carriers of essentially all the atom’s mass.' },
    ] },
    { kind: 'example', title: 'The gold census, worked once', steps: [
      'Take the identity pins for gold: atomic number Z = 79, mass number A = 197.',
      'Split the census: protons come from Z, electrons from neutrality, neutrons from N = A − Z.',
      'Now the protons: Z = 79 means the gold nucleus holds 79 protons.',
      'So the electrons: the atom is neutral, so it carries 79 electrons to balance the 79 positive charges.',
      'Take the neutrons: N = A − Z = 197 − 79 = 118.',
      'Check the ledger: 79 protons + 118 neutrons = 197 nucleons — the count closes exactly.',
    ], answer: 'Gold carries 79 protons, 79 electrons and 118 neutrons (N = 197 − 79 = 118).' },
    { kind: 'table', caption: 'The sub-atomic census, with every mass and charge pinned; the u column comes from dividing each kg mass by $1.6605 \\times 10^{-27}$ kg/u.', head: ['Particle', 'Charge', 'Mass (kg)', 'Mass (u)', 'Where it lives'], rows: [
      ['electron', '$-1.6022 \\times 10^{-19}$ C', '$9.109 \\times 10^{-31}$', '≈ 0.00055 u', 'outside the nucleus, in the atom’s vast outer volume'],
      ['proton', '$+1.6022 \\times 10^{-19}$ C', '$1.6726 \\times 10^{-27}$', '≈ 1.0073 u', 'inside the nucleus'],
      ['neutron', 'no charge', '$1.6750 \\times 10^{-27}$', '≈ 1.0087 u', 'inside the nucleus'],
    ] },
    { kind: 'para', text: 'Read the census table slowly, because two of its rows are quietly devastating. Divide the proton’s mass by the electron’s and you get $1.6726 \\times 10^{-27} \\div 9.109 \\times 10^{-31} \\approx 1836$ — nearly two thousand electrons weigh no more than one proton. Even the neutron edges the proton out slightly, $1.6750 \\times 10^{-27}$ against $1.6726 \\times 10^{-27}$ kg, which matters because free neutrons decay while protons do not, a fact the physics shelf treats at depth but which school chemistry only needs as a fixed comparison. The practical consequence is the one the mole ledger of chapter 2 already leans on: when you add up an atom’s mass, the electrons contribute about 0.00055 u each — for gold, 79 electrons amount to roughly 0.04 u against the nucleons’ roughly 197 u — so atomic mass tables simply fold the electrons into the nuclear mass and quote whole-element masses without ceremony. The mass of matter lives in its nuclei; the chemistry of matter lives in its electrons. Hold both halves of that sentence, and the periodic table ahead will make sense.' },
    { kind: 'formula', name: 'Neutron number', latex: 'N = A - Z', note: 'mass number minus atomic number gives the neutron count — the ledger every nuclide question opens with' },
    { kind: 'para', text: 'The census closes with a convention worth naming, because every later chapter speaks it fluently. An element is declared by its proton count Z — change Z and you have changed the element itself. Its mass is carried by the nucleon count A. Notation writes the pair compactly around the element’s symbol, mass number as a superscript and atomic number as a subscript, as in $^{197}_{79}\\text{Au}$ for gold. And when two atoms share a proton count but differ in neutron count — same Z, different A — they are isotopes of one element: chemically near-identical, since chemistry is electron business, but different in mass. The neutron ledger N = A − Z is therefore the first tool a nuclear question reaches for, and the gold worked example above is the pattern to imitate on every such question.' },
    { kind: 'heading', text: 'The Ladder Map — and Why the Climb Continues' },
    { kind: 'para', text: 'Step back from the details and the whole lesson fits in one diagram. The map below lays out the four rungs this chapter climbs — Dalton, Thomson, Rutherford, Bohr — and, hanging from every arrow between them, the evidence that made the current rung unlivable. Read it from the bottom up and it is a history; read it from the left as a method and it is the whole discipline of physics-driven chemistry: build the tightest model the evidence allows, watch the next beam of evidence hit it, and climb when it breaks. Keep this map in your head through the rest of the chapter, because every later lesson — orbits, quantum numbers, orbitals — is either a rung on it or the scaffolding that holds a rung up.' },
    { kind: 'figure', caption: 'The ladder map: four rungs from Dalton to Bohr, and beneath each arrow the piece of evidence that forced the climb — the chapter’s whole storyline in one diagram.', svg: fchem3ASvg(760, 430, 'Ladder map: boxes for Dalton 1803, Thomson 1897, Rutherford 1911 and Bohr 1913 connected by arrows, each arrow labelled with the evidence that forced the climb', [
      fA3Txt(380, 26, 'THE MODEL LADDER: EVERY RUNG EARNED BY EVIDENCE', 13, fcA.ink, 'middle', '700'),
      fA3Box(120, 42, 300, 62, fcA.panel, fcA.amber),
      fA3Txt(270, 66, 'DALTON, 1803', 12.5, fcA.ink, 'middle', '700'),
      fA3Txt(270, 88, 'the indivisible sphere', 11, fcA.mid),
      fA3Arrow(270, 104, 270, 140, fcA.ink, 2),
      fA3Txt(300, 122, 'electricity through gases refused to fit an indivisible atom', 11, fcA.tealInk, 'start'),
      fA3Box(120, 140, 300, 62, fcA.white, fcA.tealInk),
      fA3Txt(270, 164, 'THOMSON, 1897', 12.5, fcA.ink, 'middle', '700'),
      fA3Txt(270, 186, 'the plum pudding', 11, fcA.mid),
      fA3Arrow(270, 202, 270, 238, fcA.ink, 2),
      fA3Txt(300, 220, 'alpha particles bounced back from gold — a pudding cannot do that', 11, fcA.tealInk, 'start'),
      fA3Box(120, 238, 300, 62, fcA.panel2, fcA.orange),
      fA3Txt(270, 262, 'RUTHERFORD, 1911', 12.5, fcA.ink, 'middle', '700'),
      fA3Txt(270, 284, 'the nuclear atom', 11, fcA.mid),
      fA3Arrow(270, 300, 270, 336, fcA.ink, 2),
      fA3Txt(300, 318, 'line spectra refused the nuclear atom’s continuous rainbow', 11, fcA.tealInk, 'start'),
      fA3Box(120, 336, 300, 62, fcA.faint, fcA.tealInk),
      fA3Txt(270, 360, 'BOHR, 1913', 12.5, fcA.ink, 'middle', '700'),
      fA3Txt(270, 382, 'fixed-energy orbits — lesson 3.2', 11, fcA.tealInk),
      fA3Txt(380, 416, 'each arrow is evidence the current rung could not survive; the climb is the science', 11.5, fcA.mid),
    ]) },
    { kind: 'para', text: 'And the map, honest as it is, still hides an open wound at the Rutherford rung. Think the nuclear atom through mechanically: the electrons carry negative charge, the nucleus carries positive charge, and an oppositely charged particle at rest is impossible — it would fall inward. So the electrons must be moving, circling the nucleus to keep from collapsing onto it. But classical electromagnetism adds a brutal rider: a charged particle that accelerates — and moving in a circle is accelerating, since the direction of velocity changes at every instant — must radiate energy away continuously. An orbiting electron should spiral inward as it radiates, its orbit shrinking without limit, until the atom collapses. Run the classical numbers and the collapse takes only the tiniest fraction of a second. The nuclear atom, taken seriously, predicts that every atom in the universe should implode almost at once — and yet the chair you are sitting on, and every atom of you, is conspicuously stable. Worse, a continuously radiating atom should emit a smooth, continuous rainbow of light, while real atoms glow in sharp, discrete coloured lines — the spectral fingerprints that flasks of hydrogen had been showing for decades.' },
    { kind: 'para', text: 'Two failures, one diagnosis: the classical rules that served the ladder so well below the atomic scale do not survive on it. Something must forbid the electron from spiralling continuously — some structure in the electron’s motion that fixes it to particular conditions and particular energies, radiating only in definite jumps between them. In 1913, Bohr supplied the first rung built on exactly that idea: electrons hold to fixed-energy orbits, they radiate only when they jump between orbits, and the jump’s energy sets the colour of the light. That is the quantum rung, and it is lesson 3.2’s whole story: what Bohr’s orbits are, the arithmetic that pins hydrogen’s spectrum to them, and the deeper climb to orbitals that Bohr himself could not survive. The ladder’s rule holds to the last: a rung is a rescue, not a resting place.' },
    { kind: 'callout', tone: 'exam', title: 'What examiners take from this rung', text: 'From this lesson, the standard demands are exact: the electron’s e/m as $1.758820 \\times 10^{11}$ C/kg with the gas-and-cathode independence argument; the charge $1.6022 \\times 10^{-19}$ C dividing through to the mass $9.109 \\times 10^{-31}$ kg; the proton’s $1.6726 \\times 10^{-27}$ kg and the neutron’s $1.6750 \\times 10^{-27}$ kg with the ratio ≈ 1836; the radius pair $10^{-10}$ m against $10^{-15}$ m giving ratios $10^{5}$ and $10^{15}$; the date ladder 1803 → 1897 → 1911 → 1913 → 1932; and N = A − Z closing on any nuclide. Name the evidence with each model — that pairing is what separates a recall answer from an understanding answer.' },
    { kind: 'para', text: 'One habit closes the lesson. Whenever you meet a new model in this book — and the rest of this chapter introduces two more of them — ask the ladder’s three questions in order: what evidence built it, what does it predict sharply enough to be caught failing, and what would its successor have to keep? The students who carry that habit climb this chapter’s ladder as a story, with every number pinned to the instrument that measured it, instead of memorising four dates and five constants as loose freight. The scaffold is built; next lesson, we take the quantum rung.' },
    { kind: 'quiz', items: [
      { q: 'Thomson measured the same e/m ratio — $1.758820 \\times 10^{11}$ C/kg — whatever gas filled his discharge tube and whatever metal the cathode was made of. What does that universality most strongly imply?',
        options: ['The electron is a special property of cathode-ray tubes and appears only inside them', 'The electron is a universal constituent of all matter, not a property of the electrode or the gas', 'The e/m ratio of the rays depends on the voltage applied across the tube', 'The rays carry no charge, so their e/m ratio cannot vary with material'],
        answer: 1,
        explain: 'If the same charge-to-mass ratio emerges from every gas and every cathode, the particle cannot be a property of any particular material — it must be a common building block shaken loose from matter of every kind. That inference is exactly what made the electron a universal constituent of all matter and what forced Dalton’s indivisible sphere off the ladder; the tube merely supplied the stage.' },
      { q: 'In the alpha-scattering experiment, which observation forced Rutherford to abandon Thomson’s plum-pudding model?',
        options: ['Most alpha particles were absorbed completely by the gold foil', 'No alpha particle managed to get through the foil at all', 'A very small fraction of the alpha particles bounced almost straight back, which a spread-out positive sphere could never cause', 'The alpha particles split the gold atoms into atoms of lighter elements'],
        answer: 2,
        explain: 'A pudding atom spreads its positive charge softly through the whole sphere, and such a diffuse charge can only nudge a fast, heavy alpha by a fraction of a degree. A rebound — a full reversal of thousands of times the electron’s mass — demands all the positive charge and nearly all the mass concentrated in one tiny spot. The rare backscatter was therefore the observation no pudding could survive, and it is the one that built the nuclear atom.' },
      { q: 'An atom of gold carries atomic number Z = 79 and mass number A = 197. How many neutrons does its nucleus hold?',
        options: ['79 — the neutron count always equals the proton count', '197 — every nucleon in the nucleus is a neutron', '276 — neutrons are counted as the sum A + Z', '118 — the neutron ledger reads N = A − Z = 197 − 79'],
        answer: 3,
        explain: 'The mass number A counts all nucleons, so the neutrons are whatever remain after the protons are subtracted: N = A − Z = 197 − 79 = 118. The check closes the ledger: 79 protons plus 118 neutrons equals 197 nucleons exactly. Option 1 confuses neutrality (which fixes electrons, not neutrons) and option 2 forgets that protons are nucleons too.' },
      { q: 'The atomic radius is about $10^{-10}$ m and the nuclear radius about $10^{-15}$ m. What fraction of the atom’s volume does the nucleus actually fill?',
        options: ['About 1 part in $10^{15}$ — volume scales as the cube of the radius ratio $10^{5}$', 'About 1 part in $10^{5}$ — volume grows in step with the radius', 'About half — the nucleus fills most of the atom it belongs to', 'About 1 part in $10^{25}$ — volume scales as the square of the radius ratio'],
        answer: 0,
        explain: 'The radius ratio is $10^{-10} \\div 10^{-15} = 10^{5}$, and volume scales as the cube of a length, so the volume ratio is $(10^{5})^{3} = 10^{15}$. The nucleus therefore fills about 1 part in $10^{15}$ of the atomic volume — the honest content of the phrase “mostly empty atom”. Taking volume in step with radius, or squaring the ratio instead of cubing it, misses the geometry of spheres.' },
      { q: 'Millikan-type oil-drop experiments find droplets carrying $1.6022 \\times 10^{-19}$ C, $3.2044 \\times 10^{-19}$ C, $4.8066 \\times 10^{-19}$ C and so on — always whole multiples of the same smallest value. What does this establish?',
        options: ['Charge can take any value whatever, and the whole-number pattern is a coincidence of the droplets', 'Charge is quantised — it comes only in whole multiples of $1.6022 \\times 10^{-19}$ C, the elementary charge the electron carries', 'The electron’s charge is larger than the proton’s charge', 'Droplets gain charge gradually and continuously as they evaporate in the field'],
        answer: 1,
        explain: 'Every measured charge is a whole-number multiple of one smallest value, $1.6022 \\times 10^{-19}$ C — one electron’s worth, two electrons’ worth, three. That is quantisation of charge: electricity comes in indivisible lumps, not in arbitrary amounts. It is the measurement that, divided into Thomson’s e/m ratio, fixes the electron’s mass at $9.109 \\times 10^{-31}$ kg, and it explains why protons carry exactly the same magnitude with the opposite sign.' },
    ] },
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Thomson’s e/m pin and the Millikan-type charge pin together weigh the electron. Compute the electron’s mass in kg, showing every power-of-ten step.',
          solution: ['Split the definition: the measured ratio e/m is charge divided by mass, so mass = charge ÷ (e/m).',
            'Take the pins: charge $1.6022 \\times 10^{-19}$ C and ratio $1.758820 \\times 10^{11}$ C/kg.',
            'Now divide the number parts: 1.6022 ÷ 1.758820 ≈ 0.9109.',
            'So divide the powers of ten: $10^{-19} \\div 10^{11} = 10^{-30}$, giving $0.9109 \\times 10^{-30}$ kg.',
            'Check the sense: a proton’s mass is $1.6726 \\times 10^{-27}$ kg, so the electron is about 1836 times lighter — the pinned ratio, and the reason it is the featherweight of the census.',
            'Hence the electron’s mass is $9.109 \\times 10^{-31}$ kg.'],
          answer: '$9.109 \\times 10^{-31}$ kg (≈ 0.00055 u)' },
        { q: 'A neutral atom of gold carries Z = 79 and A = 197. Give its full sub-atomic census — protons, electrons and neutrons — and close the ledger.',
          solution: ['Split the census: protons come from Z, electrons from neutrality, and neutrons from the ledger N = A − Z.',
            'Take the protons: Z = 79, so the nucleus holds 79 protons.',
            'Now the electrons: the atom is neutral, so 79 electrons balance the 79 positive charges.',
            'So the neutrons: N = A − Z = 197 − 79 = 118.',
            'Check the ledger: 79 protons + 118 neutrons = 197 nucleons — the mass number is reproduced exactly.',
            'Hence the gold census: 79 protons, 79 electrons, 118 neutrons.'],
          answer: '79 protons, 79 electrons, 118 neutrons (N = 197 − 79 = 118)',
          figures: [{ caption: 'The gold census as a three-box walk: protons from Z, electrons from neutrality, and the neutrons closed off by the ledger N = A − Z.', svg: fchem3ASvg(560, 190, 'Gold census walk: three boxes showing protons Z equals 79, neutrons A minus Z equals 118, and electrons 79 in a neutral atom, closing 197 nucleons', [
            fA3Txt(280, 24, 'THE GOLD CENSUS', 12.5, fcA.ink, 'middle', '700'),
            fA3Txt(280, 44, 'Z = 79, A = 197', 11.5, fcA.mid),
            fA3Box(24, 56, 160, 56, fcA.white, fcA.tealInk),
            fA3Txt(104, 78, 'protons', 11.5, fcA.tealInk, 'middle', '700'),
            fA3Txt(104, 100, 'Z = 79', 12, fcA.ink),
            fA3Box(200, 56, 160, 56, fcA.panel, fcA.amber),
            fA3Txt(280, 78, 'neutrons', 11.5, fcA.amber, 'middle', '700'),
            fA3Txt(280, 100, 'A − Z = 118', 12, fcA.ink),
            fA3Box(376, 56, 160, 56, fcA.white, fcA.tealInk),
            fA3Txt(456, 78, 'electrons', 11.5, fcA.tealInk, 'middle', '700'),
            fA3Txt(456, 100, '79 (neutral atom)', 12, fcA.ink),
            fA3Txt(280, 140, '79 protons + 118 neutrons = 197 nucleons — the ledger closes', 12, fcA.ink),
            fA3Txt(280, 168, 'the nucleus carries essentially all the mass; the 79 electrons are featherweights', 10.5, fcA.mid),
          ]) }] },
      ] },
      { level: 'L3', questions: [
        { q: 'Use the pinned masses to compute the proton-to-electron mass ratio, and state what the result implies about where an atom’s mass lives.',
          solution: ['Split the task: the ratio is the proton’s mass divided by the electron’s mass.',
            'Take the pins: proton $1.6726 \\times 10^{-27}$ kg and electron $9.109 \\times 10^{-31}$ kg.',
            'Now divide the number parts: 1.6726 ÷ 9.109 ≈ 0.1836.',
            'So divide the powers of ten: $10^{-27} \\div 10^{-31} = 10^{4}$, giving $0.1836 \\times 10^{4} = 1836$.',
            'Check the implication: even gold’s 79 electrons contribute only $79 \\times 0.00055 \\approx 0.04$ u against the nucleons’ roughly 197 u — the electrons are rounding errors on the mass books.',
            'Hence the ratio is ≈ 1836, and nearly all of an atom’s mass is locked in its nucleus.'],
          answer: '≈ 1836; the nucleus carries essentially all the atom’s mass' },
        { q: 'Convert the electron’s mass into atomic mass units and explain why the atomic mass tables of the mole ledger can quietly ignore it. (Pins: $9.109 \\times 10^{-31}$ kg; $1\\ \\text{u} = 1.6605 \\times 10^{-27}$ kg.)',
          solution: ['Split the bridge: a mass in kilograms converts to u by dividing by the kilograms-per-u pin.',
            'Take the pins: electron mass $9.109 \\times 10^{-31}$ kg and $1.6605 \\times 10^{-27}$ kg per u.',
            'Now divide: $\\frac{9.109 \\times 10^{-31}}{1.6605 \\times 10^{-27}} = 0.5486 \\times 10^{-4}$.',
            'So the electron’s mass is about $0.00055$ u — five ten-thousandths of a unified mass unit.',
            'Check the meaning: even hydrogen’s single electron adds 0.00055 u to a ledger whose proton contributes a full unit — thousands of times smaller — so quoting element masses without electron decimals loses nothing the tables can see.',
            'Hence $m_e \\approx 0.00055$ u, negligible on the atomic mass tables of chapter 2.'],
          answer: '≈ 0.00055 u — why mass tables fold electrons into the nuclear figure' },
      ] },
      { level: 'L5', questions: [
        { q: 'Carry the radius pins into a volume verdict: with atomic radius about $10^{-10}$ m and nuclear radius about $10^{-15}$ m, find the radius ratio and the volume ratio, and state honestly what fraction of the atom the nucleus fills.',
          solution: ['Split the two ladders: radius divides linearly, and volume follows by cubing the ratio.',
            'Take the radius ratio: $10^{-10} \\div 10^{-15} = 10^{5}$ — the atom is one hundred thousand times wider than its nucleus.',
            'Now cube it: $(10^{5})^{3} = 10^{15}$.',
            'So the nucleus fills 1 part in $10^{15}$ of the atom’s volume.',
            'Check by scaling: a nucleus grown to marble size — radius 1 cm — sits in an atom of radius $1\\ \\text{cm} \\times 10^{5} = 1$ km; the same pinned ratio, moved to a hand-held scale.',
            'Hence radius ratio $10^{5}$, volume ratio $10^{15}$: the atom is almost entirely empty space, with a dense nucleus at its heart.'],
          answer: 'radius ratio $10^{5}$; volume ratio $10^{15}$ — the nucleus fills about 1 part in $10^{15}$',
          figures: [{ caption: 'The radius-to-volume ladder: the radius ratio of $10^{5}$ cubes into a volume ratio of $10^{15}$ — the nucleus as a dot in a kilometre-wide sphere of emptiness.', svg: fchem3ASvg(620, 240, 'Volume ladder: atom circle of radius ten to the minus ten metres with an oversized nucleus dot, boxes computing the radius ratio ten to the fifth and volume ratio ten to the fifteenth', [
            fA3Txt(310, 24, 'FROM RADIUS RATIO TO VOLUME VERDICT', 12.5, fcA.ink, 'middle', '700'),
            fA3Circle(150, 112, 72, fcA.faint, fcA.tealInk, 2),
            fA3Circle(150, 112, 4, fcA.red),
            fA3Line(150, 112, 200, 163, fcA.tealInk, 1.5, '4 3'),
            fA3Txt(216, 176, 'r = 10^-10 m', 11, fcA.ink, 'start'),
            fA3Line(154, 116, 190, 96, fcA.red, 1.5, '3 2'),
            fA3Txt(194, 92, 'nucleus: 10^-15 m', 10.5, fcA.red, 'start'),
            fA3Arrow(226, 112, 334, 112, fcA.mid, 2),
            fA3Box(340, 56, 260, 48, fcA.white, fcA.tealInk),
            fA3Txt(470, 74, 'radius ratio: 10^-10 ÷ 10^-15', 11, fcA.ink),
            fA3Txt(470, 94, '= 10^5 — atom 100,000× wider', 11, fcA.tealInk, 'middle', '700'),
            fA3Box(340, 118, 260, 48, fcA.panel, fcA.amber),
            fA3Txt(470, 136, 'volume ratio: (10^5)^3', 11, fcA.ink),
            fA3Txt(470, 156, '= 10^15', 12, fcA.amber, 'middle', '700'),
            fA3Box(340, 180, 260, 48, fcA.faint, fcA.tealInk),
            fA3Txt(470, 198, 'verdict: the nucleus fills', 11, fcA.ink),
            fA3Txt(470, 218, '1 part in 10^15 of the volume', 11, fcA.tealInk, 'middle', '700'),
            fA3Txt(150, 204, 'the atom: radius 10^-10 m', 11, fcA.ink),
            fA3Txt(150, 222, 'the nucleus dot is far oversized', 10.5, fcA.red),
          ]) }] },
        { q: 'A Millikan-type measurement pins the electron’s charge at $1.6022 \\times 10^{-19}$ C, and Thomson’s balance pins e/m at $1.758820 \\times 10^{11}$ C/kg. Compute the electron’s mass in kg and in u, then state how many electrons would balance one proton on a mass balance.',
          solution: ['Split the three asks: a mass in kg, the same mass in u, and the balance count against a proton.',
            'Take the kg mass first: mass = charge ÷ (e/m), so $1.6022 \\times 10^{-19} \\div 1.758820 \\times 10^{11} = 9.109 \\times 10^{-31}$ kg.',
            'Now the u mass: divide by $1.6605 \\times 10^{-27}$ kg/u to get about $0.00055$ u.',
            'So the balance count: the proton’s mass is $1.6726 \\times 10^{-27}$ kg, and $1.6726 \\times 10^{-27} \\div 9.109 \\times 10^{-31} = 1836$ to the figures the pins carry.',
            'Check each piece against the pins: $9.109 \\times 10^{-31}$ kg, $0.00055$ u and the ratio 1836 are exactly the pinned values — the chain closes on itself.',
            'Hence $9.109 \\times 10^{-31}$ kg, about $0.00055$ u, and 1836 electrons to balance one proton.'],
          answer: '$9.109 \\times 10^{-31}$ kg; ≈ 0.00055 u; 1836 electrons balance one proton' },
      ] },
    ] },
  ],
}

export const lessonFchem302: Lesson = {
  id: 'fchem-bohr-spectrum',
  number: '3.2',
  title: 'Bohr and the Spectrum',
  concepts: ['Light as quanta', 'The hydrogen emission spectrum', 'The Rydberg formula', "Bohr's postulates", 'Energy levels and radii', 'Ionization energy of hydrogen'],
  objectives: [
    "Read a line spectrum as the element's signature: name the four visible Balmer lines of hydrogen at their pinned wavelengths and describe the discharge-tube bench that draws them",
    'Run the Rydberg formula and the Bohr energy arithmetic at school depth — the Hα check to 656.5 nm (vacuum) against the observed 656.3 nm, and the ladder to −13.6, −3.4, −1.511 and −0.85 eV',
    "State Bohr's three postulates and explain why quantised orbits rescue the collapsing Rutherford atom",
    'Use the hc shortcut $E(\\text{eV}) = 1240/\\lambda(\\text{nm})$ to turn photon energies into wavelengths and climb the ladder to the 13.6 eV ionization energy of hydrogen',
  ],
  sources: ['ncert-class11-chem-u2', 'openstax-chem2e-ch6'],
  prerequisites: ['fchem-model-ladder'],
  blocks: [
    { kind: 'heading', text: 'The Atom That Was Dying in Plain Sight' },
    { kind: 'para', text: 'The model ladder of the previous lesson ended on a dangerously attractive rung. Rutherford had fired particles at gold foil and learned that the atom is mostly empty space with all its positive charge and nearly all its mass packed into a tiny central nucleus, around which the light, negative electrons circle like planets around a sun. The picture feels clean, mechanical, complete — and for a few glorious years it seemed the atom had finally been caught. A nucleus here, an electron there, the electrostatic pull between them playing the role gravity plays in the solar system. What more could a chemist want? The trouble, which nobody at first wanted to say out loud, is that classical electrodynamics has a verdict on orbiting charges, and the verdict is fatal.' },
    { kind: 'para', text: 'Maxwell\u2019s theory of electromagnetism says, without mercy, that an accelerating electric charge must radiate energy as electromagnetic waves. An electron circling a nucleus is perpetually accelerating — circular motion means the direction of velocity changes every instant, which is acceleration even at constant speed. So the orbiting electron of the Rutherford atom must be pouring out radiation continuously, losing energy all the while. An orbit that loses energy shrinks, and a shrinking orbit makes the electron accelerate harder and radiate faster, so the spiral tightens without limit. Classical mechanics plus classical electromagnetism, taken honestly, predict that every electron in the universe should spiral into its nucleus in a blink, radiating across a smooth continuum of frequencies as it goes.' },
    { kind: 'para', text: 'Sit with how wrong that is, because the wrongness is the whole engine of this lesson. If electrons really spiralled, matter could not exist even for the length of this sentence — the atoms of your chair would be collapsing as you read. And the light emitted by a gas would be a soft smear of every possible frequency as electrons slid down continuous ramps, not the sharp, colourful fingerprints that laboratory spectroscopes had already been photographing for decades. The observation and the theory were not merely disagreeing; they were disagreeing about whether the world itself could hold together. Any rescue therefore had to be radical. Tinkering with the size of the orbit would not do. The rule of what orbits are allowed had to change, and the change had to be a hard, quantised wall: some orbits exist, the rest simply do not.' },
    { kind: 'callout', tone: 'insight', title: 'Why one small atom gets a whole lesson', text: 'Hydrogen is the simplest atom in existence — one proton, one electron, nothing else to complicate the bookkeeping. That simplicity makes it the one atom whose spectrum can be cracked open with school arithmetic, and history obliged: the pattern in its lines, once found, forced physics to accept quantised energy. Every idea in modern atomic structure — levels, jumps, photons — was paid for first with hydrogen data. Master this one atom and the whole ladder of later models makes sense.' },
    { kind: 'para', text: 'The route through this lesson follows the logic of the rescue itself. First we settle what light is made of — packets, not syrup — because the rescue will be paid for in light. Second we look hard at the hydrogen spectrum, the four visible lines that any discharge tube will print for us. Third we meet the Rydberg formula, the arithmetic that predicts those wavelengths with unsettling accuracy. Fourth we hear Bohr\u2019s three postulates, the大胆 assumptions — no; the plain English is: the bold assumptions — that turn the pattern into a mechanism. Then we run the level arithmetic, the ladder of energies, radii and speeds, and finally we watch the whole apparatus explain every line of the spectrum at once. Keep the dying atom in mind throughout: every calculation ahead is a rescue operation.' },

    { kind: 'heading', text: 'Light Comes in Coins: E = hν' },
    { kind: 'para', text: 'The rescue begins with light itself, because it is light that carries the news out of the atom. At the close of the nineteenth century the classical picture treated light as a smooth continuous wave, energy sloshing evenly along its length. The study of hot glowing bodies wrecked that picture: the spectrum they emit simply refused to follow the classical prediction, blazing at high frequencies far less than theory allowed. The repair, forced by matching the data line by line, was to say that the glowing matter does not shed energy smoothly at all. It sheds energy in packets — quanta — and the energy of each packet is proportional to the frequency of the light: $E = h\\nu$. Here $\\nu$ is the frequency, and $h$ is Planck\u2019s constant, the fixed conversion factor between the two. Higher frequency means richer packets; colour, in this new language, is a statement about how much energy one coin carries.' },
    { kind: 'para', text: 'Einstein pushed the idea one step further and gave the packets a name and a job: light itself travels as quanta — photons — each carrying energy $E = h\\nu$ whole and indivisible. An atom cannot emit half a photon any more than a shop can sell half a coin. This is the currency in which the whole chapter now trades, so learn the two denominations it comes in. Frequency $\\nu$ and wavelength $\\lambda$ are chained together by the speed of light, $c = \\nu\\lambda$, so the same packet energy can be read off either dial: short wavelength means high frequency means rich packets. The energy a photon carries and the colour it shows are one and the same fact, written twice.' },
    { kind: 'formula', name: 'Photon energy', latex: 'E = h\\nu = \\frac{hc}{\\lambda}', note: 'the quantum of light: the product $hc$ is fixed, so energy trades inversely against wavelength' },
    { kind: 'formula', name: 'The hc shortcut', latex: 'E(\\text{eV}) = \\frac{1240}{\\lambda(\\text{nm})}', note: 'the chapter\u2019s pocket knife — the same knife in the other hand reads $\\lambda(\\mu\\text{m}) = 1.240/E(\\text{eV})$; divide either way to flip energy into wavelength or back' },
    { kind: 'para', text: 'The shortcut deserves a moment of respect, because the rest of the chapter uses it on nearly every page. It says: if you know a photon\u2019s energy in electron-volts, divide 1240 by it and the answer is the wavelength in nanometres, ready to compare against any spectral line. Run it once to see how well behaved it is. The deep ultraviolet photon of Lyman-α carries $10.2\\ \\text{eV}$ of energy, and $1240/10.2 = 121.6\\ \\text{nm}$ — comfortably below the visible window, exactly where the ultraviolet lines of hydrogen live. The Hβ photon carries $2.55\\ \\text{eV}$, and $1240/2.55 = 486\\ \\text{nm}$, right in the middle of the visible band. One division, every time, from energy to colour or the reverse.' },
    { kind: 'example', title: 'The pocket knife, used twice', steps: [
      'Take the photon energy in eV: the Lyman-α photon carries $10.2\\ \\text{eV}$.',
      'Apply the knife: $\\lambda = 1240/10.2 = 121.6\\ \\text{nm}$ — well below the visible window, so the line is ultraviolet.',
      'Judge the register: $121.6\\ \\text{nm}$ light is invisible to the eye; the spectroscope, not the retina, is the witness.',
      'Repeat for Hβ: $2.55\\ \\text{eV}$ gives $1240/2.55 = 486\\ \\text{nm}$, square in the visible band.',
    ], answer: '10.2 eV → 121.6 nm (ultraviolet); 2.55 eV → 486 nm (visible)' },
    { kind: 'callout', tone: 'warn', title: 'The knife only speaks eV and nm as a pair', text: 'The shortcut $E = 1240/\\lambda$ carries its units baked in: energy in electron-volts, wavelength in nanometres. Feed it joules or metres and the answer comes out wrong by enormous factors. The other hand of the knife, $\\lambda(\\mu\\text{m}) = 1.240/E(\\text{eV})$, speaks micrometres — a perfectly honest register, but a different one. Before every division, say out loud which register you are in, and carry the unit through the line of working. Most lost marks on photon questions are unit slips, not physics slips.' },
    { kind: 'para', text: 'Why make such a fuss over a division? Because the pocket knife is the bridge between the two halves of the story. The atom, we shall soon learn, stores its electron on rungs of an energy ladder measured in electron-volts; the spectroscope, meanwhile, reports wavelengths in nanometres. Every argument in this lesson passes through that bridge in one direction or the other: a jump of a certain energy becomes a line of a certain colour, and a line of a certain colour betrays a jump of a certain energy. Hold the knife firmly and the atom and the spectrum will talk to each other in front of you.' },

    { kind: 'heading', text: 'The Hydrogen Fingerprint' },
    { kind: 'para', text: 'The bench that produces the evidence is a beautiful piece of classroom theatre. Seal some hydrogen gas at low pressure inside a glass tube fitted with electrodes, connect the electrodes to a high voltage, and the gas begins to glow with a pale pinkish light as the voltage tears electrons off some molecules and then lets them fall back. Nothing about the glow itself is remarkable — a lamp is a lamp. The magic happens when you slide that glow in front of a spectroscope, an instrument whose prism or grating spreads light out by wavelength the way a fan spreads a hand of cards. Every glowing object in the kitchen spreads into a smooth, unbroken band of colour. The hydrogen tube does not.' },
    { kind: 'para', text: 'Spread the hydrogen glow and you get darkness with four bright, razor-thin lines in it: no rainbow at all, just four discrete stripes of light at four exact wavelengths. The longest, reddest and brightest sits at $656.3\\ \\text{nm}$; then a cyan-green line at $486.1\\ \\text{nm}$; then a blue-violet stripe at $434.0\\ \\text{nm}$; and finally a violet line at $410.2\\ \\text{nm}$, hugging the edge of the visible window. These four carry names — Hα, Hβ, Hγ and Hδ — and together they form the visible face of what is called the Balmer series. The prism image below shows what a continuous source does under the same treatment, and the contrast with the tube\u2019s four hard stripes is the single most important visual fact of this chapter.' },
    { kind: 'image', src: '/figures/foundation-chemistry/fchem-3-2-prism.webp', alt: 'A glass prism splitting one narrow white beam into a fan of rainbow colour bands spreading across a dark background', caption: 'One beam in, a full fan of colour out — this is what a continuous source looks like through a prism. A hydrogen discharge tube refuses to paint the fan: it draws four sharp lines instead, and those four lines are the evidence this lesson must explain.' },
    { kind: 'para', text: 'Why lines and not rainbows? A line means that the glowing gas is emitting light at one exact wavelength — one exact photon energy — and emitting it in enormous quantity, while staying silent at every wavelength in between. A rainbow would mean the gas can shed any amount of energy smoothly; the lines say it cannot. Whatever is happening inside hydrogen, it happens in fixed portions: the atom hands out photons of specific energies only, like a vending machine that dispenses exact change or nothing. Classical physics, in which energy is a continuous dial, has no vocabulary for a vending machine. The lines are the clue that the dial inside the atom has notches.' },
    { kind: 'para', text: 'The four lines are also, and this is the practical point, a fingerprint. No other element paints this exact set of stripes at these exact positions; sodium paints its own pair, helium its own crowd, neon its own lavish array. Astronomers read the composition of stars millions of light-years away by exactly this trick — spread the starlight, match the lines, name the elements. Chemists confirm what a sample is, and whether it is pure, by the same method on a benchtop. A spectrum is a signature written in light, and hydrogen\u2019s signature is the four-line pattern you can now recite: 656.3, 486.1, 434.0 and 410.2 nanometres. The figure below lays the four out on a single wavelength axis so you can see their spacing at a glance — the lines crowd closer and closer toward the violet end, a hint, as we shall see, of a ladder whose rungs bunch up at the top.' },
    { kind: 'figure', caption: 'The four visible Balmer lines of hydrogen on a wavelength axis: Hα at 656.3 nm, Hβ at 486.1 nm, Hγ at 434.0 nm and Hδ at 410.2 nm. The line widths hint at relative brightness in a real discharge tube; the crowding toward the violet end is the ladder bunching up.', svg: fchem3BSvg(760, 250, 'The four visible Balmer lines of hydrogen placed on a wavelength axis between 400 and 680 nanometres', [
      fB3Txt(380, 26, 'THE FOUR BALMER LINES OF HYDROGEN (VISIBLE)', 13, fcB.ink, 'middle', '700'),
      fB3Box(50, 60, 660, 110, fcB.white, fcB.sep, 6),
      fB3Txt(104, 82, 'Hδ 410.2 nm', 11, fcB.mid, 'end', '700'),
      fB3Txt(112, 82, 'Hγ 434.0 nm', 11, fcB.amber, 'start', '700'),
      fB3Txt(261, 82, 'Hβ 486.1 nm', 11, fcB.tealInk, 'middle', '700'),
      fB3Txt(636, 82, 'Hα 656.3 nm', 11, fcB.red, 'middle', '700'),
      fB3Line(94, 92, 94, 165, fcB.mid, 1.8),
      fB3Line(147, 92, 147, 165, fcB.amber, 1.8),
      fB3Line(261, 92, 261, 165, fcB.tealInk, 1.8),
      fB3Line(636, 92, 636, 165, fcB.red, 8),
      fB3Line(94, 165, 94, 186, fcB.sep, 1.5, '3 3'),
      fB3Line(147, 165, 147, 186, fcB.sep, 1.5, '3 3'),
      fB3Line(261, 165, 261, 186, fcB.sep, 1.5, '3 3'),
      fB3Line(636, 165, 636, 186, fcB.sep, 1.5, '3 3'),
      fB3Line(50, 190, 710, 190, fcB.ink, 2),
      fB3Line(72, 186, 72, 194, fcB.ink, 2),
      fB3Line(182, 186, 182, 194, fcB.ink, 2),
      fB3Line(292, 186, 292, 194, fcB.ink, 2),
      fB3Line(402, 186, 402, 194, fcB.ink, 2),
      fB3Line(512, 186, 512, 194, fcB.ink, 2),
      fB3Line(622, 186, 622, 194, fcB.ink, 2),
      fB3Txt(72, 208, '400', 10.5, fcB.ink),
      fB3Txt(182, 208, '450', 10.5, fcB.ink),
      fB3Txt(292, 208, '500', 10.5, fcB.ink),
      fB3Txt(402, 208, '550', 10.5, fcB.ink),
      fB3Txt(512, 208, '600', 10.5, fcB.ink),
      fB3Txt(622, 208, '650', 10.5, fcB.ink),
      fB3Txt(380, 232, 'wavelength (nm) — the visible window', 11.5, fcB.ink),
    ]) },
    { kind: 'callout', tone: 'historical', title: 'A schoolteacher finds the pattern', text: 'Before anyone knew why the lines sat where they sit, Johann Balmer — a Swiss schoolteacher whose day job was arithmetic — noticed that the four visible wavelengths fit a simple numerical pattern, and published the fit without claiming to understand it. His pattern worked so well that it survived the arrival of the explanation that eventually swallowed it. It is a standing reminder that a good tabulated pattern is real physics, even before the mechanism behind it is named.' },
    { kind: 'terms', items: [
      { term: 'quantum (plural quanta)', def: 'A fixed, indivisible packet of energy. Light delivers and atoms exchange energy only in whole quanta, never in smooth fractions — the single assumption from which this whole chapter grows.' },
      { term: 'photon', def: 'One quantum of light itself: a travelling packet carrying energy $E = h\\nu$, whole and undivided, from the emitter to the absorber.' },
      { term: 'emission spectrum', def: 'The set of wavelengths a glowing gas emits, seen through a spectroscope as bright lines on darkness. Each element\u2019s set is unique — a signature written in light.' },
      { term: 'discharge tube', def: 'A sealed glass tube of gas at low pressure across which a high voltage is applied; the gas glows, and the glow spread by a spectroscope displays the gas\u2019s emission spectrum.' },
      { term: 'spectroscope', def: 'The instrument with a prism or grating that spreads light out by wavelength, turning a glow into a map of lines that can be measured.' },
      { term: 'Balmer series', def: 'The set of hydrogen lines that land the electron on level n = 2 — the only hydrogen series visible to the eye, opening with Hα at 656.3 nm, Hβ at 486.1 nm, Hγ at 434.0 nm and Hδ at 410.2 nm.' },
      { term: 'stationary state', def: 'One of Bohr\u2019s allowed orbits, in which the electron is permitted to sit without radiating — the word stationary is the promise that classical spiralling is outlawed inside the atom.' },
      { term: 'ionization energy', def: 'The energy needed to lift an electron from its level all the way out to freedom at zero energy; for hydrogen from the ground state it is 13.6 eV, or $2.18 \\times 10^{-18}\\ \\text{J}$.' },
    ] },

    { kind: 'heading', text: 'Rydberg: the Ladder-Difference Machine' },
    { kind: 'para', text: 'Balmer\u2019s schoolteacher pattern was soon rewritten in a form that reached far beyond the four visible lines. Rydberg recast it so that every line of hydrogen — visible, ultraviolet or infrared — is predicted by one compact machine: the reciprocal of the wavelength is a constant times the difference of two terms, each term being $1/n^{2}$ for a whole number $n$. For hydrogen the constant, called the Rydberg constant, is pinned at $R = 1.09677 \\times 10^{7}\\ \\text{m}^{-1}$. The two whole numbers $n_1$ and $n_2$ are the rungs between which the electron moves: the landing rung $n_1$ and the take-off rung $n_2$, with $n_2$ always the larger. Read the formula this way and it stops being algebra and starts being a story about levels.' },
    { kind: 'equation', latex: '\\frac{1}{\\lambda} = R\\left(\\frac{1}{n_1^{2}} - \\frac{1}{n_2^{2}}\\right), \\qquad R = 1.09677 \\times 10^{7}\\ \\text{m}^{-1}', note: 'the Rydberg machine: every hydrogen line is the difference of two $1/n^{2}$ rungs multiplied by R' },
    { kind: 'para', text: 'The reading matters more than the symbols. Each term $1/n^{2}$ behaves like a rung of a hidden ladder — big for small $n$, small for large $n$, the rungs crowding together as $n$ grows. A spectral line is the difference between two rungs, converted into a wavelength: a small difference between high rungs gives a small $1/\\lambda$, hence a long wavelength and a red line; a big difference down near the bottom of the ladder gives a short, ultraviolet wavelength. The observed bunching of the Balmer lines toward the violet is, in this language, simply the bunching of the rungs — the machine was whispering the existence of a ladder decades before anyone built it.' },
    { kind: 'derivation', title: 'The Hα check, run honestly', statement: 'Feed the red Balmer line through the Rydberg machine and watch how closely the school arithmetic lands on the observed wavelength.', steps: [
      { label: 'Split', explanation: 'Hα is a Balmer line, so the landing rung is $n_1 = 2$ and the take-off rung is $n_2 = 3$; the constant is $R = 1.09677 \\times 10^{7}\\ \\text{m}^{-1}$.' },
      { label: 'Take', formula: '\\frac{1}{2^{2}} - \\frac{1}{3^{2}} = \\frac{1}{4} - \\frac{1}{9} = \\frac{5}{36}', explanation: 'the bracket is a difference of two rungs, and it collapses to the clean fraction $5/36$.' },
      { label: 'Now,', formula: '\\frac{1}{\\lambda} = 1.09677 \\times 10^{7} \\times \\frac{5}{36} = 1.523 \\times 10^{6}\\ \\text{m}^{-1}', explanation: 'multiplying the bracket by R turns the rung difference into a reciprocal wavelength.' },
      { label: 'So,', formula: '\\lambda = \\frac{1}{1.523 \\times 10^{6}\\ \\text{m}^{-1}} = 6.5647 \\times 10^{-7}\\ \\text{m} = 656.5\\ \\text{nm}', explanation: 'inverting delivers the wavelength the machine predicts — 656.5 nm, in the vacuum register.' },
      { label: 'Check', explanation: 'the observed line sits at 656.3 nm, measured in air. The check lands on 656.5 nm (vacuum) against the observed 656.3 nm (air): the air-versus-vacuum subtlety sits beyond school depth, and both numbers are honest in their registers.' },
    ], result: 'The Rydberg machine reproduces Hα: 656.5 nm computed in vacuum against 656.3 nm observed in air — a fraction-of-a-nanometre hit.' },
    { kind: 'para', text: 'That half-nanometre gap deserves its own paragraph, because examiners and careful students both trip on it. Light of wavelength 656.5 nm in vacuum slows down when it enters air, and its wavelength in air shrinks slightly — to 656.3 nm — while its frequency and photon energy stay exactly the same. Spectroscopic catalogues traditionally list air wavelengths, while the school formula computes vacuum ones; the two registers differ by a whisker, and neither number is wrong. When you run a Rydberg check in an exam, state the register you are in. Saying \u201cthe formula gives 656.5 nm in vacuum against the observed 656.3 nm in air\u201d is not an excuse — it is the mark of a student who knows the experiment as well as the arithmetic.' },
    { kind: 'para', text: 'Run the machine once more on the next line up to convince yourself it was no fluke. Hβ is the jump landing on the same rung $n_1 = 2$ but taking off from $n_2 = 4$, so the bracket reads $1/4 - 1/16 = 3/16$. Multiply by R and invert: the machine delivers 486.3 nm, and the observed line sits at 486.1 nm — the same honest whisker, the same two registers. Two lines predicted, two lines found, each within a hair. When a formula does this twice without breaking a sweat, the rational move is to ask what machinery inside the atom it is secretly describing. Differences of $1/n^{2}$ terms — differences of what, physically? The answer needs Bohr.' },

    { kind: 'heading', text: "Bohr's Three Postulates" },
    { kind: 'para', text: 'Niels Bohr looked at the dying atom and at the bunched ladder hiding inside the Rydberg formula, and made the boldest move of early quantum physics: instead of arguing with Maxwell\u2019s radiation law inside the atom, he simply legislated it out of existence there — and paid for the audacity with a structure that matched the hydrogen lines exactly. His model rests on three postulates, and the way to learn them is not to memorise sentences but to watch each one do a specific, visible job. Each postulate was chosen to repair a specific crack: the spiral, the shape of the ladder, and the discreteness of the lines. We state all three, then audit their work one at a time.' },
    { kind: 'para', text: 'Postulate one declares the stationary states. Of all the orbits classical physics would permit around the nucleus, only a special set exists, and in those orbits the electron, contrary to every classical expectation, does not radiate at all. The spiral — the continuous energy loss that killed the Rutherford atom — is simply outlawed while the electron sits on one of these allowed rungs. This is the postulate that rescues matter\u2019s existence: an electron on its lowest allowed orbit has nowhere further down to go and no license to radiate its way there. The word stationary is doing exactly what it says; the atom is stable because the ramp the spiral needed has been replaced by a staircase with landings.' },
    { kind: 'para', text: 'Postulate two says which orbits make the special set, and it answers with a quantisation condition on angular momentum: only orbits are allowed for which the electron\u2019s angular momentum $mvr$ equals a whole-number multiple of $h/2\\pi$ — $mvr = nh/2\\pi$, with $n = 1, 2, 3, \\ldots$. The constant $h$, the same one that prices photons, here selects the orbits: a whole-number filter that admits some orbit sizes and bans all others. This postulate builds the ladder\u2019s geometry — it fixes how far each allowed orbit sits from the nucleus and, as we shall compute, how fast the electron must run on each rung. It is the postulate that turns \u201csome orbits exist\u201d into a precise, computable list.' },
    { kind: 'para', text: 'Postulate three connects the ladder to light, and it is the one the spectroscope has been waiting for. An atom radiates only when its electron jumps from one stationary state to a lower one, and the emitted photon carries exactly the energy difference between the two rungs: $\\Delta E = h\\nu$. Nothing radiates during the sitting; everything happens at the jump. The reverse trade is equally legal — an electron sitting low can absorb a photon of exactly the right energy and climb up — which is why the dark absorption lines of cool hydrogen sit precisely where the bright emission lines of glowing hydrogen do. One equation, $\\Delta E = h\\nu$, and the vending machine of the last section has a mechanism.' },
    { kind: 'callout', tone: 'theorem', title: "Bohr's three postulates, compact", text: '1. Stationary states: only certain orbits exist, and the electron in them does not radiate. 2. Quantised angular momentum: the allowed orbits satisfy $mvr = nh/2\\pi$ for $n = 1, 2, 3, \\ldots$ 3. Radiative jumps: light is emitted or absorbed only in a jump between stationary states, with $\\Delta E = h\\nu$ exactly. Together: quantised rungs, no spiralling, and every line a jump.' },
    { kind: 'para', text: 'Now audit the rescue, postulate by postulate, against the death sentence of the opening section. The spiral died because spiralling needs a continuum of shrinking orbits to slide down, and postulates one and two leave only discrete islands — between adjacent allowed orbits there is no anywhere for the electron to be. The smooth smear of radiation died because postulate three permits photons only at jump energies, so the emitted light comes in discrete colours — the lines. And the collapse of matter itself died because the ladder has a floor: the $n = 1$ orbit is the deepest rung, there is no rung beneath it, and an electron resting there has no lower state to jump to. The atom is stable not because classical forces relented but because the staircase simply ends.' },
    { kind: 'para', text: 'Notice, too, that each postulate earns its keep against a different observation, which is the mark of a good theory. Postulate one explains why atoms are stable at all — the floor. Postulate two explains why the ladder has the exact shape it has — its spacing will emerge from the arithmetic as the $1/n^{2}$ pattern the Rydberg machine kept whispering about. Postulate three explains why the spectrum is lines and not rainbows — every line is one jump, priced exactly. Three assumptions, three independent explanations, one atom. That is the shape of a theory that deserves to replace the model it corrects, and the next section runs its numbers in full.' },

    { kind: 'heading', text: 'The Level Arithmetic: Ladder, Radii, Speeds' },
    { kind: 'para', text: 'Working the two postulates through for hydrogen, Bohr arrived at one compact law for the energy of each allowed level, and it is the single most quoted equation in atomic structure: $E_n = -\\frac{13.6}{n^{2}}\\ \\text{eV}$. In joules the same law reads $E_n = -\\frac{2.18 \\times 10^{-18}}{n^{2}}\\ \\text{J}$. Every number the spectrum needs now falls out of this one line by division. The ground state, $n = 1$, sits at $-13.6\\ \\text{eV}$; the first excited level, $n = 2$, at $-3.4\\ \\text{eV}$; then $-1.511\\ \\text{eV}$ for $n = 3$ and $-0.85\\ \\text{eV}$ for $n = 4$. The rungs crowd toward zero as $n$ grows, exactly the bunching the Balmer lines advertised.' },
    { kind: 'para', text: 'The minus sign deserves a careful word, because it is the part students most often wave away. The zero of this energy scale is chosen at infinity: a free electron that has escaped the proton entirely, sitting at rest infinitely far away, has zero energy. Bound states must therefore live below zero — negative — because a bound electron would need energy supplied to reach the freedom line. The more negative the number, the deeper the rung, the tighter the binding. So $-13.6\\ \\text{eV}$ does not mean the electron possesses negative energy in some gloomy sense; it means 13.6 eV of supplied energy would be needed to drag it up to zero and set it free. Negative here is a depth, not a debt.' },
    { kind: 'table', caption: 'The Bohr ladder for hydrogen, computed by division from the pinned laws $E_n = -13.6/n^{2}$ eV, $r_n = 52.9\\,n^{2}$ pm and $v_n = 2.18 \\times 10^{6}/n$ m/s.', head: ['Level n', 'Energy En (eV)', 'Radius rn (pm)', 'Speed vn (m/s)'], rows: [
      ['1', '−13.6', '52.9', '2.18 × 10⁶'],
      ['2', '−3.4', '211.6', '1.09 × 10⁶'],
      ['3', '−1.511', '476.1', '7.27 × 10⁵'],
      ['4', '−0.85', '846.4', '5.45 × 10⁵'],
    ] },
    { kind: 'para', text: 'Draw the four pinned energies as horizontal rungs — zero up top for the free electron, the ground state far below — and the atom becomes a picture you can hold in one glance. The figure below is that picture. Notice three things in it. The rungs are not evenly spaced: the gap from $n = 2$ down to $n = 1$ is vast, while the gaps higher up shrink to slivers. The Hα jump, from $n = 3$ down to $n = 2$, is marked with its pinned energy $1.889\\ \\text{eV}$ — small compared with the bottom gap, which is why Hα glows red rather than ultraviolet. And the long arrow on the left, climbing from the ground rung all the way to the zero line, is the full ionization climb: 13.6 eV from bottom to freedom.' },
    { kind: 'figure', caption: 'The Bohr energy ladder for hydrogen: four pinned rungs at −13.6, −3.4, −1.511 and −0.85 eV beneath the free-electron line at zero, with the Hα jump (n = 3 → 2, ΔE = 1.889 eV) marked and the 13.6 eV ionization climb drawn up the left side.', svg: fchem3BSvg(700, 430, 'Energy level ladder for hydrogen with rungs at negative 13.6, negative 3.4, negative 1.511 and negative 0.85 electron volts, the H alpha jump arrow and the ionization climb', [
      fB3Txt(350, 24, 'THE BOHR ENERGY LADDER FOR HYDROGEN', 13, fcB.ink, 'middle', '700'),
      fB3Txt(695, 32, 'E = 0: free electron', 10.5, fcB.mid, 'end'),
      fB3Line(130, 40, 560, 40, fcB.mid, 1.5, '6 4'),
      fB3Line(130, 380, 430, 380, fcB.red, 2),
      fB3Line(130, 125, 430, 125, fcB.amber, 2),
      fB3Line(130, 78, 430, 78, fcB.tealInk, 2),
      fB3Line(130, 61, 430, 61, fcB.mid, 2),
      fB3Txt(440, 65, 'n = 4    E4 = −0.85 eV', 12, fcB.ink, 'start'),
      fB3Txt(440, 82, 'n = 3    E3 = −1.511 eV', 12, fcB.ink, 'start'),
      fB3Txt(440, 129, 'n = 2    E2 = −3.4 eV', 12, fcB.ink, 'start'),
      fB3Txt(440, 384, 'n = 1    E1 = −13.6 eV', 12, fcB.ink, 'start'),
      fB3Arrow(100, 372, 100, 52, fcB.orange, 1.8),
      fB3Txt(14, 200, 'ionization', 10.5, fcB.orange, 'start'),
      fB3Txt(14, 215, '13.6 eV', 10.5, fcB.orange, 'start'),
      fB3Arrow(380, 82, 380, 121, fcB.red, 1.8),
      fB3Txt(370, 96, 'Hα: n = 3 → 2', 11.5, fcB.red, 'end'),
      fB3Txt(370, 112, 'ΔE = 1.889 eV', 11.5, fcB.red, 'end'),
      fB3Txt(350, 415, 'The gaps shrink as n grows — the 2 → 1 jump (10.2 eV) is the deepest cut.', 11, fcB.ink),
    ]) },
    { kind: 'para', text: 'The postulates also fix where each rung sits in space and how fast the electron runs on it, and both answers are again one-division laws. The radius of the $n$-th orbit is $r_n = 52.9\\,n^{2}\\ \\text{pm}$ for hydrogen: $52.9\\ \\text{pm}$ for the ground orbit, then $211.6\\ \\text{pm}$ and $476.1\\ \\text{pm}$ for $n = 2$ and $n = 3$ — the orbits swelling as the squares, in the rigid ratio $1 : 4 : 9$. The speed on the $n$-th orbit is $v_n = 2.18 \\times 10^{6}/n\\ \\text{m/s}$: fastest on the smallest orbit, thinning out as $1/n$ as the orbits widen. The inner world of the atom is a fast, tight, energetic place, and every step outward is a step toward calm.' },
    { kind: 'formula', name: 'Bohr radii (hydrogen)', latex: 'r_n = 52.9\\,n^{2}\\ \\text{pm}', note: 'the 1 : 4 : 9 swelling — 52.9, 211.6 and 476.1 pm for n = 1, 2, 3' },
    { kind: 'formula', name: 'Bohr speeds (hydrogen)', latex: 'v_n = \\frac{2.18 \\times 10^{6}}{n}\\ \\text{m/s}', note: 'the ground-state speed $2.18 \\times 10^{6}\\ \\text{m/s}$ runs at a $0.00727$ fraction of $c = 3 \\times 10^{8}\\ \\text{m/s}$ — about $1/137$' },
    { kind: 'para', text: 'The speed figure rewards a second look. On the ground orbit the electron moves at $2.18 \\times 10^{6}\\ \\text{m/s}$, and compared with the speed of light $c = 3 \\times 10^{8}\\ \\text{m/s}$ that ratio is $2.18 \\times 10^{6}/3 \\times 10^{8} = 0.00727$, which is one part in about 137. Fast — a large fraction of a percent of the fastest thing there is — yet slow enough that school mechanics is not outrageously violated, which is part of why the Bohr arithmetic can be done honestly at this depth. The figure below draws the three lowest orbits to their true relative scale so you can feel the $1 : 4 : 9$ geometry; the jump arrow shows the $n = 3 \\to 2$ fall that emits Hα, an electron physically moving inward between two circles whose radii the postulates fixed.' },
    { kind: 'figure', caption: 'The three lowest Bohr orbits drawn to scale: 52.9 pm, 211.6 pm and 476.1 pm for n = 1, 2, 3 — the 1 : 4 : 9 swelling — with the n = 3 → 2 jump arrow that emits the Hα photon.', svg: fchem3BSvg(700, 400, 'Three concentric Bohr orbits drawn in the ratio 1 to 4 to 9 with radii 52.9, 211.6 and 476.1 picometres and a jump arrow from orbit three to orbit two', [
      fB3Txt(350, 24, 'BOHR ORBITS TO SCALE — RADII GROW AS n2', 13, fcB.ink, 'middle', '700'),
      fB3Circle(350, 205, 152, 'none', fcB.mid, 2),
      fB3Circle(350, 205, 68, 'none', fcB.tealInk, 2),
      fB3Circle(350, 205, 17, 'none', fcB.amber, 2),
      fB3Circle(350, 205, 6, fcB.red),
      fB3Arrow(246, 101, 299, 154, fcB.red, 1.8),
      fB3Txt(150, 75, 'jump 3 → 2', 11, fcB.red, 'middle'),
      fB3Circle(510, 90, 4, fcB.mid),
      fB3Txt(522, 94, 'n = 3', 11.5, fcB.mid, 'start'),
      fB3Txt(522, 110, '476.1 pm', 11, fcB.ink, 'start'),
      fB3Circle(510, 180, 4, fcB.tealInk),
      fB3Txt(522, 184, 'n = 2', 11.5, fcB.tealInk, 'start'),
      fB3Txt(522, 200, '211.6 pm', 11, fcB.ink, 'start'),
      fB3Circle(510, 270, 4, fcB.amber),
      fB3Txt(522, 274, 'n = 1', 11.5, fcB.amber, 'start'),
      fB3Txt(522, 290, '52.9 pm', 11, fcB.ink, 'start'),
      fB3Txt(350, 385, 'The 1 : 4 : 9 ratio — each step out multiplies the radius by n2: 52.9 pm, 211.6 pm, 476.1 pm.', 11, fcB.ink),
    ]) },
    { kind: 'para', text: 'Now the pin that anchors everything: the ionization energy of hydrogen. To climb from the ground rung at $-13.6\\ \\text{eV}$ to the zero line at infinity costs exactly $13.6\\ \\text{eV}$ — that is the definition of the negative ladder\u2019s depth — and in SI units the same energy is $2.18 \\times 10^{-18}\\ \\text{J}$ per atom. This is the number a physics book quotes when it asks how hard the proton grips its electron, and it is the energy a photon must carry, whole, to free the ground-state electron in one shot. Notice the discipline the quantised vending machine enforces here: a photon of 13.5 eV does not almost ionize the atom — it is refused entirely, like a coin a fraction short of the price. The ladder does not make change.' },
    { kind: 'example', title: 'Climbing out of the atom', steps: [
      'Start from the ground rung: $E_1 = -13.6\\ \\text{eV}$ — the electron is bound to the proton by 13.6 eV of depth.',
      'Set the finish line: a free electron at infinity defines the zero of the scale, $E = 0$.',
      'So, the climb costs $\\Delta E = 0 - (-13.6) = 13.6\\ \\text{eV}$ of supplied energy, all in one photon.',
      'In SI clothes that is $2.18 \\times 10^{-18}\\ \\text{J}$ per atom — the pinned ionization energy of hydrogen.',
    ], answer: '13.6 eV, or 2.18 × 10⁻¹⁸ J, frees the ground-state electron' },
    { kind: 'callout', tone: 'exam', title: 'The two ionization numbers and when to use each', text: 'Examination questions quote the ionization energy of hydrogen as 13.6 eV when photon energies and level diagrams are in play, and as $2.18 \\times 10^{-18}\\ \\text{J}$ when the question is dressed in SI units or asks about work per atom. They are the same fact in two registers, and converting between them is fair arithmetic. What is never allowed is answering in the wrong register for the units the question printed — read the unit, then choose the pin.' },

    { kind: 'heading', text: 'Every Line Is a Jump' },
    { kind: 'para', text: 'With the ladder built, the spectrum finally makes sense end to end. A hydrogen line is emitted when an electron falls from some high rung $n_2$ onto a lower rung $n_1$, and the photon it releases carries exactly the difference of the two rungs — the pocket knife then converts that difference into a wavelength. Group the lines by their landing rung and the whole collection snaps into order: all jumps landing on $n = 1$ form the Lyman series and live in the ultraviolet; all jumps landing on $n = 2$ form the Balmer series and, uniquely, sprinkle into the visible window; all jumps landing on $n = 3$ form the Paschen series, whose photons are too poor to be seen and sit in the infrared. The landing rung names the series; the take-off rung picks out the individual line within it.' },
    { kind: 'figure', caption: 'The series map: every hydrogen line is a jump onto a fixed landing rung — n = 1 for Lyman (ultraviolet), n = 2 for Balmer (visible), n = 3 for Paschen (infrared).', svg: fchem3BSvg(760, 230, 'Series map with three boxes showing the Lyman series landing on n equals 1 in the ultraviolet, Balmer landing on n equals 2 in the visible, and Paschen landing on n equals 3 in the infrared', [
      fB3Txt(380, 24, 'THREE SERIES, THREE HOME FLOORS', 13, fcB.ink, 'middle', '700'),
      fB3Box(200, 40, 360, 34, fcB.panel, fcB.amber, 6),
      fB3Txt(380, 62, 'electron falls from a high level n = 4, 5, 6 …', 11, fcB.ink),
      fB3Arrow(145, 78, 145, 116, fcB.ink, 2),
      fB3Arrow(380, 78, 380, 116, fcB.ink, 2),
      fB3Arrow(630, 78, 630, 116, fcB.ink, 2),
      fB3Box(40, 120, 210, 80, fcB.white, fcB.tealInk, 8),
      fB3Box(280, 120, 210, 80, fcB.white, fcB.red, 8),
      fB3Box(520, 120, 200, 80, fcB.white, fcB.mid, 8),
      fB3Txt(145, 142, 'LYMAN', 12.5, fcB.tealInk, 'middle', '700'),
      fB3Txt(145, 162, 'jumps end at n = 1', 10.5, fcB.ink),
      fB3Txt(145, 180, 'ultraviolet — invisible', 10.5, fcB.orange),
      fB3Txt(385, 142, 'BALMER', 12.5, fcB.red, 'middle', '700'),
      fB3Txt(385, 162, 'jumps end at n = 2', 10.5, fcB.ink),
      fB3Txt(385, 180, 'visible: 656.3 → 410.2 nm', 10.5, fcB.ink),
      fB3Txt(625, 142, 'PASCHEN', 12.5, fcB.mid, 'middle', '700'),
      fB3Txt(625, 162, 'jumps end at n = 3', 10.5, fcB.ink),
      fB3Txt(625, 180, 'infrared — invisible', 10.5, fcB.orange),
      fB3Txt(380, 220, 'The landing rung sets the series; the take-off rung picks the line within it.', 11, fcB.ink),
    ]) },
    { kind: 'para', text: 'Build the visible four by hand from the ladder table and the fingerprint stops being a mystery. Hα is the fall from $n = 3$ to $n = 2$: the photon carries $\\Delta E = 13.6 \\times (1/4 - 1/9) = 1.889\\ \\text{eV}$, and the knife gives $1240/1.889 = 656\\ \\text{nm}$ — on top of the observed $656.3\\ \\text{nm}$ line. Hβ falls from $n = 4$ to $n = 2$, carrying $13.6 \\times (1/4 - 1/16) = 2.55\\ \\text{eV}$, and the knife gives $486\\ \\text{nm}$ against the observed $486.1\\ \\text{nm}$. Run the same two-step for the falls from $n = 5$ and $n = 6$ and the ladder lands you on $434\\ \\text{nm}$ and $410\\ \\text{nm}$ — the observed Hγ at $434.0\\ \\text{nm}$ and Hδ at $410.2\\ \\text{nm}$. Four lines, four jumps, four honest hits: the ladder built by the postulates prints the fingerprint the tube has been showing all along.' },
    { kind: 'derivation', title: 'The Hβ line, rebuilt from the ladder', statement: 'Construct the blue-green Balmer line from the pinned energy law and check it against the observed 486.1 nm.', steps: [
      { label: 'Split', formula: '\\Delta E = 13.6\\left(\\frac{1}{2^{2}} - \\frac{1}{4^{2}}\\right)\\ \\text{eV}', explanation: 'Hβ is the jump from $n = 4$ down to $n = 2$, so the photon carries the difference of rungs 4 and 2.' },
      { label: 'Take', formula: '\\frac{1}{4} - \\frac{1}{16} = \\frac{3}{16}', explanation: 'the bracket collapses to $3/16$ — a small difference between neighbouring-feeling rungs, hence a modest photon.' },
      { label: 'So,', formula: '\\Delta E = 13.6 \\times \\frac{3}{16} = 2.55\\ \\text{eV}', explanation: 'the Hβ photon carries $2.55\\ \\text{eV}$ of energy — pinned, and worth memorising as the visible-face number.' },
      { label: 'Now,', formula: '\\lambda = \\frac{1240}{2.55} = 486\\ \\text{nm}', explanation: 'the pocket knife converts the energy to a wavelength in the visible band.' },
      { label: 'Check', explanation: 'the observed line sits at 486.1 nm — the same air/vacuum whisker as the Hα check, both registers honest. Two independent routes, the Rydberg machine and the ladder difference, agree on the same line.' },
    ], result: 'Hβ: 2.55 eV and 486 nm computed from the ladder against 486.1 nm observed — the fingerprint rebuilt.' },
    { kind: 'para', text: 'Why does the eye get the Balmer crowd and nothing else? Because the landing rung $n = 2$ sits deep enough that falls onto it release photons in the $1.9$ to $3.4\\ \\text{eV}$ band, which is exactly the visible window\u2019s currency. Falls onto the floor rung $n = 1$ are far more violent — the deepest, Lyman-α, carries $13.6 \\times (1 - 1/4) = 10.2\\ \\text{eV}$ and lands at $121.6\\ \\text{nm}$, deep in the ultraviolet where retinas are blind. Falls onto $n = 3$ are gentler than any visible photon needs to be, and the Paschen lines drift off into the infrared. The eye simply sits in the one energy band where the ladder happens to have a busy staircase; the other series are invisible to us but perfectly present to any spectroscope built to see them.' },
    { kind: 'para', text: 'One symmetry closes the story. The same vending machine runs in reverse: cool hydrogen gas placed in front of a continuous light source absorbs precisely the photon energies it would otherwise emit, and subtracts them from the passing light as dark lines at the very same wavelengths. Astronomers see exactly this — hydrogen\u2019s absorption lines written as dark gaps in the spectra of stars — and read the universe with the arithmetic you have just learned. Emission lines, absorption lines, one ladder, one shortcut. That is the final payoff of Bohr\u2019s rescue: the atom speaks in a fixed alphabet of jump energies, and every page of spectroscopy is written in it.' },
    { kind: 'para', text: 'Step back and admire the architecture of the argument, because it is the first full example in this book of a theory being forced into existence by data. The classical atom died of Maxwell\u2019s radiation law; light refused to be a smooth fluid and arrived in coins; the hydrogen tube printed four lines instead of a rainbow; Rydberg\u2019s machine predicted those lines as differences of $1/n^{2}$ rungs; Bohr legislated stationary states, quantised angular momentum and jump radiation; and the pinned ladder $E_n = -13.6/n^{2}\\ \\text{eV}$ fell out and reproduced every line, the radii $1 : 4 : 9$ and the ionization pin $13.6\\ \\text{eV} = 2.18 \\times 10^{-18}\\ \\text{J}$ besides. The next lesson will stress-test this beautiful structure and find the cracks that force the model one rung further up the ladder of ideas — but the ladder itself, the levels and the jumps, is here to stay.' },
    { kind: 'callout', tone: 'insight', title: 'What survives, what waits', text: 'Everything numerical in this lesson — the ladder at $-13.6$, $-3.4$, $-1.511$, $-0.85\\ \\text{eV}$, the radii $52.9\\,n^{2}\\ \\text{pm}$, the speeds $2.18 \\times 10^{6}/n\\ \\text{m/s}$, the ionization energy $13.6\\ \\text{eV}$ — is still taught today, because for hydrogen it is correct. What the next lessons will replace is the orbit picture itself: electrons do not run on tiny tracks. The energies and the jumps survive every revision of the model; the circular orbits are scaffolding. Hold the numbers, and let go of the picture when the evidence asks.' },

    { kind: 'heading', text: 'Checkpoint: Five Questions' },
    { kind: 'para', text: 'Close the lesson by answering these five without notes. Each one exercises a pinned number or a pinned idea from the arc above; the explanations after the answer key re-derive each result, so the quiz doubles as a fifth worked pass through the material.' },
    { kind: 'quiz', items: [
      { q: 'In Maxwell\u2019s classical physics, why does the Rutherford atom fail?', options: [
        'Because the electron and the proton eventually repel each other and fly apart',
        'Because the electron is too heavy to be held in orbit by so light a nucleus',
        'Because the nucleus cannot supply the energy the orbit needs to continue',
        'Because an orbiting (accelerating) charge must radiate continuously, lose energy, and spiral into the nucleus',
      ], answer: 3, explain: 'Maxwell\u2019s laws demand that any accelerating charge radiate. Circular motion is perpetual acceleration, so the orbiting electron must shed energy without pause, spiral inward, and crash — classical physics cannot house a stable atom. That fatality is exactly what Bohr\u2019s stationary states are built to repeal.' },
      { q: 'The Bohr energy of the n = 2 level of hydrogen is:', options: ['−13.6 eV', '−3.4 eV', '−1.511 eV', '−0.85 eV'], answer: 0, explain: 'The pinned ladder reads $E_n = -13.6/n^{2}$ eV, so $E_2 = -13.6/4 = -3.4$ eV. The distractors are the other pinned rungs: −13.6 eV is the ground state n = 1, −1.511 eV is n = 3, and −0.85 eV is n = 4. Knowing all four by heart is the point of the question.' },
      { q: 'The observed wavelength (in air) of the red Hα line of hydrogen is:', options: ['486.1 nm', '656.3 nm', '434.0 nm', '410.2 nm'], answer: 1, explain: 'The Balmer fingerprint in order is Hα 656.3 nm, Hβ 486.1 nm, Hγ 434.0 nm, Hδ 410.2 nm. The reddest and brightest line is Hα, the 3 → 2 jump, observed at 656.3 nm in air; the vacuum computation gives 656.5 nm, the honest whisker this lesson separates.' },
      { q: 'Which jump emits the Hα photon?', options: [
        'The fall from n = 2 to n = 1',
        'The fall from n = 4 to n = 2',
        'The fall from n = 3 to n = 2',
        'The fall from n = 5 to n = 3',
      ], answer: 2, explain: 'Hα is the first and brightest Balmer line, and Balmer lines all land on n = 2. Hα takes off from n = 3, carrying $13.6 \\times (1/4 - 1/9) = 1.889$ eV, which the hc shortcut places at 656 nm — the observed red line at 656.3 nm. The other options name the Lyman-α jump, the Hβ jump and a Paschen line.' },
      { q: 'Using the hc shortcut, the wavelength of a 2.55 eV photon is nearest to:', options: ['656 nm', '121.6 nm', '434.0 nm', '486 nm'], answer: 3, explain: 'The shortcut reads $E(\\text{eV}) = 1240/\\lambda(\\text{nm})$, so $\\lambda = 1240/2.55 = 486$ nm — the Hβ line. The distractors are the other pinned lines: 656 nm belongs to the 1.889 eV Hα photon, 121.6 nm to the 10.2 eV Lyman-α photon, and 434.0 nm is the observed Hγ line.' },
    ] },

    { kind: 'heading', text: 'Worked Exercises' },
    { kind: 'para', text: 'Six fully worked questions, two at each of three levels of demand. Level 1 runs one pinned law at a time; Level 3 chains the ladder to the pocket knife; Level 5 runs the full Rydberg machine and the speed arithmetic with the honest-register commentary that exams reward. Cover the solutions, attempt each question, then walk the chain line by line.' },
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'From the pinned law $E_n = -13.6/n^{2}$ eV, compute the energies of the $n = 1$ and $n = 3$ levels, and state which is the ground state.', solution: [
          'Split: the law hands each level its energy in a single division — $E_1 = -13.6/1^{2}$ and $E_3 = -13.6/3^{2}$ — so square the level number first.',
          'Take: $E_1 = -13.6/1 = -13.6\\ \\text{eV}$, the deepest and most negative rung on the ladder.',
          'Now, $E_3 = -13.6/9 = -1.511\\ \\text{eV}$, barely below zero: an electron on rung 3 is only weakly bound.',
          'So, the rungs climb toward zero as n grows, matching the pinned table ($-13.6$, $-3.4$, $-1.511$, $-0.85$ eV for $n = 1$ to 4).',
          'Hence the ground state is $n = 1$ at $E_1 = -13.6\\ \\text{eV}$, and the $n = 3$ level sits at $-1.511\\ \\text{eV}$.',
        ], answer: 'E1 = −13.6 eV (the ground state); E3 = −1.511 eV' },
        { q: 'Use the pinned radius law $r_n = 52.9\\,n^{2}$ pm for hydrogen to find the orbit radii for $n = 1$, 2 and 3, and state the ratio between them.', solution: [
          'Split: the law multiplies the fixed length $52.9\\ \\text{pm}$ by $n^{2}$, so square each level number before multiplying.',
          'Take: for $n = 1$, $r_1 = 52.9 \\times 1^{2} = 52.9\\ \\text{pm}$.',
          'Now, for $n = 2$, $r_2 = 52.9 \\times 4 = 211.6\\ \\text{pm}$, and for $n = 3$, $r_3 = 52.9 \\times 9 = 476.1\\ \\text{pm}$.',
          'So, the radii stand in the ratio $1 : 4 : 9$ — each step outward squares the level number, which is why the orbits swell so fast.',
          'Hence the three allowed orbits are 52.9 pm, 211.6 pm and 476.1 pm, in the exact ratio $1 : 4 : 9$.',
        ], answer: 'r1 = 52.9 pm, r2 = 211.6 pm, r3 = 476.1 pm — ratio 1 : 4 : 9' },
      ] },
      { level: 'L3', questions: [
        { q: 'The Hβ line of hydrogen is the jump from $n = 4$ to $n = 2$. Find the photon energy in eV and the wavelength in nm, and check against the observed line.', solution: [
          'Split: the photon carries the difference of rungs 4 and 2, so $\\Delta E = 13.6 \\times (1/2^{2} - 1/4^{2})$ eV.',
          'Take: $1/4 - 1/16 = 3/16$, so $\\Delta E = 13.6 \\times 3/16 = 2.55\\ \\text{eV}$.',
          'Now, invert with the pocket knife: $\\lambda = 1240/2.55 = 486\\ \\text{nm}$.',
          'Check: the observed Hβ line sits at $486.1\\ \\text{nm}$ — the same honest air/vacuum whisker as the Hα check, both registers correct.',
          'Hence the Hβ photon carries $2.55\\ \\text{eV}$ and lands at 486 nm, on top of the observed 486.1 nm line.',
        ], answer: 'ΔE = 2.55 eV; λ ≈ 486 nm, against the observed 486.1 nm' },
        { q: 'Lyman-α, the first line of the Lyman series, is the jump from $n = 2$ to $n = 1$. Find its photon energy and wavelength, and name the spectral region it occupies.', solution: [
          'Split: the jump lands on the floor rung, so $\\Delta E = 13.6 \\times (1/1^{2} - 1/2^{2})$ eV — the largest bracket the ladder offers between neighbouring rungs.',
          'Take: $1 - 1/4 = 3/4$, so $\\Delta E = 13.6 \\times 3/4 = 10.2\\ \\text{eV}$.',
          'Now, the pocket knife gives $\\lambda = 1240/10.2 = 121.6\\ \\text{nm}$.',
          'So, $121.6\\ \\text{nm}$ sits far below the visible window: the line is ultraviolet, present to the spectroscope but invisible to the eye.',
          'Hence Lyman-α carries $10.2\\ \\text{eV}$ and lands at 121.6 nm in the ultraviolet — which is why the eye only ever sees the Balmer crowd.',
        ], answer: 'ΔE = 10.2 eV; λ = 121.6 nm (ultraviolet)' },
      ] },
      { level: 'L5', questions: [
        { q: 'Run the full Rydberg check for the Hα line: take $n_1 = 2$, $n_2 = 3$ and $R = 1.09677 \\times 10^{7}\\ \\text{m}^{-1}$, compute the predicted wavelength, and compare it with the observed 656.3 nm in the honest registers.', solution: [
          'Split: the Rydberg machine reads $1/\\lambda = R(1/n_1^{2} - 1/n_2^{2})$, and for Hα the landing rung is $n_1 = 2$ with take-off rung $n_2 = 3$.',
          'Take: the bracket first — $1/4 - 1/9 = 5/36$.',
          'Now, multiply: $1/\\lambda = 1.09677 \\times 10^{7} \\times 5/36 = 1.523 \\times 10^{6}\\ \\text{m}^{-1}$, so $\\lambda = 1/(1.523 \\times 10^{6}) = 6.5647 \\times 10^{-7}\\ \\text{m} = 656.5\\ \\text{nm}$.',
          'So, the machine lands on 656.5 nm in the vacuum register against the observed 656.3 nm measured in air; the air-versus-vacuum subtlety sits beyond school depth and both numbers are honest in their registers.',
          'Check: the energy route agrees — $\\Delta E = 13.6 \\times (1/4 - 1/9) = 1.889\\ \\text{eV}$ and $1240/1.889 = 656\\ \\text{nm}$, the same line to school precision.',
          'Hence the Rydberg check lands: 656.5 nm computed (vacuum) against 656.3 nm observed (air).',
        ], answer: 'λ = 656.5 nm (vacuum) against 656.3 nm observed (air) — the check lands', figures: [
          { caption: 'The Rydberg walk for Hα: subtract the two rungs, multiply by R, and invert — the vacuum wavelength falls out.', svg: fchem3BSvg(680, 140, 'Three step boxes showing the rung difference five over thirty six, multiplied by R, giving the vacuum wavelength 656.5 nanometres', [
            fB3Box(20, 35, 190, 70, fcB.white, fcB.tealInk, 8),
            fB3Txt(115, 63, 'difference of rungs', 11, fcB.ink),
            fB3Txt(115, 83, '1/4 − 1/9 = 5/36', 12, fcB.tealInk, 'middle', '700'),
            fB3Arrow(212, 70, 248, 70, fcB.ink, 2),
            fB3Box(250, 35, 190, 70, fcB.white, fcB.amber, 8),
            fB3Txt(345, 63, 'multiply by R', 11, fcB.ink),
            fB3Txt(345, 83, '5/36 × R = 1/λ', 12, fcB.amber, 'middle', '700'),
            fB3Arrow(442, 70, 478, 70, fcB.ink, 2),
            fB3Box(480, 35, 180, 70, fcB.panel2, fcB.orange, 8),
            fB3Txt(570, 63, 'Hα wavelength', 11, fcB.ink),
            fB3Txt(570, 83, '656.5 nm (vacuum)', 12, fcB.orange, 'middle', '700'),
          ]) },
        ] },
        { q: 'Using the pinned speed law $v_n = 2.18 \\times 10^{6}/n\\ \\text{m/s}$ with $c = 3 \\times 10^{8}\\ \\text{m/s}$, find the electron\u2019s speed on the $n = 1$ orbit, express it as a fraction of the speed of light, and then find the speed on $n = 2$.', solution: [
          'Split: the law divides one fixed speed by the level number, so $v_1 = 2.18 \\times 10^{6}/1$ and $v_2 = 2.18 \\times 10^{6}/2$.',
          'Take: $v_1 = 2.18 \\times 10^{6}\\ \\text{m/s}$ on the ground orbit, and against $c = 3 \\times 10^{8}\\ \\text{m/s}$ the ratio is $2.18 \\times 10^{6}/3 \\times 10^{8} = 0.00727$, about $1/137$.',
          'Now, climb to $n = 2$: $v_2 = 2.18 \\times 10^{6}/2 = 1.09 \\times 10^{6}\\ \\text{m/s}$, exactly half the ground-state speed.',
          'So, the inner orbit is the fast one and the speed thins out as $1/n$ as the orbits widen — fast, tight, energetic near the nucleus; slower and calmer further out.',
          'Check: at $n = 1$ the electron still runs at only $0.727\\%$ of light speed, so the school picture is not wildly strained inside the atom.',
          'Hence $v_1 = 2.18 \\times 10^{6}\\ \\text{m/s} \\approx c/137$ and $v_2 = 1.09 \\times 10^{6}\\ \\text{m/s}$.',
        ], answer: 'v1 = 2.18 × 10⁶ m/s ≈ c/137 (ratio 0.00727); v2 = 1.09 × 10⁶ m/s' },
      ] },
    ] },
  ],
}

export const lessonFchem303: Lesson = {
  id: 'fchem-electron-address',
  number: '3.3',
  title: 'The Electron\u2019s Address',
  concepts: ['Shells and subshells', 'Quantum numbers n, l, ml, ms', 'Orbital shapes s, p, d', 'The Pauli exclusion principle', 'The Aufbau order and the n+l rule', "Hund's rule", 'Electronic configurations'],
  objectives: [
    "Name an electron's full postal address with the four quantum numbers n, l, ml and ms, and say what each number fixes",
    'Count shell and subshell capacities — 2n2 for shells, 2(2l+1) for subshells — with the honest arithmetic that earns every figure',
    'Sketch the shapes of s, p and d orbitals and connect each shape to the l and ml values that draw it',
    'Write electronic configurations up to Z = 29 with the Pauli, Aufbau and Hund rules, telling the chromium and copper exceptions honestly',
  ],
  sources: ['ncert-class11-chem-u2', 'openstax-chem2e-ch6'],
  prerequisites: ['fchem-bohr-spectrum'],
  blocks: [
    /* ---------- 1. Opening: from orbits to addresses ---------- */
    { kind: 'heading', text: 'From Orbits to Addresses' },
    { kind: 'para', text: 'The prerequisite lesson on spectra left the atom with a tidy scaffold: a heavy nucleus carrying the positive charge, and electrons circling it in orbits labelled by a single number n. That Bohr picture earned its keep honestly — the labelled orbits explained why hydrogen glows in discrete lines rather than a continuous smear, and the spectrum arithmetic predicted the line positions to remarkable precision. But even as it succeeded, the model felt borrowed. A planet on a track knows exactly where it is at every instant; an electron, the evidence kept insisting, does not. This lesson replaces the track with something stranger and truer — a cloud of probability — and with it a completely new way to say where an electron is.' },
    { kind: 'para', text: 'The replacement needs a metaphor, and this lesson borrows one from the post office. To deliver a letter, nobody asks where a person is at this exact instant; one asks for their address — the country, the city, the street, the lane, and which side of the shared bed they sleep on. Quantum mechanics says the same of an electron: it has no exact position to report, but it has an address, four numbers that fix everything the atom needs to know about it. Two electrons in the same atom may share the first three numbers, but never all four — and that refusal is precisely what makes the address book work. By the end of this lesson you will read an electron\u2019s full address as fluently as you read your own.' },
    { kind: 'para', text: 'Why does the address matter? Because chemistry is the behaviour of electrons, and behaviour follows address. Two elements sit near each other in the periodic table precisely when their outer electrons hold nearly the same addresses, and that is why sodium and potassium — both carrying a lone outer s electron — behave like chemical twins. The noble gases are inert because their address books are full in a particular, symmetric way that no ordinary atom can improve upon cheaply. Every trend the coming lessons will chart — atomic size, ionisation energy, valency — is downstream of the address system built here.' },
    { kind: 'callout', tone: 'insight', title: 'The postal metaphor, mapped once and kept', text: 'Keep one mapping in view all lesson: the principal number n is the postcode, the azimuthal number l is the street, the magnetic number ml is the lane on that street, and the spin number ms is the side of the bed. A shell is the whole postcode district, a subshell is one street, an orbital is one lane, and each lane houses at most two electrons sleeping head-to-tail — spins opposed. The metaphor is a map, not the territory: the four numbers come from solving the quantum wave equation, and the shapes they draw are clouds, not rooms. But as a filing system it is remarkably faithful, and every configuration this lesson writes is an entry in the ledger it describes.' },
    { kind: 'para', text: 'The lesson makes seven stops on the way to that fluency. It begins with shells — the postcodes — and the capacity arithmetic that counts how many electrons a district can house. It then splits each shell into subshells, the streets named s, p, d and f, and draws the orbital clouds those streets are paved with. The four quantum numbers then assemble into a complete, worked address for one element, nitrogen, read straight from its address book. Three filling rules — Pauli, Aufbau and Hund — next govern how the book fills, and the final stretch builds configurations element by element up to copper, meeting the two famous honest exceptions on the way.' },

    /* ---------- 2. Shells ---------- */
    { kind: 'heading', text: 'Shells: The Postcode' },
    { kind: 'para', text: 'The coarsest division of the address book is the shell. All electrons whose principal quantum number n matches belong to one shell: n = 1 is the innermost district, n = 2 the next ring out, and so on without end. Older notation named these districts K, L, M, N — a relic of early X-ray spectroscopy — but the number has outlived the letter, and this lesson writes n = 1 throughout. What makes a shell more than a label is that its electrons share a common energy scale and a common capacity, and both facts can be counted exactly rather than looked up.' },
    { kind: 'para', text: 'The capacity question has a precise answer with a short derivation. A shell of number n offers a certain number of orbitals — lanes — and the Pauli principle, met fully later in this lesson, caps each lane at two electrons. Counting the lanes honestly gives n² orbitals per shell; doubling for the two spins gives 2n² electrons. The census is small and worth carrying in memory: the shell n = 1 holds 2 electrons, n = 2 holds 8, n = 3 holds 18, n = 4 holds 32. Every figure is earned, not asserted — the derivation below walks the counting once so the census never has to be taken on trust.' },
    { kind: 'formula', name: 'Shell capacity', latex: '2n^2', note: 'Each factor is earned: the n² counts the orbitals the shell offers, the 2 counts the spins Pauli allows per orbital.' },
    { kind: 'derivation', title: 'Why a shell holds 2n² electrons', statement: 'Count the orbitals a shell offers, then let Pauli fill each one with at most two electrons.', steps: [
      { label: 'Orbitals per subshell', formula: '2l+1', explanation: 'A subshell with azimuthal number $l$ offers $2l + 1$ orbitals: one lane for s, three for p, five for d.' },
      { label: 'Sum the lanes of the shell', formula: '\\sum_{l=0}^{n-1} (2l+1) = n^2', explanation: 'Adding $1 + 3 + 5 + \\dots$ up through the $n$-th subshell is the sum of the first $n$ odd numbers, which is exactly $n^2$.' },
      { label: 'Apply Pauli per orbital', formula: '2 \\times n^2 = 2n^2', explanation: 'Every orbital takes at most two electrons with opposed spins, so the shell capacity doubles the orbital count.' },
    ], result: 'A shell with principal number n carries n² orbitals and at most 2n² electrons — the census 2, 8, 18, 32 for the first four shells.' },
    { kind: 'para', text: 'Run the census by hand once and the pattern sticks for life. The first shell, n = 1, carries a single subshell 1s with one orbital — capacity 2. The second, n = 2, carries 2s and 2p: one lane plus three lanes, four orbitals, capacity 8. The third, n = 3, carries 3s, 3p and 3d — one, three and five lanes, nine orbitals, capacity 18. The fourth, n = 4, adds an f street to reach sixteen orbitals and a capacity of 32. The table below lines the whole census up in one view.' },
    { kind: 'table', caption: 'The shell census: every figure is earned — orbitals by the lane counting, capacity by doubling for spin.', head: ['Shell', 'Subshells it carries', 'Orbitals (n²)', 'Capacity (2n²)'], rows: [
      ['n = 1', '1s', '1', '2'],
      ['n = 2', '2s, 2p', '4', '8'],
      ['n = 3', '3s, 3p, 3d', '9', '18'],
      ['n = 4', '4s, 4p, 4d, 4f', '16', '32'],
    ] },
    { kind: 'para', text: 'Two quiet facts in that table repay a second look. The orbital count per shell is always a perfect square — 1, 4, 9, 16 — because the lane counts are the odd numbers, whose running sums are the squares. And each shell carries exactly n streets: the shell n = 3 offers the three subshells 3s, 3p and 3d, no more and no fewer, because l is only allowed the values from 0 up to n − 1. Both facts return as cross-checks in the exercises at the end of the lesson, where you will re-derive them rather than recall them.' },
    { kind: 'callout', tone: 'warn', title: 'A capacity is a ceiling, not a timetable', text: 'The 2n² census says how many electrons a shell can hold, never when it holds them. Shell n = 3 is rated for 18 electrons, yet the filling map later in this lesson shows potassium and calcium pausing after 4s before any 3d electron arrives. Configurations are written in filling order, not in shell-capacity order, and confusing the two is one of the most common errors this chapter examines. Read the census as room in the hotel; read Aufbau for the order in which the rooms actually fill.' },

    /* ---------- 3. Subshells ---------- */
    { kind: 'heading', text: 'Subshells: The Street' },
    { kind: 'para', text: 'A postcode district is not one street, and a shell is not one level of detail. Within shell n, the azimuthal number l sorts electrons into subshells — streets — with l allowed the values 0, 1, 2, up to n − 1. Shell n = 1 has just the one street, l = 0. Shell n = 2 has two, l = 0 and l = 1. Shell n = 3 carries l = 0, 1, 2 — three streets, named s, p and d — and shell n = 4 adds the fourth, f. The number of streets in a shell is always n, which is exactly what the census table of the last section displayed in its second column.' },
    { kind: 'para', text: 'The street names are museum pieces from the spectroscopy benches of the early twentieth century: emission lines that appeared sharp, principal, diffuse and fundamental lent their initials to the l = 0, 1, 2 and 3 subshells, and the letters stuck even after the physics underneath was rewritten. One sentence of history is enough; what matters now is the arithmetic each street carries. A subshell with azimuthal number l offers 2l + 1 orbitals and therefore holds 2(2l + 1) electrons — the same Pauli doubling applied one level finer.' },
    { kind: 'terms', items: [
      { term: 'Shell (n)', def: 'The postcode of the address — the principal quantum number. A shell collects every electron whose first number matches, and holds at most $2n^2$ electrons across its streets.' },
      { term: 'Subshell (l)', def: 'The street within a shell, labelled s, p, d or f for l = 0, 1, 2, 3. Its capacity is $2(2l+1)$ electrons spread over $2l+1$ orbitals.' },
      { term: 'Orbital', def: 'One lane of a subshell — a probability cloud that holds at most two electrons of opposed spin. The word names a standing wave of the electron, never a track.' },
      { term: 'Degenerate orbitals', def: "Orbitals of the same subshell that share one energy in an isolated atom — the three 2p lanes, for example. Hund's rule governs how such an equal-energy set fills." },
    ] },
    { kind: 'formula', name: 'Subshell capacity', latex: '2(2l+1)', note: 'The inner 2l + 1 counts the orbitals on the street; the outer 2 is Pauli\u2019s opposed-spin pair per orbital.' },
    { kind: 'para', text: 'Apply the rule street by street and the familiar capacities appear. An s street (l = 0) has one orbital and holds 2 electrons. A p street (l = 1) has three orbitals and holds 6. A d street (l = 2) has five orbitals and holds 10, and an f street (l = 3) has seven and holds 14. The sequence 2, 6, 10, 14 climbs in steps of four — one extra orbital at each step, worth two electrons each — and every configuration you will ever write is assembled from these four capacities alone.' },
    { kind: 'table', caption: 'The street census: one rule, four streets, and the capacities that build every configuration in chemistry.', head: ['Subshell', 'l value', 'Orbitals (2l+1)', 'Capacity 2(2l+1)', 'Name origin'], rows: [
      ['s', '0', '1', '2', 'sharp'],
      ['p', '1', '3', '6', 'principal'],
      ['d', '2', '5', '10', 'diffuse'],
      ['f', '3', '7', '14', 'fundamental'],
    ] },
    { kind: 'para', text: 'The two tables now cross-check each other, and honest arithmetic demands the check. Shell n = 4 carries streets s, p, d and f with capacities 2 + 6 + 10 + 14 = 32, which is exactly 2 × 4² — the shell census confirmed from the street side. Shell n = 3 gives 2 + 6 + 10 = 18, again matching 2 × 3², and shell n = 2 gives 2 + 6 = 8. The census is one piece of arithmetic said two ways, which is the best kind of arithmetic: the kind that cannot quietly disagree with itself.' },

    /* ---------- 4. Orbitals and shapes ---------- */
    { kind: 'heading', text: 'Orbitals: The Probability Cloud' },
    { kind: 'para', text: 'The word orbital names the lane itself, and it deserves care because it is deliberately not orbit. An orbital is a standing-wave pattern of the electron — a cloud map of where the electron is likely to be found if you look. The uncertainty principle, met properly later in this chapter, is why the map cannot shrink to a point: an electron that knew its position exactly would have to give up knowing its energy, and the atom would fall apart. So chemistry keeps the cloud and reads it statistically, which turns out to lose nothing that any experiment can see.' },
    { kind: 'para', text: 'Artists render these clouds as glowing mists, and the picture below shows two of them exactly as the rendering engines draw them: one soft and spherical, one shaped like a dumbbell with two lobes meeting at a bright centre. The image carries no labels or numbers — precise geometry belongs to the drawn figure underneath it — but it gives the right first impression: clouds have interiors and fading edges, not skins. Look at it once for the feel of the thing, then read the clean panel below, which draws the same three orbital families with their axes.' },
    { kind: 'image', src: '/figures/foundation-chemistry/fchem-3-3-clouds.webp', alt: 'Two glowing probability clouds on a dark background — one a soft spherical shell of light, the other a dumbbell with two bright lobes meeting at a centre', caption: 'Probability clouds as the artist sees them: the spherical s cloud and the two-lobed p cloud carry no labels here, because every precise number in this lesson lives in the drawn figures and tables around this picture.' },
    { kind: 'para', text: 'The panel draws the three shapes every chemistry course expects you to know. The s cloud is spherical: from its centre it fades outward equally in every direction, which is why an s orbital needs no directional label — its single lane is ml = 0 and there is no orientation to tell apart. The p cloud is a dumbbell: two lobes meeting at the nucleus, with a nodal plane between them where the probability falls to exactly zero. The d cloud drawn here is a four-lobed clover standing on the diagonals; the fifth member of the d family — the one pointing along the z axis — trades the clover for a dumbbell with a ring around its waist.' },
    { kind: 'figure', caption: 'Orbital shapes in the house palette: the spherical s cloud, the two-lobed p dumbbell and the four-lobed d clover, each drawn with its axes so the lane directions are visible.', svg: orbitalPanelSvg },
    { kind: 'para', text: 'Shapes connect back to the streets they belong to. Every orbital in an s subshell is a sphere, and the spheres grow with n: the 2s cloud reaches farther out than 1s, and 3s farther still, each adding an interior layer of nodal structure that the school course names and moves past. The p family are dumbbells, and the three p orbitals differ only in which axis they lie along — one convention labels them x, y and z — the three lanes ml = −1, 0, +1. Shape, in other words, is what the l and ml numbers look like when they are drawn in space.' },
    { kind: 'para', text: 'One convention keeps every such picture honest: the boundary you see is not an edge. Drawings show the surface inside which the electron spends roughly ninety per cent of its time, because a true cloud fades outward forever and would make an unreadable figure if drawn to full extent. This is the same honesty as a map that draws the coastline at mean tide — the real shoreline breathes with every wave. Nothing measurable in chemistry depends on the missing outer ten per cent; what matters is the cloud\u2019s shape, its lobes and its nodes, because those decide how orbitals overlap when bonds form.' },

    /* ---------- 5. The four quantum numbers ---------- */
    { kind: 'heading', text: 'The Four Quantum Numbers' },
    { kind: 'para', text: 'Four numbers, then, fix an electron completely. The principal number n names the shell — the postcode. The azimuthal number l names the subshell — the street. The magnetic number ml names which orbital on that street — the lane — and it runs from −l to +l in integer steps, so a p street (l = 1) offers the lanes −1, 0 and +1. The spin number ms is the side of the bed, ±1/2, the only quantum number with the same two values for every electron in the universe. Together the four form an address no two electrons in an atom may share.' },
    { kind: 'para', text: 'The numbers chain together: each fixes the range of the next. A given n allows l from 0 up to n − 1; a given l allows ml from −l to +l; and ms adds its ±1/2 on top of whatever lane is chosen. Take nitrogen\u2019s outer region as the worked example: for n = 2, l = 1 — a 2p street — the lanes are ml = −1, 0, +1, three of them, exactly as the shape panel\u2019s three dumbbells promised. Every allowed address passes the chain check, and every chain-violating set — ml = 2 on a p street, say — names a lane that does not exist anywhere in physics.' },
    { kind: 'para', text: 'One honest footnote about the lane labels themselves: the signs of ml are a convention, like choosing which end of the x axis is positive. What physics fixes is that a p street has three distinct lanes; the drawing\u2019s choice of which dumbbell is called −1 and which +1 is bookkeeping. The same holds for the spin sign — calling the first occupant +1/2 is convention, not measurement. What is never conventional is the counting: three lanes for p, five for d, two spin sides per lane, and no address ever repeated.' },
    { kind: 'table', caption: 'Nitrogen\u2019s address book: seven electrons, seven full addresses, and no address repeated — the Pauli principle rendered as a ledger.', head: ['Electron', 'n (postcode)', 'l (street)', 'ml (lane)', 'ms (side)'], rows: [
      ['the 1s pair', '1', '0 — s', '0', '+1/2 and −1/2'],
      ['the 2s pair', '2', '0 — s', '0', '+1/2 and −1/2'],
      ['first 2p electron', '2', '1 — p', '−1', '+1/2'],
      ['second 2p electron', '2', '1 — p', '0', '+1/2'],
      ['third 2p electron', '2', '1 — p', '+1', '+1/2'],
    ] },
    { kind: 'para', text: 'Read the table as a census of nitrogen, electron by electron. The two 1s electrons share postcode 1, street s and lane 0, differing only in spin side — a full lane, +1/2 against −1/2. The 2s pair repeats the pattern one postcode out. The three 2p electrons then spread one per lane, all three on the +1/2 side, which is Hund\u2019s rule staging its entrance — the next section gives it the full appointment it has earned. The census sums 2 + 2 + 1 + 1 + 1 = 7, nitrogen\u2019s atomic number exactly, so the books balance.' },
    { kind: 'para', text: 'The table also shows what the Pauli principle really forbids. Nothing stops two electrons sharing a postcode, a street, even a lane — the 1s pair does exactly that, and the atom is fine with it. What no two electrons in an atom may share is the complete four-number address; the spin side is where cohabiting electrons must part company. That single sentence, applied lane by lane, quietly generated every capacity in this lesson: 2 per orbital, 6 per p street, 10 per d street, and 2n² per shell.' },
    { kind: 'callout', tone: 'exam', title: 'Exam-style: spotting the impossible address', text: 'Examiners like asking which quantum-number set cannot exist, and the chain check answers in two seconds. The set n = 2, l = 2 is impossible because a shell offers streets only up to l = n − 1, so n = 2 has no d street at all. The set n = 3, l = 1, ml = −2 is impossible because a p street\u2019s lanes run only from −1 to +1. The set n = 2, l = 1, ml = 0, ms = −1/2, by contrast, is a perfectly ordinary 2p electron — the third of nitrogen\u2019s, in fact, as the table above shows. Practise the check until it is reflex.' },

    /* ---------- 6. Pauli, Aufbau, Hund ---------- */
    { kind: 'heading', text: 'The Filling Rules: Pauli, Aufbau, Hund' },
    { kind: 'para', text: 'Three rules govern how the address book fills, and each earns its place by answering a different question. Pauli answers how many fit here: at most two per orbital, spins opposed. Aufbau answers where the next electron goes: into the lowest-energy orbital still open, in the order the n + l map displays. Hund answers how electrons share equal-energy lanes: singly first, spins parallel, before any lane takes a second occupant. Together they turn the capacity arithmetic of the first sections into configurations — and none of the three ever contradicts another, because each works a different question.' },
    { kind: 'para', text: 'Pauli\u2019s exclusion principle is the census law already at work in every table of this lesson: two electrons may share an orbital only if their ms values differ, +1/2 against −1/2. It is worth pausing on how much weight this one principle carries. Every capacity met so far — 2 per orbital, 6 per p street, 10 per d street, 2n² per shell — is Pauli multiplied by an orbital count. Chemistry\u2019s periodicity itself, the whole architecture of the next chapter, rests on this single refusal of electrons to share a complete address.' },
    { kind: 'para', text: 'Aufbau — the building-up order — says each added electron enters the lowest-energy orbital still vacant. The surprise is that energy does not climb simply with n: the 4s street sits lower in energy than the 3d street, so potassium\u2019s nineteenth electron enters 4s, not 3d. The working tool is the n + l rule: among the vacant subshells, the one with the lower n + l sum fills first, and when two sums tie, the lower n wins. For 4s the sum is 4 + 0 = 4; for 3d it is 3 + 2 = 5 — so 4s fills before 3d, the crossing that shapes the entire transition-metal block. The map below assembles the order in one picture.' },
    { kind: 'figure', caption: 'The n + l filling map: subshell boxes arranged by n and by n + l, with numbered arrows reading 1s, 2s, 2p, 3s, 3p, 4s, 3d — and each box carrying its Pauli capacity.', svg: fillMapSvg },
    { kind: 'para', text: 'Read the map along its numbered arrows: 1s, 2s, 2p, 3s, 3p, 4s, 3d — the filling order every configuration in this lesson follows. The tie-break matters just as much as the ordering: 2p and 3s both sum to n + l = 3, and the rule hands the tie to the lower n, so 2p fills before 3s — which is why neon completes 2p6 before sodium opens 3s1. The boxes also carry their capacities, so the census arithmetic rides along free: 2, 2, 6, 2, 6, 2, 10 across the seven boxes drawn. Practise reproducing this map from memory until the arrows are automatic.' },
    { kind: 'formula', name: 'The n + l rule', latex: 'n + l \\text{ lower fills first; ties go to the lower } n', note: 'A working guide for the overwhelming majority of elements — with two famous, honest exceptions met in the next section.' },
    { kind: 'para', text: 'Hund\u2019s rule governs the lanes within one street. When several orbitals share the same energy — the three 2p lanes, say — electrons enter them singly before any lane takes a second occupant, and the singly-entering electrons keep their spins parallel, all +1/2 or all −1/2. Nitrogen\u2019s three 2p electrons are the textbook cast: one electron in each lane, three parallel spins, three unpaired electrons in total. Only at oxygen, whose fourth 2p electron must share a lane, does pairing begin — and even then Hund insists the first three stay unpaired. The boxes below draw the arrangement exactly.' },
    { kind: 'figure', caption: 'Nitrogen\u2019s address book drawn as boxes: 1s and 2s each hold one opposed-spin pair, while Hund\u2019s rule keeps the three 2p electrons singly in their own boxes with parallel spins.', svg: nitrogenBookSvg },
    { kind: 'para', text: 'Unpaired spins are not bookkeeping trivia; they are measurable laboratory fact. Atoms with unpaired electrons are drawn weakly into magnetic fields — the behaviour called paramagnetism — and nitrogen, with its three unpaired 2p electrons, is paramagnetic, while neon, with every lane paired, is not. The address book thus reaches out of the ledger and into the lab: count the unpaired spins and you have predicted a magnetic behaviour before touching an instrument. Few pages of bookkeeping pay their rent so visibly.' },
    { kind: 'callout', tone: 'warn', title: 'Hund\u2019s rule is not an ordering rule', text: 'A common slide into error treats Hund like Aufbau and spreads electrons across different subshells. Hund applies only within one degenerate set — the equal-energy lanes of a single street. For carbon\u2019s 2p2, the two electrons share the 2p street and take two different lanes with parallel spins; for nitrogen\u2019s 2p3 the pattern completes one per lane. Hund never sends a 2p electron shopping in the 3s street — capacity remains Pauli\u2019s business and order remains Aufbau\u2019s. Keep each rule on its own job and the trio never contradicts itself.' },

    /* ---------- 7. The configuration ladder ---------- */
    { kind: 'heading', text: 'The Configuration Ladder' },
    { kind: 'para', text: 'A configuration writes the census as a string: each subshell with its occupancy as a superscript, in the style 1s2 2s2 2p3. Written in the n + l order, the string is the atom\u2019s address ledger read front to back, and the discipline behind it is always the same: fill by the map, respect Pauli\u2019s two per lane, apply Hund inside each street, then add the census and check it against Z. The ladder below climbs from hydrogen to copper by exactly that discipline, one honest line at a time.' },
    { kind: 'para', text: 'The first ten elements go without drama. Hydrogen is 1s1 and helium 1s2, the first street full. Lithium opens postcode 2 with 1s2 2s1, and beryllium completes the 2s pair. Carbon\u2019s 1s2 2s2 2p2 puts its two p electrons in separate 2p lanes with parallel spins, exactly as Hund directs; nitrogen completes the one-per-lane pattern at 1s2 2s2 2p3 with three unpaired electrons; oxygen\u2019s fourth p electron finally pairs, and neon closes the row at 1s2 2s2 2p6 — a full shell, the census 2 + 8 exactly.' },
    { kind: 'para', text: 'Sodium then opens postcode 3 the way lithium opened postcode 2 — one lone 3s electron, giving 1s2 2s2 2p6 3s1 — and that rhyme is why the two metals are chemical twins. Magnesium completes 3s2; aluminium through argon fill the 3p street lane by lane and pair by pair until argon closes it at 1s2 2s2 2p6 3s2 3p6, census 2 + 2 + 6 + 2 + 6 = 18. Notice the honesty hiding in that census: argon\u2019s third shell is rated for 18 and holds exactly 18, yet its 3d street stands empty — the shell reads full because 3d\u2019s energy lies above the 4s crossing, which the next paragraph walks straight into.' },
    { kind: 'para', text: 'The crossing arrives at potassium. The n + l map says 4s (sum 4) precedes 3d (sum 5), so potassium\u2019s nineteenth electron opens 4s: 1s2 2s2 2p6 3s2 3p6 4s1 — and calcium completes the pair at 4s2, census 20. Only then does the 3d street take traffic: scandium through zinc fill it lane by lane, ten electrons deep. Iron, Z = 26, reads 1s2 2s2 2p6 3s2 3p6 3d6 4s2 — census 18 + 6 + 2 = 26, with the 4s pair comfortably filled before the d street began. The table below lines the whole ladder up for revision.' },
    { kind: 'table', caption: 'The ladder from hydrogen to copper: fill by the map, cap by Pauli, spread by Hund — and check every census against Z.', head: ['Element', 'Z', 'Configuration', 'Census check'], rows: [
      ['Hydrogen', '1', '1s1', '1'],
      ['Helium', '2', '1s2', '2'],
      ['Lithium', '3', '1s2 2s1', '2 + 1'],
      ['Carbon', '6', '1s2 2s2 2p2', '2 + 2 + 2'],
      ['Nitrogen', '7', '1s2 2s2 2p3', '2 + 2 + 3'],
      ['Oxygen', '8', '1s2 2s2 2p4', '2 + 2 + 4'],
      ['Neon', '10', '1s2 2s2 2p6', '2 + 8'],
      ['Sodium', '11', '1s2 2s2 2p6 3s1', '10 + 1'],
      ['Argon', '18', '1s2 2s2 2p6 3s2 3p6', '2 + 2 + 6 + 2 + 6 = 18'],
      ['Potassium', '19', '1s2 2s2 2p6 3s2 3p6 4s1', '18 + 1'],
      ['Calcium', '20', '1s2 2s2 2p6 3s2 3p6 4s2', '18 + 2'],
      ['Chromium', '24', '1s2 2s2 2p6 3s2 3p6 3d5 4s1', '18 + 5 + 1'],
      ['Iron', '26', '1s2 2s2 2p6 3s2 3p6 3d6 4s2', '18 + 6 + 2'],
      ['Copper', '29', '1s2 2s2 2p6 3s2 3p6 3d10 4s1', '18 + 10 + 1'],
    ] },
    { kind: 'para', text: 'Chemists compress the long strings with a noble-gas shorthand once the ladder is known: potassium reads [Ar] 4s1, iron reads [Ar] 3d6 4s2, with [Ar] standing for argon\u2019s entire census of 18. The shorthand is bookkeeping, not new physics — it hides nothing that the full string does not say, and exam answers accept either form unless the question demands the full walk. Use it to keep long configurations readable, but keep the ability to expand it instantly, because the census check — the addition against Z — only works when every occupancy is out on the table.' },
    { kind: 'para', text: 'Two elements then break the neat pattern, and honesty demands they be met head-on. Chromium, Z = 24, naively predicts 1s2 2s2 2p6 3s2 3p6 3d4 4s2; nature writes 1s2 2s2 2p6 3s2 3p6 3d5 4s1 instead, promoting one 4s electron into 3d. The prize is a half-filled d street — one electron in each of the five 3d lanes, five parallel spins, a symmetric arrangement that sits lower in energy at this school depth of explanation. Copper, Z = 29, makes the same move one step further: the naive 3d9 4s2 becomes 3d10 4s1, a completely filled d street. Both censuses balance — 18 + 5 + 1 = 24 and 18 + 10 + 1 = 29 — and neither violates Pauli or Hund; the promotions happen because the 4s and 3d energies lie so nearly equal that the symmetry gain tips the balance.' },
    { kind: 'para', text: 'How should a school course treat these exceptions? Honestly and specifically: learn chromium\u2019s 3d5 4s1 and copper\u2019s 3d10 4s1 as pinned facts, justify them with the near-degeneracy of 4s and 3d and the symmetry of half-filled and filled streets, and resist inventing a tidy algorithm that claims to predict every anomaly — there are further exceptions beyond Z = 30 that belong to a deeper course. What the n + l map guarantees is the overwhelming pattern: it gives the filling order for the vast majority of the table and flags exactly the neighbourhood — the 4s/3d border — where nature keeps its small surprises. Predict with the map; report the exceptions as measured facts.' },
    { kind: 'callout', tone: 'insight', title: 'The address book closes', text: 'One last look at the metaphor before the exercises. Bohr\u2019s orbits gave the electron a house number; the four quantum numbers give it a full postal address — postcode, street, lane, side of the bed — precise enough that no two electrons in any atom ever share one. That address system, not the orbit, is what the periodic table is printed on: element 19 behaves like element 11 because both carry a lone outer electron with the same street name s. The next lessons chart size, ionisation energy and valency by reading exactly this ledger.' },

    /* ---------- Closing ---------- */
    { kind: 'heading', text: 'What the Address Buys You' },
    { kind: 'para', text: 'The lesson\u2019s arithmetic is now all in place: shells hold 2n² electrons, subshells hold 2(2l + 1), orbitals hold 2, and the filling order runs by n + l with ties to the lower n. The shapes are in place too — s spheres, p dumbbells, d clovers — because shapes are what the numbers look like when drawn in space. And the discipline is in place: Pauli caps, Aufbau orders, Hund spreads, each on its own job. What remains is practice, and the recap below plus the exercises run the census, the rules and the exceptions until the address book opens without hesitation.' },
    { kind: 'list', items: [
      'Pauli — an orbital holds at most two electrons, spins opposed; every capacity in this lesson is this rule multiplied by an orbital count.',
      'Aufbau — the next electron enters the lowest open orbital, read by the n + l map with ties going to the lower n.',
      'Hund — within one street\u2019s equal-energy lanes, electrons fill singly first with parallel spins before any pairing begins.',
    ] },
    { kind: 'para', text: 'Keep the honest footnotes in working memory as well, because examiners probe them. The 2n² census is a ceiling, not a timetable; the ninety-per-cent boundary of an orbital drawing is a convention, not an edge; the signs of ml and ms are conventions, not measurements; and chromium and copper are measured facts, not failures of the rules. Each footnote is a small act of honesty that keeps the address book exactly as truthful as the experiments it was built from. With the metaphor, the arithmetic and the exceptions all aligned, the exercises below are simply the same story told in numbers.' },

    /* ---------- Quiz ---------- */
    { kind: 'quiz', title: 'Check Your Address Book', items: [
      {
        q: 'A shell has principal quantum number n = 3. What is the greatest number of electrons it can hold?',
        options: ['18', '8', '9', '32'],
        answer: 0,
        explain: 'Shell capacity is 2n² = 2 × 9 = 18: the three streets 3s, 3p and 3d hold 2 + 6 + 10 = 18 electrons. Option 8 forgets the d street entirely, 9 counts orbitals rather than electrons, and 32 is the capacity of n = 4, not n = 3.',
      },
      {
        q: 'By the n + l rule, which subshell fills first, and why?',
        options: ['3d, because it has the smaller n value', '3d, because n + l = 5 exceeds 4', '4s, because its n + l value of 4 is lower than 3d\u2019s value of 5', 'both fill together, since the n + l sums cannot separate them'],
        answer: 2,
        explain: 'The 4s street sums to 4 + 0 = 4 while 3d sums to 3 + 2 = 5, and the lower sum fills first — so potassium and calcium place electrons in 4s before any 3d electron arrives. The tie-break (lower n first) only decides equal sums, such as 2p and 3s both at 3.',
      },
      {
        q: 'Applying Hund\u2019s rule to nitrogen\u2019s 2p3 subshell, how many unpaired electrons does the atom carry?',
        options: ['1', '3', '5', '6'],
        answer: 1,
        explain: 'The three 2p electrons occupy the three equal-energy 2p orbitals singly, with parallel spins, before any pairing begins — so all three remain unpaired and nitrogen is paramagnetic. Option 1 ignores Hund\u2019s rule, 5 counts every 2p slot rather than the occupied ones, and 6 double-counts the subshell capacity.',
      },
      {
        q: 'Which string is copper\u2019s (Z = 29) actual ground-state configuration?',
        options: ['1s2 2s2 2p6 3s2 3p6 3d9 4s2', '1s2 2s2 2p6 3s2 3p6 3d10 4s2', '1s2 2s2 2p6 3s2 3p6 3d5 4s1', '1s2 2s2 2p6 3s2 3p6 3d10 4s1'],
        answer: 3,
        explain: 'Copper promotes one 4s electron into 3d to complete the filled 3d10 street — a symmetry gain the naive 3d9 4s2 fill misses. Option 1 carries the wrong census (it would total 30), option 0 is the naive prediction, and option 2 is chromium\u2019s half-filled pattern, not copper\u2019s filled one.',
      },
      {
        q: 'What does the Pauli exclusion principle say an orbital can hold?',
        options: ['At most two electrons, and their spins must be opposed', 'At most six electrons with any spin arrangement', 'At most two electrons, provided both spins are parallel', 'Exactly one electron, since two may never share an orbital'],
        answer: 0,
        explain: 'Pauli caps each orbital at two electrons whose ms values differ — +1/2 against −1/2, that is, opposed spins. Option 2 violates the principle because parallel spins would give the two electrons identical full addresses, and option 3 overstates the rule: sharing a lane is allowed whenever the spin sides differ.',
      },
    ] },

    /* ---------- Exercises ---------- */
    { kind: 'exercises', title: 'Worked Exercises', sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Using the shell-capacity rule, find how many electrons the shell with n = 4 can hold, and verify the whole shell census 2, 8, 18, 32.',
            solution: [
              'Split: the capacity of a shell with principal number $n$ is $2n^2$ — orbital count times Pauli\u2019s two spins.',
              'Take: for $n = 4$ the capacity is $2 \\times 4^2 = 2 \\times 16 = 32$ electrons.',
              'Check the rungs below it: $n = 1$ gives $2 \\times 1^2 = 2$; $n = 2$ gives $2 \\times 2^2 = 8$; $n = 3$ gives $2 \\times 3^2 = 18$.',
              'Now, the census 2, 8, 18, 32 is the squares 1, 4, 9, 16 each doubled — the arithmetic is honest at every rung.',
            ],
            answer: '32 electrons, completing the census 2, 8, 18, 32.',
            figures: [
              { caption: 'The shell-capacity ladder: 2n² for n = 1 to 4, drawn as the census 2, 8, 18, 32.', svg: ladderSvg },
            ],
          },
          {
            q: 'How many orbitals does a d subshell contain, and how many electrons can it hold? Verify both figures with the subshell rules.',
            solution: [
              'Split: a d subshell has $l = 2$, so its orbital count is $2l + 1$.',
              'Take: $2 \\times 2 + 1 = 5$ orbitals, and Pauli caps each at 2 electrons.',
              'Hence the capacity is $2(2l + 1) = 2 \\times 5 = 10$ electrons.',
              'Check: the same rule gives s = 2, p = 6, d = 10, f = 14 — the street census every configuration is built from.',
            ],
            answer: '5 orbitals, holding at most 10 electrons.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "Write nitrogen's ground-state configuration (Z = 7) and state how many unpaired electrons Hund's rule leaves it with.",
            solution: [
              'Split: place the 7 electrons in filling order — 1s first, then 2s, then the 2p lanes.',
              'Now, 1s takes 2 and 2s takes 2, leaving $7 - 4 = 3$ electrons for the 2p street.',
              'So, Hund\u2019s rule sends each of the three into its own 2p lane with parallel spins: $1s^2\\,2s^2\\,2p^3$.',
              'Check: the census $2 + 2 + 3 = 7 = Z$ balances, and the three singly-held lanes mean 3 unpaired electrons — hence nitrogen is paramagnetic.',
            ],
            answer: '1s2 2s2 2p3, with 3 unpaired electrons.',
          },
          {
            q: 'Write the ground-state configuration of iron (Z = 26), confirming the census reaches 26 with 4s filled before 3d.',
            solution: [
              'Split: fill in the n + l order; $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6$ is the argon core, a census of 18.',
              'Take: the next two electrons enter 4s, since its n + l of 4 beats 3d\u2019s 5 — census $18 + 2 = 20$.',
              'Now, the remaining $26 - 20 = 6$ enter the 3d street: $3d^6$ raises the census to 26.',
              'Check: $18 + 2 + 6 = 26 = Z$, and the full string reads $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6\\,3d^6\\,4s^2$ with the 4s pair in place first.',
            ],
            answer: '1s2 2s2 2p6 3s2 3p6 3d6 4s2, census 26.',
          },
        ],
      },
      {
        level: 'L5',
        questions: [
          {
            q: 'Chromium (Z = 24) breaks the naive Aufbau prediction. Predict its configuration by the plain rules, then give the observed ground state and the honest reason for the difference.',
            solution: [
              'Split: the naive fill puts 4s before 3d and packs each fully — $3d^4\\,4s^2$, census $18 + 4 + 2 = 24$.',
              'Now, nature writes $3d^5\\,4s^1$ instead: one 4s electron is promoted into 3d, giving one electron in each of the five 3d lanes.',
              'So, the half-filled street — five parallel spins, a symmetric arrangement — sits lower in energy at this school depth, and the near-equal 4s/3d energies make the promotion cheap.',
              'Check: census $18 + 5 + 1 = 24 = Z$, and neither Pauli nor Hund is broken anywhere along the walk.',
            ],
            answer: 'Naive: 3d4 4s2. Observed: 1s2 2s2 2p6 3s2 3p6 3d5 4s1, census 24.',
            figures: [
              { caption: 'Chromium\u2019s census walk: the argon core of 18, then 4s1 at 19, then 3d5 at 24 — the books land exactly on Z.', svg: crWalkSvg },
            ],
          },
          {
            q: "Write copper's ground-state configuration (Z = 29) and give the complete four-number address of its lone 4s electron.",
            solution: [
              'Split: the naive fill predicts $3d^9\\,4s^2$; nature prefers the completely filled d street.',
              'Take: copper is $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6\\,3d^{10}\\,4s^1$, census $18 + 10 + 1 = 29 = Z$.',
              'Now, the lone electron\u2019s address: $n = 4$ (postcode); $l = 0$ (an s street); $m_l = 0$ (the single s lane); $m_s = +\\tfrac{1}{2}$, spin up by the usual convention for a first occupant.',
              'Check: the four numbers $(4,\\ 0,\\ 0,\\ +\\tfrac{1}{2})$ name that electron uniquely — Pauli guarantees no other electron in copper holds the same full address.',
            ],
            answer: '1s2 2s2 2p6 3s2 3p6 3d10 4s1; the 4s electron\u2019s address is (4, 0, 0, +1/2).',
          },
        ],
      },
    ] },
  ],
}

export const lessonFchem304: Lesson = {
  id: 'fchem-isotopes-counted',
  number: '3.4',
  title: 'Isotopes Counted',
  concepts: ['Atomic number and mass number', 'Isotopes', 'Isobars and isotones', 'Weighted-average atomic masses', 'The carbon-12 mole tie', 'Why the price list shows decimals'],
  objectives: [
    'Run the Z, A, N census on real nuclei, closing every count through $N = A - Z$.',
    'Explain why atomic masses carry decimals as honest weighted averages of isotope families.',
    'Walk the chlorine, carbon and oxygen ladders at both school and precise registers without mixing them.',
    'Tie the isotope picture back to the chapter 2 mole ledger through the exact carbon-12 definition.'
  ],
  prerequisites: ['fchem-model-ladder', 'fchem-mole-ledger'],
  sources: ['ncert-class9-atoms-molecules', 'ncert-class11-chem-u2'],
  blocks: [
    { kind: 'heading', text: 'The price list that prints decimals' },
    { kind: 'para', text: 'Open any periodic table and look at the mass column. Sodium sits near a clean 23, but chlorine prints 35.5, carbon prints 12.011, and oxygen prints 16.00 with two trailing zeros that look almost deliberate. Nothing on that page is broken. The decimals are the subject of this lesson, and by the end of it every digit in that column will trace back to a counted nucleus and an honest weighted average. The table is not rounding lazily; it is reporting family data.' },
    { kind: 'para', text: 'The column looks authoritative, and it is — but it is also a summary, and a summary hides a story. Behind every entry stands a crowd of nuclei that are not identical twins but near-twins: same element, slightly different mass. The printed number is the average weight of that family, weighted by how often each member occurs. Read it carelessly and you might think every chlorine atom weighs 35.5 units; read it correctly and you know that a natural sample mixes two chlorine weights in a three-to-one ratio, and 35.5 is the honest compromise. This lesson teaches the correct reading, from the nucleus outward.' },
    { kind: 'para', text: 'Chapter 2 built the mole ledger: we weighed elements by the mole and used $6.022 \\times 10^{23}$ as the counting number without ever asking where the masses in the ledger came from. This lesson goes one floor down. The mass of one mole is the mass of an enormous crowd of atoms, and the atoms in that crowd are not all identical — they are a small family of heavier and lighter twins. The decimals in the price list are the average weight of the twins, and each average can be rebuilt from exactly two ingredients: a census of each nucleus, and the share of each twin in the crowd.' },
    { kind: 'para', text: 'The plan is a walk, not a leap. First we fix the census grammar — Z, A and N — that names every nucleus exactly. Then we meet isotopes, the twins themselves, through the named hydrogen family and the carbon family. Then the weighted average is built twice for chlorine, once at school depth and once at laboratory precision, and both ladders stay side by side on the page. Carbon and oxygen get their own walks, isobars and isotones extend the vocabulary, and the final stop closes the loop with the mole definition itself. Keep a pencil ready: every ladder in this lesson closes in three short steps.' },
    { kind: 'callout', tone: 'insight', title: 'What changes after this lesson', text: 'After this lesson the periodic table stops being a list of single weights and becomes a summary of family averages. When chapter 2 said that 1 mol of chlorine weighs about 35.5 g, that sentence was using the price list; now you can rebuild the 35.5 from the nuclei that make it, and you can say precisely how the more careful 35.45 differs from it.' },
    { kind: 'para', text: 'Two chapters stand behind this one. The model-ladder lesson fixed the picture of the atom — a dense nucleus holding the protons and neutrons, electrons occupying the space around it — and the mole ledger taught us to weigh matter by counting crowds. This lesson sits exactly between them: it reads the nucleus with the census grammar, and it explains the masses the ledger used. Where chapter 2 asked how much a mole weighs, this lesson asks why that number carries a decimal — and answers it by counting the nucleus itself.' },

    { kind: 'heading', text: 'Z, A, N: the census grammar' },
    { kind: 'para', text: 'Every nucleus is fully described by three counted numbers. The atomic number Z counts protons and acts as the identity card of the element: an atom with Z = 1 is hydrogen, an atom with Z = 79 is gold, and no two elements share the same Z. The mass number A counts nucleons — the protons and neutrons together — because both of them sit in the nucleus and both carry nearly the same mass. The neutron number N counts the neutrons alone, the quietest member of the trio and the one the periodic table never prints.' },
    { kind: 'para', text: 'The three numbers are locked together by one subtraction. Since A counts protons plus neutrons and Z counts the protons, the neutrons are whatever remains: $N = A - Z$. Isotope names written like carbon-14 read the mass number straight off the label, so the name carries A and the element name carries Z, and N is always one subtraction away. That subtraction is the single most used line of this chapter; every census we run, from hydrogen to uranium, will close through it and then verify itself by adding back.' },
    { kind: 'equation', latex: 'N = A - Z', note: 'The census grammar: mass number minus atomic number leaves the neutron count.' },
    { kind: 'para', text: 'One habit keeps the grammar honest: always close the census by adding back. Subtract to find N, then verify Z + N = A before trusting the card. The habit costs one line of arithmetic and catches every transcription slip — a swapped digit, a missed neutron, a name misread as a proton count. Professional chemistry works the same way: no census is reported until the two independent paths to A agree. We will run the check on every nucleus in this lesson, from the barest hydrogen to the heavy uranium nucleus.' },
    { kind: 'para', text: 'Run the grammar on the gold atom we first census in the model-ladder lesson. Gold carries $Z = 79$ protons and $A = 197$ nucleons in total, so $N = A - Z = 197 - 79 = 118$: the gold nucleus holds 118 neutrons. The check is the whole point of writing the line — 79 + 118 = 197, so the nucleon bookkeeping closes exactly. One subtraction, one verification, and the nucleus is completely specified. The figure below walks that subtraction as a three-step ladder, and the same three steps will run for every nuclide in this lesson.' },
    { kind: 'figure', caption: 'The census ladder for gold: start from A = 197, remove the Z = 79 protons, and N = 118 neutrons remain.', svg: figD_GoldLadder },
    { kind: 'para', text: 'The grammar also explains why the table needs all three numbers. Z alone says which element the atom is, but it says nothing about how heavy the nucleus is. A says how many nucleons the nucleus holds, but many completely different nuclei can share the same A, as we will see when calcium-40 and argon-40 appear later in the lesson. Only the pair Z and N — or equivalently Z and A — pins down one exact nuclear species. Chemists call such a species a nuclide, and the census is how a nuclide is named without ambiguity.' },
    { kind: 'callout', tone: 'definition', title: 'The three questions every census answers', text: 'Before any isotope arithmetic, a nucleus must answer three questions. Which element is it? Read Z. How heavy is it? Read A. How are the nucleons split? Subtract: $N = A - Z$. The answers form the census card, and every later idea in this chapter — isotopes, isobars, weighted averages, the mole tie — is written on census cards.' },
    { kind: 'terms', items: [
      { term: 'Atomic number (Z)', def: 'The count of protons in a nucleus. It fixes the identity of the element and the seat in the periodic table; every atom of an element shares it.' },
      { term: 'Mass number (A)', def: 'The count of nucleons, protons plus neutrons together. It appears in isotope names such as carbon-14 and drives the census subtraction.' },
      { term: 'Neutron number (N)', def: 'The count of neutrons, recovered as $N = A - Z$. It is the column in which atoms of one element differ from each other.' },
      { term: 'Nuclide', def: 'One exact nuclear species, named completely by its census card — for instance the gold nuclide with Z = 79 and A = 197.' }
    ] },
    { kind: 'table', caption: 'A first census table, built only from nuclei this chapter pins', head: ['Nuclide', 'Z (protons)', 'N (neutrons)', 'A (nucleons)'], rows: [
      ['hydrogen-1', '1', '0', '1'],
      ['carbon-14', '6', '8', '14'],
      ['gold-197', '79', '118', '197'],
      ['uranium-238', '92', '146', '238']
    ] },
    { kind: 'para', text: 'Reading the table above is itself a small lesson in scale. Hydrogen-1 is the only nuclide in it with an empty neutron column; carbon-14 balances six protons against eight neutrons; and the heavy entries show neutrons pulling ahead of protons. Yet the grammar treats them all identically — the name gives A, the element gives Z, one subtraction gives N, one addition verifies. A rule that spans a factor of two hundred in nucleon count without modification is a rule worth memorizing.' },
    { kind: 'callout', tone: 'warn', title: 'Do not read A as a weight in grams', text: 'The mass number is a count of nucleons, not a mass in grams. It tracks the mass of one nucleus closely, but the price list speaks in grams per mole of a whole isotope family, and the bridge between the count A and the printed decimal is the weighted average built later in this lesson. Keep the two ideas in separate pockets.' },

    { kind: 'heading', text: 'Isotopes: same Z, different N' },
    { kind: 'para', text: 'Here is the discovery that makes decimals necessary. Take one element, so Z is fixed. The protons cannot change without changing the element itself, but the neutrons are a separate census column, and nuclei of the same element can carry different neutron counts. Atoms with the same Z but different N — and therefore different A — are called isotopes. They are chemically the same element, because chemistry is governed by the electrons and the electrons track Z, but they are physically different nuclei with different masses.' },
    { kind: 'para', text: 'The definition is worth stating with care, because two near-misses confuse it. Isotopes are not different elements — they share Z, so they sit in the same seat of the periodic table and carry the same chemistry. And isotopes are not different states — no ordinary reaction rearranges a nucleus by adding neutrons; the neutron count is fixed at the birth of the nucleus. An isotope is simply one member of the family of nuclei that an element supports, each member named by its mass number and distinguished from its siblings only by the neutron column.' },
    { kind: 'para', text: 'Hydrogen gives the family its named celebrities, and the census panel below lays all three out in one picture. Protium carries 1 proton and 0 neutrons, so $A = 1 + 0 = 1$. Deuterium carries 1 proton and 1 neutron, so $A = 1 + 1 = 2$. Tritium carries 1 proton and 2 neutrons, so $A = 1 + 2 = 3$. No other element displays its isotopes so dramatically, because adding one neutron to a nucleus that holds only one proton nearly doubles the mass; for heavy elements the twins differ by only a small percentage. The proton column never moves; that is what makes all three hydrogen.' },
    { kind: 'figure', caption: 'The hydrogen census panel: all three isotopes hold Z = 1, and only the neutron column climbs from 0 to 1 to 2.', svg: figD_Hcensus },
    { kind: 'para', text: 'The panel shows the isotope pattern in its purest form, and the same pattern runs through every element of the table, including the carbon that anchors the mole. The image below shows the idea as three identical atoms in cut-away: the outer shells and the overall size read the same from the outside, while the inner bead rings differ from nucleus to nucleus. The picture carries the structure of the family; the exact counts stay here in the text and in the census panel, where they can actually be checked.' },
    { kind: 'image', src: '/figures/foundation-chemistry/fchem-3-4-isotopes.webp', alt: 'Three identical silver atoms shown in cut-away, each with a different pattern of inner bead rings around the central core', caption: 'Three isotopes drawn as identical atoms in cut-away: the outer structure matches, the inner bead rings differ — the counts live in the census table, never in the picture.' },
    { kind: 'para', text: 'The cut-away view earns its place in one more way: it separates what the eye can check from what only the census can check. From outside, the three atoms are indistinguishable — same size, same shells, same place in the table. Only the census, or a genuinely nuclear measurement, reveals which member of the family an atom belongs to. That is why every count in this lesson lives in tables and ladders rather than in pictures: pictures assert structure, and the counts behind the structure must be verifiable arithmetic.' },
    { kind: 'para', text: 'Carbon follows the same script one row down. Carbon carries $Z = 6$, so carbon-12 is the nuclide with $N = 12 - 6 = 6$ neutrons; carbon-13 stretches the neutron count to 7; and carbon-14 holds 6 protons and 8 neutrons, which the census confirms as $6 + 8 = 14$. The element stays carbon through all three, because the proton count never moves. When the mole tie closes at the end of this lesson, it will be the carbon-12 member of this family that carries the definition, and you should already see why: it is the lightest and most famous of the carbon twins.' },
    { kind: 'para', text: 'Heavy nuclei carry big censuses. Uranium-238 announces $A = 238$ in its name and carries $Z = 92$ protons, so the grammar gives $N = 238 - 92 = 146$ neutrons. One element, one isotope, and the arithmetic closes: 92 + 146 = 238. Notice how the neutron count outgrows the proton count in heavy nuclei — 146 against 92 — and the census grammar captures that drift without any new machinery. The grammar is not a model of the nucleus; it is bookkeeping, and bookkeeping is exactly what makes the next section possible.' },
    { kind: 'para', text: 'Why does chemistry barely notice the twins while the price list notices them constantly? Chemistry is played by electrons, and in a neutral atom the electron count equals the proton count Z — identical across the family, so the twins react alike and bond alike. But weighing is played by nuclei, and the nuclei differ in mass. That division of labor — electrons decide behavior, nuclei decide weight — is why isotopes stayed invisible to early chemistry, and why the mass column of the table is where the family structure finally shows.' },
    { kind: 'callout', tone: 'historical', title: 'How the twins got their name', text: 'The word isotope means same place: isotopes of an element occupy the same place in the periodic table, because Z, not A, decides the seat. The name encodes the central lesson of this section — the table is organized by proton count, and the twins differ only in the neutron column that the table never prints.' },

    { kind: 'heading', text: 'The weighted average: the chloride walk at two depths' },
    { kind: 'para', text: 'Now the decimals can be attacked head-on. A natural sample of chlorine is not one nucleus repeated billions of times; it is a mixture. Roughly three quarters of the atoms are chlorine-35 and one quarter are chlorine-37, where 35 and 37 are the mass numbers A of the two isotopes. A mole of chlorine therefore weighs neither 35 g nor 37 g but something in between, tilted toward the majority isotope. The price list averages the family, and the averaging rule is a weighted average: multiply each isotope mass by its share of the crowd, then add the pieces.' },
    { kind: 'equation', latex: '\\bar{A} = f_1 A_1 + f_2 A_2', note: 'The weighted-average rule: each isotope mass A times its abundance fraction f, summed over the whole family.' },
    { kind: 'para', text: 'The word weighted deserves attention, because it is what separates an average from a guess. If the two chlorine isotopes appeared equally often, the average would sit midway at 36; because chlorine-35 appears three times as often, the average is pulled three quarters of the way toward 35. The abundance fractions are the weights, and they must sum to exactly 1 so that the whole crowd is accounted for. Every ladder in this lesson begins with that check — convert the shares to fractions, confirm they close to 1, and only then multiply.' },
    { kind: 'para', text: 'The school register runs that rule with rounded inputs. It takes the isotope masses to be the mass numbers 35 and 37, and it takes the shares to be the tidy fractions 0.75 and 0.25. The derivation below walks the three steps — split, take, check — and the walk lands on exactly 35.5, the value school books print for chlorine. Nothing here is approximate in spirit: inside the school register, the answer 35.5 is exact, because the register declared its rounding before computing.' },
    { kind: 'derivation', title: 'The school chloride ladder, walked step by step', statement: 'The school register claims chlorine averages 35.5 from a 75/25 mix of the two chlorine isotopes, and the claim can be rebuilt from the rule alone.', steps: [
      { label: 'Split', formula: 'f_1 = 0.75, \\quad f_2 = 0.25', explanation: 'Three of every four chlorine atoms are chlorine-35 and one in four is chlorine-37, so the fractions are 0.75 and 0.25, and they sum to $0.75 + 0.25 = 1$.' },
      { label: 'Take', formula: '\\bar{A} = 35 \\times 0.75 + 37 \\times 0.25', explanation: 'Multiply each isotope mass by its fraction. The two pieces are $35 \\times 0.75 = 26.25$ and $37 \\times 0.25 = 9.25$.' },
      { label: 'Check', formula: '\\bar{A} = 26.25 + 9.25 = 35.5', explanation: 'The pieces sum to exactly 35.5, and the fraction check $0.75 + 0.25 = 1$ confirms that no member of the family was dropped from the average.' }
    ], result: 'School register: the weighted average of the chlorine pair is exactly 35.5.' },
    { kind: 'para', text: 'The school register is not a toy; it is the register in which most classroom and exam arithmetic lives, and it deserves respect for its transparency. The inputs are small integers and tidy fractions, every product can be checked mentally, and the answer 35.5 repeats exactly in book after book because the rounding rules are declared up front. When a later register refines the inputs, it refines the answer by the same amount and in the same direction — 35.5 becomes 35.45 — so the registers agree on the story even when they differ in the last decimal.' },
    { kind: 'para', text: 'The see-saw in the figure below is the same computation drawn as a balance. The chlorine-35 crowd of 75 percent sits at mass 35 on the left arm, the chlorine-37 quarter sits at 37 on the right arm, and the balance point settles at 35.5 — much closer to 35 than to 37, exactly as a 75/25 tilt demands. Beside the school mark, the figure also shows the precise ladder landing at 35.45, and the two marks together tell the two-register story at a single glance: same see-saw, different rounding habits.' },
    { kind: 'figure', caption: 'The chloride see-saw: the 75/25 weighting balances the school ladder at exactly 35.5, while the precise ladder lands beside it at 35.45.', svg: figD_Seesaw },
    { kind: 'para', text: 'The precise register repeats the identical walk with measured inputs instead of rounded ones. The isotope masses are measured rather than taken to be A: chlorine-35 weighs 34.96885 units and chlorine-37 weighs 36.96590 units on the same scale. The abundances are measured too: 0.7576 and 0.2424, which still sum to exactly 1.0000. The derivation below runs the same three steps with this richer data, and the ladder lands at 35.453, which the printed table rounds to 35.45 — the value you will actually see in the mass column.' },
    { kind: 'derivation', title: 'The precise chlorine ladder, same walk with measured data', statement: 'The laboratory register uses measured isotope masses and measured abundances, rounding only at the very end.', steps: [
      { label: 'Split', formula: 'f_1 = 0.7576, \\quad f_2 = 0.2424', explanation: 'The measured abundances of the two chlorine isotopes, and they close the fraction check at $0.7576 + 0.2424 = 1.0000$.' },
      { label: 'Take', formula: '\\bar{A} = 34.96885 \\times 0.7576 + 36.96590 \\times 0.2424', explanation: 'Each isotope carries its own measured mass, not the rounded school integer. The two products are 26.4924 and 8.9605.' },
      { label: 'Check', formula: '\\bar{A} = 26.4924 + 8.9605 = 35.453 \\approx 35.45', explanation: 'The precise ladder lands at 35.453, which the printed table rounds to 35.45. The school ladder rounded first and computed; this ladder computed and rounded last.' }
    ], result: 'Precise register: 35.453, printed as 35.45 — the table value a careful measurement defends.' },
    { kind: 'para', text: 'A quick sanity rule guards every ladder: a weighted average of a family can never fall below the lightest member or rise above the heaviest. Chlorine lands between 35 and 37, carbon between 12 and 13.00335, oxygen between 15.9949 and 17.9992. If a computed average strays outside the family range, a share was mishandled — a fraction left as a percentage, a weight applied to the wrong isotope, or a family member dropped entirely. The range check costs one glance and catches nearly every weighted-average mistake.' },
    { kind: 'callout', tone: 'insight', title: 'Two registers, both honest', text: 'The school 35.5 and the precise 35.45 are not a right answer and a wrong answer. The school ladder rounds the masses to whole numbers and the abundances to tidy fractions first, then computes exactly inside those rules; the precise ladder computes with measured values and rounds only at the end. Each register is honest within its own rounding rules, and this lesson will always say which register it is walking.' },
    { kind: 'para', text: 'Which register should you use? The school register, whenever a problem offers school numbers — 35, 37, 75 percent, 25 percent — because then 35.5 is the intended exact answer. The precise register, whenever a printed table value like 35.45 must be rebuilt or checked. What you should never do is mix the two ladders in one line: taking rounded masses with measured fractions, or rounding in the middle of the walk, produces a number that belongs to neither register and defends nothing. Rounding honestly means choosing the register first and staying inside it.' },
    { kind: 'callout', tone: 'warn', title: 'Percent versus fraction: the classic slip', text: 'Abundances arrive as percentages — 75 percent, 98.93 percent, 99.757 percent — but the ladder consumes fractions: 0.75, 0.9893, 0.99757. Divide by 100 before multiplying, and let the fraction check expose any slip: 75 + 25 closes to 100 as percentages and to 1 as fractions, and only the fraction form belongs inside the weighted average.' },

    { kind: 'heading', text: 'More ladders: carbon to 12.011, oxygen to 16.00' },
    { kind: 'para', text: 'The chlorine walk is the template, and the whole price list is filled in by repeating it. Carbon prints 12.011, and that value comes from a two-isotope ladder: carbon-12 at 98.93 percent with mass 12, and carbon-13 at 1.07 percent with measured mass 13.00335. The derivation below walks it, and the fractions close the check perfectly because $0.9893 + 0.0107 = 1$. Carbon is the same story as chlorine with a much more lopsided crowd — the lighter twin dominates even more strongly than chlorine-35 does.' },
    { kind: 'derivation', title: 'The carbon ladder to the printed 12.011', statement: 'Natural carbon is 98.93 percent carbon-12 and 1.07 percent carbon-13, and the printed mass 12.011 is the weighted average of that pair.', steps: [
      { label: 'Split', formula: 'f_1 = 0.9893, \\quad f_2 = 0.0107', explanation: 'The two carbon isotopes carry the whole family between them, and the fraction check closes: $0.9893 + 0.0107 = 1$.' },
      { label: 'Take', formula: '\\bar{A} = 12 \\times 0.9893 + 13.00335 \\times 0.0107', explanation: 'The two products are $12 \\times 0.9893 = 11.8716$ and $13.00335 \\times 0.0107 = 0.139136$.' },
      { label: 'Check', formula: '\\bar{A} = 11.8716 + 0.139136 = 12.010736 \\approx 12.0107', explanation: 'The sum rounds to 12.0107, and the table prints the same value to three decimals as 12.011 — the price-list entry this ladder defends.' }
    ], result: 'Carbon prints 12.011, and the ladder rebuilds it as 12.010736 before rounding.' },
    { kind: 'para', text: 'Notice where that decimal comes from. Carbon is 98.93 percent carbon-12, so the average sits just above 12, and the size of the lift — about 0.011 — is set entirely by the one percent of heavier twins. If natural carbon were pure carbon-12, the price list would print exactly 12 with no decimal at all; the decimal is the fingerprint of the 1.07 percent of carbon-13. Read this way, every decimal in the mass column is a census report in disguise, telling you how much heavier twin the family carries.' },
    { kind: 'para', text: 'Compare the three families now sitting on the page, and the pattern deepens. Chlorine splits into a 75/25 pair, so its decimal is large — the school register moves from 35 all the way to 35.5. Carbon splits into a 99-to-1 pair, so its decimal is small — about 0.011. Oxygen is dominated by one isotope at 99.757 percent, so its printed 16.00 differs from the main mass 15.9949 by only a rounding step. The size of the decimal measures how mixed the family is: a big decimal means a genuine blend, a small one means a barely disturbed majority.' },
    { kind: 'para', text: 'Oxygen prints 16.00, and its ladder has three rungs because oxygen ships three isotopes: oxygen-16 at 99.757 percent with mass 15.9949, oxygen-17 at 0.038 percent with mass 16.9991, and oxygen-18 at 0.205 percent with mass 17.9992. The three fractions still close the check: $0.99757 + 0.00038 + 0.00205 = 1.00000$. The rule does not care how many rungs the ladder has — multiply each mass by its fraction and add, three times instead of twice, and the average falls out the same way.' },
    { kind: 'derivation', title: 'The oxygen ladder to the printed 16.00', statement: 'Natural oxygen mixes three isotopes, and their weighted average lands at 15.9994, printed as 16.00.', steps: [
      { label: 'Split', formula: 'f_1 = 0.99757, \\quad f_2 = 0.00038, \\quad f_3 = 0.00205', explanation: 'The three oxygen isotopes take shares that sum to exactly 1.00000, so the family is complete and no rung is missing.' },
      { label: 'Take', formula: '\\bar{A} = 15.9949 \\times 0.99757 + 16.9991 \\times 0.00038 + 17.9992 \\times 0.00205', explanation: 'The three products are 15.9560, 0.0065 and 0.0369 — the middle rung is almost invisible, which is what a 0.038 percent share should look like.' },
      { label: 'Check', formula: '\\bar{A} = 15.9560 + 0.0065 + 0.0369 = 15.9994 \\approx 16.00', explanation: 'The sum 15.9994 rounds to 16.00 at the precision the table declares. The trailing zeros are a rounding statement, not a claim that the ladder gave exactly 16.' }
    ], result: 'Oxygen prints 16.00, rebuilt from the three-rung ladder as 15.9994.' },
    { kind: 'para', text: 'Oxygen also shows why trailing zeros deserve respect. The printed 16.00 does not say the ladder landed on exactly 16; it says the ladder landed on 15.9994 and the table keeps two decimal places. The zeros carry real information about how the register rounds, exactly like the 35.45 that closes the chlorine ladder. A price list is a report with a declared precision, and once you can rebuild two or three entries yourself, you can read the declaration instead of guessing at it.' },
    { kind: 'para', text: 'The ladders also explain why no price-list entry is ever labeled with an isotope name. The table does not sell chlorine-35 or chlorine-37; it sells chlorine as nature mixes it. A sample you weigh in the laboratory contains the natural blend, so the ledger must quote the blend average. A special sample enriched in one isotope would shift the average — the ladder lets you compute the new price from the new shares — but that is chemistry beyond the table. The printed decimal is a statement about the natural mixture, and the natural mixture is what the mole ledger weighed in chapter 2.' },
    { kind: 'callout', tone: 'exam', title: 'Exam-style ladder questions', text: 'Exam-style weighted-average questions hand you the isotope masses and the fractional abundances and ask for the average. The three-step walk — convert percentages to fractions, multiply each mass by its fraction, add and round the way the table does — always closes. Run the fraction check first: if the fractions do not sum to 1, an isotope of the family is missing from the data, and the walk must not start.' },

    { kind: 'heading', text: 'Isobars and isotones: the sibling vocabulary' },
    { kind: 'para', text: 'Two more words finish the family tree, and both are census words. Isobars are nuclei of different elements that share the same mass number A — same A, different Z. Isotones are nuclei that share the same neutron number N — same N, different Z. The roots keep the definitions straight: the bar in isobar is the old Greek word for weight, so isobars are equal-weight nuclei of different elements, and isotones are the nuclei that have tuned their neutron columns to the same count. Both words describe relationships the census grammar exposes in one line.' },
    { kind: 'para', text: 'The pinned pair for isobars is calcium-40 and argon-40. Calcium-40 carries $Z = 20$, so its census gives $N = 40 - 20 = 20$: twenty protons and twenty neutrons, and $20 + 20 = 40$ nucleons in all. Argon-40 carries $Z = 18$, so its census gives $N = 40 - 18 = 22$: eighteen protons and twenty-two neutrons, and $18 + 22 = 40$ nucleons in all. Both nuclei hold exactly 40 nucleons, and that shared total is what makes them isobars. What separates them is Z — twenty protons make calcium, eighteen make argon, and the proton count alone decides which box of the periodic table each atom occupies.' },
    { kind: 'figure', caption: 'The isobar pair: calcium-40 and argon-40 reach the same mass number 40 by different Z and N routes.', svg: figD_Isobars },
    { kind: 'para', text: 'The isobar pair is also the cleanest proof that A alone never identifies an element. If you met a nucleus with $A = 40$ and nothing else, the census could not tell you whether it is calcium or argon; you must ask for Z or for N before the nuclide is named. That is why this lesson insists on the full three-number card. Chemists identify by Z, weigh by A, and only the completed census names a nucleus exactly. An isotope question and an isobar question differ only in which column the two nuclei share, so run the census first and let the shared column decide the word.' },
    { kind: 'para', text: 'The census distinguishes the sibling words without any new machinery, and it is worth rehearsing the drill once in prose. Given two nuclei, write both census cards. If the Z column matches and the N column differs, they are isotopes of one element. If the A column matches while Z differs, they are isobars. If the N column matches while Z differs, they are isotones. Three words, three shared columns — the vocabulary of this whole section is a routing table over the census card, and the census card is the only tool it needs.' },
    { kind: 'callout', tone: 'warn', title: 'Isotope or isobar: check the Z column first', text: 'Isotopes share Z and differ in N and therefore in A; isobars share A and differ in Z (and usually in N too). Chlorine-35 and chlorine-37 are isotopes of one element; calcium-40 and argon-40 are isobars of two different elements. When an exam-style question offers both words as options, run the census, find the shared column, and let that decide — never guess from the sound of the words.' },
    { kind: 'callout', tone: 'exam', title: 'Reading isobar questions calmly', text: 'Exam-style isobar questions usually give Z for each atom and the shared A, then ask for the relationship. The safe order is always the same: compute each N by subtraction, verify each Z + N closes to A, and only then name the pair. Isobars share A but not Z, so any option claiming calcium-40 and argon-40 are one element is wrong on the census alone.' },
    { kind: 'terms', items: [
      { term: 'Isotope', def: 'Nuclei with the same Z but different N and A: same element, different neutron count. Protium, deuterium and tritium are the named example.' },
      { term: 'Isobar', def: 'Nuclei with the same A but different Z: same mass number, different elements. Calcium-40 (Z = 20, N = 20) and argon-40 (Z = 18, N = 22) are the pinned pair.' },
      { term: 'Isotone', def: 'Nuclei with the same N but different Z: same neutron count, different elements. A census word, read straight off the N column.' }
    ] },

    { kind: 'heading', text: 'The mole tie: the definition closes the loop' },
    { kind: 'para', text: 'One loose thread from chapter 2 still dangles, and this is where it gets tied. The mole ledger used $6.022 \\times 10^{23}$ atoms per mole and weighed 1 mol of carbon as exactly 12 g, without saying what made those numbers respectable. Both statements resolve together, because the mole is defined through a single named nuclide. By definition, 1 mol of carbon-12 weighs exactly 12 g — not approximately, exactly — and $6.022 \\times 10^{23}$ is the number of carbon-12 atoms in that exact 12 g sample. Chapter 2 used the number as a counting tool; chapter 3 has now explained what the counter was counting: nuclei of one chosen isotope, each with Z = 6 and N = 6.' },
    { kind: 'para', text: 'The definition also explains why carbon-12 and not carbon-13 or the 12.011 average anchors the mole. An average would drag measurement into the definition, because weighted averages shift slightly whenever abundance measurements improve, and a definition cannot be allowed to drift. A single nuclide is a countable, definable object: carbon-12 carries Z = 6 and N = 6, hence A = 12, and the definition can pin 12 g to it permanently. The price-list value 12.011 then becomes a derived quantity — the honest weighted average of the natural carbon family, sitting just above the exact 12 of the pure anchor isotope, and the carbon ladder of the previous section is precisely how the lift from 12 to 12.011 is computed.' },
    { kind: 'para', text: 'The word exactly does heavy lifting in the definition, and it is worth dwelling on. Measurements can always be refined, but definitions are chosen, not measured: picking carbon-12 and declaring 1 mol of it to be 12 g makes that equality true by fiat, forever, independent of any apparatus. Every other mass on the table is then measured against that fixed anchor, which is why the price list is really a table of ratios to carbon-12 rather than raw weights. The ladder values — 12.011, 35.45, 16.00 — all inherit their meaning from the one exact sentence: 1 mol of carbon-12 is exactly 12 g.' },
    { kind: 'para', text: 'Now re-read the chapter 2 price list with isotope eyes, and it becomes a different document. The entry 1 mol of chlorine at about 35.5 g is the school register of this lesson; the precise register prints 35.45. The entry 1 mol of carbon at about 12.01 g is the carbon ladder. The mole ledger never lied — it was reporting weighted family averages all along, rounded to whatever precision each register declares. That is the honesty sentence the two chapters share: chapter 2 counted the crowd, and chapter 3 explains the decimals the crowd produces.' },
    { kind: 'para', text: 'Notice what the tie does to the chapter 2 counting number. $6.022 \\times 10^{23}$ atoms now has a home: it is the size of the crowd that 12 g of pure carbon-12 contains, fixed by the definition itself. When chapter 2 counted moles of any substance with that number, it was borrowing the carbon-12 crowd as a universal unit of amount. The borrowing was legitimate precisely because the anchor nuclide is a single, definable species — and the census grammar now tells you exactly which species it is: Z = 6, N = 6, A = 12.' },
    { kind: 'para', text: 'The loop now closes cleanly, and it is worth saying the whole chain in one breath. The census grammar names nuclei with Z, A and N. Isotopes are the same-Z families the grammar exposes, from the three hydrogens to the carbon twins. Weighted averages turn family data into the decimals of the price list, at both the school and the precise register. And the mole definition chooses one member of one family — carbon-12 — to carry the exact 12 g that ties counting to weighing. Every number on the periodic table now traces back to counted protons and neutrons, and every arithmetic claim in this lesson can be re-derived from the census in a single line.' },
    { kind: 'callout', tone: 'insight', title: 'What to carry forward', text: 'Carry three sentences into the rest of the chapter. One: $N = A - Z$ runs every census, and the add-back check proves it. Two: the price list prints weighted averages, so a decimal there is family data, not noise. Three: 1 mol of carbon-12 is exactly 12 g by definition, and $6.022 \\times 10^{23}$ atoms of that nuclide fill it — the chapter 2 counter with its definition finally attached.' },
    { kind: 'para', text: 'One habit carries the lesson forward: whenever a mass appears in any later chapter, ask which register produced it and which ladder would rebuild it. School problems will quote 35.5; precise work will quote 35.45; both are chlorine, both are honest, and neither is a typo. The reflex of rebuilding a decimal from a census and a set of shares turns the periodic table from a page to be memorized into an argument to be checked — which is exactly the habit this chapter has been building since the model-ladder lesson opened it.' },

    { kind: 'quiz', items: [
      { q: 'An atom of some element carries Z = 17 and A = 35. How many neutrons does its nucleus hold?',
        options: ['35', '52', '18', '17'],
        answer: 2,
        explain: 'The census grammar gives N = A − Z = 35 − 17 = 18. The value 35 counts all nucleons, 52 adds instead of subtracting (35 + 17), and 17 is the proton count that identifies the element, not the neutron count.' },
      { q: 'Protium, deuterium and tritium all carry Z = 1. In which census column do the three atoms differ?',
        options: ['proton count', 'neutron count', 'electron count', 'they differ in none'],
        answer: 1,
        explain: 'All three are hydrogen, so each carries Z = 1 proton, and the electrons track Z in a neutral atom. The family differs only in N, which runs 0, 1, 2 across protium, deuterium and tritium — the same Z with different N is exactly the isotope pattern.' },
      { q: 'Chlorine-35 and chlorine-37 both carry Z = 17. The two atoms are best described as…',
        options: ['isotopes of one element', 'isobars of two elements', 'isotones of one element', 'different elements'],
        answer: 0,
        explain: 'Same Z with different N, and therefore different A, is the isotope pattern; isobars would share A across different elements, and different elements would need different Z. Chlorine-35 and chlorine-37 are one element in two weights.' },
      { q: 'Using the school register inputs 35 × 0.75 + 37 × 0.25, the weighted average of the chlorine pair comes to…',
        options: ['34.5', '36.0', '35.0', '35.5'],
        answer: 3,
        explain: 'The school ladder gives 26.25 + 9.25 = 35.5 exactly. The value 36.0 would need more weight on chlorine-37, 34.5 sits below both isotope masses, and 35.0 ignores the chlorine-37 quarter entirely. The precise register later lands at 35.45, and both registers are honest.' },
      { q: 'The mole definition anchors one exact mass to one chosen nuclide. Which atom is the anchor?',
        options: ['oxygen-16', 'hydrogen-1', 'carbon-12', 'uranium-238'],
        answer: 2,
        explain: 'By definition, 1 mol of carbon-12 weighs exactly 12 g, which ties the counting unit of chapter 2 to one named nuclide with Z = 6 and N = 6. Oxygen-16, hydrogen-1 and uranium-238 are not the defining nuclide, so only carbon-12 anchors the mole.' }
    ] },

    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Run the full census on uranium-238. The nucleus carries Z = 92 protons, and the name announces the mass number. Report A, N and the proton-plus-neutron total, and show the census closing.',
          solution: [
            'Split: the census grammar names three quantities — Z counts protons, A counts nucleons, and N counts neutrons, recovered by $N = A - Z$.',
            'Take: the name uranium-238 announces $A = 238$, and the lesson pins $Z = 92$, so the subtraction reads $N = 238 - 92$.',
            'Now: $238 - 92 = 146$, so the nucleus holds 146 neutrons alongside its 92 protons.',
            'Check: $92 + 146 = 238 = A$, so the nucleon bookkeeping closes exactly, and the census card reads Z = 92, N = 146, A = 238.'
          ],
          answer: 'A = 238, Z = 92, N = 146 — the 238 nucleons split into 92 protons and 146 neutrons, and 92 + 146 closes the census.' },
        { q: 'Carbon-14 carries 6 protons and 8 neutrons in its nucleus. Report Z, N and A, state which number the name announces, and verify the census.',
          solution: [
            'Split: the name carbon-14 announces the mass number, so $A = 14$ is read straight from the label without any arithmetic.',
            'Take: the nucleus holds 6 protons, so $Z = 6$, and 8 neutrons, so $N = 8$.',
            'Check: $Z + N = 6 + 8 = 14 = A$, so the census closes, and the proton count also confirms the atom is genuinely carbon.',
            'Hence: carbon-14 is the nuclide with Z = 6, N = 8, A = 14 — same Z as carbon-12, one isotope seat apart in the neutron column.'
          ],
          answer: 'Z = 6, N = 8, A = 14; the 14 in the name is the nucleon count, and 6 + 8 verifies it.' }
      ] },
      { level: 'L3', questions: [
        { q: 'A school register prices chlorine from a 75/25 mix of chlorine-35 and chlorine-37. Walk the weighted average 35 × 0.75 + 37 × 0.25 step by step and report the register value.',
          solution: [
            'Split: 75 percent is the fraction $0.75$ on chlorine-35 and 25 percent is $0.25$ on chlorine-37, and the fraction check closes: $0.75 + 0.25 = 1$.',
            'Take: $35 \\times 0.75 = 26.25$ and $37 \\times 0.25 = 9.25$, so the ladder reads $26.25 + 9.25$.',
            'Now: $26.25 + 9.25 = 35.5$ exactly — inside the school register this is an exact answer, not a rounded one.',
            'Check: the result sits between 35 and 37 and much closer to 35, which is exactly what a 75/25 tilt toward chlorine-35 predicts.'
          ],
          answer: '35.5 — the school register value for chlorine, rebuilt from the 75/25 ladder in three steps.' },
        { q: 'The mass table prints carbon as 12.011. Rebuild that decimal from the measured pair: carbon-12 at 98.93 percent with mass 12, and carbon-13 at 1.07 percent with mass 13.00335.',
          solution: [
            'Split: convert the percentages to fractions, $0.9893$ and $0.0107$, and run the fraction check: $0.9893 + 0.0107 = 1$.',
            'Take: $12 \\times 0.9893 = 11.8716$, and $13.00335 \\times 0.0107 = 0.139136$ — two products, one per rung.',
            'Now: $11.8716 + 0.139136 = 12.010736$, which rounds to 12.0107 and prints in the table as 12.011.',
            'Check: the average must sit just above 12, because only about one carbon atom in a hundred is the heavier carbon-13 — the tiny decimal is the fingerprint of that one percent.',
            'So: the printed 12.011 is the honest weighted average of the natural carbon family, and the ladder rebuilds it completely.'
          ],
          answer: '12.010736, rounded to 12.0107 and printed in the table as 12.011.',
          figures: [{ caption: 'The carbon ladder: 12 × 0.9893 + 13.00335 × 0.0107 closes at 12.0107, printed as 12.011.', svg: figD_CarbonWalk }] }
      ] },
      { level: 'L5', questions: [
        { q: 'Calcium-40 has Z = 20 and argon-40 has Z = 18. Run both censuses, show that the two nuclei deserve the isobar name, and state which number the census uses to tell them apart.',
          solution: [
            'Split: each name announces the mass number, so $A = 40$ for both nuclei before any subtraction is done.',
            'Take: calcium-40 gives $N = A - Z = 40 - 20 = 20$; argon-40 gives $N = 40 - 18 = 22$.',
            'Check: $20 + 20 = 40$ and $18 + 22 = 40$, so both bookkeepings close on the same mass number by different routes.',
            'Hence: same A but different Z makes the pair isobars, and it is Z — the proton count — that decides which element each atom belongs to.'
          ],
          answer: 'Ca-40: Z = 20, N = 20; Ar-40: Z = 18, N = 22; both A = 40 — isobars, distinguished by Z alone.' },
        { q: 'A mass table prints chlorine as 35.45, not 35.5. Rebuild the precise ladder from the measured masses 34.96885 and 36.96590 with abundances 0.7576 and 0.2424, and then say, honestly, what the school 35.5 was doing.',
          solution: [
            'Split: run the fraction check first — $0.7576 + 0.2424 = 1.0000$, so the two isotopes carry the whole pricing weight between them.',
            'Take: $34.96885 \\times 0.7576 = 26.4924$, and $36.96590 \\times 0.2424 = 8.9605$ — measured masses, not the school integers.',
            'Now: $26.4924 + 8.9605 = 35.453$, which the table prints to two decimals as 35.45.',
            'So: the school ladder used rounded masses 35 and 37 and rounded fractions 0.75 and 0.25, landing on exactly 35.5; it rounded first and computed, while the precise ladder computed and rounded last.',
            'Hence: 35.5 and 35.45 are the same walk at two depths, and each register is honest inside its own rounding rules as long as the two are never mixed.'
          ],
          answer: '35.453, printed as 35.45; the school 35.5 is the same weighted average computed from rounded inputs.' }
      ] }
    ] },
  ]
}

export const lessonFchem305: Lesson = {
  id: 'fchem-bohr-limits',
  number: '3.5',
  title: 'The Bohr Model Worked and Its Limits',
  concepts: ["The Bohr model's successes", 'The photoelectric effect', "de Broglie's matter waves", 'The Heisenberg uncertainty principle', 'Why orbits become orbitals', 'Zeeman and Stark splitting'],
  objectives: [
    "Credit the Bohr model's real successes — the hydrogen spectrum, the radii ladder and the 13.6 eV ionization pin — before auditing where the orbit picture stops",
    'Run the photoelectric ledger on the pinned numbers: photon energy $1240/\\lambda$, work function $W_0 = 2.00$ eV, $KE = 1.10$ eV, threshold $\\lambda_0 = 620$ nm',
    "Compute de Broglie wavelengths for the electron ($0.727$ nm at $10^{6}$ m/s) and the cricket ball ($1.10 \\times 10^{-34}$ m) and explain why only one is observable",
    'Run the Heisenberg walk from $\\Delta x = 10^{-10}$ m to $\\Delta v = 5.79 \\times 10^{5}$ m/s and show the classical orbit collapsing at the 0.27 ratio',
    "Tell the honest story of the limits — Zeeman, Stark, helium — and why orbits become $\\psi^2$ orbitals carrying lesson 3.3's address system",
  ],
  prerequisites: ['fchem-bohr-spectrum'],
  sources: ['ncert-class11-chem-u2', 'openstax-chem2e-ch6'],
  blocks: [
    { kind: 'heading', text: 'Give the Model Its Credit' },
    { kind: 'para', text: 'Physics rarely hands a model an unmixed report card, and the Bohr model deserves the strongest possible opening column before anything is subtracted. Lesson 3.2 built it step by step, and on its own terms the build succeeded: one postulate set — stationary states, quantised angular momentum, light emitted only on jumps between levels — took the hydrogen spectrum, the most puzzling fingerprint on the nineteenth-century bench, and turned it into arithmetic. The four visible Balmer lines stopped being a mystery and became differences of ladder energies. The Rydberg formula, which had sat as a numerical curiosity, became a consequence. For the one-electron atom the model did not merely fit the data; it explained why the data had to look that way.' },
    { kind: 'para', text: 'The pinned numbers made the credit concrete. The energy ladder $E_n = -13.6/n^2$ eV landed the ionization pin of 13.6 eV, and experiment agreed. The radii came out at $r_n = 52.9 n^2$ pm — 52.9, 211.6 and 476.1 pm for the first three orbits — an honest size for the hydrogen atom. The ground-state speed came out at $2.18 \\times 10^{6}$ m/s, a number this lesson will reuse constantly, because it turns out to be the very yardstick against which quantum mechanics judges the orbit picture. Every one of those pins still stands. Nothing in this lesson subtracts from them.' },
    { kind: 'para', text: 'So the question is not whether the Bohr model worked. It did, spectacularly, for hydrogen. The question is what happened next — because the benches that had confirmed hydrogen began producing results the orbit picture could not digest. Light knocked electrons out of metals with a violence that depended on colour, not brightness. Electrons refused to be located and clocked at the same time with anything like orbital precision. Spectral lines split in magnetic and electric fields the orbits had no machinery to predict. And the very next atom on the periodic table, helium, with one extra electron, crashed the closed-form arithmetic entirely.' },
    { kind: 'para', text: 'This lesson walks that evidence in order. First the photoelectric effect, which made quantisation respectable outside the atom by showing light itself paying in packets. Then de Broglie\u2019s matter waves, which handed the electron a wavelength of its own. Then Heisenberg\u2019s uncertainty principle, which computes — on pinned numbers — how much blur the atom forces into any electron speed, and lands on the honest punchline that the blur exceeds a quarter of the orbital speed itself. Then the Zeeman and Stark splittings, the helium failure, and finally the rescue: the orbit retires and the orbital, the probability cloud of lesson 3.3, takes the stage. The ladder of quantisation survives all of it; the drawn circle does not.' },
    { kind: 'callout', tone: 'historical', title: 'Two dates to carry through this lesson', text: 'In 1924 de Broglie proposed that every moving particle carries a wavelength $\\lambda = h/mv$. In 1927 Davisson and Germer fired electrons at a crystal and saw them diffract — a wave pattern built from particles. Between the proposal and the bench confirmation lies the hinge on which the orbit picture turned: matter itself was waving, at a scale the old drawings never left room for.' },
    { kind: 'terms', items: [
      { term: 'photon', def: 'A quantum of light: the smallest packet electromagnetic radiation can deliver, carrying energy $E = h\\nu$ (school shortcut $E(\\text{eV}) = 1240/\\lambda(\\text{nm})$). One photon interacts with one electron at a time.' },
      { term: 'work function (W₀)', def: 'The minimum energy a metal charges to free an electron from its surface — the escape fee. For this lesson\u2019s worked metal, $W_0 = 2.00$ eV.' },
      { term: 'threshold wavelength (λ₀)', def: 'The longest wavelength that can still eject electrons from a given metal: $\\lambda_0 = 1240/W_0$. Photons redder than this can never pay the fee, however bright the beam.' },
      { term: 'de Broglie wavelength', def: 'The wavelength belonging to any moving particle, $\\lambda = h/mv$. For an electron at $10^{6}$ m/s it is 0.727 nm — atomic-scale; for a cricket ball it is $1.10 \\times 10^{-34}$ m — unobservable.' },
      { term: 'Heisenberg uncertainty principle', def: 'The hard floor $\\Delta x \\cdot \\Delta p \\geq h/4\\pi$: position and momentum cannot both be known sharply. A rule of nature, not of clumsy instruments.' },
      { term: 'probability density (ψ²)', def: 'The squared wavefunction: at each location it gives the odds per unit volume of finding the electron there. Densest at the centre of an s orbital.' },
      { term: 'orbital', def: 'The probability cloud a standing matter wave defines — a region of odds, not a path. It replaces the Bohr orbit and carries the address system (n, l, m, s) of lesson 3.3.' },
    ] },
    { kind: 'heading', text: 'The Photoelectric Effect: Light Pays in Quanta' },
    { kind: 'para', text: 'Shine light on a metal surface and, under the right conditions, electrons come off — the photoelectric effect. The classical expectation seems obvious: light is a wave, waves deliver energy continuously, so a brighter beam should shake the electrons loose faster, and eventually any colour should manage it. The benches said otherwise. Below a certain frequency — different for each metal but brutally fixed for each — no electrons appear at all, no matter how intense the beam. Above it, electrons appear instantly, even in dim light, and their maximum kinetic energy depends only on the light\u2019s frequency, never on its brightness. A wave picture has no honest way to explain any of that.' },
    { kind: 'para', text: 'The quantum reading turns the puzzle into a ledger. Light delivers its energy in packets — photons — each carrying $E = h\\nu$; the chapter\u2019s pocket knife converts that to $E(\\text{eV}) = 1240/\\lambda(\\text{nm})$. One photon meets one electron and hands over its whole packet at once; energy does not drip in gradually for the electron to save up. The metal charges an escape fee for letting an electron leave the surface — the work function $W_0$ — and whatever survives the fee rides away as kinetic energy. That is the entire mechanism, and it explains every observation at once: the fee is per photon, so frequency (which sets the packet size) decides whether any electron can leave, and intensity (which counts photons) decides only how many do.' },
    { kind: 'formula', name: 'The photoelectric ledger', latex: 'KE_{\\max} = h\\nu - W_0', note: 'The photon pays $h\\nu$; the metal charges $W_0$; the electron leaves with the difference. If $h\\nu < W_0$ the fee is unpaid and no electron leaves, however many photons arrive.' },
    { kind: 'para', text: 'Notice what the ledger does to the two dials of a light beam. Brightness and frequency split jobs cleanly. Intensity counts the photons per second — it sets the electron current and nothing else. Frequency sets the size of each packet — it alone decides whether any electron leaves at all, and how fast the lucky ones fly. A dim violet beam ejects a thin trickle of fast electrons; a blazing red beam may eject nothing. No crowd of small coins adds up to one large one, and the fee is charged in large ones.' },
    { kind: 'derivation', title: 'From pocket knife to threshold wavelength', statement: 'Ejection needs the packet to cover the fee: $h\\nu \\geq W_0$. The exact equality marks the boundary — the threshold — and the pocket knife converts it into a wavelength.', steps: [
      { label: 'Set the boundary', formula: 'h\\nu = W_0', explanation: 'At the threshold the photon exactly pays the fee and the electron leaves with zero kinetic energy — the last wavelength that manages ejection.' },
      { label: 'Convert to wavelength', formula: '\\lambda_0 = \\frac{1240}{W_0(\\text{eV})}\\ \\text{nm}', explanation: 'The pocket knife in reverse: photons with $\\lambda > \\lambda_0$ carry less than $W_0$ and fail; shorter wavelengths succeed.' },
      { label: 'Run the worked metal', formula: '\\lambda_0 = \\frac{1240}{2.00} = 620\\ \\text{nm}', explanation: 'For this lesson\u2019s $W_0 = 2.00$ eV metal the threshold sits at 620 nm — orange-red light is the last colour that manages ejection, and everything bluer clears the fee with room to spare.' },
    ], result: 'The threshold wavelength is $\\lambda_0 = 1240/W_0$; for the 2.00 eV metal it is 620 nm.' },
    { kind: 'example', title: 'A 400 nm photon meets the 2.00 eV metal', steps: [
      'Photon energy first: $E = 1240/400 = 3.10$ eV.',
      'Escape fee second: $W_0 = 2.00$ eV.',
      'So, the kinetic energy: $KE_{\\max} = 3.10 - 2.00 = 1.10$ eV — the pinned walk.',
      'Check the threshold: $\\lambda_0 = 1240/2.00 = 620$ nm, so 400 nm sits far on the ejecting side and ejection is comfortable.',
    ], answer: 'KE_max = 1.10 eV; the metal\u2019s threshold is 620 nm' },
    { kind: 'para', text: 'Why did this make Bohr\u2019s quantisation respectable? Because lesson 3.2\u2019s central move — energy exchanged with light only in discrete packets of size $h\\nu$ — was exactly what the metal surface was demonstrating, outside any atom, where nothing could be blamed on orbit postulates. Bohr had assumed photons delivered on jumps; the photoelectric effect showed photons doing their packet work on a bare metal bench, measurable with ammeters. Quantisation stopped being a special trick for saving the hydrogen atom and became a property of light itself. A model that had bet on quanta was no longer betting alone.' },
    { kind: 'para', text: 'There is a third observation the wave picture disposes of cleanly: timing. The classical wave expectation needs a warm-up — an electron on a metal surface should soak up incident energy gradually until it has banked enough to leave, so dim light should show a delay before the first electron departs. No such delay is ever seen: ejection begins the instant light of a qualifying frequency arrives, because the electron does not save up at all. The whole packet arrives in one photon and is handed over in one event. Gradual accumulation is exactly what the ledger forbids, and the benches confirm the ledger to the last detail.' },
    { kind: 'callout', tone: 'insight', title: 'Frequency decides whether; intensity decides how many', text: 'Every confusing photoelectric question dissolves into this split of duties. Brightness multiplies the photon count, so it scales the electron current — but each packet stays the size it was, $1240/\\lambda$ eV. A fee unpaid stays unpaid however many fee-payers queue up. When an exam answer claims brighter light ejects faster electrons, the ledger says no: brighter means more electrons, bluer means faster ones.' },
    { kind: 'table', caption: 'The photon pocket knife against the 2.00 eV metal: each wavelength\u2019s packet, what survives the fee, and the verdict.', head: ['Wavelength', 'Photon energy', 'After the 2.00 eV fee', 'Verdict'], rows: [
      ['400 nm', '3.10 eV', 'KE = 1.10 eV', 'ejects — fast electrons'],
      ['500 nm', '2.48 eV', 'KE = 0.48 eV', 'ejects — barely'],
      ['620 nm', '2.00 eV', 'KE = 0 eV', 'the threshold itself'],
      ['700 nm', '1.77 eV', 'fee unpaid', 'no electrons at any intensity'],
    ] },
    { kind: 'heading', text: 'Matter Also Waves: de Broglie\u2019s Gamble' },
    { kind: 'para', text: 'If light — the textbook wave — insists on travelling in packets, symmetry invites a scandalous question: might matter — the textbook particle — insist on travelling in waves? In 1924 de Broglie answered yes and wrote down the exchange rate: every moving particle carries a wavelength set by its momentum. Heavy things, or fast things, carry short wavelengths; light things at modest speed carry long ones. The idea cost one line of algebra and earned the electron an entirely new nature, because if the electron truly waves, then the fixed circular track of the Bohr drawing was never the right thing to draw in the first place.' },
    { kind: 'formula', name: 'The de Broglie wavelength', latex: '\\lambda = \\frac{h}{mv}', note: 'Planck\u2019s constant divided by momentum. SI discipline: mass in kg, speed in m/s, wavelength out in m. The constant is tiny, so ordinary objects wave with absurdly small wavelengths.' },
    { kind: 'para', text: 'Run the pinned walk for an electron at $10^{6}$ m/s — squarely inside the range of Bohr orbital speeds, which is exactly the regime that matters here. The momentum is $mv = 9.109 \\times 10^{-31} \\times 10^{6} = 9.109 \\times 10^{-25}$ kg·m/s, and the wavelength is $\\lambda = 6.626 \\times 10^{-34} \\div 9.109 \\times 10^{-25} = 7.27 \\times 10^{-10}$ m. That is 0.727 nm — the size of atoms themselves. The electron\u2019s own wavelength lives precisely at the scale where the electron does its chemistry, which is the single most important sentence in this section: whatever the electron is, its waveiness is not hidden from itself.' },
    { kind: 'para', text: 'Now the cricket ball, for contrast. A 0.15 kg ball at 40 m/s carries momentum $mv = 0.15 \\times 40 = 6$ kg·m/s, and its wavelength is $\\lambda = 6.626 \\times 10^{-34} \\div 6 = 1.10 \\times 10^{-34}$ m. There is no honest unit of comparison for that smallness — no manufactured slit, no natural lattice, no conceivable apparatus has features remotely near $10^{-34}$ m. The ball\u2019s wave is real arithmetic, but it is observationally dead: nothing in the universe offers a feature small enough to diffract it. The same formula, the same constant — and one wavelength sits at the centre of chemistry while the other sits twenty-odd decades below any feature an apparatus could ever hold.' },
    { kind: 'para', text: 'Waves prove themselves by diffraction: they bend and interfere when they meet features comparable to their own wavelength. X-rays diffract off crystals because the crystal planes sit about $10^{-10}$ m apart, right beside an X-ray wavelength. The electron at $10^{6}$ m/s carries 0.727 nm — the same order of size. In 1927 Davisson and Germer fired electron beams at a crystal and saw exactly the pattern a wave must make: intensity peaks and gaps that no swarm of tiny corpuscles could arrange. The gamble landed, and it landed precisely because the pinned wavelength was atomic-scale.' },
    { kind: 'para', text: 'The matter-wave picture also closes the loop back to lesson 3.2, and it is worth pausing on how neatly. A wave trapped in a circle can only persist as a standing wave if a whole number of wavelengths fits around the circumference — an awkward, ragged wave that does not meet itself in step simply cancels itself away. Fit whole wavelengths around an orbit of radius r and the angular momentum comes out in whole units of $h/2\\pi$, which is precisely the quantisation rule lesson 3.2 had to postulate by hand. de Broglie’s one-line gamble therefore did not sit beside Bohr’s postulate; it explained it. The ladder was the wave’s way of fitting the circle — and a wave fitting a circle was never going to be a dot riding a track.' },
    { kind: 'para', text: 'The log-scale ruler below makes the contrast honest rather than rhetorical. Each gridline is a factor of ten. The electron\u2019s 0.727 nm lands within sight of the atomic-spacing mark at $10^{-10}$ m — the grating nature provides for free — while the cricket ball\u2019s $1.10 \\times 10^{-34}$ m sits far to the left of it, beyond every practical chart. Observability is not a mood; it is the question of whether a wavelength can meet a grating near its own size.' },
    { kind: 'figure', caption: 'Matter waves on a logarithmic ruler: the electron at 10⁶ m/s waves at 0.727 nm, beside the 10⁻¹⁰ m spacings crystals offer, which is why Davisson–Germer diffraction worked in 1927; the cricket ball at 40 m/s waves at 1.10 × 10⁻³⁴ m, dozens of decades below anything that could diffract it.', svg: fchem3ESvg(880, 380, 'Logarithmic comparison of de Broglie wavelengths: the electron at 10 to the 6 metres per second has wavelength 0.727 nanometres, near the 10 to the minus 10 metre atomic spacing where crystals diffract; a cricket ball at 40 metres per second has wavelength 1.10 times 10 to the minus 34 metres, dozens of decades smaller than any grating', [
      fE3Txt(440, 28, 'MATTER WAVES ON A LOG RULER', 13, fcE.ink, 'middle', '700'),
      fE3Txt(440, 48, 'each gridline is a factor of ten; observability means meeting a grating near your own wavelength', 10.5, fcE.tealInk),
      fE3Line(794, 70, 794, 296, fcE.amber, 1.5, '5 4'),
      fE3Txt(788, 84, 'atomic spacings ≈ 10⁻¹⁰ m — the grating nature provides', 10, fcE.amber, 'end', '700'),
      fE3Box(70, 120, 748, 34, fcE.teal, fcE.tealInk),
      fE3Txt(444, 142, 'electron at 10⁶ m/s → λ = 7.27 × 10⁻¹⁰ m = 0.727 nm', 11, fcE.white, 'middle', '700'),
      fE3Txt(444, 174, 'in this range crystals act as gratings — Davisson–Germer, 1927', 10, fcE.tealInk),
      fE3Box(70, 190, 57, 34, fcE.orange, fcE.amber),
      fE3Txt(137, 204, 'cricket ball (0.15 kg at 40 m/s):', 10.5, fcE.orange, 'start', '700'),
      fE3Txt(137, 220, 'λ = 1.10 × 10⁻³⁴ m — observationally dead', 10.5, fcE.orange, 'start'),
      fE3Arrow(70, 300, 856, 300, fcE.ink, 2),
      fE3Line(98, 296, 98, 304, fcE.ink, 1.5), fE3Txt(98, 322, '10⁻³⁵', 9.5, fcE.ink),
      fE3Line(237, 296, 237, 304, fcE.ink, 1.5), fE3Txt(237, 322, '10⁻³⁰', 9.5, fcE.ink),
      fE3Line(376, 296, 376, 304, fcE.ink, 1.5), fE3Txt(376, 322, '10⁻²⁵', 9.5, fcE.ink),
      fE3Line(516, 296, 516, 304, fcE.ink, 1.5), fE3Txt(516, 322, '10⁻²⁰', 9.5, fcE.ink),
      fE3Line(655, 296, 655, 304, fcE.ink, 1.5), fE3Txt(655, 322, '10⁻¹⁵', 9.5, fcE.ink),
      fE3Line(794, 296, 794, 304, fcE.ink, 1.5), fE3Txt(794, 322, '10⁻¹⁰', 9.5, fcE.ink),
      fE3Txt(440, 350, 'the electron\u2019s wavelength can be steered beside atomic spacings; the ball\u2019s cannot reach any grating that exists', 10.5, fcE.red, 'middle', '700'),
    ]) },
    { kind: 'callout', tone: 'exam', title: 'The de Broglie computation line', text: 'Exams ask $\\lambda = h/mv$ as a one-line arithmetic, and the marks sit in the units: mass in kg (never grams), speed in m/s, $h = 6.626 \\times 10^{-34}$ J·s, wavelength out in metres before any nm conversion. The two pinned bookends are the electron at $10^{6}$ m/s giving 0.727 nm and the cricket ball giving $1.10 \\times 10^{-34}$ m — quote both, attach the SI discipline, and the question is done.' },
    { kind: 'heading', text: 'The Uncertainty Wall: Heisenberg\u2019s Principle' },
    { kind: 'para', text: 'The photoelectric effect settled what light does; de Broglie settled what matter carries. Heisenberg then asked the sharper question: if the electron is a standing wave rather than a point on a path, what does position even mean for it? The answer arrived as the principle that defines the wall this lesson has been climbing toward: certain pairs of quantities — position and momentum above all — cannot both be sharp at once. Constrain where the electron is, and you buy that sharpness with an irreducible blur in how fast it moves. The trade is written as an inequality with a universal constant at the bottom.' },
    { kind: 'formula', name: 'The uncertainty principle', latex: '\\Delta x \\cdot \\Delta p \\geq \\frac{h}{4\\pi}', note: 'The product of the spreads can never fall below $h/4\\pi$. The floor belongs to nature, not to clumsy instruments: no future microscope pushes the product lower, because sharp-position-and-sharp-momentum is not a state a matter wave can be in.' },
    { kind: 'para', text: 'Read the inequality honestly. It does not say our instruments are shaky. It says the universe does not contain, for a matter wave, a state with both a sharp position and a sharp momentum. Squeeze the electron into a region of size $\\Delta x$ — confine it, as the atom confines it — and the momentum spread must swell to at least $h/4\\pi\\Delta x$. Measurement precision is beside the point; the floor is built in. The question that decides the fate of orbits is quantitative: at atomic size, exactly how big is the forced blur? That is arithmetic this lesson can afford, because every constant on the walk is pinned.' },
    { kind: 'para', text: 'At school depth the walk runs in three pinned steps. Pin the electron to atomic size: $\\Delta x = 10^{-10}$ m — the very scale of the orbits lesson 3.2 drew. The principle then demands a momentum spread of at least $\\Delta p = h/4\\pi\\Delta x$. Divide that spread by the electron\u2019s mass and the momentum blur becomes a speed blur: an uncertainty $\\Delta v$ in how fast the electron is moving, no matter how carefully anyone measures. The derivation runs the arithmetic; the figure maps it; the comparison against the Bohr orbital speed delivers the verdict.' },
    { kind: 'derivation', title: 'The uncertainty walk at atomic size', statement: 'From a pinned location to a forced speed blur, in three honest steps — every constant on the walk is pinned.', steps: [
      { label: 'Pin the location', formula: '\\Delta x = 10^{-10}\\ \\text{m}', explanation: 'Atomic size: an electron held inside the atom is pinned at least this sharply, because that is what being inside the atom means.' },
      { label: 'Take the momentum floor', formula: '\\Delta p \\geq \\frac{6.626 \\times 10^{-34}}{4\\pi \\times 10^{-10}} = 5.27 \\times 10^{-25}\\ \\text{kg·m/s}', explanation: 'The $h/4\\pi$ floor at atomic confinement: this much blur in momentum is unavoidable, whatever the apparatus.' },
      { label: 'Convert to a speed blur', formula: '\\Delta v = \\frac{\\Delta p}{m} = \\frac{5.27 \\times 10^{-25}}{9.109 \\times 10^{-31}} = 5.79 \\times 10^{5}\\ \\text{m/s}', explanation: 'Momentum spread over the electron mass: the speed itself is uncertain by at least this much, always.' },
      { label: 'Compare with the orbit', formula: '\\frac{5.79 \\times 10^{5}}{2.18 \\times 10^{6}} = 0.27', explanation: 'Against the Bohr ground-state orbital speed of $2.18 \\times 10^{6}$ m/s, the forced blur is over a quarter of the very speed being described.' },
    ], result: 'The forced speed blur is $5.79 \\times 10^{5}$ m/s — 0.27 of the $2.18 \\times 10^{6}$ m/s orbital speed. A trajectory needs its speed known far better than that.' },
    { kind: 'figure', caption: 'The uncertainty walk as a map: pinning the electron to atomic size forces Δp ≥ 5.27 × 10⁻²⁵ kg·m/s, hence a speed blur of 5.79 × 10⁵ m/s — the orange bar reaches 0.27 of the Bohr orbital speed at n = 1.', svg: fchem3ESvg(880, 380, 'Three-step uncertainty walk map: pinning the electron to 10 to the minus 10 metres forces a momentum spread of at least 5.27 times 10 to the minus 25 kilogram metres per second, a speed blur of 5.79 times 10 to the 5 metres per second, which is 0.27 of the Bohr orbital speed of 2.18 times 10 to the 6 metres per second', [
      fE3Txt(440, 28, 'THE UNCERTAINTY WALK: FROM A LOCATION TO A FORCED SPEED BLUR', 13, fcE.ink, 'middle', '700'),
      fE3Txt(440, 48, 'pin the electron to atomic size and the atom demands an unavoidable blur in its speed', 10.5, fcE.tealInk),
      fE3Box(28, 64, 200, 96, fcE.panel, fcE.amber),
      fE3Txt(128, 86, 'STEP 1 — PIN THE LOCATION', 9.5, fcE.tealInk, 'middle', '700'),
      fE3Txt(128, 110, 'Δx = 10⁻¹⁰ m', 13.5, fcE.ink, 'middle', '700'),
      fE3Txt(128, 130, 'atomic size: the electron held', 9.5, fcE.ink),
      fE3Txt(128, 146, 'inside the atom', 9.5, fcE.ink),
      fE3Arrow(232, 112, 270, 112, fcE.orange),
      fE3Box(274, 64, 240, 96, fcE.panel2, fcE.amber),
      fE3Txt(394, 86, 'STEP 2 — MOMENTUM FLOOR', 9.5, fcE.tealInk, 'middle', '700'),
      fE3Txt(394, 110, 'Δp ≥ h / 4πΔx', 13.5, fcE.ink, 'middle', '700'),
      fE3Txt(394, 130, '= 6.626 × 10⁻³⁴ ÷ (4π × 10⁻¹⁰)', 9.5, fcE.ink),
      fE3Txt(394, 146, '= 5.27 × 10⁻²⁵ kg·m/s', 10.5, fcE.orange, 'middle', '700'),
      fE3Arrow(518, 112, 556, 112, fcE.orange),
      fE3Box(560, 64, 292, 96, fcE.panel, fcE.amber),
      fE3Txt(706, 86, 'STEP 3 — SPEED BLUR', 9.5, fcE.tealInk, 'middle', '700'),
      fE3Txt(706, 110, 'Δv = Δp ÷ 9.109 × 10⁻³¹ kg', 12, fcE.ink, 'middle', '700'),
      fE3Txt(706, 130, '= 5.79 × 10⁵ m/s — at least, always', 9.5, fcE.ink),
      fE3Txt(706, 146, 'the speed itself is never sharp', 9.5, fcE.ink),
      fE3Txt(30, 196, 'THE VERDICT: THE BLUR AGAINST THE BOHR ORBITAL SPEED (n = 1)', 11, fcE.ink, 'start', '700'),
      fE3Txt(30, 214, 'full bar = orbital speed 2.18 × 10⁶ m/s', 9.5, fcE.ink, 'start'),
      fE3Box(60, 226, 760, 40, fcE.teal, fcE.tealInk),
      fE3Txt(440, 251, 'Bohr orbital speed 2.18 × 10⁶ m/s — the speed the orbit story tells', 11, fcE.white, 'middle', '700'),
      fE3Box(60, 286, 202, 40, fcE.orange, fcE.amber),
      fE3Line(262, 286, 262, 326, fcE.amber, 1.5, '4 3'),
      fE3Txt(274, 304, 'forced blur 5.79 × 10⁵ m/s', 10.5, fcE.orange, 'start', '700'),
      fE3Txt(274, 320, '= 0.27 of the orbit speed', 10.5, fcE.orange, 'start'),
      fE3Txt(440, 360, 'over a quarter of the trajectory\u2019s own speed lives in unavoidable blur — the classical orbit collapses', 10.5, fcE.red, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Stand back from the arithmetic and read the verdict. A classical orbit is a claim about two things at once: where the electron is and how fast it is going, both tracked precisely enough that the path draws itself. The atom, on its own pinned numbers, refuses the second half of that claim at the 27% level. An uncertainty of $5.79 \\times 10^{5}$ m/s in the speed of something supposedly moving at $2.18 \\times 10^{6}$ m/s is not a rounding error — it is a quarter of the story. The orbit was not an approximation that better data would sharpen; it was a statement the atom never allowed.' },
    { kind: 'para', text: 'The picture beside this paragraph shows what replacing the path with physics actually feels like: a glowing particle racing along a dotted curve, its past and future positions rendered as blurred ghosts, streaks of speed smearing the very idea of a sharp track, a stopwatch standing by uselessly — because the atom will not let position and timing both be sharp. That is not an artist\u2019s whim. It is the honest portrait of what the uncertainty arithmetic just computed, drawn here because a clean dot on a clean circle would be a lie.' },
    { kind: 'image', src: '/figures/foundation-chemistry/fchem-3-5-motion.webp', alt: 'A tiny glowing particle races along a dotted curve, its positions drawn as blurred ghost images with speed streaks, and a stopwatch silhouette stands nearby', caption: 'What the uncertainty walk demands of a portrait: the particle blurs into ghost positions along the dotted curve, speed streaks replace any sharp track, and the stopwatch cannot pin where and when together — structure only, no numbers.' },
    { kind: 'para', text: 'One more honest note before the wall gets its final brick. The 27% blur is a floor at $\\Delta x = 10^{-10}$ m; loosen the confinement to a nanometre and the forced blur drops tenfold, to about $5.8 \\times 10^{4}$ m/s — still roughly 2.7% of the orbital speed. The direction of the arithmetic is the point: the sharper the atom squeezes, the worse the trajectory story fails, and the atom squeezes hardest exactly where chemistry happens. There is no escape hatch in either direction, and no instrument clever enough to find one.' },
    { kind: 'para', text: 'The verdict also explains what chemistry had been holding all along. Chemists never actually needed the path: the whole of bonding and reactivity runs on where electrons are likely to be and how their energies are arranged — both of which survive the uncertainty arithmetic untouched. Energy levels remain exact, in the sense that the levels themselves are sharp; what blurs is the trajectory story between them. That is the deep trade the atom offers: give up the path and keep the ladder. Every success of lesson 3.2 lived on the ladder side of the trade, which is why giving up the path costs chemistry nothing and buys it the truth.' },
    { kind: 'callout', tone: 'warn', title: 'Uncertainty is not clumsy apparatus', text: 'The commonest exam trap is reading $\\Delta x \\cdot \\Delta p \\geq h/4\\pi$ as a statement about measurement technique. It is not: the $h/4\\pi$ floor holds for the best instruments that can ever be built, because the electron is a standing wave and a sharp-position-sharp-momentum state simply does not exist. A second trap is quoting the blur without its comparison — the number $5.79 \\times 10^{5}$ m/s means nothing until it stands against $2.18 \\times 10^{6}$ m/s. The ratio 0.27 is the whole verdict; state the ratio, not just the speed.' },
    { kind: 'heading', text: 'Splittings the Model Could Only Patch: Zeeman and Stark' },
    { kind: 'para', text: 'Through the period when hydrogen was a triumph, the benches were already asking harder questions. Put a hydrogen discharge tube in a magnetic field and the spectral lines — each a single clean colour in the dark — split into several closely spaced components: the Zeeman effect. Swap the magnet for electric plates between which the atoms sit and the lines split again, differently: the Stark effect. Both splittings are tiny but real, reproducible, and full of information about what is happening inside the atom. A magnetic field and an electric field each tease the atom\u2019s internal structure apart, and the lines report what they find.' },
    { kind: 'para', text: 'A genuinely predictive model should have swallowed this whole. The Bohr machinery computed energies from orbit radii and emitted wavelengths from energy differences; the field, whatever it did to the atom, should have entered that machinery, and the splitting patterns should have fallen out of the same arithmetic that produced the Balmer lines. They did not. The orbits had no built-in orientation, no internal degrees of freedom for a magnetic or electric field to grab hold of, nothing from which a splitting pattern could be computed. What the benches got instead were patches: extra rules bolted onto the orbit picture case by case, enough to describe each new splitting after it had been measured, never to predict it before.' },
    { kind: 'para', text: 'Patches are not frauds — they kept the model working, and some of the bookkeeping they introduced survives into the modern picture; lesson 3.3\u2019s quantum numbers are the honest descendants of that patching, giving each electron an orientation and a spin label that fields can indeed act on. But a model that can only describe new effects after measuring them, and needs fresh machinery for each one, is telling you its foundations are incomplete. The splittings were qualitative evidence of structure the orbits could not see: the electron\u2019s motion carried more bookkeeping than a single orbit counter could label. Hold that thought — no numbers are needed here, and the honest register for Zeeman and Stark in this lesson is exactly that: a story about missing machinery, told without invented values.' },
    { kind: 'callout', tone: 'insight', title: 'How a model earns retirement', text: 'Models do not die when they fail to explain; they die when success stops predicting. The Bohr model kept scoring on hydrogen — and simultaneously kept needing one more patch for each new bench result. That combination, working arithmetic plus zero predictive reach on the next effect, is the classic signature of a first pass: right about quantisation, incomplete about everything it left out. Zeeman and Stark splitting was the signature, written in light.' },
    { kind: 'heading', text: 'One Electron Too Many: The Helium Failure' },
    { kind: 'para', text: 'The sharpest test was simpler than any magnet: the next atom on the periodic table. Helium carries two electrons around one nucleus, and everything the Bohr model did well it did for one electron circling one proton. Hydrogen worked because the ledger had two bodies — the nucleus pulling, the electron pulled — and two-body ledgers close: the orbit, the energy and the speed all come out of one formula family, as $E_n = -13.6/n^2$ eV showed for every level at once. One division by $n^2$ answered every question the hydrogen atom could ask.' },
    { kind: 'para', text: 'Add the second electron and the ledger gains a term the orbit picture has no tool for: electron–electron repulsion. Each electron now feels the nucleus pulling it in and the other electron pushing it away, and the two motions are locked together — the force on each depends on where the other is, at every instant. The neat closed-form solution dies. No formula family spits out helium\u2019s levels the way $-13.6/n^2$ spat out hydrogen\u2019s; the model that answered every one-electron question with a clean division answers the two-electron question with silence. The failure is not a tuning problem that better measurements would fix; it is the vocabulary itself running out.' },
    { kind: 'para', text: 'Classical mechanics knew this disease well: the two-body orbit closes exactly, the three-body problem resists exact solution and must be attacked approximately, case by case. Quantum mechanics inherited the same structure — the helium atom had to be solved by approximation methods that grow progressively more sophisticated, never by any orbit formula. How those approximations work sits honestly beyond school depth; what matters here is the clean, diagnostic shape of the failure. And once the orbit vocabulary had failed at the second-simplest atom in existence, the uncertainty arithmetic of the previous section explained why it was never going to recover: if the electron\u2019s speed carries a forced blur of a quarter of the orbital speed in hydrogen itself, then tracing two interacting paths simultaneously was never a statement the universe was prepared to let anyone make.' },
    { kind: 'para', text: 'So the model earned its epitaph, and it is an honest one: it solved exactly the system it was built for and collapsed at the very next step, taking with it the assumption that electrons trace paths at all. What survives the collapse is everything the model got right — energy levels are real and quantised, jumps emit real photons, the number $n$ labels something true. The orbits themselves were scaffolding, and scaffolding is meant to come down once the building stands.' },
    { kind: 'callout', tone: 'historical', title: 'The epitaph in one sentence', text: 'The Bohr model was the first pass, not the final word: it quantised the atom successfully and drew the levels honestly, and then its own success forced physics past it — because a picture of paths could not survive the uncertainty arithmetic, the field splittings, or even helium. Models are judged by what they make thinkable next; this one made orbitals thinkable.' },
    { kind: 'heading', text: 'Orbits Become Orbitals' },
    { kind: 'para', text: 'What replaces the drawing? A standing matter wave, like the standing wave on a string, has a shape — and where the shape is large, the electron is likely to be found; where it is small, unlikely. The square of the wavefunction, $\\psi^2$, converts shape into odds: probability density, the chances per unit volume of finding the electron at each location. An atom\u2019s electron is then described by its cloud of odds — densest in some regions, thinning outward, never a curve. That cloud, the region itself rather than any path through it, is the orbital. The word matters: it is the orbit with one letter changed and the entire meaning changed with it.' },
    { kind: 'para', text: 'The distinction is small to write and enormous to think. An orbit is a trajectory: one dot per instant, a line the electron follows, a speed it travels. An orbital is a probability distribution: everywhere the cloud has density is somewhere the electron might be found, and nothing is travelling along a route. When lesson 3.3 named shells, subshells and orbital shapes — s, p, d, and the four-number address n, l, m, s — it was already speaking the surviving language. This lesson explains why that language had to win: the uncertainty walk forbids the path, the matter wave supplies the standing shape, and $\\psi^2$ is the honest way to draw a thing that refuses trajectories.' },
    { kind: 'para', text: 'The panel below redraws the same ground state twice, honestly. On the left, the Bohr habit: three neat circles and a dot riding the innermost — the n = 1, 2, 3 orbit picture of lesson 3.2, with the ground-state speed $2.18 \\times 10^{6}$ m/s assigned to the inner track. On the right, the same n = 1 state as quantum mechanics draws it: a probability cloud, $\\psi^2$ thickening toward the centre, thinning smoothly outward, with no circles anywhere and no dot moving anywhere. The label survives; the drawing does not.' },
    { kind: 'figure', caption: 'The ground state drawn twice: Bohr\u2019s orbit circles with a dot riding the inner track fade, on the right, into the 1s probability cloud — densest at the centre where ψ² peaks, a region of odds with no path through it.', svg: fchem3ESvg(880, 380, 'Panel comparing drawings of the hydrogen ground state: on the left three Bohr orbit circles with an electron dot on the innermost track, on the right the 1s orbital as a translucent probability cloud densest at the centre and labelled psi squared, with an arrow in between showing orbits retiring and orbitals inheriting', [
      fE3Txt(440, 28, 'THE SAME GROUND STATE, DRAWN TWICE', 13, fcE.ink, 'middle', '700'),
      fE3Txt(440, 48, 'the orbit habit on the left; the probability cloud quantum mechanics actually allows on the right', 10.5, fcE.tealInk),
      fE3Box(30, 62, 370, 300, fcE.paper, fcE.sep),
      fE3Circle(215, 205, 116, 'none', fcE.ink, 1.8),
      fE3Circle(215, 205, 76, 'none', fcE.mid, 1.8),
      fE3Circle(215, 205, 36, 'none', fcE.sep, 1.8),
      fE3Circle(215, 205, 9, fcE.amber),
      fE3Circle(251, 205, 6, fcE.orange),
      `<rect x="105" y="67" width="220" height="17" fill="${fcE.paper}" stroke="none"/>`,
      fE3Txt(215, 79, 'n = 1, 2, 3 — fixed tracks', 10.5, fcE.ink, 'middle', '700'),
      fE3Txt(215, 344, 'Bohr orbits: one dot per instant, exact speeds', 10, fcE.ink),
      fE3Box(490, 62, 360, 300, fcE.paper, fcE.sep),
      `<circle cx="655" cy="205" r="130" fill="${fcE.amber}" fill-opacity="0.06"/>`,
      `<circle cx="655" cy="205" r="100" fill="${fcE.amber}" fill-opacity="0.10"/>`,
      `<circle cx="655" cy="205" r="72" fill="${fcE.amber}" fill-opacity="0.16"/>`,
      `<circle cx="655" cy="205" r="48" fill="${fcE.amber}" fill-opacity="0.24"/>`,
      `<circle cx="655" cy="205" r="28" fill="${fcE.amber}" fill-opacity="0.34"/>`,
      fE3Circle(655, 205, 8, fcE.orange),
      fE3Txt(655, 108, 'ψ² — probability density', 11, fcE.orange, 'middle', '700'),
      fE3Txt(655, 344, 'the 1s orbital: a cloud of odds, densest at the centre', 10, fcE.tealInk),
      fE3Arrow(408, 205, 482, 205, fcE.red, 1.8),
      fE3Txt(445, 188, 'orbits retire', 9, fcE.red, 'middle', '700'),
      fE3Txt(445, 228, 'orbitals inherit', 9, fcE.red, 'middle', '700'),
      fE3Txt(440, 374, 'the label n = 1 survives; the drawn circle around it does not', 10.5, fcE.tealInk, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Read the address system back and it clicks into place. The principal number $n$, which Bohr introduced as the orbit counter, survives as the shell — the cloud\u2019s overall size and energy. The shapes and orientations the Zeeman and Stark patches groped toward become $l$ and $m$ — the subshell and its pointing, the very internal structure that fields act on when lines split. The two-per-orbital seating of the Pauli principle completes the address with $s$. Every patch the old model needed has a home in the new one — which is exactly what it means for a successor theory to absorb a first pass rather than merely replace it.' },
    { kind: 'para', text: 'And the ladder climbs on. The periodic-table chapters ahead are, at bottom, this lesson\u2019s verdict applied element by element: electrons fill orbitals, orbitals come in shells and subshells with the capacities lesson 3.3 counted, and the shape of the table is the orbital bookkeeping made visible. The Bohr model\u2019s quantisation — the deepest thing it got right — runs the whole show. Its circles do not appear again. That is the fair settlement: the model gave chemistry the levels, the jumping light and the ladder; the drawn orbit was the scaffolding it climbed by; and the orbital was what had been standing there all along.' },
    { kind: 'example', title: 'An old sentence rewritten in the new language', steps: [
      'Old sentence, orbit register: the hydrogen electron in its ground state travels a circle of radius 52.9 pm at $2.18 \\times 10^{6}$ m/s.',
      'New sentence, orbital register: the hydrogen electron in its ground state occupies the 1s orbital — a spherical probability cloud, $\\psi^2$ densest at the nucleus, carrying the same energy lesson 3.2 pinned at $-13.6$ eV.',
      'What both sentences keep: the shell number $n = 1$, the level energy, the ladder itself.',
      'What only the second sentence can survive: the uncertainty walk, which forbids quoting the exact radius and the exact speed together.',
      'So, the habit to build: when an old orbit answer surfaces, translate — keep the level and the number, drop the track and the dot.',
    ], answer: 'n = 1, the 1s orbital and −13.6 eV survive; the circle and the track speed retire' },
    { kind: 'callout', tone: 'insight', title: 'What survived and what retired', text: 'Survived into every later chapter: quantised energy levels, photon emission on jumps, the shell number $n$, the whole ladder arithmetic of lesson 3.2. Retired with honours: exact radii as travelled paths, exact orbital speeds as track velocities, the claim that position and speed can both be pinned at once. Keep the two columns straight and every atomic-structure question has a clean register.' },
    { kind: 'table', caption: 'The verdict ledger for the orbit picture: what the pins still support and where the honest register says it stops.', head: ['Claim of the orbit picture', 'Verdict', 'The evidence this lesson walked'], rows: [
      ['Hydrogen line spectrum from level jumps', 'stands', 'the Balmer pins and the 13.6 eV ionization energy'],
      ['Level arithmetic: radii and speeds per n', 'stands as bookkeeping, not as paths', 'the uncertainty walk: $\\Delta v = 5.79 \\times 10^{5}$ m/s is 0.27 of the orbital speed'],
      ['Light pays in quanta', 'stands — now outside the atom too', 'photoelectric ledger: 3.10 eV minus 2.00 eV leaves KE = 1.10 eV at 400 nm'],
      ['Fixed orbits under magnetic and electric fields', 'patched, never predicted', 'Zeeman and Stark splittings, qualitative'],
      ['Closed-form levels for every atom', 'fails at helium', 'electron–electron repulsion kills the two-electron solution'],
      ['The electron travels a path', 'retired', '$\\Delta x \\cdot \\Delta p \\geq h/4\\pi$; the orbital ($\\psi^2$ cloud) replaces the orbit'],
    ] },
    { kind: 'callout', tone: 'exam', title: 'The two computed lines of this lesson', text: 'The photoelectric ledger — photon energy $1240/\\lambda$, minus $W_0$, left as KE; threshold $\\lambda_0 = 1240/W_0$ — and the uncertainty walk — $\\Delta p \\geq h/4\\pi\\Delta x$, then $\\Delta v = \\Delta p/m$, then the ratio against $2.18 \\times 10^{6}$ m/s — are the two storylines exams rehearse. The pinned bookends: 3.10 eV to 1.10 eV and 620 nm on the photoelectric side; $5.27 \\times 10^{-25}$ kg·m/s to $5.79 \\times 10^{5}$ m/s and ratio 0.27 on the uncertainty side; 0.727 nm and $1.10 \\times 10^{-34}$ m on the de Broglie side. Everything Zeeman, Stark and helium-related is a qualitative story: narrate it, never number it.' },
    { kind: 'quiz', items: [
      { q: 'Light hits a metal whose work function is $W_0 = 2.00$ eV. Which statement about ejection is correct?',
        options: [
          '700 nm light ejects electrons, because its photons carry 1.77 eV',
          'The threshold is $\\lambda_0 = 620$ nm; photons shorter than 620 nm eject, longer ones never do',
          'Any wavelength ejects electrons, provided the beam is intense enough',
          'Brighter 400 nm light ejects electrons with higher kinetic energy',
        ],
        answer: 1,
        explain: 'The threshold is $\\lambda_0 = 1240/W_0 = 1240/2.00 = 620$ nm. A 700 nm photon carries $1240/700 = 1.77$ eV, below the fee, so it ejects nothing at any intensity — the wavelength test decides, not the intensity claim. And intensity multiplies photon count, not packet size, so brighter 400 nm light means more electrons at the same KE of 1.10 eV, not faster ones.' },
      { q: 'An electron moves at $10^{6}$ m/s. Its de Broglie wavelength is closest to —',
        options: [
          '$1.10 \\times 10^{-34}$ m, the same register as a cricket ball\u2019s',
          '0.727 pm, a thousandth of a nanometre',
          '7.27 nm, ten times atomic size',
          '0.727 nm, atomic-scale and able to diffract off a crystal',
        ],
        answer: 3,
        explain: 'The pinned walk: $\\lambda = h/mv = 6.626 \\times 10^{-34} \\div (9.109 \\times 10^{-31} \\times 10^{6}) = 7.27 \\times 10^{-10}$ m = 0.727 nm. Option two slips the decimal a thousandfold, option three slips it tenfold, and option one is the cricket ball\u2019s wavelength, which sits dozens of decades lower. Only 0.727 nm lands beside the $10^{-10}$ m spacings that let Davisson and Germer diffract electrons in 1927.' },
      { q: 'An electron is confined to atomic size, $\\Delta x = 10^{-10}$ m. What does the uncertainty principle force?',
        options: [
          '$\\Delta v \\approx 5.79 \\times 10^{-5}$ m/s — negligible, so orbits survive',
          '$\\Delta v$ exactly equal to the orbital speed $2.18 \\times 10^{6}$ m/s',
          '$\\Delta v \\geq 5.79 \\times 10^{5}$ m/s — over a quarter of the orbital speed, so no classical orbit survives',
          'Nothing; the principle applies only to photons',
        ],
        answer: 2,
        explain: 'The pinned walk: $\\Delta p \\geq h/4\\pi\\Delta x = 6.626 \\times 10^{-34} \\div (4\\pi \\times 10^{-10}) = 5.27 \\times 10^{-25}$ kg·m/s, then $\\Delta v = \\Delta p/m = 5.27 \\times 10^{-25} \\div 9.109 \\times 10^{-31} = 5.79 \\times 10^{5}$ m/s. Against the $2.18 \\times 10^{6}$ m/s orbital speed that is a ratio of 0.27 — a quarter of the trajectory\u2019s own speed lives in unavoidable blur. Option four misstates the principle\u2019s reach: it governs matter waves, which is exactly why the orbit collapses.' },
      { q: 'In the orbital picture, what does $\\psi^2$ mean?',
        options: [
          'The probability density — the odds per unit volume of finding the electron at each location',
          'The exact position of the electron, updated every instant',
          'The speed of the electron on its track',
          'The wavelength of the electron, computed from $h/mv$',
        ],
        answer: 0,
        explain: '$\\psi^2$ is the square of the wavefunction: at every point it gives the probability density — how likely a probe is to find the electron there, per unit volume. That is why the orbital is drawn as a cloud, densest near the nucleus for an s orbital, with no path inside it. Options two and three reassert the retired orbit language that the uncertainty walk forbids, and option four describes $\\lambda = h/mv$, a different quantity entirely.' },
      { q: 'Hydrogen\u2019s spectral lines split in magnetic fields (Zeeman) and electric fields (Stark). What could the Bohr model do?',
        options: [
          'Predict both splittings exactly from the orbit radii and speeds',
          'Only patch them case by case — it had no internal machinery to predict either splitting',
          'Nothing was observed; fields leave spectral lines unchanged',
          'Explain them with the cricket ball\u2019s de Broglie wavelength',
        ],
        answer: 1,
        explain: 'The orbits carried no orientation or internal structure for a field to act on, so the splittings had to be described after measurement, with rules bolted on — patches, not predictions. Option one credits the model with machinery it never had; option two denies bench observations that were real and reproducible; option three confuses matter waves with field splittings, which are unrelated mechanisms. The honest register: qualitative evidence of structure the orbit picture could not see.' },
    ] },
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Use the photon pocket knife to find the energy of a 500 nm photon, then decide whether such a photon can eject an electron from a metal with work function $W_0 = 2.00$ eV — and if so, what kinetic energy the electron leaves with.',
          solution: ['Split the tool: $E(\\text{eV}) = 1240/\\lambda(\\text{nm})$ with $\\lambda = 500$ nm.',
            'Take the division: $E = 1240 \\div 500 = 2.48$ eV.',
            'Check against the fee: 2.48 eV > 2.00 eV, so the photon pays the work function.',
            'So, the leftover rides out as kinetic energy: $KE = 2.48 - 2.00 = 0.48$ eV.',
            'Hence a 500 nm photon carries 2.48 eV and just barely ejects an electron, leaving it 0.48 eV — the barely row of the lesson\u2019s pocket-knife table.'],
          answer: 'E = 2.48 eV; yes — it ejects, with KE = 0.48 eV' },
        { q: 'An electron moves at $10^{6}$ m/s. Compute its de Broglie wavelength ($h = 6.626 \\times 10^{-34}$ J·s, $m = 9.109 \\times 10^{-31}$ kg) and state whether the result is atomic-scale.',
          solution: ['Split the relation: $\\lambda = h/mv$.',
            'Take the denominator: $mv = 9.109 \\times 10^{-31} \\times 10^{6} = 9.109 \\times 10^{-25}$ kg·m/s.',
            'Now, the division: $\\lambda = 6.626 \\times 10^{-34} \\div 9.109 \\times 10^{-25} = 7.27 \\times 10^{-10}$ m.',
            'Check the register: $7.27 \\times 10^{-10}$ m = 0.727 nm — the size of atoms themselves, right beside the $10^{-10}$ m spacings crystals offer.',
            'Hence $\\lambda = 0.727$ nm, atomic-scale — which is why crystal diffraction (Davisson–Germer, 1927) can see the wave.'],
          answer: 'λ = 7.27 × 10⁻¹⁰ m = 0.727 nm — atomic-scale' },
      ] },
      { level: 'L3', questions: [
        { q: 'Light of wavelength 400 nm falls on a metal whose work function is $W_0 = 2.00$ eV. Compute the photon energy, the maximum kinetic energy of the ejected electrons, and the threshold wavelength of the metal.',
          solution: ['Split the ledger: photon first, fee second, kinetic energy is what survives.',
            'Take the photon energy: $E = 1240/400 = 3.10$ eV.',
            'Now, the escape fee: $W_0 = 2.00$ eV is the minimum cost of leaving the surface.',
            'So, the kinetic energy: $KE_{\\max} = 3.10 - 2.00 = 1.10$ eV — the pinned walk.',
            'Check the threshold: $\\lambda_0 = 1240/2.00 = 620$ nm; 400 nm sits well below it, so ejection is comfortable.',
            'Hence $KE_{\\max} = 1.10$ eV and the metal\u2019s threshold is 620 nm.'],
          answer: 'E = 3.10 eV; KE_max = 1.10 eV; λ₀ = 620 nm',
          figures: [{ caption: 'The KE ledger for this solution: a 400 nm photon arrives with 3.10 eV, the metal charges a 2.00 eV escape fee, and the electron leaves with 1.10 eV — while the threshold note shows 620 nm is the metal\u2019s boundary.', svg: fchem3ESvg(680, 300, 'Kinetic energy ledger for the photoelectric solution: a 400 nanometre photon arrives with 3.10 electronvolts, the metal charges a 2.00 electronvolt work function, the electron leaves with 1.10 electronvolts, and the threshold wavelength is 620 nanometres', [
            fE3Txt(340, 26, 'THE KE LEDGER FOR THE 400 nm PHOTON', 12.5, fcE.ink, 'middle', '700'),
            fE3Box(40, 48, 600, 54, fcE.panel, fcE.teal),
            fE3Txt(340, 80, 'photon arrives: E = 1240 ÷ 400 = 3.10 eV', 12, fcE.ink, 'middle', '700'),
            fE3Box(40, 114, 600, 54, fcE.panel2, fcE.amber),
            fE3Txt(340, 146, 'escape fee charged: W0 = 2.00 eV', 12, fcE.amber, 'middle', '700'),
            fE3Box(40, 180, 600, 54, fcE.panel, fcE.orange),
            fE3Txt(340, 212, 'what survives: KE = 3.10 − 2.00 = 1.10 eV', 12, fcE.orange, 'middle', '700'),
            fE3Box(40, 246, 600, 40, fcE.paper, fcE.sep),
            fE3Txt(340, 271, 'threshold λ0 = 1240 ÷ 2.00 = 620 nm — 400 nm is well on the ejecting side', 10.5, fcE.tealInk),
          ]) }] },
        { q: 'The uncertainty principle pins an electron to $\\Delta x = 10^{-10}$ m. Work out the minimum momentum spread $\\Delta p$, the minimum speed spread $\\Delta v$, and compare $\\Delta v$ with the Bohr orbital speed $2.18 \\times 10^{6}$ m/s. State the honest conclusion about orbits.',
          solution: ['Split the principle: $\\Delta x \\cdot \\Delta p \\geq h/4\\pi$, so $\\Delta p \\geq h/4\\pi\\Delta x$.',
            'Take the floor: $\\Delta p = 6.626 \\times 10^{-34} \\div (4\\pi \\times 10^{-10}) = 5.27 \\times 10^{-25}$ kg·m/s.',
            'Now, the speed spread: $\\Delta v = \\Delta p/m = 5.27 \\times 10^{-25} \\div 9.109 \\times 10^{-31} = 5.79 \\times 10^{5}$ m/s.',
            'Check against the orbit: $5.79 \\times 10^{5} \\div 2.18 \\times 10^{6} = 0.27$ — over a quarter of the orbital speed.',
            'So, the honest conclusion: with that much blur in the speed itself, no classical trajectory is a statement the atom allows.',
            'Hence $\\Delta p \\geq 5.27 \\times 10^{-25}$ kg·m/s, $\\Delta v \\geq 5.79 \\times 10^{5}$ m/s, ratio 0.27 — the orbit collapses into a cloud.'],
          answer: 'Δp ≥ 5.27 × 10⁻²⁵ kg·m/s; Δv ≥ 5.79 × 10⁵ m/s; 0.27 of the orbital speed — orbits collapse' },
      ] },
      { level: 'L5', questions: [
        { q: 'Two beams, one at 400 nm and one at 700 nm, strike the same metal ($W_0 = 2.00$ eV). Compute what each photon can deliver, explain why one beam ejects electrons and the other cannot regardless of intensity, and connect the result to the threshold wavelength.',
          solution: ['Split the pair: compute each photon energy first — the intensity never changes what one photon carries.',
            'Take the 400 nm photon: $E = 1240/400 = 3.10$ eV > 2.00 eV, so it ejects with $KE = 3.10 - 2.00 = 1.10$ eV.',
            'Take the 700 nm photon: $E = 1240/700 = 1.77$ eV < 2.00 eV — it cannot pay the escape fee at all.',
            'Now, the intensity point: brighter light means more photons per second, not stronger ones; a sub-threshold photon stays sub-threshold however many arrive.',
            'Check the threshold: $\\lambda_0 = 1240/2.00 = 620$ nm sits between the two beams — 400 nm is on the ejecting side, 700 nm on the silent side.',
            'Hence 400 nm ejects electrons at 1.10 eV while 700 nm ejects none: frequency decides whether, intensity decides how many.'],
          answer: '400 nm: KE = 1.10 eV (ejects); 700 nm: no ejection at any intensity; threshold λ₀ = 620 nm',
          figures: [{ caption: 'The threshold walk for this solution: on a wavelength axis, 400 nm sits left of the 620 nm boundary with 3.10 eV in hand, while 700 nm sits on the silent side with only 1.77 eV — the fee stays unpaid.', svg: fchem3ESvg(680, 300, 'Threshold-wavelength walk for the two-beam question: on a wavelength axis from 400 to 800 nanometres with the 620 nanometre threshold marked, the 400 nanometre photon at 3.10 electronvolts ejects electrons with 1.10 electronvolts, while the 700 nanometre photon at 1.77 electronvolts cannot pay the 2.00 electronvolt fee', [
            fE3Txt(340, 26, 'THE THRESHOLD WALK ON A WAVELENGTH AXIS', 12.5, fcE.ink, 'middle', '700'),
            fE3Txt(418, 62, 'threshold λ0 = 620 nm', 10.5, fcE.red, 'middle', '700'),
            fE3Line(418, 70, 418, 196, fcE.red, 2, '5 4'),
            fE3Txt(172, 100, '400 nm photon: 3.10 eV', 10, fcE.green, 'middle', '700'),
            fE3Txt(172, 117, 'pays the fee, KE = 1.10 eV', 10, fcE.green),
            fE3Txt(508, 100, '700 nm photon: 1.77 eV', 10, fcE.orange, 'middle', '700'),
            fE3Txt(508, 117, 'fee unpaid — no electrons', 10, fcE.orange),
            `<rect x="60" y="150" width="358" height="50" fill="${fcE.teal}" fill-opacity="0.15"/>`,
            `<rect x="418" y="150" width="202" height="50" fill="${fcE.red}" fill-opacity="0.12"/>`,
            fE3Txt(240, 182, 'ejecting side', 10, fcE.tealInk, 'middle', '700'),
            fE3Txt(519, 182, 'silent side', 10, fcE.red, 'middle', '700'),
            fE3Arrow(60, 200, 626, 200, fcE.ink, 2),
            fE3Circle(172, 200, 7, fcE.green), fE3Circle(418, 200, 7, fcE.red), fE3Circle(508, 200, 7, fcE.orange),
            fE3Line(172, 196, 172, 204, fcE.ink, 1.5), fE3Txt(172, 222, '400', 9.5, fcE.ink),
            fE3Line(284, 196, 284, 204, fcE.ink, 1.5), fE3Txt(284, 222, '500', 9.5, fcE.ink),
            fE3Line(396, 196, 396, 204, fcE.ink, 1.5), fE3Txt(396, 222, '600', 9.5, fcE.ink),
            fE3Line(508, 196, 508, 204, fcE.ink, 1.5), fE3Txt(508, 222, '700', 9.5, fcE.ink),
            fE3Line(620, 196, 620, 204, fcE.ink, 1.5), fE3Txt(620, 222, '800', 9.5, fcE.ink),
            fE3Txt(340, 244, 'wavelength (nm)', 10, fcE.ink),
            fE3Txt(340, 274, 'left of 620 nm photons carry more than 2.00 eV; right of it, never — intensity cannot help', 10.5, fcE.tealInk),
          ]) }] },
        { q: 'Compute the ratio of the de Broglie wavelength of an electron to that of a 0.15 kg cricket ball when both move at 40 m/s ($m_e = 9.109 \\times 10^{-31}$ kg), then explain why Davisson and Germer saw electron diffraction in 1927 but cricket-ball diffraction has never been seen.',
          solution: ['Split the ratio: both share $h$ and $v$, so $\\lambda_e/\\lambda_{\\text{ball}} = m_{\\text{ball}}/m_e$ — the ratio is pure mass.',
            'Take the division: $0.15 \\div 9.109 \\times 10^{-31} = 1.65 \\times 10^{29}$.',
            'Check the electron alone: at 40 m/s its wavelength is $6.626 \\times 10^{-34} \\div (9.109 \\times 10^{-31} \\times 40) = 1.82 \\times 10^{-5}$ m; speed it up to $10^{6}$ m/s (the pinned walk) and $\\lambda$ shrinks to 0.727 nm, right beside the $10^{-10}$ m scale of crystal spacings.',
            'Now, the ball\u2019s wavelength: $\\lambda = 6.626 \\times 10^{-34} \\div (0.15 \\times 40) = 1.10 \\times 10^{-34}$ m — the pinned speck.',
            'So, the observability verdict: the electron\u2019s wavelength can be steered into atomic ranges where crystals act as gratings (Davisson–Germer, 1927); the ball\u2019s $1.10 \\times 10^{-34}$ m sits 24 orders of magnitude below that — no grating that small can exist.',
            'Hence the ratio is about $1.65 \\times 10^{29}$ and diffraction belongs to electrons, not cricket balls: same formula, same constant, different worlds.'],
          answer: 'ratio λ_e/λ_ball ≈ 1.65 × 10²⁹ (pure mass ratio); electron diffraction is observable, the ball\u2019s λ = 1.10 × 10⁻³⁴ m never is' },
      ] },
    ] },
  ],
}

export const lessonFchem3R: Lesson = {
  id: 'fchem-unit-3-review',
  number: '3.R',
  title: 'Unit 3 Completion Review',
  concepts: [
    'The model ladder recapitulated',
    'The Bohr arithmetic census',
    'The address system',
    'The isotope ledger',
    'The limits inventory',
    'The exam register',
  ],
  objectives: [
    'Re-walk the chapter\u2019s pinned arithmetic in one sitting: ladder dates and masses, Bohr levels, shell capacities, isotope ladders and limits walks.',
    'Connect the five lessons as one story of evidence rescuing models, rung by rung.',
    'Rehearse the exam register honestly: state your depth in one clause, and know where each school value ends.',
    'Name what chapter 4 inherits from the address system as the periodic table\u2019s grammar.',
  ],
  prerequisites: ['fchem-model-ladder', 'fchem-bohr-spectrum', 'fchem-electron-address', 'fchem-isotopes-counted', 'fchem-bohr-limits'],
  sources: ['ncert-class11-chem-u2', 'openstax-chem2e-ch6'],
  blocks: [
    { kind: 'para', text: "This chapter deserves to be read in one breath before it is drilled in pieces. Five lessons, five rungs: Dalton's 1803 spheres, Thomson's 1897 electron, Rutherford's 1911 nucleus, Bohr's 1913 orbits and the neutron of 1932. Each rung began as a guess that the evidence of its day could not kill, and each rung ended when a new experiment walked straight through it. That rhythm — model, test, rescue — is the whole story of Unit 3, and every number you are about to re-walk was earned somewhere on the climb. Before the rehearsal begins, set the bench the way the picture below does: a prism to split light into the lines Bohr explained, model spheres standing in for the ladder itself, a blank notebook waiting for the census tables, and a brass spectroscope for the honest cross-checks that every pinned number in this review has already survived. A review is not a summary; it is a rehearsal, and the props matter." },
    { kind: 'image', src: '/figures/foundation-chemistry/fchem-3R-bench.webp', alt: "Study desk still life with a prism catching a beam, model spheres on a stand, an open blank notebook and a brass spectroscope", caption: "The review bench: prism, model spheres, blank notebook and brass spectroscope — the props behind every number re-walked in this lesson." },

    { kind: 'heading', text: 'One ladder, five rescues' },
    { kind: 'para', text: "The ladder census is the spine of the unit, so walk it once more with the numbers attached. Dalton's 1803 spheres earned their place by explaining the conservation of mass and the constant-composition laws: if matter is built from indivisible atoms of fixed mass, those laws follow. Thomson's 1897 cathode-ray deflections measured the electron's charge-to-mass ratio, $e/m = 1.758820 \\times 10^{11}$ C/kg, a number so large that the electron had to be far lighter than any atom — and the proton-to-electron mass ratio of 1836 later confirmed it, one proton outweighing 1836 electrons. Rutherford's 1911 alpha-scattering result rescued the atom from Thomson's diffuse pudding: alpha rays bounced back, so nearly all the positive charge and mass had to sit in a tiny dense nucleus. Bohr's 1913 orbits then rescued the nucleus from its own collapse by borrowing a quantum rule from light itself. And the neutron of 1932 closed the ledger: once the nucleus carried nearly all the mass, isotopes demanded a neutral particle that could add mass without adding charge." },
    { kind: 'para', text: "The climb map below compresses that story into five boxes and four arrows. Read it left to right in time and top to bottom in confidence: the earliest boxes carry the boldest claims and the weakest instruments, the later boxes carry sharper evidence. Each arrow is an experiment, not an opinion — deflections for 1897, alpha bounces for 1911, line spectra for 1913, isotope masses for 1932. Keep this picture in mind through every section that follows, because the review will keep asking the same two questions: which rung does this number live on, and which experiment put it there?" },
    { kind: 'figure', caption: "The whole-ladder climb from Dalton's 1803 spheres to the 1932 neutron, each rung installed by its evidence.", svg: fchemRSvg3(800, 340, 'Climb map of the atomic model ladder: Dalton 1803, electron 1897, nucleus 1911, Bohr 1913, neutron 1932, each rung installed by evidence', [
      fR3Box(8, 216, 140, 96, fcR.panel, fcR.amber),
      fR3Txt(78, 238, '1803', 15, fcR.amber, 'middle', '700'),
      fR3Txt(78, 256, 'Dalton', 13, fcR.ink, 'middle', '700'),
      fR3Txt(78, 274, 'indivisible spheres', 10, fcR.mid, 'middle', '400'),
      fR3Txt(78, 292, 'mass laws as proof', 10, fcR.mid, 'middle', '400'),
      fR3Box(168, 180, 140, 96, fcR.panel2, fcR.orange),
      fR3Txt(238, 202, '1897', 15, fcR.orange, 'middle', '700'),
      fR3Txt(238, 220, 'Electron', 13, fcR.ink, 'middle', '700'),
      fR3Txt(238, 238, 'cathode rays: e/m =', 10, fcR.mid, 'middle', '400'),
      fR3Txt(238, 256, '1.758820 × 10^11 C/kg', 10, fcR.mid, 'middle', '400'),
      fR3Box(328, 144, 140, 96, fcR.panel, fcR.red),
      fR3Txt(398, 166, '1911', 15, fcR.red, 'middle', '700'),
      fR3Txt(398, 184, 'Nucleus', 13, fcR.ink, 'middle', '700'),
      fR3Txt(398, 202, 'alpha rays bounce back', 10, fcR.mid, 'middle', '400'),
      fR3Txt(398, 220, 'tiny dense core', 10, fcR.mid, 'middle', '400'),
      fR3Box(488, 108, 140, 96, fcR.panel2, fcR.tealInk),
      fR3Txt(558, 130, '1913', 15, fcR.tealInk, 'middle', '700'),
      fR3Txt(558, 148, 'Bohr orbits', 13, fcR.ink, 'middle', '700'),
      fR3Txt(558, 166, 'quantized orbits fit', 10, fcR.mid, 'middle', '400'),
      fR3Txt(558, 184, 'the line spectra', 10, fcR.mid, 'middle', '400'),
      fR3Box(648, 72, 140, 96, fcR.panel, fcR.green),
      fR3Txt(718, 94, '1932', 15, fcR.green, 'middle', '700'),
      fR3Txt(718, 112, 'Neutron', 13, fcR.ink, 'middle', '700'),
      fR3Txt(718, 130, 'isotope masses close', 10, fcR.mid, 'middle', '400'),
      fR3Txt(718, 148, 'the ledger at last', 10, fcR.mid, 'middle', '400'),
      fR3Arrow(148, 260, 166, 232, fcR.ink, 1.8),
      fR3Arrow(308, 224, 326, 196, fcR.ink, 1.8),
      fR3Arrow(468, 188, 486, 160, fcR.ink, 1.8),
      fR3Arrow(628, 152, 646, 124, fcR.ink, 1.8),
      fR3Txt(400, 332, 'each rung is installed by experiment, not by opinion', 10, fcR.mid, 'middle', '400'),
    ]) },
    { kind: 'table', caption: 'The ladder census at a glance.', head: ['Year', 'Rung', 'Evidence', 'Pinned number'], rows: [
      ['1803', "Dalton's spheres", 'mass laws', 'indivisible atoms'],
      ['1897', 'electron', 'cathode-ray deflection', '$e/m = 1.758820 \\times 10^{11}$ C/kg'],
      ['1911', 'nucleus', 'alpha-scattering bounces', 'proton/electron mass ratio 1836'],
      ['1913', 'Bohr orbits', 'line spectra', '$E_n = -13.6/n^2$ eV'],
      ['1932', 'neutron', 'isotope masses', 'ledger closes'],
    ] },
    { kind: 'callout', tone: 'historical', title: 'The fourteen-year republic of plum pudding', text: "Thomson's model spread positive charge through a sphere with electrons dotted inside, and it survived from 1897 to 1911 because no experiment had squeezed it hard enough. Alpha particles were expected to drift through such a sphere with gentle deflections; instead a few bounced backward, which is only possible if the positive charge is packed into something very small and very heavy. The rescuing experiment is always messier than the model it corrects — remember that when a drill question hands you a strange observation and asks which model it kills." },
    { kind: 'para', text: "The mass census deserves its own re-run, because two of its numbers do completely different jobs. The ratio $e/m = 1.758820 \\times 10^{11}$ C/kg is enormous — compare it with any ion you have met in chapter 2 — and its sheer size is the argument: no charged particle carrying a whole atom's mass could bend that far in Thomson's fields, so the carriers of cathode rays had to be thousands of times lighter than hydrogen. The proton-to-electron mass ratio 1836 then finishes the thought in the opposite direction: whatever balances the electron's charge inside the atom must outweigh it by nearly two thousand times, which is exactly where the nucleus of 1911 put that charge. One number finds the electron, the other locates the mass — hold them as a pair and the ladder's shape stops being a story and becomes an inference." },

    { kind: 'heading', text: 'The Bohr census, re-run' },
    { kind: 'para', text: "Bohr's rung is the chapter's arithmetic engine, and its census deserves a full re-run. One division, $E_n = -13.6/n^2$ eV, prints all four pinned levels: $-13.6$ eV at n = 1, $-3.40$ eV at n = 2, $-1.511$ eV at n = 3 and $-0.850$ eV at n = 4. One multiplication, $r_n = 52.9 n^2$ pm, prints the radii 52.9, 211.6 and 476.1 pm for the first three orbits. One division of speed, $v_n = 2.18 \\times 10^6/n$ m/s, says the ground-state electron moves at 2.18 × 10^6 m/s — a number you will need again in the limits inventory. Climbing from the ground level to the free-electron line costs the ionization energy, 13.6 eV, which on the chapter's conversion is exactly $2.18 \\times 10^{-18}$ J. Notice the echo: the same 2.18 appears in the speed census and the energy census, because both trace back to the same hydrogen constants." },
    { kind: 'table', caption: 'The Bohr level census, all four pinned levels.', head: ['Level', 'Energy (eV)', 'Radius (pm)', 'Orbital speed (m/s)'], rows: [
      ['n = 1', '$-13.6$', '52.9', '$2.18 \\times 10^{6}$'],
      ['n = 2', '$-3.40$', '211.6', '$1.09 \\times 10^{6}$'],
      ['n = 3', '$-1.511$', '476.1', '$7.27 \\times 10^{5}$'],
      ['n = 4', '$-0.850$', '846.4', '$5.45 \\times 10^{5}$'],
    ] },
    { kind: 'para', text: "Read the census as a shape, not just as rows. The radii grow as $n^2$ — 52.9, 211.6, 476.1 pm — so the atom balloons outward faster and faster; the speeds shrink as $1/n$ — 2.18, 1.09, 0.73, 0.55 in units of $10^{6}$ m/s — so the outer electron crawls compared with the inner one; and the energies crowd toward zero, because $-13.6/n^2$ squeezes the upper levels ever closer to the free-electron line. Those three shapes are one fact wearing three coats: the farther the electron lives from the nucleus, the more loosely it is held and the more slowly it moves. When the strip figure shows the upper levels bunched together, that bunching is not a drawing flaw — it is the physics itself, and it is why the ionization energy is set by the deep ground level alone." },
    { kind: 'para', text: "The strip below plots those four levels to scale, with the free-electron line at zero on top. Two arrows carry the lesson's most examinable story. The red arrow is the Hα jump, electron from n = 3 down to n = 2, releasing a photon of 1.889 eV that lands on the 656 nm red line of hydrogen's spectrum. The orange arrow is the full climb: ionization, 13.6 eV, from the ground level to freedom." },
    { kind: 'figure', caption: "The Bohr level census strip: four pinned levels, the Hα jump of 1.889 eV landing at 656 nm, and the 13.6 eV ionization climb.", svg: fchemRSvg3(800, 340, 'Bohr level census strip: levels at −13.6, −3.40, −1.511 and −0.85 eV, the Hα jump of 1.889 eV at 656 nm, and the 13.6 eV ionization arrow to the free-electron line', [
      fR3Line(130, 40, 640, 40, fcR.amber, 2, '6 4'),
      fR3Txt(646, 44, 'free electron, 0 eV', 11, fcR.amber, 'start', '600'),
      fR3Line(130, 56, 640, 56, fcR.mid, 1.8),
      fR3Txt(122, 60, 'n = 4, −0.85 eV', 11, fcR.ink, 'end', '600'),
      fR3Line(130, 69, 640, 69, fcR.mid, 1.8),
      fR3Txt(122, 73, 'n = 3, −1.511 eV', 11, fcR.ink, 'end', '600'),
      fR3Line(130, 105, 640, 105, fcR.mid, 1.8),
      fR3Txt(122, 109, 'n = 2, −3.40 eV', 11, fcR.ink, 'end', '600'),
      fR3Line(130, 300, 640, 300, fcR.red, 1.8),
      fR3Txt(122, 304, 'n = 1, −13.6 eV', 11, fcR.ink, 'end', '600'),
      fR3Arrow(560, 69, 560, 105, fcR.red, 2),
      fR3Txt(652, 73, 'Hα: 3 → 2', 12, fcR.red, 'start', '700'),
      fR3Txt(652, 90, '1.889 eV', 12, fcR.red, 'start', '600'),
      fR3Txt(652, 107, '656 nm light', 12, fcR.red, 'start', '600'),
      fR3Arrow(200, 300, 200, 30, fcR.orange, 1.8),
      fR3Txt(214, 28, 'ionization: 13.6 eV = 2.18 × 10^−18 J', 11, fcR.orange, 'start', '700'),
      fR3Txt(400, 326, 'radii: 52.9 / 211.6 / 476.1 pm for n = 1, 2, 3 — speed at n = 1: 2.18 × 10^6 m/s', 11, fcR.mid, 'middle', '400'),
    ]) },
    { kind: 'formula', name: 'Bohr energy census', latex: 'E_n = -\\frac{13.6}{n^2}\\ \\text{eV}', note: 'one division prints all four pinned levels: −13.6, −3.40, −1.511 and −0.85 eV.' },
    { kind: 'formula', name: 'Bohr radius and speed censuses', latex: 'r_n = 52.9\\, n^2\\ \\text{pm}, \\qquad v_n = \\frac{2.18 \\times 10^{6}}{n}\\ \\text{m/s}', note: 'radii 52.9, 211.6, 476.1 pm; the ground-state speed 2.18 × 10^6 m/s returns in the limits inventory.' },
    { kind: 'formula', name: 'The ionization pin', latex: '13.6\\ \\text{eV} = 2.18 \\times 10^{-18}\\ \\text{J}', note: 'the full climb from n = 1 to the free-electron line, in both unit systems.' },
    { kind: 'derivation', title: 'The Hα line, re-derived', statement: 'E_n = -\\frac{13.6}{n^2}\\ \\text{eV}', steps: [
      { label: 'Split', formula: '\\Delta E = E_3 - E_2 = -\\frac{13.6}{9} + \\frac{13.6}{4}\\ \\text{eV}', explanation: 'the photon carries exactly the gap between the two pinned levels, so subtract the shallower binding from the deeper one.' },
      { label: 'Take', formula: '\\Delta E = 13.6 \\times \\left(\\frac{1}{4} - \\frac{1}{9}\\right) = 13.6 \\times \\frac{5}{36} = 1.889\\ \\text{eV}', explanation: 'one common denominator turns the two fractions into the difference 5/36, and the pinned ground energy does the rest.' },
      { label: 'Check', explanation: 'the product is the pinned photon energy 1.889 eV, which lands on the 656 nm red line of hydrogen — the school value for Hα.' },
    ], result: '\\Delta E = 1.889\\ \\text{eV} \\Rightarrow \\lambda = 656\\ \\text{nm (school value)}' },
    { kind: 'para', text: "One honesty clause belongs beside every Bohr number you quote. The Rydberg check gives 656.5 nm in vacuum against the observed 656.3 nm in air; the air-wavelength subtlety sits beyond school depth, so the register habit is to quote 656 nm as the school value and say so in one clause. The same habit protects the levels themselves: $-1.511$ eV is a three-decimal pin, not a rounded guess, and writing −1.51 where the census says −1.511 will cost marks in a fill-in drill." },

    { kind: 'heading', text: 'The address system' },
    { kind: 'para', text: "Lesson 3.3 turned the census into an address book. The capacity rule $2n^2$ assigns each shell a maximum: 2, 8, 18 and 32 electrons for n = 1, 2, 3 and 4. Inside each shell the subshells carry their own rhythm — s, p, d and f hold 2, 6, 10 and 14 electrons — and the two rhythms lock together because a shell n contains exactly n subshells. The M shell, for instance, splits into 3s, 3p and 3d, and $2 + 6 + 10 = 18$ closes it. This is the grammar every configuration is written in, from the neat closure of argon to the famous exceptions." },
    { kind: 'table', caption: 'The capacity ladder.', head: ['Shell', 'n', '$2n^2$', 'Subshells', 'Subshell capacities'], rows: [
      ['K', '1', '2', '1s', '2'],
      ['L', '2', '8', '2s, 2p', '2, 6'],
      ['M', '3', '18', '3s, 3p, 3d', '2, 6, 10'],
      ['N', '4', '32', '4s, 4p, 4d, 4f', '2, 6, 10, 14'],
    ] },
    { kind: 'para', text: "Two pinned addresses do most of the exam work. Argon, Z = 18, closes its ledger exactly: $1s^2 2s^2 2p^6 3s^2 3p^6$ — eighteen electrons, a full L and M story, which is why argon refuses to react. Iron, Z = 26, shows the d-block at work: after argon's eighteen, fill $4s^2$ and then six into 3d, giving $1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^6$. And two exceptions prove the rule is a tendency, not a law: chromium promotes one 4s electron into 3d to reach the half-filled $4s^1 3d^5$, and copper goes further to the filled $4s^1 3d^{10}$. Half-filled and filled subshells carry extra stability — that is the honest school-depth language for both exceptions." },
    { kind: 'callout', tone: 'insight', title: 'Why the exceptions are not surprises', text: "The 4s and 3d levels lie so close in energy that the ledger can tip either way near the balance point. Chromium and copper are the two pinned examples where a half-filled or filled 3d subshell wins the exchange. If a drill asks for Fe's configuration, no promotion happens; if it asks for Cr or Cu, exactly one 4s electron promotes. Learn the pattern, not a longer list." },
    { kind: 'para', text: "Audit every address the same two ways before you trust it. Count the superscripts: for iron that is 2 + 2 + 6 + 2 + 6 + 2 + 6 = 26, which must equal Z exactly, because a configuration that miscounts is wrong no matter how tidy it looks. Then check the fill order: the 4s seats take occupants before 3d does, which is why the d-block opens only after the fourth period begins. The two audits catch the two classic errors — a dropped seat and an out-of-turn seat — and both take under ten seconds once the habit is set. In a drill, write the address, run the count, and only then move on; the ten seconds buy the marks." },

    { kind: 'heading', text: 'The isotope ledger' },
    { kind: 'para', text: "The 1932 rung makes lesson 3.4 possible: once the neutron exists, isotopes stop being a mystery and become bookkeeping. Same element, same Z, different A — extra neutrons add mass without touching the charge. Hydrogen's ladder is the pinned example every register quotes: mass numbers 1, 2 and 3, the named rungs protium, deuterium and tritium. Chlorine's ledger prints 35.5 as the school value because the element is a weighted average of its two main isotopes; the precise table carries 35.45, and the register habit is to name both depths. Carbon's average is carried to 12.011 and oxygen's to 16.00 — decimals that look fussy until you remember they are honest weighted averages, not rounded guesses." },
    { kind: 'table', caption: 'The isotope ladders.', head: ['Element', 'Isotopes named', 'Register prints', 'Honest depth note'], rows: [
      ['Hydrogen', '1, 2, 3 (protium, deuterium, tritium)', 'mass 1 in use', 'the isotope ladder itself'],
      ['Chlorine', 'the 35 and 37 pair', '35.5 (school)', 'precise value 35.45'],
      ['Carbon', 'C-12 anchors the mole', '12.011', 'weighted average carried to three decimals'],
      ['Oxygen', 'the oxygen family', '16.00', 'register keeps two decimals'],
    ] },
    { kind: 'formula', name: 'The C-12 mole tie', latex: '1\\ \\text{mol of C-12} = 12\\ \\text{g exactly}, \\quad N_A = 6.022 \\times 10^{23}\\ \\text{mol}^{-1}', note: 'the isotope ledger and the mole ledger are the same ledger read two ways.' },
    { kind: 'para', text: "The mole tie is the deepest sentence in the whole census: one mole of carbon-12 is 12 g exactly, and that definition fixes Avogadro's number at $6.022 \\times 10^{23}$ particles per mole. Nothing in that sentence is approximate except the measured value of $N_A$ itself — the 12 g is the definition, the $6.022 \\times 10^{23}$ is the counted consequence. When a drill asks why atomic masses are dimensionless ratios but molar masses carry grams, the answer is this tie: the C-12 rung carries both ledgers at once." },
    { kind: 'para', text: "Hydrogen's three-rung ladder is worth a slow look precisely because it is the only element whose isotopes carry names. Protium, the mass-1 rung, is ordinary hydrogen; deuterium at mass 2 and tritium at mass 3 are the named heavier rungs, and the ledger still reads near 1 because the heavy rungs are rare guests in any natural sample. That is the general lesson of the whole ledger: an atomic mass is a statement about a mixture, and only a mixture with very heavy minority members — or very few of them — can average close to its lightest rung. Chlorine's 35.45 sits almost midway between its pair precisely because both isotopes are abundant; hydrogen sits near 1 precisely because they are not. The averages narrate the abundances, if you let them talk." },
    { kind: 'callout', tone: 'definition', title: 'School value vs precise value', text: "A school value is the rounded number the classroom register quotes — chlorine 35.5, carbon 12.0, oxygen 16. A precise value carries the honest decimals — chlorine 35.45, carbon 12.011, oxygen 16.00. Both are correct at their own depth. The exam register never mixes them silently: it states the depth in one clause, every time." },

    { kind: 'heading', text: 'The limits inventory' },
    { kind: 'para', text: "Lesson 3.5 is where the ladder stops climbing, and its census is a list of three honest walks. First, the uncertainty walk: pin an electron to atomic size, $\\Delta x = 10^{-10}$ m, and the uncertainty product hands back $\\Delta v = 5.79 \\times 10^{5}$ m/s of speed blur. Compare that with the pinned orbital speed $2.18 \\times 10^{6}$ m/s and the blur is 0.27 of the orbit itself — a quarter of the orbit's speed is unknown, so a definite circular path is gone as an address. Second, the de Broglie walk: an electron moving at $10^{6}$ m/s carries a wavelength of 0.727 nm, the same scale as atomic spacings, which is why electrons diffract instead of dotting around orbits." },
    { kind: 'para', text: "Third, the photon census: light of 400, 500 and 700 nm carries $3.10$, $2.48$ and $1.77$ eV per photon. Those three numbers run the photoelectric story: on a metal whose work function is 2.00 eV, the threshold sits at 620 nm, so 400 nm and 500 nm photons eject electrons with kinetic energies 1.10 and 0.48 eV, while 700 nm fails by 0.23 eV no matter how bright the beam. The census is per-photon arithmetic — brightness changes how many electrons leave, not how much energy each one gets." },
    { kind: 'table', caption: 'The limits walks, all four pinned results.', head: ['Walk', 'Input', 'Output', 'Verdict'], rows: [
      ['Uncertainty', '$\\Delta x = 10^{-10}$ m', '$\\Delta v = 5.79 \\times 10^{5}$ m/s', '0.27 of the orbital speed'],
      ['de Broglie', 'electron at $10^{6}$ m/s', '$\\lambda = 0.727$ nm', 'the scale of atomic spacings'],
      ['Photon census', '400 / 500 / 700 nm', '3.10 / 2.48 / 1.77 eV', 'per-photon energy'],
      ['Threshold', '2.00 eV metal', '620 nm', '700 nm fails by 0.23 eV'],
    ] },
    { kind: 'formula', name: 'The uncertainty walk', latex: '\\Delta x \\cdot \\Delta v \\geq \\frac{h}{4\\pi m_e}', note: 'the pinned walk takes $\\Delta x = 10^{-10}$ m to $\\Delta v = 5.79 \\times 10^{5}$ m/s, which is 0.27 of $2.18 \\times 10^{6}$ m/s.' },
    { kind: 'formula', name: 'The photon census', latex: 'E = \\frac{hc}{\\lambda}', note: 'the census prints 3.10, 2.48 and 1.77 eV at 400, 500 and 700 nm; a 2.00 eV metal has its threshold at 620 nm.' },
    { kind: 'callout', tone: 'warn', title: 'What survives and what collapses', text: "The limits inventory does not delete Bohr — it relocates him. The level census $E_n = -13.6/n^2$ eV survives intact, because spectra are real; what collapses is the orbit as an address. A picture that cannot give a definite path and cannot dodge diffraction cannot also decide where the electron is. Chapter-level drills test exactly this boundary: expect Bohr arithmetic for spectra, and quantum-number addresses for structure — never an orbit doing both jobs." },

    { kind: 'heading', text: 'The connections' },
    { kind: 'para', text: "The five lessons are one story, and the connections run in three clean lines. Line one: 3.1 feeds 3.4. Once Rutherford's 1911 nucleus carried nearly all the mass in a tiny volume, the isotope problem became acute — same element, same charge, different mass — and only the 1932 neutron could close that ledger. The isotope ladder of hydrogen and the weighted averages of chlorine hang directly off the last rung of the model ladder." },
    { kind: 'para', text: "Line two: 3.2 feeds 3.5. The same level census that produced the beautiful 1.889 eV Hα photon also contains the orbital speed 2.18 × 10^6 m/s — and it is precisely that pinned speed against which the uncertainty blur of 5.79 × 10^5 m/s measures out to 0.27 and collapses the path. Bohr's greatest success and Bohr's collapse are the same arithmetic read twice. When you re-run the level census, you are also re-running the evidence that ended the orbit picture." },
    { kind: 'para', text: "Line three: 3.3 survives 3.5. The address system was never really about circles; it is about capacities — shells holding 2, 8, 18, 32 and subshells holding 2, 6, 10, 14. Those capacities migrate intact into the quantum model because quantum numbers, not orbits, do the addressing. That is why the argon and iron configurations you wrote in 3.3 remain correct after 3.5 demolition day: the grammar outlives the picture that taught it." },
    { kind: 'para', text: "Line four is the quietest and the easiest to miss: the limits inventory explains why the mole tie and the address system were able to sit side by side all along. Nothing in 3.3 or 3.4 ever claimed the electron follows a road; the census counted seats and weighed averages, and seats and averages are exactly what survive an uncertainty walk. That is the deepest pattern in the chapter — claims about counting survive, claims about paths do not — and it is worth one sentence of your own in the notebook: Bohr's energies stayed, Bohr's roads went, and everything the quantum model kept is arithmetic that never needed a road in the first place." },

    { kind: 'heading', text: 'The exam register' },
    { kind: 'para', text: "The NCERT class 11 Unit 2 line carries this chapter's load: structure of atom, from the subatomic particles through quantum numbers and electron configurations — the same five lessons you have just re-walked. The drills that follow are exam-style, written to rehearse the pinned censuses under question pressure; they are not official papers, and nothing here claims to be. What the register adds is a habit rather than a formula: state your depth in one clause. Write 'chlorine 35.5 (school; precise 35.45)' and you have answered at both depths honestly; write 'chlorine is about 35.5' and you have answered at neither." },
    { kind: 'callout', tone: 'exam', title: 'The register habit, in one clause', text: "Every pinned number in this chapter has a school depth and a precise depth: 656 nm with the 656.3 nm observed value beside it, chlorine 35.5 beside 35.45, 13.6 eV beside 2.18 × 10^−18 J. The habit costs one clause per answer and buys you the honesty the marking scheme actually rewards. Exam-style practice exists to make that clause automatic." },
    { kind: 'para', text: "Rehearse the habit now, on the three places it earns marks fastest. In spectrum questions, quote the school wavelength and name the observed one: 656 nm school, 656.3 nm observed in air, 656.5 nm vacuum. In mass questions, quote the register value and its precise neighbour: 35.5 and 35.45 for chlorine. In energy questions, quote both units at once: 13.6 eV equals $2.18 \\times 10^{-18}$ J. Three clauses, three honest answers, no invented precision anywhere." },
    { kind: 'para', text: "Timing advice belongs here too, because the register is also about pacing. The quiz below should take under four minutes and the exercises under twenty; both are calibrated to the censuses you have just re-run, so a question that sends you back more than one section is not a failure of speed but a signal of location — mark it, finish the paper, and repair the parent lesson the same day. And always close a chain with a Check line, even when nobody is marking it: re-count the electrons in the address, re-subtract the level gap, re-divide for the 0.27 fraction. A chain without a Check can be right by luck; a chain with one is right by construction. That closing line is the difference between hoping you can reproduce the census and knowing you can — and on the day of the paper, knowing is the only state worth being in." },

    { kind: 'heading', text: 'What chapter 4 inherits' },
    { kind: 'para', text: "The address system is the periodic table's grammar, and chapter 4 will speak it fluently. Shells become periods — the K, L and M shells filling in sequence is the same story as periods 1, 2 and 3 growing to 2, 8 and 8 elements. Subshells become blocks — the 2/6/10/14 rhythm of s, p, d, f is the shape of the s-block, p-block, d-block and f-block on the table you will memorise. Argon's neat eighteen closes period 3; iron's $3d^6$ sits mid-story in the d-block; the chromium and copper exceptions explain why transition neighbours behave alike." },
    { kind: 'para', text: "So the honest forward pointer is this: chapter 4 will not ask you to abandon anything you proved here. It will re-use the capacity census as the table's geometry and the address system as the table's grammar, then hang periodic trends — size, ionization, metallic character — off the addresses you can already write. The exam register habit travels with you too, because every trend value on the next pages will also carry a school depth and a precise depth." },

    { kind: 'terms', items: [
      { term: 'Model ladder', def: 'the five-rung story — Dalton 1803, electron 1897, nucleus 1911, Bohr 1913, neutron 1932 — each rung installed by its evidence.' },
      { term: 'Bohr census', def: 'the pinned arithmetic $E_n = -13.6/n^2$ eV, $r_n = 52.9 n^2$ pm and $v_n = 2.18 \\times 10^6/n$ m/s, with ionization 13.6 eV.' },
      { term: 'Address system', def: 'shells hold $2n^2$ electrons (2, 8, 18, 32) and subshells hold 2, 6, 10, 14; configurations from argon to iron follow it, with Cr and Cu as the pinned exceptions.' },
      { term: 'Isotope ledger', def: 'same Z, different A; hydrogen runs 1, 2, 3 and the weighted averages print chlorine 35.5 (precise 35.45), carbon 12.011, oxygen 16.00.' },
      { term: 'Limits inventory', def: 'the uncertainty walk ($\\Delta v = 5.79 \\times 10^{5}$ m/s at $\\Delta x = 10^{-10}$ m), the 0.727 nm electron wavelength, and the photon census 3.10/2.48/1.77 eV.' },
      { term: 'Exam register', def: 'the habit of stating your depth in one clause — school value beside precise value, exam-style drills only, never a claimed official paper.' },
    ] },

    { kind: 'quiz', items: [
      { q: 'In the ladder census, which year belongs to the measurement of the electron\u2019s charge-to-mass ratio?', options: [
        '1897 — cathode-ray deflections measured $e/m$',
        '1911 — alpha scattering revealed the nucleus',
        '1913 — line spectra fixed the orbits',
        '1803 — the mass laws opened the ladder',
      ], answer: 0, explain: 'Thomson\u2019s 1897 cathode-ray work pinned $e/m = 1.758820 \\times 10^{11}$ C/kg; the alpha-scattering nucleus (1911), the Bohr orbits (1913) and Dalton\u2019s mass laws (1803) sit at other rungs of the ladder.' },
      { q: 'The pinned Bohr energy of the n = 3 level is:', options: [
        '$-13.6$ eV — the ground level',
        '$-3.40$ eV — the n = 2 level',
        '$-0.850$ eV — the n = 4 level',
        '$-1.511$ eV — the n = 3 level',
      ], answer: 3, explain: 'The census formula $E_n = -13.6/n^2$ eV gives −13.6 at n = 1, −3.40 at n = 2, −1.511 at n = 3 and −0.850 at n = 4; only the third of these is the n = 3 pin, quoted to all three decimals.' },
      { q: 'How many electrons can the M shell (n = 3) hold at most?', options: [
        '8 — that is the L shell\u2019s fill',
        '18 — the $2n^2$ value at n = 3',
        '32 — that is the N shell\u2019s fill',
        '2 — that is a single s subshell',
      ], answer: 1, explain: 'The capacity rule $2n^2$ gives 2, 8, 18 and 32 for n = 1, 2, 3 and 4; the M shell therefore holds 18 electrons, split as 3s (2) + 3p (6) + 3d (10).' },
      { q: 'A school register quotes chlorine\u2019s atomic mass. What does it print, given the precise value is 35.45?', options: [
        '34.5 — a doubled rounding slip',
        '35.45 — the precise table value',
        '35.5 — the school value',
        '37.0 — an invented isotope-weighted round',
      ], answer: 2, explain: 'The school register prints 35.5 for chlorine; 35.45 is the precise weighted average, and the register habit asks you to name both depths in one clause rather than silently pretend they are the same number.' },
      { q: 'For an electron pinned to $\\Delta x = 10^{-10}$ m, the uncertainty walk gives:', options: [
        '$\\Delta v = 5.79 \\times 10^{5}$ m/s, about 0.27 of the orbital speed',
        '$\\Delta v = 5.79 \\times 10^{6}$ m/s, ten times the orbital speed',
        '$\\Delta v = 5.79 \\times 10^{5}$ m/s, about 2.7 times the orbital speed',
        '$\\Delta v = 0.727 \\times 10^{5}$ m/s, negligible beside the orbital speed',
      ], answer: 0, explain: 'The pinned walk turns $\\Delta x = 10^{-10}$ m into $\\Delta v = 5.79 \\times 10^{5}$ m/s, which is 0.27 of the $2.18 \\times 10^{6}$ m/s ground-state orbital speed — blur large enough to collapse the orbit as an address.' },
    ] },

    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Re-run the Bohr energy census: write the pinned energy for n = 1, 2, 3 and 4, and give the ionization energy in both eV and joules.',
          solution: [
            'Split: the census formula is $E_n = -13.6/n^2$ eV, so each level needs its own division of the pinned ground energy.',
            'Take: $-13.6/1 = -13.6$ eV, then $-13.6/4 = -3.40$ eV, $-13.6/9 = -1.511$ eV and $-13.6/16 = -0.850$ eV — the four pinned levels, no rounding shortcuts.',
            'Now: ionization is the full climb from n = 1 to the free-electron line at 0, so it costs exactly 13.6 eV.',
            'Check: the pinned conversion makes $13.6$ eV $= 2.18 \\times 10^{-18}$ J, so both unit forms say the same climb and the census closes.',
          ],
          answer: '−13.6, −3.40, −1.511, −0.850 eV; ionization 13.6 eV = 2.18 × 10^−18 J' },
        { q: 'Fill the capacity ladder: how many electrons fit in the K, L, M and N shells, and name the M shell\u2019s subshells with their capacities?',
          solution: [
            'Split: the shell rule is $2n^2$, so square each shell number and double it.',
            'Take: K (n = 1) holds $2 \\times 1^2 = 2$; L holds $2 \\times 2^2 = 8$; M holds $2 \\times 3^2 = 18$; N holds $2 \\times 4^2 = 32$.',
            'Now: the M shell splits into 3s, 3p and 3d with capacities 2, 6 and 10, and $2 + 6 + 10 = 18$ closes the shell exactly.',
            'Check: the same s/p/d/f rhythm of 2, 6, 10, 14 repeats inside every shell — that is what makes the address system a grammar rather than a list.',
          ],
          answer: 'K 2, L 8, M 18, N 32; 3s (2) + 3p (6) + 3d (10) = 18' },
      ] },
      { level: 'L3', questions: [
        { q: 'Work the Hα line end to end: find the photon energy of the 3 → 2 jump, its school wavelength, and state the Rydberg check honestly.',
          solution: [
            'Split: both levels sit on the pinned census $E_n = -13.6/n^2$ eV, so the photon carries the gap between them.',
            'Take: $E_3 = -1.511$ eV and $E_2 = -3.40$ eV, so the photon energy is $-1.511 - (-3.40) = 1.889$ eV — the pinned Hα value.',
            'Now: the pinned conversion lands that energy on the 656 nm red line, which is the school value for Hα.',
            'Check: the Rydberg walk gives 656.5 nm in vacuum against 656.3 nm observed in air — quote 656 nm as the school value and name the depth in one clause.',
          ],
          answer: '1.889 eV; 656 nm (school value; Rydberg check 656.5 nm vacuum vs 656.3 nm observed in air)' },
        { q: 'Write the ground-state configuration of iron (Z = 26), then explain in one line why chromium is not simply the naive $4s^2 3d^4$.',
          solution: [
            'Split: iron has 26 electrons, and argon closes at 18, so eight electrons remain to place.',
            'Take: fill $4s^2$ first, then six into 3d — the address reads $1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^6$.',
            'Now: chromium (Z = 24) would naively be $4s^2 3d^4$, but a half-filled $3d^5$ with $4s^1$ is extra stable, so one 4s electron promotes and the real address is $4s^1 3d^5$.',
            'Check: count iron\u2019s ledger — $18 + 2 + 6 = 26$ — and chromium\u2019s — $18 + 1 + 5 = 24$ — both close, so the addresses are honest.',
          ],
          answer: 'Fe: 1s2 2s2 2p6 3s2 3p6 4s2 3d6; Cr promotes one 4s electron to reach 4s1 3d5 (half-filled d stability)' },
      ] },
      { level: 'L5', questions: [
        { q: 'Run the full uncertainty walk for $\\Delta x = 10^{-10}$ m and decide whether the Bohr orbit survives as an address.',
          solution: [
            'Split: the walk starts from atomic size itself, $\\Delta x = 10^{-10}$ m, and asks how much speed-blur the uncertainty product forces back.',
            'Take: the pinned walk hands over $\\Delta v = 5.79 \\times 10^{5}$ m/s — that is the price of knowing the electron\u2019s position to atomic size.',
            'Now: compare with the pinned orbital speed $2.18 \\times 10^{6}$ m/s; the ratio $5.79/21.8 = 0.27$, so the blur is more than a quarter of the orbit speed.',
            'Check: a blur that large destroys a definite circular path, so the orbit survives for spectra but cannot serve as an address — quantum numbers must do the addressing instead.',
          ],
          answer: 'Δv = 5.79 × 10^5 m/s = 0.27 of the 2.18 × 10^6 m/s orbital speed; the orbit cannot serve as an address' },
        { q: 'A metal has work function 2.00 eV, threshold 620 nm. Light of 400, 500 and 700 nm arrives. Which light ejects electrons, and with what kinetic energies?',
          solution: [
            'Split: the pinned photon census reads 3.10, 2.48 and 1.77 eV at 400, 500 and 700 nm, and the 620 nm threshold corresponds to exactly 2.00 eV.',
            'Take: compare each photon with the 2.00 eV fence — 400 nm carries 3.10 eV, 500 nm carries 2.48 eV, 700 nm carries only 1.77 eV.',
            'Now: 400 nm and 500 nm clear the fence, leaving kinetic energies $3.10 - 2.00 = 1.10$ eV and $2.48 - 2.00 = 0.48$ eV.',
            'Check: 700 nm fails by $2.00 - 1.77 = 0.23$ eV, and no amount of brightness fixes a per-photon shortfall — the honest photoelectric lesson from the census.',
          ],
          answer: '400 nm → 1.10 eV; 500 nm → 0.48 eV; 700 nm ejects nothing (fails by 0.23 eV)',
          figures: [
            {
              caption: 'The photon-fence map for the worked question: three photon energies measured against the 2.00 eV fence — two clear it, one falls short.',
              svg: fchemRSvg3(800, 300, 'Photon-fence map: bars at 3.10, 2.48 and 1.77 eV for 400, 500 and 700 nm photons against a horizontal 2.00 eV fence line, the first two clearing it with kinetic energies 1.10 and 0.48 eV, the third falling 0.23 eV short', [
                fR3Box(8, 8, 784, 284, fcR.paper, fcR.sep, 10),
                fR3Line(40, 240, 760, 240, fcR.amber, 2),
                fR3Txt(60, 258, 'fence: W0 = 2.00 eV (threshold 620 nm)', 13, fcR.amber, 'start'),
                fR3Box(80, 90, 70, 150, fcR.panel2, fcR.green, 6),
                fR3Txt(115, 80, '400 nm', 14, fcR.ink, 'middle'),
                fR3Txt(115, 105, '3.10 eV', 13, fcR.ink, 'middle'),
                fR3Txt(115, 130, 'KE 1.10 eV', 12, fcR.green, 'middle'),
                fR3Box(340, 142, 70, 98, fcR.panel, fcR.green, 6),
                fR3Txt(375, 80, '500 nm', 14, fcR.ink, 'middle'),
                fR3Txt(375, 105, '2.48 eV', 13, fcR.ink, 'middle'),
                fR3Txt(375, 130, 'KE 0.48 eV', 12, fcR.green, 'middle'),
                fR3Box(600, 178, 70, 62, fcR.panel, fcR.red, 6),
                fR3Txt(635, 80, '700 nm', 14, fcR.ink, 'middle'),
                fR3Txt(635, 105, '1.77 eV', 13, fcR.red, 'middle'),
                fR3Txt(635, 130, '0.23 eV short', 12, fcR.red, 'middle'),
                fR3Arrow(740, 240, 740, 150, fcR.ink, 2),
                fR3Txt(758, 200, 'ejects', 12, fcR.ink, 'middle'),
              ]),
            },
          ] },
      ] },
    ] },
  ],
}


export const chapter3: Chapter = {
  number: 3,
  slug: 'atomic-structure-first-pass',
  title: 'Atomic Structure at First Pass',
  summary:
    'From Dalton\u2019s indivisible atom to Thomson\u2019s plum pudding and Rutherford\u2019s nuclear rescue; Bohr\u2019s quantised orbits with the hydrogen spectrum explained at school depth; shells, subshells and the electron\u2019s address; and isotopes with their honest arithmetic.',
  status: 'complete',
  lessons: [lessonFchem301, lessonFchem302, lessonFchem303, lessonFchem304, lessonFchem305, lessonFchem3R],
}
