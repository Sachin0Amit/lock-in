import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 65 · algorithms ch.1 · seat 1.1 ‘What an Algorithm Owes’    */
/*  part B — the machine-race SVG builder (DLD slate palette) + the  */
/*  middle third of the lesson blocks (algorithms as a technology,  */
/*  the two-laptop pricing, and the running problem: sorting).        */
/* ------------------------------------------------------------------ */

/* Body figure — the two-laptop step-count race: the four pinned
   panels (fast+quadratic and slow+n lg n at n = 10,000 and 1,000,000). */
function alg11MachineRaceSvg(): string {
  const panels = [
    { x: 48, y: 92, stroke: '#2563eb', head: 'fast laptop · quadratic (n²)', big: '100,000,000 steps', time: 'runs in 0.1 s', winner: false },
    { x: 492, y: 92, stroke: '#d97706', head: 'slow laptop · n lg n method', big: '130,000 steps', time: 'runs in 1.30 ms — the slower machine finishes first', winner: true },
    { x: 48, y: 236, stroke: '#2563eb', head: 'fast laptop · quadratic (n²)', big: '1,000,000,000,000 steps', time: 'runs in 1,000 s — seventeen minutes', winner: false },
    { x: 492, y: 236, stroke: '#d97706', head: 'slow laptop · n lg n method', big: '19,000,000 steps', time: 'runs in 190 ms', winner: true },
  ]
  let panelSvg = ''
  for (const p of panels) {
    const cx = p.x + 200
    panelSvg += `<rect x="${p.x}" y="${p.y}" width="400" height="96" rx="10" fill="none" stroke="${p.stroke}" stroke-width="1.5"/>`
    panelSvg += `<text x="${cx}" y="${p.y + 20}" text-anchor="middle" font-size="12" font-weight="700" fill="${p.stroke}">${p.head}</text>`
    panelSvg += `<text x="${cx}" y="${p.y + 46}" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">${p.big}</text>`
    panelSvg += `<text x="${cx}" y="${p.y + 70}" text-anchor="middle" font-size="12" fill="#334155">${p.time}</text>`
    if (p.winner) {
      panelSvg += `<rect x="${p.x + 326}" y="${p.y + 8}" width="58" height="20" rx="10" fill="#059669"/>`
      panelSvg += `<text x="${p.x + 355}" y="${p.y + 22}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">faster</text>`
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 400" role="img" aria-label="The priced race between two laptops: at n = 10,000 the fast laptop runs the quadratic method in 0.1 s while the ten-times-slower laptop runs the n lg n method in 1.30 ms; at n = 1,000,000 the fast laptop needs 1,000 s, seventeen minutes, while the slow laptop needs 190 ms — the method beats the machine by four orders of magnitude.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Two laptops, two methods — the priced race</text>
    <text x="470" y="46" text-anchor="middle" font-size="12" fill="#64748b">fast laptop 10⁹ steps/s · slow laptop 10⁸ steps/s — ten times slower</text>
    <text x="48" y="80" text-anchor="start" font-size="13" font-weight="700" fill="#1e293b">n = 10,000</text>
    ${panelSvg}
    <text x="470" y="144" text-anchor="middle" font-size="13" font-weight="700" fill="#64748b">vs</text>
    <text x="48" y="224" text-anchor="start" font-size="13" font-weight="700" fill="#1e293b">n = 1,000,000</text>
    <text x="470" y="288" text-anchor="middle" font-size="13" font-weight="700" fill="#64748b">vs</text>
    <rect x="190" y="356" width="560" height="30" rx="15" fill="#059669"/>
    <text x="470" y="375" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">the method beats the machine by four orders of magnitude</text>
  </g>
</svg>`
}

export const blocks11b: Block[] = [
  {
    kind: 'heading',
    text: 'Algorithms as a technology: the two-laptop pricing',
  },
  {
    kind: 'para',
    text: 'A fair question opens the second census, and it deserves a straight answer before any number is computed. Suppose computers were infinitely fast and memory were free — would anyone still need to study algorithms? Yes, and for a reason that has nothing to do with speed: you would still want to demonstrate that your method terminates, and that it does so with the correct answer. Correctness is not delivered by hardware. An infinitely fast machine running a wrong method is merely an infinitely fast way of being wrong, and the definition census of the previous section survives even a miracle machine intact.',
  },
  {
    kind: 'para',
    text: 'Reality, of course, supplies no miracles. Computers may be fast, but they are not infinitely fast; memory may be inexpensive, but it is not free. Computing time is a bounded resource, and so is the space in memory, and a responsible discipline spends both the way an engineer spends load-bearing steel — deliberately, and with arithmetic. That is the technology argument: efficiency is a technology in its own right, standing beside processors, networks and compilers, and choosing methods wisely contributes as much to total system performance as choosing hardware does. The claim sounds abstract until you price it. So price it.',
  },
  {
    kind: 'para',
    text: 'The pricing needs two laptops and two sorting methods. The fast laptop executes $10^{9}$ steps per second — a billion basic operations every second — and the slow laptop executes $10^{8}$, exactly ten times fewer. The methods are priced by how their step counts grow with the input size $n$. The quadratic method — the insertion-sort family that lesson 1.2 and chapter 4 walk in full — needs a step count that grows like $n^2$, so doubling the input roughly quadruples the work. The $n \\lg n$ method — the merge-sort family of chapter 4 — grows like $n \\lg n$, where $\\lg n$ means $\\log_2 n$: the number of times $n$ can be halved before reaching 1, the very ladder the shelf hunt climbed.',
  },
  {
    kind: 'para',
    text: 'A step, for this pricing, is one basic operation — one comparison, one move of a key, one arithmetic act; it is the shelf hunt’s “look”, promoted to general currency. Hand-counting steps is honest enough to rank methods, which is all this lesson asks of it. Chapter 2 will replace the hand count with real asymptotic machinery, and — a promise worth making early — the ranking will survive the upgrade unchanged. What no upgrade survives is a method that is wrong about its own growth: the table below is the discipline that keeps the counting honest.',
  },
  {
    kind: 'table',
    caption: 'The two-laptop pricing — step counts first, then one division each by a laptop’s step rate.',
    head: ['input size', 'method', 'steps', 'the priced run'],
    rows: [
      ['n = 10,000', 'quadratic (n²)', '100,000,000', '0.1 s on the fast laptop · 1.0 s on the slow laptop'],
      ['n = 10,000', 'n lg n', '130,000', '1.30 ms on the slow laptop'],
      ['n = 1,000,000', 'quadratic (n²)', '1,000,000,000,000', '1,000 s — seventeen minutes — on the fast laptop'],
      ['n = 1,000,000', 'n lg n', '19,000,000', '190 ms on the slow laptop'],
    ],
  },
  {
    kind: 'para',
    text: 'The four counts are not conjured; each is one honest step from a growth law. The quadratic law at $n = 10{,}000$ is $10{,}000^2 = 100{,}000{,}000$ — the square of the input size — and at $n = 1{,}000{,}000$ it is $1{,}000{,}000^2$, the trillion-step row. The $n \\lg n$ law multiplies each input size by its own halving count: $\\lg 10{,}000 \\approx 13$, giving $10{,}000 \\times 13 = 130{,}000$ steps, and $\\lg 1{,}000{,}000 \\approx 19$, giving $1{,}000{,}000 \\times 19 = 19{,}000{,}000$. Those halving counts are the ladder again — four halvings served the 16-title shelf, thirteen and nineteen serve these inputs — and they are the reason the better method barely notices the bigger input.',
  },
  {
    kind: 'para',
    text: 'Walk the first row. At $n = 10{,}000$ the quadratic method costs $100{,}000{,}000$ steps, which the fast laptop runs in $0.1$ s and the ten-times-slower laptop in $1.0$ s. The $n \\lg n$ method on the same input costs $130{,}000$ steps, and even the slow laptop finishes that in $1.30$ ms. Now pair the finishes honestly: the fast machine running the quadratic method needs $0.1$ s, while the slow machine running the better method needs $1.30$ ms. The slower laptop is the faster finisher, and no overclocking was involved. Put the buyer’s hat on: a hardware upgrade buys one factor of ten, once, at whatever the machine costs; the method switch bought more, on the laptop already owned, and the saving compounds as $n$ grows.',
  },
  {
    kind: 'para',
    text: 'At $n = 1{,}000{,}000$ the lesson hardens into a verdict. The quadratic method costs $1{,}000{,}000{,}000{,}000$ steps — a trillion — and even the fast laptop grinds for $1{,}000$ s, seventeen minutes, before the sort completes. The $n \\lg n$ method costs $19{,}000{,}000$ steps, which the slow laptop finishes in $190$ ms. Set the two finishes side by side: $1{,}000$ s against $0.19$ s. The method beats the machine by four orders of magnitude — the slower hardware, running the better method, wins by a margin no ten-fold speed-up can overturn, and the margin widens as inputs grow. That single sentence is the whole argument for algorithms as a technology.',
  },
  {
    kind: 'figure',
    caption:
      'The race, priced. Left column: the fast laptop (10⁹ steps/s) running the quadratic method; right column: the ten-times-slower laptop (10⁸ steps/s) running the n lg n method. At n = 10,000 it is 0.1 s against 1.30 ms; at n = 1,000,000 it is 1,000 s — seventeen minutes — against 190 ms.',
    svg: alg11MachineRaceSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. The laptops raced',
    steps: [
      'Take the fast laptop with the quadratic method at $n = 10{,}000$: the bill is $100{,}000{,}000$ steps at $10^{9}$ steps per second, so the run lasts $100{,}000{,}000 / 10^{9} = 0.1$ s.',
      'So, the same method on the slow laptop costs ten times the time: the same $100{,}000{,}000$ steps at $10^{8}$ per second run for $1.0$ s.',
      'Now, hand the slow laptop the better method: at $n = 10{,}000$ the $n \\lg n$ bill is $130{,}000$ steps, and $130{,}000 / 10^{8}$ s works out to $1.30$ ms.',
      'Check the big input: at $n = 1{,}000{,}000$ the quadratic bill is $1{,}000{,}000{,}000{,}000$ steps — $1{,}000$ s, seventeen minutes, on the fast laptop — while the $n \\lg n$ bill is $19{,}000{,}000$ steps, $190$ ms on the slow laptop.',
      'Hence the census line: the method beats the machine by four orders of magnitude, and the gap widens as the inputs grow.',
    ],
    answer: 'n = 10,000: 0.1 s (fast, quadratic) against 1.30 ms (slow, n lg n). n = 1,000,000: 1,000 s (fast, quadratic) against 190 ms (slow, n lg n).',
  },
  {
    kind: 'para',
    text: 'Why does the better method win so rudely? Both step counts are products, but of different factors. The quadratic bill carries a factor of $n$; the $n \\lg n$ bill carries a factor of $\\lg n$ — and while $n$ grows in step with the input, $\\lg n$ crawls: roughly 13 when $n$ is 10,000, still only about 19 when $n$ is a million. Constants do run the other way, and for small inputs the quadratic method can honestly win, because its constant factor is typically the smaller of the two. But constants buy a head start, not a different finish line: past a crossover point the growth rate decides, and nothing rescues $n^2$ once $n$ is large. Chapter 2 turns this hand-waved “grows like” into precise asymptotics; the shelf and the table have already told the story.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why the method beats the machine',
    text: 'Four numbers do all the arguing. At $n = 10{,}000$: $100{,}000{,}000$ steps against $130{,}000$. At $n = 1{,}000{,}000$: $1{,}000{,}000{,}000{,}000$ against $19{,}000{,}000$. The hardware gap between the laptops is one factor of ten; the method gap is four orders of magnitude and widening. The machine is a multiplier on the bill — the method is the bill.',
  },
  {
    kind: 'para',
    text: 'The argument generalises far past sorting. Total system performance depends on choosing efficient methods as much as on choosing fast hardware — that is what it means to call algorithms a technology. Take any contemporary service that maps a route across a city: fast processors, a graphical interface and wide-area networking all matter, and so do the shortest-path calculations underneath them, the map rendering, the address interpolation. Strip the algorithms out and the hardware becomes a very fast box waiting for instructions. Even software that looks algorithm-free rides on them: compilers, network routing and the hardware’s own design are algorithms at work. The technology stack has many layers, and this one is load-bearing.',
  },
  {
    kind: 'para',
    text: 'The argument priced time because time is the easiest resource to count, but the census is not time-only. Memory is the second bounded resource: a method that must hold an entire second copy of its input pays in space the way the quadratic method pays in steps, and at a million keys the second copy is a real, budgetable cost. When an examination asks for measures of efficiency other than speed, the honest answer is the resource list — time, space, even the programmer’s own effort — with time and space the two that chapter 2’s machinery is built to price. A method is not efficient in the abstract; it is efficient, or not, against a named resource.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The priced race on the examinations',
    text: 'This census prices directly on the examinations. GATE CSE and UGC NET ask you to compute a running time from a step count and a rate — one division — and then to compare methods by growth rather than by constants; Cambridge 9618 asks the same counting in pseudocode terms, tallying the operations a loop performs. The drill is short: count the steps, divide by the rate, compare the growth. Every number in the two-laptop table is that drill, worked.',
  },
  {
    kind: 'heading',
    text: 'The running problem: sorting',
  },
  {
    kind: 'para',
    text: 'The book now names its running problem, and the name is sorting. The choice is honest industry rather than laziness: many programs use sorting as an intermediate step, and a great many algorithms consume their input only after it has been put in order — the halving hunt of this very lesson is one of them, since it exists only because a shelf somewhere was sorted first. A problem statement in this book’s format has two lines, and the sorting problem’s read: Input — a sequence of $n$ keys $\\langle a_1, a_2, \\dots, a_n \\rangle$. Output — a permutation $\\langle a^{\\prime}_1, a^{\\prime}_2, \\dots, a^{\\prime}_n \\rangle$ of the input sequence such that $a^{\\prime}_1 \\le a^{\\prime}_2 \\le \\dots \\le a^{\\prime}_n$.',
  },
  {
    kind: 'para',
    text: 'Two words in that statement earn their keep. *Nondecreasing* — the chain $a^{\\prime}_1 \\le a^{\\prime}_2 \\le \\dots \\le a^{\\prime}_n$ with equals allowed — is the honest order for sorting, because equal keys occur and must survive them; *permutation* says the output is a reordering of exactly the input keys, with nothing added, dropped or duplicated. A method that loses one of the input keys has not sorted; it has mislaid. An instance of the sorting problem is one particular sequence — a class register, a list of readings, a row of call numbers — and this book’s instances are always its own: the arrays, rosters and readings of later lessons carry every walk, never a borrowed table.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The sorting problem',
    text: 'Input: a sequence of $n$ keys $\\langle a_1, a_2, \\dots, a_n \\rangle$. Output: a permutation $\\langle a^{\\prime}_1, a^{\\prime}_2, \\dots, a^{\\prime}_n \\rangle$ of the input sequence such that $a^{\\prime}_1 \\le a^{\\prime}_2 \\le \\dots \\le a^{\\prime}_n$ — the keys in nondecreasing order, equals allowed, nothing lost.',
  },
  {
    kind: 'para',
    text: 'Where the walks happen, in order: lesson 1.2 walks insertion sort — the quadratic family’s honest member — key by key over an array of our own choosing, and proves it correct with a loop invariant; chapter 4 owns the full sorting census, quadratic against $n \\lg n$, and prices every member of both families properly. This lesson has priced only the two growth rates, and that was deliberate: the census matters only once you believe the rates, and the two-laptop table is the belief machine. At $n = 1{,}000{,}000$ the family you choose is worth more than the laptop you buy — that sentence is why the chapter exists.',
  },
  {
    kind: 'para',
    text: 'The sorting problem also makes the problem-versus-instance census concrete enough to examine. “Sort the register” is not an instance; the register itself — the names in today’s order — is. The problem is the standing contract; each instance is one delivery under that contract, and a method earns the name algorithm only by honouring every delivery. That is why correctness statements in this book always quantify over instances, and why an exam answer that verifies one example has verified nothing: an example is a witness, not a proof. Lesson 1.2 turns that observation into the chapter’s proof discipline — counterexamples, induction and invariants — and it is the natural next stop after this one.',
  },
  {
    kind: 'para',
    text: 'Notice, before the lesson closes, how much pattern recognition has already been spent. The halving hunt on 16 titles and the $n \\lg n$ method on a million keys are the same shape wearing different clothes: both win by repeatedly halving the problem, and the ladder 16 → 8 → 4 → 2 → 1 is the shelf-sized shadow of the factor $\\lg n$ in the big table. Lesson 1.3 names this craft — decomposition, pattern recognition, abstraction, algorithm design — and chapter 3 generalises the halving shape into divide-and-conquer. From here on, one of the first questions this book will ask of a new problem is: which known shape is this wearing?',
  },
  {
    kind: 'para',
    text: 'Correctness for sorting deserves the last word of the section, because it completes the section-two census on live data. A sorting method is correct if every input sequence — every instance, however awkward — returns as a permutation of itself in nondecreasing order. Not the sequences you tested: every sequence, including the one already sorted, the one standing in reverse, and the one where every key equals every other. That “every” is precisely what the invariant proofs of lesson 1.2 exist to deliver, and it is why this book refuses to write “it works” without appending “on every instance”. The debts were three; all three now have numbers, names and a ledger.',
  },
]
