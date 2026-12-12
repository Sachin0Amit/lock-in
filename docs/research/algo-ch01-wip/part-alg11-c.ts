import type { Block } from '../../../src/data/library/types'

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
    { y: 48, w: 736, count: '16 titles', dia: 488, glossAnchor: 'end', glossX: 848, gloss: 'one look: 16 → 8' },
    { y: 84, w: 368, count: '8 titles', dia: 304, glossAnchor: 'start', glossX: 496, gloss: 'one look: 8 → 4' },
    { y: 120, w: 184, count: '4 titles', dia: 212, glossAnchor: 'start', glossX: 312, gloss: 'one look: 4 → 2' },
    { y: 156, w: 92, count: '2 titles', dia: 166, glossAnchor: 'start', glossX: 220, gloss: 'one look: 2 → 1' },
    { y: 192, w: 46, count: '1 title', dia: 143, glossAnchor: 'start', glossX: 174, gloss: 'the fifth look examines the last title' },
  ]
  let ladder = ''
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i]
    const cy = r.y + 8
    ladder += `<rect x="120" y="${r.y}" width="${r.w}" height="16" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    ladder += `<text x="44" y="${r.y + 12}" text-anchor="start" font-size="12" fill="#64748b">look ${i + 1}</text>`
    ladder += `<text x="128" y="${r.y + 12}" text-anchor="start" font-size="12" fill="#1e293b">${r.count}</text>`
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
    text: 'The ledger can now be closed in one sentence, and it is the sentence this chapter exists to teach: an algorithm owes finite, definite, effective steps, a correct answer on every instance, and a defensible price. Every clause was paid somewhere on the shelf. Finiteness, definiteness and effectiveness were the tollgates both hunts cleared; the input was a wanted call number against 16 sorted titles; the output was a position or an honest absence; correctness meant every instance, including the worst ones; and the price was 16 looks against 5, then 0.1 s against 1.30 ms, then 1,000 s against 190 ms. Three sections, three debts, one shelf.',
  },
  {
    kind: 'para',
    text: 'The debts are separate, and keeping them separate is the discipline. A procedure can be perfectly defined and still never halt; it can halt every time and still be wrong on the one instance nobody tried; it can be finite, definite, correct and effective — and still be a hundred times too expensive to run. Definition answers “what is it?”, correctness answers “can I trust it?”, and price answers “can I afford it?”. No clause substitutes for another, and the rest of the book takes the three clauses in strict order: trust first, then cost, then scale.',
  },
  {
    kind: 'para',
    text: 'The road map follows the debts. Lesson 1.2 teaches the correctness clause — induction, loop invariants, contradiction and counterexamples — with insertion sort walked key by key. Lessons 1.3 to 1.5 build the working craft: computational thinking, modelling from story to structure, and the expression layer of pseudocode, flowcharts and trace tables. Chapter 2 then turns this lesson’s hand counts into asymptotics — $n^2$ and $n \\lg n$ become $\\Theta(n^2)$ and $\\Theta(n \\lg n)$, and the two-laptop table becomes a theorem. Chapter 3 returns the halving hunt under its proper name, binary search; chapter 4 runs the full sorting census; and further out, chapter 8’s greedy proofs, the Data Structures book and the theory of computation each cash a debt first named right here.',
  },
  {
    kind: 'para',
    text: 'What you should carry out of the lesson is small, sharp and permanent. The word algorithm is a contract with five clauses and a bill: five properties, a correctness claim quantified over every instance, and a step count you can defend. When you meet a procedure — yours or anyone’s — ask the six questions: does it halt, is every step precise, what goes in, what comes out, can each step actually be carried out, and how many steps does the worst case cost? A procedure that answers all six is an algorithm; one that answers five is a bug wearing a badge; and one that answers the price question badly is not a typo but a technology decision — the kind this chapter has just priced.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The direct-answer marks',
    text: 'For the examinations, two censuses from this lesson are repeat marks with direct answers: the five-property census — finiteness, definiteness, input, output, effectiveness, in that order — and the correctness definition — halts with the correct output on every input instance. GATE CSE and UGC NET ask both outright; Cambridge 9618 asks them inside computational thinking and pseudocode questions. Learn the five in order, keep the “every” inside correctness, and never write “correct” when you mean “it passed the tests I tried”.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'algorithm', def: 'A well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values, as output — a sequence of computational steps transforming the input into the output.' },
      { term: 'computational problem', def: 'A statement, in general terms, of the desired relationship between input and output.' },
      { term: 'instance', def: 'One particular input, satisfying the problem’s constraints, for which a solution is to be computed.' },
      { term: 'correct algorithm', def: 'An algorithm that halts with the correct output for every input instance.' },
      { term: 'incorrect algorithm', def: 'A procedure that may fail to halt, or may halt with a wrong answer — sometimes still useful when its error rate is controlled.' },
      { term: 'finiteness', def: 'The property that the procedure terminates after finitely many steps.' },
      { term: 'definiteness', def: 'The property that each step is precisely defined.' },
      { term: 'input', def: 'The zero or more values the procedure is given initially.' },
      { term: 'output', def: 'The one or more values the procedure produces.' },
      { term: 'effectiveness', def: 'The property that each step is basic enough to be carried out exactly, and in finite time.' },
      { term: 'efficiency as a technology', def: 'The argument that computing time and memory are bounded resources, so choosing methods wisely matters as much to system performance as choosing hardware.' },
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
        explain: 'The census definition carries three load-bearing phrases — well-defined computational procedure, input values becoming output values, and a sequence of computational steps — and option A carries all three. B fails because the definition is not tied to a programming language: an algorithm may be specified in English, as a program, or as a hardware design, and a program that never halts is not an algorithm at all. C fails because hardware is a medium that executes procedures, not a procedure itself. D fails two tollgates at once: vague steps break definiteness, and “usually right” breaks the every-instance correctness census. E fails because no particular notation is required — a precise English description is a legitimate specification.',
      },
      {
        q: 'A clerk’s instruction reads: compare the two call numbers and write down the smaller — a step you can carry out exactly, in finite time. Which of the five properties does that doability describe?',
        options: ['Finiteness.', 'Definiteness.', 'Effectiveness.', 'Input.', 'Output.'],
        answer: 2,
        explain: 'Effectiveness is the doability tollgate: each step must be basic enough to be carried out exactly, and in finite time — option C. A is the whole-procedure property that the procedure terminates after finitely many steps; it is not a claim about any single step’s basicness. B is the precision property — each step precisely defined — which this instruction also happens to satisfy, but precision is not what the question prices. D names the zero or more values given initially. E names the one or more values produced. Both are boundary properties of the procedure, not properties of a step’s doability.',
      },
      {
        q: 'A second shelf holds 8 sorted titles. In the worst case, how many looks does the halving hunt need on it?',
        options: ['2 looks.', '8 looks.', '16 looks.', '5 looks.', '4 looks.'],
        answer: 4,
        explain: 'The halving ladder on 8 titles reads 8 → 4 → 2 → 1: look 1 leaves 4 candidates, look 2 leaves 2, look 3 leaves 1, and look 4 examines that survivor — at most 4 looks, option E. B is the linear scan’s worst case on this same shelf, not the halving hunt’s. D is the halving worst case on the 16-title shelf. C is the linear worst case on the original 16-title shelf — the wrong hunt on the wrong shelf. A stops the ladder a rung early: after only 2 looks, 2 candidates can still remain, so the hunt is not yet guaranteed to be done.',
      },
      {
        q: 'The slow laptop runs 10⁸ steps per second. At n = 10,000 the quadratic method costs 100,000,000 steps. How long does that run last?',
        options: ['1.0 s.', '0.1 s.', '1.30 ms.', '10,000 s.', '190 ms.'],
        answer: 0,
        explain: 'Time is steps divided by rate: 100,000,000 steps at 100,000,000 steps per second is 1.0 s — option A. B is the same step count on the fast laptop, which runs 10⁹ steps per second. C is what the n lg n method costs on this same slow laptop — 130,000 steps at 10⁸ per second. D is what the quadratic method’s trillion-step bill at n = 1,000,000 would cost on this laptop. E is what the n lg n method’s 19,000,000 steps cost on this laptop. Only A divides the given count by the given rate.',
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
        explain: 'The banked answer is the demonstration clause: even on infinitely fast machines you would still need algorithms to show that your method terminates with the correct answer — option B. A inverts the census: it is true that any correct method would do, but showing the method correct is exactly the algorithmist’s remaining job, so the study does not end. C contradicts the premise, which grants free memory. D overclaims: hardware design is one expression medium for algorithms, not the only surviving content. E fails twice — infinite speed does not make wrong methods right, and even a genuinely instant method would still owe a correctness proof; the every-instance census never retires.',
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
            q: 'The wanted call number is not on our 16-title shelf at all — the slip names a book the library does not hold. Price the worst case of both hunts on this shelf, and write the halving ladder that proves your count.',
            solution: [
              'Take the hardest case for the linear hunt: an absent title gives the clerk no reason to stop early, so the scan reads every spine it has.',
              'So, the linear worst case is $16$ looks — one per spine — and only then can the clerk report “not on this shelf”.',
              'Now, price the halving hunt: each look halves the live range — $16 \\to 8 \\to 4 \\to 2 \\to 1$ — and the fifth look examines the one surviving title and finds it is not the wanted one.',
              'Check the ladder rung by rung: after look 1 there are 8 candidates, after look 2 there are 4, after look 3 there are 2, after look 4 there is 1, and look 5 closes the case.',
              'Hence the worst-case census on this shelf reads 16 versus 5, and the ladder — drawn below — is the proof that 5 always suffices.',
            ],
            answer: 'Linear: 16 looks; halving: 5 looks — the ladder 16 → 8 → 4 → 2 → 1.',
            figures: [
              {
                caption: 'The halving ladder on 16 titles: one row per look, the live range halving from 16 titles down to 1 across five looks; the note below gives the 8-title ladder, at most 4 looks.',
                svg: alg11HalvingLadderSvg(),
              },
            ],
          },
          {
            q: 'A second shelf holds 8 sorted titles. Price both hunts’ worst cases on it, then set the two censuses side by side — the 16-title shelf and the 8-title shelf — and say what halving the shelf did to each hunt’s bill.',
            solution: [
              'Take the 8-title shelf in its worst case — the wanted title last, or absent — so the linear scan touches all $8$ spines.',
              'So, the linear worst case on the small shelf is $8$ looks, exactly as the big shelf’s answer was $16$.',
              'Now, halve: the ladder reads $8 \\to 4 \\to 2 \\to 1$ — look 1 leaves 4 candidates, look 2 leaves 2, look 3 leaves 1, and look 4 examines that survivor.',
              'Check both censuses together: the 16-title shelf reads 16 versus 5, and the 8-title shelf reads 8 versus 4.',
              'Hence halving the shelf halved the linear bill but cost the halving hunt only a single look — the two hunts grow at different rates, which is the whole direction of chapter 2.',
            ],
            answer: 'On 8 titles: linear 8 looks, halving 4. Censuses: 16 vs 5 on the full shelf, 8 vs 4 on the half-size shelf.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'At n = 10,000 the quadratic method costs 100,000,000 steps and the n lg n method costs 130,000 steps. The fast laptop runs 10⁹ steps per second and the slow laptop 10⁸. Compute the four run times these numbers pin down, and name the pairing that should surprise nobody by now.',
            solution: [
              'Take the fast laptop with the quadratic method first: $100{,}000{,}000$ steps at $10^{9}$ steps per second is $100{,}000{,}000 / 10^{9} = 0.1$ s.',
              'So, the same method on the slow laptop costs ten times the time: the same $100{,}000{,}000$ steps at $10^{8}$ per second run for $1.0$ s.',
              'Now, price the better method on the slow laptop: $130{,}000$ steps at $10^{8}$ per second is $1.30$ ms — the pinned slow-machine figure.',
              'Check the fourth pairing with one division: $130{,}000$ steps on the fast laptop at $10^{9}$ per second is $0.13$ ms.',
              'Hence the four times are 0.1 s, 1.0 s, 1.30 ms and 0.13 ms — and the pairing that should surprise nobody is the ten-times-slower laptop running the better method finishing in 1.30 ms while the fast laptop needs 0.1 s on the quadratic one.',
            ],
            answer: 'fast + quadratic 0.1 s · slow + quadratic 1.0 s · slow + n lg n 1.30 ms · fast + n lg n 0.13 ms.',
          },
          {
            q: 'Three clerk procedures are proposed. (i) “Keep looking until you feel lucky.” (ii) “Check roughly whether the shelf is in order.” (iii) “Hold every call number on the floor in your head at once.” Name the property each fails, and make the charge exact by saying why the remaining properties are not the culprit.',
            solution: [
              'Take (i) first: “until you feel lucky” names no last step, so the hunt can run forever — it fails FINITENESS, the halts-after-finitely-many-steps tollgate.',
              'So, (ii) fails DEFINITENESS: “roughly” leaves the step undefined — two clerks following it faithfully could do different things, which precision forbids.',
              'Now, (iii) fails EFFECTIVENESS: holding an entire catalogue in working memory is not a basic step; it cannot be carried out exactly, and certainly not in finite time.',
              'Check the two remaining properties so the charge is exact: each procedure still has its input (the shelf and the slip) and would produce an output if it ever finished — INPUT and OUTPUT are not the refusals here.',
              'Hence the gallery refuses (i) on finiteness, (ii) on definiteness and (iii) on effectiveness — three tollgates, three refusals, drawn below.',
            ],
            answer: '(i) fails finiteness; (ii) fails definiteness; (iii) fails effectiveness.',
            figures: [
              {
                caption: 'The refusal gallery: a loop that never ends fails finiteness, a step written in fog fails definiteness, and an undoable step fails effectiveness.',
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
            q: 'At n = 1,000,000 the quadratic method costs 1,000,000,000,000 steps and the n lg n method costs 19,000,000 steps. The fast laptop (10⁹ steps/s) runs the quadratic method; the slow laptop (10⁸ steps/s) runs the better one. Compute both finishing times, state the seventeen-minutes reading, derive what the quadratic method would cost on the slow laptop, and explain the four-orders-of-magnitude claim.',
            solution: [
              'Take the fast laptop first: $1{,}000{,}000{,}000{,}000$ steps at $10^{9}$ per second is $1{,}000$ s — seventeen minutes of sorting.',
              'So, the slow laptop with the $n \\lg n$ method runs $19{,}000{,}000$ steps at $10^{8}$ per second: $190$ ms.',
              'Now, set the finishes side by side: $1{,}000$ s against $0.19$ s — the method beats the machine by four orders of magnitude, exactly the census line.',
              'Check the losing side on the slow laptop too: the same trillion steps at $10^{8}$ per second would run $10{,}000$ s — the wrong method is hopeless on either machine at this input size.',
              'Hence no ten-fold hardware upgrade rescues the quadratic method at $n = 1{,}000{,}000$: growth, not gigahertz, decides — which is the technology argument in one worked number.',
            ],
            answer: 'fast + quadratic 1,000 s (seventeen minutes); slow + n lg n 190 ms; quadratic on the slow laptop would be 10,000 s.',
          },
          {
            q: 'Define what it means for an algorithm to be correct. Then test the halving hunt’s claim on an unsorted 16-title shelf where the wanted title stands at position 2 while the title at position 8 sorts before it: trace the hunt, report its verdict, and state exactly which condition the correctness claim must carry.',
            solution: [
              'Take the census definition: an algorithm is correct if, for every input instance, it halts with the correct output — the quantifier runs over all instances, not over the convenient ones.',
              'So, ask what the halving hunt assumes: the discard step only kills half the shelf legitimately when the titles stand in call-number order — sortedness is part of the input contract.',
              'Now, trace the unsorted shelf: the live range is positions 1 to 16, so the first look opens position 8; the title there sorts before the wanted one, so the hunt keeps positions 9 to 16 and discards positions 1 to 8 — yet the wanted title stands at position 2, inside the discarded half.',
              'Check the verdict: every later look examines only the right half, the range empties, and the hunt reports “not on this shelf” — a wrong answer on a shelf that holds the title.',
              'Hence the halving hunt’s correctness claim must read “for every SORTED shelf instance”: with the condition stated, the claim is honest — and the linear scan, which never needed order, stands as the contrast the census deserves.',
            ],
            answer: 'Correct means halting with the right output on every instance; the halving hunt is correct only under the sorted-input condition, and on this unsorted instance it reports a false absence.',
          },
        ],
      },
    ],
  },
]
