import type { Block, Lesson } from '../../src/data/library/types'
export const blocks83a: Block[] = [
  {
    kind: 'heading',
    text: 'The traps that survive code review',
  },
  {
    kind: 'para',
    text: 'The club’s two previous lessons walked the creation craft and the immutability playbook; this one walks the graveyard. Lesson 8.1 priced the doors a professional opens — the static factory, the builder, the private constructor on the utility class — and lesson 8.2 sealed the objects that come out of them. But a program can be built through the finest doors and still betray its author, because the worst traps are not design failures at all: they are small, plausible lines that compile, pass the demo and survive code review, season after season. This lesson collects the six the craft has priced — the pitfalls census — and pins one fix to each, because a trap you can recognise in a single line is a trap you will never write.',
  },
  {
    kind: 'para',
    text: 'A pitfall, in this book’s sense, is a door left open where the compiler sees a wall. The null return compiles; the boxed comparison compiles; the concatenated loop compiles and even runs quickly on five rows, so the roster review passes it every year. What makes each a pitfall is that the failure is deferred — it fires in the missing case, in the thousandth row, in the caller who joined the club after the review was signed. The census discipline is therefore recognition first and repair second: name the trap, name the one-line fix, and keep both in the same breath. And because a working professional meets these traps inside a living toolchain rather than a blank editor, the lesson closes with the ecosystem tour — the two standard build doors and the one standard test frame the whole Java world shares.',
  },
  {
    kind: 'figure',
    caption: 'The pitfalls table drawn as a bench: six traps on the left rail, six fixes on the right, one row per trap. The null return answers the Optional door; the 0-row roster returned as null answers the empty list; == on two boxes answers equals; the String built by += inside a loop answers the StringBuilder; the double rupee ledger answers the integer ledger; the varargs hot path answers plain overloadings. The bottom strip carries the law: every trap is a door left open — every fix is the door named and closed.',
    svg: jav83PitfallsSvg(),
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why a census and not a lecture',
    text: 'Each of these six traps has already walked through this book in costume. The null return was chapter 3’s NullPointerException, waiting in a caller who forgot the check; the cache behind the boxed comparison was lesson 8.1’s Integer surprise; the float echo was chapter 2’s honest confession about binary fractions. Collecting them adds no new material — it shows the same material as traps, the way a doctor sees symptoms, and that shift of view is the skill. The exam registers test exactly this view: the boxed comparison and the null-versus-empty recognition are standing OCA and OCP questions, and every one of them is a row of this bench.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Pitfalls census',
        def: 'The six recurring traps this lesson prices — the null return, the null-for-empty collection, the boxed comparison, the quadratic concatenation, the float exactness, the hidden varargs array — each pinned to its one-line fix.',
      },
      {
        term: 'Null-return pitfall',
        def: 'A find-style method that returns null for the missing case, forcing every caller to remember a check the type system cannot see; the one forgotten check is the crash.',
      },
      {
        term: 'Empty collection (the fix)',
        def: 'The 0-row list a collection method returns when nothing matches — a real object the for-each walks zero times, never a null the caller must remember.',
      },
      {
        term: 'Boxed-comparison pitfall',
        def: 'Using == on boxed types, which compares references: two boxed 200s print false because both are fresh objects, and two boxed 100s print true only because the cache shares one object.',
      },
      {
        term: 'Quadratic concatenation',
        def: 'Building one String with += inside a loop, re-copying the growing buffer at every append — the cost grows with the square of the appends; the StringBuilder is the linear answer.',
      },
      {
        term: 'Float exactness',
        def: 'The binary-fraction honesty of chapter 2: float and double approximate, so 0.1 + 0.2 prints 0.30000000000000004, and money must be priced in integers.',
      },
      {
        term: 'Hidden varargs array',
        def: 'The array the compiler allocates and fills behind every varargs call — even the call with no arguments — which is why the performance-critical path avoids the varargs door.',
      },
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. Match each of the six traps to its fix — cold, before reading further',
    steps: [
      'Take the six traps in census order, worded as the lines that cause them: a find that hands back null for the missing case; a collection method that returns null when the answer is empty; the == between two boxed values; the += that builds one String inside a loop; the double that prices a rupee ledger; the varargs parameter parked on the performance-critical path.',
      'So, pair the first two — both are absence handled the wrong way. The single missing value answers through the Optional door of 6.3, the box that carries the absence in the type; the empty collection answers as the empty list, never null, because the caller’s for-each rides 0 rows cleanly and no special case exists.',
      'Now, pair the middle two — both are operator misuse. The == on boxes compares references, so the fix is equals for boxes with == reserved for primitives; the += in a loop re-copies the growing buffer at every append, so the fix is the StringBuilder, one buffer appended to linearly.',
      'Check the last two — both are the wrong tool for the number or the call. The double ledger answers 0.1 + 0.2 with 0.30000000000000004, so the fix is the integer ledger, paise or whole rupees; the varargs on the hot path hides an array allocation inside every call, so the fix is plain overloadings for the common arities.',
      'Hence the bench of the figure, left rail to right: six doors left open, six doors closed — and the rest of the lesson opens each door in turn to price the damage and the repair.',
    ],
    answer: 'The six pairings: null return → the Optional door; empty collection → the empty list, never null; == on boxes → equals; += in a loop → the StringBuilder; double for money → the integer ledger; varargs on the hot path → plain overloadings.',
  },
  {
    kind: 'heading',
    text: 'The null return and the empty census',
  },
  {
    kind: 'para',
    text: 'Begin with the trap that has crashed more programs in this book than any other. The club’s roster tool needs a find — the first member from a given city — and the obvious draft returns null when the city is missing from the roster. The draft is short, readable and wrong: it hands every caller a live grenade and calls the handoff a return value. The city that exists makes the demo shine, and the city that does not exist makes the program die.',
  },
  {
    kind: 'algorithm',
    title: 'The null-returning find — the obvious draft, and the crash it hands forward',
    lines: [
      { code: 'static Member findByCity(List<Member> roster, String city) {', note: 'the return type says Member — and hides the null' },
      { code: '  for (Member m : roster) {', note: 'the roster walk, in roster order' },
      { code: '    if (m.city().equals(city)) {', note: 'the city component against the ask' },
      { code: '      return m;', note: 'the found case — an honest member' },
      { code: '    }', note: 'no else — the missing case falls through' },
      { code: '  }', note: 'the walk ends with nothing found' },
      { code: '  return null;', note: 'THE TRAP — every caller must remember this line' },
      { code: '}', note: 'the method compiles; the danger does not show in it' },
      { code: '', note: 'a caller, six months later:' },
      { code: 'Member found = findByCity(roster, "Mumbai");', note: 'no member is from Mumbai — the null comes home' },
      { code: 'System.out.println(found.name());', note: 'the 3.3 NPE — the forgotten check, cashed' },
    ],
    note: 'The draft is honest about the found case and treacherous about the missing one. Nothing in the signature, the body or the compiler warns the caller: the type says Member, and null is not a Member — it is a reference to nothing wearing the type as a mask.',
  },
  {
    kind: 'para',
    text: 'Walk the anatomy of the trap, because the census prices it precisely. Every caller of the null-returning find must write the check — that the result is not nothing — before touching it, and the check is a convention, not a law: the compiler enforces nothing, the review forgets, and the demo never visits the missing case. The failure is deferred to the least prepared caller, months later, in production. That is chapter 3’s NullPointerException reborn as a design decision: the crash was not an accident of carelessness but a consequence of a return contract the type system could not see.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Null is not a value of the domain',
    text: 'The null return pretends that absence is a member-shaped value. It is not: it is a reference to nothing, and the type system will never remind the caller to treat it specially. The census verdict is blunt — a method that returns null for the missing case has not handled the case; it has delegated a crash to a stranger, one caller at a time. The fix is never “document the null carefully”; the fix is a return type that makes the absence impossible to ignore.',
  },
  {
    kind: 'para',
    text: 'That fix already exists, and lesson 6.3 built it. Return an Optional of Member — a box that either holds the found member or is empty — and the absence becomes visible in the type itself. The found case rides Optional.of, the missing case rides Optional.empty, and the caller must open the box before touching anything inside it. The opening is the 6.3 consumption census: orElse hands a fallback, orElseThrow names the exception door, ifPresent rides the presence. The caller cannot forget what the type forces them to handle — the emptiness is carried in the declaration, exactly where the compiler looks.',
  },
  {
    kind: 'algorithm',
    title: 'The same find through the Optional door — absence carried in the type',
    lines: [
      { code: 'static Optional<Member> findByCity(List<Member> roster, String city) {', note: 'the return type now says it: a box, maybe empty' },
      { code: '  for (Member m : roster) {', note: 'the same walk, in roster order' },
      { code: '    if (m.city().equals(city)) {', note: 'the same city component' },
      { code: '      return Optional.of(m);', note: 'the found case — the box holds the member' },
      { code: '    }', note: 'the missing case still falls through' },
      { code: '  }', note: 'and now it cannot hide' },
      { code: '  return Optional.empty();', note: 'THE FIX — the empty box, a real object, never null' },
      { code: '}', note: 'the signature and the behaviour agree at last' },
      { code: '', note: 'the same caller, honestly written:' },
      { code: 'Optional<Member> found = findByCity(roster, "Mumbai");', note: 'the box is typed — the emptiness is visible' },
      { code: 'System.out.println(found.orElseThrow().name());', note: 'the caller NAMES the door — 6.3’s exception exit' },
    ],
    note: 'Nothing about the search changed — the walk, the comparison, the roster order are identical. What changed is the contract: the caller who once forgot the check is now forced through the box, and the caller who genuinely wants the exception names it in the open. Absence has moved from a convention into the type.',
  },
  {
    kind: 'table',
    caption: 'The null return and the Optional door — the same search, two contracts, and what becomes of the forgotten check.',
    head: ['The door', 'The return when absent', 'The caller must', 'The forgotten check'],
    rows: [
      ['the null return', 'null — a reference to nothing wearing the type', 'remember the null check — every caller, every call, forever', 'the 3.3 NPE — the crash the type never warned about'],
      ['the Optional door', 'Optional.empty() — the empty box, a real object', 'open the box through the 6.3 census — orElse, orElseThrow, ifPresent', 'cannot happen — the emptiness is carried in the type'],
    ],
  },
  {
    kind: 'para',
    text: 'Now the sibling trap, which hides one door down. When a method’s answer is a collection — every member of a given tier, say — the same instinct produces the same bug: return null when nothing matches. The census verdict is even simpler here, because the fix costs nothing: return the empty collection, never null. The empty roster is a 0-row list — a real, honest object of exactly the type promised — and it is the correct answer to the question that was actually asked.',
  },
  {
    kind: 'algorithm',
    title: 'The collection census — the empty list is the honest empty answer',
    lines: [
      { code: 'static List<Member> guidesIn(List<Member> roster) {', note: 'the return type is a List of Member — plural by design' },
      { code: '  List<Member> guides = new ArrayList<>();', note: 'the collector starts empty — that is fine' },
      { code: '  for (Member m : roster) {', note: 'the roster walk' },
      { code: "    if (m.tier() == 'G') {", note: 'the guide tier — the letter from the roster table' },
      { code: '      guides.add(m);', note: 'each match lands in the collector' },
      { code: '    }', note: 'no matches — the collector simply stays empty' },
      { code: '  }', note: 'the walk ends' },
      { code: '  return guides;', note: 'THE FIX — a 0-row list out, never null' },
      { code: '}', note: 'the absent guides and the present guides take one path' },
      { code: '', note: 'and the caller:' },
      { code: 'for (Member g : guidesIn(roster)) {', note: 'rides the 0-row list in zero iterations' },
      { code: '  System.out.println(g.name());', note: 'never reached on the empty walk — and that is correct' },
      { code: '}', note: 'the same loop serves 0 rows and every row' },
    ],
    note: 'The collector that happens to end empty is the answer, not a failure: a roster with no guides reports no guides, as a 0-row list. If the measurement ever says the empty allocation costs, the library hands back a shared immutable 0-row list — Collections.emptyList() — an optimisation the ground prices as seldom needed; List.of() from 8.2 is the same door.',
  },
  {
    kind: 'para',
    text: 'Notice what the empty list does to the caller’s code: nothing, and that is the point. The for-each over 0 rows runs zero iterations — no crash, no special case, no check — and the loop written for a full roster serves an empty one unchanged. Contrast the null return, where every caller pays the check on every call, forever, to protect against the one season the answer comes back empty. The empty list is a value in the domain; null is a landmine dressed as one. That is the whole census: the empty answer is returned, never thrown away.',
  },
  {
    kind: 'para',
    text: 'The two absence doors now stand side by side, and the discipline is to choose by the shape of the answer. A single value that may be missing — the first member from a city — rides the Optional box, because one box names one absence. A collection that may hold nothing — the guides, the trekkers, the sign-ups — rides the empty collection, because the 0-row list already says everything the caller needs. The traps that remain need no missing case at all: a comparison, a loop and a ledger that all fail with perfectly good input, and the census turns to them next.',
  },
]

// ---------------------------------------------------------------------------
// seat 83 part part-jav83-b.ts
// ---------------------------------------------------------------------------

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

// ---------------------------------------------------------------------------
// seat 83 part part-jav83-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE TEST CYCLE: the red-green-refactor loop with     */
/* the arrange-act-assert phases of a single test inside — and the     */
/* two honesties of the census pinned in the bottom strip.             */
/* ------------------------------------------------------------------ */

function jav83TestSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 448" role="img" aria-label="The test census — the red-green-refactor cycle. Node 1, RED: write the failing test, watch it fail first. Node 2, GREEN: make it pass, the simplest honest code. Node 3, REFACTOR: clean the design, run the tests again. The return arrow runs from refactor back to red: run again — every new behaviour rides the cycle. Inside, the three phases of one test: arrange — build the world the test needs, the roster, the inputs, the expected answer; act — call the behaviour under test, the one line that does the work; assert — compare the verdict with assertEquals, assertTrue, assertThrows. Bottom strip: @Test marks the method as a test — the frame finds it and runs it; coverage measures what ran, not what was checked — the honest test fails when the code breaks.">`)
  parts.push(`<defs><marker id="jav83cArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the test census — the red-green-refactor cycle</text>`)
  const nodes = [
    { x: 24, cx: 134, t: '1 · RED', c: '#dc2626', s1: 'write the failing test', s2: 'watch it fail first' },
    { x: 290, cx: 400, t: '2 · GREEN', c: '#059669', s1: 'make it pass', s2: 'the simplest honest code' },
    { x: 556, cx: 666, t: '3 · REFACTOR', c: '#7c3aed', s1: 'clean the design', s2: 'run the tests again' },
  ]
  for (const n of nodes) {
    parts.push(`<rect x="${n.x}" y="56" width="220" height="80" rx="10" fill="#e2e8f0" stroke="${n.c}" stroke-width="2"/>`)
    parts.push(`<text x="${n.cx}" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="${n.c}">${n.t}</text>`)
    parts.push(`<text x="${n.cx}" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${n.s1}</text>`)
    parts.push(`<text x="${n.cx}" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${n.s2}</text>`)
  }
  parts.push(`<line x1="246" y1="96" x2="286" y2="96" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83cArrow)"/>`)
  parts.push(`<line x1="512" y1="96" x2="552" y2="96" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83cArrow)"/>`)
  parts.push(`<polyline points="666,136 666,166 134,166 134,142" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83cArrow)"/>`)
  parts.push(`<text x="400" y="186" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">run again — every new behaviour rides the cycle</text>`)
  // the three phases of one test
  parts.push(`<rect x="24" y="204" width="752" height="150" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">inside one test — the three phases</text>`)
  const phases = [
    { y: 242, c: '#2563eb', t: 'arrange', s: 'build the world the test needs — the roster, the inputs, the expected answer' },
    { y: 276, c: '#059669', t: 'act', s: 'call the behaviour under test — the one line that does the work' },
    { y: 310, c: '#d97706', t: 'assert', s: 'compare the verdict — assertEquals, assertTrue, assertThrows' },
  ]
  for (const p of phases) {
    parts.push(`<rect x="44" y="${p.y}" width="92" height="26" rx="13" fill="${p.c}"/>`)
    parts.push(`<text x="90" y="${p.y + 18}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${p.t}</text>`)
    parts.push(`<text x="152" y="${p.y + 18}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${p.s}</text>`)
  }
  parts.push(`<rect x="24" y="370" width="752" height="58" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="392" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">@Test marks the method as a test — the frame finds it and runs it</text>`)
  parts.push(`<text x="400" y="414" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">coverage measures what ran, not what was checked — the honest test fails when the code breaks</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE CACHE PLATE: the boxed-comparison mechanism   */
/* drawn as two panels — the shared cached 100 (== true) and the two  */
/* fresh 200s (== false) — the fix riding in the bottom strip.         */
/* ------------------------------------------------------------------ */

function jav83BoxPlateSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 368" role="img" aria-label="The cache plate — why two boxed 100s print true and two boxed 200s print false. Left panel, two boxed 100s: two variables, seatsA and seatsB, both point to one shared box holding 100 — the cached object, because 100 lives inside the Integer cache from minus 128 to 127 — so == prints true, one object, two references. Right panel, two boxed 200s: two variables, feeA and feeB, point to two separate fresh boxes each holding 200 — 200 sits outside the cache, every box is fresh — so == prints false, two objects, two references. Bottom law: == on boxes compares references — equals compares values; the cache shares one object for minus 128 to 127, the shared 100 and the fresh 200s.">`)
  parts.push(`<defs><marker id="jav83dArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the cache plate — two boxed 100s true, two boxed 200s false</text>`)
  // left panel — the shared cached 100
  parts.push(`<rect x="24" y="44" width="372" height="240" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="210" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">two boxed 100s</text>`)
  parts.push(`<rect x="44" y="100" width="120" height="30" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="104" y="120" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">seatsA = 100</text>`)
  parts.push(`<rect x="44" y="170" width="120" height="30" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="104" y="190" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">seatsB = 100</text>`)
  parts.push(`<rect x="250" y="120" width="110" height="60" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="2"/>`)
  parts.push(`<text x="305" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b">100</text>`)
  parts.push(`<text x="305" y="168" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">the cached object</text>`)
  parts.push(`<line x1="166" y1="115" x2="246" y2="138" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83dArrow)"/>`)
  parts.push(`<line x1="166" y1="185" x2="246" y2="162" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83dArrow)"/>`)
  parts.push(`<rect x="90" y="214" width="240" height="30" rx="15" fill="#059669"/>`)
  parts.push(`<text x="210" y="234" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">== true — one object, two references</text>`)
  parts.push(`<text x="210" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">100 lives inside the cache −128 … 127</text>`)
  // right panel — the two fresh 200s
  parts.push(`<rect x="404" y="44" width="372" height="240" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="590" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">two boxed 200s</text>`)
  parts.push(`<rect x="424" y="100" width="120" height="30" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="484" y="120" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">feeA = 200</text>`)
  parts.push(`<rect x="424" y="170" width="120" height="30" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="484" y="190" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">feeB = 200</text>`)
  parts.push(`<rect x="610" y="94" width="110" height="44" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="2"/>`)
  parts.push(`<text x="665" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b">200</text>`)
  parts.push(`<text x="665" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">fresh</text>`)
  parts.push(`<rect x="610" y="166" width="110" height="44" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="2"/>`)
  parts.push(`<text x="665" y="188" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b">200</text>`)
  parts.push(`<text x="665" y="204" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">fresh</text>`)
  parts.push(`<line x1="546" y1="115" x2="606" y2="116" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83dArrow)"/>`)
  parts.push(`<line x1="546" y1="185" x2="606" y2="188" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83dArrow)"/>`)
  parts.push(`<rect x="460" y="218" width="260" height="30" rx="15" fill="#dc2626"/>`)
  parts.push(`<text x="590" y="238" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">== false — two objects, two references</text>`)
  parts.push(`<text x="590" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">200 sits outside the cache — every box is fresh</text>`)
  parts.push(`<rect x="24" y="304" width="752" height="48" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="324" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">== on boxes compares references — equals compares values</text>`)
  parts.push(`<text x="400" y="344" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the cache shares one object for −128 … 127 — the shared 100, the fresh 200s</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE CONCATENATION LADDER: the cumulative cost of   */
/* the += draft (0, 1, 3, 6, 10, 15 line-copies — the square gathering) */
/* against the builder's straight line (1, 2, 3, 4, 5, 6 writes).        */
/* ------------------------------------------------------------------ */

function jav83ConcatLadderSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 408" role="img" aria-label="The concatenation ladder — the copies gather with the square. Left ladder, the += path, cumulative line-copies after each append: after 1 append 0 copies, after 2 appends 1, after 3 appends 3, after 4 appends 6, after 5 appends 10, after 6 appends 15 — the bars accelerate, the square gathering. Right ladder, the StringBuilder, cumulative line-writes after each append: 1, 2, 3, 4, 5, 6 — the straight line. Verdict: at 5,000 appends the += path pays 0 + 1 + … + 4,999 = 12,497,500 line-copies while the builder writes 5,000; the copies grow with the square of the appends, the builder climbs a straight line. Bottom law: quadratic — the growing buffer re-copied at every append; linear — each line written once.">`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the concatenation ladder — the copies gather with the square</text>`)
  parts.push(`<text x="206" y="56" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">the += path — line-copies so far</text>`)
  parts.push(`<text x="596" y="56" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">the StringBuilder — line-writes so far</text>`)
  const leftVals = [0, 1, 3, 6, 10, 15]
  const rightVals = [1, 2, 3, 4, 5, 6]
  for (let i = 0; i < 6; i++) {
    const lx = 64 + i * 50
    const h = leftVals[i] * 11
    if (h > 0) {
      parts.push(`<rect x="${lx}" y="${260 - h}" width="34" height="${h}" fill="#dc2626"/>`)
    }
    parts.push(`<text x="${lx + 17}" y="${260 - h - 8}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${leftVals[i]}</text>`)
    parts.push(`<text x="${lx + 17}" y="278" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${i + 1}</text>`)
    const rx = 454 + i * 50
    const rh = rightVals[i] * 11
    parts.push(`<rect x="${rx}" y="${260 - rh}" width="34" height="${rh}" fill="#059669"/>`)
    parts.push(`<text x="${rx + 17}" y="${260 - rh - 8}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${rightVals[i]}</text>`)
    parts.push(`<text x="${rx + 17}" y="278" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${i + 1}</text>`)
  }
  parts.push(`<text x="206" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">appends so far — k</text>`)
  parts.push(`<text x="596" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">appends so far — k</text>`)
  parts.push(`<line x1="400" y1="56" x2="400" y2="300" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="400" y="326" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">at 5,000 appends: 0 + 1 + … + 4,999 = 12,497,500 line-copies — the builder writes 5,000</text>`)
  parts.push(`<text x="400" y="346" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the copies grow with the square of the appends — the builder climbs a straight line</text>`)
  parts.push(`<rect x="24" y="356" width="752" height="40" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="381" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">quadratic — the growing buffer re-copied at every append · linear — each line written once</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks83c: Block[] = [
  {
    kind: 'heading',
    text: 'The test census: JUnit and the honest door',
  },
  {
    kind: 'para',
    text: 'Lesson 5.3 named @Test as a doorstep — an ecosystem annotation the club would meet later — and this is where the door opens. JUnit is the standard test frame of the Java world: a library that finds the marked methods, runs them, and reports each one as a pass or a fail. The mark is the 5.3 annotation cashed: @Test on a method says “this method is a test”, and the frame does the finding and the running — no main method anywhere, no hand-rolled report. What the census adds is the discipline inside the marked method, and the honesty about what testing can and cannot prove.',
  },
  {
    kind: 'algorithm',
    title: 'Two JUnit tests — the frame finds the marked methods',
    lines: [
      { code: '@Test', note: '5.3’s annotation — the method is a test' },
      { code: 'void firstGuideIsAsha() {', note: 'a plain method name, behaviour-shaped' },
      { code: '  List<Member> roster = List.of(asha, bala, chetan, divya, esha);', note: 'ARRANGE — the 2026 roster, in roster order' },
      { code: '  Optional<Member> first = firstGuide(roster);', note: 'ACT — the 6.3 findFirst walk, one line of work' },
      { code: '  assertEquals("Asha", first.orElseThrow().name());', note: 'ASSERT — Asha is the first guide, or the test fails' },
      { code: '}', note: 'one behaviour, one test' },
      { code: '', note: 'and the empty census under test:' },
      { code: '@Test', note: 'the mark again — the frame collects it too' },
      { code: 'void guidesEmptyWhenNoneMatch() {', note: 'the behaviour named in the method name' },
      { code: '  List<Member> trekkers = List.of(bala, divya);', note: 'ARRANGE — Bala and Divya, no guides in the cast' },
      { code: '  List<Member> guides = guidesIn(trekkers);', note: 'ACT — the guidesIn call from this lesson' },
      { code: '  assertTrue(guides.isEmpty());', note: 'ASSERT — the 0-row census, never null' },
      { code: '}', note: 'the empty answer is asserted, not assumed' },
    ],
    note: 'The two tests are the lesson’s first two sections under the frame: the Optional find of 6.3 and the empty-return census of this morning’s review, each one behaviour, each verdict compared by the frame. The members are the club’s five — the roster order holds, so the first guide is Asha, exactly as 6.3 walked.',
  },
  {
    kind: 'para',
    text: 'The assertion census has three workhorses, and their names are their contracts. assertEquals takes the expected value and the actual one, and fails the test with a report that shows both when they differ. assertTrue takes a condition and fails when it is false. assertThrows takes an exception class and a block of code, and passes only when the block throws that exception — the loud-refusal verdict of 8.2, made into a test. Between the three, every behaviour the club owns can be asked one honest question.',
  },
  {
    kind: 'algorithm',
    title: 'The exception assertion — the 8.2 refusal under test',
    lines: [
      { code: '@Test', note: 'the mark — this is a test too' },
      { code: 'void fourthTrailRefused() {', note: 'the exposure bug’s fix, verified forever' },
      { code: '  TripLedger ledger =', note: 'ARRANGE — the sealed itinerary' },
      { code: '      new TripLedger(kalsubai, harishchandragad, rajgad);', note: 'the three pinned trails — the construction pins 3' },
      { code: '  assertThrows(UnsupportedOperationException.class,', note: 'ASSERT — the refusal is the contract' },
      { code: '      () -> ledger.trails().add(fourthTrail));', note: 'ACT — the 4th trail, attempted inline' },
      { code: '}', note: 'the silent corruption of 8.2, made impossible and proven' },
    ],
    note: 'This is 8.2’s defensive-copy verdict turned into a permanent witness: the ledger exposes an immutable list, the caller’s fourth trail is refused loudly, and the test will fail the day anyone changes the list back to a mutable one. The loud refusal is no longer a design claim — it is a checked behaviour.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Read a JUnit test and name its three phases',
    steps: [
      'Take the fourthTrailRefused test line by line, the way the discipline reads every test. The first statement constructs the TripLedger from the three pinned trails — Kalsubai, Harishchandragad, Rajgad — building exactly the world the behaviour needs: a sealed ledger whose trail census is fixed at three.',
      'So, name the phase: this is the ARRANGE step — the roster, the inputs and the expected situation, assembled before anything is touched. Nothing is verified here; the world is merely built, and if it cannot be built the test fails honestly at the construction itself.',
      'Now, find the ACT: the attempt to add the fourth trail, wrapped inside the assertThrows call — the one line that does the work under test. The lambda carries the action so the frame can watch it throw, which is the assertThrows door acting as the stage for the act.',
      'Check the ASSERT: assertThrows names the class — UnsupportedOperationException, the 8.2 loud refusal — and passes only if the attempted add throws exactly that exception. The test passes when the wrong behaviour is refused, and would fail if the add silently succeeded and corrupted the census to four.',
      'Hence the three phases named in one breath: arrange the sealed ledger, act by attempting the forbidden fourth trail, assert the refusal with its class — and the @Test mark above the method is the only wiring the frame needed to find and run it all.',
    ],
    answer: 'Arrange — build the TripLedger from the three pinned trails; act — attempt the fourth trail inside the lambda; assert — assertThrows demands the UnsupportedOperationException, the 8.2 refusal. The @Test mark is what makes the frame run the whole witness.',
  },
  {
    kind: 'para',
    text: 'The three phases have a name — arrange, act, assert — and the discipline is worth its own sentence. A test that mixes the phases reads as noise: the reader cannot tell the world-building from the work from the verdict, and when it fails, the report points nowhere. A test that separates them reads as a sentence, and a failing one points at its own broken clause — the arrangement could not be built, the action misbehaved, or the verdict disagreed. One behaviour per test completes the discipline: when the fourth-trail refusal fails, no other test needs to be read.',
  },
  {
    kind: 'para',
    text: 'The phases live inside a cycle, and the cycle is the professional’s daily weather. Red: write the failing test first, and watch it fail — a test that has never failed proves nothing, because it may be passing by accident, or not checking anything at all. Green: make it pass with the simplest honest code, no cleverness ahead of need. Refactor: clean the design — name a method, remove a duplication — with the tests green, because the green suite is the ground under the cleanup. Then around again: every new behaviour enters the loop as a red test before it exists as code.',
  },
  {
    kind: 'figure',
    caption: 'The test census: the red-green-refactor cycle — write the failing test, make it pass, clean the design, run again — with the three phases of a single test inside: arrange the world, act on the behaviour, assert the verdict. The bottom strip pins the two honesties: @Test marks the method as a test, and coverage measures what ran, not what was checked.',
    svg: jav83TestSvg(),
  },
  {
    kind: 'para',
    text: 'One boundary remains, and the census draws it firmly. Java has its own assert keyword — a checked belief that throws when the belief is false — and it is a debug door, not a test door: it is disabled by default, and runs only when the JVM is started with the -ea flag. Assertions written for production validation simply vanish in ordinary runs, which is the exact opposite of what validation needs. The honest doors are elsewhere: the exception doors of 5.1 for validation the user must meet, and the test frame for behaviour the club must verify. The frame’s assertions — assertEquals and its siblings — are always armed when the tests run, which is what makes them the honest door.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'assert is a debug door, not a validation door',
    text: 'The misuse writes a real check with the wrong keyword: assert the fee is positive, the reasoning goes, and the invalid fee will be caught. It will not — the check is compiled but gated behind the -ea flag, and in an ordinary run the invalid fee walks straight through. Validation belongs to the exception doors of 5.1, thrown always, caught honestly; the assert keyword keeps its honest job as the developer’s private invariant-check under the debug flag.',
  },
  {
    kind: 'para',
    text: 'The tour’s last honesty is about the number every toolchain dangles: coverage. Coverage measures what ran — which lines, which branches, which methods the test suite executed — and it is a useful map of the unvisited code. But coverage does not measure what was checked: a suite of tests that executes every line and asserts nothing at all reports perfect coverage and proves nothing. The vanity number is the one printed in the hallway; the working number is the count of tests that fail when the code breaks. The honest question to ask of any test — and of any suite — is not “did it run?” but “what breaks if the behaviour changes?”.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What coverage counts — and what it cannot',
    text: 'Coverage counts execution: the lines the suite visited, the branches it took. It cannot count intention: whether the visiting test compared anything, whether the comparison was the right one, whether the expected value was derived from the behaviour or copied from the code under test. The discipline the census pins: use coverage to find the code no test visits, never as the certificate that the visited code is correct. The honest test is the one that fails when the code breaks.',
  },
  {
    kind: 'para',
    text: 'The chapter closes here, and the three lessons read as one arc. Lesson 8.1 priced the creation doors — the factory, the builder, the telescoping constructor refused — and 8.2 sealed what comes out of them; this lesson collected the six traps that survive even good design, then stepped outside the language to the toolchain a professional actually works in: the two build doors, the coordinates triple, the test frame and its honesties. The unit review recites the census; chapter 9 receives the synthesis — the whole platform on one page, the craft at exam level, and the doorsteps beyond, from the Spring ecosystem to the JVM’s modern language family. The traps are now a bench you can name in one breath, and the toolchain is a pair of doors you can open without translation: that is the professional’s floor.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCP lens',
    text: 'Two rows of this lesson’s bench are standing exam material. The boxed comparison: given the four-line rehearsal, predict the output — false, then true — and the explanation must name the reference comparison and the cache from −128 to 127. The null-versus-empty recognition: given a method returning a collection, choose the honest empty answer — the 0-row list, never null — and given the single-value find, choose the Optional door. The ecosystem tour is recognition as well: the pom.xml names Maven, the build.gradle names Gradle, and the triple names the dependency.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Maven',
        def: 'The 2004 standard build door: the pom.xml project file and convention over configuration — the tool assumes the agreed layout, and the author configures only the differences.',
      },
      {
        term: 'Gradle',
        def: 'The 2012 standard build door: the build.gradle script, incremental builds that re-run only what changed, and the Kotlin / Groovy DSL for describing the build in code.',
      },
      {
        term: 'Dependency coordinates',
        def: 'The group / artifact / version triple — who made it, which thing it is, which release — the one address every library arrives by.',
      },
      {
        term: 'JUnit',
        def: 'The standard test frame: @Test marks a method as a test, the frame discovers and runs the marked methods, and the report names each pass and fail.',
      },
      {
        term: 'Arrange-act-assert',
        def: 'The three phases of one honest test: build the world the behaviour needs, call the behaviour once, compare the verdict — in that order, one behaviour per test.',
      },
      {
        term: 'Red-green-refactor',
        def: 'The test cycle: write the failing test and watch it fail, make it pass with the simplest honest code, refactor with the suite green — then around again.',
      },
      {
        term: 'Coverage (the honesty)',
        def: 'The measure of what ran — never of what was checked; the honest test is the one that fails when the code breaks.',
      },
      {
        term: 'The assert debug door',
        def: 'The assert keyword: compiled but disabled by default, armed only with the -ea flag — the developer’s private invariant door, never the validation or test door.',
      },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club’s guidesIn method returns every member of a given tier. What must it return when no member matches, and why?',
        options: [
          'An empty list — 0 rows — a real object the caller’s for-each walks zero times; the return type stays honest and no caller ever needs a null check.',
          'null — the cheapest possible answer, since allocating an empty list for the nothing case wastes memory.',
          'A one-element list holding null, so the caller can see the emptiness in the size.',
          'An exception, thrown for the no-match case, since finding nothing is an error.',
          'The full roster when nothing matches, so the caller always has some data to work with.',
        ],
        answer: 0,
        explain: 'Option 0 is the empty-return census: the 0-row list is a value — the for-each rides it in zero iterations, every caller writes the same loop for 0 rows and for a full roster, and the absence is handled once, at the return, instead of being delegated to every caller. Option 1 prices a saving the ground already refused: the empty allocation is trivial, and a shared immutable empty list exists if measurement ever demands it — null buys the 3.3 NPE for a saving nobody can measure. Option 2 turns one trap into two: the caller must now check the size and the element, and a null inside a list breaks every honest iteration. Option 3 misprices absence as error — a search that legitimately finds nothing is not a failure, and the exception door belongs to the broken contract, not the empty answer (the single missing value has its own door, the Optional of 6.3). Option 4 lies with data: returning the unfiltered rows silently corrupts every caller that trusted the filter.',
      },
      {
        q: 'The club boxes the trail fee 200 into two Integer variables and compares them with ==; it then boxes the seat count 100 into two Integer variables and compares those the same way. What prints, and why?',
        options: [
          'True then true — == on objects always compares the values inside them.',
          'False then false — == on objects is always a reference comparison, and two variables are always two objects.',
          'True then false — the cache serves fresh objects for the small values and shared ones for the large.',
          'False then true — 200 sits outside the cache, so two fresh objects and two references; 100 sits inside the cache (−128 to 127), so one shared object under both variables.',
          'A compile-time error — == cannot be applied to boxed types at all.',
        ],
        answer: 3,
        explain: 'Option 3 is the cache verdict walked forward from 8.1: == on two boxes compares references, and the autoboxing factory serves small values — −128 to 127 — from one shared cached object, so both 100 variables name the same box and == prints true, while 200 is outside the cache, each assignment builds a fresh box, and == prints false. Option 0 ignores identity entirely — == never looks inside objects, which is exactly the trap. Option 1 is half right and overreaches: the reference comparison is real, but the cache makes the two boxed 100s the same reference — the honest general rule is equals for boxes, which would print true both times. Option 2 inverts the cache — it shares the small values and allocates fresh for the large, not the other way round. Option 4 invents a rule — the comparison compiles and runs; it is the semantics, not the syntax, that trap.',
      },
      {
        q: 'A draft builds the club’s 5,000-row report by appending with += onto one String inside a loop. What is the cost verdict, and what is the fix?',
        options: [
          'Linear — each += writes exactly one row, so 5,000 appends cost 5,000 writes.',
          'Constant — the String is extended in place whenever the append fits.',
          'Logarithmic — the buffer doubles like a growing array-backed list, so the appends amortise.',
          'Five thousand copies — one fresh String per append and nothing more.',
          'Quadratic — each += re-copies the whole buffer so far: 0 + 1 + … + 4,999 = 12,497,500 line-copies, about 2,500 times the builder’s 5,000 writes; the StringBuilder is the fix.',
        ],
        answer: 4,
        explain: 'Option 4 is the concatenation verdict: a String is immutable — 8.2’s seal — so every += builds a fresh String and copies everything collected so far into it; the cost is the series of buffer lengths, the square of the appends in the making, while the StringBuilder keeps one growable buffer and writes each row once, linearly. Option 0 prices the builder, not the draft: the += cannot write one row, it must re-house the whole report each time. Option 1 contradicts the immutability verdict — nothing is extended in place, the fresh String is the mechanism, and the copy is the cost. Option 2 borrows the growth story of the array-backed list, where appending at the end amortises — the String has no such machinery, and the builder’s doubling is about capacity, not about dodging the copy law the += pays. Option 3 counts the objects but not the work: 5,000 fresh Strings is true, and each carries a re-copy of everything before it — 12,497,500 line-copies, not 5,000.',
      },
      {
        q: 'Which statement prices the two standard build doors of the ecosystem honestly?',
        options: [
          'Maven, born 2012, reads the build.gradle; Gradle, born 2004, reads the pom.xml — two tools, one convention, freely interchanged.',
          'Maven, born 2004, reads the pom.xml and bets on convention over configuration; Gradle, born 2012, reads the build.gradle and adds incremental builds with the Kotlin / Groovy DSL — and every dependency arrives by the group / artifact / version triple.',
          'Both doors read the same pom.xml, differ only in speed, and the dependency triple is optional — most builds hard-code library paths.',
          'Neither door manages dependencies: the classpath is always assembled by hand from the file system, exactly as chapter 1 did.',
          'Gradle replaced Maven long ago; a professional today meets only Gradle, and the pom.xml is a retired format.',
        ],
        answer: 1,
        explain: 'Option 1 is the build census as pinned: Maven 2004 with the pom.xml and the convention-over-configuration bet — the tool assumes the agreed layout; Gradle 2012 with the build.gradle, incremental builds that re-run only what changed, and the DSL choice — and the group / artifact / version triple as the one address every library arrives by. Option 0 swaps every fact — the years, the files and the doors all cross-pair — which is precisely the recognition the exam-style questions trade on. Option 2 erases the real difference between the doors — two project files, two philosophies — and the triple is not optional: it is the addressing system both doors run on. Option 3 returns to chapter 1’s hand-built classpath, the exact labour the build doors exist to retire — declaring the triple once is what replaces the manual hunt. Option 4 declares a retirement that never happened: the census names two living standard doors, and the professional reads both.',
      },
      {
        q: 'What does the assert keyword do in production code, and what is the honest door for the club’s behaviour checks?',
        options: [
          'It runs everywhere by default and throws in front of the user — the right tool for validating input.',
          'It is a debug door — disabled by default, armed only when the JVM is started with the -ea flag — and the honest door for behaviour checks is the test frame, whose assertions are always armed when the tests run.',
          'It is faster than the frame’s assertions, so performance-critical validation belongs to it.',
          'A 100% coverage number proves every behaviour was checked, so the assert statements are then unnecessary.',
          'The compiler strips the statements entirely, so they can never run at all in any build.',
        ],
        answer: 1,
        explain: 'Option 1 is the assert verdict: the checks are compiled but gated behind the flag — off in ordinary production runs, on only when the developer asks — which is why they can never be the validation door, and why the test frame, with assertEquals, assertTrue and assertThrows always armed, is the honest door for behaviour. Option 0 gets the default backwards: the whole danger is that the checks silently vanish in production, exactly when they would have mattered. Option 2 prices a speed difference nobody measured — and even a free check that does not run protects nothing. Option 3 is the coverage lie the census prices: coverage measures what ran, not what was checked — a suite of empty tests can light every line green and prove nothing; the honest test is the one that fails when the code breaks. Option 4 invents a removal that does not happen — the statements are compiled and wait behind the flag; unarmed by default is not nonexistent.',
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
            q: 'The club’s draft of findByCity returns null when the city matches no member, and the caller prints the found member’s name. (a) What happens the day the city is Mumbai — no member is from Mumbai? (b) Name the census trap. (c) Give the fix for the single-value case, and the fix for the collection case.',
            solution: [
              'Take the call literally: the caller holds the null the find handed back and dereferences it — the print asks a reference to nothing for a name.',
              'So, (a) the program dies with the NullPointerException — chapter 3’s crash, arriving months after the review, in the one case the demo never showed, because Pune always had an answer.',
              'Now, (b) the census trap: the null return — the method delegated the missing case to every caller’s memory, and one caller forgot.',
              'Check the single-value fix: return an Optional of Member — the value in a box when found, the empty box when not — so the absence is carried in the type and the caller must open the box through the 6.3 census, with orElse, orElseThrow or ifPresent.',
              'Hence the collection fix: the method that returns many values returns the empty list — 0 rows — never null, and the caller’s for-each rides the 0-row list cleanly with no check at all.',
            ],
            answer: '(a) The NPE — the dereference of the null. (b) The null-return pitfall. (c) Optional for the single value; the empty list, never null, for the collection.',
          },
          {
            q: 'The club rehearses the exam classic: two Integer variables each holding 200, compared with ==; two Integer variables each holding 100, compared the same way. (a) Predict both prints. (b) Explain both verdicts through the cache. (c) State the honest comparison rules, and the one refinement about a box met with a primitive.',
            solution: [
              'Take the two cases as the machine sees them: == on two boxes is a reference comparison — it asks whether the two variables name the same object, and never what the objects hold.',
              'So, (a) the two 200s print false and the two 100s print true — the exact reversal a value-comparison reading predicts wrongly.',
              'Now, (b) the cache from 8.1: the autoboxing factory serves every value from −128 to 127 from one shared object, so both 100 variables name the one cached box — true; 200 sits outside the cache, so each assignment builds a fresh box — two objects, two references, false.',
              'Check the honest rules: == belongs to the primitives — the chapter 2 value world — and equals is for boxes, comparing the values inside; the refinement is that a box met with a primitive in == is unboxed to a value comparison, so the trap fires only between two boxes.',
              'Hence the discipline: the club’s fee arithmetic runs on int primitives, and the day a fee must ride in a box, every comparison goes through equals.',
            ],
            answer: '(a) false, then true. (b) The cache −128 to 127 shares the one object for 100; 200 is fresh twice — two objects. (c) == for primitives, equals for boxes; a box against a primitive unboxes to a value comparison.',
            figures: [
              {
                caption: 'The cache plate: the two boxed 100s both name the one cached object — one object, two references, == prints true; the two boxed 200s each name a fresh box — two objects, two references, == prints false. The fix rides in the strip: == on boxes compares references, equals compares values.',
                svg: jav83BoxPlateSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The 5,000-row report, priced twice. (a) Price the += draft’s line-copies. (b) Price the StringBuilder’s line-writes. (c) Name the growth law of each, and what doubling the rows does to the draft.',
            solution: [
              'Take the draft’s mechanism: a String is immutable — 8.2’s seal — so every += builds a fresh String, copying all the rows collected so far and then writing the new one.',
              'So, (a) the copies form the series 0 + 1 + 2 + … + 4,999 — the first append copies nothing, the second copies one row, the last copies 4,999.',
              'Now, close the series: 0 + 1 + … + 4,999 = 4,999 × 5,000 / 2 = 12,497,500 line-copies for the 5,000 appends.',
              'Check (b) the builder: one growable buffer, each row written once at the end and nothing re-copied — 5,000 line-writes, plus one final copy out at toString.',
              'Hence (c) the growth laws: the draft’s cost is quadratic — it grows with the square of the rows, so doubling the rows quadruples the work, and at 5,000 rows the draft already pays about 2,500 times the builder’s work — while the builder’s cost is linear, doubling only when the rows double.',
            ],
            answer: '(a) 12,497,500 line-copies. (b) 5,000 line-writes. (c) Quadratic against linear — the StringBuilder is the fix; doubling the rows quadruples the draft’s work.',
            figures: [
              {
                caption: 'The concatenation ladder: after each append the += path’s cumulative line-copies accelerate — 0, 1, 3, 6, 10, 15 — the square gathering; the StringBuilder’s writes climb one at a time — 1, 2, 3, 4, 5, 6 — the straight line. At 5,000 appends: 12,497,500 copies against 5,000 writes.',
                svg: jav83ConcatLadderSvg(),
              },
            ],
          },
          {
            q: 'The itinerary ledger, priced in two worlds: the trail fee 500 across 12 seats plus the guide fee 2,400. (a) Total it in whole rupees as the int ledger. (b) Show the binary-fraction echo that bans the double ledger. (c) The season needs paise precision — name the honest doors.',
            solution: [
              'Take the arithmetic as 8.1 pinned it: the trail fee 500 × 12 seats = 6,000, plus the guide fee 2,400.',
              'So, (a) the int ledger totals 6,000 + 2,400 = 8,400 rupees — exact, on every run, because whole rupees are whole numbers and int arithmetic is exact for them.',
              'Now, (b) the chapter 2 echo: 0.1 + 0.2 prints 0.30000000000000004 — the binary fraction cannot say one tenth exactly — so a double ledger carries invisible drift into every sum, and a total that happens to land is luck, not law.',
              'Check (c) the honest doors: price in paise — integers again, the same 8,400 rupees as 840,000 paise — or reach for the exact decimal class the ground names, BigDecimal, when the point must travel with the number; the pinned rule stands, integers for the ledger.',
              'Hence the discipline holds on the with-pattern too: the 14-seat itinerary, 500 × 14 + 2,400 = 9,400, is exact in int on every run — and never tested with == in double.',
            ],
            answer: '(a) 8,400 rupees — 6,000 + 2,400, exact. (b) 0.1 + 0.2 = 0.30000000000000004 — never exactly 0.3. (c) Paise as integers, or the exact decimal class — never double.',
          },
          {
            q: 'Three declarations from the club’s drafts: (i) a roster variable declared as the array-backed list type; (ii) the same variable declared as a List of Member; (iii) a trail name variable declared as a String. (a) Which wears the interface honestly? (b) What does the discipline buy when the implementation changes? (c) Why does (iii) stand exactly as it is?',
            solution: [
              'Take the verdict of 6.1 as a declaration law: the variable wears the interface, and the constructor names the implementation — the collections census cashed into the declaration discipline.',
              'So, (a) (ii) is the honest form — the List of Member in front, the array-backed construction behind it; (i) wears the implementation on the sleeve, and every line that touches it now believes in the array-backed details.',
              'Now, (b) the buy: the day the measurement says the ends-friendly linked implementation rides the sign-up queue better, (ii) changes one word at the construction and every caller is untouched — they only ever believed in the List contract; (i) drags every dependent line into the change, and may not even compile.',
              'Check the honest caveat: the swap is safe only while the code depends on the contract alone — not on an implementation’s extra behaviour, such as an iteration-order promise not every implementation makes.',
              'Hence (c): String is a value class — no interface behind it to prefer — so the String declaration is the honest form, and the discipline has the sense to stop where the interface runs out.',
            ],
            answer: '(a) (ii). (b) One word changes at the construction; every caller, having believed only the List contract, is untouched. (c) String is a value class with no interface to prefer — the declaration stands.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The test census, read cold. A JUnit test builds a roster from Bala and Divya alone, calls the guidesIn method on it, and asserts that the result is empty. (a) Name the three phases, line by line. (b) What does the @Test annotation do? (c) Why is the production assert keyword the wrong door for this check?',
            solution: [
              'Take the test apart as the discipline reads it: the world built first, the behaviour called second, the verdict compared third.',
              'So, (a) the phases: arrange — the roster from Bala and Divya, two trekkers with no guides in the cast; act — the guidesIn call, the one line that does the work under test; assert — the empty verdict, claimed with assertTrue against the 0-row census.',
              'Now, (b) @Test is the 5.3 annotation cashed: it marks the method as a test, and the JUnit frame finds the marked methods, runs them and reports each verdict — no main method anywhere in the file.',
              'Check (c): the assert keyword is a debug door — disabled by default, armed only with the -ea flag — so a check written as an assert vanishes in ordinary production runs; validation belongs to the 5.1 exception doors, and behaviour checks belong to the frame, whose assertions are always armed when the tests run.',
              'Hence the two doors never stand in for each other: assert for the developer’s private invariants under the flag, the JUnit assertions for the club’s shared behaviour — always on, always reported.',
            ],
            answer: '(a) Arrange the two-trekker roster; act with the guidesIn call; assert the empty verdict. (b) It marks the method as a test for the frame to find and run. (c) assert is gated behind the -ea flag — off in production — the frame is the always-armed door.',
          },
          {
            q: 'The club’s totalMeters takes a varargs int parameter — zero or more trail heights. (a) What is allocated when it is called with the three pinned heights 1,646, 1,422 and 1,318, and what does it return? (b) What is allocated when it is called with no arguments at all? (c) The method lands on the performance-critical path — name the fix pattern, and the pattern for a method that requires at least one height.',
            solution: [
              'Take the mechanism first: a varargs parameter is an array in disguise — the call site fills one, and the method receives it as an ordinary array.',
              'So, (a) the three-height call allocates and fills a three-element array — 1,646, 1,422, 1,318 — and returns their total, 4,386, the pinned summit census in meters.',
              'Now, (b) the zero-argument call still allocates: an empty array of length 0, built and passed — the allocation is the calling convention, not a consequence of the data.',
              'Check (c) the hot-path fix: the overloading ladder — plain methods for the common arities, zero through three ordinary parameters, no array at all — and the varargs version kept only for the calls that genuinely exceed the fixed arities, so the hidden array is paid only where the flexibility is truly taken.',
              'Hence the one-or-more pattern for the required height: an ordinary first parameter — minHeight(int first, int... rest) — the required argument standing in the open where the compiler enforces it, the varargs behind it for the rest; on the pinned walk the answer is 1,318, Rajgad, the lowest of the three.',
            ],
            answer: '(a) A three-element array; the total 4,386. (b) An empty array — the allocation happens anyway. (c) The overloading ladder for the hot path; the required-parameter-first pattern for one-or-more.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 8R part part-jav8R-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE UNIT CONCEPT MAP: the three content seats as   */
/* stations on one spine (the creation doors → the immutable design → */
/* the professional traps), with the builder chain and the test      */
/* cycle drawn beneath as the unit's two emblems; the spine runs on   */
/* to chapter 9.                                                      */
/* ------------------------------------------------------------------ */

function jav8RMapSvg(): string {
  const stations = [
    {
      chip: '8.1', title: 'The creation doors',
      law1: 'five factory wins · the builder', law2: 'the telescoping problem priced',
      w1: '500 × 12 + 2,400 = 8,400', w2: 'cache −128 to 127 · RosterMath'
    },
    {
      chip: '8.2', title: 'The immutable design',
      law1: 'four seals · defensive copies', law2: 'equals 5 laws + the hash law',
      w1: 'exposure: 3 + 1 = 4', w2: 'withSeats(14) → 9,400'
    },
    {
      chip: '8.3', title: 'The professional traps',
      law1: 'six traps · six fixes', law2: 'JUnit · the build doors',
      w1: 'Maven 2004 · Gradle 2012', w2: '0.1 + 0.2 = 0.30000000000000004'
    }
  ]
  const xs = [36, 386, 736]
  let s = '<svg viewBox="0 0 1092 356" role="img" aria-label="Unit 8 concept map: three stations on one spine. Station 8.1 The creation doors: five factory wins and the builder, the telescoping problem priced; witnesses 500 × 12 + 2,400 = 8,400 and the cache −128 to 127 with RosterMath. Station 8.2 The immutable design: four seals and defensive copies, equals 5 laws plus the hash law; witnesses the exposure 3 + 1 = 4 and withSeats(14) = 9,400. Station 8.3 The professional traps: six traps and six fixes, JUnit and the build doors; witnesses Maven 2004, Gradle 2012 and the float echo 0.1 + 0.2 = 0.30000000000000004. Beneath, two emblems: the builder chain ending in the immutable 8,400, and the test cycle red, green, refactor with arrange, act, assert inside. The spine continues to chapter 9.">'
  s += '<defs><marker id="j8rMapArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="40" font-size="12" fill="#64748b">the unit spine — the craft that marks a professional</text>'
  s += '<text x="1020" y="118" font-size="12" fill="#64748b">to ch.9</text>'
  s += '<line x1="16" y1="130" x2="30" y2="130" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<circle cx="24" cy="130" r="3" fill="#94a3b8"/>'
  s += '<line x1="1012" y1="130" x2="1080" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#j8rMapArr)"/>'
  for (let i = 0; i < 2; i++) {
    const x1 = xs[i] + 270 + 6
    const x2 = xs[i + 1] - 6
    s += `<line x1="${x1}" y1="130" x2="${x2}" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#j8rMapArr)"/>`
  }
  xs.forEach((x, i) => {
    const st = stations[i]
    s += `<rect x="${x}" y="64" width="270" height="118" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x + 10}" y="72" width="44" height="18" rx="5" fill="#2563eb"/>`
    s += `<text x="${x + 32}" y="85" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${st.chip}</text>`
    s += `<text x="${x + 62}" y="86" font-size="13" fill="#1e293b" font-weight="700">${st.title}</text>`
    s += `<text x="${x + 10}" y="112" font-size="12" fill="#334155">${st.law1}</text>`
    s += `<text x="${x + 10}" y="129" font-size="12" fill="#334155">${st.law2}</text>`
    s += `<line x1="${x + 10}" y1="140" x2="${x + 260}" y2="140" stroke="#94a3b8" stroke-width="1"/>`
    s += `<text x="${x + 10}" y="158" font-size="12" fill="#2563eb">${st.w1}</text>`
    s += `<text x="${x + 10}" y="173" font-size="12" fill="#059669">${st.w2}</text>`
  })
  // emblem 1 — the builder chain
  s += '<rect x="36" y="210" width="500" height="132" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<text x="48" y="232" font-size="13" fill="#1e293b" font-weight="700">emblem 1 — the builder chain</text>'
  const pills = [
    { x: 48, w: 136, t: 'Builder("Kalsubai")' },
    { x: 196, w: 74, t: '.seats(12)' },
    { x: 282, w: 96, t: '.guide("Asha")' },
    { x: 390, w: 60, t: '.build()' }
  ]
  pills.forEach(p => {
    s += `<rect x="${p.x}" y="252" width="${p.w}" height="26" rx="5" fill="#1e293b"/>`
    s += `<text x="${p.x + p.w / 2}" y="269" font-size="12" fill="#ffffff" text-anchor="middle">${p.t}</text>`
  })
  s += '<rect x="462" y="252" width="56" height="26" rx="5" fill="#059669"/>'
  s += '<text x="490" y="269" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">8,400</text>'
  const chainArrows = [[184, 196], [270, 282], [378, 390], [450, 462]]
  chainArrows.forEach(a => {
    s += `<line x1="${a[0]}" y1="265" x2="${a[1]}" y2="265" stroke="#64748b" stroke-width="1.5" marker-end="url(#j8rMapArr)"/>`
  })
  s += '<text x="48" y="302" font-size="12" fill="#334155">every parameter named at its call site — the result immutable</text>'
  s += '<text x="48" y="322" font-size="12" fill="#059669">the arithmetic: 500 × 12 = 6,000 + the guide 2,400 = 8,400</text>'
  // emblem 2 — the test cycle
  s += '<rect x="556" y="210" width="500" height="132" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<text x="568" y="232" font-size="13" fill="#1e293b" font-weight="700">emblem 2 — the test cycle</text>'
  const cycle = [
    { x: 568, w: 150, t: 'red — a failing test', c: '#dc2626' },
    { x: 731, w: 150, t: 'green — make it pass', c: '#059669' },
    { x: 894, w: 150, t: 'refactor — keep green', c: '#2563eb' }
  ]
  cycle.forEach(b => {
    s += `<rect x="${b.x}" y="252" width="${b.w}" height="26" rx="6" fill="#e2e8f0" stroke="${b.c}" stroke-width="1.5"/>`
    s += `<text x="${b.x + b.w / 2}" y="269" font-size="12" fill="#1e293b" text-anchor="middle">${b.t}</text>`
  })
  s += '<line x1="718" y1="265" x2="731" y2="265" stroke="#64748b" stroke-width="1.5" marker-end="url(#j8rMapArr)"/>'
  s += '<line x1="881" y1="265" x2="894" y2="265" stroke="#64748b" stroke-width="1.5" marker-end="url(#j8rMapArr)"/>'
  s += '<path d="M 969 278 L 969 294 L 643 294 L 643 281" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#j8rMapArr)"/>'
  s += '<text x="660" y="312" font-size="12" fill="#334155">repeat — the cycle is the discipline</text>'
  s += '<text x="568" y="332" font-size="12" fill="#7c3aed">arrange · act · assert — inside every test</text>'
  s += '</g></svg>'
  return s
}

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 8.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson83: Lesson = {
  id: 'jav-pitfalls-census-ecosystem',
  number: '8.3',
  title: 'The Pitfalls Census and the Ecosystem',
  concepts: [
    'THE NULL-RETURN PITFALL (EJ item 54, 6.3 cashed): find returning null forces the check on every caller — one forgotten check is the 3.3 NPE; the Optional door makes the absence visible in the type; THE EMPTY-RETURN CENSUS: return an empty collection, never null — the empty roster is a 0-row list; the caller’s for-each rides empty cleanly',
    'THE BOXED-COMPARISON PITFALL: == on boxed types compares REFERENCES — two Integer 200s are false (the 8.1 cache again), two 100s true; the honest == for primitives, equals for boxes; THE CONCATENATION VERDICT (EJ item 63): a loop building one String from thousands of appends re-copies the growing buffer — the quadratic cost; the StringBuilder the linear answer',
    'THE FLOAT-EXACTNESS ECHO (EJ item 60, ch.2 cashed): never float or double for exact answers — 0.1 + 0.2 = 0.30000000000000004; the rupee ledger priced in integers',
    'THE INTERFACE-REFERENCE VERDICT (EJ item 64): refer to objects by their interfaces — the List variable declared as List whatever the implementation; THE VARARGS HONESTY (EJ item 53): the hidden array creation behind every call — no varargs on the performance-critical path',
    'THE ECOSYSTEM TOUR: the build census — Maven (the pom.xml, convention over configuration, 2004) and Gradle (the build.gradle, incremental builds, the Kotlin/Groovy DSL, 2012) named as the two standard doors; the dependency coordinates (the group / artifact / version triple); the test census — JUnit the standard frame: @Test (the 5.3 annotation cashed), the assertion census, the arrange-act-assert discipline, the red-green-refactor cycle; the coverage honesty (what ran is not what was checked); the assert verdict (the −ea debug door versus the test frame)',
  ],
  objectives: [
    'match each of the six traps to its fix cold',
    'predict the boxed comparisons and explain the cache boundary',
    'price the quadratic concatenation against the linear builder',
    'read a JUnit test and name its three phases',
    'state the coverage honesty and the −ea distinction',
  ],
  prerequisites: [
    'jav-creation-idioms',
    'jav-immutability-playbook',
  ],
  sources: [
    'cs-jav-ej3e',
    'cs-jav-tij4e',
  ],
  blocks: [...blocks83a, ...blocks83b, ...blocks83c],
}

