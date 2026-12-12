import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* SVG builders — seat 1.3 · DLD slate palette only · computed strings */
/* ------------------------------------------------------------------ */

export function alg13DecomposeGridSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const cards = [
    { x: 55, n: '1', t: 'read', d: ['one student’s', 'five marks'] },
    { x: 240, n: '2', t: 'total', d: ['add the five', 'marks together'] },
    { x: 425, n: '3', t: 'keep a running best', d: ['the best total', 'seen so far'] },
    { x: 625, n: '4', t: 'compare and update', d: ['new total vs the best;', 'swap in when larger'] },
  ]

  let s =
    `<svg viewBox="0 0 800 340" role="img" aria-label="The topper problem decomposed into four subproblem cards — read one student’s five marks, total them, keep a running best, compare and update — with an amber band marking the first three as the block repeating once per student." font-family="${font}">`
  s += `<rect x="20" y="20" width="760" height="44" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="400" y="47" text-anchor="middle" font-size="13" fill="#1e293b">DECOMPOSE — name the class topper among 40 students, each scored in 5 subjects</text>`
  s += `<line x1="400" y1="66" x2="400" y2="88" stroke="#1e293b" stroke-width="1.5"/>`
  s += `<polygon points="396,86 404,86 400,94" fill="#1e293b"/>`
  s += `<rect x="30" y="112" width="570" height="168" rx="12" fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="7 5"/>`
  const bl = 'repeats · once per student · ×40'
  const bw = bl.length * 6.6 + 18
  s += `<rect x="${400 - bw / 2}" y="101" width="${bw}" height="22" rx="11" fill="#d97706"/>`
  s += `<text x="400" y="116" text-anchor="middle" font-size="12" fill="#ffffff">${bl}</text>`
  for (const c of cards) {
    s += `<rect x="${c.x}" y="140" width="160" height="110" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    s += `<circle cx="${c.x + 80}" cy="163" r="11" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.4"/>`
    s += `<text x="${c.x + 80}" y="167.5" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${c.n}</text>`
    s += `<text x="${c.x + 80}" y="193" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">${c.t}</text>`
    s += `<text x="${c.x + 80}" y="213" text-anchor="middle" font-size="12" fill="#64748b">${c.d[0]}</text>`
    s += `<text x="${c.x + 80}" y="230" text-anchor="middle" font-size="12" fill="#64748b">${c.d[1]}</text>`
  }
  s += `<text x="705" y="272" text-anchor="middle" font-size="12" fill="#d97706">the decision step</text>`
  s += `<text x="400" y="318" text-anchor="middle" font-size="12" fill="#64748b">the repetition of subproblems 1–3 across the 40 students is the pattern</text>`
  s += '</svg>'
  return s
}

export function alg13AbstractionFunnelSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const rows = [
    { name: 'Meera', marks: [88, 92, 79, 95, 84] },
    { name: 'Arjun', marks: [91, 85, 88, 79, 90] },
    { name: 'Sara', marks: [84, 88, 92, 86, 89] },
  ]
  const total = (m: number[]) => m.reduce((a, b) => a + b, 0)

  let s =
    `<svg viewBox="0 0 780 240" role="img" aria-label="The roster table with five subject columns per student collapses through an abstraction arrow into three name and total pairs — Meera 438, Arjun 433, Sara 439 — with Sara the topper at 439 out of 500." font-family="${font}">`
  s += `<rect x="20" y="24" width="346" height="176" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  const lt = 'THE ROSTER · five marks per student'
  const lw = lt.length * 6.9 + 14
  s += `<rect x="${193 - lw / 2}" y="34" width="${lw}" height="24" rx="12" fill="#1e293b"/>`
  s += `<text x="193" y="50" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">${lt}</text>`
  s += `<rect x="28" y="64" width="330" height="24" fill="#64748b"/>`
  s += `<text x="73" y="80" text-anchor="middle" font-size="12" fill="#ffffff">student</text>`
  const hcx = [142, 190, 238, 286, 334]
  for (let j = 0; j < 5; j++) {
    s += `<text x="${hcx[j]}" y="80" text-anchor="middle" font-size="12" fill="#ffffff">${j + 1}</text>`
  }
  for (const sx of [118, 166, 214, 262, 310]) {
    s += `<line x1="${sx}" y1="88" x2="${sx}" y2="184" stroke="#94a3b8" stroke-width="1"/>`
  }
  for (const sy of [120, 152]) {
    s += `<line x1="28" y1="${sy}" x2="358" y2="${sy}" stroke="#94a3b8" stroke-width="1"/>`
  }
  rows.forEach((r, i) => {
    const y = 109 + i * 32
    s += `<text x="73" y="${y}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${r.name}</text>`
    r.marks.forEach((m, j) => {
      s += `<text x="${hcx[j]}" y="${y}" text-anchor="middle" font-size="12.5" fill="#1e293b">${m}</text>`
    })
  })
  s += `<polygon points="372,98 400,98 428,112 400,126 372,126" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<rect x="430" y="24" width="330" height="176" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  const rt = 'THE ABSTRACTION · (name, total) pairs'
  const rw = rt.length * 6.9 + 14
  s += `<rect x="${595 - rw / 2}" y="34" width="${rw}" height="24" rx="12" fill="#1e293b"/>`
  s += `<text x="595" y="50" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">${rt}</text>`
  rows.forEach((r, i) => {
    const lbl = `(${r.name}, ${total(r.marks)})`
    const w = lbl.length * 6.5 + 18
    const y = 68 + i * 34
    const last = i === 2
    s += last
      ? `<rect x="${595 - w / 2}" y="${y}" width="${w}" height="26" rx="6" fill="#059669"/>`
      : `<rect x="${595 - w / 2}" y="${y}" width="${w}" height="26" rx="6" fill="none" stroke="#334155" stroke-width="1.4"/>`
    s += `<text x="595" y="${y + 17.5}" text-anchor="middle" font-size="12.5" fill="${last ? '#ffffff' : '#1e293b'}">${lbl}</text>`
  })
  const topper = rows.reduce((a, b) => (total(b.marks) > total(a.marks) ? b : a))
  s += `<text x="595" y="186" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">the topper — ${topper.name} · ${total(topper.marks)} out of 500</text>`
  s += `<text x="390" y="224" text-anchor="middle" font-size="12" fill="#64748b">abstraction keeps the (name, total) pair — subject names, roll numbers and seating are thrown away</text>`
  s += '</svg>'
  return s
}

/* ------------------------------------------------------------------ */
/* Middle third — the decomposition witness and the abstraction witness */
/* ------------------------------------------------------------------ */

export const blocks13b: Block[] = [
  { kind: 'heading', text: 'Decomposition witnessed: the topper problem in four pieces' },

  {
    kind: 'para',
    text: 'Here is the story, exactly as it arrives. A class of 40 students has finished its examinations; each student carries a mark in each of 5 subjects, so 200 marks stand behind the sentence (40 × 5). The teacher asks the question: name the class topper. As told, nothing in the question is computable — “topper” is a social word, the class is a crowd, and the marks live in as many notebooks as there are subjects. The first act of computational thinking is to refuse the question as told and rebuild it: the topper is the student whose total of five marks is largest; the class is a list of 40 rows; each row is a name and five marks.',
  },
  {
    kind: 'para',
    text: 'Now decompose, and decompose along the natural seam — the student. The problem splits into four subproblems, each small enough to state in a sentence: (1) read one student’s five marks; (2) total them; (3) keep a running best; (4) compare and update. Subproblems (1)–(3) repeat once per student, and that repetition is the pattern — the sentence this section will keep repeating until it becomes obvious. The fourth subproblem is the decision the repetition feeds: each fresh total is compared against the running best, and the best is updated whenever the fresh total is larger. Four pieces, one seam, and the whole story is accounted for.',
  },
  {
    kind: 'para',
    text: 'It is worth pausing on how small “small enough” is here. Subproblem 1 — read one student’s five marks — is one fetch of five numbers. Subproblem 2 — total them — is a sum of five numbers, four additions long. Subproblem 3 — keep a running best — is not even an action but a carried variable, a box that survives from student to student. Subproblem 4 — compare and update — is one comparison and, at most, one replacement. When a piece still feels heavy, the discipline says split again: decomposition is recursive by temperament, and it stops when every piece is boring.',
  },
  {
    kind: 'para',
    text: 'Why four, and why this seam? Because the question ranks students, not subjects. A decomposition per subject — five columns, each hunted for its own topper — would answer a different question, namely who topped each subject; a decomposition per mark — 200 individual marks — would destroy the grouping the total needs. The seam is a design decision, and like every design decision it is judged by the question it serves. A good decomposition has three marks of its own: every piece is solvable alone; every piece is checkable alone; and the hand-offs between pieces are named — subproblem 2 hands its total to the compare-and-update decision, and nothing else travels.',
  },
  {
    kind: 'figure',
    caption:
      'The decomposition grid for the topper problem. Subproblems 1–3 — read one student’s five marks, total them, keep a running best — stand inside the amber band because they repeat once per student across the class of 40; the compare-and-update decision stands outside the band as the step each pass feeds.',
    svg: alg13DecomposeGridSvg(),
  },
  {
    kind: 'para',
    text: 'The band in the figure is the section’s payoff. A decomposition that ends with four unrelated pieces has only tidied the problem; a decomposition that exposes a repeating block has found the machine’s leverage. Once subproblems (1)–(3) are known to repeat once per student, the design no longer needs 40 separate plans — it needs one plan, written once, served in turn. Pattern recognition will formalise this in the closing census; the point here is the order of events. The repetition is visible because the decomposition was clean — decomposition hands pattern recognition its raw material.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Name the class topper — the decomposition',
    steps: [
      'Take the story exactly as it arrives: a class of 40 students, each scored in 5 subjects, and one question — name the topper.',
      'So, refuse to design anything yet: no ordered step can be written while the job is one undivided lump, so decompose first along the natural seam, the student.',
      'Now, split it into the four pinned subproblems: (1) read one student’s five marks; (2) total them; (3) keep a running best; (4) compare and update.',
      'Check the split against the story: every one of the 200 marks is read exactly once, every total belongs to exactly one student, and the running best is carried from student to student — nothing in the story is left over, and nothing is counted twice.',
      'Hence subproblems (1)–(3) repeat once per student across the class, and that repetition is the pattern — the design will be one block written once, served 40 times.',
    ],
    answer:
      'Four subproblems — read one student’s five marks, total them, keep a running best, compare and update — with (1)–(3) repeating once per student.',
  },
  {
    kind: 'para',
    text: 'The four subproblems, taken in order, assemble into a skeleton — the first glimpse of algorithm design, the fourth approach, arriving exactly on schedule. The skeleton below is deliberately loose: it names the subproblems and their order, and borrows no conventions — seat 1.5 owns the expression layer and will re-write this walk in full form. What matters here is that the order exists, that every line names its subproblem, and that the repetition lives inside a single for-line rather than in 40 copies of the same idea.',
  },
  {
    kind: 'algorithm',
    title: 'The topper skeleton — the four subproblems in order',
    note: 'A skeleton only: seat 1.5 owns the pseudocode conventions and will re-express this walk in full form.',
    lines: [
      { code: 'bestTotal = 0', note: 'subproblem 3 opens — the running best starts empty and is carried across students' },
      { code: 'topper = none', note: 'the name that rides with the running best' },
      { code: 'for each student s among the 40', note: 'the seam — subproblems 1–3 repeat inside this line, once per student' },
      { code: '    read the five marks of s', note: 'subproblem 1' },
      { code: '    total = sum of the five marks', note: 'subproblem 2' },
      { code: '    if total > bestTotal then', note: 'subproblem 4 — compare' },
      { code: '        bestTotal = total', note: 'subproblem 4 — update' },
      { code: '        topper = s', note: 'the name updates with the best' },
      { code: 'return topper', note: 'the destination arrives — the ordered steps exist' },
    ],
  },
  {
    kind: 'para',
    text: 'What did decomposition buy? Three things, and they compound. First, solvability: each subproblem is trivial enough to solve without further splitting — reading five marks is one action, totalling them is a five-add sum, the comparison is one decision. Second, checkability: subproblem 2 can be audited on its own — does $88 + 92 + 79 + 95 + 84$ really make $438$? — and a wrong total is caught where it is made, not after it has poisoned the topper. Third, leverage: the repeating block is now a named object, and everything the chapter knows about repeating blocks can be aimed at it.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Decomposition is where correctness arguments attach',
    text: 'Seat 1.2’s loop-invariant discipline will live on the repeated block of this very decomposition: at the start of each pass, the running best is the largest total among the students already read. Initialization, maintenance, termination — the three-step proof — will ride the repetition that the decomposition exposed. The invariant cannot even be stated until the repeating block exists.',
  },

  { kind: 'heading', text: 'Abstraction witnessed: the roster that became (name, total)' },

  {
    kind: 'para',
    text: 'Abstraction, the third approach, strips detail to keep only what matters — and the arbiter of “matters” is the question. The topper question reads each student’s total; it never reads a subject name, never a roll number, never a seat. So the abstraction is chosen: keep, for every student, the (name, total) pair; throw the rest away. The operation sounds destructive, and it is — deliberately, and with the destruction named. The raw roster is not deleted; what abstraction deletes is the design’s obligation to carry detail the question never reads. The leaner the view, the less the steps must touch — and what the steps never touch, they never get wrong.',
  },
  {
    kind: 'para',
    text: 'The engine holds the worked roster — three rows of the class, small enough to total by hand: Meera with marks 88, 92, 79, 95 and 84; Arjun with 91, 85, 88, 79 and 90; Sara with 84, 88, 92, 86 and 89. The full class of 40 is the problem’s size; this roster is the instance the page can carry. The table below is the raw material — exactly what a mark sheet looks like before any thinking has been done to it: names, five subject columns, and everything else implied.',
  },
  {
    kind: 'table',
    caption: 'The worked roster before abstraction — three students, five subject marks each, exactly as the engine holds the instance.',
    head: ['student', 'subject 1', 'subject 2', 'subject 3', 'subject 4', 'subject 5'],
    rows: [
      ['Meera', '88', '92', '79', '95', '84'],
      ['Arjun', '91', '85', '88', '79', '90'],
      ['Sara', '84', '88', '92', '86', '89'],
    ],
  },
  {
    kind: 'para',
    text: 'Notice what the table’s shape already suggests. Each row is one student’s five marks, and the topper question — once made precise — is a question about rows, not about the table as a whole and not about columns. Any design that scrambles the rows, sorting the whole table by a single subject say, breaks the grouping before the totals can exist. The structure the story arrived with is the first abstraction, made for free by whoever kept the mark sheet; computational thinking begins by asking whether that free view is the right one for the question.',
  },
  {
    kind: 'para',
    text: 'Now collapse it. Five subject columns per row become one number per row — the total of the five marks — and the roster becomes a list of (name, total) pairs: Meera 438, Arjun 433, Sara 439. The topper question, asked over this list, is now a running-best hunt over three values, and the answer is Sara at 439 out of 500 — the five-subject ceiling, each subject marked out of 100. The full roster has not been destroyed — the class can still be asked other questions; abstraction is a view chosen for a question, not a demolition of the data.',
  },
  {
    kind: 'figure',
    caption:
      'The roster abstraction as a funnel. Each student’s row — a name plus five subject marks — collapses to a single (name, total) pair: Meera 438, Arjun 433, Sara 439, with Sara the topper at 439 out of 500. Subject names, roll numbers and seating are thrown away.',
    svg: alg13AbstractionFunnelSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. The roster abstracts to (name, total) pairs',
    steps: [
      'Take the roster exactly as the engine holds it: Meera [88, 92, 79, 95, 84], Arjun [91, 85, 88, 79, 90] and Sara [84, 88, 92, 86, 89].',
      'So, ask what the topper question reads — each name and the total of its five marks — and resolve to keep exactly that pair per student, nothing more.',
      'Now, total each row: Meera $88 + 92 + 79 + 95 + 84 = 438$; Arjun $91 + 85 + 88 + 79 + 90 = 433$; Sara $84 + 88 + 92 + 86 + 89 = 439$.',
      'Check the totals against the ceiling: each row is out of 500, and the three totals — 438, 433, 439 — span just six marks, with a single mark separating the top two.',
      'Hence the abstraction is the pair list — (Meera, 438), (Arjun, 433), (Sara, 439) — and the topper over it is Sara at 439 out of 500.',
    ],
    answer: 'The roster abstracts to three (name, total) pairs; Sara tops at 439/500.',
  },
  {
    kind: 'para',
    text: 'Read the funnel right to left once, as an audit. The pairs (Meera, 438), (Arjun, 433) and (Sara, 439) must each be reconstructible from the raw table — and they are: the totals are the row sums of the pinned marks. The view is a derived, checkable object, and this checkability separates abstraction from distortion: every abstraction worth keeping can be recomputed from what it threw away. If you cannot rebuild the view from the source, you never had a view — you had a hunch.',
  },
  {
    kind: 'para',
    text: 'Two honesty notes ride the totals. First, the margin: Sara tops at 439 and Meera follows at 438 — a single mark decides the topper, so the abstraction must keep enough precision to separate 438 from 439; round both totals to the nearest ten and both read 440, and the topper question over the rounded view has no answer. An abstraction that keeps too little is as broken as one that keeps too much. Second, the provenance: the totals were computed from the raw marks, not stored — abstraction chose which arithmetic to perform; it did not perform it.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Abstraction is question-relative — the classic trap',
    text: 'Ask “who topped the class?” and the (name, total) view is exactly right. Ask “who scored highest in the third subject?” and the same view is useless: the third column was thrown away, and the question must go back to the raw roster for a different view — (name, third mark). A view is never “the abstraction” of a data set; it is an abstraction for a question — change the question and the view is invalid, and the exam boards test exactly this turn.',
  },
  {
    kind: 'para',
    text: 'The same roster, then, wears several abstractions, and the choice among them is the modelling decision seat 1.4 will own in full. For the topper: (name, total). For a report card: (name, five marks). For a seating plan: (name, seat). None is more truthful than another; each is more or less useful for a question. The craft is to pick the least view that still answers — “keep only what matters” is a demand for parsimony with a purpose, not a licence to forget, and the moment the question changes, the discard list must be rewritten.',
  },
  {
    kind: 'para',
    text: 'With the decomposition in hand and the abstraction chosen, look back at the decomposition’s band: subproblems (1)–(3) repeat once per student, and the abstracted data — a name and a total per student — is exactly what the repeated block reads. The stage is set for pattern recognition to do its outward-facing work: naming which of the chapter’s shapes the topper hunt wears. That census is the next section’s whole business, and the bridge seat 1.4 crosses daily.',
  },
]
