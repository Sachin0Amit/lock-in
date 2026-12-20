    { kind: 'quiz', title: 'Self-check — the series census', items: [
      {
        q: 'Which series of hydrogen owns lines in the visible window (380-700 nm)?',
        options: ['Lyman — its whole family sits below 122 nm', 'Paschen — its alpha line is already at 1875.63 nm', 'Brackett — deep infrared, 1458.82 nm limit', 'Pfund — the deepest infrared family', 'Balmer — its members cross 380-700 nm, the only family that does'],
        answer: 4,
        explain: "The visible-window census admits one family: Balmer (n_f = 2), whose alpha line 656.47 nm, beta 486.27 nm, gamma 434.17 nm and delta 410.29 nm all land inside the eye's band. Lyman is entirely ultraviolet (limit 91.18 nm); Paschen, Brackett and Pfund are entirely infrared. This is why a hydrogen discharge tube glows pink-red — one line, H-alpha, does the visible talking.",
      },
      {
        q: 'The Balmer series limit is:',
        options: ['91.18 nm — that is the Lyman limit (n_f = 1)', '121.57 nm — that is Lyman-alpha', '656.47 nm — that is H-alpha, the first member, not the limit', '364.71 nm — n_f squared times 91.176 = 4 × 91.176', '820.59 nm — that is the Paschen limit'],
        answer: 3,
        explain: "The limit law reads lambda_limit = n_f² × 91.176 nm; for Balmer n_f = 2, so 4 × 91.176 = 364.71 nm — the classic 3646 Å print. The limit sits just past the violet edge of the visible window, which is why the Balmer members crowd toward 397.0, 388.9, 383.5 nm and then leave the window.",
      },
      {
        q: 'The Paschen-alpha (4 → 3) line lies at:',
        options: ['121.57 nm — that is Lyman-alpha (2 → 1)', '1875.63 nm — the 4 → 3 fall at 1/9 − 1/16 of R_H', '656.47 nm — that is H-alpha (3 → 2)', '486.27 nm — that is H-beta (4 → 2)', '4052.28 nm — that is Brackett-alpha (5 → 4)'],
        answer: 1,
        explain: "Paschen means landing on n_f = 3: 1/λ = R_H(1/9 − 1/16) = R_H × 7/144, giving λ = 144/(7 × 1.0967758 × 10⁷) = 1875.63 nm — infrared, a 0.66 eV photon. The distractors are the other series' alpha lines; keeping the landing lanes straight is the whole exercise.",
      },
      {
        q: 'The photon energy of the H-beta line (4 → 2) is:',
        options: ['1.89 eV — that is H-alpha (3 → 2)', '10.20 eV — that is Lyman-alpha (2 → 1)', '12.09 eV — that is Lyman-beta (3 → 1)', '2.55 eV — 1239.842/486.27 on the hc ladder', '2.86 eV — that is H-gamma (5 → 2)'],
        answer: 3,
        explain: "H-beta is the 4 → 2 fall at 486.27 nm; the hc ladder prices it at 1239.842/486.27 = 2.5497 eV, printed 2.55 eV. Equivalently the depth difference reads 13.6057 × (1/4 − 1/16) = 2.5511 eV at the 13.6 register — both round to 2.55. The other options are the neighbouring lines' energies.",
      },
      {
        q: 'The Lyman series limit is:',
        options: ['364.71 nm — that is the Balmer limit', '656.47 nm — that is H-alpha', '91.18 nm — the n_f = 1 horizon, 1/R_H', '820.59 nm — that is the Paschen limit', '1458.82 nm — that is the Brackett limit'],
        answer: 2,
        explain: "With n_f = 1 the limit law gives 1² × 91.176 = 91.18 nm — the deepest line the ladder can price, the ∞ → 1 fall whose photon energy is the full ionization 13.6 eV. It is also the constant from which the law builds every other limit: each is the Lyman limit times a perfect square.",
      },
    ] },
    { kind: 'exercises', title: 'Exercises — the census arithmetic', sets: [
      { level: 'L1', questions: [
        { q: 'Compute the wavelength of the H-alpha line (3 → 2) from the Rydberg formula.', figures: [{ caption: 'The H-alpha compute from subtraction to energy: 1/λ = R_H × 5/36 → 656.47 nm vacuum → 1.89 eV — THIS panel is the entire exercise in one column.', svg: m3CSolHa() }], solution: [
          "Sol. The subtraction for 3 → 2 reads 1/λ = R_H(1/4 − 1/9).",
          "Take the common denominator: 1/4 − 1/9 = 5/36.",
          "Compute: λ = 36/(5 × 1.0967758 × 10⁷) = 6.5647 × 10⁻⁷ m.",
          "Hence H-alpha = 656.47 nm in vacuum — the pink-red of the discharge tube.",
        ], answer: "λ(3→2) = 656.47 nm" },
        { q: 'What photon energy does the Lyman-alpha fall (2 → 1) emit?', solution: [
          "Sol. Price the depths: E₂ = −3.4014 eV, E₁ = −13.6057 eV.",
          "Take the fall's energy: ΔE = E₂ − E₁ = 10.2043 eV.",
          "Check on the hc ladder: 1239.842/10.2043 = 121.5 nm — Lyman-alpha's own wavelength ✓.",
          "Hence 10.20 eV — the deepest gap on the ladder, paid in one ultraviolet photon.",
        ], answer: "10.20 eV" },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the Lyman-alpha wavelength directly from the Rydberg formula.', solution: [
          "Sol. The fall is 2 → 1: 1/λ = R_H(1/1 − 1/4) = R_H × 3/4.",
          "Compute: λ = 4/(3 × 1.0967758 × 10⁷) = 1.2157 × 10⁻⁷ m.",
          "Hence Lyman-alpha = 121.57 nm — ultraviolet, invisible to the eye, bright to every solar instrument.",
        ], answer: "λ(2→1) = 121.57 nm" },
        { q: 'Evaluate the Balmer series limit and reconcile it with the classic 3646 Å print.', solution: [
          "Sol. The limit law: λ_limit = n_f²/R_H with n_f = 2.",
          "Compute: λ = 4/(1.0967758 × 10⁷) = 3.6471 × 10⁻⁷ m = 364.71 nm.",
          "Convert to angstroms: 364.71 nm = 3647.1 Å ≈ 3646 Å (the classic print's rounding).",
          "Hence the Balmer limit = 364.71 nm — just past the violet edge of the visible window.",
        ], answer: "λ_limit(Balmer) = 364.71 nm = 3646 Å" },
        { q: 'Compute the Lyman-beta wavelength (3 → 1).', solution: [
          "Sol. The fall is 3 → 1: 1/λ = R_H(1/1 − 1/9) = R_H × 8/9.",
          "Compute: λ = 9/(8 × 1.0967758 × 10⁷) = 1.0257 × 10⁻⁷ m.",
          "Hence Lyman-beta = 102.57 nm — deeper than alpha, as the bigger gap demands.",
        ], answer: "λ(3→1) = 102.57 nm" },
      ] },
      { level: 'L3', questions: [
        { q: 'Compute the Paschen-alpha wavelength (4 → 3) and name its region.', figures: [{ caption: 'The Paschen-alpha compute: 1/λ = R_H × 7/144 → 1875.63 nm, infrared, 0.66 eV — THIS panel shows the smaller gap wearing a longer wave.', svg: m3CSolPaschen() }], solution: [
          "Sol. The fall is 4 → 3: 1/λ = R_H(1/9 − 1/16) = R_H × 7/144.",
          "Compute: λ = 144/(7 × 1.0967758 × 10⁷) = 1.8756 × 10⁻⁶ m = 1875.63 nm.",
          "Place it: 1875.63 nm exceeds the 700 nm red edge — infrared.",
          "Hence Paschen-alpha = 1875.63 nm (IR), a 0.66 eV photon.",
        ], answer: "λ(4→3) = 1875.63 nm (infrared)" },
        { q: 'Evaluate the H-delta line (6 → 2) and confirm it stays inside the visible window.', solution: [
          "Sol. The subtraction for 6 → 2: 1/4 − 1/36 = 8/36 = 2/9.",
          "Compute: λ = 9/(2 × 1.0967758 × 10⁷) = 4.1029 × 10⁻⁷ m = 410.29 nm.",
          "Check the window: 410.29 nm lies inside 380-700 nm — visible, at the violet end.",
          "Hence H-delta = 410.29 nm — the fourth bright Balmer print, 3.02 eV of photon.",
        ], answer: "λ(6→2) = 410.29 nm (visible)" },
        { q: 'Compute the Brackett-alpha wavelength (5 → 4).', solution: [
          "Sol. The fall is 5 → 4: 1/λ = R_H(1/16 − 1/25) = R_H × 9/400.",
          "Compute: λ = 400/(9 × 1.0967758 × 10⁷) = 4.0523 × 10⁻⁶ m = 4052.28 nm.",
          "Hence Brackett-alpha = 4052.28 nm — deep infrared, a 0.31 eV photon, four times the Paschen-alpha wavelength.",
        ], answer: "λ(5→4) = 4052.28 nm" },
      ] },
      { level: 'L4', questions: [
        { q: 'Verify the limit-scaling law for the Paschen limit (820.59 nm) and the Brackett limit (1458.82 nm).', figures: [{ caption: 'The limit law at work: n_f² × 91.176 nm building 820.59 (×9) and 1458.82 (×16) from the Lyman constant — THIS panel is the scaling check itself.', svg: m3CSolLimit() }], solution: [
          "Sol. The law: λ_limit(n_f) = n_f² × 91.176 nm.",
          "Check n_f = 3: 9 × 91.176 = 820.58 nm ✓ (the Paschen limit).",
          "Check n_f = 4: 16 × 91.176 = 1458.82 nm ✓ (the Brackett limit).",
          "Hence one constant builds every limit — the squares of the landing levels.",
        ], answer: "820.59 nm = 9 × 91.176; 1458.82 nm = 16 × 91.176 ✓" },
        { q: 'What photon energy does the H-gamma line (5 → 2) carry?', solution: [
          "Sol. Compute the wavelength first: 1/4 − 1/25 = 21/100.",
          "Take λ = 100/(21 × 1.0967758 × 10⁷) = 434.17 nm.",
          "Price it on the hc ladder: E = 1239.842/434.17 = 2.8556 eV.",
          "Hence 2.86 eV — H-gamma's photon, printed 2.86 eV in the register.",
        ], answer: "E(5→2) = 2.86 eV" },
        { q: 'Compute the Paschen-beta wavelength (5 → 3).', solution: [
          "Sol. The fall is 5 → 3: 1/λ = R_H(1/9 − 1/25) = R_H × 16/225.",
          "Compute: λ = 225/(16 × 1.0967758 × 10⁷) = 1.2822 × 10⁻⁶ m = 1282.17 nm.",
          "Hence Paschen-beta = 1282.17 nm — infrared, shorter than Paschen-alpha because the gap is deeper.",
        ], answer: "λ(5→3) = 1282.17 nm" },
      ] },
      { level: 'L5', questions: [
        { q: 'Convert the computed vacuum H-alpha wavelength into an air wavelength, and state why the two differ.', solution: [
          "Sol. Air slows light by n_air = 1.00028 at these wavelengths.",
          "Take the vacuum compute: 656.47 nm.",
          "Convert: λ_air = 656.47/1.00028 = 656.28 nm.",
          "Hence 656.28 nm in air — the laboratory print; the 0.19 nm shortfall is the room's refraction, not the atom's physics. Never mix the registers.",
        ], answer: "λ_air = 656.28 nm (vacuum 656.47 nm ÷ 1.00028)" },
        { q: 'The Lyman family: compute the gamma line (4 → 1) and verify it sits between beta and the limit.', solution: [
          "Sol. The fall is 4 → 1: 1/λ = R_H(1 − 1/16) = R_H × 15/16.",
          "Compute: λ = 16/(15 × 1.0967758 × 10⁷) = 9.7249 × 10⁻⁸ m = 97.25 nm.",
          "Order check: 121.57 (alpha) > 102.57 (beta) > 97.25 (gamma) > 91.18 (limit) ✓ — the family crowds downward.",
          "Hence Lyman-gamma = 97.25 nm, two steps above the 91.18 nm horizon.",
        ], answer: "λ(4→1) = 97.25 nm, between beta and the limit ✓" },
      ] },
      { level: 'L6', questions: [
        { q: 'Derive the limit law λ_limit = n_f²/R_H from the Rydberg formula, and explain why no line of a series can fall beyond its limit.', solution: [
          "Sol. Take the Rydberg formula: 1/λ = R_H(1/n_f² − 1/n_i²).",
          "Push the emitter up: as n_i → ∞ the second term vanishes, leaving 1/λ_limit = R_H/n_f².",
          "Invert: λ_limit = n_f²/R_H = n_f² × 91.176 nm.",
          "The beyond-check: for finite n_i the subtraction 1/n_f² − 1/n_i² is STRICTLY LARGER than 1/n_f², so 1/λ > 1/λ_limit and λ < λ_limit always.",
          "Hence the limit is the family's horizon — every member sits on the short-wave side, crowding toward it but never crossing; crossing would need a starting level deeper than the continuum, and the ladder has none.",
        ], answer: "λ_limit = n_f²/R_H; finite members always stay short of it" },
        { q: 'Census the visible window honestly: where do the Balmer members crowd, and which members lie beyond the four bright prints?', solution: [
          "Sol. The window is 380-700 nm; the bright four are 656.47, 486.27, 434.17, 410.29 nm.",
          "Take the next members: 7 → 2 gives 1/4 − 1/49 = 45/196, λ = 196/(45 R_H) = 397.0 nm.",
          "Continue: 8 → 2 gives 388.9 nm; 9 → 2 gives 383.5 nm — all inside the window.",
          "The limit itself sits at 364.71 nm — BELOW the 380 nm violet edge, just outside.",
          "Hence the honest census: Balmer owns the window exclusively, with infinitely many members crowding from 656.47 down toward 364.71; the four bright prints are the wide-spaced low members, the tail crowds at the violet edge, and the family exits the window before its limit arrives.",
        ], answer: "the tail runs 397.0 / 388.9 / 383.5 nm toward the 364.71 nm limit past the violet edge" },
      ] },
    ] },
  ],
}
