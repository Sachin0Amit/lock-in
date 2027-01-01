import type { Lesson } from '../../../src/data/library/types'

// Seat 10.5 · 'The Characterisation Census' · helper family O (f10O / g10O / fphys10O / *10o)
// — names disjoint from every sibling seat's family (10.1 owns f10K…/t10k…, 10.2
//   owns f10L…/t10l…, 10.3 f10M…, 10.4 f10N…, 10.6 f10P…), per the chapter
//   contract in docs/research/fphys-ch10-wip/SPEC_CORE.md.
// Import note: the seat brief's '../../../../src' path climbs above the repo
// root (no src/ exists there); the three-level path below is the one every
// sibling part compiles with and resolves to src/data/library/types.

const f10O = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g10O = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys10O = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t10o = (x: number, y: number, s: string, size = 13, color = f10O.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g10O}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t10op = (x: number, y: number, s: string, size = 13, color = f10O.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g10O}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l10o = (x1: number, y1: number, x2: number, y2: number, color = f10O.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b10o = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c10o = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a10o = (x1: number, y1: number, x2: number, y2: number, color = f10O.ink, w = 1.8, dash = ''): string =>
  l10o(x1, y1, x2, y2, color, w, dash) + c10o(x2, y2, 3.5, color)
export const d10o = (cx: number, cy: number, fill = f10O.orange, r = 4.5): string => c10o(cx, cy, r, fill)

/* Figure 1 geometry — the census wheel as a grid: five saturated warm tiles
 * across the top (IR, Raman, NMR, EPR, Mössbauer) and five pale tiles below
 * (UV-vis, NQR, MS, XPS, SEM·TEM), each tile stacked name / one-word read /
 * two witness lines, with a teal verdict strip on the census habit. */

/* Figure 2 geometry — the Raman panel in two boxes: the left box one tight
 * laser color arriving at a sample dot; the right box a spectral baseline
 * with three lines — fainter teal anti-Stokes left of the tall amber Rayleigh
 * at zero, red Stokes right — each named under the baseline, plus a verdict
 * strip carrying mutual exclusion for centrosymmetric CO₂. */

/* Figure 3 geometry — the isotope fingerprint as two mini spectra: the
 * chlorine panel bars 3 units against 1 unit over an m/z axis with the
 * 75.8 / 24.2 note on top, the bromine panel two equal bars, and an amber
 * verdict strip naming both stamps. */

/* Figure 4 geometry — the decision flowchart: a teal start pill 'an unknown
 * arrives', two arrows fanning to a two-column grid of ten numbered cells
 * (badge discs dark-ink-on-light), each cell a two-line question, an arrow,
 * and a saturated instrument pill; teal verdict strip on the workflow law. */

/* Solution figure S1 geometry — the Mössbauer ledger: four stacked boxes
 * (the 14.4 keV recoil-free gamma; isomer shift → electron density →
 * oxidation state; quadrupole splitting → field gradient → symmetry and
 * spin state) feeding a teal verdict that two readings name iron's state. */

/* Solution figure S2 geometry — the chlorine walk: four stacked boxes
 * (M peak from ³⁵Cl 75.8 in 100; M+2 peak from ³⁷Cl 24.2 in 100; the
 * division 75.8 ÷ 24.2 = 3.13) feeding a teal verdict that 3.13 rounds
 * to the famous 3 : 1 fingerprint, bromine's 1 : 1 contrast noted. */

export const lessonFphys1005: Lesson = {
  id: 'pchem-inorganic-characterisation-census',
  number: '10.5',
  title: 'The Characterisation Census',
  concepts: [
    'the census idea: one sample, ten instrument families, ten partial ledgers — characterisation is matching the question to the bench',
    'IR reads functional groups: O–H 3200–3600 cm⁻¹ and C=O 1650–1750 cm⁻¹',
    'Raman reads scattered light — Rayleigh unchanged, Stokes red-shifted, anti-Stokes blue-shifted — and mutual exclusion pairs it with IR in centrosymmetric CO₂',
    'NMR chemical shift δ in ppm with TMS at 0; EPR hears unpaired electrons at g 2.0023; Mössbauer names iron through the recoil-free ⁵⁷Fe gamma at 14.4 keV',
    'UV-vis reads d–d transitions and intense charge-transfer bands; NQR hears self-tuned quadrupole nuclei (I > ½), ³⁵Cl in chlorides, no magnet needed',
    'MS weighs m/z — molecular ion plus fragments — with isotope fingerprints: Cl 3 : 1, Br 1 : 1',
    'XPS core binding energies name surface oxidation states; SEM reads surfaces, TEM reads the lattice — and the decision table turns ten families into one workflow',
  ],
  objectives: [
    'Recite the ten-family census — IR, Raman, NMR, EPR, Mössbauer, UV-vis, NQR, MS, electron spectroscopy, microscopy — and pair each family with its one-word read from the census wheel.',
    'Quote each family’s witness number cold: O–H 3200–3600 and C=O 1650–1750 cm⁻¹; TMS at δ 0; g 2.0023; 14.4 keV; ³⁵Cl; m/z; Cl 3 : 1 and Br 1 : 1.',
    'Walk the Raman panel: name the Rayleigh, Stokes and anti-Stokes lines, and apply mutual exclusion to centrosymmetric CO₂.',
    'Compute the chlorine isotope fingerprint exactly — 75.8 ÷ 24.2 = 3.13 ≈ 3 : 1 — and set it against bromine’s 1 : 1 pair.',
    'Use the decision table and the flowchart to route an unknown through the census as a workflow, choosing the right bench for each clue.',
  ],
  prerequisites: ['pchem-electronic-preview'],
  sources: ['csir-net-chemical-sciences', 'pavia-intro-spectroscopy', 'libretexts-spectroscopy-modules'],
  blocks: [
    { kind: 'para', text: 'When you feel unwell, you do not hand the doctor a single number and call it a diagnosis. The doctor works a battery. The pulse is counted first — one cheap reading of one signal. Then the X-ray looks at bones that no pulse can name. Then the blood panel counts what the blood carries, chemical by chemical. Same patient, three tests, three different ledgers. Each test eavesdrops on one system of the body and reports only that system. No single test could carry the whole diagnosis on its own. The real skill of medicine is quieter than the machines. It is knowing which test answers which question, and reading the answers together before saying the word you came for.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-10-5-lab.webp', alt: 'an optical bench of glass prisms, mounted lenses and clean sample cuvettes arranged on soft felt pads in warm light', caption: 'the glassware of the trade — prisms, lenses and cuvettes; every instrument ahead begins with light bent, split or held in glass.' },
    { kind: 'para', text: 'The hall in the photograph is the census made solid. The tall cylinder is a superconducting magnet — a magnet chilled so deep that its current never fades, the beating heart of the NMR bench. The long benches carry spectrometers — machines that split, sort and count light or particles, one ledger per bench. Each bench asks the sample a different question, and each question has a different answer sheet. Nothing in this room is redundant. Every machine hears a story the others cannot hear, and the room only works when the reports come home together. Walk the hall with us, and the exam’s feared “which technique, and why?” becomes a walk you have already taken.' },
    { kind: 'heading', text: 'Why One Machine Never Suffices' },
    { kind: 'para', text: 'Why can no single instrument do the whole job? Because a sample is not one story. It is a bundle of stories wearing one label. Shine infrared light through it and you hear bonds stretching — the functional-group gossip. Bounce light off it and a faint scattered glow reports the symmetric bonds that infrared never sees. Sit it in a magnetic field and its nuclear spins start to sing. Put an iron nucleus under a gamma beam and the iron names its own state. Crash the molecule into fragments and the wreckage weighs it. Sweep a fine beam across its surface and you see where it lives. Every ledger is honest, but every ledger is partial. The census exists because the truth needs several witnesses.' },
    { kind: 'para', text: 'Chemists call this whole game characterisation — the craft of naming an unknown from the evidence it gives off. The word is a mouthful, so gloss it early: characterisation is diagnosis for matter. And the exam world compresses the whole craft into one famous line. The CSIR-NET syllabus carries an item that simply lists ten families — IR, Raman, NMR, EPR, Mössbauer, UV-vis, NQR, mass spectrometry, electron spectroscopy, and the microscopic techniques. Ten names, one line. That line is this lesson’s spine. Each family below gets four things: a name and a gloss, a one-word read, one witness number to quote, and one “reach for it when” line. Quote only the numbers the census gives you — each one is pinned to its family like a key to its lock.' },
    { kind: 'para', text: 'Hold one rule as you walk the hall: a witness number is a hook, not a lecture. You are not learning to run a Mössbauer spectrometer in an afternoon. You are learning that Mössbauer hooks to iron, to a 14.4 keV gamma, and to two readings called the isomer shift and the quadrupole splitting. When an exam question says “an iron compound of unknown state”, the hooks fire, the bench is named, and the marks are yours. Breadth with witnesses — that is the whole method. Depth belongs to later books. The census keeps its promise small, and keeps it exactly.' },
    { kind: 'heading', text: 'The Census Wheel: Ten Families, Ten Reads' },
    { kind: 'para', text: 'The first figure lays the census out as a grid: ten tiles, five across and two down — the exam line drawn as a floor plan. Read every tile the same way, top to bottom. The family’s name sits on top. Below it rides the one-word read: groups, scatter, spins, electrons, iron, colors, gradient, mass, surfaces, seeing. Under the read sits the family’s witness — the number you quote the moment you name this bench in an answer. The warm tiles carry the light-driven families. The pale tiles carry the field-and-particle ones. The order is the exam’s own order, and it will be our walking order too.' },
    { kind: 'figure', caption: 'the census wheel as a grid of ten tiles — each family with its one-word read and its witness number.', svg: fphys10O(680, 380, 'The census wheel: ten tiles in two rows, each tile naming a spectroscopy family, the one-word thing it reads, and its witness number, from IR groups to SEM and TEM seeing', [
      t10o(340, 26, 'the census wheel — ten families, ten reads, ten witnesses', 15, f10O.ink, 'middle', '700'),
      b10o(40, 44, 118, 132, f10O.green, f10O.green, 8), t10op(99, 70, 'IR', 12.5, f10O.white, 'middle', '700'), t10op(99, 98, 'groups', 14, f10O.white, 'middle', '700'), t10op(99, 126, 'O–H 3200–3600', 10.5, f10O.white, 'middle', '700'), t10op(99, 144, 'C=O 1650–1750', 10.5, f10O.white, 'middle', '700'),
      b10o(167, 44, 118, 132, f10O.teal, f10O.teal, 8), t10op(226, 70, 'Raman', 12.5, f10O.white, 'middle', '700'), t10op(226, 98, 'scatter', 14, f10O.white, 'middle', '700'), t10op(226, 126, 'Stokes red-shifted', 10.5, f10O.white, 'middle', '700'), t10op(226, 144, 'anti-Stokes blue', 10.5, f10O.white, 'middle', '700'),
      b10o(294, 44, 118, 132, f10O.amber, f10O.amber, 8), t10op(353, 70, 'NMR', 12.5, f10O.white, 'middle', '700'), t10op(353, 98, 'spins', 14, f10O.white, 'middle', '700'), t10op(353, 126, 'δ in ppm', 10.5, f10O.white, 'middle', '700'), t10op(353, 144, 'TMS at 0', 10.5, f10O.white, 'middle', '700'),
      b10o(421, 44, 118, 132, f10O.orange, f10O.orange, 8), t10op(480, 70, 'EPR', 12.5, f10O.white, 'middle', '700'), t10op(480, 98, 'electrons', 14, f10O.white, 'middle', '700'), t10op(480, 126, 'g = 2.0023', 10.5, f10O.white, 'middle', '700'), t10op(480, 144, 'unpaired only', 10.5, f10O.white, 'middle', '700'),
      b10o(548, 44, 118, 132, f10O.red, f10O.red, 8), t10op(607, 70, 'Mössbauer', 12.5, f10O.white, 'middle', '700'), t10op(607, 98, 'iron', 14, f10O.white, 'middle', '700'), t10op(607, 126, '⁵⁷Fe 14.4 keV', 10.5, f10O.white, 'middle', '700'), t10op(607, 144, 'recoil-free', 10.5, f10O.white, 'middle', '700'),
      b10o(40, 190, 118, 132, f10O.panel, f10O.mid, 8), t10o(99, 216, 'UV-vis', 12.5, f10O.ink, 'middle', '700'), t10o(99, 244, 'colors', 14, f10O.ink, 'middle', '700'), t10o(99, 272, 'd–d bands', 10.5, f10O.tealInk, 'middle', '700'), t10o(99, 290, 'charge-transfer', 10.5, f10O.tealInk, 'middle', '700'),
      b10o(167, 190, 118, 132, f10O.panel2, f10O.tealInk, 8), t10o(226, 216, 'NQR', 12.5, f10O.ink, 'middle', '700'), t10o(226, 244, 'gradient', 14, f10O.ink, 'middle', '700'), t10o(226, 272, 'I > ½ nuclei', 10.5, f10O.tealInk, 'middle', '700'), t10o(226, 290, '³⁵Cl, no magnet', 10.5, f10O.tealInk, 'middle', '700'),
      b10o(294, 190, 118, 132, f10O.faint, f10O.tealInk, 8), t10o(353, 216, 'MS', 12.5, f10O.ink, 'middle', '700'), t10o(353, 244, 'mass', 14, f10O.ink, 'middle', '700'), t10o(353, 272, 'm/z peaks', 10.5, f10O.tealInk, 'middle', '700'), t10o(353, 290, 'Cl 3 : 1 · Br 1 : 1', 10.5, f10O.tealInk, 'middle', '700'),
      b10o(421, 190, 118, 132, f10O.panel, f10O.amber, 8), t10o(480, 216, 'XPS', 12.5, f10O.ink, 'middle', '700'), t10o(480, 244, 'surfaces', 14, f10O.ink, 'middle', '700'), t10o(480, 272, 'core binding', 10.5, f10O.tealInk, 'middle', '700'), t10o(480, 290, 'energies, eV', 10.5, f10O.tealInk, 'middle', '700'),
      b10o(548, 190, 118, 132, f10O.panel2, f10O.red, 8), t10o(607, 216, 'SEM · TEM', 12.5, f10O.ink, 'middle', '700'), t10o(607, 244, 'seeing', 14, f10O.ink, 'middle', '700'), t10o(607, 272, 'SEM: surface', 10.5, f10O.tealInk, 'middle', '700'), t10o(607, 290, 'TEM: lattice', 10.5, f10O.tealInk, 'middle', '700'),
      b10o(40, 336, 600, 34, f10O.panel, f10O.teal, 8),
      t10o(340, 358, 'one sample, ten ledgers — match the question to the family, then quote its witness', 12, f10O.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'The wheel also teaches a quieter habit: read a tile as a job advert, not a textbook chapter. Each family is hired for one skill, and the skill is written right on the tile. IR is hired to name groups. Raman is hired to catch the symmetric bonds that IR waves past. NMR is hired to count places. EPR is hired to find the lonely electrons. Mössbauer is hired whenever iron is the accused. UV-vis is hired for color. NQR is hired for dry chlorides and works with no magnet in the room. MS is hired to weigh. XPS is hired to read the surface’s oxidation state. And the microscopes are hired to see. Match the clue to the job advert, and the census stops being ten chapters and becomes one decision.' },
    { kind: 'heading', text: 'IR and Raman: The Vibration Twins' },
    { kind: 'para', text: 'Start with the family you have already half-met. Seat 10.3 taught you that bonds are balls on springs, and that infrared light is drunk only when the drinking changes a dipole. Infrared spectroscopy — IR, the oldest workhorse of the hall — turns that rule into a group detector. A functional group is the reactive cluster bolted onto a molecule’s skeleton: the O–H of an alcohol, the C=O of a ketone. Each cluster stretches and bends at its own favorite wavenumber, so the IR spectrum reads like a guest list. The pinned witnesses: an O–H stretch lands between 3200 and 3600 cm⁻¹ — broad and thirsty, often soaked in hydrogen bonding. A C=O stretch lands between 1650 and 1750 cm⁻¹ — sharp, loud, and hard to miss. Reach for IR first, always, when the question smells of “does my molecule own this group?”' },
    { kind: 'para', text: 'Beside IR stands its scattered-light sibling. Most photons that meet a sample bounce straight back, their energy unchanged. But a tiny fraction comes home changed — richer or poorer by exactly one vibration. That changed fraction is Raman scattering, and the size of the change is the Raman shift. Three lines tell the whole story, and the next figure draws all three. The Rayleigh line is the unchanged crowd, sitting at zero shift. The Stokes line is red-shifted — it paid a vibration for its passage and carries less energy away. The anti-Stokes line is blue-shifted — it started from a vibration already awake and returns richer than it arrived. Symmetric bonds and nonpolar bonds, the very ones IR ignores, shine here. Raman is the twin that sees what IR cannot.' },
    { kind: 'callout', tone: 'definition', title: 'The Raman shift, defined', text: 'The RAMAN SHIFT is the difference in wavenumber between a scattered photon and the incident photon, quoted in cm⁻¹. Rayleigh scattering carries zero shift — the photon returns with its energy unchanged. Stokes lines carry a positive shift: the photon paid one vibration of energy and returns red-shifted, poorer. Anti-Stokes lines carry a negative shift: the photon left from a vibration already awake and returns blue-shifted, richer. In five-year-old words: nearly all the light bounces home the same color it came in. A few photons come home one note richer or one note poorer. That note — the shift — is the molecule telling you which spring it owns.' },
    { kind: 'para', text: 'Now the law that stitches the twins together. Some molecules own a centre of symmetry — a point you can stand on and flip the entire molecule onto itself, atom for atom. Carbon dioxide is the classic: O=C=O, dead straight, dead symmetric, the exam’s favorite example. For such centrosymmetric molecules the census carries a beautiful rule called mutual exclusion: no vibration is active in both IR and Raman — ever. What IR drinks, Raman refuses. What Raman sees, IR misses. The two spectra are not rivals; they are complementary witnesses, and between them they catch every vibration of the molecule exactly once. That is why a careful identification often runs both twins on the same sample. And an IR-silent band is an invitation to try Raman before you panic.' },
    { kind: 'figure', caption: 'the Raman panel: one color of light in; three lines back — Rayleigh unchanged, Stokes red-shifted, anti-Stokes blue-shifted.', svg: fphys10O(680, 390, 'The Raman panel: a laser color of light arriving at a sample dot on the left, and on the right a spectral baseline with three lines — faint teal anti-Stokes blue-shifted left of the tall amber Rayleigh unchanged at zero, and red Stokes red-shifted to the right', [
      t10o(340, 26, 'the Raman panel — what comes back from the sample', 15, f10O.ink, 'middle', '700'),
      b10o(40, 48, 270, 254, f10O.white, f10O.sep, 8),
      t10o(175, 76, 'one color of light in', 13, f10O.tealInk, 'middle', '700'),
      a10o(66, 160, 146, 160, f10O.amber, 3),
      d10o(166, 160, f10O.orange, 8),
      t10o(166, 196, 'the sample', 11, f10O.ink, 'middle'),
      t10o(175, 244, 'photons arrive at one tight energy', 10.5, f10O.mid, 'middle'),
      t10o(175, 266, 'most bounce home unchanged', 10.5, f10O.tealInk, 'middle'),
      b10o(330, 48, 310, 254, f10O.white, f10O.sep, 8),
      t10o(485, 76, 'what comes back — three lines', 13, f10O.tealInk, 'middle', '700'),
      l10o(365, 232, 615, 232, f10O.ink, 1.8),
      l10o(415, 232, 415, 120, f10O.teal, 3), t10o(415, 252, 'anti-Stokes', 11, f10O.tealInk, 'middle', '700'), t10o(415, 268, 'blue-shifted', 10, f10O.tealInk, 'middle'),
      l10o(490, 232, 490, 96, f10O.amber, 3), t10o(490, 252, 'Rayleigh', 11, f10O.amber, 'middle', '700'), t10o(490, 268, 'unchanged', 10, f10O.amber, 'middle'),
      l10o(565, 232, 565, 150, f10O.red, 3), t10o(565, 252, 'Stokes', 11, f10O.red, 'middle', '700'), t10o(565, 268, 'red-shifted', 10, f10O.red, 'middle'),
      t10o(490, 90, 'anti-Stokes is fainter — it needs an already-awake vibration', 10, f10O.mid, 'middle'),
      b10o(40, 322, 600, 52, f10O.panel, f10O.teal, 8),
      t10o(340, 344, 'mutual exclusion: in centrosymmetric molecules like CO₂ the twins never share a band', 12.5, f10O.ink, 'middle', '700'),
      t10o(340, 364, 'what IR drinks, Raman refuses — and what Raman sees, IR misses', 12, f10O.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The second figure draws the twin law twice over. On the left, one tight color of light arrives at the sample — the laser line, one energy only. On the right, three lines come back. The tall middle line is Rayleigh: unchanged, sitting at zero shift, carrying most of the light. To its left sits anti-Stokes, blue-shifted and fainter, because it needs a vibration that heat has already woken. To its right sits Stokes, red-shifted, the working line of most Raman measurements. Beneath the panel runs the verdict strip: in a centrosymmetric molecule like CO₂, these Raman lines and the IR bands never overlap. Mutual exclusion holds, and the twins split the vibrations between them without sharing a single one.' },
    { kind: 'heading', text: 'The Spin Readers: NMR, EPR, Mössbauer' },
    { kind: 'para', text: 'Leave the light benches and walk to the tall magnet in the photograph. Inside that superconducting cylinder, NMR — nuclear magnetic resonance — runs its clinic. Some nuclei are tiny magnets: they carry spin. In a huge external field those spins line up like compass needles, and they drink radio photons at frequencies set by their electronic neighborhood. The reading is the chemical shift, δ, quoted in ppm — parts per million — with the reference TMS pinned at zero. Every distinct hydrogen reports its own line, and so does every distinct carbon. That list of lines is the address book of the skeleton. Reach for NMR when the question is “which hydrogens, how many, living where?” — the one bench that counts places, not just groups.' },
    { kind: 'callout', tone: 'definition', title: 'The chemical shift, defined', text: 'The CHEMICAL SHIFT δ of a nucleus is the position of its NMR resonance relative to the reference TMS. It is expressed in ppm — parts per million of the spectrometer’s operating frequency. TMS — tetramethylsilane — is pinned at δ = 0 by convention, and every distinct nuclear neighborhood reports its own δ value. In five-year-old words: put the sample in a big magnet and every proton sings at almost the same pitch — but not exactly. We report the tiny difference from TMS’s zero in small friendly ppm numbers. The list of numbers is the address book.' },
    { kind: 'para', text: 'The next bench listens to a different spinner. NMR hears nuclei; EPR — electron paramagnetic resonance — hears unpaired electrons. The rule is brutal and clean: paired spins cancel each other and stay silent, so an all-paired sample is EPR-invisible, whatever else it does. Anything carrying a lonely electron sings. Free radicals sing. Transition-metal ions with unpaired d electrons sing — Mn²⁺ and Cu²⁺ are the register’s named singers. The reading is the g-value — a pure number that anchors the magnetic character of the spin. The free electron sits at g = 2.0023, the anchor of the whole register. Reach for EPR the moment a question whispers “unpaired electron?” — radicals and metal ions have nowhere to hide from it.' },
    { kind: 'para', text: 'One more spin bench, and this one is fussy about its element. Mössbauer spectroscopy fires gamma photons from a radioactive source into a solid and catches them in a matching nucleus — without recoil. Recoil-free is the magic phrase. The emitting and absorbing nuclei sit locked in crystal lattices, so no backward kick steals energy. The gamma line stays razor sharp. The workhorse is iron’s own isotope: the ⁵⁷Fe gamma at 14.4 keV. Two readings fall out of one spectrum. The isomer shift is how far the line sits from its zero. It reports the electron density at the nucleus — and so names the oxidation state. The quadrupole splitting is the line pulled apart in two. It reports the electric-field gradient around the nucleus — and so the symmetry and spin state. Reach for Mössbauer when iron is the question and the answer must come without dissolving the crystal.' },
    { kind: 'para', text: 'Stand back from the three spin benches for one breath, because together they form a neat little ladder of listeners. NMR hears nuclei that carry spin, and it wants the biggest magnet in the hall. EPR hears the electrons’ own spin, and only when one electron is left alone. Mössbauer hears a chosen nucleus through a gamma photon, and only in a solid. Three benches, three spinners, three completely different dials — and none of them overlaps another. When an exam question hands you a spinner — a nucleus, an electron, an isotope — walk this ladder first and the bench picks itself.' },
    { kind: 'heading', text: 'Colors, Gradients, and Mass: UV-vis, NQR, MS' },
    { kind: 'para', text: 'Back to the light hall for the colorful family. Seat 10.4 taught you that UV-vis photons jump electrons between orbitals. In a metal complex the d orbitals sit split apart by the surrounding ligands. An electron hopping between two of those d levels — a d–d transition — drinks a visible photon. That drink is why complexes wear colors at all: the survivor of the drink is what your eye receives. Alongside ride the charge-transfer bands — an electron leaping wholesale from ligand to metal, or the reverse. Those leaps are enormous, so charge-transfer bands are intense, far louder than the modest d–d drinks. Reach for UV-vis when the sample is colored, or when you need a cheap, sensitive count of how much of it is there.' },
    { kind: 'para', text: 'The strangest bench in the hall needs no magnet at all. Some nuclei are lopsided: a nucleus with spin I greater than one half carries an uneven nuclear charge — a quadrupole nucleus. Such a nucleus tunes itself, inside the electric-field gradient of its own surroundings, to a frequency that no external field sets. That self-tuned listening is NQR — nuclear quadrupole resonance — the census’s magnet-free family. Its named witness is ³⁵Cl in chlorides. The chlorine nucleus reports the bonding it lives in — dry solid, no magnet in the room. Reach for NQR when the sample is a chloride solid and the question is what environment that chlorine actually sits in.' },
    { kind: 'para', text: 'The heaviest bench does not listen at all — it weighs. Mass spectrometry charges a molecule, flings it down a vacuum track, and reads its mass-to-charge ratio, written m/z. Two kinds of peak come back. The molecular ion is the whole molecule, charged and counted — the mass itself. The fragments are the crumbs of its breaking, and their pattern is a structural clue. But MS hands you one gift no other bench can: the isotope fingerprint. Chlorine’s two flavors, ³⁵Cl and ³⁷Cl, walk the world as 75.8 and 24.2 parts in every hundred. So one chlorine in a molecule splits its molecular-ion peak into a pair standing 3 : 1. Bromine’s flavors come almost even, so its pair stands 1 : 1. Reach for MS when you need the mass — and let the fingerprint name the halogen for free.' },
    { kind: 'figure', caption: 'the isotope fingerprint as twin bar pairs: one chlorine reads M : M+2 = 3 : 1, one bromine reads 1 : 1.', svg: fphys10O(680, 384, 'The isotope fingerprint: two mini mass spectra side by side, the chlorine panel with an M bar three times the height of its M+2 bar and the 75.8 to 24.2 note above, the bromine panel with two equal bars, and a verdict strip naming both stamps', [
      t10o(340, 26, 'the isotope fingerprint — the M and M+2 pair names the halogen', 15, f10O.ink, 'middle', '700'),
      b10o(40, 48, 290, 240, f10O.white, f10O.sep, 8),
      t10o(185, 74, 'one chlorine — Cl 3 : 1', 13, f10O.amber, 'middle', '700'),
      t10o(185, 98, '³⁵Cl 75.8 · ³⁷Cl 24.2', 11, f10O.tealInk, 'middle', '700'),
      t10o(185, 116, 'parts in every 100', 10, f10O.mid, 'middle'),
      l10o(70, 240, 300, 240, f10O.ink, 1.8),
      b10o(110, 132, 60, 108, f10O.amber, f10O.amber, 4), t10o(140, 126, '3', 12, f10O.ink, 'middle', '700'),
      b10o(210, 204, 60, 36, f10O.amber, f10O.amber, 4), t10o(240, 198, '1', 12, f10O.ink, 'middle', '700'),
      t10o(140, 258, 'M', 11.5, f10O.ink, 'middle', '700'), t10o(240, 258, 'M+2', 11.5, f10O.ink, 'middle', '700'),
      a10o(70, 274, 295, 274, f10O.ink, 1.5), t10o(185, 286, 'm/z →', 10, f10O.ink, 'middle'),
      b10o(350, 48, 290, 240, f10O.white, f10O.sep, 8),
      t10o(495, 74, 'one bromine — Br 1 : 1', 13, f10O.red, 'middle', '700'),
      t10o(495, 98, 'two flavors, nearly even shares', 11, f10O.tealInk, 'middle', '700'),
      t10o(495, 116, 'so the pair stands equal', 10, f10O.mid, 'middle'),
      l10o(380, 240, 610, 240, f10O.ink, 1.8),
      b10o(420, 180, 60, 60, f10O.red, f10O.red, 4), t10o(450, 174, '1', 12, f10O.ink, 'middle', '700'),
      b10o(520, 180, 60, 60, f10O.red, f10O.red, 4), t10o(550, 174, '1', 12, f10O.ink, 'middle', '700'),
      t10o(450, 258, 'M', 11.5, f10O.ink, 'middle', '700'), t10o(550, 258, 'M+2', 11.5, f10O.ink, 'middle', '700'),
      a10o(380, 274, 605, 274, f10O.ink, 1.5), t10o(495, 286, 'm/z →', 10, f10O.ink, 'middle'),
      b10o(40, 312, 600, 56, f10O.panel, f10O.amber, 8),
      t10o(340, 334, 'the pair sits two mass units apart; the height ratio names the halogen', 12.5, f10O.ink, 'middle', '700'),
      t10o(340, 356, 'chlorine 3 : 1 — bromine 1 : 1 — the isotope fingerprint', 12, f10O.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The third figure draws the fingerprint as twin bar pairs on a shared m/z scale. In the chlorine panel the M bar towers three units tall. The M+2 bar, two mass units up, stands one unit — the 3 : 1 stamp, born from 75.8 against 24.2. In the bromine panel the two bars stand equal — the 1 : 1 stamp. Notice what the figure teaches without saying it: the fingerprint is free. You did not run a special isotope experiment. The halogen announced itself inside an ordinary mass spectrum. Read the pair, quote the ratio, name the atom — that is the census habit in one glance.' },
    { kind: 'heading', text: 'Surfaces and Sight: XPS and the Microscopes' },
    { kind: 'para', text: 'Two benches remain, and they answer questions the others cannot even ask. First, the electron bench. Electron spectroscopy — XPS, also called ESCA — measures the binding energy. That is the energy needed to tear a core electron clean out of its atom, quoted in electronvolts. Core electrons sit deep, hugging the nucleus, and their binding energy shifts slightly when the atom’s net charge changes. A more positive atom holds its core electrons tighter, and the eV number climbs. So the binding energy names the oxidation state at the surface — the same metal at two states reports two different eV addresses. Reach for XPS when the question is “which oxidation state lives at the surface?”' },
    { kind: 'callout', tone: 'definition', title: 'The core binding energy, defined', text: 'The CORE BINDING ENERGY of an atom is the energy required to remove one of its inner-shell electrons completely. X-ray photoelectron spectroscopy (XPS, also called ESCA) measures it in electronvolts. Because core electrons feel the atom’s net charge, the binding energy shifts measurably between oxidation states. The eV address names the state sitting at the surface. In five-year-old words: an atom holds its innermost electrons like a fist holds marbles. A more positively charged atom squeezes harder. Measuring the squeeze — in eV — tells you which atom-state you are holding.' },
    { kind: 'para', text: 'Last bench, and the most human: the seeing register. The scanning electron microscope — SEM — sweeps a fine beam across a surface and reads the electrons that bounce back. It reports surface topology: the hills, the grains, the cracks, what the outside of the sample looks like. The transmission electron microscope — TEM — fires its beam through a thin slice instead and reads what survives the crossing. It reports the lattice itself: the planes of atoms, the crystal’s inner architecture, down to the lattice scale where chemistry becomes geometry. SEM is the skin camera. TEM is the bone scanner. Reach for the microscopes when the question is not “what is it?” but “what does it look like?”' },
    { kind: 'heading', text: 'The Decision Table: An Unknown Arrives' },
    { kind: 'para', text: 'Every family now has its name, its read, its witness, and its “reach for it when” line. Fold all ten into one table — the exam’s favorite format and the working lab’s habit. Read the left column as the clue your unknown shows you. The middle column names the bench you walk to. The right column carries the witness you quote when you arrive. Run the table top to bottom and you have rehearsed every “which technique?” question the census can pose.' },
    { kind: 'table', caption: 'the decision table — the clue your unknown shows, the bench you walk to, and the witness you quote on arrival', head: ['the unknown shows…', 'ask…', 'the witness you quote'], rows: [
      ['a broad band at 3200–3600 or a sharp band at 1650–1750 cm⁻¹', 'IR', 'functional groups: O–H 3200–3600, C=O 1650–1750 cm⁻¹'],
      ['a symmetric, nonpolar bond that IR refuses to see', 'Raman', 'scattered light: Rayleigh unchanged, Stokes red-shifted, anti-Stokes blue-shifted'],
      ['a straight, centrosymmetric molecule such as CO₂', 'IR + Raman', 'mutual exclusion — the twins split every vibration, no band shared'],
      ['hydrogens or carbons to count and place', 'NMR', 'chemical shift δ in ppm, TMS pinned at 0'],
      ['a hint of unpaired spin — radicals, Mn²⁺, Cu²⁺', 'EPR', 'unpaired electrons only, g 2.0023 for the free electron'],
      ['an iron compound of unknown state', 'Mössbauer', '⁵⁷Fe 14.4 keV recoil-free; isomer shift + quadrupole splitting'],
      ['a colored metal complex', 'UV-vis', 'd–d transitions make the color; charge-transfer bands make it intense'],
      ['a dry chloride solid and no magnet wanted', 'NQR', 'quadrupole nuclei, I > ½, self-tuned; ³⁵Cl in chlorides'],
      ['a mass to weigh, a halogen to name', 'MS', 'm/z — molecular ion + fragments; isotope fingerprints Cl 3 : 1, Br 1 : 1'],
      ['which oxidation state sits at the surface', 'electron spectroscopy (XPS)', 'core binding energies in eV name the oxidation state'],
      ['what the outside or the lattice looks like', 'microscopy', 'SEM surface topology; TEM lattice scale'],
    ] },
    { kind: 'para', text: 'Notice the table’s quiet honesty: one clue often lights up two rows, and that is not a flaw but the design. The census is not ten strangers in a room; it is one team with overlapping turf. IR and Raman split the vibrations between them. NMR and EPR split the spins. MS alone names masses and halogens; XPS alone names surface states. And in an exam answer, naming the bench AND its witness is what separates a mark from a shrug. “IR, because the C=O window at 1650–1750 cm⁻¹ would show” scores. “IR” alone does not.' },
    { kind: 'figure', caption: 'the decision flowchart: an unknown arrives and its clues route it to the bench that answers — the census as a workflow.', svg: fphys10O(680, 470, 'The decision flowchart: a start pill reading an unknown arrives, fanning to ten numbered cells, each carrying a question about the unknown and an arrow to a named instrument pill from IR to SEM and TEM', [
      t10o(340, 24, 'the census flowchart — the clues choose the bench', 15, f10O.ink, 'middle', '700'),
      b10o(250, 40, 180, 30, f10O.teal, f10O.teal, 15),
      t10op(340, 60, 'an unknown arrives', 12.5, f10O.white, 'middle', '700'),
      a10o(300, 70, 190, 92, f10O.ink, 1.8), a10o(380, 70, 490, 92, f10O.ink, 1.8),
      b10o(40, 96, 290, 54, f10O.white, f10O.sep, 8), c10o(58, 114, 12, f10O.paper, f10O.ink, 1.5), t10o(58, 118, '1', 11, f10O.ink, 'middle', '700'), t10o(78, 112, 'bands smell of O–H', 10.5, f10O.ink, 'start'), t10o(78, 128, 'or C=O groups?', 10.5, f10O.mid, 'start'), a10o(196, 123, 214, 123, f10O.ink, 1.5), b10o(218, 110, 100, 26, f10O.green, f10O.green, 13), t10op(268, 127, 'IR', 11.5, f10O.white, 'middle', '700'),
      b10o(40, 160, 290, 54, f10O.white, f10O.sep, 8), c10o(58, 178, 12, f10O.paper, f10O.ink, 1.5), t10o(58, 182, '2', 11, f10O.ink, 'middle', '700'), t10o(78, 176, 'a symmetric bond', 10.5, f10O.ink, 'start'), t10o(78, 192, 'that IR misses?', 10.5, f10O.mid, 'start'), a10o(196, 187, 214, 187, f10O.ink, 1.5), b10o(218, 174, 100, 26, f10O.teal, f10O.teal, 13), t10op(268, 191, 'Raman', 11.5, f10O.white, 'middle', '700'),
      b10o(40, 224, 290, 54, f10O.white, f10O.sep, 8), c10o(58, 242, 12, f10O.paper, f10O.ink, 1.5), t10o(58, 246, '3', 11, f10O.ink, 'middle', '700'), t10o(78, 240, 'count the H and C', 10.5, f10O.ink, 'start'), t10o(78, 256, 'addresses?', 10.5, f10O.mid, 'start'), a10o(196, 251, 214, 251, f10O.ink, 1.5), b10o(218, 238, 100, 26, f10O.amber, f10O.amber, 13), t10op(268, 255, 'NMR', 11.5, f10O.white, 'middle', '700'),
      b10o(40, 288, 290, 54, f10O.white, f10O.sep, 8), c10o(58, 306, 12, f10O.paper, f10O.ink, 1.5), t10o(58, 310, '4', 11, f10O.ink, 'middle', '700'), t10o(78, 304, 'an unpaired spin', 10.5, f10O.ink, 'start'), t10o(78, 320, 'suspected?', 10.5, f10O.mid, 'start'), a10o(196, 315, 214, 315, f10O.ink, 1.5), b10o(218, 302, 100, 26, f10O.orange, f10O.orange, 13), t10op(268, 319, 'EPR', 11.5, f10O.white, 'middle', '700'),
      b10o(40, 352, 290, 54, f10O.white, f10O.sep, 8), c10o(58, 370, 12, f10O.paper, f10O.ink, 1.5), t10o(58, 374, '5', 11, f10O.ink, 'middle', '700'), t10o(78, 368, 'iron in the', 10.5, f10O.ink, 'start'), t10o(78, 384, 'sample?', 10.5, f10O.mid, 'start'), a10o(196, 379, 214, 379, f10O.ink, 1.5), b10o(218, 366, 100, 26, f10O.red, f10O.red, 13), t10op(268, 383, 'Mössbauer', 11.5, f10O.white, 'middle', '700'),
      b10o(350, 96, 290, 54, f10O.white, f10O.sep, 8), c10o(368, 114, 12, f10O.paper, f10O.ink, 1.5), t10o(368, 118, '6', 11, f10O.ink, 'middle', '700'), t10o(388, 112, 'a colored metal', 10.5, f10O.ink, 'start'), t10o(388, 128, 'complex?', 10.5, f10O.mid, 'start'), a10o(506, 123, 524, 123, f10O.ink, 1.5), b10o(528, 110, 100, 26, f10O.mid, f10O.mid, 13), t10op(578, 127, 'UV-vis', 11.5, f10O.white, 'middle', '700'),
      b10o(350, 160, 290, 54, f10O.white, f10O.sep, 8), c10o(368, 178, 12, f10O.paper, f10O.ink, 1.5), t10o(368, 182, '7', 11, f10O.ink, 'middle', '700'), t10o(388, 176, 'a dry chloride', 10.5, f10O.ink, 'start'), t10o(388, 192, 'solid?', 10.5, f10O.mid, 'start'), a10o(506, 187, 524, 187, f10O.ink, 1.5), b10o(528, 174, 100, 26, f10O.tealInk, f10O.tealInk, 13), t10op(578, 191, 'NQR', 11.5, f10O.white, 'middle', '700'),
      b10o(350, 224, 290, 54, f10O.white, f10O.sep, 8), c10o(368, 242, 12, f10O.paper, f10O.ink, 1.5), t10o(368, 246, '8', 11, f10O.ink, 'middle', '700'), t10o(388, 240, 'weigh it, name', 10.5, f10O.ink, 'start'), t10o(388, 256, 'the halogens?', 10.5, f10O.mid, 'start'), a10o(506, 251, 524, 251, f10O.ink, 1.5), b10o(528, 238, 100, 26, f10O.amber, f10O.amber, 13), t10op(578, 255, 'MS', 11.5, f10O.white, 'middle', '700'),
      b10o(350, 288, 290, 54, f10O.white, f10O.sep, 8), c10o(368, 306, 12, f10O.paper, f10O.ink, 1.5), t10o(368, 310, '9', 11, f10O.ink, 'middle', '700'), t10o(388, 304, 'which oxidation', 10.5, f10O.ink, 'start'), t10o(388, 320, 'state at the top?', 10.5, f10O.mid, 'start'), a10o(506, 315, 524, 315, f10O.ink, 1.5), b10o(528, 302, 100, 26, f10O.teal, f10O.teal, 13), t10op(578, 319, 'XPS', 11.5, f10O.white, 'middle', '700'),
      b10o(350, 352, 290, 54, f10O.white, f10O.sep, 8), c10o(368, 370, 12, f10O.paper, f10O.ink, 1.5), t10o(368, 374, '10', 11, f10O.ink, 'middle', '700'), t10o(388, 368, 'what does it look', 10.5, f10O.ink, 'start'), t10o(388, 384, 'like, up close?', 10.5, f10O.mid, 'start'), a10o(506, 379, 524, 379, f10O.ink, 1.5), b10o(528, 366, 100, 26, f10O.green, f10O.green, 13), t10op(578, 383, 'SEM · TEM', 11.5, f10O.white, 'middle', '700'),
      b10o(40, 414, 600, 42, f10O.panel, f10O.teal, 8),
      t10o(340, 432, 'the census is a workflow — one sample often meets three benches or more', 12.5, f10O.ink, 'middle', '700'),
      t10o(340, 449, 'cheap broad questions first, specialists only when a clue calls them', 12, f10O.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The fourth figure turns the table into a flow. An unknown arrives at the top pill. Each numbered branch below is a question you ask of the clue in your hand. Each arrow lands on the bench that answers it — the badges marking the route. Follow one path: a fat band inside the C=O window routes to IR. Follow another: equal M and M+2 peaks route to MS and convict bromine at 1 : 1. The flowchart is not decoration. It is the decision table wearing shoes. Examiners draw this exact branching when they set “suggest a technique” items — you have walked the route before they ask.' },
    { kind: 'heading', text: 'The Census as a Workflow' },
    { kind: 'para', text: 'Watch the census work as one workflow, because real identification never rests on one bench. A vial arrives, colorless and silent. IR first: a sharp band inside 1650–1750 cm⁻¹ — a C=O lives here. MS next: a clean molecular ion, and its M, M+2 pair stands tall-then-short at 3 : 1 — one chlorine, announced free of charge. NMR third: the address book counts four hydrogens in one neighborhood and none anywhere else. UV-vis, glanced at in passing: nothing colored, no d–d story to tell. The reports agree, and the sample is named without a single argument. Cheap, broad questions first. Specialists only when a clue calls them. And the verdict is whatever the witnesses agree on.' },
    { kind: 'para', text: 'Why does order matter so much in the workflow? Because benches cost different things. IR is cheap, fast, and non-destructive — the pulse check of the hall, and it usually points the search. MS is cheap enough to run early too, and it pays double: a mass and a halogen name in one spectrum. NMR takes more sample and more time, so it earns its slot once the group clues are known. The specialists — EPR, Mössbauer, NQR, XPS — wait until a clue calls them, because each answers one narrow question superbly. And nothing in the census destroys the sample on the way through, so the same vial can visit bench after bench until the witnesses agree. That is the craft the exam line hides: not ten machines, but one sensible queue.' },
    { kind: 'para', text: 'And keep the census’s boundaries honest, because every family goes quiet outside its own question. EPR cannot hear paired electrons, however loud the sample shouts. NQR needs a quadrupole nucleus — spin I greater than one half — or there is nothing in the sample to tune itself. Mössbauer needs the right isotope sitting in a solid, or the gamma photon finds no door to knock on. UV-vis needs something to drink its light; a fully transparent sample tells it nothing at all. The census names candidates and cross-examines witnesses; it rarely convicts on one voice alone. Two benches agreeing beat one bench shouting — in the laboratory, and in the mark scheme.' },
    { kind: 'para', text: 'Look back at the doctor one last time. The pulse was IR — quick, cheap, first through the door. The X-ray was the microscope bench, seeing structure straight. The blood panel was MS and NMR and the rest — chemistry counted, address by address. You came in with ten strange names on a syllabus line. You leave with a hall you can navigate: ten families, ten reads, ten witnesses, one decision table, one workflow. When the exam hands you an unknown now, you will not guess. You will do what the doctor does — run the battery, read the ledgers together, and say the name.' },
    { kind: 'callout', tone: 'exam', title: 'The syllabus line, verbatim', text: 'This census is a named syllabus item — the CSIR-NET Chemical Science register reads: Characterisation of inorganic compounds by IR, Raman, NMR, EPR, Mössbauer, UV-vis, NQR, MS, electron spectroscopy and microscopic techniques. Exam questions hand you a compound and a technique and ask what the witness would say — learn the ONE-sentence read of each family and its witness number, and the line answers itself.' },
    { kind: 'terms', items: [
      { term: 'Raman shift', def: 'the change in wavenumber a scattered photon carries away — zero for Rayleigh, positive and red-shifted (less energy) for Stokes, negative and blue-shifted (more energy) for anti-Stokes. One shift, one vibration.' },
      { term: 'chemical shift (δ)', def: 'a nucleus’s resonance position in ppm, measured from TMS pinned at 0 — the address book entries of NMR, one line per neighborhood.' },
      { term: 'g-value', def: 'the pure number naming a spin’s magnetic character. The free electron anchors the register at g = 2.0023; radicals and metal ions land whisker-close.' },
      { term: 'isomer shift', def: 'the Mössbauer reading of how far the 14.4 keV ⁵⁷Fe line sits from its zero — electron density at the nucleus, and therefore the oxidation state.' },
      { term: 'quadrupole splitting', def: 'the pulling apart of the Mössbauer line in an electric-field gradient — the symmetry and spin state around the nucleus, read as a doublet.' },
      { term: 'd–d transition', def: 'an electron hop between split d levels in a metal complex. It drinks a visible photon; the survivor of the drink is the color you see.' },
      { term: 'charge-transfer band', def: 'the wholesale leap of an electron from ligand to metal (or the reverse) in a complex — a huge jump, so an intense UV-vis band.' },
      { term: 'mass-to-charge (m/z)', def: 'the mass spectrometer’s reading: the ion’s mass over its charge. The molecular ion gives the mass; the fragments give the crumbs.' },
      { term: 'core binding energy', def: 'the energy to tear out a core electron, quoted in eV by XPS. It shifts with the atom’s net charge, and so names the surface oxidation state.' },
      { term: 'quadrupole nucleus', def: 'a nucleus with spin I > ½ and an uneven charge. It tunes itself in its own electric-field gradient, no magnet; ³⁵Cl in chlorides is the named witness.' },
    ] },
    { kind: 'exercises', title: 'Work the census', sets: [
      { level: 'L2', questions: [
        { q: 'A lab sends you an iron compound and its Mössbauer scan. The source is ⁵⁷Fe emitting its famous gamma, absorbed recoil-free. Name what the isomer shift reports, and what the quadrupole splitting reports. Then say why the two together name the iron’s state without dissolving the crystal.',
          solution: 'Sol. Set the census line first: Mössbauer is the iron family, and its witness is the recoil-free ⁵⁷Fe gamma at 14.4 keV. Recoil-free means the nuclei stay locked in solids, so no backward kick steals energy and the line stays sharp. Now, read the isomer shift: it reports the electron density at the nucleus, and electron density tracks oxidation state. The same iron at two states sits at two different shift positions. So, read the quadrupole splitting: the line splits when the nucleus feels an electric-field gradient. The size of the split names the symmetry and spin state around the iron. So, combine the pair: one number for the oxidation state, one for the symmetry. The crystal never dissolved, never touched — and the two readings together name the state. Hence, the isomer shift names the oxidation state and the quadrupole splitting names the field gradient — together they name the iron’s state.',
          answer: 'isomer shift → electron density → oxidation state; quadrupole splitting → field gradient → symmetry and spin state — all read off the 14.4 keV ⁵⁷Fe line',
          figures: [{ caption: 'the Mössbauer ledger: the 14.4 keV recoil-free ⁵⁷Fe gamma feeding the isomer shift and the quadrupole splitting — two readings that name iron’s state.', svg: fphys10O(640, 310, 'The Mössbauer ledger: a box for the 14.4 keV recoil-free gamma, a box for the isomer shift reporting electron density and oxidation state, a box for the quadrupole splitting reporting field gradient and symmetry, and a teal verdict strip naming the iron state', [
            t10o(320, 24, 'the Mössbauer ledger — one nucleus, two readings', 14.5, f10O.ink, 'middle', '700'),
            b10o(40, 44, 560, 44, f10O.white, f10O.sep, 6),
            t10o(320, 64, 'the gamma: ⁵⁷Fe sends 14.4 keV, recoil-free', 12.5, f10O.ink, 'middle', '700'),
            t10o(320, 80, 'the solid holds the nucleus still — no blur, a sharp line', 11, f10O.tealInk, 'middle'),
            a10o(320, 90, 320, 100, f10O.ink, 2),
            b10o(40, 104, 560, 44, f10O.white, f10O.sep, 6),
            t10o(320, 124, 'isomer shift — the line’s position moves with electron density', 12.5, f10O.ink, 'middle', '700'),
            t10o(320, 140, 'electron density at the nucleus → the oxidation state', 11, f10O.tealInk, 'middle'),
            a10o(320, 150, 320, 160, f10O.ink, 2),
            b10o(40, 164, 560, 44, f10O.white, f10O.sep, 6),
            t10o(320, 184, 'quadrupole splitting — the line splits in a field gradient', 12.5, f10O.ink, 'middle', '700'),
            t10o(320, 200, 'the split names the symmetry and spin state around the iron', 11, f10O.tealInk, 'middle'),
            a10o(320, 210, 320, 220, f10O.ink, 2),
            b10o(40, 224, 560, 44, f10O.panel, f10O.teal, 6),
            t10o(320, 244, 'two readings from one nucleus — iron’s state named, sample untouched', 12.5, f10O.ink, 'middle', '700'),
            t10o(320, 260, 'the census family that answers which iron is this', 11, f10O.tealInk, 'middle'),
          ]) }] },
        { q: 'A mass spectrum shows a molecular-ion pair: a tall peak at M, and a short one two units up at M+2, heights near three to one. The lab suspects one chlorine. Compute the ratio from the honest numbers: ³⁵Cl at 75.8 parts, ³⁷Cl at 24.2 parts in every 100. Say what the pair is telling you.',
          solution: 'Sol. Name the two peaks first: M is built from molecules holding ³⁵Cl. M+2 is built from molecules holding ³⁷Cl — two mass units heavier, one peak per flavor. Now, take the register numbers: 75.8 of every 100 chlorine atoms are ³⁵Cl, and 24.2 of every 100 are ³⁷Cl. So, divide the tall by the short: 75.8 ÷ 24.2 = 3.13, which rounds to the famous 3 : 1. So, match the fingerprint: one chlorine atom gives M : M+2 = 3 : 1. Bromine would have stood even at 1 : 1, so the pair convicts chlorine. Hence, 75.8 ÷ 24.2 = 3.13 ≈ 3 : 1 — the chlorine isotope fingerprint, computed and quoted.',
          answer: '75.8 ÷ 24.2 = 3.13 ≈ 3 : 1 — one chlorine atom; the M/M+2 pair is the chlorine fingerprint',
          figures: [{ caption: 'the chlorine walk: M and M+2 from 75.8 and 24.2 parts in a hundred — 75.8 ÷ 24.2 = 3.13 ≈ 3 : 1.', svg: fphys10O(640, 310, 'The chlorine walk: a box for the M peak from 35Cl at 75.8 in 100, a box for the M+2 peak from 37Cl at 24.2 in 100, a box computing 75.8 divided by 24.2 equals 3.13, and a teal verdict strip rounding to 3 to 1', [
            t10o(320, 24, 'the chlorine walk — computing 3 : 1 from honest parts', 14.5, f10O.ink, 'middle', '700'),
            b10o(40, 44, 560, 44, f10O.white, f10O.sep, 6),
            t10o(320, 64, 'M peak — molecules holding ³⁵Cl: 75.8 of every 100', 12.5, f10O.ink, 'middle', '700'),
            t10o(320, 80, 'the lighter flavor, the taller peak', 11, f10O.tealInk, 'middle'),
            a10o(320, 90, 320, 100, f10O.ink, 2),
            b10o(40, 104, 560, 44, f10O.white, f10O.sep, 6),
            t10o(320, 124, 'M+2 peak — molecules holding ³⁷Cl: 24.2 of every 100', 12.5, f10O.ink, 'middle', '700'),
            t10o(320, 140, 'two mass units heavier, the shorter peak', 11, f10O.tealInk, 'middle'),
            a10o(320, 150, 320, 160, f10O.ink, 2),
            b10o(40, 164, 560, 44, f10O.white, f10O.sep, 6),
            t10o(320, 184, 'divide the tall by the short: 75.8 ÷ 24.2 = 3.13', 12.5, f10O.ink, 'middle', '700'),
            t10o(320, 200, 'the ratio of flavors, straight from the register', 11, f10O.tealInk, 'middle'),
            a10o(320, 210, 320, 220, f10O.ink, 2),
            b10o(40, 224, 560, 44, f10O.panel, f10O.teal, 6),
            t10o(320, 244, '3.13 rounds to 3 : 1 — the chlorine fingerprint', 12.5, f10O.ink, 'middle', '700'),
            t10o(320, 260, 'bromine’s pair would have stood equal — 1 : 1', 11, f10O.tealInk, 'middle'),
          ]) }] },
        { q: 'Seat 10.3 told you CO₂’s symmetric stretch stays silent in IR. Raman disagrees — the same vibration shines there. Explain the mutual exclusion law, name what makes CO₂ eligible for it, and say what the law makes IR and Raman to each other.',
          solution: 'Sol. Name the eligibility first: CO₂ is centrosymmetric — a straight O=C=O with a centre of symmetry at the carbon. That centre is a point you can flip the whole molecule through, atom for atom, and land it back on itself. Now, state the law: in a centrosymmetric molecule, no vibration is active in both IR and Raman. Whatever changes the dipole stays Raman-silent. Whatever leaves the dipole untouched stays IR-silent. So, apply it: the symmetric stretch keeps the dipole at zero through the whole wiggle, so IR never drinks it. It still changes the scattered-light bookkeeping, so it shines in Raman. The asymmetric stretch changes the dipole, so IR drinks it, and Raman refuses it. Hence, mutual exclusion makes IR and Raman complementary witnesses — between the two twins, every vibration of CO₂ is caught exactly once.',
          answer: 'centrosymmetric CO₂ obeys mutual exclusion — IR-active is Raman-inactive and the reverse; the twins between them catch every vibration exactly once' },
      ] },
      { level: 'L4', questions: [
        { q: 'Three vials land on your bench: one holds Mn²⁺, one holds Cu²⁺, and one holds a dye whose electrons are all paired. Which vials will an EPR spectrometer hear, which stays silent, and what number anchors the register you quote?',
          solution: 'Sol. State the family rule first: EPR listens to unpaired electrons only. A paired spin cancels its own magnetism and stays silent, whatever else the sample does. Now, sort the vials: Mn²⁺ and Cu²⁺ each carry unpaired d electrons, so both sing. The all-paired dye has nothing unpaired, so EPR hears nothing from it. So, quote the anchor: the free electron sits at g = 2.0023, and real radicals and ions land whisker-close to it. The g-value is the register you read every field against. Hence, Mn²⁺ and Cu²⁺ show EPR signals near g 2.0023, and the paired-electron dye stays EPR-silent — no unpaired electron to listen to.',
          answer: 'Mn²⁺ and Cu²⁺ sing near g 2.0023; the all-paired dye stays EPR-silent — no unpaired electron to hear' },
        { q: 'An NMR bench reports a proton at δ 3.4 ppm, with TMS pinned at zero. Explain what the ppm scale measures, why TMS owns the zero, and what question this bench answers that IR cannot.',
          solution: 'Sol. Name the scale first: the chemical shift δ reports a proton’s resonance position in ppm — parts per million of the spectrometer’s frequency. Tiny frequency differences become small friendly numbers you can compare across machines. Now, defend the zero: TMS — tetramethylsilane — holds δ = 0 by convention. Its twelve equivalent hydrogens give one sharp reference line, and almost every organic proton sits at a readable distance from it. So, read the bench: δ 3.4 ppm places that proton’s neighborhood. The full run of δ values is the hydrogen and carbon address book — who lives where, and how many at each address. IR, by contrast, hears functional groups, not addresses. Hence, NMR answers “which hydrogens sit where, and how many” — the address book IR cannot write.',
          answer: 'δ in ppm measures position from the TMS zero; NMR gives the H/C address book — which hydrogens where — which IR cannot' },
        { q: 'Run the decision table. An unknown shows a sharp IR band inside 1650–1750 cm⁻¹. Its mass spectrum shows M and M+2 peaks standing equal. Its solution is tinted by d–d color. Name each clue’s bench and the reading it hands back, then say which halogen the isotope pair convicts.',
          solution: 'Sol. Take the clues in order, table first. Clue one: a sharp band inside the C=O window 1650–1750 cm⁻¹ — walk to IR, and the reading is a carbonyl functional group. Now, clue two: M and M+2 standing equal — walk to MS, and the reading is the bromine fingerprint 1 : 1. Chlorine would have read 3 : 1, from its 75.8 against 24.2. So, clue three: a tint carried by d–d transitions — walk to UV-vis. The reading is a metal complex wearing its color from the split d levels. Hence, the benches vote IR plus MS plus UV-vis, and the equal mass pair convicts bromine at 1 : 1. The census has named the sample without a single deep dive.',
          answer: 'IR → C=O (1650–1750 cm⁻¹); MS → bromine at 1 : 1; UV-vis → d–d color — bromine convicted by the isotope pair' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'In Raman scattering, the line that comes back with unchanged energy is the —',
        options: ['Rayleigh line — scattered with zero shift', 'Stokes line — red-shifted, less energy', 'anti-Stokes line — blue-shifted, more energy', 'mutual-exclusion line — shared with IR', 'TMS line — the zero of the scale'],
        answer: 0,
        explain: 'Rayleigh scattering returns photons with zero Raman shift — energy unchanged — so option A is the pinned line. Option B is the Stokes line, which pays one vibration and returns red-shifted. Option C is anti-Stokes, which leaves from an already-awake vibration and returns richer. Option D invents a line: mutual exclusion is a rule about IR and Raman never sharing bands, not a spectral line. Option E drags in NMR’s TMS zero, which belongs to a different family entirely.' },
      { q: 'On the NMR chemical-shift scale, the substance pinned at δ = 0 is —',
        options: ['chloroform, a common solvent', 'water, the universal solvent', 'benzene, the six-ring', 'tetramethylsilane (TMS), the reference', 'the sample itself, by definition'],
        answer: 3,
        explain: 'The register pins TMS — tetramethylsilane — at δ = 0, option D; its twelve equivalent hydrogens give one sharp reference line. Option A and option C are ordinary compounds that sit at nonzero shifts on the scale. Option B is not the organic reference at all — water is not where the zero lives. Option E is circular reasoning: the sample is what is being measured, never its own zero.' },
      { q: 'The Mössbauer workhorse for iron studies is the recoil-free gamma of —',
        options: ['³⁵Cl at 75.8 percent abundance', '⁵⁷Fe at 14.4 keV', 'Cu²⁺ at g 2.0023', '⁵⁷Fe at 3 : 1 intensity', 'TMS at zero ppm'],
        answer: 1,
        explain: 'The pinned witness is the ⁵⁷Fe gamma at 14.4 keV, absorbed recoil-free — option B. Option A quotes chlorine’s isotope numbers, which belong to the MS fingerprint, not to gamma absorption. Option C mixes families: g 2.0023 is EPR’s free-electron anchor, not a gamma energy. Option D welds a ratio onto an isotope — 3 : 1 is chlorine’s mass pattern, not an intensity of anything. Option E is NMR’s reference, again the wrong bench.' },
      { q: 'A mass spectrum shows its molecular-ion pair M and M+2 in equal heights. The likeliest resident is —',
        options: ['one bromine atom — Br reads 1 : 1', 'one chlorine atom — Cl reads 3 : 1', 'one fluorine atom — F reads 3 : 1', 'a methyl group — the C–H stamp', 'no halogen at all — the pair would vanish'],
        answer: 0,
        explain: 'Bromine’s two isotopes come in nearly equal shares, so its M and M+2 peaks stand equal at 1 : 1 — option A. Option B is chlorine, whose pair reads 3 : 1 from 75.8 against 24.2 — tall, not equal. Option C invents a fluorine pattern: fluorine carries no such M+2 twin in this register. Option D invents a C–H stamp — hydrogens give no halogen pair two units apart. Option E is backwards: the equal pair is precisely the halogen’s tell, not its absence.' },
      { q: 'The g-value of the free electron — the anchor of the EPR register — reads',
        options: ['0 ppm, the TMS zero', '1 : 1, like bromine', '2.0023', '14.4 keV', '3 : 1, like chlorine'],
        answer: 2,
        explain: 'The free electron’s g-value is 2.0023 — option C — and real radicals and ions land whisker-close to it. Option A is NMR’s ppm zero, a different family’s number. Options B and E are MS isotope ratios, not spin readings. Option D is the Mössbauer gamma energy. Every wrong option is a true number from a neighboring family. That is the census’s favorite trap — quote the right witness to the right bench.' },
    ] },
  ],
}
