import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE ABSENCE CARRIED: the null-return world (the    */
/* caller forgetting the check, the null flowing on, the NPE far      */
/* from the cause) versus the Optional world (the present or the      */
/* empty box announced in the type itself).                            */
/* ------------------------------------------------------------------ */

function jav63AbsenceSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 820 470" role="img" aria-label="The absence carried, or not carried, in the type. Left, the null-return world: the old finder returns a Member reference, or null; the caller must remember the check; the forgotten check lets the null flow into an innocent later line, and the NullPointerException strikes far from the cause. Right, the Optional world: the honest finder returns a box that is either present, holding the value, or empty, holding nothing — and the caller cannot forget, because the box type announces the absence before any line touches the value.">`)
  parts.push(`<defs><marker id="jav63aArrowR" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker></defs>`)
  parts.push(`<defs><marker id="jav63aArrowB" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="410" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the absence carried — or not carried — in the type</text>`)
  // left panel — the null-return world
  parts.push(`<rect x="24" y="44" width="376" height="336" rx="10" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="212" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">the null-return world</text>`)
  parts.push(`<rect x="52" y="82" width="320" height="58" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="212" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the old finder — findGuideOrNull</text>`)
  parts.push(`<text x="212" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">returns a Member reference, or null</text>`)
  parts.push(`<line x1="212" y1="140" x2="212" y2="164" stroke="#dc2626" stroke-width="1.5" marker-end="url(#jav63aArrowR)"/>`)
  parts.push(`<rect x="52" y="172" width="320" height="58" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="212" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the caller — every call must remember:</text>`)
  parts.push(`<text x="212" y="216" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">check the reference before using it</text>`)
  parts.push(`<line x1="212" y1="230" x2="212" y2="254" stroke="#dc2626" stroke-width="1.5" marker-end="url(#jav63aArrowR)"/>`)
  parts.push(`<rect x="52" y="262" width="320" height="46" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="2.0"/>`)
  parts.push(`<text x="212" y="282" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">the check forgotten — the null flows on</text>`)
  parts.push(`<text x="212" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">into some later, innocent line</text>`)
  parts.push(`<rect x="52" y="318" width="320" height="42" rx="8" fill="#dc2626"/>`)
  parts.push(`<text x="212" y="336" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">NullPointerException — the 3.3 crash</text>`)
  parts.push(`<text x="212" y="354" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">struck far from the cause</text>`)
  // right panel — the Optional world
  parts.push(`<rect x="420" y="44" width="376" height="336" rx="10" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="608" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">the Optional world</text>`)
  parts.push(`<rect x="448" y="82" width="320" height="58" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="608" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the honest finder — findGuide</text>`)
  parts.push(`<text x="608" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">returns an Optional of Member</text>`)
  parts.push(`<line x1="608" y1="140" x2="608" y2="164" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav63aArrowB)"/>`)
  parts.push(`<rect x="448" y="172" width="152" height="70" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="2.0"/>`)
  parts.push(`<text x="524" y="194" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">present</text>`)
  parts.push(`<text x="524" y="214" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">holds the value</text>`)
  parts.push(`<text x="524" y="232" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">Asha · fee 2,400</text>`)
  parts.push(`<rect x="616" y="172" width="152" height="70" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2.0" stroke-dasharray="6 4"/>`)
  parts.push(`<text x="692" y="194" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#64748b">empty</text>`)
  parts.push(`<text x="692" y="214" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">holds nothing</text>`)
  parts.push(`<text x="692" y="232" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">explicit, typed</text>`)
  parts.push(`<line x1="608" y1="246" x2="608" y2="268" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav63aArrowB)"/>`)
  parts.push(`<rect x="448" y="272" width="320" height="66" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="608" y="292" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the caller cannot forget:</text>`)
  parts.push(`<text x="608" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the box type announces the absence</text>`)
  parts.push(`<text x="608" y="328" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">before any line touches the value</text>`)
  parts.push(`<text x="608" y="362" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">the type system carries the absence</text>`)
  // the law strip
  parts.push(`<rect x="24" y="396" width="772" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="410" y="418" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">null hides inside the reference type — no caller can see it without remembering</text>`)
  parts.push(`<text x="410" y="440" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the Optional box carries the absence in the type itself — the caller cannot forget</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks63a: Block[] = [
  {
    kind: 'heading',
    text: 'The null problem, priced at the trailhead',
  },
  {
    kind: 'para',
    text: 'Searches are the Sahyadri Trek Club’s oldest paperwork. Every season since 2016 the committee has asked the same shapes of question — who is the first guide on the roster, who from Delhi joined first, who carries the maintenance tier — and every season, until this lesson, the answer came back through the same fragile door. Lesson 6.1 shelved the members in collections; lesson 6.2 streamed them through pipelines; and both lessons kept arriving at one terminal in particular: findFirst, the door that searches. This lesson owns the question that door forces open, and it is not a small question. What exactly does a search hand back when it finds nothing at all?',
  },
  {
    kind: 'para',
    text: 'The old Java answer was a shrug spelled inside the type system: return null. Chapter 3 met the null reference — the reference that names no object — and met its sting in lesson 3.3: dereference it, ask no-object for a field or a method, and the virtual machine throws the NullPointerException. The old finder’s contract read "a Member, or null when nobody matches", and that contract lived entirely in prose. The return type said Member; the type system enforced everything about members and nothing at all about absence. A search that returns null is a contract the type system cannot see — that sentence is the whole problem, and the rest of this lesson is its cure.',
  },
  {
    kind: 'para',
    text: 'Price the fragility honestly before fixing it. Every caller of a null-returning finder must remember the check — compare the answer against null before touching it — and the compiler enforces none of the remembering. Forgetting does not fail at the finder’s door, where the decision was made; the null flows onward, into a variable, into a collection from 6.1’s census, into some innocent line three methods later, and the NullPointerException names the victim line, never the culprit. That displacement — the crash far from the cause — is the null problem’s real price. It is why experienced teams wrote defensive checks that the finder’s own author could never guarantee anybody would run.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Null return',
        def: 'The old convention for "nothing found": a method whose return type is a reference type hands back null. Legal everywhere, visible nowhere in the type — the contract lives only in documentation.',
      },
      {
        term: 'The forgotten check',
        def: 'The caller’s obligation to compare a returned reference against null before using it. The compiler neither reads nor enforces it; forgetting it is the 3.3 NullPointerException waiting at a distance.',
      },
      {
        term: 'NullPointerException',
        def: 'The 3.3 crash: dereferencing the null reference — asking no-object for a field or a method. It reports the line that asked, never the line that produced the null.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Before the box arrived, a method with nothing to return had exactly two doors, and the ground texts price both honestly. Door one: throw an exception. Loud and impossible to ignore — but exceptions are for exceptional conditions, and "no guide on this roster" is a routine December answer, not a crisis; the exception also carries a stack trace as a passenger, an expensive one for an everyday reply. Door two: return null. Cheap and quiet — and quiet is the defect, as the last paragraph priced. What the club needed was a third door: an answer whose absence is carried in the type itself, so that the caller cannot forget to face it even on the busiest week of the season.',
  },
  {
    kind: 'figure',
    caption: 'The absence carried — or not. Left, the null-return world: the old finder returns a Member reference or null, every caller must remember the check, the forgotten check lets the null flow into an innocent later line, and the NullPointerException strikes far from the cause. Right, the Optional world: the honest finder returns a box that is either present, holding the value, or empty, holding nothing — the caller cannot forget, because the box must be opened before it can be used.',
    svg: jav63AbsenceSvg(),
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The contract the compiler cannot read',
    text: 'A method’s return type is the one contract the compiler enforces. "Returns a Member, or null when nobody matches" is two contracts wearing one type: the Member half is checked at every call site, the null half is checked nowhere. Documentation cannot save it — the compiler never reads comments — and naming conventions cannot save it either, as lesson 5.3 priced with the lead- spellings that lied about intent. Until absence moves into the type itself, every caller’s check is a courtesy, and courtesies are forgotten precisely when the season is busiest and the roster is longest.',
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
    note: 'The walk is the club’s honest loop and the tier test is honest work — the defect is the last return. null is a legal value of every reference type, so the signature carries zero information about whether this call can answer null: the contract lives in prose, and the compiler reads no prose.',
  },
  {
    kind: 'para',
    text: 'Notice how deep the defect runs: null belongs to every reference type. A Member variable can hold null, a String variable can hold null, a Trail variable can hold null — so the type system has nothing special to say about a finder that happens to use null as its "nothing found" flag. The distinction between "a member" and "no member" is real to the club and invisible to the compiler. The fix, when Java 8 brought it, was not to ban null from finders; it was to make absence a type of its own, with its own honest spellings — and that type is the box this lesson is named for.',
  },
  {
    kind: 'heading',
    text: 'The Optional verdict and the three factories',
  },
  {
    kind: 'para',
    text: 'The verdict, in one breath: an Optional is a container that either holds a value or is empty. In the club’s plural, an Optional of Member either holds one Member reference or holds nothing — there is no third state, and the box never changes its mind, because the container is immutable: once made, present stays present and empty stays empty. A box with a value in it is said to be present, and the value is present in the box; a box with nothing in it is said to be empty. The ground texts describe the shape well — essentially an immutable container that can hold at most one element — and one boundary matters immediately: it is deliberately not a Collection, so it joins none of 6.1’s families, however much it resembles a one-seat ArrayList in spirit.',
  },
  {
    kind: 'para',
    text: 'The point is not the container’s cuteness; it is that the caller cannot forget. There is no way to accidentally pull a Member out of an Optional of Member — the reference lives inside a box, and every door out of the box (the next sections price the full census) forces you to say what should happen when the box is empty. Where the null contract relied on every caller’s memory, the Optional contract relies on the caller’s choice, made explicitly, at a door with a name. The remembering moves from hundreds of call sites into one type the compiler checks — that is the whole trade, and it is why the verdict names honesty: the type system now carries the absence.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Optional',
        def: 'A container that either holds a single value or is empty — immutable, at most one element, and deliberately not a Collection. As a return type it announces that absence is a possible, honest outcome.',
      },
      {
        term: 'Present',
        def: 'The state of a box holding one value. The value is said to be present in the box, and every door out of the box can reach it.',
      },
      {
        term: 'Empty',
        def: 'The state of a box holding nothing — deliberately, visibly, on purpose. The empty box is the typed sentence "this search came back with nothing".',
      },
      {
        term: 'Factory',
        def: 'A static method that makes the box. Java offers exactly three — of, ofNullable and empty — with three different verdicts on a null argument.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Three factories make the boxes, and the census is short enough to carry cold. Optional.of takes a reference and wraps it in a present box — and refuses null at the factory door, throwing the NullPointerException on the spot. The refusal is the factory doing its job: a present box must never hold nothing, and of is the strict one. Optional.ofNullable is the honest one: it takes a possibly-null reference, wraps a non-null answer as present, and quietly absorbs null into the empty box — no exception, no caller-side check, no memory burden. Optional.empty takes no argument at all: the explicit absence, the box that holds nothing on purpose, made in one word.',
  },
  {
    kind: 'algorithm',
    title: 'The three factories — three ways to make a box',
    lines: [
      { code: 'Optional<Member> madeBox = Optional.of(asha);', note: 'present — the strict factory refuses null at its door' },
      { code: 'Optional<Member> deskBox = Optional.ofNullable(desk.lookup("Asha"));', note: 'the honest one — a desk miss arrives as the empty box' },
      { code: 'Optional<Member> nobodyBox = Optional.empty();', note: 'the explicit absence — no argument, no value, no doubt' },
    ],
    note: 'The desk is the club’s name-lookup service: hand it a name and it answers a Member reference, or null when the name is not on the 2026 roster — the old contract, exactly as it was. ofNullable is the door built for that boundary: whatever the desk says, the caller receives an honest box and never a bare null.',
  },
  {
    kind: 'table',
    caption: 'The factory census — what each door takes, and what each does with a null argument. The exams ask this three-way split cold.',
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
    text: 'The registers drill the three-way split until it is reflex. of plus null is the factory-door crash — the strict factory refuses. ofNullable plus null is the empty box — the honest absorption. empty takes no argument at all, so it can neither refuse nor absorb anything. The classic trap swaps the first two; the difference between them is exactly one null. And two more verdicts travel with the census: never pass null to of on purpose (the crash is the factory policing its own contract), and never return null from an Optional-returning method — that smuggles the old problem back inside the new contract and defeats the box’s whole purpose.',
  },
  {
    kind: 'para',
    text: 'How does the club choose between the factories? Price it by what you can prove at the point of wrapping. When the value was just found — the loop is holding a member that matched the tier test — you can prove it non-null, and Optional.of states that proof loudly. When the value arrives from a boundary you do not control — a lookup, a file read, a map get — null is a live possibility, and ofNullable is the honest door: it absorbs the possibility instead of throwing it back. When absence is the finding itself — the search genuinely found nothing — the method returns Optional.empty directly, in one explicit word. Strict where you can prove, honest where you cannot, explicit when nothing is the answer.',
  },
  {
    kind: 'para',
    text: 'Now the finder itself can be rewritten honestly. Where the old door returned a Member or null, the new door returns an Optional of Member: the walk is the same, the tier test is the same, and only the returns change shape — a match comes back wrapped by the strict factory, and the end of the loop comes back as the explicit absence. Every caller now faces a box, and the compiler guarantees the facing.',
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
    note: 'Two lines changed against the old finder — the signature and the two returns — and yet every caller in the club changes shape with it. The compiler now forces the question the old contract only hoped someone would ask: what should happen when the box comes back empty?',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Immutable now, thread-safe later — the ch. 7 doorstep',
    text: 'The box never changes its mind: present stays present, empty stays empty, and no method mutates the container. That immutability is doing quiet work today — an honest box can be shared, cached and passed around without defensive copies. It will do louder work in chapter 7, where the concurrency lesson prices visibility and safe publication: an object that cannot change after construction is the easiest thing in the world to share between threads. Remember the shape; the memory model will cash it.',
  },
  {
    kind: 'para',
    text: 'The finder above walks the roster the 6.1 way, with the for-each loop — but lesson 6.2 already built the better walk, and its name is this lesson’s door. The streams chapter ended its pipelines in terminals, and the search-shaped terminal, findFirst, was built knowing this lesson was coming: it does not return a Member and it does not return null — it returns the box. The three searches that open the next section walk out of 6.2’s door, and each comes back carrying a different verdict in the same honest shape: present, present, and empty.',
  },
]
