import type { Lesson } from '../../../src/data/library/types'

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

export default lessonMech703
