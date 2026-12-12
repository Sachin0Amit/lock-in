import type { Block } from '../../../src/data/library/types'

// ── Figure builder ─────────────────────────────────────────────────────────
// The three expressions compared: the English sentence, the five pseudocode
// lines and the flowchart symbols in aligned rows — each pseudocode line
// beside the symbol that executes it, all audited by the same trace rows.
function alg15ThreeExpressionsSvg(): string {
  return `<svg viewBox="0 0 680 470" role="img" aria-label="The same maximum-finding algorithm expressed in English, pseudocode and flowchart symbols, in aligned rows" font-family="ui-sans-serif, system-ui, sans-serif">
<rect x="12" y="14" width="656" height="30" fill="#e2e8f0"/>
<text x="120" y="34" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">ENGLISH</text>
<text x="330" y="34" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">PSEUDOCODE</text>
<text x="550" y="34" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">FLOWCHART</text>
<line x1="228" y1="14" x2="228" y2="440" stroke="#94a3b8" stroke-width="1" opacity="0.5"/>
<line x1="432" y1="14" x2="432" y2="440" stroke="#94a3b8" stroke-width="1" opacity="0.5"/>
<line x1="12" y1="110" x2="668" y2="110" stroke="#94a3b8" stroke-width="1" opacity="0.5"/>
<line x1="12" y1="176" x2="668" y2="176" stroke="#94a3b8" stroke-width="1" opacity="0.5"/>
<line x1="12" y1="242" x2="668" y2="242" stroke="#94a3b8" stroke-width="1" opacity="0.5"/>
<line x1="12" y1="308" x2="668" y2="308" stroke="#94a3b8" stroke-width="1" opacity="0.5"/>
<line x1="12" y1="374" x2="668" y2="374" stroke="#94a3b8" stroke-width="1" opacity="0.5"/>
<text x="120" y="72" text-anchor="middle" font-size="12" fill="#64748b">before the loop: the first</text>
<text x="120" y="88" text-anchor="middle" font-size="12" fill="#64748b">reading is the champion</text>
<text x="246" y="81" font-size="12" fill="#64748b">best = R[1] · bestPos = 1</text>
<rect x="485" y="60" width="130" height="34" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
<text x="550" y="81" text-anchor="middle" font-size="12" fill="#64748b">best = R[1]</text>
<text x="120" y="138" text-anchor="middle" font-size="12" fill="#1e293b">look at every later</text>
<text x="120" y="154" text-anchor="middle" font-size="12" fill="#1e293b">reading, one at a time</text>
<text x="246" y="147" font-size="12" fill="#94a3b8">1</text>
<text x="268" y="147" font-size="12" fill="#1e293b">for i = 2 to R.length</text>
<polygon points="550,112 660,143 550,174 440,143" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>
<text x="550" y="147" text-anchor="middle" font-size="12" fill="#1e293b">i ≤ 7 ?</text>
<text x="120" y="204" text-anchor="middle" font-size="12" fill="#1e293b">ask: does this reading</text>
<text x="120" y="220" text-anchor="middle" font-size="12" fill="#1e293b">beat the champion?</text>
<text x="246" y="213" font-size="12" fill="#94a3b8">2</text>
<text x="268" y="213" font-size="12" fill="#1e293b">if R[i] &gt; best</text>
<polygon points="550,178 650,209 550,240 450,209" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>
<text x="550" y="213" text-anchor="middle" font-size="12" fill="#1e293b">R[i] &gt; best ?</text>
<text x="120" y="279" text-anchor="middle" font-size="12" fill="#1e293b">if so, crown it</text>
<text x="246" y="279" font-size="12" fill="#94a3b8">3</text>
<text x="268" y="279" font-size="12" fill="#1e293b">best = R[i]</text>
<rect x="485" y="258" width="130" height="34" fill="#e2e8f0" stroke="#059669" stroke-width="2"/>
<text x="550" y="279" text-anchor="middle" font-size="12" fill="#1e293b">best = R[i]</text>
<text x="120" y="345" text-anchor="middle" font-size="12" fill="#1e293b">and remember where it stood</text>
<text x="246" y="345" font-size="12" fill="#94a3b8">4</text>
<text x="268" y="345" font-size="12" fill="#1e293b">bestPos = i</text>
<rect x="485" y="324" width="130" height="34" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
<text x="550" y="345" text-anchor="middle" font-size="12" fill="#1e293b">bestPos = i</text>
<text x="120" y="402" text-anchor="middle" font-size="12" fill="#1e293b">at the end, report the</text>
<text x="120" y="418" text-anchor="middle" font-size="12" fill="#1e293b">champion and its position</text>
<text x="246" y="411" font-size="12" fill="#94a3b8">5</text>
<text x="268" y="411" font-size="12" fill="#1e293b">return (best, bestPos)</text>
<polygon points="475,390 625,390 605,424 455,424" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/>
<text x="550" y="411" text-anchor="middle" font-size="12" fill="#1e293b">OUTPUT best</text>
<text x="340" y="462" text-anchor="middle" font-size="12" fill="#64748b">all three audited by the same six trace rows — closing at best = 88, position 5</text>
</svg>`
}

export const blocks15c: Block[] = [
  { kind: 'heading', text: 'Three expressions, one audit trail' },
  {
    kind: 'para',
    text: 'Line the three expressions of the one hunt up side by side. In English: keep the largest reading seen so far, and remember where it stood — a sentence any manager can check in one read. In pseudocode: the five-line loop — the header for i = 2 to R.length, the comparison if R[i] > best, the two updates best = R[i] and bestPos = i, and the return (best, bestPos). As a flowchart: the census symbols of the last section — terminals, a read, processes, two diamonds, a loop-back lane. Three notations, one computation: whatever the notation, the engine’s trace rows come out identical.',
  },
  {
    kind: 'para',
    text: 'The three notations divide the labour honestly. English is the design language: it argues why the procedure works — the running-best pattern that seat 1.3 first met as the topper hunt wears its shape openly — but it leaves bounds implicit and cannot be executed mechanically. Pseudocode is the working language: every bound explicit, every test written, no machine detail — this book states every algorithm from here forward in the conventions you met above, and chapter 2 will price these very lines step by step. The flowchart is the eye’s language: control flow leaps out — the loop, the branch — which is why small procedures and exam questions love it, and why big algorithms abandon it: a hundred-diamond chart is a wall, not a page.',
  },
  {
    kind: 'para',
    text: 'And the trace table audits all three, because the audit never reads the notation — it executes the procedure. Run the six rows against the English sentence: "keep the largest seen so far" updates exactly on rows i = 2 and i = 5. Run them against the pseudocode: the if fires exactly twice. Run them against the flowchart: the comparison diamond’s yes branch is taken exactly twice. One table, three audits — and the same rows then feed the invariant proof of seat 1.2. That is the expression layer’s whole discipline: write precisely in whichever notation the audience reads, and audit always in the table.',
  },
  {
    kind: 'para',
    text: 'Which notation for which reader? The GATE candidate is handed fragments and must read them cold — so the conventions census, the inclusive bound and the short-circuit rule are the reading kit. The 9618 and IB candidate must produce, not just read — identifiers, arrow assignment, the type row and the drawn census are the writing kit. The working programmer lives in pseudocode at the whiteboard and in trace tables at the desk, and reaches for a flowchart when a colleague needs to SEE the loop rather than be told about it. None of these readers is wrong; the notation is chosen for the audience, and the audit is chosen for the truth.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The three expressions compared',
    steps: [
      'Take: the English expression is one sentence — keep the largest reading seen so far, and remember where it stood — with the start and the end left implicit.',
      'So, the pseudocode expression is the five-line loop: for i = 2 to R.length, if R[i] > best, best = R[i], bestPos = i, return (best, bestPos) — the bounds now pinned, the updates now explicit.',
      'Now, the flowchart expression is the symbol walk: the guard diamond i ≤ 7, the comparison diamond R[i] > best, the update process, the loop-back lane — the same control flow drawn for the eye.',
      'Check: audit all three with the engine’s rows — (2, 71, 23, True), (3, 45, 71, False), (4, 9, 71, False), (5, 88, 71, True), (6, 56, 88, False), (7, 34, 88, False) — the comparison succeeds exactly on rows i = 2 and i = 5.',
      'Hence: whichever expression a reader is given, the audit is the same six rows closing at best = 88 at position 5 — the notation changes, the computation does not.',
    ],
    answer: 'one algorithm, three expressions, one audit trail closing at best = 88 at position 5.',
    figures: [
      {
        caption: 'The correspondence panel: the English sentence, the five pseudocode lines and the flowchart symbols in aligned rows — each pseudocode line sits beside the symbol that executes it, and one shared trace audit closes at best = 88, position 5.',
        svg: alg15ThreeExpressionsSvg(),
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The bridge this seat builds',
    text: 'Backwards, the trace table hands seat 1.2 its evidence: initialisation, maintenance, termination, one row at a time. Forwards, the pseudocode conventions are the language of the rest of the book — chapter 2 prices these very lines, chapter 3’s divide-and-conquer will be written in them, chapter 4’s sorting census and chapter 8’s greedy rules likewise. The GATE line: read a fragment, state what it computes, count its passes. The 9618 and IB line: write the census, draw the census, trace the table. Every one of those is a direct answer rehearsed in this seat.',
  },
  {
    kind: 'list',
    items: [
      'the pseudocode conventions — indentation, the inclusive for, while and repeat–until, multiple assignment, locality, A[i] and A.length, pass by value, return, the unchecked index, short-circuit AND and OR',
      'the 9618 census — identifiers, the assignment arrow, constants, variables, the five data types, the three control structures',
      'the flowchart census — terminal, process, input/output, decision, flow lines, connector',
      'the trace table — identifiers in the header, one row per pass, values at the step, the type row riding along',
      'the three expressions — English to design, pseudocode to specify, flowchart to show the eye — and one audit trail for all three',
    ],
  },
  {
    kind: 'para',
    text: 'The seat closes where the chapter began: an algorithm is a procedure precise enough to be executed without guessing, and the expression layer is where that precision is manufactured. Seat 1.1 asked what an algorithm is, seat 1.2 how to prove one correct, seats 1.3 and 1.4 how to think about and model one — and this seat wrote the answer down. The chapter review collects the whole toolkit, and the trace table you can now build by hand is the instrument every later proof quietly leans on: pencil-priced, notation-blind, and honest all the way down.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'In this book’s pseudocode conventions, the header for i = 2 to R.length with R.length = 7 executes the body for which values of i?',
        options: [
          'i = 2, 3, 4, 5, 6 — the upper bound excluded',
          'i = 1, 2, 3, 4, 5, 6, 7 — every reading, including the first',
          'i = 2, 3, 4, 5, 6, 7 — both bounds inclusive',
          'i = 2, 3, 4, 5, 6, 7, 8 — one past the bound',
          'i = 7, 6, 5, 4, 3, 2 — the reverse order',
        ],
        answer: 2,
        explain: 'The convention counts both bounds: for i = 2 to R.length with R.length = 7 runs the body for i = 2, 3, 4, 5, 6 and 7 — six passes, exactly the six rows of the engine’s trace table. Option 0 stops one short: it would never examine the seventh reading, 34, and a peak hiding on the last day would be missed. Option 1 starts too early: the initialisation has already crowned R[1] = 23, so the comparison loop begins at i = 2. Option 3 runs one past the end: R[8] does not exist, and with the index unchecked the error belongs to the caller — the honesty convention of the census. Option 4 quotes the downto direction, which is a real convention, but the keyword to counts upward.',
      },
      {
        q: 'In Cambridge 9618 pseudocode, which line assigns the reading to the champion?',
        options: [
          'best = R[i]',
          'R[i] ← best',
          'update ← TRUE',
          'best ← R[i] > best',
          'best ← R[i]',
        ],
        answer: 4,
        explain: '9618 assignment is the left arrow (or the := pair), so the last option loads the reading into the champion. The first option uses the equals sign, which the 9618 census reserves for comparison — in that dialect the line tests rather than loads. The second points the arrow backwards: it would overwrite the reading with the old champion and destroy the data. The third assigns to the update flag, recording that something happened while leaving best untouched. The fourth would load the TRUE or FALSE result of the comparison into an INTEGER variable — the type row forbids the mixture.',
      },
      {
        q: 'The engine’s trace table row for i = 5 is (5, 88, 71, ?). What does the flag column read, and why?',
        options: [
          'False, because the champion 71 already beats 88',
          'True, because the flag is true on every row that reads a new value',
          'False, because the flag only fires on the first update of the walk',
          'True, because 88 > 71 rewrites the champion and its position',
          'it cannot be known without also tracing bestPos',
        ],
        answer: 3,
        explain: 'The row’s test is R[5] = 88 against the champion carried into the pass, 71. Since 88 beats 71, the flag reads True and the champion is rewritten to 88 at position 5 — one of exactly two True rows in the walk, alongside i = 2. The first option reverses the comparison. The second invents an every-new-reading rule: rows i = 3, 4, 6 and 7 also read new values, but their comparisons fail, so their flags read False. The third invents a first-update-only rule — the walk updates twice. The fifth asks for bestPos, but the flag depends only on the comparison, and bestPos merely records where the new champion stood.',
      },
      {
        q: 'Which flowchart symbol has exactly one flow in and two flows out?',
        options: [
          'the decision diamond',
          'the terminal',
          'the process rectangle',
          'the input/output parallelogram',
          'the connector',
        ],
        answer: 0,
        explain: 'The decision diamond is the census’s only branching symbol: one flow enters, the question written inside is asked, and the two labelled exits — yes and no — carry the two possible answers away. The terminal starts and stops the flow: one line in or out, never two. The process rectangle is straight-line work — one flow in, one flow out. The parallelogram reads or writes data without branching. The connector is a small circle that re-joins a broken flow at its matching twin; it pairs, it does not branch.',
      },
      {
        q: 'The type row that rides the trace table annotates every identifier. Which entry is BOOLEAN?',
        options: [
          'best',
          'i',
          'the update flag',
          'the reading R[i]',
          'bestPos',
        ],
        answer: 2,
        explain: 'The flag column records exactly one of TRUE and FALSE — True on the two update rows i = 2 and i = 5, False on the other four — and that two-valued behaviour is the BOOLEAN type’s whole census. The reading R[i], the champion best, the position bestPos and the counter i are all whole numbers — 23 through 88, and position 5 at the close — so the type row marks every one of them INTEGER.',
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
            q: 'State the six-symbol flowchart census — each symbol’s shape and its job — as a mark scheme would expect it.',
            solution: [
              'Take: the TERMINAL is the rounded rectangle, and it starts and stops the flow — START and STOP live in it.',
              'So, the PROCESS is the plain rectangle, and it carries assignment and computation — best = R[i] lives here.',
              'Now, INPUT/OUTPUT is the parallelogram — data crossing the procedure’s boundary, like READ R and OUTPUT best.',
              'Check: the DECISION is the diamond, one flow in and two out, with the question written inside — R[i] > best? is a decision.',
              'Hence: FLOW LINES are the arrows, drawn downward or rightward, and the CONNECTOR is the small circle that continues a broken chart at its twin — the six-symbol census complete.',
            ],
            answer: 'terminal (rounded rectangle), process (rectangle), input/output (parallelogram), decision (diamond), flow lines (arrows), connector (small circle).',
          },
          {
            q: 'Give the 9618 data type of each identifier in the hunt’s type row — R[i], best, bestPos, i and the update flag — with one value from the walk as evidence.',
            solution: [
              'Take: the readings are whole numbers — 23, 71, 45, 9, 88, 56, 34 — so R[i] is INTEGER.',
              'So, the champion is one of those readings — best = 88 by the close of the walk — INTEGER again.',
              'Now, bestPos is a position in the list — 5 at the close — and i counts the passes, so both are INTEGER too.',
              'Check: the flag is different in kind — it reads True exactly on the two update rows, i = 2 and i = 5, and False on the other four.',
              'Hence: the type row reads INTEGER for R[i], best, bestPos and i, and BOOLEAN for the update flag.',
            ],
            answer: 'INTEGER, INTEGER, INTEGER, INTEGER, BOOLEAN — with best = 88, bestPos = 5 and the flag True at i = 2 and i = 5.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Rewrite the hunt in 9618 style: self-documenting identifiers, arrow assignment, and the census’s counted loop form — keeping the same six passes.',
            solution: [
              'Take: 9618 assignment takes the arrow, so the initialisation becomes best ← R[1] and bestPos ← 1.',
              'So, the counted loop is the census’s for–to–next form: for i ← 2 to 7 … next i, with both bounds inclusive as before.',
              'Now, the selection is IF–THEN: if R[i] > best then best ← R[i] and bestPos ← i — no update line is needed when the test fails.',
              'Check: the passes are unchanged — i runs 2, 3, 4, 5, 6, 7, six passes over the same seven readings.',
              'Hence: the dialect changed, the computation did not — the run still closes at best = 88 at position 5.',
            ],
            answer: 'best ← R[1]; bestPos ← 1; for i ← 2 to 7: if R[i] > best then best ← R[i]; bestPos ← i; next i — six passes, closing at best = 88 at position 5.',
          },
          {
            q: 'The summation variant: replace the comparison and the update with total ← total + R[i], with total initialised from the first reading. Trace the run over the same seven readings and give the closing total.',
            solution: [
              'Take: the initialisation gives total = R[1] = 23 before any pass, and the loop opens at i = 2.',
              'So, pass i = 2 adds the reading 71: total = 23 + 71 = 94.',
              'Now, the middle passes climb: i = 3 gives 94 + 45 = 139, i = 4 gives 139 + 9 = 148, i = 5 gives 148 + 88 = 236.',
              'Check: the last two passes close the walk — i = 6 gives 236 + 56 = 292 and i = 7 gives 292 + 34 = 326 — every reading added exactly once.',
              'Hence: the variant closes at total = 326 — the same six rows, but now every row updates, so a flag column would read True all the way down.',
            ],
            answer: 'total = 326, after the running totals 23, 94, 139, 148, 236 and 292.',
            figures: [
              {
                caption: 'The summation variant’s trace grid: the running total after each of the six passes — 23 before the loop, then 94, 139, 148, 236, 292, closing at 326 — every row an update row.',
                svg: `<svg viewBox="0 0 560 344" role="img" aria-label="Trace grid of the summation variant with running totals 94, 139, 148, 236, 292 and 326" font-family="ui-sans-serif, system-ui, sans-serif">
<text x="280" y="30" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">the summation variant — one row per pass</text>
<text x="280" y="50" text-anchor="middle" font-size="12" fill="#64748b">before the loop: total = R[1] = 23</text>
<rect x="90" y="252" width="380" height="32" fill="#059669" fill-opacity="0.12"/>
<line x1="90" y1="60" x2="470" y2="60" stroke="#94a3b8" stroke-width="1"/>
<line x1="90" y1="92" x2="470" y2="92" stroke="#94a3b8" stroke-width="1"/>
<line x1="90" y1="124" x2="470" y2="124" stroke="#94a3b8" stroke-width="1"/>
<line x1="90" y1="156" x2="470" y2="156" stroke="#94a3b8" stroke-width="1"/>
<line x1="90" y1="188" x2="470" y2="188" stroke="#94a3b8" stroke-width="1"/>
<line x1="90" y1="220" x2="470" y2="220" stroke="#94a3b8" stroke-width="1"/>
<line x1="90" y1="284" x2="470" y2="284" stroke="#94a3b8" stroke-width="1"/>
<line x1="90" y1="60" x2="90" y2="284" stroke="#94a3b8" stroke-width="1"/>
<line x1="160" y1="60" x2="160" y2="284" stroke="#94a3b8" stroke-width="1"/>
<line x1="290" y1="60" x2="290" y2="284" stroke="#94a3b8" stroke-width="1"/>
<line x1="470" y1="60" x2="470" y2="284" stroke="#94a3b8" stroke-width="1"/>
<rect x="90" y="60" width="380" height="32" fill="#e2e8f0" fill-opacity="0.85"/>
<text x="125" y="81" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">i</text>
<text x="225" y="81" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">R[i]</text>
<text x="380" y="81" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">total after the pass</text>
<text x="125" y="112" text-anchor="middle" font-size="12.5" fill="#1e293b">2</text>
<text x="225" y="112" text-anchor="middle" font-size="12.5" fill="#1e293b">71</text>
<text x="380" y="112" text-anchor="middle" font-size="12.5" fill="#1e293b">94</text>
<text x="125" y="144" text-anchor="middle" font-size="12.5" fill="#1e293b">3</text>
<text x="225" y="144" text-anchor="middle" font-size="12.5" fill="#1e293b">45</text>
<text x="380" y="144" text-anchor="middle" font-size="12.5" fill="#1e293b">139</text>
<text x="125" y="176" text-anchor="middle" font-size="12.5" fill="#1e293b">4</text>
<text x="225" y="176" text-anchor="middle" font-size="12.5" fill="#1e293b">9</text>
<text x="380" y="176" text-anchor="middle" font-size="12.5" fill="#1e293b">148</text>
<text x="125" y="208" text-anchor="middle" font-size="12.5" fill="#1e293b">5</text>
<text x="225" y="208" text-anchor="middle" font-size="12.5" fill="#1e293b">88</text>
<text x="380" y="208" text-anchor="middle" font-size="12.5" fill="#1e293b">236</text>
<text x="125" y="240" text-anchor="middle" font-size="12.5" fill="#1e293b">6</text>
<text x="225" y="240" text-anchor="middle" font-size="12.5" fill="#1e293b">56</text>
<text x="380" y="240" text-anchor="middle" font-size="12.5" fill="#1e293b">292</text>
<text x="125" y="272" text-anchor="middle" font-size="12.5" fill="#1e293b">7</text>
<text x="225" y="272" text-anchor="middle" font-size="12.5" fill="#1e293b">34</text>
<text x="380" y="272" text-anchor="middle" font-size="12.5" font-weight="600" fill="#059669">326</text>
<text x="280" y="320" text-anchor="middle" font-size="12.5" fill="#059669">every row updates — the walk closes at total = 326</text>
</svg>`,
              },
            ],
          },
          {
            q: 'The minimum variant: flip the comparison to R[i] < best. Give the trace table’s rows for i = 2 through 7 and the closing (best, bestPos).',
            solution: [
              'Take: the initialisation is unchanged — best = 23 at position 1 — and only the test flips to less-than.',
              'So, row i = 2 tests 71 against 23 and row i = 3 tests 45 against 23: both fail, both flags read False, and the champion holds.',
              'Now, row i = 4 tests 9 against 23: 9 is smaller, the flag reads True, and the champion becomes 9 at position 4 — this walk’s single update.',
              'Check: rows i = 5, 6 and 7 test 88, 56 and 34 against the new champion 9: all fail, all flags False.',
              'Hence: the mirror walk closes at best = 9 at position 4 — one update where the maximum hunt had two.',
            ],
            answer: 'rows (2, 71, 23, False), (3, 45, 23, False), (4, 9, 23, True), (5, 88, 9, False), (6, 56, 9, False), (7, 34, 9, False) — closing at best = 9 at position 4.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Rewrite the hunt’s loop with repeat–until, the test written after the body. What does the trace table say about the two versions, and why must the test be phrased as an exit condition?',
            solution: [
              'Take: the counted header becomes an explicit counter — i = 2 before the loop, i = i + 1 inside the body — because repeat–until has no counter of its own.',
              'So, the body runs first: comparison, update if beaten, increment; only then is the test asked — until i > 7.',
              'Now, the exit fires after the pass for i = 7, when i = 8 and 8 > 7 holds — exactly where the counted loop exhausted itself.',
              'Check: the trace rows are identical — (2, 71, 23, True), (3, 45, 71, False), (4, 9, 71, False), (5, 88, 71, True), (6, 56, 88, False), (7, 34, 88, False) — because the same body executed the same six times.',
              'Hence: one audit trail serves both notations, and the test must be an exit condition because repeat–until leaves when the test turns true — the opposite sense of the while guard i ≤ 7.',
            ],
            answer: 'repeat the body (if R[i] > best then update; i = i + 1) until i > 7 — the same six rows, closing at best = 88 at position 5.',
            figures: [
              {
                caption: 'The repeat–until shape: the body processes run first and the exit diamond i > 7 sits below them, with the no lane looping back up — a post-test loop, the opposite sense of the while guard.',
                svg: `<svg viewBox="0 0 460 352" role="img" aria-label="Mini flowchart of a repeat-until loop with the test diamond after the body and a loop-back lane" font-family="ui-sans-serif, system-ui, sans-serif">
<defs><marker id="a15ruArrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b"/></marker></defs>
<text x="230" y="26" text-anchor="middle" font-size="12" fill="#64748b">enter with best = R[1], bestPos = 1, i = 2</text>
<line x1="230" y1="32" x2="230" y2="50" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15ruArrow)"/>
<rect x="120" y="52" width="220" height="48" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
<text x="230" y="72" text-anchor="middle" font-size="12" fill="#1e293b">if R[i] &gt; best</text>
<text x="230" y="90" text-anchor="middle" font-size="12" fill="#1e293b">update best and bestPos</text>
<line x1="230" y1="100" x2="230" y2="114" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15ruArrow)"/>
<rect x="145" y="116" width="170" height="36" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
<text x="230" y="138" text-anchor="middle" font-size="12" fill="#1e293b">i = i + 1</text>
<line x1="230" y1="152" x2="230" y2="166" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15ruArrow)"/>
<polygon points="230,168 316,214 230,260 144,214" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>
<text x="230" y="218" text-anchor="middle" font-size="12" fill="#1e293b">i &gt; 7 ?</text>
<text x="330" y="204" text-anchor="middle" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">yes: exit</text>
<polyline points="316,214 400,214 400,296" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15ruArrow)"/>
<polyline points="230,260 230,282 70,282 70,76 118,76" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15ruArrow)"/>
<text x="150" y="302" text-anchor="middle" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">no — run the body again</text>
<text x="230" y="338" text-anchor="middle" font-size="12" fill="#64748b">repeat–until: the test sits after the body</text>
</svg>`,
              },
            ],
          },
          {
            q: 'The conventions say AND is short-circuiting and the index is not checked. For the guard i ≤ R.length AND R[i] > best with R.length = 7, explain what happens at i = 8 — and what would change if the conjuncts were swapped.',
            solution: [
              'Take: at i = 8 the first conjunct reads 8 ≤ 7, which is false — and a false first conjunct already decides an AND.',
              'So, the short-circuit rule skips the second conjunct entirely: R[8] is never examined, and no out-of-range access happens.',
              'Now, had the conjuncts been swapped, R[i] > best would be asked first — an access to R[8], one past the seven readings.',
              'Check: the conventions are honest about this — the index is not checked against the bound, and the caller owns the error the swapped guard would cause.',
              'Hence: the guard as written is safe by order — the cheap test that can fail first protects the access that must not — the standard shape of a loop guard in this book.',
            ],
            answer: 'the first conjunct is false at i = 8, so the short-circuit AND never examines R[8]; swapped, the out-of-range access would be the caller’s error.',
          },
        ],
      },
    ],
  },
]
