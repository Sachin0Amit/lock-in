import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* SVG builders — self-contained, house palette, no cross-file imports */
/* ------------------------------------------------------------------ */

export function dld22InductSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const cw = 76
  const gx = 60
  const top = 64
  const headH = 30
  const rh = 30
  const gw = 6 * cw
  const bottom = top + headH + 4 * rh
  const rows = ['00', '01', '10', '11']
  const valCols: { head: string; vals: string[]; hi: string; op: number; color: string }[] = [
    { head: 'x', vals: ['0', '0', '1', '1'], hi: '', op: 0, color: '#1e293b' },
    { head: 'x + x', vals: ['0', '0', '1', '1'], hi: '#7c3aed', op: 0.10, color: '#1e293b' },
    { head: 'x · x', vals: ['0', '0', '1', '1'], hi: '#7c3aed', op: 0.10, color: '#1e293b' },
    { head: 'x + 1', vals: ['1', '1', '1', '1'], hi: '#059669', op: 0.12, color: '#059669' },
    { head: 'x · 0', vals: ['0', '0', '0', '0'], hi: '#dc2626', op: 0.10, color: '#dc2626' },
  ]
  let s = `<svg viewBox="0 0 560 252" role="img" aria-label="Perfect induction grid for T1 and T2: columns x, x + x, x · x, x + 1, x · 0 over the four rows xy = 00, 01, 10, 11; the x + x and x · x columns repeat the x column 0 0 1 1, x + 1 is all ones, x · 0 is all zeros" font-family="${F}">`
  s += `<text x="20" y="26" font-size="14" font-weight="700" fill="#1e293b">Perfect induction — T1 and T2 on every row</text>`
  s += `<text x="20" y="46" font-size="12" fill="#64748b">all four rows of B = {0, 1}², real 0/1 columns — no assumption beyond the postulates</text>`
  s += `<rect x="${gx}" y="${top}" width="${gw}" height="${headH}" fill="#2563eb" fill-opacity="0.12"/>`
  valCols.forEach((c, i) => {
    if (c.hi) {
      s += `<rect x="${gx + (i + 1) * cw + 1}" y="${top + headH}" width="${cw - 2}" height="${4 * rh}" fill="${c.hi}" fill-opacity="${c.op}"/>`
    }
  })
  for (let i = 0; i <= 6; i++) {
    s += `<line x1="${gx + i * cw}" y1="${top}" x2="${gx + i * cw}" y2="${bottom}" stroke="#64748b" stroke-opacity="0.35" stroke-width="1"/>`
  }
  for (let i = 0; i <= 4; i++) {
    s += `<line x1="${gx}" y1="${top + headH + i * rh}" x2="${gx + gw}" y2="${top + headH + i * rh}" stroke="#64748b" stroke-opacity="0.35" stroke-width="1"/>`
  }
  const heads = ['x y', 'x', 'x + x', 'x · x', 'x + 1', 'x · 0']
  heads.forEach((h, i) => {
    s += `<text x="${gx + i * cw + cw / 2}" y="${top + 20}" font-size="13" font-weight="700" fill="#1e293b" text-anchor="middle" ${halo}>${h}</text>`
  })
  rows.forEach((r, i) => {
    s += `<text x="${gx + cw / 2}" y="${top + headH + i * rh + 20}" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>${r}</text>`
  })
  valCols.forEach((c, i) => {
    c.vals.forEach((v, j) => {
      s += `<text x="${gx + (i + 1) * cw + cw / 2}" y="${top + headH + j * rh + 20}" font-size="13" font-weight="600" fill="${c.color}" text-anchor="middle" ${halo}>${v}</text>`
    })
  })
  s += `<text x="${gx}" y="238" font-size="12.5" font-weight="600" fill="#7c3aed" ${halo}>✓ x + x ≡ x and x · x ≡ x — T1, all 4 rows</text>`
  s += `<text x="340" y="238" font-size="12.5" font-weight="600" fill="#059669" ${halo}>x + 1 ≡ 1 — T2</text>`
  s += `<text x="445" y="238" font-size="12.5" font-weight="600" fill="#dc2626" ${halo}>x · 0 ≡ 0 — T2</text>`
  s += `</svg>`
  return s
}

export function dld22ComplementSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  let s = `<svg viewBox="0 0 660 218" role="img" aria-label="De Morgan complement chain for F1: F1 = x'yz' + x'y'z becomes (x'yz')' · (x'y'z)' and then (x + y' + z)(x + y + z'); witness rows 001 and 010 give 0, and the F1' column is 1 0 0 1 1 1 1 1" font-family="${F}">`
  s += `<text x="20" y="24" font-size="14" font-weight="700" fill="#1e293b">The complement craft — De Morgan twice, primes cleaned once</text>`
  s += `<rect x="16" y="44" width="186" height="44" rx="6" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1.4"/>`
  s += `<text x="109" y="71" font-size="12.5" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>F1 = x'yz' + x'y'z</text>`
  s += `<line x1="206" y1="66" x2="217" y2="66" stroke="#2563eb" stroke-width="1.5"/>`
  s += `<polygon points="217,61.5 226,66 217,70.5" fill="#2563eb"/>`
  s += `<rect x="228" y="44" width="204" height="44" rx="6" fill="#7c3aed" fill-opacity="0.10" stroke="#7c3aed" stroke-width="1.4"/>`
  s += `<text x="330" y="71" font-size="12.5" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>F1' = (x'yz')' · (x'y'z)'</text>`
  s += `<line x1="436" y1="66" x2="447" y2="66" stroke="#7c3aed" stroke-width="1.5"/>`
  s += `<polygon points="447,61.5 456,66 447,70.5" fill="#7c3aed"/>`
  s += `<rect x="458" y="44" width="186" height="44" rx="6" fill="#059669" fill-opacity="0.10" stroke="#059669" stroke-width="1.4"/>`
  s += `<text x="551" y="71" font-size="12.5" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>F1' = (x+y'+z)(x+y+z')</text>`
  s += `<text x="109" y="108" font-size="12" fill="#64748b" text-anchor="middle">ones only at rows 001, 010</text>`
  s += `<text x="330" y="108" font-size="12" fill="#64748b" text-anchor="middle">(A + B)' = A' · B' applied</text>`
  s += `<text x="551" y="108" font-size="12" fill="#64748b" text-anchor="middle">T3 cleans the double primes</text>`
  s += `<rect x="16" y="124" width="628" height="56" rx="6" fill="#7c3aed" fill-opacity="0.08" stroke="#7c3aed" stroke-width="1"/>`
  s += `<text x="30" y="146" font-size="12.5" fill="#1e293b" ${halo}>Witness rows: F1 = 1 exactly at 001 and 010, so F1' must read 0 there.</text>`
  s += `<text x="30" y="168" font-size="12" font-weight="600" fill="#059669" ${halo}>001 → (0+1+1)(0+0+0) = 1 · 0 = 0 ✓</text>`
  s += `<text x="340" y="168" font-size="12" font-weight="600" fill="#059669" ${halo}>010 → (0+0+0)(0+1+1) = 0 · 1 = 0 ✓</text>`
  s += `<text x="330" y="204" font-size="12" fill="#64748b" text-anchor="middle">F1' column over xyz = 000…111: [1, 0, 0, 1, 1, 1, 1, 1]</text>`
  s += `</svg>`
  return s
}

/* ------------------------------------------------------------------ */
/* SEAT 2.2 — part c: closing section, quiz, exercises                */
/* ------------------------------------------------------------------ */

export const blocks22c: Block[] = [
  { kind: 'heading', text: 'What the Craft Buys — and Where the Algebra Ends' },

  {
    kind: 'para',
    text: "Add up what the craft bought, in the currency hardware actually pays. Every literal deleted from an expression is a gate input the circuit no longer routes, and every product term deleted is an entire gate that disappears. The rung $x + x'y = x + y$ sheds a literal — and with it the inverter-plus-AND pair that built $x'y$, so the realization becomes a single two-input OR taking $x$ and $y$ raw. The consensus collapse $xy + x'z + yz = xy + x'z$ is heavier: 6 literals to 4, and the AND gate producing $yz$ vanishes, leaving the output OR with two inputs instead of three. Read a product term as an AND gate (inverters feeding its complemented literals) and a sum of terms as one OR gate fanning them together, and the lesson's literal ledger becomes a bill of materials — T1 through T6 are discount coupons, and De Morgan is the exchange desk between AND-organization and OR-organization.",
  },

  {
    kind: 'para',
    text: "Now the honest paragraph, because a craft deserves a truthful manual: algebraic simplification has no guaranteed recipe. Every theorem on the ladder is true, but nothing in T1–T6 tells you which one to fire first — whether to factor, to expand, to insert a consensus term and collapse it, or to dual the whole expression and work on the mirror. The accepted description of the method is cut-and-try: apply identities that look promising, backtrack when a form refuses to shrink, and stop when no local move helps — with no certificate that the stopping point is the true minimum. Chapter 3 closes exactly this gap with the map method: a Karnaugh map mechanizes the hunt, turning 'find the consensus' into 'find adjacent cells', so minimal covers are read off a grid instead of guessed at. Until then the working discipline stands: name the law at every step, and let a witness row arbitrate any collapse you doubt.",
  },

  {
    kind: 'para',
    text: "One vocabulary gap remains before the craft scales to whole designs: expressions need canonical names, so that two forms of one function can be compared — and complemented — without trusting either shape. Section 2.3 builds that bridge: minterm sums (Σ) and maxterm products (Π) pin every three-variable function to its exact truth-table rows, standard forms interpolate between canonical and minimum, and the De Morgan craft of this section hands over the product-of-sums twin of any sum-of-products expression. Remember, though, that the twin by duality is a different function — it is the complement that is wired to $1 - F$ — and that distinction is why minimizing a product of sums is its own art rather than SOP work read backwards. With the ladder climbed, the craft practiced, and the complement tamed, the canonical bridge is the last stop before chapter 2's gate census.",
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'GATE CS: the literal count is the score',
    text: "The GATE Digital Logic section adores literal-minimum forms: a 3-variable expression arrives and the options differ by exactly one identity from this lesson. Before committing, run the ledger — the consensus deletion alone moves $xy + x'z + yz$ (6 literals, 3 product terms) to $xy + x'z$ (4 literals, 2 terms), and $x + x'y = x + y$ is the single most reused shrink in the paper. When two options look equal, evaluate a witness row with pinned values: the dual $(x + y)(x' + z)$ of $G = xy + x'z$ reads 0 at $(0, 0, 1)$ while $G$ reads 1 — so the dual is never the answer to 'simplify $G$', while $G' = (x' + y')(x + z')$ is. One row of perfect induction kills more plausible-looking distractors than any amount of algebra.",
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'On the theorem ladder built in this lesson, which pair of identities is T1 — the first rung, provable by perfect induction with nothing but the element table?',
        options: [
          '$x + x = x$ and $x \\cdot x = x$ — idempotence',
          '$x + 1 = 1$ and $x \\cdot 0 = 0$ — domination',
          "$(x')' = x$ — involution",
          "$(x + y)' = x'y'$ — De Morgan's theorems",
          '$x + xy = x$ — absorption',
        ],
        answer: 0,
        explain:
          'T1 is idempotence: on the induction grid, $x + x$ and $x \\cdot x$ trace the $x$ column [0, 0, 1, 1] row for row — 0 + 0 = 0, 1 + 1 = 1, 0 · 0 = 0, 1 · 1 = 1. Each distractor is a later rung of the same ladder: domination (option 2) makes $x + 1$ the constant column [1, 1, 1, 1] and $x \\cdot 0$ the constant [0, 0, 0, 0]; involution (option 3) merely undoes a prime; De Morgan (option 4) and absorption (option 5) are proved from T1–T4 and close the ladder as T5 and T6 — none of them is the first rung.',
      },
      {
        q: 'Apply the duality craft — swap every $+$ with $\\cdot$ and every $\\cdot$ with $+$, primes untouched — to the true identity $x + x\'y = x + y$. What does the craft deliver?',
        options: [
          "$x'(x' + y') = x'y'$",
          "$x(x' + y) = xy$",
          "$x + x'y = x + y$, unchanged — duality never alters an identity",
          "$x(x' + y) = x + y$",
          "$x'y' = x'y'$",
        ],
        answer: 1,
        explain:
          "Swapping operators turns $x + x'y$ into $x \\cdot (x' + y)$ and the right side $x + y$ into $x \\cdot y$, giving the pinned dual-twin $x(x' + y) = xy$ — which is true, since $xx' + xy = 0 + xy = xy$. Option 1 also complements every variable: that is complementation, not duality. Option 2 is a non-move — duality by definition changes the operators. Option 3 duals the left side but forgets to dual the right. Option 4 is De Morgan's craft applied to both sides — $(x + x'y)' = x'(x + y') = x'y'$ and $(x + y)' = x'y'$ — a true but trivial statement that no swap of $+$ and $\\cdot$ produces.",
      },
      {
        q: 'The consensus theorem reads $xy + x\'z + yz = xy + x\'z$. Which term is the removable consensus term, and why is deleting it safe?',
        options: [
          '$xy$, because $z$ already implies it',
          "$x'z$, because $y$ is irrelevant once $x = 0$",
          '$yz$, because $yz = xy$ at every row where $x = 1$',
          "$yz$ — whenever $yz = 1$, either $x = 1$ (so $xy = 1$) or $x = 0$ (so $x'z = 1$), and $xy + x'z$ already reads 1",
          'None — all three terms are needed; the 8-row columns differ',
        ],
        answer: 3,
        explain:
          'The consensus term is $yz$: it fires only at rows 011 and 111, and there the survivors already cover it — $x\'z = 1$ at 011, $xy = 1$ at 111 — so both expressions share the pinned column [0, 1, 0, 1, 0, 0, 1, 1] and the deletion cuts 6 literals to 4. Option 1 deletes $xy$, the sole 1 at row 110 ($x\'z = 0$ and $yz = 0$ there), so its column would break. Option 2 deletes $x\'z$, the sole 1 at row 001. Option 3\'s reason is false at $(0, 1, 1)$: $yz = 1$ but $xy = 0 \\cdot 1 = 0$. Option 5 is refuted by the pinned 8-row check: the two expressions agree on every row.',
      },
      {
        q: 'By De Morgan\'s theorems, the complement of $G = xy + x\'z$ is:',
        options: [
          "$x'y' + xz$ — the complement pushed onto each product",
          "$(x + y)(x' + z)$ — the dual of $G$",
          "$(x' + y') + (x + z')$ — the complemented brackets summed",
          "$x'y' + xz'$",
          "$(x' + y')(x + z')$",
        ],
        answer: 4,
        explain:
          'Complement of a sum is the product of complements: $G\' = (xy)\' \\cdot (x\'z)\' = (x\' + y\')(x\'\' + z\') = (x\' + y\')(x + z\')$, the double prime cleaned by T3. Witness: at $(0, 0, 1)$, $G = 0 \\cdot 0 + 1 \\cdot 1 = 1$, so $G\'$ must read 0, and $(1 + 1)(0 + 0) = 1 \\cdot 0 = 0$ ✓. Option 1 reads 1 there ($x\'y\' = 1 \\cdot 1 = 1$) — wrong. Option 2 is the dual: it coincidentally reads 0 at $(0, 0, 1)$ but also reads 0 at $(0, 0, 0)$ where $G\' = (1 + 1)(1 + 0) = 1$ — the dual is a third function, not the complement. Option 3 sums where De Morgan multiplies: $(1 + 1) + (0 + 0) = 1 \\ne 0$ at $(0, 0, 1)$. Option 4 fails the same witness ($x\'y\' = 1$) and mangles $(x\'z)\' = x + z\'$ besides.',
      },
      {
        q: '$G = xy + x\'z$ and its dual $D = (x + y)(x\' + z)$. Which statement about the pair is the honest one?',
        options: [
          '$D = G$ on all 8 rows — duality preserves a function',
          "$D = G'$ on all 8 rows — the dual is the complement in disguise",
          '$D \\ne G$: at $(0, 0, 1)$, $G = 0 \\cdot 0 + 1 \\cdot 1 = 1$ while $D = (0 + 0)(1 + 1) = 0$',
          '$D \\ne G$ because the two agree on no row at all',
          '$D = G$ exactly when $x = 1$',
        ],
        answer: 2,
        explain:
          'The pinned witness settles it: at $(0, 0, 1)$ the dual reads $(0 + 0)(1 + 1) = 0 \\cdot 1 = 0$ while $G = 0 + 1 = 1$ — different functions, so option 1 is out. Option 4 overstates: $D$ and $G$ agree on four rows — both 0 at 000, 100, 101 and both 1 at 011 — yet the four disagreements (001, 010, 110, 111) already break equality. Option 2 fails at $(0, 0, 0)$: $G$ reads 0 there so $G\'$ reads 1, but $D = (0 + 0)(1 + 0) = 0$. Option 5 fails at $(1, 0, 1)$: $D = (1 + 0)(0 + 1) = 1$ while $G = 1 \\cdot 0 + 0 \\cdot 1 = 0$. The duality principle guarantees that true identities dual to true identities; it never promises a function equals its own dual.',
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
            q: 'Prove the first two rungs of the ladder by perfect induction: T1 ($x + x = x$, $x \\cdot x = x$) and T2 ($x + 1 = 1$, $x \\cdot 0 = 0$). Evaluate all four expressions on every row of the 4-row table and compare the columns.',
            solution: [
              'Take perfect induction seriously: evaluate every side at every element of $B = \\{0, 1\\}$, so the 4-row table $(x, y) = 00, 01, 10, 11$ exhausts the cases — $x = 0$ on the top pair of rows and $x = 1$ on the bottom pair.',
              'Now, row $x = 0$: $x + x = 0 + 0 = 0$ and $x \\cdot x = 0 \\cdot 0 = 0$, both matching $x$; $x + 1 = 0 + 1 = 1$; $x \\cdot 0 = 0 \\cdot 0 = 0$.',
              'So, row $x = 1$: $x + x = 1 + 1 = 1$ and $x \\cdot x = 1 \\cdot 1 = 1$, both matching $x$; $x + 1 = 1 + 1 = 1$; $x \\cdot 0 = 1 \\cdot 0 = 0$.',
              'Check the columns: $x$ reads [0, 0, 1, 1]; $x + x$ reads [0, 0, 1, 1] — identical; $x \\cdot x$ reads [0, 0, 1, 1] — identical; $x + 1$ reads [1, 1, 1, 1]; $x \\cdot 0$ reads [0, 0, 0, 0].',
              'Hence $x + x = x$ and $x \\cdot x = x$ hold on every row (T1), and $x + 1 = 1$, $x \\cdot 0 = 0$ hold on every row (T2) — theorems of the algebra, owing nothing to luck.',
            ],
            answer:
              '$x + x$ and $x \\cdot x$ trace $x$\'s column [0, 0, 1, 1]; $x + 1$ is [1, 1, 1, 1]; $x \\cdot 0$ is [0, 0, 0, 0] — T1 and T2 hold on all four rows.',
            figures: [
              {
                caption:
                  'Perfect-induction grid for T1 and T2: the $x + x$ and $x \\cdot x$ columns repeat $x$\'s column [0, 0, 1, 1] on all four rows; $x + 1$ is the constant-1 column and $x \\cdot 0$ the constant-0 column.',
                svg: dld22InductSvg(),
              },
            ],
          },
          {
            q: 'Dual the identity $x \\cdot (y + x\') = xy$ — swap the operators, primes untouched — and then simplify the dual\'s left side to minimum literals, proving the dual identity along the way.',
            solution: [
              "Take the craft literally: the left side $x \\cdot (y + x')$ becomes $x + y \\cdot x'$ and the right side $xy$ becomes $x + y$, so the dual identity to prove is $x + yx' = x + y$.",
              'Now, simplify the left side with the distributive identity $x + yz = (x + y)(x + z)$, reading $yx\'$ as the product: $x + yx\' = (x + y)(x + x\')$.',
              'So, complementation fires: $x + x\' = 1$ (P5), and multiplying by the identity 1 is a no-op (P2): $(x + y) \\cdot 1 = x + y$.',
              "Hence $x + yx' = x + y$ — 3 literals collapse to 2 — precisely the dual-twin of $x(x' + y) = xy$ met in the lesson body.",
              'Check the chain at boundary rows: at $(x, y) = (0, 1)$, $x + yx\' = 0 + 1 \\cdot 1 = 1$ and $x + y = 0 + 1 = 1$ ✓; at $(1, 0)$, $1 + 0 \\cdot 0 = 1$ and $1 + 0 = 1$ ✓ — the remaining two rows trace just as easily.',
            ],
            answer:
              "$x + yx' = (x + y)(x + x') = (x + y) \\cdot 1 = x + y$ — the dual of $x(y + x') = xy$ is the true identity $x + yx' = x + y$.",
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Reduce $x\'y\'z + x\'yz + xy\'$ to a minimum-literal sum of products, and justify stopping where you stop.',
            solution: [
              "Take the first two terms, which share $x'z$: $x'y'z + x'yz = x'z(y' + y)$.",
              "So, the bracket is a complement pair: $y' + y = 1$ (P5) and $x'z \\cdot 1 = x'z$ (P2) — the expression is now $x'z + xy'$, 8 literals down to 4.",
              "Now, argue stopping: $x'z$ and $xy'$ share no complement pair to factor ($x$ against $x'$, $z$ against $y'$), no absorption applies (neither term contains the other), and the consensus deletion needs a $yz$-shaped third term, which is absent.",
              'Check by perfect induction: $x\'z = 1$ at rows 001, 011 and $xy\' = 1$ at rows 100, 101, so the reduced form\'s ones are $\\{1, 3, 4, 5\\}$ — column [0, 1, 0, 1, 1, 1, 0, 0]. The original fires $x\'y\'z$ at 001 only, $x\'yz$ at 011 only, $xy\'$ at 100 and 101 — the same set $\\{1, 3, 4, 5\\}$.',
              'Hence $x\'y\'z + x\'yz + xy\' = x\'z + xy\'$: 4 literals in 2 terms, and the columns match on all 8 rows.',
            ],
            answer:
              "$x'z + xy'$ — 8 literals collapsed to 4; ones at rows $\\{1, 3, 4, 5\\}$ on both forms.",
          },
          {
            q: 'Complement $G = xy + x\'z$ with De Morgan\'s theorems down to a product of sums, then verify the result at the witness row $(0, 0, 1)$ and at one zero-row of $G$.',
            solution: [
              "Take De Morgan on the outer sum first: complement of a sum is the product of complements — $G' = (xy)' \\cdot (x'z)'$.",
              "Now, De Morgan each product: $(xy)' = x' + y'$ and $(x'z)' = x'' + z' = x + z'$, the double prime cleaned by T3, $(x')' = x$.",
              "So, $G' = (x' + y')(x + z')$ — a product of sums, the same three-step craft the figure below runs on $F_1 = x'yz' + x'y'z$.",
              'Check the witness row $(0, 0, 1)$: $G = 0 \\cdot 0 + 1 \\cdot 1 = 1$, so $G\'$ must read 0 — and $(x\' + y\')(x + z\') = (1 + 1)(0 + 0) = 1 \\cdot 0 = 0$ ✓.',
              'Check a zero-row, $(0, 0, 0)$: $G = 0 \\cdot 0 + 1 \\cdot 0 = 0$, so $G\'$ must read 1 — and $(1 + 1)(1 + 0) = 1 \\cdot 1 = 1$ ✓.',
              "Hence $G' = (x' + y')(x + z')$ matches $1 - G$ on the sampled rows and, by De Morgan, on all 8.",
            ],
            answer:
              "$G' = (x' + y')(x + z')$; at $(0, 0, 1)$: $G = 1$ and $(1 + 1)(0 + 0) = 0$ ✓.",
            figures: [
              {
                caption:
                  "The complement craft on $F_1 = x'yz' + x'y'z$: De Morgan turns the sum into a product of complemented brackets, T3 cleans the double primes, and the witness rows 001 and 010 — where $F_1 = 1$ — confirm $F_1' = 0$ on both.",
                svg: dld22ComplementSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Without a truth table, show that $x\'y + xy\' + xy = x + y$, reducing 6 literals to 2. Name every identity you fire.',
            solution: [
              "Take the two terms that share $x$: $xy' + xy = x(y' + y)$ by P4(a) run backwards (factoring).",
              'So, the bracket collapses: $y\' + y = 1$ (P5) and $x \\cdot 1 = x$ (P2), leaving $x\'y + x$ — 4 literals at this checkpoint.',
              "Now, fire the ladder identity $x + x'y = x + y$ — or re-derive it in one line: $x + x'y = (x + x')(x + y)$ by the distributive law $x + yz = (x + y)(x + z)$ applied to the product $x'y$.",
              "So, $x + x' = 1$ (P5) and $1 \\cdot (x + y) = x + y$ (P2): the whole expression folds to $x + y$ — three product terms collapse to none, and the output OR now takes $x$ and $y$ raw.",
              'Check at the rows where carelessness bites: $(0, 1)$: LHS $= 1 \\cdot 1 + 0 \\cdot 0 + 0 \\cdot 1 = 1$, RHS $= 0 + 1 = 1$ ✓; $(1, 0)$: LHS $= 0 + 1 + 0 = 1$, RHS $= 1$ ✓; $(0, 0)$: both sides 0 ✓; $(1, 1)$: both sides 1 ✓.',
              'Hence $x\'y + xy\' + xy = x + y$, and the ledger reads 6 literals → 2.',
            ],
            answer:
              "$x'y + xy' + xy = x'y + x = (x + x')(x + y) = x + y$ — 6 literals collapsed to 2.",
          },
          {
            q: "The duality principle says every true identity stays true when dualled. Yet the dual $D = (x + y)(x' + z)$ of the function $G = xy + x'z$ is not $G$. Resolve the apparent contradiction with the witness row $(0, 0, 1)$, and state exactly what duality does and does not promise.",
            solution: [
              'Take the principle at full strength: it speaks about identities. If $E_1 = E_2$ holds for every assignment, then replaying the proof with the operators swapped also holds for every assignment — because the postulates stand in dual pairs ($x + 0 = x$ with $x \\cdot 1 = x$; $x + x\' = 1$ with $x \\cdot x\' = 0$; and so on through T1–T6).',
              "Now, notice what is missing for a lone function: $G$ appears in no equation, so the principle has nothing to preserve. The dual $D$ is simply the expression obtained by swapping $G$'s operators — a new function, not a consequence of any theorem.",
              'So, test the witness $(x, y, z) = (0, 0, 1)$: $G = 0 \\cdot 0 + 1 \\cdot 1 = 1$, while $D = (0 + 0)(1 + 1) = 0 \\cdot 1 = 0$ — the pinned disagreement, dual 0 against $G$ 1.',
              "Check that the dual is not the complement either: $G' = (x' + y')(x + z')$ reads $(1 + 1)(1 + 0) = 1$ at $(0, 0, 0)$, while $D = (0 + 0)(1 + 0) = 0$ there — a third function altogether.",
              'Hence: duality maps true identities to true identities (a theorem about the symmetry of the postulates); the dual of a bare function is just another expression, equal to the original only when the function happens to be self-dual — which $G$ is not, disagreeing on rows 001, 010, 110, 111. That is why minimizing a product of sums in ch. 3 is its own art, not a mirror of SOP minimization.',
            ],
            answer:
              'Duality preserves identities, not functions — witness: $D(0, 0, 1) = 0$ while $G(0, 0, 1) = 1$.',
          },
        ],
      },
    ],
  },
]
