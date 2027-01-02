
// ---------------------------------------------------------------------------
// seat 24 part part-alg24-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 67 · algorithms ch.2 · seat 2.4 ‘Logarithms: the Slow      */
/*  Miracle’ — part A: the two part-A SVG builders (DLD slate          */
/*  palette) + the first third of the lesson blocks (the opening, the  */
/*  three laws priced on worked numbers, the halving census and the    */
/*  slow miracle).                                                     */
/* ------------------------------------------------------------------ */

/* Body figure — the three laws strip: three small panels — product
   to sum, quotient to difference, power out front — each priced on
   worked numbers from the register. */
function alg24ThreeLawsSvg(): string {
  const panel = (cx: number, title: string, formula: string, worked: string[], color: string): string => {
    let art = ''
    for (let i = 0; i < worked.length; i++) {
      art += `<text x="${cx}" y="${128 + i * 26}" text-anchor="middle" font-size="12" fill="#334155">${worked[i]}</text>`
    }
    return `<g>
      <text x="${cx}" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="${color}">${title}</text>
      <text x="${cx}" y="90" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${formula}</text>
      <line x1="${cx - 130}" y1="102" x2="${cx + 130}" y2="102" stroke="#94a3b8" stroke-width="1"/>
      ${art}
    </g>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 300" role="img" aria-label="The three laws of logarithms as three panels, each priced on worked numbers. Products to sums: the log of a product is the sum of the logs. Quotients to differences: the log of a quotient is the difference of the logs. Powers out front: the log of a power carries its exponent out front. Together they turn multiplication into addition, division into subtraction, and exponentiation into multiplication." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE THREE LAWS — the exponent rules, turned inside out</text>
  <text x="470" y="46" text-anchor="middle" font-size="12" fill="#64748b">each panel priced on the register the book already banks</text>
  ${panel(165, 'PRODUCTS → SUMS', 'lg(a · c) = lg(a) + lg(c)', ['lg 16 + lg 8 = 4 + 3 = 7 = lg 128'], '#2563eb')}
  ${panel(470, 'QUOTIENTS → DIFFERENCES', 'lg(a / c) = lg(a) − lg(c)', ['lg 128 − lg 8 = 7 − 3 = 4 = lg 16'], '#059669')}
  ${panel(775, 'POWERS OUT FRONT', 'lg(aˣ) = x · lg(a)', ['lg 8⁵ = 5 · lg 8 = 5 × 3 = 15'], '#7c3aed')}
</svg>`
}

/* Body figure — the billion-title shelf walked: the halving ladder from
   10⁹ titles down to one, closing at 30 looks, with the doubling
   arrow adding a single rung (30 → 31). */
function alg24BillionShelfSvg(): string {
  const rungs = [
    { n: '1,000,000,000', k: 1 }, { n: '500,000,000', k: 2 }, { n: '250,000,000', k: 3 },
    { n: '…', k: -1 }, { n: '1,024', k: 10 }, { n: '512', k: 11 }, { n: '256', k: 12 },
  ]
  let art = ''
  for (const r of rungs) {
    const y = 78 + (r.k === -1 ? 4 : r.k) * 24 - 24
    if (r.k === -1) {
      art += `<text x="330" y="${y + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="#94a3b8">⋮</text>`
      art += `<text x="348" y="${y + 2}" font-size="11" fill="#64748b">looks 4 to 9 halve the range again</text>`
    } else {
      art += `<rect x="60" y="${y - 14}" width="230" height="20" rx="4" fill="#e2e8f0"/>`
      art += `<text x="175" y="${y}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${r.n}</text>`
      art += `<text x="310" y="${y}" font-size="11.5" fill="#64748b">look ${r.k} leaves ${(r.k === 1 ? '500,000,000' : r.k === 2 ? '250,000,000' : r.k === 3 ? '125,000,000' : r.k === 10 ? '512' : r.k === 11 ? '256' : '128')} titles live</text>`
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 360" role="img" aria-label="The billion-title shelf walked: halving from a billion titles, each look halves the live range — a billion to 500 million to 250 million, down through the powers of two, until look 30 examines the one surviving title. The doubling arrow to the right shows the slow miracle: a shelf of two billion titles needs only one more look, thirty-one, not double the work." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE BILLION-TITLE SHELF WALKED — 30 looks, floor(lg 10⁹) + 1</text>
  ${art}
  <text x="620" y="150" font-size="12.5" font-weight="700" fill="#2563eb">the slow miracle:</text>
  <text x="620" y="170" font-size="12" fill="#334155">a shelf of TWO billion titles</text>
  <text x="620" y="188" font-size="12" fill="#334155">needs one more look — 31 —</text>
  <text x="620" y="206" font-size="12" fill="#334155">not double the clerk\'s day.</text>
  <rect x="620" y="222" width="150" height="34" rx="6" fill="#2563eb" opacity="0.14"/>
  <rect x="620" y="222" width="150" height="34" rx="6" fill="none" stroke="#2563eb" stroke-width="1.4"/>
  <text x="695" y="244" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">30 → 31 looks</text>
  <text x="620" y="288" font-size="11.5" fill="#64748b">the only functions in the census that behave</text>
  <text x="620" y="304" font-size="11.5" fill="#64748b">this way are logarithms — which is why every</text>
  <text x="620" y="320" font-size="11.5" fill="#64748b">halving-and-discard method in the book pays here</text>
</svg>`
}

export const blocks24a: Block[] = [
  {
    kind: 'heading',
    text: 'The strangest row in the census',
  },
  {
    kind: 'para',
    text: 'Sit with the census table one more time and find its strangest entry. Here is the strange part, in plain numbers. The input grew from 10 titles through 100, 1,000, 10,000 and 100,000 up to 1,000,000 — a hundred-thousandfold leap. The $\\lg$ row only climbed 3, 7, 10, 13, 17, 20. Meanwhile the linearithmic row — the $n \\lg n$ row — raced 33, 664, 9,966, 132,877, 1,660,964, 19,931,569. Do you see the strangeness? No other row behaves like the $\\lg$ row. The linear row tracked the input step for step. The quadratic row exploded past the page. This one barely noticed. That quiet row is the **logarithm** — the “how many halvings?” counter this chapter already uses. It is the **slowest-growing useful function in computing**. *Slowest-growing* means it climbs less than any other helpful function as inputs grow. And *useful* is the whole story: there are slower functions, but none of them prices a method anyone runs. The logarithm does. Every halving hunt, every balanced tree, every divide-and-discard scheme in this book pays exactly this bill. This lesson prices the miracle properly: its three laws, its base-change identity, its halving census, and the exponential asymmetry it lives inside.',
  },
  {
    kind: 'para',
    text: 'The miracle has a one-sentence preview, banked since chapter 1: *doubling the shelf adds one look*. Can a bill really grow that slowly? Watch the quartet. Sixteen titles cost at most five looks. A million titles cost at most twenty. A *billion* titles cost at most thirty. Now compare the linear hunt: its bill doubles when the shelf doubles. That contrast is the entire technological case for the halving methods. But the sentence deserves arithmetic, and the arithmetic deserves laws. Both are coming.',
  },
  {
    kind: 'para',
    text: 'Why do *halving* methods pay the logarithm and nothing else? Because a halving method buys its progress in factors of two. One look halves the live range. A second look halves the remainder. After $k$ looks the method has covered $2^k$ candidates. The coverage *doubles* per look. So the look count needed to cover $n$ candidates is exactly the exponent that doubles up to $n$: the logarithm. That is the structure behind every method that will charge this bill in later chapters — binary search on the sorted shelf, the balanced trees of the Data Structures book, the divide-and-conquer recurrences of chapter 3. It is also why the census row is *useful*, not merely quiet. Any method whose coverage doubles per step pays base-two logarithms. No other bill fits. The coverage argument pins the base as firmly as it pins the class.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The log is what structure costs',
    text: 'The halving hunt only pays its twenty looks because the shelf is **sorted** — lined up smallest to largest. Sortedness is what lets one comparison discard half the candidates lawfully. You have met this before. Sara keeps her library shelf tidy in the sorting lesson, and her six keys $[47, 33, 91, 28, 55, 12]$ had to be sorted before any such trick could ride them. An unsorted shelf cannot halve. Every look leaves every candidate possible, and the hunt degrades to the linear family. So here is a pattern the whole book rides: **structure buys speed**. Sortedness buys the logarithm. Balanced-ness will buy it again for insertion. The hashing chapter will buy constant time with a different structure entirely. Whenever a method claims a census row faster than linear, ask the honest question: what structure is it spending?',
  },
  {
    kind: 'heading',
    text: 'The three log laws, priced on worked numbers',
  },
  {
    kind: 'para',
    text: 'The logarithm is the exponent rule turned inside out. You already own the rule: $2^4 \\cdot 2^3 = 2^7$ — multiply the powers, add the exponents. The three laws below are that same rule, translated. The **product law**: $\\lg(a \\cdot c) = \\lg(a) + \\lg(c)$ — multiplication inside becomes addition outside. Priced on the register: $\\lg 16 + \\lg 8 = 4 + 3 = 7$, and $2^7 = 128$ confirms the verdict from the other side. The **quotient law**: $\\lg(a / c) = \\lg(a) - \\lg(c)$ — division inside becomes subtraction outside. Priced: $\\lg 128 - \\lg 8 = 7 - 3 = 4 = \\lg 16$. The **power law**: $\\lg(a^x) = x \\cdot \\lg(a)$ — the exponent comes out front. Priced: $\\lg 8^5 = 5 \\cdot \\lg 8 = 5 \\times 3 = 15$. Each law is one honest step from $2^4 \\cdot 2^3 = 2^{4+3}$, read backwards.',
  },
  {
    kind: 'figure',
    caption: 'The three laws as three panels: products to sums (lg 16 + lg 8 = 7 = lg 128), quotients to differences (lg 128 − lg 8 = 4 = lg 16), powers out front (lg 8⁵ = 5 × 3 = 15). The exponent rules, turned inside out.',
    svg: alg24ThreeLawsSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. The three log laws, priced on the register',
    steps: [
      'Take the product law on the register\'s own values: $\\lg 16 + \\lg 8 = 4 + 3 = 7$. The exponent side confirms it — $2^4 \\cdot 2^3 = 2^7 = 128$. So the verdict reads $\\lg 128$.',
      'So, the quotient law: $\\lg 128 - \\lg 8 = 7 - 3 = 4$, and $128 / 8 = 16 = 2^4$. The difference of the logs is the log of the quotient.',
      'Now, the power law: $\\lg 8^5 = 5 \\cdot \\lg 8 = 5 \\times 3 = 15$, and $8^5 = 2^{15} = 32{,}768$. The exponent hops out front and multiplies.',
      'Check the unity beneath the three. Each law is $2^a \\cdot 2^b = 2^{a+b}$ (or its quotient and power siblings), read backwards. One exponent rule. Three log laws. Zero new facts.',
      'Hence the working kit for every log computation this book will ever price. Multiply outside? Add inside. Divide outside? Subtract inside. Power outside? Multiply out front.',
    ],
  },
  {
    kind: 'para',
    text: 'One worked number deserves the full honesty treatment. It is the law\'s most common exam appearance. What is $\\lg 1{,}000$? The exact answer is $9.9658\\ldots$ — not a clean integer. Why not? Because 1,000 is not a power of two. $2^9 = 512$ and $2^{10} = 1{,}024$ bracket it, and the true exponent sits between nine and ten, much closer to ten. The census quotes the honest 10 *after rounding*. That distinction is load-bearing. When a halving count needs an integer answer, the *floor* is what the law actually pays — nine full halvings from 1,000, plus the one look that examines the survivor. The rounding is a reporting choice the census names, never hides.',
  },
  {
    kind: 'derivation',
    title: 'Where the decimal 9.9658 comes from',
    statement: 'Price $\\lg 1{,}000$ exactly enough to see why it is not a whole number.',
    steps: [
      {
        label: 'Bracket the register',
        explanation: 'Two powers of two bracket it: $2^9 = 512$ and $2^{10} = 1{,}024$ — one below $1{,}000$, one above. So $\\lg 1{,}000$ lies strictly between 9 and 10.',
      },
      {
        label: 'Find where inside the bracket',
        explanation: 'It sits far closer to the top. $1{,}024$ misses $1{,}000$ by only $24$ titles, while $512$ misses it by $488$. So the true exponent sits near $10$, at the pinned $9.9658$.',
      },
      {
        label: 'Read the two honest forms',
        explanation: 'Rounded to the nearest integer, the verdict is $10$ — the census row\'s quote. Floored, it is $9$ — the count of *full* halvings. That is what the halving census pays before its final examining look.',
      },
    ],
    result: '$\\lg 1{,}000 = 9.9658\\ldots$ — rounded to the census row\'s $10$, floored to the halving count\'s $9$, and the $+1$ look examined separately.',
  },
  {
    kind: 'heading',
    text: 'The halving census: floor(lg n) + 1',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The halving census (engine-pinned)',
    text: 'Halving a live range from $n$ down to one takes **at most $\\lfloor \\lg n \\rfloor + 1$ looks**. In five-year-old words: cut the pile in half, again and again, and count the cuts — then add one more look for the last lonely title waiting to be examined. The pinned quartet: $n = 16$ gives $\\lfloor \\lg 16 \\rfloor + 1 = 4 + 1 = 5$ looks (the banked shelf of chapter 1); $n = 1{,}000$ gives $\\lfloor 9.9658 \\rfloor + 1 = 10$; $n = 10^6$ gives $\\lfloor 19.93 \\rfloor + 1 = 20$; $n = 10^9$ gives $\\lfloor 29.90 \\rfloor + 1 = 30$. The floor exists because a *whole number of looks* must cover the real-valued bound. And the $+1$ exists because after the last halving there is still one surviving title to examine.',
  },
  {
    kind: 'figure',
    caption: 'The billion-title shelf walked: each look halves the live range — a billion to 500 million to 250 million, down through the powers of two to look 30. The doubling arrow shows the slow miracle: two billion titles need only 31 looks.',
    svg: alg24BillionShelfSvg(),
  },
  {
    kind: 'para',
    text: 'Now read the census\'s two census-words carefully. Each is doing legal work. **Doubling adds exactly one**: from a million titles to two million, the worst case grows from 20 looks to 21. From a *billion* to two billion, from 30 to 31. Try it anywhere: 100,000,000 titles pay 27 looks, and doubling pays 28 — one more, never twice. No other family in the census behaves this way under doubling. That is the whole reason “log” is the honest price of every halving-and-discard method in the book. **The +1 is not decoration**: the floor alone counts the halvings, and the halvings only reduce the range to one. The final surviving title still has to be looked at, or the clerk cannot report it. A method that stops at the floor is one look short of honest.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The sixteen-title ladder, walked rung by rung',
    steps: [
      'Take the banked shelf of chapter 1 and walk it. Look 1 at the middle leaves $8$ candidates. Look 2 leaves $4$. Look 3 leaves $2$. Look 4 leaves $1$. Look 5 examines that survivor.',
      'So, the ladder reads $16 \\to 8 \\to 4 \\to 2 \\to 1 \\to$ found — five looks. And $\\lfloor \\lg 16 \\rfloor + 1 = 4 + 1 = 5$ prices it in closed form.',
      'Now, check the exact power: $16$ is a power of two, so the halvings land *exactly* on one survivor. Four halvings — then the fifth look does the examining.',
      'Check the non-power contrast: at $1{,}000$ titles the halvings fall from $1.95$ to $0.98$ across the tenth look. No exact landing — and the same $+1$ covers the crossing.',
      'Hence the census quartet\'s first entry, walked in full: the formula, the ladder, and the survivor\'s examining look. All in one register the book already owns.',
    ],
  },
  {
    kind: 'para',
    text: 'The two census-words together price the miracle in perspective. Between the sixteen-title shelf of chapter 1 and a shelf holding every book a great library system owns — a billion titles — the worst-case bill grew from five looks to thirty. The shelf grew by a factor of sixty-two and a half million. The bill grew by a factor of six. Sixty-two and a half million times the shelf, six times the work — can you feel how strange that is? The next lesson\'s divide-and-conquer methods will lean on exactly this ladder. The one after that\'s balanced trees will charge it for every insertion. The logarithm is not one row of the census. It is the working budget of half the book.',
  },
]

// ---------------------------------------------------------------------------
// seat 24 part part-alg24-b.ts
// ---------------------------------------------------------------------------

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
    text: 'A fair question now arrives, and it arrives in every classroom: logarithms *of what base*? Base two, base ten, base $e$ — the numbers differ, so which one does the census mean? Try your own height first. Measure it in centimetres. Then measure it in inches. The number changes. How tall you are does not. Logarithms work the same way, and the honest answer is the most useful identity in the lesson: **changing the base multiplies by a constant**. The **base-change identity** reads $\\log_b(n) = \\lg(n) / \\lg(b)$, and $\\lg(b)$ is a constant — it depends on the two bases, not on $n$. So every logarithm on $n$ is a constant multiple of every other. The bar figure prices it on the billion register: $\\lg 10^9 = 29.90$ while $\\log_{10} 10^9 = 9$. The constant linking them is itself one step from the pair: $\\lg 10 = 29.90 / 9 = 3.32$. So $\\lg n = 3.32 \\times \\log_{10} n$ at every register. The natural logarithm joins the same family with its own constant. Every base reads the same curve in its own unit, forever.',
  },
  {
    kind: 'derivation',
    title: 'The base-change identity derived from the power law',
    statement: 'Show that $\\log_{10}(n) = \\lg(n) / \\lg(10)$, and price the constant.',
    steps: [
      {
        label: 'Name the unknown',
        formula: '\\lg 10 = ?',
        explanation: 'Write the base-ten unit as the unknown. The power law prices any power of ten as a multiple of it: $\\lg 10^9 = 9 \\cdot \\lg 10$, whatever the constant turns out to be.',
      },
      {
        label: 'Pin it from the billion register',
        formula: '\\lg 10 = 29.90 / 9 = 3.32',
        explanation: 'The census holds $\\lg 10^9 = 29.90$. So $9 \\cdot \\lg 10 = 29.90$, and the constant prices at $3.32$. One division. No tables. No memorising.',
      },
      {
        label: 'Generalise to any base',
        formula: '\\log_b(n) = \\lg(n) / \\lg(b)',
        explanation: 'The same argument runs for any base $b$. The power law turns $\\lg b^k$ into $k \\cdot \\lg b$. So measuring in base $b$ instead of base 2 divides by the constant $\\lg b$. The identity — derived, not declared.',
      },
    ],
    result: 'Every base is every other base times a constant: $\\log_b(n) = \\lg(n)/\\lg(b)$. And the constant prices from one pinned register: $\\lg 10 = 3.32$.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The identity priced at the million register',
    steps: [
      'Take the million register and its decimal unit: $\\log_{10} 10^6 = 6$. The exponent itself, priced straight from the definition.',
      'So, apply the identity: $\\lg 10^6 = 6 \\times 3.32 = 19.93$. The census row pins exactly $19.93$ — derived and banked agree to the hundredth.',
      'Now, run the same move at the billion register: $\\log_{10} 10^9 = 9$, so $\\lg 10^9 = 9 \\times 3.32 = 29.90$. The pin again.',
      'Check the meaning: a base is a *unit*, not a shape. Halves, decades, natural units — the number changes, and the growth class never does.',
      'Hence the identity is a conversion rate. And the rate is one honest division away, whenever two registers are banked.',
    ],
  },
  {
    kind: 'para',
    text: 'Inside the growth-class language of the previous lesson, the consequence is immediate. It is why this book writes “log” inside $O(\\cdot)$ without ever naming a base. Constant multiples are exactly what $\\Theta$ forgives. So $\\lg n$, $\\ln n$ and $\\log_{10} n$ all sit in the **same class** $\\Theta(\\log n)$ — the base is invisible. In a growth claim, only $\\Theta$ pins the truth; the base is a unit, not a fact. The house conventions keep the symbols tidy anyway. **lg** means base two — the halving convention; every divide-and-discard method in the book pays base-two logs naturally. **ln** means base $e$ — the calculus pole. And a bare **log** means “any base — the claim is base-free”. When an exam answer names a base inside a growth claim, the base is either a mistake or a distractor. The class does not care.',
  },
  {
    kind: 'para',
    text: 'The house conventions earn their keep by matching the pole each part of the discipline lives in. **lg**, base two, is the analysis convention. Halving is what divide-and-conquer does. So the exponent the methods actually walk is base two, and every census row of this chapter is priced in it. **ln**, base $e$, is the calculus pole — continuous growth, compound interest, and the mathematics of the continuous limit that Stirling\'s honesty rides. **log**, no base named, is the base-free claim. It appears inside $O(\\cdot)$ and $\\Theta(\\cdot)$ precisely because the class forgives the constant. Growth-class answers want only Θ pins — a named base adds a fact the class cannot even hear. An exam answer that pins a base inside a growth claim is answering a question the class never asked. An answer that *needs* a base — a halving count, a tree height — should say lg and say why.',
  },
  {
    kind: 'figure',
    caption: 'The base-change ladder on the billion register: lg = 29.90 and log₁₀ = 9, joined by the constant lg(10) = 29.90/9 = 3.32. Any base — one Θ(log n) class.',
    svg: alg24BaseChangeSvg(),
  },
  {
    kind: 'heading',
    text: 'The handy conversion, and its honesty',
  },
  {
    kind: 'para',
    text: 'One field tool deserves its licence and its limits in the same breath. Start from a near-miss you can check: $2^{10} = 1{,}024 \\approx 10^3$. A thousand is almost a power of two. So every factor of a thousand in $n$ costs about ten halvings, and that gives $\\lg(n) \\approx 3 \\cdot \\log_{10}(n)$ — a conversion you can run in your head at a whiteboard. Priced on the billion register: the handy form gives $\\lg 10^9 \\approx 3 \\times 9 = 27$, while the true value is $29.90$. The estimate is **a field tool** — right to within ten percent, free of all computation. The exact value is **the pin**. When a census row, a halving count, or a numerical answer is on the line, the 29.90 is what you write. So mark which tool you are using. “About twenty-seven by the handy conversion” against “29.90 exactly” — two different tools, both named, neither wearing the other\'s badge.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The rounding trap in the handy conversion',
    text: 'The handy conversion\'s small error compounds as $n$ grows. Each additional factor of ten in $n$ adds a true $\\lg 10 \\approx 3.32$ halvings — but the handy form only credits $3$. At $n = 10^9$ the drift is already $29.90 - 27 = 2.9$ looks. At $n = 10^{12}$ it is nearly $4$. Never let the handy form inside a floor. $\\lfloor 27 \\rfloor + 1 = 28$ *understates* the billion-register halving count, which is honestly 30. An estimator that rounds a bound downward is a bug wearing a shortcut\'s clothes.',
  },
  {
    kind: 'heading',
    text: 'The floor/ceiling census: the brackets, named',
  },
  {
    kind: 'para',
    text: 'The halving census has been writing $\\lfloor \\lg n \\rfloor + 1$ since the first section. The brackets deserve their own census — they appear in nearly every chapter of this book, and objective papers sample them cold. The **floor** $\\lfloor x \\rfloor$ is the greatest integer at or below $x$ — round down, always. The **ceiling** $\\lceil x \\rceil$ is the least integer at or above $x$ — round up, always. Priced on the worked pairs: $\\lfloor 2.7 \\rfloor = 2$ and $\\lceil 2.1 \\rceil = 3$ — the ordinary direction. Now the negative pairs, where every error lives: $\\lfloor -2.7 \\rfloor = -3$ (down, not to $-2$) and $\\lceil -2.1 \\rceil = -2$ (up, not to $-3$). The floor answers “how many whole units fit”. The ceiling answers “how many whole units cover”.',
  },
  {
    kind: 'para',
    text: 'Two census facts make the brackets safe to use. First, the halving count uses the floor *plus one* for a structural reason, not a taste. $\\lg n$ halvings is a real-valued bound, but a clerk performs a whole number of looks. A whole count must **cover** the real bound. So “how many whole looks cover $\\lg n$ halvings plus the survivor” is exactly $\\lfloor \\lg n \\rfloor + 1$. Second, the brackets do not commute with arithmetic, and the honest inequality chain pins that down: $\\lfloor x \\rfloor + \\lfloor y \\rfloor \\le \\lfloor x + y \\rfloor \\le \\lceil x + y \\rceil \\le \\lceil x \\rceil + \\lceil y \\rceil$. Priced: $\\lfloor 2.7 \\rfloor + \\lfloor 2.7 \\rfloor = 4$ while $\\lfloor 5.4 \\rfloor = 5$. The floor of a sum can exceed the sum of the floors. The exam bench loves precisely this trap.',
  },
  {
    kind: 'para',
    text: 'A working discipline keeps the brackets where they belong: **floor early only when the remainder cannot recombine**. The halving census floors the whole bound, never each look separately. The mod census floors the whole quotient. The bracket chain is the standing warning: floor two quantities and add, and you can overstate a bill by one whole unit — the drift that cost nothing at $\\lfloor 2.7 \\rfloor$ alone but a full look at $\\lfloor 2.7 \\rfloor + \\lfloor 2.7 \\rfloor$. In every later chapter the rule repeats verbatim. Total first. Brackets once. Any arithmetic between totals happens outside the brackets.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. The negative trap, priced',
    steps: [
      'Take the four worked pairs in the census order: $\\lfloor 2.7 \\rfloor = 2$ — down; $\\lceil 2.1 \\rceil = 3$ — up. Then come the two where every error lives.',
      'So, price the negative floor: $\\lfloor -2.7 \\rfloor$ goes *down* to $-3$, not up to $-2$. The floor is the greatest integer at or *below*. And $-3 \\le -2.7$, while $-2 > -2.7$.',
      'Now, price the negative ceiling: $\\lceil -2.1 \\rceil$ goes *up* to $-2$, not down to $-3$. The ceiling is the least integer at or *above*. And $-2 \\ge -2.1$, while $-3 < -2.1$.',
      'Check the memory rule that survives the trap. The floor never rises. The ceiling never falls. Whatever the sign. The names describe the *direction of travel from the value*, not the sign of the answer.',
      'Hence the four pairs 2 / 3 / $-3$ / $-2$. The bracket chain of the next paragraph keeps them honest in arithmetic.',
    ],
  },
  {
    kind: 'para',
    text: 'One more reading of the $+1$, because it recurs in every chapter that counts. The halving count is a *cover* question — how many whole looks cover a real-valued bound. Cover questions belong to the ceiling family, not the floor family alone. On registers that are not powers of two the two languages agree: $\\lceil \\lg 1{,}000 \\rceil = \\lceil 9.9658 \\rceil = 10 = \\lfloor 9.9658 \\rfloor + 1$. On exact powers of two the ceiling reads one lower — $\\lceil \\lg 16 \\rceil = 4$. There the census\'s $+1$ pays the survivor\'s examining look, the one the ceiling alone would skip. So the formula $\\lfloor \\lg n \\rfloor + 1$ is the honest merge of both readings. Floor the bound. Then cover the remainder and the survivor with one explicit look.',
  },
  {
    kind: 'para',
    text: 'With the brackets owned, the halving census closes cleanly at every register this book prices. Sixteen titles pay at most $\\lfloor 4 \\rfloor + 1 = 5$ looks. A thousand pay $\\lfloor 9.9658 \\rfloor + 1 = 10$. A million pay $\\lfloor 19.93 \\rfloor + 1 = 20$. A billion pay $\\lfloor 29.90 \\rfloor + 1 = 30$. And the next doubling adds exactly one — forever. The slow miracle is now a formula with its notation priced. What remains is the lesson\'s last and deepest census: the asymmetry between this quiet row and the exponential that mirrors it. And the factorial — whose logarithm already outruns the linear row while the function itself outruns everything.',
  },
]

// ---------------------------------------------------------------------------
// seat 24 part part-alg24-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 67 · algorithms ch.2 · seat 2.4 — part C: the three part-C  */
/*  SVG builders (DLD slate palette) + the last third of the lesson   */
/*  blocks (the exponential asymmetry and lg(n!), the mod tie-in,     */
/*  the close, the terms, the pinned quiz, and the thirteen           */
/*  exercises with solution figures).                                  */
/* ------------------------------------------------------------------ */

/* Solution figure — the factorial-log climb: lg(n!) against n lg n
   at the three pinned registers, the ratio labelled at each point
   (0.656 / 0.79 / 0.856) climbing toward 1 — Stirling's honesty. */
function alg24FactorialLogSvg(): string {
  const pts = [
    { n: 'n = 10', f: '21.79', g: '33.22', r: 'ratio 0.656' },
    { n: 'n = 100', f: '524.76', g: '664.39', r: 'ratio 0.79' },
    { n: 'n = 1,000', f: '8,529.4', g: '9,965.8', r: 'ratio 0.856' },
  ]
  const x0 = 110, unit = 78, yBase = 240
  let art = ''
  for (let i = 0; i < pts.length; i++) {
    const cx = x0 + 160 + i * 270
    const h1 = Math.log10(parseFloat(pts[i].g.replace(',', ''))) * 34
    const h2 = Math.log10(parseFloat(pts[i].f.replace(',', ''))) * 34
    art += `<rect x="${cx - 100}" y="${yBase - h1}" width="72" height="${h1}" fill="#2563eb" opacity="0.16"/>`
    art += `<rect x="${cx - 100}" y="${yBase - h1}" width="72" height="${h1}" fill="none" stroke="#2563eb" stroke-width="1.3"/>`
    art += `<text x="${cx - 64}" y="${yBase - h1 - 8}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">${pts[i].g}</text>`
    art += `<rect x="${cx - 12}" y="${yBase - h2}" width="72" height="${h2}" fill="#d97706" opacity="0.16"/>`
    art += `<rect x="${cx - 12}" y="${yBase - h2}" width="72" height="${h2}" fill="none" stroke="#d97706" stroke-width="1.3"/>`
    art += `<text x="${cx + 24}" y="${yBase - h2 - 8}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#d97706">${pts[i].f}</text>`
    art += `<text x="${cx - 18}" y="${yBase + 22}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed">${pts[i].n} — ${pts[i].r}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 310" role="img" aria-label="The factorial-log climb: at n equal 10, the log of ten factorial reads 21.79 against n lg n at 33.22, ratio 0.656; at n equal 100, 524.76 against 664.39, ratio 0.79; at n equal 1,000, 8,529.4 against 9,965.8, ratio 0.856. The ratio climbs toward one — Stirling's honesty — so lg of n factorial is Theta of n lg n: the factorial's logarithm already outruns linear work." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE FACTORIAL-LOG CLIMB — lg(n!) chasing n lg n toward 1</text>
  <text x="470" y="48" text-anchor="middle" font-size="12" fill="#64748b">bars on a log-of-log scale; the blue bar is n lg n, the amber bar lg(n!)</text>
  <line x1="${x0}" y1="${yBase}" x2="880" y2="${yBase}" stroke="#64748b" stroke-width="1.4"/>
  ${art}
  <text x="470" y="292" text-anchor="middle" font-size="12" fill="#64748b">Stirling's honesty: lg(n!) ≈ n lg n − 1.44n, so the ratio climbs to 1 and lg(n!) = Θ(n lg n)</text>
</svg>`
}

/* Solution figure — the interval ladder: the halving census derived at
   the thousand register — the live interval's width after each look,
   from 1,000 down past 1 at look 10. */
function alg24HalvingDeriveSvg(): string {
  const steps = [
    { k: 1, w: '500' }, { k: 2, w: '250' }, { k: 3, w: '125' },
    { k: 4, w: '62.5' }, { k: 5, w: '31.25' }, { k: 6, w: '15.6' },
    { k: 7, w: '7.8' }, { k: 8, w: '3.9' }, { k: 9, w: '1.95' }, { k: 10, w: '0.98' },
  ]
  let art = ''
  const x0 = 120, y0 = 96, dw = 72
  for (const s of steps) {
    const x = x0 + (s.k - 1) * dw
    const hot = s.k >= 9
    art += `<rect x="${x}" y="${y0}" width="60" height="40" rx="5" fill="#ffffff" stroke="${hot ? '#2563eb' : '#94a3b8'}" stroke-width="${hot ? 1.8 : 1.2}"/>`
    art += `<text x="${x + 30}" y="${y0 + 18}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">look ${s.k}</text>`
    art += `<text x="${x + 30}" y="${y0 + 34}" text-anchor="middle" font-size="11" fill="${hot ? '#2563eb' : '#64748b'}">${s.w}</text>`
    if (s.k < 10) {
      art += `<path d="M ${x + 62} ${y0 + 20} L ${x + dw - 2} ${y0 + 20}" stroke="#94a3b8" stroke-width="1.2"/>`
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 300" role="img" aria-label="The interval ladder at the thousand register: the live interval after each look — 500, 250, 125, 62.5, 31.25, 15.6, 7.8, 3.9, 1.95, then 0.98 at look ten. The interval drops below one title only at the tenth look, which is exactly floor of the log of 1000 plus one — the halving census derived interval by interval." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE INTERVAL LADDER — the thousand register, width by width</text>
  <text x="470" y="48" text-anchor="middle" font-size="12" fill="#64748b">after k looks the live interval is n / 2ᵏ titles wide — the hunt is guaranteed once the width drops below 1</text>
  ${art}
  <rect x="576" y="168" width="328" height="72" rx="8" fill="#e2e8f0"/>
  <text x="740" y="192" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">look 9 leaves 1.95 titles — not yet one</text>
  <text x="740" y="210" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">look 10 leaves 0.98 — below one, hunt done</text>
  <text x="740" y="230" text-anchor="middle" font-size="11.5" fill="#64748b">⌊lg 1,000⌋ + 1 = 9 + 1 = 10 — the census, derived</text>
</svg>`
}

/* Solution figure — the handy-conversion drift: the field estimate
   against the true lg at two registers, the gap widening. */
function alg24DriftSvg(): string {
  const pair = (y: number, label: string, handy: string, trueV: string, hLen: number, tLen: number): string =>
    `<text x="90" y="${y + 20}" font-size="12.5" font-weight="700" fill="#1e293b">${label}</text>` +
    `<rect x="200" y="${y}" width="${hLen}" height="28" rx="4" fill="#7c3aed" opacity="0.14"/>` +
    `<rect x="200" y="${y}" width="${hLen}" height="28" rx="4" fill="none" stroke="#7c3aed" stroke-width="1.3"/>` +
    `<text x="${208 + hLen}" y="${y + 19}" font-size="12" font-weight="700" fill="#7c3aed">${handy} (handy)</text>` +
    `<rect x="200" y="${y + 34}" width="${tLen}" height="28" rx="4" fill="#2563eb" opacity="0.14"/>` +
    `<rect x="200" y="${y + 34}" width="${tLen}" height="28" rx="4" fill="none" stroke="#2563eb" stroke-width="1.3"/>` +
    `<text x="${208 + tLen}" y="${y + 53}" font-size="12" font-weight="700" fill="#2563eb">${trueV} (true lg)</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 320" role="img" aria-label="The handy-conversion drift. At the billion register the field estimate gives 27 against the true 29.90 — a drift of 2.9 looks. At the trillion register the estimate gives 36 against about 39.9 — the drift near 4. Each factor of ten adds a true 3.32 halvings but the handy form only credits 3, so the gap widens by about a third of a look per decade." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE HANDY CONVERSION\'S DRIFT — estimate against exact, two registers</text>
  <text x="470" y="48" text-anchor="middle" font-size="12" fill="#64748b">each factor of ten adds a true lg 10 = 3.32 halvings; the handy form credits 3</text>
  ${pair(84, 'n = 10⁹', '27', '29.90', 27 * 14, 29.9 * 14)}
  ${pair(178, 'n = 10¹²', '36', '≈ 39.9', 36 * 14, 39.9 * 14)}
  <text x="470" y="286" text-anchor="middle" font-size="12" fill="#64748b">the estimate stays within about ten percent — a field tool — but never let it inside a floor:</text>
  <text x="470" y="304" text-anchor="middle" font-size="12" fill="#64748b">rounding a halving count downward understates the census, and the census does not forgive it</text>
</svg>`
}

export const blocks24c: Block[] = [
  {
    kind: 'heading',
    text: 'The exponential asymmetry, and the factorial\'s logarithm',
  },
  {
    kind: 'para',
    text: 'The census\'s quietest row and its loudest row are mirror images. Naming the mirror finishes the chapter. The logarithm asks: *how many doublings reach $n$?* The exponential asks: *how big is $n$ doublings?* The census\'s verdict on the second question is total: **every polynomial is $O(a^n)$ for any $a > 1$**. The exponential row of the census table is not merely faster than the polynomial rows. It is faster than *all of them at once*. That is why the chapter\'s one exponential warning is so absolute. And the mirror has teeth in both directions. The logarithm is slower than every polynomial — $\\lg n = O(n^b)$ for any positive $b$. So the halving methods are cheaper than every polynomial family, all at once.',
  },
  {
    kind: 'para',
    text: 'The deepest line of the census sits between the mirror\'s faces, and it prices the *factorial* — the register of all $n!$ orderings that chapter 1\'s courier walked for $n = 6$ (120 tours, banked). The factorial itself is beyond every row of the table — exponential-in-spirit and worse. But its **logarithm** is honest work: $\\lg(n!) = \\lg 1 + \\lg 2 + \\cdots + \\lg n$ — a sum of $n$ logged terms. The census pins its class with three engine-computed witnesses. $\\lg(10!) = \\lg 3{,}628{,}800 = 21.79$ against $n \\lg n = 33.22$ — ratio 0.656. $\\lg(100!) = 524.76$ against $664.39$ — ratio 0.79. $\\lg(1{,}000!) = 8{,}529.4$ against $9{,}965.8$ — ratio 0.856. The ratios climb toward one. That is Stirling\'s honesty, $\\lg(n!) \\approx n \\lg n - 1.44n$, and the verdict lands: $\\lg(n!) = \\Theta(n \\lg n)$. Even the factorial\'s *logarithm* already outruns linear work. The factorial row of the census is exponential in its own logarithm.',
  },
  {
    kind: 'para',
    text: 'The verdict deserves its register-level meaning, because the factorial is not exotic — it is the courier\'s tour count. Chapter 1\'s courier walked six stops, and the engine brute-forced all $6! = 120$ orderings. A seventh stop would pay $7! = 840$ tours. A tenth would pay $10! = 3{,}628{,}800$ — the pinned witness itself. So the class $\\lg(n!) = \\Theta(n \\lg n)$ is a verdict about *searching by exhaustion*. The log of the brute-force bill grows exactly as fast as the linearithmic census row. So the brute-force method pays an *exponential-looking* price whose exponent grows like $n \\lg n$. That is precisely why exhaustive search dies at a few dozen items. And it is why every later chapter of this book is a scheme to walk fewer than all the orderings.',
  },
  {
    kind: 'figure',
    caption: 'The factorial-log climb: lg(n!) against n lg n at the three pinned registers. Ratios 0.656, 0.79, 0.856 climbing toward 1 — Stirling\'s honesty — and the Θ(n lg n) verdict.',
    svg: alg24FactorialLogSvg(),
  },
  {
    kind: 'heading',
    text: 'The mod tie-in: the census\'s discrete floor',
  },
  {
    kind: 'para',
    text: 'One banked witness closes the floor\'s story with a number this book already owns. Chapter 1 audited $30{,}031$ against its prime factors: $30{,}031 = 59 \\times 509$, verified by $30{,}031 \\bmod 59 = 0$ and $30{,}031 \\bmod 509 = 0$. Picture the check as sharing sweets. Share the 30,031 sweets among 59 friends, fairly. Nothing left over? Then the share is exact. That is the whole rule: $n$ divides $a$ **if and only if** $a \\bmod n = 0$. The remainder census is floor arithmetic in disguise: $a \\bmod n = a - \\lfloor a/n \\rfloor \\cdot n$. The remainder is what the floor leaves behind after taking whole quotients. Priced on the witness: $\\lfloor 30{,}031 / 59 \\rfloor = 509$, and $30{,}031 - 509 \\times 59 = 0$. The division identity and the remainder verdict are the same sentence, read with and without the floor. This is the discrete ground the hashing chapter of Data Structures rides — every hash bucket index is a floor-taken remainder. It is why the floor census of this lesson, not just the logarithm, is a repeat mark.',
  },
  {
    kind: 'para',
    text: 'The chapter now closes as a single instrument. The unit — one tick. The language — bounds with witnesses. The census — families priced. And now the star row: the logarithm, its laws, its base-change, its halving census, its floor discipline, its mirror. Analysis is assembled. The doorstep is chapter 3. There the halving census becomes the level count of a recurrence tree. A method that splits its problem in half and pays linear work per level bills exactly $n \\lg n$ — the census row, deriving itself. The logarithm stops being a table entry there. It becomes the architecture of half the book\'s methods.',
  },
  {
    kind: 'para',
    text: 'For the bench, the repeat marks of this lesson are pinned and short. The three log laws priced on worked numbers. The base-change identity with its constant. The handy conversion against the true 29.90. The halving quartet 5 / 10 / 20 / 30 with the doubling rule. The four floor/ceiling pairs with the negative trap. The factorial-log verdict with its climbing ratios. GATE asks the laws and the quartet outright. UGC NET samples the floor trap. Cambridge 9618 rides the halving count inside its search-and-sort questions. Six censuses, all engine-pinned, all priced on registers this book already owns.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'the three log laws', def: 'Three moves for every log: products to sums — lg(a·c) = lg(a) + lg(c); quotients to differences — lg(a/c) = lg(a) − lg(c); powers out front — lg(aˣ) = x·lg(a). The exponent rules, read backwards.' },
      { term: 'base-change identity', def: 'log_b(n) = lg(n) / lg(b) — changing the base only changes the unit. Every logarithm on n is a constant multiple of every other.' },
      { term: 'base irrelevance', def: 'Inside Θ, the base of a logarithm is invisible: lg n, ln n and log₁₀ n are all Θ(log n). Constant multiples are exactly what Θ forgives.' },
      { term: 'the handy conversion', def: '2¹⁰ ≈ 10³, so lg(n) ≈ 3·log₁₀(n) — an in-your-head estimate, right within about ten percent. The exact value stays the pin: lg 10⁹ = 29.90, not the estimate 27.' },
      { term: 'the halving census', def: 'Halving from n to one takes at most ⌊lg n⌋ + 1 looks: 16 → 5, 1,000 → 10, 10⁶ → 20, 10⁹ → 30. Doubling the register adds exactly one more.' },
      { term: 'floor and ceiling', def: '⌊x⌋ is the greatest integer at or below x; ⌈x⌉ the least at or above. The negative pairs — ⌊−2.7⌋ = −3, ⌈−2.1⌉ = −2 — are where every error lives.' },
      { term: 'the bracket chain', def: '⌊x⌋ + ⌊y⌋ ≤ ⌊x + y⌋ ≤ ⌈x + y⌉ ≤ ⌈x⌉ + ⌈y⌉ — brackets do not commute with arithmetic. The floor of a sum can beat the sum of the floors.' },
      { term: 'the exponential asymmetry', def: 'Every polynomial is O(aⁿ) for a > 1, and lg n is O(n raised to any positive power). The log is slower than every polynomial; the exponential is faster than every polynomial — both at once.' },
      { term: 'the factorial-log verdict', def: 'lg(n!) = Θ(n lg n) — the ratios 0.656 / 0.79 / 0.856 at n = 10 / 100 / 1,000 climb toward 1 (Stirling\'s honesty: lg(n!) ≈ n lg n − 1.44n).' },
      { term: 'the mod census', def: 'a mod n = a − ⌊a/n⌋·n — the remainder is what the floor leaves behind. The banked witness 30,031 = 59 × 509 prices it twice.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Price the product law on the register. What does lg 16 + lg 8 equal?',
        options: [
          '7 — which is lg 128.',
          '12 — the product 16 × 8 = 128 is the answer.',
          '4 + 3 = 7, but the base must match first, so no single answer exists.',
          'lg 24 — the arguments add.',
          '2 — the logarithm of the sum lg 16 + lg 8 = lg 24.',
        ],
        answer: 0,
        explain: 'Products to sums: $\\lg 16 + \\lg 8 = \\lg(16 \\times 8) = \\lg 128$, and $128 = 2^7$. So the verdict is 7 — option A, whose second clause is the law\'s own confirmation. B conflates the argument with the answer. 128 is *what the log is taken of*, not the log itself. C invents a base problem the law does not have. The law needs only one base, used consistently. D and E make the classic sign error. The law turns products into sums *of logs* — not sums into sums. Option D\'s $\\lg 24$ prices the sum of the arguments, which no law permits.',
      },
      {
        q: 'The handy conversion prices lg(10⁹) ≈ 27. What is the true value the census pins?',
        options: [
          '27 — the conversion is exact on powers of ten.',
          '30 — the count of digits.',
          '29.90 — the estimate drifts by 2.9 looks.',
          '9 — the base-ten exponent.',
          '19.93 — the million-register value carried up.',
        ],
        answer: 2,
        explain: 'The pin: $\\lg 10^9 = 29.90$ — option C. Why? Each factor of ten costs a true $\\lg 10 = 3.32$ halvings, while the handy form credits only 3. Nine decades give $9 \\times 3.32 = 29.90$ against the estimate\'s $9 \\times 3 = 27$. The drift is 2.9 looks. A over-trusts a tool the lesson licenses only as an estimate. B counts decimal digits — a base-ten fact wearing a base-two badge. D is $\\log_{10} 10^9$ — the wrong base entirely. E is the *million* register\'s true value. The billion register carries it ten halvings higher.',
      },
      {
        q: 'The halving hunt runs on a sorted shelf of one million titles. Its worst case, by the census, is —',
        options: [
          '1,000,000 looks — one per title.',
          '20 looks — ⌊lg 10⁶⌋ + 1.',
          '19 looks — ⌊lg 10⁶⌋.',
          '5 looks — the sixteen-title ladder carried up.',
          '100 looks — the square root of the shelf.',
        ],
        answer: 1,
        explain: 'The census quartet pins it: $\\lfloor \\lg 10^6 \\rfloor + 1 = \\lfloor 19.93 \\rfloor + 1 = 19 + 1 = 20$ looks — option B. A is the linear hunt\'s worst case — the very method the halving hunt retires. C forgets the survivor. Nineteen halvings leave the live interval just above one title, and the twentieth look must examine it — the $+1$ is not decoration. D freezes the smallest banked ladder at its own shelf size. E prices a method no lesson in this book has ever charged. The square root is a family from the census table, not a halving count.',
      },
      {
        q: 'Which pair is priced correctly?',
        options: [
          '⌊2.7⌋ = 2 and ⌊−2.7⌋ = −2.',
          '⌊2.7⌋ = 3 and ⌈2.1⌉ = 3.',
          '⌊−2.7⌋ = −3 and ⌈−2.1⌉ = −2.',
          '⌊−2.7⌋ = −2 and ⌈−2.1⌉ = −3.',
          '⌈2.1⌉ = 2 and ⌊5.4⌋ = 4 = ⌊2.7⌋ + ⌊2.7⌋.',
        ],
        answer: 3,
        explain: 'The floor goes *down* always — $\\lfloor -2.7 \\rfloor = -3$, not $-2$ — and the ceiling goes *up* always — $\\lceil -2.1 \\rceil = -2$, not $-3$: option C is the honest pair. A gets the positive floor right but rounds the negative floor *up* — the classic error the census exists to catch. B rounds 2.7 up — the floor is 2, not 3. D reverses both negative directions at once. E fails twice. The ceiling of 2.1 is 3. And the bracket chain says $\\lfloor 2.7 \\rfloor + \\lfloor 2.7 \\rfloor = 4 \\le \\lfloor 5.4 \\rfloor = 5$ — equality is the mistake; the chain\'s inequality is the truth.',
      },
      {
        q: 'The factorial\'s logarithm, priced at n = 10, 100 and 1,000, gives ratios 0.656, 0.79, 0.856 against n lg n. The verdict the census pins is —',
        options: [
          'lg(n!) = Θ(n) — the factorial\'s log is linear.',
          'lg(n!) = Θ(n lg n) — the ratios climb toward 1.',
          'lg(n!) = Θ(n²) — the factorial is quadratic in its log.',
          'lg(n!) = Θ(lg n) — the log of a product is the product of logs.',
          'No Θ verdict exists — the ratios never settle.',
        ],
        answer: 1,
        explain: 'The climb is the proof. Ratios 0.656, 0.79, 0.856 marching toward 1 means $\\lg(n!)$ tracks $n \\lg n$ ever more closely — Stirling\'s honesty, $\\lg(n!) \\approx n \\lg n - 1.44n$. So the tight class is $\\Theta(n \\lg n)$ — option B. A undersells by a factor of $\\lg n$ — the sum of $n$ logged terms is far past linear. C oversells — the ratios *fall* away from any quadratic comparison. D misapplies the product law across the sum — logs add; they do not multiply. E reads a limit as a mystery. The ratios settle by climbing, and the engine pins the class.',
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
            q: 'Price the three log laws on the register — one worked number each: lg 16 + lg 8; lg 128 − lg 8; lg 8⁵.',
            solution: [
              'Take the product law: $\\lg 16 + \\lg 8 = 4 + 3 = 7$. Confirm from the exponent side: $2^7 = 128 = 16 \\times 8$.',
              'So, the quotient law: $\\lg 128 - \\lg 8 = 7 - 3 = 4$, and $2^4 = 16 = 128 / 8$ confirms it.',
              'Now, the power law: $\\lg 8^5 = 5 \\cdot \\lg 8 = 5 \\times 3 = 15$, and $2^{15} = 32{,}768 = 8^5$ closes it.',
              'Check the pattern: each law is $2^a \\cdot 2^b = 2^{a+b}$ (or its quotient or power sibling), read backwards. The exponent rules, turned inside out.',
              'Now, check the laws working together on one last register value: $\\lg 32 + \\lg 32 = 5 + 5 = 10$, and $32 \\times 32 = 1{,}024 = 2^{10}$. The product law again, at the power of two the handy conversion rides.',
              'Hence the three panels of the law strip, each priced to the digit on the register the book already banks.',
            ],
            answer: 'lg 16 + lg 8 = 7 = lg 128; lg 128 − lg 8 = 4 = lg 16; lg 8⁵ = 15.',
          },
          {
            q: 'Recite the halving census quartet — the worst-case look count at n = 16, 1,000, 10⁶ and 10⁹. Then say what doubling the register does to the count at each size.',
            solution: [
              'Take the formula first: at most $\\lfloor \\lg n \\rfloor + 1$ looks, on any sorted register of $n$ titles.',
              'So, the quartet: $\\lfloor \\lg 16 \\rfloor + 1 = 5$; $\\lfloor 9.9658 \\rfloor + 1 = 10$; $\\lfloor 19.93 \\rfloor + 1 = 20$; $\\lfloor 29.90 \\rfloor + 1 = 30$.',
              'Now, the doubling rule: doubling the register adds exactly one look. The million-to-two-million shelf grows $20 \\to 21$. The billion-to-two-billion shelf grows $30 \\to 31$.',
              'Check the sixteen-title shelf for symmetry: $16 \\to 32$ grows the count $5 \\to 6$. The ladder of chapter 1 grew one rung, as banked.',
              'Hence the census quartet 5 / 10 / 20 / 30, with the doubling rule riding it. The slow miracle, in one line of arithmetic.',
            ],
            answer: '5 / 10 / 20 / 30 looks; doubling adds exactly one at every size — 20 → 21 and 30 → 31 included.',
          },
          {
            q: 'Use the base-change identity to price lg(10⁶). Start from lg(10⁹) = 29.90 and log₁₀(10⁹) = 9.',
            solution: [
              'Take the identity: $\\log_{10}(n) = \\lg(n) / \\lg(10)$ — so the constant $\\lg(10)$ prices from the billion register as $29.90 / 9 = 3.32$.',
              'So, at the million register: $\\log_{10} 10^6 = 6$, and $\\lg 10^6 = 6 \\times 3.32 = 19.93$.',
              'Now, check against the pin: the census holds $\\lg 10^6 = 19.93$ — the derived value lands on the pinned digit.',
              'Check the structure: each factor of ten costs the same constant $\\lg 10$ halvings. Nine decades cost $9 \\times 3.32 = 29.90$. Six decades cost $6 \\times 3.32 = 19.93$. One law, every register.',
              'Check the reverse unit once: the decimal unit of the million register reads $\\log_{10} 10^6 = 6$, and $19.93 / 3.32 = 6.0$. The identity run backwards recovers the exponent itself — the definition confirming the derivation.',
              'Hence the base-change identity is not a convention but a price list. Every base is every other base times a constant, and the constants are one division apart.',
            ],
            answer: 'lg(10) = 29.90/9 = 3.32; lg(10⁶) = 6 × 3.32 = 19.93 — landing on the pinned census digit.',
          },
          {
            q: 'Price all four floor/ceiling pairs: ⌊2.7⌋, ⌈2.1⌉, ⌊−2.7⌋, ⌈−2.1⌉ — and state the inequality chain that keeps the brackets honest.',
            solution: [
              'Take the positive pair first: $\\lfloor 2.7 \\rfloor = 2$ — down to the integer below; $\\lceil 2.1 \\rceil = 3$ — up to the integer above.',
              'So, the negative pair, where every error lives: $\\lfloor -2.7 \\rfloor = -3$ — the floor goes *down*, past $-2.7$ to $-3$; $\\lceil -2.1 \\rceil = -2$ — the ceiling goes *up*, to $-2$.',
              'Now, the chain: $\\lfloor x \\rfloor + \\lfloor y \\rfloor \\le \\lfloor x + y \\rfloor \\le \\lceil x + y \\rceil \\le \\lceil x \\rceil + \\lceil y \\rceil$ — brackets do not commute with arithmetic.',
              'Check the chain on the worked numbers: $\\lfloor 2.7 \\rfloor + \\lfloor 2.7 \\rfloor = 4 \\le \\lfloor 5.4 \\rfloor = 5$ — the floor of the sum exceeds the sum of the floors by the very drift the chain allows.',
              'Hence the four pairs 2 / 3 / −3 / −2 and the chain that prices their non-commutativity — the census every numerical answer rides.',
            ],
            answer: '⌊2.7⌋ = 2, ⌈2.1⌉ = 3, ⌊−2.7⌋ = −3, ⌈−2.1⌉ = −2; the chain: ⌊x⌋+⌊y⌋ ≤ ⌊x+y⌋ ≤ ⌈x+y⌉ ≤ ⌈x⌉+⌈y⌉.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The handy conversion gives lg(10⁹) ≈ 27 and lg(10¹²) ≈ 36. Price both true values. Name each drift. Then say when the handy form may be used, and when it may not.',
            solution: [
              'Take the true constants: each factor of ten costs $\\lg 10 = 3.32$ halvings, so $\\lg 10^9 = 9 \\times 3.32 = 29.90$ — the pinned value.',
              'So, at the trillion register: $\\lg 10^{12} = 12 \\times 3.32 = 39.9$ — call it about 39.9, against the handy 36.',
              'Now, the drifts: $29.90 - 27 = 2.9$ looks at the billion register, and $39.9 - 36 = 3.9$ at the trillion. Each decade adds about a third of a look of drift.',
              'Check the licence: the handy form is a *field tool* for estimates — right within ten percent, free of computation. The exact value is the pin whenever a census row, a floor, or a numerical answer is on the line.',
              'Hence the rule the drift panel draws: never let the handy form inside a floor. $\\lfloor 27 \\rfloor + 1 = 28$ *understates* the billion register\'s honest 30. An estimator that rounds a bound downward is a bug.',
            ],
            answer: 'True values 29.90 and ≈39.9; drifts 2.9 and 3.9 looks. Estimates at a whiteboard, exact pins on the census — never inside a floor.',
            figures: [
              {
                caption: 'The handy-conversion drift: 27 against 29.90 at the billion register, 36 against about 39.9 at the trillion. The gap widens by about a third of a look per decade.',
                svg: alg24DriftSvg(),
              },
            ],
          },
          {
            q: 'A shelf of two million titles replaces the million-title shelf, and Sara the clerk asks whether to expect twice the work. Price the halving worst case on both shelves, and answer her honestly.',
            solution: [
              'Take the census on the million shelf: $\\lfloor \\lg 10^6 \\rfloor + 1 = 20$ looks at most — the pinned quartet\'s third entry.',
              'So, the doubled shelf: the doubling rule adds exactly one — $\\lfloor \\lg (2 \\times 10^6) \\rfloor + 1 = 21$ looks at most.',
              'Now, answer the clerk: no. The halving hunt\'s worst case grows by a single look — from 20 to 21, not to 40.',
              'Check the contrast the clerk is really asking about: the *linear* hunt would double, 1,000,000 to 2,000,000 looks. The two families\' doubling behaviours are the whole census story.',
              'Check the pattern upward through the quartet: sixteen to thirty-two titles grows the count $5 \\to 6$. A thousand to two thousand grows it $10 \\to 11$. A million to two million, $20 \\to 21$. Every register, the same single extra look.',
              'Hence the honest answer: expect one extra look. The slow miracle is a labour law, not a slogan, and the billion-shelf ladder draws the same +1 at every scale.',
            ],
            answer: '20 → 21 looks — one more, not double; only the logarithmic family answers a doubled register this way.',
          },
          {
            q: 'Show that the bracket chain\'s middle inequality can be strict, using the pair x = y = 2.7. Then explain what the strictness means for adding two halving counts.',
            solution: [
              'Take the left side of the chain: $\\lfloor 2.7 \\rfloor + \\lfloor 2.7 \\rfloor = 2 + 2 = 4$.',
              'So, the middle: $\\lfloor 2.7 + 2.7 \\rfloor = \\lfloor 5.4 \\rfloor = 5$ — one more than the sum of the separate floors.',
              'Now, read the strictness: each floor throws away its fractional part — $0.7$ and $0.7$. The two fractions add to $1.4$, enough to make one whole extra unit survive inside the combined floor.',
              'Check the halving interpretation: two hunts whose real-valued bounds each carry a fraction can *share* the fractions. The count of whole looks that covers both bounds may be one less than the sum of the two separately-covered counts.',
              'Hence the chain\'s lesson: brackets are honest only when applied to the total. Flooring early and adding afterwards can overstate the bill by one.',
            ],
            answer: '⌊2.7⌋ + ⌊2.7⌋ = 4 < 5 = ⌊5.4⌋ — the discarded fractions can recombine; floor the total, never the parts.',
          },
          {
            q: 'The census pins lg(10!) = 21.79 against n lg n = 33.22 at n = 10. Verify the ratio. Then price the same ratio at n = 100 and n = 1,000, and name the theorem the climb witnesses.',
            solution: [
              'Take the first ratio: $21.79 / 33.22 = 0.656$ — the pinned witness at $n = 10$.',
              'So, the second: $\\lg(100!) = 524.76$ against $100 \\lg 100 = 664.39$ — the ratio $0.79$.',
              'Now, the third: $\\lg(1{,}000!) = 8{,}529.4$ against $9{,}965.8$ — the ratio $0.856$.',
              'Check the climb: 0.656, then 0.79, then 0.856. Each decade of $n$ closes the gap toward 1, never overshooting.',
              'Check the discount\'s shape across the climb: at $n = 10$ the gap is $33.22 - 21.79 = 11.43$, and $1.44 \\times 10 = 14.4$ — close already. At $n = 1{,}000$ the gap is $9{,}965.8 - 8{,}529.4 = 1{,}436.4$, and $1.44 \\times 1{,}000 = 1{,}440$ — within four units of the linear discount itself.',
              'Hence the theorem the climb witnesses: $\\lg(n!) = \\Theta(n \\lg n)$. Stirling\'s honesty, $\\lg(n!) \\approx n \\lg n - 1.44n$, says the gap is a *linear* discount on a linearithmic bill — so the ratio must climb to 1. The census pins all three witnesses on the way.',
            ],
            answer: '0.656, 0.79, 0.856 — climbing toward 1; the climb witnesses lg(n!) = Θ(n lg n) (Stirling: ≈ n lg n − 1.44n).',
          },
          {
            q: 'The banked composite 30,031 = 59 × 509 prices the mod census twice. Show both remainder verdicts from the floor form a mod n = a − ⌊a/n⌋·n.',
            solution: [
              'Take the first divisor: $\\lfloor 30{,}031 / 59 \\rfloor = \\lfloor 509 \\rfloor = 509$ — the quotient is exact.',
              'So, the remainder form: $30{,}031 \\bmod 59 = 30{,}031 - 509 \\times 59 = 30{,}031 - 30{,}031 = 0$. A clean division verdict.',
              'Now, the second divisor: $\\lfloor 30{,}031 / 509 \\rfloor = 59$, and $30{,}031 \\bmod 509 = 30{,}031 - 59 \\times 509 = 0$ again — the mirror verdict.',
              'Check what the floors did: each division took the *whole* quotient the floor certified, and the remainder is precisely the leavings — here zero, because the factorisation is exact.',
              'Hence the mod census is floor arithmetic in disguise — the same brackets the halving census uses. The hashing chapter\'s bucket indices ride exactly this form.',
            ],
            answer: '⌊30,031/59⌋ = 509, so 30,031 mod 59 = 0; ⌊30,031/509⌋ = 59, so 30,031 mod 509 = 0 — the remainder as the floor\'s leavings.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Prove the exponential asymmetry with the doubling census. Show that doubling n multiplies n³ by 8 but squares 2ⁿ. Then conclude that no polynomial family ever catches an exponential one.',
            solution: [
              'Take the two bills under doubling: $(2n)^3 = 8n^3$ — the cubic work octuples. And $2^{2n} = (2^n)^2$ — the exponential work *squares*.',
              'So, form the ratio after one doubling: $\\frac{2^{2n}}{(2n)^3} = \\frac{2^n}{n^3} \\times \\frac{2^n}{8}$ — the old ratio times $2^n / 8$.',
              'Now, the verdict on the multiplier: for every $n \\ge 4$, $2^n \\ge 16 > 8$, so the multiplier exceeds $2$. Each doubling *more than doubles* the exponential\'s lead over the cubic.',
              'Check the census witnesses: at $n = 16$, $2^{16} = 65{,}536$ against $16^3 = 4{,}096$ — already sixteen times past. And every further doubling multiplies the lead by at least $2^{16}/8 = 8{,}192$.',
              'Hence no polynomial catches an exponential: the same argument runs for any fixed power. Doubling multiplies $n^b$ by the constant $2^b$, while $2^n$ squares. The census\'s exponential warning is a theorem, with the doubling census as its engine.',
            ],
            answer: 'Doubling: (2n)³ = 8n³ but 2²ⁿ = (2ⁿ)². The ratio multiplies by 2ⁿ/8 ≥ 2 for n ≥ 4 — the lead compounds; no fixed power catches it.',
          },
          {
            q: 'Derive the halving census at the thousand register, interval by interval — the live width after each look. Then verify the formula ⌊lg 1,000⌋ + 1 = 10 against your ladder.',
            solution: [
              'Take the model: after $k$ looks the live interval is $n / 2^k$ titles wide — each look halves what remains possible.',
              'So, walk the ladder: $1{,}000 \\to 500 \\to 250 \\to 125 \\to 62.5 \\to 31.25 \\to 15.6 \\to 7.8 \\to 3.9 \\to 1.95 \\to 0.98$ — the width after looks 1 through 10.',
              'Now, find the crossing: look 9 leaves 1.95 titles — still more than one candidate alive. Look 10 leaves 0.98 — below one, the hunt guaranteed.',
              'Check the formula: $\\lfloor \\lg 1{,}000 \\rfloor + 1 = \\lfloor 9.9658 \\rfloor + 1 = 9 + 1 = 10$. The interval ladder and the closed form agree, as the figure draws.',
              'Hence the census derived, not asserted: the smallest $k$ with $n / 2^k \\le 1$ is $k = \\lceil \\lg n \\rceil$, which equals $\\lfloor \\lg n \\rfloor + 1$ except on exact powers of two. There one further look examines the single survivor, and the formula\'s $+1$ pays it.',
            ],
            answer: 'The widths 500, 250, 125, 62.5, 31.25, 15.6, 7.8, 3.9, 1.95, 0.98 cross below 1 at look 10 = ⌊lg 1,000⌋ + 1 — derived and verified.',
            figures: [
              {
                caption: 'The interval ladder at the thousand register: the live width after each look, crossing below one at look 10. The halving census, derived interval by interval.',
                svg: alg24HalvingDeriveSvg(),
              },
            ],
          },
          {
            q: 'Chapter 3\'s doorstep: a method splits its n-item problem into two halves, pays n charged operations to split and combine, and recurses on one half. Price the total bill using the halving census. Then name the census row the method lands on.',
            solution: [
              'Take the level structure: the problem of size $n$ becomes one of size $n/2$, then $n/4$, and so on. The halving census counts the levels.',
              'So, the levels: the recursion runs until the size drops below one — $\\lfloor \\lg n \\rfloor + 1$ levels at most, the census quartet\'s ladder itself.',
              'Now, the per-level bill: each level pays at most $n$ charged operations. The split-and-combine work is priced against the *whole* register, not the shrinking half.',
              'Check the total: $n$ work per level across about $\\lg n$ levels prices the whole method at about $n \\lg n$ — the linearithmic row of the census.',
              'Check the row\'s arithmetic one level deeper: the halving census at the million register reads twenty levels, and twenty levels at a million charged operations each prices the method at $20 \\times 10^6$ steps — within a rounding of the census row\'s 19,931,569. The gap is exactly the level-by-level shrink that chapter 3\'s full analysis will price.',
              'Hence the doorstep: at $n = 10^6$ the bill is the census row\'s 19,931,569 — the same digit-for-digit pin chapter 1 raced to victory. Chapter 3\'s recurrence trees are this arithmetic drawn upside down.',
            ],
            answer: '⌊lg n⌋ + 1 levels at n work each — the bill is about n lg n, the census row (19,931,569 at the million register).',
          },
          {
            q: 'The exam bench asks the two-sided asymmetry cold: (a) name the family slower than every polynomial; (b) name the family faster than every polynomial; (c) state where the factorial\'s logarithm sits. Answer all three with one Θ-sentence each.',
            solution: [
              'Take (a): the logarithm — $\\lg n = O(n^b)$ for every positive $b$ — slower than every polynomial, all at once.',
              'So, (b): the exponential — $n^b = O(a^n)$ for every $b$ and every $a > 1$ — faster than every polynomial, all at once.',
              'Now, (c): the factorial\'s logarithm sits in the linearithmic class — $\\lg(n!) = \\Theta(n \\lg n)$, the ratios 0.656 / 0.79 / 0.856 climbing to 1.',
              'Check the three sentences together: they bracket the whole census. The log below every polynomial. The exponential above every polynomial. The factorial\'s log holding the workhorse row in between.',
              'Hence the bench answer, three lines: $\\Theta(\\log n)$ under everything; $a^n$ over everything; $\\lg(n!) = \\Theta(n \\lg n)$ — the chapter\'s mirror, in one breath.',
            ],
            answer: '(a) Θ(log n) — slower than every polynomial; (b) aⁿ (a > 1) — faster than every polynomial; (c) lg(n!) = Θ(n lg n) — the linearithmic row.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 2.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

