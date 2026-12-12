# SPEC seat 71 — 'Hash Functions: the Direct-Address Growth' (part-ds71-a/b/c.ts, blocks71a/b/c)

**Lesson meta:** id ds-hash-functions-direct-address, number 7.1. Sources: cs-ds-clrs3e + cs-ds-gate-s4. Prereq: ds-unit-6-completion-review.

**Arc:** (1) the direct-address promise: ch.2's array with the key as the index — the roster found in one read, O(1); (2) THE DIRECT-ADDRESS WITNESS: the 15 PNRs run 41207 to 49751 — direct addressing demands 49,752 slots for 15 passengers (the honest waste priced); (3) THE DIVISION METHOD h(k) = k mod 7 — the engine's census: slots 0, 2, 6 hold chains of three (Bhaskar-Chinmay-Kiran; Esha-Harsh-Omkar; Farid-Gauri-Indrayani), slots 3 and 5 pairs, slots 1 and 4 lone keys — 5 of 7 slots collide; the chain census (the longest 3; Kiran third in slot 0's chain); (4) the multiplication method named honestly (the constant A ≈ 0.618); the good-modulus honesty (primes not close to powers of two); (5) THE BIRTHDAY CENSUS: 23 people among 365 days share a birthday at 50.7% — the collision promise computed; close to the resolution disciplines (7.2). GATE lens: hash-function identification.

**Quiz key (V-DS71): [0, 1, 0, 3, 4]**
**Pins:** A01-A07.
**Builders:** ds71DirectAddressSvg() (the 49,752-slot array with the 15 passengers — the waste drawn), ds71DivisionCensusSvg() (the seven-slot table with its chains), + ds71BirthdaySvg() (solution — the birthday curve at 23), ds71MultiplicationSvg() (solution).
**Figures:** body: the direct-address waste; the division census. Solution: the birthday curve; the multiplication method plate.
