import type { Chapter } from '../../../types'

/**
 * Arithmetic and Number Systems — Chapter 1: The Natural Numbers as a System
 *
 * LESSONS WRITTEN: 1.1 The Architecture of Counting: Successors and Order
 *                  1.2 Induction: Proving for Every Number at Once
 *                  1.3 The Least-Number Principle and Recursion
 *                  (1.1 + 1.2: run 49; 1.3: run 50 — 2026-11-05)
 * CHAPTER COMPLETE: unit-1 completion review passed (run 50).
 *
 * References for this unit: Beck & Geoghegan, The Art of Proof (the
 * university number-systems bridge; reserved key run 48); Peano,
 * Arithmetices principia (1889) + Dedekind, Was sind und was sollen die
 * Zahlen? (1888) — web-checked 2026-11-05 (sanctioned fallback), new key
 * peano-1889-arithmetices; Maurolico (1575), De Morgan (1838) and Euler
 * (1772) history web-checked 2026-11-05, new key induction-name-history;
 * Cantor's Grundlagen (1883) well-ordering naming — new key
 * cantor-1883-grundlagen; Fibonacci's Liber Abaci (1202) rabbit ledger —
 * new key fibonacci-1202-liber-abaci; all web-checked 2026-11-05 —
 * see docs/project/SOURCE_LOG.md. Exposition original.
 *
 * Every number below was recomputed by scripts/verify-book2-ch01.ts
 * (sections A–K for 1.1, L–Z for 1.2, AA–AM for 1.3) BEFORE being
 * written — 228 checks, all passing at authoring time.
 */
export const chapter01: Chapter = {
  number: 1,
  slug: 'natural-numbers-as-a-system',
  title: 'The Natural Numbers as a System',
  summary:
    'Counting rebuilt from the successor idea: the number line as order, induction as the domino principle that proves statements about every natural number at once, and the least-number principle (well-ordering) as the engine behind every "take the smallest counterexample" argument — with the equivalence of the two principles proved and recursion defined.',
  status: 'complete',
  plannedLessons: [],
  lessons: [
    {
      id: 'ans-architecture-of-counting-successors-order',
      number: '1.1',
      title: 'The Architecture of Counting: Successors and Order',
      prerequisites: ['fm-numbers-digits-place-value', 'fm-comparing-ordering-numbers'],
      sources: ['beck-geoghegan-art-of-proof', 'peano-1889-arithmetices'],
      concepts: [
        'Counting as repeated succession',
        'The successor operation S(n)',
        'The Peano axioms',
        'Injectivity: no two numbers share a successor',
        'Order as run length',
        'Transitivity of <',
        'Why the numbers never repeat',
        'The count formula b − a − 1',
      ],
      objectives: [
        'State the successor picture of counting and the axioms that govern it, and say what each axiom prevents',
        'Say precisely what $a < b$ means in successor terms, and compare numbers by run length instead of vibes',
        'Prove that order is transitive by concatenating runs',
        'Prove that the chain 1, 2, 3, … never repeats a value and never ends',
      ],
      blocks: [
        {
          kind: 'para',
          text: 'Foundation Mathematics taught you to *operate*: how to add, how to compare by seats, how to run a divisibility test. The numbers themselves were the obedient staffage of those lessons — always there, never inspected. This book inspects them. We rebuild arithmetic from its load-bearing wall, and the wall turns out to be astonishingly thin: one operation, the "step to the next number", plus a handful of sentences about what that step may and may not do. Everything you have ever done with whole numbers — every sum, every comparison, every remainder — is a consequence of those sentences. You met the number line and the successor language informally in Foundation Mathematics Lesson 1.1, and the words successor and predecessor in Lesson 1.2; here we make them carry weight. The question that opens the book is the one every child asks and school quietly retires: when a list of numbers ends with "and so on", what exactly was promised?',
        },
        {
          kind: 'callout',
          tone: 'historical',
          title: 'The axiomatic moment: 1888–1889',
          text: 'The reconstruction of arithmetic from the successor idea was assembled in the 1860s–1880s. Hermann Grassmann showed first that the laws of arithmetic could be *derived*, not just assumed, from succession and induction. Richard Dedekind gave a full axiomatisation in his 1888 booklet *Was sind und was sollen die Zahlen?* ("What are numbers, and what should they be?"), and Giuseppe Peano published the streamlined Latin version in 1889 — *Arithmetices principia, nova methodo exposita* — whose five short sentences are the ones this chapter walks through. The axioms are usually credited jointly as the Dedekind–Peano axioms. Nothing about them is complicated; what was remarkable was the realisation that *so little* was needed.',
        },
        { kind: 'heading', text: 'The successor: one operation, all of counting' },
        {
          kind: 'para',
          text: 'Watch a child count honestly. They do not summon the number seven from a warehouse of concepts; they say "one" and then keep taking a step — "two" is where "one" goes next, "three" is where "two" goes next. The entire infinite list is generated by a single move, repeated. That move has a name.',
        },
        {
          kind: 'callout',
          tone: 'definition',
          title: 'Successor',
          text: 'The **successor** of a natural number $n$ is said to be the natural number that comes *immediately after* $n$ — the number you reach by one full step of counting, with no number squeezed in between. It is written $S(n)$. Thus, $S(1) = 2$, $S(2) = 3$, $S(99) = 100$, and every natural number is somebody\u2019s successor except the first one. In the fluent notation of Foundation Mathematics we may write $S(n) = n + 1$ — but read that as borrowed shorthand: addition itself will be *defined* from succession in Lesson 1.3, so nothing here may lean on it.',
        },
        {
          kind: 'para',
          text: 'One honest notational warning before the machinery starts. Writing $n + 1$ for "the next number" feels innocent because you have added for years. But this book is rebuilding the ground floor, and addition cannot be an ingredient in its own foundation. So we keep the symbol $S(n)$ on the axiomatic pages and treat $n + 1$ strictly as a *translation convenience* for readers who already own Foundation Mathematics. For example, watch the system generate its whole population from the first number:',
        },
        {
          kind: 'list',
          marker: 'roman',
          items: [
            'start: the number $1$ — no earlier number exists to reach it from;',
            'one application: $S(1)$ — the number immediately after 1, named "two" in the daily language;',
            'repeat: $S(S(1))$, then $S(S(S(1)))$, and so on — each application pins down exactly one new number;',
            'a numeral like $4725$ — the very numeral dissected seat by seat in Foundation Mathematics Lesson 1.1 — is in this light just the *name* of the number reached by applying $S$ to $1$ exactly $4724$ times. Positional notation is a compression scheme for describing runs of succession.',
          ],
        },
        { kind: 'heading', text: 'The axioms: five sentences that hold everything' },
        {
          kind: 'para',
          text: 'What stops the step from misbehaving? Nothing in the phrase "the next number" *forces* a next number to exist, or forbids two different numbers from sharing one, or prevents the chain from quietly curving back on itself like a snake eating its tail. Those possibilities must be ruled out — or in — explicitly. The five sentences that do the ruling are the **Peano axioms**, and each one is there because a specific, imaginable failure would occur without it.',
        },
        {
          kind: 'list',
          marker: 'roman',
          items: [
            '$1$ is a natural number — the chain has a first link; counting has a place to start.',
            'Every natural number $n$ has a successor $S(n)$, and $S(n)$ is again a natural number — no step dead-ends; the chain has no last link.',
            'Different numbers have different successors: if $S(a) = S(b)$, then $a = b$ — no two numbers merge into the same next; the chain never forks.',
            '$1$ is the successor of no natural number — the chain has no earlier entry point; it is not a circle.',
            'Induction: any property that holds for $1$, and holds for $S(n)$ whenever it holds for $n$, holds for *every* natural number — tipping the first domino, plus every domino tipping the next, covers the whole chain. (This is the engine of Lesson 1.2; named here so the list is complete.)',
          ],
        },
        {
          kind: 'table',
          caption: 'The axioms and their day jobs — what each forbids, and what would break without it',
          head: ['Axiom', 'Says', 'Failure it forbids', 'If it were dropped'],
          rows: [
            ['(i)', '$1$ is a natural number', 'a chain with no first link', 'counting never starts; nothing is defined'],
            ['(ii)', 'every $n$ has a successor $S(n)$', 'a dead-ending chain', 'a "largest number" could exist; sums could overflow the world'],
            ['(iii)', '$S(a) = S(b) \\Rightarrow a = b$', 'two numbers merging into one next', 'the chain forks; "the next number" becomes ambiguous'],
            ['(iv)', '$1$ is nobody\u2019s successor', 'the chain closing into a circle', 'counting loops like a clock: "13" is 1 again, "how many" stops growing'],
            ['(v)', 'induction', 'infinitely many facts forever unprovable', 'no statement about *all* numbers could ever be certified (Lesson 1.2)'],
          ],
        },
        {
          kind: 'para',
          text: 'Axioms (i)–(iv) already decide the *shape* of the system: every natural number is either $1$ or the successor of exactly one earlier number — there is no third kind, no number floating in from nowhere. Together they say the number line is a one-way street: a first address, unlimited forward travel, no forks, no roundabouts. Axiom (v) is different in kind — it is a *licence to prove*, and it gets its own lesson.',
        },
        {
          kind: 'callout',
          tone: 'insight',
          title: 'A fork in the axioms: some rebuilds start the chain at 0',
          text: 'Nothing in the five sentences is sacred to the numeral $1$. A common modern rebuild starts the same chain at $0$: the first number is $0$, every number has a successor, successors never merge, $0$ is nobody\u2019s successor, and induction closes the list. Read it against the list above — it is the same architecture with the first link renamed, which is why both are fairly called the Peano axioms. The re-indexing is bookkeeping, not doctrine: the 0-start convention lets the chain serve as the whole numbers from the outset, while a counting-first treatment like ours keeps $1$ as the ground floor and lets $0$ enter later in its two working clothes — placeholder digit (Foundation Mathematics) and first integer (chapter 6). When you meet a text that counts $0, 1, 2, \\dots$, nothing has gone wrong; one link has simply been relabelled.',
        },
        {
          kind: 'terms',
          items: [
            {
              term: 'Natural numbers (ℕ)',
              def: 'The counting system $1, 2, 3, \\dots$ generated from $1$ by repeated succession. In this book $0$ is not a natural number; it joins later, as a placeholder (Foundation Mathematics, zero as a load-bearing digit) and as the first of the integers built in chapter 6.',
            },
            {
              term: 'Successor',
              def: 'The number immediately after $n$, written $S(n)$ — one full counting step, nothing in between. The everyday notation $n + 1$ is borrowed shorthand until addition is defined by recursion in Lesson 1.3.',
            },
            {
              term: 'Predecessor',
              def: 'One full step back from $n$: the number whose successor is $n$. Axiom (iii) makes such a number unique when it exists — successors never merge, so the step back cannot land two ways — and axiom (iv) marks the one exception: $1$ is nobody\u2019s successor, so $1$ has no predecessor. Every other natural number has exactly one (Exercise L1 works the instance of $1000$).',
            },
            {
              term: 'Peano axioms',
              def: 'The five governing sentences of the natural numbers (Dedekind 1888, Peano 1889): a first number $1$; every number has a successor; successors never merge; $1$ is nobody\u2019s successor; induction.',
            },
            {
              term: 'Injective (one-to-one)',
              def: 'Said of a step that never merges two origins: $S(a) = S(b)$ forces $a = b$. Axiom (iii) is the statement that succession is injective — the chain never forks.',
            },
            {
              term: 'Run',
              def: 'A chain of successor steps from one number to another. The **run length** from $a$ to $b$ is the number of steps; in Foundation Mathematics notation it is $b - a$ (with $\\text{run}(a \\to a) = 0$).',
            },
            {
              term: 'Less than',
              def: '$a < b$ — $b$ can be reached from $a$ by one or more successor steps — a run of length at least $1$. Formal statement in the Definition box below.',
            },
            {
              term: 'Trichotomy',
              def: 'For any two natural numbers $a$ and $b$, exactly one of the three verdicts holds: $a < b$, or $a = b$, or $b < a$. No ties, no double verdicts.',
            },
            {
              term: 'Axiom',
              def: 'A sentence accepted without proof as a starting point, chosen because everything else follows from it. The Peano axioms are chosen so that the whole of arithmetic can be *derived*, not memorised.',
            },
          ],
        },
        { kind: 'heading', text: 'Order is built in: from "next" to "less than"' },
        {
          kind: 'para',
          text: 'Foundation Mathematics compared numbers by their seats — leftmost differing digit decides, with the domination bound as the engine. That was a *numeral* rule, a fact about written names. The deeper question is what "less than" means for the *numbers themselves*. The successor picture answers in one breath: to travel from $a$ to $b$ you take steps, and the two possible outcomes — you arrive after some steps, or you never will — are exactly the two orders. Compare this with the seat rule of Foundation Mathematics Lesson 1.2: same verdicts, different foundations — one reads the written name, the other walks the line itself.',
        },
        {
          kind: 'callout',
          tone: 'definition',
          title: 'Less than',
          text: 'A natural number $a$ is said to be **less than** a natural number $b$ — written $a < b$ — when $b$ can be obtained from $a$ by applying the successor a finite number of times *at least once*. The number of applications is the **run length** from $a$ to $b$. Thus, $a < b \\Leftrightarrow \\text{run}(a \\to b) \\ge 1$, and $a \\le b$ allows the zero-step run too. In the borrowed notation of Foundation Mathematics, $\\text{run}(a \\to b) = b - a$, which is why distance on the number line you drew in Foundation Mathematics Lesson 1.1 is literally a count of successor steps.',
        },
        {
          kind: 'para',
          text: 'The definition is worth a slow reading, because it does real work. "Immediately after" was already load-bearing in the successor itself; "less than" now inherits it: $3 < 7$ because starting at 3 and taking steps — $4, 5, 6, 7$ — you arrive after $4$ of them, and $4 \\ge 1$. Equality is the zero-step run: $\\text{run}(8 \\to 8) = 0$. And "how far apart" stops being a separate concept: the gap between $8$ and $11$ *is* the run of $3$ steps. Order, distance and counting are one idea wearing three hats.',
        },
        {
          kind: 'example',
          title: 'Reading order and distance as runs',
          steps: [
            'Take $8$ and $11$. Walk the successors: $9, 10, 11$ — a run of $3$ steps, so $8 < 11$, and the *distance* between them is $3$ at the same time.',
            'Take $8$ and $8$. The run needs $0$ steps: neither number is less than the other — they are the same number.',
            'Now count what lives *strictly between* $8$ and $21$: the numbers $9$ through $20$. Listing them is $12$ numbers; the run from $8$ to $21$ has $21 - 8 = 13$ steps and touches the $14$ numbers from $8$ through $21$ — and the two endpoint numbers are exactly what "strictly between" removes: $14 - 2 = 12$.',
            'Hence the counting formula you will use for life: the natural numbers strictly between $a$ and $b$ number $b - a - 1$ whenever $a < b$.',
            'Check the shape of it: between $8$ and $9$ the formula gives $9 - 8 - 1 = 0$ — neighbours touch, nothing fits between them. That fact gets its full proof in Lesson 1.2; today the formula and the walk agree.',
          ],
        },
        {
          kind: 'para',
          text: 'Comparisons chain, and the reason is now visible rather than remembered. If $2 < 5$ and $5 < 9$, the run $2 \\to 5$ has $3$ steps and the run $5 \\to 9$ has $4$; walking straight through takes $3 + 4 = 7$ steps and lands on $9$, so $2 < 9$. The next derivation writes that concatenation argument carefully, because it is the first *proof* of the book and its pattern — do the small thing, then let repetition do the rest — is the pattern of the whole subject.',
        },
        {
          kind: 'derivation',
          title: 'Transitivity of order: runs concatenate',
          statement:
            'Claim: for natural numbers $a, b, c$, if $a < b$ and $b < c$ then $a < c$. The proof needs only what a run *is* — following $S$ a certain number of times — and the observation that two journeys in sequence are one journey of the combined length.',
          steps: [
            {
              label: 'Name the two runs',
              formula: 'b = S^{k}(a) \\quad (k \\ge 1), \\qquad c = S^{m}(b) \\quad (m \\ge 1)',
              explanation:
                'The definition of < supplies these two runs: $b$ is $k$ steps from $a$, $c$ is $m$ steps from $b$, both counts at least one. $S^k(a)$ means "$k$ applications of $S$, starting from $a$" — a notation, not yet a formula.',
            },
            {
              label: 'Splice them into one walk',
              formula: 'c = S^{m}(S^{k}(a)) = S^{k+m}(a)',
              explanation:
                'Walking $k$ steps from $a$ to $b$ and then $m$ more from $b$ lands on the same number as walking $k + m$ steps directly from $a$ — for a concrete $k$ and $m$ this is just re-grouping a finite list of steps: $(1+2)+3$ steps is $1+2+3$ steps.',
            },
            {
              label: 'Read off the run length',
              formula: '\\text{run}(a \\to c) = k + m \\ge 1 + 1 = 2 \\ge 1',
              explanation:
                'The concatenated run is non-empty — indeed at least $2$ — so the definition of $<$ applies: $a < c$.',
            },
          ],
          result:
            '$a < b$ and $b < c$ always force $a < c$: order transmits along the line. In the instance above, $3 + 4 = 7$ steps from $2$ lands on $9$.',
        },
        {
          kind: 'para',
          text: 'From the same run vocabulary, the everyday properties of $<$ fall out — with one honest promissory note attached:',
        },
        {
          kind: 'list',
          marker: 'disc',
          items: [
            '**Trichotomy** — for any $a$ and $b$, exactly one of $a < b$, $a = b$, $b < a$ holds: walks either reach $b$ ($\\text{run} \\ge 1$), or need zero steps ($a = b$), or go backwards (so the walk the *other* way succeeds). The "never reach" alternative is what the no-loop fact of Lesson 1.2 will close off rigorously.',
            '**Transitivity** — $a < b < c$ gives $a < c$: proved above, by run concatenation.',
            '**Neighbours touch** — no natural number lies strictly between $n$ and $S(n)$: a run of length strictly between $0$ and $1$ would have to exist, and run lengths are whole numbers of steps. The airtight proof waits for Lesson 1.2\u2019s engine (the no-return lemma).',
            '**Succession preserves order** — if $a < b$ then $S(a) < S(b)$: shift both ends of the walk one step right and the same $k$ steps remain to walk (this is Exercise L5, where you write it out).',
          ],
        },
        { kind: 'heading', text: 'Why the numbers never run out' },
        {
          kind: 'para',
          text: '"And so on" now has content, but a suspicious reader should still ask: could the chain, for all its forward motion, revisit a number it has already been? If it did, counting would be a wheel — long, but not endless — and "how many" would quietly stop meaning anything. That this cannot happen is not an extra axiom; it is a *theorem*, and the proof is short enough to keep in your head for life.',
        },
        {
          kind: 'derivation',
          title: 'The chain 1, 2, 3, … never repeats',
          statement:
            'Claim: the numbers $1,\\; S(1),\\; S(S(1)),\\; \\dots$ — the chain generated from $1$ — are pairwise distinct. Only axioms (iii) and (iv) are used: no merging, and $1$ is nobody\u2019s successor.',
          steps: [
            {
              label: 'Suppose, for contradiction, that the chain revisits',
              formula: 'S^{j}(1) = S^{i}(1) \\quad \\text{with } i < j',
              explanation:
                'If no revisit ever happened we are done, so assume two members of the chain coincide — the $i$-th and the $j$-th, with $i$ strictly smaller. Concretely: could $S^3(1) = 4$ equal $S^7(1) = 8$? The argument says no such coincidence is possible at *any* depth.',
            },
            {
              label: 'Strip the shared successors, one at a time',
              formula: 'S(S^{j-1}(1)) = S(S^{i-1}(1)) \\;\\Rightarrow\\; S^{j-1}(1) = S^{i-1}(1) \\;\\Rightarrow\\; \\dots \\;\\Rightarrow\\; S^{\\,j-i}(1) = 1',
              explanation:
                'Axiom (iii) — injectivity — lets us cancel one $S$ from the front of each side: equal successors came from equal predecessors. Cancel $i$ times in all (a finite piece of bookkeeping) and the equality shrinks to: the $(j-i)$-th member of the chain equals $1$ itself, where $j - i \\ge 1$.',
            },
            {
              label: 'Contradict axiom (iv)',
              formula: 'S^{\\,j-i}(1) = S\\bigl(S^{\\,j-i-1}(1)\\bigr) \\;\\text{ is a successor,}\\quad \\text{but } 1 \\text{ is nobody\u2019s successor}',
              explanation:
                'The left side, being $S$ applied to something, is a successor of some number. Axiom (iv) says $1$ is not. A number would have to be both — impossible.',
            },
            {
              label: 'Conclude',
              formula: '\\therefore\\; S^{j}(1) \\ne S^{i}(1) \\text{ whenever } i < j',
              explanation:
                'The assumed coincidence is impossible, so every member of the chain is new. In the concrete instance: $S^3(1) = 4$ and $S^7(1) = 8$ never meet, and neither does any other pair.',
            },
          ],
          result:
            'The chain from $1$ never repeats: every step of counting arrives somewhere genuinely new. Infinitude is not an article of faith — it is the shadow cast by two short axioms.',
        },
        {
          kind: 'para',
          text: 'Two corollaries come free. First, there is **no largest natural number**: given any member of the chain, its successor is a further, distinct member. Second, counting can never "wrap around": a finite system like a clock face, where twelve is followed by one, is not a simplified number line but a *different structure* that violates axiom (iv) — on a clock, $1$ *is* a successor (of $12$), and the price is that counting stops growing: "13 o\u2019clock" is just 1 again. Exercise L3-2 walks through that failure, because seeing an axiom die is the fastest way to respect it.',
        },
        {
          kind: 'figure',
          caption:
            'The successor architecture. Each arrow applies S once — one full counting step, no forks, no returns. The number 1 has arrows leaving but none entering: it is nobody\u2019s successor (axiom iv). The bracket reads order off the picture: reaching 5 from 2 takes a run of 3 steps, so 2 < 5, and the run length is simultaneously the distance between them. The traffic is strictly one-way: following S always moves right and never revisits a number — the theorem proved above.',
          svg: `<svg viewBox="0 0 760 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Successor chain from 1 to 7 with arrows, a run bracket from 2 to 5, and one-way annotations">
  <defs>
    <marker id="succ-arrow" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto">
      <path d="M0,0 L7,3.5 L0,7 Z" fill="currentColor"/>
    </marker>
  </defs>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="38" font-size="13" fill="currentColor" opacity="0.8" text-anchor="middle">each arrow applies S once — the whole system is one step, repeated</text>
  <!-- nodes 1..7 -->
  <g stroke="currentColor" stroke-width="1.5" fill="none">
    ${Array.from({ length: 7 }, (_, i) => `<circle cx="${80 + i * 92}" cy="80" r="17"/>`).join('\n    ')}
  </g>
  <g font-size="13" fill="currentColor" text-anchor="middle" font-weight="700">
    ${Array.from({ length: 7 }, (_, i) => `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${80 + i * 92}" y="84.5">${i + 1}</text>`).join('\n    ')}
  </g>
  <!-- arrows between consecutive nodes, trimmed 19 px inside the rims -->
  <g stroke="currentColor" stroke-width="1.5">
    ${Array.from({ length: 6 }, (_, i) => `<line x1="${80 + i * 92 + 19}" y1="80" x2="${80 + (i + 1) * 92 - 21}" y2="80" marker-end="url(#succ-arrow)"/>`).join('\n    ')}
  </g>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="126" y="66" font-size="12" fill="currentColor" text-anchor="middle" font-style="italic">S</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="690" y="84" font-size="18" fill="currentColor" text-anchor="middle">…</text>
  <!-- axiom (iv) annotation under node 1 -->
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="80" y="118" font-size="11.5" fill="#ea580c" text-anchor="middle">1 is nobody’s successor</text>
  <!-- run bracket from node 2 to node 5 -->
  <g stroke="#ea580c" stroke-width="1.5" fill="none">
    <line x1="189" y1="150" x2="431" y2="150"/>
    <line x1="189" y1="144" x2="189" y2="156"/>
    <line x1="431" y1="144" x2="431" y2="156"/>
  </g>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="310" y="172" font-size="12" fill="#ea580c" text-anchor="middle">the run from 2 to 5 is 3 steps ⇒ 2 &lt; 5 (and the distance is 3)</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="205" font-size="12" fill="currentColor" opacity="0.8" text-anchor="middle">one-way traffic: S always moves right — following it never returns to a number already visited</text>
</svg>`,
        },
        {
          kind: 'para',
          text: 'Counting is something the body already knows how to do. The staircase below is the successor chain drawn at walking scale: every identical step is one application of $S$, the single banister admits no forks (axiom iii), the ascent admits no coming back down (the one-way traffic proved above), and the flight runs past the top of the frame because axiom (ii) never runs out of nexts. Comparing two landings on those stairs means counting the steps between them — the run-length definition of $<$, with the distance read off the same picture — and the climb has no top step, which is the no-largest-number corollary drawn as architecture.',
        },
        {
          kind: 'image',
          src: '/figures/arithmetic-and-number-systems/ans-1-1-successor-staircase.webp',
          alt: 'A flat vector textbook illustration on cream: a tall staircase of identical warm-amber steps rising from the lower left toward the upper right and continuing past the top edge of the frame, a small child in a teal shirt climbing mid-step with one hand on a slim orange banister, a soft teal ribbon arrow sweeping upward along the stairs, and a pale amber sun disc low on the right.',
          caption:
            'The successor staircase. One identical step at a time, one banister, one direction, no top: the picture carries the whole architecture — S applied once per step, injectivity as the single path, one-way traffic as the climb, axiom (ii) as the flight continuing past the frame. No numerals are drawn: comparing two landings here is counting the steps between them, exactly the run-length law the axioms above pin down.',
        },
        {
          kind: 'callout',
          tone: 'warn',
          title: 'Three traps on the axiomatic ground floor',
          text: 'One: writing $S(n) = n + 1$ and then *reasoning with addition* — say, splitting $n+1$ as if it were a sum already defined. Inside this chapter the plus sign is a courtesy translation only; every legitimate inference must be traceable to $S$ and the axioms, and Lesson 1.3 will earn the plus sign back properly. Two: "the axioms are obvious, so this is ceremony." They are obvious *for the line you have drawn in your head since childhood* — but the clock face is a line-in-the-head too, and it violates axiom (iv) and thereby counting itself. The axioms are diagnostic instruments, and their value shows when something fails them. Three: confusing "1 is not a successor" with "1 has no successor." Axiom (iv) says nothing enters $1$; axiom (ii) guarantees something leaves it. The first link is fixed; the chain still grows.',
        },
        {
          kind: 'callout',
          tone: 'insight',
          title: 'Why this architecture pays rent later',
          text: 'The successor picture is not a museum piece — it is the reference frame every later chapter measures against. Chapter 2\u2019s division algorithm (the theorem inside every long division you have ever run) is proved from the least-number principle, which is induction\u2019s twin — Lesson 1.3. Chapter 5\u2019s congruences are exactly what the clock does *right*: successor-walking that wraps at a chosen modulus. And the great extension ladder of chapters 6–8 — ℤ to repair subtraction, ℚ to repair division, ℝ to repair the gaps — each rung is built by the same technique this chapter is demonstrating on the ground floor: say precisely what the system must do, and build the smallest structure that does it. Even positional naming returns: a numeral, you now know, is a compressed report of a run of successions (the $4725$ of item (iv) above and of Foundation Mathematics Lesson 1.1 are the same fact in two dialects).',
        },
        { kind: 'heading', text: 'Check yourself' },
        {
          kind: 'quiz',
          items: [
            {
              q: 'Which Peano axiom single-handedly forbids the number line from closing into a circle, clock-style?',
              options: [
                'Every natural number has a successor',
                'Successors never merge — $S(a) = S(b)$ forces $a = b$',
                '$1$ is the successor of no natural number',
                'Induction',
              ],
              answer: 2,
              explain:
                'A circle violates "1 is nobody\u2019s successor": on a clock face, 1 *is* the successor of 12, so the chain loops and counting stops growing (Exercise L3-2 works the failure out). Option (a) is actually *satisfied* by the clock — every clock number has a successor — which shows an axiom can hold while the system still fails: it is the *combination* that pins the line down. Option (b) fails only when the circle is degenerate; option (d) governs provability, not shape.',
            },
            {
              q: 'In the successor picture, how many successor steps take you from $1$ to $4725$?',
              options: ['$4724$', '$4725$', '$4726$', 'It cannot be said without counting one by one'],
              answer: 0,
              explain:
                'The run from $1$ to $b$ has $b - 1$ steps: $4725 - 1 = 4724$. Off-by-one guard: the *number* of numbers from $1$ to $4725$ inclusive is $4725$, but the number of *steps* is one fewer — you do not need a step to depart from where you already stand. Option (d) is the pre-theoretic reflex this lesson exists to retire: run length is a defined quantity, computed, not enumerated.',
            },
            {
              q: 'If $S(a) = S(b)$, what follows — and from which axiom?',
              options: [
                '$a = b$, by injectivity: different numbers never share a successor',
                '$a = b + 1$, by the order of counting',
                'Nothing — successors may legitimately collide',
                '$a < b$, by the definition of order',
              ],
              answer: 0,
              explain:
                'Axiom (iii) says the successor map is one-to-one: equal successors have equal predecessors. Option (b) is a bestiary of the exact confusion this chapter bans — using addition (and a claim about it!) inside the foundation. Option (c) describes a forked chain, in which "the next number" would be ambiguous and numerals could not name one thing. Option (d) has nothing to do with the hypothesis.',
            },
            {
              q: 'How many natural numbers lie strictly between $12$ and $20$?',
              options: ['$6$', '$7$', '$8$', '$19$'],
              answer: 1,
              explain:
                'The count is $b - a - 1 = 20 - 12 - 1 = 7$: the numbers $13, 14, 15, 16, 17, 18, 19$. Choosing $8$ forgets that "strictly between" excludes *both* endpoints (subtract 2 from the inclusive count of $9$ numbers, not 1); choosing $6$ subtracts 3; choosing $19$ counts the endpoint. The formula earns its keep precisely when the listing gets too long to eyeball.',
            },
            {
              q: 'In the successor architecture, $a < b$ means:',
              options: [
                '$b$ has more digits than $a$',
                '$b$ is reachable from $a$ by one or more successor steps',
                '$S(a) = b$, always',
                'Some seat of $b$ carries a larger digit than the matching seat of $a$',
              ],
              answer: 1,
              explain:
                'That is the definition: a non-empty run from $a$ to $b$. Options (a) and (d) describe properties of *numerals* — useful shortcuts (Foundation Mathematics proved them safe), but they are theorems about written names, not the meaning of order; and they fail outright outside the numerals, e.g. comparing via runs works for quantities no one has written down. Option (c) claims the run has exactly one step — that is "b is the successor of a", a much stronger statement: $3 < 5$ though $S(3) = 4$.',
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
                  q: 'Compute $S(1997)$, and state the length of the run from $1$ to your answer.',
                  solution: [
                    'Take the definition literally: $S(1997)$ is the number immediately after $1997$.',
                    'So $S(1997) = 1998$.',
                    'Now, the run from $1$ to $1998$ has $1998 - 1 = 1997$ steps.',
                    'Hence $S(1997) = 1998$, reached from $1$ by a run of $1997$ steps — notice the two numbers in the answer differ by exactly one: the successor *is* one more step.',
                  ],
                  answer: 'S(1997) = 1998; the run from 1 to it has 1997 steps',
                  figures: [
                    {
                      caption:
                        'The census, drawn: the chain from 1 runs to 1997 (the question\u2019s number), one amber S step lands on 1998, and the green bracket reads the whole walk — the run from 1 to 1998 is 1998 − 1 = 1997 steps. The two answers differ by exactly one: the successor IS one more step than the run count.',
                      svg: `<svg viewBox="0 0 760 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Compressed successor chain from 1 through 1997 to 1998, an amber S arrow on the final step, and a green run bracket under the whole chain labelled 1997 steps">
  <defs>
    <marker id="s1-amber" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#f59e0b"/></marker>
  </defs>
  ${(() => {
    const Y = 100, R = 17, x1 = 70, x1997 = 520, x1998 = 660;
    let out = '';
    out += `<line x1="${x1 + R + 2}" y1="${Y}" x2="${x1997 - R - 4}" y2="${Y}" stroke="currentColor" stroke-width="1.1" opacity="0.55" stroke-dasharray="5 5"/>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(x1 + x1997) / 2}" y="${Y + 5}" font-size="15" fill="currentColor" text-anchor="middle" opacity="0.8">…</text>`;
    for (const [px, lab, fs] of [[x1, '1', 13], [x1997, '1997', 12], [x1998, '1998', 12]] as const) {
      out += `<circle cx="${px}" cy="${Y}" r="${R}" fill="#fffdf5" stroke="currentColor" stroke-width="1.5"/>`;
      out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${px}" y="${Y + 4.5}" font-size="${fs}" font-weight="700" fill="currentColor" text-anchor="middle">${lab}</text>`;
    }
    out += `<path d="M ${x1997},${Y - R - 4} Q ${(x1997 + x1998) / 2},${Y - 56} ${x1998},${Y - R - 4}" fill="none" stroke="#f59e0b" stroke-width="2" marker-end="url(#s1-amber)"/>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(x1997 + x1998) / 2}" y="${Y - 52}" font-size="12" font-weight="700" fill="#b45309" text-anchor="middle">S once: the answer is 1998</text>`;
    const yB = Y + 58;
    out += `<g stroke="#16a34a" stroke-width="1.8"><line x1="${x1}" y1="${yB}" x2="${x1998}" y2="${yB}"/><line x1="${x1}" y1="${yB - 6}" x2="${x1}" y2="${yB + 6}"/><line x1="${x1998}" y1="${yB - 6}" x2="${x1998}" y2="${yB + 6}"/></g>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(x1 + x1998) / 2}" y="${yB + 24}" font-size="12.5" font-weight="700" fill="#166534" text-anchor="middle">run from 1 to 1998: 1997 steps — 1998 − 1 ✓</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="212" font-size="11.5" fill="currentColor" opacity="0.78" text-anchor="middle">the run count and the successor differ by exactly one — the successor is one more step</text>`;
    return out;
  })()}
</svg>`,
                    },
                  ],
                },
                {
                  q: 'Is $4 < 11$ in the successor sense? State the run length, and use it also as the distance.',
                  solution: [
                    'Walk from $4$: the successors come as $5, 6, 7, 8, 9, 10, 11$.',
                    'The run has $11 - 4 = 7$ steps, and $7 \\ge 1$, so yes: $4 < 11$.',
                    'The same $7$ is the distance between the numbers on the line — one walk, two readings.',
                    'Hence $4 < 11$, run length $7$; distance $7$.',
                  ],
                  answer: 'Yes — a run of 7 steps, which is also the distance',
                },
                {
                  q: 'Which Peano axiom guarantees that counting never halts — that there is no largest natural number?',
                  solution: [
                    'Axiom (ii): every natural number $n$ has a successor $S(n)$, again a natural number.',
                    'So from any candidate "largest" number, one more step produces a bigger one — the halt cannot happen.',
                    'Combined with exercise L6 (no repeats), this gives unboundedness: the chain grows forever without circles.',
                    'Hence axiom (ii), the no-dead-end axiom.',
                  ],
                  answer: 'Axiom (ii): every n has a successor S(n)',
                },
                {
                  q: 'State the predecessor of $1000$. Then explain why a natural number\u2019s predecessor — when it exists — is unique, and why $1$ is the only natural number with no predecessor.',
                  solution: [
                    'The predecessor of a number is one full step back: the number whose successor it is. So the predecessor of $1000$ is $999$ — applying $S$ to $999$ lands on $1000$.',
                    'Uniqueness is axiom (iii) at work: if $S(a) = 1000$ and $S(b) = 1000$, then $S(a) = S(b)$, so $a = b$. Successors never merge, so the step back cannot land two ways.',
                    'Existence is the shape fact established right after the axiom table: every natural number is either $1$ or the successor of exactly one earlier number. Since $999 \\ne 1$, it is somebody\u2019s successor — a predecessor exists.',
                    'And $1$ itself is the lone exception, by axiom (iv): $1$ is nobody\u2019s successor, so the step back from $1$ has no landing place.',
                    'Hence the predecessor of $1000$ is $999$ — and the full picture: every natural number except $1$ has exactly one predecessor, uniqueness from axiom (iii), the single exception from axiom (iv).',
                  ],
                  answer: '999 — predecessors are unique by axiom (iii); 1 is the only exception, by axiom (iv)',
                  figures: [
                    {
                      caption:
                        'The predecessor map, drawn: S(999) = 1000 lands the one legal arrow (left); the ghost arrow from a would-be second predecessor is crossed out — axiom (iii) forces it to be 999 itself (centre); and 1 keeps its empty left side, the step back having no landing place, exactly what axiom (iv) says (right).',
                      svg: `<svg viewBox="0 0 760 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three predecessor facts: an amber arrow from 999 to 1000, a ghost dashed arrow from a would-be second predecessor to 1000 crossed out in red, and the number 1 with no incoming arrow and a red cross on its empty left side">
  <defs>
    <marker id="s2-amber" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#f59e0b"/></marker>
    <marker id="s2-red" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#dc2626"/></marker>
  </defs>
  ${(() => {
    const Y = 108, R = 17;
    let out = '';
    // centre cluster: 999 -> 1000, the one legal predecessor
    const x999 = 250, x1000 = 470;
    out += `<line x1="${x999 + R + 2}" y1="${Y}" x2="${x1000 - R - 6}" y2="${Y}" stroke="#f59e0b" stroke-width="2" marker-end="url(#s2-amber)"/>`;
    out += `<circle cx="${x999}" cy="${Y}" r="${R}" fill="#fffdf5" stroke="currentColor" stroke-width="1.5"/>`;
    out += `<circle cx="${x1000}" cy="${Y}" r="${R}" fill="#fffdf5" stroke="currentColor" stroke-width="1.5"/>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x999}" y="${Y + 4.5}" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">999</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x1000}" y="${Y + 4.5}" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">1000</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="340" y="78" font-size="12" font-weight="700" fill="#b45309" text-anchor="middle">S — the legal predecessor</text>`;
    // ghost second arrow, crossed out (axiom iii)
    const gx = 250, gy = 44;
    out += `<circle cx="${gx}" cy="${gy}" r="14" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4"/>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${gx}" y="${gy + 4}" font-size="11" font-style="italic" fill="currentColor" text-anchor="middle">b?</text>`;
    out += `<path d="M ${gx + 15},${gy + 4} Q ${(gx + x1000) / 2},${gy - 18} ${x1000 - 6},${Y - R - 3}" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 4" marker-end="url(#s2-red)"/>`;
    out += `<g stroke="#dc2626" stroke-width="2"><line x1="${(gx + x1000) / 2 - 7}" y1="${gy - 14}" x2="${(gx + x1000) / 2 + 7}" y2="${gy}"/><line x1="${(gx + x1000) / 2 - 7}" y1="${gy}" x2="${(gx + x1000) / 2 + 7}" y2="${gy - 14}"/></g>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="545" y="${gy + 2}" font-size="11.5" fill="#dc2626" text-anchor="start">axiom (iii): a second arrow</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="545" y="${gy + 18}" font-size="11.5" fill="#dc2626" text-anchor="start">would force b = 999 — no</text>`;
    // left cluster: 1 with no incoming arrow (axiom iv)
    const x1 = 700, y1 = 168;
    out += `<circle cx="${x1}" cy="${y1}" r="${R}" fill="#fffdf5" stroke="currentColor" stroke-width="1.5"/>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x1}" y="${y1 + 4.5}" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">1</text>`;
    out += `<line x1="${x1 - 64}" y1="${y1}" x2="${x1 - R - 12}" y2="${y1}" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    out += `<g stroke="#dc2626" stroke-width="2"><line x1="${x1 - R - 18}" y1="${y1 - 7}" x2="${x1 - R - 4}" y2="${y1 + 7}"/><line x1="${x1 - R - 18}" y1="${y1 + 7}" x2="${x1 - R - 4}" y2="${y1 - 7}"/></g>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="640" y="${y1 + 38}" font-size="11" fill="#dc2626" text-anchor="middle">axiom (iv): 1 is nobody\u2019s successor</text>`;
    // footers
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="214" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">the predecessor of 1000 is 999 — unique by (iii)</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="232" font-size="11.5" fill="currentColor" opacity="0.78" text-anchor="middle">every natural number except 1 has exactly one predecessor</text>`;
    return out;
  })()}
</svg>`,
                    },
                  ],
                },
              ],
            },
            {
              level: 'L2',
              questions: [
                {
                  q: 'How many successor steps lead from $1$ to $1000$? From $1$ to one million ($1{,}000{,}000$)?',
                  solution: [
                    'Run length from $1$ to $b$ is $b - 1$.',
                    'For $b = 1000$: $1000 - 1 = 999$ steps.',
                    'For $b = 1{,}000{,}000$: $1{,}000{,}000 - 1 = 999{,}999$ steps.',
                    'Hence $999$ and $999{,}999$ — and notice how the *numeral* (a short written name) compresses a run of nearly a million steps: naming is compression.',
                  ],
                  answer: '999 steps; 999,999 steps',
                  figures: [
                    {
                      caption:
                        'Naming is compression, drawn: the run 1 \u2192 1000 costs 999 steps and the run 1 \u2192 1,000,000 costs 999,999 — the law is the same at every scale (b \u2212 1) \u2014 while the numeral 1,000,000 sits beside the million-step walk as its one short written name.',
                      svg: `<svg viewBox="0 0 760 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two compressed successor runs: 1 to 1000 labelled 999 steps and 1 to 1,000,000 labelled 999,999 steps, with the numeral 1,000,000 on a plate beside the longer walk as its one short name">
  ${(() => {
    let out = '';
    // row 1: 1 -> 1000, 999 steps
    const y1 = 64, R1 = 15, xa = 90, xb = 400;
    out += `<line x1="${xa + R1 + 2}" y1="${y1}" x2="${xb - R1 - 4}" y2="${y1}" stroke="currentColor" stroke-width="1.1" opacity="0.55" stroke-dasharray="5 5"/>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(xa + xb) / 2}" y="${y1 + 5}" font-size="14" fill="currentColor" text-anchor="middle" opacity="0.8">\u2026</text>`;
    out += `<circle cx="${xa}" cy="${y1}" r="${R1}" fill="#fffdf5" stroke="currentColor" stroke-width="1.5"/>`;
    out += `<circle cx="${xb}" cy="${y1}" r="${R1}" fill="#fffdf5" stroke="currentColor" stroke-width="1.5"/>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${xa}" y="${y1 + 4.5}" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">1</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${xb}" y="${y1 + 4.5}" font-size="11.5" font-weight="700" fill="currentColor" text-anchor="middle">1000</text>`;
    out += `<g stroke="#16a34a" stroke-width="1.6"><line x1="${xa}" y1="${y1 + 28}" x2="${xb}" y2="${y1 + 28}"/><line x1="${xa}" y1="${y1 + 23}" x2="${xa}" y2="${y1 + 33}"/><line x1="${xb}" y1="${y1 + 23}" x2="${xb}" y2="${y1 + 33}"/></g>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(xa + xb) / 2}" y="${y1 + 48}" font-size="12" font-weight="700" fill="#166534" text-anchor="middle">run 1 \u2192 1000: 999 steps</text>`;
    // row 2: 1 -> 1,000,000, 999,999 steps + the numeral plate
    const y2 = 152, R2 = 15, xc = 90, xd = 500;
    out += `<line x1="${xc + R2 + 2}" y1="${y2}" x2="${xd - 58}" y2="${y2}" stroke="currentColor" stroke-width="1.1" opacity="0.55" stroke-dasharray="5 5"/>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="295" y="${y2 + 5}" font-size="14" fill="currentColor" text-anchor="middle" opacity="0.8">\u2026</text>`;
    out += `<circle cx="${xc}" cy="${y2}" r="${R2}" fill="#fffdf5" stroke="currentColor" stroke-width="1.5"/>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${xc}" y="${y2 + 4.5}" font-size="12" font-weight="700" fill="currentColor" text-anchor="middle">1</text>`;
    out += `<rect x="${xd - 60}" y="${y2 - 16}" width="120" height="32" rx="8" fill="#fffdf5" stroke="currentColor" stroke-width="1.5"/>`;
    out += `<text x="${xd}" y="${y2 + 4.5}" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="middle">1,000,000</text>`;
    out += `<g stroke="#16a34a" stroke-width="1.6"><line x1="${xc}" y1="${y2 + 28}" x2="${xd}" y2="${y2 + 28}"/><line x1="${xc}" y1="${y2 + 23}" x2="${xc}" y2="${y2 + 33}"/><line x1="${xd}" y1="${y2 + 23}" x2="${xd}" y2="${y2 + 33}"/></g>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(xc + xd) / 2}" y="${y2 + 48}" font-size="12" font-weight="700" fill="#166534" text-anchor="middle">run 1 \u2192 1,000,000: 999,999 steps</text>`;
    // the compression plate
    out += `<rect x="620" y="${y2 - 24}" width="122" height="46" rx="9" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="681" y="${y2 - 6}" font-size="11" font-weight="700" fill="#92400e" text-anchor="middle">one short name</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="681" y="${y2 + 9}" font-size="11" fill="#92400e" text-anchor="middle">for the whole walk</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="228" font-size="11.5" fill="currentColor" opacity="0.78" text-anchor="middle">same law at every scale \u2014 the run is b \u2212 1; the numeral is its compressed report</text>`;
    return out;
  })()}
</svg>`,
                    },
                  ],
                },
                {
                  q: 'Given $2 < 5$ and $5 < 9$, conclude $2 < 9$ and verify the run arithmetic explicitly.',
                  solution: [
                    'Run $2 \\to 5$: $5 - 2 = 3$ steps.',
                    'Run $5 \\to 9$: $9 - 5 = 4$ steps.',
                    'Splice them: a walk of $3 + 4 = 7$ steps from $2$ lands on $9$.',
                    'Check directly: $9 - 2 = 7$ ✓ — the concatenated length equals the single-run length.',
                    'Since $7 \\ge 1$, the definition of $<$ gives $2 < 9$.',
                    'Hence $2 < 9$ — transitivity, caught in the act: $3 + 4 = 7$.',
                  ],
                  answer: '2 < 9 (runs 3 + 4 = 7 concatenate)',
                  figures: [
                    {
                      caption:
                        'The splice, drawn: the 3-step run 2 → 5 (amber) and the 4-step run 5 → 9 (teal) hand over at 5, so walking both is one 7-step walk from 2 to 9 — the green bracket. The direct run agrees: 9 − 2 = 7. That single walk is exactly what 2 < 9 asserts.',
                      svg: `<svg viewBox="0 0 760 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Number line with nodes 2 through 9, an amber three-step run arc from 2 to 5, a teal four-step run arc from 5 to 9, and a green bracket underneath spanning 2 to 9 labelled one walk of seven steps">
  <defs>
    <marker id="sp-amber" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#f59e0b"/></marker>
    <marker id="sp-teal" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#0f766e"/></marker>
  </defs>
  ${(() => {
    const X0 = 70, PITCH = 88, Y = 92, R = 17;
    const x = (n: number) => X0 + (n - 2) * PITCH;
    let out = '';
    for (let n = 2; n <= 9; n++) out += `<circle cx="${x(n)}" cy="${Y}" r="${R}" fill="#fffdf5" stroke="currentColor" stroke-width="1.5"/>`;
    for (let n = 2; n <= 9; n++) out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x(n)}" y="${Y + 4.5}" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle">${n}</text>`;
    for (let n = 2; n < 9; n++) out += `<line x1="${x(n) + R + 2}" y1="${Y}" x2="${x(n + 1) - R - 4}" y2="${Y}" stroke="currentColor" stroke-width="1.1" opacity="0.55"/>`;
    out += `<path d="M ${x(2)},${Y - R - 4} Q ${(x(2) + x(5)) / 2},${Y - 76} ${x(5)},${Y - R - 4}" fill="none" stroke="#f59e0b" stroke-width="2" marker-end="url(#sp-amber)"/>`;
    out += `<path d="M ${x(5)},${Y - R - 4} Q ${(x(5) + x(9)) / 2},${Y - 76} ${x(9)},${Y - R - 4}" fill="none" stroke="#0f766e" stroke-width="2" marker-end="url(#sp-teal)"/>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(x(2) + x(5)) / 2}" y="${Y - 72}" font-size="12" fill="#b45309" text-anchor="middle">run 2 → 5 : 3 steps</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(x(5) + x(9)) / 2}" y="${Y - 72}" font-size="12" fill="#0f766e" text-anchor="middle">run 5 → 9 : 4 steps</text>`;
    const yB = Y + 58;
    out += `<g stroke="#16a34a" stroke-width="1.8"><line x1="${x(2)}" y1="${yB}" x2="${x(9)}" y2="${yB}"/><line x1="${x(2)}" y1="${yB - 6}" x2="${x(2)}" y2="${yB + 6}"/><line x1="${x(9)}" y1="${yB - 6}" x2="${x(9)}" y2="${yB + 6}"/></g>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(x(2) + x(9)) / 2}" y="${yB + 22}" font-size="12.5" font-weight="700" fill="#166534" text-anchor="middle">one walk: 3 + 4 = 7 steps ⇒ 2 &lt; 9</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="${yB + 46}" font-size="11.5" fill="currentColor" opacity="0.75" text-anchor="middle">the direct run agrees: 9 − 2 = 7 ✓</text>`;
    return out;
  })()}
</svg>`,
                    },
                  ],
                },
                {
                  q: 'How many natural numbers lie strictly between $8$ and $21$? Confirm the count formula $b - a - 1$ by listing.',
                  solution: [
                    'Formula first: $21 - 8 - 1 = 12$.',
                    'Now, the list: $9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20$.',
                    'Count the list entries: $20 - 9 + 1 = 12$ ✓ — the same twelve.',
                    'Hence $12$, by formula and by listing — and note the "$+1$" in the direct count is the classic trap the formula automates.',
                  ],
                  answer: '12 numbers (9 through 20)',
                  figures: [
                    {
                      caption:
                        'The count formula as a picture: the run 8 → 21 has 21 − 8 = 13 steps and touches the 14 numbers from 8 to 21 — remove the two endpoints and the 12 shaded interiors remain, 9 through 20 (21 − 8 − 1 = 12). The listing agrees from the other end: 20 − 9 + 1 = 12.',
                      svg: `<svg viewBox="0 0 760 232" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Number line from 8 to 21 with teal endpoint circles, the twelve interior numbers 9 through 20 shaded on an amber band, a green bracket over the interior twelve and an orange bracket over the full thirteen-step run">
  ${(() => {
    const X0 = 70, PITCH = 46, Y = 84, R = 15;
    const x = (n: number) => X0 + (n - 8) * PITCH;
    let out = '';
    out += `<rect x="${x(8) + R + 1}" y="${Y - 18}" width="${x(21) - x(8) - 2 * R - 2}" height="36" rx="6" fill="#fef3c7"/>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x(8)}" y="44" font-size="12" fill="currentColor" text-anchor="middle">a = 8</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x(21)}" y="44" font-size="12" fill="currentColor" text-anchor="middle">b = 21</text>`;
    for (let n = 9; n <= 20; n++) out += `<circle cx="${x(n)}" cy="${Y}" r="5" fill="#16a34a"/>`;
    for (let n = 9; n <= 20; n++) out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x(n)}" y="${Y + 32}" font-size="10.5" fill="#166534" text-anchor="middle">${n}</text>`;
    out += `<circle cx="${x(8)}" cy="${Y}" r="${R}" fill="#0f766e"/><text x="${x(8)}" y="${Y + 4.5}" font-size="12.5" font-weight="700" fill="#fffdf5" text-anchor="middle">8</text>`;
    out += `<circle cx="${x(21)}" cy="${Y}" r="${R}" fill="#0f766e"/><text x="${x(21)}" y="${Y + 4.5}" font-size="12.5" font-weight="700" fill="#fffdf5" text-anchor="middle">21</text>`;
    out += `<g stroke="#16a34a" stroke-width="1.6"><line x1="${x(9)}" y1="146" x2="${x(20)}" y2="146"/><line x1="${x(9)}" y1="141" x2="${x(9)}" y2="151"/><line x1="${x(20)}" y1="141" x2="${x(20)}" y2="151"/></g>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(x(9) + x(20)) / 2}" y="168" font-size="12" fill="#166534" text-anchor="middle">strictly between: 12 numbers — 20 − 9 + 1 = 12 ✓</text>`;
    out += `<g stroke="#ea580c" stroke-width="1.6"><line x1="${x(8)}" y1="190" x2="${x(21)}" y2="190"/><line x1="${x(8)}" y1="185" x2="${x(8)}" y2="195"/><line x1="${x(21)}" y1="185" x2="${x(21)}" y2="195"/></g>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(x(8) + x(21)) / 2}" y="212" font-size="12" fill="#c2410c" text-anchor="middle">the full run: 21 − 8 = 13 steps, 14 numbers touched — 21 − 8 − 1 = 12 strictly inside</text>`;
    return out;
  })()}
</svg>`,
                    },
                  ],
                },
              ],
            },
            {
              level: 'L3',
              questions: [
                {
                  q: 'Explain why no natural number can lie strictly between $n$ and $S(n)$. Argue with run lengths (the fully airtight proof is Lesson 1.2\u2019s no-return lemma).',
                  solution: [
                    'Suppose some number $b$ sat strictly between: $n < b$ and $b < S(n)$.',
                    'Now, $n < b$ means the run $n \\to b$ has $k \\ge 1$ steps, so $b = S^k(n)$.',
                    'And $b < S(n)$ means the run $b \\to S(n)$ has $m \\ge 1$ steps.',
                    'Splice: the run $n \\to S(n)$ would then have $k + m \\ge 2$ steps.',
                    'But $S(n)$ is *one* step from $n$ by definition — its run length is $1$, not $2$ or more.',
                    'So such a $b$ cannot exist: between neighbours the only run lengths available are $0$ and $1$, and nothing fits between them.',
                    'Hence neighbours touch — the number line has no spare seats. (Lesson 1.2 repays the promissory note with the no-return lemma, closing the loophole this sketch leaves open.)',
                  ],
                  answer: 'Nothing fits between n and S(n) — the only possible run lengths there are 0 and 1',
                  figures: [
                    {
                      caption:
                        'Neighbours touch, drawn: a would-be seat b between n and S(n) would splice a k ≥ 1 run with an m ≥ 1 run and claim k + m ≥ 2 steps — but the true run n → S(n) is exactly 1, so the ghost seat is crossed out and the only run lengths between neighbours are 0 and 1.',
                      svg: `<svg viewBox="0 0 760 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nodes n and S(n) side by side with a crossed-out ghost seat b between them, dashed arcs labelled k ≥ 1 and m ≥ 1 over the two halves, an amber bracket for the true one-step run, and the spliced-contradiction note below">
  <defs>
    <marker id="s4-amber" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#f59e0b"/></marker>
  </defs>
  ${(() => {
    const Y = 104, R = 17, xn = 320, xs = 440, xg = 380;
    let out = '';
    out += `<line x1="${xn + R + 2}" y1="${Y}" x2="${xs - R - 4}" y2="${Y}" stroke="currentColor" stroke-width="1.1" opacity="0.55"/>`;
    out += `<circle cx="${xn}" cy="${Y}" r="${R}" fill="#fffdf5" stroke="currentColor" stroke-width="1.5"/>`;
    out += `<circle cx="${xs}" cy="${Y}" r="${R}" fill="#fffdf5" stroke="currentColor" stroke-width="1.5"/>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${xn}" y="${Y + 4.5}" font-size="13" font-weight="700" font-style="italic" fill="currentColor" text-anchor="middle">n</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${xs}" y="${Y + 4.5}" font-size="12" font-weight="700" font-style="italic" fill="currentColor" text-anchor="middle">S(n)</text>`;
    // the ghost seat that cannot exist
    out += `<circle cx="${xg}" cy="${Y}" r="11" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 3"/>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${xg}" y="${Y + 4}" font-size="10.5" font-style="italic" fill="currentColor" text-anchor="middle" opacity="0.8">b?</text>`;
    out += `<g stroke="#dc2626" stroke-width="2"><line x1="${xg - 8}" y1="${Y - 8}" x2="${xg + 8}" y2="${Y + 8}"/><line x1="${xg - 8}" y1="${Y + 8}" x2="${xg + 8}" y2="${Y - 8}"/></g>`;
    // the two half-runs the detour would claim
    out += `<path d="M ${xn},${Y - R - 4} Q ${xn + 22},${Y - 54} ${xg - 5},${Y - 13}" fill="none" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    out += `<path d="M ${xg + 5},${Y - 13} Q ${xs - 22},${Y - 54} ${xs},${Y - R - 4}" fill="none" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${xn + 22}" y="${Y - 58}" font-size="11.5" font-weight="700" fill="#0f766e" text-anchor="middle">k ≥ 1</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${xs - 22}" y="${Y - 58}" font-size="11.5" font-weight="700" fill="#0f766e" text-anchor="middle">m ≥ 1</text>`;
    // the true run
    const yB = Y + 48;
    out += `<g stroke="#f59e0b" stroke-width="1.8"><line x1="${xn}" y1="${yB}" x2="${xs}" y2="${yB}"/><line x1="${xn}" y1="${yB - 6}" x2="${xn}" y2="${yB + 6}"/><line x1="${xs}" y1="${yB - 6}" x2="${xs}" y2="${yB + 6}"/></g>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="${yB + 22}" font-size="12" font-weight="700" fill="#b45309" text-anchor="middle">the true run n → S(n): exactly 1 step</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="204" font-size="12" fill="currentColor" text-anchor="middle">spliced, the detour claims k + m ≥ 2 steps — but only 1 step separates neighbours,</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="224" font-size="12" font-weight="700" fill="#dc2626" text-anchor="middle">so the ghost seat cannot exist: between neighbours the only run lengths are 0 and 1</text>`;
    return out;
  })()}
</svg>`,
                    },
                  ],
                },
                {
                  q: 'A clock face "counts" 1, 2, …, 12 and then wraps: $S(12) = 1$. Which Peano axiom does the clock violate, and what familiar fact about clocks shows the cost?',
                  solution: [
                    'Check the axioms: every clock number has a successor ✓ (axiom ii holds); successors are distinct — $S(a) = S(b)$ forces $a = b$ ✓ (axiom iii holds).',
                    'But $S(12) = 1$: the number $1$ *is* a successor — axiom (iv) fails.',
                    'Trace the cost: walk from $1$ twelve steps and you are back at $1$; "13 o\u2019clock" is $1$ again.',
                    'So "how many" never grows: the chain is a wheel, not a line, and no numeral names a quantity — twelve symbols cycle forever.',
                    'Hence axiom (iv) is the one that dies, and with it the meaning of counting as an ever-growing tally.',
                  ],
                  answer: 'Axiom (iv): 1 is a successor on the clock — the chain loops and counting stops growing',
                  figures: [
                    {
                      caption:
                        'The clock as a successor chain: twelve numbers, each still passing to the next (axiom ii holds), arranged in the wheel the wrap creates. The red arrow is the crime scene — S(12) = 1 makes 1 a successor, exactly what axiom (iv) forbids — and the wheel\u2019s price is the dead tally: 13 o\u2019clock is 1 again.',
                      svg: `<svg viewBox="0 0 600 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A clock face drawn as a circle of twelve numbered nodes with clockwise successor arrows around it and one red wrap arrow from 12 back to 1, annotated: every number still has a successor, but 1 is a successor, so axiom four fails and 13 o-clock is 1 again">
  <defs>
    <marker id="clk-arrow" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="9" refX="9" refY="4" orient="auto"><path d="M0,0 L10,4 L0,8 Z" fill="currentColor"/></marker>
    <marker id="clk-red" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="9" refX="9" refY="4" orient="auto"><path d="M0,0 L10,4 L0,8 Z" fill="#dc2626"/></marker>
  </defs>
  ${(() => {
    const CX = 230, CY = 150, RN = 76, RA = 98, NR = 13, STEP = 30, GAP = 8;
    const ang = (i: number) => (((( -90 + STEP * i) % 360) + 360) % 360) - 360; // normalised to (-360, 0]: node 12 lands at -90 (top), not 270 — unnormalised, the wrap gap's midpoint collapsed onto the 6-7 gap
    const pt = (i: number) => { const a = (ang(i) * Math.PI) / 180; return [CX + RN * Math.cos(a), CY + RN * Math.sin(a)] as const; };
    const ap = (deg: number) => { const a = (deg * Math.PI) / 180; return [CX + RA * Math.cos(a), CY + RA * Math.sin(a)] as const; };
    let out = '';
    for (let i = 1; i <= 12; i++) { const [px, py] = pt(i); out += `<circle cx="${px}" cy="${py}" r="${NR}" fill="#fffdf5" stroke="currentColor" stroke-width="1.5"/>`; }
    for (let i = 1; i <= 12; i++) { const [px, py] = pt(i); out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${px}" y="${py + 4}" font-size="11.5" font-weight="700" fill="currentColor" text-anchor="middle">${i}</text>`; }
    for (let i = 1; i <= 12; i++) {
      const nxt = i === 12 ? 1 : i + 1;
      const mid = (ang(i) + ang(nxt)) / 2; // gap midpoint; for i = 12 this is -75 deg, no wrap correction needed
      const a1 = mid - GAP, a2 = mid + GAP; // short straight tangent chord — drawn as a LINE because arc-command markers render reversed in both major renderers (audit-bot finding, 2026-11-16)
      const [sx, sy] = ap(a1); const [ex, ey] = ap(a2);
      if (i === 12) out += `<line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="#dc2626" stroke-width="2" marker-end="url(#clk-red)"/>`;
      else out += `<line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="currentColor" stroke-width="1.5" opacity="0.75" marker-end="url(#clk-arrow)"/>`;
    }
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="300" y="22" font-size="11.5" fill="currentColor" opacity="0.8" text-anchor="middle">every clock number still has a next one — axiom (ii) holds; the failure is (iv)</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="356" y="96" font-size="12.5" font-weight="700" fill="currentColor" text-anchor="start">S(12) = 1 — the wheel closes</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="356" y="120" font-size="12" fill="#dc2626" text-anchor="start">axiom (iv) fails: 1 is a successor</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="356" y="144" font-size="12" fill="currentColor" text-anchor="start">13 o\u2019clock is 1 again —</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="356" y="166" font-size="12" fill="currentColor" opacity="0.8" text-anchor="start">the tally never grows</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="230" y="272" font-size="11.5" fill="currentColor" opacity="0.8" text-anchor="middle">walk 12 steps from 1 and you are back at 1 — a wheel, not a line</text>`;
    return out;
  })()}
</svg>`,
                    },
                  ],
                },
              ],
            },
            {
              level: 'L4',
              questions: [
                {
                  q: '(Exam-style, foundation level) How many natural numbers lie between $1$ and $2025$ — counting both endpoints? Counting neither?',
                  solution: [
                    'Both endpoints: every integer from $1$ to $2025$ counts, so $2025$ numbers.',
                    'Neither endpoint: strictly between means $2$ through $2024$.',
                    'Use the formula: $2025 - 1 - 1 = 2023$ numbers.',
                    'Cross-check by the inclusion pattern: inclusive count minus the two excluded endpoints — $2025 - 2 = 2023$ ✓.',
                    'Hence $2025$ inclusive, $2023$ strictly between — a two-mark pair that examiners love because the two answers differ by exactly the two endpoints.',
                  ],
                  answer: '2025 counting both; 2023 counting neither',
                  figures: [
                    {
                      caption:
                        'The two-mark pair, drawn: with both teal endpoints kept, the bracket reads 2025 numbers; mark both endpoints as not counted (hollow dashed outlines) — the only change — and the same span reads 2025 − 2 = 2023. The two answers differ by exactly the two endpoints, which is the whole trap of the item.',
                      svg: `<svg viewBox="0 0 760 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two brackets over the span 1 to 2025: the upper keeps both teal endpoints and counts 2025 numbers, the lower marks both endpoints as excluded with dashed red rings and counts 2025 minus 2 equals 2023">
  ${(() => {
    let out = '';
    const xa = 90, xb = 670, R = 16;
    // row 1: both endpoints kept
    const y1 = 72;
    out += `<rect x="${xa + R + 2}" y="${y1 - 18}" width="${xb - xa - 2 * R - 4}" height="36" rx="6" fill="#fef3c7"/>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="${y1 + 4}" font-size="11" font-weight="700" fill="#92400e" text-anchor="middle">2, 3, …, 2024 — every number strictly inside</text>`;
    out += `<circle cx="${xa}" cy="${y1}" r="${R}" fill="#0f766e"/>`;
    out += `<circle cx="${xb}" cy="${y1}" r="${R}" fill="#0f766e"/>`;
    out += `<text x="${xa}" y="${y1 + 4}" font-size="11.5" font-weight="700" fill="#fffdf5" text-anchor="middle">1</text>`;
    out += `<text x="${xb}" y="${y1 + 4}" font-size="11" font-weight="700" fill="#fffdf5" text-anchor="middle">2025</text>`;
    out += `<g stroke="#16a34a" stroke-width="1.8"><line x1="${xa}" y1="${y1 + 28}" x2="${xb}" y2="${y1 + 28}"/><line x1="${xa}" y1="${y1 + 23}" x2="${xa}" y2="${y1 + 33}"/><line x1="${xb}" y1="${y1 + 23}" x2="${xb}" y2="${y1 + 33}"/></g>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="${y1 + 50}" font-size="12.5" font-weight="700" fill="#166534" text-anchor="middle">counting both endpoints: 2025 numbers</text>`;
    // row 2: endpoints excluded (hollow dashed red rings, numbers clear inside)
    const y2 = 164;
    out += `<rect x="${xa + R + 2}" y="${y2 - 18}" width="${xb - xa - 2 * R - 4}" height="36" rx="6" fill="#fef3c7"/>`;
    for (const px of [xa, xb]) {
      out += `<circle cx="${px}" cy="${y2}" r="${R}" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 4"/>`;
      out += `<text x="${px}" y="${y2 + 4}" font-size="${px === xa ? 11.5 : 11}" font-weight="700" fill="currentColor" text-anchor="middle">${px === xa ? '1' : '2025'}</text>`;
    }
    out += `<g stroke="#ea580c" stroke-width="1.8"><line x1="${xa}" y1="${y2 + 28}" x2="${xb}" y2="${y2 + 28}"/><line x1="${xa}" y1="${y2 + 23}" x2="${xa}" y2="${y2 + 33}"/><line x1="${xb}" y1="${y2 + 23}" x2="${xb}" y2="${y2 + 33}"/></g>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="${y2 + 50}" font-size="12.5" font-weight="700" fill="#c2410c" text-anchor="middle">counting neither: 2025 − 2 = 2023 numbers ✓</text>`;
    return out;
  })()}
</svg>`,
                    },
                  ],
                },
                {
                  q: '(Exam-style, foundation level) Use the count formula to find how many whole numbers lie strictly between $1$ and $4725$, and sanity-check the result against the run length.',
                  solution: [
                    'Apply the formula with $a = 1$, $b = 4725$: $4725 - 1 - 1 = 4723$.',
                    'Sanity-check: the run $1 \\to 4725$ has $4724$ steps; excluding the two endpoints removes $2$ of them: $4724 - 2 = 4723$ ✓.',
                    'Hence $4723$ numbers — and the check is the habit to keep: endpoint bookkeeping verified two ways.',
                  ],
                  answer: '4723 numbers',
                },
              ],
            },
            {
              level: 'L5',
              questions: [
                {
                  q: 'Prove: if $a < b$ then $S(a) < S(b)$. (Hint: the run from $a$ to $b$ has $k \\ge 1$ steps; argue that the run from $S(a)$ to $S(b)$ has the *same* $k$ steps — one step then $k$, versus $k$ steps then one, both land $k + 1$ steps from $a$.)',
                  solution: [
                    'Let $a < b$. By definition there is a run with $b = S^{k}(a)$ for some $k \\ge 1$.',
                    'Apply $S$ once more to the destination: $S(b) = S(S^{k}(a))$, which is $k + 1$ applications of $S$ starting from $a$.',
                    'Now, walk from $S(a)$ instead: one step first, then the same $k$ steps — for a concrete $k$, taking $1 + k$ steps is taking $k + 1$ steps, merely re-grouped.',
                    'So $S(b) = S^{k}(S(a))$: the run from $S(a)$ to $S(b)$ is exactly the original $k$ steps, shifted one place right.',
                    'Since $k \\ge 1$, the definition of $<$ applies: $S(a) < S(b)$.',
                    'Hence succession preserves order — shifting both ends of a comparison keeps the verdict, which is why the number line\u2019s pattern looks the same at every window.',
                  ],
                  answer: 'S(a) < S(b) — the same k ≥ 1 steps, read from a one-step-later start',
                  figures: [
                    {
                      caption:
                        'The shift on the concrete instance a = 3, b = 7 (so k = 4): walk one takes S first, then the 4 steps from 4 to 8; walk two takes the same 4 steps from 3 to 7, then S. Both land on 8 — so the run 4 → 8 repeats the run 3 → 7 exactly, and 4 < 8 is S(a) < S(b).',
                      svg: `<svg viewBox="0 0 760 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nodes 3 through 8 in a row: above, an amber one-step arc from 3 to 4 then a teal four-step arc from 4 to 8; below, a teal bracket over 3 to 7 labelled k equals 4 steps then an amber bracket over 7 to 8 labelled S once — both walks land on 8">
  <defs>
    <marker id="sh-amber" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#f59e0b"/></marker>
    <marker id="sh-teal" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#0f766e"/></marker>
  </defs>
  ${(() => {
    const X0 = 90, PITCH = 116, Y = 120, R = 16;
    const x = (n: number) => X0 + (n - 3) * PITCH;
    let out = '';
    for (let n = 3; n <= 8; n++) out += `<circle cx="${x(n)}" cy="${Y}" r="${R}" fill="#fffdf5" stroke="currentColor" stroke-width="1.5"/>`;
    for (let n = 3; n <= 8; n++) out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x(n)}" y="${Y + 4.5}" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle">${n}</text>`;
    for (let n = 3; n < 8; n++) out += `<line x1="${x(n) + R + 2}" y1="${Y}" x2="${x(n + 1) - R - 4}" y2="${Y}" stroke="currentColor" stroke-width="1.1" opacity="0.55"/>`;
    out += `<path d="M ${x(3)},${Y - R - 4} Q ${(x(3) + x(4)) / 2},${Y - 56} ${x(4)},${Y - R - 4}" fill="none" stroke="#f59e0b" stroke-width="2" marker-end="url(#sh-amber)"/>`;
    out += `<path d="M ${x(4)},${Y - R - 4} Q ${(x(4) + x(8)) / 2},${Y - 92} ${x(8)},${Y - R - 4}" fill="none" stroke="#0f766e" stroke-width="2" marker-end="url(#sh-teal)"/>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(x(3) + x(4)) / 2}" y="${Y - 70}" font-size="12" fill="#b45309" text-anchor="middle">S once</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(x(4) + x(8)) / 2}" y="${Y - 102}" font-size="12" fill="#0f766e" text-anchor="middle">then k = 4 steps: the run 4 → 8</text>`;
    out += `<g stroke="#0f766e" stroke-width="1.6"><line x1="${x(3)}" y1="${Y + 44}" x2="${x(7)}" y2="${Y + 44}"/><line x1="${x(3)}" y1="${Y + 39}" x2="${x(3)}" y2="${Y + 49}"/><line x1="${x(7)}" y1="${Y + 39}" x2="${x(7)}" y2="${Y + 49}"/></g>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(x(3) + x(7)) / 2}" y="${Y + 66}" font-size="12" fill="#0f766e" text-anchor="middle">run 3 → 7 : k = 4 steps</text>`;
    out += `<g stroke="#f59e0b" stroke-width="1.8"><line x1="${x(7)}" y1="${Y + 44}" x2="${x(8)}" y2="${Y + 44}"/><line x1="${x(7)}" y1="${Y + 39}" x2="${x(7)}" y2="${Y + 49}"/><line x1="${x(8)}" y1="${Y + 39}" x2="${x(8)}" y2="${Y + 49}"/></g>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(x(7) + x(8)) / 2}" y="${Y + 66}" font-size="12" fill="#b45309" text-anchor="middle">S once</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="222" font-size="11.5" fill="currentColor" opacity="0.8" text-anchor="middle">both walks land on 8: one step then k = k steps then one — the run 4 → 8 repeats the run 3 → 7 ⇒ 4 &lt; 8</text>`;
    return out;
  })()}
</svg>`,
                    },
                  ],
                },
              ],
            },
            {
              level: 'L6',
              questions: [
                {
                  q: 'Write out the no-repeat argument in full rigour: show that the list $1, S(1), S^{2}(1), S^{3}(1), \\dots$ never names the same number twice.',
                  solution: [
                    'Suppose, for contradiction, that two members coincide: $S^{j}(1) = S^{i}(1)$ with $i < j$.',
                    'Strip one $S$ from each side, appealing to axiom (iii): $S(S^{j-1}(1)) = S(S^{i-1}(1))$ gives $S^{j-1}(1) = S^{i-1}(1)$.',
                    'Repeat the strip $i$ times in all — a finite piece of cancelling — to reach $S^{\\,j-i}(1) = 1$, where $j - i \\ge 1$.',
                    'But $S^{\\,j-i}(1) = S\\bigl(S^{\\,j-i-1}(1)\\bigr)$ is the successor of *something* — by axiom (iv), $1$ is the successor of nothing.',
                    'A number cannot both be a successor and not be one: contradiction.',
                    'Therefore no two members coincide: the chain from $1$ is injective end to end.',
                    'With axiom (ii) (the chain never halts) this is the complete architecture of "and so on": endless, and never twice to the same place.',
                  ],
                  answer: 'Sʲ(1) = Sⁱ(1) with i < j forces a successor to equal 1 — contradicting axiom (iv)',
                  figures: [
                    {
                      caption:
                        'The strip, drawn on the concrete instance i = 2, j = 5: the assumption S⁵(1) = S²(1) ties two seats of the chain together (teal arc); stripping S from both sides — twice — walks the coincidence down to S³(1) = 1, a successor equal to 1, exactly what axiom (iv) forbids (the red cross). Hence no two seats ever coincide.',
                      svg: `<svg viewBox="0 0 760 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chain of six seats from 1 to S-five-of-1 with a dashed teal arc tying S-five-of-1 to S-two-of-1 as the assumed coincidence, amber strip arrows walking it down two levels, and the post-strip equality S-three-of-1 equals 1 crossed out in red against axiom four">
  <defs>
    <marker id="s6-amber" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#f59e0b"/></marker>
  </defs>
  ${(() => {
    const Y = 80, R = 8, PITCH = 124, X0 = 70;
    const x = (k: number) => X0 + k * PITCH;
    const names = ['1', 'S(1)', 'S²(1)', 'S³(1)', 'S⁴(1)', 'S⁵(1)'];
    let out = '';
    out += `<line x1="${X0}" y1="${Y}" x2="${x(5)}" y2="${Y}" stroke="currentColor" stroke-width="1.1" opacity="0.55"/>`;
    for (let k = 0; k <= 5; k++) {
      out += `<circle cx="${x(k)}" cy="${Y}" r="${R}" fill="#fffdf5" stroke="currentColor" stroke-width="1.5"/>`;
      out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x(k)}" y="${Y + 26}" font-size="11.5" font-weight="700" fill="currentColor" text-anchor="middle">${names[k]}</text>`;
    }
    // the assumed coincidence
    out += `<path d="M ${x(5)},${Y - R - 8} Q 504,14 ${x(2)},${Y - R - 8}" fill="none" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="6 4"/>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="504" y="30" font-size="12" font-weight="700" fill="#0f766e" text-anchor="middle">the assumption: S⁵(1) = S²(1)</text>`;
    // the strip action as a pill between the rows (arrows would cross the seat labels)
    out += `<rect x="275" y="118" width="210" height="20" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.4"/>`;
    out += `<text x="380" y="131.5" font-size="11" font-weight="700" fill="#92400e" text-anchor="middle">strip S from both sides — twice</text>`;
    // post-strip equality, crossed out
    const y2 = 168;
    out += `<path d="M ${x(0)},${y2 - 8} Q 256,130 ${x(3)},${y2 - 8}" fill="none" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="6 4"/>`;
    out += `<g stroke="#dc2626" stroke-width="2.2"><line x1="249" y1="138" x2="263" y2="152"/><line x1="249" y1="152" x2="263" y2="138"/></g>`;
    out += `<circle cx="${x(0)}" cy="${y2}" r="${R}" fill="#fffdf5" stroke="currentColor" stroke-width="1.5"/>`;
    out += `<circle cx="${x(3)}" cy="${y2}" r="${R}" fill="#fffdf5" stroke="currentColor" stroke-width="1.5"/>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x(0)}" y="${y2 + 24}" font-size="11.5" font-weight="700" fill="currentColor" text-anchor="middle">1</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x(3)}" y="${y2 + 24}" font-size="11.5" font-weight="700" fill="currentColor" text-anchor="middle">S³(1)</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="470" y="${y2 - 4}" font-size="12" font-weight="700" fill="#0f766e" text-anchor="start">after 2 strips: S³(1) = 1</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="212" font-size="12" font-weight="700" fill="#dc2626" text-anchor="middle">a successor equal to 1 — axiom (iv) forbids it: the coincidence dies</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="228" font-size="11.5" fill="currentColor" opacity="0.78" text-anchor="middle">hence the chain never repeats a value — endless and injective, "and so on" honoured</text>`;
    return out;
  })()}
</svg>`,
                },
              ],
            },
          ],
        },
          ],
        },
        {
          kind: 'formula',
          name: 'Run length',
          latex: '\\text{run}(a \\to b) = b - a \\quad (a \\le b)',
          note: 'The number of successor steps from $a$ to $b$ — simultaneously the distance between them. The zero-step run, $a = b$, is equality; order ($a < b$) is the run of length $\\ge 1$.',
        },
        {
          kind: 'formula',
          name: 'Count strictly between',
          latex: '\\#\\{\\text{naturals strictly between } a \\text{ and } b\\} = b - a - 1 \\quad (a < b)',
          note: 'The inclusive count from $a$ to $b$ is $b - a + 1$; "strictly between" removes both endpoints. Instances: between $12$ and $20$ there are $7$; between $1$ and $4725$ there are $4723$.',
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: 'Where this shows up in examinations',
          text: 'Examination rooms rarely say "Peano", but the architecture earns marks constantly: "how many numbers lie between…" items (the $b - a - 1$ and $b - a + 1$ pair, and their off-by-one traps) are staples of every quantitative aptitude paper — SSC, banking, CAT, CUET; successor/predecessor vocabulary appears directly in foundation-level reasoning sections; and the *style* of argument practised here — define precisely, then chain small certain steps — is exactly what proof-based questions from NTSE through olympiad screening reward. The run-length instinct also settles "impossible without counting" items instantly: no one enumerates to $4724$; one subtracts.',
        },
        {
          kind: 'para',
          text: 'The ground floor is set: one operation, five sentences, and order already deducible rather than assumed. What the axioms have *not* yet given is a way to prove the infinitely many statements that mention *every* number — "the sum of the first $n$ numbers is…", "no number lies between neighbours", "this holds for all time". Checking cases one by one never finishes. The instrument that finishes it — induction, axiom (v), the domino principle — is the next lesson, and it is the single most reusable proof engine in mathematics.',
        },
      ],
    },
    {
      id: 'ans-induction-proving-for-every-number',
      number: '1.2',
      title: 'Induction: Proving for Every Number at Once',
      prerequisites: ['ans-architecture-of-counting-successors-order'],
      sources: ['beck-geoghegan-art-of-proof', 'induction-name-history'],
      concepts: [
        'The domino principle',
        'Base case + inductive step',
        'The shifted base',
        'The inductive hypothesis',
        'Proving the sum formulas',
        'Divisibility claims by induction',
        'Finite checks never prove "for all"',
        'The no-return lemma',
        'Guess, then prove',
      ],
      objectives: [
        'State the two conditions of induction and explain why together they cover every natural number',
        'Prove the sum formulas — $\\sum k$, the odd sums, the geometric sum — by induction, every algebraic move justified',
        'Diagnose the two classic failures — a missing base and a missing step — through concrete instances',
        'Prove the no-return lemma and close the order gaps Lesson 1.1 left open',
      ],
      blocks: [
        {
          kind: 'para',
          text: 'Foundation Mathematics Lesson 11.2 watched patterns earn trust: differences that stayed constant, matchstick counts that grew by $3$, and the great Gauss pairing that *guessed* $1 + 2 + \\cdots + n = \\frac{n(n+1)}{2}$. The guessing was honest work — but a guess, however well-bred, is still a guess. Forty agreeing cases is forty agreeing cases; the forty-first could betray you. What converts pattern-confidence into knowledge is this lesson\u2019s subject: mathematical induction, the one proof technique whose reach is infinite. It is axiom (v) of Lesson 1.1, and everything else in this chapter has been waiting for it.',
        },
        {
          kind: 'callout',
          tone: 'historical',
          title: 'Older than its name',
          text: 'The method is centuries older than its name. Francesco Maurolico\u2019s *Arithmeticorum libri duo* (written 1557, published 1575) already proves facts about polygonal numbers by verifying a first case and then showing each case drags in the next. Augustus De Morgan fixed the name — "mathematical induction" — in an 1838 encyclopaedia article, distinguishing it sharply from the *inductive guessing* of the natural sciences: induction in mathematics proves; induction in science merely persuades. And when Peano wrote his axioms in 1889, induction was not added to the list as a convenience — it *is* the list\u2019s final axiom: the sentence that separates the true number line from its broken imitations.',
        },
        { kind: 'heading', text: 'The domino principle' },
        {
          kind: 'para',
          text: 'A statement about natural numbers — call it $P(n)$ — is a claim that can be true or false at each stopping point of the chain: "$P(4)$" might say "the sum $1 + 2 + 3 + 4$ equals $\\frac{4 \\times 5}{2}$". To prove $P(n)$ for *every* natural number is to fill infinitely many stopping points, and no lifetime lists them. The way through is structural. Picture the chain $1, 2, 3, \\dots$ as a row of standing dominoes, one per number, domino $n$ labelled $P(n)$. Two moves suffice to drop them all, and both moves are finite:',
        },
        {
          kind: 'callout',
          tone: 'definition',
          title: 'The principle of mathematical induction',
          text: 'A statement $P(n)$ about natural numbers is said to hold for **every** natural number if the following two conditions are verified: **(1) the base case** — $P(1)$ is true; and **(2) the inductive step** — for an *arbitrary* natural number $k$, $P(k)$ true forces $P(k + 1)$ true. In symbols:',
        },
        {
          kind: 'equation',
          latex: 'P(1) \\;\\wedge\\; \\bigl(\\forall k \\ge 1:\\; P(k) \\Rightarrow P(k+1)\\bigr) \\;\\Longrightarrow\\; P(n) \\text{ for every } n \\ge 1',
          note: 'Axiom (v) of Lesson 1.1, worn as a proof technique. The first clause tips the first domino; the second clause guarantees every domino, once tipped, tips its neighbour.',
        },
        {
          kind: 'para',
          text: 'Why does this cover *all* the numbers, not just the near ones? Run the consequence forward. The base case gives $P(1)$. Feeding $k = 1$ into the step gives $P(2)$; feeding $k = 2$ gives $P(3)$; feeding $k = 3$ gives $P(4)$. Any target $n$ you name sits at a *finite* run of steps from $1$ — Lesson 1.1\u2019s run of $n - 1$ steps — and the step clause has now been iterated that many times, each iteration licensed. This is exactly the meaning of axiom (v): a property containing $1$ and closed under $S$ contains everything. The proof of a "for all $n$" statement is thereby compressed into two finite checks — a genuinely remarkable trade.',
        },
        {
          kind: 'figure',
          caption:
            'Induction as dominoes. Domino $n$ carries the statement $P(n)$. The base case tips the first domino by hand: $P(1)$ is verified directly. The inductive step is the spacing guarantee: whenever $P(k)$ is down, $P(k + 1)$ goes down too. Since every domino sits at a finite run from the first, the pair of checks flattens the entire row — an infinite conclusion from two finite verifications.',
          svg: `<svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A row of eight dominoes where the first is tipped, with the inductive step annotated">
  <defs>
    <marker id="dom-arrow" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto">
      <path d="M0,0 L7,3.5 L0,7 Z" fill="currentColor"/>
    </marker>
  </defs>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="38" font-size="13" fill="currentColor" opacity="0.8" text-anchor="middle">the step: P(k) ⇒ P(k + 1) — each domino tips the next</text>
  <g stroke="currentColor" stroke-width="1.5" fill="none">
    ${Array.from({ length: 8 }, (_, i) => `<rect x="${55 + i * 84}" y="60" width="48" height="115" rx="7"${i === 0 ? ' fill="#ea580c" fill-opacity="0.15" stroke="#ea580c" stroke-width="2"' : ''}/>`).join('\n    ')}
  </g>
  <g font-size="13" fill="currentColor" text-anchor="middle" font-weight="700">
    ${Array.from({ length: 8 }, (_, i) => `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${79 + i * 84}" y="122">P(${i + 1})</text>`).join('\n    ')}
  </g>
  <g stroke="currentColor" stroke-width="1.2">
    ${Array.from({ length: 7 }, (_, i) => `<line x1="${105 + i * 84}" y1="117" x2="${135 + i * 84}" y2="117" marker-end="url(#dom-arrow)"/>`).join('\n    ')}
  </g>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="715" y="122" font-size="18" fill="currentColor" text-anchor="middle">…</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="79" y="205" font-size="12" fill="#ea580c" text-anchor="middle">base: P(1) is true</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="480" y="205" font-size="12" fill="currentColor" opacity="0.8" text-anchor="middle">so P(n) holds for every n the chain reaches — that is, every n</text>
</svg>`,
        },
        {
          kind: 'para',
          text: 'The diagram above compresses the chain into a diagram\u2019s frame; the picture below lets the same row run across a whole field. Every domino stands upright, each within reach of its neighbour, and the row\u2019s far end is lost in the horizon\u2019s haze — the reach is the point. Read the two conditions straight off the landscape: the base case is the *push* — one act, at one place, at the row\u2019s near end; the inductive step is the *spacing* — one law, holding everywhere along the row at once. Neither act ever enumerates the dominoes, and neither needs to: that is the compression axiom (v) buys, an infinite conclusion carried by two finite checks.',
        },
        {
          kind: 'image',
          src: '/figures/arithmetic-and-number-systems/ans-1-2-induction-domino-horizon.webp',
          alt: 'A hand-drawn ink-and-watercolour storybook illustration: an endless row of dominoes standing upright on a golden meadow, the row receding from the foreground toward a hazy warm horizon under an amber sunset sky with distant teal hills, the nearest dominoes large in the lower foreground and the far ones shrinking to a fine ink line.',
          caption:
            'The whole chain at landscape scale. Every domino of the row is upright and each is within reach of its neighbour — the reach running past the edge of the picture. The base case is the single push at the near end; the inductive step is the spacing that guarantees each fallen domino strikes its neighbour; together they carry the fall across the entire field. The row drawn here is finite — the theorem\u2019s is not; the step clause is what lets a finite picture stand in for an endless one.',
        },
        {
          kind: 'callout',
          tone: 'warn',
          title: 'Both conditions, always — two instructive wrecks',
          text: 'The two conditions are *both* mandatory, and each has a signature failure. **A step without a base:** consider $P(n)$: "$n^2 + n + 1$ is even". The step is perfectly valid — if $k^2 + k + 1$ is even then $(k+1)^2 + (k+1) + 1 = (k^2 + k + 1) + 2k + 2$ is even plus even, hence even — yet $P(1) = 3$ is odd, and in truth $P(n)$ is false for *every* $n$ (Lesson 1.2\u2019s exercises dissect why). A valid implication chained from a false start proves nothing: the floating chain of dominoes never gets its first push. **A base without a step:** take $Q(n)$: "$n \\ge 2$". The base $Q(1)$ fails ($1 \\ge 2$ is false), while every other domino stands true — the claim "for all $n$, $n \\ge 2$" dies at the first number even though the step ($k \\ge 2 \\Rightarrow k + 1 \\ge 2$) is fine. Checking a hundred, a million, or a billion cases is *neither* of the two conditions; it is loitering at the first few dominoes.',
        },
        { kind: 'heading', text: 'When the truth starts late: the shifted base' },
        {
          kind: 'para',
          text: 'The second wreck carries its own repair, and the repair deserves a name. The claim “$n \\ge 2$” failed only because the chain was pinned at the wrong start: the dominoes stand upright from $2$ onward and the step tips each into the next — nothing is wrong except the missing first push. So push at $2$. The **shifted base** restarts the principle at any $n_0$: verify $P(n_0)$ directly, verify the step for $k \\ge n_0$, and every $n \\ge n_0$ is covered — the dominoes from $n_0$ onward fall, and the ones before $n_0$ were never claimed. The conclusion shrinks honestly from “every natural number” to “every natural number from $n_0$ on”, and examiners are fond of exactly such claims — false at $1$, true forever after — because the shifted base is how they get proved rather than abandoned.',
        },
        {
          kind: 'derivation',
          title: 'The wreck, repaired: “n ≥ 2” from the base n₀ = 2',
          statement:
            'Claim: $n \\ge 2$ for every $n \\ge 2$ — the very statement whose base died at $1$, now restarted where the truth begins.',
          steps: [
            {
              label: 'Base case: n = 2',
              formula: '2 \\ge 2',
              explanation:
                'The first domino of the shifted chain stands by direct inspection — no hypothesis, one comparison.',
            },
            {
              label: 'Assume the inductive hypothesis',
              formula: 'k \\ge 2 \\quad \\text{for an arbitrary } k \\ge 2',
              explanation:
                'The licensed assumption at one unnamed rung of the shifted chain.',
            },
            {
              label: 'Take the step',
              formula: 'k \\ge 2 \\;\\Rightarrow\\; k + 1 \\ge 3 \\ge 2',
              explanation:
                'Adding one to both sides carries $k + 1$ past $3$ — strictly above the bar, so $P(k+1)$ holds. The step never needed its full strength: $k + 1$ exceeds $2$ the moment $k$ does.',
            },
            {
              label: 'Conclude',
              formula: 'P(n) \\text{ for every } n \\ge 2',
              explanation:
                'Base and step verified on the shifted chain: every domino from $2$ onward falls. The statement is proved — for exactly the numbers it was ever about.',
            },
          ],
          result:
            'The shifted-base principle in action: $P(n_0)$ plus the step from $n_0$ proves $P(n)$ for every $n \\ge n_0$ — the warning callout’s wreck, now a theorem with an honest domain.',
        },
        {
          kind: 'example',
          title: 'A shifted base doing real work: n² ≥ 2n for every n ≥ 2',
          steps: [
            'First, why a shift is unavoidable: at $n = 1$ the claim reads $1 \\ge 2$ — false. The truth starts at $2$, so the proof starts there too: base $n_0 = 2$ gives $2^2 = 4 = 2 \\times 2$ ✓ — equality, the first domino standing just barely.',
            'Now, assume the inductive hypothesis: $k^2 \\ge 2k$ for an arbitrary $k \\ge 2$.',
            'Build the successor statement: $(k+1)^2 = k^2 + 2k + 1$, and feed the hypothesis into the $k^2$ term: $(k+1)^2 \\ge 2k + 2k + 1 = 4k + 1$.',
            'Compare with the target $2(k+1) = 2k + 2$: the gap is $(4k + 1) - (2k + 2) = 2k - 1 \\ge 3$ for every $k \\ge 2$ — the step clears the bar with room to spare.',
            'Hence $(k+1)^2 \\ge 2(k+1)$; the step is proved, and with the base at $n_0 = 2$, the claim holds for every $n \\ge 2$. Instance: $7^2 = 49 \\ge 14 = 2 \\times 7$ ✓.',
            'Note the division of labour: the hypothesis did the lifting ($k^2 \\ge 2k$), and the shift supplied the room ($2k - 1 \\ge 3$). Started at $n_0 = 1$ the proof has no base at all — the shift is not decoration; it is where the truth lives.',
          ],
        },
        {
          kind: 'terms',
          items: [
            {
              term: 'Mathematical induction',
              def: 'The proof principle of axiom (v): a statement $P(n)$ holds for every natural number once $P(1)$ is verified (base) and $P(k) \\Rightarrow P(k+1)$ is verified for arbitrary $k$ (step). Two finite checks, infinite coverage.',
            },
            {
              term: 'Base case',
              def: 'The direct verification of $P(1)$ — the first domino, tipped by hand. A valid step with a false base transmits nothing (the "even" trap: $P(1) = 3$ is odd).',
            },
            {
              term: 'Inductive step',
              def: 'The proof that $P(k)$ forces $P(k + 1)$ for an *arbitrary* $k$ — the spacing guarantee that every domino, once down, tips the next.',
            },
            {
              term: 'Inductive hypothesis',
              def: 'The assumption "$P(k)$ holds" inside the step — licensed for one unnamed arbitrary $k$, and consumed exactly there (e.g. $10^k - 1 = 9m$ feeding $10^{k+1} - 1 = 9(10m + 1)$).',
            },
            {
              term: 'Weak induction',
              def: 'This lesson\u2019s principle: the step assumes only $P(k)$. Its stronger cousin assumes all of $P(1), \\dots, P(k)$ — met in Lesson 1.3 with the least-number principle.',
            },
            {
              term: 'Shifted base',
              def: 'The restarted principle: verifying $P(n_0)$ and the step proves $P(n)$ for every $n \\ge n_0$. Instance: "$n \\ge 2$" is provable from the base $n_0 = 2$ — not from $n_0 = 1$.',
            },
            {
              term: 'Euler\u2019s prime-generating polynomial',
              def: '$f(n) = n^2 + n + 41$: prime for every $n = 0, 1, \\dots, 39$ (Euler, 1772), then $f(40) = 1681 = 41^2$ — the monument to "finite checks never prove a for-all".',
            },
            {
              term: 'No-return lemma',
              def: '$S^k(n) \\ne n$ for every $n \\ge 1$, $k \\ge 1$ — proved by induction on the start (base: axiom (iv); step: injectivity strips one $S$). The staircase never loops; trichotomy\u2019s engine.',
            },
          ],
        },
        { kind: 'heading', text: 'Induction at work I: the sum formulas' },
        {
          kind: 'para',
          text: 'The engine\u2019s first assignments are the formulas Foundation Mathematics earned by pattern. Each proof has the same skeleton — verify the base, assume the statement at $k$ (the **inductive hypothesis**), drive the statement to $k + 1$ — and each algebraic move below is a plain, checkable identity. First, the sum that Gauss paired as a schoolboy:',
        },
        {
          kind: 'derivation',
          title: 'The sum of the first n natural numbers',
          statement:
            'Claim: for every $n \\ge 1$,\\; $1 + 2 + \\cdots + n = \\dfrac{n(n+1)}{2}$. Foundation Mathematics Lesson 11.2 found this by pairing; induction now *proves* it from nothing but arithmetic.',
          steps: [
            {
              label: 'Base case: n = 1',
              formula: '1 + \\cdots + 1 = 1 = \\frac{1 \\times 2}{2}',
              explanation:
                'The left side is just $1$; the right side evaluates to $1$. The first domino is down — no hypothesis needed, just arithmetic.',
            },
            {
              label: 'Assume the inductive hypothesis',
              formula: '1 + 2 + \\cdots + k = \\frac{k(k+1)}{2} \\quad \\text{for an arbitrary } k \\ge 1',
              explanation:
                'This is the licensed assumption: the statement at *some* arbitrary stopping point $k$. Not at every point — at one unnamed point, which is all the step requires.',
            },
            {
              label: 'Add the next number to both sides',
              formula: '1 + 2 + \\cdots + k + (k+1) = \\frac{k(k+1)}{2} + (k+1)',
              explanation:
                'The left side is exactly the sum at $k + 1$ — the sum at $k$ with one more term appended. Whatever the new sum is, it equals the old sum plus $k + 1$.',
            },
            {
              label: 'Reorganise the right side',
              formula: '\\frac{k(k+1)}{2} + (k+1) = \\frac{k(k+1) + 2(k+1)}{2} = \\frac{(k+1)(k+2)}{2}',
              explanation:
                'One factoring move: $k(k+1) + 2(k+1) = (k+1)(k+2)$ — both terms share the factor $(k+1)$. Check the shape: the new right side is exactly the closed form with $n = k + 1$.',
            },
            {
              label: 'Read the conclusion',
              formula: '1 + 2 + \\cdots + (k+1) = \\frac{(k+1)(k+2)}{2} = P(k+1)',
              explanation:
                'The statement at $k + 1$ holds *whenever* the statement at $k$ holds. Since the base held at $1$, the domino chain runs to every number — the formula is proved, forever.',
            },
          ],
          result:
            '$1 + 2 + \\cdots + n = \\dfrac{n(n+1)}{2}$ for every natural number $n$ — verified at $n = 10$ ($55$) and $n = 100$ ($5050$), the Gauss pairing\u2019s answer, now standing on proof rather than pattern.',
        },
        {
          kind: 'para',
          text: 'The same skeleton, run twice more, retires two more pattern-guessed formulas — the odd sums whose square picture Foundation Mathematics Lesson 11.1 drew as gnomons wrapping the squares, and the geometric sum that will run every base-conversion in chapter 3:',
        },
        {
          kind: 'derivation',
          title: 'The odd sums land on the squares',
          statement:
            'Claim: for every $n \\ge 1$,\\; $1 + 3 + 5 + \\cdots + (2n - 1) = n^2$ — the sum of the first $n$ odd numbers is the square of the count.',
          steps: [
            {
              label: 'Base case: n = 1',
              formula: '1 = 1^2',
              explanation:
                'The first odd number alone is $1$, and $1^2 = 1$. Down goes the first domino.',
            },
            {
              label: 'Assume the inductive hypothesis',
              formula: '1 + 3 + \\cdots + (2k - 1) = k^2',
              explanation:
                'The sum of the first $k$ odd numbers is $k^2$, for an arbitrary $k$.',
            },
            {
              label: 'Append the next odd number',
              formula: '1 + 3 + \\cdots + (2k-1) + (2k+1) = k^2 + (2k + 1)',
              explanation:
                'The odd after the $k$-th is $(2k + 1)$ — two more than $2k - 1$, keeping the run of odds consecutive.',
            },
            {
              label: 'Recognise the algebra',
              formula: 'k^2 + 2k + 1 = (k+1)^2',
              explanation:
                'The expansion of the next square. This is the *entire* reason the pattern exists: each gnomon of $2k + 1$ counters wraps the $k$-square into the $(k+1)$-square — Foundation Mathematics Lesson 11.1\u2019s picture, now an identity.',
            },
            {
              label: 'Conclude',
              formula: '1 + 3 + \\cdots + (2k + 1) = (k+1)^2 = P(k+1)',
              explanation:
                'The statement at $k + 1$ follows from the statement at $k$; the base held; the chain is covered end to end.',
            },
          ],
          result:
            'The first $n$ odd numbers always sum to $n^2$: the partial sums walk $1, 4, 9, 16, 25, 36, \\dots$ — the squares, proved one gnomon at a time.',
        },
        {
          kind: 'derivation',
          title: 'The geometric sum: powers of two, one short',
          statement:
            'Claim: for every $n \\ge 1$,\\; $1 + 2 + 4 + \\cdots + 2^{n-1} = 2^n - 1$ — doubling never catches its own tail.',
          steps: [
            {
              label: 'Base case: n = 1',
              formula: '1 = 2^1 - 1',
              explanation:
                'The sum\u2019s first term is $1$; the closed form gives $2^1 - 1 = 1$. Base down.',
            },
            {
              label: 'Assume the inductive hypothesis',
              formula: '1 + 2 + \\cdots + 2^{k-1} = 2^k - 1',
              explanation:
                'The sum of the first $k$ powers of two is one less than the next power — assumed for arbitrary $k$.',
            },
            {
              label: 'Append the next power',
              formula: '1 + 2 + \\cdots + 2^{k-1} + 2^{k} = (2^k - 1) + 2^{k}',
              explanation:
                'The next term after $2^{k-1}$ is $2^k$ — the powers double at each rung.',
            },
            {
              label: 'Collect the powers',
              formula: '(2^k - 1) + 2^k = 2 \\cdot 2^k - 1 = 2^{k+1} - 1',
              explanation:
                'Two copies of $2^k$ are $2^{k+1}$; the stray $-1$ rides along. Exactly the closed form at $k + 1$.',
            },
            {
              label: 'Conclude',
              formula: '1 + 2 + \\cdots + 2^{k} = 2^{k+1} - 1 = P(k+1)',
              explanation:
                'Step verified; base verified; every $n$ covered. The sum of the first ten powers is $1023 = 2^{10} - 1$, and the legend\u2019s full chessboard — doubling through all $64$ squares — piles up $2^{64} - 1 = 18446744073709551615$ grains: a number induction underwrites without listing a single one of them.',
            },
          ],
          result:
            '$1 + 2 + 4 + \\cdots + 2^{n-1} = 2^n - 1$ for every $n$ — the engine behind binary naming in chapter 3, and the arithmetic inside every "doubling" story ever told.',
        },
        {
          kind: 'table',
          caption: 'The showcased proofs at a glance — every row swept by the chapter\u2019s verify script',
          head: ['Claim', 'Base check', 'The step\u2019s one move', 'Swept'],
          rows: [
            ['$1 + 2 + \\cdots + n = \\frac{n(n+1)}{2}$', '$1 = \\frac{1 \\times 2}{2}$ ✓', '$\\frac{k(k+1)}{2} + (k+1) = \\frac{(k+1)(k+2)}{2}$', '$n = 1..200$'],
            ['$1 + 3 + \\cdots + (2n-1) = n^2$', '$1 = 1^2$ ✓', '$k^2 + (2k+1) = (k+1)^2$', '$n = 1..200$'],
            ['$1 + 2 + 4 + \\cdots + 2^{n-1} = 2^n - 1$', '$1 = 2^1 - 1$ ✓', '$2(2^k - 1) + 1 = 2^{k+1} - 1$', '$n = 1..40$'],
            ['$9 \\mid (10^n - 1)$', '$10^1 - 1 = 9$ ✓', '$10(10^k - 1) + 9$', '$n = 1..30$'],
            ['$n^2 + n + 41$ prime?', 'prime for $n = 0..39$', '— none exists —', 'fails at $n = 40$'],
          ],
        },
        { kind: 'heading', text: 'Induction at work II: divisibility claims' },
        {
          kind: 'para',
          text: 'A second family suits induction perfectly: claims of the form "such-and-such always leaves remainder zero". Foundation Mathematics Lesson 3.1 banked the *rule* — a number and its digit sum agree mod 9 — and the digit-sum reflex leaned on facts like $999 = 9 \\times 111$ being divisible. Why is *every* number of the form $10^n - 1$ — every run of nines — a multiple of 9? Watch the step build divisibility out of divisibility:',
        },
        {
          kind: 'derivation',
          title: 'Every run of nines is a multiple of nine',
          statement:
            'Claim: for every $n \\ge 1$, $9$ divides $10^n - 1$ — the numbers $9, 99, 999, 9999, \\dots$ are all multiples of $9$.',
          steps: [
            {
              label: 'Base case: n = 1',
              formula: '10^1 - 1 = 9 = 9 \\times 1',
              explanation:
                'One nine: divisible, visibly. Base down.',
            },
            {
              label: 'Assume the inductive hypothesis',
              formula: '10^k - 1 = 9m \\quad \\text{for some whole number } m',
              explanation:
                'The $k$-nine number $99 \\cdots 9$ is nine times something. This is the hypothesis to be *used*, not re-proved.',
            },
            {
              label: 'Build the next number from the old one',
              formula: '10^{k+1} - 1 = 10 \\times 10^k - 1 = 10(10^k - 1) + 9',
              explanation:
                'The algebra that powers the whole family: peel off one factor of 10, then patch back 9. Check it on the left: $10 \\times 10^k - 10 + 9 = 10^{k+1} - 1$ ✓.',
            },
            {
              label: 'Feed in the hypothesis',
              formula: '10(10^k - 1) + 9 = 10 \\times 9m + 9 = 9(10m + 1)',
              explanation:
                'Both summands are multiples of $9$ — the first *by the hypothesis*, the second outright. Divisibility has been manufactured from divisibility.',
            },
            {
              label: 'Conclude',
              formula: '10^{k+1} - 1 = 9(10m + 1) \\;\\Rightarrow\\; 9 \\mid (10^{k+1} - 1) = P(k+1)',
              explanation:
                'The $(k+1)$-nine number is nine times the whole number $10m + 1$. With the base, the chain runs: every run of nines whatever — $999 = 9 \\times 111$, $9999 = 9 \\times 1111$, and onward without end — is a multiple of $9$. This is the fact *fm-divisibility-and-its-tests* leaned on; here is its proof.',
            },
          ],
          result:
            '$9$ divides $10^n - 1$ for every $n \\ge 1$ — the digit-sum test\u2019s deep foundation, proved with one hypothesis and one patch.',
        },
        {
          kind: 'example',
          title: 'A step that proves too much: the "even" trap, dissected',
          steps: [
            'Take $P(n)$: "$n^2 + n + 1$ is even", and let us try to run induction — honestly, and watch where it dies.',
            'Check the base first, as the principle demands: $P(1)$ says $1^2 + 1 + 1 = 3$ is even. It is not. The base fails — the first domino stands.',
            'Now, the strange part: the *step* is impeccable. Assume $k^2 + k + 1$ even; then $(k+1)^2 + (k+1) + 1 = k^2 + 3k + 3 = (k^2 + k + 1) + 2k + 2$ — an even number plus the even quantity $2k + 2$ — hence even.',
            'So the implication $P(k) \\Rightarrow P(k+1)$ is valid for every $k$, the base is false, and the conclusion "all $n$" is false: in fact $k(k+1)$ is even for every $k$ (consecutive numbers), so $k^2 + k + 1$ is odd for every $k$ — the verify script swept this through $n = 200$.',
            'Hence the diagnosis that examiners grade: a valid step with a false base is a chain of dominoes floating above the ground — no first push, no conclusion. Both conditions, or nothing.',
          ],
        },
        { kind: 'heading', text: 'The discipline of doubt: finite checks never prove "for all"' },
        {
          kind: 'para',
          text: 'If induction feels laborious next to "just check some cases", this subsection is the antidote. In 1772 Euler noticed that the polynomial $n^2 + n + 41$ hands back a prime for every input in sight: $n = 0$ gives $41$, $n = 1$ gives $43$, $n = 2$ gives $47$, and the primes keep coming — $40$ consecutive successes, through $n = 39$ (whose value $1601$ is itself prime). No polynomial known today does better. And yet the story ends at the very next input: at $n = 40$ the formula produces $40^2 + 40 + 41 = 1681 = 41 \\times 41$ — a perfect square, composite, the run dead. Forty verified cases, and the forty-first betrays.',
        },
        {
          kind: 'example',
          title: 'Euler’s 40 primes — and the 41st value',
          steps: [
            'Tabulate the run\u2019s opening: $n = 0, 1, 2, 3, 4, 5, 6, 7, 8, 9$ give $41, 43, 47, 53, 61, 71, 83, 97, 113, 131$ — every one prime (the verify script re-tested all forty by trial division).',
            'The pattern whispers "always prime" — exactly the whisper induction exists to interrogate.',
            'Now, the untested input next door: $n = 40$ gives $40^2 + 40 + 41 = 1600 + 81 = 1681$.',
            'Factor it: $1681 = 41 \\times 41$ — since $41^2 = 1681$, the value is composite.',
            'Hence: no finite run of checks, however long — not $40$, not $40$ million — settles a claim about *every* number. The step of an induction proof is the only licensed leap from "some" to "all", and Euler\u2019s polynomial is the monument to why.',
          ],
        },
        {
          kind: 'para',
          text: 'The two-lesson dance is thus complete, and its division of labour worth naming. *Patterns* (Foundation Mathematics ch. 11) find the candidate — the formula, the cycle, the rule. *Induction* (this lesson) promotes the candidate to a theorem — or, as with Euler\u2019s polynomial, exposes it. Neither step is optional: guessing without proving publishes accidents, and proving without a guess has nothing to aim at. Professional mathematics runs on the handshake between the two.',
        },
        { kind: 'heading', text: 'Repairing Lesson 1.1\u2019s promises: the no-return lemma' },
        {
          kind: 'para',
          text: 'Lesson 1.1 proved that the chain *from 1* never repeats, and left two promissory notes stamped "needs induction": that no *other* part of the line loops back either (the engine behind trichotomy), and that nothing hides between neighbours. Both notes fall to one short induction — the first proof in this book whose statement quantifies over two variables at once.',
        },
        {
          kind: 'derivation',
          title: 'The no-return lemma: the staircase never loops',
          statement:
            'Claim: for every natural number $n \\ge 1$ and every $k \\ge 1$, $S^k(n) \\ne n$ — starting anywhere, following successors $k$ times never brings you home. (Induction on $n$, the *starting point*.)',
          steps: [
            {
              label: 'Base case: n = 1',
              formula: 'S^k(1) = S\\bigl(S^{k-1}(1)\\bigr) \\;\\text{ is a successor}; \\quad 1 \\text{ is nobody\u2019s successor}',
              explanation:
                'For any $k \\ge 1$, the point $S^k(1)$ is by construction the successor of something. Axiom (iv) says $1$ is not a successor of anything. One number cannot wear both descriptions — so $S^k(1) \\ne 1$. The first rung is safe, using only the two axioms Lesson 1.1 flagged as "shape".',
            },
            {
              label: 'Assume the inductive hypothesis',
              formula: 'S^k(n) \\ne n \\quad \\text{for every } k \\ge 1',
              explanation:
                'Assumed for an arbitrary starting point $n$: from $n$, no number of successor steps ever returns to $n$. Note the hypothesis is itself a "for every $k$" statement — this is still weak induction (one assumed rung), just a rung with internal structure.',
            },
            {
              label: 'Target the next starting point, and suppose it fails',
              formula: '\\text{suppose } S^k(S(n)) = S(n) \\text{ for some } k \\ge 1',
              explanation:
                'For contradiction: some number of steps from $S(n)$ lands back on $S(n)$. Since $S^k(S(n))$ means $k + 1$ applications of $S$ from $n$, this reads $S^{k+1}(n) = S(n)$.',
            },
            {
              label: 'Strip one successor, by injectivity',
              formula: 'S^{k+1}(n) = S(n) \\;\\Rightarrow\\; S\\bigl(S^k(n)\\bigr) = S(n) \\;\\Rightarrow\\; S^k(n) = n',
              explanation:
                'Both sides are successors of something: the left is $S$ applied to $S^k(n)$, the right is $S$ applied to $n$. Axiom (iii) — successors never merge — cancels the outer $S$ from both sides, leaving $S^k(n) = n$ with the same $k \\ge 1$.',
            },
            {
              label: 'Contradict the hypothesis, and conclude',
              formula: 'S^k(n) = n \\quad \\text{contradicts the inductive hypothesis} \\;\\Rightarrow\\; S^k(S(n)) \\ne S(n) = P(n + 1)',
              explanation:
                'The failure at start-point $S(n)$ would force a failure at start-point $n$ — which never exists. The step is proved; with the base, induction hands over the full lemma: from *any* starting number, the successors never return home.',
            },
          ],
          result:
            'The number line is a staircase with no loops: $S^k(n) \\ne n$ for all $n \\ge 1$, $k \\ge 1$. Trichotomy\u2019s engine is now real — a "walk" that never returns cannot produce two contradictory verdicts.',
        },
        {
          kind: 'para',
          text: 'The neighbour promise follows immediately, and it is worth writing out because it is the first corollary *this book* earns: between $n$ and $S(n)$ there is no third natural number. Suppose $b$ sat strictly between — then $n < b$ gives $b = S^j(n)$ with $j \\ge 1$, and $b < S(n)$ gives $S(n) = S^m(b)$ with $m \\ge 1$. Splicing the runs (transitivity\u2019s concatenation, Lesson 1.1): $S(n) = S^{j+m}(n) = S\\bigl(S^{j+m-1}(n)\\bigr)$, and injectivity strips the outer $S$: $n = S^{j+m-1}(n)$ with $j + m - 1 \\ge 1$ — a return to $n$ after a positive number of steps, which the no-return lemma forbids. The seats of the number line are packed: each number touches its neighbours with nothing between.',
        },
        {
          kind: 'para',
          text: 'A closing scope note, so the tool\u2019s edges are visible. Induction *verifies* statements; it does not *find* them — the guess is patterns\u2019 job, as the Euler story warned. It proves statements already nailed to the natural numbers; making *new* numbers (zero, negatives, fractions) or defining operations by "keep applying $S$" — recursion — is the next lesson\u2019s business, together with induction\u2019s stronger cousin (assume not just $P(k)$ but *all* of $P(1), \\dots, P(k)$) and the least-number principle, the well-ordering engine that powers the division algorithm of chapter 2. The domino you have today is the simplest one; it is astonishing how far it already reaches.',
        },
        { kind: 'heading', text: 'Check yourself' },
        {
          kind: 'quiz',
          items: [
            {
              q: 'Every induction proof contains exactly two verified things. Which pair?',
              options: [
                'A base case and the inductive step',
                'Many worked examples and a plausible pattern',
                'A formula and a matching figure',
                'The inductive step, verified twice for safety',
              ],
              answer: 0,
              explain:
                'Base case $P(1)$ + step $P(k) \\Rightarrow P(k+1)$ — the two clauses of axiom (v). Option (b) is the pattern stage that *finds* candidates (Foundation Mathematics ch. 11) but never certifies them — Euler\u2019s polynomial passed 40 such checks. Option (d) is the classic misreading: re-verifying the step changes nothing if the base is missing, as the "even" trap shows.',
            },
            {
              q: 'In the induction proof of $1 + 2 + \\cdots + n = \\frac{n(n+1)}{2}$, the inductive step must establish:',
              options: [
                'that the formula holds when $n = 1$',
                'that $\\frac{k(k+1)}{2} + (k+1) = \\frac{(k+1)(k+2)}{2}$, taking the statement from $k$ to $k + 1$',
                'that the formula holds when $n = 100$',
                'that Gauss\u2019s pairing argument was correct',
              ],
              answer: 1,
              explain:
                'The step\u2019s whole job: assume the formula at an arbitrary $k$ and derive it at $k + 1$ — appending the term $k + 1$ and factoring. Option (a) is the base case, not the step. Option (c) is one more data point — worth nothing toward "all $n$" (Euler\u2019s lesson). Option (d) proves a *different* route to the same formula; induction must stand on its own two clauses.',
            },
            {
              q: 'Euler\u2019s polynomial $n^2 + n + 41$ is prime for every $n$ from $0$ to $39$. The value at $n = 40$ teaches that:',
              options: [
                'the polynomial is prime forever after $40$ as well',
                'Euler made an arithmetic slip at $n = 40$',
                'no finite run of checks, however long, proves a claim about every number',
                'induction cannot be applied to statements about primes',
              ],
              answer: 2,
              explain:
                '$f(40) = 1681 = 41 \\times 41$ — composite — after $40$ consecutive prime outputs. The moral is the discipline of this lesson: verification accumulates evidence; only the base-plus-step structure certifies. Option (a): the run does not resume — a perfect square can never be prime, and many later values fail too. Option (b): the arithmetic is exactly right, which is the point. Option (d): induction handles primality fine (this chapter\u2019s exercises prove divisibility facts by it).',
            },
            {
              q: '$P(n)$: "$n^2 + n + 1$ is even." The implication $P(k) \\Rightarrow P(k+1)$ is valid for every $k$, yet $P(1) = 3$ is odd. Conclusion?',
              options: [
                'The valid step alone settles the claim',
                'A valid step with a false base proves nothing — the base is mandatory',
                'The step must contain a hidden algebra error',
                'Evenness claims are unsuitable for induction',
              ],
              answer: 1,
              explain:
                'This is the floating-chain wreck: without the first push, a perfect step mechanism transmits nothing. In truth $P(n)$ is false for every $n$ — $k(k+1)$ is always even, so $k^2 + k + 1$ is always odd — so the step, though valid, carries only falsehoods. Option (c): the algebra is airtight ($(k^2 + k + 1) + 2k + 2$), which is precisely what makes the example instructive. Option (d): no — the geometric and divisibility proofs are the counterexample.',
            },
            {
              q: 'The no-return lemma ($S^k(n) \\ne n$ for $k \\ge 1$) is proved by induction on the starting point $n$. Its inductive step strips one $S$ off a supposed failure using:',
              options: [
                'axiom (ii), the existence of successors',
                'the division algorithm of chapter 2',
                'axiom (iv), $1$ is nobody\u2019s successor',
                'axiom (iii), injectivity — equal successors $S^{k+1}(n) = S(n)$ force $S^k(n) = n$',
              ],
              answer: 3,
              explain:
                'The step\u2019s single algebraic move: from $S^{k+1}(n) = S(n)$, injectivity cancels one $S$ from each side, leaving $S^k(n) = n$ — the very thing the hypothesis forbids. Option (a) guarantees the walk exists but cannot cancel anything. Option (b) is a later chapter\u2019s theorem — invoking it here would be circular. Option (c) is the *base case*\u2019s engine (it protects the rung $n = 1$), not the step\u2019s.',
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
                  q: 'For the sum formula $1 + 2 + \\cdots + n = \\frac{n(n+1)}{2}$: verify the base case at $n = 1$, then walk the step by hand at $k = 4$ (check $10 + 5 = 15$ against the closed form at $5$).',
                  solution: [
                    'Base: the left side at $n = 1$ is just $1$; the right side is $\\frac{1 \\times 2}{2} = 1$. Equal — the base holds.',
                    'At $k = 4$ the sum is $1 + 2 + 3 + 4 = 10$, and the closed form agrees: $\\frac{4 \\times 5}{2} = 10$.',
                    'Walk the step: append the next number, $5$: $10 + 5 = 15$.',
                    'Check the closed form at $5$: $\\frac{5 \\times 6}{2} = 15$ ✓ — the step\u2019s promise, cashed at one concrete rung.',
                    'Hence base ✓ and step ✓ (the algebra $\\frac{k(k+1)}{2} + (k+1) = \\frac{(k+1)(k+2)}{2}$ was proved in the derivation and swept to $200$).',
                  ],
                  answer: 'Base: 1 = 1·2/2 ✓; step at k = 4: 10 + 5 = 15 = 5·6/2 ✓',
                  figures: [
                    {
                      caption:
                        'The step at k = 4, drawn as area: the four amber bars stack to 10 — the hypothesis cashed at one rung — and appending the green bar of height 5 lands the total on 15, which is exactly the closed form at 5: 5 × 6 / 2 = 15. Each new term is one new bar; the closed form reads the same staircase off its width times height, halved.',
                      svg: `<svg viewBox="0 0 560 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bar staircase of the sum one through five: four amber bars of heights one two three four totalling ten, plus a green bar of height five appended, total fifteen, which equals five times six over two">
  ${(() => {
    const H = [1, 2, 3, 4, 5], W = 42, GAP = 10, X0 = 40, BASE = 170, SC = 24;
    let out = '';
    H.forEach((h, i) => {
      const x = X0 + i * (W + GAP), bh = h * SC, last = i === 4;
      out += `<rect x="${x}" y="${BASE - bh}" width="${W}" height="${bh}" fill="${last ? '#16a34a' : '#fef3c7'}" fill-opacity="${last ? '0.85' : '1'}" stroke="${last ? '#166534' : '#f59e0b'}" stroke-width="1.6"/>`;
      out += last
        ? `<text x="${x + W / 2}" y="${BASE - bh + 18}" font-size="11.5" font-weight="700" fill="#fffdf5" text-anchor="middle">${h}</text>`
        : `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x + W / 2}" y="${BASE - bh + 16}" font-size="11.5" fill="#b45309" text-anchor="middle">${h}</text>`;
    });
    out += `<line x1="28" y1="${BASE}" x2="302" y2="${BASE}" stroke="currentColor" stroke-width="1.3"/>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="139" y="194" font-size="12.5" fill="#b45309" text-anchor="middle">1 + 2 + 3 + 4 = 10</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="264" y="194" font-size="12.5" font-weight="700" fill="#166534" text-anchor="middle">+ 5 → 15</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="280" y="218" font-size="13" font-weight="700" fill="#166534" text-anchor="middle">the closed form at 5: 5 × 6 / 2 = 15 ✓</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="280" y="28" font-size="12.5" fill="currentColor" opacity="0.8" text-anchor="middle">the step at k = 4, drawn as area: 4 bars stack to 10, the appended 5-bar lands on 15</text>`;
    return out;
  })()}
</svg>`,
                    },
                  ],
                },
                {
                  q: 'For "the sum of the first $n$ odd numbers is $n^2$": verify the base case and the first two dominoes ($n = 2$ and $n = 3$) by direct arithmetic.',
                  solution: [
                    'Base: $n = 1$: the first odd number is $1$, and $1^2 = 1$ ✓.',
                    'First domino: $n = 2$: $1 + 3 = 4 = 2^2$ ✓.',
                    'Second domino: $n = 3$: $1 + 3 + 5 = 9 = 3^2$ ✓.',
                    'Notice each new odd lands on the next square — the gnomon picture of Foundation Mathematics Lesson 11.1, and the pattern the derivation proved for all $n$.',
                    'Hence the base and the first two rungs hold, exactly as the proof predicts.',
                  ],
                  answer: '1 = 1² ✓; 1 + 3 = 4 = 2² ✓; 1 + 3 + 5 = 9 = 3² ✓',
                  figures: [
                    {
                      caption:
                        'The first three dominoes of the odd-sum proof, drawn: each square shows the previous square (neutral cells) wrapped in an amber L — the gnomon of 1, 3, then 5 counters. The counts under the squares are the partial sums 1, 4, 9 — exactly this question’s three checks, and exactly why the step k² + (2k + 1) = (k + 1)² holds at every rung.',
                      svg: `<svg viewBox="0 0 760 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three square grids: one cell for 1 equals 1 squared; a two-by-two grid whose amber L of three cells makes 1 plus 3 equals 4 equals 2 squared; a three-by-three grid whose amber L of five cells makes 1 plus 3 plus 5 equals 9 equals 3 squared">
  ${(() => {
    const CELL = 24, Y0 = 56;
    const sq = [{ k: 1, x: 110 }, { k: 2, x: 196 }, { k: 3, x: 306 }];
    let out = '';
    for (const s of sq) {
      for (let r = 0; r < s.k; r++)
        for (let c = 0; c < s.k; c++) {
          const gnomon = r === 0 || c === 0;
          out += `<rect x="${s.x + c * CELL}" y="${Y0 + r * CELL}" width="${CELL}" height="${CELL}" ${gnomon ? 'fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"' : 'fill="none" stroke="currentColor" stroke-width="1" opacity="0.55"'}/>`;
        }
      out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${s.x + 12}" y="${Y0 + 16.5}" font-size="11.5" font-weight="700" fill="#b45309" text-anchor="middle">+${2 * s.k - 1}</text>`;
      out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${s.x + 12 * s.k}" y="152" font-size="13" fill="currentColor" text-anchor="middle">${s.k === 1 ? '1 = 1²' : s.k === 2 ? '1 + 3 = 2²' : '1 + 3 + 5 = 3²'}</text>`;
    }
    return out;
  })()}
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="430" y="80" font-size="13" font-weight="700" fill="currentColor">the partial sums land on the squares:</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="430" y="104" font-size="12.5" fill="currentColor">1, 4, 9, … — each new odd count wraps</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="430" y="126" font-size="12.5" fill="currentColor">the previous square in an L of counters:</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="430" y="148" font-size="12.5" fill="currentColor">that L is the gnomon, drawn amber.</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="430" y="178" font-size="12.5" font-weight="700" fill="#166534">the step, drawn: k² + (2k+1) = (k+1)²</text>
</svg>`,
                    },
                  ],
                },
              ],
            },
            {
              level: 'L2',
              questions: [
                {
                  q: 'Prove by induction: $2 + 4 + 6 + \\cdots + 2n = n(n + 1)$ for every $n \\ge 1$.',
                  solution: [
                    'Base: $n = 1$: the left side is $2$; the right side is $1 \\times 2 = 2$ ✓.',
                    'Now, assume the inductive hypothesis: $2 + 4 + \\cdots + 2k = k(k + 1)$ for arbitrary $k \\ge 1$.',
                    'Append the next even number, $2k + 2$: the sum becomes $k(k+1) + (2k + 2)$.',
                    'Factor: $k(k+1) + 2(k+1) = (k+1)(k+2)$ — both terms share $(k+1)$.',
                    'That is exactly the closed form at $k + 1$: $(k+1)((k+1)+1)$ ✓.',
                    'Hence the step; with the base, the formula holds for every $n$. Instance: $2 + 4 + \\cdots + 14 = 56 = 7 \\times 8$ ✓.',
                  ],
                  answer: '2 + 4 + ⋯ + 2n = n(n + 1), proved for all n ≥ 1',
                },
                {
                  q: 'Prove by induction that the sum of the first $n$ odd numbers is $n^2$, and state where the proof uses that consecutive odds differ by exactly $2$.',
                  solution: [
                    'Base: $n = 1$: $1 = 1^2$ ✓.',
                    'Now, assume $1 + 3 + \\cdots + (2k - 1) = k^2$ for arbitrary $k$.',
                    'Append the next odd number, $2k + 1$: the sum becomes $k^2 + 2k + 1$.',
                    'Recognise the square: $k^2 + 2k + 1 = (k + 1)^2$ — exactly the statement at $k + 1$.',
                    'Hence the step; with the base, the claim holds for every $n \\ge 1$.',
                    'Where difference $2$ entered: the next odd after $2k - 1$ is $2k + 1$ *because* consecutive odds differ by $2$ — the append move in the step is licensed by it.',
                    'This is the proof behind the gnomon wrapping of Foundation Mathematics Lesson 11.1: each odd count of counters wraps the previous square.',
                  ],
                  answer: 'Σ(2k − 1) = n² for all n ≥ 1; the ±2 difference licenses each append',
                },
                {
                  q: 'Prove by induction: $9$ divides $10^n - 1$ for every $n \\ge 1$. Then use $n = 6$ to confirm $999999 = 9 \\times 111111$.',
                  solution: [
                    'Base: $n = 1$: $10^1 - 1 = 9 = 9 \\times 1$ ✓.',
                    'Now, assume $10^k - 1 = 9m$ for some whole number $m$ (the inductive hypothesis).',
                    'Build the next: $10^{k+1} - 1 = 10(10^k - 1) + 9$ — peel a factor of ten, patch back nine.',
                    'Feed the hypothesis in: $10 \\times 9m + 9 = 9(10m + 1)$ — divisible by $9$ ✓.',
                    'Hence the step; with the base, every run of nines is a multiple of nine.',
                    'Instance at $n = 6$: $10^6 - 1 = 999999 = 9 \\times 111111$ ✓ (the digit-sum test of Foundation Mathematics Lesson 3.1, standing on its proof).',
                  ],
                  answer: '9 | (10ⁿ − 1) for all n ≥ 1; 999999 = 9 × 111111',
                  figures: [
                    {
                      caption:
                        'The step of the divisibility proof as a machine: the hypothesis (the k-nine number equals 9 × m) is peeled by a factor of ten, patched back with nine, and lands as 9 × (10m + 1) — a multiple of 9 built from a multiple of 9. The n = 6 instance cashes it: 999999 = 10 × 99999 + 9 = 9 × 111111.',
                      svg: `<svg viewBox="0 0 760 196" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flow of the inductive step: the hypothesis box the k-nine number equals nine m, an arrow times ten into the box ten times the hypothesis equals ninety m, an arrow plus nine into the green box ninety m plus nine equals nine times ten m plus one">
  <defs>
    <marker id="pp-arrow" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#f59e0b"/></marker>
  </defs>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="26" font-size="12.5" fill="currentColor" opacity="0.8" text-anchor="middle">the inductive step, drawn: peel a factor of ten, patch back nine</text>
  <rect x="24" y="48" width="200" height="56" rx="9" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <rect x="264" y="48" width="200" height="56" rx="9" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <rect x="504" y="48" width="232" height="56" rx="9" fill="none" stroke="#16a34a" stroke-width="1.8"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="124" y="70" font-size="11.5" fill="currentColor" opacity="0.75" text-anchor="middle">the inductive hypothesis</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="124" y="90" font-size="13" font-weight="600" fill="currentColor" text-anchor="middle">the k-nine number = 9m</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="364" y="70" font-size="11.5" fill="currentColor" opacity="0.75" text-anchor="middle">peel a factor of ten</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="364" y="90" font-size="13" font-weight="600" fill="currentColor" text-anchor="middle">ten × (9m) = 90m</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="620" y="70" font-size="11.5" fill="#166534" opacity="0.85" text-anchor="middle">patch back nine — both parts divisible</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="620" y="90" font-size="13" font-weight="600" fill="#166534" text-anchor="middle">90m + 9 = 9(10m + 1)</text>
  <g stroke="#f59e0b" stroke-width="1.8">
    <line x1="228" y1="76" x2="258" y2="76" marker-end="url(#pp-arrow)"/>
    <line x1="468" y1="76" x2="498" y2="76" marker-end="url(#pp-arrow)"/>
  </g>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="243" y="64" font-size="12" fill="#b45309" text-anchor="middle">× 10</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="483" y="64" font-size="12" fill="#b45309" text-anchor="middle">+ 9</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="146" font-size="13" font-weight="700" fill="#166534" text-anchor="middle">the (k+1)-nine number is 9 × (10m + 1) — divisibility manufactured from divisibility</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="172" font-size="11.5" fill="currentColor" opacity="0.75" text-anchor="middle">instance n = 6: 999999 = 10 × 99999 + 9 = 9 × 111111 ✓</text>
</svg>`,
                    },
                  ],
                },
              ],
            },
            {
              level: 'L3',
              questions: [
                {
                  q: 'Prove by induction: $n < 2^n$ for every $n \\ge 1$.',
                  solution: [
                    'Base: $n = 1$: $1 < 2 = 2^1$ ✓.',
                    'Now, assume $k < 2^k$ for arbitrary $k \\ge 1$ (the inductive hypothesis).',
                    'Double both sides: $2k < 2^{k+1}$ — doubling preserves strict inequality.',
                    'And $2k = k + k \\ge k + 1$, since $k \\ge 1$; so $k + 1 \\le 2k < 2^{k+1}$.',
                    'Chain the inequalities: $k + 1 < 2^{k+1}$ — exactly the statement at $k + 1$.',
                    'Hence the step; with the base, $n < 2^n$ for every $n$. Instance: $7 < 128 = 2^7$ ✓ — and the gap only widens from there.',
                  ],
                  answer: 'n < 2ⁿ for every n ≥ 1 (the step needs only k ≥ 1)',
                  figures: [
                    {
                      caption:
                        'Why the step has room to spare, drawn to scale: at every rung the amber bar (n) is dwarfed by the teal bar (2ⁿ) — 1 < 2, 2 < 4, 3 < 8, …, 7 < 128 — and the gap (2ⁿ − n: 1, 2, 5, 12, 27, 58, 121) grows at every rung. The step\u2019s move k + 1 ≤ 2k only ever needs k ≥ 1, and the picture shows why: the doubling bar has already outgrown the counting bar by the very first rung.',
                      svg: `<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Paired bar chart for n from one to seven: a short amber bar for n beside a tall teal bar for two to the n, the teal bars doubling while the amber bars crawl, so the gap widens every rung">
  ${(() => {
    const N = [1, 2, 3, 4, 5, 6, 7], MAX = 128, H = 170, X0 = 40, BASE = 200, BW = 20, PGAP = 12, SC = H / MAX;
    let out = '';
    N.forEach((n, i) => {
      const x = X0 + i * (2 * BW + 20 + PGAP), hn = Math.max(n * SC, 3), hp = 2 ** n * SC;
      out += `<rect x="${x}" y="${BASE - hn}" width="${BW}" height="${hn}" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>`;
      out += `<rect x="${x + BW + 6}" y="${BASE - hp}" width="${BW}" height="${hp}" fill="#0f766e" fill-opacity="0.85" stroke="#0f766e" stroke-width="1.5"/>`;
      out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x + BW / 2}" y="${BASE + 16}" font-size="11" fill="#b45309" text-anchor="middle">${n}</text>`;
      out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x + BW + 6 + BW / 2}" y="${BASE - hp - 6}" font-size="10.5" fill="#0f766e" text-anchor="middle">${2 ** n}</text>`;
    });
    out += `<line x1="26" y1="${BASE}" x2="${X0 + 7 * (2 * BW + 20 + PGAP) - 12}" y2="${BASE}" stroke="currentColor" stroke-width="1.3"/>`;
    out += `<rect x="40" y="30" width="13" height="13" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.4"/>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="60" y="41" font-size="12" fill="#b45309" text-anchor="start">amber = n</text>`;
    out += `<rect x="150" y="30" width="13" height="13" fill="#0f766e" fill-opacity="0.85" stroke="#0f766e" stroke-width="1.4"/>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="170" y="41" font-size="12" fill="#0f766e" text-anchor="start">teal = 2ⁿ</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="40" y="63" font-size="12.5" font-weight="700" fill="#166534" text-anchor="start">the gap 2ⁿ − n widens every rung: 1, 2, 5, 12, 27, 58, 121</text>`;
    return out;
  })()}
</svg>`,
                    },
                  ],
                },
                {
                  q: 'Prove by induction: $1 \\cdot 2 + 2 \\cdot 3 + \\cdots + n(n+1) = \\frac{n(n+1)(n+2)}{3}$ for every $n \\ge 1$.',
                  solution: [
                    'Base: $n = 1$: the left side is $1 \\times 2 = 2$; the right side is $\\frac{1 \\times 2 \\times 3}{3} = 2$ ✓.',
                    'Now, assume the sum through $k(k+1)$ equals $\\frac{k(k+1)(k+2)}{3}$ for arbitrary $k$.',
                    'Append the next term, $(k+1)(k+2)$: the sum becomes $\\frac{k(k+1)(k+2)}{3} + (k+1)(k+2)$.',
                    'Factor out $(k+1)(k+2)$: $(k+1)(k+2)\\left(\\frac{k}{3} + 1\\right) = (k+1)(k+2) \\cdot \\frac{k + 3}{3}$.',
                    'Read the shape: $\\frac{(k+1)(k+2)(k+3)}{3}$ — exactly the closed form at $k + 1$ ✓.',
                    'Hence the step; with the base, the identity holds for every $n$. Instance: $n = 6$ gives $2 + 6 + 12 + 20 + 30 + 42 = 112 = \\frac{6 \\times 7 \\times 8}{3}$ ✓.',
                  ],
                  answer: 'Σ k(k+1) = n(n+1)(n+2)/3 for all n ≥ 1',
                },
              ],
            },
            {
              level: 'L4',
              questions: [
                {
                  q: '(Exam-style, foundation level) Prove: $6$ divides $7^n - 1$ for every $n \\ge 1$, and verify the instance $7^4 - 1 = 2400$.',
                  solution: [
                    'Base: $n = 1$: $7^1 - 1 = 6 = 6 \\times 1$ ✓.',
                    'Now, assume $7^k - 1 = 6m$ for some whole number $m$.',
                    'Build the next: $7^{k+1} - 1 = 7 \\times 7^k - 1 = 7(7^k - 1) + 6$ — peel a factor of seven, patch back six.',
                    'Feed the hypothesis: $7 \\times 6m + 6 = 6(7m + 1)$ — divisible by $6$ ✓.',
                    'Hence the step; with the base, $6 \\mid (7^n - 1)$ for every $n$.',
                    'Instance: $7^4 = 2401$, so $7^4 - 1 = 2400 = 6 \\times 400$ ✓.',
                    'Compare with the $10^n - 1$ proof: same skeleton, different patch ($6$ instead of $9$) — the pattern of "peel and patch" is the exam-transferable skill.',
                  ],
                  answer: '6 | (7ⁿ − 1) for all n ≥ 1; 7⁴ − 1 = 2400 = 6 × 400',
                },
                {
                  q: '(Exam-style, foundation level) In the proof of $1 + 2 + 4 + \\cdots + 2^{n-1} = 2^n - 1$, write the step\u2019s key move and verify it concretely at $k = 5$ (that is, check $31 + 32 = 63$).',
                  solution: [
                    'The step\u2019s move: assume $1 + 2 + \\cdots + 2^{k-1} = 2^k - 1$; append the next power $2^k$; collect: $(2^k - 1) + 2^k = 2 \\cdot 2^k - 1 = 2^{k+1} - 1$.',
                    'Verify at $k = 5$: the sum of the first five powers is $1 + 2 + 4 + 8 + 16 = 31 = 2^5 - 1$ ✓ (the hypothesis, cashed).',
                    'Append the sixth power: $31 + 32 = 63$.',
                    'Check the closed form: $2^6 - 1 = 64 - 1 = 63$ ✓.',
                    'Hence the step verified concretely: doubling the sum plus one lands on the next power of two, minus one — every rung, every time.',
                  ],
                  answer: '(2ᵏ − 1) + 2ᵏ = 2ᵏ⁺¹ − 1; at k = 5: 31 + 32 = 63 = 2⁶ − 1 ✓',
                  figures: [
                    {
                      caption:
                        'The step at k = 5, drawn as one growing strip: the first five powers fill 31 (the hypothesis, cashed: 1 + 2 + 4 + 8 + 16 = 2⁵ − 1), and appending the sixth power — the green block, as wide as everything before it combined — lands on 63 = 2⁶ − 1. Each new power doubles the whole strip, which is exactly the algebra (2ᵏ − 1) + 2ᵏ = 2 · 2ᵏ − 1.',
                      svg: `<svg viewBox="0 0 760 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A horizontal strip totalling sixtythree: five amber blocks of widths one two four eight sixteen ending at thirtyone, plus a green block of width thirtytwo reaching sixtythree, the closed form two to the sixth minus one">
  ${(() => {
    const P = [1, 2, 4, 8, 16, 32], X0 = 30, SC = 11, BAR_Y = 70, BAR_H = 26;
    let out = '', acc = 0;
    P.forEach((p, i) => {
      const x1 = X0 + acc * SC, w = p * SC, last = i === 5;
      out += `<rect x="${x1}" y="${BAR_Y}" width="${w}" height="${BAR_H}" fill="${last ? '#16a34a' : '#fef3c7'}" fill-opacity="${last ? '0.9' : '1'}" stroke="${last ? '#166534' : '#f59e0b'}" stroke-width="1.5"/>`;
      const ly = i % 2 === 0 ? 58 : 44, lx = x1 + w / 2;
      out += last
        ? `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${lx}" y="${ly}" font-size="12" font-weight="700" fill="#166534" text-anchor="middle">+${p}</text>`
        : `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${lx}" y="${ly}" font-size="11.5" fill="#b45309" text-anchor="middle">+${p}</text>`;
      acc += p;
    });
    const marks: [number, string, string][] = [[0, '0', 'start'], [31, '31 = 2⁵ − 1 — the hypothesis, cashed', 'middle'], [63, '63 = 2⁶ − 1 ✓', 'end']];
    marks.forEach(([v, lab, anch]) => {
      const x = X0 + v * SC;
      out += `<line x1="${x}" y1="${BAR_Y + BAR_H}" x2="${x}" y2="${BAR_Y + BAR_H + 9}" stroke="currentColor" stroke-width="1.2"/>`;
      out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${v === 0 ? x : x}" y="${BAR_Y + BAR_H + 26}" font-size="12" fill="${v === 63 ? '#166534' : 'currentColor'}" text-anchor="${v === 63 ? 'end' : v === 0 ? 'start' : 'middle'}" font-weight="${v === 63 ? '700' : '400'}">${lab}</text>`;
    });
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="26" font-size="12.5" fill="currentColor" opacity="0.8" text-anchor="middle">the step at k = 5: five powers end at 31 — the appended 2⁵ = 32 lands on 2⁶ − 1 = 63</text>`;
    return out;
  })()}
</svg>`,
                    },
                  ],
                },
              ],
            },
            {
              level: 'L5',
              questions: [
                {
                  q: 'Prove by induction: $1^2 + 2^2 + \\cdots + n^2 = \\frac{n(n+1)(2n+1)}{6}$ for every $n \\ge 1$.',
                  solution: [
                    'Base: $n = 1$: the left side is $1$; the right side is $\\frac{1 \\times 2 \\times 3}{6} = 1$ ✓.',
                    'Now, assume $\\sum_{i=1}^{k} i^2 = \\frac{k(k+1)(2k+1)}{6}$ for arbitrary $k$.',
                    'Append the next square: the sum becomes $\\frac{k(k+1)(2k+1)}{6} + (k+1)^2$.',
                    'Common denominator: $\\frac{k(k+1)(2k+1) + 6(k+1)^2}{6}$.',
                    'Factor out $(k+1)$: $\\frac{(k+1)\\bigl(k(2k+1) + 6(k+1)\\bigr)}{6} = \\frac{(k+1)(2k^2 + 7k + 6)}{6}$.',
                    'Factor the quadratic: $2k^2 + 7k + 6 = (k + 2)(2k + 3)$ — check by expanding: $2k^2 + 3k + 4k + 6$ ✓.',
                    'So the sum is $\\frac{(k+1)(k+2)(2k+3)}{6}$ — exactly the closed form at $k + 1$ (since $2(k+1) + 1 = 2k + 3$) ✓.',
                    'Hence the step; with the base, the formula holds for every $n$. Instance: $1 + 4 + 9 + 16 + 25 + 36 = 91 = \\frac{6 \\times 7 \\times 13}{6}$ ✓.',
                  ],
                  answer: 'Σk² = n(n+1)(2n+1)/6 for all n ≥ 1',
                  figures: [
                    {
                      caption:
                        'The instance at n = 6, drawn as stacked squares: sides 1 through 6 carry areas 1, 4, 9, 16, 25, 36, and the total area is 91 — which the closed form reads off in one move: 6 × 7 × 13 / 6 = 91. The step\u2019s factoring move (k+1)(2k² + 7k + 6) = (k+1)(k+2)(2k+3) is what lets the closed form grow one side at a time, every rung.',
                      svg: `<svg viewBox="0 0 620 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Six baseline-aligned squares of growing side from one to six, amber, with their areas one four nine sixteen twenty-five and thirty-six labelled below, totalling ninety-one, which equals six times seven times thirteen over six">
  ${(() => {
    const S = [1, 2, 3, 4, 5, 6], SC = 14, BASE = 150, X0 = 40, GAP = 8;
    let out = '', x = X0;
    const centers: number[] = [];
    S.forEach((k, i) => {
      const side = k * SC;
      out += `<rect x="${x}" y="${BASE - side}" width="${side}" height="${side}" fill="#fef3c7" fill-opacity="${0.55 + i * 0.08}" stroke="#f59e0b" stroke-width="1.5"/>`;
      centers.push(x + side / 2);
      x += side + GAP;
    });
    S.forEach((k, i) => {
      out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${centers[i]}" y="${BASE + 22}" font-size="11.5" fill="#b45309" text-anchor="middle">${k * k}</text>`;
    });
    out += `<line x1="30" y1="${BASE}" x2="${x - GAP + 6}" y2="${BASE}" stroke="currentColor" stroke-width="1.3"/>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="398" y="70" font-size="12.5" fill="currentColor" text-anchor="start">1 + 4 + 9 + 16 + 25 + 36 = 91</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="398" y="100" font-size="13.5" font-weight="700" fill="#166534" text-anchor="start">6 × 7 × 13 / 6 = 91 ✓</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="398" y="128" font-size="11.5" fill="currentColor" opacity="0.75" text-anchor="start">the closed form reads the</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="398" y="146" font-size="11.5" fill="currentColor" opacity="0.75" text-anchor="start">whole stack in one move.</text>`;
    return out;
  })()}
</svg>`,
                    },
                  ],
                },
                {
                  q: 'Autopsy: show that $P(n)$: "$n^2 + n + 1$ is even" has a *valid* inductive step for every $k$, and then prove that $P(n)$ is nevertheless false for every $n \\ge 1$ — identifying exactly which condition of induction fails.',
                  solution: [
                    'The step, honestly: assume $k^2 + k + 1$ even. Compute the successor statement: $(k+1)^2 + (k+1) + 1 = k^2 + 3k + 3 = (k^2 + k + 1) + (2k + 2)$.',
                    'Now, $2k + 2 = 2(k+1)$ is even; even $+$ even is even — so $P(k+1)$ follows from $P(k)$. The step is valid for every $k$ (swept to $200$).',
                    'Yet examine the claim itself: $n^2 + n = n(n+1)$ is a product of *consecutive* numbers — one of them is even — so $n^2 + n$ is even for every $n$.',
                    'Therefore $n^2 + n + 1$ is odd for every $n$: $P(n)$ is false at every rung (instance: $P(5) = 31$, odd).',
                    'Identify the failure: the *base case* $P(1)$ — $1^2 + 1 + 1 = 3$, odd — is false.',
                    'Hence the diagnosis: a valid step cannot rescue a false start. Induction needs both conditions; this candidate has exactly one — the floating-chain wreck, in full.',
                  ],
                  answer: 'Step valid for all k; base P(1) = 3 odd fails; P(n) false for every n',
                  figures: [
                    {
                      caption:
                        'The floating chain: every arrow is the valid step P(k) ⇒ P(k + 1) — yet the first domino never falls, because P(1) = 3 is odd. A valid implication from a false start transmits nothing; and in this trap every rung is false (k² + k + 1 is always odd), so the chain never even has a true link to carry.',
                      svg: `<svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A row of eight dominoes all standing upright: the first is outlined in red and crossed out because P of 1 is false, while the seven arrows between dominoes show the valid step that nevertheless transmits nothing">
  <defs>
    <marker id="fc-arrow" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="currentColor"/></marker>
  </defs>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="36" font-size="12.5" fill="currentColor" opacity="0.8" text-anchor="middle">the floating chain: the step is valid everywhere — but no first push exists</text>
  <g stroke="currentColor" stroke-width="1.5" fill="none">
    ${Array.from({ length: 8 }, (_, i) => `<rect x="${55 + i * 84}" y="60" width="48" height="115" rx="7"${i === 0 ? ' stroke="#dc2626" stroke-width="2" stroke-dasharray="5 4"' : ''}/>`).join('\n    ')}
  </g>
  <g font-size="13" fill="currentColor" text-anchor="middle" font-weight="700">
    ${Array.from({ length: 8 }, (_, i) => `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${79 + i * 84}" y="122"${i === 0 ? ' fill="#dc2626"' : ''}>P(${i + 1})</text>`).join('\n    ')}
  </g>
  <g stroke="currentColor" stroke-width="1.2" opacity="0.7">
    ${Array.from({ length: 7 }, (_, i) => `<line x1="${105 + i * 84}" y1="117" x2="${135 + i * 84}" y2="117" marker-end="url(#fc-arrow)"/>`).join('\n    ')}
  </g>
  <circle cx="79" cy="38" r="12" fill="#dc2626" stroke="#b91c1c" stroke-width="1.5"/>
  <text x="79" y="43" font-size="13.5" font-weight="700" fill="#fffdf5" text-anchor="middle">✗</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="16" y="205" font-size="12" font-weight="600" fill="#dc2626">P(1) = 3 — odd: the base fails</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="744" y="205" font-size="12" fill="currentColor" opacity="0.85" text-anchor="end">the valid step transmits nothing without it</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="227" font-size="11.5" fill="currentColor" opacity="0.75" text-anchor="middle">in truth P(n) is false at every rung: k(k+1) is always even, so k² + k + 1 is always odd</text>
</svg>`,
                    },
                  ],
                },
              ],
            },
            {
              level: 'L6',
              questions: [
                {
                  q: 'Euler\u2019s polynomial: confirm $f(40) = 1681 = 41^2$ for $f(n) = n^2 + n + 41$, then explain in a paragraph why no finite number of successful checks — not even $40$, not even $40$ million — can replace the inductive step.',
                  solution: [
                    'Compute: $f(40) = 40^2 + 40 + 41 = 1600 + 81 = 1681$.',
                    'Factor: $41^2 = 1681$ exactly — so $f(40)$ is a perfect square, hence composite; the prime run that lasted through $n = 39$ ($f(39) = 1601$, prime) dies at $40$.',
                    'Why finite checks can never suffice: a "for all $n$" statement quantifies over an endless set, and any finite check-list covers a bounded initial segment of it.',
                    'Between the last checked case and infinity there are always unexamined inputs, and as Euler\u2019s polynomial shows, the first failure can sit immediately after arbitrarily many successes — the function is under *no* obligation to continue a pattern.',
                    'The inductive step is categorically different: it is a *local law* valid at every rung at once ("whenever $P(k)$, then $P(k+1)$"), and axiom (v) converts one local law plus one verified start into coverage of the entire chain.',
                    'Hence the division of labour that closes the lesson: patterns propose; induction disposes.',
                  ],
                  answer: 'f(40) = 1681 = 41²; finite checks bound nothing — only a universal step certifies "all n"',
                  figures: [
                    {
                      caption:
                        'Euler’s run as a strip: one cell per input n = 0..40, green while f(n) is prime — 40 consecutive hits, f(0) = 41 through f(39) = 1601 — and red at n = 40, where f(40) = 1681 = 41² turns composite. The first untested input betrays: finite checks bound nothing, and only the universal step certifies a “for all”.',
                      svg: `<svg viewBox="0 0 760 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A strip of 41 cells for n equals 0 through 40: the first 40 cells green for the consecutive prime values of Euler's polynomial, the last cell red for the composite value 1681 at n equals 40">
  ${Array.from({ length: 41 }, (_, n) => `<rect x="${40 + n * 17}" y="78" width="14" height="14" fill="${n <= 39 ? '#16a34a" fill-opacity="0.85' : '#dc2626'}"/>`).join('\n  ')}
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="47" y="68" font-size="11.5" fill="#166534" text-anchor="middle">f(0) = 41</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="47" y="114" font-size="11" fill="currentColor" opacity="0.75" text-anchor="middle">n = 0</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="387" y="114" font-size="11" fill="currentColor" opacity="0.75" text-anchor="middle">n = 20</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="750" y="114" font-size="12" font-weight="700" fill="#dc2626" text-anchor="end">n = 40 → f(40) = 1681 = 41²</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="150" font-size="12" font-weight="600" fill="#166534" text-anchor="middle">the first untested input kills the pattern — finite checks bound nothing; only the step certifies</text>
</svg>`,
                    },
                  ],
                },
                {
                  q: 'Guess first, then prove by induction: $\\frac{1}{1 \\cdot 2} + \\frac{1}{2 \\cdot 3} + \\cdots + \\frac{1}{n(n+1)} = \\frac{n}{n+1}$ for every $n \\ge 1$ — and say where the guess came from.',
                  solution: [
                    'The guess, earned first: the partial sums read $\\frac{1}{2}, \\frac{2}{3}, \\frac{3}{4}, \\frac{4}{5}, \\dots$ — each landing one denominator later than the count. Patterns propose: the closed form is $\\frac{n}{n+1}$.',
                    'Base: $n = 1$: the left side is $\\frac{1}{1 \\times 2} = \\frac{1}{2}$, and $\\frac{n}{n+1} = \\frac{1}{2}$ ✓.',
                    'Now, assume the inductive hypothesis: $\\frac{1}{1 \\times 2} + \\cdots + \\frac{1}{k(k+1)} = \\frac{k}{k+1}$ for arbitrary $k \\ge 1$.',
                    'Append the next term: $\\frac{k}{k+1} + \\frac{1}{(k+1)(k+2)} = \\frac{k(k+2) + 1}{(k+1)(k+2)}$ — one common denominator, $(k+1)(k+2)$.',
                    'Recognise the numerator: $k(k+2) + 1 = k^2 + 2k + 1 = (k+1)^2$, so the sum is $\\frac{(k+1)^2}{(k+1)(k+2)} = \\frac{k+1}{k+2}$ — exactly the closed form at $k+1$ ✓.',
                    'Hence the step; with the base, the identity holds for every $n \\ge 1$ (the verify script swept the exact fractions through $n = 200$). Instance: $n = 4$ gives $\\frac{1}{2} + \\frac{1}{6} + \\frac{1}{12} + \\frac{1}{20} = \\frac{48}{60} = \\frac{4}{5}$ ✓.',
                  ],
                  answer: 'Σ 1/(i(i+1)) = n/(n+1) for all n ≥ 1; the guess came from the partial sums 1/2, 2/3, 3/4',
                  figures: [
                    {
                      caption:
                        'Where the guess came from, drawn: the partial sums land at 1/2, 2/3, 3/4, 4/5, 5/6 on the number line — each landing one tick further, each squeeze smaller, none ever reaching 1. The landings spell the closed form n/(n+1) directly, and the induction proves what the pattern whispers; the form\u2019s ceiling of 1 is drawn as the green tick the sums approach forever.',
                      svg: `<svg viewBox="0 0 760 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A number line from zero to one with the partial sums one half, two thirds, three quarters, four fifths and five sixths marked as amber dots crowding toward the green tick at one, never reaching it">
  ${(() => {
    const X0 = 40, X1 = 720, Y = 90, SC = X1 - X0;
    const pts = [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6]];
    let out = '';
    out += `<line x1="${X0}" y1="${Y}" x2="${X1}" y2="${Y}" stroke="currentColor" stroke-width="1.4"/>`;
    out += `<line x1="${X0}" y1="${Y - 8}" x2="${X0}" y2="${Y + 8}" stroke="currentColor" stroke-width="1.2"/>`;
    out += `<line x1="${X1}" y1="${Y - 8}" x2="${X1}" y2="${Y + 8}" stroke="#16a34a" stroke-width="2"/>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${X0}" y="${Y + 28}" font-size="11.5" fill="currentColor" text-anchor="middle">0</text>`;
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${X1}" y="${Y + 28}" font-size="12" font-weight="700" fill="#166534" text-anchor="end">1 — never reached</text>`;
    pts.forEach(([n, d], i) => {
      const v = n / d, x = X0 + v * SC, above = i % 2 === 0, ly = above ? Y - 26 : Y + 26;
      out += `<circle cx="${x}" cy="${Y}" r="5" fill="#f59e0b" stroke="#b45309" stroke-width="1.2"/>`;
      out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${ly}" font-size="12" font-weight="600" fill="#b45309" text-anchor="middle">${n}/${d}</text>`;
    });
    out += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="30" font-size="12.5" fill="currentColor" opacity="0.8" text-anchor="middle">the partial sums climb toward 1: 1/2, 2/3, 3/4, 4/5, 5/6 — the landings spell n/(n+1), the proof confirms it</text>`;
    return out;
  })()}
</svg>`,
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          kind: 'formula',
          name: 'The induction template',
          latex: 'P(1) \\;\\wedge\\; \\bigl(P(k) \\Rightarrow P(k+1)\\bigr) \\;\\Longrightarrow\\; P(n) \\;\\text{ for all } n \\ge 1',
          note: 'Axiom (v) as a proof technique: verify the base, prove the step for arbitrary $k$, and the chain is covered — an infinite conclusion from two finite checks.',
        },
        {
          kind: 'formula',
          name: 'Sum of the first n numbers',
          latex: '1 + 2 + \\cdots + n = \\frac{n(n+1)}{2}',
          note: 'Proved by induction (base $1 = \\frac{1 \\times 2}{2}$; step $\\frac{k(k+1)}{2} + (k+1) = \\frac{(k+1)(k+2)}{2}$). The Gauss pairing\u2019s formula, now standing on proof.',
        },
        {
          kind: 'formula',
          name: 'Sum of the first n odd numbers',
          latex: '1 + 3 + \\cdots + (2n - 1) = n^2',
          note: 'Proved by induction; the step is the identity $k^2 + (2k+1) = (k+1)^2$ — each odd count of counters wraps the previous square (the gnomon).',
        },
        {
          kind: 'formula',
          name: 'The geometric sum of the powers of two',
          latex: '1 + 2 + 4 + \\cdots + 2^{n-1} = 2^n - 1',
          note: 'Proved by induction; the step is $2(2^k - 1) + 1 = 2^{k+1} - 1$. Runs chapter 3\u2019s base conversions; at $n = 64$ it reaches $18446744073709551615$.',
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: 'Where this shows up in examinations',
          text: 'Induction is the named technique of every proof-oriented paper: CBSE and ISC class 11–12 mathematics reserve full questions for it (the sum formulas and divisibility forms of this lesson are the standard bank); olympiad preprocesses (NTSE, PRMO) expect the two-condition discipline; university bridge courses and interview panels use "prove by induction" as the fastest test of mathematical maturity. The exam-gradeable skills are exactly this lesson\u2019s: state both conditions, write the step as a self-contained implication, and know the failure modes — an examiner\u2019s favourite trap is precisely the valid-step-false-base construction you dissected above.',
        },
        {
          kind: 'para',
          text: 'You now own the licence that makes "and so on" provable: one verified start, one universal step, and every natural number is covered. One instrument remains missing from the ground floor — the *definition* side of the same idea. Next lesson builds recursion (operations *defined* by their behaviour at $1$ and their step — where addition finally earns its plus sign), meets induction\u2019s stronger cousin, and proves the least-number principle: the twin fact that every non-empty collection of natural numbers has a least member. That twin, not the dominoes, is the engine chapter 2 will burn to forge the division algorithm.',
        },
      ],
    },
    {
      id: 'ans-least-number-principle-recursion',
      number: '1.3',
      title: 'The Least-Number Principle and Recursion',
      prerequisites: ['ans-induction-proving-for-every-number'],
      sources: ['beck-geoghegan-art-of-proof', 'peano-1889-arithmetices', 'cantor-1883-grundlagen', 'fibonacci-1202-liber-abaci'],
      concepts: [
        'The least-number principle',
        'Well-ordering',
        'Minimal counterexamples',
        'Descent arguments',
        'Strong induction',
        'Addition defined by recursion',
        'Multiplication as repeated addition, proved',
        'The Fibonacci ledger',
      ],
      objectives: [
        'State the least-number principle precisely — including the nonempty clause — and use it to certify least-element searches',
        'Prove that induction and the least-number principle are equivalent, in both directions',
        'Run minimal-counterexample (descent) arguments, including the theorem that every $n \\ge 2$ has a prime divisor',
        'Define addition and multiplication by recursion, unroll values from the rules alone, and say why the arithmetic laws become theorems',
      ],
      blocks: [
        {
          kind: 'para',
          text: 'Foundation Mathematics Lesson 2.4 taught you to divide and take remainders — a procedure, obeyed on trust. Foundation Mathematics Lesson 3.2 sorted numbers into primes and composites — a classification, again on trust. This chapter has been paying those debts: Lesson 1.1 rebuilt the number line from the successor, and Lesson 1.2 handed you induction, the engine that proves infinitely many facts with two finite checks. Two instruments are still missing, and this lesson completes the ground floor by forging them. The first is the **least-number principle** — every nonempty collection of natural numbers has a least member — the engine behind every "take the smallest counterexample" argument ever written. The second is **recursion**: the step that finally *defines* addition and multiplication from the successor alone, so that the plus sign you have used since childhood stops being borrowed vocabulary and becomes a theorem-producing definition. Between the two, we meet induction\u2019s stronger cousin — and close the lesson with Fibonacci\u2019s twelve-month ledger, recursion doing applied bookkeeping in 1202.',
        },
        {
          kind: 'callout',
          tone: 'historical',
          title: 'Well-ordered, defined by induction, kept by rabbits',
          text: 'Three clusters of history frame this lesson. Georg Cantor coined "well-ordered" — *wohlgeordnet* — in his 1883 *Grundlagen*, treating the ordering principle behind it as a "law of thought"; for the natural numbers the order is already built in, and the least-number principle is its precise expression. Hermann Grassmann\u2019s 1861 *Lehrbuch der Arithmetik* carried the first explicit recursive definitions of the arithmetic operations, and dragged their laws out of them by induction. Richard Dedekind\u2019s 1888 booklet made the licence itself a theorem — his theorem 126, "the definition by induction", the recursion theorem this lesson leans on. And Fibonacci\u2019s *Liber Abaci* (1202) closes the lesson: a rabbit ledger that is recursion doing bookkeeping, six centuries before anyone called it a definition.',
        },
        { kind: 'heading', text: 'The least-number principle' },
        {
          kind: 'para',
          text: 'Count upward from $1$ and you can never run a collection that hides forever. Take *any* grab-bag of natural numbers — the evens, the squares, the primes, the values of some bizarre polynomial — and ask for its smallest member. Your instinct answers instantly: there must be one, because you start counting at $1$ and the bag, being nonempty, must catch the count at some first moment. The instinct is correct, but in a foundations chapter instinct is material to be refined, not shipped. The statement deserves its own name, its own symbol, and — as we shall prove in the next section — a surprising twinhood with the induction you just learned.',
        },
        {
          kind: 'callout',
          tone: 'definition',
          title: 'The least-number principle (well-ordering)',
          text: 'A nonempty set of natural numbers is said to be **well-ordered** (by the usual order) if every nonempty subset of it has a least element. The **least-number principle** asserts: **every nonempty set of natural numbers has a least element**. Thus, if $A \\subseteq \\mathbb{N}$ and $A \\neq \\emptyset$, then there exists $m \\in A$ such that $m \\le a$ for every $a \\in A$. That least element $m$ is unique — two different least members would have to hold $m \\le m\u2019$ and $m\u2019 \\le m$ at once, forcing $m = m\u2019$.',
        },
        {
          kind: 'para',
          text: 'Notice the fine print — **nonempty** — before the examples, because the fine print is load-bearing. For example:',
        },
        {
          kind: 'list',
          marker: 'roman',
          items: [
            'the set of even natural numbers has least element $2$ — the count from $1$ first lands on an even number at the second step;',
            'the set $\\{n : n^2 > 100\\}$ has least element $11$: at $n = 10$ we have $10^2 = 100$, which is *not* greater than $100$, and at $n = 11$ we have $121 > 100$ — the boundary case is where the off-by-one discipline of Lesson 1.1 earns its keep;',
            'the set $\\{n : 2^n > n^2\\}$ has least element $1$ — even though the claim *fails* at $n = 2, 3, 4$ (the powers and the squares touch or cross: $4 = 4$, $8 < 9$, $16 = 16$) and only resumes at $n = 5$. The truth set is $\\{1, 5, 6, 7, \\dots\\}$: not an interval, yet still equipped with a least member;',
            'the empty set has no elements at all, hence no least one — there is nothing to be least. This is exactly why the principle says **nonempty**: the clause is not decoration, it is the difference between a theorem and a falsehood.',
          ],
        },
        {
          kind: 'figure',
          caption:
            'The least-number principle as a sweep. Filled dots are the members of a set A = {4, 7, 8, 11, 14}; hollow dots are numbers outside it. Sweeping from 1 upward, the first member encountered is 4 — and that first encounter IS the least element, ringed above. The sweep cannot overshoot: nothing of A lies below its first member. The empty set has no sweep to run at all — which is why the principle says nonempty.',
          svg: `<svg viewBox="0 0 760 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A number line from 1 to 15 with the set A marked and its least element 4 ringed">
  <defs>
    <marker id="lnp-arrow" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto">
      <path d="M0,0 L7,3.5 L0,7 Z" fill="currentColor"/>
    </marker>
  </defs>
  <line x1="40" y1="138" x2="720" y2="138" stroke="currentColor" stroke-width="1.5"/>
  <g stroke="currentColor" stroke-width="1.2">
    ${Array.from({ length: 15 }, (_, i) => `<line x1="${60 + i * 46}" y1="132" x2="${60 + i * 46}" y2="144"/>`).join('\n    ')}
  </g>
  <g font-size="12" fill="currentColor" text-anchor="middle">
    ${Array.from({ length: 15 }, (_, i) => `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${60 + i * 46}" y="170">${i + 1}</text>`).join('\n    ')}
  </g>
  <g>
    ${Array.from({ length: 15 }, (_, i) => [4, 7, 8, 11, 14].includes(i + 1) ? `<circle cx="${60 + i * 46}" cy="138" r="6" fill="currentColor"/>` : `<circle cx="${60 + i * 46}" cy="138" r="5" fill="none" stroke="currentColor" stroke-width="1.3"/>`).join('\n    ')}
  </g>
  <circle cx="198" cy="138" r="13" fill="none" stroke="#ea580c" stroke-width="2"/>
  <!-- annotation arrow aimed at the ring centre (198,138); the tip stops on the ring edge (r = 13, clearance 0.6) -->
  <line x1="140" y1="98" x2="187" y2="130" stroke="currentColor" stroke-width="1.3" marker-end="url(#lnp-arrow)"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="320" y="88" font-size="12.5" fill="currentColor">the sweep stops at the first member of A — the least element</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="130" y="205" font-size="12" fill="currentColor" text-anchor="middle">filled dots: members of A</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="450" y="205" font-size="12" fill="currentColor" opacity="0.85" text-anchor="middle">the empty set has no sweep to run — hence “nonempty”</text>
</svg>`,
        },
        {
          kind: 'para',
          text: 'The principle is the licence behind every "search upward until it happens" computation: once you know the target set is nonempty, an upward scan stops at its first member, and that first member *is* the least. One worked search:',
        },
        {
          kind: 'example',
          title: 'Find the least natural number $n$ with $n^2 > 5n + 10$',
          steps: [
            'The least-number principle guarantees the set $\\{n : n^2 > 5n + 10\\}$, being nonempty, has a least element — so an upward scan will stop at it, never past it.',
            'Test $n = 5$: $5^2 = 25$ against $5 \\times 5 + 10 = 35$ — no: $25 \\le 35$.',
            'Test $n = 6$: $6^2 = 36$ against $5 \\times 6 + 10 = 40$ — still no: $36 \\le 40$, the left side has not caught up.',
            'Test $n = 7$: $7^2 = 49$ against $5 \\times 7 + 10 = 45$ — yes: $49 > 45$ ✓.',
            'Nothing below $7$ worked (the verify script swept the scan through $n = 1, \\dots, 30$: the first success is $7$).',
            'Hence the least element is $7$ — a finite search, delivered by an infinite guarantee.',
          ],
        },
        { kind: 'heading', text: 'Induction and least numbers are twins' },
        {
          kind: 'para',
          text: 'The principle looks nothing like induction. Induction is a *procedure*: verify a start, verify a step, done. The least-number principle is a *fact about sets*: every nonempty family has a floor. One marches upward, the other points downward at a floor. The remarkable theorem — the centrepiece of this lesson — is that they are **equivalent**: each implies the other. Whichever one you take as the axiom, the other comes free. We prove both directions carefully, because both arguments are workhorses you will reuse for the rest of the book.',
        },
        {
          kind: 'derivation',
          title: 'Induction implies the least-number principle',
          statement:
            'Claim: every nonempty set $A \\subseteq \\mathbb{N}$ has a least element. Strategy: suppose some nonempty $A$ had *no* least element, and build a statement $Q(n)$ that induction forces true everywhere — at which point $A$ cannot exist.',
          steps: [
            {
              label: 'Suppose, for contradiction, the premise',
              formula: 'A \\neq \\emptyset, \\quad \\text{and } A \\text{ has no least element}',
              explanation:
                'This is the target of the contradiction. We do not know that such an $A$ exists — we assume it to kill it.',
            },
            {
              label: 'Define the sweep statement',
              formula: 'Q(n): \\; \\text{no element of } A \\text{ is } \\le n',
              explanation:
                '$Q(n)$ says the sweep from $1$ up to $n$ has met nothing of $A$ — the bag stays untouched through the first $n$ numbers.',
            },
            {
              label: 'Verify the base case',
              formula: 'Q(1): \\; 1 \\notin A',
              explanation:
                'If $1 \\in A$, then $1$ would be the least element of $A$ — nothing natural is smaller — contradicting the no-least premise. So $Q(1)$ holds.',
            },
            {
              label: 'Verify the inductive step',
              formula: 'Q(k) \\Rightarrow Q(k+1): \\quad \\text{if nothing} \\le k \\text{ lies in } A, \\text{ nothing} \\le k+1 \\text{ does}',
              explanation:
                'Suppose $Q(k)$ holds but $Q(k+1)$ fails: some $a \\in A$ has $a \\le k + 1$. The hypothesis $Q(k)$ rules out $a \\le k$, so $a = k + 1$ exactly — and then $a$ has nothing of $A$ at or below $k = a - 1$, making $a$ the *least* element of $A$. That contradicts the premise. So $Q(k) \\Rightarrow Q(k+1)$.',
            },
            {
              label: 'Fire induction and read the wreck',
              formula: 'Q(n) \\text{ for every } n \\quad \\Longrightarrow \\quad A = \\emptyset',
              explanation:
                'Induction (Lesson 1.2\u2019s engine) makes $Q(n)$ true for every $n$: no element of $A$ is $\\le n$ for *any* $n$. But every natural number is $\\le$ itself — so $A$ has no elements, i.e. $A = \\emptyset$, contradicting nonempty.',
            },
          ],
          result:
            'The no-least premise is unsatisfiable: every nonempty set of natural numbers has a least element. The verify script shadowed this argument over all $4096$ subsets of $\\{1, \\dots, 12\\}$ — the sweep statement $Q(n)$ is true exactly below each set\u2019s minimum, and the chain breaks exactly where the minimum sits.',
        },
        {
          kind: 'derivation',
          title: 'The least-number principle implies induction',
          statement:
            'Claim: if $P(1)$ is true and $P(k) \\Rightarrow P(k+1)$ for arbitrary $k$, then $P(n)$ holds for every $n$. Strategy: suppose some failure exists; hand the failure set to the least-number principle; show the least failure cannot survive.',
          steps: [
            {
              label: 'Suppose, for contradiction, that P fails somewhere',
              formula: 'F = \\{n : P(n) \\text{ is false}\\} \\neq \\emptyset',
              explanation:
                'This is the failure set — the dominoes still standing. We assume at least one stands.',
            },
            {
              label: 'Take the least failure',
              formula: 'f = \\min F \\quad \\text{(the least-number principle)}',
              explanation:
                'The principle applies because $F$ is nonempty: it hands us the *least* failing number $f$ — the first standing domino, with every domino below it down.',
            },
            {
              label: 'The least failure is not the first number',
              formula: 'f \\neq 1, \\quad \\text{so } f - 1 \\ge 1 \\text{ and } f - 1 \\notin F',
              explanation:
                '$f = 1$ would contradict the verified base $P(1)$. So $f - 1$ is a natural number smaller than the least failure — hence not itself a failure: $P(f - 1)$ is true.',
            },
            {
              label: 'Run the step at the rung below',
              formula: 'P(f-1) \\wedge \\bigl(P(k) \\Rightarrow P(k+1)\\bigr)_{k = f-1} \\quad \\Longrightarrow \\quad P(f)',
              explanation:
                'The inductive step, applied at $k = f - 1$: since $P(f - 1)$ is true, $P(f)$ must be true too.',
            },
            {
              label: 'Contradiction and conclusion',
              formula: 'P(f) \\text{ true} \\quad \\text{but } f \\in F \\text{ says } P(f) \\text{ false}',
              explanation:
                'A number cannot both satisfy and fail $P$. The contradiction kills the assumption that $F$ is nonempty: $P$ fails nowhere, and induction\u2019s conclusion stands — *proved this time from the least-number principle alone*.',
            },
          ],
          result:
            'The two principles stand or fall together. The verify script shadowed this argument over a family of statements — the $\\Sigma$-formula, $9 \\mid 10^n - 1$, $n < 2^n$, the shifted $n \\ge 2$, the "even" trap of Lesson 1.2, and the single-point failure $n \\neq 3$: wherever a failure set is nonempty, its least element $f$ sits exactly where the chain breaks ($f = 1$ when the base fails; $P(f-1)$ true and $P(f)$ false when a rung snaps).',
        },
        {
          kind: 'callout',
          tone: 'insight',
          title: 'Either as the axiom — the choice is taste',
          text: 'Because each principle implies the other, a foundations text may assume either one and derive its twin as a theorem. Peano\u2019s 1889 list chose induction as the fifth axiom; many order-first treatments instead take the least-number principle as the starting line and *prove* induction. Nothing substantive hangs on the choice — the two packages deliver identical arithmetic. What you should carry forward is the *diagnostic* value of the twinhood: the least failure of any statement is exactly the rung where either the base or the step breaks. When you cannot find why a pattern fails, hunt the smallest counterexample — the twin principle guarantees the hunt has a target, and the target is where the proof is hiding its crack.',
        },
        { kind: 'heading', text: 'Minimal counterexamples: induction worn backwards' },
        {
          kind: 'para',
          text: 'The second derivation is not just a proof of induction — it is a *technique* in its own right, and probably the most-used proof shape in all of number theory. To prove that every $n$ satisfies $P$: suppose some $n$ does not. The least-number principle hands you the **minimal counterexample** $f$ — the smallest failure. Now argue *at* $f$: show that $f$\u2019s own structure forces some strictly smaller number to fail too. But nothing smaller fails — $f$ was minimal. Contradiction; no counterexample exists. The dominoes never appear; the argument runs the film backwards, from the standing domino down to the floor. This is the **descent** shape, and one classical instance belongs in full:',
        },
        {
          kind: 'derivation',
          title: 'Every natural number n ≥ 2 has a prime divisor',
          statement:
            'Claim: for every $n \\ge 2$, some prime divides $n$. Foundation Mathematics Lesson 3.2 classified primes and composites; this proves the first structural theorem about the classification — and the doorway to chapter 4\u2019s fundamental theorem of arithmetic.',
          steps: [
            {
              label: 'Suppose, for contradiction, a failure exists',
              formula: 'F = \\{n \\ge 2 : \\text{no prime divides } n\\} \\neq \\emptyset',
              explanation:
                'The set of numbers that no prime touches. If it is empty we are done, so assume it is not.',
            },
            {
              label: 'Take the least failure',
              formula: 'f = \\min F \\quad (f \\ge 2)',
              explanation:
                'The least-number principle delivers the smallest number with no prime divisor.',
            },
            {
              label: 'f cannot be prime',
              formula: 'f \\text{ prime} \\Rightarrow f \\mid f \\Rightarrow f \\in F \\text{ false}',
              explanation:
                'A prime divides itself, so a prime $f$ has a prime divisor — $f$ — contradicting $f \\in F$. So $f$ is composite.',
            },
            {
              label: 'Composite means a smaller factorisation',
              formula: 'f = a \\cdot b, \\quad 2 \\le a, b \\le f - 1',
              explanation:
                'By Foundation Mathematics Lesson 3.2\u2019s classification, a composite number is a product of two smaller numbers, each at least $2$ — both STRICTLY below $f$.',
            },
            {
              label: 'Descent: the smaller factor drags a prime in',
              formula: 'a < f \\Rightarrow a \\notin F \\Rightarrow p \\mid a \\text{ for some prime } p',
              explanation:
                'Since $a$ is smaller than the LEAST failure, $a$ is not a failure: some prime $p$ divides $a$.',
            },
            {
              label: 'Close the noose',
              formula: 'p \\mid a \\text{ and } a \\mid f \\quad \\Longrightarrow \\quad p \\mid f',
              explanation:
                'A prime dividing $a$, which divides $f$, divides $f$ — so $f$ HAS a prime divisor after all, contradicting $f \\in F$. (The verify script swept the pieces over $n = 2, \\dots, 300$: every composite factors below itself, and the least prime divisor of the factor divides the whole.)',
            },
          ],
          result:
            '$F$ is empty: every $n \\ge 2$ has a prime divisor. Instances from the sweep: the least prime divisor of $60$ is $2$; of $49$ is $7$; and $n = 2$ is its own prime divisor — the descent\u2019s base case in the flesh. Chapter 4 will upgrade this existence theorem to the full fundamental theorem of arithmetic (existence AND uniqueness of prime factorisation); the upgrade costs the Euclidean algorithm of chapter 2.',
        },
        {
          kind: 'callout',
          tone: 'warn',
          title: 'The descent only works if the pieces are strictly smaller',
          text: 'A descent argument dies quietly when the “smaller pieces” are not actually smaller. The wreck to watch: writing the supposed counterexample as $f = 1 \\cdot f$ — one factor is $f$ itself, and “descending” to it descends nowhere. This is why the derivation above leans on Foundation Mathematics Lesson 3.2\u2019s classification before taking its factors: composite means BOTH factors are at least $2$ and at most $f - 1$, so each lies strictly below the least failure. Whenever you run the descent, audit the step that produces the smaller number and ask the question that matters: is it strictly smaller, for EVERY case the hypothesis allows? If one case can sneak back to the counterexample itself, the noose never closes.',
        },
        {
          kind: 'para',
          text: 'Notice what the argument did NOT do: no induction variable, no explicit "$P(k)$ implies $P(k+1)$". It supposed a failure, took the least one, and let $f$\u2019s own arithmetic produce a smaller failure. Pierre de Fermat made this shape famous as *infinite descent* — "the smaller number found would itself have to fail, and so on forever, which is absurd". The least-number principle is what makes "and so on forever" airtight: the descent stops at the floor, and the floor is the contradiction.',
        },
        { kind: 'heading', text: 'Strong induction: when one rung is not enough' },
        {
          kind: 'para',
          text: 'Weak induction\u2019s step borrows exactly one domino: $P(k)$ buys $P(k+1)$. The descent argument just run borrowed something richer — at the composite step it helped itself to the fact that *every* number below $f$ was well-behaved. That richer licence has a name, and a principle to itself.',
        },
        {
          kind: 'callout',
          tone: 'definition',
          title: 'Strong induction (complete induction)',
          text: 'A statement $P(n)$ about natural numbers is said to hold for **every** natural number by **strong induction** if the following two conditions are verified: **(1) the base case** — $P(1)$ is true; and **(2) the strong inductive step** — for an arbitrary $k \\ge 1$, if $P(1), P(2), \\dots, P(k)$ are ALL true, then $P(k+1)$ is true. In symbols:',
        },
        {
          kind: 'equation',
          latex: 'P(1) \\;\\wedge\\; \\bigl(\\forall k \\ge 1:\\; P(1) \\wedge P(2) \\wedge \\cdots \\wedge P(k) \\,\\Rightarrow\\, P(k+1)\\bigr) \\;\\Longrightarrow\\; P(n) \\text{ for every } n \\ge 1',
          note: 'The step borrows the whole ladder below $k + 1$, not just its top rung. Descended from the least-number principle exactly as weak induction is — the minimal-counterexample argument runs identically.',
        },
        {
          kind: 'para',
          text: 'Strong induction sounds stronger — the step gets more to eat. It is not, really: the two forms are interchangeable, and the conversion is one line of bookkeeping. Given a statement $P$, define the running conjunction $Q(n) = P(1) \\wedge P(2) \\wedge \\cdots \\wedge P(n)$. Then $Q(1)$ says exactly $P(1)$, and $Q(k) \\Rightarrow Q(k+1)$ says exactly "if all of $P(1) \\dots P(k)$ then $P(k+1)$" — the strong step. Weak induction applied to $Q$ therefore delivers strong induction for $P$. The verify script swept the re-branding on the $\\Sigma$-formula: the conjunctions $Q(n)$ hold all the way to $100$. So "strong" is a misnomer of convenience — what strong induction really offers is *convenience*: when the next case genuinely needs several predecessors, you may cite them all without re-packaging.',
        },
        {
          kind: 'para',
          text: 'When do you reach for it? Whenever the truth at $k + 1$ needs more than the truth at $k$: sequences whose next value is built from *two* predecessors (Fibonacci, below), arguments that take "the largest something not exceeding" a quantity, and restart problems whose truth sets begin late and unevenly. The stamp problem is the classic drill:',
        },
        {
          kind: 'example',
          title: 'The 3-and-5 stamp problem: every amount $n \\ge 8$ is $3a + 5b$',
          steps: [
            'Claim: every amount $n \\ge 8$ can be formed from stamps of $3$ and $5$ — $n = 3a + 5b$ with whole $a, b \\ge 0$. Amounts below $8$ are a minefield: the verify script swept the gaps exactly $\\{1, 2, 4, 7\\}$ — note $6 = 3 + 3$ works but $7$ does not, so the truth set is *not* an interval.',
            'Three bases, because the step will reach back 3: $8 = 3 + 5$ ✓; $9 = 3 + 3 + 3$ ✓; $10 = 5 + 5$ ✓.',
            'Now, the strong step: fix $n \\ge 11$ and assume every amount from $8$ up to $n - 1$ is formable.',
            'Then $n - 3 \\ge 8$, and $n - 3 < n$: by the inductive hypothesis $n - 3 = 3a + 5b$ for some $a, b$.',
            'Add one more 3-stamp: $n = 3(a + 1) + 5b$ ✓ — formable.',
            'Hence, by strong induction (bases $8, 9, 10$; step of reach $3$), every $n \\ge 8$ is $3a + 5b$. The verify script matched this constructive chain against a direct search for every $n$ up to $300$ — agreement everywhere.',
            'Why strong? The step needs the truth at $n - 3$ — three rungs down — and weak induction\u2019s one-rung hand does not reach. The largest unformable amount, $7$, is called the Frobenius point of the pair $\\{3, 5\\}$; Exercise L5-2 runs the same programme on the pair $\\{4, 9\\}$.',
          ],
        },
        {
          kind: 'callout',
          tone: 'warn',
          title: 'A longer reach needs more bases',
          text: 'Strong induction does not relax the base case — when anything, it multiplies them. A step that reaches back $r$ rungs cannot fire until $r$ consecutive bases are verified by hand: the stamps needed three ($8, 9, 10$); Fibonacci\u2019s recursion below needs two. The wreck to avoid is the shifted-base confusion of Lesson 1.2 wearing a new hat: a step with reach $r$ and fewer than $r$ verified bases leaves the first $r$ numbers of the claim range floating — verify each, or the chain starts in mid-air.',
        },
        { kind: 'heading', text: 'Recursion: definitions that lean on the step' },
        {
          kind: 'para',
          text: 'Induction *proves* statements from a behaviour at $1$ plus a behaviour at the step. Recursion **defines** objects the same way — and it is the instrument that finally discharges Lesson 1.1\u2019s oldest promissory note. Back then we refused to lean on "$n + 1$": addition had not been defined, and a foundation may not borrow what it has not built. The wait ends here. Hermann Grassmann in 1861 first wrote the operations as rules of exactly this shape; Dedekind\u2019s 1888 theorem 126 — the *definition by induction* — proved that such rules really do define something. Here are the rules for addition:',
        },
        {
          kind: 'callout',
          tone: 'definition',
          title: 'Addition, defined by recursion',
          text: 'Addition is the operation $add$ on pairs of natural numbers said to be given by the two rules: **(rule 1)** $add(a, 1) = S(a)$ — adding one is one full step of counting; and **(rule 2)** $add(a, S(b)) = S(add(a, b))$ — adding the successor of $b$ is the successor of adding $b$. No other axiom mentions $add$: the two rules are its entire being.',
        },
        {
          kind: 'para',
          text: 'Read rule 2 as a machine. To compute $add(a, S(b))$: peel ONE successor off the second argument — the sum with the smaller second argument $b$ — then re-apply one successor to the result. Every addition unrolls: peel, peel, peel … until the second argument reaches $1$ and rule 1 fires. What emerges is nothing new — it is Lesson 1.1\u2019s counting, promoted to arithmetic. The unrolling of $3 + 4$ in full:',
        },
        {
          kind: 'figure',
          caption:
            'The sum 3 + 4, unrolled by the two recursion rules alone. Rule 2 peels one successor off the second argument (4, then 3, then 2); when the second argument reaches 1, rule 1 fires and converts 3 + 1 into S(3). Four applications of S in total wrap the 3 — the value 7. Every sum in arithmetic is such a run of successors.',
          svg: `<svg viewBox="0 0 760 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The sum 3 plus 4 unrolled into five boxes by the recursion rules">
  <defs>
    <marker id="unroll-arrow" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto">
      <path d="M0,0 L7,3.5 L0,7 Z" fill="currentColor"/>
    </marker>
  </defs>
  <g stroke="currentColor" stroke-width="1.5" fill="none">
    ${Array.from({ length: 5 }, (_, i) => `<rect x="90" y="${20 + 58 * i}" width="330" height="42" rx="8"${i === 4 ? ' fill="#ea580c" fill-opacity="0.12" stroke="#ea580c" stroke-width="2"' : ''}/>`).join('\n    ')}
  </g>
  <g font-size="16" fill="currentColor" text-anchor="middle">
    ${['3 + 4', 'S(3 + 3)', 'S(S(3 + 2))', 'S(S(S(3 + 1)))', 'S(S(S(S(3))))'].map((t, i) => `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="255" y="${20 + 58 * i + 27}">${t}</text>`).join('\n    ')}
  </g>
  <g font-size="11" fill="currentColor" opacity="0.75" text-anchor="end">
    ${['0 S\u2019s', '1 S', '2 S\u2019s', '3 S\u2019s', '4 S\u2019s'].map((t, i) => `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="70" y="${20 + 58 * i + 27}">${t}</text>`).join('\n    ')}
  </g>
  <g stroke="currentColor" stroke-width="1.2">
    ${Array.from({ length: 4 }, (_, i) => `<line x1="255" y1="${20 + 58 * i + 44}" x2="255" y2="${20 + 58 * (i + 1) - 2}" marker-end="url(#unroll-arrow)"/>`).join('\n    ')}
  </g>
  <g font-size="12" fill="currentColor" opacity="0.85">
    ${['rule 2 peels one successor off 4', 'rule 2 peels one successor off 3', 'rule 2 peels one successor off 2', 'the second argument is 1 — the base rule fires', 'four S\u2019s wrap 3 — the value is 7'].map((t, i) => `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="445" y="${20 + 58 * i + 26}">${t}</text>`).join('\n    ')}
  </g>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="322" font-size="12.5" fill="currentColor" opacity="0.85" text-anchor="middle">each peel adds one S; the base rule fires at 3 + 1; four S\u2019s wrap 3 — the value is 7</text>
</svg>`,
        },
        {
          kind: 'example',
          title: 'Compute $5 + 3$ using only the two recursion rules',
          steps: [
            'Rule 2, first peel: $add(5, 3) = add(5, S(2)) = S(add(5, 2))$.',
            'Rule 2, second peel: $add(5, 2) = S(add(5, 1))$, so $add(5, 3) = S(S(add(5, 1)))$.',
            'The second argument has reached $1$ — rule 1 fires: $add(5, 1) = S(5)$.',
            'Collect the successors: $add(5, 3) = S(S(S(5))) = S^3(5)$.',
            'Run the steps: $S(5) = 6$, then $S^2(5) = 7$, then $S^3(5) = 8$.',
            'Hence $5 + 3 = 8$ — two peels and a base, three applications of $S$ in all. (The verify script ran this engine on every pair up to $60 \\times 60$: all $3600$ values agree with ordinary addition.)',
          ],
        },
        {
          kind: 'para',
          text: 'Multiplication rides on addition the same way addition rides on succession:',
        },
        {
          kind: 'callout',
          tone: 'definition',
          title: 'Multiplication, defined by recursion',
          text: 'Multiplication is the operation $mul$ said to be given by the two rules: **(rule 1)** $mul(a, 1) = a$ — one copy of $a$ is just $a$; and **(rule 2)** $mul(a, S(b)) = add(mul(a, b),\\, a)$ — the product with the successor of $b$ is the old product plus one more copy of $a$. "Repeated addition" is not a metaphor here; it is the definition, clause by clause.',
        },
        {
          kind: 'para',
          text: 'Watch the machine build the three-times table: $mul(3, 1) = 3$ by rule 1; $mul(3, 2) = add(mul(3, 1), 3) = add(3, 3) = 6$; $mul(3, 3) = add(6, 3) = 9$; $mul(3, 4) = add(9, 3) = 12$. The chain $3, 6, 9, 12$ adds one more $3$ at each link — the schoolyard chant, now a theorem-shaped consequence of two lines. And the laws of arithmetic, which Foundation Mathematics listed as rules to obey, now move to the provable column: the **shift law** $add(S(a), b) = S(add(a, b))$, the **shuffle law** $add(a, S(b)) = add(S(a), b)$, commutativity $add(a, b) = add(b, a)$, and distribution $mul(a, add(b, c)) = add(mul(a, b), mul(a, c))$ are all induction arguments over the recursion rules — Exercises L4 and L5 walk three of them in full, and the verify script swept each through the engine (the shift and shuffle laws to $60 \\times 60$; distribution\u2019s instance $2 \\cdot (3 + 4) = 2 \\cdot 3 + 2 \\cdot 4 = 14$ computed through the rules alone). One honest scope note: that these definitions really pin down a *unique* operation — Dedekind\u2019s theorem 126 — is a result of formal logic whose proof lies beyond this book; here we lean on the two rules\u2019 evident determinism, and say so.',
        },
        { kind: 'heading', text: 'Fibonacci\u2019s ledger' },
        {
          kind: 'para',
          text: 'Recursion is not only for founding arithmetic; it is how mathematics still defines new objects every day. The most famous recursively defined sequence in the world was born as bookkeeping. Leonardo of Pisa — Fibonacci — posed the problem in his 1202 *Liber Abaci*: a newborn pair of rabbits, one male, one female, is placed in a field; rabbits mature for one month, and from their second month of life every mature pair produces one new pair per month; no rabbit dies. How many pairs after a year? The ledger writes itself. Month $1$: the newborn pair — $1$. Month $2$: it matures — still $1$. Month $3$: it produces — $2$. From then on, each month\u2019s total is last month\u2019s survivors plus the newborns of every mature pair — and the newborns of this month are exactly the pairs alive two months ago:',
        },
        {
          kind: 'table',
          caption: 'Fibonacci\u2019s ledger: each month\u2019s pair count is the sum of the two before it — the recursion made visible',
          head: ['Month', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
          rows: [
            ['Pairs', '1', '1', '2', '3', '5', '8', '13', '21', '34', '55', '89', '144'],
          ],
        },
        {
          kind: 'para',
          text: 'In symbols: $F_1 = F_2 = 1$, and $F_n = F_{n-1} + F_{n-2}$ for $n \\ge 3$. Notice what the recursion needs: not one predecessor but TWO. Weak induction\u2019s one-rung step cannot even state the verification; strong induction is the natural habitat — the truth at $n$ leans on $n - 1$ and $n - 2$ at once. One more line of the ledger: month $13$ holds $89 + 144 = 233$ pairs, and Fibonacci\u2019s own arithmetic closes the year by adding the $144$ newborns of the last month to the $233$ survivors: $377$ pairs in the field — the fourteenth value of the sequence, $F_{14} = 144 + 233 = 377$. (The verify script carried the ledger to $F_{20} = 6765$ and checked every value against the recursion.)',
        },
        {
          kind: 'para',
          text: 'The picture below paints the ledger\u2019s twelfth month as Fibonacci\u2019s 1202 problem asked it: one walled Pisan meadow, holding the whole year\u2019s arithmetic at once. The lone pair nibbling by the wooden gate in the foreground is month $1$ — the newborn pair the problem plants in the field. Behind them the meadow thickens in waves: pairs born last month standing beside the mature pairs that produced them, every cluster the sum of the two clusters before it, exactly the table\u2019s column read as a landscape. No numerals are painted: the numbers stay in the ledger above, where a recursion belongs — the field carries the story, the table carries the arithmetic, and the rule joining them is the one this lesson spent its whole length earning.',
        },
        {
          kind: 'image',
          src: '/figures/arithmetic-and-number-systems/ans-1-3-fibonacci-rabbit-field.webp',
          alt: 'A soft storybook watercolor scene: a sunlit walled meadow near Pisa in 1202 with golden-green grass and wildflowers, one small pair of young rabbits by a wooden gate in the foreground and larger clusters of rabbit pairs lounging and hopping toward the back, an old stone farmhouse with cypress trees on the hillside beyond a low stone wall, warm afternoon light in amber, sage green and dusty rose washes.',
          caption:
            'Fibonacci\u2019s field at the ledger\u2019s twelfth month. The lone pair at the gate is month 1; each cluster behind it is the sum of the two clusters before it — the recursion $F_n = F_{n-1} + F_{n-2}$ drawn as a landscape, with the arithmetic itself kept in the ledger table above.',
        },
        {
          kind: 'para',
          text: 'Properties of recursively defined sequences are proved by induction over the recursion — the ledger\u2019s structure *is* the induction. Three of its facts are banked as exercises: the sum of the first $n$ values is $F_{n+2} - 1$ (swept to $n = 30$; instance $1 + 1 + 2 + 3 + 5 + 8 = 20 = F_8 - 1$); consecutive Fibonacci numbers share no divisor (swept to $25$ — the proof needs Euclid\u2019s algorithm, chapter 3); and Zeckendorf\u2019s theorem, that every natural number is a sum of non-consecutive Fibonaccis ($100 = 89 + 8 + 3$; Exercise L6-2 runs the strong induction). A sequence invented to count rabbits now paces growth models, algorithms and the analysis of spirals — and its engine is precisely this lesson\u2019s ground floor: base, step, and the licence to lean on what came before.',
        },
        {
          kind: 'terms',
          items: [
            {
              term: 'Least-number principle',
              def: 'Every nonempty set of natural numbers has a least element. Equivalent to induction (both directions proved in this lesson); the engine of descent and of chapter 2\u2019s division algorithm.',
            },
            {
              term: 'Well-ordered',
              def: 'Said of an ordered set in which every nonempty subset has a least element (Cantor\u2019s coinage: wohlgeordnet, 1883). The natural numbers are the prototype; the clause "nonempty" excludes the empty set, which has nothing to be least.',
            },
            {
              term: 'Minimal counterexample',
              def: 'The least element of a supposed failure set, delivered by the least-number principle. If its own structure forces a smaller failure into existence, it cannot exist — the claim is proved.',
            },
            {
              term: 'Descent',
              def: 'The proof shape that runs induction backwards: suppose a least counterexample, produce a strictly smaller one, contradict minimality. Fermat\u2019s "infinite descent" is the classical form.',
            },
            {
              term: 'Strong induction',
              def: 'The step borrows ALL of $P(1), \\dots, P(k)$ to prove $P(k+1)$. Interchangeable with weak induction by the conjunction re-branding $Q(n) = P(1) \\wedge \\cdots \\wedge P(n)$; the natural tool when the next case needs several predecessors.',
            },
            {
              term: 'Frobenius point',
              def: 'The largest amount NOT formable from stamps of a given pair — $7$ for the pair $\\{3, 5\\}$, $23$ for $\\{4, 9\\}$: one below the first window of consecutive formable amounts from which strong induction\u2019s step can reach back. The stamp problems of this lesson and Exercise L5 are the canonical drills.',
            },
            {
              term: 'Recursive definition',
              def: 'A definition by a base rule at $1$ and a step rule from $S$: each value determined from earlier ones. Addition: $add(a, 1) = S(a)$, $add(a, S(b)) = S(add(a, b))$.',
            },
            {
              term: 'Recursion theorem',
              def: 'Dedekind\u2019s theorem 126 (1888), "the definition by induction": a recursive definition determines a unique function. The formal proof belongs to logic; this book leans on the two rules\u2019 determinism and says so.',
            },
            {
              term: 'Fibonacci sequence',
              def: 'The ledger $F_1 = F_2 = 1$, $F_n = F_{n-1} + F_{n-2}$ — from the 1202 rabbit problem; the year closes at $377$ pairs. The canonical two-rung recursion, and the source of Zeckendorf\u2019s representation.',
            },
          ],
        },
        {
          kind: 'quiz',
          items: [
            {
              q: 'The least-number principle states that every ______ set of natural numbers has a least element.',
              options: ['finite', 'nonempty', 'infinite', 'proper'],
              answer: 1,
              explain:
                'The clause is **nonempty** — the empty set has no elements, hence no least one, and the principle would simply be false without the clause. Options (a) and (c): both finite and infinite sets qualify when nonempty — the evens are infinite and have least element 2. Option (d): "proper" (a subset smaller than the whole) is irrelevant to the principle.',
            },
            {
              q: 'This lesson proved a certain principle equivalent to mathematical induction — each derived from the other. Which?',
              options: [
                'the trichotomy of order',
                'the no-return lemma',
                'the least-number principle — every nonempty set of naturals has a least element',
                'the injectivity of the successor',
              ],
              answer: 2,
              explain:
                'The twinhood is the lesson\u2019s centrepiece: induction implies the least-number principle (the sweep statement $Q(n)$ argument), and the least-number principle implies induction (the least-failure argument). Options (a) and (b) are Lesson 1.1\u2019s order facts — true, but not equivalent to induction. Option (d) is axiom (iii), an assumption rather than an equivalent.',
            },
            {
              q: 'To prove "every $n \\ge 2$ has a prime divisor", you suppose a least counterexample exists, write it composite, and let its smaller factor drag in a smaller counterexample. This technique is called:',
              options: [
                'the base-case audit',
                'minimal-counterexample descent',
                'the shifted base',
                'recursive definition',
              ],
              answer: 1,
              explain:
                'Descent: the least failure is shot down by forcing a strictly smaller one into existence, contradicting minimality. Option (c) is Lesson 1.2\u2019s restarted-base technique for induction proper. Option (d) is this lesson\u2019s definition instrument — related machinery, different job. Option (a) is not a named technique.',
            },
            {
              q: 'With the recursion rules $add(a, 1) = S(a)$ and $add(a, S(b)) = S(add(a, b))$, the value $add(3, 2)$ is:',
              options: [
                '$S(S(3)) = 5$',
                '$S(3) = 4$',
                '$add(2, 3)$, which the rules leave undefined',
                '$3 \\times 2 = 6$',
              ],
              answer: 0,
              explain:
                'One peel: $add(3, 2) = add(3, S(1)) = S(add(3, 1)) = S(S(3)) = 5$. Option (b) stops one peel short — $add(3, 2)$ still has second argument $2$. Option (c): the rules leave nothing undefined; the order of arguments does not matter to definability. Option (d) is multiplication, not addition.',
            },
            {
              q: 'Why does the least-number principle insist on "nonempty"?',
              options: [
                'because empty sets are not legitimate objects in mathematics',
                'because the least element of the empty set would have to be 1, and 1 is reserved',
                'because only finite sets can be searched for a least element',
                'because the empty set has no elements at all, so there is no least one to find — the clause rules out this vacuous wreck',
              ],
              answer: 3,
              explain:
                'The empty set contains nothing, so it contains no least element; without the clause the "principle" would assert a least element where there is nothing at all. Option (a): empty sets are perfectly legitimate — the principle just makes no claim about them. Option (b): the issue is absence of elements, not which element would do. Option (c): infinitude is no obstacle — the evens are infinite and still have least element 2.',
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
                  q: 'Find the least element of each set by direct search from $1$: (i) the set of $n$ with $n^2 > 100$; (ii) the set of $n$ with $2^n > n^2$. For (ii), say which of $n = 1, 2, 3, 4, 5$ succeed.',
                  solution: [
                    '(i) Test upward: $10^2 = 100$, which is not $> 100$; $11^2 = 121 > 100$ ✓. The least element is $11$.',
                    '(ii) Test upward: $n = 1$: $2^1 = 2 > 1$ ✓ — true already at the first number.',
                    'Keep testing: $n = 2$: $4 > 4$ fails (equality); $n = 3$: $8 > 9$ fails; $n = 4$: $16 > 16$ fails. The claim dies at $2, 3, 4$.',
                    '$n = 5$: $32 > 25$ ✓, and the powers of two never look back.',
                    'Hence (i) least $11$; (ii) least $1$ — and the truth set $\\{1, 5, 6, 7, \\dots\\}$ is not an interval: a least element needs no neighbourhood.',
                  ],
                  answer: '(i) 11; (ii) 1 (with 2, 3, 4 all failing)',
                  figures: [
                    {
                      caption: 'The least-element scan of part (ii), drawn n = 1 to 8: 2ⁿ beats n² at 1, dies at 2, 3, 4 (equality twice), and never looks back from 5 on. The truth set {1, 5, 6, 7, …} is not an interval — which is the point: a least element needs no neighbourhood, and the upward scan still stops at the first member.',
                      svg: `<svg viewBox="0 0 760 236" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Eight boxes for n equals 1 to 8 comparing 2 to the n against n squared: true at 1, false at 2, 3, 4, true from 5 to 8 — the truth set is not an interval">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="28" font-size="13" fill="currentColor" text-anchor="middle">the scan for 2ⁿ &gt; n²: true at 1 — dead at 2, 3, 4 — never looks back from 5 on</text>
  <g stroke="currentColor" stroke-width="1.4" fill="none">
    ${Array.from({ length: 8 }, (_, i) => `<rect x="${20 + 88 * i}" y="48" width="80" height="84" rx="8"${[1, 5, 6, 7, 8].includes(i + 1) ? ` fill="${i === 0 ? '#f59e0b' : '#16a34a'}" fill-opacity="0.08" stroke="${i === 0 ? '#f59e0b' : '#16a34a'}" stroke-width="1.6"` : ''}/>`).join('\n    ')}
  </g>
  <g font-size="11.5" fill="currentColor" opacity="0.8" text-anchor="middle">
    ${Array.from({ length: 8 }, (_, i) => `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${60 + 88 * i}" y="66">n = ${i + 1}</text>`).join('\n    ')}
  </g>
  <g font-size="12.5" fill="currentColor" text-anchor="middle">
    ${Array.from({ length: 8 }, (_, i) => `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${60 + 88 * i}" y="88">2${'¹²³⁴⁵⁶⁷⁸'[i]} = ${2 ** (i + 1)}</text>`).join('\n    ')}
    ${Array.from({ length: 8 }, (_, i) => `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${60 + 88 * i}" y="108">${i + 1}² = ${(i + 1) ** 2}</text>`).join('\n    ')}
  </g>
  <g font-size="14" text-anchor="middle">
    ${Array.from({ length: 8 }, (_, i) => `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${60 + 88 * i}" y="128" fill="${2 ** (i + 1) > (i + 1) ** 2 ? '#16a34a' : '#dc2626'}">${2 ** (i + 1) > (i + 1) ** 2 ? '✓' : '✗'}</text>`).join('\n    ')}
  </g>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="160" font-size="12" fill="#166534" text-anchor="middle">least element 1 — an upward scan stops at the first member: 2¹ = 2 &gt; 1 ✓</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="182" font-size="12" fill="currentColor" opacity="0.85" text-anchor="middle">the truth set {1, 5, 6, 7, …} is not an interval: it starts, dies, restarts — a least element needs no neighbourhood</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="212" font-size="12" fill="currentColor" opacity="0.85" text-anchor="middle">part (i): 10² = 100 is not &gt; 100; 11² = 121 ✓ — the least element is 11</text>
</svg>`,
                    },
                  ],
                },
                {
                  q: 'Write out the first eight Fibonacci numbers, and confirm $F_7 = F_6 + F_5$ by direct addition.',
                  solution: [
                    'The recursion: $F_1 = F_2 = 1$, then each value is the sum of the two before it.',
                    'The ledger: $1, 1, 2, 3, 5, 8, 13, 21$.',
                    'Confirm the seventh: $F_7 = F_6 + F_5 = 8 + 5 = 13$ ✓.',
                    'Hence the eight values stand, each one the sum of its two predecessors — the two-rung recursion of the ledger.',
                  ],
                  answer: '1, 1, 2, 3, 5, 8, 13, 21; F₇ = 8 + 5 = 13 ✓',
                },
              ],
            },
            {
              level: 'L2',
              questions: [
                {
                  q: 'Unroll $add(4, 3)$ completely by the two recursion rules — write every intermediate expression — and state the value.',
                  solution: [
                    'Rule 2, first peel: $add(4, 3) = add(4, S(2)) = S(add(4, 2))$.',
                    'Rule 2, second peel: $add(4, 2) = S(add(4, 1))$, so $add(4, 3) = S(S(add(4, 1)))$.',
                    'The second argument is now $1$ — rule 1 fires: $add(4, 1) = S(4)$.',
                    'Collect: $add(4, 3) = S(S(S(4))) = S^3(4)$.',
                    'Run the steps: $S(4) = 5$, $S^2(4) = 6$, $S^3(4) = 7$.',
                    'Hence $add(4, 3) = 7$ — two peels and a base, three applications of $S$ in all.',
                  ],
                  answer: 'add(4, 3) = S³(4) = 7',
                  figures: [
                    {
                      caption: 'The unroll of add(4, 3) — the same peel machine as the lesson\u2019s 3 + 4 unroll, one peel fewer: rule 2 strips the second argument from 3 to 2 to 1, rule 1 fires at add(4, 1) = S(4), and three applications of S wrap the 4. Running the steps gives 5, 6, 7.',
                      svg: `<svg viewBox="0 0 760 316" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The sum 4 plus 3 unrolled into four boxes by the recursion rules, ending at the value 7">
  <defs>
    <marker id="unroll43-a" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto">
      <path d="M0,0 L7,3.5 L0,7 Z" fill="currentColor"/>
    </marker>
  </defs>
  <g stroke="currentColor" stroke-width="1.5" fill="none">
    ${Array.from({ length: 4 }, (_, i) => `<rect x="100" y="${18 + 62 * i}" width="320" height="44" rx="8"${i === 3 ? ' fill="#ea580c" fill-opacity="0.12" stroke="#ea580c" stroke-width="2"' : ''}/>`).join('\n    ')}
  </g>
  <g font-size="16" fill="currentColor" text-anchor="middle">
    ${['add(4, 3)', 'S(add(4, 2))', 'S(S(add(4, 1)))', 'S(S(S(4)))'].map((t, i) => `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="260" y="${18 + 62 * i + 27}">${t}</text>`).join('\n    ')}
  </g>
  <g font-size="11" fill="currentColor" opacity="0.75" text-anchor="end">
    ${['0 S\u2019s', '1 S', '2 S\u2019s', '3 S\u2019s'].map((t, i) => `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="84" y="${18 + 62 * i + 27}">${t}</text>`).join('\n    ')}
  </g>
  <g stroke="currentColor" stroke-width="1.2">
    ${Array.from({ length: 3 }, (_, i) => `<line x1="260" y1="${18 + 62 * i + 46}" x2="260" y2="${18 + 62 * (i + 1) - 2}" marker-end="url(#unroll43-a)"/>`).join('\n    ')}
  </g>
  <g font-size="12" fill="currentColor" opacity="0.85">
    ${['rule 2 peels one successor off 3', 'rule 2 peels one successor off 2', 'the second argument is 1 — rule 1 fires'].map((t, i) => `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="450" y="${18 + 62 * i + 26}">${t}</text>`).join('\n    ')}
  </g>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="450" y="${18 + 62 * 3 + 26}" font-size="12" fill="#16a34a">run the steps: 4 → 5 → 6 → 7</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="288" font-size="12.5" fill="currentColor" opacity="0.85" text-anchor="middle">two peels and a base — three applications of S wrap the 4 — the value is 7</text>
</svg>`,
                    },
                  ],
                },
                {
                  q: 'Compute $mul(3, 4)$ by the multiplication recursion, writing the chain $mul(3, 4) \\to mul(3, 3) \\to mul(3, 2) \\to mul(3, 1)$ with the add-rule at each link, and confirm the final value.',
                  solution: [
                    'Rule 2 unpacks each level: $mul(3, 4) = add(mul(3, 3),\\, 3)$, $mul(3, 3) = add(mul(3, 2),\\, 3)$, $mul(3, 2) = add(mul(3, 1),\\, 3)$.',
                    'The base rule fires: $mul(3, 1) = 3$.',
                    'Climb back up: $mul(3, 2) = add(3, 3) = 6$.',
                    'Then $mul(3, 3) = add(6, 3) = 9$, and $mul(3, 4) = add(9, 3) = 12$.',
                    'Hence $mul(3, 4) = 12$ — the chain $3, 6, 9, 12$ adds one more $3$ per link: repeated addition is the definition, not a metaphor.',
                  ],
                  answer: 'mul(3, 4) = 12 via the chain 3 → 6 → 9 → 12',
                  figures: [
                    {
                      caption: 'mul(3, 4) unpacked, then climbed. Down: rule 2 rewrites each product as the product below it plus one more 3, until rule 1 grounds the chain — one copy of 3 is 3. Up: the climb adds one more 3 at each link — 3, 6, 9, 12 — which IS the definition of repeated addition, not a metaphor about it.',
                      svg: `<svg viewBox="0 0 760 316" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The multiplication recursion unpacks mul(3,4) down to the base rule, then the climb adds one more 3 per link to reach 12">
  <defs>
    <marker id="mul34-a" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto">
      <path d="M0,0 L7,3.5 L0,7 Z" fill="currentColor"/>
    </marker>
  </defs>
  <g stroke="currentColor" stroke-width="1.5" fill="none">
    ${Array.from({ length: 4 }, (_, i) => `<rect x="60" y="${18 + 62 * i}" width="330" height="44" rx="8"${i === 3 ? ' fill="#ea580c" fill-opacity="0.12" stroke="#ea580c" stroke-width="2"' : ''}/>`).join('\n    ')}
  </g>
  <g font-size="11" fill="currentColor" opacity="0.75" text-anchor="end">
    ${['rule 2', 'rule 2', 'rule 2', 'rule 1'].map((t, i) => `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="48" y="${18 + 62 * i + 27}">${t}</text>`).join('\n    ')}
  </g>
  <g font-size="15" fill="currentColor" text-anchor="middle">
    ${['mul(3, 4) = add(mul(3, 3), 3)', 'mul(3, 3) = add(mul(3, 2), 3)', 'mul(3, 2) = add(mul(3, 1), 3)', 'mul(3, 1) = 3'].map((t, i) => `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="225" y="${18 + 62 * i + 27}">${t}</text>`).join('\n    ')}
  </g>
  <g stroke="currentColor" stroke-width="1.2">
    ${Array.from({ length: 3 }, (_, i) => `<line x1="225" y1="${18 + 62 * i + 46}" x2="225" y2="${18 + 62 * (i + 1) - 2}" marker-end="url(#mul34-a)"/>`).join('\n    ')}
  </g>
  <g font-size="12" fill="#16a34a">
    ${['climb: add(9, 3) = 12', 'climb: add(6, 3) = 9', 'climb: add(3, 3) = 6'].map((t, i) => `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="415" y="${18 + 62 * i + 26}">${t}</text>`).join('\n    ')}
  </g>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="415" y="${18 + 62 * 3 + 26}" font-size="12" fill="currentColor" opacity="0.85">one copy of 3 is 3 — the ground floor</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="288" font-size="12.5" fill="currentColor" opacity="0.85" text-anchor="middle">down the unpack, up the climb: 3, 6, 9, 12 — one more 3 added at each link</text>
</svg>`,
                    },
                  ],
                },
              ],
            },
            {
              level: 'L3',
              questions: [
                {
                  q: 'Prove by induction on $n$: $F_1 + F_2 + \\cdots + F_n = F_{n+2} - 1$, where $F_1 = F_2 = 1$ and $F_m = F_{m-1} + F_{m-2}$. Verify the base at $n = 1$ and the instance $n = 6$.',
                  solution: [
                    'Base: $n = 1$: the left side is $F_1 = 1$; the right side is $F_3 - 1 = 2 - 1 = 1$ ✓.',
                    'Now, assume the identity at $k$: $F_1 + \\cdots + F_k = F_{k+2} - 1$.',
                    'Append the next value: $F_1 + \\cdots + F_k + F_{k+1} = (F_{k+2} - 1) + F_{k+1}$.',
                    'Regroup by the Fibonacci recursion: $F_{k+1} + F_{k+2} = F_{k+3}$.',
                    'So the new sum is $F_{k+3} - 1$ — exactly the closed form at $k + 1$ ✓.',
                    'Hence the step; with the base, the identity holds for every $n$. Instance: $1 + 1 + 2 + 3 + 5 + 8 = 20 = F_8 - 1 = 21 - 1$ ✓ (the verify script swept it to $n = 30$).',
                  ],
                  answer: 'Σ Fᵢ = Fₙ₊₂ − 1 for all n ≥ 1; at n = 6: 20 = 21 − 1 ✓',
                },
                {
                  q: 'Prove by strong induction: every $n \\ge 2$ is a product of primes (a single prime counting as a product of one). Verify $12 = 2 \\cdot 2 \\cdot 3$ and $60 = 2 \\cdot 2 \\cdot 3 \\cdot 5$.',
                  solution: [
                    'Base: $n = 2$ is prime — a product of one prime ✓ ($n = 3$ likewise).',
                    'Now, assume every $m$ with $2 \\le m \\le k$ is a product of primes (the strong hypothesis).',
                    'Take $k + 1 \\ge 3$. Case one: $k + 1$ is prime — it is its own one-prime product, done.',
                    'Case two: $k + 1$ is composite: $k + 1 = a \\cdot b$ with $2 \\le a, b \\le k$ — both STRICTLY smaller than $k + 1$.',
                    'By the hypothesis, $a$ and $b$ are each products of primes; string the two factor lists together: $k + 1$ is a product of primes ✓.',
                    'Hence the step; with the base, every $n \\ge 2$ factors into primes. Instances: $12 = 2 \\cdot 2 \\cdot 3$; $60 = 2 \\cdot 2 \\cdot 3 \\cdot 5$ ✓ (the script swept the claim to $300$). Chapter 4 upgrades existence to UNIQUENESS — the fundamental theorem of arithmetic.',
                  ],
                  answer: 'every n ≥ 2 is a product of primes; 12 = 2·2·3, 60 = 2·2·3·5',
                  figures: [
                    {
                      caption: 'The composite branch of the strong step as descent trees, run on the two instances: 12 splits 3 · 4 and 60 splits 4 · 15 — each factor strictly smaller — and the descent stops only at primes (green leaves), whose factor lists string together: 12 = 2 · 2 · 3, 60 = 2 · 2 · 3 · 5. Prime nodes are their own one-prime products — case one of the proof.',
                      svg: `<svg viewBox="0 0 760 304" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two factorisation descent trees: 12 splits into 3 and 4, the 4 splits into 2 and 2; 60 splits into 4 and 15, the 4 into 2 and 2 and the 15 into 3 and 5 — primes as green leaves, with 12 equals 2 times 2 times 3 and 60 equals 2 times 2 times 3 times 5 below">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="28" font-size="13" fill="currentColor" text-anchor="middle">case two: k + 1 = a · b with 2 ≤ a, b ≤ k — both strictly smaller: descend until only primes remain</text>
  <g stroke="currentColor" stroke-width="1.2" fill="none">
    <line x1="170" y1="92" x2="110" y2="148"/>
    <line x1="170" y1="92" x2="230" y2="148"/>
    <line x1="230" y1="186" x2="170" y2="232"/>
    <line x1="230" y1="186" x2="290" y2="232"/>
    <line x1="530" y1="92" x2="430" y2="148"/>
    <line x1="530" y1="92" x2="630" y2="148"/>
    <line x1="430" y1="186" x2="370" y2="232"/>
    <line x1="430" y1="186" x2="490" y2="232"/>
    <line x1="630" y1="186" x2="570" y2="232"/>
    <line x1="630" y1="186" x2="690" y2="232"/>
  </g>
  <g font-size="15" fill="currentColor" text-anchor="middle">
    <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="170" y="80">12</text>
    <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="110" y="174">3</text>
    <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="230" y="174">4</text>
    <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="530" y="80">60</text>
    <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="430" y="174">4</text>
    <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="630" y="174">15</text>
  </g>
  <g font-size="15" fill="#166534" text-anchor="middle">
    <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="170" y="256">2</text>
    <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="290" y="256">2</text>
    <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="370" y="256">2</text>
    <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="490" y="256">2</text>
    <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="570" y="256">3</text>
    <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="690" y="256">5</text>
  </g>
  <g stroke="currentColor" stroke-width="1.4" fill="none">
    <rect x="138" y="56" width="64" height="36" rx="8"/>
    <rect x="78" y="150" width="64" height="36" rx="8" fill="#16a34a" fill-opacity="0.12" stroke="#16a34a"/>
    <rect x="198" y="150" width="64" height="36" rx="8"/>
    <rect x="498" y="56" width="64" height="36" rx="8"/>
    <rect x="398" y="150" width="64" height="36" rx="8"/>
    <rect x="598" y="150" width="64" height="36" rx="8"/>
  </g>
  <g stroke="#16a34a" stroke-width="1.4" fill="#16a34a" fill-opacity="0.08">
    <rect x="138" y="234" width="64" height="36" rx="8"/>
    <rect x="258" y="234" width="64" height="36" rx="8"/>
    <rect x="338" y="234" width="64" height="36" rx="8"/>
    <rect x="458" y="234" width="64" height="36" rx="8"/>
    <rect x="538" y="234" width="64" height="36" rx="8"/>
    <rect x="658" y="234" width="64" height="36" rx="8"/>
  </g>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="170" y="296" font-size="12.5" fill="#166534" text-anchor="middle">12 = 2 · 2 · 3</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="530" y="296" font-size="12.5" fill="#166534" text-anchor="middle">60 = 2 · 2 · 3 · 5</text>
</svg>`,
                    },
                  ],
                },
              ],
            },
            {
              level: 'L4',
              questions: [
                {
                  q: 'Prove the shift law: $add(S(a), b) = S(add(a, b))$ for all $a, b$, by induction on $b$, using only the two recursion rules of addition.',
                  solution: [
                    'Base: $b = 1$: the left side is $add(S(a), 1) = S(S(a))$ by rule 1; the right side is $S(add(a, 1)) = S(S(a))$ by rule 1 — equal ✓.',
                    'Now, assume the law at $b = k$: $add(S(a), k) = S(add(a, k))$.',
                    'Step: $add(S(a), S(k)) = S(add(S(a), k))$ by rule 2.',
                    'Feed the hypothesis: $S(add(S(a), k)) = S(S(add(a, k)))$.',
                    'And by rule 2 on the other side, $S(add(a, S(k))) = S(S(add(a, k)))$ — the same expression.',
                    'Hence $add(S(a), S(k)) = S(add(a, S(k)))$: the law at $k + 1$; with the base, it holds for every $b$. (The verify script swept the law through $60 \\times 60$.)',
                  ],
                  answer: 'add(S(a), b) = S(add(a, b)) for all a, b',
                },
                {
                  q: 'Prove the shuffle law: $add(a, S(b)) = add(S(a), b)$ for all $a, b$, by induction on $b$, combining rule 2 with the shift law of the previous exercise.',
                  solution: [
                    'Base: $b = 1$: the left side is $add(a, S(1)) = S(add(a, 1)) = S(S(a))$ by rule 2 then rule 1.',
                    'The right side is $add(S(a), 1) = S(S(a))$ by rule 1 — equal ✓.',
                    'Now, assume the law at $b = k$: $add(a, S(k)) = add(S(a), k)$.',
                    'Step: $add(a, S(S(k))) = S(add(a, S(k)))$ by rule 2.',
                    'Feed the hypothesis: $= S(add(S(a), k))$.',
                    'And by rule 2 applied to $add(S(a), S(k))$: $add(S(a), S(k)) = S(add(S(a), k))$ — the same expression.',
                    'Hence $add(a, S(S(k))) = add(S(a), S(k))$: the law at $k + 1$; with the base, it holds for every $b$ — and it is the hinge on which commutativity (next level) turns.',
                  ],
                  answer: 'add(a, S(b)) = add(S(a), b) for all a, b',
                },
              ],
            },
            {
              level: 'L5',
              questions: [
                {
                  q: 'Prove that addition is commutative: $add(a, b) = add(b, a)$ for all $a, b$. Plan: first prove the sub-lemma $add(1, b) = S(b)$ by induction on $b$; then induct on $b$ for the main claim, using the shift and shuffle laws.',
                  solution: [
                    'Sub-lemma: $add(1, b) = S(b)$. Base: $add(1, 1) = S(1)$ by rule 1 ✓. Step: $add(1, S(k)) = S(add(1, k)) = S(S(k))$ by rule 2 and the hypothesis ✓.',
                    'Main claim, base $b = 1$: $add(a, 1) = S(a)$ by rule 1, and $add(1, a) = S(a)$ by the sub-lemma — equal ✓.',
                    'Step: assume $add(a, k) = add(k, a)$ for arbitrary $a$.',
                    'Then $add(a, S(k)) = add(S(a), k)$ by the shuffle law.',
                    'And $add(S(a), k) = S(add(a, k))$ by the shift law.',
                    'Feed the hypothesis: $S(add(k, a))$; and by the shift law with roles swapped, $add(S(k), a) = S(add(k, a))$ — so $add(a, S(k)) = add(S(k), a)$, i.e. commutativity at $k + 1$ ✓.',
                    'Hence the step; with the base, $add(a, b) = add(b, a)$ for every $a, b$. (The verify script swept the engine\u2019s commutativity through $60 \\times 60$; the same programme proves associativity and, for $mul$, distribution.)',
                  ],
                  answer: 'add(a, b) = add(b, a) for all a, b',
                },
                {
                  q: 'The stamp denominations are $4$ and $9$. Verify the four bases $24 = 4 \\cdot 6$, $25 = 4 \\cdot 4 + 9$, $26 = 4 \\cdot 2 + 9 \\cdot 2$, $27 = 9 \\cdot 3$; then prove by strong induction that every $n \\ge 24$ is $4a + 9b$. Confirm that $23$ cannot be so written.',
                  solution: [
                    'The bases ✓: $24 = 4 \\times 6$; $25 = 4 \\times 4 + 9$; $26 = 4 \\times 2 + 9 \\times 2$; $27 = 9 \\times 3$.',
                    'Now, the strong step: fix $n \\ge 28$ and assume every amount from $24$ up to $n - 1$ is formable.',
                    'Then $n - 4 \\ge 24$ and $n - 4 < n$: by the hypothesis $n - 4 = 4a + 9b$ for some $a, b$.',
                    'Add one more 4-stamp: $n = 4(a + 1) + 9b$ ✓.',
                    'Hence, by strong induction (four consecutive bases; step of reach $4$), every $n \\ge 24$ is $4a + 9b$ (the script swept $24 \\ldots 300$: no exceptions).',
                    'Why $23$ fails: $23 - 9t$ for $t = 0, 1, 2$ gives $23, 14, 5$ — none divisible by $4$, so no split works. The Frobenius point of $\\{4, 9\\}$ is $23$, exactly four below the first proven window — the pattern the $\\{3, 5\\}$ illustration foreshadowed.',
                  ],
                  answer: 'every n ≥ 24 is 4a + 9b; 23 is not (the Frobenius point of {4, 9})',
                  figures: [
                    {
                      caption: 'The {4, 9} stamp line around the proven window: the four consecutive bases 24–27 are verified by hand, and the strong step reaches back 4 rungs — n − 4 — adding one 4-stamp. 23, four below the window, admits no split 4a + 9b (23 − 9t is never a multiple of 4): the Frobenius point of the pair.',
                      svg: `<svg viewBox="0 0 760 252" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Number line 20 to 30: amounts 24 to 27 marked as the four verified bases, 23 marked red as the Frobenius point, with the strong step reaching back four rungs from n to n minus 4">
  <defs>
    <marker id="stamp49-a" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto">
      <path d="M0,0 L7,3.5 L0,7 Z" fill="currentColor"/>
    </marker>
  </defs>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="36" font-size="12.5" fill="currentColor" text-anchor="middle">every n ≥ 24 is formable: n − 4 ≥ 24 is formable by the hypothesis — add one 4-stamp</text>
  <path d="M 506 117 Q 402 48 298 117" fill="none" stroke="currentColor" stroke-width="1.3" marker-end="url(#stamp49-a)"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="402" y="58" font-size="12.5" fill="currentColor" text-anchor="middle">the strong step: n − 4</text>
  <line x1="60" y1="130" x2="672" y2="130" stroke="currentColor" stroke-width="1.5"/>
  <g stroke="currentColor" stroke-width="1.2">
    ${Array.from({ length: 11 }, (_, i) => `<line x1="${90 + i * 52}" y1="124" x2="${90 + i * 52}" y2="136"/>`).join('\n    ')}
  </g>
  <g font-size="12" fill="currentColor" text-anchor="middle">
    ${Array.from({ length: 11 }, (_, i) => `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${90 + i * 52}" y="160">${20 + i}</text>`).join('\n    ')}
  </g>
  <g>
    ${Array.from({ length: 11 }, (_, i) => {
      const n = 20 + i
      const cx = 90 + i * 52
      if (n === 23) return `<circle cx="${cx}" cy="130" r="6" fill="#dc2626"/>`
      if (n >= 24 && n <= 27) return `<circle cx="${cx}" cy="130" r="6" fill="#16a34a"/>`
      return `<circle cx="${cx}" cy="130" r="5" fill="none" stroke="currentColor" stroke-width="1.3"/>`
    }).join('\n    ')}
  </g>
  <path d="M 286 176 L 286 182 L 466 182 L 466 176" fill="none" stroke="#16a34a" stroke-width="1.3"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="376" y="198" font-size="11.5" fill="#166534" text-anchor="middle">the four verified bases: 24, 25, 26, 27</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="246" y="218" font-size="11.5" fill="#dc2626" text-anchor="middle">23: 23 − 9t = 23, 14, 5 — never a multiple of 4</text>
</svg>`,
                    },
                  ],
                },
              ],
            },
            {
              level: 'L6',
              questions: [
                {
                  q: 'The equivalence triangle. Taking mathematical induction as the axiom, prove (i) the least-number principle and (ii) strong induction. Taking the least-number principle as the axiom instead, prove (iii) mathematical induction. Write each argument in full.',
                  solution: [
                    '(i) Suppose $A$ nonempty with no least element, and let $Q(n)$ say "no element of $A$ is $\\le n$". Base: $Q(1)$ — an element $\\le 1$ would be $1$ itself, hence least; contradiction. Step: $Q(k)$ true but $Q(k+1)$ false forces an element of $A$ equal to $k+1$ with nothing of $A$ below it — a least element; contradiction. Induction makes $Q(n)$ true for all $n$, so $A$ is empty — contradicting nonempty. Hence every nonempty $A$ has a least element.',
                    '(ii) Let $P$ satisfy the strong conditions and set $Q(n) = P(1) \\wedge \\cdots \\wedge P(n)$. Then $Q(1) \\Leftrightarrow P(1)$ holds, and $Q(k) \\Rightarrow Q(k+1)$ restates the strong step (the conjunction gains one true conjunct). Weak induction on $Q$ makes every $Q(n)$ true, so $P(n)$ — the last conjunct — holds for every $n$.',
                    '(iii) Suppose $P(1)$ and the step hold, yet $P$ fails somewhere: the failure set $F$ is nonempty, so the least-number principle hands over its least element $f$. $f \\neq 1$ (the base held), so $f - 1 \\notin F$: $P(f-1)$ is true. The step at $k = f - 1$ forces $P(f)$ true — but $f \\in F$ says false. Contradiction; $F$ is empty and $P$ holds everywhere.',
                    'Hence the three are one: induction, least numbers, strong induction — assume any one, derive the other two. (The verify script shadowed all three arguments: the failure sets of a six-statement family, all $4096$ subsets of $\\{1, \\dots, 12\\}$, and the conjunction re-branding of the $\\Sigma$-formula.)',
                  ],
                  answer: 'induction, the least-number principle and strong induction are mutually equivalent',
                  figures: [
                    {
                      caption: 'The equivalence triangle of Exercise L6. (i) induction implies the least-number principle and (iii) the least-number principle implies induction — the solid pair on the left is the lesson\u2019s twinhood. (ii) induction implies strong induction by the conjunction re-branding Q(n) = P(1) ∧ ⋯ ∧ P(n); the dashed return — strong back to weak — is immediate from the definitions. Assume any one principle; the other two are theorems.',
                      svg: `<svg viewBox="0 0 760 318" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Equivalence triangle: induction and the least-number principle imply each other, induction yields strong induction by the conjunction re-branding, and strong induction gives induction immediately">
  <defs>
    <marker id="eqtri-a" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto">
      <path d="M0,0 L7,3.5 L0,7 Z" fill="currentColor"/>
    </marker>
  </defs>
  <g font-size="16" fill="currentColor" text-anchor="middle">
    <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="73">induction</text>
    <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="165" y="258" font-size="14.5">least-number principle</text>
    <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="595" y="258">strong induction</text>
  </g>
  <g stroke="currentColor" stroke-width="1.5" fill="none">
    <rect x="270" y="40" width="220" height="52" rx="10"/>
    <rect x="55" y="225" width="220" height="52" rx="10"/>
    <rect x="485" y="225" width="220" height="52" rx="10"/>
  </g>
  <path d="M 285 96 C 240 130, 215 180, 224 219" fill="none" stroke="currentColor" stroke-width="1.3" marker-end="url(#eqtri-a)"/>
  <path d="M 250 219 C 270 178, 300 132, 336 98" fill="none" stroke="currentColor" stroke-width="1.3" marker-end="url(#eqtri-a)"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="196" y="152" font-size="12.5" fill="currentColor" text-anchor="middle">(i)</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="322" y="152" font-size="12.5" fill="currentColor" text-anchor="middle">(iii)</text>
  <path d="M 465 96 C 492 140, 505 180, 513 219" fill="none" stroke="currentColor" stroke-width="1.3" marker-end="url(#eqtri-a)"/>
  <path d="M 556 219 C 534 170, 510 132, 482 99" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="5 4" marker-end="url(#eqtri-a)"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="390" y="148" font-size="12.5" fill="currentColor" text-anchor="middle">(ii)</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="390" y="166" font-size="11" fill="currentColor" opacity="0.75" text-anchor="middle">the conjunction Q(n)</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="570" y="184" font-size="11" fill="currentColor" opacity="0.75">immediate from the definitions</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="304" font-size="11.5" fill="currentColor" opacity="0.85" text-anchor="middle">(i), (ii), (iii) name the parts of Exercise L6; the dashed arrow is the strong-back-to-weak direction</text>
</svg>`,
                    },
                  ],
                },
                {
                  q: 'Zeckendorf\u2019s theorem: every $n \\ge 1$ is a sum of non-consecutive Fibonacci numbers (each value used at most once), where $F_1 = F_2 = 1$ and $F_m = F_{m-1} + F_{m-2}$. Prove it by strong induction, and verify $100 = 89 + 8 + 3$.',
                  solution: [
                    'Base: $n = 1 = F_1$ ✓ (and $n = 2 = F_3$ ✓).',
                    'Now, assume every $m$ with $1 \\le m \\le k$ is a sum of non-consecutive Fibonaccis.',
                    'Take $n = k + 1$, and let $F_j$ be the LARGEST Fibonacci not exceeding $n$ — it exists, since $F_1 = 1 \\le n$.',
                    'Case one: $n = F_j$ — a one-term sum, done ✓.',
                    'Case two: $F_j < n < F_{j+1}$. The remainder $n - F_j$ satisfies $n - F_j < F_{j+1} - F_j = F_{j-1}$.',
                    'So the remainder is smaller than $F_{j-1}$, and by the hypothesis it is a sum of non-consecutive Fibonaccis with indices at most $j - 2$.',
                    'Glue $F_j$ on: its index $j$ exceeds every index used by at least $2$ — the whole sum is still non-consecutive ✓.',
                    'Hence the step; with the base, every $n$ has a Zeckendorf representation. Instance: $100 = 89 + 8 + 3$ — indices $11, 6, 4$, no two consecutive ✓ (the script swept $1 \\ldots 300$, greedy decompositions exact and gap-safe throughout).',
                  ],
                  answer: 'every n ≥ 1 is a sum of non-consecutive Fibonaccis; 100 = 89 + 8 + 3',
                  figures: [
                    {
                      caption: 'The greedy descent behind the strong induction, run on 100: take the largest Fibonacci not exceeding the target — the 11th value, 89 — and the remainder (11) lands strictly below the next Fibonacci down (the 10th, 55), which is what forces the next pick\u2019s rank to drop by at least two. The picks 89, 8, 3 sit at ranks 11, 6, 4 — gap-safe by construction, exactly the non-consecutive clause the theorem claims.',
                      svg: `<svg viewBox="0 0 760 268" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Zeckendorf greedy descent on 100: pick 89 leaving 11, pick 8 leaving 3, 3 is a Fibonacci, and the representation 89 plus 8 plus 3 has ranks 11, 6, 4 with no two consecutive">
  <defs>
    <marker id="zeck-a" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto">
      <path d="M0,0 L7,3.5 L0,7 Z" fill="currentColor"/>
    </marker>
  </defs>
  <g stroke="currentColor" stroke-width="1.5" fill="none">
    ${Array.from({ length: 4 }, (_, i) => `<rect x="60" y="${18 + 58 * i}" width="300" height="44" rx="8"${i === 2 ? ' fill="#ea580c" fill-opacity="0.12" stroke="#ea580c" stroke-width="2"' : i === 3 ? ' fill="#16a34a" fill-opacity="0.08" stroke="#16a34a" stroke-width="2"' : ''}/>`).join('\n    ')}
  </g>
  <g font-size="15" fill="currentColor" text-anchor="middle">
    ${['100 = 89 + 11', '11 = 8 + 3', '3 — itself a Fibonacci ✓', '100 = 89 + 8 + 3 ✓'].map((t, i) => `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="210" y="${18 + 58 * i + 27}">${t}</text>`).join('\n    ')}
  </g>
  <g stroke="currentColor" stroke-width="1.2">
    ${Array.from({ length: 3 }, (_, i) => `<line x1="210" y1="${18 + 58 * i + 46}" x2="210" y2="${18 + 58 * (i + 1) - 2}" marker-end="url(#zeck-a)"/>`).join('\n    ')}
  </g>
  <g font-size="11.5" fill="currentColor" opacity="0.85">
    <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="390" y="${18 + 0 * 58 + 18}">largest Fibonacci ≤ 100 is the 11th: 89</text>
    <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="390" y="${18 + 0 * 58 + 34}">remainder 11 is below the 10th, 55</text>
    <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="390" y="${18 + 1 * 58 + 18}">largest Fibonacci ≤ 11 is the 6th: 8</text>
    <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="390" y="${18 + 1 * 58 + 34}">remainder 3 is below the 5th, 5</text>
    <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="390" y="${18 + 2 * 58 + 18}">no picking needed — the remainder</text>
    <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="390" y="${18 + 2 * 58 + 34}">is already a Fibonacci value</text>
  </g>
  <g font-size="11.5" fill="#166534">
    <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="390" y="${18 + 3 * 58 + 18}">picks at ranks 11, 6, 4 — no two consecutive:</text>
    <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="390" y="${18 + 3 * 58 + 34}">the gaps 5 and 2 are both ≥ 2 ✓</text>
  </g>
</svg>`,
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          kind: 'formula',
          name: 'The least-number principle',
          latex: '\\forall A \\subseteq \\mathbb{N}:\\; A \\neq \\emptyset \\;\\Longrightarrow\\; \\exists \\, m \\in A \\text{ with } m \\le a \\text{ for every } a \\in A',
          note: 'The lesson\u2019s centrepiece, working three ways: it certifies least-element searches (an upward scan stops at the first member), it drives the minimal-counterexample descent, and it is induction\u2019s twin — each principle implies the other, so either may be taken as the axiom.',
        },
        {
          kind: 'formula',
          name: 'Strong induction',
          latex: 'P(1) \\;\\wedge\\; \\bigl((P(1) \\wedge \\cdots \\wedge P(k)) \\Rightarrow P(k+1)\\bigr) \\;\\Longrightarrow\\; P(n) \\;\\text{ for all } n \\ge 1',
          note: 'The step borrows the whole ladder below $k+1$. Interchangeable with weak induction via $Q(n) = P(1) \\wedge \\cdots \\wedge P(n)$; a step of reach $r$ needs $r$ consecutive verified bases.',
        },
        {
          kind: 'formula',
          name: 'Addition by recursion',
          latex: 'add(a, 1) = S(a), \\qquad add(a, S(b)) = S(add(a, b))',
          note: 'The two rules are addition\u2019s entire definition. Every sum unrolls to the base rule: $3 + 4 = S^4(3) = 7$, $5 + 3 = S^3(5) = 8$.',
        },
        {
          kind: 'formula',
          name: 'Multiplication by recursion',
          latex: 'mul(a, 1) = a, \\qquad mul(a, S(b)) = add(mul(a, b),\\, a)',
          note: 'Repeated addition as definition: the chain $mul(3, b)$ runs $3, 6, 9, 12$. The arithmetic laws — shift, shuffle, commutativity, distribution — are now theorems (Exercises L4–L5).',
        },
        {
          kind: 'formula',
          name: 'The Fibonacci recursion',
          latex: 'F_1 = F_2 = 1, \\qquad F_n = F_{n-1} + F_{n-2}',
          note: 'The 1202 rabbit ledger: month twelve holds $144$ pairs, and Fibonacci\u2019s year-end total is $377 = F_{14}$. Needs two predecessors — strong induction\u2019s natural habitat.',
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: 'Where this shows up in examinations',
          text: 'The least-number principle rarely appears under its own name, but its technique wears many uniforms: olympiad papers (PRMO, RMO, the ISI and CMI entrances) hand out marks for exactly the "assume a smallest counterexample" opener, and the stamp/Frobenius problems of this lesson are a competitive staple (the $\\{3, 5\\}$ and $\\{4, 9\\}$ pairs here are the canonical drills). Strong induction is the named requirement when a recurrence has two predecessors — Fibonacci and second-order recurrences appear in aptitude series-completion items constantly (JEE Main\u2019s older papers, CUET, SSC CGL tiers). At the university bridge, the equivalence-of-principles question — "prove that well-ordering implies induction" — is a rite-of-passage exercise in every transition-to-proof course, and this lesson\u2019s two derivations are the model answers. The recursion rules themselves power CS-adjacent questions on recursive functions and loop invariants: base + step is universal grammar.',
        },
        {
          kind: 'para',
          text: 'The ground floor stands complete. One operation — the successor — generates the numbers; induction and the least-number principle, proved twins, prove things about all of them; strong induction lends the step a longer reach when the next case needs the whole ladder below; and recursion, leaning on the same step, has finally *defined* addition and multiplication instead of borrowing them — every sum a run of successors, every product a run of sums, their laws now theorems rather than inherited rules. The instrument this chapter assembled is aimed and loaded: chapter 2 burns the least-number principle to forge the division algorithm — every division leaves $a = bq + r$ with $0 \\le r < b$, existence by descent, uniqueness by subtraction — and the long-division procedure you have run since Foundation Mathematics Lesson 2.4 becomes what it always secretly was: a theorem.',
        },
      ],
    },
  ],
}
