import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 67 · algorithms ch.2 · seat 2.2 — part B: the exhibit-two   */
/*  SVG builder (DLD slate palette) + the middle third of the lesson  */
/*  blocks (the naive-witness exhibit priced, the sandwich theorem,   */
/*  the duality mirror, the property census, the abuse of notation).  */
/* ------------------------------------------------------------------ */

/* Body figure — the second exhibit drawn: 2n² + 3n + 1 against 4n²,
   the naive n₀ = 1 failing at n = 1 (6 > 4), the honest witness
   n₀ = 4 holding (45 ≤ 64), the band past the witness. */
function alg22ExhibitTwoSvg(): string {
  const x0 = 90, x1 = 880, yBase = 250, yTop = 70
  const nMax = 20, valMax = 1600
  const px = (n: number): number => x0 + (n / nMax) * (x1 - x0)
  const py = (v: number): number => yBase - (v / valMax) * (yBase - yTop)
  const path = (f: (n: number) => number, from: number, to: number): string => {
    let d = ''
    for (let n = from; n <= to; n += 0.5) {
      d += `${n === from ? 'M' : ' L'} ${px(n).toFixed(1)} ${py(f(n)).toFixed(1)}`
    }
    return d
  }
  const f = (n: number): number => 2 * n * n + 3 * n + 1
  const cg = (n: number): number => 4 * n * n
  let hold = ''
  for (let n = 4; n <= nMax; n += 0.5) {
    hold += `<rect x="${px(n)}" y="${py(cg(n))}" width="${px(n + 0.5) - px(n)}" height="${py(0) - py(cg(n))}" fill="#059669" opacity="0.08"/>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 330" role="img" aria-label="The second exhibit: the curve 2n squared plus 3n plus 1 drawn against the multiple 4n squared. At n equal to 1 the curve reads 6 and the multiple only 4 — the naive threshold n zero equals 1 fails, 6 greater than 4. The honest witness n zero equals 4 holds: the curve reads 45 and the multiple 64, and past the witness the curve stays under the multiple forever, the band shaded light." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE NAIVE WITNESS FAILS — 2n² + 3n + 1 = O(n²) priced honestly</text>
  <line x1="${x0}" y1="${yBase}" x2="${x1}" y2="${yBase}" stroke="#64748b" stroke-width="1.5"/>
  <line x1="${x0}" y1="${yBase}" x2="${x0}" y2="${yTop - 14}" stroke="#64748b" stroke-width="1.5"/>
  <text x="${x1 - 8}" y="${yBase + 22}" text-anchor="end" font-size="12" fill="#64748b">n</text>
  ${hold}
  <path d="${path(f, 1, nMax)}" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <path d="${path(cg, 0, nMax)}" fill="none" stroke="#059669" stroke-width="1.6" stroke-dasharray="6 4"/>
  <line x1="${px(4)}" y1="${yTop - 8}" x2="${px(4)}" y2="${yBase}" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="3 3"/>
  <text x="${px(4)}" y="${yTop - 14}" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">n₀ = 4 — the honest witness</text>
  <circle cx="${px(1)}" cy="${py(f(1))}" r="4.5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/>
  <text x="${px(1) + 12}" y="${py(f(1)) - 12}" text-anchor="start" font-size="11.5" font-weight="700" fill="#dc2626">n = 1: 6 &gt; 4 — the naive n₀ = 1 fails here</text>
  <circle cx="${px(4)}" cy="${py(f(4))}" r="4.5" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>
  <text x="${px(4) + 12}" y="${py(f(4)) + 4}" text-anchor="start" font-size="11.5" font-weight="700" fill="#059669">n = 4: 45 ≤ 64 — the witness holds</text>
  <text x="${px(13)}" y="${py(f(13)) + 22}" text-anchor="start" font-size="12.5" font-weight="700" fill="#2563eb">f(n) = 2n² + 3n + 1</text>
  <text x="${px(15)}" y="${py(cg(15)) - 12}" text-anchor="start" font-size="12.5" font-weight="700" fill="#059669">c·g = 4n², c = 4</text>
</svg>`
}

export const blocks22b: Block[] = [
  {
    kind: 'heading',
    text: 'The second exhibit: a naive witness, caught failing',
  },
  {
    kind: 'para',
    text: 'The first exhibit taught that constants are part of the proof; the second teaches that the *threshold* is part of the proof too, and it does so by being caught in the act. The claim is the classical one — $2n^2 + 3n + 1 = O(n^2)$ — and the tempting shortcut is to say "the leading term is $2n^2$, which is at most a constant times $n^2$, so done". The shortcut hides a decision: *which* constant, and *from where*. Price it honestly and the hiding stops.',
  },
  {
    kind: 'para',
    text: 'Try the lazy witness first: $c = 4$, $n_0 = 1$. The verification asks one question — does $2n^2 + 3n + 1 \\le 4n^2$ hold for **every** $n \\ge 1$? At $n = 1$ the claim reads $2 + 3 + 1 \\le 4$, that is, $6 \\le 4$ — **false**. The naive witness fails at the very first point it was supposed to cover: the riders $3n + 1$, exactly the terms the growth-class language promises to forgive, are still heavier than the gap between $2n^2$ and $4n^2$ when $n$ is small. The definition does not forgive early misbehaviour; it only promises that misbehaviour *ends*. So the honest repair: keep $c = 4$ and move the threshold to $n_0 = 4$, where the claim reads $2(16) + 12 + 1 = 45 \\le 64 = 4(16)$ — true — and the engine confirms the inequality holds for **every** $n \\ge 4$. The two dials do their work together: with this pair, the curve never again rises above the multiple; past the witness, the shaded band of the figure below is the claim.',
  },
  {
    kind: 'figure',
    caption: 'The second exhibit: 2n² + 3n + 1 against 4n². The naive n₀ = 1 fails at its first covered point — 6 > 4 — while the honest witness n₀ = 4 holds (45 ≤ 64) and the band past it is the claim, held forever.',
    svg: alg22ExhibitTwoSvg(),
  },
  {
    kind: 'para',
    text: 'Two morals, both banked. First: a growth-class claim is a *verifiable* claim — a sceptic may demand your constants and your threshold, and at every point past the threshold the inequality must hold, not merely at a few sampled points. Second: the riders are forgiven only *eventually*. Between $n = 1$ and $n = 4$ the curve rides above $\\tfrac{1}{4}$ of nothing and breaks through ceilings; the analysis does not deny this, it declines to care, because the whole technology argument — the fifty-thousand-times gaps of the previous lesson — lives in what happens for large $n$, and for large $n$ the riders are noise. "Eventually" is not a hand-wave; it is a line on the graph, with its number on it.',
  },
  {
    kind: 'heading',
    text: 'The sandwich theorem: Θ is O and Ω together',
  },
  {
    kind: 'derivation',
    title: 'The Θ theorem derived (both directions)',
    statement: 'Show that $f(n) = \\Theta(g(n))$ if and only if $f(n) = O(g(n))$ and $f(n) = \\Omega(g(n))$.',
    steps: [
      {
        label: 'The sandwich direction',
        explanation: 'Suppose $f = \\Theta(g)$: there are $c_1, c_2, n_0$ with $c_1 g \\le f \\le c_2 g$ for all $n \\ge n_0$. The right half of the sandwich, $f \\le c_2 g$, is *already* an $O$-claim with constants $c_2, n_0$. The left half, $c_1 g \\le f$, is *already* an $\\Omega$-claim with constants $c_1, n_0$. Both one-sided memberships fall out of the sandwich with zero further work.',
      },
      {
        label: 'The assembly direction',
        explanation: 'Suppose $f = O(g)$ with constants $c_2, n_2$ and $f = \\Omega(g)$ with constants $c_1, n_1$. Set $n_0 = \\max(n_1, n_2)$: past the larger threshold, *both* one-sided inequalities hold at once, so $c_1 g \\le f \\le c_2 g$ for all $n \\ge n_0$ — the sandwich is assembled from the two halves, with the patience of the two thresholds combined.',
      },
      {
        label: 'Why the max matters',
        explanation: 'The two one-sided claims may turn honest at different thresholds — the second exhibit\'s upper claim needed $n_0 = 4$ while a lower claim on the same curve might settle earlier or later. The sandwich inherits the *later* of the two: a claim is only as eventual as its slowest half.',
      },
    ],
    result: '$f = \\Theta(g)$ exactly when the ceiling and the floor agree on the shape — the sandwich $c_1 g \\le f \\le c_2 g$ is the two one-sided bounds welded at $n_0 = \\max(n_1, n_2)$.',
  },
  {
    kind: 'para',
    text: 'The theorem is the working analyst\'s favourite shortcut, used in whichever direction is cheaper. Most often the two one-sided claims are easy — an upper bound by eyeballing a loop, a lower bound by exhibiting one expensive input — and the theorem welds them into the tight class without ever drawing the sandwich\'s two constants directly. The first exhibit now closes cleanly both ways: the ceiling holds with $c_2 = \\tfrac{1}{2}$ from the start (the subtracting rider only lowers), the floor holds with $c_1 = \\tfrac{1}{4}$ once $n \\ge 22$, and the theorem converts the pair into $\\tfrac{1}{2}n^2 - 3n = \\Theta(n^2)$ — the same verdict the sandwich verified directly.',
  },
  {
    kind: 'para',
    text: 'The same weld closes the dossier this chapter opened on the walk itself, and it is worth watching it close because the pattern repeats in every algorithm chapter to come. The worst bill $T(n) = n(n-1)/2 = \\tfrac{1}{2}n^2 - \\tfrac{1}{2}n$ has the exact architecture of the first exhibit: a leading quadratic, a lighter subtracting rider. The ceiling side is free — the rider only subtracts, so $T(n) \\le \\tfrac{1}{2}n^2$ from the start. The floor side needs one rearrangement — $\\tfrac{1}{4}n^2 \\le T(n)$ exactly when $n \\ge 2$. The theorem welds the pair: the walk\'s **worst case is $\\Theta(n^2)$**, and the exercises price the sandwich fully. Notice what the language just bought us: chapter 1 needed two laptops and a trillion steps to *say* the quadratic method loses; this lesson can now say it in three symbols, carry the proof in two constants, and hand the whole claim to the sorting chapter as a banked fact.',
  },
  {
    kind: 'heading',
    text: 'The duality theorem: read the mirror',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The duality census (banked, CLRS theorem 3.1)',
    text: 'For any two functions $f(n)$ and $g(n)$: $f(n) = O(g(n))$ **if and only if** $g(n) = \\Omega(f(n))$. The proof is one reflection: $f \\le c \\cdot g$ for all $n \\ge n_0$ rearranges, term for term, into $\\tfrac{1}{c} f \\le g$ — an $\\Omega$-claim about $g$ against $f$, with constant $\\tfrac{1}{c}$ and the same threshold. Upper bounds and lower bounds are the same information, read from opposite ends of the inequality.',
  },
  {
    kind: 'para',
    text: 'The mirror earns its keep whenever one direction is easier to see than the other. Saying "every input costs at most $n(n-1)/2$ tests" (an $O$-claim about the walk) is, by duality, the same sentence as "$n^2$ is $\\Omega$ of the walk\'s cost" — and examiners happily ask the question from either end, expecting you to recognise its reflection. A working habit follows: when a bound question feels stuck, flip it through the mirror and see whether the flipped sentence is one you have already banked.',
  },
  {
    kind: 'heading',
    text: 'The property census and the abuse of notation',
  },
  {
    kind: 'para',
    text: 'The three notations carry a small census of algebraic properties, and the census repays learning because objective papers sample it directly. $O$ is **transitive** — $f = O(g)$ and $g = O(h)$ imply $f = O(h)$, the constants multiplying through — and **reflexive** — $f = O(f)$ with $c = 1$ — but **not symmetric**: $n = O(n^2)$ is true while $n^2 = O(n)$ is false, so $O$ cannot be an equivalence. $\\Theta$, holding from both sides, *is* an equivalence relation: reflexive, symmetric and transitive — the partition of the growth world into honest "same shape" classes. And the mirror of duality reads as **transpose symmetry**: $f = O(g)$ exactly when $g = \\Omega(f)$ — the one property that relates two different notations rather than one notation to itself.',
  },
  {
    kind: 'table',
    caption: 'The property census — which relations each notation carries, and the one property that bridges two of them.',
    head: ['property', 'O', 'Ω', 'Θ'],
    rows: [
      ['reflexive — f R f holds', 'yes, c = 1', 'yes, c = 1', 'yes, c₁ = c₂ = 1'],
      ['symmetric — f R g implies g R f', 'no — n = O(n²) but not the reverse', 'no — the same mirror failure', 'yes — the sandwich flips'],
      ['transitive — f R g and g R h give f R h', 'yes — constants multiply through', 'yes — constants multiply through', 'yes — both sides chain'],
      ['an equivalence relation', 'no — symmetry fails', 'no — symmetry fails', 'yes — the partition of same-shape classes'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the census honestly and it tells you what each notation is *for*. Transitivity makes $O$ the working tool for stacking claims — a bound on a loop body composes with a bound on the loop count into a bound on the whole program, and the composition is legal precisely because the constants multiply through. Reflexivity is the sanity check that no function is a stranger to its own class. Symmetry — or its failure — is the classification question: only $\\Theta$ sorts functions into same-shape families, which is why the tight verdict, never the one-sided one, is what the bench asks for when it asks for "the" complexity. And the transpose bridge is the translator\'s tool: it converts a sentence you have into a sentence you need, at the cost of one division.',
  },
  {
    kind: 'para',
    text: 'One confession closes the middle third. Writing $f(n) = O(g(n))$ is, strictly, an abuse of notation: $O(g(n))$ is a *set*, the equal sign points the wrong way, and the honest full form is membership — $f(n) \\in O(g(n))$, exactly as this lesson has been quietly writing. The community keeps the equal sign anyway, because it is lighter on the page and unambiguous in context; but the exam bench knows the trap hiding inside it: the "=" is one-way. From $2n^2 + 3n + 1 = O(n^2)$ you may not "subtract" to conclude anything about $O(n^2) - 2n^2$ — the set-membership reading forbids the algebra the equal sign appears to license. Know the convention, keep it, and never let it write a cheque the definitions will not cash.',
  },
]
