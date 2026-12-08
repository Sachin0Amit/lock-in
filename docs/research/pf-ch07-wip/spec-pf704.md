# BRIEF seat 704 — lesson 7.4 'Calorimetry's Simple Ledger' (part-pf704.ts, letter V)

Read `docs/research/pf-ch07-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.
REFERENCE ON DISK (study before writing; study-never-reproduce absolute): `docs/research/pf-ch07-wip/keph203-thermal-properties.txt` (NCERT sections 10.6-10.8: specific heat capacity Table 10.3 (water 4186, aluminium 900, copper 386.4, lead 127.7, silver 236.1 J kg⁻¹ K⁻¹), calorimetry principle, change of state, latent heat Table 10.5 + Lf = 3.33×10⁵ / Lv = 22.6×10⁵ J kg⁻¹, the temperature-vs-heat graph Fig 10.12, Examples 10.3-10.5 shapes). Quote only the PINNED numbers below. NOTE: `part-pf704.ts` ALREADY EXISTS on disk and is ALL GREEN — this brief is its record; do not rewrite it unless told.

## Identity
- File: `docs/research/pf-ch07-wip/part-pf704.ts`; export `lessonPf704`; harness `v-pf704.ts`.
- id `pf-calorimetrys-simple-ledger`, number `7.4`, title `Calorimetry's Simple Ledger`.
- concepts (exact, 7): `['specific heat capacity', 'heat equation Q = mc delta T', 'principle of mixtures', 'latent heat of fusion', 'latent heat of vaporisation', 'change of state', 'calorimeter']`
- sources (exact): `['ncert-keph203-thermal-properties', 'school-heat-web-register']`
- prerequisites: `['pf-expansion-at-first-pass']`

## Arc (sections in order)
1. **Opening (1-2 paras):** 7.3 saw expansion move bodies; this seat prices the ENERGY behind the moves — the chapter's arithmetic heart. Link `pf-expansion-at-first-pass` exactly. Calorimetry = the ledger of heat entered and left.
2. **Specific heat capacity:** c = the heat that raises 1 kg of a substance by 1 K; THE TABLE (table block quoting the NCERT register): water 4186, aluminium 900, copper 386.4, lead 127.7, silver 236.1 J kg⁻¹ K⁻¹. Water's number is the outlier — 10.8× copper's, 32.8× lead's — hence the coolant register (radiators, hot-water bottles) and the climate register (land warms and cools faster than sea — 7.5's breeze preview).
3. **The heat equation:** Q = m c ΔT (definition callout + equation block). Worked (Cengage connective style): 2.0 kg of water heated 25 °C → 60 °C: Q = 2.0 × 4186 × 35 = 293,020 J ≈ 2.93 × 10⁵ J — digit by digit.
4. **Change of state at constant temperature:** heat delivered during a change of state does NOT raise temperature (the plateau); melting point 0 °C and boiling point 100 °C for water at 1 atm pinned; boiling point RISES with pressure (the pressure cooker named) and melting point of ice FALLS with pressure (named at school depth).
5. **Latent heat:** L = Q/m — the hidden heat that changes state without changing temperature. THE PAIR pinned: latent heat of fusion of ice Lf = 3.33 × 10⁵ J kg⁻¹ (≈335 kJ/kg); latent heat of vaporisation of water Lv = 22.6 × 10⁵ J kg⁻¹ (= 2260 kJ/kg). Worked: melt 0.50 kg ice at 0 °C → Q = 0.50 × 3.33×10⁵ = 1.665 × 10⁵ J. The steam-burn register: steam at 100 °C carries 22.6 × 10⁵ J kg⁻¹ MORE than boiling water — why steam burns are worse.
6. **The full ice → steam ladder (the seat's flagship):** 1 kg ice at 0 °C → water at 0 °C (3.33×10⁵ J) → water at 100 °C (m c ΔT = 4.186×10⁵ J) → steam (22.6×10⁵ J); total = 3.0116 × 10⁶ J. Drawn as the T-vs-Q graph (our own NCERT-Fig-10.12-inspired register: sloped segments for sensible heat, plateaus for latent heat, honest slopes).
7. **The principle of mixtures + the calorimeter:** heat lost by the hot = heat gained by the cold (the ledger's balancing law); the calorimeter census (copper vessel + stirrer + insulated jacket; the vessel's own m c ΔT joins the balance). Worked (the seat's flagship mixture): 0.10 kg copper ball at 100 °C dropped into 0.10 kg water at 20 °C → balance 0.10 × 386.4 × (100 − T) = 0.10 × 4186 × (T − 20) → T = 12236/457.24 ≈ 26.8 °C — digit by digit.
8. **Close (1 para):** the ledger prices heat in and out of a body; the next seat asks HOW the heat travels: `pf-how-heat-moves`.

## Quiz key [0,2,1,3,0] — item plan
1. (key 0) Q = m c ΔT (the sensible-heat ledger line).
2. (key 2) During a change of state the temperature stays constant (the plateau).
3. (key 1) Water's specific heat 4186 J kg⁻¹ K⁻¹ (the coolant outlier).
4. (key 3) Latent heat of vaporisation of water = 22.6 × 10⁵ J kg⁻¹.
5. (key 0) Steam burns worse than boiling water (the extra 22.6 × 10⁵ J kg⁻¹).

## Exercises (12, L1..L6 x 2)
L1: definitions (specific heat; latent heat) + the two latent-heat values quoted. L2: simple Q = mcΔT reads (1 kg water × 10 K → 41860 J); the 293,020 J re-read at other masses. L3: melt 0.50 kg ice (1.665×10⁵ J); the copper-ball mixture full solve (26.8 °C). L4: the ice→steam ladder census (3.0116×10⁶ J, segment by segment); why the water-warming segment is bigger than the melting segment. L5: the calorimeter-with-vessel register (add the vessel's m c ΔT to the balance — reasoning, no new pinned vessel numbers beyond 'copper, small'); the radiator/climate reasoning from the 10.8×/32.8× ratios. L6: the steam-burn physics reasoned from Lv; the two-traps warn (latent heat changes state at constant temperature — never bolt a ΔT onto a plateau; specific heat is per kg per K — mass and interval both scale).

## Figure plan (body >= 2; solution figures where they aid)
- BODY 1 (the ice→steam T-vs-Q graph): temperature (vertical, 0→100+ °C) vs heat added (horizontal, honest segment proportions 3.33 : 4.186 : 22.6 units), plateau at 0 °C melting, slope for water, plateau at 100 °C boiling — labeled with the three pinned segment energies.
- BODY 2 (the mixture ledger bar): the copper ball's heat-given bar against the water's heat-taken bar balancing at T = 26.8 °C (the two bars drawn to their true ratio — equal by the law).
- SOLUTION figures: the ladder census strip for the L4 item; the mixture-balance bar for the L3 second item.

## Pinned numbers (pre-verified 80/80; quote exactly)
Specific heats J kg⁻¹ K⁻¹: water 4186, aluminium 900, copper 386.4, lead 127.7, silver 236.1; Q = m c ΔT; 2.0 kg water 25→60 °C = 293,020 J ≈ 2.93×10⁵ J; water 10.8× copper, 32.8× lead; Lf = 3.33×10⁵ J kg⁻¹; Lv = 22.6×10⁵ J kg⁻¹; melt 0.50 kg ice = 1.665×10⁵ J; ice→steam ladder 1 kg = 3.33×10⁵ + 4.186×10⁵ + 22.6×10⁵ = 3.0116×10⁶ J; mixture T = 12236/457.24 ≈ 26.8 °C; boiling point rises with pressure; melting point of ice falls with pressure; steam at 100 °C carries 22.6×10⁵ J kg⁻¹ extra.
