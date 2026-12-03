import type { Lesson } from '../../../src/data/library/types'

const fcR = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fR3 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const fchemRSvg3 = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const fR3Txt = (x: number, y: number, s: string, size = 13, color = fcR.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fR3}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const fR3Line = (x1: number, y1: number, x2: number, y2: number, color = fcR.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const fR3Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const fR3Circle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const fR3Arrow = (x1: number, y1: number, x2: number, y2: number, color = fcR.ink, w = 2.5): string =>
  fR3Line(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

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
