import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Physics — chapter 6 "Work, Energy and Power" (CLOSED COMPLETE
 * by PHYSICS RUN 8, 2026-12-08 — the physics lane's whole-chapter swarm, one
 * lesson per seat, ALL SIX SEATS GREEN ON FIRST LAUNCH — the lane's second
 * fully-clean swarm after RUN 7).
 *
 * The six seats fold the 10 plannedLessons titles into an honest 6-lesson
 * spine: 6.1 'Work and Its Angle' (pf601 — 10/10 + 56/56, folds Work and
 * Its Angle + Work Depends on the Frame of Reference: the W = Fs cos theta
 * definition, the sign census, the two-observer trolley register); 6.2
 * 'Energy Forms and Conservation' (pf602 — 10/10 + 56/56, folds Energy
 * Forms and Conservation + Work Done by Gravity + Work Done by a Pair of
 * Interacting Forces: the work-energy theorem, the conservative map, the
 * 392 J free-fall ledger, the zero-work wall); 6.3 'Power and the
 * Kilowatt-Hour' (pf603 — 10/10 + 56/56, folds Power and the Kilowatt-Hour:
 * P = W/t and P = Fv, the stair-climb pair, the 3.6e6 J commercial unit);
 * 6.4 'Simple Machines and the Lever' (pf604 — 10/10 + 56/56, folds Simple
 * Machines + The Lever: the MA/VR/eta dials, the three classes, the crowbar
 * triad); 6.5 'The Wheel-and-Axle and Gears' (pf605 — 10/10 + 56/56, folds
 * The Wheel-and-Axle + Gears: the R/r windlass, the toothed-lever trade,
 * the bicycle register); 6.6 'The Work-Energy Register' (pf606 — 10/10 +
 * 56/56, the chapter review: the 15-row formula wall, the classic five,
 * the misconception sweep).
 *
 * THE PIN REGISTER: docs/research/pf-ch06-wip (pin_check_pf6.py 78/78
 * GREEN before any prose; the six seat harnesses v-pf601..606 all ENGINE +
 * PINS green). Engine law held: verify-first, every engine green before
 * assembly. The assembler keeps each seat's prefixed helpers (cS/
 * pf6SSvg..cX/pf6XSvg — no shared consts; the RUN 5 conditional-halo label
 * law in every seat); the shipped lesson objects are byte-pass-through
 * from the parts. g = 9.8 m/s² stated openly in every seat (the ch.5
 * convention continued); the amendment-15 superscript law holds (every
 * power in plain fields renders as the Unicode superscript; KaTeX carets
 * only in math).
 *
 * REFERENCE-SCAN-FIRST (v9.2 amendment 9): the chapter was authored against
 * the Cengage P1 ch.8 'Work, Energy and Power' (Drive P1 file 8, id
 * 1WWVG46_kShbuLiBc4EJZi1vvX8NQFWPp, 70 MB scan, 87 pp; pages 1-26 rendered
 * 100 DPI and VLM-extracted in six batches; the bank at
 * docs/research/pf-ch06-wip/p1-ch8-ref.txt, 82,295 chars) + the NCERT
 * class 9 ch.11 'Work and Energy' register (internet-verified; banked at
 * ncert-class9-work-energy-register.txt) — logged in SOURCE_LOG.md
 * (physics-pf-ground-ch06).
 */


const cS = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const fS = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf6SSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf6STxt = (x: number, y: number, s: string, size = 13, color = cS.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fS}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf6SLine = (x1: number, y1: number, x2: number, y2: number, color = cS.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf6SBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf6SCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf6SArrow = (x1: number, y1: number, x2: number, y2: number, color = cS.ink, w = 2.5): string =>
  pf6SLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf601: Lesson = {
  id: 'pf-work-and-its-angle',
  number: '6.1',
  title: 'Work and Its Angle',
  concepts: ['work', 'joule', 'work by a constant force', 'angle between force and displacement', 'positive negative zero work', 'frame of reference', 'dot product register'],
  objectives: [
    'State the work law W = F s cos θ for a constant force, name every symbol with its unit, and read it both ways — force component times displacement, and displacement component times force',
    'Evaluate the work done by any constant force at any angle to the displacement, including the registers 10 N at 60° over 5 m → 25 J and 100 N at 30° over 5 m → 433 J',
    'Sort any force\u2019s work as positive, negative or zero from the angle alone, and recite the three distinct doors through which work can be zero',
    'Explain why work depends on the observer\u2019s frame of reference while the force does not, and keep an energy ledger inside one inertial frame at a time',
    'Use the dot-product register W = F·s and the linearity of work to scale displacements, double forces and add the entries of several forces force by force',
  ],
  prerequisites: ['pf-f-ma-and-action-reaction'],
  sources: ['cengage-p1-work-energy-power', 'ncert-class9-work-energy'],
  blocks: [
    { kind: 'heading', text: 'The Ledger That Prices Every Push and Pull' },
    { kind: 'para', text: 'The lesson on F = ma and Action-Reaction (pf-f-ma-and-action-reaction) left force fully armed: a net force buys acceleration along its own line at a rate fixed by the mass, and every push one body makes is answered by an equal, opposite push the other returns. Chapter 5 then took one member of the force family — gravitation — and priced it across the whole sky. What no lesson has yet asked is the accountant\u2019s question: when a force finally has its way with a body, what is the force worth? Mechanics answers with a single scalar entry called work — the currency in which every push and pull is priced by two things only: how far the body moved, and at what angle the force leaned over the moving.' },
    { kind: 'para', text: 'The word work split from its everyday twin the moment physics borrowed it. Holding a loaded tray steady through a long shift is effort by any human standard, but the tray never moves, and this chapter\u2019s ledger books the holding at exactly zero. Physics pays for outcomes, not for strain: the outcome it prices is a displacement with a force leaning on it. This lesson builds the pricing rule, runs the full census of its signs, and works the angle arithmetic until it is automatic. The chapter then climbs from here: work deposits into energy (pf-energy-forms-and-conservation), energy spends at a rate called power, and machines trade force for distance. One convention is pinned for the whole chapter and used openly wherever a lifted load or a fall appears: g = 9.8 m/s².' },

    { kind: 'heading', text: 'The Definition, Verbatim' },
    { kind: 'para', text: 'Let a constant force of magnitude F act on a body while the point of application of the force undergoes a displacement of magnitude s, with θ the angle between the force vector and the displacement vector. The law of work for this — the most-booked case in all of mechanics — says the force does work $W = F\\,s\\,\\cos\\theta$. The cosine is the whole novelty. A force aligned with the motion pays in full; a force sideways to the motion pays nothing; a force leaning against the motion pays a debit. Resolve the force into components and the rule stops looking arbitrary: the slice $F\\cos\\theta$ lies along the displacement and pays $(F\\cos\\theta)\\,s$, while the slice $F\\sin\\theta$ stands perpendicular to the displacement and books $\\cos 90^\\circ = 0$ — nothing at all.' },
    { kind: 'figure', caption: 'The angle geometry of work: a force F at 60° to a horizontal displacement s, its cosine component paying along the motion, its sine component reaching across it — and the chip that prices the whole picture.', svg: pf6SSvg(480, 280, 'A crate on level ground is pulled by a force F at 60 degrees above the horizontal displacement s; the dashed components are F cos theta along the displacement and F sin theta perpendicular to it, and the chip reads W = F s cos theta.', [
      pf6STxt(240, 22, 'Work at an angle: only the cosine component pays', 12, cS.tealInk, 'middle', '700'),
      pf6SLine(40, 216, 430, 216, cS.ink, 2),
      pf6SBox(58, 182, 40, 30, cS.panel2, cS.orange, 5),
      pf6STxt(78, 201, 'm', 10.5, cS.ink),
      pf6SArrow(98, 244, 408, 244, cS.tealInk, 2.5),
      pf6STxt(253, 266, 's = displacement of the point of application', 10.5, cS.tealInk),
      pf6SArrow(98, 182, 158, 78, cS.red, 3),
      pf6STxt(170, 82, 'F', 12, cS.red, 'start', '700'),
      pf6SLine(98, 182, 158, 182, cS.mid, 2, '5 4'),
      pf6SLine(158, 182, 158, 78, cS.mid, 2, '5 4'),
      `<path d="M 132 182 A 34 34 0 0 0 115 152.6" fill="none" stroke="#334155" stroke-width="2"/>`,
      pf6STxt(166, 172, 'θ = 60°', 10.5, cS.tealInk, 'start'),
      pf6STxt(128, 203, 'F cos θ', 10.5, cS.mid, 'middle', '700'),
      pf6STxt(190, 128, 'F sin θ', 10.5, cS.mid, 'middle', '700'),
      pf6SBox(240, 96, 170, 34, cS.panel, cS.amber, 7),
      pf6STxt(325, 118, 'W = F s cos θ', 12, cS.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Figure 1 shows the geometry to keep in the mind\u2019s eye: one crate, one displacement arrow s along the floor, one force arrow F leaning at 60°, and its two dashed components — F cos θ riding along the displacement, F sin θ reaching across it. The law reads equally well from either side of the product, and the two readings are worth booking separately. Reading one: W = (F cos θ) s — the component of force along the displacement, times the displacement. Reading two: W = F (s cos θ) — the full force, times the component of displacement along the force. Both evaluate to the same number, because multiplication does not care about the order of its factors; the dot-product register W = F·s = F s cos θ says the same thing in vector dress and makes the symmetry official.' },
    { kind: 'equation', latex: 'W = F\\,s\\,\\cos\\theta = \\vec{F} \\cdot \\vec{s}', note: 'Two honest readings of one number: the component of force along the displacement, F cos θ, times the displacement s; or the component of displacement along the force, s cos θ, times the force F. The vector dress, W = F·s, is the dot product — work is a scalar, with size but no direction.' },
    { kind: 'para', text: 'One honesty clause belongs in the definition before any numbers appear: the displacement that counts is the displacement of the point of application of the force. For a crate sliding as a whole that is simply the crate\u2019s own displacement, and the clause can be ignored. But when a body deforms — a squeezed ball whose centre stays put while the contact points of the squeezing hands do move — the centre may book nothing while the points where the forces act book plenty. The clause also explains why a force can do work on a body it is not pushing forward: gravity books its full debit on a rising load even though the lifter\u2019s pull, not gravity, is what causes the rise. Work is booked force by force, each against its own angle with the motion, whoever caused the motion.' },
    { kind: 'callout', tone: 'definition', title: 'The joule, defined in one line', text: 'One joule is the work done by a constant force of one newton acting through a displacement of one metre along the force: 1 J = 1 N m. The name is pure bookkeeping convenience — every work answer in this chapter is newton-metres wearing their unit-name, and the audits run backwards: an answer of 200 J is 200 N m, and a claimed 200 J from 40 N over 5 m along the pull is exactly honest (40 × 5 = 200).' },
    { kind: 'derivation', title: 'Why the cosine, and not the sine', statement: 'A constant force F makes an angle θ with the displacement s of its point of application. Show from components that the work done is W = F s cos θ, and that the perpendicular component does no work.', steps: [
      { label: 'Resolve the force', formula: 'F_{\\parallel} = F\\cos\\theta, \\qquad F_{\\perp} = F\\sin\\theta', explanation: 'Split the pull into the along-the-motion slice and the across-the-motion slice. Only the first can push the body along its displacement; the second carries it sideways, and sideways is not where s points.' },
      { label: 'Let each component price its own work', formula: 'W_{\\parallel} = F_{\\parallel}\\,s = (F\\cos\\theta)\\,s, \\qquad W_{\\perp} = F_{\\perp}\\,s\\cos 90^\\circ = 0', explanation: 'The perpendicular component makes a right angle with the displacement, and the cosine of 90° is exactly zero — no along-slice, no pay, however large the component.' },
      { label: 'Add the only survivor', formula: 'W = W_{\\parallel} + W_{\\perp} = F\\,s\\,\\cos\\theta', explanation: 'Work adds like signed money, so the total is just the along-slice\u2019s contribution. The cosine is the angle\u2019s whole testimony: it measures how much of the force stands on the paying line.' },
    ], result: 'W = F s cos θ: the cosine component pays in full, the sine component pays nothing, and every angle between alignment and opposition pays in exact proportion to its cosine.' },
    { kind: 'para', text: 'The cosine also fences the answer in. A cosine runs from −1 to +1, so the work of a fixed force over a fixed displacement can never leave the band from −F s to +F s: the aligned case θ = 0° books the full credit +F s, the opposed case θ = 180° books the full debit −F s, and every oblique force books something strictly between. Within the band the law is perfectly linear: double the displacement and the work doubles; double the force and the work doubles; do both and the work quadruples. Linearity is what makes work a good ledger entry — accounts of work add, they never compound, and a job done in two stages books as the plain sum of its stages.' },

    { kind: 'heading', text: 'The Sign Census' },
    { kind: 'para', text: 'The census begins on the credit side. Whenever 0° ≤ θ < 90°, the cosine is positive and so is the work: the force, or at least its along-the-motion component, favors the displacement. The lifting force that raises a bucket books positive work on the bucket; the tow-rope\u2019s pull on a barge it drags forward books positive work; the hand that stretches a spring books positive work while the stretch lasts. The everyday face of positive work is exactly the case everyone pictures on first hearing the word — a push that helps something go where it is already going, with the angle small enough that a real slice of the force stands on the paying line.' },
    { kind: 'para', text: 'The debit side is the same sentence with the angle past 90°. Whenever 90° < θ ≤ 180°, the cosine is negative: the force opposes the displacement, and the ledger books a debit. Friction on a trunk sliding across a floor is the classic — 4 N of friction against 3 m of slide books 4 × 3 × cos 180° = −12 J. Gravity on anything rising books negative work too: raise a 2 kg load through 5 m and gravity, pulling down with 2 × 9.8 = 19.6 N while the displacement runs 5 m upward, books −98 J — the exact debit against the lifter\u2019s credit of +98 J. Negative work is how mechanics records a force that is stealing motion, and the steal is priced by the same cosine that prices the gift.' },
    { kind: 'para', text: 'Zero work arrives by three separate doors, and the census counts each honestly. Door one: the force is perpendicular to the displacement (θ = 90°, cos θ = 0). The coolie\u2019s neck holds a head-load vertically while the platform walk runs horizontally — the support force books zero over every level metre. The same door closes on circular motion: the centripetal pull points at the centre while the displacement runs along the tangent, a permanent 90°, so the pull\u2019s work is zero in every lap however long the circle. Door two: no displacement (s = 0) — the wall that will not budge under a furious push books zero, and so does every weight merely held. Door three: no force at all (F = 0) — a body drifting free in untouched space has nothing to book. Three doors, one verdict: W = 0.' },
    { kind: 'figure', caption: 'The sign census in one strip: a force within 90° of the displacement books positive work, a force at exactly 90° books zero, and a force beyond 90° books negative — one cosine prices all three panels.', svg: pf6SSvg(700, 254, 'Three-panel sign census: with displacement s to the right in each panel, a force at less than 90 degrees gives positive work, a force at exactly 90 degrees gives zero work, and a force beyond 90 degrees gives negative work; one rule, W = F s cos theta, prices all three.', [
      pf6STxt(124, 30, 'θ < 90° : W positive', 11.5, cS.green, 'middle', '700'),
      pf6STxt(350, 30, 'θ = 90° : W zero', 11.5, cS.amber, 'middle', '700'),
      pf6STxt(576, 30, 'θ > 90° : W negative', 11.5, cS.red, 'middle', '700'),
      pf6SBox(16, 44, 216, 176, cS.paper, cS.sep, 10),
      pf6SBox(242, 44, 216, 176, cS.paper, cS.sep, 10),
      pf6SBox(468, 44, 216, 176, cS.paper, cS.sep, 10),
      pf6SCircle(56, 150, 4, cS.ink),
      pf6SArrow(56, 150, 176, 150, cS.tealInk, 2.5),
      pf6SArrow(56, 150, 136, 86, cS.green, 2.5),
      pf6STxt(150, 90, 'F', 11, cS.green, 'start', '700'),
      pf6STxt(112, 172, 's', 11, cS.tealInk, 'start', '700'),
      pf6STxt(206, 150, '+', 18, cS.green, 'middle', '700'),
      pf6STxt(124, 202, 'the force favors the motion', 9.5, cS.ink),
      pf6SCircle(282, 150, 4, cS.ink),
      pf6SArrow(282, 150, 392, 150, cS.tealInk, 2.5),
      pf6SArrow(282, 150, 282, 86, cS.amber, 2.5),
      pf6STxt(272, 92, 'F', 11, cS.amber, 'end', '700'),
      pf6STxt(338, 172, 's', 11, cS.tealInk, 'start', '700'),
      pf6STxt(416, 150, '0', 18, cS.amber, 'middle', '700'),
      pf6STxt(350, 202, 'force ⊥ displacement: nothing pays', 9.5, cS.ink),
      pf6SCircle(560, 150, 4, cS.ink),
      pf6SArrow(560, 150, 644, 150, cS.tealInk, 2.5),
      pf6SArrow(560, 150, 500, 86, cS.red, 2.5),
      pf6STxt(486, 92, 'F', 11, cS.red, 'end', '700'),
      pf6STxt(600, 172, 's', 11, cS.tealInk, 'start', '700'),
      pf6STxt(666, 150, '−', 18, cS.red, 'middle', '700'),
      pf6STxt(576, 202, 'the force opposes the motion', 9.5, cS.ink),
      pf6STxt(350, 240, 'one rule prices all three: W = F s cos θ', 11, cS.tealInk, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Figure 2 lines the three verdicts up side by side, and reading it is the whole census in one glance: the same rightward displacement s in every panel, a force arrow whose lean alone decides the booking. Before the sign, at 90°, the force is a bystander — strong, busy, and booking nothing. Past 90° the same force becomes a thief, booking against the motion it did not ask for. The census is angle arithmetic, not effort arithmetic, and that is its hardest lesson: a trembling arm and a slack rope can book the same zero, because the ledger never asked how anything felt.' },
    { kind: 'table', caption: 'The sign census: one angle, three verdicts.', head: ['Range of θ', 'Sign of W', 'What the force does', 'The everyday face'], rows: [
      ['0° ≤ θ < 90°', 'positive', 'favors the motion — a component pushes along the displacement', 'the lift that raises a load'],
      ['θ = 90°', 'zero', 'is perpendicular to the displacement — nothing stands on the paying line', 'the coolie\u2019s head-load on a level walk'],
      ['90° < θ ≤ 180°', 'negative', 'opposes the motion — the cosine turns the entry into a debit', 'friction on a slide; gravity on the way up'],
    ] },
    { kind: 'para', text: 'Read the table with one discipline: the census is taken force by force. In any real scene several forces act at once, and each books its own entry by its own angle — the ledger never averages them first. The next section works exactly such a scene with numbers, and the worked examples sort a whole shift\u2019s worth of forces into credits, debits and zeros without breaking the one-rule-one-entry discipline.' },

    { kind: 'heading', text: 'Angle Arithmetic: The Registers' },
    { kind: 'para', text: 'Numbers first, always numbers. Register one: 10 N at 60° over 5 m. The cosine of 60° is exactly 0.5, so W = 10 × 5 × 0.5 = 25 J — half the aligned value, the other half of the effort reaching across the motion for nothing. Register two: 100 N at 30° over 5 m. The cosine of 30° is 0.866 to three places, so W = 100 × 5 × 0.866 = 433 J — a strong, shallow-angled pull that keeps about 87 per cent of its aligned worth (the aligned cap would be 500 J). Register three is a debit: 4 N of friction against 3 m of slide books −12 J, the θ = 180° cosine doing the signing. Three registers, one formula; the examples below run the first of them digit by digit and then sort a full census.' },
    { kind: 'para', text: 'The flat-pull register shows the census working force by force. A 20 kg crate slides along a level floor at steady speed while a hauler pulls it horizontally. Four forces book entries: the hauler\u2019s horizontal pull pays positive work along the displacement; kinetic friction books its debit against the same line; gravity pulls straight down and the floor\u2019s normal force pushes straight up, and both make a perfect 90° with the horizontal displacement — each books exactly zero, however heavy the crate. Steady speed adds a quiet bookkeeping fact: the net force is zero, so the positive and negative entries cancel, (ΣF)·s = 0, and the hauler\u2019s earnings are spent entirely on friction\u2019s debits. The same force-by-force discipline scales to any number of forces, because work adds like signed money.' },
    { kind: 'example', title: 'The 25 J angle push, digit by digit', steps: [
      'Split: the force is 10 N, the displacement 5 m along the floor, the angle 60° — an angle register, so the cosine must be booked before any multiplying begins.',
      'Take the cosine: cos 60° = 0.5 — exactly one half, the cleanest angle in the whole register.',
      'So, W = F s cos θ = 10 × 5 × 0.5 = 25 J — the hauler\u2019s force deposits 25 joules in the crate\u2019s ledger.',
      'Check both readings: the along-floor component is 10 cos 60° = 5 N, and 5 N × 5 m = 25 J; the along-force slice of the displacement is 5 cos 60° = 2.5 m, and 10 N × 2.5 m = 25 J — one number, two honest readings, exactly as the dot product promised.',
    ], answer: 'W = 10 × 5 × cos 60° = 25 J' },
    { kind: 'example', title: 'The sign census, sorted', steps: [
      'Split: five bookings in one shift — the lifting force on a 2 kg load raised 5 m, gravity on the same load, 4 N of friction on a trunk sliding 3 m, the coolie\u2019s neck holding a head-load on a level platform, and a push against a wall that never moves.',
      'Take the lift: force up, displacement up, θ = 0° — the lifter books positive work in full. With g = 9.8 m/s² the load weighs 2 × 9.8 = 19.6 N, so a steady lift books 19.6 × 5 = 98 J.',
      'Take gravity on the same rise: the weight points down while the displacement runs up, θ = 180° — gravity books −98 J, the exact debit against the lifter\u2019s credit.',
      'Take friction: 4 N against 3 m of slide, θ = 180° — the booking is −12 J, signed by the cosine alone.',
      'Take the coolie and the wall: the neck force is vertical on a level walk (θ = 90°) and the wall\u2019s displacement is zero (s = 0) — both book 0 J, however tired the arms feel.',
      'Check: the census never asked how hard the effort was — only each force\u2019s angle and each displacement spoke, and the ledger closed in five entries.',
    ], answer: '+98 J (lifter), −98 J (gravity), −12 J (friction), 0 J (coolie), 0 J (wall)' },

    { kind: 'heading', text: 'Work Depends on the Frame' },
    { kind: 'para', text: 'One more entry needs its own heading, because it quietly breaks a habit the whole book has encouraged. Every quantity so far — mass, acceleration, force — came out the same for every reasonable observer. Work does not. The displacement s inside W = F·s is measured against an observer\u2019s frame of reference, and two inertial observers who agree perfectly on the force disagree on the displacement: an observer riding a trolley alongside the motion sees the body cover less ground than an observer standing on the ground does. Between inertial frames the force survives unchanged — that is what inertial means — while the displacement shifts by exactly the frame\u2019s own drift. The product F·s therefore evaluates differently for each observer, and both evaluations are honest.' },
    { kind: 'para', text: 'Put numbers on the drift. A porter applies a steady 10 N horizontal push while a crate slides 5 m along the push across a platform; the ground observer books 10 × 5 = 50 J. A helper glides past on a trolley at constant velocity, covering 2 m alongside during the same push; in the trolley\u2019s frame the crate\u2019s displacement is 5 − 2 = 3 m, and the booking is 10 × 3 = 30 J. Same force, same instants, two ledgers that differ by 20 J — which is precisely the force times the frame\u2019s own displacement, 10 × 2. The honest one-line law: work is not frame-invariant, so energy bookkeeping must be kept in one frame at a time, from the first displacement to the final total.' },
    { kind: 'example', title: 'The two-observer trolley read', steps: [
      'Split: one push, two inertial observers — a porter applying a steady 10 N horizontal force while a crate slides 5 m along the push across the platform, and a helper gliding past on a trolley at constant velocity that covers 2 m alongside during the same push.',
      'Take the ground observer: displacement 5 m along the 10 N force, θ = 0° — the booking is 10 × 5 × 1 = 50 J.',
      'Take the trolley observer: the trolley rides 2 m of the crate\u2019s motion, so the crate\u2019s displacement relative to the trolley is 5 − 2 = 3 m — the booking is 10 × 3 × 1 = 30 J.',
      'So, the same force over the same instants has produced two honest ledgers: 50 J and 30 J. The 20 J difference is exactly the force times the frame\u2019s own drift, 10 × 2.',
      'Check: neither observer erred — the force is common property between inertial frames, the displacement is each frame\u2019s own measurement, and W = F·s inherits whatever s the frame measures.',
    ], answer: '50 J on the ground; 30 J from the trolley — work is not frame-invariant' },
    { kind: 'callout', tone: 'warn', title: 'One frame at a time', text: 'Work is not frame-invariant: the same push books 50 J on the ground and 30 J from the trolley, and both entries are correct. The honest cure is procedural — choose one inertial frame at the top of the ledger, book every displacement and every work entry inside it, and stay there until the ledger closes. Mixing frames is how energy accounts quietly go wrong; the frame is declared once and kept.' },
    { kind: 'para', text: 'The frame law is worth stating in its cleanest form, because examiners like it and physicists live by it. Work done by a given force is frame-dependent among inertial frames: the force is common property, the displacement is the observer\u2019s own measurement, and the product inherits the observer\u2019s choice. What survives the frame change is the procedure, not the number: resolve in your frame, book every force by its angle in your frame, and the total you compute — net work included — will be correct for your frame\u2019s energy accounts. The habit this lesson asks for is small and strict: declare the frame at the top of the ledger, and let no entry cross its border.' },

    { kind: 'heading', text: 'Where the Work Is Deposited' },
    { kind: 'para', text: 'The ledger can now price any constant force at any angle — but a ledger entry is only worth what it buys, and the chapter\u2019s next question is where the credit goes. When the hauler books 25 J, something in the world has genuinely changed: the crate\u2019s motion account has grown, or a spring has been wound, or a load has been raised against gravity\u2019s debit. That something is energy — the account that work fills — and the next lesson, Energy: Forms and Conservation (pf-energy-forms-and-conservation), opens it: kinetic energy for motion, potential energy for position, and the conservation law that keeps every transformation\u2019s books balanced. Take the census with you: work prices the force, energy holds the price, and power — the lesson after next — will price the speed of the spending.' },
    { kind: 'terms', items: [
      { term: 'work', def: 'The ledger entry of a force: W = F s cos θ for a constant force — the product of the force, the displacement of its point of application, and the cosine of the angle between them. A scalar, booked in joules.' },
      { term: 'joule', def: 'The SI unit of work and energy: 1 J = 1 N m, the work done by a force of one newton acting through one metre along the force.' },
      { term: 'work by a constant force', def: 'The case the whole lesson prices: a force of unchanging magnitude and direction acting over a displacement, booked by the single multiplication W = F s cos θ.' },
      { term: 'angle between force and displacement', def: 'The θ in W = F s cos θ — measured between the force vector and the displacement vector, from 0° (aligned) through 90° (perpendicular) to 180° (opposed).' },
      { term: 'positive work', def: 'Work done when 0° ≤ θ < 90°: the force or its component favors the motion, as with the lifting force on a rising load.' },
      { term: 'negative work', def: 'Work done when 90° < θ ≤ 180°: the force opposes the motion, as with friction on a sliding trunk or gravity on a rising load.' },
      { term: 'zero work', def: 'Work that books 0 J, in exactly three ways: force perpendicular to displacement (θ = 90°), no displacement (s = 0), or no force at all (F = 0).' },
      { term: 'dot product register', def: 'The vector form of the work law, W = F·s = F s cos θ: the scalar (dot) product of force and displacement, fair to both readings — force component times displacement, or displacement component times force.' },
      { term: 'frame of reference', def: 'The observer\u2019s vantage from which displacements are measured. Between inertial frames forces agree but displacements differ, so the same force can book different works — work is not frame-invariant.' },
      { term: 'point of application', def: 'The spot on the body where the force acts; work is booked for the displacement of that spot, which for a rigid body moving as a whole is the body\u2019s own displacement.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'How work is examined', text: 'Expect three question-shapes. Straight evaluation: quote W = F s cos θ, substitute, book the sign — the 10 N at 60° over 5 m → 25 J and 100 N at 30° over 5 m → 433 J registers are favourites, and friction\u2019s −12 J over 3 m tests the 180° cosine. Census questions: classify a force\u2019s work as positive, negative or zero from the angle alone, with the coolie, the wall and the whirling stone planted as the zero-work traps. Frame questions: state plainly that work depends on the observer\u2019s frame because displacements differ while forces agree, and finish every computation inside one declared frame.' },
    { kind: 'formula', name: 'Work done by a constant force', latex: 'W = F\\,s\\,\\cos\\theta = \\vec{F} \\cdot \\vec{s}', note: 'F in newtons, s in metres, θ the angle between force and displacement. The answer books between −F s (θ = 180°) and +F s (θ = 0°); the unit is 1 J = 1 N m; doubling s or F doubles W.' },
    { kind: 'quiz', items: [
      { q: 'A porter walks 40 m along a level platform with a load held steady on his head; the support force from his neck is vertical throughout. The work done by that support force on the load is:', options: [
        'equal to the load\u2019s weight multiplied by 40 m',
        'zero, however large the support force and however far he walks',
        'negative, because the load presses down on his neck',
        'positive, because carrying a load is plainly hard work',
      ], answer: 1, explain: 'The support force is vertical while the displacement runs horizontal, so θ = 90° and cos 90° = 0: the booking is W = F s cos 90° = 0 for any force and any distance. Aching shoulders are effort, not physics-work — without a displacement component along the force, the ledger books nothing at all.' },
      { q: 'A constant force of magnitude F acts on a body that undergoes a displacement s, with θ the angle between the force and the displacement. The work done by that force is:', options: [
        'W = F s cos θ',
        'W = F s sin θ',
        'W = F s tan θ',
        'W = F s divided by cos θ',
      ], answer: 0, explain: 'Work prices the component of the force that stands along the displacement, and that component is F cos θ — so W = F s cos θ, the cosine register. The sine belongs to the perpendicular component, which makes 90° with the displacement and books exactly zero work, however large it is.' },
      { q: 'A block slides 3 m across a rough floor while kinetic friction of 4 N acts on it, directed opposite the block\u2019s motion. The work done by friction on the block during the slide is:', options: [
        '+12 J',
        '0 J',
        '+4 J',
        '−12 J',
      ], answer: 3, explain: 'Friction points against the displacement, so θ = 180° and cos 180° = −1: W = 4 × 3 × (−1) = −12 J. The minus is not a judgement about friction\u2019s usefulness — it is the cosine signing the entry as a debit, a force stealing motion from the body it acts on.' },
      { q: 'A hauler drags a crate with a steady 10 N force aimed 60° above the floor while the crate slides 5 m along the floor. The work done by the hauler\u2019s force is:', options: [
        '50 J',
        '100 J',
        '25 J',
        '43 J',
      ], answer: 2, explain: 'W = F s cos θ = 10 × 5 × cos 60° = 50 × 0.5 = 25 J. The 50 J answer forgets the angle and books the aligned cap; the 43 J answer is the sine trap (10 × 5 × sin 60°), paying the component that reaches across the motion and books nothing.' },
      { q: 'Two inertial observers — one on the ground, one gliding past on a trolley at constant velocity — watch the same constant force push a crate. They agree on the force but disagree on the work, because:', options: [
        'they measure different displacements for the same push, and W = F s cos θ uses displacement',
        'the force itself changes from one inertial frame to another',
        'the angle between force and displacement becomes 90° in every moving frame',
        'work is defined only in the ground frame and is meaningless on the trolley',
      ], answer: 0, explain: 'Between inertial frames the force is common property, but each observer measures displacement against their own vantage — the trolley rides part of the motion — so F·s evaluates differently and both books are honest. Work is frame-dependent; the cure is to finish the whole energy ledger inside one declared frame.' },
    ] },
    { kind: 'exercises', title: 'Practice — work and its angle', sets: [
      { level: 'L1', questions: [
        { q: 'State the physics definition of the work done by a constant force, and show from it that the unit 1 joule is exactly 1 newton-metre.', solution: [
          'Split: the definition first, then the unit audit — no numbers needed.',
          'Take the definition: for a constant force F at angle θ to the displacement s of its point of application, the work done is W = F s cos θ.',
          'So, book the units: F carries newtons, s carries metres, and cos θ is a pure number with no unit — the product must carry newton times metre.',
          'Check: the register names 1 N m as 1 J — one newton acting through one metre along the force books exactly one joule; a claimed 200 J from 40 N over 5 m audits clean, because 40 × 5 = 200.',
        ], answer: 'W = F s cos θ, and the unit follows as 1 J = 1 N m' },
        { q: 'Work can be zero in three distinct ways. Name each door and give one fresh example of your own for each — none of them may be the coolie, the wall or the free-space drift used in the lesson.', solution: [
          'Split: three doors to zero — the angle door, the displacement door, the force door.',
          'Take the angle door: θ = 90° exactly, so cos θ = 0 whatever F and s are — example: the string\u2019s pull on a stone whirled in a level circle, always pointing at the centre while the stone moves along the tangent.',
          'Take the displacement door: s = 0, so the product dies whatever F and θ are — example: your push on a parked car with its brakes on hard, which moves not a millimetre.',
          'Take the force door: F = 0, so there is nothing to book at all — example: an ice puck gliding on perfect frictionless ice with nobody touching it.',
          'Check: all three fall out of one formula — W = F s cos θ has three factors, and any route to zero walks through one of them.',
        ], answer: 'zero by angle (θ = 90°), zero by no displacement (s = 0), zero by no force (F = 0)' },
      ] },
      { level: 'L2', questions: [
        { q: 'A loader pushes a trolley with a steady 10 N force exactly along the motion while the trolley moves 5 m; later he brakes a runaway cart with a steady 4 N force exactly against its 3 m of motion. Book both works, with signs.', solution: [
          'Split: two aligned reads — the angles are 0° and 180°, so the cosines are +1 and −1.',
          'Take the push: θ = 0°, so W = 10 × 5 × 1 = +50 J — a credit, the force favoring the motion.',
          'Take the brake: θ = 180°, so W = 4 × 3 × (−1) = −12 J — a debit, the force opposing the motion.',
          'So, the same formula booked a credit and a debit in one shift, and only the cosine flipped the sign.',
          'Check: the signs match the census — push with the motion, positive; fight the motion, negative.',
        ], answer: '+50 J by the push; −12 J by the braking force' },
        { q: 'Sort each force\u2019s work as positive, negative or zero, naming its θ: (i) the lifting force raising a bucket; (ii) gravity on that same rising bucket; (iii) the string\u2019s pull on a stone whirled in a level circle; (iv) your push on a parked truck that will not move.', solution: [
          'Split: four entries, and the census needs only each force\u2019s angle with the motion — or a dead displacement.',
          'Take (i): lifting force up, displacement up, θ = 0° — positive work, booked in full.',
          'Take (ii): gravity down, displacement up, θ = 180° — negative work, the exact debit.',
          'Take (iii): the pull points at the circle\u2019s centre while the displacement runs along the tangent, θ = 90° — zero work every lap.',
          'Take (iv): the truck\u2019s displacement is zero, s = 0 — zero work whatever the angle.',
          'Check: two angles and one dead displacement decided all four — no mass, no effort, no speed was needed.',
        ], answer: '(i) positive (θ = 0°); (ii) negative (θ = 180°); (iii) zero (θ = 90°); (iv) zero (s = 0)' },
      ] },
      { level: 'L3', questions: [
        { q: 'Two registers in one afternoon: (i) a winch drags a barrel with a steady 100 N force aimed 30° above the ground through 5 m; (ii) a mat under a sliding trunk supplies 4 N of friction against 3 m of motion. Book both works, with signs.', solution: [
          'Split: one oblique credit, one opposed debit — the cosine carries both.',
          'Take (i): cos 30° = 0.866, so W = 100 × 5 × 0.866 = 433 J — the shallow angle keeps about 87 per cent of the aligned 500 J cap.',
          'Take (ii): friction opposes the slide, θ = 180° and cos 180° = −1, so W = 4 × 3 × (−1) = −12 J.',
          'So, the shift books +433 J and −12 J — the winch earned, the mat taxed.',
          'Check: 0.866 is √3/2 to three places, the cleanest oblique cosine after one half — and the debit\u2019s sign came from the angle, never from friction\u2019s small size.',
        ], answer: '(i) +433 J; (ii) −12 J' },
        { q: 'A hauler pulls a crate with a steady 10 N force at 60° above the floor while the crate slides 5 m along the floor. Compute the work done by the hauler, digit by digit, and exhibit the wrong answers the sine trap and the no-angle trap would give.', solution: [
          'Split: the angle is real, so the cosine must be booked before any multiplying.',
          'Take the cosine: cos 60° = 0.5 exactly.',
          'So, W = F s cos θ = 10 × 5 × 0.5 = 25 J — the honest booking.',
          'Trap one: the sine gives 10 × 5 × sin 60° = 43.3 J — that prices the perpendicular component, which books zero, not 43.3 J.',
          'Trap two: forgetting the angle gives 10 × 5 = 50 J — that is the aligned cap +F s, booked only at θ = 0°.',
          'Check: the along-floor component is 10 cos 60° = 5 N, and 5 N × 5 m = 25 J confirms the cosine route.',
        ], answer: '25 J (the traps would claim 43.3 J and 50 J)', figures: [{ caption: 'The angle-push ledger: 10 N at 60° over a 5 m displacement resolves into a 5 N paying component, booking W = 10 × 5 × 0.5 = 25 J.', svg: pf6SSvg(460, 210, 'A crate slides 5 m along the floor under a 10 N force aimed 60 degrees above the horizontal; the ledger chip shows W = 10 times 5 times cos 60 degrees equals 50 times 0.5 equals 25 joules.', [
          pf6STxt(230, 20, 'The 25 J angle-push ledger', 12, cS.tealInk, 'middle', '700'),
          pf6SLine(40, 150, 420, 150, cS.ink, 2),
          pf6SBox(60, 122, 44, 28, cS.panel2, cS.orange, 5),
          pf6STxt(82, 140, 'm', 10.5, cS.ink),
          pf6SArrow(82, 172, 400, 172, cS.tealInk, 2.5),
          pf6STxt(240, 194, 's = 5 m', 10.5, cS.tealInk),
          pf6SArrow(104, 122, 148, 46, cS.red, 3),
          pf6STxt(162, 48, 'F = 10 N', 11, cS.red, 'start', '700'),
          `<path d="M 130 122 A 26 26 0 0 0 117 99.4" fill="none" stroke="#334155" stroke-width="2"/>`,
          pf6STxt(138, 108, '60°', 10, cS.tealInk, 'start'),
          pf6SBox(270, 96, 170, 40, cS.panel, cS.sep, 7),
          pf6STxt(355, 113, 'W = 10 × 5 × cos 60°', 10.5, cS.ink),
          pf6STxt(355, 129, '= 50 × 0.5 = 25 J', 10.5, cS.ink, 'middle', '700'),
        ]) }] },
      ] },
      { level: 'L4', questions: [
        { q: 'The 10 N at 60° push books 25 J over 5 m. Predict the work when (i) the displacement alone doubles to 10 m; (ii) the force alone doubles to 20 N; (iii) both double; (iv) the angle changes while F and s stay put.', solution: [
          'Split: at fixed θ the law W = F s cos θ is linear in F and in s — track each change separately.',
          'Take (i): doubling s doubles W — 2 × 25 = 50 J.',
          'Take (ii): doubling F doubles W — 2 × 25 = 50 J.',
          'Take (iii): both factors double, so W quadruples — 4 × 25 = 100 J.',
          'Take (iv): F and s are unchanged, so only cos θ rescales the entry — quote W = F s cos θ with the new angle and multiply.',
          'Check: write the law as (F cos θ) × s and the linearity is visible — two factors, each doubling doubles the product.',
        ], answer: '(i) 50 J; (ii) 50 J; (iii) 100 J; (iv) rescale by the new cos θ' },
        { q: 'The same 10 N force acts over the same 5 m displacement while the angle θ climbs the ladder 0°, 60°, 90°, 180°. Book the work at each rung and state the pattern the ladder shows.', solution: [
          'Split: only cos θ changes from rung to rung — F = 10 N and s = 5 m are fixed, so the aligned cap is 50 J.',
          'Take 0°: cos 0° = 1, W = 10 × 5 × 1 = 50 J — full credit, the force fully aligned.',
          'Take 60°: cos 60° = 0.5, W = 10 × 5 × 0.5 = 25 J — half pay.',
          'Take 90°: cos 90° = 0, W = 10 × 5 × 0 = 0 J — the bystander rung, however strong the force.',
          'Take 180°: cos 180° = −1, W = 10 × 5 × (−1) = −50 J — the full debit, the force fully opposed.',
          'Check: the ladder slides from +F s through 0 down to −F s — the two pinned caps of work, with the cosine carrying the whole descent.',
        ], answer: '50 J, 25 J, 0 J, −50 J — the cosine carries work from +F s down to −F s', figures: [{ caption: 'The θ-ladder on the fixed 10 N and 5 m: four angles, four cosines, and the work sliding from 50 J through 25 J and 0 J to −50 J.', svg: pf6SSvg(480, 224, 'A four-rung ladder table for a 10 newton force over 5 metres: at 0 degrees the work is 50 joules, at 60 degrees 25 joules, at 90 degrees 0 joules, and at 180 degrees minus 50 joules.', [
          pf6STxt(240, 20, 'The θ-ladder: 10 N over 5 m at four angles', 12, cS.tealInk, 'middle', '700'),
          pf6SBox(40, 38, 110, 28, cS.panel, cS.sep, 6),
          pf6STxt(95, 57, 'θ = 0°', 11, cS.ink, 'middle', '700'),
          pf6STxt(205, 57, 'cos 0° = 1', 11, cS.ink),
          pf6STxt(360, 57, 'W = 10 × 5 × 1 = 50 J', 11, cS.green, 'middle', '700'),
          pf6SLine(46, 76, 434, 76, cS.sep, 1.5),
          pf6SBox(40, 80, 110, 28, cS.panel, cS.sep, 6),
          pf6STxt(95, 99, 'θ = 60°', 11, cS.ink, 'middle', '700'),
          pf6STxt(205, 99, 'cos 60° = 0.5', 11, cS.ink),
          pf6STxt(360, 99, 'W = 10 × 5 × 0.5 = 25 J', 11, cS.green, 'middle', '700'),
          pf6SLine(46, 118, 434, 118, cS.sep, 1.5),
          pf6SBox(40, 122, 110, 28, cS.panel, cS.sep, 6),
          pf6STxt(95, 141, 'θ = 90°', 11, cS.ink, 'middle', '700'),
          pf6STxt(205, 141, 'cos 90° = 0', 11, cS.ink),
          pf6STxt(360, 141, 'W = 10 × 5 × 0 = 0 J', 11, cS.amber, 'middle', '700'),
          pf6SLine(46, 160, 434, 160, cS.sep, 1.5),
          pf6SBox(40, 164, 110, 28, cS.panel, cS.sep, 6),
          pf6STxt(95, 183, 'θ = 180°', 11, cS.ink, 'middle', '700'),
          pf6STxt(205, 183, 'cos 180° = −1', 11, cS.ink),
          pf6STxt(360, 183, 'W = 10 × 5 × (−1) = −50 J', 11, cS.red, 'middle', '700'),
          pf6STxt(240, 212, 'same 10 N and same 5 m — only θ changes', 10.5, cS.tealInk, 'middle', '700'),
        ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'On the 10 N, 60°, 5 m register, show that the two readings W = (F cos θ) s and W = F (s cos θ) land on the same 25 J, and say in one sentence each what the reading means physically.', solution: [
          'Split: evaluate each reading on its own terms, then compare.',
          'Take reading one: the along-displacement force component is F cos θ = 10 × 0.5 = 5 N, so W = 5 × 5 = 25 J — the paying slice of the force, times the whole displacement.',
          'Take reading two: the along-force slice of the displacement is s cos θ = 5 × 0.5 = 2.5 m, so W = 10 × 2.5 = 25 J — the whole force, times the paying slice of the displacement.',
          'So, the two readings agree to the joule — multiplication commutes, and the dot product W = F·s is exactly this fairness written in vector dress.',
          'Check: 5 × 5 = 25 and 10 × 2.5 = 25 — same product, rearranged factors, one ledger entry.',
        ], answer: '(F cos θ) s = 5 N × 5 m = 25 J and F (s cos θ) = 10 N × 2.5 m = 25 J — one number, two honest readings' },
        { q: 'A hauler pulls a crate with a steady 10 N force along the motion while 4 N of friction opposes it; the crate moves 3 m. Book the work of each force, then show the net work equals (ΣF)·s.', solution: [
          'Split: book each force by its own angle, then add the entries and compare with the net force\u2019s single entry.',
          'Take the hauler: θ = 0°, W = 10 × 3 × 1 = +30 J.',
          'Take friction: θ = 180°, W = 4 × 3 × (−1) = −12 J — the pinned friction register.',
          'So, the ledger\u2019s total is +30 − 12 = +18 J.',
          'Check by the net force: the forces lie on one line, so ΣF = 10 − 4 = 6 N along the motion, and (ΣF)·s = 6 × 3 = 18 J — the same total, computed in one multiplication.',
          'Check: work adds like signed money, which is why the sum can be taken entry by entry or net-force at once — both routes are the dot product at work.',
        ], answer: '+30 J and −12 J; net work +18 J = (10 − 4) N × 3 m' },
      ] },
      { level: 'L6', questions: [
        { q: 'A trunk lands on a conveyor belt and skids while the belt drags it up to speed. Kinetic friction on the trunk is 4 N, pointing forward — the direction the belt runs. In the ground frame the trunk moves 3 m forward while it skids; in the belt\u2019s frame the trunk slips 3 m backward over the belt. Book friction\u2019s work in both frames and state the honest law this exhibit proves.', solution: [
          'Split: the force first, the displacements second — the two frames must agree on one and will disagree on the other.',
          'Take the force: both frames are inertial, and inertial frames agree on forces — friction is 4 N forward in each.',
          'Take the ground frame: the trunk\u2019s displacement is 3 m forward, along the friction — θ = 0° and W = 4 × 3 × 1 = +12 J.',
          'Take the belt frame: the trunk\u2019s displacement is 3 m backward over the belt, against the friction — θ = 180° and W = 4 × 3 × (−1) = −12 J.',
          'So, the same 4 N friction books +12 J for the ground observer and −12 J for the belt observer — opposite signs, both honest.',
          'Check: the law the exhibit proves — work is not frame-invariant; the force is common property, the displacement is the frame\u2019s own measurement, and every energy ledger must be kept in one declared frame from first entry to last.',
        ], answer: '+12 J in the ground frame; −12 J in the belt frame — same force, different displacements, work frame-dependent' },
        { q: 'Two traps claim beginners every season: (i) using sin θ where cos θ belongs; (ii) using distance travelled along the path where displacement belongs. For each trap, exhibit one register from this lesson where the two answers differ, and give the honest booking.', solution: [
          'Split: one trap per clause of the law — the cosine and the displacement.',
          'Take trap one: the 10 N at 60° over 5 m push. The sine route gives 10 × 5 × sin 60° = 43.3 J; the honest cosine route gives 10 × 5 × cos 60° = 25 J. The sine priced the perpendicular component F sin θ, which makes 90° with the motion and books zero — the cosine is the only paying witness.',
          'Take trap two: a stone whirred in a level circle travels a long path while returning again and again to where it was. Its displacement between any two nearly-matching points can be far shorter than the path — and over a whole lap it is zero, so the string\u2019s pull books W = 0 no matter how many metres the stone logged. Distance along the path is not s.',
          'So, both traps fall to the same discipline: quote W = F s cos θ before substituting — the law asks for the cosine of the angle and the displacement vector, nothing else.',
          'Check: 25 J against 43.3 J, and 0 J against a lap of path — in each pair only one number is physics.',
        ], answer: 'cos not sin (25 J, not 43.3 J); displacement not path distance (0 J over a full lap)' },
      ] },
    ] },
  ],
}


/* ================================================================== */
/* lesson 6.1 — from docs/research/pf-ch06-wip/part-pf602.ts */
/* ================================================================== */

const cT = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const fT = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf6TSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf6TTxt = (x: number, y: number, s: string, size = 13, color = cT.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fT}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf6TLine = (x1: number, y1: number, x2: number, y2: number, color = cT.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf6TBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf6TCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf6TArrow = (x1: number, y1: number, x2: number, y2: number, color = cT.ink, w = 2.5): string =>
  pf6TLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf602: Lesson = {
  id: 'pf-energy-forms-and-conservation',
  number: '6.2',
  title: 'Energy Forms and Conservation',
  concepts: ['kinetic energy', 'potential energy', 'work-energy theorem', 'conservative force', 'law of conservation of energy', 'free-fall energy ledger', 'work done by gravity', 'interacting-force pairs'],
  objectives: [
    'Compute kinetic energy from mass and speed with KE = ½mv², and predict the fourfold growth that doubling the speed forces',
    'State the work-energy theorem exactly and convert net work into speed changes through W_net = ΔKE, forwards and backwards',
    'Book the work gravity does on rising and falling loads with W = ±mgh, and test any force for path independence with the conservative-force rules',
    'Run the free-fall energy ledger, splitting mgh into PE and KE at every rung of a fall and reading v = √(2gh) off the ground rung',
    'Decide whose work moves in an interacting-force pair, from the zero-work wall to the skater pair with equal momenta but unequal kinetic energies',
  ],
  prerequisites: ['pf-work-and-its-angle'],
  sources: ['cengage-p1-work-energy-power', 'ncert-class9-work-energy'],
  blocks: [
    { kind: 'heading', text: 'From the Transfer Slip to the Account' },
    { kind: 'para', text: 'The last lesson, Work and Its Angle (pf-work-and-its-angle), priced the only transaction mechanics recognises: work, the force-times-displacement product a force writes when it actually moves its body along the line of push. Work came out as the transfer slip of the subject — the receipt a force issues for motion successfully delivered, signed positive for pushes that help and negative for drags that fight. But a receipt records a payment; it never says what was bought. This lesson names the purchase. What a force buys when it does work is energy: the body that took the push comes away holding something new and spendable, something it can cash later for motion, for height, for heat. Work is the transaction; energy is the account it credits.' },
    { kind: 'para', text: 'Energy itself is defined the school way: the capacity of a body to do work, and so it is booked in the same joule that priced work — one joule being one newton pushing through one metre. What makes energy the deeper quantity is that it survives the transaction. Work moves energy from one account to another, and the energy keeps its identity as it travels: a falling body converts motion into height and back again, a burning muscle converts a chemical deposit into motion and heat, and the books never lose a joule in the exchange. The school census of the forms is worth carrying whole: kinetic energy, gravitational potential energy, elastic energy, heat, chemical energy, electrical energy and light. This chapter tracks the mechanical pair — kinetic and gravitational potential — because they are the two forms a falling, lifting, sliding world converts most visibly, and every gravitational sum from here to the end of the chapter runs on the pinned g = 9.8 m/s².' },
    { kind: 'table', caption: 'The forms census: seven accounts energy keeps, and how this chapter books them', head: ['Form', 'Where it hides in daily life', 'This chapter’s booking'], rows: [
      ['kinetic', 'anything moving — a rolling ball, a rushing wind, a running dog', 'the tracked form: KE = ½mv², booked in joules'],
      ['gravitational potential', 'height — water behind a dam, a book on a shelf, you on a staircase', 'the tracked form: PE = mgh against the pinned g = 9.8 m/s²'],
      ['elastic', 'stretched rubber, squeezed springs, a drawn bow', 'named here; the spring account opens in the deep book'],
      ['heat', 'rubbed hands, braked cars, every friction bill ever paid', 'the tax energy pays when non-conservative forces take their cut'],
      ['chemical', 'food, fuel, the glucose in a working muscle', 'the wallet the body spends from'],
      ['electrical', 'currents in wires, the grid behind every switch', 'a later book’s account'],
      ['light', 'sunlight, a lamp, the glow of anything hot', 'a later book’s account'],
    ] },
    { kind: 'para', text: 'Read the census as accounts in one bank rather than seven different substances, because that is the law’s whole claim. The same joule that sits in a lifted brick can be paid out as motion when the brick drops, as heat when it lands and skids, as sound in the thud. Forms are costumes; energy is the wearer. The chapter’s job, from here to the conservation ledger, is to show the two tracked costumes changing into each other so cleanly that the total never wobbles — and to name honestly the tax collector (friction, air) that quietly skims every real-world transfer.' },

    { kind: 'heading', text: 'Kinetic Energy and the Square of Speed' },
    { kind: 'para', text: 'The first tracked form is the energy a body holds purely because it is moving. Kinetic energy is defined as half the mass times the square of the speed, and the formula repays a slow reading. Mass enters plainly: twice the mass, twice the energy. Speed enters squared, and that innocent exponent is the most examined character in the whole chapter. The formula also fixes two quiet facts: kinetic energy is a scalar, carrying no direction at all, and it can never be negative, because mass is positive and a square is never less than zero — a body can hold zero kinetic energy, but no body holds a debt of it.' },
    { kind: 'equation', latex: 'KE = \\tfrac{1}{2}\\,m v^2', note: 'The energy of motion: mass m in kilograms, speed v in metres per second, kinetic energy KE in joules. The speed enters squared — the whole chapter’s favourite trap lives in that exponent.' },
    { kind: 'para', text: 'The square of speed is easiest to trust through numbers. A 2 kg ball rolling at 3 m/s carries $KE = \\tfrac{1}{2} \\times 2 \\times 3^2 = 9\\ \\text{J}$ — nine joules of spendable motion. Now double the speed to 6 m/s and run the same formula: $KE = \\tfrac{1}{2} \\times 2 \\times 6^2 = 36\\ \\text{J}$. Four times the old value, not twice it, because the speed doubled inside a square. This is the v² law: double the speed and the kinetic energy quadruples; triple it and the energy is nine times; halve it and the energy falls to a quarter. Nothing about the mass changed between the two readings — the extra twenty-seven joules were bought purely with speed, and they were bought at a steep exchange rate.' },
    { kind: 'para', text: 'The v² law has a consequence you can feel from the driver’s seat. Stopping a body means draining its kinetic energy, and brakes drain energy roughly at a steady rate — a steady drag force over the stopping distance. If the speed doubles, the energy to drain quadruples, and the drag force being what it is, the distance must stretch to about four times what it was. This is why safe following distance grows much faster than speed: the 3 m/s ball needs a short slide to stop, the 6 m/s ball a slide four times as long. Every road-safety argument about speeding is the v² law wearing a uniform.' },
    { kind: 'callout', tone: 'warn', title: 'The square is the trap', text: 'The classic error is reading KE off the speed linearly: doubled speed, doubled energy — wrong. KE = ½mv² charges the SQUARE of the speed: doubled speed quadruples the KE, tripled speed makes it nine times, halved speed cuts it to a quarter. The same trap in reverse ruins stopping-distance questions: at the same braking force the stopping distance follows the KE, so it too quadruples when the speed doubles. Quote the formula, square the factor, then answer.' },
    { kind: 'para', text: 'Where does the formula come from? Not from thin air and not from a definition to memorise blind: kinetic energy is the work ledger of the speed-up itself. Accelerate any body from rest to speed v and the net force that did the accelerating wrote a work receipt along the way; the astonishing, checkable fact is that the receipt always reads the same number for the same final speed, whatever the force and however long the push. That number is half mv squared. The derivation below runs the bookkeeping in four honest lines from the second law, and it is worth reproducing in full because every examination that asks "where does ½mv² come from" wants exactly these moves.' },
    { kind: 'derivation', title: 'Kinetic energy is the work of speeding up', statement: 'Show that the work needed to accelerate a body of mass m from rest to speed v equals ½mv², using W = Fs with F = ma and v² = 2as.', steps: [
      { label: 'Start from the second law', formula: 'F = ma', explanation: 'The net force that accelerates the body from rest is fixed by the second law: force equals mass times the uniform acceleration a it produces. This is the F that will do the work.' },
      { label: 'Write the work over the speed-up distance', formula: 'W = Fs = ma\\,s', explanation: 'The force acts while the body covers the distance s, so the work it writes is force times distance — with F = ma substituted straight in.' },
      { label: 'Trade the acceleration for the speed', formula: 'v^2 = 2as \\quad \\Rightarrow \\quad as = \\tfrac{v^2}{2}', explanation: 'The motion equation for a body speeding uniformly from rest to v over distance s reads v² = 2as — the link that lets distance and acceleration retire from the ledger in favour of the speed alone.' },
      { label: 'Substitute and read the account', formula: 'W = m\\,as = \\tfrac{1}{2}mv^2', explanation: 'Replacing as by v²/2 collapses the whole speed-up receipt to one half mv squared — whatever force achieved it, whatever distance it took. That invariant receipt is named the kinetic energy.' },
    ], result: 'The work done accelerating a body from rest to speed v is KE = ½mv² — kinetic energy is acceleration work, stored in motion itself.' },
    { kind: 'para', text: 'So the formula is not a convention; it is an invoice. Every joule of kinetic energy a body carries is a joule some force paid in while speeding it up, and the derivation shows the payment surviving unchanged under every reshuffling of force and distance. Keep this origin in view whenever the formula feels arbitrary: kinetic energy is the memory of the work it took to get moving, exactly as the next section’s potential energy will be the memory of the work it took to get high. Motion and height are the two places a mechanical body files its receipts — and the two halves of the conservation ledger this lesson is building towards.' },

    { kind: 'heading', text: 'The Work-Energy Theorem' },
    { kind: 'para', text: 'Kinetic energy and work speak the same language — joules — and the sentence that joins them is the work-energy theorem, the bookkeeping engine of this whole chapter. It says: the net work done on a body equals the change in the body’s kinetic energy. Whatever crowd of forces acts — pushes, drags, gravity, friction — add their works with their signs to get the net, and that net is exactly what shows up on the motion side as a gain or loss of KE. No force is asked to explain itself separately; only the signed total is audited. The theorem is one line, and it converts work problems into speed problems and back again.' },
    { kind: 'equation', latex: 'W_{\\text{net}} = \\Delta KE = \\tfrac{1}{2}mv^2 - \\tfrac{1}{2}mv_0^2', note: 'The work-energy theorem: the signed sum of all works done on a body equals the final kinetic energy minus the initial kinetic energy. One subtraction of energies replaces the whole history of accelerations.' },
    { kind: 'para', text: 'Watch the engine run once on the register’s own numbers. A 4 kg crate on frictionless ice starts from rest; a net force of 10 N drives it through 5 m. The net work is $W = 10 \\times 5 = 50\\ \\text{J}$, and the theorem books it as kinetic energy: the crate finishes with KE = 50 J. Convert that to speed through KE = ½mv²: fifty joules on four kilograms gives $v^2 = 2 \\times 50/4 = 25$, so the crate arrives at 5 m/s. Notice what the theorem skipped: no acceleration was computed, no clock was consulted, the time of the push never mattered. Force and distance collapsed into one number, and the number turned directly into a speed.' },
    { kind: 'para', text: 'The word net deserves its own minute, because examinations hide their difficulty inside it. Perpendicular forces — the normal force under a sliding crate, the sideways push that steers it — do zero work and never appear in the sum at all. Opposing forces, friction above all, enter with their negative signs and shrink the net. The theorem bills the signed total, not the effort: a hundred joules of pushing against ninety joules of friction leaves a net of ten joules, and only those ten convert into speed. Keeping the signs honest is the whole discipline; the arithmetic itself is one subtraction.' },
    { kind: 'para', text: 'The theorem also runs backwards, and the backward run is its quiet superpower. If you know how much kinetic energy a body must lose — a car braking to a halt — the theorem hands you the net work the brakes must write, and dividing by the braking force hands you the distance. No kinematics, no time, no acceleration profile: energy in, distance out. This is why the theorem is the chapter’s engine rather than one more formula: every ledger entry that follows — gravity’s work, the free-fall account, the skater pair — is the same one line, W_net = ΔKE, worn in different costumes.' },
    { kind: 'callout', tone: 'insight', title: 'One net, no itemisation', text: 'The work-energy theorem audits only the NET work. Zero-work forces (perpendicular pushes, the motionless wall) never enter the books; opposing forces enter as negative; a gross push against gross friction collapses to the small signed difference that alone changes the speed. When a question lists five forces, do not compute five speeds — sum five works, then apply one theorem.' },

    { kind: 'heading', text: 'Work Done by Gravity, and the Conservative Map' },
    { kind: 'para', text: 'Now price the most familiar force of all. Gravity pulls each body straight down with the force mg, so when a body rises through a height h, gravity points against the motion and books $W = -mgh$ — negative work, energy taken out of the body. When a body falls through h, gravity points with the motion and books $W = +mgh$ — positive work, energy paid in. For the register’s 2 kg load, each 5 m leg bills exactly 2 × 9.8 × 5 = 98 J, minus rising and plus falling. The sign is decided by one question only: did the body move with gravity or against it?' },
    { kind: 'equation', latex: 'W_{\\text{gravity}} = \\pm\\, m g h', note: 'The work gravity books on any rise or fall through height h: minus mgh rising (against the pull), plus mgh falling (with it). With g = 9.8 m/s², a 2 kg load through 5 m bills ±98 J.' },
    { kind: 'para', text: 'The remarkable clause is not the size of the bill but what it ignores: the route. Raise the 2 kg load 5 m by a lift, by a staircase, by a switchback ramp — gravity’s receipt reads −98 J on every one of them, because gravity never asks how far you travelled sideways, only how much height you changed. Send the load back down any road you like and gravity refunds +98 J. A full round trip of 5 m up and 5 m down nets zero: minus ninety-eight plus plus ninety-eight, books balanced exactly. Gravity’s work between two fixed points is decided by the endpoints alone.' },
    { kind: 'figure', caption: 'The conservative map: a straight ramp and a humped road join the same A and B through the same 5 m rise, so gravity books −98 J on both; friction, non-conservative, bills the road travelled and charges the hump extra.', svg: pf6TSvg(680, 420, 'Two-lane conservative map: lane 1 is a straight ramp from A up to B, lane 2 is a humped road between the same A and the same B; both rise 5 metres, gravity books minus 98 joules on both roads, while friction bills the road length and charges the humped road more.', [
      pf6TTxt(340, 28, 'Same end points, two roads', 16, cT.tealInk, 'middle', '700'),
      pf6TTxt(340, 46, 'gravity reads the endpoints; friction reads the road', 10.5, cT.ink),
      pf6TTxt(340, 78, 'lane 1 — the straight ramp', 12.5, cT.tealInk, 'middle', '700'),
      pf6TArrow(90, 150, 566, 83, cT.ink, 2.5),
      pf6TCircle(90, 150, 12, cT.panel2, cT.orange, 2),
      pf6TTxt(90, 154, 'A', 11, cT.ink, 'middle', '700'),
      pf6TCircle(590, 78, 12, cT.panel, cT.teal, 2),
      pf6TTxt(590, 82, 'B', 11, cT.ink, 'middle', '700'),
      pf6TTxt(90, 180, 'start', 10, cT.ink),
      pf6TTxt(614, 82, 'finish', 10, cT.ink, 'start'),
      pf6TTxt(330, 140, 'rise 5 m', 10, cT.tealInk),
      pf6TTxt(340, 248, 'lane 2 — the humped road', 12.5, cT.tealInk, 'middle', '700'),
      pf6TLine(90, 350, 180, 302, cT.teal, 2.2),
      pf6TLine(180, 302, 270, 274, cT.teal, 2.2),
      pf6TLine(270, 274, 340, 266, cT.teal, 2.2),
      pf6TLine(340, 266, 410, 274, cT.teal, 2.2),
      pf6TLine(410, 274, 480, 302, cT.teal, 2.2),
      pf6TArrow(480, 302, 566, 281, cT.teal, 2.2),
      pf6TCircle(90, 350, 12, cT.panel2, cT.orange, 2),
      pf6TTxt(90, 354, 'A', 11, cT.ink, 'middle', '700'),
      pf6TCircle(590, 278, 12, cT.panel, cT.teal, 2),
      pf6TTxt(590, 282, 'B', 11, cT.ink, 'middle', '700'),
      pf6TTxt(90, 378, 'start', 10, cT.ink),
      pf6TTxt(614, 282, 'finish', 10, cT.ink, 'start'),
      pf6TTxt(330, 332, 'same rise: 5 m', 10, cT.tealInk),
      pf6TBox(60, 390, 280, 26, cT.panel, cT.amber, 6),
      pf6TTxt(200, 408, 'gravity: −98 J on both roads', 11, cT.ink, 'middle', '700'),
      pf6TBox(360, 390, 260, 26, cT.paper, cT.sep, 6),
      pf6TTxt(490, 408, 'friction: bills the road', 11, cT.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Figure 2 draws the comparison as two lanes between the same towns A and B. Lane 1 is the straight ramp; lane 2 is the humped road that climbs, dips and climbs again before arriving at the identical finish. Gravity’s ledger is identical on the two lanes — minus 98 J for the same 5 m of rise between the same endpoints — because at every instant gravity bills only the vertical slice of the motion, and the vertical slices total one and the same 5 m on both roads. Friction is the opposite character: it bills every metre actually travelled, so the humped road pays friction strictly more than the ramp. Two forces, two account styles: one reads only the endpoints, the other reads the whole journey.' },
    { kind: 'callout', tone: 'definition', title: 'Conservative and non-conservative forces', text: 'A force is conservative when the work it does on a body moving between two points is independent of the path taken — equivalently, when its net work over any closed round trip is zero. Gravity is the textbook conservative force: ±mgh between fixed endpoints, net zero over any up-and-back loop. A force is non-conservative when the work depends on the path taken: friction is the textbook case, billing every metre and never refunding — over a closed trip its work is negative, the energy gone to heat.' },
    { kind: 'table', caption: 'Two account styles: the conservative bill against the non-conservative bill', head: ['Question put to the force', 'Gravity — conservative', 'Friction — non-conservative'], rows: [
      ['work between two fixed points', 'one number, −98 J, whichever road joins them', 'depends on the road — the longer the path, the bigger the bill'],
      ['work over a closed round trip', 'exactly zero — up 5 m (−98 J) then down 5 m (+98 J)', 'strictly negative — 4 N over 5 m out and 5 m back bills −40 J'],
      ['what the bill depends on', 'only the height change between the endpoints', 'every metre of the path actually travelled'],
    ] },
    { kind: 'para', text: 'The classification is not a badge of honour; it is an operating licence, and the next section cashes it. Because gravity is conservative, it is allowed its own energy account: potential energy, an entry booked by position alone, valid because the route does not matter. Because friction is non-conservative, it is barred from such an account — its work must be computed honestly from the path travelled every single time, and its takings appear as heat, the form no mechanical ledger can spend again. Every force you will meet sorts into these two families, and knowing the family of a force tells you instantly how its bill may be computed.' },

    { kind: 'heading', text: 'Potential Energy: Work Stored Against Gravity' },
    { kind: 'para', text: 'Lift the register’s 2 kg load slowly through 5 m and watch the books. Your hand pushes up with about mg = 19.6 N and does +98 J of work; gravity pulls down and books −98 J; the kinetic energy never changes because the speed never changes. The ninety-eight joules did not vanish — they are on deposit in the load’s new position, refundable the moment the load is released. That deposit is gravitational potential energy, and its formula is $PE = mgh$: mass times g times the height above the level you chose. For the shelf load, PE = 2 × 9.8 × 5 = 98 J — the exact memory of the work the lift spent against gravity.' },
    { kind: 'equation', latex: 'PE = m g h', note: 'Gravitational potential energy: the work stored by raising mass m through height h against gravity. With g = 9.8 m/s², 2 kg on a 5 m shelf holds PE = 98 J — the lift’s work, on deposit.' },
    { kind: 'para', text: 'One clause of the formula needs honest reading: the h. Height is measured from a zero level that YOU choose — the floor, the shelf, the tabletop, sea level — and physics does not care which, so long as the choice stays fixed for the whole problem. Change the zero level and every PE changes by the same constant, but every difference of PE between two rungs stays exactly as it was, and it is differences that the ledger ever cashes: a load released from a shelf delivers mg × (the drop), whatever you called zero. The classic examination error is switching zero levels mid-problem — booking the top against the floor and the halfway rung against the table — and watching an imaginary 392 J evaporate. Choose one zero, write it down, and keep the whole ledger on it.' },
    { kind: 'para', text: 'Gravity is not the only conservative force with a storage account, and one honest paragraph of taster belongs here. A stretched spring also does work that depends only on endpoints — compress it and release it, and it hands back what you paid in — so it too is conservative, and the energy stored in a stretched or squeezed spring is called elastic potential energy. Every toy that runs on a wound or pressed spring is cashing that account. The full spring ledger, with its own formula and its own curves, is the deep book’s business in a later lesson; for now take the pattern, which is the same as gravity’s: conservative work in, position stores it, motion refunds it. Storage, not substance — that is what potential means.' },
    { kind: 'callout', tone: 'insight', title: 'Potential energy is stored work, not stored force', text: 'A load on a shelf holds 98 J of potential energy while exerting no push of its own along the shelf. The deposit is the work the lift did against gravity, parked in the arrangement of the load and the Earth. Potential energy belongs to the system (load plus Earth), is booked against a chosen zero level, and is refundable as kinetic energy the moment gravity gets its way.' },

    { kind: 'heading', text: 'The Conservation Ledger: A Fall from Twenty Metres' },
    { kind: 'para', text: 'Every piece is now on the table: kinetic energy from motion, potential energy from height, gravity booking ±mgh on every leg, and a theorem that converts net work into speed. The law they assemble is the law of conservation of energy, the deepest single sentence in school physics: energy is neither created nor destroyed; it only changes from one form into another; and in a closed system the total never changes. For the mechanical pair this chapter tracks, the law reads PE + KE = a constant — wherever the body is in its fall, however the split runs, the sum holds steady. What one account loses, the other gains, joule for joule.' },
    { kind: 'callout', tone: 'theorem', title: 'The law of conservation of energy', text: 'Energy can neither be created nor destroyed: it changes only from one form to another, and the total energy of a closed system is constant. In free fall under gravity (air ignored), the conversion runs gravitational potential energy into kinetic energy and back, and the sum PE + KE keeps one fixed value at every instant of the motion.' },
    { kind: 'figure', caption: 'The free-fall ledger for a 2 kg load dropped from 20 m: at the top all 392 J is PE; halfway the split is 196 J PE plus 196 J KE; at the ground all 392 J is KE at 19.8 m/s — the total holds 392 J at every rung.', svg: pf6TSvg(680, 460, 'Free-fall energy ledger for a 2 kg load dropped from 20 metres: at the top PE is 392 joules and KE zero; halfway down PE is 196 and KE 196; at the ground PE is zero and KE 392 joules at 19.8 metres per second; the total stays 392 joules at every rung.', [
      pf6TTxt(340, 30, 'The free-fall ledger (2 kg, g = 9.8 m/s²)', 16, cT.tealInk, 'middle', '700'),
      pf6TTxt(340, 48, 'one total, split two ways at every rung', 10.5, cT.ink),
      pf6TTxt(130, 82, '2 kg', 11, cT.ink),
      pf6TLine(130, 100, 130, 405, cT.ink, 2.5),
      pf6TLine(130, 105, 266, 105, cT.teal, 1.5, '5 4'),
      pf6TLine(130, 240, 266, 240, cT.teal, 1.5, '5 4'),
      pf6TLine(130, 375, 266, 375, cT.teal, 1.5, '5 4'),
      pf6TTxt(112, 109, 'h = 20 m', 10.5, cT.tealInk, 'end'),
      pf6TTxt(112, 244, 'h = 10 m', 10.5, cT.tealInk, 'end'),
      pf6TTxt(112, 379, 'h = 0 m', 10.5, cT.tealInk, 'end'),
      pf6TArrow(150, 150, 150, 205, cT.red, 2.2),
      pf6TTxt(163, 182, 'fall', 10, cT.red, 'start'),
      pf6TCircle(130, 105, 10, cT.panel2, cT.orange, 2),
      pf6TCircle(130, 240, 10, cT.panel2, cT.orange, 2),
      pf6TCircle(130, 375, 10, cT.panel2, cT.orange, 2),
      pf6TBox(270, 70, 390, 70, cT.paper, cT.sep),
      pf6TTxt(284, 92, 'top — the rung of release', 11.5, cT.tealInk, 'start', '700'),
      pf6TLine(397, 100, 397, 130, cT.sep, 1.5),
      pf6TLine(530, 100, 530, 130, cT.sep, 1.5),
      pf6TTxt(333, 122, 'PE 392 J', 12.5, cT.ink, 'middle', '700'),
      pf6TTxt(463, 122, 'KE 0 J', 12.5, cT.ink, 'middle', '700'),
      pf6TTxt(595, 122, 'total 392 J', 12.5, cT.ink, 'middle', '700'),
      pf6TBox(270, 205, 390, 70, cT.panel, cT.sep),
      pf6TTxt(284, 227, 'halfway — the split rung', 11.5, cT.tealInk, 'start', '700'),
      pf6TLine(397, 235, 397, 265, cT.sep, 1.5),
      pf6TLine(530, 235, 530, 265, cT.sep, 1.5),
      pf6TTxt(333, 257, 'PE 196 J', 12.5, cT.ink, 'middle', '700'),
      pf6TTxt(463, 257, 'KE 196 J', 12.5, cT.ink, 'middle', '700'),
      pf6TTxt(595, 257, 'total 392 J', 12.5, cT.ink, 'middle', '700'),
      pf6TBox(270, 340, 390, 70, cT.paper, cT.sep),
      pf6TTxt(284, 362, 'ground — the rung of arrival', 11.5, cT.tealInk, 'start', '700'),
      pf6TLine(397, 370, 397, 400, cT.sep, 1.5),
      pf6TLine(530, 370, 530, 400, cT.sep, 1.5),
      pf6TTxt(333, 392, 'PE 0 J', 12.5, cT.ink, 'middle', '700'),
      pf6TTxt(463, 392, 'KE 392 J', 12.5, cT.ink, 'middle', '700'),
      pf6TTxt(595, 392, 'total 392 J', 12.5, cT.ink, 'middle', '700'),
      pf6TLine(50, 405, 240, 405, cT.ink, 3),
      pf6TLine(70, 405, 62, 413, cT.ink, 1.5),
      pf6TLine(100, 405, 92, 413, cT.ink, 1.5),
      pf6TLine(130, 405, 122, 413, cT.ink, 1.5),
      pf6TLine(160, 405, 152, 413, cT.ink, 1.5),
      pf6TTxt(210, 430, 'ground', 10.5, cT.ink),
      pf6TBox(270, 425, 390, 26, cT.panel, cT.amber, 6),
      pf6TTxt(465, 443, 'the total never moves: 392 J at every rung', 11.5, cT.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Figure 1 runs the law on the register’s own fall: a 2 kg stone released from rest 20 m above the ground, air ignored, g = 9.8 m/s². Book the total first, from the top rung, where all the energy is potential: PE = mgh = 2 × 9.8 × 20 = 392 J, KE = 0, total 392 J. That one number is now the fixed balance of the whole account. At the halfway rung, 10 m up, the potential part has halved to 2 × 9.8 × 10 = 196 J, and conservation hands the missing half to motion: KE = 392 − 196 = 196 J. At the ground rung the potential column is empty and the whole 392 J sits in the kinetic column. Three rungs, one total — the split moves, the balance never does.' },
    { kind: 'table', caption: 'The 20 m ledger rung by rung (2 kg, g = 9.8 m/s², air ignored)', head: ['Rung', 'Height h (m)', 'PE (J)', 'KE (J)', 'Total (J)'], rows: [
      ['top — release', '20', '392', '0', '392'],
      ['halfway', '10', '196', '196', '392'],
      ['ground', '0', '0', '392', '392'],
    ] },
    { kind: 'para', text: 'The ledger even converts to speeds without any kinematics at all. At the halfway rung the stone holds KE = 196 J, and KE = ½mv² with m = 2 gives $v^2 = 196$, so the speed there is exactly 14 m/s. At the ground the full 392 J of kinetic energy gives $v^2 = 392$, so the landing speed is √392 ≈ 19.8 m/s. Both readings are the same formula wearing two heights, and collecting the pair into one line gives the fall-speed register: $v = \\sqrt{2gh}$ — the speed after falling through h from rest, drawn straight from the ledger with no clock and no acceleration. Double the height and the speed does not double; it multiplies by √2, the square root quietly inherited from the v² inside the energy.' },
    { kind: 'formula', name: 'Speed from the fall ledger', latex: 'v = \\sqrt{2gh}', note: 'The ground speed of a body released from rest through height h with air ignored: read KE = mgh from the ledger, then solve ½mv² = mgh. For h = 20 m, g = 9.8: v = √392 ≈ 19.8 m/s; for h = 10 m: v = 14 m/s exactly.' },
    { kind: 'para', text: 'One honesty clause closes the ledger. Real falls carry air resistance, and air is friction wearing the sky: a non-conservative drag that books negative work on every metre of the path. The real stone lands a little slow of 19.8 m/s, the real ledger closes a little short of 392 J — and the missing joules are not destroyed. They appear as heat, a faint warming of the stone and the air, in exactly the amount the drag wrote off. The law of conservation of energy survives every such audit precisely because it counts heat as one of its forms; it is the tidy two-column mechanical ledger that leaks, never the energy itself. Ignoring air is not a lie but a clean first pass — the register states it openly at every fall.' },

    { kind: 'heading', text: 'Interacting-Force Pairs: Whose Work Moves?' },
    { kind: 'para', text: 'The third law of chapter 4 settled forces between two interacting bodies: they arrive as a pair, equal in size, opposite in direction — the skater pushes the wall and the wall pushes back. The energy books, however, do not pair so neatly. Work is force times the displacement of the point where the force acts, and the two bodies of a pair can move very differently while they push. Equal and opposite forces can therefore do unequal — even unequal-signed — works. The net work a pair delivers depends on how the contact points move relative to each other: when they separate, the pair does net positive work and motion appears; when they hold together, the pair’s works cancel to zero and nothing moves. Equal force, never equal work — that is the lesson of the pair.' },
    { kind: 'para', text: 'The cleanest first case is the wall. Push a wall with all your strength: the wall’s normal force pushes back on you with exactly the same newtons, yet the wall does zero work on you — its contact point never moves a single metre, and force times zero displacement is zero. The wall takes no energy from you and gives none back; it is a perfectly unbankable partner. What you feel as effort is your own muscles burning chemical energy into heat inside your body — a private transaction that never touches the wall’s books. Any force acting on a point that does not move — the normal force of a fixed floor on a standing box, the pull of a rigid tether on a parked cart — books exactly zero work, however large the force.' },
    { kind: 'para', text: 'Now the case with motion: two skaters on frictionless ice, masses 40 kg and 60 kg, standing at rest and pushing off each other. The pushes are a third-law pair — equal and opposite — yet the outcomes differ. The 40 kg skater glides away at 3 m/s and the 60 kg skater at 2 m/s, and the momenta book equal and opposite: 40 × 3 = 120 kg m/s one way, 60 × 2 = 120 kg m/s the other, the system’s total staying zero exactly as it began. The kinetic energies, though, refuse to match: half × 40 × 9 = 180 J for the lighter skater against half × 60 × 4 = 120 J for the heavier — 300 J of new motion in total, paid for by the pair’s own chemical push. Equal forces, unequal speeds (the lighter body accelerates more), equal and opposite momenta, unequal kinetic energies: one push, two ledgers, each answering a different question.' },
    { kind: 'callout', tone: 'insight', title: 'The pair-work rule', text: 'For any interacting pair, compare the motion of the two contact points while the forces act. Contact points at rest relative to each other (you and the wall): the pair’s net work is zero. Contact points separating (the two skaters): the pair does net positive work, converting chemical energy into the kinetic energies that appear. The size of the works differs whenever the bodies move differently — equal and opposite forces are equal and opposite in newtons only, never in joules.' },

    { kind: 'heading', text: 'The Register, Worked Three Ways' },
    { kind: 'example', title: 'The twenty-metre ledger, digit by digit', steps: [
      'Split: one 2 kg stone, one 20 m fall from rest, g = 9.8 m/s², air ignored — book the PE at each rung and let conservation hand out the KE.',
      'Top rung: PE = mgh = 2 × 9.8 × 20 = 392 J; released from rest, KE = 0; total 392 J.',
      'Take the halfway rung: PE = 2 × 9.8 × 10 = 196 J, so conservation books KE = 392 − 196 = 196 J.',
      'Check the halfway speed: KE = ½mv² = 196 gives v² = 196 and v = 14 m/s — and √(2 × 9.8 × 10) = 14 agrees exactly.',
      'So, the ground rung: PE = 0, KE = 392 J, and ½ × 2 × v² = 392 gives v = √392 ≈ 19.8 m/s — the v = √(2gh) register.',
      'Check: the total column read 392 J at every rung — the ledger never wobbled, which is the whole proof of conservation.',
    ], answer: 'rung by rung: 392 = 392 + 0 at the top, 392 = 196 + 196 halfway, 392 = 0 + 392 at the ground; landing speed 19.8 m/s' },
    { kind: 'example', title: 'The theorem turns fifty joules into five metres per second', steps: [
      'Split: net work first, then one application of the work-energy theorem.',
      'Take the net work: the 4 kg crate on frictionless ice starts from rest, and the 10 N net force drives it 5 m — W = Fs = 10 × 5 = 50 J.',
      'Now, apply the theorem: W_net = ΔKE, so ½ × 4 × v² − 0 = 50.',
      'So, v² = 2 × 50/4 = 25, and the crate arrives at v = 5 m/s.',
      'Check: kinematics lands in the same place — a = F/m = 2.5 m/s² and v² = 2as = 2 × 2.5 × 5 = 25. Two roads, one answer, and the theorem never needed a clock.',
    ], answer: 'net work 50 J; ΔKE = 50 J; v = 5 m/s' },
    { kind: 'example', title: 'The path-independence check', steps: [
      'Split: two legs for the 2 kg load — up 5 m and back down 5 m — and gravity’s receipt on each.',
      'Take leg 1 (rising): gravity opposes the lift, W = −mgh = −2 × 9.8 × 5 = −98 J, by lift, ladder or ramp alike.',
      'Take leg 2 (falling, by any route home): gravity assists, W = +mgh = +98 J.',
      'So, the round trip nets −98 + 98 = 0 J — gravity’s books balance exactly, which is the closed-loop test of a conservative force.',
      'Contrast friction on the same round trip: drag the load 5 m out and 5 m back against a steady 4 N drag and each leg bills −20 J — net −40 J, paid to heat. Path shape means nothing to gravity, everything to friction.',
    ], answer: 'gravity nets 0 J over the up-and-back trip (−98 J + 98 J); friction on the same trip would net −40 J' },
    { kind: 'para', text: 'Three worked registers, one habit running through all of them: book the energy total first, then read every speed and every work off the ledger instead of re-deriving the motion. The fall example filled a three-rung table; the theorem example turned one force-times-distance product into a landing speed in two lines; the path check settled a force’s whole character with a round trip. Examination questions on this chapter are these three moves in costume — fill a missing ledger entry, convert work to speed, classify a force — and the disciplined order never changes: total, split, read.' },

    { kind: 'heading', text: 'From How Much to How Fast' },
    { kind: 'para', text: 'The conservation law answers how much: how much kinetic energy a speed is worth, how much potential a height is worth, how much motion a fall from 20 m can fund — 392 J, every time, to the last joule. What it deliberately does not answer is how fast. The falling stone took its own sweet time converting the ledger; a faster conversion of the same 392 J would change nothing in the energy books. Rate is a separate question with a separate quantity — power, the rate at which work is done and energy is transferred — and it is the business of the next lesson, Power and the Kilowatt-Hour (pf-power-and-the-kilowatt-hour). Take the ledger with you: conservation fixes the size of every energy transaction you will ever book; power only prices the speed of the till.' },
    { kind: 'terms', items: [
      { term: 'kinetic energy', def: 'The energy a body holds because it is moving: KE = ½mv², a never-negative scalar in joules, quadrupling whenever the speed doubles.' },
      { term: 'potential energy', def: 'Work stored against a conservative force and refundable later: gravitational PE = mgh above the chosen zero level — 98 J for 2 kg lifted 5 m.' },
      { term: 'work-energy theorem', def: 'The net work done on a body equals the change in its kinetic energy: W_net = ΔKE — the one-line engine that converts work sums into speeds.' },
      { term: 'work done by gravity', def: 'Gravity’s bill on any rise or fall: W = −mgh rising, W = +mgh falling, decided only by the height change — ±98 J for each 5 m leg of the 2 kg register.' },
      { term: 'conservative force', def: 'A force whose work between two points is independent of the path (equivalently, zero over any closed round trip); gravity qualifies, friction does not.' },
      { term: 'non-conservative force', def: 'A force whose work depends on the path travelled — friction bills every metre and refunds nothing, its takings appearing as heat.' },
      { term: 'law of conservation of energy', def: 'Energy is neither created nor destroyed; it only changes form, and the total of a closed system is constant — PE + KE holds one fixed value through an air-free fall.' },
      { term: 'free-fall energy ledger', def: 'The rung-by-rung account of a fall: PE = mgh drains exactly as fast as KE = ½mv² fills, the total fixed (392 J for 2 kg from 20 m), speeds read off as v = √(2gh).' },
      { term: 'mechanical energy', def: 'The sum of the two tracked forms, kinetic plus potential; the account this chapter keeps, and the account friction and air resistance tax into heat.' },
      { term: 'interacting-force pair', def: 'A third-law pair of equal, opposite forces whose works need not match: the wall’s normal force does zero work on a motionless contact point, while a skater pair’s separating hands do net positive work.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'How this lesson is examined', text: 'Four question families cover the ground. Scaling: doubled speed means four times the KE (2 kg at 3 m/s is 9 J, at 6 m/s it is 36 J) — never twice. Theorem conversions: net work to speed through ½mv² (10 N over 5 m on 4 kg gives 50 J and 5 m/s), keeping the word net honest. Ledger fill-ins: PE = mgh at each rung, KE by subtraction, speeds by v = √(2gh) — the 2 kg fall from 20 m books 392 J, 196 + 196, and 19.8 m/s. Classification: gravity conservative (round trip zero, −98 J + 98 J), friction not (round trip negative), and any force on a motionless contact point — the wall — does zero work. State the sign of gravity’s work before any number: against the motion is negative.' },
    { kind: 'formula', name: 'Kinetic energy', latex: 'KE = \\dfrac{1}{2}mv^2', note: 'The energy of motion in joules: mass in kilograms, speed in metres per second, speed entering squared. Derived as the work of accelerating from rest: W = mas with v² = 2as.' },
    { kind: 'formula', name: 'Gravitational potential energy', latex: 'PE = mgh', note: 'The work stored by lifting mass m through height h against gravity, g = 9.8 m/s² in this chapter, h measured from the zero level you chose and kept fixed. 2 kg on a 5 m shelf: 98 J.' },
    { kind: 'quiz', items: [
      { q: 'A cart’s speed is doubled. Its kinetic energy becomes:', options: [
        'unchanged — speed does not enter the energy books',
        'twice the old value',
        'four times the old value',
        'half the old value',
      ], answer: 2, explain: 'KE = ½mv² charges the SQUARE of the speed: doubling v puts a factor of 2² = 4 into the energy, so the kinetic energy quadruples. The register makes it concrete: 2 kg at 3 m/s is 9 J, at 6 m/s it is 36 J. The "twice" answer forgets the square; the "half" answer inverts the law entirely.' },
      { q: 'The work-energy theorem states that the net work done on a body equals:', options: [
        'the body’s total energy at every instant',
        'the force times the time for which it acted',
        'the change in the body’s potential energy',
        'the change in the body’s kinetic energy',
      ], answer: 3, explain: 'The theorem is one line: W_net = ΔKE, the signed sum of all works equal to the change in kinetic energy (final minus initial ½mv²). It is not force times time — that is impulse’s territory — and potential energy enters only through forces like gravity that also appear inside the net work.' },
      { q: 'A 2 kg load is raised 5 m and then lowered back down 5 m to its start. The NET work gravity did over the full round trip is:', options: [
        'zero — the two legs cancel exactly',
        '98 J',
        '196 J',
        '−196 J',
      ], answer: 0, explain: 'Rising 5 m, gravity opposes and books −mgh = −98 J; falling 5 m, gravity assists and books +mgh = +98 J; the round trip nets −98 + 98 = 0 J — the closed-loop signature of a conservative force, true whichever roads the two legs took. Friction would have billed both legs negative instead.' },
      { q: 'The gravitational potential energy of a 2 kg load held on a shelf 5 m above your chosen zero level (g = 9.8 m/s²) is:', options: [
        '9.8 J',
        '98 J',
        '19.6 J',
        '196 J',
      ], answer: 1, explain: 'PE = mgh = 2 × 9.8 × 5 = 98 J — exactly the work the lift spent against gravity, on deposit at the chosen height. The 19.6 J is the load’s weight in newtons wearing joule’s clothes, and 196 J would need a 10 m shelf or a 4 kg load.' },
      { q: 'A 2 kg stone is released from rest and falls 20 m with air ignored (g = 9.8 m/s²). Its speed at the ground is:', options: [
        '9.8 m/s',
        '39.2 m/s',
        '19.8 m/s',
        '14 m/s',
      ], answer: 2, explain: 'The ledger hands the whole 392 J to kinetic energy at the ground: ½mv² = mgh gives v = √(2gh) = √392 ≈ 19.8 m/s. The 14 m/s is the speed at the halfway rung (10 m), not the ground, and 39.2 m/s wrongly doubles g without the square root. Doubling the fall height only multiplies the speed by √2.' },
    ] },
    { kind: 'exercises', title: 'Practice — energy forms and conservation', sets: [
      { level: 'L1', questions: [
        { q: 'Run the KE = ½mv² census: state what happens to a body’s kinetic energy when (i) the mass doubles at fixed speed, (ii) the speed doubles at fixed mass, (iii) both double at once.', solution: [
          'Split: three changes, each read straight off the formula’s two slots.',
          'Take (i): mass enters plainly, so doubling m doubles KE — a factor of 2.',
          'Take (ii): the speed enters squared, so doubling v multiplies KE by 2² = 4.',
          'So, take (iii): the two factors multiply — 2 × 4 = 8, and the KE becomes eight times the old value.',
          'Check: ½(2m)(2v)² = ½ × 2m × 4v² = 8 × ½mv² — the algebra agrees with the census.',
        ], answer: '(i) ×2, (ii) ×4, (iii) ×8 — the mass counts once, the speed counts twice' },
        { q: 'Name the seven forms in this lesson’s energy census, and pick out the two the chapter tracks as the mechanical pair.', solution: [
          'Split: the census first, then the chapter’s working subset.',
          'Take the census: kinetic, gravitational potential, elastic, heat, chemical, electrical, light — seven accounts in one bank.',
          'So, the tracked pair is kinetic energy (KE = ½mv²) and gravitational potential energy (PE = mgh): the two forms a falling, lifting, sliding world converts most visibly.',
          'Check: their sum is called mechanical energy, and the conservation ledger of this lesson keeps that sum constant through every air-free fall.',
        ], answer: 'kinetic, gravitational potential, elastic, heat, chemical, electrical, light; the tracked mechanical pair is kinetic + gravitational potential' },
      ] },
      { level: 'L2', questions: [
        { q: 'A 2 kg ball rolls at 3 m/s. (i) Evaluate its kinetic energy. (ii) Its speed is raised to 6 m/s: evaluate the new kinetic energy and state the growth factor.', solution: [
          'Split: two direct evaluations of KE = ½mv², then one comparison.',
          'Take (i): KE = ½ × 2 × 3² = 9 J.',
          'Take (ii): KE = ½ × 2 × 6² = 36 J.',
          'So, the growth factor is 36/9 = 4 — the speed doubled inside a square, so the energy quadrupled.',
          'Check: the ratio reads straight off the speeds: (6/3)² = 4. The v² law never needs the mass at all when only the speed changes.',
        ], answer: '(i) 9 J; (ii) 36 J — four times the old energy' },
        { q: 'A 2 kg load sits on a shelf 5 m above your chosen zero level (g = 9.8 m/s²). Evaluate its gravitational potential energy, and say what that number is the memory of.', solution: [
          'Split: one evaluation of PE = mgh, then one reading of its meaning.',
          'Take the numbers: PE = mgh = 2 × 9.8 × 5 = 98 J.',
          'So, the 98 J is the work the lift did against gravity to raise the load at steady speed — paid in, on deposit in the load’s position.',
          'Check: releasing the shelf load and letting it fall 5 m refunds the deposit exactly — gravity books +98 J of positive work on the way down, the ledger’s own promise of repayment.',
        ], answer: 'PE = 98 J — the stored memory of the 98 J lift, refundable the moment the load falls' },
      ] },
      { level: 'L3', questions: [
        { q: 'A 4 kg crate on frictionless ice starts from rest while a net force of 10 N drives it through 5 m. (i) Book the net work. (ii) Use the work-energy theorem to find the crate’s final speed.', solution: [
          'Split: net work first, then the theorem converts it into a speed.',
          'Take (i): W = Fs = 10 × 5 = 50 J — the whole push, with no friction to subtract.',
          'Take (ii): the theorem books W_net = ΔKE, so ½ × 4 × v² − 0 = 50.',
          'So, v² = 2 × 50/4 = 25, and v = 5 m/s.',
          'Check: kinematics agrees — a = F/m = 2.5 m/s², v² = 2as = 25. The theorem skipped the clock and still landed exactly.',
        ], answer: 'net work 50 J; final speed v = 5 m/s' },
        { q: 'A 2 kg stone drops from rest from 20 m with air ignored (g = 9.8 m/s²). Book the ledger: PE at the top, PE and KE halfway down, KE at the ground — and confirm the total at each rung.', solution: [
          'Split: one fixed total booked at the top, then split at each rung by subtraction.',
          'Take the top: PE = mgh = 2 × 9.8 × 20 = 392 J, KE = 0 — total 392 J, the fixed balance.',
          'Take the halfway rung (10 m): PE = 2 × 9.8 × 10 = 196 J, so KE = 392 − 196 = 196 J — the split is even.',
          'Take the ground: PE = 0, so KE = 392 J, and ½ × 2 × v² = 392 gives v = √392 ≈ 19.8 m/s.',
          'Check: the total read 392 J at every rung — the ledger never wobbled, which is conservation itself.',
        ], answer: '392 = 392 + 0 at the top; 392 = 196 + 196 halfway; 392 = 0 + 392 at the ground (v = 19.8 m/s)', figures: [{ caption: 'The 392 J ledger for the 2 kg fall from 20 m: top all PE, halfway split evenly, ground all KE — the total 392 J holds at every rung.', svg: pf6TSvg(340, 230, 'The 392 joule ledger for a 2 kg fall from 20 metres: at the top PE 392 and KE 0; halfway PE 196 and KE 196; at the ground PE 0 and KE 392; the total is 392 joules at every rung.', [
          pf6TTxt(170, 20, 'The 392 J ledger', 12, cT.tealInk, 'middle', '700'),
          pf6TTxt(292, 34, 'total', 9.5, cT.tealInk, 'start', '700'),
          pf6TLine(50, 45, 50, 178, cT.ink, 2.2),
          pf6TLine(50, 50, 88, 50, cT.teal, 1.4, '4 3'),
          pf6TLine(50, 110, 88, 110, cT.teal, 1.4, '4 3'),
          pf6TLine(50, 170, 88, 170, cT.teal, 1.4, '4 3'),
          pf6TTxt(74, 40, '20 m', 9.5, cT.tealInk),
          pf6TTxt(74, 100, '10 m', 9.5, cT.tealInk),
          pf6TTxt(74, 160, '0 m', 9.5, cT.tealInk),
          pf6TCircle(50, 50, 8, cT.panel2, cT.orange, 1.6),
          pf6TCircle(50, 110, 8, cT.panel2, cT.orange, 1.6),
          pf6TCircle(50, 170, 8, cT.panel2, cT.orange, 1.6),
          pf6TTxt(96, 54, 'top: PE 392 · KE 0', 10, cT.ink, 'start'),
          pf6TTxt(96, 114, 'halfway: PE 196 · KE 196', 10, cT.ink, 'start'),
          pf6TTxt(96, 174, 'ground: PE 0 · KE 392', 10, cT.ink, 'start'),
          pf6TTxt(292, 54, '392 J', 10, cT.ink, 'start', '700'),
          pf6TTxt(292, 114, '392 J', 10, cT.ink, 'start', '700'),
          pf6TTxt(292, 174, '392 J', 10, cT.ink, 'start', '700'),
          pf6TLine(28, 188, 115, 188, cT.ink, 2.5),
          pf6TBox(30, 198, 280, 24, cT.panel, cT.amber, 6),
          pf6TTxt(170, 214, 'total 392 J at every rung', 10.5, cT.ink, 'middle', '700'),
        ]) }] },
      ] },
      { level: 'L4', questions: [
        { q: 'For the same 2 kg fall from 20 m, book the ledger at the halfway rung (10 m): (i) the PE and KE split, and (ii) the speed there, confirmed against KE = ½mv².', solution: [
          'Split: book PE from the height, KE by conservation, speed from the KE.',
          'Take (i): PE = mgh = 2 × 9.8 × 10 = 196 J; conservation gives KE = 392 − 196 = 196 J — an even split at the halfway rung.',
          'Take (ii): KE = ½mv² = 196 with m = 2 gives v² = 196, so v = 14 m/s.',
          'So, the halfway rung reads 196 J potential and 196 J kinetic at exactly 14 m/s.',
          'Check: v = √(2gh) = √(2 × 9.8 × 10) = √196 = 14 — the register formula agrees, rung for rung.',
        ], answer: 'PE 196 J + KE 196 J; speed there 14 m/s (v² = 196 exactly)' },
        { q: 'A 2 kg load is carried up 5 m by a lift, then slides back down to the start along a long frictionless incline. Book gravity’s work on each leg and the net; then read the load’s speed at the bottom off the ledger with v = √(2gh).', solution: [
          'Split: gravity’s receipt on two legs, then the ledger’s speed at the bottom.',
          'Take leg 1 (up 5 m): gravity opposes, W = −mgh = −2 × 9.8 × 5 = −98 J — the same −98 J whatever route the lift took.',
          'Take leg 2 (down 5 m, frictionless incline): gravity assists, W = +mgh = +98 J — the incline’s length never appears.',
          'So, the net is −98 + 98 = 0 J, and the load arrives holding the full deposit as KE = 98 J.',
          'Check: v = √(2gh) = √(2 × 9.8 × 5) = √98 ≈ 9.9 m/s — and ½ × 2 × 9.9² ≈ 98 J confirms the ledger closed square.',
        ], answer: '−98 J up, +98 J down, net 0 J; bottom speed ≈ 9.9 m/s (√98)' },
      ] },
      { level: 'L5', questions: [
        { q: 'A 2 kg cart starts from rest; a 10 N push drives it forward while 4 N of friction drags back, and it travels 6 m. (i) Book the net work from the two forces. (ii) Convert it through the work-energy theorem to the cart’s final speed.', solution: [
          'Split: the word net first — sum the two works with signs — then one theorem application.',
          'Take (i): the push writes 10 × 6 = 60 J; friction writes −4 × 6 = −24 J; net W = 60 − 24 = 36 J.',
          'Take (ii): W_net = ΔKE gives ½ × 2 × v² − 0 = 36.',
          'So, v² = 36 and v = 6 m/s.',
          'Check: only the signed difference ever reaches the speed — 36 of 60 joules pushed; the 24 friction took left as heat and never became motion.',
        ], answer: 'net work 36 J (60 J in, 24 J to heat); final speed v = 6 m/s' },
        { q: 'Two skaters on frictionless ice — masses 40 kg and 60 kg — stand at rest and push off each other, gliding apart at 3 m/s and 2 m/s. (i) Book each momentum and confirm the pair. (ii) Book each kinetic energy, confirm they differ, and total the work the push delivered.', solution: [
          'Split: momenta first (they must pair), then the kinetic energies (they will not), then the push’s total.',
          'Take (i): p = mv, so 40 × 3 = 120 kg m/s one way and 60 × 2 = 120 kg m/s the other — equal and opposite, the system total still zero as it began.',
          'Take (ii): KE = ½mv² gives ½ × 40 × 3² = 180 J for the lighter skater and ½ × 60 × 2² = 120 J for the heavier — unequal, because the equal push gave the smaller mass the larger speed.',
          'So, the push delivered 180 + 120 = 300 J of new kinetic energy — chemical energy of the two skaters converted by separating contact points.',
          'Check: equal and opposite forces, yet 180 J against 120 J — works differ whenever the two bodies move differently, the pair-work rule of this lesson.',
        ], answer: 'momenta 120 kg m/s each way (paired); KEs 180 J and 120 J (unequal); the push delivered 300 J in total', figures: [{ caption: 'The skater pair after an equal push: 40 kg glides left at 3 m/s, 60 kg right at 2 m/s; momenta 120 kg m/s each way, kinetic energies 180 J and 120 J.', svg: pf6TSvg(340, 236, 'Skater pair after an equal push: the 40 kilogram skater glides left at 3 metres per second and the 60 kilogram skater glides right at 2 metres per second; the momenta are 120 kilogram metres per second each way and the kinetic energies are 180 and 120 joules.', [
          pf6TTxt(170, 20, 'The skater pair after the push', 12, cT.tealInk, 'middle', '700'),
          pf6TCircle(70, 110, 22, cT.panel2, cT.orange, 2),
          pf6TTxt(70, 114, '40', 11, cT.ink, 'middle', '700'),
          pf6TCircle(270, 110, 26, cT.panel, cT.teal, 2),
          pf6TTxt(270, 114, '60', 11.5, cT.ink, 'middle', '700'),
          pf6TArrow(150, 106, 114, 106, cT.red, 2.4),
          pf6TArrow(190, 106, 226, 106, cT.teal, 2.4),
          pf6TTxt(170, 92, 'equal push', 10, cT.red),
          pf6TArrow(44, 110, 16, 110, cT.red, 2.4),
          pf6TTxt(30, 132, '3 m/s', 9.5, cT.red),
          pf6TArrow(296, 110, 324, 110, cT.teal, 2.4),
          pf6TTxt(310, 132, '2 m/s', 9.5, cT.teal),
          pf6TTxt(70, 152, '40 kg', 10, cT.ink),
          pf6TTxt(270, 156, '60 kg', 10, cT.ink),
          pf6TBox(30, 168, 280, 26, cT.paper, cT.sep, 6),
          pf6TTxt(170, 185, 'momentum 120 kg m/s each way, opposite', 10, cT.ink, 'middle', '700'),
          pf6TBox(30, 202, 280, 24, cT.panel, cT.amber, 6),
          pf6TTxt(170, 218, 'KEs 180 J and 120 J — unequal', 10, cT.ink, 'middle', '700'),
        ]) }] },
      ] },
      { level: 'L6', questions: [
        { q: 'Two round trips, one force each. Trip A: a 2 kg crate is lifted 5 m and lowered 5 m. Trip B: the same crate is dragged 5 m across a rough floor and 5 m back against a steady 4 N drag. Book gravity’s net on trip A and friction’s net on trip B, and state the classification the contrast forces.', solution: [
          'Split: one round trip per force, then the classification each net forces.',
          'Take trip A: up 5 m books −mgh = −98 J; down 5 m books +mgh = +98 J; net 0 J — the closed-loop signature of a conservative force, true for every pair of roads.',
          'Take trip B: friction opposes the motion on both legs — −4 × 5 = −20 J out and −20 J back; net −40 J, the energy paid to heat and never refundable.',
          'So, gravity is conservative (path-independent, closed-loop zero) and friction is non-conservative (path-billing, closed-loop negative) — which is why position can store gravity’s work as PE, but nothing can store friction’s.',
          'Check: the 40 J of trip B did not vanish; it warmed the floor and the crate — conservation holds, the mechanical ledger alone leaked.',
        ], answer: 'trip A nets 0 J (gravity conservative); trip B nets −40 J (friction non-conservative, takings to heat)' },
        { q: 'State the two classic traps of this lesson and the discipline that catches each: (i) the kinetic-energy trap about speed, and (ii) the potential-energy trap about h.', solution: [
          'Split: one trap per formula, one discipline per trap.',
          'Take trap (i): KE = ½mv² charges the square of the speed — doubled speed quadruples the KE (2 kg: 9 J at 3 m/s, 36 J at 6 m/s), and stopping distances follow the KE, not the speed. The discipline: square every speed factor before quoting a ratio.',
          'Take trap (ii): PE = mgh measures h from the zero level YOU chose — switch levels mid-problem and phantom joules appear or vanish. The discipline: pick one zero level, write it down, and book every rung of the problem against it, because only PE differences are ever cashed.',
          'So, both traps are caught the same way — quote the formula, name its references (the square for KE, the chosen level for PE), then substitute.',
          'Check: the ledger never lies when its conventions are fixed; it lies only when you change the ruler between rungs.',
        ], answer: 'trap (i): the speed enters KE squared — square every factor; trap (ii): h is measured from your one chosen zero level — fix the level and keep it' },
      ] },
    ] },
  ],
}


/* ================================================================== */
/* lesson 6.2 — from docs/research/pf-ch06-wip/part-pf603.ts */
/* ================================================================== */

const cU = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const fU = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf6USvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf6UTxt = (x: number, y: number, s: string, size = 13, color = cU.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fU}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf6ULine = (x1: number, y1: number, x2: number, y2: number, color = cU.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf6UBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf6UCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf6UArrow = (x1: number, y1: number, x2: number, y2: number, color = cU.ink, w = 2.5): string =>
  pf6ULine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf603: Lesson = {
  id: 'pf-power-and-the-kilowatt-hour',
  number: '6.3',
  title: 'Power and the Kilowatt-Hour',
  concepts: ['power', 'watt', 'average power', 'instantaneous power F v', 'horsepower', 'kilowatt-hour', 'the electricity-bill register'],
  objectives: [
    'Define power as the rate of doing work, state the watt as one joule per second, and evaluate average power from total work and total time (600 J in 20 s gives 30 W)',
    'Derive and apply the instantaneous-power register P = Fv, booking the steady traction case (50 N at 20 m/s gives 1000 W) and the steady water-pump ledger (50 kg per minute through 3 m gives 24.5 W)',
    'Read body registers honestly: the same 1470 J stair climb done in 6 s costs 245 W and done in 3 s costs 490 W — same work, doubled power',
    'Convert between the engine register and the SI register using 1 hp = 746 W',
    'Book household energy in the commercial unit, 1 kWh = 3.6 × 10⁶ J, run the meter in units, and price a month register honestly in rupees per unit',
  ],
  prerequisites: ['pf-energy-forms-and-conservation'],
  sources: ['cengage-p1-work-energy-power', 'ncert-class9-work-energy'],
  blocks: [
    { kind: 'heading', text: 'Power: the Price of Time' },
    { kind: 'para', text: 'The previous lesson, Energy Forms and Conservation (pf-energy-forms-and-conservation), kept a strict set of books: energy is never created or destroyed, it only changes form, and every transfer a machine makes is balanced somewhere by an equal and opposite entry. Those books, however, answer only the question of how much — how much work was done, how much energy was transferred, how much was stored. They stay silent about a question every real machine, every athlete and every electricity bill is built around: how fast. Carry the same grocery bags up the same flight of stairs and the conservation ledger records exactly the same entry whether you take the steps at a stroll or race up them two at a time; what differs — what your thighs, your breath and your stopwatch all report — is the rate. Physics prices that rate with a single word: power.' },
    { kind: 'para', text: 'The staircase makes the idea exact before any formula arrives. Lifting a body of mass m through a height h costs the same work however the climb is paced, because gravity does not check your watch before charging you $m g h$. What the watch measures is the time t, and dividing the fixed work by the time turns the climb into a rate: work done per second. The stroll spreads the same work over many seconds and books a small rate; the sprint compresses the identical work into a few seconds and books a large rate. Nothing about the total changes, and everything about the effort does. That distinction — total versus rate — is the whole content of this lesson, and by its end the same idea will have priced a water pump, a stair climb, a truck on the highway and the meter outside your house.' },

    { kind: 'heading', text: 'The Definition: Work per Second' },
    { kind: 'para', text: 'Power is defined as the rate of doing work — work divided by the time taken to do it. If an agent does work W in time t, its average power over that interval is $P = W/t$. The definition deserves a slow read, because the ratio quietly upgrades two familiar quantities into a new one: W is the total energy handed over, measured in joules; t is the duration, measured in seconds; and the quotient is an amount of energy per second — a rate, not a stock. Power answers the question of how fast energy is being transferred, exactly as speed answers how fast position is changing. A large total done slowly is a small power; a modest total done quickly is a large power; the definition cares only about the division.' },
    { kind: 'equation', latex: 'P = \\frac{W}{t}', note: 'Average power: total work done divided by the total time taken. Work in joules over time in seconds gives joules per second — renamed the watt.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — the watt', text: 'One watt is the power of an agent that transfers energy at the rate of one joule per second: 1 W = 1 J/s. The unit honours James Watt, the eighteenth-century engineer whose engines first made power a quantity worth measuring and selling. Every power figure in this lesson — pump, climber, truck, heater — is a reading of joules per second in watt clothing.' },
    { kind: 'para', text: 'A single booking fixes the pattern. An agent performs 600 J of work in 20 s at a steady rate; its power is $P = W/t = 600/20 = 30\\ \\text{W}$ — thirty joules of work for every second of the job. Read the units as the formula reads them: joules divided by seconds is joules per second, and the definition renames that combination the watt. The same agent doing the same work in 10 s would book 60 W; stretched over 60 s, the same work would book only 10 W. The work never moved; the wattage is the clock’s verdict on how quickly it was moved.' },
    { kind: 'para', text: 'Notice what the division did to the units. Joules over seconds is not an abbreviation; it is a genuine compound rate, and the watt is nothing more than its registered name. This is worth dwelling on because it guards against the commonest slip in power sums: treating the watt as a quantity of energy. It is not — no meter “contains” watts. A 30 W agent is a process, running at thirty joules each second for as long as it runs; switch it off and the power vanishes, while the energy it moved stays on the books. Every honest power statement therefore carries a time element somewhere in its grammar: per second, per hour, per job.' },
    { kind: 'para', text: 'Real rates rarely stay steady, so the definition is most often quoted as an average. Average power is total work divided by total time — the honest single number when the rate wobbles underneath. A cyclist’s legs surge on the rises and spin easy on the flats; no single instant describes the ride, but the total work over the total time books one fair figure. The average hides the wobbles but never invents smoothness: it is a promise about the whole interval, not about any moment inside it. When a register does stay steady — a pump lifting water at a constant pace, a truck cruising at constant speed against constant resistance — the average and the moment agree, and the distinction politely disappears.' },
    { kind: 'equation', latex: 'P_{\\text{avg}} = \\frac{W_{\\text{total}}}{t_{\\text{total}}}', note: 'The honest form when the rate wobbles: one number for the whole job, booked as total work over total time.' },
    { kind: 'para', text: 'One subtlety makes averages examinable: the interval must match the job. Total work over total time is honest when W and t cover the same span — the whole climb with the whole climb, the whole day with the whole day. Halve the interval and you have quoted the rate of half the job over half the time, a legitimate reading of that stretch alone but no longer the job’s average; mix a partial work with a full time, or the reverse, and the number means nothing at all. The exercises below keep the intervals matched, and the habit of asking what interval a rate was taken over is worth carrying into every physics course that follows.' },
    { kind: 'terms', items: [
      { term: 'Power', def: 'The rate of doing work or transferring energy: total work divided by the time the work takes. A rate, never a stock of energy.' },
      { term: 'Watt (W)', def: 'The SI unit of power. One watt is an energy transfer of one joule per second; one kilowatt (kW) is one thousand watts.' },
      { term: 'Average power', def: 'Total work done divided by total time taken — the honest single reading when the rate wobbles during the job.' },
      { term: 'Instantaneous power', def: 'The rate at one instant. For a steady force F driving a body at speed v along the force, it reads P = Fv.' },
      { term: 'Horsepower (hp)', def: 'The engine register’s heritage unit of power: 1 hp = 746 W. A rate, exactly like the watt, in older clothing.' },
      { term: 'Kilowatt-hour (kWh)', def: 'The commercial unit of energy: the energy delivered at one kilowatt for one hour, equal to 3.6 × 10⁶ J. An energy, never a rate.' },
      { term: 'The electricity-bill register', def: 'The meter counts kilowatt-hours as units; the bill prices each unit in rupees. Energy bought, rated by the second it took to deliver.' },
    ] },
    { kind: 'para', text: 'Everyday appliances let the watt be felt before it is computed. A 100 W bulb draws one hundred joules of electrical energy every second it glows; a 2 kW heater draws two thousand joules each second it runs; a person walking up a staircase at a moderate pace delivers power in the hundreds of watts. The scale also explains why two registers will soon be needed: the watt is honest for appliances and bodies, but when a bill must total a month of seconds, the raw joule becomes unwieldy and household accounting needs its own commercial unit — the kilowatt-hour, which takes the stage later in this lesson.' },

    { kind: 'heading', text: 'Instantaneous Power: Force Times Speed' },
    { kind: 'para', text: 'For a steady force the definition collapses into something beautifully compact. When a constant force F drives a body at speed v along its own line, the work done in a short stretch of time is force times distance moved, and dividing by the time leaves force times speed. The rate at any instant is then $P = Fv$ — the instantaneous-power register. It is the form engines and motors are rated in, because traction and speed are exactly the two readings an engine’s gauges can see: the register asks only what the machine pulls and how fast it moves.' },
    { kind: 'derivation', title: 'From W = Fs to P = Fv', statement: 'For a steady force F driving a body at speed v along the force, the instantaneous power is the product Fv.', steps: [
      { label: 'Start from the definition', formula: 'P = \\frac{W}{t}', explanation: 'Power is work per unit time — the definition stands at the top of every power ledger, and this derivation only rearranges it.' },
      { label: 'Book the work', formula: 'W = F s', explanation: 'A steady force F acting along the motion does work F times the displacement s — the constant-force work register from the work lesson.' },
      { label: 'Enter the speed', formula: 's = v t', explanation: 'At speed v, the displacement covered in time t is the product v t — the constant-speed register of uniform motion.' },
      { label: 'Divide and cancel', formula: 'P = \\frac{F\\,(v\\,t)}{t} = F v', explanation: 'The time cancels: the rate at which force-times-distance accumulates is force times speed, independent of which instant you sample.' },
    ], result: 'P = Fv — instantaneous power equals force times speed along the force; when the force is slanted to the motion, only the component F cos θ counts.' },
    { kind: 'para', text: 'One booking makes the register concrete. A truck’s traction is a steady 50 N while it cruises at a constant 20 m/s along the force; the power delivered is $P = Fv = 50 \\times 20 = 1000\\ \\text{W}$ — one kilowatt, a thousand joules of energy delivered every second. Because the force and the speed are steady, this is simultaneously the instantaneous rate and the average rate; the two registers agree. The same register reads the price of speed honestly: at the same traction, doubling the cruising speed doubles the joules billed per second. Speed is bought with power, and the invoice is continuous.' },
    { kind: 'para', text: 'Between the steady and the wobbly sits a bridge worth crossing once. If the force and the speed both hold constant, every instant of the journey carries the same rate, so the instantaneous reading P = Fv and the average reading of total work over total time land on the same number — pick either and be honest. The moment either quantity varies, the equality breaks: the instantaneous register keeps reporting a moving value, and only the average can summarise the whole trip in one figure. This is why engine ratings quote P = Fv at a specified cruising condition, while a hill climb or a sprint is always quoted as an average — the register must match the steadiness of the job.' },
    { kind: 'para', text: 'The classic machine register for this lesson is the water-drawing pump, the steady workhorse of the power chapters. A pump lifts water against gravity at a fixed rate: it takes a fixed mass of water each minute and raises it through a fixed height. The work for one minute’s water is the usual lifting ledger mgh for that mass, and dividing by the sixty seconds in the minute prices the machine. Take the pinned register: a pump lifting 50 kg of water per minute through a height of 3 m. Each minute it performs 50 × 9.8 × 3 = 1470 J of work, with the chapter’s pinned $g = 9.8\\ \\text{m/s}^2$, spread over 60 s — an average power of 1470/60 = 24.5 W. A modest number, and honestly so: quiet, steady machines do their work at modest rates, hour after hour.' },
    { kind: 'para', text: 'The pump register carries two quiet assumptions, and naming them is part of reading it honestly. First, the lift is steady: the same mass each minute through the same height, so the average over the minute is the rate through every part of the minute. Second, the ledger counts only the useful work against gravity — the 1470 J that actually becomes water raised. A real pump also spends energy on friction in its pipes and heat in its bearings, so its power draw would read higher than 24.5 W; the register books the useful rate, and the gap between draw and useful rate is efficiency, a subject the machines lesson ahead will price. For now the clean ledger is the right ledger: 50 kg per minute, 3 m of lift, 24.5 W of useful power.' },
    { kind: 'example', title: 'Example — the steady water pump', steps: [
      'The pump lifts 50 kg of water per minute through a steady height of 3 m; find its average power.',
      'Split: the work for one minute’s water first, then the rate.',
      'Take the work: W = mgh = 50 × 9.8 × 3 = 1470 J, with g = 9.8 m/s².',
      'Now, divide by the minute: P = 1470 J over 60 s = 24.5 W.',
      'So, the pump delivers energy at 24.5 joules every second, for every minute it runs.',
      'Now, read the register honestly: the ledger counts the useful work against gravity — the water actually raised — booked at a steady pace.',
      'Check: the same pump doubling its flow to 100 kg per minute through the same 3 m would book exactly double — 49 W.',
    ], answer: 'the pump works at an average power of 24.5 W' },

    { kind: 'heading', text: 'The Body Registers: Two Trips up the Same Stairs' },
    { kind: 'para', text: 'Bodies are machines too, and the staircase is their benchmark. A student of mass 50 kg climbs a staircase that lifts her through 3 m: the work done against gravity is W = mgh = 50 × 9.8 × 3 = 1470 J, with the chapter’s pinned $g = 9.8\\ \\text{m/s}^2$. That 1470 J is now a fixed entry — the staircase cannot be made shorter and the student cannot be made lighter mid-climb. The only free variable is the clock: finish in 6 s and the average power is 1470/6 = 245 W; finish in 3 s and it is 1470/3 = 490 W. Same stairs, same work, double the power — the sprint is not doing more, it is doing the same thing faster.' },
    { kind: 'figure', caption: 'The two-climbs strip: the same 1470 J of stair work — 50 kg lifted through 3 m — booked in 6 s at 245 W and in 3 s at 490 W; the bars stand equal because the work is equal, and only the clock doubles the power.', svg: pf6USvg(680, 320, 'Two bars of equal height show the same 1470 joules of stair work done in 6 s and in 3 s; the timing arrows run at true scale and the power chips read 245 W and 490 W.', [
      pf6UTxt(340, 26, 'Same stairs, same work — power is the pace', 13.5, cU.tealInk, 'middle', '700'),
      pf6UTxt(190, 56, 'the stroll', 11.5, cU.tealInk, 'middle', '700'),
      pf6UTxt(490, 56, 'the sprint', 11.5, cU.orange, 'middle', '700'),
      pf6UBox(80, 70, 220, 120, cU.panel, cU.mid),
      pf6UTxt(190, 124, '1470 J of work', 12, cU.ink, 'middle', '700'),
      pf6UTxt(190, 146, '(50 kg up 3 m)', 10.5, cU.tealInk),
      pf6UBox(380, 70, 220, 120, cU.panel2, cU.orange),
      pf6UTxt(490, 124, '1470 J of work', 12, cU.ink, 'middle', '700'),
      pf6UTxt(490, 146, '(50 kg up 3 m)', 10.5, cU.tealInk),
      pf6UArrow(80, 215, 300, 215, cU.ink, 2),
      pf6UArrow(300, 215, 80, 215, cU.ink, 2),
      pf6UTxt(190, 240, 't = 6 s', 11, cU.ink, 'middle', '700'),
      pf6UArrow(435, 215, 545, 215, cU.ink, 2),
      pf6UArrow(545, 215, 435, 215, cU.ink, 2),
      pf6UTxt(490, 240, 't = 3 s', 11, cU.ink, 'middle', '700'),
      pf6UBox(115, 256, 150, 34, cU.paper, cU.sep),
      pf6UTxt(190, 278, 'P = 245 W', 12.5, cU.tealInk, 'middle', '700'),
      pf6UBox(415, 256, 150, 34, cU.paper, cU.sep),
      pf6UTxt(490, 278, 'P = 490 W', 12.5, cU.orange, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'The figure’s two bars carry the same height because the two climbs carry the same work; the timing arrows underneath run at true scale, 6 s against 3 s, and the power chips land at 245 W and 490 W. Nothing in the work ledger moved — the entire doubling was bought with the clock. This is the cleanest lesson power has to teach: power is not a reward for more work, it is a price charged on impatience. The body pays it honestly — the sprinter’s muscles must convert chemical energy at twice the rate, which is why the fast climb spends breath as well as joules, and why no amount of willpower changes the arithmetic of 1470 divided by 3.' },
    { kind: 'para', text: 'The stair pair also fixes where human power sits on the ledger. At 245 W the stroll runs at a quarter of a kilowatt: for those six seconds the student is a machine ten times as powerful as the steady pump. At 490 W the sprint doubles that. The numbers are deliberately modest and pinned — 245 W and 490 W are what an ordinary body books on an ordinary staircase — and they are the pair every power sum in this chapter checks against. What they teach is scale: rates are compared by division, and the sprint-to-pump ratio, 490 over 24.5, is a clean twenty-fold gap bridged by nothing more exotic than mass, height and a stopwatch.' },
    { kind: 'example', title: 'Example — the stair-climb pair', steps: [
      'A 50 kg student climbs a staircase that lifts her 3 m. Compare her average power for a 6 s stroll and a 3 s sprint.',
      'Split: one work ledger, two time readings.',
      'Take the work: W = mgh = 50 × 9.8 × 3 = 1470 J.',
      'Take the stroll: P = 1470/6 = 245 W.',
      'Take the sprint: P = 1470/3 = 490 W.',
      'So, the sprint books exactly double the stroll — same work, half the time.',
      'Now, the reading: the staircase fixed the work at 1470 J, and the stopwatch alone decided the wattage.',
      'Check: halving any denominator doubles the quotient; the pair 245 and 490 is the definition P = W/t read twice over the same work.',
    ], answer: '245 W strolling, 490 W sprinting — the same 1470 J delivered at double the rate' },
    { kind: 'para', text: 'Engines brought their own heritage unit. The horsepower, written hp, is the engine register’s traditional rate: 1 hp = 746 W. It descends from Watt’s era, when engines were sold to customers who had priced work in draught horses all their lives, and the comparison made the new machines legible; the unit has long outlived the horses. It survives on motor plates and brochure covers because habit is durable — and converting it is a single multiplication, as the exercises drill. Whatever the plate says, the physics underneath is unchanged: horsepower is power, a rate of energy transfer in joules per second wearing old clothes.' },
    { kind: 'callout', tone: 'historical', title: 'A unit that outlived its horses', text: 'The watt honours James Watt; the horsepower is said to be his own sales bridge, a rate chosen so a horse-owning customer could read an engine’s output in animals replaced. Today 1 hp = 746 W by agreement, and both units book the same quantity — power, the rate at which energy is delivered.' },
    { kind: 'table', caption: 'The lesson’s power ledger — every entry is a rate, quoted in joules per second', head: ['Register', 'The booking', 'The rate'], rows: [
      ['The steady pump', '50 kg of water per minute through 3 m', '24.5 W'],
      ['The stair stroll', '50 kg up 3 m in 6 s', '245 W'],
      ['The stair sprint', '50 kg up 3 m in 3 s', '490 W'],
      ['One horsepower', 'the engine heritage unit', '746 W'],
      ['Steady traction', '50 N at a constant 20 m/s', '1000 W'],
      ['The bulb', '100 J of electrical energy each second', '100 W'],
      ['The heater', '2000 J of electrical energy each second', '2 kW = 2000 W'],
    ] },

    { kind: 'heading', text: 'The Commercial Unit: the Kilowatt-Hour' },
    { kind: 'para', text: 'Now flip from machines to meters. The joule is the SI unit of energy, and it is a small coin: a 100 W bulb spends one hundred of them every second, so a single hour of ordinary household life burns hundreds of thousands. Written in joules, a month’s bill would run to nine or ten digits — honest, unreadable, and useless at the shop counter. The commercial world therefore books household energy in its own unit: the kilowatt-hour, written kWh, the energy delivered by a power of one kilowatt sustained for one hour. It is a rate multiplied by a time, which makes it an energy — a total, exactly the thing a meter must count.' },
    { kind: 'derivation', title: 'The kilowatt-hour into joules', statement: 'One kilowatt-hour is the energy transferred at a steady power of one kilowatt for one hour.', steps: [
      { label: 'Write the rate', formula: 'P = 1\\ \\text{kW} = 1000\\ \\text{W}', explanation: 'The kilo- prefix is a plain thousand: one kilowatt is one thousand watts — a thousand joules delivered each second.' },
      { label: 'Write the time', formula: 't = 1\\ \\text{h} = 3600\\ \\text{s}', explanation: 'One hour holds 60 minutes of 60 seconds each — 3600 seconds in all, the conversion the register leans on.' },
      { label: 'Multiply rate by time', formula: '1\\ \\text{kWh} = 1000 \\times 3600 = 3.6 \\times 10^{6}\\ \\text{J}', explanation: 'Energy is power times time: a thousand joules per second sustained for 3600 seconds books three point six million joules.' },
    ], result: '1 kWh = 3.6 × 10⁶ J — and this is exactly the “unit” printed on the electricity bill.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — the unit on your bill', text: 'One unit of electricity is one kilowatt-hour: 1 unit = 1 kWh = 3.6 × 10⁶ J. The meter counts units; the bill prices each unit in rupees. A 100 W bulb glowing for 10 h spends 0.1 kW × 10 h = 1 kWh — exactly one unit.' },
    { kind: 'para', text: 'The bulb register shows how naturally the unit fits appliance arithmetic. A 100 W bulb is 0.1 kW; glowing for 10 h it spends 0.1 × 10 = 1 kWh — one unit, whatever the meter’s dial displayed in between. The meter itself is the register’s quiet hero: it multiplies power by time continuously as appliances switch on and off through the day, and its display adds the running total in units. Nothing about the bookkeeping requires the rate to be steady — the meter prices each second at whatever power was drawn during it, and the units simply accumulate. The heater in the figure below runs the same arithmetic at household scale, and the bill is the sum of every such entry.' },
    { kind: 'figure', caption: 'The energy-flow ledger: a 2 kW heater running 5 h each day for 30 days books 300 kWh, the meter prints 300 units, and at six rupees per unit the bill comes to one thousand eight hundred rupees.', svg: pf6USvg(680, 220, 'Five-chip energy ledger: a 2 kW heater running 5 hours each day for 30 days books 300 kilowatt-hours, the meter reads 300 units, and at six rupees per unit the bill is 1800 rupees.', [
      pf6UTxt(340, 26, 'From appliance to bill: the month register', 13.5, cU.tealInk, 'middle', '700'),
      pf6UBox(16, 80, 112, 68, cU.panel, cU.mid),
      pf6UTxt(72, 106, 'Appliance', 10, cU.tealInk),
      pf6UTxt(72, 128, '2 kW heater', 11.5, cU.ink, 'middle', '700'),
      pf6UArrow(130, 114, 148, 114, cU.ink, 2),
      pf6UBox(152, 80, 112, 68, cU.panel, cU.mid),
      pf6UTxt(208, 106, 'Hours on', 10, cU.tealInk),
      pf6UTxt(208, 128, '5 h × 30 days', 11.5, cU.ink, 'middle', '700'),
      pf6UArrow(266, 114, 284, 114, cU.ink, 2),
      pf6UBox(288, 80, 112, 68, cU.panel, cU.mid),
      pf6UTxt(344, 106, 'Energy', 10, cU.tealInk),
      pf6UTxt(344, 128, '300 kWh', 11.5, cU.ink, 'middle', '700'),
      pf6UArrow(402, 114, 420, 114, cU.ink, 2),
      pf6UBox(424, 80, 112, 68, cU.panel, cU.mid),
      pf6UTxt(480, 106, 'Meter units', 10, cU.tealInk),
      pf6UTxt(480, 128, '300 units', 11.5, cU.ink, 'middle', '700'),
      pf6UArrow(538, 114, 556, 114, cU.ink, 2),
      pf6UBox(560, 80, 112, 68, cU.panel, cU.mid),
      pf6UTxt(616, 106, 'The bill', 10, cU.tealInk),
      pf6UTxt(616, 128, '1800 rupees', 11.5, cU.ink, 'middle', '700'),
      pf6UBox(16, 168, 656, 32, cU.paper, cU.sep),
      pf6UTxt(344, 189, 'six rupees per unit × 300 units = one thousand eight hundred rupees', 11, cU.ink),
    ]) },
    { kind: 'para', text: 'Reading a bill with this register takes two moves and a habit. The two moves: convert every appliance’s rating into kilowatts, and multiply by honest hours — the heater’s 2 kW times its 5 h gives 10 kWh, and the bulb’s 0.1 kW times its 10 h gives 1. The habit: keep rates and totals in separate columns of the mind. The rating printed on an appliance is a rate; the meter reads a total; the bill converts the total into money. A household that confuses the columns misprices everything it owns, and both errors trace to the same root — forgetting that the hour in kilowatt-hour is what turns a rate into an amount.' },
    { kind: 'example', title: 'Example — the month register, digit by digit', steps: [
      'A 2 kW heater runs 5 h every day for 30 days. Book the month in units and price it at six rupees per unit.',
      'Split: energy per day first, then the month, then the money.',
      'Take a day: 2 kW × 5 h = 10 kWh.',
      'Take the month: 10 kWh × 30 days = 300 kWh.',
      'Now, read the meter: 300 kWh is 300 units — the unit and the kilowatt-hour are one and the same.',
      'Price it: at six rupees per unit, the month costs 300 × 6 rupees — one thousand eight hundred rupees.',
      'Now, the audit: 300 units × 3.6 × 10⁶ J per unit returns 1.08 × 10⁹ J — the same month in the physics ledger.',
      'Check: every rung is a multiplication the register owns — watts into kilowatts, hours into days, units into rupees — and each rung can be run backwards to audit the one above.',
    ], answer: '300 units for the month; at six rupees per unit, one thousand eight hundred rupees' },
    { kind: 'para', text: 'The size argument deserves its own paragraph, because it is the honest answer to the question of why bills are not printed in joules. The month register reads 300 units in the commercial column and 300 × 3.6 × 10⁶ J = 1.08 × 10⁹ J in the SI column — the same energy booked twice. One entry fits a mental times-table; the other needs scientific notation and a steady hand. Units are tools, and a tool is chosen for the job’s scale: the kilowatt-hour is sized so that ordinary appliances times ordinary hours give ordinary numbers, with no exponent in sight. The joule remains the physics ledger of record — every unit converts back at 3.6 × 10⁶ J whenever a conservation check needs to balance against the lessons that came before.' },
    { kind: 'callout', tone: 'warn', title: 'Two traps on the meter', text: 'The kilowatt-hour is energy, not power: 300 units this month books a total, never a rate. Horsepower is power, not energy: 2 hp books a delivery rate of 1492 J per second, never a stock of joules. Energy is rate times time; power is the rate alone. Keep the two columns separate and every bill and every motor plate reads cleanly.' },
    { kind: 'callout', tone: 'exam', title: 'Exam register', text: 'The one-liners this chapter is examined by: 1 W = 1 J/s; P = Fv for a steady force along the motion; 1 hp = 746 W; 1 kWh = 3.6 × 10⁶ J; and the two-step bill arithmetic, power in kW times hours giving kilowatt-hours, then units times rupees-per-unit giving money. Halve the time of a fixed job and the power doubles — the 245 W to 490 W stair pair is the standard trap-check.' },

    { kind: 'para', text: 'The lesson’s ledger closes cleanly. Conservation balances the books of energy; power prices the time the balancing takes — total work over total time for the honest average, force times speed for the steady instant, joules per second whichever way the register is read. The kilowatt-hour extends the pricing from machines to households, selling energy by the unit, and the bill simply multiplies. Machines, meanwhile, hold a second trick besides speed: they multiply force itself, trading distance for force through levers and pulleys so that a modest push can raise a heavy load. That trade is the subject of the next lesson, Simple Machines and the Lever (pf-simple-machines-and-the-lever) — where a small force is taught to move the world, slowly, at whatever power you can supply.' },

    { kind: 'quiz', title: 'Check yourself — power and the kilowatt-hour', items: [
      { q: 'One watt is best defined as:', options: [
        'an energy transfer of one joule each second',
        'a force of one newton acting for one second',
        'a stock of one joule of energy',
        'a speed of one metre per second',
      ], answer: 0, explain: 'The watt comes straight from P = W/t: one watt is one joule of work or energy transferred per second, 1 W = 1 J/s. The newton-second option muddles force with time, a lone joule is energy rather than a rate, and metre per second is a speed — a different register entirely.' },
      { q: 'An agent does 600 J of work in 20 s at a steady rate. The average power delivered is:', options: [
        '3 W',
        '30 W',
        '300 W',
        '1200 W',
      ], answer: 1, explain: 'P = W/t = 600/20 = 30 W — thirty joules for each of the twenty seconds. The 1200 W trap multiplies instead of dividing, 300 W slips a decimal, and 3 W would need 600 s for the same work. Keep the units in view: joules over seconds, booked as watts.' },
      { q: 'The instantaneous power delivered by a steady force F driving a body at speed v along the force is:', options: [
        'P = F/t',
        'P = F/v',
        'P = Fv',
        'P = v/F',
      ], answer: 2, explain: 'Instantaneous power is force times speed along the force, P = Fv. It follows from P = W/t once W = Fs and s = vt are substituted and the time cancels. F/t books a rate of change of force, and both F/v and v/F scramble the ratio into quantities with the wrong units.' },
      { q: 'One kilowatt-hour, the unit the electricity meter books, equals:', options: [
        '3.6 × 10³ J',
        '3.6 × 10⁴ J',
        '1 × 10⁵ J',
        '3.6 × 10⁶ J',
      ], answer: 3, explain: 'One kilowatt-hour is the energy a 1 kW appliance delivers in 1 h: 1000 W × 3600 s = 3.6 × 10⁶ J. The smaller powers of ten forget the 3600 seconds inside an hour — expand the kilo into a thousand and the hour into seconds before multiplying, and the six orders of magnitude appear on their own.' },
      { q: 'A 50 kg student climbs the same 3 m staircase in half her usual time. Her average power:', options: [
        'halves, to 122.5 W',
        'doubles, to 490 W',
        'stays at 245 W',
        'quadruples, to 980 W',
      ], answer: 1, explain: 'The climb books the same work either way: W = mgh = 50 × 9.8 × 3 = 1470 J. Halving the time doubles P = W/t, from 245 W to 490 W — same work, half the time, double the power. The work is fixed by the staircase and her mass; only the clock, and therefore the rate, changes.' },
    ] },

    { kind: 'exercises', title: 'Practice — power and the kilowatt-hour', sets: [
      { level: 'L1', questions: [
        { q: 'State the watt from its definition line, and explain why the watt is called a derived unit rather than a base unit of the SI.', solution: [
          'Split: the definition first, then the derived-unit reading.',
          'Take the definition: one watt is the power of an agent that transfers energy at the rate of one joule per second — 1 W = 1 J/s.',
          'So, the watt is derived because it is assembled from two units already standing: the joule for energy and the second for time; no new base quantity is measured into it.',
          'Check: any power in watts can be rewritten as joules per second and back again — the two readings are one reading, and the rename is a courtesy, not a new physics.',
          'Now, the base-unit view: the metre, kilogram and second are base units; the watt is built on the joule, which is itself built on them, so the watt sits further down the derivation tree — derived, exactly as the name says.',
        ], answer: 'one watt is an energy transfer of one joule per second (1 W = 1 J/s); derived from the joule and the second' },
        { q: 'Read $P = W/t$ symbol by symbol: name what each letter books and the unit that rides on each, then speak the formula as one English sentence.', solution: [
          'Split: three bookings — W, t and the ratio P — then the sentence.',
          'Take W: the work done, or energy transferred, measured in joules (J).',
          'Take t: the time the work takes, measured in seconds (s).',
          'So, P books the rate: joules divided by seconds, a combination the definition renames the watt (W).',
          'Check: the sentence reads — power is work done per unit time; the faster the same work is done, the greater the power, and nothing else in the ledger changes.',
          'Now, the caution: W and t must cover the same interval — total work with the total time it took, never a partial work with a full time, or the reading is neither average nor instant but nothing at all.',
        ], answer: 'P is the rate of doing work — work in joules over time in seconds, quoted in watts: power is work done per unit time' },
      ] },
      { level: 'L2', questions: [
        { q: 'An agent performs 600 J of work in 20 s at a steady rate. Evaluate the average power in watts, and convert it into kilowatts.', solution: [
          'Split: one division, then one decimal shift for the kilowatt reading.',
          'Take the division: P = W/t = 600/20 = 30 W.',
          'Now, convert: one kilowatt is 1000 W, so 30 W = 30/1000 kW = 0.03 kW.',
          'Check: 0.03 kW × 1000 returns 30 W — the decimal shift is honest in both directions, and the rate never changed, only its clothes.',
        ], answer: 'P = 30 W = 0.03 kW' },
        { q: 'A hoist raises a 25 kg load at a steady speed through a height of 1 m in exactly 1 s. Compute the work done against gravity (take g = 9.8 m/s²) and the hoist’s average power, in watts and in kilowatts.', solution: [
          'Split: the lifting work first, then the rate, then the conversion.',
          'Take the work: W = mgh = 25 × 9.8 × 1 = 245 J.',
          'Take the rate: the whole 245 J is booked in 1 s, so P = W/t = 245/1 = 245 W.',
          'Now, convert: 245 W = 0.245 kW.',
          'Now, the steady-speed clause: at constant speed the hoist’s pull exactly balances the load’s weight, which is why the full mgh lands in the ledger without any acceleration terms.',
          'Check: doubling the load through the same height in the same second would double the power — the rate inherits everything from the work and the clock, in exactly the ratio P = W/t demands.',
        ], answer: 'W = 245 J; P = 245 W = 0.245 kW' },
      ] },
      { level: 'L3', questions: [
        { q: 'A 50 kg student climbs a staircase that lifts her through 3 m. Find the work done against gravity, then her average power when the climb takes (i) 6 s and (ii) 3 s. What single sentence pairs the two readings?', solution: [
          'Split: one work ledger, two time readings — the work does not change, the clock does.',
          'Take the work: W = mgh = 50 × 9.8 × 3 = 1470 J, with g = 9.8 m/s².',
          'Take (i): P = 1470/6 = 245 W — the stroll.',
          'Take (ii): P = 1470/3 = 490 W — the sprint.',
          'So, the sentence: same climb, same work, half the time doubles the power.',
          'Now, the reading: the staircase fixed mgh, and the stopwatch alone decided the wattage — a clean habit of separating the work ledger from the clock ledger.',
          'Check: 1470/3 must be exactly twice 1470/6 — halving the denominator doubles the quotient, which is the whole anatomy of the doubling.',
        ], answer: 'W = 1470 J; (i) 245 W, (ii) 490 W — same work, half the time, double the power' },
        { q: 'A truck’s traction is a steady 50 N while it cruises at a constant 20 m/s along the force. State the instantaneous-power register it uses and evaluate the power delivered.', solution: [
          'Split: the register first, then the booking.',
          'Take the register: when a steady force F drives a body at speed v along the force, the instantaneous power is P = Fv.',
          'Take the booking: P = Fv = 50 × 20 = 1000 W.',
          'So, the engine delivers energy at one thousand joules every second — one kilowatt, steady as the cruise itself.',
          'Now, the unit reading: 1000 W is one kilowatt, the same kilowatt the electricity register counts by — a rare case where engine and household share a scale.',
          'Check: at steady speed the rate never wobbles, so the instantaneous reading and any average over the cruise return the same 1000 W — the two registers agree.',
        ], answer: 'P = Fv = 50 × 20 = 1000 W (1 kW), the same instant by instant as on average' },
      ] },
      { level: 'L4', questions: [
        { q: '(i) A 100 W bulb burns for 10 h. How many units does the meter book? (ii) Express one unit in joules, using 1 kWh = 3.6 × 10⁶ J.', solution: [
          'Split: run the bulb register in kilowatt-hours, then re-price the unit in joules.',
          'Take the bulb: 100 W = 0.1 kW, and 0.1 kW × 10 h = 1 kWh.',
          'So, the meter books 1 unit — the unit on the bill is exactly the kilowatt-hour.',
          'Now, the habit: divide watts by 1000 for kilowatts before multiplying by hours — the meter never multiplies raw watts by hours.',
          'Take the joule form: 1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J, so 1 unit = 3.6 × 10⁶ J.',
          'Check: the ladder runs 100 W × 10 h to 1000 Wh, on to 1 kWh, to 1 unit, to 3.6 × 10⁶ J — every rung a conversion the register owns, and each rung can be climbed back down to audit the one above.',
        ], answer: '(i) 1 unit; (ii) 1 unit = 1 kWh = 3.6 × 10⁶ J', figures: [{ caption: 'The kilowatt-hour ladder for the bulb register: 100 W for 10 h stacks to 1000 Wh, then one kWh, then one unit — and one unit converts back to 3.6 × 10⁶ J.', svg: pf6USvg(320, 220, 'Kilowatt-hour ladder: four stacked chips read 100 W times 10 h equals 1000 watt-hours, 1000 watt-hours equals 1 kilowatt-hour, 1 kilowatt-hour equals 1 unit, and 1 unit equals 3.6 times ten to the six joules.', [
          pf6UTxt(160, 22, 'The kilowatt-hour ladder', 12, cU.tealInk, 'middle', '700'),
          pf6UBox(40, 38, 240, 30, cU.panel, cU.mid),
          pf6UTxt(160, 58, '100 W × 10 h = 1000 Wh', 11, cU.ink),
          pf6UArrow(160, 68, 160, 84, cU.mid, 2),
          pf6UBox(40, 86, 240, 30, cU.panel, cU.mid),
          pf6UTxt(160, 106, '1000 Wh = 1 kWh', 11, cU.ink),
          pf6UArrow(160, 116, 160, 132, cU.mid, 2),
          pf6UBox(40, 134, 240, 30, cU.panel, cU.teal),
          pf6UTxt(160, 154, '1 kWh = 1 unit', 11, cU.ink),
          pf6UArrow(160, 164, 160, 180, cU.teal, 2),
          pf6UBox(40, 182, 240, 30, cU.panel2, cU.orange),
          pf6UTxt(160, 202, '1 kWh = 3.6 × 10⁶ J', 11, cU.ink),
        ]) }] },
        { q: 'State the horsepower in watts. A motor is rated at 2 hp: express its rating in watts and in kilowatts.', solution: [
          'Split: the heritage conversion first, then the rating.',
          'Take the conversion: 1 hp = 746 W — the engine register’s unit, kept for history’s sake.',
          'Take the rating: 2 hp = 2 × 746 = 1492 W.',
          'Now, convert: 1492 W = 1.492 kW.',
          'Now, the honesty clause: hp and W are both units of power, so the conversion is a pure scale factor — no time enters it, and none is needed.',
          'Check: the rating books a rate, not a stock — while it runs, the motor delivers 1492 J of energy each second, and the total energy it hands over depends on how long the job lasts.',
        ], answer: '1 hp = 746 W; 2 hp = 1492 W = 1.492 kW' },
      ] },
      { level: 'L5', questions: [
        { q: 'A steady pump lifts 50 kg of water per minute through a height of 3 m. (i) Evaluate the pump’s average power. (ii) A bigger pump does the same job twice as fast — 100 kg per minute through the same 3 m. Evaluate its power.', solution: [
          'Split: one minute of work first, then the per-second rate; the faster pump doubles the flow, so it doubles the rate.',
          'Take one minute: W = mgh = 50 × 9.8 × 3 = 1470 J, with g = 9.8 m/s².',
          'Take the rate: P = 1470 J over 60 s = 24.5 W.',
          'Take the bigger pump: twice the water each minute means twice the work each minute — 2940 J — so P = 2940/60 = 49 W.',
          'So, power scales with the flow: the steady ledger of 24.5 W doubles to 49 W at twice the throughput.',
          'Now, the general form: P = (m/t) g h — mass-flow rate times g times height — which is why the faster pump, with its m/t doubled, doubles P.',
          'Check: 49 = 2 × 24.5 — doubling the mass per minute at the same lift doubles the power, exactly as P = (m/t)gh reads when m/t doubles.',
        ], answer: '(i) 24.5 W; (ii) 49 W — twice the flow at the same lift, twice the power', figures: [{ caption: 'The pump ledger: 50 kg of water lifted through 3 m every minute costs 1470 J per minute, and spreading that over 60 s books an average power of 24.5 W.', svg: pf6USvg(340, 220, 'Pump ledger: a steady pump lifts 50 kg of water each minute through a 3 metre lift; the strip below books 1470 joules of work per minute and an average power of 24.5 watts.', [
          pf6UTxt(170, 22, 'The pump ledger', 12, cU.tealInk, 'middle', '700'),
          pf6UBox(20, 48, 110, 64, cU.panel2, cU.orange),
          pf6UTxt(75, 76, 'the pump', 11, cU.ink, 'middle', '700'),
          pf6UTxt(75, 96, 'steady rate', 10, cU.tealInk),
          pf6UArrow(130, 80, 178, 80, cU.ink, 2.5),
          pf6UBox(180, 48, 140, 64, cU.panel, cU.mid),
          pf6UTxt(250, 74, '50 kg water', 11, cU.ink, 'middle', '700'),
          pf6UTxt(250, 94, 'each minute', 10, cU.tealInk),
          pf6UArrow(250, 136, 250, 118, cU.teal, 2.5),
          pf6UTxt(272, 130, 'lift 3 m', 10, cU.tealInk, 'start'),
          pf6UBox(20, 150, 300, 56, cU.paper, cU.sep),
          pf6UTxt(170, 172, 'work each minute: 50 × 9.8 × 3 = 1470 J', 10.5, cU.ink),
          pf6UTxt(170, 194, 'power: 1470 J ÷ 60 s = 24.5 W', 10.5, cU.ink),
        ]) }] },
        { q: 'When do the two power registers — the average $P = W/t$ and the instantaneous $P = Fv$ — return the same number, and when must a reading be quoted as an average? Book both registers for the 50 N traction case at a steady 20 m/s, and then for the stair sprint, where the climber surges on the rises and recovers between steps.', solution: [
          'Split: the steady case first, then the wobbly one.',
          'Take the steady case: the force never changes and the speed never changes, so every instant carries the same rate — P = Fv = 50 × 20 = 1000 W at each instant, and total work over total time returns the same 1000 W over any interval.',
          'So, for a constant force driving at constant speed along the force, average and instantaneous power are one number.',
          'Take the sprint: the climber pushes hard on each rise and eases between steps — the instantaneous rate wobbles all over the climb, and no single instant speaks for the whole job.',
          'Hence, only the average is honest for the sprint: P = 1470/3 = 490 W, the total work over the total time, wobbles included.',
          'Now, the summary line: steady job, either register; wobbly job, the average — and when in doubt, book the average, because it is defined for every job.',
          'Check: an average can hide wobbles but never invent smoothness — quote P = Fv only when the register is genuinely steady, and quote the average whenever it is not.',
        ], answer: 'steady rate: both registers read 1000 W; wobbly rate: only the average is honest — 490 W for the 3 s sprint' },
      ] },
      { level: 'L6', questions: [
        { q: 'The electricity-bill register counts kilowatt-hours, not joules. Price the month register both ways — a 2 kW heater running 5 h each day for 30 days — and argue from the size of the numbers why the commercial unit wins.', solution: [
          'Split: the register in units first, then the same energy in joules, then the size argument.',
          'Take the month: 2 kW × 5 h = 10 kWh each day, and 10 × 30 = 300 kWh — so the meter prints 300 units.',
          'Take the joule form: 1 unit = 3.6 × 10⁶ J, so 300 units = 300 × 3.6 × 10⁶ = 1.08 × 10⁹ J.',
          'So, the same month reads 300 in the commercial register and 1.08 × 10⁹ in joules — a ten-digit string for an ordinary month of ordinary living.',
          'Hence, the kilowatt-hour is sized to appliance arithmetic: watts times hours, both numbers a household already owns. The joule stays honest but too small to count a month without fighting an exponent every time.',
          'Now, the reverse check: 1.08 × 10⁹ J ÷ 3.6 × 10⁶ J per unit returns 300 units — the joule ledger converts back without residue.',
          'Check: both entries book the identical energy — the choice between the registers is one of convenience, never of physics.',
        ], answer: '300 units = 300 kWh = 1.08 × 10⁹ J; the kilowatt-hour wins because its numbers fit appliance-times-hours arithmetic' },
        { q: 'A friend makes two claims about the household register: (i) “the meter read 300 units of power this month”; (ii) “our 2 hp motor delivers 1492 joules of energy”. Each claim mixes up two registers — identify the confusion in each and restate both claims correctly.', solution: [
          'Split: two claims, two confusions — the energy-versus-power mix-up in both.',
          'Take claim (i): the meter counts units of energy — 300 units = 300 kWh = 1.08 × 10⁹ J of energy consumed during the month. Power is a rate; the meter totals energy over time and never reads a rate.',
          'So, restated: the meter booked 300 units — 300 kilowatt-hours — of energy this month.',
          'Take claim (ii): horsepower is a unit of power, not energy: 2 hp = 1492 W is a delivery rate of 1492 J each second the motor runs.',
          'So, restated: our 2 hp motor delivers energy at 1492 joules per second, and the total energy it hands over depends on how long it runs.',
          'Now, the lesson behind both: energy is power times time, so a figure quoted without a duration is a rate wearing the wrong badge.',
          'Check: kilowatt-hours book energy, horsepower books power — keep the two columns separate and both claims heal at once.',
        ], answer: 'units count energy (300 kWh = 1.08 × 10⁹ J); horsepower rates power (2 hp = 1492 W, i.e. 1492 J per second)' },
      ] },
    ] },
  ],
}


/* ================================================================== */
/* lesson 6.3 — from docs/research/pf-ch06-wip/part-pf604.ts */
/* ================================================================== */

const cV = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const fV = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf6VSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf6VTxt = (x: number, y: number, s: string, size = 13, color = cV.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fV}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf6VLine = (x1: number, y1: number, x2: number, y2: number, color = cV.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf6VBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf6VCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf6VArrow = (x1: number, y1: number, x2: number, y2: number, color = cV.ink, w = 2.5): string =>
  pf6VLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf604: Lesson = {
  id: 'pf-simple-machines-and-the-lever',
  number: '6.4',
  title: 'Simple Machines and the Lever',
  concepts: ['simple machine', 'mechanical advantage', 'velocity ratio', 'efficiency', 'lever', 'fulcrum', 'law of the lever', 'the three lever classes'],
  objectives: [
    'State what a machine can and cannot do: it trades force for distance (or distance for force) and never multiplies work, because the conservation law of lesson 6.2 forbids it',
    'Define and compute the three dials of any machine — MA = load/effort, VR = effort arm ÷ load arm, and η = MA/VR × 100% — and read an ideal machine as MA = VR with η = 100%',
    'State the law of the lever as balanced moments (effort × effort arm = load × load arm) and use it to decide see-saw and crowbar balances',
    'Sort levers into the three classes by what sits between the other two — fulcrum (Class I), load (Class II), effort (Class III) — and say what each class trades',
    'Work the full crowbar register — VR 5, ideal effort 240 N, real effort 300 N, η 80% — and account for the work friction took',
  ],
  prerequisites: ['pf-power-and-the-kilowatt-hour'],
  sources: ['cengage-p1-work-energy-power', 'ncert-class9-work-energy'],
  blocks: [
    { kind: 'heading', text: 'The Last Doorway: Machines' },
    { kind: 'para', text: 'Chapter 6 has been one long audit of energy. The work-energy theorem booked work as the currency of motion; the conservation law of lesson 6.2 declared the books unbreakable — energy changes its form but never its total; power measured the rate of the spending, and the last lesson, Power and the Kilowatt-Hour (pf-power-and-the-kilowatt-hour), priced that rate in watts and in the kilowatt-hour the electricity meter sells. One doorway of the chapter is still shut: the machines themselves — the crowbar, the see-saw, the wheelbarrow, the ramp, the forearm — the devices humanity built on the promise of doing heavy work easily. This lesson opens that door, and the first thing it must do is post a guard at it, because every seller of every machine has whispered the same tempting half-truth: that a machine can multiply your effort into more work than you put in.' },
    { kind: 'para', text: 'The guard is the conservation law itself, and it admits no exceptions. A machine NEVER multiplies work. The work that comes out of a machine — the useful work done on the load — can never exceed the work that goes in, because energy is conserved in every transformation, and friction only ever takes its cut. What a machine does instead is more modest and more useful: it trades. It lets a small force move through a large distance so that a large force can move a load through a small distance — force bought with distance, or, run the other way, distance bought with force. The crowbar does not create pushing power; it concentrates the push you can supply over a long swing into a fierce, short shove at the nail. The see-saw does not create lifting power; it lets a light child far from the pivot balance a heavy child close to it. Every simple machine in existence is one of these trades wearing a different costume.' },
    { kind: 'para', text: 'Because a trade has two sides, every machine carries three dials, and this lesson names all three. The first dial measures the force side of the trade: how many newtons of load does each newton of effort manage? That is the mechanical advantage. The second dial measures the distance side: how far must the effort travel for each unit the load travels? That is the velocity ratio, and it is fixed by the machine’s geometry — by where the fulcrum sits, not by how hard anyone pushes. The third dial compares the two and honest-up the ledger: the efficiency, the fraction of the ideal trade that friction allows the real machine to deliver. Force, distance, honesty — the three dials of every machine from a nutcracker to a crane, and the lever is the cleanest machine on which to learn to read them.' },

    { kind: 'heading', text: 'The Three Dials' },
    { kind: 'para', text: 'Take the dials one at a time, because each answers a different question and each is computed differently. The mechanical advantage answers the question the buyer of the machine actually cares about: how much force do I gain? It is measured on the real machine — divide the load the machine lifts by the effort you supplied. The velocity ratio answers a geometric question: what is the distance trade built into this design? It is computed from the machine’s shape alone, before anyone pushes anything. The efficiency answers the auditor’s question: how much of the ideal trade survived contact with friction? It is the ratio of the first two dials, and it is always one hundred percent or less — never more, on pain of breaking the conservation law. The three callouts below state each dial exactly, in the form an examination wants reproduced.' },
    { kind: 'callout', tone: 'definition', title: 'Mechanical advantage — the force dial', text: 'The mechanical advantage (MA) of a machine is the ratio of the load it manages to the effort applied to it: MA = load/effort. It measures the force gain — an MA of 4 means each newton of effort handles four newtons of load. MA is measured on the real machine as it actually works, friction and all, which is why it is sometimes called the actual mechanical advantage.' },
    { kind: 'equation', latex: 'MA = \\frac{\\text{load}}{\\text{effort}}', note: 'The force dial. Load and effort are both forces in newtons, so MA is a pure ratio with no unit. An MA above 1 means force was gained; an MA below 1 means force was deliberately traded away for something else.' },
    { kind: 'callout', tone: 'definition', title: 'Velocity ratio — the distance dial', text: 'The velocity ratio (VR) of a machine is the ratio of the distance the effort moves to the distance the load moves in the same time: VR = dE/dL. For a lever this is the effort arm divided by the load arm. VR is fixed by the machine’s geometry alone — by the lengths of the arms, the radii of the wheels, the arrangement of the parts — and not by the forces applied. It is the price list of the trade.' },
    { kind: 'equation', latex: 'VR = \\frac{d_E}{d_L} = \\frac{\\text{effort arm}}{\\text{load arm}}', note: 'The distance dial, also a pure ratio. The effort side and load side of any machine move distances dE and dL in a ratio the design fixes in advance: in the crowbar of this lesson, every centimetre the load rises costs five centimetres of effort travel.' },
    { kind: 'callout', tone: 'definition', title: 'Efficiency — the honesty dial', text: 'The efficiency (η) of a machine is the ratio of its mechanical advantage to its velocity ratio, expressed as a percentage: η = MA/VR × 100%. It says how much of the ideal, frictionless trade the real machine actually delivers. For an ideal machine MA = VR and η = 100%; every real machine has η below 100%, because friction always diverts some of the input work into heat and sound.' },
    { kind: 'equation', latex: '\\eta = \\frac{MA}{VR} \\times 100\\%', note: 'The honesty dial, in percent. Efficiency can never exceed 100% — an efficiency above 100% would mean the machine returned more work than it received, and the conservation law of lesson 6.2 forbids exactly that.' },
    { kind: 'table', caption: 'The three dials at a glance', head: ['Dial', 'Formula', 'What it measures', 'Who fixes it'], rows: [
      ['mechanical advantage', 'MA = load/effort', 'the force gain actually delivered', 'the real machine, friction included'],
      ['velocity ratio', 'VR = effort arm/load arm', 'the distance trade the design offers', 'the geometry alone'],
      ['efficiency', 'η = MA/VR × 100%', 'the fraction of the ideal trade that survives friction', 'friction — and it never tops 100%'],
    ] },
    { kind: 'para', text: 'Read the three dials together and the anatomy of the trade appears. The velocity ratio is the promise printed on the design: this geometry will trade five centimetres of easy effort travel for one centimetre of hard load travel. The mechanical advantage is the delivery: five centimetres were promised, but friction took its share, and only four newtons of load were managed per newton of effort instead of five. The efficiency is the audit that compares promise to delivery — four-fifths, eighty percent, the twenty percent difference booked to friction as heat. Hold this triple reading; the crowbar section of this lesson runs one machine through all three dials in a single worked register, and every examination question on machines is one of the three dials asked alone or in combination.' },

    { kind: 'heading', text: 'The Lever and the Law of the Lever' },
    { kind: 'para', text: 'The lever is the oldest and simplest machine: a rigid bar that turns about one fixed point. The fixed point is the fulcrum — the pin of the see-saw, the stone under the crowbar, the axle of the wheelbarrow, the elbow of the forearm. Two forces act on the bar: the load, the weight the machine must manage, and the effort, the force you supply. Each force acts at its own distance from the fulcrum, and those two distances — the load arm and the effort arm — are the entire geometry of the machine. Everything a lever does follows from one balance condition on those arms, and Figure 1 lays the whole anatomy out with the arms measured and the balance chip displayed.' },
    { kind: 'figure', caption: 'The lever anatomy: a rigid bar on a fulcrum carries the load on the short load arm and the effort on the long effort arm; the bar balances when effort × effort arm = load × load arm — the law of the lever.', svg: pf6VSvg(680, 320, 'Lever anatomy: a rigid bar rests on a fulcrum triangle near its right end; a load arrow points down at the right end on the short load arm, an effort arrow points down at the left end on the long effort arm, braces measure the effort arm and the load arm, and a chip reads F1 d1 = F2 d2, the law of the lever.', [
      pf6VTxt(340, 26, 'The lever, fully labelled', 15, cV.tealInk, 'middle', '700'),
      pf6VTxt(340, 45, 'one rigid bar, one fulcrum, two arms, one balance law', 10.5, cV.ink),
      pf6VLine(80, 130, 610, 130, cV.ink, 5),
      pf6VLine(80, 80, 80, 122, cV.teal, 3),
      pf6VCircle(80, 122, 3.5, cV.teal),
      pf6VTxt(80, 68, 'effort', 10, cV.teal),
      pf6VLine(600, 80, 600, 122, cV.red, 3),
      pf6VCircle(600, 122, 3.5, cV.red),
      pf6VTxt(600, 68, 'load', 10, cV.red),
      `<polygon points="480,130 462,168 498,168" fill="${cV.amber}" stroke="${cV.orange}" stroke-width="2"/>`,
      pf6VTxt(480, 186, 'fulcrum', 10, cV.ink),
      pf6VLine(80, 196, 80, 212, cV.ink, 1.8),
      pf6VLine(480, 196, 480, 212, cV.ink, 1.8),
      pf6VLine(600, 196, 600, 212, cV.ink, 1.8),
      pf6VLine(80, 204, 478, 204, cV.tealInk, 2),
      pf6VLine(482, 204, 600, 204, cV.orange, 2),
      pf6VTxt(279, 224, 'effort arm', 11, cV.tealInk),
      pf6VTxt(541, 224, 'load arm', 11, cV.orange),
      pf6VBox(240, 246, 200, 40, cV.panel, cV.sep),
      pf6VTxt(340, 272, 'F₁ d₁ = F₂ d₂', 14, cV.ink, 'middle', '700'),
      pf6VTxt(340, 300, 'the moments balance at the fulcrum', 10, cV.ink),
    ]) },
    { kind: 'para', text: 'Figure 1 shows the trade in its plainest form: the effort arm here is long and the load arm short, so this lever is arranged to gain force — a modest effort at the far end balances a heavy load near the fulcrum. The balance condition is the law of the lever, and it is a bookkeeping statement, not a new principle: a force’s turning effect about the fulcrum — its moment — is the force times its perpendicular distance from the fulcrum, and a bar holds still exactly when the clockwise moments equal the anticlockwise ones. In symbols, F₁d₁ = F₂d₂: one side’s force times its arm must equal the other side’s force times its arm. The moment, measured in newton-metres, is the currency the lever trades in, and the law of the lever says the two sides of the fulcrum must spend equal amounts.' },
    { kind: 'derivation', title: 'The law of the lever from moments', statement: 'A rigid bar pivots freely about a fulcrum. A load hangs on one side at distance dL from the fulcrum and an effort holds the other side at distance dE. Show that balance demands effort × effort arm = load × load arm, and read off what the ideal machine’s dials must read.', steps: [
      { label: 'Turn each force into a moment', formula: 'M = F \\times d', explanation: 'A force’s turning effect about the pivot is its size times its perpendicular distance from the pivot — the moment, in newton-metres. The load creates one moment on its side of the fulcrum, the effort another on the far side.' },
      { label: 'Balance demands equal moments', formula: '\\text{effort} \\times d_E = \\text{load} \\times d_L', explanation: 'The bar holds still only when the two turning effects cancel — the clockwise moment equals the anticlockwise moment. Unequal moments mean rotation: the bar swings toward the side that carries the larger one.' },
      { label: 'Read the force dial', formula: '\\frac{\\text{load}}{\\text{effort}} = \\frac{d_E}{d_L}', explanation: 'Divide both sides by the effort and the load: the force gain equals the arm ratio. For the frictionless bar the mechanical advantage is exactly the effort arm over the load arm — which is the velocity ratio itself.' },
      { label: 'Read the honesty dial', formula: 'MA = VR, \\quad \\eta = 100\\%', explanation: 'With MA equal to VR, the efficiency formula gives one hundred percent: the ideal lever wastes nothing. Friction at the fulcrum is what drags a real lever below that ceiling, and the crowbar register later in this lesson books the loss exactly.' },
    ], result: 'Balance of moments forces effort × effort arm = load × load arm; an ideal lever therefore has MA = VR and η = 100%, and every real lever falls short only by friction.' },
    { kind: 'para', text: 'One number register makes the law concrete before the worked examples: the see-saw. A 40 kg child sits 2 m from the pivot; an 80 kg adult sits 1 m from the pivot on the other side. The child’s weight is 40 × 9.8 = 392 N (this chapter’s pinned value g = 9.8 m/s²), so the child’s moment is 392 × 2 = 784 N m. The adult’s weight is 80 × 9.8 = 784 N, so the adult’s moment is 784 × 1 = 784 N m. The moments are equal, the see-saw balances — and the g cancels from both sides anyway, which is why the school shortcut of balancing masses directly (40 × 2 = 80 × 1) gives the same verdict. The trade is visible in the numbers: the light child bought a heavy passenger by paying in distance, sitting twice as far from the pin.' },
    { kind: 'callout', tone: 'historical', title: 'The lever gets its law first', text: 'The lever is the one machine whose theory arrived before its machinery mattered at scale: Archimedes is credited with the first written statement of the law of the lever — balance of moments about the fulcrum — in the ancient world, and with the famous boast, reported in varying wording, that given a place to stand he could move the Earth with a long enough lever. The boast is honest physics: the arm ratio is unlimited in principle, so no load is too heavy for a lever of sufficient length — only the lever’s own weight and the strength of its parts set the practical limit.' },

    { kind: 'heading', text: 'The Three Classes' },
    { kind: 'para', text: 'The law of the lever does not care where along the bar the three players stand — fulcrum, load and effort can be arranged in any order, and the moment balance runs identically. But the order changes everything a user cares about: which arm is long, which is short, whether force is gained or spent. The three distinct arrangements are the three classes of lever, and the sorting rule is beautifully economical: look at which of the three players sits between the other two. If the fulcrum sits between the load and the effort, it is Class I. If the load sits between the fulcrum and the effort, it is Class II. If the effort sits between the fulcrum and the load, it is Class III. Figure 2 lines up the three classes side by side, badges on each player, with each class’s signature trade written beneath.' },
    { kind: 'figure', caption: 'The three lever classes on one strip: Class I puts the fulcrum between load and effort (crowbar, see-saw, pliers), Class II puts the load between (wheelbarrow, nutcracker — MA above 1 always), Class III puts the effort between (forearm, tongs — MA below 1, speed bought with force).', svg: pf6VSvg(680, 360, 'The three lever classes side by side: three panels each with a short bar on a fulcrum triangle and three lettered badges F, L and E; Class I orders L, F, E with the fulcrum between, Class II orders F, L, E with the load between, Class III orders F, E, L with the effort between; each panel lists its examples and its trade.', [
      pf6VTxt(340, 26, 'The three classes of lever', 15, cV.tealInk, 'middle', '700'),
      pf6VTxt(340, 45, 'which of F, L and E sits between the other two decides the class', 10.5, cV.ink),
      pf6VBox(20, 62, 200, 238, cV.paper, cV.sep),
      pf6VTxt(120, 86, 'Class I', 12.5, cV.tealInk, 'middle', '700'),
      pf6VLine(50, 150, 190, 150, cV.ink, 3.5),
      `<polygon points="120,150 108,172 132,172" fill="${cV.panel2}" stroke="${cV.orange}" stroke-width="2"/>`,
      pf6VLine(96, 172, 144, 172, cV.ink, 2),
      pf6VCircle(62, 143, 11, cV.red),
      pf6VTxt(62, 145, 'L', 10, cV.white),
      pf6VCircle(120, 143, 11, cV.amber),
      pf6VTxt(120, 145, 'F', 10, cV.white),
      pf6VCircle(178, 143, 11, cV.teal),
      pf6VTxt(178, 145, 'E', 10, cV.white),
      pf6VTxt(120, 198, 'fulcrum between', 10, cV.ink),
      pf6VTxt(120, 216, 'crowbar, see-saw, pliers', 9.5, cV.ink),
      pf6VTxt(120, 234, 'MA either side of 1', 9.5, cV.tealInk),
      pf6VBox(240, 62, 200, 238, cV.paper, cV.sep),
      pf6VTxt(340, 86, 'Class II', 12.5, cV.tealInk, 'middle', '700'),
      pf6VLine(270, 150, 410, 150, cV.ink, 3.5),
      `<polygon points="290,150 278,172 302,172" fill="${cV.panel2}" stroke="${cV.orange}" stroke-width="2"/>`,
      pf6VLine(266, 172, 314, 172, cV.ink, 2),
      pf6VCircle(290, 143, 11, cV.amber),
      pf6VTxt(290, 145, 'F', 10, cV.white),
      pf6VCircle(340, 143, 11, cV.red),
      pf6VTxt(340, 145, 'L', 10, cV.white),
      pf6VCircle(395, 143, 11, cV.teal),
      pf6VTxt(395, 145, 'E', 10, cV.white),
      pf6VTxt(340, 198, 'load between — MA above 1', 10, cV.ink),
      pf6VTxt(340, 216, 'wheelbarrow, nutcracker', 9.5, cV.ink),
      pf6VTxt(340, 234, 'force gained, distance paid', 9.5, cV.tealInk),
      pf6VBox(460, 62, 200, 238, cV.paper, cV.sep),
      pf6VTxt(560, 86, 'Class III', 12.5, cV.tealInk, 'middle', '700'),
      pf6VLine(490, 150, 630, 150, cV.ink, 3.5),
      `<polygon points="510,150 498,172 522,172" fill="${cV.panel2}" stroke="${cV.orange}" stroke-width="2"/>`,
      pf6VLine(486, 172, 534, 172, cV.ink, 2),
      pf6VCircle(510, 143, 11, cV.amber),
      pf6VTxt(510, 145, 'F', 10, cV.white),
      pf6VCircle(560, 143, 11, cV.teal),
      pf6VTxt(560, 145, 'E', 10, cV.white),
      pf6VCircle(620, 143, 11, cV.red),
      pf6VTxt(620, 145, 'L', 10, cV.white),
      pf6VTxt(560, 198, 'effort between — MA below 1', 10, cV.ink),
      pf6VTxt(560, 216, 'forearm, tongs', 9.5, cV.ink),
      pf6VTxt(560, 234, 'speed and reach gained', 9.5, cV.tealInk),
      pf6VTxt(340, 330, 'every class pays the same price: the work out never exceeds the work in', 11, cV.ink),
    ]) },
    { kind: 'table', caption: 'The three classes, their examples and their trades', head: ['Class', 'Arrangement on the bar', 'Everyday examples', 'What it trades'], rows: [
      ['Class I', 'fulcrum between load and effort', 'crowbar, see-saw, pliers', 'either way — the arm ratio sets MA above or below 1'],
      ['Class II', 'load between fulcrum and effort', 'wheelbarrow, nutcracker', 'always force gained (MA above 1) — distance paid'],
      ['Class III', 'effort between fulcrum and load', 'forearm, tongs', 'always force lost (MA below 1) — speed and reach gained'],
    ] },
    { kind: 'para', text: 'Walk the strip from left to right and watch the trade change hands. Class I is the honest broker: with the fulcrum in the middle, either arm can be the longer one, so the crowbar can gain force (fulcrum near the nail) or gain speed (fulcrum near the hand), and the see-saw gains nothing fixed at all — it balances whatever the two arms dictate. Class II is the committed force-gainer: the load always sits between the fulcrum and the effort, so the effort arm — fulcrum to hands — is always the longer arm, always longer even than it looks, and the mechanical advantage is always above 1. That is why the wheelbarrow works at all: the wheel’s axle is the fulcrum, the cargo is the load in between, and your hands at the far end of the handles lift with less force than the cargo weighs. Class III is the committed force-spender: the effort always sits between the fulcrum and the load, the effort arm is always the shortest, and MA is always below 1 — a design chosen not for force but for speed and reach, as the forearm section below makes vivid.' },
    { kind: 'callout', tone: 'insight', title: 'The class decides the trade before you touch the bar', text: 'The sorting rule — which player sits between the other two? — is not naming ritual; it is the trade in disguise. Whichever player is between the other two has the shortest reach, and the arms decide the dials: fulcrum between leaves the trade free, load between forces MA above 1 (force gained), effort between forces MA below 1 (force spent on speed). Identify the class first, and you know the machine’s bargain before computing anything.' },
    { kind: 'para', text: 'A note on counting players honestly. Pliers are a pair of Class I levers sharing a fulcrum at the hinge — each jaw is one bar; the tongs are a pair of Class III levers, each arm carrying the grip effort between the joint and the food it holds. The nutcracker hinges the long way: nut between hinge and hands — Class II. The scissors belong with the pliers, the bottle opener with the wheelbarrow, the fishing rod and the hockey stick with the forearm. Once the sorting rule is in hand, a walk through any kitchen or toolbox becomes a classification exercise, and every classification lands with a trade attached: force gained, force spent, or both available.' },

    { kind: 'heading', text: 'The Crowbar Register, End to End' },
    { kind: 'para', text: 'Now run one machine through all three dials at once, and take for the register the classic Class I lever: the crowbar prying a load. The pinned numbers are these. The load is 1200 N — a crate or beam resisting with that force. The effort arm, fulcrum to the hands, is 1.5 m. The load arm, fulcrum to the load, is 0.3 m. The machine is a lever with unequal arms, the effort arm five times the load arm, and everything about the trade follows from that one geometric fact. Compute the dials in the order the buyer, the designer and the auditor would: velocity ratio first, because geometry speaks before anyone pushes; ideal effort second; real effort and efficiency last, because friction bills last.' },
    { kind: 'para', text: 'The geometry speaks first: the velocity ratio is the effort arm over the load arm, VR = 1.5/0.3 = 5. The design therefore promises a five-to-one distance trade — every centimetre the load rises must be bought with five centimetres of effort travel. The force side of the ideal promise follows immediately: a frictionless lever with MA = VR would lift the 1200 N load with an ideal effort of 1200/5 = 240 N. Then reality files its return: the real crowbar, its fulcrum edge biting and flexing, is found to deliver a mechanical advantage of only 4 — the operator actually applies 1200/4 = 300 N to manage the load. The efficiency is the delivery divided by the promise: η = MA/VR = 4/5 = 80%. Twenty percent of the operator’s work never reached the load; friction took it, mostly as heating at the fulcrum edge. The worked example books the whole triad step by step.' },
    { kind: 'example', title: 'The crowbar triad — VR, MA and η together', steps: [
      'Split: three dials, one machine — geometry first, then the ideal force, then the real delivery and the audit.',
      'Take the velocity ratio: VR = effort arm/load arm = 1.5/0.3 = 5 — the design’s distance trade, fixed before anyone pushes.',
      'Take the ideal effort: with MA = VR on the frictionless bar, effort = load/VR = 1200/5 = 240 N.',
      'Take the real delivery: the actual machine shows MA 4, so the real effort is load/MA = 1200/4 = 300 N — sixty newtons of friction tax on every push.',
      'So, the efficiency: η = MA/VR × 100% = 4/5 × 100% = 80% — one fifth of the work in is billed to friction at the fulcrum.',
      'Check: 80% is below 100% as the conservation law demands, and MA 4 is below VR 5 by the same fraction — the two shortfalls are one shortfall seen from the force side and the honesty side.',
    ], answer: 'VR 5, ideal effort 240 N, real MA 4, real effort 300 N, η 80%' },
    { kind: 'para', text: 'Pause on the check line, because it generalizes into the sharpest quick test in the machines chapter. For any machine, MA divided by VR is the efficiency, so the force shortfall and the honesty dial are the same measurement: a machine whose MA falls below its VR is a machine losing work to friction, in exactly the proportion MA/VR. There is no way for a real machine to show MA above VR — that would be efficiency above 100%, work created from nothing, and the law of lesson 6.2 stands guard. When an examination hands you any two of the three dials, the third is one division away; when it hands you MA above VR, the data is wrong, not the physics.' },

    { kind: 'heading', text: 'Two More Registers' },
    { kind: 'para', text: 'The crowbar register covered the Class I force-gainer and the full triad. Two further registers round out the chapter’s spread: the see-saw balance done as honest moment bookkeeping, and the Class III forearm read — the machine that deliberately loses force. Between them they cover the three postures a lever can take: force gained (crowbar), balance struck (see-saw), and force spent on speed (forearm). Work each with the same discipline — name the arms, balance the moments, then read the dials — and the method transfers unchanged to every lever question this subject can set.' },
    { kind: 'example', title: 'The see-saw balance', steps: [
      'Split: two weights, two arms, one fulcrum — book each side’s moment and compare.',
      'Take the child’s side: mass 40 kg at 2 m gives weight 40 × 9.8 = 392 N and moment 392 × 2 = 784 N m.',
      'Take the adult’s side: mass 80 kg at 1 m gives weight 80 × 9.8 = 784 N and moment 784 × 1 = 784 N m.',
      'So, the moments are equal — 784 N m against 784 N m — and the see-saw balances exactly.',
      'Check: the g of 9.8 m/s² appears on both sides and cancels, which is why balancing masses directly (40 × 2 = 80 × 1) gives the same verdict; and the trade is visible — the light child paid in distance, sitting twice as far from the pin.',
    ], answer: '784 N m on each side — 40 kg at 2 m exactly balances 80 kg at 1 m' },
    { kind: 'para', text: 'The see-saw also shows the law of the lever as a design tool rather than a verdict machine. Suppose the adult leans out to 1.5 m: the adult’s moment becomes 784 × 1.5 = 1176 N m against the child’s 784, and the child’s side rises. To rebalance at the original 2 m the child would need a 60 kg friend, or a longer arm — the law tells you precisely which knob turns which consequence. Every seesaw, balance scale and lever question in existence is this knob-turning, and the moment bookkeeping never changes: weight times arm, both sides, compare.' },
    { kind: 'example', title: 'The forearm read — why the biceps attach close to the elbow', steps: [
      'Split: identify the players. The elbow joint is the fulcrum; the biceps tendon supplies the effort a short way from it; the weight in the hand is the load at the far end — Class III, effort between.',
      'Take the arms, illustratively: an effort arm of about 4 cm against a load arm of about 32 cm gives VR = 32/4 = 8 — the design promises an eight-to-one distance trade in the hand’s favour.',
      'So, the force dial: with MA equal to VR ideally, the biceps must pull with about eight times the load’s weight to hold it — force is spent, never gained.',
      'Take the repayment: the hand moves eight times as far and eight times as fast as the muscle shortens — a small biceps contraction becomes a wide, quick sweep of the hand.',
      'Check: the trade is the same old bargain run backwards. The crowbar bought force with distance; the forearm sells force back to buy speed and reach — and no machine, muscle included, escaped the conservation law to do it.',
    ], answer: 'a Class III lever with MA below 1: the biceps pull harder than the load weighs, and the hand gains speed and reach (VR 8 in the 4 cm against 32 cm illustration)' },
    { kind: 'para', text: 'The forearm answers a question every beginning physiologist asks: why would evolution attach the muscle so close to the joint, on the worst possible side of the lever law? Because the body is not lifting weights in a gym — it is swinging hands, feet and tools quickly through wide arcs. A muscle that shortened the full distance the hand travels would need to be as long as the arm itself; attached close in, it shortens a few centimetres and the hand sweeps half a metre. The cost is the enormous tendon forces — the biceps pulling several times the load it holds — which is why the tendons anchor to bone and why heavy loads are carried close to the body: folding the load in shortens the load arm, and the moment bookkeeping relents. Class III is everywhere the body needs reach and speed, and nowhere it needs raw force.' },

    { kind: 'heading', text: 'What the Trade Cannot Buy' },
    { kind: 'para', text: 'Close the ledger where the conservation law insists. The machines of this lesson moved forces around — a 300 N effort managing a 1200 N load, a 392 N child balancing a 784 N adult — and in every case the work books balanced: effort times its distance on one line, load times its distance on the other, friction taking the difference as heat at every real fulcrum. The crowbar’s twenty percent efficiency shortfall was not lost from the universe; it was billed, honestly, to heating at the metal edge. This is the last accounting habit chapter 6 leaves you with: whenever a machine seems to give something for nothing, find the missing entry — it is always friction, and the efficiency dial always names its size.' },
    { kind: 'para', text: 'The lever itself has one more story, and it waits one lesson ahead. The lever trades in straight lines — a bar swinging through arcs, arms measured along them. Bend the lever into a circle, mount it on an axle, and the same law of moments runs a machine that turns instead of tilts: the wheel-and-axle, the lever’s round cousin, where the effort arm becomes a wheel’s radius and the load arm an axle’s radius. Put teeth on the rims and let one wheel drive another, and the wheel-and-axle becomes the gear — the machine that runs every clock, bicycle and gearbox ever built. The next lesson, The Wheel-and-Axle and Gears (pf-the-wheel-and-axle-and-gears), opens that round register, with the same three dials waiting to be read. Take the lever with you: every rotation of every wheel is F₁d₁ = F₂d₂ wearing a curve.' },
    { kind: 'terms', items: [
      { term: 'simple machine', def: 'A device that trades force for distance (or distance for force) — never work — by the conservation law; the school register’s originals are the lever, wheel-and-axle, pulley, inclined plane, wedge and screw.' },
      { term: 'mechanical advantage', def: 'The force dial: MA = load/effort, the number of newtons of load each newton of effort actually manages on the real machine. Above 1 means force gained; below 1 means force deliberately spent.' },
      { term: 'velocity ratio', def: 'The distance dial: VR = dE/dL, the distance the effort travels for each unit distance the load travels — for a lever, effort arm ÷ load arm. Fixed by geometry alone, before any force is applied.' },
      { term: 'efficiency', def: 'The honesty dial: η = MA/VR × 100%, the fraction of the ideal trade friction allows the real machine to deliver. Always at or below 100%; the shortfall is the work friction took.' },
      { term: 'lever', def: 'A rigid bar that turns about one fixed point, carrying a load on one arm and an effort on the other — the simplest machine and the model for reading all the others.' },
      { term: 'fulcrum', def: 'The fixed point about which a lever turns — the pin of the see-saw, the stone under the crowbar, the axle of the wheelbarrow, the elbow of the forearm. Both arms are measured from it.' },
      { term: 'law of the lever', def: 'The balance of moments: effort × effort arm = load × load arm, or F₁d₁ = F₂d₂. A lever holds still exactly when the moments on the two sides of the fulcrum are equal.' },
      { term: 'the three lever classes', def: 'The three arrangements of fulcrum, load and effort along the bar, sorted by which player sits between the other two: Class I fulcrum between, Class II load between (MA always above 1), Class III effort between (MA always below 1).' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'How machines and levers are examined', text: 'Definition questions want the three dials exactly: MA = load/effort, VR = dE/dL (effort arm ÷ load arm for levers), η = MA/VR × 100%, with the ideal machine reading MA = VR and η = 100%. Numerical questions run the crowbar pattern: compute VR from the arms, ideal effort as load/VR, then divide by reality for MA and finish with η — quote η above 100% and you have contradicted energy conservation, which examiners set as a deliberate trap. Classification questions show a picture and ask the class: find which of F, L and E sits between the other two. Moment-balance questions are the law of the lever dressed up: book weight × arm on each side and compare, cancelling g when masses are balanced against masses.' },
    { kind: 'formula', name: 'Mechanical advantage', latex: 'MA = \\frac{\\text{load}}{\\text{effort}}', note: 'The force gain actually delivered by the real machine, friction included. A pure ratio — no unit.' },
    { kind: 'formula', name: 'Velocity ratio', latex: 'VR = \\frac{d_E}{d_L} = \\frac{\\text{effort arm}}{\\text{load arm}}', note: 'The distance trade the geometry offers, computed before any force is applied. Also a pure ratio.' },
    { kind: 'formula', name: 'Efficiency', latex: '\\eta = \\frac{MA}{VR} \\times 100\\%', note: 'The honesty dial tying force to distance: ideal machine η = 100%; every real machine pays friction from this line.' },
    { kind: 'formula', name: 'Law of the lever', latex: 'F_1 d_1 = F_2 d_2', note: 'Balance of moments about the fulcrum: force times arm on one side equals force times arm on the other — in newton-metres.' },
    { kind: 'quiz', items: [
      { q: 'A machine is advertised with the claim that it multiplies the work you put in. Judged by the physics of this chapter, the claim is:', options: [
        'true, provided the machine has no moving parts',
        'true whenever the machine is well oiled',
        'true, because a mechanical advantage above 1 proves it',
        'false — no machine multiplies work; it only trades force for distance',
      ], answer: 3, explain: 'Energy conservation (lesson 6.2) is the audit no machine escapes: the work out can never exceed the work in, and friction only shrinks the return. A machine changes the size of the force and the distance it moves through — the product is never multiplied. An MA above 1 says force was gained, not work created, and oiling the machine only pays friction less.' },
      { q: 'The mechanical advantage of a machine is defined as:', options: [
        'load ÷ effort',
        'effort ÷ load',
        'effort arm ÷ load arm',
        'work out ÷ work in',
      ], answer: 0, explain: 'MA = load/effort — the force dial, counting how many newtons of load each newton of effort manages. The effort arm ÷ load arm ratio is the velocity ratio, the distance trade fixed by geometry; and work out ÷ work in is the efficiency’s territory, where the answer can never exceed 100%. Three dials, three different definitions — the examiner counts on you mixing them.' },
      { q: 'In a wheelbarrow the wheel’s axle is the fulcrum, the cargo sits between the axle and the handles, and your hands lift at the handles. The wheelbarrow is therefore a lever of:', options: [
        'Class I — fulcrum between load and effort',
        'Class II — load between fulcrum and effort',
        'Class III — effort between fulcrum and load',
        'no class — a wheelbarrow is not a lever',
      ], answer: 1, explain: 'The cargo — the load — sits between the axle (fulcrum) and the hands (effort), which is exactly the Class II arrangement, and the class explains the machine: the effort arm from axle to hands is always longer than the load arm from axle to cargo, so MA is always above 1 and force is always gained. The nutcracker hides in the same class.' },
      { q: 'A crowbar has effort arm 1.5 m and load arm 0.3 m. Its velocity ratio, its measured mechanical advantage and its efficiency are:', options: [
        'VR 5, MA 5, η 100%',
        'VR 4, MA 5, η 125%',
        'VR 5, MA 4, η 80%',
        'VR 5, MA 4, η 40%',
      ], answer: 2, explain: 'The geometry gives VR = 1.5/0.3 = 5. The real machine delivered MA 4 — a 1200 N load managed by a 300 N effort — so η = MA/VR = 4/5 = 80%, the friction tax named. The 125% option is the fantasy the conservation law forbids: an efficiency above 100% would mean work created from nothing, and the 40% option misapplies the formula.' },
      { q: 'Your forearm is a Class III lever: the biceps attach a few centimetres from the elbow, the load is held in the hand far away. What does this design buy, and what does it cost?', options: [
        'it multiplies force — the biceps lift heavy loads with tiny efforts',
        'it has MA above 1 and gains force and speed together',
        'it does nothing — muscles are not machines',
        'it has MA below 1 — the biceps pull harder than the load weighs, but the hand moves fast and far',
      ], answer: 3, explain: 'Class III places the effort between fulcrum and load, so the effort arm is always the shortest and MA is always below 1. The biceps pay in force — pulling with several times the load’s weight — and are repaid in speed and reach: the hand sweeps much farther and faster than the muscle shortens, the same trade the crowbar makes run in reverse.' },
    ] },
    { kind: 'exercises', title: 'Practice — machines and the lever', sets: [
      { level: 'L1', questions: [
        { q: 'Define the three dials of a machine — mechanical advantage, velocity ratio and efficiency — in one sentence each, and say which of them is fixed by geometry alone.', solution: [
          'Split: three definitions, three different questions — force, distance, honesty.',
          'Take the force dial: MA = load/effort — how many newtons of load each newton of effort actually manages on the real machine.',
          'Take the distance dial: VR = dE/dL, the effort arm over the load arm — how far the effort must travel for each unit the load travels.',
          'So, the honesty dial: η = MA/VR × 100% — the fraction of the ideal trade friction lets the real machine deliver.',
          'Check: VR is the one fixed by geometry alone — arm lengths and arrangement decide it before any force is applied; MA waits on the real push, and η compares the two.',
        ], answer: 'MA = load/effort (force gained); VR = dE/dL = effort arm/load arm (distance trade, geometry-fixed); η = MA/VR × 100% (the friction audit)' },
        { q: 'State what the ideal machine’s dials read, and explain why no real machine reaches that reading.', solution: [
          'Split: the ideal machine is the frictionless limit — read its dials and name the thief.',
          'Take the ideal reading: with no friction, the machine delivers the full geometric trade, so MA = VR and η = MA/VR × 100% = 100%.',
          'Take the real machine: friction at every pivot and edge diverts some of the input work into heat and sound, so the load receives less work than the effort supplied.',
          'So, the real MA falls below the ideal VR in exact proportion to the loss, and η drops below 100% — the shortfall is the friction bill.',
          'Check: an η above 100% would mean work created from nothing, which the conservation law of lesson 6.2 forbids — the ideal reading is a ceiling, never a floor.',
        ], answer: 'MA = VR and η = 100% — the ceiling no real machine reaches, because friction always takes its share of the work' },
      ] },
      { level: 'L2', questions: [
        { q: 'A lever manages a load of 1200 N with an effort of 300 N. Compute its mechanical advantage, and say what the number means in plain words.', solution: [
          'Split: one dial, one division — then translate the ratio into words.',
          'Take the formula: MA = load/effort = 1200/300.',
          'So, MA = 4 — each newton of effort manages four newtons of load.',
          'Check: the number carries no unit, because it is one force divided by another; and MA 4 on this machine should pair with a VR of at least 4, since η = MA/VR cannot exceed 100%.',
        ], answer: 'MA = 4 — each newton of effort handles four newtons of load' },
        { q: 'A lever has effort arm 1.5 m and load arm 0.3 m. Compute its velocity ratio, and state what the machine promises: for each centimetre the load rises, how far must the effort travel?', solution: [
          'Split: the distance dial comes from the arms alone — geometry speaks before anyone pushes.',
          'Take the formula: VR = effort arm/load arm = 1.5/0.3.',
          'So, VR = 5 — the design promises a five-to-one distance trade.',
          'Check: for each centimetre the load rises, the effort must sweep five centimetres — and in exchange the ideal machine offers a fivefold force gain, MA = VR on the frictionless bar.',
        ], answer: 'VR = 5 — every centimetre of load rise is bought with five centimetres of effort travel' },
      ] },
      { level: 'L3', questions: [
        { q: 'The see-saw register: a 40 kg child sits 2 m from the pivot and an 80 kg adult sits 1 m away on the other side. Book both moments (g = 9.8 m/s²) and decide whether the see-saw balances.', solution: [
          'Split: two weights, two arms, one comparison of moments.',
          'Take the child’s side: weight 40 × 9.8 = 392 N at 2 m gives moment 392 × 2 = 784 N m.',
          'Take the adult’s side: weight 80 × 9.8 = 784 N at 1 m gives moment 784 × 1 = 784 N m.',
          'So, 784 N m against 784 N m — the moments are equal and the see-saw balances exactly.',
          'Check: the 9.8 m/s² sits on both sides and cancels, which is why balancing masses directly (40 × 2 = 80 × 1) gives the same verdict — the law of the lever, F₁d₁ = F₂d₂, doing its work.',
        ], answer: '784 N m on each side — balanced, with the light child buying the heavy adult by paying in distance' },
        { q: 'The crowbar of the lesson’s register has VR 5 and faces a load of 1200 N. Compute the ideal effort, and then the real effort if the machine’s actual mechanical advantage is 4.', solution: [
          'Split: two efforts — the ideal one from the geometry, the real one from the machine’s measured delivery.',
          'Take the ideal effort: MA = VR on the frictionless bar, so effort = load/VR = 1200/5 = 240 N.',
          'Take the real effort: the actual machine shows MA 4, so effort = load/MA = 1200/4 = 300 N.',
          'So, friction charges sixty newtons on every push — the gap between the 240 N promise and the 300 N delivery.',
          'Check: the two efforts give the efficiency directly, 240/300 = 80%, matching η = MA/VR = 4/5 — one audit, two routes, one number.',
        ], answer: 'ideal effort 240 N, real effort 300 N — friction’s tax is 60 N on every push', figures: [{ caption: 'The crowbar force map: the 300 N effort on the 1.5 m effort arm supplies 300 × 1.5 = 450 N m of moment against the load’s 1200 × 0.3 = 360 N m — the extra 90 N m is the work friction bills at the fulcrum.', svg: pf6VSvg(340, 210, 'The crowbar force map: a bar rests on a fulcrum triangle near its right end; a downward effort arrow labelled 300 N acts at the left end on the 1.5 m effort arm, a downward load arrow labelled 1200 N acts at the right end on the 0.3 m load arm, and a chip reads effort × 1.5 = load × 0.3.', [
          pf6VTxt(170, 20, 'The crowbar force map', 12, cV.tealInk, 'middle', '700'),
          pf6VLine(40, 78, 295, 78, cV.ink, 4),
          `<polygon points="245,78 233,104 257,104" fill="${cV.amber}" stroke="${cV.orange}" stroke-width="2"/>`,
          pf6VTxt(245, 118, 'fulcrum', 9.5, cV.ink),
          pf6VLine(290, 52, 290, 72, cV.red, 2.5),
          pf6VCircle(290, 72, 3.5, cV.red),
          pf6VTxt(290, 42, 'load 1200 N', 10, cV.red),
          pf6VLine(45, 52, 45, 72, cV.teal, 2.5),
          pf6VCircle(45, 72, 3.5, cV.teal),
          pf6VTxt(45, 42, 'effort 300 N', 10, cV.teal),
          pf6VLine(45, 126, 45, 138, cV.ink, 1.6),
          pf6VLine(245, 126, 245, 138, cV.ink, 1.6),
          pf6VLine(290, 126, 290, 138, cV.ink, 1.6),
          pf6VLine(45, 132, 241, 132, cV.tealInk, 2),
          pf6VLine(249, 132, 290, 132, cV.orange, 2),
          pf6VTxt(143, 152, '1.5 m', 10, cV.tealInk),
          pf6VTxt(269, 152, '0.3 m', 10, cV.orange),
          pf6VBox(70, 168, 200, 30, cV.panel, cV.sep),
          pf6VTxt(170, 188, 'effort × 1.5 = load × 0.3', 11.5, cV.ink, 'middle', '700'),
        ]) }] },
      ] },
      { level: 'L4', questions: [
        { q: 'The efficiency ladder: machine A shows MA 4 with VR 5, and machine B shows MA 3 with VR 5. Compute both efficiencies and read the ladder honestly — what changed between A and B, and what did not?', solution: [
          'Split: one dial each, same geometry — then the comparison.',
          'Take machine A: η = MA/VR × 100% = 4/5 × 100% = 80%.',
          'Take machine B: η = 3/5 × 100% = 60%.',
          'So, the two machines share the same velocity ratio — the same five-to-one distance trade, the same design — but B loses more to friction: only 60% of its input work reaches the load against A’s 80%.',
          'Check: neither value tops 100%, as the conservation law demands, and each machine’s MA shortfall below VR 5 names its own friction bill — the honest ladder reads 80%, then 60%.',
        ], answer: 'A: η 80%; B: η 60% — same VR 5 design, different friction losses' },
        { q: 'The class census: sort the crowbar, the wheelbarrow, the forearm, the pliers, the nutcracker and the tongs into lever classes, and give each class’s trade in one line.', solution: [
          'Split: apply the sorting rule — which player (F, L or E) sits between the other two — to each tool.',
          'Take the between-the-fulcrum-and-hand group: the crowbar and the pliers have the fulcrum between load and effort — Class I, the free trade, MA set by the arm ratio either side of 1.',
          'Take the load-in-the-middle group: the wheelbarrow and the nutcracker hold the load between fulcrum and effort — Class II, MA always above 1, force gained with distance paid.',
          'So, the effort-in-the-middle group: the forearm and the tongs carry the effort between fulcrum and load — Class III, MA always below 1, force spent to buy speed and reach.',
          'Check: every tool lands in exactly one class, and each class drags its trade with it — the census is the trade table in disguise.',
        ], answer: 'Class I: crowbar, pliers (free trade); Class II: wheelbarrow, nutcracker (force gained); Class III: forearm, tongs (force spent on speed)', figures: [{ caption: 'The class sorter: read each tool’s F, L and E positions and ask which sits between the other two — fulcrum between gives Class I, load between gives Class II, effort between gives Class III.', svg: pf6VSvg(340, 210, 'The class sorter: three labelled rows, one per class; Class I reads F between L and E with examples crowbar and pliers, Class II reads L between F and E with examples wheelbarrow and nutcracker, Class III reads E between F and L with examples forearm and tongs.', [
          pf6VTxt(170, 20, 'The class sorter', 12, cV.tealInk, 'middle', '700'),
          pf6VBox(24, 44, 64, 24, cV.panel, cV.sep, 6),
          pf6VTxt(56, 60, 'Class I', 10.5, cV.ink, 'middle', '700'),
          pf6VTxt(100, 60, 'F between L and E', 10.5, cV.ink, 'start'),
          pf6VTxt(100, 80, 'crowbar, see-saw, pliers', 9.5, cV.tealInk, 'start'),
          pf6VBox(24, 104, 64, 24, cV.panel, cV.sep, 6),
          pf6VTxt(56, 120, 'Class II', 10.5, cV.ink, 'middle', '700'),
          pf6VTxt(100, 120, 'L between F and E', 10.5, cV.ink, 'start'),
          pf6VTxt(100, 140, 'wheelbarrow, nutcracker', 9.5, cV.tealInk, 'start'),
          pf6VBox(24, 164, 64, 24, cV.panel, cV.sep, 6),
          pf6VTxt(56, 180, 'Class III', 10.5, cV.ink, 'middle', '700'),
          pf6VTxt(100, 180, 'E between F and L', 10.5, cV.ink, 'start'),
          pf6VTxt(100, 200, 'forearm, tongs', 9.5, cV.tealInk, 'start'),
        ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'Two-force equilibrium with unequal arms: the crowbar holds a 1200 N load on a 0.3 m load arm. Using the law of the lever, find the effort that holds the bar in balance on its 1.5 m effort arm, and verify the moment balance on both sides.', solution: [
          'Split: one unknown effort, one balance law — moments about the fulcrum.',
          'Take the load’s moment: 1200 × 0.3 = 360 N m, turning one way about the fulcrum.',
          'Take the balance demand: effort × 1.5 = 360 N m — the effort’s moment must match.',
          'So, effort = 360/1.5 = 240 N — the ideal effort of the register, from the law of the lever directly.',
          'Check: 240 × 1.5 = 360 N m on the effort side against 1200 × 0.3 = 360 N m on the load side — F₁d₁ = F₂d₂ satisfied to the newton-metre.',
        ], answer: 'effort 240 N — 360 N m of moment on each side of the fulcrum' },
        { q: 'The effort-versus-distance ledger: an ideal crowbar (VR 5) lifts its 1200 N load through 0.1 m. Find how far the effort moves, the work done on the load, the work done by the effort, and verify the ledger balances.', solution: [
          'Split: the distance trade first, then both work lines, then the audit.',
          'Take the distances: VR = dE/dL = 5, so the effort moves dE = 5 × 0.1 = 0.5 m while the load rises 0.1 m.',
          'Take the load line: work out = load × dL = 1200 × 0.1 = 120 J.',
          'Take the effort line: the ideal effort is 1200/5 = 240 N, so work in = 240 × 0.5 = 120 J.',
          'So, 120 J in and 120 J out — the ideal ledger balances exactly, η = 120/120 = 100%.',
          'Check: effort × dE = load × dL is the law of the lever multiplied through by displacement — the machine moved the forces, not the work.',
        ], answer: 'effort moves 0.5 m; 120 J of work on each line — the ideal machine’s books balance' },
      ] },
      { level: 'L6', questions: [
        { q: 'The η below 100% honesty reflection: the real crowbar (MA 4) lifts its 1200 N load through 0.2 m, its operator applying the 300 N effort through the matching 1.0 m. Book both work lines, name the missing work, and connect the finding to the conservation law of lesson 6.2.', solution: [
          'Split: two work lines, one gap, one law — the full audit.',
          'Take the useful line: work out = 1200 × 0.2 = 240 J — what the load actually received.',
          'Take the input line: work in = 300 × 1.0 = 300 J — what the operator spent.',
          'So, the gap is 300 − 240 = 60 J, exactly 20% of the input: η = 240/300 = 80%, matching MA/VR = 4/5.',
          'Take the honesty step: the 60 J is not destroyed — the conservation law of lesson 6.2 forbids destruction. It left the mechanical ledger as heat at the fulcrum edge and sound of straining metal.',
          'Check: efficiency below 100% is not a machine’s failure but its friction bill, itemized — the missing work is always found, billed to heat.',
        ], answer: '240 J out, 300 J in, 60 J to friction as heat and sound — η 80%, the conservation law enforced' },
        { q: 'The two-traps warning: state and correct the two classic errors in lever work — (i) believing a machine’s MA can exceed its VR, and (ii) measuring the load arm from anywhere but the fulcrum.', solution: [
          'Split: two traps, two corrections — one from the dials, one from the geometry.',
          'Trap one: MA above VR would force η = MA/VR above 100% — work created from nothing. The correction: on any real machine MA ≤ VR, with equality only in the frictionless ideal; a data table showing MA 6 on a VR 5 machine contains an error, not a miracle.',
          'Trap two: the load arm is the perpendicular distance from the FULCRUM to the load, not from the effort end, not from the bar’s middle, and not the bar’s total length. The correction: mark the fulcrum first, then measure each arm from it — the crowbar’s 0.3 m load arm is fulcrum-to-load, with 1.2 m of bar still standing on the effort side.',
          'So, both traps fall to the same discipline: fix the fulcrum, measure the arms from it, and let η = MA/VR audit the data before any conclusion.',
          'Check: with the arms honest, VR 5 on the crowbar; with the audit run, no MA above 5 can survive — the geometry and the law police each other.',
        ], answer: 'MA can never exceed VR (η would top 100% — forbidden), and both arms are measured from the fulcrum' },
      ] },
    ] },
  ],
}


/* ================================================================== */
/* lesson 6.4 — from docs/research/pf-ch06-wip/part-pf605.ts */
/* ================================================================== */

const cW = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const fW = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf6WSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf6WTxt = (x: number, y: number, s: string, size = 13, color = cW.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fW}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf6WLine = (x1: number, y1: number, x2: number, y2: number, color = cW.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf6WBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf6WCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf6WArrow = (x1: number, y1: number, x2: number, y2: number, color = cW.ink, w = 2.5): string =>
  pf6WLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const gearTeeth = (cx: number, cy: number, r: number, n: number, color: string, phase = 0): string[] => {
  const out: string[] = []
  for (let i = 0; i < n; i++) {
    const a = (2 * Math.PI * (i + phase)) / n
    const c = Math.cos(a), s = Math.sin(a)
    out.push(pf6WLine(cx + r * c, cy + r * s, cx + (r + 7) * c, cy + (r + 7) * s, color, 2))
  }
  return out
}

export const lessonPf605: Lesson = {
  id: 'pf-the-wheel-and-axle-and-gears',
  number: '6.5',
  title: 'The Wheel-and-Axle and Gears',
  concepts: ['wheel and axle', 'gear', 'gear ratio', 'torque trade', 'gear train', 'idler gear', 'the bicycle register'],
  objectives: [
    'Read any wheel-and-axle as a rotating lever and compute its velocity ratio R/r, its ideal effort and its efficiency-taxed real effort',
    'Explain the no-slip pass-through at a meshed gear rim and compute what a gear ratio does to speed and to torque',
    'Multiply the ratios of a two-stage gear train and state exactly what an idler gear changes and what it leaves alone',
    'Run the bicycle register digit by digit — tooth ratio, wheel circumference, metres per pedal revolution and metres per minute at a given cadence',
    'Avoid the two classic traps: the gear ratio inverted, and diameters standing in where radii belong',
  ],
  prerequisites: ['pf-simple-machines-and-the-lever'],
  sources: ['cengage-p1-work-energy-power', 'ncert-class9-work-energy'],
  blocks: [
    { kind: 'heading', text: 'The Lever Learns to Turn' },
    { kind: 'para', text: 'The last lesson, Simple Machines and the Lever (pf-simple-machines-and-the-lever), left the lever standing still: a rigid bar pivoting about a fulcrum, trading a long effort arm for a short load arm, with three dials — velocity ratio, mechanical advantage and efficiency — reading out the promise, the delivery and the tax. This lesson sets that bar spinning. Fix a wheel rigidly to an axle so that the two must turn together through the same angle, and you have built a rotating lever: the wheel’s radius and the axle’s radius are the two arms, the rim is where the effort pushes, the axle’s surface is where the load hangs, and one full turn of the machine carries each of them along its own circle. Every dial from the lever lesson carries over unchanged — VR = R/r now, MA = VR at the ideal, η the tax that reality collects.' },
    { kind: 'para', text: 'Two register rules ride along from the same chapter, and both are bookkeeping laws rather than machine facts. First, a machine trades force for distance and never multiplies work: whatever force the wheel-and-axle multiplies, it taxes distance by the same factor, and the work ledger balances at best. That is the conservation register of this chapter speaking — energy is bookkept, never created by a clever arrangement of spokes and ropes. Second, this lesson books its numbers as forces and distances — the windlass load is a measured 250 N, not a mass to be converted — and wherever a weight must be built from a mass, the chapter keeps its pinned g = 9.8 m/s². Hold the ledger picture in view throughout: an ideal machine is a fair trader, a real machine pays friction’s tax, and no gearing ever earns free work.' },

    { kind: 'heading', text: 'The Wheel-and-Axle: The Lever in Circles' },
    { kind: 'para', text: 'The machine’s anatomy takes one sentence. Two cylinders — a large one called the wheel, a small one called the axle — are fastened rigidly together about a common centre, so that turning one forces the other to turn by exactly the same angle. The effort is applied tangent to the wheel’s rim; the load hangs from a rope wound on the axle’s surface. Because the two radii turn together, the machine is the lever of the last lesson bent into a circle: the wheel radius R is the effort arm, the axle radius r is the load arm, and the fulcrum sits at the shared centre. Nothing else is present — no gears, no teeth, no slipping contact — which is why the wheel-and-axle is the cleanest machine in the whole register to book.' },
    { kind: 'derivation', title: 'Why VR = R/r', statement: 'One full turn of the crank moves the effort hand along the rim and lifts the load by the rope. Show that the velocity ratio of the wheel-and-axle is the ratio of the two radii.', steps: [
      { label: 'Distance the effort moves', formula: 's_E = 2\\pi R', explanation: 'One turn carries the hand once around a circle of radius R, so the effort point travels the full circumference — the arc length of one turn at the rim.' },
      { label: 'Distance the load moves', formula: 's_L = 2\\pi r', explanation: 'The same turn winds one layer of rope onto the axle, and the load rises through the axle’s own circumference — one turn at radius r.' },
      { label: 'Divide the distances', formula: 'VR = \\frac{s_E}{s_L} = \\frac{2\\pi R}{2\\pi r} = \\frac{R}{r}', explanation: 'The velocity ratio is the distance the effort point moves divided by the distance the load moves in the same turn, and the shared 2π cancels — only the radii survive.' },
    ], result: 'VR = R/r — the velocity ratio of any wheel-and-axle is the wheel radius over the axle radius, the rotating lever’s two arms.' },
    { kind: 'para', text: 'One honest observation before the registers run: the wheel-and-axle is the lever taught to repeat itself. A plain lever works stroke by stroke — push down, reset, push again — and its trade is bought one effort at a time. The wheel-and-axle bends that stroke into a circle, so the effort can be applied continuously, turn after turn, while the load rises layer by layer of rope. The price is geometric: the effort hand must travel the full rim arc every turn, which is why a windlass feels endless even for a modest load — the machine has multiplied the lever’s force and multiplied the walking of the hands with it. Continuous trade, the same ledger, no new physics.' },
    { kind: 'para', text: 'The screwdriver books the smallest honest register. The handle is the wheel, radius 15 cm; the blade is the axle, radius 3 cm; and the velocity ratio reads straight off the two radii: $VR = 15/3 = 5$. The trade at the tip is the lever’s trade made circular: the fingers sweep an arc five times longer than the arc the tip turns, and in exchange the tip grips the screw head with up to five times the twisting force the fingers supply — ideally, that is. Feel the trade the next time you drive a long screw: the hand travels far, the screw head travels little, and the force arrives multiplied at exactly the point where the wood resists hardest.' },
    { kind: 'para', text: 'The windlass — the crank-and-rope rig that lifts water from a well — books the register that examination questions use. Its wheel is the crank’s effective radius, 40 cm; its axle is the rope drum, radius 8 cm; the velocity ratio is $VR = 40/8 = 5$. Hang a load of 250 N on the rope and the ideal machine asks an effort of only 250/5 = 50 N to hold it and to raise it slowly — the fair trade, force divided by five, distance multiplied by five. Real rigs pay the friction tax: at an efficiency of $\\eta = 0.8$ the mechanical advantage drops to $MA = 0.8 \\times 5 = 4$, and the same load demands 250/4 = 62.5 N. Every number in that chain is one division or one multiplication; the physics is the bookkeeping, not the arithmetic.' },
    { kind: 'figure', caption: 'The windlass anatomy: wheel radius R = 40 cm and axle radius r = 8 cm locked about one centre, the effort tangent at the rim, the 250 N load on the axle rope, and the chip reading VR = R/r = 40/8 = 5.', svg: pf6WSvg(680, 360, 'Wheel-and-axle anatomy of a windlass: a wheel of radius 40 cm fixed to an axle of radius 8 cm about one centre, the effort arrow tangent at the rim, the load rope hanging from the axle with a 250 N load, and the chip VR equals 40 over 8 equals 5.', [
      pf6WTxt(340, 26, 'The windlass: wheel-and-axle anatomy', 16, cW.tealInk, 'middle', '700'),
      pf6WTxt(340, 44, 'one crank, two radii — the rotating lever', 10.5, cW.ink),
      pf6WCircle(200, 185, 100, cW.panel, cW.orange, 2.5),
      pf6WCircle(200, 185, 24, cW.amber),
      pf6WTxt(200, 189, 'axle', 9.5, cW.white),
      pf6WLine(200, 209, 200, 282, cW.ink, 2),
      pf6WArrow(212, 268, 212, 236, cW.teal, 2),
      pf6WBox(152, 288, 96, 40, cW.panel2, cW.amber, 6),
      pf6WTxt(200, 312, 'load 250 N', 10, cW.ink),
      pf6WArrow(300, 78, 140, 78, cW.red, 2.5),
      pf6WTxt(310, 82, 'effort E (tangent at the rim)', 10, cW.red, 'start'),
      pf6WLine(262, 108, 306, 106, cW.ink, 1.5),
      pf6WTxt(316, 110, 'wheel rim · radius R = 40 cm', 10, cW.ink, 'start'),
      pf6WLine(226, 188, 300, 232, cW.ink, 1.5),
      pf6WTxt(306, 238, 'axle · radius r = 8 cm', 10, cW.ink, 'start'),
      pf6WBox(500, 110, 160, 64, cW.paper, cW.sep, 8),
      pf6WTxt(580, 134, 'VR = R / r', 12.5, cW.ink, 'middle', '700'),
      pf6WTxt(580, 156, '= 40 / 8 = 5', 12, cW.tealInk, 'middle', '700'),
      pf6WTxt(340, 345, 'one full turn: the hand moves 2πR along the rim, the load rises 2πr — force traded for distance', 10, cW.ink),
    ]) },
    { kind: 'para', text: 'Figure 1 lays the windlass out: the wheel and the axle as concentric circles about one centre, the effort arrow tangent at the rim where the hand grips the crank, the load rope hanging from the axle’s surface, and the VR chip reading 40 over 8 equals 5. Read the picture as the lever lesson redrawn in circles — the two radii are the two arms, the tangent arrow is a push applied along the effort arm’s full length, and the rope marks where the load arm ends. The bottom line of the figure is the whole machine: one full turn moves the hand 2πR along the rim and lifts the load 2πr, and the ledger between those two arcs is the trade the dials read out.' },
    { kind: 'para', text: 'The work ledger gives the same machine a second costume, and it is worth wearing once. Per full turn, the hand does work of effort × 2πR on the crank, and the machine delivers work of load × 2πr to the rising load. The ratio of delivered to invested is exactly the efficiency, and at the ideal the two arc-ledgers balance to the joule — the trade of force for distance is the trade of 2πR against 2πr, seen from the work side. The windlass at η 80% returns 80 units of lift for every 100 units of push, and the missing 20 leave as warmth in the drum and the bearings. Ledger, dials, arcs — one machine, three costumes, one truth.' },
    { kind: 'para', text: 'The three dials need one more pass before the registers run, because examination questions switch between them quickly. The velocity ratio VR is the promise, fixed by the geometry alone — R/r — and no amount of friction can change it. The mechanical advantage MA is the delivery, load over effort, and friction drags it below the promise: MA = η × VR. The efficiency η is the tax rate, MA over VR, and at the ideal it reads 1. The worked example below runs all three, and the pattern — promise, delivery, tax — is the pattern every machine in this lesson will follow, from the crank to the chainring.' },
    { kind: 'equation', latex: 'MA = \\eta \\times VR', note: 'The delivery dial: the mechanical advantage a machine actually achieves equals its efficiency times its velocity ratio. At the ideal η = 1 the dials agree; at η = 0.8 the windlass delivers MA 4 out of its promised VR 5.' },
    { kind: 'example', title: 'The windlass triad, booked dial by dial', steps: [
      'Split: three dials to book — the velocity ratio from the radii, the ideal effort from VR, and the real effort from η.',
      'Take the velocity ratio: $VR = R/r = 40/8 = 5$ — wheel radius over axle radius, straight from the derivation.',
      'Take the ideal effort: $\\text{load}/VR = 250/5 = 50$ N — the fair trade, force divided by the distance multiplier.',
      'Take the tax: $MA = \\eta \\times VR = 0.8 \\times 5 = 4$, so the real effort is load/MA = 250/4 = 62.5 N.',
      'Check: per turn the hand does 62.5 × 5 = 312.5 units of work for each unit of load-rise against the load’s 250 — and 250/312.5 = 0.8, exactly the η the problem quoted.',
    ], answer: 'VR 5; ideal effort 50 N; at η = 80% the real effort is 62.5 N' },
    { kind: 'table', caption: 'Two wheel-and-axle registers side by side', head: ['Machine', 'Wheel radius R', 'Axle radius r', 'VR = R/r', 'Where the effort acts'], rows: [
      ['screwdriver (handle and blade)', '15 cm', '3 cm', '5', 'fingers gripping the handle rim'],
      ['windlass (crank and rope drum)', '40 cm', '8 cm', '5', 'hand turning the crank tangent to its circle'],
    ] },
    { kind: 'para', text: 'Once the anatomy is known, the machine turns up under every rotating handle in the house. A car’s steering wheel is a wheel whose axle is the steering shaft: the hands on the rim sweep a wide circle so that a modest grip can turn the shaft’s small radius against the road’s resistance. A doorknob is the same pair in miniature — the knob the wheel, the spindle the axle. The screwdriver and the windlass complete the set. In every case the pattern is identical: a big radius for the hand, a small radius for the resistance, and VR = R/r reading the promised trade before friction takes its share.' },

    { kind: 'heading', text: 'Gears as Toothed Levers' },
    { kind: 'para', text: 'One word needs planting before the gears turn. Torque is the turning analogue of force: the product of a force and the radius at which it acts — push with 10 N at the rim of a wheel of radius half a metre and the spindle feels 5 N m of twist. Gears trade exactly this quantity, and the rotating power law P = τ ω will book the trade formally at the end of the lesson. For now hold the picture: a force applied at a radius twists, and the same force applied at a larger radius twists harder. Every statement about gears doubling or halving torque is a statement about where, at what radius, the push arrives.' },
    { kind: 'para', text: 'A gear is a lever grown teeth. Around the rim of a wheel, teeth are cut at even spacing, and two gears mesh by tooth-to-tooth contact: each tooth of one gear pushes a tooth of the other, and the push is a small lever action at the point of contact. The meshing law is the whole subject: because the teeth ride in each other’s gaps without slipping, the rim of one gear and the rim of the other share the same tooth-speed at the contact point. Whatever linear speed the driver’s rim has at the mesh, the driven rim has the same speed there — the surfaces cannot slip past one another, so their speeds at the contact must agree.' },
    { kind: 'para', text: 'From that one shared speed, the whole trade follows. Take a 20-tooth driver meshed with a 40-tooth driven wheel: the driven rim is twice as long, and the same tooth-speed runs along both, so the driven wheel completes only half a turn for each full turn of the driver. The gear ratio — teeth driven over teeth driver — reads 40/20 = 2, and the driven wheel turns at half the driver’s speed. The fair trade then does the torque arithmetic: power passes through the mesh untouched, ideally, and since power is force times speed, halving the speed at the driven rim must double the force — the torque doubles. Speed halves, torque doubles: the same force-for-distance ledger the windlass runs, cut into teeth.' },
    { kind: 'figure', caption: 'The 20-40 gear pair: teeth meshed one-for-one at the rim, driver and driven turning in opposite senses, and the chips booking the trade — driven speed halved, driven torque doubled, ratio 40/20 = 2.', svg: pf6WSvg(680, 400, 'Gear pair: a 20-tooth driver meshed with a 40-tooth driven wheel turning in opposite senses; chips read speed halved, torque doubled ideally, and gear ratio 40 over 20 equals 2.', [
      pf6WTxt(340, 26, 'Gears are toothed levers: 20 teeth driving 40 teeth', 16, cW.tealInk, 'middle', '700'),
      pf6WTxt(340, 44, 'the rim is the contact point — one tooth-speed, shared', 10.5, cW.ink),
      pf6WCircle(372, 215, 103, cW.panel, cW.teal, 2.5),
      ...gearTeeth(372, 215, 103, 40, cW.tealInk),
      pf6WCircle(215, 215, 52, cW.panel2, cW.orange, 2.5),
      ...gearTeeth(215, 215, 52, 20, cW.orange, 0.5),
      pf6WCircle(372, 215, 20, cW.paper, cW.tealInk, 2),
      pf6WCircle(215, 215, 14, cW.paper, cW.amber, 2),
      pf6WCircle(372, 215, 3.5, cW.ink),
      pf6WCircle(215, 215, 3.5, cW.ink),
      pf6WArrow(170, 140, 255, 140, cW.orange, 2.5),
      pf6WTxt(212, 122, 'driver · 20 teeth', 10, cW.orange, 'middle', '700'),
      pf6WArrow(420, 92, 320, 92, cW.teal, 2.5),
      pf6WTxt(370, 80, 'driven · 40 teeth', 10, cW.tealInk, 'middle', '700'),
      pf6WBox(512, 130, 152, 58, cW.paper, cW.sep, 8),
      pf6WTxt(588, 152, 'speed halves', 11, cW.tealInk, 'middle', '700'),
      pf6WTxt(588, 172, 'driven at half rate', 9.5, cW.ink),
      pf6WBox(512, 200, 152, 58, cW.paper, cW.sep, 8),
      pf6WTxt(588, 222, 'torque doubles', 11, cW.orange, 'middle', '700'),
      pf6WTxt(588, 242, 'ideal — no loss', 9.5, cW.ink),
      pf6WBox(512, 270, 152, 58, cW.paper, cW.sep, 8),
      pf6WTxt(588, 292, 'gear ratio', 11, cW.ink, 'middle', '700'),
      pf6WTxt(588, 312, '40 / 20 = 2', 12, cW.tealInk, 'middle', '700'),
      pf6WTxt(340, 372, 'no slip at the mesh: power in = power out — the same tooth-speed runs along both rims', 10, cW.ink),
    ]) },
    { kind: 'para', text: 'Figure 2 draws the pair: the 20-tooth driver and the 40-tooth driven wheel meshed tooth-for-tooth at the rim, rotation arrows showing the two wheels turning in opposite senses, and the chips reading the trade — driven speed halved, driven torque doubled, ideally. Count the teeth once, slowly, and the ratio stops being a formula: two turns of the small wheel push forty teeth past the mesh, and forty teeth is exactly one turn of the large wheel. That counting picture — teeth in, teeth out — is the most reliable way to answer any gear-ratio question under examination pressure, and it survives every later complication this lesson adds.' },
    { kind: 'example', title: 'The 2:1 pair, speed traded for torque', steps: [
      'Split: the pair is 20 teeth driving 40 teeth; book the ratio first, then read speed and torque from it.',
      'Take the ratio: $\\text{gear ratio} = \\text{teeth driven} / \\text{teeth driver} = 40/20 = 2$.',
      'Take the speed: the driven wheel turns at half the driver’s speed — two driver turns feed one driven turn, because the same tooth-speed runs along both rims.',
      'So, the torque: power passes the mesh untouched ideally, and power is force × speed — halve the speed and the force doubles: driven torque = 2 × driver torque.',
      'Check: the ledger balances — half the speed times twice the torque is exactly the driver’s power, bookkept through the mesh without loss.',
    ], answer: 'ratio 2 — the driven wheel turns at half speed with double torque (ideal)' },
    { kind: 'callout', tone: 'definition', title: 'Gear ratio', text: 'The gear ratio of a meshed pair is the number of teeth on the driven wheel divided by the number of teeth on the driver. A ratio of 2 means the driven wheel turns once for every two turns of the driver: its speed is divided by 2 and its torque is multiplied by 2, ideally. The ratio is a tooth count — radii and diameters never enter it.' },
    { kind: 'para', text: 'Torque, booked at the mesh, explains the doubling in one line of geometry. The tooth force at the contact point acts at the driver’s radius on one wheel and at the driven wheel’s radius on the other — the same push, two different arms. Torque is force times radius, so the two wheels’ torques stand in the ratio of their radii, and since teeth are cut to one common pitch, the ratio of radii is the ratio of tooth counts: 40 teeth over 20 teeth, 2 to 1. That is why the torque trade and the gear ratio are one fact read twice — the ratio counts the teeth, and the teeth fix the arms at which the shared mesh force acts.' },

    { kind: 'heading', text: 'Gear Trains and the Idler' },
    { kind: 'para', text: 'Two gears mesh into a pair; a gear train chains pairs together so that the trades multiply. Let a first stage run a ratio of 2 — a small gear driving one twice its size — and a second stage, driven off the same intermediate shaft, run a ratio of 3: the overall ratio is 2 × 3 = 6. Each stage books its own tooth count and its own trade — speed divided and torque multiplied at its own pair — and the stages compose by simple multiplication because the intermediate shaft’s speed is simultaneously one stage’s output and the next stage’s input. The two-stage register is the whole logic of every gearbox: small ratios multiplied into large ones, each stage paying its own small, real friction tax along the way.' },
    { kind: 'para', text: 'Between the multiplying stages sits a quieter device: the idler gear, an extra wheel meshed between driver and driven without touching either ratio. The driver pushes the idler and the idler pushes the driven, and when the two mesh ratios multiply, the idler’s own tooth count cancels — so the overall ratio stays exactly what the two outer wheels dictate. What the idler changes is direction: each mesh reverses the sense of rotation, so an idler between driver and driven makes the two outer wheels turn the same way. Direction without ratio — a purely geometric service — and the standard examination question about it is one sentence: the idler changes the direction, not the ratio.' },
    { kind: 'para', text: 'Direction through a longer train follows the same counting habit. Every mesh between two gears reverses the sense of rotation once, so a train’s net direction is a matter of counting the meshes between driver and driven: one mesh and the driven turns opposite the driver, two meshes (one idler) and it turns with the driver, three meshes (two idlers) and opposite again. The rule costs nothing to carry and settles every direction question without a diagram: count the flips, and an even count arrives turning the same way the driver turned.' },
    { kind: 'para', text: 'Two cousins complete the family, one line each. Bevel gears are cut on cones so that they mesh at an angle, passing rotation around a corner — the right-angle drive between a hand drill’s vertical crank and its horizontal chuck. A chain running over two toothed sprockets does the idler’s geometric job across a gap: the chain couples the sprockets without slipping, driver and driven turn the same way, and no tooth count but the two sprockets’ own enters the ratio. The second device is the bicycle’s, and it earns its own register below.' },

    { kind: 'heading', text: 'The Bicycle Register' },
    { kind: 'para', text: 'A bicycle drivetrain is a chain train with one stage: the chainring at the pedals drives the rear cog at the wheel, and the ratio is their tooth count. The classic register runs: chainring 44 teeth, rear cog 11 teeth, so the gear ratio is 44/11 = 4 — one full revolution of the pedals turns the rear wheel four times. The chain plays the no-slip mesh: the same link-speed runs along the chainring’s rim and the cog’s rim, exactly the shared tooth-speed of the meshed pair, and driver and cog turn the same way — the chain doing the idler’s direction job across the frame’s gap.' },
    { kind: 'para', text: 'The distance arithmetic is the reason cyclists care. One turn of the rear wheel carries the bicycle forward by the wheel’s own circumference: the wheel’s diameter is 0.66 m, so the circumference is π × 0.66 ≈ 2.07 m. One revolution of the pedals turns that wheel four times, so one pedal revolution carries the machine 4 × π × 0.66 ≈ 8.29 m down the road. Pedal at a steady 60 revolutions per minute and the register extends by one more multiplication: 60 pedal revolutions per minute turn the wheel 240 times, covering 4 × 60 × π × 0.66 ≈ 497.6 m each minute — nearly half a kilometre of road for a minute of easy spinning.' },
    { kind: 'example', title: 'The bicycle’s distance per pedal, digit by digit', steps: [
      'Split: three bookings in a chain — the tooth ratio, the wheel’s circumference, and the distance per pedal revolution built from both.',
      'Take the ratio: chainring 44 teeth, rear cog 11, so one pedal revolution turns the rear wheel 44/11 = 4 times.',
      'Take the circumference: wheel diameter 0.66 m gives π × 0.66 ≈ 2.07 m of road per wheel revolution.',
      'So, the distance: 4 × π × 0.66 ≈ 8.29 m per pedal revolution — ratio times circumference, one multiplication.',
      'Check: at a 60 rpm cadence the same chain runs 4 × 60 × π × 0.66 ≈ 497.6 m per minute — the per-pedal figure (unrounded, 8.2938) times 60, as it must be.',
    ], answer: '≈ 8.29 m per pedal revolution; ≈ 497.6 m per minute at a 60 rpm cadence' },
    { kind: 'table', caption: 'The bicycle register, line by line', head: ['Booking', 'Value'], rows: [
      ['chainring teeth', '44'],
      ['rear cog teeth', '11'],
      ['gear ratio 44/11', '4'],
      ['wheel diameter', '0.66 m'],
      ['wheel circumference π × 0.66', '≈ 2.07 m'],
      ['distance per pedal revolution 4 × π × 0.66', '≈ 8.29 m'],
      ['distance per minute at 60 rpm', '≈ 497.6 m'],
    ] },
    { kind: 'para', text: 'The register also explains why bicycles carry several cogs. Climbing, the rider wants force, not distance: a small ratio — chainring over a large cog — multiplies the leg’s push at the cost of turning the wheel fewer times per pedal, and the hill is taken at low speed with big force. On the flat the rider wants distance: a big ratio sends the wheel around many times per pedal, converting a comfortable spin into road length. Same legs, same chain, same law — the gear lever is simply a selector for which trade the machine is making at the moment, force for distance or distance for force.' },
    { kind: 'para', text: 'One more booking keeps the bicycle register honest: the machine moves the trade around; it does not raise the rider’s power. Whatever the ratio, the pedals can only pass along the power the legs deliver — force times pedal speed, the straight-line law of the earlier lessons riding the chain. A low gear converts that power into a larger push at the wheel at slower speed; a high gear converts it into a smaller push at faster speed; neither creates pushing power that the legs did not supply. The gears of a bicycle are, in the strictest register sense, fair traders — the cadence, the ratio and the wheel merely decide what shape the legs’ power takes at the road.' },
    { kind: 'callout', tone: 'insight', title: 'No machine multiplies work', text: 'Every register in this lesson — screwdriver, windlass, gear pair, train, bicycle — balances to the same conservation law: a machine multiplies force only by multiplying distance, and ideally the work in equals the work out. The windlass hand moves five times the arc the load rises; the gear pair that doubles torque halves the speed by the same factor. Efficiency η then taxes the ideal honestly: the windlass at 80% delivers 4 of its promised 5, and the missing fifth leaves as friction. Machines change the shape of a push — force into distance or distance into force — never its work.' },
    { kind: 'callout', tone: 'warn', title: 'The two classic traps', text: 'First trap: the gear ratio is teeth driven over teeth driver — invert it and every speed claim inverts with it. 40/20 = 2 means the driven wheel is the slow one; writing 20/40 quietly claims the opposite. Second trap: the wheel-and-axle’s VR uses radii, not diameters — R = 40 cm and r = 8 cm are radii, and a question quoted in diameters (80 cm across 16 cm) must be halved back to radii before dividing, or VR doubles on paper. Quote the definition before substituting, and both traps stay shut.' },

    { kind: 'heading', text: 'The Ledger Closes' },
    { kind: 'para', text: 'One register now remains open in this chapter, and it is the one every lesson has fed. The wheel-and-axle traded force for distance around circles; gears cut that trade into teeth and multiplied it through trains; the bicycle rode the trade down the road at 8.29 m per pedal revolution. Each machine balanced because work cannot be multiplied — the conservation register this chapter’s title names. The next lesson, The Work-Energy Register (pf-the-work-energy-register), closes the ledger: work, energy and power gathered into one account, with every machine of this lesson standing inside it as a fair trader wearing a tax. Take the three dials with you — promise, delivery, tax — they read every machine you will ever meet.' },
    { kind: 'terms', items: [
      { term: 'wheel and axle', def: 'Two cylinders fastened rigidly about one centre — a large wheel and a small axle turning together; a rotating lever whose arms are the two radii.' },
      { term: 'velocity ratio of the wheel-and-axle', def: 'VR = R/r — the distance the effort point moves in one turn divided by the distance the load moves in that same turn; the machine’s promised trade.' },
      { term: 'mechanical advantage', def: 'MA = load/effort — the force multiplication actually delivered; at the ideal it equals VR, and in general MA = η × VR.' },
      { term: 'efficiency', def: 'η = MA/VR — the fraction of the promised trade that friction allows the machine to deliver; the machine’s tax rate, 1 at the ideal.' },
      { term: 'gear', def: 'A toothed wheel that meshes with another by tooth-to-tooth contact; the teeth enforce a shared rim speed at the point of contact.' },
      { term: 'gear ratio', def: 'Teeth on the driven wheel divided by teeth on the driver — the pair’s promised trade of speed for torque.' },
      { term: 'torque trade', def: 'The gear pair’s ledger: a ratio of 2 halves the driven speed and doubles its torque, because power passes the mesh untouched ideally.' },
      { term: 'gear train', def: 'A chain of meshed stages whose ratios multiply — stage ratios of 2 and 3 compose to an overall ratio of 6.' },
      { term: 'idler gear', def: 'An extra meshed wheel that reverses the direction of rotation while its own tooth count cancels — direction changed, ratio unchanged.' },
      { term: 'the bicycle register', def: 'The chain-as-mesh bookkeeping: chainring over cog gives wheel turns per pedal revolution; times the wheel’s circumference gives metres per pedal.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'How this lesson is examined', text: 'Wheel-and-axle questions want the chain VR = R/r, then ideal effort = load/VR, then real effort = load/(η × VR), with the windlass 40/8, 250 N, 80% giving 5, 50 N and 62.5 N as the classic register. Gear questions are tooth counting: ratio = teeth driven over teeth driver, speed divided by the ratio, torque multiplied ideally, trains multiplied stage by stage, idlers changing direction only. Bicycle questions chain three multiplications — tooth ratio, circumference, cadence — and the 44/11, 0.66 m, 8.29 m, 497.6 m register is the pinned path. Quote each definition before substituting; the numbers then book themselves.' },
    { kind: 'formula', name: 'Velocity ratio of the wheel-and-axle', latex: 'VR = \\frac{R}{r}', note: 'R the wheel radius, r the axle radius — the two arms of the rotating lever, and the machine’s promised trade.' },
    { kind: 'formula', name: 'Mechanical advantage and efficiency', latex: 'MA = \\eta \\times VR', note: 'The delivered force multiplication equals the efficiency times the promise; at η = 1 the machine is the ideal fair trader.' },
    { kind: 'formula', name: 'Gear ratio of a meshed pair', latex: 'i = \\frac{N_{\\text{driven}}}{N_{\\text{driver}}}', note: 'N the tooth counts. A ratio of 2 means the driven wheel turns at half speed with double torque, ideally.' },
    { kind: 'formula', name: 'The rotating power law', latex: 'P = \\tau\\,\\omega', note: 'Torque τ times angular speed ω — the rotational twin of P = F v, and the reason a gear’s torque and speed must trade to a constant product.' },
    { kind: 'quiz', items: [
      { q: 'For a wheel-and-axle, the velocity ratio VR is read from the machine as:', options: [
        'load divided by effort',
        'R/r — the wheel radius over the axle radius',
        'r/R — the axle radius over the wheel radius',
        'r/2R — the axle radius over the wheel diameter',
      ], answer: 1, explain: 'The derivation books it in one turn: the effort hand moves 2πR along the rim while the load rises 2πr, and the shared 2π cancels to leave VR = R/r — the two radii, the rotating lever’s two arms. Option 2 inverts the promised trade; option 0 is the mechanical advantage, a different dial entirely; option 3 slips a diameter in where a radius belongs, landing at half the truth — the diameters trap in ratio form.' },
      { q: 'A 20-tooth gear drives a 40-tooth gear. The driven wheel turns:', options: [
        'twice as fast as the driver',
        'at the same speed as the driver',
        'at half the driver’s speed',
        'at a quarter of the driver’s speed',
      ], answer: 2, explain: 'The ratio is teeth driven over teeth driver: 40/20 = 2, so the driven wheel turns once for every two turns of the driver — half speed. The same tooth-speed runs along both rims, and the longer rim needs twice the time per lap. Twice as fast would be the 20/40 inversion — the ratio’s most common trap in this lesson.' },
      { q: 'An idler gear placed between a driver and a driven wheel:', options: [
        'changes the direction of rotation without changing the overall ratio',
        'changes the overall ratio by its own tooth count',
        'changes both the direction and the ratio',
        'changes neither the direction nor the ratio',
      ], answer: 0, explain: 'The idler meshes twice — driver to idler, then idler to driven — and each mesh reverses the sense of rotation, so the two outer wheels turn the same way. But the stage ratios multiply across the chain and the idler’s own tooth count cancels, leaving the overall ratio exactly what the outer pair dictates. Direction is the idler’s only service, which is the definition’s own wording.' },
      { q: 'A bicycle runs chainring 44 teeth, rear cog 11 teeth, and a rear wheel of diameter 0.66 m. The distance covered per pedal revolution is:', options: [
        'π × 0.66 ≈ 2.07 m',
        '2 × π × 0.66 ≈ 4.15 m',
        '44 × π × 0.66 ≈ 91.2 m',
        '4 × π × 0.66 ≈ 8.29 m',
      ], answer: 3, explain: 'One pedal revolution turns the wheel 44/11 = 4 times, and each wheel revolution covers its own circumference, π × 0.66 ≈ 2.07 m. The register multiplies the two: 4 × π × 0.66 ≈ 8.29 m per pedal revolution. Option 0 forgets the tooth ratio; option 1 halves it; option 2 books the chainring’s teeth where the ratio belongs.' },
      { q: 'For an ideal, lossless gear pair, when the driven wheel turns at half the driver’s speed, the torque on the driven wheel:', options: [
        'halves as well — the trade is symmetric',
        'doubles — the power passes through unchanged',
        'stays exactly the same',
        'quadruples',
      ], answer: 1, explain: 'Power is force times speed, and an ideal mesh passes power through without loss. Halving the driven speed therefore doubles the driven force — the torque — so speed times torque stays constant across the mesh. That is the torque trade: a ratio of 2 means half the speed bought with double the torque. Halving the torque too would break the power ledger, and quadrupling has no booking anywhere in the register.' },
    ] },
    { kind: 'exercises', title: 'Practice — the wheel-and-axle and gears', sets: [
      { level: 'L1', questions: [
        { q: 'Define the velocity ratio of a wheel-and-axle in words and in symbols, and say which two parts of the old lever the two radii play.', solution: [
          'Split: one definition in two costumes — words and symbols — plus the mapping back to the lever.',
          'Take the words: VR is the distance the effort point moves in one turn of the machine divided by the distance the load moves in that same turn.',
          'Take the symbols: one turn moves the hand 2πR along the rim and lifts the load 2πr, so $VR = 2\\pi R / 2\\pi r = R/r$ — wheel radius over axle radius.',
          'So, the mapping: the wheel radius R is the lever’s effort arm, the axle radius r is its load arm, and the shared centre is the fulcrum — the lever bent into a circle.',
          'Check: doubling R doubles VR — a longer effort arm promises a bigger trade, exactly as a longer lever arm does.',
        ], answer: 'VR = R/r: the wheel radius over the axle radius — effort arm over load arm of the rotating lever' },
        { q: 'State the definition of the gear ratio between two meshed gears. In a bicycle’s chain drive, name the driver and the driven wheel.', solution: [
          'Split: the definition is a tooth count; the bicycle question is a naming question.',
          'Take the definition: gear ratio = number of teeth on the driven wheel divided by the number of teeth on the driver — no radii, no diameters, teeth only.',
          'Take the bicycle: the chain carries the push from the chainring at the pedals to the rear cog at the wheel — the chainring is the driver, the rear cog is the driven wheel.',
          'So, a bicycle’s ratio is chainring teeth over cog teeth — 44 over 11 in the register this lesson pins.',
          'Check: the definition counts where the push arrives (driven) over where it leaves (driver) — the same driven-over-driver order as every ratio in this lesson.',
        ], answer: 'gear ratio = teeth on driven / teeth on driver; the chainring drives, the rear cog is driven' },
      ] },
      { level: 'L2', questions: [
        { q: 'Evaluate the velocity ratio of (i) a windlass with wheel radius 40 cm and axle radius 8 cm, and (ii) a screwdriver with handle radius 15 cm and blade radius 3 cm.', solution: [
          'Split: two direct readings of $VR = R/r$ — radii in, ratio out.',
          'Take (i): $VR = 40/8 = 5$ — the windlass promises five units of hand-arc per unit of load-rise.',
          'Take (ii): $VR = 15/3 = 5$ — the screwdriver promises five units of finger-arc per unit of screw-head turn.',
          'So, both machines book the same VR = 5 from different sizes — the ratio is a shape (a quotient of radii), not a size.',
          'Check: halving every radius in either machine (20 over 4) would leave VR = 5 unchanged — scale cancels in quotients.',
        ], answer: '(i) VR = 5; (ii) VR = 5 — the same promised trade from two different machines' },
        { q: 'The windlass of VR 5 carries a load of 250 N. Read the ideal effort, and then read the ideal effort if the load were doubled to 500 N.', solution: [
          'Split: two reads of the same dial — ideal effort = load divided by VR.',
          'Take the first: 250/5 = 50 N — the fair trade, force divided by the distance multiplier.',
          'Take the second: 500/5 = 100 N — double the load, double the ideal effort, because VR is unchanged.',
          'So, at fixed VR the ideal effort tracks the load linearly: 50 N per 250 N of load.',
          'Check: either way the work ledger balances ideally — 100 N moves through one-fifth of the 500 N load’s rise, the same fair trade at the bigger load.',
        ], answer: '50 N ideal for 250 N; 100 N ideal for 500 N — ideal effort = load/VR, linear in the load' },
      ] },
      { level: 'L3', questions: [
        { q: 'Book the windlass triad from scratch: wheel radius 40 cm, axle radius 8 cm, load 250 N, efficiency 80%. Find VR, the ideal effort and the real effort.', solution: [
          'Split: three dials in order — VR from the radii, ideal effort from VR, real effort from η.',
          'Take VR: $R/r = 40/8 = 5$.',
          'Take the ideal effort: 250/5 = 50 N.',
          'Take the tax: $MA = \\eta \\times VR = 0.8 \\times 5 = 4$, so the real effort is 250/4 = 62.5 N.',
          'So, the triad books as 5, 50 N, 62.5 N — promise, ideal delivery, taxed delivery.',
          'Check: per turn the hand does 62.5 × 5 = 312.5 units of work per unit of load-rise against the load’s 250 — 250/312.5 = 0.8, exactly the η quoted.',
        ], answer: 'VR = 5; ideal effort 50 N; real effort 62.5 N at η = 80%' },
        { q: 'The screwdriver register: handle radius 15 cm, blade radius 3 cm. Find VR, and explain where the multiplication lands and what the hand pays for it.', solution: [
          'Split: the ratio first, then the two ends of the trade — tip and hand.',
          'Take VR: 15/3 = 5, with the handle as the wheel and the blade as the axle.',
          'Take the tip: the screw head turns through one-fifth of the handle’s arc, and ideally receives five times the twisting force the fingers supply — the multiplication lands at the screw, where the wood resists.',
          'So, the hand pays distance: the fingers sweep five times the arc the screw head covers — force for distance, the lever’s trade in circles.',
          'Check: the trade is the fair one — five times the force over one-fifth the arc returns the same twisting work the fingers would have to supply gripping the blade directly.',
        ], answer: 'VR = 5; the tip receives five times the force over one-fifth the arc — the hand pays the distance' },
      ] },
      { level: 'L4', questions: [
        { q: 'Build the gear ladder: a 20-tooth driver is meshed in turn with (i) a 20-tooth, (ii) a 40-tooth and (iii) a 60-tooth driven wheel. For each pair, book the ratio, the driven speed and the driven torque (ideal).', solution: [
          'Split: three pairs, three columns each — ratio, speed, torque — all read from teeth driven over teeth driver.',
          'Take (i): ratio 20/20 = 1 — same speed, same torque: a 1:1 gear is no trade at all, only a reversal of direction.',
          'Take (ii): ratio 40/20 = 2 — driven speed halved, driven torque doubled.',
          'Take (iii): ratio 60/20 = 3 — driven speed one-third, driven torque tripled.',
          'So, the ladder runs 1, 2, 3 with the speed divided by the ratio and the torque multiplied by it, ideally.',
          'Check: down the ladder, speed × torque stays constant at every mesh — power passes through untouched, the ledger that pins the trade.',
        ], answer: '(i) 1:1 — unchanged; (ii) 2:1 — half speed, double torque; (iii) 3:1 — one-third speed, tripled torque (all ideal)' },
        { q: 'A two-stage train runs a 20-tooth gear driving a 40-tooth gear, and on the same intermediate shaft a 15-tooth gear drives a 45-tooth gear. Find the overall ratio, and state the output wheel’s speed and torque relative to the first driver (ideal).', solution: [
          'Split: book each stage, then multiply — trains compose by multiplication.',
          'Take stage 1: 40/20 = 2 — the intermediate shaft turns at half the driver’s speed with double torque.',
          'Take stage 2: 45/15 = 3 — the output wheel turns at one-third of the shaft’s speed with triple torque.',
          'So, the overall ratio is 2 × 3 = 6: the output turns once for every six turns of the driver, at six times the torque (ideal).',
          'Check: multiply the trades directly — speed (1/2) × (1/3) = 1/6, torque 2 × 3 = 6, and power in = power out at every mesh.',
        ], answer: 'overall ratio 6 — output at one-sixth speed with six times the torque (ideal)',
          figures: [{ caption: 'The two-stage train: A (20 T) drives B (40 T) for stage ratio 2; B and C share one stiff shaft; C (15 T) drives D (45 T) for stage ratio 3 — overall 2 × 3 = 6.', svg: pf6WSvg(430, 250, 'Two-stage gear train: gear A of 20 teeth drives gear B of 40 teeth, stage ratio 2; B and C share one stiff shaft; C of 15 teeth drives gear D of 45 teeth, stage ratio 3; overall ratio 2 times 3 equals 6.', [
            pf6WTxt(215, 20, 'The two-stage train: 2 × 3 = 6', 12.5, cW.tealInk, 'middle', '700'),
            pf6WLine(150, 120, 220, 120, cW.ink, 5),
            pf6WCircle(150, 120, 45, cW.panel, cW.teal, 2.5),
            ...gearTeeth(150, 120, 45, 24, cW.tealInk),
            pf6WCircle(85, 120, 20, cW.panel2, cW.orange, 2.5),
            ...gearTeeth(85, 120, 20, 12, cW.orange, 0.5),
            pf6WCircle(220, 120, 14, cW.panel2, cW.amber, 2.5),
            ...gearTeeth(220, 120, 14, 8, cW.amber, 0.5),
            pf6WCircle(276, 120, 42, cW.panel, cW.tealInk, 2.5),
            ...gearTeeth(276, 120, 42, 24, cW.tealInk, 0.5),
            pf6WCircle(150, 120, 4, cW.ink),
            pf6WCircle(220, 120, 4, cW.ink),
            pf6WCircle(85, 120, 4, cW.ink),
            pf6WCircle(276, 120, 4, cW.ink),
            pf6WTxt(165, 60, 'B and C: one shaft', 9.5, cW.ink),
            pf6WTxt(50, 70, 'A 20 T', 9.5, cW.orange, 'middle', '700'),
            pf6WTxt(150, 185, 'B 40 T', 9.5, cW.tealInk, 'middle', '700'),
            pf6WLine(220, 143, 210, 163, cW.ink, 1.2),
            pf6WTxt(205, 178, 'C 15 T', 9.5, cW.amber, 'middle', '700'),
            pf6WTxt(276, 188, 'D 45 T', 9.5, cW.tealInk, 'middle', '700'),
            pf6WBox(334, 92, 76, 92, cW.paper, cW.sep, 8),
            pf6WTxt(372, 112, 'stage 1', 9.5, cW.ink),
            pf6WTxt(372, 130, '40/20 = 2', 10, cW.tealInk, 'middle', '700'),
            pf6WTxt(372, 152, 'stage 2', 9.5, cW.ink),
            pf6WTxt(372, 170, '45/15 = 3', 10, cW.orange, 'middle', '700'),
            pf6WTxt(215, 235, 'one turn of A turns D once per six turns — torque × 6 (ideal)', 10, cW.ink),
          ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'Run the bicycle register digit by digit: chainring 44 teeth, rear cog 11 teeth, wheel diameter 0.66 m, cadence 60 revolutions per minute. Find the gear ratio, the distance per pedal revolution and the distance per minute.', solution: [
          'Split: three bookings in a chain — tooth ratio, wheel circumference, distance — then cadence extends the chain.',
          'Take the ratio: 44/11 = 4 — one pedal revolution turns the rear wheel 4 times.',
          'Take the circumference: π × 0.66 ≈ 2.07 m of road per wheel revolution.',
          'So, per pedal: 4 × π × 0.66 ≈ 8.29 m.',
          'Take the cadence: 60 pedal revolutions per minute turn the wheel 240 times — 4 × 60 × π × 0.66 ≈ 497.6 m per minute.',
          'Check: the per-minute figure is the unrounded per-pedal figure times 60 — 8.2938 × 60 ≈ 497.6 m, the same booking to three figures.',
        ], answer: 'ratio 4; ≈ 8.29 m per pedal revolution; ≈ 497.6 m per minute at 60 rpm',
          figures: [{ caption: 'The bicycle drivetrain: the 44-tooth chainring drives the 11-tooth rear cog by chain; the 0.66 m rear wheel turns four times per pedal revolution — ratio 44/11 = 4.', svg: pf6WSvg(390, 244, 'Bicycle drivetrain: chainring of 44 teeth at the pedals driving the rear cog of 11 teeth by chain, rear wheel of diameter 0.66 metres; chip reads ratio 44 over 11 equals 4, one pedal revolution turns the wheel four times.', [
            pf6WTxt(195, 18, 'The bicycle drivetrain', 12, cW.tealInk, 'middle', '700'),
            pf6WCircle(250, 120, 70, 'none', cW.ink, 2),
            pf6WCircle(250, 120, 16, cW.panel2, cW.orange, 2.5),
            ...gearTeeth(250, 120, 16, 11, cW.orange),
            pf6WCircle(250, 120, 5, cW.ink),
            pf6WCircle(75, 120, 42, cW.panel, cW.teal, 2.5),
            ...gearTeeth(75, 120, 42, 44, cW.tealInk),
            pf6WCircle(75, 120, 8, cW.paper, cW.amber, 2),
            pf6WLine(75, 120, 100, 160, cW.ink, 3),
            pf6WCircle(100, 160, 5, cW.ink),
            pf6WLine(75, 72, 250, 99, cW.ink, 2),
            pf6WLine(75, 168, 250, 141, cW.ink, 2),
            pf6WArrow(95, 54, 135, 54, cW.teal, 2),
            pf6WTxt(75, 38, 'chainring 44 T', 10, cW.tealInk, 'middle', '700'),
            pf6WTxt(160, 62, 'chain', 9.5, cW.ink),
            pf6WLine(261, 109, 300, 62, cW.ink, 1.5),
            pf6WTxt(325, 50, 'rear cog 11 T', 9.5, cW.orange, 'middle', '700'),
            pf6WTxt(62, 185, 'one pedal rev', 10, cW.ink),
            pf6WTxt(290, 220, 'wheel diameter 0.66 m', 9.5, cW.ink),
            pf6WBox(88, 196, 130, 40, cW.paper, cW.sep, 8),
            pf6WTxt(153, 212, 'ratio 44/11 = 4', 10.5, cW.ink, 'middle', '700'),
            pf6WTxt(153, 228, 'pedal ×1 → wheel ×4', 9, cW.tealInk),
          ]) }] },
        { q: 'Real gear trains lose 2-5% of the passing power to friction at teeth, bearings and chain. Book this honestly: state the status of this lesson’s ideal registers, and compare the gear train’s small loss with the windlass’s η = 80% tax.', solution: [
          'Split: one honest statement about real trains, one comparison of tax rates.',
          'Take the honest line: every ratio, speed-halving and torque-doubling in this lesson is the IDEAL register — the promise. A real train delivers 95-98% of the passing power, so its trades run slightly short of the promise.',
          'Take the comparison: a gear train’s 2-5% loss is a light toll; the windlass at η = 80% pays twenty parts in a hundred — a heavy tax, because rope slip and bearing friction do work that meshed teeth mostly avoid.',
          'So, the ideal registers stay the bookkeeping ceiling: real answers are read from them and then taxed — speeds slightly down, efforts slightly up.',
          'Check: the pinned numbers of this lesson (ratio 2, torque doubled, 8.29 m per pedal) are all ideal bookings — quote them as promises, never as meter readings.',
        ], answer: 'ideal registers are the ceiling; real trains deliver 95-98% — a far lighter tax than the windlass’s 80% η' },
      ] },
      { level: 'L6', questions: [
        { q: 'The rotating cousin of P = F v. Write the rotating power law, name its two factors and their units, and show why it forces the gear pair’s speed-torque trade to multiply to a constant.', solution: [
          'Split: state the law, book the units, then run it across one mesh.',
          'Take the law: $P = \\tau \\, \\omega$ — torque τ (in newton-metres) times angular speed ω (in radians per second); the rotational twin of P = F v, with torque in place of force and angular speed in place of linear speed.',
          'Take the mesh: ideally the power passing a mesh is unchanged — power in = power out — so $\\tau_{\\text{driven}} \\times \\omega_{\\text{driven}} = \\tau_{\\text{driver}} \\times \\omega_{\\text{driver}}$.',
          'So, halve the driven speed (ω halved) and the driven torque must double for the product to survive: the trade is the power ledger’s own doing, not a separate rule.',
          'Check: ratio 2 books exactly this — ω divided by 2, τ multiplied by 2, product unchanged. P = τ ω is the reason the torque trade exists.',
        ], answer: 'P = τ ω — torque (N m) times angular speed (rad/s); the constant-product law that forces half speed to buy double torque' },
        { q: 'State the two classic traps of this lesson, and give the correct reading that avoids each.', solution: [
          'Split: one trap in the gear ratio, one in the wheel-and-axle.',
          'Trap one: the gear ratio is teeth DRIVEN over teeth DRIVER. Writing 20/40 for a 20-tooth driver against a 40-tooth driven wheel inverts the claim — the correct reading gives 2, and the driven wheel turns at HALF speed, not double.',
          'Trap two: the wheel-and-axle’s VR uses RADII, not diameters. A windlass quoted as 80 cm and 16 cm across is R = 40 cm and r = 8 cm — halve the diameters to radii before dividing, or VR doubles on paper.',
          'So, the discipline: quote the definition (driven over driver; radii, not diameters) before substituting any number.',
          'Check: both traps are reading errors, not arithmetic errors — the definitions police them whenever they are quoted first.',
        ], answer: 'ratio = driven/driver, never inverted; VR = R/r on radii, diameters halved first — quote definitions before substituting' },
      ] },
    ] },
  ],
}


/* ================================================================== */
/* lesson 6.5 — from docs/research/pf-ch06-wip/part-pf606.ts */
/* ================================================================== */

const cX = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const fX = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf6XSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf6XTxt = (x: number, y: number, s: string, size = 13, color = cX.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fX}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf6XLine = (x1: number, y1: number, x2: number, y2: number, color = cX.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf6XBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf6XCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf6XArrow = (x1: number, y1: number, x2: number, y2: number, color = cX.ink, w = 2.5): string =>
  pf6XLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf606: Lesson = {
  id: 'pf-the-work-energy-register',
  number: '6.6',
  title: 'The Work-Energy Register',
  concepts: ['work ledger', 'energy conservation', 'power register', 'machine dials', 'formula wall', 'misconception sweep'],
  objectives: [
    'Read the chapter’s fifteen-row formula wall as one system — from W = F s cos θ to η = MA/VR — and quote every row with its pinned numbers',
    'Re-work the classic five cold: the 25 J angle push, the 392 J free-fall ledger closing at 19.8 m/s, the 245 W stair climb, the crowbar’s 4/5/80% triad and the bicycle’s 8.29 m per pedal turn',
    'Retire the chapter’s five standing misconceptions — from holding-is-not-working to the kilowatt-hour’s true identity — with register numbers rather than feelings',
    'Name the five exam archetypes — angle-work, ledger split, power-from-climb, machine triad, gear ratio — and map each to the seat that owns it',
    'Close the register honestly and hand the book on to ch.7 Heat at First Pass',
  ],
  prerequisites: ['pf-work-and-its-angle', 'pf-energy-forms-and-conservation', 'pf-power-and-the-kilowatt-hour', 'pf-simple-machines-and-the-lever', 'pf-the-wheel-and-axle-and-gears'],
  sources: ['cengage-p1-work-energy-power', 'ncert-class9-work-energy'],
  blocks: [
    { kind: 'heading', text: 'Five Lessons, One Ledger' },
    { kind: 'para', text: 'Five lessons built this chapter one ledger at a time, and a register’s first job is to show them as the single account they always were. Work and Its Angle (pf-work-and-its-angle) priced the push itself: $W = F\\,s\\cos\\theta$, the joule as one newton-metre, and the sign census that pays below 90°, takes back above 90°, and refuses payment at exactly 90°. Energy Forms and Conservation (pf-energy-forms-and-conservation) opened the bank those joules flow through — kinetic against potential, $KE = \\tfrac{1}{2}mv^2$ against $PE = mgh$, with the law that the books must always balance standing over both. Power and the Kilowatt-Hour (pf-power-and-the-kilowatt-hour) put a clock on the account — watts as joules per second, the horsepower tied at 746, and the bill’s unit banking $3.6 \\times 10^{6}$ joules a time. Simple Machines and the Lever (pf-simple-machines-and-the-lever) taught the trade — force multiplied, distance paid, η the honest dial between the two. And The Wheel-and-Axle and Gears (pf-the-wheel-and-axle-and-gears) spun the same trade into circles, where tooth counts become road. The chapter’s open convention holds throughout: g = 9.8 m/s², and every number quoted below is pinned in one of those five seats, not invented here.' },
    { kind: 'para', text: 'As chapter 4 closed on pf-the-chapter-in-one-register and chapter 5 on pf-the-gravitation-register, so chapter 6 closes here — the same pattern, a different ledger. The word register is meant in the old bookkeeping sense: not a mere list, but an account a business can be run from. A shop’s register tells you what is in stock, what each item costs and where every number came from; this chapter’s register tells you which laws are in stock, what each one computes, and which seat pinned it. After this lesson the book stands six of its ten chapters done, and the remaining four will lean on this ledger more than on any other — heat, waves and the rest price themselves in joules sooner or later. Figure 1 draws the whole chapter as one chain, and the chain is the honest summary: work prices the push, energy banks it, power times it, machines trade it.' },
    { kind: 'figure', caption: 'The chapter in one chain: work prices the push, energy banks it, power times it, machines trade it — and the 6.6 register re-works all five before the hand-off to ch.7 Heat at First Pass.', svg: pf6XSvg(720, 240, 'Chapter map of work, energy and power: five chips chained left to right — 1 work with W = F s cos θ and 1 J = 1 N m, priced by its angle; 2 energy with KE = ½ m v² and PE = mgh, banked and conserved; 3 power with P = W/t, 1 W = 1 J/s and the kilowatt-hour at 3.6 × 10⁶ J; 4 machines with MA = load/effort and VR = d_E/d_L, force traded for distance; 5 the register with the 15-row wall, the classic five and the misconception sweep — closing with the hand-off to ch.7 Heat at First Pass.', [
      pf6XTxt(360, 24, 'The work-energy register, one chain', 15, cX.tealInk, 'middle', '700'),
      pf6XTxt(360, 42, 'work prices the push · energy banks it · power times it · machines trade it', 10, cX.ink),
      pf6XBox(10, 58, 118, 92, cX.paper, cX.sep, 10),
      pf6XBox(155, 58, 118, 92, cX.paper, cX.sep, 10),
      pf6XBox(300, 58, 118, 92, cX.paper, cX.sep, 10),
      pf6XBox(445, 58, 118, 92, cX.paper, cX.sep, 10),
      pf6XBox(590, 58, 118, 92, cX.paper, cX.sep, 10),
      pf6XCircle(28, 76, 10, cX.panel, cX.teal, 1.5),
      pf6XTxt(28, 80, '1', 10.5, cX.ink, 'middle', '700'),
      pf6XTxt(69, 80, 'WORK', 10, cX.ink, 'middle', '700'),
      pf6XTxt(69, 104, 'W = F s cos θ', 9.5, cX.tealInk),
      pf6XTxt(69, 122, '1 J = 1 N m', 9.5, cX.tealInk),
      pf6XTxt(69, 138, 'priced by its angle', 9, cX.ink),
      pf6XCircle(173, 76, 10, cX.panel, cX.mid, 1.5),
      pf6XTxt(173, 80, '2', 10.5, cX.ink, 'middle', '700'),
      pf6XTxt(214, 80, 'ENERGY', 10, cX.ink, 'middle', '700'),
      pf6XTxt(214, 104, 'KE = ½ m v²', 9.5, cX.tealInk),
      pf6XTxt(214, 122, 'PE = mgh', 9.5, cX.tealInk),
      pf6XTxt(214, 138, 'banked, conserved', 9, cX.ink),
      pf6XCircle(318, 76, 10, cX.panel, cX.amber, 1.5),
      pf6XTxt(318, 80, '3', 10.5, cX.ink, 'middle', '700'),
      pf6XTxt(359, 80, 'POWER', 10, cX.ink, 'middle', '700'),
      pf6XTxt(359, 104, 'P = W/t', 9.5, cX.tealInk),
      pf6XTxt(359, 122, '1 W = 1 J/s', 9.5, cX.tealInk),
      pf6XTxt(359, 138, 'kWh = 3.6 × 10⁶ J', 9, cX.ink),
      pf6XCircle(463, 76, 10, cX.panel, cX.orange, 1.5),
      pf6XTxt(463, 80, '4', 10.5, cX.ink, 'middle', '700'),
      pf6XTxt(504, 80, 'MACHINES', 10, cX.ink, 'middle', '700'),
      pf6XTxt(504, 104, 'MA = load/effort', 9.5, cX.tealInk),
      pf6XTxt(504, 122, 'VR = d_E/d_L', 9.5, cX.tealInk),
      pf6XTxt(504, 138, 'force for distance', 9, cX.ink),
      pf6XCircle(608, 76, 10, cX.panel, cX.red, 1.5),
      pf6XTxt(608, 80, '5', 10.5, cX.ink, 'middle', '700'),
      pf6XTxt(649, 80, 'REGISTER', 10, cX.ink, 'middle', '700'),
      pf6XTxt(649, 104, 'the 15-row wall', 9.5, cX.tealInk),
      pf6XTxt(649, 122, '5 classics · sweep', 9.5, cX.tealInk),
      pf6XTxt(649, 138, 'closes ch.6', 9, cX.ink),
      pf6XArrow(130, 104, 153, 104, cX.teal, 2.5),
      pf6XArrow(275, 104, 298, 104, cX.teal, 2.5),
      pf6XArrow(420, 104, 443, 104, cX.teal, 2.5),
      pf6XArrow(565, 104, 588, 104, cX.teal, 2.5),
      pf6XBox(10, 168, 700, 46, cX.panel, cX.orange, 10),
      pf6XTxt(360, 186, '6.6 collects the five, re-works the classics, sweeps the misconceptions — six of ten chapters done', 10, cX.ink),
      pf6XTxt(360, 204, 'ch.7 Heat at First Pass waits: temperature against heat, thermometers, expansion, calorimetry, the transfer modes', 9.5, cX.tealInk),
    ]) },
    { kind: 'para', text: 'Read the map from its left end and the chain runs downhill: a force spends work only when its point of application moves, the spent joules land in one bank or another — kinetic in the motion, potential in the height, heat eventually everywhere — the bank’s total is conserved however the dressing changes, power is the rate at which the account is drawn, and machines are the tradesmen who multiply one column while shrinking another in the same ratio. The register chip at the right end adds nothing to the chain, and that is its whole job: it re-reads the five entries until each one can be produced cold. Use this lesson the way a shopkeeper uses a year-end ledger. First the wall — every formula, one line each. Then the classic five — the problems that made the chapter. Then the sweep — the mistakes the chapter exists to retire. Finally the quiz and the review sets, graded from a warm-up lookup to a two-step synthesis. Nothing below is new, and that is the point.' },
    { kind: 'list', ordered: true, items: [
      '6.1 Work and Its Angle (pf-work-and-its-angle) opened the ledger: $W = F\\,s\\cos\\theta$, the joule as 1 N m, the sign census that pays below 90°, takes back above 90° and reads zero at 90° — and the register’s first number, the 25 J push of 10 N at 60° over 5 m.',
      '6.2 Energy Forms and Conservation (pf-energy-forms-and-conservation) opened the bank: KE = ½ m v² against PE = mgh, the fall speed v = √(2gh), the 392 J free-fall ledger for 2 kg over 20 m closing at 19.8 m/s, and the law that the books must always balance.',
      '6.3 Power and the Kilowatt-Hour (pf-power-and-the-kilowatt-hour) opened the clock: P = W/t, the crane form P = F v, 245 W for the 50 kg stair climb, 1 hp = 746 W, and the bill’s unit — 1 kWh = 3.6 × 10⁶ J, energy banked, never power.',
      '6.4 Simple Machines and the Lever (pf-simple-machines-and-the-lever) opened the trade: MA = load/effort, VR = d_E/d_L, η = MA/VR — the crowbar’s 4/5/80% triad and the ceiling no machine beats, 100%.',
      '6.5 The Wheel-and-Axle and Gears (pf-the-wheel-and-axle-and-gears) spun the trade in circles: 44/11 = 4 and 8.29 m of road per pedal turn on a 66 cm wheel — four wheel-turns of about 2.07 m each — and 12 teeth against 36 as a ratio of 3.',
    ] },

    { kind: 'heading', text: 'The Formula Wall' },
    { kind: 'para', text: 'Fifteen statements carry the whole chapter, and the first duty of a register is to hang them on one wall where they can be seen together. The table below is that wall. Read the statement column exactly as an examiner would mark it — a paraphrase loses marks, the statement earns them — and let the reading column say what each row is for and which thread it belongs to. Two rows carry double weight. Row 5, $W_{\\text{net}} = \\Delta KE$, is the hinge of the entire chapter: it converts a force ledger into a speed, and it is the reason rows 4, 6 and 7 are one family rather than three formulas. Row 15, $\\eta = MA/VR$, is the chapter’s conscience: it ties what a machine multiplies to what it costs, and it forbids the free lunch before anyone can order one.' },
    { kind: 'table', caption: 'The formula wall: fifteen statements of chapter 6, in chapter order', head: ['Row', 'Statement', 'One-line reading'], rows: [
      ['1', '$W = F\\,s\\cos\\theta$', 'work: the push priced by its angle — full billing at 0°, none at 90°'],
      ['2', '$1\\ \\text{J} = 1\\ \\text{N m}$', 'the joule: one newton pushing through one metre, the chapter’s unit of account'],
      ['3', '$\\theta < 90^\\circ:\\ W > 0;\\ \\theta > 90^\\circ:\\ W < 0;\\ \\theta = 90^\\circ:\\ W = 0$', 'the sign census: work flows in below 90°, is taken back above it, and 90° is the dead angle'],
      ['4', '$KE = \\tfrac{1}{2}\\,m v^2$', 'kinetic energy: the square is why doubling speed quadruples the braking bill'],
      ['5', '$W_{\\text{net}} = \\Delta KE$', 'the work-energy theorem: net work prices the change in the kinetic bank — the chapter’s hinge'],
      ['6', '$PE = m g h$', 'gravitational potential energy: the work banked by lifting through h'],
      ['7', '$v = \\sqrt{2 g h}$', 'the fall speed from height: 20 m closes at 19.8 m/s, whatever the mass'],
      ['8', '$W_{\\text{round trip}} = 0$', 'path independence: gravity’s ledger closes on any up-and-back route; friction’s never does'],
      ['9', '$P = \\dfrac{W}{t},\\quad 1\\ \\text{W} = 1\\ \\text{J/s}$', 'power: the rate of working — one watt is one joule per second'],
      ['10', '$P = F\\,v$', 'the crane row: force times steady speed, the useful output of any lift'],
      ['11', '$1\\ \\text{hp} = 746\\ \\text{W}$', 'the horsepower: the engine room’s old unit, tied to the watt at 746'],
      ['12', '$1\\ \\text{kWh} = 3.6 \\times 10^{6}\\ \\text{J}$', 'the bill’s unit: 3.6 million joules banked per unit — energy, never power'],
      ['13', '$MA = \\dfrac{\\text{load}}{\\text{effort}}$', 'mechanical advantage: what the machine multiplies force by — 4 on the crowbar'],
      ['14', '$VR = \\dfrac{d_E}{d_L}$', 'velocity ratio: what the same machine costs in distance — 5 on the crowbar'],
      ['15', '$\\eta = \\dfrac{MA}{VR}$', 'efficiency: the honesty dial — 80% on the crowbar, 75% on the crane, never above 100%'],
    ] },
    { kind: 'para', text: 'Read the wall in three threads and it stops being a list. The work-energy thread runs down rows 1 to 8: the push priced, its unit, its sign, the kinetic and potential banks it feeds, the theorem that connects them, the fall speed that closes a drop, and the round trip that gravity writes off. The power thread runs rows 9 to 12: the rate, its unit, the crane form $P = F v$, the old horsepower, and the bill’s kilowatt-hour. The machine thread runs rows 13 to 15: what is multiplied, what it costs, and the honesty dial that divides the two. Cross-reference as you revise: every classic in the next section is two rows plus one line of arithmetic, and knowing which two rows is most of the mark. The wall’s deepest row is 8, and it deserves its own line of ink before the classics begin.' },
    { kind: 'equation', latex: 'W_{\\text{up}} = -mgh, \\qquad W_{\\text{down}} = +mgh, \\qquad W_{\\text{round trip}} = 0', note: 'Gravity’s ledger closes on any route that returns to the same height — path independence — while friction would charge for every metre of the detour. The deep books call this the divide between conservative and non-conservative forces.' },
    { kind: 'callout', tone: 'historical', title: 'The joule’s namesake', text: 'The wall’s unit of account honours James Prescott Joule, who spent years measuring what happens when mechanical work disappears into water: churn water with paddles and it warms, by a fixed rate of exchange, every time. His paddle-wheel measurements showed that the work ledger and the heat ledger are one book in two currencies — a discovery this chapter quietly stands on and the next chapter openly inherits. When calorimetry arrives in ch.7 Heat at First Pass, Joule’s exchange rate is the door it walks through. Meanwhile the register keeps his name on every entry: joules for the push banked, the fall closed, the climb spent, the bill’s three million at a time.' },
    { kind: 'derivation', title: 'The work-energy theorem, re-derived', statement: 'From three rows of the wall — the work row, Newton’s second law from earlier chapters, and the uniform-acceleration bridge — show that the net work on a body equals its change in kinetic energy, so that row 5 is earned rather than quoted.', steps: [
      { label: 'Write the work of the net force', formula: 'W_{\\text{net}} = F_{\\text{net}}\\,s', explanation: 'Take the force along the motion, θ = 0, so the cosine is 1 and the whole push goes into the ledger.' },
      { label: 'Let Newton step in', formula: 'F_{\\text{net}} = m\\,a', explanation: 'The same force dressed as acceleration — the earlier chapters’ law doing the bookkeeping here, one force on both sides.' },
      { label: 'Use the uniform-acceleration bridge', formula: 'v^2 - u^2 = 2\\,a\\,s \\quad\\Rightarrow\\quad a\\,s = \\tfrac{1}{2}\\left(v^2 - u^2\\right)', explanation: 'The standard bridge: when acceleration is steady, speed squared grows in exact proportion to the distance pushed.' },
      { label: 'Substitute and close', formula: 'W_{\\text{net}} = m\\,a\\,s = \\tfrac{1}{2}m v^2 - \\tfrac{1}{2}m u^2 = \\Delta KE', explanation: 'The mass slides through unchanged, and the meaning appears: net work is exactly the change in the kinetic account.' },
    ], result: 'W_net = ΔKE — and with u = 0 it hands over KE = ½ m v², the wall’s fourth row, now earned rather than quoted.' },
    { kind: 'para', text: 'The theorem earns its keep because it works without knowing the journey’s shape. A drop of 20 m closes at 19.8 m/s whether the fall is straight down, down a smooth slide, or around a frictionless loop — the ledger reads height, not route, because gravity’s bill depends on the height change alone. That is exactly where friction differs, and the sweep will return to the point: gravity’s ledger closes, friction’s grows with every metre travelled. Hold the theorem next to row 7 and you can see they are the same sentence: divide $W_{\\text{net}} = \\Delta KE$ through by the mass for a free fall and $v = \\sqrt{2gh}$ falls out at once. One derivation, two rows of the wall, and a habit worth keeping — when a new formula appears, ask which older rows it compresses.' },

    { kind: 'heading', text: 'The Classic Five, Worked Again' },
    { kind: 'para', text: 'Every chapter breeds a handful of problems that examiners return to year after year, and this chapter’s five are among the most reused in all of school physics. Each classic below is one seat’s centrepiece re-worked in four moves — Split, Take, So, Check — and together they touch eleven of the fifteen wall rows. Work them until the moves feel like one gesture: read the two rows, write the substitution, close the arithmetic, box the answer with its unit. In a five-minute exam slot that gesture is what the register is for.' },
    { kind: 'para', text: 'The first classic is 6.1’s, and it is the cheapest mark in the chapter if the cosine is respected. A push of 10 N acts at 60° to the motion and moves its box 5 m along the ground; the ledger pays only for the part of the push that lies along the travel. Half the force is billing, half is sideways show — and sideways show earns nothing, however hard the arm works.' },
    { kind: 'example', title: 'Classic 1 — the 25 J angle push (from 6.1)', steps: [
      'Split: one row does the whole job — the angle row, $W = F\\,s\\cos\\theta$.',
      'Take the cosine: $\\cos 60^\\circ = 0.5$, so only half of the 10 N bills the motion.',
      'So, the ledger: $W = 10 \\times 5 \\times 0.5 = 25$ J — the register’s number, half of the full-strength 50 J.',
      'Check: at 0° the answer would be 50 J; at 90° it would be 0 J; the angle is the whole difference, which is why examiners put one there.',
    ], answer: 'W = 25 J (10 × 5 × cos 60°)' },
    { kind: 'para', text: 'The second classic is 6.2’s conservation ledger at its purest: a 2 kg body falling freely through 20 m. At the top the account holds 392 J, all of it potential; at the bottom it holds 392 J, all of it kinetic; at every rung between, the sum reads the same 392 J. The landing speed that closes the ledger is the same for any mass — 19.8 m/s — because the mass cancels between the bank and the motion, leaving only g and the height to decide.' },
    { kind: 'example', title: 'Classic 2 — the 392 J free-fall ledger (from 6.2)', steps: [
      'Split: two rows — the height bank $PE = mgh$ and the fall speed $v = \\sqrt{2gh}$.',
      'Take the bank: $mgh = 2 \\times 9.8 \\times 20 = 392$ J, all of it potential at the top.',
      'Take the close: at the ground the same 392 J is kinetic, so $\\tfrac{1}{2}mv^2 = 392$ gives $v = \\sqrt{2 \\times 9.8 \\times 20} = 19.8$ m/s.',
      'Check: the census — 10 m down, the split is 196 J banked and 196 J moving; the sum never leaves 392 J, with air resistance the honest omission the seat declared.',
    ], answer: '392 J at every rung; v = 19.8 m/s at the ground' },
    { kind: 'para', text: 'The third classic is 6.3’s, and it prices effort by the clock. A 50 kg clerk takes a 3 m staircase in 6 s; the work is fixed by height alone, so the only variable left to examine is how fast the spend was. The same stairs climbed in twice the time cost exactly the same joules at half the watts — which is why the watt, not the joule, is the honest measure of effort.' },
    { kind: 'example', title: 'Classic 3 — the 245 W stair climb (from 6.3)', steps: [
      'Split: work first from the height row, then the rate.',
      'Take the work: $W = mgh = 50 \\times 9.8 \\times 3 = 1470$ J — the same bill whoever climbs.',
      'So, the rate: $P = W/t = 1470/6 = 245$ W — the register’s pinned climb.',
      'Check: a 6 s climb and a 12 s climb pay the same 1470 J; only the wattage halves. Power prices effort, work prices achievement.',
    ], answer: 'W = 1470 J; P = 245 W' },
    { kind: 'para', text: 'The fourth classic is 6.4’s crowbar, and it is the machine chapter compressed into one triad: what is multiplied, what it costs, and the honesty dial that ties the two together. A crowbar that turns four newtons of effort into enough force for a heavy nail does so only because the effort end sweeps a longer arc than the nail end — the multiplication is bought, never given.' },
    { kind: 'example', title: 'Classic 4 — the crowbar triad (from 6.4)', steps: [
      'Split: three dials on one lever — MA, VR and η.',
      'Take the multiplication: $MA = \\text{load}/\\text{effort} = 4$ — each newton of effort handles four newtons of load.',
      'Take the cost: $VR = d_E/d_L = 5$ — the effort end sweeps five times as far as the load rises.',
      'So, the honesty dial: $\\eta = MA/VR = 4/5 = 80\\%$ — the missing 20% is friction’s cut at the fulcrum.',
      'Check: MA below VR always; η below 100% always; the triad is one sentence said three ways.',
    ], answer: 'MA 4, VR 5, η = 80%' },
    { kind: 'para', text: 'The fifth classic is 6.5’s bicycle, where the machine trade becomes road. A 44-tooth chainring driving an 11-tooth sprocket multiplies pedal speed fourfold, and a 66 cm wheel turns that multiplication into metres of ground. The bicycle is the lever’s bargain riding on circles: whatever the gears multiply in speed they take back in torque, and the tooth count is the exchange rate.' },
    { kind: 'example', title: 'Classic 5 — the bicycle 4:1 register (from 6.5)', steps: [
      'Split: the gear ratio first, then the road it buys.',
      'Take the ratio: $44/11 = 4$ — one pedal turn spins the rear wheel four times.',
      'Take the road: one wheel turn covers $\\pi \\times 0.66 \\approx 2.07$ m, so one pedal turn buys $4 \\times 2.07 \\approx 8.29$ m.',
      'So, the trade: speed multiplied fourfold means torque divided by four — the 4:1 register in the teeth.',
      'Check: swap the sprocket to 12 teeth and the ratio falls to $44/12 \\approx 3.7$ — climbing gears trade road for torque, exactly the lever’s bargain in circles.',
    ], answer: 'ratio 4; about 8.29 m of road per pedal turn' },
    { kind: 'para', text: 'Notice what the five classics share: not one needs a law from outside the chapter, and each is two wall rows plus one line of arithmetic. In novel dressings — a sled instead of a box, a ramp instead of stairs, a pump instead of a clerk — the dressing is the only new thing, and the register is how you see through it. One machine from the review sets deserves its portrait before the sweep, because it is the seat where three threads meet at once: the crane of the mixed ledger, which draws power like the bill, lifts like the fall, and trades like the crowbar. Figure 2 draws its books.' },
    { kind: 'figure', caption: 'The crane’s efficiency ledger: 1000 W in from the mains, 750 W out at the lift (P = F v = 500 N × 1.5 m/s), 250 W lost to friction and heat — η = 75%, and the books balance exactly.', svg: pf6XSvg(720, 224, 'The crane efficiency ledger: the motor draws 1000 W from the mains, the useful lift output is P = F v = 500 N at 1.5 m/s giving 750 W, the losses are 250 W as friction, hum and heat, and the efficiency chip reads eta = 750 over 1000 = 75 percent, with output plus losses balancing the input exactly.', [
      pf6XTxt(360, 24, 'The crane’s efficiency ledger', 14, cX.tealInk, 'middle', '700'),
      pf6XTxt(360, 42, 'one motor, one lift, one honest balance', 10, cX.ink),
      pf6XBox(24, 66, 190, 84, cX.paper, cX.teal, 10),
      pf6XTxt(119, 88, 'MOTOR INPUT', 10, cX.tealInk, 'middle', '700'),
      pf6XTxt(119, 110, 'from the mains', 9.5, cX.ink),
      pf6XTxt(119, 132, '1000 W', 13, cX.ink, 'middle', '700'),
      pf6XArrow(218, 108, 261, 108, cX.teal, 2.5),
      pf6XTxt(239, 94, '750 W', 9.5, cX.ink),
      pf6XBox(265, 66, 190, 84, cX.panel, cX.teal, 10),
      pf6XTxt(360, 88, 'USEFUL LIFT OUTPUT', 10, cX.tealInk, 'middle', '700'),
      pf6XTxt(360, 110, 'P = F v = 500 N × 1.5 m/s', 9.5, cX.ink),
      pf6XTxt(360, 132, '750 W', 13, cX.ink, 'middle', '700'),
      pf6XArrow(459, 108, 502, 108, cX.red, 2.5),
      pf6XTxt(480, 94, '250 W', 9.5, cX.ink),
      pf6XBox(506, 66, 190, 84, cX.paper, cX.red, 10),
      pf6XTxt(601, 88, 'LOSSES', 10, cX.red, 'middle', '700'),
      pf6XTxt(601, 110, 'friction · hum · heat', 9.5, cX.ink),
      pf6XTxt(601, 132, '250 W', 13, cX.ink, 'middle', '700'),
      pf6XBox(285, 162, 150, 26, cX.teal, cX.tealInk, 13),
      pf6XTxt(360, 179, 'η = 750/1000 = 75%', 10.5, cX.white, 'middle', '700'),
      pf6XTxt(360, 210, 'output + losses = input: 750 + 250 = 1000 W — the conservation law of 6.2 enforced', 9.5, cX.ink),
    ]) },
    { kind: 'equation', latex: 'P_{\\text{out}} = F v = 500 \\times 1.5 = 750\\ \\text{W}, \\qquad \\eta = \\dfrac{750}{1000} = 75\\%', note: 'The crane’s rows in digits: force times steady speed for the useful output, the honesty dial for the efficiency, and 250 W left as the tax.' },
    { kind: 'para', text: 'The crane’s ledger is the conservation law made industrial. The mains supplies 1000 W; the lift delivers $P = F v = 500 \\times 1.5 = 750$ W of useful rate; the missing 250 W leaves as friction at the drum, hum in the motor and heat in the cables — and the books close exactly, 750 + 250 = 1000. The 75% chip is the machine thread’s η reading the power thread’s numbers, which is why the crane sits at the centre of the review sets: it audits rows 9, 10, 13, 14 and 15 of the wall in a single lift. Every efficiency question you will meet is this portrait with the numbers moved.' },

    { kind: 'heading', text: 'The Misconception Sweep' },
    { kind: 'para', text: 'A register earns its keep as much by retiring mistakes as by preserving truths, and five claims survive every new class of beginners. Each is half of a correct argument, stopped halfway; each is retired by a number rather than a scolding. The callout below is the sweep. Read it once now, once the week before the exam, and once whenever a distractor feels persuasive — because a distractor is usually one of these five wearing a formula.' },
    { kind: 'callout', tone: 'warn', title: 'The sweep: five claims this chapter retires', text: '(1) Holding is not working. The suitcase held motionless has s = 0, so W = F s cos θ pays nothing however tired the arm — only displacement earns joules. (2) The kilowatt-hour is energy, not power. The watt already carries the per-second, so multiplying by hours banks a quantity: 1 kWh = 3.6 × 10⁶ J of it. Calling a unit on the bill a power is a category error the meter itself contradicts. (3) No machine can show MA greater than its VR. η = MA/VR would exceed 100%, and the conservation law of pf-energy-forms-and-conservation forbids any machine from paying out more than it takes in — a catalogue claim of MA 6 on VR 5 is a claim of 120% and dies at the audit. (4) Gravity’s work is path-independent; friction’s is not. Lift a body and lower it back and gravity’s ledger closes at zero over any route; drag a box around a detour and friction’s ledger grows with every metre. (5) Work is frame-dependent. Displacement is a frame’s verdict, so the work follows the frame — the rule is practical: pick one frame at the start, keep every force and displacement in it, and never mix ledgers.' },
    { kind: 'para', text: 'Two of the five deserve a second look because they are two sides of one coin. Holding is not working because the displacement column is zero — the ledger multiplies by nothing, and no effort reading can change that. The 90° case is subtler: the displacement is real, but the force bills nothing because the cosine is zero — carrying a level suitcase along a corridor is free in the work ledger however heavy the case, and whirling a stone on a string at steady speed pays the string nothing lap after lap. Gravity’s path independence is the chapter’s quietest theorem: raise the body by any route to height h and gravity’s bill is the same −mgh, so the round trip closes at zero. Friction cannot make that claim, and that asymmetry — not any formula — is what the deep books mean by conservative against non-conservative forces, met here at school depth.' },
    { kind: 'para', text: 'The last claim — frame dependence — is the one beginners trust least, so it earns a paragraph of its own. Work prices a force times a displacement, and displacement is a frame’s verdict before it is anyone’s number: watch a passenger’s suitcase from the gliding train and it does not move; watch from the platform and the carrying force, being vertical, stands perpendicular to the horizontal motion and still bills nothing. Other pairs of frames will disagree honestly — a number computed in two frames can be two different numbers, both correct where they stand. The register’s advice is bookkeeping, not philosophy: choose one frame at the start of a problem, keep every force and every displacement inside it, and box only the answer your own frame paid for.' },
    { kind: 'terms', items: [
      { term: 'work ledger', def: 'The chapter’s bookkeeping habit: every push that moves its point of application through a distance writes W = F s cos θ into an account — positive below 90°, negative above, zero at exactly 90°.' },
      { term: 'joule', def: 'The SI unit of work and energy alike: 1 J = 1 N m, and 3.6 million of them make one kilowatt-hour on the bill.' },
      { term: 'work-energy theorem', def: 'W_net = ΔKE: the net work on a body prices exactly the change in its kinetic energy — the bridge between the force ledger and the motion ledger.' },
      { term: 'path independence', def: 'Gravity’s property of closing any up-and-back ledger at zero; friction lacks it and charges for every metre of route. The deep books call gravity conservative for exactly this reason.' },
      { term: 'kilowatt-hour', def: 'The bill’s unit of energy: 1 kWh = 3.6 × 10⁶ J — kilowatts of rate multiplied by hours of running, banked as a quantity.' },
      { term: 'mechanical advantage', def: 'MA = load/effort: what a machine multiplies force by — 4 on the register’s crowbar.' },
      { term: 'velocity ratio', def: 'VR = d_E/d_L: what the same machine costs in distance — 5 on the crowbar, the payment for the multiplication.' },
      { term: 'efficiency', def: 'η = MA/VR: the honesty dial — 80% on the crowbar, 75% on the crane, never above 100% because no machine multiplies energy.' },
      { term: 'frame of reference', def: 'The vantage from which displacement and hence work are computed; work is frame-dependent, so pick a frame at the start and stay in it.' },
    ] },

    { kind: 'heading', text: 'The Exam Archetypes Census' },
    { kind: 'para', text: 'Ask a past paper what this chapter breeds and the census comes back with five shapes, each mapped to its seat. The angle-work shape hands over a force, an angle and a distance and wants the cosine respected — seat pf-work-and-its-angle owns it, and cos 60° = 0.5 is its favourite key. The ledger-split shape offers a falling or sliding body and asks for the energy census at some rung of the drop — seat pf-energy-forms-and-conservation, with 392 J and 19.8 m/s as its pinned answer pair. The power-from-climb shape prices a stair, a ramp or a pump by time — seat pf-power-and-the-kilowatt-hour, whose 245 W climb and 300-unit heater month are the drill numbers. The machine-triad shape hands over MA and VR and wants the dial — seat pf-simple-machines-and-the-lever, home of the 4/5/80% crowbar. And the gear-ratio shape turns tooth counts into road — seat pf-the-wheel-and-axle-and-gears, where 44/11 = 4 and 8.29 m is the pinned stride. Every question in the review sets below is one of the five shapes with the numbers moved.' },
    { kind: 'callout', tone: 'exam', title: 'How this chapter is examined', text: 'The pattern is quote-then-compute. State the row — the full W = F s cos θ, not a cosine-free shorthand — then feed the pinned numbers with g = 9.8 m/s², and stop with a unit on the answer: joules for work and energy, watts for power, a bare percentage for η. The classic five reappear in some dress every year, and the distractors are built straight from the sweep: a 50 J answer that forgot the angle, a kilowatt-hour called a power, an efficiency above 100%, a friction ledger treated like gravity’s. The two-step chains are where marks separate — work into the theorem into a speed, or a climb into watts into bill units — so practise the chains, not just the one-liners. Box every answer, and let the unit be the last thing you write.' },
    { kind: 'quiz', title: 'The register quiz — five answers, five seats', items: [
      { q: 'Seat 6.1’s register closed with the angle push: 10 N acting at 60° to the motion, pushing its box 5 m. The work done is:', options: ['25 J', '50 J', '43.3 J', '0 J'], answer: 0, explain: 'W = F s cos θ = 10 × 5 × cos 60° = 10 × 5 × 0.5 = 25 J. The 50 J option forgets the angle and bills the full push; 43.3 J prices it with sin 60° instead of cos 60°; 0 J is the 90° verdict wrongly applied at 60°.' },
      { q: 'The kilowatt-hour printed on a domestic electricity bill measures:', options: ['power', 'force', 'time', 'energy'], answer: 3, explain: 'The kilowatt-hour is power times time: 1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J — a banked quantity of energy, which is why meters total units and not rates. The watt already carries the per-second; the hours multiply it into an amount.' },
      { q: 'A ball is thrown straight up and caught at the height it left, air resistance ignored. The work gravity has done over the whole flight is:', options: ['positive — gravity helps on the way down', 'zero — the up leg and the down leg cancel exactly', 'negative — gravity resists the return journey', 'dependent on how fast the ball was thrown'], answer: 1, explain: 'On the way up gravity takes −mgh back; on the way down it pays +mgh. The round trip closes at zero for any flight that ends at its starting height — path independence. The throw speed resizes the legs equally, so it cannot spoil the cancellation.' },
      { q: 'The crowbar triad from seat 6.4 — the machine’s dials read:', options: ['MA 5, VR 4, η 125%', 'MA 4, VR 5, η 125%', 'MA 4, VR 5, η 80%', 'MA 5, VR 4, η 80%'], answer: 2, explain: 'η = MA/VR = 4/5 = 0.8 = 80%. The 125% options invert the ratio — and would claim the impossible, a machine paying out more than it takes in. The honest triad keeps MA below VR and the dial below 100%, with friction eating the difference.' },
      { q: 'The horsepower, the old engine unit still printed on motor plates, equals:', options: ['746 W', '1000 W', '550 W', '3.6 × 10⁶ W'], answer: 0, explain: '1 hp = 746 W, the wall’s pinned tie between the engine room and the SI register. 1000 W is the kilowatt; 3.6 × 10⁶ J is the kilowatt-hour’s joule content — an energy, not a power — and the fourth option muddles the bill’s unit with a rate.' },
    ] },

    { kind: 'heading', text: 'The Register Closes' },
    { kind: 'para', text: 'So the register closes, and the book stands six of its ten chapters complete. This chapter’s wall holds fifteen statements; its ledger holds five classics of four moves each; its sweep retires five claims by number; its census maps five question shapes to five seats. It is worth naming what the register does not hold — no variable-force graphs, no springs, no energy diagrams — not as an apology but as a map: the deep books own those shelves, and they are readable exactly because this shelf owns the numbers. The next chapter changes the currency for good. Ch.7, Heat at First Pass, waits with the questions this chapter could only point at: temperature against heat, intensity against quantity; thermometers and what a reading truly asserts; expansion in solids, liquids and gases; calorimetry’s ledger, where Joule’s exchange rate between work and heat finally gets its own chapter; and the three transfer modes — conduction, convection, radiation. Take the register with you: its habit — quote the row, run the arithmetic, box the unit — is the whole method of the chapters ahead.' },
    { kind: 'exercises', title: 'Review practice — the work-energy register', sets: [
      { level: 'L1', questions: [
        { q: 'Three lookups on the formula wall. (i) Which row prices a push that acts at an angle to the motion? (ii) Which row says a machine cannot multiply energy? (iii) Which row converts a bill of units into joules?', solution: [
          'Split: three rows to name — one from the work ledger, one from the machine dials, one from the power register.',
          'Take (i): the first row, $W = F\\,s\\cos\\theta$ — the cosine is the whole difference between a 25 J push and a 50 J one.',
          'Take (ii): the last row, $\\eta = MA/VR$ — with MA above VR the dial would read past 100%, which the conservation law of pf-energy-forms-and-conservation forbids.',
          'Take (iii): the kilowatt-hour row, $1\\ \\text{kWh} = 3.6 \\times 10^{6}\\ \\text{J}$ — multiply the units by 3.6 million and the bill is in joules.',
          'Check: all three answers came straight off the wall, no new physics needed — which is the point of a register.',
        ], answer: 'row 1 (W = F s cos θ); row 15 (η = MA/VR, so MA ≤ VR); row 12 (1 kWh = 3.6 × 10⁶ J)' },
        { q: 'Two unit checks from the wall. (i) Show that the joule is a newton-metre. (ii) Show that a 2 kW heater running for one hour consumes 2 kWh, and give that in joules.', solution: [
          'Split: one reduction of units, one piece of bill arithmetic.',
          'Take (i): work is force times distance along the force, so the unit is one newton multiplied by one metre — and the wall names that 1 J.',
          'Take (ii): energy is power times time, so $2\\ \\text{kW} \\times 1\\ \\text{h} = 2$ kWh — two of the bill’s units.',
          'So, in joules: $2 \\times 3.6 \\times 10^{6} = 7.2 \\times 10^{6}$ J — seven million joules for one hour of warmth.',
          'Check: the watt carries the per-second, the hour carries the time — multiply and the energy is banked, exactly the identity the sweep defends.',
        ], answer: '1 J = 1 N m; 2 kWh = 7.2 × 10⁶ J' },
      ] },
      { level: 'L2', questions: [
        { q: 'Two one-step reviews. (i) A crane lifts 2 kg steadily through 5 m. What work does the crane’s force do? (ii) What is the kinetic energy of the same 2 kg body moving at 3 m/s?', solution: [
          'Split: two wall rows, one substitution each.',
          'Take the lift: at steady speed the crane pays against gravity alone, $W = mgh = 2 \\times 9.8 \\times 5 = 98$ J — the chapter’s pinned lift.',
          'Take the motion: $KE = \\tfrac{1}{2}mv^2 = \\tfrac{1}{2} \\times 2 \\times 3^2 = 9$ J.',
          'Check: the lift banks 98 J as potential energy, the motion carries 9 J as kinetic — two different rows, two different banks, one body.',
        ], answer: '98 J banked by the lift; 9 J of kinetic energy at 3 m/s' },
        { q: 'Two more one-step reviews. (i) A motor does 1200 J of work in 4 s. What is its power? (ii) That motor runs 5 hours a day for 30 days. How many units does it consume, and which seat’s register does the answer echo?', solution: [
          'Split: one division for the rate, one bill sum for the month.',
          'Take the power: $P = W/t = 1200/4 = 300$ W.',
          'Take the month: 300 W is 0.3 kW, and $0.3 \\times 5 \\times 30 = 45$ units.',
          'So, the echo: seat pf-power-and-the-kilowatt-hour’s heater month — a 2 kW heater on 5 h a day for 30 days clocks 300 units; this motor at a third the rate clocks a third of that.',
          'Check: 300 W for 150 h is 45 kWh, and $45 \\times 3.6 \\times 10^{6} = 1.62 \\times 10^{8}$ J — the honest joule count behind the bill.',
        ], answer: '300 W; 45 units (45 kWh = 1.62 × 10⁸ J), echoing the 300-unit heater month of 6.3' },
      ] },
      { level: 'L3', questions: [
        { q: 'The classics, re-set. (i) A push of 8 N acts at 60° to the motion and moves its box 5 m. What work does the push do? (ii) A 3 kg body falls freely from rest through 20 m. Give the gravity ledger and the landing speed.', solution: [
          'Split: two re-sets, one number changed in each — 8 N instead of 10, 3 kg instead of 2.',
          'Take the angle push: $W = F\\,s\\cos\\theta = 8 \\times 5 \\times \\cos 60^\\circ = 8 \\times 5 \\times 0.5 = 20$ J — the cosine keeps its toll.',
          'Take the fall: gravity’s ledger is $W = mgh = 3 \\times 9.8 \\times 20 = 588$ J, all of it kinetic at the ground.',
          'So, the landing speed: $v = \\sqrt{2gh} = \\sqrt{392} = 19.8$ m/s — the same 19.8 as the 2 kg body, the mass having cancelled.',
          'Check: change the mass and the ledger follows it, 588 J where the 2 kg body read 392 J; change nothing about the height and the speed stays 19.8 m/s — the wall’s quietest habit, as the figure records.',
        ], answer: '20 J for the push; 588 J ledger and v = 19.8 m/s for the fall', figures: [{ caption: 'The angle-work re-set ledger: a push of 8 N at 60° to the motion moves its crate 5 m along the ground, and the ledger reads W = 8 × 5 × cos 60° = 20 J.', svg: pf6XSvg(320, 250, 'The angle-work re-set ledger: a crate on the ground is pushed by a force of 8 N acting at 60 degrees to the horizontal, moving 5 m along the ground; the ledger computes W = 8 × 5 × cos 60° = 8 × 5 × 0.5 = 20 J.', [
          pf6XTxt(160, 22, 'The angle-work re-set', 12.5, cX.tealInk, 'middle', '700'),
          pf6XTxt(160, 40, 'W = F s cos θ, with cos 60° = 0.5', 9.5, cX.ink),
          pf6XLine(24, 150, 296, 150, cX.ink, 2),
          pf6XBox(60, 118, 36, 32, cX.panel2, cX.orange, 4),
          pf6XLine(96, 118, 170, 118, cX.ink, 1.2, '4 3'),
          pf6XArrow(96, 118, 126, 66, cX.orange, 3),
          pf6XTxt(148, 64, 'F = 8 N', 9.5, cX.ink, 'start', '700'),
          pf6XTxt(134, 106, 'θ = 60°', 9, cX.ink),
          pf6XArrow(100, 166, 224, 166, cX.teal, 2.5),
          pf6XTxt(162, 184, 's = 5 m', 9.5, cX.ink),
          pf6XBox(32, 196, 256, 42, cX.panel, cX.orange, 6),
          pf6XTxt(160, 213, 'W = 8 × 5 × cos 60°', 10, cX.ink),
          pf6XTxt(160, 229, 'W = 8 × 5 × 0.5 = 20 J', 10.5, cX.ink, 'middle', '700'),
        ]) }] },
        { q: 'Three more re-sets. (i) A 60 kg clerk takes the 3 m stairs in 6 s. What power does the climb spend? (ii) A lever lifts a 900 N load with effort arm 1.5 m and load arm 0.5 m. Find VR and the ideal effort. (iii) A 12-tooth chainring drives a 36-tooth sprocket. What is the tooth ratio, and what does it trade?', solution: [
          'Split: three wall rows — power, machine dials, gear ratio.',
          'Take the climb: $W = mgh = 60 \\times 9.8 \\times 3 = 1764$ J, so $P = 1764/6 = 294$ W — the 245 W classic with a heavier clerk.',
          'Take the lever: $VR = d_E/d_L = 1.5/0.5 = 3$, so the ideal effort is $900/3 = 300$ N — force tripled, distance tripled in payment.',
          'Take the gears: $36/12 = 3$ — the sprocket turns one-third as fast as the chainring, and the ideal trade is three times the torque at one-third the speed.',
          'Check: each re-set is its classic with one number moved; the method never moved at all.',
        ], answer: '294 W; VR 3 with ideal effort 300 N; gear ratio 3 (torque ×3, speed ×1/3)' },
      ] },
      { level: 'L4', questions: [
        { q: 'A chain across two seats: a 2 kg body falls freely through 20 m. (i) How much work does gravity do? (ii) By how much does the kinetic energy grow? (iii) What speed follows?', solution: [
          'Split: work first, then the theorem, then the speed — three rows in a chain.',
          'Take the work: $W = mgh = 2 \\times 9.8 \\times 20 = 392$ J.',
          'Take the theorem: $W_{\\text{net}} = \\Delta KE$, and gravity is the only force doing work, so $\\Delta KE = 392$ J.',
          'So, the speed: $\\tfrac{1}{2}mv^2 = 392$ gives $v^2 = 392$ and $v = 19.8$ m/s — the ledger closed at the ground.',
          'Check: the three answers are one story — the 392 J the bank pays out, the 392 J the motion carries, and the 19.8 m/s that carries it.',
        ], answer: 'gravity 392 J; ΔKE 392 J; v = 19.8 m/s' },
        { q: 'A chain across two more seats: the 245 W stair climb. (i) What work does the 50 kg climber do on the 3 m stairs? (ii) If a machine could hold that 245 W output for one hour, how many joules — and how many bill units — would it bank?', solution: [
          'Split: the climb first, then the hour of running.',
          'Take the climb: $W = mgh = 50 \\times 9.8 \\times 3 = 1470$ J in 6 s, which is $1470/6 = 245$ W.',
          'Take the hour: energy is power times time, $245 \\times 3600 = 882000$ J, that is $8.82 \\times 10^{5}$ J.',
          'So, in bill units: $882000 / (3.6 \\times 10^{6}) = 0.245$ kWh — a quarter of a unit for an hour of climbing pace.',
          'Check: watts are a rate, so multiply by seconds to bank joules and divide by 3.6 million to read the meter — the whole power register in one chain.',
        ], answer: '1470 J in the climb; 8.82 × 10⁵ J in the hour = 0.245 kWh' },
      ] },
      { level: 'L5', questions: [
        { q: 'The efficiency audit. A catalogue claims a pulley block with mechanical advantage 6 and velocity ratio 5. Reject or accept the claim, quoting the law that decides.', solution: [
          'Split: the claim first, the dial second, the law last.',
          'Take the claim at face value: $\\eta = MA/VR = 6/5 = 1.2$, that is 120%.',
          'Take the law: no machine pays out more energy than it takes in — the conservation law of pf-energy-forms-and-conservation — so $\\eta \\le 100\\%$ always.',
          'Hence the verdict: the claim is impossible; a real block on VR 5 must show MA at most 5, and a believable 4 would mean friction eating the remaining 20%.',
          'Check: MA above VR means the machine multiplies force more than it divides speed — free-lunch territory, and the register does not stock free lunches.',
        ], answer: 'reject — MA 6 on VR 5 claims η = 120%, above the 100% ceiling' },
        { q: 'The mixed ledger. A crane motor takes 1000 W from the mains and lifts a 500 N load at a steady 1.5 m/s. Find the useful output power, the efficiency and the losses, and say where the losses go.', solution: [
          'Split: output first from $P = Fv$, then the dial, then the balance.',
          'Take the output: $P = F v = 500 \\times 1.5 = 750$ W — the useful lift rate.',
          'Take the dial: $\\eta = 750/1000 = 0.75$, that is 75% — the crane’s honesty figure.',
          'So, the balance: $1000 = 750 + 250$, and the missing 250 W is the tax — friction in the gears and drum, hum in the motor, heat in the cables.',
          'Check: Figure 2’s three-box flow closes exactly — input 1000 W, output 750 W, losses 250 W — the conservation law enforced in one crane.',
        ], answer: 'P_out = 750 W; η = 75%; losses 250 W as friction, hum and heat' },
      ] },
      { level: 'L6', questions: [
        { q: 'The frame-and-tax reflection. A porter carries a 15 kg suitcase 8 m along a level platform at constant speed, stands holding it for 10 s, then lifts it 1.2 m onto a bench and later lowers it gently back down. Working in the platform frame throughout, find the work his holding force does in each act, and name the losses — the tax — in the lowering.', solution: [
          'Split: four acts — walking, holding, lifting, lowering — with one frame held fixed.',
          'Take the walk: the holding force is vertical and the motion horizontal, so $\\theta = 90^\\circ$ and the cosine pays nothing — zero work over the whole 8 m.',
          'Take the hold: the case does not move, $s = 0$, so again zero — tired arms are not a work meter.',
          'Take the lift: $W = mgh = 15 \\times 9.8 \\times 1.2 = 176.4$ J, banked as potential energy on the bench.',
          'Now, the lowering: gravity pays back the 176.4 J while the porter’s force takes it gently at constant speed — and the tax is muscle heat, because a human arm is not a reversible machine; the energy leaves the ledger as warmth, which is the door ch.7 opens.',
          'Check: one frame throughout, four honest entries — two zeros, one deposit, one withdrawal with a heat tax.',
        ], answer: '0 J walking, 0 J holding, 176.4 J banked on the lift; on the gentle lowering gravity returns 176.4 J and the tax is heat' },
        { q: 'The two traps, in one question. (i) A stone is whirled on a string in a horizontal circle at steady speed; the string pulls with 10 N and one lap measures 2.5 m. How much work does the tension do in one full lap? (ii) Two machines, each 80% efficient, are chained one after the other. What is the overall efficiency?', solution: [
          'Split: one trap is about angle, the other about compounding.',
          'Take the circle: the tension is radial and the motion tangential, so $\\theta = 90^\\circ$ every instant — $W = 10 \\times 2.5 \\times \\cos 90^\\circ = 0$ J, whatever the pull and however long the lap.',
          'Take the chain: the second machine works on whatever the first hands on, so the fractions multiply: $0.8 \\times 0.8 = 0.64$.',
          'Hence the overall dial: $\\eta = 64\\%$ — of every 100 J fed in, only 64 J survives the pair, 20 J taxed at the first machine and 16 J at the second.',
          'Check: the figure’s chain shows the compounding — cosine dies at 90°, efficiency compounds through chains — two traps, two laws, no arithmetic mercy.',
        ], answer: '0 J for the whole lap; overall η = 64% (0.8 × 0.8 = 0.64)', figures: [{ caption: 'The efficiency compound: two 80% machines in a chain pass 100 J in, 80 J on and 64 J out, with 20 J and 16 J lost as heat — η = 0.8 × 0.8 = 64%.', svg: pf6XSvg(320, 250, 'The efficiency compound: 100 J enters a first machine of 80 percent efficiency, 80 J passes to a second 80 percent machine, 64 J leaves the chain, and the losses of 20 J and 16 J leave as heat; the overall efficiency is 0.8 × 0.8 = 64 percent.', [
          pf6XTxt(160, 22, 'The efficiency compound', 12.5, cX.tealInk, 'middle', '700'),
          pf6XTxt(160, 40, 'two 80% machines in one chain', 9.5, cX.ink),
          pf6XBox(12, 64, 80, 60, cX.paper, cX.sep, 8),
          pf6XTxt(52, 86, 'INPUT', 9.5, cX.ink, 'middle', '700'),
          pf6XTxt(52, 106, '100 J', 11, cX.ink, 'middle', '700'),
          pf6XArrow(92, 94, 108, 94, cX.teal, 2.5),
          pf6XBox(108, 64, 104, 60, cX.paper, cX.teal, 8),
          pf6XTxt(160, 82, 'MACHINE A', 9.5, cX.tealInk, 'middle', '700'),
          pf6XTxt(160, 98, 'η 80%', 9.5, cX.ink),
          pf6XTxt(160, 114, '80 J on', 11, cX.ink, 'middle', '700'),
          pf6XArrow(212, 94, 228, 94, cX.teal, 2.5),
          pf6XBox(228, 64, 84, 60, cX.paper, cX.teal, 8),
          pf6XTxt(270, 82, 'MACHINE B', 9.5, cX.tealInk, 'middle', '700'),
          pf6XTxt(270, 98, 'η 80%', 9.5, cX.ink),
          pf6XTxt(270, 114, '64 J out', 11, cX.ink, 'middle', '700'),
          pf6XArrow(160, 124, 160, 146, cX.red, 2.5),
          pf6XTxt(160, 166, '20 J lost', 9, cX.red),
          pf6XArrow(270, 124, 270, 146, cX.red, 2.5),
          pf6XTxt(270, 166, '16 J lost', 9, cX.red),
          pf6XBox(24, 184, 272, 46, cX.panel, cX.orange, 6),
          pf6XTxt(160, 202, 'η = 0.8 × 0.8 = 0.64', 10.5, cX.ink, 'middle', '700'),
          pf6XTxt(160, 220, 'of every 100 J in, only 64 J survives the pair', 9.5, cX.ink),
        ]) }] },
      ] },
    ] },
  ],
}


export const chapter6: Chapter = {
  number: 6,
  slug: 'work-energy-power',
  title: 'Work, Energy and Power',
  summary:
    'Work as force-times-displacement read by angle; kinetic and potential energy with the conservation law used on falling bodies and springs at school depth; and power with the commercial kilowatt-hour register tied honestly to the physics.',
  status: 'complete',
  lessons: [lessonPf601, lessonPf602, lessonPf603, lessonPf604, lessonPf605, lessonPf606],
}
