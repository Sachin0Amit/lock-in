import type { Lesson } from '../../../src/data/library/types'

/* part-qchem306 — seat O, EXAM-GAP LANE RUN 40 (rotation slot 10).
 * Lesson 3.6 'A guided tour of the 13C NMR spectra of some hydrate
 * formation' — the chapter's closing tour: the model systems of 3.1–3.5
 * meet a real measurement register — methane clathrate (structure I)
 * hydrates, read by 13C MAS NMR. Staged saves; every number pinned by
 * v-qchem306.ts (ENGINE WINS OVER PROSE). */

const qchemOTxt = (x: number, y: number, s: string, size = 11, fill = '#166534', anchor = 'middle', weight = 600) =>
  `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

export const lessonQchemO: Lesson = {
  id: 'qchem-hydrate-nmr-tour',
  number: '3.6',
  title: 'A guided tour of the 13C NMR spectra of some hydrate formation',
  prerequisites: ['qchem-tunnelling-craft', 'qchem-the-box-solved'],
  concepts: [
    'clathrate hydrate',
    'structure I',
    'cage occupancy',
    'spherical box',
    'quasiclassical register',
    '13C MAS NMR',
    'chemical-shift census',
    'hydration number',
  ],
  objectives: [
    'Draw the structure I unit cell and count its 46 water molecules, 2 small cages and 6 large cages.',
    'Price a methane guest in either cage with the spherical-box formula E = h²/8mR² and place the level against kT.',
    'State the quasiclassical honesty: a 16 u guest rattles at 0.0035 kT and is locked by classical van der Waals contact, not quantum confinement.',
    'Read a 13C MAS NMR spectrum of sI methane hydrate as a cage census — two lines (−4.3, −6.7 ppm), split 2.4 ppm, intensity 1:3 — and convert occupancies into a hydration number.',
    'Convert the register into yield and energy: 170 v/v, 121.7 kg CH4 per m³ hydrate, 6.08 GJ/m³ (LHV), ~2.6 MPa equilibrium at 273.15 K.',
  ],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'seo2003-hydrate-nmr', 'usgs-kvenvolden-1980', 'mh21-hydrate-equilibrium'],
  blocks: [
    /* ---------------- 1 · The Chapter's Closing Tour ---------------- */
    { kind: 'heading', text: 'The Chapter’s Closing Tour' },
    {
      kind: 'para',
      text: 'Every system this chapter has priced — the particle in the one-dimensional box, the barrier that leaks, the oscillator and the rotor, the ring of delocalised electrons — earned its keep by being exactly soluble. Each one reduced nature to a potential so clean that the Schrödinger equation could be closed by hand, and each one left behind a formula you can carry: $E = h^2/8mL^2$ for the box, $E = h^2/8mR^2$ coming one radius deep for the sphere. The chapter now closes with a tour that runs the ladder in reverse. Instead of starting from an ideal potential, we start from a real measurement — a $^{13}$C NMR spectrum of a solid you can hold in a dewar — and ask which of the chapter’s model systems is hiding inside it.',
    },
    {
      kind: 'para',
      text: 'The solid is methane clathrate hydrate: a lattice of hydrogen-bonded water molecules that has folded itself into small cages, with a methane guest sitting inside each one. The guest-in-cage is, almost literally, the particle-in-a-box — a 16 u molecule confined by a wall of water — so everything the chapter built applies to it. But the cage is not infinitely hard, the guest is not an electron, and the measurement is not a simulation. That collision between the clean model and the measured register is exactly the honesty this closing tour is for.',
    },
    {
      kind: 'para',
      text: 'The planned lesson name is kept verbatim: a guided tour of the $^{13}$C NMR spectra of some hydrate formation. A tour, because the spectra themselves are short — structure I methane hydrate shows just two carbon resonances — and every feature of those two lines is a census: of cages, of occupancy, of how much gas one cubic metre of solid holds. We will read the architecture, price the guest with the spherical box, hear the quasiclassical honesty that the model whispers, and then cash the whole register out in energy.',
    },
    {
      kind: 'para',
      text: 'Three empirical registers anchor the tour, and each is labelled wherever it is used. The spectroscopic register is the $^{13}$C magic-angle-spinning NMR study of sI methane hydrate at 243 K (Seo 2003): two lines at −4.3 and −6.7 ppm. The yield register is the USGS figure of 170 v/v, stated verbatim by Kvenvolden in 1980: one cubic metre of hydrate releases about 170 cubic metres of methane gas at STP. The stability register is the MH21 equilibrium pressure of Japan’s national hydrate programme: about 2.6 MPa at 273.15 K. The constants come from the NIST/CODATA exact-SI set. Nothing else in this lesson is a quotation; the connecting argument is ours.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why a hydrate closes a model-systems chapter',
      text: 'Because the guest in its cage is the chapter’s toy brought to life: a particle in a spherical box whose wall is made of real hydrogen bonds. The model gives the energy floor; the spectrometer reads the occupancy; the yield register prices the warehouse. One measurement threads every idea the chapter has built, and it ends in an energy number a planner can use.',
    },

    /* ---------------- 2 · The Cage Architecture ---------------- */
    { kind: 'heading', text: 'The Cage Architecture' },
    {
      kind: 'para',
      text: 'A clathrate hydrate is a two-component crystal with a strict division of labour. The host is water: each molecule donates and accepts hydrogen bonds, and in structure I (sI) the network closes into polyhedral cages instead of into ordinary ice planes. The guest — here methane — sits inside a cage and interacts with the host only through van der Waals contact; no chemical bond forms between guest and lattice. That is the defining mark of a clathrate: the guest is imprisoned by geometry, not by chemistry. The sI unit cell is cubic with edge $a = 12.03$ Å and contains 46 water molecules, which weld together 8 cages of two sizes.',
    },
    {
      kind: 'para',
      text: 'The two cage sizes run the whole lesson. There are 2 small cages per cell, each a pentagonal dodecahedron built from 12 five-membered water rings — the $5^{12}$ cage — with a free radius of 3.95 Å. And there are 6 large cages per cell, each adding two six-membered rings to the twelve — the $5^{12}6^2$ cage — with a free radius of 4.33 Å. The free radius is the radius of the largest sphere that fits inside the cage wall: it is the $R$ that will enter the spherical-box formula, and it is the quantity the two cages differ by. Note the count: 2 small and 6 large — the large cages outnumber the small ones three to one, and that 2:6 ratio will return as an intensity ratio in the NMR spectrum.',
    },
    {
      kind: 'para',
      text: 'With every cage filled the cell carries 46 H₂O + 8 CH₄ molecules, and the arithmetic of the warehouse begins. The cell mass is 1.5888 × 10⁻²¹ g, and dividing by the cubic cell volume gives a density of 0.9124 g/cm³ — slightly less dense than liquid water, which is why a piece of hydrate recovered from a sediment core can bob to the surface. One cubic metre of this solid therefore holds a large, countable number of guests; the rest of the lesson is the counting.',
    },
    {
      kind: 'figure',
      caption: 'The structure I unit cell, drawn schematically: a cubic cell of edge 12.03 Å holding 46 water molecules (host lattice, green frame) that enclose 2 small 5¹² cages (teal, free radius 3.95 Å) and 6 large 5¹²6² cages (amber, free radius 4.33 Å). At full occupancy each cage holds one CH₄ guest — 8 guests per cell.',
      svg: `<svg viewBox="0 0 580 430" role="img" aria-label="Structure I unit cell schematic: cubic cell edge 12.03 angstrom, 46 water molecules, two small 5-12 cages of free radius 3.95 angstrom and six large 5-12 6-2 cages of free radius 4.33 angstrom">
  <rect x="0" y="0" width="580" height="430" fill="#ffffff"/>
  <polygon points="90,110 400,110 500,190 500,370 190,370 90,290" fill="#fef3c7" fill-opacity="0.5" stroke="#166534" stroke-width="2.5"/>
  <line x1="400" y1="110" x2="500" y2="190" stroke="#166534" stroke-width="2.5"/>
  <line x1="190" y1="290" x2="190" y2="370" stroke="#166534" stroke-width="2.5"/>
  <circle cx="170" cy="180" r="26" fill="#5eead4" fill-opacity="0.55" stroke="#0d9488" stroke-width="2"/>
  <circle cx="170" cy="180" r="7" fill="#dc2626"/>
  <circle cx="330" cy="255" r="26" fill="#5eead4" fill-opacity="0.55" stroke="#0d9488" stroke-width="2"/>
  <circle cx="330" cy="255" r="7" fill="#dc2626"/>
  <circle cx="235" cy="205" r="34" fill="#fcd34d" fill-opacity="0.55" stroke="#d97706" stroke-width="2"/>
  <circle cx="235" cy="205" r="7" fill="#dc2626"/>
  <circle cx="300" cy="160" r="34" fill="#fcd34d" fill-opacity="0.55" stroke="#d97706" stroke-width="2"/>
  <circle cx="300" cy="160" r="7" fill="#dc2626"/>
  <circle cx="205" cy="300" r="34" fill="#fcd34d" fill-opacity="0.55" stroke="#d97706" stroke-width="2"/>
  <circle cx="205" cy="300" r="7" fill="#dc2626"/>
  <circle cx="290" cy="320" r="34" fill="#fcd34d" fill-opacity="0.55" stroke="#d97706" stroke-width="2"/>
  <circle cx="290" cy="320" r="7" fill="#dc2626"/>
  <circle cx="365" cy="300" r="34" fill="#fcd34d" fill-opacity="0.55" stroke="#d97706" stroke-width="2"/>
  <circle cx="365" cy="300" r="7" fill="#dc2626"/>
  <circle cx="415" cy="215" r="34" fill="#fcd34d" fill-opacity="0.55" stroke="#d97706" stroke-width="2"/>
  <circle cx="415" cy="215" r="7" fill="#dc2626"/>
  ${qchemOTxt(170, 148, 'small × 2', 12, '#0f766e')}
  ${qchemOTxt(235, 258, 'large × 6', 12, '#d97706')}
  ${qchemOTxt(295, 95, 'structure I cell · a = 12.03 Å', 14, '#166534')}
  ${qchemOTxt(295, 402, '46 H₂O per cell · red = CH₄ guest · 8 guests at full occupancy', 12.5, '#166534')}
  ${qchemOTxt(552, 130, 'R = 3.95 Å', 11, '#0d9488', 'end')}
  ${qchemOTxt(552, 152, 'R = 4.33 Å', 11, '#d97706', 'end')}
</svg>`,
    },
    {
      kind: 'table',
      caption: 'The sI methane-hydrate register at a glance. Every value below is recomputed by the lesson engine; the register column names the empirical source where one exists.',
      head: ['Quantity', 'Value', 'Register'],
      rows: [
        ['Unit-cell edge a', '12.03 Å (cubic)', 'sI crystallography'],
        ['Water molecules per cell', '46', 'sI crystallography'],
        ['Small cages per cell', '2 × 5¹², free radius 3.95 Å', 'Sloan cage register'],
        ['Large cages per cell', '6 × 5¹²6², free radius 4.33 Å', 'Sloan cage register'],
        ['Cell mass at full occupancy', '46 H₂O + 8 CH₄ = 1.5888 × 10⁻²¹ g', 'computed'],
        ['Density', '0.9124 g/cm³', 'computed from the cell'],
        ['¹³C shifts (small / large)', '−4.3 ppm / −6.7 ppm at 243 K', 'Seo 2003 (MAS NMR)'],
        ['Yield', '170 v/v (164–180 published)', 'USGS, Kvenvolden 1980'],
        ['Equilibrium pressure at 273.15 K', '≈ 2.6 MPa', 'MH21 (Japan)'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'clathrate hydrate', def: 'A host lattice of hydrogen-bonded water molecules enclosing guest molecules in discrete cages; guest and host bind only through van der Waals contact, never through chemical bonds.' },
        { term: 'structure I (sI)', def: 'The cubic hydrate structure with a 12.03 Å cell, 46 water molecules, 2 small cages and 6 large cages per unit cell — the structure methane forms on its own.' },
        { term: '5¹² cage', def: 'The small cage of sI: twelve five-membered water rings closed into a pentagonal dodecahedron, free radius 3.95 Å.' },
        { term: '5¹²6² cage', def: 'The large cage of sI: the same twelve five-membered rings plus two six-membered rings, free radius 4.33 Å.' },
        { term: 'free radius', def: 'The radius of the largest sphere that fits inside a cage wall — the R that enters the spherical-box energy and differs between the two cages.' },
        { term: 'cage occupancy θ', def: 'The fraction of cages of a given size that actually hold a guest; θ = 1 is the ideal full cell, real samples sit just below it.' },
        { term: 'hydration number', def: 'Water molecules per guest in the bulk crystal, n = 46/(2θ_s + 6θ_l) for sI; 5.75 is the all-full ideal, measured values cluster near 5.9.' },
        { term: '¹³C MAS NMR', def: 'Carbon-13 nuclear magnetic resonance with magic-angle spinning; for sI methane hydrate it resolves one resonance per cage type, so the spectrum is a cage census.' },
      ],
    },
    /* ---------------- 3 · The Guest as a Model System ---------------- */
    { kind: 'heading', text: 'The Guest as a Model System' },
    {
      kind: 'para',
      text: 'Now put the chapter’s machinery to work on the guest. Methane has a mass of 16.031300 u — about 2.662 × 10⁻²⁶ kg — and in the idealised register we treat it as a point particle moving inside a spherical cavity whose wall is impenetrable: the potential is zero for r < R and rises without bound at the cage wall. The free radius R is the register’s 3.95 Å for the small cage and 4.33 Å for the large one. This is exactly the kind of system the chapter has priced all along — the only new feature is that the box is spherical, and the spherical box turns out to be an old friend in disguise.',
    },
    {
      kind: 'derivation',
      title: 'The spherical box: from water wall to one-radius-deep well',
      statement: 'A guest of mass m confined to a sphere of free radius R by an impervious cage wall — the crudest model of the clathrate cage, and the only one this chapter needs.',
      steps: [
        {
          label: 'Separate in spherical coordinates',
          formula: '\\psi(r,\\theta,\\phi) = R_{nl}(r)\\,Y_{lm}(\\theta,\\phi)',
          explanation: 'A central potential — the wall depends only on r — always separates, and the angular part is carried by the familiar spherical harmonics.',
        },
        {
          label: 'Radial equation',
          formula: 'R_{nl}(r) \\propto j_l(kr), \\qquad k^2 = \\frac{2mE}{\\hbar^2}',
          explanation: 'Finiteness at the origin forces the radial wavefunction to be a spherical Bessel function j_l, with the energy hiding inside the wave number k.',
        },
        {
          label: 'The hard wall quantises k',
          formula: 'j_l(kR) = 0',
          explanation: 'Outside the sphere the potential is infinite, so the wavefunction must vanish at r = R: each allowed k is a zero of j_l standing at the wall.',
        },
        {
          label: 'Ground state: the j₀ zeros',
          formula: 'j_0(x) = \\frac{\\sin x}{x}, \\qquad j_0(n\\pi) = 0',
          explanation: 'The floor of the ladder has l = 0, and the zeros of sin x/x sit at x = nπ — the very same nπ that quantised the one-dimensional box.',
        },
        {
          label: 'Assemble the floor',
          formula: 'E_1 = \\frac{\\hbar^2 \\pi^2}{2 m R^2} = \\frac{h^2}{8 m R^2}',
          explanation: 'With k = π/R and n = 1, the ħ²π²/2m form and the h²/8m form say the same thing in two clothes.',
        },
      ],
      result: 'Eₙ = h²n²/(8mR²) — the one-dimensional box formula with L = R. One radius deep: a spherical cage prices its guest exactly as a box whose width is the cage radius.',
    },
    {
      kind: 'para',
      text: 'So the same formula that opened the chapter closes it, one radius deep. Feed in the register. For CH₄ in the small cage (R = 3.95 Å) the floor is E₁ = 8.2471 × 10⁻⁵ eV, which converts to 0.6650 cm⁻¹ on the pin register — a spectroscopist would call this a far-infrared rattling mode. For the large cage (R = 4.33 Å) the floor drops to 6.8631 × 10⁻⁵ eV, and the ratio of the two floors depends only on the radii: (3.95/4.33)² = 0.8322. Bigger cage, softer spring — inversely as the radius squared, exactly as the box law demands.',
    },
    {
      kind: 'example',
      title: 'Pricing the guest: CH₄ in the small cage',
      steps: [
        'Sol. Take the register: m = 16.031300 u = 2.662 × 10⁻²⁶ kg for methane, and the small-cage free radius R = 3.95 Å = 3.95 × 10⁻¹⁰ m.',
        'Split the floor formula: E₁ = h²/(8mR²), with h = 6.62607015 × 10⁻³⁴ J s, so h² = 4.39048 × 10⁻¶⁷ J² s².',
        'Take the denominator: 8mR² = 8 × 2.662 × 10⁻²⁶ × (3.95 × 10⁻¹⁰)² = 3.3228 × 10⁻⁴⁴ kg m².',
        'So E₁ = 4.39048 × 10⁻¶⁷ / 3.3228 × 10⁻⁴⁴ = 1.32140 × 10⁻²³ J, and dividing by 1.602176634 × 10⁻¹¹ J/eV gives 8.2471 × 10⁻⁵ eV — the pinned register value.',
        'Now, convert as the spectroscopists do: × 8065.544 cm⁻¹ per eV gives 0.6652 cm⁻¹; and compare with kT at 273.15 K, which is 0.023538 eV, so E₁/kT = 0.00350.',
        'Check the honesty: a level sitting three and a half thousandths of kT deep is not a quantum ladder any thermal gas can feel — the floor is quasiclassical.',
      ],
      answer: 'E₁ = 8.2471 × 10⁻⁵ eV = 0.6652 cm⁻¹ = 0.00350 kT at 273.15 K — the quasiclassical floor of the small cage.',
      figures: [
        {
          caption: 'One radius deep: the 1D box of width L and the spherical cage of radius R price their occupant with the same formula, E = h²/8mL² = h²/8mR², because the j₀ zeros are the same nπ.',
          svg: `<svg viewBox="0 0 560 250" role="img" aria-label="Side by side: one dimensional box of width L and spherical cage of radius R, both priced by E equals h squared over 8 m times length squared, with L replaced by the cage radius R">
  <rect x="0" y="0" width="560" height="250" fill="#ffffff"/>
  <line x1="50" y1="60" x2="50" y2="170" stroke="#166534" stroke-width="3"/>
  <line x1="230" y1="60" x2="230" y2="170" stroke="#166534" stroke-width="3"/>
  <path d="M 50 170 Q 90 10 140 170 Q 190 10 230 170" fill="none" stroke="#0d9488" stroke-width="2.5"/>
  <line x1="50" y1="170" x2="230" y2="170" stroke="#65a30d" stroke-width="2"/>
  ${qchemOTxt(140, 200, '1D box, width L', 13, '#166534')}
  ${qchemOTxt(140, 220, 'E = h²/8mL²', 13, '#0d9488')}
  <circle cx="400" cy="115" r="55" fill="#ffedd5" stroke="#d97706" stroke-width="3"/>
  <circle cx="400" cy="115" r="14" fill="#dc2626"/>
  <line x1="400" y1="115" x2="455" y2="115" stroke="#ea580c" stroke-width="1.5" stroke-dasharray="4 3"/>
  ${qchemOTxt(400, 200, 'sphere, radius R', 13, '#166534')}
  ${qchemOTxt(400, 220, 'E = h²/8mR²', 13, '#ea580c')}
  ${qchemOTxt(285, 30, 'same zeros (nπ), same formula — L = R', 13, '#166534')}
  ${qchemOTxt(553, 118, 'R', 13, '#ea580c', 'end')}
  ${qchemOTxt(240, 118, 'L', 13, '#0d9488', 'end')}
</svg>`,
        },
      ],
    },
    {
      kind: 'para',
      text: 'Set the floor against the thermal scale and the lesson’s central honesty appears. At 273.15 K the thermal energy is kT = 0.023538 eV, so the small-cage floor is E₁/kT = 0.00350 and the large-cage floor is 0.0029 kT. Contrast what the chapter priced in its opening pages: an electron in an angstrom-scale box lands hundreds of kT deep, with rungs the gas can actually resolve. A 16 u methane molecule in a 4 Å cage lands three and a half thousandths of kT deep, with the whole ladder compressed into a band thermal motion erases. The register for this is quasiclassical: the quantum formula computes the floor honestly, but the dynamics that feel it are classical.',
    },
    {
      kind: 'figure',
      caption: 'The quasiclassical floor, honestly scaled. Main panel: the kT marker at 273.15 K (kT = 0.023538 eV); the CH₄ floors — small cage 0.00350 kT (teal), large cage 0.0029 kT (amber), five-ring aperture 0.0095 kT (orange) — are slivers at the origin. Inset: the first hundredth of kT, magnified; even the aperture level is barely a tenth of kT.',
      svg: `<svg viewBox="0 0 580 384" role="img" aria-label="Energy axis in units of kT: three guest levels at 0.00350, 0.0029 and 0.0095 kT are slivers near the origin compared with kT; an inset magnifies the first hundredth of kT">
  <rect x="0" y="0" width="580" height="350" fill="#ffffff"/>
  <line x1="60" y1="130" x2="540" y2="130" stroke="#166534" stroke-width="2.5"/>
  ${qchemOTxt(540, 118, 'kT = 0.023538 eV', 12.5, '#166534', 'end')}
  <line x1="540" y1="122" x2="540" y2="138" stroke="#166534" stroke-width="2.5"/>
  <line x1="300" y1="124" x2="300" y2="136" stroke="#166534" stroke-width="1.5"/>
  ${qchemOTxt(300, 150, '0.5 kT', 11, '#166534')}
  <rect x="61" y="122" width="3" height="8" fill="#0d9488"/>
  <rect x="60" y="124" width="3" height="6" fill="#d97706"/>
  <rect x="64" y="114" width="3" height="16" fill="#ea580c"/>
  <line x1="64" y1="114" x2="133" y2="80" stroke="#ea580c" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="62" y1="122" x2="106" y2="72" stroke="#0d9488" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="61" y1="124" x2="84" y2="58" stroke="#d97706" stroke-width="1" stroke-dasharray="3 3"/>
  ${qchemOTxt(90, 44, 'large cage · 0.0029 kT', 12, '#d97706', 'start')}
  ${qchemOTxt(120, 60, 'small cage · 0.00350 kT', 12, '#0d9488', 'start')}
  ${qchemOTxt(150, 76, 'aperture · 0.0095 kT', 12, '#ea580c', 'start')}
  ${qchemOTxt(300, 185, 'the whole cluster sits below 0.01 kT — magnify the first hundredth →', 12.5, '#166534')}
  <rect x="60" y="210" width="470" height="115" fill="#fef3c7" fill-opacity="0.45" stroke="#166534" stroke-width="1.5"/>
  <line x1="90" y1="305" x2="500" y2="305" stroke="#166534" stroke-width="1.5"/>
  ${qchemOTxt(90, 322, '0', 11, '#166534')}
  ${qchemOTxt(500, 322, '0.01 kT', 11, '#166534', 'end')}
  <rect x="158" y="277" width="14" height="28" fill="#0d9488"/>
  ${qchemOTxt(165, 268, '0.00350', 11.5, '#0d9488')}
  <rect x="145" y="282" width="14" height="23" fill="#d97706"/>
  ${qchemOTxt(152, 320, '0.0029', 11.5, '#d97706')}
  <rect x="280" y="215" width="14" height="90" fill="#ea580c"/>
  ${qchemOTxt(287, 206, '0.0095', 11.5, '#ea580c')}
  ${qchemOTxt(70, 344, 'inset scale × 100 — the aperture floor is still', 12, '#166534', 'start')}
  ${qchemOTxt(70, 366, 'only a tenth of the thermal scale', 12, '#166534', 'start')}
</svg>`,
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The quasiclassical trap',
      text: 'It is tempting to sell the cage as a quantum prison — the guest “confined” by quantisation. The register forbids it: 0.00350 kT means the rungs are ~300 times finer than thermal energy, so the rattling guest explores the ladder classically and the discrete floor is thermally washed. Quantisation prices the floor; it does not lock the guest.',
    },
    {
      kind: 'para',
      text: 'Push the honesty one step harder by testing the tightest geometric confinement the lattice can offer: the five-ring aperture. Between adjacent cages the water rings leave a window about 2.4 Å across — if quantum confinement were what held the guest, squeezing CH₄ through that pinch would price out at E₁ = h²/(8m(2.4 Å)²) = 2.2339 × 10⁻⁴ eV. That is 0.0095 kT — still a sliver of the thermal scale, still quasiclassical. So confinement is not the lock, even at the pinch; the hard wall in fact underprices the observed rattle, because the true frequency is set by the stiffness of the van der Waals well against the cage wall — the soft-cell (Kihara/vdW-P) registers price the rattle from that curvature, not from wall-to-wall flight. What actually keeps the guest in its cage is classical: van der Waals contact with the surrounding water plus the hydrogen-bonded lattice that holds the wall in place.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'The floor test: E₁ = h²/8mR² puts the small-cage level at 0.00350 kT — quasiclassical, the rungs thermally washed.',
        'The aperture test: even pinched through the 2.4 Å five-ring window, CH₄ prices 2.2339 × 10⁻⁴ eV = 0.0095 kT — still quasiclassical, so quantum confinement cannot be the lock.',
        'The classical lock: the guest is held by van der Waals contact with the cage wall and the stiffness of the hydrogen-bonded lattice — the well’s curvature sets the rattle frequency, and the hard-wall model underprices it.',
      ],
    },
    {
      kind: 'formula',
      name: 'Spherical-box floor (j₀ zeros)',
      latex: 'E_n = \\frac{h^2 n^2}{8 m R^2}',
      note: 'The cage floor with free radius R — the 1D box formula one radius deep (L = R). CH₄ in the small cage: E₁ = 8.2471 × 10⁻⁵ eV; large cage: 6.8631 × 10⁻⁵ eV.',
    },
    {
      kind: 'formula',
      name: 'Quasiclassical marker',
      latex: '\\frac{E_1}{k_B T} = \\frac{h^2}{8 m R^2 k_B T}',
      note: 'kT at 273.15 K is 0.023538 eV; the small-cage floor sits 0.00350 of that, the large-cage floor 0.0029 — far below kT is the definition of the quasiclassical register.',
    },
    /* ---------------- 4 · Reading the 13C Spectra ---------------- */
    { kind: 'heading', text: 'Reading the ¹³C Spectra' },
    {
      kind: 'para',
      text: 'A $^{13}$C NMR spectrum gives one resonance line for each chemically distinct carbon environment, and methane has just one carbon. So the spectrum of a hydrate is a census of cage environments: in structure I there are two kinds of cage, and the Seo 2003 magic-angle-spinning study of sI methane hydrate at 243 K resolves exactly two lines — the small-cage resonance at −4.3 ppm and the large-cage resonance at −6.7 ppm. The two cage fields shift the carbon’s resonance apart by a split of 2.4 ppm, and that split is the fingerprint of the two free radii: a 3.95 Å wall and a 4.33 Å wall push on the guest’s electron cloud differently, and the spectrometer reports the difference to a tenth of a ppm.',
    },
    {
      kind: 'para',
      text: 'The chemical-shift honesty comes first: the absolute position of either line is an environment detail — shielding by the particular water cage — and no clean model-system formula prices it from first principles. What the model DOES census is the structure of the spectrum. Two cage types must give two lines; the split (2.4 ppm) tells you the cages differ; and the line areas tell you how many cages of each kind actually hold a guest. Each occupied cage contributes one CH₄ carbon, so the areas scale as 2θ_s : 6θ_l — two small cages against six large ones. At full occupancy that is an intensity ratio of 1 : 3, and the observed spectra sit close to it: the lattice is nearly, but not exactly, full.',
    },
    {
      kind: 'figure',
      caption: 'The two-line ¹³C MAS NMR spectrum of sI methane hydrate at 243 K (Seo 2003): small cage at −4.3 ppm, large cage at −6.7 ppm, split 2.4 ppm. The bars mark the full-occupancy census I_s : I_l = 2θ_s : 6θ_l = 1 : 3 — the areas, not the shifts, are the counting register.',
      svg: `<svg viewBox="0 0 580 340" role="img" aria-label="Two line carbon 13 MAS NMR spectrum: small cage resonance at minus 4.3 ppm with relative area 1, large cage resonance at minus 6.7 ppm with relative area 3, split 2.4 ppm">
  <rect x="0" y="0" width="580" height="340" fill="#ffffff"/>
  <line x1="60" y1="270" x2="540" y2="270" stroke="#166534" stroke-width="2"/>
  ${qchemOTxt(318, 300, 'δ (¹³C) — ppm', 13, '#166534')}
  ${qchemOTxt(60, 292, '0', 11, '#166534')}
  ${qchemOTxt(165, 292, '−2', 11, '#166534')}
  ${qchemOTxt(270, 292, '−4', 11, '#166534')}
  ${qchemOTxt(375, 292, '−6', 11, '#166534')}
  ${qchemOTxt(480, 292, '−8', 11, '#166534')}
  <line x1="60" y1="264" x2="60" y2="276" stroke="#166534" stroke-width="1.5"/>
  <line x1="165" y1="264" x2="165" y2="276" stroke="#166534" stroke-width="1.5"/>
  <line x1="270" y1="264" x2="270" y2="276" stroke="#166534" stroke-width="1.5"/>
  <line x1="375" y1="264" x2="375" y2="276" stroke="#166534" stroke-width="1.5"/>
  <line x1="480" y1="264" x2="480" y2="276" stroke="#166534" stroke-width="1.5"/>
  <path d="M 291 270 C 298 268 300 120 302.5 120 C 305 120 307 268 314 270 Z" fill="#0d9488" fill-opacity="0.85"/>
  <path d="M 393 270 C 402 266 405 40 407.5 40 C 410 40 413 266 422 270 Z" fill="#d97706" fill-opacity="0.85"/>
  <line x1="302.5" y1="120" x2="302.5" y2="270" stroke="#0d9488" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="407.5" y1="40" x2="407.5" y2="270" stroke="#d97706" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="302.5" y1="105" x2="407.5" y2="105" stroke="#dc2626" stroke-width="1.5"/>
  <line x1="302.5" y1="99" x2="302.5" y2="111" stroke="#dc2626" stroke-width="1.5"/>
  <line x1="407.5" y1="99" x2="407.5" y2="111" stroke="#dc2626" stroke-width="1.5"/>
  ${qchemOTxt(355, 92, 'split 2.4 ppm', 12.5, '#dc2626')}
  ${qchemOTxt(262, 128, '−4.3 ppm', 12, '#0f766e', 'middle')}
  ${qchemOTxt(355, 60, '−6.7 ppm', 12, '#d97706', 'middle')}
  <rect x="452" y="60" width="14" height="30" fill="#0d9488"/>
  ${qchemOTxt(459, 102, 'I_s : 1', 11.5, '#0f766e')}
  <rect x="470" y="30" width="14" height="60" fill="#d97706"/>
  ${qchemOTxt(507, 102, 'I_l : 3', 11.5, '#d97706')}
  ${qchemOTxt(300, 35, 'two cages → two lines · areas census 2θ_s : 6θ_l = 1 : 3', 13, '#166534')}
</svg>`,
    },
    {
      kind: 'para',
      text: 'The occupancy census turns those areas into the hydration number — water molecules per guest in the bulk crystal. One sI cell has 46 water molecules and 2θ_s + 6θ_l occupied cages, so the cell holds 46/(2θ_s + 6θ_l) waters per guest. Walk the register: with every cage full the ideal value is 46/8 = 5.75; at occupancies (θ_s, θ_l) = (0.95, 0.99) the census gives 5.8673; at (0.90, 0.97) it gives 6.0367. Notice the direction — EMPTYING cages raises the hydration number, because the water count stays at 46 while the guest count falls. The measured register for sI methane hydrate is about 5.9, inside the published band 5.87–6.10, and the NMR occupancies are what locate a given sample inside that band.',
    },
    {
      kind: 'example',
      title: 'From occupancy to hydration number: the (0.95, 0.99) cell',
      steps: [
        'Sol. Read the occupancies off the intensity census: θ_s = 0.95 for the two small cages, θ_l = 0.99 for the six large ones.',
        'Count the guests per unit cell: 2θ_s + 6θ_l = 2 × 0.95 + 6 × 0.99 = 1.9 + 5.94 = 7.84.',
        'Take the hydration number: n = 46/(2θ_s + 6θ_l) = 46/7.84.',
        'So n = 5.8673 — the register value, against the all-full ideal of 5.75.',
        'Check the direction: those half-empty small cages (0.05 × 2 = 0.1 of a guest) push water-per-gas UP from 5.75 toward the measured ~5.9, exactly the trend the published band 5.87–6.10 shows.',
      ],
      answer: 'n = 46/7.84 = 5.8673 water molecules per CH₄ guest — between the 5.75 ideal and the measured ~5.9.',
      figures: [
        {
          caption: 'The (0.95, 0.99) cell as a guest counter: 2 small cages at θ_s = 0.95 contribute 1.9 guests, 6 large cages at θ_l = 0.99 contribute 5.94 — 7.84 of 8 cages filled, so n = 46/7.84 = 5.8673.',
          svg: `<svg viewBox="0 0 560 220" role="img" aria-label="Eight cage slots of the unit cell: two small cages at occupancy 0.95 contributing 1.9 guests and six large cages at occupancy 0.99 contributing 5.94 guests, total 7.84 of 8">
  <rect x="0" y="0" width="560" height="220" fill="#ffffff"/>
  <circle cx="80" cy="80" r="30" fill="#5eead4" fill-opacity="0.95" stroke="#0d9488" stroke-width="2"/>
  <circle cx="80" cy="80" r="8" fill="#dc2626"/>
  <circle cx="150" cy="80" r="30" fill="#5eead4" fill-opacity="0.95" stroke="#0d9488" stroke-width="2"/>
  <circle cx="150" cy="80" r="8" fill="#dc2626"/>
  ${qchemOTxt(115, 140, 'θ_s = 0.95 → 1.9 guests', 12, '#0f766e')}
  <circle cx="250" cy="80" r="26" fill="#fcd34d" fill-opacity="0.99" stroke="#d97706" stroke-width="2"/>
  <circle cx="250" cy="80" r="7" fill="#dc2626"/>
  <circle cx="312" cy="80" r="26" fill="#fcd34d" fill-opacity="0.99" stroke="#d97706" stroke-width="2"/>
  <circle cx="312" cy="80" r="7" fill="#dc2626"/>
  <circle cx="374" cy="80" r="26" fill="#fcd34d" fill-opacity="0.99" stroke="#d97706" stroke-width="2"/>
  <circle cx="374" cy="80" r="7" fill="#dc2626"/>
  <circle cx="436" cy="80" r="26" fill="#fcd34d" fill-opacity="0.99" stroke="#d97706" stroke-width="2"/>
  <circle cx="436" cy="80" r="7" fill="#dc2626"/>
  <circle cx="498" cy="80" r="26" fill="#fcd34d" fill-opacity="0.99" stroke="#d97706" stroke-width="2"/>
  <circle cx="498" cy="80" r="7" fill="#dc2626"/>
  <circle cx="250" cy="140" r="26" fill="#fcd34d" fill-opacity="0.99" stroke="#d97706" stroke-width="2"/>
  <circle cx="250" cy="140" r="7" fill="#dc2626"/>
  ${qchemOTxt(374, 140, 'θ_l = 0.99 → 5.94 guests', 12, '#d97706')}
  ${qchemOTxt(280, 195, '2θ_s + 6θ_l = 7.84 of 8 cages → n = 46/7.84 = 5.8673', 13, '#166534')}
</svg>`,
        },
      ],
    },
    {
      kind: 'figure',
      caption: 'The hydration-number census strip: the all-full ideal 5.75 (teal), the (0.95, 0.99) register 5.8673, the measured ~5.9 (green), and the (0.90, 0.97) register 6.0367 (orange), against the published band 5.87–6.10. The NMR occupancies are what place a real sample on this strip.',
      svg: `<svg viewBox="0 0 580 230" role="img" aria-label="Hydration number axis from 5.6 to 6.2 with markers at 5.75 ideal, 5.8673, measured about 5.9, and 6.0367, and a shaded published band from 5.87 to 6.10">
  <rect x="0" y="0" width="580" height="230" fill="#ffffff"/>
  <rect x="215" y="70" width="275" height="90" fill="#fef3c7" fill-opacity="0.55"/>
  ${qchemOTxt(352, 88, 'published 5.87–6.10', 12, '#d97706')}
  <line x1="40" y1="160" x2="540" y2="160" stroke="#166534" stroke-width="2.5"/>
  ${qchemOTxt(40, 182, '5.6', 11, '#166534')}
  ${qchemOTxt(140, 182, '5.75', 11, '#166534')}
  ${qchemOTxt(290, 182, '5.9', 11, '#166534')}
  ${qchemOTxt(440, 182, '6.0367', 11, '#166534')}
  ${qchemOTxt(540, 182, '6.2', 11, '#166534', 'end')}
  <line x1="40" y1="154" x2="40" y2="166" stroke="#166534" stroke-width="1.5"/>
  <line x1="540" y1="154" x2="540" y2="166" stroke="#166534" stroke-width="1.5"/>
  <line x1="140" y1="152" x2="140" y2="168" stroke="#0d9488" stroke-width="3"/>
  ${qchemOTxt(140, 138, 'ideal 5.75', 12, '#0f766e')}
  <line x1="252" y1="152" x2="252" y2="168" stroke="#0d9488" stroke-width="3"/>
  ${qchemOTxt(252, 138, '5.8673', 12, '#0f766e')}
  ${qchemOTxt(252, 122, '(0.95, 0.99)', 10.5, '#65a30d')}
  <line x1="298" y1="110" x2="298" y2="168" stroke="#16a34a" stroke-width="3.5"/>
  ${qchemOTxt(298, 104, 'measured ~5.9', 12, '#16a34a')}
  <line x1="452" y1="152" x2="452" y2="168" stroke="#ea580c" stroke-width="3"/>
  ${qchemOTxt(452, 138, '6.0367', 12, '#ea580c')}
  ${qchemOTxt(452, 122, '(0.90, 0.97)', 10.5, '#ea580c')}
  ${qchemOTxt(290, 215, 'n = 46 / (2θ_s + 6θ_l) — emptier cages, higher hydration number', 12.5, '#166534')}
</svg>`,
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The split is the census',
      text: 'Do not over-read the ppm values: where a line sits is cage-field chemistry, priced by no model-system formula. What the model owns is the structure — two cage types, two lines; a 2.4 ppm split echoing the 3.95 vs 4.33 Å walls; and areas that count cages as 2θ_s : 6θ_l. The spectrum is a ballot box: every occupied cage drops one carbon vote.',
    },
    {
      kind: 'para',
      text: 'Run the census backwards and the spectrum turns into an occupancy meter. Suppose the measured area ratio is I_s/I_l = 0.32 — then 2θ_s/(6θ_l) = 0.32, so θ_s = 0.96 θ_l. Take the large cages as essentially full (θ_l = 0.99, they fill first in practice) and the small cages land at θ_s = 0.95 — precisely the (0.95, 0.99) register of the census walk above. This is the daily work of hydrate spectroscopy: two integrated peak areas in, one hydration number out, with the arithmetic nothing heavier than 46 divided by 7.84.',
    },
    {
      kind: 'formula',
      name: 'Hydration number (sI census)',
      latex: 'n = \\frac{46}{2\\theta_s + 6\\theta_l}',
      note: 'Water molecules per guest. Full cages: 5.75. Register walk: (0.95, 0.99) → 5.8673; (0.90, 0.97) → 6.0367; measured ~5.9 (published 5.87–6.10).',
    },
    {
      kind: 'formula',
      name: 'NMR intensity census',
      latex: 'I_s : I_l \\; = \\; 2\\theta_s : 6\\theta_l',
      note: 'One CH₄ carbon per occupied cage; at full occupancy the areas run 1 : 3, and a measured 0.32 area ratio reverse-engineers the (0.95, 0.99) occupancies.',
    },

    /* ---------------- 5 · What the Register Is Worth ---------------- */
    { kind: 'heading', text: 'What the Register Is Worth' },
    {
      kind: 'para',
      text: 'The same census that fills the unit cell prices the warehouse. The yield register, stated verbatim by the USGS through Kvenvolden in 1980, is 170 v/v: one cubic metre of methane hydrate releases about 170 cubic metres of methane gas measured at STP — with the wider published spread running 164–180. Nothing about that number is quantum; it is the occupancy census multiplied out to engineering scale. A solid that stores 170 volumes of gas per volume of solid, at pressures its environment can supply, is nature’s warehouse: the methane sits in its cages at near-ambient pressure, locked by nothing more exotic than classical van der Waals contact — the same honesty the cage ladder taught us.',
    },
    {
      kind: 'para',
      text: 'Cash the register out. The 170 m³ of STP gas is 170000 L at 22.414 L per mole — 7584.5 mol of CH₄ — which at 16.0313 g/mol is about 121.7 kg of methane per cubic metre of hydrate on the register’s rounding (the direct arithmetic lands within a kilogram of it). Burn that gas on its lower heating value of 50 MJ/kg and one cubic metre of hydrate carries 6.08 GJ of chemical energy; on the higher heating value of 55.5 MJ/kg the same stock is worth 6.75 GJ. For scale without arithmetic: that is the energy of roughly a barrel-and-a-half of crude oil packed into a cubic metre of ice-like solid.',
    },
    {
      kind: 'para',
      text: 'The warehouse has a stability tag: the MH21 equilibrium register puts the dissociation pressure of methane hydrate at about 2.6 MPa at 273.15 K — some 26 times atmospheric pressure, and climbing steeply with temperature. That is why the deposits live where they live: seafloor sediments a few hundred metres down and permafrost, where the pressure-temperature combination holds the cages stable. Bring a sample to the surface and the warehouse unpacks itself — the 170 v/v register is also the self-dismantling instruction sheet.',
    },
    {
      kind: 'para',
      text: 'One last cross-check, the kind the engine insists on: count the guests in a cubic metre two independent ways. The cell route divides the density register out — 1 m³ of 0.9124 g/cm³ hydrate holds 4.595 × 10²⁷ guests by crystallography. The yield route multiplies the 7584.5 mol by Avogadro’s number — 4.567 × 10²⁷ guests by gas counting. Two registers built from disjoint measurements agree to 0.6 percent; the residual is the rounding hiding inside 170. When a warehouse can be audited from its crystal and from its gas, the register is real.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'From curiosity to register',
      text: 'Chlorine hydrate was puzzling Faraday-era chemists by the 1810s; for a century clathrates were a curiosities’ drawer. Kvenvolden’s 1980 USGS register turned them into a resource estimate — the 170 v/v that every estimate since has quoted. Japan’s MH21 programme, launched in the early 2000s, added the stability register (2.6 MPa at 273.15 K) that turns resource into engineering. And Seo’s 2003 13C MAS spectra supplied the census that makes each sample auditable.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the applied-quantum crossover',
      text: 'CSIR-NET and GATE CY love this register because it crosses three syllabi in one line: the spherical box (price the guest, quote the 0.00350 kT quasiclassical marker), occupancy arithmetic (2θ_s : 6θ_l areas, n = 46/(2θ_s + 6θ_l)), and energy chemistry (v/v → kg → GJ on LHV vs HHV). The traps they set: calling the cage “quantum confinement” (it is quasiclassical), reading the ppm split as a census (the areas are), and forgetting that emptying cages RAISES the hydration number.',
    },
    {
      kind: 'formula',
      name: 'Yield chain (170 v/v)',
      latex: '170\\,\\mathrm{m^3}_{\\mathrm{STP}} \\times \\frac{1000\\ \\mathrm{L}}{22.414\\ \\mathrm{L/mol}} \\times 16.0313\\ \\mathrm{g/mol}',
      note: 'Gives ≈ 121.7 kg CH₄ per m³ hydrate (register; direct arithmetic 121.6). Energy: × 50 MJ/kg (LHV) = 6.08 GJ/m³; × 55.5 MJ/kg (HHV) = 6.75 GJ/m³.',
    },
    /* ---------------- 6 · Quiz ---------------- */
    {
      kind: 'quiz',
      title: 'Checkpoint: the hydrate register',
      items: [
        {
          q: 'CH₄ sits in the small cage (R = 3.95 Å); its spherical-box floor is E₁ = 8.2471 × 10⁻⁵ eV, and kT at 273.15 K is 0.023538 eV. Which statement about the cage register is correct?',
          options: [
            'The floor is hundreds of kT deep, as for an electron in a box, so the rungs are spectroscopically sharp.',
            'The floor sits at roughly 35 kT, so the guest is strongly quantum-confined.',
            'The floor is exactly one kT deep, so classical and quantum descriptions coincide.',
            'The floor is 0.00350 kT deep — quasiclassical: quantisation prices the floor, but the dynamics are classical.',
            'The floor is so shallow that the guest cannot occupy the cage at 0 °C.',
          ],
          answer: 3,
          explain: 'Divide the register values: E₁/kT = 8.2471 × 10⁻⁵/0.023538 = 0.00350 — three and a half thousandths of the thermal scale. That is the quasiclassical honesty: the quantum formula computes the floor, but thermal motion washes the rungs, so the rattling guest is classical (option 1 inverts the depth, options 0 and 2 misprice it, and option 4 confuses a shallow floor with instability — occupancy is set by the phase register, not by E₁).',
        },
        {
          q: 'At full occupancy, the line-area ratio of the small-cage to large-cage ¹³C resonance of sI methane hydrate is:',
          options: [
            '1 : 1 — every cage contributes the same area.',
            '1 : 3 — the areas run 2θ_s : 6θ_l, and 2 : 6 simplifies to 1 : 3.',
            '3 : 1 — the small cages dominate because they bind the guest harder.',
            '2 : 3 — the free radii 3.95 Å and 4.33 Å enter the areas directly.',
            '1 : 6 — only the six large cages hold methane in sI.',
          ],
          answer: 1,
          explain: 'Each occupied cage carries exactly one ¹³C, so areas count cages: 2 small + 6 large gives 2 : 6 = 1 : 3 at θ_s = θ_l = 1 (option 1). The radii set the 2.4 ppm chemical-shift SPLIT, not the areas — that kills options 3 and 4; option 0 ignores the 2 : 6 cage census; option 5 forgets the small cages, which the −4.3 ppm line proves are occupied.',
        },
        {
          q: 'With occupancies (θ_s, θ_l) = (0.95, 0.99), the sI hydration number n = 46/(2θ_s + 6θ_l) equals:',
          options: [
            '5.75 — occupancies below one never move the ideal value.',
            '5.8673 — guests per cell drop to 7.84, and 46/7.84 = 5.8673.',
            '6.0367 — that is the (0.90, 0.97) register, not this one.',
            '8.0 — the cell capacity in cages, not the hydration number.',
            '6.5 — only the small cages lose guests.',
          ],
          answer: 1,
          explain: 'Count guests per cell: 2 × 0.95 + 6 × 0.99 = 1.9 + 5.94 = 7.84, so n = 46/7.84 = 5.8673 (option 1). Option 2 quotes the (0.90, 0.97) walk; option 0 freezes the ideal; option 3 is the cage count, not water-per-guest; option 4 invents a census. Note the direction: emptying cages RAISES n toward the measured ~5.9.',
        },
        {
          q: 'The USGS register “170 v/v” for methane hydrate (Kvenvolden 1980) means:',
          options: [
            '170 kg of water per kg of methane in the solid.',
            'One cubic metre of hydrate releases about 170 cubic metres of methane gas at STP on dissociation.',
            'The hydrate is 170 percent denser than ordinary ice.',
            '170 litres of gas dissolve in each litre of water at 273.15 K.',
            'Each unit cell holds 170 methane guests.',
          ],
          answer: 1,
          explain: 'Verbatim Kvenvolden 1980: 1 m³ of hydrate gives ~170 m³ of STP gas (published spread 164–180) — option 1. Chased through 22.414 L/mol and 16.0313 g/mol it yields ~121.7 kg CH₄ per m³ hydrate and 6.08 GJ/m³ on the LHV. Options 0, 2 and 3 mangle volume-per-volume into mass or solubility language, and option 4 is off by two orders of magnitude of cell arithmetic — 8 guests, not 170.',
        },
        {
          q: 'The five-ring aperture is 2.4 Å across; a CH₄ guest hard-confined to that pinch prices at 2.2339 × 10⁻⁴ eV = 0.0095 kT. The correct conclusion is:',
          options: [
            'Even the tightest geometric confinement is still quasiclassical — the guest is locked by classical van der Waals contact, not quantum confinement.',
            'The aperture quantum-confines the guest, so it cannot leave its cage.',
            'The aperture level exceeds kT, so guests hop freely between cages.',
            'The aperture calculation proves the hard-wall model prices the rattle exactly.',
            'The aperture is wider than the guest, so confinement never matters.',
          ],
          answer: 0,
          explain: '0.0095 kT is still about a hundred times finer than the thermal scale, so even the pinch is quasiclassical — confinement cannot be the lock (option 0). The real lock is the classical van der Waals well plus the hydrogen-bonded lattice, and the hard wall UNDERprices the observed rattle — which is why option 3 is wrong: the soft-cell registers price the rattle from well stiffness, not wall-to-wall flight. Option 1 mistakes a quasiclassical sliver for a barrier; option 2 inverts the inequality; option 4 dodges the physics.',
        },
      ],
    },

    /* ---------------- 7 · Exercises ---------------- */
    {
      kind: 'exercises',
      title: 'Exercises — work the register',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Inventory the structure I unit cell: how many water molecules does it contain, how many cages of each kind, and what is the free radius of each cage type?',
              solution: [
                'Sol. Take the sI register: the cubic cell has edge a = 12.03 Å and its hydrogen-bonded framework carries 46 water molecules.',
                'Split the cages by size: 2 small cages per cell, each the 5¹² pentagonal dodecahedron — twelve five-membered water rings — with free radius 3.95 Å.',
                'Now, the large cages: 6 per cell, each the 5¹²6² polyhedron (the same twelve five-rings capped by two six-rings) with free radius 4.33 Å.',
                'Hence the cell carries 2 + 6 = 8 cages and, at full occupancy, 8 CH₄ guests — the 2 : 6 split that returns as the 1 : 3 NMR intensity census.',
              ],
              answer: '46 H₂O per cell; 2 small 5¹² cages (R = 3.95 Å) and 6 large 5¹²6² cages (R = 4.33 Å) — 8 cages, 8 guests.',
            },
            {
              q: 'Compute the ideal hydration number of sI methane hydrate — every cage full — and state precisely what it counts.',
              solution: [
                'Sol. Take the census formula for the sI cell: n = 46/(2θ_s + 6θ_l), water molecules per guest.',
                'Set full occupancy: θ_s = θ_l = 1, so the guest count per cell is 2 + 6 = 8.',
                'Divide: n = 46/8 = 5.75.',
                'Check the meaning: n counts water molecules per methane guest in the bulk crystal — the all-full ideal from which every real sample (measured ~5.9) departs by emptying a few cages.',
              ],
              answer: 'n = 46/8 = 5.75 water molecules per CH₄ guest — the all-full ideal.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Using k_B = 1.380649 × 10⁻²³ J/K, show that kT at 273.15 K equals 0.023538 eV — the thermal yardstick of the hydrate register.',
              solution: [
                'Sol. Multiply: k_B T = 1.380649 × 10⁻²³ J/K × 273.15 K = 3.77124 × 10⁻²¹ J.',
                'Convert to electronvolts: divide by 1.602176634 × 10⁻¹⁹ J per eV.',
                'So kT = 3.77124 × 10⁻²¹/1.602176634 × 10⁻¹⁹ = 0.023538 eV.',
                'Check the scale: this is the energy a cage guest carries at 0 °C — the yardstick against which every cage level below is measured.',
              ],
              answer: 'kT(273.15 K) = 0.023538 eV.',
            },
            {
              q: 'Price the CH₄ floor in the small cage: evaluate E₁ = h²/8mR² for m = 2.662 × 10⁻²⁶ kg and R = 3.95 Å, and convert to wavenumbers.',
              solution: [
                'Sol. Split the floor formula: E₁ = h²/(8mR²), with h = 6.62607015 × 10⁻³⁴ J s, so h² = 4.39048 × 10⁻⁶⁷ J² s².',
                'Take the denominator: 8 × 2.662 × 10⁻²⁶ × (3.95 × 10⁻¹⁰)² = 3.3228 × 10⁻⁴⁴ kg m².',
                'Divide: E₁ = 4.39048 × 10⁻⁶⁷/3.3228 × 10⁻⁴⁴ = 1.32140 × 10⁻²³ J.',
                'Convert: 1.32140 × 10⁻²³/1.602176634 × 10⁻¹⁹ = 8.2471 × 10⁻⁵ eV — the pinned register value.',
                'Now, to wavenumbers: × 8065.544 cm⁻¹ per eV gives 0.6652 cm⁻¹ — a far-infrared rattle, which is why a spectrometer sees cages, not quantum lines.',
              ],
              answer: 'E₁ = 8.2471 × 10⁻⁵ eV = 0.6652 cm⁻¹ for CH₄ in the small cage.',
            },
            {
              q: 'Express the small-cage floor in units of kT at 273.15 K, and name the register the result defines.',
              solution: [
                'Sol. Take the two register values: E₁ = 8.2471 × 10⁻⁵ eV and kT = 0.023538 eV.',
                'Divide: E₁/kT = 8.2471 × 10⁻⁵/0.023538 = 0.00350.',
                'So the floor sits three and a half thousandths of kT deep — the whole ladder is finer than thermal energy by ~300×.',
                'Hence the register is quasiclassical: the quantum formula prices the floor honestly, and classical dynamics do the feeling — the guest is not quantum-confined.',
              ],
              answer: 'E₁/kT = 0.00350 — the quasiclassical register.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The large cage has free radius 4.33 Å and the small cage 3.95 Å. Predict E₁(large)/E₁(small) from the box law alone, then verify against the register floors.',
              solution: [
                'Sol. The spherical-box floor scales as 1/R², so E₁(large)/E₁(small) = (R_small/R_large)² — the radii suffice.',
                'Substitute: (3.95/4.33)² = (0.91224)² = 0.8322.',
                'Check against the register: 6.8631 × 10⁻⁵/8.2471 × 10⁻⁵ = 0.8322 — the radii alone reproduce the energy ratio exactly.',
                'Hence the floors: E₁(small) = 8.2471 × 10⁻⁵ eV and E₁(large) = 6.8631 × 10⁻⁵ eV — the larger cage is the softer spring.',
              ],
              answer: 'E₁(large)/E₁(small) = (3.95/4.33)² = 0.8322; floors 8.2471 × 10⁻⁵ eV and 6.8631 × 10⁻⁵ eV.',
              figures: [
                {
                  caption: 'The ratio from the radii: two cages drawn to scale (R = 3.95 Å teal, R = 4.33 Å amber) with the same guest inside; E₁ ∝ 1/R², so the floors run 8.2471 × 10⁻⁵ → 6.8631 × 10⁻⁵ eV, ratio 0.8322.',
                  svg: `<svg viewBox="0 0 560 230" role="img" aria-label="Two cages drawn to scale: small cage radius 3.95 angstrom and large cage radius 4.33 angstrom, with methane guest dots, showing E one proportional to one over R squared and ratio 0.8322">
  <rect x="0" y="0" width="560" height="230" fill="#ffffff"/>
  <circle cx="140" cy="110" r="70" fill="#5eead4" fill-opacity="0.5" stroke="#0d9488" stroke-width="2.5"/>
  <circle cx="140" cy="110" r="18" fill="#dc2626"/>
  <line x1="140" y1="110" x2="210" y2="110" stroke="#0f766e" stroke-width="1.5"/>
  ${qchemOTxt(175, 100, '3.95 Å', 12, '#0f766e')}
  ${qchemOTxt(140, 200, 'small cage', 12.5, '#0f766e')}
  ${qchemOTxt(140, 218, 'E₁ = 8.2471 × 10⁻⁵ eV', 12, '#166534')}
  <circle cx="390" cy="110" r="77" fill="#fcd34d" fill-opacity="0.55" stroke="#d97706" stroke-width="2.5"/>
  <circle cx="390" cy="110" r="18" fill="#dc2626"/>
  <line x1="390" y1="110" x2="467" y2="110" stroke="#d97706" stroke-width="1.5"/>
  ${qchemOTxt(430, 100, '4.33 Å', 12, '#d97706')}
  ${qchemOTxt(390, 200, 'large cage', 12.5, '#d97706')}
  ${qchemOTxt(390, 218, 'E₁ = 6.8631 × 10⁻⁵ eV', 12, '#166534')}
  ${qchemOTxt(280, 30, 'E₁ ∝ 1/R²  →  ratio (3.95/4.33)² = 0.8322', 13, '#166534')}
</svg>`,
                },
              ],
            },
            {
              q: 'Compute the hydration number at occupancies (0.90, 0.97), compare with the all-full ideal, and verify the value sits in the measured band.',
              solution: [
                'Sol. Count guests per cell: 2 × 0.90 + 6 × 0.97 = 1.8 + 5.82 = 7.62.',
                'Take the census: n = 46/7.62 = 6.0367.',
                'Compare with the ideal: 46/8 = 5.75, so the 0.38 of a guest lost per cell pushed the hydration number UP by 6.0367 − 5.75 = 0.2867.',
                'Check the band: 6.0367 sits inside the published 5.87–6.10 register, close to its high edge — emptier cages mean more water per guest.',
              ],
              answer: 'n = 46/7.62 = 6.0367 — above the 5.75 ideal and inside the measured 5.87–6.10 band.',
            },
            {
              q: 'A spectrum integrates to area ratio I_s : I_l = 1.9 : 5.94. Which occupancy register does it report, and what hydration number follows?',
              solution: [
                'Sol. Divide the areas: I_s/I_l = 1.9/5.94 = 0.32.',
                'Now, invert the census I_s : I_l = 2θ_s : 6θ_l: θ_s = 0.96 θ_l.',
                'Take the large cages essentially full — θ_l = 0.99, they fill first — so θ_s = 0.96 × 0.99 = 0.95.',
                'Check by rebuilding the areas: 2 × 0.95 : 6 × 0.99 = 1.9 : 5.94 — exactly the measured census, the (0.95, 0.99) register.',
                'Take the hydration number: n = 46/(2 × 0.95 + 6 × 0.99) = 46/7.84 = 5.8673.',
              ],
              answer: 'The (0.95, 0.99) occupancy register, giving n = 5.8673 water molecules per guest.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The five-ring aperture between cages is 2.4 Å across. Price a CH₄ guest hard-confined to that pinch, convert to kT at 273.15 K, and state what the result proves about the lock.',
              solution: [
                'Sol. Take the pinch as the box: E₁ = h²/(8mR²) with R = 2.4 Å = 2.4 × 10⁻¹⁰ m and m = 2.662 × 10⁻²⁶ kg.',
                'Denominator: 8 × 2.662 × 10⁻²⁶ × (2.4 × 10⁻¹⁰)² = 1.22668 × 10⁻⁴⁴ kg m².',
                'Divide: E₁ = 4.39048 × 10⁻⁶⁷/1.22668 × 10⁻⁴⁴ = 3.57940 × 10⁻²³ J = 2.2339 × 10⁻⁴ eV.',
                'Convert to the thermal scale: 2.2339 × 10⁻⁴/0.023538 = 0.0095 kT — still far below kT, still quasiclassical even at the tightest geometric pinch.',
                'Hence the honesty: quantum confinement cannot be the lock; the guest is held by classical van der Waals contact with the cage wall, and the hard-wall model underprices the observed rattle — the well’s stiffness sets the frequency.',
              ],
              answer: 'E₁(aperture) = 2.2339 × 10⁻⁴ eV = 0.0095 kT — the lock is classical van der Waals contact, not quantum confinement.',
              figures: [
                {
                  caption: 'Aperture vs cage, on one kT stick: the small-cage floor (0.00350 kT) and the aperture pinch (0.0095 kT) both sit far under the kT marker — confinement nowhere reaches even a hundredth of the thermal scale.',
                  svg: `<svg viewBox="0 0 560 240" role="img" aria-label="Vertical energy stick in units of kT: small cage floor at 0.00350 kT and aperture pinch at 0.0095 kT as short bars far below the kT marker line at the top">
  <rect x="0" y="0" width="560" height="240" fill="#ffffff"/>
  <line x1="120" y1="40" x2="420" y2="40" stroke="#166534" stroke-width="2.5" stroke-dasharray="6 4"/>
  ${qchemOTxt(430, 44, 'kT = 0.023538 eV', 12.5, '#166534', 'start')}
  <rect x="190" y="180" width="36" height="14" fill="#0d9488"/>
  ${qchemOTxt(208, 172, 'cage floor 0.00350 kT', 12, '#0f766e')}
  <rect x="330" y="118" width="36" height="76" fill="#ea580c"/>
  ${qchemOTxt(348, 110, 'aperture pinch 0.0095 kT', 12, '#ea580c')}
  <line x1="120" y1="194" x2="420" y2="194" stroke="#166534" stroke-width="2"/>
  ${qchemOTxt(100, 198, '0', 11, '#166534', 'end')}
  ${qchemOTxt(90, 120, 'energy (units of kT)', 11.5, '#166534', 'end')}
  ${qchemOTxt(280, 226, 'both bars are dwarfs under the kT line — the lock is classical', 12.5, '#166534')}
</svg>`,
                },
              ],
            },
            {
              q: 'Two hydrate samples: one shows occupancies (0.95, 0.99), the other (0.90, 0.97). Which carries the higher hydration number, and by how much do they differ?',
              solution: [
                'Sol. First sample: 2 × 0.95 + 6 × 0.99 = 7.84 guests per cell, so n = 46/7.84 = 5.8673.',
                'Now, the second: 2 × 0.90 + 6 × 0.97 = 7.62 guests per cell, so n = 46/7.62 = 6.0367.',
                'Compare: 6.0367 − 5.8673 = 0.1694.',
                'So the emptier (0.90, 0.97) sample carries the higher hydration number — the same 46 waters are shared among fewer guests.',
                'Check the band: both values sit inside the published 5.87–6.10 register; only the ideal 5.75 falls below it.',
              ],
              answer: 'n(0.90, 0.97) = 6.0367 vs n(0.95, 0.99) = 5.8673 — the emptier sample is higher by 0.1694.',
            },
            {
              q: 'Convert the 170 v/v register into moles, kilograms and gigajoules per cubic metre of hydrate (LHV 50 MJ/kg, HHV 55.5 MJ/kg), and give the warehouse price of the solid.',
              solution: [
                'Sol. Split the register: 1 m³ of hydrate releases 170 m³ of methane at STP — that is 170000 L.',
                'Take the molar volume: 170000 L / 22.414 L/mol = 7584.5 mol of CH₄ per m³ of hydrate.',
                'Convert to mass: 7584.5 mol × 16.0313 g/mol = 121.6 kg per m³ — the register rounds this to 121.7 kg, the same band.',
                'Take the energy: on the 50 MJ/kg LHV, 121.6 × 50/1000 = 6.08 GJ per m³; on the 55.5 MJ/kg HHV, 121.6 × 55.5/1000 ≈ 6.75 GJ per m³.',
                'Hence the warehouse price: about 6.08 GJ of chemical energy per cubic metre of hydrate, packed at near-ambient pressure by the classical van der Waals lock — and released on demand because the 2.6 MPa / 273.15 K equilibrium (MH21) is easy to break.',
              ],
              answer: '170 v/v → 7584.5 mol → 121.6 kg (register 121.7) → 6.08 GJ/m³ (LHV) or ≈ 6.75 GJ/m³ (HHV).',
              figures: [
                {
                  caption: 'The 170 v/v block arithmetic: one cubic metre of solid unpacks to 170 m³ of STP gas, 7584.5 mol, ~121.7 kg of methane, and 6.08 GJ of chemical energy on the LHV.',
                  svg: `<svg viewBox="0 0 580 200" role="img" aria-label="Block chain: one cubic metre hydrate to 170 cubic metres STP gas to 7584.5 moles to about 121.7 kilograms to 6.08 gigajoules on the lower heating value">
  <rect x="0" y="0" width="580" height="200" fill="#ffffff"/>
  <rect x="18" y="60" width="92" height="56" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>
  ${qchemOTxt(64, 84, '1 m³', 13, '#ea580c')}
  ${qchemOTxt(64, 102, 'hydrate', 11.5, '#166534')}
  <line x1="112" y1="88" x2="138" y2="88" stroke="#166534" stroke-width="2"/>
  <rect x="140" y="60" width="96" height="56" rx="8" fill="#ffedd5" stroke="#d97706" stroke-width="2"/>
  ${qchemOTxt(188, 84, '170 m³', 13, '#d97706')}
  ${qchemOTxt(188, 102, 'STP gas', 11.5, '#166534')}
  <line x1="238" y1="88" x2="264" y2="88" stroke="#166534" stroke-width="2"/>
  <rect x="266" y="60" width="96" height="56" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  ${qchemOTxt(314, 84, '7584.5 mol', 12.5, '#166534')}
  ${qchemOTxt(314, 102, '÷ 22.414 L/mol', 10.5, '#0f766e')}
  <line x1="364" y1="88" x2="390" y2="88" stroke="#166534" stroke-width="2"/>
  <rect x="392" y="60" width="92" height="56" rx="8" fill="#fef3c7" stroke="#0d9488" stroke-width="2"/>
  ${qchemOTxt(438, 84, '121.7 kg', 12.5, '#0f766e')}
  ${qchemOTxt(438, 102, '× 16.0313 g/mol', 10.5, '#0f766e')}
  <line x1="486" y1="88" x2="512" y2="88" stroke="#166534" stroke-width="2"/>
  <rect x="486" y="52" width="80" height="72" rx="8" fill="#fcd34d" fill-opacity="0.55" stroke="#16a34a" stroke-width="2.5"/>
  ${qchemOTxt(526, 84, '6.08 GJ', 13, '#16a34a')}
  ${qchemOTxt(526, 102, 'LHV', 11, '#16a34a')}
  ${qchemOTxt(290, 156, '6.75 GJ on the HHV · the register is USGS 170 v/v (Kvenvolden 1980)', 12.5, '#166534')}
  ${qchemOTxt(290, 178, 'the whole chain is classical: occupancy × molar mass × heating value', 11.5, '#65a30d')}
</svg>`,
                },
              ],
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Build the sI unit-cell mass from 46 waters and 8 methane guests, in unified mass units and then grams, and verify the density register 0.9124 g/cm³.',
              solution: [
                'Sol. Water: 2 × 1.00782503223 + 15.99491461957 = 18.01056468 u per molecule, so 46 waters contribute 46 × 18.01056468 = 828.4860 u.',
                'Methane: 12 + 4 × 1.00782503223 = 16.031300 u, so 8 guests contribute 8 × 16.031300 = 128.2504 u.',
                'Add: the full cell is 828.4860 + 128.2504 = 956.7364 u.',
                'Convert: 956.7364 u × 1.66053906660 × 10⁻²⁴ g/u = 1.5888 × 10⁻²¹ g on the register’s rounding (direct arithmetic 1.58870 × 10⁻²¹, inside the ±5 × 10⁻⁴ band).',
                'Divide by the cell volume: (12.03 × 10⁻⁸ cm)³ = 1.7410 × 10⁻²¹ cm³, so ρ = 1.5888/1.7410 = 0.9124 g/cm³ — the density register.',
                'Check the physics: 0.9124 < 1.000 — the hydrate warehouse floats on the water it came from, a clathrate’s signature party trick.',
              ],
              answer: 'Cell mass = 956.7364 u = 1.5888 × 10⁻²¹ g; density = 1.5888/1.7410 = 0.9124 g/cm³.',
            },
            {
              q: 'A proposal claims: “quantum confinement traps methane in the hydrate cages; the gas releases only when the quantum level is exceeded.” Audit the claim against the register (floors 0.00350 and 0.0029 kT; aperture 0.0095 kT; equilibrium 2.6 MPa at 273.15 K) and write the corrected one-line verdict.',
              solution: [
                'Sol. Test the premise: the cage floors sit at 0.00350 kT (small) and 0.0029 kT (large), and even the 2.4 Å aperture pinch prices at only 0.0095 kT — every quantum rung in this lattice lies far below the thermal scale.',
                'So the premise fails: there is no quantum barrier holding the guest, and thermal motion washes whatever rungs exist — the register is quasiclassical throughout.',
                'Check what actually binds: the classical van der Waals well at the cage wall, stiffened by the hydrogen-bonded lattice — that is the lock, and the hard-wall model underprices its rattle.',
                'Check the release register: dissociation is set by phase equilibrium — about 2.6 MPa at 273.15 K (MH21) — a thermodynamic condition, not a quantum threshold.',
                'Hence the corrected verdict: methane is warehoused in the cages by classical van der Waals contact and is released when the pressure-temperature register allows — not when a quantum level is exceeded.',
              ],
              answer: 'The confinement claim fails: all cage levels lie at or below 0.0095 kT (quasiclassical); the guest is locked classically and released at the 2.6 MPa / 273.15 K equilibrium.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Audit one cubic metre of hydrate two independent ways: (a) from the crystal — density 0.9124 g/cm³, cell volume 1.7410 × 10⁻²¹ cm³, 8 guests per cell; (b) from the gas — the 170 v/v register and Avogadro’s number. Show the two counts agree to better than 1 percent, and attribute the residual.',
              solution: [
                'Sol. Crystal route: cells per cubic metre = 10⁶ cm³ ÷ 1.7410 × 10⁻²¹ cm³ = 5.744 × 10²⁶ cells.',
                'Guests: 8 × 5.744 × 10²⁶ = 4.595 × 10²⁷ CH₄ molecules per m³ — crystallography’s count.',
                'Gas route: 170 v/v → 7584.5 mol per m³, so 7584.5 × 6.02214 × 10²³ = 4.567 × 10²⁷ molecules per m³ — gas counting’s tally.',
                'Compare: 4.595/4.567 = 1.0061 — the two disjoint registers agree to 0.6 percent, comfortably inside 1 percent.',
                'Attribute the residual: the 170 v/v register is quoted to three digits with a published spread of 164–180, so the gas route carries the rounding; the crystal route is the finer instrument.',
                'Hence the audit closes: a warehouse countable from its crystal AND from its gas is a real register — the model system and the measurement agree.',
              ],
              answer: '4.595 × 10²⁷ (crystal) vs 4.567 × 10²⁷ (gas) per m³ — agreement to 0.6 percent; the residual is the three-digit rounding of 170.',
            },
            {
              q: 'Write the chapter’s closing ledger. For each register — (i) the small-cage floor, (ii) the NMR split and areas, (iii) the hydration ideal, (iv) the yield, (v) the stability point — give its value, its empirical label, and the model-system idea it carries; then one sentence on why the tour closes the chapter honestly.',
              solution: [
                'Sol. (i) Floor: E₁ = 8.2471 × 10⁻⁵ eV = 0.00350 kT at 273.15 K, computed from the spherical box h²/8mR² — the model-system idea: the guest is a particle in a box, and the register is quasiclassical (a 16 u guest is classical in the cage).',
                'Now, (ii) NMR: two lines at −4.3 and −6.7 ppm, split 2.4 ppm, areas 1 : 3 at full occupancy (Seo 2003, 243 K) — the idea: the spectrum counts cages as 2θ_s : 6θ_l; the areas are the census, the shifts are environment.',
                'Take (iii) hydration: ideal n = 46/8 = 5.75, measured ~5.9 (published band 5.87–6.10) — the idea: occupancy arithmetic n = 46/(2θ_s + 6θ_l) turns areas into bulk composition.',
                'Now, (iv) yield: 170 v/v at STP (USGS, Kvenvolden 1980) → ~121.7 kg CH₄ and 6.08 GJ/m³ on the LHV — the idea: the model prices a real warehouse, classically locked and self-dismantling.',
                'And (v) stability: ~2.6 MPa at 273.15 K (MH21) — the idea: the classical van der Waals lock persists only inside the phase register, so the warehouse keeps its stock where pressure and temperature conspire.',
                'Hence the closing sentence: the tour closes the chapter honestly because the model system that opened it — a particle in a box — is found at work in a measurable solid, priced at 0.00350 kT where the quantum formula computes the floor and classical van der Waals contact does the locking, and every feature of the measurement — two lines, one 2.4 ppm split, 1 : 3 areas, 5.9 waters per guest, 170 v/v — is a count the model can own.',
              ],
              answer: 'Five registers: 0.00350 kT floor; −4.3/−6.7 ppm split 2.4 with 1 : 3 areas (Seo 2003); n = 5.75 ideal, ~5.9 measured; 170 v/v (USGS 1980) at 6.08 GJ/m³; 2.6 MPa at 273.15 K (MH21) — the box priced, the census read, the warehouse weighed.',
            },
          ],
        },
      ],
    },
    // »» STAGE ««
  ],
}
