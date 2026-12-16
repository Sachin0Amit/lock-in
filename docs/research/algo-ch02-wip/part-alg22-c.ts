import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 67 · algorithms ch.2 · seat 2.2 — part C: the three part-C  */
/*  SVG builders (DLD slate palette) + the last third of the lesson   */
/*  blocks (the exam census and the trap, the close, the terms, the   */
/*  pinned quiz, and the thirteen exercises with solution figures).   */
/* ------------------------------------------------------------------ */

/* Solution figure — the two verification panels of the second exhibit:
   the naive n₀ = 1 failing at its first point (6 > 4) against the
   honest witness n₀ = 4 holding (45 ≤ 64). */
function alg22ExhibitVerifySvg(): string {
  const bar = (x: number, y: number, w: number, h: number, color: string, label: string, val: string): string =>
    `<rect x="${x}" y="${y + 46 - h}" width="${w}" height="${h}" fill="${color}" opacity="0.16"/>` +
    `<rect x="${x}" y="${y + 46 - h}" width="${w}" height="3" fill="${color}"/>` +
    `<text x="${x + w / 2}" y="${y + 46 - h - 8}" text-anchor="middle" font-size="12" font-weight="700" fill="${color}">${val}</text>` +
    `<text x="${x + w / 2}" y="${y + 62}" text-anchor="middle" font-size="11.5" fill="#64748b">${label}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 300" role="img" aria-label="The two verification panels of the second exhibit. Left, the naive witness n zero equals 1: the curve 2n squared plus 3n plus 1 reads 6 at n equal to 1 while the multiple 4n squared reads only 4 — 6 greater than 4, the claim fails at its first covered point. Right, the honest witness n zero equals 4: the curve reads 45 and the multiple 64 — 45 at most 64, the claim holds, and the engine confirms it for every n at least 4." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">VERIFYING THE WITNESS — the second exhibit, both panels</text>
  <text x="250" y="56" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">n₀ = 1 — the naive witness FAILS</text>
  <text x="710" y="56" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">n₀ = 4 — the honest witness HOLDS</text>
  <line x1="90" y1="146" x2="440" y2="146" stroke="#64748b" stroke-width="1.5"/>
  <line x1="510" y1="146" x2="860" y2="146" stroke="#64748b" stroke-width="1.5"/>
  ${bar(140, 100, 90, 60, '#2563eb', 'f(1) = 2+3+1', '6')}
  ${bar(270, 100, 90, 40, '#dc2626', '4·1² = c·g(1)', '4')}
  ${bar(560, 100, 90, 45, '#2563eb', 'f(4) = 32+12+1', '45')}
  ${bar(690, 100, 90, 64, '#059669', '4·4² = c·g(4)', '64')}
  <text x="250" y="216" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">6 &gt; 4 — false at the very first point</text>
  <text x="710" y="216" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">45 ≤ 64 — true, and true forever past</text>
  <text x="470" y="262" text-anchor="middle" font-size="12" fill="#64748b">the two dials work together: keep c = 4, move the threshold to n₀ = 4 —</text>
  <text x="470" y="280" text-anchor="middle" font-size="12" fill="#64748b">the riders are forgiven eventually, never everywhere</text>
</svg>`
}

/* Solution figure — the sandwich verified as bars: the naive n₀ = 10
   failing on the lower side (25 > 20) against the witness n₀ = 22
   holding (121 ≤ 176 ≤ 242). */
function alg22SandwichVerifySvg(): string {
  const bar = (x: number, w: number, h: number, color: string, name: string, val: string): string => {
    const hh = h * 0.45
    return `<rect x="${x}" y="${206 - hh}" width="${w}" height="${hh}" fill="${color}" opacity="0.16"/>` +
    `<rect x="${x}" y="${206 - hh}" width="${w}" height="3" fill="${color}"/>` +
    `<text x="${x + w / 2}" y="${206 - hh - 8}" text-anchor="middle" font-size="12" font-weight="700" fill="${color}">${val}</text>` +
    `<text x="${x + w / 2}" y="226" text-anchor="middle" font-size="11.5" fill="#64748b">${name}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 320" role="img" aria-label="The sandwich exhibit verified as value bars. Left, the naive threshold n zero equals 10: the lower multiple one quarter of 100 makes 25 while the curve f of 10 makes only 20 — 25 greater than 20, the lower band is violated. Right, the witness n zero equals 22: the lower multiple 121, the curve 176, the upper multiple 242 — 121 at most 176 at most 242, the sandwich holds." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE SANDWICH VERIFIED — both thresholds, value by value</text>
  <text x="255" y="56" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">n₀ = 10 — the lower band FAILS</text>
  <text x="700" y="56" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">n₀ = 22 — the sandwich HOLDS</text>
  <line x1="70" y1="206" x2="470" y2="206" stroke="#64748b" stroke-width="1.5"/>
  <line x1="520" y1="206" x2="890" y2="206" stroke="#64748b" stroke-width="1.5"/>
  ${bar(100, 90, 62, '#059669', '¼·10² = 25', '25')}
  ${bar(230, 90, 50, '#2563eb', 'f(10) = 50−30', '20')}
  ${bar(560, 70, 121, '#059669', 'c₁g: ¼·22²', '121')}
  ${bar(665, 70, 176, '#2563eb', 'f(22) = 242−66', '176')}
  ${bar(770, 70, 242, '#dc2626', 'c₂g: ½·22²', '242')}
  <text x="255" y="272" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">25 &gt; 20 — the curve dips under its lower band</text>
  <text x="700" y="272" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">121 ≤ 176 ≤ 242 — engine-verified for every n ≥ 22</text>
</svg>`
}

/* Solution figure — the duality mirror: one inequality reflected across
   the central mirror line, O on one face, Omega on the other. */
function alg22DualityMirrorSvg(): string {
  const face = (cx: number, title: string, formula: string, color: string): string => {
    const gx = cx - 140, gy = 110, gw = 280, gh = 120
    const px = (n: number): number => gx + (n / 12) * gw
    const py = (v: number): number => gy + gh - (v / 130) * gh
    let art = ''
    art += `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="none" stroke="#94a3b8" stroke-width="1.2"/>`
    art += `<line x1="${gx}" y1="${gy + gh}" x2="${gx + gw}" y2="${gy + gh}" stroke="#64748b" stroke-width="1.2"/>`
    art += `<path d="M ${px(1)} ${py(12)} L ${px(3)} ${py(40)} L ${px(6)} ${py(105)} L ${px(9)} ${py(126)}" fill="none" stroke="#2563eb" stroke-width="1.8"/>`
    art += `<path d="M ${px(0)} ${py(2)} L ${px(11)} ${py(118)}" fill="none" stroke="${color}" stroke-width="1.5" stroke-dasharray="5 4"/>`
    art += `<line x1="${px(7)}" y1="${gy + gh}" x2="${px(7)}" y2="${gy}" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>`
    art += `<text x="${px(7.4)}" y="${gy + gh + 14}" text-anchor="start" font-size="11" fill="#64748b">n₀</text>`
    return `<g>
      <text x="${cx}" y="${gy - 26}" text-anchor="middle" font-size="13" font-weight="700" fill="${color}">${title}</text>
      <text x="${cx}" y="${gy - 8}" text-anchor="middle" font-size="11.5" fill="#64748b">${formula}</text>
      ${art}
    </g>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 330" role="img" aria-label="The duality mirror: on one face the inequality f at most c times g reads as f is Big-Oh of g — the curve under the dashed multiple past n zero. Reflected across the central mirror line, the same inequality reads one over c times f at most g — g is Big-Omega of f — the very same drawing read from the other end. One inequality, two honest sentences." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE DUALITY MIRROR — one inequality, two honest sentences</text>
  ${face(235, 'f = O(g)', 'f(n) ≤ c · g(n) for all n ≥ n₀', '#dc2626')}
  <line x1="470" y1="78" x2="470" y2="262" stroke="#7c3aed" stroke-width="2"/>
  <text x="470" y="288" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">the mirror — divide through by c: (1/c)·f ≤ g, the same threshold</text>
  ${face(705, 'g = Ω(f)', '(1/c) · f(n) ≤ g(n) for all n ≥ n₀', '#059669')}
  <text x="470" y="312" text-anchor="middle" font-size="12" fill="#64748b">f = O(g) if and only if g = Ω(f) — bound one end, and you have bounded both</text>
</svg>`
}

export const blocks22c: Block[] = [
  {
    kind: 'heading',
    text: 'The exam census: the three-liner and the trap',
  },
  {
    kind: 'para',
    text: 'Objective papers price this lesson through two standing questions. The first is the three-liner, asked cold: state the bound each notation gives. The bench answer, worth memorising as three lines: **Big-Oh gives the upper bound; Big-Omega gives the lower bound; Big-Theta gives the tight bound** — with the set definitions behind each line ready if the paper turns verbal. The second is the trap, and it catches the hasty every year: *"$O$" is not the tight bound*. Saying "this algorithm is $O(n^2)$" makes no promise that $n^2$ is its shape — it only says some constant multiple of $n^2$ eventually dominates it, which would still be true if the algorithm were in fact linear. A linear method is honestly $O(n^2)$; it is also honestly $O(n)$; the tight verdict is exactly one of those, and only $\\Theta$ pins it. When a paper asks "which of these is the tightest true bound", it is asking for the $\\Theta$, and the distractors are the true-but-loose $O$-claims.',
  },
  {
    kind: 'para',
    text: 'The same trap read from the algorithm side: our insertion walk is $O(n^2)$ — true, and tight *as a worst-case claim*, because the reversed register genuinely costs $n(n-1)/2$. But the walk is also $O(n^3)$ — equally true, and uselessly loose — and the sorted register shows the walk\'s *best* case is $\\Theta(n)$, a different tight class on a different case. A running-time sentence is honest only when all three are named: the case, the notation, and the witness. The bench version of that discipline is the lesson\'s close: **case, notation, shape** — say which input you price, which bound you claim, and exhibit the constants when asked.',
  },
  {
    kind: 'heading',
    text: 'The language honest, the table next',
  },
  {
    kind: 'para',
    text: 'The calculus now has its grammar. The previous lesson minted the unit — one tick under the RAM census, counted by frequency — and this lesson minted the sentence: a bound, read honestly, with its constants and its threshold on the table. Between them they cover *how to count* and *how to claim*. What is still missing is the vocabulary the claims are made in — the actual growth families, from the constant to the factorial, each priced at real input sizes so that "quadratic" and "linearithmic" call actual numbers to mind. The next lesson builds that table and trains it: the census of growth rates, the doubling test that reveals a class from two timings, and the one-second census that turns a class into a job-size estimate. The step counts of chapter 1 and the symbols of this lesson meet their arithmetic there.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'O-notation', def: 'The upper-bound set: f ∈ O(g) when positive constants c and n₀ make 0 ≤ f(n) ≤ c·g(n) for all n ≥ n₀ — the ceiling claim, eventually, up to a constant.' },
      { term: 'Ω-notation', def: 'The lower-bound set: f ∈ Ω(g) when positive constants c and n₀ make 0 ≤ c·g(n) ≤ f(n) for all n ≥ n₀ — the floor claim, the mirror of O.' },
      { term: 'Θ-notation', def: 'The tight sandwich: f ∈ Θ(g) when positive constants c₁, c₂ and n₀ make 0 ≤ c₁g(n) ≤ f(n) ≤ c₂g(n) for all n ≥ n₀ — what “about g” honestly means.' },
      { term: 'witness constants', def: 'The exhibited pair c and n₀ (or triple c₁, c₂, n₀) that a bound claim must carry — chosen, verified at their threshold, and reportable on demand.' },
      { term: 'the Θ theorem', def: 'f = Θ(g) if and only if f = O(g) and f = Ω(g) — the sandwich welds from the two one-sided bounds at the max of their thresholds.' },
      { term: 'duality (transpose symmetry)', def: 'f = O(g) if and only if g = Ω(f) — one inequality reflected: upper and lower bounds are the same information read from opposite ends.' },
      { term: 'transitivity', def: 'The property f = O(g) and g = O(h) implying f = O(h); holds for O, Ω and Θ — constants multiply through the chain.' },
      { term: 'Θ as an equivalence relation', def: 'Θ is reflexive, symmetric and transitive — it partitions functions into same-shape classes; O and Ω are reflexive and transitive but not symmetric.' },
      { term: 'the abuse of notation', def: 'Writing f = O(g) for the honest membership f ∈ O(g) — kept for lightness, but one-way: the equal sign licenses no set algebra.' },
      { term: 'the O-trap', def: 'The exam fallacy that an O-bound pins the running time — an O-claim can be true and loose; only the Θ-class is the tight verdict.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Which statement is the honest definition of O(g(n))?',
        options: [
          'The set of f(n) for which positive constants c and n₀ exist with 0 ≤ f(n) ≤ c·g(n) for all n ≥ n₀.',
          'The set of f(n) for which positive constants c and n₀ exist with 0 ≤ c·g(n) ≤ f(n) for all n ≥ n₀.',
          'The set of f(n) equal to g(n) up to a rounding error for all n.',
          'The set of f(n) bounded by g(n) for every n without exception, constants forbidden.',
          'The set of f(n) whose limit as n grows is exactly the limit of g(n).',
        ],
        answer: 0,
        explain: 'The O census is the upper-bound set with exactly two dials: a multiple $c$ and a threshold $n_0$, past which $0 \\le f \\le c \\cdot g$ — option A. B is the Ω census read back to front — that is the lower-bound mirror, not the ceiling. C invents an "equal up to rounding" reading the definition never states — Θ is closer in spirit but even Θ says nothing about equality, only about being sandwiched between multiples. D forbids the constants and the threshold — but without $n_0$ no interesting bound survives its small-$n$ misbehaviour, and without $c$ the definition could not forgive coefficients. E appeals to limits the definition never needs — the sandwich cares about being trapped, not about converging.',
      },
      {
        q: 'The sandwich theorem ties the three notations. Which statement of it is honest?',
        options: [
          'f = Θ(g) if and only if f = O(g) or f = Ω(g) — one side suffices.',
          'f = Θ(g) if and only if f = O(g) and f = Ω(g) — with n₀ the max of the two thresholds.',
          'f = O(g) if and only if f = Θ(g) and f = Ω(g).',
          'f = Θ(g) whenever f = O(g), the Ω side following for free.',
          'f = Θ(g) whenever f = O(g²) — the leading term always supplies the floor.',
        ],
        answer: 1,
        explain: 'The sandwich is both bands at once: $f = \\Theta(g)$ exactly when the ceiling holds ($f = O(g)$, constants $c_2, n_2$) and the floor holds ($f = \\Omega(g)$, constants $c_1, n_1$), and the honest threshold is the *later* of the two, $n_0 = \\max(n_1, n_2)$ — option B. A weakens the weld to an “or”, which would let any one-sided claim masquerade as tight. C reverses the dependency — $O$ is the weakest of the three and cannot sponsor the sandwich. D forgets that the floor needs its own patience: the first exhibit\'s ceiling held from the start while its floor needed $n_0 = 22$. E is doubly wrong — $O(g^2)$ is merely an upper claim, and floors are never “supplied” by leading terms but exhibited.',
      },
      {
        q: 'The exhibit 2n² + 3n + 1 = O(n²) is verified with c = 4 and the threshold moved from a naive n₀ = 1 to n₀ = 4. What does the failed naive witness teach?',
        options: [
          'That the claim 2n² + 3n + 1 = O(n²) is false.',
          'That the threshold is part of the proof: the inequality must hold at every n ≥ n₀, and the riders can beat the gap while n is small.',
          'That c = 4 was the wrong multiple and a larger c would need no threshold.',
          'That lower-order terms must be deleted from the function before any bound is attempted.',
          'That O-claims are checked by sampling a few large values of n.',
        ],
        answer: 1,
        explain: 'The naive $n_0 = 1$ fails at its first covered point — $6 \\le 4$ is false at $n = 1$ — and the lesson is that the threshold is a load-bearing part of the claim: past it the inequality must hold at *every* point, while inside it the riders $3n + 1$ may still outweigh the gap between $2n^2$ and $4n^2$ — option B. A overstates the failure — the claim is true with the honest witness $n_0 = 4$. C hides the real discipline — a larger $c$ could indeed move the threshold, but that is choosing different constants, not erasing the need for one; the lesson keeps $c = 4$ and repairs $n_0$. D invents a deletion rule — the riders are *forgiven*, never deleted, and they still exist at $n = 1$ to break naive thresholds. E is the anti-method — verification is for all $n \\ge n_0$, not a sample; the engine-checked exhibit is the standard.',
      },
      {
        q: 'A paper states: “the algorithm is O(n²).” Which conclusion is honest?',
        options: [
          'The algorithm’s running time is exactly quadratic — no faster class is possible.',
          'The algorithm’s worst case is quadratic.',
          'The algorithm is not O(n³).',
          'Nothing about tightness: an O-claim can be true and loose — only a Θ-claim pins the tight class.',
          'The algorithm’s best case is also quadratic.',
        ],
        answer: 3,
        explain: 'The O-trap, priced: an upper bound says only that some constant multiple of $n^2$ eventually dominates the cost — which would be equally true of a linear method — so the sentence pins nothing about tightness, and only $\\Theta$ does — option D. A is the classic over-read the trap exists to catch. B smuggles a case claim inside a notation claim — the case must be named separately; on our own walk the worst case is indeed $\\Theta(n^2)$, but that is extra knowledge, not content of the $O$-sentence. C inverts the monotone truth — any $O(n^2)$ method is *also* honestly $O(n^3)$; upper bounds stack upward. E has it backwards on our own witness — the sorted register prices the walk\'s best case linear.',
      },
      {
        q: 'The duality census reads: f = O(g) if and only if —',
        options: [
          'g = O(f).',
          'f = Θ(g).',
          'g = Ω(f), with the constant reflected to 1/c and the same threshold.',
          'f = Ω(g).',
          'g = Θ(f).',
        ],
        answer: 2,
        explain: 'The mirror theorem: $f \\le c \\cdot g$ past $n_0$ reflects term for term into $(1/c) \\cdot f \\le g$ past the same $n_0$ — so $f = O(g)$ exactly when $g = \\Omega(f)$, option C. A states a symmetry that fails — $O$ is not symmetric, as $n = O(n^2)$ true against $n^2 = O(n)$ false shows. B upgrades the reflection to a tight sandwich the theorem never claims — duality relates two one-sided bounds, not one-sided to tight. D is the same sentence written on the same side — it claims $f$ bounds itself below, which is reflexivity at best, not duality. E makes both functions tight against each other — a stronger claim than any reflection gives.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Verify the second exhibit completely: show why c = 4 with n₀ = 1 fails, and why c = 4 with n₀ = 4 holds. Write the full honest claim.',
            solution: [
              'Take the claim with the naive witness: $c = 4$, $n_0 = 1$ asks whether $2n^2 + 3n + 1 \\le 4n^2$ for every $n \\ge 1$.',
              'So, check the very first covered point: at $n = 1$ the left side is $2 + 3 + 1 = 6$ and the right side is $4$ — and $6 \\le 4$ is false.',
              'Now, repair the threshold: at $n = 4$ the left side is $2(16) + 12 + 1 = 45$ and the right side is $4(16) = 64$, and $45 \\le 64$ holds.',
              'Check the rest of the promise: the engine verifies the inequality for every $n \\ge 4$ — the shaded band of the exhibit is the claim.',
              'Hence the honest claim reads $2n^2 + 3n + 1 = O(n^2)$ with constants $c = 4$ and $n_0 = 4$ — the threshold is part of the proof, as the figure below shows panel by panel.',
            ],
            answer: 'Naive: 6 > 4 at n = 1, fails. Honest: c = 4, n₀ = 4 — 45 ≤ 64, and holds for every n ≥ 4.',
            figures: [
              {
                caption: 'The two verification panels: the naive n₀ = 1 failing at its first covered point (6 > 4) against the honest witness n₀ = 4 holding (45 ≤ 64) — the threshold is part of the proof.',
                svg: alg22ExhibitVerifySvg(),
              },
            ],
          },
          {
            q: 'Verify the first exhibit\'s sandwich at its witness: c₁ = ¼, c₂ = ½, n₀ = 22 against f(n) = ½n² − 3n. Then show why the naive n₀ = 10 fails.',
            solution: [
              'Take the witness first: at $n = 22$ the curve reads $\\tfrac{1}{2}(484) - 66 = 176$, the lower band $\\tfrac{1}{4}(484) = 121$, the upper band $\\tfrac{1}{2}(484) = 242$.',
              'So, the sandwich check is $121 \\le 176 \\le 242$ — holds, and the engine confirms it for every $n \\ge 22$.',
              'Now, try the naive threshold: at $n = 10$ the curve reads $\\tfrac{1}{2}(100) - 30 = 20$ while the lower band reads $\\tfrac{1}{4}(100) = 25$.',
              'Check the violation: $25 \\le 20$ is false — the curve dips *under* its lower band at ten, the $-3n$ rider still dragging it down.',
              'Hence the sandwich claim needs its patience: $c_1 = \\tfrac{1}{4}$, $c_2 = \\tfrac{1}{2}$, $n_0 = 22$ — the bars below draw both thresholds value by value.',
            ],
            answer: 'At n₀ = 22: 121 ≤ 176 ≤ 242, engine-checked for all n ≥ 22. At n = 10: 25 > 20 — the naive lower band fails.',
            figures: [
              {
                caption: 'The sandwich verified as bars: the naive n₀ = 10 failing on the lower side (25 > 20) against the witness n₀ = 22 holding (121 ≤ 176 ≤ 242).',
                svg: alg22SandwichVerifySvg(),
              },
            ],
          },
          {
            q: 'Recite the three set definitions with their full quantifier chains — O, Ω and Θ — and say which two claims Θ welds together.',
            solution: [
              'Take the ceiling first: $O(g(n))$ is the set of $f$ with positive $c$ and $n_0$ such that $0 \\le f(n) \\le c \\cdot g(n)$ for all $n \\ge n_0$.',
              'So, the floor: $\\Omega(g(n))$ is the set of $f$ with positive $c$ and $n_0$ such that $0 \\le c \\cdot g(n) \\le f(n)$ for all $n \\ge n_0$.',
              'Now, the sandwich: $\\Theta(g(n))$ is the set of $f$ with positive $c_1, c_2$ and $n_0$ such that $0 \\le c_1 g(n) \\le f(n) \\le c_2 g(n)$ for all $n \\ge n_0$.',
              'Check the weld: by the sandwich theorem, $f = \\Theta(g)$ exactly when $f = O(g)$ and $f = \\Omega(g)$, at $n_0 = \\max$ of the two thresholds.',
              'Hence the three-liner the bench prices: O bounds above, Ω bounds below, Θ pins both sides at once.',
            ],
            answer: 'O: 0 ≤ f ≤ cg past n₀; Ω: 0 ≤ cg ≤ f past n₀; Θ: 0 ≤ c₁g ≤ f ≤ c₂g past n₀ — Θ welds the O-claim and the Ω-claim.',
          },
          {
            q: 'On the first exhibit, show that the upper band needs no threshold at all: f(n) = ½n² − 3n ≤ ½n² for every positive n. Then explain why the same argument cannot lower c₂ any further.',
            solution: [
              'Take the claim: $f(n) = \\tfrac{1}{2}n^2 - 3n \\le \\tfrac{1}{2}n^2$ — subtract $\\tfrac{1}{2}n^2$ from both sides and it reads $-3n \\le 0$.',
              'So, the inequality holds for every positive $n$ — the subtracting rider never raises the curve above its own leading term, and $c_2 = \\tfrac{1}{2}$ is honest from $n_0$ small.',
              'Now, try to squeeze below: a smaller $c_2$, say $\\tfrac{1}{4}$, would need $\\tfrac{1}{2}n^2 - 3n \\le \\tfrac{1}{4}n^2$, that is $\\tfrac{1}{4}n^2 \\le 3n$, that is $n \\le 12$ — true only on a bounded stretch, false eventually.',
              'Check the verdict: no multiple below the leading coefficient can dominate the curve forever, because the leading term decides the race at large $n$.',
              'Hence the upper band is exactly as wide as the leading term makes it — $c_2 = \\tfrac{1}{2}$ needs no patience, and no smaller $c_2$ survives at all.',
            ],
            answer: '−3n ≤ 0 gives the upper band with c₂ = ½ for every positive n; any c₂ < ½ fails eventually because the leading term wins the race.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The sorted register pays the walk n − 1 tests. Exhibit constants showing this bill is Ω(n), and say which duality-mirror sentence you have thereby also proved.',
            solution: [
              'Take the claim: $(n-1) \\in \\Omega(n)$ — we must exhibit a constant $c$ and threshold $n_0$ with $c \\cdot n \\le n - 1$ past the threshold.',
              'So, try $c = \\tfrac{1}{2}$: the claim reads $\\tfrac{1}{2}n \\le n - 1$, which rearranges to $1 \\le \\tfrac{1}{2}n$, that is $n \\ge 2$.',
              'Now, set the witness: $c = \\tfrac{1}{2}$, $n_0 = 2$ — at $n = 2$ the bill is $1$ test and $\\tfrac{1}{2}(2) = 1$ — equality — and past it the half-multiple stays below the bill forever.',
              'Check the mirror: by duality, the same inequality says $n = O(n - 1)$ — the linear shape never exceeds a constant times the sorted bill — the same sentence read from the other end.',
              'Hence the sorted floor is honestly linear from below — no method that must see every key can beat it — and the duality mirror hands us the matching upper sentence for free.',
            ],
            answer: 'c = ½, n₀ = 2 (½n ≤ n − 1 for all n ≥ 2); by the mirror, n = O(n − 1) is the same sentence.',
          },
          {
            q: 'Show n = O(n²) is true while n² = O(n) is false, and say what this asymmetry forbids O from being.',
            solution: [
              'Take the first claim with constants: $n \\le 1 \\cdot n^2$ for every $n \\ge 1$ — witnesses $c = 1$, $n_0 = 1$, true outright.',
              'So, $n = O(n^2)$ holds: the linear function is eventually under the quadratic one, with room to spare.',
              'Now, test the reverse: $n^2 = O(n)$ would need $n^2 \\le c \\cdot n$ for all $n \\ge n_0$, which rearranges to $n \\le c$ for all $n \\ge n_0$.',
              'Check the rearrangement: no constant bounds $n$ from above — for any candidate $c$, choose $n$ beyond it and the claim breaks; the inequality fails eventually, always.',
              'Hence $n^2 \\notin O(n)$, and the asymmetry — $f = O(g)$ true while $g = O(f)$ false — forbids $O$ from being symmetric, so it cannot be an equivalence relation; that honour belongs to Θ alone.',
            ],
            answer: 'n ≤ n² from n₀ = 1 gives n = O(n²); n² ≤ cn would need n ≤ c forever, impossible — O is not symmetric, hence not an equivalence.',
          },
          {
            q: 'Chain the census: the banked exhibit gives ½n² − 3n = O(n²) with c = ½, n₀ = 22; and n² = O(n³) outright. State the composite claim and its constants, naming the property you used.',
            solution: [
              'Take the two links: $\\tfrac{1}{2}n^2 - 3n \\le \\tfrac{1}{2}n^2$ for all $n \\ge 22$ (the subtracting-rider argument), and $n^2 \\le 1 \\cdot n^3$ for every $n \\ge 1$.',
              'So, chain them: past $n_0 = 22$, the curve is at most $\\tfrac{1}{2}n^2$, and $\\tfrac{1}{2}n^2 \\le \\tfrac{1}{2}n^3$ — the composite reads $\\tfrac{1}{2}n^2 - 3n \\le \\tfrac{1}{2}n^3$.',
              'Now, read it as a claim: $\\tfrac{1}{2}n^2 - 3n = O(n^3)$ with witnesses $c = \\tfrac{1}{2}$ and $n_0 = 22$.',
              'Check the property used: this is transitivity — $f = O(g)$ and $g = O(h)$ implying $f = O(h)$, the constants multiplying through the chain.',
              'Hence the composite is honest but deliberately loose — the tight class of the curve remains $\\Theta(n^2)$; transitivity stacks upper bounds upward, never downward to tightness.',
            ],
            answer: '½n² − 3n = O(n³) with c = ½, n₀ = 22 — by transitivity; true and loose, the tight class stays Θ(n²).',
          },
          {
            q: 'Write the three-line exam answer for f(n) = 2n² + 3n + 1 — the O-side, the Ω-side, and the Θ verdict — each line with its constants.',
            solution: [
              'Take the O-side first: $2n^2 + 3n + 1 = O(n^2)$ with $c = 4$, $n_0 = 4$ — the banked exhibit, verified panel by panel.',
              'So, the Ω-side: $2n^2 + 3n + 1 \\ge 2n^2$ for every $n \\ge 1$, since the riders are positive — witnesses $c = 2$, $n_0 = 1$.',
              'Now, the Θ verdict by the sandwich theorem: both one-sided claims hold on the same shape, so the weld takes $n_0 = \\max(4, 1) = 4$.',
              'Check the assembled sandwich: for all $n \\ge 4$, $2n^2 \\le 2n^2 + 3n + 1 \\le 4n^2$ — the curve trapped between its leading term and four times it.',
              'Hence the three-liner closes: $O(n^2)$ with $c = 4, n_0 = 4$; $\\Omega(n^2)$ with $c = 2, n_0 = 1$; and $\\Theta(n^2)$ — the tight verdict the bench asks for.',
            ],
            answer: 'O(n²) c = 4, n₀ = 4; Ω(n²) c = 2, n₀ = 1 (the riders are positive); Θ(n²) — the weld at n₀ = 4.',
          },
          {
            q: 'Explain why Θ partitions the growth world into classes while O cannot, and give the two-element witness (n and n²) that demonstrates the difference.',
            solution: [
              'Take the definition of a partition: classes that are reflexive, symmetric and transitive — an equivalence relation — so that every function has exactly one honest “same shape” class.',
              'So, Θ carries all three: every $f$ is $\\Theta(f)$; $f = \\Theta(g)$ hands back $g = \\Theta(f)$; and chains of same-shape weld through.',
              'Now, the failure for O: symmetry. The two-element witness is $n$ and $n^2$ — $n = O(n^2)$ holds, but $n^2 = O(n)$ fails, as the previous exercise proved by the impossible rearrangement $n \\le c$.',
              'Check the consequence: with symmetry broken, O-“classes” would overlap and chain in one direction only — a method could be “O-related” to two functions that are not related to each other, so no partition exists.',
              'Hence the discipline keeps O for claims and Θ for classification: bounds stack upward through transitivity, but the honest “same class” census belongs to the sandwich alone.',
            ],
            answer: 'Θ is reflexive, symmetric and transitive — an equivalence relation, so it partitions; O lacks symmetry (n = O(n²) true, n² = O(n) false), so it cannot classify.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Prove the duality theorem in both directions from the definitions, then use it: state the mirror sentence of “the sorted register\'s bill is Ω(n)”.',
            solution: [
              'Take the forward direction: $f = O(g)$ gives $f(n) \\le c \\cdot g(n)$ for all $n \\ge n_0$ — divide every side by the positive $c$ and the inequality survives as $(1/c) f(n) \\le g(n)$, still for all $n \\ge n_0$.',
              'So, the divided sentence *is* the Ω-definition of $g$ against $f$, with constant $1/c$ and the same threshold — the mirror claim $g = \\Omega(f)$.',
              'Now, the backward direction: $g = \\Omega(f)$ gives $(1/c) f \\le g$ past some threshold — multiply through by $c$ and it reads $f \\le c \\cdot g$, the O-claim, again with the same threshold.',
              'Check the reflection both ways costs nothing but arithmetic — the same inequality, divided or multiplied, is the whole proof; nothing about the functions themselves was used.',
              'Hence the mirror sentence of the sorted floor: “the sorted bill is $\\Omega(n)$” reflects to “$n = O(\\text{sorted bill})$” — the linear shape is bounded above by a constant times the bill — one fact, two sentences, drawn in the mirror figure below.',
            ],
            answer: 'Dividing f ≤ cg by c gives (1/c)f ≤ g — the Ω-claim with the reflected constant and the same n₀; and multiplying back reverses it. Mirror: n = O(n − 1).',
            figures: [
              {
                caption: 'The duality mirror: f ≤ c·g on one face, (1/c)·f ≤ g on the other — one inequality, two honest sentences, the threshold shared.',
                svg: alg22DualityMirrorSvg(),
              },
            ],
          },
          {
            q: 'The walk\'s worst bill is T(n) = n(n−1)/2. Derive sandwich constants showing T = Θ(n²) — mirroring the first exhibit\'s method — and explain why the ceiling needs no patience while the floor does.',
            solution: [
              'Take the shape first: $T(n) = \\tfrac{1}{2}n^2 - \\tfrac{1}{2}n$ — the same architecture as the first exhibit, with the lighter rider $-\\tfrac{1}{2}n$.',
              'So, the ceiling: $T(n) \\le \\tfrac{1}{2}n^2$ for every positive $n$, because the rider $-\\tfrac{1}{2}n$ only subtracts — $c_2 = \\tfrac{1}{2}$ is honest from the start, exactly as in the exhibit.',
              'Now, the floor with $c_1 = \\tfrac{1}{4}$: the claim $\\tfrac{1}{4}n^2 \\le \\tfrac{1}{2}n^2 - \\tfrac{1}{2}n$ rearranges to $\\tfrac{1}{4}n^2 \\ge \\tfrac{1}{2}n$, that is $n \\ge 2$.',
              'Check the witness: at $n = 2$ the bill is $1$ test and the band is $\\tfrac{1}{4}(4) = 1$ — equality — and past it the quarter-multiple stays below forever.',
              'Hence $T = \\Theta(n^2)$ with $c_1 = \\tfrac{1}{4}$, $c_2 = \\tfrac{1}{2}$, $n_0 = 2$ — and the lesson of the exhibit repeats: subtracting riders give honest ceilings instantly and honest floors only eventually.',
            ],
            answer: 'T = ½n² − ½n: c₂ = ½ needs no threshold (the rider subtracts); c₁ = ¼ needs n ≥ 2 — T = Θ(n²).',
          },
          {
            q: 'A colleague proves T(n) = O(n³) for the worst bill and calls it “the running time of insertion sort”. Price exactly what is true, what is missing, and what the tight verdict is.',
            solution: [
              'Take the claim itself: $n(n-1)/2 \\le n^3$ for every $n \\ge 1$ — true by one line, and so the $O(n^3)$ sentence is not false.',
              'So, what is missing is tightness: the previous exercise pinned $T = \\Theta(n^2)$, and a method that is $\\Theta(n^2)$ is automatically $O(n^3)$ — upper bounds stack upward through transitivity.',
              'Now, price the looseness: between $n^2$ and $n^3$ sits a factor of $n$ — at the million-key register the loose sentence is a million times too pessimistic, and the two-laptops census prices what such gaps do to decisions.',
              'Check the honest sentence: “the worst case of the insertion walk is $\\Theta(n^2)$” — case, notation, shape, with the reversed register as the witness that makes the ceiling tight.',
              'Hence the verdict: the colleague\'s claim is true and useless — the tight verdict is Θ(n²), and “the running time” without a case and without tightness is not a claim an analysis can act on.',
            ],
            answer: 'True but loose: T ≤ n³ holds for n ≥ 1, yet T = Θ(n²); only the Θ-class pins, and the case must be named.',
          },
          {
            q: 'Given f(n) = ½n² − 3n, answer the exam three-liner cold: the O-side with its constants, the Ω-side with its constants, and the Θ weld — naming where each constant came from.',
            solution: [
              'Take the O-side: $f \\le \\tfrac{1}{2}n^2$ for every positive $n$ — the subtracting-rider argument — witnesses $c = \\tfrac{1}{2}$, $n_0 = 1$.',
              'So, the Ω-side: the banked exhibit verified $\\tfrac{1}{4}n^2 \\le f$ only past the patient witness $n_0 = 22$ — witnesses $c = \\tfrac{1}{4}$, $n_0 = 22$, the naive $n_0 = 10$ having failed at $25 > 20$.',
              'Now, the weld: the sandwich theorem takes $n_0 = \\max(1, 22) = 22$, and the assembled sandwich $\\tfrac{1}{4}n^2 \\le \\tfrac{1}{2}n^2 - 3n \\le \\tfrac{1}{2}n^2$ holds for all $n \\ge 22$.',
              'Check where each constant came from: the ceiling from the leading term plus a subtracting rider; the floor from the engine-verified witness after an honest failure taught the threshold.',
              'Hence the three-liner: $O(n^2)$ with $c = \\tfrac{1}{2}$; $\\Omega(n^2)$ with $c = \\tfrac{1}{4}$, $n_0 = 22$; $\\Theta(n^2)$ — the tight verdict, constants on the table.',
            ],
            answer: 'O(n²) c = ½ from n₀ = 1; Ω(n²) c = ¼ from the verified n₀ = 22; Θ(n²) — the weld at n₀ = 22.',
          },
        ],
      },
    ],
  },
]
