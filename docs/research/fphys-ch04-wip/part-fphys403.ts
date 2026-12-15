import type { Lesson } from '../../../src/data/library/types'

// Seat 4.3 · 'Buffers, Henderson and the Titration Map' · helper family Q (fpQ / fpQ2 / fphysQ / pq*)
// — names disjoint from every sibling seat's helpers (O owns po*, P owns pp*, R owns pr*,
//   S owns ps*, T owns pt*, U owns pu*), per the chapter contract.

const fpQ = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpQ2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysQ = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pqTxt = (x: number, y: number, s: string, size = 13, color = fpQ.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpQ2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pqLine = (x1: number, y1: number, x2: number, y2: number, color = fpQ.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pqBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pqCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pqArrow = (x1: number, y1: number, x2: number, y2: number, color = fpQ.ink, w = 1.8, dash = ''): string =>
  pqLine(x1, y1, x2, y2, color, w, dash) + pqCircle(x2, y2, 3.5, color)
const pqDot = (cx: number, cy: number, fill = fpQ.orange): string => pqCircle(cx, cy, 4.5, fill)
const pqAxis = (x0: number, y0: number, x1: number, y1: number, labelX: string, labelY: string): string =>
  pqArrow(x0, y0, x1, y0, fpQ.ink, 1.6) + pqArrow(x0, y0, x0, y1, fpQ.ink, 1.6) +
  pqTxt(x1 + 30, y0 + 4, labelX, 13, fpQ.ink, 'middle') +
  pqTxt(x0 - 28, y1 - 14, labelY, 13, fpQ.ink, 'middle')

/* Figure 1 geometry — the Henderson strip: pH = pKa + log ratio with three rungs —
 * ratio 1/10 (log −1.0, pH pKa−1), ratio 1/1 (log 0.0, pH pKa), ratio 10/1 (log +1.0, pH pKa+1);
 * the acetic register (pKa 4.74) rides the rungs at 3.74 / 4.74 / 5.74. */

/* Figure 2 geometry — the resistance witness: the buffer's mol ledger before (0.0100/0.0100)
 * and after (0.0101/0.0099) the 1.0 mL NaOH strike; pH bar pair 4.740 → 4.749 with the +0.009
 * read-out arrowed — the whole movement is the ratio walk. */

/* Figure 3 geometry — the blood register: ratio 20:1 chip, log 20 = 1.301, pH = 6.4 + 1.301 = 7.701;
 * the pH 7.4 working seat marked against the ±1 band. */

/* Figure 4 geometry — the titration map: the S-curve shape (no fabricated endpoint numbers),
 * the flat buffer region centred on pH = pKa, the half-equivalence seat marked with the
 * [A⁻] = [HA] chip, the steep rise beyond the region drawn as shape only. */

/* Solution figure S1 geometry — the 0.0101/0.0099 mol ledger: four rows (start, +OH⁻ strike,
 * conversion, final) with the arithmetic on the right. */

/* Solution figure S2 geometry — the ±1 buffer-region band: the ratio ladder 10:1 → 1:1 → 1:10
 * across pH pKa+1 → pKa−1 with the working band shaded and the 20:1 blood seat outside its edge. */

export const lessonFphysQ: Lesson = {
  id: 'pchem-buffers-henderson',
  number: '4.3',
  title: 'Buffers, Henderson and the Titration Map',
  concepts: ['buffer solutions', 'the Henderson-Hasselbalch equation', 'equal-ratio seat pH = pKa', 'the mol-ledger walk', 'blood bicarbonate register', 'half-equivalence and the titration map', 'the pKa ± 1 working band'],
  objectives: [
    'Write the Henderson-Hasselbalch relation $\\mathrm{pH} = \\mathrm{p}K_a + \\log([\\mathrm{A^-}]/[\\mathrm{HA}])$ and read it as a ratio-to-pH converter with the equal-ratio seat pH = pKa.',
    'Price the OpenStax register: 0.10 M acetic + 0.10 M acetate holds pH 4.74, and the 1.0 mL of 0.10 M NaOH strike into 100 mL moves it only to 4.75 — the resistance witness.',
    'Run the mol ledger honestly: 0.0100 mol of each partner, 0.0001 mol of hydroxide consumed, 0.0101/0.0099, log 1.0202 = 0.0087, pH 4.749.',
    'Carry the named registers — the blood bicarbonate buffer at pH 7.701 from ratio 20:1, the ammonia buffer at pH 9.25 = pKa(NH₄⁺) — and name the NCERT/OpenStax pKa rounding honestly.',
    'Read the titration map: at half-equivalence [A⁻] = [HA] and pH = pKa exactly; the working band spans pKa ± 1; the S-curve shape is the pKa meter.',
  ],
  prerequisites: ['pchem-ph-families', 'pchem-the-gibbs-engine'],
  sources: ['openstax-chemistry-2e', 'ncert-class11-chem-equilibrium'],
  blocks: [
    { kind: 'heading', text: 'The Solution That Refuses to Move' },
    { kind: 'para', text: 'Add one millilitre of strong base to a litre of pure water and the pH leaps — the water has no defences, and the strip moves whole units at a touch. Now add the same drop to a flask holding acetic acid and sodium acetate together — both partners present, roughly half-and-half — and the pH barely twitches. That stillness is not inertia; it is chemistry working. A buffer is a solution holding BOTH members of a conjugate pair at once: the acid HA ready to consume any base that arrives, the base A⁻ ready to consume any acid. The two partners stand guard in opposite directions, and as long as both are stocked the pH stays pinned near the pair’s characteristic seat. This lesson builds the equation that prices that pinning — the Henderson-Hasselbalch relation — runs it through the named registers of the profession, and reads the titration curve as the map the equation draws.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-4-3-buffer.webp', alt: 'Two laboratory beakers holding pale buffer solutions with a graduated pipette delivering titrant between them on a white bench', caption: 'A buffer pair on the bench: acid partner and base partner in one flask, the pipette poised — the drop that would wreck plain water lands here as a rounding.' },
    { kind: 'para', text: 'The photograph stages the lesson’s whole drama in glassware. The flask holds a pale solution in which two species coexist — the acid partner and its conjugate base — and the pipette carries the challenger: a strong acid or base delivered drop by drop. In plain water the challenger wins outright; in the buffer the first drop is consumed by the standing partner (hydroxide is neutralized by HA, hydrogen ion by A⁻), and the pH moves only as much as the consumption shifts the balance between the guards. The distance a buffer can hold depends on how much of each guard is stocked — the buffer capacity — but the POSITION it holds at is fixed by the pair itself, by the pKa the previous lessons seated on the strip. Position and capacity are different properties, priced by different pieces of the equation, and confusing them is the classic examination slip.' },
    { kind: 'para', text: 'Why do the two guards consume the challengers so cleanly? Each neutralization is an equilibrium the standing partner wins at once. Incoming hydroxide meets the acid partner and the reaction HA + OH⁻ → A⁻ + H₂O runs to completion — the base strength gap is enormous, since OH⁻ is a far stronger base than A⁻. Incoming hydrogen ion meets the base partner and A⁻ + H₃O⁺ → HA + H₂O likewise finishes. So the challengers never accumulate; they are converted into MORE OF THE OTHER PARTNER. The drop of NaOH consumed 0.0001 mol of HA and manufactured 0.0001 mol of A⁻ — the guards trade places slightly, the RATIO shifts, and the pH moves only as far as that ratio moved. This is why buffers are stocked with both partners at honest, comparable amounts: the guard that runs out is the guard that fails, and past that point the solution is just another unguarded mixture.' },
    { kind: 'callout', tone: 'insight', title: 'A buffer is a pair, not a liquid', text: 'The word “buffer” names a RELATIONSHIP, not a substance: conjugate partners coexisting at comparable amounts. Acetic acid alone is not a buffer; sodium acetate alone is not a buffer; the two TOGETHER are. The same logic prices every named buffer — phosphate in cellular fluid, bicarbonate and carbonic acid in blood, ammonium and ammonia in cleaning solutions — each is a conjugate pair stocked on both sides. When you read “a buffer at pH X”, translate at once: a pair whose pKa and ratio seat it at X.' },
    { kind: 'heading', text: 'The Henderson-Hasselbalch Relation: pH as a Ratio Reading' },
    { kind: 'para', text: 'The pricing equation falls out of the mass-action law in three moves. For the pair HA ⇌ H₃O⁺ + A⁻ with constant $K_a = \\frac{[\\mathrm{H_3O^+}][\\mathrm{A^-}]}{[\\mathrm{HA}]}$, solve for the hydrogen-ion census: $[\\mathrm{H_3O^+}] = K_a \\times \\frac{[\\mathrm{HA}]}{[\\mathrm{A^-}]}$. Take negative logarithms and the constant turns into pKa while the concentration ratio flips sign: $\\mathrm{pH} = \\mathrm{p}K_a + \\log\\frac{[\\mathrm{A^-}]}{[\\mathrm{HA}]}$. That is the Henderson-Hasselbalch relation — the single most-used equation in applied acid-base chemistry. It reads as a converter: hand it the pair’s pKa and the ratio of base-guard to acid-guard, and it returns the pH. Because the ratio enters under a LOGARITHM, ten-fold changes in the ratio move the pH by one unit — gentle, logged arithmetic — and when the guards are equal the logarithm vanishes and the pH IS the pKa.' },
    { kind: 'para', text: 'The equal-ratio seat deserves its own emphasis, because it anchors everything else. Mix 0.10 M acetic acid with 0.10 M sodium acetate — equal concentrations, hence equal ratio, hence log 1 = 0 — and the equation collapses to pH = pKa exactly. The OpenStax register prices it: pKa = 4.74, so the mixture holds pH 4.74. NCERT’s table value for the same constant, 1.74 × 10⁻⁵, converts to pKa = 4.759 ≈ 4.76 — and the two books’ registers differ only by rounding of the same constant, a half-hundredth of a pH unit. This lesson carries BOTH honestly: the OpenStax worked register runs on 4.74, the NCERT census on 4.76, and the difference is a rounding note, not a disagreement. The equal-ratio seat is also the design tool: to MAKE a buffer at any target pH, pick the pair whose pKa sits nearest the target and stock the ratio the equation demands — the ratio is 10 raised to (target − pKa). A target pH within one unit of some pKa is always reachable with a ratio between 10 and 1/10, which is why real buffers live within their pKa ± 1 band.' },
    { kind: 'figure', caption: 'the Henderson strip: pH = pKa + log([A⁻]/[HA]) with its three ratio rungs — 1:10 drops the pH one unit below pKa, 1:1 lands exactly on pKa, 10:1 lifts one unit above; the acetic register rides the rungs at 3.74 / 4.74 / 5.74.', svg: fphysQ(640, 400, 'Three-rung Henderson strip showing ratio to pH conversion for the acetic buffer register', [
      pqTxt(320, 28, 'the Henderson strip: pH = pKa + log([A⁻]/[HA])', 15, fpQ.ink, 'middle', '700'),
      pqLine(100, 320, 560, 320, fpQ.ink, 2),
      pqLine(220, 200, 220, 320, fpQ.teal, 2),
      pqTxt(220, 188, 'pH 3.74', 13.5, fpQ.tealInk, 'middle', '700'),
      pqTxt(220, 168, 'ratio 1:10 (log = −1)', 12, fpQ.ink),
      pqTxt(220, 344, 'acid-heavy', 12, fpQ.ink),
      pqLine(330, 200, 330, 320, fpQ.amber, 2),
      pqTxt(330, 188, 'pH 4.74', 13.5, fpQ.amber, 'middle', '700'),
      pqTxt(330, 168, 'ratio 1:1 (log = 0)', 12, fpQ.ink),
      pqTxt(330, 344, 'the equal seat', 12, fpQ.ink),
      pqLine(440, 200, 440, 320, fpQ.orange, 2),
      pqTxt(440, 188, 'pH 5.74', 13.5, fpQ.orange, 'middle', '700'),
      pqTxt(440, 168, 'ratio 10:1 (log = +1)', 12, fpQ.ink),
      pqTxt(440, 344, 'base-heavy', 12, fpQ.ink),
      pqLine(130, 240, 550, 240, fpQ.sep, 1.4, '6 6'),
      pqTxt(545, 256, 'pKa 4.74 rides the middle rung', 11.5, fpQ.tealInk, 'end'),
      pqTxt(320, 380, 'ten-fold ratio moves = one pH unit — the logarithm makes buffer arithmetic gentle', 12.5, fpQ.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Figure 1 is the equation drawn as a ladder, and its three rungs are worth memorizing as a unit. The middle rung is the anchor: equal guards, log zero, pH = pKa — the seat the pair ‘wants’. Slide the ratio ten-fold toward the acid side and the pH steps DOWN exactly one unit; slide it ten-fold toward the base side and it steps UP one unit. Everything between the rungs is interpolation by logarithm, and the whole strip is the titration curve’s flat region in miniature. The rungs also price the design question in reverse: a physiologist wanting pH 7.4 from a pair with pKa 6.4 needs the ratio $10^{7.4 - 6.4} = 10$ — the blood register, arriving in three sections, is exactly that seat.' },
    { kind: 'heading', text: 'The Resistance Witness: One Drop Against the Buffer' },
    { kind: 'para', text: 'Now the named register, priced honestly ledger-first. The OpenStax working example: 100 mL of buffer holding 0.10 M acetic acid and 0.10 M acetate. The mol census: 0.100 L × 0.10 M = 0.0100 mol of HA and 0.0100 mol of A⁻ — equal guards, pH at the equal seat, 4.74. The challenge: 1.0 mL of 0.10 M NaOH, carrying 0.0010 L × 0.10 M = 0.0001 mol of hydroxide. The hydroxide cannot survive — the acid guard consumes it instantly, converting 0.0001 mol of HA into 0.0001 mol of A⁻. The after-census: HA = 0.0100 − 0.0001 = 0.0099 mol; A⁻ = 0.0100 + 0.0001 = 0.0101 mol. The ratio runs from 1.000 to 1.0101/0.0099 = 1.0202 — a two-percent shift of the guards.' },
    { kind: 'para', text: 'The pH follows the ratio, and the ratio barely moved. log(1.0202) = 0.0087, so the new pH = 4.74 + 0.0087 = 4.7487 ≈ 4.749 — the register rounds to 4.75. ONE HUNDREDTH of a pH unit, spent against a strike that would have moved plain water by five units (7.000 → past 11). Compare the fates: the same 0.0001 mol of hydroxide in 100 mL of unbuffered water (or in the acid-alone solution) moves the pH catastrophically; in the buffer it moves the ratio two percent and the pH a hundredth. The equation’s structure explains the mercy completely — pH rides the LOG of the ratio, and the log of a near-one ratio is tiny. The resistance is not the guards’ toughness; it is the logarithm’s gentleness, and the guards’ job is only to keep the ratio near one where the logarithm is gentlest.' },
    { kind: 'figure', caption: 'the resistance witness: the mol ledger 0.0100/0.0100 → 0.0101/0.0099 under the 1.0 mL NaOH strike, and the pH bars 4.740 → 4.749 — the +0.009 movement is the whole story.', svg: fphysQ(640, 420, 'Mol ledger and pH bars showing buffer resistance against the one millilitre sodium hydroxide strike', [
      pqTxt(320, 28, 'the resistance witness: 1.0 mL of 0.10 M NaOH vs 100 mL of buffer', 15, fpQ.ink, 'middle', '700'),
      pqBox(60, 60, 240, 130, fpQ.panel, fpQ.teal),
      pqTxt(180, 84, 'the mol ledger', 13, fpQ.tealInk, 'middle', '700'),
      pqTxt(180, 112, 'before: HA 0.0100 · A⁻ 0.0100', 12.5, fpQ.ink),
      pqTxt(180, 136, '+ 0.0001 mol OH⁻ strike', 12.5, fpQ.orange),
      pqTxt(180, 160, 'after: HA 0.0099 · A⁻ 0.0101', 12.5, fpQ.ink),
      pqTxt(180, 182, 'ratio 1.000 → 1.0202', 12.5, fpQ.tealInk, 'middle', '700'),
      pqArrow(310, 125, 350, 125, fpQ.mid, 2),
      pqLine(100, 330, 560, 330, fpQ.ink, 1.6),
      pqBox(370, 190, 60, 140, fpQ.panel2, fpQ.teal),
      pqTxt(400, 172, 'pH 4.740', 12.5, fpQ.tealInk, 'middle', '700'),
      pqTxt(400, 352, 'before', 12, fpQ.ink),
      pqBox(470, 183, 60, 147, fpQ.panel2, fpQ.amber),
      pqTxt(500, 165, 'pH 4.749', 12.5, fpQ.amber, 'middle', '700'),
      pqTxt(500, 352, 'after', 12, fpQ.ink),
      pqArrow(540, 180, 550, 172, fpQ.red, 1.6),
      pqTxt(556, 152, '+0.009', 12, fpQ.red, 'end', '700'),
      pqTxt(320, 388, 'the same strike on plain water: pH 7.000 → beyond 11 — five whole units, against the buffer’s hundredth', 12.5, fpQ.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Figure 2 carries the witness in two panels. The ledger panel is the part to internalize as a HABIT: buffers are priced in MOLES, not concentrations — the strike changes the mole amounts, the volume (100 → 101 mL) changes both partners equally and cancels in the ratio, so the ratio arithmetic runs on moles alone. The bar panel prices the outcome: 4.740 to 4.749, the +0.009 arrowed, against the plain-water comparison printed at the foot. The worked walk also runs in reverse for an acid strike: 1.0 mL of 0.10 M HCl converts 0.0001 mol of A⁻ into HA, the ratio falls to 0.0099/0.0101, the log is −0.0087, and the pH lands at 4.731 — the same hundredth of mercy in the other direction. A buffer resists from both sides, which is precisely why it is stocked with both guards.' },
    { kind: 'example', title: 'The 0.0101/0.0099 mol ledger, end to end', steps: ['Census the guards: 100 mL of 0.10 M each → 0.0100 mol HA and 0.0100 mol A⁻; equal ratio, pH = pKa = 4.74.', 'Price the strike: 1.0 mL of 0.10 M NaOH = 0.0001 mol OH⁻; consumed by HA instantly.', 'Convert: HA → 0.0100 − 0.0001 = 0.0099 mol; A⁻ → 0.0100 + 0.0001 = 0.0101 mol.', 'Ratio: 0.0101/0.0099 = 1.0202; log(1.0202) = 0.0087.', 'pH = 4.74 + 0.0087 = 4.7487 ≈ 4.75 — a hundredth of a unit against a five-unit unbuffered leap.'] },
    { kind: 'callout', tone: 'exam', title: 'Moles in the ledger, volumes cancel', text: 'The single most-marked trick in buffer work: run the mol ledger, not the concentration ledger. A strike changes the moles of each guard; the volume change dilutes both equally and cancels inside the ratio. Writing 0.0101/101 mL and 0.0099/101 mL and then dividing re-derives 0.0101/0.0099 the long way — correct but slow, and one arithmetic slip in the volumes wrecks the ratio. Census in moles, take the ratio directly, add its log to pKa. And quote the pKa you used: 4.74 (OpenStax) or 4.76 (NCERT’s Table 6.6 rounding) — both are the same constant honestly rounded, and the answer differs in the second decimal only.' },
    { kind: 'heading', text: 'The Blood Register: pH 7.70 from a 20-to-1 Ratio' },
    { kind: 'para', text: 'The most consequential buffer in human physiology prices by the same three moves. Blood carries its bicarbonate buffer: the carbonic-acid partner H₂CO₃ (the dissolved carbon dioxide register) and the bicarbonate partner HCO₃⁻. The named register from OpenStax’s own worked example: pKa = 6.4 for the carbonic pair, with the blood’s actual censuses 0.024 M of bicarbonate against 0.0012 M of carbonic acid. The ratio is 0.024/0.0012 = 20 — the guards are stocked twenty-to-one toward the base side, nowhere near equal. The Henderson equation prices it without hesitation: pH = 6.4 + log(20) = 6.4 + 1.301 = 7.701. The register lands two rungs off the equal seat — and that off-centre seating is the design, not an accident: blood must hold its working pH in the alkaline band, and a 20:1 stocking of the carbonic pair is exactly how the body parks it there.' },
    { kind: 'para', text: 'The blood register also teaches the trade-off the equal-ratio lesson hinted at. A buffer resists BEST at its equal seat — the ratio near one, where the logarithm is gentlest and the guards are most interchangeable — and every unit of pH away from pKa costs one power of ten in the ratio. At 20:1 the buffer still works (7.70 is a held position, and the body actively maintains the ratio), but its margin is thinner: consuming the same small dose moves a 20:1 ratio by proportionally less than a 1:1 ratio — log(20.1/19.9) is even smaller than log(1.0202) — while a strike that consumes a LARGE fraction of the minority guard breaks the buffer entirely. The physiological reading is sharp: the carbonic pair’s working band at ratio 20:1 is centred on pH 7.70 with its ±1 band spanning 6.70 to 8.70 — blood’s healthy range (7.35 to 7.45 in the medical registers) sits inside the band but off-centre, which is why respiratory and metabolic challenges to the ratio are sensed so keenly: the body must actively defend the 20:1 stocking, not just the pH.' },
    { kind: 'figure', caption: 'the blood register: ratio 20:1, log 20 = 1.301, pH = 6.4 + 1.301 = 7.701 — the carbonic pair parked two-tenths into its alkaline band, the healthy 7.4 strip seated beside.', svg: fphysQ(640, 360, 'Blood bicarbonate register with 20 to 1 ratio producing pH 7.701 beside the healthy 7.4 band', [
      pqTxt(320, 28, 'the blood register: H₂CO₃ / HCO₃⁻ at 20:1', 15, fpQ.ink, 'middle', '700'),
      pqBox(120, 70, 200, 56, fpQ.panel2, fpQ.amber),
      pqTxt(220, 92, 'ratio 0.024 / 0.0012 = 20', 13, fpQ.amber, 'middle', '700'),
      pqTxt(220, 114, 'log 20 = 1.301', 12.5, fpQ.ink),
      pqArrow(330, 98, 370, 98, fpQ.mid, 2),
      pqBox(380, 70, 200, 56, fpQ.panel, fpQ.teal),
      pqTxt(480, 92, 'pH = 6.4 + 1.301', 13, fpQ.tealInk, 'middle', '700'),
      pqTxt(480, 114, 'pH = 7.701', 13.5, fpQ.ink, 'middle', '700'),
      pqLine(100, 260, 560, 260, fpQ.ink, 2),
      pqBox(200, 280, 320, 26, fpQ.panel, fpQ.teal),
      pqTxt(360, 322, 'the ±1 working band: 6.70 → 8.70', 12, fpQ.tealInk, 'middle'),
      pqLine(323, 238, 323, 260, fpQ.red, 2.4),
      pqTxt(323, 226, '7.40 — the healthy strip', 12, fpQ.red, 'middle', '700'),
      pqLine(468, 238, 468, 260, fpQ.amber, 2.4),
      pqTxt(468, 226, '7.70 — this register', 12, fpQ.amber, 'middle', '700'),
      pqTxt(320, 356, 'twenty-to-one stocking parks the pH two-thirds of a unit above pKa — and the body defends the ratio itself', 12.5, fpQ.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Figure 3 seats the register against its band, and the seating is the physiology. The carbonic pair’s pKa 6.4 anchors the strip; the 20:1 ratio parks the pH at 7.701, two-thirds of a unit into the alkaline half of the working band; the healthy-blood strip at 7.35-7.45 is drawn beside it, inside the band but noticeably below the 20:1 seat — the real blood buffer runs at a somewhat smaller ratio than the textbook example, and the medical registers carry the finer census. The teaching point is structural, not physiological: the Henderson equation prices ANY seating on the band, equal or not, and the ratio is the parking control. Park at 1:1 for pH = pKa; park at 10:1 for pKa + 1; park at 20:1 for pKa + 1.301. The body’s buffers, the laboratory’s buffers and the examination’s buffers all run on that one dial.' },
    { kind: 'heading', text: 'The Ammonia Buffer and the Named Pair' },
    { kind: 'para', text: 'NCERT’s own named buffer closes the family tour, and it lives on the BASIC half of the strip: the ammonium/ammonia pair. Stock NH₄⁺ (the acid guard, from ammonium chloride) with NH₃ (the base guard) and the pair’s pKa is 9.252 — priced in the previous lesson from the lock, Ka(NH₄⁺) = 5.6 × 10⁻¹⁰. At the equal-ratio seat the buffer holds pH 9.25, which is NCERT’s quoted register for the ammonia buffer, and the lock closes the loop: the base-guard strength Kb(NH₃) = 1.8 × 10⁻⁵ and the acid-guard strength Ka(NH₄⁺) = 5.6 × 10⁻¹⁰ multiply to 1.008 × 10⁻¹⁴, the water constant to rounding. The same equation, the same rungs, the same mol-ledger craft — transplanted to the alkaline band. A laboratory wanting a basic buffer picks the pair whose pKa sits near the target (the ammonium pair for 9.25, the carbonate pair for 10.3), stocks the ratio, and the Henderson equation does the rest. There is no separate machinery for basic buffers; there is only the strip, and the pairs seated along it.' },
    { kind: 'para', text: 'The two named registers — acetic at 4.74 and ammonium at 9.25 — also bracket the design rule worth carrying: every pair owns its ±1 working band (3.74-5.74 for the acetate pair, 8.25-10.25 for the ammonium pair), and the union of the bands tiles most of the strip. A target pH of 7.0 sits in the gap between the acetate band’s ceiling and the ammonium band’s floor — and indeed the common pairs struggle there, which is why the phosphate pair (pKa 7.2 for its middle step, the polybasic lesson’s preview) and the carbonic pair (6.4, and at 20:1 reaching 7.7) hold the neutral-to-alkaline duties in practice. Buffer DESIGN is band-matching: find the pair whose pKa is within a unit of the target, then stock the ratio. The equation prices any target within reach; the pKa census is what decides which targets are reachable at all.' },
    { kind: 'figure', caption: 'the working band in detail: the ratio ladder from 10:1 down to 1:10 spans pH pKa+1 to pKa−1 — the whole titration curve’s flat region compressed into one strip, with the blood seat and the ammonia seat placed.', svg: fphysQ(640, 340, 'Buffer working band from pKa minus 1 to pKa plus 1 with ratio ladder and named seats', [
      pqTxt(320, 28, 'the pKa ± 1 working band', 15, fpQ.ink, 'middle', '700'),
      pqLine(110, 200, 570, 200, fpQ.ink, 2),
      pqBox(150, 210, 380, 30, fpQ.panel, fpQ.teal),
      pqTxt(340, 230, 'the band where both guards survive honestly', 12, fpQ.tealInk, 'middle'),
      pqLine(150, 178, 150, 200, fpQ.orange, 2),
      pqTxt(150, 166, 'pKa + 1', 12, fpQ.orange, 'middle', '700'),
      pqTxt(150, 148, 'ratio 1:10', 11.5, fpQ.ink),
      pqLine(340, 178, 340, 200, fpQ.amber, 2),
      pqTxt(340, 166, 'pKa', 12.5, fpQ.amber, 'middle', '700'),
      pqTxt(340, 148, 'ratio 1:1', 11.5, fpQ.ink),
      pqLine(530, 178, 530, 200, fpQ.teal, 2),
      pqTxt(530, 166, 'pKa − 1', 12, fpQ.tealInk, 'middle', '700'),
      pqTxt(530, 148, 'ratio 10:1', 11.5, fpQ.ink),
      pqCircle(238, 262, 7, fpQ.white, fpQ.red, 2.4),
      pqTxt(210, 284, 'blood: 7.70 (20:1)', 11.5, fpQ.red, 'middle'),
      pqCircle(470, 262, 7, fpQ.white, fpQ.amber, 2.4),
      pqTxt(470, 284, 'ammonia buffer: 9.25 (equal seat)', 11.5, fpQ.amber, 'middle'),
      pqTxt(320, 318, 'outside the band one guard starves — the ratio between 10:1 and 1:10 is where buffers live', 12.5, fpQ.tealInk, 'middle'),
    ]) },
    { kind: 'derivation', title: 'The Henderson-Hasselbalch relation, derived from the mass-action law', statement: 'Three moves turn the acid constant Ka into the ratio-to-pH converter the whole lesson runs on.', steps: [{ label: 'Start at the constant', explanation: 'The conjugate pair obeys its mass-action definition, with both guards present at honest, comparable amounts:', formula: 'K_a = \\frac{[\\mathrm{H_3O^+}][\\mathrm{A^-}]}{[\\mathrm{HA}]}' }, { label: 'Solve for the hydrogen-ion census', explanation: 'Algebra that any register from the first two lessons permits: divide both sides by the base-guard concentration and multiply by the acid-guard concentration.', formula: '[\\mathrm{H_3O^+}] = K_a\\,\\frac{[\\mathrm{HA}]}{[\\mathrm{A^-}]}' }, { label: 'Take the negative logarithm', explanation: 'The log of a product is the sum of the logs; the log of the inverted concentration ratio flips sign, and the log of Ka is minus pKa — the signs cancel into the working form.', formula: '\\mathrm{pH} = \\mathrm{p}K_a + \\log\\frac{[\\mathrm{A^-}]}{[\\mathrm{HA}]}' }, { label: 'Read the seat', explanation: 'The equation is a converter with one dial: the ratio. Ratio 1 kills the logarithm (pH = pKa); every ten-fold step in the ratio moves the pH one unit. The mol ledger of the strike register supplies the ratio; the converter does the rest.', formula: '' }], result: 'pH = pKa + log([A⁻]/[HA]) — one dial, one logarithm, licensed inside the ±1 band' },
    { kind: 'para', text: 'The derivation is three lines, but its licence deserves the same honesty the dilution law received. The equation presumes the equilibrium can be read on CONCENTRATIONS — that the guards behave ideally and the water’s own census is negligible against theirs. Inside the band, where both guards sit at millimolar amounts or better, both presumptions hold to the decimals this chapter quotes, and the register’s replay confirms it: feed pH 4.749 back through the mass-action form and the hydrogen-ion census implied by the ratio matches the one implied by Ka. Near the band’s edges — a thousand-to-one ratio, or a buffer diluted so thin the guards approach water’s 10⁻⁷ M census — the presumptions fray exactly as they did in the extreme-dilute register, and the full equilibrium machinery takes over. The professional habit is the same one the whole chapter runs: state the licence, compute inside it, and let the replay confirm.' },
    { kind: 'heading', text: 'The Titration Map: Half-Equivalence Is the pKa Meter' },
    { kind: 'para', text: 'The same equation also reads the experiment where buffers are born: the titration of a weak acid by a strong base. Run NaOH into acetic acid and plot pH against the base added: the curve rises gently through an early plateau, sweeps steeply through the stoichiometric point, and levels into the basic excess — the S-shape every analytical chemistry course draws. The Henderson equation explains the plateau and the steepness with one idea: at every point along the early curve the flask IS a buffer — unconverted HA plus accumulated A⁻ coexisting — so the pH tracks the ratio, and the ratio changes slowly while both guards are stocked. The titration curve’s flat middle is the buffer band walked in slow motion, and its position on the pH axis is fixed by the pair’s pKa.' },
    { kind: 'para', text: 'The curve’s most useful landmark is the half-way seat. When the base added has converted EXACTLY HALF the acid — half-equivalence — the flask holds equal moles of HA and A⁻, the ratio is 1:1, the logarithm is zero, and the pH IS the pKa. This identity is the pKa meter of analytical chemistry: to measure an unknown acid’s constant, titrate it, read the pH at half the stoichiometric volume, and the meter hands over pKa directly — no algebra, no ICE table, one reading. (The curve itself is the shape drawn in Figure 4; the lesson carries no fabricated endpoint numbers, because the exact stoichiometric pH depends on the concentration and is the analytical course’s own register — the HALF-way seat, by contrast, is exact and concentration-free.) The identity also runs the design direction: a buffer at any target within the band is made by titrating to the matching ratio and stopping — half-equivalence for the pKa seat itself.' },
    { kind: 'figure', caption: 'the titration map (shape only): the S-curve’s flat buffer region centred on pH = pKa, the half-equivalence seat where [A⁻] = [HA], the steep sweep past the band — the curve is the Henderson strip walked by a burette.', svg: fphysQ(640, 420, 'Titration curve shape showing flat buffer region centred on pKa with half equivalence seat marked', [
      pqTxt(320, 28, 'the titration map: the buffer band walked by a burette', 15, fpQ.ink, 'middle', '700'),
      pqAxis(90, 360, 580, 70, 'base', 'pH'),
      pqLine(90, 90, 130, 96, fpQ.teal, 2.4),
      pqLine(130, 96, 190, 110, fpQ.teal, 2.4),
      pqLine(190, 110, 250, 130, fpQ.teal, 2.4),
      pqLine(250, 130, 310, 165, fpQ.teal, 2.4),
      pqLine(310, 165, 370, 250, fpQ.orange, 2.4),
      pqLine(370, 250, 430, 310, fpQ.orange, 2.4),
      pqLine(430, 310, 500, 335, fpQ.amber, 2.4),
      pqLine(500, 335, 570, 342, fpQ.amber, 2.4),
      pqBox(150, 128, 220, 84, fpQ.panel, fpQ.teal),
      pqTxt(260, 154, 'the buffer region', 12.5, fpQ.tealInk, 'middle', '700'),
      pqTxt(260, 178, 'both guards stocked —', 11.5, fpQ.ink, 'middle'),
      pqTxt(260, 194, 'pH walks the ratio slowly', 11.5, fpQ.ink, 'middle'),
      pqCircle(104, 180, 10.5, fpQ.white, fpQ.amber, 2.5),
      pqTxt(104, 184, '½', 11, fpQ.amber, 'middle', '700'),
      pqTxt(320, 120, 'half-equivalence: [A⁻] = [HA] → pH = pKa', 12, fpQ.amber, 'start', '700'),
      pqTxt(400, 252, 'the stoichiometric sweep', 12, fpQ.orange, 'start'),
      pqTxt(520, 300, 'excess base —', 11.5, fpQ.amber, 'start'),
      pqTxt(520, 316, 'the guards are spent', 11.5, fpQ.amber, 'start'),
      pqTxt(320, 386, 'the flat middle IS the pKa ± 1 band; the half-way seat IS the pKa meter', 12, fpQ.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Figure 4 closes the loop with the previous lessons: the titration curve is the Henderson strip stretched along the burette’s axis. Its flat region is the ±1 band — both guards stocked, the ratio moving gently, the pH logging along. Its half-way seat is the equal-ratio rung, pH = pKa, the concentration-free landmark that measures constants. Past the band the guards are spent, the solution is the conjugate’s salt solution plus excess base, and the curve sweeps — the salt-hydrolysis lesson prices exactly that region for the acetate end. The map also prices buffer CAPACITY honestly: the band’s width is fixed by the ±1 ratio window (a ten-fold guard census either way), and the plateau’s LENGTH — how much base the buffer can absorb before the sweep — is set by how many moles of guards were stocked. Position from pKa and the ratio; capacity from the stock sizes. Two dials, one equation, one map.' },
    { kind: 'callout', tone: 'warn', title: 'The equation has a working range', text: 'Henderson-Hasselbalch is a licensed approximation, like the dilution law before it: it presumes both guards are stocked at comparable, honest amounts, so the ratio stays inside roughly the 10:1 to 1:10 window. Outside the band — at ratio 1000:1, say — the minority guard is a trace species, activity corrections and water’s own census stop being negligible, and the equation drifts. Quote buffer pH from the equation only inside the band; outside it, the full equilibrium register (the ICE machinery of the first lessons) takes over. Examiners rarely test the edge, but the honest habit of stating the licence costs nothing and marks well.' },
    { kind: 'table', caption: 'The named registers of the lesson, priced by one equation', head: ['Register', 'Pair', 'pKa', 'Ratio', 'pH'], rows: [['OpenStax acetate buffer (equal)', 'CH₃COOH / CH₃COO⁻', '4.74', '1:1', '4.74'], ['after 1.0 mL NaOH / 100 mL', 'same pair', '4.74', '0.0099 : 0.0101 → 1:1.0202', '4.75'], ['blood bicarbonate (the named example)', 'H₂CO₃ / HCO₃⁻', '6.4', '1:20', '7.701'], ['NCERT ammonia buffer', 'NH₄⁺ / NH₃', '9.252', '1:1', '9.25']] },
    { kind: 'example', title: 'Designing a buffer to order', steps: ['Target: a laboratory buffer at pH 5.00 from the acetate pair (pKa 4.74 OpenStax census).', 'Ratio: the equation rearranges to $\\frac{[\\mathrm{A^-}]}{[\\mathrm{HA}]} = 10^{\\mathrm{pH} - \\mathrm{p}K_a} = 10^{0.26} = 1.82$ — stock acetate at 1.82 times the acid.', 'Check the band: the ratio 1.82 sits inside 10:1 → 1:10; the design is licensed.', 'Stock example: 0.10 mol HA needs 0.182 mol A⁻ — e.g. 0.100 mol acetic acid + 0.182 mol sodium acetate made up to a litre.', 'Audit: pH = 4.74 + log(1.82) = 4.74 + 0.26 = 5.00 — the equation replays the target exactly.'] },
    { kind: 'example', title: 'Reading the ΔpH arithmetic in both directions', steps: ['The acid strike: 1.0 mL of 0.10 M HCl converts 0.0001 mol of A⁻ into HA — the ratio falls from 1.000 to 0.9802.', 'log(0.9802) = −0.0087: the pH lands at 4.74 − 0.0087 = 4.731 — a hundredth down.', 'The base strike: the same dose converts HA into A⁻ — the ratio climbs to 1.0202, log +0.0087, pH 4.749.', 'Symmetry audit: the two movements are equal and opposite — 4.74 ± 0.009 — because the strikes are equal and the ledger is symmetric.', 'General form: ΔpH = log(ratio-after / ratio-before); a ten-fold relative change of either guard moves the pH by one unit, and any smaller strike prices proportionally.'] },
    { kind: 'para', text: 'The ΔpH arithmetic generalizes, and the general form is worth one careful sentence: the pH movement of ANY strike equals the logarithm of the ratio’s relative change. A strike that consumes a TENTH of the acid guard moves the ratio by a factor of about 1.11 — a movement of 0.046 units. A strike that consumes half the guard moves the ratio two-fold — 0.301 units. A strike that consumes NINE-TENTHS moves the ratio ten-fold — a full unit, at the band’s edge where the licensed equation is expiring. The pattern teaches capacity intuitively: the buffer’s mercy is logarithmic, so each additional decade of protection costs ten times the stock. Real buffer recipes price this directly: a “high-capacity” buffer is simply a CONCENTRATED one, and the recipe’s molarity is the capacity in disguise.' },
    { kind: 'callout', tone: 'exam', title: 'The three-sentence buffer answer', text: 'Examination answers on buffers earn full marks with a fixed structure: sentence one, the census — “the flask holds 0.0100 mol of each guard.” Sentence two, the ledger — “the strike’s 0.0001 mol of OH⁻ converts HA to A⁻, giving 0.0099 and 0.0101 mol.” Sentence three, the converter — “ratio 1.0202, log 0.0087, pH = 4.74 + 0.0087 = 4.749 ≈ 4.75.” Every mark-scheme line in buffer work is one of those three sentences; missing the census loses the ledger, missing the ledger loses the ratio, and quoting a pH without its sentence three is a guess with a decimal point.' },
    { kind: 'para', text: 'The lesson closes by gathering its three instruments into one habit. The Henderson-Hasselbalch equation is the converter — ratio to pH, one logarithm, licensed inside the ±1 band. The mol ledger is the accountant — strikes and conversions booked in moles, volumes cancelling, the ratio carried to the converter. The titration map is the picture — the band walked by the burette, the half-way seat measuring pKa for free. Together they price every named register on the strip: the acetate buffer at 4.74 resisting a strike to 4.75, the blood pair parked at 7.70 by a 20:1 stocking, the ammonia buffer seated at its 9.25 equal-ratio home. The next lesson leaves the two-guard world for acids with two protons to give — and the titration map’s S-curve grows a second step, priced by the same machinery twice over.' },
    { kind: 'callout', tone: 'historical', title: 'Henderson’s blood, Hasselbalch’s logarithm', text: 'The equation carries two names because it was assembled in two pieces. Lawrence Joseph Henderson, the Harvard biochemist, worked out the ratio form for the bicarbonate system in 1908 while pricing exactly the blood register this lesson carries — his 1913 book “Blood: A Study in General Physiology” built the whole treatment. Karl Albert Hasselbalch, the Danish physician, recast it in logarithmic form in 1916-17 for ease of use at the bench. The logarithm was the practical stroke: a ratio in a log is a pH in a subtraction. One equation, two countries, one blood sample — and it still prices every buffer on every bench a century later.' },
    { kind: 'para', text: 'The practical craft of MAKING a buffer deserves its paragraph, because the examination registers and the laboratory registers meet there. The design walk runs: pick the pair whose pKa sits nearest the target (the census of named pairs — acetate 4.74, phosphate 7.2, ammonium 9.25 — is the catalogue); compute the ratio from the rearranged equation, ratio $= 10^{\\mathrm{target} - \\mathrm{p}K_a}$; stock the guards at that ratio, choosing the absolute amounts to fix the capacity; and verify with the meter, adjusting the ratio if the activity corrections of real solutions drift the reading. The lab’s honest footnote: the equation prices the ideal census, and real buffers at 0.1 M carry small activity offsets — which is why every protocol ends with “adjust to the meter”. The arithmetic gets you within a few hundredths; the final calibration is experimental. The examination registers this lesson prices — 4.74, 4.75, 7.701, 9.25 — are the ideal-census values, and the craft is knowing both layers.' },
    { kind: 'para', text: 'One more connection ties this lesson to the chapters before and after: the common ion. The acetate buffer’s base guard IS the salt of a weak acid — sodium acetate dissolved in water would, alone, hydrolyze to a mildly basic solution (the salt-hydrolysis lesson prices it at pH 8.88 for 0.10 M). What the acid guard’s presence does is SUPPRESS that hydrolysis: the shared acetate sits in the mass-action ratio at a high concentration, forcing the equilibrium hard toward the acid partner, and the solution lands at 4.74 instead of 8.88. The same suppression logic prices the common-ion effect in the solubility lesson (a chloride stock crushing silver chloride’s solubility) — one law, wearing two coats. When the later lesson writes “the common ion suppresses the ionization”, the buffer is the worked precedent: both guards stocked, the ratio dialled, the pH pinned where the stock decides.' },
    { kind: 'table', caption: 'The ratio ladder for any pair — ten-fold steps on one dial', head: ['Ratio [A⁻]/[HA]', 'log', 'pH offset from pKa', 'Guard state'], rows: [['100:1', '+2', '+2.00', 'base guard dominates — past the licensed band'], ['10:1', '+1', '+1.00', 'band edge — base-heavy'], ['2:1', '+0.301', '+0.30', 'inside the band'], ['1:1', '0', '0.00', 'the equal seat, pH = pKa'], ['1:2', '−0.301', '−0.30', 'inside the band'], ['1:10', '−1', '−1.00', 'band edge — acid-heavy'], ['1:100', '−2', '−2.00', 'acid guard dominates — past the licensed band']] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A buffer holds 0.20 M acetic acid and 0.20 M sodium acetate (pKa 4.74). Its pH is —',
        options: ['4.74 — equal guards, the logarithm is zero', '4.44 — the doubled concentrations drop half a unit', '5.04 — doubled concentrations add half a unit', '0.301 — the log of the ratio itself, read as a pH'],
        answer: 1,
        explain: 'The equal-ratio seat: ratio 0.20/0.20 = 1, log 1 = 0, so pH = pKa = 4.74 exactly. Concentrations enter only through the RATIO — doubling both guards together leaves the pH untouched (it doubles the capacity instead). Option D quotes the log of the ratio without adding pKa — the equation’s two terms are not optional.' },
      { q: 'The OpenStax strike register: 1.0 mL of 0.10 M NaOH into 100 mL of the 0.10/0.10 acetate buffer. The honest pH after the strike is —',
        options: ['4.84 — the strike adds a tenth of a unit per millimole', '7.49 — the strike’s own base census, diluted in', '12.00 — a strong base sets the pH outright', '4.75 — the ratio walks 1.000 → 1.0202, log 0.0087, pH 4.749'],
        answer: 3,
        explain: 'The mol ledger: 0.0100 mol of each guard, the strike carries 0.0001 mol OH⁻, consumed by HA → 0.0099 mol HA and 0.0101 mol A⁻. Ratio 1.0202, log 0.0087, pH = 4.74 + 0.0087 = 4.749 ≈ 4.75. Options A and C forget the guards consume the strike entirely; B ignores the buffer machinery altogether.' },
      { q: 'The blood register: H₂CO₃/HCO₃⁻ with pKa 6.4 and censuses 0.0012 M and 0.024 M. The Henderson equation prices the blood’s pH at —',
        options: ['6.4 — the equal-ratio seat, since the pair is a buffer', '7.70 — 6.4 + log(20) = 6.4 + 1.301', '5.10 — 6.4 minus the log of the ratio', '8.70 — the band’s ceiling, where buffers cap'],
        answer: 1,
        explain: 'The ratio is 0.024/0.0012 = 20, log 20 = 1.301, so pH = 6.4 + 1.301 = 7.701. The equal seat 6.4 would need equal guards — blood stocks its base guard twenty-fold to park the pH in the alkaline band. Option C subtracts when the base-heavy ratio ADDS; D is the band edge, not this register’s seat.' },
      { q: 'At half-equivalence on the weak-acid titration curve, the pH equals —',
        options: ['pKa exactly — [A⁻] = [HA], the logarithm vanishes', '7.00 — neutrality, always', 'the stoichiometric point’s pH, whatever it is', '14 − pKb, needing the base constant first'],
        answer: 0,
        explain: 'Half the acid converted means equal moles of HA and A⁻: the ratio is 1:1, log 1 = 0, and pH = pKa exactly — concentration-free, the curve’s pKa meter. The stoichiometric point (option C) arrives later and lands ABOVE 7 for a weak acid (its conjugate’s salt solution); neutrality is the STRONG-acid register’s seat.' },
      { q: 'A buffer’s capacity — how much acid or base it can absorb before the pH runs — is set by —',
        options: ['the STOCKED AMOUNTS of both guards — moles available to consume the strike', 'the pKa alone — stronger pairs hold more', 'the ratio alone — a 10:1 buffer absorbs most', 'the pH of the solution'],
        answer: 0,
        explain: 'Capacity is the moles of guards stocked: a litre of 1.0 M/1.0 M acetate buffer absorbs ten times the strike that 0.10 M/0.10 M does at the SAME pH 4.74 — the two-buffer comparison priced it at ten-fold different movement. Position and capacity are independent dials: the pKa and ratio set WHERE the buffer holds; the stock sizes set HOW MUCH it can hold.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Price these equal-ratio buffers by the Henderson seat: (a) acetate pair at pKa 4.74; (b) ammonium pair at pKa 9.252; (c) formate pair at pKa 3.745.',
          solution: ['Equal ratio means the logarithm is zero in every case: pH = pKa + log(1) = pKa + 0.', '(a) pH = 4.74 — the OpenStax acetate seat.', '(b) pH = 9.252 — the NCERT ammonia-buffer register, 9.25 to rounding.', '(c) pH = 3.745 — the formic/formate seat from the Table 6.6 census.'],
          answer: '(a) 4.74; (b) 9.25 (9.252); (c) 3.745 — the equal seat is always the pKa' },
        { q: 'Convert ratios to pH for the acetate pair (pKa 4.74): (a) [A⁻]/[HA] = 1:10; (b) 10:1; (c) 2:1.',
          solution: ['(a) log(1/10) = −1.00: pH = 4.74 − 1.00 = 3.74 — the acid-heavy rung.', '(b) log(10/1) = +1.00: pH = 4.74 + 1.00 = 5.74 — the base-heavy rung.', '(c) log 2 = 0.301: pH = 4.74 + 0.301 = 5.04 — between the rungs, priced by the same logarithm.'],
          answer: '(a) 3.74; (b) 5.74; (c) 5.04 — ten-fold ratio per pH unit, exactly' },
      ] },
      { level: 'L3', questions: [
        { q: 'The strike in reverse: 1.0 mL of 0.10 M HCl is added to 100 mL of the 0.10/0.10 acetate buffer. Run the mol ledger and price the pH after.',
          solution: ['Strike census: 0.0001 mol H₃O⁺ consumed by the base guard A⁻.', 'Convert: A⁻ → 0.0100 − 0.0001 = 0.0099 mol; HA → 0.0100 + 0.0001 = 0.0101 mol.', 'Ratio: [A⁻]/[HA] = 0.0099/0.0101 = 0.9802; log(0.9802) = −0.0087.', 'pH = 4.74 − 0.0087 = 4.731 — the same hundredth of mercy, in the acidic direction.'],
          answer: 'pH 4.731 (≈ 4.73) — the buffer resists from both sides' },
        { q: 'A physiologist needs a bicarbonate working buffer at pH 7.40 from a pair with pKa 6.4. What ratio of HCO₃⁻ to H₂CO₃ parks the pH there, and how does it compare with the named 20:1 register?',
          solution: ['Rearrange: $\\frac{[\\mathrm{A^-}]}{[\\mathrm{HA}]} = 10^{\\mathrm{pH} - \\mathrm{p}K_a} = 10^{7.40 - 6.4} = 10^{1.00} = 10$.', 'The 10:1 ratio parks the pH exactly one unit above pKa — a band-edge seat.', 'The named register’s 20:1 parks at 6.4 + log 20 = 7.701 — two-thirds of a unit up.', 'Reading: pH 7.40 needs the pair stocked at 10:1; the named register’s 20:1 rides higher — the body’s finer census holds 7.40 with the actual blood ratios, and this textbook register is the worked example, not the physiological census.'],
          answer: '10:1 parks pH 7.40; the named 20:1 register parks 7.70 — one log unit apart is one pH unit' },
      ] },
      { level: 'L5', questions: [
        { q: 'The full resistance monster: 5.0 mL of 0.10 M NaOH strikes 100 mL of the 0.10/0.10 acetate buffer. Run the ledger, price the pH, compare with the 1.0 mL register, and state where the buffer’s mercy ends.',
          solution: ['Strike: 5.0 mL × 0.10 M = 0.0005 mol OH⁻; consumed by HA.', 'Ledger: HA → 0.0100 − 0.0005 = 0.0095 mol; A⁻ → 0.0100 + 0.0005 = 0.0105 mol.', 'Ratio: 0.0105/0.0095 = 1.1053; log = 0.0346; pH = 4.74 + 0.0346 = 4.775.', 'Compare: five times the strike moved the pH five times as far in the ledger (0.0005 mol) but only 0.035 units — the logarithm still absorbs it.', 'The mercy ends when a guard starves: a strike carrying 0.0100 mol OH⁻ consumes ALL the HA; past that point the solution is acetate’s salt solution (the hydrolysis lesson’s register) and the pH sweeps — the buffer band’s honest boundary.'],
          figures: [{ caption: 'the mol ledger for the 5.0 mL strike — the arithmetic that prices the pH and finds the band’s edge.', svg: fphysQ(640, 320, 'Mol ledger for the five millilitre sodium hydroxide strike on the acetate buffer with band edge', [
            pqTxt(320, 28, 'the 5.0 mL strike, booked in moles', 15, fpQ.ink, 'middle', '700'),
            pqLine(90, 70, 560, 70, fpQ.ink, 1.6),
            pqTxt(120, 96, 'start', 12.5, fpQ.ink, 'start', '700'),
            pqTxt(560, 96, 'HA 0.0100 · A⁻ 0.0100', 12.5, fpQ.ink, 'end'),
            pqLine(90, 112, 560, 112, fpQ.sep, 1.2, '5 5'),
            pqTxt(120, 138, 'strike', 12.5, fpQ.orange, 'start', '700'),
            pqTxt(560, 138, '0.0005 mol OH⁻ — consumed by HA', 12.5, fpQ.orange, 'end'),
            pqLine(90, 154, 560, 154, fpQ.sep, 1.2, '5 5'),
            pqTxt(120, 180, 'after', 12.5, fpQ.tealInk, 'start', '700'),
            pqTxt(560, 180, 'HA 0.0095 · A⁻ 0.0105', 12.5, fpQ.tealInk, 'end'),
            pqLine(90, 196, 560, 196, fpQ.sep, 1.2, '5 5'),
            pqTxt(120, 222, 'ratio', 12.5, fpQ.ink, 'start', '700'),
            pqTxt(560, 222, '0.0105/0.0095 = 1.1053 → log 0.0346', 12.5, fpQ.ink, 'end'),
            pqBox(150, 246, 340, 46, fpQ.panel, fpQ.teal),
            pqTxt(320, 264, 'pH = 4.74 + 0.0346 = 4.775', 14, fpQ.tealInk, 'middle', '700'),
            pqTxt(320, 300, 'the band’s edge: a strike of 0.0100 mol starves the HA guard — past it, the sweep', 12, fpQ.ink, 'middle'),
          ]) }],
          answer: 'pH 4.775; the mercy ends when a guard is consumed to nothing (0.0100 mol here)' },
        { q: 'The two-register comparison monster: 100 mL of buffer A is 0.10/0.10 acetate (pH 4.74); 100 mL of buffer B is 0.010/0.010 acetate (pH 4.74). The same 1.0 mL of 0.10 M NaOH strikes both. Price both pH-after values and state what the comparison teaches about position versus capacity.',
          solution: ['Buffer A ledger: 0.0100 mol guards; after the strike 0.0099/0.0101; ratio 1.0202; pH = 4.749.', 'Buffer B ledger: 0.0010 mol guards; the strike’s 0.0001 mol consumes a TENTH of the HA guard: 0.0009/0.0011; ratio 1.2222; log = 0.0872.', 'pH(B) = 4.74 + 0.0872 = 4.827 — ten times the movement of buffer A, at the same starting pH.', 'The lesson: position (pKa and ratio) is identical for both; capacity (stocked moles) differs ten-fold, and the strike prices the difference.', 'General law: the fractional movement of the guards is what the log prices — a fixed strike hurts a thin buffer ten times more than a rich one, whatever the shared pH.'],
          figures: [{ caption: 'the two ledgers side by side — same pH before, ten-fold different movement after, capacity priced in moles.', svg: fphysQ(640, 340, 'Two buffer ledgers compared showing equal starting pH and different strike responses', [
            pqTxt(320, 28, 'same pH, different capacity: A (0.10 M guards) vs B (0.010 M guards)', 15, fpQ.ink, 'middle', '700'),
            pqBox(60, 60, 250, 120, fpQ.panel, fpQ.teal),
            pqTxt(185, 86, 'buffer A — the rich guard', 12.5, fpQ.tealInk, 'middle', '700'),
            pqTxt(185, 112, '0.0100 mol each guard', 12, fpQ.ink),
            pqTxt(185, 136, 'strike consumes 1/100th of HA', 12, fpQ.ink),
            pqTxt(185, 162, 'ratio 1.0202 → pH 4.749', 12.5, fpQ.tealInk, 'middle', '700'),
            pqBox(330, 60, 250, 120, fpQ.panel2, fpQ.amber),
            pqTxt(455, 86, 'buffer B — the thin guard', 12.5, fpQ.amber, 'middle', '700'),
            pqTxt(455, 112, '0.0010 mol each guard', 12, fpQ.ink),
            pqTxt(455, 136, 'strike consumes 1/10th of HA', 12, fpQ.ink),
            pqTxt(455, 162, 'ratio 1.2222 → pH 4.827', 12.5, fpQ.amber, 'middle', '700'),
            pqLine(120, 230, 520, 230, fpQ.ink, 1.6),
            pqTxt(320, 222, 'pH movement: A +0.009 · B +0.087 — ten-fold, from stock sizes alone', 12, fpQ.ink, 'middle'),
            pqTxt(320, 268, 'position = pKa and ratio (both 4.74) · capacity = stocked moles (A ten times B)', 12.5, fpQ.tealInk, 'middle'),
            pqTxt(320, 300, 'the two dials are independent — an examination question prices whichever it names', 12, fpQ.ink, 'middle'),
          ]) }],
          answer: 'A: pH 4.749 (+0.009); B: pH 4.827 (+0.087) — same position, ten-fold different capacity' },
      ] },
    ] },
  ],
}
