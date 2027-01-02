
// ---------------------------------------------------------------------------
// seat 22 part part-alg22-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 67 · algorithms ch.2 · seat 2.2 ‘Asymptotic Notation:        */
/*  Big-Oh Honestly, Definitions Priced’ — part A: the two part-A      */
/*  SVG builders (DLD slate palette) + the first third of the         */
/*  lesson blocks (the opening from step counts to classes, the O      */
/*  definition priced, the Omega mirror, and the Theta sandwich        */
/*  with its own exhibit).                                             */
/* ------------------------------------------------------------------ */

/* Body figure — the sandwich: one n-axis with f(n) = ½n² − 3n
   squeezed between c₁·g = ¼n² and c₂·g = ½n² past the verified
   witness n₀ = 22 (the naive n₀ = 10 failed: 25 > 20). */
function alg22SandwichSvg(): string {
  const x0 = 90, x1 = 880, yBase = 250, yTop = 70
  const nMax = 60, valMax = 1800
  const px = (n: number): number => x0 + (n / nMax) * (x1 - x0)
  const py = (v: number): number => yBase - (v / valMax) * (yBase - yTop)
  const path = (f: (n: number) => number, from: number, to: number): string => {
    let d = ''
    for (let n = from; n <= to; n += 1) {
      d += `${n === from ? 'M' : ' L'} ${px(n).toFixed(1)} ${py(f(n)).toFixed(1)}`
    }
    return d
  }
  const f = (n: number): number => 0.5 * n * n - 3 * n
  const lo = (n: number): number => 0.25 * n * n
  const hi = (n: number): number => 0.5 * n * n
  let hold = ''
  for (let n = 22; n <= nMax; n += 2) {
    hold += `<rect x="${px(n)}" y="${py(hi(n))}" width="${px(n + 2) - px(n)}" height="${py(lo(n)) - py(hi(n))}" fill="#2563eb" opacity="0.10"/>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 330" role="img" aria-label="The Theta sandwich: the curve f of n equals one half n squared minus three n, drawn between the dashed lower curve one quarter n squared and the dashed upper curve one half n squared. To the right of the verified witness n zero equals 22 the curve stays inside the band, shaded light; to its left the curve dips below the lower dashed curve — the naive n zero equals 10 failed because one quarter of 100 makes 25, which is greater than f of 10 equals 20." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE SANDWICH — ½n² − 3n held between ¼n² and ½n²</text>
  <line x1="${x0}" y1="${yBase}" x2="${x1}" y2="${yBase}" stroke="#64748b" stroke-width="1.5"/>
  <line x1="${x0}" y1="${yBase}" x2="${x0}" y2="${yTop - 14}" stroke="#64748b" stroke-width="1.5"/>
  <text x="${x1 - 8}" y="${yBase + 22}" text-anchor="end" font-size="12" fill="#64748b">n</text>
  ${hold}
  <path d="${path(f, 2, nMax)}" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <path d="${path(lo, 2, nMax)}" fill="none" stroke="#059669" stroke-width="1.6" stroke-dasharray="6 4"/>
  <path d="${path(hi, 2, nMax)}" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="6 4"/>
  <line x1="${px(22)}" y1="${yTop - 8}" x2="${px(22)}" y2="${yBase}" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="3 3"/>
  <text x="${px(22)}" y="${yTop - 14}" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">n₀ = 22 (the verified witness)</text>
  <text x="${px(4)}" y="${py(lo(50)) + 18}" text-anchor="start" font-size="12.5" font-weight="700" fill="#2563eb" paint-order="stroke" stroke="#ffffff" stroke-width="3">f(n) = ½n² − 3n</text>
  <text x="${px(4)}" y="${py(lo(50)) + 36}" text-anchor="start" font-size="11" fill="#059669" paint-order="stroke" stroke="#ffffff" stroke-width="3">c₁g = ¼n² beneath · c₂g = ½n² above</text>
  <circle cx="${px(10)}" cy="${py(f(10))}" r="4.5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/>
  <text x="${px(2)}" y="${yBase + 22}" text-anchor="start" font-size="11.5" fill="#dc2626">n = 10: f = 20 &lt; 25 = ¼n² — the naive n₀ fails</text>
</svg>`
}

/* Body figure — the three bands: O, Omega and Theta as three labelled
   regions over the same pair of curves, one panel per notation. */
function alg22ThreeBandsSvg(): string {
  const panel = (cx: number, title: string, region: string, color: string, draw: 'O' | 'OMEGA' | 'THETA'): string => {
    const gx = cx - 130, gy = 110, gw = 260, gh = 150
    const px = (n: number): number => gx + (n / 20) * gw
    const py = (v: number): number => gy + gh - (v / 220) * gh
    let art = ''
    if (draw === 'O' || draw === 'THETA') {
      let band = ''
      for (let n = 10; n <= 20; n += 1) {
        band += `<rect x="${px(n)}" y="${py(6 * n)}" width="${px(n + 1) - px(n)}" height="${py(0) - py(6 * n)}" fill="${color}" opacity="0.10"/>`
      }
      art += band
      art += `<path d="M ${px(2)} ${py(200)} L ${px(6)} ${py(70)} L ${px(10)} ${py(30)} L ${px(20)} ${py(6)}" fill="none" stroke="#2563eb" stroke-width="1.8"/>`
      art += `<path d="M ${px(0)} ${py(6)} L ${px(20)} ${py(198)}" fill="none" stroke="${color}" stroke-width="1.5" stroke-dasharray="5 4"/>`
      art += `<line x1="${px(10)}" y1="${gy + gh}" x2="${px(10)}" y2="${gy}" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>`
    }
    if (draw === 'OMEGA' || draw === 'THETA') {
      let band = ''
      for (let n = 10; n <= 20; n += 1) {
        band += `<rect x="${px(n)}" y="${py(3 * n)}" width="${px(n + 1) - px(n)}" height="${py(0) - py(3 * n)}" fill="#059669" opacity="0.10"/>`
      }
      art += band
      art += `<path d="M ${px(2)} ${py(190)} L ${px(6)} ${py(66)} L ${px(10)} ${py(28)} L ${px(20)} ${py(4)}" fill="none" stroke="#2563eb" stroke-width="1.8"/>`
      art += `<path d="M ${px(0)} ${py(3)} L ${px(20)} ${py(99)}" fill="none" stroke="#059669" stroke-width="1.5" stroke-dasharray="5 4"/>`
      if (draw === 'OMEGA') {
        art += `<line x1="${px(10)}" y1="${gy + gh}" x2="${px(10)}" y2="${gy}" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>`
      }
    }
    if (draw === 'THETA') {
      art += `<path d="M ${px(2)} ${py(195)} L ${px(6)} ${py(68)} L ${px(10)} ${py(29)} L ${px(20)} ${py(5)}" fill="none" stroke="#2563eb" stroke-width="1.8"/>`
    }
    return `<g>
      <text x="${cx}" y="${gy - 40}" text-anchor="middle" font-size="13.5" font-weight="700" fill="${color}">${title}</text>
      <text x="${cx}" y="${gy - 20}" text-anchor="middle" font-size="11.5" fill="#64748b">${region}</text>
      <rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="none" stroke="#94a3b8" stroke-width="1.2"/>
      <line x1="${gx}" y1="${gy + gh}" x2="${gx + gw}" y2="${gy + gh}" stroke="#64748b" stroke-width="1.2"/>
      ${art}
      <text x="${gx + gw - 4}" y="${gy + gh + 16}" text-anchor="end" font-size="11.5" fill="#64748b">n →</text>
      <text x="${px(10.4)}" y="${gy + gh + 16}" text-anchor="start" font-size="11.5" fill="#64748b">n₀</text>
    </g>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 340" role="img" aria-label="The three bands of asymptotic notation as three panels over one pair of curves. Big-Oh: past n zero the curve f stays at or below a constant multiple c times g — the upper band. Big-Omega: past n zero the curve f stays at or above a constant multiple c times g — the lower band. Big-Theta: past n zero the curve f stays between c one times g and c two times g — both bands at once, the tight sandwich." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE THREE BANDS — one pair of curves, three honest claims</text>
  <text x="470" y="46" text-anchor="middle" font-size="12" fill="#64748b">every claim holds only past its n₀ — “eventually”, never “everywhere”</text>
  ${panel(165, 'O — the upper band', 'f stays at or below c·g', '#dc2626', 'O')}
  ${panel(470, 'Ω — the lower band', 'f stays at or above c·g', '#059669', 'OMEGA')}
  ${panel(775, 'Θ — both bands at once', 'c₁g ≤ f ≤ c₂g', '#2563eb', 'THETA')}
</svg>`
}

export const blocks22a: Block[] = [
  {
    kind: 'heading',
    text: 'From counting steps to naming growth: why three names',
  },
  {
    kind: 'para',
    text: 'Our last lesson ended with a price waiting for its name. Feed the register its keys backwards — Sara’s six keys, [47, 33, 91, 28, 55, 12], turned around — and the walk’s while line pays $n(n-1)/2$ tests. That is fifteen tests at six keys. Fifteen tests, for six keys — watch that bill explode as the shelf grows. That quadratic spine is the whole reason one method loses to another. But a claim like "about $n^2$ steps, eventually, up to a constant factor" is doing three jobs at once. A careful discipline refuses to let one symbol carry three meanings. *About* is a two-sided claim: no better and no worse. *Eventually* admits the claim may be false on small inputs. It demands a threshold after which it holds. *Up to a constant factor* forgives the coefficient and the lower-order terms. Each half-truth on its own — the ceiling, the floor, the tight sandwich — is useful enough to deserve its own name. This lesson prices all three honestly.',
  },
  {
    kind: 'para',
    text: 'The three names are **Big-Oh**, **Big-Omega** and **Big-Theta**, written $O$, $\\Omega$, $\\Theta$. Big-Oh is an "at most" promise. Big-Omega is an "at least" promise. Big-Theta is both at once. And the census to carry from the start is the exam bench’s own three-liner: **$O$ bounds from above, $\\Omega$ bounds from below, $\\Theta$ pins from both sides**. Before the definitions arrive, notice what each is *for*. The worst case of the insertion walk is a ceiling claim: no input of size $n$ costs more than $n(n-1)/2$ tests. The sorted register’s $n-1$ tests are a floor claim: no input of size $n$ can cost less. When the two claims meet on the same shape, the class is tight. That meeting is the sandwich this lesson draws.',
  },
  {
    kind: 'heading',
    text: 'O, priced: the ceiling and its two dials',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The O census (the set definition, banked)',
    text: 'For a given function $g(n)$, $O(g(n))$ is the **set** of functions $f(n)$ for which there exist **positive constants $c$ and $n_0$** such that $0 \\le f(n) \\le c \\cdot g(n)$ **for all $n \\ge n_0$**. In five-year-old words: pick a multiple of $g$ and a starting line; past that line, $f$ never climbs above the multiple again. Read the definition as a promise with two dials. Dial one: choose a multiple $c$ of $g$. Dial two: choose a threshold $n_0$. Past the threshold, $f$ never again rises above the multiple. The claim is *eventual* — nothing is said about small $n$. And it is *up to a constant* — the coefficient of $g$ is forgiven.',
  },
  {
    kind: 'para',
    text: 'Exams price this set in two ways, so learn both readings now. Reading one — a bound on a **function**: $n^2 + 10n = O(n^2)$. Why? Past $n_0 = 10$, the little rider $10n$ never again reaches the leading $n^2$. And one multiple — $c = 2$, say — covers the whole pair forever. Reading two — a bound on an **algorithm**: "insertion sort’s worst case is $O(n^2)$". That means some function of that shape caps every input’s cost from above. It is the blanket of the previous lesson, now with its constants on the table. Both readings survive the same audit: show your constants, then check the inequality past your threshold. No constants, no proof. The numbers are part of the claim, not decoration.',
  },
  {
    kind: 'para',
    text: 'A small census table now holds the three claims side by side, with the witnesses this book will actually price. Read each row as one full sentence with blanks filled: *such-and-such a function makes the such-and-such claim, with these constants, past this threshold*. The witnesses are all ours. One is the second example of this lesson. One is the sorted register of the previous lesson. One is the sandwich curve that opened this seat.',
  },
  {
    kind: 'table',
    caption: 'The three notations at a glance — what each one promises, the shape of its rule, and the witness this chapter checks by hand.',
    head: ['notation', 'the honest claim', 'the definition’s shape', 'our witness'],
    rows: [
      ['O', 'at most, eventually — the ceiling', '0 ≤ f(n) ≤ c·g(n) for all n ≥ n₀', '2n² + 3n + 1 ≤ 4n² from n₀ = 4'],
      ['Ω', 'at least, eventually — the floor', '0 ≤ c·g(n) ≤ f(n) for all n ≥ n₀', 'the sorted bill n − 1 ≥ ½n from n₀ = 2'],
      ['Θ', 'trapped between multiples — the tight sandwich', '0 ≤ c₁g(n) ≤ f(n) ≤ c₂g(n) for all n ≥ n₀', '½n² − 3n between ¼n² and ½n² from n₀ = 22'],
    ],
  },
  {
    kind: 'para',
    text: 'One habit, before the definitions deepen: never write a bound sentence without its witnesses in reach. The three-liner of the exam bench — O above, Ω below, Θ tight — is not three facts to memorise. It is three *audits* you can perform. A bound without its witnesses is a promise without a date. Every audit ends at the same place: a constant or two, a threshold, and a check that the inequality holds past it. The rest of the lesson is that audit done honestly four times. Twice, a naive witness fails and gets repaired. Watch each repair closely — it is the heart of the whole game.',
  },
  {
    kind: 'heading',
    text: 'Ω, priced: the floor in the mirror',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The Ω census (the set definition, banked)',
    text: 'For a given function $g(n)$, $\\Omega(g(n))$ is the **set** of functions $f(n)$ for which there exist **positive constants $c$ and $n_0$** such that $0 \\le c \\cdot g(n) \\le f(n)$ **for all $n \\ge n_0$**. In five-year-old words: pick a multiple of $g$ and a starting line; past that line, $f$ never falls *under* the multiple again. This is $O$ seen in a mirror. Lower bounds are the honesty devices of the subject — they stop a "fast" claim from being wishful. And the classic one is already banked: the sorted register’s $n - 1$ tests say the walk’s best case is $\\Omega(n)$. No method that must look at every key can do better than constant work per key.',
  },
  {
    kind: 'para',
    text: 'There is a second, sneakier Ω-sentence hiding inside that banked floor, and it deserves daylight because the exam bench loves it. Here is the little secret. The best case is the *friendliest* input’s bill. Every other input costs at least as much. Can you see why? So a floor on the best case is automatically a floor on **every** input. The sentence "the walk’s best case is $\\Omega(n)$" upgrades, free of charge, to "the walk’s running time — no case named, the blanket over all inputs — is $\\Omega(n)$". Now watch how the two directions flow. Upper bounds flow from the worst case downward over all inputs. Lower bounds flow from the best case upward over all inputs. And the walk’s honest two-sided dossier reads: every input costs at most $O(n^2)$ tests, and every input costs at least $\\Omega(n)$ tests. Neither sentence alone says what a *typical* input costs. That gap — between the blanket ceiling and the blanket floor — is exactly where the three-case discipline of the previous lesson lives.',
  },
  {
    kind: 'heading',
    text: 'Θ, priced: the sandwich — the honest "about"',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The Θ census (the set definition, banked)',
    text: 'For a given function $g(n)$, $\\Theta(g(n))$ is the **set** of functions $f(n)$ for which there exist **positive constants $c_1$, $c_2$ and $n_0$** such that $0 \\le c_1 \\cdot g(n) \\le f(n) \\le c_2 \\cdot g(n)$ **for all $n \\ge n_0$**. In five-year-old words: the curve is caught in a sandwich — under a top slice, over a bottom slice, both slices the same shape $g$ — and past the threshold it can escape neither. This is what "about $g$" honestly means. Not approximately equal. Not eventually equal. Eventually trapped between constant multiples, forever.',
  },
  {
    kind: 'figure',
    caption: 'Our own sandwich, drawn: f(n) = ½n² − 3n held between c₁g = ¼n² and c₂g = ½n² past the verified witness n₀ = 22. Left of the witness the curve dips under the lower dashed line. Why? The naive n₀ = 10 fails, because ¼·100 = 25 exceeds f(10) = 20.',
    svg: alg22SandwichSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Checking the sandwich on our own curve',
    steps: [
      'Take our own curve $f(n) = \\tfrac{1}{2}n^2 - 3n$ — a quadratic with a subtracting rider. Its shape matches the insertion walk’s worst bill $n(n-1)/2 = \\tfrac{1}{2}n^2 - \\tfrac{1}{2}n$, only with a heavier fee.',
      'So, try the sandwich with the leading-coefficient pair: $c_2 = \\tfrac{1}{2}$ on top and $c_1 = \\tfrac{1}{4}$ beneath, both against $g(n) = n^2$.',
      'Now, verify both sides at an honest witness: at $n_0 = 22$ the curve reads $\\tfrac{1}{2}(484) - 66 = 176$, the lower multiple reads $\\tfrac{1}{4}(484) = 121$, and the upper multiple reads $\\tfrac{1}{2}(484) = 242$ — and $121 \\le 176 \\le 242$ holds.',
      'Check the failure that taught the witness its value: the naive $n_0 = 10$ attempt fails on the lower side. At ten, $\\tfrac{1}{4}(100) = 25$ while $f(10) = 20$ — the curve still sits *below* its lower band, the $-3n$ rider still dragging.',
      'Hence $\\tfrac{1}{2}n^2 - 3n \\in \\Theta(n^2)$ with the constants $c_1 = \\tfrac{1}{4}$, $c_2 = \\tfrac{1}{2}$, $n_0 = 22$ — engine-verified for every $n \\ge 22$. The moral: the constants and the threshold are part of the proof. They are chosen, checked, and reported — never waved at.',
    ],
  },
  {
    kind: 'para',
    text: 'One subtlety of this example deserves a second look, because it recurs in every sandwich you will ever verify. The upper side needed no patience at all. For every positive $n$, $f(n) = \\tfrac{1}{2}n^2 - 3n \\le \\tfrac{1}{2}n^2$, because the subtracting rider only ever lowers the curve. So the upper multiple can sit right at the leading coefficient, $c_2 = \\tfrac{1}{2}$, from a small $n_0$. All the patience went to the *lower* side. There, the same subtracting rider pulls the curve under small multiples of $n^2$ until $n$ grows enough for the $n^2$ term to take charge. Sandwiches with heavy subtracting riders gain honest ceilings quickly and honest floors only eventually. That is precisely why the definition demands both constants *and* the threshold.',
  },
  {
    kind: 'figure',
    caption: 'The three bands over one pair of curves: past n₀, O keeps f at or below c·g, Ω keeps f at or above c·g, and Θ keeps f between c₁g and c₂g — both bands at once, the tight sandwich.',
    svg: alg22ThreeBandsSvg(),
  },
  {
    kind: 'para',
    text: 'The three panels close the lesson’s first arc, and the census they draw is worth saying in one breath: $O$ is the ceiling, $\\Omega$ is the floor, $\\Theta$ is the room between them. Now notice what every panel shares — and every definition demands: the vertical line at $n_0$. None of the three claims is a promise about all $n$. Each is a promise about *eventually*. Drawing that threshold on every picture is what keeps "eventually" honest instead of decorative. The next third prices the second example — the upper bound whose naive threshold *fails*, and the honest recompute that repairs it. Then comes the theorem that ties the sandwich to the two one-sided bounds. And then the mirror rule that examiners love to ask in either direction.',
  },
]

// ---------------------------------------------------------------------------
// seat 22 part part-alg22-b.ts
// ---------------------------------------------------------------------------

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
  <text x="100" y="270" text-anchor="start" font-size="11.5" font-weight="700" fill="#dc2626">n = 1: 6 &gt; 4 — the naive n₀ = 1 fails here</text>
  <circle cx="${px(4)}" cy="${py(f(4))}" r="4.5" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>
  <text x="100" y="290" text-anchor="start" font-size="11.5" font-weight="700" fill="#059669">n = 4: 45 ≤ 64 — the witness holds</text>
  <text x="${px(10)}" y="${yBase + 22}" text-anchor="start" font-size="12.5" font-weight="700" fill="#2563eb">f(n) = 2n² + 3n + 1</text>
  <text x="${px(13)}" y="128" text-anchor="start" font-size="12.5" font-weight="700" fill="#059669">c·g = 4n², c = 4</text>
</svg>`
}

export const blocks22b: Block[] = [
  {
    kind: 'heading',
    text: 'The second example: a naive witness, caught failing',
  },
  {
    kind: 'para',
    text: 'The first example taught that constants are part of the proof. The second teaches that the *threshold* is part of the proof too — and it teaches by getting caught. The claim is the classical one: $2n^2 + 3n + 1 = O(n^2)$. The tempting shortcut says: "the leading term is $2n^2$, which is at most a constant times $n^2$, so done". But the shortcut hides two decisions. *Which* constant? And *from where*? Price it honestly, and the hiding stops.',
  },
  {
    kind: 'para',
    text: 'Try the lazy witness first: $c = 4$, $n_0 = 1$. The check asks one question — does $2n^2 + 3n + 1 \\le 4n^2$ hold for **every** $n \\ge 1$? At $n = 1$ the claim reads $2 + 3 + 1 \\le 4$, that is, $6 \\le 4$ — **false**. The naive witness fails at the very first point it was supposed to cover. Why? The riders $3n + 1$ — exactly the terms the growth-class language promises to forgive — are still heavier than the gap between $2n^2$ and $4n^2$ when $n$ is small. The definition does not forgive early misbehaviour. It only promises that misbehaviour *ends*. So here is the honest repair: keep $c = 4$ and move the threshold to $n_0 = 4$. There the claim reads $2(16) + 12 + 1 = 45 \\le 64 = 4(16)$ — true — and the engine confirms the inequality for **every** $n \\ge 4$. The two dials work together. With this pair, the curve never again rises above the multiple. Past the witness, the shaded band of the figure below *is* the claim.',
  },
  {
    kind: 'figure',
    caption: 'The second example: 2n² + 3n + 1 against 4n². The naive n₀ = 1 fails at its first covered point — 6 > 4. The honest witness n₀ = 4 holds (45 ≤ 64), and the band past it is the claim, held forever.',
    svg: alg22ExhibitTwoSvg(),
  },
  {
    kind: 'para',
    text: 'Two morals, both banked. First: a growth-class claim is a *verifiable* claim. A sceptic may demand your constants and your threshold. At every point past the threshold, the inequality must hold — not merely at a few sampled points. Second: the riders are forgiven only *eventually*. Between $n = 1$ and $n = 4$ the curve breaks through ceilings. The analysis does not deny it. It declines to care. The whole technology argument — the fifty-thousand-times gaps of the previous lesson — lives in what happens for large $n$. And for large $n$, the riders are noise. "Eventually" is not a hand-wave. It is a line on the graph, with its number on it.',
  },
  {
    kind: 'heading',
    text: 'The sandwich theorem: Θ is O and Ω glued together',
  },
  {
    kind: 'derivation',
    title: 'The Θ theorem, derived both ways',
    statement: 'Show that $f(n) = \\Theta(g(n))$ if and only if $f(n) = O(g(n))$ and $f(n) = \\Omega(g(n))$.',
    steps: [
      {
        label: 'The sandwich, split',
        explanation: 'Suppose $f = \\Theta(g)$: there are $c_1, c_2, n_0$ with $c_1 g \\le f \\le c_2 g$ for all $n \\ge n_0$. Look at the right half of the sandwich: $f \\le c_2 g$. That is *already* an $O$-claim, with constants $c_2, n_0$. Now the left half: $c_1 g \\le f$. That is *already* an $\\Omega$-claim, with constants $c_1, n_0$. Both one-sided memberships fall out of the sandwich with zero extra work.',
      },
      {
        label: 'The two sides, welded',
        explanation: 'Now suppose $f = O(g)$ with constants $c_2, n_2$ and $f = \\Omega(g)$ with constants $c_1, n_1$. Set $n_0 = \\max(n_1, n_2)$. Past the larger threshold, *both* one-sided inequalities hold at once. So $c_1 g \\le f \\le c_2 g$ for all $n \\ge n_0$. The sandwich is assembled from the two halves, with the patience of both thresholds combined.',
      },
      {
        label: 'Why the max matters',
        explanation: 'The two one-sided claims may turn honest at different thresholds. The second example’s upper claim needed $n_0 = 4$; a lower claim on the same curve might settle earlier or later. The sandwich inherits the *later* of the two. A claim is only as eventual as its slowest half.',
      },
    ],
    result: 'The ceiling and the floor agree on the shape, and the sandwich is theirs: $c_1 g \\le f \\le c_2 g$, the two one-sided bounds welded at $n_0 = \\max(n_1, n_2)$ — and that is exactly $f = \\Theta(g)$.',
  },
  {
    kind: 'para',
    text: 'The theorem is the working analyst’s favourite shortcut, and you use whichever direction is cheaper. Most often the two one-sided claims are easy. An upper bound comes from eyeballing a loop. A lower bound comes from exhibiting one expensive input. The theorem then welds them into the tight class — without ever drawing the sandwich’s two constants directly. Our first example now closes cleanly both ways. The ceiling holds with $c_2 = \\tfrac{1}{2}$ from the start; the subtracting rider only lowers. The floor holds with $c_1 = \\tfrac{1}{4}$ once $n \\ge 22$. And the theorem converts the pair into $\\tfrac{1}{2}n^2 - 3n = \\Theta(n^2)$ — the same verdict the sandwich verified directly.',
  },
  {
    kind: 'para',
    text: 'The same weld closes the dossier this chapter opened on the walk itself, and it is worth watching it close — the pattern repeats in every algorithm chapter to come. The worst bill $T(n) = n(n-1)/2 = \\tfrac{1}{2}n^2 - \\tfrac{1}{2}n$ has the exact architecture of our first example: a leading quadratic, a lighter subtracting rider. The ceiling side is free. The rider only subtracts, so $T(n) \\le \\tfrac{1}{2}n^2$ from the start. The floor side needs one rearrangement: $\\tfrac{1}{4}n^2 \\le T(n)$ exactly when $n \\ge 2$. The theorem welds the pair. The walk’s **worst case is $\\Theta(n^2)$**, and the exercises price the sandwich fully. Now notice what the language just bought us. Chapter 1 needed two laptops and a trillion steps to *say* the quadratic method loses. This lesson says it in three symbols, carries the proof in two constants, and hands the whole claim to the sorting chapter as a banked fact.',
  },
  {
    kind: 'heading',
    text: 'The duality theorem: one bound in the mirror',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The duality census (banked, CLRS theorem 3.1)',
    text: 'For any two functions $f(n)$ and $g(n)$: $f(n) = O(g(n))$ **if and only if** $g(n) = \\Omega(f(n))$. In five-year-old words: one "at most" sentence, read from the other end, becomes an "at least" sentence. The proof is one reflection. Take $f \\le c \\cdot g$ for all $n \\ge n_0$ and rearrange it, term for term: $\\tfrac{1}{c} f \\le g$. That is an $\\Omega$-claim about $g$ against $f$, with constant $\\tfrac{1}{c}$ and the same threshold. Upper bounds and lower bounds are the same information, read from opposite ends of the inequality.',
  },
  {
    kind: 'para',
    text: 'When does the mirror earn its keep? Whenever one direction is easier to see than the other. Saying "every input costs at most $n(n-1)/2$ tests" is an $O$-claim about the walk. By duality, it is the same sentence as "$n^2$ is $\\Omega$ of the walk’s cost". Examiners happily ask the question from either end. They expect you to recognise the reflection. So build a working habit: when a bound question feels stuck, flip it through the mirror. Then check whether the flipped sentence is one you have already banked.',
  },
  {
    kind: 'heading',
    text: 'What each symbol can and cannot do, and one confession',
  },
  {
    kind: 'para',
    text: 'The three notations carry a small census of algebraic properties, and objective papers sample it directly. So learn it, one property at a time. $O$ is **transitive**: $f = O(g)$ and $g = O(h)$ imply $f = O(h)$, because the constants multiply through. $O$ is **reflexive**: $f = O(f)$, with $c = 1$. But $O$ is **not symmetric**: $n = O(n^2)$ is true, while $n^2 = O(n)$ is false. So $O$ cannot be an equivalence. $\\Theta$, holding from both sides, *is* an equivalence relation: reflexive, symmetric and transitive. It partitions the growth world into honest "same shape" classes. And the mirror of duality reads as **transpose symmetry**: $f = O(g)$ exactly when $g = \\Omega(f)$. That is the one property relating two different notations, rather than one notation to itself.',
  },
  {
    kind: 'table',
    caption: 'The property census — what each notation can do, and the one property that bridges two of them.',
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
    text: 'Read the census honestly and it tells you what each notation is *for*. **Transitivity** makes $O$ the working tool for stacking claims. A bound on a loop body composes with a bound on the loop count into a bound on the whole program. The composition is legal precisely because the constants multiply through. Reflexivity is the sanity check: no function is a stranger to its own class. Symmetry — or its failure — is the classification question. Only $\\Theta$ sorts functions into same-shape families. That is why the bench asks for the tight verdict, never the one-sided one, when it asks for "the" complexity. And the transpose bridge is the translator’s tool. It converts a sentence you have into a sentence you need, at the cost of one division.',
  },
  {
    kind: 'para',
    text: 'One confession closes the middle third. Writing $f(n) = O(g(n))$ is, strictly, an abuse of notation. Here is why. $O(g(n))$ is a *set*. The equal sign points the wrong way. The honest full form is membership: $f(n) \\in O(g(n))$ — exactly how this lesson has been quietly writing. The community keeps the equal sign anyway. It is lighter on the page and unambiguous in context. But the exam bench knows the trap hiding inside it: the "=" is one-way. From $2n^2 + 3n + 1 = O(n^2)$ you may not "subtract" to conclude anything about $O(n^2) - 2n^2$. The set-membership reading forbids the algebra the equal sign appears to license. So know the convention. Keep it. And never let it write a cheque the definitions will not cash.',
  },
]

// ---------------------------------------------------------------------------
// seat 22 part part-alg22-c.ts
// ---------------------------------------------------------------------------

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
    text: 'The exam census: three lines and one trap',
  },
  {
    kind: 'para',
    text: 'Objective papers price this lesson through two standing questions. The first is the three-liner, asked cold: state the bound each notation gives. The bench answer, worth memorising as three lines: **Big-Oh gives the upper bound; Big-Omega gives the lower bound; Big-Theta gives the tight bound**. Keep the set definitions behind each line ready, in case the paper turns verbal. The second is the trap, and it catches the hasty every year: *"$O$" is not the tight bound*. Saying "this algorithm is $O(n^2)$" makes no promise that $n^2$ is its shape. It only says some constant multiple of $n^2$ eventually dominates it. That would still be true if the algorithm were linear. A linear method is honestly $O(n^2)$; it is also honestly $O(n)$. Exactly one of those is the tight verdict, and only $\\Theta$ pins it. When a paper asks "which of these is the tightest true bound", it is asking for the $\\Theta$. The distractors are the true-but-loose $O$-claims.',
  },
  {
    kind: 'para',
    text: 'Now read the same trap from the algorithm side. Our insertion walk is $O(n^2)$ — true, and tight *as a worst-case claim*, because the reversed register genuinely costs $n(n-1)/2$. The walk is also $O(n^3)$ — equally true, and uselessly loose. And the sorted register shows the walk’s *best* case is $\\Theta(n)$ — a different tight class on a different case. A running-time sentence is honest only when all three are named: the case, the notation, and the witness. The bench version of that discipline is this lesson’s close: **case, notation, shape**. Say which input you price. Say which bound you claim. Exhibit the constants when asked.',
  },
  {
    kind: 'heading',
    text: 'The language is honest; the growth table is next',
  },
  {
    kind: 'para',
    text: 'The calculus now has its grammar. The previous lesson minted the unit — one tick under the RAM census, counted by frequency. This lesson minted the sentence: a bound, read honestly, with its constants and its threshold on the table. Between them they cover *how to count* and *how to claim*. What is still missing is the vocabulary the claims are made in — the actual growth families, each priced at real input sizes. The prices are striking. The quadratic family pays 10,000 steps at a hundred keys, and 100,000,000 steps at ten thousand keys. The lg row of the next lesson’s census reads 3, 7, 10, 13, 17, 20 across its six sizes. The n lg n row — the linearithmic family — reads 33, 664, 9,966, 132,877, 1,660,964, 19,931,569. Numbers like those make "quadratic" and "linearithmic" call real numbers to mind. The next lesson builds that table and trains it: the census of growth rates, the doubling test that reveals a class from two timings, and the one-second census that turns a class into a job-size estimate. There the step counts of chapter 1 and the symbols of this lesson meet their arithmetic. That is where our story goes next.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'O-notation', def: 'The ceiling set: f ∈ O(g) when positive constants c and n₀ make 0 ≤ f(n) ≤ c·g(n) for all n ≥ n₀ — an "at most" promise, eventually, up to a constant.' },
      { term: 'Ω-notation', def: 'The floor set: f ∈ Ω(g) when positive constants c and n₀ make 0 ≤ c·g(n) ≤ f(n) for all n ≥ n₀ — an "at least" promise, the mirror of O.' },
      { term: 'Θ-notation', def: 'The tight sandwich: f ∈ Θ(g) when positive constants c₁, c₂ and n₀ make 0 ≤ c₁g(n) ≤ f(n) ≤ c₂g(n) for all n ≥ n₀ — what “about g” honestly means.' },
      { term: 'witness constants', def: 'The pair c and n₀ (or triple c₁, c₂, n₀) that a bound claim must carry — chosen, checked at the threshold, and ready on demand.' },
      { term: 'the Θ theorem', def: 'f = Θ(g) if and only if f = O(g) and f = Ω(g) — the sandwich is welded from the two one-sided bounds at the max of their thresholds.' },
      { term: 'duality (transpose symmetry)', def: 'f = O(g) if and only if g = Ω(f) — one inequality reflected: upper and lower bounds are the same information, read from opposite ends.' },
      { term: 'transitivity', def: 'The property that f = O(g) and g = O(h) imply f = O(h); holds for O, Ω and Θ — the constants multiply through the chain.' },
      { term: 'Θ as an equivalence relation', def: 'Θ is reflexive, symmetric and transitive — so it sorts functions into same-shape classes; O and Ω are reflexive and transitive but not symmetric.' },
      { term: 'the abuse of notation', def: 'Writing f = O(g) for the honest membership f ∈ O(g) — kept for lightness, but one-way: the equal sign licenses no set algebra.' },
      { term: 'the O-trap', def: 'The exam fallacy that an O-bound pins the running time. An O-claim can be true and loose; only Θ pins the tight verdict.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Which option is the honest definition of O(g(n))?',
        options: [
          'The set of f(n) for which positive constants c and n₀ exist with 0 ≤ f(n) ≤ c·g(n) for all n ≥ n₀.',
          'The set of f(n) for which positive constants c and n₀ exist with 0 ≤ c·g(n) ≤ f(n) for all n ≥ n₀.',
          'The set of f(n) equal to g(n) up to a rounding error for all n.',
          'The set of f(n) bounded by g(n) for every n without exception, constants forbidden.',
          'The set of f(n) whose limit as n grows is exactly the limit of g(n).',
        ],
        answer: 0,
        explain: 'The O census is the upper-bound set with exactly two dials: a multiple $c$ and a threshold $n_0$, past which $0 \\le f \\le c \\cdot g$ — option A. Option B is the Ω census read back to front. That is the lower-bound mirror, not the ceiling. Option C invents an "equal up to rounding" reading the definition never states. Θ is closer in spirit — but even Θ says nothing about equality, only about being sandwiched between multiples. Option D forbids the constants and the threshold. Without $n_0$, no interesting bound survives its small-$n$ misbehaviour; without $c$, the definition could not forgive coefficients. Option E appeals to limits the definition never needs. The sandwich cares about being trapped, not about converging.',
      },
      {
        q: 'The sandwich theorem ties the three notations together. Which statement of it is honest?',
        options: [
          'f = Θ(g) if and only if f = O(g) or f = Ω(g) — one side suffices.',
          'f = Θ(g) if and only if f = O(g) and f = Ω(g) — with n₀ the max of the two thresholds.',
          'f = O(g) if and only if f = Θ(g) and f = Ω(g).',
          'f = Θ(g) whenever f = O(g), the Ω side following for free.',
          'f = Θ(g) whenever f = O(g²) — the leading term always supplies the floor.',
        ],
        answer: 1,
        explain: 'The sandwich is both bands at once. $f = \\Theta(g)$ exactly when the ceiling holds ($f = O(g)$, constants $c_2, n_2$) and the floor holds ($f = \\Omega(g)$, constants $c_1, n_1$). The honest threshold is the *later* of the two: $n_0 = \\max(n_1, n_2)$ — option B. Option A weakens the weld to an “or”. That would let any one-sided claim masquerade as tight. Option C reverses the dependency — $O$ is the weakest of the three and cannot sponsor the sandwich. Option D forgets that the floor needs its own patience: our first example’s ceiling held from the start, while its floor needed $n_0 = 22$. Option E is doubly wrong. $O(g^2)$ is merely an upper claim, and floors are never “supplied” by leading terms — they are exhibited.',
      },
      {
        q: 'The example 2n² + 3n + 1 = O(n²) is verified with c = 4, and the threshold moves from a naive n₀ = 1 to n₀ = 4. What does the failed naive witness teach?',
        options: [
          'That the claim 2n² + 3n + 1 = O(n²) is false.',
          'That the threshold is part of the proof: the inequality must hold at every n ≥ n₀, and the riders can beat the gap while n is small.',
          'That c = 4 was the wrong multiple and a larger c would need no threshold.',
          'That lower-order terms must be deleted from the function before any bound is attempted.',
          'That O-claims are checked by sampling a few large values of n.',
        ],
        answer: 1,
        explain: 'The naive $n_0 = 1$ fails at its first covered point — $6 \\le 4$ is false at $n = 1$. The lesson: the threshold is a load-bearing part of the claim. Past it, the inequality must hold at *every* point. Inside it, the riders $3n + 1$ may still outweigh the gap between $2n^2$ and $4n^2$ — option B. Option A overstates the failure. The claim is true with the honest witness $n_0 = 4$. Option C hides the real discipline. A larger $c$ could indeed move the threshold — but that is choosing different constants, not erasing the need for one. The lesson keeps $c = 4$ and repairs $n_0$. Option D invents a deletion rule. The riders are *forgiven*, never deleted; they still exist at $n = 1$ to break naive thresholds. Option E is the anti-method. Verification is for all $n \\ge n_0$, not a sample — the engine-checked example is the standard.',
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
        explain: 'The O-trap, priced. An upper bound says only that some constant multiple of $n^2$ eventually dominates the cost. That would be equally true of a linear method. So the sentence pins nothing about tightness — and only $\\Theta$ does — option D. Option A is the classic over-read the trap exists to catch. Option B smuggles a case claim inside a notation claim. The case must be named separately. On our own walk the worst case is indeed $\\Theta(n^2)$ — but that is extra knowledge, not content of the $O$-sentence. Option C inverts the monotone truth. Any $O(n^2)$ method is *also* honestly $O(n^3)$; upper bounds stack upward. Option E has it backwards on our own witness: the sorted register prices the walk’s best case linear.',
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
        explain: 'The mirror theorem. $f \\le c \\cdot g$ past $n_0$ reflects term for term into $(1/c) \\cdot f \\le g$ past the same $n_0$. So $f = O(g)$ exactly when $g = \\Omega(f)$ — option C. Option A states a symmetry that fails: $O$ is not symmetric, as $n = O(n^2)$ true against $n^2 = O(n)$ false shows. Option B upgrades the reflection to a tight sandwich the theorem never claims. Duality relates two one-sided bounds, not one-sided to tight. Option D is the same sentence written on the same side. It claims $f$ bounds itself below — reflexivity at best, not duality. Option E makes both functions tight against each other. That is a stronger claim than any reflection gives.',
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
            q: 'Verify the second example completely. Show why c = 4 with n₀ = 1 fails, and why c = 4 with n₀ = 4 holds. Then write the full honest claim.',
            solution: [
              'Take the claim with the naive witness: $c = 4$, $n_0 = 1$ asks whether $2n^2 + 3n + 1 \\le 4n^2$ for every $n \\ge 1$.',
              'So, check the very first covered point: at $n = 1$ the left side is $2 + 3 + 1 = 6$ and the right side is $4$ — and $6 \\le 4$ is false.',
              'Now, repair the threshold: at $n = 4$ the left side is $2(16) + 12 + 1 = 45$ and the right side is $4(16) = 64$, and $45 \\le 64$ holds.',
              'Check the rest of the promise: the engine verifies the inequality for every $n \\ge 4$ — the shaded band of the example is the claim.',
              'Hence the honest claim reads $2n^2 + 3n + 1 = O(n^2)$ with constants $c = 4$ and $n_0 = 4$ — the threshold is part of the proof, as the figure below shows panel by panel.',
            ],
            answer: 'Naive: 6 > 4 at n = 1, fails. Honest: c = 4, n₀ = 4 — 45 ≤ 64, and holds for every n ≥ 4.',
            figures: [
              {
                caption: 'The two verification panels: the naive n₀ = 1 fails at its first covered point (6 > 4); the honest witness n₀ = 4 holds (45 ≤ 64). The threshold is part of the proof.',
                svg: alg22ExhibitVerifySvg(),
              },
            ],
          },
          {
            q: 'Check the first example’s sandwich at its witness: c₁ = ¼, c₂ = ½, n₀ = 22 against f(n) = ½n² − 3n. Then show why the naive n₀ = 10 fails.',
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
                caption: 'The sandwich verified as bars: the naive n₀ = 10 fails on the lower side (25 > 20); the witness n₀ = 22 holds (121 ≤ 176 ≤ 242).',
                svg: alg22SandwichVerifySvg(),
              },
            ],
          },
          {
            q: 'Say the three set definitions with their full quantifier chains — O, Ω and Θ. Then name the two claims Θ welds together.',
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
            q: 'On the first example, show that the upper band needs no threshold at all: f(n) = ½n² − 3n ≤ ½n² for every positive n. Then explain why the same argument cannot lower c₂ any further.',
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
            q: 'The sorted register pays the walk n − 1 tests. Exhibit constants showing this bill is Ω(n). Then name the duality-mirror sentence you have also proved.',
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
            q: 'Show that n = O(n²) is true while n² = O(n) is false. Then say what this asymmetry forbids O from being.',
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
            q: 'Chain the census. The banked example gives ½n² − 3n = O(n²) with c = ½, n₀ = 22; and n² = O(n³) holds outright. State the composite claim and its constants, naming the property you used.',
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
            q: 'Write the three-line exam answer for f(n) = 2n² + 3n + 1: the O-side, the Ω-side, and the Θ verdict. Give each line its constants.',
            solution: [
              'Take the O-side first: $2n^2 + 3n + 1 = O(n^2)$ with $c = 4$, $n_0 = 4$ — the banked example, verified panel by panel.',
              'So, the Ω-side: $2n^2 + 3n + 1 \\ge 2n^2$ for every $n \\ge 1$, since the riders are positive — witnesses $c = 2$, $n_0 = 1$.',
              'Now, the Θ verdict by the sandwich theorem: both one-sided claims hold on the same shape, so the weld takes $n_0 = \\max(4, 1) = 4$.',
              'Check the assembled sandwich: for all $n \\ge 4$, $2n^2 \\le 2n^2 + 3n + 1 \\le 4n^2$ — the curve trapped between its leading term and four times it.',
              'Hence the three-liner closes: $O(n^2)$ with $c = 4, n_0 = 4$; $\\Omega(n^2)$ with $c = 2, n_0 = 1$; and $\\Theta(n^2)$ — the tight verdict the bench asks for.',
            ],
            answer: 'O(n²) c = 4, n₀ = 4; Ω(n²) c = 2, n₀ = 1 (the riders are positive); Θ(n²) — the weld at n₀ = 4.',
          },
          {
            q: 'Explain why Θ partitions the growth world into classes while O cannot. Give the two-element witness (n and n²) that shows the difference.',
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
            q: 'Prove the duality theorem in both directions from the definitions. Then use it: state the mirror sentence of “the sorted register\'s bill is Ω(n)”.',
            solution: [
              'Take the forward direction: $f = O(g)$ gives $f(n) \\le c \\cdot g(n)$ for all $n \\ge n_0$ — divide every side by the positive $c$ and the inequality survives as $(1/c) f(n) \\le g(n)$, still for all $n \\ge n_0$.',
              'So, the divided sentence *is* the Ω-definition of $g$ against $f$, with constant $1/c$ and the same threshold — the mirror claim $g = \\Omega(f)$.',
              'Now, the backward direction: $g = \\Omega(f)$ gives $(1/c) f \\le g$ past some threshold — multiply through by $c$ and it reads $f \\le c \\cdot g$, the O-claim, again with the same threshold.',
              'Check the reflection both ways costs nothing but arithmetic — the same inequality, divided or multiplied, is the whole proof; nothing about the functions themselves was used.',
              'Hence the mirror sentence of the sorted floor: “the sorted bill is $\\Omega(n)$” reflects to “$n = O(\\text{sorted bill})$” — the linear shape is bounded above by a constant times the bill. One fact, two sentences, drawn in the mirror figure below.',
            ],
            answer: 'Dividing f ≤ cg by c gives (1/c)f ≤ g — the Ω-claim with the reflected constant and the same n₀; and multiplying back reverses it. Mirror: n = O(n − 1).',
            figures: [
              {
                caption: 'The duality mirror: f ≤ c·g on one face, (1/c)·f ≤ g on the other — one inequality, two honest sentences, one shared threshold.',
                svg: alg22DualityMirrorSvg(),
              },
            ],
          },
          {
            q: 'The walk’s worst bill is T(n) = n(n−1)/2. Derive sandwich constants showing T = Θ(n²), mirroring the first example’s method. Then explain why the ceiling needs no patience while the floor does.',
            solution: [
              'Take the shape first: $T(n) = \\tfrac{1}{2}n^2 - \\tfrac{1}{2}n$ — the same architecture as our first example, with the lighter rider $-\\tfrac{1}{2}n$.',
              'So, the ceiling: $T(n) \\le \\tfrac{1}{2}n^2$ for every positive $n$, because the rider $-\\tfrac{1}{2}n$ only subtracts — $c_2 = \\tfrac{1}{2}$ is honest from the start, exactly as in the example.',
              'Now, the floor with $c_1 = \\tfrac{1}{4}$: the claim $\\tfrac{1}{4}n^2 \\le \\tfrac{1}{2}n^2 - \\tfrac{1}{2}n$ rearranges to $\\tfrac{1}{4}n^2 \\ge \\tfrac{1}{2}n$, that is $n \\ge 2$.',
              'Check the witness: at $n = 2$ the bill is $1$ test and the band is $\\tfrac{1}{4}(4) = 1$ — equality — and past it the quarter-multiple stays below forever.',
              'Hence $T = \\Theta(n^2)$ with $c_1 = \\tfrac{1}{4}$, $c_2 = \\tfrac{1}{2}$, $n_0 = 2$ — and the lesson of the example repeats: subtracting riders give honest ceilings instantly and honest floors only eventually.',
            ],
            answer: 'T = ½n² − ½n: c₂ = ½ needs no threshold (the rider subtracts); c₁ = ¼ needs n ≥ 2 — T = Θ(n²).',
          },
          {
            q: 'A colleague proves T(n) = O(n³) for the worst bill and calls it “the running time of insertion sort”. Say exactly what is true, what is missing, and what the tight verdict is.',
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
            q: 'Given f(n) = ½n² − 3n, answer the exam three-liner cold: the O-side with its constants, the Ω-side with its constants, and the Θ weld. Name where each constant came from.',
            solution: [
              'Take the O-side: $f \\le \\tfrac{1}{2}n^2$ for every positive $n$ — the subtracting-rider argument — witnesses $c = \\tfrac{1}{2}$, $n_0 = 1$.',
              'So, the Ω-side: the banked example verified $\\tfrac{1}{4}n^2 \\le f$ only past the patient witness $n_0 = 22$ — witnesses $c = \\tfrac{1}{4}$, $n_0 = 22$, the naive $n_0 = 10$ having failed at $25 > 20$.',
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
