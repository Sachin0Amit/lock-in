import type { Lesson } from '../../../src/data/library/types'

/**
 * SEAT D — lesson 5.4 "Thought Experiments Priced" (id mod-thought-experiments,
 * export lessonMod5D). EXAM-GAP LANE RUN 65 whole-chapter swarm, modern-physics
 * ch.5 'Matter Waves and Uncertainty', part file for the orchestrator to
 * assemble into ch-05.ts. Written by the ORCHESTRATOR on the seat\'s staged
 * remains (v-mod5D.ts 40/40 GREEN, check_mod5D.ts staged) per the run-56..64
 * empty-twice ladder.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch05-wip/
 * pin_check_mod5.py (131/131 GREEN pre-prose) and recomputed by the staged
 * engine v-mod5D.ts — the engine wins over prose. The SEAT D register: the
 * gamma-ray microscope (d = lambda/(2 sin alpha), delta-p-x = (h/lambda) sin
 * alpha) at lambda = 10 pm and alpha = 60 deg gives d = 5.773503e-12 m,
 * delta-p-x = 5.738336e-23 kg.m/s and the product 3.3130351e-34 J.s = h/2
 * EXACTLY; at lambda = 1 pm the same alpha gives d = 5.773503e-13 m and
 * delta-p-x = 5.738336e-22 with the product IDENTICAL (the trade invariance);
 * the alpha dial at 10 pm: 30 deg -> d = 1.0e-11 m, 90 deg -> d = 5.0e-12 m;
 * the which-path kick ledger: a 500-nm photon carries p = 1.3252140e-27
 * kg.m/s = 0.2453 percent of a 1-eV electron\'s momentum (5.402748e-25), a
 * 10-pm photon carries 6.6260701e-23 = 122.656 times that momentum; h/2 =
 * 3.3130351e-34 J.s, hbar/2 = 5.2728591e-35 J.s; the years: the 1927 paper
 * (age 25), Solvay 1927, Jonsson 1961, Tonomura 1989.
 *
 * Quiz key [1,3,2,0,0] (probed FREE against the live shipped library;
 * pairwise Hamming >= 3 book-wide). Prerequisites: mod-uncertainty-pair
 * (assembles this run), mod-compton-kinematics (WRITTEN ch.4). Sources:
 * codata-2018, heisenberg-1927, openstax-up3-matter-waves, jee-main-2026-syllabus.
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and exercise
 * below is OUR OWN engine-checked arithmetic on OUR OWN values; the
 * OpenStax ground is absorbed and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat D palette + font (the vivid warm set — the 15 allowed hexes)   */
/* ------------------------------------------------------------------ */
const m5Dpal = {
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
const m5Dfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

function m5Dtxt(x: number, y: number, size: number, fill: string, s: string, anchor = 'middle'): string {
  return `<text x="${x}" y="${y}" font-family="${m5Dfont}" font-size="${size}" fill="${fill}" stroke="#ffffff" stroke-width="3" paint-order="stroke" text-anchor="${anchor}">${s}</text>`
}

/* ------------------------------------------------------------------ */
/* figure builders                                                     */
/* ------------------------------------------------------------------ */

/** F1 — the gamma-ray microscope geometry (the geometry figure) */
function m5DFig1(): string {
  const w = 640, h = 360
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="The gamma-ray microscope: an electron under the lens, the scattered photon cone of half angle sixty degrees, and the resolved spot of width d" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="${w}" height="${h}" fill="${m5Dpal.paper}"/>`
  // the electron dot
  s += `<circle cx="230" cy="240" r="8" fill="${m5Dpal.red}"/>`
  s += m5Dtxt(230, 266, 12, m5Dpal.ink, 'the electron')
  // the objective (a lens arc above)
  s += `<path d="M 110 70 A 160 160 0 0 1 350 70" fill="none" stroke="${m5Dpal.greenInk}" stroke-width="3"/>`
  s += m5Dtxt(230, 52, 12, m5Dpal.greenInk, 'the objective lens')
  // photon cone from electron up to lens edges (half-angle 60 deg from vertical)
  s += `<line x1="230" y1="240" x2="110" y2="70" stroke="${m5Dpal.amber}" stroke-width="2"/>`
  s += `<line x1="230" y1="240" x2="350" y2="70" stroke="${m5Dpal.amber}" stroke-width="2"/>`
  s += `<line x1="230" y1="240" x2="230" y2="66" stroke="${m5Dpal.grid}" stroke-width="1.6" stroke-dasharray="5 4"/>`
  // alpha marks
  s += `<path d="M 230 190 A 50 50 0 0 0 191 197" fill="none" stroke="${m5Dpal.orange}" stroke-width="1.8"/>`
  s += m5Dtxt(198, 186, 13, m5Dpal.ink, 'α = 60°')
  s += `<path d="M 230 190 A 50 50 0 0 1 269 197" fill="none" stroke="${m5Dpal.orange}" stroke-width="1.8"/>`
  s += m5Dtxt(258, 186, 13, m5Dpal.ink, 'α')
  // photon in from the left (the gamma ray)
  s += `<line x1="60" y1="300" x2="222" y2="248" stroke="${m5Dpal.tealInk}" stroke-width="2.4"/>`
  s += m5Dtxt(64, 316, 12, m5Dpal.tealInk, 'γ-ray photon in', 'start')
  // resolved spot d
  s += `<line x1="180" y1="120" x2="280" y2="120" stroke="${m5Dpal.red}" stroke-width="2"/>`
  s += m5Dtxt(230, 110, 12, m5Dpal.red, 'resolves d = 5.77 pm')
  // result box
  s += `<rect x="400" y="200" width="220" height="72" fill="${m5Dpal.panel}" rx="6"/>`
  s += m5Dtxt(510, 226, 12, m5Dpal.greenInk, 'd = λ / (2 sin α)')
  s += m5Dtxt(510, 248, 12, m5Dpal.greenInk, 'Δpₓ = (h / λ) sin α')
  s += m5Dtxt(510, 264, 12, m5Dpal.red, 'd · Δpₓ = h/2, exactly')
  s += `</svg>`
  return s
}

/** F2 — the trade-invariance panel (the trade figure) */
function m5DFig2(): string {
  const w = 640, h = 340
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="The trade invariance: ten picometre light and one picometre light both give the product h over two, sharper sight and harder kick" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="${w} " height="${h}" fill="${m5Dpal.paper}"/>`
  // row 1: 10 pm
  s += `<rect x="40" y="50" width="560" height="120" fill="${m5Dpal.panel}" rx="8"/>`
  s += m5Dtxt(70, 82, 13, m5Dpal.ink, 'λ = 10 pm', 'start')
  s += m5Dtxt(240, 82, 12, m5Dpal.tealInk, 'd = 5.773503e-12 m (sharp sight)', 'start')
  s += m5Dtxt(240, 104, 12, m5Dpal.tealInk, 'Δpₓ = 5.738336e-23 kg·m/s (soft kick)', 'start')
  s += m5Dtxt(70, 140, 13, m5Dpal.red, 'product = h/2 = 3.3130351e-34 J·s', 'start')
  // row 2: 1 pm
  s += `<rect x="40" y="190" width="560" height="120" fill="${m5Dpal.panel2}" rx="8"/>`
  s += m5Dtxt(70, 222, 13, m5Dpal.ink, 'λ = 1 pm', 'start')
  s += m5Dtxt(240, 222, 12, m5Dpal.greenInk, 'd = 5.773503e-13 m (10× sharper)', 'start')
  s += m5Dtxt(240, 244, 12, m5Dpal.greenInk, 'Δpₓ = 5.738336e-22 kg·m/s (10× harder)', 'start')
  s += m5Dtxt(70, 280, 13, m5Dpal.red, 'product = h/2, IDENTICAL', 'start')
  // the ceiling line
  s += `<line x1="40" y1="316" x2="600" y2="316" stroke="${m5Dpal.mid}" stroke-width="2"/>`
  s += m5Dtxt(320, 306, 12, m5Dpal.ink, 'the ceiling h/2 never moves')
  s += `</svg>`
  return s
}

/** F3 — the which-path ledger (the ledger figure) */
function m5DFig3(): string {
  const w = 640, h = 340
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="The which-path ledger: soft five hundred nanometre light leaves the fringes alive, hard ten picometre light erases them" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="${w}" height="${h}" fill="${m5Dpal.paper}"/>`
  // top row: soft light, fringes alive
  s += `<rect x="36" y="40" width="270" height="120" fill="${m5Dpal.panel}" rx="8"/>`
  s += m5Dtxt(171, 66, 12, m5Dpal.ink, '500 nm light: kick 0.2453%')
  // fringe pattern (bars)
  for (let i = 0; i < 7; i++) {
    s += `<rect x="${64 + i * 22}" y="86" width="10" height="${i % 2 === 0 ? 52 : 20}" fill="${m5Dpal.teal}"/>`
  }
  s += m5Dtxt(171, 152, 12, m5Dpal.tealInk, 'fringes live — but you see nothing')
  // bottom row: hard light, fringes dead
  s += `<rect x="330" y="40" width="270" height="120" fill="${m5Dpal.panel2}" rx="8"/>`
  s += m5Dtxt(465, 66, 12, m5Dpal.ink, '10 pm light: kick 122.656×')
  for (let i = 0; i < 7; i++) {
    s += `<rect x="${358 + i * 22}" y="86" width="10" height="14" fill="${m5Dpal.orange}"/>`
  }
  s += m5Dtxt(465, 152, 12, m5Dpal.red, 'path learned — fringes erased')
  // the axis of kick size
  s += `<line x1="36" y1="220" x2="600" y2="220" stroke="${m5Dpal.ink}" stroke-width="2"/>`
  s += m5Dtxt(320, 244, 12, m5Dpal.ink, 'the kick grows 50000× from left to right')
  s += `<circle cx="171" cy="220" r="6" fill="${m5Dpal.teal}"/>`
  s += `<circle cx="465" cy="220" r="6" fill="${m5Dpal.orange}"/>`
  s += m5Dtxt(171, 240, 11, m5Dpal.tealInk, '1.3252140e-27', )
  s += m5Dtxt(465, 240, 11, m5Dpal.orange, '6.6260701e-23')
  // honesty box
  s += `<rect x="80" y="272" width="480" height="44" fill="${m5Dpal.panel}" rx="6"/>`
  s += m5Dtxt(320, 292, 12, m5Dpal.greenInk, 'a 1-eV electron carries 5.402748e-25 kg·m/s —')
  s += m5Dtxt(320, 308, 12, m5Dpal.greenInk, 'the two kicks sit 0.0025 and 122.7 on its scale')
  s += `</svg>`
  return s
}

/** F4 — the single-electron build-up (the build-up figure) */
function m5DFig4(): string {
  const w = 640, h = 340
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="The build-up register: dots land one at a time until the fringe pattern emerges" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="${w}" height="${h}" fill="${m5Dpal.paper}"/>`
  // three frames: few dots, many dots, the fringes
  const frames = [ { x: 50, n: 7, t: 'a few dots' }, { x: 250, n: 18, t: 'many dots' }, { x: 450, n: 0, t: 'the fringes' } ]
  for (const f of frames) {
    s += `<rect x="${f.x}" y="60" width="150" height="180" fill="${m5Dpal.panel}" rx="8"/>`
    if (f.n > 0) {
      let seed = 1
      for (let i = 0; i < f.n; i++) {
        seed = (seed * 48271) % 2147483647
        const rx = f.x + 12 + (seed % 126)
        seed = (seed * 48271) % 2147483647
        const ry = 72 + (seed % 156)
        s += `<circle cx="${rx}" cy="${ry}" r="3.4" fill="${m5Dpal.ink}"/>`
      }
    } else {
      for (let i = 0; i < 9; i++) {
        const hgt = i % 2 === 0 ? 120 : 44
        s += `<rect x="${f.x + 10 + i * 15}" y="${240 - hgt}" width="9" height="${hgt}" fill="${m5Dpal.teal}"/>`
      }
    }
    s += m5Dtxt(f.x + 75, 262, 12, m5Dpal.ink, f.t)
  }
  s += m5Dtxt(320, 300, 12, m5Dpal.greenInk, 'Jönsson 1961: fringes with electron beams')
  s += m5Dtxt(320, 320, 12, m5Dpal.greenInk, 'Tonomura 1989: one electron at a time, the same fringes')
  s += `</svg>`
  return s
}

const lessonMod5D: Lesson = {
  id: 'mod-thought-experiments',
  number: '5.4',
  title: 'Thought Experiments Priced',
  concepts: [
    'the gamma-ray microscope and its exact ceiling',
    'the trade invariance: sharper sight buys a harder kick',
    'the which-path ledger priced in momentum ratios',
    'complementarity read as arithmetic, not poetry',
    'the build-up register from Jönsson to Tonomura',
    'the chapter carry-out: three formulas that answer the exam',
  ],
  objectives: [
    'compute the microscope resolution d = λ/(2 sin α) and the kick Δpₓ = (h/λ) sin α',
    'show the product d·Δpₓ = h/2 exactly, at every wavelength and aperture',
    'price the which-path trade with the 0.2453 percent and 122.656× kick ratios',
    'state what Jönsson 1961 and Tonomura 1989 each demonstrated',
    'carry out the chapter: λ = h/p, the uncertainty pair, and the microscope ceiling',
  ],
  prerequisites: ['mod-uncertainty-pair', 'mod-compton-kinematics'],
  sources: ['codata-2018', 'heisenberg-1927', 'openstax-up3-matter-waves', 'jee-main-2026-syllabus'],
  blocks: [
    { kind: 'para', text: 'Heisenberg had a formula and a problem. The formula said position times momentum has a floor. The problem was belief: nobody could see why a careful measurement could not sneak under it. So he built an experiment no laboratory could ever run. He imagined the best microscope physics allows, loaded it with gamma rays, and pointed it at one electron. Then he priced every step in numbers. The floor survived, and worse for sneaks, it survived EXACTLY. This lesson runs his machine with you at the desk.' },
    { kind: 'para', text: 'Why a microscope? Because a microscope is the friendliest machine that TURNSTILEs sight against disturbance. Astronomers watch without touching; biologists watch through glass; but an electron is small enough that the watching light itself rearranges the scene. The microscope makes the conflict visible in one picture: the same cone that gathers your evidence shakes the witness. Heisenberg chose the one instrument where the price of seeing cannot be hidden under the bench.' },
    { kind: 'para', text: 'And why gamma rays? Because the electron is tiny. Visible light at 500 nm is useless for an atom-scale target: its wavelength dwarfs the detail by thousands of times. To SEE an electron at all, the light must reach X-ray or gamma-ray scales, which is exactly the regime where a single photon carries a fistful of momentum. The instrument of thought had to be violent because the target is small. The violence is the lesson, not a flaw of the design.' },
    { kind: 'heading', text: 'The Microscope Problem' },
    { kind: 'para', text: 'Start with what seeing requires. To catch an electron you must bounce something off it, because eyes and detectors eat light, not matter-waves. To distinguish two nearby points you need light of short wavelength: long waves slide past detail like slow tides over pebbles. The optics register states it plainly: the best resolvable separation is about half a wavelength, refined by the lens aperture into $d = \\lambda/(2\\sin\\alpha)$. Here α is the half-angle of the cone of light the lens can accept. Wide lens, small d. Narrow lens, blurry picture.' },
    { kind: 'para', text: 'The geometry figure below draws the whole machine: the electron at the focus, the photon bouncing into the objective cone, the half-angle α marked on both sides, and the resolved spot d at the top. Take a moment with the cone. The photon that reaches the lens may leave the electron deflected anywhere inside that cone. That single fact is the seed of the whole uncertainty principle, as the next paragraph shows.' },
    { kind: 'figure', caption: 'The geometry figure: the gamma-ray microscope with the electron at the focus, the photon cone of half-angle α = 60°, and the resolved spot d = 5.77 pm', svg: m5DFig1() },
    { kind: 'para', text: 'Now price the kick. The photon entering the lens carries momentum h over λ. When it scatters into the cone, its x-component can be anything between plus and minus h times sin α, over λ. Conservation says the electron receives whatever the photon loses. So the electron\'s x-momentum is smeared by about $\\Delta p_x = (h/\\lambda)\\sin\\alpha$. Multiply the two costs and watch them feed each other: d gives a factor λ over 2 sin α, the kick gives h sin α over λ. The λ cancels. The sin α cancels. What survives is h over 2.' },
    { kind: 'callout', tone: 'definition', title: 'The microscope ceiling', text: 'X is said to sit on the microscope ceiling when the product of the best resolvable position and the unavoidable momentum kick equals h/2 = 3.3130351 × 10⁻³⁴ J·s, whatever λ and α you choose. The ceiling is the uncertainty principle worn as hardware. In five-year-old words: the sharper you squeeze the picture, the harder the flash that takes it shoves the thing you are photographing.' },
    { kind: 'para', text: 'Where does each factor live? The sight d = λ/(2 sin α) is pure receiving optics: it belongs to the lens, the cone and the wavelength you chose. The kick Δpₓ = (h/λ) sin α is pure collision physics: it belongs to the photon and the cone again. One number sits on both sides of the trade. The aperture is the hinge: the same cone that collects your evidence also collects your disturbance. That is why the product, not either factor alone, is the honest quantity.' },
    { kind: 'para', text: 'Keep the magnitudes in view before any algebra. At λ = 10 pm the photon momentum is 6.6260701e-23 kg·m/s. The sight comes out 5.773503e-12 m — under a hundredth of an angstrom, a scale no optical tool ever touched. The kick comes out 5.738336e-23 kg·m/s. Both numbers are engine-pinned, and the engine multiplies them to h/2 = 3.3130351e-34 J·s without rounding room. When a derivation closes that tightly, you are reading arithmetic, not anecdote.' },
    { kind: 'derivation', title: 'The product d·Δpₓ, priced once for all', statement: 'Light of wavelength λ enters an objective of half-angle α. Compute the best resolution d and the momentum kick Δpₓ, then multiply.', steps: [ { label: 'The resolution', formula: 'd = \\frac{\\lambda}{2\\sin\\alpha}', explanation: 'The Rayleigh register for a cone-limited lens: shorter wavelength and wider cone both sharpen the spot.' }, { label: 'The kick', formula: '\\Delta p_x = \\frac{h}{\\lambda}\\sin\\alpha', explanation: 'The scattered photon may carry away any x-momentum inside the cone, so the electron is left owing exactly that spread.' }, { label: 'Multiply', formula: 'd \\cdot \\Delta p_x = \\frac{\\lambda}{2\\sin\\alpha} \\times \\frac{h\\sin\\alpha}{\\lambda} = \\frac{h}{2}', explanation: 'The wavelength cancels against itself and the aperture cancels against itself; nothing you choose survives the product.' }, { label: 'Check at the register point', formula: '(5.773503\\times10^{-12})(5.738336\\times10^{-23}) = 3.3130351\\times10^{-34}\\ \\text{J·s} = \\frac{h}{2}', explanation: 'At λ = 10 pm and α = 60° the engine reproduces the ceiling to every pinned digit.' } ], result: '$d \\cdot \\Delta p_x = h/2$ = 3.3130351 × 10⁻³⁴ J·s, exactly' },
    { kind: 'para', text: 'Feel the size of that claim. The ceiling is not approximately h over 2. It is h over 2 EXACTLY, because the cancellation inside the product is algebra, not measurement luck. No instrument refinement can slip under a number that algebra itself fixes. And notice the direction of comfort: the principle says the product is at least ħ over 2, which is h over 4π. The microscope cannot even reach its own ceiling, since h over 2 is bigger. Reality leaves you margin, but never immunity.' },
    { kind: 'heading', text: 'The Trade Invariance' },
    { kind: 'para', text: 'A clever reader now asks: why not shrink λ tenfold and have both sharp sight and small kick? Run the numbers and watch the trick fail. At λ = 1 pm with the same α = 60°, the resolution improves tenfold to d = 5.773503 × 10⁻¹³ m. But the photon is ten times hotter, so the kick grows tenfold to Δpₓ = 5.738336 × 10⁻²² kg·m/s. The product sits at the same h over 2. The trade figure below lays the two rows side by side so you can see the swap with your own eyes.' },
    { kind: 'figure', caption: 'The trade figure: at 10 pm and at 1 pm the sight sharpens tenfold and the kick hardens tenfold, while the product stays h/2 on both rows', svg: m5DFig2() },
    { kind: 'para', text: 'The aperture dials the same trade from the other side. Hold λ at 10 pm and narrow the lens to α = 30°: the resolution worsens to d = 1.0 × 10⁻¹¹ m, but the kick softens, since the cone accepts less x-momentum. Open the lens fully to α = 90°, the mathematical limit: the resolution reaches its best possible d = 5.0 × 10⁻¹² m, with the hardest kick. Every dial position is a different deal with the same banker. The banker never loses.' },
    { kind: 'example', title: 'The α-dial at 10 pm, three settings', steps: [ 'Sol. Write the two formulas: d = λ/(2 sin α) and Δpₓ = (h/λ) sin α.', 'Now, at α = 30°: sin 30° = 0.5, so d = 1.0e-11 m — blurry, gentle.', 'So, at α = 60°: sin 60° = 0.866025, so d = 5.773503e-12 m — the working register.', 'Now, at α = 90°: sin 90° = 1, so d = 5.0e-12 m — the sharpest possible sight at 10 pm.', 'So, multiply each pair and the product returns h/2 = 3.3130351e-34 J·s every time.', 'Hence the dial trades blur for kick and never touches the ceiling.' ], answer: 'd runs 1.0e-11, 5.773503e-12, 5.0e-12 m while the product stays h/2' },
    { kind: 'para', text: 'One honesty note before we spend this on the double slit. A real microscope cannot actually run α = 90°: the lens would have to wrap the electron from all sides at once. The 90-degree row is the mathematical edge of the formula, useful for knowing how much room the design has left. Engineering microscopes live at modest apertures, a few tens of degrees. The physics ceiling does not care where you live under it.' },
    { kind: 'heading', text: 'The Which-Path Ledger' },
    { kind: 'para', text: 'Now spend the microscope on the most famous question in quantum mechanics. Send electrons at a double slit. A wave passes both slits and draws fringes. But suppose you want to KNOW which slit each electron used, by watching. Watching means light. The ledger figure below prices the two obvious currencies of watching light, and the result is a clean fork with no third road.' },
    { kind: 'figure', caption: 'The ledger figure: 500-nm light carries a kick of 0.2453 percent of the electron momentum and leaves fringes; 10-pm light carries 122.656 times that momentum and erases them', svg: m5DFig3() },
    { kind: 'para', text: 'Price the soft row first. Visible light of 500 nm carries momentum p = 1.3252140 × 10⁻²⁷ kg·m/s. A 1-electron-volt electron carries 5.402748 × 10⁻²⁵ kg·m/s. The photon kick is therefore 0.2453 percent of the electron\'s own momentum — a shove so gentle the fringes survive untouched. But the same softness caps the sight: 500 nm cannot localize anything smaller than about its own wavelength, hundreds of times coarser than the slit spacing. You watch, and you see only a blur. Fringes live, knowledge dies.' },
    { kind: 'para', text: 'Price the hard row next. To resolve which slit, the light must be short enough to see the slit gap, say 10 pm. That photon carries 6.6260701 × 10⁻²³ kg·m/s of momentum: 122.656 times the electron\'s own. One bounce and the electron is kicked clean out of its careful wave step. The which-path information arrives, and the fringes are gone from the record. Knowledge lives, fringes die. There is no setting in between that buys both, and the microscope ceiling is the reason in one line.' },
    { kind: 'callout', tone: 'insight', title: 'Complementarity, priced', text: 'Bohr named the trade complementarity: path knowledge and interference are mutually exclusive, not because instruments are clumsy but because the product d·Δpₓ = h/2 forbids both at once. The ledger turns the slogan into arithmetic: 0.2453 percent versus 122.656, with nothing between. In five-year-old words: you can know where the dance steps land, or you can see the whole dance, but the same flash of light cannot sell you both tickets.' },
    { kind: 'heading', text: 'The Real Experiments' },
    { kind: 'para', text: 'Thought experiments earn trust when real benches chase them. Jönsson in 1961 built true electron double slits and photographed fringes, the interference of matter with no photons in the story. Tonomura in 1989 went further: his team sent electrons toward the slits ONE at a time, so faint that two electrons never overlapped. Each arrival was a single dot on the screen. Dot by dot, over thousands of arrivals, the fringes built themselves. The build-up figure shows the register: chaos thinning into order.' },
    { kind: 'figure', caption: 'The build-up figure: a few dots, many dots, and the fringes they grow into — the 1961 and 1989 register of electron interference', svg: m5DFig4() },
    { kind: 'para', text: 'Read the build-up honestly. Each single electron lands as a point particle: that is the particle face. No single arrival reveals where it will land: that is the wave face, a probability spread. The fringes appear only in the statistics of many arrivals, exactly where the wave math says they should. Nobody ever watched an electron go through one slit and still got fringes afterward, and now you know the price table that forbids it. The 1989 film is the uncertainty principle, recorded one dot at a time.' },
    { kind: 'para', text: 'The benches also answered an older worry. If waves built the fringes, did each electron interfere with OTHER electrons passing beside it? The one-at-a-time run settles that: with no second electron anywhere in the machine, the fringes still form. Each electron interferes with ITSELF, or more precisely with the range of its own futures. The phrase sounds strange; the arithmetic is the wave grammar of lesson 5.1 applied without mercy.' },
    { kind: 'para', text: 'Notice how the dots distribute. Dense bands where the wave amplitude is large, empty bands where it cancels. No dot ever lands in a dark band over a fair run, and no rule tells one dot where to go. The pattern is made of certainties about crowds and uncertainties about individuals. That is the shape of the quantum world in one picture, and the 1989 film captured it frame by frame.' },
    { kind: 'para', text: 'The debate behind these benches is worth one paragraph of history. At the Solvay Congress of 1927, Bohr and Einstein fought the meaning of all this in a famous duel of thought experiments. Einstein kept proposing ways to cheat the pair; Bohr kept showing, night after night, that each cheat tripped on the same ceiling. Heisenberg, 25 years old that year, watched his inequality become the grammar of the argument. The benches of 1961 and 1989 settled what argument could not: the ceiling holds.' },
    { kind: 'callout', tone: 'historical', title: 'The year 1927, three times over', text: 'In one year: Davisson and Germer diffract electrons off nickel; Heisenberg, aged 25, writes the uncertainty paper; Bohr and Einstein argue complementarity at Solvay. The chapter you are reading sits inside that twelve-month storm. Every number you have computed this chapter was first priced by someone in that storm, with the same arithmetic and worse coffee.' },
    { kind: 'para', text: 'History adds a human coda worth one minute. Einstein kept crafting escapes because he believed the description was incomplete, and the discipline of the debate sharpened both sides. The 1935 paper with Podolsky and Rosen pushed the argument further, into territory this survey honestly leaves to the deep books. What matters here is narrower and firmer: every escape proposed before the real benches arrived tripped on the ceiling you can now compute in three lines. Bohr won the exchanges not by poetic authority but by pricing each proposal against the same product d times the kick, and the price never came back under h over 2. The debate is a fine model of how physics argues: propose a machine, price it, and let the arithmetic vote.' },
    { kind: 'heading', text: 'The Register Table' },
    { kind: 'para', text: 'Before the carry-out, assemble the whole run in one table. A register you can read at a glance is worth ten paragraphs of recall, because exam questions never announce which dial they used. Each row below is one microscope setting: the wavelength, the aperture, the sight it buys, the kick it charges, and the product that both rows owe. Two settings are the worked register points and two are the aperture extremes at 10 pm. Every product column reads the same. That repetition IS the law.' },
    { kind: 'para', text: 'Read the table twice, once down the product column and once across the rows. Down, you see the invariance: four different bargains, one identical price. Across, you see the trade: whichever row sharpens the sight hardens the kick by the same factor. No third reading is possible. The table is the microscope ceiling drawn as a spreadsheet, and it is the fastest revision tool this chapter owns.' },
    { kind: 'table', caption: 'The microscope register: every setting pays the same h/2', head: ['λ', 'α', 'sight d (m)', 'kick Δpₓ (kg·m/s)', 'product (J·s)'], rows: [ ['10 pm', '60°', '5.773503e-12', '5.738336e-23', 'h/2 = 3.3130351e-34'], ['1 pm', '60°', '5.773503e-13', '5.738336e-22', 'h/2 = 3.3130351e-34'], ['10 pm', '30°', '1.0e-11', '3.3130351e-23', 'h/2 = 3.3130351e-34'], ['10 pm', '90°', '5.0e-12', '6.6260701e-23', 'h/2 = 3.3130351e-34'], ] },
    { kind: 'para', text: 'Two entries deserve a second look. The 90-degree row charges the hardest kick of the table, 6.6260701e-23 kg·m/s, because the cone accepts everything. The 30-degree row softens the kick to 3.3130351e-23 but blurs the sight to a hundred angstroms. Between those extremes sits the working register at 60 degrees, where the sight is hundredths of an angstrom and the kick is about 106 times the momentum of a 1-eV electron. Every real design lives somewhere on this ladder and nowhere below it.' },
    { kind: 'para', text: 'The table also settles a question students raise every year: does the KICK vary with the aperture? Yes — that is the one dial that moves. The PRODUCT never moves, and only the product is law. Quote both facts separately and you will never confuse them: the kick is a dial reading, the product is a constant. The next worked example runs one full row the long way, the way an exam wants it written.' },
    { kind: 'example', title: 'One full row the long way: 10 pm at 60 degrees', steps: [ 'Sol. Write the sight formula with the register values: d = λ/(2 sin α).', 'Now, substitute: d = 1.0e-11/(2 × 0.866025) = 5.773503e-12 m.', 'So, write the kick formula: Δpₓ = (h/λ) sin α.', 'Now, substitute: Δpₓ = 6.6260701e-23 × 0.866025 = 5.738336e-23 kg·m/s.', 'So, multiply: 5.773503e-12 × 5.738336e-23 = 3.3130351e-34 J·s.', 'Now, compare with h/2 = 3.31303505e-34: agreement to every printed digit.', 'Hence the row closes: sight 5.773503e-12 m, kick 5.738336e-23 kg·m/s, product exactly h/2.' ], answer: 'sight 5.773503e-12 m, kick 5.738336e-23 kg·m/s, product h/2' },
    { kind: 'para', text: 'Carry the table into the next section, because the carry-out set quotes its extremes. When the exam corner below asks for the microscope-arithmetic chain, the table already holds the response for two of its favourite dial settings. The worked example shows the written form. Everything after this point is packaging.' },
    { kind: 'heading', text: 'The Carry-Out Set' },
    { kind: 'para', text: 'The chapter closes by packing its three load-bearing formulas. First, the wave side: $\\lambda = h/p$, with the voltage face $\\lambda = 12.264260/\\sqrt{V}$ Å for electrons. Second, the price side: $\\Delta x \\Delta p \\ge h/4\\pi$, with the energy-time twin $\\Delta E \\Delta t \\ge h/4\\pi$. Third, the hardware side: $d = \\lambda/(2\\sin\\alpha)$ with the kick $(h/\\lambda)\\sin\\alpha$, whose product is the exact ceiling h over 2. Almost every exam question in this unit is one formula plus one honest sentence.' },
    { kind: 'para', text: 'Where does the road go from here? The next chapter turns to the nucleus: size, binding energy, the mass-defect ledger. The uncertainty arithmetic you just learned is the key that opens it, because the nucleus is the smallest box in nature and its floor energy is priced by exactly the squeeze you computed in lesson 5.3. After the nucleus come the semiconductors, then the survey\'s map of the deep books. The wave grammar you now own is the dialect every one of those rooms speaks.' },
    { kind: 'para', text: 'A last word on what uncertainty is NOT. It is not a confession that instruments are clumsy. It is not a promise that a cleverer probe will someday beat it. The ceiling is written in the wave grammar itself: squeeze the wave and you widen its momentum spread, by algebra, always. Heisenberg\'s microscope fails as a better camera and succeeds as the clearest teacher the principle ever had. The failure is the lesson.' },
    { kind: 'para', text: 'Take the chapter spirit with you. Every lesson here chose one small machine and priced it exactly: the thesis arithmetic, the nickel bench, the squeeze of a box, and now the microscope that cannot win. None of them needed our faith. Each needed a pencil, a bench, and the honesty to compare the two. The next chapter hands the same pencil to the nucleus, where the boxes get smaller and the prices get bigger.' },
    { kind: 'list', marker: 'roman', items: [ 'Write the sight formula: d = λ/(2 sin α).', 'Write the kick formula: Δpₓ = (h/λ) sin α.', 'Multiply and cancel: the product is h/2, whatever you dial.', 'Compare the kick with the electron\'s own momentum before promising fringes.', ] },
    { kind: 'para', text: 'Carry the formulas as tools, not trophies. Each one earns its place by answering a question you actually meet. The sight formula answers: how fine can this lens see? The kick formula answers: how much did the seeing cost? The ceiling formula answers: why can no upgrade beat the pair? Learn them as a set and every exam item in this unit becomes a one-line lookup.' },
    { kind: 'para', text: 'A word on the Rayleigh register before the cards. The factor of two in the sight formula is a lens convention: it comes from counting the cone edge and the centre as the two points a lens must still separate. Different books quote 0.61λ/sinα or λ/sinα for other definitions of barely resolved. The microscope ceiling survives all three conventions, because the product only needs the reciprocal pair to cancel. Quote the register your course uses, and state the ceiling in the same breath.' },
    { kind: 'formula', name: 'the microscope sight', latex: 'd = \\frac{\\lambda}{2\\sin\\alpha}', note: 'the Rayleigh register for a cone-limited objective' },
    { kind: 'para', text: 'Now watch the kick card in slow motion. The photon enters carrying h/λ of momentum. It may leave anywhere inside the cone, and the extreme x-components differ by 2(h/λ) sin α. Half that swing is the spread the electron inherits, and half of 2 is where the formula\'s single factor comes from. Nothing in the argument used quantum theory twice; it is momentum bookkeeping on a cone. The strangeness is not in the bookkeeping. It is that the bookkeeping has a floor at all.' },
    { kind: 'para', text: 'Students often ask why the kick is quoted as a spread and not a definite shove. Because the photon\'s exit direction is not known until it lands in the lens. Each possible exit donates a different recoil, and the lens accepts all of them. The electron therefore finishes the measurement with a RANGE of momenta, not one. A spread is exactly what Δpₓ names. One photon, one electron, and already the future holds several branches.' },
    { kind: 'formula', name: 'the microscope kick', latex: '\\Delta p_x = \\frac{h}{\\lambda}\\sin\\alpha', note: 'the x-momentum spread the cone forces on the electron' },
    { kind: 'para', text: 'The ceiling card is the one to memorize cold. Its value 3.3130351e-34 J·s is just h divided by two, but its status is everything: it is exact, dial-independent, and unreachable from below by any arrangement of lenses. When an exam asks why better gear cannot beat the pair, the ceiling card IS the whole response. Write the product, show the cancellation, and stop. Examiners read that chain in seconds and award it fully.' },
    { kind: 'para', text: 'Notice what the ceiling is NOT. It is not the uncertainty pair\'s floor; the pair quotes h/4π, which is smaller by 2π. The microscope is one particular machinery, and its ceiling sits higher than the universal floor. That gap is honest engineering headroom: sloppy instruments live far above both numbers, and the best imaginable instrument still stops at h/2. The pair tells you where the law sits; the microscope tells you where one device must stop.' },
    { kind: 'formula', name: 'the exact ceiling', latex: 'd \\cdot \\Delta p_x = \\frac{h}{2}', note: '3.3130351e-34 J·s — algebra, not instrumentation' },
    { kind: 'para', text: 'The equation block packs the whole argument into one line, and it is worth reading once symbol by symbol. The first fraction is the sight; the second is the kick; the product lands on h/2; and the chain closes by comparing that ceiling with the pair floor h/4π. Every symbol earned its place in the paragraphs above. An equation you can narrate is an equation you own.' },
    { kind: 'para', text: 'If you retain one calculation habit from this chapter, make it this cancellation check. Any time a problem multiplies a resolution by a momentum spread, look for the reciprocal pair. When λ meets 1/λ, and sin α meets 1/sin α, you are holding a ceiling result. The habit pays off across physics: the same structure returns in diffraction limits, in line widths, and in the nuclear squeeze of the next chapter.' },
    { kind: 'equation', latex: '\\frac{\\lambda}{2\\sin\\alpha} \\cdot \\frac{h\\sin\\alpha}{\\lambda} = \\frac{h}{2} \\ge \\frac{h}{4\\pi}', note: 'the microscope chain: every dial choice lands above the pair floor' },
    { kind: 'para', text: 'Time your work on this unit honestly. A microscope-arithmetic item should cost ninety seconds: two formula substitutions and one multiplication. A which-path concept item should cost one minute: name the two kick ratios and the trade they force. The students who lose marks on this unit almost always spend three minutes recomputing what the ceiling already settles. Trust the cancellation; spend the saved time on the essay sentence.' },
    { kind: 'para', text: 'One more exam habit pays for itself: carry units through the cancellation. The sight carries metres, the kick carries kg·m/s, and the product carries J·s, the unit of action. If your final product does not read joule-seconds, a factor has gone missing. Unit checks catch more arithmetic slips in this unit than any other trick, because the ceiling\'s unit is distinctive and impossible to fake.' },
    { kind: 'callout', tone: 'exam', title: 'The exam corner', text: 'JEE Main asks this unit in two shapes: a microscope-arithmetic item (find d or Δpₓ at a given λ and α) and a concept item on why watching kills fringes. For the first, carry the two formula cards and cancel cleanly to h/2. For the second, quote the kick ratios: 0.2453 percent at 500 nm, 122.656 at 10 pm, against the 1-eV electron momentum 5.402748e-25 kg·m/s. Name Jönsson 1961 and Tonomura 1989 when asked for experimental evidence, and say complementarity in one priced sentence.' },
    { kind: 'para', text: 'The glossary below is short on purpose. Each term names a piece of the machine you have already run: the imagined instrument, the cone that both sees and disturbs, the knowledge that costs fringes, the trade that forbids both goods at once, the bench that filmed it, and the invariance that makes it law. Read them as labels for rooms you have walked, not as new material.' },
    { kind: 'para', text: 'If any term still feels foggy, return to its paragraph rather than rereading the definition. The gamma-ray microscope lives in the opening section, the cone in the geometry figure, the ledger in the third section, the build-up in the fourth. Definitions are signage; the paragraphs are the rooms. The flashcards the site builds from this block work best after the walk, and poorly before it.' },
    { kind: 'terms', items: [ { term: 'gamma-ray microscope', def: 'Heisenberg\'s imagined best microscope using short-wavelength photons — the thought experiment that prices the uncertainty pair as hardware.' }, { term: 'objective cone', def: 'the cone of scattered light a lens can accept, of half-angle α; it sets both the sight and the kick.' }, { term: 'which-path information', def: 'knowledge of which slit a particle used; buying it costs a momentum kick that erases interference.' }, { term: 'complementarity', def: 'Bohr\'s name for the mutual exclusivity of path knowledge and fringes, enforced by the exact product h/2.' }, { term: 'build-up experiment', def: 'an interference run with particles so scarce they arrive one at a time; the fringes emerge dot by dot, as Tonomura filmed in 1989.' }, { term: 'trade invariance', def: 'the product d·Δpₓ staying h/2 under every change of wavelength or aperture — the reason no dial beats the pair.' }, ] },
    { kind: 'para', text: 'Attempt the quiz with the book closed and the three formula cards in mind. Each item has one best response, and every wrong option is a real mistake someone has made in a real hall: the engineering excuse, the wrong dial value, the swapped ratio, the soft-light misread, the beam-strength confusion. The explanations under each item say why the tempting wrong ones fail, so read them even after a correct choice.' },
    { kind: 'para', text: 'A self-check on pace: the five items should take four minutes together. If any item runs long, the gap is a formula, not a mood — return to the card, re-derive the value at the register point (10 pm, 60 degrees), and the option usually picks itself. The quiz is rehearsal for the exercise set below, which runs the same skills at exam weight.' },
    { kind: 'quiz', title: 'Quick check — the ceiling, the trade, the ledger', items: [
      { q: 'Why can a microscope never beat the uncertainty pair, in one line?', options: ['Because lenses are ground imperfectly', 'Because d·Δpₓ = h/2 exactly, whatever λ and α you dial', 'Because photons slow down in glass', 'Because electrons repel each other', 'Because detectors heat up and add noise'], answer: 1, explain: 'The product of the sight d = λ/(2sinα) and the kick Δpₓ = (h/λ)sinα cancels both dials and leaves h/2 exactly — algebra, not engineering. Lens quality and detector noise sit on top of a ceiling that algebra fixes.' },
      { q: 'At λ = 10 pm and α = 60°, the best resolution d is:', options: ['5.0e-12 m', '1.0e-11 m', '5.773503e-12 m', '3.3130351e-12 m', '5.773503e-13 m'], answer: 3, explain: 'd = λ/(2 sin 60°) = 1.0e-11/(2 × 0.866025) = 5.773503e-12 m. The 5.0e-12 value is the α = 90° limit, 1.0e-11 is the α = 30° blur, and 5.773503e-13 belongs to λ = 1 pm.' },
      { q: 'A 10-pm photon scatters off a 1-eV electron. The momentum kick compared with the electron\'s own momentum is:', options: ['0.2453 percent — a gentle nudge', 'About equal', '122.656 times larger', 'Exactly zero at 60 degrees', '122.656 times smaller'], answer: 2, explain: 'The 10-pm photon carries 6.6260701e-23 kg·m/s against the electron\'s 5.402748e-25 — a factor 122.656. That is why such light learns the path but erases the fringes: the kick scrambles the wave step.' },
      { q: 'In the which-path ledger, 500-nm light leaves the fringes alive because:', options: ['It carries too little momentum to localize the electron (kick 0.2453%)', 'It passes through both slits itself', 'The electron absorbs it fully', 'It changes the slit spacing', 'It doubles the electron momentum'], answer: 0, explain: 'The 500-nm photon carries 1.3252140e-27 kg·m/s, only 0.2453 percent of the 1-eV electron momentum — too soft to disturb the wave step, but also too coarse (λ too long) to resolve the slit gap. Fringes live, knowledge dies.' },
      { q: 'Tonomura\'s 1989 build-up experiment showed that:', options: ['Each electron lands as a dot, yet the dots build fringes one at a time', 'Electrons repel each other into fringes', 'Fringes need bright beams to exist', 'The fringes appear only with light watching', 'Single electrons carry no wave'], answer: 0, explain: 'One electron at a time still built the fringe pattern over thousands of arrivals: each dot is the particle face, the statistics are the wave face. Jönsson\'s 1961 beams showed the same fringes first, and no light watching was involved.' },
    ] },
    { kind: 'para', text: 'The exercise set below runs fifteen questions across six levels, from one-line recall to a two-line rebuttal. Every solution is a full worked chain in the Cengage style, and three of them carry their own small diagrams. Work them with pencil before you open any solution. The levels climb gently: the first rows warm up the two formulas, the middle rows price the trade and the ledger, and the last rows argue with the ceiling itself.' },
    { kind: 'para', text: 'Treat the exam-style items as timed drills. They quote the register values you have already pinned, so no arithmetic surprises wait inside; the difficulty is only in choosing the right formula and naming the right consequence. When you finish, check your final lines against the engine-pinned decimals. A right method with a slipped decimal still loses the mark, and the decimals here are all printed for you to keep honest.' },
    { kind: 'exercises', title: 'Practice set — 15 questions', sets: [
      { level: 'L1', questions: [
        { q: 'In your own words, what does the exact ceiling d·Δpₓ = h/2 say about better cameras?', solution: ['Sol. State the claim: the ceiling is algebra, not lens craft.', 'Now, the sight and the kick cancel each other\'s dials exactly.', 'So, no choice of wavelength or aperture moves the product below h/2.', 'Hence answer: better cameras trade sight against kick forever; the ceiling never moves.'], answer: 'better cameras trade sight against kick forever; the ceiling never moves' },
        { q: 'What two things does the objective cone fix at once?', solution: ['Sol. Look at the two formulas: d = λ/(2 sin α) and Δpₓ = (h/λ) sin α.', 'Now, both carry the same α on opposite sides.', 'So, the cone sets how sharply you can see AND how hard the photon kicks.', 'Hence answer: the cone fixes the resolution and the momentum spread together.'], answer: 'the resolution and the momentum spread together' },
      ] },
      { level: 'L2', questions: [
        { q: 'Exam-style (JEE Main pattern): Compute d and Δpₓ for λ = 10 pm and α = 60°, and verify the product.', solution: ['Sol. Write the sight: d = λ/(2 sin α).', 'Now, sin 60° = 0.866025, so d = 1.0e-11/(2 × 0.866025) = 5.773503e-12 m.', 'So, write the kick: Δpₓ = (h/λ) sin α = 6.6260701e-23 × 0.866025.', 'Now, multiply out: Δpₓ = 5.738336e-23 kg·m/s.', 'So, the product is 5.773503e-12 × 5.738336e-23 = 3.3130351e-34 = h/2.', 'Hence answer: d = 5.773503e-12 m, Δpₓ = 5.738336e-23 kg·m/s, product h/2 exactly.'], answer: 'd = 5.773503e-12 m, Δpₓ = 5.738336e-23 kg·m/s, product h/2', figures: [{ caption: 'The microscope triangle for this solution: the cone half-angle 60°, the spot d, and the product h/2', svg: m5DSF1() }] },
        { q: 'At λ = 1 pm and α = 60°, recompute d and Δpₓ and confirm the trade invariance.', solution: ['Sol. Halve the wavelength: λ = 1 pm = 1.0e-12 m.', 'Now, the sight improves tenfold: d = 1.0e-12/(2 × 0.866025) = 5.773503e-13 m.', 'So, the photon momentum grows tenfold: h/λ = 6.6260701e-22 kg·m/s.', 'Now, the kick grows tenfold too: Δpₓ = 5.738336e-22 kg·m/s.', 'So, the product is unchanged at 3.3130351e-34 = h/2.', 'Hence answer: d = 5.773503e-13 m, Δpₓ = 5.738336e-22 kg·m/s, product h/2 — the trade holds.'], answer: 'd = 5.773503e-13 m, Δpₓ = 5.738336e-22 kg·m/s' },
        { q: 'Exam-style (NEET pattern): Why does the microscope ceiling use h/2 while the uncertainty pair quotes h/4π?', solution: ['Sol. Compare the two numbers: h/2 = 3.3130351e-34 and h/4π = 5.2728591e-35 J·s.', 'Now, h/2 is bigger than h/4π by the factor 2π.', 'So, the microscope cannot reach the pair floor; it stalls higher, at h/2.', 'Now, the pair is the universal minimum; the microscope is one particular machinery with its own, higher, exact ceiling.', 'Hence answer: the pair floor is h/4π; the microscope stalls exactly at the higher h/2, still above the floor.'], answer: 'the microscope stalls at h/2, above the h/4π floor' },
      ] },
      { level: 'L3', questions: [
        { q: 'Hold λ = 10 pm and narrow the lens to α = 30°. Compute the new sight and state what improved instead.', solution: ['Sol. Write the sight: d = 1.0e-11/(2 × 0.5).', 'Now, sin 30° = 0.5, so d = 1.0e-11 m — the sight worsens by 1.73×.', 'So, the kick softens: Δpₓ = 6.6260701e-23 × 0.5 = 3.3130351e-23 kg·m/s.', 'Hence answer: d = 1.0e-11 m with a softer kick 3.3130351e-23 — the same old trade, the other dial.'], answer: 'd = 1.0e-11 m, softer kick 3.3130351e-23 kg·m/s' },
        { q: 'Exam-style (board pattern): Show that α = 90° gives the best possible sight at 10 pm, and explain why real lenses cannot deliver it.', solution: ['Sol. Take the limit: sin 90° = 1.', 'Now, d = 1.0e-11/(2 × 1) = 5.0e-12 m — the smallest d the formula allows at 10 pm.', 'So, any smaller d needs a shorter wavelength, which raises the kick instead.', 'Now, a real lens cannot wrap the electron from all sides; the cone would need to close overhead.', 'So, engineering lives at modest apertures, a few tens of degrees.', 'Hence answer: the 90° sight is 5.0e-12 m; real lenses cannot close the cone overhead.'], answer: 'the 90° limit gives d = 5.0e-12 m', figures: [{ caption: 'The α-dial for this solution: the three settings 30°, 60°, 90° and their sights at 10 pm', svg: m5DSF2() }] },
        { q: 'A photon of wavelength λ scatters into the cone. Explain, in momentum words, why the electron\'s x-momentum becomes uncertain by (h/λ)·sin α.', solution: ['Sol. Track one photon: it enters with momentum h/λ and leaves somewhere inside the cone.', 'Now, the x-component of the outgoing photon ranges over ±(h/λ) sin α.', 'So, conservation hands the electron whatever the photon sheds: the same spread, mirrored.', 'Hence answer: the cone\'s x-reach is (h/λ) sin α, so that is exactly the electron\'s new spread.'], answer: 'the cone\'s x-reach is (h/λ) sin α' },
      ] },
      { level: 'L4', questions: [
        { q: 'Compute the momentum of a 500-nm photon and of a 1-eV electron, and form the kick ratio.', solution: ['Sol. Photon first: p = h/λ = 6.62607015e-34/5.0e-7.', 'Now, p = 1.3252140e-27 kg·m/s.', 'So, the electron: p = √(2meK) = √(2 × 9.1093837015e-31 × 1.602176634e-19).', 'Now, p = 5.402748e-25 kg·m/s.', 'So, the ratio: 1.3252140e-27/5.402748e-25 = 0.002453.', 'Hence answer: the 500-nm kick is 0.2453 percent of the electron momentum — gentle.'], answer: '0.2453 percent', figures: [{ caption: 'The kick ledger for this solution: the photon momentum beside the electron momentum on one scale', svg: m5DSF3() }] },
        { q: 'Exam-style (JEE Main pattern): The same comparison at 10 pm. Compute the ratio and state its consequence for the double slit.', solution: ['Sol. Photon momentum: p = h/λ = 6.62607015e-34/1.0e-11.', 'Now, p = 6.6260701e-23 kg·m/s.', 'So, the ratio: 6.6260701e-23/5.402748e-25 = 122.656.', 'Now, a kick 122.656 times the electron\'s own momentum scrambles its wave step.', 'So, the which-path information arrives and the fringes vanish from the record.', 'Hence answer: 122.656× — the kick erases the fringes the moment the path is learned.'], answer: '122.656×; the fringes vanish' },
        { q: 'Exam-style (NEET pattern): An ambitious student proposes γ = 0.1 pm light to read the slits AND keep fringes, arguing the kick is spread over many collisions. Use the ceiling to rebut in two lines.', solution: ['Sol. Price the proposal: d = 5.773503e-14 m at α = 60° — sight far beyond need.', 'Now, the kick: Δpₓ = 5.738336e-21 kg·m/s, about 10600 times the electron momentum.', 'So, each collision shoves harder, not softer; spreading collisions spreads the same ceiling.', 'Now, the product stays h/2 at every dial, so no schedule of collisions cheats it.', 'Hence answer: shorter λ buys sharper sight and proportionally harder kicks; the ceiling rebuts it exactly.'], answer: 'the ceiling h/2 rebuts it at every dial setting' },
      ] },
      { level: 'L5', questions: [
        { q: 'State what Jönsson 1961 demonstrated and what Tonomura 1989 added, in one sentence each.', solution: ['Sol. Take 1961 first: true double slits for electrons, and photographed fringes.', 'Now, that showed matter interference with beams, no photons in the story.', 'So, take 1989: electrons sent one at a time, never overlapping.', 'Now, the dots still built the same fringes over thousands of arrivals.', 'Hence answer: Jönsson showed electron fringes with beams; Tonomura showed the fringes build one electron at a time.'], answer: 'Jönsson 1961: fringes; Tonomura 1989: one electron at a time' },
        { q: 'Quote the carry-out set: the three formulas of this chapter and the one sentence each answers.', solution: ['Sol. The wave side: λ = h/p, with λ = 12.264260/√V Å for electrons — it sizes the wave.', 'Now, the price side: Δx·Δp ≥ h/4π — it floors what you can know together.', 'So, the hardware side: d·Δpₓ = h/2 — it shows the floor as a machine.', 'Now, together they answer how big, how sure, and why no instrument escapes.', 'Hence answer: λ = h/p; Δx·Δp ≥ h/4π; d·Δpₓ = h/2 — size, floor, and the machine that proves it.'], answer: 'λ = h/p; Δx·Δp ≥ h/4π; d·Δpₓ = h/2' },
      ] },
      { level: 'L6', questions: [
        { q: 'Derive the exact ceiling from the two formulas, showing why no choice of λ or α can move the product.', solution: ['Sol. Write both: d = λ/(2 sin α) and Δpₓ = (h/λ) sin α.', 'Now, multiply: the λ in the denominator of d meets the λ in the kick\'s numerator.', 'So, the sin α in the denominator meets the sin α in the numerator the same way.', 'Now, every dial cancels against its twin, leaving the bare constant h/2.', 'So, the product is algebra\'s prisoner, not engineering\'s.', 'Hence answer: d·Δpₓ = (λ/2 sin α)(h sin α/λ) = h/2, independent of every dial.'], answer: 'the product is h/2 for every dial setting' },
        { q: 'Explain why complementarity is a theorem here and not a mood: use the priced ledger, not adjectives.', solution: ['Sol. List the two goods: fringe visibility needs the wave step unbroken; path knowledge needs a photon of λ at most the slit gap.', 'Now, the sight condition forces λ small, which forces the photon momentum h/λ large.', 'So, the required kick is 122.656 times the electron momentum at 10 pm — the wave step is destroyed.', 'Now, soften the photon and the kick falls to 0.2453 percent, but λ grows too long to see the slits.', 'So, no wavelength serves both goods: the ledger has no middle row.', 'Hence answer: the two goods demand opposite wavelengths, priced at 0.2453 percent and 122.656× — a theorem, not a mood.'], answer: 'opposite wavelengths for the two goods; no middle row exists' },
      ] },
    ] },
  ],
}

/* solution-figure builders (compact, palette-only, halo\'d) */
function m5DSF1(): string {
  let s = `<svg viewBox="0 0 320 190" role="img" aria-label="Solution diagram: the microscope cone with half angle sixty degrees and the spot d" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="320" height="190" fill="${m5Dpal.paper}"/>`
  s += `<circle cx="160" cy="150" r="6" fill="${m5Dpal.red}"/>`
  s += `<line x1="160" y1="150" x2="80" y2="40" stroke="${m5Dpal.amber}" stroke-width="2"/>`
  s += `<line x1="160" y1="150" x2="240" y2="40" stroke="${m5Dpal.amber}" stroke-width="2"/>`
  s += `<line x1="160" y1="150" x2="160" y2="36" stroke="${m5Dpal.grid}" stroke-width="1.6" stroke-dasharray="5 4"/>`
  s += `<path d="M 160 110 A 40 40 0 0 0 134 118" fill="none" stroke="${m5Dpal.orange}" stroke-width="1.8"/>`
  s += m5Dtxt(112, 112, 11, m5Dpal.ink, 'α = 60°')
  s += m5Dtxt(160, 28, 12, m5Dpal.red, 'd = 5.773503e-12 m')
  s += m5Dtxt(268, 120, 11, m5Dpal.tealInk, 'Δpₓ = 5.738336e-23', 'start')
  s += m5Dtxt(160, 176, 11, m5Dpal.greenInk, 'product = h/2')
  s += `</svg>`
  return s
}
function m5DSF2(): string {
  let s = `<svg viewBox="0 0 320 190" role="img" aria-label="Solution diagram: the alpha dial with the three settings thirty, sixty and ninety degrees" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="320" height="190" fill="${m5Dpal.paper}"/>`
  const rows: Array<[string, string]> = [['30°', 'd = 1.0e-11 m'], ['60°', 'd = 5.773503e-12 m'], ['90°', 'd = 5.0e-12 m (best)']]
  for (let i = 0; i < 3; i++) {
    const y = 40 + i * 46
    s += `<rect x="40" y="${y}" width="240" height="34" fill="${i === 2 ? m5Dpal.panel2 : m5Dpal.panel}" rx="6"/>`
    s += m5Dtxt(70, y + 22, 12, m5Dpal.ink, rows[i][0], 'start')
    s += m5Dtxt(120, y + 22, 12, i === 2 ? m5Dpal.red : m5Dpal.tealInk, rows[i][1], 'start')
  }
  s += m5Dtxt(160, 178, 11, m5Dpal.greenInk, 'the product stays h/2 on all three rows')
  s += `</svg>`
  return s
}
function m5DSF3(): string {
  let s = `<svg viewBox="0 0 320 190" role="img" aria-label="Solution diagram: the photon kick beside the electron momentum on one scale" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="320" height="190" fill="${m5Dpal.paper}"/>`
  s += `<rect x="40" y="46" width="1.4" height="26" fill="${m5Dpal.teal}"/>`
  s += m5Dtxt(60, 64, 11, m5Dpal.tealInk, '500 nm photon: 1.3252140e-27', 'start')
  s += `<rect x="40" y="92" width="240" height="26" fill="${m5Dpal.orange}"/>`
  s += m5Dtxt(60, 110, 11, m5Dpal.white, '10 pm photon: 6.6260701e-23', 'start')
  s += `<rect x="40" y="138" width="1.96" height="26" fill="${m5Dpal.ink}"/>`
  s += m5Dtxt(60, 156, 11, m5Dpal.ink, '1-eV electron: 5.402748e-25', 'start')
  s += `</svg>`
  return s
}

export { lessonMod5D }
