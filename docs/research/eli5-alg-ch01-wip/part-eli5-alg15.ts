
// ---------------------------------------------------------------------------
// seat 15 part part-alg15-a.ts
// ---------------------------------------------------------------------------

// ── Figure builder ─────────────────────────────────────────────────────────
// The flowchart census: the maximum hunt over the seven pinned readings,
// drawn with the census symbols — rounded terminals, the input/output
// parallelogram, process rectangles, two decision diamonds, and labelled
// flow lines with the loop-back lane.
function alg15FlowchartCensusSvg(): string {
  return `<svg viewBox="0 0 560 716" role="img" aria-label="Flowchart of the maximum-finding algorithm over seven readings, drawn with the census symbols" font-family="ui-sans-serif, system-ui, sans-serif">
<defs><marker id="a15fcArrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b"/></marker></defs>
<rect x="140" y="24" width="120" height="36" rx="18" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="200" y="47" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">START</text>
<text x="272" y="47" font-size="12" fill="#94a3b8">terminal</text>
<line x1="200" y1="60" x2="200" y2="82" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
<text x="212" y="76" font-size="12" fill="#94a3b8">flow line</text>
<polygon points="80,84 340,84 320,132 60,132" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/>
<text x="200" y="113" text-anchor="middle" font-size="12" fill="#1e293b">READ R[1..7] = [23,71,45,9,88,56,34]</text>
<text x="352" y="111" font-size="12" fill="#94a3b8">input / output</text>
<line x1="200" y1="132" x2="200" y2="154" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
<rect x="95" y="156" width="210" height="36" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
<text x="200" y="178" text-anchor="middle" font-size="12" fill="#1e293b">best = R[1] · bestPos = 1</text>
<text x="315" y="178" font-size="12" fill="#94a3b8">process</text>
<line x1="200" y1="192" x2="200" y2="214" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
<rect x="145" y="216" width="110" height="34" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
<text x="200" y="237" text-anchor="middle" font-size="12" fill="#1e293b">i = 2</text>
<line x1="200" y1="250" x2="200" y2="270" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
<polygon points="200,272 292,322 200,372 108,322" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>
<text x="200" y="326" text-anchor="middle" font-size="13" fill="#1e293b">i ≤ 7 ?</text>
<text x="96" y="306" text-anchor="end" font-size="12" fill="#94a3b8">decision</text>
<text x="352" y="312" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">no</text>
<polyline points="292,322 420,322 420,557" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
<line x1="200" y1="372" x2="200" y2="394" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
<text x="210" y="388" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">yes</text>
<polygon points="200,398 288,446 200,494 112,446" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>
<text x="200" y="450" text-anchor="middle" font-size="12" fill="#1e293b">R[i] &gt; best ?</text>
<text x="296" y="436" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">no</text>
<polyline points="288,446 300,446 300,553" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
<line x1="200" y1="494" x2="200" y2="516" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
<text x="210" y="510" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">yes</text>
<rect x="105" y="518" width="190" height="36" fill="#e2e8f0" stroke="#059669" stroke-width="2"/>
<text x="200" y="540" text-anchor="middle" font-size="12" fill="#1e293b">best = R[i] · bestPos = i</text>
<polyline points="200,554 200,574 213,574" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
<rect x="215" y="556" width="100" height="36" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
<text x="265" y="578" text-anchor="middle" font-size="12" fill="#1e293b">i = i + 1</text>
<polyline points="265,592 265,614 48,614 48,322 106,322" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
<text x="177" y="632" text-anchor="middle" font-size="12" fill="#94a3b8">next pass</text>
<polygon points="347,560 517,560 493,608 323,608" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/>
<text x="420" y="589" text-anchor="middle" font-size="12" fill="#1e293b">OUTPUT best, bestPos</text>
<line x1="420" y1="608" x2="420" y2="630" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
<rect x="360" y="632" width="120" height="36" rx="18" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="420" y="655" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">STOP</text>
<text x="280" y="700" text-anchor="middle" font-size="12.5" fill="#059669">the run closes at best = 88, position 5</text>
</svg>`
}

export const blocks15a: Block[] = [
  { kind: 'heading', text: 'The expression layer: one hunt, three ways to write it down' },
  {
    kind: 'para',
    text: 'An algorithm can be correct in the head and useless in the world. Here is a home truth. If you know a trick but never write it down, the trick stays yours alone. A friend cannot follow it. A machine certainly cannot. Seats 1.1 and 1.2 designed and proved procedures. One was the halving shelf hunt: at most 5 looks, where the linear scan needed up to 16. Another was the insertion walk: the engine counted its 12 comparisons and 10 shifts one by one. Seats 1.3 and 1.4 then turned stories into structures — rosters, intervals, tours. But none of that machinery helps until the procedure is WRITTEN. Written so a machine can run it without guessing. Written so another human, with no access to your reasoning, can run it too. That writing is the **expression layer** — the layer where an algorithm gets written down — and it is what this seat owns.',
  },
  {
    kind: 'para',
    text: 'The witness for the whole seat is small and deliberate. Picture a flood-watch station on Monsoon Hill. Over one week it logs seven midday gauge readings, in centimetres: [23, 71, 45, 9, 88, 56, 34]. The station’s report needs two numbers — the peak reading and the day it occurred. Which day had the tallest water? And how tall, exactly? The engine closes the hunt at best = 88 at position 5, and that answer will not change again in this lesson. So the interesting question is no longer what the answer is. It is how the finding procedure gets written down. Written so that any reader — an examiner, a colleague, a compiler-writer — can reproduce the run. Can audit it row by row. And can prove it correct.',
  },
  {
    kind: 'para',
    text: 'Three notations do that writing, and this seat walks all three. English prose states the idea for humans, in plain everyday words. **Pseudocode** is “pretend code”. It looks like a program, but it drops the fussy ceremony. A precise reader can check it line by line. The **flowchart** draws the control flow for the eye — one shape per kind of step, arrows for the order. And one tool audits whichever notation you choose: the **trace table**. A trace table runs the procedure by hand, one row per pass — like walking through it with a pencil. Its rows are exactly the evidence the invariant proofs of seat 1.2 feed on. By the end of the seat you will have expressed one algorithm in all three notations and audited all three with a single table.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Why this seat carries marks',
    text: 'GATE CSE and UGC NET questions routinely hand you a pseudocode fragment. They ask what it computes, or how many times its loop runs. Cambridge 9618 and the IB DP ask for pseudocode conventions, flowchart symbols and trace tables — by name. The conventions census, the data-type census, the symbol census and the trace-table discipline in this seat are direct answers to those repeat questions. So learn each census as a list you can write out cold. You can do this. It is only a list — and you will meet every item one at a time.',
  },
  {
    kind: 'para',
    text: 'The triad is not a modern invention. It is the classic set of ways an algorithm gets expressed. Every course of study meets all of them. English is the language of explanation — the design argument, the comment, the whiteboard talk. Pseudocode is the language of specification — precise enough to price, to translate, to hand to a colleague in another city. The flowchart is the language of demonstration — the version you draw when the reader must SEE the control flow. It works the way a supervisor sees a plant’s piping. The trace table stands apart from the triad. It is not a way to express an algorithm at all. It is a way to RUN one on paper. And it does not care which of the three expressions you feed it.',
  },
  { kind: 'heading', text: 'Pseudocode: our working language, and its few rules' },
  {
    kind: 'para',
    text: 'Pseudocode is a hybrid language: the structure of a programming language with the freedom of prose. Think of a recipe that says “stir until creamy” instead of listing every wrist movement. It names variables, tests conditions and repeats steps exactly as a program must. But it skips the ceremony real languages demand — declarations, semicolons, memory detail. So the algorithm’s logic stays naked on the page. This book’s working language is one fixed pseudocode dialect, the CLRS convention set. Every algorithm from the next page to the last chapter is written in it. The conventions are few, and every one of them is examinable. Here is the whole hunt in that dialect.',
  },
  {
    kind: 'algorithm',
    title: 'FLOOD-PEAK — the maximum hunt in the book’s pseudocode',
    lines: [
      { code: 'FLOOD-PEAK(R)', note: 'the procedure takes the whole list of readings and will hand back a pair' },
      { code: '1  best = R[1]', note: 'the first reading is crowned champion before any comparing starts' },
      { code: '2  bestPos = 1', note: 'its position is remembered next to it' },
      { code: '3  for i = 2 to R.length', note: 'both ends count — with seven readings, i runs 2 through 7' },
      { code: '4      if R[i] > best', note: 'a question: beat the champion, or hold?' },
      { code: '5          best = R[i]', note: 'a new reading wins — crown it' },
      { code: '6          bestPos = i', note: 'and remember where the winner stood' },
      { code: '7  return (best, bestPos)', note: 'hand the pair back to whoever asked' },
    ],
    note: 'The loop’s core is the test on line 4 and the updates on lines 5 and 6. Count the header, the test, the two updates and the return: the whole hunt is five lines.',
  },
  {
    kind: 'para',
    text: 'Read the listing slowly, because each line exercises a convention. Lines 1 and 2 set things up. The first reading is crowned champion before any comparison happens, and its position is remembered beside it. Line 3 is the loop header, and its bound is inclusive. With R.length = 7, for i = 2 to R.length runs i through 2, 3, 4, 5, 6 and 7. That is six passes — matching the six traced rows of the engine’s table exactly. Lines 4 to 6 are the question and the update. If the new reading beats the champion, both the value and the position are rewritten. Otherwise nothing happens at all. Line 7 hands the pair back to the caller, and the procedure ends.',
  },
  {
    kind: 'para',
    text: 'The conventions the listing rides are worth stating as a census. First, **indentation** — how far a line sits from the left edge — marks block structure all by itself. Lines 4 to 6 belong to the if because they sit indented under it. There are no begin and end words, and no braces. The keyword downto runs a counted loop backwards. while tests before the body, and repeat–until tests after it. The form x = y = expression chains a **multiple assignment** — several loads in one stroke. **Variables** are local to their procedure: best and bestPos belong to FLOOD-PEAK and vanish when it returns. Arrays index as A[i], with the length riding along as the dot-attribute A.length; ours are R[i] and R.length. Compound data uses the same dot form, object.attribute. Parameters pass by value: the called procedure works on its own copy — and for objects the copy is a reference to the attributes. The return statement hands control back — here, the pair (best, bestPos). Two honest admissions complete the census. The index is not checked against the bound, so a caller that forces an out-of-range access owns the error. And AND, OR are short-circuiting, so the second operand is examined only when the first leaves the result undecided.',
  },
  {
    kind: 'list',
    items: [
      'indentation marks block structure all by itself — no begin/end words, no braces',
      'for i = 2 to A.length — both ends count; downto runs the count backwards',
      'while tests before the body; repeat–until tests after it',
      'x = y = expression — multiple assignment, several loads in one stroke',
      'variables live only inside the procedure that declares them',
      'A[i] indexes an array; A.length is the dot-attribute form',
      'object.attribute names compound data',
      'parameters pass by value — the procedure works on its own copy',
      'return hands control, and any answer, back to the caller',
      'the index is not checked against the bound — the caller is responsible',
      'AND, OR are short-circuiting — a decided first operand stops the test',
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'One glyph, two jobs',
    text: 'In this book’s dialect the equals sign assigns: best = R[1] loads a value into a variable. In the 9618 census the equals sign compares, and assignment takes the arrow instead: best ← R[1]. The glyph itself never warns you — the dialect does. So when an exam asks you to translate between dialects, swap the assignment symbol first. And watch the classic trap: an equals sign doing the arrow’s job. That is the most common lost mark in this whole census.',
  },
  {
    kind: 'para',
    text: 'Why choose pseudocode as the working language at all? English is rich but loose. The sentence “look at every later reading” never says whether the final day is included. And the hunt’s whole correctness hangs on that inclusion! A real programming language is precise but heavy. The same five-line loop arrives wrapped in declarations, imports and syntax that hide the algorithm’s shape. Pseudocode sits exactly between. Every bound is explicit. Every test is written out. Nothing else is on the page. That is also why pseudocode is the analysis language of the whole book. When chapter 2 prices a procedure step by step, it prices pseudocode lines.',
  },
  { kind: 'heading', text: 'The 9618 census: identifiers, assignment and the data types' },
  {
    kind: 'para',
    text: 'The Cambridge 9618 syllabus — and the IB DP’s pseudocode paper — examines a fixed census of command terms. This section states each one cold. A store needs a name, like the label on your lunchbox. That name is the **identifier**: a name given to a store or a procedure. The census’s rules for identifiers are mechanical. They are case-sensitive. They are built from letters, digits and the underscore. They never start with a digit. And they should be self-documenting, so the hunt says bestPos rather than bp. **Assignment** is the act of loading a value into a variable — like sliding a letter into a mailbox slot. It is written with the left arrow ← or the pair :=, and never with the equals sign, which belongs to comparison. A **constant** is a value named once and never rewritten while the run lives — like the number of days in a week. A **variable** is named storage whose value may change as the run proceeds — like a scoreboard that gets updated play by play. The hunt’s best is a variable, and a named day-count of 7 could ride beside it as a constant.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'identifier', def: 'a name for a store or a procedure — case-sensitive, built from letters, digits and underscores, never starting with a digit. Spell it to be read: bestPos, not bp.' },
      { term: 'assignment', def: 'loading a value into a variable — written ← or := in exam pseudocode. The equals sign is saved for comparison, not for loading.' },
      { term: 'constant', def: 'a value named once and never changed during the run — a fixed day-count, for instance. Think: set it and leave it.' },
      { term: 'variable', def: 'named storage whose value may change as the run goes on — best, bestPos and i in the hunt.' },
    ],
  },
  {
    kind: 'para',
    text: 'Every value in a 9618 program carries one of five data types, and the census expects you to read and write all five. Here they are, in one breath: **INTEGER** (whole numbers), **REAL** (numbers with a fractional part), **CHAR** (a single character), **STRING** (a run of characters — text) and **BOOLEAN** (exactly one of TRUE and FALSE). The table below states each type and points at where it lives in our flood-watch hunt. Notice the one deliberate absence. No REAL value appears anywhere in the hunt — because the gauge logs whole centimetres. Choosing the type is part of writing the algorithm, not an afterthought bolted on afterwards.',
  },
  {
    kind: 'table',
    caption: 'The five-type census, with the hunt’s own identifiers as its witnesses.',
    head: ['type', 'what it holds', 'where it lives in the hunt'],
    rows: [
      ['INTEGER', 'whole numbers', 'the readings 23, 71, 45, 9, 88, 56, 34; best = 88; bestPos = 5; the counter i'],
      ['REAL', 'numbers with a fractional part', 'nowhere — the gauge logs whole centimetres, so the hunt needs no REAL'],
      ['CHAR', 'a single character', 'not used by the hunt — a station code would be spelled from single characters'],
      ['STRING', 'a run of characters — text', 'the station’s own name — ‘Monsoon Hill’ — would be a STRING'],
      ['BOOLEAN', 'exactly one of TRUE and FALSE', 'the update flag — True exactly on the two update rows, i = 2 and i = 5'],
    ],
  },
  {
    kind: 'para',
    text: 'The census closes with the three control structures — the only three shapes a flow of control can take. **SEQUENCE** is “do this, then that, then that”: one step after the next, in order. Lines 1 and 2 of FLOOD-PEAK, then line 3, are sequence. **SELECTION** is a fork in the road: the flow picks a path. IF–THEN–ELSE picks between two paths, and CASE picks among many. Line 4’s guard is a selection. **ITERATION** is the do-it-again shape: a body repeats. while–endwhile tests before each pass, repeat–until tests after, and the counted for–to–next runs a body once per value of its counter — line 3’s header is the counted form. Every algorithm in this book, and every program you will ever write, is built from these three shapes and nothing else. The proof of that completeness belongs to later courses, but the census itself is examinable now.',
  },
  {
    kind: 'para',
    text: 'Two census details reward a second look. IF–THEN–ELSE and CASE are both selections, but they earn their keep differently. A two-way question — was the reading beaten? — is an IF. A many-way question — which month is this? — is a CASE, one branch per named value. And the census’s insistence on self-documenting identifiers is not style-point scoring; it is correctness engineering. Why? An identifier is the one part of a program a reader meets before any comment. The hunt could have been written with single letters, and the engine would close at the same 88 at position 5. But the reader would have to reconstruct what every letter meant — and exams time exactly that reconstruction. So choose names that make the trace table’s header self-explaining, and half the documentation writes itself.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The mark scheme’s own words',
    text: '9618 mark schemes reward the census’s exact vocabulary. A question asking you to state the data type of a variable expects one of the five names above. Write the name, not a paraphrase. A question asking you to complete a trace table expects columns headed by identifiers, one row per iteration, values carried per row. The IB DP’s pseudocode paper leans on the same three control structures. So write the census names, not paraphrases. ‘Decision diamond’, not ‘the pointy box’. ‘BOOLEAN’, not ‘true-or-false type’. Exact words earn marks.',
  },
  { kind: 'heading', text: 'The flowchart census: the control flow, drawn for your eyes' },
  {
    kind: 'para',
    text: 'A flowchart draws an algorithm instead of writing it. Each kind of step gets its own shape, and arrows carry the order of execution. Think of a treasure map with one special shape per kind of move. The census is six symbols, and mark schemes expect all six by name. The TERMINAL is the rounded rectangle, and it starts and stops the flow — START and STOP. The PROCESS is the plain rectangle: assignment and computation live here. INPUT/OUTPUT is the parallelogram, the only slanted shape in the set — data crossing the boundary of the procedure. The DECISION is the diamond: one flow in, exactly two flows out, with the question written inside and the exits labelled. FLOW LINES are the arrows themselves, drawn downward or rightward by convention. The CONNECTOR is a small circle: when a chart breaks across pages or walls, the flow enters a labelled circle and continues from its twin.',
  },
  {
    kind: 'para',
    text: 'The hunt flowcharted uses five of the six — the connector only earns its keep when a chart must break, and ours fits one page. Follow the walk in the figure below. The READ parallelogram takes the seven readings. The first process crowns R[1]. The guard diamond asks whether passes remain. The comparison diamond asks whether the new reading beats the champion. The update process rewrites it when the answer is yes. The loop-back lane returns the flow to the guard. And when the passes are exhausted, the exit lane falls to the OUTPUT parallelogram and the STOP terminal. Every symbol maps onto a pseudocode construct. The diamonds are the selection and the loop’s test. The rectangles are the assignment lines. The vertical run is the sequence. That is precisely why the two notations translate so cleanly, as the next sections show.',
  },
  {
    kind: 'para',
    text: 'Two drawing conventions keep a chart honest. Flow lines run downward or rightward by default — the reading order of the page. So a leftward or upward run must be a deliberate loop-back, as ours is, and never an accident of layout. And the connector exists for a real physical reason. A chart that outgrows its page breaks its flow lines. The small labelled circles record where the broken flow continues — enter circle a on one page, resume from circle a on the next. Our one-page hunt needs no connector, and that is itself the honest lesson. Symbols earn their place by doing work, not by filling a census checklist.',
  },
  {
    kind: 'figure',
    caption: 'The maximum hunt flowcharted with the census symbols: START and STOP terminals (rounded), the READ parallelogram carrying the seven readings, process rectangles for the initialisation, the counter and the update, two decision diamonds — the loop guard i ≤ 7 and the comparison R[i] > best — labelled flow lines with the loop-back lane, and the OUTPUT parallelogram. Walk it with your finger: the run closes at best = 88, position 5.',
    svg: alg15FlowchartCensusSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. One pass of the hunt, walked on foot',
    steps: [
      'Take: execution begins at the START terminal and reaches the READ parallelogram. There the run receives the seven readings R = [23, 71, 45, 9, 88, 56, 34].',
      'So, the first process rectangle crowns the champion: best = R[1] = 23 and bestPos = 1. The second process sets the counter i = 2.',
      'Now, the guard diamond asks: is i ≤ 7? With i = 2 the answer is yes. So the flow drops into the comparison diamond, which asks: does R[2] beat the champion? That is: is 71 > 23?',
      'Check: yes again. The flow takes the yes branch into the update process: best = 71 and bestPos = 2 — the first of the walk’s two updates.',
      'Hence: the increment process sets i = 3, and the loop-back lane returns the flow to the guard. One whole pass is now on paper, and five readings remain. Repeat the walk five more times, and the run closes at best = 88 at position 5.',
    ],
    answer: 'after one pass: best = 71, bestPos = 2, i = 3 — and the flow is back at the guard.',
  },
]

// ---------------------------------------------------------------------------
// seat 15 part part-alg15-b.ts
// ---------------------------------------------------------------------------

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
    text: 'Before the hunt goes under the auditor’s lamp, collect the symbol census into one panel. The gallery below is the mark-scheme list, drawn out: each of the six symbols in its census shape, with its name and its one-line job. Keep it beside you for the rest of the seat. And on exam day? Reproduce it in the margin before a question can catch you mixing a rectangle with a terminal.',
  },
  {
    kind: 'figure',
    caption: 'The flowchart symbol census, collected: the rounded TERMINAL, the PROCESS rectangle, the INPUT/OUTPUT parallelogram, the DECISION diamond — one flow in, two flows out — the FLOW LINES drawn downward and rightward, and the small-circle CONNECTOR that continues a broken chart at its twin. Six shapes, six jobs — learn them as a set.',
    svg: alg15SymbolGallerySvg(),
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Drawing to the mark',
    text: 'Exam questions that ask you to draw a flowchart mark the shapes themselves. A decision drawn as a rectangle loses the mark, even if the question inside is right. A decision with three exit lines loses it too — the census says exactly one flow in and two out. Draw the parallelogram visibly slanted; a slumped rectangle reads as a process. And label the flow lines that leave a diamond, always with the question’s two possible answers — yes and no. Draw the shapes the census names, and the marks are yours.',
  },
  { kind: 'heading', text: 'The trace table: an audit that runs on paper' },
  {
    kind: 'para',
    text: 'The trace table is the seat’s engine, and it is almost embarrassingly simple. It is a table whose header row carries the identifiers. It writes one row per iteration of the loop. Its cells carry the variable VALUES at that step. No computer is involved — the table executes the algorithm with a pencil, the way you might play teacher with your own exercise book. That is exactly why examiners love it. A completed trace table proves you can EXECUTE a procedure, not merely read one. And it is why engineers love it too. The same table, kept beside real code, is the oldest debugging tool in the discipline.',
  },
  {
    kind: 'para',
    text: 'Here is the FLOOD-PEAK trace over the seven readings. The initialisation happens before any row: best = R[1] = 23 at position 1. Then six rows follow, one per pass of the loop, and the engine’s walk is pinned row by row below. Read each row as a moment. i names the pass. R[i] is the reading that pass examines. best is the champion carried INTO that test. The flag says whether the pass rewrites the champion. The flag column is the table’s heartbeat — it is BOOLEAN by the type census, True exactly when the comparison succeeds.',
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
    caption: 'The trace table drawn as a grid: the header carries the identifiers (i, R[i], best, update); one row per pass of the loop; the best column shows the champion carried into each test. The two shaded update rows — i = 2 and i = 5 — are the only rows whose comparison succeeds. The walk closes at best = 88 at position 5.',
    svg: alg15TraceTableSvg(),
  },
  {
    kind: 'para',
    text: 'The same six rows come out whichever expression you execute — and that claim deserves a sentence of proof by demonstration. Trace the flowchart instead of the pseudocode. The guard diamond passes you to the comparison diamond six times. The yes branch is taken exactly twice. The champion changes on exactly those two visits. Now trace the English sentence with a finger on the readings. “Keep the largest seen so far” makes you write 23, then 71, then hold, hold, then 88, then hold, hold. The notation changed three times. The table never noticed. That indifference is the audit trail’s power, and it is why the closing section can compare the three expressions with one table rather than three.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The table traced, row by row',
    steps: [
      'Take: before any row, the initialisation gives best = R[1] = 23 and bestPos = 1. The counted loop opens at i = 2.',
      'So, row i = 2 tests R[2] = 71 against best = 23. 71 beats 23, the flag reads True, and the champion is rewritten to 71 at position 2.',
      'Now, rows i = 3 and i = 4 test 45 and 9 against the new champion 71. Both fail. Both flags read False, and the best column simply repeats 71.',
      'Check: row i = 5 tests R[5] = 88 against 71. 88 beats it. The flag reads True, and the champion becomes 88 at position 5 — the walk’s second and last update.',
      'Hence, rows i = 6 and i = 7 test 56 and 34 against 88. Both fail. The counted loop is exhausted after the pass for i = 7, and the table closes at best = 88 at position 5.',
    ],
    answer: 'best = 88 at position 5 — two updates (i = 2 and i = 5), four holds.',
  },
  {
    kind: 'para',
    text: 'The 9618 census rides the table in a type row — one line of annotation above or below the grid, stating each identifier’s data type. The hunt’s type row is short. The reading, the champion, the position and the counter are all INTEGER, and the flag alone is BOOLEAN. The type row is not decoration. It is a promise about what each column may legally contain. When an exercise later asks you to trace a variant, the type row speaks first. Before you write a single cell, it tells you whether a column holds counts, positions or flags.',
  },
  {
    kind: 'table',
    caption: 'The type row that rides the trace table — four INTEGER columns and one BOOLEAN flag.',
    head: ['identifier', 'R[i]', 'best', 'bestPos', 'i', 'update'],
    rows: [['type', 'INTEGER', 'INTEGER', 'INTEGER', 'INTEGER', 'BOOLEAN']],
  },
  {
    kind: 'para',
    text: 'Now the payoff that makes the trace table more than an exam trick: its rows are the evidence the invariant proofs of seat 1.2 feed on. Consider the invariant of this hunt. At the start of pass i, best is the largest of the readings examined so far — of R[1..i-1] in symbols. The initialisation makes the claim true before the first pass, because a one-reading table is trivially maximal — seat 1.2’s INITIALIZATION step. Every row of the table then checks the MAINTENANCE step. The champion either holds or is rewritten. Either way, the claim survives into the next pass with one more reading examined. And the TERMINATION step lands with the pass for i = 7 done, when the champion is the largest of all seven readings. So the trace table is a proof audit with the numbers left in. Six rows of maintenance checks, and a closing pair: best = 88 at position 5.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Four ways a trace table loses marks',
    text: 'One: heading the columns with values instead of identifiers — the header must carry names. Two: mixing moments — our table records the champion carried into the test. A table that sometimes records the value after the update cannot be audited. So pick the moment the header names, and stay there. Three: skipping the hold rows — the four False rows are not padding; they are the audit’s point. Four: forgetting the initialisation that precedes the rows. And a fifth discipline rides along: the type row annotates the grid. Leave it off, and a later reader cannot tell a position from a flag.',
  },
  {
    kind: 'para',
    text: 'A quick self-check belongs in your routine. Count the True rows. Ask whether each one actually rewrote the champion. Count the False rows. Ask whether the champion really held. Then close the loop on the evidence. The final champion must have arrived on the last True row. And its position must match the bestPos you report. Here 88 entered at i = 5, and nothing after it beat 88 — so the close is consistent. A table that closes inconsistently — a final champion no row explains — is telling you the walk was copied rather than executed. Examiners set exactly that trap. Do the check, and the trap stays shut.',
  },
  {
    kind: 'para',
    text: 'It is worth saying who keeps trace tables outside the exam hall. The code reviewer walks a changed loop through a handful of rows before approving it. The debugging engineer builds one the moment a loop misbehaves. The row where the flag reads the wrong way is usually the row that names the bug. And the algorithms student — which is you — uses the table to see the invariant move. Each row is the induction step of seat 1.2 wearing numbers. The table is the cheapest execution environment in computer science — pencil-priced. And it is the only one whose every intermediate state you can see at once.',
  },
]

// ---------------------------------------------------------------------------
// seat 15 part part-alg15-c.ts
// ---------------------------------------------------------------------------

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
    text: 'Line the three expressions of the one hunt up side by side. In English: keep the largest reading seen so far, and remember where it stood — a sentence any manager can check in one read. In pseudocode: the five-line loop — the header for i = 2 to R.length, the comparison if R[i] > best, the two updates best = R[i] and bestPos = i, and the return (best, bestPos). As a flowchart: the census symbols of the last section — terminals, a read, processes, two diamonds, a loop-back lane. Three notations, one computation. Whatever the notation, the engine’s trace rows come out identical.',
  },
  {
    kind: 'para',
    text: 'The three notations divide the labour honestly. English is the design language: it argues why the procedure works. The running-best pattern that seat 1.3 first met as the topper hunt wears its shape openly there. But English leaves bounds implicit, and it cannot be executed mechanically. Pseudocode is the working language: every bound explicit, every test written, no machine detail. This book states every algorithm from here forward in the conventions you met above, and chapter 2 will price these very lines step by step. The flowchart is the eye’s language: control flow leaps out — the loop, the branch. That is why small procedures and exam questions love it, and why big algorithms abandon it. A hundred-diamond chart is a wall, not a page.',
  },
  {
    kind: 'para',
    text: 'And the trace table audits all three, because the audit never reads the notation — it executes the procedure. Run the six rows against the English sentence: "keep the largest seen so far" updates exactly on rows i = 2 and i = 5. Run them against the pseudocode: the if fires exactly twice. Run them against the flowchart: the comparison diamond’s yes branch is taken exactly twice. One table, three audits. The same rows then feed the invariant proof of seat 1.2. That is the expression layer’s whole discipline: write precisely in whichever notation the audience reads, and audit always in the table.',
  },
  {
    kind: 'para',
    text: 'Which notation for which reader? The GATE candidate is handed fragments and must read them cold. So the conventions census, the inclusive bound and the short-circuit rule are the reading kit. The 9618 and IB candidate must produce, not just read. So identifiers, arrow assignment, the type row and the drawn census are the writing kit. The working programmer lives in pseudocode at the whiteboard and in trace tables at the desk. And a flowchart? Reach for it when a colleague needs to SEE the loop rather than be told about it. None of these readers is wrong. The notation is chosen for the audience, and the audit is chosen for the truth.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The three expressions compared',
    steps: [
      'Take: the English expression is one sentence — keep the largest reading seen so far, and remember where it stood. The start and the end are left implicit.',
      'So, the pseudocode expression is the five-line loop: for i = 2 to R.length, if R[i] > best, best = R[i], bestPos = i, return (best, bestPos). The bounds are now pinned, and the updates are now explicit.',
      'Now, the flowchart expression is the symbol walk: the guard diamond i ≤ 7, the comparison diamond R[i] > best, the update process, the loop-back lane. The same control flow, drawn for the eye.',
      'Check: audit all three with the engine’s rows — (2, 71, 23, True), (3, 45, 71, False), (4, 9, 71, False), (5, 88, 71, True), (6, 56, 88, False), (7, 34, 88, False) — the comparison succeeds exactly on rows i = 2 and i = 5.',
      'Hence: whichever expression a reader is given, the audit is the same six rows closing at best = 88 at position 5. The notation changes; the computation does not.',
    ],
    answer: 'one algorithm, three expressions, one audit trail closing at best = 88 at position 5.',
    figures: [
      {
        caption: 'The correspondence panel: the English sentence, the five pseudocode lines and the flowchart symbols in aligned rows. Each pseudocode line sits beside the symbol that executes it, and one shared trace audit closes at best = 88, position 5.',
        svg: alg15ThreeExpressionsSvg(),
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The bridge this seat builds',
    text: 'Backwards, the trace table hands seat 1.2 its evidence: initialisation, maintenance, termination, one row at a time. Forwards, the pseudocode conventions are the language of the rest of the book. Chapter 2 prices these very lines. Chapter 3’s divide-and-conquer will be written in them. Chapter 4’s sorting census and chapter 8’s greedy rules likewise. The GATE line: read a fragment, state what it computes, count its passes. The 9618 and IB line: write the census, draw the census, trace the table. Every one of those is a direct answer rehearsed in this seat.',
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
    text: 'The seat closes where the chapter began. An algorithm is a procedure precise enough to be executed without guessing. The expression layer is where that precision is manufactured. Seat 1.1 asked what an algorithm is. Seat 1.2 asked how to prove one correct. Seats 1.3 and 1.4 asked how to think about and model one. This seat wrote the answer down. The chapter review collects the whole toolkit. And the trace table you can now build by hand is the instrument every later proof quietly leans on. Pencil-priced. Notation-blind. Honest all the way down.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'In this book’s pseudocode, the header for i = 2 to R.length with R.length = 7 runs the body for which values of i?',
        options: [
          'i = 2, 3, 4, 5, 6 — the upper bound excluded',
          'i = 1, 2, 3, 4, 5, 6, 7 — every reading, including the first',
          'i = 2, 3, 4, 5, 6, 7 — both bounds inclusive',
          'i = 2, 3, 4, 5, 6, 7, 8 — one past the bound',
          'i = 7, 6, 5, 4, 3, 2 — the reverse order',
        ],
        answer: 2,
        explain: 'The convention counts both ends. For i = 2 to R.length with R.length = 7, the body runs for i = 2, 3, 4, 5, 6 and 7 — six passes, exactly the six rows of the engine’s trace table. Option 0 stops one short: it would never examine the seventh reading, 34, and a peak hiding on the last day would be missed. Option 1 starts too early: the initialisation has already crowned R[1] = 23, so the comparison loop begins at i = 2. Option 3 runs one past the end: R[8] does not exist. With the index unchecked, the error belongs to the caller — the honesty convention of the census. Option 4 quotes the downto direction. That is a real convention — but the keyword to counts upward.',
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
        explain: '9618 assignment is the left arrow (or the := pair), so the last option loads the reading into the champion. The first option uses the equals sign, which the 9618 census reserves for comparison — in that dialect the line tests rather than loads. The second points the arrow backwards: it would overwrite the reading with the old champion and destroy the data. The third assigns to the update flag. It records that something happened, while leaving best untouched. The fourth would load the TRUE or FALSE result of the comparison into an INTEGER variable — the type row forbids the mixture.',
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
        explain: 'The row’s test is R[5] = 88 against the champion carried into the pass, 71. Since 88 beats 71, the flag reads True. The champion is rewritten to 88 at position 5 — one of exactly two True rows in the walk, alongside i = 2. The first option reverses the comparison. The second invents an every-new-reading rule: rows i = 3, 4, 6 and 7 also read new values, but their comparisons fail, so their flags read False. The third invents a first-update-only rule — the walk updates twice. The fifth asks for bestPos. But the flag depends only on the comparison, and bestPos merely records where the new champion stood.',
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
        explain: 'The decision diamond is the census’s only branching symbol. One flow enters. The question written inside is asked. The two labelled exits — yes and no — carry the two possible answers away. The terminal starts and stops the flow: one line in or out, never two. The process rectangle is straight-line work — one flow in, one flow out. The parallelogram reads or writes data without branching. The connector is a small circle that re-joins a broken flow at its matching twin. It pairs; it does not branch.',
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
        explain: 'The flag column records exactly one of TRUE and FALSE — True on the two update rows i = 2 and i = 5, False on the other four. That two-valued behaviour is the BOOLEAN type’s whole census. The reading R[i], the champion best, the position bestPos and the counter i are all whole numbers. They run 23 through 88, and position 5 at the close. So the type row marks every one of them INTEGER.',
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
            q: 'Name the six-symbol flowchart census — each symbol’s shape and its job — the way a mark scheme expects it.',
            solution: [
              'Take: the TERMINAL is the rounded rectangle. It starts and stops the flow — START and STOP live in it.',
              'So, the PROCESS is the plain rectangle. It carries assignment and computation — best = R[i] lives here.',
              'Now, INPUT/OUTPUT is the parallelogram. Data crosses the procedure’s boundary there — like READ R and OUTPUT best.',
              'Check: the DECISION is the diamond — one flow in and two out, with the question written inside. R[i] > best? is a decision.',
              'Hence: FLOW LINES are the arrows, drawn downward or rightward. The CONNECTOR is the small circle that continues a broken chart at its twin. The six-symbol census is complete.',
            ],
            answer: 'terminal (rounded rectangle), process (rectangle), input/output (parallelogram), decision (diamond), flow lines (arrows), connector (small circle).',
          },
          {
            q: 'Give the 9618 data type of each identifier in the hunt’s type row — R[i], best, bestPos, i and the update flag. Use one value from the walk as evidence.',
            solution: [
              'Take: the readings are whole numbers — 23, 71, 45, 9, 88, 56, 34 — so R[i] is INTEGER.',
              'So, the champion is one of those readings — best = 88 by the close of the walk. INTEGER again.',
              'Now, bestPos is a position in the list — 5 at the close. And i counts the passes. Both are INTEGER too.',
              'Check: the flag is different in kind. It reads True exactly on the two update rows, i = 2 and i = 5, and False on the other four.',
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
            q: 'Rewrite the hunt in 9618 style: self-documenting identifiers, arrow assignment, and the census’s counted loop form. Keep the same six passes.',
            solution: [
              'Take: 9618 assignment takes the arrow, so the initialisation becomes best ← R[1] and bestPos ← 1.',
              'So, the counted loop is the census’s for–to–next form: for i ← 2 to 7 … next i. Both bounds are inclusive, as before.',
              'Now, the selection is IF–THEN: if R[i] > best then best ← R[i] and bestPos ← i. No update line is needed when the test fails.',
              'Check: the passes are unchanged — i runs 2, 3, 4, 5, 6, 7. Six passes over the same seven readings.',
              'Hence: the dialect changed; the computation did not. The run still closes at best = 88 at position 5.',
            ],
            answer: 'best ← R[1]; bestPos ← 1; for i ← 2 to 7: if R[i] > best then best ← R[i]; bestPos ← i; next i — six passes, closing at best = 88 at position 5.',
          },
          {
            q: 'The summation variant: replace the comparison and the update with total ← total + R[i], and start total from the first reading. Trace the run over the same seven readings and give the closing total.',
            solution: [
              'Take: the initialisation gives total = R[1] = 23 before any pass. The loop opens at i = 2.',
              'So, pass i = 2 adds the reading 71: total = 23 + 71 = 94.',
              'Now, the middle passes climb: i = 3 gives 94 + 45 = 139. i = 4 gives 139 + 9 = 148. i = 5 gives 148 + 88 = 236.',
              'Check: the last two passes close the walk. i = 6 gives 236 + 56 = 292. i = 7 gives 292 + 34 = 326. Every reading was added exactly once.',
              'Hence: the variant closes at total = 326 — the same six rows, but now every row updates. A flag column would read True all the way down.',
            ],
            answer: 'total = 326, after the running totals 23, 94, 139, 148, 236 and 292.',
            figures: [
              {
                caption: 'The summation variant’s trace grid: the running total after each of the six passes — 23 before the loop, then 94, 139, 148, 236, 292, closing at 326. Every row is an update row.',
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
            q: 'The minimum variant: flip the comparison to R[i] < best. Give the trace table’s rows for i = 2 through 7, and the closing (best, bestPos).',
            solution: [
              'Take: the initialisation is unchanged — best = 23 at position 1. Only the test flips to less-than.',
              'So, row i = 2 tests 71 against 23, and row i = 3 tests 45 against 23. Both fail. Both flags read False. The champion holds.',
              'Now, row i = 4 tests 9 against 23. 9 is smaller, the flag reads True, and the champion becomes 9 at position 4 — this walk’s single update.',
              'Check: rows i = 5, 6 and 7 test 88, 56 and 34 against the new champion 9. All fail. All flags False.',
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
            q: 'Rewrite the hunt’s loop with repeat–until, with the test written after the body. What does the trace table say about the two versions? And why must the test be phrased as an exit condition?',
            solution: [
              'Take: the counted header becomes an explicit counter — i = 2 before the loop, and i = i + 1 inside the body. Why? repeat–until has no counter of its own.',
              'So, the body runs first: comparison, update if beaten, increment. Only then is the test asked — until i > 7.',
              'Now, the exit fires after the pass for i = 7, when i = 8 and 8 > 7 holds. That is exactly where the counted loop exhausted itself.',
              'Check: the trace rows are identical — (2, 71, 23, True), (3, 45, 71, False), (4, 9, 71, False), (5, 88, 71, True), (6, 56, 88, False), (7, 34, 88, False) — because the same body executed the same six times.',
              'Hence: one audit trail serves both notations. The test must be an exit condition. repeat–until leaves when the test turns true — the opposite sense of the while guard i ≤ 7.',
            ],
            answer: 'repeat the body (if R[i] > best then update; i = i + 1) until i > 7 — the same six rows, closing at best = 88 at position 5.',
            figures: [
              {
                caption: 'The repeat–until shape: the body processes run first, and the exit diamond i > 7 sits below them. The no lane loops back up — a post-test loop, the opposite sense of the while guard.',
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
            q: 'The conventions say AND is short-circuiting, and the index is not checked. For the guard i ≤ R.length AND R[i] > best with R.length = 7, explain what happens at i = 8. And what would change if the conjuncts were swapped?',
            solution: [
              'Take: at i = 8 the first conjunct reads 8 ≤ 7, which is false. And a false first conjunct already decides an AND.',
              'So, the short-circuit rule skips the second conjunct entirely. R[8] is never examined, and no out-of-range access happens.',
              'Now, had the conjuncts been swapped, R[i] > best would be asked first. That is an access to R[8] — one past the seven readings.',
              'Check: the conventions are honest about this. The index is not checked against the bound, and the caller owns the error the swapped guard would cause.',
              'Hence: the guard as written is safe by order. The cheap test that can fail first protects the access that must not. That is the standard shape of a loop guard in this book.',
            ],
            answer: 'the first conjunct is false at i = 8, so the short-circuit AND never examines R[8]; swapped, the out-of-range access would be the caller’s error.',
          },
        ],
      },
    ],
  },
]
