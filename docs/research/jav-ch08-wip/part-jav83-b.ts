import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE BUILD DOORS: Maven's pom.xml beside Gradle's    */
/* build.gradle, and beneath them the dependency coordinates — the     */
/* group / artifact / version triple that names every library.        */
/* ------------------------------------------------------------------ */

function jav83BuildSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 440" role="img" aria-label="The build census — the two standard doors. Left door, Maven, born 2004: the pom.xml, one project file; convention over configuration — the fixed layout the convention assumes; the sources, the tests and the target all in the agreed places. Right door, Gradle, born 2012: the build.gradle, the build script; incremental builds — re-run only what changed; the Kotlin / Groovy DSL — the build described in code. Beneath the doors, the dependency coordinates: group, who made it; artifact, what it is; version, which release — the triple that names every library. Bottom law: Maven 2004, Gradle 2012 — the two standard doors, and the triple that names every dependency.">`)
  parts.push(`<defs><marker id="jav83bArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the build census — the two standard doors</text>`)
  // the Maven door
  parts.push(`<rect x="24" y="46" width="360" height="232" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="170" y="78" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b">Maven</text>`)
  parts.push(`<rect x="288" y="58" width="72" height="24" rx="12" fill="#2563eb"/>`)
  parts.push(`<text x="324" y="75" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">2004</text>`)
  parts.push(`<text x="204" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the pom.xml — one project file</text>`)
  parts.push(`<text x="204" y="138" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">convention over configuration —</text>`)
  parts.push(`<text x="204" y="162" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the fixed layout the convention assumes:</text>`)
  parts.push(`<text x="204" y="186" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the sources, the tests, the target —</text>`)
  parts.push(`<text x="204" y="210" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">all in the agreed places</text>`)
  // the Gradle door
  parts.push(`<rect x="416" y="46" width="360" height="232" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="562" y="78" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b">Gradle</text>`)
  parts.push(`<rect x="680" y="58" width="72" height="24" rx="12" fill="#7c3aed"/>`)
  parts.push(`<text x="716" y="75" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">2012</text>`)
  parts.push(`<text x="596" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the build.gradle — the build script</text>`)
  parts.push(`<text x="596" y="138" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">incremental builds —</text>`)
  parts.push(`<text x="596" y="162" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">re-run only what changed</text>`)
  parts.push(`<text x="596" y="186" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the Kotlin / Groovy DSL —</text>`)
  parts.push(`<text x="596" y="210" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the build described in code</text>`)
  // the dependency coordinates triple
  const plates = [
    { x: 115, t: 'group', s: 'who made it' },
    { x: 315, t: 'artifact', s: 'what it is' },
    { x: 515, t: 'version', s: 'which release' },
  ]
  for (const p of plates) {
    parts.push(`<rect x="${p.x}" y="298" width="170" height="46" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
    parts.push(`<text x="${p.x + 85}" y="318" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${p.t}</text>`)
    parts.push(`<text x="${p.x + 85}" y="336" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${p.s}</text>`)
  }
  parts.push(`<line x1="285" y1="321" x2="313" y2="321" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83bArrow)"/>`)
  parts.push(`<line x1="485" y1="321" x2="513" y2="321" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83bArrow)"/>`)
  parts.push(`<text x="400" y="368" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the dependency coordinates — the group / artifact / version triple, one address for every library</text>`)
  parts.push(`<rect x="24" y="384" width="752" height="44" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="411" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">Maven 2004 · Gradle 2012 — the two standard doors, and the triple that names every dependency</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks83b: Block[] = [
  {
    kind: 'heading',
    text: 'Boxes, buffers and binary fractions',
  },
  {
    kind: 'para',
    text: 'The first three traps of the bench all wear the same disguise: they look like arithmetic. A comparison, an append and a sum — the most innocent operations in the language — and each one betrays. The census walks them in the order the club met them, starting with the trap that the 8.1 cache planted and the exam registers harvest every year. Each gets the same treatment: the line that looks right, the output that is wrong, and the one-word fix that makes it right.',
  },
  {
    kind: 'algorithm',
    title: 'The comparison rehearsal — references, not values',
    lines: [
      { code: 'Integer feeA = 200;', note: 'autoboxing — a fresh box around 200' },
      { code: 'Integer feeB = 200;', note: 'another box — 200 is outside the cache' },
      { code: 'System.out.println(feeA == feeB);', note: 'prints false — two references, two objects' },
      { code: 'System.out.println(feeA.equals(feeB));', note: 'prints true — equals compares the values' },
      { code: '', note: 'and the same walk one octave lower:' },
      { code: 'Integer seatsA = 100;', note: 'autoboxing — 100 is inside the cache' },
      { code: 'Integer seatsB = 100;', note: 'the SAME cached object comes back' },
      { code: 'System.out.println(seatsA == seatsB);', note: 'prints true — one object, two references' },
    ],
    note: 'The four comparisons are the exam classic: the same operator, the same shapes, opposite verdicts — and the whole difference is the cache from 8.1. Nothing about the values changed between the octaves; what changed is which values the cache shares.',
  },
  {
    kind: 'table',
    caption: 'The comparison rehearsal, output row by row — the cache decides before the operator does.',
    head: ['The comparison', 'Prints', 'Why'],
    rows: [
      ['two boxed 200s with ==', 'false', '200 sits outside the cache — two fresh objects, two references'],
      ['the same two with equals', 'true', 'equals compares values — 200 is 200, wherever the objects sit'],
      ['two boxed 100s with ==', 'true', '100 sits inside the cache (−128 to 127) — one object, two references'],
      ['the same two with equals', 'true', 'the values again — equals is honest whatever the cache does'],
    ],
  },
  {
    kind: 'para',
    text: 'Here is the mechanism, and it is 8.1’s pin walked forward. The == operator, applied to two objects, compares references — it asks whether the two variables name the same object, never what the objects hold. Autoboxing routes Integer creation through the factory that caches the small values, −128 to 127, serving the one shared object for each; so both 100 variables name that one cached box, and == says true. The 200s live outside the cache, so each assignment builds a fresh box, and == says false — two honest objects, honestly distinct. The comparison never looked at the values at all.',
  },
  {
    kind: 'para',
    text: 'The honest rules are two, and the census pins them as a pair. The == operator belongs to the primitives — the value world of chapter 2, where 200 is 200 and there is no identity to confuse. Boxes compare through equals, which reads the value inside; that is true for Integer, and the same law guards every boxed type the same way. One refinement keeps the trap honest: a box met with a primitive in == is unboxed to a value comparison, so the trap fires only between two boxes — which is exactly where the code looks most innocent.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCA/OCP register: predict the print',
    text: 'The standing exam item hands you the four-line rehearsal — two boxed 200s compared, two boxed 100s compared — and asks for the output. The answer turns entirely on the cache: false, then true, and the explanation must name the reference comparison and the −128 to 127 range to earn the mark. The companion recognition question gives you a broken sort or a broken filter built on a boxed == and asks for the fix; the answer is equals, always equals, for boxes. Both questions are rows of this bench, and both are decided by facts this chapter has already pinned.',
  },
  {
    kind: 'para',
    text: 'The second arithmetic-looking trap builds a report. The club’s season summary needs one String holding every sign-up row, and the obvious draft appends with += inside a loop — five hundred lines in the demo, five thousand by the season’s end. The draft looks harmless because a String is immutable, the 8.2 verdict, and the immutability is exactly the cost: an += cannot extend anything, so it builds a fresh String, copies everything collected so far into it, and writes the new row at the end. Every append re-houses the whole report.',
  },
  {
    kind: 'algorithm',
    title: 'Two report builders — the quadratic draft and the linear answer',
    lines: [
      { code: '// the draft — each += copies the whole buffer so far', note: 'looks right, costs wrong' },
      { code: 'String report = "";', note: 'the report starts as the empty String' },
      { code: 'for (int i = 0; i < 5000; i++) {', note: '5,000 rows by the season’s end' },
      { code: '  report += row(i);', note: '5,000 fresh Strings — the growing buffer re-copied each time' },
      { code: '}', note: 'the loop compiles; the budget does not' },
      { code: '', note: 'and the answer:' },
      { code: 'StringBuilder b = new StringBuilder();', note: 'ONE growable buffer, born once' },
      { code: 'for (int i = 0; i < 5000; i++) {', note: 'the same 5,000 rows' },
      { code: '  b.append(row(i));', note: 'the row lands at the end — nothing re-copied' },
      { code: '}', note: 'each row written once, in place' },
      { code: 'String report = b.toString();', note: 'one honest copy at the very end' },
    ],
    note: 'The two loops say the same thing to the reader and different things to the machine: the draft re-copies the growing buffer at every append, the builder writes each row exactly once. The census prices the difference below.',
  },
  {
    kind: 'derivation',
    title: 'The copy census of the 5,000-append report',
    statement: 'The draft builds the 5,000-row report with += inside a loop. Price the line-copies each version pays.',
    steps: [
      {
        label: 'Count the state after each append',
        formula: 'i',
        explanation: 'After i appends the report String holds i rows — the buffer grows by one row per append, from the empty String upward.',
      },
      {
        label: 'Price one += append',
        formula: '\\text{copies at step } i = i',
        explanation: 'A String is immutable — 8.2’s verdict — so the += cannot extend anything: it builds a fresh String, copying all i rows already collected and then writing the new one.',
      },
      {
        label: 'Sum over all 5,000 appends',
        formula: '0 + 1 + 2 + \\cdots + 4999',
        explanation: 'The first append copies 0 rows, the second copies 1, the last copies 4,999 — an arithmetic series with one term per append.',
      },
      {
        label: 'Close the series',
        formula: '\\frac{4999 \\times 5000}{2} = 12497500',
        explanation: 'The Gaussian pairing: 5,000 terms averaging 2,499.5 — 12,497,500 line-copies in total for the draft.',
      },
      {
        label: 'Price the builder',
        formula: '5000',
        explanation: 'The StringBuilder keeps one growable buffer; every append writes its row at the end and copies nothing — 5,000 line-writes, then one final copy out at toString.',
      },
    ],
    result: 'The += draft pays 12,497,500 line-copies where the builder pays 5,000 line-writes — about 2,500 times the work at 5,000 rows, and the gap grows with the square of the rows.',
  },
  {
    kind: 'equation',
    latex: '0 + 1 + 2 + \\cdots + 4999 = \\frac{4999 \\times 5000}{2} = 12497500',
    note: 'The quadratic verdict in one line: the concatenation loop’s cost is the series of buffer lengths — the square of the appends in the making — while the StringBuilder pays one write per row and finishes linear.',
  },
  {
    kind: 'para',
    text: 'Say the growth laws in words, because the names are the diagnosis. The draft’s cost is quadratic: the copies grow with the square of the rows, so doubling the report quadruples the work — 5,000 rows cost about 2,500 times the builder’s work, and 10,000 would cost about 5,000 times it. The builder’s cost is linear: each row is written once, and doubling the rows doubles the work. The verdict has an honesty clause, as always: the += operator is fine for a few strings — one line of output, a small fixed message — because the quadratic only bites at scale. The census rule is about the loop: concatenation outside a loop is convenience, concatenation inside a loop is a budget decision.',
  },
  {
    kind: 'para',
    text: 'The third arithmetic-looking trap prices money. Chapter 2 confessed the binary-fraction honesty — the double type cannot say one tenth exactly, so 0.1 + 0.2 prints 0.30000000000000004 — and the confession returns here as a census row, because money is where the approximation stops being trivia. A rupee ledger must total the same on every run, for every member, to the last paisa; a type that is sometimes one forty-quadrillionth off is a type that cannot keep books.',
  },
  {
    kind: 'algorithm',
    title: 'The ledger — binary fractions against whole rupees',
    lines: [
      { code: 'System.out.println(0.1 + 0.2);', note: '0.30000000000000004 — the ch.2 echo, unchanged' },
      { code: '', note: 'the wrong ledger:' },
      { code: 'double floatLedger = 0.0;', note: 'binary fractions — exact only by luck' },
      { code: 'floatLedger += 500 * 12;', note: 'the trail fee times the seats — 6,000.0 today' },
      { code: 'floatLedger += 2400;', note: 'the guide fee — and every step can drift' },
      { code: '', note: 'the honest ledger:' },
      { code: 'int rupeeLedger = 0;', note: 'whole rupees — the integer world' },
      { code: 'rupeeLedger += 500 * 12;', note: '6,000 exact — the 8.1 itinerary arithmetic' },
      { code: 'rupeeLedger += 2400;', note: '2,400 exact' },
      { code: 'System.out.println(rupeeLedger);', note: '8400 — the honest total, on every run' },
    ],
    note: 'The itinerary arithmetic from 8.1 — the trail fee 500 across 12 seats plus the guide fee 2,400 — is the ledger walked twice: in double it is a chain of approximations that happens to land, and in int it is 8,400 by construction. Luck is not a bookkeeping strategy; construction is.',
  },
  {
    kind: 'table',
    caption: 'The exactness echo, priced on the itinerary ledger — the same arithmetic in two worlds.',
    head: ['The ledger', 'The walk', 'The verdict'],
    rows: [
      ['double — binary fractions', '0.1 + 0.2', '0.30000000000000004 — never exactly 0.3, and money needs exact'],
      ['int — whole rupees', '500 × 12 + 2,400', '8,400 — exact, on every run, for every roster'],
    ],
  },
  {
    kind: 'para',
    text: 'The discipline is the one chapter 2 pinned, promoted into the census: never float or double when the answer must be exact. Price the ledger in whole rupees as int, and when the season genuinely needs paise, price it in paise — integers again, each rupee a hundred of them, so the 8,400-rupee itinerary rides as 840,000 paise with the same exactness. When the point must travel with the number — legally mandated rounding, decimal contracts — the ground names the honest door: the decimal class that carries its point exactly. The pinned rule stands: integers for the club’s ledger, doubles for the approximations they were built for.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The echo from chapter 2: never test doubles with ==',
    text: 'The float-exactness row of the bench carries chapter 2’s testing law with it. Because 0.1 + 0.2 is 0.30000000000000004 and not 0.3, a == comparison on doubles is a coin weighted by invisible drift — two totals that should match will not, and the mismatch has nothing to do with the arithmetic. The fix is upstream: keep the ledger in integers so the question never arises, and leave the double to the measurements it was designed for.',
  },
  {
    kind: 'para',
    text: 'Three arithmetic-looking traps priced: the comparison that compared the wrong thing, the append that re-copied everything, the sum that only seemed to land. What they share is the disguise — each one is a line a careful programmer would write on a tired afternoon. The census turns to two traps that hide not in operators but in declarations: the variable that names its implementation too proudly, and the parameter that allocates in secret.',
  },
  {
    kind: 'heading',
    text: 'Declarations and the hidden array',
  },
  {
    kind: 'para',
    text: 'Lesson 6.1 took the census of the collections — the List family, the Set family, the Map family, and the costs of each — and the effective craft cashes that census into a declaration discipline. Refer to objects by their interfaces: the roster variable is declared as a List of Member, whatever the implementation constructed behind it. The interface is the contract the callers actually need; the implementation is a private decision the declaration should not shout.',
  },
  {
    kind: 'algorithm',
    title: 'The declaration discipline — the variable wears the interface',
    lines: [
      { code: 'List<Member> roster = new ArrayList<>();', note: 'GOOD — the variable is a List; the constructor names the implementation' },
      { code: '', note: 'against the draft that wears it on the sleeve:' },
      { code: 'ArrayList<Member> roster = new ArrayList<>();', note: 'WEAK — every reader now believes in the array-backed details' },
      { code: '', note: 'and the day the census says the ends-friendly list rides better:' },
      { code: 'roster = new LinkedList<>();', note: 'one word changes — every caller is untouched' },
    ],
    note: 'The declaration is the only line the rest of the program reads; the construction is the only line the decision lives in. Keep them separate and the swap is a one-word edit; fuse them and the implementation becomes a promise the whole program holds you to.',
  },
  {
    kind: 'para',
    text: 'The verdict buys exactly one thing: the freedom to change the implementation in one word. The callers that received the List only ever believed in the List contract — add, get, the for-each — so replacing the construction leaves every one of them untouched and compiling. The discipline carries two honest caveats. The swap is safe only while the code depends on the contract alone and not on an implementation’s extra behaviour — iteration order, say, is a detail not every implementation promises. And the interface must exist: a value class like String has no interface to prefer, so the String variable is honestly declared as String. Where an appropriate interface exists, the discipline is absolute; where none exists, it has the sense to stop.',
  },
  {
    kind: 'para',
    text: 'The last trap of the bench hides in a parameter. The varargs parameter — the three dots that let a method accept zero or more arguments — is a genuine convenience, and the club’s summit census uses it honestly: one method that totals any number of trail heights. But the mechanism is an array in disguise. Every call to a varargs method allocates and fills an array, hands it over, and throws it away — including the call that passes nothing at all. The flexibility is real, and so is the allocation.',
  },
  {
    kind: 'algorithm',
    title: 'The varargs honesty — the hidden array, and the doors around it',
    lines: [
      { code: 'static int totalMeters(int... heights) {', note: 'varargs — zero or more heights' },
      { code: '  int total = 0;', note: 'the honest int accumulator' },
      { code: '  for (int h : heights) {', note: 'the walk over the hidden array' },
      { code: '    total += h;', note: 'each height lands once' },
      { code: '  }', note: 'the walk ends' },
      { code: '  return total;', note: 'an int — exact, like the ledger' },
      { code: '}', note: 'the method itself is unimpeachable' },
      { code: '', note: 'the pinned summit census:' },
      { code: 'int meters = totalMeters(1646, 1422, 1318);', note: '4,386 — an array was built for this' },
      { code: 'int none = totalMeters();', note: '0 — and an array was STILL built' },
      { code: '', note: 'the one-or-more pattern, the required door first:' },
      { code: 'static int minHeight(int first, int... rest) {', note: 'the first height is an ordinary parameter' },
      { code: '  int min = first;', note: 'the compiler enforces its presence' },
      { code: '  for (int h : rest) {', note: 'the rest ride the array' },
      { code: '    if (h < min) { min = h; }', note: 'the running minimum' },
      { code: '  }', note: 'the walk ends' },
      { code: '  return min;', note: '1,318 on the pinned walk — Rajgad, the lowest' },
      { code: '}', note: 'the required argument stands in the open' },
    ],
    note: 'The summit census rides the varargs cleanly — 1,646 + 1,422 + 1,318 = 4,386, the pinned meters — and the minimum walk shows the one-or-more pattern: the required parameter first, in the open, where the compiler enforces it; the varargs behind, for the genuinely optional rest.',
  },
  {
    kind: 'para',
    text: 'Price the honesty. On the ordinary path — a call once per user action, a handful of arguments — the hidden array is noise, and the flexibility is worth it; the platform’s own printing machinery was designed around the door. On the performance-critical path — a call inside the club’s hot loop, millions of times — the census verdict is blunt: no varargs. The fix the ground pins is the overloading ladder: plain methods for the common arities, zero through three ordinary parameters, and the varargs version kept only for the calls that genuinely exceed them. Then the array is paid only where the flexibility is truly taken.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The two honest questions before a varargs parameter',
    text: 'Ask first: is at least one argument required? Then lead with the ordinary parameter and let the compiler enforce it — the runtime check the draft wrote by hand becomes a compile-time impossibility. Ask second: is this the hot path? If the answer is yes, the overloadings replace the varargs and the array disappears from every common call. Flexibility for the ordinary path, plain methods for the critical one — that is the whole verdict.',
  },
  {
    kind: 'heading',
    text: 'The build census: two standard doors',
  },
  {
    kind: 'para',
    text: 'The six traps are language traps, and the fixes are language fixes. The lesson closes beyond the language, because a professional meets these pitfalls inside a toolchain — sources that depend on libraries, libraries that must arrive, code that must be verified — and the toolchain has standards the way the language has idioms. Two censuses organise the tour: the build census, which turns sources and libraries into a running artifact, and the test census, which turns intentions into verdicts.',
  },
  {
    kind: 'para',
    text: 'The build question is the club’s oldest chore: chapter 1 compiled one file with javac by hand, and the roster grew past that in a week. A build tool answers three needs at once — fetch the libraries the code depends on, compile the sources against them, and do it all reproducibly on every machine, every season. The census names two standard doors. Maven, born 2004, reads the pom.xml — one project file — and bets on convention over configuration: the tool assumes the agreed layout, the sources here, the tests there, the output yonder, and the author configures only the differences.',
  },
  {
    kind: 'para',
    text: 'Gradle, born 2012, reads the build.gradle — the build described as a script — and adds the properties the newer workloads wanted: incremental builds that re-run only what changed since the last build, and a DSL in Kotlin or Groovy, so the build file is code with loops and functions rather than a page of declarations. Neither door is “better” in the abstract; the census names them both as standard, and a professional reads either file without translation. What both doors share is the addressing system for libraries, and that is the one artefact this lesson pins in detail.',
  },
  {
    kind: 'figure',
    caption: 'The build census: Maven (2004) with the pom.xml and convention over configuration, beside Gradle (2012) with the build.gradle, incremental builds and the Kotlin / Groovy DSL — the two standard doors. Beneath them, the dependency coordinates: the group (who made it), the artifact (what it is) and the version (which release) — the triple that names every library.',
    svg: jav83BuildSvg(),
  },
  {
    kind: 'para',
    text: 'The dependency coordinates are the ecosystem’s postal system. A library is named by a triple: the group — who made it; the artifact — which thing it is; the version — which release. Declare the triple once in the project file and the build door fetches the library, and everything that library itself depends on, before compiling a line. The triple is also the honesty mechanism: the same group and artifact with a different version is a different library, which is why the club’s roster tool upgrades deliberately, one row of coordinates at a time, and never by accident.',
  },
  {
    kind: 'table',
    caption: 'The two standard build doors of the census — the year, the file, and the idea each brings.',
    head: ['The door', 'Born', 'The project file', 'The idea'],
    rows: [
      ['Maven', '2004', 'the pom.xml', 'convention over configuration — the tool assumes the agreed layout'],
      ['Gradle', '2012', 'the build.gradle', 'incremental builds — re-run only what changed; the Kotlin / Groovy DSL'],
    ],
  },
  {
    kind: 'para',
    text: 'The build door turns sources and coordinates into a compiled artifact; the test census turns intentions into verdicts, and it is the subject of the lesson’s final section. The two censuses close together deliberately: the same toolchain that fetches the libraries fetches the test frame, and the same project file that names the build names the tests. A club that can build reproducibly but cannot verify honestly has only half a toolchain — and the test census is where the honesty lives.',
  },
]
