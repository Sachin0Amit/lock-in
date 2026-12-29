import type { Block, Lesson } from '../../src/data/library/types'
export const blocks23a: Block[] = [
  {
    kind: 'heading',
    text: 'The Contract: a String Never Changes',
  },
  {
    kind: 'para',
    text: 'Close your eyes and picture the trek club. What do you see first? Names, names, names. Chapter 1 pinned the three trails on its ledger — Kalsubai at 1,646 m, Harishchandragad at 1,422 m, Rajgad at 1,318 m — and every one of those names is a piece of text. The roster rides on strings too — Asha, Bala, Chetan, Divya, Esha — along with every line those programs have ever printed. So here is the little question this lesson asks: where does text live in Java? It lives in the **String** class. That is the grown-up name for text. A String object holds an ordered sequence of characters — a row of letters kept in order, like beads on a thread. Every quoted stretch of source text, like "Kalsubai", is such an object. Strings have been quietly carrying this entire book. This is the lesson where the book finally stops and inspects them.',
  },
  {
    kind: 'para',
    text: 'Why inspect them so hard? Because strings are almost too convenient. They print. They join. They slice. They compare. Nothing ever visibly breaks — and that is exactly how their discipline escapes notice. Underneath all that ease sits one rule. The language’s designers chose it deliberately and enforced it absolutely: an object of class String, once created, can never be changed. Not one character. Not ever. Not by any method in the class — and the class carries close to a hundred of them. The word for this property is **immutable**. It means "cannot be changed, not even a little". This lesson has one mission: to make that contract impossible to unsee. Why does that matter? Because every classic string question on the AP CS A exam and the OCA register is this contract wearing a different disguise.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The immutability contract',
    text: 'An object of the class String is immutable: once created, none of its characters can ever be modified. Every String method that looks like a change — toUpperCase, substring, concat, replace — instead manufactures and returns a brand-new String object, and the object the method was called on comes away untouched. There is no editing method anywhere in the class; the contract has no exceptions. In five-year-old words: a String is a drawing glued under glass. You cannot reach in and fix one letter. You can only ask for a fresh drawing. The old drawing never changes, no matter who asks.',
  },
  {
    kind: 'para',
    text: 'Seat 2.1 drew the two worlds, and strings live entirely in the second one. Do you remember the split? A primitive variable holds its value directly, right inside itself. A String variable is different. It is a **reference variable** — a variable that holds the address of an object living on the heap, not the characters themselves. Think of it as a little sticky note saying where the text lives. That split is what makes the contract make sense, because it separates two things a beginner tends to blur into one. Thing one: the variable can be repointed, assigned a new address, as often as you like. Thing two: the object it points at can never be edited. When a program appears to change a string, it is always thing one and never thing two. Telling those two apart is the exact skill this lesson trains.',
  },
  {
    kind: 'para',
    text: 'So what does a programmer do when a string genuinely must be "updated"? You repoint the variable at a new object. Try the tiny scene. The club wants its tallest peak’s name in capitals. Take the variable holding "Kalsubai". Call toUpperCase() on it. Then assign the returned address back into the same variable. That is all. Only the assignment moves. The original object stands untouched on the heap, and a second object now exists beside it.',
  },
  {
    kind: 'algorithm',
    title: 'The reassignment — the only "change" there is',
    lines: [
      { code: 'String peak = "Kalsubai";', note: 'a literal — an object built from the source text' },
      { code: 'peak = peak.toUpperCase();', note: 'the call returns a NEW object; the assignment repoints peak' },
      { code: 'System.out.println(peak);', note: 'prints KALSUBAI' },
    ],
    note: 'The variable changed; no object did.',
  },
  {
    kind: 'table',
    head: ['Moment', 'What peak refers to'],
    rows: [
      ['before the call', 'the "Kalsubai" object'],
      ['after the call', 'the "KALSUBAI" object'],
      ['the "Kalsubai" object', 'untouched — the contract held'],
    ],
  },
  {
    kind: 'para',
    text: 'Read that table twice, because the word "changed" lives in it twice, with two different meanings. The variable changed — it swapped one address for another. The objects did not. "Kalsubai" was never in any danger. "KALSUBAI" was manufactured, not modified. This repoint-and-replace pattern is the honest way to "update" a string in Java. And the traps later in this lesson are all built from one mistake: believing an edit happened when only a repoint did.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'String',
        def: 'the standard-library class whose objects hold an ordered sequence of characters; all Java text lives in it.',
      },
      {
        term: 'immutable',
        def: 'the promise that an object’s contents can never be changed after it is created; String keeps this promise absolutely.',
      },
      {
        term: 'string literal',
        def: 'a quoted run of characters written directly in the source, like "Rajgad"; every literal is a String object.',
      },
      {
        term: 'reference variable',
        def: 'a variable that holds an object’s heap address instead of a value; every String variable is one.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Begin the work with a census the club already knows by heart. The three trail names have three lengths, and the length() method counts them out. "Kalsubai" holds 8 characters. "Rajgad" holds 6. "Harishchandragad" holds 16. Those three numbers — 8, 6, 16 — are pinned in the club’s ledger, and they will carry every example in this lesson. Print them from an actual program before anything tests the contract. Why bother? Because a number you have watched a machine produce is a number you can defend on an exam.',
  },
  {
    kind: 'algorithm',
    title: 'The trail-name census',
    lines: [
      { code: 'String kalsubai = "Kalsubai";' },
      { code: 'String rajgad = "Rajgad";' },
      { code: 'String harishchandragad = "Harishchandragad";' },
      { code: 'System.out.println(kalsubai + " " + kalsubai.length());' },
      { code: 'System.out.println(rajgad + " " + rajgad.length());' },
      { code: 'System.out.println(harishchandragad + " " + harishchandragad.length());' },
    ],
    note: 'The + joins pieces of text into one output line — the census rides on it.',
  },
  {
    kind: 'table',
    head: ['Trail name', 'length()'],
    rows: [
      ['"Kalsubai"', '8'],
      ['"Rajgad"', '6'],
      ['"Harishchandragad"', '16'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the census the way the compiler does. Each quoted name is a literal. So each one names a String object. Each variable stores that object’s address. length() walks the object’s characters and reports the count — 8, 6, 16. Two small details earn exam points. First: length() is a method, written with parentheses. The .length you will meet on arrays in seat 2.4 is a field, written without them. That tiny difference is a standing trick question. Second: nothing in this program attempts a change, so the contract has not yet been tested. The test comes next. It is the whole lesson.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The C world’s editable text',
    text: 'Before Java, the working language of text was the C char array — a block of characters anyone could overwrite, freely. That freedom bred a family of bugs with a name of their own. Picture one: a function edits a string in place, while a second pointer into the same block reads it mid-edit. Java’s designers priced that history and flipped the default. Text became read-only. The overwrite bug became unwritable. A C programmer feels the loss — "how do I change a character?" — but the loss is the feature: code that cannot edit what it did not build is code you can read without fear.',
  },
  {
    kind: 'heading',
    text: 'The Immutability Walk',
  },
  {
    kind: 'para',
    text: 'Here is the walk that gives the lesson its name. Take "Rajgad". Call toUpperCase() on it. Then print three lines: the original, the returned value, then the original again. The third line is the entire lesson in miniature. Can you predict all three before reading on? Try it now. Predict-the-output is this chapter’s signature discipline. The AP and OCA registers both lean on it, and strings are its favorite stage.',
  },
  {
    kind: 'algorithm',
    title: 'The Rajgad walk — call, catch, check',
    lines: [
      { code: 'String t = "Rajgad";' },
      { code: 'String u = t.toUpperCase();', note: 'the call RETURNS a new string — t itself cannot be edited' },
      { code: 'System.out.println(t);' },
      { code: 'System.out.println(u);' },
      { code: 'System.out.println(t);', note: 'the proof line — the original, printed again' },
    ],
  },
  {
    kind: 'table',
    head: ['Printed line', 'Output'],
    rows: [
      ['t — before anything else', 'Rajgad'],
      ['u — the caught return', 'RAJGAD'],
      ['t — after the call', 'Rajgad'],
    ],
  },
  {
    kind: 'para',
    text: 'The third line prints Rajgad — and that is the contract holding. When toUpperCase() ran, it did not reach into the object t refers to and overwrite letters. It could not. It was built with no such power. Instead, it manufactured a brand-new object holding "RAJGAD" elsewhere on the heap, and handed back the new object’s address. The declaration caught that address into u. So two objects now exist, "Rajgad" and "RAJGAD", and t and u hold one address each. Even the length is preserved. "RAJGAD" still counts 6 characters, because changing case swaps code units and never adds or removes one.',
  },
  {
    kind: 'para',
    text: 'The walk generalizes to every method the class owns. substring returns a new string. concat returns a new string. replace returns a new string. The + operator is a join in disguise, and it returns a new string every time it runs. Picture each call as a station on a factory line. The original object slides in. It is read. It slides out untouched. Meanwhile a fresh object rolls off the side, onto a rail of returns. No station in this factory owns editing machinery. The factory was built without any, on purpose. The figure below draws the assembly line.',
  },
  {
    kind: 'figure',
    caption:
      'The immutable chain. The original "Kalsubai" object sits locked at the head of the line. substring(0, 5) returns the new object "Kalsu". The + joins "Kalsu" and "bai" into a further new object — one that happens to spell "Kalsubai" again. toUpperCase returns "KALSUBAI". Count with me: three calls, four objects, and the original plate never changed.',
    svg: jav23ChainSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure slowly. Its middle station hides the sharpest edge of the whole chapter. Look at the join. "Kalsu" and "bai" spell "Kalsubai" — the same 8 characters as the original object at the head of the line. Yet it is a different object, manufactured fresh by the +. Identical text. Separate objects. Your eye cannot see the difference. The == operator finds it decisive — and that difference detonates in the next section. For now, keep the picture: calls read the original, return the new, and the chain grows sideways off a locked plate.',
  },
  {
    kind: 'para',
    text: 'Notice the shape of every station: receiver.method(arguments). The receiver is read. A value comes back. Whoever catches the return owns it. That frame explains why a bare call can accomplish nothing. Try writing city.toUpperCase(); on a line all by itself. The object is addressed. The station runs. The new object really is manufactured. But the returned address falls uncaptured — nobody catches it. Java does not warn you, because discarding a return value is perfectly legal. So the fresh object is garbage almost at birth. Here is the discipline this lesson drills: a String method’s result is a gift. Assign it, print it, or pass it to another method — otherwise it is lost.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The ignored return',
    text: 'A bare call changes nothing. Watch it happen. Given String city = "pune"; followed by the lone statement city.toUpperCase();, a later println of city still prints pune, not PUNE. Did the call run? Yes. Was the fresh "PUNE" object really manufactured? Yes. But no variable caught the returned address, so city still refers to the original. Discarding a return value is legal, so the compiler stays silent. The bug is invisible to the tools — and obvious only to someone who knows the contract. Be that someone.',
  },
  {
    kind: 'para',
    text: 'The + operator earns its own paragraph, because it is special. It is the only operator Java ever overloaded for programmer-facing work. Chapter 1’s ledger recorded the bet. Plus between numbers adds. Plus with a String on either side joins the two into one. And Java permits no other operator overloading anywhere in the language — the designers shut that door on purpose and opened exactly this one window. The club’s tallest peak can even be spelled by the machine itself: join "Kalsu" with "bai", and out comes "Kalsubai", all 8 characters of it. But this lesson’s law rides even here. At runtime, the + manufactures a new object. It never edits its operands.',
  },
  {
    kind: 'algorithm',
    title: 'The concat chain — the sanctioned overload',
    lines: [
      { code: 'String first = "Kalsu";' },
      { code: 'String second = "bai";' },
      { code: 'String full = first + second;', note: 'the one sanctioned overload — at runtime it manufactures a new object' },
      { code: 'System.out.println(full);' },
      { code: 'System.out.println(full.length());' },
    ],
  },
  {
    kind: 'table',
    head: ['Expression', 'Value'],
    rows: [
      ['first + second', '"Kalsubai"'],
      ['full.length()', '8'],
    ],
  },
  {
    kind: 'para',
    text: 'Why would a language choose a rule so inconvenient? Because immutability is not a limit bolted onto strings. It is a design bet, placed on purpose — and it pays three separate dividends. Dividend one: a pool of shared literals. Dividend two: aliasing without fear. Dividend three: hash codes computed once. The bet also carries one honest price: assembling a string piece by piece inside a loop manufactures throwaway objects by the handful. The next section cashes the dividends. It also names the trap that rides along with the first one — the equality trap that has caught a generation of candidates. The final section pays the price honestly and introduces the class built to avoid it.',
  },
]

// ---------------------------------------------------------------------------
// seat 23 part part-jav23-b.ts
// ---------------------------------------------------------------------------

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
    text: 'The last section ended on a natural complaint: if strings never change, how is anything ever built? The answer begins with a better question. Why did the designers accept the inconvenience? Watch a real program for a day. Strings are mostly read, compared, and passed around — the club prints its ledger far more often than it renames a trail — and for a thing that is mostly read, being unchangeable is nearly free. For the rarer job of assembly, the language simply provides a different tool, and that tool is section five’s story. Here is the bet in one line: make strings immutable, and buy three dividends with the change you no longer need to fear.',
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
    text: 'The first dividend is the deepest. A string literal is pinned in the source text. The compiler sees every "Kalsubai" the program will ever contain. And because the object it names can never change, identical literals can be made once and shared. Java does exactly this. Literals are **interned** — that is the official word — and it means pooled and reused. Write the literal "Kalsubai" in a hundred places, and one object serves all hundred. How is that safe? Because no place can damage it. The club’s ledger prints the trail names in half its programs. Interning means that memory is paid for once. Not per program. Not per line.',
  },
  {
    kind: 'para',
    text: 'The second dividend is aliasing without fear. To **alias** is to hold a second reference to the same object. With editable objects, aliasing is a hazard: two references, one edit, one surprised reader. With immutable objects, the hazard is unwritable. Picture the scene. The club hands the string "Kalsubai" to a method. The method may read it. It may copy it. It may shout it to the console. But it cannot modify it — so the caller’s string is guaranteed to come back exactly as it went in. That guarantee is why passing strings through a large program is safe by default. And it is the same guarantee that legalizes the pool in the first place. The pool is just aliasing, with the compiler doing the aliasing.',
  },
  {
    kind: 'para',
    text: 'The third dividend is efficiency of a quieter kind. A **hash code** is a number derived from an object’s contents, used to file objects into hash tables. The machinery arrives properly with the collections, and chapter 3 will prove equals and hashCode inseparable. Take the arithmetic point now. A hash code is computed from the characters. So for an editable object, it would have to be recomputed after every edit. A String cannot be edited. So its hash code can be computed once, cached, and reused for the object’s whole life — and the String class does precisely that. Immutability turned a recurring cost into a one-time cost.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The bet’s ledger',
    text: 'Immutability is a trade, not a virtue. What was sold: in-place editing — which real programs rarely do to text. What was bought: a pool of shared literals, aliasing without fear, and hash codes that cache. What it cost: assembly. Building a string piece by piece now means manufacturing a chain of new objects, each slightly more complete than the last, with the early ones thrown away. The cost is real. It is priced in section five. And it is the single reason the StringBuilder class exists.',
  },
  {
    kind: 'para',
    text: 'Hold that cost in view for one paragraph, because it is the thread connecting this lesson’s two halves. The + operator manufactures a new object per runtime join. You watched "Kalsu" + "bai" leave a brand-new "Kalsubai" on the heap. One join is nothing. But a program that joins inside a loop, pass after pass, manufactures a string object per pass and discards the previous one each time. The garbage collector reclaims every discard — Java has no leak here, only churn. But churn is wasted work. First, though, the trap. The pool’s first dividend has a sting in its tail, and the sting has a name.',
  },
  {
    kind: 'heading',
    text: 'The Pool and the Equality Trap',
  },
  {
    kind: 'para',
    text: 'Here is the sting: **== does not compare strings — it compares references**. The == operator asks "do these two variables hold the same address?" It never looks at characters at all. Now recall: literals are interned. So two variables both assigned the literal "Kalsubai" hold the same address, and == between them happens to return true. That accident is the bait. The test seems to work. So the programmer keeps using it. Then one day one side of the comparison is not a literal. The addresses differ. And the program is suddenly, inexplicably wrong.',
  },
  {
    kind: 'para',
    text: 'You can force the accident on demand with the new operator. The expression new String("Kalsubai") deliberately manufactures a fresh copy of the text on the heap, outside the pool. Remember the rule: **new String never interns**. The copy holds exactly the same 8 characters, in exactly the same order. It is still a different object at a different address. Now the two tests genuinely disagree. == says false, because the addresses differ. equals says true, because the characters match. Every string question on an exam is, at bottom, asking which of those two questions you think you are asking.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'string pool',
        def: 'the region where the runtime keeps interned literals; identical literals become one shared object inside it.',
      },
      {
        term: 'interning',
        def: 'the act of placing a string into the pool so it can be shared; literals are interned automatically, runtime-built results are not.',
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
      'The pool plate. Look left first: the variables a and b both point at the single interned "Kalsubai" object in the string pool. Then look lower right: the variable c points at the separate heap copy made by new String("Kalsubai"). The verdicts line up below — a == b true — one object, two references; a == c false — two objects; a.equals(c) true — identical characters; equalsIgnoreCase true — case forgiven.',
    svg: jav23PoolSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the plate left to right with me. Two arrows, a and b, converge on one dark plate inside the pool. That single object is what interning bought. It is why a == b is true: the operator found the same address in both variables. The third arrow, c, ends at a separate plate on the heap — a real, separate object with a real, separate address. The == compares that address against the pooled one and reports false. Now look closer. Does anything about the text differ? No. The two plates hold identical characters. The bottom panel is the resolution. equals compares what is written on the plates. == compares which plate you are pointing at. Only one of those is ever the question you meant to ask.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The trap walked: a runtime join in the pool',
    steps: [
      'Take the two variables from the concat chain — first holds "Kalsu" and second holds "bai" — and join them at runtime into a third: d = first + second.',
      'So, the + manufactures a brand-new object holding the 8 characters "Kalsubai". The same text as the pooled literal, but at a fresh address — because only literals are interned, and this object was built, not written.',
      'Now, ask the two questions. d == "Kalsubai" compares the fresh object’s address against the pooled literal’s address — different objects, so false. d.equals("Kalsubai") compares the characters — 8 against 8, in order, so true.',
      'Check the count: "Kalsubai" has length 8 by the census, and d spells the same 8 characters — so the equals verdict could not have gone the other way.',
      'Hence the classic pattern every AP and OCA candidate must walk without flinching: literal == literal is true, runtime-built == literal is false, and equals is true whenever the characters match. Content and address are different questions.',
    ],
    answer: 'd == "Kalsubai" is false and d.equals("Kalsubai") is true — the runtime join built a new object, and only equals compares text.',
  },
  {
    kind: 'para',
    text: 'Content equality has a case-forgiving sibling. The method equalsIgnoreCase compares characters while ignoring upper and lower case. So "kalsubai".equalsIgnoreCase("Kalsubai") is true — the same peak name typed two different ways. Why does plain equals refuse? Because of what seat 2.1 established: every char is a UTF-16 code unit, a number you can see. The tier letters G, T, and M sit at codes 71, 84, and 77. An upper-case letter and its lower-case twin are two different numbers. Strict equals compares the numbers. equalsIgnoreCase folds the case before comparing. That is exactly what the club’s ledger wants: a member may type a trail name either way, and the trail must still be found.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Never == for content',
    text: 'The bug == writes is the worst kind: intermittent. Watch it happen. A program that compares two literals with == works. The pool hands both the same object. The test passes. The code ships. Later, a maintenance edit rebuilds one side at runtime — a join, a substring, a value read from input — and the same line, unchanged, now fails. Nothing in the failing line looks different. The program passed on Monday and broke on Friday. The rule is absolute: equals for characters, == never — unless you genuinely mean "the very same object", which on strings you almost never do.',
  },
  {
    kind: 'para',
    text: 'One footnote explains most of the trap’s survivors. When every operand of a + expression is a literal — "Kalsu" + "bai" written directly, no variables — the compiler is allowed to fold the join at compile time into a single pooled literal. Such an expression can even pass == against its own spelling. But that gift belongs to the compiler, not to the language. It is why "seemed to work" and "is guaranteed" are different claims. The moment any operand is a runtime value — a variable, a substring result, text read from input — the join happens on the heap at run time, and == goes false. Exam questions are built from the runtime case on purpose. It separates people who know the pool from people who got lucky.',
  },
  {
    kind: 'para',
    text: 'This section’s question is the most reliable string question on both the AP CS A strings unit and the OCA register. Its shape never changes. Declare three or four variables — two literal, one built, one copied with new — then print a chain of == and equals verdicts. The walk is always the same three checks per test. Which side is a literal? Was the other side built at runtime? Which operator is asking? Answer those three, and the printed booleans assemble themselves. The next section turns from comparing strings to reading them — the method census on the trail names, where the club’s data finally gets sliced.',
  },
]

// ---------------------------------------------------------------------------
// seat 23 part part-jav23-c.ts
// ---------------------------------------------------------------------------

function jav23IndexSvg(): string {
  const chars = 'Harishchandragad'.split('')
  const x0 = 40
  const cw = 48
  const top = 90
  const cells = chars
    .map((ch, i) => {
      const x = x0 + i * cw
      const inWindow = i < 10
      const fill = inWindow ? '#2563eb' : '#e2e8f0'
      const color = inWindow ? '#ffffff' : '#1e293b'
      return (
        `<rect x="${x}" y="${top}" width="${cw}" height="50" fill="${fill}" stroke="#94a3b8" stroke-width="1"/>` +
        `<text x="${x + cw / 2}" y="${top + 31}" text-anchor="middle" fill="${color}" font-size="14">${ch}</text>` +
        `<text x="${x + cw / 2}" y="${top + 68}" text-anchor="middle" fill="#64748b" font-size="12">${i}</text>`
      )
    })
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 300" role="img" aria-label="The substring index line: the sixteen characters of Harishchandragad drawn as indexed cells zero through fifteen; the shaded window from index zero inclusive to ten exclusive marks substring zero comma ten giving Harishchan; the bracket above marks indexOf chandra returning six; index ten is the exclusive end.">
  <g font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">
    <text x="430" y="30" text-anchor="middle" fill="#64748b">the index line — "Harishchandragad", valid indices 0…15</text>
    <line x1="328" y1="74" x2="664" y2="74" stroke="#7c3aed" stroke-width="2"/>
    <line x1="328" y1="74" x2="328" y2="82" stroke="#7c3aed" stroke-width="2"/>
    <line x1="664" y1="74" x2="664" y2="82" stroke="#7c3aed" stroke-width="2"/>
    <text x="496" y="64" text-anchor="middle" fill="#7c3aed">indexOf("chandra") → 6</text>
    ${cells}
    <line x1="520" y1="90" x2="520" y2="186" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>
    <line x1="40" y1="196" x2="520" y2="196" stroke="#2563eb" stroke-width="2"/>
    <line x1="40" y1="196" x2="40" y2="188" stroke="#2563eb" stroke-width="2"/>
    <line x1="520" y1="196" x2="520" y2="188" stroke="#2563eb" stroke-width="2"/>
    <text x="280" y="218" text-anchor="middle" fill="#2563eb">substring(0, 10) → "Harishchan"</text>
    <text x="648" y="218" text-anchor="middle" fill="#dc2626" font-size="12">index 10 — the exclusive end</text>
    <text x="430" y="258" text-anchor="middle" fill="#1e293b">the window law: substring(a, b) copies indices a through b - 1 — length b - a</text>
    <text x="430" y="282" text-anchor="middle" fill="#64748b" font-size="12">the name runs 0…15 — 16 characters; the shaded window holds 10 of them</text>
  </g>
</svg>`
}

function jav23BuilderSvg(): string {
  const segs = [
    { y: 56, fill: '#2563eb', label: 'append "Kalsubai" → 8 chars' },
    { y: 102, fill: '#7c3aed', label: 'append ", " → 10 chars' },
    { y: 148, fill: '#2563eb', label: 'append "Rajgad" → 16 chars' },
    { y: 194, fill: '#7c3aed', label: 'append ", " → 18 chars' },
    { y: 240, fill: '#2563eb', label: 'append "Harishchandragad" → 34' },
  ]
  const segments = segs
    .map(
      (s) =>
        `<rect x="74" y="${s.y}" width="252" height="42" rx="6" fill="${s.fill}"/>` +
        `<text x="200" y="${s.y + 26}" text-anchor="middle" fill="#ffffff" font-size="12">${s.label}</text>`
    )
    .join('')
  const cars = [
    { name: 't1', count: '8 chars' },
    { name: 't2', count: '10 chars' },
    { name: 't3', count: '16 chars' },
    { name: 't4', count: '18 chars' },
    { name: 't5', count: '34 chars' },
  ]
  const railCars = cars
    .map((c, i) => {
      const x = 424 + i * 74
      return (
        `<rect x="${x}" y="178" width="68" height="40" rx="6" fill="#64748b"/>` +
        `<text x="${x + 34}" y="195" text-anchor="middle" fill="#ffffff" font-size="13">${c.name}</text>` +
        `<text x="${x + 34}" y="212" text-anchor="middle" fill="#ffffff" font-size="12">${c.count}</text>`
      )
    })
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 344" role="img" aria-label="The builder versus the concat loop: on the left one StringBuilder grows through five appends reaching 34 characters; on the right the naive plus loop discarded five temporary strings t1 through t5 onto the garbage rail, with t6 the surviving 34-character banner.">
  <g font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">
    <text x="200" y="30" text-anchor="middle" fill="#2563eb">ONE StringBuilder — 5 appends</text>
    <rect x="60" y="44" width="280" height="248" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
    ${segments}
    <text x="200" y="316" text-anchor="middle" fill="#1e293b">toString() → the 34-char banner</text>
    <text x="610" y="30" text-anchor="middle" fill="#dc2626">the naive + loop — five discarded temporaries</text>
    <line x1="416" y1="198" x2="800" y2="198" stroke="#94a3b8" stroke-width="1.5"/>
    ${railCars}
    <text x="608" y="244" text-anchor="middle" fill="#64748b" font-size="12">the garbage collector’s rail — five temporaries ride it</text>
    <rect x="505" y="262" width="240" height="40" rx="8" fill="#059669"/>
    <text x="625" y="287" text-anchor="middle" fill="#ffffff">t6 — the banner, kept</text>
    <text x="625" y="328" text-anchor="middle" fill="#64748b" font-size="12">same 34 characters as t5 — a different object</text>
  </g>
</svg>`
}

function jav23TrapSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 380" role="img" aria-label="The ignored return trap: the variable label points at the original string kalsubai, which is still intact; the call to toUpperCase returns the new string KALSUBAI, but nobody catches the return, so the new object falls discarded into the garbage zone while label still reads the original.">
  <defs>
    <marker id="jav23tArrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#059669"/>
    </marker>
    <marker id="jav23tArrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#2563eb"/>
    </marker>
    <marker id="jav23tArrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#dc2626"/>
    </marker>
  </defs>
  <g font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">
    <text x="410" y="26" text-anchor="middle" fill="#64748b">the ignored return — the mutation that never happened</text>
    <rect x="50" y="60" width="110" height="36" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
    <text x="105" y="83" text-anchor="middle" fill="#1e293b">label</text>
    <line x1="160" y1="78" x2="246" y2="78" stroke="#059669" stroke-width="1.8" marker-end="url(#jav23tArrG)"/>
    <rect x="250" y="54" width="170" height="44" rx="8" fill="#1e293b"/>
    <text x="335" y="81" text-anchor="middle" fill="#ffffff" font-size="14">kalsubai</text>
    <text x="335" y="118" text-anchor="middle" fill="#059669" font-size="12">the original — still intact</text>
    <rect x="480" y="58" width="230" height="40" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
    <text x="595" y="83" text-anchor="middle" fill="#1e293b">label.toUpperCase()</text>
    <line x1="420" y1="76" x2="476" y2="78" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav23tArrB)"/>
    <line x1="595" y1="98" x2="595" y2="156" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav23tArrB)"/>
    <text x="700" y="132" text-anchor="middle" fill="#2563eb" font-size="12">returns a new object</text>
    <rect x="500" y="160" width="190" height="44" rx="8" fill="#2563eb"/>
    <text x="595" y="187" text-anchor="middle" fill="#ffffff" font-size="14">KALSUBAI</text>
    <line x1="595" y1="204" x2="595" y2="256" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#jav23tArrR)"/>
    <text x="610" y="232" fill="#dc2626" font-size="12">nobody catches the return</text>
    <rect x="460" y="260" width="270" height="54" rx="10" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6 4"/>
    <text x="595" y="284" text-anchor="middle" fill="#dc2626">discarded — garbage collected</text>
    <text x="595" y="304" text-anchor="middle" fill="#dc2626" font-size="12">the fresh "KALSUBAI" is lost</text>
    <text x="410" y="352" text-anchor="middle" fill="#1e293b">println(label) still reads the original — it prints kalsubai, 8 characters</text>
  </g>
</svg>`
}

export const blocks23c: Block[] = [
  {
    kind: 'heading',
    text: 'The Method Census on the Trail Names',
  },
  {
    kind: 'para',
    text: 'Comparing strings is half the discipline. Reading them is the other half. The AP CS A curriculum keeps a short list of String methods — length, charAt, substring, indexOf, and the comparison family. This section walks the reading half on the club’s pinned names. Why those names? Because a method learned on a string you already know is a method you can predict on an exam string you have never seen. The census then adds the two bridges that connect text to arithmetic. One is **parsing**, which reads digits out of a string into an int. The other is formatting, which writes numbers back into text. Those two make the ledger possible. The stored "412" becomes Asha’s 412 km. The mean 304.0 becomes a printed "304.00".',
  },
  {
    kind: 'algorithm',
    title: 'The ends of the name — charAt',
    lines: [
      { code: 'String t = "Kalsubai";' },
      { code: 'System.out.println(t.charAt(0));', note: 'K — index 0, the first character' },
      { code: 'System.out.println(t.charAt(7));', note: 'i — index 7, the last of eight' },
      { code: 'System.out.println(t.length());', note: '8 — the count that makes 7 the last legal index' },
    ],
  },
  {
    kind: 'table',
    head: ['Call on "Kalsubai"', 'Returns'],
    rows: [
      ['charAt(0)', 'K'],
      ['charAt(7)', 'i'],
      ['length()', '8'],
    ],
  },
  {
    kind: 'para',
    text: 'The index law rides under charAt and under everything else in the census: string positions count from 0. So a string of length 8 has valid indices 0 through 7. The first character sits at 0. The last sits at length() − 1. Index 8 is out of bounds entirely — an error the exam loves to offer as a distractor. What charAt returns is a char: one UTF-16 code unit, a number you can see, exactly as seat 2.1 showed with the tier codes. The two ends of "Kalsubai" are K at index 0 and i at index 7. Those two calls are the whole idea. Hand the method an index. Receive the character standing there.',
  },
  {
    kind: 'para',
    text: 'The roster deserves the same treatment, because member names are the club’s other strings. Run length() down the five names. The census reads 4, 4, 6, 5, 4 — Asha, Bala, Chetan, Divya, Esha. Three members share the 4-character length. Chetan’s name runs 6. Divya’s runs 5. The census teaches two warnings in one table. Equal lengths do not mean equal strings — just as, in the last section, equal strings did not mean equal objects. On strings, the question you ask determines the answer you get.',
  },
  {
    kind: 'table',
    head: ['Member', 'Name', 'length()'],
    rows: [
      ['Asha', '"Asha"', '4'],
      ['Bala', '"Bala"', '4'],
      ['Chetan', '"Chetan"', '6'],
      ['Divya', '"Divya"', '5'],
      ['Esha', '"Esha"', '4'],
    ],
  },
  {
    kind: 'para',
    text: '**substring is the census’s sharpest tool and its sharpest trap**. The call s.substring(a, b) copies the characters at indices a through b − 1. Begin inclusive. End exclusive. The end is the first position *not* copied. Watch it on the fort name. "Harishchandragad".substring(0, 10) copies indices 0 through 9 and yields "Harishchan" — 10 characters. And the 10 came from the endpoints alone, as the derivation below proves once and for all.',
  },
  {
    kind: 'derivation',
    title: 'The window-length law',
    statement:
      'For any string, the call s.substring(a, b) copies the characters at indices a through b − 1 — never the character at index b itself.',
    steps: [
      {
        label: 'Mark the copy range',
        formula: 'a,\\ a + 1,\\ \\ldots,\\ b - 1',
        explanation:
          'The copy begins at index a, which is included. It stops one short of b, which is excluded — b is the first position not wanted.',
      },
      {
        label: 'Count the copied indices',
        formula: '(b - 1) - a + 1 = b - a',
        explanation:
          'The integers from a up to b − 1 number exactly b − a values. That count is the length of every substring window.',
      },
      {
        label: 'Check on the fort name',
        formula: '10 - 0 = 10',
        explanation:
          'substring(0, 10) on "Harishchandragad" yields "Harishchan" — and the census can verify it is exactly 10 characters.',
      },
    ],
    result: 'Every window s.substring(a, b) has length $b - a$ — the endpoints do the arithmetic for you.',
  },
  {
    kind: 'para',
    text: 'indexOf answers the complementary question. Not "what stands at index i" but "where does this text begin". The call scans left to right for the first place its argument appears as a run of consecutive characters. It returns that start index. If the text never appears, it returns −1. Try it on the fort name. indexOf("chandra") returns 6, because the letters c h a n d r a occupy indices 6 through 12 — the fort inside the name, sitting exactly where substring(6, 13) would cut it out.',
  },
  {
    kind: 'figure',
    caption:
      'The substring index line. The 16 characters of "Harishchandragad" sit in indexed cells 0 through 15. The shaded window [0, 10) marks substring(0, 10) → "Harishchan". The bracket above marks indexOf("chandra") → 6 — the run occupies indices 6 through 12. Index 10 is drawn as the exclusive end: the first position not copied.',
    svg: jav23IndexSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. Reading the window law on the index line',
    steps: [
      'Take the fort name "Harishchandragad" — 16 characters, so its valid indices run 0 through 15, and every window must end at or before 16.',
      'So, substring(0, 10) copies indices 0 through 9 — H a r i s h c h a n — the 10 characters "Harishchan". The d at index 10 is the first position excluded.',
      'Now, locate the inner fort: indexOf("chandra") returns 6, so the run c h a n d r a occupies indices 6 through 12.',
      'Check the second window against the same law: substring(6, 13) copies indices 6 through 12 — exactly the located run — and its length is $13 - 6 = 7$, the window-length law holding on a window the finder chose.',
      'Hence both windows read off one index line: "Harishchan" from [0, 10), "chandra" from [6, 13), and the arithmetic never once needed counting past the endpoints.',
    ],
    answer:
      'substring(0, 10) gives "Harishchan"; "chandra" begins at 6 and fills [6, 13) — length 13 − 6 = 7.',
  },
  {
    kind: 'para',
    text: 'Between reading text and writing text lies the ledger’s real job: turning text into numbers, and numbers back into text. The parse walk uses Integer.parseInt, which reads the digits out of a string and produces the corresponding int. Here is the scene. The club’s ledger stores Asha’s distance as the string "412". Integer.parseInt("412") produces the int 412 — the very value that anchors the km array {412, 265, 388, 154, 301}. But the method is strict. It accepts an optional sign and then digits. Nothing else. A string like "412 km" is refused with a **NumberFormatException**. The risk has a name because the exam prices it.',
  },
  {
    kind: 'algorithm',
    title: 'The parse walk — text into arithmetic',
    lines: [
      { code: 'String ledger = "412";', note: 'text — Asha’s distance as the ledger stores it' },
      { code: 'int kmAsha = Integer.parseInt(ledger);', note: 'the digits become the int 412' },
      { code: 'System.out.println(kmAsha);', note: '412 — now a number, free to join arithmetic' },
      { code: 'System.out.println(Integer.parseInt("41" + "2"));', note: 'the + builds "412" first, then parses 412 — join, then parse' },
    ],
  },
  {
    kind: 'table',
    head: ['Expression', 'Result'],
    rows: [
      ['Integer.parseInt("412")', 'the int 412'],
      ['Integer.parseInt("41" + "2")', 'the int 412'],
      ['Integer.parseInt("412 km")', 'NumberFormatException — parsing is strict'],
    ],
  },
  {
    kind: 'para',
    text: 'The format walk runs the bridge the other way. String.format takes a pattern holding **format specifiers** and fills in the values. %s takes a string. %d takes an integer. %.2f takes a floating-point value and forces two digits after the point. Watch it work. String.format("%s %d", "km", 412) builds the text "km 412". String.format("%.2f", 1520.0 / 5) builds "304.00" — the club mean of 304.0 dressed for the ledger. The printf method you met in chapter 1 is format’s stream cousin. printf writes the finished text straight to the console; format returns it as a string. Both speak the identical specifier language.',
  },
  {
    kind: 'algorithm',
    title: 'The format walk — arithmetic back into text',
    lines: [
      { code: 'String line = String.format("%s %d", "km", 412);', note: '%s takes a string, %d an integer — "km 412"' },
      { code: 'System.out.println(line);' },
      { code: 'double mean = 1520.0 / 5;', note: 'the km mean — 1,520 over 5 members, 304.0' },
      { code: 'System.out.println(String.format("%.2f", mean));', note: 'two digits after the point — 304.00' },
      { code: 'System.out.printf("%s %d%n", "km", kmAsha);', note: 'printf, the stream cousin — prints km 412 on its own line' },
    ],
  },
  {
    kind: 'table',
    head: ['Expression', 'Result'],
    rows: [
      ['String.format("%s %d", "km", 412)', '"km 412"'],
      ['String.format("%.2f", 1520.0 / 5)', '"304.00"'],
      ['printf("%s %d%n", "km", 412)', 'km 412 — written to the console'],
    ],
  },
  {
    kind: 'para',
    text: 'Parse and format are inverses in spirit, and the two ends of every honest ledger. Watch the club’s round trip. It reads distances as text. It parses them into arithmetic, where the sum 1,520 and the mean 304.0 live. Then it formats the results back into lines fit to print. Notice the discipline holding even here. parseInt and format never touched a string. They read one and built another. That is the immutability contract surviving its busiest section. It is why the census could run every method on the same three names from start to finish.',
  },
  {
    kind: 'heading',
    text: 'The Builder, and When to Reach for It',
  },
  {
    kind: 'para',
    text: 'Now the bill from the design bet comes due. The club wants a banner joining the three trail names with a separator: "Kalsubai, Rajgad, Harishchandragad". That is 34 characters, as the census arithmetic confirms (8 + 2 + 6 + 2 + 16). Build it with + inside a loop, and the banner costs a fresh object per pass. Each join manufactures a slightly longer string. The previous one becomes garbage the moment the variable is repointed. That churn is the immutability price. It is not a leak — the garbage collector reclaims every discard. But a program assembling text this way in a hot loop pays for objects it never keeps.',
  },
  {
    kind: 'algorithm',
    title: 'The builder loop — five appends, one object',
    lines: [
      { code: 'String[] trails = { "Kalsubai", "Rajgad", "Harishchandragad" };', note: 'an array of String — references, seat 2.4’s world' },
      { code: 'StringBuilder b = new StringBuilder();', note: 'ONE builder, empty' },
      { code: 'for (int i = 0; i < trails.length; i++) {' },
      { code: '    if (i > 0) {', note: 'no separator before the first name' },
      { code: '        b.append(", ");', note: 'appends 2 and 4 — the separators' },
      { code: '    }' },
      { code: '    b.append(trails[i]);', note: 'appends 1, 3, 5 — the names' },
      { code: '}' },
      { code: 'String banner = b.toString();', note: 'the finished 34-character banner' },
      { code: 'System.out.println(banner);' },
    ],
  },
  {
    kind: 'table',
    head: ['Append', 'Piece', 'Builder now holds'],
    rows: [
      ['1', '"Kalsubai"', '8 characters'],
      ['2', '", "', '10 characters'],
      ['3', '"Rajgad"', '16 characters'],
      ['4', '", "', '18 characters'],
      ['5', '"Harishchandragad"', '34 characters'],
    ],
  },
  {
    kind: 'para',
    text: 'The **StringBuilder** class is the builder bet’s answer. A builder is a mutable character workshop — mutable means it CAN be changed. append adds characters to the end of the one object, in place. toString at the end hands back a finished String. The walk above runs five appends — name, separator, name, separator, name — on ONE object. It grows from empty to 34 characters. It never manufactures an intermediate string. The final toString builds exactly one String: the banner itself. Count the objects on the assembly path. One builder, plus one finished string. Two.',
  },
  {
    kind: 'para',
    text: 'Set the naive version beside it and count honestly — the count is the whole argument. The loop below joins with + instead of the builder. It uses seat 2.2’s ternary to pick the separator: ", " between names, the empty string after the last. Read the code first. Then walk the table line by line. Every row is one runtime join, and every join manufactures a fresh object.',
  },
  {
    kind: 'algorithm',
    title: 'The naive join — the price paid in objects',
    lines: [
      { code: 'String card = "";', note: 'start from the empty string' },
      { code: 'for (int i = 0; i < trails.length; i++) {' },
      {
        code: '    card = card + trails[i] + (i < trails.length - 1 ? ", " : "");',
        note: 'a ternary picks the separator — the last pass appends the empty string',
      },
      { code: '}' },
      { code: 'System.out.println(card);', note: 'the same 34 characters — but six fresh objects were manufactured to get here' },
    ],
  },
  {
    kind: 'table',
    head: ['Runtime step', 'Fresh object manufactured', 'Fate'],
    rows: [
      ['pass 1 — card + "Kalsubai"', 't1: "Kalsubai", 8 chars', 'discarded at the next join'],
      ['pass 1 — t1 + ", "', 't2: "Kalsubai, ", 10 chars', 'discarded at the next join'],
      ['pass 2 — t2 + "Rajgad"', 't3: "Kalsubai, Rajgad", 16 chars', 'discarded at the next join'],
      ['pass 2 — t3 + ", "', 't4: "Kalsubai, Rajgad, ", 18 chars', 'discarded at the next join'],
      ['pass 3 — t4 + "Harishchandragad"', 't5: the 34-char banner text', 'discarded at the next join'],
      ['pass 3 — t5 + ""', 't6: the same 34 chars, a new object', 'the survivor — card refers here'],
    ],
  },
  {
    kind: 'para',
    text: 'Count honestly, because the arithmetic hides the lesson’s last surprise. Six + operations ran. So six fresh string objects were manufactured, and the first five were discarded — the **five discarded temporaries** of the design bet’s price. Look at the last row twice. The final join appends the empty string — and still manufactures a new object. Why? Because a runtime + always builds, even a pointless one. And t5, discarded, held the exact 34 characters that t6 holds. Identical text. Different objects. The pool is nowhere in sight, because nothing here was a literal. So there is the bill: the naive loop, six objects; the builder’s version, two.',
  },
  {
    kind: 'para',
    text: 'Neither tool is a virtue. Each has its place, and the exam’s instinct question is which to reach for. A single + expression is fine — even a long chain like name + ", " + city + " " + km. Why? The compiler assembles the whole expression in one pass, and the temporaries never happen. The + inside println is the same story, and it appears all over this book. The builder wins when assembly is spread across time: a loop, a file read line by line, input arriving piece by piece. Counting that cost — how the discarded objects grow as the loop grows — is growth-rate theory, and the Algorithms shelf owns it. This chapter owns the Java of it. The one-line rule: many statements building one string — builder; one expression — plus.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The standing questions',
    text: 'The AP CS A strings unit and the OCA register return to three shapes, and all three are pinned in this lesson. Shape one: the == vs equals walk (Illustration 1 — ask which side was built at runtime). Shape two: the substring index law (end exclusive, window length b − a — Illustration 2). Shape three: the mutation-ignored trap (a bare toUpperCase whose return falls on the floor — the warn callout of the walk section). Walk every predict-the-output through those three, and the printed booleans assemble themselves.',
  },
  {
    kind: 'para',
    text: 'This lesson gave the club its vocabulary: names that never change, a pool that shares them, a window law that reads them, and a builder for the one job they cannot do. The next seat hands the club its arithmetic back in bulk — arrays. The km distances {412, 265, 388, 154, 301} stop being five separate values. They become one indexed structure. The trips become a 3 by 2 grid. Every loop shape from seat 2.2 walks them. Strings were the language’s words. Arrays are its sentences. And the two-worlds honesty of references, learned here at the pool plate, is exactly the honesty that an array of String will demand next.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'String a = "Kalsubai"; String b = new String("Kalsubai"); — what does this program print: System.out.println((a == b) + " " + a.equals(b));',
        options: [
          'true true',
          'false true',
          'false false',
          'true false',
          'It does not compile — == cannot compare reference variables.',
        ],
        answer: 1,
        explain:
          'a == b is false. The literal "Kalsubai" is interned in the pool, while new String manufactures a separate heap object — and == compares addresses, never characters. a.equals(b) is true. Both objects hold the same 8 characters, and equals compares characters in order. Option 0 assumes == compares content. Option 2 assumes equals also fails on matching content. Option 3 reverses both verdicts. Option 4 fails because == is legal on references — it simply compares stored addresses, and that legality is precisely why the trap exists.',
      },
      {
        q: 'String t = "Harishchandragad"; — what does t.substring(6, 13) return?',
        options: ['"chandrag"', '"chandr"', '"handra"', '"chandra"', 'It throws StringIndexOutOfBoundsException.'],
        answer: 3,
        explain:
          'The window law copies from begin 6 inclusive to end 13 exclusive. That is indices 6 through 12, which spell c h a n d r a, with length 13 − 6 = 7. Option 0 wrongly includes index 13, the g. Option 1 stops one character early. Option 2 starts at 7, one past the c that indexOf("chandra") reports at 6. Option 4 fails because both 6 and 13 lie inside the valid range — the end may equal the length, and here 13 is well within 0 to 16.',
      },
      {
        q: 'String trail = "Rajgad"; trail.toUpperCase(); System.out.println(trail); — what prints?',
        options: [
          'RAJGAD',
          'rajgad',
          'Rajgad RAJGAD',
          'Rajgad',
          'It does not compile — a discarded return value is an error.',
        ],
        answer: 3,
        explain:
          'toUpperCase returns a NEW string and never edits the original. The returned "RAJGAD" is simply ignored, because no variable catches it — trail still refers to "Rajgad", so the program prints Rajgad. Option 0 forgets the return discipline entirely. Option 1 names a different method that was never called. Option 2 expects one println to print two values from a single argument. Option 4 fails because Java allows an ignored result — the code compiles and runs; it just changes nothing.',
      },
      {
        q: 'double mean = 1520.0 / 5; System.out.println(String.format("%.2f", mean)); — what prints?',
        options: ['304.00', '304.0', '304', '304,00', '1520.00'],
        answer: 0,
        explain:
          'The club’s 1,520 km over 5 members is 304.0. And %.2f formats a floating-point value with exactly two digits after the decimal point, padding with a zero — 304.00. Option 1 is what the raw double would print, not the formatted string. Option 2 imagines integer-style truncation, but %.2f never drops the fraction it was asked to show. Option 3 requires the comma flag in the specifier, which is not written. Option 4 formats the sum 1,520 rather than the mean that was passed in.',
      },
      {
        q: 'String name = "Kalsubai"; — what does this print: System.out.println(name.charAt(0) + " " + name.charAt(7) + " " + name.length());',
        options: ['K a 8', 'K i 9', 'K i 7', 'K i 8', 'It throws StringIndexOutOfBoundsException.'],
        answer: 3,
        explain:
          '"Kalsubai" has 8 characters at indices 0 through 7. So charAt(0) is K, charAt(7) is the final i, and length() is 8 — the line prints K i 8. Option 0 picks a as the last character, but a sits at indices 1 and 6, never 7. Options 1 and 2 misreport the length as 9 or 7. Option 4 fails because 0 and 7 are both valid indices — 8 would throw, 7 is the last legal one.',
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
            q: 'The club prints a trail card with this walk: String t = "Rajgad"; String u = t.toUpperCase(); — and then prints t, then u, then t again. Predict the three printed lines, and say which line proves the immutability contract.',
            solution: [
              'Take: t refers to the literal "Rajgad" — 6 characters at indices 0 through 5, the census-pinned length of the trail name.',
              'So, toUpperCase() cannot edit that object. The contract says the call returns a NEW string: u is bound to the new object "RAJGAD", while t still refers to "Rajgad".',
              'Now, the first println prints t → Rajgad; the second prints u → RAJGAD; the third prints t again → Rajgad.',
              'Check: case conversion never changes length — "RAJGAD" also counts 6 characters, so both objects agree with the census.',
              'Hence the lines are Rajgad, RAJGAD, Rajgad — and the third line is the proof: after the call, the original object is untouched.',
            ],
            answer: 'Rajgad, then RAJGAD, then Rajgad — the third line proves the original never changed.',
          },
          {
            q: 'The ledger desk runs: String first = "Kalsu"; String second = "bai"; String full = first + second; — and prints full, full.length(), full == "Kalsubai", and full.equals("Kalsubai"). Predict the four printed lines.',
            solution: [
              'Take: "Kalsu" is 5 characters and "bai" is 3 — the two halves of the tallest peak’s name.',
              'So, the + operator — the one sanctioned overload in the language — joins them in order into "Kalsubai", which has 8 characters.',
              'Now, because first and second are variables rather than literals, the join happens at RUNTIME. The result is a brand-new heap object, and only literals are interned.',
              'Check: full == "Kalsubai" compares that fresh object’s address against the pooled literal’s address — two objects, so false. full.equals("Kalsubai") compares the 8 characters — a match, so true.',
              'Hence the four lines: Kalsubai, 8, false, true — content and address answered differently, exactly as the pool plate drew them.',
            ],
            answer: 'Kalsubai, 8, false, true — the runtime join is a new object, so only equals reports a match.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The club reads the fort name "Harishchandragad" (16 characters). Predict t.substring(0, 10), t.indexOf("chandra"), t.substring(6, 13), and the length of that last window.',
            solution: [
              'Take: the name has 16 characters, so its valid indices run 0 through 15 and every window must end at or before 16.',
              'So, substring(0, 10) copies indices 0 through 9 — begin inclusive, end exclusive — yielding the 10 characters "Harishchan".',
              'Now, indexOf("chandra") scans left to right and returns the start of the first match: the c sits at index 6, the fort inside the name.',
              'Check: substring(6, 13) therefore copies indices 6 through 12 — exactly the located run — and its length is 13 − 6 = 7 by the window-length law.',
              'Hence: "Harishchan", 6, "chandra", 7 — two windows and a find, all read off the same index line.',
            ],
            answer: '"Harishchan", 6, "chandra", and window length 7 (13 − 6).',
          },
          {
            q: 'The ledger stores Asha’s distance as the string "412". Predict Integer.parseInt("412"), String.format("%s %d", "km", 412), String.format("%.2f", 1520.0 / 5), and what Integer.parseInt("412 km") does.',
            solution: [
              'Take: "412" is a 3-character string — text, not a number — and the km array’s first entry is the int 412 that the roster already pins.',
              'So, Integer.parseInt walks the digits and produces the int 412 — the value that can join arithmetic such as the club sum 1,520.',
              'Now, format turns arithmetic back into text. %s takes a string in place and %d an integer, so String.format("%s %d", "km", 412) builds "km 412".',
              'Check: the mean is 1,520 km ÷ 5 = 304.0, and %.2f asks for exactly two digits after the point — "304.00".',
              'Hence: 412, "km 412", "304.00" — and "412 km" is refused with NumberFormatException, because parsing accepts digits and an optional sign. Nothing else.',
            ],
            answer: '412, "km 412", "304.00"; "412 km" throws NumberFormatException — parsing is strict.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The club joins the three trail names with ", " into one banner, both ways: the StringBuilder loop and the naive + loop from this section (the ternary version). Walk both loops and count the objects each manufactures. Which objects land on the garbage rail, and what does the survivor hold?',
            solution: [
              'Take: the pieces are "Kalsubai" (8), "Rajgad" (6), and "Harishchandragad" (16) — 30 characters — plus two separators of 2 characters each: a 34-character banner.',
              'So, the builder loop makes five appends — name, separator, name, separator, name — on ONE StringBuilder that grows in place from empty to 34 characters; toString() then hands back the banner.',
              'Now, the naive loop concatenates at runtime on every pass — even the last pass’s empty separator manufactures a fresh string. Six + results in all, t1 through t6.',
              'Check: t1 "Kalsubai" is discarded at the next join, and so on through t5 — five discarded temporaries; t6, holding the same 34 characters as t5 but at a new address, is the only survivor.',
              'Hence one builder plus one finished string against six manufactured objects with five discarded: the immutability price, named and counted.',
            ],
            answer:
              'The builder: one object grown by five appends. The + loop: five discarded temporaries (t1–t5) and t6, the 34-character survivor.',
            figures: [
              {
                caption:
                  'The builder-versus-concat plate. Left: one StringBuilder grows through five appends — 8, 10, 16, 18, 34 characters — then toString hands back the banner. Right: the naive + loop’s five discarded temporaries t1–t5 ride the garbage rail, while t6 — the same 34 characters as t5, in a different object — is kept.',
                svg: jav23BuilderSvg(),
              },
            ],
          },
          {
            q: 'A member writes: String label = "kalsubai"; label.toUpperCase(); System.out.println(label + " " + label.length()); — what prints, and why? Then write the one-line fix and say what the fixed program prints.',
            solution: [
              'Take: label refers to the literal "kalsubai" — 8 characters, the case-shifted spelling of the pinned trail name.',
              'So, the bare call label.toUpperCase() really runs, and it really manufactures the new string "KALSUBAI". But nobody catches the return — so the fresh object falls on the floor.',
              'Now, label still refers to the original object, so the println reads the untouched string: kalsubai, then its length 8.',
              'Check: the fix is reassignment — label = label.toUpperCase(); — which repoints the variable at the new object; the original is still never edited, merely no longer referred to by label.',
              'Hence the broken line prints kalsubai 8, and the fixed program prints KALSUBAI 8 — same length both times, because changing case never changes the count.',
            ],
            answer: 'It prints kalsubai 8; the fix label = label.toUpperCase(); prints KALSUBAI 8.',
            figures: [
              {
                caption:
                  'The ignored-return trap. The variable label points at the intact original "kalsubai". The call toUpperCase returns the new object "KALSUBAI" — but nobody catches the return. So the new string falls discarded into the garbage zone, while the println still reads the original.',
                svg: jav23TrapSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 24 part part-jav24-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE ARRAY MEMORY MAP: five indexed cells with the    */
/* values 412/265/388/154/301, the index ruler 0…4 below, km[5] past    */
/* the fence with the exception card, and the aggregate census strip.  */
/* ------------------------------------------------------------------ */

function jav24ArraySvg(): string {
  const values = [412, 265, 388, 154, 301]
  const owners = ['Asha', 'Bala', 'Chetan', 'Divya', 'Esha']
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 372" role="img" aria-label="The array memory map for int[] km holding 412, 265, 388, 154, 301. Five cells in a row, one per member: Asha 412, Bala 265, Chetan 388, Divya 154, Esha 301. The variable km is a dark card at the left pointing at the whole row. The index ruler beneath the cells reads 0 to 4. A dashed sixth cell past the fence marks km[5], which throws ArrayIndexOutOfBoundsException — index 5 out of bounds for length 5. The bottom strip states the aggregate census: sum 1,520, mean 304.0, max 412, min 154.">`)
  parts.push(`<defs><marker id="j24aBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">int[] km = {412, 265, 388, 154, 301}; — five slots, one fence</text>`)
  parts.push(`<rect x="20" y="84" width="104" height="64" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="72" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#ffffff">km</text>`)
  parts.push(`<text x="72" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">int[] · length 5</text>`)
  parts.push(`<line x1="128" y1="116" x2="150" y2="116" stroke="#2563eb" stroke-width="2" marker-end="url(#j24aBlue)"/>`)
  const x0 = 160
  const cw = 88
  for (let i = 0; i < 5; i++) {
    const cx = x0 + i * cw
    parts.push(`<rect x="${cx}" y="84" width="${cw}" height="64" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx + 44}" y="124" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#1e293b">${values[i]}</text>`)
    parts.push(`<text x="${cx + 44}" y="76" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${owners[i]}</text>`)
    parts.push(`<text x="${cx + 44}" y="170" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">${i}</text>`)
  }
  parts.push(`<text x="148" y="170" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">index</text>`)
  parts.push(`<rect x="600" y="84" width="88" height="64" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>`)
  parts.push(`<text x="644" y="124" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" fill="#94a3b8">?</text>`)
  parts.push(`<text x="644" y="170" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">5</text>`)
  parts.push(`<text x="380" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">valid indices 0 … 4 — the last index is length − 1</text>`)
  parts.push(`<text x="644" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">km[5] → throws</text>`)
  parts.push(`<rect x="20" y="212" width="760" height="60" rx="8" fill="#dc2626" fill-opacity="0.08" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="236" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">ArrayIndexOutOfBoundsException — the fence at index 5</text>`)
  parts.push(`<text x="400" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">Index 5 out of bounds for length 5 — the runtime checks every index against the length, every time</text>`)
  const chips: [string, string][] = [
    ['sum', '1,520'],
    ['mean', '304.0'],
    ['max', '412 · Asha'],
    ['min', '154 · Divya'],
  ]
  for (let i = 0; i < 4; i++) {
    const cx = 20 + i * 194
    parts.push(`<rect x="${cx}" y="296" width="178" height="48" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx + 89}" y="314" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${chips[i][0]}</text>`)
    parts.push(`<text x="${cx + 89}" y="334" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#1e293b">${chips[i][1]}</text>`)
  }
  parts.push(`</svg>`)
  return parts.join('')
}

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 2.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson23: Lesson = {
  id: 'jav-string-immutability',
  number: '2.3',
  title: 'Strings’ Immutability Discipline',
  concepts: [
    'the immutability contract: every String method RETURNS a new string, the original untouched — "Rajgad".toUpperCase() → "RAJGAD", the original stays',
    'the design bet and its price: the pool can exist, sharing is safe, hash codes cache — but a loop of + manufactures discarded temporaries',
    'the pool and the equality trap: literals intern ("Kalsubai" used twice is one object), new String never interns, == compares references while equals compares content — the classic predict-the-output',
    'the method census on the trail names: length 8/6/16, charAt the two ends, substring(0, 10) = "Harishchan" (0-inclusive, 10-exclusive), indexOf("chandra") = 6, equalsIgnoreCase',
    'the parse and format walks: Integer.parseInt("412") = 412 (the NumberFormatException risk), String.format with %s %d, printf with %.2f → 304.00',
    'StringBuilder: 5 trail appends on ONE builder (34 chars joined) against 5 discarded temporaries — when the builder wins (loops) and when + is fine (one expression)',
  ],
  objectives: [
    'say the immutability contract in your own words and prove it with toUpperCase on a trail name',
    'predict == vs equals on literals, new String, and the pool',
    'read the substring window law on the indexed line [0, 10)',
    'walk parseInt and name its failure mode',
    'choose between + and StringBuilder by looking at the concatenation shape',
  ],
  prerequisites: [
    'jav-primitives-versus-references',
    'jav-selection-iteration-census',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ap-csa',
  ],
  blocks: [...blocks23a, ...blocks23b, ...blocks23c],
}

