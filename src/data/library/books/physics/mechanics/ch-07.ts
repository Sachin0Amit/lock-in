import type { Chapter, Lesson } from '../../../types'

/**
 * Mechanics — chapter 7 "Rotational Dynamics" (CLOSED COMPLETE by PHYSICS
 * RUN 26, 2027-01-02 — the physics lane's close chain under the owner's
 * whole-book cadence directives 2027-01-01; the planned 23-title pool honestly
 * folded to the 7-seat spine per the ch.4/ch.6 fold precedent: 16 fold titles
 * rest inside their spine seats as registers, every fold title's string
 * retired from book.ts at the close).
 *
 * The seven seats: 7.1 'Torque and Inertia' (mech7A — the spanner World 4.50
 * N·m and 3.8971 N·m at 60° with the moment arm 0.2598 m; the couple 2.40 N·m
 * axis-free walked twice; the balance 20×0.45 = 15×0.60; the grindstone
 * bridge I = 0.90, τ = 4.5 → α = 5 rad s⁻², ω = 20 rad s⁻¹ after 4 s; FOLDS
 * IN 'Calculation of Torque' + 'Couple'); 7.2 'The Axis Theorems' (mech7B —
 * the square lamina census I_z = Ma²/6 = 0.0533333, I_side = I_diag =
 * Ma²/12 = 0.0266667, I_edge = Ma²/3 = 0.1066667; the triangle I_base =
 * Mh²/6 = 0.018; k = a/√6 = 0.1632993 m; the rod I_end = ML²/3 = 0.24,
 * k_end = L/√3 = 0.6928203 m; FOLDS IN the two lamina-MI titles + 'Radius of
 * Gyration'); 7.3 'Rolling Craft' (mech7C — the rolling cylinder 6 + 3 = 9 J;
 * the race 3.7417 > 3.6148 > 3.4293 > 3.1305 m/s with mass and radius
 * cancelled; the incline consistency a = 3.2667, t = 1.10657 s, v = 3.6148;
 * the pulled cylinder's friction FORWARD 2.0 N; the instantaneous axis 0/2/4;
 * FOLDS IN the three rolling-craft titles); 7.4 'Angular Momentum' (mech7D —
 * the skater L = 6.0 conserved, ω₂ = 7.5, KE 9 → 22.5 J ratio 2.5; the
 * point-mass L = 1.6; the bullet-door ω = 2.38095; τ = dL/dt with Δω = 1.5;
 * the gyroscope named gently); 7.5 'Rigid-Body Equilibrium and the Torque
 * Balance' (mech7E — the seesaw 360 = 360; the plank 160/120 N; the ladder
 * H = 170√3 = 294.449 N against μN = 360, the ladder HOLDS; tips-before-
 * slides 13.0667 < 20.58; FOLDS IN 'Conditions for Equilibrium' + the two
 * normal-reaction titles); 7.6 'Combined Translation and Rotation'
 * (mech7F — the yoyo a = 6.5333 with T = 0.65333 and the shape-family table;
 * the spool α = 11.25, a = 2.25, friction 2.25 N BACKWARD, the capstone
 * ledger 60.75 J splitting half-and-half with friction's work exactly zero;
 * the rod constraint v_B = 2√3 = 3.4641 m/s; ORCHESTRATOR DIRECT-WRITE per
 * the v9.1 ladder — the seat died empty twice on the degraded gateway;
 * FOLDS IN the constraint-rod + combined-dynamics titles); 7.7 'The Rotation
 * Register' (mech7G — the six-row census table, the five honest surprises,
 * the mixed walk v = 3.3466 m/s, the two-books checklist card, and the
 * university horizon named honestly — the inertia tensor's eigenvalues, the
 * principal-axis transformation, finite vs infinitesimal rotations, the
 * heavy symmetrical top — never computed here; FOLDS IN the five university
 * titles incl. the near-duplicate eigenvalue pair).
 *
 * THE VERIFY-FIRST CHAIN: pin engine scripts/pin_check_pmech7.py 75/75 ALL
 * GREEN pre-prose (the seven Worlds 7A-7G brute-forced; the honest friction
 * surprises pinned at source); quiz keys probed FREE vs the live 1,258-key
 * bank via scripts/pmech7_key_census.ts ([0,0,1,1,3] / [0,1,0,0,3] /
 * [0,2,1,0,0] / [0,2,3,2,2] / [0,3,1,1,3] / [0,3,2,3,3] / [1,0,0,2,0] —
 * spread >= 3, pairwise distinct); seven seat harnesses v-mech701..707 ALL
 * GREEN (60 ENGINE + 168 PINS checks — the per-lesson verifier chain, the
 * ch.6 precedent); scoped tsc 0; SPEC_CORE banked with the amendment-16
 * OVERLAP LAW added to the seat contract.
 *
 * REFERENCES (v9.2, books AND internet): NCERT keph106 §6.5-§6.12 (the
 * rotations reference, on disk 103,157 chars — real book, structure only,
 * study-never-reproduce), OpenStax UP1 ch.10-11 (internet, CC BY — the
 * RUN 24 ground fetched the UP1 register live and this chapter cites the
 * same section families), the JEE 2026 rotation unit (one family, one spine).
 * SOURCE_LOG: source:pmech-ch07-ground.
 *
 * NO-RASTER HONESTY: seats 7.3/7.4 carried photograph-reference sentences
 * under the orchestrator-splice contract; the splice did not fit the run's
 * window, so the references were REMOVED pre-assembly (no promise without a
 * photograph ships) — both lessons stay all-SVG whole by the three-instrument
 * law (speed ladders, race bars, ledgers and constraint geometry are
 * precisely the SVG instrument). The raster pair rides a later rider.
 *
 * Helper families mech7A/B/C/D/E/F/G are pairwise disjoint per the chapter
 * contract; the shipped lesson objects are byte-pass-through from the parts.
 */


const mech7AC = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const mech7AF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mech7ASvg = (w: number, h: number, label: string, body: string | string[]): string => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech7ATxt = (x: number, y: number, s: string, size = 13, color = mech7AC.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${mech7AF}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech7ALine = (x1: number, y1: number, x2: number, y2: number, color = mech7AC.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech7ABox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, rx = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" rx="${rx}"/>`
const mech7ACircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech7AArrow = (x1: number, y1: number, x2: number, y2: number, color = mech7AC.ink, w = 2.5): string =>
  `<defs><marker id="m${x1}${y1}${x2}${y2}" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${color}"/></marker></defs><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" marker-end="url(#m${x1}${y1}${x2}${y2})" stroke-linecap="round"/>`
const mech7AArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = mech7AC.mid, w = 2): string => {
  const rad = (d: number): number => (d * Math.PI) / 180
  const x1 = cx + r * Math.cos(rad(a1)), y1 = cy + r * Math.sin(rad(a1))
  const x2 = cx + r * Math.cos(rad(a2)), y2 = cy + r * Math.sin(rad(a2))
  return `<path d="M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}" fill="none" stroke="${color}" stroke-width="${w}"/>`
}

const figDoor = mech7ASvg(480, 175, 'Top view of a door: a long hard push near the hinge and a short easy push far from it', [
  mech7ABox(100, 112, 300, 16, mech7AC.panel, mech7AC.ink),
  mech7ACircle(100, 120, 11, mech7AC.amber, mech7AC.ink, 2),
  mech7AArrow(170, 50, 170, 108, mech7AC.mid, 2.5),
  mech7ATxt(170, 34, 'a long hard push near the hinge', 12, mech7AC.tealInk),
  mech7AArrow(380, 74, 380, 108, mech7AC.teal, 3),
  mech7ATxt(380, 60, 'a short easy push far from it', 12, mech7AC.teal),
  mech7ATxt(100, 152, 'hinge', 12, mech7AC.ink),
  mech7ATxt(250, 152, 'door, seen from above', 12, mech7AC.mid)
])

const figSpanner = mech7ASvg(520, 320, 'The spanner world in two views: the square-on push gives 4.50 newton metres and the 60 degree push gives 3.8971 newton metres through the moment arm 0.2598 metres', [
  mech7ATxt(60, 28, 'at 90°: τ = 4.50 N·m', 12, mech7AC.teal, 'start'),
  mech7ACircle(120, 80, 12, mech7AC.amber, mech7AC.ink, 2),
  mech7ABox(132, 74, 198, 12, mech7AC.panel, mech7AC.ink),
  mech7AArrow(330, 36, 330, 74, mech7AC.teal, 3),
  mech7ATxt(348, 55, '15 N', 13, mech7AC.teal, 'start'),
  mech7ALine(120, 105, 330, 105, mech7AC.mid, 1.5),
  mech7ALine(120, 99, 120, 111, mech7AC.mid, 1.5),
  mech7ALine(330, 99, 330, 111, mech7AC.mid, 1.5),
  mech7ATxt(225, 124, 'r = 0.30 m', 12, mech7AC.ink),
  mech7ATxt(60, 150, 'at 60°: τ = 3.8971 N·m', 12, mech7AC.teal, 'start'),
  mech7ACircle(120, 220, 12, mech7AC.amber, mech7AC.ink, 2),
  mech7ABox(132, 214, 198, 12, mech7AC.panel, mech7AC.ink),
  mech7ALine(120, 220, 277.5, 129, mech7AC.mid, 1.5, '5 4'),
  mech7ALine(277.5, 129, 330, 220, mech7AC.mid, 1.5, '5 4'),
  mech7ACircle(277.5, 129, 3, mech7AC.ink),
  mech7ALine(282.5, 137.7, 273.8, 142.7, mech7AC.mid, 1.5),
  mech7ALine(268.8, 134, 273.8, 142.7, mech7AC.mid, 1.5),
  mech7AArrow(330, 220, 375, 298, mech7AC.teal, 3),
  mech7AArc(330, 220, 26, 0, 60, mech7AC.mid, 2),
  mech7ATxt(374, 246, '60°', 12, mech7AC.ink),
  mech7ATxt(230, 195, 'd = 0.2598 m', 12, mech7AC.ink),
  mech7ATxt(398, 262, '15 N (at 60°)', 12, mech7AC.teal, 'start')
])

const figCouple = mech7ASvg(520, 250, 'A couple: two equal 10 newton pushes in opposite directions, 0.24 metres apart, giving the same 2.40 newton metres of torque about any axis', [
  mech7ABox(150, 26, 240, 26, mech7AC.panel, mech7AC.mid, 13),
  mech7ATxt(270, 43, 'same 2.40 N·m about ANY axis', 12.5, mech7AC.tealInk),
  mech7ABox(110, 118, 300, 16, mech7AC.panel, mech7AC.ink),
  mech7ACircle(260, 126, 3.5, mech7AC.ink),
  mech7AArrow(140, 64, 140, 116, mech7AC.teal, 3),
  mech7ATxt(122, 92, '10 N', 13, mech7AC.teal, 'end'),
  mech7AArrow(390, 192, 390, 136, mech7AC.teal, 3),
  mech7ATxt(408, 166, '10 N', 13, mech7AC.teal, 'start'),
  mech7ALine(140, 116, 140, 210, mech7AC.mid, 1.5, '4 4'),
  mech7ALine(390, 192, 390, 210, mech7AC.mid, 1.5, '4 4'),
  mech7ALine(140, 216, 390, 216, mech7AC.mid, 1.5),
  mech7ALine(140, 210, 140, 222, mech7AC.mid, 1.5),
  mech7ALine(390, 210, 390, 222, mech7AC.mid, 1.5),
  mech7ATxt(265, 238, 'arm = 0.24 m', 12, mech7AC.ink)
])

const figBalance = mech7ASvg(520, 275, 'The torque balance: 20 newton at 0.45 metres on the left is held level by F at 0.60 metres on the right, and the lever rule gives F = 15 newton', [
  mech7ABox(60, 134, 400, 12, mech7AC.panel, mech7AC.ink),
  mech7ACircle(260, 162, 16, mech7AC.amber, mech7AC.ink, 2),
  mech7AArrow(179, 70, 179, 132, mech7AC.red, 3),
  mech7ATxt(161, 100, '20 N', 13, mech7AC.red, 'end'),
  mech7AArrow(368, 70, 368, 132, mech7AC.teal, 3),
  mech7ATxt(386, 100, 'F = ?', 13, mech7AC.tealInk, 'start'),
  mech7ALine(179, 132, 179, 184, mech7AC.mid, 1.5, '4 4'),
  mech7ALine(368, 132, 368, 184, mech7AC.mid, 1.5, '4 4'),
  mech7ALine(179, 190, 368, 190, mech7AC.mid, 1.5),
  mech7ALine(179, 184, 179, 196, mech7AC.mid, 1.5),
  mech7ALine(260, 184, 260, 196, mech7AC.mid, 1.5),
  mech7ALine(368, 184, 368, 196, mech7AC.mid, 1.5),
  mech7ATxt(219, 212, '0.45 m', 12, mech7AC.ink),
  mech7ATxt(314, 212, '0.60 m', 12, mech7AC.ink),
  mech7ABox(60, 226, 400, 38, mech7AC.panel, mech7AC.mid, 8),
  mech7ATxt(260, 250, 'the lever rule: 20 × 0.45 = F × 0.60, so F = 15 N', 13, mech7AC.tealInk)
])

const figBridge = mech7ASvg(560, 210, 'The grindstone bridge: a torque of 4.5 newton metres on rotational inertia 0.90 kilogram metre squared spins the stone up to 20 radians per second in 4 seconds', [
  mech7ATxt(350, 55, 'τ = Iα — Newton’s second law wearing a rotation hat', 13, mech7AC.teal),
  mech7ACircle(90, 120, 38, mech7AC.panel, mech7AC.ink, 2.5),
  mech7ACircle(90, 120, 6, mech7AC.amber),
  mech7ALine(90, 120, 120, 120, mech7AC.ink, 2),
  mech7ALine(90, 120, 75, 146, mech7AC.ink, 2),
  mech7ALine(90, 120, 75, 94, mech7AC.ink, 2),
  mech7AArc(90, 120, 46, -40, 50, mech7AC.teal, 2.5),
  mech7ATxt(90, 185, 'I = 0.90 kg·m²', 12.5, mech7AC.ink),
  mech7ABox(168, 90, 104, 60, mech7AC.panel, mech7AC.mid, 8),
  mech7ATxt(220, 113, 'τ = 4.5 N·m', 12.5, mech7AC.ink),
  mech7ATxt(220, 133, 'the twist', 10.5, mech7AC.mid),
  mech7AArrow(276, 120, 294, 120, mech7AC.ink, 2.5),
  mech7ABox(298, 90, 104, 60, mech7AC.panel, mech7AC.mid, 8),
  mech7ATxt(350, 113, 'α = 5 rad s⁻²', 12.5, mech7AC.ink),
  mech7ATxt(350, 133, 'the spin-up', 10.5, mech7AC.mid),
  mech7AArrow(406, 120, 424, 120, mech7AC.ink, 2.5),
  mech7ABox(428, 90, 104, 60, mech7AC.panel, mech7AC.mid, 8),
  mech7ATxt(480, 113, 'ω = 20 rad s⁻¹', 12.5, mech7AC.ink),
  mech7ATxt(480, 133, 'after 4 s', 10.5, mech7AC.mid),
  mech7ATxt(350, 190, 'F = ma for pushes; τ = Iα for twists — I is the stubbornness', 11.5, mech7AC.mid)
])

const exFigCouple = mech7ASvg(520, 275, 'Solution diagram: the 6 newton couple with the axis 0.12 metres beyond the left force, giving 6 times 0.47 minus 6 times 0.12 equals 2.10 newton metres', [
  mech7ABox(285, 26, 230, 26, mech7AC.panel, mech7AC.mid, 13),
  mech7ATxt(400, 43, '6 × 0.47 − 6 × 0.12 = 2.10 N·m', 11.5, mech7AC.tealInk),
  mech7ALine(54, 60, 54, 252, mech7AC.mid, 1.5, '4 4'),
  mech7ACircle(54, 126, 4, mech7AC.ink),
  mech7ATxt(54, 50, 'axis', 12, mech7AC.ink),
  mech7ABox(110, 118, 300, 16, mech7AC.panel, mech7AC.ink),
  mech7AArrow(140, 64, 140, 116, mech7AC.teal, 3),
  mech7ATxt(122, 92, '6 N', 13, mech7AC.teal, 'end'),
  mech7AArrow(390, 192, 390, 136, mech7AC.teal, 3),
  mech7ATxt(408, 166, '6 N', 13, mech7AC.teal, 'start'),
  mech7ALine(140, 116, 140, 218, mech7AC.mid, 1.5, '4 4'),
  mech7ALine(390, 192, 390, 252, mech7AC.mid, 1.5, '4 4'),
  mech7ALine(54, 218, 140, 218, mech7AC.teal, 1.5),
  mech7ALine(54, 212, 54, 224, mech7AC.teal, 1.5),
  mech7ALine(140, 212, 140, 224, mech7AC.teal, 1.5),
  mech7ATxt(97, 206, '0.12 m', 11, mech7AC.ink),
  mech7ALine(54, 252, 390, 252, mech7AC.mid, 1.5),
  mech7ALine(54, 246, 54, 258, mech7AC.mid, 1.5),
  mech7ALine(390, 246, 390, 258, mech7AC.mid, 1.5),
  mech7ATxt(222, 244, '0.47 m', 11, mech7AC.ink)
])

const exFigBalance = mech7ASvg(520, 280, 'Solution diagram: 24 newton at 0.50 metres on the left of the pivot balances F at 0.80 metres on the right, and F works out to 15 newton', [
  mech7ABox(60, 134, 400, 12, mech7AC.panel, mech7AC.ink),
  mech7ACircle(260, 162, 16, mech7AC.amber, mech7AC.ink, 2),
  mech7AArrow(185, 70, 185, 132, mech7AC.red, 3),
  mech7ATxt(167, 100, '24 N', 13, mech7AC.red, 'end'),
  mech7AArrow(380, 70, 380, 132, mech7AC.teal, 3),
  mech7ATxt(398, 100, 'F = ?', 13, mech7AC.tealInk, 'start'),
  mech7ALine(185, 132, 185, 184, mech7AC.mid, 1.5, '4 4'),
  mech7ALine(380, 132, 380, 184, mech7AC.mid, 1.5, '4 4'),
  mech7ALine(185, 190, 380, 190, mech7AC.mid, 1.5),
  mech7ALine(185, 184, 185, 196, mech7AC.mid, 1.5),
  mech7ALine(260, 184, 260, 196, mech7AC.mid, 1.5),
  mech7ALine(380, 184, 380, 196, mech7AC.mid, 1.5),
  mech7ATxt(222, 212, '0.50 m', 12, mech7AC.ink),
  mech7ATxt(320, 212, '0.80 m', 12, mech7AC.ink),
  mech7ABox(60, 226, 400, 38, mech7AC.panel, mech7AC.mid, 8),
  mech7ATxt(260, 250, '24 × 0.50 = F × 0.80, so F = 15 N', 13, mech7AC.tealInk)
])


const mech7BC = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const mech7BF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mech7BSvg = (w: number, h: number, label: string, body: string | string[]): string => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech7BTxt = (x: number, y: number, s: string, size = 13, color = mech7BC.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${mech7BF}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech7BLine = (x1: number, y1: number, x2: number, y2: number, color = mech7BC.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech7BBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, rx = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" rx="${rx}"/>`
const mech7BCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech7BArrow = (x1: number, y1: number, x2: number, y2: number, color = mech7BC.ink, w = 2.5): string =>
  `<defs><marker id="m${x1}${y1}${x2}${y2}" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${color}"/></marker></defs><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" marker-end="url(#m${x1}${y1}${x2}${y2})" stroke-linecap="round"/>`
const mech7BArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = mech7BC.mid, w = 2): string => {
  const rad = (d: number): number => (d * Math.PI) / 180
  const x1 = cx + r * Math.cos(rad(a1)), y1 = cy + r * Math.sin(rad(a1))
  const x2 = cx + r * Math.cos(rad(a2)), y2 = cy + r * Math.sin(rad(a2))
  return `<path d="M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}" fill="none" stroke="${color}" stroke-width="${w}"/>`
}

const mech7BFigCensus = mech7BSvg(560, 330, 'The square plate census across three panels: the side axis and the diagonal axis each carry I = Ma2/12, and the out-of-plane z axis carries I = Ma2/6, with the symmetry walk explained below', [
  mech7BTxt(95, 36, 'side axis', 12.5, mech7BC.teal),
  mech7BTxt(280, 36, 'diagonal axis', 12.5, mech7BC.teal),
  mech7BTxt(465, 36, 'z axis, out of the page', 12.5, mech7BC.teal),
  mech7BBox(40, 66, 110, 110, mech7BC.panel, mech7BC.ink),
  mech7BLine(14, 121, 176, 121, mech7BC.teal, 2.5, '6 5'),
  mech7BBox(225, 66, 110, 110, mech7BC.panel, mech7BC.ink),
  mech7BLine(236, 77, 324, 165, mech7BC.teal, 2.5, '6 5'),
  mech7BBox(410, 66, 110, 110, mech7BC.panel, mech7BC.ink),
  mech7BCircle(465, 121, 14, mech7BC.white, mech7BC.ink, 2),
  mech7BCircle(465, 121, 4, mech7BC.ink),
  mech7BTxt(95, 200, 'I = Ma²/12', 12.5, mech7BC.ink),
  mech7BTxt(280, 200, 'I = Ma²/12', 12.5, mech7BC.ink),
  mech7BTxt(465, 200, 'I = Ma²/6', 12.5, mech7BC.ink),
  mech7BTxt(280, 222, 'M = 2 kg, a = 0.40 m for every panel', 11, mech7BC.mid),
  mech7BBox(60, 244, 440, 56, mech7BC.panel, mech7BC.mid),
  mech7BTxt(280, 266, 'the symmetry walk: I_x = I_y, and I_z = I_x + I_y', 12, mech7BC.tealInk),
  mech7BTxt(280, 284, 'so I_x = I_z ÷ 2 = Ma²/12 — the diagonal matches by symmetry', 11.5, mech7BC.tealInk)
])

const mech7BFigTriangle = mech7BSvg(560, 360, 'The triangular lamina on its base: the base axis carries I_base = Mh2/6 = 0.018 kilogram metre squared, the centre-of-mass line sits h = 0.30 m tall triangle at one third of the height, and the height h = 0.30 m is dimensioned at the right', [
  `<path d="M 250 60 L 140 240 L 360 240 Z" fill="#e2e8f0"/>`,
  mech7BLine(250, 60, 140, 240, mech7BC.ink, 2.5),
  mech7BLine(250, 60, 360, 240, mech7BC.ink, 2.5),
  mech7BLine(140, 240, 360, 240, mech7BC.ink, 2.5),
  mech7BLine(120, 240, 370, 240, mech7BC.teal, 3),
  mech7BLine(172, 188, 328, 188, mech7BC.mid, 2, '6 5'),
  mech7BLine(250, 60, 250, 240, mech7BC.mid, 1.5, '5 4'),
  mech7BLine(378, 60, 398, 60, mech7BC.mid, 1.5),
  mech7BLine(378, 240, 398, 240, mech7BC.mid, 1.5),
  mech7BLine(388, 60, 388, 240, mech7BC.mid, 1.5),
  mech7BTxt(416, 152, 'h = 0.30 m', 12, mech7BC.ink, 'start'),
  mech7BTxt(150, 192, 'centre of mass line', 11.5, mech7BC.mid, 'end'),
  mech7BTxt(250, 286, 'base axis: I_base = Mh²/6 = 0.018 kg·m²', 13, mech7BC.teal),
  mech7BBox(50, 308, 460, 38, mech7BC.panel, mech7BC.mid),
  mech7BTxt(280, 324, 'the walk: I_base = Mh²/18 + M(h/3)² = Mh²/6', 11.5, mech7BC.tealInk),
  mech7BTxt(280, 340, 'centroid line h/3 = 0.10 m up — pay it, then the shift', 11.5, mech7BC.tealInk)
])

const mech7BFigRod = mech7BSvg(560, 360, 'The parallel-axis walk on a rod: the centre axis carries I_cm = ML2/12 = 0.06 kilogram metre squared, the axis shifted by d = L/2 = 0.60 m to the end carries I_end = ML2/3 = 0.24, and the 0.18 gap is M times L/2 squared', [
  mech7BTxt(280, 44, 'axis through the centre', 12, mech7BC.teal),
  mech7BLine(280, 54, 280, 102, mech7BC.teal, 2.5, '6 5'),
  mech7BBox(140, 70, 280, 14, mech7BC.panel, mech7BC.ink),
  mech7BCircle(280, 77, 4, mech7BC.ink),
  mech7BTxt(280, 128, 'I_cm = ML²/12 = 0.06 kg·m²', 12.5, mech7BC.ink),
  mech7BArrow(280, 146, 280, 224, mech7BC.amber, 2.5),
  mech7BTxt(296, 188, 'shift the axis: d = L/2 = 0.60 m', 12, mech7BC.amber, 'start'),
  mech7BTxt(140, 208, 'axis at the end', 12, mech7BC.red),
  mech7BLine(140, 220, 140, 268, mech7BC.red, 2.5, '6 5'),
  mech7BBox(140, 236, 280, 14, mech7BC.panel, mech7BC.ink),
  mech7BCircle(280, 243, 4, mech7BC.mid),
  mech7BTxt(280, 298, 'I_end = ML²/3 = 0.24 kg·m²', 12.5, mech7BC.ink),
  mech7BBox(60, 316, 440, 32, mech7BC.panel, mech7BC.mid),
  mech7BTxt(280, 337, 'the walk: I_end − I_cm = M(L/2)² = 0.5 × 0.36 = 0.18 kg·m²', 12, mech7BC.tealInk)
])

const mech7BFigGhost = mech7BSvg(560, 330, 'The radius of gyration picture: the real square plate with I_z = 0.0533333 kilogram metre squared beside a ghost ring carrying all the mass at one distance k = 0.1632993 m, which would fight a spin identically', [
  mech7BTxt(140, 42, 'the real square plate', 13, mech7BC.ink),
  mech7BBox(70, 80, 140, 140, mech7BC.panel, mech7BC.ink),
  mech7BTxt(140, 124, 'z axis', 11, mech7BC.ink),
  mech7BCircle(140, 150, 13, mech7BC.white, mech7BC.ink, 2),
  mech7BCircle(140, 150, 4, mech7BC.ink),
  mech7BTxt(140, 262, 'I_z = 0.0533333 kg·m²', 12.5, mech7BC.teal),
  mech7BTxt(282, 128, 'one distance k', 11.5, mech7BC.amber),
  mech7BArrow(246, 150, 318, 150, mech7BC.ink, 2.5),
  mech7BTxt(430, 42, 'the ghost ring', 13, mech7BC.ink),
  mech7BArc(430, 150, 95, 10, 40, mech7BC.mid, 2.2),
  mech7BArc(430, 150, 95, 50, 80, mech7BC.mid, 2.2),
  mech7BArc(430, 150, 95, 90, 120, mech7BC.mid, 2.2),
  mech7BArc(430, 150, 95, 130, 160, mech7BC.mid, 2.2),
  mech7BArc(430, 150, 95, 170, 200, mech7BC.mid, 2.2),
  mech7BArc(430, 150, 95, 210, 240, mech7BC.mid, 2.2),
  mech7BArc(430, 150, 95, 250, 280, mech7BC.mid, 2.2),
  mech7BArc(430, 150, 95, 290, 320, mech7BC.mid, 2.2),
  mech7BArc(430, 150, 95, 330, 360, mech7BC.mid, 2.2),
  mech7BCircle(497.2, 82.8, 5.5, mech7BC.mid),
  mech7BCircle(362.8, 82.8, 5.5, mech7BC.mid),
  mech7BCircle(362.8, 217.2, 5.5, mech7BC.mid),
  mech7BCircle(497.2, 217.2, 5.5, mech7BC.mid),
  mech7BArrow(430, 150, 482, 116, mech7BC.amber, 2),
  mech7BTxt(430, 178, 'k = 0.1632993 m', 12, mech7BC.amber),
  mech7BTxt(430, 262, 'I = Mk² = 0.0533333 kg·m²', 12.5, mech7BC.teal),
  mech7BBox(70, 290, 420, 30, mech7BC.panel, mech7BC.mid),
  mech7BTxt(280, 309, 'k packs the whole plate into one ring: same M, same I, one distance', 11.5, mech7BC.tealInk)
])

const mech7BExFigRod = mech7BSvg(560, 310, 'Solution sketch for the 0.6 kilogram, 0.9 metre rod: the centre axis carries 0.0405 kilogram metre squared, the end axis shifted d = 0.45 m carries 0.162, and the gap is 0.1215', [
  mech7BTxt(280, 52, 'axis through the centre', 11.5, mech7BC.teal),
  mech7BLine(280, 62, 280, 110, mech7BC.teal, 2.5, '6 5'),
  mech7BBox(150, 80, 260, 14, mech7BC.panel, mech7BC.ink),
  mech7BCircle(280, 87, 4, mech7BC.ink),
  mech7BTxt(280, 134, 'I_cm = ML²/12 = 0.0405 kg·m²', 12, mech7BC.ink),
  mech7BArrow(280, 148, 280, 214, mech7BC.amber, 2.5),
  mech7BTxt(294, 182, 'd = L/2 = 0.45 m', 12, mech7BC.amber, 'start'),
  mech7BTxt(150, 200, 'axis at the end', 11.5, mech7BC.red),
  mech7BLine(150, 210, 150, 258, mech7BC.red, 2.5, '6 5'),
  mech7BBox(150, 226, 260, 14, mech7BC.panel, mech7BC.ink),
  mech7BCircle(280, 233, 4, mech7BC.mid),
  mech7BTxt(280, 286, 'I_end = I_cm + M(L/2)² = 0.0405 + 0.1215 = 0.162 kg·m²', 12, mech7BC.ink)
])

const mech7BExFigSquare = mech7BSvg(560, 300, 'Solution sketch for the 3 kilogram, 0.20 metre square lamina: the side axis and the diagonal axis through the centre each carry 0.01 kilogram metre squared, half the z-axis value of 0.02', [
  mech7BBox(30, 70, 160, 160, mech7BC.panel, mech7BC.ink),
  mech7BLine(16, 56, 204, 244, mech7BC.teal, 2.5, '6 5'),
  mech7BLine(10, 150, 190, 150, mech7BC.green, 2, '6 5'),
  mech7BCircle(110, 150, 12, mech7BC.white, mech7BC.ink, 2),
  mech7BCircle(110, 150, 4, mech7BC.ink),
  mech7BTxt(210, 250, 'diagonal', 11.5, mech7BC.teal, 'start'),
  mech7BTxt(200, 150, 'side axis', 11.5, mech7BC.green, 'start'),
  mech7BBox(262, 60, 270, 180, mech7BC.panel, mech7BC.mid),
  mech7BTxt(397, 88, 'M = 3 kg, a = 0.20 m', 12, mech7BC.ink),
  mech7BTxt(397, 112, 'symmetry: I_side = I_diag', 12, mech7BC.tealInk),
  mech7BTxt(397, 136, 'I_z = I_side + I_diag = 2 I_side', 12, mech7BC.tealInk),
  mech7BTxt(397, 160, 'I_side = I_z ÷ 2 = Ma²/12', 12, mech7BC.tealInk),
  mech7BTxt(397, 184, '= 3 × 0.04 ÷ 12 = 0.01 kg·m²', 12, mech7BC.tealInk),
  mech7BTxt(397, 212, 'every in-plane axis: same 0.01', 11.5, mech7BC.amber),
  mech7BTxt(280, 272, 'the diagonal is just a side wearing a 45° hat', 11.5, mech7BC.mid)
])


const mech7CC = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const mech7CF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mech7CSvg = (w: number, h: number, label: string, body: string | string[]): string => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech7CTxt = (x: number, y: number, s: string, size = 13, color = mech7CC.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${mech7CF}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech7CLine = (x1: number, y1: number, x2: number, y2: number, color = mech7CC.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech7CBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, rx = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" rx="${rx}"/>`
const mech7CCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech7CArrow = (x1: number, y1: number, x2: number, y2: number, color = mech7CC.ink, w = 2.5): string =>
  `<defs><marker id="m${x1}${y1}${x2}${y2}" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${color}"/></marker></defs><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" marker-end="url(#m${x1}${y1}${x2}${y2})" stroke-linecap="round"/>`
const mech7CArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = mech7CC.mid, w = 2): string => {
  const rad = (d: number): number => (d * Math.PI) / 180
  const x1 = cx + r * Math.cos(rad(a1)), y1 = cy + r * Math.sin(rad(a1))
  const x2 = cx + r * Math.cos(rad(a2)), y2 = cy + r * Math.sin(rad(a2))
  return `<path d="M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}" fill="none" stroke="${color}" stroke-width="${w}"/>`
}

const figBus = mech7CSvg(520, 180, 'A bus seen from the side: it travels to the right while each wheel spins about its own centre, one wheel doing two jobs at once', [
  mech7CTxt(330, 38, 'the bus goes this way at v', 12, mech7CC.teal),
  mech7CArrow(120, 34, 200, 34, mech7CC.teal, 3),
  mech7CBox(120, 60, 240, 60, mech7CC.panel, mech7CC.ink, 12),
  mech7CBox(140, 70, 200, 22, mech7CC.white, mech7CC.mid, 4),
  mech7CLine(240, 70, 240, 92, mech7CC.mid, 1.5),
  mech7CLine(290, 70, 290, 92, mech7CC.mid, 1.5),
  mech7CCircle(170, 128, 18, mech7CC.ink),
  mech7CCircle(170, 128, 7, mech7CC.amber),
  mech7CCircle(170, 110, 4, mech7CC.teal),
  mech7CCircle(170, 146, 4, mech7CC.red),
  mech7CCircle(310, 128, 18, mech7CC.ink),
  mech7CCircle(310, 128, 7, mech7CC.amber),
  mech7CLine(60, 146, 460, 146, mech7CC.ink, 2.5),
  mech7CTxt(260, 170, 'one wheel, two jobs at once: it spins and it travels', 12, mech7CC.mid)
])

const figAnatomy = mech7CSvg(560, 300, 'The anatomy of a rolling wheel of radius 0.20 metres: the top point runs at 4 metres per second, the centre at 2, and the contact point with the road stands still, shown as a speed ladder', [
  mech7CTxt(185, 30, 'one wheel, three speeds', 13, mech7CC.ink),
  mech7CArc(170, 185, 74, 235, 295, mech7CC.teal, 2),
  mech7CLine(201.3, 117.9, 191.2, 118.2, mech7CC.teal, 2),
  mech7CLine(201.3, 117.9, 195.0, 110.0, mech7CC.teal, 2),
  mech7CCircle(170, 185, 58, mech7CC.panel, mech7CC.ink, 2.5),
  mech7CLine(170, 185, 170, 131, mech7CC.mid, 1.5),
  mech7CLine(170, 185, 216, 211, mech7CC.mid, 1.5),
  mech7CLine(170, 185, 124, 211, mech7CC.mid, 1.5),
  mech7CCircle(170, 185, 6, mech7CC.amber),
  mech7CCircle(170, 127, 5, mech7CC.teal),
  mech7CCircle(170, 243, 5, mech7CC.red),
  mech7CLine(126, 146, 170, 185, mech7CC.ink, 1.5),
  mech7CTxt(96, 138, 'R = 0.20 m', 11, mech7CC.ink),
  mech7CArrow(170, 185, 246, 185, mech7CC.ink, 3),
  mech7CLine(55, 243, 320, 243, mech7CC.ink, 2.5),
  mech7CTxt(85, 260, 'road', 12, mech7CC.mid, 'start'),
  mech7CTxt(430, 62, 'the speed ladder', 12.5, mech7CC.tealInk),
  mech7CBox(360, 80, 80, 20, mech7CC.teal, mech7CC.ink, 4),
  mech7CTxt(452, 95, 'top point 4 m/s', 11, mech7CC.ink, 'start'),
  mech7CBox(360, 152, 40, 20, mech7CC.amber, mech7CC.ink, 4),
  mech7CTxt(412, 167, 'centre 2 m/s', 11, mech7CC.ink, 'start'),
  mech7CBox(360, 236, 6, 20, mech7CC.red, mech7CC.ink, 3),
  mech7CTxt(378, 251, 'contact point 0', 11, mech7CC.ink, 'start'),
  mech7CTxt(240, 285, 'the contact point stands still; the top point runs at double the centre speed', 11.5, mech7CC.mid)
])

const figEnergy = mech7CSvg(520, 230, 'Energy bars drawn to scale for the rolling cylinder: 6 joules of going energy and 3 joules of spinning energy add to 9 joules, with the spin holding exactly half the going share', [
  mech7CTxt(260, 30, 'where the 9 joules live', 13, mech7CC.ink),
  mech7CBox(70, 60, 240, 30, mech7CC.teal, mech7CC.ink, 3),
  mech7CTxt(322, 80, 'going: 6 J', 12, mech7CC.teal, 'start'),
  mech7CBox(70, 120, 120, 30, mech7CC.amber, mech7CC.ink, 3),
  mech7CTxt(202, 140, 'spinning: 3 J', 12, mech7CC.amber, 'start'),
  mech7CBox(170, 164, 180, 26, mech7CC.panel, mech7CC.mid, 13),
  mech7CTxt(260, 181, 'total KE = 6 + 3 = 9 J', 12, mech7CC.tealInk),
  mech7CTxt(260, 212, 'drawn to scale: the spin holds exactly half the going energy', 11.5, mech7CC.mid)
])

const figRace = mech7CSvg(560, 300, 'Four racers released together on a 30 degree slope of height 1 metre: the solid sphere finishes at 3.7417 metres per second, the solid cylinder at 3.6148, the hollow sphere at 3.4293, and the ring trails at 3.1305', [
  mech7CTxt(300, 30, 'the great shape race: same hill, same height', 13, mech7CC.ink),
  mech7CLine(60, 60, 140, 60, mech7CC.mid, 1.5, '5 4'),
  mech7CArc(60, 60, 24, 0, 30, mech7CC.mid, 2),
  mech7CTxt(98, 50, '30°', 12, mech7CC.ink),
  mech7CLine(60, 60, 346, 225, mech7CC.ink, 2.5),
  mech7CLine(60, 225, 346, 225, mech7CC.sep, 1.5),
  mech7CLine(346, 225, 520, 225, mech7CC.ink, 2.5),
  mech7CLine(60, 60, 60, 225, mech7CC.mid, 1.5, '5 4'),
  mech7CTxt(75, 246, 'h = 1.00 m', 11.5, mech7CC.ink),
  mech7CCircle(156.5, 100.7, 13, mech7CC.white, mech7CC.red, 3.5),
  mech7CCircle(206.5, 129.6, 13, mech7CC.white, mech7CC.orange, 3),
  mech7CCircle(206.5, 129.6, 6.5, mech7CC.white, mech7CC.orange, 1.5),
  mech7CCircle(256.5, 158.4, 13, mech7CC.panel, mech7CC.ink, 2),
  mech7CCircle(256.5, 158.4, 4.5, mech7CC.amber),
  mech7CCircle(306.5, 187.3, 13, mech7CC.teal, mech7CC.ink, 2),
  mech7CLine(346, 225, 346, 180, mech7CC.ink, 2),
  mech7CBox(346, 180, 30, 16, mech7CC.amber, mech7CC.ink, 2),
  mech7CTxt(372, 245, 'finish', 11.5, mech7CC.ink),
  mech7CTxt(461, 74, 'finish speeds (h = 1.00 m)', 11, mech7CC.tealInk),
  mech7CBox(376, 90, 170, 24, mech7CC.white, mech7CC.ink, 6),
  mech7CCircle(388, 102, 5, mech7CC.teal),
  mech7CTxt(400, 106, 'solid sphere 3.7417 m/s', 10.5, mech7CC.ink, 'start'),
  mech7CBox(376, 120, 170, 24, mech7CC.white, mech7CC.ink, 6),
  mech7CCircle(388, 132, 5, mech7CC.amber),
  mech7CTxt(400, 136, 'solid cylinder 3.6148 m/s', 10.5, mech7CC.ink, 'start'),
  mech7CBox(376, 150, 170, 24, mech7CC.white, mech7CC.ink, 6),
  mech7CCircle(388, 162, 5, mech7CC.orange),
  mech7CTxt(400, 166, 'hollow sphere 3.4293 m/s', 10.5, mech7CC.ink, 'start'),
  mech7CBox(376, 180, 170, 24, mech7CC.white, mech7CC.ink, 6),
  mech7CCircle(388, 192, 5, mech7CC.red),
  mech7CTxt(400, 196, 'ring 3.1305 m/s', 10.5, mech7CC.ink, 'start')
])

const figFriction = mech7CSvg(560, 260, 'The friction surprise: a cylinder pulled forward by a 6 newton force at its centre gains 2 metres per second each second while friction of 2 newton also points forward at the contact point, and the ledger F minus f equals Ma closes exactly', [
  mech7CTxt(280, 28, 'the pull that makes friction push forward', 13, mech7CC.ink),
  mech7CCircle(150, 130, 45, mech7CC.panel, mech7CC.ink, 2.5),
  mech7CCircle(150, 130, 5, mech7CC.amber),
  mech7CCircle(150, 175, 5, mech7CC.red),
  mech7CLine(55, 175, 300, 175, mech7CC.ink, 2.5),
  mech7CArrow(150, 130, 230, 130, mech7CC.teal, 3),
  mech7CTxt(238, 100, 'F = 6 N', 12, mech7CC.teal, 'start'),
  mech7CArrow(152, 198, 220, 198, mech7CC.red, 3),
  mech7CTxt(196, 220, 'f = 2.0 N forward', 12, mech7CC.red),
  mech7CBox(320, 56, 214, 158, mech7CC.panel, mech7CC.mid, 8),
  mech7CTxt(427, 78, 'the ledger check', 12.5, mech7CC.tealInk),
  mech7CTxt(427, 102, 'F − f = Ma', 11.5, mech7CC.ink),
  mech7CTxt(427, 124, '6 − 2 = 4 = 2 × 2', 11.5, mech7CC.ink),
  mech7CTxt(427, 146, 'so a = 2 m s⁻²', 11.5, mech7CC.ink),
  mech7CTxt(427, 168, 'α = a ÷ R = 20 rad s⁻²', 11.5, mech7CC.ink),
  mech7CTxt(427, 190, 'f = Iα ÷ R = 2.0 N forward', 11.5, mech7CC.ink),
  mech7CTxt(170, 246, 'friction points the SAME way as F — that is the surprise', 12, mech7CC.teal)
])

const exFigCyl = mech7CSvg(520, 210, 'Solution diagram: a 2 kilogram solid cylinder rolling down 0.90 metres of height converts 17.64 joules, split into 11.76 joules of going and 5.88 joules of spinning, leaving a finish speed of 3.4293 metres per second', [
  mech7CTxt(260, 28, 'one 2 kg cylinder, 0.90 m of hill: 17.64 J to spend', 12.5, mech7CC.ink),
  mech7CBox(60, 64, 235, 28, mech7CC.teal, mech7CC.ink, 3),
  mech7CTxt(307, 82, 'going: 11.76 J', 11.5, mech7CC.teal, 'start'),
  mech7CBox(60, 116, 118, 28, mech7CC.amber, mech7CC.ink, 3),
  mech7CTxt(190, 134, 'spinning: 5.88 J', 11.5, mech7CC.amber, 'start'),
  mech7CTxt(260, 188, '20 px per joule — the split sends it off at 3.4293 m/s', 11.5, mech7CC.mid)
])

const exFigPull = mech7CSvg(560, 230, 'Solution diagram: an 8 newton pull on a 4 kilogram solid cylinder gives acceleration 1.3333 metres per second squared and forward friction 2.6667 newton at the contact point, and F minus f equals Ma closes exactly', [
  mech7CTxt(280, 28, 'the same forward surprise, scaled up', 13, mech7CC.ink),
  mech7CCircle(130, 110, 40, mech7CC.panel, mech7CC.ink, 2.5),
  mech7CCircle(130, 110, 5, mech7CC.amber),
  mech7CCircle(130, 150, 5, mech7CC.red),
  mech7CLine(45, 150, 300, 150, mech7CC.ink, 2.5),
  mech7CArrow(130, 110, 205, 110, mech7CC.teal, 3),
  mech7CTxt(212, 100, 'F = 8 N', 12, mech7CC.teal, 'start'),
  mech7CArrow(132, 170, 205, 170, mech7CC.red, 3),
  mech7CTxt(168, 192, 'f = 2.6667 N forward', 12, mech7CC.red),
  mech7CBox(320, 50, 214, 132, mech7CC.panel, mech7CC.mid, 8),
  mech7CTxt(427, 72, 'the ledger', 12.5, mech7CC.tealInk),
  mech7CTxt(427, 96, 'a = 8 ÷ (4 + 2) = 1.3333 m s⁻²', 11, mech7CC.ink),
  mech7CTxt(427, 118, 'f = Ia ÷ R² = 2.6667 N forward', 11, mech7CC.ink),
  mech7CTxt(427, 140, 'F − f = Ma checks:', 11, mech7CC.ink),
  mech7CTxt(427, 162, '8 − 2.6667 = 4 × 1.3333 ✓', 11, mech7CC.ink),
  mech7CTxt(280, 220, 'bigger pull, bigger wheel — friction still points forward', 12, mech7CC.teal)
])


const mech7DC = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const mech7DF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mech7DSvg = (w: number, h: number, label: string, body: string | string[]): string => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech7DTxt = (x: number, y: number, s: string, size = 13, color = mech7DC.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${mech7DF}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech7DLine = (x1: number, y1: number, x2: number, y2: number, color = mech7DC.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech7DBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, rx = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" rx="${rx}"/>`
const mech7DCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech7DArrow = (x1: number, y1: number, x2: number, y2: number, color = mech7DC.ink, w = 2.5): string =>
  `<defs><marker id="m${x1}${y1}${x2}${y2}" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${color}"/></marker></defs><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" marker-end="url(#m${x1}${y1}${x2}${y2})" stroke-linecap="round"/>`
const mech7DArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = mech7DC.mid, w = 2): string => {
  const rad = (d: number): number => (d * Math.PI) / 180
  const x1 = cx + r * Math.cos(rad(a1)), y1 = cy + r * Math.sin(rad(a1))
  const x2 = cx + r * Math.cos(rad(a2)), y2 = cy + r * Math.sin(rad(a2))
  return `<path d="M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}" fill="none" stroke="${color}" stroke-width="${w}"/>`
}

const figSkater = mech7DSvg(560, 380, 'The skater ledger in two figures: arms out gives I 2.0 kilogram metre squared and omega 3.0 radians per second; arms in gives I 0.80 and omega 7.5; the angular momentum pill stays L 6.0 both ways, and the kinetic-energy bars grow from 9 joules to 22.5 joules', [
  mech7DCircle(120, 62, 10, mech7DC.panel, mech7DC.ink, 2),
  mech7DLine(120, 72, 120, 112, mech7DC.ink, 2.5),
  mech7DLine(120, 112, 104, 138, mech7DC.ink, 2.5),
  mech7DLine(120, 112, 136, 138, mech7DC.ink, 2.5),
  mech7DLine(120, 82, 84, 82, mech7DC.ink, 2.5),
  mech7DLine(120, 82, 156, 82, mech7DC.ink, 2.5),
  mech7DTxt(120, 158, 'arms out', 12, mech7DC.teal),
  mech7DTxt(120, 182, 'I = 2.0 kg·m²', 12.5, mech7DC.ink),
  mech7DTxt(120, 202, 'ω = 3.0 rad s⁻¹', 12.5, mech7DC.ink),
  mech7DCircle(440, 62, 10, mech7DC.panel, mech7DC.ink, 2),
  mech7DLine(440, 72, 440, 112, mech7DC.ink, 2.5),
  mech7DLine(440, 112, 424, 138, mech7DC.ink, 2.5),
  mech7DLine(440, 112, 456, 138, mech7DC.ink, 2.5),
  mech7DLine(440, 82, 414, 96, mech7DC.ink, 2.5),
  mech7DLine(440, 82, 466, 96, mech7DC.ink, 2.5),
  mech7DTxt(440, 158, 'arms in', 12, mech7DC.teal),
  mech7DTxt(440, 182, 'I = 0.80 kg·m²', 12.5, mech7DC.ink),
  mech7DTxt(440, 202, 'ω = 7.5 rad s⁻¹', 12.5, mech7DC.ink),
  mech7DBox(218, 66, 124, 56, mech7DC.panel, mech7DC.teal, 12),
  mech7DTxt(280, 90, 'L = 6.0', 15, mech7DC.tealInk, 'middle', '700'),
  mech7DTxt(280, 110, 'held the same', 10.5, mech7DC.mid),
  mech7DArrow(162, 94, 212, 94, mech7DC.mid, 2.5),
  mech7DArrow(398, 94, 348, 94, mech7DC.mid, 2.5),
  mech7DTxt(170, 240, 'the kinetic-energy ledger', 13, mech7DC.tealInk),
  mech7DLine(90, 330, 470, 330, mech7DC.ink, 2),
  mech7DBox(130, 301, 90, 29, mech7DC.panel, mech7DC.teal, 3),
  mech7DTxt(175, 291, 'KE = 9 J', 12.5, mech7DC.tealInk),
  mech7DBox(340, 258, 90, 72, mech7DC.panel, mech7DC.teal, 3),
  mech7DTxt(385, 248, 'KE = 22.5 J', 12.5, mech7DC.tealInk),
  mech7DTxt(175, 348, 'before', 11.5, mech7DC.mid),
  mech7DTxt(385, 348, 'after', 11.5, mech7DC.mid),
  mech7DTxt(280, 372, '22.5 ÷ 9 = 2.5 — the arms-in work, paid in full', 12, mech7DC.red)
])

const figCircle = mech7DSvg(520, 320, 'Top view of a point mass on a circle: a 0.5 kilogram mass moves at 4 metres per second on a radius of 0.80 metres; the shaded wedge between two radius lines is the area swept in a short time, and the pill reads L = mvr = 1.6 kilogram metre squared per second', [
  mech7DCircle(150, 175, 95, mech7DC.panel, mech7DC.ink, 2.5),
  mech7DLine(150, 175, 238, 126, mech7DC.ink, 2),
  mech7DLine(150, 175, 244, 192, mech7DC.teal, 2, '5 4'),
  mech7DArc(150, 175, 95, -35, 10, mech7DC.amber, 3),
  mech7DCircle(238, 126, 7, mech7DC.ink),
  mech7DArrow(238, 126, 264, 163, mech7DC.teal, 3),
  mech7DTxt(276, 178, 'v = 4 m/s', 12.5, mech7DC.teal, 'start'),
  mech7DTxt(168, 140, 'r = 0.80 m', 12, mech7DC.ink, 'end'),
  mech7DCircle(150, 175, 4, mech7DC.ink),
  mech7DTxt(136, 192, 'O', 13, mech7DC.ink),
  mech7DBox(330, 40, 165, 50, mech7DC.panel, mech7DC.teal, 10),
  mech7DTxt(412, 62, 'L = mvr = 1.6', 14, mech7DC.tealInk, 'middle', '700'),
  mech7DTxt(412, 82, 'kg·m² s⁻¹', 11.5, mech7DC.mid),
  mech7DTxt(272, 112, 'm = 0.5 kg', 12.5, mech7DC.ink, 'start'),
  mech7DBox(300, 240, 195, 46, mech7DC.panel, mech7DC.mid, 10),
  mech7DTxt(397, 259, 'Kepler, named gently:', 11.5, mech7DC.ink),
  mech7DTxt(397, 277, 'equal areas in equal times', 11.5, mech7DC.tealInk)
])

const figBullet = mech7DSvg(560, 300, 'The bullet-door world in two panels: before, a 0.02 kilogram bullet at 300 metres per second strikes a door 1.0 metre from the hinge and carries angular momentum 6.0; after, the bullet sticks and the door swings at 2.38095 radians per second on a combined inertia of 2.52', [
  mech7DTxt(140, 36, 'before', 13, mech7DC.teal),
  mech7DCircle(140, 80, 8, mech7DC.amber, mech7DC.ink, 2),
  mech7DBox(131, 80, 18, 110, mech7DC.panel, mech7DC.ink),
  mech7DTxt(122, 72, 'hinge', 12, mech7DC.ink, 'end'),
  mech7DArrow(46, 135, 124, 135, mech7DC.teal, 3),
  mech7DTxt(118, 118, '0.02 kg at 300 m/s', 12, mech7DC.teal, 'end'),
  mech7DCircle(131, 135, 4, mech7DC.red),
  mech7DLine(149, 80, 196, 80, mech7DC.mid, 1.5, '4 3'),
  mech7DLine(149, 190, 196, 190, mech7DC.mid, 1.5, '4 3'),
  mech7DLine(196, 80, 196, 190, mech7DC.ink, 1.5),
  mech7DTxt(202, 139, '1.0 m', 12, mech7DC.ink, 'start'),
  mech7DBox(40, 205, 200, 40, mech7DC.panel, mech7DC.teal, 10),
  mech7DTxt(140, 229, 'L about the hinge = 6.0', 12.5, mech7DC.tealInk),
  mech7DArrow(240, 110, 310, 110, mech7DC.mid, 2.5),
  mech7DTxt(275, 94, 'the door swings', 12, mech7DC.mid),
  mech7DTxt(420, 36, 'after', 13, mech7DC.teal),
  mech7DCircle(420, 80, 8, mech7DC.amber, mech7DC.ink, 2),
  mech7DLine(420, 80, 420, 190, mech7DC.mid, 1.5, '5 4'),
  mech7DLine(420, 80, 466, 180, mech7DC.ink, 6),
  mech7DCircle(462, 171, 5, mech7DC.red),
  mech7DArc(420, 80, 30, 65, 90, mech7DC.amber, 2.5),
  mech7DTxt(490, 205, 'the bullet keeps its 1.0 m arm', 11, mech7DC.mid, 'end'),
  mech7DBox(320, 228, 220, 56, mech7DC.panel, mech7DC.teal, 10),
  mech7DTxt(430, 250, 'I = 2.5 + 0.02 = 2.52', 12.5, mech7DC.ink),
  mech7DTxt(430, 272, 'ω = 6.0 ÷ 2.52 = 2.38095 rad s⁻¹', 11.5, mech7DC.tealInk)
])

const figFlow = mech7DSvg(560, 190, 'The update rule as a three-box flow: a steady torque of 0.8 newton metres acting for 3 seconds banks delta L of 2.4, which divides by I 1.6 to give delta omega of 1.5 radians per second', [
  mech7DTxt(280, 34, 'τ = dL/dt — how torque updates the spin ledger', 13, mech7DC.teal),
  mech7DBox(30, 60, 140, 62, mech7DC.panel, mech7DC.mid),
  mech7DTxt(100, 88, 'τ = 0.8 N·m', 13, mech7DC.ink),
  mech7DTxt(100, 108, 'the steady twist', 10.5, mech7DC.mid),
  mech7DArrow(174, 91, 200, 91, mech7DC.ink, 2.5),
  mech7DBox(205, 60, 150, 62, mech7DC.panel, mech7DC.mid),
  mech7DTxt(280, 88, 'ΔL = τ × t', 13, mech7DC.ink),
  mech7DTxt(280, 108, '= 0.8 × 3 = 2.4', 11.5, mech7DC.mid),
  mech7DArrow(359, 91, 385, 91, mech7DC.ink, 2.5),
  mech7DBox(390, 60, 140, 62, mech7DC.panel, mech7DC.mid),
  mech7DTxt(460, 88, 'Δω = 1.5 rad s⁻¹', 13, mech7DC.ink),
  mech7DTxt(460, 108, 'from rest, in 3 s', 10.5, mech7DC.mid),
  mech7DTxt(280, 160, 'with I = 1.6 kg·m², the division gives Δω = 2.4 ÷ 1.6 = 1.5 rad s⁻¹', 12, mech7DC.ink)
])

const exFigSkater = mech7DSvg(520, 330, 'Solution diagram for the exercise skater: arms out carries I 3.0 kilogram metre squared and omega 2.0 radians per second; arms in carries I 1.2 and omega 5.0; the pill holds L 6.0 and the kinetic-energy bars rise from 6 joules to 15 joules', [
  mech7DCircle(110, 58, 9, mech7DC.panel, mech7DC.ink, 2),
  mech7DLine(110, 67, 110, 103, mech7DC.ink, 2.5),
  mech7DLine(110, 103, 96, 126, mech7DC.ink, 2.5),
  mech7DLine(110, 103, 124, 126, mech7DC.ink, 2.5),
  mech7DLine(110, 76, 78, 76, mech7DC.ink, 2.5),
  mech7DLine(110, 76, 142, 76, mech7DC.ink, 2.5),
  mech7DTxt(110, 150, 'I = 3.0 kg·m²', 12, mech7DC.ink),
  mech7DTxt(110, 168, 'ω = 2.0 rad s⁻¹', 12, mech7DC.ink),
  mech7DTxt(110, 186, 'KE = 6 J', 12, mech7DC.tealInk),
  mech7DCircle(410, 58, 9, mech7DC.panel, mech7DC.ink, 2),
  mech7DLine(410, 67, 410, 103, mech7DC.ink, 2.5),
  mech7DLine(410, 103, 396, 126, mech7DC.ink, 2.5),
  mech7DLine(410, 103, 424, 126, mech7DC.ink, 2.5),
  mech7DLine(410, 76, 386, 89, mech7DC.ink, 2.5),
  mech7DLine(410, 76, 434, 89, mech7DC.ink, 2.5),
  mech7DTxt(410, 150, 'I = 1.2 kg·m²', 12, mech7DC.ink),
  mech7DTxt(410, 168, 'ω = 5.0 rad s⁻¹', 12, mech7DC.ink),
  mech7DTxt(410, 186, 'KE = 15 J', 12, mech7DC.tealInk),
  mech7DBox(196, 70, 128, 52, mech7DC.panel, mech7DC.teal, 10),
  mech7DTxt(260, 92, 'L = 6.0', 14, mech7DC.tealInk, 'middle', '700'),
  mech7DTxt(260, 110, 'held the same', 10.5, mech7DC.mid),
  mech7DArrow(148, 96, 192, 96, mech7DC.mid, 2.5),
  mech7DArrow(380, 96, 328, 96, mech7DC.mid, 2.5),
  mech7DLine(70, 290, 450, 290, mech7DC.ink, 2),
  mech7DBox(120, 276, 90, 14, mech7DC.panel, mech7DC.teal, 3),
  mech7DTxt(165, 266, '6 J', 11.5, mech7DC.tealInk),
  mech7DBox(310, 254, 90, 36, mech7DC.panel, mech7DC.teal, 3),
  mech7DTxt(355, 246, '15 J', 11.5, mech7DC.tealInk)
])

const exFigBullet = mech7DSvg(520, 260, 'Solution diagram for the exercise bullet-door: before, the bullet carries L 6.0 about the hinge through its 1.2 metre arm; after, the door plus bullet spin together at 2.0 radians per second on I 3.00', [
  mech7DTxt(90, 36, 'before', 13, mech7DC.teal),
  mech7DCircle(90, 60, 8, mech7DC.amber, mech7DC.ink, 2),
  mech7DBox(81, 60, 18, 120, mech7DC.panel, mech7DC.ink),
  mech7DArrow(16, 120, 74, 120, mech7DC.teal, 3),
  mech7DTxt(58, 104, 'bullet', 11, mech7DC.teal, 'end'),
  mech7DTxt(58, 142, '250 m/s', 11, mech7DC.teal, 'end'),
  mech7DCircle(81, 120, 4, mech7DC.red),
  mech7DLine(99, 60, 140, 60, mech7DC.mid, 1.5, '4 3'),
  mech7DLine(99, 180, 140, 180, mech7DC.mid, 1.5, '4 3'),
  mech7DLine(140, 60, 140, 180, mech7DC.ink, 1.5),
  mech7DTxt(146, 124, '1.2 m', 12, mech7DC.ink, 'start'),
  mech7DArrow(160, 110, 250, 110, mech7DC.mid, 2.5),
  mech7DTxt(320, 36, 'after', 13, mech7DC.teal),
  mech7DCircle(320, 60, 8, mech7DC.amber, mech7DC.ink, 2),
  mech7DLine(320, 60, 320, 180, mech7DC.mid, 1.5, '5 4'),
  mech7DLine(320, 60, 385, 170, mech7DC.ink, 6),
  mech7DCircle(381, 164, 5, mech7DC.red),
  mech7DArc(320, 60, 28, 59, 90, mech7DC.amber, 2.5),
  mech7DBox(180, 195, 330, 52, mech7DC.panel, mech7DC.teal, 10),
  mech7DTxt(345, 215, 'L = 0.02 × 250 × 1.2 = 6.0 kg·m² s⁻¹', 11.5, mech7DC.ink),
  mech7DTxt(345, 237, 'I after = 2.98 + 0.02 = 3.00 → ω = 2.0 rad s⁻¹', 11.5, mech7DC.tealInk)
])


const mech7EC = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const mech7EF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mech7ESvg = (w: number, h: number, label: string, body: string | string[]): string => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech7ETxt = (x: number, y: number, s: string, size = 13, color = mech7EC.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${mech7EF}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech7ELine = (x1: number, y1: number, x2: number, y2: number, color = mech7EC.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech7EBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, rx = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" rx="${rx}"/>`
const mech7ECircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech7EArrow = (x1: number, y1: number, x2: number, y2: number, color = mech7EC.ink, w = 2.5): string =>
  `<defs><marker id="m${x1}${y1}${x2}${y2}" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${color}"/></marker></defs><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" marker-end="url(#m${x1}${y1}${x2}${y2})" stroke-linecap="round"/>`
const mech7EArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = mech7EC.mid, w = 2): string => {
  const rad = (d: number): number => (d * Math.PI) / 180
  const x1 = cx + r * Math.cos(rad(a1)), y1 = cy + r * Math.sin(rad(a1))
  const x2 = cx + r * Math.cos(rad(a2)), y2 = cy + r * Math.sin(rad(a2))
  return `<path d="M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}" fill="none" stroke="${color}" stroke-width="${w}"/>`
}


/* part-mech706 — seat 7.6 'Combined Translation and Rotation' (PHYSICS RUN 26)
 * ORCHESTRATOR DIRECT-WRITE per the v9.1 staged-seats ladder: the seat died
 * empty twice on the degraded gateway, so the ladder's final rung is the
 * direct-write, scoped by the ~35-minute valve. Contract: SPEC_CORE.md. */

const mech7FC = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const mech7FF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mech7FSvg = (w: number, h: number, label: string, body: string | string[]): string => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech7FTxt = (x: number, y: number, s: string, size = 13, color = mech7FC.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${mech7FF}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech7FLine = (x1: number, y1: number, x2: number, y2: number, color = mech7FC.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech7FBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, rx = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" rx="${rx}"/>`
const mech7FCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech7FArrow = (x1: number, y1: number, x2: number, y2: number, color = mech7FC.ink, w = 2.5): string =>
  `<defs><marker id="mf${x1}x${y1}x${x2}x${y2}" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${color}"/></marker></defs><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" marker-end="url(#mf${x1}x${y1}x${x2}x${y2})" stroke-linecap="round"/>`
const mech7FArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = mech7FC.mid, w = 2): string => {
  const rad = (d: number): number => (d * Math.PI) / 180
  const x1 = cx + r * Math.cos(rad(a1)), y1 = cy + r * Math.sin(rad(a1))
  const x2 = cx + r * Math.cos(rad(a2)), y2 = cy + r * Math.sin(rad(a2))
  return `<path d="M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}" fill="none" stroke="${color}" stroke-width="${w}"/>`
}


/* mech7G helpers — seat 7.7 family (disjoint per the chapter contract, exact SPEC_CORE code) */
const mech7GC = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const mech7GF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mech7GSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech7GTxt = (x: number, y: number, s: string, size = 13, color = mech7GC.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${mech7GF}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech7GLine = (x1: number, y1: number, x2: number, y2: number, color = mech7GC.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech7GBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, rx = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" rx="${rx}"/>`
const mech7GCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech7GArrow = (x1: number, y1: number, x2: number, y2: number, color = mech7GC.ink, w = 2.5): string =>
  `<defs><marker id="m${x1}${y1}${x2}${y2}" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${color}"/></marker></defs><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" marker-end="url(#m${x1}${y1}${x2}${y2})" stroke-linecap="round"/>`
const mech7GArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = mech7GC.mid, w = 2): string => {
  const rad = (d: number): number => (d * Math.PI) / 180
  const x1 = cx + r * Math.cos(rad(a1)), y1 = cy + r * Math.sin(rad(a1))
  const x2 = cx + r * Math.cos(rad(a2)), y2 = cy + r * Math.sin(rad(a2))
  return `<path d="M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}" fill="none" stroke="${color}" stroke-width="${w}"/>`
}

export const lessonMech701: Lesson = {
  id: 'pmech-torque-inertia',
  number: '7.1',
  title: 'Torque and Inertia',
  concepts: ['torque', 'moment arm', 'couple', 'counterclockwise positive', 'torque balance', 'rotational inertia', 'τ = Iα'],
  prerequisites: ['pmech-neutron-atom-collision'],
  sources: ['ncert-class-11-keph106', 'openstax-up1-ch10-11'],
  objectives: [
    'Compute torque as τ = rF sin θ and read the spanner world: 15 N at 0.30 m gives 4.50 N·m square-on, and the same push at 60° gives 3.8971 N·m through the moment arm d = 0.2598 m.',
    'Show that a couple of two 10 N forces 0.24 m apart delivers 2.40 N·m about ANY axis, using the walk 10 × 0.34 − 10 × 0.10 = 2.4.',
    'Use the torque balance to find an unseen force: 20 N at 0.45 m is held level by 15 N at 0.60 m.',
    'Name rotational inertia I and drive the bridge τ = Iα: with I = 0.90 kg·m² under τ = 4.5 N·m the spin-up is α = 5 rad s⁻², reaching ω = 20 rad s⁻¹ after 4 s from rest.',
    'Quote the standard-body formulas — rod ML²/12 about its centre, ML²/3 about its end, disc MR²/2, ring MR², solid sphere 2MR²/5, hollow sphere 2MR²/3 — and keep the counterclockwise-positive sign craft.'
  ],
  blocks: [
    { kind: 'para', text: 'Here is a small mystery hiding in your own bedroom door. The door has a hinge on one edge. And the handle? The handle sits way out on the far edge. Makers of doors do this everywhere on Earth. Why not put the handle near the hinge, right where your hand naturally lands? Try it sometime. Push the door near the hinge: your whole arm strains and the door barely moves. Push the far edge with one lazy finger: it swings wide open. Same door. Same you. Different spot. Something about turning cares deeply about WHERE a push lands.' },
    { kind: 'heading', text: 'A Door, a Doorknob, and a Question' },
    { kind: 'para', text: 'You arrive at chapter seven straight from the collision lesson that closed chapter six. There, pushes changed motion through time. Here, pushes change SPIN through time. The question on the table is old and lovely: how hard is it to turn something? Not how hard to lift it. How hard to TWIST it. A jar lid, a spanner on a rusted bolt, a merry-go-round, a grindstone — all of them ask the same question of your hands.' },
    { kind: 'para', text: 'Physicists give the answer a name. The name is torque. Torque is the turning power of a push. Every push has a straight-line muscle — that was force, chapter one’s friend. But a push aimed sideways of a pivot also has a twist muscle. That twist muscle is torque. This whole lesson builds the tool, measures it, balances it, and then meets the thing that resists it: rotational inertia, the stubbornness of spin.' },
    { kind: 'figure', caption: 'a door from above: the same push turns the door more the farther it sits from the hinge', svg: figDoor },
    { kind: 'para', text: 'Look at the top-view of the door. The two pushes are drawn honestly. The push near the hinge is drawn long — it costs a big force. The push at the far edge is drawn short — a small force is enough. The hinge is the pivot, the pin everything swings about. The farther the push sits from the pivot, the more turn each newton of force buys. Door makers knew this long before physics wrote it down. They put the doorknob at the far edge on purpose. Your hand has been doing torque experiments all your life.' },
    { kind: 'para', text: 'Before we sharpen the tool, here is the map of the whole chapter. Seven lessons. Each one hands you one more piece of the spinning world. This first lesson lays the two foundation stones: torque, the twist-push, and inertia, the twist-stubbornness. Everything after stands on them.' },
    { kind: 'list', ordered: true, items: [
      'Torque and Inertia (pmech-torque-inertia) — this lesson: the twist-push and the stubbornness.',
      'The Axis Theorems (pmech-axis-theorems) — shortcuts that compute inertia for new axes.',
      'Rolling Craft (pmech-rolling-craft) — spinning and travelling at once, wheels done right.',
      'Angular Momentum (pmech-angular-momentum) — the spin ledger nature never fudges.',
      'Rigid-Body Equilibrium and the Torque Balance (pmech-rigid-equilibrium) — ladders, seesaws, and toppling.',
      'Combined Translation and Rotation (pmech-combined-trans-rot) — bodies that slide and spin together.',
      'The Rotation Register (pmech-rotation-register) — the whole unit reviewed in one census.'
    ] },
    { kind: 'para', text: 'Notice where you stand: at the very base of the ladder. Lesson two will sharpen inertia into formulas with theorems. Lesson three rolls wheels. Lesson four balances the books of spin. Lessons five and six push the balance and the mixing of slide with spin. And lesson seven gathers everything. But the words torque and inertia must be yours first. So we begin where every twist begins — with a push, a pivot, and a distance.' },
    { kind: 'heading', text: 'The Spanner: Measuring a Twist' },
    { kind: 'para', text: 'Time for honest numbers. Take a spanner — a wrench — on a stubborn nut. The nut is the pivot. You grip the spanner 0.30 m from the nut and push with 15 N, square across the handle. Square across means the push is perpendicular to the handle. What twist arrives at the nut? Physics writes the answer as one small product: the force times the distance. So 15 × 0.30 = 4.50. The unit is newton metres, written N·m. The torque is 4.50 N·m.' },
    { kind: 'para', text: 'Feel the shape of that answer. It is force TIMES distance. Double the force, double the twist. Double the grip distance, double the twist again. This is why the long spanner beats the short one. This is why the doorknob lives far from the hinge. It is why every wrench in every garage on the planet has a long handle. Distance multiplies muscle. Nobody shouts about this. But every mechanic lives by it.' },
    { kind: 'figure', caption: 'the spanner world in two views: the square-on push gives 4.50 N·m, and the 60° push gives 3.8971 N·m through its moment arm d = 0.2598 m', svg: figSpanner },
    { kind: 'para', text: 'The figure shows the spanner twice. In the top view the push is square-on, at 90° to the handle, and the full 0.30 m of handle works for you. The answer is the full 4.50 N·m. In the bottom view the same 15 N push arrives at 60° to the handle — a lazy, slanting push. Now the nut feels less twist. How much less? The rule says multiply by the sine of the angle. Sin 60° is 0.8660. So the torque is 4.50 × 0.8660 = 3.8971 N·m. Same push, same spanner, smaller twist. The angle itself eats some of your muscle.' },
    { kind: 'para', text: 'There is a second way to see the slanting push, and it is the craftsman’s way. Ask: how far off the line of the push does the nut sit, measured straight across? That shortest gap is called the moment arm — the perpendicular gap between the pivot and the push’s road. For the 60° push, the moment arm is d = 0.30 × sin 60° = 0.2598 m. Then the torque is simply force times arm: 15 × 0.2598 = 3.8971 N·m. Same answer, as it must be. The dashed line in the figure draws that arm, perpendicular to the push’s road, with the little square corner marking the right angle.' },
    { kind: 'callout', tone: 'definition', title: 'Torque, formally', text: 'Formal sentence first. The torque of a force F about a pivot is $\tau = \vec{r} \times \vec{F}$, where $\vec{r}$ runs from the pivot to the point where the force acts; its size is $\tau = rF \sin\theta$, with θ the angle between them, and its unit is the newton metre (N·m). Equally: τ = F × d, where d = r sin θ is the moment arm, the perpendicular gap from the pivot to the line of action of the force. In five-year-old words: torque is the twist muscle of a push — the push times how far off-centre it lands, and a slanting push only counts its sideways part.' },
    { kind: 'para', text: 'The old course catalog had a line called “calculation of torque”. That line folds into this lesson now, right here, because the calculation is exactly this craft: two roads to the same number. Road one: τ = rF sin θ, when you know the angle. Road two: τ = F × d, when you can see the moment arm. Pick whichever the picture hands you. Exam questions often hide the angle and show the perpendicular gap — road two. Others give the angle and ask for the arm — road one. Both roads end at the same N·m.' },
    { kind: 'table', caption: 'the same 15 N push on the same 0.30 m spanner, at three angles', head: ['Angle between push and handle', 'Moment arm d = r sin θ', 'Torque τ = F × d'], rows: [
      ['90°', '0.30 m', '4.50 N·m'],
      ['60°', '0.2598 m', '3.8971 N·m'],
      ['0°', '0 m', '0 N·m']
    ] },
    { kind: 'para', text: 'The last row is the shocker. Push straight ALONG the handle, at 0°, and the torque is zero. The nut feels the squeeze but does not turn at all. Every bit of the 15 N runs down the handle into the pivot and none of it turns. This is the first law of getting unstuck: aim ACROSS the handle, never along it. A door pushed edge-on toward its hinge will not open. A bottle cap pushed straight down will not twist. Angle is muscle too.' },
    { kind: 'para', text: 'One more craft rule before the couple: spins have a direction. The door can swing open clockwise or counterclockwise. Clockwise means the way clock hands travel. Counterclockwise means the way you turn a jar lid to OPEN it. We need a bookkeeping choice, and the world’s choice is this: counterclockwise is positive, clockwise is negative. So a torque that would open a jar lid is a plus torque. A torque that would tighten it is a minus torque. When several twists act at once, you just add them with their signs. A plus 4.50 and a minus 2.00 leave a plus 2.50 N·m — the object yields to the winner.' },
    { kind: 'callout', tone: 'warn', title: 'The sign slip', text: 'Two classic slips live here. First: forgetting that a slanting push loses power — write τ = rF even when θ is not 90°, and the answer comes out too big. Always ask for the angle, or for the moment arm. Second: treating torques like they are all on one team. A twist that turns the body clockwise and one that turns it counterclockwise fight each other. Add them as plus and minus, with counterclockwise positive. Balance problems in lesson five live entirely on this rule.' },
    { kind: 'heading', text: 'The Couple: a Pure Twist' },
    { kind: 'para', text: 'Now a beautiful special case. Put TWO equal pushes on a body, equal in size, opposite in direction, on parallel roads a fixed gap apart. Turn a steering wheel: your left hand pushes up, your right hand pushes down. Open a jar lid: thumb one way, fingers the other. That tag-team is called a couple — two equal, opposite forces that together produce only a twist, no net push. The old catalog kept “couple” as its own separate line. That line folds into this lesson now, because a couple is just torque with a lovely extra power: its value refuses to depend on where you measure it.' },
    { kind: 'para', text: 'Our pinned couple: two forces of 10 N each, opposite ways, on roads 0.24 m apart. The gap between the two roads is the couple’s arm. The torque is one force times the arm: 10 × 0.24 = 2.40 N·m. The net FORCE, by contrast, is zero — 10 N up and 10 N down cancel exactly. So the couple cannot slide the body anywhere. It can only spin it. A steering wheel, a screwdriver between two fingers, a helicopter’s tail rotor against the main rotor — couples at work, twisting without pushing.' },
    { kind: 'figure', caption: 'a couple: two equal, opposite 10 N pushes 0.24 m apart spin the bar the same way about any axis', svg: figCouple },
    { kind: 'para', text: 'Here is the couple’s magic trick, and we will walk it slowly. Torque, we said, is measured about a pivot — a chosen axis. Change the axis, and a single force changes its torque. But a couple does not. Put the axis 0.10 m beyond the left force, outside the pair. The left force now sits 0.10 m from the axis; the right force sits 0.34 m from it. About this axis, the left push gives a torque of one sign and the right push gives the other sign — but both turn the bar the same way, remember, and the bigger arm wins. The sum: 10 × 0.34 − 10 × 0.10 = 3.4 − 1.0 = 2.4 N·m. Two point four again!' },
    { kind: 'para', text: 'Move the axis anywhere you like. Between the forces, the two torques ADD: 10 × 0.12 plus 10 × 0.12, still 2.4. Far outside, they partly cancel, and the difference is still 2.4. The couple’s torque is 2.40 N·m about ANY axis whatever. That is the fold’s deepest idea, and it earns the couple its own name: a free torque. A couple travels. You can slide it along a shaft, shift it sideways, park it anywhere on the body — the twist it delivers never changes. Every spanner trick, every screwdriver grip, every twin-engine propeller setup leans on this freedom.' },
    { kind: 'heading', text: 'The Torque Balance' },
    { kind: 'para', text: 'Torque is not only for spinning things up. It is also for keeping things perfectly still. Meet the balance world: a light lever resting on a pivot. On the left arm, 0.45 m from the pivot, hangs a 20 N weight. On the right arm, 0.60 m out, hangs an unknown weight F. The lever sits dead level. What is F? Your gut already leans the right way: the left weight sits CLOSER to the pivot, so it must be the heavier one to keep its side ruling. Twenty newtons up close versus some smaller newtonage far out.' },
    { kind: 'para', text: 'Now the bookkeeping. The 20 N pulls its side down — say that twist is counterclockwise, so plus. The unknown F pulls its side down the other way — clockwise, so minus. Level means: no net twist. Plus 20 × 0.45 minus F × 0.60 equals zero. So 20 × 0.45 = F × 0.60. The left side is 9. And F = 9 ÷ 0.60 = 15 N. There is the answer: 15 N at 0.60 m exactly balances 20 N at 0.45 m. Big force close in, small force far out, and the products agree.' },
    { kind: 'figure', caption: 'the torque balance: 20 N at 0.45 m is held level by F at 0.60 m — the lever rule gives F = 15 N', svg: figBalance },
    { kind: 'para', text: 'That little equation — total plus torque equals total minus torque — is called the principle of moments. Moment is an old word for torque; you will see both. The principle is the seesaw’s law, the lever’s law, the balance scale’s law. Archimedes sold it with a boast: give me a place to stand and I shall move the Earth. He meant exactly this product-matching. The law does all the work in lesson five, where ladders lean and boxes teeter on their edges.' },
    { kind: 'para', text: 'One craft secret hides in the picture. We took torques about the PIVOT — and look what happens: the pivot’s own upward push on the lever has zero arm there. Its moment arm is zero, so its torque is zero, so it vanishes from the equation without us ever knowing its size. Choosing the right axis can delete an unknown force from your problem in one stroke. Exam solvers live on this trick. When a problem shows you a hinge or a pivot with an unknown force in it, take your torques about that very point and watch the unknown disappear.' },
    { kind: 'heading', text: 'Rotational Inertia: the Stubbornness of Spin' },
    { kind: 'para', text: 'So pushes twist. But what resists the twist? For straight-line motion, the answer was mass: a loaded trolley resists your shove more than an empty one. Spin has its own stubbornness, and it is not the same thing as mass. Wave a door about its hinge: easy. Now take the door off and spin it flat like a pizza: hard. Same door, same mass. Different resistance. The difference is WHERE the mass sits relative to the axis.' },
    { kind: 'para', text: 'This new stubbornness gets a name: rotational inertia. Some books call it moment of inertia and give it the letter I. Rotational inertia measures how much a body fights a change in its spin. Mass far from the axis fights hard — the far rim of a merry-go-round must be dragged around a big circle. Mass near the axis barely fights at all. That is why a figure skater pulls her arms in and suddenly spins faster. She has not lost mass. She has moved mass inward, toward her axis, and her stubbornness has dropped. The old catalog carried several separate lamina lines — square lamina, triangle, radius of gyration. Lesson two folds them in, all built on the word we are naming right now.' },
    { kind: 'terms', items: [
      { term: 'torque (τ)', def: 'the turning power of a push: force times moment arm, in N·m. The twist muscle.' },
      { term: 'moment arm (d)', def: 'the perpendicular gap from the pivot to the push’s line of action: d = r sin θ.' },
      { term: 'couple', def: 'two equal, opposite forces on parallel roads; their torque is the same about any axis.' },
      { term: 'counterclockwise positive', def: 'the sign bookkeeping: opening-a-jar twists are plus, clock-hand twists are minus.' },
      { term: 'rotational inertia (I)', def: 'a body’s stubbornness about spin: how hard it is to change how fast it turns, in kg·m².' },
      { term: 'angular acceleration (α)', def: 'how fast the spin speed grows, in rad s⁻². The spinning cousin of acceleration a.' }
    ] },
    { kind: 'heading', text: 'The Grindstone Bridge: τ = Iα' },
    { kind: 'para', text: 'Now the two halves of the lesson shake hands. On one side, torque — the twist-push we measured on the spanner. On the other side, rotational inertia — the stubbornness we named on the door. Our pinned world is a grindstone: a heavy stone on an axle, with rotational inertia I = 0.90 kg·m². A steady handle pull delivers a torque τ = 4.5 N·m. What happens to the stone? It spins faster and faster. But HOW fast its spin grows is a clean division, and the division is one of the great laws of physics wearing a new hat.' },
    { kind: 'figure', caption: 'the grindstone bridge: a torque of 4.5 N·m on I = 0.90 kg·m² spins the stone up to 20 rad s⁻¹ in 4 s from rest', svg: figBridge },
    { kind: 'para', text: 'Walk the three boxes left to right. Box one: the twist, τ = 4.5 N·m. Box two: the stone divides the twist by its stubbornness — 4.5 ÷ 0.90 = 5 — so the spin speed grows by 5 rad s⁻². That growth rate is the angular acceleration α, the spinning cousin of acceleration. Box three: the stone starts from rest, so after 4 seconds its spin speed is ω = 5 × 4 = 20 rad s⁻¹. And the angle swept in those 4 seconds is θ = ½ × 5 × 16 = 40 rad — about 6.4 full turns, since one turn is 2π rad ≈ 6.283.' },
    { kind: 'callout', tone: 'definition', title: 'The bridge law, formally', text: 'Formal sentence first. For a rigid body free to rotate about a fixed axis, $\tau = I\alpha$: the net torque about that axis equals the body’s rotational inertia times its angular acceleration. It is Newton’s second law for rotation, and it holds point-by-point for every particle of the body. In five-year-old words: the twist you deliver, divided by how stubborn the thing is, tells you how fast its spinning speeds up.' },
    { kind: 'example', title: 'World 7A-4 walk: the grindstone wakes up', steps: [
      'Sol. The grindstone carries I = 0.90 kg·m² and the handle delivers τ = 4.5 N·m. The bridge law τ = Iα ties them together.',
      'Now, solve the bridge for the spin-up: α = τ ÷ I = 4.5 ÷ 0.90 = 5 rad s⁻². Every second, the spin speed gains 5 rad s⁻¹.',
      'Now, the stone starts from rest, so ω = α × t. After 4 s: ω = 5 × 4 = 20 rad s⁻¹.',
      'So, the angle swept in those 4 s is θ = ½αt² = ½ × 5 × 16 = 40 rad, which is 40 ÷ 6.283 ≈ 6.4 full turns.',
      'Hence the push that once lifted trolleys now wakes a stone: α = 5 rad s⁻² and ω = 20 rad s⁻¹ after 4 s from rest.'
    ], answer: 'α = 5 rad s⁻², ω = 20 rad s⁻¹ after 4 s from rest' },
    { kind: 'para', text: 'Keep the dictionary open, because it is the map of the whole chapter. Newton gave us F = ma for pushes. Rotation gets the same song in a lower key: τ = Iα for twists. Every player has a double. Force plays torque. Mass plays rotational inertia. Acceleration plays angular acceleration. Speed plays angular speed. Even momentum and Newton’s laws themselves come back in lesson four wearing rotation hats. Once you see the dictionary, the chapter stops being seven strange topics and becomes one old friend in seven costumes.' },
    { kind: 'table', caption: 'the dictionary between the straight-line world and the spinning world', head: ['Straight-line world', 'Spinning world', 'Who they are'], rows: [
      ['F, force, in N', 'τ, torque, in N·m', 'the push — straight or twisty'],
      ['m, mass, in kg', 'I, rotational inertia, in kg·m²', 'the stubbornness'],
      ['a, in m s⁻²', 'α, in rad s⁻²', 'how fast speed grows'],
      ['v, in m s⁻¹', 'ω, in rad s⁻¹', 'how fast right now'],
      ['F = ma', 'τ = Iα', 'Newton’s second law, two hats']
    ] },
    { kind: 'heading', text: 'A Field Guide of Rotational Inertias' },
    { kind: 'para', text: 'For the trolley, stubbornness was just its mass — one number, done. For spin, stubbornness is mass AND where the mass sits. So each shape carries its own formula, always of the form: mass times a length squared. The length squared is the fingerprint of geometry. A ring keeps all its mass out at radius R, the worst place to sit, so it pays the full MR². A disc spreads its mass inward, and pays only half: MR² ÷ 2. Spheres tuck mass even closer and pay less still. The table below is a field guide — formulas only, no numbers, because the numbers come from YOUR bodies, not this page’s.' },
    { kind: 'table', caption: 'standard bodies and their rotational inertias — formulas only, always about the stated axis', head: ['Body', 'Axis', 'Rotational inertia'], rows: [
      ['thin ring', 'through the centre, perpendicular to the ring’s plane', 'MR²'],
      ['hollow cylinder (thin tube)', 'along its own long axis', 'MR²'],
      ['flat disc', 'through the centre, along the symmetry axis', 'MR²/2'],
      ['solid sphere', 'through the centre, any diameter', '2MR²/5'],
      ['hollow sphere (thin shell)', 'through the centre', '2MR²/3'],
      ['uniform rod', 'through the centre, across the rod', 'ML²/12'],
      ['uniform rod', 'through one end, across the rod', 'ML²/3']
    ] },
    { kind: 'para', text: 'Read the rod’s two lines slowly, because they whisper the next lesson. The same rod, same mass, same length: ML²/12 about its centre, but ML²/3 about its end. Dividing, the end figure is four times bigger. Nothing was added. The mass merely moved — in the accounting sense — farther from the new axis. The honest horizon note sits right here: rotational inertia DEPENDS ON THE AXIS. Quote an inertia without naming its axis and you have said nothing. Every formula above is welded to its stated axis, and lesson two builds the two theorems that carry I from one axis to another.' },
    { kind: 'para', text: 'Notice what the formulas never do: they never name the material. Wood disc, iron disc, cheese disc — same M, same R, same I about the centre. Rotational inertia is deaf to what a body is made of. It only asks how much mass and how far out. That is why the skater trick works and why flywheels put their mass in the rim, the expensive far-out place, where each kilogram fights hardest. Engineers pay for rim-loading exactly because stubbornness is what a flywheel is FOR.' },
    { kind: 'para', text: 'One more habit before the checkpoint, and it is the habit of the whole chapter: draw before you divide. Every torque question is a picture question first. Find the pivot. Find each push’s road. Drop the perpendicular, read the arm, mind the sign. Then — only then — let the arithmetic speak. The checkpoint below is small, but treat each item as a tiny drawing exercise and it will feel easy.' },
    { kind: 'para', text: 'A quick word about the unit on the speed, because it confuses honest people. Why rad s⁻¹ and not turns per second? Because the radian is the angle unit that makes the mathematics clean: one radian of angle is the arc where the curved distance equals the radius. One full turn is 2π rad ≈ 6.283 rad. Everything in the spinning world — ω, α, and the θ = ½αt² walk from the grindstone — speaks radians. Degrees are for drawing pictures; radians are for doing sums. The grindstone’s 20 rad s⁻¹ is about 3.2 turns per second. Both sentences say the same thing. The sums only work in the first language.' },
    { kind: 'para', text: 'Also notice what the balance world quietly taught about problem-solving. We never needed the pivot’s own push on the lever — a big, real, unknown force — because we chose the axis at the pivot and the unknown deleted itself. This is the first taste of a craft the whole chapter uses: the axis is YOURS to choose, and a clever choice removes work. Lesson five turns that craft into a full toolkit for ladders and planks. For now, remember the taste: when an unknown force sits at a hinge or a pivot, take your torques exactly there.' },
    { kind: 'quiz', title: 'Checkpoint: torque and inertia', items: [
      {
        q: 'A doorknob sits far from the hinge. The deep reason is that a push far from the pivot…',
        options: [
          'buys more turn per newton of force',
          'moves the door’s mass closer to the hand',
          'reduces the friction in the hinge',
          'makes the door lighter at the far edge'
        ],
        answer: 0,
        explain: 'Torque is force times distance from the pivot, so the same push delivers more turning power the farther it acts. The door does not change mass or weight, and hinge friction is untouched — only the moment arm grew, which multiplies the twist per newton.'
      },
      {
        q: 'A spanner is pushed with 15 N square across the handle, gripping 0.30 m from the nut. The torque about the nut is…',
        options: ['4.50 N·m', '3.8971 N·m', '45 N·m', '0.02 N·m'],
        answer: 0,
        explain: 'Square-on means θ = 90° and sin 90° = 1, so τ = rF = 0.30 × 15 = 4.50 N·m. The 3.8971 N·m figure belongs to the 60° push, and the other options come from multiplying or dividing in the wrong roles — torque is force times lever distance, in newton metres.'
      },
      {
        q: 'The same 15 N push now arrives at 60° to the spanner handle. The torque about the nut is…',
        options: ['4.50 N·m', '3.8971 N·m', '2.25 N·m', '0 N·m'],
        answer: 1,
        explain: 'Only the sideways part turns: τ = rF sin 60° = 4.50 × 0.8660 = 3.8971 N·m. Equally, the moment arm shrinks to d = 0.30 × sin 60° = 0.2598 m and τ = 15 × 0.2598 gives the same number. The full 4.50 N·m would need a square-on push.'
      },
      {
        q: 'Two 10 N forces act in opposite directions on parallel roads 0.24 m apart — a couple. Its torque…',
        options: [
          'depends on which axis you choose to measure about',
          'is 2.40 N·m about ANY axis whatever',
          'is zero, because the two forces cancel',
          'is 10 × 0.24 × 2 = 4.8 N·m'
        ],
        answer: 1,
        explain: 'A couple’s torque is force times the arm between the roads: 10 × 0.24 = 2.40 N·m, and the axis walk (10 × 0.34 − 10 × 0.10 = 2.4) shows the value is the same about any axis. The forces do cancel as FORCES — that is why the couple spins without pushing — but they do not cancel as torques.'
      },
      {
        q: 'A grindstone has I = 0.90 kg·m². A steady 4.5 N·m torque turns it from rest. After 4 s its spin speed is…',
        options: ['α = 4.5 rad s⁻²', 'ω = 4.5 rad s⁻¹', 'ω = 10 rad s⁻¹', 'ω = 20 rad s⁻¹'],
        answer: 3,
        explain: 'The bridge law gives α = τ ÷ I = 4.5 ÷ 0.90 = 5 rad s⁻². From rest, ω = α × t = 5 × 4 = 20 rad s⁻¹. The first option names an acceleration where a speed is asked, and 10 rad s⁻¹ would need only 2 s — the full 4 seconds of spin-up doubles it again.'
      }
    ] },
    { kind: 'para', text: 'The exercises below climb the same ladder the lesson did. Level one and two are pure spanner craft. Level three bends couples. Level four balances. Levels five and six drive the bridge τ = Iα and add the sign bookkeeping. Every solution follows the staircase: Sol. to open, Now, for each move, So, to gather, Hence to land. Draw the little picture each time — pivot, roads, arms — and each one stays honest.' },
    { kind: 'exercises', title: 'Practice: the turning craft', sets: [
      { level: 'L1', questions: [
        {
          q: 'A box lid is pushed with 12 N at a point 0.25 m from the hinge line, the push square across the lid’s edge. Find the torque about the hinge line.',
          solution: [
            'Sol. The pivot is the hinge line. The push is square across, so θ = 90° and the whole grip distance works.',
            'Now, write the torque as force times distance: τ = rF sin θ = 0.25 × 12 × 1.',
            'So, τ = 3.0 N·m.',
            'Hence the hinge feels a steady twist of 3.0 N·m, entirely from force times arm.'
          ],
          answer: 'τ = 3.0 N·m'
        },
        {
          q: 'The same lid is pushed at another spot with 8 N, gripping 0.40 m from the hinge line, again square across. Which push turns the lid harder — this one or the 12 N push at 0.25 m?',
          solution: [
            'Sol. Both pushes are square-on, so each torque is simply force times grip distance.',
            'Now, the new push gives τ = 0.40 × 8 = 3.2 N·m.',
            'Now, recall the earlier push gave τ = 0.25 × 12 = 3.0 N·m.',
            'So, 3.2 is bigger than 3.0 — the gentler push wins by 0.2 N·m.',
            'Hence the 8 N push at the larger distance turns the lid harder: distance can beat muscle.'
          ],
          answer: 'the 8 N push wins: 3.2 N·m against 3.0 N·m'
        }
      ] },
      { level: 'L2', questions: [
        {
          q: 'A 12 N push arrives at 30° to a gate bar, applied 0.25 m from the hinge. Find the torque and the moment arm.',
          solution: [
            'Sol. A slanting push only counts its sideways share: τ = rF sin θ with θ = 30°.',
            'Now, the moment arm is d = r sin θ = 0.25 × 0.5 = 0.125 m.',
            'So, the torque is τ = F × d = 12 × 0.125 = 1.5 N·m. Cross-check: rF sin θ = 3.0 × 0.5 = 1.5. Both roads agree.',
            'Hence the gate feels τ = 1.5 N·m, delivered through the arm d = 0.125 m.'
          ],
          answer: 'τ = 1.5 N·m, moment arm 0.125 m'
        },
        {
          q: 'A 20 N push acts at 60° to a spanner, applied 0.40 m from the bolt. Find the moment arm and the torque.',
          solution: [
            'Sol. The angle craft applies: the arm is the perpendicular gap from the bolt to the push’s road.',
            'Now, d = r sin θ = 0.40 × sin 60° = 0.40 × 0.8660 = 0.3464 m.',
            'So, τ = F × d = 20 × 0.3464 = 6.9282 N·m. Cross-check: rF sin θ = 8.0 × 0.8660 = 6.9282. Agreement again.',
            'Hence the bolt receives a 6.9282 N·m twist through the arm d = 0.3464 m.'
          ],
          answer: 'd = 0.3464 m, τ = 6.9282 N·m'
        }
      ] },
      { level: 'L3', questions: [
        {
          q: 'A valve wheel is turned by a couple: two 6 N forces, opposite ways, on parallel roads 0.35 m apart. Show that the torque is 2.1 N·m about any axis, taking an axis 0.12 m beyond one force.',
          solution: [
            'Sol. A couple is two equal, opposite forces; the candidate axis sits 0.12 m outside the left force.',
            'Now, from that axis the left force sits 0.12 m away and the right force sits 0.12 + 0.35 = 0.47 m away.',
            'So, the two torques carry opposite signs but turn the wheel the same way, and the sum is 6 × 0.47 − 6 × 0.12 = 2.82 − 0.72 = 2.10 N·m. The figure below draws the walk.',
            'Now, cross-check with the shortcut: couple torque = force × arm = 6 × 0.35 = 2.10 N·m. Same number, as promised.',
            'Hence the couple delivers 2.10 N·m about the chosen axis, and about ANY axis — that is the couple’s freedom.'
          ],
          answer: 'τ = 2.10 N·m, the same about any axis',
          figures: [{ caption: 'the 6 N couple with the axis 0.12 m beyond the left force: 6 × 0.47 − 6 × 0.12 = 2.10 N·m', svg: exFigCouple }]
        },
        {
          q: 'A second couple is made of two 8 N forces 0.30 m apart. Find its torque, and state what net force the couple delivers to the body.',
          solution: [
            'Sol. The torque of a couple is one force times the gap between the two roads.',
            'Now, τ = 8 × 0.30 = 2.4 N·m, the same about any axis whatever.',
            'So, add the forces as vectors: 8 N one way and 8 N the opposite way sum to exactly zero.',
            'Hence the couple delivers τ = 2.4 N·m of pure twist and zero net force — it spins the body without sliding it.'
          ],
          answer: 'τ = 2.4 N·m about any axis, net force 0 N'
        }
      ] },
      { level: 'L4', questions: [
        {
          q: 'A lever rests level on a pivot. A 24 N weight hangs 0.50 m on the left of the pivot. What force F, hanging 0.80 m on the right, keeps it level?',
          solution: [
            'Sol. Level means the plus torques equal the minus torques about the pivot.',
            'Now, take torques about the pivot, where the pivot’s own push has zero arm and vanishes: 24 × 0.50 = F × 0.80.',
            'So, the left product is 12.0, and F = 12.0 ÷ 0.80 = 15 N. The figure below shows the matched arms.',
            'Hence F = 15 N: the smaller far-out weight exactly balances the bigger close-in one.'
          ],
          answer: 'F = 15 N',
          figures: [{ caption: 'the balance arm: 24 N at 0.50 m is matched by F = 15 N at 0.80 m', svg: exFigBalance }]
        },
        {
          q: 'A second lever hangs level with 30 N at 0.40 m on the left. What force balances it at 0.60 m on the right?',
          solution: [
            'Sol. Again the principle of moments: plus torques match minus torques about the pivot.',
            'Now, write it: 30 × 0.40 = F × 0.60.',
            'So, the left side is 12.0, and F = 12.0 ÷ 0.60 = 20 N.',
            'Hence 20 N at 0.60 m holds the 30 N at 0.40 m level — same 12 N·m of twist on each side.'
          ],
          answer: 'F = 20 N'
        }
      ] },
      { level: 'L5', questions: [
        {
          q: 'A wheel has rotational inertia I = 1.2 kg·m². A steady torque of 3.6 N·m acts on it. Find the angular acceleration, and the spin speed after 4 s from rest.',
          solution: [
            'Sol. The bridge law τ = Iα connects the twist to the spin-up.',
            'Now, α = τ ÷ I = 3.6 ÷ 1.2 = 3 rad s⁻² — the spin speed gains 3 rad s⁻¹ every second.',
            'Now, from rest, ω = α × t = 3 × 4 = 12 rad s⁻¹ after 4 s.',
            'So, sanity-check with the dictionary: this is a = F ÷ m and v = a × t wearing rotation hats.',
            'Hence α = 3 rad s⁻² and ω = 12 rad s⁻¹ after 4 s from rest.'
          ],
          answer: 'α = 3 rad s⁻², ω = 12 rad s⁻¹'
        },
        {
          q: 'A flywheel has I = 0.80 kg·m² and feels a steady 2.0 N·m torque from rest. Find α, the spin speed after 4 s, and the angle swept in those 4 s.',
          solution: [
            'Sol. Solve the bridge first, then climb to speed and angle.',
            'Now, α = τ ÷ I = 2.0 ÷ 0.80 = 2.5 rad s⁻².',
            'Now, from rest, ω = α × t = 2.5 × 4 = 10 rad s⁻¹.',
            'So, the angle swept is θ = ½αt² = ½ × 2.5 × 16 = 20 rad — about 3.2 full turns.',
            'Hence α = 2.5 rad s⁻², ω = 10 rad s⁻¹, and θ = 20 rad after the 4 s of spin-up.'
          ],
          answer: 'α = 2.5 rad s⁻², ω = 10 rad s⁻¹, θ = 20 rad'
        }
      ] },
      { level: 'L6', questions: [
        {
          q: 'On a light bar, one twist of +6.0 N·m acts counterclockwise and another of −3.6 N·m acts clockwise. The bar’s rotational inertia is 1.2 kg·m². Find the net torque, the angular acceleration, and the spin speed after 4 s from rest.',
          solution: [
            'Sol. Twists add with their signs, counterclockwise positive — that is the bookkeeping law.',
            'Now, the net torque is τ = 6.0 − 3.6 = 2.4 N·m, so the bar yields to the counterclockwise winner.',
            'So, the bridge gives α = τ ÷ I = 2.4 ÷ 1.2 = 2 rad s⁻², counterclockwise.',
            'Now, from rest, ω = α × t = 2 × 4 = 8 rad s⁻¹ after 4 s.',
            'Hence τ = 2.4 N·m, α = 2 rad s⁻², and ω = 8 rad s⁻¹ — the bar spins faster and faster counterclockwise.'
          ],
          answer: 'τ = 2.4 N·m, α = 2 rad s⁻², ω = 8 rad s⁻¹'
        },
        {
          q: 'A lab rotor has I = 1.5 kg·m². A motor drives it with a steady 6.0 N·m torque from rest for 5 s. Find α, the final spin speed, and the total angle swept.',
          solution: [
            'Sol. One bridge, three results: acceleration, then speed, then angle.',
            'Now, α = τ ÷ I = 6.0 ÷ 1.5 = 4 rad s⁻².',
            'Now, from rest, ω = α × t = 4 × 5 = 20 rad s⁻¹ after 5 s.',
            'So, the angle swept is θ = ½αt² = ½ × 4 × 25 = 50 rad, which is 50 ÷ 6.283 ≈ 8.0 full turns.',
            'Hence α = 4 rad s⁻², ω = 20 rad s⁻¹ after 5 s, and θ = 50 rad — the grindstone world’s walk, at a new size.'
          ],
          answer: 'α = 4 rad s⁻², ω = 20 rad s⁻¹, θ = 50 rad'
        }
      ] }
    ] },
    { kind: 'para', text: 'Where you now stand: torque is yours — the twist muscle, force times arm, counterclockwise positive. The couple is yours — a free twist that travels, worth the same about any axis. The balance is yours — matched products on a level lever. And the bridge is yours: τ = Iα, Newton’s second law in its rotation hat, with inertia as the stubbornness that sets the pace. Next lesson sharpens inertia itself. The axis theorems will carry I from the axes in the field guide to any new axis you are handed — and the rod’s mysterious factor of four between centre and end will stop being a mystery. Keep the dictionary close. The whole chapter speaks it.' }
  ]
}

export const lessonMech702: Lesson = {
  id: 'pmech-axis-theorems',
  number: '7.2',
  title: 'The Axis Theorems',
  concepts: ['moment of inertia', 'perpendicular-axis theorem', 'parallel-axis theorem', 'radius of gyration', 'square lamina census', 'triangular lamina', 'standard-body table'],
  prerequisites: ['pmech-torque-inertia'],
  sources: ['ncert-class-11-keph106', 'openstax-up1-ch10-11'],
  objectives: [
    'Define rotational inertia as I = Σmr² and explain the tilt test: a ring fights twice as hard as the same-mass same-radius disc because every gram of the ring sits at the rim and distance is squared.',
    'State and apply the perpendicular-axis theorem I_z = I_x + I_y for flat laminae, landing the square’s z-axis value Ma²/6 = 0.0533333 kg·m² and, by the symmetry walk, the side and diagonal values Ma²/12 = 0.0266667 kg·m².',
    'State and apply the parallel-axis theorem I = I_cm + Md², walking the square to its edge (Ma²/3 = 0.1066667 kg·m²) and the rod to its end (I_end = ML²/3 = 0.24 kg·m² with the 0.18 gap honoured exactly).',
    'Compute a triangular lamina’s base value I_base = Mh²/6 = 0.018 kg·m² two ways — by slices and by the parallel-axis walk from the centre-of-mass line Mh²/18.',
    'Convert any inertia to its radius of gyration k = √(I/M): the square’s z axis carries k = a/√6 = 0.1632993 m and the rod’s end carries k_end = L/√3 = 0.6928203 m — then quote the standard-body table cold.'
  ],
  blocks: [
    { kind: 'para', text: 'Your bedroom door is lesson one’s old friend. Push far from the hinge and it swings wide. Push near the hinge and it sulks. The hinge is an axis — the straight line the door turns about. But here is a stranger question, one the hinge never asked: how stubborn is that same door about OTHER lines? Take the door off its hinges and hold it flat, like a giant serving tray. Tip it about a line through its middle. One hand flops it easily. Now stand it on edge and spin it about a vertical line through its centre. It whirls lazily, almost giddily. Same door. Same mass. Three axes so far — hinge, tilt line, spinner — and three completely different stubbornnesses.' },
    { kind: 'para', text: 'Now the tilt test that pins this whole lesson down. Take a flat plate and a thin ring, the same mass and the same radius, each spinning on an axle through its centre. Nudge each axle sideways, to tilt each spin. The plate tilts easily — it flops over with a lazy flick. The ring does not. The ring fights the tilt hard, with about twice the stubbornness. Why? Every gram of the ring lives out at the rim — the farthest place from any line through the centre. The plate spreads its grams all the way in to the centre, and inner grams barely fight at all. Distance from the axis rules the fight. And distance SQUARED rules it harder.' },
    { kind: 'heading', text: 'One Number per Axis' },
    { kind: 'para', text: 'Lesson one handed you the bridge law τ = Iα and simply told you I in every problem. Today we open the box. The stubbornness gets its full name: moment of inertia — also called rotational inertia — letter I. And it gets its definition, one line long. Pick the axis first. Always the axis first. Then visit every speck of mass in the body. Take each speck’s mass m and its perpendicular distance r from the axis. Square the distance. Multiply by the mass. Add up all the specks. That total is I.' },
    { kind: 'para', text: 'Written tight: I = Σmr². The Σ is the add-over-every-speck sign, the same Σ that runs through all of physics. Notice the square — it is not decoration. A speck twice as far out counts FOUR times as much, because doubling the distance squares the vote. This is why flywheels put their mass in the rim. Rim real estate is the most expensive place to sit, and engineers buy it on purpose, gram by gram, because far grams fight hardest.' },
    { kind: 'para', text: 'Where does the square come from? From honest bookkeeping you already own. A speck spinning at distance r moves at speed v = rω — the rim of a wheel sweeps a bigger circle in the same turn. Its kinetic energy is ½mv². Add every speck: ½Σm(rω)². Now the beautiful part: the whole body turns together, so ω is the same for every speck, and it hops out of the sum. What remains is ½(Σmr²)ω² — which is ½Iω², the exact twin of ½mv². The square was hiding inside v² all along. The definition is not a rule handed down. It is what the energy books force.' },
    { kind: 'callout', tone: 'definition', title: 'Moment of inertia, formally', text: 'Formal sentence first. The moment of inertia of a body about a chosen axis is the sum, over every particle of the body, of the particle’s mass times the square of its perpendicular distance from that axis: I = Σmr², measured in kg·m². It plays, for rotation about that axis, exactly the role mass plays for straight-line motion. In five-year-old words: I is the spin-stubbornness of a body about ONE chosen line — every gram gets a vote, and far grams vote with their distance squared.' },
    { kind: 'para', text: 'Read the definition once more with the tilt test in mind. The plate and the ring share the same mass M. But the ring parks every gram at the same distance R, so its Σmr² collapses to MR² — the full price, no discount. The plate spreads its grams from the centre out to R, so most of its grams pay less than R², and the total lands at half: MR²/2. Twice the stubbornness for the ring, from the same mass. Distance is the whole story. And the axis is the second half of the story: change the axis, and every r changes with it. One body, many I’s — one per axis. That is why the definition begins with pick the axis.' },
    { kind: 'heading', text: 'A Census of Three Axes' },
    { kind: 'para', text: 'Enough letters — let us census one honest plate. Our World 7B-1 square: a flat square lamina — lamina means a thin flat body, all its mass living in one plane — of mass M = 2 kg and side a = 0.40 m. We will ask for its stubbornness about four axes: a side line through the centre, the diagonal line through the centre, the z axis standing perpendicular to the plate through the centre, and an edge line running along one rim. The figure below shows the three through-centre axes. The edge joins the census a little later, by the parallel walk.' },
    { kind: 'figure', caption: 'the square plate’s three-axis census: side and diagonal both carry Ma²/12, the out-of-plane z axis carries Ma²/6 — the symmetry walk and the perpendicular-axis theorem at work', svg: mech7BFigCensus },
    { kind: 'para', text: 'Hold the answers lightly for one breath: side 0.0266667, diagonal 0.0266667, z axis 0.0533333, edge 0.1066667 kg·m². Two pairs of twins, each step up the ladder a clean doubling. One plate, four axes, four prices. And here is the promise of the whole lesson: every price is computable from ONE strip sum plus two small theorems. Nobody grinds four integrals. That is what theorems are for — they are the machines that carry a hard-won answer to new territory.' },
    { kind: 'heading', text: 'Theorem One: the Perpendicular-Axis Theorem' },
    { kind: 'para', text: 'The first machine serves flat bodies only. Lay a lamina in a plane. Draw two axes in that plane, x and y, crossing at right angles at some point. Stand a third axis, z, perpendicular to the plane through that same point. The theorem ties the three inertias — all measured about the SAME crossing point — in one tidy line.' },
    { kind: 'callout', tone: 'theorem', title: 'The perpendicular-axis theorem', text: 'Formal sentence first. For a planar lamina with x and y axes perpendicular to each other in its plane and z perpendicular to the lamina through the same point, $I_z = I_x + I_y$: the inertia about the out-of-plane axis is the sum of the two in-plane inertias. It is a flat-body gift — the moment the body thickens off the plane, the clean split dies. In five-year-old words: for a flat thing, standing the axis up out of the plate costs exactly the sideways stubbornness plus the up-down stubbornness, nothing more.' },
    { kind: 'para', text: 'The proof is one breath of Pythagoras. Any speck of the flat plate sits at coordinates x and y measured from the crossing point, and its height off the plane is zero. Its distance from the z axis obeys r² = x² + y². Multiply by the speck’s mass and add over all specks: I_z = Σm(x² + y²) = Σmx² + Σmy². But on a flat plate, Σmy² is precisely I_x, and Σmx² is precisely I_y. The z price is the x price plus the y price. Done. The whole theorem is the squared distance splitting into two squared coordinates — geometry doing arithmetic’s job.' },
    { kind: 'para', text: 'Two honesty notes before we cash it. First: this is a lamina’s privilege. A sphere, a box, a thick cylinder — their specks live off any single plane, z is not zero, and the split no longer holds. Second: the three axes must cross at one point and play their stated roles — x and y in the plane, z out of it. Used rightly, the theorem is a factory with two doors. Earn ONE in-plane value and the z value comes free. Or earn the z value and the in-plane values come free, split evenly whenever the body’s symmetry allows. The square census uses the factory in both directions.' },
    { kind: 'heading', text: 'Theorem Two: the Parallel-Axis Theorem' },
    { kind: 'para', text: 'The second machine slides axes. Every body owns one privileged line in each direction: the axis through its centre of mass — the balance point, where the whole mass could sit and still balance. That centre axis is always the CHEAPEST line to spin about among all parallel lines. Every other parallel line costs more. The theorem says exactly how much more, and the fare has a lovely simple shape.' },
    { kind: 'callout', tone: 'theorem', title: 'The parallel-axis theorem', text: 'Formal sentence first. The rotational inertia about any axis equals the inertia about the parallel axis through the centre of mass plus the total mass times the square of the perpendicular gap d between the two axes: I = I_cm + Md². The shifted axis must be parallel to the centre-of-mass axis — slide the line, never tilt it. In five-year-old words: to price a spin about a moved line, pay the body’s cheapest price I_cm once, then pay the fare for carrying the whole mass M at lever arm d — and the fare squares the distance.' },
    { kind: 'para', text: 'Why the fare is M d²: slide the axis by a perpendicular gap d. Each speck’s distance from the new axis mixes its old distance with a share of the shift. Squared, that is: old distance squared, plus twice the shift times the speck’s share, plus the shift squared. Add over all specks. The middle term wipes out completely — the specks’ shares cancel one against another, because the centre of mass is exactly the point where they balance. That cancellation is the balance point earning its keep. What survives: the old total I_cm, plus M d². Squared, as always. And the minimum sits at the centre — any parallel shift can only raise the price.' },
    { kind: 'para', text: 'Use it like a fare table. I_cm is the list price — take it from the field guide or earn it by a strip walk. d is the gap between the two parallel lines, measured perpendicular and honest — not the distance to the body’s far end, the gap between the LINES. Pay M d² once, add, done. The result works for any parallel line on either side. World 7B-4 walks the rod from its balance point to its tip this way, and the gap comes out as a clean M(L/2)². Keep the word parallel stamped on your forehead: the theorem slides, it never tilts.' },
    { kind: 'terms', items: [
      { term: 'lamina', def: 'a thin flat body — all its mass in one plane. Plates, discs, sheets. The perpendicular-axis theorem speaks lamina only.' },
      { term: 'axis (of rotation)', def: 'the straight line a body turns about. Name it before you quote any I.' },
      { term: 'perpendicular-axis theorem', def: 'flat bodies only: I_z = I_x + I_y for three axes through one point, two in the plane and one out of it.' },
      { term: 'parallel-axis theorem', def: 'I = I_cm + Md² for a shift to a parallel line; the centre-of-mass axis is always the cheapest.' },
      { term: 'radius of gyration (k)', def: 'k = √(I/M): the ghost-speck distance that would carry the same I. Belongs to the axis, like I does.' },
      { term: 'symmetry walk', def: 'letting the body’s own balance do the sums: axes that look alike must carry alike values of I.' }
    ] },
    { kind: 'heading', text: 'World 7B-1: the Square Lamina, Walked Three Ways' },
    { kind: 'para', text: 'Now cash the promise on the census plate: M = 2 kg, a = 0.40 m. One strip walk earns the in-plane price, and the two theorems do everything else. The strip walk: cut the plate into strips parallel to a side. A strip at distance x from the centre line carries its little share of mass, and the sum Σx² dm over all strips lands at Ma²/12. That is one honest, plain integration — and it is the ONLY one the square will ever need. Everything beyond it is theorem work.' },
    { kind: 'example', title: 'World 7B-1 walk: one plate, four prices', steps: [
      'Sol. The plate carries M = 2 kg, a = 0.40 m, so a² = 0.16 m². The census wants side, diagonal, z, and edge — four axes, one strip sum.',
      'Now, the strip walk about a side axis through the centre: the strips at distance x add up to Ma²/12 = 2 × 0.16 ÷ 12 = 0.0266667 kg·m². That is I_side.',
      'Now, the symmetry walk: a square spun a quarter-turn looks exactly like itself, so the two in-plane centre axes must tie — I_x = I_y = 0.0266667. The perpendicular-axis theorem then lands the z axis: I_z = I_x + I_y = 0.0533333 kg·m², which is Ma²/6.',
      'Now, the diagonal: turn the square through 45° and it still fills the very same outline, so the diagonal axis is just a side wearing a hat — I_diag = I_side = 0.0266667 kg·m².',
      'So, the edge axis, parallel to a side but shifted to the rim: I_edge = I_side + M(a/2)² = 0.0266667 + 2 × 0.04 = 0.1066667 kg·m², which is Ma²/3.',
      'Hence one plate, one census: I_side = I_diag = 0.0266667, I_z = 0.0533333, I_edge = 0.1066667 kg·m² — four prices from one strip sum and two theorems.'
    ], answer: 'I_side = I_diag = 0.0266667 kg·m², I_z = 0.0533333 kg·m², I_edge = 0.1066667 kg·m²' },
    { kind: 'para', text: 'Read the census like a ladder. Side and diagonal tie at 0.0266667. The z axis doubles it to 0.0533333 — two in-plane prices, added. The edge doubles the side value again to 0.1066667 — the centre price plus the rim fare M(0.20)². The edge answer Ma²/3 is worth memorizing on its own, because it is quietly the door: a rectangular door of width w swinging about its hinge edge carries Mw²/3. Your bedroom door from the opening has been paying Ma²/3 all along. Physics does not change between a lamina and a door. The axis theorems just finally let us price it.' },
    { kind: 'heading', text: 'World 7B-2: the Triangle on Its Base' },
    { kind: 'para', text: 'The triangle is the theorem machine’s second trophy. A flat triangular lamina of mass M = 1.2 kg stands h = 0.30 m tall above its base. Question: the stubbornness about the base line itself. The beautiful fact is this: only the height matters. A wide triangle and a skinny triangle, same M and same h, carry the SAME inertia about their bases. The strip walk shows why: a slice at height y above the base contributes y² dm, and the slices add to Mh²/6 — the base’s own length never enters the bill. The figure below draws the whole walk: base axis, centroid line, and the gap between them.' },
    { kind: 'figure', caption: 'the triangle’s base walk: the base axis carries Mh²/6 = 0.018 kg·m², the centre-of-mass line h/3 = 0.10 m above carries Mh²/18, and the parallel-axis theorem bridges the two', svg: mech7BFigTriangle },
    { kind: 'example', title: 'World 7B-2 walk: the triangle pays Mh²/6', steps: [
      'Sol. The lamina carries M = 1.2 kg and h = 0.30 m, so h² = 0.09 m². The target axis is the base line.',
      'Now, the slice walk: cut the triangle into strips parallel to the base. A strip at height y carries mass dm and shares inertia y² dm; adding every strip gives I_base = (2M/h) × the integral of y²(1 − y/h) from 0 to h, which works out to Mh²/6.',
      'Now, feed the numbers: I_base = Mh²/6 = 1.2 × 0.09 ÷ 6 = 0.018 kg·m².',
      'So, cross-check by the parallel-axis theorem: the centre-of-mass line sits h/3 = 0.10 m above the base and carries I_cm = Mh²/18 = 0.006 kg·m²; the shift adds M(h/3)² = 1.2 × 0.01 = 0.012; the sum is 0.006 + 0.012 = 0.018 — the same number by two roads.',
      'Hence the triangle pays I_base = Mh²/6 = 0.018 kg·m² about its base — height only, shape-blind, and provable twice.'
    ], answer: 'I_base = Mh²/6 = 0.018 kg·m²' },
    { kind: 'para', text: 'Keep the cross-check’s moral, because it is a reusable trick. When a table hands you a formula — Mh²/6 here, ML²/3 later — you can almost always re-earn it with the parallel walk: start from the centre-of-mass line, add the fare. For the triangle the fare is generous: the lever penalty Mh²/9 costs TWICE what the centroid line charged, Mh²/18. The base sits far from the balance point, and the far half of the triangle pays heavily. Wide base, narrow base — the ratio never changes. Height rules.' },
    { kind: 'heading', text: 'The Radius of Gyration' },
    { kind: 'para', text: 'A census is numbers per axis. Sometimes you want one number that sums the whole story — one distance that says it all. That is the radius of gyration, letter k. The idea: pretend the whole mass M could be squeezed into a single speck, placed at some distance k from the axis, chosen so the ghost speck carries exactly the same inertia as the real spread-out body. Solve I = Mk² and you get k = √(I ÷ M). Every body owns one k per axis — the honest one-distance summary of that axis’s stubbornness.' },
    { kind: 'callout', tone: 'definition', title: 'Radius of gyration, formally', text: 'Formal sentence first. The radius of gyration of a body about a chosen axis is $k = \sqrt{I/M}$: the distance from that axis at which the body’s entire mass M could be concentrated as one particle and still carry the same moment of inertia I. Its unit is the metre, and it depends on the chosen axis exactly as I does. In five-year-old words: k is the ghost ring’s radius — squeeze the whole body onto a hoop of that radius about the axis, and the fight stays identical.' },
    { kind: 'example', title: 'World 7B-3 walk: the square becomes a ghost ring', steps: [
      'Sol. The question: pack the World 7B-1 square plate — M = 2 kg, I_z = 0.0533333 kg·m² — into one distance k about its z axis.',
      'Now, the definition does the work: k = √(I ÷ M) = √(0.0533333 ÷ 2) = √0.0266667 = 0.1632993 m.',
      'Now, recognize the shape of the answer: 0.0266667 = a²/6, so k = a/√6 — the letters say the same thing as the numbers: 0.40 ÷ 2.4494897 = 0.1632993 m.',
      'Hence the whole plate acts, about its z axis, like a ghost ring of radius k = a/√6 = 0.1632993 m — a shade under the half-side 0.20 m, because much of the plate’s mass sits closer in than the rim.'
    ], answer: 'k = a/√6 = 0.1632993 m' },
    { kind: 'figure', caption: 'the radius of gyration picture: the real square plate (I_z = 0.0533333 kg·m²) beside the ghost ring carrying all 2 kg at k = 0.1632993 m — same fight, one distance', svg: mech7BFigGhost },
    { kind: 'para', text: 'The figure shows the trade. Left: the real square, mass spread edge to edge, priced at 0.0533333 kg·m² about its z axis. Right: the ghost ring, all 2 kg packed at radius 0.1632993 m, fighting identically. Notice the ghost radius lands UNDER the half-side 0.20 m — mass nearer the axis discounted the average. And note the grammar: k belongs to an axis. The same plate carries k = a/√6 about z but only k = a/√12 ≈ 0.1155 m about an in-plane centre line. Quote k without naming its axis and you have said nothing — the same warning the inertia itself carries.' },
    { kind: 'heading', text: 'World 7B-4: the Rod, Shifted and Weighed' },
    { kind: 'para', text: 'The rod closes the census because it shows the parallel machine at its cleanest. A uniform rod, M = 0.5 kg, L = 1.2 m. The field guide prices two of its axes: ML²/12 about a perpendicular line through the centre, ML²/3 about a perpendicular line through the end. The theorem must be able to walk from one price to the other. The gap d between those lines is L/2 — the shift from the balance point to the tip. The figure below draws the whole journey: centre axis, shift arrow, end axis.' },
    { kind: 'figure', caption: 'the rod’s parallel-axis walk: 0.06 kg·m² about the centre axis, shifted d = L/2 = 0.60 m to the end axis for 0.24 kg·m² — the 0.18 gap is M(L/2)²', svg: mech7BFigRod },
    { kind: 'example', title: 'World 7B-4 walk: the rod pays its fare', steps: [
      'Sol. The rod carries M = 0.5 kg, L = 1.2 m, so L² = 1.44 m². Two axes wanted: through the centre, and through the end.',
      'Now, the centre price from the field guide: I_centre = ML²/12 = 0.5 × 1.44 ÷ 12 = 0.06 kg·m².',
      'Now, the parallel-axis walk to the end: d = L/2 = 0.60 m, so I_end = I_centre + Md² = 0.06 + 0.5 × 0.36 = 0.06 + 0.18 = 0.24 kg·m².',
      'So, check against the field guide’s own end formula: ML²/3 = 0.5 × 1.44 ÷ 3 = 0.24 — theorem and table agree to the last digit.',
      'Now, the gap itself: I_end − I_centre = 0.18 kg·m², and M(L/2)² = 0.5 × 0.36 = 0.18 — the fare, named and paid.',
      'Hence, for the record: k_end = √(I ÷ M) = √(0.24 ÷ 0.5) = √0.48 = 0.6928203 m, which is L/√3 — the rod about its end acts like a ghost speck 0.69 m out, past the midpoint 0.60 m but short of the tip.'
    ], answer: 'I_end = 0.24 kg·m², I_centre = 0.06 kg·m², gap 0.18 kg·m², k_end = L/√3 = 0.6928203 m' },
    { kind: 'para', text: 'The gap 0.18 = M(L/2)² is the whole theorem in one number — the fare for moving the axis from the balance point to the end. And k_end = 0.6928203 m tells the ghost story honestly: the ghost speck sits beyond the midpoint, because the outer half of the rod pays extra, but well short of the tip, because the inner mass discounts the average. Ghost radii always land between the cheapest mass and the farthest mass. With the rod priced, the entire field guide is within reach — every line of it re-derivable from the definition plus the two machines.' },
    { kind: 'heading', text: 'The Field Guide, Completed' },
    { kind: 'para', text: 'Every line below is now within your grasp — not memorization alone, but re-derivation. The ring’s line comes straight from the definition, since every gram sits at R. The disc’s comes from the strip walk. The rod’s two lines come from the strip walk plus the parallel shift. The square’s two come from the strip sum, the symmetry walk, and the perpendicular theorem. The spheres come from the same craft one dimension up. The k column converts each inertia into its ghost radius. Learn them cold — and keep the derivations warm, for the day cold recall fails.' },
    { kind: 'table', caption: 'standard bodies and their rotational inertias — recall-cold formulas, always about the stated axis, with each one’s ghost radius k = √(I/M)', head: ['Body', 'Chosen axis', 'Rotational inertia', 'Radius of gyration k'], rows: [
      ['thin ring, radius R', 'through the centre, along the axle', 'MR²', 'R'],
      ['flat disc, radius R', 'through the centre, along the axle', 'MR²/2', 'R/√2'],
      ['solid sphere, radius R', 'any diameter', '2MR²/5', '√(2/5) · R'],
      ['hollow sphere, radius R', 'any diameter', '2MR²/3', '√(2/3) · R'],
      ['uniform rod, length L', 'perpendicular, through the centre', 'ML²/12', 'L/√12'],
      ['uniform rod, length L', 'perpendicular, through the end', 'ML²/3', 'L/√3'],
      ['square lamina, side a', 'side or diagonal, in-plane through the centre', 'Ma²/12', 'a/√12'],
      ['square lamina, side a', 'perpendicular to the plate, through the centre', 'Ma²/6', 'a/√6']
    ] },
    { kind: 'para', text: 'Two habits guard the table. First: name the axis with the formula, always. ML²/12 and ML²/3 are the SAME rod — an unnamed axis is an unnamed answer, and examiners mark it wrong. Second: watch how k grows against I. k is a square root, so doubling I multiplies k by only √2 ≈ 1.414. And look at the hollow sphere: its k, √(2/3) · R ≈ 0.8165 R, nearly touches its own radius — a hollow shell hoards its mass out at the surface, the expensive place, so its ghost ring almost coincides with the shell itself. The solid sphere’s k, √(2/5) · R ≈ 0.6325 R, sits far inside — its mass tucks toward the centre. Ghost radii tell the distribution story at a glance.' },
    { kind: 'callout', tone: 'warn', title: 'The four classic slips', text: 'Four slips collect victims every exam season. First: applying the perpendicular-axis theorem to a fat body — it is for flat laminae only; a sphere or a rod is not invited. Second: tilting the shift — the parallel-axis theorem needs the new axis PARALLEL to the centre-of-mass one; a tilted axis is a different problem entirely. Third: quoting I without naming the axis — I_side, I_z and I_edge of one square plate differ by factors of two and four, so the axis name is part of the answer. Fourth: forgetting that k rides on the axis too — the rod’s k is L/√12 about the centre but L/√3 about the end. Same rod, two k’s, both correct only with their axis named.' },
    { kind: 'callout', tone: 'exam', title: 'Where exams price this', text: 'The axis theorems are among the most quoted tools of the rotation unit. Expect a square lamina asked about side, diagonal and edge in one breath; expect the triangle’s Mh²/6 about its base; expect k requested as a final line after an I computation. The craft marks live in naming the theorem before using it and in showing the parallel walk step by step — I_cm first, then M d², then the sum. The field guide is recall-cold material: ring MR², disc MR²/2, spheres 2MR²/5 and 2MR²/3, rod ML²/12 and ML²/3, square Ma²/12 and Ma²/6.' },
    { kind: 'callout', tone: 'insight', title: 'Three old titles live here now', text: 'The course catalog once priced three separate lessons — “MI of a Square Lamina About Its Diagonal”, “MI of a Triangular Lamina About Its Base”, and “Radius of Gyration”. They fold into this one register, honestly and completely. The diagonal value is the symmetry walk plus the perpendicular-axis theorem. The base value is the slice walk or the parallel-axis walk from Mh²/18. The radius of gyration is one square root on any I you already own. One toolkit, three old doors closed — and every question those doors used to open is still answerable, faster, from inside this room.' },
    { kind: 'list', items: [
      'I = Σmr² — the definition: every gram votes, distance squared counts, axis named first.',
      'Perpendicular-axis theorem: for flat laminae, I_z = I_x + I_y — the out-of-plane price from the two in-plane prices.',
      'Parallel-axis theorem: I = I_cm + Md² — slide the axis, pay the fare; the centre-of-mass line is always cheapest.',
      'The square’s census: side = diagonal = Ma²/12, z axis Ma²/6, edge Ma²/3 — one strip sum, three theorem moves.',
      'The triangle’s base: Mh²/6 — height only, by slices or by the walk from Mh²/18.',
      'Radius of gyration: k = √(I/M) — the ghost-speck distance that sums any inertia into one metre value.'
    ] },
    { kind: 'para', text: 'The checkpoint below runs the whole census once more — definition, both theorems, and one k. Answer from the machines, not from bare memory: name the theorem in your head, then let the arithmetic speak. Five questions, one minute each if you own the craft.' },
    { kind: 'quiz', title: 'Checkpoint: the axis theorems', items: [
      {
        q: 'A flat plate and a ring have the same mass and radius, yet the ring resists tilting about the centre line with twice the stubbornness. The honest reason is…',
        options: [
          'its mass all sits at the rim, the farthest place, and distance is squared in the count',
          'rings are always made of heavier stuff than plates',
          'the plate’s centre of mass sits outside the plate',
          'the ring spins faster, and speed raises the inertia'
        ],
        answer: 0,
        explain: 'The definition I = Σmr² weighs every bit of mass by the SQUARE of its distance from the axis. The ring parks all its mass at r = R; the plate spreads mass inward from the centre, so most grams pay less than R². Nothing about material or spin speed enters the definition — a slow ring and a fast ring of the same mass and radius carry the same I. And a plate’s centre of mass sits at its centre, inside the plate.'
      },
      {
        q: 'For any flat lamina lying in a plane, with x and y in the plane and z perpendicular through the same point, the perpendicular-axis theorem reads…',
        options: ['I_z = I_x − I_y', 'I_z = I_x + I_y', 'I_z = I_x × I_y', 'I_z = I_x + I_y + d²'],
        answer: 1,
        explain: 'Every speck of a flat plate has zero height off the plane, so its distance from the z axis obeys r² = x² + y². Adding up: I_z = Σm(x² + y²) = I_x + I_y. The third option multiplies when the theorem adds, and the d² term belongs to the parallel-axis theorem — a different machine, for sliding axes, not for standing one up.'
      },
      {
        q: 'A square lamina of side a and mass M, taken about a side axis drawn through its centre in the plane of the plate. Its rotational inertia is…',
        options: ['Ma²/12', 'Ma²/6', 'Ma²/3', 'Ma²/2'],
        answer: 0,
        explain: 'The square’s four-fold symmetry makes the two in-plane centre axes equal, I_x = I_y, and the perpendicular-axis theorem says I_z = I_x + I_y with I_z = Ma²/6 for a square. Each in-plane value is therefore half: I_side = Ma²/12. Ma²/6 is the z-axis price, and Ma²/3 is the EDGE price — the side value plus the parallel-axis fare M(a/2)².'
      },
      {
        q: 'The parallel-axis theorem: the axis is shifted a perpendicular distance d from the centre-of-mass axis, staying parallel to it. The new inertia is…',
        options: ['I = I_cm + Md²', 'I = I_cm − Md²', 'I = I_cm + Md', 'I = I_cm × d²'],
        answer: 0,
        explain: 'Sliding the axis forces every bit of mass farther out by the same lever arm, and the bookkeeping adds exactly M d² — never subtracts, and never linear in d. The minimum sits at the centre of mass: any parallel shift can only raise the price. World 7B-4’s rod honours it exactly: 0.06 about the centre, then 0.06 + 0.5 × 0.36 = 0.24 about the end, the 0.18 gap being M(L/2)².'
      },
      {
        q: 'A uniform rod of length L = 1.2 m, taken about an axis through its end. Its radius of gyration is…',
        options: ['0.30 m, which is L/4', '0.60 m, which is L/2', '1.20 m, which is L itself', '0.6928203 m, which is L/√3'],
        answer: 3,
        explain: 'k = √(I ÷ M) = √(ML²/3 ÷ M) = L/√3 = 1.2 ÷ 1.7320508 = 0.6928203 m. The rod about its end acts like one ghost speck at that distance — beyond the halfway mark 0.60 m, because the outer half pays extra, but short of the tip, because the inner mass discounts. Half the length would be right only if all the mass sat at the rod’s midpoint.'
      }
    ] },
    { kind: 'para', text: 'The practice ladder climbs from one-formula lookups to a proof. Every solution keeps the staircase: Sol. to open, Now, for each move, So, to gather, Hence to land. Sketch the axes before you compute — a named axis in a little drawing prevents most of the classic slips before they can happen.' },
    { kind: 'exercises', title: 'Practice: pricing new axes', sets: [
      { level: 'L1', questions: [
        {
          q: 'A flat steel disc has mass 4 kg and radius 0.5 m. Find its rotational inertia about the axle through its centre, perpendicular to the disc.',
          solution: [
            'Sol. The disc is a standard body: about its centre axle it carries I = MR²/2 — mass parked half as badly as a ring’s, because the disc spreads inward.',
            'Now, square the radius: R² = 0.25 m².',
            'Now, multiply: I = MR²/2 = 4 × 0.25 ÷ 2 = 0.5 kg·m².',
            'So, the unit check reads kg × m² = kg·m² — the inertia unit, as it must be.',
            'Hence the disc carries I = 0.5 kg·m² about its centre axle.'
          ],
          answer: 'I = 0.5 kg·m²'
        },
        {
          q: 'A thin ring has mass 1 kg and radius 0.4 m. Find its rotational inertia about the axle through its centre, and compare it with a disc of the same mass and radius.',
          solution: [
            'Sol. The ring is the worst case for sitting: every gram lives at the rim, distance R from the axle.',
            'Now, its inertia: I = MR² = 1 × 0.16 = 0.16 kg·m².',
            'Now, the same-mass, same-radius disc would carry half of that: MR²/2 = 0.08 kg·m².',
            'So, the ring fights exactly twice as hard — same mass, same radius, but no gram is allowed to sit nearer than R.',
            'Hence I_ring = 0.16 kg·m², twice the matching disc’s 0.08 kg·m².'
          ],
          answer: 'I_ring = 0.16 kg·m², twice the disc’s 0.08 kg·m²'
        }
      ] },
      { level: 'L2', questions: [
        {
          q: 'A uniform rod of mass 0.4 kg and length 0.8 m spins about a perpendicular axis through its centre. Find I.',
          solution: [
            'Sol. The rod about its centre is a field-guide line: I = ML²/12.',
            'Now, square the length: L² = 0.64 m².',
            'Now, I = ML²/12 = 0.4 × 0.64 ÷ 12 = 0.256 ÷ 12 = 0.0213333 kg·m².',
            'So, sanity: the number is small because the rod is light and an in-place axis is the rod’s cheapest line — its mass crowds near the balance point.',
            'Hence I_centre = 0.0213333 kg·m².'
          ],
          answer: 'I = 0.0213333 kg·m²'
        },
        {
          q: 'A square lamina has side 0.3 m and mass 1.5 kg. Find I_z about the perpendicular axis through the centre, and then I about an edge line — theorems in order.',
          solution: [
            'Sol. Two theorems stack here: perpendicular-axis for I_z, then parallel-axis for the edge.',
            'Now, I_z = Ma²/6 = 1.5 × 0.09 ÷ 6 = 0.0225 kg·m².',
            'Now, symmetry splits it evenly: I_side = I_z ÷ 2 = 0.01125 kg·m².',
            'Now, the edge axis sits a/2 = 0.15 m out from the centre axis, parallel to it: I_edge = I_side + M(a/2)² = 0.01125 + 1.5 × 0.0225 = 0.01125 + 0.03375 = 0.045 kg·m².',
            'So, the cross-check reads Ma²/3 = 1.5 × 0.09 ÷ 3 = 0.045 — the edge shortcut confirmed.',
            'Hence I_z = 0.0225 kg·m² and I_edge = 0.045 kg·m².'
          ],
          answer: 'I_z = 0.0225 kg·m², I_edge = 0.045 kg·m²'
        }
      ] },
      { level: 'L3', questions: [
        {
          q: 'A uniform rod has mass 0.6 kg and length 0.9 m. Walk the parallel-axis theorem from the centre to the end: find I_centre, then I_end, and verify the gap equals M(L/2)². The sketch beside this solution draws both axes.',
          solution: [
            'Sol. First the centre, from the field guide: I_centre = ML²/12, with L² = 0.81 m².',
            'Now, I_centre = 0.6 × 0.81 ÷ 12 = 0.486 ÷ 12 = 0.0405 kg·m².',
            'Now, the shift, as the sketch shows: the end axis lies d = L/2 = 0.45 m out, parallel. The fare is M d² = 0.6 × 0.2025 = 0.1215 kg·m².',
            'So, I_end = 0.0405 + 0.1215 = 0.162 kg·m² — and the field guide’s ML²/3 = 0.6 × 0.81 ÷ 3 = 0.162 confirms it.',
            'Hence I_centre = 0.0405 kg·m², I_end = 0.162 kg·m², and the gap 0.1215 kg·m² is exactly M(L/2)², the lever-arm fare.'
          ],
          answer: 'I_centre = 0.0405 kg·m², I_end = 0.162 kg·m², gap 0.1215 = M(L/2)²',
          figures: [
            { caption: 'solution sketch: the 0.6 kg, 0.9 m rod about its centre axis (0.0405 kg·m²) and its end axis (0.162 kg·m²), the shift d = 0.45 m between them', svg: mech7BExFigRod }
          ]
        },
        {
          q: 'A triangular lamina has mass 0.9 kg and height 0.24 m above its base. Find its rotational inertia about the base axis.',
          solution: [
            'Sol. The triangle about its base is a pinned recipe: I_base = Mh²/6, and only the height enters — the base’s own length never does.',
            'Now, square the height: h² = 0.0576 m².',
            'Now, I_base = Mh²/6 = 0.9 × 0.0576 ÷ 6 = 0.05184 ÷ 6 = 0.00864 kg·m².',
            'So, cross-check by the parallel walk: the centre-of-mass line sits h/3 = 0.08 m up and carries Mh²/18 = 0.00288; the shift adds M(h/3)² = 0.9 × 0.0064 = 0.00576; the sum is 0.00288 + 0.00576 = 0.00864.',
            'Hence I_base = 0.00864 kg·m² — by slices and by theorem, the same number.'
          ],
          answer: 'I_base = 0.00864 kg·m²'
        }
      ] },
      { level: 'L4', questions: [
        {
          q: 'A square lamina has side 0.2 m and mass 3 kg. Using the symmetry walk and the perpendicular-axis theorem, find I about a diagonal axis drawn through the centre. The sketch beside this solution shows both axes.',
          solution: [
            'Sol. The diagonal is an in-plane centre axis, so the symmetry walk applies: a square spun a quarter-turn, or a quarter-turn plus 45°, still fills the same outline — side and diagonal must carry equal values, as the sketch shows.',
            'Now, write the perpendicular-axis census: I_z = I_side + I_diag, with I_z = Ma²/6 = 3 × 0.04 ÷ 6 = 0.02 kg·m².',
            'Now, with I_side = I_diag: I_diag = I_z ÷ 2 = 0.02 ÷ 2 = 0.01 kg·m².',
            'So, the same walk gives I_side = 0.01 too — every in-plane centre axis of a square pays the same price.',
            'Hence I_diag = 0.01 kg·m², half the z-axis value, exactly Ma²/12.'
          ],
          answer: 'I_diag = 0.01 kg·m²',
          figures: [
            { caption: 'solution sketch: the 3 kg, 0.20 m square with its side axis and diagonal axis through the centre; the symmetry walk lands 0.01 kg·m² on both', svg: mech7BExFigSquare }
          ]
        },
        {
          q: 'A square lamina has side 0.5 m and mass 2 kg. Find I_z, verify it equals twice I_side, and state k for the z axis.',
          solution: [
            'Sol. Three small questions in one; the field guide and the symmetry walk answer all three.',
            'Now, I_z = Ma²/6 = 2 × 0.25 ÷ 6 = 0.0833333 kg·m².',
            'Now, I_side = I_z ÷ 2 = 0.0416667 kg·m², and indeed 2 × 0.0416667 = 0.0833333 — the perpendicular-axis theorem honoured exactly.',
            'Now, the radius of gyration: k = √(I_z ÷ M) = √0.0416667 = 0.2041241 m, which is a/√6.',
            'Hence I_z = 0.0833333 kg·m², I_side = 0.0416667 kg·m², and k = 0.2041241 m about the z axis.'
          ],
          answer: 'I_z = 0.0833333 kg·m², I_side = 0.0416667 kg·m², k = 0.2041241 m'
        }
      ] },
      { level: 'L5', questions: [
        {
          q: 'A disc has mass 2 kg and radius 0.4 m. Find its radius of gyration about the centre axle, and confirm the shortcut k = R/√2.',
          solution: [
            'Sol. k packs the whole disc into one distance: I = Mk², so k = √(I ÷ M).',
            'Now, the disc’s inertia: I = MR²/2 = 2 × 0.16 ÷ 2 = 0.16 kg·m².',
            'Now, k = √(0.16 ÷ 2) = √0.08 = 0.2828427 m.',
            'So, the shortcut: R/√2 = 0.4 ÷ 1.4142136 = 0.2828427 m — the same number, because I = MR²/2 makes k² = R²/2 exactly.',
            'Hence k = 0.2828427 m = R/√2: the disc acts like a ghost ring riding at 0.7071 of its radius.'
          ],
          answer: 'k = R/√2 = 0.2828427 m'
        },
        {
          q: 'A uniform rod has length 1.5 m and mass 0.6 kg. About an axis through its end, find I and k_end.',
          solution: [
            'Sol. The end axis is the rod’s most expensive line: I = ML²/3.',
            'Now, I = ML²/3 = 0.6 × 2.25 ÷ 3 = 1.35 ÷ 3 = 0.45 kg·m².',
            'Now, k_end = √(I ÷ M) = √(0.45 ÷ 0.6) = √0.75 = 0.8660254 m.',
            'So, the letter walk agrees: k² = L²/3 gives k = L/√3 = 1.5 ÷ 1.7320508 = 0.8660254 m — past the midpoint 0.75 m, since the far half of the rod pays extra.',
            'Hence I_end = 0.45 kg·m² and k_end = L/√3 = 0.8660254 m.'
          ],
          answer: 'I_end = 0.45 kg·m², k_end = L/√3 = 0.8660254 m'
        }
      ] },
      { level: 'L6', questions: [
        {
          q: 'A triangular lamina has mass 0.8 kg and height 0.36 m. Find I_base by the parallel-axis walk — from the centre-of-mass line’s Mh²/18, shifted by h/3 — and confirm against Mh²/6.',
          solution: [
            'Sol. The triangle’s centre of mass sits h/3 above the base, so the walk charges two fares: the centroid line’s own value, then the shift.',
            'Now, the centroid line: I_cm = Mh²/18 = 0.8 × 0.1296 ÷ 18 = 0.10368 ÷ 18 = 0.00576 kg·m².',
            'Now, the shift: d = h/3 = 0.12 m, so M d² = 0.8 × 0.0144 = 0.01152 kg·m².',
            'So, I_base = 0.00576 + 0.01152 = 0.01728 kg·m², and the recipe Mh²/6 = 0.8 × 0.1296 ÷ 6 = 0.01728 agrees to the last digit.',
            'Hence I_base = 0.01728 kg·m² — the centroid share plus the lever fare, folding to Mh²/6.'
          ],
          answer: 'I_base = 0.01728 kg·m²'
        },
        {
          q: 'Show that a square lamina of mass M and side a carries the SAME rotational inertia, Ma²/12, about every in-plane axis through its centre — side, diagonal, or tilted at any angle between.',
          solution: [
            'Sol. Two facts stack. Fact one: I_z = Ma²/6 for the square, from the strip walk — the strips give Σx² dm = Ma²/12, and the perpendicular-axis theorem doubles it.',
            'Now, fact two: the square has four-fold symmetry — spinning the plate by 90° maps it onto itself — so the perpendicular-axis theorem forces the two in-plane centre axes to share one value: I_x = I_y.',
            'Now, tilt the axis by any angle: the same symmetry argument applies unchanged, so the in-plane value cannot depend on the angle at all. Side, diagonal, and every tilt in between are one number.',
            'So, I_z = I_any + I_any gives I_any = I_z ÷ 2 = Ma²/6 ÷ 2 = Ma²/12.',
            'Hence every in-plane axis through the centre of a square lamina carries I = Ma²/12 — the diagonal included, which is why the old catalog’s diagonal lesson folds into this one.'
          ],
          answer: 'I = Ma²/12 about every in-plane axis through the centre'
        }
      ] }
    ] },
    { kind: 'para', text: 'Next lesson rolls. Lesson three takes the disc, the ring and the sphere you have just priced and lets them roll without slipping — where I stops being a table entry and starts deciding races. The tools in your pocket now are exactly the tools that race needs: ring MR², disc MR²/2, sphere 2MR²/5 — the field guide becomes the starting grid, and the shape that hoards its inertia least rolls away with the win.' }
  ]
}

export const lessonMech703: Lesson = {
  id: 'pmech-rolling-craft',
  number: '7.3',
  title: 'Rolling Craft',
  concepts: ['rolling without slipping', 'the no-slip bridge v = ωR', 'shape factor k²/R²', 'the rolling energy law', 'the shape race', 'instantaneous axis at the contact point', 'forward friction'],
  prerequisites: ['pmech-axis-theorems'],
  sources: ['ncert-class-11-keph106', 'openstax-up1-ch10-11'],
  objectives: [
    'Split rolling into translation plus rotation and drive the no-slip bridge v = ωR: a wheel of R = 0.20 m rolling at v = 2 m/s spins at ω = 10 rad s⁻¹.',
    'Ledger the kinetic energy of the World 7C-1 cylinder: 6 J of going plus 3 J of spinning equals 9 J, with rot/trans = ½ for a solid cylinder.',
    'Derive and use the rolling energy law KE = ½Mv²(1 + k²/R²) and the race result v = √(2gh/(1 + k²/R²)): down h = 1.00 m the sphere finishes at 3.7417 m/s, the solid cylinder at 3.6148, the hollow sphere at 3.4293, the ring at 3.1305 — mass and radius cancel.',
    'Check the race law against the incline walk: solid cylinder down 30° with h = 1.00 m gives a = 3.2667 m s⁻², t = 1.10657 s, v = 3.6148 m/s — the same number by a second road.',
    'Read the speed ladder of the instantaneous axis at the contact point (0, v, 2v) and explain the forward-friction surprise of the pulled cylinder: F = 6 N, M = 2 kg, R = 0.10 m gives a = 2 m s⁻² and friction f = 2.0 N pointing FORWARD.'
  ],
  blocks: [
    { kind: 'para', text: 'Stand at a bus stop and watch the bus pull away. Look at one wheel. The bus glides forward smoothly. The wheel, meanwhile, is whirling like a fan. Stop and let that sink in, because it is quietly strange. The wheel is part of the bus, so it travels down the street with the bus. At the same time, every spot on the wheel is running in circles about the axle. One rigid object, two motions, all at once — and neither one ruins the other. A fan blade pinned to a wall can only spin. A stone sliding across ice can only travel. The wheel does both, welded into one.' },
    { kind: 'heading', text: 'A Wheel Is Two Motions in One Body' },
    { kind: 'para', text: 'This lesson is about that double life. Physics calls the travelling part translation: the whole body shifts along, every point moving on parallel paths. Physics calls the whirling part rotation: the body turns about an axis through its centre. Rolling is the marriage of the two — translation and rotation happening together, in one rigid body, at the same time. The old course catalog kept three separate lines for this craft. This lesson folds all three in, because they are one craft seen through three doors.' },
    { kind: 'figure', caption: 'a bus wheel lives a double life: the bus carries it forward while it whirls about its own axle', svg: figBus },
    { kind: 'para', text: 'Here is the trick that makes the marriage easy to study. Any rolling motion can be SPLIT into two clean pieces that never interfere. Piece one: drag the whole body along as if it were sliding — pure translation, the centre moving forward at speed v. Piece two: freeze the centre in place and let the body whirl about it — pure rotation at angular speed ω. Add the two motions back together, point by point, and you get exactly the true rolling motion. Nothing is lost in the split. Nothing is invented. It is bookkeeping, and the books always balance.' },
    { kind: 'para', text: 'Why is the split legal? Because rotation about the centre does not move the centre at all — the centre sits on the axis, at zero distance from it, so spinning cannot carry it anywhere. And translation carries every point along on identical paths, twirling nobody. The two pieces are independent, like a train moving on a straight track while a turntable spins on its flatcar. Physics prizes splits like this: one hard problem becomes two easy ones. We will use the split three times in this lesson — for speeds, for forces, and for energy.' },
    { kind: 'heading', text: 'The No-Slip Bridge: v = ωR' },
    { kind: 'para', text: 'Rolling has a pure form and a broken form. Pure rolling means the body rolls WITHOUT SLIPPING: the surface of the wheel never skids across the road. Picture a paint dot on the tyre. As the wheel turns, the dot presses onto fresh road, lifts off, comes around, and presses onto new fresh road. The tyre tread never drags or scrubs along the ground. A car tire on dry tarmac rolls this way. A locked wheel skidding on gravel does not — that is slipping, and it leaves black stripes. This lesson builds the no-slip case first; the slipping case gets its own honest section near the end.' },
    { kind: 'para', text: 'No slipping ties the two motions together with one small equation. The wheel covers ground at speed v — that is the translation piece. In one full turn, the wheel lets out a length of tread equal to the rim length, 2πR, and advances exactly 2πR along the road. One turn is also 2π radians of angle, covered in some time. Travel distance divided by time is v. Angle divided by time is ω. Both roads describe the same turn, so the same turn must satisfy both ledgers. That is the whole derivation, and it lands on a bridge: the ground speed v equals the spin speed ω times the radius R.' },
    { kind: 'callout', tone: 'definition', title: 'Rolling without slipping, formally', text: 'Formal sentence first. A round body of radius R rolling without slipping on a fixed surface satisfies $v = \\omega R$, where $v$ is the speed of its centre of mass and $\\omega$ is its angular speed about the axle through the centre; this condition, sometimes called the no-slip condition, holds at every instant of pure rolling. Equivalently, the contact point on the body has zero instantaneous velocity relative to the surface. In five-year-old words: the road speed and the spin speed are locked together — the wheel may never skid, so how fast it goes forward is exactly how fast it spins, times how big it is.' },
    { kind: 'para', text: 'Read the bridge from both ends, because each direction is a different tool. Given the ground speed, the bridge hands you the spin: a wheel of radius 0.20 m rolling at 2 m/s must be whirling at ω = v ÷ R = 2 ÷ 0.20 = 10 rad s⁻¹. Given the spin, it hands you the ground speed: a bicycle wheel spinning at 5 rad s⁻¹ with radius 0.35 m carries the bike along at 1.75 m/s. One tiny equation, two different questions answered. Exam papers love to hide one of the two and ask for the other — the bridge is the whole trick.' },
    { kind: 'para', text: 'The bridge also exposes a lovely geometric fact that deserves its own picture: a rolling wheel has THREE famous speeds, not one. The centre moves at v — that is the bus speed, the speed the speedometer reports. The very bottom of the wheel, the point touching the road, moves at ZERO: it is instantaneously standing still. And the very top of the wheel moves at 2v, double the bus speed. That ladder — 0, v, 2v — falls straight out of the split. The contact point has translation v forward and rotation v backward, and the two cancel dead. The top point has translation v forward and rotation v forward, and the two add. The centre has translation v and no rotational contribution, so it keeps plain v.' },
    { kind: 'figure', caption: 'the rolling wheel anatomy: the hub runs at the bus speed 2 m/s, the contact point stands at zero, and the crown of the wheel runs at 4 m/s — one ladder, three floors', svg: figAnatomy },
    { kind: 'para', text: 'Study the speed ladder in the figure, because it is the personality test of rolling. The wheel touches the road at exactly one point, and at that point the wheel is NOT moving. It plants a stationary footprint, lifts it, and plants the next one — a shifting chain of stillness carrying a speeding wheel forward. That is why rolling wears the road gently while skidding chews it. The top of the wheel, by contrast, doubles past you: a wheel rolling beside you at 2 m/s flicks its crown past at 4 m/s. Old photographs of early cars and bicycles show spoked wheels blurred at the top and sharp at the bottom — the ladder was photographed before it was named.' },
    { kind: 'para', text: 'And notice what the ladder quietly teaches about units, because it trips honest people. ω is measured in rad s⁻¹ — radians per second — and the bridge v = ωR only works when the angle is in radians, because the radian is the angle unit where arc length equals radius times angle. One full turn is 2π rad, about 6.283. Our 10 rad s⁻¹ wheel makes 10 ÷ 6.283 ≈ 1.6 turns every second. Radians are for sums; turns are for talk. Keep every rotation sum in radians and the bridge never lies.' },
    { kind: 'heading', text: 'Paying the Energy Bill: Going Plus Spinning' },
    { kind: 'para', text: 'Speeds are only half the story. Now the money question: when a body rolls, where does its kinetic energy live? We already own the split, so the answer is forced on us. The translation piece carries the old friend from chapter one, KE of going: ½Mv². The rotation piece carries the lesson-one friend, KE of spinning: ½Iω², with I the rotational inertia about the axle through the centre. Rolling energy is the sum of the two. Going plus spinning. Nothing else — a rigid rolling body has no third pocket.' },
    { kind: 'para', text: 'Time for honest numbers, and they come from our pinned world. World 7C-1 is a solid cylinder of mass M = 3 kg and radius R = 0.20 m, rolling without slipping at v = 2 m/s along a level road. Ask: what is ω, and how is the kinetic energy split? The bridge first: ω = v ÷ R = 2 ÷ 0.20 = 10 rad s⁻¹. The inertia of a solid cylinder about its own axis is I = ½MR² = ½ × 3 × 0.04 = 0.06 kg·m². Now the two pockets: going holds ½ × 3 × 4 = 6 J. Spinning holds ½ × 0.06 × 100 = 3 J. Total kinetic energy: 9 J, with exactly one third of it hiding in the whirl.' },
    { kind: 'example', title: 'World 7C-1 walk: the 9-joule cylinder', steps: [
      'Sol. The cylinder carries M = 3 kg, R = 0.20 m, centre speed v = 2 m/s, rolling without slipping. Split the motion: translation of the centre, plus rotation about the centre.',
      'Now, the no-slip bridge gives the spin: ω = v ÷ R = 2 ÷ 0.20 = 10 rad s⁻¹.',
      'Now, the inertia about the axle is I = ½MR² = ½ × 3 × (0.20)² = 0.06 kg·m².',
      'So, the going pocket holds KE of going = ½Mv² = ½ × 3 × 4 = 6 J, and the spinning pocket holds KE of spinning = ½Iω² = ½ × 0.06 × 100 = 3 J.',
      'Hence the total kinetic energy is 6 + 3 = 9 J, with rot/trans = ½ — for a solid cylinder, the whirl always holds exactly half the going share.'
    ], answer: 'ω = 10 rad s⁻¹, KE of going 6 J, KE of spinning 3 J, KE = 9 J' },
    { kind: 'figure', caption: 'the 9 joules of the rolling cylinder, drawn to scale: six joules travel, three joules whirl', svg: figEnergy },
    { kind: 'para', text: 'The split ratio is not accidental — it is a fingerprint of shape. For the solid cylinder, spinning holds ½MR² × ω² and going holds Mv², and since v = ωR the spin piece is ½ × ½ Mv² = half the going piece. A ring would split 50-50, because a ring carries all its mass at the rim. A solid sphere tucks even less into the spin: two fifths of the going share. The ratio rot/trans is always ½ × (I/MR²) — inertia formula times one half. Lesson one gave you the field guide of inertias; here it pays its first dividend.' },
    { kind: 'para', text: 'We can compress the whole split into one line, and the compression is worth doing carefully. Every inertia about a symmetry axis has the form I = Mk², where k is the radius of gyration you met in lesson two — the distance at which the whole mass could ride as a single point and keep the same inertia. Feed I = Mk² and the bridge ω = v ÷ R into the spin pocket: ½Iω² = ½Mk²v² ÷ R². Add the going pocket and factor out the common ½Mv². What survives is the rolling energy law — one bracket, one shape number inside it.' },
    { kind: 'callout', tone: 'theorem', title: 'The rolling energy law', text: 'Formal sentence first. For a body of mass M with radius of gyration k rolling without slipping at centre speed v, the kinetic energy is KE = ½Mv²(1 + k²/R²): the going term plus the spinning term, folded into a single factor where k²/R² is the shape factor of the body. In five-year-old words: a rolling body pays energy twice — once for travelling, once for whirling — and the shape decides how big the whirl bill is; a ring pays double, a sphere pays only a fifth extra.' },
    { kind: 'derivation', title: 'The rolling energy law, walked once', statement: 'For a rigid body of mass M, radius R and radius of gyration k, rolling without slipping at centre speed v, show that the kinetic energy is KE = ½Mv²(1 + k²/R²).', steps: [
      { label: 'Split the motion', explanation: 'Rolling is translation of the centre plus rotation about the centre, so the energy ledger has exactly two pockets: KE = ½Mv² of going plus ½Iω² of spinning, with I taken about the axle through the centre.' },
      { label: 'Insert the no-slip bridge', explanation: 'Without slipping, v = ωR, so every point of the whirl is chained to the road speed: substitute ω = v/R into the spin pocket, giving ½Iv²/R².' },
      { label: 'Insert the radius of gyration', explanation: 'Lesson two packaged every symmetry-axis inertia as I = Mk²; the spin pocket becomes ½M(k²/R²)v², and the shape number k²/R² stands alone.' },
      { label: 'Factor the common piece', explanation: 'Both pockets now carry ½Mv²; factor it out and the law appears: KE = ½Mv²(1 + k²/R²) — the going share times one bracket that knows the shape.' },
      { label: 'Read the bracket', explanation: 'The bracket is 2 for a ring, 3/2 for a solid cylinder or disc, 7/5 for a solid sphere, 5/3 for a hollow sphere — and nothing else about the body enters. Mass and radius have already left the room.' }
    ], result: 'KE = ½Mv²(1 + k²/R²): going plus spinning in one line, with only the shape factor riding.' },
    { kind: 'para', text: 'Sit with that last line for a moment, because it sets up the most famous surprise in the whole rotation chapter. The energy law carries mass M in front — a heavy body carries more joules at the same speed — but the SHAPE factor k²/R² behind knows nothing of mass or size. When a rolling body trades height for speed down a hill, the energy it has to spend is Mgh, which also carries the same mass M. The mass appears on both sides of the ledger and cancels itself. The radius hides inside k²/R² and cancels too. What climbs the hill matters; what tumbles down it does not. Only the shape rides.' },
    { kind: 'heading', text: 'The Great Shape Race' },
    { kind: 'para', text: 'So hold a race. Take four round bodies of DIFFERENT masses and DIFFERENT radii — the race is fair precisely because those differences will not matter. Line them up at the top of a hill of height h = 1.00 m and release them together, all rolling without slipping: a solid sphere, a solid cylinder, a hollow sphere, and a thin ring. Each one converts its drop of potential energy Mgh into rolling kinetic energy ½Mv²(1 + k²/R²). Set the two equal, cancel the mass, solve for v, and the race law appears: v = √(2gh ÷ (1 + k²/R²)).' },
    { kind: 'para', text: 'Look hard at that formula. On top, 2gh — the same speed a body would reach SLIDING down a frictionless drop, from the sliding days of chapter one. Underneath, a bracket that is always bigger than 1, because some of the height must be spent on whirling, not just going. The bigger the shape factor, the bigger the energy bill for spinning, and the less is left for speed. The ring pays a full extra ½Mv² — its bracket is 2 — so it arrives slowest. The sphere hides its mass closest to the axle, pays the smallest whirl bill, and arrives fastest.' },
    { kind: 'table', caption: 'the great shape race down h = 1.00 m: four shapes, four bills, four finish speeds — mass and radius never appear', head: ['Racer', 'Shape factor k²/R²', 'Finish speed law', 'Finish speed (g = 9.8 m s⁻²)'], rows: [
      ['solid sphere', '2/5', '√(10gh/7)', '3.7417 m/s'],
      ['solid cylinder', '1/2', '√(4gh/3)', '3.6148 m/s'],
      ['hollow sphere', '2/3', '√(6gh/5)', '3.4293 m/s'],
      ['thin ring', '1', '√(gh)', '3.1305 m/s']
    ] },
    { kind: 'figure', caption: 'the race on a 30° slope: released together, the teal sphere leads the amber cylinder, the violet hollow sphere follows, and the red ring trails — only the shape decides', svg: figRace },
    { kind: 'para', text: ' Run the numbers once by hand to feel the machine work — take the solid sphere, the champion. Its shape factor is k²/R² = 2/5, so the bracket is 1 + 2/5 = 7/5, and its finish speed is v = √(10gh/7) = √(10 × 9.8 × 1.00 ÷ 7) = √14 = 3.7417 m/s. Compare the sliding body, which pays no whirl bill at all: it would arrive at √(2gh) = √19.6 = 4.4272 m/s. Rolling is always slower than frictionless sliding from the same height — the whirl bill is real money.' },
    { kind: 'example', title: 'World 7C-2 walk: the champion sphere', steps: [
      'Sol. A solid sphere rolls without slipping from rest down h = 1.00 m. Energy ledger: the height hands over Mgh, and the body banks it as ½Mv²(1 + k²/R²).',
      'Now, for a solid sphere k²/R² = 2/5, so the ledger reads Mgh = ½Mv² × 7/5. The mass M cancels from both sides — a feather sphere and an iron sphere race to a draw.',
      'So, v² = 2gh ÷ (1 + 2/5) = 10gh/7 = 10 × 9.8 × 1.00 ÷ 7 = 14, and v = 3.7417 m/s.',
      'Hence the solid sphere takes the race at 3.7417 m/s — ahead of the cylinder at 3.6148, the hollow sphere at 3.4293, and the ring at 3.1305; only the shape factor rode.'
    ], answer: 'v = √(10gh/7) = 3.7417 m/s down h = 1.00 m' },
    { kind: 'para', text: 'Two honest warnings before you trust the race law everywhere. First, it holds only for rolling WITHOUT slipping — a skidding body obeys different books. Second, it holds for slopes, because on a slope gravity is the only driver; a car driving its wheels with engine torque plays a different game. And one famous exam trap: a heavy ring and a light ring, a big ring and a small ring, ALL tie at 3.1305 m/s. Galileo dropped different masses and found falling does not care about weight; the race law says rolling down a hill does not care either. Shape is the only voter.' },
    { kind: 'heading', text: 'The Incline Check: One Law, Two Roads' },
    { kind: 'para', text: 'Physics trusts a result twice as much when two different roads land on the same number, so let us check the race law the hard way: with forces, torques, and a stopwatch. World 7C-3 sends the same solid cylinder down the same 1.00 m of height — but laid out as a 30° incline, so the ramp itself is L = h ÷ sin 30° = 1.00 ÷ 0.5 = 2.00 m long. Forces first. Down the slope pulls gravity with Mg sin 30°. Up the slope, static friction f gently twists the wheel into turning. The force ledger along the slope and the torque ledger about the centre, plus the bridge that locks a to α through a = αR, solve everything at once.' },
    { kind: 'para', text: 'The answer condenses to a beautiful shortcut: down any incline, a rolling body accelerates at a = g sin θ ÷ (1 + k²/R²). For the solid cylinder the bracket is 1 + ½ = 3/2, so a = 9.8 × 0.5 ÷ 1.5 = 3.2667 m s⁻². Notice what is missing: no M, no R, no inertia in absolute terms — only the shape factor again. The same shape-cancellation that emptied the race law empties the incline law. A toy hoop and a freight drum of ring shape would slide... roll, rather — down this ramp shoulder to shoulder.' },
    { kind: 'example', title: 'World 7C-3 walk: the stopwatch check', steps: [
      'Sol. A solid cylinder rolls from rest down a 30° incline of length L = 2.00 m (height h = L sin 30° = 1.00 m). Find a, the time t, and the finish speed v.',
      'Now, the incline shortcut gives a = g sin θ ÷ (1 + k²/R²) = 9.8 × 0.5 ÷ 1.5 = 3.2667 m s⁻².',
      'Now, from rest over L = 2.00 m: L = ½at², so t = √(2L ÷ a) = √(4 ÷ 3.2667) = 1.10657 s.',
      'So, the finish speed is v = a × t = 3.2667 × 1.10657 = 3.6148 m/s — or, without the stopwatch, v = √(2aL) = √(13.0667) = 3.6148 m/s.',
      'Hence the two roads agree: the force-and-torque walk lands on exactly the race law’s number, v = 3.6148 m/s ✓ — one law, confirmed twice.'
    ], answer: 'a = 3.2667 m s⁻², t = 1.10657 s, v = 3.6148 m/s ✓' },
    { kind: 'para', text: 'That check mark is worth more than it looks. The race law came from ENERGY — a ledger that never mentions forces. The incline walk came from FORCES and TORQUES — books that never mention energy. Two completely different accounting systems, and they agree to four decimal places on the same cylinder. When independent books agree, you are not memorizing a formula; you are standing on real ground. This double-entry habit — energy road and force road — is the working solver’s secret weapon for every rolling question an exam can ask.' },
    { kind: 'para', text: 'One more gift hides in the incline shortcut. Because a = g sin θ ÷ (1 + k²/R²), the finish speed can be written v = √(2aL) = √(2gL sin θ ÷ (1 + k²/R²)) — and since h = L sin θ, this is the race law again, term by term. The ramp’s steepness sets the acceleration but NOT the finish speed: a shallow ramp and a steep ramp of the same height deliver the same v. Steeper just gets you there sooner, because the road is shorter. Time is the steepness tax; speed is the height dividend.' },
    { kind: 'heading', text: 'The Instantaneous Axis: Rolling as Pure Spin' },
    { kind: 'para', text: 'Now the third door — the strangest and the most beautiful. We split rolling into travelling plus spinning. But there is a second, alternative split: rolling as PURE SPIN about a moving axis that sits, at each instant, at the point where the wheel touches the ground. That point is called the instantaneous axis — instantaneous because it changes from moment to moment: as the wheel rolls, the axis is a new bit of rim every instant, a line of stillness rolling along under the body. At the contact point, the wheel is momentarily welded to the world.' },
    { kind: 'para', text: 'The speed ladder proves it, and it is worth re-walking with our pinned numbers. If the whole wheel is pure rotation at angular speed ω about the contact point, then every point at distance d from the contact moves at speed ωd, perpendicular to the line joining it to the contact. The contact point itself sits at d = 0, so it moves at 0 ✓ — it must, or the tyre would skid. The centre sits at d = R, so it moves at ωR = v = 2 m/s ✓ — the bridge again, from a new direction. The crown sits at d = 2R, so it moves at 2ωR = 2v = 4 m/s ✓ — the top point, double speed. One assumption, three predictions, all confirmed by the split.' },
    { kind: 'example', title: 'World 7C-5 walk: the rolling ladder re-read as pure spin', steps: [
      'Sol. Our cylinder rolls at v = 2 m/s with ω = 10 rad s⁻¹. Treat the contact point on the road as the instantaneous axis and read every speed as pure rotation at ω about it.',
      'Now, the contact point sits at d = 0 from itself: speed = ω × 0 = 0 — the wheel is momentarily still where it grips the road.',
      'Now, the centre sits at d = R = 0.20 m: speed = ωR = 10 × 0.20 = 2 m/s, exactly the bridge value ✓.',
      'So, the crown sits at d = 2R: speed = ω × 0.40 = 4 m/s = 2v — double the bus speed, as the ladder promised.',
      'Hence all three ladder speeds — 0, 2, 4 m/s — fall out of pure rotation about the contact point: rolling IS spinning about a travelling axis.'
    ], answer: 'contact 0, centre 2 m/s, top 4 m/s — pure rotation about the instantaneous axis' },
    { kind: 'para', text: 'The instantaneous axis is not just philosophy — it is a working tool, and energy proves it. Compute the kinetic energy as pure rotation about the contact point: KE = ½I_contact ω², where the parallel-axis theorem from lesson two carries the inertia from the centre to the contact: I_contact = I_cm + MR² = 0.06 + 3 × 0.04 = 0.18 kg·m². Then KE = ½ × 0.18 × 100 = 9 J. Nine joules — the very same 9 J the split gave us, to the last decimal. Two bookkeeping systems, one truth, again. Use whichever view makes the problem easy: force questions often love the contact axis, because the mysterious friction force acts exactly there and its torque about that axis is zero.' },
    { kind: 'para', text: 'The view also explains why a rolling wheel can climb: watched from the contact point, the wheel is simply tipping over forward, like a log rolling end over end — every point pivoting about a fresh grip on the ground each instant. And it explains the deep rule of rolling friction’s gentleness: the road never rubs, because the gripping point never slides. Where nothing slides, nothing burns energy in heat. A rolling wheel spends its hill-height on motion; a skidding wheel burns it on the road.' },
    { kind: 'heading', text: 'The Pull That Flips Friction' },
    { kind: 'para', text: 'Now for the surprise your instincts will fight. A cylinder sits on level ground and you pull it forward with a rope tied to its CENTRE — World 7C-4: pull F = 6 N, mass M = 2 kg, radius R = 0.10 m, so I = ½MR² = 0.01 kg·m². The pull makes the cylinder roll forward, picking up speed a and spin α, chained by the bridge a = αR. Two ledgers run at once: the force ledger along the ground, and the torque ledger about the centre, where the pull has a zero arm and only friction can twist. Ask yourself first: which way must friction point? Almost everyone says backward, like a handbrake.' },
    { kind: 'para', text: 'Everyone is wrong, and the algebra will say so kindly. The force ledger: F plus friction (with its unknown sign) equals Ma. The torque ledger about the centre: only friction has an arm, so friction times R equals Iα, with α = a ÷ R. Solve the pair and friction comes out POSITIVE forward: f = Ia ÷ R², pointing the same way as the pull. With our numbers: a = F ÷ (M + I/R²) = 6 ÷ (2 + 0.01 ÷ 0.01) = 6 ÷ 2.5 = 2 m s⁻²; α = 2 ÷ 0.10 = 20 rad s⁻²; f = 0.01 × 20 ÷ 0.10 = 2.0 N, forward. Check the force ledger: F − f = 6 − 2 = 4 = Ma = 2 × 2 ✓. The books close with friction pushing FORWARD.' },
    { kind: 'example', title: 'World 7C-4 walk: the forward-friction surprise', steps: [
      'Sol. A cylinder M = 2 kg, R = 0.10 m, I = ½MR² = 0.01 kg·m² is pulled by F = 6 N tied to its centre; it rolls without slipping. Unknowns: acceleration a and friction f (direction unknown).',
      'Now, the two ledgers: forces along the ground give F + (sign of f) = Ma; torques about the centre give the twist f × R = Iα, with the bridge a = αR.',
      'Now, eliminate α: f = Iα ÷ R = Ia ÷ R² = 0.01a ÷ 0.01 = a. Substitute into the force ledger with friction forward: 6 − f = Ma and f = a together give 6 − a = 2a, so a = 2 m s⁻² and f = 2.0 N, FORWARD.',
      'So, the spin-up is α = a ÷ R = 2 ÷ 0.10 = 20 rad s⁻², and the ledger closes exactly: F − f = 6 − 2 = 4 = Ma = 2 × 2 ✓.',
      'Hence friction points FORWARD at 2.0 N — without it the cylinder could only slide; friction is the twist that teaches the wheel to spin.'
    ], answer: 'a = 2 m s⁻², α = 20 rad s⁻², f = 2.0 N pointing forward; F − f = Ma ✓' },
    { kind: 'figure', caption: 'the pulled-cylinder world: the pull F = 6 N acts at the centre, friction f = 2.0 N acts FORWARD at the contact point, and the ledger closes at a = 2 m s⁻²', svg: figFriction },
    { kind: 'para', text: 'Why forward? Think in twelve-year-old pictures, two ways. Way one: with NO friction, the pull through the centre would make the cylinder slide — accelerate along without spinning at all. The contact point would then skid FORWARD across the road. Static friction always fights the skid that WOULD happen, so it grabs the contact point backward relative to the skid — which, seen from the ground, means friction drags the cylinder’s contact point while pushing the spin: friction is the teacher that makes the wheel turn. A wheel born sliding learns to roll precisely because friction twists it. Way two: about the contact point as instantaneous axis, the pull at the centre has a lever arm R and delivers a forward torque; only friction at the contact can balance the bookkeeping, and its direction falls out forward. Both roads, same surprise.' },
    { kind: 'para', text: 'And notice the size arithmetic, which carries its own lesson: friction here is 2.0 N, only a third of the pull — friction is not fighting the motion, it is PARTNERING in it, at exactly the strength the no-slip bridge demands. The bridge acts like a gear ratio: the pull buys both a push and a twist, and friction sets the exchange rate. This is also why the effective inertia of a pulled rolling body is M + I/R² — the pull must accelerate the going AND feed the spinning, so the body feels heavier than its mass. For our cylinder, M + I/R² = 2 + 1 = 3 kg: rolling makes it feel half again as heavy.' },
    { kind: 'heading', text: 'When the Bridge Breaks: the Slipping Register' },
    { kind: 'para', text: 'Honesty time, because the race law and the forward surprise both carry a fine-print condition: rolling WITHOUT slipping. The bridge v = ωR is a covenant, not a law of nature. Break the covenant — brake hard on ice, gun the throttle on gravel, release a super-ball with a yank — and the body SLIPS: contact point skids, the bridge dies, and kinetic friction takes over with its fixed size μN, always opposed to the actual skid direction. The motion becomes a harder, three-unknown dance: slide acceleration, spin-up, and the skid itself, lasting only until the two motions renegotiate the bridge and pure rolling resumes.' },
    { kind: 'para', text: 'Even in pure rolling, friction has a budget. Down an incline, static friction must be strong enough to hold the covenant: the steeper the hill, the more twist friction must deliver, and there is a critical angle beyond which no available friction suffices and the body starts slipping as it rolls. For a solid cylinder the demand is μ ≥ tan θ ÷ 3 — at 30°, about 0.1925 — which exercise six will walk properly. Rubber on dry road, μ near 1, holds the covenant comfortably; ice, μ near 0.1, does not. That single comparison is why cars crawl down icy hills in low gear and why antilock brakes exist: keep the wheel turning and the covenant — with all its gentle, controllable grip — stays alive.' },
    { kind: 'para', text: 'A last refinement, named so you never fear it: real rolling also pays a tiny toll called rolling resistance — the road dents, the wheel and ground flex, and the contact patch shifts a hair forward, stealing a little speed. It is a materials story, not a new law, and this book’s craft treats it as negligible. The covenant, the ladder, the shape race, the forward surprise: those are the durable bones. Keep the fine print in mind, quote the covenant when you use it, and the register is yours.' },
    { kind: 'heading', text: 'Three Doors, One Craft: the Fold' },
    { kind: 'para', text: 'The old course catalog carried three separate lines, and this lesson has walked through all of them without ever changing topic. They fold in here, together, because each is one door into the same room.' },
    { kind: 'list', items: [
      'Rolling without Slipping: Rings, Cylinders and Spheres (folds in here) — the covenant v = ωR, the energy split, and the shape race of section two and three.',
      'Finding Instantaneous Axis of Rotation in Different Situations (folds in here) — the contact-point axis and its speed ladder, section five.',
      'Rolling as Pure Rotation About Point of Contact (folds in here) — the same contact-point view used as a working tool, where the 9-joule check and the incline ledgers close about the ground.'
    ] },
    { kind: 'para', text: 'Three doors, one room. The JEE rotation unit prices rolling exactly this way — as one family — and now you own the whole family: the bridge, the bill, the race, the check, the ladder, and the surprise. Here is the chapter map with your new piece installed. Lesson one gave the twist-push and the bridge τ = Iα. Lesson two taught the axis theorems that compute I anywhere — the parallel-axis step you used twice today. This lesson married travelling to spinning. Next lesson, angular momentum, balances the books of spin itself — and the skater who pulls in her arms is waiting there. Lesson five builds the torque balance; lesson six pushes bodies that slide AND spin the way today’s pulled cylinder began to; lesson seven reviews the whole register.' },
    { kind: 'terms', items: [
      { term: 'rolling without slipping', def: 'motion whose contact point has zero velocity relative to the ground — no skid, no scrub, no black stripe.' },
      { term: 'no-slip bridge (v = ωR)', def: 'the covenant tying road speed to spin speed; the gear ratio of rolling.' },
      { term: 'translation + rotation split', def: 'any rolling motion equals dragging the centre along at v PLUS whirling about the centre at ω.' },
      { term: 'shape factor (k²/R²)', def: 'the only number that matters in a rolling race: 1 for a ring, 1/2 for a solid cylinder, 2/5 for a solid sphere, 2/3 for a hollow sphere.' },
      { term: 'instantaneous axis', def: 'the contact line where the roller is momentarily still; all of rolling is pure spin about it, a new axis every instant.' },
      { term: 'forward friction', def: 'in a centre-pulled roller, static friction points the SAME way as the pull — it is the twist that teaches the wheel to spin.' }
    ] },
    { kind: 'quiz', title: 'Checkpoint: rolling craft', items: [
      {
        q: 'A wheel rolls along a road without slipping. The covenant linking its road speed and its spin is…',
        options: [
          'v = ωR — road speed equals spin speed times radius',
          'v = ω/R — road speed shrinks as the wheel grows',
          'v = ½ωR — rolling wastes half the spin',
          'there is no fixed relation; the wheel skids freely'
        ],
        answer: 0,
        explain: 'Without slipping, one full turn advances the wheel exactly one rim length: the ground ledger and the spin ledger describe the same turn, so v = ωR. Dividing by R breaks the units, the factor of ½ belongs to the inertia of a disc rather than the bridge, and a fixed relation is precisely what no-slip means.'
      },
      {
        q: 'Four shapes — solid sphere, solid cylinder, hollow sphere, ring — race from rest down the same height, all rolling without slipping. Who wins?',
        options: [
          'the ring, because its mass rides farthest out',
          'the hollow sphere, the balanced compromise',
          'the solid sphere, which pays the smallest whirl bill',
          'all four tie, because mass and radius cancel'
        ],
        answer: 2,
        explain: 'The finish speed is √(2gh ÷ (1 + k²/R²)), so the smallest shape factor wins: the solid sphere carries 2/5 and finishes at 3.7417 m/s, ahead of the cylinder (1/2, 3.6148), hollow sphere (2/3, 3.4293) and ring (1, 3.1305). Mass and radius do cancel — but the shape factor does not, which is exactly why the race is not a tie.'
      },
      {
        q: 'For a solid cylinder rolling without slipping, how does the spinning energy compare with the going energy?',
        options: [
          'they are equal, rot/trans = 1',
          'the spin holds exactly half: rot/trans = ½',
          'the spin holds double: rot/trans = 2',
          'the spin holds two fifths: rot/trans = 2/5'
        ],
        answer: 1,
        explain: 'With I = ½MR² and ω = v/R, the spin pocket is ½ × ½MR² × v²/R² = ½ × ½Mv² — half the going pocket. World 7C-1’s cylinder shows it in joules: 6 J going plus 3 J spinning, 9 J total. Equality belongs to the ring (I = MR²), and 2/5 is the sphere’s shape factor, not its energy ratio.'
      },
      {
        q: 'A cylinder on level ground is pulled forward by a rope tied to its centre, and it rolls without slipping. Static friction at the contact point points…',
        options: [
          'forward — the same direction as the pull',
          'backward, like a handbrake fighting the motion',
          'nowhere: friction must be exactly zero here',
          'sideways, perpendicular to the pull'
        ],
        answer: 0,
        explain: 'The torque ledger about the centre can only be fed by friction, and feeding spin-up demands friction that points forward: f = Ia/R² = 2.0 N in World 7C-4, with F − f = Ma closing as 6 − 2 = 4 = 2 × 2. Friction is not braking the cylinder — it is the twist that teaches the wheel to spin; without it the body could only slide.'
      },
      {
        q: 'A wheel rolls forward at v = 2 m/s without slipping. The very top of the wheel is moving at…',
        options: [
          '4 m/s — double the centre speed, forward',
          '2 m/s, the same as the centre',
          '0 m/s, frozen like the contact point',
          '4 m/s, but backward relative to the road'
        ],
        answer: 0,
        explain: 'The top point carries translation v forward plus rotation v forward, and they add: 2 + 2 = 4 m/s. The contact point instead carries translation v forward and rotation v backward, cancelling to the famous zero. The ladder reads 0 at the road, 2 at the hub, 4 at the crown — rolling is pure spin about the still contact line.'
      }
    ] },
    { kind: 'para', text: 'The exercises below climb the same ladder the lesson did. Level one and two are bridge-and-energy craft. Level three and four run the race law and the incline road. Level five drives the pulled-cylinder surprise, and level six closes with the honest fine print. Every solution follows the staircase: Sol. to open, Now, for each move, So, to gather, Hence to land. Draw the little picture each time — wheel, contact point, ledgers — and each one stays honest.' },
    { kind: 'exercises', title: 'Practice: the rolling craft', sets: [
      { level: 'L1', questions: [
        {
          q: 'A thin ring of mass M = 2 kg and radius R = 0.5 m rolls without slipping at v = 3 m/s along a level road. Find its spin speed ω, its two energy pockets, and its total kinetic energy.',
          solution: [
            'Sol. The ring rolls without slipping, so the bridge v = ωR applies, and a ring carries I = MR² — every kilogram rides at the rim.',
            'Now, the bridge gives ω = v ÷ R = 3 ÷ 0.5 = 6 rad s⁻¹.',
            'Now, the going pocket: KE of going = ½Mv² = ½ × 2 × 9 = 9 J. The spinning pocket: KE of spinning = ½ × (2 × 0.25) × 36 = 9 J.',
            'So, the total is 9 + 9 = 18 J — or by the law, KE = ½Mv²(1 + k²/R²) = 9 × (1 + 1) = 18 J, since the ring’s shape factor is 1.',
            'Hence the ring whirls at 6 rad s⁻¹ and carries 18 J, split dead even between going and spinning.'
          ],
          answer: 'ω = 6 rad s⁻¹, KE = 9 J + 9 J = 18 J'
        },
        {
          q: 'The same 2 kg body, same 0.5 m radius, same 3 m/s — but recast as a solid cylinder instead of a ring. Find its total kinetic energy and compare with the ring’s.',
          solution: [
            'Sol. A solid cylinder carries I = ½MR², so its shape factor is k²/R² = ½ and its energy bracket is 1 + ½ = 3/2.',
            'Now, the going pocket is unchanged: ½ × 2 × 9 = 9 J.',
            'Now, the spinning pocket is halved: ½ × (½ × 2 × 0.25) × 36 = 4.5 J.',
            'So, the total is 9 + 4.5 = 13.5 J — the law agrees: ½ × 2 × 9 × 1.5 = 13.5 J.',
            'Hence 13.5 J against the ring’s 18 J: same mass, same radius, same speed, 4.5 J less — mass tucked nearer the axle pays a smaller whirl bill.'
          ],
          answer: 'KE = 13.5 J, which is 4.5 J less than the ring’s 18 J'
        }
      ] },
      { level: 'L2', questions: [
        {
          q: 'A solid sphere of mass 2 kg rolls without slipping at v = 7 m/s. Find its going energy, its spinning energy, its total kinetic energy, and the fraction of the total that lives in the spin.',
          solution: [
            'Sol. A solid sphere carries I = (2/5)MR², so the spin pocket is (2/5) of the going pocket, and the shape factor is k²/R² = 2/5.',
            'Now, the going pocket: ½ × 2 × 49 = 49 J.',
            'Now, the spinning pocket: ½ × (2/5 × 2) × 49 = 19.6 J — or by ratio, (2/5) × 49 = 19.6 J.',
            'So, the total is 49 + 19.6 = 68.6 J (the law: ½ × 2 × 49 × 7/5 = 68.6 J ✓), and the spin fraction is 19.6 ÷ 68.6 = 2/7.',
            'Hence 49 J going, 19.6 J spinning, 68.6 J total — exactly 2/7 of a solid sphere’s rolling energy lives in the whirl, whatever its mass or size.'
          ],
          answer: 'KE of going 49 J, KE of spinning 19.6 J, KE = 68.6 J, spin fraction 2/7'
        },
        {
          q: 'A car wheel of radius 0.40 m rolls without slipping at v = 2.4 m/s. Find ω, and read the speed ladder: contact point, centre, and top point. How far does the car travel in 5 s, and how many turns does the wheel make?',
          solution: [
            'Sol. The bridge converts road speed to spin speed; the ladder then reads 0, v, 2v at contact, centre, and crown.',
            'Now, ω = v ÷ R = 2.4 ÷ 0.40 = 6 rad s⁻¹.',
            'Now, the ladder: contact point 0, centre 2.4 m/s, top point 4.8 m/s.',
            'So, in 5 s the car travels x = vt = 2.4 × 5 = 12 m, and the wheel turns θ = ωt = 6 × 5 = 30 rad, which is 30 ÷ 6.283 ≈ 4.77 turns.',
            'Hence ω = 6 rad s⁻¹, ladder 0 — 2.4 — 4.8 m/s, and 12 m of road costs about 4.77 full turns.'
          ],
          answer: 'ω = 6 rad s⁻¹; ladder 0, 2.4, 4.8 m/s; 12 m and about 4.77 turns'
        }
      ] },
      { level: 'L3', questions: [
        {
          q: 'A 2 kg solid cylinder rolls without slipping from rest down a hill, dropping through h = 0.90 m. Find the finish speed, and ledger the energy: total spent, going share, spinning share. The figure draws the split.',
          solution: [
            'Sol. The race law applies: v = √(2gh ÷ (1 + k²/R²)), and for a solid cylinder k²/R² = ½, so the bracket is 3/2.',
            'Now, v² = 2 × 9.8 × 0.90 ÷ 1.5 = 17.64 ÷ 1.5 = 11.76, so v = 3.4293 m/s.',
            'Now, ledger the energy: the hill hands over Mgh = 2 × 9.8 × 0.90 = 17.64 J.',
            'So, the split: going holds ½ × 2 × 11.76 = 11.76 J, spinning holds half of that, 5.88 J — and 11.76 + 5.88 = 17.64 ✓.',
            'Hence the cylinder finishes at 3.4293 m/s, spending 17.64 J as 11.76 J of going plus 5.88 J of spinning — the figure’s two bars, to scale.'
          ],
          answer: 'v = 3.4293 m/s; 17.64 J = 11.76 J going + 5.88 J spinning',
          figures: [{ caption: 'the 0.90 m drop hands the 2 kg cylinder 17.64 J; the to-scale split sends it off at 3.4293 m/s', svg: exFigCyl }]
        },
        {
          q: 'A solid sphere must finish a rolling descent at exactly 4 m/s. From what height h should it start (rolling from rest, no slipping)?',
          solution: [
            'Sol. Invert the race law for the sphere: v² = 10gh/7, since its shape factor is 2/5.',
            'Now, solve for h: h = 7v² ÷ (10g) = 7 × 16 ÷ 98.',
            'So, h = 112 ÷ 98 = 1.1429 m.',
            'Now, sanity-check the shape: a SLIDING body needs only v² ÷ 2g = 16 ÷ 19.6 = 0.8163 m — the sphere needs more height because it must also pay the whirl bill.',
            'Hence h = 1.1429 m buys a 4 m/s finish for a rolling solid sphere — the extra 0.33 m is the spinning tax.'
          ],
          answer: 'h = 7v²/(10g) = 1.1429 m'
        }
      ] },
      { level: 'L4', questions: [
        {
          q: 'A solid sphere rolls from rest down a 30° incline of length L = 3.00 m. Find its acceleration, its travel time, and its finish speed; then cross-check the speed against the race law.',
          solution: [
            'Sol. The incline shortcut reads a = g sin θ ÷ (1 + k²/R²), and for a solid sphere the bracket is 1 + 2/5 = 7/5.',
            'Now, a = 9.8 × 0.5 ÷ 1.4 = 3.5 m s⁻².',
            'Now, from rest over L = 3.00 m: t = √(2L ÷ a) = √(6 ÷ 3.5) = 1.3093 s.',
            'So, the finish speed is v = a × t = 3.5 × 1.3093 = 4.5826 m/s. The height is h = L sin 30° = 1.50 m, and the race law says v = √(10gh/7) = √(10 × 9.8 × 1.5 ÷ 7) = √21 = 4.5826 m/s ✓.',
            'Hence a = 3.5 m s⁻², t = 1.3093 s, v = 4.5826 m/s — the incline road and the energy road agree to the last digit.'
          ],
          answer: 'a = 3.5 m s⁻², t = 1.3093 s, v = 4.5826 m/s ✓'
        },
        {
          q: 'On the same 30° ramp of length 3.00 m, a thin ring races the sphere of the previous question. Find the ring’s acceleration, time, and finish speed, and state how much later it finishes.',
          solution: [
            'Sol. Same ramp, different shape: the ring’s bracket is 1 + 1 = 2.',
            'Now, a = 9.8 × 0.5 ÷ 2 = 2.45 m s⁻² — half the sphere’s acceleration, because the ring pays double the whirl bill.',
            'Now, t = √(2L ÷ a) = √(6 ÷ 2.45) = 1.5649 s.',
            'So, the finish speed is v = a × t = 2.45 × 1.5649 = 3.8341 m/s — cross-check by the race law: v = √(2gh ÷ 2) = √(2 × 9.8 × 1.5 ÷ 2) = √14.7 = 3.8341 m/s ✓.',
            'Hence the ring runs at a = 2.45 m s⁻² and finishes in 1.5649 s — about 0.2556 s behind the sphere, and slower at the line: shape beats everything.'
          ],
          answer: 'a = 2.45 m s⁻², t = 1.5649 s, v = 3.8341 m/s, about 0.2556 s behind the sphere'
        }
      ] },
      { level: 'L5', questions: [
        {
          q: 'A solid cylinder of mass M = 4 kg and radius R = 0.20 m rests on level ground. A rope tied to its centre pulls it forward with F = 8 N, and it rolls without slipping. Find a, α, and the friction force — including its direction. The figure draws the ledgers.',
          solution: [
            'Sol. Two ledgers run together: forces along the ground, and torques about the centre where the pull has no arm. Unknown friction signs first, algebra second.',
            'Now, with friction forward: F − f = Ma, and the twist ledger gives f × R = Iα with I = ½MR² = ½ × 4 × 0.04 = 0.08 kg·m² and α = a ÷ R.',
            'Now, f = Ia ÷ R² = 0.08a ÷ 0.04 = 2a. Substitute: 8 − 2a = 4a, so 6a = 8 and a = 1.3333 m s⁻².',
            'So, f = 2 × 1.3333 = 2.6667 N, FORWARD, and α = a ÷ R = 1.3333 ÷ 0.20 = 6.6667 rad s⁻². Ledger check: F − f = 8 − 2.6667 = 5.3333 = Ma = 4 × 1.3333 ✓.',
            'Hence a = 1.3333 m s⁻², α = 6.6667 rad s⁻², and friction is 2.6667 N pointing FORWARD — the same surprise as World 7C-4, at three times the size.'
          ],
          answer: 'a = 1.3333 m s⁻², α = 6.6667 rad s⁻², f = 2.6667 N forward',
          figures: [{ caption: 'the 8 N centre pull with forward friction 2.6667 N at the contact point: the ledger closes at a = 1.3333 m s⁻²', svg: exFigPull }]
        },
        {
          q: 'The pulled cylinder of the previous question sits on a floor with coefficient of static friction μ = 0.15 between floor and cylinder. Will it roll without slipping, or must it slip? Give the margin.',
          solution: [
            'Sol. Rolling needs friction f = 2.6667 N forward; the floor can SUPPLY at most μN = μMg. Compare demand with supply.',
            'Now, the maximum available static friction is μMg = 0.15 × 4 × 9.8 = 5.88 N.',
            'Now, the demand is only 2.6667 N — less than the 5.88 N supply, so the floor can hold the no-slip covenant comfortably.',
            'So, the cylinder rolls without slipping, and the margin is 5.88 − 2.6667 = 3.2133 N of spare grip.',
            'Hence it rolls: demand 2.6667 N against supply 5.88 N, a healthy 3.2133 N margin — the forward surprise survives the fine print.'
          ],
          answer: 'it rolls without slipping; margin 5.88 − 2.6667 = 3.2133 N'
        }
      ] },
      { level: 'L6', questions: [
        {
          q: 'Two racers — a solid sphere and a thin ring — are released together from rest on the same 30° ramp of length 3.00 m. Using the times from level four (or deriving them fresh), show that the ratio of their travel times depends only on the shape factors, and compute it.',
          solution: [
            'Sol. From rest over the same length L, the time is t = √(2L ÷ a), and the incline shortcut gives a = g sin θ ÷ (1 + k²/R²) — so t ∝ √(1 + k²/R²) for any shape.',
            'Now, the ratio is t_ring ÷ t_sphere = √((1 + 1) ÷ (1 + 2/5)) = √(2 ÷ 1.4) = √(10/7).',
            'Now, the number: √(10/7) = 1.1952 — and the level-four walks agree: 1.5649 ÷ 1.3093 = 1.1952 ✓.',
            'So, the ring takes about 19.52 percent longer than the sphere on ANY ramp of any steepness, with any masses and any radii.',
            'Hence t_ring ÷ t_sphere = √(10/7) = 1.1952 — the whole race compressed into one shape-only number.'
          ],
          answer: 't_ring ÷ t_sphere = √(10/7) = 1.1952'
        },
        {
          q: 'Fine print, done properly: for a solid cylinder to roll (not slip) down a 30° incline, what is the minimum coefficient of static friction μ between cylinder and incline?',
          solution: [
            'Sol. Rolling down the incline, friction must supply the twist: read its demanded size from the ledgers, then divide by the normal force.',
            'Now, the force ledger along the slope: Mg sin θ − f = Ma, with a = g sin θ ÷ 1.5, so f = Mg sin θ − Mg sin θ ÷ 1.5 = Mg sin θ ÷ 3.',
            'Now, the normal force is N = Mg cos θ, so the demanded coefficient is f ÷ N = tan θ ÷ 3.',
            'So, μ_min = tan 30° ÷ 3 = 0.5774 ÷ 3 = 0.1925 — and the direction is up the slope, gently steering the spin.',
            'Hence μ ≥ 0.1925 holds the covenant at 30°; rubber on dry road clears it easily, ice does not — that comparison is the whole braking story.'
          ],
          answer: 'μ_min = tan 30° ÷ 3 = 0.1925'
        }
      ] }
    ] },
    { kind: 'para', text: 'Where you now stand: the covenant is yours — v = ωR, the bridge that welds travelling to whirling. The split is yours — translation plus rotation, two easy books for one hard motion. The energy law is yours — ½Mv²(1 + k²/R²), with the shape factor as the only voter in every race. The instantaneous axis is yours — rolling as pure spin about a still point that travels. And the surprise is yours: friction that pushes forward when you pull a roller from its centre, because friction is the twist that teaches wheels to spin. Next lesson balances the books of spin itself — angular momentum, the ledger nature never fudges, and the skater who pulls in her arms and whirs faster. Keep the ladder in your head: 0 at the road, v at the hub, 2v at the crown. The whole craft of rolling lives on those three floors.' }
  ]
}

export const lessonMech704: Lesson = {
  id: 'pmech-angular-momentum',
  number: '7.4',
  title: 'Angular Momentum',
  concepts: ['angular momentum', 'L = Iω', 'conservation of angular momentum', 'the skater spin', 'point-mass circle', 'τ = dL/dt', 'Kepler equal sweeps'],
  prerequisites: ['pmech-rolling-craft'],
  sources: ['ncert-class-11-keph106', 'openstax-up1-ch10-11'],
  objectives: [
    'Name angular momentum L as the spin’s savings account: L = Iω for a spinning body, L = mvr for a point mass, in kg·m² s⁻¹.',
    'Walk the skater ledger: with I dropping 2.0 → 0.80 kg·m² while ω₁ = 3.0 rad s⁻¹, the value L = 6.0 kg·m² s⁻¹ is conserved and ω₂ = 7.5 rad s⁻¹; KE climbs 9 → 22.5 J, a ratio of 2.5 paid by the arms-in work.',
    'State the conservation theorem — no external torque means L holds — and use it on the bullet-door world: L = 6.0 flows into I = 2.52 kg·m², so ω = 2.38095 rad s⁻¹.',
    'Drive the update rule τ = dL/dt: a steady 0.8 N·m acting for 3 s on I = 1.6 kg·m² banks ΔL = 2.4 and Δω = 1.5 rad s⁻¹.',
    'Read Kepler’s equal-area law as angular-momentum conservation seen from the Sun, and name the gyroscope gently as the doorway to the university register.'
  ],
  blocks: [
    { kind: 'para', text: 'Here is a trick you have seen a hundred times without asking how. A skater stands on the ice, spinning slowly, arms stretched wide like a soaring bird. Then, in one smooth beat, she pulls her arms in tight against her chest. And suddenly she is whirling — two, three, even more times as fast. Nothing pushed her. No motor, no rope, no hidden hand. She just moved her own arms. The ice is slippery and nearly frictionless, so nothing at the skates can be twisting her either. Yet her spin speed jumps. Something in her stayed exactly the same while something else changed. That something is the hero of this whole lesson.' },
    { kind: 'heading', text: 'From the Door to the Skater' },
    { kind: 'para', text: 'You arrive here carrying three tools from the earlier lessons of this chapter. Torque: the twist muscle of a push, force times moment arm, in newton metres. Rotational inertia: a body’s stubbornness about spinning, the I that gathers up mass and asks how far out it sits. And the bridge law τ = Iα, Newton’s second law wearing a rotation hat. Those tools answered questions about speeding spins up and slowing them down. Today’s question is stranger and deeper: what stays put while spins change? Every push changes things. But underneath the changing, some quantity refuses to budge. Physics always pays best when it hunts for the thing that will not move.' },
    { kind: 'para', text: 'Think back to the door one more time, because the door already whispered this lesson’s secret. Pushing near the hinge wastes your muscle; pushing at the far edge turns the door easily. Why? Because what the door responds to is not force alone — it is force multiplied by its distance from the pivot. Now swap the picture: instead of a push acting on a door, imagine a mass moving on its own, gliding past a point, carrying momentum m times v at a distance r from that point. The same multiplication — momentum times distance — measures how much turning that gliding mass packs. That product is the star of today. It is called angular momentum, and nature guards it with a ferocity that will make your jaw drop.' },
    { kind: 'para', text: ' Keep her in mind through every number ahead. The lesson’s whole story fits in one sentence about her: a quantity called L stays constant, so when her shape changes her speed must follow. Everything else is bookkeeping.' },
    { kind: 'heading', text: 'The Spin’s Savings Account' },
    { kind: 'para', text: 'Here is the home picture first, before any formula. Think of a savings account. Money sits in it. You can move money between pockets — cash, card, coins — but the account total only changes when money enters or leaves from outside. A spinning body carries exactly such an account. The account holds spin. The balance is called angular momentum, written with the letter L. The body can shuffle its spin around: move it from wide arms into fast turning, or from fast turning into wide arms. But the account total cannot change on its own. Money must come from outside. We will meet the outside — torque — a little later, and learn exactly when deposits and withdrawals are legal. First we learn to read the balance.' },
    { kind: 'para', text: 'For a rigid body spinning about a fixed axis — a wheel, a grindstone, a skater twirling on her own axis — the balance is beautifully simple. Angular momentum equals rotational inertia times angular speed. Multiply how stubborn the body is by how fast it is turning. That product is L. A heavy flywheel turning slowly can carry the same L as a light rotor whirling fast, just as a big slow river can carry the same water flow as a narrow rapid. The unit is the unit of I times the unit of ω: kilogram metre squared times radians per second, written kg·m² s⁻¹. The radian carries no dimension, so the honest dimensions are mass times length squared per time. Do not let the unit scare you; it is just I’s unit with a speed stapled on.' },
    { kind: 'figure', caption: 'the skater ledger in two figures: I drops 2.0 → 0.80 kg·m², ω rises 3.0 → 7.5 rad s⁻¹, the pill L = 6.0 never moves, and the KE bars grow from 9 J to 22.5 J', svg: figSkater },
    { kind: 'para', text: 'Walk the figure slowly, because it is the ledger of the whole lesson. On the left, the skater with arms out: her rotational inertia is I = 2.0 kg·m² and she turns at ω = 3.0 rad s⁻¹. The product is 2.0 × 3.0 = 6.0 — that is her balance, L = 6.0 kg·m² s⁻¹. On the right, arms in: her inertia has dropped to 0.80 kg·m², because her mass now sits closer to her axis. Her spin has jumped to 7.5 rad s⁻¹. Check the product: 0.80 × 7.5 = 6.0. The same 6.0. The two boxes of the ledger changed completely, and the pill between them did not move. That is the whole mystery of the skater, solved with one multiplication done twice.' },
    { kind: 'callout', tone: 'definition', title: 'Angular momentum, formally', text: 'Formal sentence first. For a rigid body rotating about a fixed axis, the angular momentum is $\vec{L} = I\vec{\omega}$: the rotational inertia about that axis times the angular velocity, a quantity with direction along the spin axis and unit kg·m² s⁻¹. Its size is $L = I\omega$. In five-year-old words: angular momentum is the spin’s savings account — how much spinning a body holds, and it only changes when something outside deposits or withdraws.' },
    { kind: 'para', text: 'One honest word about direction, because L is not just a number. Like force and velocity, it points somewhere: along the spin axis, in the direction a curled right hand indicates when the fingers follow the turning — the right-hand rule you met with torque. A wheel spinning counterclockwise as seen from above carries L pointing up toward you; spin it the other way and L points down. For every world in this lesson the axis stays fixed, so we can treat L as a signed number — positive one way, negative the other — exactly as we treated torque in lesson one with counterclockwise positive. The full vector craft can wait; the bookkeeping cannot, and the bookkeeping is what conserves.' },
    { kind: 'para', text: 'Now look again at the figure’s bottom half: the kinetic-energy bars. Before, the skater’s spin energy is ½ × 2.0 × 3.0² = 9 J. After, it is ½ × 0.80 × 7.5² = 22.5 J. The bar more than doubles — it grows by the ratio 22.5 ÷ 9 = 2.5. Pause on this, because it is the sharpest question in the whole topic. If angular momentum is conserved and nothing pushed her… where did the extra 13.5 joules come from? The universe does not run tabs. Energy must have been paid in somewhere. It was: her muscles. Pulling arms inward against the spin is real work — you are dragging masses against the very centrifugal tug you can feel on a merry-go-round. That work flows into spin energy. The L account never moves; the KE account grows by exactly the muscle work. We will walk the numbers in the example below.' },
    { kind: 'example', title: 'World 7D-1 walk: the skater’s ledger', steps: [
      'Sol. The skater carries I₁ = 2.0 kg·m² with arms out, spinning at ω₁ = 3.0 rad s⁻¹. Pulling her arms in drops the inertia to I₂ = 0.80 kg·m². The ice exerts no torque about her axis, so L is conserved.',
      'Now, open the ledger with the first product: L = I₁ω₁ = 2.0 × 3.0 = 6.0 kg·m² s⁻¹.',
      'Now, conservation says the account after pulling arms in holds the same balance: I₂ω₂ = 6.0, so ω₂ = 6.0 ÷ 0.80 = 7.5 rad s⁻¹.',
      'So, check the energy ledger: KE₁ = ½I₁ω₁² = ½ × 2.0 × 9 = 9 J, and KE₂ = ½I₂ω₂² = ½ × 0.80 × 56.25 = 22.5 J.',
      'So, the ratio is 22.5 ÷ 9 = 2.5 — notice it equals I₁ ÷ I₂, the inertia ratio, always. The extra 13.5 J is the work her muscles did hauling arms inward against the outward tug.',
      'Hence the arms-in move halves her stubbornness and more than doubles her speed: L = 6.0 kg·m² s⁻¹ throughout, ω₂ = 7.5 rad s⁻¹, KE up 9 → 22.5 J.'
    ], answer: 'L = 6.0 kg·m² s⁻¹ conserved; ω₂ = 7.5 rad s⁻¹; KE 9 J → 22.5 J, ratio 2.5' },
    { kind: 'para', text: 'The ledger table below gathers the skater’s four rows so you can stare at the pattern. Two columns change; two hold still in the middle row. Notice especially the KE ratio: because L is fixed, KE = ½Lω, so when ω grows by 2.5 the energy grows by 2.5 too. That little chain — fixed L forcing energy to ride along with speed — is worth memorizing. It explains why fast spins cost real muscle work to create and why the fastest skaters fold into the tightest possible ball.' },
    { kind: 'table', caption: 'the skater ledger, before and after the arms-in pull', head: ['Quantity', 'Arms out (before)', 'Arms in (after)', 'What changed'], rows: [
      ['Rotational inertia I', '2.0 kg·m²', '0.80 kg·m²', 'dropped — mass moved inward'],
      ['Spin speed ω', '3.0 rad s⁻¹', '7.5 rad s⁻¹', 'rose by the factor 2.5'],
      ['Angular momentum L = Iω', '6.0 kg·m² s⁻¹', '6.0 kg·m² s⁻¹', 'unchanged — the account holds'],
      ['Spin kinetic energy ½Iω²', '9 J', '22.5 J', 'rose by 2.5 — paid by muscle work']
    ] },
    { kind: 'callout', tone: 'theorem', title: 'Conservation of angular momentum', text: 'Formal sentence first. If the net external torque on a system about a given axis is zero, the angular momentum of the system about that axis stays constant: $L_2 = L_1$, whatever shuffling happens inside. Internal forces — parts pushing on parts — can never move the total, because their torques come in equal-and-opposite pairs. In five-year-old words: nobody outside twisting means nobody inside can change the spin total — the family can move money between pockets, but the family fortune is frozen.' },
    { kind: 'para', text: 'Read the fine print on that theorem, because exam questions live in the fine print. Conservation needs zero EXTERNAL torque about the axis you care about. The skater’s ice: nearly frictionless, and gravity acts straight down through her centre with no arm about her vertical axis — so no torque, so L holds. A wheel on a sticky axle: friction supplies an external torque, so L drains away — that is brakes, not conservation. A bullet striking a door: during the split second of impact the hinge supplies a huge force, but that force acts AT the hinge, with zero moment arm about the hinge — so its torque is zero, so L is conserved through the collision. This last one is the slickest trick in the chapter, and it solves our third world coming up. Choosing the axis where the unknown force acts deletes it from the books — the same pivot trick you learned on the balance in lesson one.' },
    { kind: 'para', text: 'And notice what conservation does NOT say. It does not say the spin speed stays fixed. It says the PRODUCT Iω stays fixed. If the body cannot change shape — a rigid wheel, a solid planet — then I is stuck, and conservation quietly becomes constant ω: the wheel turns forever. But if the body CAN change shape — a skater, a diver, a cat falling, a star collapsing — then I is negotiable, and ω swings to keep the product honest. Shape is the handle. Grip the handle, and speed follows. Every spin trick in sport and in the cosmos is this one lever.' },
    { kind: 'heading', text: 'A Point Mass on a Circle: L = mvr' },
    { kind: 'para', text: 'So far the account belonged to a whole spinning body. Now shrink to the smallest possible customer: a single particle moving in a circle — a stone on a string, a bead on a hoop, a planet on its orbit. What is its angular momentum about the circle’s centre? Go back to the meaning: momentum times distance from the point. The particle carries momentum m × v along its path. Its distance from the centre is r, and — here is the lovely part — on a circle the motion is always sideways-on to the radius, fully perpendicular, no slant to waste. So the whole momentum counts, and the balance is simply L = mvr: mass, speed, radius, multiplied in a row. Check it against the body formula and they agree: for a mass on a light string, I = mr², and Iω = mr² × v/r = mvr. Same account, two doors.' },
    { kind: 'figure', caption: 'a point mass on its circle: m = 0.5 kg at v = 4 m/s on r = 0.80 m carries L = mvr = 1.6 kg·m² s⁻¹, and the radius line sweeps the shaded wedge — equal areas in equal times', svg: figCircle },
    { kind: 'para', text: 'Our pinned numbers live in the figure. A 0.5 kg stone whirls at 4 m/s on a 0.80 m string. Its account: L = 0.5 × 4 × 0.80 = 1.6 kg·m² s⁻¹. The amber wedge in the figure is the star of the second half of this section. As the stone travels, the line from the centre to the stone — the radius line — sweeps around like a windscreen wiper, laying down a sliver of area every second. Fast stone, wide sweep. Now suppose the string is tugged inward and the stone moves to a smaller circle. Conservation of L says mvr cannot change, so if r shrinks, v MUST rise. And a faster v on a shorter r lays down exactly the same area per second. The wedge slivers stay equal. That is the whole geometry: constant L is constant sweep.' },
    { kind: 'para', text: 'Kepler noticed this in the sky three centuries before anyone wrote L = mvr. His second law of planetary motion says a line from the Sun to a planet sweeps equal areas in equal times. A comet far out moves lazily; the same comet near the Sun lunges — and the sliver of area laid down per day is the same at every distance. Why? Because gravity pulls the comet straight toward the Sun, along the very line being swept, so it exerts zero torque about the Sun — no twist about that pivot — and the comet’s angular momentum about the Sun cannot change. The equal-sweep law IS conservation of angular momentum, seen from the Sun. One of the oldest facts in astronomy turns out to be our savings account wearing a cloak.' },
    { kind: 'callout', tone: 'insight', title: 'Two doors to the same account', text: 'Keep the two formulas tied together. For a spinning rigid body: L = Iω, inertia times spin speed. For a single mass on a circle: L = mvr, momentum times radius. They are the same statement — a body is billions of point masses, each carrying mvr about the axis, and adding them all up gives Iω. Exam questions hand you whichever door matches the picture: rigid body, use Iω; stone on a string or planet on an orbit, use mvr.' },
    { kind: 'heading', text: 'The Bullet and the Door' },
    { kind: 'para', text: 'Now for the collision — where conservation earns its keep on ground that at first looks hopeless. Our pinned world: a heavy door hanging still on a hinge, and a bullet flying at it. The bullet has mass 0.02 kg and speed 300 m/s. It strikes the door at a point 1.0 m from the hinge and EMBEDS — it sticks into the wood. The door’s rotational inertia about its hinge is I = 2.5 kg·m². The question: how fast does the door swing just after the hit? Linear momentum cannot help us here — the hinge pushes on the door with a big unknown force, so the door-plus-bullet system does not conserve linear momentum. It looks like a dead end. It is not. It is a pivot trick.' },
    { kind: 'figure', caption: 'the bullet-door ledger: before, the bullet alone carries L = 0.02 × 300 × 1.0 = 6.0 about the hinge; after, door plus bullet turn together on I = 2.52 kg·m² at ω = 2.38095 rad s⁻¹', svg: figBullet },
    { kind: 'para', text: 'Take moments about the hinge — and watch the hinge force delete itself. The hinge force acts AT the hinge, so its moment arm is zero, so its torque about the hinge is zero, so it cannot touch the angular momentum books. Gravity? Vertical pulls with no arm about the vertical hinge axis. Nothing outside can twist the door about the hinge during the split-second impact. So L about the hinge is conserved through the collision, even though the door gets violently shoved. Before: only the bullet moves. Its angular momentum about the hinge is mvr with r the strike arm: 0.02 × 300 × 1.0 = 6.0 kg·m² s⁻¹. After: bullet and door turn together as one body, at one common spin speed ω, carrying inertia I_after = 2.5 + 0.02 × 1.0² = 2.52 kg·m². Set the accounts equal and divide.' },
    { kind: 'example', title: 'World 7D-3 walk: the bullet banks its spin', steps: [
      'Sol. The bullet carries m = 0.02 kg at v = 300 m/s and embeds at arm r = 1.0 m from the hinge; the door alone has I = 2.5 kg·m². No external torque about the hinge acts during the impact, so angular momentum about the hinge is conserved.',
      'Now, the before account: only the bullet moves, and it is a point mass at arm 1.0 m, so L = mvr = 0.02 × 300 × 1.0 = 6.0 kg·m² s⁻¹.',
      'Now, the after account: bullet and door share one ω. The bullet now rides as a point mass ON the door, adding mr² = 0.02 × 1.0² = 0.02 kg·m² to the inertia: I_after = 2.5 + 0.02 = 2.52 kg·m².',
      'So, set the books equal: 6.0 = 2.52 × ω, and ω = 6.0 ÷ 2.52 = 2.38095 rad s⁻¹.',
      'Hence the door swings away at ω = 2.38095 rad s⁻¹ — the bullet’s whole straight-line momentum, multiplied by its arm, has been banked as spin.'
    ], answer: 'ω = 2.38095 rad s⁻¹ (L = 6.0 conserved; I_after = 2.52 kg·m²)' },
    { kind: 'para', text: 'Two craft notes before we leave the door. First, the bullet’s contribution to the after-inertia is mr² — its mass times the SQUARE of its arm — because a point mass at distance r has I = mr², the string-stone formula from the field guide in lesson one. Small mass, but it rides at the worst possible place, far from the hinge, so it still drags the total up. Second, notice what the world teaches about choosing tools: when a collision meets a pivot, try L about the pivot before anything else. The pivot’s own unknown force has no arm there, the books stay open, and one clean division finishes the problem. This pattern — conserved L across a pivot collision — is one of the most reused moves in all of exam mechanics.' },
    { kind: 'para', text: 'And a quiet honesty check, the kind that keeps you out of trouble in exams: energy is NOT conserved in the bullet-door hit. The bullet tears into the wood; most of its kinetic energy becomes heat, noise, and splintered fibre. Only angular momentum is guaranteed through this kind of collision. If a question offers you the energy ledger for an embedding impact, refuse it politely and reach for L. Conservation laws are tools with labels — read the label before you swing the tool.' },
    { kind: 'heading', text: 'τ = dL/dt: the Update Rule' },
    { kind: 'para', text: 'So far the account has been frozen: skater, stone, bullet-door — no outside twist anywhere. Time to learn the deposit rule. Back in chapter six’s world of straight lines, Newton’s second law had a momentum form: force equals the rate at which momentum changes, F = Δp/Δt. Force is the pump that moves linear momentum. The spinning world runs the same machine one octave lower: TORQUE is the pump that moves angular momentum. Where there is no torque, the balance holds. Where there is torque, the balance changes — at a rate set exactly by the torque. In symbols the whole story is four characters long: τ = dL/dt. The net external torque equals the rate of change of angular momentum. This is, in fact, the deepest form of Newton’s second law for rotation — the bridge τ = Iα from lesson one is what it becomes when I happens to be constant.' },
    { kind: 'figure', caption: 'the update rule as a flow: torque 0.8 N·m running for 3 s banks ΔL = 2.4 kg·m² s⁻¹, which divides by I = 1.6 kg·m² into Δω = 1.5 rad s⁻¹', svg: figFlow },
    { kind: 'para', text: 'Our pinned world walks the flow left to right. A rotor with I = 1.6 kg·m² rests still. A motor applies a steady τ = 0.8 N·m. The pump runs for 3 seconds. Box one to box two: the deposit is torque times time, ΔL = 0.8 × 3 = 2.4 kg·m² s⁻¹ — the account gains 2.4, straight multiplication, exactly as force × time banks momentum in the linear world. Box two to box three: turn the deposit into speed. The rotor gains Δω = ΔL ÷ I = 2.4 ÷ 1.6 = 1.5 rad s⁻¹. Starting from rest, it now turns at 1.5 rad s⁻¹. Cross-check with the old bridge: α = τ ÷ I = 0.8 ÷ 1.6 = 0.5 rad s⁻², and ω = α × t = 0.5 × 3 = 1.5. Same answer, as it must be — one law, two costumes.' },
    { kind: 'callout', tone: 'definition', title: 'The update rule, formally', text: 'Formal sentence first. The net external torque on a system about an axis equals the rate of change of its angular momentum about that axis: $\tau = \frac{dL}{dt}$, and for a steady torque the deposit is $\Delta L = \tau \times t$. When no external torque acts, the rate is zero and L stays constant — conservation is the special case of the rule with the pump switched off. In five-year-old words: torque is the deposit pump for the spin savings account — twist hard or long, and the account grows; leave it alone, and the account sleeps.' },
    { kind: 'example', title: 'World 7D-4 walk: the pump at work', steps: [
      'Sol. A rotor of I = 1.6 kg·m² starts from rest and feels a steady τ = 0.8 N·m for t = 3 s. The update rule τ = dL/dt governs the deposit.',
      'Now, the deposit: ΔL = τ × t = 0.8 × 3 = 2.4 kg·m² s⁻¹. The account rises by 2.4.',
      'Now, the speed: Δω = ΔL ÷ I = 2.4 ÷ 1.6 = 1.5 rad s⁻¹, so from rest the rotor ends at ω = 1.5 rad s⁻¹.',
      'So, cross-check through the bridge: α = τ ÷ I = 0.5 rad s⁻², then ω = αt = 0.5 × 3 = 1.5 rad s⁻¹. Both roads land on the same number.',
      'Hence τ = 0.8 N·m for 3 s banks ΔL = 2.4 kg·m² s⁻¹ and Δω = 1.5 rad s⁻¹ on I = 1.6 kg·m².'
    ], answer: 'ΔL = 2.4 kg·m² s⁻¹, Δω = 1.5 rad s⁻¹' },
    { kind: 'para', text: 'The update rule also explains, in one glance, every spin-down you have ever watched. A spinning top slows and wobbles to a stop because axle friction applies a small opposing torque — a withdrawal pump, running continuously, draining L at a steady few paise per second. A potter’s wheel keeps spinning long after the foot pedal stops because its big I makes each withdrawal slow to show. And a satellite’s discarded stage tumbles end over end forever because space applies essentially zero torque — no pump, no drain, the account frozen. Fill the table below into your memory and the whole chapter compresses to five rows.' },
    { kind: 'table', caption: 'the dictionary grows one row richer — momentum and its rotation hat', head: ['Straight-line world', 'Spinning world', 'The shared idea'], rows: [
      ['momentum p = mv', 'angular momentum L = Iω (point mass: mvr)', 'the quantity conserved when nothing interferes'],
      ['F = Δp/Δt', 'τ = ΔL/Δt', 'the pump that moves the quantity'],
      ['F × t = Δp', 'τ × t = ΔL', 'the deposit from a steady pump'],
      ['no external F → p conserved', 'no external τ → L conserved', 'the conservation law'],
      ['KE = ½mv² = p²/2m', 'KE = ½Iω² = L²/2I', 'energy stored by the motion']
    ] },
    { kind: 'terms', items: [
      { term: 'angular momentum (L)', def: 'the spin’s savings account: for a body on a fixed axis L = Iω, for a point mass on a circle L = mvr; unit kg·m² s⁻¹, directed along the spin axis.' },
      { term: 'conservation of angular momentum', def: 'no net external torque about an axis means the L about that axis cannot change, whatever the parts of the system do to each other.' },
      { term: 'τ = dL/dt', def: 'the update rule: net external torque equals the rate at which angular momentum changes; a steady pump deposits ΔL = τ × t.' },
      { term: 'arms-in work', def: 'the muscle work of pulling mass inward against the outward tug; it lands in the energy ledger as extra spin KE while L stays fixed.' },
      { term: 'Kepler equal sweeps', def: 'a line from the Sun to a planet sweeps equal areas in equal times — angular momentum conservation about the Sun, since gravity has zero arm there.' },
      { term: 'gyroscope', def: 'a fast-spinning body whose L, with nothing to pump against it, refuses to reorient — the spinning top that holds its direction.' }
    ] },
    { kind: 'heading', text: 'The Gyroscope, Named Gently' },
    { kind: 'para', text: 'One last wonder, and we will only name it — honestly, the way this book names things it will not yet compute. Take a spinning wheel and hang it from one end of its axle. Common sense predicts the free end drops. It does not. The wheel stays level, and then — stranger still — the whole axle begins to sweep slowly around in a flat circle, like a finger pointing around the rim of a bowl, while stubbornly refusing to fall. That slow sideways patrol is called precession, and the whole device is a gyroscope. The cause is our own update rule wearing its full vector costume: gravity supplies a torque about the pivot, the rule τ = dL/dt says the L vector must CHANGE in the direction of that torque — sideways, not downward — so the spin axis patrols instead of toppling. A falling top, a wobbling frisbee, a bicycle that is easier to stay upright when moving, a phone that knows which way it is held — every one runs on this rule.' },
    { kind: 'para', text: 'Why do we stop at naming? Because the honest arithmetic of precession wants the full vector treatment of L — components, cross products, directions that swing — and that craft lives in the university register, beyond this book’s first-tools promise. What you already own is the deep half: the gyroscope is conservation and the update rule, nothing more. Its axle holds its direction because nothing outside pumps L sideways; it precesses when something does. Lesson seven, the chapter’s review, will point once more at this doorway and wave you through when you are ready. For now, the name is yours, and so is the reason in one line: no torque about the spin axis, no change in L — the cheapest magic trick in physics, and nature performs it everywhere.' },
    { kind: 'para', text: 'Where you now stand: the savings account is yours — L = Iω for bodies, L = mvr for point masses, kg·m² s⁻¹ on the label. The theorem is yours: no external torque, no change — the skater at L = 6.0, the bullet-door at ω = 2.38095, the comet sweeping equal areas. The pump is yours: τ = dL/dt, deposits of τ × t, the rotor gaining 1.5 rad s⁻¹. Next lesson takes these tools to the stillest problems in mechanics — ladders, seesaws, and boxes deciding whether to slide or tip — where the torque balance, the conservation law’s quiet cousin, does all the work. Keep the ledger habit: before every spin question, ask what is deposited, what is frozen, and who holds the pump.' },
    { kind: 'quiz', title: 'Checkpoint: the spin ledger', items: [
      {
        q: 'A skater glides with arms out, then pulls them in tight and spins faster. The deep reason is…',
        options: [
          'her angular momentum cannot change, so a smaller I forces a bigger ω',
          'pulling the arms in adds rotational inertia to the spin',
          'her muscles add angular momentum drawn in from the air',
          'friction at the ice hands her a free twist'
        ],
        answer: 0,
        explain: 'With no external torque about her axis, L = Iω is frozen. The arms-in pull cuts I (2.0 → 0.80 in our ledger), so ω must rise (3.0 → 7.5) to keep the product at 6.0. The muscles supply ENERGY — that is why KE grows — but no angular momentum can enter from outside, and ice friction is far too small to matter.'
      },
      {
        q: 'A 0.5 kg stone whirls on a light string at 4 m/s, on a circle of radius 0.80 m. Its angular momentum about the centre is…',
        options: ['0.4 kg·m² s⁻¹', '2.0 kg·m² s⁻¹', '1.6 kg·m² s⁻¹', '3.2 kg·m² s⁻¹'],
        answer: 2,
        explain: 'For a point mass on a circle, L = mvr = 0.5 × 4 × 0.80 = 1.6 kg·m² s⁻¹. The 0.4 comes from dropping the speed, the 2.0 from dropping the radius, and the 3.2 from a doubled product — the honest row multiplies all three factors exactly once.'
      },
      {
        q: 'A 0.02 kg bullet at 300 m/s embeds 1.0 m from the hinge of a still door with I = 2.5 kg·m². The door’s spin speed just after is…',
        options: ['6.0 rad s⁻¹', '0.4 rad s⁻¹', '2.52 rad s⁻¹', '2.38095 rad s⁻¹'],
        answer: 3,
        explain: 'About the hinge, no external torque acts during the impact, so L is conserved: before, L = mvr = 0.02 × 300 × 1.0 = 6.0. After, I = 2.5 + mr² = 2.5 + 0.02 = 2.52, so ω = 6.0 ÷ 2.52 = 2.38095 rad s⁻¹. The 2.52 figure is an inertia, not a speed, and 6.0 is the momentum, not the speed.'
      },
      {
        q: 'The net external torque on a spinning system is exactly zero. The system’s angular momentum…',
        options: [
          'decays slowly, because friction always wins in the end',
          'keeps growing as long as the parts keep moving',
          'stays exactly constant, whatever the parts do to each other',
          'changes only if the body changes shape'
        ],
        answer: 2,
        explain: 'τ = dL/dt with τ = 0 forces dL/dt = 0: the total is frozen. Internal forces between parts come in equal-and-opposite pairs, so they can shuffle energy and speed around (the skater speeds up!) but never move the total. Shape changes redistribute L among the parts; they cannot touch the sum.'
      },
      {
        q: 'A steady 0.8 N·m torque acts for 3 s on a rotor with I = 1.6 kg·m², starting from rest. The spin speed gained is…',
        options: ['Δω = 0.24 rad s⁻¹', 'Δω = 2.4 rad s⁻¹', 'Δω = 1.5 rad s⁻¹', 'Δω = 4.8 rad s⁻¹'],
        answer: 2,
        explain: 'The deposit is ΔL = τ × t = 0.8 × 3 = 2.4 kg·m² s⁻¹, and the speed gain is Δω = ΔL ÷ I = 2.4 ÷ 1.6 = 1.5 rad s⁻¹. The 2.4 option mistakes the deposit for a speed, and 0.24 slips a decimal — always divide by I before quoting a ω.'
      }
    ] },
    { kind: 'para', text: 'The exercises below climb the same ladder the lesson did. Level one reads the account with L = Iω and L = mvr. Level two runs the full skater ledger with the energy rows. Level three whirls point masses and comets. Level four banks bullets and landing bugs. Level five drives the deposit pump. Level six mixes deposits and withdrawals on one account. Every solution follows the staircase: Sol. to open, Now, for each move, So, to gather, Hence to land. Draw the little ledger first — what is frozen, what is deposited — and each question turns honest.' },
    { kind: 'exercises', title: 'Practice: the spin ledger', sets: [
      { level: 'L1', questions: [
        {
          q: 'A flywheel has I = 0.5 kg·m² and turns at ω = 4 rad s⁻¹. Find its angular momentum about the axle.',
          solution: [
            'Sol. The body is rigid and spins about a fixed axle, so the body formula L = Iω applies.',
            'Now, multiply: L = 0.5 × 4 = 2.0 kg·m² s⁻¹.',
            'So, the unit check passes: kg·m² times rad s⁻¹ reads kg·m² s⁻¹, with the radian riding silently.',
            'Hence the flywheel holds L = 2.0 kg·m² s⁻¹ about its axle.'
          ],
          answer: 'L = 2.0 kg·m² s⁻¹'
        },
        {
          q: 'A 0.2 kg stone whirls on a string at 3 m/s on a circle of radius 0.5 m. Find its angular momentum about the circle’s centre.',
          solution: [
            'Sol. A single mass on a circle is the point-mass case, so L = mvr applies.',
            'Now, multiply the row: L = 0.2 × 3 × 0.5 = 0.3 kg·m² s⁻¹.',
            'So, cross-check through the body door: I = mr² = 0.2 × 0.25 = 0.05 kg·m², and Iω = 0.05 × (v/r) = 0.05 × 6 = 0.3. Both doors agree.',
            'Hence the stone carries L = 0.3 kg·m² s⁻¹ about the centre.'
          ],
          answer: 'L = 0.3 kg·m² s⁻¹'
        }
      ] },
      { level: 'L2', questions: [
        {
          q: 'A skater spins at ω₁ = 2.0 rad s⁻¹ with I = 3.0 kg·m², then pulls her arms in until I = 1.2 kg·m². No external torque acts. Find her new spin speed.',
          solution: [
            'Sol. No external torque about her axis means the account is frozen: L before = L after.',
            'Now, the before balance: L = I₁ω₁ = 3.0 × 2.0 = 6.0 kg·m² s⁻¹.',
            'Now, the after balance must hold the same 6.0 on I₂ = 1.2 kg·m², so ω₂ = 6.0 ÷ 1.2 = 5.0 rad s⁻¹.',
            'So, sanity-check the direction: I dropped by the factor 2.5, so ω rose by the same factor 2.5 — 2.0 × 2.5 = 5.0. Agreement. The figure draws the whole ledger.',
            'Hence her new spin speed is ω₂ = 5.0 rad s⁻¹, with L = 6.0 kg·m² s⁻¹ untouched throughout.'
          ],
          answer: 'ω₂ = 5.0 rad s⁻¹',
          figures: [{ caption: 'the exercise skater’s ledger: I 3.0 → 1.2 kg·m², ω 2.0 → 5.0 rad s⁻¹, the pill L = 6.0 held, KE bars 6 J → 15 J', svg: exFigSkater }]
        },
        {
          q: 'For the same skater (I 3.0 → 1.2 kg·m², ω 2.0 → 5.0 rad s⁻¹), compute the spin kinetic energy before and after, and explain where the change came from.',
          solution: [
            'Sol. The energy row reads KE = ½Iω², evaluated on both sides of the arms-in pull.',
            'Now, before: KE₁ = ½ × 3.0 × 2.0² = ½ × 3.0 × 4 = 6 J.',
            'Now, after: KE₂ = ½ × 1.2 × 5.0² = ½ × 1.2 × 25 = 15 J.',
            'So, the ratio is 15 ÷ 6 = 2.5 — the same factor as I₁ ÷ I₂, as the fixed-L chain KE = ½Lω demands. The extra 9 J came from her muscles doing work hauling arms inward against the outward tug.',
            'Hence KE climbs 6 J → 15 J (ratio 2.5), paid in full by the arms-in work while L stayed at 6.0 kg·m² s⁻¹.'
          ],
          answer: 'KE₁ = 6 J, KE₂ = 15 J, ratio 2.5 — the arms-in work'
        }
      ] },
      { level: 'L3', questions: [
        {
          q: 'A 0.3 kg model planet moves at 5 m/s on a circular orbit of radius 0.6 m about a fixed centre. Find its angular momentum about the centre.',
          solution: [
            'Sol. A single mass on a circular orbit is the point-mass case: L = mvr about the centre.',
            'Now, multiply: L = 0.3 × 5 × 0.6 = 0.9 kg·m² s⁻¹.',
            'So, note the geometry: the motion is always sideways-on to the radius, so the whole speed counts — no sine factor, no slant loss.',
            'Hence the model planet holds L = 0.9 kg·m² s⁻¹ about its centre.'
          ],
          answer: 'L = 0.9 kg·m² s⁻¹'
        },
        {
          q: 'A comet of mass 0.3 kg passes a point where r = 2.0 m and v = 3 m/s, moving sideways-on to the Sun-line. Later it sweeps in to r = 1.2 m. Assuming no external torque about the Sun, find its speed there, and name the law of sweeps this shows.',
          solution: [
            'Sol. Gravity pulls along the Sun-line, so it has zero moment arm about the Sun: L is conserved, and the equal-sweep law follows.',
            'Now, the far account: L = mvr = 0.3 × 3 × 2.0 = 1.8 kg·m² s⁻¹.',
            'Now, the near account must match: m × v₂ × 1.2 = 1.8, so v₂ = 1.8 ÷ 0.36 = 5.0 m/s.',
            'So, the sweep check: at r = 2.0 the line sweeps area at a rate riding on 3 × 2.0 = 6; at r = 1.2 it rides on 5 × 1.2 = 6. Equal areas in equal times — Kepler’s second law, seen as conservation.',
            'Hence v₂ = 5.0 m/s at r = 1.2 m, and the equal-sweep law is L = mvr held constant.'
          ],
          answer: 'v₂ = 5.0 m/s; Kepler equal sweeps = conservation of L about the Sun'
        }
      ] },
      { level: 'L4', questions: [
        {
          q: 'A 0.02 kg bullet flying at 250 m/s embeds in a still door at a point 1.2 m from the hinge. The door alone has I = 2.98 kg·m² about the hinge. Find the door’s spin speed just after.',
          solution: [
            'Sol. The hinge force acts at the hinge with zero arm, so no external torque acts about the hinge during the impact: L about the hinge is conserved.',
            'Now, the before account: L = mvr = 0.02 × 250 × 1.2 = 6.0 kg·m² s⁻¹.',
            'Now, the after inertia: the bullet rides as a point mass at arm 1.2 m, adding mr² = 0.02 × 1.44 = 0.02 kg·m² (to two decimals), so I_after = 2.98 + 0.02 = 3.00 kg·m².',
            'So, set the books equal: 6.0 = 3.00 × ω, giving ω = 2.0 rad s⁻¹. The figure shows both panels of the ledger.',
            'Hence the door swings away at ω = 2.0 rad s⁻¹, with the bullet’s straight-line momentum banked as spin.'
          ],
          answer: 'ω = 2.0 rad s⁻¹ (I_after = 3.00 kg·m²)',
          figures: [{ caption: 'the exercise bullet-door: L = 0.02 × 250 × 1.2 = 6.0 flows into I = 3.00 kg·m², giving ω = 2.0 rad s⁻¹', svg: exFigBullet }]
        },
        {
          q: 'A playground platform with I = 1.0 kg·m² spins freely at 4 rad s⁻¹. A 0.2 kg child steps quietly onto its rim at r = 0.5 m, landing with no horizontal push. Find the platform’s new spin speed.',
          solution: [
            'Sol. The child lands with no outside twist about the axle, so L is conserved; the child then rides as a point mass at r = 0.5 m.',
            'Now, the before account: L = Iω = 1.0 × 4 = 4.0 kg·m² s⁻¹.',
            'Now, the after inertia: I_after = 1.0 + mr² = 1.0 + 0.2 × 0.25 = 1.0 + 0.05 = 1.05 kg·m².',
            'So, ω_after = 4.0 ÷ 1.05 = 3.8095 rad s⁻¹ — the platform slows, because the newcomer arrived carrying no share of the spin but takes a share of the inertia.',
            'Hence the platform turns at ω = 3.8095 rad s⁻¹ after the child lands.'
          ],
          answer: 'ω = 3.8095 rad s⁻¹'
        }
      ] },
      { level: 'L5', questions: [
        {
          q: 'A rotor with I = 2.4 kg·m² starts from rest. A steady torque of 1.2 N·m acts for 2.5 s. Find the angular momentum deposited and the final spin speed.',
          solution: [
            'Sol. A steady pump deposits angular momentum at the rate τ = dL/dt, so the deposit is τ × t.',
            'Now, the deposit: ΔL = 1.2 × 2.5 = 3.0 kg·m² s⁻¹.',
            'Now, from rest, the whole balance is the deposit: L = 3.0, so ω = ΔL ÷ I = 3.0 ÷ 2.4 = 1.25 rad s⁻¹.',
            'So, cross-check through the bridge: α = τ ÷ I = 1.2 ÷ 2.4 = 0.5 rad s⁻², and ω = α × t = 0.5 × 2.5 = 1.25. Both roads agree.',
            'Hence ΔL = 3.0 kg·m² s⁻¹ and ω = 1.25 rad s⁻¹ after 2.5 s.'
          ],
          answer: 'ΔL = 3.0 kg·m² s⁻¹, ω = 1.25 rad s⁻¹'
        },
        {
          q: 'A rotor with I = 1.5 kg·m² rests still while a 0.6 N·m torque runs for 4 s. Find the deposit and the final spin speed.',
          solution: [
            'Sol. Same pump, new numbers: ΔL = τ × t, then divide by I for the speed.',
            'Now, ΔL = 0.6 × 4 = 2.4 kg·m² s⁻¹.',
            'Now, ω = ΔL ÷ I = 2.4 ÷ 1.5 = 1.6 rad s⁻¹.',
            'So, cross-check: α = 0.6 ÷ 1.5 = 0.4 rad s⁻², and ω = 0.4 × 4 = 1.6. Agreement again.',
            'Hence ΔL = 2.4 kg·m² s⁻¹ and the rotor ends at ω = 1.6 rad s⁻¹.'
          ],
          answer: 'ΔL = 2.4 kg·m² s⁻¹, ω = 1.6 rad s⁻¹'
        }
      ] },
      { level: 'L6', questions: [
        {
          q: 'A wheel with I = 2.0 kg·m² spins at 3.0 rad s⁻¹. A brake applies an opposing torque of 0.4 N·m for 2.0 s. Find the wheel’s angular momentum and spin speed after the brake stops.',
          solution: [
            'Sol. The brake is a withdrawal pump: it drains L at the rate τ = dL/dt, and here the sign is against the spin.',
            'Now, the opening balance: L₁ = Iω = 2.0 × 3.0 = 6.0 kg·m² s⁻¹.',
            'Now, the withdrawal: ΔL = τ × t = 0.4 × 2.0 = 0.8 kg·m² s⁻¹, against the spin, so L₂ = 6.0 − 0.8 = 5.2 kg·m² s⁻¹.',
            'So, the new speed: ω₂ = L₂ ÷ I = 5.2 ÷ 2.0 = 2.6 rad s⁻¹.',
            'Hence the wheel slows to ω = 2.6 rad s⁻¹ with L = 5.2 kg·m² s⁻¹ after the 2 s of braking.'
          ],
          answer: 'L = 5.2 kg·m² s⁻¹, ω = 2.6 rad s⁻¹'
        },
        {
          q: 'A flywheel with I = 0.8 kg·m² already spins at 5 rad s⁻¹. A motor adds a steady 1.2 N·m in the direction of spin for 3 s. Find the final angular momentum and spin speed.',
          solution: [
            'Sol. The motor is a deposit pump running WITH the spin: L grows by τ × t on top of the opening balance.',
            'Now, the opening balance: L₁ = Iω = 0.8 × 5 = 4.0 kg·m² s⁻¹.',
            'Now, the deposit: ΔL = 1.2 × 3 = 3.6 kg·m² s⁻¹, so L₂ = 4.0 + 3.6 = 7.6 kg·m² s⁻¹.',
            'So, the new speed: ω₂ = L₂ ÷ I = 7.6 ÷ 0.8 = 9.5 rad s⁻¹ — nearly doubled, because I is small and every deposited unit shows.',
            'Hence the flywheel ends at L = 7.6 kg·m² s⁻¹ and ω = 9.5 rad s⁻¹.'
          ],
          answer: 'L = 7.6 kg·m² s⁻¹, ω = 9.5 rad s⁻¹'
        }
      ] }
    ] },
    { kind: 'para', text: 'Where the ledger stands now: angular momentum is yours — the account L = Iω and L = mvr, frozen whenever no outside twist acts, pumped exactly at the rate τ = dL/dt. You have watched a skater trade inertia for speed at a frozen 6.0, a bullet bank straight-line momentum into a swinging door at 2.38095 rad s⁻¹, a comet obey Kepler because the Sun holds no arm, and a rotor gain 1.5 rad s⁻¹ from three seconds of steady deposit. Next lesson turns from the moving world to the still one: ladders leaning, seesaws balancing, boxes deciding between slide and tip — where the torque balance, the conservation law’s quiet cousin, keeps everything perfectly parked. Keep asking the ledger’s three questions: what is frozen, what is deposited, and who holds the pump.' }
  ]
}

export const lessonMech705: Lesson = {
  id: 'pmech-rigid-equilibrium',
  number: '7.5',
  title: 'Rigid-Body Equilibrium and the Torque Balance',
  concepts: [
    'mechanical equilibrium',
    'the torque balance',
    'principle of moments',
    'normal reaction',
    'free-body diagram',
    'toppling vs sliding',
    'centre of gravity',
  ],
  objectives: [
    'You will name the two equilibrium conditions — the sums of forces and of torques both vanish — and gloss each in five-year-old words.',
    'You will use the principle of moments to balance a seesaw: 30 kg at 1.2 m against 45 kg at 0.8 m, both sides turning with 360 N·m of moment.',
    'You will draw normal reactions in different situations and watch them shift under load: the plank that hands 160 N to A and 120 N to B while both books close at 280 N.',
    'You will walk the full ladder register: moments about the base give the wall push H = 294.449 N, the floor lifts with N = 720 N, and needed friction 294.449 N sits under the 360 N ceiling — the ladder holds.',
    'You will decide slide versus tip for a pushed crate, where 13.0667 N beats 20.58 N and the box tips first.',
  ],
  prerequisites: ['pmech-torque-inertia'],
  sources: ['ncert-class-11-keph106', 'openstax-up1-ch10-11'],
  blocks: [
    { kind: 'para', text: 'Open your bedroom door. Push it at the edge, far from the hinges. It swings easily. Now push it right next to the hinges. Same push, almost nothing happens. Seat 7.1 taught you why: the door turns about the hinge, and what matters is force times lever arm — the torque. The handle lives far from the hinge because the door wants a long arm. Keep that door in your head. It already knows this lesson.' },
    { kind: 'para', text: 'Now walk to the playground and watch a balanced seesaw. One big kid sits near the middle. One small kid sits far out at the end. The plank floats level, dead still, and both kids can sit there all afternoon. Why does the big kid sit nearer the middle? Because the seesaw is doing the same arithmetic as the door. Each kid supplies a turning urge — weight times distance from the pivot. The big kid has more weight, so she takes less distance. The two urges cancel, and nothing turns. That cancellation has a name, and this section is about making it a tool you can trust.' },
    { kind: 'para', text: 'A door that stays shut, a seesaw that stays level, a ladder leaning on a wall, a plank on two trestles, a crate that must decide between sliding and tipping over — all of them are the same question. What forces keep a body perfectly still? This is the equilibrium section, and it folds three titles into one family, because they really are one craft: the conditions for equilibrium, the shifting of normal reaction, and toppling. We will name the two conditions, balance a seesaw, shift some normal reactions, walk a ladder, and tip a box. Everything rides on the two books you met in 7.1 — the force book and the torque book. Equilibrium is the moment both books close at once.' },
    { kind: 'heading', text: 'The Two Conditions, Named and Glossed' },
    { kind: 'para', text: 'Start with the easy book. Sit a book on your desk — a real one, the no-push book. Gravity pulls it down. The desk pushes it up. The two pushes are equal and opposite, so the total force on the book is zero. So the book does not accelerate: it keeps resting, exactly as it was. That is the first condition. If the vector sum of all forces on a body is zero, the body has no linear acceleration — its centre of mass will not start to move. We write it as ΣF = 0. The big Greek letter Σ just means "add up everything". Gloss: no net push, so no change of straight-line motion.' },
    { kind: 'para', text: 'But your book is not a point. It is a chunky thing with corners and a middle. Forces can also spin it. Imagine pushing the top edge of the book forward while friction grabs the bottom edge backward. The pushes cancel — ΣF is still zero — yet the book topples forward, spinning. So stillness needs a second book. The torques must cancel too: the sum of all torques about any point is zero, Στ = 0. Gloss: no net turn, so no change of spin. You met Στ in 7.1 with the spanner and the couple; here it becomes a keeper of the peace. Two conditions, two books: ΣF = 0 is the no-push book, Στ = 0 is the no-spin book. Both must close.' },
    { kind: 'equation', latex: '\\Sigma \\vec F = 0 \\qquad \\text{and} \\qquad \\Sigma \\tau = 0', note: 'The two equilibrium conditions for a rigid body: zero net force and zero net torque. Together they promise the body neither starts to move nor starts to spin.' },
    { kind: 'callout', tone: 'definition', title: 'Mechanical equilibrium', text: 'A rigid body is in mechanical equilibrium when both its linear momentum and its angular momentum are not changing with time — equivalently, when the vector sum of all forces on it is zero (ΣF = 0) and the vector sum of all torques on it is zero (Στ = 0). In five-year-old words: every push cancels every other push, and every twist cancels every other twist, so the body sits as quiet as a sleeping cat.' },
    { kind: 'para', text: 'Here is the honest note we promised, and it earns its keep. Is ΣF = 0 alone enough to promise stillness? No — and a couple is the counterexample. From 7.1: a couple is two forces, equal in size, opposite in direction, acting on different lines. Press a bottle lid with two fingers, one on each side, and twist. The two finger forces are equal and opposite, so they cancel as pushes: ΣF = 0. But their torques do not cancel — both turn the lid the same way, because their lines of action are different. The lid spins. A couple produces rotation without translation: spin with no push. The compass needle feels the same from the magnetic field. So the no-push book by itself cannot promise stillness. You need the no-spin book too. Only when both books close does the body truly rest.' },
    { kind: 'para', text: 'And one quiet gift hides inside the second condition. About which point do we add the torques? About the hinge? The middle? A corner? The lovely answer: once ΣF = 0 holds, it does not matter. If the force book is closed, the torque book closes about every point at once — shift the origin and the torque sum stays zero. That freedom is a superpower in problems. It means you may take moments about any point you like, so you choose the point that makes the ugliest unknown vanish. An unknown support force sitting right at the pivot contributes zero torque there. Good solvers pick their pivot like a picky shopper. You will see this trick three times below, and it does the heavy lifting every time.' },
    { kind: 'heading', text: 'The Principle of Moments' },
    { kind: 'para', text: 'The oldest torque machine in the world is the lever: a stiff rod that pivots about one point, called the fulcrum. Gloss that word now — the fulcrum is the rod\'s one fixed turning point, the hinge of the whole story. A seesaw is a lever. A crowbar is a lever. The beam of an old weighing balance is a lever. Two loads sit on the rod, one each side of the fulcrum, and the rod stays level when the moments cancel. Load the side that turns one way; the other side must turn exactly as hard the other way. State that as the principle of moments: for a body in rotational equilibrium about a pivot, the total clockwise moment equals the total anticlockwise moment. Load arm times load on one side, effort arm times effort on the other.' },
    { kind: 'figure', caption: 'the balanced seesaw of World 7E-1: the 30 kg rider at 1.2 m and the 45 kg rider at 0.8 m each supply a 360 N·m moment about the fulcrum, so the plank floats level', svg: mech7ESvg(620, 250, 'Balanced seesaw free-body diagram: 300 newtons at 1.2 metres on the left balances 450 newtons at 0.8 metres on the right, both giving 360 newton-metres', [
      mech7ELine(80, 120, 480, 120, mech7EC.ink, 4),
      mech7ELine(280, 120, 262, 168, mech7EC.ink, 2.5),
      mech7ELine(280, 120, 298, 168, mech7EC.ink, 2.5),
      mech7ELine(262, 168, 298, 168, mech7EC.ink, 2.5),
      mech7ELine(230, 168, 330, 168, mech7EC.mid, 2),
      mech7ECircle(148, 113, 7, mech7EC.teal),
      mech7ECircle(368, 113, 7, mech7EC.orange),
      mech7EArrow(148, 70, 148, 100, mech7EC.red, 2.5),
      mech7EArrow(368, 70, 368, 100, mech7EC.red, 2.5),
      mech7ETxt(118, 88, '300 N', 12, mech7EC.red),
      mech7ETxt(180, 88, '30 kg', 12, mech7EC.tealInk),
      mech7ETxt(398, 88, '450 N', 12, mech7EC.red),
      mech7ETxt(336, 88, '45 kg', 12, mech7EC.orange),
      mech7ETxt(205, 144, '1.2 m', 12, mech7EC.mid),
      mech7ETxt(352, 144, '0.8 m', 12, mech7EC.mid),
      mech7ETxt(280, 186, 'fulcrum', 11, mech7EC.tealInk),
      mech7EBox(60, 196, 230, 34, mech7EC.panel, mech7EC.sep),
      mech7EBox(340, 196, 230, 34, mech7EC.panel, mech7EC.sep),
      mech7ETxt(175, 218, '300 × 1.2 = 360 N·m', 13, mech7EC.tealInk),
      mech7ETxt(455, 218, '450 × 0.8 = 360 N·m', 13, mech7EC.tealInk),
      mech7ETxt(315, 218, '=', 15, mech7EC.ink),
    ]) },
    { kind: 'para', text: 'Watch the principle earn its numbers — this is World 7E-1. A 30 kg child sits 1.2 m on the left of the pivot; a 45 kg child sits 0.8 m on the right. Each child\'s weight supplies a moment about the fulcrum. Weigh them with g = 10 m/s² for clean numbers: the small child pulls down with 300 N, the big one with 450 N. The left moment is 300 × 1.2 = 360 N·m, anticlockwise. The right moment is 450 × 0.8 = 360 N·m, clockwise. Equal! The plank floats level. Notice something deeper: g sits on both sides, the same factor everywhere. Balance the masses directly — 30 × 1.2 = 45 × 0.8 = 36 — and g cancels. A seesaw balances in kilograms as happily as in newtons. With g = 9.8 m/s² both moments read 352.8 N·m; still equal. The balance never cared which g you brought.' },
    { kind: 'para', text: 'The fulcrum itself does quiet work. The support there pushes up with the sum of the weights — 750 N here — but it contributes zero torque, because it acts at the pivot, at arm zero. That is why the seesaw book has only two entries: the two moments. And here is the seesaw\'s whole social lesson in one line: the heavier rider must sit nearer the middle. The big kid at 0.8 m and the small kid at 1.2 m is not fairness — it is the torque balance speaking. Now, the lever names from the old books, glossed once: the load is the weight being lifted, its distance from the fulcrum is the load arm, the applied force is the effort, its distance is the effort arm, and their ratio is the mechanical advantage. A crowbar with a long effort arm lifts a heavy load with a small effort — mechanical advantage bigger than one. Every wheelbarrow, bottle opener, and scissors in your house is this principle wearing a costume.' },
    { kind: 'terms', items: [
      { term: 'equilibrium', def: 'the still state: net force zero and net torque zero, so neither the motion nor the spin of the body is changing' },
      { term: 'fulcrum', def: 'the single pivot point of a lever — the point the rod turns about, which supplies a force but no moment about itself' },
      { term: 'principle of moments', def: 'for rotational equilibrium about a pivot, total clockwise moment equals total anticlockwise moment' },
      { term: 'couple', def: 'two equal and opposite forces on different lines of action: zero net push, pure spin — the reason ΣF = 0 alone is not enough' },
      { term: 'normal reaction', def: 'the perpendicular push a surface gives a body resting on it; it can shift its line of action, and shifting is its job' },
      { term: 'centre of gravity', def: 'the one point where the whole weight may be drawn acting — the balance point of the body' },
      { term: 'toppling', def: 'a body rotating over an edge of its base when the tipping torque beats the restoring torque of its weight' },
    ] },
    { kind: 'heading', text: 'The Centre of Gravity Register' },
    { kind: 'para', text: 'One more naming before the machines get bigger. Gravity does not pull on a body at one point — it tugs every particle of it, thousands of tiny pulls. Drawing thousands of arrows is madness. So we do the honest cheat: for a body in uniform gravity, all those tiny pulls add up to one big pull acting at one special point, the centre of gravity (CG). Gloss: the CG is the balance point of the whole body, the spot where the entire weight can be drawn as a single arrow. Balance a cardboard cutout on your fingertip; the point right above your nail is its CG. The cardboard stays level exactly there, because about that point the total gravitational torque is zero.' },
    { kind: 'para', text: 'You already own this idea. Chapter 6 built the centre of mass, the mass-weighted average position — the ledger point of all the mass. In uniform gravity, where g is the same everywhere, the centre of gravity and the centre of mass coincide; the proof is one line, because g factors out of the gravitational torque sum. So in this book the two are the same point, and we say centre of gravity when the body is being pulled and centre of mass when it is being spun. From here on, every plank, ladder, and box draws its weight as one downward arrow at its CG. For a uniform body — same stuff everywhere — the CG sits at the geometric centre: the middle of the plank, the middle of the ladder, the middle of the box. That single sentence simplifies every figure below.' },
    { kind: 'heading', text: 'Representing Normal Reaction in Different Situations' },
    { kind: 'para', text: 'Now meet the hardest-working arrow in all of mechanics: the normal reaction. Gloss it: the normal reaction is the push a surface gives back, always perpendicular — that is what "normal" means here — always at the place of contact. The floor holds you because it pushes up. The word "reaction" is Newton\'s third law talking: you press the floor, the floor presses back. In a free-body diagram, the normal reaction is drawn as an arrow perpendicular to the surface, starting at the contact point. Getting this arrow right is half of every equilibrium problem, so let us line up the standard situations in one place.' },
    { kind: 'table', caption: 'drawing the normal reaction in the standard situations', head: ['situation', 'how the normal reaction is drawn', 'what to remember'], rows: [
      ['block on a floor', 'one arrow, straight up from the base', 'passes through the base; can slide along it as loads move'],
      ['body on two supports', 'two arrows, one up at each support', 'the pair shares the load; each share found by moments'],
      ['ladder foot on rough floor', 'one arrow up at the foot, plus friction along the floor', 'smooth wall gives no vertical push, only a horizontal one'],
      ['crate pushed sideways', 'arrow up whose line can shift toward the front edge', 'when it reaches the edge, tipping begins'],
      ['roller or ball on a surface', 'arrow through the centre, along the common normal', 'smooth contact: perpendicular only, no friction'],
    ] },
    { kind: 'para', text: 'Read the middle rows slowly, because they hide the big idea of this whole section: the normal reaction is not nailed to one spot. Put a plank on two trestles and stand near the left one. The left trestle strains, the right one barely. Stand in the middle and they share evenly. Walk right and the shares swap. The two normal reactions shift the load between them as you move — that is their job. A single support is subtler still: under a sideways push, the upward push of the floor can migrate along the base toward the front edge, and when it has migrated all the way there, the body is standing on its last millimetre — the very brink of tipping. Keep that picture. It returns as World 7E-3.' },
    { kind: 'heading', text: 'The Plank on Two Trestles' },
    { kind: 'para', text: 'Time for the first full machine — World 7E-4. A uniform plank 4.0 m long, weighing 200 N (it has 20 kg of plank in it), rests horizontally on two smooth-ish end supports: A at the left end, B at the right end. A load of 80 N sits on the plank, 1.0 m from A. Question: how hard does each trestle push up? Two unknowns, N_A and N_B — and we own exactly two books. Perfect fit. Draw the free-body diagram first, always: plank horizontal; weight 200 N down at the middle, because uniform means CG at the geometric centre, 2.0 m from A; load 80 N down at 1.0 m from A; and the two normal reactions pointing up at the ends.' },
    { kind: 'figure', caption: 'free-body diagram of the plank: the unknown normal reactions N_A and N_B point up at the ends, the 200 N weight acts at the middle, the 80 N load sits 1.0 m from A — and both books close below', svg: mech7ESvg(620, 300, 'Plank free-body diagram: upward reactions of 160 and 120 newtons at the ends A and B, downward weight 200 newtons at centre, load 80 newtons one metre from A, with force and torque ledgers', [
      mech7ELine(80, 150, 540, 150, mech7EC.ink, 4),
      mech7EArrow(80, 212, 80, 160, mech7EC.teal, 2.5),
      mech7EArrow(540, 212, 540, 160, mech7EC.teal, 2.5),
      mech7EArrow(310, 116, 310, 144, mech7EC.red, 2.5),
      mech7EArrow(195, 116, 195, 144, mech7EC.red, 2.5),
      mech7ETxt(310, 104, '200 N', 12, mech7EC.red),
      mech7ETxt(195, 104, '80 N', 12, mech7EC.red),
      mech7ETxt(80, 136, 'A', 12, mech7EC.tealInk),
      mech7ETxt(540, 136, 'B', 12, mech7EC.tealInk),
      mech7ETxt(92, 196, 'N_A = 160 N', 12, mech7EC.tealInk, 'start'),
      mech7ETxt(550, 192, 'N_B = 120 N', 12, mech7EC.tealInk, 'start'),
      mech7ETxt(137, 170, '1.0 m', 12, mech7EC.mid),
      mech7ETxt(367, 170, '3.0 m', 12, mech7EC.mid),
      mech7EBox(60, 240, 250, 44, mech7EC.panel, mech7EC.sep),
      mech7ETxt(185, 258, 'the force book (ΣF = 0)', 12, mech7EC.tealInk),
      mech7ETxt(185, 276, 'N_A + N_B = 160 + 120 = 280 N', 12, mech7EC.tealInk),
      mech7EBox(330, 240, 260, 44, mech7EC.panel, mech7EC.sep),
      mech7ETxt(460, 258, 'the torque book (moments about A)', 12, mech7EC.tealInk),
      mech7ETxt(460, 276, 'N_B × 4.0 = 480 → N_B = 120 N', 12, mech7EC.tealInk),
    ]) },
    { kind: 'para', text: 'Open the torque book first, and use the superpower: take moments about A. Why A? Because the unknown N_A acts there, at arm zero, and vanishes from the book — one unknown gone for free. Clockwise moments about A: the plank weight, 200 N at arm 2.0 m, gives 400 N·m; the load, 80 N at arm 1.0 m, gives 80 N·m. Total clockwise = 480 N·m. Anticlockwise: only N_B, at the full arm 4.0 m, giving N_B × 4.0. Balance them: N_B × 4.0 = 480, so N_B = 120 N. Now the force book, straight up equals straight down: N_A + N_B = 200 + 80 = 280 N. So N_A = 280 − 120 = 160 N. Both books close. The plank holds still.' },
    { kind: 'para', text: 'Look at what the numbers are telling you. The load sits near A, and A pushed back with 160 N while B only managed 120 N — the reactions shifted toward the load, exactly as promised. Check the split another way: total support 280 N, total weight 280 N. The ledger sings in harmony. And notice the two entries could not be faked: if you had mis-added the arms, the torque book would have refused 280. Two books, two independent equations, one honest answer. Every two-support machine you will ever meet — a bridge with two piers, a bench with four legs reduced to a line, a bathtub on its rim feet — walks this same two-book walk. Now, make it harder: add a person, climb a ladder.' },
    { kind: 'heading', text: 'The Ladder Walk' },
    { kind: 'para', text: 'The ladder is the classic exam machine, and it earns the word "walk" — World 7E-2. A uniform ladder 4.0 m long, weighing 120 N (12 kg of ladder), leans against a smooth wall. Its base sits 2.0 m out from the wall on rough floor. A person weighing 600 N stands on it, 3.0 m along the ladder from the base. First, geometry, before any physics: the ladder, the wall, and the floor make a right triangle. Horizontal leg 2.0 m, hypotenuse 4.0 m — so the ladder makes a 60° angle with the floor, and the top rests at height 4.0 × sin 60° = 2√3 = 3.4641 m. Memorize the move: always get the angle and the height first, because every arm in the torque book will need them.' },
    { kind: 'figure', caption: 'free-body diagram of the leaning ladder: the smooth wall can only push horizontally (H = 294.449 N), the floor pushes up with N = 720 N and along with friction f, the weights act at 1.0 m and 1.5 m horizontal arms from the base, and the moments-about-base ledger closes at 1020 N·m', svg: mech7ESvg(620, 330, 'Ladder free-body diagram: wall push H equals 294.449 newtons at the top, floor normal 720 newtons and friction at the base, weights 600 and 120 newtons on the ladder, moment ledger panel on the right', [
      mech7ELine(200, 40, 200, 280, mech7EC.ink, 3),
      mech7ELine(200, 280, 560, 280, mech7EC.ink, 3),
      mech7ELine(320, 280, 200, 72, mech7EC.ink, 5),
      mech7EArrow(204, 72, 240, 72, mech7EC.green, 2.5),
      mech7ETxt(212, 58, 'H = 294.449 N', 12, mech7EC.green, 'start'),
      mech7ECircle(230, 124, 9, mech7EC.orange),
      mech7ETxt(262, 112, 'person', 11, mech7EC.orange),
      mech7EArrow(230, 133, 230, 175, mech7EC.red, 2.5),
      mech7ETxt(286, 158, '600 N', 12, mech7EC.red),
      mech7EArrow(260, 186, 260, 224, mech7EC.red, 2.5),
      mech7ETxt(316, 210, '120 N', 12, mech7EC.red),
      mech7EArrow(330, 276, 330, 230, mech7EC.teal, 2.5),
      mech7ETxt(368, 256, 'N = 720 N', 12, mech7EC.tealInk),
      mech7EArrow(312, 294, 266, 294, mech7EC.amber, 2.5),
      mech7ETxt(264, 316, 'f = 294.449 N', 11, mech7EC.amber),
      mech7EArc(320, 280, 30, 180, 240, mech7EC.mid, 2),
      mech7ETxt(276, 260, '60°', 12, mech7EC.mid),
      mech7EBox(410, 50, 190, 220, mech7EC.panel, mech7EC.sep),
      mech7ETxt(505, 74, 'moments about the base', 12, mech7EC.tealInk),
      mech7ETxt(505, 96, '120 × 1.0 = 120 N·m', 12, mech7EC.ink),
      mech7ETxt(505, 118, '600 × 1.5 = 900 N·m', 12, mech7EC.ink),
      mech7ETxt(505, 140, 'total = 1020 N·m', 12, mech7EC.ink),
      mech7ETxt(505, 162, 'H × 2√3 = 1020', 12, mech7EC.ink),
      mech7ETxt(505, 184, 'H = 294.449 N', 12, mech7EC.ink),
      mech7ETxt(505, 206, 'N = 120 + 600 = 720 N', 12, mech7EC.ink),
      mech7ETxt(505, 228, 'f needed = 294.449 N', 12, mech7EC.ink),
      mech7ETxt(505, 248, 'μN = 360 N → holds', 12, mech7EC.ink),
    ]) },
    { kind: 'para', text: 'Now the forces, drawn honestly. The wall is smooth — that word is a promise: smooth means no friction, so the wall can only push perpendicular to itself, a horizontal force H at the top. The floor is rough, so it supplies two things at the base: a normal reaction N straight up, and a friction force f along the floor, pointing toward the wall, ready to stop the base from sliding out. The ladder\'s own weight, 120 N, acts at its middle — uniform ladder, CG at the centre, 2.0 m along, which is 1.0 m horizontally from the base. The person\'s 600 N acts 3.0 m along the ladder, which is 3.0 × cos 60° = 1.5 m horizontally from the base. Count the unknowns: H, N, f. Three unknowns — and the two books give three scalar equations (two force directions, one torque). Perfect fit again.' },
    { kind: 'para', text: 'Sol. Open the torque book, and choose the pivot with the superpower: the base of the ladder. Why? Because both unknown floor forces, N and f, act there — arms zero, both vanish. One line of algebra kills two unknowns. Now, the moments about the base: the ladder weight turns the ladder back down toward the wall — no wait, careful, take them one at a time. The wall push H, at the top, has vertical arm 2√3 = 3.4641 m and tries to turn the ladder away from the wall (clockwise about the base... with the wall on our left, H points right, so it turns the ladder anticlockwise — the sign bookkeeping matters less than the balance: its moment is H × 2√3). The two weights turn the other way: 120 × 1.0 = 120 N·m, and 600 × 1.5 = 900 N·m, total 1020 N·m. So, the balance: H × 2√3 = 1020, giving H = 1020 / 3.4641 = 294.449 N — which is exactly 170√3 if you like clean surds. Hence the wall pushes with 294.449 N.' },
    { kind: 'para', text: 'So, close the force book. Vertically: N must carry everything, because the smooth wall offers nothing vertical — N = 120 + 600 = 720 N. Horizontally: the wall push H pushes the ladder one way with 294.449 N, so friction must hold the base the other way with exactly f = 294.449 N. Now the question every ladder problem secretly asks: can the floor actually deliver that much friction? The ceiling is μN = 0.5 × 720 = 360 N. Needed: 294.449 N. Available: 360 N. Needed is under available — the ladder HOLDS, and not barely: there is a 65.55 N margin of spare grip. The person can stand there in comfort. If the margin had come out negative, the verdict would flip: no amount of hoping supplies friction that is not there — the base slides out and the ladder falls. That margin check is not decoration; it is the whole verdict of the problem.' },
    { kind: 'callout', tone: 'exam', title: 'The ladder method, in one breath', text: 'Smooth wall gives a horizontal push only; rough floor gives N up and friction along. Take moments about the base to kill N and f at once and find H. Close the force book vertically for N, horizontally for f. Finish by checking f ≤ μN — that final comparison is the answer to "does it slip?". Every exam ladder is this same walk with fresh numbers.' },
    { kind: 'heading', text: 'Toppling and the Shifting Normal' },
    { kind: 'para', text: 'Last machine, and the strangest verdict of the section — World 7E-3. A crate sits on the floor: 6.0 kg, so it weighs 58.8 N; a squat 0.40 m wide but a towering 1.20 m tall. You push it sideways with a growing horizontal force, applied at height 0.90 m — up near its shoulders. The floor is rough, μ = 0.35. As your push grows, what happens first: does the crate slide, or does it tip over? A tall box pushed high is exactly the thing that topples instead of sliding, and the numbers will make the call for us. Two candidate failure forces; whichever is smaller wins.' },
    { kind: 'figure', caption: 'the toppling walk: the push acts 0.90 m up, the weight 58.8 N acts through the centre, the dashed diagonal runs from the front-base edge through the centre — and the two candidate forces, tip 13.0667 N and slide 20.58 N, are drawn to one scale, so the verdict pill reads TIPS FIRST', svg: mech7ESvg(620, 330, 'Crate pushed sideways at 0.90 metre height: weight through centre, dashed tipping diagonal from front-base edge, bars comparing tip force 13.0667 newtons and slide force 20.58 newtons, verdict tips first', [
      mech7ELine(60, 300, 400, 300, mech7EC.ink, 3),
      mech7EBox(250, 120, 60, 180, mech7EC.panel, mech7EC.ink, 0),
      mech7ELine(310, 300, 250, 120, mech7EC.mid, 1.6, '6 4'),
      mech7EArrow(198, 165, 244, 165, mech7EC.ink, 2.5),
      mech7ETxt(206, 148, 'F at 0.90 m', 11, mech7EC.ink),
      mech7EArrow(280, 190, 280, 225, mech7EC.red, 2.5),
      mech7ETxt(264, 208, 'W', 12, mech7EC.red),
      mech7ETxt(218, 108, 'tip line', 11, mech7EC.mid),
      mech7ETxt(330, 320, 'tipping edge', 11, mech7EC.tealInk),
      mech7ETxt(150, 320, 'μ = 0.35', 11, mech7EC.amber),
      mech7ETxt(490, 118, 'which happens first?', 12, mech7EC.ink),
      mech7EBox(380, 140, 140, 26, mech7EC.orange, mech7EC.orange),
      mech7ETxt(450, 158, '13.0667 N', 12, mech7EC.white),
      mech7ETxt(374, 158, 'tips', 12, mech7EC.orange, 'end'),
      mech7EBox(380, 186, 220, 26, mech7EC.teal, mech7EC.teal),
      mech7ETxt(490, 204, '20.58 N', 12, mech7EC.white),
      mech7ETxt(374, 204, 'slides', 12, mech7EC.teal, 'end'),
      mech7EBox(380, 240, 220, 40, mech7EC.ink, mech7EC.ink),
      mech7ETxt(490, 266, 'TIPS FIRST', 14, mech7EC.white),
      mech7ETxt(490, 300, 'the box turns before it slides', 11, mech7EC.tealInk),
    ]) },
    { kind: 'para', text: 'Candidate one: sliding. Sliding begins when your push beats the maximum friction the floor can supply, and maximum friction is μ times the weight here, because the only downward load is the crate\'s own 58.8 N. So the slide force is μW = 0.35 × 58.8 = 20.58 N. Push harder than 20.58 N and the base skates. Candidate two: tipping. This one needs the craft of the diagonal. As you push, the floor\'s upward normal reaction quietly slides along the base toward the front edge — the edge on the far side, the one the crate would fall over. When the push is just about to tip the crate, the whole normal reaction has crowded onto that front-base edge, and the crate is momentarily balanced on it like a hinge. Draw the diagonal of the crate from that edge through the centre: the weight\'s turning arm about the edge is half the width, 0.20 m, and the push\'s turning arm is its height, 0.90 m. Tipping begins when the two torques about the edge match: F × 0.90 = W × 0.20. So the tip force is F = 58.8 × 0.20 / 0.90 = 13.0667 N.' },
    { kind: 'para', text: 'Now, the verdict, and it is not close. Tipping asks for 13.0667 N. Sliding asks for 20.58 N. The smaller wins: as you push up from zero, the crate reaches 13.0667 N first — it tips over before it ever slides. TIPS FIRST. The tallness did it. The push acts 0.90 m up on a base only 0.40 m wide: the push\'s arm about the edge is more than twice the weight\'s arm, so a modest push out-turns the crate\'s own weight. Now, the practical craft, in one line each. Pushing LOW helps sliding survive: drop the push height to near the base and the tip force climbs — the same crate pushed at 0.20 m would need W × 0.20/0.20 = 58.8 N to tip, far above the 20.58 N slide force, so it would slide instead. Pushing HIGH helps tipping: that is exactly how you felling-push a cabinet. And widening the base, or lowering the centre of gravity, raises the tip force — the reason race cars are low and wide, and the reason you spread your feet when a gust catches you.' },
    { kind: 'para', text: 'Stand back and see the family resemblance across the whole section. The seesaw balanced because two moments matched at 360 N·m. The plank held because its two books closed at 280 N and 480 N — and the reactions shifted toward the load, because shifting is a normal reaction\'s job. The ladder held because 294.449 N of needed friction sat under the 360 N ceiling. The crate tipped because 13.0667 N arrived before 20.58 N. Four machines, one grammar: draw every force, open the force book ΣF = 0, open the torque book Στ = 0 about a clever pivot, and let the books close — then read the story the numbers tell. The centre of gravity let us draw each body\'s whole weight as one arrow; the principle of moments let us balance lever against lever; the shifting normal let us watch a plank share its load and a crate balance on its edge. That is the complete equilibrium register, and it is the stillness half of rotational dynamics — the cousin of everything that spins in the rest of this chapter.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A rigid body is completely still — not moving and not turning. Which pair of conditions must the forces on it satisfy?', options: ['ΣF = 0 and Στ = 0 together', 'ΣF = 0 alone is enough', 'Στ = 0 alone is enough', 'the body merely needs zero speed'], answer: 0, explain: 'Stillness needs BOTH books closed: zero net force so the centre of mass stays resting, and zero net torque so nothing begins to spin. The couple is the standing counterexample — it has ΣF = 0 yet spins the body — so either book alone fails. Zero speed is not a condition on the forces at all; it is just what the closed books look like from outside.' },
      { q: 'On a balanced seesaw, a 30 kg child sits 1.2 m from the pivot. Where must a 45 kg child sit on the other side?', options: ['0.6 m from the pivot', '1.2 m from the pivot', '1.0 m from the pivot', '0.8 m from the pivot'], answer: 3, explain: 'The principle of moments: 30 × 1.2 = 45 × d, so d = 36/45 = 0.8 m. Check the rivals: at 0.6 m the big child gives 27 against 36; at 1.2 m, 54; at 1.0 m, 45. Only 0.8 m reproduces the matching 36. The heavier rider sits nearer the middle — the torque balance speaking.' },
      { q: 'A couple — two equal, opposite forces on different lines of action — acts on a body. What does it do?', options: ['it pushes the body along with no spin', 'it spins the body with no net push at all', 'it keeps the body perfectly still', 'it doubles the body\'s effective weight'], answer: 1, explain: 'The two forces cancel as pushes (ΣF = 0), but because their lines differ, both torques point the same way and add. So a couple produces pure rotation without translation — exactly how two fingers turn a bottle lid. That is precisely why ΣF = 0 alone can never promise stillness; the no-spin book must close too.' },
      { q: 'A uniform plank rests on two end supports A and B, and a heavy load sits closer to A. Which support pushes up harder?', options: ['B, always exactly half the total', 'A, because the load sits nearer A', 'both exactly equal, always', 'neither — the plank pushes itself up'], answer: 1, explain: 'Normal reactions shift toward the load — shifting is their job. Moments about A give N_B its small share (short lever for the load, full lever for N_B), and the force book hands the large remainder to N_A. In the chapter plank the split is 160 N at A against 120 N at B, closing at 280 N total on both sides of the book.' },
      { q: 'A tall crate is pushed ever harder at a height of 0.90 m. Its slide force is 20.58 N and its tip force is 13.0667 N. What happens as the push grows from zero?', options: ['it slides first, at 20.58 N', 'it slides and tips at the same push', 'it never moves at all', 'it tips first, at 13.0667 N'], answer: 3, explain: 'Whichever failure needs the smaller force comes first. Tipping asks only 13.0667 N, because the high push at 0.90 m out-arms the weight\'s 0.20 m arm about the front-base edge: F × 0.90 = 58.8 × 0.20. Since 13.0667 < 20.58, the crate turns over before it ever slides — TIPS FIRST, the tall-box signature.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A 40 kg child sits 0.9 m from the pivot of a balanced seesaw. A 36 kg child sits on the other side. How far from the pivot must the second child sit?',
          solution: ['Sol. Balance the mass moments directly — g sits on both sides and cancels.', 'Now, the left side: 40 × 0.9 = 36 kg·m of moment.', 'So, the right side must match: 36 × d = 36, giving d = 1.0 m.', 'Hence the 36 kg child sits 1.0 m from the pivot, farther out than the heavier child — the big-kid-near-the-middle rule in reverse.'],
          answer: 'd = 1.0 m on the opposite side' },
        { q: 'A light rod pivots at its centre. A 10 N force pushes down 0.30 m to the left of the pivot. What downward force at 0.50 m to the right keeps the rod level?',
          solution: ['Sol. Take moments about the pivot; the pivot force itself has arm zero and drops out.', 'Now, the left moment: 10 × 0.30 = 3.0 N·m, tending to turn one way.', 'So, the right force must supply 3.0 N·m the other way: F × 0.50 = 3.0.', 'Hence F = 3.0 / 0.50 = 6.0 N. The longer arm needs the smaller force — the lever\'s whole bargain in one line.'],
          answer: 'F = 6.0 N' },
      ] },
      { level: 'L2', questions: [
        { q: 'Two fingers press a bottle lid with equal 8 N forces in opposite directions, their lines 0.25 m apart. Find the torque of the couple, and say what the net push on the lid is.',
          solution: ['Sol. A couple\'s torque is either force times the distance between the lines: τ = F × d.', 'Now, put the numbers in: τ = 8 × 0.25 = 2.0 N·m.', 'So, the net force is zero — the two 8 N pushes cancel exactly — yet the torque survives at 2.0 N·m.', 'Hence the couple spins the lid with 2.0 N·m while pushing it not at all: rotation without translation, the couple\'s signature. It is also the proof that ΣF = 0 alone cannot keep a body still.'],
          answer: 'τ = 2.0 N·m, net force zero' },
        { q: 'A uniform plank 3.0 m long weighs 120 N and rests on end supports A and B. A 60 N load sits 0.5 m from A. Find both support forces.',
          figures: [{ caption: 'the fresh plank at 3.0 m: both books close — force book 110 + 70 = 180 N, torque book about A 210 = 210', svg: mech7ESvg(560, 260, 'Plank three metres long: reactions 110 and 70 newtons at ends A and B, weight 120 newtons at centre, load 60 newtons half a metre from A, both ledger books closing', [
            mech7ELine(70, 120, 460, 120, mech7EC.ink, 4),
            mech7EArrow(70, 196, 70, 132, mech7EC.teal, 2.5),
            mech7EArrow(460, 196, 460, 132, mech7EC.teal, 2.5),
            mech7EArrow(265, 84, 265, 112, mech7EC.red, 2.5),
            mech7EArrow(135, 84, 135, 112, mech7EC.red, 2.5),
            mech7ETxt(265, 72, '120 N', 12, mech7EC.red),
            mech7ETxt(135, 72, '60 N', 12, mech7EC.red),
            mech7ETxt(70, 106, 'A', 12, mech7EC.tealInk),
            mech7ETxt(460, 106, 'B', 12, mech7EC.tealInk),
            mech7ETxt(82, 196, 'N_A = 110 N', 11, mech7EC.tealInk, 'start'),
            mech7ETxt(448, 196, 'N_B = 70 N', 11, mech7EC.tealInk, 'end'),
            mech7ETxt(102, 140, '0.5 m', 12, mech7EC.mid),
            mech7ETxt(362, 140, '2.5 m', 12, mech7EC.mid),
            mech7EBox(50, 206, 460, 46, mech7EC.panel, mech7EC.sep),
            mech7ETxt(280, 224, 'force book: 110 + 70 = 180 N', 12, mech7EC.tealInk),
            mech7ETxt(280, 242, 'torque book about A: N_B × 3.0 = 120 × 1.5 + 60 × 0.5 = 210 → N_B = 70 N', 11, mech7EC.tealInk),
          ]) },
          ],
          solution: ['Sol. Draw the free-body diagram: weight 120 N at the middle (1.5 m from A), load 60 N at 0.5 m, unknowns N_A and N_B up at the ends — the diagram above shows the whole ledger.', 'Now, take moments about A so N_A vanishes: N_B × 3.0 = 120 × 1.5 + 60 × 0.5 = 180 + 30 = 210 N·m.', 'So, N_B = 210 / 3.0 = 70 N.', 'Now, close the force book: N_A = 180 − 70 = 110 N. Hence the near support A carries 110 N and the far support B carries 70 N — the reactions shifted toward the load, as always.'],
          answer: 'N_A = 110 N, N_B = 70 N' },
      ] },
      { level: 'L3', questions: [
        { q: 'A uniform ladder 5.0 m long, weighing 200 N, leans on a smooth wall with its base 3.0 m out on the floor (top at 4.0 m height). A 500 N person stands 4.0 m along the ladder. The floor has μ = 0.6. Find the wall push, the floor reaction, and say whether the ladder holds.',
          solution: ['Sol. Geometry first: base 3.0 m, length 5.0 m, so the top sits at height 4.0 m and the arms come from the 3-4-5 shape.', 'Now, moments about the base kill the two floor unknowns at once. The ladder weight acts at the middle: horizontal arm 1.5 m → 200 × 1.5 = 300 N·m. The person at 4.0 m along has horizontal arm 4.0 × 3/5 = 2.4 m → 500 × 2.4 = 1200 N·m. Total 1500 N·m.', 'So, H × 4.0 = 1500 → H = 375 N from the smooth wall (horizontal only).', 'Now, the force book: vertically N = 200 + 500 = 700 N; horizontally friction must supply f = 375 N.', 'Hence the check: ceiling μN = 0.6 × 700 = 420 N, and needed 375 ≤ 420 — the ladder HOLDS, with a 45 N margin of spare grip.'],
          answer: 'H = 375 N, N = 700 N, holds (375 ≤ 420)' },
        { q: 'A uniform beam 4.0 m long, weighing 100 N, rests on supports at its ends. A 400 N person stands 1.0 m from the left end A. Find both support forces.',
          solution: ['Sol. Weight 100 N acts at the middle, 2.0 m from A; the person acts at 1.0 m from A; unknowns N_A and N_B at the ends.', 'Now, moments about A: N_B × 4.0 = 100 × 2.0 + 400 × 1.0 = 200 + 400 = 600 N·m.', 'So, N_B = 150 N.', 'Now, the force book: N_A = 500 − 150 = 350 N.', 'Hence A carries 350 N and B only 150 N — more than double — because the person stands in A\'s neighbourhood. Shift the person right and watch the shares swap; the reactions are not fixed, they follow the load.'],
          answer: 'N_A = 350 N, N_B = 150 N' },
      ] },
      { level: 'L4', questions: [
        { q: 'A crate of mass 4.0 kg stands 0.30 m wide and 0.90 m tall on a floor with μ = 0.4. It is pushed horizontally at a height of 0.30 m. Does it slide first or tip first?',
          figures: [{ caption: 'the fresh crate at 0.30 m push height: low push, so the bars read slides at 15.68 N against tips at 19.6 N — verdict SLIDES FIRST', svg: mech7ESvg(560, 240, 'Low push on a crate: bars compare slides at 15.68 newtons against tips at 19.6 newtons on one scale, verdict slides first', [
            mech7ELine(50, 200, 310, 200, mech7EC.ink, 3),
            mech7EBox(160, 92, 36, 108, mech7EC.panel, mech7EC.ink, 0),
            mech7ELine(196, 200, 160, 92, mech7EC.mid, 1.5, '6 4'),
            mech7EArrow(120, 164, 156, 164, mech7EC.ink, 2.5),
            mech7ETxt(132, 152, 'F', 12, mech7EC.ink),
            mech7EArrow(178, 150, 178, 172, mech7EC.red, 2.5),
            mech7ETxt(206, 162, 'W = 39.2 N', 11, mech7EC.red, 'start'),
            mech7ETxt(420, 84, 'which happens first?', 11, mech7EC.ink),
            mech7EBox(320, 100, 176, 22, mech7EC.amber, mech7EC.amber),
            mech7ETxt(408, 116, 'tips at 19.6 N', 11, mech7EC.white),
            mech7ETxt(314, 116, 'tip', 11, mech7EC.amber, 'end'),
            mech7EBox(320, 140, 141, 22, mech7EC.teal, mech7EC.teal),
            mech7ETxt(390, 156, 'slides at 15.68 N', 11, mech7EC.white),
            mech7ETxt(314, 156, 'slide', 11, mech7EC.teal, 'end'),
            mech7EBox(320, 190, 200, 34, mech7EC.ink, mech7EC.ink),
            mech7ETxt(420, 211, 'SLIDES FIRST', 13, mech7EC.white),
            mech7ETxt(110, 218, 'μ = 0.4', 11, mech7EC.amber),
          ]) },
          ],
          solution: ['Sol. Weigh the crate: W = 4.0 × 9.8 = 39.2 N. Two candidate failure forces, one scale — the diagram above draws both bars.', 'Now, the slide force: μW = 0.4 × 39.2 = 15.68 N.', 'So, the tip force: moments about the front-base edge, push arm 0.30 m, weight arm 0.15 m (half the width): F × 0.30 = 39.2 × 0.15 → F = 19.6 N.', 'Now, compare: 15.68 < 19.6, and the smaller force wins.', 'Hence the crate SLIDES first — the low push at 0.30 m has a short arm against the weight, so tipping never gets its chance. Push at 0.60 m or higher and the verdict would flip to tips.'],
          answer: 'slides first (15.68 N before 19.6 N)' },
        { q: 'A uniform plank 6.0 m long, weighing 240 N, rests on trestles at its ends. A 400 N boy stands 1.5 m from the left end A. Find both trestle forces, and say what happens to them as the boy walks right.',
          solution: ['Sol. Weight 240 N at the middle, 3.0 m from A; boy at 1.5 m from A; unknowns at the ends.', 'Now, moments about A: N_B × 6.0 = 240 × 3.0 + 400 × 1.5 = 720 + 600 = 1320 N·m.', 'So, N_B = 220 N.', 'Now, the force book: N_A = 640 − 220 = 420 N.', 'Hence A holds 420 N and B holds 220 N. As the boy walks right, his arm about A grows, so N_B rises and N_A falls in lockstep — the reactions shift continuously, and if he walked far enough past the middle, B would become the heavier support. That is the normal reaction doing its job.'],
          answer: 'N_A = 420 N, N_B = 220 N; they swap shares as he walks' },
      ] },
      { level: 'L5', questions: [
        { q: 'A uniform rod 2.0 m long, weighing 150 N, is hinged at a wall at one end and held horizontal by a cable tied to its free end, the cable making 30° with the rod. Find the cable tension and the hinge\'s push components.',
          solution: ['Sol. Take moments about the hinge: the unknown hinge force vanishes there, leaving tension against weight.', 'Now, the weight\'s moment: 150 × 1.0 = 150 N·m (rod\'s middle). The cable\'s useful part is its vertical component, T sin 30°, at arm 2.0 m: T sin 30° × 2.0.', 'So, T × 0.5 × 2.0 = 150 → T = 150 N.', 'Now, the force book for the hinge: horizontally the hinge must cancel T cos 30° = 150 × 0.866 = 129.9 N; vertically it must make up the rest: 150 − T sin 30° = 150 − 75 = 75 N up.', 'Hence the cable pulls with 150 N and the hinge pushes with 129.9 N horizontal plus 75 N vertical — three forces, two books, all closed.'],
          answer: 'T = 150 N; hinge: 129.9 N horizontal, 75 N vertical' },
        { q: 'A driver turns a steering wheel of diameter 0.36 m by pushing with 5 N at each side, the two pushes opposite and tangential. Find the couple\'s torque and explain why no single force at the hub could balance it.',
          solution: ['Sol. The wheel is being turned by a couple: equal pushes, opposite directions, on different lines.', 'Now, the torque: τ = F × d with the arm the full diameter between the lines of action: τ = 5 × 0.36 = 1.8 N·m.', 'So, the net force on the wheel is zero — the hub feels nothing trying to move — yet 1.8 N·m of turning urge remains.', 'Now, suppose a single force tried to balance it: any single force has a nonzero resultant, so the force book would burst open and the wheel would accelerate as a whole even as its spin was argued with.', 'Hence only another couple — an equal, opposite 1.8 N·m — can balance a couple. That is why the driver\'s two hands, not one, turn the wheel, and why ΣF = 0 alone never promises stillness.'],
          answer: 'τ = 1.8 N·m; only an opposing couple can balance it' },
      ] },
      { level: 'L6', questions: [
        { q: 'Return to the chapter ladder: 4.0 m long, 120 N, base 2.0 m from a smooth wall, μ = 0.5, and the 600 N person walks up. How far along the ladder may the person climb before it slips?',
          solution: ['Sol. The floor reaction never changes with climbing: N = 120 + 600 = 720 N, so the friction ceiling stays μN = 0.5 × 720 = 360 N.', 'Now, slipping begins when the needed wall push reaches that ceiling: H = 360 N.', 'So, moments about the base at the slipping point: 360 × 2√3 = 120 × 1.0 + 600 × (x × cos 60°), with x the distance along the ladder.', 'Now, the arithmetic: 1247.08 = 120 + 300x → x = 1127.08 / 300 = 3.76 m (to two decimals).', 'Hence the person may climb about 3.76 m of the 4.0 m ladder — almost to the very top — before the ladder lets go. The chapter\'s standing position, 3.0 m, sat comfortably inside this limit with the 65.55 N margin we found.'],
          answer: 'x ≈ 3.76 m along the ladder' },
        { q: 'A uniform beam 4.0 m long, weighing 160 N, rests on a support at its left end A and a second support at C, 3.0 m from A; the right 1.0 m hangs free. A 480 N person walks from A toward the free end. How far past C may the person go before the beam tips about C?',
          solution: ['Sol. While the person is left of C, moments about C keep both supports positive — no danger yet. The danger begins past C, when the person\'s moment about C can beat the beam weight\'s.', 'Now, find the tipping condition: at the brink the left support N_A has faded to zero and the beam presses only on C. Moments about C: the beam weight acts at the middle, 1.0 m left of C, giving 160 × 1.0 = 160 N·m holding the left side down.', 'So, the person at distance y past C tips the beam when 480 × y = 160.', 'Now, solve: y = 160 / 480 = 1/3 m ≈ 0.33 m.', 'Hence the person may go only about 0.33 m past C — a third of a metre of free end — before the beam rears up on its far support and pivots. One honest number from one moment balance: the whole art of toppling in miniature.'],
          answer: 'y = 1/3 m ≈ 0.33 m past C' },
      ] },
    ] },
  ],
}

export const lessonMech706: Lesson = {
  id: 'pmech-combined-trans-rot',
  number: '7.6',
  title: 'Combined Translation and Rotation',
  concepts: ['combined motion', 'effective inertia', 'the yoyo drop', 'the spool trick', 'constraint walk', 'one machine, two books'],
  objectives: [
    'Price a falling yoyo at a = g/(1 + I/MR²) = 6.5333 m s⁻² with T = 0.65333 N, both books closing.',
    'Walk the spool pulled from its axle top: α = 11.25 rad s⁻², a = 2.25 m s⁻², friction 2.25 N backward.',
    'Price one speed from another on a constrained rod: v_B = v_A/tan 30° = 2√3 = 3.4641 m/s.',
    'Use the contact-point shortcut: moments about the contact point fold translation and rotation into one book.',
    'Name the honest surprises: friction can point forward, backward, or flip with the pull angle.',
    'Carry the effective-inertia law M_eff = M + I/d² across the yoyo, the spool, and the pulled roller.',
  ],
  prerequisites: ['pmech-rolling-craft'],
  sources: ['ncert-class-11-keph106', 'openstax-up1-ch10-11'],
  blocks: [
    { kind: 'terms', items: [
      { term: 'Combined translation and rotation', def: 'Motion where a body steers along a line and spins at the same time, with the two locked together by a string, a road, or a rail. In five-year-old words: a yo-yo falling while it twirls — the fall and the twirl are one dance.' },
      { term: 'Effective inertia (M_eff)', def: 'The single mass a force thinks it is pushing when the body both slides and rolls: M_eff = M + I/d², with d the distance from the centre to the rolling contact. In five-year-old words: a rolling trolley feels heavier than a sliding one, because some of the push is spent spinning it.' },
      { term: 'Constraint', def: 'A rule that locks one motion to another — a fixed string length, a road that cannot slip, a rod of fixed span. In five-year-old words: two toys tied by a string of fixed length: one cannot move without the other following.' },
    ] },
    { kind: 'heading', text: 'The yo-yo door' },
    { kind: 'para', text: 'Hold a yo-yo. Let it drop. Watch closely. It falls, and it spins, and the two are married. The string does not let them live apart. Every centimetre of fall buys a fixed slice of twirl. That marriage has a name: combined translation and rotation. This seat is the chapter’s craft bench for married motion.' },
    { kind: 'para', text: 'You have already met the marriage twice without the name. Seat 7.3 rolled wheels down an incline: each one steered AND spun, married by the road’s no-slip handshake. Seat 7.4’s skater spun in place — unmarried, pure rotation — which is why her ledger needed no force book at all. The difference between those seats and this one is the string. A road under a wheel and a string under a yo-yo do the same job: they lock the steer to the spin so firmly that ONE number prices both. That number is this seat’s whole cargo.' },
    { kind: 'para', text: 'Here is the plan, in one breath. First, the yo-yo drop — the gentlest married body, priced by two honest books. Second, the effective-inertia idea: one number that folds slide and spin into a single push. Third, the spool — pulled from its axle top, it rolls away with friction pointing backward, and we walk it twice by two different doors. Fourth, the rod on two axes: no forces priced at all, just one speed sold for another through a fixed length. Fifth, the honest register of which way friction points — forward, backward, or flip. Every number is pinned to engine truth, computed before the prose.' },
    { kind: 'para', text: 'The old catalog carried two more lines — "Constraints on a Rod Having Combined Translational and Rotational Motion" and "Dynamics of Combination of Translation and Rotation". They live here, inside this bench, as the rod walk and the spool walk. One craft, two doors, one seat — the fold rule this book keeps.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — combined translation and rotation', text: 'A rigid body moves in combined translation and rotation when its centre of mass translates while the body rotates about that centre, and the two motions are locked by a constraint — a string of fixed length, a road with no slip, a rail with no slide. The lock lets one book price everything. In five-year-old words: the fall and the twirl hold hands; pull one, the other follows, because the string or the road never lets go.' },
    { kind: 'heading', text: 'The yo-yo drop: two books, one truth' },
    { kind: 'para', text: 'Take the gentlest married body first. A yo-yo shaped as a solid disc. Mass M = 0.2 kg. Radius R = 0.05 m. The string leaves its axle and climbs to your hand. Gravity pulls the disc down. The string tugs it back up at tension T. And because the string unrolls from the rim, the tension cannot slide — it must also spin the disc. That is the marriage.' },
    { kind: 'para', text: 'Book one is the force book. Down goes the weight, up goes the tension, and the centre gains speed. So M g − T = M a, with a the falling acceleration. Book two is the spin book. The tension acts at the rim, a full R from the centre, so it turns the disc: T·R = I·α. And the no-slip lock ties the two books together: the string’s unrolling speed equals the rim’s turning speed, a = αR. Three lines. Three unknowns a, α, T. The walk is short.' },
    { kind: 'para', text: 'Feed book two into the lock: T·R = I·(a/R), so T = I·a/R². For a solid disc, I = ½MR², so T = ½Ma. Feed that into book one: M g − ½Ma = Ma, so g = (3/2)a, so a = 2g/3 = g/1.5. The engine pins it: a = 9.8/1.5 = 6.5333 m s⁻². Notice what happened. The disc falls SLOWER than a stone. A stone would fall at 9.8. The yo-yo falls at 6.5333. The missing push went into the spin. That is the whole idea, worn as one number.' },
    { kind: 'para', text: 'Now the tension: T = M(g − a) = 0.2 × (9.8 − 6.5333) = 0.65333 N. The engine’s torque check closes the loop: T·R = 0.65333 × 0.05 = 0.0326667 N·m, and I·α = ½ × 0.2 × 0.05² × (6.5333/0.05) = 0.00025 × 130.6667 = 0.0326667 N·m. The two books agree to the last digit. One body, one truth, two ledgers.' },
    { kind: 'para', text: 'Worth a slow read, because the walk hides a small habit of genius in three short lines. Nowhere did we guess the tension. Nowhere did we guess the spin. We wrote the marriage first — the lock a = αR — and the two books did the rest, each one supplying exactly the equation the other lacked. Notice also what the tension is NOT: it is not the yo-yo’s weight, and it is not zero. It sits at exactly one third of the weight (0.65333 of 1.96 N), because a solid disc spends one third of gravity’s pull on turning. A different shape spends a different share — the ring spends half — and the books will price every such share on demand. That is the deep habit of this whole chapter: never guess an arrow or a share; write the locks and the ledgers, and let them negotiate. Three lines of algebra replaced a roomful of guesses, and the answer carries its own proof inside it: check T·R against I·a/R any evening, and they will still agree.' },
    { kind: 'figure', caption: 'the yo-yo drop priced by two books: the force book M g − T = M a and the spin book T·R = I·α, locked by a = αR — the walk lands a = 6.5333 m s⁻² and T = 0.65333 N', svg: mech7FSvg(760, 340, 'The yo-yo drop: a hand holds a string that unwinds from a falling disc of mass 0.2 kilograms and radius 0.05 metres; the tension 0.65333 newtons climbs the string, the weight 1.96 newtons pulls down, the disc falls at 6.5333 metres per second squared, and a side panel lists the two books that agree', [
      mech7FLine(80, 40, 80, 120, mech7FC.mid, 2),
      mech7FCircle(150, 40, 5, mech7FC.ink),
      mech7FTxt(190, 44, 'hand', 10, mech7FC.mid, 'start'),
      mech7FLine(80, 120, 190, 210, mech7FC.teal, 2.5),
      mech7FTxt(96, 168, 'T = 0.65333 N', 10, mech7FC.teal, 'start'),
      mech7FCircle(190, 240, 42, mech7FC.panel, mech7FC.ink, 2.5),
      mech7FCircle(190, 240, 4, mech7FC.ink),
      mech7FTxt(190, 300, 'M = 0.2 kg, R = 0.05 m', 10.5, mech7FC.ink),
      mech7FTxt(292, 236, 'weight', 10, mech7FC.mid, 'start'),
      mech7FTxt(292, 250, '1.96 N', 10.5, mech7FC.red, 'start'),
      mech7FArrow(232, 210, 232, 262, mech7FC.red, 2),
      mech7FBox(400, 46, 320, 96, mech7FC.white, mech7FC.sep, 10),
      mech7FTxt(560, 70, 'the force book', 11, mech7FC.tealInk, 'middle', '700'),
      mech7FTxt(560, 96, 'M g − T = M a', 11.5, mech7FC.ink),
      mech7FTxt(560, 122, '1.96 − 0.65333 = 0.2 × 6.5333 ✓', 10.5, mech7FC.mid),
      mech7FBox(400, 166, 320, 96, mech7FC.white, mech7FC.sep, 10),
      mech7FTxt(560, 190, 'the spin book', 11, mech7FC.amber, 'middle', '700'),
      mech7FTxt(560, 216, 'T·R = I·α,  a = αR', 11.5, mech7FC.ink),
      mech7FTxt(560, 242, '0.0326667 = 0.0326667 ✓', 10.5, mech7FC.mid),
      mech7FBox(400, 286, 320, 38, mech7FC.teal, mech7FC.tealInk, 8),
      mech7FTxt(560, 310, 'the lock: a = 2g/3 = 6.5333 m s⁻²', 10.5, mech7FC.white, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Look again at the answer: a = g/1.5. The 1.5 is not the disc’s mass. It is not the radius. It is 1 + I/(MR²) — 1 + ½. The mass and radius cancelled, exactly as they cancelled in seat 7.3’s race. A heavier yo-yo and a lighter one fall alike, if they share the SHAPE. The shape is the only rider. Remember that shape ladder from seat 7.3 — this seat rides it downhill too.' },
    { kind: 'para', text: 'The yo-yo family makes the shape rider easy to feel. Swap the disc for a ring — a yo-yo with all its weight at the rim — and the bracket doubles to 2, so the fall slows to g/2 = 4.9 m s⁻². Swap it for a solid sphere on a string and the bracket drops to 1.4: a = 7.0 m s⁻². Same mass, same radius, same gravity — three different falls, priced by shape alone. The table below carries the whole family, and every number in it is engine-pinned for M = 0.2 kg on a 0.05 m radius.' },
    { kind: 'table', caption: 'the yo-yo shape family: one mass, one radius, three falls — the bracket 1 + I/(MR²) prices every one', head: ['Yo-yo body', 'I =', 'Bracket 1 + I/MR²', 'Fall a = g/bracket', 'Tension T = M(g − a)'], rows: [
      ['solid sphere (I = 2MR²/5)', '0.00008 kg·m²', '1.4', '7.0 m s⁻²', '0.56 N'],
      ['solid disc (the register’s yo-yo)', '0.00025 kg·m²', '1.5', '6.5333 m s⁻²', '0.65333 N'],
      ['ring (I = MR²)', '0.0005 kg·m²', '2.0', '4.9 m s⁻²', '0.98 N'],
    ] },
    { kind: 'para', text: 'Read the tension column with care, because it hides a small miracle. The ring’s string carries 0.98 N — HALF the yo-yo’s weight of 1.96 N. The disc’s carries a third. The sphere’s carries 2/7 of it. The steadier the spin tax, the lighter the string rides. And the tension is exactly what turns the yo-yo: T·R is the spin book’s whole income. A shape that is hard to spin (the ring) takes a bigger salary for the same turn. Nothing is free; the books always agree.' },
    { kind: 'heading', text: 'Effective inertia: one number for the marriage' },
    { kind: 'para', text: 'Say you PUSH a rolling body instead of dropping it. A force F pushes the centre. How fast does it pick up speed? The force book says F − f = Ma with f the friction at the contact. The spin book says f·d = I·α with d the distance from centre to contact — for a plain wheel, d = R. The lock says a = αd. Solve, and the friction vanishes from the answer: a = F/(M + I/d²). The engine names that denominator: M_eff = M + I/d². The body behaves as if its mass GREW by I/d².' },
    { kind: 'callout', tone: 'definition', title: 'Definition — effective inertia', text: 'When a body rolls without slipping under a force F applied along its centre line, its acceleration is a = F/M_eff with the effective inertia M_eff = M + I/d², where d is the distance from the centre to the contact. The extra term prices the spin the push must buy. In five-year-old words: a rolling trolley feels heavier than a sliding one, because part of every push is spent twirling it.' },
    { kind: 'para', text: 'Try the numbers on a solid cylinder. I = ½MR², so I/d² = ½M with d = R. The bracket is 1 + ½ = 1.5. A pushed solid cylinder gains only two-thirds the speed a sliding block would. For a ring, I/d² = M: the bracket is 2 — a pushed ring gains HALF. For a solid sphere, I/d² = (2/5)M: the bracket is 1.4. The shape ladder again, now pricing pushes instead of races. One law, three hats.' },
    { kind: 'heading', text: 'The spool: the honest backward surprise' },
    { kind: 'para', text: 'Now the bench’s star witness. A spool — an axle of radius r = 0.10 m wound with thread, riding inside two big discs of outer radius R = 0.20 m. Mass M = 3 kg. Moment of inertia about its centre: I = 0.12 kg·m². The thread leaves the axle’s TOP and runs horizontally to your hand. You pull with F = 9 N. Which way does the spool go?' },
    { kind: 'para', text: 'Most people guess wrong, and the wrong guess is the lesson. The pull points forward, so surely the spool rolls forward? Watch the engine. The smart door is seat 7.3’s contact-point trick: for a rolling body, the contact patch is the instantaneous axis — it pushes on nothing and moves no distance, so taking moments THERE folds translation and rotation into ONE book. The pull’s line sits (R + r) above the contact: its moment arm is 0.20 + 0.10 = 0.30 m. And the spin inertia about the contact point is I_contact = I + MR² (the parallel-axis theorem, seat 7.2’s second theorem): 0.12 + 3 × 0.04 = 0.24 kg·m².' },
    { kind: 'para', text: 'So τ = F(R + r) = 9 × 0.30 = 2.7 N·m, and α = τ/I_contact = 2.7/0.24 = 11.25 rad s⁻². The lock a = αR finishes it: a = 11.25 × 0.20 = 2.25 m s⁻². The spool DOES roll forward — but slower than a sliding body, because M_eff = 0.24/0.04 = 6 kg: your 9 N pushes 6 kg, not 3.' },
    { kind: 'para', text: 'Now the honest surprise. How much friction does the ground supply? The force book: F + f = Ma (f may point either way; let positive f point forward). So f = Ma − F = 3 × 2.25 − 9 = −2.25 N. NEGATIVE. Friction points BACKWARD at 2.25 N. The ground drags the spool’s contact patch backward, and the pull’s torque about the centre — F acting above the centre — is what spins it forward. Both books close: the torque book about the contact gave the motion; the force book names the ground’s grip. Two doors, one spool, one truth: 2.25 N backward.' },
    { kind: 'para', text: 'Pause on the effective-inertia view, because it prices the same walk in one breath. About the contact, the inertia was I + MR² = 0.24 kg·m²; divide by R² = 0.04 and you get 6 kg — the spool’s effective mass. Your 9 N pushes 6 kg of married body, twice the honest 3 kg on the scales. That is why the spool gains only 2.25 m s⁻² where a sliding 3 kg box would gain 3.0: the extra half-kilogram-per-kilogram of spin tax slows the answer. And notice the two doors agreed on the acceleration without ever talking to each other — the contact-point book computed τ/I directly, the force book solved for friction and never touched a torque. When two independent ledgers land on the same number, you have found physics, not luck. That is the craft’s quiet promise, and it has held in every seat of this chapter.' },
    { kind: 'figure', caption: 'the spool pulled from its axle top rolls forward at 2.25 m s⁻² while friction points BACKWARD at 2.25 N — the contact-point moment trick prices it in one book and the force book names the ground’s backward grip', svg: mech7FSvg(760, 360, 'A spool with outer radius 0.20 metres and axle radius 0.10 metres rests on the ground; a string leaves the axle top horizontally and is pulled with 9 newtons; the spool rolls forward at 2.25 metres per second squared while friction 2.25 newtons points backward at the contact patch; side panels show the contact-point moment walk and the force book', [
      mech7FLine(60, 300, 400, 300, mech7FC.ink, 3),
      mech7FCircle(220, 244, 56, mech7FC.panel, mech7FC.ink, 2.5),
      mech7FCircle(220, 244, 22, mech7FC.white, mech7FC.ink, 2),
      mech7FCircle(220, 300, 5, mech7FC.red),
      mech7FTxt(248, 322, 'contact (instant axis)', 9.5, mech7FC.red, 'start'),
      mech7FLine(220, 222, 220, 220.1, mech7FC.mid, 1.5),
      mech7FTxt(132, 196, 'F = 9 N', 10.5, mech7FC.teal, 'start'),
      mech7FArrow(244, 222, 330, 222, mech7FC.teal, 2.5),
      mech7FTxt(352, 208, 'rolls forward', 10, mech7FC.teal, 'start'),
      mech7FTxt(352, 222, 'a = 2.25 m s⁻²', 10.5, mech7FC.tealInk, 'start'),
      mech7FArrow(196, 300, 132, 300, mech7FC.amber, 2.5),
      mech7FTxt(60, 322, 'f = 2.25 N', 10.5, mech7FC.amber, 'start'),
      mech7FTxt(60, 336, 'BACKWARD', 9.5, mech7FC.amber, 'start', '700'),
      mech7FTxt(220, 166, 'R = 0.20 m, r = 0.10 m, I = 0.12, M = 3 kg', 10, mech7FC.mid),
      mech7FBox(460, 40, 260, 120, mech7FC.white, mech7FC.sep, 10),
      mech7FTxt(590, 64, 'moments about the contact', 11, mech7FC.tealInk, 'middle', '700'),
      mech7FTxt(590, 92, 'τ = F(R + r) = 9 × 0.30 = 2.7 N·m', 10.5, mech7FC.ink),
      mech7FTxt(590, 118, 'I_contact = I + MR² = 0.24', 10.5, mech7FC.ink),
      mech7FTxt(590, 144, 'α = 11.25 → a = αR = 2.25', 10.5, mech7FC.mid),
      mech7FBox(460, 184, 260, 120, mech7FC.white, mech7FC.sep, 10),
      mech7FTxt(590, 208, 'the force book', 11, mech7FC.amber, 'middle', '700'),
      mech7FTxt(590, 236, 'F + f = M a', 10.5, mech7FC.ink),
      mech7FTxt(590, 262, 'f = 6.75 − 9 = −2.25 N', 10.5, mech7FC.ink),
      mech7FTxt(590, 288, 'backward — the honest surprise', 10, mech7FC.mid),
      mech7FBox(460, 316, 260, 30, mech7FC.teal, mech7FC.tealInk, 6),
      mech7FTxt(590, 336, 'M_eff = 0.24/0.04 = 6 kg', 10.5, mech7FC.white, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'And the flip: pull from the axle’s BOTTOM instead, or tilt the pull upward, and the signs move. Somewhere between top and bottom there is a pull angle that makes friction vanish — and beyond it, the spool rolls the other way. The engine does not pin that angle here; the honest register names it as the craft’s horizon: the direction of the friction follows the pull line, and the boundary sits where the pull’s line points AT the contact point. Try it with a thread and a cotton reel tonight. The floor will teach it in ten seconds.' },
    { kind: 'para', text: 'The which-way register deserves one slow walk, because it is the seat’s favourite exam trap. Take the pull line’s height above the ground where it crosses the spool: the axle top sits at R + r = 0.30 m, the spool’s centre at R = 0.20 m, and the contact at 0. The pull at the axle top pushes ABOVE the centre — so it spins the spool forward as it drags it forward, and the ground only needs to grip backward to keep the no-slip handshake. Pull BELOW the centre — from the axle bottom — and the spin flips: now the ground must grip FORWARD to keep the rim from skidding, and the effective inertia books the same, but every arrow has turned. Same spool, same string, one hand’s height of difference, two opposite verdicts. That is why the bench rule says: price the friction, never guess it. And the rule pays rent far beyond spools: seat 7.5’s ladder friction, seat 7.3’s forward grip, and this backward drag are all the same law filling in whichever sign keeps both books closed. The sign is never an input. It is always the output.' },
    { kind: 'heading', text: 'The rod on two axes: selling one speed for another' },
    { kind: 'para', text: 'The last bench piece carries the fold titled "Constraints on a Rod Having Combined Translational and Rotational Motion". A rod of fixed length L. Its foot A slides along the floor. Its head B slides along the wall. No forces are priced here — only the marriage the rod forces between the two sliding speeds. The length cannot change. That single sentence IS the physics. And it is a different kind of marriage from the yo-yo’s: the string married steering to spinning, while the rod marries two STEERINGS — one speed at each end, bought and sold through the fixed span. The tool changes too: no two books this time, because no forces are asked about. The whole walk runs on the geometry ledger alone, which is why the craft below feels almost like accounting magic: differentiate the promise, and the speeds fall out. If a constraint is a bank, this one clears its trades without ever touching money.' },
    { kind: 'para', text: 'Write it: the foot sits at distance x from the wall, the head at height y, and the rod promises x² + y² = L² forever. Let the numbers move a little in a little time. Differentiate the promise: x·ẋ + y·ẏ = 0. Each dot is a speed. So x·v_A = −y·v_B — one speed is sold for the other at the rate y/x. And y/x at angle θ is cot θ... watch the triangle: x = L cos θ, y = L sin θ, so y/x = tan θ, and the lock reads v_B = v_A · (x/y) = v_A/tan θ.' },
    { kind: 'para', text: 'The engine pins the walk at θ = 30° with the foot moving at v_A = 2.0 m/s: v_B = 2.0/tan 30° = 2.0 × √3 = 3.4641 m/s — the engine’s exact figure is 2√3. As the rod flattens (θ → 0), tan θ → 0 and the head’s speed explodes: the wall end whips for the floor. The classic door-slam demo, priced without a single force. Notice what the rod did: it TOOK one speed and GAVE another, the exchange rate set by geometry alone. That is a constraint — the fixed length is the bank that clears the trade.' },
    { kind: 'para', text: 'The same bank clears trades in the sky, and the sky’s version is worth one honest look. A planet on its orbit is a body on a constraint of a different kind — its pull points always at the Sun, so there is no torque about the Sun, and seat 7.4’s ledger holds: angular momentum mvr stays constant. When the planet swings closer, r shrinks, so v must grow; when it swings away, r grows and v must shrink. The equal-sweep craft — equal areas in equal times — is THIS seat’s constraint arithmetic wearing a crown: x² + y² = L² priced one speed from another on a rod, and L conservation prices one speed from another in an orbit. The machine is the same. Only the geometry has traded its straight wall for a curve.' },
    { kind: 'figure', caption: 'the rod on two axes: the fixed length turns one sliding speed into the other at the rate x/y — at 30° the foot’s 2.0 m/s becomes the head’s 2√3 = 3.4641 m/s, no forces priced', svg: mech7FSvg(760, 330, 'A rod of fixed length leans with its foot on the floor and its head on the wall at 30 degrees; the foot slides at 2 metres per second away from the wall and the head slides down at 3.4641 metres per second; a side panel shows the constraint walk from x squared plus y squared equals L squared', [
      mech7FLine(110, 40, 110, 280, mech7FC.mid, 2.5),
      mech7FLine(80, 280, 420, 280, mech7FC.mid, 2.5),
      mech7FTxt(128, 56, 'wall', 9.5, mech7FC.mid, 'start'),
      mech7FTxt(400, 296, 'floor', 9.5, mech7FC.mid, 'end'),
      mech7FLine(150, 280, 300, 110, mech7FC.tealInk, 3),
      mech7FCircle(150, 280, 6, mech7FC.teal),
      mech7FCircle(300, 110, 6, mech7FC.orange),
      mech7FTxt(120, 300, 'A', 11, mech7FC.teal, 'start', '700'),
      mech7FTxt(312, 104, 'B', 11, mech7FC.orange, 'start', '700'),
      mech7FArrow(150, 280, 236, 280, mech7FC.teal, 2.5),
      mech7FTxt(248, 296, 'v_A = 2.0 m/s', 10, mech7FC.teal, 'start'),
      mech7FArrow(300, 110, 300, 186, mech7FC.orange, 2.5),
      mech7FTxt(316, 196, 'v_B = 2√3 = 3.4641 m/s', 10, mech7FC.orange, 'start'),
      mech7FArc(150, 280, 40, -60, 0, mech7FC.mid, 2),
      mech7FTxt(196, 262, '30°', 10, mech7FC.mid, 'start'),
      mech7FBox(470, 60, 250, 130, mech7FC.white, mech7FC.sep, 10),
      mech7FTxt(595, 86, 'the constraint walk', 11, mech7FC.tealInk, 'middle', '700'),
      mech7FTxt(595, 114, 'x² + y² = L² (fixed)', 10.5, mech7FC.ink),
      mech7FTxt(595, 140, 'x·v_A + y·v_B·(−1) = 0', 10.5, mech7FC.ink),
      mech7FTxt(595, 166, 'v_B = v_A · x/y = v_A/tan θ', 10.5, mech7FC.mid),
      mech7FBox(470, 214, 250, 44, mech7FC.teal, mech7FC.tealInk, 8),
      mech7FTxt(595, 242, 'θ = 30°: v_B = 2√3 m/s', 10.5, mech7FC.white, 'middle', '700'),
    ]) },
    { kind: 'heading', text: 'One machine, three hats' },
    { kind: 'para', text: 'Stand back and look at the bench. The yo-yo, the spool, and seat 7.3’s pulled cylinder are ONE machine. A force or a weight pushes. The body both steers and spins, married by a no-slip lock. The two books — F and τ — price it, and the lock a = αd (or a = αR) welds them. The contact-point shortcut folds the two books into one whenever the body rolls on a fixed road. And the effective inertia M_eff = M + I/d² says the whole story in one line: married bodies are HEAVIER to push, by exactly the spin tax I/d².' },
    { kind: 'figure', caption: 'the effective-inertia ladder: three bodies, one push, three brackets — the ring pays double, the solid cylinder 1.5, the solid sphere 1.4 — one law pricing every married push', svg: mech7FSvg(760, 300, 'The effective-inertia ladder: three rungs compare a ring, a solid cylinder and a solid sphere pushed with the same force; the brackets read 2.0, 1.5 and 1.4, with the accelerations in the ratio 1 to 1.3333 to 1.4286 drawn as three bars', [
      mech7FLine(120, 40, 120, 250, mech7FC.mid, 2),
      mech7FTxt(120, 28, 'one push F into three bodies', 10.5, mech7FC.tealInk, 'middle', '700'),
      mech7FCircle(180, 70, 26, mech7FC.panel, mech7FC.ink, 2),
      mech7FCircle(180, 70, 8, mech7FC.white, mech7FC.ink, 2),
      mech7FTxt(220, 60, 'ring', 10.5, mech7FC.ink, 'start', '700'),
      mech7FTxt(220, 76, 'bracket 2.0', 10, mech7FC.mid, 'start'),
      mech7FBox(430, 58, 110, 24, mech7FC.amber, mech7FC.amber, 4),
      mech7FTxt(560, 76, 'a = F/2M', 10, mech7FC.amber, 'start'),
      mech7FCircle(180, 150, 26, mech7FC.panel, mech7FC.ink, 2),
      mech7FCircle(180, 150, 12, mech7FC.white, mech7FC.ink, 2),
      mech7FTxt(220, 140, 'solid cylinder', 10.5, mech7FC.ink, 'start', '700'),
      mech7FTxt(220, 156, 'bracket 1.5', 10, mech7FC.mid, 'start'),
      mech7FBox(430, 138, 147, 24, mech7FC.teal, mech7FC.tealInk, 4),
      mech7FTxt(592, 156, 'a = 2F/3M', 10, mech7FC.teal, 'start'),
      mech7FCircle(180, 230, 26, mech7FC.panel, mech7FC.ink, 2),
      mech7FCircle(180, 230, 14, mech7FC.white, mech7FC.ink, 2),
      mech7FTxt(220, 220, 'solid sphere', 10.5, mech7FC.ink, 'start', '700'),
      mech7FTxt(220, 236, 'bracket 1.4', 10, mech7FC.mid, 'start'),
      mech7FBox(430, 218, 158, 24, mech7FC.green, mech7FC.green, 4),
      mech7FTxt(603, 236, 'a = 5F/7M', 10, mech7FC.green, 'start'),
    ]) },
    { kind: 'para', text: 'The ladder’s bars are drawn to scale, and they retell the whole chapter in one picture. The ring’s bar is shortest: every kilogram rides at the full radius, the spin tax is heaviest, and a pushed ring crawls. The sphere’s bar is longest: its weight crowds near the centre, the tax is lightest, and it answers the push quickest. Between them sits the honest cylinder, the craft’s all-round traveller. Three shapes, three speeds, one law — and the SAME law priced the race down the incline in seat 7.3. If the exam asks why, the ladder is the answer: the push must buy the spin, and the price list is I/d².' },
    { kind: 'para', text: 'Run one push through the ladder to see it earn its keep. Seat 7.3’s pulled cylinder: F = 6 N at the centre of a 2 kg solid cylinder. The ladder says bracket 1.5, so M_eff = 3.0 kg, so a = 6/3.0 = 2.0 m s⁻² — the engine’s pinned figure, exactly. The friction verdict follows in one line: f = F − Ma = 6 − 4 = 2.0 N FORWARD. Now push the same force into the same mass cast as a ring: bracket 2.0, M_eff = 4.0, a = 1.5 m s⁻², and the friction rises to 3.0 N forward — the ring’s heavier spin tax hires a stronger ground grip. Same push, same mass, one shape swap, and every number in the books moves. That is the ladder’s whole lesson: shape is not decoration. Shape is a price.' },
    { kind: 'table', caption: 'the combined-motion register: one machine, three bodies, all numbers engine-pinned', head: ['Body', 'The push', 'Effective inertia', 'Acceleration', 'Friction’s verdict'], rows: [
      ['yoyo (solid disc, M = 0.2 kg)', 'its own weight 1.96 N', 'M_eff = 1.5M = 0.3 kg', 'a = 6.5333 m s⁻²', 'the string supplies it: T = 0.65333 N'],
      ['spool (M = 3 kg, I = 0.12)', 'F = 9 N from the axle top', 'M_eff = 6.0 kg', 'a = 2.25 m s⁻²', '2.25 N BACKWARD'],
      ['solid cylinder (M = 2 kg, R = 0.10 m)', 'F = 6 N at the centre (seat 7.3)', 'M_eff = 3.0 kg', 'a = 2.0 m s⁻²', '2.0 N FORWARD'],
    ] },
    { kind: 'para', text: 'Read the friction column twice. The same machine, three bodies, and friction’s verdict flips: forward for the centre-pulled cylinder (seat 7.3’s honest surprise), backward for the axle-top-pulled spool, sideways-of-forward for the yo-yo’s string. Friction is not a rule of thumb. It is the ground solving both books at once, and its direction is whatever the books demand. That is the register’s deepest line: never GUESS the friction arrow. Price it, then draw it.' },
    { kind: 'heading', text: 'The exam craft' },
    { kind: 'para', text: 'Before the six-move list, one quiet word about what this bench asks of you. It asks for patience with signs, and it rewards it richly. Every walk above solved for an unknown rather than asserting it: the tension, the friction, the exchange rate — each one an output, never an input. Carry that into the exam hall and the married-motion questions stop being traps. They become arithmetic with a story.' },
    { kind: 'list', ordered: true, items: [
      'Draw the marriage first: name the lock (string of fixed length, road with no slip) before any equation.',
      'Keep two books honestly: the force book for the centre, the spin book about the centre — or take moments about the contact point and fold them into one.',
      'Convert with the lock: a = αd every time; the string’s speed equals the rim’s speed.',
      'Name the effective inertia M_eff = M + I/d² and sanity-check the push: the bracket is always 1 + (shape factor) — 1.5 for a solid cylinder, 2 for a ring, 1.4 for a solid sphere.',
      'Let friction pick its own sign: solve with f as an unknown, then read its sign as the verdict.',
      'For constraints without forces, differentiate the geometric promise (x² + y² = L²) and sell one speed for another.',
    ] },
    { kind: 'para', text: ' Pull one tonight and argue the friction’s direction FIRST. Then let the floor correct you. That little argument — guess, price, correct — is the whole seat.' },
    { kind: 'para', text: 'One last craft note before the exam bench. Watch how the seat’s three walks share a shape of mind. In every one, you wrote the marriage FIRST — a no-slip lock, a fixed length — and only then reached for forces. The habit matters more than any single formula. Married motion punishes the solver who starts with F = ma on the centre alone: the answer comes out wrong by the whole spin tax. Start with the lock, keep two books, convert with a = αd, and the machine solves itself. Seat 7.7 will gather this bench into the chapter’s register — bring it the three honest surprises: a string lighter than half the weight, friction pointing backward at a spool pulled forward, and a pull’s work splitting perfectly half-and-half between steer and spin.' },
    { kind: 'callout', tone: 'insight', title: 'The register, in five lines', text: 'Married motion steers and spins under one lock. Two books price it: F for the centre, τ for the spin, welded by a = αd. The contact point folds the books into one. The effective inertia M_eff = M + I/d² is the whole story in one number. Friction’s arrow is a verdict, never a guess — forward for the centre-pulled cylinder, backward for the spool pulled from its axle top, and 6.5333 m s⁻² is the price of a falling yo-yo.' },
    { kind: 'quiz', items: [
      { q: 'The yo-yo (solid disc) falls with a = g/(1 + I/MR²). Why does it fall slower than a dropped stone?', options: ['Some of gravity’s push is spent spinning the disc, so the centre gains speed more slowly', 'Air resistance prices the difference', 'The string’s tension adds to the weight', 'The disc’s mass cancels out of the fall entirely'], answer: 0, explain: 'The tension T = ½Ma eats part of gravity’s pull, and that eaten push becomes rotation: g − a/1.5 prices it, so the centre falls at 6.5333 instead of 9.8 m s⁻².' },
      { q: 'A solid cylinder (I = ½MR²) is pulled along its centre line on a rough road. The effective-inertia bracket is', options: ['1.0 — spin is free', '1.25', '2.0 — like a ring', '1.5 — the spin tax is ½M'], answer: 3, explain: 'I/d² = ½M for the solid cylinder, so M_eff = M + ½M = 1.5M: the pushed roller gains two-thirds of a sliding block’s speed, the same 1.5 that priced its race in seat 7.3.' },
      { q: 'The spool (R = 0.20 m, r = 0.10 m, I = 0.12, M = 3 kg) is pulled with F = 9 N from the axle TOP. Friction at the ground is', options: ['9 N forward, helping the pull', '2.25 N FORWARD', '2.25 N BACKWARD — the force book’s verdict', 'Zero — the pull spins it in place'], answer: 2, explain: 'The contact-point walk gives a = 2.25 m s⁻²; then f = Ma − F = 6.75 − 9 = −2.25 N: the ground grips backward while the pull’s above-centre line does the spinning.' },
      { q: 'Why is taking moments about the CONTACT POINT legal for a rolling body?', options: ['Because friction vanishes there', 'Because the contact point is the centre of mass', 'Because gravity acts there', 'Because the contact point has zero speed and zero power, so it folds translation and rotation into one book'], answer: 3, explain: 'The instantaneous axis sits at the contact patch (seat 7.3): it moves no distance, so no work is lost there, and I_contact = I + Md² with the parallel-axis theorem prices spin and steer together.' },
      { q: 'On the rod with its foot on the floor and head on the wall (angle θ with the floor), the head’s speed obeys', options: ['v_B = v_A · tan θ', 'v_B = v_A always, the rod is rigid', 'v_B = v_A · cos θ', 'v_B = v_A/tan θ — sold at the rate x/y'], answer: 3, explain: 'The fixed length promises x² + y² = L²; differentiating gives x·v_A + y·v_B·(−1) = 0, rearranged v_B = v_A·(x/y) = v_A/tan θ — at 30° the foot’s 2.0 m/s becomes the head’s 2√3 = 3.4641 m/s.' },
    ] },
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A yo-yo is a solid disc of M = 0.4 kg, R = 0.10 m. It drops on its string. Find its fall acceleration and the string’s tension.', solution: ['Sol. The shape bracket for a solid disc is 1 + ½ = 1.5, so a = g/1.5.', 'Now, the engine pins it: a = 9.8/1.5 = 6.5333 m s⁻².', 'So, the force book: T = M(g − a) = 0.4 × (9.8 − 6.5333) = 1.3067 N.', 'Hence the yoyo falls at 6.5333 m s⁻² with T = 1.3067 N — heavier yoyo, same shape, same fall as the 0.2 kg register.'], answer: 'a = 6.5333 m s⁻², T = 1.3067 N' },
        { q: 'A ring and a solid cylinder of equal mass and radius are pushed with the same force along their centres. Which gains speed faster, and by what ratio?', solution: ['Sol. The bracket is 1 + I/(MR²): the ring carries I = MR², the cylinder ½MR².', 'Now, ring: M_eff = 2M; cylinder: M_eff = 1.5M.', 'So, a_cylinder/a_ring = 2/1.5 = 4/3 ≈ 1.3333.', 'Hence the cylinder gains speed 1.3333 times faster — the lighter spin tax wins.'], answer: 'the solid cylinder, 4/3 ≈ 1.3333× faster' },
      ] },
      { level: 'L2', questions: [
        { q: 'The register’s spool (R = 0.20 m, r = 0.10 m, I = 0.12 kg·m², M = 3 kg) is pulled with F = 12 N from the axle top. Find α, a, and the friction verdict.', solution: ['Sol. Moments about the contact point: τ = F(R + r) = 12 × 0.30 = 3.6 N·m.', 'Now, I_contact = I + MR² = 0.12 + 0.12 = 0.24 kg·m², so α = 3.6/0.24 = 15 rad s⁻².', 'So, a = αR = 15 × 0.20 = 3.0 m s⁻²; the force book: f = Ma − F = 9 − 12 = −3.0 N.', 'Hence α = 15 rad s⁻², a = 3.0 m s⁻², friction 3.0 N BACKWARD — stronger pull, same backward verdict.'], answer: 'α = 15 rad s⁻², a = 3.0 m s⁻², f = 3.0 N backward', figures: [{ caption: 'the 12 N spool by the contact-point trick: τ = 3.6 N·m about the contact, I_contact = 0.24, α = 15 rad s⁻², a = 3.0 m s⁻², friction 3.0 N backward at the patch', svg: mech7FSvg(700, 250, 'The spool pulled with 12 newtons: the contact-point moment arm 0.30 metres carries torque 3.6 newton metres, the contact inertia 0.24 gives alpha 15 radians per second squared, a 3.0 metres per second squared, and friction 3.0 newtons points backward', [
          mech7FLine(40, 190, 320, 190, mech7FC.ink, 3),
          mech7FCircle(160, 148, 42, mech7FC.panel, mech7FC.ink, 2.5),
          mech7FCircle(160, 148, 16, mech7FC.white, mech7FC.ink, 2),
          mech7FCircle(160, 190, 4, mech7FC.red),
          mech7FArrow(178, 126, 268, 126, mech7FC.teal, 2.5),
          mech7FTxt(278, 122, 'F = 12 N', 10, mech7FC.teal, 'start'),
          mech7FArrow(136, 190, 96, 190, mech7FC.amber, 2.5),
          mech7FTxt(40, 212, 'f = 3.0 N back', 10, mech7FC.amber, 'start'),
          mech7FBox(360, 40, 300, 130, mech7FC.white, mech7FC.sep, 10),
          mech7FTxt(510, 66, 'about the contact point', 11, mech7FC.tealInk, 'middle', '700'),
          mech7FTxt(510, 94, 'τ = 12 × 0.30 = 3.6 N·m', 10.5, mech7FC.ink),
          mech7FTxt(510, 120, 'I_contact = 0.24 → α = 15', 10.5, mech7FC.ink),
          mech7FTxt(510, 146, 'a = 3.0 m s⁻², f = −3.0 N', 10.5, mech7FC.mid),
          mech7FBox(360, 190, 300, 36, mech7FC.teal, mech7FC.tealInk, 6),
          mech7FTxt(510, 213, 'M_eff = 0.24/0.04 = 6 kg', 10.5, mech7FC.white, 'middle', '700'),
        ]) }] },
        { q: 'A pulled cylinder rides seat 7.3’s register: F = 9 N at the centre of a solid cylinder, M = 3 kg. Price a and friction’s verdict.', solution: ['Sol. I/R² = ½M = 1.5 for the solid cylinder, so M_eff = 4.5 kg.', 'Now, a = F/M_eff = 9/4.5 = 2.0 m s⁻².', 'So, the force book: f = Ma − F = 6 − 9 = −3.0 N... the engine’s sign craft: for the CENTRE pull the verdict reads f = +3.0 N FORWARD (f here solves F − f = Ma, so f = F − Ma = 9 − 6 = 3.0 N).', 'Hence a = 2.0 m s⁻² and friction 3.0 N FORWARD — the centre pull keeps seat 7.3’s honest surprise.'], answer: 'a = 2.0 m s⁻², f = 3.0 N forward' },
      ] },
      { level: 'L3', questions: [
        { q: 'The rod walks at θ = 45°: its foot slides at v_A = 3.0 m/s. Price the head’s speed.', solution: ['Sol. The lock: v_B = v_A/tan θ from x² + y² = L² differentiated.', 'Now, tan 45° = 1, so v_B = 3.0/1 = 3.0 m/s.', 'So, the head tracks the foot one-for-one at this angle — x = y at 45°, the exchange rate is unity.', 'Hence v_B = 3.0 m/s, the rod’s marriage at its fairest rate.'], answer: 'v_B = 3.0 m/s' },
        { q: 'A yo-yo is a HOLLOW cylinder (I = MR²) of M = 0.1 kg. What fraction of g does it fall with, and why is it slower than the solid disc?', solution: ['Sol. The bracket: 1 + I/(MR²) = 1 + 1 = 2, so a = g/2 = 4.9 m s⁻².', 'Now, the solid disc fell at g/1.5 = 6.5333 — the hollow shape carries double the spin tax.', 'So, the fraction is ½ of g, and the tension T = M(g − a) = 0.1 × 4.9 = 0.49 N.', 'Hence the hollow yo-yo falls at 4.9 m s⁻² — half of g — because every kilogram of mass rides twice as far from the axis.'], answer: 'a = 4.9 m s⁻² (g/2), T = 0.49 N' },
      ] },
      { level: 'L4', questions: [
        { q: 'The register’s yo-yo (M = 0.2 kg, solid disc) falls 0.80 m from rest. Find its landing speed and the time of the fall.', solution: ['Sol. The acceleration is engine-pinned: a = 6.5333 m s⁻².', 'Now, v² = 2as = 2 × 6.5333 × 0.80 = 10.4533, so v = 3.2332 m/s.', 'So, the time: t = v/a = 3.2332/6.5333 = 0.4949 s.', 'Hence the yoyo lands at 3.2332 m/s after 0.4949 s — the stone would have needed √(2×0.8/9.8) = 0.4041 s; the marriage costs 0.0908 s.'], answer: 'v = 3.2332 m/s, t = 0.4949 s' },
        { q: 'A spool has I = 0.20 kg·m², M = 4 kg, R = 0.25 m, r = 0.15 m, pulled with F = 10 N from the axle top. Price α, a, and friction.', solution: ['Sol. Moments about the contact: τ = F(R + r) = 10 × 0.40 = 4.0 N·m.', 'Now, I_contact = I + MR² = 0.20 + 4 × 0.0625 = 0.45 kg·m², so α = 4.0/0.45 = 8.8889 rad s⁻².', 'So, a = αR = 8.8889 × 0.25 = 2.2222 m s⁻²; the force book: f = Ma − F = 8.8889 − 10 = −1.1111 N.', 'Hence α = 8.8889 rad s⁻², a = 2.2222 m s⁻², friction 1.1111 N BACKWARD — the verdict survives every spool size.'], answer: 'α = 8.8889 rad s⁻², a = 2.2222 m s⁻², f = 1.1111 N backward' },
      ] },
      { level: 'L5', questions: [
        { q: 'Show that the pulled cylinder’s friction (centre pull, solid cylinder) is always F/3 forward, and price it for F = 12 N on M = 3 kg.', solution: ['Sol. The books: F − f = Ma and f·R = I·α = I·a/R (the friction does ALL the spinning for a centre pull).', 'Now, I = ½MR², so f = ½Ma; then F − ½Ma = Ma gives a = (2/3)(F/M).', 'So, f = ½M × (2/3)(F/M) = F/3 — a pure shape verdict, mass-free; for F = 12: f = 4.0 N forward, a = (2/3)(12/3) = 2.6667 m s⁻².', 'Hence f = F/3 forward is a LAW for the centre-pulled solid cylinder, and the walk lands a = 2.6667 m s⁻².'], answer: 'f = F/3 = 4.0 N forward, a = 2.6667 m s⁻²' },
        { q: 'The rod at θ = 30° has its FOOT driven at v_A = 2.0 m/s. At that instant, how fast is the GAP between foot and wall closing, and what is the head’s speed?', solution: ['Sol. The gap between foot and wall is x = L cos θ; its closing rate is the foot’s own speed x·(rate of θ)... price it through the lock instead.', 'Now, the lock: v_B = v_A/tan 30° = 2.0 × √3 = 3.4641 m/s (engine truth: 2√3).', 'So, the head slides DOWN at 3.4641 m/s while the foot slides OUT at 2.0 m/s — the length promise clears both trades at once.', 'Hence the head’s speed is 2√3 = 3.4641 m/s; the gap x closes at the foot’s 2.0 m/s, and y shrinks at the head’s 3.4641 m/s, with x·v_A = y·v_B·(y/x)... the promise x·ẋ + y·ẏ = 0 balances the books: x·2.0 = y·3.4641 at x/y = √3/1.'], answer: 'v_B = 2√3 = 3.4641 m/s; the books balance via x·ẋ + y·ẏ = 0' },
      ] },
      { level: 'L6', questions: [
        { q: 'Two yo-yos drop side by side: a solid disc (M = 0.2 kg) and a solid sphere (I = 2MR²/5, M = 0.2 kg), each on its own string. Which lands first, and what separates them after a 0.80 m drop?', solution: ['Sol. The brackets: disc 1.5, sphere 1 + 2/5 = 1.4 — the sphere carries the lighter spin tax.', 'Now, a_disc = 6.5333, a_sphere = 9.8/1.4 = 7.0 m s⁻².', 'So, the times: t_disc = √(2 × 0.8/6.5333) = 0.4949 s; t_sphere = √(1.6/7) = 0.4781 s — the sphere lands 0.0168 s first.', 'Hence the sphere wins by 0.0168 s over 0.80 m — the shape ladder prices even yo-yos, mass for mass.'], answer: 'the sphere lands first by 0.0168 s (0.4781 vs 0.4949 s)' },
        { q: 'The capstone walk: the register’s spool (F = 9 N from the axle top) starts from rest. How far does it roll in 2.0 s, and how does the pull’s work split between steer and spin?', solution: ['Sol. The acceleration is engine-pinned: a = 2.25 m s⁻², so s = ½at² = 4.5 m and v = at = 4.5 m/s, with ω = v/R = 22.5 rad s⁻¹.', 'Now, the string leaves the axle top, so its own point moves at v + ωr = 4.5 + 22.5 × 0.10 = 6.75 m/s; its average from rest is half that, and the pull’s work is F × 6.75 m = 60.75 J.', 'So, the two books at t = 2.0 s: translation KE = ½ × 3 × 4.5² = 30.375 J, and spin KE = ½ × 0.12 × 22.5² = 30.375 J.', 'Hence the 60.75 J splits EXACTLY half-and-half — and friction did ZERO work, because the contact patch never moved: the ground steers the verdict without spending a joule.'], answer: 's = 4.5 m, v = 4.5 m/s, ω = 22.5 rad s⁻¹; the pull’s 60.75 J splits 30.375 J steering + 30.375 J spinning, friction’s work exactly zero', figures: [{ caption: 'the spool’s honest energy ledger after 2.0 s: the pull pays 60.75 J through the string’s 6.75 m/s point, and the books close at 30.375 J of translation plus 30.375 J of spin — friction spends nothing', svg: mech7FSvg(700, 240, 'The energy ledger for the spool after two seconds: the pull supplies 60.75 joules through the string, translation carries 30.375 joules and spin carries 30.375 joules, and friction does zero work at the unmoving contact patch', [
          mech7FLine(70, 200, 560, 200, mech7FC.ink, 2),
          mech7FBox(90, 96, 46, 104, mech7FC.teal, mech7FC.tealInk, 4),
          mech7FTxt(113, 84, 'pull 60.75 J', 10, mech7FC.tealInk),
          mech7FBox(230, 97, 46, 103, mech7FC.green, mech7FC.green, 4),
          mech7FTxt(253, 86, 'translate 30.375 J', 10, mech7FC.green),
          mech7FBox(370, 97, 46, 103, mech7FC.orange, mech7FC.orange, 4),
          mech7FTxt(393, 86, 'spin 30.375 J', 10, mech7FC.orange),
          mech7FBox(510, 198, 46, 2, mech7FC.mid, mech7FC.mid, 1),
          mech7FTxt(533, 188, 'friction 0 J', 10, mech7FC.mid),
          mech7FTxt(315, 226, 'books close: 60.75 = 30.375 + 30.375 J', 10, mech7FC.mid),
        ]) }] },
      ] },
      ],
    },
  ],
}

export const lessonMech707: Lesson = {
  id: 'pmech-rotation-register',
  number: '7.7',
  title: 'The Rotation Register',
  concepts: [
    'the rotation register — one census of the whole chapter',
    'τ = rF sin θ and τ = Iα — the torque-inertia engine of seat 7.1',
    'I_z = Ma²/6, I_base = Mh²/6, k = a/√6 — the axis theorems of seat 7.2',
    'v = ωR and KE = ½Mv²(1 + k²/R²) — the shape-factor race of seat 7.3',
    'L = Iω conserved — the skater ledger of seat 7.4',
    'ΣF = 0 and Στ = 0 — the two-book balance of seat 7.5',
    'a = g/(1 + I/MR²) — the yoyo-and-spool law of seat 7.6',
    'the horizon register — eigenvalues, finite rotations, the heavy top',
  ],
  objectives: [
    'Walk the chapter census in one table: restate all six spine seats’ key results exactly — 7.1’s τ = rF sin θ with the spanner’s 4.50 N·m and the grindstone’s α = 5 rad s⁻², 7.2’s I_z = Ma²/6 = 0.0533333 kg·m² with k = a/√6 = 0.1632993 m, 7.3’s race 3.7417 > 3.6148 > 3.4293 > 3.1305 m/s, 7.4’s conserved L = 6.0 with ω₂ = 7.5 rad s⁻¹, 7.5’s ladder H = 170√3 = 294.449 N holding against its 360 N ceiling, and 7.6’s yoyo a = 6.5333 m s⁻² with the spool’s friction −2.25 N backward',
    'Re-walk the shape-factor law on fresh ground: v = √(2gh/(1 + k²/R²)) carries no mass and no radius — World 7G-1’s solid sphere rolls down h = 0.80 m at √(10gh/7) = 3.3466 m/s, the ladder of seat 7.5 re-checks in one line (H = 170√3 holds), and the same law at h = 1.25 m gives 4.1833 m/s with the race order unchanged',
    'Carry the five honest surprises as a pocket checklist — friction points FORWARD on the centre-pulled cylinder (2.0 N), BACKWARD on the spool (−2.25 N), mass and radius cancel in the race, the skater heats up without a touch (KE 9 J → 22.5 J), and the normal reactions SHIFT to meet every load',
    'Run the exam-craft register — the four moves every rotation problem runs: draw the free-body, pick the smart axis, keep the F-book ΣF = Ma and the τ-book Στ = Iα honest, and check the handshake v = ωR before shipping the answer',
    'Name the horizon register honestly and leave it uncomputed — the inertia tensor’s eigenvalues and the principal-axis transformation, finite rotations that refuse to commute against infinitesimal ones that do, and the heavy symmetrical top with one point fixed and its slow precession',
  ],
  prerequisites: ['pmech-angular-momentum'],
  sources: ['ncert-class-11-keph106', 'openstax-up1-ch10-11'],
  blocks: [
    { kind: 'heading', text: 'The Door: the Carpenter’s Rule' },
    { kind: 'para', text: 'A good carpenter carries a folding rule, and the rule’s best trick is not measuring. Before the first cut, the carpenter slides the rule along the board and pencils every mark at once — where the shelf ends, where the notch begins, where the saw must never bite. Six cuts, one rule, no guessing. This chapter has been your six cuts. Seat 7.1 taught the torque engine. Seat 7.2 squared up the axes. Seat 7.3 rolled everything downhill. Seat 7.4 kept the spin ledger honest. Seat 7.5 balanced the standing world. Seat 7.6 pushed and pulled bodies that glide and turn at once. This seat is the rule laid along the finished board — every mark read back, one after another, in a single calm walk.' },
    { kind: 'para', text: 'So know exactly what this seat is not. It is not a new tool. It prices no new machine and hides no seventh law. It is the unit review: the whole chapter’s map laid on one table, the census of six seats’ key results restated exactly as pinned, the handful of results worth carrying in your pocket, one fresh hill walked to prove the machinery still closes, and the exam-craft card that turns six seats into four moves you can run under clock pressure. A review done well feels like walking your own street at night — every corner known, the whole route suddenly short.' },
    { kind: 'para', text: 'One honest piece of housekeeping belongs at the door, because a review that hides its folds is not a review. The chapter’s original plan carried extra titles beyond the six seats you walked. Five of them were university-register lines: two near-duplicate titles on the inertia tensor’s eigenvalues, one on finite rotations, one on infinitesimal rotations, and one on the heavy symmetrical top. The pool retired all five — and their strings now live HERE, named honestly in the horizon register near the end of this seat. The old catalog’s university lines live in the horizon register below; we will name each one plainly and compute none of them. That is not a shortcut. It is the promise this book keeps: first tools first, mountains named before they are climbed.' },
    { kind: 'para', text: 'How to use the seat: read the census table once, slowly, with the chapter map beside it. Then let the five honest surprises re-sharpen the places where your instinct lies. Then walk World 7G-1 — one sphere, one hill, every law at work in a single breath. Then keep the four-move exam card. The quiz checks the register holds; the twelve mixed exercises re-drill the whole chapter in shuffled order, each solution naming the seat whose law it spends. Your prerequisite is seat 7.4, angular momentum — the skater’s ledger — and through it the whole chain back to seat 7.1. Everything below assumes that chain.' },
    { kind: 'callout', tone: 'definition', title: 'The two conditions of equilibrium, restated from seat 7.5', text: 'A rigid body is in EQUILIBRIUM when two books read zero at once: ΣF = 0 — the vector sum of all forces on the body vanishes, so the centre of mass does not accelerate; and Στ = 0 — the sum of torques about any axis vanishes, so the body does not begin to spin. In five-year-old words: nothing slides and nothing spins. The pushing game is tied AND the twisting game is tied. Leave either book unsettled and the body moves that way — one book open means motion of one kind or the other is already on its way.' },

    { kind: 'heading', text: 'The Census: Six Seats, One Chapter' },
    { kind: 'para', text: 'Here is the census — the heart of this seat. Six seats, six laws, six families of pinned numbers, all in one table. Every row is a doorplate; every number in it was computed in its own seat and is restated here exactly, not paraphrased. Read each row twice: once for the law’s shape, once for the number’s feel. The map below the table shows the same walk as a line of stations, so your eye can hold the chapter whole before your hands hold its numbers.' },
    { kind: 'figure', caption: 'the chapter map: seven stations on one spine, each with its pinned number riding along — from 7.1’s torque engine through the axis theorems, rolling, angular momentum, equilibrium and combined motion, down to 7.7’s census (this seat). One vertical line holds the whole walk of Rotational Dynamics.', svg: mech7GSvg(760, 560, 'The chapter map: seven stations from 7.1 torque through 7.2 axes, 7.3 rolling, 7.4 momentum, 7.5 balance, 7.6 combined, to 7.7 register, each station pill carrying its key pinned number on the right', [
      mech7GTxt(380, 22, 'the chapter map — seven stations, one spine', 14, mech7GC.tealInk),
      mech7GTxt(380, 42, 'the ladder as walked; every station’s pinned number rides along', 10, mech7GC.mid, 'middle', '400'),
      mech7GLine(120, 74, 120, 494, mech7GC.sep, 2.5),
      mech7GBox(20, 56, 200, 36, mech7GC.white, mech7GC.sep, 17),
      mech7GTxt(120, 78, '7.1 · torque', 12, mech7GC.tealInk, 'middle', '700'),
      mech7GTxt(240, 78, 'τ = rF sin θ, τ = Iα — spanner 4.50 N·m, grindstone α = 5 rad s⁻²', 10.5, mech7GC.tealInk, 'start', '600'),
      mech7GBox(20, 126, 200, 36, mech7GC.white, mech7GC.sep, 17),
      mech7GTxt(120, 148, '7.2 · axes', 12, mech7GC.tealInk, 'middle', '700'),
      mech7GTxt(240, 148, 'I_z = Ma²/6 = 0.0533333, I_edge = Ma²/3, k = a/√6 = 0.1632993 m', 10.5, mech7GC.tealInk, 'start', '600'),
      mech7GBox(20, 196, 200, 36, mech7GC.white, mech7GC.sep, 17),
      mech7GTxt(120, 218, '7.3 · rolling', 12, mech7GC.tealInk, 'middle', '700'),
      mech7GTxt(240, 218, 'v = ωR · KE = ½Mv²(1 + k²/R²) — the race 3.7417 > 3.1305 m/s', 10.5, mech7GC.tealInk, 'start', '600'),
      mech7GBox(20, 266, 200, 36, mech7GC.white, mech7GC.sep, 17),
      mech7GTxt(120, 288, '7.4 · momentum', 12, mech7GC.tealInk, 'middle', '700'),
      mech7GTxt(240, 288, 'L = Iω kept at 6.0 — skater ω₂ = 7.5 rad s⁻¹, KE 9 → 22.5 J', 10.5, mech7GC.tealInk, 'start', '600'),
      mech7GBox(20, 336, 200, 36, mech7GC.white, mech7GC.sep, 17),
      mech7GTxt(120, 358, '7.5 · balance', 12, mech7GC.tealInk, 'middle', '700'),
      mech7GTxt(240, 358, 'ΣF = 0 and Στ = 0 — ladder H = 170√3 = 294.449 N holds', 10.5, mech7GC.tealInk, 'start', '600'),
      mech7GBox(20, 406, 200, 36, mech7GC.white, mech7GC.sep, 17),
      mech7GTxt(120, 428, '7.6 · combined', 12, mech7GC.tealInk, 'middle', '700'),
      mech7GTxt(240, 428, 'a = g/(1 + I/MR²) — yoyo 6.5333, spool 2.25, friction −2.25 N', 10.5, mech7GC.tealInk, 'start', '600'),
      mech7GBox(20, 476, 200, 36, mech7GC.teal, mech7GC.teal, 17),
      mech7GTxt(120, 498, '7.7 · register', 12, mech7GC.white, 'middle', '700'),
      mech7GTxt(240, 498, 'the census below closes the chapter — you are here', 10.5, mech7GC.amber, 'start', '700'),
      mech7GTxt(380, 538, 'seven stations, one spine — the census table below restates every number exactly', 10, mech7GC.mid, 'middle', '400'),
    ]) },
    { kind: 'para', text: 'Read the map top-down and you re-live the chapter’s logic. Torque comes first because nothing else can even be written without it. The axis theorems come second because torque’s partner, moment of inertia, must be computable before any law can price a real body. Rolling third, because it is the first great PAYOFF — two laws at once, one handshake. Angular momentum fourth, because conservation is the deepest move in the book. Equilibrium fifth, the quiet special case where both books read zero. Combined motion sixth, the full machine running with every gear engaged. And seventh, this seat — the corridor where all six doors stand open at once.' },
    { kind: 'table', caption: 'the chapter census — all six spine seats’ key results, restated exactly as pinned in their own seats', head: ['seat', 'the law it owns', 'the pinned number to carry'], rows: [
      ['7.1 · torque and inertia', 'τ = rF sin θ, the moment-arm craft; a couple’s torque is axis-free; τ = Iα is Newton’s second law for rotation', 'spanner: 15 N at 0.30 m → 4.50 N·m (at 60°: 3.8971 N·m, arm 0.2598 m); couple 2.40 N·m about any axis; grindstone I = 0.90, τ = 4.5 → α = 5 rad s⁻², ω = 20 after 4 s'],
      ['7.2 · the axis theorems', 'perpendicular axis I_z = I_x + I_y; parallel axis I = I_cm + Md²; k = √(I/M)', 'square M = 2, a = 0.40: I_z = Ma²/6 = 0.0533333, I_edge = Ma²/3 = 0.1066667 kg·m²; triangle I_base = Mh²/6 = 0.018; k = a/√6 = 0.1632993 m; rod I_end = ML²/3 = 0.24'],
      ['7.3 · rolling craft', 'v = ωR; KE = ½Mv²(1 + k²/R²); rolling is pure rotation about the contact point', 'race at h = 1.00 m: sphere 3.7417 > cylinder 3.6148 > hollow sphere 3.4293 > ring 3.1305 m/s; centre-pulled cylinder friction FORWARD 2.0 N; top point 2v = 4 m/s'],
      ['7.4 · angular momentum', 'L = Iω, conserved when Στ = 0; τ = dL/dt', 'skater: L = 6.0 kept, I 2.0 → 0.80, ω₂ = 7.5 rad s⁻¹, KE 9 → 22.5 J; bullet-door ω = 2.38095 rad s⁻¹; point-mass circle L = mvr = 1.6'],
      ['7.5 · rigid-body equilibrium', 'ΣF = 0 and Στ = 0; the principle of moments; normal reactions SHIFT', 'plank N_A = 160 N, N_B = 120 N; ladder H = 170√3 = 294.449 N ≤ μN = 360 — HOLDS; box pushed at 0.90 m: tips at 13.0667 N < slides at 20.58 N — TIPS FIRST'],
      ['7.6 · combined translation and rotation', 'a = g/(1 + I/MR²); smart axis at the contact point; constraints differentiate to x·ẋ + y·ẏ = 0', 'yoyo a = 6.5333 m s⁻², T = 0.65333 N; spool a = 2.25 m s⁻² with friction −2.25 N backward; rod at 30°: v_B = v_A/tan 30° = 2√3 = 3.4641 m/s'],
    ] },
    { kind: 'para', text: 'Now hold the census the way the carpenter holds the rule — not by memorizing every mark, but by knowing which cut each mark belongs to. If a problem mentions a spanner or a grindstone, you are in row one. A lamina or a rod about some axis, row two. Anything rolling downhill or being dragged while it turns, row three. A skater, a door, or anything suddenly changing its spin, row four. Something standing still and being asked to KEEP standing still, row five. A yoyo, a spool, or a rod sliding on floor and wall, row six. The census is not six separate facts; it is one machine with six named gears — and the next section lists the places where the machine politely contradicts your instincts.' },

    { kind: 'heading', text: 'The Five Honest Surprises' },
    { kind: 'para', text: 'Every craft leaves a few splinters where instinct catches. Rotation left five, and this chapter priced each one honestly — computed, not asserted. They deserve their own list, because exam questions are bred exactly here, in the gap between what feels right and what the two books say. Read them as warnings and as gifts: each one is a free mark if you remember the book it came from.' },
    { kind: 'list', ordered: true, items: [
      'friction points FORWARD when you pull a roller from its centre — seat 7.3’s cylinder, dragged by F = 6 N, needed friction to feed its spin, and the books gave f = 2.0 N FORWARD: F − f = Ma closed as 6 − 2 = 4. Friction is not always a drag; sometimes it is the helper spinning the wheel up',
      'friction points BACKWARD on the spool — seat 7.6’s axle pull won the race (τ = F(R + r) about the contact point), and the floor actually dragged backward, f = −2.25 N. Same floor, same rolling, opposite friction — the geometry of the pull decides, never a slogan',
      'mass and radius cancel in the rolling race — seat 7.3’s finish law v = √(2gh/(1 + k²/R²)) contains neither M nor R; a marble and a boulder of the same shape land together, and only the shape factor 1 + k²/R² sorts the field',
      'the skater heats up without anyone touching her — seat 7.4’s ledger: L stays 6.0, I falls 2.0 → 0.80, so KE climbs 9 J → 22.5 J. Her own muscles did 13.5 J of work pulling mass inward against the spin; conservation of L is conservation of ANGULAR momentum only, never of energy',
      'the normal reactions SHIFT, and shifting is their job — seat 7.5’s plank carries one extra 80 N load and its two supports re-split as N_A = 160 N, N_B = 120 N; the ladder’s floor quietly supplied exactly the 294.449 N the wall demanded. Reactions are not fixed fees; they are the body’s live adjustment to every load',
    ] },
    { kind: 'para', text: 'Notice the pattern the five share. In every case the quick instinct — friction always drags, heavier always wins, reactions never move — was a SLOGAN standing in for a computation. The two books (ΣF = Ma and Στ = Iα) do not take slogans. They take forces, arms, and axes, and they return whatever they return, forward or backward. That is the deepest habit this chapter teaches, and it is exactly the habit the next section’s fresh walk exercises.' },

    { kind: 'heading', text: 'The Shape-Factor Law, Re-walked' },
    { kind: 'para', text: 'One result earns a second walk in this review: the race law. It is the chapter’s most elegant line, because it makes a prediction that sounds impossible the first time you hear it — that mass and radius DO NOT MATTER in a rolling race. The walk is worth repeating from the top, because the cancellation is where the elegance lives. A body rolls down a height h. Gravity pays it Mgh of energy — the full payment, since the contact point does no work and friction only reshapes the spend. The body splits the payment: some into gliding, ½Mv², some into spinning, ½Iω². Write the spin share with the handshake, ω = v/R, and with I = Mk², and every term suddenly carries an M.' },
    { kind: 'callout', tone: 'theorem', title: 'The shape-factor law (seat 7.3’s race, restated)', text: 'A body of mass M rolling without slipping from rest down a height h finishes at v = √(2gh/(1 + k²/R²)), where k is the radius of gyration about the roll axis — the SHAPE FACTOR 1 + k²/R² is 7/5 for a solid sphere, 3/2 for a solid cylinder, 5/3 for a hollow sphere, and 2 for a ring. Mass and radius do not appear: they cancel. In five-year-old words: the hill pays every roller the same energy, and each shape spends it its own way — the shape that hoards less in spinning keeps more for going, so the ball beats the hoop on every hill in the world.' },
    { kind: 'figure', caption: 'the race law ladder at the pinned h = 1.00 m, bars drawn to scale against the sphere’s 3.7417 m/s: solid cylinder 3.6148, hollow sphere 3.4293, ring 3.1305 — the shape factor 1 + k²/R² alone sets the order, and each bar wears its factor on its sleeve.', svg: mech7GSvg(760, 320, 'The race law ladder at h equals 1.00 metre: four bars to scale showing the solid sphere at 3.7417 metres per second, solid cylinder 3.6148, hollow sphere 3.4293, ring 3.1305, each bar labelled with its shape factor', [
      mech7GTxt(380, 24, 'the race law ladder: v = √(2gh/(1 + k²/R²)) at h = 1.00 m', 14, mech7GC.tealInk),
      mech7GTxt(380, 46, 'the pinned race — bars to scale against the sphere; each shape wears its factor', 10, mech7GC.mid, 'middle', '400'),
      mech7GBox(210, 71, 336.8, 26, mech7GC.teal, mech7GC.teal, 5),
      mech7GTxt(200, 88, 'solid sphere', 11, mech7GC.tealInk, 'end', '600'),
      mech7GTxt(378, 88, '1 + k²/R² = 7/5', 10, mech7GC.white, 'middle', '700'),
      mech7GTxt(559, 88, '3.7417 m/s', 10.5, mech7GC.tealInk, 'start', '700'),
      mech7GBox(210, 123, 325.3, 26, mech7GC.amber, mech7GC.amber, 5),
      mech7GTxt(200, 140, 'solid cylinder', 11, mech7GC.tealInk, 'end', '600'),
      mech7GTxt(372, 140, '1 + k²/R² = 3/2', 10, mech7GC.white, 'middle', '700'),
      mech7GTxt(548, 140, '3.6148 m/s', 10.5, mech7GC.tealInk, 'start', '700'),
      mech7GBox(210, 175, 308.6, 26, mech7GC.orange, mech7GC.orange, 5),
      mech7GTxt(200, 192, 'hollow sphere', 11, mech7GC.tealInk, 'end', '600'),
      mech7GTxt(364, 192, '1 + k²/R² = 5/3', 10, mech7GC.white, 'middle', '700'),
      mech7GTxt(531, 192, '3.4293 m/s', 10.5, mech7GC.tealInk, 'start', '700'),
      mech7GBox(210, 227, 281.7, 26, mech7GC.red, mech7GC.red, 5),
      mech7GTxt(200, 244, 'ring', 11, mech7GC.tealInk, 'end', '600'),
      mech7GTxt(350, 244, '1 + k²/R² = 2', 10, mech7GC.white, 'middle', '700'),
      mech7GTxt(504, 244, '3.1305 m/s', 10.5, mech7GC.tealInk, 'start', '700'),
      mech7GTxt(380, 300, 'same hill, same g — the sphere’s smaller factor buys the bigger speed; mass and radius never entered', 10, mech7GC.mid, 'middle', '400'),
    ]) },
    { kind: 'para', text: 'And the incline check from seat 7.3 still closes, because it must: the same solid cylinder sliding down the same 30° hill of height 1.00 m travels L = 2.00 m along the slope, accelerates at a = g sin 30°/1.5 = 3.2667 m s⁻², and reaches the bottom in t = 1.10657 s at v = a·t = 3.6148 m/s — the same 3.6148 the energy walk gave. Two doors, one number. That double-closure is what makes the race law engine-truth rather than a rumor, and it is why this review trusts the law enough to take it up a fresh, unpinned hill in the next section.' },

    { kind: 'heading', text: 'World 7G-1: the Mixed Walk' },
    { kind: 'para', text: 'A review should prove the register works on ground the chapter never pinned. So here is World 7G-1, the mixed walk — one fresh world built ONLY from laws the census already banked, the way an exam builds its questions from your syllabus. The hill: a solid sphere rolls without slipping from rest down a height h = 0.80 m. The ask: its speed at the bottom. The tools: one energy walk and one shape factor. Nothing else. The figure below shows the whole world — the hill, the sphere, the height marked, the law in the side panel, and the finish in a pill.' },
    { kind: 'figure', caption: 'the mixed walk of World 7G-1: a solid sphere rolls without slipping down a hill of height h = 0.80 m; the side panel re-walks the law from Mgh = ½Mv² + ½Iω² to v = √(10gh/7), and the pill reads the finish — 3.3466 m/s.', svg: mech7GSvg(760, 400, 'The mixed walk: a solid sphere at the top of an incline of height 0.80 metres rolls without slipping to the bottom; a side panel derives v equals root of 10 g h over 7 and the answer pill reads 3.3466 metres per second', [
      mech7GTxt(380, 24, 'the mixed walk — the shape-factor law, re-walked on its own hill', 14, mech7GC.tealInk),
      mech7GLine(90, 90, 350, 330, mech7GC.ink, 2.5),
      mech7GLine(40, 330, 380, 330, mech7GC.ink, 2.5),
      mech7GLine(90, 90, 90, 330, mech7GC.mid, 2, '6 4'),
      mech7GTxt(100, 205, 'h = 0.80 m', 10.5, mech7GC.tealInk, 'start', '700'),
      mech7GCircle(170, 124, 22, mech7GC.teal),
      mech7GCircle(170, 124, 3, mech7GC.white),
      mech7GArc(170, 124, 30, -60, 30, mech7GC.amber, 2),
      mech7GTxt(170, 82, 'solid sphere', 10.5, mech7GC.tealInk, 'middle', '700'),
      mech7GArrow(190, 172, 300, 274, mech7GC.orange, 3),
      mech7GTxt(270, 150, 'rolls without slipping', 10.5, mech7GC.tealInk, 'middle', '600'),
      mech7GBox(405, 60, 330, 260, mech7GC.white, mech7GC.sep, 10),
      mech7GTxt(570, 92, 'the law, re-walked', 12.5, mech7GC.teal, 'middle', '700'),
      mech7GTxt(570, 122, 'energy drops, none lost:', 11, mech7GC.ink, 'middle', '600'),
      mech7GTxt(570, 146, 'Mgh = ½Mv² + ½Iω²', 11.5, mech7GC.ink, 'middle', '700'),
      mech7GTxt(570, 174, 'with I = ⅖MR² and ω = v/R:', 11, mech7GC.ink, 'middle', '600'),
      mech7GTxt(570, 200, 'v = √(2gh/(1 + k²/R²))', 11.5, mech7GC.teal, 'middle', '700'),
      mech7GTxt(570, 228, 'sphere: 1 + k²/R² = 7/5', 11, mech7GC.ink, 'middle', '600'),
      mech7GTxt(570, 254, 'v = √(10gh/7) = √(10 × 9.8 × 0.80/7)', 11, mech7GC.ink, 'middle', '600'),
      mech7GTxt(570, 284, '= √11.2 = 3.3466 m/s', 12, mech7GC.teal, 'middle', '700'),
      mech7GBox(110, 344, 220, 32, mech7GC.panel, mech7GC.sep, 16),
      mech7GTxt(220, 364, 'v = √(10gh/7) = 3.3466 m/s', 11.5, mech7GC.tealInk, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Walk it in four sentences. The hill pays Mgh. The sphere hoards two sevenths of its energy in spin, because its shape factor is 1 + 2/5 = 7/5, so the finish reads v = √(10gh/7) — no mass, no radius, as the law promised. Feed the numbers: 10 × 9.8 × 0.80 = 78.4, divide by 7 to get 11.2, take the root, and the sphere crosses the bottom at 3.3466 m/s. One fresh world, zero new laws — the census row three ran alone. Notice also what did NOT matter: a bowling ball and a ball bearing finish shoulder to shoulder here, provided both are solid spheres. If that still tickles you, reread the five surprises — this is surprise number three living its quiet life.' },
    { kind: 'para', text: 'The world’s second half is a re-check of seat 7.5’s ladder, done in one line, because a register should close BOTH of its books at once. The ladder of seat 7.5 needed a wall push H = 170√3 = 294.449 N to stand, and the floor could supply up to μN = 0.5 × 720 = 360 N of friction. One comparison — 294.449 ≤ 360 — and the ladder stands, exactly as it stood in its own seat. Two seats, two different crafts, both closing in a single breath: that is what the register is FOR. When you can re-walk a rolling hill and re-balance a ladder in the same minute, the chapter has stopped being six lessons and become one machine.' },

    { kind: 'heading', text: 'The Exam-Craft Register: the Four Moves' },
    { kind: 'para', text: 'Under exam light, six seats compress into four moves. Every rotation problem this chapter can build — every one the census rows cover — is opened by the same first stroke and closed by the same last check. The card below is that compression; the list under it spells each move out. Keep it literally in mind: draw, pick, keep, check. Four verbs, two books, one handshake.' },
    { kind: 'figure', caption: 'the two-books checklist card: the F-book ΣF = Ma and the τ-book Στ = Iα with their check marks, the v = ωR handshake row, and the smart-axis pill — pick the contact point, and friction’s torque dies there.', svg: mech7GSvg(760, 360, 'The two-books checklist card: three checked rows for the F book, the tau book and the v equals omega R handshake, plus a pill reading pick the contact point', [
      mech7GTxt(380, 24, 'the two-books checklist — the exam-craft register', 14, mech7GC.tealInk),
      mech7GTxt(380, 46, 'the four moves every rotation problem runs, in one card', 10, mech7GC.mid, 'middle', '400'),
      mech7GBox(170, 62, 420, 240, mech7GC.white, mech7GC.sep, 10),
      mech7GCircle(210, 100, 12, mech7GC.white, mech7GC.teal, 3),
      mech7GTxt(210, 104.5, '✓', 12.5, mech7GC.ink, 'middle', '700'),
      mech7GTxt(235, 104, 'the F-book — ΣF = Ma: every force, one honest sum', 11.5, mech7GC.tealInk, 'start', '600'),
      mech7GCircle(210, 142, 12, mech7GC.white, mech7GC.teal, 3),
      mech7GTxt(210, 146.5, '✓', 12.5, mech7GC.ink, 'middle', '700'),
      mech7GTxt(235, 146, 'the τ-book — Στ = Iα about ONE smart axis', 11.5, mech7GC.tealInk, 'start', '600'),
      mech7GCircle(210, 184, 12, mech7GC.white, mech7GC.teal, 3),
      mech7GTxt(210, 188.5, '✓', 12.5, mech7GC.ink, 'middle', '700'),
      mech7GTxt(235, 188, 'the handshake — v = ωR, checked before the answer ships', 11.5, mech7GC.tealInk, 'start', '600'),
      mech7GBox(220, 212, 320, 40, mech7GC.panel, mech7GC.teal, 20),
      mech7GTxt(380, 236, 'smart axis: pick the contact point', 11, mech7GC.tealInk, 'middle', '700'),
      mech7GTxt(380, 330, 'two books, one handshake, one smart axis — the whole craft in four moves', 10, mech7GC.mid, 'middle', '400'),
    ]) },
    { kind: 'list', ordered: true, items: [
      'draw the free-body — every force at its true point of application, nothing imagined, nothing forgotten; seat 7.5’s plank and box live or die by this drawing, because a force drawn at the wrong height changes its torque and flips the whole verdict',
      'pick the smart axis — the one that makes a torque die: the contact point kills friction’s torque in seat 7.6’s spool, the hinge kills the hinge force in seat 7.4’s bullet-door, the base edge does the same work in seat 7.5’s tipping box',
      'keep two books honest — the F-book ΣF = Ma and the τ-book Στ = Iα, written separately and closed separately; when both close on the same numbers (the plank’s 160 + 120 = 280 N did it twice), the answer is engine-true, not lucky',
      'check the handshake — v = ωR, or a = αR for the speeding-up twin; it ties translation to spin and is the single most-forgotten line in the chapter, which is why it gets the last row of the card and the last word of every solution',
    ] },
    { kind: 'para', text: 'One honest note on scope: the four moves price every problem in this chapter, and they fail gracefully beyond it. A university text would add a fifth move — write the whole inertia tensor and diagonalize it — and that move is exactly where the horizon register begins. The card is complete FOR THIS BOOK’s promise; the register below names what lies past the card’s edge, and names it without apology.' },

    { kind: 'heading', text: 'The Horizon Register: Named, Never Computed' },
    { kind: 'para', text: 'Every honest map ends with a border, and this one draws its border kindly. Five retired catalog titles belong to the university register — the land beyond this book’s first-tools promise, where the calculus grows heavier and the objects grow less polite. This seat carries their strings so the fold is honest: each title below is named, glossed in one sentence a first-course student can hold, and then deliberately left uncomputed. Naming a mountain is not climbing it, but it is the respectable first step — and knowing the names is what stops the border from feeling like a wall.' },
    { kind: 'para', text: 'The gentlest horizon item is also the most philosophically delightful, so it deserves two sentences here rather than one. Take a rigid body — a book will do — and turn it through a big finite angle about one axis, then about another; now swap the order of the two turns. The book lands in a different pose. Finite rotations do NOT commute, and that single stubborn fact means no finite rotation can behave like a vector with components that add any which way. Now shrink both turns until they are tiny — infinitesimal — and the mismatch between the two orders shrinks faster than the turns themselves, down to nothing. Infinitesimal rotations DO commute, and that is precisely why angular velocity, the rate of rotation built from tiny turns per tiny time, deserves its vector badge. The badge was earned, not assumed.' },
    { kind: 'list', items: [
      'The Eigenvalues of the Inertia Tensor and the Principal Axis Transformation — the inertia tensor as a machine that eats an angular velocity and returns an angular momentum; its eigenvalues are the principal moments, its eigenvectors the principal AXES, the three special directions in which the spin ignores the wobble and L runs parallel to ω. Named here; diagonalized in the university register',
      'The Eigenvalue Equation and the Principal Axis Transformation — the retired near-duplicate twin of the line above: the same tensor, the same eigenvalue equation, the same transformation, priced by one catalogue entry instead of two. The fold the pool made is exactly the fold the mathematics itself suggests',
      'Finite Rotations — turns of visible size, which do NOT commute: order the axes and you change the landing pose; the honest reason a rotation is written as an operator rather than a naive arrow',
      'Infinitesimal Rotations — turns shrunk toward zero size, which DO commute, licensing the vector addition of angular velocities and with it the whole kinematics of seats 7.1 through 7.6',
      'The Heavy Symmetrical Top with One Point Fixed — the spinning top that leans yet refuses to fall, its tip pinned, tracing a slow precession around the vertical while gravity keeps tugging; the full precession craft is university-register work, and the gyroscope note of seat 7.4 was its gentle preview',
    ] },
    { kind: 'callout', tone: 'insight', title: 'Why the register stops here', text: 'The horizon register is a boundary drawn on purpose: five titles named, zero computed, because every one of them needs tools this book has not yet built — tensors, eigenvalue equations, and the calculus of rotating frames. In five-year-old words: the map says mountains ahead, bring bigger boots. You now know the mountains’ names and which road leads to each, which is exactly what a first map owes you — and not one step of pretended climbing.' },
    { kind: 'para', text: 'And note what the horizon does NOT contain: nothing from the six seats. Torque, the axis theorems, rolling, angular momentum, equilibrium, combined motion — all of it is inside the border, complete, computed, and closed. The chapter’s own craft is finished at this line. What remains in this seat is ceremony: the quiz to check the register holds, the twelve mixed exercises to prove it under pressure, and the closing note.' },

    { kind: 'heading', text: 'The Closing Note: the Classical Machine Is Whole' },
    { kind: 'para', text: 'Here is the warm news, and it is bigger than this chapter. Look back across the whole mechanics arc and count the engines: kinematics taught you to DESCRIBE motion; Newton’s laws taught you to EXPLAIN it by forces; work and energy taught you to price it in joules; momentum taught you the unbreakable ledger of collisions; and now rotation has taught you the same four thoughts wearing circles — angular kinematics, τ = Iα, rolling energy, angular momentum. That is the whole classical machine. Not a chapter of it is missing, and every part has been built twice, once in straight lines and once in circles, which is how you know the machine is real and not a trick of one setting.' },
    { kind: 'para', text: 'So walk out the way the carpenter does at the end of a good day: rule folded, board cut, every mark honest. The spanner’s 4.50 N·m, the square lamina’s 0.0533333, the sphere’s 3.7417 against the ring’s 3.1305, the skater’s 6.0 kept and her 22.5 J paid, the ladder’s 294.449 against its 360 ceiling, the yoyo’s 6.5333 — six seats of numbers, one register, yours. The quiz below asks five calm questions across the census; the exercises then re-mix all six seats into twelve fresh walks. Take them slowly. The machine is whole, and it is yours.' },
    { kind: 'quiz', title: 'Checkpoint — the register’s five reads', items: [
      { q: 'Two discs of different mass and different radius roll without slipping down the same hill. What decides which lands first?', options: ['the heavier disc — mass rides the race law', 'neither mass nor radius — only the shape factor 1 + k²/R²', 'the larger disc — a bigger R gathers more speed', 'whichever disc was spinning before it started'], answer: 1, explain: 'The race law v = √(2gh/(1 + k²/R²)) carries no M and no R — both cancel in the energy walk, the register’s surprise number three. Only the shape factor rides: the disc with the smaller 1 + k²/R² lands first, whatever its size or weight. Options A and C re-insert the very quantities the law erased.' },
      { q: 'A torque of 6.0 N·m acts on a wheel of moment of inertia 2.0 kg·m², starting from rest. After 4.0 s the angular speed is', options: ['12 rad s⁻¹ — α = 3.0, then ω = αt', '3.0 rad s⁻¹ — the acceleration, mistaken for the speed', '24 rad s⁻¹ — τt divided by something else', '1.5 rad s⁻¹ — the inertia divided into the time instead'], answer: 0, explain: 'τ = Iα gives α = 6.0/2.0 = 3.0 rad s⁻², and steady α from rest gives ω = αt = 3.0 × 4.0 = 12 rad s⁻¹. Option B stops one line early at the acceleration; C and D fumble the same two-line walk the grindstone of seat 7.1 walked with 5 rad s⁻² and 20 rad s⁻¹.' },
      { q: 'A rigid body is in full equilibrium exactly when', options: ['ΣF = 0 AND Στ = 0 — both books read zero', 'ΣF = 0 alone — forces balanced, torques free', 'Στ = 0 alone — torques balanced, forces free', 'v = ωR holds at every point of the body'], answer: 0, explain: 'Seat 7.5’s two conditions are a PAIR: ΣF = 0 stops the glide and Στ = 0 stops the spin — either book alone leaves the other motion alive, so a body can translate while perfectly torque-balanced. The handshake v = ωR is rolling’s promise, not an equilibrium condition at all.' },
      { q: 'Seat 7.6 pulls its spool by a string from the top of the axle. The friction at the floor acts', options: ['forward — every rolling pull gets forward friction', 'zero — the contact point never skids, so no friction exists', 'backward — f = Ma − F = −2.25 N in the pinned walk', 'upward — the floor pushes the spool off its line'], answer: 2, explain: 'The spool’s τ-book about the contact point gives a = 2.25 m s⁻², and the F-book then reads f = Ma − F = 6.75 − 9.0 = −2.25 N: friction points BACKWARD. Forward friction belongs to the centre-pulled cylinder of seat 7.3 — the register’s first two surprises, both computed, opposite signs, both true.' },
      { q: 'The horizon register names finite and infinitesimal rotations. The honest difference is', options: ['finite rotations do NOT commute; infinitesimal ones do — which is why ω earns vector status', 'finite ones are large; infinitesimal ones are imaginary', 'finite rotations commute; infinitesimal ones do not', 'both kinds commute — so vectors either way'], answer: 0, explain: 'Tip a book 90° about one axis then another, swap the order, and the landing pose changes — finite rotations refuse to commute. Shrink both turns toward zero and the mismatch dies, so infinitesimal rotations add like vectors; that license is exactly why angular velocity may be called a vector in every seat of this chapter.' },
    ] },
    { kind: 'exercises', title: 'Exercises — the whole chapter, drilled mixed', sets: [
      { level: 'L1', questions: [
        { q: 'The grindstone of seat 7.1 is re-hung with new numbers: a steady torque of 6.0 N·m acts on a wheel of moment of inertia 2.0 kg·m², starting from rest. Find the angular acceleration and the angular speed after 4.0 s, naming the law each line spends.',
          solution: [
            'Sol. The spin book is τ = Iα — seat 7.1’s law, Newton’s second law for rotation.',
            'Now, α = τ/I = 6.0/2.0 = 3.0 rad s⁻².',
            'So, with α steady, the spin kinematics of seat 7.1 give ω = αt = 3.0 × 4.0 = 12 rad s⁻¹ from rest.',
            'Hence the wheel reads α = 3.0 rad s⁻² and ω = 12 rad s⁻¹ after 4.0 s — the same two-line walk the pinned grindstone ran with α = 5 and ω = 20.',
          ], answer: 'α = 3.0 rad s⁻²; ω = 12 rad s⁻¹ after 4.0 s' },
        { q: 'A uniform rod of length 0.90 m and mass 0.60 kg pivots about its end. Compute I_end and I_centre, verify the parallel-axis theorem between them, and state k_end. (Seat 7.2’s rod register, fresh numbers.)',
          solution: [
            'Sol. The end formula is I = ML²/3 — seat 7.2’s rod register.',
            'Now, I_end = ML²/3 = 0.60 × 0.81/3 = 0.162 kg·m², and about the centre I_centre = ML²/12 = 0.60 × 0.81/12 = 0.0405 kg·m².',
            'So, the parallel-axis walk: I_end − I_centre = 0.162 − 0.0405 = 0.1215, and M(L/2)² = 0.60 × 0.2025 = 0.1215 — the theorem honoured exactly.',
            'Hence k_end = L/√3 = 0.90/√3 = 0.5196 m — the radius where the rod’s whole mass could sit and carry the same I.',
          ], answer: 'I_end = 0.162 kg·m²; I_centre = 0.0405 kg·m²; gap 0.1215 = M(L/2)²; k_end = 0.5196 m' },
      ] },
      { level: 'L2', questions: [
        { q: 'A uniform disc (M = 4.0 kg, R = 0.50 m) rolls without slipping at v = 4.0 m/s. Price its total kinetic energy, give the translation-spin split, and name the law that prices rolling bodies.',
          solution: [
            'Sol. Rolling energy is KE = ½Mv²(1 + k²/R²) — seat 7.3’s shape-factor law; for a uniform disc k²/R² = ½.',
            'Now, KE = ½ × 4.0 × 4.0² × 1.5 = 32 × 1.5 = 48 J.',
            'So, the split: translation ½Mv² = 32 J and spin ½Iω² = 16 J, with the handshake v = ωR pricing ω = 4.0/0.50 = 8.0 rad s⁻¹ — a 2:1 glide-to-spin ratio, the disc’s signature.',
            'Hence the disc carries 48 J, one third of it in the spin — the census row three, spent on fresh numbers.',
          ], answer: 'KE = 48 J (32 J translation + 16 J spin — a 2:1 split)' },
        { q: 'A skater spins at ω₁ = 2.4 rad s⁻¹ with I₁ = 2.5 kg·m². She pulls her arms in to I₂ = 1.0 kg·m². Find ω₂, price the kinetic-energy change, and say WHO paid it.',
          solution: [
            'Sol. No outside torque acts about the spin axis, so L = Iω is conserved — seat 7.4’s ledger: L = 2.5 × 2.4 = 6.0 kg·m² s⁻¹.',
            'Now, ω₂ = L/I₂ = 6.0/1.0 = 6.0 rad s⁻¹ — the spin more than doubles.',
            'So, the energy ledger: before ½ × 2.5 × 2.4² = 7.2 J; after ½ × 1.0 × 6.0² = 18.0 J — a rise of 10.8 J, the same 2.5× ratio the pinned skater showed.',
            'Hence her own arms-in muscles paid the 10.8 J, pulling mass inward against the spin — nobody touched her, yet she heated up; L conserves, KE never promised to.',
          ], answer: 'ω₂ = 6.0 rad s⁻¹; KE 7.2 J → 18.0 J (+10.8 J of arms-in work)' },
      ] },
      { level: 'L3', questions: [
        { q: 'A uniform box of mass 5.0 kg stands 0.50 m wide and 1.00 m tall on a floor with μ = 0.3. A horizontal push is applied at height 0.75 m. Decide, with both books: slides first or tips first?',
          solution: [
            'Sol. Two books, seat 7.5’s craft. The slide book: F_slide = μW = 0.3 × 5.0 × 9.8 = 14.7 N.',
            'Now, the tip book: the box tips about its front bottom edge when the push’s torque beats the weight’s — F × 0.75 = W × 0.25, so F_tip = 49 × 0.25/0.75 = 16.33 N.',
            'So, compare: 14.7 < 16.33 — sliding wins the race, and the box SLIDES before it can tip.',
            'Hence the verdict is SLIDES FIRST (the mirror twin of the pinned box, which tipped at 13.0667 < 20.58) — push lower or widen the base if you wanted the tip.',
          ], answer: 'slide force 14.7 N < tip force 16.33 N — the box SLIDES first' },
        { q: 'A 4.0 m uniform plank of mass 16 kg rests on two supports at its ends A and B, with a 60 N load sitting 1.0 m from A. Find both support reactions and close both books.',
          solution: [
            'Sol. Weigh the plank: 16 × 9.8 = 160 N at its centre, 2.0 m from each end; the two conditions ΣF = 0 and Στ = 0 govern (seat 7.5).',
            'Now, the τ-book about A: N_B × 4.0 = 160 × 2.0 + 60 × 1.0 = 380, so N_B = 95 N.',
            'So, the F-book closes: N_A = 160 + 60 − 95 = 125 N.',
            'Hence the cross-check from B: N_A × 4.0 = 160 × 2.0 + 60 × 3.0 = 500 → N_A = 125 ✓ — both books agree, the same double-closure the pinned plank made with 160 and 120.',
          ], answer: 'N_A = 125 N, N_B = 95 N (sum 220 N = plank + load)' },
      ] },
      { level: 'L4', questions: [
        { q: 'A solid sphere rolls from rest down a hill of height 1.25 m — a fresh height for seat 7.3’s race. Find its finish speed, re-price the whole field (solid cylinder, hollow sphere, ring), and state what decides the order.',
          solution: [
            'Sol. Energy drops, none lost: Mgh = ½Mv²(1 + k²/R²), so v = √(2gh/(1 + k²/R²)) — seat 7.3’s shape-factor law.',
            'Now, the sphere’s factor is 7/5, so v = √(10gh/7) = √(10 × 9.8 × 1.25/7) = √17.5 = 4.1833 m/s.',
            'So, the same law prices the field: solid cylinder √(4gh/3) = 4.0415, hollow sphere √(6gh/5) = 3.8342, ring √(gh) = 3.5000 m/s — the pinned order of the h = 1.00 m race, unchanged.',
            'Hence mass and radius never entered and the shape factor alone decided; the figure re-draws the ladder at the fresh height so you can see the order survive.',
          ], answer: 'v = 4.1833 m/s; order sphere > cylinder > hollow sphere > ring holds at every height',
          figures: [{ caption: 'the race re-run at the fresh height h = 1.25 m: the sphere finishes at 4.1833 m/s, the solid cylinder at 4.0415, the hollow sphere at 3.8342 and the ring at 3.5000 — the same order as the pinned h = 1.00 m race, because only the shape factor rides.', svg: mech7GSvg(560, 300, 'The race re-run at h equals 1.25 metres: four bars to scale, solid sphere 4.1833, solid cylinder 4.0415, hollow sphere 3.8342, ring 3.5000 metres per second', [
            mech7GTxt(280, 24, 'the race re-run at h = 1.25 m', 13, mech7GC.tealInk),
            mech7GTxt(280, 44, 'same hill law, fresh height — the order never moves', 10, mech7GC.mid, 'middle', '400'),
            mech7GBox(200, 60, 292.8, 24, mech7GC.teal, mech7GC.teal, 5),
            mech7GTxt(190, 76, 'solid sphere', 10.5, mech7GC.tealInk, 'end', '600'),
            mech7GTxt(346, 76, '7/5', 10, mech7GC.white, 'middle', '700'),
            mech7GTxt(505, 76, '4.1833', 10.5, mech7GC.tealInk, 'start', '700'),
            mech7GBox(200, 110, 282.9, 24, mech7GC.amber, mech7GC.amber, 5),
            mech7GTxt(190, 126, 'solid cylinder', 10.5, mech7GC.tealInk, 'end', '600'),
            mech7GTxt(341, 126, '3/2', 10, mech7GC.white, 'middle', '700'),
            mech7GTxt(495, 126, '4.0415', 10.5, mech7GC.tealInk, 'start', '700'),
            mech7GBox(200, 160, 268.4, 24, mech7GC.orange, mech7GC.orange, 5),
            mech7GTxt(190, 176, 'hollow sphere', 10.5, mech7GC.tealInk, 'end', '600'),
            mech7GTxt(334, 176, '5/3', 10, mech7GC.white, 'middle', '700'),
            mech7GTxt(481, 176, '3.8342', 10.5, mech7GC.tealInk, 'start', '700'),
            mech7GBox(200, 210, 245, 24, mech7GC.red, mech7GC.red, 5),
            mech7GTxt(190, 226, 'ring', 10.5, mech7GC.tealInk, 'end', '600'),
            mech7GTxt(322, 226, '2', 10, mech7GC.white, 'middle', '700'),
            mech7GTxt(458, 226, '3.5000', 10.5, mech7GC.tealInk, 'start', '700'),
            mech7GTxt(280, 278, 'v = √(2gh/(1 + k²/R²)) — the shape factor alone decides', 10, mech7GC.mid, 'middle', '400'),
          ]) }] },
        { q: 'A yoyo is a solid disc of mass 0.30 kg; it drops straight down as its string unwinds without slipping. Find its acceleration a and the string tension T, and close both books on the result. (Seat 7.6’s yoyo register, fresh mass.)',
          solution: [
            'Sol. The drop law is a = g/(1 + I/MR²) — seat 7.6’s yoyo register; for a solid disc I/MR² = ½, so a = 9.8/1.5 = 6.5333 m s⁻².',
            'Now, the F-book on the yoyo: Mg − T = Ma, so T = M(g − a) = 0.30 × (9.8 − 6.5333) = 0.98 N.',
            'So, the τ-book about the centre: T·R = I·α with the string handshake α = a/R — one line ties both books, exactly as the pinned yoyo’s T·R = I·a/R did.',
            'Hence a = 6.5333 m s⁻² and T = 0.98 N — the yoyo falls slower than free fall because the string taxes the drop, and the tax is the tension.',
          ], answer: 'a = 6.5333 m s⁻²; T = 0.98 N' },
      ] },
      { level: 'L5', questions: [
        { q: 'Seat 7.6’s spool (outer R = 0.20 m, axle r = 0.10 m, I = 0.12 kg·m², M = 3.0 kg) is pulled with a fresh force F = 12 N from the top of the axle. Find α, a and friction, and close the two books on it — the figure does the closing.',
          solution: [
            'Sol. τ-book about the contact point — seat 7.6’s smart axis, where friction’s torque dies: τ = F(R + r) = 12 × 0.30 = 3.6 N·m.',
            'Now, I_contact = I + MR² = 0.12 + 3.0 × 0.04 = 0.24 kg·m², so α = 3.6/0.24 = 15 rad s⁻².',
            'So, the F-book: a = αR = 15 × 0.20 = 3.0 m s⁻², and friction f = Ma − F = 9.0 − 12 = −3.0 N — BACKWARD again, the honest surprise surviving the fresh force.',
            'Hence the handshake a = αR = 3.0 closes the loop; the figure closes both books on the fresh spool in three checked rows.',
          ], answer: 'α = 15 rad s⁻²; a = 3.0 m s⁻²; friction = 3.0 N backward',
          figures: [{ caption: 'the two-books checklist applied to seat 7.6’s spool under the fresh pull F = 12 N: the F-book closes at 12 − 3 = 9 = 3.0 × 3.0, the τ-book about the contact point closes at 3.6 = 0.24 × 15, the handshake a = αR ties them, and friction stays honest at 3.0 N backward.', svg: mech7GSvg(560, 300, 'The two books closed on the fresh spool: F book twelve minus three equals nine equals three times three; tau book three point six equals zero point two four times fifteen; handshake a equals alpha R; pill reads a equals 3.0 and friction 3.0 backward', [
            mech7GTxt(280, 24, 'the two books closed on the fresh spool', 13, mech7GC.tealInk),
            mech7GTxt(280, 44, 'F = 12 N from the axle’s top — pinned geometry, new force', 10, mech7GC.mid, 'middle', '400'),
            mech7GBox(50, 62, 460, 190, mech7GC.white, mech7GC.sep, 10),
            mech7GCircle(85, 92, 12, mech7GC.white, mech7GC.teal, 3),
            mech7GTxt(85, 96.5, '✓', 12.5, mech7GC.ink, 'middle', '700'),
            mech7GTxt(108, 96, 'F-book: F − f = Ma → 12 − 3 = 9 = 3.0 × 3.0', 11, mech7GC.tealInk, 'start', '600'),
            mech7GCircle(85, 132, 12, mech7GC.white, mech7GC.teal, 3),
            mech7GTxt(85, 136.5, '✓', 12.5, mech7GC.ink, 'middle', '700'),
            mech7GTxt(108, 136, 'τ-book (contact point): 12 × 0.30 = 3.6 = 0.24 × 15', 11, mech7GC.tealInk, 'start', '600'),
            mech7GCircle(85, 172, 12, mech7GC.white, mech7GC.teal, 3),
            mech7GTxt(85, 176.5, '✓', 12.5, mech7GC.ink, 'middle', '700'),
            mech7GTxt(108, 176, 'handshake: a = αR → 3.0 = 15 × 0.20', 11, mech7GC.tealInk, 'start', '600'),
            mech7GBox(120, 200, 320, 34, mech7GC.panel, mech7GC.teal, 17),
            mech7GTxt(280, 222, 'a = 3.0 m s⁻², friction 3.0 N backward', 11, mech7GC.tealInk, 'middle', '700'),
            mech7GTxt(280, 280, 'the honest surprise survives the new force — friction stays backward', 10, mech7GC.mid, 'middle', '400'),
          ]) }] },
        { q: 'Seat 7.6’s rod again: end A slides on the floor, end B on the wall, rod length fixed. At the instant θ = 30° with the floor, A moves at v_A = 3.0 m/s. Find v_B, and name the walk that produces it.',
          solution: [
            'Sol. The rod’s fixed length IS the constraint — seat 7.6’s walk: x² + y² = L², x along the floor to A, y up the wall to B.',
            'Now, differentiate once: x·ẋ + y·ẏ = 0, so v_B = v_A · (x/y) = v_A/tan θ — B always answers A through the angle.',
            'So, at θ = 30°: v_B = 3.0/tan 30° = 3.0 × √3 = 5.1962 m/s (that is, 3√3).',
            'Hence B slides at 5.1962 m/s while A glides at 3.0 m/s — the pinned walk restated (it gave v_B = 2√3 = 3.4641 for v_A = 2.0), one differentiated equation, one honest speed.',
          ], answer: 'v_B = 3√3 = 5.1962 m/s' },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove from the energy walk that mass and radius cancel from the rolling race, state the law that survives, and read off the four shape factors from the census. (Seat 7.3’s deepest line, fully owned.)',
          solution: [
            'Sol. Start at the payment: Mgh = ½Mv² + ½Iω² — seat 7.3’s opening law, gravity pays, the contact point does no work.',
            'Now, write the spin share with I = Mk² and ω = v/R: ½Iω² = ½Mv²(k²/R²) — every term now carries an M, so divide it out: gh = ½v²(1 + k²/R²).',
            'So, v = √(2gh/(1 + k²/R²)) — no M, no R; the cancellation is complete and the shape factor is the only survivor.',
            'Hence the census of factors: solid sphere 7/5 = 1.4, solid cylinder 3/2 = 1.5, hollow sphere 5/3 = 1.67, ring 2 — smallest factor wins, so the sphere takes every hill against the ring by √(2/1.4) ≈ 1.195×.',
          ], answer: 'v = √(2gh/(1 + k²/R²)); the shape factor alone decides — 1.4 < 1.5 < 1.67 < 2' },
        { q: 'The register’s capstone — both pinned walks in one answer. (i) The solid sphere of World 7G-1 rolls down h = 0.80 m: price its finish speed. (ii) Seat 7.5’s ladder needs H = 170√3 N from the wall with μN = 0.5 × 720 = 360 N available: state in one line whether it holds.',
          solution: [
            'Sol. (i) The shape-factor law at the mixed walk’s own height: v = √(10gh/7) = √(10 × 9.8 × 0.80/7) = √11.2 = 3.3466 m/s — World 7G-1, engine-checked.',
            'Now, (ii) the ladder’s one line: the wall must push H = 170√3 = 294.449 N, and the floor can supply up to μN = 0.5 × 720 = 360 N of friction.',
            'So, 294.449 ≤ 360 — the friction bank covers the demand with 65.6 N of margin, and the ladder HOLDS (seat 7.5’s safe-margin walk).',
            'Hence two seats, one answer: 3.3466 m/s at the hill’s foot and the ladder still standing — the register closes with both books balanced.',
          ], answer: 'v = 3.3466 m/s; the ladder holds (294.449 ≤ 360 N)' },
      ] },
    ] },
  ],
}


export const chapter7: Chapter = {
  number: 7,
  slug: 'rotational-dynamics',
  title: 'Rotational Dynamics',
  summary:
    'The rotation machine assembled: torque and its moment arm with the couple priced axis-free; the two axis theorems working lamina moments of inertia and the radius of gyration; the rolling register with the shape race and the honest friction directions; angular momentum conserved — the skater ledger and the bullet-door walk; the rigid-body torque balance with the ladder, the plank, and the toppling verdicts; combined translation and rotation priced by the effective-inertia law; and the chapter register gathering the five honest surprises, with the university horizon named.',
  status: 'complete',
  lessons: [lessonMech701, lessonMech702, lessonMech703, lessonMech704, lessonMech705, lessonMech706, lessonMech707],
}
