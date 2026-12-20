
    /* the third solution-figure builder — the 1:4:9 ionization bars mini */
    const m3BSolBars = (): string => {
      const W = 560, H = 220
      const parts: string[] = []
      parts.push(m3Brect(0, 0, W, H, m3Bpal.paper))
      parts.push(m3Btxt(24, 34, 'ionization potentials: the 1 : 4 : 9 law', 13, m3Bpal.greenInk, 'start', 'bold'))
      const bars: Array<{ label: string; v: number; x: number; e: string }> = [
        { label: 'H', v: 13.6, x: 80, e: '13.6 eV' },
        { label: 'He⁺', v: 54.4, x: 230, e: '54.4 eV' },
        { label: 'Li²⁺', v: 122.4, x: 380, e: '122.4 eV' },
      ]
      const scale = 120 / 122.4
      for (const b of bars) {
        const h = b.v * scale
        parts.push(m3Brect(b.x, 176 - h, 90, h, h > 100 ? m3Bpal.panel : m3Bpal.panel2, m3Bpal.green, 1.6, 4))
        parts.push(m3Btxt(b.x + 45, 170 - h, b.e, 12, m3Bpal.orange, 'middle', 'bold'))
        parts.push(m3Btxt(b.x + 45, 194, b.label, 12.5, m3Bpal.greenInk, 'middle', 'bold'))
      }
      parts.push(m3Btxt(80, 212, '1', 12, m3Bpal.mid, 'middle'))
      parts.push(m3Btxt(275, 212, '4  (Z² = 4)', 12, m3Bpal.mid, 'middle'))
      parts.push(m3Btxt(470, 212, '9  (Z² = 9)', 12, m3Bpal.mid, 'middle'))
      return m3Bsvg(W, H, 'The ionization bars 13.6, 54.4 and 122.4 eV rising as the squares 1, 4, 9', parts)
    }

    { kind: 'quiz', title: 'Self-check — the energy ladder', items: [
      {
        q: 'The radius of the third Bohr orbit of hydrogen is:',
        options: ['0.529 Å — that is the ground orbit itself', '2.117 Å — that is the n = 2 orbit, 4a₀', '4.763 Å — r₃ = 9a₀ = 9 × 0.529 Å', '8.467 Å — that is the n = 4 orbit, 16a₀', '21.2 Å — that misreads the ladder as linear in n'],
        answer: 2,
        explain: "The radius ladder grows as n²: r₃ = 9a₀ = 9 × 5.2918 × 10⁻¹¹ m = 4.7626 × 10⁻¹⁰ m = 4.763 Å. Option 0 is r₁, option 1 is r₂ = 4a₀, option 3 is r₄ = 16a₀, and option 4 wrongly scales linearly (30a₀ would be 15.9 Å anyway — 21.2 Å matches nothing on the ladder).",
      },
      {
        q: 'The total energy of the electron in the second Bohr orbit is:',
        options: ['−3.40 eV — E₂ = −13.6/4', '−1.51 eV — that is E₃, one rung higher', '−13.6 eV — that is the ground level E₁', '−0.85 eV — that is E₄', '−6.80 eV — that is the potential energy at n = 2, not the total'],
        answer: 0,
        explain: "E₂ = −13.6057/2² = −3.4014 eV, exactly one quarter of the ground depth. The −6.80 eV option is the classic virial slip: the potential energy at n = 2 is U = 2E = −6.80 eV, but the TOTAL energy is −3.40 eV, with KE = +3.40 eV making up the difference.",
      },
      {
        q: 'The ionization potential of the helium ion He⁺ is:',
        options: ['13.6 eV — that is hydrogen (Z = 1)', '27.2 eV — that scales linearly in Z; the law is quadratic', '6.8 eV — that scales as 1/Z, backwards', '122.4 eV — that is Li²⁺ (Z = 3)', '54.4 eV — 13.6 × Z² = 13.6 × 4'],
        answer: 4,
        explain: "The Z² law prices every hydrogenic ground state at 13.6 Z² eV. For He⁺, Z = 2: 13.6057 × 4 = 54.4228 eV. The 27.2 eV option applies Z once instead of squared — the single most common exam slip on this register; 122.4 eV belongs to Li²⁺ where Z = 3.",
      },
      {
        q: 'The ratio v₂/v₁ of the orbital speeds in the second and first Bohr orbits is:',
        options: ['4 — that is the radius ratio r₂/r₁, not the speeds', '1/4 — that is E₂/E₁, the energy quartering', '2 — backwards; the outer orbits are slower', '1/2 — vₙ = v₁/n', '1 — the speeds are not equal; they fall as 1/n'],
        answer: 3,
        explain: "The speed ladder is vₙ = v₁/n = αc/n, so v₂/v₁ = 1/2: the second orbit runs at 1.0938 × 10⁶ m/s against the ground state's 2.1877 × 10⁶ m/s. The radius ladder (4×) and the energy ladder (quartering) both point the opposite way to the speeds — keeping the three ladders separate is the whole exam game here.",
      },
      {
        q: 'The revolution frequency of the electron in the ground Bohr orbit is:',
        options: ['6.58 × 10¹⁵ Hz — f = 2|E₁|/h exactly', '3.29 × 10¹⁵ Hz — that is |E₁|/h, half the value', '1.64 × 10¹⁵ Hz — a quartering with no origin', '6.58 × 10¹⁴ Hz — a factor-of-ten slip', '1.32 × 10¹⁶ Hz — that doubles the correct value'],
        answer: 0,
        explain: "The exact Bohr identity f_rev,1 = 2|E₁|/h = 2 × 2.1799 × 10⁻¹⁸ J / 6.62607015 × 10⁻³⁴ J·s = 6.5797 × 10¹⁵ Hz. The factor of 2 is the virial split talking: the kinetic energy is |E₁|, and f = v/2πr = mv²/h = 2KE/h = 2|E₁|/h. The identity returns as the correspondence principle in lesson 3.4.",
      },
    ] },
    { kind: 'exercises', title: 'Exercises — the level arithmetic', sets: [
      { level: 'L1', questions: [
        { q: 'Compute the radius of the second Bohr orbit in metres and in angstroms.', solution: [
          "Sol. The radius ladder is rₙ = n²·a₀ with a₀ = 5.2918 × 10⁻¹¹ m.",
          "Take n = 2: r₂ = 4a₀ = 4 × 5.2918 × 10⁻¹¹ = 2.1167 × 10⁻¹⁰ m.",
          "Convert: 1 Å = 10⁻¹⁰ m, so r₂ = 2.117 Å.",
          "Hence r₂ = 2.1167 × 10⁻¹⁰ m = 2.117 Å — four ground radii wide.",
        ], answer: "r₂ = 2.1167 × 10⁻¹⁰ m = 2.117 Å" },
        { q: 'Evaluate the total energy of the electron in the third Bohr orbit.', solution: [
          "Sol. The energy ladder reads Eₙ = −13.6057/n² eV.",
          "Take n = 3: E₃ = −13.6057/9.",
          "Compute: 13.6057/9 = 1.5117, so E₃ = −1.5117 eV.",
          "Hence E₃ = −1.51 eV — one ninth of the ground depth, exactly as the n² law demands.",
        ], answer: "E₃ = −1.5117 eV ≈ −1.51 eV" },
      ] },
      { level: 'L2', questions: [
        { q: 'Find the orbital speed of the electron in the second Bohr orbit.', solution: [
          "Sol. The speed ladder is vₙ = v₁/n with v₁ = 2.1877 × 10⁶ m/s.",
          "Take n = 2: v₂ = 2.1877 × 10⁶/2.",
          "Compute: v₂ = 1.0938 × 10⁶ m/s.",
          "Hence v₂ = 1.09 × 10⁶ m/s — the second orbit runs at half the ground speed, i.e. c/274.",
        ], answer: "v₂ = 1.0938 × 10⁶ m/s" },
        { q: 'How much energy does it take to ionize a hydrogen atom whose electron already sits in the n = 2 level?', solution: [
          "Sol. Ionization from level n costs +|Eₙ| — the climb from the level to the continuum at E = 0.",
          "Take E₂ = −3.4014 eV.",
          "The price is the depth: +3.4014 eV.",
          "Hence 3.40 eV — a quarter of the ground-state ionization energy, which is why excited atoms are so easily stripped.",
        ], answer: "3.40 eV (the depth |E₂|)" },
        { q: 'Compute the orbital period of the electron in the n = 2 orbit.', solution: [
          "Sol. The period ladder is Tₙ = T₁·n³ with T₁ = 1.51983 × 10⁻¹⁶ s.",
          "Take n = 2: T₂ = 8 T₁.",
          "Compute: T₂ = 8 × 1.51983 × 10⁻¹⁶ = 1.21586 × 10⁻¹⁵ s.",
          "Hence T₂ = 1.22 × 10⁻¹⁵ s — eight ground periods for the bigger, slower lap.",
        ], answer: "T₂ = 1.2159 × 10⁻¹⁵ s" },
      ] },
      { level: 'L3', questions: [
        { q: 'A hydrogen electron falls from n = 2 to n = 1. What photon energy does the fall emit?', figures: [{ caption: 'The 2 → 1 fall on the level ladder: the gap from −3.40 to −13.60 eV pays out one 10.20 eV ultraviolet photon — THIS fall, THIS gap, THIS photon.', svg: m3BSolJump() }], solution: [
          "Sol. The frequency condition prices the photon: hν = Eᵢ − E_f.",
          "Take E₂ = −3.4014 eV and E₁ = −13.6057 eV.",
          "Compute: ΔE = −3.4014 − (−13.6057) = +10.2043 eV.",
          "Check with the ladder shortcut: E₁ − E₂ = E₁(1 − 1/4) = 10.2043 eV ✓.",
          "Hence 10.20 eV — the Lyman-alpha ultraviolet photon, the deepest gap on the whole ladder.",
        ], answer: "10.20 eV" },
        { q: 'Evaluate the fourth Bohr level of hydrogen, and state how many ground depths it holds.', solution: [
          "Sol. E₄ = −13.6057/4² = −13.6057/16.",
          "Compute: 13.6057/16 = 0.8504, so E₄ = −0.8504 eV.",
          "Read the depth ratio: 0.8504/13.6057 = 1/16.",
          "Hence E₄ = −0.85 eV — one sixteenth of the ground depth; the n² law quarters the depth again from n = 2 (1/4 → 1/16).",
        ], answer: "E₄ = −0.8504 eV (1/16 of E₁)" },
        { q: 'Evaluate the total energy of the He⁺ ion when its electron is in the n = 2 level.', figures: [{ caption: 'The He⁺ ladder compressed by Z² = 4: its n = 2 level lands exactly on −54.4/4 = −13.6 eV — the hydrogen ground depth resurfaced one rung up.', svg: m3BSolHe() }], solution: [
          "Sol. For He⁺, Z = 2: Eₙ(Z) = −13.6057 Z²/n² eV.",
          "Take Z = 2, n = 2: E₂ = −13.6057 × 4/4.",
          "The Z² and n² cancel: E₂ = −13.6057 eV.",
          "Hence E₂(He⁺) = −13.6 eV — the hydrogen GROUND depth, met again one rung up the helium ladder; the Z²/n² arithmetic takes the value 1 wherever n = Z.",
        ], answer: "E₂(He⁺) = −13.60 eV" },
      ] },
      { level: 'L4', questions: [
        { q: 'Compute the ionization potential of the Li²⁺ ion (the lithium atom stripped of both electrons), and verify the 1 : 4 : 9 ladder.', figures: [{ caption: 'The ionization bars 13.6 / 54.4 / 122.4 eV standing in the exact ratio 1 : 4 : 9 — THIS panel is the Z² law measured in electron-volts.', svg: m3BSolBars() }], solution: [
          "Sol. Li²⁺ is hydrogenic with Z = 3: E_ion = 13.6057 Z² eV.",
          "Take Z = 3: E_ion = 13.6057 × 9.",
          "Compute: 13.6057 × 9 = 122.4512 eV.",
          "Verify the ladder: 13.6 : 54.4 : 122.4 = 1 : 4 : 9 exactly — the squares of the nuclear charges.",
          "Hence 122.45 eV (printed 122.4 eV).",
        ], answer: "E_ion(Li²⁺) = 122.45 eV" },
        { q: 'Which Bohr orbit has a total energy of −0.544 eV?', solution: [
          "Sol. Invert the ladder: −0.544 = −13.6057/n², so n² = 13.6057/0.544.",
          "Compute: n² = 25.01 — one fifth of 13.6057 is 2.7211, and 0.544 × 5 = 2.72 ✓.",
          "Hence n = 5 — the level printed −0.544 eV on the ladder table; its depth is exactly one twenty-fifth of the ground's.",
        ], answer: "n = 5" },
        { q: 'Use the virial split to state the kinetic energy of the electron in the n = 3 orbit without any new arithmetic.', solution: [
          "Sol. The virial split reads KE = −E on every Bohr orbit.",
          "Take E₃ = −1.5117 eV.",
          "Then KE = −E₃ = +1.5117 eV.",
          "Hence KE(n = 3) = +1.51 eV = 2.4214 × 10⁻¹⁹ J — half the ground-state kinetic energy, one ninth of it, exactly as the n² ladder dictates.",
        ], answer: "KE = +1.5117 eV" },
      ] },
      { level: 'L5', questions: [
        { q: 'Express the ground-state speed of He⁺ as a fraction of the speed of light.', solution: [
          "Sol. The ionic speed ladder is vₙ(Z) = Z·v₁/n with v₁ = αc.",
          "Take Z = 2, n = 1: v₁(He⁺) = 2αc.",
          "Compute: v₁ = 2 × 2.1877 × 10⁶ = 4.3754 × 10⁶ m/s, and 2α = 2/137.036 = 1/68.5.",
          "Hence v₁(He⁺) = c/68.5 — the stripped helium electron runs at 1.46 percent of light speed, twice its hydrogen cousin.",
        ], answer: "v₁(He⁺) = 4.3754 × 10⁶ m/s = c/68.5" },
        { q: 'Compute the orbital period and the revolution frequency at n = 10.', solution: [
          "Sol. The period ladder is Tₙ = T₁n³; the frequency ladder its exact reciprocal.",
          "Take n = 10: T₁₀ = 1000 × T₁ = 1000 × 1.51983 × 10⁻¹⁶ s.",
          "Compute: T₁₀ = 1.51983 × 10⁻¹³ s.",
          "The frequency: f = 1/T₁₀ = 6.5797 × 10¹² Hz — a thousandfold slowdown from the ground clock.",
          "Hence T₁₀ = 1.52 × 10⁻¹³ s and f_rev,10 = 6.58 × 10¹² Hz — the ladder slows toward classical speeds, which is the correspondence principle's raw material.",
        ], answer: "T₁₀ = 1.5198 × 10⁻¹³ s; f_rev,10 = 6.58 × 10¹² Hz" },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove from the force balance alone that KE = −E on every Bohr orbit, and verify numerically at the ground state.', solution: [
          "Sol. Start from the balance: m_ev²/r = k_e e²/r², so m_ev² = k_e e²/r.",
          "Halve it: KE = m_ev²/2 = k_e e²/2r.",
          "The total energy on a Bohr orbit is E = KE − k_e e²/r = k_e e²/2r − k_e e²/r = −k_e e²/2r.",
          "Compare: KE = +k_e e²/2r = −E — proven in two lines.",
          "Verify at n = 1: E₁ = −13.6057 eV, so KE should be +13.6057 eV = 2.1799 × 10⁻¹⁸ J; the direct compute m_ev₁²/2 = 9.1093837015 × 10⁻³¹ × (2.1876913 × 10⁶)²/2 = 2.1799 × 10⁻¹⁸ J ✓.",
          "Hence the split is exact: KE = −E = |E| on every rung — half the binding is motion.",
        ], answer: "KE = −E (verified: 2.1799 × 10⁻¹⁸ J at n = 1)" },
        { q: 'Estimate how tightly the upper ladder crowds the continuum: evaluate |E₁₁| and compare it with the ground depth.', solution: [
          "Sol. The convergence test: |Eₙ| = 13.6057/n² eV.",
          "Take n = 11: |E₁₁| = 13.6057/121.",
          "Compute: |E₁₁| = 0.1124 eV.",
          "Compare: |E₁₁|/|E₁| = 0.1124/13.6057 = 1/121 — already under one percent of the ground depth.",
          "Hence by n = 11 the ladder sits within 0.11 eV of freedom, and the 1/n² tail closes it onto the continuum — the reason spectra show series limits rather than a highest line.",
        ], answer: "|E₁₁| = 0.1124 eV = |E₁|/121 < |E₁|/100" },
      ] },
    ] },
  ],
}
