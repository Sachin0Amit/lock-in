# SEAT BRIEF — fchem 3.2 'Bohr and the Spectrum' (export lessonFchem302, file part-fchem302.ts)

Output: `docs/research/fchem-ch03-wip/part-fchem302.ts`, export `lessonFchem302`.

## Identity (exact)
- id `fchem-bohr-spectrum`, number `3.2`, title `Bohr and the Spectrum`
- concepts: `['Light as quanta', 'The hydrogen emission spectrum', 'The Rydberg formula', 'Bohr's postulates', 'Energy levels and radii', 'Ionization energy of hydrogen']`
- objectives: read a line spectrum as an element's signature; run the Rydberg and Bohr energy arithmetic at school depth; explain why quantised orbits rescue the collapsing atom.
- prerequisites: `['fchem-model-ladder']`
- sources: `['ncert-class11-chem-u2', 'openstax-chem2e-ch6']`

## Pinned numbers (EVERY one engine-checked; do not introduce others)
- Balmer visible lines (observed, air wavelengths): Hα 656.3 nm, Hβ 486.1 nm, Hγ 434.0 nm, Hδ 410.2 nm.
- Rydberg: $1/\\lambda = R(1/n_1^2 - 1/n_2^2)$ with $R = 1.09677 \\times 10^{7}$ m⁻¹; Hα check n=3→2 gives λ = 1/(R × 5/36) = 656.5 nm — state honestly: the check lands on 656.5 nm (vacuum) against the observed 656.3 nm (air); the air-vs-vacuum subtlety sits beyond school depth and both numbers are honest in their registers.
- Bohr energies: $E_n = -13.6/n^2$ eV ⇒ n=1 −13.6; n=2 −3.4; n=3 −1.511; n=4 −0.85; in joules $−2.18 \\times 10^{-18}/n^2$ J.
- Ionization of H from n=1: 13.6 eV = $2.18 \\times 10^{-18}$ J.
- Bohr radii: $r_n = 52.9\\,n^2$ pm (hydrogen) ⇒ 52.9 / 211.6 / 476.1 pm for n = 1, 2, 3.
- Bohr speeds: $v_n = 2.18 \\times 10^{6}/n$ m/s ⇒ n=1: $2.18 \\times 10^{6}$ m/s ≈ c/137 (with c = $3 \\times 10^{8}$ m/s the ratio 0.00727 ≈ 1/137).
- Hα photon energy: ΔE = 13.6 × (1/4 − 1/9) = 1.889 eV; the hc shortcut λ(µm) = 1.240/E(eV) gives 1240/1.889 = 656 nm.
- Lyman-α: n=2→1 ΔE = 10.2 eV ⇒ λ = 121.6 nm (UV); Balmer Hβ: n=4→2 ΔE = 2.55 eV ⇒ 486 nm.
- Series map: Lyman to n=1 (UV), Balmer to n=2 (visible), Paschen to n=3 (IR).

## Arc (write ~6,900 words)
1. Opening: the Rutherford atom's silent death — Maxwell's classical orbit spirals in; the rescue must be quantised.
2. Light as quanta: E = hν, the hc shortcut 1240 eV·nm as the chapter's pocket knife.
3. The hydrogen spectrum: the four Balmer lines as a fingerprint; discharge tubes and spectroscopes; why lines, not rainbows.
4. The Rydberg formula: read it as a ladder-difference machine; run the Hα and Hβ checks with the honest air/vacuum note.
5. Bohr's postulates: stationary states, quantised angular momentum, photon emission on jumps — each postulate doing visible work.
6. The level arithmetic: En ladder table, radii, speeds; the ground-state pin; ionization as climbing from n=1 to infinity.
7. The spectrum explained: every line = a jump; the series map; the Balmer ladder built from the En table.

## Figures (body SVG ≥ 3 + 1 raster; solution SVGs where they aid)
- RASTER (embed after the spectrum-fingerprint paragraph): src `/figures/foundation-chemistry/fchem-3-2-prism.webp` — alt: a glass prism splitting one beam into a fan of rainbow bands; caption asserts structure only.
- SVG (i) energy-level ladder: n=1..4 with pinned energies (−13.6/−3.4/−1.511/−0.85 eV), the Hα jump arrow n=3→2 with 1.889 eV.
- SVG (ii) Balmer lines map: four vertical lines on a wavelength axis at the pinned nm values (no rainbow gradient needed — palette colors + labels).
- SVG (iii) orbit-radius map: three concentric orbits at scaled radii (52.9/211.6/476.1 pm proportions 1:4:9) with the jump arrow.
- Solution SVG candidates: the Rydberg-check walk; the series map.
- Quiz key EXACT: `[3, 0, 1, 2, 3]`.
- Exercises L1/L3/L5 × 2, fully worked; answers from the pins.
