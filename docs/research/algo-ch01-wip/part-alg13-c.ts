import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* SVG builder — seat 1.3 · DLD slate palette only · computed strings  */
/* ------------------------------------------------------------------ */

export function alg13PatternGallerySvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const panels = [20, 265, 510]
  const titles = [
    '1 · THE HALVING PATTERN',
    '2 · THE RUNNING-BEST PATTERN',
    '3 · THE SORTED-RUN PATTERN',
  ]
  const readings = [23, 71, 45, 9, 88, 56, 34]
  const cells = [28, 33, 47, 91, 55, 12]

  let s =
    `<svg viewBox="0 0 760 300" role="img" aria-label="A gallery of the chapter’s three patterns: halving rows of 16, 8, 4, 2 and 1 squares; a running best over seven bars closing at 88; and a next key of 55 sliding into a sorted run." font-family="${font}">`
  for (let i = 0; i < 3; i++) {
    const x = panels[i]
    s += `<rect x="${x}" y="20" width="225" height="252" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    const tw = titles[i].length * 6.9 + 14
    s += `<rect x="${x + 112.5 - tw / 2}" y="28" width="${tw}" height="24" rx="12" fill="#1e293b"/>`
    s += `<text x="${x + 112.5}" y="44" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">${titles[i]}</text>`
  }
  const counts = [16, 8, 4, 2, 1]
  counts.forEach((n, r) => {
    const y = 58 + r * 28
    const w = n * 11 + (n - 1) * 2
    for (let k = 0; k < n; k++) {
      s += `<rect x="${132.5 - w / 2 + k * 13}" y="${y}" width="11" height="11" fill="#2563eb"/>`
    }
  })
  s += `<text x="132.5" y="204" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">16 → 8 → 4 → 2 → 1</text>`
  s += `<text x="132.5" y="226" text-anchor="middle" font-size="12" fill="#64748b">at most 5 looks on 16 titles</text>`
  s += `<text x="132.5" y="248" text-anchor="middle" font-size="12" fill="#64748b">1.1 · the shelf hunt</text>`
  const bestVal = Math.max(...readings)
  const bestIdx = readings.indexOf(bestVal)
  const bestTop = 214 - Math.round(bestVal * 1.05)
  s += `<line x1="273" y1="${bestTop}" x2="482" y2="${bestTop}" stroke="#059669" stroke-width="1.4" stroke-dasharray="6 4"/>`
  readings.forEach((v, i) => {
    const h = Math.round(v * 1.05)
    const x = 290.5 + i * 26
    s +=
      i === bestIdx
        ? `<rect x="${x}" y="${214 - h}" width="18" height="${h}" fill="#059669"/>`
        : `<rect x="${x}" y="${214 - h}" width="18" height="${h}" fill="none" stroke="#334155" stroke-width="1.4"/>`
    s += `<text x="${x + 9}" y="230" text-anchor="middle" font-size="12" ${i === bestIdx ? 'font-weight="700" fill="#059669"' : 'fill="#64748b"'}>${v}</text>`
  })
  s += `<text x="377.5" y="252" text-anchor="middle" font-size="12" fill="#64748b">keep the largest seen so far</text>`
  cells.forEach((v, i) => {
    const x = 522.5 + i * 34
    s +=
      i < 4
        ? `<rect x="${x}" y="164" width="30" height="30" fill="none" stroke="#1e293b" stroke-width="1.6"/>`
        : `<rect x="${x}" y="164" width="30" height="30" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>`
    s += `<text x="${x + 15}" y="184" text-anchor="middle" font-size="12.5" fill="#1e293b">${v}</text>`
  })
  const kl = 'the next key · 55'
  const kw = kl.length * 6.6 + 18
  s += `<rect x="${656.5 - kw / 2}" y="100" width="${kw}" height="22" rx="11" fill="#d97706"/>`
  s += `<text x="656.5" y="115" text-anchor="middle" font-size="12" fill="#ffffff">${kl}</text>`
  s += `<line x1="656.5" y1="122" x2="656.5" y2="147" stroke="#1e293b" stroke-width="1.5"/>`
  s += `<polygon points="652.5,145 660.5,145 656.5,153" fill="#1e293b"/>`
  s += `<text x="588.5" y="212" text-anchor="middle" font-size="12" fill="#2563eb">the sorted run</text>`
  s += `<text x="690.5" y="212" text-anchor="middle" font-size="12" fill="#64748b">not yet placed</text>`
  s += `<text x="622.5" y="238" text-anchor="middle" font-size="12" fill="#64748b">each new key slides into the run</text>`
  s += `<text x="622.5" y="260" text-anchor="middle" font-size="12" fill="#64748b">1.2 · 12 comparisons, 10 shifts</text>`
  s += '</svg>'
  return s
}

/* ------------------------------------------------------------------ */
/* Last third — the pattern census, the close, quiz and exercises      */
/* ------------------------------------------------------------------ */

export const blocks13c: Block[] = [
  { kind: 'heading', text: 'Pattern recognition: the chapter’s three shapes' },

  {
    kind: 'para',
    text: 'Pattern recognition, the second approach, spots similarities in two directions — and both are now loaded. Inward: the topper decomposition repeats subproblems (1)–(3) once per student, so the design is one block written once and served 40 times. Outward: a shape met in a solved problem can be worn by a fresh story, and the recognition is reuse. The chapter has already paid for three shapes — walked them, traced them, counted their steps — and this section names them as a census: the table states them in words, and the gallery inside the exercises below draws all three silhouettes.',
  },
  {
    kind: 'para',
    text: 'The census, then: the chapter’s three recurring shapes are the halving pattern, the running-best pattern and the insert-into-sorted-run pattern. Each has a silhouette to see at a glance, a place where this book first walked it, and a rule about what one pass keeps. The recognising question — which shape does this story wear? — is the whole of seat 1.4’s modelling craft, and this table is the bridge between the two seats.',
  },
  {
    kind: 'table',
    caption: 'The pattern census — the chapter’s three recurring shapes.',
    head: ['shape', 'silhouette', 'where the chapter met it', 'what one pass keeps'],
    rows: [
      ['the halving pattern', '16 → 8 → 4 → 2 → 1', '1.1 — the shelf hunt on 16 sorted titles, at most 5 looks', 'one middle cut per look'],
      ['the running-best pattern', 'one crown rides the whole pass', 'the topper hunt; 1.5’s trace walks the same shape to best = 88 at position 5', 'the largest value seen so far'],
      ['the insert-into-sorted-run pattern', 'each new key slides into the run', '1.2 — the sort walk: 12 comparisons, 10 shifts', 'a sorted run beside the current key'],
    ],
  },
  {
    kind: 'para',
    text: 'The halving pattern is seat 1.1’s shelf hunt. The shelf of 16 sorted titles is cut in half at every look — 16 to 8 to 4 to 2 to 1 — so the hunt needs at most 5 looks; the 8-title shelf needs at most 4. The shape’s price is its assumption: halving is only legal because the shelf is sorted, so each cut can discard a whole half on the strength of a single comparison. Chapter 3 will grow this shape into binary search and the divide-and-conquer family; the recognition lesson here is that the shape is invisible until the sortedness is seen — a story that hides its order cannot wear this pattern honestly.',
  },
  {
    kind: 'para',
    text: 'The running-best pattern is the topper hunt’s shape — the same shape seat 1.5’s trace table will walk over its seven readings, closing at best = 88 at position 5. One pass; one carried variable; every value meets the best exactly once; the best only grows. The shape assumes nothing about order — that is both its virtue and its price. Where halving discards half the field per look, the running-best discards nothing: all 40 totals must meet the best, because no structure says any of them can be skipped. The census therefore carries a cost preview that chapter 2 will make exact: shapes are chosen partly because of what they must touch.',
  },
  {
    kind: 'para',
    text: 'The insert-into-sorted-run pattern is seat 1.2’s sort walk. The array [47, 33, 91, 28, 55, 12] was sorted key by key: each new key slid into the sorted run beside it, and the walk closed at 12 comparisons and 10 shifts with the array [12, 28, 33, 47, 55, 91]. The shape’s heartbeat is the growing run — sorted work that earlier passes already paid for — and chapter 4’s sorting census will price the whole family. The recognition here: a story that arrives as “grow an ordered thing one item at a time” wears this shape, and the run is the structure to keep your eye on. A roster being built in rank order, a hand of cards being sorted as it is dealt — the clothes change, the run does not.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Recognition is reuse — and reuse is the chapter’s economy',
    text: 'The halving shape, solved once on the shelf, is picked up again by every divide-and-conquer design of chapter 3. The running-best shape, solved once on the topper, is picked up by every maximum, minimum and extreme-value question the syllabi ask. The sorted-run shape, walked once in seat 1.2, is picked up by chapter 4’s sorting census. Chapter 2 will attach the prices; the prices are why the census is worth memorising rather than merely reading.',
  },
  {
    kind: 'para',
    text: 'Misreading a shape is a real failure mode, and it is examinable. Wear halving on unsorted data and the discarded half may hold the answer — the cut is illegal. Wear the running-best where halving was legal, and the design still answers, but it touches everything — correct, and needlessly blind to structure. Wear the sorted-run shape on a question that never asked for order, and the design pays for an order nobody reads. The census is therefore read with a question in front of it: what does this story assume, and what does each shape demand? Recognition without the assumption check is pattern-guessing.',
  },

  { kind: 'heading', text: 'Seeing problems the machine’s way' },

  {
    kind: 'para',
    text: 'The movement is now complete. The story arrived as a sentence; decomposition broke it into four subproblems along the student seam; pattern recognition read the repetition — subproblems (1)–(3), once per student — and named the running-best shape; abstraction collapsed the roster to (name, total) pairs; algorithm design ordered the block into a skeleton. Four approaches, one thread, one answer: Sara, 439 out of 500. That is computational thinking — not a bundle of vocabulary, but a repeatable act of seeing that turns a social sentence into a machine’s plan.',
  },
  {
    kind: 'para',
    text: 'The chapter now hands the discipline on. Seat 1.4 applies it to stories in earnest — films with start and end hours, exam clashes between subjects, a courier’s grid of stops — and the modelling decisions there are exactly this seat’s abstractions grown to size: choosing the object, keeping the least view, naming what is thrown away. Seat 1.5 writes the results down in the three expressions — pseudocode, flowcharts, trace tables — and the topper skeleton of this lesson becomes the trace table’s walking example.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Seat 1.4 modelling picks up the pattern census: recognising which shape a story wears is the modelling decision itself.',
      'Seat 1.5 expression picks up the skeleton: the ordered steps of this lesson become pseudocode, a flowchart and a trace table.',
      'Chapter 2 analysis picks up the prices: what each shape must touch becomes the step counts of asymptotics.',
      'Chapter 3 divide-and-conquer picks up the halving preview: binary search is the shelf hunt grown formal.',
      'Chapter 4 sorting picks up the sorted-run walk: the insertion walk of seat 1.2 is its warm-up.',
    ],
  },
  {
    kind: 'para',
    text: 'The exam lens, last. GATE and UGC NET ask the four-approach census as classification questions; Cambridge 9618 and IB DP CS ask candidates to perform the approaches on a scenario — decompose a described system, name the pattern in a repeated process, choose an abstraction for a stated query. The topper roster of this lesson is exam-style in exactly that sense: a small scenario, a decomposition to name, an abstraction to justify, a pattern to recognise. Answer with the census wording, and answer the question that was asked — the question, not the data, decides the abstraction.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'How the marks land',
    text: 'The four-approach definition is worth a direct mark: decomposition — break the problem into smaller subproblems; pattern recognition — spot similarities among subproblems and with solved problems; abstraction — strip detail to keep only what matters; algorithm design — the ordered steps. Scenario marks follow: given a described repetition, name the pattern; given a table and a query, choose the abstraction and name what is discarded; given a lump, propose the decomposition. The topper thread of this lesson answers each shape of question in miniature.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Which of the four approaches of computational thinking is the destination of the other three?',
        options: [
          'Decomposition',
          'Pattern recognition',
          'Abstraction',
          'Modelling',
          'Algorithm design',
        ],
        answer: 4,
        explain:
          'Algorithm design is the destination: the ordered steps are what the other three prepare — decomposition supplies subproblems small enough to step through, pattern recognition supplies shapes already solved, and abstraction supplies exactly the data the steps read; seat 1.5 then expresses those steps. Decomposition is the opening move, not the destination — it breaks the problem apart but orders nothing. Pattern recognition feeds the design reusable shapes, but a shape is not a step sequence. Abstraction trims the data — preparation, not procedure. Modelling is not one of the four approaches at all: it is seat 1.4’s craft of applying this census to stories.',
      },
      {
        q: 'Which statement is the correct definition of decomposition in the four-approach census?',
        options: [
          'Strip detail from the problem so that only what matters remains.',
          'Break the problem into smaller subproblems.',
          'Spot similarities among the subproblems and with problems already solved.',
          'Write the ordered steps that solve the problem.',
          'Prove that the steps halt with the correct output for every instance.',
        ],
        answer: 1,
        explain:
          'Decomposition is the breaking of a problem into smaller subproblems — the topper story splits along the student seam into read one student’s five marks, total them, keep a running best, and compare and update. Option A is abstraction — stripping detail is the third approach, operating on the data rather than the problem’s structure. Option C is pattern recognition, the second approach. Option D is algorithm design, the fourth approach and the destination — it consumes decompositions rather than producing them. Option E is not one of the four approaches at all: it is the correctness demand of seat 1.2, a proof discipline that audits whatever the four approaches produce.',
      },
      {
        q: 'In the decomposition of “name the class topper among 40 students, each scored in 5 subjects”, which subproblems repeat once per student?',
        options: [
          'Only the comparison — reading and totalling happen once for the whole class',
          'All four subproblems run exactly once, over the whole roster at a time',
          'Reading one student’s five marks, totalling them, and keeping the running best — the repetition is the pattern',
          'None — each subproblem is solved exactly once',
          'Only the totalling, once per subject',
        ],
        answer: 2,
        explain:
          'The pinned decomposition marks subproblems (1)–(3) — read one student’s five marks, total them, keep a running best — as the block that repeats once per student, and that repetition is the pattern: one block, written once, serving 40 students in turn. Option A inverts the census — the reading and totalling are precisely the repeated work. Option B describes a batch design over the whole roster, a decomposition the story did not choose. Option D denies the repetition, and with it the very thing pattern recognition reads. Option E misreads the seam: the totalling runs per student over five marks, not once per subject — a per-subject split would answer who topped each subject.',
      },
      {
        q: 'The worked roster is Meera [88, 92, 79, 95, 84], Arjun [91, 85, 88, 79, 90] and Sara [84, 88, 92, 86, 89]. For the question “name the class topper”, which list is the right abstraction?',
        options: [
          'The 15 subject marks, flattened into one sorted list',
          'Roll numbers paired with seating positions',
          'Each student’s five subject marks, relabelled with subject names',
          '(name, total) pairs — Meera 438, Arjun 433, Sara 439',
          'The class average over all 200 marks',
        ],
        answer: 3,
        explain:
          'The topper question reads each name and the total of its five marks, so the right view is the pair list — Meera 438, Arjun 433, Sara 439 — with Sara on top at 439 out of 500. Option A destroys the grouping: a flat sorted list of 15 marks cannot name anyone, and the largest single mark (95, Meera’s) does not make Meera the topper. Option B keeps exactly the discarded detail — roll numbers and seating are thrown away because the question never reads them. Option C keeps everything and abstracts nothing — the raw roster with new labels. Option D answers a different question: an average over the 200 marks of the full class is a class-level statistic, and it names nobody.',
      },
      {
        q: 'A fresh story arrives: pick the largest single reading from a log of seven sensor values. Which of the chapter’s three shapes does the story wear?',
        options: [
          'The halving pattern — cut the log in half at every look',
          'The running-best pattern — the same shape as the topper hunt',
          'The insert-into-sorted-run pattern — the same shape as the sort walk',
          'None of the three — a genuinely new shape is required',
          'All three at once — every problem wears every pattern',
        ],
        answer: 1,
        explain:
          'One pass that keeps the largest value seen so far is the running-best pattern — the topper hunt’s shape, and the same shape seat 1.5’s trace table walks over its seven readings to close at best = 88 at position 5. Option A is the misread the census warns about: halving is legal only on ordered structure — seat 1.1’s shelf was sorted — and a raw log offers no half to discard. Option C over-engineers: sorting the log first would find the largest, but it pays for a full order the question never reads — the sorted-run shape belongs to sorting stories like seat 1.2’s walk. Option D underrates the census: the three shapes cover this story exactly as worn. Option E is careless — a story wears one shape at a time, and recognition is choosing it.',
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
            q: 'State the four-approach census in order, and give the topper story’s move at each stage in one line.',
            solution: [
              'Take the census in its syllabus order: decomposition, pattern recognition, abstraction, algorithm design.',
              'So, decomposition: the topper story splits along the student seam into four subproblems — read one student’s five marks, total them, keep a running best, compare and update.',
              'Now, pattern recognition: subproblems (1)–(3) are seen to repeat once per student, and the repetition is named as the running-best shape.',
              'Check abstraction: the roster collapses to (name, total) pairs, and subject names, roll numbers and seating are thrown away.',
              'Hence algorithm design: the ordered skeleton — for each student, read, total, compare, update — closes the movement as the destination of the other three.',
            ],
            answer:
              'Decomposition → pattern recognition → abstraction → algorithm design, with the topper thread supplying each stage’s move.',
          },
          {
            q: 'Name the shape each of these stories wears, with one line of justification: (a) hunting one call number on a shelf of 16 sorted titles; (b) naming the class topper among 40 students from their totals; (c) walking the array [47, 33, 91, 28, 55, 12] into sorted order key by key.',
            solution: [
              'Take the three stories one at a time, asking each the census question: what does the story assume, and what does one pass keep?',
              'So, story (a): the shelf is sorted, and the hunt cuts the field at every look — 16 → 8 → 4 → 2 → 1, at most 5 looks. That is the halving pattern.',
              'Now, story (b): the topper is the largest total, kept across one pass in which every student’s total meets the running best exactly once. That is the running-best pattern.',
              'Check story (c): each new key slides into the sorted run beside it — after the key 28, the run is [28, 33, 47, 91] with [55, 12] still waiting. That is the insert-into-sorted-run pattern.',
              'Hence the census reading: the gallery’s three silhouettes are the chapter’s three shapes, and each story wore exactly one.',
            ],
            answer:
              '(a) the halving pattern; (b) the running-best pattern; (c) the insert-into-sorted-run pattern.',
            figures: [
              {
                caption:
                  'The three-pattern gallery: halving rows of 16, 8, 4, 2, 1; a running best crowned at 88 over seven readings; a next key of 55 sliding into a sorted run.',
                svg: alg13PatternGallerySvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The worked roster is Meera [88, 92, 79, 95, 84], Arjun [91, 85, 88, 79, 90] and Sara [84, 88, 92, 86, 89]. Choose the abstraction for each question and say what it throws away: (i) name the class topper; (ii) name the student who scored highest in the third subject.',
            solution: [
              'Take the roster raw, and let each question pick its own view — abstraction is question-relative.',
              'So, for (i) the topper question reads totals: keep (name, total) — Meera 438, Arjun 433, Sara 439 — and throw away the five subject columns, the subject names, the roll numbers and the seating.',
              'Now, for (ii) the (name, total) view is useless — the third column is gone; re-abstract to (name, third mark): Meera 79, Arjun 88, Sara 92.',
              'Check both answers against the raw roster: the totals are the row sums, and the third marks are the third column — Sara leads both views, at 439 out of 500 and at 92.',
              'Hence the lesson: what one question throws away is another question’s kept core; the view is chosen, never inherited.',
            ],
            answer:
              '(i) (name, total) with totals 438, 433, 439 — topper Sara at 439/500; (ii) (name, third mark) with marks 79, 88, 92 — leader Sara at 92.',
          },
          {
            q: 'A classmate says the topper hunt among 40 students is “just the halving hunt wearing 40 steps”. Correct the claim by naming each hunt’s shape and what each shape assumes.',
            solution: [
              'Take the two shapes side by side from the census: halving and running-best.',
              'So, the halving hunt of seat 1.1 needs a sorted field — the shelf of 16 sorted titles — and each look discards a whole half: 16 → 8 → 4 → 2 → 1, at most 5 looks.',
              'Now, the topper hunt has no sorted order to exploit: the totals arrive in roster order, so no comparison can discard half the class at once.',
              'Check the decomposition: subproblems (1)–(3) repeat once per student — the pass lets every one of the 40 totals meet the running best exactly once.',
              'Hence the claim fails in both halves: the topper hunt wears the running-best pattern, not halving, and it is a single full pass — not a halving chain — because its data carries no order.',
            ],
            answer:
              'The topper hunt wears the running-best pattern — one pass over 40 totals; halving is illegal without sorted structure.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Walk the running-best pattern over the abstracted roster in roster order — Meera 438, then Arjun 433, then Sara 439 — showing the running best after each student, and name the subproblem each step serves.',
            solution: [
              'Take the abstracted pairs in roster order, with the running best carried from student to student — subproblem 3.',
              'So, Meera first: read her row and total it — subproblems 1 and 2 — and her 438 sets the running best: best = Meera, 438.',
              'Now, Arjun: his total 433 is compared against 438 — subproblem 4 — and 433 is smaller, so no update: the best stays Meera, 438.',
              'Check Sara: her total 439 is compared against 438, and it is larger, so the update fires: best = Sara, 439.',
              'Hence the pass ends with Sara at 439 out of 500 — one crown, three meetings, the same shape seat 1.5’s trace table walks to close at best = 88 at position 5.',
            ],
            answer: 'The running best moves 438 → 438 → 439; the topper is Sara at 439/500.',
            figures: [
              {
                caption:
                  'The gallery’s middle silhouette is this walk’s shape: one pass, one carried best, every value met once.',
                svg: alg13PatternGallerySvg(),
              },
            ],
          },
          {
            q: 'A rival design for the topper question: sort all 40 students by total, then read the first name. Decompose that route, then argue which abstraction each route keeps and which view the question actually needs.',
            solution: [
              'Take the rival seriously — sorting does name the topper, so the argument must be about views, not about correctness.',
              'So, decompose the rival: (1) read and total each student’s five marks — the same subproblems 1 and 2 as before; (2) sort the 40 (name, total) pairs by total; (3) read the first name.',
              'Now, check what each route keeps: the rival keeps an ordered list of all 40 pairs; the running-best route keeps one pair — the current best — and lets each fresh total meet it.',
              'Check the question’s needs: it reads exactly one name, so the ordered list carries 39 positions the question never opens.',
              'Hence the running-best abstraction is the leaner keep for this question; the sort pays for a full order of which only the first element is read — a price chapter 4’s census will make exact.',
            ],
            answer:
              'The rival keeps a sorted list of 40 pairs; the question reads one name — the running best is the least view that answers.',
          },
        ],
      },
    ],
  },
]
