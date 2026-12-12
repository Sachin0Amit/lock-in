import type { Block } from '../../../src/data/library/types'

function jav23PoolSvg(): string {
  const vars = [
    { y: 56, name: 'String a', decl: '= "Kalsubai"' },
    { y: 170, name: 'String b', decl: '= "Kalsubai"' },
    { y: 280, name: 'String c', decl: '= new String("Kalsubai")' },
  ]
  const varBoxes = vars
    .map(
      (v) =>
        `<rect x="40" y="${v.y}" width="176" height="48" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>` +
        `<text x="128" y="${v.y + 21}" text-anchor="middle" fill="#1e293b">${v.name}</text>` +
        `<text x="128" y="${v.y + 39}" text-anchor="middle" fill="#334155" font-size="12">${v.decl}</text>`
    )
    .join('')
  const verdicts = [
    { y: 360, text: 'a == b → true — one pooled object, two references', color: '#059669' },
    { y: 380, text: 'a == c → false — the heap copy is a second object', color: '#dc2626' },
    { y: 400, text: 'a.equals(c) → true — equals compares the 8 characters', color: '#059669' },
    { y: 420, text: '"kalsubai".equalsIgnoreCase("Kalsubai") → true — case forgiven', color: '#059669' },
  ]
  const verdictLines = verdicts
    .map((v) => `<text x="70" y="${v.y}" fill="${v.color}">${v.text}</text>`)
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 444" role="img" aria-label="The pool plate: the variables a and b both point at one interned Kalsubai object in the string pool; the variable c points at a separate heap object made by new String; the verdicts read a equals equals b true, a equals equals c false, a equals c true, and equalsIgnoreCase true.">
  <defs>
    <marker id="jav23pArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#059669"/>
    </marker>
    <marker id="jav23pArr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b"/>
    </marker>
  </defs>
  <g font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">
    <text x="420" y="26" text-anchor="middle" fill="#64748b">the string pool and the equality trap</text>
    ${varBoxes}
    <rect x="250" y="50" width="250" height="120" rx="12" fill="none" stroke="#2563eb" stroke-width="2"/>
    <text x="375" y="72" text-anchor="middle" fill="#2563eb">the string pool</text>
    <rect x="285" y="84" width="180" height="44" rx="8" fill="#1e293b"/>
    <text x="375" y="111" text-anchor="middle" fill="#ffffff" font-size="14">Kalsubai</text>
    <text x="375" y="156" text-anchor="middle" fill="#64748b" font-size="12">interned literal — ONE object</text>
    <line x1="216" y1="80" x2="281" y2="100" stroke="#059669" stroke-width="1.8" marker-end="url(#jav23pArr)"/>
    <line x1="216" y1="194" x2="281" y2="118" stroke="#059669" stroke-width="1.8" marker-end="url(#jav23pArr)"/>
    <rect x="560" y="276" width="200" height="44" rx="8" fill="#dc2626"/>
    <text x="660" y="303" text-anchor="middle" fill="#ffffff" font-size="14">Kalsubai</text>
    <text x="660" y="266" text-anchor="middle" fill="#dc2626" font-size="12">new String — never interned</text>
    <line x1="216" y1="304" x2="556" y2="298" stroke="#64748b" stroke-width="1.8" marker-end="url(#jav23pArr2)"/>
    <rect x="48" y="340" width="744" height="92" rx="8" fill="#e2e8f0"/>
    ${verdictLines}
  </g>
</svg>`
}

export const blocks23b: Block[] = [
  {
    kind: 'para',
    text: 'The last section ended on the natural complaint: if strings never change, how is anything ever built? The answer begins by asking why the designers accepted the inconvenience. Strings in real programs are mostly read, compared, and passed around — the club prints its ledger far more often than it renames a trail — and for a thing that is mostly read, being unchangeable is nearly free. For the rarer job of assembly, the language simply provides a different tool, and that tool is section five’s story. The bet, in one line: make strings immutable, and buy three dividends with the change you no longer need to fear.',
  },
  {
    kind: 'list',
    items: [
      '**The pool can exist** — literals that never change can be shared: one "Kalsubai" object serves every place the name is written.',
      '**Aliasing is safe** — a hundred variables may point at one string, and not one of them can spoil it for the others.',
      '**Hash codes cache** — a value that cannot change can have its hash code computed once and remembered for life.',
    ],
  },
  {
    kind: 'para',
    text: 'The first dividend is the deepest. A string literal is pinned in the source text — the compiler sees every "Kalsubai" the program will ever contain — and because the object it names can never change, identical literals can be manufactured once and shared. Java does exactly this: literals are *interned*, a term that means pooled and reused. Write the literal "Kalsubai" in a hundred places and one object serves all hundred, because no place can damage it. The club’s ledger prints the trail names in half its programs; interning means that memory is paid for once, not per program, not per line.',
  },
  {
    kind: 'para',
    text: 'The second dividend is aliasing without fear. To *alias* is to hold a second reference to the same object, and with editable objects aliasing is a hazard: two references, one edit, one surprised reader. With immutable objects the hazard is unwritable. If the club hands the string "Kalsubai" to a method, the method may read it, copy it, shout it to the console — but it cannot modify it, so the caller’s string is guaranteed to come back exactly as it went in. That guarantee is why passing strings through a large program is safe by default, and it is the same guarantee that legalizes the pool in the first place: the pool is just aliasing with the compiler doing the aliasing.',
  },
  {
    kind: 'para',
    text: 'The third dividend is efficiency of a quieter kind. A *hash code* is a number derived from an object’s contents, used to file objects into hash tables — the machinery arrives properly with the collections, and chapter 3 will prove equals and hashCode inseparable. Take the arithmetic point now: a hash code is computed from the characters, so for an editable object it would have to be recomputed after every edit. A String cannot be edited, so its hash code can be computed once, cached, and reused for the object’s whole life — and the String class does precisely that. Immutability turned a recurring cost into a one-time cost.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The bet’s ledger',
    text: 'Immutability is a trade, not a virtue. What was sold: in-place editing, which real programs rarely do to text. What was bought: a pool of shared literals, aliasing without fear, and hash codes that cache. What it cost: assembly — building a string piece by piece now means manufacturing a chain of new objects, each slightly more complete than the last, with the early ones thrown away. The cost is real, it is priced in section five, and it is the single reason the StringBuilder class exists.',
  },
  {
    kind: 'para',
    text: 'Hold that cost in view for one paragraph, because it is the thread connecting this lesson’s two halves. The + operator manufactures a new object per runtime join — you watched "Kalsu" + "bai" leave a brand-new "Kalsubai" on the heap. One join is nothing. A program that joins inside a loop, pass after pass, manufactures a string object per pass and discards the previous one each time. The garbage collector reclaims every discard — Java has no leak here, only churn — but the churn is wasted work. First, though, the trap: the pool’s first dividend has a sting in its tail, and the sting has a name.',
  },
  {
    kind: 'heading',
    text: 'The Pool and the Equality Trap',
  },
  {
    kind: 'para',
    text: 'The sting is this: **== does not compare strings — it compares references**. The == operator asks "do these two variables hold the same address?" and never looks at characters at all. Because literals are interned, two variables both assigned the literal "Kalsubai" hold the same address, so == between them happens to return true. That accident is the bait: the test seems to work, so the programmer keeps using it — until one day one side of the comparison is not a literal, the addresses differ, and the program is suddenly, inexplicably wrong.',
  },
  {
    kind: 'para',
    text: 'Force the accident on demand with the new operator. The expression new String("Kalsubai") deliberately manufactures a fresh copy of the text on the heap, outside the pool — **new String never interns**. The copy holds exactly the same 8 characters, in exactly the same order, and it is still a different object at a different address. Now the two tests genuinely disagree: == says false, because the addresses differ; equals says true, because the characters match. Every string question on an exam is, at bottom, asking which of those two questions you think you are asking.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'string pool',
        def: 'the region where the runtime keeps interned literals; identical literals are one shared object inside it.',
      },
      {
        term: 'interning',
        def: 'the act of placing a string into the pool so it can be shared; literals are interned automatically, results of runtime operations are not.',
      },
      {
        term: '== (reference equality)',
        def: 'the operator that compares stored addresses; on strings it asks "same object?", never "same characters?".',
      },
      {
        term: 'equals (content equality)',
        def: 'the String method that compares characters in order; it asks "same text?" and is the correct test for string content.',
      },
    ],
  },
  {
    kind: 'algorithm',
    title: 'The pool program — three variables, two objects',
    lines: [
      { code: 'String a = "Kalsubai";', note: 'a literal — interned, one pooled object' },
      { code: 'String b = "Kalsubai";', note: 'the SAME pooled object — the pool reuses it' },
      { code: 'String c = new String("Kalsubai");', note: 'a deliberate heap copy — new String never interns' },
      { code: 'System.out.println(a == b);' },
      { code: 'System.out.println(a == c);' },
      { code: 'System.out.println(a.equals(c));' },
      { code: 'System.out.println("kalsubai".equalsIgnoreCase(a));' },
    ],
  },
  {
    kind: 'table',
    head: ['Test', 'Verdict', 'Why'],
    rows: [
      ['a == b', 'true', 'both variables hold the ONE pooled object’s address'],
      ['a == c', 'false', 'c holds a separate heap copy — a second object'],
      ['a.equals(c)', 'true', 'equals compares characters — the same 8 in both objects'],
      ['"kalsubai".equalsIgnoreCase(a)', 'true', 'case forgiven — the characters otherwise match'],
    ],
  },
  {
    kind: 'figure',
    caption:
      'The pool plate. The variables a and b both point at the single interned "Kalsubai" object in the string pool; the variable c points at the separate heap copy made by new String("Kalsubai"). Verdicts: a == b true — one object, two references; a == c false — two objects; a.equals(c) true — identical characters; equalsIgnoreCase true — case forgiven.',
    svg: jav23PoolSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the plate left to right. Two arrows, a and b, converge on one dark plate inside the pool — that single object is what interning bought, and it is why a == b is true: the operator found the same address in both variables. The third arrow, c, ends at a separate plate on the heap — a real, separate object with a real, separate address — and == compares that address against the pooled one and reports false. Nothing about the text differs; the two plates hold identical characters. The bottom panel is the resolution: equals compares what is written on the plates, == compares which plate you are pointing at, and only one of those is ever the question you meant to ask.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The trap walked: a runtime join in the pool',
    steps: [
      'Take the two variables from the concat chain — first holds "Kalsu" and second holds "bai" — and join them at runtime into a third: d = first + second.',
      'So, the + manufactures a brand-new object holding the 8 characters "Kalsubai" — the same text as the pooled literal, at a fresh address, because only literals are interned and this object was built, not written.',
      'Now, ask the two questions: d == "Kalsubai" compares the fresh object’s address against the pooled literal’s address — different objects, so false; d.equals("Kalsubai") compares the characters — 8 against 8, in order, so true.',
      'Check the count: "Kalsubai" has length 8 by the census, and d spells the same 8 characters, so the equals verdict could not have gone the other way.',
      'Hence the classic pattern every AP and OCA candidate must walk without flinching: literal == literal is true, runtime-built == literal is false, and equals is true whenever the characters match — content and address are different questions.',
    ],
    answer: 'd == "Kalsubai" is false and d.equals("Kalsubai") is true — the runtime join built a new object, and only equals compares text.',
  },
  {
    kind: 'para',
    text: 'Content equality has a case-forgiving sibling. The method equalsIgnoreCase compares characters while ignoring upper and lower case, so "kalsubai".equalsIgnoreCase("Kalsubai") is true — the same peak name typed two different ways. Why does plain equals refuse? Because of what seat 2.1 established: every char is a UTF-16 code unit, a number you can see — the tier letters G, T, and M sit at codes 71, 84, and 77 — and an upper-case letter and its lower-case twin are two different numbers. Strict equals compares the numbers; equalsIgnoreCase folds the case before comparing. That is exactly what the club’s ledger wants when a member may type a trail name either way and the trail must still be found.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Never == for content',
    text: 'The bug == writes is the worst kind: intermittent. A program that compares two literals with == works — the pool hands both the same object, the test passes, the code ships. Later, a maintenance edit rebuilds one side at runtime — a join, a substring, a value read from input — and the same line, unchanged, now fails. Nothing in the failing line looks different; the program passed on Monday and broke on Friday. The rule is absolute: equals for characters, == never, unless you genuinely mean "the very same object", which on strings you almost never do.',
  },
  {
    kind: 'para',
    text: 'One footnote explains most of the trap’s survivors. When every operand of a + expression is a literal — "Kalsu" + "bai" written directly, no variables — the compiler is allowed to fold the join at compile time into a single pooled literal, so such an expression can even pass == against its own spelling. That gift belongs to the compiler, not to the language: it is why "seemed to work" and "is guaranteed" are different claims. The moment any operand is a runtime value — a variable, a substring result, text read from input — the join happens on the heap at run time, and == goes false. Exam questions are built from the runtime case precisely because it separates people who know the pool from people who got lucky.',
  },
  {
    kind: 'para',
    text: 'This section’s question is the most reliable string question on both the AP CS A strings unit and the OCA register, and its shape never changes: declare three or four variables — two literal, one built, one copied with new — then print a chain of == and equals verdicts. The walk is always the same three checks per test: which side is a literal, was the other side built at runtime, and which operator is asking. Answer those three and the printed booleans assemble themselves. The next section turns from comparing strings to reading them — the method census on the trail names, where the club’s data finally gets sliced.',
  },
]
