import type { Lesson } from '../../../src/data/library/types'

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

export default lessonMech701
