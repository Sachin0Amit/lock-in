import type { Block } from '../../../src/data/library/types'

function dld21PrecedenceSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', danger = '#dc2626'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, label: string, lx = 0, ly = 0) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" fill-opacity="0.12" stroke="${stroke}" stroke-width="1.5"/>` +
    `<text x="${x + w / 2 + lx}" y="${y + h / 2 + 4 + ly}" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>${label}</text>`
  const wire = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${muted}" stroke-width="1.3"/>`
  const node = (x: number, y: number, label: string, fill: string) =>
    `<circle cx="${x}" cy="${y}" r="13" fill="${fill}" fill-opacity="0.15" stroke="${fill}" stroke-width="1.4"/>` +
    `<text x="${x}" y="${y + 4}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${label}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 300" role="img" aria-label="Evaluation tree for x prime plus y z: the complement evaluates first, the AND next, the OR last; the binding trap witness at row 000 gives 1 versus 0 for the mis-parenthesized reading." font-family="ui-sans-serif, system-ui, sans-serif">
  <defs>
    <marker id="dld21p-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${muted}"/></marker>
  </defs>
  <text x="310" y="26" text-anchor="middle" font-size="14" font-weight="600" fill="${ink}" ${halo}>One expression, two readings: x' + yz</text>
  ${box(70, 46, 200, 30, accent, accent, 'x\' + yz  (precedence reads it)')}
  ${box(360, 46, 210, 30, accent2, accent2, '(x\' + y) · z  (parentheses added)')}
  ${wire(170, 76, 170, 104)}
  ${wire(465, 76, 465, 104)}
  ${node(110, 122, 'NOT', accent)}
  ${node(230, 122, 'AND', accent)}
  ${node(170, 164, 'OR', accent)}
  ${wire(110, 135, 110, 150)}
  ${wire(230, 135, 230, 150)}
  ${wire(110, 150, 158, 150)}
  ${wire(230, 150, 182, 150)}
  ${wire(170, 177, 170, 196)}
  <text x="170" y="212" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>complement first → AND second → OR last</text>
  ${node(400, 122, 'OR', accent2)}
  ${node(530, 122, 'AND', accent2)}
  ${wire(400, 135, 400, 150)}
  ${wire(530, 135, 530, 150)}
  ${wire(400, 150, 518, 150)}
  ${wire(530, 150, 542, 150)}
  ${wire(465, 135, 465, 150)}
  <text x="465" y="212" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>the added parentheses reorder the tree</text>
  ${box(60, 232, 240, 46, danger, danger, 'row (0,0,0):  x\'+yz = 1 + 0 = 1')}
  ${box(330, 232, 240, 46, '#059669', '#059669', 'row (0,0,0):  (x\'+y)·z = 1 · 0 = 0')}
  <text x="310" y="284" text-anchor="middle" font-size="12" fill="${danger}" ${halo}>same variables, different trees, different answers — the binding trap</text>
</svg>`
}

export const blocks21b: Block[] = [
  { kind: 'heading', text: 'Five Ways Boolean Algebra Refuses to Be Ordinary Algebra' },
  { kind: 'para', text: 'The fastest way to internalize the postulates is to see what they refuse to carry over from the algebra you learned in school. The first refusal is the associative law: Huntington\u2019s list of 1904 simply omits it, and that omission is not carelessness. Associativity in Boolean algebra is a *theorem* — Theorem 4 — derived from the six postulates rather than demanded of them, and the derivation matters because it shows the postulate set is not minimal padding but a genuine skeleton. On the two-element set the law does hold (the engine\u2019s exhaustive check confirms $x + (y + z) = (x + y) + z$ and $x \\cdot (y \\cdot z) = (x \\cdot y) \\cdot z$ on all eight rows), so nothing is lost — but the *status* of the law changes: it is earned, not assumed.' },
  { kind: 'para', text: 'The second refusal is the one that startles every newcomer: Boolean algebra lets OR distribute over AND. In ordinary numbers $2 + (3 \\times 5) = 17$ while $(2 + 3) \\times (2 + 5) = 35$, and no algebra of numbers ever repairs that gap. In Boolean algebra the twin laws stand together — $x \\cdot (y + z) = xy + xz$ and $x + yz = (x + y)(x + z)$ — each the exact dual of the other. The second law is not a curiosity; it is what makes product-of-sums forms respectable, and seat 2.3 will lean on it heavily when canonical forms arrive in their two costumes.' },
  { kind: 'callout', tone: 'warn', title: 'The distributive law that ordinary algebra denies you', text: 'The identity $x + yz = (x + y)(x + z)$ is a theorem of Boolean algebra and a falsehood of ordinary algebra. The engine verified it on all eight rows of $(x, y, z)$ — and the same eight rows refute it for ordinary numbers. When you feel your hands reaching for an ordinary-algebra reflex, pause and check which algebra you are standing in.' },
  { kind: 'para', text: 'The third refusal removes subtraction and division entirely. Postulate 5 defines a complement, but no inverse: there is no element $y$ with $x + y = 0$ other than the trivial case, and no element $z$ with $x \\cdot z = 1$ beyond $x = 1$. One minus sign, and the structure would collapse into something else entirely. The practical consequence is a rule of craft: every Boolean identity is an *equivalence between expressions*, never a rearrangement by cancellation. You may not subtract $y$ from both sides; you may only rewrite each side until the postulates declare them the same. Fourth, the complement $x\u2019$ is a first-class operator with its own column in the operator tables — ordinary algebra simply has no counterpart of $x\u2019$ sitting beside $x$. And fifth, the set $B = \\{0, 1\\}$ carries exactly two elements where the real numbers carry infinitely many; every census the chapter prints (4 functions of one variable, 16 of two, 256 of three) is that smallness compounded.' },
  { kind: 'terms', items: [
    { term: 'Derived theorem', def: 'A law not in the postulate list but provable from it — associativity is Theorem 4 here, derived, not assumed.' },
    { term: 'No-inverses property', def: 'Boolean algebra has no subtraction or division; identities are proven by rewriting both sides, never by cancelling.' },
  ] },
  { kind: 'example', title: 'Illustration 2. Evaluate $x\u2019y\u2019 + xz$ under the precedence discipline.', steps: [
    'Take the rows one at a time with $z = 1$ fixed, complementing first, multiplying second, adding last.',
    'So, row $(x, y) = (0, 0)$: the complements give $x\u2019 = 1$ and $y\u2019 = 1$, so $x\u2019y\u2019 = 1 \\cdot 1 = 1$ and $xz = 0 \\cdot 1 = 0$; the sum is $1 + 0 = 1$.',
    'Now, row $(0, 1)$: $x\u2019y\u2019 = 1 \\cdot 0 = 0$ and $xz = 0 \\cdot 1 = 0$; the sum is $0 + 0 = 0$.',
    'Now, row $(1, 0)$: $x\u2019y\u2019 = 0 \\cdot 1 = 0$ and $xz = 1 \\cdot 1 = 1$; the sum is $0 + 1 = 1$.',
    'Now, row $(1, 1)$: $x\u2019y\u2019 = 0 \\cdot 0 = 0$ and $xz = 1 \\cdot 1 = 1$; the sum is $0 + 1 = 1$.',
    'Hence the result column reads $[1, 0, 1, 1]$ over the rows $xy = 00, 01, 10, 11$ — four rows, four honest evaluations, and every intermediate a one-step look at the operator tables.',
  ], answer: '$x\u2019y\u2019 + xz$ at $z = 1$ reads $[1, 0, 1, 1]$ over $xy = 00, 01, 10, 11$.' },
  { kind: 'heading', text: 'Precedence: the Grammar That Decides Which Tree You Drew' },
  { kind: 'para', text: 'An expression like $x\u2019 + yz$ is not a string of symbols with a free-for-all meaning; Boolean expressions carry a precedence grammar exactly as arithmetic does. Complement binds tightest, AND binds next, OR binds last, and parentheses override all three. The grammar matters because each reading *is* a different expression tree, and different trees can compute different functions from the same symbols. The engine\u2019s witness row makes the trap concrete: at $(x, y, z) = (0, 0, 0)$ the precedence reading gives $x\u2019 + yz = 1 + (0 \\cdot 0) = 1 + 0 = 1$, while the parenthesized reading gives $(x\u2019 + y) \\cdot z = (1 + 0) \\cdot 0 = 1 \\cdot 0 = 0$ — one and zero from the same three variables. The row $(0, 1, 0)$ betrays the same split, $1$ against $0$; the row $(1, 0, 0)$ happens to agree at $0 = 0$, which is exactly why a single spot-check can fool you.' },
  { kind: 'figure', caption: 'The same symbols under two readings: precedence builds the complement-then-AND-then-OR tree on the left; adding parentheses reorders the tree on the right. The pinned row (0,0,0) splits them: 1 against 0.', svg: dld21PrecedenceSvg() },
  { kind: 'para', text: 'The first expression census of the chapter falls straight out of this discipline. Evaluate $x\u2019y + xy\u2019$ on the four rows $xy = 00, 01, 10, 11$: row 00 gives $1 \\cdot 0 + 0 \\cdot 1 = 0$, row 01 gives $1 \\cdot 1 + 0 \\cdot 0 = 1$, row 10 gives $0 \\cdot 0 + 1 \\cdot 1 = 1$, row 11 gives $0 \\cdot 1 + 1 \\cdot 0 = 0$. The column $[0, 1, 1, 0]$ is XOR\u2019s column — the engine confirms the identity on every row — and it is worth pausing on: the very first two-term expression a student composes from the postulate tables lands on the one operator that gets its own gate in seat 2.4. The sibling census $x\u2019y\u2019 + x\u2019y = x\u2019(y\u2019 + y) = x\u2019 \\cdot 1 = x\u2019$ collapses to the complement column $[1, 1, 0, 0]$ by one factoring step and P5(a) — algebra and grammar working together for the first time.' },
  { kind: 'para', text: 'And the census behind all censuses: a Boolean function of $n$ variables *is* one column of $2^n$ output bits, one bit per input row. Choose each bit freely and you have counted every possible function: $n = 1$ gives $2^2 = 4$ functions, $n = 2$ gives $2^4 = 16$, $n = 3$ gives $2^8 = 256$, and $n = 4$ gives $2^{16} = 65{,}536$. The column view makes the arithmetic honest — nothing is assumed about expressibility or gates; it is pure counting over the operator tables of this seat. Seat 2.4 will walk those sixteen two-variable columns one by one and name the families they fall into.' },
  { kind: 'callout', tone: 'insight', title: 'Count the columns, not the formulas', text: 'The census $2^{2^n}$ counts *functions*, not expressions. Sixteen functions of two variables, but infinitely many expressions that name them — the whole craft of seats 2.2 and 2.3 is navigating from an arbitrary expression to the column it names, and the whole craft of ch.3 is finding the cheapest expression that names it.' },
]
