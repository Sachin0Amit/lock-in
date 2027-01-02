
// ---------------------------------------------------------------------------
// seat 13 part part-alg13-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* SVG builders — seat 1.3 · DLD slate palette only · computed strings */
/* ------------------------------------------------------------------ */

export function alg13FourApproachesSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const xs = [20, 265, 510, 755]
  const heads = ['1 · DECOMPOSE', '2 · RECOGNISE', '3 · ABSTRACT', '4 · DESIGN']
  const chipLabels = [
    'read the five marks',
    'total the five marks',
    'keep a running best',
    'compare and update',
  ]
  const caps = [
    'four subproblems, one seam',
    'steps 1–3 repeat per student',
    '',
    'the ordered steps at last',
  ]
  const steps4 = [
    'read the five marks',
    'total them',
    'keep the running best',
    'compare and update',
  ]
  const pairChips = ['Meera · 438', 'Arjun · 433', 'Sara · 439']

  const pill = (cx: number, label: string): string => {
    const w = label.length * 8.8 + 16
    return (
      `<rect x="${cx - w / 2}" y="108" width="${w}" height="24" rx="12" fill="#1e293b"/>` +
      `<text x="${cx}" y="124" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="700" fill="#ffffff">${label}</text>`
    )
  }
  const chip = (cx: number, y: number, label: string, filled: boolean): string => {
    const w = label.length * 6.5 + 18
    const rect = filled
      ? `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="24" rx="6" fill="#059669"/>`
      : `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="24" rx="6" fill="none" stroke="#334155" stroke-width="1.3"/>`
    const fill = filled ? '#ffffff' : '#1e293b'
    return (
      rect +
      `<text x="${cx}" y="${y + 16.5}" text-anchor="middle" font-family="${font}" font-size="12.5" fill="${fill}">${label}</text>`
    )
  }
  const hArrow = (x1: number, x2: number, y: number): string =>
    `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#1e293b" stroke-width="1.5"/>` +
    `<polygon points="${x2 - 7},${y - 4} ${x2 - 7},${y + 4} ${x2},${y}" fill="#1e293b"/>`
  const vArrow = (x: number, y1: number, y2: number): string =>
    `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="#1e293b" stroke-width="1.5"/>` +
    `<polygon points="${x - 4},${y2 - 7} ${x + 4},${y2 - 7} ${x},${y2}" fill="#1e293b"/>`

  let s =
    `<svg viewBox="0 0 980 330" role="img" aria-label="The four approaches of computational thinking as a pipeline on the topper story: decompose into four subproblems, recognise the repeating block, abstract the roster to name and total pairs, and design the ordered steps." font-family="${font}">`
  s += `<rect x="20" y="18" width="940" height="44" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="490" y="45" text-anchor="middle" font-size="13" fill="#1e293b">THE STORY — name the class topper among 40 students, each scored in 5 subjects</text>`
  s += vArrow(490, 62, 92)
  for (let i = 0; i < 4; i++) {
    const x = xs[i]
    const cx = x + 105
    s += `<rect x="${x}" y="100" width="210" height="175" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    s += pill(cx, heads[i])
    if (i === 0) {
      for (let j = 0; j < 4; j++) s += chip(cx, 140 + j * 28, chipLabels[j], false)
    } else if (i === 1) {
      for (let j = 0; j < 4; j++) s += chip(cx, 140 + j * 28, chipLabels[j], j < 3)
    } else if (i === 2) {
      s += `<rect x="530" y="138" width="170" height="22" rx="6" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="5 4"/>`
      s += `<text x="615" y="153" text-anchor="middle" font-size="12" fill="#64748b">five marks per student</text>`
      s += vArrow(615, 162, 184)
      for (let j = 0; j < 3; j++) s += chip(615, 188 + j * 24, pairChips[j], j === 2)
    } else {
      s += `<text x="860" y="150" text-anchor="middle" font-size="12" fill="#64748b">for each of the 40 students</text>`
      for (let j = 0; j < 4; j++) {
        const cy = 170 + j * 24
        s += `<circle cx="783" cy="${cy}" r="10" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.4"/>`
        s += `<text x="783" y="${cy + 4}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${j + 1}</text>`
        s += `<text x="797" y="${cy + 4}" font-size="12" fill="#1e293b">${steps4[j]}</text>`
      }
    }
    if (caps[i] !== '') {
      const capX = i === 3 ? cx + 12 : cx
      s += `<text x="${capX}" y="262" text-anchor="middle" font-size="12" fill="#64748b">${caps[i]}</text>`
    }
  }
  s += hArrow(234, 259, 187)
  s += hArrow(479, 504, 187)
  s += hArrow(724, 749, 187)
  s += `<text x="490" y="310" text-anchor="middle" font-size="12" fill="#64748b">the first three approaches prepare the work · algorithm design is the destination</text>`
  s += '</svg>'
  return s
}

/* ------------------------------------------------------------------ */
/* First third — the opening and the four-approach spine               */
/* ------------------------------------------------------------------ */

export const blocks13a: Block[] = [
  { kind: 'heading', text: 'Before the algorithm: turning a story into machine steps' },

  {
    kind: 'para',
    text: 'Seat 1.1 opened this book with a census definition: an algorithm is any well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values, as output — a sequence of computational steps that transforms the input into the output. That definition is honest. But it hides a quiet assumption: the problem has already been phrased in the machine’s terms, with input, output and the relationship between them made precise. Real problems do not arrive that way. They arrive as stories. A teacher wants a topper named. A librarian wants a title found. An office wants a mark sheet put in order. And no story, as told, is computable — spelled out enough for a machine to actually do. Have you ever been told to “clean your whole room”? Where would you even start? A machine faces exactly that feeling. This lesson hands it the first bite.',
  },
  {
    kind: 'para',
    text: 'This seat owns the work that stands between the story and the algorithm. The work has a name: **computational thinking** — thinking a problem through so carefully that a machine could carry out the plan. Before a single step can be designed, let alone proved correct in the style of seat 1.2, the story must be made computable: material, goal and success condition all explicit. What do we have? What do we want? How would we know we had won? The exam boards name this discipline directly. Cambridge International 9618 and the IB Diploma Programme both list the same four approaches at the head of their computational-thinking strands. GATE and UGC NET ask the same census — the same official list — under the same banner. The four approaches are not decoration around the real work. They are the first mark of the chapter. And this lesson is their home.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Computational thinking — the four-approach census',
    text: 'Computational thinking is the discipline of formulating a problem and its solution so that both can be carried out by a machine. Its census, as the syllabi list it: DECOMPOSITION — break the problem into smaller subproblems; PATTERN RECOGNITION — spot similarities among the subproblems and with problems already solved; ABSTRACTION — strip detail to keep only what matters; ALGORITHM DESIGN — the ordered steps that solve it. The fourth approach is the destination of the other three — what the first three prepare, and what seat 1.5 will express. In five-year-old words: a giant job is really a pile of little jobs. Notice which little jobs keep coming back. Keep only what your question needs, and say out loud what you threw away. Then write the little jobs in order — first this, then that — like a recipe card you can follow to the end.',
  },
  {
    kind: 'para',
    text: 'A piece of seat 1.1’s census will anchor everything that follows. Here it is in small words. A **computational problem** states the desired input–output relationship in general terms — what goes in, what must come out, for any fitting case. An **instance** is one concrete input satisfying the constraints — one real case that fits. “Name the class topper among 40 students, each scored in 5 subjects” is our problem. It holds for any class of that shape. A particular roster of particular marks is an instance. Like one actual cake baked from the recipe book. The four approaches run on the problem. They are audited on instances, and the worked roster of this lesson is an instance small enough to total by hand.',
  },
  {
    kind: 'para',
    text: 'The chapter has already performed this discipline twice without naming it. Seat 1.1’s shelf hunt began as a story — find this call number on the shelf. It became computable only when the shelf was seen as a sorted row of 16 titles. A row like that can legally be cut in half, again and again, until the title is found. Seat 1.2’s sort walk began as an instruction — arrange these marks in order. It became computable when it was seen as an array walked key by key, each key inserted into the sorted run beside it. An array is a row of boxes in a line; the sorted run is the front part already in order. In both cases the story did not change. What changed was the seeing. This lesson makes that seeing explicit, so that it can be done on purpose rather than by accident.',
  },
  {
    kind: 'para',
    text: 'Two witnesses carry the seat, both our own. The first is a **decomposition** witness: the topper story will be broken into four **subproblems** — little pieces of the problem, each one its own job. The repetition inside that split will turn out to be the very pattern the machine exploits. The second is an **abstraction** witness: a worked roster of three students — Meera, Arjun and Sara, each carrying five subject marks — will collapse to a list of **(name, total)** pairs. A roster is the class’s list of names and marks; a (name, total) pair keeps just the name and one total number. And what the collapse throws away will matter as much as what it keeps. The lesson then closes the movement with a census of the chapter’s three recurring shapes, the recognition craft that seat 1.4 inherits.',
  },
  {
    kind: 'para',
    text: 'What does it mean to see a problem the machine’s way? Three commitments mark the difference. The material must be named. A roster is not the mood of a classroom. It is a list of rows, each row a name and five numbers. The success condition must be exact. “The topper” must become “the student whose total of five marks is largest”. And the work must be sized. 40 students at 5 subjects each is 200 marks to read. A design that rereads the roster for every comparison pays for the rereading. Computational thinking is the translation discipline between the story’s register and the machine’s.',
  },

  { kind: 'heading', text: 'The four approaches, one at a time' },

  {
    kind: 'para',
    text: '**Decomposition** means breaking a problem into smaller subproblems, each small enough to solve on its own and to check on its own. Think of eating a giant sandwich one bite at a time. The point is not administrative tidiness; it is tractability — the job becoming doable. A lump of a problem cannot be stepped through, because no single step can address the whole lump at once. And it cannot be checked, because a failure anywhere in the lump hides everywhere else. The topper story is exactly such a lump: 40 students, 5 subjects each, 200 marks in total, one name wanted. Decomposed, it becomes four subproblems so small that each fits in a sentence. Read one student’s five marks. Total them. Keep a **running best** — the biggest total seen so far, carried along like your highest jump of the day. Compare and update. The next section walks this decomposition in full.',
  },
  {
    kind: 'para',
    text: '**Pattern recognition** means spotting similarities — and it looks in two directions. Inward, it reads your own decomposition. If subproblems repeat, the repetition itself is a discovery, because a solution written once can serve every repeat. The topper decomposition repeats its first three subproblems once per student, and that repetition is the pattern. Outward, it reads the world’s back catalogue. A shape met in a solved problem can be worn again by a fresh story. Seat 1.1’s halving hunt — 16 titles cut to 8, 4, 2 and 1 in at most 5 looks — is a shape. Seat 1.4’s stories will be recognised, in part, by asking which of the chapter’s three shapes each one wears. Recognition, in both directions, is reuse.',
  },
  {
    kind: 'para',
    text: '**Abstraction** means stripping detail to keep only what matters. And “what matters” is decided by the question, not by the data. The roster of a class carries a great deal: names, roll numbers, seating positions, five subject marks per student, subject names on every column. The topper question reads exactly two things. Each name. And the total of that student’s five marks. Everything else is cargo. Abstraction keeps the (name, total) pair and throws the rest away. A later section will insist that the thrown-away list be named aloud, because what you discard is as much a design decision as what you keep. An abstraction that cannot state what it discarded is not an abstraction. It is a guess.',
  },
  {
    kind: 'para',
    text: '**Algorithm design** is the fourth approach and the destination of the other three: the ordered steps that solve the problem. Think of a recipe card. First this, then this, then this — until dinner appears. Decomposition has made the pieces solvable. Pattern recognition has made the repetition visible. Abstraction has trimmed the data to exactly what the steps read. What remains is to order the work — this step, then this step, then this step — until the answer falls out. The expression of those ordered steps is seat 1.5’s whole concern: pseudocode under working conventions, flowcharts for the eye, trace tables for the audit. This lesson will write only skeletons, and it will say so each time. A skeleton is all the fourth approach demands before expression takes over.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Computational thinking',
        def: 'The discipline of formulating a problem and its solution so that both can be carried out by a machine. In small words: turn the story into material, goal and ordered steps a machine could follow. Its census is the four approaches — decompose, recognise patterns, abstract, design the steps.',
      },
      {
        term: 'Decomposition',
        def: 'Break the problem into smaller subproblems, each small enough to solve on its own and to check on its own. Like clearing a huge toy pile by making small piles first. The topper story splits along the student seam into four such pieces.',
      },
      {
        term: 'Pattern recognition',
        def: 'Spot similarities among the subproblems of one decomposition — repetition — and between a new problem and problems already solved — reuse. Like noticing your bedtime steps are the same every night.',
      },
      {
        term: 'Abstraction',
        def: 'Strip detail to keep only what the question needs — like a map home that shows only the turns. The kept core is chosen relative to the question, and the discarded list must be nameable.',
      },
      {
        term: 'Algorithm design',
        def: 'The ordered steps that solve the problem — a recipe card for the machine. The destination of the other three approaches, carried onward by seat 1.5’s expression layer.',
      },
    ],
  },
  {
    kind: 'figure',
    caption:
      'The four approaches as one pipeline on the topper thread. The story — name the class topper among 40 students, each scored in 5 subjects — decomposes into four subproblems. The first three are recognised as the block repeating once per student. The roster abstracts to (name, total) pairs, previewing the totals 438, 433 and 439 of Illustration 2. And the ordered steps close the movement as its destination.',
    svg: alg13FourApproachesSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure left to right, but not as a one-way street. The panels show the census order — decompose, recognise, abstract, design. Real work iterates. A coarse abstraction forces a re-decomposition. A failed match forces a second look at the seam. What the pipeline guarantees is a direction of travel: every approach feeds the last one, and nothing is designed before it is prepared. The same topper thread runs through all four panels — the subproblems, the repeated block, the pair list, the ordered steps. And it runs through the rest of the lesson: the grid of the next section, the funnel after it, and the pattern census that closes.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Decomposition hands pattern recognition its raw material: the repeated block is only visible because the split was clean.',
      'Pattern recognition hands abstraction its target: the shape the design will wear tells you which data the steps actually read.',
      'Abstraction hands algorithm design exactly the values the ordered steps consume — for the topper, the (name, total) pairs.',
      'Algorithm design hands seat 1.5’s expression layer the ordered skeleton, ready to be written as pseudocode, drawn as a flowchart and audited as a trace table.',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The exam line: the census is a direct mark',
    text: 'Cambridge 9618 and IB DP CS ask candidates to name the four approaches of computational thinking and to identify which approach a described step performs. GATE and UGC NET ask the same classification as a one-line answer. Learn the census wording itself — decomposition breaks the problem into smaller subproblems; pattern recognition spots similarities among subproblems and with solved problems; abstraction strips detail to keep only what matters; algorithm design is the ordered steps — because the mark schemes reward exactly these distinctions. Say it the way the syllabus says it, and the mark is yours.',
  },
  {
    kind: 'para',
    text: 'One honesty note before the witnesses. The four approaches are a discipline, not a ritual. A two-line problem takes all four in a single breath. A system that takes a team a year runs the loop many times, at many scales, with abstraction layers stacking between subsystems. The census is constant. The ceremony scales with the problem. The witnesses in this lesson sit deliberately at the small end, where every move can be checked by hand. And that is where the exam lines live too.',
  },
]

// ---------------------------------------------------------------------------
// seat 13 part part-alg13-b.ts
// ---------------------------------------------------------------------------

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
  s += `<rect x="${400 - bw / 2}" y="115" width="${bw}" height="22" rx="11" fill="#d97706"/>`
  s += `<text x="400" y="131" text-anchor="middle" font-size="12" fill="#ffffff">${bl}</text>`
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
  const lw = lt.length * 8.2 + 16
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
  const rw = rt.length * 8.2 + 16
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
  { kind: 'heading', text: 'Decomposition in action: the topper problem in four pieces' },

  {
    kind: 'para',
    text: 'Here is the story, exactly as it arrives. A class of 40 students has finished its examinations. Each student carries a mark in each of 5 subjects, so 200 marks stand behind the sentence (40 × 5). The teacher asks the question: name the class topper. As told, nothing in the question is computable. “Topper” is a social word. The class is a crowd. And the marks live in as many notebooks as there are subjects. The first act of computational thinking is to refuse the question as told and rebuild it. The topper is the student whose total of five marks is largest. The class is a list of 40 rows. Each row is a name and five marks. See what happened? The big fuzzy question became three small clear ones.',
  },
  {
    kind: 'para',
    text: 'Now decompose, and decompose along the natural seam — the student. Imagine pulling the class apart along the lines between students. Each student takes away their own little job. The problem splits into four subproblems, each small enough to state in a sentence: (1) read one student’s five marks; (2) total them; (3) keep a running best; (4) compare and update. Subproblems (1)–(3) repeat once per student, and that repetition is the pattern — the sentence this section will keep repeating until it becomes obvious. The fourth subproblem is the decision the repetition feeds. Each fresh total is compared against the running best. The best is updated whenever the fresh total is larger. Four pieces, one seam, and the whole story is accounted for.',
  },
  {
    kind: 'para',
    text: 'It is worth pausing on how small “small enough” is here. Subproblem 1 — read one student’s five marks — is one fetch of five numbers. Subproblem 2 — total them — is a sum of five numbers, four additions long. Subproblem 3 — keep a running best — is not even an action. It is a carried variable, a box that survives from student to student. Subproblem 4 — compare and update — is one comparison and, at most, one replacement. When a piece still feels heavy, the discipline says split again. Decomposition is recursive by temperament, and it stops when every piece is boring.',
  },
  {
    kind: 'para',
    text: 'Why four, and why this seam? Because the question ranks students, not subjects. A decomposition per subject — five columns, each hunted for its own topper — would answer a different question, namely who topped each subject. A decomposition per mark — 200 individual marks — would destroy the grouping the total needs. The seam is a design decision. Like every design decision, it is judged by the question it serves. A good decomposition has three marks of its own. Every piece is solvable alone. Every piece is checkable alone. And the hand-offs between pieces are named — subproblem 2 hands its total to the compare-and-update decision, and nothing else travels.',
  },
  {
    kind: 'figure',
    caption:
      'The decomposition grid for the topper problem. Subproblems 1–3 — read one student’s five marks, total them, keep a running best — stand inside the amber band because they repeat once per student across the class of 40. The compare-and-update decision stands outside the band as the step each pass feeds.',
    svg: alg13DecomposeGridSvg(),
  },
  {
    kind: 'para',
    text: 'The band in the figure is the section’s payoff. A decomposition that ends with four unrelated pieces has only tidied the problem. A decomposition that exposes a repeating block has found the machine’s leverage. Once subproblems (1)–(3) are known to repeat once per student, the design no longer needs 40 separate plans. It needs one plan, written once, served in turn — one bedtime routine instead of 40 special bedtimes. Pattern recognition will formalise this in the closing census; the point here is the order of events. The repetition is visible because the decomposition was clean — decomposition hands pattern recognition its raw material.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Name the class topper — four pieces',
    steps: [
      'Take the story exactly as it arrives: a class of 40 students, each scored in 5 subjects, and one question — name the topper.',
      'So, refuse to design anything yet. While the job is one undivided lump, no ordered step can be written. Decompose first along the natural seam, the student.',
      'Now, split it into the four pinned subproblems: (1) read one student’s five marks; (2) total them; (3) keep a running best; (4) compare and update.',
      'Check the split against the story. Every one of the 200 marks is read exactly once. Every total belongs to exactly one student. The running best is carried from student to student. Nothing in the story is left over, and nothing is counted twice.',
      'Hence subproblems (1)–(3) repeat once per student across the class. That repetition is the pattern — the design will be one block written once, served 40 times.',
    ],
    answer:
      'Four subproblems — read one student’s five marks, total them, keep a running best, compare and update — with (1)–(3) repeating once per student.',
  },
  {
    kind: 'para',
    text: 'The four subproblems, taken in order, assemble into a **skeleton** — the bare outline of the steps, with the details still to come. This is the first glimpse of algorithm design, the fourth approach, arriving exactly on schedule. The skeleton below is deliberately loose: it names the subproblems and their order, and borrows no conventions. Seat 1.5 owns the expression layer and will re-write this walk in full form. What matters here is that the order exists, that every line names its subproblem, and that the repetition lives inside a single for-line rather than in 40 copies of the same idea.',
  },
  {
    kind: 'algorithm',
    title: 'The topper skeleton — the four subproblems in order',
    note: 'A skeleton only — seat 1.5 owns the pseudocode conventions and will write this walk in full form.',
    lines: [
      { code: 'bestTotal = 0', note: 'subproblem 3 opens — the best-so-far box starts empty and travels from student to student' },
      { code: 'topper = none', note: 'the name that rides in the box with the best' },
      { code: 'for each student s among the 40', note: 'the seam — subproblems 1–3 repeat inside this line, once per student' },
      { code: '    read the five marks of s', note: 'subproblem 1' },
      { code: '    total = sum of the five marks', note: 'subproblem 2' },
      { code: '    if total > bestTotal then', note: 'subproblem 4 — compare' },
      { code: '        bestTotal = total', note: 'subproblem 4 — update' },
      { code: '        topper = s', note: 'the name changes when the best does' },
      { code: 'return topper', note: 'the answer comes out — the ordered steps exist' },
    ],
  },
  {
    kind: 'para',
    text: 'What did decomposition buy? Three things, and they compound. First, solvability: each subproblem is trivial enough to solve without further splitting. Reading five marks is one action. Totalling them is a five-add sum. The comparison is one decision. Second, checkability: subproblem 2 can be audited on its own. Does $88 + 92 + 79 + 95 + 84$ really make $438$? A wrong total is caught where it is made, not after it has poisoned the topper. Third, leverage: the repeating block is now a named object. Everything the chapter knows about repeating blocks can be aimed at it.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Decomposition is where correctness arguments attach',
    text: 'Seat 1.2’s loop-invariant discipline will live on the repeated block of this very decomposition. An **invariant** is a statement that stays true every time the loop takes a turn. Here it reads: at the start of each pass, the running best is the largest total among the students already read. Initialization, maintenance, termination — the three-step proof — will ride the repetition that the decomposition exposed. The invariant cannot even be stated until the repeating block exists.',
  },

  { kind: 'heading', text: 'Abstraction in action: the roster that became (name, total)' },

  {
    kind: 'para',
    text: 'Abstraction, the third approach, strips detail to keep only what matters — and the arbiter of “matters” is the question. The topper question reads each student’s total. It never reads a subject name, never a roll number, never a seat. So the abstraction is chosen: keep, for every student, the (name, total) pair, and throw the rest away. The operation sounds destructive, and it is — deliberately, and with the destruction named. The raw roster is not deleted. What abstraction deletes is the design’s obligation to carry detail the question never reads. The leaner the view, the less the steps must touch. And what the steps never touch, they never get wrong.',
  },
  {
    kind: 'para',
    text: 'The engine holds the worked roster — three rows of the class, small enough to total by hand. Meera with marks 88, 92, 79, 95 and 84. Arjun with 91, 85, 88, 79 and 90. Sara with 84, 88, 92, 86 and 89. The full class of 40 is the problem’s size. This roster is the instance the page can carry. The table below is the raw material — exactly what a mark sheet looks like before any thinking has been done to it. Names, five subject columns, and everything else implied.',
  },
  {
    kind: 'table',
    caption: 'The worked roster before abstraction — three students, five marks each, exactly as the engine holds the instance.',
    head: ['student', 'subject 1', 'subject 2', 'subject 3', 'subject 4', 'subject 5'],
    rows: [
      ['Meera', '88', '92', '79', '95', '84'],
      ['Arjun', '91', '85', '88', '79', '90'],
      ['Sara', '84', '88', '92', '86', '89'],
    ],
  },
  {
    kind: 'para',
    text: 'Notice what the table’s shape already suggests. Each row is one student’s five marks. And the topper question — once made precise — is a question about rows. Not about the table as a whole, and not about columns. Any design that scrambles the rows, sorting the whole table by a single subject say, breaks the grouping before the totals can exist. The structure the story arrived with is the first abstraction, made for free by whoever kept the mark sheet. Computational thinking begins by asking whether that free view is the right one for the question.',
  },
  {
    kind: 'para',
    text: 'Now collapse it. Five subject columns per row become one number per row — the total of the five marks. The roster becomes a list of (name, total) pairs: Meera 438, Arjun 433, Sara 439. The topper question, asked over this list, is now a running-best hunt over three values. And the answer is Sara at 439 out of 500 — the five-subject ceiling, each subject marked out of 100. The full roster has not been destroyed — the class can still be asked other questions. Abstraction is a view chosen for a question, not a demolition of the data.',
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
      'So, ask what the topper question reads — each name and the total of its five marks. Resolve to keep exactly that pair per student, nothing more.',
      'Now, total each row. Meera $88 + 92 + 79 + 95 + 84 = 438$. Arjun $91 + 85 + 88 + 79 + 90 = 433$. Sara $84 + 88 + 92 + 86 + 89 = 439$.',
      'Check the totals against the ceiling: each row is out of 500. The three totals — 438, 433, 439 — span just six marks, with a single mark separating the top two.',
      'Hence the abstraction is the pair list — (Meera, 438), (Arjun, 433), (Sara, 439) — and the topper over it is Sara at 439 out of 500.',
    ],
    answer: 'The roster abstracts to three (name, total) pairs; Sara tops at 439/500.',
  },
  {
    kind: 'para',
    text: 'Read the funnel right to left once, as an audit. The pairs (Meera, 438), (Arjun, 433) and (Sara, 439) must each be reconstructible from the raw table. And they are: the totals are the row sums of the pinned marks. The view is a derived, checkable object. This checkability separates abstraction from distortion. Every abstraction worth keeping can be recomputed from what it threw away. If you cannot rebuild the view from the source, you never had a view. You had a hunch.',
  },
  {
    kind: 'para',
    text: 'Two honesty notes ride the totals. First, the margin. Sara tops at 439 and Meera follows at 438 — a single mark decides the topper. So the abstraction must keep enough precision to separate 438 from 439. Round both totals to the nearest ten and both read 440. Then the topper question over the rounded view has no answer. An abstraction that keeps too little is as broken as one that keeps too much. Second, the provenance. The totals were computed from the raw marks, not stored. Abstraction chose which arithmetic to perform; it did not perform it.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Abstraction is question-relative — the classic trap',
    text: 'Ask “who topped the class?” and the (name, total) view is exactly right. Ask “who scored highest in the third subject?” and the same view is useless. The third column was thrown away. The question must go back to the raw roster for a different view — (name, third mark). A view is never “the abstraction” of a data set. It is an abstraction for a question. Change the question and the view is invalid — and the exam boards test exactly this turn.',
  },
  {
    kind: 'para',
    text: 'The same roster, then, wears several abstractions, and the choice among them is the modelling decision seat 1.4 will own in full. For the topper: (name, total). For a report card: (name, five marks). For a seating plan: (name, seat). None is more truthful than another. Each is more or less useful for a question. The craft is to pick the least view that still answers. “Keep only what matters” is a demand for parsimony with a purpose, not a licence to forget. And the moment the question changes, the discard list must be rewritten.',
  },
  {
    kind: 'para',
    text: 'With the decomposition in hand and the abstraction chosen, look back at the decomposition’s band. Subproblems (1)–(3) repeat once per student. And the abstracted data — a name and a total per student — is exactly what the repeated block reads. The stage is set for pattern recognition to do its outward-facing work: naming which of the chapter’s shapes the topper hunt wears. That census is the next section’s whole business, and the bridge seat 1.4 crosses daily.',
  },
]

// ---------------------------------------------------------------------------
// seat 13 part part-alg13-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* SVG builder — seat 1.3 · DLD slate palette only · computed strings  */
/* ------------------------------------------------------------------ */

export function alg13PatternGallerySvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const panels = [20, 265, 510]
  const titles = [
    'HALVING PATTERN',
    'RUNNING-BEST PATTERN',
    'SORTED-RUN PATTERN',
  ]
  const readings = [23, 71, 45, 9, 88, 56, 34]
  const cells = [28, 33, 47, 91, 55, 12]

  let s =
    `<svg viewBox="0 0 760 300" role="img" aria-label="A gallery of the chapter’s three patterns: halving rows of 16, 8, 4, 2 and 1 squares; a running best over seven bars closing at 88; and a next key of 55 sliding into a sorted run." font-family="${font}">`
  for (let i = 0; i < 3; i++) {
    const x = panels[i]
    s += `<rect x="${x}" y="20" width="225" height="252" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    const tw = titles[i].length * 8.8 + 16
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
    text: 'Pattern recognition, the second approach, spots similarities in two directions — and both are now loaded. Inward: the topper decomposition repeats subproblems (1)–(3) once per student, so the design is one block written once and served 40 times. Outward: a shape met in a solved problem can be worn by a fresh story, and the recognition is reuse. The chapter has already paid for three shapes — walked them, traced them, counted their steps. This section names them as a census. The table states them in words. And the gallery inside the exercises below draws all three silhouettes.',
  },
  {
    kind: 'para',
    text: 'The census, then. The chapter’s three recurring shapes are the **halving pattern**, the **running-best pattern** and the **insert-into-sorted-run pattern**. Each has a silhouette to see at a glance, a place where this book first walked it, and a rule about what one pass keeps. The recognising question — which shape does this story wear? — is the whole of seat 1.4’s modelling craft. And this table is the bridge between the two seats.',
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
    text: 'The halving pattern is seat 1.1’s shelf hunt. The shelf of 16 sorted titles is cut in half at every look — 16 to 8 to 4 to 2 to 1 — so the hunt needs at most 5 looks. The 8-title shelf needs at most 4. The shape’s price is its assumption. Halving is only legal because the shelf is sorted, so each cut can discard a whole half on the strength of a single comparison. Chapter 3 will grow this shape into binary search and the divide-and-conquer family. The recognition lesson here is that the shape is invisible until the sortedness is seen. A story that hides its order cannot wear this pattern honestly.',
  },
  {
    kind: 'para',
    text: 'The running-best pattern is the topper hunt’s shape — the same shape seat 1.5’s trace table will walk over its seven readings, closing at best = 88 at position 5. One pass. One carried variable. Every value meets the best exactly once. The best only grows. The shape assumes nothing about order — that is both its virtue and its price. Where halving discards half the field per look, the running-best discards nothing. All 40 totals must meet the best, because no structure says any of them can be skipped. So the census carries a cost preview that chapter 2 will make exact: shapes are chosen partly because of what they must touch.',
  },
  {
    kind: 'para',
    text: 'The insert-into-sorted-run pattern is seat 1.2’s sort walk. The array [47, 33, 91, 28, 55, 12] was sorted key by key. Each new key slid into the sorted run beside it. The walk closed at 12 comparisons and 10 shifts with the array [12, 28, 33, 47, 55, 91]. The shape’s heartbeat is the growing run — sorted work that earlier passes already paid for. Chapter 4’s sorting census will price the whole family. The recognition here: a story that arrives as “grow an ordered thing one item at a time” wears this shape. The run is the structure to keep your eye on. A roster being built in rank order, a hand of cards being sorted as it is dealt — the clothes change, the run does not.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Recognition is reuse — and reuse is the chapter’s economy',
    text: 'The halving shape, solved once on the shelf, is picked up again by every divide-and-conquer design of chapter 3. The running-best shape, solved once on the topper, is picked up by every maximum, minimum and extreme-value question the syllabi ask. The sorted-run shape, walked once in seat 1.2, is picked up by chapter 4’s sorting census. Chapter 2 will attach the prices. The prices are why the census is worth memorising rather than merely reading.',
  },
  {
    kind: 'para',
    text: 'Misreading a shape is a real failure mode, and it is examinable. Wear halving on unsorted data and the discarded half may hold the answer — the cut is illegal. Wear the running-best where halving was legal, and the design still answers, but it touches everything. Correct, and needlessly blind to structure. Wear the sorted-run shape on a question that never asked for order, and the design pays for an order nobody reads. So the census is read with a question in front of it. What does this story assume? What does each shape demand? Recognition without the assumption check is pattern-guessing.',
  },

  { kind: 'heading', text: 'Seeing problems the machine’s way' },

  {
    kind: 'para',
    text: 'The movement is now complete. The story arrived as a sentence. Decomposition broke it into four subproblems along the student seam. Pattern recognition read the repetition — subproblems (1)–(3), once per student — and named the running-best shape. Abstraction collapsed the roster to (name, total) pairs. Algorithm design ordered the block into a skeleton. Four approaches, one thread, one answer: Sara, 439 out of 500. That is computational thinking — not a bundle of vocabulary, but a repeatable act of seeing that turns a social sentence into a machine’s plan.',
  },
  {
    kind: 'para',
    text: 'The chapter now hands the discipline on. Seat 1.4 applies it to stories in earnest — films with start and end hours, exam clashes between subjects, a courier’s grid of stops. The modelling decisions there are exactly this seat’s abstractions grown to size: choosing the object, keeping the least view, naming what is thrown away. Seat 1.5 writes the results down in the three expressions — pseudocode, flowcharts, trace tables. And the topper skeleton of this lesson becomes the trace table’s walking example.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Seat 1.4 modelling picks up the pattern census: recognising which shape a story wears is the modelling decision itself.',
      'Seat 1.5 expression picks up the skeleton: the ordered steps of this lesson become pseudocode, a flowchart and a trace table.',
      'Chapter 2 analysis picks up the prices: what each shape must touch becomes the step counts of asymptotics — the counted cost of an algorithm.',
      'Chapter 3 divide-and-conquer picks up the halving preview: binary search is the shelf hunt grown formal.',
      'Chapter 4 sorting picks up the sorted-run walk: the insertion walk of seat 1.2 is its warm-up.',
    ],
  },
  {
    kind: 'para',
    text: 'The exam lens, last. GATE and UGC NET ask the four-approach census as classification questions. Cambridge 9618 and IB DP CS ask candidates to perform the approaches on a scenario — decompose a described system, name the pattern in a repeated process, choose an abstraction for a stated query. The topper roster of this lesson is exam-style in exactly that sense. A small scenario. A decomposition to name. An abstraction to justify. A pattern to recognise. Answer with the census wording, and answer the question that was asked. The question, not the data, decides the abstraction.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'How the marks land',
    text: 'The four-approach definition is worth a direct mark: decomposition — break the problem into smaller subproblems; pattern recognition — spot similarities among subproblems and with solved problems; abstraction — strip detail to keep only what matters; algorithm design — the ordered steps. Scenario marks follow. Given a described repetition, name the pattern. Given a table and a query, choose the abstraction and name what is discarded. Given a lump, propose the decomposition. The topper thread of this lesson answers each shape of question in miniature.',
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
          'Algorithm design is the destination. The ordered steps are what the other three prepare. Decomposition supplies subproblems small enough to step through. Pattern recognition supplies shapes already solved. Abstraction supplies exactly the data the steps read. Seat 1.5 then expresses those steps. Decomposition is the opening move, not the destination — it breaks the problem apart but orders nothing. Pattern recognition feeds the design reusable shapes, but a shape is not a step sequence. Abstraction trims the data — preparation, not procedure. Modelling is not one of the four approaches at all. It is seat 1.4’s craft of applying this census to stories.',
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
          'Decomposition is the breaking of a problem into smaller subproblems. The topper story splits along the student seam into read one student’s five marks, total them, keep a running best, and compare and update. Option A is abstraction — stripping detail is the third approach, operating on the data rather than the problem’s structure. Option C is pattern recognition, the second approach. Option D is algorithm design, the fourth approach and the destination — it consumes decompositions rather than producing them. Option E is not one of the four approaches at all. It is the correctness demand of seat 1.2 — a proof discipline that audits whatever the four approaches produce.',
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
          'The pinned decomposition marks subproblems (1)–(3) — read one student’s five marks, total them, keep a running best — as the block that repeats once per student. And that repetition is the pattern: one block, written once, serving 40 students in turn. Option A inverts the census — the reading and totalling are precisely the repeated work. Option B describes a batch design over the whole roster, a decomposition the story did not choose. Option D denies the repetition, and with it the very thing pattern recognition reads. Option E misreads the seam. The totalling runs per student over five marks, not once per subject. A per-subject split would answer who topped each subject.',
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
          'The topper question reads each name and the total of its five marks. So the right view is the pair list — Meera 438, Arjun 433, Sara 439 — with Sara on top at 439 out of 500. Option A destroys the grouping: a flat sorted list of 15 marks cannot name anyone. The largest single mark (95, Meera’s) does not make Meera the topper. Option B keeps exactly the discarded detail — roll numbers and seating are thrown away because the question never reads them. Option C keeps everything and abstracts nothing — the raw roster with new labels. Option D answers a different question. An average over the 200 marks of the full class is a class-level statistic, and it names nobody.',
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
          'One pass that keeps the largest value seen so far is the running-best pattern — the topper hunt’s shape. It is the same shape seat 1.5’s trace table walks over its seven readings, closing at best = 88 at position 5. Option A is the misread the census warns about. Halving is legal only on ordered structure — seat 1.1’s shelf was sorted — and a raw log offers no half to discard. Option C over-engineers. Sorting the log first would find the largest, but it pays for a full order the question never reads. The sorted-run shape belongs to sorting stories like seat 1.2’s walk. Option D underrates the census: the three shapes cover this story exactly as worn. Option E is careless — a story wears one shape at a time, and recognition is choosing it.',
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
              'Now, pattern recognition: subproblems (1)–(3) are seen to repeat once per student. The repetition is named as the running-best shape.',
              'Check abstraction: the roster collapses to (name, total) pairs. Subject names, roll numbers and seating are thrown away.',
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
              'Check both answers against the raw roster. The totals are the row sums. The third marks are the third column. Sara leads both views — at 439 out of 500, and at 92.',
              'Hence the lesson: what one question throws away is another question’s kept core. The view is chosen, never inherited.',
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
              'Hence the claim fails in both halves. The topper hunt wears the running-best pattern, not halving. And it is a single full pass, not a halving chain, because its data carries no order.',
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
              'Now, check what each route keeps. The rival keeps an ordered list of all 40 pairs. The running-best route keeps one pair — the current best — and lets each fresh total meet it.',
              'Check the question’s needs: it reads exactly one name, so the ordered list carries 39 positions the question never opens.',
              'Hence the running-best abstraction is the leaner keep for this question. The sort pays for a full order of which only the first element is read — a price chapter 4’s census will make exact.',
            ],
            answer:
              'The rival keeps a sorted list of 40 pairs; the question reads one name — the running best is the least view that answers.',
          },
        ],
      },
    ],
  },
]
