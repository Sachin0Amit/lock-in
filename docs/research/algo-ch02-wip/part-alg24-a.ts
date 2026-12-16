import type { Block } from '../../../src/data/library/types'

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
    const y = 78 + (r.k === -1 ? 3 : r.k) * 24 - 24
    if (r.k === -1) {
      art += `<text x="330" y="${y + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="#94a3b8">⋮</text>`
      art += `<text x="452" y="${y + 2}" font-size="11.5" fill="#64748b">the rungs from look 4 to look 9 — each halves the live range again</text>`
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
    text: 'The census\'s most surprising row',
  },
  {
    kind: 'para',
    text: 'Sit with the census table one more time and find its strangest entry. The input grew a hundred-thousandfold — ten to a million — and the $\\lg$ row grew from three to twenty. No other row behaves like this: the linear row tracked the input step for step, the quadratic row exploded past the page, and this one barely noticed. The logarithm is the **slowest-growing useful function in computing**, and that adjective *useful* is the whole story: there are slower functions, but none of them prices a method anyone runs. The logarithm does — every halving hunt, every balanced tree, every divide-and-discard scheme in this book pays exactly this bill — and this lesson prices the miracle properly: its three laws, its base-change identity, its halving census, and the exponential asymmetry it lives inside.',
  },
  {
    kind: 'para',
    text: 'The miracle has a one-sentence preview, banked since chapter 1: *doubling the shelf adds one look*. Sixteen titles cost at most five looks; a million titles cost at most twenty; a *billion* titles cost at most thirty. Compare that to the linear hunt, whose bill doubles when the shelf doubles, and you have the entire technological case for the halving methods — but the sentence deserves arithmetic, and the arithmetic deserves laws.',
  },
  {
    kind: 'para',
    text: 'Why do *halving* methods pay the logarithm and nothing else? Because a halving method buys its progress in factors of two. One look halves the live range; a second look halves the remainder; after $k$ looks the method has covered $2^k$ candidates — the coverage *doubles* per look, so the look count needed to cover $n$ candidates is exactly the exponent that doubles up to $n$: the logarithm. This is the structure behind every method that will charge this bill in later chapters — binary search on the sorted shelf, the balanced trees of the Data Structures book, the divide-and-conquer recurrences of chapter 3 — and it is why the census row is *useful*, not merely quiet: any method whose coverage doubles per step pays base-two logarithms, and no other bill — the coverage argument pins the base as firmly as it pins the class.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The log is the price of structure',
    text: 'The halving hunt only pays its twenty looks because the shelf is **sorted** — the sortedness is what lets one comparison discard half the candidates lawfully. An unsorted shelf cannot halve: every look leaves every candidate possible, and the hunt degrades to the linear family. This is the first appearance of a pattern the whole book rides: **structure buys speed**. Sortedness buys the logarithm; balanced-ness will buy it again for insertion; the hashing chapter will buy constant time with a different structure entirely. Whenever a method claims a census row faster than linear, the honest question is — what structure is it spending?',
  },
  {
    kind: 'heading',
    text: 'The three laws, priced on worked numbers',
  },
  {
    kind: 'para',
    text: 'The logarithm is the exponent rule turned inside out. Where exponents turn sums into products — $2^4 \\cdot 2^3 = 2^7$ — the logarithm turns products back into sums, and the three laws are exactly the three operations the census uses, translated. The **product law**: $\\lg(a \\cdot c) = \\lg(a) + \\lg(c)$ — multiplication inside becomes addition outside; priced on the register: $\\lg 16 + \\lg 8 = 4 + 3 = 7$, and $2^7 = 128$ confirms the verdict from the other side. The **quotient law**: $\\lg(a / c) = \\lg(a) - \\lg(c)$ — division inside becomes subtraction outside; priced: $\\lg 128 - \\lg 8 = 7 - 3 = 4 = \\lg 16$. The **power law**: $\\lg(a^x) = x \\cdot \\lg(a)$ — the exponent comes out front; priced: $\\lg 8^5 = 5 \\cdot \\lg 8 = 5 \\times 3 = 15$. Each law is one honest step from $2^4 \\cdot 2^3 = 2^{4+3}$, read backwards.',
  },
  {
    kind: 'figure',
    caption: 'The three laws as three panels: products to sums (lg 16 + lg 8 = 7 = lg 128), quotients to differences (lg 128 − lg 8 = 4 = lg 16), and powers out front (lg 8⁵ = 5 × 3 = 15) — the exponent rules turned inside out.',
    svg: alg24ThreeLawsSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. The three laws priced on the register',
    steps: [
      'Take the product law on the register\'s own values: $\\lg 16 + \\lg 8 = 4 + 3 = 7$, and the exponent side confirms — $2^4 \\cdot 2^3 = 2^7 = 128$, so the verdict reads $\\lg 128$.',
      'So, the quotient law: $\\lg 128 - \\lg 8 = 7 - 3 = 4$, and $128 / 8 = 16 = 2^4$ — the difference of the logs is the log of the quotient.',
      'Now, the power law: $\\lg 8^5 = 5 \\cdot \\lg 8 = 5 \\times 3 = 15$, and $8^5 = 2^{15} = 32{,}768$ — the exponent rides out front and multiplies.',
      'Check the unity beneath the three: each law is $2^a \\cdot 2^b = 2^{a+b}$ (or its quotient and power siblings) read backwards — one exponent rule, three log laws, zero new facts.',
      'Hence the working kit for every log computation this book will ever price: multiply outside means add inside; divide outside means subtract inside; power outside means multiply out front.',
    ],
  },
  {
    kind: 'para',
    text: 'One worked number deserves the full honesty treatment, because it is the law\'s most common exam appearance. What is $\\lg 1{,}000$? The exact answer is $9.9658\\ldots$ — not a clean integer, because 1,000 is not a power of two: $2^9 = 512$ and $2^{10} = 1{,}024$ bracket it, and the true exponent sits between nine and ten, much closer to ten. The census quotes the honest 10 *after rounding*, and the distinction is load-bearing: when a halving count needs an integer answer, the *floor* is what the law actually pays — nine full halvings from 1,000, plus the one look that examines the survivor — and the rounding is a reporting choice the census names, never hides.',
  },
  {
    kind: 'derivation',
    title: 'Where the decimal 9.9658 comes from',
    statement: 'Price $\\lg 1{,}000$ exactly enough to see why it is not an integer.',
    steps: [
      {
        label: 'Bracket the register',
        explanation: 'The powers of two bracket it: $2^9 = 512$ and $2^{10} = 1{,}024$ — one below, one above $1{,}000$, so $\\lg 1{,}000$ lies strictly between 9 and 10.',
      },
      {
        label: 'Locate it inside the bracket',
        explanation: 'The register sits far closer to the top: $1{,}024$ misses $1{,}000$ by only $24$ titles, while $512$ misses it by $488$ — so the true exponent sits near $10$, at the pinned $9.9658$.',
      },
      {
        label: 'Read the two honest forms',
        explanation: 'Rounded to the nearest integer the verdict is $10$ — the census row\'s quote; floored it is $9$ — the count of *full* halvings, which is what the halving census pays before its final examining look.',
      },
    ],
    result: '$\\lg 1{,}000 = 9.9658\\ldots$ — rounded to the census row\'s $10$, floored to the halving count\'s $9$, with the $+1$ look examined separately.',
  },
  {
    kind: 'heading',
    text: 'The halving census: floor(lg n) + 1',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The halving census (engine-pinned)',
    text: 'Halving a live range from $n$ down to one takes **at most $\\lfloor \\lg n \\rfloor + 1$ looks**. The pinned quartet: $n = 16$ gives $\\lfloor \\lg 16 \\rfloor + 1 = 4 + 1 = 5$ looks (the banked shelf of chapter 1); $n = 1{,}000$ gives $\\lfloor 9.9658 \\rfloor + 1 = 10$; $n = 10^6$ gives $\\lfloor 19.93 \\rfloor + 1 = 20$; $n = 10^9$ gives $\\lfloor 29.90 \\rfloor + 1 = 30$. The floor exists because a *whole number of looks* must cover the real-valued bound — and the $+1$ exists because after the last halving there is still one surviving title to examine.',
  },
  {
    kind: 'figure',
    caption: 'The billion-title shelf walked: each look halves the live range — a billion to 500 million to 250 million, down through the powers of two to look 30 — and the doubling arrow shows the slow miracle: two billion titles need only 31 looks.',
    svg: alg24BillionShelfSvg(),
  },
  {
    kind: 'para',
    text: 'Now read the census\'s two census-words carefully, because each is doing legal work. **Doubling adds exactly one**: from a million titles to two million, the worst case grows from 20 looks to 21 — from a *billion* to two billion, from 30 to 31. No other family in the census behaves this way under doubling, and that is the whole reason "log" is the honest price of every halving-and-discard method in the book. **The +1 is not decoration**: the floor alone counts the halvings, and the halvings only reduce the range to one — the final surviving title still has to be looked at, or the clerk cannot report it. A method that stops at the floor is one look short of honest.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The sixteen-title ladder walked, rung by rung',
    steps: [
      'Take the banked shelf of chapter 1 and walk it: look 1 at the middle leaves $8$ candidates; look 2 leaves $4$; look 3 leaves $2$; look 4 leaves $1$ — and look 5 examines that survivor.',
      'So, the ladder reads $16 \\to 8 \\to 4 \\to 2 \\to 1 \\to$ found — five looks, and $\\lfloor \\lg 16 \\rfloor + 1 = 4 + 1 = 5$ prices it in closed form.',
      'Now, check the exact power: $16$ is a power of two, so the halvings land *exactly* on one survivor — four halvings, then the fifth look does the examining.',
      'Check the non-power contrast: at $1{,}000$ titles the halvings fall from $1.95$ to $0.98$ across the tenth look — no exact landing, and the same $+1$ covers the crossing.',
      'Hence the census quartet\'s first entry walked in full — the formula, the ladder, and the survivor\'s examining look, all in one register the book already owns.',
    ],
  },
  {
    kind: 'para',
    text: 'The two census-words together price the miracle in perspective. Between the sixteen-title shelf of chapter 1 and a shelf holding every book a great library system owns — a billion titles — the worst-case bill grew from five looks to thirty: the shelf grew by a factor of sixty-two and a half million, the bill by a factor of six. The next lesson\'s divide-and-conquer methods will lean on exactly this ladder, and the one after that\'s balanced trees will charge it for every insertion — the logarithm is not one row of the census, it is the working budget of half the book.',
  },
]
