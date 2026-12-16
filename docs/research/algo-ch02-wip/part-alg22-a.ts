import type { Block } from '../../../src/data/library/types'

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
  <text x="${px(12)}" y="${yBase + 22}" text-anchor="middle" font-size="11.5" fill="#64748b">12</text>
  <text x="${px(30)}" y="${py(f(30)) - 10}" text-anchor="start" font-size="12.5" font-weight="700" fill="#2563eb">f(n) = ½n² − 3n</text>
  <text x="${px(48)}" y="${py(lo(48)) + 16}" text-anchor="start" font-size="12" font-weight="700" fill="#059669">c₁g = ¼n²</text>
  <text x="${px(42)}" y="${py(hi(42)) - 10}" text-anchor="start" font-size="12" font-weight="700" fill="#dc2626">c₂g = ½n²</text>
  <circle cx="${px(10)}" cy="${py(f(10))}" r="4.5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/>
  <text x="${px(10) - 10}" y="${py(f(10)) + 24}" text-anchor="start" font-size="11.5" fill="#dc2626">n = 10: f = 20 &lt; 25 = ¼n² — the naive n₀ fails</text>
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
    text: 'From step counts to growth classes: why three symbols',
  },
  {
    kind: 'para',
    text: 'The previous lesson ended with a law waiting for its name: the reversed register prices the while line at $n(n-1)/2$ tests — fifteen at six keys — and that quadratic spine is the whole reason one method loses to another. But a claim like "about $n^2$ steps, eventually, up to a constant factor" is doing three jobs at once, and a careful discipline refuses to let one symbol carry three meanings. *About* is a two-sided claim: no better and no worse. *Eventually* admits the claim may be false on small inputs and demands a threshold after which it holds. *Up to a constant factor* forgives the coefficient and the lower-order terms. Each of the three half-truths on its own — the ceiling, the floor, the tight sandwich — is useful enough to deserve its own name, and this lesson prices all three honestly.',
  },
  {
    kind: 'para',
    text: 'The three names are Big-Oh, Big-Omega and Big-Theta, written $O$, $\\Omega$, $\\Theta$, and the census you should carry from the start is the exam bench\'s own three-liner: **$O$ bounds from above, $\\Omega$ bounds from below, $\\Theta$ pins from both sides**. Before the definitions arrive, notice what each is *for*. The worst case of the insertion walk is a ceiling claim — no input of size $n$ costs more than $n(n-1)/2$ tests, and the sorted register\'s $n-1$ tests are a floor claim — no input of size $n$ can cost less. When the two claims meet on the same shape, the class is tight, and that meeting is the sandwich this lesson draws.',
  },
  {
    kind: 'heading',
    text: 'O priced: the upper bound with its two constants',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The O census (the set definition, banked)',
    text: 'For a given function $g(n)$, $O(g(n))$ is the **set** of functions $f(n)$ for which there exist **positive constants $c$ and $n_0$** such that $0 \\le f(n) \\le c \\cdot g(n)$ **for all $n \\ge n_0$**. Read it as a promise with two dials: choose a multiple $c$ of $g$, and a threshold $n_0$; past the threshold, $f$ never again rises above the multiple. The claim is *eventual* — nothing is said about small $n$ — and it is *up to a constant* — the coefficient of $g$ is forgiven.',
  },
  {
    kind: 'para',
    text: 'Two readings of the same set are worth pricing immediately, because exams ask both. As a bound on a **function**: $n^2 + 10n = O(n^2)$, since past $n_0 = 10$ the $10n$ rider never again reaches the leading $n^2$, and a single multiple — $c = 2$, say — covers the whole pair. As a bound on an **algorithm**: "insertion sort\'s worst case is $O(n^2)$" means some function of that shape bounds every input\'s cost from above — the blanket of the previous lesson, now with its constants on the table. Both readings survive the same audit: exhibit the constants, verify the inequality past the threshold. No constants, no proof — the numbers are part of the claim, not decoration.',
  },
  {
    kind: 'para',
    text: 'A small census table holds the three claims side by side, with the witnesses this book will actually price. Read each row as a full sentence with blanks filled: *such-and-such a function makes the such-and-such claim, with these constants, past this threshold*. The witnesses are all ours: the second exhibit of this lesson, the sorted register of the previous one, and the sandwich exhibit that opened this seat.',
  },
  {
    kind: 'table',
    caption: 'The three notations at a glance — the claim each makes, the shape of its definition, and the witness this chapter prices for each.',
    head: ['notation', 'the honest claim', 'the definition’s shape', 'our witness'],
    rows: [
      ['O', 'at most, eventually — the ceiling', '0 ≤ f(n) ≤ c·g(n) for all n ≥ n₀', '2n² + 3n + 1 ≤ 4n² from n₀ = 4'],
      ['Ω', 'at least, eventually — the floor', '0 ≤ c·g(n) ≤ f(n) for all n ≥ n₀', 'the sorted bill n − 1 ≥ ½n from n₀ = 2'],
      ['Θ', 'trapped between multiples — the tight sandwich', '0 ≤ c₁g(n) ≤ f(n) ≤ c₂g(n) for all n ≥ n₀', '½n² − 3n between ¼n² and ½n² from n₀ = 22'],
    ],
  },
  {
    kind: 'para',
    text: 'One habit the table should install before the definitions deepen: when you write any bound sentence, write it *with its witnesses in reach*. The three-liner of the exam bench — O above, Ω below, Θ tight — is not three facts to memorise but three *audits* to be able to perform, and every audit ends at the same place: a constant or two, a threshold, and a check that the inequality holds past it. The rest of the lesson is that audit performed honestly four times, twice with a naive witness that fails and gets repaired.',
  },
  {
    kind: 'heading',
    text: 'Ω priced: the lower-bound mirror',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The Ω census (the set definition, banked)',
    text: 'For a given function $g(n)$, $\\Omega(g(n))$ is the **set** of functions $f(n)$ for which there exist **positive constants $c$ and $n_0$** such that $0 \\le c \\cdot g(n) \\le f(n)$ **for all $n \\ge n_0$**. The mirror image of $O$: past the threshold, $f$ never again dips *below* the chosen multiple of $g$. Lower bounds are the honesty devices of the discipline — they are what stop a "fast" claim from being wishful — and the classic one is already banked: the sorted register\'s $n - 1$ tests say the walk\'s best case is $\\Omega(n)$, because no method that must look at every key can do better than constant work per key.',
  },
  {
    kind: 'para',
    text: 'There is a second, subtler Ω-sentence hiding inside that banked floor, and it deserves daylight because the exam bench loves it. The best case is the *friendliest* input\'s bill — but a lower bound on the best case is automatically a lower bound on **every** input, since every input costs at least what the friendliest one costs. So the sentence "the walk\'s best case is $\\Omega(n)$" immediately upgrades to "the walk\'s running time — no case named, the blanket over all inputs — is $\\Omega(n)$". Upper bounds flow from the worst case downward over all inputs; lower bounds flow from the best case upward over all inputs; and the walk\'s honest two-sided dossier therefore reads: every input costs at most $O(n^2)$ tests, every input costs at least $\\Omega(n)$ tests, and neither sentence alone says what a *typical* input costs — that gap, between the blanket ceiling and the blanket floor, is exactly where the three-case discipline of the previous lesson lives.',
  },
  {
    kind: 'heading',
    text: 'Θ priced: the sandwich, and why it is the honest "about"',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The Θ census (the set definition, banked)',
    text: 'For a given function $g(n)$, $\\Theta(g(n))$ is the **set** of functions $f(n)$ for which there exist **positive constants $c_1$, $c_2$ and $n_0$** such that $0 \\le c_1 \\cdot g(n) \\le f(n) \\le c_2 \\cdot g(n)$ **for all $n \\ge n_0$**. The curve is *sandwiched*: past the threshold it stays between a lower multiple and an upper multiple of the same shape $g$. This is what "about $g$" honestly means — not approximately equal, not eventually equal, but eventually trapped between constant multiples, forever.',
  },
  {
    kind: 'figure',
    caption: 'The sandwich drawn on our own exhibit: f(n) = ½n² − 3n held between c₁g = ¼n² and c₂g = ½n² past the verified witness n₀ = 22. Left of the witness the curve dips below the lower dashed line — the naive n₀ = 10 fails because ¼·100 = 25 exceeds f(10) = 20.',
    svg: alg22SandwichSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. The sandwich priced on our own exhibit',
    steps: [
      'Take our own curve $f(n) = \\tfrac{1}{2}n^2 - 3n$ — a quadratic with a subtracting rider, exactly the shape of the insertion walk\'s worst bill $n(n-1)/2 = \\tfrac{1}{2}n^2 - \\tfrac{1}{2}n$, minus a heavier fee.',
      'So, try the sandwich with the leading-coefficient pair: $c_2 = \\tfrac{1}{2}$ on top and $c_1 = \\tfrac{1}{4}$ beneath, both against $g(n) = n^2$.',
      'Now, verify the two sides at an honest witness: at $n_0 = 22$ the curve reads $\\tfrac{1}{2}(484) - 66 = 176$, the lower multiple reads $\\tfrac{1}{4}(484) = 121$, and the upper multiple reads $\\tfrac{1}{2}(484) = 242$ — and $121 \\le 176 \\le 242$ holds.',
      'Check the failure that taught the witness its value: the naive $n_0 = 10$ attempt fails on the lower side, because $\\tfrac{1}{4}(100) = 25$ while $f(10) = 20$ — the curve is still *below* its lower band at ten, the $-3n$ rider still dragging.',
      'Hence $\\tfrac{1}{2}n^2 - 3n \\in \\Theta(n^2)$ with the constants $c_1 = \\tfrac{1}{4}$, $c_2 = \\tfrac{1}{2}$, $n_0 = 22$ — engine-verified for every $n \\ge 22$ — and the exhibit\'s moral: the constants and the threshold are part of the proof, chosen, checked, and reported, never waved at.',
    ],
  },
  {
    kind: 'para',
    text: 'One subtlety of the exhibit is worth a second look, because it recurs in every sandwich you will ever verify. The upper side needed no patience at all: $f(n) = \\tfrac{1}{2}n^2 - 3n \\le \\tfrac{1}{2}n^2$ for every positive $n$, since the subtracting rider only ever lowers the curve — the upper multiple can sit exactly at the leading coefficient, $c_2 = \\tfrac{1}{2}$, from $n_0$ small. All the patience was spent on the *lower* side, where the same subtracting rider pulls the curve under small multiples of $n^2$ until $n$ grows enough for the $n^2$ term to assert itself. Sandwiches with heavy subtracting riders have honest ceilings quickly and honest floors only eventually — which is precisely why the definition demands both constants *and* the threshold.',
  },
  {
    kind: 'figure',
    caption: 'The three bands over one pair of curves: O keeps f at or below c·g past n₀, Ω keeps f at or above c·g past n₀, and Θ keeps f between c₁g and c₂g — the two bands at once, the tight sandwich.',
    svg: alg22ThreeBandsSvg(),
  },
  {
    kind: 'para',
    text: 'The three panels close the lesson\'s first arc, and the census they draw is worth saying in one breath: $O$ is the ceiling, $\\Omega$ is the floor, $\\Theta$ is the room between them. Notice, too, what every panel shares and every definition demands: the vertical line at $n_0$. None of the three claims is a promise about all $n$ — each is a promise about *eventually* — and the discipline of drawing the threshold on every picture is what keeps "eventually" honest instead of decorative. The next third prices the second exhibit — the upper bound whose naive threshold *fails*, and the honest recompute that repairs it — then the theorem that ties the sandwich to the two one-sided bounds, and the mirror rule examiners love to ask in either direction.',
  },
]
