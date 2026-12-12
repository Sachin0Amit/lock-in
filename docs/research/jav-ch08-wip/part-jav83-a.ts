import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE PITFALLS TABLE: six traps on the left rail,     */
/* six fixes on the right — the bench this lesson returns to, every    */
/* row a door left open and the same door named and closed.            */
/* ------------------------------------------------------------------ */

function jav83PitfallsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 472" role="img" aria-label="The pitfalls table, drawn as a bench — six traps on the left rail, six fixes on the right. Row 1: find hands back null, check it or crash; the fix is the Optional door, absence visible in the type. Row 2: the 0-row roster returned as null, the empty answer dressed as an error; the fix is the empty list, 0 rows, the for-each rides clean. Row 3: == on two boxes, references compared, not values; the fix is equals for boxes, == stays with the primitives. Row 4: String += in a loop, the growing buffer re-copied each append; the fix is the StringBuilder, one buffer, appends, linear. Row 5: double for the rupee ledger, 0.1 + 0.2 = 0.30000000000000004; the fix is the integer ledger, paise or whole rupees. Row 6: varargs on the hot path, a hidden array on every call; the fix is plain overloadings, the array only past the fixed arities. Bottom law: every trap is a door left open — every fix is the door named and closed.">`)
  parts.push(`<defs><marker id="jav83aArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the pitfalls bench — six traps, six fixes</text>`)
  parts.push(`<text x="199" y="54" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#dc2626">THE TRAP</text>`)
  parts.push(`<text x="601" y="54" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#059669">THE FIX</text>`)
  const rows = [
    { trap: 'the null return', tsub: 'find hands back null — check it or crash', fix: 'the Optional door', fsub: 'absence visible in the type' },
    { trap: 'null for the 0-row roster', tsub: 'the empty answer dressed as an error', fix: 'the empty list', fsub: '0 rows — the for-each rides clean' },
    { trap: '== on two boxes', tsub: 'references compared, not values', fix: 'equals for boxes', fsub: '== stays with the primitives' },
    { trap: 'String += in a loop', tsub: 'the growing buffer re-copied each append', fix: 'the StringBuilder', fsub: 'one buffer — appends, linear' },
    { trap: 'double for the rupee ledger', tsub: '0.1 + 0.2 = 0.30000000000000004', fix: 'the integer ledger', fsub: 'paise or whole rupees' },
    { trap: 'varargs on the hot path', tsub: 'a hidden array on every call', fix: 'plain overloadings', fsub: 'the array only past the fixed arities' },
  ]
  for (let i = 0; i < rows.length; i++) {
    const y = 66 + i * 54
    parts.push(`<rect x="24" y="${y}" width="350" height="48" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
    parts.push(`<text x="199" y="${y + 21}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${rows[i].trap}</text>`)
    parts.push(`<text x="199" y="${y + 38}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${rows[i].tsub}</text>`)
    parts.push(`<line x1="378" y1="${y + 24}" x2="420" y2="${y + 24}" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83aArrow)"/>`)
    parts.push(`<rect x="426" y="${y}" width="350" height="48" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
    parts.push(`<text x="601" y="${y + 21}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${rows[i].fix}</text>`)
    parts.push(`<text x="601" y="${y + 38}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${rows[i].fsub}</text>`)
  }
  parts.push(`<rect x="24" y="400" width="752" height="58" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="424" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">every trap is a door left open — every fix is the door named and closed</text>`)
  parts.push(`<text x="400" y="446" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">recognise the trap · name the fix · the census this lesson keeps</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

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
