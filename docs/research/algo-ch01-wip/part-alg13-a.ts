import type { Block } from '../../../src/data/library/types'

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
  { kind: 'heading', text: 'Before the algorithm: making a problem computable' },

  {
    kind: 'para',
    text: 'Seat 1.1 opened this book with a census definition: an algorithm is any well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values, as output — a sequence of computational steps that transforms the input into the output. The definition is honest, but it hides a quiet assumption: that the problem has already been phrased in the machine’s terms, with input, output and the relationship between them made precise. Real problems do not arrive that way. They arrive as stories — a teacher wanting a topper named, a librarian wanting a title found, an office wanting a mark sheet put in order — and no story, as told, is computable.',
  },
  {
    kind: 'para',
    text: 'This seat owns the discipline that stands between the story and the algorithm. Before a single step can be designed, let alone proved correct in the style of seat 1.2, the story must be made computable: material, goal and success condition all explicit. The exam boards name the discipline directly — Cambridge International 9618 and the IB Diploma Programme both list the same four approaches at the head of their computational-thinking strands, and the GATE and UGC NET lines ask the same census under the same banner. The four approaches are not decoration around the real work; they are the first mark of the chapter, and this lesson is their home.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Computational thinking — the four-approach census',
    text: 'Computational thinking is the discipline of formulating a problem and its solution so that both can be carried out by a machine. Its census, as the syllabi list it: DECOMPOSITION — break the problem into smaller subproblems; PATTERN RECOGNITION — spot similarities among the subproblems and with problems already solved; ABSTRACTION — strip detail to keep only what matters; ALGORITHM DESIGN — the ordered steps that solve it. The fourth approach is the destination of the other three — what the first three prepare, and what seat 1.5 will express.',
  },
  {
    kind: 'para',
    text: 'A piece of seat 1.1’s census will anchor everything that follows. A computational problem states the desired input–output relationship in general terms; an instance is one concrete input satisfying the constraints. “Name the class topper among 40 students, each scored in 5 subjects” is our problem — it holds for any class of that shape — while a particular roster of particular marks is an instance. The four approaches run on the problem; they are audited on instances, and the worked roster of this lesson is an instance small enough to total by hand.',
  },
  {
    kind: 'para',
    text: 'The chapter has already performed this discipline twice without naming it. Seat 1.1’s shelf hunt began as a story — find this call number on the shelf — and became computable only when the shelf was seen as a sorted row of 16 titles, a structure that can legally be cut in half. Seat 1.2’s sort walk began as an instruction — arrange these marks in order — and became computable when it was seen as an array walked key by key, each key inserted into the sorted run beside it. In both cases the story did not change; what changed was the seeing. This lesson makes that seeing explicit, so that it can be done on purpose rather than by accident.',
  },
  {
    kind: 'para',
    text: 'Two witnesses carry the seat, both our own. The first is a decomposition witness: the topper story will be broken into four subproblems, and the repetition inside that decomposition will turn out to be the very pattern the machine exploits. The second is an abstraction witness: a worked roster of three students — Meera, Arjun and Sara, each carrying five subject marks — will collapse to a list of (name, total) pairs, and what the collapse throws away will matter as much as what it keeps. The lesson then closes the movement with a census of the chapter’s three recurring shapes, the recognition craft that seat 1.4 inherits.',
  },
  {
    kind: 'para',
    text: 'What does it mean to see a problem the machine’s way? Three commitments mark the difference. The material must be named: a roster is not the mood of a classroom but a list of rows, each row a name and five numbers. The success condition must be exact: “the topper” must become “the student whose total of five marks is largest”. And the work must be sized: 40 students at 5 subjects each is 200 marks to read, and a design that rereads the roster for every comparison pays for the rereading. Computational thinking is the translation discipline between the story’s register and the machine’s.',
  },

  { kind: 'heading', text: 'The four approaches' },

  {
    kind: 'para',
    text: 'Decomposition breaks a problem into smaller subproblems, each small enough to solve on its own and to check on its own. The point is not administrative tidiness; it is tractability. A lump of a problem cannot be stepped through, because no single step can address the whole lump at once — and it cannot be checked, because a failure anywhere in the lump hides everywhere else. The topper story is exactly such a lump: 40 students, 5 subjects each, 200 marks in total, one name wanted. Decomposed, it becomes four subproblems so small that each fits in a sentence — read one student’s five marks, total them, keep a running best, compare and update. The next section walks this decomposition in full.',
  },
  {
    kind: 'para',
    text: 'Pattern recognition spots similarities — and it looks in two directions. Inward, it reads your own decomposition: if subproblems repeat, the repetition itself is a discovery, because a solution written once can serve every repeat. The topper decomposition repeats its first three subproblems once per student, and that repetition is the pattern. Outward, it reads the world’s back catalogue: a shape met in a solved problem can be worn again by a fresh story. Seat 1.1’s halving hunt — 16 titles cut to 8, 4, 2 and 1 in at most 5 looks — is a shape; seat 1.4’s stories will be recognised, in part, by asking which of the chapter’s three shapes each one wears. Recognition, in both directions, is reuse.',
  },
  {
    kind: 'para',
    text: 'Abstraction strips detail to keep only what matters — and “what matters” is decided by the question, not by the data. The roster of a class carries a great deal: names, roll numbers, seating positions, five subject marks per student, subject names on every column. The topper question reads exactly two things: each name, and the total of that student’s five marks. Everything else is cargo. Abstraction keeps the (name, total) pair and throws the rest away — and a later section will insist that the thrown-away list be named aloud, because what you discard is as much a design decision as what you keep. An abstraction that cannot state what it discarded is not an abstraction; it is a guess.',
  },
  {
    kind: 'para',
    text: 'Algorithm design is the fourth approach and the destination of the other three: the ordered steps that solve the problem. Decomposition has made the pieces solvable; pattern recognition has made the repetition visible; abstraction has trimmed the data to exactly what the steps read. What remains is to order the work — this step, then this step, then this step — until the answer falls out. The expression of those ordered steps is seat 1.5’s whole concern: pseudocode under working conventions, flowcharts for the eye, trace tables for the audit. This lesson will write only skeletons, and it will say so each time, because a skeleton is all the fourth approach demands before expression takes over.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Computational thinking',
        def: 'The discipline of formulating a problem and its solution so that both can be carried out by a machine; its census is the four approaches — decompose, recognise patterns, abstract, design the steps.',
      },
      {
        term: 'Decomposition',
        def: 'Break the problem into smaller subproblems, each small enough to solve on its own and to check on its own; the topper story splits along the student seam into four such pieces.',
      },
      {
        term: 'Pattern recognition',
        def: 'Spot similarities among the subproblems of one decomposition — repetition — and between a new problem and problems already solved — reuse.',
      },
      {
        term: 'Abstraction',
        def: 'Strip detail to keep only what the question needs; the kept core is chosen relative to the question, and the discarded list must be nameable.',
      },
      {
        term: 'Algorithm design',
        def: 'The ordered steps that solve the problem — the destination of the other three approaches, carried onward by seat 1.5’s expression layer.',
      },
    ],
  },
  {
    kind: 'figure',
    caption:
      'The four approaches as one pipeline on the topper thread. The story — name the class topper among 40 students, each scored in 5 subjects — decomposes into four subproblems; the first three are recognised as the block repeating once per student; the roster abstracts to (name, total) pairs, previewing the totals 438, 433 and 439 of Illustration 2; and the ordered steps close the movement as its destination.',
    svg: alg13FourApproachesSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure left to right, but not as a one-way street. The panels show the census order — decompose, recognise, abstract, design — yet real work iterates: a coarse abstraction forces a re-decomposition, and a failed match forces a second look at the seam. What the pipeline guarantees is a direction of travel: every approach feeds the last one, and nothing is designed before it is prepared. The same topper thread runs through all four panels — the subproblems, the repeated block, the pair list, the ordered steps — and through the rest of the lesson: the grid of the next section, the funnel after it, and the pattern census that closes.',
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
    text: 'Cambridge 9618 and IB DP CS ask candidates to name the four approaches of computational thinking and to identify which approach a described step performs; GATE and UGC NET ask the same classification as a one-line answer. Learn the census wording itself — decomposition breaks the problem into smaller subproblems; pattern recognition spots similarities among subproblems and with solved problems; abstraction strips detail to keep only what matters; algorithm design is the ordered steps — because the mark schemes reward exactly these distinctions.',
  },
  {
    kind: 'para',
    text: 'One honesty note before the witnesses. The four approaches are a discipline, not a ritual. A two-line problem takes all four in a single breath; a system that takes a team a year runs the loop many times, at many scales, with abstraction layers stacking between subsystems. The census is constant; the ceremony scales with the problem. The witnesses in this lesson sit deliberately at the small end, where every move can be checked by hand — and where the exam lines live too.',
  },
]
