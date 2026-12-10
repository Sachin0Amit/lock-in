import type { Block } from '../../../src/data/library/types'

function jav23ChainSvg(): string {
  const stations = [
    { x: 70, w: 190, label: '.substring(0, 5)' },
    { x: 320, w: 190, label: '"Kalsu" + "bai"' },
    { x: 570, w: 200, label: '.toUpperCase()' },
  ]
  const outputs = [
    { x: 85, w: 160, label: 'Kalsu' },
    { x: 335, w: 160, label: 'Kalsubai' },
    { x: 585, w: 170, label: 'KALSUBAI' },
  ]
  const stationBoxes = stations
    .map(
      (s) =>
        `<rect x="${s.x}" y="190" width="${s.w}" height="38" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>` +
        `<text x="${s.x + s.w / 2}" y="213" text-anchor="middle" fill="#1e293b">${s.label}</text>`
    )
    .join('')
  const outputPlates = outputs
    .map(
      (o) =>
        `<rect x="${o.x}" y="280" width="${o.w}" height="36" rx="8" fill="#2563eb"/>` +
        `<text x="${o.x + o.w / 2}" y="303" text-anchor="middle" fill="#ffffff" font-size="14">${o.label}</text>`
    )
    .join('')
  const dropArrows = outputs
    .map(
      (o) =>
        `<line x1="${o.x + o.w / 2}" y1="230" x2="${o.x + o.w / 2}" y2="276" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav23cArr)"/>`
    )
    .join('')
  const flowArrows = [
    { x1: 260, x2: 316 },
    { x1: 510, x2: 566 },
  ]
    .map(
      (a) =>
        `<line x1="${a.x1}" y1="209" x2="${a.x2}" y2="209" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav23cArr)"/>`
    )
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 400" role="img" aria-label="The immutable chain: the original string Kalsubai passes through substring, concatenation and toUpperCase stations; each station returns a new string object; the original object never changes.">
  <defs>
    <marker id="jav23cArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#2563eb"/>
    </marker>
  </defs>
  <g font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">
    <text x="148" y="24" text-anchor="middle" fill="#64748b">the original object</text>
    <rect x="48" y="38" width="200" height="46" rx="8" fill="#1e293b"/>
    <text x="148" y="67" text-anchor="middle" fill="#ffffff" font-size="14">Kalsubai</text>
    <rect x="110" y="96" width="76" height="22" rx="6" fill="#d97706"/>
    <text x="148" y="112" text-anchor="middle" fill="#ffffff" font-size="12">immutable</text>
    <path d="M 238 88 C 290 130, 230 160, 180 186" fill="none" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav23cArr)"/>
    ${stationBoxes}
    ${flowArrows}
    ${dropArrows}
    ${outputPlates}
    <text x="415" y="334" text-anchor="middle" fill="#dc2626" font-size="12">same characters as the original — a different object</text>
    <line x1="60" y1="344" x2="790" y2="344" stroke="#94a3b8" stroke-width="1.5"/>
    <text x="425" y="366" text-anchor="middle" fill="#64748b" font-size="12">each call returns a NEW String object — the original plate never changes</text>
  </g>
</svg>`
}

export const blocks23a: Block[] = [
  {
    kind: 'heading',
    text: 'The Contract: a String Never Changes',
  },
  {
    kind: 'para',
    text: 'The trek club runs on names. Chapter 1 pinned the three trails on its ledger — Kalsubai at 1,646 m, Harishchandragad at 1,422 m, Rajgad at 1,318 m — and every one of those names is a piece of text. In Java, text lives in the **String** class: a String object holds an ordered sequence of characters, and every quoted stretch of source text, like "Kalsubai", is such an object. The roster rides on strings too — Asha, Bala, Chetan, Divya, Esha — along with every line those programs have ever printed. Strings have been quietly carrying this entire book, and this is the lesson where the book finally inspects them.',
  },
  {
    kind: 'para',
    text: 'The inspection matters because strings are almost too convenient. They print, they join, they slice, they compare, and nothing ever visibly breaks — which is exactly how their discipline escapes notice. Underneath all that convenience sits a rule the language’s designers chose deliberately and enforced absolutely: an object of class String, once created, can never be changed. Not one character, not ever, not by any method in the class — and the class carries close to a hundred of them. The word for this property is *immutable*. This lesson has one mission: to make that contract impossible to unsee, because every classic string question on the AP CS A exam and the OCA register is this contract wearing a different disguise.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The immutability contract',
    text: 'An object of the class String is immutable: once created, none of its characters can ever be modified. Every String method that looks like a change — toUpperCase, substring, concat, replace — instead manufactures and returns a brand-new String object, and the object the method was called on comes away untouched. There is no editing method anywhere in the class; the contract has no exceptions.',
  },
  {
    kind: 'para',
    text: 'Seat 2.1 drew the two worlds, and strings live entirely in the second one. A primitive variable holds its value directly; a String variable is a *reference variable* — it holds the address of an object living on the heap, not the characters themselves. That split is what makes the contract coherent, because it separates two things a beginner tends to blur into one. The variable can be repointed, assigned a new address, as often as you like. The object it points at can never be edited. When a program appears to change a string, it is always the first event and never the second — and telling those two apart is the exact skill this lesson trains.',
  },
  {
    kind: 'para',
    text: 'So what does a programmer do when a string genuinely must be "updated"? You repoint the variable at a new object. Say the club wants its tallest peak’s name in capitals: take the variable holding "Kalsubai", call toUpperCase() on it, and assign the returned address back into the same variable. Only the assignment moves; the original object stands untouched on the heap, and a second object now exists beside it.',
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
    text: 'Read that table twice, because "changed" lives in it twice with two different meanings. The variable changed — it swapped one address for another. The objects did not — "Kalsubai" was never in any danger, and "KALSUBAI" was manufactured, not modified. This repoint-and-replace pattern is the honest way to speak of updating a string in Java, and the traps later in this lesson are all built from believing an edit happened when only a repoint did.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'String',
        def: 'the standard-library class whose objects hold ordered sequences of characters; all Java text lives in it.',
      },
      {
        term: 'immutable',
        def: 'the guarantee that an object’s contents can never be modified after creation; String carries this guarantee absolutely.',
      },
      {
        term: 'string literal',
        def: 'a quoted run of characters written directly in the source, like "Rajgad"; each literal is a String object.',
      },
      {
        term: 'reference variable',
        def: 'a variable that holds the address of an object on the heap rather than a value; every String variable is one.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Begin the work with a census the club already knows. The three trail names have three lengths, and the length() method counts them out: "Kalsubai" holds 8 characters, "Rajgad" holds 6, "Harishchandragad" holds 16. Those three numbers — 8, 6, 16 — are pinned in the club’s ledger, and they will carry every example in this lesson. It is worth printing them from an actual program before anything tests the contract, because a number you have watched a machine produce is a number you can defend on an exam.',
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
    text: 'Read the census the way the compiler does. Each quoted name is a literal, so each names a String object; each variable stores that object’s address; length() walks the object’s characters and reports the count — 8, 6, 16. Two small details earn exam points. First, length() is a method, written with parentheses; the .length you will meet on arrays in seat 2.4 is a field, written without them, and the asymmetry is a standing trick question. Second, nothing in this program attempts a change, so the contract has not yet been tested. The test comes next, and it is the whole lesson.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The C world’s editable text',
    text: 'Before Java, the working language of text was the C char array — a block of characters you could overwrite freely. That freedom bred a family of bugs with a name of their own: one function edits a string in place while a second pointer into the same block reads it mid-edit. Java’s designers priced that history and inverted the default — text became read-only, and the overwrite bug became unwritable. A C programmer feels the loss ("how do I change a character?"), but the loss is the feature: code that cannot edit what it did not build is code you can read without fear.',
  },
  {
    kind: 'heading',
    text: 'The Immutability Walk',
  },
  {
    kind: 'para',
    text: 'Here is the walk that gives the lesson its name. Take "Rajgad", call toUpperCase() on it, and print three lines: the original, the returned value, then the original again. The third line is the entire lesson in miniature. Predict all three before reading on — predict-the-output is this chapter’s signature discipline, both the AP and OCA registers lean on it, and strings are its favorite stage.',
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
    text: 'The third line prints Rajgad, and that is the contract holding. When toUpperCase() ran, it did not reach into the object t refers to and overwrite letters — it could not, by design. It manufactured a brand-new object holding "RAJGAD" elsewhere on the heap and handed back the new object’s address; the declaration caught that address into u. Two objects now exist, "Rajgad" and "RAJGAD", and t and u hold one address each. Even the length is preserved — "RAJGAD" still counts 6 characters, because changing case swaps code units and never adds or removes one.',
  },
  {
    kind: 'para',
    text: 'The walk generalizes to every method the class owns. substring returns a new string; concat returns a new string; replace returns a new string; the + operator is a concatenation in disguise and returns a new string every time it runs. Picture each call as a station on a factory line: the original object slides in, is read, and slides out untouched, while a fresh object rolls off the side onto a rail of returns. No station in this factory owns editing machinery — the factory was built without any, on purpose, and the figure below draws the assembly line.',
  },
  {
    kind: 'figure',
    caption:
      'The immutable chain. The original "Kalsubai" object sits locked at the head of the line; substring(0, 5) returns the new object "Kalsu"; the + joins "Kalsu" and "bai" into a further new object that happens to spell "Kalsubai" again; toUpperCase returns "KALSUBAI". Three calls, four objects — the original plate never changed.',
    svg: jav23ChainSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure slowly, because its middle station hides the sharpest edge of the whole chapter. The join of "Kalsu" and "bai" spells "Kalsubai" — the same 8 characters as the original object at the head of the line — yet it is a different object, manufactured fresh by the +. Identical text, separate objects. That distinction is invisible to the eye and decisive to the == operator, and it detonates in the next section. For now, keep the picture: calls read the original, return the new, and the chain grows sideways off a locked plate.',
  },
  {
    kind: 'para',
    text: 'Notice the shape of every station: receiver.method(arguments). The receiver is read, a value comes back, and whoever catches the return owns it. That frame explains why a bare call can accomplish nothing. Writing city.toUpperCase(); on its own line addresses the object and runs the station — the new object really is manufactured — but the returned address falls uncaptured. Java does not warn you, because discarding a return value is perfectly legal; the fresh object is simply garbage almost at birth. The discipline this lesson drills: a String method’s result is a gift — assign it, print it, pass it to another method — or it is lost.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The ignored return',
    text: 'A bare call changes nothing. Given String city = "pune"; followed by the lone statement city.toUpperCase();, a later println of city still prints pune, not PUNE. The call really ran, and the fresh "PUNE" object really was manufactured — but no variable caught the returned address, so city still refers to the original. Discarding a return value is legal, so the compiler stays silent: the bug is invisible to the tools and obvious only to someone who knows the contract.',
  },
  {
    kind: 'para',
    text: 'The + operator earns its own paragraph because it is the only operator Java ever overloaded for programmer-facing work. Chapter 1’s ledger recorded the bet: + between numbers adds; + with a String on either side joins the two into one; and Java permits no other operator overloading anywhere in the language — the designers shut that door on purpose and opened exactly this one window. The club’s tallest peak can even be spelled by the machine itself: join "Kalsu" with "bai" and out comes "Kalsubai", all 8 characters of it. But this lesson’s law rides even here: at runtime, the + manufactures a new object and never edits its operands.',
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
    text: 'Why would a language choose a rule so inconvenient? Because immutability is not a limitation bolted onto strings — it is a design bet, placed on purpose, and it pays three separate dividends: a pool of shared literals, aliasing without fear, and hash codes computed once. It also carries one honest price: assembling a string piece by piece inside a loop manufactures throwaway objects by the handful. The next section cashes the dividends and names the trap that rides along with the first one — the equality trap that has caught a generation of candidates — and the final section pays the price honestly and introduces the class built to avoid it.',
  },
]
