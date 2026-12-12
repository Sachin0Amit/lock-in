import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE CATCH-OR-DECLARE GATE: the compiler at the door.  */
/* The checked path must pass through one of two doors — catch or       */
/* declare — and the bare third option is a compile error; the          */
/* unchecked path passes the gate free, compiles, and dies at run time  */
/* when thrown.                                                         */
/* ------------------------------------------------------------------ */

function jav51GateSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 510" role="img" aria-label="The catch-or-declare gate. A method calls refund of 0 on the checked path: the compiler offers door 1, catch — wrap the call in try and catch RefundDeniedException, and it compiles with the handler ready; door 2, declare — add throws RefundDeniedException to your own header, and it compiles with the exception travelling upward; door 3, do nothing — call it bare, and the compile fails: unhandled checked exception. On the unchecked path, a loop asks for index 5 of the length-5 ratings board: no door is demanded, the compiler waves the call through, it compiles — and at run time, if thrown, the thread halts and the console prints ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5.">`)
  parts.push(`<defs><marker id="jav51cArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the catch-or-declare gate — one compiler, two very different paths</text>`)
  // lane 1 — the checked path
  parts.push(`<text x="400" y="48" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">THE CHECKED PATH — RefundDeniedException, extends Exception</text>`)
  parts.push(`<rect x="24" y="62" width="160" height="64" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="104" y="86" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">a method calls</text>`)
  parts.push(`<text x="104" y="104" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">refund(0) — the day</text>`)
  parts.push(`<text x="104" y="120" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">of departure, bare</text>`)
  parts.push(`<line x1="184" y1="94" x2="236" y2="94" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav51cArrow)"/>`)
  // the gate — the compiler
  parts.push(`<rect x="240" y="56" width="72" height="384" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2.0"/>`)
  parts.push(`<text x="276" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">the</text>`)
  parts.push(`<text x="276" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">compiler</text>`)
  // door 1 — catch
  parts.push(`<line x1="312" y1="92" x2="346" y2="92" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav51cArrow)"/>`)
  parts.push(`<rect x="350" y="62" width="230" height="60" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="465" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">door 1 — CATCH</text>`)
  parts.push(`<text x="465" y="100" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">try { desk.refund(0); }</text>`)
  parts.push(`<text x="465" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">catch (RefundDeniedException e)</text>`)
  parts.push(`<line x1="580" y1="92" x2="616" y2="92" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav51cArrow)"/>`)
  parts.push(`<rect x="620" y="62" width="156" height="60" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="698" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">COMPILES</text>`)
  parts.push(`<text x="698" y="100" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the handler runs</text>`)
  parts.push(`<text x="698" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">when the refusal flies</text>`)
  // door 2 — declare
  parts.push(`<line x1="312" y1="162" x2="346" y2="162" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav51cArrow)"/>`)
  parts.push(`<rect x="350" y="132" width="230" height="60" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="465" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">door 2 — DECLARE</text>`)
  parts.push(`<text x="465" y="170" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">add throws RefundDeniedException</text>`)
  parts.push(`<text x="465" y="186" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">to your own header</text>`)
  parts.push(`<line x1="580" y1="162" x2="616" y2="162" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav51cArrow)"/>`)
  parts.push(`<rect x="620" y="132" width="156" height="60" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="698" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">COMPILES</text>`)
  parts.push(`<text x="698" y="170" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the exception travels</text>`)
  parts.push(`<text x="698" y="186" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">upward to a caller</text>`)
  // door 3 — do nothing
  parts.push(`<line x1="312" y1="226" x2="346" y2="226" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav51cArrow)"/>`)
  parts.push(`<rect x="350" y="196" width="230" height="60" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="465" y="216" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">door 3 — DO NOTHING</text>`)
  parts.push(`<text x="465" y="234" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">call it bare — no try, no throws</text>`)
  parts.push(`<text x="465" y="250" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">hope the caller handles it</text>`)
  parts.push(`<line x1="580" y1="226" x2="616" y2="226" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav51cArrow)"/>`)
  parts.push(`<rect x="620" y="196" width="156" height="60" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="698" y="216" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">COMPILE ERROR</text>`)
  parts.push(`<text x="698" y="234" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the unhandled</text>`)
  parts.push(`<text x="698" y="250" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">checked exception</text>`)
  // lane 2 — the unchecked path
  parts.push(`<text x="400" y="274" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">THE UNCHECKED PATH — RatingBugException · the index-5 walk</text>`)
  parts.push(`<rect x="24" y="288" width="160" height="76" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="104" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the loop asks for</text>`)
  parts.push(`<text x="104" y="328" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">index 5 of the</text>`)
  parts.push(`<text x="104" y="344" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">length-5 ratings</text>`)
  parts.push(`<text x="104" y="360" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">board</text>`)
  parts.push(`<line x1="184" y1="326" x2="236" y2="326" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav51cArrow)"/>`)
  parts.push(`<line x1="312" y1="326" x2="346" y2="326" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav51cArrow)"/>`)
  parts.push(`<rect x="350" y="296" width="230" height="60" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="465" y="316" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">no door demanded</text>`)
  parts.push(`<text x="465" y="334" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the compiler waves</text>`)
  parts.push(`<text x="465" y="350" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the call through</text>`)
  parts.push(`<line x1="465" y1="356" x2="465" y2="364" stroke="#dc2626" stroke-width="1.5" marker-end="url(#jav51cArrow)"/>`)
  parts.push(`<rect x="350" y="368" width="426" height="72" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="563" y="390" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">RUN TIME, if thrown — the thread halts; the console prints:</text>`)
  parts.push(`<text x="563" y="410" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">ArrayIndexOutOfBoundsException:</text>`)
  parts.push(`<text x="563" y="428" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">Index 5 out of bounds for length 5</text>`)
  // the law strip
  parts.push(`<rect x="24" y="452" width="752" height="48" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="472" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">checked: catch or declare — the compiler refuses the third option</text>`)
  parts.push(`<text x="400" y="492" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">unchecked: the compiler trusts you — the run time does not</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure A — THE MULTI-CATCH BENCH: two unrelated types      */
/* joining through the pipe into one handler.                          */
/* ------------------------------------------------------------------ */

function jav51BenchSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 320" role="img" aria-label="The multi-catch bench. Two type plates join through a pipe into one handler. RefundDeniedException extends Exception, checked, recoverable — the member can rebook. RatingBugException extends RuntimeException, unchecked, a programming error. The pipe joins them into one clause: catch (RefundDeniedException | RatingBugException e) — one handler, two types, one body, and the variable e is implicitly final. The pipe joins types that are not subclasses of one another; a parent and its child in one clause is refused as redundant.">`)
  parts.push(`<text x="400" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the multi-catch bench — one handler, two unrelated types</text>`)
  parts.push(`<rect x="40" y="56" width="250" height="84" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="165" y="80" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">RefundDeniedException</text>`)
  parts.push(`<text x="165" y="100" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">extends Exception — CHECKED</text>`)
  parts.push(`<text x="165" y="120" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">recoverable — the member can rebook</text>`)
  parts.push(`<rect x="40" y="168" width="250" height="84" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="165" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">RatingBugException</text>`)
  parts.push(`<text x="165" y="212" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">extends RuntimeException — UNCHECKED</text>`)
  parts.push(`<text x="165" y="232" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">a programming error — fix the code</text>`)
  parts.push(`<line x1="290" y1="98" x2="352" y2="138" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<line x1="290" y1="210" x2="352" y2="162" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<circle cx="370" cy="150" r="15" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="370" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#7c3aed">|</text>`)
  parts.push(`<line x1="385" y1="150" x2="406" y2="150" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#jav51cArrow)"/>`)
  parts.push(`<rect x="410" y="108" width="360" height="84" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="590" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">catch (RefundDeniedException | RatingBugException e)</text>`)
  parts.push(`<text x="590" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">ONE handler — two types, one body</text>`)
  parts.push(`<text x="590" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the variable e is implicitly final</text>`)
  parts.push(`<rect x="40" y="260" width="720" height="44" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="278" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the pipe joins types that are not subclasses of one another — never a hierarchy line</text>`)
  parts.push(`<text x="400" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">a parent and its child in one clause is refused — the subclass adds nothing</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure B — THE FIVE STANDARD DOORS: which EJ door for        */
/* which mistake.                                                      */
/* ------------------------------------------------------------------ */

function jav51DoorsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 400" role="img" aria-label="The five standard doors of Effective Java item 72. IllegalArgumentException — a non-null parameter value is inappropriate. IllegalStateException — the object’s state is wrong for this call. NullPointerException — null passed where null is prohibited. IndexOutOfBoundsException — an index parameter is out of range. UnsupportedOperationException — the object does not support the operation. All five hang on the RuntimeException branch, unchecked every one; reach for these before inventing your own, when the documented meaning fits.">`)
  parts.push(`<text x="400" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the five standard doors — reach for these before inventing your own</text>`)
  const doors = [
    ['IllegalArgumentException', 'a non-null parameter value is inappropriate'],
    ['IllegalStateException', 'the object’s state is wrong for this call'],
    ['NullPointerException', 'null passed where null is prohibited'],
    ['IndexOutOfBoundsException', 'an index parameter is out of range'],
    ['UnsupportedOperationException', 'the object does not support the operation'],
  ]
  for (let i = 0; i < doors.length; i++) {
    const y = 50 + i * 58
    parts.push(`<rect x="40" y="${y}" width="280" height="50" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
    parts.push(`<text x="180" y="${y + 30}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">${doors[i][0]}</text>`)
    parts.push(`<rect x="330" y="${y}" width="430" height="50" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.0"/>`)
    parts.push(`<text x="545" y="${y + 30}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${doors[i][1]}</text>`)
  }
  parts.push(`<rect x="40" y="348" width="720" height="40" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="364" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">all five hang on the RuntimeException branch — unchecked, every one</text>`)
  parts.push(`<text x="400" y="382" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">EJ item 72: favor the standard exceptions — when the documented meaning fits</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks51c: Block[] = [
  {
    kind: 'para',
    text: 'The index-5 walk is the shortest famous program in this book. The board holds five ratings in an array of length 5, the honest mean wants every entry visited, and the loop is drafted with the classic fencepost slip — it asks for one index too many. The moment the loop counter reaches 5, the runtime performs the bounds check ch. 2 promised on every array access, finds that 5 is not a legal index into a length-5 array, and throws ArrayIndexOutOfBoundsException with the pinned message: Index 5 out of bounds for length 5. This is your fault in the precise sense the tree assigns: a test could have prevented it, the test was yours to write, and no handler anywhere repairs a wrong question.',
  },
  {
    kind: 'algorithm',
    title: 'The index-5 walk — the bug, and the one-word fix',
    lines: [
      { code: 'int[] board = { 4, 5, 4, 5, 3 };', note: 'the ratings census — a length-5 array' },
      { code: 'int sum = 0;', note: 'the honest mean wants every entry' },
      { code: 'for (int i = 0; i <= 5; i++) {', note: 'the fencepost slip — one index too many' },
      { code: '  sum += board[i];', note: 'at i = 5 the bounds check refuses' },
      { code: '}', note: 'the loop never finishes; the mean never comes' },
      { code: 'for (int i = 0; i < 5; i++) {', note: 'the fix — one character: the test was yours to write' },
      { code: '  sum += board[i];', note: 'indexes 0 through 4 — the honest walk, sum 21' },
      { code: '}', note: 'now the mean exists: 21 divided by 5 is 4.2' },
    ],
    note: 'The pinned refusal at run time reads: ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5. Notice what the message carries — the failing index and the actual bound, exactly the failure-capture information Effective Java’s item 75 asks standard exceptions to include.',
  },
  {
    kind: 'para',
    text: 'Now the half of the rule that startles every newcomer: the compiler says nothing about any of this. ArrayIndexOutOfBoundsException descends from RuntimeException, so it is unchecked — the catch-or-declare rule does not apply, and the loop above compiles without a murmur. The compiler is not being careless; it is being consistent. Checked exceptions are the ones the language promises to police because the caller might recover; unchecked exceptions are the ones it deliberately leaves alone, because the failure is a bug in the code and the honest fix is a better test, not a handler. The pinned verdict says it flat: an unhandled unchecked exception compiles and dies at run time. The compiler trusts you; the run time does not.',
  },
  {
    kind: 'para',
    text: 'When the unchecked exception is thrown and no handler waits anywhere down the stack, the thread halts and the console receives the stack trace — and learning to read that trace is a survival skill, not a formality. The top line names the exception class and its message: here, ArrayIndexOutOfBoundsException followed by Index 5 out of bounds for length 5, which alone tells you the failing index and the true length. Below the top line, the frames name each method that was on the stack, innermost first, with file and line numbers — the failure’s travel diary from the throw to the deepest caller. The trace is a friend wearing a frightening costume: it is not the program dying at random, it is the machine telling you exactly which question was wrong.',
  },
  {
    kind: 'table',
    caption: 'The index-5 refusal, read line by line — what the console actually prints when the walk goes one step too far.',
    head: ['The line of the trace', 'What it says here', 'Why it matters'],
    rows: [
      ['the type line', 'ArrayIndexOutOfBoundsException', 'the runtime’s own class for the bounds refusal — under RuntimeException, unchecked'],
      ['the message', 'Index 5 out of bounds for length 5', 'the failing index and the real bound — failure capture, the item 75 standard'],
      ['the frames below', 'the method names and line numbers, innermost first', 'the path the failure travelled — start reading at the top frame'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The catch-or-declare gate. On the checked path, a method calling refund(0) faces the compiler with exactly two legal doors: catch the advertised RefundDeniedException in a try block, or declare it on the caller’s own header — the bare third option is a compile error. On the unchecked path, the index-5 walk passes the same gate free, compiles, and dies at run time when thrown, printing the pinned refusal.',
    svg: jav51GateSvg(),
  },
  {
    kind: 'table',
    caption: 'The compile-verdict census — what happens to each unhandled situation when the compiler reads the file.',
    head: ['The situation', 'The kind', 'Left unhandled, the verdict'],
    rows: [
      ['a bare call to refund(0) — or refund(8)', 'checked — RefundDeniedException', 'compile error, at the call site, in writing'],
      ['the bare call wrapped in a catch of the right type', 'checked, handled', 'compiles — the handler runs if the refusal flies'],
      ['the caller adds throws RefundDeniedException instead', 'checked, declared', 'compiles — the failure travels upward to a higher caller'],
      ['the index-5 loop on the length-5 board', 'unchecked — ArrayIndexOutOfBoundsException', 'compiles — dies at run time if the walk reaches index 5'],
      ['the ratings helper that throws RatingBugException', 'unchecked — the club’s own class', 'compiles — a programming error; the fix is code, not a handler'],
    ],
  },
  {
    kind: 'para',
    text: 'Both halves of the census are now priced on the club’s ledger, and the pattern worth carrying forward is the asymmetry itself. The checked half buys safety with ceremony: every throws clause ripples upward, every caller writes either a handler or a declaration, and the compiler audits it all forever after. The unchecked half buys brevity with trust: nothing ripples, nothing is audited, and the payment arrives at run time, in full, with a stack trace attached. Neither half is a mistake — they are two different bets about who will fix what, and the club has now made both bets on purpose: the refund desk bets the caller can rebook, the ratings board bets the programmer can write the honest test.',
  },
  {
    kind: 'heading',
    text: 'The craft close: one handler, a chained cause, five standard doors',
  },
  {
    kind: 'para',
    text: 'The season report wants to print one honest sentence whether the refund desk refused a seat or the ratings board betrayed a bug — one response, two unrelated failure types. Java 7’s multi-catch is drafted for exactly this: a single catch clause naming both types, joined by a pipe — catch (RefundDeniedException | RatingBugException e). The clause is one handler, not two: one body, one response, executed when either type flies. The pipe has a law of its own — it joins types that are not subclasses of one another, because a parent and its child in one clause would be redundant: the parent alone already matches both. And the multi-catch variable is implicitly final: e is handed to the body for reading, not for reassignment — the compiler enforces that too, because letting you swap the exception mid-handler would let you lie about what was caught.',
  },
  {
    kind: 'algorithm',
    title: 'The multi-catch at the season desk — one response, either door',
    lines: [
      { code: 'try {', note: 'two unrelated failures live in this one block' },
      { code: '  int back = desk.refund(0);', note: 'the refusal door — checked, declared on refund' },
      { code: '  Ratings.check(board);', note: 'the bug door — throws RatingBugException on a corrupt board' },
      { code: '  System.out.println(back);', note: 'reached only when neither door opens' },
      { code: '} catch (RefundDeniedException | RatingBugException e) {', note: 'ONE handler — two unrelated types, joined by the pipe' },
      { code: '  System.out.println("the season report: " + e.getMessage());', note: 'the one response, either way' },
      { code: '}', note: 'e is implicitly final — read it, do not reassign it' },
    ],
    note: 'The two named types are not in any subclass line with each other — RefundDeniedException hangs under Exception, RatingBugException under RuntimeException — which is precisely what the pipe demands. One clause, one body, one message printed for either failure: the desk’s single honest sentence.',
  },
  {
    kind: 'para',
    text: 'The second piece of craft answers a subtler question: what happens when a low-level failure must cross into a high-level class. The seat-release subsystem fails with its own exception — the van manifest says the van is full, a state failure — but the caller up at the booking desk should not have to know the manifest’s vocabulary; the caller speaks RefundDeniedException. Exception chaining lets the desk catch the low-level failure, wrap it in its own high-level type, and rethrow — new RefundDeniedException("seat 500 lost: the van is full", cause) — with the original exception attached as the cause. The high-level type is what the caller catches; the layered story stays one call away, through getCause(). Nothing is lost in the translation, and nothing low-level leaks into the caller’s vocabulary — the wrap is the honest translation, and the cause is the receipt.',
  },
  {
    kind: 'algorithm',
    title: 'The chained cause — wrap at the boundary, read through getCause',
    lines: [
      { code: 'try {', note: 'the subsystem boundary — the van manifest lives below' },
      { code: '  van.release(seat);', note: 'throws IllegalStateException: the van is full' },
      { code: '} catch (IllegalStateException cause) {', note: 'catch the low-level failure — and name it cause' },
      { code: '  throw new RefundDeniedException(', note: 'rethrow in the desk’s own vocabulary' },
      { code: '      "seat 500 lost: the van is full", cause);', note: 'the chained wrap — message plus cause' },
      { code: '}', note: 'the caller catches the high level; the cause rides along' },
      { code: '', note: '' },
      { code: '// up at the caller, the layered story:', note: 'the receipt, read on demand' },
      { code: '//   e.getMessage()      — seat 500 lost: the van is full', note: 'the high-level story' },
      { code: '//   e.getCause().getMessage() — the manifest’s own words', note: 'the low-level cause, one call away' },
    ],
    note: 'Chaining is the craft the ground book recommends over copying message text into a new exception: wrap the cause, and let getCause carry the layered story. The printed stack trace of a chained exception even names the cause in its own frame — the diagnosis keeps every layer.',
  },
  {
    kind: 'table',
    caption: 'The five Effective Java verdicts this lesson cashes — the craft close, in one census.',
    head: ['The item', 'The verdict', 'The club’s witness'],
    rows: [
      ['item 69', 'exceptions only for exceptional conditions — never ordinary control flow', 'the refund at three days is an ordinary return; only the day of departure is exceptional'],
      ['item 70', 'checked exceptions for recoverable conditions, runtime exceptions for programming errors', 'RefundDeniedException — rebook; RatingBugException — fix the code'],
      ['item 72', 'favor the standard exceptions before inventing your own', 'the van-full state failure is an IllegalStateException, not a new class'],
      ['item 75', 'include failure-capture information in the detail message', 'Index 5 out of bounds for length 5 — the index and the bound, in the message'],
      ['item 77', 'never ignore exceptions — the empty catch block is priced', 'the silenced refusal below lets the member think the refund is coming'],
    ],
  },
  {
    kind: 'para',
    text: 'The five standard doors deserve their own walk, because item 72’s census is a standing exam question wearing five familiar names: IllegalArgumentException, for a non-null parameter value that is inappropriate — the caller who passes a negative seat count into the DayTrip cost arithmetic the ch. 4 book priced. IllegalStateException is the next: the receiving object’s state is wrong for the call — the ledger consulted before its season was opened. NullPointerException: null passed in a parameter where null is prohibited — the forgotten member reference. IndexOutOfBoundsException: an index parameter out of range — the index-5 walk’s standard face, which is why the runtime’s own message reads the way it does. UnsupportedOperationException: the object does not support the attempted operation — the append-only trip log asked to delete an entry. All five descend from RuntimeException — unchecked, every one — and the verdict is to reach for them before inventing a sixth class, because familiar exceptions make APIs easier to learn and programs easier to read.',
  },
  {
    kind: 'para',
    text: 'One more verdict closes the census, and it is the one the season actually paid for. A caller on deadline meets the compiler’s demand for a handler, sighs, and writes the shortest legal catch clause in the language — an empty one. The compile passes; the exception is caught; nothing happens. Effective Java’s item 77 prices this honestly: an empty catch block defeats the purpose of exceptions, which is to force you to handle exceptional conditions — ignoring one is like ignoring a fire alarm and turning it off so no one else hears it either. The member is told nothing; the rebooking never happens; the program continues silently in the face of error and fails later, at a point bearing no visible relation to the cause. If ignoring truly is correct — and it almost never is — the craft demands a comment saying why, and a variable named ignored to confess it in writing.',
  },
  {
    kind: 'algorithm',
    title: 'The empty catch, priced — and the honest repair',
    lines: [
      { code: 'try {', note: 'the deadline version — it compiles, and that is all it does' },
      { code: '  int back = desk.refund(0);', note: 'the day of departure — the refusal is coming' },
      { code: '  System.out.println(back);', note: 'never reached, but the compiler is satisfied elsewhere' },
      { code: '} catch (RefundDeniedException e) {', note: 'the door is taken — technically' },
      { code: '}', note: 'the empty catch — the fire alarm, silenced' },
      { code: '', note: '' },
      { code: '// the honest repair:', note: 'the recovery the checked door forced you to think about' },
      { code: '} catch (RefundDeniedException e) {', note: 'the same clause, doing its job' },
      { code: '  System.out.println("refund refused: " + e.getMessage());', note: 'say it — the member deserves the news' },
      { code: '  // offer the rebooking: the next departure has seats', note: 'and a comment is not optional if you truly must stay silent' },
      { code: '}', note: 'caught, answered, priced' },
    ],
    note: 'The empty catch is the one failure mode the checked system itself cannot prevent — the compiler can force the door open, but it cannot force anyone to walk through it. That is why item 77 exists, and why the review questions below keep asking what the handler should do, not merely whether one compiles.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Multi-catch clause',
        def: 'A single catch clause naming two or more unrelated exception types, joined by pipes: catch (RefundDeniedException | RatingBugException e). One handler, one body — and the variable is implicitly final.',
      },
      {
        term: 'Exception chaining',
        def: 'Wrapping a low-level exception as the cause of a high-level one — new RefundDeniedException("seat 500 lost: the van is full", cause) — so the caller catches the vocabulary it knows and reads the layered story through getCause().',
      },
      {
        term: 'Cause',
        def: 'The original, lower-level exception carried inside the exception rethrown at a subsystem boundary. It rides along, appears in the stack trace, and answers to getCause() — never lost, never the primary.',
      },
      {
        term: 'Standard exceptions',
        def: 'The five doors of Effective Java’s item 72 — IllegalArgumentException, IllegalStateException, NullPointerException, IndexOutOfBoundsException, UnsupportedOperationException — all unchecked, all to be favored before inventing a new class.',
      },
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. Predict the compile verdict on five unhandled calls',
    steps: [
      'Take the caller as drafted: one method, no try block anywhere inside it, no throws clause on its header. The compiler reads the file with one question for every checked door — where is your handler or your declaration? — and with no question at all for the unchecked ones.',
      'So, the first draft, desk.refund(8); written bare: the throws clause on refund advertises RefundDeniedException, and the compiler treats every call as a possible throw whatever the argument says — the clause is the contract, not the calendar. The verdict is a compile error, even though eight days would never actually refuse.',
      'Now, the second and third drafts: desk.refund(0); inside a try whose catch names RefundDeniedException compiles — the catch door — and at run time the refusal flies and the handler runs; the same call in a method that declares throws RefundDeniedException on its own header also compiles — the declare door — and the failure travels upward to that method’s callers instead.',
      'Check the fourth draft, the ratings loop for (int i = 0; i <= 5; i++) sum += board[i];: the walk can throw only ArrayIndexOutOfBoundsException, a RuntimeException — unchecked — so the compiler waves it through and the verdict is: compiles. At run time the thread halts at i = 5 with the pinned refusal on the console.',
      'Hence the fifth draft is the trap that grades the whole lesson: desk.refund(0); wrapped in a try whose catch names only RatingBugException. The clause is legal, the try is legal — but the checked RefundDeniedException is still unhandled, so the verdict is a compile error. The catch door was open, but it was open to the wrong house.',
    ],
    answer: 'Draft 1: compile error — the clause, not the argument. Draft 2: compiles, handler runs. Draft 3: compiles, the failure travels upward. Draft 4: compiles — dies at run time at index 5. Draft 5: compile error — the catch names the wrong type.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCA lens — three standing question shapes',
    text: 'First, hierarchy trivia: which class extends which — Error and Exception under Throwable, RuntimeException under Exception, everything else checked. Second, the predict-the-compile: a bare call to a checked-throwing method fails the compile regardless of the argument, while an unchecked-throwing loop compiles and dies at run time. Third, standard-exception recognition: given a mistake — a null parameter, an out-of-range index, a wrong-state call, an unsupported operation — name the door from the item 72 census. All three shapes are drilled in the quiz and exercises below, because all three are what the registers actually ask.',
  },
  {
    kind: 'para',
    text: 'One cross-reference before the quiz. The Operating Systems volume on this shelf owns the THEORY of abrupt control transfer — signals, interrupts, the hardware origins of the idea that a running computation can be diverted to a handler and told why. This chapter owns the Java of it: the throw, the catch, the gate the compiler keeps. And the next lesson in this chapter owns the biggest checked family of all: the roster file. Lesson 5.2 reads roster.txt — the five member lines whose fees sum to 10,400 with the honest mean 2,080 — through the I/O doors, every one of which declares the checked IOException; there the old try/finally way, the try-with-resources way, the reverse close order and the suppressed exception are priced on the same ledger this lesson built. The ch. 2 Scanner and printf census rides forward into it, and the refund desk’s rule rides along: catch or declare, in writing, at compile time.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What the two club classes teach together',
    text: 'RefundDeniedException and RatingBugException are deliberately identical in craft and opposite in meaning: both carry a detailed message, both hand it to super, and the single word that differs — Exception versus RuntimeException — flips the compiler’s entire verdict. That is the lesson’s one-sentence summary: the branch you choose is the bet you make. Choose the checked branch when the caller can recover, and the compiler becomes your enforcer; choose the unchecked branch when the failure is a bug, and the run time becomes your examiner. Everything else — the multi-catch, the chained cause, the five standard doors — is craft riding on that one decision.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The exception hierarchy census — which statement is the true one?',
        options: [
          'Throwable splits directly into Error and RuntimeException, and Exception hangs below RuntimeException',
          'Exception splits into Error and RuntimeException, so every Error is also an Exception',
          'Every class below Exception is checked — RuntimeException included — and the compiler demands a handler for all of them',
          'Throwable splits into Error and Exception; Exception splits into RuntimeException and the checked rest; Error and RuntimeException are the unchecked half',
          'Error descends from RuntimeException, which is why internal failures count as programming errors',
        ],
        answer: 3,
        explain: 'Right: the tree has Throwable at the root, Error and Exception directly below it, and Exception splitting again into RuntimeException and the checked rest — the JLS calls Error and RuntimeException unchecked and everything else checked. The first option inverts the first split: Exception, not RuntimeException, is Throwable’s direct child. The second option makes Error a child of Exception, but Error and Exception are siblings. The third option misses the whole point of the RuntimeException branch — it is precisely the unchecked Exception, the one the compiler never polices. The fifth option invents a parent link that does not exist: Error hangs directly under Throwable, and its failures are the runtime’s own, not yours.',
      },
      {
        q: 'The club’s refund desk: public int refund(int daysBefore) throws RefundDeniedException, on a Kalsubai seat priced at 500 rupees. A member cancels 3 days before departure. What happens?',
        options: [
          'The method returns 500 — three days out still clears the full window',
          'The method throws RatingBugException — a programming error on the desk’s side',
          'The method returns 250 — the half window, 50 percent of the 500-rupee seat',
          'The method returns 0 quietly — no rupees back, and the caller is none the wiser',
          'The method does not compile — a throws clause may only name unchecked classes',
        ],
        answer: 2,
        explain: 'Right: the pinned refund walk prices three days out in the half window — 50 percent of 500 is 250 rupees back, a plain return with no exception anywhere. The full window needs more than 7 days, so the first option fails. The second option names the wrong class entirely: RatingBugException is the club’s unchecked programming-error class, and nothing about a three-day cancellation is a bug. The fourth option prices the wrong channel — a quiet zero is exactly the return-code ambiguity this chapter retired, and in any case three days pays 250, not nothing. The fifth option inverts the rule: the throws clause exists precisely to name checked classes like RefundDeniedException, which extends Exception.',
      },
      {
        q: 'A method body calls refund(0) — whose header declares throws RefundDeniedException — with no try block around the call and no throws clause on the caller’s own header. The verdict?',
        options: [
          'A compile error — the unhandled checked exception fails the compile: catch it or declare it',
          'It compiles, and dies at run time when the refusal is thrown',
          'It compiles, and the call quietly returns -1 when the refusal happens',
          'It compiles, and the JVM converts the refusal into an Error at the boundary',
          'It compiles with a warning, exactly the way a raw type warned in ch. 4',
        ],
        answer: 0,
        explain: 'Right: the pinned compiler census is unambiguous — an unhandled checked exception is a compile error, reported at the call site, and the caller must take one of the two doors: catch or declare. The second option describes the unchecked fate, which does not apply to a class extending Exception. The third option is the return-code world the chapter priced and retired at dawn. The fourth option invents a conversion that does not exist — Error is the runtime’s own branch and never a destination for your exceptions. The fifth option confuses two different compiler behaviors: ch. 4’s raw type drew a warning, but an unhandled checked exception is a hard error, not advice.',
      },
      {
        q: 'The multi-catch clause catch (RefundDeniedException | RatingBugException e) — which statement is true?',
        options: [
          'It declares two handlers, one per type, that merely share a spelling',
          'The pipe requires the two types to sit in one subclass line — a parent and its child',
          'The variable e may be freely reassigned inside the handler body',
          'It compiles only because RefundDeniedException is the superclass of RatingBugException',
          'It is ONE handler for TWO unrelated types — and each named type must not be a subclass of the other',
        ],
        answer: 4,
        explain: 'Right: the pinned verdict — one handler, two unrelated types, the pipe never a hierarchy. One clause, one body, one response when either type flies. The first option miscounts: it is a single catch clause with a single body, not two handlers. The second option inverts the pipe’s law: the feature exists precisely for types that are not subclasses of one another, and a parent with its child in one clause is refused as redundant. The third option misses the implicit final: e is read-only in a multi-catch, precisely so the handler cannot lie about what it caught. The fourth option invents a hierarchy link — RefundDeniedException extends Exception, RatingBugException extends RuntimeException, and neither is the other’s ancestor.',
      },
      {
        q: 'Effective Java’s item 70 verdict on choosing the kind of throwable: a condition the caller can reasonably be expected to recover from — the member can rebook the next departure — should be signalled by —',
        options: [
          'an Error subclass — recovery is exactly what the Error branch is for',
          'a checked exception — it forces the caller to confront the recovery path: catch or declare',
          'a runtime exception — programming errors are the recoverable ones',
          'no throwable at all — a distinguished return value such as -1',
          'a runtime exception, because checked exceptions are never worth their burden',
        ],
        answer: 1,
        explain: 'Right: item 70’s cardinal rule — checked exceptions for conditions from which the caller can recover, runtime exceptions for programming errors — and a forced confrontation is the point: the throws clause makes the rebooking question un-skippable. The Error branch is the runtime’s own collapse, never a recovery door, so the first option fails. The third option swaps the two halves of the verdict: runtime exceptions signal bugs, the fix for which is code. The fourth option re-opens the return-code world priced at dawn — the magic number is ambiguous and the check is forgettable. The fifth option states a real controversy but not the verdict: the burden of a checked exception is the price of forced recovery, and item 70 keeps it exactly when recovery is real.',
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
            q: 'Walk the club’s 2026 refund rule on the 500-rupee Kalsubai seat through all three windows. The desk’s method is declared public int refund(int daysBefore) throws RefundDeniedException, its two percent windows come from ch. 4’s Refundable default — more than 7 days out pays 100 percent, a week or less pays 50 — and the 2026 rule adds a refusal floor: the day of departure itself. (a) What does refund(8) return? (b) What does refund(3) return? (c) What does refund(0) do, and what exactly does the caller face because of it?',
            solution: [
              'Take the ladder as the desk prices it: two percent windows inherited from the Refundable default, and one refusal floor the 2026 rule added at zero days — the day the van leaves.',
              'So, refund(8): the test is 8 greater than 7, the percent is 100, and the rupees back are $500 \\times 100/100 = 500$ — an ordinary return, nothing thrown.',
              'Now, refund(3): the test is 3 greater than 7, false, the percent is 50, and the rupees back are $500 \\times 50/100 = 250$ — again an ordinary return, no exception in sight.',
              'Check, refund(0): the day of departure — the refusal floor. The method does not return; it throws the checked RefundDeniedException, the van leaves, the seat is released, and no rupees come back.',
              'Hence the caller faces the catch-or-declare rule on every call — the failure door is advertised in the header, so every caller must either catch the refusal or declare it upward, at compile time, in writing.',
            ],
            answer: 'refund(8) returns 500; refund(3) returns 250; refund(0) throws the checked RefundDeniedException — the van leaves, the seat released, no rupees back — and every caller must catch or declare it.',
          },
          {
            q: 'Classify the six names of the hierarchy census: Throwable, Error, Exception, RuntimeException, RefundDeniedException, RatingBugException. For each, give its parent and the verdict — checked or unchecked — and one sentence on whose failure it represents.',
            solution: [
              'Take the tree from the root down: Throwable is the root itself, the ancestor of everything thrown; it is neither checked nor unchecked, it is the whole family.',
              'So, Error and Exception are Throwable’s two direct children: Error is unchecked — the runtime’s internal failures and resource exhaustion, never a door your code opens; Exception is the branch your code lives in.',
              'Now, under Exception come the two halves: RuntimeException, unchecked — your fault, a programming error like a bad cast, an out-of-bounds index or a null dereference; and the checked rest — a bad thing happened to an otherwise good program, the environment failed.',
              'Check the club’s classes against the branches: RefundDeniedException extends Exception, so it is checked — a recoverable refusal, the member can rebook; RatingBugException extends RuntimeException, so it is unchecked — a programming error whose fix is code, not a handler.',
              'Hence the one-line census: Throwable the root · Error unchecked, not yours · Exception the split · RuntimeException unchecked, yours · RefundDeniedException checked and recoverable · RatingBugException unchecked and a bug.',
            ],
            answer: 'Throwable — the root; Error — child of Throwable, unchecked, the runtime’s own; Exception — child of Throwable, the code’s branch; RuntimeException — child of Exception, unchecked, your fault; RefundDeniedException — checked, recoverable; RatingBugException — unchecked, a programming error.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Predict the compile verdict on four drafts of a caller, given refund’s header throws RefundDeniedException. (a) A method that calls desk.refund(3); bare — no try, no throws. (b) The same call wrapped in a try whose catch names RefundDeniedException. (c) A method whose own header declares throws RefundDeniedException and which calls desk.refund(0); bare. (d) The draft from (b) with the catch clause left empty. For each: does it compile, and what happens?',
            solution: [
              'Take the gate as the rule: the compiler asks one question of every call to a checked-throwing method — where is your handler or your declaration? — and reads the clause, never the argument.',
              'So, draft (a) fails the compile: the bare call leaves the advertised RefundDeniedException unhandled, and the three-day argument changes nothing — the compiler enforces possibility, not prediction.',
              'Now, draft (b) compiles — the catch door is taken; at run time the three-day call simply returns 250, so the handler stands ready and never runs.',
              'Check draft (c): it compiles too — the declare door — and the failure, if the day-of-departure call flies, travels upward out of this method to whatever called it, which must then face the same rule.',
              'Hence draft (d) also compiles — the door is technically taken — but Effective Java’s item 77 prices the empty body: the refusal is silenced, the member is told nothing, and the failure resurfaces later where nobody can trace it.',
            ],
            answer: '(a) Compile error — unhandled checked exception. (b) Compiles; the handler waits but refund(3) returns 250 without incident. (c) Compiles; any refusal travels upward to the caller. (d) Compiles — but the empty catch is the item 77 failure: caught, silenced, never answered.',
          },
          {
            q: 'The ratings census and the walk off its edge. The 2026 board holds the five guide ratings {4, 5, 4, 5, 3} in a length-5 array. (a) Compute the sum and the honest mean. (b) A loop is drafted with the condition i <= 5 to total the board — what exactly happens when it runs? (c) Which kind of exception is this, what did the compiler say about it beforehand, and what is the one-character fix?',
            solution: [
              'Take the census first, the ch. 2 mean craft riding: the entries are 4, 5, 4, 5 and 3, and the sum is $4 + 5 + 4 + 5 + 3 = 21$.',
              'So, the honest mean is $\\frac{21}{5} = 4.2$ — five entries, no rounding, one decimal, the same arithmetic the club has trusted since ch. 2.',
              'Now, the walk: the condition i <= 5 asks the loop to visit indexes 0 through 5, but a length-5 array’s legal indexes stop at 4 — the fifth visit asks index 5, and the runtime’s bounds check refuses: ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5.',
              'Check the classification: ArrayIndexOutOfBoundsException descends from RuntimeException — unchecked — so the compiler said nothing beforehand; the loop compiled cleanly and died at run time the moment i reached 5, the thread halting with the stack trace printed.',
              'Hence the fix is one character, because the failure was yours to prevent: change the condition to i < 5, the honest walk visits indexes 0 through 4, and the sum 21 and the mean 4.2 come out exactly as the census promised.',
            ],
            answer: 'Sum 21, honest mean 4.2; the index-5 walk throws ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5 — unchecked, so it compiled and died at run time; the fix is the condition i < 5.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The season desk wants one honest response whether the refund is refused or the ratings board is corrupt, and it wants the refusal wrapped with its cause preserved. (a) Write the catch clause that handles both RefundDeniedException and RatingBugException in one handler. (b) Explain the pipe’s law — what two kinds of type pair does it refuse, and why? (c) The van-release subsystem fails with IllegalStateException — wrap it in the desk’s vocabulary as a chained RefundDeniedException carrying the message "seat 500 lost: the van is full", and show how the caller reads both layers.',
            solution: [
              'Take the requirement literally: one response for two unrelated failures — a single catch clause naming both types, joined by the pipe: catch (RefundDeniedException | RatingBugException e), with the one response printed inside.',
              'So, the pipe’s law: it joins types that are not subclasses of one another — RefundDeniedException under Exception, RatingBugException under RuntimeException, no shared line below Throwable except the root itself — and it refuses a parent with its child in one clause, because the parent alone already matches both and the union is redundant.',
              'Now, the chaining: at the subsystem boundary, catch the low-level failure and rethrow it wrapped — catch (IllegalStateException cause) { throw new RefundDeniedException("seat 500 lost: the van is full", cause); } — the high-level type for the caller, the original as the attached cause.',
              'Check the caller’s read: e.getMessage() returns the high-level story — seat 500 lost: the van is full — and e.getCause().getMessage() returns the manifest’s own words, the layered story one call away; the stack trace even prints the cause in its own frame, so no layer of the diagnosis is lost.',
              'Hence the bench is honest on both counts: one handler for the two front doors, and one wrapped cause for the depth of the failure — the desk speaks its own vocabulary and keeps the receipt.',
            ],
            answer: 'catch (RefundDeniedException | RatingBugException e) — one handler, the pipe joining types that are not subclasses of one another; the wrap is new RefundDeniedException("seat 500 lost: the van is full", cause), read up top through e.getMessage() and e.getCause().getMessage().',
            figures: [
              {
                caption: 'The multi-catch bench: RefundDeniedException and RatingBugException — unrelated by design — join through the pipe into one handler with one body, the variable e implicitly final; a parent and its child in one clause is refused as redundant.',
                svg: jav51BenchSvg(),
              },
            ],
          },
          {
            q: 'Effective Java’s item 72 census — match each club mistake to its standard door, and say why the standard door beats inventing a new class. (a) A caller passes a negative seat count into the DayTrip cost arithmetic. (b) The ledger is consulted before its season is opened. (c) null is passed where a Member is required. (d) The walk asks for index 5 of the length-5 ratings board. (e) The append-only trip log is asked to delete an entry. Then state which of the five doors are checked, if any.',
            solution: [
              'Take the census one door at a time: (a) a negative seat count is a non-null parameter value that is inappropriate — IllegalArgumentException, the most-reused door of the five.',
              'So, (b) the unopened season is not a bad argument — no argument would have worked while the state is wrong — it is IllegalStateException, the receiving object’s state failing the call.',
              'Now, (c) null where null is prohibited is its own door by convention — NullPointerException — and (d) the index-5 walk is IndexOutOfBoundsException, the standard face the runtime itself wears when the bounds check refuses.',
              'Check, (e) the append-only log asked to delete is UnsupportedOperationException — the object simply does not support the operation, the rarest door of the five.',
              'Hence the why and the census: the standard doors are familiar — programs reading them need no new vocabulary, and the API is easier to learn — and none of the five is checked: all hang on the RuntimeException branch, every one, so the compiler demands no handler for any of them.',
            ],
            answer: 'IllegalArgumentException for the negative seats; IllegalStateException for the unopened ledger; NullPointerException for the prohibited null; IndexOutOfBoundsException for index 5 on length 5; UnsupportedOperationException for the append-only delete; all five are unchecked — RuntimeException branch.',
            figures: [
              {
                caption: 'The five standard doors: each door with its occasion for use — a non-null parameter inappropriate, a state wrong for the call, a prohibited null, an index out of range, an unsupported operation — all five unchecked on the RuntimeException branch.',
                svg: jav51DoorsSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
