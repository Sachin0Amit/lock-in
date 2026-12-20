    { kind: 'quiz', title: 'Self-check — the limits and the rescue of the rescue', items: [
      {
        q: 'The correspondence ratio at n = 100 (nu of the 100 → 99 jump over the 100th revolution frequency) is:',
        options: ['1.17284 — that is the n = 10 rung', '1.00150 — that is the n = 1000 rung', '2.000 — that is the large-n LIMIT, not n = 100', '0.8557 — that is the reciprocal at n = 10', '1.01520 — the exact fraction 19900/19602'],
        answer: 4,
        explain: "The correspondence ladder reads n(2n − 1)/(2(n − 1)²); at n = 100 that is 100 × 199/(2 × 9801) = 19900/19602 = 1.01520. The n = 10 rung is 1.17284, the n = 1000 rung is 1.00150, and 2.000 is where the ratio would sit if the ladder never converged — it converges instead, which is the whole point.",
      },
      {
        q: 'The de Broglie wavelength of the electron on the FIRST Bohr orbit is:',
        options: ['0.33249 nm — exactly 2πa₀', '0.0529 nm — that is a₀ itself, the radius, not the wave', '3.3249 nm — a factor-of-ten slip on the conversion', '0.66499 nm — that is the n = 2 wave', '6.626 nm — that misapplies Planck\'s constant directly'],
        answer: 0,
        explain: "The identity λ_dB(n) = 2πa₀·n is exact on every Bohr orbit; at n = 1 the wave is 2π × 5.2918 × 10⁻¹¹ m = 3.3249 × 10⁻¹⁰ m = 0.33249 nm. The 0.66499 nm option is the n = 2 wave, and the 0.0529 nm option confuses the orbit's radius with the wave that wraps it — the circumference is 2π times longer than the radius, and so is the wave.",
      },
      {
        q: 'The first excitation potential of mercury vapour — the Franck-Hertz energy — is:',
        options: ['13.6 eV — that is hydrogen\'s binding energy', '10.2 eV — that is Lyman-alpha\'s photon', '4.9 eV — the mercury quantum, replayed as 254 nm UV', '54.4 eV — that is He⁺\'s ionization', '9.8 eV — that is the SECOND dip, 2 × 4.9'],
        answer: 2,
        explain: "Franck and Hertz measured mercury absorbing energy only in 4.9 eV quanta — the first excitation potential — and the excited atoms re-emitted it as the 254 nm ultraviolet line (1239.842/4.9 = 253.03 nm computed, within 1% of the observed 254). The 9.8 eV option is the second dip: two whole collisions, not a new quantum.",
      },
      {
        q: 'The deepest reason the Bohr model fails for neutral helium is:',
        options: ['its ladder runs out of levels above n = 6', 'its ground-state speed would exceed c/137', 'the Z² law fails numerically for Z = 2', 'the Rydberg constant shifts too far from its hydrogen value', 'TWO electrons — the model owns no handle on their mutual repulsion'],
        answer: 4,
        explain: "Helium has two electrons, and each sees a nucleus PARTIALLY screened by the other — an electron-electron interaction the Bohr arithmetic has no slot for. The single-integer orbit is one particle around one charge; the Z² law cannot even decide which Z to use (unsceened 2 or screened 1 — the observed answer sits between), and the ladder arithmetic collapses. This failure class is the model's honest edge, and the quantum-mechanics book owns it.",
      },
      {
        q: 'The standing-wave condition that de Broglie read into Bohr\'s second postulate is:',
        options: ['2πr = λ — one wavelength wrapping every orbit', 'λ = n²·a₀ — the radius law confused with the wave law', '2πr = n²·λ — squaring the wave count', '2πrₙ = n·λ_dB — the orbit holds exactly n whole wavelengths', '2πr = n/λ — inverted; waves do not multiply into lengths'],
        answer: 3,
        explain: "De Broglie\'s reading: a stationary orbit is one whose circumference fits a whole number of electron wavelengths — 2πrₙ = n·λ_dB. It is an identity in the Bohr arithmetic (λ_dB(n) = 2πa₀·n exactly), and it is the WHY the second postulate never had: the wave survives only when it closes on itself; a misfit wave interferes itself out of existence.",
      },
    ] },
    { kind: 'exercises', title: 'Exercises — the limits register', sets: [
      { level: 'L1', questions: [
        { q: 'Compute the correspondence ratio at n = 10 exactly, and state the gap above the classical clock.', figures: [{ caption: 'The n = 10 correspondence compute: ν(10→9)/f_rev,10 = 190/162 = 1.17284 — THIS panel shows the rational ladder rung and its 17% gap above the classical line.', svg: m3DSolRatio() }], solution: [
          "Sol. The correspondence ratio reads n(2n − 1)/(2(n − 1)²).",
          "Take n = 10: 10 × 19/(2 × 81) = 190/162.",
          "Compute: 190/162 = 1.17284.",
          "The gap: 0.17284 above the classical line — a 17% excess, closing as n grows.",
          "Hence 190/162 = 1.17284 — the quantum photon still runs 17% fast of the classical clock at n = 10.",
        ], answer: "190/162 = 1.17284 (a 17% gap)" },
        { q: 'Evaluate the revolution frequency of the ground Bohr orbit from the energy register.', solution: [
          "Sol. The exact Bohr identity: f_rev,1 = 2|E₁|/h.",
          "Take |E₁| = 2.1799 × 10⁻¹⁸ J and h = 6.62607015 × 10⁻³⁴ J·s.",
          "Compute: f = 2 × 2.1799 × 10⁻¹⁸/6.62607015 × 10⁻³⁴ = 6.5797 × 10¹⁵ Hz.",
          "Hence 6.58 × 10¹⁵ laps per second — the clock the correspondence ladder slows down toward classical speeds.",
        ], answer: "f_rev,1 = 6.5797 × 10¹⁵ Hz" },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the de Broglie wavelength on the ground Bohr orbit in nanometres.', solution: [
          "Sol. The wave identity: λ_dB(1) = 2πa₀.",
          "Take a₀ = 5.2918 × 10⁻¹¹ m: 2π × 5.2918 × 10⁻¹¹ = 3.3249 × 10⁻¹⁰ m.",
          "Convert: 0.33249 nm.",
          "Hence λ_dB(1) = 0.33249 nm — the wave that wraps the ground orbit exactly once.",
        ], answer: "λ_dB(1) = 0.33249 nm" },
        { q: 'Evaluate the correspondence ratio at n = 3, and read how fast it closes toward 1.', solution: [
          "Sol. The ratio at n = 3: 3 × 5/(2 × 4) = 15/8.",
          "Compute: 15/8 = 1.875.",
          "Compare the ladder: 1.875 (n = 3) falls to 1.17284 (n = 10), 1.01520 (n = 100), 1.00150 (n = 1000).",
          "Hence 15/8 = 1.875 — an 87.5% gap at n = 3, already halved by n = 10 and gone by n = 1000; the closure is monotone and rapid.",
        ], answer: "15/8 = 1.875 at n = 3" },
        { q: 'Convert the mercury 4.9 eV quantum into joules.', solution: [
          "Sol. The conversion rides the elementary charge: 1 eV = 1.602176634 × 10⁻¹⁹ J.",
          "Take 4.9 eV: 4.9 × 1.602176634 × 10⁻¹⁹ = 7.85067 × 10⁻¹⁹ J.",
          "Hence 7.85067 × 10⁻¹⁹ J — the energy one mercury atom absorbs per collision, and the exact quantum of the 254 nm ultraviolet replay.",
        ], answer: "7.85067 × 10⁻¹⁹ J" },
      ] },
      { level: 'L3', questions: [
        { q: 'Verify the standing-wave census on the n = 4 orbit: how many de Broglie wavelengths wrap its circumference?', figures: [{ caption: 'The n = 4 standing wave: 2πr₄ = 32πa₀ = 4 × λ_dB(4) — THIS panel is the fit census itself: four whole waves, closed and surviving.', svg: m3DSolWave() }], solution: [
          "Sol. The circumference: 2πr₄ = 2π × 16a₀ = 32πa₀.",
          "The wave on orbit 4: λ_dB(4) = 2πa₀ × 4 = 8πa₀.",
          "Divide: 32πa₀/8πa₀ = 4 — four whole wavelengths.",
          "Hence the n = 4 orbit carries exactly 4 wavelengths: the wave closes on itself, the orbit survives — the census generalises as 2πrₙ = n·λ_dB(n).",
        ], answer: "4 whole wavelengths (2πr₄ = 4·λ_dB(4))" },
        { q: 'Back-solve the photon energy of the observed 254 nm Franck-Hertz emission line.', figures: [{ caption: 'The 254 nm back-solve on the hc ladder: 1239.842/254 = 4.8812 eV — THIS panel shows the observed quantum against the 4.9 eV deposition, the 1% honest gap.', svg: m3DSolLedger() }], solution: [
          "Sol. The hc ladder: E = 1239.842/λ(nm).",
          "Take λ = 254 nm: E = 1239.842/254.",
          "Compute: E = 4.8812 eV.",
          "Compare the deposition: 4.9 eV absorbed, 4.88 eV re-emitted — a 1% register difference the prose names honestly.",
          "Hence 4.88 eV — the observed ultraviolet quantum, the absorbed 4.9 eV wearing a wavelength.",
        ], answer: "E(254 nm) = 4.8812 eV" },
        { q: 'Evaluate the correspondence ratio at n = 1000 and confirm it reads 1.00150.', solution: [
          "Sol. The ratio: n(2n − 1)/(2(n − 1)²) at n = 1000.",
          "Compute the numerator: 1000 × 1999 = 1999000.",
          "Compute the denominator: 2 × 999² = 2 × 998001 = 1996002.",
          "Divide: 1999000/1996002 = 1.001498.",
          "Hence 1.00150 — a 0.15% gap, the classical clock nearly reached; the quantum-classical bridge is closing exactly as Bohr promised.",
        ], answer: "1999000/1996002 = 1.00150" },
      ] },
      { level: 'L4', questions: [
        { q: 'State the accelerating voltage at which the Franck-Hertz curve shows its THIRD dip, and explain what has happened.', figures: [{ caption: 'The dip census: 4.9, 9.8, 14.7 V — THIS panel marks the third cliff as three whole 4.9 eV depositions, not a new quantum.', svg: m3DSolDips() }], solution: [
          "Sol. The dips sit at the whole multiples of the first excitation potential.",
          "Take the third: 3 × 4.9 = 14.7 V.",
          "Read the physics: the electron has made THREE inelastic collisions on its way to the collector, depositing 3 × 4.9 eV — one per mercury atom it excites.",
          "Hence 14.7 V — the third cliff; the register is 4.9 eV quanta, and the curve counts them.",
        ], answer: "14.7 V (3 × 4.9)" },
        { q: 'The revolution frequency of the n = 2 orbit, and the photon frequency of the 3 → 2 jump: compute both and compare.', solution: [
          "Sol. The clock: f_rev,2 = f_rev,1/8 = 6.5797 × 10¹⁵/8 = 8.2246 × 10¹⁴ Hz.",
          "The photon: ν(3 → 2) = R_H·c × 5/36 = 4.5667 × 10¹⁴ Hz.",
          "Compare: the photon runs 1.875 times the n = 3 clock — the correspondence ratio 15/8 at n = 3, seated numerically.",
          "Hence f_rev,2 = 8.2246 × 10¹⁴ Hz and ν(3→2) = 4.5667 × 10¹⁴ Hz — the quantum line still ahead of the classical clock, the gap closing with n.",
        ], answer: "8.2246 × 10¹⁴ Hz against 4.5667 × 10¹⁴ Hz (ratio 15/8)" },
        { q: 'Which entry on the limits list does each observation belong to: (i) H-alpha splits into close components; (ii) a helium discharge defies the ladder; (iii) the line intensities do not follow the model?', solution: [
          "Sol. Classify by the failure\'s mechanism, not its name.",
          "Take (i): the splitting of a single line into close multiplets — fine structure, the single-integer state too coarse.",
          "Take (ii): two electrons with partial screening — the multi-electron failure, the Z² register without a usable Z.",
          "Take (iii): frequencies right, brightness wrong — the intensity puzzle, transition probabilities the model never owned.",
          "Hence (i) fine structure, (ii) the multi-electron failure, (iii) the intensity puzzle — three debts, one lesson\'s honesty.",
        ], answer: "(i) fine structure; (ii) multi-electron failure; (iii) the intensity puzzle" },
      ] },
      { level: 'L5', questions: [
        { q: 'Find the smallest n at which the correspondence gap falls below 1%.', solution: [
          "Sol. The exact excess reads (3n − 2)/(2(n − 1)²).",
          "Take the 1% threshold: (3n − 2)/(2(n − 1)²) < 0.01.",
          "Test n = 151: 451/45000 = 0.010022 — still above.",
          "Test n = 152: 454/45602 = 0.009956 — below.",
          "Hence n = 152 — the asymptotic 3/(2n) estimate gives 150, and the exact ladder lands at 152; the classical clock is reached to 1% by the 152nd rung.",
        ], answer: "n = 152" },
        { q: 'Compute λ_dB(2) on the second Bohr orbit and verify it doubles the ground wave.', solution: [
          "Sol. The identity: λ_dB(n) = 2πa₀·n.",
          "Take n = 2: λ_dB(2) = 2 × 0.33249 = 0.66499 nm.",
          "Verify from the definition: v₂ = v₁/2 halves the speed, and λ = h/(m_e·v₂) doubles the wave ✓.",
          "Hence 0.66499 nm — the wave count must double to wrap the 4a₀ circumference, and it does: 2π × 4a₀/λ_dB(2) = 2.",
        ], answer: "λ_dB(2) = 0.66499 nm = 2 × λ_dB(1)" },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove from the two Bohr definitions that λ_dB(n) = 2πa₀·n exactly, and explain what the identity does to the second postulate.', solution: [
          "Sol. Take the angular-momentum condition: m_e·vₙ·rₙ = n·ℏ.",
          "Rearrange: rₙ = n·ℏ/(m_e·vₙ) = n·(h/2π)/(m_e·vₙ).",
          "The wave definition rides alongside: λ_dB(n) = h/(m_e·vₙ).",
          "Substitute: 2πrₙ = 2π·n·ℏ/(m_e·vₙ) = n·(h/(m_e·vₙ)) = n·λ_dB(n) — the standing-wave condition is the postulate, exactly.",
          "Hence λ_dB(n) = 2πa₀·n is not an approximation but an identity: the second postulate IS the statement that the orbit\'s wave closes on itself. De Broglie turned Bohr\'s rule into geometry; the WHY the rescue lacked arrived three years later in a doctoral thesis.",
        ], answer: "2πrₙ = n·λ_dB(n) exactly; the postulate is the closed wave" },
        { q: 'The partial-screening verdict: explain why neutral helium\'s first ionization energy can be neither 13.6 eV nor 54.4 eV, and what that honest gap does to the model.', solution: [
          "Sol. The Z² law prices a hydrogenic ground state at 13.6·Z² eV.",
          "Take helium\'s two candidates: UNSCREENED (each electron alone with Z = 2) gives 54.4 eV; FULLY SCREENED (each electron seeing a neutral Z = 1 core) gives 13.6 eV.",
          "The reality sits between: each electron PARTIALLY screens the other, so the effective charge is neither 1 nor 2 — a number the two-postulate arithmetic has no way to compute.",
          "Read the honest gap: the model\'s answer is forced to be one of the two extremes, and the observed ionization is neither — the failure is structural, not numerical.",
          "Hence the verdict: helium defeats the Bohr ladder not because the arithmetic errs but because the arithmetic has no slot for the second electron\'s repulsion — the deepest entry on the limits list, and the door the quantum-mechanics book opens.",
        ], answer: "between 13.6 and 54.4 eV — a structural gap, not a numerical one" },
      ] },
    ] },
  ],
}
