/* ------------------------------------------------------------------ */
/* m8D blocks D — the quiz (pinned key [0,4,1,2,1]) + the exercises    */
/* ------------------------------------------------------------------ */
const m8DblocksD: Block[] = [
  { kind: 'quiz', title: 'Self-check — the doors, named', items: [
    {
      q: 'The Wien register b = 2.897771955×10⁻³ m·K anchors which station of the arc rail?',
      options: [
        'the blackbody crisis station: hotter bodies glow at shorter wavelengths',
        'the device station: it sets the thermal voltage of a diode',
        'the wave station: it converts accelerating volts into angstroms',
        'the nuclear station: it turns a half life into a decay constant',
        'the photon station: it turns a wavelength into an energy price',
      ],
      answer: 0,
      explain: 'b is the Wien displacement constant, pinned at the crisis station of ch.1 and re-read on the rail with the Sun peak at 501.518 nm. Option 1 confuses the device station, whose register is V_T = 25.852 mV from k_B·T/e; option 2 confuses the wave ladder 12.264260/√V from ch.5; option 3 confuses the decay law λ = ln2/T½ from ch.6; option 4 confuses the photon price list hc = 1239.841984 eV·nm from ch.2. Each distractor is a real register — it just lives at a different station.',
    },
    {
      q: 'Re-reading the Balmer census from R_H = 1.0967758×10⁷ per m, the reddest vacuum line ships at which wavelength?',
      options: [
        '121.57 nm — the Lyman-alpha ultraviolet rung',
        '410.29 nm — the Balmer delta rung',
        '434.17 nm — the Balmer gamma rung',
        '486.27 nm — the Balmer beta rung',
        '656.47 nm in vacuum, named as 656.28 nm in air',
      ],
      answer: 4,
      explain: 'Balmer-alpha is the n = 3 to n = 2 jump: 1/(R_H·(1/4 − 1/9)) gives 656.4696 nm in vacuum, shipped as 656.47, with the air value 656.28 named honestly beside it. Option 0 is the Lyman-alpha line at 121.57 nm, a different series entirely; options 1, 2 and 3 are the younger Balmer rungs at 410.29, 434.17 and 486.27 nm — true census entries, but none of them is the reddest one.',
    },
    {
      q: 'The Davisson-Germer wave register at 48 volts re-reads the electron wavelength as which value?',
      options: [
        '1.848907 Å — the 44 volt rung that missed the bar',
        '1.770193 Å, which sits under the Bragg bar 2d = 1.82 Å',
        '12.264260 Å — the one volt rung',
        '1.001373 Å — the 150 volt rung',
        '0.387830 Å — the 1000 volt rung',
      ],
      answer: 1,
      explain: 'The ladder divides 12.264260 by √48 = 6.928203230275509, landing at 1.770193404256386 Å — shipped as 1.770193 Å, under the 1.82 Å bar, which is why the first order lived. Option 0 quotes the 44 volt rung at 1.848907 Å, which overshot the bar and caught nothing; options 2, 3 and 4 are honest ladder rungs at 1, 150 and 1000 volts, but none is the 48 volt DG register that the 50-degree detector watched.',
    },
    {
      q: 'Which pinned register belongs to the device station of the arc rail?',
      options: [
        'the Ni-62 peak at 8.7946 MeV per nucleon',
        'the 50 kV cutoff at 24.796840 pm',
        'V_T = 25.852 mV, the thermal voltage at 300 K',
        'the Ra-226 decay constant 1.37278×10⁻¹¹ per second',
        'the Bohr ground energy 13.605693 eV',
      ],
      answer: 2,
      explain: 'The device station keeps the ch.7 registers: Si 1.12 eV and Ge 0.72 eV gaps, n_i(Si) = 1.0×10¹⁰ per cm³, and V_T = 25.852 mV from k_B·300/e. Option 0 is the nucleus-station binding peak; option 1 is the X-ray-station Duane-Hunt limit; option 3 is the nucleus-station decay clock; option 4 is the atom-station ground rung. Only V_T lives on the device shelf.',
    },
    {
      q: 'What do the book close honest limits admit, door by door?',
      options: [
        'that the four deep doors are locked to every student',
        'the deep water each door still holds: no Schrödinger solved, no fine structure derived, no shell model built, no band theory derived',
        'that the pinned registers will be re-measured next year',
        'that only the device door carries any exam marks',
        'that the two faces of light were a naming mistake',
      ],
      answer: 1,
      explain: 'The limits section names one deferral per door: door one never solved the Schrödinger equation, door two never derived fine structure (α = 7.2973525693×10⁻³ named, not derived), door three named the magic numbers but built no shell model, door four priced the gap ladder without deriving bands from crystal potentials. Option 0 invents locks that no library shelf has; option 2 invents drift in engine-verified registers; option 3 denies the four priced units; option 4 denies the experiments the ledger cites.',
    },
  ] },
  { kind: 'exercises', title: 'Exercises — walking the doors home', sets: [
    { level: 'L1', questions: [
      {
        q: 'Say what the arc rail holds: name the seven stations in order, one pinned number each, in your own words.',
        solution: [
          'Sol. Split the walk from the numbers.',
          'Take the walk: crisis, photon, atom, X ray, wave, nucleus, device — chapters one through seven, left to right.',
          'Now, the crisis rides Wien: b = 2.897771955×10⁻³ m·K, with the Sun peaking at 501.518 nm.',
          'Now, the photon rides hc = 1239.841984 eV·nm; the atom rides E₁ = 13.605693 eV.',
          'Now, the X ray rides λmin(50 kV) = 24.796840 pm; the wave rides 1.770193 Å at 48 V.',
          'Now, the nucleus rides the Ra-226 clock 1.37278×10⁻¹¹ per second; the device rides V_T = 25.852 mV.',
          'Check the rule: every entry is a re-reading of a shipped register — none invented at the close.',
          'Hence the rail holds seven stations with one pinned number each, and the spine table is the revision sheet.',
        ],
        answer: 'crisis, photon, atom, X ray, wave, nucleus, device — anchored by b = 2.897771955×10⁻³ m·K, hc = 1239.841984 eV·nm, E₁ = 13.605693 eV, λmin = 24.796840 pm, 1.770193 Å at 48 V, λ(Ra-226) = 1.37278×10⁻¹¹ s⁻¹ and V_T = 25.852 mV',
      },
      {
        q: 'Name the four honest limits of the survey, door by door, and say why a named limit beats a hidden one.',
        solution: [
          'Sol. Split the four doors from the confession.',
          'Take door one: no Schrödinger equation was solved — the ledger and the bound shipped, the formalism did not.',
          'Now, door two: fine structure was never derived; α = 7.2973525693×10⁻³ was named on the nameplate, not derived.',
          'Now, door three: the magic numbers 2, 8, 20, 28, 50, 82, 126 were named, but no shell model was built.',
          'Now, door four: the gap ladder was priced, but bands were never derived from crystal potentials.',
          'So, the defense: each deferral names its deep book, so the gap works as a map instead of a trap.',
          'Hence the four limits are Schrödinger, fine structure, the shell model and band theory — all named, none hidden.',
        ],
        answer: 'door one: no Schrödinger solved; door two: no fine-structure derivation (α named); door three: no shell model (magic numbers named); door four: no band theory from crystal potentials — named limits, never hidden ones',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Re-price the 500 nm photon from the spine: use E = hc/λ with hc = 1239.841984 eV·nm and ship the six-digit register, then name its momentum face.',
        solution: [
          'Sol. Split the constant from the division.',
          'Take the price list: hc = 1239.841984 eV·nm, pinned in chapters two and five.',
          'Now, divide: E = 1239.841984 ÷ 500 = 2.479683968664005 eV.',
          'Now, ship the register: six decimal places give 2.479684 eV.',
          'So, the momentum face: p = h/λ = 1.32521403×10⁻²⁷ kg·m/s — the same photon priced in motion.',
          'Check the ledger: this is the 8.1 entry for the particle face of the 500 nm photon.',
          'Hence E(500 nm) = 2.479684 eV, with p = 1.32521403×10⁻²⁷ kg·m/s riding beside it.',
        ],
        answer: 'E(500 nm) = 2.479684 eV (register); momentum face p = 1.32521403×10⁻²⁷ kg·m/s',
      },
      {
        q: 'Compute the X-ray cutoff for a 50 kV tube from the spine constant and ship the picometer register.',
        solution: [
          'Sol. Split the rule from the arithmetic.',
          'Take the Duane-Hunt rule: the continuous limit is λmin = hc/(eV), and in the eV·nm shortcut λmin(nm) = 1239.841984 ÷ 50000.',
          'Now, divide: 1239.841984 ÷ 50000 = 0.02479683968664005 nm.',
          'Now, convert: ×1000 gives 24.79683968664005 pm, and the register ships 24.796840 pm.',
          'Check the shape: halve the tube voltage and the cutoff doubles — the limit is a price tag, not a spectral line.',
          'Hence λmin(50 kV) = 24.796840 pm, the ch.4 continuous-limit register re-read.',
        ],
        answer: 'λmin(50 kV) = 1239.841984 ÷ 50000 = 24.796840 pm (the ch.4 register)',
      },
      {
        q: 'exam-style (JEE Main register): Compute the Davisson-Germer wave at 48 volts from the ladder, ship the register, and say why the first order survives while the 44 volt rung caught nothing.',
        solution: [
          'Sol. Split the ladder from the bar.',
          'Take the wave ladder: λ(Å) = 12.264260/√V, the ch.5 register.',
          'Now, the root: √48 = 6.928203230275509.',
          'Now, the division: 12.264260 ÷ 6.928203230275509 = 1.770193404256386 Å, shipping as 1.770193 Å.',
          'So, the bar: the Bragg-plane register holds 2d = 1.82 Å, and 1.770193 sits under it — the first order survives.',
          'Check the neighbor: at 44 V the wave ran 1.848907 Å, past the bar, so no first order came and the detector stayed quiet.',
          'Hence λ(48 V) = 1.770193 Å, under the bar — the rung the 50-degree detector caught.',
        ],
        answer: 'λ(48 V) = 12.264260 ÷ √48 = 1.770193 Å, under the bar 2d = 1.82 Å; the 44 V rung at 1.848907 Å passed it and caught nothing',
        figures: [{ svg: m8DSolDG(), caption: 'The 48 volt wave, step by step: the ladder division lands at 1.770193 Å, under the Bragg bar 2d = 1.82 Å, while the 44 volt rung at 1.848907 Å missed it.' }],
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Walk the Wien rule for the Sun: compute the peak wavelength at 5778 K and ship the nanometer register, then place your 300 K skin beside it.',
        solution: [
          'Sol. Split the constant from the temperature.',
          'Take the crisis constant: b = 2.897771955×10⁻³ m·K, the ch.1 register.',
          'Now, divide: λmax = b ÷ T = 2.897771955×10⁻³ ÷ 5778 = 5.0151816458982347×10⁻⁷ m.',
          'Now, convert: ×10⁹ gives 501.51816458982347 nm, shipping as 501.518 nm.',
          'So, the meaning: the Sun pours most of its light near 501.518 nm — green-yellow, right where your eyes are tuned.',
          'Check the neighbor: your 300 K skin peaks at 9.66 µm and a 966 K oven at 3.00 µm — hotter, shorter.',
          'Hence λmax(5778 K) = 501.518 nm, the crisis station re-read.',
        ],
        answer: 'λmax = b ÷ T = 501.51816458982347 nm → ship 501.518 nm; the 300 K skin peak sits far away at 9.66 µm',
        figures: [{ svg: m8DSolWien(), caption: 'The Wien walk, step by step: the crisis constant divided by the Sun temperature lands at 501.518 nm; the skin and oven peaks sit far into the infrared.' }],
      },
      {
        q: 'exam-style (NEET register): From R∞ = 1.0973731568539×10⁷ per m, compute the Bohr ground energy, ship the register, and name the Lyman-alpha price that hangs from it.',
        solution: [
          'Sol. Split the product from the register.',
          'Take the pieces: R∞ = 1.0973731568539×10⁷ per m and hc = 1.9864458571×10⁻²⁵ J·m.',
          'Now, multiply: R∞·hc = 2.1798724×10⁻¹⁸ J — the energy of the ground rung.',
          'Now, convert: divide by e = 1.602176634×10⁻¹⁹ C to get 13.605693123464132 eV, shipping as 13.605693 eV.',
          'So, the price that hangs from it: Lyman-alpha at 121.57 nm pays 10.198585 eV of the same ladder.',
          'Check the station: this is the atom-station register from ch.3, re-read on the rail.',
          'Hence E₁ = R∞hc = 13.605693 eV, with the Lyman-alpha price 10.198585 eV riding the same ladder.',
        ],
        answer: 'E₁ = R∞hc = 2.1798724×10⁻¹⁸ J ÷ e = 13.605693 eV (the atom-station register); Lyman-alpha 121.57 nm pays 10.198585 eV',
      },
      {
        q: 'The Ni-62 peak: say what 8.7946 MeV per nucleon names, why the binding curve climbs to it and sags past it, and where Fe-56 sits.',
        solution: [
          'Sol. Split the peak from the valley.',
          'Take the register: Ni-62 binds at 8.7946 MeV per nucleon, the top of the binding-energy curve from ch.6.',
          'Now, the climb: light nuclei gain binding by fusing — few nucleons pay much surface rent, so B/A rises toward the peak.',
          'Now, the sag: heavy nuclei pay Coulomb rent — proton after proton repels, so B/A falls away from the peak.',
          'So, the shoulder: Fe-56 sits just beside the peak, which is why stellar fusion stops at iron.',
          'Check the honesty: the liquid-drop walk gave 8.807105 against a measured 8.7904 — the 0.0167 gap is named, not hidden.',
          'Hence 8.7946 MeV per nucleon is the Ni-62 peak register: the curve climbs to it, sags past it, and Fe-56 rests on the shoulder.',
        ],
        answer: 'Ni-62 binds at 8.7946 MeV/n — the B/A peak; fusion lifts light nuclei toward it, Coulomb rent sags the heavy side, and Fe-56 sits on the shoulder',
      },
    ] },
    { level: 'L4', questions: [
      {
        q: 'Recite the magic-number list from the nuclear door and say what closing a shell does for stability.',
        solution: [
          'Sol. Split the list from the meaning.',
          'Take the list: 2, 8, 20, 28, 50, 82, 126 — the ch.6 nuclear census.',
          'Now, the meaning: at each magic count of protons or neutrons a shell closes, and the nucleus sits extra stable.',
          'Now, the evidence shape: nuclei at magic counts are unusually abundant and slow to excite — the census is measured, not guessed.',
          'Check the reach: helium-4 at 2, oxygen-16 at 8 and calcium-40 at 20 all lead their neighborhoods in stability.',
          'Hence the magic numbers are 2, 8, 20, 28, 50, 82 and 126, and a closed shell buys a stability bump no liquid-drop term predicts.',
        ],
        answer: '2, 8, 20, 28, 50, 82, 126 — closed shells, each buying a measured stability bump',
      },
      {
        q: 'The C-14 clock: from T½ = 5730 y, recompute the decay constant and ship the ch.6 register print.',
        solution: [
          'Sol. Split the half life from the constant.',
          'Take the year: one Julian year is 365.25 × 86400 = 3.15576×10⁷ s.',
          'Now, convert: T½ = 5730 × 3.15576×10⁷ = 1.80825048×10¹¹ s.',
          'Now, the law: λ = ln 2 ÷ T½ = 0.69314718056 ÷ 1.80825048×10¹¹ = 3.8332476×10⁻¹² per second.',
          'So, the register: ch.6 ships the print as 3.83330×10⁻¹² s⁻¹ — carry it exactly as shipped.',
          'Check the sister clock: Ra-226 at 1600 y gives 1.37278×10⁻¹¹ s⁻¹; carbon outwaits radium about 3.6 to 1.',
          'Hence λ(C-14) = 3.83330×10⁻¹² per second (register print), fresh from λ = ln2/T½.',
        ],
        answer: 'λ(C-14) = ln2 ÷ (5730 × 3.15576×10⁷ s) = 3.83330×10⁻¹² s⁻¹ (the ch.6 register print; fresh division 3.8332476×10⁻¹²)',
        figures: [{ svg: m8DSolHalf(), caption: 'Two clocks, one law: the half lives convert through the 3.15576×10⁷ s Julian year, and the longer clock lands on the smaller decay constant.' }],
      },
      {
        q: 'exam-style (board register): Show that V_T = k_B·T/e at 300 K lands on the 25.852 mV device register, and name where ch.5 priced the same coin.',
        solution: [
          'Sol. Split the product from the millivolts.',
          'Take the pieces: k_B = 1.380649×10⁻²³ J/K, T = 300 K, e = 1.602176634×10⁻¹⁹ C.',
          'Now, multiply: k_B·T = 4.141947×10⁻²¹ J — the thermal coin chapter five named kT = 0.025852 eV.',
          'Now, divide by e: 4.141947×10⁻²¹ ÷ 1.602176634×10⁻¹⁹ = 0.025851999786435535 V, which is 25.851999786435535 mV.',
          'So, the register: ship 25.852 mV, the ch.7 diode register.',
          'Check the double price: the same number served ch.5 as kT = 0.025852 eV — one coin, two shelves.',
          'Hence V_T = k_B·T/e = 25.852 mV at 300 K, the device-station register.',
        ],
        answer: 'V_T = (1.380649×10⁻²³ × 300) ÷ (1.602176634×10⁻¹⁹) = 25.852 mV — the same thermal coin ch.5 priced as kT = 0.025852 eV',
      },
    ] },
    { level: 'L5', questions: [
      {
        q: 'exam-style (JEE Main register): Match each JEE Main unit to its door and one pinned number: Dual Nature of Radiation and Matter, Atoms, Nuclei, Electronic Devices.',
        solution: [
          'Sol. Split the four units from the four doors.',
          'Take the first: Dual Nature of Radiation and Matter prices the photon and wave stations — hc = 1239.841984 eV·nm and the ladder 12.264260/√V.',
          'Now, Atoms prices the atom station — E₁ = 13.605693 eV and the Balmer census 656.47, 486.27, 434.17, 410.29 nm.',
          'Now, Nuclei prices the nucleus station — the decay clocks 1.37278×10⁻¹¹ and 3.83330×10⁻¹² per second and the Ni-62 peak 8.7946 MeV/n.',
          'Now, Electronic Devices prices the device station — Si 1.12 eV, Ge 0.72 eV, n_i = 1.0×10¹⁰ per cm³, V_T = 25.852 mV.',
          'Check the depth: all four sit on ground floors this book built, and door one alone prices deep (JEE Advanced, GATE physics, CSIR-NET).',
          'Hence the four units seat one per door, each with its pinned ground-floor numbers.',
        ],
        answer: 'Dual Nature → photon and wave stations (hc = 1239.841984 eV·nm, 12.264260/√V); Atoms → E₁ and the Balmer census; Nuclei → the decay clocks and the Ni-62 peak; Electronic Devices → the gap ladder and V_T = 25.852 mV',
      },
      {
        q: 'exam-style (NEET register): The two-faces habit: for each setup — photoelectric effect, double-slit interference, a cathode-ray track, DG nickel diffraction — name the face shown and the register that prices it.',
        solution: [
          'Sol. Split the four setups from their faces.',
          'Take light first: the photoelectric effect shows the particle face — 500 nm light pays 2.479684 eV a quantum at a time.',
          'Now, light again: double-slit interference shows the wave face — fringes, not hits, when nobody asks which slit.',
          'Now, matter first: the cathode-ray track shows the particle face — a charged particle bending in a field.',
          'Now, matter again: DG nickel diffraction shows the wave face — 1.770193 Å at 48 V, a wavelength doing a wave job.',
          'Check the grammar: no single setup shows both faces — the 8.2 bound V² + D² ≤ 1 keeps the ledger honest.',
          'Hence each setup shows one face, priced by a register this book already shipped.',
        ],
        answer: 'photoelectric = particle (2.479684 eV at 500 nm); interference = wave; cathode track = particle; DG 48 V = wave (1.770193 Å) — one face per setup, the 8.2 grammar',
      },
    ] },
    { level: 'L6', questions: [
      {
        q: 'Assemble the arc-spine table from memory: seven rows of station, chapter, pinned number, exam unit. Then check row by row against the lesson table and correct what memory bent.',
        solution: [
          'Sol. Split the recall from the check.',
          'Take the skeleton: seven stations in chapter order, one number each, one unit where the exams price it.',
          'Now, write the rows: crisis (ch.1) 501.518 nm; photon (ch.2) hc = 1239.841984 eV·nm; atom (ch.3) E₁ = 13.605693 eV; X ray (ch.4) 24.796840 pm.',
          'Now, finish the rows: wave (ch.5) 1.770193 Å at 48 V; nucleus (ch.6) 1.37278×10⁻¹¹ per second; device (ch.7) V_T = 25.852 mV.',
          'Now, seat the units: Dual Nature carries the photon and wave stations, Atoms the atom station, Nuclei the nucleus station, Electronic Devices the device station.',
          'Check the digits: compare each row with the lesson table; a bent digit is a re-learn, not a shame.',
          'Hence the table rebuilds in seven rows, and the checking turn turns memory into a register.',
        ],
        answer: 'crisis 501.518 nm; photon hc = 1239.841984 eV·nm; atom E₁ = 13.605693 eV; X ray 24.796840 pm; wave 1.770193 Å at 48 V; nucleus λ(Ra-226) = 1.37278×10⁻¹¹ s⁻¹; device V_T = 25.852 mV — with the four units seated on their stations',
      },
      {
        q: 'Argue the survey limits from what each door owns: for each of the four doors, name one ground-floor price and one deferral, and defend the deferral as honest.',
        solution: [
          'Sol. Split the four doors from the defense.',
          'Take door one: priced — the bound V² + D² ≤ 1 with D = 0.6 forcing V ≤ 0.8 exact; deferred — the Schrödinger equation, never solved here.',
          'Now, door two: priced — E₁ = 13.605693 eV and the series census; deferred — fine structure, with α = 7.2973525693×10⁻³ named but not derived.',
          'Now, door three: priced — the decay clocks and the Ni-62 peak 8.7946 MeV/n; deferred — the shell model, with the magic numbers named.',
          'Now, door four: priced — Si 1.12 eV, Ge 0.72 eV, V_T = 25.852 mV; deferred — band theory from crystal potentials.',
          'Check the defense: every deferral names its deep book, and every priced number is engine-verified — named limits, never hidden ones.',
          'Hence the survey is honest exactly because each deferral has a name and each price has a register.',
        ],
        answer: 'door one: the bound priced, Schrödinger deferred; door two: E₁ priced, fine structure deferred (α named); door three: decay clocks priced, shell model deferred (magic numbers named); door four: gap ladder priced, band theory deferred — every deferral named, every price verified',
      },
    ] },
  ] },
]

/* ------------------------------------------------------------------ */
/* the lesson object                                                   */
/* ------------------------------------------------------------------ */
const lessonMod8D: Lesson = {
  id: 'mod-the-doors-named',
  number: '8.4',
  title: 'The Doors Named',
  concepts: ['the arc rail', 'registers and re-reading', 'the four deep doors', 'exam registers', 'honest limits', 'the book close'],
  objectives: [
    'walk the arc rail and recite one pinned number per station',
    'recompute the spine prices: 2.479684 eV at 500 nm, 24.796840 pm at 50 kV, 1.770193 Å at 48 V, 501.518 nm at 5778 K, 3.83330×10⁻¹² s⁻¹ for C-14',
    'match each JEE Main and NEET unit to its door and its ground-floor numbers',
    'state the four honest limits and defend each deferral as named, not hidden',
    'name the next steps: the deep books, the taste registers, the revision sheet',
  ],
  prerequisites: ['mod-the-deep-map', 'mod-special-purpose-diodes'],
  sources: ['codata-2018', 'jee-main-2026-syllabus', 'neet-2026-syllabus'],
  blocks: [...m8DblocksA, ...m8DblocksB, ...m8DblocksC, ...m8DblocksD],
}

export { lessonMod8D }
