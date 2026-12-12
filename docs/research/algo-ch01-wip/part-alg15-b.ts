import type { Block } from '../../../src/data/library/types'

// ── Figure builders ────────────────────────────────────────────────────────

// The trace table census: the engine's six rows drawn as a grid, with the
// two update rows (i = 2 and i = 5) shaded emerald and the closing pair
// best = 88 at position 5.
function alg15TraceTableSvg(): string {
  const rows: Array<[string, string, string, string, boolean]> = [
    ['2', '71', '23', 'True', true],
    ['3', '45', '71', 'False', false],
    ['4', '9', '71', 'False', false],
    ['5', '88', '71', 'True', true],
    ['6', '56', '88', 'False', false],
    ['7', '34', '88', 'False', false],
  ]
  let g = ''
  let y = 100
  for (const r of rows) {
    if (r[4]) {
      g += `<rect x="70" y="${y}" width="500" height="36" fill="#059669" fill-opacity="0.12"/>`
    }
    const flagFill = r[4] ? '#059669' : '#64748b'
    const flagWeight = r[4] ? ' font-weight="600"' : ''
    const cy = y + 23
    g += `<text x="120" y="${cy}" text-anchor="middle" font-size="12.5" fill="#1e293b">${r[0]}</text>`
    g += `<text x="235" y="${cy}" text-anchor="middle" font-size="12.5" fill="#1e293b">${r[1]}</text>`
    g += `<text x="370" y="${cy}" text-anchor="middle" font-size="12.5" fill="#1e293b">${r[2]}</text>`
    g += `<text x="505" y="${cy}" text-anchor="middle" font-size="12.5" fill="${flagFill}"${flagWeight}>${r[3]}</text>`
    y += 36
  }
  let grid = ''
  const ys = [64, 100, 136, 172, 208, 244, 280, 316]
  for (const yy of ys) grid += `<line x1="70" y1="${yy}" x2="570" y2="${yy}" stroke="#94a3b8" stroke-width="1"/>`
  for (const xx of [70, 170, 300, 440, 570]) grid += `<line x1="${xx}" y1="64" x2="${xx}" y2="316" stroke="#94a3b8" stroke-width="1"/>`
  return `<svg viewBox="0 0 640 384" role="img" aria-label="The trace table for the maximum hunt, six rows with the two update rows shaded" font-family="ui-sans-serif, system-ui, sans-serif">
<text x="320" y="32" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">FLOOD-PEAK — trace over [23, 71, 45, 9, 88, 56, 34]</text>
<text x="320" y="52" text-anchor="middle" font-size="12" fill="#64748b">before any row: best = R[1] = 23 at position 1</text>
${g}${grid}
<rect x="70" y="64" width="500" height="36" fill="#e2e8f0" fill-opacity="0.85"/>
<text x="120" y="87" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">i</text>
<text x="235" y="87" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">R[i]</text>
<text x="370" y="87" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">best at the test</text>
<text x="505" y="87" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">update?</text>
<text x="320" y="352" text-anchor="middle" font-size="12.5" fill="#059669">six rows, one per pass — the two shaded updates close the walk at best = 88, position 5</text>
</svg>`
}

// The symbol gallery: the six-symbol flowchart census collected, each symbol
// in its census shape with its name and its one-line job.
function alg15SymbolGallerySvg(): string {
  return `<svg viewBox="0 0 660 440" role="img" aria-label="The six flowchart census symbols with their names and jobs" font-family="ui-sans-serif, system-ui, sans-serif">
<line x1="35" y1="154" x2="625" y2="154" stroke="#94a3b8" stroke-width="1" opacity="0.5"/>
<line x1="35" y1="294" x2="625" y2="294" stroke="#94a3b8" stroke-width="1" opacity="0.5"/>
<line x1="330" y1="24" x2="330" y2="424" stroke="#94a3b8" stroke-width="1" opacity="0.5"/>
<rect x="125" y="38" width="110" height="34" rx="17" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="180" y="59" text-anchor="middle" font-size="12" fill="#1e293b">START / STOP</text>
<text x="180" y="110" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">TERMINAL · rounded rectangle</text>
<text x="180" y="128" text-anchor="middle" font-size="12" fill="#64748b">starts and stops the flow</text>
<rect x="410" y="38" width="140" height="40" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
<text x="480" y="62" text-anchor="middle" font-size="12" fill="#1e293b">best = R[i]</text>
<text x="480" y="110" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">PROCESS · rectangle</text>
<text x="480" y="128" text-anchor="middle" font-size="12" fill="#64748b">assignment and computation</text>
<polygon points="95,178 265,178 245,218 75,218" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/>
<text x="170" y="202" text-anchor="middle" font-size="12" fill="#1e293b">READ / OUTPUT</text>
<text x="180" y="250" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">INPUT / OUTPUT · parallelogram</text>
<text x="180" y="268" text-anchor="middle" font-size="12" fill="#64748b">data crossing the boundary</text>
<polygon points="480,174 565,204 480,234 395,204" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>
<text x="480" y="208" text-anchor="middle" font-size="12" fill="#1e293b">R[i] &gt; best ?</text>
<text x="480" y="250" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">DECISION · diamond</text>
<text x="480" y="268" text-anchor="middle" font-size="12" fill="#64748b">one flow in, two flows out</text>
<line x1="110" y1="318" x2="110" y2="362" stroke="#64748b" stroke-width="2"/>
<polygon points="110,370 106,360 114,360" fill="#64748b"/>
<line x1="150" y1="340" x2="216" y2="340" stroke="#64748b" stroke-width="2"/>
<polygon points="224,340 214,336 214,344" fill="#64748b"/>
<text x="180" y="390" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">FLOW LINES · arrows</text>
<text x="180" y="408" text-anchor="middle" font-size="12" fill="#64748b">carry execution downward or rightward</text>
<circle cx="450" cy="336" r="16" fill="#e2e8f0" stroke="#059669" stroke-width="2"/>
<text x="450" y="341" text-anchor="middle" font-size="13" fill="#1e293b">a</text>
<circle cx="510" cy="336" r="16" fill="#e2e8f0" stroke="#059669" stroke-width="2"/>
<text x="510" y="341" text-anchor="middle" font-size="13" fill="#1e293b">a</text>
<text x="480" y="390" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">CONNECTOR · small circle</text>
<text x="480" y="408" text-anchor="middle" font-size="12" fill="#64748b">continues a broken chart at its twin</text>
</svg>`
}

export const blocks15b: Block[] = [
  {
    kind: 'para',
    text: 'Before the hunt goes under the auditor’s lamp, collect the symbol census into one panel. The gallery below is the mark-scheme list drawn: each of the six symbols in its census shape, with its name and its one-line job. Keep it beside you for the rest of the seat — and, on exam day, reproduce it in the margin before a question can catch you mixing a rectangle with a terminal.',
  },
  {
    kind: 'figure',
    caption: 'The flowchart symbol census collected: the rounded TERMINAL, the PROCESS rectangle, the INPUT/OUTPUT parallelogram, the DECISION diamond — one flow in, two flows out — the FLOW LINES drawn downward and rightward, and the small-circle CONNECTOR that continues a broken chart at its twin.',
    svg: alg15SymbolGallerySvg(),
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Drawing to the mark',
    text: 'Exam questions that ask you to draw a flowchart mark the shapes themselves: a decision drawn as a rectangle loses the mark even if the question inside is right, and a decision with three exit lines loses it too — the census says exactly one flow in and two out. Draw the parallelogram visibly slanted; a slumped rectangle reads as a process. And label the flow lines that leave a diamond, always with the question’s two possible answers — yes and no.',
  },
  { kind: 'heading', text: 'The trace table: the audit that runs on paper' },
  {
    kind: 'para',
    text: 'The trace table is the seat’s engine, and it is almost embarrassingly simple: a table whose header row carries the identifiers, with one row written per iteration of the loop, whose cells carry the variable VALUES at that step. No computer is involved — the table executes the algorithm with a pencil. That is exactly why examiners love it: a completed trace table proves you can EXECUTE a procedure, not merely read one. And it is why engineers love it: the same table, kept beside real code, is the oldest debugging tool in the discipline.',
  },
  {
    kind: 'para',
    text: 'Here is the FLOOD-PEAK trace over the seven readings. The initialisation happens before any row: best = R[1] = 23 at position 1. Then six rows follow, one per pass of the loop, and the engine’s walk is pinned row by row below. Read each row as a moment: i names the pass, R[i] the reading that pass examines, best the champion carried INTO that test, and the flag whether the pass rewrites the champion. The flag column is the table’s heartbeat — it is BOOLEAN by the type census, True exactly when the comparison succeeds.',
  },
  {
    kind: 'table',
    caption: 'The engine’s trace table for FLOOD-PEAK: six rows, one per pass, closing at best = 88 at position 5.',
    head: ['i', 'R[i]', 'best at the test', 'update?'],
    rows: [
      ['2', '71', '23', 'True'],
      ['3', '45', '71', 'False'],
      ['4', '9', '71', 'False'],
      ['5', '88', '71', 'True'],
      ['6', '56', '88', 'False'],
      ['7', '34', '88', 'False'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The trace table drawn as a grid: the header carries the identifiers (i, R[i], best, update); one row per pass of the loop; the best column shows the champion carried into each test, and the two shaded update rows — i = 2 and i = 5 — are the only rows whose comparison succeeds. The walk closes at best = 88 at position 5.',
    svg: alg15TraceTableSvg(),
  },
  {
    kind: 'para',
    text: 'The same six rows come out whichever expression you execute — and that claim deserves a sentence of proof by demonstration. Trace the flowchart instead of the pseudocode: the guard diamond passes you to the comparison diamond six times, the yes branch is taken exactly twice, and the champion changes on exactly those two visits. Trace the English sentence with a finger on the readings: “keep the largest seen so far” makes you write 23, then 71, then hold, hold, then 88, then hold, hold. The notation changed three times; the table never noticed. That indifference is the audit trail’s power, and it is why the closing section can compare the three expressions with one table rather than three.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The table traced, row by row',
    steps: [
      'Take: before any row, the initialisation gives best = R[1] = 23 and bestPos = 1, and the counted loop opens at i = 2.',
      'So, row i = 2 tests R[2] = 71 against best = 23: 71 beats 23, the flag reads True, and the champion is rewritten to 71 at position 2.',
      'Now, rows i = 3 and i = 4 test 45 and 9 against the new champion 71: both fail, both flags read False, and the best column simply repeats 71.',
      'Check: row i = 5 tests R[5] = 88 against 71: 88 beats it, the flag reads True, and the champion becomes 88 at position 5 — the walk’s second and last update.',
      'Hence, rows i = 6 and i = 7 test 56 and 34 against 88, both fail, and the counted loop is exhausted after the pass for i = 7 — the table closes at best = 88 at position 5.',
    ],
    answer: 'best = 88 at position 5 — two updates (i = 2 and i = 5), four holds.',
  },
  {
    kind: 'para',
    text: 'The 9618 census rides the table in a type row — one line of annotation above or below the grid stating each identifier’s data type. The hunt’s type row is short: the reading, the champion, the position and the counter are all INTEGER, and the flag alone is BOOLEAN. The type row is not decoration; it is a promise about what each column may legally contain. When an exercise later asks you to trace a variant, the type row tells you before you write a single cell whether a column holds counts, positions or flags.',
  },
  {
    kind: 'table',
    caption: 'The type row that rides the trace table — four INTEGER columns and one BOOLEAN flag.',
    head: ['identifier', 'R[i]', 'best', 'bestPos', 'i', 'update'],
    rows: [['type', 'INTEGER', 'INTEGER', 'INTEGER', 'INTEGER', 'BOOLEAN']],
  },
  {
    kind: 'para',
    text: 'Now the payoff that makes the trace table more than an exam trick: its rows are the evidence the invariant proofs of seat 1.2 feed on. Consider the invariant of this hunt: at the start of pass i, best is the largest of the readings examined so far — of R[1..i-1] in symbols. The initialisation makes the claim true before the first pass, because a one-reading table is trivially maximal — seat 1.2’s INITIALIZATION step. Every row of the table then checks the MAINTENANCE step: the champion either holds or is rewritten, and either way the claim survives into the next pass with one more reading examined. And the TERMINATION step lands with the pass for i = 7 done, when the champion is the largest of all seven readings. The trace table is a proof audit with the numbers left in — six rows of maintenance checks and a closing pair, best = 88 at position 5.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Four ways a trace table loses marks',
    text: 'One: heading the columns with values instead of identifiers — the header must carry names. Two: mixing moments — our table records the champion carried into the test, and a table that sometimes records the value after the update cannot be audited, so pick the moment the header names and stay there. Three: skipping the hold rows — the four False rows are not padding, they are the audit’s point. Four: forgetting the initialisation that precedes the rows. And a fifth discipline rides along: the type row annotates the grid; leave it off and a later reader cannot tell a position from a flag.',
  },
  {
    kind: 'para',
    text: 'A quick self-check belongs in your routine. Count the True rows and ask whether each one actually rewrote the champion; count the False rows and ask whether the champion really held. Then close the loop on the evidence: the final champion must have arrived on the last True row, and its position must match the bestPos you report — here 88 entered at i = 5, and nothing after it beat 88, so the close is consistent. A table that closes inconsistently — a final champion no row explains — is telling you the walk was copied rather than executed, and examiners set exactly that trap.',
  },
  {
    kind: 'para',
    text: 'It is worth saying who keeps trace tables outside the exam hall. The code reviewer walks a changed loop through a handful of rows before approving it. The debugging engineer builds one the moment a loop misbehaves — the row where the flag reads the wrong way is usually the row that names the bug. And the algorithms student, which is you, uses the table to see the invariant move: each row is the induction step of seat 1.2 wearing numbers. The table is the cheapest execution environment in computer science — pencil-priced — and the only one whose every intermediate state you can see at once.',
  },
]
