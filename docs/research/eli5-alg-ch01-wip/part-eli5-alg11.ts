export const blocks11a: Block[] = [
  {
    kind: 'heading',
    text: 'A shelf of sixteen titles',
  },
  {
    kind: 'para',
    text: 'Picture a small college library. Behind the reference desk stands one shelf. It holds exactly 16 titles. Every spine carries a call number — the book’s address on the shelf. The library is an orderly place. So the titles stand in call-number order: position 1 holds the smallest call number on the shelf, position 16 the largest. Now a reader walks up holding a torn slip of paper. One call number is written on it. She asks the only question that matters here: is that title on this shelf? And if it is, where does it stand? The clerk can answer in more than one way. As this whole book will argue, the ways do not all cost the same.',
  },
  {
    kind: 'para',
    text: 'The obvious answer is to walk the shelf. Read the spine at position 1. If its call number is not the wanted one, read position 2. Keep going until the wanted title appears or the shelf runs out. In the worst case the clerk reads all 16 spines. That worst case comes when the wanted title stands last — or is not there at all. There is a second answer. It is available only because this shelf is sorted. Open the middle of the live range — the stretch of shelf still worth searching. Compare the spine there once against the slip. Then discard the half of the shelf that cannot possibly hold the wanted title. Both answers are **procedures** — lists of steps with an end in sight, plain enough for a tired clerk to follow. Do both deserve the name **algorithm**? That is the business of this lesson.',
  },
  {
    kind: 'para',
    text: 'The book opens here on purpose. This distinction is the foundation everything else stands on. A procedure is cheap to write. A recipe is one. So is a route to campus, or a set of filing instructions — ordered steps, all of them. An algorithm owes more. It owes a precise definition of what its steps are. It owes a correctness claim that holds on every input the problem allows. And it owes a price — a count of the steps it will need before it halts, before it stops once and for all. The count must be one you can defend. Those three debts are the lesson. We name them. We price them. Then we show that paying them is not paperwork. It is the difference between a sort that takes 1.30 ms and a sort that takes seventeen minutes.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Where this book begins',
    text: 'One idea carries the whole chapter. Procedures are cheap to write. Algorithms are expensive to owe. Definition, correctness and price are three separate debts, and the shelf hunt pays all three in miniature. The definition census says what a hunt must be. The correctness census says whom it must serve. The two priced hunts show that two correct answers can still carry wildly different bills.',
  },
  {
    kind: 'para',
    text: 'The lesson runs in three movements. First comes the definition census. A census is a full, careful count — nothing skipped. This one holds a working definition, three roles — problem, instance, correctness — and five standing properties, each priced on the shelf. Second comes the first priced example: the shelf hunted two ways, 16 looks against 5. The halving pattern is named there as a preview of chapter 3. Third comes the technology argument: two laptops and two sorting methods, priced until the numbers argue for themselves. A short close puts the debts on the ledger. The rest of the chapter — and the rest of the book — pays it down.',
  },
  {
    kind: 'heading',
    text: 'The definition census: what the word owes',
  },
  {
    kind: 'para',
    text: 'Start with the definition the field actually uses. It is stated informally here, but honestly. An algorithm is a well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values, as output. In five-year-old words: you hand the procedure some values, it follows its steps, and it hands you back new values. At heart it is a sequence of computational steps that transforms the input into the output. Nothing in the definition demands a particular medium. The algorithm may be written in English prose. It may be a computer program. It may even be a hardware design. Whatever carries it, the specification must be a precise description of the procedure — never a loose sketch of a hope.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Algorithm — the working definition',
    text: 'An algorithm is a well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values, as output — a sequence of computational steps that transforms the input into the output. It may be specified in English, as a computer program, or as a hardware design; whatever the medium, the specification must be precise. In five-year-old words: an algorithm is a list of steps so clear that anybody — or any machine — can follow it from the first step to the last. You hand over the input, the steps run, and the output comes back.',
  },
  {
    kind: 'para',
    text: 'Precision is the definition’s quiet demand. Price it on a small refusal. “Look through the shelf for the book” is a wish, not a specification. A specification is the steps written so exactly that nobody has to guess. The wish fails on all three counts: it does not say where to start, what to compare, or when to stop. Now try again. “Starting at position 1, compare the wanted call number with the spine in hand, move one position right, and stop when the numbers match or the shelf ends.” That is a specification. It is written in English, yes. But it is exact enough to follow, to check and to time. The same demand would hold if we wrote the hunt as a program, or wired it into the library’s terminals. The medium may change. The precision may not.',
  },
  {
    kind: 'para',
    text: 'The definition quietly contains three roles. They must be kept apart, because examinations love to blur them. A **computational problem** states the desired relationship between input and output in general terms — it is the wish, not the worker. In five-year-old words: the problem is the request written once, for everybody. An algorithm is a specific computational procedure for achieving that relationship. And an **instance** of a problem is one particular input, satisfying whatever constraints the problem imposes, for which a solution is wanted. One real job, walked in the door. Our shelf with its 16 sorted titles and one torn slip is an instance of the shelf-hunt problem. Exactly the way one particular sequence of keys is an instance of the sorting problem — the one this book returns to again and again.',
  },
  {
    kind: 'para',
    text: 'Correctness is defined against the whole family of instances, never against one lucky run. An algorithm is **correct** if, for every input instance, it halts with the correct output. Halting just means stopping, on purpose, at the end. An **incorrect** algorithm is not merely an algorithm having a bad day. It is a procedure that, on some instances, fails to halt at all — or halts with a wrong answer. The definition is demanding on purpose. It is what lets us trust a method on inputs nobody has run yet. That is, in the end, the entire point of having methods instead of habits.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Problem, instance, correctness',
    text: 'A computational problem states the desired input/output relationship in general terms. An instance is one particular input, satisfying the problem’s constraints, for which a solution is to be computed. An algorithm is correct if, for every input instance, it halts with the correct output; an incorrect algorithm might not halt, or might halt with a wrong answer. In five-year-old words: the problem is the standing request; an instance is one real job under that request; a correct algorithm answers every job right, and then stops.',
  },
  {
    kind: 'para',
    text: 'There is an honest footnote to the census. An incorrect algorithm can still be useful when its error rate is controlled. The classic case is randomized primality testing — named here only as a preview, owned by later courses. There the chance of a wrong verdict is engineered to be small enough to trust. The shelf hunts of this lesson carry no such footnote. Each either finds the wanted title or reports its absence — exactly, every time. So the general census stands as the default. Correctness on every instance is the debt. Controlled error is a special exception, and it must argue for itself.',
  },
  {
    kind: 'figure',
    caption:
      'The definition census as a pipeline. Given values enter as input. They flow through a sequence of computational steps — compare, decide, move — and leave as output values. Below the pipeline stand the five tollgates. A procedure must clear all five before it earns the name algorithm.',
    svg: alg11DefinitionCensusSvg(),
  },
  {
    kind: 'para',
    text: 'The figure’s lower lane is the second census. It is the one every syllabus asks for. Five properties have stood as the tollgates of the word since Knuth set them out in the opening section of *The Art of Computer Programming*. This book checks all five on every procedure it meets:',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Finiteness — the procedure terminates after finitely many steps. In five-year-old words: it must finish; it cannot run on forever.',
      'Definiteness — each step is precisely defined. In five-year-old words: every step says exactly what to do; nobody has to guess.',
      'Input — the procedure receives zero or more values initially. In five-year-old words: it is given something to work on — maybe nothing, maybe a lot.',
      'Output — the procedure produces one or more values. In five-year-old words: it must hand back at least one answer.',
      'Effectiveness — each step is basic enough to be carried out exactly, and in finite time. In five-year-old words: each step is small and plain enough to actually do.',
    ],
  },
  {
    kind: 'para',
    text: 'The census reads best when each property is priced on a live procedure. So price it on the shelf hunt. Finiteness: the scan examines at most 16 spines and then stops. A clerk who might browse forever fails the first tollgate. Definiteness: “compare the wanted call number with the spine in hand” names one exact action. “Check whether the spine looks about right” names none. Input: the wanted call number and the 16 sorted titles are the values given initially. Output: the position where the title stands — or the honest report that it is not on this shelf. Effectiveness: comparing two call numbers and moving one position along a shelf are basic acts. Each can be carried out exactly, in finite time — by a clerk, by a card catalogue, or by a machine.',
  },
  {
    kind: 'para',
    text: 'Read as a set of tollgates, the census explains refusals, not just definitions. A procedure that fails any one gate is refused the name — however plausible it looks. The exercises at the close of this lesson stage a small gallery of refusals. One loop that never ends. One step written in fog. One step no human or machine could carry out. The gates are also independent of one another. A perfectly definite step can still be impossible to perform. A procedure that always halts can still leave every step vague. Five gates, five questions. The answer must be yes five times.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The repeat marks',
    text: 'GATE CSE and UGC NET have both asked this census as a direct-answer mark. List the five properties an algorithm must satisfy. Or name which property a given procedure violates. Cambridge 9618 and the IB expect the same census inside computational thinking. Write the five in the standing order — finiteness, definiteness, input, output, effectiveness. Define correctness as halting with the correct output on every input instance — never just on the instances you happened to test.',
  },
  {
    kind: 'heading',
    text: 'The first priced example: two hunts, one shelf',
  },
  {
    kind: 'para',
    text: 'Now price the two hunts. The **linear scan** is the clerk’s walk. Examine the spine at position 1, then position 2, and so on. Stop when the wanted call number appears or the shelf ends. Its worst case is exactly 16 examinations — the wanted title last, or absent. Its best case is a single examination. The **halving hunt** is greedier with its attention. Hold the whole live range. Open the title in the middle of that range. Compare once. Then discard the half that cannot possibly hold the wanted call number. On a sorted shelf the discard is safe: order guarantees which half the wanted title must stand in. On an unsorted shelf the same move is vandalism.',
  },
  {
    kind: 'para',
    text: 'The halving walk prices out beautifully on our shelf. Look 1 opens the middle of 16 titles and leaves 8 candidates. Look 2 leaves 4. Look 3 leaves 2. Look 4 leaves 1. Look 5 examines that single survivor. Written as a ladder, the live range falls 16 → 8 → 4 → 2 → 1. So the halving hunt needs at most 5 looks, where the linear walk needs as many as 16. Now try a half-size shelf of 8 sorted titles. The census there reads 8 versus 4. The ladder 8 → 4 → 2 → 1 costs the halving hunt one look fewer. The linear worst case simply halves.',
  },
  {
    kind: 'algorithm',
    title: 'The halving shelf hunt',
    lines: [
      { code: 'HALVING-SHELF-HUNT(S, w)', note: 'S holds the shelf’s titles in call-number order; w is the wanted call number.' },
      { code: 'lo = 1' },
      { code: 'hi = 16', note: 'the live range is positions lo through hi — all 16 titles to begin with' },
      { code: 'while lo ≤ hi' },
      { code: '    mid = ⌊(lo + hi) / 2⌋', note: 'the middle of the live range' },
      { code: '    if S[mid] = w' },
      { code: '        return mid', note: 'found — the wanted title stands at position mid' },
      { code: '    if S[mid] < w' },
      { code: '        lo = mid + 1', note: 'on a sorted shelf the wanted number can only stand right of mid' },
      { code: '    else' },
      { code: '        hi = mid − 1', note: '…or left of mid' },
      { code: 'return NOT-ON-SHELF', note: 'the live range emptied — the title is not on this shelf' },
    ],
    note: 'Halving guarantees termination: every look removes at least half the live range, so at most 5 looks on 16 titles. In five-year-old words: each look throws half the shelf away, so the hunt must end fast. This is chapter 3’s binary search, previewed here only; the pseudocode conventions themselves are priced in lesson 1.5.',
  },
  {
    kind: 'para',
    text: 'Read the loop as a finiteness proof in miniature. The live range begins at 16 titles. It loses at least half at every comparison. So after four comparisons a single title can remain. The fifth look must end the hunt one way or the other — the first tollgate paid, with room to spare. Definiteness pays in the same lines: every step is an assignment, a comparison or a return, each one precise. Correctness, though, is a conditional purchase. The discard steps are honest only because the shelf is sorted. Chapter 3 will state and prove that claim properly, under the name **binary search** — the grown-up name for this halving hunt. The lesson 1.2 discipline of loop invariants is exactly the tool that turns such claims into proofs.',
  },
  {
    kind: 'figure',
    caption:
      'The 16-title shelf and its two hunts. The blue lane is the linear scan — one comparison per spine, up to 16 looks. The five bars are the halving scan’s live range, falling 16 → 8 → 4 → 2 → 1 across five looks. On an 8-title shelf the same walk needs at most 4 looks.',
    svg: alg11ShelfHuntSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. The shelf hunt priced',
    steps: [
      'Take the worst case for each hunt on the 16-title shelf: the wanted title stands last — or is absent entirely.',
      'So, the linear scan reads all 16 spines, one comparison per spine: its worst case is 16 looks.',
      'Now, price the halving hunt the same way: the live range halves every look — $16 \\to 8 \\to 4 \\to 2 \\to 1$ — and the fifth look examines the single survivor. Its worst case is 5 looks.',
      'Check the smaller shelf: on 8 sorted titles the ladder reads $8 \\to 4 \\to 2 \\to 1$, so the census there is 8 versus 4.',
      'Hence on our shelf the halving hunt wins 16 to 5, and on the half-size shelf it wins 8 to 4. Halving the shelf cost the halving hunt only one look. It cost the linear hunt half its work.',
    ],
    answer: 'Worst cases on 16 titles: linear 16 looks, halving 5 looks (the ladder 16 → 8 → 4 → 2 → 1); on 8 titles: linear 8, halving 4.',
  },
  {
    kind: 'para',
    text: 'The two numbers grow differently, and the difference is the seed of the whole book. Double the shelf to 32 sorted titles. The linear worst case doubles with it, to 32 examinations. The halving worst case grows by exactly one look, to 6 — one extra halving absorbs the entire doubled range. Grow the shelf again and again. The linear bill tracks the shelf’s size. The halving bill tracks only the number of halvings the size admits — four on our shelf, one more each doubling. Chapter 2 builds the machinery that prices such growth honestly. Chapter 3 names the halving pattern binary search and generalises it far beyond shelves. And chapter 4’s sorting census will lean on the same pattern at a million-key scale.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The precondition is part of the contract',
    text: 'The halving hunt is correct only on shelves that are actually sorted. Sortedness is an input condition, not a wish. On an unsorted shelf, the middle comparison can point the hunt away from a title standing right there. The hunt will end by reporting an absence that never happened. The linear scan needs no order at all. When a procedure’s correctness claim carries a condition, the condition belongs inside the claim. The exercises test that discipline at the end of this lesson. The invariant proofs of lesson 1.2 make it exact.',
  },
  {
    kind: 'para',
    text: 'One honesty rule before any bigger price is quoted. A “look” on the shelf means one comparison of two call numbers. This lesson counts exactly that — a comparison, a step, a basic operation — the way a shopkeeper counts coins. Choosing what to count is itself a modelling decision. Chapter 2 will make the choice formal with asymptotic notation. Every price in this lesson is the honest, hand-counted version of that machinery. The counting rule is fixed, and both hunts are priced. So the next question is natural: what happens when the machine doing the hunting changes? That question has a famous answer.',
  },
]

// ---------------------------------------------------------------------------
// seat 11 part part-alg11-b.ts
// ---------------------------------------------------------------------------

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
    text: 'A fair question opens the second census. It deserves a straight answer before any number is computed. Suppose computers were infinitely fast and memory were free. Would anyone still need to study algorithms? Yes — and for a reason that has nothing to do with speed. You would still want to show that your method terminates, and that it finishes with the correct answer. Correctness is not delivered by hardware. An infinitely fast machine running a wrong method is merely an infinitely fast way of being wrong. The definition census of the previous section survives even a miracle machine intact.',
  },
  {
    kind: 'para',
    text: 'Reality, of course, supplies no miracles. Computers may be fast, but they are not infinitely fast. Memory may be inexpensive, but it is not free. Computing time is a bounded resource. So is the space in memory. A responsible discipline spends both the way an engineer spends load-bearing steel — deliberately, and with arithmetic. That is the technology argument. **Efficiency** — how much time and memory a method eats — is a technology in its own right. It stands beside processors, networks and compilers. Choosing methods wisely contributes as much to total system performance as choosing hardware does. The claim sounds abstract until you price it. So price it.',
  },
  {
    kind: 'para',
    text: 'The pricing needs two laptops and two sorting methods. The fast laptop executes $10^{9}$ steps per second — a billion basic operations every second. The slow laptop executes $10^{8}$, exactly ten times fewer. The methods are priced by how their step counts grow with the input size $n$. The **quadratic method** — the insertion-sort family that lesson 1.2 and chapter 4 walk in full — needs a step count that grows like $n^2$. Doubling the input roughly quadruples the work. The $n \\lg n$ method — the merge-sort family of chapter 4 — grows like $n \\lg n$. Here $\\lg n$ means $\\log_2 n$: the number of times $n$ can be halved before reaching 1. That is the very ladder the shelf hunt climbed.',
  },
  {
    kind: 'para',
    text: 'A step, for this pricing, is one basic operation. One comparison. One move of a key. One arithmetic act. It is the shelf hunt’s “look”, promoted to general currency. Hand-counting steps is honest enough to rank methods — which is all this lesson asks of it. Chapter 2 will replace the hand count with real asymptotic machinery. And — a promise worth making early — the ranking will survive the upgrade unchanged. What no upgrade survives is a method that is wrong about its own growth. The table below is the discipline that keeps the counting honest.',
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
    text: 'The four counts are not conjured. Each is one honest step from a growth law. The quadratic law at $n = 10{,}000$ is $10{,}000^2 = 100{,}000{,}000$ — the square of the input size. At $n = 1{,}000{,}000$ it is $1{,}000{,}000^2$, the trillion-step row. The $n \\lg n$ law multiplies each input size by its own halving count. $\\lg 10{,}000 \\approx 13$, giving $10{,}000 \\times 13 = 130{,}000$ steps. And $\\lg 1{,}000{,}000 \\approx 19$, giving $1{,}000{,}000 \\times 19 = 19{,}000{,}000$. Those halving counts are the ladder again — four halvings served the 16-title shelf; thirteen and nineteen serve these inputs. They are the reason the better method barely notices the bigger input.',
  },
  {
    kind: 'para',
    text: 'Walk the first row. At $n = 10{,}000$ the quadratic method costs $100{,}000{,}000$ steps. The fast laptop runs that in $0.1$ s. The ten-times-slower laptop needs $1.0$ s. The $n \\lg n$ method on the same input costs $130{,}000$ steps, and even the slow laptop finishes that in $1.30$ ms. Now pair the finishes honestly. The fast machine running the quadratic method needs $0.1$ s. The slow machine running the better method needs $1.30$ ms. The slower laptop is the faster finisher — and no overclocking was involved. Put the buyer’s hat on. A hardware upgrade buys one factor of ten, once, at whatever the machine costs. The method switch bought more, on the laptop already owned. And the saving compounds as $n$ grows.',
  },
  {
    kind: 'para',
    text: 'At $n = 1{,}000{,}000$ the lesson hardens into a verdict. The quadratic method costs $1{,}000{,}000{,}000{,}000$ steps — a trillion. Even the fast laptop grinds for $1{,}000$ s, seventeen minutes, before the sort completes. The $n \\lg n$ method costs $19{,}000{,}000$ steps, and the slow laptop finishes those in $190$ ms. Set the two finishes side by side: $1{,}000$ s against $0.19$ s. The method beats the machine by four orders of magnitude. The slower hardware, running the better method, wins by a margin no ten-fold speed-up can overturn. And the margin widens as inputs grow. That single sentence is the whole argument for algorithms as a technology.',
  },
  {
    kind: 'figure',
    caption:
      'The race, priced. Left column: the fast laptop (10⁹ steps/s) running the quadratic method. Right column: the ten-times-slower laptop (10⁸ steps/s) running the n lg n method. At n = 10,000 it is 0.1 s against 1.30 ms. At n = 1,000,000 it is 1,000 s — seventeen minutes — against 190 ms.',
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
    text: 'Why does the better method win so rudely? Both step counts are products, but of different factors. The quadratic bill carries a factor of $n$. The $n \\lg n$ bill carries a factor of $\\lg n$. And while $n$ grows in step with the input, $\\lg n$ crawls: roughly 13 when $n$ is 10,000, still only about 19 when $n$ is a million. Constants do run the other way. For small inputs the quadratic method can honestly win, because its constant factor is typically the smaller of the two. But constants buy a head start, not a different finish line. Past a crossover point the growth rate decides. Nothing rescues $n^2$ once $n$ is large. Chapter 2 turns this hand-waved “grows like” into precise asymptotics. The shelf and the table have already told the story.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why the method beats the machine',
    text: 'Four numbers do all the arguing. At $n = 10{,}000$: $100{,}000{,}000$ steps against $130{,}000$. At $n = 1{,}000{,}000$: $1{,}000{,}000{,}000{,}000$ against $19{,}000{,}000$. The hardware gap between the laptops is one factor of ten. The method gap is four orders of magnitude, and widening. The machine is a multiplier on the bill — the method is the bill.',
  },
  {
    kind: 'para',
    text: 'The argument generalises far past sorting. Total system performance depends on choosing efficient methods as much as on choosing fast hardware. That is what it means to call algorithms a technology. Take any contemporary service that maps a route across a city. Fast processors matter. So do a graphical interface and wide-area networking. And so do the shortest-path calculations underneath them, the map rendering, the address interpolation. Strip the algorithms out and the hardware becomes a very fast box waiting for instructions. Even software that looks algorithm-free rides on them: compilers, network routing and the hardware’s own design are algorithms at work. The technology stack has many layers, and this one is load-bearing.',
  },
  {
    kind: 'para',
    text: 'The argument priced time because time is the easiest resource to count. But the census is not time-only. Memory is the second bounded resource. A method that must hold an entire second copy of its input pays in space the way the quadratic method pays in steps. At a million keys, the second copy is a real, budgetable cost. When an examination asks for measures of efficiency other than speed, the honest answer is the resource list — time, space, even the programmer’s own effort. Time and space are the two that chapter 2’s machinery is built to price. A method is not efficient in the abstract. It is efficient, or not, against a named resource.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The priced race on the examinations',
    text: 'This census prices directly on the examinations. GATE CSE and UGC NET ask you to compute a running time from a step count and a rate. That is one division. Then compare methods by growth rather than by constants. Cambridge 9618 asks the same counting in pseudocode terms, tallying the operations a loop performs. The drill is short. Count the steps. Divide by the rate. Compare the growth. Every number in the two-laptop table is that drill, worked.',
  },
  {
    kind: 'heading',
    text: 'The running problem: sorting',
  },
  {
    kind: 'para',
    text: 'The book now names its running problem. You already know the move from school: lining up from shortest to tallest. The grown-up name is **sorting**. The choice is honest industry rather than laziness. Many programs use sorting as an intermediate step. A great many algorithms consume their input only after it has been put in order. The halving hunt of this very lesson is one of them — it exists only because a shelf somewhere was sorted first. A problem statement in this book’s format has two lines, and the sorting problem’s read: Input — a sequence of $n$ keys $\\langle a_1, a_2, \\dots, a_n \\rangle$. Output — a permutation $\\langle a^{\\prime}_1, a^{\\prime}_2, \\dots, a^{\\prime}_n \\rangle$ of the input sequence such that $a^{\\prime}_1 \\le a^{\\prime}_2 \\le \\dots \\le a^{\\prime}_n$.',
  },
  {
    kind: 'para',
    text: 'Two words in that statement earn their keep. **Nondecreasing** — the chain $a^{\\prime}_1 \\le a^{\\prime}_2 \\le \\dots \\le a^{\\prime}_n$ with equals allowed — is the honest order for sorting. In five-year-old words: never going down — it may stay level, but it may not dip. Equal keys occur, and they must survive sorting. **Permutation** says the output is a reordering of exactly the input keys, with nothing added, dropped or duplicated. A method that loses one of the input keys has not sorted; it has mislaid. An instance of the sorting problem is one particular sequence — a class register, a list of readings, a row of call numbers. And this book’s instances are always its own: the arrays, rosters and readings of later lessons carry every walk, never a borrowed table.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The sorting problem',
    text: 'Input: a sequence of $n$ keys $\\langle a_1, a_2, \\dots, a_n \\rangle$. Output: a permutation $\\langle a^{\\prime}_1, a^{\\prime}_2, \\dots, a^{\\prime}_n \\rangle$ of the input sequence such that $a^{\\prime}_1 \\le a^{\\prime}_2 \\le \\dots \\le a^{\\prime}_n$ — the keys in nondecreasing order, equals allowed, nothing lost. In five-year-old words: take the keys you were given, line them up from smallest to biggest, lose nothing, add nothing.',
  },
  {
    kind: 'para',
    text: 'Where do the walks happen? Lesson 1.2 walks **insertion sort** — a slow-but-sure member of the quadratic family — key by key over an array of our own choosing. It proves the sort correct with a loop invariant. Chapter 4 owns the full sorting census, quadratic against $n \\lg n$, and prices every member of both families properly. This lesson has priced only the two growth rates, and that was deliberate. The census matters only once you believe the rates, and the two-laptop table is the belief machine. At $n = 1{,}000{,}000$ the family you choose is worth more than the laptop you buy. That sentence is why the chapter exists.',
  },
  {
    kind: 'para',
    text: 'The sorting problem also makes the problem-versus-instance census concrete enough to examine. “Sort the register” is not an instance. The register itself — the names in today’s order — is. The problem is the standing contract. Each instance is one delivery under that contract. A method earns the name algorithm only by honouring every delivery. That is why correctness statements in this book always quantify over instances. And it is why an exam answer that verifies one example has verified nothing: an example is a witness, not a proof. Lesson 1.2 turns that observation into the chapter’s proof discipline — counterexamples, induction and invariants. It is the natural next stop after this one.',
  },
  {
    kind: 'para',
    text: 'Notice, before the lesson closes, how much pattern recognition has already been spent. The halving hunt on 16 titles and the $n \\lg n$ method on a million keys are the same shape wearing different clothes. Both win by repeatedly halving the problem. The ladder 16 → 8 → 4 → 2 → 1 is the shelf-sized shadow of the factor $\\lg n$ in the big table. Lesson 1.3 names this craft — decomposition, pattern recognition, abstraction, algorithm design. Chapter 3 generalises the halving shape into divide-and-conquer. From here on, one of the first questions this book will ask of a new problem is: which known shape is this wearing?',
  },
  {
    kind: 'para',
    text: 'Correctness for sorting deserves the last word of the section. It completes the section-two census on live data. A sorting method is correct if every input sequence — every instance, however awkward — returns as a permutation of itself in nondecreasing order. Not the sequences you tested: every sequence. That includes the one already sorted, the one standing in reverse, and the one where every key equals every other. That “every” is precisely what the invariant proofs of lesson 1.2 exist to deliver. It is why this book refuses to write “it works” without appending “on every instance”. The debts were three. All three now have numbers, names and a ledger.',
  },
]

// ---------------------------------------------------------------------------
// seat 11 part part-alg11-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 65 · algorithms ch.1 · seat 1.1 ‘What an Algorithm Owes’    */
/*  part C — the property-gallery and halving-ladder SVG builders     */
/*  (DLD slate palette) + the last third of the lesson blocks: the    */
/*  close, the terms census, the quiz (key 0, 2, 4, 0, 1) and the    */
/*  exercises with their solution figures.                            */
/* ------------------------------------------------------------------ */

/* Solution figure — the property-failure gallery: three refusal
   panels (a non-finite loop, a vague step, an ineffective step). */
function alg11PropertyGallerySvg(): string {
  const panels = [
    {
      x: 20,
      s1: '“keep looking until',
      s2: 'you feel lucky”',
      verdict: 'fails FINITENESS',
      g1: 'the hunt can run forever —',
      g2: 'no last step is ever reached',
    },
    {
      x: 328,
      s1: '“check roughly whether',
      s2: 'the shelf is in order”',
      verdict: 'fails DEFINITENESS',
      g1: '“roughly” is not a precise',
      g2: 'instruction anyone can follow',
    },
    {
      x: 636,
      s1: '“hold the whole catalogue',
      s2: 'in your head”',
      verdict: 'fails EFFECTIVENESS',
      g1: 'the step is not basic enough',
      g2: 'to carry out in finite time',
    },
  ]
  let gallery = ''
  for (let i = 0; i < panels.length; i++) {
    const p = panels[i]
    const cx = p.x + 142
    gallery += `<rect x="${p.x}" y="44" width="284" height="270" rx="10" fill="none" stroke="#dc2626" stroke-width="1.5"/>`
    gallery += `<rect x="${p.x + 100}" y="50" width="84" height="22" rx="11" fill="#dc2626"/>`
    gallery += `<text x="${cx}" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">REFUSED</text>`
    if (i === 0) {
      gallery += `<circle cx="${cx}" cy="118" r="24" fill="none" stroke="#334155" stroke-width="2"/>`
      gallery += `<path d="M ${cx + 24} 112 L ${cx + 24} 124 L ${cx + 14} 118 Z" fill="#334155"/>`
    } else if (i === 1) {
      gallery += `<rect x="${cx - 50}" y="94" width="100" height="48" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="6 4"/>`
      gallery += `<text x="${cx}" y="124" text-anchor="middle" font-size="14" font-weight="700" fill="#94a3b8">?</text>`
    } else {
      gallery += `<rect x="${cx - 50}" y="94" width="100" height="48" rx="8" fill="none" stroke="#334155" stroke-width="1.5"/>`
      gallery += `<line x1="${cx - 50}" y1="94" x2="${cx + 50}" y2="142" stroke="#dc2626" stroke-width="2"/>`
    }
    gallery += `<text x="${cx}" y="178" text-anchor="middle" font-size="12" font-style="italic" fill="#64748b">${p.s1}</text>`
    gallery += `<text x="${cx}" y="196" text-anchor="middle" font-size="12" font-style="italic" fill="#64748b">${p.s2}</text>`
    gallery += `<text x="${cx}" y="228" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">${p.verdict}</text>`
    gallery += `<text x="${cx}" y="250" text-anchor="middle" font-size="12" fill="#334155">${p.g1}</text>`
    gallery += `<text x="${cx}" y="266" text-anchor="middle" font-size="12" fill="#334155">${p.g2}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 330" role="img" aria-label="The refusal gallery: three procedures refused the name algorithm — a loop that never halts fails finiteness, a step written in fog fails definiteness, and an undoable step fails effectiveness.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The refusal gallery — three procedures that are not yet algorithms</text>
    ${gallery}
  </g>
</svg>`
}

/* Solution figure — the halving ladder: one row per look, the live
   range halving 16 → 8 → 4 → 2 → 1, with the 8-title ladder noted. */
function alg11HalvingLadderSvg(): string {
  const rows = [
    { y: 48, w: 704, count: '16 titles', dia: 522, glossAnchor: 'end', glossX: 848, gloss: 'one look: 16 → 8' },
    { y: 84, w: 352, count: '8 titles', dia: 346, glossAnchor: 'start', glossX: 530, gloss: 'one look: 8 → 4' },
    { y: 120, w: 176, count: '4 titles', dia: 258, glossAnchor: 'start', glossX: 354, gloss: 'one look: 4 → 2' },
    { y: 156, w: 88, count: '2 titles', dia: 214, glossAnchor: 'start', glossX: 266, gloss: 'one look: 2 → 1' },
    { y: 192, w: 44, count: '1 title', dia: 192, glossAnchor: 'start', glossX: 222, gloss: 'the fifth look examines the last title' },
  ]
  let ladder = ''
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i]
    const cy = r.y + 8
    ladder += `<rect x="170" y="${r.y}" width="${r.w}" height="16" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    ladder += `<text x="44" y="${r.y + 12}" text-anchor="start" font-size="12" fill="#64748b">look ${i + 1}</text>`
    ladder += `<text x="84" y="${r.y + 12}" text-anchor="start" font-size="12" fill="#1e293b">${r.count}</text>`
    ladder += `<path d="M ${r.dia} ${cy - 5} L ${r.dia + 5} ${cy} L ${r.dia} ${cy + 5} L ${r.dia - 5} ${cy} Z" fill="#d97706"/>`
    ladder += `<text x="${r.glossX}" y="${r.y + 12}" text-anchor="${r.glossAnchor}" font-size="12" fill="#64748b">${r.gloss}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 250" role="img" aria-label="The halving ladder on a 16-title shelf: five rows, one per look, the live range halving 16 to 8 to 4 to 2 to 1 — at most five looks; the note adds the 8-title ladder, at most four looks.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="470" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">The halving ladder — every look cuts the live range in half</text>
    ${ladder}
    <rect x="724" y="192" width="156" height="22" rx="11" fill="#059669"/>
    <text x="802" y="207" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">at most 5 looks</text>
    <text x="470" y="238" text-anchor="middle" font-size="12" fill="#64748b">on an 8-title shelf the same ladder reads 8 → 4 → 2 → 1 — at most 4 looks</text>
  </g>
</svg>`
}

export const blocks11c: Block[] = [
  {
    kind: 'heading',
    text: 'What an algorithm owes',
  },
  {
    kind: 'para',
    text: 'The ledger can now be closed in one sentence. It is the sentence this chapter exists to teach: an algorithm owes finite, definite, effective steps, a correct answer on every instance, and a defensible price. Every clause was paid somewhere on the shelf. Finiteness, definiteness and effectiveness were the tollgates both hunts cleared. The input was a wanted call number against 16 sorted titles. The output was a position or an honest absence. Correctness meant every instance, including the worst ones. And the price was 16 looks against 5, then 0.1 s against 1.30 ms, then 1,000 s against 190 ms. Three sections, three debts, one shelf.',
  },
  {
    kind: 'para',
    text: 'The debts are separate, and keeping them separate is the discipline. A procedure can be perfectly defined and still never halt. It can halt every time and still be wrong on the one instance nobody tried. It can be finite, definite, correct and effective — and still be a hundred times too expensive to run. Definition answers “what is it?”. Correctness answers “can I trust it?”. Price answers “can I afford it?”. No clause substitutes for another. The rest of the book takes the three clauses in strict order: trust first, then cost, then scale.',
  },
  {
    kind: 'para',
    text: 'The road map follows the debts. Lesson 1.2 teaches the correctness clause — induction, loop invariants, contradiction and counterexamples — with insertion sort walked key by key. Lessons 1.3 to 1.5 build the working craft: computational thinking, modelling from story to structure, and the expression layer of pseudocode, flowcharts and trace tables. Chapter 2 then turns this lesson’s hand counts into asymptotics. $n^2$ and $n \\lg n$ become $\\Theta(n^2)$ and $\\Theta(n \\lg n)$, and the two-laptop table becomes a theorem. Chapter 3 returns the halving hunt under its proper name, binary search. Chapter 4 runs the full sorting census. And further out, chapter 8’s greedy proofs, the Data Structures book and the theory of computation each cash a debt first named right here.',
  },
  {
    kind: 'para',
    text: 'What you should carry out of the lesson is small, sharp and permanent. The word algorithm is a contract with five clauses and a bill. The clauses are the five properties. The bill is a correctness claim over every instance, plus a step count you can defend. When you meet a procedure — yours or anyone’s — ask the six questions. Does it halt? Is every step precise? What goes in? What comes out? Can each step actually be carried out? How many steps does the worst case cost? A procedure that answers all six is an algorithm. One that answers five is a bug wearing a badge. One that answers the price question badly is not a typo but a technology decision — the kind this chapter has just priced.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The direct-answer marks',
    text: 'For the examinations, two censuses from this lesson are repeat marks with direct answers. The five-property census — finiteness, definiteness, input, output, effectiveness, in that order. And the correctness definition — halts with the correct output on every input instance. GATE CSE and UGC NET ask both outright. Cambridge 9618 asks them inside computational thinking and pseudocode questions. Learn the five in order. Keep the “every” inside correctness. And never write “correct” when you mean “it passed the tests I tried”.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'algorithm', def: 'A well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values, as output — a sequence of computational steps transforming the input into the output. In five-year-old words: a list of steps so clear that anyone can follow it, turning what you hand over into what you want back.' },
      { term: 'computational problem', def: 'A statement, in general terms, of the desired relationship between input and output. In five-year-old words: the standing request — what should come out for anything that goes in.' },
      { term: 'instance', def: 'One particular input, satisfying the problem’s constraints, for which a solution is to be computed. In five-year-old words: one real job that arrives under the standing request.' },
      { term: 'correct algorithm', def: 'An algorithm that halts with the correct output for every input instance. In five-year-old words: it answers every job right, and then stops.' },
      { term: 'incorrect algorithm', def: 'A procedure that may fail to halt, or may halt with a wrong answer — sometimes still useful when its error rate is controlled. In five-year-old words: on some jobs it runs forever, or it answers wrong.' },
      { term: 'finiteness', def: 'The property that the procedure terminates after finitely many steps. In five-year-old words: it must finish; it cannot run on forever.' },
      { term: 'definiteness', def: 'The property that each step is precisely defined. In five-year-old words: every step says exactly what to do; nobody guesses.' },
      { term: 'input', def: 'The zero or more values the procedure is given initially. In five-year-old words: what you hand it before it starts — maybe nothing at all.' },
      { term: 'output', def: 'The one or more values the procedure produces. In five-year-old words: the answer, or answers, it hands back.' },
      { term: 'effectiveness', def: 'The property that each step is basic enough to be carried out exactly, and in finite time. In five-year-old words: each step is small enough to really do.' },
      { term: 'efficiency as a technology', def: 'The argument that computing time and memory are bounded resources, so choosing methods wisely matters as much to system performance as choosing hardware. In five-year-old words: the smart way to do a job can beat a faster machine doing it the slow way.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Which statement comes closest to the working definition of an algorithm?',
        options: [
          'A well-defined computational procedure that transforms input values into output values through a sequence of computational steps.',
          'Any program written in a high-level language, whatever it computes.',
          'A machine that stores data and executes programs at high speed.',
          'A recipe whose steps may stay vague, as long as the answer is usually right.',
          'A mathematical formula that must be written in formal notation before it can run.',
        ],
        answer: 0,
        explain: 'Option A carries all three load-bearing phrases of the census definition: a well-defined computational procedure, input values becoming output values, and a sequence of computational steps. B fails because the definition is not tied to a programming language. An algorithm may be specified in English, as a program, or as a hardware design. And a program that never halts is not an algorithm at all. C fails because hardware is a medium that executes procedures — it is not a procedure itself. D fails two tollgates at once. Vague steps break definiteness. And “usually right” breaks the every-instance correctness census. E fails because no particular notation is required. A precise English description is a legitimate specification.',
      },
      {
        q: 'A clerk’s instruction reads: compare the two call numbers and write down the smaller. It is a step you can carry out exactly, in finite time. Which of the five properties does that doability describe?',
        options: ['Finiteness.', 'Definiteness.', 'Effectiveness.', 'Input.', 'Output.'],
        answer: 2,
        explain: 'Effectiveness is the doability tollgate: each step must be basic enough to be carried out exactly, and in finite time — option C. A is the whole-procedure property: the procedure terminates after finitely many steps. It is not a claim about any single step’s basicness. B is the precision property — each step precisely defined. This instruction also happens to satisfy B, but precision is not what the question prices. D names the zero or more values given initially. E names the one or more values produced. Both are boundary properties of the procedure, not properties of a step’s doability.',
      },
      {
        q: 'A second shelf holds 8 sorted titles. In the worst case, how many looks does the halving hunt need on it?',
        options: ['2 looks.', '8 looks.', '16 looks.', '5 looks.', '4 looks.'],
        answer: 4,
        explain: 'The halving ladder on 8 titles reads 8 → 4 → 2 → 1. Look 1 leaves 4 candidates. Look 2 leaves 2. Look 3 leaves 1. Look 4 examines that survivor — at most 4 looks, option E. B is the linear scan’s worst case on this same shelf, not the halving hunt’s. D is the halving worst case on the 16-title shelf. C is the linear worst case on the original 16-title shelf — the wrong hunt on the wrong shelf. A stops the ladder a rung early: after only 2 looks, 2 candidates can still remain, so the hunt is not yet guaranteed to be done.',
      },
      {
        q: 'The slow laptop runs 10⁸ steps per second. At n = 10,000 the quadratic method costs 100,000,000 steps. How long does that run last?',
        options: ['1.0 s.', '0.1 s.', '1.30 ms.', '10,000 s.', '190 ms.'],
        answer: 0,
        explain: 'Time is steps divided by rate. So 100,000,000 steps at 100,000,000 steps per second is 1.0 s — option A. B is the same step count on the fast laptop, which runs 10⁹ steps per second. C is what the n lg n method costs on this same slow laptop — 130,000 steps at 10⁸ per second. D is what the quadratic method’s trillion-step bill at n = 1,000,000 would cost on this laptop. E is what the n lg n method’s 19,000,000 steps cost on this laptop. Only A divides the given count by the given rate.',
      },
      {
        q: 'Suppose computers were infinitely fast and memory were free. What survives as a reason to study algorithms?',
        options: [
          'Nothing — with speed and memory free, any method would serve and the study would end.',
          'You would still want to demonstrate that your method terminates and returns the correct answer.',
          'Memory would still cost money, so space analysis alone would remain.',
          'Hardware design would become the only real algorithmic content left.',
          'Sorting would become instant, so the correctness census could be retired.',
        ],
        answer: 1,
        explain: 'The banked answer is the demonstration clause — option B. Even on infinitely fast machines you would still need algorithms. You would still want to show that your method terminates with the correct answer. A inverts the census. It is true that any correct method would do. But showing the method correct is exactly the algorithmist’s remaining job, so the study does not end. C contradicts the premise, which grants free memory. D overclaims: hardware design is one expression medium for algorithms, not the only surviving content. E fails twice. Infinite speed does not make wrong methods right. And even a genuinely instant method would still owe a correctness proof — the every-instance census never retires.',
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
            q: 'The wanted call number is not on our 16-title shelf at all — the slip names a book the library does not hold. Price the worst case of both hunts on this shelf. Then write the halving ladder that proves your count.',
            solution: [
              'Take the hardest case for the linear hunt: an absent title gives the clerk no reason to stop early. So the scan reads every spine it has.',
              'So, the linear worst case is $16$ looks — one per spine — and only then can the clerk report “not on this shelf”.',
              'Now, price the halving hunt: each look halves the live range — $16 \\to 8 \\to 4 \\to 2 \\to 1$ — and the fifth look examines the one surviving title. It finds the title is not the wanted one.',
              'Check the ladder rung by rung. After look 1 there are 8 candidates. After look 2 there are 4. After look 3 there are 2. After look 4 there is 1. And look 5 closes the case.',
              'Hence the worst-case census on this shelf reads 16 versus 5. The ladder — drawn below — is the proof that 5 always suffices.',
            ],
            answer: 'Linear: 16 looks; halving: 5 looks — the ladder 16 → 8 → 4 → 2 → 1.',
            figures: [
              {
                caption: 'The halving ladder on 16 titles: one row per look. The live range halves from 16 titles down to 1 across five looks. The note below gives the 8-title ladder, at most 4 looks.',
                svg: alg11HalvingLadderSvg(),
              },
            ],
          },
          {
            q: 'A second shelf holds 8 sorted titles. Price both hunts’ worst cases on it. Then set the two censuses side by side — the 16-title shelf and the 8-title shelf — and say what halving the shelf did to each hunt’s bill.',
            solution: [
              'Take the 8-title shelf in its worst case — the wanted title last, or absent — so the linear scan touches all $8$ spines.',
              'So, the linear worst case on the small shelf is $8$ looks, exactly as the big shelf’s answer was $16$.',
              'Now, halve: the ladder reads $8 \\to 4 \\to 2 \\to 1$ — look 1 leaves 4 candidates, look 2 leaves 2, look 3 leaves 1, and look 4 examines that survivor.',
              'Check both censuses together: the 16-title shelf reads 16 versus 5, and the 8-title shelf reads 8 versus 4.',
              'Hence halving the shelf halved the linear bill but cost the halving hunt only a single look. The two hunts grow at different rates — that is the whole direction of chapter 2.',
            ],
            answer: 'On 8 titles: linear 8 looks, halving 4. Censuses: 16 vs 5 on the full shelf, 8 vs 4 on the half-size shelf.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'At n = 10,000 the quadratic method costs 100,000,000 steps. The n lg n method costs 130,000 steps. The fast laptop runs 10⁹ steps per second; the slow laptop runs 10⁸. Compute the four run times these numbers pin down. Then name the pairing that should surprise nobody by now.',
            solution: [
              'Take the fast laptop with the quadratic method first: $100{,}000{,}000$ steps at $10^{9}$ steps per second is $100{,}000{,}000 / 10^{9} = 0.1$ s.',
              'So, the same method on the slow laptop costs ten times the time: the same $100{,}000{,}000$ steps at $10^{8}$ per second run for $1.0$ s.',
              'Now, price the better method on the slow laptop: $130{,}000$ steps at $10^{8}$ per second is $1.30$ ms — the pinned slow-machine figure.',
              'Check the fourth pairing with one division: $130{,}000$ steps on the fast laptop at $10^{9}$ per second is $0.13$ ms.',
              'Hence the four times are 0.1 s, 1.0 s, 1.30 ms and 0.13 ms. And the pairing that should surprise nobody: the ten-times-slower laptop, running the better method, finishes in 1.30 ms while the fast laptop needs 0.1 s on the quadratic one.',
            ],
            answer: 'fast + quadratic 0.1 s · slow + quadratic 1.0 s · slow + n lg n 1.30 ms · fast + n lg n 0.13 ms.',
          },
          {
            q: 'Three clerk procedures are proposed. (i) “Keep looking until you feel lucky.” (ii) “Check roughly whether the shelf is in order.” (iii) “Hold every call number on the floor in your head at once.” Name the property each fails. Then make the charge exact: say why the remaining properties are not the culprit.',
            solution: [
              'Take (i) first: “until you feel lucky” names no last step, so the hunt can run forever — it fails FINITENESS, the halts-after-finitely-many-steps tollgate.',
              'So, (ii) fails DEFINITENESS: “roughly” leaves the step undefined — two clerks following it faithfully could do different things, which precision forbids.',
              'Now, (iii) fails EFFECTIVENESS: holding an entire catalogue in working memory is not a basic step; it cannot be carried out exactly, and certainly not in finite time.',
              'Check the two remaining properties so the charge is exact. Each procedure still has its input (the shelf and the slip). Each would produce an output if it ever finished. So INPUT and OUTPUT are not the refusals here.',
              'Hence the gallery refuses (i) on finiteness, (ii) on definiteness and (iii) on effectiveness — three tollgates, three refusals, drawn below.',
            ],
            answer: '(i) fails finiteness; (ii) fails definiteness; (iii) fails effectiveness.',
            figures: [
              {
                caption: 'The refusal gallery: a loop that never ends fails finiteness. A step written in fog fails definiteness. An undoable step fails effectiveness.',
                svg: alg11PropertyGallerySvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'At n = 1,000,000 the quadratic method costs 1,000,000,000,000 steps. The n lg n method costs 19,000,000 steps. The fast laptop (10⁹ steps/s) runs the quadratic method; the slow laptop (10⁸ steps/s) runs the better one. Compute both finishing times. State the seventeen-minutes reading. Derive what the quadratic method would cost on the slow laptop. And explain the four-orders-of-magnitude claim.',
            solution: [
              'Take the fast laptop first: $1{,}000{,}000{,}000{,}000$ steps at $10^{9}$ per second is $1{,}000$ s — seventeen minutes of sorting.',
              'So, the slow laptop with the $n \\lg n$ method runs $19{,}000{,}000$ steps at $10^{8}$ per second: $190$ ms.',
              'Now, set the finishes side by side: $1{,}000$ s against $0.19$ s — the method beats the machine by four orders of magnitude, exactly the census line.',
              'Check the losing side on the slow laptop too: the same trillion steps at $10^{8}$ per second would run $10{,}000$ s. The wrong method is hopeless on either machine at this input size.',
              'Hence no ten-fold hardware upgrade rescues the quadratic method at $n = 1{,}000{,}000$: growth, not gigahertz, decides — which is the technology argument in one worked number.',
            ],
            answer: 'fast + quadratic 1,000 s (seventeen minutes); slow + n lg n 190 ms; quadratic on the slow laptop would be 10,000 s.',
          },
          {
            q: 'Define what it means for an algorithm to be correct. Then test the halving hunt’s claim on an unsorted 16-title shelf. There the wanted title stands at position 2, while the title at position 8 sorts before it. Trace the hunt. Report its verdict. And state exactly which condition the correctness claim must carry.',
            solution: [
              'Take the census definition: an algorithm is correct if, for every input instance, it halts with the correct output. The quantifier runs over all instances, not over the convenient ones.',
              'So, ask what the halving hunt assumes. The discard step only kills half the shelf legitimately when the titles stand in call-number order. Sortedness is part of the input contract.',
              'Now, trace the unsorted shelf: the live range is positions 1 to 16, so the first look opens position 8. The title there sorts before the wanted one. So the hunt keeps positions 9 to 16 and discards positions 1 to 8 — yet the wanted title stands at position 2, inside the discarded half.',
              'Check the verdict. Every later look examines only the right half, and the range empties. The hunt reports “not on this shelf” — a wrong answer on a shelf that holds the title.',
              'Hence the halving hunt’s correctness claim must read “for every SORTED shelf instance”. With the condition stated, the claim is honest. And the linear scan, which never needed order, stands as the contrast the census deserves.',
            ],
            answer: 'Correct means halting with the right output on every instance; the halving hunt is correct only under the sorted-input condition, and on this unsorted instance it reports a false absence.',
          },
        ],
      },
    ],
  },
]
