import type { Lesson } from '../../../src/data/library/types'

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

export default lessonMech704
