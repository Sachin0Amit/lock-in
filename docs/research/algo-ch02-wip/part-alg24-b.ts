import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 67 · algorithms ch.2 · seat 2.4 — part B: the base-change  */
/*  SVG builder (DLD slate palette) + the middle third of the lesson  */
/*  blocks (the base-irrelevance law, the handy conversion and its     */
/*  honesty, and the floor/ceiling census).                            */
/* ------------------------------------------------------------------ */

/* Body figure — the base-change ladder: lg and log₁₀ of the same
   billion register as two bars of different length — with the constant
   multiple that links them priced between the bars (lg 10 = 29.90/9
   = 3.32), the same Θ class. */
function alg24BaseChangeSvg(): string {
  const x0 = 210, unit = 20, y0 = 100
  const bar = (y: number, name: string, val: string, len: number, color: string, note: string): string =>
    `<text x="200" y="${y + 19}" text-anchor="end" font-size="12.5" font-weight="700" fill="${color}">${name}</text>` +
    `<rect x="${x0}" y="${y}" width="${len * unit}" height="34" rx="5" fill="${color}" opacity="0.14"/>` +
    `<rect x="${x0}" y="${y}" width="${len * unit}" height="34" rx="5" fill="none" stroke="${color}" stroke-width="1.4"/>` +
    `<text x="${x0 + len * unit + 10}" y="${y + 22}" font-size="13" font-weight="700" fill="#1e293b">${val}</text>` +
    `<text x="700" y="${y + 22}" font-size="11.5" fill="#64748b">${note}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 330" role="img" aria-label="The base-change ladder on the billion-title register: the base-2 logarithm reads 29.90 and the base-10 logarithm reads 9 — two bars of different length joined by a constant multiple, since lg of n equals log base 10 of n times lg of 10, and lg of 10 prices at 29.90 divided by 9, which is 3.32. Changing the base multiplies by a constant: inside Big-Theta the base of a logarithm is invisible." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE BASE-CHANGE LADDER — one register, two units, one Θ class</text>
  <text x="470" y="48" text-anchor="middle" font-size="12" fill="#64748b">log₁₀(n) = lg(n) / lg(10) — and lg(10) is a constant, priced below</text>
  ${bar(78, 'lg 10⁹ — base 2', '29.90', 29.9, '#2563eb', 'the halving unit')}
  ${bar(158, 'log₁₀ 10⁹ — base 10', '9', 9, '#059669', 'the decimal unit')}
  <rect x="210" y="218" width="598" height="56" rx="8" fill="#e2e8f0"/>
  <text x="509" y="242" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">the constant that links them: lg(10) = 29.90 / 9 = 3.32</text>
  <text x="509" y="262" text-anchor="middle" font-size="11.5" fill="#64748b">so lg n = 3.32 × log₁₀ n at every register — a constant factor, invisible inside Θ</text>
</svg>`
}

export const blocks24b: Block[] = [
  {
    kind: 'heading',
    text: 'The base-irrelevance law: one class, any base',
  },
  {
    kind: 'para',
    text: 'A fair question now arrives, and it arrives in every classroom: logarithms *of what base*? Base two, base ten, base $e$ — the numbers differ, so which one does the census mean? The honest answer is the most useful identity in the lesson: **changing the base multiplies by a constant**. The base-change identity reads $\\log_b(n) = \\lg(n) / \\lg(b)$, and $\\lg(b)$ is a constant — it depends on the two bases, not on $n$ — so every logarithm on $n$ is a constant multiple of every other. The bar figure prices it on the billion register: $\\lg 10^9 = 29.90$ while $\\log_{10} 10^9 = 9$ — and the constant linking them is itself one step from the pair, $\\lg 10 = 29.90 / 9 = 3.32$, so $\\lg n = 3.32 \\times \\log_{10} n$ at every register. The natural logarithm joins the same family with its own constant — every base reads the same curve in its own unit, forever.',
  },
  {
    kind: 'derivation',
    title: 'The base-change identity derived from the power law',
    statement: 'Show that $\\log_{10}(n) = \\lg(n) / \\lg(10)$, and price the constant.',
    steps: [
      {
        label: 'Name the unknown',
        formula: '\\lg 10 = ?',
        explanation: 'Write the base-ten unit as the unknown: the power law prices any power of ten as a multiple of it — $\\lg 10^9 = 9 \\cdot \\lg 10$, whatever the constant is.',
      },
      {
        label: 'Pin it from the billion register',
        formula: '\\lg 10 = 29.90 / 9 = 3.32',
        explanation: 'The census holds $\\lg 10^9 = 29.90$, so $9 \\cdot \\lg 10 = 29.90$ and the constant prices at $3.32$ — one division, no tables, no memorisation.',
      },
      {
        label: 'Generalise to any base',
        formula: '\\log_b(n) = \\lg(n) / \\lg(b)',
        explanation: 'The same argument runs for any base $b$: the power law turns $\\lg b^k$ into $k \\cdot \\lg b$, so measuring in base $b$ instead of base 2 divides by the constant $\\lg b$ — the identity, derived rather than declared.',
      },
    ],
    result: 'Every base is every other base times a constant — $\\log_b(n) = \\lg(n)/\\lg(b)$ — and the constant itself prices from one pinned register: $\\lg 10 = 3.32$.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The identity priced at the million register',
    steps: [
      'Take the million register and its decimal unit: $\\log_{10} 10^6 = 6$ — the exponent itself, priced definitionally.',
      'So, apply the identity: $\\lg 10^6 = 6 \\times 3.32 = 19.93$ — and the census row pins exactly $19.93$, the derived and the banked agreeing to the hundredth.',
      'Now, run the same move at the billion register: $\\log_{10} 10^9 = 9$, so $\\lg 10^9 = 9 \\times 3.32 = 29.90$ — the pin again.',
      'Check the meaning: a base is a *unit*, not a shape — measuring the same register in halves, decades or natural units changes the number and never the growth class.',
      'Hence the identity is a conversion rate, and the conversion rate is itself one honest division away whenever two registers are banked.',
    ],
  },
  {
    kind: 'para',
    text: 'Inside the growth-class language of the previous lesson, the consequence is immediate and is the reason this book writes "log" inside $O(\\cdot)$ without ever naming a base: constant multiples are exactly what $\\Theta$ forgives, so $\\lg n$, $\\ln n$ and $\\log_{10} n$ all sit in the **same class** $\\Theta(\\log n)$ — the base is invisible. The house conventions keep the symbols tidy anyway: **lg** means base two (the halving convention — every divide-and-discard method in the book pays base-two logs naturally), **ln** means base $e$ (the calculus pole), and a bare **log** means "any base — the claim is base-free". When an exam answer names a base inside a growth claim, the base is either a mistake or a distractor; the class does not care.',
  },
  {
    kind: 'para',
    text: 'The house conventions earn their keep by matching the pole each part of the discipline lives in. **lg**, base two, is the analysis convention — halving is what divide-and-conquer does, so the exponent the methods actually walk is base two, and every census row of this chapter is priced in it. **ln**, base $e$, is the calculus pole — continuous growth, compound interest, and the mathematics of the continuous limit that Stirling\'s honesty rides. **log**, no base named, is the base-free claim — it appears inside $O(\\cdot)$ and $\\Theta(\\cdot)$ precisely because the class forgives the constant. An exam answer that pins a base inside a growth claim is answering a question the class never asked; an answer that *needs* a base — a halving count, a tree height — should say lg and say why.',
  },
  {
    kind: 'figure',
    caption: 'The base-change ladder on the billion register: lg = 29.90 and log₁₀ = 9, joined by the constant lg(10) = 29.90/9 = 3.32 — any base, one Θ(log n) class.',
    svg: alg24BaseChangeSvg(),
  },
  {
    kind: 'heading',
    text: 'The handy conversion, and its honesty',
  },
  {
    kind: 'para',
    text: 'One field tool deserves its licence and its limits in the same breath. Because $2^{10} = 1{,}024 \\approx 10^3$, every factor of a thousand in $n$ costs about ten halvings, so $\\lg(n) \\approx 3 \\cdot \\log_{10}(n)$ — a conversion you can run in your head at a whiteboard. Priced on the billion register: the handy form gives $\\lg 10^9 \\approx 3 \\times 9 = 27$, while the true value is $29.90$. The estimate is **a field tool** — right to within ten percent, free of all computation — and the exact value is **the pin**: when a census row, a halving count, or a numerical answer is on the line, the 29.90 is what you write. The honest habit is to mark which one you are using: "about twenty-seven by the handy conversion" against "29.90 exactly" — two different tools, both named, neither wearing the other\'s badge.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The rounding trap in the handy conversion',
    text: 'The handy conversion\'s small error compounds as $n$ grows: each additional factor of ten in $n$ adds a true $\\lg 10 \\approx 3.32$ halvings but the handy form only credits $3$. At $n = 10^9$ the drift is already $29.90 - 27 = 2.9$ looks; at $n = 10^{12}$ it is nearly $4$. Never let the handy form inside a floor: $\\lfloor 27 \\rfloor + 1 = 28$ *understates* the billion-register halving count, which is honestly 30 — an estimator that rounds a bound downward is a bug wearing a shortcut\'s clothes.',
  },
  {
    kind: 'heading',
    text: 'The floor/ceiling census: the notation the chapter owes',
  },
  {
    kind: 'para',
    text: 'The halving census has been writing $\\lfloor \\lg n \\rfloor + 1$ since the first section, and the brackets deserve their own census — they appear in nearly every chapter of this book, and objective papers sample them cold. The **floor** $\\lfloor x \\rfloor$ is the greatest integer at or below $x$; the **ceiling** $\\lceil x \\rceil$ is the least integer at or above $x$. Priced on the worked pairs: $\\lfloor 2.7 \\rfloor = 2$ and $\\lceil 2.1 \\rceil = 3$ — the ordinary direction — and the negative pairs where every error lives: $\\lfloor -2.7 \\rfloor = -3$ (down, not to $-2$) and $\\lceil -2.1 \\rceil = -2$ (up, not to $-3$). The floor answers "how many whole units fit"; the ceiling answers "how many whole units cover".',
  },
  {
    kind: 'para',
    text: 'Two census facts make the brackets safe to use. First, the halving count uses the floor *plus one* for a structural reason, not a taste: $\\lg n$ halvings is a real-valued bound, but a clerk performs a whole number of looks — an integral count must **cover** the real bound, and "how many whole looks cover $\\lg n$ halvings plus the survivor" is exactly $\\lfloor \\lg n \\rfloor + 1$. Second, the brackets do not commute with arithmetic, and the honest inequality chain pins their non-commutativity: $\\lfloor x \\rfloor + \\lfloor y \\rfloor \\le \\lfloor x + y \\rfloor \\le \\lceil x + y \\rceil \\le \\lceil x \\rceil + \\lceil y \\rceil$. Priced: $\\lfloor 2.7 \\rfloor + \\lfloor 2.7 \\rfloor = 4$ while $\\lfloor 5.4 \\rfloor = 5$ — the floor of a sum can exceed the sum of the floors, and the exam bench loves precisely this trap.',
  },
  {
    kind: 'para',
    text: 'A working discipline keeps the brackets where they belong: **floor early only when the remainder cannot recombine**. The halving census floors the whole bound, never each look separately; the mod census floors the whole quotient; the bracket chain is the standing warning that flooring two quantities and adding can overstate a bill by one whole unit — the drift that cost nothing at $\\lfloor 2.7 \\rfloor$ alone but a full look at $\\lfloor 2.7 \\rfloor + \\lfloor 2.7 \\rfloor$. In every later chapter the rule repeats verbatim: total first, brackets once, and any arithmetic between totals done outside the brackets.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. The negative trap, priced',
    steps: [
      'Take the four worked pairs in the census order: $\\lfloor 2.7 \\rfloor = 2$ — down; $\\lceil 2.1 \\rceil = 3$ — up; and then the two where every error lives.',
      'So, price the negative floor: $\\lfloor -2.7 \\rfloor$ goes *down* to $-3$, not up to $-2$ — the floor is the greatest integer at or *below*, and $-3 \\le -2.7$ while $-2 > -2.7$.',
      'Now, price the negative ceiling: $\\lceil -2.1 \\rceil$ goes *up* to $-2$, not down to $-3$ — the ceiling is the least integer at or *above*, and $-2 \\ge -2.1$ while $-3 < -2.1$.',
      'Check the memory rule that survives the trap: the floor never rises and the ceiling never falls, whatever the sign — the names describe the *direction of travel from the value*, not the sign of the answer.',
      'Hence the four pairs 2 / 3 / $-3$ / $-2$ — and the bracket chain of the next paragraph is the law that keeps them honest in arithmetic.',
    ],
  },
  {
    kind: 'para',
    text: 'One more reading of the $+1$, because it recurs in every chapter that counts. The halving count is a *cover* question — how many whole looks cover a real-valued bound — and cover questions belong to the ceiling family, not the floor family alone. On registers that are not powers of two the two languages agree: $\\lceil \\lg 1{,}000 \\rceil = \\lceil 9.9658 \\rceil = 10 = \\lfloor 9.9658 \\rfloor + 1$. On exact powers of two the ceiling reads one lower — $\\lceil \\lg 16 \\rceil = 4$ — and the census\'s $+1$ pays the survivor\'s examining look the ceiling alone would skip. The formula $\\lfloor \\lg n \\rfloor + 1$ is the honest merge of both readings: floor the bound, then cover the remainder and the survivor with one explicit look.',
  },
  {
    kind: 'para',
    text: 'With the brackets owned, the halving census closes cleanly at every register this book prices: sixteen titles pay at most $\\lfloor 4 \\rfloor + 1 = 5$ looks; a thousand pay $\\lfloor 9.9658 \\rfloor + 1 = 10$; a million pay $\\lfloor 19.93 \\rfloor + 1 = 20$; a billion pay $\\lfloor 29.90 \\rfloor + 1 = 30$ — and the next doubling adds exactly one, forever. The slow miracle is now a formula with its notation priced. What remains is the lesson\'s last and deepest census: the asymmetry between this quiet row and the exponential that mirrors it — and the factorial, whose logarithm already outruns the linear row while the function itself outruns everything.',
  },
]
