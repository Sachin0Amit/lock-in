import type { Lesson } from '../../../src/data/library/types'

// Seat 6.6 · 'The Steady-State Approximation and Chain Reactions' · helper family F
// (fpF / fpF2 / fphysF / pf*) — names disjoint from every sibling seat's helpers
// (A owns pa*, B owns pb*, C owns pc*, D–G own pd–pg*; ch.4 used O–U, ch.5 used V–Z),
// per the chapter contract.

const fpF = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpF2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysF = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const pfTxt = (x: number, y: number, s: string, size = 13, color = fpF.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpF2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pfLine = (x1: number, y1: number, x2: number, y2: number, color = fpF.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pfBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pfCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pfArrow = (x1: number, y1: number, x2: number, y2: number, color = fpF.ink, w = 1.8, dash = ''): string =>
  pfLine(x1, y1, x2, y2, color, w, dash) + pfCircle(x2, y2, 3.5, color)
const pfDot = (cx: number, cy: number, fill = fpF.orange): string => pfCircle(cx, cy, 4.5, fill)

/* Figure 1 geometry — the mechanism swap: two equal panels flanking a dashed red
 * temperature wall at x = 340 carrying a '225 °C' chip; left panel (below the
 * wall) lists the two-step NO₃ route with the slow tollbooch tagged amber and
 * lands rate = k[NO₂]² in a teal verdict box; right panel (above the wall) lists
 * the single bimolecular collision and lands rate = k[NO₂][CO] in an orange
 * verdict box; one takeaway strip under both panels — no line crosses a label. */

/* Figure 2 geometry — the H₂ + Br₂ chain cycle: two carrier pools (Br· teal
 * circle at 190,240; H· orange circle at 490,240), the two propagation legs as
 * solid arrows circling between them (top leg Br· + H₂, bottom leg H· + Br₂)
 * with a '2 HBr / turn' chip inside the loop, initiation entering from the top
 * left with a solid amber arrow, termination leaving to the top right and
 * inhibition to the bottom right on dashed arrows — four boxed station classes
 * at the corners, one takeaway strip at the bottom left. */

/* Figure 3 geometry — the steady-state ledger: formation box (credits) on the
 * left with three inflow lines (IO⁻, NOCl₂, Br· pool), consumption box (debits)
 * on the right with three outflow lines, a 'balance ≈ 0' chip bridging them,
 * and the elimination move — solve for [I], substitute into the slow step — in
 * a teal strip underneath, one honesty note at the foot. */

/* Figure 4 geometry — the H₂O₂/I⁻ intermediate walk: three stations left to
 * right (slow tollbooth → IO⁻ hovering chip → fast return step) joined by two
 * arrows, a dashed green return loop carrying I⁻ from the far station back to
 * the first, the solved SSA balance and the substituted law in a teal strip,
 * and a white note box on the intermediate's invisibility. */

/* Solution figure S1 geometry — the chain-cycle walk: five boxed steps stacked
 * with tiny connecting arrows, one station class per box (initiation, the two
 * propagation legs, inhibition, termination) in class-coded colors, and a chain
 * length note at the foot. */

/* Solution figure S2 geometry — the pre-equilibrium construction: a mechanism
 * data strip on top, three construction boxes (balance the fast pair, write the
 * slow step, substitute and absorb), and a teal verdict box landing
 * rate = (k₂k₁/k₋₁)[NO]²[Cl₂] = k[NO]²[Cl₂] against the measured register. */

export const lessonFphysF: Lesson = {
  id: 'pchem-steady-state-chains',
  number: '6.6',
  title: 'The Steady-State Approximation and Chain Reactions',
  concepts: ['elementary steps and molecularity', 'reaction intermediates', 'the steady-state approximation', 'the pre-equilibrium treatment', 'chain reactions and chain carriers', 'initiation, propagation, inhibition and termination', 'the Christiansen rate law for HBr', 'the limits of the steady-state approximation'],
  objectives: [
    'Classify elementary steps by molecularity on sight, quote the rarity census for termolecular events (less than 1/1000 of bimolecular encounters), and explain why a proposed mechanism may not borrow termolecular steps casually.',
    'Apply the steady-state approximation as a ledger: write d[I]/dt = formation − consumption ≈ 0 for an intermediate, solve the balance for its census in weighed species, substitute into the rate-determining step, and eliminate the intermediate legally.',
    'Run the pre-equilibrium treatment on the NO + Cl₂ ⇌ NOCl₂ mechanism to land rate = (k₂k₁/k₋₁)[NO]²[Cl₂], and confirm the result against the measured law rate = k[NO]²[Cl₂] with k = 3.0 mol⁻²L²s⁻¹ from seat 6.1’s initial-rate census.',
    'Walk the iodide-catalysed H₂O₂ decomposition through its IO⁻ intermediate to rate = k[H₂O₂][I⁻], identifying the intermediate, the catalyst that returns unchanged, and why neither iodine species reaches the overall equation.',
    'Classify the four station classes of the H₂ + Br₂ chain — initiation, propagation, inhibition, termination — derive the square-root-of-[Br₂] dependence from the second-order termination census, and read the denominator 1 + k′[HBr]/[Br₂] as product poisoning the chain.',
    'State the honest limits of the steady-state approximation — the induction period, branching explosions, visibly accumulating intermediates — and choose per mechanism between the plain balance and the stronger pre-equilibrium claim.',
  ],
  prerequisites: ['pchem-arrhenius-activation', 'pchem-rate-law-census'],
  sources: ['openstax-chemistry-2e', 'ncert-class12-chem-kinetics'],
  blocks: [
    { kind: 'heading', text: 'The Mechanism Ledger: Steps, Intermediates and the 225 °C Wall' },
    { kind: 'para', text: 'The prerequisite lesson measured the rate law and stopped at the tollbooth: orders swept from initial-rate tables, the constant priced with its units, the rate-determining step named as the reason a complex reaction’s orders can disagree with its coefficients. This lesson opens the tollbooth and audits the ledger behind it. A MECHANISM is the sequence of ELEMENTARY steps a reaction actually runs through — single collision events, each with its own molecularity and its own little rate law, written by the collision itself rather than by the experimenter. Seat 6.1’s census fixed the grammar: a unimolecular step carries rate = k[A], a bimolecular step k[A][B] or k[A]², and termolecular steps — three bodies in one encounter — are vanishingly rare, measuring in at less than 1/1000 the probability of a bimolecular collision, which is why the OpenStax treats 2NO + O₂ → 2NO₂ as the canonical survivor rather than the norm. The plan of this lesson is to take that grammar and do real bookkeeping with it: write a mechanism, watch its intermediates, and compute the overall rate law the mechanism predicts. The steady-state approximation is the computing machine.' },
    { kind: 'para', text: 'Every multi-step mechanism manufactures species the overall equation never shows. The INTERMEDIATE is born in one step and spent in a later one; it survives briefly, hovers at a tiny census, and never reaches the finished equation. The cast is large and recurring: NOCl₂ in the nitrosyl chloride register, NO₃ in the nitrogen dioxide register, IO⁻ in the peroxide register, and the radicals Br· and H· in the hydrogen-bromine chain. Intermediates are why measured orders differ from stoichiometry — a rate law can quote only species whose censuses are actually weighed, and an intermediate is never weighed, so the law must be rebuilt from the steps that make and spend it. The radical’s raised dot marks a species with an unpaired electron, aggressive and short-lived; and where radicals appear, mechanisms stop being polite sequences of molecules and become relay races — chains. The steady-state machinery this lesson builds exists precisely to handle such casts: it lets an unweighable intermediate borrow a census from the weighed species around it, and it keeps an honest account of when that loan is safe.' },
    { kind: 'figure', caption: 'the mechanism swap for NO₂ + CO → NO + CO₂: below the 225 °C wall the slow NO₃ route writes rate = k[NO₂]², above it the single bimolecular collision writes rate = k[NO₂][CO] — same equation, two mechanisms, two laws.', svg: fphysF(680, 360, 'Mechanism swap panels for nitrogen dioxide and carbon monoxide separated by a temperature wall at 225 degrees Celsius with two rate law verdicts', [
      pfTxt(340, 24, 'the mechanism swap — NO₂ + CO → NO + CO₂ across the 225 °C wall', 15, fpF.ink, 'middle', '700'),
      pfTxt(340, 44, 'one overall equation, two measured laws — the elementary route in force changes with temperature', 12.5, fpF.tealInk, 'middle', '700'),
      pfLine(340, 58, 340, 288, fpF.red, 2, '7 5'),
      pfBox(296, 62, 88, 26, fpF.panel2, fpF.orange, 6),
      pfTxt(340, 80, '225 °C', 13, fpF.orange, 'middle', '700'),
      pfBox(30, 100, 290, 186, fpF.white, fpF.teal),
      pfTxt(175, 122, 'below the wall — the NO₃ route', 13, fpF.tealInk, 'middle', '700'),
      pfDot(46, 148, fpF.amber),
      pfTxt(60, 152, 'NO₂ + NO₂ → NO₃ + NO', 12.5, fpF.ink, 'start', '700'),
      pfTxt(60, 170, 'slow — the tollbooth', 11.5, fpF.amber, 'start'),
      pfDot(46, 196, fpF.teal),
      pfTxt(60, 200, 'NO₃ + CO → NO₂ + CO₂', 12.5, fpF.ink, 'start', '700'),
      pfTxt(60, 218, 'fast — the intermediate is spent', 11.5, fpF.teal, 'start'),
      pfTxt(175, 244, 'NO₃ never reaches the overall equation', 11.5, fpF.ink, 'middle'),
      pfBox(50, 252, 250, 26, fpF.panel, fpF.teal, 6),
      pfTxt(175, 270, 'rate = k[NO₂]² · CO at zero order', 12.5, fpF.ink, 'middle', '700'),
      pfBox(360, 100, 290, 186, fpF.white, fpF.amber),
      pfTxt(505, 122, 'above the wall — the direct route', 13, fpF.orange, 'middle', '700'),
      pfDot(376, 148, fpF.amber),
      pfTxt(390, 152, 'NO₂ + CO → NO + CO₂', 12.5, fpF.ink, 'start', '700'),
      pfTxt(390, 170, 'one elementary bimolecular collision', 11.5, fpF.amber, 'start'),
      pfTxt(505, 200, 'the NO₃ detour is too slow to matter', 11.5, fpF.ink, 'middle'),
      pfTxt(505, 218, 'at these temperatures', 11.5, fpF.ink, 'middle'),
      pfBox(380, 252, 250, 26, fpF.panel2, fpF.orange, 6),
      pfTxt(505, 270, 'rate = k[NO₂][CO] · first order in each', 12.5, fpF.ink, 'middle', '700'),
      pfBox(40, 302, 600, 44, fpF.panel, fpF.teal, 6),
      pfTxt(340, 320, 'the swap is a mechanism change, not a change of equation — orders are the fingerprint of the route in force', 12.5, fpF.ink, 'middle'),
      pfTxt(340, 338, 'the wall at 225 °C is where the two elementary ledgers trade dominance', 12, fpF.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The swap is the sharpest demonstration that a rate law belongs to a mechanism, not to an equation. Nitrogen dioxide and carbon monoxide exchange an oxygen, NO₂ + CO → NO + CO₂, and the OpenStax records two different measured laws for the same overall reaction on either side of a temperature wall at 225 °C. Below the wall the law is rate = k[NO₂]² — second order in the dioxide and ZERO order in the monoxide, carbon monoxide invisible to its own reaction. The mechanism in force has two steps: NO₂ + NO₂ → NO₃ + NO, slow, the tollbooth, followed by NO₃ + CO → NO₂ + CO₂, fast. The intermediate NO₃ carries the oxygen across; the tollbooth contains two NO₂ and no CO, which is exactly what the law says. Above the wall the whole detour is abandoned: one elementary bimolecular collision, NO₂ + CO → NO + CO₂, does the job directly, and the law reads rate = k[NO₂][CO] — first order in each. Same reactants, same products, same balanced equation — two laws, because two mechanisms take turns, and heating past the wall hands dominance to the route with the higher barrier.' },
    { kind: 'callout', tone: 'insight', title: 'A rate law is a biography of the mechanism in force', text: 'The 225 °C swap teaches the lesson’s deepest habit: when a rate law surprises you, do not adjust the arithmetic — suspect the mechanism. The balanced equation for NO₂ + CO → NO + CO₂ never changed; what changed is which elementary route the molecules actually travel, and the orders changed with it, because the orders are the census of the tollbooth, not of the equation. This is also why a rate law can never be predicted from stoichiometry — the coefficients describe the destination, while the law describes the road. And it cuts both ways: a law that changes with temperature is not an error or a drifting constant but evidence, often the best evidence there is, that two mechanisms are trading dominance across a wall. The Arrhenius lesson priced how constants climb with heat; this register shows heat doing something qualitatively different — re-filing the whole ledger under a different mechanism.' },
    { kind: 'heading', text: 'Intermediates and the Steady-State Ledger' },
    { kind: 'para', text: 'Here is the bookkeeping problem the intermediate creates. The slow step of a mechanism writes a rate law in terms of the colliding species — rate = k₂[NOCl₂][NO] for the nitrosyl chloride tollbooth — but NOCl₂ has no measurable census: no titration, no absorbance, no pressure reading belongs to it. A rate law containing an intermediate is a cheque no laboratory can cash. The steady-state approximation is the subject’s standard instrument for cashing it: ASSUME the intermediate sits in a quasi-stationary state, $d[\\text{I}]/dt \\approx 0$ — it is formed about as fast as it is consumed, so its concentration stays low and effectively constant while the bulk reaction grinds on. The ledger reads formation − consumption ≈ 0, one line per intermediate. Solve that line for the intermediate’s census in terms of the weighed species, substitute into the slow step’s rate, and the intermediate vanishes legally — replaced by censuses a laboratory can actually measure.' },
    { kind: 'para', text: 'The assumption is not innocence; it is a calibrated approximation, and the calibration deserves its own audit. The steady state is fair when the intermediate is genuinely reactive — born from an initiating or fast step, swept up by a fast consuming step, its inflow and outflow nearly matched at every moment after the run has started. Under those conditions the census hovers small and nearly stationary, the ledger balances to within a few per cent, and the derived law is trustworthy. It fails honestly in three places: in the induction period, the opening moments while the intermediate’s pool is still filling and d[I]/dt is decidedly positive; in branching explosions, where carriers multiply faster than any steady inventory can describe; and whenever an intermediate is actually slow to consume, accumulating in visible, weighable amounts. Figure 3 lays out the ledger’s anatomy below; the lesson will run the machine twice on tidy registers — a pre-equilibrium pair and a catalytic walk — before letting it loose on a full radical chain.' },
    { kind: 'figure', caption: 'the steady-state anatomy: formation credited, consumption debited, the balance ≈ 0 struck between them — solve for the intermediate, substitute into the slow step, and the unweighable species vanishes from the law.', svg: fphysF(680, 360, 'Steady state ledger anatomy with formation credits on the left, consumption debits on the right, a balance chip and the elimination move beneath', [
      pfTxt(340, 24, 'the steady-state ledger — formation − consumption ≈ 0, one line per intermediate', 15, fpF.ink, 'middle', '700'),
      pfBox(40, 58, 280, 190, fpF.white, fpF.teal),
      pfTxt(180, 82, 'formation (credit)', 13, fpF.tealInk, 'middle', '700'),
      pfTxt(56, 114, 'k₁[H₂O₂][I⁻] · IO⁻ is born', 12, fpF.ink, 'start'),
      pfTxt(56, 144, 'k₁[NO][Cl₂] · NOCl₂ is born', 12, fpF.ink, 'start'),
      pfTxt(56, 174, 'kᵢ[Br₂] · the radical pool fills', 12, fpF.ink, 'start'),
      pfTxt(56, 204, 'one inflow line per intermediate —', 11.5, fpF.amber, 'start'),
      pfTxt(56, 228, 'the step that MAKES it', 11.5, fpF.amber, 'start'),
      pfBox(360, 58, 280, 190, fpF.white, fpF.orange),
      pfTxt(500, 82, 'consumption (debit)', 13, fpF.orange, 'middle', '700'),
      pfTxt(376, 114, 'k₂[H₂O₂][IO⁻] · the fast exit', 12, fpF.ink, 'start'),
      pfTxt(376, 144, 'k₂[NOCl₂][NO] · the slow exit', 12, fpF.ink, 'start'),
      pfTxt(376, 174, 'kₜ[Br·]² · carriers recombine', 12, fpF.ink, 'start'),
      pfTxt(376, 204, 'one or more outflow lines —', 11.5, fpF.amber, 'start'),
      pfTxt(376, 228, 'the fast ones dominate the drain', 11.5, fpF.amber, 'start'),
      pfBox(296, 128, 88, 44, fpF.panel2, fpF.amber, 8),
      pfTxt(340, 148, 'balance', 11.5, fpF.ink, 'middle', '700'),
      pfTxt(340, 164, '≈ 0', 14, fpF.orange, 'middle', '700'),
      pfBox(60, 262, 560, 60, fpF.panel, fpF.teal, 6),
      pfTxt(340, 284, 'the move: set formation − consumption ≈ 0, solve the line for [I],', 12.5, fpF.ink, 'middle'),
      pfTxt(340, 304, 'then substitute into the slow step — the intermediate vanishes from the law', 12.5, fpF.tealInk, 'middle', '700'),
      pfTxt(340, 344, '≈ 0 is a rate balance, not a claim that the census is zero — it hovers low and near-stationary', 12, fpF.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the anatomy carefully, because two misreadings are common and both are expensive. First, ≈ 0 does not mean the intermediate’s census is zero — it means the RATE OF CHANGE is nearly zero: the pool is small but not empty, like a reserve tank drained and topped up at matching pace. Second, it does not mean the intermediate is at thermodynamic equilibrium with anything — that stronger claim is the pre-equilibrium special case, invoked only when one step visibly runs fast in both directions. The distinction matters because the two assumptions produce different algebra: the steady-state balance uses the actual formation and consumption rates of the mechanism’s own steps, while pre-equilibrium borrows an equilibrium expression from a fast reversible pair. The chain registers of this lesson’s second half — radical relays with carriers at vanishing censuses — are the steady state’s home ground; the tidy gas registers of the first half often submit to the stronger claim. Keep both instruments on the bench, and pick per mechanism, not per habit.' },
    { kind: 'heading', text: 'Pre-Equilibrium: Pricing the NOCl₂ Census' },
    { kind: 'para', text: 'The first worked register is one seat 6.1 already measured. Nitrosyl chloride forms by 2NO + Cl₂ → 2NOCl, and the initial-rate census gave rate = k[NO]²[Cl₂] with k = 3.0 mol⁻²L²s⁻¹ — second order in the monoxide, first in the chlorine, third overall. OpenStax’s Example 12.14 proposes the mechanism: a fast reversible pair, NO + Cl₂ ⇌ NOCl₂, feeding a slow step, NOCl₂ + NO → 2NOCl. The slow step’s own law, rate = k₂[NOCl₂][NO], is not yet quotable — NOCl₂ is an intermediate. But the first step is special: it runs briskly in BOTH directions, forward making the intermediate and reverse tearing it down, so the pair settles into a working balance long before the slow step notices anything. Pre-equilibrium is the strong form of the steady-state claim: where the fast pair balances, k₁[NO][Cl₂] = k₋₁[NOCl₂], the intermediate’s census is priced directly from the censuses of the species the laboratory can weigh.' },
    { kind: 'derivation', title: 'Pre-equilibrium: deriving the rate law for 2NO + Cl₂ → 2NOCl', statement: 'The mechanism proposes a fast reversible first step, NO + Cl₂ ⇌ NOCl₂ (constant k₁ forward, k₋₁ reverse), feeding a slow second step, NOCl₂ + NO → 2NOCl (constant k₂). The slow step sets the pace but quotes an unweighable intermediate; the pre-equilibrium balance prices that intermediate in weighed censuses, and the substitution eliminates it.', steps: [
      { label: 'Write the mechanism with its constants', explanation: 'Name the steps and their constants; the overall equation follows by adding the steps and cancelling the intermediate that appears on both sides.', formula: '\\text{NO} + \\text{Cl}_2 \\underset{k_{-1}}{\\overset{k_1}{\\rightleftharpoons}} \\text{NOCl}_2 \\qquad \\text{NOCl}_2 + \\text{NO} \\xrightarrow{\\;k_2\\;} 2\\text{NOCl}' },
      { label: 'The slow step writes the pace', explanation: 'Elementary steps carry their own laws: the tollbooth is bimolecular in NOCl₂ and NO, so its rate is set by those two censuses — but the law is not yet testable.', formula: '\\text{rate} = k_2\\,[\\text{NOCl}_2]\\,[\\text{NO}]' },
      { label: 'Flag the illegal species', explanation: 'NOCl₂ is an intermediate — born in step 1, spent in step 2, never weighed by any instrument. The law must be rebuilt without it before it can face the data.', formula: '\\text{eliminate } [\\text{NOCl}_2] \\text{ in favour of } [\\text{NO}] \\text{ and } [\\text{Cl}_2]' },
      { label: 'Balance the fast pair (pre-equilibrium)', explanation: 'Step 1 runs briskly in both directions, so its two rates stay matched: forward formation of the intermediate equals reverse destruction, and the balance prices NOCl₂ directly.', formula: 'k_1[\\text{NO}][\\text{Cl}_2] = k_{-1}[\\text{NOCl}_2] \\quad\\Longrightarrow\\quad [\\text{NOCl}_2] = \\frac{k_1}{k_{-1}}[\\text{NO}][\\text{Cl}_2]' },
      { label: 'Substitute and absorb', explanation: 'Replace the intermediate in the slow step’s law and fold the three step constants into one experimental constant k — the mechanism’s prediction is now fully in weighed species.', formula: '\\text{rate} = k_2\\,\\frac{k_1}{k_{-1}}[\\text{NO}][\\text{Cl}_2]\\,[\\text{NO}] = \\frac{k_2 k_1}{k_{-1}}[\\text{NO}]^2[\\text{Cl}_2] = k[\\text{NO}]^2[\\text{Cl}_2]' },
    ], result: 'rate = (k₂k₁/k₋₁)[NO]²[Cl₂] = k[NO]²[Cl₂] — second order in NO, first in Cl₂, third overall; exactly the law the initial-rate census measured at k = 3.0 mol⁻²L²s⁻¹' },
    { kind: 'para', text: 'The assembled law is rate = (k₂k₁/k₋₁)[NO]²[Cl₂], and with the three step constants folded into one experimental constant k it reads rate = k[NO]²[Cl₂] — precisely the form the initial-rate census measured in seat 6.1, down to the third overall order. That agreement is the whole point of mechanism work: the measured law was a photograph of the tollbooth all along, and the mechanism develops it. Note where the square in [NO]² comes from, because it is not borrowed from the coefficient 2 in the overall equation — one NO rides inside the intermediate NOCl₂ and a second NO attacks it in the slow step, two monoxide appearances in two different places in the ledger. Had the census measured a different law — first order in NO, say — this mechanism would be falsified on sight. The exercise set below reruns the construction on the fluorine register, where the same treatment lands a HALF order in F₂, the signature of a fast dissociation equilibrium F₂ ⇌ 2F standing behind a slow radical step.' },
    { kind: 'para', text: 'When does the strong claim earn its keep, and when must the plain steady state be used instead? The test is in the mechanism’s own speeds. Pre-equilibrium is legitimate when one step visibly runs fast both ways — the reversible arrows are the tell — and the slow step then draws on a pool already at balance. The plain balance is the honest default when no such fast pair exists: the chain registers are the standing example, since radical formation is slow and radical consumption is fast, a one-way traffic that never equilibrates. OpenStax’s check-your-learning register shows how far the strong claim reaches: for F₂ ⇌ 2F (fast) feeding a slow fluorine-atom step, the balance prices the atom census as proportional to the square root of [F₂], and the slow step’s rate inherits the half order — the same square-root fingerprint the chain registers earn by a wholly different route. Same algebra, different physics; the discipline is to write down the assumption you are actually making.' },
    { kind: 'callout', tone: 'warn', title: 'Two traps in the pre-equilibrium walk', text: 'Trap one: leaving the intermediate in the law. A submitted answer of rate = k₂[NOCl₂][NO] is untestable as written — the examiner reads it as an unfinished derivation, because NOCl₂ has no measurable census; the derivation is not done until the substitution is. Trap two: invoking pre-equilibrium for steps that are not fast and reversible. The strong claim borrows an equilibrium balance from step 1; if step 1 is actually slow, or effectively one-way, the borrowed balance is fiction and the plain steady-state line must be written instead. A third, quieter slip: reading the k₁/k₋₁ ratio as the equilibrium constant of the OVERALL reaction — it belongs to step 1 alone, and it changes with temperature in its own right, one reason a mechanism’s predicted law can swap registers across a thermal wall like the 225 °C register above.' },
    { kind: 'heading', text: 'The Hydrogen Peroxide Walk: an Intermediate Returns' },
    { kind: 'para', text: 'The second worked register is NCERT’s own, and it returns to the iodide-catalysed decomposition that this chapter’s first lesson used to introduce the tollbooth. Hydrogen peroxide decomposes in alkaline iodide solution by two elementary steps: the slow collision H₂O₂ + I⁻ → H₂O + IO⁻, then the fast cleanup H₂O₂ + IO⁻ → H₂O + I⁻ + O₂. The overall equation is 2H₂O₂ → 2H₂O + O₂ — both iodine species cancel out of it, one as intermediate and one as catalyst. The slow step is bimolecular in H₂O₂ and I⁻, so the tollbooth predicts rate = k[H₂O₂][I⁻], first order in each, second overall — the law NCERT quotes for this register. The figure walks it station by station: the peroxide pays the toll, the hypohalite IO⁻ hovers as the intermediate, the fast step spends it on a second peroxide, and the iodide re-emerges untouched at the far end of the walk, ready to collect another toll.' },
    { kind: 'para', text: 'Run the steady-state ledger on IO⁻ explicitly, because this register shows the machine at its cleanest. Formation: the slow step makes hypohalite at rate k₁[H₂O₂][I⁻]. Consumption: the fast step spends it at rate k₂[H₂O₂][IO⁻]. The balance, formation − consumption ≈ 0, solves to $[\\text{IO}^-] = (k_1/k_2)[\\text{I}^-]$ — small, because the slow constant k₁ is much the smaller of the two, and tracking the iodide census. Substitute into the fast step, which sets the oxygen pace: rate = k₂[H₂O₂][IO⁻] = k₂[H₂O₂](k₁/k₂)[I⁻] = k₁[H₂O₂][I⁻]. The intermediate cancels; the slow-step constant survives as the measured k; and the predicted law is exactly the one quoted above. The iodide’s return is the deep fact of the walk: every IO⁻ spent hands its iodine back, so I⁻ enters the ledger unchanged and exits unchanged — the definition of a catalyst, which the chapter’s closing lesson takes up in full.' },
    { kind: 'figure', caption: 'the hydrogen peroxide walk: the slow tollbooth H₂O₂ + I⁻ → H₂O + IO⁻, the IO⁻ pool hovering low, the fast cleanup spending it, and the iodide returning unchanged along the dashed loop — a catalyst’s round trip through the ledger.', svg: fphysF(680, 330, 'Hydrogen peroxide and iodide walk with slow tollbooth, hovering hypohalite intermediate chip, fast return step and dashed green catalyst return loop', [
      pfTxt(340, 24, 'the hydrogen peroxide walk — an intermediate made, spent, and a catalyst returned', 15, fpF.ink, 'middle', '700'),
      pfBox(30, 64, 200, 62, fpF.white, fpF.teal),
      pfTxt(130, 86, 'slow tollbooth', 12.5, fpF.tealInk, 'middle', '700'),
      pfTxt(130, 108, 'H₂O₂ + I⁻ → H₂O + IO⁻', 12, fpF.ink, 'middle', '700'),
      pfArrow(232, 95, 268, 95, fpF.ink, 2),
      pfBox(270, 72, 140, 46, fpF.panel2, fpF.orange, 6),
      pfTxt(340, 92, 'IO⁻ hovers', 12, fpF.orange, 'middle', '700'),
      pfTxt(340, 110, 'low · near-stationary', 10.5, fpF.ink, 'middle'),
      pfArrow(412, 95, 448, 95, fpF.ink, 2),
      pfBox(450, 64, 200, 62, fpF.white, fpF.amber),
      pfTxt(550, 86, 'fast return step', 12.5, fpF.amber, 'middle', '700'),
      pfTxt(550, 108, 'H₂O₂ + IO⁻ → H₂O + I⁻ + O₂', 11.5, fpF.ink, 'middle', '700'),
      pfArrow(550, 128, 550, 178, fpF.green, 2, '6 4'),
      pfArrow(550, 178, 140, 178, fpF.green, 2, '6 4'),
      pfArrow(140, 178, 120, 132, fpF.green, 2, '6 4'),
      pfTxt(345, 196, 'I⁻ returns unchanged — the catalyst steps out of the ledger intact', 12, fpF.green, 'middle', '700'),
      pfBox(40, 216, 600, 56, fpF.panel, fpF.teal, 6),
      pfTxt(340, 238, 'SSA balance: k₁[H₂O₂][I⁻] − k₂[H₂O₂][IO⁻] ≈ 0 → [IO⁻] = (k₁/k₂)[I⁻]', 12.5, fpF.ink, 'middle'),
      pfTxt(340, 260, 'substitute into the fast step: rate = k₂[H₂O₂][IO⁻] = k[H₂O₂][I⁻] — first order in each', 12.5, fpF.tealInk, 'middle', '700'),
      pfBox(40, 284, 600, 36, fpF.white, fpF.sep, 6),
      pfTxt(340, 306, 'the intermediate never reaches the overall equation or the rate law — it is made and spent inside the ledger', 12, fpF.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the walk a second time for what it says about constants, because the ledger records more than the law. The intermediate’s solved census, (k₁/k₂)[I⁻], is a ratio of the slow constant to the fast one: the smaller the slow constant, the emptier the hovering pool — the approximation’s self-consistency lives inside its own algebra. The predicted rate, k₁[H₂O₂][I⁻], carries the slow step’s constant, so the measured k of this reaction is not a new constant at all but the tollbooth’s own, promoted to the overall register. And the pace of the visible product, oxygen, is half the pace of the ledger line: two peroxides die per oxygen born, so the stoichiometric averaging of seat 6.1 still applies — rate of reaction = ½ the oxygen formation pace, the treaty surviving inside the mechanism. Small checks like these are how a derived law is audited before it is trusted: the units, the stoichiometric treaty, and the constant’s provenance all have to agree, or the ledger has been misfiled somewhere.' },
    { kind: 'callout', tone: 'exam', title: 'The three-line steady-state write-up earns the marks', text: 'Examiners award the STRUCTURE of the approximation, not just the answer. Line one: name the intermediate and say what makes it and what spends it — formation and consumption rates written separately. Line two: set formation − consumption ≈ 0 and solve for the intermediate’s census in weighed species. Line three: substitute into the slow step’s rate and absorb constants. Skipping line two and simply asserting the law costs method marks; skipping the identification of the intermediate costs more, because everything downstream depends on it. Then audit: the predicted law’s orders should match the tollbooth’s molecularity, the surviving constant should be the slow step’s, and the intermediate should appear nowhere in the final line. The same three lines solve the peroxide register, the pre-equilibrium register, and — with one extra balance per carrier — the chain registers; learn them once and the whole lesson becomes one template applied three times.' },
    { kind: 'heading', text: 'Chain Reactions: the H₂ + Br₂ Cycle' },
    { kind: 'para', text: 'Some reactions refuse every tidy register above. Hydrogen and bromine combine smoothly — H₂ + Br₂ → 2HBr — yet the measured rate law carries the square root of the bromine census on top and an inhibition term underneath, a shape no single slow step could produce. The reaction runs as a CHAIN: a small stock of reactive intermediates, here the free radicals Br· and H·, is created once and then relays the reaction forward, each carrier consumed in one step only to be regenerated in the next. One costly initiation event therefore underwrites many cheap turnover cycles — the dominoes in the figure below, one flick toppling a whole branching run. Chain carriers are intermediates of the purest kind: censuses too small to weigh and lifetimes too short to watch, which is why the steady-state approximation is the only accounting method light enough for them. The station census below classifies every step of the relay by the job it does to the radical ledger.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-6-6-chain.webp', alt: 'Dominoes toppling in a branching line across a plain surface, one row splitting into several outward paths — a metaphor for a chain reaction where a few initiation events drive many propagation turns', caption: 'the chain register drawn in dominoes: one flick of initiation underwrites a long branching run of propagation turns — the relay that lets a rare event drive a vast conversion, until termination or inhibition brings the line to rest.' },
    { kind: 'para', text: 'Walk the stations in order, because each class has its own job in the ledger. INITIATION: heat breaks the Br–Br bond, Br₂ → 2Br·, paying the bond-energy bill once and opening the radical pool. PROPAGATION is the relay itself, two steps locked in a cycle: Br· + H₂ → HBr + H· (slow, endothermic — the carrier must climb to reach the hydrogen bond) hands the baton from bromine to hydrogen, and H· + Br₂ → HBr + Br· (fast, exothermic) makes the second HBr and returns the baton. Each full turn produces two HBr and regenerates the starting carrier. INHIBITION is the product’s sabotage: H· + HBr → H₂ + Br· hands the baton BACKWARD, consuming a formed HBr and undoing a turn of the relay. TERMINATION: two carriers meet, 2Br· + M → Br₂ + M — a termolecular event, rare within the 1/1000 census, where the third body M absorbs the bond energy that a two-body recombination could not shed. Four classes, four jobs; the figure draws the whole cycle.' },
    { kind: 'table', caption: 'the H₂ + Br₂ chain station census — every elementary step classified by the job it does to the radical ledger', head: ['station class', 'elementary step', 'molecularity', 'job in the ledger'], rows: [
      ['initiation', 'Br₂ → 2Br·', 'unimolecular homolysis, heat-assisted', 'opens the radical pool — pays the bond-energy bill once'],
      ['propagation a', 'Br· + H₂ → HBr + H·', 'bimolecular', 'makes product, hands the baton from Br· to H· (slow, endothermic)'],
      ['propagation b', 'H· + Br₂ → HBr + Br·', 'bimolecular', 'makes product, returns the baton to Br· (fast, exothermic)'],
      ['inhibition', 'H· + HBr → H₂ + Br·', 'bimolecular', 'eats product, undoes one turn — the poison term 1 + k′[HBr]/[Br₂]'],
      ['termination', '2Br· + M → Br₂ + M', 'termolecular (the rare 1/1000 census)', 'closes two carriers into one bond — sets the carrier pool at the square root of [Br₂]'],
    ] },
    { kind: 'figure', caption: 'the H₂ + Br₂ chain cycle: initiation opens the radical pool, the two propagation legs circle Br· → H· → Br· making two HBr per turn, inhibition hands the baton backward through the product, and termination closes two carriers — the four station classes of the ledger.', svg: fphysF(680, 400, 'Hydrogen bromine chain cycle with bromine and hydrogen carrier pools, two propagation arrows, initiation, termination and inhibition station boxes', [
      pfTxt(340, 24, 'the H₂ + Br₂ chain cycle — the four station classes of the radical relay', 15, fpF.ink, 'middle', '700'),
      pfTxt(340, 44, 'two propagation legs circle between the carriers; the other two stations open and close the pool', 12, fpF.tealInk, 'middle'),
      pfBox(30, 70, 180, 56, fpF.panel, fpF.amber, 6),
      pfTxt(120, 90, 'initiation', 12.5, fpF.amber, 'middle', '700'),
      pfTxt(120, 110, 'Br₂ → 2Br·', 12.5, fpF.ink, 'middle', '700'),
      pfArrow(110, 128, 165, 206, fpF.amber, 2),
      pfBox(470, 70, 180, 56, fpF.white, fpF.red, 6),
      pfTxt(560, 90, 'termination', 12.5, fpF.red, 'middle', '700'),
      pfTxt(560, 110, '2Br· + M → Br₂ + M', 12, fpF.ink, 'middle', '700'),
      pfArrow(215, 210, 465, 100, fpF.red, 2, '6 4'),
      pfCircle(190, 240, 36, fpF.panel, fpF.tealInk, 2),
      pfTxt(190, 236, 'Br·', 16, fpF.tealInk, 'middle', '700'),
      pfTxt(190, 256, 'the bromine carrier', 10.5, fpF.ink, 'middle'),
      pfCircle(490, 240, 36, fpF.panel2, fpF.orange, 2),
      pfTxt(490, 236, 'H·', 16, fpF.orange, 'middle', '700'),
      pfTxt(490, 256, 'the hydrogen carrier', 10.5, fpF.ink, 'middle'),
      pfTxt(340, 180, 'slow — endothermic, the baton crosses', 11, fpF.amber, 'middle'),
      pfTxt(340, 196, 'propagation a · Br· + H₂ → HBr + H·', 12.5, fpF.tealInk, 'middle', '700'),
      pfArrow(232, 214, 448, 214, fpF.teal, 2.4),
      pfBox(312, 224, 56, 20, fpF.white, fpF.mid, 4),
      pfTxt(340, 238, '2 HBr / turn', 10.5, fpF.ink, 'middle', '700'),
      pfArrow(448, 270, 232, 270, fpF.teal, 2.4),
      pfTxt(340, 290, 'propagation b · H· + Br₂ → HBr + Br·', 12.5, fpF.tealInk, 'middle', '700'),
      pfTxt(340, 306, 'fast — exothermic, the baton returns', 11, fpF.amber, 'middle'),
      pfBox(470, 330, 180, 56, fpF.panel2, fpF.orange, 6),
      pfTxt(560, 350, 'inhibition', 12.5, fpF.orange, 'middle', '700'),
      pfTxt(560, 370, 'H· + HBr → H₂ + Br·', 12, fpF.ink, 'middle', '700'),
      pfArrow(515, 272, 545, 326, fpF.orange, 2, '6 4'),
      pfBox(30, 330, 420, 56, fpF.panel, fpF.teal, 6),
      pfTxt(240, 350, 'each full turn makes two HBr and returns the starting carrier —', 12, fpF.ink, 'middle'),
      pfTxt(240, 368, 'one initiation can underwrite a very long relay', 12, fpF.tealInk, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'The cycle’s economics explain the chain’s power. Initiation is expensive and rare; propagation is cheap and fast; so the ratio of turnovers to initiations — the CHAIN LENGTH — can be enormous, thousands of product molecules per radical created in the photochemical cousins of this register. Two structural facts matter for the algebra to come. First, the propagation loop is closed: whatever consumes a Br· returns one through the H· leg, so the carrier pools persist — the system has genuine inventories whose rates of change can be balanced, which is precisely what a steady-state ledger needs. Second, termination is the only true drain on the bromine carrier, and it is second order in that carrier: two Br· must find each other before the third body can carry off the energy. A second-order drain balanced against a first-order source forces a square-root law on the pool — the mathematical seed of the half order in Br₂ that the measured HBr law displays. The next section cashes exactly that seed.' },
    { kind: 'heading', text: 'The Christiansen Law and the Honest Limits' },
    { kind: 'para', text: 'Christian Christiansen priced the full ledger in the 1920s, and the derivation is the steady-state machine run on two inventories at once. Apply the balance to Br·: initiation feeds the pool in proportion to [Br₂], termination drains it as the square of the carrier census, so $[\\text{Br}\\cdot] \\propto [\\text{Br}_2]^{1/2}$ — the square root of the bromine census, exactly as the last paragraph promised. Apply the balance to H·: the hydrogen carrier is made in propagation a and spent in two competing ways, propagation b against Br₂ and inhibition against HBr. The competition ratio k′[HBr]/[Br₂] measures how often the product steals the baton before bromine can hand it on. Assemble the two balances and the law lands in its canonical form, $r_{\\text{HBr}} = k[\\text{H}_2][\\text{Br}_2]^{1/2}\\big/\\left(1 + k′[\\text{HBr}]/[\\text{Br}_2]\\right)$ — the half order sitting on top, the product’s poison term sitting underneath, and the hydrogen census entering cleanly as the first power it always deserved.' },
    { kind: 'para', text: 'The denominator is the law’s most instructive line, and it deserves its own reading. Early in the run, while the product census [HBr] is still tiny, the fraction k′[HBr]/[Br₂] is negligible, the denominator is essentially 1, and the rate collapses to the clean chain form — proportional to [H₂] and to the square root of [Br₂]. As HBr piles up, the fraction grows, the denominator swells, and the rate sags below the clean form: the product is now capturing H· carriers faster than bromine can claim them, sending the relay backward one turn at a time. This is product poisoning, and it is testable: the law predicts that deliberately adding HBr to a fresh mixture slows the run, while adding Br₂ speeds it — both confirmed in the classic experiments on this register. The inhibition term is not a polite correction; it is a competition written in algebra between the reaction’s forward drive and its own product’s drag on the relay.' },
    { kind: 'example', title: 'Why the square root appears: the termination census prices the carrier pool', steps: [
      'Name the drain: the only true exit from the Br· pool is termination, 2Br· + M → Br₂ + M, second order in the carrier — two radicals must find each other, and the third body M absorbs the bond energy. Its rate is kₜ[Br·]², with M folded into the constant.',
      'Name the source: initiation, Br₂ → 2Br·, feeds the pool in proportion to the bromine census — call the inflow kᵢ[Br₂], first order in Br₂.',
      'Apply the steady-state balance to the pool: inflow − outflow ≈ 0, so kᵢ[Br₂] ≈ kₜ[Br·]².',
      'Solve: [Br·] ≈ √(kᵢ[Br₂]/kₜ) — the carrier pool scales as the SQUARE ROOT of [Br₂]. Every propagation rate that draws on Br· inherits that square root, and so does the pace of HBr formation.',
      'Watch the competition for H·: propagation b (H· + Br₂) and inhibition (H· + HBr) fight over the same carrier, and their fight ratio k′[HBr]/[Br₂] lands in the denominator — the Christiansen form, poison term attached.',
    ], answer: '[Br·] scales as the square root of [Br₂] because a first-order source balances a second-order drain — and the fight for H· lands 1 + k′[HBr]/[Br₂] underneath the rate law' },
    { kind: 'para', text: 'Close the lesson by auditing the instrument itself, because the steady-state approximation is a loan and loans have terms. Its three failure zones were named above — the induction period, branching explosions, visibly accumulating intermediates — and the chain register stresses every one. In the hydrogen-oxygen mixture, a second carrier (the OH· radical) BRANCHES the relay, one radical making two, and the carrier pool grows faster than any steady ledger can price: the result is the famous explosion limits, kinetics running off the steady-state map entirely. Even in the polite HBr register the approximation buys its square root by ignoring the induction period, so the law describes the run after the carriers are stocked, not the ignition itself. None of this disqualifies the machine; it marks its jurisdiction. The habit to keep: whenever a mechanism hands you an intermediate, ask what makes it, what spends it, and whether the two are plausibly matched — then let the ledger, not the habit, decide.' },
    { kind: 'callout', tone: 'historical', title: 'Bodenstein, Christiansen and the chain pioneers', text: 'The steady-state idea entered kinetics through Max Bodenstein’s studies of the hydrogen-chlorine photochemical register around 1913, where the reaction’s strange behavior — a single absorbed photon able to drive many product molecules — forced chemists to invent the notion of a self-propagating relay. Christian Christiansen worked out the hydrogen-bromine register’s rate law in the early 1920s, and the algebra of this lesson is essentially his. The mature theory of chain reactions — branching chains, chain lengths, the kinetics of explosions — was built by Nikolai Semyonov and Cyril Hinshelwood, whose shared Nobel Prize in Chemistry in 1956 recognized that a relay of unweighable radicals could be made to surrender its books to algebra. Chain kinetics went on to explain polymerization, combustion, and atmospheric ozone loss; every one of those registers is priced with the approximation this lesson walks. The radicals stayed invisible; the ledgers did not.' },
    { kind: 'para', text: 'Seal the lesson with the two-way street it has walked. One way: given a mechanism, the steady-state ledger computes the rate law — pre-equilibrium priced NOCl₂ to land rate = k[NO]²[Cl₂], the peroxide walk eliminated IO⁻ to land rate = k[H₂O₂][I⁻], and the chain census assembled the Christiansen form with its square root and its poison term. The other way: given a measured law, the mechanism is inferred backwards — the square root of [Br₂] is a termination step announcing itself, a zero-order CO is a tollbooth that never admits it, a half order is a fast dissociation equilibrium standing behind a slow step. Orders are the mechanism’s fingerprints, and the steady-state approximation is the decoder ring that lifts them. The chapter’s next lesson adds a new actor — the catalyst, a species that rebuilds the mechanism itself to lower the activation toll — and the steady-state ledger will be waiting for it, because every catalytic cycle is a chain of a gentler kind.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'The steady-state approximation asserts, for a reactive intermediate I —',
        options: ['d[I]/dt ≈ 0: the intermediate forms about as fast as it is consumed, so its census hovers low and near-stationary', '[I] is exactly zero at every instant — intermediates are bookkeeping fictions', '[I] is at full thermodynamic equilibrium with the reactants in every mechanism', 'd[I]/dt > 0 throughout: intermediates accumulate steadily until the run ends'],
        answer: 0,
        explain: 'The SSA is a rate BALANCE: the intermediate is made about as fast as it is spent (option A), which is why its census stays too low to weigh while remaining nonzero. Option B overstates the claim — small is not zero, and the ledger explicitly tracks a small hovering pool. Option C is the stronger pre-equilibrium claim, valid only when a step visibly runs fast in both directions, not a general assertion. Option D contradicts observation: intermediates that accumulated steadily would be weighable, and they are not.' },
      { q: 'For the pre-equilibrium mechanism NO + Cl₂ ⇌ NOCl₂ (fast) then NOCl₂ + NO → 2NOCl (slow), the treatment of this lesson predicts —',
        options: ['rate = k[NO][Cl₂] — first order in each reactant', 'rate = (k₂k₁/k₋₁)[NO]²[Cl₂] — the intermediate priced from the fast pair and substituted away', 'rate = k₂[NOCl₂][NO] with [NOCl₂] quoted as a measured census', 'rate = k[NO]²[Cl₂]² — the coefficients copied straight into the exponents'],
        answer: 1,
        explain: 'The slow step writes rate = k₂[NOCl₂][NO]; the fast reversible pair balances k₁[NO][Cl₂] = k₋₁[NOCl₂]; substituting and absorbing the constants gives option B, which equals k[NO]²[Cl₂] — third order overall, matching seat 6.1’s measured register at k = 3.0 mol⁻²L²s⁻¹. Option A drops the second NO that attacks the intermediate. Option C leaves an unweighable species in the law — an unfinished derivation. Option D is the stoichiometry trap: coefficients are not exponents.' },
      { q: 'In the H₂ + Br₂ chain, the step H· + HBr → H₂ + Br· belongs to which station class, and what does it do to the relay?',
        options: ['initiation — it creates the first radical of the run', 'propagation — it forms net product and regenerates a carrier', 'termination — it destroys two carriers at once', 'inhibition — it consumes the product HBr and hands the baton backward, undoing a turn'],
        answer: 3,
        explain: 'The step eats a formed HBr molecule, regenerates Br· and undoes one propagation turn — the definition of inhibition (option D), and the physical source of the poison term 1 + k′[HBr]/[Br₂] in the Christiansen law. Option A is wrong because initiation is Br₂ → 2Br·, the pool-opening step. Option B is the trap: a carrier IS regenerated, but product is destroyed, so the step is not net-propagating. Option C misreads the class — termination pairs two carriers, here only one H· appears.' },
      { q: 'For NO₂ + CO → NO + CO₂ the measured law is rate = k[NO₂]² below 225 °C and rate = k[NO₂][CO] above it. What does the swap demonstrate?',
        options: ['the balanced equation changed at the wall', 'the mechanism in force changed at the wall — the two-step NO₃ route and the single bimolecular collision trade dominance', 'the rate constant k is independent of temperature', 'the orders must always equal the stoichiometric coefficients'],
        answer: 1,
        explain: 'Below the wall the slow step is NO₂ + NO₂ → NO₃ + NO (the intermediate NO₃ then reacts fast with CO), giving second order in NO₂ and zero in CO; above it one elementary collision NO₂ + CO runs directly, giving first order in each — option B, a mechanism change with the equation untouched. Option A is false: the overall equation never moved. Option C is backwards from Arrhenius — k always varies with temperature. Option D is the standing trap this register exists to refute: the orders here actively disagree with the coefficients.' },
      { q: 'The Christiansen law for the hydrogen-bromine register reads r = k[H₂]·√[Br₂]/(1 + k′[HBr]/[Br₂]). What does it predict when product HBr is deliberately added to a fresh mixture?',
        options: ['the rate rises — extra HBr feeds the propagation legs', 'the rate is unchanged — product never appears in a rate law', 'the rate falls — the denominator grows as k′[HBr]/[Br₂] rises, the inhibition term poisoning the chain', 'the stoichiometry of the reaction changes because HBr now appears on the reactant side'],
        answer: 2,
        explain: 'The denominator carries the product’s poison: added HBr raises k′[HBr]/[Br₂], the denominator swells, and the rate sags below the clean chain form (option C) — the classic confirmation of product inhibition in this register. Option A mistakes inhibition for fuel: HBr intercepts H· carriers, it does not feed them. Option B is the habit this lesson breaks — product CAN appear in a rate law, through the inhibition census. Option D confuses kinetics with stoichiometry: the balanced equation is untouched by adding product.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'The iodide-catalysed decomposition of hydrogen peroxide runs by two elementary steps: H₂O₂ + I⁻ → H₂O + IO⁻ (slow) and H₂O₂ + IO⁻ → H₂O + I⁻ + O₂ (fast). (a) Write the overall equation. (b) Name the intermediate and the catalyst. (c) Give the molecularity of each step. (d) State the rate law and explain why IO⁻ never appears in it.',
          solution: ['Add the steps and cancel what appears on both sides: IO⁻ cancels and I⁻ cancels, leaving 2H₂O₂ → 2H₂O + O₂ as the overall equation — both iodine species absent, as the census demands.', 'IO⁻ is made in step 1 and spent in step 2 without surviving to the end: it is the intermediate. I⁻ enters step 1 and re-emerges unchanged from step 2: it is the catalyst.', 'Molecularity: step 1 is bimolecular (H₂O₂ and I⁻ collide); step 2 is bimolecular (H₂O₂ and IO⁻ collide) — no termolecular line anywhere in this register.', 'The slow step is the tollbooth: rate = k[H₂O₂][I⁻] — first order in each, second order overall, the tollbooth’s own census promoted to the whole reaction.', 'IO⁻ never appears because it never accumulates: the fast second step drains it almost as soon as the first makes it — its census is the steady state’s near-stationary line, not a reactant’s.'],
          answer: 'overall: 2H₂O₂ → 2H₂O + O₂; intermediate IO⁻; catalyst I⁻; both steps bimolecular; rate = k[H₂O₂][I⁻] — IO⁻ is made and spent inside the ledger, never weighed' },
        { q: 'Termolecular elementary steps are measured to run at less than 1/1000 the probability of bimolecular events. Classify each proposed step by molecularity, write the rate law it would carry, and say which you would expect to meet in a real mechanism: (i) N₂O₅ → NO₂ + NO₃; (ii) NO + Cl₂ → NOCl₂; (iii) 2NO + O₂ → 2NO₂.',
          solution: ['Step (i) is one species falling apart on its own: unimolecular, carrying rate = k[N₂O₅] — first order.', 'Step (ii) is a two-body collision: bimolecular, carrying rate = k[NO][Cl₂] — second order overall.', 'Step (iii) demands three bodies in one encounter: termolecular, carrying rate = k[NO]²[O₂] — third order.', 'The rarity is geometric: three molecules must arrive at one point within one collision lifetime with the right energy and orientation — less than one chance in a thousand against any two-body encounter, before orientation is even counted.', 'Verdict: (i) and (ii) are routine mechanism lines met constantly in the registers of this chapter; (iii) appears only under pressure or on surfaces — the 2NO + O₂ register is the canonical survivor — and a mechanism proposing termolecular steps casually should be suspected on sight.'],
          answer: '(i) unimolecular, k[N₂O₅]; (ii) bimolecular, k[NO][Cl₂]; (iii) termolecular, k[NO]²[O₂] — legal but rarer than 1/1000 of bimolecular events, so suspect it first' },
      ] },
      { level: 'L3', questions: [
        { q: 'OpenStax Example 12.14 prices a mechanism for 2NO + Cl₂ → 2NOCl: step 1 (fast, reversible) NO + Cl₂ ⇌ NOCl₂ with forward constant k₁ and reverse constant k₋₁; step 2 (slow) NOCl₂ + NO → 2NOCl with constant k₂. Carry the pre-equilibrium treatment through, eliminate the intermediate, and confirm the assembled law against the measured register rate = k[NO]²[Cl₂] with k = 3.0 mol⁻²L²s⁻¹.',
          solution: ['The slow step is the pace-setter: rate = k₂[NOCl₂][NO] — but NOCl₂ is an intermediate, unweighable, so the law is not yet legal to quote.', 'Pre-equilibrium: step 1 runs fast both ways, so its two rates stay balanced — k₁[NO][Cl₂] = k₋₁[NOCl₂].', 'Solve the balance: [NOCl₂] = (k₁/k₋₁)[NO][Cl₂] — the fast pair lends the intermediate a census in weighed species.', 'Substitute into the slow step: rate = k₂ × (k₁/k₋₁)[NO][Cl₂] × [NO] = (k₂k₁/k₋₁)[NO]²[Cl₂].', 'Absorb k₂k₁/k₋₁ into one experimental constant: rate = k[NO]²[Cl₂] — second order in NO, first in Cl₂, third overall.', 'Cross-check: the initial-rate census measured exactly this form at k = 3.0 mol⁻²L²s⁻¹ — mechanism and measurement agree on the law, the orders and the overall order all at once.'],
          answer: 'rate = (k₂k₁/k₋₁)[NO]²[Cl₂] = k[NO]²[Cl₂] — third order overall, matching the measured register at k = 3.0 mol⁻²L²s⁻¹',
          figures: [{ caption: 'the pre-equilibrium construction: the mechanism strip, the fast-pair balance pricing NOCl₂, the slow step writing the pace, and the substitution landing rate = (k₂k₁/k₋₁)[NO]²[Cl₂] against the measured register.', svg: fphysF(640, 330, 'Pre-equilibrium construction walk from mechanism strip through fast pair balance to the substituted rate law verdict', [
            pfTxt(320, 24, 'the pre-equilibrium construction — eliminating NOCl₂', 15, fpF.ink, 'middle', '700'),
            pfBox(30, 50, 580, 56, fpF.panel, fpF.sep, 6),
            pfTxt(320, 72, 'mechanism: NO + Cl₂ ⇌ NOCl₂ (fast · k₁ forward, k₋₁ reverse)', 12.5, fpF.ink, 'middle', '700'),
            pfTxt(320, 92, 'NOCl₂ + NO → 2NOCl (slow · k₂) — overall: 2NO + Cl₂ → 2NOCl', 12.5, fpF.ink, 'middle'),
            pfBox(30, 116, 580, 40, fpF.white, fpF.teal, 6),
            pfTxt(320, 140, 'balance the fast pair: k₁[NO][Cl₂] = k₋₁[NOCl₂] → [NOCl₂] = (k₁/k₋₁)[NO][Cl₂]', 12, fpF.ink, 'middle'),
            pfBox(30, 164, 580, 40, fpF.white, fpF.teal, 6),
            pfTxt(320, 188, 'slow step writes the pace: rate = k₂[NOCl₂][NO]', 12, fpF.ink, 'middle'),
            pfBox(30, 212, 580, 46, fpF.white, fpF.teal, 6),
            pfTxt(320, 232, 'substitute: rate = k₂(k₁/k₋₁)[NO][Cl₂][NO]', 12, fpF.ink, 'middle'),
            pfTxt(320, 250, 'absorb k₂k₁/k₋₁ into one constant k', 12, fpF.tealInk, 'middle'),
            pfBox(30, 268, 580, 36, fpF.panel, fpF.teal, 6),
            pfTxt(320, 290, 'rate = (k₂k₁/k₋₁)[NO]²[Cl₂] = k[NO]²[Cl₂] — the law the census measured', 13, fpF.ink, 'middle', '700'),
            pfTxt(320, 318, 'the intermediate is eliminated, not ignored — the fast pair lends it a census', 12, fpF.tealInk, 'middle'),
          ]) }] },
        { q: 'Apply the steady-state approximation directly to the hydrogen peroxide register: write the SSA balance for the IO⁻ intermediate, solve it for [IO⁻], substitute into the fast step that sets the oxygen pace, and state the predicted law. Then explain in one line why the iodide emerges from the run untouched.',
          solution: ['Formation of IO⁻: the slow step makes it at rate k₁[H₂O₂][I⁻]. Consumption: the fast step spends it at rate k₂[H₂O₂][IO⁻].', 'Steady-state balance: d[IO⁻]/dt = k₁[H₂O₂][I⁻] − k₂[H₂O₂][IO⁻] ≈ 0 — the pool hovers near-stationary.', 'Solve the balance: [IO⁻] = (k₁/k₂)[I⁻] — small, because the slow constant k₁ is far the smaller of the two, and tracking the weighed iodide census.', 'Substitute into the fast step, which sets the oxygen pace: rate = k₂[H₂O₂][IO⁻] = k₂[H₂O₂](k₁/k₂)[I⁻] = k₁[H₂O₂][I⁻] — the intermediate cancels and the slow constant survives.', 'Verdict: rate = k[H₂O₂][I⁻], first order in each, second overall — and the iodide emerges untouched because every IO⁻ spent hands its iodine back in step 2, the catalyst’s signature.'],
          answer: 'rate = k[H₂O₂][I⁻] with k = k₁, the slow-step constant — IO⁻ solved from the balance, substituted, eliminated; I⁻ returns unchanged' },
      ] },
      { level: 'L5', questions: [
        { q: 'The hydrogen-bromine chain carries its relay through four station classes. Write one elementary step for each class, show why the termination census forces the Br· pool to scale as the square root of [Br₂], and assemble the Christiansen law $r_{\\text{HBr}} = \\frac{k[\\text{H}_2][\\text{Br}_2]^{1/2}}{1 + k′[\\text{HBr}]/[\\text{Br}_2]}$. Then state what the denominator does as product piles up.',
          solution: ['Stations: initiation Br₂ → 2Br· (heat breaks the bond and opens the pool); propagation Br· + H₂ → HBr + H· and H· + Br₂ → HBr + Br·; inhibition H· + HBr → H₂ + Br·; termination 2Br· + M → Br₂ + M.', 'Termination is the only true drain on the Br· pool, and it is second order in the carrier: rate of radical loss = kₜ[Br·]², with the third body M folded into the constant.', 'Steady state on Br·: initiation’s inflow balances termination’s outflow, kᵢ[Br₂] ≈ kₜ[Br·]², so [Br·] ≈ √(kᵢ[Br₂]/kₜ) — the pool scales as the square root of the bromine census, and every rate drawing on Br· inherits it.', 'The H· census is set by a competition: propagation b (H· + Br₂) and inhibition (H· + HBr) fight over the same carrier, and the fight ratio is k′[HBr]/[Br₂] — the product against the bromine.', 'Assemble the two balances: the formation pace of HBr carries [H₂] and the square root of [Br₂] on top, with the inhibition competition underneath — the Christiansen form quoted in the question.', 'As [HBr] piles up the denominator grows and the rate sags: the product poisons its own chain. Early in the run, when [HBr] is tiny, the denominator is essentially 1 and the clean chain form r ∝ [H₂]·√[Br₂] stands alone.'],
          answer: 'four stations as listed; [Br·] scales as the square root of [Br₂] because a first-order source balances a second-order drain; the denominator 1 + k′[HBr]/[Br₂] grows with product and slows the run — inhibition in algebra',
          figures: [{ caption: 'the chain-cycle walk: five boxed steps from initiation through the two propagation legs to inhibition and termination, one station class per box, with the chain-length note underneath.', svg: fphysF(640, 320, 'Chain cycle walk with five station class boxes from initiation through propagation to termination', [
            pfTxt(320, 24, 'the chain-cycle walk — following one radical through the station census', 15, fpF.ink, 'middle', '700'),
            pfBox(30, 50, 580, 40, fpF.panel, fpF.amber, 6),
            pfTxt(320, 74, 'step 1 · initiation: Br₂ → 2Br· — heat breaks Br–Br, the radical pool opens', 12, fpF.ink, 'middle'),
            pfArrow(320, 91, 320, 96, fpF.ink, 1.8),
            pfBox(30, 98, 580, 40, fpF.white, fpF.teal, 6),
            pfTxt(320, 122, 'step 2 · propagation a: Br· + H₂ → HBr + H· — one HBr out, the baton passes to H·', 12, fpF.ink, 'middle'),
            pfArrow(320, 139, 320, 144, fpF.ink, 1.8),
            pfBox(30, 146, 580, 40, fpF.white, fpF.teal, 6),
            pfTxt(320, 170, 'step 3 · propagation b: H· + Br₂ → HBr + Br· — second HBr out, Br· is back: the cycle can turn again', 12, fpF.ink, 'middle'),
            pfArrow(320, 187, 320, 192, fpF.ink, 1.8),
            pfBox(30, 194, 580, 40, fpF.panel2, fpF.orange, 6),
            pfTxt(320, 218, 'step 4 · inhibition: H· + HBr → H₂ + Br· — product intercepts H·, the relay runs one turn backward', 12, fpF.ink, 'middle'),
            pfArrow(320, 235, 320, 240, fpF.ink, 1.8),
            pfBox(30, 242, 580, 40, fpF.white, fpF.red, 6),
            pfTxt(320, 266, 'step 5 · termination: 2Br· + M → Br₂ + M — two carriers meet, the relay ends', 12, fpF.ink, 'middle'),
            pfTxt(320, 306, 'chain length = turns per initiation — initiation is rare, propagation turns are many', 12.5, fpF.tealInk, 'middle'),
          ]) }] },
        { q: 'Nitrogen dioxide and carbon monoxide exchange an oxygen: NO₂ + CO → NO + CO₂ runs at rate = k[NO₂]² below 225 °C and rate = k[NO₂][CO] above it. Write the mechanism in force on each side of the wall, name the intermediate in the low-temperature route, state which law you would measure at 200 °C and at 350 °C, and explain why the direct route needs the hotter register.',
          solution: ['Below the wall the mechanism is two steps: NO₂ + NO₂ → NO₃ + NO (slow, the tollbooth) and NO₃ + CO → NO₂ + CO₂ (fast). The intermediate NO₃ is made and spent between them, carrying the oxygen across.', 'The slow step is bimolecular in NO₂ alone: rate = k[NO₂]² — and CO, absent from the tollbooth, sits at zero order despite standing in the equation.', 'Above the wall the mechanism collapses to one elementary bimolecular collision, NO₂ + CO → NO + CO₂, so rate = k[NO₂][CO] — first order in each reactant.', 'At 200 °C you would measure rate = k[NO₂]²; at 350 °C, rate = k[NO₂][CO] — one reaction, two laws, because the route in force changes at the wall.', 'The direct route needs the hotter register because its activation barrier is the higher one: the Arrhenius lesson’s Boltzmann census climbs steeply with temperature, so heating pays the high-barrier route more than the low-barrier detour — past the wall its pace overtakes the NO₃ route, and the ledger is re-filed under a new mechanism.'],
          answer: 'below 225 °C: the NO₃ route, rate = k[NO₂]²; above: the direct collision, rate = k[NO₂][CO]; at 200 °C measure k[NO₂]², at 350 °C k[NO₂][CO] — heating hands dominance to the higher-barrier direct route' },
      ] },
    ] },
  ],
}
