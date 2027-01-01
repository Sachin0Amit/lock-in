import type { Lesson } from '../../../src/data/library/types'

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
