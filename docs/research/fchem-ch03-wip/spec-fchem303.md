# SEAT BRIEF — fchem 3.3 'The Electron's Address' (export lessonFchem303, file part-fchem303.ts)

Output: `docs/research/fchem-ch03-wip/part-fchem303.ts`, export `lessonFchem303`.

## Identity (exact)
- id `fchem-electron-address`, number `3.3`, title `The Electron\u2019s Address`
- concepts: `['Shells and subshells', 'Quantum numbers n, l, ml, ms', 'Orbital shapes s, p, d', 'The Pauli exclusion principle', 'The Aufbau order and the n+l rule', 'Hund's rule', 'Electronic configurations']`
- objectives: name an electron's full address with the four quantum numbers; count shell and subshell capacities with the honest arithmetic; write configurations up to Z = 29 with the exceptions told honestly.
- prerequisites: `['fchem-bohr-spectrum']`
- sources: `['ncert-class11-chem-u2', 'openstax-chem2e-ch6']`

## Pinned numbers (EVERY one engine-checked; do not introduce others)
- Shell capacity $2n^2$: n=1 → 2; n=2 → 8; n=3 → 18; n=4 → 32.
- Subshell capacity $2(2l+1)$: s = 2, p = 6, d = 10, f = 14.
- n = 3 carries l = 0, 1, 2 (s, p, d); a d subshell holds 5 orbitals; a shell of n holds $n^2$ orbitals (n=2 → 4; n=3 → 9).
- ml runs −l … +l; ms = ±1/2. For n=2, l=1: ml = −1, 0, +1.
- Configurations (pin exact): H 1s1; He 1s2; Li 1s2 2s1; C 1s2 2s2 2p2; N 1s2 2s2 2p3 (3 unpaired — Hund); O 1s2 2s2 2p4; Ne 1s2 2s2 2p6; Na 1s2 2s2 2p6 3s1; Ar 1s2 2s2 2p6 3s2 3p6 (census 2+2+6+2+6 = 18); K 1s2 2s2 2p6 3s2 3p6 4s1; Ca …4s2; Fe Z=26: 1s2 2s2 2p6 3s2 3p6 3d6 4s2 (census 26; 4s filled before 3d); Cr Z=24: 1s2 2s2 2p6 3s2 3p6 3d5 4s1 (the half-filled honesty); Cu Z=29: 1s2 2s2 2p6 3s2 3p6 3d10 4s1 (the filled-subshell honesty).
- The n+l rule: 4s (n+l = 4) fills before 3d (n+l = 5); tie 2p/3s both n+l = 3 → lower n first (2p before 3s).
- Pauli: an orbital holds at most 2 electrons, spins opposed. Hund: degenerate orbitals fill singly first, spins parallel.

## Arc (write ~6,900 words)
1. Opening: from Bohr's labelled orbits to the electron's postal address — the metaphor kept all lesson (planet → cloud → address).
2. Shells: n as the postcode; capacity 2n² with the honest census table.
3. Subshells: l as the street; the s/p/d/f names from spectroscopy (sharp/principal/diffuse/fundamental — one sentence, historical); capacity 2(2l+1).
4. Orbitals and shapes: the orbital as a probability cloud (hand-off from 3.5's uncertainty story is allowed as prose); s spherical, p dumbbell, d clover — SVG-drawn shapes with axes.
5. The four quantum numbers: the full address read on one element (nitrogen's address book as a worked table).
6. Pauli, Aufbau, Hund: the three filling rules as the census discipline; the n+l order map.
7. The configuration ladder: build to Ar, then the 4s/3d crossing; Cr and Cu told as honest exceptions with the stability note at school depth.

## Figures (body SVG ≥ 3 + 1 raster; solution SVGs where they aid)
- RASTER (embed after the orbital-shape paragraph): src `/figures/foundation-chemistry/fchem-3-3-clouds.webp` — alt: two glowing probability clouds, one spherical and one dumbbell; caption asserts structure only.
- SVG (i) orbital-shape panel: s sphere, p dumbbell, d clover drawn as clean palette shapes with axes lines.
- SVG (ii) the filling-order map (n+l): a diagonal-order map with 1s 2s 2p 3s 3p 4s 3d boxes and arrows.
- SVG (iii) nitrogen's address book: 1s/2s/2p boxes with up/down arrows showing Hund's rule.
- Solution SVG candidates: the capacity-census ladder; the Cr exception census walk.
- Quiz key EXACT: `[0, 2, 1, 3, 0]`.
- Exercises L1/L3/L5 × 2, fully worked; answers from the pins.
