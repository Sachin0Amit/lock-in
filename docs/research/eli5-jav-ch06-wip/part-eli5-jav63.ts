import type { Block, Lesson } from '../../src/data/library/types'
export const blocks63a: Block[] = [
  {
    kind: 'heading',
    text: 'The null problem — what nothing costs at the trailhead',
  },
  {
    kind: 'para',
    text: 'Think of the Sahyadri Trek Club’s oldest paperwork. It is searching. Picture the club room in Pune. The 2026 ledger is open on the desk. Every season since 2016 the committee has asked the same little questions. Who is the first guide on the roster? Who from Delhi joined first? Who carries the maintenance tier? And every season, until this lesson, the answer came back through the same fragile door. Lesson 6.1 shelved the members in collections. Lesson 6.2 streamed them through pipelines. Both lessons kept arriving at one terminal in particular: **findFirst** — the door that searches. This lesson owns the question that door forces open. And it is not a small question. What exactly does a search hand back when it finds nothing at all?',
  },
  {
    kind: 'para',
    text: 'The old Java answer was a shrug. The method just said: return null. You met the null reference in chapter 3 — a reference that names no object. And you met its sting in lesson 3.3. Ask no-object for a field or a method, and the virtual machine throws the **NullPointerException** — the famous crash. The old finder’s contract read "a Member, or null when nobody matches". But that contract lived entirely in prose. The return type said Member. The type system enforced everything about members. It enforced nothing at all about absence. A search that returns null is a contract the type system cannot see. That one sentence is the whole problem. The rest of this lesson is its cure. Hold that sentence in your pocket. The whole lesson grows out of it.',
  },
  {
    kind: 'para',
    text: 'Price the fragility honestly before fixing it. Every caller of a null-returning finder must remember the check. Compare the answer against null before touching it. And the compiler enforces none of the remembering. Can you see the danger? Forgetting does not fail at the finder’s door, where the decision was made. The null flows onward. It slips into a variable. It slips into a collection from 6.1’s census. It lands in some innocent line three methods later. Then the NullPointerException strikes. It names the victim line, never the culprit. That displacement — the crash far from the cause — is the null problem’s real price. It is why experienced teams wrote defensive checks. Checks the finder’s own author could never guarantee anybody would run.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Null return',
        def: 'The old convention for "nothing found". A method whose return type is a reference type hands back null. Legal everywhere. Visible nowhere in the type. The contract lives only in documentation.',
      },
      {
        term: 'The forgotten check',
        def: 'The caller’s job: compare a returned reference against null before using it. The compiler neither reads nor enforces it. Forget it, and the 3.3 NullPointerException is waiting at a distance.',
      },
      {
        term: 'NullPointerException',
        def: 'The 3.3 crash. You get it by dereferencing the null reference — asking no-object for a field or a method. It reports the line that asked. It never reports the line that produced the null.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Before the box arrived, a method with nothing to return had exactly two doors. The ground texts price both honestly. Door one: throw an exception. Loud. Impossible to ignore. But exceptions are for exceptional conditions. "No guide on this roster" is a routine December answer, not a crisis. And the exception carries a stack trace as a passenger — an expensive passenger for an everyday reply. Door two: return null. Cheap and quiet. And quiet is the defect, as the last paragraph priced. Which door would you pick? What the club needed was a third door. An answer whose absence is carried in the type itself. Then the caller cannot forget to face it — even on the busiest week of the season.',
  },
  {
    kind: 'figure',
    caption: 'The absence carried — or not carried at all. Left, the null-return world. The old finder returns a Member reference or null. Every caller must remember the check. The forgotten check lets the null flow into an innocent later line. The NullPointerException strikes far from the cause. Right, the **Optional** world. The honest finder returns a box that is either **present**, holding the value, or **empty**, holding nothing. The caller cannot forget — the box must be opened before it can be used. Look left, then look right. Two worlds, one question.',
    svg: jav63AbsenceSvg(),
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The contract the compiler cannot read',
    text: 'A method’s return type is the one contract the compiler enforces. But look closely. "Returns a Member, or null when nobody matches" is two contracts wearing one type. The Member half is checked at every call site. The null half is checked nowhere. Documentation cannot save it — the compiler never reads comments. Naming conventions cannot save it either. Lesson 5.3 priced the lead- spellings that lied about intent. Until absence moves into the type itself, every caller’s check is a courtesy. And courtesies are forgotten precisely when the season is busiest and the roster is longest. A courtesy is a promise nobody signed.',
  },
  {
    kind: 'algorithm',
    title: 'The old finder — the null-return world',
    lines: [
      { code: 'static Member findGuideOrNull(List<Member> roster) {', note: 'the return type says Member — and nothing about absence' },
      { code: '  for (Member m : roster) {', note: 'the ch. 2 for-each — the iterator in disguise' },
      { code: "    if (m.tier() == 'G') {", note: 'the guide tier — one char letter' },
      { code: '      return m;', note: 'a real member — the honest case' },
      { code: '    }', note: undefined },
      { code: '  }', note: undefined },
      { code: '  return null;', note: 'the absence, smuggled inside the type' },
      { code: '}', note: undefined },
    ],
    note: 'The walk is the club’s honest loop. The tier test is honest work. The defect is the last return. null is a legal value of every reference type. So the signature carries zero information about whether this call can answer null. The contract lives in prose. And the compiler reads no prose.',
  },
  {
    kind: 'para',
    text: 'Notice how deep the defect runs. null belongs to every reference type. A Member variable can hold null. A String variable can hold null. A Trail variable can hold null too. So the type system has nothing special to say about a finder that uses null as its "nothing found" flag. The distinction between "a member" and "no member" is real to the club. To the compiler, it is invisible. The fix, when Java 8 brought it, was not to ban null from finders. It was to make absence a type of its own, with its own honest spellings. And that type is the box this lesson is named for.',
  },
  {
    kind: 'heading',
    text: 'The Optional verdict and the three factories',
  },
  {
    kind: 'para',
    text: 'The verdict, in one breath: an Optional is a container that either holds a value or is empty. Say it in the club’s plural. An Optional of Member either holds one Member reference, or it holds nothing. There is no third state. And the box never changes its mind, because the container is **immutable** — once made, it stays as it was made. A box with a value in it is said to be present, and the value is present in the box; a box with nothing in it is said to be empty. In five-year-old words: the Optional is a tiny tiffin box from the club kitchen. Hold one up. If it holds a snack, it is a present box. If it holds nothing, it is an empty box. You can see which is which. No guessing. No hidden nothing. The box never hides a nothing. That is its whole job. The ground texts describe the shape well: essentially an immutable container that can hold at most one element. And one boundary matters immediately. It is deliberately not a Collection. So it joins none of 6.1’s families — however much it resembles a one-seat ArrayList in spirit.',
  },
  {
    kind: 'para',
    text: 'The point is not the container’s cuteness. The point is that the caller cannot forget. Try to pull a Member out of an Optional of Member by accident. You cannot. The reference lives inside a box. Every door out of the box — the next sections price the full census — forces you to say what should happen when the box is empty. The null contract relied on every caller’s memory. The Optional contract relies on the caller’s choice, made openly, at a door with a name. The remembering moves from hundreds of call sites into one type the compiler checks. That is the whole trade. And that is why the verdict names honesty. The type system now carries the absence. Memory out, choice in. That is the trade in one line.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Optional',
        def: 'A container that either holds a single value or is empty. Immutable — it never changes its mind. At most one element. Deliberately not a Collection. As a return type, it announces that absence is a possible, honest outcome.',
      },
      {
        term: 'Present',
        def: 'The state of a box holding one value. The value is said to be present in the box. Every door out of the box can reach it.',
      },
      {
        term: 'Empty',
        def: 'The state of a box holding nothing. Deliberately. Visibly. On purpose. The empty box is the typed sentence "this search came back with nothing".',
      },
      {
        term: 'Factory',
        def: 'A static method that makes the box. Java offers exactly three — of, ofNullable and empty. Each has a different verdict on a null argument.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Three **factories** — three static methods that make boxes — and the census is short enough to carry cold. **Optional.of** takes a reference and wraps it in a present box. It also refuses null at the factory door, throwing the NullPointerException on the spot. The refusal is the factory doing its job. A present box must never hold nothing. of is the strict one. **Optional.ofNullable** is the honest one. It takes a possibly-null reference. A non-null answer is wrapped as present. And null? Quietly absorbed into the empty box. No exception. No caller-side check. No memory burden. **Optional.empty** takes no argument at all. It is the explicit absence — the box that holds nothing on purpose, made in one word. Three doors, three rules. The exams ask them apart — and so does the club.',
  },
  {
    kind: 'algorithm',
    title: 'The three factories — three ways to make a box',
    lines: [
      { code: 'Optional<Member> madeBox = Optional.of(asha);', note: 'present — the strict factory refuses null at its door' },
      { code: 'Optional<Member> deskBox = Optional.ofNullable(desk.lookup("Asha"));', note: 'the honest one — a desk miss arrives as the empty box' },
      { code: 'Optional<Member> nobodyBox = Optional.empty();', note: 'the explicit absence — no argument, no value, no doubt' },
    ],
    note: 'The desk is the club’s name-lookup service. Hand it a name. It answers a Member reference — or null, when the name is not on the 2026 roster. The old contract, exactly as it was. ofNullable is the door built for that boundary. Whatever the desk says, the caller receives an honest box and never a bare null.',
  },
  {
    kind: 'table',
    caption: 'The factory census. What each door takes, and what each does with a null argument. The exams ask this three-way split cold.',
    head: ['Factory', 'The call takes', 'A non-null reference becomes', 'A null reference becomes'],
    rows: [
      ['Optional.of', 'a reference', 'a present box holding it', 'a factory-door NullPointerException'],
      ['Optional.ofNullable', 'a possibly-null reference', 'a present box holding it', 'the empty box — the honest absorption'],
      ['Optional.empty', 'no argument', 'nothing — it never takes a value', 'nothing — it never takes a value'],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Factory recognition — the standing OCA/OCP split',
    text: 'The registers drill the three-way split until it is reflex. of plus null is the factory-door crash. The strict factory refuses. ofNullable plus null is the empty box. The honest absorption. empty takes no argument at all. So it can neither refuse nor absorb anything. The classic trap swaps the first two. The difference between them is exactly one null. Two more verdicts travel with the census. Never pass null to of on purpose — the crash is the factory policing its own contract. And never return null from an Optional-returning method. That smuggles the old problem back inside the new contract. It defeats the box’s whole purpose.',
  },
  {
    kind: 'para',
    text: 'Think of the sign-up desk. The volunteer types a name. What can the desk promise? How does the club choose between the factories? Ask what you can prove at the point of wrapping. Case one: the value was just found. The loop is holding a member that matched the tier test. You can prove it non-null. So Optional.of states that proof loudly. Case two: the value arrives from a boundary you do not control. A lookup. A file read. A map get. Now null is a live possibility. ofNullable is the honest door. It absorbs the possibility instead of throwing it back. Case three: absence is the finding itself. The search genuinely found nothing. Then the method returns Optional.empty directly, in one explicit word. Strict where you can prove. Honest where you cannot. Explicit when nothing is the answer.',
  },
  {
    kind: 'para',
    text: 'Now the finder itself can be rewritten honestly. Where the old door returned a Member or null, the new door returns an Optional of Member. The walk is the same. The tier test is the same. Only the returns change shape. A match comes back wrapped by the strict factory. The end of the loop comes back as the explicit absence. Every caller now faces a box. And the compiler guarantees the facing. Nothing else moves. That is the quiet of a good fix.',
  },
  {
    kind: 'algorithm',
    title: 'The honest finder — the Optional-returning door',
    lines: [
      { code: 'static Optional<Member> findGuide(List<Member> roster) {', note: 'the return type now carries the absence' },
      { code: '  for (Member m : roster) {', note: 'the same walk as the old door' },
      { code: "    if (m.tier() == 'G') {", note: 'the same tier test' },
      { code: '      return Optional.of(m);', note: 'present — the factory guards the way in' },
      { code: '    }', note: undefined },
      { code: '  }', note: undefined },
      { code: '  return Optional.empty();', note: 'the explicit absence — never null' },
      { code: '}', note: undefined },
    ],
    note: 'Two lines changed against the old finder — the signature and the two returns. Yet every caller in the club changes shape with it. The compiler now forces the question the old contract only hoped someone would ask. What should happen when the box comes back empty?',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Immutable now, thread-safe later — the ch. 7 doorstep',
    text: 'The box never changes its mind. Present stays present. Empty stays empty. No method mutates the container. That immutability is doing quiet work today. An honest box can be shared, cached and passed around without defensive copies. It will do louder work in chapter 7. There, the concurrency lesson prices visibility and safe publication. An object that cannot change after construction is the easiest thing in the world to share between threads. Remember the shape. The memory model will cash it. A box that cannot change is a box two people can share without arguing.',
  },
  {
    kind: 'para',
    text: 'The finder above walks the roster the 6.1 way, with the for-each loop. But lesson 6.2 already built the better walk. Its name is this lesson’s door. The streams chapter ended its pipelines in terminals. And the search-shaped terminal, findFirst, was built knowing this lesson was coming. It does not return a Member. It does not return null. It returns the box. The three searches that open the next section walk out of 6.2’s door. Each comes back carrying a different verdict in the same honest shape: present, present, and empty.',
  },
]

// ---------------------------------------------------------------------------
// seat 63 part part-jav63-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE FINDFIRST WALK: the roster in insertion order   */
/* with the first guide (Asha) and the first Delhi member (Divya)      */
/* marked, and the tier-Z search landing in the empty box.              */
/* ------------------------------------------------------------------ */

function jav63FindFirstSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 820 576" role="img" aria-label="The findFirst walks. The roster in insertion order: Asha, Pune, tier G, fee 2,400; Bala, Nashik, tier T, fee 1,800; Chetan, Pune, tier M, fee 2,000; Divya, Delhi, tier T, fee 1,800; Esha, Delhi, tier G, fee 2,400. Search 1 filters tier G and stops at Asha, the first of the two guides. Search 2 filters city Delhi, refuses Asha, Bala and Chetan, and stops at Divya — the fourth member is the first from Delhi. Search 3 filters tier Z, matches nobody, and hands back Optional.empty — not null, not an exception.">`)
  parts.push(`<defs><marker id="jav63bArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#334155"/></marker></defs>`)
  parts.push(`<text x="410" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the findFirst walks — three searches, three boxes</text>`)
  // the roster, insertion order
  const roster = [
    { name: 'Asha', l1: 'Pune', l2: 'G · fee 2,400' },
    { name: 'Bala', l1: 'Nashik', l2: 'T · fee 1,800' },
    { name: 'Chetan', l1: 'Pune', l2: 'M · fee 2,000' },
    { name: 'Divya', l1: 'Delhi', l2: 'T · fee 1,800' },
    { name: 'Esha', l1: 'Delhi', l2: 'G · fee 2,400' },
  ]
  for (let i = 0; i < roster.length; i++) {
    const x = 24 + i * 152
    const cx = x + 71
    parts.push(`<rect x="${x}" y="44" width="142" height="92" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx}" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${roster[i].name}</text>`)
    parts.push(`<text x="${cx}" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${roster[i].l1}</text>`)
    parts.push(`<text x="${cx}" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${roster[i].l2}</text>`)
  }
  // the search badges: 1 on Asha (first guide), 2 on Divya (first Delhi)
  parts.push(`<circle cx="152" cy="58" r="12" fill="#2563eb"/>`)
  parts.push(`<text x="152" y="62" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">1</text>`)
  parts.push(`<circle cx="608" cy="58" r="12" fill="#7c3aed"/>`)
  parts.push(`<text x="608" y="62" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">2</text>`)
  parts.push(`<text x="410" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">no member of the five carries tier Z — the third search matches nobody</text>`)
  // the three walk lanes
  const lanes = [
    {
      y: 170, dash: false,
      s1: 'search 1 — the guide tier', s2: 'the filter keeps tier G', s3: 'the terminal: findFirst',
      r1: 'the box: present', r2: 'holds Asha — the first guide', r3: 'Pune · G · fee 2,400',
      v1: 'the roster order holds —', v2: 'Asha walks out first; Esha', v3: 'waits behind, also a guide',
    },
    {
      y: 280, dash: false,
      s1: 'search 2 — home city Delhi', s2: 'the filter keeps Delhi', s3: 'the terminal: findFirst',
      r1: 'the box: present', r2: 'holds Divya — first from Delhi', r3: 'Pune · Nashik · Pune · Delhi',
      v1: 'the fourth is first —', v2: 'Asha, Bala and Chetan precede;', v3: 'none of the three is Delhi',
    },
    {
      y: 390, dash: true,
      s1: 'search 3 — the tier-Z hunt', s2: 'the filter keeps nobody', s3: 'the terminal: findFirst',
      r1: 'the box: empty', r2: 'Optional.empty — no match', r3: 'not null, not an exception',
      v1: 'the empty verdict —', v2: 'the count of matches is 0,', v3: 'and the box says so honestly',
    },
  ]
  for (const lane of lanes) {
    parts.push(`<rect x="24" y="${lane.y}" width="250" height="88" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
    parts.push(`<text x="149" y="${lane.y + 24}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">${lane.s1}</text>`)
    parts.push(`<text x="149" y="${lane.y + 44}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${lane.s2}</text>`)
    parts.push(`<text x="149" y="${lane.y + 64}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${lane.s3}</text>`)
    parts.push(`<line x1="274" y1="${lane.y + 44}" x2="318" y2="${lane.y + 44}" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63bArrow)"/>`)
    const rStroke = lane.dash ? '#94a3b8' : '#059669'
    const rDash = lane.dash ? ' stroke-dasharray="6 4"' : ''
    parts.push(`<rect x="322" y="${lane.y}" width="250" height="88" rx="8" fill="#e2e8f0" stroke="${rStroke}" stroke-width="2.0"${rDash}/>`)
    const rTitle = lane.dash ? '#64748b' : '#059669'
    parts.push(`<text x="447" y="${lane.y + 24}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="${rTitle}">${lane.r1}</text>`)
    parts.push(`<text x="447" y="${lane.y + 44}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${lane.r2}</text>`)
    parts.push(`<text x="447" y="${lane.y + 64}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${lane.r3}</text>`)
    parts.push(`<text x="698" y="${lane.y + 30}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">${lane.v1}</text>`)
    parts.push(`<text x="698" y="${lane.y + 50}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${lane.v2}</text>`)
    parts.push(`<text x="698" y="${lane.y + 70}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${lane.v3}</text>`)
  }
  // the law strip
  parts.push(`<rect x="24" y="496" width="772" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="410" y="518" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">findFirst never hands back a bare reference — it hands back a box</text>`)
  parts.push(`<text x="410" y="540" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">a present box for the first match, the empty box when nothing matches</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks63b: Block[] = [
  {
    kind: 'heading',
    text: 'The findFirst walks — three searches, three boxes',
  },
  {
    kind: 'para',
    text: 'Which shelf does a search belong on? Think, then read on. Lesson 6.2’s census sorted the terminals into two shelves. Shelf one: the terminals that always have an answer. count answered 5 on the whole roster. Shelf two: the terminals that can come back empty-handed. The search-shaped terminal is findFirst. It lives on the second shelf by design. It returns an Optional of whatever the stream carries. The laziness verdict still governs underneath. The pipeline is a recipe, not a computation. Nothing runs until the terminal. And findFirst is the switch that runs the recipe only as far as the first match. Then it stops. So the club’s searches now have an honest ending. Not a bare reference. Not a null. A box whose state is the answer’s honesty.',
  },
  {
    kind: 'algorithm',
    title: 'The first-guide search — 6.2’s door, 6.3’s box',
    lines: [
      { code: 'Optional<Member> firstGuide =', note: 'the terminal’s answer is a box, not a bare reference' },
      { code: '    roster.stream()', note: 'the ArrayList of 5 becomes the source' },
      { code: "        .filter(m -> m.tier() == 'G')", note: 'keeps the two guides — Asha and Esha' },
      { code: '        .findFirst();', note: 'the search terminal — stops at the first match' },
    ],
    note: 'The box comes back present, holding Asha — 34, Pune, tier G, fee 2,400. And it is the roster order, not luck, that decides which guide walks out first. Esha, the other guide with the same 2,400-rupee year, is never even visited. The walk stops at the first match the encounter order offers.',
  },
  {
    kind: 'para',
    text: 'Walk the first search slowly. Every later walk repeats its shape. The roster is an ArrayList, and 6.1’s List law holds. Insertion order survives every walk: Asha, Bala, Chetan, Divya, Esha, forever. The filter keeps the two members whose tier letter is G. That is the same guides filter 6.2 priced at 2 of 5, with fees 4,800. The terminal walks that filtered stream in **encounter order** — the order the stream meets its elements — and stops at the first one: Asha. The box comes back present, holding the guide Asha. Her fee 2,400 and her city Pune ride inside. The honest sentence reads: the first tier-G guide is Asha, because the roster order says so. Count on your fingers if it helps. The club does.',
  },
  {
    kind: 'para',
    text: 'The second search looks for the first member from Delhi. Its walk is longer — and that is the lesson inside it. Watch the encounter order offer one member at a time. Asha: Pune — refused. Bala: Nashik — refused. Chetan: Pune — refused. Then Divya: Delhi — matched. The walk stops. The box comes back present, holding Divya, 25, Delhi, tier T, fee 1,800. The fourth member is the first from Delhi. Esha is also from Delhi — and she never gets a turn. findFirst answers "first in the encounter order", never "the only one". A reader who forgets that will write code assuming Divya is the club’s only Delhi member. The box never claimed it. Neither should the caller. Try it yourself before the code runs. Predict, then check.',
  },
  {
    kind: 'para',
    text: 'The third search hunts a tier-Z member. That is a tier the club invented for the search, because no member of 2026 carries it. The filter keeps nobody. The count of the same filtered stream is 0. And findFirst, faced with an empty filtered stream, does the honest thing. It returns Optional.empty. Not null — the terminal never returns the null reference. Not an exception — nothing failed. The search worked perfectly and found nothing. That is a normal, expected, typed outcome. This is the empty pipeline verdict. It is worth saying twice, because the old world offered only two shapes here: null or crash. The empty box is a third shape. A value of a type. A box the caller can hold, pass along, and question. And findFirst is not alone. The max and average terminals return boxes too. That is why 6.2’s honest mean 2,080 lived inside an **OptionalDouble** — the double world’s own box — all along, waiting for this lesson to name it. Say it once more, slowly: the search found nothing, and nothing is an answer.',
  },
  {
    kind: 'figure',
    caption: 'The findFirst walks. The roster holds its insertion order — Asha, Bala, Chetan, Divya, Esha. Search 1 (tier G) stops at Asha, the first of the two guides, fee 2,400. Search 2 (city Delhi) refuses Asha, Bala and Chetan — Pune, Nashik, Pune — and stops at Divya. The fourth is first. Search 3 (tier Z) matches nobody, and the terminal hands back Optional.empty — not null, not an exception.',
    svg: jav63FindFirstSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Send three searches through findFirst — predict the box each brings back',
    steps: [
      'Take the roster in the order the ArrayList keeps — Asha, Bala, Chetan, Divya, Esha — and send the first search through 6.2’s door: the stream filtered on the guide tier, ended in findFirst. The filter keeps two of the five, Asha and Esha. The walk meets Asha first. So the box comes back present, holding Asha: 34, Pune, tier G, fee 2,400.',
      'So, predict before running anything. The box is present. Its single value is the guide Asha. Her 2,400-rupee year and her Pune membership ride inside the box. Esha — the other guide, with the other 2,400-rupee year — is never visited. findFirst stops at the first match the encounter order offers.',
      'Now, send the Delhi search through. The filter keeps members from Delhi. The walk refuses three in a row — Asha from Pune, Bala from Nashik, Chetan from Pune. Then it meets Divya, the fourth member, from Delhi. The box comes back present, holding Divya: 25, Delhi, tier T, fee 1,800. The fourth is first. And Esha’s Delhi membership never gets its turn.',
      'Check the remaining two hunts. The tier-M search refuses Asha and Bala, then meets Chetan, 41, Pune, tier M, fee 2,000 — a present box holding the first maintenance-tier member. The tier-Z search meets nobody at all. The filter keeps nothing. The count of the same filtered stream is 0. And findFirst hands back the empty box.',
      'Hence the three verdicts, all in one shape: present holding Asha, present holding Divya, and empty. No null anywhere. No exception anywhere. And every caller of every one of the searches faces the same honest question. Which door out of the box?',
    ],
    answer: 'The guide search returns a present box holding Asha (Pune, fee 2,400). The Delhi search returns a present box holding Divya (Delhi, fee 1,800) — the fourth member is the first from Delhi. The tier-M hunt holds Chetan (Pune, fee 2,000). And the tier-Z hunt returns Optional.empty — the empty verdict, not null and not an exception.',
  },
  {
    kind: 'table',
    caption: 'The four walks of the season. The filter, the walk in roster order, and the box each returns. Every box is predictable before the program runs.',
    head: ['Search', 'The filter keeps', 'The walk, in roster order', 'The box comes back'],
    rows: [
      ['the first guide', 'tier G — Asha and Esha', 'Asha matches; the walk stops', 'present — holds Asha (Pune, fee 2,400)'],
      ['the first Delhi member', 'city Delhi — Divya and Esha', 'Asha Pune, Bala Nashik, Chetan Pune refused; Divya matches', 'present — holds Divya (Delhi, fee 1,800)'],
      ['the first tier-M member', 'tier M — Chetan alone', 'Asha and Bala refused; Chetan matches', 'present — holds Chetan (Pune, fee 2,000)'],
      ['the first tier-Z member', 'nobody — no member carries tier Z', 'five refusals, no match anywhere', 'empty — Optional.empty, not null'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The early stop — laziness priced on the guide search',
    text: 'The laziness census of 6.2 said intermediates do nothing until the terminal runs. findFirst sharpens that verdict at the far end. Once the walk meets Asha, the terminal stops pulling. Esha is never offered to the filter. Never tested. Never visited. On a five-member roster the saving is nothing. On the club’s full ten-season archive, it is the difference between reading one ledger page and reading the whole cabinet. Remember this shape. A short-circuiting terminal asks the source for exactly as many elements as it needs. And the encounter order decides which ones.',
  },
  {
    kind: 'para',
    text: 'Why did the stream library choose boxes for these terminals at all? Because the alternatives were the two old doors. And 6.2’s terminals would have had to pick one. count always answers. An empty stream has a count: 0. So count returns a long. sum always answers on numbers. 0 for an empty numeric stream. So sum returns a number. But findFirst on an empty stream has no honest member to return. max has no honest maximum. average has no honest mean of nothing. Those terminals return boxes. So the empty case is typed, carried, and impossible to mistake for an answer. The design split is itself a lesson. Box exactly where absence is possible. Plain value exactly where it is not. That is the rule, and the library never breaks it.',
  },
  {
    kind: 'heading',
    text: 'The consumption census — the doors out of the box',
  },
  {
    kind: 'para',
    text: 'A box in hand is a question. The answer is a census. Java’s Optional offers a small, stable set of doors. And the club prices them the way it prices everything. What does each door do with a present box? What does the same door do with an empty one? The asking doors are **isPresent** and **isEmpty** — boolean doors that answer true or false. isEmpty is the newer spelling; it arrived with Java 11. The consumer door is **ifPresent** — a lambda that rides the presence; the empty box skips it. The fallback doors are **orElse** and **orElseGet** — doors that hand a ready answer back when the box is empty. The exception door is **orElseThrow** — the door that refuses the empty box with a chosen exception. And the riding doors — **map** and **flatMap** — carry the value through a transform without ever leaving the box world. The next lesson section walks each door on the pinned walks. The figure overleaf draws the whole board at once. Every door gets its own walk below. Take them one at a time.',
  },
  {
    kind: 'algorithm',
    title: 'The asking doors and the consumer door',
    lines: [
      { code: 'Optional<Member> m = findGuide(roster);', note: 'a box in hand — the census question begins' },
      { code: 'if (m.isPresent()) {', note: 'the asking door — true when the box holds a value' },
      { code: '  board.assign(m.get());', note: 'the unwrap — legal only after the ask' },
      { code: '}', note: undefined },
      { code: 'if (m.isEmpty()) {', note: 'the Java 11 asking door — the same fact from below' },
      { code: '  board.callStandby();', note: 'the empty branch, spelled honestly' },
      { code: '}', note: undefined },
      { code: 'm.ifPresent(g -> board.assign(g));', note: 'the consumer door — no ask, no unwrap, no leak' },
    ],
    note: 'The third spelling is the craft answer. ifPresent takes 4.2’s **Consumer** — a lambda handed the value, returning nothing. It runs when the box is present. It is skipped silently when the box is empty. The null check has vanished. Why? There is no null to check. The box itself carries the branch.',
  },
  {
    kind: 'para',
    text: 'Price the asking doors honestly. They are the ones every beginner reaches for first. isPresent answers true when the box holds a value. isEmpty answers true when it holds nothing. The two spellings partition the states. Java 11 brought the second, so the empty case could be asked about directly, not as a negation. They work. But the ground texts add a counsel, and the club adopts it. The asking doors are a safety valve, not a residence. Many isPresent-and-get pairs are better written as ifPresent, orElse, orElseThrow — the specialized doors. The specialized door names the intent. It shortens the code. It cannot forget the empty branch. When you find yourself writing the third isPresent in one method, stop. Ask which door you were actually trying to open. A question is cheap. A home is not.',
  },
  {
    kind: 'para',
    text: 'The fallback doors deserve the census’s closest look. They differ by one letter — and by a whole price. orElse takes a value. A ready fallback, built before the call runs. orElseGet takes 4.2’s **Supplier** — a recipe with no arguments that produces a value when asked. And it is asked only when the box is empty. Both doors hand back the box’s value when the box is present. Both hand back a fallback when it is empty. The difference is when the fallback gets built. One letter. One price tag. Do not mix them up. On the club’s two pinned walks — Chetan found, tier-Z not found — the difference becomes a ledger. And the next section prices it to the rupee.',
  },
  {
    kind: 'algorithm',
    title: 'The fallback doors — the one-letter, whole-price split',
    lines: [
      { code: 'Member leadA = m.orElse(standbyMember);', note: 'a ready value — built before the call, every call' },
      { code: 'Member leadB = m.orElseGet(() -> desk.standby());', note: 'a supplier — run only when the box is empty' },
    ],
    note: 'Both lines hand back Chetan when the tier-M box is present. Both hand back the standby when the tier-Z box is empty. The difference is not the answer. It is the building of it. The illustration that opens the next section runs the full four-case ledger on exactly these two doors.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'findFirst',
        def: 'The search-shaped terminal of 6.2. It ends a pipeline with a box. Present: the first match in encounter order. Empty: the filter matched nobody.',
      },
      {
        term: 'Encounter order',
        def: 'The order a stream walks its source. The roster’s ArrayList keeps insertion order — Asha, Bala, Chetan, Divya, Esha. So the first match is the first in roster order.',
      },
      {
        term: 'ifPresent',
        def: 'The consumer door. It hands the box’s value to a lambda when present. It skips the lambda entirely when the box is empty. The null check, rewritten as a branch the box carries.',
      },
      {
        term: 'orElse',
        def: 'The fallback door that takes a value. The caller’s ready answer for the empty case, built before the call, whatever the box’s state — the eager price.',
      },
      {
        term: 'orElseGet',
        def: 'The fallback door that takes 4.2’s Supplier — a deferred recipe the box runs only when it is empty. Same answers as orElse. Different price for the present box.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Two doors of the census remain. Both belong to the next section. The exception door, orElseThrow, reopens 5.1’s exception classes in a new role. Not the crash of a forgotten check — a chosen refusal the caller names in advance. And the riding doors, map and flatMap, answer a question the club has not yet dared ask. What happens when a search’s answer must itself go through another search? The board overleaf draws all the doors on one panel. Then the lesson walks them in earnest. Two doors left. Ready?',
  },
]

// ---------------------------------------------------------------------------
// seat 63 part part-jav63-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE CONSUMPTION BOARD: the two states of the box   */
/* (present holding Chetan, empty from the tier-Z walk) and the      */
/* doors out — ask, consume, fall back, throw, ride.                    */
/* ------------------------------------------------------------------ */

function jav63BoardSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 820 552" role="img" aria-label="The consumption board. Left, the two states of the box: present — the tier-M search holds Chetan, the first tier-M member — and empty — the tier-Z search holds nothing. Right, the doors out of the box: the asking doors isPresent and isEmpty; the consumer door ifPresent; the fallback doors orElse and orElseGet; the exception door orElseThrow; and the riding doors map and flatMap. Every door respects the emptiness; none hands back a bare reference unprompted.">`)
  parts.push(`<defs><marker id="jav63cArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#334155"/></marker></defs>`)
  parts.push(`<text x="410" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the consumption board — the doors out of the box</text>`)
  // left — the two states
  parts.push(`<rect x="24" y="60" width="226" height="110" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="2.0"/>`)
  parts.push(`<text x="137" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">present</text>`)
  parts.push(`<text x="137" y="108" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">holds the value —</text>`)
  parts.push(`<text x="137" y="130" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the tier-M search</text>`)
  parts.push(`<text x="137" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">hands back Chetan</text>`)
  parts.push(`<rect x="24" y="190" width="226" height="110" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2.0" stroke-dasharray="6 4"/>`)
  parts.push(`<text x="137" y="214" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#64748b">empty</text>`)
  parts.push(`<text x="137" y="238" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">holds nothing —</text>`)
  parts.push(`<text x="137" y="260" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the tier-Z search</text>`)
  parts.push(`<text x="137" y="282" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">hands back the empty box</text>`)
  parts.push(`<text x="137" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the caller chooses a door —</text>`)
  parts.push(`<text x="137" y="350" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the emptiness is respected</text>`)
  // the board of doors
  parts.push(`<rect x="300" y="44" width="496" height="412" rx="10" fill="none" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="548" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the doors out of the box — the consumption census</text>`)
  const doors = [
    { y: 84, stroke: '#2563eb', title: 'isPresent · isEmpty', detail: 'the asking doors — boolean answers; isEmpty arrived with Java 11' },
    { y: 158, stroke: '#059669', title: 'ifPresent', detail: 'the consumer door — the lambda rides the presence; empty skips it' },
    { y: 232, stroke: '#d97706', title: 'orElse · orElseGet', detail: 'the fallback doors — a ready value, or a supplier run when empty' },
    { y: 306, stroke: '#dc2626', title: 'orElseThrow', detail: 'the exception door — your own exception, thrown only when empty' },
    { y: 380, stroke: '#7c3aed', title: 'map · flatMap', detail: 'the riding doors — a transform rides the presence; flatMap flattens' },
  ]
  for (const d of doors) {
    parts.push(`<rect x="324" y="${d.y}" width="448" height="62" rx="8" fill="#e2e8f0" stroke="${d.stroke}" stroke-width="1.5"/>`)
    parts.push(`<text x="344" y="${d.y + 24}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="${d.stroke}">${d.title}</text>`)
    parts.push(`<text x="344" y="${d.y + 46}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${d.detail}</text>`)
  }
  parts.push(`<line x1="254" y1="115" x2="296" y2="115" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63cArrow)"/>`)
  parts.push(`<line x1="254" y1="245" x2="296" y2="245" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63cArrow)"/>`)
  // the law strip
  parts.push(`<rect x="24" y="472" width="772" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="410" y="494" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">ask, ride, fall back, or throw — every door out of the box respects the emptiness</text>`)
  parts.push(`<text x="410" y="516" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">no door hands back a bare reference unless the caller chose that door</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE OR-ELSE FALLBACK LADDER: the tier-M walk      */
/* (present Chetan, fallback built anyway) versus the tier-Z walk     */
/* (empty, the fallback handed back).                                   */
/* ------------------------------------------------------------------ */

function jav63OrElseLadderSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 820 452" role="img" aria-label="The orElse fallback ladder. Top lane, the tier-M search: the box comes back present, holding Chetan, yet the orElse fallback plate was built anyway — the eager price, paid on every call — and Chetan is handed back. Bottom lane, the tier-Z search: the box comes back empty, and the fallback is exactly what the door is for — the caller receives the fallback value, never null. The law strip: orElse pays for its fallback on every call, present or empty; orElseGet builds it only when the box is empty.">`)
  parts.push(`<defs><marker id="jav63dArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#334155"/></marker></defs>`)
  parts.push(`<text x="410" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the orElse fallback ladder — two walks, one door, two prices</text>`)
  // lane 1 — tier M, present
  parts.push(`<text x="410" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">the eager price — the fallback plate is built even though the box is full</text>`)
  parts.push(`<rect x="24" y="84" width="180" height="84" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="114" y="108" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">the search: tier M</text>`)
  parts.push(`<text x="114" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">filter + findFirst</text>`)
  parts.push(`<text x="114" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the walk meets Chetan</text>`)
  parts.push(`<line x1="204" y1="126" x2="228" y2="126" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63dArrow)"/>`)
  parts.push(`<rect x="232" y="84" width="170" height="84" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="2.0"/>`)
  parts.push(`<text x="317" y="108" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">the box: present</text>`)
  parts.push(`<text x="317" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">holds Chetan —</text>`)
  parts.push(`<text x="317" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">M · fee 2,000</text>`)
  parts.push(`<line x1="402" y1="126" x2="426" y2="126" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63dArrow)"/>`)
  parts.push(`<rect x="430" y="84" width="180" height="84" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="520" y="108" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">orElse</text>`)
  parts.push(`<text x="520" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the fallback door —</text>`)
  parts.push(`<text x="520" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a value, built already</text>`)
  parts.push(`<line x1="610" y1="126" x2="634" y2="126" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63dArrow)"/>`)
  parts.push(`<rect x="638" y="84" width="158" height="84" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="2.0"/>`)
  parts.push(`<text x="717" y="108" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">hands back Chetan</text>`)
  parts.push(`<text x="717" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the fallback unused,</text>`)
  parts.push(`<text x="717" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">but built anyway</text>`)
  // lane 2 — tier Z, empty
  parts.push(`<text x="410" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">the empty walk — the fallback is exactly what the door is for</text>`)
  parts.push(`<rect x="24" y="252" width="180" height="84" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="114" y="276" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">the search: tier Z</text>`)
  parts.push(`<text x="114" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">filter + findFirst</text>`)
  parts.push(`<text x="114" y="316" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the walk meets nobody</text>`)
  parts.push(`<line x1="204" y1="294" x2="228" y2="294" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63dArrow)"/>`)
  parts.push(`<rect x="232" y="252" width="170" height="84" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2.0" stroke-dasharray="6 4"/>`)
  parts.push(`<text x="317" y="276" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">the box: empty</text>`)
  parts.push(`<text x="317" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Optional.empty —</text>`)
  parts.push(`<text x="317" y="316" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">nothing matched</text>`)
  parts.push(`<line x1="402" y1="294" x2="426" y2="294" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63dArrow)"/>`)
  parts.push(`<rect x="430" y="252" width="180" height="84" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="520" y="276" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">orElse</text>`)
  parts.push(`<text x="520" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the fallback door —</text>`)
  parts.push(`<text x="520" y="316" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the plate is needed now</text>`)
  parts.push(`<line x1="610" y1="294" x2="634" y2="294" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63dArrow)"/>`)
  parts.push(`<rect x="638" y="252" width="158" height="84" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="2.0"/>`)
  parts.push(`<text x="717" y="276" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">hands back</text>`)
  parts.push(`<text x="717" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the fallback value —</text>`)
  parts.push(`<text x="717" y="316" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">never null</text>`)
  // the law strip
  parts.push(`<rect x="24" y="372" width="772" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="410" y="394" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">orElse pays for its fallback on every call — present box or empty</text>`)
  parts.push(`<text x="410" y="416" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">orElseGet builds it only when the box is empty — the supplier is 4.2’s deferred door</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE FLATMAP COLLAPSE: map nests a box-returning   */
/* transform; flatMap collapses one level; the empty desk rides       */
/* through unchanged.                                                  */
/* ------------------------------------------------------------------ */

function jav63FlatMapCollapseSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 820 532" role="img" aria-label="The flatMap collapse. Top row, with map: the guide search box holds Asha; the trail desk answers with a box of its own; and map wraps that box in another — a box holding a box, the nest. Middle row, with flatMap: the same search, the same desk, but the box the desk returns becomes the box you hold — one level, collapsed. Bottom row, the empty desk: the desk answers empty, and the collapse carries the absence through — the caller holds one empty box, not a present box holding an empty one.">`)
  parts.push(`<defs><marker id="jav63eArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#334155"/></marker></defs>`)
  parts.push(`<text x="410" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the flatMap collapse — the nested box flattened one level</text>`)
  // row 1 — the nest with map
  parts.push(`<text x="410" y="54" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">with map — the transform returns a box, and map wraps that box in another</text>`)
  parts.push(`<rect x="24" y="66" width="200" height="96" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="124" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">the search box</text>`)
  parts.push(`<text x="124" y="110" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">present — holds Asha</text>`)
  parts.push(`<text x="124" y="130" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the first guide</text>`)
  parts.push(`<line x1="224" y1="114" x2="276" y2="114" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63eArrow)"/>`)
  parts.push(`<rect x="280" y="66" width="200" height="96" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="380" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">the trail desk’s box</text>`)
  parts.push(`<text x="380" y="110" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">present — holds</text>`)
  parts.push(`<text x="380" y="130" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the assigned trail</text>`)
  parts.push(`<line x1="480" y1="114" x2="532" y2="114" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63eArrow)"/>`)
  parts.push(`<rect x="536" y="62" width="260" height="108" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="2.0"/>`)
  parts.push(`<text x="666" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">the nest — a box holding a box</text>`)
  parts.push(`<rect x="560" y="94" width="212" height="60" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="666" y="118" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the inner box —</text>`)
  parts.push(`<text x="666" y="138" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">holds the assigned trail</text>`)
  // row 2 — the collapse with flatMap
  parts.push(`<text x="410" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">with flatMap — the box the desk returns becomes the box you hold</text>`)
  parts.push(`<rect x="24" y="202" width="200" height="96" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="124" y="224" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">the search box</text>`)
  parts.push(`<text x="124" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">present — holds Asha</text>`)
  parts.push(`<text x="124" y="266" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the first guide</text>`)
  parts.push(`<line x1="224" y1="250" x2="276" y2="250" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63eArrow)"/>`)
  parts.push(`<rect x="280" y="202" width="200" height="96" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="380" y="224" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">the trail desk’s box</text>`)
  parts.push(`<text x="380" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">present — holds</text>`)
  parts.push(`<text x="380" y="266" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the assigned trail</text>`)
  parts.push(`<line x1="480" y1="250" x2="532" y2="250" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63eArrow)"/>`)
  parts.push(`<rect x="536" y="202" width="260" height="96" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="2.0"/>`)
  parts.push(`<text x="666" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">one box</text>`)
  parts.push(`<text x="666" y="250" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">holds the assigned trail</text>`)
  parts.push(`<text x="666" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the nest flattened away</text>`)
  // row 3 — the empty desk
  parts.push(`<text x="410" y="328" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">the empty desk — the absence rides the collapse unchanged</text>`)
  parts.push(`<rect x="24" y="338" width="200" height="96" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="124" y="360" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">the search box</text>`)
  parts.push(`<text x="124" y="382" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">present — holds Chetan</text>`)
  parts.push(`<text x="124" y="402" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the first tier-M</text>`)
  parts.push(`<line x1="224" y1="386" x2="276" y2="386" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63eArrow)"/>`)
  parts.push(`<rect x="280" y="338" width="200" height="96" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2.0" stroke-dasharray="6 4"/>`)
  parts.push(`<text x="380" y="360" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">the trail desk’s box</text>`)
  parts.push(`<text x="380" y="382" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">empty — no assignment</text>`)
  parts.push(`<text x="380" y="402" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the desk found nothing</text>`)
  parts.push(`<line x1="480" y1="386" x2="532" y2="386" stroke="#334155" stroke-width="1.5" marker-end="url(#jav63eArrow)"/>`)
  parts.push(`<rect x="536" y="338" width="260" height="96" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2.0" stroke-dasharray="6 4"/>`)
  parts.push(`<text x="666" y="364" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">one empty box</text>`)
  parts.push(`<text x="666" y="386" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the desk’s absence rides</text>`)
  parts.push(`<text x="666" y="406" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">through, still empty</text>`)
  // the law strip
  parts.push(`<rect x="24" y="452" width="772" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="410" y="474" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">map wraps whatever the transform returns — a box-returning transform nests</text>`)
  parts.push(`<text x="410" y="496" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">flatMap collapses one level — the desk’s box becomes the box you hold</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks63c: Block[] = [
  {
    kind: 'figure',
    caption: 'The consumption board. Left, the two states of the box — present (the tier-M search holds Chetan) and empty (the tier-Z search holds nothing). Right, the doors out: the asking doors isPresent and isEmpty; the consumer door ifPresent; the fallback doors orElse and orElseGet; the exception door orElseThrow; and the riding doors map and flatMap. Every door respects the emptiness. None hands back a bare reference unprompted.',
    svg: jav63BoardSvg(),
  },
  {
    kind: 'para',
    text: 'The exception door deserves its own walk. It is where 5.1’s exception classes come back in a new role. orElseThrow says: the empty box is not acceptable here. When it happens, refuse — with an exception I name. The door takes a supplier — an exception factory, in the ground’s exact phrase. So the exception object is built only at the moment it is thrown, never on every call. That is the same deferral orElseGet uses for values, spent here on failures. Write it on the guide search, and an empty roster refuses with the club’s own IllegalStateException. Call the door with no argument at all, and it throws the NoSuchElementException. That is the same exception a blind unwrap throws. And that kinship is the warning at the heart of the honesty close below. A refusal you chose is not a crash. That difference matters.',
  },
  {
    kind: 'algorithm',
    title: 'The exception door — 5.1’s classes reborn',
    lines: [
      { code: 'Member lead = m.orElseThrow(', note: 'the exception door — the empty box refuses here' },
      { code: '    () -> new IllegalStateException("no guide on the roster"));', note: 'an exception factory — built only when thrown' },
    ],
    note: 'The supplier form is the craft. An actual exception passed as a value would be constructed on every call — stack trace and all — and discarded whenever the box was present. The eager price, paid on a failure. The factory defers the cost to the only call that needs it.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Price the orElse and orElseGet split on the tier-Z walk',
    steps: [
      'Take the tier-M search first. The roster order refuses Asha and Bala, then meets Chetan — the maintenance-tier member with the 2,000-rupee year. So the box arrives present, holding Chetan. Any fallback door is about to be tested against a full box.',
      'So, price orElse against it. The fallback is an argument — a roster report built plate by plate, or any value whatsoever. And Java evaluates arguments before the call runs. The report is built in full. The door looks inside the box. It finds Chetan. It hands back Chetan. And the report is discarded. That is the eager price: paid on every call, needed or not.',
      'Now, price orElseGet on the same full box. The fallback here is not a value but a supplier — 4.2’s deferred recipe, the same shape orElseThrow uses for its exception. The door looks inside the box. It finds Chetan. It never runs the recipe. The report is not built. And the caller still receives Chetan.',
      'Check the tier-Z walk. Nobody matches. The box is empty. Both doors need the fallback. orElse hands back the report it already built on the way in. orElseGet runs its supplier now, and hands back the freshly built report. Either way the caller receives a value. Never null. Never the old contract’s silent nothing.',
      'Hence the four-case ledger. Of the four combinations, the only one that saves work is orElseGet on a present box. And that is exactly the case a cheap fallback makes irrelevant — and an expensive fallback makes the whole point of the door.',
    ],
    answer: 'With the box holding Chetan, orElse builds the fallback anyway, and hands back Chetan. orElseGet skips the build. With the empty tier-Z box, both build, and both hand the fallback back. A cheap fallback reads fine on orElse. An expensive one belongs behind the supplier.',
  },
  {
    kind: 'para',
    text: 'The riding doors finish the census. They answer a question the club has been circling. What happens when the answer to one search must go through another? The map door lets a transform ride the presence. An Optional of Member, mapped on the city, becomes an Optional of String. The present box holding Asha becomes a present box holding Pune. And the transform never runs on an empty box. The empty box rides through as the empty box. Nothing nests — because a city is a plain value. The nest arrives the moment the transform itself returns a box. Follow the box with your eyes. It never leaves the box world.',
  },
  {
    kind: 'para',
    text: 'Say the guide search hands back its box. The next question is the guide’s assigned trail. You ask a trail desk — and the desk answers with a box of its own, because a trail can be unassigned. With map, the desk’s answer box gets wrapped in another box. The caller holds an Optional holding an Optional holding the trail. A nest that compiles — and reads miserably. flatMap is the door built for exactly this. The transform returns a box. And flatMap collapses one level: the box the desk returns becomes the box you hold. The empty desk is where the door proves its honesty. A desk box that is empty collapses into one empty box. So the absence rides through, instead of hiding inside a present wrapper. One box is enough. Two boxes is a riddle.',
  },
  {
    kind: 'algorithm',
    title: 'The riding doors — map rides the presence, flatMap collapses the nest',
    lines: [
      { code: 'Optional<String> guideCity = findGuide(roster)', note: 'the guide search — a box of Member' },
      { code: '    .map(g -> g.city());', note: 'a plain-value transform — a box of String, holding Pune' },
      { code: 'Optional<String> guideTrail = findGuide(roster)', note: 'the same search again' },
      { code: '    .flatMap(g -> trailDesk.assignedTrail(g));', note: 'the desk returns its own box — flatMap collapses it' },
    ],
    note: 'The first chain never nests. A city is a plain String, so map wraps it in one box. The second chain would nest under map — the desk’s box inside the search’s box. So it rides flatMap instead. And the box the desk returns becomes the box the caller holds.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The two one-letter distinctions the registers ask cold',
    text: 'orElse versus orElseGet is the first. Same answers, different build time. The value is eager; the supplier is deferred. And the exam loves a code fragment where an expensive fallback gets built behind a present box. map versus flatMap is the second. A transform returning a plain value rides map. A transform returning a box rides flatMap. Swap them, and the code either nests (map on a box-returning transform) or fails to compile (flatMap handed a plain value). Both distinctions are standing multiple-choice material. And both are priced in this lesson’s exercises.',
  },
  {
    kind: 'heading',
    text: 'The honesty close — judiciously',
  },
  {
    kind: 'para',
    text: 'Every door priced so far has been an honest use. So the close prices the dishonest ones — the anti-pattern census, three doors never to open. First, the **blind unwrap** — calling get on a box nobody has asked about. On a present box it quietly hands back the value. That is why the habit forms. On an empty box it throws the NoSuchElementException — a crash the caller chose at nobody’s desk. The blind unwrap is the null problem reborn under a new name. The check is forgotten again. Now it just has a longer exception name to show for it. Second, never a field. An Optional field inside a class stores a box where a reference belongs. Third, never a parameter. A method taking an Optional parameter forces every caller to wrap before calling. And the parameter list is not where absence lives. The census is short. Learn it like a song.',
  },
  {
    kind: 'table',
    caption: 'The anti-pattern census. The three doors never to open, the trap each sets, and the honest form each hides.',
    head: ['The door never to open', 'The trap', 'The honest form'],
    rows: [
      ['the blind unwrap', 'get on a box nobody asked about — the NoSuchElementException on the empty box, the null problem reborn', 'ask first, or better, use a door that answers the emptiness — orElse, orElseThrow, ifPresent'],
      ['a field of Optional', 'the box is a return type, not storage — a field wrapped in a box pays for the wrapper on every read', 'keep the plain field; let a getter return a box when absence is a real outcome'],
      ['a parameter of Optional', 'every caller is forced to wrap before calling — the parameter list is not where absence lives', 'take the plain reference; wrap on the way out, at the return, where the box belongs'],
    ],
  },
  {
    kind: 'para',
    text: 'The Effective Java item 55 verdict gathers the census into one sentence: return optionals judiciously. The box is a return type. It is the right shape exactly when a method might be unable to return a result — and the callers must face that possibility every time. It is never a field. Never a parameter. Never a key or a value in a map. An empty box as a map key becomes a second way to say a key is absent. And the map already has an honest absent key. The verdict adds two refinements, and the club keeps them on the wall. Never wrap a container type. A method that might return no members returns an empty List from 6.1’s census — not a box around one. The empty collection is already honest. And never return null from an Optional-returning method. That is the old contract hiding inside the new one. The one lie the type system still cannot see. One sentence, three refusals, two refinements. It fits on one wall card.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The item 55 verdict, on the club wall',
    text: 'Return an Optional exactly where absence is a normal, expected outcome — the search that can find nobody, the lookup that can miss. Never as a field. Storage holds references; getters may box at the door. Never as a parameter. Callers pass plain references, and the callee does its own wrapping on the way out. Never as a map key or value. Never as an element in a collection. Absent keys and empty collections already say absence honestly. Never wrap a List, a Map, a stream or an array in a box — return the empty container instead. And never, never return null from a method whose signature promised a box. In five-year-old words: the box is how a method answers a question. It is not a place to keep things. It belongs at the return — the way out — and nowhere else. Fields hold plain things. Callers hand over plain things. And a promise of a box must never be broken with a null.',
  },
  {
    kind: 'para',
    text: 'One honesty remains. It is the oldest echo in the book: the two worlds of ch. 2 and 4.3. An Optional of Integer is a box holding a box. The int wears its Integer wrapper inside a container that itself lives on the heap. Two levels of boxing — where a primitive world needs none. So the primitive streams of 6.2 pair with their own containers. Meet **OptionalInt**, **OptionalLong** and OptionalDouble — the primitive worlds’ own boxes, carrying most (not quite all) of the doors of the general box. The fee pipeline prices the shape. The roster stream mapped to the five fees — 2,400, 1,800, 2,000, 1,800 and 2,400 — ends in findFirst as an OptionalInt holding 2,400. Asha’s fee, first in roster order. The same pipeline’s average terminal hands back an OptionalDouble holding the honest mean 2,080. Even the unwraps keep their own spellings — getAsInt and getAsDouble. These are not Optional at all. Pretending otherwise is exactly the box-holding-a-box the primitive worlds exist to avoid. A box inside a box is heavy. The primitive worlds travel light.',
  },
  {
    kind: 'algorithm',
    title: 'The primitives honesty — the fee pipeline in the primitive worlds',
    lines: [
      { code: 'OptionalInt firstFee = roster.stream()', note: 'the primitive world’s own box' },
      { code: '    .mapToInt(m -> m.fee())', note: 'the five fees — 2,400, 1,800, 2,000, 1,800, 2,400' },
      { code: '    .findFirst();', note: 'holds 2,400 — Asha’s fee, first in roster order' },
      { code: 'OptionalDouble meanFee = roster.stream()', note: 'the double world’s box' },
      { code: '    .mapToInt(m -> m.fee())', note: 'the same primitive pipeline' },
      { code: '    .average();', note: 'holds the honest mean 2,080' },
    ],
    note: 'A general Optional of Integer here would box the fee twice. The 4.3 echo, priced at the worst possible spot. The primitive containers keep the search shape honest. Present: holding the primitive. Empty: when the pipeline matched nothing.',
  },
  {
    kind: 'equation',
    latex: '\\frac{2400 + 1800 + 2000 + 1800 + 2400}{5} = \\frac{10400}{5} = 2080',
    note: 'The honest mean the box carries. The five fees total 10,400 rupees. The average terminal hands back an OptionalDouble holding 2,080 — the same mean 6.2’s census computed, now riding inside the primitive world’s own container.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Blind unwrap',
        def: 'Calling get on a box nobody has asked about. Quiet success on a present box. NoSuchElementException on an empty one. The null problem, reborn under a new name.',
      },
      {
        term: 'orElseThrow',
        def: 'The exception door. It refuses the empty box with a caller-named exception, built by a supplier only at the throw — 5.1’s classes reborn as a chosen refusal.',
      },
      {
        term: 'flatMap',
        def: 'The riding door for box-returning transforms. The box the transform returns becomes the box you hold. One level collapsed. The nest avoided.',
      },
      {
        term: 'OptionalInt · OptionalLong · OptionalDouble',
        def: 'The primitive worlds’ own boxes, paired with the primitive streams of 6.2. An Optional of Integer would be a box holding a box — the 4.3 echo, priced twice.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'The doorstep comes next. Chapter 7 opens the concurrency season. Atomicity and visibility, priced on a broken counter. The memory model’s happens-before. Immutability and safe publication. The executors. And the concurrent collections — this chapter’s census, made thread-safe. The immutable box crosses that doorstep ahead of everything else. A container that never changes after construction is the easiest object in the language to share between threads. And the box the club learned to open honestly this season will need no new lessons to be handed to two threads at once. The shelves, the pipelines and the honesty box are the whole inheritance the next chapter spends. Take the box with you. It is already ready.',
  },
  {
    kind: 'para',
    text: 'And so the unit’s three lessons stand together. Lesson 6.1 shelved the roster — the two-family split, the orders, the O-table, the fail-fast trap. Lesson 6.2 streamed it — the lazy pipeline, the guides filter, the terminals, the grouping census. And this lesson gave the searches their honest ending. The null contract, retired. The three factories. The findFirst walks. The doors out of the box. The anti-pattern census and the judicious verdict. The review lesson recites all three together. And the club’s 2026 season closes with every search it can run answering in one honest shape. A box — present or empty — that no caller can forget to face. Three lessons. One honest shape.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The roster desk answers a name lookup with a reference that might be null. The name might be misspelled, after all. Which factory call wraps that answer honestly?',
        options: [
          'Optional.of(ref) — the of factory accepts any reference, null included, and stores it in the box.',
          'Optional.empty() — the empty factory takes the reference and records what was absent.',
          'Optional.of(ref), with a manual null check written at every call site that receives the box.',
          'Optional.ofNullable(ref) — the honest factory — except when the reference is null, when it throws at the factory door.',
          'Optional.ofNullable(ref) — a non-null reference arrives in a present box, and null arrives as the empty box.',
        ],
        answer: 4,
        explain: 'Option 4 is the honest factory. ofNullable wraps a non-null reference as present. It absorbs null into the empty box. So the desk’s maybe-null answer becomes an honest box, with no caller-side check. Option 0 is the factory-door NPE — of refuses null on the spot, exactly the crash the strict factory exists to throw. Option 1 invents an argument empty does not take. The explicit-absence factory is a no-argument call; it knows nothing about what was absent. Option 2 keeps the null check at every call site — the remembering burden the box was built to retire. Option 3 swaps the two factories. It describes of, not ofNullable. The honest one never throws on null.',
      },
      {
        q: 'The pipeline filters the roster on tier Z — a tier no member of 2026 carries — and ends in findFirst. What does the terminal hand back?',
        options: [
          'An empty Optional — the empty pipeline verdict: not null, not an exception, an honest empty box.',
          'null — the search found nothing, so the terminal hands back the null reference of ch. 3.',
          'A NoSuchElementException — the terminal refuses to answer when nothing matches the filter.',
          'An empty ArrayList of Member — the search-shaped terminal returns an empty collection instead.',
          'The box stays open and waiting — the pipeline is lazy, so findFirst blocks until a tier-Z member joins.',
        ],
        answer: 0,
        explain: 'Option 0 is the pinned verdict. The filter matches nobody. findFirst still runs to its end. And the terminal hands back Optional.empty. The count on the same filtered walk is 0, and the box says so without lying. Option 1 is the old world. findFirst never returns the null reference, and retiring that answer is the box’s whole purpose. Option 2 confuses the terminal with the blind unwrap. The NoSuchElementException comes from calling get on the empty box afterwards — never from the search itself. Option 3 invents a collection. A search terminal returns a box; an empty list is what a collection-returning method should return instead of wrapping one in a box. Option 4 misreads the laziness census. Lazy means nothing runs until the terminal — not that the terminal waits on the future.',
      },
      {
        q: 'The tier-M search comes back present — the box holds Chetan. The call ends in a fallback door, and the fallback is expensive: a roster report built plate by plate. Which pricing is honest?',
        options: [
          'Both orElse and orElseGet build the report only when the box is empty — the fallback is always deferred.',
          'Neither ever builds it — the box is present, so the fallback argument is ignored and never constructed.',
          'orElseGet builds the report eagerly on every call, while orElse defers the building until the box is empty.',
          'orElse builds the report on every call — present box or empty — while orElseGet builds it only when the box is empty.',
          'orElse skips the report when the box holds Chetan, and orElseGet throws because the box is present.',
        ],
        answer: 3,
        explain: 'Option 3 is the priced split. orElse takes a value, and Java evaluates the argument before the call. So the report is built in full even though Chetan makes it useless — the eager price, paid on every present box. orElseGet takes 4.2’s Supplier, a recipe the box runs only when it is empty. So the present box never builds anything. Option 0 lends orElse a laziness it does not have — only the supplier defers. Option 1 forgets eager argument evaluation — the orElse fallback is constructed before the door ever looks inside the box. Option 2 swaps the two doors entirely. Option 4 invents a crash — a present box makes orElseGet skip the supplier quietly. Nothing throws.',
      },
      {
        q: 'Following the Effective Java verdict on optionals, which of these five uses is the honest one?',
        options: [
          'An Optional field inside the Member class, holding the member’s assigned trail whenever one exists.',
          'A search method declared with an Optional parameter, so every caller must wrap the candidate member first.',
          'A find-first-guide method that returns an Optional of Member — absence is a normal, expected outcome of the search.',
          'A TreeMap keyed on Optional of Member, so the empty box can stand for a missing roster row.',
          'An ArrayList of Optional of Member, one box per roster seat, so every slot can hold nothing.',
        ],
        answer: 2,
        explain: 'Option 2 is the item 55 verdict. The return type is where the box lives. A search whose failure is a normal outcome declares it in the signature, and every caller faces the emptiness — the compiler guarantees the facing. Option 0 puts the box in a field. Storage holds references; a getter may box at the door when absence is a real outcome. Option 1 puts it in a parameter. The parameter list is not where absence lives, and forcing every caller to wrap is a tax the verdict refuses. Option 3 makes the empty box a second way to say a key is absent — needless complexity, since the map already has an honest absent key. Option 4 nests boxes inside a collection. The empty list is the honest empty collection, and a list of boxes makes every reader unwrap every seat.',
      },
      {
        q: 'The fee census goes primitive. The roster stream maps each member to the fee int and ends in findFirst. What does the terminal hand back, and why?',
        options: [
          'An Optional of Integer — the box wraps the fee exactly as it would wrap any reference.',
          'A plain int — the primitive world cannot fail, so the terminal defaults to 0 when nothing matches.',
          'An OptionalInt — the primitive stream’s own box, because an Optional of Integer is a box holding a box.',
          'An OptionalDouble — every numeric terminal widens its answer into the double world.',
          'Nothing — the primitive streams refuse findFirst and offer only sum, count and average.',
        ],
        answer: 2,
        explain: 'Option 2 is the 4.3 two-worlds echo. The mapToInt pipeline is a primitive stream, so its search terminal returns the primitive world’s own container — an OptionalInt holding 2,400, Asha’s fee first in roster order, unwrapped through getAsInt rather than get. Option 0 is the double-box trap. An Optional of Integer boxes the fee twice — the exact cost OptionalInt exists to avoid. Option 1 invents a silent default. Absence in the primitive world is still a box, and 0 is a fee-shaped lie a real member could actually pay. Option 3 confuses the terminals. average returns an OptionalDouble, but findFirst on an IntStream returns an OptionalInt. Option 4 is backwards. The primitive streams keep the search terminals, and give them honest primitive boxes of their own.',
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
            q: 'The factory census, recited. Name the three factories. Say what each takes, what each does with a non-null reference, and what each does with null. Then say which one the roster desk’s name lookup belongs to — and why.',
            solution: [
              'Take the three factories as the pins hold them: Optional.of, Optional.ofNullable and Optional.empty. Three ways to make a box. Three different verdicts on a null argument.',
              'So, Optional.of takes a reference and wraps it present. It refuses null at the factory door with the NullPointerException, because a present box must never hold nothing.',
              'Now, Optional.ofNullable is the honest one. A non-null reference arrives in a present box. Null arrives as the empty box. No exception. No caller-side check. No remembering.',
              'Check the third. Optional.empty takes no argument at all. It is the explicit absence — the box that holds nothing on purpose, made in one word.',
              'Hence the desk. A lookup by name can miss. The miss is a null answer under the old contract. So the honest wrap is ofNullable. The miss becomes the empty box, and no caller ever remembers to check again.',
            ],
            answer: 'of refuses null at the door; ofNullable absorbs null into the empty box; empty takes nothing and is the explicit absence — the desk’s maybe-null lookup belongs to ofNullable.',
          },
          {
            q: 'The findFirst walks, predicted. Before running anything, predict the box each search returns: the first tier-G guide; the first member from Delhi; the first tier-M member. Walk the roster order honestly each time. Then say what the tier-Z hunt would return.',
            solution: [
              'Take the roster order the ArrayList keeps — Asha, Bala, Chetan, Divya, Esha. That is the 6.1 insertion-order law, and it survives every walk.',
              'So, the guide search. The filter keeps tier G. The encounter order meets Asha first. The box is present, holding Asha, 34, Pune, fee 2,400. Esha, the other guide, waits behind — never visited after the early stop.',
              'Now, the Delhi search. The walk refuses Asha from Pune, Bala from Nashik and Chetan from Pune. Then it meets Divya — the fourth is first. The box is present, holding Divya, 25, Delhi, fee 1,800. And Esha’s Delhi membership never gets its turn.',
              'Check the tier-M search. The walk refuses Asha and Bala, then meets Chetan. The box is present, holding Chetan, 41, Pune, fee 2,000 — the first and only maintenance-tier member.',
              'Hence the tier-Z hunt. No member of the five carries tier Z. The filter keeps nobody. And findFirst hands back the empty box — Optional.empty, not null, not an exception. The empty pipeline verdict, with a match count of 0.',
            ],
            answer: 'Present boxes holding Asha (guide, fee 2,400), Divya (Delhi, fee 1,800) and Chetan (tier M, fee 2,000) — and the tier-Z hunt returns the empty box, honestly.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The tier-Z box through every door. Route the empty box — the one the tier-Z search returns — through the asking doors, the consumer door, both fallback doors and the exception door. Predict what each door does. Then say which doors leave a usable value in hand.',
            solution: [
              'Take the box the tier-Z search returns: the empty Optional. The filter matched nobody. findFirst wrapped the nothing honestly.',
              'So, the asking doors. isPresent answers false. isEmpty answers true — the Java 11 spelling, saying the same fact from the other side. An if statement can branch on the emptiness directly.',
              'Now, the consumer door. ifPresent takes the lambda — 4.2’s Consumer — and never runs it. An empty box has no value to ride. The door returns quietly, having done nothing, with no null check anywhere.',
              'Check the fallback doors. orElse hands back its ready fallback value. orElseGet runs its supplier now, and hands back what the recipe builds. The empty box is exactly the case both doors were made for. And both leave a usable value in hand.',
              'Hence the exception door. orElseThrow runs its exception factory and throws the caller-named exception — 5.1’s classes reborn. The no-argument form would throw the NoSuchElementException nobody chose. The door leaves no value in hand, by design.',
            ],
            answer: 'false and true on the asking doors; the consumer skipped; the fallback doors both hand back a value; the exception door throws the chosen refusal — the fallbacks are the doors that leave a usable value.',
          },
          {
            q: 'The orElse and orElseGet ledger. Price both doors on both walks: the tier-M search (the box holds Chetan) and the tier-Z search (the box is empty). The fallback is an expensive roster report, built plate by plate. For each of the four cases, say whether the report gets built — and what the caller receives.',
            solution: [
              'Take the tier-M walk first. The roster order refuses Asha and Bala, then meets Chetan — the maintenance-tier member with the 2,000-rupee year. The box arrives present, holding Chetan.',
              'So, price orElse on it. The report is an argument, and Java builds arguments before the call. The report is assembled in full. The door finds Chetan. It hands back Chetan. And the report is discarded — the eager price, paid for nothing.',
              'Now, price orElseGet on the same full box. The supplier is a recipe, not a value. And the present box never runs it. The report is not built, and the caller still receives Chetan.',
              'Check the tier-Z walk. The box is empty, so both doors need the fallback. orElse hands back the report it already built on the way in. orElseGet runs its supplier now, and hands back the freshly built report. Either way the caller receives a value. Never null.',
              'Hence the four-case ledger. The report is built in three of the four cases. The only saving is orElseGet on the present box. So a cheap fallback makes orElse read fine. And an expensive one makes the supplier the whole point of the door.',
            ],
            answer: 'Tier-M with orElse: report built and discarded, Chetan received. Tier-M with orElseGet: report never built, Chetan received. Tier-Z with either: report built and received. The saving is orElseGet on a present box — and nothing else.',
            figures: [
              {
                caption: 'The orElse fallback ladder. Top lane: the tier-M search comes back present — the box holds Chetan. Yet the fallback plate was built anyway — the eager price of a value argument. Bottom lane: the tier-Z search comes back empty, and the fallback is exactly what the door is for. Either way the caller receives a value. Never null.',
                svg: jav63OrElseLadderSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The collapse. The guide search returns a box. The trail desk takes a member and returns its own box — the assigned trail when the assignment book lists one, the empty box when it does not. Write both chains in words — the map chain and the flatMap chain. Then predict each result, for a present desk and for an empty desk.',
            solution: [
              'Take the search first. The guide pipeline ends in findFirst. The encounter order hands back a present box holding Asha — the first guide, 34, Pune, fee 2,400.',
              'So, the map chain. map wraps whatever the transform returns. And the desk returns a box. So the caller holds a box holding a box — the inner one carrying the assigned trail. The nest compiles. It reads, miserably.',
              'Now, the flatMap chain. The same search. The same desk. But the collapse runs. The box the desk returns becomes the box you hold — one level flattened, a single present box carrying the trail.',
              'Check the empty desk. The assignment book lists nothing. So the desk’s own box is empty. And the collapse carries the absence through — leaving the caller holding one empty box, not a present box holding an empty one.',
              'Hence the rule. A transform that returns a plain value rides map. A transform that returns a box rides flatMap. And the empty desk is why the rule is honesty, rather than style.',
            ],
            answer: 'map nests — a box holding the desk’s box; flatMap collapses one level — the desk’s box becomes the caller’s box; an empty desk rides through as one empty box either way.',
            figures: [
              {
                caption: 'The flatMap collapse. Top row: with map, the transform’s box gets wrapped again — a box holding a box, the nest. Middle row: with flatMap, the box the trail desk returns becomes the box you hold — one level, collapsed. Bottom row: the empty desk rides the collapse unchanged. One empty box. The absence, carried through.',
                svg: jav63FlatMapCollapseSvg(),
              },
            ],
          },
          {
            q: 'The item 55 audit, then the primitive fix. A proposed design gives the Member class an Optional field for the assigned trail. It declares a finder with an Optional parameter. And it keys a roster map on Optional of Member. Refuse each with the verdict. Then fix the numeric end: what container does the fee pipeline’s findFirst return, what does its average terminal hold — and why does the general box fail there?',
            solution: [
              'Take the field first. The proposal stores the trail desk’s answer inside the object. But the verdict confines the box to the return type. The honest field holds the reference privately. And a getter may return a box when absence is a real outcome.',
              'So, the parameter. A finder taking an Optional forces every caller to wrap before calling. The parameter list is not where absence lives. So the honest finder takes the plain reference, and does its own wrapping on the way out.',
              'Now, the map key. An empty box as a key becomes a second way to say a row is absent. The map already has an honest absent key. And the needless second spelling is exactly the complexity the verdict refuses.',
              'Check the numeric end. The fee pipeline maps the roster to the five fees — 2,400, 1,800, 2,000, 1,800, 2,400. And findFirst returns an OptionalInt holding 2,400 — Asha’s fee, first in roster order, unwrapped through getAsInt.',
              'Hence the average. The same pipeline’s average terminal returns an OptionalDouble holding the honest mean — $10{,}400 \\div 5 = 2{,}080$. Why not the general box? A general Optional of Integer would be a box holding a box — the 4.3 two-worlds echo, priced twice.',
            ],
            answer: 'Refused: the field, the parameter, the map key — the box belongs to the return type alone. The fee pipeline’s findFirst returns an OptionalInt holding 2,400, its average an OptionalDouble holding the mean 2,080.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 6R part part-jav6R-a.ts
// ---------------------------------------------------------------------------

// =====================================================================
// Seat 6.R — 'Unit 6 Completion Review' — part A (first third).
// Body Figure 1: THE UNIT CONCEPT MAP — the three seats as stations
// (the spine → the pipelines → the honesty box), with the unit’s two
// emblems beneath: the O-table and the pipeline board. Every number is
// the pinned census of pins-jav6.txt (PIN D + the PIN A/B/C rows).
// =====================================================================

function jav6RMapSvg(): string {
  const stations = [
    {
      chip: '6.1', title: 'The Collections Census',
      law1: 'two families — Collection and Map',
      law2: 'insertion · hash · linked · sorted',
      w1: 'the sorted walk — 4,386 metres',
      w2: 'the O-table · the fail-fast trap',
    },
    {
      chip: '6.2', title: 'Streams — the Pipelines',
      law1: 'source → lazy intermediates → terminal',
      law2: 'the recipe, not the computation',
      w1: 'guides 2 of 5 · fees 4,800',
      w2: 'count 5 · sum 10,400 · mean 2,080',
    },
    {
      chip: '6.3', title: 'Optional — the Honesty Box',
      law1: 'the absence carried in the type',
      law2: 'three factories · honest doors',
      w1: 'findFirst: Asha · Divya · Chetan',
      w2: 'the empty verdict · EJ item 55',
    },
  ]
  const xs = [36, 368, 700]
  let s = '<svg viewBox="0 0 1092 372" role="img" aria-label="Unit 6 concept map: three stations on one trail. Station 6.1 The Collections Census — two families, Collection and Map, four orders: insertion, hash, linked, sorted; the sorted walk 4,386 metres; the O-table; the fail-fast trap. Station 6.2 Streams, the pipelines — source, lazy intermediates, terminal; the recipe, not the computation; the guides 2 of 5 with fees 4,800; count 5, sum 10,400, mean 2,080. Station 6.3 Optional, the honesty box — the absence carried in the type; findFirst walks Asha, Divya and Chetan; the empty verdict; EJ item 55. Below stand the unit’s two emblems: the O-table — ArrayList get O(1), middle insert O(n); LinkedList ends O(1), indexed get O(n); HashSet contains O(1); TreeSet and TreeMap O(log n) — and the pipeline board — the source of 5 members, the lazy tier-G filter, the count terminal, the verdict 2. The trail continues to chapter 7.">'
  s += '<defs><marker id="j6rMapArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="44" font-size="12" fill="#64748b">the unit spine — which container, which walk, which absence</text>'
  s += '<text x="986" y="118" font-size="12" fill="#64748b">to ch.7</text>'
  s += '<line x1="16" y1="130" x2="30" y2="130" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<circle cx="24" cy="130" r="3" fill="#94a3b8"/>'
  s += '<line x1="968" y1="130" x2="1040" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#j6rMapArr)"/>'
  for (let i = 0; i < 2; i++) {
    const x1 = xs[i] + 264 + 4
    const x2 = xs[i + 1] - 4
    s += `<line x1="${x1}" y1="130" x2="${x2}" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#j6rMapArr)"/>`
  }
  xs.forEach((x, i) => {
    const st = stations[i]
    s += `<rect x="${x}" y="64" width="264" height="118" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x + 10}" y="72" width="44" height="18" rx="5" fill="#2563eb"/>`
    s += `<text x="${x + 32}" y="85" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${st.chip}</text>`
    s += `<text x="${x + 62}" y="86" font-size="13" fill="#1e293b" font-weight="700">${st.title}</text>`
    s += `<text x="${x + 10}" y="112" font-size="12" fill="#334155">${st.law1}</text>`
    s += `<text x="${x + 10}" y="129" font-size="12" fill="#334155">${st.law2}</text>`
    s += `<line x1="${x + 10}" y1="140" x2="${x + 254}" y2="140" stroke="#94a3b8" stroke-width="1"/>`
    s += `<text x="${x + 10}" y="158" font-size="12" fill="#2563eb">${st.w1}</text>`
    s += `<text x="${x + 10}" y="173" font-size="12" fill="#059669">${st.w2}</text>`
  })
  // emblem 1 — the O-table
  s += '<rect x="36" y="216" width="508" height="140" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<text x="52" y="240" font-size="13" fill="#1e293b" font-weight="700">emblem 1 — the O-table, asked cold</text>'
  s += '<text x="52" y="264" font-size="12" fill="#334155">ArrayList — get O(1) · middle insert O(n)</text>'
  s += '<text x="52" y="286" font-size="12" fill="#334155">LinkedList — ends O(1) · indexed get O(n)</text>'
  s += '<text x="52" y="308" font-size="12" fill="#334155">HashSet — contains O(1)</text>'
  s += '<text x="52" y="330" font-size="12" fill="#334155">TreeSet · TreeMap — O(log n), the price of staying sorted</text>'
  // emblem 2 — the pipeline board
  s += '<rect x="572" y="216" width="484" height="140" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<text x="588" y="240" font-size="13" fill="#1e293b" font-weight="700">emblem 2 — the pipeline board</text>'
  s += '<rect x="588" y="252" width="120" height="34" rx="6" fill="none" stroke="#2563eb" stroke-width="1.2"/>'
  s += '<text x="648" y="266" font-size="12" fill="#1e293b" text-anchor="middle">the source</text>'
  s += '<text x="648" y="280" font-size="12" fill="#334155" text-anchor="middle">5 members</text>'
  s += '<line x1="712" y1="269" x2="728" y2="269" stroke="#2563eb" stroke-width="1.5"/>'
  s += '<polygon points="736,269 726,264.5 726,273.5" fill="#2563eb"/>'
  s += '<rect x="740" y="252" width="140" height="34" rx="6" fill="none" stroke="#2563eb" stroke-width="1.2"/>'
  s += '<text x="810" y="266" font-size="12" fill="#1e293b" text-anchor="middle">filter — tier G</text>'
  s += '<text x="810" y="280" font-size="12" fill="#334155" text-anchor="middle">lazy — it waits</text>'
  s += '<line x1="884" y1="269" x2="900" y2="269" stroke="#2563eb" stroke-width="1.5"/>'
  s += '<polygon points="908,269 898,264.5 898,273.5" fill="#2563eb"/>'
  s += '<rect x="912" y="252" width="82" height="34" rx="6" fill="none" stroke="#2563eb" stroke-width="1.2"/>'
  s += '<text x="953" y="266" font-size="12" fill="#1e293b" text-anchor="middle">count()</text>'
  s += '<text x="953" y="280" font-size="12" fill="#334155" text-anchor="middle">the switch</text>'
  s += '<rect x="1002" y="252" width="40" height="34" rx="6" fill="#059669"/>'
  s += '<text x="1022" y="274" font-size="13" fill="#ffffff" text-anchor="middle" font-weight="700">2</text>'
  s += '<text x="588" y="312" font-size="12" fill="#dc2626">nothing runs until the terminal fires</text>'
  s += '<text x="588" y="332" font-size="12" fill="#334155">the guides census: 2 of 5 — Asha and Esha</text>'
  s += '</g></svg>'
  return s
}

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 6.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson63: Lesson = {
  id: 'jav-optional-named-honestly',
  number: '6.3',
  title: 'Optional, Named Honestly',
  concepts: [
    'the null problem priced: the old find-returns force every caller to remember the check; the forgotten check is the 3.3 NPE; the search that returns null is a contract the type system cannot see',
    'THE OPTIONAL VERDICT: a container that either holds a value or is empty — the type system carries the absence so the caller CANNOT forget; THE THREE FACTORIES: Optional.of (never null — the NPE at the factory door), Optional.ofNullable (the honest one), Optional.empty (the explicit absence)',
    'THE FINDFIRST WALKS: the first tier-G guide is Asha (the roster order holds); the first member from Delhi is Divya (the fourth is first); the first tier-M member is Chetan; a tier-Z search finds nothing — Optional.empty (NOT null, NOT an exception)',
    'the consumption census: isPresent / isEmpty (Java 11), ifPresent (the consumer rides the presence), orElse / orElseGet (the fallback priced on the tier-Z walk), orElseThrow (the exception door — the 5.1 classes reborn); the chaining: map (the transform rides the presence) and flatMap (the nested Optional collapses one level)',
    'the honesty close: the anti-pattern census — never .get() without the check, never a field, never a parameter; the EJ item 55 verdict: return optionals judiciously — never for fields, never for parameters, never as map keys; the primitives honesty: OptionalInt / OptionalDouble / OptionalLong (an Optional of Integer is a box)',
  ],
  objectives: [
    'price the old null-return world honestly against the Optional box',
    'choose the right factory for a given value, and predict the refusal',
    'send three searches through findFirst and predict the box each returns',
    'tell orElse from orElseGet, and price both on the tier-Z walk',
    'recite the anti-pattern census and the EJ 55 verdict',
  ],
  prerequisites: [
    'jav-collections-census-costs',
    'jav-streams-declarative-pipelines',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks63a, ...blocks63b, ...blocks63c],
}

