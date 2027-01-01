import type { Lesson } from '../../../src/data/library/types'

/**
 * SEAT B — lesson 5.2 "Davisson-Germer: The Electron Diffracts" (id
 * mod-davisson-germer, export lessonMod5B). EXAM-GAP LANE RUN 65
 * whole-chapter swarm, modern-physics ch.5 'Matter Waves and Uncertainty',
 * part file for the orchestrator to assemble into ch-05.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch05-wip/
 * pin_check_mod5.py (131/131 GREEN pre-prose) and recomputed by the seat
 * engine v-mod5B.ts (68/68 GREEN) — the engine wins over prose. The SEAT B
 * register: the de Broglie prediction lambda(54 V) = 12.264260/sqrt(54) =
 * 1.668954 A; the Bragg read 2 x 0.91 x sin(65 deg) = 1.649480 A with the
 * honest 1.16% gap; the detector-angle identity 180 - 2x65 = 50 deg; the
 * voltage scan 44 V -> 1.848907 A (NO first order, lambda > 2d = 1.82 A),
 * onset V = 45.408 V, 48 V -> 1.770193 A, 59 V -> 1.596671 A, 64 V ->
 * 1.533032 A; no second order at 54 V (sin phi2 = 1.833887 > 1); the model
 * -geometry honesty phi(54 V) = 66.475 deg -> detector 47.050 deg vs the
 * observed 50 deg (the inner-potential refraction correction, named); the
 * family register (G.P. Thomson's foil rings 1927, the shared 1937 Nobel,
 * Stern's He-on-LiF 1930, neutron diffraction at lambda = 1.778856 A); the
 * electron microscope (lambda 100 kV non-rel = 3.878299 pm, relativistic pc
 * = 334.957 keV -> lambda = 3.70144 pm, optical limit about 250 nm vs EM
 * about 0.1 nm, about 2500x better). History: the 1925 liquid-air accident,
 * the 1927 Physical Review paper, the 1937 Stockholm ceremony.
 *
 * Quiz key [2,1,2,4,0] (probed FREE against the live shipped library;
 * pairwise Hamming >= 3 book-wide). Prerequisites: mod-de-broglie-matter-waves
 * (assembles this run), mod-photons-have-momentum. Sources: codata-2018,
 * davisson-germer-1927, openstax-up3-matter-waves, neet-2026-syllabus.
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and exercise
 * below is OUR OWN engine-checked arithmetic on OUR OWN values; the
 * OpenStax ground is absorbed and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat B palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the physics-shelf vivid table)        */
/* ------------------------------------------------------------------ */
const m5Bpal = {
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
const m5Bfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/** halo text helper: every label carries the white halo so strokes never
 * bleed through (paint-order stroke fills the outline first) */
function m5Btxt(x: number, y: number, size: number, fill: string, s: string, anchor = 'middle'): string {
  return `<text x="${x}" y="${y}" font-family="${m5Bfont}" font-size="${size}" fill="${fill}" stroke="#ffffff" stroke-width="3" paint-order="stroke" text-anchor="${anchor}">${s}</text>`
}

/* ------------------------------------------------------------------ */
/* figure builders (each returns a full self-contained SVG string)     */
/* ------------------------------------------------------------------ */

/** F1 — the apparatus: gun, collimated beam, nickel crystal, the detector
 * riding its circular arc, the 50-degree spike marked */
function m5BFig1(): string {
  const w = 640, h = 360, cx = 300, cy = 250, r = 180
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="The Davisson-Germer apparatus: an electron gun fires a beam at a nickel crystal and a detector walks a circular arc, spiking at fifty degrees" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="${w}" height="${h}" fill="${m5Bpal.paper}"/>`
  // the arc
  s += `<path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r * Math.cos(Math.PI)} ${cy}" fill="none" stroke="${m5Bpal.grid}" stroke-width="2"/>`
  s += `<path d="M ${cx + r} ${cy} A ${r} ${r} 0 0 0 ${cx + r * Math.cos((130 * Math.PI) / 180)} ${cy - r * Math.sin((130 * Math.PI) / 180)}" fill="none" stroke="${m5Bpal.grid}" stroke-width="2"/>`
  // detector position at 50 degrees from the incident direction (left side)
  const detAng = (50 * Math.PI) / 180
  const dx = cx - r * Math.cos(detAng), dy = cy - r * Math.sin(detAng)
  s += `<rect x="${dx - 16}" y="${dy - 16}" width="32" height="22" fill="${m5Bpal.orange}" rx="3"/>`
  s += m5Btxt(dx, dy - 22, 13, m5Bpal.ink, 'detector')
  // incident beam
  s += `<line x1="110" y1="${cy}" x2="${cx}" y2="${cy}" stroke="${m5Bpal.tealInk}" stroke-width="2.4"/>`
  s += `<polygon points="${cx},${cy} ${cx - 10},${cy - 4} ${cx - 10},${cy + 4}" fill="${m5Bpal.tealInk}"/>`
  s += m5Btxt(130, cy - 12, 12, m5Bpal.tealInk, '54 V beam', 'start')
  // gun
  s += `<rect x="70" y="${cy - 14}" width="44" height="28" fill="${m5Bpal.panel2}" stroke="${m5Bpal.amber}" stroke-width="1.6" rx="4"/>`
  s += m5Btxt(92, cy + 34, 12, m5Bpal.ink, 'electron gun')
  // crystal at the centre
  s += `<rect x="${cx - 26}" y="${cy - 20}" width="52" height="30" fill="${m5Bpal.panel}" stroke="${m5Bpal.greenInk}" stroke-width="1.8" rx="3"/>`
  s += m5Btxt(cx, cy - 2, 12, m5Bpal.greenInk, 'Ni crystal')
  // the scattered ray to the detector
  s += `<line x1="${cx}" y1="${cy}" x2="${dx - 4}" y2="${dy - 2}" stroke="${m5Bpal.orange}" stroke-width="2.2"/>`
  // the 50-degree angle mark
  s += `<path d="M ${cx - 46} ${cy} A 46 46 0 0 1 ${cx - 46 * Math.cos(detAng)} ${cy - 46 * Math.sin(detAng)}" fill="none" stroke="${m5Bpal.amber}" stroke-width="1.8"/>`
  s += m5Btxt(cx - 58, cy - 26, 13, m5Bpal.ink, '50°')
  // electron gun voltage tag + the collected current idea
  s += m5Btxt(dx + 2, dy + 36, 12, m5Bpal.red, 'current spikes here')
  s += `<line x1="${w - 190}" y1="${cy - 150}" x2="${w - 60}" y2="${cy - 150}" stroke="${m5Bpal.mid}" stroke-width="1.6"/>`
  s += m5Btxt(w - 125, cy - 158, 12, m5Bpal.ink, 'accelerating voltage 54 V')
  s += `</svg>`
  return s
}

/** F2 — the Bragg geometry: the crystal planes, the glancing angle 65
 * degrees, and the extra path 2d sin(phi) drawn honestly */
function m5BFig2(): string {
  const w = 640, h = 330
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Bragg geometry at the crystal: two parallel planes spaced d, a beam striking at the glancing angle sixty-five degrees, and the path difference two d sine phi" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="${w}" height="${h}" fill="${m5Bpal.paper}"/>`
  // two parallel planes
  s += `<line x1="120" y1="120" x2="520" y2="120" stroke="${m5Bpal.greenInk}" stroke-width="2.4"/>`
  s += `<line x1="120" y1="200" x2="520" y2="200" stroke="${m5Bpal.greenInk}" stroke-width="2.4"/>`
  // plane spacing arrow
  s += `<line x1="545" y1="120" x2="545" y2="200" stroke="${m5Bpal.amber}" stroke-width="1.8"/>`
  s += m5Btxt(562, 164, 13, m5Bpal.ink, 'd = 0.91 Å', 'start')
  // incident ray striking the TOP plane at 65 deg glancing from the left
  // draw the ray hitting P1 = (300,120) coming from lower-left at 65 deg above the plane
  s += `<line x1="180" y1="268" x2="300" y2="120" stroke="${m5Bpal.tealInk}" stroke-width="2.4"/>`
  s += m5Btxt(176, 288, 12, m5Bpal.tealInk, 'incident beam', 'start')
  // scattered ray leaving to the lower-right (equal angle)
  s += `<line x1="300" y1="120" x2="420" y2="268" stroke="${m5Bpal.tealInk}" stroke-width="2.4"/>`
  s += m5Btxt(430, 288, 12, m5Bpal.tealInk, 'scattered beam', 'start')
  // angle marks phi = 65 deg at P1
  s += `<path d="M 360 120 A 60 60 0 0 1 325 174" fill="none" stroke="${m5Bpal.amber}" stroke-width="1.8"/>`
  s += m5Btxt(378, 106, 13, m5Bpal.ink, 'φ = 65°', 'start')
  // the deeper ray reflecting off the LOWER plane at (300,200)
  s += `<line x1="180" y1="348" x2="300" y2="200" stroke="${m5Bpal.mid}" stroke-width="2" stroke-dasharray="6 4"/>`
  s += `<line x1="300" y1="200" x2="420" y2="348" stroke="${m5Bpal.mid}" stroke-width="2" stroke-dasharray="6 4"/>`
  // the extra path segments (BC + CD idea simplified): vertical drop d sin(phi) twice
  s += `<line x1="300" y1="120" x2="300" y2="200" stroke="${m5Bpal.orange}" stroke-width="2"/>`
  s += `<line x1="247" y1="184" x2="247" y2="264" stroke="${m5Bpal.orange}" stroke-width="2"/>`
  s += m5Btxt(288, 156, 12, m5Bpal.red, 'd sinφ', 'end')
  s += m5Btxt(240, 250, 12, m5Bpal.red, 'd sinφ', 'end')
  // result label
  s += `<rect x="410" y="60" width="212" height="34" fill="${m5Bpal.panel}" rx="6"/>`
  s += m5Btxt(516, 82, 13, m5Bpal.greenInk, 'path difference = 2d sinφ')
  s += `</svg>`
  return s
}

/** F3 — the intensity curves: at 54 V the collected current spikes at 50
 * degrees; at 44 V the same walk shows nothing (lambda exceeds 2d) */
function m5BFig3(): string {
  const w = 640, h = 340
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Collected current versus detector angle: at fifty-four volts the curve spikes at fifty degrees, at forty-four volts it stays flat because no Bragg solution exists" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="${w}" height="${h}" fill="${m5Bpal.paper}"/>`
  // axes
  s += `<line x1="80" y1="290" x2="600" y2="290" stroke="${m5Bpal.ink}" stroke-width="2"/>`
  s += `<line x1="80" y1="290" x2="80" y2="40" stroke="${m5Bpal.ink}" stroke-width="2"/>`
  s += m5Btxt(340, 318, 12, m5Bpal.ink, 'detector angle (degrees)')
  s += m5Btxt(36, 60, 12, m5Bpal.ink, 'current', 'middle')
  // angle ticks 30..70
  const ax = (deg: number): number => 80 + (deg - 20) * 8.6
  for (const d of [30, 40, 50, 60, 70]) {
    s += `<line x1="${ax(d)}" y1="290" x2="${ax(d)}" y2="295" stroke="${m5Bpal.ink}" stroke-width="1.6"/>`
    s += m5Btxt(ax(d), 310, 11, m5Bpal.ink, String(d))
  }
  // the 54 V curve: broad low hump + the 50-degree spike
  s += `<path d="M ${ax(28)} 268 C ${ax(38)} 258, ${ax(46)} 254, ${ax(48)} 246 L ${ax(50)} 88 L ${ax(52)} 246 C ${ax(56)} 254, ${ax(66)} 262, ${ax(72)} 268" fill="none" stroke="${m5Bpal.orange}" stroke-width="2.6"/>`
  s += `<circle cx="${ax(50)}" cy="88" r="4.5" fill="${m5Bpal.orange}"/>`
  s += m5Btxt(ax(50) + 10, 84, 13, m5Bpal.red, 'the 50° spike at 54 V', 'start')
  // the 44 V flat curve
  s += `<path d="M ${ax(28)} 272 C ${ax(40)} 268, ${ax(55)} 268, ${ax(72)} 272" fill="none" stroke="${m5Bpal.teal}" stroke-width="2.2" stroke-dasharray="7 5"/>`
  s += m5Btxt(ax(62), 246, 12, m5Bpal.tealInk, '44 V: flat — no peak', 'start')
  // honesty note inside the plot
  s += `<rect x="330" y="52" width="252" height="46" fill="${m5Bpal.panel}" rx="6"/>`
  s += m5Btxt(456, 72, 12, m5Bpal.greenInk, 'at 44 V, λ = 1.848907 Å > 2d = 1.82 Å')
  s += m5Btxt(456, 90, 12, m5Bpal.greenInk, 'sin φ > 1 has no solution')
  s += `</svg>`
  return s
}

/** F4 — the wavelength-vs-voltage scan with the 45.408 V onset: below it
 * the shaded band marks the region where first-order Bragg fails */
function m5BFig4(): string {
  const w = 640, h = 340
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="De Broglie wavelength against accelerating voltage: the hyperbola crosses two d at forty-five point four volts; below that voltage first order cannot form" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="${w}" height="${h}" fill="${m5Bpal.paper}"/>`
  s += `<line x1="70" y1="300" x2="610" y2="300" stroke="${m5Bpal.ink}" stroke-width="2"/>`
  s += `<line x1="70" y1="300" x2="70" y2="36" stroke="${m5Bpal.ink}" stroke-width="2"/>`
  s += m5Btxt(340, 326, 12, m5Bpal.ink, 'accelerating voltage V (volts)')
  s += m5Btxt(34, 70, 12, m5Bpal.ink, 'λ (Å)', 'middle')
  // the no-solution band: lambda > 2d for V < 45.408
  const xOn = 70 + (45.408 / 70) * 480
  s += `<rect x="70" y="36" width="${xOn - 70}" height="264" fill="${m5Bpal.panel}" opacity="0.75"/>`
  s += m5Btxt((70 + xOn) / 2, 66, 12, m5Bpal.red, 'no first order: λ > 2d')
  // hyperbola lambda = 12.264260/sqrt(V), scaled: y = 300 - lambda*68
  const pts: string[] = []
  for (let v = 36; v <= 68; v += 2) {
    const lam = 12.26426 / Math.sqrt(v)
    const x = (70 + (v / 70) * 480).toFixed(1)
    const y = (300 - lam * 68).toFixed(1)
    pts.push(`${x} ${y}`)
  }
  s += `<polyline points="${pts.join(' ')}" fill="none" stroke="${m5Bpal.orange}" stroke-width="2.6"/>`
  // the onset crossing lambda = 2d = 1.82 -> y = 300 - 1.82*68 = 176.2
  s += `<line x1="70" y1="${(300 - 1.82 * 68).toFixed(1)}" x2="610" y2="${(300 - 1.82 * 68).toFixed(1)}" stroke="${m5Bpal.greenInk}" stroke-width="1.8" stroke-dasharray="6 4"/>`
  s += m5Btxt(600, 300 - 1.82 * 68 - 10, 12, m5Bpal.greenInk, '2d = 1.82 Å', 'end')
  s += `<circle cx="${xOn.toFixed(1)}" cy="${(300 - 1.82 * 68).toFixed(1)}" r="4.5" fill="${m5Bpal.red}"/>`
  s += m5Btxt(xOn + 6, 300 - 1.82 * 68 + 26, 12, m5Bpal.red, 'onset 45.408 V', 'start')
  // marked scan points
  const marks: Array<[number, string]> = [
    [48, '48 V'], [54, '54 V'], [59, '59 V'], [64, '64 V'],
  ]
  for (const [v, label] of marks) {
    const lam = 12.26426 / Math.sqrt(v)
    const x = 70 + (v / 70) * 480
    const y = 300 - lam * 68
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.6" fill="${m5Bpal.amber}"/>`
    s += m5Btxt(x, y - 12, 11, m5Bpal.ink, `${label}: ${lam.toFixed(6).slice(0, 8)} Å`)
  }
  s += `</svg>`
  return s
}

const lessonMod5B: Lesson = {
  id: 'mod-davisson-germer',
  number: '5.2',
  title: 'Davisson-Germer: The Electron Diffracts',
  concepts: [
    'the Davisson-Germer experiment as the electron-diffraction vindication',
    'the Bragg read versus the de Broglie prediction',
    'the detector-angle identity 180° − 2φ = 50°',
    'the voltage scan and the 45.408 V onset',
    'the no-second-order arithmetic at 54 V',
    'the electron microscope as the craft that followed',
  ],
  objectives: [
    'recompute the de Broglie prediction at any accelerating voltage with the 12.264260/√V law',
    'run the Bragg read 2d·sinφ and compare it with the prediction honestly',
    'explain why 44 V shows no peak while 54 V spikes at 50°',
    'find the onset voltage where first-order Bragg becomes possible',
    'price the electron microscope advantage against the optical limit',
  ],
  prerequisites: ['mod-de-broglie-matter-waves', 'mod-photons-have-momentum'],
  sources: ['codata-2018', 'davisson-germer-1927', 'openstax-up3-matter-waves', 'neet-2026-syllabus'],
  blocks: [
    { kind: 'para', text: 'Here is the strangest bet in physics history. A man says every particle is secretly a wave. He cannot show you one. The wave is a claim, not a picture. Two engineers at Bell Labs were not even trying to test it. They were trying to make a better vacuum tube. Then their machine broke in a useful way. What they found next changed what an electron is. This lesson walks that bench with you. We will compute every number the experiment could compute. And we will see the wave claim survive the test.' },
    { kind: 'heading', text: 'The Accident That Polished a Crystal' },
    { kind: 'para', text: 'Set the stakes before the story. In 1924 a French prince turned physicist, Louis de Broglie, wrote a one-line thesis in his PhD book: a particle of momentum p rides a wave of wavelength h over p. The examiner asked what such a wave could ever be measured against. De Broglie answered: aim electrons at crystals. Three years later, on one bench in New Jersey, that exam question was answered in his favour. This lesson is that answer, told with every decimal the bench allows.' },
    { kind: 'para', text: 'Clinton Davisson and Lester Germer worked at Bell Labs in 1925. Their tube heated a nickel target. One day the liquid-air bottle burst. The nickel got hot, then cooled slowly. Slow cooling lets atoms settle into big, neat rows. The polycrystal became a single crystal. A polycrystal is millions of tiny grains, all tilted differently. A single crystal is one orderly lattice. Nobody in the lab thought this was a gift. It was the gift.' },
    { kind: 'para', text: 'Before the accident, electrons bounced off the target in every direction. The old detector read a smooth, dull pattern. After the accident, the pattern grew sharp features. At one special angle the collected current jumped. A dull bounce cannot do that. Only waves reflecting off ordered rows can do that. So the broken bottle had handed them a lens. The neat rows of nickel became a grating for electrons. You will meet the same trick in X-ray labs.' },
    { kind: 'para', text: 'Hold one idea firmly before we go further. What must a wave show before you believe in it? Two signatures only. It must bend around obstacles, which is diffraction. And it must add and cancel, which is interference. Both signatures need obstacles or slits spaced like the wavelength. Light shows both through slits a few hundred nanometres wide. For a 1.65 Å electron wave the slits must be atom rows themselves. That is why no bench before 1927 could settle the bet. The grid was too coarse. The crystal finally supplied a fine enough grid.' },
    { kind: 'callout', tone: 'historical', title: 'The useful accident', text: 'The 1925 liquid-air spill oxidized and then annealed the nickel target. Slow cooling grew large crystals, and the 1927 measurements became possible. Davisson later said the accident was the turning point. Bell Labs kept the broken tube. The lesson: broken equipment sometimes breaks open a field.' },
    { kind: 'para', text: 'They re-ran everything with the polished crystal. In 1927 the paper landed. Electrons accelerated through 54 volts hit the nickel face. A collector walked a circular arc around the target. At a detector angle of 50 degrees the current spiked hard. Below we price that spike. The price turns out to be exactly de Broglie\'s wavelength.' },
    { kind: 'para', text: 'Why 54 volts? The choice is not magic. It is arithmetic aimed at visibility. The wavelength must sit close to the row spacing of nickel, near an angstrom. The law $\\lambda = 12.264260/\\sqrt{V}$ Å turns that wish into a voltage: for $\\lambda$ near 1.7 Å you want V near 50. Fifty-four volts landed the wavelength at 1.668954 Å, right in the diffraction sweet spot. Lower voltages push the wavelength past what the rows can resolve. Higher voltages shrink it toward the X-ray range. The dial was set by the thesis, not by luck.' },
    { kind: 'heading', text: 'The Apparatus: A Gun, A Crystal, A Walking Detector' },
    { kind: 'para', text: 'The machine has four moving parts in your head. First, the electron gun: a hot filament boils electrons off, and a 54-volt pull accelerates them. Second, the collimated beam: narrow slits let only straight-moving electrons through. Third, the nickel crystal, cut with its face at a chosen angle. Fourth, the detector on the arc: a little box that catches electrons at any angle you like. The whole chamber is a vacuum, so nothing gets in the way.' },
    { kind: 'para', text: 'The apparatus figure below shows the layout. Notice the angle convention now. The detector angle runs from the incoming beam direction, not from the crystal face. That convention matters all lesson long. When the detector reads 50 degrees, the beam-plus-detector geometry forms a wide V. The crystal face sits inside that V. Keep the picture in mind and every later number will feel obvious.' },
    { kind: 'figure', caption: 'The Davisson-Germer apparatus: the gun, the collimated 54 V beam, the nickel crystal, and the detector riding its circular arc, with the 50° spike marked', svg: m5BFig1() },
    { kind: 'para', text: 'Read the apparatus figure once more, slowly. The beam enters flat from the left. The crystal sits at the centre like a tiny mirror maze. The detector walks the arc on the right side of the picture. At most angles it catches a trickle. At 50 degrees it catches a flood. A flood of particles arriving all at once, from one direction. That is what reflection looks like when it is coherent. Incoherent scattering never piles up like that.' },
    { kind: 'para', text: 'The arc matters as much as the cup. The detector does not wander the room; it slides along one circular track centred on the crystal. Every reading therefore shares the same sample spot and the same beam, so two angles can be compared without apology. That discipline is what turns a flicker into a curve. Modern student labs still build the same arc with a rotary stage. You could rebuild this 1927 experiment in a teaching lab this semester, and people do.' },
    { kind: 'para', text: 'How does a metal box measure electrons at all? The collector is a small cup behind a guarded slit, an idea you would recognise as a Faraday cup. Electrons that enter the cup stay in it; each arrival adds one charge. A sensitive meter reads the trickle as current. Walk the cup around the arc, angle by angle, and the meter traces the whole scattering pattern. The cup does not know about waves. It only counts arrivals. The shape of the count is what speaks.' },
    { kind: 'heading', text: 'The Prediction Meets the Bragg Read' },
    { kind: 'para', text: 'Now we do what Davisson did at his desk. Prediction first. Seat A\'s lesson gave you the law: an electron pulled through V volts carries a wavelength $\\lambda = 12.27/\\sqrt{V}$ Å in the textbook rounding. The engine constant is $12.264260/\\sqrt{V}$ Å, and we keep the engine values. At 54 volts, $\\sqrt{54} = 7.348469$, so the prediction reads $12.264260/7.348469 = 1.668954$ Å. Write that number down. It is the target.' },
    { kind: 'para', text: 'The measurement goes through Bragg\'s law, which you met in the X-ray chapter. Waves reflecting off parallel rows of atoms gain a path difference of $2d\\sin\\phi$. Here $d$ is the row spacing and $\\phi$ is the glancing angle measured from the rows, not from the beam. For the nickel planes doing the work, the effective spacing is $d = 0.91$ Å. The crystal was cut so the glancing angle came out at $\\phi = 65$ degrees. The Bragg-geometry figure below draws the whole triangle honestly.' },
    { kind: 'para', text: 'One word deserves care: effective. The nickel lattice holds many families of parallel rows, each family with its own spacing. The polish and the cut picked one family to lead: the rows whose spacing is 0.91 Å and whose tilt against the beam is 65 degrees. Other families contribute weakly and smear the background. The clean spike rides on the family that wins. When you quote d = 0.91 Å in an exam response you are quoting that winning family, nothing more.' },
    { kind: 'callout', tone: 'definition', title: 'The detector-angle identity', text: 'X is said to satisfy the detector-angle identity when the scattering angle and the glancing angle sum to a straight line: the detector angle equals 180° − 2φ. It holds because the incident and scattered rays make equal angles with the crystal rows, like any mirror. In five-year-old words: the beam goes down to the step and back up by the same slope, so the V it draws opens twice as wide as the step\'s tilt.' },
    { kind: 'derivation', title: 'From the 50° reading to the Bragg angle and back', statement: 'The detector reads 50° from the beam. The crystal rows sit tilted inside that V. Find the glancing angle, then the wavelength the Bragg read gives.', steps: [ { label: 'Equal angles at the rows', formula: '\\angle_{\\text{in}} = \\angle_{\\text{out}} = \\phi', explanation: 'A coherent reflection changes direction exactly like a mirror: the glancing angle in equals the glancing angle out.' }, { label: 'Sum the three turns', formula: '\\phi + \\phi + \\theta_{\\text{det}} = 180^{\\circ}', explanation: 'Walk the V: down to the rows at angle φ, across, and out at angle φ again; the three turns complete a straight line.' }, { label: 'The identity', formula: '\\theta_{\\text{det}} = 180^{\\circ} - 2\\phi = 180^{\\circ} - 130^{\\circ} = 50^{\\circ}', explanation: 'With the crystal cut so φ = 65°, the identity puts the peak exactly at the observed 50°.' }, { label: 'The Bragg read', formula: '\\lambda = 2d\\sin\\phi = 2(0.91\\text{ Å})\\sin 65° = 1.649480\\text{ Å}', explanation: 'The path difference between the top-row reflection and the row one step deeper is 2d sinφ; setting it to one wavelength gives the constructive angle.' } ], result: '$\\phi = 65°$, $\\lambda = 1.649480\\text{ Å}$' },
    { kind: 'figure', caption: 'The Bragg-geometry figure: two rows spaced d = 0.91 Å, the beam striking at the glancing angle φ = 65°, and the path difference 2d·sinφ carried by the deeper ray', svg: m5BFig2() },
    { kind: 'para', text: 'Where does each number come from, physically? The prediction 1.668954 Å is pure wave arithmetic: one constant, one voltage, one square root. The read 1.649480 Å is geometry: a row spacing measured by X-rays, an angle set by the crystal cut, and a sine from a pocket calculator. Desk versus bench, theory versus measurement, with nothing shared between them except nature itself. That independence is why the comparison carries weight. Two roads to one number, built from different stones.' },
    { kind: 'para', text: 'Compare the two numbers now. Prediction: 1.668954 Å. Bragg read: 1.649480 Å. The gap is $|1.668954 - 1.649480|/1.668954 = 0.0116$, about 1.16 percent. Textbooks sometimes call this perfect agreement. It is not perfect and does not need to be. Two percent-class agreement between a desk arithmetic and a bench measurement is a triumph. The honest statement: agreement within about one percent, with rounding and the model geometry both contributing.' },
    { kind: 'callout', tone: 'insight', title: 'Why the gap stays honest', text: 'Three roundings sit inside the 1.16 percent: the quoted plane spacing 0.91 Å, the exact crystal cut angle, and the wavelength constant itself. None of them hides the physics. The spike at 50 degrees cannot exist unless electrons carry a wave of about 1.65 Å. No particle-only account predicts it at all. When a result is this big, 1.16 percent is noise around a shout.' },
    { kind: 'para', text: 'A fair test needs a losing outcome written in advance. What result would have killed de Broglie\'s claim that morning? No spike anywhere on the arc, for one. A spike whose angle ignored the voltage, for another: a surface property, not a wave, would do that. A spike that walked the wrong way as V rose, for a third. The bench refused all three escapes. The spike sat exactly where the $1/\\sqrt{V}$ law told it to sit. That is what makes 1927 a verdict rather than a curiosity.' },
    { kind: 'para', text: 'One more caution before the scan. The identity θ = 180° − 2φ assumes the rays reflect like mirrors off the surface rows. The deeper truth adds a refraction wiggle: entering the crystal, electrons slow slightly in the metal\'s inner potential, bending the ray a touch. We name that wiggle in a warning box below, because exam papers love to ask where the missing three degrees went.' },
    { kind: 'heading', text: 'The Voltage Scan: The Peak That Walks' },
    { kind: 'para', text: 'One spike could be a fluke. So Davisson and Germer turned the voltage dial. The prediction says the wavelength shrinks as $1/\\sqrt{V}$. The Bragg condition says the constructive angle follows the wavelength. So as you raise the voltage, the peak must walk along the arc. And below some voltage, the peak must vanish entirely. Why vanish? Because Bragg needs $\\sin\\phi = \\lambda/2d \\le 1$. If the wavelength grows past $2d$, no angle can satisfy it.' },
    { kind: 'para', text: 'Before the algebra, hold the picture. A wave arriving with wavelength λ meets rows one step d apart. The ray that reflects one step deeper travels two extra slanted legs, together 2d times the sine of the glancing angle. If that extra distance equals one full wavelength, the two crests leave the crystal shoulder to shoulder and the detector feels a tug. If it equals one wavelength plus a fraction, the crests arrive torn and cancel into the background. The ceiling is simple: no extra distance can exceed two row-spacings, so no wavelength larger than 2d can ever fit. That single line is the whole 44-volt story.' },
    { kind: 'para', text: 'Set the vanishing point by hand. The onset voltage is where $\\lambda = 2d = 1.82$ Å exactly. Solve $12.264260/\\sqrt{V} = 1.82$: you get $\\sqrt{V} = 6.738604$ and $V = 45.408$ volts. Below 45.408 volts the first-order peak cannot exist. At 44 volts the wavelength is $1.848907$ Å, already past the limit. The engine pins every scan value; the table below reads like a race between the hyperbola and the limit line.' },
    { kind: 'para', text: 'The scan was patient work by hand. Each voltage meant a fresh run: set the gun, wait for stability, walk the collector across the arc, plot the points. The pair you saw in the intensity figure cost a full day of careful readings. The reward was a curve family no one had ever seen. As the voltage rose, the spike grew sharper too, because faster electrons penetrate a little deeper and sample more rows. The wave picture explains the sharpening as well as the walking. One idea, two behaviours.' },
    { kind: 'table', caption: 'The voltage scan: prediction versus what the detector sees', head: ['V (volts)', 'λ predicted (Å)', 'sinφ = λ/2d', 'what the detector sees'], rows: [ ['44', '1.848907', '1.016 > 1', 'no solution — flat curve'], ['48', '1.770193', '0.9726', 'peak near small angles'], ['54', '1.668954', '0.9169', 'the 50° spike (measured)'], ['59', '1.596671', '0.8771', 'peak walked further out'], ['64', '1.533032', '0.8423', 'peak still further'], ] },
    { kind: 'figure', caption: 'The intensity figure: collected current against detector angle at 54 V (the 50° spike) and at 44 V (flat — no Bragg solution)', svg: m5BFig3() },
    { kind: 'para', text: 'The intensity figure carries the whole story in one glance. The dashed 44-volt curve never lifts. The solid 54-volt curve jumps at exactly 50 degrees. Two curves, one dial turn apart. No particle model draws that pair of pictures. A wave model draws both without effort: one voltage has a Bragg solution, the other does not. When a theory predicts a curve going flat, and the curve goes flat, you are no longer guessing.' },
    { kind: 'figure', caption: 'The scan figure: the de Broglie hyperbola crossing the 2d = 1.82 Å line at the 45.408 V onset, with the no-solution band shaded and the scan points marked', svg: m5BFig4() },
    { kind: 'para', text: 'The scan figure shows the arithmetic as a picture. The orange hyperbola is the prediction $\\lambda = 12.264260/\\sqrt{V}$. The dashed green line is the Bragg ceiling $2d = 1.82$ Å. Where they cross, the shaded no-solution band ends. Every amber dot sits on the hyperbola at its scan voltage. The walk of the peak along the arc is the walk of those dots down the curve. Prediction and bench moved together, dial turn by dial turn.' },
    { kind: 'para', text: 'Why is the spike narrow rather than broad? Coherence sets the width. For a sharp Bragg peak the wave must stay in step across many rows, and the beam must leave the gun with one well-defined speed. The 1927 beam managed both just well enough. Better crystals and better guns sharpened the peaks year by year. Today the same geometry, polished by a century, is a standard surface probe. The width of that spike now carries information about surface layers, one atomic step at a time.' },
    { kind: 'para', text: 'Now the second-order question. Bragg\'s law allows $n = 2$: the path difference could hold two wavelengths. At 54 volts that needs $\\sin\\phi_2 = \\lambda/d = 1.668954/0.91 = 1.833887$, which is bigger than 1. No angle exists. So the experiment shows one clean peak, no echo of it further out. The absence is itself a checked prediction. When your theory says a thing cannot appear and it does not appear, that is evidence too.' },
    { kind: 'para', text: 'First order dominates this experiment for a plain reason. At these low energies the wave reflects near the surface, where the beam samples only the first few rows. The deeper the ray must reach for two extra wavelength steps, the more it scatters away on the way in and out. So higher orders fade quickly here. X-ray machines, with harder radiation, see many orders neatly. The electron bench sees one. Know which order you are reading before you invert any Bragg formula.' },
    { kind: 'callout', tone: 'warn', title: 'The missing three degrees', text: 'Run the naive mirror model with the engine numbers and you get φ = asin(1.668954/1.82) = 66.475°, so the identity puts the peak at 47.050°, not the measured 50°. The roughly three-degree gap is real: electrons refract slightly inside the nickel\'s inner potential, shifting the effective glancing angle. The textbook register quotes the measured 50° with φ = 65° and d = 0.91 Å as the working pair. Name the correction in an exam response and you stand out.' },
    { kind: 'para', text: 'That refraction wiggle grew into its own field. Modern low-energy electron diffraction, which every surface-science lab runs, embraces the inner potential fully: it fits the whole intensity pattern, wiggle included, to read out surface structures. Davisson and Germer walked so that instrument could run. When you see a LEED screen glowing with sharp spots in a vacuum chamber photo, you are looking at their arc detector, industrialised. The three missing degrees became a window.' },
    { kind: 'heading', text: 'The Family Portrait: Rings, Atoms, Neutrons' },
    { kind: 'para', text: 'The vindication did not wait politely in one lab. In Aberdeen the same year, G. P. Thomson fired much faster electrons through thin gold foils. A foil is millions of tiny crystals at random tilts. Instead of one peak, the detector film grew circles: every tilt gives its own cone of constructive angles, and cones of Revolution print rings. The maths is the same Bragg arithmetic, averaged over tilts. Rings where Davisson had a spike, same physics underneath.' },
    { kind: 'para', text: 'Stockholm noticed. The 1937 Nobel Prize went to Davisson and to G. P. Thomson together, one for reflection, one for transmission. A pleasing symmetry hides in that pairing: J. J. Thomson discovered the electron as a particle in 1897; his son shared the prize for showing it waves. Meanwhile Stern pushed the idea to whole atoms: in 1930 his beams of helium bounced off a lithium fluoride crystal and diffracted. Not just electrons. Matter, generally.' },
    { kind: 'para', text: 'Notice how fast the idea travelled. One year, two laboratories, two completely different geometries. Reflection off one big crystal in New Jersey. Transmission through many small crystals in Scotland. Neither team copied the other\'s setup, and both landed on the same wavelength arithmetic. That is the strongest shape of evidence: independent routes meeting at one number. The quantum grammar of lesson 5.1 stopped being a French thesis and became a shared tool of the trade.' },
    { kind: 'para', text: 'Neutron diffraction turned the trick into an industry. A thermal neutron at room temperature carries kinetic energy $kT = 0.025852$ eV at 300 K, and the engine gives its wavelength as 1.778856 Å. That is almost exactly the spacing between atoms in a crystal. So neutrons sail through matter and diffract off the lattice, mapping structures X-rays cannot see, like light hydrogen positions. One idea, four particles: electrons, atoms, neutrons, and the photon you already trust.' },
    { kind: 'para', text: 'A quiet convention rides through this family portrait. Diffraction experiments get named by their particle and their target, and the name sticks. Electron-nickel became the Davisson-Germer geometry. Electron-foil became the Thomson rings. Helium-on-lithium-fluoride became the Stern beam. When you meet an unfamiliar name in a question paper, decompose it the same way: which particle, which target, reflection or transmission. The physics inside never changes: a wave of the right size meets rows of the right spacing.' },
    { kind: 'para', text: 'The payoff list is long and worth a pause. Neutron maps located the hydrogen atoms in ice and in enzymes, places X-rays barely see. They read magnetic order too, because neutrons feel the tiny magnetic moments that light ignores. Half the structures behind modern batteries and superconductors leaned on neutron beams somewhere along the way. A wavelength of 1.778856 Å sounds like a small detail. It turned out to be a key that opens crystal interiors gently, without frying them.' },
    { kind: 'example', title: 'Reading the 59-volt peak', steps: [ 'Sol. Take the prediction law at 59 volts: λ = 12.264260/√59.', 'Now, √59 = 7.681146, so λ = 1.596671 Å.', 'So, the Bragg check: sinφ = 1.596671/1.82 = 0.8771, which has a solution.', 'Now, φ = asin(0.8771) = 61.30°, and the identity gives the detector angle 180 − 2×61.30 = 57.4°.', 'So, the peak has walked outward from 50° to about 57°, exactly as the shrinking wavelength demands.', 'Hence the 59 V peak sits near 57° with λ = 1.596671 Å.' ], answer: 'the peak walks to about 57° and the prediction is 1.596671 Å' },
    { kind: 'example', title: 'The electron microscope at 100 kV', steps: [ 'Sol. Take the non-relativistic read first: λ = 12.264260/√100000 Å.', 'Now, √100000 = 316.23, so λ = 0.03878299 Å = 3.878299 pm.', 'So, at 100 kV the electron is relativistic: compute pc = √(K² + 2K·mc²) = √(100² + 2×100×510.999) keV = 334.957 keV.', 'Now, the relativistic wavelength is λ = hc/pc = 1239.841984 eV·nm ÷ 334957 eV = 3.70144 pm.', 'So, the honest relativistic read is about five percent shorter than the naive one: 3.70144 pm against 3.878299 pm.', 'Hence the microscope design number is λ ≈ 3.70 pm at 100 kV.' ], answer: 'λ = 3.70144 pm (relativistic) at 100 kV, against 3.878299 pm naive' },
    { kind: 'heading', text: 'The Electron Microscope: The Craft That Followed' },
    { kind: 'para', text: 'Why does a five-picometre wavelength matter outside a lab notebook? Because resolution rides wavelength. The best optical microscopes stall near the diffraction limit, roughly a quarter of a micrometre for visible light, about 250 nm. An electron wave of 3.70 pm could in principle resolve thousands of times finer. Real instruments reach about 0.1 nm, limited by lens imperfections rather than by the wavelength itself. Still, that is about 2500 times better than the optical ceiling, and the picture is the point: matter waves are now a tool.' },
    { kind: 'para', text: 'What did NOT follow is worth naming too. The wave never became a picture you can draw like a water ripple. The amplitude lives in a space of possibilities, not in the room. Davisson and Germer found the wave by its footprints: the angles where it adds, the angles where it cancels. Every lesson in this chapter keeps that honesty. We price the footprints and refuse to overdraw the animal. It is the same discipline the next lesson sharpens into Heisenberg\'s pair.' },
    { kind: 'para', text: 'Two microscope families dominate the trade, and both ride this wavelength. The transmission kind fires electrons clean through a thin sample and reads the shadow, exactly the G. P. Thomson geometry refined. The scanning kind rasters a focused spot across a surface and reads the bounce, closer to Davisson\'s reflection bench. Biologists count ribosomes with the first. Chip engineers hunt defects with the second. Same wave, two crafts.' },
    { kind: 'para', text: 'The chain from bench to tool took one idea and thirty years of craft. Davisson\'s spike said electrons wave. The electron microscope says: then focus those waves like light, with electric and magnetic lenses instead of glass. Viruses, single atoms, crystal defects, the surfaces of catalysts — all became visible. Every time you see an atom-resolution image, you are looking at de Broglie\'s thesis holding a camera. The wave that two engineers chased by accident now works shifts in hospitals and fab plants.' },
    { kind: 'para', text: 'Be honest about the numbers, as always. The 250 nm optical figure is itself an about: the exact Abbe limit depends on the light used and the lens收集 aperture. The 0.1 nm electron figure is an about too: the best instruments now push a few times finer, while older ones stall coarser. What stays exact is the ratio logic. Wavelength sets the ceiling; lens craft sets the floor; the instrument lives between them. Quote the register with its abouts and you will never be caught wrong.' },
    { kind: 'list', marker: 'roman', items: [ 'Write the prediction: λ = 12.264260/√V Å (or the textbook 12.27/√V rounding).', 'Write the Bragg condition with the effective plane spacing: 2d·sinφ = nλ.', 'Convert with the detector-angle identity: θ = 180° − 2φ.', 'Compare prediction and read honestly, and name the second-order check sinφ₂ = λ/d ≤ 1.', ] },
    { kind: 'para', text: 'Run the recipe once at 64 volts as a dress rehearsal. The prediction: $\lambda = 12.264260/8 = 1.533032$ Å. The Bragg check: $1.533032/1.82 = 0.8423$, a legal sine. The angle: $\phi = 57.42°$, so the detector waits near $180° - 2 × 57.42° = 65.2°$. The whole forecast took three lines. In 1927 that forecast, checked against the bench, closed the case for the wave. In your exam it closes the case for full marks.' },
    { kind: 'formula', name: 'de Broglie at a voltage', latex: '\\lambda = \\frac{12.264260}{\\sqrt{V}}\\ \\text{Å}', note: 'engine constant; the textbook rounding 12.27/√V differs by under 0.05 percent' },
    { kind: 'formula', name: 'the Bragg read', latex: '2d\\sin\\phi = n\\lambda', note: 'with d = 0.91 Å for the Davisson-Germer nickel planes' },
    { kind: 'formula', name: 'the detector-angle identity', latex: '\\theta_{\\text{det}} = 180^{\\circ} - 2\\phi', note: 'equal mirror angles at the rows close the V' },
    { kind: 'equation', latex: '2d\\sin\\phi = n\\lambda = \\frac{nh}{\\sqrt{2meV}}', note: 'the combined law: plug the de Broglie wavelength straight into Bragg, first order below the onset fails' },
    { kind: 'callout', tone: 'exam', title: 'The exam corner', text: 'NEET and JEE Main ask this experiment three ways: the wavelength at a given voltage, the Bragg angle from the observed detector angle, and why the peak vanishes below the onset. Carry the three formula cards and the identity, and quote 1.668954 Å against 1.649480 Å with the 1.16 percent gap. Say "agreement within about one percent" — examiners reward the honesty. The onset arithmetic V = (12.264260/1.82)² = 45.408 V is a favourite L4 question.' },
    { kind: 'para', text: 'Watch the three classic traps. Trap one: swapping the prediction 1.668954 Å with the read 1.649480 Å because both sit in the same sentence. Trap two: quoting the naive detector angle 47.050° as if the model were exact, instead of naming the refraction correction. Trap three: forgetting the ceiling and predicting a peak at 44 V. Each trap has cost real marks in real halls. Each is dodged by the same habit: state which number is the desk forecast and which is the bench read.' },
    { kind: 'terms', items: [ { term: 'elastic scattering', def: 'bouncing off without losing kinetic energy — the incoming and outgoing electrons carry the same energy, so the wavelength stays the same.' }, { term: 'single crystal', def: 'a solid whose atoms sit in one continuous orderly lattice, grown slowly; the 1925 accident made one in the target.' }, { term: 'glancing angle', def: 'the angle between the incoming ray and the crystal rows, measured at the rows; φ = 65° in the working register.' }, { term: 'detector angle', def: 'the angle between the incoming beam direction and the detector, measured from the beam; 50° at the spike.' }, { term: 'Bragg ceiling 2d', def: 'the largest wavelength first-order reflection can diffract; λ beyond 2d = 1.82 Å gives sinφ > 1, no solution.' }, { term: 'inner potential', def: 'the slight electric potential inside the metal that refracts electron waves by a few degrees — the named source of the 47.050° versus 50° model gap.' }, ] },
    { kind: 'para', text: 'The five-minute recap, then the bridge. A polished crystal diffracted a 54-volt electron beam. The prediction 1.668954 Å met the read 1.649480 Å within about 1.16 percent. The peak walked with voltage exactly as $1/\\sqrt{V}$ requires, and vanished below 45.408 volts where the wave outruns the rows. Foils made rings, atoms made beams, neutrons made an industry, and the microscope made it all a craft. The particle that J. J. Thomson weighed in 1897 became a wave his son diffracted in 1927.' },
    { kind: 'para', text: 'Now the bridge to what comes next. The wave behaviour cost something. If the electron is a wave, then pinning its position must squeeze the wave, and squeezing must cost precision in speed. Heisenberg made that cost exact in 1927, the same year as this experiment. The next lesson prices his pair of inequalities and lands the hydrogen ground state from nothing but the squeeze. Bring the wavelength arithmetic with you. You will use it the whole way.' },
    { kind: 'quiz', title: 'Quick check — the spike, the scan, the family', items: [
      { q: 'What did the 1925 liquid-air accident actually do to the nickel target?', options: ['It melted the detector arc', 'It doubled the beam energy', 'It grew large single crystals by slow cooling', 'It broke the vacuum chamber for good', 'It repolished the glass window'], answer: 2, explain: 'The spill oxidized the target; slow cooling then annealed it into large crystals. The beam energy, the vacuum and the detector were untouched, and the original mirror-like surface had shown no spike.' },
      { q: 'At 54 V the de Broglie prediction for the wavelength is closest to which value?', options: ['1.649480 Å', '1.668954 Å', '1.848907 Å', '3.324918 Å', '0.91 Å'], answer: 1, explain: 'λ = 12.264260/√54 = 1.668954 Å. The 1.649480 Å value is the Bragg read — the tempting swap. The 1.848907 Å value belongs to 44 V, and 3.324918 Å is the Bohr-orbit wavelength from lesson 5.1.' },
      { q: 'Why does the 44 V curve show no peak anywhere on the arc?', options: ['The detector was misaligned that day', 'The crystal lost its orderly rows', 'λ = 1.848907 Å exceeds 2d = 1.82 Å, so sinφ > 1 has no solution', 'The beam was too weak to register', 'Second-order reflection took over'], answer: 2, explain: 'Below the 45.408 V onset the wavelength outruns the Bragg ceiling: sinφ = λ/2d = 1.016, impossible. The crystal kept its rows and second order is even further from solvable, so a flat curve is the honest expectation.' },
      { q: 'The Nobel year shared by Davisson and G. P. Thomson for electron diffraction is:', options: ['1925', '1927', '1930', '1932', '1937'], answer: 4, explain: '1937: Davisson for reflection off a single crystal, G. P. Thomson for transmission rings through foils. 1927 is the experiment year, 1930 the Stern helium year, and 1925 the accident year.' },
      { q: 'The identity linking the detector angle θ to the glancing angle φ reads:', options: ['θ = 180° − 2φ', 'θ = 90° − φ', 'θ = 2φ', 'θ = 180° − φ', 'θ = 45° + φ'], answer: 0, explain: 'The incident and reflected rays leave the rows at equal angles, so the three turns φ + φ + θ close a straight line: θ = 180° − 2φ. With φ = 65° this puts the peak at the measured 50°.' },
    ] },
    { kind: 'exercises', title: 'Practice set — 15 questions', sets: [
      { level: 'L1', questions: [
        { q: 'In one sentence of your own, what does the 50-degree spike prove about electrons?', solution: ['Sol. Take the claim first: the spike is a coherent Bragg peak.', 'Now, only waves reflecting off ordered rows pile up collected current at one angle.', 'So, a particle-only bounce spreads evenly and predicts no spike at all.', 'answer: electrons carry a wave of about 1.65 Å, and the nickel rows diffract it.'], answer: 'electrons carry a wave of about 1.65 Å, and the nickel rows diffract it' },
        { q: 'Why was the accidental crystal better than the original target for this experiment?', solution: ['Sol. Compare the two targets: a polycrystal against a single crystal.', 'Now, a polycrystal mixes millions of random tilts, so its Bragg angles wash each other out.', 'So, the slow-cooled single crystal presents one orderly set of rows instead.', 'answer: one orderly lattice gives sharp constructive angles instead of a washed-out blur.'], answer: 'one orderly lattice gives sharp constructive angles instead of a washed-out blur' },
      ] },
      { level: 'L2', questions: [
        { q: 'Exam-style (NEET pattern): The nickel planes have effective spacing 0.91 Å and the glancing angle is 65°. Compute the reflected wavelength.', solution: ['Sol. Write Bragg for first order: λ = 2d·sinφ.', 'Now, substitute the register values: λ = 2 × 0.91 × sin65°.', 'So, sin65° = 0.906308, so λ = 1.820 × 0.906308.', 'Now, multiply: λ = 1.649480 Å.', 'answer: λ = 1.649480 Å, the Bragg read against the 1.668954 Å prediction (gap 1.16%).'], answer: 'λ = 1.649480 Å', figures: [{ caption: 'The Bragg triangle for this solution: two rows spaced 0.91 Å, the ray at φ = 65°, and the 2d·sinφ path difference', svg: m5BSF1() }] },
        { q: 'A detector reads 50° from the beam. Using the detector-angle identity, what glancing angle are the rows working at?', solution: ['Sol. Write the identity: θ = 180° − 2φ.', 'Now, rearrange for the turn: 2φ = 180° − 50° = 130°.', 'So, φ = 65°, half of 130°.', 'answer: φ = 65°, the working glancing angle of the Davisson-Germer cut.'], answer: 'φ = 65°' },
        { q: 'Exam-style (board pattern): State the honest size of the gap between the de Broglie prediction at 54 V and the Bragg read, and give one reason it cannot be zero.', solution: ['Sol. Take the two register numbers: prediction 1.668954 Å, read 1.649480 Å.', 'Now, form the gap: |1.668954 − 1.649480| ÷ 1.668954 = 0.0116.', 'So, the gap is about 1.16 percent.', 'Now, it cannot be zero because d = 0.91 Å and the cut angle are roundings, and the inner potential refracts the ray a few degrees.', 'answer: about 1.16 percent; the roundings and the crystal\'s inner potential keep it above zero.'], answer: 'about 1.16 percent' },
      ] },
      { level: 'L3', questions: [
        { q: 'Compute the predicted wavelength at 59 V and check that a first-order Bragg solution exists.', solution: ['Sol. Apply the prediction law: λ = 12.264260/√59.', 'Now, √59 = 7.681146, so λ = 1.596671 Å.', 'So, check the ceiling: 1.596671 < 2d = 1.82, so sinφ = 0.8771 ≤ 1.', 'answer: λ = 1.596671 Å with sinφ = 0.8771 — a solution exists, so the peak appears.'], answer: 'λ = 1.596671 Å with sinφ = 0.8771' },
        { q: 'Exam-style (JEE Main pattern): Find the onset voltage below which the first-order peak cannot exist, using 2d = 1.82 Å.', solution: ['Sol. Set the limiting condition: λ = 2d = 1.82 Å.', 'Now, write the prediction law at the limit: 12.264260/√V = 1.82.', 'So, √V = 12.264260/1.82 = 6.738604.', 'Now, square it: V = 45.408 volts.', 'So, below this voltage sinφ = λ/2d > 1 and no angle can work.', 'answer: the onset is 45.408 V; 44 V sits below it, which is why its curve is flat.'], answer: 'the onset is 45.408 V', figures: [{ caption: 'The onset for this solution: the prediction hyperbola crossing the 2d = 1.82 Å ceiling at 45.408 V', svg: m5BSF2() }] },
        { q: 'Show that second-order reflection is impossible at 54 V.', solution: ['Sol. Second order needs sinφ₂ = nλ/2d with n = 2, that is sinφ₂ = λ/d.', 'Now, evaluate: λ/d = 1.668954/0.91 = 1.833887.', 'So, sinφ₂ = 1.833887 > 1, which no angle can deliver.', 'answer: sinφ₂ = 1.833887 exceeds 1, so no second-order peak exists at 54 V.'], answer: 'no second-order peak exists at 54 V' },
      ] },
      { level: 'L4', questions: [
        { q: 'The voltage is raised from 54 V to 64 V. Does the peak walk toward smaller or larger detector angles? Support the claim with both wavelengths.', solution: ['Sol. Take the two predictions: λ(54) = 1.668954 Å and λ(64) = 12.264260/8 = 1.533032 Å.', 'Now, the smaller wavelength gives the smaller sine: 1.533032/1.82 = 0.8423 against 0.9169.', 'So, φ drops from 66.49° to asin(0.8423) = 57.42°.', 'Now, run the identity: the detector angle 180° − 2φ rises from about 47° to about 65°.', 'So, the peak walks outward, to larger detector angles.', 'answer: outward — larger detector angles as V grows, because λ shrinks and φ drops with it.'], answer: 'outward, to larger detector angles' },
        { q: 'Exam-style (NEET pattern): An electron microscope runs at 100 kV. Give the honest relativistic wavelength and compare it with the naive read.', solution: ['Sol. Naive read first: λ = 12.264260/√100000 = 3.878299 pm.', 'Now, at 100 keV the electron is relativistic: pc = √(K² + 2K·mc²) = √(100² + 2×100×510.999) keV = 334.957 keV.', 'So, λ = hc/pc = 1239.841984 ÷ 334957 nm = 3.70144 pm.', 'Now, compare: 3.70144 pm against 3.878299 pm, about five percent shorter.', 'answer: λ = 3.70144 pm relativistic, against 3.878299 pm naive.'], answer: 'λ = 3.70144 pm relativistic' },
        { q: 'Convert the microscope design wavelength 3.70144 pm into a fraction of the optical diffraction limit 250 nm, and state the resolution message.', solution: ['Sol. Put both on one scale: λ = 3.70144 pm = 0.00370144 nm.', 'Now, divide: 250 ÷ 0.00370144 = 67548.', 'So, the electron wavelength is about 67500 times smaller than the optical limit.', 'Now, real lenses cap the practical gain near 0.1 nm, about 2500 times better than optics.', 'answer: the wavelength ratio is about 67500; the practical resolution gain is about 2500×.'], answer: 'wavelength ratio about 67500; practical gain about 2500×' },
      ] },
      { level: 'L5', questions: [
        { q: 'Exam-style (JEE Main pattern): An optical microscope resolves about 250 nm and an electron microscope about 0.1 nm. Price the ratio and explain where the extra headroom went.', solution: ['Sol. Write the practical ratio: 250 ÷ 0.1 = 2500.', 'Now, the wavelength itself would allow about 67500×, since λ = 3.70144 pm.', 'So, the gap between 2500 and 67500 is lens error, not wavelength.', 'Now, electron lenses are weak and aberrated, so the instrument stalls near 0.1 nm.', 'answer: about 2500× in practice; the rest of the headroom is lost to lens imperfections.'], answer: 'about 2500× in practice', figures: [{ caption: 'The resolution ladder for this solution: the optical limit beside the electron-microscope reach', svg: m5BSF3() }] },
        { q: 'Thermal neutrons at 300 K carry λ = 1.778856 Å. Why is that size so useful for crystallography?', solution: ['Sol. Compare with a lattice: atomic row spacings sit near 1 to 2 Å.', 'Now, diffraction is sharp exactly when λ ≈ d, which is the neutron case here.', 'So, the neutron wave wraps the lattice cleanly and yields strong Bragg patterns.', 'answer: λ = 1.778856 Å matches lattice spacings, so neutrons diffract sharply and map crystal structures.'], answer: 'λ = 1.778856 Å matches lattice spacings' },
      ] },
      { level: 'L6', questions: [
        { q: 'Derive the detector-angle identity 180° − 2φ from the mirror rule at the rows.', solution: ['Sol. Draw the V: the beam descends to the rows and reflects at equal angles φ.', 'Now, the incident direction, the rows, and the outgoing direction form the turns of one triangle.', 'So, walking from the incoming ray to the outgoing ray turns through φ, then φ, then θ.', 'Now, a straight line of directions totals 180°, so φ + φ + θ = 180°.', 'So, θ = 180° − 2φ, which is the identity the apparatus uses.', 'answer: the identity follows from equal mirror angles closing a straight line of directions.'], answer: 'θ = 180° − 2φ' },
        { q: 'Explain why the liquid-air accident sharpened the beam pattern, in terms of tilts and wash-out.', solution: ['Sol. Before the accident the target was a polycrystal with millions of random tilts.', 'Now, each tilt would place its Bragg peak at a different detector angle.', 'So, the observed pattern averages over tilts and lands nearly flat.', 'Now, slow cooling grew large grains until one tilt dominated the surface region.', 'So, the average collapsed to one sharp spike at 50°.', 'answer: the accident replaced a wash-out of many tilts with one ordered lattice, and averaging gave way to a spike.'], answer: 'one ordered lattice instead of a wash-out of many tilts' },
      ] },
    ] },
  ],
}

/* solution-figure builders (compact, palette-only, halo'd) */
function m5BSF1(): string {
  let s = `<svg viewBox="0 0 320 190" role="img" aria-label="Solution diagram: the Bragg triangle with rows spaced 0.91 angstrom and the ray at sixty-five degrees" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="320" height="190" fill="${m5Bpal.paper}"/>`
  s += `<line x1="40" y1="70" x2="280" y2="70" stroke="${m5Bpal.greenInk}" stroke-width="2.2"/>`
  s += `<line x1="40" y1="130" x2="280" y2="130" stroke="${m5Bpal.greenInk}" stroke-width="2.2"/>`
  s += m5Btxt(290, 104, 11, m5Bpal.ink, '0.91 Å', 'start')
  s += `<line x1="70" y1="170" x2="160" y2="70" stroke="${m5Bpal.tealInk}" stroke-width="2.2"/>`
  s += `<line x1="160" y1="70" x2="250" y2="170" stroke="${m5Bpal.tealInk}" stroke-width="2.2"/>`
  s += `<path d="M 200 70 A 40 40 0 0 1 177 106" fill="none" stroke="${m5Bpal.amber}" stroke-width="1.8"/>`
  s += m5Btxt(212, 62, 12, m5Bpal.ink, 'φ = 65°', 'start')
  s += m5Btxt(160, 44, 12, m5Bpal.red, 'path difference 2d sinφ')
  s += `</svg>`
  return s
}
function m5BSF2(): string {
  let s = `<svg viewBox="0 0 320 190" role="img" aria-label="Solution diagram: the prediction hyperbola crossing the 2d ceiling at 45.408 volts" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="320" height="190" fill="${m5Bpal.paper}"/>`
  s += `<line x1="36" y1="156" x2="300" y2="156" stroke="${m5Bpal.ink}" stroke-width="1.8"/>`
  s += `<line x1="36" y1="156" x2="36" y2="24" stroke="${m5Bpal.ink}" stroke-width="1.8"/>`
  const xOn = 36 + (45.408 / 70) * 264
  s += `<rect x="36" y="24" width="${(xOn - 36).toFixed(1)}" height="132" fill="${m5Bpal.panel}" opacity="0.8"/>`
  const pts: string[] = []
  for (let v = 40; v <= 68; v += 4) {
    const lam = 12.26426 / Math.sqrt(v)
    pts.push(`${(36 + (v / 70) * 264).toFixed(1)} ${(156 - lam * 34).toFixed(1)}`)
  }
  s += `<polyline points="${pts.join(' ')}" fill="none" stroke="${m5Bpal.orange}" stroke-width="2.4"/>`
  s += `<line x1="36" y1="${(156 - 1.82 * 34).toFixed(1)}" x2="300" y2="${(156 - 1.82 * 34).toFixed(1)}" stroke="${m5Bpal.greenInk}" stroke-width="1.6" stroke-dasharray="5 4"/>`
  s += m5Btxt(296, 156 - 1.82 * 34 - 8, 11, m5Bpal.greenInk, '2d = 1.82 Å', 'end')
  s += `<circle cx="${xOn.toFixed(1)}" cy="${(156 - 1.82 * 34).toFixed(1)}" r="4" fill="${m5Bpal.red}"/>`
  s += m5Btxt(xOn + 4, 156 - 1.82 * 34 + 22, 11, m5Bpal.red, 'onset 45.408 V', 'start')
  s += `</svg>`
  return s
}
function m5BSF3(): string {
  let s = `<svg viewBox="0 0 320 190" role="img" aria-label="Solution diagram: the resolution ladder from 250 nanometres to 0.1 nanometres" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="320" height="190" fill="${m5Bpal.paper}"/>`
  s += `<rect x="50" y="60" width="220" height="26" fill="${m5Bpal.teal}" opacity="0.85"/>`
  s += m5Btxt(160, 78, 12, m5Bpal.white, 'optical limit: 250 nm')
  s += `<rect x="50" y="110" width="4" height="26" fill="${m5Bpal.orange}"/>`
  s += m5Btxt(70, 128, 12, m5Bpal.ink, 'electron microscope: 0.1 nm', 'start')
  s += m5Btxt(160, 165, 12, m5Bpal.greenInk, 'practical gain: about 2500×')
  s += `</svg>`
  return s
}

export { lessonMod5B }
