import type { Block } from '../../../src/data/library/types'

/* ================================================================== */
/* 9.7 THE DOORSTEP: THE PROOF THEORY — CS RUN 79, seat alg07, part A.   */
/* Born-ELI5 per protocol amendment 17 (COMMON_SPEC.md). Every number    */
/* below was computed by pin_check_alg9.py (section 9.7) BEFORE any      */
/* prose was written: 2^10 = 1024; 2^20 = 1,048,576; 2^50 ~ 1.1259e15;   */
/* 10! = 3,628,800; at one operation per nanosecond 2^30 ~ 1.074 s,      */
/* 2^40 ~ 1099.5 s and 2^64 ~ 584.5 years; the crossover seed reads      */
/* 10^2 = 100 < 2^10 = 1024. CLRS 3e ch.34 is the structural ground      */
/* (study, never reproduce); every roster, number and figure here is     */
/* our engine's. SVG law: sanctioned palette only, every svg carries     */
/* aria-label, no caret inside SVG text (Unicode superscripts only), no  */
/* raw angle bracket in SVG text, pill width computed from the label.    */
/* ================================================================== */

/* A small pill whose width grows with its label (never a fixed box). */
function pill07a(x: number, y: number, label: string, fill: string, ink: string): string {
  const w = Math.round(label.length * 6.3 + 18)
  return `<rect x="${x}" y="${y}" width="${w}" height="21" rx="10.5" fill="${fill}"/><text x="${x + w / 2}" y="${y + 14.5}" font-size="11" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Body figure 1 — the doorstep: one door, two errands. Left, finding   */
/* from nothing: a street of doors, no fast key known. Right, checking   */
/* a handed answer: a short tick list that settles the claim quickly.    */
function doorStepSvg(): string {
  const W = 640
  const H = 332
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs>`
  out += `<marker id="a07a-green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#059669"/></marker>`
  out += `<marker id="a07a-red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#dc2626"/></marker>`
  out += `</defs>`
  out += `<text x="${W / 2}" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">One doorstep, two errands: find the answer from nothing, or check a handed one</text>`
  /* left zone — the street of doors */
  out += `<text x="106" y="50" font-size="11" font-weight="700" text-anchor="middle" fill="#dc2626">FINDING (no hint)</text>`
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 8; c++) {
      const x = 30 + c * 22
      const y = 62 + r * 30
      const open = r === 1 && c === 5
      out += `<rect x="${x}" y="${y}" width="16" height="24" rx="2" fill="${open ? '#059669' : '#e2e8f0'}" stroke="${open ? '#047857' : '#94a3b8'}" stroke-width="1"/>`
      out += `<circle cx="${x + 12.5}" cy="${y + 12}" r="1.4" fill="${open ? '#ffffff' : '#94a3b8'}"/>`
    }
  }
  out += `<text x="106" y="196" font-size="10.5" text-anchor="middle" fill="#64748b">walk the street until one opens —</text>`
  out += `<text x="106" y="210" font-size="10.5" text-anchor="middle" fill="#64748b">2¹⁰ = 1024 doors on our witness</text>`
  out += pill07a(46, 222, 'no fast key known', '#fee2e2', '#dc2626')
  out += `<line x1="186" y1="150" x2="258" y2="150" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#a07a-red)"/>`
  /* centre — the door on its doorstep */
  out += `<text x="320" y="66" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">the answer room</text>`
  out += `<rect x="272" y="80" width="96" height="140" rx="6" fill="#334155"/>`
  out += `<rect x="286" y="94" width="68" height="50" rx="4" fill="#1e293b"/>`
  out += `<circle cx="352" cy="168" r="4.5" fill="#e2e8f0"/>`
  out += `<rect x="248" y="220" width="144" height="12" rx="3" fill="#cbd5e1"/>`
  out += `<rect x="236" y="232" width="168" height="12" rx="3" fill="#e2e8f0"/>`
  out += `<text x="320" y="260" font-size="10.5" text-anchor="middle" fill="#64748b">the doorstep</text>`
  /* right zone — the handed answer */
  out += `<text x="534" y="50" font-size="11" font-weight="700" text-anchor="middle" fill="#047857">CHECKING (answer handed over)</text>`
  out += `<rect x="449" y="62" width="170" height="104" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<text x="461" y="82" font-size="11" font-weight="700" fill="#334155">finished attempt</text>`
  const ticks = ['every bead present', 'pattern matches', 'clasp closes']
  ticks.forEach((t, i) => {
    const y = 98 + i * 22
    out += `<circle cx="470" cy="${y}" r="7" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>`
    out += `<path d="M466 ${y} L469.5 ${y + 3.5} L474.5 ${y - 3.5}" stroke="#059669" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    out += `<text x="484" y="${y + 4}" font-size="10.5" fill="#334155">${t}</text>`
  })
  out += `<line x1="449" y1="150" x2="374" y2="150" stroke="#059669" stroke-width="2.5" marker-end="url(#a07a-green)"/>`
  out += `<text x="534" y="186" font-size="10.5" text-anchor="middle" fill="#64748b">tick the short list, then knock —</text>`
  out += `<text x="534" y="200" font-size="10.5" text-anchor="middle" fill="#64748b">checking stays quick</text>`
  out += pill07a(468, 212, 'the check-fast key', '#dcfce7', '#047857')
  /* bottom band — the two clubs */
  out += pill07a(137, 282, 'P — the find-fast club', '#dbeafe', '#1e293b')
  out += pill07a(334, 282, 'NP — the check-fast club', '#dcfce7', '#047857')
  out += `<text x="${W / 2}" y="318" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">easy to check, possibly hard to find — that is the doorstep</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A door labelled the answer room stands on a small doorstep. On the left, a street of thirty-two small doors, one of them green, represents finding with no hint: the ten-switch witness has 1024 doors in total and no fast key is known. On the right, a card titled finished attempt carries three ticked checks, and a green arrow leads from the card to the door: checking a handed answer stays quick. Below sit two pills, P the find-fast club and NP the check-fast club.">${out}</svg>`
}

/* Body figure 2 — the exponent census on a digit ladder. Bar length is   */
/* the number of digits (a log scale), the only honest way to let 1024   */
/* and 1.1259e15 share one picture.                                      */
function censusLadderSvg(): string {
  const W = 640
  const H = 302
  const rows = [
    { label: '2¹⁰ = 1024', value: Math.log10(1024), digits: '4 digits', fill: '#2563eb' },
    { label: '2²⁰ = 1,048,576', value: Math.log10(1048576), digits: '7 digits', fill: '#2563eb' },
    { label: '10! = 3,628,800', value: Math.log10(3628800), digits: '7 digits', fill: '#7c3aed' },
    { label: '2³⁰ = 1,073,741,824', value: Math.log10(2 ** 30), digits: '10 digits', fill: '#2563eb' },
    { label: '2⁴⁰ = 1,099,511,627,776', value: Math.log10(2 ** 40), digits: '13 digits', fill: '#2563eb' },
    { label: '2⁵⁰ ~ 1.1259e15', value: Math.log10(1.1259e15), digits: '16 digits', fill: '#2563eb' },
  ]
  const x0 = 170
  const x1 = 618
  const logMin = 2
  const logMax = 16
  const sx = (v: number) => x0 + ((v - logMin) * (x1 - x0)) / (logMax - logMin)
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The exponent census on a digit ladder — a bar shows how many digits the number carries</text>`
  const decades = [
    { v: 3, t: '10³' },
    { v: 6, t: '10⁶' },
    { v: 9, t: '10⁹' },
    { v: 12, t: '10¹²' },
    { v: 15, t: '10¹⁵' },
  ]
  decades.forEach((d) => {
    const x = sx(d.v)
    out += `<line x1="${x.toFixed(1)}" y1="54" x2="${x.toFixed(1)}" y2="244" stroke="#e2e8f0" stroke-width="1"/>`
    out += `<text x="${x.toFixed(1)}" y="46" font-size="10.5" text-anchor="middle" fill="#94a3b8">${d.t}</text>`
  })
  rows.forEach((r, i) => {
    const y = 60 + i * 32
    const w = sx(r.value) - x0
    out += `<text x="${x0 - 10}" y="${y + 14}" font-size="10.5" font-weight="700" text-anchor="end" fill="#334155">${r.label}</text>`
    out += `<rect x="${x0}" y="${y}" width="${w.toFixed(1)}" height="20" rx="5" fill="${r.fill}"/>`
    out += `<text x="${(x0 + w + 7).toFixed(1)}" y="${y + 14}" font-size="10.5" fill="#64748b">${r.digits}</text>`
  })
  out += `<text x="${W / 2}" y="272" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">ten more switches multiply the count by 1024 — that is the ladder rhythm</text>`
  out += `<text x="${W / 2}" y="290" font-size="10.5" text-anchor="middle" fill="#64748b">the factorial 10! = 3,628,800 slots between 2²¹ = 2,097,152 and 2²² = 4,194,304</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Six horizontal bars on a digit ladder. Two to the tenth, 1024, carries four digits. Two to the twentieth, 1,048,576, carries seven digits. Ten factorial, 3,628,800, also carries seven digits and sits between two to the twenty-first and two to the twenty-second. Two to the thirtieth carries ten digits, two to the fortieth carries thirteen, and two to the fiftieth, about 1.1259 times ten to the fifteenth, carries sixteen. Every extra ten switches multiplies the count by 1024.">${out}</svg>`
}

/* Body figure 3 — the exponential race at one operation per nanosecond.  */
/* Logarithmic vertical axis: waiting time. The three pinned markers sit  */
/* on the curve of 2ⁿ nanoseconds: n = 30, n = 40 and n = 64.             */
function raceCurveSvg(): string {
  const W = 640
  const H = 332
  const x0 = 84
  const x1 = 612
  const yBot = 274
  const yTop = 60
  const nMin = 10
  const nMax = 70
  const l2 = Math.log10(2)
  const sx = (n: number) => x0 + ((n - nMin) * (x1 - x0)) / (nMax - nMin)
  const sy = (n: number) => yBot - ((n * l2) * (yBot - yTop)) / (nMax * l2)
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The exponential race at one operation per nanosecond</text>`
  out += `<text x="20" y="48" font-size="10.5" fill="#64748b">waiting time, logarithmic — every band is a hundredfold jump</text>`
  /* gridlines: one second, one day, one year */
  const marks = [
    { lg: 9, t: '1 s' },
    { lg: Math.log10(86400e9), t: '1 day' },
    { lg: Math.log10(31557600e9), t: '1 year' },
  ]
  marks.forEach((m) => {
    const y = yBot - (m.lg * (yBot - yTop)) / (nMax * l2)
    out += `<line x1="${x0}" y1="${y.toFixed(1)}" x2="${x1}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-width="1"/>`
    out += `<text x="${x0 - 8}" y="${(y + 3.5).toFixed(1)}" font-size="10.5" text-anchor="end" fill="#94a3b8">${m.t}</text>`
  })
  /* axes */
  out += `<line x1="${x0}" y1="${yTop}" x2="${x0}" y2="${yBot}" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<line x1="${x0}" y1="${yBot}" x2="${x1}" y2="${yBot}" stroke="#94a3b8" stroke-width="1.5"/>`
  const pts: string[] = []
  for (let n = nMin; n <= nMax; n++) pts.push(`${sx(n).toFixed(1)},${sy(n).toFixed(1)}`)
  out += `<polyline points="${pts.join(' ')}" fill="none" stroke="#2563eb" stroke-width="2.5"/>`
  /* the three pinned markers */
  const pins = [
    { n: 30, t: '2³⁰ ~ 1.074 s', fill: '#2563eb' },
    { n: 40, t: '2⁴⁰ ~ 1099.5 s', fill: '#7c3aed' },
    { n: 64, t: '2⁶⁴ ~ 584.5 years', fill: '#dc2626' },
  ]
  pins.forEach((p) => {
    const x = sx(p.n)
    const y = sy(p.n)
    out += `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x.toFixed(1)}" y2="${yBot}" stroke="${p.fill}" stroke-width="1.5" stroke-dasharray="4 3"/>`
    out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5" fill="${p.fill}" stroke="#ffffff" stroke-width="1.5"/>`
    const px = Math.min(Math.max(x - 55, 20), W - 140)
    out += pill07a(px, y - 38, p.t, p.fill === '#dc2626' ? '#fee2e2' : p.fill === '#7c3aed' ? '#dbeafe' : '#dbeafe', p.fill === '#dc2626' ? '#dc2626' : '#1e293b')
  })
  out += `<text x="${(x0 + x1) / 2}" y="306" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">number of switches n</text>`
  out += `<text x="${(x0 + x1) / 2}" y="322" font-size="10.5" text-anchor="middle" fill="#64748b">the curve is 2ⁿ nanoseconds: a machine 1024 times faster buys exactly ten more switches</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A rising curve on logarithmic axes shows waiting time against the number of switches at one operation per nanosecond. Faint lines mark one second, one day and one year. Three markers sit on the curve: two to the thirtieth takes about 1.074 seconds, two to the fortieth takes about 1099.5 seconds, and two to the sixty-fourth takes about 584.5 years.">${out}</svg>`
}

/* Body figure 4 — the crossover seed drawn honestly: one 32 by 32 grid  */
/* holds 2¹⁰ = 1024 cells; the 10 by 10 blue block holds n² = 100 of    */
/* them. At n = 10 the tidy square is a tenth of the doubling count.     */
function hundredVersusThousandSvg(): string {
  const W = 640
  const H = 404
  const cell = 9
  const gx = 176
  const gy = 68
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">One grid, two counts: the whole board holds 2¹⁰ = 1024 cells, the blue block n² = 100</text>`
  for (let r = 0; r < 32; r++) {
    for (let c = 0; c < 32; c++) {
      const blue = r < 10 && c < 10
      out += `<rect x="${gx + c * cell}" y="${gy + r * cell}" width="${cell}" height="${cell}" fill="${blue ? '#2563eb' : '#fee2e2'}" stroke="#ffffff" stroke-width="0.6"/>`
    }
  }
  out += `<rect x="${gx}" y="${gy}" width="${10 * cell}" height="${10 * cell}" fill="none" stroke="#1e293b" stroke-width="1.5"/>`
  out += `<line x1="122" y1="102" x2="${gx - 4}" y2="${gy + 45}" stroke="#64748b" stroke-width="1"/>`
  out += `<text x="20" y="96" font-size="12" font-weight="700" fill="#2563eb">n² = 100</text>`
  out += `<text x="20" y="112" font-size="10.5" fill="#334155">a 10 × 10 block —</text>`
  out += `<text x="20" y="126" font-size="10.5" fill="#334155">the tidy square at n = 10</text>`
  out += `<text x="${gx + 16 * cell}" y="58" font-size="11" font-weight="700" text-anchor="middle" fill="#dc2626">the whole board: 2¹⁰ = 1024 cells</text>`
  out += `<text x="${gx + 32 * cell + 14}" y="200" font-size="12" font-weight="700" fill="#dc2626">924 cells</text>`
  out += `<text x="${gx + 32 * cell + 14}" y="216" font-size="10.5" fill="#64748b">belong to 2¹⁰ alone</text>`
  out += `<text x="${W / 2}" y="388" font-size="10.5" text-anchor="middle" fill="#64748b">the blue square is all of n² at n = 10 — the pink sea is what the doubling family adds</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A 32 by 32 grid of 1024 small squares. The 10 by 10 block in the top left corner, 100 squares, is blue: that is n squared at n equals ten. The remaining 924 squares are pale red: they are what the count 2 to the tenth adds on top.">${out}</svg>`
}

export const blocks07a: Block[] = [
  { kind: 'para', text: 'Picture a locked room at the top of the stairs. Inside sits one treasure: the answer to a puzzle. On the floor lie two keys. One key is small and green, and everyone owns a copy of it. The other key is huge and red, and nobody has ever found it. That is the whole story of this lesson in four sentences. Checking an answer is easy. Finding the answer from nothing is hard. The easy key is called *verifying*. The missing key is called *solving*.' },
  { kind: 'para', text: 'Here is the same idea at the kitchen table. You hand me a finished jigsaw. I glance along the edges. Every piece sits snug against its neighbours. In ten seconds I say: yes, this puzzle is finished, and finished correctly. Now take every piece away. Dump the whole box on the table. Solve the jigsaw yourself. That costs an afternoon. The *checking* was quick. The *finding* was not. Same puzzle. Same pieces. Two very different jobs.' },
  { kind: 'para', text: 'Computer science gives the two jobs two names. A problem you can *solve* quickly belongs to a club called **P**. A problem whose answer you can *check* quickly belongs to a club called **NP**. The clubs are not rivals. They are two shelves in one toy cupboard. And the deep question — the question with a million-dollar prize hanging over it — is whether the two shelves secretly hold the very same toys.' },
  { kind: 'heading', text: 'Two Keys at One Door' },
  { kind: 'figure', caption: 'The doorstep picture. Left, finding: with no hint you may walk the whole street — 2^10 = 1024 doors on our ten-switch witness — and no fast key is known. Right, checking: a finished attempt arrives with a short list, and one tick per line settles it. P is the find-fast club; NP is the check-fast club.', svg: doorStepSvg() },
  { kind: 'callout', tone: 'definition', title: 'Polynomial time', text: 'An algorithm is said to run in polynomial time if, on every input of size $n$, it halts after at most $c \\cdot n^k$ steps, where $c$ and $k$ are fixed constants. In five-year-old words: as the puzzle grows, the work grows like a tidy school line — the line may get longer, but it never doubles just because one more child arrives.' },
  { kind: 'para', text: 'Why do we trust polynomial time so blindly? Because tidy growth survives everything we do to it. Glue two tidy jobs together and the result is still tidy. Nest one tidy job inside another and the degree climbs a little, but the gentle shape survives. A family of recipes that stays gentle under glue and nesting is a family you can actually build with. That is the quiet reason P is the good neighbourhood.' },
  { kind: 'callout', tone: 'definition', title: 'The class P', text: 'A decision problem is said to be in P if some algorithm decides it — it answers yes or no, correctly, on every input — in polynomial time. In five-year-old words: P is the find-fast club. Hand a member of P its worst afternoon and it still comes home quickly, carrying the whole answer, not just a nod.' },
  { kind: 'para', text: 'Plenty of kitchen-table chores live in P. Sorting a shelf of books is in P. Matching socks from two drawers is in P. Multiplying two numbers is in P. Most of this book so far has been a long tour of P — the good neighbourhood where recipes finish before bedtime.' },
  { kind: 'callout', tone: 'definition', title: 'The class NP', text: 'A decision problem is said to be in NP if every yes-instance comes with a certificate — a hint of polynomial length — that a polynomial-time checker can verify. In five-year-old words: NP is the check-fast club. You may not be able to *build* the bracelet. But if someone hands you a finished one, you can count the beads and tick the pattern in no time.' },
  { kind: 'para', text: 'The word *certificate* deserves its own moment, because it sounds scarier than it is. A certificate is just the claimed answer, written down. For a jigsaw it is the finished puzzle. For a bracelet it is the strung beads. For a true-false puzzle it is the list of choices — this switch up, that switch down. The checker never searches. The checker only inspects what was handed over.' },
  { kind: 'callout', tone: 'theorem', title: 'P sits inside NP', text: 'Every problem in P is also a problem in NP. A fast finder is automatically a fast checker: the checker may ignore the certificate, run the finder, and repeat its verdict. In five-year-old words: whoever can bake the cake can certainly check the cake. Whether the reverse holds — whether every checkable problem is also findable fast, whether P = NP — is the open question. Nobody knows. Not your teacher. Not this book.' },
  { kind: 'terms', items: [
    { term: 'decision problem', def: 'A question whose only allowed answers are yes or no — is this shelf sorted, is this bracelet complete? Optimization wishes are peeled down to decision questions before the theory touches them.' },
    { term: 'polynomial time', def: 'Work that grows as a fixed power of the input size, $n^k$ — the tidy family. Doubling the input multiplies the work by a fixed factor, never worse.' },
    { term: 'P', def: 'The find-fast club: decision problems an algorithm can always settle in polynomial time. Sorting, searching and multiplying all live here.' },
    { term: 'NP', def: 'The check-fast club: decision problems whose yes-answers carry a certificate a polynomial-time checker can confirm. The N stands for nondeterministic, but the honest nickname is: the answers you can check fast.' },
    { term: 'certificate', def: 'The written-down claimed answer handed to a checker — the finished jigsaw, the beaded string, the list of switch settings. It promises nothing until it is checked.' },
    { term: 'exponential time', def: 'Work that grows like $2^n$ or $10!$ — the doubling family. Add one switch and the work doubles; add ten and it multiplies by 1024.' },
  ] },
  { kind: 'heading', text: 'The Exponent Census' },
  { kind: 'para', text: 'Time to meet the monster honestly. The monster is not vague. It is countable. Fix the rule first: every new switch doubles the number of possibilities. Ten switches carve $2^{10}$ possibilities. The engine writes the headcount plainly: **2^10 = 1024**.' },
  { kind: 'para', text: 'Now add switches and watch the digits fall. Twenty switches: **2^20 = 1,048,576** — a million and a hair. Fifty switches: **2^50 ~ 1.1259e15** — a number so wide it barely fits on the page. And the factorial cousin is just as fierce: **10! = 3,628,800** ways to line up ten toys. These four counts are the census of this lesson, and every one of them was computed before a word of this prose existed.' },
  { kind: 'equation', latex: '2^{10} = 1024, \\qquad 2^{20} = 1{,}048{,}576, \\qquad 2^{50} \\approx 1.1259 \\times 10^{15}, \\qquad 10! = 3{,}628{,}800', note: 'The exponent census — our engine\'s four headcounts. Every value is exact except 2^50, which is rounded to 1.1259e15.' },
  { kind: 'figure', caption: 'The census on a digit ladder. A bar\'s length is the number of digits, not the number itself — the only honest way to let 1024 and 1.1259e15 share one picture. The factorial 10! = 3,628,800 slots between 2^21 = 2,097,152 and 2^22 = 4,194,304: factorials grow exponential-grade fast.', svg: censusLadderSvg() },
  { kind: 'para', text: 'Say the ladder out loud and the rhythm appears by itself. Ten more switches, and the count multiplies by 1024. One thousand and twenty-four at ten switches. Over a million at twenty. Over a billion at thirty. A trillion and change at forty. A quadrillion at fifty. The ladder never rests, and the rhythm never changes.' },
  { kind: 'heading', text: 'One Operation per Nanosecond' },
  { kind: 'para', text: 'Counts are dry, so buy a clock. Imagine a very patient machine that performs exactly one operation per nanosecond — one step every billionth of a second. That is roughly a billion steps each second, which is a honest speed for a small chip. Our engine pushed the whole census through this clock. Three of the readings are worth memorising.' },
  { kind: 'equation', latex: 'T(n) = 2^n \\text{ nanoseconds at one op per ns} \\quad\\Longrightarrow\\quad 2^{30} \\approx 1.074\\ \\text{s}, \\quad 2^{40} \\approx 1099.5\\ \\text{s}, \\quad 2^{64} \\approx 584.5\\ \\text{years}', note: 'At 1 op/ns the census turns into a clock: 2^30 ~ 1.074 s, 2^40 ~ 1099.5 s, 2^64 ~ 584.5 years. Three markers, one curve.' },
  { kind: 'para', text: 'Read the three readings slowly. Thirty switches: **2^30 ~ 1.074 s** — one noisy second. Forty switches: **2^40 ~ 1099.5 s** — eighteen minutes and a bit. Sixty-four switches: **2^64 ~ 584.5 years at 1 op/ns** — more than five centuries of waiting. The switches grew gently: thirty, forty, sixty-four. The waiting exploded.' },
  { kind: 'derivation', title: 'From 2^64 steps to 584.5 years', statement: 'Our machine performs one operation per nanosecond. How long, then, is a brute-force run of $2^{64}$ operations? Walk the units down one at a time and watch the number stay honest.', steps: [
    { label: 'Count the operations', formula: '2^{64} = 18{,}446{,}744{,}073{,}709{,}551{,}616', explanation: 'The engine writes the full headcount first: about $1.8 \\times 10^{19}$ operations, with no rounding yet.' },
    { label: 'Turn nanoseconds into seconds', formula: '\\frac{2^{64}}{10^{9}} \\approx 1.8447 \\times 10^{10}\\ \\text{s}', explanation: 'Now, one second holds one billion nanoseconds, so divide by $10^{9}$: about 18.4 billion seconds remain.' },
    { label: 'Turn seconds into days', formula: '\\frac{1.8447 \\times 10^{10}}{86{,}400} \\approx 213{,}504\\ \\text{days}', explanation: 'So, one day holds 86,400 seconds, and the pile shrinks to about 213,504 days.' },
    { label: 'Turn days into years', formula: '\\frac{213{,}504}{365.25} \\approx 584.5\\ \\text{years}', explanation: 'Hence a year holds, on average, 365.25 days. Divide once more and the verdict stands.' },
  ], result: 'A run of $2^{64}$ operations at one operation per nanosecond takes about 584.5 years — the pinned reading 2^64 ~ 584.5 years at 1 op/ns.' },
  { kind: 'figure', caption: 'The exponential race at one operation per nanosecond. The horizontal axis counts switches, n; the vertical axis is logarithmic, so every band is a hundredfold jump in waiting. The three markers are pinned: 2^30 ~ 1.074 s, 2^40 ~ 1099.5 s, and 2^64 ~ 584.5 years.', svg: raceCurveSvg() },
  { kind: 'para', text: 'Look at the curve and feel the trap. From thirty switches to forty, the height grows by a factor of 1024 — the ladder rhythm again. A computer a thousand times faster buys you exactly ten more switches. Not a hundred. Ten. Exponents eat every gift you hand them, and they stay hungry.' },
  { kind: 'callout', tone: 'insight', title: 'Why the census matters', text: 'A recipe that doubles with every switch is not rescued by a faster machine — it is merely postponed. The honest fix is a cleverer recipe, not a bigger piggy bank. That is why this chapter is called the limits and the frontier: the census draws the limit, and cleverness is the frontier.' },
  { kind: 'figure', caption: 'The crossover seed at n = 10, drawn honestly. The full 32 by 32 board holds 2^10 = 1024 cells; the blue 10 by 10 block holds just 10^2 = 100 of them. At ten switches the tidy square n² is a tenth of the doubling count.', svg: hundredVersusThousandSvg() },
  { kind: 'para', text: 'Here is the seed of a surprise. At n = 10 the tidy square wins the race: **10^2 = 100 < 2^10 = 1024**. The small polynomial beats the exponential, ten times over. Hold that fact gently, because the next stretch of this lesson flips it: a fatter polynomial loses very badly at the very same n = 10. The label *polynomial* is a promise about the distant future. It is not a promise about this afternoon.' },
  { kind: 'callout', tone: 'warn', title: 'Labels are not sizes', text: 'A common slip: reading *polynomial* as *small* and *exponential* as *large* at every size. The census says otherwise. At n = 10, n² = 100 while 2^10 = 1024 — the polynomial is the smaller pile. Size and label are different questions. Always count before you trust a name.' },
]
