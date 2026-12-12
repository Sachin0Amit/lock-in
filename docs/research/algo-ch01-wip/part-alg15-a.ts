import type { Block } from '../../../src/data/library/types'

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
<polyline points="288,446 330,446 330,553" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
<line x1="200" y1="494" x2="200" y2="516" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
<text x="210" y="510" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">yes</text>
<rect x="105" y="518" width="190" height="36" fill="#e2e8f0" stroke="#059669" stroke-width="2"/>
<text x="200" y="540" text-anchor="middle" font-size="12" fill="#1e293b">best = R[i] · bestPos = i</text>
<polyline points="200,554 200,574 243,574" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
<rect x="245" y="556" width="130" height="36" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
<text x="310" y="578" text-anchor="middle" font-size="12" fill="#1e293b">i = i + 1</text>
<polyline points="310,592 310,614 48,614 48,322 106,322" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>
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
  { kind: 'heading', text: 'The expression layer: one hunt, three notations' },
  {
    kind: 'para',
    text: 'An algorithm can be correct in the head and useless in the world. Seats 1.1 and 1.2 designed and proved procedures — the halving shelf hunt that needed at most 5 looks where the linear scan needed up to 16, and the insertion walk whose 12 comparisons and 10 shifts the engine counted one by one. Seats 1.3 and 1.4 then turned stories into structures — rosters, intervals, tours. But none of that machinery helps until the procedure is WRITTEN so that a machine, or another human with no access to your reasoning, can execute it without guessing. That writing is the expression layer, and it is what this seat owns.',
  },
  {
    kind: 'para',
    text: 'The witness for the whole seat is small and deliberate. A flood-watch station on Monsoon Hill logs seven midday gauge readings, in centimetres, over one week: [23, 71, 45, 9, 88, 56, 34]. The station’s report needs two numbers — the peak reading and the day it occurred. The engine closes the hunt at best = 88 at position 5, and that answer will not change again in this lesson. The interesting question is no longer what the answer is; it is how the finding procedure is written down so that any reader — an examiner, a colleague, a compiler-writer — can reproduce the run, audit it row by row, and prove it correct.',
  },
  {
    kind: 'para',
    text: 'Three notations do that writing, and this seat walks all three. English prose states the idea for humans. Pseudocode states it for precise readers, in the fixed convention set this book uses everywhere. A flowchart draws the control flow for the eye, symbol by symbol. And one tool audits whichever notation you choose: the trace table, which executes the procedure by hand, one row per pass, and whose rows are exactly the evidence the invariant proofs of seat 1.2 feed on. By the end of the seat you will have expressed one algorithm in all three notations and audited all three with a single table.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Why this seat carries marks',
    text: 'GATE CSE and UGC NET questions routinely hand you a pseudocode fragment and ask what it computes or how many times its loop runs. Cambridge 9618 and the IB DP ask pseudocode conventions, flowchart symbols and trace tables by name. The conventions census, the data-type census, the symbol census and the trace-table discipline in this seat are direct answers to those repeat questions — learn each census as a list you can write out cold.',
  },
  {
    kind: 'para',
    text: 'The triad is not a modern invention; it is the classic set of ways an algorithm gets expressed, and every course of study meets all of them. English is the language of explanation — the design argument, the comment, the whiteboard. Pseudocode is the language of specification — precise enough to price, to translate, to hand to a colleague in another city. The flowchart is the language of demonstration — the version you draw when the reader must SEE the control flow, the way a supervisor sees a plant’s piping. The trace table stands apart from the triad: it is not a way to express an algorithm at all, but a way to RUN one on paper — and it is indifferent to which of the three expressions you feed it.',
  },
  { kind: 'heading', text: 'Pseudocode: the working language and its conventions' },
  {
    kind: 'para',
    text: 'Pseudocode is a hybrid language: the structure of a programming language with the freedom of prose. It names variables, tests conditions and repeats steps exactly as a program must, but it skips the ceremony real languages demand — declarations, semicolons, memory detail — so that the algorithm’s logic stays naked on the page. This book’s working language is one fixed pseudocode dialect, the CLRS convention set, and every algorithm from the next page to the last chapter is written in it. The conventions are few, and every one of them is examinable. Here is the whole hunt in that dialect.',
  },
  {
    kind: 'algorithm',
    title: 'FLOOD-PEAK — the maximum hunt in the book’s pseudocode',
    lines: [
      { code: 'FLOOD-PEAK(R)', note: 'the procedure takes the readings by value and hands back a pair' },
      { code: '1  best = R[1]', note: 'the first reading is crowned champion before any comparison' },
      { code: '2  bestPos = 1', note: 'its position is remembered alongside' },
      { code: '3  for i = 2 to R.length', note: 'the bound is inclusive — with seven readings, i runs 2 through 7' },
      { code: '4      if R[i] > best', note: 'the comparison — a selection between update and hold' },
      { code: '5          best = R[i]', note: 'the update: a new champion' },
      { code: '6          bestPos = i', note: 'the update: its position' },
      { code: '7  return (best, bestPos)', note: 'control returns to the caller with the pair' },
    ],
    note: 'The loop core is the comparison on line 4 and the update on lines 5 and 6; the whole hunt is five lines once the header, the test, the two updates and the return are counted.',
  },
  {
    kind: 'para',
    text: 'Read the listing slowly, because each line exercises a convention. Lines 1 and 2 initialise: the first reading is crowned champion before any comparison happens, and its position is remembered beside it. Line 3 is the loop header, and its bound is inclusive: for i = 2 to R.length runs i through 2, 3, 4, 5, 6 and 7 when R.length = 7 — six passes, matching the six traced iterations of the engine’s table exactly. Lines 4 to 6 are the comparison and the update: if the new reading beats the champion, both the value and the position are rewritten, and otherwise nothing happens at all. Line 7 hands the pair back to the caller and ends the procedure.',
  },
  {
    kind: 'para',
    text: 'The conventions the listing rides are worth stating as a census. Indentation alone marks block structure — lines 4 to 6 belong to the if because they sit indented under it; there are no begin and end words and no braces. The keyword downto reverses a counted loop; while tests before the body, and repeat–until tests after it. The form x = y = expression chains a multiple assignment in one stroke. Variables are local to their procedure — best and bestPos belong to FLOOD-PEAK and vanish when it returns. Arrays index as A[i], with the length riding along as the dot-attribute A.length; ours are R[i] and R.length, and compound data uses the same dot form, object.attribute. Parameters pass by value: the called procedure works on its own copy, and for objects the copy is a reference to the attributes. The return statement hands control — here, the pair (best, bestPos) — back. Two honest admissions complete the census: the index is not checked against the bound, so a caller that forces an out-of-range access owns the error; and AND, OR are short-circuiting, so the second operand is examined only when the first leaves the result undecided.',
  },
  {
    kind: 'list',
    items: [
      'indentation marks block structure — no begin/end, no braces',
      'for i = 2 to A.length — both bounds inclusive; downto reverses the count',
      'while tests before the body; repeat–until tests after it',
      'x = y = expression — multiple assignment in one stroke',
      'variables are local to the procedure that declares them',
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
    text: 'In this book’s dialect the equals sign assigns: best = R[1] loads a value into a variable. In the 9618 census the equals sign compares, and assignment takes the arrow: best ← R[1]. Nothing in the glyph warns you — the dialect does. When an exam asks you to translate between dialects, the first thing to swap is the assignment symbol, and the most common lost mark is an equals sign doing the arrow’s job.',
  },
  {
    kind: 'para',
    text: 'Why choose pseudocode as the working language at all? English is rich but loose: the sentence “look at every later reading” never says whether the final day is included, and the hunt’s whole correctness hangs on that inclusion. A real programming language is precise but heavy: the same five-line loop arrives wrapped in declarations, imports and syntax that hide the algorithm’s shape. Pseudocode sits exactly between — every bound explicit, every test written out, nothing else on the page. That is also why pseudocode is the analysis language of the whole book: when chapter 2 prices a procedure step by step, it prices pseudocode lines.',
  },
  { kind: 'heading', text: 'The 9618 census: identifiers, assignment and data types' },
  {
    kind: 'para',
    text: 'The Cambridge 9618 syllabus — and the IB DP’s pseudocode paper — examines a fixed census of command terms, and this section states each one cold. An identifier is a name given to a store or a procedure. The census’s rules for identifiers are mechanical: they are case-sensitive; they are built from letters, digits and the underscore; they never start with a digit; and they should be self-documenting, so the hunt says bestPos rather than bp. Assignment is the act of loading a value into a variable, written with the left arrow ← or the pair :=, and never with the equals sign, which belongs to comparison. A constant is a value named once and never rewritten while the run lives; a variable is named storage whose value may change as the run proceeds — the hunt’s best is a variable, and a named day-count of 7 could ride beside it as a constant.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'identifier', def: 'a case-sensitive name, built from letters, digits and underscores and never starting with a digit, given to a store or a procedure — bestPos, not bp.' },
      { term: 'assignment', def: 'loading a value into a variable — written ← or := in exam pseudocode; the equals sign is reserved for comparison.' },
      { term: 'constant', def: 'a value named once and never changed during the run — a fixed day-count, for instance.' },
      { term: 'variable', def: 'named storage whose value may change as the run proceeds — best, bestPos and i in the hunt.' },
    ],
  },
  {
    kind: 'para',
    text: 'Every value in a 9618 program carries one of five data types, and the census expects you to read and write all five. The table below states each type and points at where it lives in our flood-watch hunt. Note the one deliberate absence: no REAL value appears anywhere in the hunt, because the gauge logs whole centimetres — choosing the type is part of writing the algorithm, not an afterthought bolted on afterwards.',
  },
  {
    kind: 'table',
    caption: 'The five-type census, with the hunt’s own identifiers as witnesses.',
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
    text: 'The census closes with the three control structures — the only three shapes a flow of control can take. SEQUENCE runs one step after the next, in order: lines 1 and 2 of FLOOD-PEAK, then line 3, are sequence. SELECTION chooses between paths: IF–THEN–ELSE picks between two, and CASE picks among many; line 4’s guard is a selection. ITERATION repeats a body: while–endwhile tests before each pass, repeat–until tests after, and the counted for–to–next runs a body once per value of its counter — line 3’s header is the counted form. Every algorithm in this book, and every program you will ever write, is built from these three structures and nothing else; the proof of that completeness belongs to later courses, but the census itself is examinable now.',
  },
  {
    kind: 'para',
    text: 'Two census details reward a second look. IF–THEN–ELSE and CASE are both selections, but they earn their keep differently: a two-way question — was the reading beaten? — is an IF, while a many-way question — which month is this? — is a CASE, one branch per named value. And the census’s insistence on self-documenting identifiers is not style-point scoring; it is correctness engineering, because an identifier is the one part of a program a reader meets before any comment. The hunt could have been written with single letters, and the engine would close at the same 88 at position 5; the reader, however, would have to reconstruct what every letter meant, and exams time exactly that reconstruction. Choose names that make the trace table’s header self-explaining, and half the documentation writes itself.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The mark scheme’s own words',
    text: '9618 mark schemes reward the census’s exact vocabulary: a question asking you to state the data type of a variable expects one of the five names above; a question asking you to complete a trace table expects columns headed by identifiers, one row per iteration, values carried per row. The IB DP’s pseudocode paper leans on the same three control structures. Write the census names, not paraphrases — ‘decision diamond’ not ‘the pointy box’, ‘BOOLEAN’ not ‘true-or-false type’.',
  },
  { kind: 'heading', text: 'The flowchart census: control flow drawn for the eye' },
  {
    kind: 'para',
    text: 'A flowchart draws an algorithm instead of writing it: each kind of step gets its own shape, and arrows carry the order of execution. The census is six symbols, and mark schemes expect all six by name. The TERMINAL is the rounded rectangle, and it starts and stops the flow — START and STOP. The PROCESS is the plain rectangle: assignment and computation live here. INPUT/OUTPUT is the parallelogram, the only slanted shape in the set — data crossing the boundary of the procedure. The DECISION is the diamond: one flow in, exactly two flows out, with the question written inside and the exits labelled. FLOW LINES are the arrows themselves, drawn downward or rightward by convention. The CONNECTOR is a small circle: when a chart breaks across pages or walls, the flow enters a labelled circle and continues from its twin.',
  },
  {
    kind: 'para',
    text: 'The hunt flowcharted uses five of the six — the connector only earns its keep when a chart must break, and ours fits one page. Follow the walk in the figure below. The READ parallelogram takes the seven readings; the first process crowns R[1]; the guard diamond asks whether passes remain; the comparison diamond asks whether the new reading beats the champion; the update process rewrites it when the answer is yes; the loop-back lane returns the flow to the guard; and when the passes are exhausted, the exit lane falls to the OUTPUT parallelogram and the STOP terminal. Every symbol maps onto a pseudocode construct — the diamonds are the selection and the loop’s test, the rectangles are the assignment lines, the vertical run is the sequence — which is precisely why the two notations translate so cleanly, as the next sections show.',
  },
  {
    kind: 'para',
    text: 'Two drawing conventions keep a chart honest. Flow lines run downward or rightward by default — the reading order of the page — so a leftward or upward run must be a deliberate loop-back, as ours is, and never an accident of layout. And the connector exists for a real physical reason: a chart that outgrows its page breaks its flow lines, and the small labelled circles record where the broken flow continues — enter circle a on one page, resume from circle a on the next. Our one-page hunt needs no connector, which is itself the honest lesson: symbols earn their place by doing work, not by filling a census checklist.',
  },
  {
    kind: 'figure',
    caption: 'The maximum hunt flowcharted with the census symbols: START and STOP terminals (rounded), the READ parallelogram carrying the seven readings, process rectangles for the initialisation, the counter and the update, two decision diamonds — the loop guard i ≤ 7 and the comparison R[i] > best — labelled flow lines with the loop-back lane, and the OUTPUT parallelogram. The run closes at best = 88, position 5.',
    svg: alg15FlowchartCensusSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. The hunt flowcharted — one pass on foot',
    steps: [
      'Take: execution begins at the START terminal and reaches the READ parallelogram, which hands the run the seven readings R = [23, 71, 45, 9, 88, 56, 34].',
      'So, the first process rectangle crowns the champion: best = R[1] = 23 and bestPos = 1, and the second process sets the counter i = 2.',
      'Now, the guard diamond asks whether i ≤ 7 — with i = 2 the answer is yes, so the flow drops into the comparison diamond, which asks whether R[2] beats the champion, that is whether 71 > 23.',
      'Check: the answer is yes, so the flow follows the yes branch into the update process: best = 71 and bestPos = 2 — the first of the walk’s two updates.',
      'Hence: the increment process sets i = 3 and the loop-back lane returns the flow to the guard — one whole pass of the loop is now on paper, five readings remain, and repeating the walk five more times closes the run at best = 88 at position 5.',
    ],
    answer: 'after one pass: best = 71, bestPos = 2, i = 3, and the flow is back at the guard.',
  },
]
