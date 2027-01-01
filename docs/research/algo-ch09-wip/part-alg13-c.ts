import type { Block } from '../../../src/data/library/types'

/* ================================================================== */
/* 10.3 THE DOORSTEPS: LIMITS AND LEARNING — CS RUN 80, seat alg13,     */
/* part C. The exercises block: L1 / L2 / L3 with 4 + 4 + 4 questions,  */
/* every solution a Sol. / Now, / So, / Hence staircase of full         */
/* sentences with a terminal Hence line and no step numbers. Every      */
/* number re-derives from the pinned registers (2^10 = 1024;            */
/* 2^20 = 1,048,576; 2^64 ~ 584.5 years at 1 op/ns; 10 clauses x 3      */
/* literals = 30 checks, the pinned 30 checks (10 x 3); Cook-Levin      */
/* 1971; Karp 1972 with 21 problems; the hand-off map ToC the limits,   */
/* ML the data-bearing cousins; 44 lessons over 10 chapters (34+7+3))   */
/* or from exercise-only witnesses checked by hand: 1024 / 30 ~ 34.1;   */
/* 1,048,576 x 1024 = 1,073,741,824 = 2^30 at about 1.074 s per         */
/* pin_check_alg10.py; 2^8 = 256; 8 x 2 = 16; 256 / 16 = 16.            */
/* Two solution figures: the census walk and the hand-off trace. SVG    */
/* law as in parts A and B: sanctioned palette, aria-label on every     */
/* svg, Unicode superscripts only inside SVG text, no caret there.      */
/* ================================================================== */

/* A small pill whose width grows with its label (never a fixed box). */
function pill13c(x: number, y: number, label: string, fill: string, ink: string): string {
  const w = Math.round(label.length * 6.3 + 18)
  return `<rect x="${x}" y="${y}" width="${w}" height="21" rx="10.5" fill="${fill}"/><text x="${x + w / 2}" y="${y + 14.5}" font-size="11" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Solution figure 1 — the census walk. Three stairs of the doubling     */
/* ladder at n = 10, 20, 64, heights by digit count, with the x 1024     */
/* rhythm arrow, the x 2^44 jump, and the 584.5-year clock reading.      */
function censusWalkSvg13(): string {
  const W = 640
  const H = 340
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a13c-grey" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#64748b"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The census walk: three stairs of the doubling ladder</text>`
  /* stair 1 */
  out += `<rect x="70" y="236" width="140" height="44" rx="4" fill="#2563eb"/>`
  out += `<text x="140" y="228" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">2¹⁰ = 1024</text>`
  /* stair 2 */
  out += `<rect x="270" y="203" width="140" height="77" rx="4" fill="#2563eb"/>`
  out += `<text x="340" y="195" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">2²⁰ = 1,048,576</text>`
  /* stair 3 */
  out += `<rect x="470" y="60" width="140" height="220" rx="4" fill="#dc2626"/>`
  out += `<text x="540" y="52" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">2⁶⁴ (the full count)</text>`
  out += `<text x="540" y="80" font-size="10.5" font-weight="700" text-anchor="middle" fill="#ffffff">20 digits</text>`
  /* rhythm arrows and multiplier pills */
  out += `<line x1="214" y1="226" x2="264" y2="206" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#a13c-grey)"/>`
  out += pill13c(206, 178, 'x 1024', '#dbeafe', '#1e293b')
  out += `<line x1="414" y1="196" x2="464" y2="130" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#a13c-grey)"/>`
  out += pill13c(400, 170, 'x 2⁴⁴', '#dbeafe', '#1e293b')
  /* under-base labels */
  out += `<text x="140" y="296" font-size="10.5" text-anchor="middle" fill="#64748b">n = 10</text>`
  out += `<text x="140" y="312" font-size="10" text-anchor="middle" fill="#64748b">1024 ns — a blink</text>`
  out += `<text x="340" y="296" font-size="10.5" text-anchor="middle" fill="#64748b">n = 20</text>`
  out += `<text x="340" y="312" font-size="10" text-anchor="middle" fill="#64748b">about 1.05 ms</text>`
  out += `<text x="540" y="296" font-size="10.5" text-anchor="middle" fill="#64748b">n = 64</text>`
  out += `<text x="540" y="312" font-size="10.5" font-weight="700" text-anchor="middle" fill="#dc2626">584.5 years at 1 op/ns</text>`
  out += `<text x="${W / 2}" y="332" font-size="10.5" text-anchor="middle" fill="#64748b">the same census read at three sizes — the walk the exercises retrace</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Three stairs of a census walk. The first stair, 2 to the tenth, holds 1024 settings and passes in 1024 nanoseconds. One arrow labelled x 1024 climbs to the second stair, 2 to the twentieth, holding 1,048,576 settings, about 1.05 milliseconds. A second arrow labelled x 2 to the forty-fourth climbs to the third stair, the full twenty-digit count of 2 to the sixty-fourth, whose clock reading at one operation per nanosecond is about 584.5 years.">${out}</svg>`
}

/* Solution figure 2 — the hand-off trace. Three parcels route to two    */
/* shelves: a hardness proof goes to ToC, a fingerprint plan and a       */
/* nearness promise go to ML. The pinned pills ride under each shelf.    */
function handOffTraceSvg13(): string {
  const W = 640
  const H = 340
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a13c-red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#dc2626"/></marker><marker id="a13c-vio" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#7c3aed"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The hand-off trace: three parcels, two shelves</text>`
  out += `<text x="${W / 2}" y="40" font-size="10.5" text-anchor="middle" fill="#64748b">named here, taught there — the trace the exercises re-run</text>`
  /* parcel A */
  out += `<rect x="24" y="56" width="170" height="64" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>`
  out += `<text x="109" y="76" font-size="11" font-weight="700" text-anchor="middle" fill="#dc2626">parcel A</text>`
  out += `<text x="109" y="94" font-size="10" text-anchor="middle" fill="#334155">prove that no fast key</text>`
  out += `<text x="109" y="108" font-size="10" text-anchor="middle" fill="#334155">exists</text>`
  /* parcel B */
  out += `<rect x="24" y="150" width="170" height="64" rx="10" fill="#dbeafe" stroke="#7c3aed" stroke-width="2"/>`
  out += `<text x="109" y="170" font-size="11" font-weight="700" text-anchor="middle" fill="#7c3aed">parcel B</text>`
  out += `<text x="109" y="188" font-size="10" text-anchor="middle" fill="#334155">fingerprint a million</text>`
  out += `<text x="109" y="202" font-size="10" text-anchor="middle" fill="#334155">documents, then learn</text>`
  /* parcel C */
  out += `<rect x="24" y="244" width="170" height="64" rx="10" fill="#dbeafe" stroke="#7c3aed" stroke-width="2"/>`
  out += `<text x="109" y="264" font-size="11" font-weight="700" text-anchor="middle" fill="#7c3aed">parcel C</text>`
  out += `<text x="109" y="282" font-size="10" text-anchor="middle" fill="#334155">ship a tour with a</text>`
  out += `<text x="109" y="296" font-size="10" text-anchor="middle" fill="#334155">proved nearness promise</text>`
  /* routes */
  out += `<line x1="194" y1="88" x2="436" y2="96" stroke="#dc2626" stroke-width="2.2" marker-end="url(#a13c-red)"/>`
  out += `<line x1="194" y1="182" x2="436" y2="244" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#a13c-vio)"/>`
  out += `<line x1="194" y1="276" x2="436" y2="280" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#a13c-vio)"/>`
  /* the ToC shelf */
  out += `<rect x="440" y="56" width="160" height="84" rx="10" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>`
  out += `<rect x="448" y="64" width="144" height="22" rx="5" fill="#dc2626"/>`
  out += `<text x="520" y="79" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">ToC shelf</text>`
  out += `<text x="520" y="108" font-size="10.5" text-anchor="middle" fill="#334155">the proof theory</text>`
  out += `<text x="520" y="124" font-size="10.5" text-anchor="middle" fill="#334155">from here</text>`
  out += pill13c(460, 146, 'ToC the limits', '#fee2e2', '#dc2626')
  /* the ML shelf */
  out += `<rect x="440" y="196" width="160" height="110" rx="10" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>`
  out += `<rect x="448" y="204" width="144" height="22" rx="5" fill="#7c3aed"/>`
  out += `<text x="520" y="219" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">ML shelf</text>`
  out += `<text x="520" y="248" font-size="10.5" text-anchor="middle" fill="#334155">the data-bearing</text>`
  out += `<text x="520" y="264" font-size="10.5" text-anchor="middle" fill="#334155">cousins gather here</text>`
  out += pill13c(440, 312, 'ML the data-bearing cousins', '#dbeafe', '#7c3aed')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A routing trace. Parcel A, prove that no fast key exists, routes by a red arrow to the ToC shelf, labelled ToC the limits, where the proof theory lives from here. Parcel B, fingerprint a million documents then learn, and parcel C, ship a tour with a proved nearness promise, both route by violet arrows to the ML shelf, labelled ML the data-bearing cousins. The header reads: named here, taught there.">${out}</svg>`
}

export const blocks13c: Block[] = [
  { kind: 'exercises', title: 'Doorsteps exercises', sets: [
    { level: 'L1', questions: [
      { q: 'A true-false puzzle card carries ten switches. How many settings does the whole card offer? Give the count as a power and as a plain number.', solution: [
        'Sol. Every new switch doubles the number of settings, so the total is the product of ten twos.',
        'Now, the product of ten twos is the power $2^{10}$.',
        'So, multiply it out once, carefully: $2^{10} = 1024$.',
        'Hence the card offers 2^10 = 1024 settings — the pinned head of the exponential census.',
      ], answer: '2^10 = 1024 settings' },
      { q: 'The card grows to twenty switches. Starting from the ten-switch census, how many settings does it offer now, and what multiplier carries you from one census to the other?', solution: [
        'Sol. Ten switches give $2^{10} = 1024$ settings, the pinned first rung.',
        'Now, ten more switches multiply the count by one more factor of $2^{10} = 1024$.',
        'So, the twenty-switch census reads $1024 \\times 1024 = 1{,}048{,}576$, written $2^{20} = 1{,}048{,}576$.',
        'Hence twenty switches offer 2²⁰ = 1,048,576 settings, reached from 1024 by a single x 1024 step — the ladder rhythm itself, shown as the climb in the figure.',
      ], answer: '2²⁰ = 1,048,576 settings; one x 1024 multiplier per ten switches', figures: [
        { caption: 'The census walk for this solution: the 1024 stair climbs by one x 1024 multiplier to the 1,048,576 stair, and the wide 2⁶⁴ stair waits beyond with its 584.5-year clock band.', svg: censusWalkSvg13() },
      ] },
      { q: 'The witness formula has 10 clauses, each an or-group of 3 literals. A checker receives one handed setting for all the switches. How many single-literal checks does one full verification pass cost?', solution: [
        'Sol. The checker verifies by reading literals, one look-up per literal, clause by clause.',
        'Now, one clause holds 3 literals, so one row of the ledger costs $3$ checks.',
        'So, ten clause rows cost $10 \\times 3 = 30$ checks in total.',
        'Hence one full verification pass costs 10 clauses x 3 literals = 30 checks — the pinned 30 checks (10 x 3).',
      ], answer: '30 checks (10 x 3): 10 clauses x 3 literals = 30 checks' },
      { q: 'The patient machine performs one operation per nanosecond. A brute-force run must perform 2⁶⁴ operations. How long does the run wait? Carry the units down step by step.', solution: [
        'Sol. One operation per nanosecond means one billion operations fill one second, since one second holds $10^{9}$ nanoseconds.',
        'Now, $2^{64} = 18{,}446{,}744{,}073{,}709{,}551{,}616$ operations, so divide by one billion: about $1.8447 \\times 10^{10}$ seconds remain.',
        'So, one day holds $86{,}400$ seconds, and the wait becomes about $213{,}504$ days.',
        'Now, one year carries $365.25$ days on average, and one more division lands the reading: about $584.5$ years.',
        'Hence the run waits 2⁶⁴ ~ 584.5 years at 1 op/ns — the pinned clock reading of the LIMITS door.',
      ], answer: '2⁶⁴ ~ 584.5 years at 1 op/ns' },
    ] },
    { level: 'L2', questions: [
      { q: 'The book closes at 44 lessons over 10 chapters. Express the closing arithmetic as a three-part sum, and say what each summand counts.', solution: [
        'Sol. The engine pins the closing arithmetic as three summands: the engine chapters, the frontier chapter, and the synthesis chapter.',
        'Now, read the summands: chapters one to eight carry 34 lessons together, chapter nine adds 7, and chapter ten closes with 3.',
        'So, add once by hand: $34 + 7 = 41$, then $41 + 3 = 44$.',
        'Hence the book closes at 44 lessons over 10 chapters (34 + 7 + 3) — thirty-four engine lessons, seven frontier lessons, three synthesis lessons.',
      ], answer: '44 lessons over 10 chapters (34 + 7 + 3)' },
      { q: 'Sort three parcels through the hand-off map: (a) prove that no fast key exists for a puzzle; (b) fingerprint a million documents before learning from them; (c) ship a tour with a proved nearness promise. Name the shelf that takes each parcel, and why.', solution: [
        'Sol. The map reads ToC the limits, ML the data-bearing cousins, so each parcel is tested for the kind of power it carries.',
        'Now, parcel (a) asks for a proof about all fast algorithms — a limits parcel — so it lands on the Theory of Computation shelf.',
        'So, parcel (b) rides on a fingerprint, which is data a learner will eat, so it crosses the LEARNING door to Machine Learning.',
        'Now, parcel (c) ships a nearness promise, the approximation family\'s data-bearing signature, so it also lands on the Machine Learning shelf.',
        'Hence the trace reads: (a) ToC the limits; (b) ML the data-bearing cousins; (c) ML the data-bearing cousins, exactly as the figure routes them.',
      ], answer: '(a) Theory of Computation; (b) Machine Learning; (c) Machine Learning', figures: [
        { caption: 'The hand-off trace for this solution: parcel A, the hardness proof, ends at the ToC shelf; parcels B and C, the fingerprint plan and the nearness promise, both end at the ML shelf.', svg: handOffTraceSvg13() },
      ] },
      { q: 'On the ten-switch witness, compare the finder with the checker: how many settings does brute force face, how many checks settle one handed setting, and about how many full verifications would the whole brute-force walk be worth?', solution: [
        'Sol. The finder with no hint faces the whole search space, and the census prices it: $2^{10} = 1024$ settings.',
        'Now, the checker prices one handed setting at 10 clauses x 3 literals = 30 checks.',
        'So, compare the two bills honestly: $1024 \\div 30 \\approx 34.1$, so the brute-force walk is worth about thirty-four full verifications.',
        'Hence brute force faces 2¹⁰ = 1024 settings while one verification costs 30 checks (10 x 3) — a finding-to-checking gap of about thirty-four.',
      ], answer: '1024 settings vs 30 checks (10 x 3); the walk is worth about 34 verifications' },
      { q: 'Start at the twenty-switch census 2²⁰ = 1,048,576. Apply the ladder rhythm once. What count results, and how long would that many operations take at one operation per nanosecond?', solution: [
        'Sol. The ladder rhythm says ten more switches multiply the count by $2^{10} = 1024$.',
        'Now, multiply once: $1{,}048{,}576 \\times 1024 = 1{,}073{,}741{,}824$, which is the thirty-switch census $2^{30}$.',
        'So, hang the clock on it: one billion operations fill one second, so $2^{30}$ operations take about $1.074$ seconds.',
        'Hence the rhythm lands at 2³⁰ = 1,073,741,824 settings, about 1.074 seconds at 1 op/ns — one noisy second, thirty switches wide.',
      ], answer: '2³⁰ = 1,073,741,824 settings; about 1.074 seconds at 1 op/ns' },
    ] },
    { level: 'L3', questions: [
      { q: 'A planner card carries 8 on-off switches, and any handed plan is checked in 2 ticks per switch. Price the card both ways: how many settings does brute force face, how many checks settle one handed plan, and is brute force affordable here?', solution: [
        'Sol. Price the search space first: each of the 8 switches doubles the count, so the census reads $2^8 = 256$ settings.',
        'Now, price the gentle side: one handed plan is checked in $8 \\times 2 = 16$ ticks.',
        'So, compare the bills: $256$ settings against $16$ checks, a finding-to-checking gap of $256 \\div 16 = 16$.',
        'Now, both bills are small — a patient child could walk all 256 settings before dinner.',
        'Hence the card prices at 2⁸ = 256 settings against 16 checks, and brute force is affordable here; the same ladder reaches 2⁶⁴ ~ 584.5 years at 1 op/ns soon after, so always price before you climb.',
      ], answer: '2⁸ = 256 settings; 16 checks per verification; affordable here — price before you climb' },
      { q: 'A catalogue card claims: "adding ten switches multiplies the brute-force count by 1024, so a machine 1024 times faster buys exactly ten more switches." Verify the claim, and state what it does not promise.', solution: [
        'Sol. Take the claim piece by piece, starting with the multiplier: ten added switches give one extra factor of $2^{10} = 1024$.',
        'Now, the speed side: a machine 1024 times faster performs 1024 times as many operations in the same wait, and $1024 = 2^{10}$, which is exactly ten doublings.',
        'So, both halves agree: ten switches or a 1024-fold faster machine, either one lifts the affordable brute force by exactly ten switches.',
        'Now, what the claim does not promise: any escape from the ladder. The count still doubles per switch, and ten more switches wait past every gift.',
        'Hence the claim verifies — a 1024-fold faster machine buys exactly ten switches, and it promises nothing beyond that.',
      ], answer: 'the claim verifies: 1024 = 2¹⁰, so the gift is exactly ten switches, with no escape from the ladder' },
      { q: 'A learning card says: "fingerprint the documents first, then learn from the fingerprints." In the honest voice of this book, name the shelf the card belongs to and why; then give one example of a fingerprint and one of a nearness promise from your own walk through these ten chapters.', solution: [
        'Sol. The card rides on data: a fingerprint is a short stamp of a long input, and the learning happens on the stamps.',
        'Now, the hand-off map sends every data-bearing cousin to Machine Learning, so the card crosses the LEARNING door.',
        'So, one honest example of a fingerprint from this book: the rolling hash of the string-matching lesson, which stamped windows of text cheaply enough to search at speed.',
        'Now, one honest example of a nearness promise: the double-tree tour of the approximation lesson, shipped within 1.5 of the optimal circuit.',
        'Hence the card belongs to ML the data-bearing cousins — named here, taught there — with the rolling hash as its fingerprint and the 1.5-near tour as its promise.',
      ], answer: 'the card goes to Machine Learning: rolling-hash fingerprints and the 1.5-near tour are its named cousins' },
      { q: 'The promise audit. This book asserted 2¹⁰ = 1024, 2²⁰ = 1,048,576, 2⁶⁴ ~ 584.5 years at 1 op/ns, 30 checks (10 x 3), Cook-Levin 1971, Karp 1972 with 21 problems, and 44 lessons over 10 chapters (34 + 7 + 3). Recompute the four numeric registers by hand, then say what the promise "every register engine-pinned before its prose" protects you from.', solution: [
        'Sol. Recompute the first register: ten twos multiplied give $2^{10} = 1024$.',
        'Now, recompute the second: $1024 \\times 1024 = 1{,}048{,}576$, which is $2^{20}$.',
        'So, recompute the clock: $2^{64}$ operations at one operation per nanosecond come to about $1.8447 \\times 10^{10}$ seconds, or $213{,}504$ days, or about $584.5$ years.',
        'Now, recompute the ledger: 10 clauses x 3 literals = 30 checks (10 x 3), and the closing sum $34 + 7 + 3 = 44$ lessons.',
        'Hence every numeric register recomputes cleanly — 1024, 1,048,576, about 584.5 years, and 30 checks — and the pin-before-prose promise turns authorship errors into arithmetic errors, which you can always catch.',
      ], answer: '1024; 1,048,576; about 584.5 years; 30 checks (10 x 3) — the promise turns trust into recomputation' },
    ] },
  ] },
]
