}

let blocks07a: Block[]
{ // seat 07 part a (CS RUN 79 swarm)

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

blocks07a = [
  { kind: 'para', text: 'Picture a locked room at the top of the stairs. Inside sits one treasure: the answer to a puzzle. On the floor lie two keys. One key is small and green, and everyone owns a copy of it. The other key is huge and red, and nobody has ever found it. That is the whole story of this lesson in four sentences. Checking an answer is easy. Finding the answer from nothing is hard. The easy key is called *verifying*. The missing key is called *solving*.' },
  { kind: 'para', text: 'Here is the same idea at the kitchen table. You hand me a finished jigsaw. I glance along the edges. Every piece sits snug against its neighbours. In ten seconds I say: yes, this puzzle is finished, and finished correctly. Now take every piece away. Dump the whole box on the table. Solve the jigsaw yourself. That costs an afternoon. The *checking* was quick. The *finding* was not. Same puzzle. Same pieces. Two very different jobs.' },
  { kind: 'para', text: 'Computer science gives the two jobs two names. A problem you can *solve* quickly belongs to a club called **P**. A problem whose answer you can *check* quickly belongs to a club called **NP**. The clubs are not rivals. They are two shelves in one toy cupboard. And the deep question — the question with a million-dollar prize hanging over it — is whether the two shelves secretly hold the very same toys.' },
  { kind: 'heading', text: 'Two Keys at One Door' },
  { kind: 'figure', caption: 'The doorstep picture. Left, finding: with no hint you may walk the whole street — $2^{10}$ = 1024 doors on our ten-switch witness — and no fast key is known. Right, checking: a finished attempt arrives with a short list, and one tick per line settles it. P is the find-fast club; NP is the check-fast club.', svg: doorStepSvg() },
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
  { kind: 'para', text: 'Time to meet the monster honestly. The monster is not vague. It is countable. Fix the rule first: every new switch doubles the number of possibilities. Ten switches carve $2^{10}$ possibilities. The engine writes the headcount plainly: **$2^{10}$ = 1024**.' },
  { kind: 'para', text: 'Now add switches and watch the digits fall. Twenty switches: **$2^{20}$ = 1,048,576** — a million and a hair. Fifty switches: **$2^{50}$ ~ 1.1259e15** — a number so wide it barely fits on the page. And the factorial cousin is just as fierce: **10! = 3,628,800** ways to line up ten toys. These four counts are the census of this lesson, and every one of them was computed before a word of this prose existed.' },
  { kind: 'equation', latex: '2^{10} = 1024, \\qquad 2^{20} = 1{,}048{,}576, \\qquad 2^{50} \\approx 1.1259 \\times 10^{15}, \\qquad 10! = 3{,}628{,}800', note: 'The exponent census — our engine\'s four headcounts. Every value is exact except $2^{50}$, which is rounded to 1.1259e15.' },
  { kind: 'figure', caption: 'The census on a digit ladder. A bar\'s length is the number of digits, not the number itself — the only honest way to let 1024 and 1.1259e15 share one picture. The factorial 10! = 3,628,800 slots between $2^{21}$ = 2,097,152 and $2^{22}$ = 4,194,304: factorials grow exponential-grade fast.', svg: censusLadderSvg() },
  { kind: 'para', text: 'Say the ladder out loud and the rhythm appears by itself. Ten more switches, and the count multiplies by 1024. One thousand and twenty-four at ten switches. Over a million at twenty. Over a billion at thirty. A trillion and change at forty. A quadrillion at fifty. The ladder never rests, and the rhythm never changes.' },
  { kind: 'heading', text: 'One Operation per Nanosecond' },
  { kind: 'para', text: 'Counts are dry, so buy a clock. Imagine a very patient machine that performs exactly one operation per nanosecond — one step every billionth of a second. That is roughly a billion steps each second, which is a honest speed for a small chip. Our engine pushed the whole census through this clock. Three of the readings are worth memorising.' },
  { kind: 'equation', latex: 'T(n) = 2^n \\text{ nanoseconds at one op per ns} \\quad\\Longrightarrow\\quad 2^{30} \\approx 1.074\\ \\text{s}, \\quad 2^{40} \\approx 1099.5\\ \\text{s}, \\quad 2^{64} \\approx 584.5\\ \\text{years}', note: 'At 1 op/ns the census turns into a clock: $2^{30}$ ~ 1.074 s, $2^{40}$ ~ 1099.5 s, $2^{64}$ ~ 584.5 years. Three markers, one curve.' },
  { kind: 'para', text: 'Read the three readings slowly. Thirty switches: **$2^{30}$ ~ 1.074 s** — one noisy second. Forty switches: **$2^{40}$ ~ 1099.5 s** — eighteen minutes and a bit. Sixty-four switches: **$2^{64}$ ~ 584.5 years at 1 op/ns** — more than five centuries of waiting. The switches grew gently: thirty, forty, sixty-four. The waiting exploded.' },
  { kind: 'derivation', title: 'From $2^{64}$ steps to 584.5 years', statement: 'Our machine performs one operation per nanosecond. How long, then, is a brute-force run of $2^{64}$ operations? Walk the units down one at a time and watch the number stay honest.', steps: [
    { label: 'Count the operations', formula: '2^{64} = 18{,}446{,}744{,}073{,}709{,}551{,}616', explanation: 'The engine writes the full headcount first: about $1.8 \\times 10^{19}$ operations, with no rounding yet.' },
    { label: 'Turn nanoseconds into seconds', formula: '\\frac{2^{64}}{10^{9}} \\approx 1.8447 \\times 10^{10}\\ \\text{s}', explanation: 'Now, one second holds one billion nanoseconds, so divide by $10^{9}$: about 18.4 billion seconds remain.' },
    { label: 'Turn seconds into days', formula: '\\frac{1.8447 \\times 10^{10}}{86{,}400} \\approx 213{,}504\\ \\text{days}', explanation: 'So, one day holds 86,400 seconds, and the pile shrinks to about 213,504 days.' },
    { label: 'Turn days into years', formula: '\\frac{213{,}504}{365.25} \\approx 584.5\\ \\text{years}', explanation: 'Hence a year holds, on average, 365.25 days. Divide once more and the verdict stands.' },
  ], result: 'A run of $2^{64}$ operations at one operation per nanosecond takes about 584.5 years — the pinned reading $2^{64}$ ~ 584.5 years at 1 op/ns.' },
  { kind: 'figure', caption: 'The exponential race at one operation per nanosecond. The horizontal axis counts switches, n; the vertical axis is logarithmic, so every band is a hundredfold jump in waiting. The three markers are pinned: $2^{30}$ ~ 1.074 s, $2^{40}$ ~ 1099.5 s, and $2^{64}$ ~ 584.5 years.', svg: raceCurveSvg() },
  { kind: 'para', text: 'Look at the curve and feel the trap. From thirty switches to forty, the height grows by a factor of 1024 — the ladder rhythm again. A computer a thousand times faster buys you exactly ten more switches. Not a hundred. Ten. Exponents eat every gift you hand them, and they stay hungry.' },
  { kind: 'callout', tone: 'insight', title: 'Why the census matters', text: 'A recipe that doubles with every switch is not rescued by a faster machine — it is merely postponed. The honest fix is a cleverer recipe, not a bigger piggy bank. That is why this chapter is called the limits and the frontier: the census draws the limit, and cleverness is the frontier.' },
  { kind: 'figure', caption: 'The crossover seed at n = 10, drawn honestly. The full 32 by 32 board holds $2^{10}$ = 1024 cells; the blue 10 by 10 block holds just $10^{2}$ = 100 of them. At ten switches the tidy square n² is a tenth of the doubling count.', svg: hundredVersusThousandSvg() },
  { kind: 'para', text: 'Here is the seed of a surprise. At n = 10 the tidy square wins the race: **$10^{2}$ = 100 < $2^{10}$ = 1024**. The small polynomial beats the exponential, ten times over. Hold that fact gently, because the next stretch of this lesson flips it: a fatter polynomial loses very badly at the very same n = 10. The label *polynomial* is a promise about the distant future. It is not a promise about this afternoon.' },
  { kind: 'callout', tone: 'warn', title: 'Labels are not sizes', text: 'A common slip: reading *polynomial* as *small* and *exponential* as *large* at every size. The census says otherwise. At n = 10, n² = 100 while $2^{10}$ = 1024 — the polynomial is the smaller pile. Size and label are different questions. Always count before you trust a name.' },
]
}

let blocks07b: Block[]
{ // seat 07 part b (CS RUN 79 swarm)

/* ================================================================== */
/* 9.7 THE DOORSTEP: THE PROOF THEORY — CS RUN 79, seat alg07, part B.   */
/* Part two: the crossover witness (10^2 = 100 < 2^10 = 1024, yet        */
/* n^10 = 10^10 at n = 10), the witness reduction SAT -> 3-SAT           */
/* (3 literals per clause, 8 assignments per clause, 1024 total,        */
/* 30 checks to verify, at most 10 auxiliary variables per clause),      */
/* the historical pins Cook-Levin 1971 and Karp 1972 (21 problems),      */
/* the doorstep hand-off, the 5x5 quiz pinned [0,3,4,2,2] and the       */
/* formula cards. All numbers are our engine's (pin_check_alg9.py       */
/* section 9.7). SVG law as in part A: sanctioned palette, aria-label   */
/* on every svg, Unicode superscripts only inside SVG text.              */
/* ================================================================== */

/* A small pill whose width grows with its label (never a fixed box). */
function pill07b(x: number, y: number, label: string, fill: string, ink: string): string {
  const w = Math.round(label.length * 6.3 + 18)
  return `<rect x="${x}" y="${y}" width="${w}" height="21" rx="10.5" fill="${fill}"/><text x="${x + w / 2}" y="${y + 14.5}" font-size="11" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Body figure 5 — the crossover witness: three bars at n = 10 on a      */
/* logarithmic height scale. n² = 100 dips under the dashed 1024 line,  */
/* 2¹⁰ = 1024 sits on it, and n¹⁰ = 10,000,000,000 towers above.         */
function crossOverSvg(): string {
  const W = 640
  const H = 336
  const base = 252
  const top = 72
  const scale = (base - top) / 10.5
  const bars = [
    { cx: 150, lg: Math.log10(100), value: '100', name: 'n² at n = 10', sub: 'the tidy square', fill: '#2563eb' },
    { cx: 320, lg: Math.log10(1024), value: '1024', name: '2ⁿ at n = 10', sub: 'the doubling family', fill: '#dc2626' },
    { cx: 490, lg: 10, value: '10,000,000,000', name: 'n¹⁰ at n = 10', sub: 'the fat polynomial', fill: '#7c3aed' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">Same playground, three racers: the crossover witness at n = 10</text>`
  out += `<text x="${W / 2}" y="44" font-size="10.5" text-anchor="middle" fill="#64748b">bar heights on a logarithmic scale — one band is a tenfold jump</text>`
  const lineY = base - Math.log10(1024) * scale
  out += `<line x1="56" y1="${lineY.toFixed(1)}" x2="622" y2="${lineY.toFixed(1)}" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6 4"/>`
  out += `<text x="546" y="${(lineY - 6).toFixed(1)}" font-size="10.5" fill="#dc2626">the 2¹⁰ = 1024 line</text>`
  bars.forEach((b) => {
    const h = b.lg * scale
    const y = base - h
    out += `<rect x="${b.cx - 48}" y="${y.toFixed(1)}" width="96" height="${h.toFixed(1)}" rx="5" fill="${b.fill}"/>`
    out += `<text x="${b.cx}" y="${(y - 7).toFixed(1)}" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">${b.value}</text>`
    out += `<text x="${b.cx}" y="274" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">${b.name}</text>`
    out += `<text x="${b.cx}" y="290" font-size="10.5" text-anchor="middle" fill="#64748b">${b.sub}</text>`
  })
  out += `<line x1="56" y1="${base}" x2="622" y2="${base}" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<text x="${W / 2}" y="316" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">at the same n = 10 the small power wins the race and the big power loses it</text>`
  out += `<text x="${W / 2}" y="330" font-size="10.5" text-anchor="middle" fill="#64748b">that is why constants and exponents both matter — count, never guess</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Three bars measured at n equals ten on a logarithmic height scale. The blue bar, n squared, is 100 and dips below the dashed 1024 line. The red bar, 2 to the n, is exactly 1024 and sits on the line. The violet bar, n to the tenth, is ten billion and towers far above it. The small power beats the exponential at n equals ten, and the big power loses to it.">${out}</svg>`
}

/* Body figure 6 — the clause-to-gadget reduction sketch. A five-literal */
/* clause splits into three 3-literal clauses chained by two helper      */
/* switches y₁ and y₂: the shape of the SAT-to-3-SAT translation.        */
function gadgetSvg(): string {
  const W = 640
  const H = 312
  const chip = (x: number, y: number, label: string, helper: boolean): number => {
    const w = Math.round(label.length * 6.3 + 14)
    out += `<rect x="${x}" y="${y}" width="${w}" height="22" rx="11" fill="${helper ? '#fef9c3' : '#ffffff'}" stroke="${helper ? '#7c3aed' : '#2563eb'}" stroke-width="1.5"/>`
    out += `<text x="${x + w / 2}" y="${y + 15}" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">${label}</text>`
    return w
  }
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a07b-violet" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#7c3aed"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The clause-to-gadget reduction: one wide clause becomes a chain of small ones</text>`
  out += `<rect x="70" y="50" width="500" height="38" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>`
  out += `<text x="320" y="74" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">a wide clause: l₁ ∨ l₂ ∨ l₃ ∨ l₄ ∨ l₅ — five literals</text>`
  out += `<line x1="320" y1="88" x2="320" y2="116" stroke="#7c3aed" stroke-width="2.5" marker-end="url(#a07b-violet)"/>`
  out += `<text x="334" y="108" font-size="10.5" fill="#7c3aed">split with helper switches y₁ and y₂</text>`
  const boxes = [
    { x: 25, chips: ['l₁', 'l₂', 'y₁'] },
    { x: 227, chips: ['¬y₁', 'l₃', 'y₂'] },
    { x: 429, chips: ['¬y₂', 'l₄', 'l₅'] },
  ]
  boxes.forEach((b) => {
    out += `<rect x="${b.x}" y="122" width="186" height="66" rx="8" fill="#dbeafe" stroke="#94a3b8" stroke-width="1"/>`
    let cx = b.x + 14
    b.chips.forEach((label, i) => {
      const helper = label.startsWith('y') || label.startsWith('¬')
      const w = chip(cx, 136, label, helper)
      cx += w
      if (i < 2) {
        out += `<text x="${cx + 9}" y="151" font-size="11" fill="#64748b">∨</text>`
        cx += 26
      }
    })
    out += `<text x="${b.x + 93}" y="176" font-size="10.5" text-anchor="middle" fill="#64748b">a clause of exactly 3 literals</text>`
  })
  out += `<text x="${W / 2}" y="216" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">a k-literal clause becomes k − 2 clauses of 3 literals, using k − 3 auxiliary variables</text>`
  out += `<text x="${W / 2}" y="236" font-size="10.5" text-anchor="middle" fill="#64748b">our engine budgets at most 10 auxiliary variables per clause — any clause up to 13 literals tames</text>`
  out += pill07b(141, 256, 'yes stays yes — no stays no: the promise of a reduction', '#dcfce7', '#047857')
  out += `<text x="${W / 2}" y="300" font-size="10.5" text-anchor="middle" fill="#64748b">the helper switches are fresh: they appear in no other clause, so they cannot disturb the rest</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The reduction gadget. A wide clause with five literals becomes three clauses of three literals. The first holds l one, l two and the helper y one. The second holds not y one, l three and the helper y two. The third holds not y two, l four and l five. Two helper switches are used, and the yes-or-no answer is preserved.">${out}</svg>`
}

/* Body figure 7 — the verify-in-30-checks flow. A handed assignment of  */
/* ten settings walks ten clause rows of three ticks each and earns the  */
/* green stamp: 10 clauses × 3 literals = 30 checks.                     */
function verifyFlowSvg(): string {
  const W = 640
  const H = 312
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a07b-blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#2563eb"/></marker><marker id="a07b-green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#059669"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">Verify one handed assignment: 10 clauses × 3 literals = 30 checks</text>`
  out += `<rect x="24" y="88" width="128" height="104" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>`
  out += `<text x="88" y="112" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">a handed</text>`
  out += `<text x="88" y="128" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">assignment</text>`
  out += `<text x="88" y="152" font-size="10.5" text-anchor="middle" fill="#64748b">10 settings,</text>`
  out += `<text x="88" y="168" font-size="10.5" text-anchor="middle" fill="#64748b">one per switch</text>`
  out += `<line x1="152" y1="140" x2="220" y2="140" stroke="#2563eb" stroke-width="2.5" marker-end="url(#a07b-blue)"/>`
  out += `<line x1="228" y1="76" x2="228" y2="229" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<line x1="222" y1="76" x2="234" y2="76" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<line x1="222" y1="229" x2="234" y2="229" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<text x="216" y="156" font-size="10.5" text-anchor="end" fill="#64748b">10 clauses</text>`
  out += `<text x="284" y="66" font-size="10.5" text-anchor="middle" fill="#64748b">3 checks per clause</text>`
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 3; c++) {
      const cx = 246 + c * 34
      const cy = 82 + r * 17
      out += `<circle cx="${cx}" cy="${cy}" r="6.5" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>`
      out += `<path d="M${cx - 3.5} ${cy} L${cx - 0.5} ${cy + 3} L${cx + 4.5} ${cy - 3.5}" stroke="#059669" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    }
  }
  out += `<line x1="326" y1="155" x2="384" y2="155" stroke="#059669" stroke-width="2.5" marker-end="url(#a07b-green)"/>`
  out += `<rect x="392" y="112" width="170" height="86" rx="12" fill="#dcfce7" stroke="#047857" stroke-width="2.5"/>`
  out += `<text x="477" y="146" font-size="12" font-weight="700" text-anchor="middle" fill="#047857">all 30 checks pass</text>`
  out += `<text x="477" y="168" font-size="10.5" text-anchor="middle" fill="#047857">the assignment is verified</text>`
  out += `<text x="392" y="222" font-size="10.5" fill="#dc2626">one failing check ends the walk:</text>`
  out += `<text x="392" y="236" font-size="10.5" fill="#dc2626">stop early — the answer is no</text>`
  out += `<text x="${W / 2}" y="266" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">10 clauses × 3 literals = 30 checks to verify one assignment</text>`
  out += `<text x="${W / 2}" y="286" font-size="10.5" text-anchor="middle" fill="#64748b">checking is a stroll; finding may be the expedition — the checker never searches, it only ticks</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The checking flow. A handed assignment of ten settings enters a grid of ten clause rows, each with three ticked literal checks, thirty checks in all, and comes out through a green arrow to a stamp reading all 30 checks pass. A note adds that one failing check ends the walk early with the answer no.">${out}</svg>`
}

/* Body figure 8 — the historical timeline: Cook-Levin 1971, Karp 1972   */
/* (21 problems), and the doorstep where this lesson hands over the map. */
function timelineSvg(): string {
  const W = 640
  const H = 292
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a07b-grey" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#64748b"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">Two years that built the doorstep — then the hand-off</text>`
  out += `<line x1="60" y1="150" x2="580" y2="150" stroke="#94a3b8" stroke-width="2.5"/>`
  out += `<line x1="170" y1="150" x2="300" y2="150" stroke="#64748b" stroke-width="2" marker-end="url(#a07b-grey)"/>`
  out += `<line x1="350" y1="150" x2="494" y2="150" stroke="#64748b" stroke-width="2" marker-end="url(#a07b-grey)"/>`
  out += `<circle cx="150" cy="150" r="9" fill="#2563eb" stroke="#ffffff" stroke-width="2"/>`
  out += `<text x="150" y="122" font-size="14" font-weight="700" text-anchor="middle" fill="#1e293b">1971</text>`
  out += `<text x="150" y="178" font-size="11" font-weight="700" text-anchor="middle" fill="#2563eb">Cook-Levin 1971</text>`
  out += `<text x="150" y="194" font-size="10.5" text-anchor="middle" fill="#334155">SAT is NP-complete —</text>`
  out += `<text x="150" y="208" font-size="10.5" text-anchor="middle" fill="#334155">the first anchor</text>`
  out += `<circle cx="330" cy="150" r="9" fill="#7c3aed" stroke="#ffffff" stroke-width="2"/>`
  out += `<text x="330" y="122" font-size="14" font-weight="700" text-anchor="middle" fill="#1e293b">1972</text>`
  out += `<text x="330" y="178" font-size="11" font-weight="700" text-anchor="middle" fill="#7c3aed">Karp 1972 (21 problems)</text>`
  out += `<text x="330" y="194" font-size="10.5" text-anchor="middle" fill="#334155">hardness becomes portable —</text>`
  out += `<text x="330" y="208" font-size="10.5" text-anchor="middle" fill="#334155">twenty-one reductions</text>`
  out += `<rect x="508" y="128" width="24" height="44" rx="3" fill="#334155"/>`
  out += `<circle cx="526" cy="152" r="2" fill="#e2e8f0"/>`
  out += `<rect x="502" y="172" width="36" height="6" rx="2" fill="#cbd5e1"/>`
  out += `<text x="520" y="122" font-size="14" font-weight="700" text-anchor="middle" fill="#dc2626">today</text>`
  out += `<text x="520" y="194" font-size="11" font-weight="700" text-anchor="middle" fill="#dc2626">the doorstep</text>`
  out += `<text x="520" y="208" font-size="10.5" text-anchor="middle" fill="#334155">this book hands you the map;</text>`
  out += `<text x="520" y="222" font-size="10.5" text-anchor="middle" fill="#334155">the proof theory lives next door</text>`
  out += `<text x="${W / 2}" y="266" font-size="10.5" text-anchor="middle" fill="#64748b">the dates are exact pins: Cook-Levin 1971, Karp 1972 (21 problems) — the proofs live behind the door</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A timeline with three stations. In 1971, Cook and Levin prove satisfiability NP-complete, the first anchor. In 1972, Karp reduces it to 21 problems, and hardness becomes portable. A third station drawn as a small door marks today, the doorstep where this lesson hands over the map and the proof theory lives next door.">${out}</svg>`
}

blocks07b = [
  { kind: 'heading', text: 'The Crossover Witness' },
  { kind: 'para', text: 'Return to the kitchen table. Last stretch, the tidy square won the race at n = 10. Say it once more, because the engine pins it: at n = 10, **$10^{2}$ = 100 < $2^{10}$ = 1024**. One hundred against one thousand and twenty-four. The polynomial is the smaller pile of chores. Good. Remember the blue block in the grid.' },
  { kind: 'para', text: 'Now meet the other polynomial. Keep the same n = 10 and raise the power to ten: **$n^{10}$ = $10^{10}$ at n = 10**. That is ten billion. Against the exponential\'s 1024, this polynomial loses by a factor of nearly ten million. The giant, this time, is the one wearing the polynomial badge.' },
  { kind: 'figure', caption: 'The crossover witness at n = 10, all three bars on one logarithmic scale. The blue bar n² = 100 dips under the dashed 1024 line. The red bar 2ⁿ = 1024 sits on it. The violet bar n¹⁰ = 10,000,000,000 towers above both. Small power wins, big power loses, same afternoon.', svg: crossOverSvg() },
  { kind: 'equation', latex: 'n = 10: \\quad 10^2 = 100 \\;<\\; 2^{10} = 1024, \\qquad \\text{yet} \\qquad n^{10} = 10^{10} \\;\\gg\\; 2^{10} = 1024', note: 'Both facts live at the same n = 10. A small power beats the exponential; a big power loses to it. Constants and exponents both matter.' },
  { kind: 'callout', tone: 'warn', title: 'Polynomial does not mean small', text: 'A common slip is reading *polynomial* as *small at every size*. At n = 10 the degree-two polynomial n² = 100 beats $2^{10}$ = 1024, while the degree-ten polynomial $n^{10}$ = $10^{10}$ loses to it. In five-year-old words: a big kid and a small kid can both wear the same team shirt — the shirt does not tell you who wins the race. The label is a promise about the distant future; the count is what you feel today.' },
  { kind: 'para', text: 'Which one wins in the end? The exponential. Always. Grow n far enough and $2^n$ swamps any fixed $n^k$ — that is the theorem the labels encode, and it is a real theorem. But *far enough* can be very far away, and at n = 10 the honest answer is: count, do not guess. That is the whole crossover witness. Two truths, one playground, no contradiction — only a lesson about trusting arithmetic over adjectives.' },
  { kind: 'heading', text: 'A Witness Reduction: from SAT to 3-SAT' },
  { kind: 'para', text: 'Now for the second witness — the one that shows how hardness gets *passed along* like a hot potato. Meet **SAT**, the satisfiability problem. Name-and-gloss: SAT is the puzzle of a story written with true-false switches. Each switch is a variable. The story is a bundle of clauses joined by *and*. A clause is a short list joined by *or*. The question is narrow: does one setting of the switches make every clause true at once? A setting that works is called a **satisfying assignment**.' },
  { kind: 'para', text: 'And meet **3-SAT**, the same game with one rule tightened: every clause must hold exactly **3 literals per clause**. A *literal* is a switch or its flip — the switch up, or the switch down. That is the whole difference. One rule, one line, and the problem becomes the most famous member of the hardest club.' },
  { kind: 'para', text: 'Count the small pieces first — the engine insists on it. The three literals of one clause rest on at most three switches, so a clause carries **8 assignments per clause**: $2^3 = 8$. But the whole formula is stricter than any single clause. With ten variables there are **$2^{10}$ = 1024 total** settings, and the clauses must all be happy *together*. That togetherness is exactly where the difficulty lives.' },
  { kind: 'figure', caption: 'The clause-to-gadget reduction sketch. A five-literal clause splits into three clauses of exactly 3 literals per clause, chained by two fresh helper switches. In general a k-literal clause becomes k − 2 clauses using k − 3 auxiliary variables — and our engine budgets at most 10 auxiliary variables per clause.', svg: gadgetSvg() },
  { kind: 'para', text: 'Here is the reduction sketch in slow motion — the toy machine that turns one problem into another. Take a long clause with k literals. It is too wide for 3-SAT. So build a gadget: introduce helper switches — **auxiliary variables** — and chain the literals into small 3-literal clauses joined by the helpers. A clause of k literals becomes k − 2 clauses of 3 literals, using k − 3 auxiliary variables. Our engine budgets **at most 10 auxiliary variables per clause** — enough to tame any clause of up to 13 literals.' },
  { kind: 'list', marker: 'roman', items: [
    'The translation runs in polynomial time — the gadget builder is quick, or the whole trick collapses.',
    'Yes stays yes — a satisfying assignment for the original formula turns into one for the gadget.',
    'No stays no — if the original formula is unsatisfiable, no assignment satisfies the gadget.',
  ] },
  { kind: 'para', text: 'Those three promises are the entire contract of a reduction. Keep them and you may carry hardness from an old problem to a new one, like carrying a flame from one candle to the next. Break any one of them and the flame dies in the wind. The theory course behind the door spends whole weeks on keeping such promises airtight.' },
  { kind: 'figure', caption: 'The verify-in-30-checks flow. A handed assignment of ten settings walks ten clause rows, three ticks per row, and earns the green stamp: 10 clauses × 3 literals = 30 checks. One failing check ends the walk early with a no.', svg: verifyFlowSvg() },
  { kind: 'para', text: 'Watch the checking side do its gentle work. Take a 10-variable 3-CNF with 10 clauses. Someone hands you an assignment — ten settings, written down. Verify it: **30 checks to verify** — 10 clauses × 3 literals = 30 look-ups, one per literal. Each check asks one small question: is this literal true under the setting? Thirty ticks, and the verdict is yours.' },
  { kind: 'example', title: 'Verify one assignment in 30 checks', steps: [
    'Sol. Take the handed assignment — ten written settings, one per variable — and walk the clauses one at a time.',
    'Now, open the first clause: it holds 3 literals, so spend 3 checks, one per literal, and the clause passes the moment any literal reads true.',
    'So, repeat for all 10 clauses: each costs at most 3 checks, and the ledger fills to 10 × 3 = 30 checks.',
    'Hence one full assignment verifies in 30 checks — polynomial, gentle, and completely independent of how hard the assignment was to find.',
  ], answer: 'one assignment of the 10-clause witness verifies in 30 checks' },
  { kind: 'para', text: 'Feel the asymmetry with your hands. Verifying one assignment: 30 checks. Finding one by brute force: up to 1024 assignments, 30 checks each — 30,720 checks on the worst afternoon, and the census tells you what happens when the variable count grows. Checking is a stroll in the park. Finding, maybe, is the expedition. Nobody has proven the expedition is necessary. Nobody has found a shortcut either.' },
  { kind: 'table', caption: 'The pinned registers of this lesson — every one computed by our engine before a word of prose was written.', head: ['register', 'value', 'what it counts'], rows: [
    ['exponent census', '$2^{10}$ = 1024', 'settings of ten switches'],
    ['exponent census', '$2^{20}$ = 1,048,576', 'settings of twenty switches'],
    ['exponent census', '$2^{50}$ ~ 1.1259e15', 'settings of fifty switches'],
    ['factorial census', '10! = 3,628,800', 'orders of ten toys in a row'],
    ['the clock at 1 op/ns', '$2^{30}$ ~ 1.074 s', 'one noisy second'],
    ['the clock at 1 op/ns', '$2^{40}$ ~ 1099.5 s', 'about eighteen minutes'],
    ['the clock at 1 op/ns', '$2^{64}$ ~ 584.5 years at 1 op/ns', 'more than five centuries'],
    ['the clause rule', '3 literals per clause', 'the tightening that makes 3-SAT'],
    ['the clause count', '8 assignments per clause', 'the 2³ settings of one clause'],
    ['the formula count', '1024 total', 'assignments of ten variables'],
    ['the checking cost', '30 checks to verify', '10 clauses × 3 literals'],
    ['the reduction budget', '10 auxiliary variables per clause', 'our SAT to 3-SAT gadget'],
  ] },
  { kind: 'heading', text: 'The Historical Pins' },
  { kind: 'callout', tone: 'historical', title: 'Two years that built the doorstep', text: 'In **Cook-Levin 1971**, Stephen Cook and Leonid Levin showed, independently, that satisfiability is NP-complete — the first problem proven to be as hard as everything in NP, the anchor for every reduction to come. In **Karp 1972 (21 problems)**, Richard Karp reduced that anchor to twenty-one famous problems in one paper, and the hardest club suddenly had a crowd. Keep the dates exact in your notes: 1971 for the first proof, 1972 for the twenty-one. The proofs themselves live behind the door this lesson stops at.' },
  { kind: 'figure', caption: 'The historical timeline. The two pins stand exact — Cook-Levin 1971 and Karp 1972 (21 problems) — and then the line reaches the doorstep: this book hands over the map, and the proof theory lives next door.', svg: timelineSvg() },
  { kind: 'para', text: 'Why should a baker care about two old years? Because they made hardness *portable*. Before 1971, calling a problem hard was an opinion, backed by a feeling. After 1972, you can prove your problem is at least as hard as a known anchor — using a reduction, the same gadget game we sketched from SAT to 3-SAT. A feeling became a certificate. That is the tool this lesson only points at; the theory course behind the door sharpens it until it cuts.' },
  { kind: 'callout', tone: 'exam', title: 'Exam map', text: 'GATE-style papers lean on the NP and NP-hard pole: the definitions of P and NP, what a certificate must satisfy, the direction of a reduction, and small counting numericals like our 30-check verification or the $2^{30}$ ~ 1.074 s clock reading. These are exam-style patterns written fresh for this lesson in the GATE manner — none of them is a question from a real past paper, and this book will never claim otherwise.' },
  { kind: 'heading', text: 'The Doorstep Hand-Off' },
  { kind: 'para', text: 'So here you stand, exactly on the doorstep. This book is a book of *recipes* — sorting, matching, hashing, dynamic programming, approximation. The proof theory behind P and NP — completeness, the Cook-Levin machinery, the fine print that keeps reductions airtight — belongs to another shelf altogether: the Theory of Computation course. This lesson does not pretend to open that door. It does something humbler and more useful: it hands you the map.' },
  { kind: 'para', text: 'And the map is honest. You now know what P means: the find-fast club. You know what NP means: the check-fast club. You know why checking beats finding on a brute-force afternoon — 30 checks against 1024 assignments. You know why the exponent census makes the stakes real: $2^{30}$ ~ 1.074 s today, $2^{64}$ ~ 584.5 years tomorrow. And you know the two dates that turned a fog into a science. That is a full pocket of map for one lesson.' },
  { kind: 'callout', tone: 'insight', title: 'The doorstep itself', text: 'The door did not open today, and that is not failure — it is honesty. You now know why *easy to check, hard to find* is a precise statement and not a shrug. When you meet NP-complete problems in an exam hall or a theory course, you will know exactly what the words cost: 1024 assignments here, 584.5 years there. The map is yours. The territory begins behind the door.' },
  { kind: 'para', text: 'One last picture to carry away. The green key sits in every pocket: checking is polynomial, warm, and ours. The red key is still missing: finding fast is a dream that nobody has proven impossible. Between the two, the doorstep — and the wisest sentence written on it: *nobody knows yet*. Say that sentence without embarrassment. It took Cook, Levin and Karp to earn it.' },
  { kind: 'formula', name: 'The class P', latex: 'P = \\{\\, L : \\text{an algorithm decides } L \\text{ in } O(n^k) \\text{ steps for some fixed } k \\,\\}', note: 'The find-fast club. Sorting, searching, multiplying — most of this book lives here.' },
  { kind: 'formula', name: 'The class NP', latex: '\\text{NP} = \\{\\, L : \\text{every yes-instance of } L \\text{ has a certificate checkable in } O(n^k) \\text{ steps} \\,\\}', note: 'The check-fast club. The honest nickname: the answers you can check fast.' },
  { kind: 'formula', name: 'The exponent census', latex: '2^{10} = 1024, \\qquad 2^{20} = 1{,}048{,}576, \\qquad 2^{50} \\approx 1.1259 \\times 10^{15}, \\qquad 10! = 3{,}628{,}800', note: 'Four headcounts from our engine. Ten more switches multiply the count by 1024.' },
  { kind: 'formula', name: 'The clock at one op per ns', latex: '2^{30} \\approx 1.074\\ \\text{s}, \\qquad 2^{40} \\approx 1099.5\\ \\text{s}, \\qquad 2^{64} \\approx 584.5\\ \\text{years}', note: 'At 1 op/ns. A machine 1024 times faster buys exactly ten more switches.' },
  { kind: 'formula', name: 'The verification cost', latex: 'm \\text{ clauses} \\times 3 \\text{ literals} = 3m \\text{ checks}, \\qquad 10 \\times 3 = 30', note: 'Checking one assignment of the 10-clause witness costs 30 checks; a brute-force sweep of all 1024 total assignments costs 30,720.' },
  { kind: 'formula', name: 'The reduction budget', latex: 'k \\text{ literals} \\;\\Longrightarrow\\; (k - 2) \\text{ clauses of 3 literals with } (k - 3) \\text{ auxiliary variables}', note: 'Our engine budgets at most 10 auxiliary variables per clause — any clause of up to 13 literals tames.' },
  { kind: 'quiz', title: 'Doorstep quiz', items: [
    { q: 'Which sentence describes the class NP exactly?', options: [
      'Decision problems whose yes-answers carry a certificate that a polynomial-time checker can verify',
      'Decision problems that an algorithm can always solve in polynomial time',
      'Problems that no computer will ever be able to solve',
      'Problems whose answers need exponential time just to be checked',
      'Only the problems that appear in the Karp 1972 list',
    ], answer: 0, explain: 'NP is the check-fast club: a yes-answer arrives with a certificate, and a polynomial-time checker confirms it. The second option describes P, the find-fast club. The fourth flips the promise backwards — checking is exactly what NP makes cheap. The third and fifth invent definitions the theory never wrote.' },
    { q: 'Our clock performs one operation per nanosecond. About how long does a brute-force run of $2^{40}$ operations take?', options: [
      'About 1.074 seconds',
      'About 584.5 years',
      'About 30 microseconds',
      'About 1099.5 seconds',
      'About 3,628,800 seconds',
    ], answer: 3, explain: 'The engine pinned it: $2^{40}$ ~ 1099.5 s at 1 op/ns — eighteen minutes and a half. The 1.074 s belongs to $2^{30}$, the 584.5 years to $2^{64}$, and 3,628,800 is the factorial 10!, a count of toy orders, not a clock reading. The microseconds figure was invented purely as a distractor.' },
    { q: 'A 10-variable 3-CNF formula has 10 clauses. Verifying one handed assignment costs how many single-literal checks?', options: [
      '8',
      '1024',
      '10',
      '3',
      '30',
    ], answer: 4, explain: 'Each clause holds 3 literals per clause and ten clauses wait in line, so the checker spends 10 × 3 = 30 checks — the pinned 30 checks to verify. The 8 counts the assignments per clause, the 1024 counts the total assignments, the 10 counts clauses, and the 3 counts literals in one clause: every smaller number is a true register answering a different question.' },
    { q: 'At n = 10, which comparison is true?', options: [
      '$2^{10}$ = 1024 < $10^{2}$ = 100',
      '$n^{10}$ = $10^{10}$ < $2^{10}$ = 1024',
      '$10^{2}$ = 100 < $2^{10}$ = 1024',
      '$10^{2}$ = 100 = $2^{10}$ = 1024',
      '$2^{10}$ = 1024 < 10',
    ], answer: 2, explain: 'The pinned crossover reads $10^{2}$ = 100 < $2^{10}$ = 1024: at n = 10 the small polynomial wins the race. The first option reverses that inequality, the second reverses the other true fact ($n^{10}$ = $10^{10}$ towers over 1024), the fourth denies the gap entirely, and the fifth is false by a mile.' },
    { q: 'In our SAT-to-3-SAT sketch, how many auxiliary variables does the engine budget per clause at most?', options: [
      '3, one per literal',
      '8, one per assignment of a clause',
      '10',
      '30, one per check',
      '1024, one per assignment',
    ], answer: 2, explain: 'The budget is at most 10 auxiliary variables per clause — enough for any clause of up to 13 literals, since a k-literal clause needs k − 3 helpers. The 3 counts literals per clause, the 8 counts assignments per clause, the 30 counts the checks to verify, and the 1024 counts the total assignments: all pinned registers, all answering other questions.' },
  ] },
]
}

let blocks07c: Block[]
{ // seat 07 part c (CS RUN 79 swarm)

/* ================================================================== */
/* 9.7 THE DOORSTEP: THE PROOF THEORY — CS RUN 79, seat alg07, part C.   */
/* The exercises block: L1 / L2 / L3 with 4 + 4 + 4 questions, every      */
/* solution a Sol. / Now, / So, / Hence staircase of full sentences with  */
/* a terminal Hence line and no step numbers. Every number re-derives     */
/* from the pinned registers (2^10 = 1024; 2^20 = 1,048,576;              */
/* 2^50 ~ 1.1259e15; 10! = 3,628,800; 2^30 ~ 1.074 s; 2^40 ~ 1099.5 s;    */
/* 2^64 ~ 584.5 years at 1 op/ns; 3 literals per clause; 8 assignments   */
/* per clause; 1024 total; 30 checks to verify; at most 10 auxiliary     */
/* variables per clause) or from the exercise-only witnesses checked     */
/* by hand: 1024 × 30 = 30,720 checks; 1099.5 × 1024 ≈ 1,125,900 s;       */
/* 10! between 2^21 = 2,097,152 and 2^22 = 4,194,304; 31,557,600 s/yr.    */
/* Two solution figures: the 2^n census walk and the assignment-        */
/* verification walk. SVG law as in parts A and B.                        */
/* ================================================================== */

/* Solution figure — the 2^n census walk: three stairs at n = 30, 40, 50, */
/* each stair ten switches taller and 1024 times longer, at 1 op/ns.      */
function censusWalkSvg(): string {
  const W = 640
  const H = 310
  const base = 252
  const scale = 26
  const stairs = [
    { x: 70, lg: Math.log10(1.074), top: '2³⁰ ~ 1.074 s', n: 'n = 30', fill: '#2563eb' },
    { x: 250, lg: Math.log10(1099.5), top: '2⁴⁰ ~ 1099.5 s', n: 'n = 40', fill: '#7c3aed' },
    { x: 430, lg: Math.log10(1125900), top: '2⁵⁰ ~ 1,125,900 s', n: 'n = 50', fill: '#dc2626' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a07c-grey" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#64748b"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The census walk: every stair is ten switches taller — and 1024 times longer</text>`
  stairs.forEach((s) => {
    const h = Math.max(s.lg * scale, 14)
    const y = base - h
    out += `<rect x="${s.x}" y="${y.toFixed(1)}" width="140" height="${h.toFixed(1)}" rx="5" fill="${s.fill}"/>`
    out += `<text x="${s.x + 70}" y="${(y - 10).toFixed(1)}" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">${s.top}</text>`
    out += `<text x="${s.x + 70}" y="272" font-size="10.5" text-anchor="middle" fill="#64748b">${s.n}</text>`
  })
  out += `<line x1="214" y1="230" x2="246" y2="184" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#a07c-grey)"/>`
  out += `<line x1="394" y1="164" x2="426" y2="112" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#a07c-grey)"/>`
  out += `<rect x="196" y="148" width="62" height="21" rx="10.5" fill="#dbeafe"/><text x="227" y="162.5" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">× 1024</text>`
  out += `<rect x="376" y="66" width="62" height="21" rx="10.5" fill="#dbeafe"/><text x="407" y="80.5" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">× 1024</text>`
  out += `<text x="${W / 2}" y="294" font-size="10.5" text-anchor="middle" fill="#64748b">each stair multiplies the wait by 2¹⁰ = 1024 — the ladder rhythm at one operation per nanosecond</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Three stairs of a walk at one operation per nanosecond. The first stair, 2 to the thirtieth, waits about 1.074 seconds. The second, 2 to the fortieth, waits about 1099.5 seconds, which is 1024 times the first. The third, 2 to the fiftieth, waits about 1,125,900 seconds, near thirteen days, which is 1024 times the second.">${out}</svg>`
}

/* Solution figure — the assignment-verification walk: the handed list of */
/* ten switch settings, the ten clause rows of three ticks, and the       */
/* arithmetic 10 × 3 = 30 checks that earns the stamp.                    */
function verifyGridSvg(): string {
  const W = 640
  const H = 306
  const settings = ['up', 'down', 'up', 'up', 'down', 'up', 'down', 'down', 'up', 'down']
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a07c-blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#2563eb"/></marker><marker id="a07c-green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#059669"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The assignment-verification walk: ten clause rows, three ticks each, thirty checks</text>`
  out += `<rect x="20" y="76" width="170" height="170" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>`
  out += `<text x="105" y="96" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1e293b">the handed assignment</text>`
  settings.forEach((s, i) => {
    const y = 108 + i * 13
    const up = s === 'up'
    const w = Math.round(s.length * 6.3 + 14)
    out += `<text x="36" y="${y + 10}" font-size="10.5" fill="#334155">x${['₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉', '₁₀'][i]}</text>`
    out += `<rect x="58" y="${y}" width="${w}" height="14" rx="7" fill="${up ? '#dcfce7' : '#fee2e2'}"/>`
    out += `<text x="${58 + w / 2}" y="${y + 10.5}" font-size="10.5" font-weight="700" text-anchor="middle" fill="${up ? '#047857' : '#dc2626'}">${s}</text>`
  })
  out += `<line x1="190" y1="160" x2="230" y2="160" stroke="#2563eb" stroke-width="2.5" marker-end="url(#a07c-blue)"/>`
  out += `<line x1="242" y1="72" x2="242" y2="237" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<line x1="236" y1="72" x2="248" y2="72" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<line x1="236" y1="237" x2="248" y2="237" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<text x="232" y="158" font-size="10.5" text-anchor="end" fill="#64748b">10 clauses</text>`
  out += `<text x="294" y="64" font-size="10.5" text-anchor="middle" fill="#64748b">3 checks per clause</text>`
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 3; c++) {
      const cx = 260 + c * 34
      const cy = 78 + r * 17
      out += `<circle cx="${cx}" cy="${cy}" r="6.5" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>`
      out += `<path d="M${cx - 3.5} ${cy} L${cx - 0.5} ${cy + 3} L${cx + 4.5} ${cy - 3.5}" stroke="#059669" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    }
  }
  out += `<line x1="344" y1="155" x2="390" y2="155" stroke="#059669" stroke-width="2.5" marker-end="url(#a07c-green)"/>`
  out += `<rect x="398" y="112" width="170" height="86" rx="12" fill="#dcfce7" stroke="#047857" stroke-width="2.5"/>`
  out += `<text x="483" y="146" font-size="12" font-weight="700" text-anchor="middle" fill="#047857">30 of 30 ticks</text>`
  out += `<text x="483" y="168" font-size="10.5" text-anchor="middle" fill="#047857">the assignment is verified</text>`
  out += `<text x="${W / 2}" y="266" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">10 clauses × 3 literals = 30 checks to verify one handed assignment</text>`
  out += `<text x="${W / 2}" y="286" font-size="10.5" text-anchor="middle" fill="#64748b">the checker never searches — it ticks the handed list thirty times, then stamps</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The assignment-verification walk. On the left, a card lists the ten handed switch settings, some up and some down. In the middle, ten clause rows carry three ticked checks each, thirty ticks in all, under the label 3 checks per clause. A green arrow leads to a stamp reading 30 of 30 ticks, the assignment is verified.">${out}</svg>`
}

blocks07c = [
  { kind: 'exercises', title: 'Doorstep exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Our witness has ten true-false switches. How many settings are there in total? Write the count two ways: as a power and as a plain number.', solution: [
        'Sol. Every switch doubles the count of settings: one switch gives 2, two switches give 4, and the pattern continues without surprises.',
        'Now, ten switches give the product of ten twos, which is the power $2^{10}$.',
        'So, multiply it out: $2^{10} = 1024$.',
        'Hence there are $2^{10}$ = 1024 total settings — the pinned headcount of this lesson.',
      ], answer: '$2^{10}$ = 1024 total settings' },
      { q: 'The clock ticks once per nanosecond. Roughly how long does a brute-force run of $2^{30}$ operations take?', solution: [
        'Sol. One operation per nanosecond means one billion operations fill a single second.',
        'Now, divide the count by one billion: $2^{30} / 10^{9}$.',
        'So, $2^{30} = 1{,}073{,}741{,}824$, and the division gives about 1.074 seconds.',
        'Hence the run takes $2^{30}$ ~ 1.074 s — one noisy second, the first marker on the race curve.',
      ], answer: '$2^{30}$ ~ 1.074 s at one operation per nanosecond' },
      { q: 'The three literals of one 3-SAT clause rest on at most three switches. How many assignments do those switches carry per clause?', solution: [
        'Sol. Each switch has two settings, up or down, and the three literals rest on at most three switches.',
        'Now, two choices repeated three times give $2 \\times 2 \\times 2 = 2^3$ assignments.',
        'So, the engine counts 8 assignments per clause — the pinned register.',
        'Hence one clause carries 8 assignments per clause, and only the single all-false row leaves an or-clause unhappy.',
      ], answer: '8 assignments per clause (2³ = 8)' },
      { q: 'A handed assignment must be checked against a 10-clause 3-CNF formula, and each clause holds 3 literals. How many single-literal checks does the full verification cost?', solution: [
        'Sol. The checker walks clause by clause and spends one look-up per literal.',
        'Now, one clause costs 3 checks, and ten clauses wait in line.',
        'So, the ledger fills to $10 \\times 3 = 30$ checks.',
        'Hence the assignment verifies in 30 checks to verify — the gentle side of the doorstep, shown tick by tick in the figure.',
      ], answer: '30 checks to verify (10 clauses × 3 literals)', figures: [
        { caption: 'The assignment-verification walk for this solution: ten handed settings, ten clause rows of three ticks, and the stamp after 30 checks.', svg: verifyGridSvg() },
      ] },
    ] },
    { level: 'L2', questions: [
      { q: 'At one operation per nanosecond, about how long does a run of $2^{40}$ operations take? Give the answer in seconds and then in minutes.', solution: [
        'Sol. As before, one second holds $10^9$ operations at this clock speed.',
        'Now, $2^{40} = 1{,}099{,}511{,}627{,}776$, and dividing by $10^{9}$ gives about 1099.5 seconds.',
        'So, convert to minutes: $1099.5 / 60 \\approx 18.3$ minutes.',
        'Hence the run takes $2^{40}$ ~ 1099.5 s, about eighteen minutes — a coffee break, not a lifetime.',
      ], answer: '$2^{40}$ ~ 1099.5 s, about 18.3 minutes' },
      { q: 'Put the three counts in order at n = 10, smallest first: $10^{2}$, $2^{10}$, and $n^{10}$ evaluated at n = 10.', solution: [
        'Sol. Compute each racer at n = 10: the tidy square is $10^2 = 100$.',
        'Now, the doubling family gives $2^{10} = 1024$.',
        'So, the fat polynomial gives $10^{10} = 10{,}000{,}000{,}000$.',
        'Hence the order is $10^{2}$ = 100 < $2^{10}$ = 1024 < $10^{10}$ — the small power wins and the big power loses at the very same n.',
      ], answer: '100 < 1024 < 10,000,000,000 at n = 10' },
      { q: 'A year holds about 31,557,600 seconds. At one operation per nanosecond, show that a run of $2^{64}$ operations takes about 584.5 years.', solution: [
        'Sol. One year of ticks holds $31{,}557{,}600 \\times 10^{9}$ operations — about $3.16 \\times 10^{16}$ of them.',
        'Now, divide the total by the yearly budget: $2^{64} / (3.156 \\times 10^{16})$.',
        'So, $2^{64} \\approx 1.845 \\times 10^{19}$, and the quotient is about 584.5.',
        'Hence the run takes $2^{64}$ ~ 584.5 years at 1 op/ns — more than five centuries of waiting.',
      ], answer: '$2^{64}$ ~ 584.5 years at 1 op/ns' },
      { q: 'Brute force checks every assignment of the 10-variable witness, and each assignment costs 30 checks. How many checks does the worst case spend in total?', solution: [
        'Sol. The witness has $2^{10}$ = 1024 total assignments.',
        'Now, each assignment verifies in 30 checks.',
        'So, multiply the two registers: $1024 \\times 30 = 30{,}720$ checks.',
        'Hence the worst case spends 30,720 checks — checking is gentle, but repeating it a thousand times is the brute-force tax.',
      ], answer: '30,720 checks in the worst case (1024 × 30)' },
    ] },
    { level: 'L3', questions: [
      { q: 'A clause has 13 literals. In the SAT-to-3-SAT gadget of this lesson, how many 3-literal clauses and how many auxiliary variables replace it?', solution: [
        'Sol. A clause with k literals becomes k − 2 clauses of 3 literals, using k − 3 auxiliary variables.',
        'Now, set k = 13: the clause count is $13 - 2 = 11$.',
        'So, the helper count is $13 - 3 = 10$.',
        'Hence the wide clause becomes 11 clauses of 3 literals with 10 auxiliary variables — exactly the engine budget of at most 10 auxiliary variables per clause.',
      ], answer: '11 clauses of 3 literals with 10 auxiliary variables' },
      { q: 'The race curve multiplies the waiting by a fixed factor whenever n grows by 10. Using the pinned markers, find that factor, then predict the waiting time of $2^{50}$ at one operation per nanosecond.', solution: [
        'Sol. From n = 30 to n = 40 the markers read $2^{30}$ ~ 1.074 s and $2^{40}$ ~ 1099.5 s.',
        'Now, the ratio is $1099.5 / 1.074 \\approx 1024$ — ten more switches multiply the wait by $2^{10}$.',
        'So, apply the same factor once more: $1099.5 \\times 1024 \\approx 1{,}125{,}900$ seconds.',
        'Hence $2^{50}$ waits about 1,125,900 s — near thirteen days at one operation per nanosecond, one stair up the walk in the figure.',
      ], answer: 'factor 1024; $2^{50}$ waits about 1,125,900 s (near 13 days)', figures: [
        { caption: 'The $2^{n}$ census walk for this solution: the stairs at n = 30, n = 40 and n = 50, each 1024 times longer than the last.', svg: censusWalkSvg() },
      ] },
      { q: 'Show that 10! = 3,628,800 sits between $2^{21}$ = 2,097,152 and $2^{22}$ = 4,194,304, and explain what that says about factorials.', solution: [
        'Sol. The engine gives the factorial headcount: $10! = 3{,}628{,}800$.',
        'Now, list the neighbouring powers of two: $2^{21} = 2{,}097{,}152$ and $2^{22} = 4{,}194{,}304$.',
        'So, compare all three: $2{,}097{,}152 < 3{,}628{,}800 < 4{,}194{,}304$.',
        'Hence 10! lands between $2^{21}$ and $2^{22}$ — factorials grow exponential-grade fast, which is why trying every ordering is brute-force poison.',
      ], answer: '2,097,152 < 3,628,800 < 4,194,304: 10! is exponential-grade' },
      { q: 'Argue why P is a subset of NP: every problem solvable in polynomial time is also checkable in polynomial time.', solution: [
        'Sol. Take any problem L in P: some algorithm decides every instance of L in polynomial time.',
        'Now, build the checker that NP demands: on a claimed yes-answer, ignore the certificate entirely and simply run the decider.',
        'So, the decider settles the claim in polynomial time, and that is precisely what a polynomial-time checker must do.',
        'Hence every member of P is a member of NP — P sits inside NP — while whether the converse holds is the open question nobody has answered.',
      ], answer: 'P ⊆ NP: a fast finder is automatically a fast checker' },
    ] },
  ] },
]
}

