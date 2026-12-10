import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE ROSTER AS TYPES: the 5-member table with each   */
/* column typed (String / int / String / char / int / int).            */
/* ------------------------------------------------------------------ */

function jav21RosterSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 336" role="img" aria-label="The roster as types. The five-member club table: columns Member, Age, Home city, Tier, Annual fee, km 2026, each column carrying its Java type on a band under the header — String, int, String, char, int, int. The rows read Asha 34 Pune G 2,400 412; Bala 28 Nashik T 1,800 265; Chetan 41 Pune M 2,000 388; Divya 25 Delhi T 1,800 154; Esha 31 Delhi G 2,400 301. Under the table: the four value columns age, tier, fee and km hold their values in the row itself; the two text columns member and city hold addresses naming String objects on the heap; and the means wait for the double world — 159.0 divided by 5 is 31.8 years, and 1,520.0 divided by 5 is 304.0 kilometres.">`)
  const cols = [
    { x: 90, w: 120, head: 'Member', type: 'String' },
    { x: 210, w: 70, head: 'Age', type: 'int' },
    { x: 280, w: 120, head: 'Home city', type: 'String' },
    { x: 400, w: 60, head: 'Tier', type: 'char' },
    { x: 460, w: 130, head: 'Annual fee', type: 'int' },
    { x: 590, w: 120, head: 'km 2026', type: 'int' },
  ]
  const rows = [
    ['Asha', '34', 'Pune', 'G', '2,400', '412'],
    ['Bala', '28', 'Nashik', 'T', '1,800', '265'],
    ['Chetan', '41', 'Pune', 'M', '2,000', '388'],
    ['Divya', '25', 'Delhi', 'T', '1,800', '154'],
    ['Esha', '31', 'Delhi', 'G', '2,400', '301'],
  ]
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the roster as types — every column priced</text>`)
  parts.push(`<rect x="90" y="48" width="620" height="188" fill="none" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<rect x="90" y="48" width="620" height="30" fill="#1e293b"/>`)
  for (const c of cols) {
    parts.push(`<text x="${c.x + c.w / 2}" y="67" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${c.head}</text>`)
  }
  parts.push(`<rect x="90" y="78" width="620" height="28" fill="#059669" fill-opacity="0.12"/>`)
  for (const c of cols) {
    parts.push(`<text x="${c.x + c.w / 2}" y="96" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">${c.type}</text>`)
  }
  for (let r = 0; r < rows.length; r++) {
    const y = 106 + r * 26
    for (let k = 0; k < cols.length; k++) {
      parts.push(`<text x="${cols[k].x + cols[k].w / 2}" y="${y + 17}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${rows[r][k]}</text>`)
    }
  }
  for (const c of cols) {
    parts.push(`<line x1="${c.x}" y1="48" x2="${c.x}" y2="236" stroke="#94a3b8" stroke-width="1"/>`)
  }
  parts.push(`<line x1="710" y1="48" x2="710" y2="236" stroke="#94a3b8" stroke-width="1"/>`)
  for (let r = 0; r <= rows.length; r++) {
    const y = 106 + r * 26
    parts.push(`<line x1="90" y1="${y}" x2="710" y2="${y}" stroke="#94a3b8" stroke-width="1"/>`)
  }
  parts.push(`<text x="400" y="262" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the value columns — age, tier, fee, km — hold their values in the row itself</text>`)
  parts.push(`<text x="400" y="282" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">member and city hold addresses — each cell names a String object on the heap</text>`)
  parts.push(`<text x="400" y="302" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#2563eb">and the means wait for double: 159.0 / 5 = 31.8 years · 1,520.0 / 5 = 304.0 km</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure 1 — THE BINARY LADDER: why 0.1 + 0.2 fails == 0.3.  */
/* ------------------------------------------------------------------ */

function jav21FloatSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 300" role="img" aria-label="The binary ladder, why 0.1 plus 0.2 fails the equality test. Left card, the decimal hope: 0.1 one-tenth, plus 0.2 two-tenths, should sum to 0.3 exactly — but one-tenth has no finite binary expansion, just as one-third has no finite decimal one. Right card, the binary honesty: the literal 0.1 is stored as the nearest double to one-tenth; the literal 0.2 as the nearest double to two-tenths; their honest sum is 0.30000000000000004. The bottom strip: the literal 0.3 is stored as the nearest double to three-tenths — a different bit pattern from the sum — so the test 0.1 plus 0.2 equals 0.3 compares two unequal doubles and answers false.">`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">why 0.1 + 0.2 fails the equality test — the binary ladder</text>`)
  parts.push(`<rect x="24" y="52" width="350" height="170" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="199" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">THE DECIMAL HOPE</text>`)
  parts.push(`<text x="199" y="104" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">0.1 — one tenth</text>`)
  parts.push(`<text x="199" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">0.2 — two tenths</text>`)
  parts.push(`<text x="199" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">sum: 0.3 exactly — or so the ledger hopes</text>`)
  parts.push(`<text x="199" y="202" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">but 1/10 in binary is infinite — as 1/3 is in decimal</text>`)
  parts.push(`<rect x="426" y="52" width="350" height="170" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="601" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">THE BINARY HONESTY</text>`)
  parts.push(`<text x="601" y="104" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">0.1 → the nearest double to one-tenth</text>`)
  parts.push(`<text x="601" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">0.2 → the nearest double to two-tenths</text>`)
  parts.push(`<text x="601" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">0.1 + 0.2 → 0.30000000000000004</text>`)
  parts.push(`<text x="601" y="202" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the machine adds the two approximations it actually stored</text>`)
  parts.push(`<rect x="24" y="244" width="752" height="40" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="269" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the literal 0.3 → the nearest double to three-tenths — a different bit pattern — so 0.1 + 0.2 == 0.3 is false</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure 2 — THE POOL PLATE: two literal variables naming    */
/* ONE interned object; new String pointing elsewhere; null pointing  */
/* nowhere.                                                            */
/* ------------------------------------------------------------------ */

function jav21PoolSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 332" role="img" aria-label="The string pool plate. Five reference variables in a row: a, b, c, d, e. The variables a, b and d point at one interned object, the pooled string Kalsubai, inside the interned pool box — two literals and one copied address, one object. The variable c, built with new String, points at a second object holding the same letters outside the pool, because new never interns. The variable e holds null and points nowhere. The verdict strip: a equals-equals b is true, one interned object; a equals-equals c is false, new built a second object; equals-equals compares addresses, and the letters belong to equals, the next lesson’s business.">`)
  parts.push(`<defs><marker id="jav21pBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker><marker id="jav21pViolet" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the string pool — two literals, one object; new makes another</text>`)
  parts.push(`<rect x="210" y="60" width="380" height="110" rx="10" fill="#059669" fill-opacity="0.10" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">THE INTERNED POOL</text>`)
  parts.push(`<rect x="330" y="94" width="140" height="52" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">"Kalsubai"</text>`)
  parts.push(`<text x="691" y="86" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">new — never interns</text>`)
  parts.push(`<rect x="616" y="94" width="150" height="52" rx="6" fill="#1e293b" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="691" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">"Kalsubai"</text>`)
  const vars = [
    { x: 40, name: 'String a', val: 'address', arrow: 'blue' },
    { x: 190, name: 'String b', val: 'address', arrow: 'blue' },
    { x: 340, name: 'String c', val: 'address', arrow: 'violet' },
    { x: 490, name: 'String d', val: 'address', arrow: 'blue' },
    { x: 640, name: 'String e', val: 'null', arrow: 'none' },
  ]
  for (const v of vars) {
    parts.push(`<rect x="${v.x}" y="210" width="120" height="50" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1"/>`)
    parts.push(`<text x="${v.x + 60}" y="230" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">${v.name}</text>`)
    const valFill = v.val === 'null' ? '#dc2626' : '#64748b'
    parts.push(`<text x="${v.x + 60}" y="250" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="${valFill}">${v.val}</text>`)
  }
  parts.push(`<line x1="100" y1="208" x2="352" y2="148" stroke="#2563eb" stroke-width="2" marker-end="url(#jav21pBlue)"/>`)
  parts.push(`<line x1="250" y1="208" x2="382" y2="148" stroke="#2563eb" stroke-width="2" marker-end="url(#jav21pBlue)"/>`)
  parts.push(`<line x1="550" y1="208" x2="448" y2="148" stroke="#2563eb" stroke-width="2" marker-end="url(#jav21pBlue)"/>`)
  parts.push(`<line x1="440" y1="208" x2="664" y2="148" stroke="#7c3aed" stroke-width="2" marker-end="url(#jav21pViolet)"/>`)
  parts.push(`<text x="700" y="188" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">points nowhere</text>`)
  parts.push(`<rect x="24" y="276" width="752" height="44" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="294" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">a == b is true — one interned object · a == c is false — new built a second object</text>`)
  parts.push(`<text x="400" y="312" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">== compares addresses — the letters belong to equals, lesson 2.3’s business</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks21c: Block[] = [
  {
    kind: 'heading',
    text: 'The reference world: addresses into the heap',
  },
  {
    kind: 'para',
    text: 'Everything in Java that is not one of the eight primitives is a reference type, and its variables obey the second world’s law: a reference variable holds the address of an object, and the object itself lives on the heap — ch. 1’s memory region, the garbage collector’s beat. A variable of type String does not hold the letters of a name; it holds the address of an object that holds the letters. The distinction sounds philosophical until the first time it decides a program’s behaviour, which in this chapter it does three times: in what == compares, in what assignment copies, and in what null means. Each of those is a different outfit on the same fact.',
  },
  {
    kind: 'para',
    text: 'Divya’s route book gives the club its metaphor. Each line in the book names a trailhead — Kalsubai via Bari, Rajgad from the Pabal side — but the line is not the mountain. Copying the line gives you a second name for the same peak, not a second peak. Two members may hold lines naming the same trailhead, and neither of them owns anything. Erase a line and no mountain disappears — but once the last line naming a peak is erased, the club has lost the peak, and the collector may reclaim it. So it is with references: assignment copies the line, never the mountain; two variables may name one object; and an object no reference names is garbage. This one metaphor prices all three surprises at once.',
  },
  {
    kind: 'para',
    text: 'The first reference type every Java program meets is String, because string literals are built into the language itself: the quoted text "Kalsubai" is a String object. And the moment literals exist, the language makes a cost-saving promise called the string pool: identical literals are interned — kept as one shared object — so two occurrences of "Kalsubai" in a program name ONE object, not two. The new operator, by contrast, is an explicit demand: new String("Kalsubai") builds a fresh object with the same letters, outside the pool, every time it runs. Three variables can therefore hold the letters of Kalsubai with only two objects in play — and which variable points where decides what == says.',
  },
  {
    kind: 'algorithm',
    title: 'The pool bench — one pooled object, one fresh one, one nowhere',
    lines: [
      { code: 'String a = "Kalsubai";', note: 'a literal — interned in the pool' },
      { code: 'String b = "Kalsubai";', note: 'the SAME pooled object — a == b is true' },
      { code: 'String c = new String("Kalsubai");', note: 'a distinct object — new never interns' },
      { code: 'String d = a;', note: 'assignment copies the ADDRESS — d names the pooled object' },
      { code: 'String e = null;', note: 'a reference that points nowhere' },
    ],
    note: 'Five declarations, two objects, and every == below is decided by which address each variable holds.',
  },
  {
    kind: 'para',
    text: 'What == really compares, then, depends entirely on the world its operands live in. On primitives, == compares values — 412 == 412 is true because both sides hold the same number, and there is nothing else to compare. On references, == compares addresses: a == b is true because both variables hold the address of the one pooled object, while a == c is false because new built a second object at a different address. Neither verdict is about the letters, and that is the point — == is honest address comparison, nothing more. When the club wants to ask do these two hold the same letters, it calls equals instead; that method, and the discipline of overriding it, is lesson 2.3’s opening business. The Object-Oriented Programming volume owns the concept; chapter 3 of this book builds it in Java.',
  },
  {
    kind: 'para',
    text: 'Every reference type also has one special value: null — a reference that points nowhere. Holding null is legal (assigning it, testing against it — e == null answers true); using it is not: calling a method on null fails at run time with NullPointerException, the error of asking a nameless trailhead for its trail. Java polices the road to null in two stages. A local variable must be initialized before it is read — the compiler enforces that, so an unattached local cannot sneak into a program; but a variable explicitly set to null, or a class field left unset (fields get defaults: zero for the numeric kinds, false for boolean, null for references — locals get nothing), can reach the failure at run time. The exception is honest: ch. 1 promised the JVM’s runtime diagnostics would name the trouble, and this one names the exact line.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Aliasing — assignment copies the address',
    text: 'Assign one reference variable to another — d receiving a — and no second string comes into existence: d receives a’s address, and two names now alias one object. Aliasing is harmless while objects cannot change under you — and String objects cannot, a property called immutability that lesson 2.3 walks in full. It is not harmless in general: an array of int holds values, but an array of String holds references (lesson 2.4’s census), and objects that change state — chapter 3’s business — show every change through every alias. When a program "mysteriously" changes a value it never touched, the two-worlds law is the first suspect: ask which world the variable lives in, and whether the address was copied.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Object',
        def: 'A bundle of state on the heap, created at run time. Strings, arrays and every instance of every class are objects; variables never hold objects, only addresses of them.',
      },
      {
        term: 'String pool',
        def: 'The JVM’s area of interned string literals: each distinct literal is kept as one shared object, so two occurrences of "Kalsubai" in a program name ONE object.',
      },
      {
        term: 'Interning',
        def: 'The act of putting a string into the pool so it is shared. Literals are interned automatically; the new operator never interns — new String("Kalsubai") always builds a fresh object.',
      },
      {
        term: 'Aliasing',
        def: 'Two or more variables holding the address of one object, so that each name "sees" the same state. Assignment between reference variables creates aliases; it never copies objects.',
      },
      {
        term: 'null',
        def: 'The one value a reference variable may hold that points to no object at all — legal to assign, legal to compare against, and a NullPointerException at the moment of dereference.',
      },
      {
        term: 'Dereference',
        def: 'To use a reference to reach its object — calling a method on it, reading a field through it. Dereferencing null is the run-time failure null exists to make visible.',
      },
      {
        term: 'Type inference',
        def: 'The compiler’s practice of deducing a local variable’s type from its initializer when var is written — static typing unchanged, the type merely written by the machine.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The roster priced as types',
  },
  {
    kind: 'para',
    text: 'Now the spine of the lesson: the whole roster, walked as arithmetic, every answer typed before it is computed. The ages are 34, 28, 41, 25, 31 — their sum is $34 + 28 + 41 + 25 + 31 = 159$, an int answer to an int question. But the mean divides, and the slash is world-bound: 159 / 5 in int truncates to 31, so the honest mean of 31.8 must be asked for in double, 159.0 / 5. The fees are 2,400, 1,800, 2,000, 1,800, 2,400 — sum $10{,}400$ rupees, int, exact, and even the mean 10,400 / 5 = 2,080 lands whole, so this column never meets the truncation. The kilometres are 412, 265, 388, 154, 301 — sum $1{,}520$, mean 304.0 in double, maximum 412 (Asha’s year), minimum 154 (Divya’s). One table now carries the whole discipline.',
  },
  {
    kind: 'figure',
    caption: 'The roster as types. Each column carries its Java type on the band under the header — int for the three count columns, String for the two text columns, char for the tier letters. The value columns hold their contents in the row itself; the two String columns hold addresses naming objects on the heap; and the mean questions wait for the double world.',
    svg: jav21RosterSvg(),
  },
  {
    kind: 'table',
    caption: 'The roster aggregates — every answer typed before it is computed, and the one truncation trap named.',
    head: ['Quantity', 'Computation', 'Type', 'Value'],
    rows: [
      ['ages sum', '34 + 28 + 41 + 25 + 31', 'int', '159'],
      ['ages mean, truncated', '159 / 5', 'int', '31 — the trap'],
      ['ages mean, honest', '159.0 / 5', 'double', '31.8'],
      ['fees sum', '2,400 + 1,800 + 2,000 + 1,800 + 2,400', 'int', '10,400'],
      ['fees mean', '10,400 / 5', 'int', '2,080 — lands whole'],
      ['km sum', '412 + 265 + 388 + 154 + 301', 'int', '1,520'],
      ['km mean', '1,520.0 / 5', 'double', '304.0'],
      ['km maximum', 'the largest of the five', 'int', '412 — Asha'],
      ['km minimum', 'the smallest of the five', 'int', '154 — Divya'],
    ],
  },
  {
    kind: 'para',
    text: 'What breaks if the fee ledger goes double? Whole rupees happen to sit exactly on the double number line — 2,400 and the 10,400 total are stored without error — so the club’s totals would still print, as 10,400.0. The break arrives with any fraction of a rupee. A levy of 0.1 plus a levy of 0.2 sums to 0.30000000000000004, which fails the test against the literal 0.3; a ledger that checks its own lines with == begins disagreeing with itself by a paisa’s shadow, one line at a time. This is why the 0.1 + 0.2 witness is priced on money: exact money belongs to int paisa or BigDecimal, never to == on doubles, and a fee ledger in double is a program that is wrong only occasionally — the worst kind of wrong.',
  },
  {
    kind: 'para',
    text: 'The tier column closes the spine with the char world’s quiet lesson. G is 71, M is 77, T is 84 — so if the club sorts tiers as chars, guide sorts before maintenance, which sorts before trekker, an ordering nobody chose and nobody can argue with, inherited straight from Unicode’s number line. The ordering is honest arithmetic — 71 comes before 77 before 84 — and that is precisely the caution: a char is a number you can see, so comparisons believe the number, not the meaning the club attached to the letter. And when the club wants the fifteenth character of "Harishchandragad", it is indexing code units — lesson 2.3 will have to say what that means for letters that need two of them.',
  },
  {
    kind: 'algorithm',
    title: 'The aggregates — three int sums, two double means',
    lines: [
      { code: 'int agesSum = 34 + 28 + 41 + 25 + 31;', note: '159 — int over int, exact' },
      { code: 'double agesMean = agesSum / 5.0;', note: '31.8 — the .0 asks for the double world' },
      { code: 'int feesSum = 2400 + 1800 + 2000 + 1800 + 2400;', note: '10400 — whole rupees, exact in int' },
      { code: 'int kmSum = 412 + 265 + 388 + 154 + 301;', note: '1520 — the year of walking' },
      { code: 'double kmMean = kmSum / 5.0;', note: '304.0 — printed with its .0, the double world’s honesty' },
      { code: 'var fee = 2400;', note: '15 characters — the compiler writes int' },
    ],
    note: 'Write agesSum / 5 without the .0 and the mean answers 31: the truncation is not an error, it is the slash keeping its side of the two-worlds law.',
  },
  {
    kind: 'heading',
    text: 'The two-worlds discipline',
  },
  {
    kind: 'para',
    text: 'Collect the lesson into one discipline, because the rest of the chapter stands on it. Eight primitive types hold values directly; every other type holds addresses naming objects on the heap. From that single sentence the surprises unfold in order: == on strings surprises because == on references compares addresses (2.3); the pool makes two literals one object, so a == b can be true while a == c is false (the exercises below); aliasing surprises because assignment copies the address, never the object (2.4’s arrays, chapter 3’s objects); null surprises because a reference may legally point nowhere, and the failure arrives only at the moment of use. Every one of these is the two-worlds law behaving exactly as advertised — the surprise is ours, not the language’s.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Predict-the-output craft: type first, value second',
    text: 'This chapter’s signature exam genre — AP CS A and the OCA/OCP registers both — is the predict-the-output question, and the two-worlds law is its method. When a question prints x / y, first ask the operands’ types: int over int truncates, one double widens. When it compares with ==, first ask which world: primitives compare values, references compare addresses. When it casts, first ask the direction: widening is free, narrowing truncates or wraps — (int) 3.99 is 3, (byte) 200 is −56. When it prints a char, remember you are looking at a code unit: G is 71. The value is the last thing you compute, not the first; the type decides the arithmetic before any number moves.',
  },
  {
    kind: 'para',
    text: 'Forward, then. The club’s data now has a place to live — ages in int, tiers in char, names in String references — and living data is only useful if the program can act on it. Lesson 2.2 gives the club its decisions: if, else, switch, the ternary, and the four loop forms that walk the roster member by member. From there the chapter map runs as the AP census lists it — types, control flow, strings, arrays, then the searching, sorting and recursion seats, where the Algorithms shelf owns the theory and this book owns the Java. The two worlds travel with every step, so fix them now: the value world holds its numbers in place; the reference world holds lines that name mountains. Everything else this chapter says is commentary on those two sentences.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'According to the two-worlds law, what does a variable of reference type actually hold?',
        options: [
          'The address of an object on the heap — the object itself lives elsewhere, and the variable names it.',
          'The object itself, copied whole into the variable’s slot.',
          'The value of the object’s first field, with the remaining fields stored nearby.',
          'A small whole number — so references are really primitives wearing another name.',
          'It depends on the object’s size: small objects live inside the variable, large ones on the heap.',
        ],
        answer: 0,
        explain: 'Option 0 is the pinned law: a primitive variable holds its value; a reference variable holds the address of an object, and the object lives on the heap — assignment, == and null all follow from that. Option 1 describes the value world and would make aliasing impossible; objects are never copied into variables. Option 2 invents a field-splitting scheme no Java implementation offers. Option 3 confuses an implementation detail with the language’s law — the language says address, and no cast converts a reference to a number for you. Option 4 invents a size rule — the one you must refuse — no object, however small, ever lives inside a variable.',
      },
      {
        q: 'The club sums the five ages — 34, 28, 41, 25, 31 — into an int variable, then divides by the int member count 5. What is that division’s value, and why?',
        options: [
          '31.8, because division always widens to double when the result is not whole.',
          '32, because int division rounds 31.8 to the nearest integer.',
          '31.0 — the same truncated answer, but the compiler types it double.',
          '31, because both operands are int, and int division truncates toward zero, discarding the .8.',
          'The program does not compile, because 159 is not evenly divisible by 5.',
        ],
        answer: 3,
        explain: 'Option 3 is the law: int over int truncates toward zero, so 159 / 5 is 31, with the honest mean 31.8 discarded — the .8 must be asked for by name, as 159.0 / 5. Option 0 fails because widening needs a double operand: 7.0 / 2 is 3.5 only because the left side is double; both-int operands keep the arithmetic whole. Option 1 fails because int division never rounds — 7 / 2 is 3, not 4, and 7 % 2 is 1, the discarded part made visible. Option 2 fails because an int/int expression is an int — no silent double typing appears after truncation. Option 4 fails because divisibility is not a requirement: 159 % 5 is 4, the remainder the division lawfully discards.',
      },
      {
        q: 'What does the expression 0.1 + 0.2 == 0.3 evaluate to, and why?',
        options: [
          'false — 0.1 and 0.2 are stored as their nearest doubles, their honest sum is 0.30000000000000004, and that is a different bit pattern from the literal 0.3, so the comparison fails.',
          'true — Java rounds the sum to one decimal digit before comparing.',
          'true, because both sides are decimal literals and the compiler compares their written forms.',
          'The expression does not compile: == is not defined for double values.',
          'It depends on the machine — true on some processors, false on others.',
        ],
        answer: 0,
        explain: 'Option 0 is the pinned trap in its full form: one-tenth has no finite binary expansion, so 0.1 + 0.2 lands on 0.30000000000000004, a bit pattern different from the nearest double to the literal 0.3, and the test answers false — the standing witness behind the rule never to test doubles with ==. Option 1 fails because no silent rounding exists anywhere in this family — the cast law’s sibling (int) 3.99 = 3 shows truncation, never rounding. Option 2 fails because the compiler compares stored doubles, not written decimals — the writing is gone by run time. Option 3 fails because == on doubles is defined and perfectly legal; it simply answers false. Option 4 fails because Java’s floating-point follows IEEE 754 with fixed widths, so the answer is the same on every machine.',
      },
      {
        q: 'The tier column stores char values. What is (int) tier for Chetan, whose tier letter is M?',
        options: [
          'The string "M" — casting a char to int produces a one-character string.',
          '76 — M sits just below its true code unit.',
          '78 — M sits just above its true code unit.',
          'It does not compile: a char cannot be converted to int without an explicit cast.',
          '77 — a char is a UTF-16 code unit, and M is code unit 77.',
        ],
        answer: 4,
        explain: 'Option 4 is the pinned census: G is 71, T is 84, M is 77 — a char is a code unit, a small whole number wearing a glyph, and the widening char to int is free, silent and exact. Option 0 fails because a cast to int never produces text; strings are the other world, made with double quotes. Options 1 and 2 are the off-by-one traps the exam plants: 76 is L’s code unit and 78 is N’s, one step on either side of M’s 77. Option 3 inverts the law — narrowing needs the parenthesised type, but widening from char to int is inserted by the compiler, as the cast bench showed with tier reading 84 for T.',
      },
      {
        q: 'The club declares a and b with the literal "Kalsubai", and declares c with new String("Kalsubai"). Which statement is true?',
        options: [
          'a == b is false, because == never compares two references at all.',
          'a == c is true, because both objects spell the same letters.',
          'a == b is true and a == c is true — all three variables name one object.',
          'The program does not compile: two variables may not be assigned equal literals.',
          'a == b is true — the two literals are one interned object — while a == c is false, because new built a distinct object.',
        ],
        answer: 4,
        explain: 'Option 4 is the pool law: literals are interned, so two occurrences of "Kalsubai" name ONE pooled object (a == b is true), while new never interns — new String built a second object at a different address, so a == c is false. Option 0 fails because == does compare references — that is the only thing it does compare on the reference side. Option 1 fails because == on references ignores the letters entirely: same spelling at two addresses is still two addresses, and asking about the letters is equals’ business, lesson 2.3’s first move. Option 2 fails by half: the first clause is right and the second ignores what new means — a fresh object, every time. Option 3 fails because assigning equal literals to two variables is ordinary, legal, everyday Java.',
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
            q: 'Price each column of the 2026 roster with its Java type — member, age, city, tier, fee, km — then compute the fee total and the ages total by hand. Which columns live in the value world, and which in the reference world?',
            solution: [
              'Take the six columns in order and ask of each what kind of value it holds: names are text, ages and fees and kilometres are whole counts, a tier is one letter.',
              'So, the text columns price as String — member and city hold sequences of characters — while the count columns price as int and the single-letter column prices as char.',
              'Now, the fee total by hand: 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 rupees — an int answer, exact.',
              'Check the ages the same way: 34 + 28 + 41 + 25 + 31 = 159 years — int again, and every total stayed whole, so int truncated nothing.',
              'Hence four columns live in the value world — age, tier, fee, km, holding their values directly — and two in the reference world — member and city, each cell holding an address that names a String object on the heap.',
            ],
            answer: 'member and city are String (references); age, fee, km are int; tier is char. Fee total 10,400 rupees; ages total 159; four value columns, two reference columns.',
          },
          {
            q: 'Predict each expression and name the law behind it: 159 / 5, 159 % 5, 159.0 / 5, and the trio 7 / 2, 7 % 2, 7.0 / 2. Why does the roster program print 31 for the mean age unless it asks for the double world?',
            solution: [
              'Take the operands’ types first — the two-worlds discipline: every slash below sees two int operands unless a .0 appears on one side.',
              'So, 159 / 5 is int division truncating toward zero: 31, with the honest mean’s .8 discarded — never rounded.',
              'Now, the discarded part is exactly what % reports: 159 % 5 is 4, because 159 = 31 × 5 + 4.',
              'Check the double world and the pinned trio: 159.0 / 5 is 31.8, just as 7 / 2 is 3 while 7.0 / 2 is 3.5, with 7 % 2 = 1 showing what the first slash threw away.',
              'Hence the program prints 31 because sum / n is int over int; the honest mean must be asked for by name — sum / 5.0, or a cast — and the .0 is the asking.',
            ],
            answer: '159 / 5 = 31, 159 % 5 = 4, 159.0 / 5 = 31.8; 7 / 2 = 3, 7 % 2 = 1, 7.0 / 2 = 3.5. Int over int truncates toward zero; the double world must be asked for by name.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The club experiments with a double fee ledger. (a) Show why 0.1 + 0.2 fails the test == 0.3, and state what the sum actually is. (b) Why do the whole-rupee totals stay exact anyway? (c) What is the counsel for money that must be exact?',
            solution: [
              'Take the two worlds’ honesty first: a double stores a binary fraction, and one-tenth has no finite binary expansion — exactly as one-third has no finite decimal one.',
              'So, the literal 0.1 becomes the nearest double to one-tenth, and 0.2 the nearest double to two-tenths; the machine adds those two approximations and gets 0.30000000000000004 — the pinned engine verdict.',
              'Now, compare: the literal 0.3 is itself the nearest double to three-tenths — a different bit pattern from the sum — so 0.1 + 0.2 == 0.3 compares two unequal doubles and answers false.',
              'Check the whole-rupee side: 2,400 is an integer, and integers well inside double’s whole-number room are stored exactly, so 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 is still exact — the ledger only drifts when fractions of a rupee appear.',
              'Hence the counsel: never test doubles with ==; money that must be exact lives in int paisa (240,000 for a 2,400-rupee fee) or in BigDecimal — and 0.1 + 0.2 stands as the standing warning, never as a ledger line.',
            ],
            answer: '(a) The sum is 0.30000000000000004, one bit pattern away from the literal 0.3 — the test is false. (b) Whole rupees are exactly representable in double, so the totals stay exact. (c) Keep int paisa or BigDecimal, and compare with a tolerance in words, never ==.',
            figures: [
              {
                caption: 'The binary ladder: the decimal one-tenth and two-tenths are stored as the nearest doubles; their honest sum is 0.30000000000000004 — a different bit pattern from the nearest double to the literal 0.3, so the equality test answers false.',
                svg: jav21FloatSvg(),
              },
            ],
          },
          {
            q: 'A program declares five String variables: a and b are each assigned the literal "Kalsubai"; c is assigned new String("Kalsubai"); d is assigned a; e is assigned null. (a) How many String objects exist? (b) What do a == b, a == c and a == d evaluate to, and why? (c) What happens if the program calls e.length()?',
            solution: [
              'Take the creation events one by one: the literal "Kalsubai" is interned — one object in the pool — whether it is written twice or twenty times.',
              'So, a and b both name that single pooled object; new String("Kalsubai") demands a fresh object outside the pool — the second object; d = a copies an address and creates nothing; e = null creates nothing either.',
              'Now, count: two String objects exist, named by four references — a, b and d on the pooled one, c on the new one — while e names none.',
              'Check the comparisons: a == b is true (one pooled address); a == c is false (new never interns — two addresses); a == d is true (assignment copied the address, so both name the pooled object).',
              'Hence e.length() is the one failure: e points nowhere, and asking a nowhere for its length fails at run time with NullPointerException — while the question do a and c spell the same letters belongs to equals, lesson 2.3’s first order of business.',
            ],
            answer: '(a) 2 objects — the pooled literal and the new one. (b) a == b is true, a == c is false, a == d is true — == compares addresses. (c) NullPointerException at run time: null dereferenced.',
            figures: [
              {
                caption: 'The pool plate: the literal variables a and b — and d, which copied a’s address — point at ONE interned object; c, built with new, points at a second object with the same letters; e holds null and points nowhere.',
                svg: jav21PoolSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Walk the wrap arithmetic completely, both widths. (a) Start from the int maximum 2,147,483,647 and show what +1 produces and why. (b) Then narrow the same law to eight bits: what is (byte) 200, worked from first principles? (c) Why does neither wrap raise an exception?',
            solution: [
              'Take the room first: int is 32 bits in two’s complement, so the values run from −2,147,483,648 to 2,147,483,647 — half the room negative, half minus one positive, the sign in the top bit.',
              'So, the maximum is $2^{31} - 1$: in binary, 31 ones. Adding one carries a 1 through all of them into the sign position, producing the minimum’s pattern, $-2^{31}$ — which reads −2,147,483,648, the odometer over the top.',
              'Now, the byte: its room is −128 to 127, and 200 = 128 + 64 + 8, the pattern 1100 1000 — a 1 in the sign position.',
              'Check the read-back: a leading 1 in two’s complement names the negative half, so the stored value is 200 − 256 = −56 — the pinned verdict, the same law eight bits smaller.',
              'Hence neither wrap raises anything because both are defined behaviour, not errors: the language fixed the widths and fixed the wrap, the bits stay honest and only the meaning is lost — silently, which is why examiners love the walk and why Math.addExact exists for ledgers that would rather fail loudly.',
            ],
            answer: '(a) 2,147,483,647 + 1 = −2,147,483,648 — the carry lands in the sign bit. (b) (byte) 200 = −56, since 200 is 1100 1000 in eight bits and 200 − 256 = −56. (c) The wrap is defined behaviour: exact bits, silent meaning.',
          },
          {
            q: 'The 2026 season ledger wants one line per aggregate: ages sum and mean, fees sum and mean, km sum, mean, maximum and minimum. Give each answer its type before its value, and say where each truncation would hide. (Roster: ages 34, 28, 41, 25, 31; fees 2,400, 1,800, 2,000, 1,800, 2,400; km 412, 265, 388, 154, 301.)',
            solution: [
              'Take the columns one at a time and price each answer’s type before computing anything — the discipline that says the type decides the arithmetic.',
              'So, the ages: 34 + 28 + 41 + 25 + 31 = 159, an int sum; the int mean 159 / 5 truncates to 31, so the honest mean is the double 159.0 / 5 = 31.8.',
              'Now, the fees: 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400, an int sum, and the mean 10,400 / 5 = 2,080 lands whole — the one column where the truncation trap is empty.',
              'Check the km: 412 + 265 + 388 + 154 + 301 = 1,520, an int sum; the int mean would be exactly 304, but the honest ledger asks for double and prints 1,520.0 / 5 = 304.0 — means belong to the double world even when they land whole; the maximum 412 is Asha’s year and the minimum 154 is Divya’s, both int picks.',
              'Hence the ledger reads: ages 159 and 31.8; fees 10,400 and 2,080; km 1,520, 304.0, max 412, min 154 — with exactly one live truncation trap (the ages mean) and one mean that lands whole by luck (the fees), which is precisely why the .0 habit is worth keeping.',
            ],
            answer: 'ages: int 159, double 31.8 (the int mean would truncate to 31 — the trap); fees: int 10,400, int 2,080 exact; km: int 1,520, double 304.0, int max 412 (Asha), int min 154 (Divya).',
          },
        ],
      },
    ],
  },
]
