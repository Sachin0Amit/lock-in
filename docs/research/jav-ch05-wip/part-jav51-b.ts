import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE REFUND LADDER: the three windows of the club’s  */
/* 2026 refund rule on one 500-rupee Kalsubai seat — 8 days out pays   */
/* the full window (100 percent, 500 back), 3 days out pays the half    */
/* window (50 percent, 250 back), and the day of departure is the      */
/* refusal floor — the checked RefundDeniedException, no rupees back.  */
/* ------------------------------------------------------------------ */

function jav51RefundSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 420" role="img" aria-label="The refund ladder on one 500-rupee Kalsubai seat. The method refund, declared to throw RefundDeniedException, has three windows. A tall emerald bar of height 100 percent is labelled refund of 8 — 8 days before departure, more than 7, the full window, 500 rupees back. A shorter blue bar of 50 percent is labelled refund of 3 — 3 days before departure, a week or less, the half window, 250 rupees back. The third window, refund of 0 — the day of departure — has no bar: a red refusal plate reads REFUSED, no rupees back, throw new RefundDeniedException — the van leaves, the seat is released.">`)
  parts.push(`<text x="400" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the refund ladder — one Kalsubai seat, 500 rupees</text>`)
  parts.push(`<text x="400" y="44" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">public int refund(int daysBefore) throws RefundDeniedException</text>`)
  // the three calls
  parts.push(`<text x="150" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">refund(8)</text>`)
  parts.push(`<text x="400" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">refund(3)</text>`)
  parts.push(`<text x="650" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">refund(0)</text>`)
  parts.push(`<text x="150" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">8 days before departure</text>`)
  parts.push(`<text x="400" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">3 days before departure</text>`)
  parts.push(`<text x="650" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the day of departure</text>`)
  // the full window bar — 100 percent of 160 px
  parts.push(`<rect x="105" y="160" width="90" height="160" rx="4" fill="#059669"/>`)
  parts.push(`<text x="150" y="238" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#ffffff">100</text>`)
  parts.push(`<text x="150" y="258" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">percent</text>`)
  parts.push(`<text x="150" y="284" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">500 back</text>`)
  // the half window bar — 50 percent of 160 px
  parts.push(`<rect x="355" y="240" width="90" height="80" rx="4" fill="#2563eb"/>`)
  parts.push(`<text x="400" y="264" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#ffffff">50</text>`)
  parts.push(`<text x="400" y="284" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">percent</text>`)
  parts.push(`<text x="400" y="306" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">250 back</text>`)
  // the refusal column — no bar, the refusal plate
  parts.push(`<text x="650" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">throw new</text>`)
  parts.push(`<text x="650" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">RefundDeniedException</text>`)
  parts.push(`<rect x="570" y="258" width="160" height="62" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="650" y="282" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">REFUSED</text>`)
  parts.push(`<text x="650" y="302" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">no rupees back</text>`)
  // the baseline
  parts.push(`<line x1="80" y1="320" x2="720" y2="320" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="150" y="344" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">8 days out — more than 7</text>`)
  parts.push(`<text x="150" y="364" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the full window</text>`)
  parts.push(`<text x="400" y="344" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">3 days out — a week or less</text>`)
  parts.push(`<text x="400" y="364" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the half window</text>`)
  parts.push(`<text x="650" y="344" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the van leaves · the seat released</text>`)
  parts.push(`<text x="650" y="364" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">no rupees back — rebook instead</text>`)
  // the law strip
  parts.push(`<rect x="24" y="372" width="752" height="38" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="396" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">two windows from ch. 4’s Refundable default — plus the refusal floor at zero days</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks51b: Block[] = [
  {
    kind: 'heading',
    text: 'Checked, priced: the refund desk and catch-or-declare',
  },
  {
    kind: 'para',
    text: 'The committee meets the morning after Divya’s call and writes the club’s first exception class. The declaration is one line of inheritance and a whole design decision: class RefundDeniedException extends Exception. Choosing Exception — not RuntimeException, not Error — is choosing the checked branch, and the choice is a claim about the caller: a refused refund is a recoverable condition, because the member can rebook the next departure. The desk does not want callers forgetting that the possibility exists; it wants the compiler itself standing at every call site, refusing to look away. That is the entire trade of the checked half of the tree: the class author pays a small declaration tax, and every caller is forced to confront the failure in writing, at compile time, before a single rupee moves.',
  },
  {
    kind: 'algorithm',
    title: 'The club’s own checked class — the two-constructor craft',
    lines: [
      { code: 'public class RefundDeniedException extends Exception {', note: 'the branch choice IS the design decision' },
      { code: '  public RefundDeniedException() {', note: 'the default constructor — the bare refusal' },
      { code: '  }', note: '' },
      { code: '  public RefundDeniedException(String message) {', note: 'the detailed message — the failure story' },
      { code: '    super(message);', note: 'handed up to Throwable, which stores it' },
      { code: '  }', note: '' },
      { code: '}', note: 'two doors in, one checked class out' },
    ],
    note: 'The craft is the standing convention for exception classes: a default constructor and a constructor that carries a detailed message, handed to super. The message is not decoration — Effective Java’s item 75 prices it below: the detail message should capture the failure for later analysis, which means the values that caused it, not prose for the member to read.',
  },
  {
    kind: 'para',
    text: 'Now the desk rewrites the refund method, and the header itself changes shape. The declaration reads: public int refund(int daysBefore) throws RefundDeniedException. The throws clause sits beside the return type, and it is just as much a part of the method’s contract: the return type says what comes back when all goes well, and the throws clause says what can fly out when it does not. A caller reading this header knows, before writing a single line of the call, that the day of departure is a named possibility — the failure door is advertised in the method’s own signature. This is the honest repair of the return-code instinct from the opening section: instead of smuggling the refusal through the return type, the method declares a second, unmistakable exit.',
  },
  {
    kind: 'algorithm',
    title: 'The refund walk — the ch. 4 default cashed, plus the refusal floor',
    lines: [
      { code: 'public int refund(int daysBefore) throws RefundDeniedException {', note: 'the header advertises the failure door' },
      { code: '  if (daysBefore <= 0) {', note: 'the day of departure, or later still' },
      { code: '    throw new RefundDeniedException(', note: 'the refusal is a throw, never a number' },
      { code: '        "Kalsubai seat 500 rupees, day of departure: the van leaves");', note: 'the detail message carries the values — EJ item 75' },
      { code: '  }', note: '' },
      { code: '  int percent = refundPercent(daysBefore);', note: 'ch. 4’s Refundable default: days greater than 7 gives 100, else 50' },
      { code: '  return 500 * percent / 100;', note: '500 × 100/100 = 500 · 500 × 50/100 = 250' },
      { code: '}', note: 'two windows return — one floor throws' },
    ],
    note: 'The ladder is exactly the ch. 4 contract cashed forward: the Refundable default already answered 100 for eight days out and 50 for three, and the 2026 rule adds only the refusal floor at zero. The multiplication is the honest arithmetic of the 500-rupee seat — no magic numbers, no conventions, a declared door.',
  },
  {
    kind: 'para',
    text: 'The moment the throws clause is written, the compiler acquires a rule to enforce — the rule this lesson pins as catch-or-declare. Any method that calls refund, anywhere in the club’s code, must do one of exactly two things about the advertised RefundDeniedException: catch it, by wrapping the call in a try block with a matching catch clause; or declare it, by adding throws RefundDeniedException to its own header and letting the failure travel further up. A caller that does neither — that calls refund bare, with no try and no throws — simply does not compile: the unhandled checked exception is a compile error, reported at the call site, in writing, before the program ever runs. The rule has no exceptions of its own: the compiler checks every checked exception, everywhere, every time.',
  },
  {
    kind: 'figure',
    caption: 'The refund ladder on one 500-rupee Kalsubai seat. Eight days before departure lands on the full window — 100 percent, 500 rupees back, a plain return. Three days out lands on the half window — 50 percent, 250 rupees back, again a plain return. The day of departure lands on the refusal floor: no bar at all, a thrown RefundDeniedException, the van leaving and the seat released with no rupees back.',
    svg: jav51RefundSvg(),
  },
  {
    kind: 'equation',
    latex: '500 \\times 50/100 = 250',
    note: 'The half window priced: the 500-rupee Kalsubai seat times the Refundable default’s 50 percent. The full window is the same arithmetic at 100 percent — $500 \\times 100/100 = 500$ — and the refusal floor is not arithmetic at all: it is a throw.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the refund ladder on all three windows and say which throws',
    steps: [
      'Take the ladder as the desk now prices it: two windows inherited from ch. 4’s Refundable default — more than 7 days out pays 100 percent, a week or less pays 50 — and one refusal floor added by the 2026 rule at zero days.',
      'So, the first call, refund(8): the test 8 greater than 7 is true, the percent is 100, and the rupees back are $500 \\times 100/100 = 500$ — the full window, an ordinary return value, and no exception anywhere in sight.',
      'Now, the second call, refund(3): the test 3 greater than 7 is false, the percent is 50, and the rupees back are $500 \\times 50/100 = 250$ — the half window, again a plain return, and again nothing thrown.',
      'Check the third call, refund(0): the day of departure — the refusal floor. The method does not return at all; it constructs a RefundDeniedException carrying the detailed message, hands it to throw, and exits. The van leaves, the seat is released, and no rupees come back.',
      'Hence the census of the three windows reads: 500 back at eight days, 250 back at three days, refused at zero days — and only the refusal is an exception, which is exactly why every caller of refund meets the catch-or-declare rule.',
    ],
    answer: 'refund(8) returns 500 — the full window; refund(3) returns 250 — the half window; refund(0) throws the checked RefundDeniedException — the van leaves, the seat is released, no rupees back.',
  },
  {
    kind: 'table',
    caption: 'The refund walk on the 500-rupee Kalsubai seat — two windows that return, one floor that throws.',
    head: ['The window', 'The percent', 'The rupees back', 'What the method does'],
    rows: [
      ['8 days before departure', '100', '500 back', 'a plain return — the full window from the Refundable default'],
      ['3 days before departure', '50', '250 back', 'a plain return — the half window from the Refundable default'],
      ['0 days — the day of departure', 'no percent at all', 'no rupees back', 'throws RefundDeniedException — the van leaves, the seat is released'],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The predict-the-compile trap: the compiler reads the clause, not the argument',
    text: 'The OCA register loves this one. A method calls refund(8) bare — no try, no throws — and the candidate reasons: eight days clears the window, nothing will be thrown, so it should compile. It does not. The compiler enforces the throws clause as a statement of possibility: refund declares that it can throw RefundDeniedException, so every call is treated as a possible throw, whatever the argument happens to be. Bare refund(8) fails the compile exactly as bare refund(0) does. The rule is about the door, not the weather through it — and the standing exam question is phrased precisely to tempt you into confusing the two.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Throws clause',
        def: 'The part of a method header that declares the checked exceptions the method can send out — public int refund(int daysBefore) throws RefundDeniedException. The failure door, advertised beside the return type.',
      },
      {
        term: 'Catch-or-declare rule',
        def: 'The compiler’s law for checked exceptions: any method that might receive one must either catch it in a try block with a matching catch clause, or declare it in its own throws clause. An unhandled checked exception is a compile error.',
      },
      {
        term: 'Recoverable condition',
        def: 'A failure the caller can reasonably be expected to ride out — the member can rebook the next departure. Effective Java’s item 70 verdict: signal these with checked exceptions, so the caller is forced to confront the recovery path.',
      },
      {
        term: 'Detail message',
        def: 'The string an exception object carries for later analysis — the values that caused the failure, not prose for the end user. Read back through the exception’s getMessage accessor when the stack trace is printed.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'One honest caveat before the lesson turns to the other half of the tree: checked exceptions are a burden, and the burden is the point. Every throws clause ripples upward — a caller that declares is a callee whose callers now face the same rule — and the ground book itself notes the standing controversy, with programmers divided over whether the safety is worth the ceremony. This lesson’s verdict, and Effective Java’s, is that the burden is worth carrying exactly when recovery is genuinely possible: the refund desk wants the rebooking question asked at every call site, in compiler-enforced writing. When recovery is not possible — when the failure is a bug in the code itself — the ceremony buys nothing, and the club’s second class prices that case on the RuntimeException branch.',
  },
  {
    kind: 'heading',
    text: 'Unchecked, priced: RatingBugException and the index-5 walk',
  },
  {
    kind: 'para',
    text: 'The second census lives on the ratings board. The club asks every walker to score the guide after a trek, and the 2026 board carries five guide ratings — the entries 4, 5, 4, 5 and 3, held in a length-5 array the way ch. 2 taught arrays to hold a column whole. The honest mean of that board is the ch. 2 mean craft riding again: sum the entries, divide by the count, and report the result without rounding to flatter anyone. The sum is $4 + 5 + 4 + 5 + 3 = 21$, the count is 5, and the honest mean is 4.2. Nothing about that arithmetic is exceptional — it is the same census the club has run since ch. 2 — but the code that computes it is about to meet the exception that names this half of the tree.',
  },
  {
    kind: 'derivation',
    title: 'The honest mean of the guide ratings',
    statement: 'The 2026 ratings board holds five guide ratings in a length-5 array: 4, 5, 4, 5, 3. The honest mean is the sum divided by the count — no rounding, no flattering.',
    steps: [
      {
        label: 'the census',
        formula: '4 + 5 + 4 + 5 + 3 = 21',
        explanation: 'Five entries on the board, summed in order — the same column arithmetic ch. 2 priced on every roster column.',
      },
      {
        label: 'the count',
        formula: '5',
        explanation: 'The board holds exactly five ratings, and the array that carries them has length 5 — a number this lesson is about to walk off the edge of.',
      },
      {
        label: 'the division',
        formula: '\\frac{21}{5} = 4.2',
        explanation: 'The honest mean: 21 divided by 5 is 4.2 exactly, one decimal, no rounding needed and none taken.',
      },
    ],
    result: 'The honest mean of the guide ratings is 4.2 — the ch. 2 mean craft, riding the length-5 board.',
  },
  {
    kind: 'para',
    text: 'The club’s second exception class prices the failure mode of that board, and again the declaration is the design decision: class RatingBugException extends RuntimeException. The unchecked branch is the right home because a rating bug is a programming error, not a piece of bad luck — the fix is in the code, not in a handler. When the loop that walks the board asks for index 5 of a length-5 array, no handler can repair the asking; the honest response is to fail loudly, at the scene, with the failure story printed. Effective Java’s item 70 says it in one line: use runtime exceptions to indicate programming errors. The compiler’s silence about RatingBugException is not neglect — it is the language trusting the author to fix the bug rather than ceremonially catch it.',
  },
  {
    kind: 'algorithm',
    title: 'The club’s own unchecked class — the same two-constructor craft',
    lines: [
      { code: 'public class RatingBugException extends RuntimeException {', note: 'the RuntimeException branch — unchecked' },
      { code: '  public RatingBugException() {', note: 'the bare bug' },
      { code: '  }', note: '' },
      { code: '  public RatingBugException(String message) {', note: 'the detailed message — the values that betrayed the bug' },
      { code: '    super(message);', note: 'handed up the same way — the craft does not change' },
      { code: '  }', note: '' },
      { code: '}', note: 'same shape as the checked class — only the branch differs' },
    ],
    note: 'The two classes are deliberately identical in craft and opposite in meaning: both carry a detailed message, both hand it to super, and the one word that differs — Exception versus RuntimeException — flips the compiler’s verdict from catch-or-declare to trusted-to-run. The branch, not the body, is the design.',
  },
  {
    kind: 'table',
    caption: 'The ratings census — five guide ratings on a length-5 board, summed and averaged honestly.',
    head: ['Board entry', 'The rating'],
    rows: [
      ['entry 1', '4'],
      ['entry 2', '5'],
      ['entry 3', '4'],
      ['entry 4', '5'],
      ['entry 5', '3'],
      ['the census', 'sum 21 · count 5 · the honest mean 4.2'],
    ],
  },
  {
    kind: 'para',
    text: 'The board, then, is an honest length-5 array holding {4, 5, 4, 5, 3}, and its mean is an honest 4.2 — but the loop that computes the mean is one character away from the lesson’s other pinned walk. Java checks every array access against the bounds, ch. 2 said so and the runtime meant it; the walk that asks one step too far is about to meet that check in its most famous costume. What exactly happens at index 5, what the console prints, and why the compiler never said a word about it — that is the unchecked half of the census, and it opens the final third of this lesson.',
  },
]
