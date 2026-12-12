import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE PECS BOARD: the producer door (a List of        */
/* ? extends Trip) accepting the DayTrip and Expedition shelves,     */
/* reads safe and writes refused; the consumer door (a List of        */
/* ? super DayTrip) accepting the DayTrip, Trip and Object shelves,  */
/* writes safe and reads yielding Object — the PECS mnemonic strip.   */
/* ------------------------------------------------------------------ */

function jav43PecsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 840 470" role="img" aria-label="The PECS board. Left, the producer door declared with a List of ? extends Trip: a List of DayTrip and a List of Expedition are both accepted, a List of Trail is refused because a Trail is not a Trip; reading a Trip is safe, writing anything is refused. Right, the consumer door declared with a List of ? super DayTrip: a List of DayTrip, a List of Trip and a List of Object are all accepted; writing a DayTrip is safe, and reading yields only Object. The mnemonic strip reads PECS — Producer Extends, Consumer Super.">`)
  parts.push(`<text x="420" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the PECS board — producer extends · consumer super</text>`)
  // LEFT PANEL — the producer door
  parts.push(`<rect x="22" y="44" width="394" height="330" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="219" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">PRODUCER — extends</text>`)
  parts.push(`<text x="219" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a door declared with a List&lt;? extends Trip&gt;</text>`)
  parts.push(`<rect x="52" y="104" width="334" height="30" rx="8" fill="none" stroke="#64748b" stroke-width="1.0"/>`)
  parts.push(`<text x="219" y="124" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a List&lt;DayTrip&gt; — accepted</text>`)
  parts.push(`<rect x="52" y="140" width="334" height="30" rx="8" fill="none" stroke="#64748b" stroke-width="1.0"/>`)
  parts.push(`<text x="219" y="160" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a List&lt;Expedition&gt; — accepted</text>`)
  parts.push(`<rect x="52" y="176" width="334" height="30" rx="8" fill="none" stroke="#dc2626" stroke-width="1.0"/>`)
  parts.push(`<text x="219" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">a List&lt;Trail&gt; — refused: a Trail is not a Trip</text>`)
  parts.push(`<text x="219" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">READ a Trip — safe: every element is at least a Trip</text>`)
  parts.push(`<text x="219" y="250" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">WRITE anything — refused: which shelf arrived?</text>`)
  parts.push(`<rect x="52" y="266" width="334" height="64" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="219" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">total(List&lt;? extends Trip&gt; shelf)</text>`)
  parts.push(`<text x="219" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">DayTrip shelf 6,000 · Expedition shelf 7,000</text>`)
  // RIGHT PANEL — the consumer door
  parts.push(`<rect x="424" y="44" width="394" height="330" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="621" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">CONSUMER — super</text>`)
  parts.push(`<text x="621" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a door declared with a List&lt;? super DayTrip&gt;</text>`)
  parts.push(`<rect x="454" y="104" width="334" height="30" rx="8" fill="none" stroke="#64748b" stroke-width="1.0"/>`)
  parts.push(`<text x="621" y="124" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a List&lt;DayTrip&gt; — accepted</text>`)
  parts.push(`<rect x="454" y="140" width="334" height="30" rx="8" fill="none" stroke="#64748b" stroke-width="1.0"/>`)
  parts.push(`<text x="621" y="160" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a List&lt;Trip&gt; — accepted</text>`)
  parts.push(`<rect x="454" y="176" width="334" height="30" rx="8" fill="none" stroke="#64748b" stroke-width="1.0"/>`)
  parts.push(`<text x="621" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a List&lt;Object&gt; — accepted</text>`)
  parts.push(`<text x="621" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">WRITE a DayTrip — safe: the bound is at least DayTrip</text>`)
  parts.push(`<text x="621" y="250" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">READ — only Object comes back</text>`)
  parts.push(`<rect x="454" y="266" width="334" height="64" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="621" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">dropInto(List&lt;? super DayTrip&gt; shelf)</text>`)
  parts.push(`<text x="621" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the Kalsubai day trip lands on a shelf of Trip</text>`)
  // the mnemonic strip
  parts.push(`<rect x="22" y="396" width="796" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="420" y="418" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">PECS — Producer Extends · Consumer Super</text>`)
  parts.push(`<text x="420" y="440" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the parameter that hands you elements is a producer — the one that takes them is a consumer</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure A — THE HEAP-POLLUTION TIMELINE: five lines of the  */
/* program left to right; the crime at station 2, the crash at          */
/* station 5 — the ClassCastException lands at the read, away from     */
/* the add that armed it.                                              */
/* ------------------------------------------------------------------ */

function jav43PollutionSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 880 380" role="img" aria-label="The heap-pollution timeline. Five lines of the program, left to right: the raw shelf accepts the Kalsubai Trail — honest; the raw shelf accepts Asha the Member — the crime; the lying cast claims a shelf of Trail and earns only an unchecked warning; read 0 survives because the cast meets a Trail; read 1 detonates — the ClassCastException, where the inserted cast meets the Member. The failure lands at the read, lines away from the add that armed it.">`)
  parts.push(`<defs><marker id="jav43cArr" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker><marker id="jav43cArrR" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker></defs>`)
  parts.push(`<text x="440" y="30" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the heap-pollution timeline — where the lie detonates</text>`)
  parts.push(`<text x="440" y="54" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">five lines of the program, left to right — the crime at station 2, the crash at station 5</text>`)
  const stations = [
    { cx: 96, top: 'add Kalsubai', mid: 'a Trail goes on', bot: 'accepted', tone: '#64748b', col: '#059669' },
    { cx: 268, top: 'add Asha', mid: 'a Member goes on', bot: 'accepted — the crime', tone: '#dc2626', col: '#dc2626' },
    { cx: 440, top: 'the lying cast', mid: 'claims a Trail shelf', bot: 'warning — unchecked', tone: '#d97706', col: '#d97706' },
    { cx: 612, top: 'read 0', mid: 'the cast meets a Trail', bot: 'survives — by luck', tone: '#64748b', col: '#059669' },
    { cx: 784, top: 'read 1', mid: 'the cast meets Asha', bot: 'ClassCastException', tone: '#dc2626', col: '#dc2626' },
  ]
  for (let i = 0; i < stations.length; i++) {
    const s = stations[i]
    parts.push(`<rect x="${s.cx - 74}" y="110" width="148" height="84" rx="8" fill="none" stroke="${s.tone}" stroke-width="1.5"/>`)
    parts.push(`<text x="${s.cx}" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">${s.top}</text>`)
    parts.push(`<text x="${s.cx}" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${s.mid}</text>`)
    parts.push(`<text x="${s.cx}" y="174" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="${s.col}">${s.bot}</text>`)
    if (i < stations.length - 1) {
      const x1 = s.cx + 76
      const x2 = s.cx + 96
      parts.push(`<line x1="${x1}" y1="152" x2="${x2}" y2="152" stroke="#64748b" stroke-width="1.0" marker-end="url(#jav43cArr)"/>`)
    }
  }
  parts.push(`<line x1="268" y1="232" x2="784" y2="232" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3" marker-start="url(#jav43cArrR)" marker-end="url(#jav43cArrR)"/>`)
  parts.push(`<text x="526" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the crash lands at the read — the crime sits two lines and one cast earlier</text>`)
  parts.push(`<rect x="22" y="284" width="836" height="58" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="440" y="306" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the warning is the only complaint — the runtime check cannot exist</text>`)
  parts.push(`<text x="440" y="328" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">heap pollution: the lie that compiles, and detonates on an innocent reader</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure B — THE GENERIC-METHOD WALK: one declaration with    */
/* its type parameter before the return type; the call with the       */
/* 3-trail shelf infers Trail, the call with the 5-member shelf        */
/* infers Member — boundary casts inserted at the call sites; under   */
/* erasure there is one method reading an Object.                      */
/* ------------------------------------------------------------------ */

function jav43FirstOfSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 840 430" role="img" aria-label="The generic-method walk. One declaration — the type parameter declared before the return type — serves both shelves: the call with the 3-trail shelf infers the type parameter as Trail, the call with the 5-member shelf infers Member, and each call site carries the compiler-inserted boundary cast, so a Trail comes back at one call and a Member at the other with no cast written. Under erasure the compiled method is one: it reads an Object and returns an Object; the family of methods is a compile-time fiction.">`)
  parts.push(`<defs><marker id="jav43cArrP" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="420" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the generic-method walk — one declaration, every shelf</text>`)
  parts.push(`<rect x="250" y="46" width="340" height="64" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="420" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">static &lt;T&gt; T firstOf(List&lt;T&gt;)</text>`)
  parts.push(`<text x="420" y="96" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the type parameter is declared before the return type</text>`)
  parts.push(`<line x1="330" y1="110" x2="240" y2="146" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#jav43cArrP)"/>`)
  parts.push(`<line x1="510" y1="110" x2="600" y2="146" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#jav43cArrP)"/>`)
  parts.push(`<rect x="70" y="150" width="330" height="104" rx="8" fill="none" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="235" y="174" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the call with the 3-trail shelf</text>`)
  parts.push(`<text x="235" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">inference: T := Trail</text>`)
  parts.push(`<text x="235" y="216" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">boundary cast inserted for you</text>`)
  parts.push(`<text x="235" y="238" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">a Trail comes back — no cast written</text>`)
  parts.push(`<rect x="440" y="150" width="330" height="104" rx="8" fill="none" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="605" y="174" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the call with the 5-member shelf</text>`)
  parts.push(`<text x="605" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">inference: T := Member</text>`)
  parts.push(`<text x="605" y="216" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">boundary cast inserted for you</text>`)
  parts.push(`<text x="605" y="238" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">a Member comes back — no cast written</text>`)
  parts.push(`<rect x="70" y="272" width="700" height="64" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="420" y="294" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">under erasure the compiled method is one — it reads an Object and returns an Object</text>`)
  parts.push(`<text x="420" y="316" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the family of methods is a compile-time fiction; the casts live at the call sites</text>`)
  parts.push(`<rect x="22" y="356" width="796" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="420" y="378" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">one declaration serves every shelf — the type is inferred at each call, never written</text>`)
  parts.push(`<text x="420" y="398" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the cast is not gone — it moved to the boundary, written by the compiler</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks43c: Block[] = [
  {
    kind: 'heading',
    text: 'Wildcards and the generic method — one door, many lists',
  },
  {
    kind: 'para',
    text: 'Close the chapter’s first two acts and the club’s paperwork is complete: every DayTrip is a Trip, every Expedition is a Trip, and the costs are pinned — the Kalsubai day trip at 500 a seat for 12 seats, the Harishchandragad expedition at 450 a seat for 10 seats plus the 2,500 base. The committee now asks the obvious question: one method that totals any shelf of trips, whatever flavor of Trip it holds. And here the parameterized world delivers its first disappointment. Declare the method for a shelf of Trip and it accepts neither caller — not the day-trip shelf, not the expedition shelf — even though every element on both is a Trip.',
  },
  {
    kind: 'para',
    text: 'The refusal has a name, and it needs it early because it is not a bug: invariance. A shelf of DayTrip is not a shelf of Trip, even though every DayTrip is a Trip. The reason is the door again, plus erasure. If the compiler treated the day-trip shelf as a shelf of Trip, then through that view an Expedition — also a Trip — could ride onto a shelf that promised day trips only; and because the runtime is erased, no runtime check would catch it, exactly as in the 2004 world. Chapter 2’s arrays allowed the subtyping — an array of a subtype stands where an array of the supertype is wanted, which is covariance — and paid with the runtime store check; the parameterized shelf cannot pay that way, so it refuses the subtyping outright. The rule is harsh but honest: the same element type at the door, or no deal.',
  },
  {
    kind: 'para',
    text: 'The fix is to weaken the door’s claim on purpose. A wildcard is a question mark standing for some specific type the caller knows and the method does not; bounded with extends, it means some type that is at least a Trip. A door declared with a List of ? extends Trip therefore accepts a shelf of DayTrip and a shelf of Expedition alike — the two callers from lesson 4.1’s census — because both element types clear the at-least-a-Trip bar. What the door buys on the read side it pays for on the write side: the compiler cannot know which specific shelf arrived, so it refuses every write through the wildcard — it will not risk putting an Expedition onto a shelf that might hold day trips. The door is a read-only window.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Route a DayTrip shelf and an Expedition shelf through one method with a wildcard',
    steps: [
      'Take the two shelves from lesson 4.1’s trip census: a shelf of DayTrip holding the Kalsubai day trip — 500 a seat, 12 seats — and a shelf of Expedition holding the Harishchandragad expedition — 450 a seat, 10 seats, plus the 2,500 base.',
      'So, write the method once against the producer door: a parameter declared as a List of ? extends Trip. The method reads each element as a Trip and totals the cost — it never needs to know which flavor arrived.',
      'Now, route both shelves through the one method: the day-trip shelf is accepted, because DayTrip is at least a Trip; the expedition shelf is accepted, because Expedition is too. One declaration, both callers, no overloading.',
      'Check the arithmetic: the day-trip shelf totals $500 \\times 12 = 6000$ rupees and the expedition shelf totals $450 \\times 10 + 2500 = 7000$ rupees — the two pinned costs, unchanged by the packaging.',
      'Hence the producer verdict: the wildcard door accepts every producer of trips, and pays for the read side with the write side — nothing can be added through it, not even a Trail, which is not a Trip at all.',
    ],
    answer: 'Both shelves pass the one door: 6,000 rupees from the day-trip shelf, 7,000 from the expedition shelf, 13,000 across the two — with every write through the door refused.',
  },
  {
    kind: 'equation',
    latex: '6000 + 7000 = 13000',
    note: 'The trip-cost census through the wildcard door: the Kalsubai day trip at 500 × 12 and the Harishchandragad expedition at 450 × 10 + 2,500 — the same two costs lesson 4.1 pinned, now routed through one parameter.',
  },
  {
    kind: 'figure',
    caption: 'The PECS board. Left — the producer door, declared with a List of ? extends Trip: the shelf of DayTrip and the shelf of Expedition are both accepted, reading is safe because every element is at least a Trip, and every write is refused — including a Trail, which is not a Trip at all. Right — the consumer door, declared with a List of ? super DayTrip: the shelf of DayTrip, the shelf of Trip and the shelf of Object are accepted, writing a DayTrip is safe, and reading yields only Object. The mnemonic strip carries the pinned PECS.',
    svg: jav43PecsSvg(),
  },
  {
    kind: 'para',
    text: 'Flip the bound and the door flips its trade. A List of ? super DayTrip means some type that is at most DayTrip — a supertype — so the door accepts a shelf of DayTrip, a shelf of Trip, even a shelf of Object. Through this view a write of a DayTrip is always safe: whatever the shelf really holds, a day trip qualifies, because a DayTrip is a Trip and an Object, so it fits any slot the door could hide. But the read side now pays: the compiler cannot promise more than Object for what comes out. The super door is a write-only chute, and the extends door is a read-only window — each safe in exactly one direction, useless in the other.',
  },
  {
    kind: 'para',
    text: 'The two doors earn their mnemonic: PECS — Producer Extends, Consumer Super. If a parameter hands elements to your method — you read from it, it produces for you — declare it with extends. If a parameter receives elements from your method — you write into it, it consumes what you make — declare it with super. The mnemonic is a compression of everything erasure forces: each door keeps only the direction it can prove. And when a parameter must work in both directions — read and write — no wildcard helps at all; the honest tool is a type parameter, which is exactly what the generic method brings to the door.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Wildcard',
        def: 'The question mark standing in a type argument — a door that accepts a whole family of shelves instead of one. Bounded above with extends, or below with super; unbounded, it accepts everything and allows nothing.',
      },
      {
        term: 'Bounded wildcard',
        def: 'A wildcard with a bound attached. A List of ? extends Trip admits every shelf whose element type is a subtype of Trip; a List of ? super DayTrip admits every shelf whose element type is a supertype of DayTrip.',
      },
      {
        term: 'Producer (PECS)',
        def: 'A parameter your method reads from — it hands you elements. Its door is extends, because everything that comes out is at least the bound.',
      },
      {
        term: 'Consumer (PECS)',
        def: 'A parameter your method writes into — it takes the elements you make. Its door is super, because the bound is at least what you write.',
      },
      {
        term: 'Invariance',
        def: 'The rule that a shelf of DayTrip is not a shelf of Trip, even though every DayTrip is a Trip — parameterized types do not inherit their element subtyping. Ch. 2’s arrays were covariant; generic shelves are invariant.',
      },
      {
        term: 'Generic method',
        def: 'A method that declares its own type parameter — written before the return type — and has it inferred from the call’s argument, so one declaration serves the trail shelf, the member shelf and every shelf besides, in both directions.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'The generic method is the honest answer when one method must work for every type, reading and writing alike. The declaration is small: the type parameter is written before the return type, and the body is written once against it. The club’s own witness is firstOf — a method that returns element 0 of whatever shelf it is handed. Called with the trail shelf it hands back a Trail; called with the member shelf it hands back a Member; and at neither call is a cast written, because the compiler infers the type parameter from the argument and inserts the boundary cast itself. The family of firstOf methods is a compile-time fiction — after erasure there is one method, reading an Object and returning an Object, with the casts living at the call sites.',
  },
  {
    kind: 'algorithm',
    title: 'The generic method — one declaration, every shelf',
    lines: [
      { code: 'static <T> T firstOf(List<T> list) {', note: 'the angle-bracket T declares the type parameter, before the return type' },
      { code: '  return list.get(0);', note: 'whatever T is, element 0 is one of them' },
      { code: '}', note: 'written once — against T, not against any one type' },
      { code: 'Trail k = firstOf(trails);', note: 'T is inferred as Trail — no cast written at the desk' },
      { code: 'Member a = firstOf(members);', note: 'T is inferred as Member — same declaration, second family member' },
    ],
    note: 'javac picks T from the argument at each call — Trail at the first, Member at the second — and inserts the boundary cast at each call site. Unlike a wildcard door, a generic method may read and write both, because T names one specific type for the whole call; the door argument and the boundary cast ride on that one fact.',
  },
  {
    kind: 'para',
    text: 'A type parameter can carry bounds of its own — a declaration that says the type must be a Member and a Permitted signatory, so the body may call the contract’s method on it. The bounds matter twice: at the desk they widen what the body may call, and after erasure they decide what the compiled parameter becomes — a census with its own pinned verdict, taken in the closing section. But before that census, the lesson owes you one last trap: the lie a cast can tell, and how long the program takes to notice.',
  },
  {
    kind: 'heading',
    text: 'The honesty close — pollution, bounds and the bridge',
  },
  {
    kind: 'para',
    text: 'Every danger so far has come from leaving the type argument off. The last one comes from putting it back on — with a cast. Java will let you cast a raw shelf to a parameterized type: the compiler marks the cast unchecked, prints its warning, and emits the cast anyway, because the runtime has no argument to verify against. The cast is a claim the machine cannot check, so the compiler passes the claim through with a note attached. When the claim is false, the falsehood does not surface at the cast — it surfaces later, at an unrelated read, when the compiler’s own inserted boundary cast meets a foreign element. The literature calls the state heap pollution, and the name is exact: the shelf is polluted long before anyone falls ill.',
  },
  {
    kind: 'algorithm',
    title: 'The lying cast — heap pollution, step by step',
    lines: [
      { code: 'List raw = new ArrayList();', note: 'the raw shelf — no argument, the 2004 door' },
      { code: 'raw.add(kalsubai);', note: 'a Trail goes on — honest' },
      { code: 'raw.add(asha);', note: 'a Member goes on — the raw door accepts it: the crime' },
      { code: 'List<Trail> trails = (List<Trail>) raw;', note: 'the LYING cast — a warning, never a runtime check' },
      { code: 'Trail t = trails.get(0);', note: 'survives — by luck: slot 0 holds a Trail' },
      { code: 'Trail u = trails.get(1);', note: 'ClassCastException — HERE, at the read, away from the crime' },
    ],
    note: 'The variable now claims a shelf of Trail while the object underneath is the polluted raw shelf holding a Trail and a Member. The cast line compiles with an unchecked warning — that is the whole complaint — and the failure waits two more lines: the boundary cast inserted at the read meets Asha the Member and refuses, exactly as the 2004 cast did. The crash is at the read, chapters away from the add.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Heap pollution, defined',
    text: 'A variable of a parameterized type naming an object that is not of that type. The lying cast is the usual cause, and the compiler’s warning says unchecked for exactly this reason — no runtime check can exist, because the type argument is erased. The failure, when it comes, is a ClassCastException at an unrelated read: the inserted boundary cast refusing a foreign element. The warning is not noise; it is the only testimony the lie will ever give.',
  },
  {
    kind: 'para',
    text: 'The closing census has two rows, both pinned. Row one: erasure keeps the first bound. The club’s witness is a method that asks whether a member may lead — its type parameter is bounded as a Member first and a Permitted signatory second, and it is called with Asha the Guide, who is both. After erasure the parameter is a Member — the first bound, the one the compiler keeps — while the contract’s method is reached across by an inserted cast. The craft rule follows directly: order the bounds so the type you need most comes first, because every later bound is crossed to, never stored.',
  },
  {
    kind: 'algorithm',
    title: 'The erasure census, row one — the first bound wins',
    lines: [
      { code: 'static <T extends Member & Permitted> boolean mayLead(T m) {', note: 'two bounds: the class first, the contract second' },
      { code: '  return m.canLead();', note: 'canLead is Permitted’s method — the SECOND bound' },
      { code: '}', note: 'the body is written once, against both bounds' },
      { code: 'boolean ok = mayLead(asha);', note: 'Asha the Guide — a Member, and Permitted: both bounds hold' },
      { code: '// after erasure the parameter is Member — the FIRST bound —', note: 'the contract is not in the compiled signature' },
      { code: '// and the call to canLead() crosses to Permitted by an inserted cast', note: 'same mechanism as the boundary cast at a read' },
    ],
    note: 'Asha is the standing witness of 4.1 and 4.2: a Guide — hence a Member — and a signatory of the Permitted contract, so both bounds hold at the call. The erased signature keeps only Member; the crossing to the contract is a cast the compiler writes for you.',
  },
  {
    kind: 'formula',
    name: 'The erasure census — the first bound wins',
    latex: 'T \\text{ extends Member and Permitted} \\;\\longrightarrow\\; \\text{erasure}(T) = \\text{Member}',
    note: 'A type variable with several bounds erases to its FIRST bound — the one the compiled signature keeps. Order the bounds so the type you need most comes first; every later bound is reached across by an inserted cast.',
  },
  {
    kind: 'para',
    text: 'Row two of the census repairs a break you cannot see. When a subclass overrides a method whose parameter came from a parameterized supertype, the two signatures disagree after erasure: your override takes a Trail, the erased supertype method takes an Object, and on paper the override is no longer an override — polymorphism is broken. The compiler repairs its own mess silently: it emits an extra method with the erased signature that forwards to your override, cast in hand. The generated method is named a bridge method, and it is the reason the dispatch verdict of lesson 4.1 still holds inside generic code: a call through the parameterized view crosses the bridge and reaches your override every time.',
  },
  {
    kind: 'algorithm',
    title: 'The erasure census, row two — the bridge method',
    lines: [
      { code: 'class Shelf<T> {', note: 'the club’s own generic shelf, one class for every element type' },
      { code: '  void add(T item) { /* the shelf’s own add */ }', note: 'erases to a method taking an Object' },
      { code: '}', note: '' },
      { code: 'class TrailShelf extends Shelf<Trail> {', note: 'the subclass fixes the type argument to Trail' },
      { code: '  @Override void add(Trail t) { /* log the trail, then add */ }', note: 'your override — parameter Trail' },
      { code: '  // the compiler silently emits the bridge:', note: 'an extra method you never wrote' },
      { code: '  //   void add(Object item) { add((Trail) item); }', note: 'the erased signature, forwarding with a cast' },
      { code: '}', note: '' },
      { code: 'Shelf<Trail> shelf = new TrailShelf();', note: 'the parameterized view over the subclass object' },
      { code: 'shelf.add(kalsubai);', note: 'dispatches to the TrailShelf override — THROUGH the bridge' },
    ],
    note: 'The declared override and the erased supertype method have different signatures, so erasure broke the override; the bridge restores it. You never call the bridge by name and will never see it in your source — but every polymorphic call through the parameterized view crosses it, cast in hand. This is the bridge method named in the chapter’s census.',
  },
  {
    kind: 'para',
    text: 'The ground is now laid for chapter 6, which receives it directly. The collections the club will use every day — the lists, the sets, the maps — are parameterized types, every one of them checked at the door and erased at the machine; the PECS board is how their libraries talk, and the generic method is how the club will write its own helpers over them. And the crash this lesson kept meeting — the ClassCastException at the read — is chapter 5’s first exhibit in the exceptions debate: an unchecked failure the compiler neither requires you to catch nor promises to warn about, priced honestly both ways. One lesson ends; its facts travel.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The honesty, stated plainly',
    text: 'A type argument is a promise between you and the compiler — a promise the runtime never hears. That is not an apology; it is the recorded cost of the 2004 compatibility bet, and once you hold it, every rule stops being trivia and becomes consequence: invariance, because there is no runtime net; the wildcard doors, because each direction must be provable at the desk; the generic method, because a type parameter names what a wildcard can only bound; the inserted casts, because the bytecode is still 2004 bytecode. The compiler checks; the JVM forgets. Say it in one breath, and generics is yours.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club builds the pinned shelves — the trail shelf holding the 3 trails and the member shelf holding the 5 members — and asks each shelf, at runtime, what its class is. What does the program print for the two shelves?',
        options: [
          'Two different classes — each shelf’s runtime class names its own type argument',
          'The same class for both — java.util.ArrayList — because the type argument is erased',
          'The class Object for both — erasure erases the whole shelf down to the root type',
          'Trail for one and Member for the other — the runtime asks the elements what they are',
          'Nothing — the program refuses to run when two parameterized shelves are printed',
        ],
        answer: 1,
        explain: 'The pinned ERASURE VERDICT: both prints read class java.util.ArrayList — the compiler checked two different types, but the JVM never sees the type argument, so both shelves share one erased runtime class. Option 0 fails because no runtime class ever carries the argument — the argument is a compile-time label. Option 2 fails because erasure removes the type argument, not the shelf class — the ArrayList survives, and only its slots carry Object. Option 3 fails because the runtime never asks the elements — a shelf with nothing on it still prints java.util.ArrayList. Option 4 fails because two parameterized shelves coexist without complaint; the shared class is the surprise, not a refusal.',
      },
      {
        q: 'A programmer writes a line that adds Asha — a Member — to the trail shelf, declared as an ArrayList of Trail. What verdict does the toolchain deliver?',
        options: [
          'It compiles and runs; the ClassCastException arrives later, at the read',
          'It compiles, but only with an unchecked warning, like the raw type',
          'It compiles and silently stores Asha as if she were a Trail',
          'It never compiles — the refusal message names the type at the line',
          'It compiles and throws at the add line, when the shelf runs out of room',
        ],
        answer: 3,
        explain: 'The pinned refusal: an add of a Member to a shelf of Trail never compiles — the message reads no suitable method found for add(Member), naming the type at the line, so the bug dies at the desk. Option 0 describes the 2004 shelf of Object, where the add was accepted and a reader’s cast paid the price. Option 1 describes the raw type, which accepts every add and pays only a warning. Option 2 fails because no conversion happens — a Member is never a Trail; the club’s trails and members are unrelated families, and a Trail is not even a Trip. Option 4 fails twice over: shelves grow instead of refusing, and this refusal happens at compile time anyway.',
      },
      {
        q: 'The raw type is the pre-generics form kept alive inside the modern compiler: a List declared with no type argument at all. Which sentence states its pinned verdict honestly?',
        options: [
          'It is illegal since Java 5 — the compiler refuses raw declarations outright',
          'It compiles and is fully type-safe — the compiler still checks every add',
          'It compiles cleanly with no message at all — the compiler simply ignores it',
          'It compiles with a warning — every add is accepted, but reads need no cast',
          'It compiles with a warning — every add is accepted, and every read needs a cast',
        ],
        answer: 4,
        explain: 'The pinned verdict of the raw world: it compiles with a WARNING — the 2004 deal under a modern compiler. The raw door checks nothing, so every add is accepted, Trail or Member alike; and because the raw shelf can promise only Object, every read needs a cast. Option 0 fails because raw types are legal — they are how pre-2004 code keeps running. Option 1 fails because the warning exists precisely because the checks are gone. Option 2 fails because the compiler does speak — the unchecked warning is its testimony. Option 3 is half right and wholly wrong: the read side of the raw shelf hands back Object, so the cast is yours to write.',
      },
      {
        q: 'The club wants one method that accepts BOTH the shelf of DayTrip and the shelf of Expedition — the two Trip subtypes from lesson 4.1. Which parameter declaration does the job under PECS?',
        options: [
          'A List of ? extends Trip — the producer door: both subtypes accepted, reads safe, writes refused',
          'A List of ? super DayTrip — the consumer door: it takes the DayTrip shelf but refuses the Expedition shelf',
          'A List of Trip — the honest element type: any Trip shelf fits, so the subtypes fit too',
          'A raw List with no argument — it accepts everything, including both shelves',
          'A List of ? extends DayTrip — it accepts the DayTrip shelf and every subtype of DayTrip',
        ],
        answer: 0,
        explain: 'The pinned wildcard census: a List of ? extends Trip accepts a List of DayTrip AND a List of Expedition — the producer side — because both element types are at least Trip; reads are safe and writes are refused. Option 1 is the consumer door: it accepts shelves whose element type is a supertype of DayTrip — the DayTrip shelf itself, a Trip shelf, an Object shelf — so the Expedition shelf is refused. Option 2 fails because parameterized types are invariant: a shelf of DayTrip is not a shelf of Trip, so the honest-sounding parameter refuses both callers. Option 3 is true but is the wrong answer: a raw List accepts everything, paying with the warning and the casts — the door this lesson retired. Option 4 fails because the Expedition shelf holds a sibling of DayTrip, not a subtype — only DayTrip’s own family fits that door.',
      },
      {
        q: 'The heap-pollution program: a raw shelf takes a Trail and a Member; a lying cast then claims the raw shelf as a shelf of Trail. Where does the failure finally surface?',
        options: [
          'At the cast — the runtime checks the claim and refuses it there',
          'Later, at an unrelated read — the compiler’s inserted boundary cast meets the Member and throws',
          'Never — the erased shelf carries Object, so every read succeeds',
          'At the second add — the raw shelf refuses a Member once a Trail is aboard',
          'At compile time — the compiler refuses the lying cast outright',
        ],
        answer: 1,
        explain: 'The pinned pollution verdict: the cast to a parameterized type is unchecked — the runtime has no type argument to verify — so the lie compiles with a warning and detonates later, when the boundary cast inserted at a read meets the Member in that slot: a ClassCastException at the read, away from the crime. Option 0 fails because that runtime check cannot exist after erasure. Option 2 fails because the inserted cast at the read is real, and it fails on the foreign element. Option 3 fails because the raw door checks nothing — the Member goes on without complaint. Option 4 fails because the compiler’s only answer to the lying cast is the warning; the cast is legal bytecode, and that is the whole problem.',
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
            q: 'The club runs the erasure-verdict program: the 3-trail shelf and the 5-member shelf are each asked, at runtime, what class they are. Predict both printouts, and say what the compiler knows that the runtime does not.',
            solution: [
              'Take the two declarations of the pinned census: the trail shelf built to hold the 3 trails — Kalsubai at 1,646 m, Harishchandragad at 1,422 m and Rajgad at 1,318 m — and the member shelf built to hold the 5 members of the roster.',
              'So, ask each shelf its class at runtime: both questions reach the same erased machinery, because the type argument never left the compiler’s desk.',
              'Now, read the verdict: both printouts say class java.util.ArrayList — one runtime class for two differently checked shelves.',
              'Check the split of knowledge: the compiler refused the Member at the trail door and typed every read; the runtime knows only the erased class, and the Trail-ness is nowhere in the bytecode.',
              'Hence the two-sided honesty: the checks are real but compile-time only — the JVM never sees the type argument.',
            ],
            answer: 'Both shelves print class java.util.ArrayList — the type argument is erased. The compiler knows the difference; the runtime does not, and cannot.',
          },
          {
            q: 'A new volunteer writes a line that adds Bala — a Member — to the trail shelf. What verdict does the toolchain deliver, in what words, and how does that verdict compare with the same line on a 2004 shelf of Object?',
            solution: [
              'Take the door in question: the trail shelf is declared with the Trail type argument, so its add accepts trails and trails only.',
              'So, the compiler refuses the line before any program runs, and the pinned message names the type at the line: no suitable method found for add(Member).',
              'Now, compare the eras: on the 2004 shelf of Object the same line compiled without a murmur — a Member is an Object — and the failure waited for a reader’s cast, as a ClassCastException at the read.',
              'Check the location of each failure: the modern verdict lands at the desk, attached to the exact line; the old verdict landed at runtime, in somebody else’s code.',
              'Hence the trade this lesson keeps pricing: the parameterized door converts a runtime crash into a compile-time refusal.',
            ],
            answer: 'A compile error — no suitable method found for add(Member), the type named at the line. The 2004 shelf would have compiled it and crashed a reader instead.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Read the boundary cast. The trail shelf holds the 3 trails in order — Kalsubai, Harishchandragad, Rajgad. What does a read of slot 0 hand back, what does the erased class actually return, and who writes the cast that reconciles the two?',
            solution: [
              'Take the shelf as declared: a shelf of Trail, so a read of slot 0 arrives at the desk as a Trail — no cast written by you.',
              'So, look underneath: after erasure the shelf class is java.util.ArrayList, and its read returns Object — the Trail-ness is not in the bytecode.',
              'Now, reconcile the two: the compiler inserts the boundary cast for you, so the read compiles to a checked cast to Trail on the Object that comes back.',
              'Check the census while reading: slot 0 is Kalsubai at 1,646 m, slot 1 is Harishchandragad at 1,422 m, slot 2 is Rajgad at 1,318 m — three trails, each readable without a written cast.',
              'Hence the pinned boundary verdict: the cast never disappeared from the program — it moved from your source into the compiler’s output.',
            ],
            answer: 'The read hands back a Trail at the desk; the erased class returns Object; the compiler writes the checked cast at the boundary.',
          },
          {
            q: 'Route the trip shelves. The club owns the Kalsubai day trip — 500 a seat, 12 seats — and the Harishchandragad expedition — 450 a seat, 10 seats, plus the 2,500 base. Write one method that totals any shelf of trips, and compute both totals.',
            solution: [
              'Take the two trips from lesson 4.1’s census: the day trip costs 500 × 12 = 6,000 and the expedition costs 450 × 10 + 2,500 = 7,000.',
              'So, declare the method against the producer door — a List of ? extends Trip — so it accepts the shelf of DayTrip and the shelf of Expedition alike, reading each element as a Trip.',
              'Now, route both shelves through it: the day-trip shelf totals 6,000 rupees and the expedition shelf totals 7,000 rupees — one method, both callers, no overloading.',
              'Check the census across both shelves: 6,000 + 7,000 = 13,000 — the two trip costs lesson 4.1 pinned, unchanged by the packaging.',
              'Hence the PECS verdict: the producer door buys every Trip-producing shelf and pays for the read side with the write side — no adds are possible through it.',
            ],
            answer: '6,000 rupees from the day-trip shelf, 7,000 from the expedition shelf, 13,000 across both — through one producer door, with every write through the door refused.',
          },
          {
            q: 'The generic-method walk. The club declares a static generic method with its own type parameter — the firstOf method that returns element 0 of whatever shelf it is given. Walk the two calls: the 3-trail shelf and the 5-member shelf. Who infers the type, and where is the cast?',
            solution: [
              'Take the declaration: the type parameter is written before the return type, so the method is one declaration for a whole family of calls, not one per shelf.',
              'So, call it with the 3-trail shelf: the compiler infers Trail from the argument — the shelf is a shelf of Trail — and the call site hands back a Trail with no cast written.',
              'Now, call it with the 5-member shelf: the same declaration serves, the compiler infers Member, and again no cast is written at the desk.',
              'Check the erasure beneath: the compiled method is the single erased form — it reads an Object — and each call site carries the compiler-inserted boundary cast, Trail at one, Member at the other.',
              'Hence the census: inference at the call, the cast at the boundary, and one declaration serving every shelf the club owns.',
            ],
            answer: 'The compiler infers the type from the argument — Trail for the trail shelf, Member for the member shelf — and the cast lives at the boundary, inserted by the compiler at each call site.',
            figures: [
              {
                caption: 'The generic-method walk. One declaration — the type parameter written before the return type — serves both shelves: the call with the 3-trail shelf infers Trail, the call with the 5-member shelf infers Member, and each call site carries the compiler-inserted boundary cast. Under erasure the method is a single erased form that reads an Object; the family of methods is a compile-time fiction.',
                svg: jav43FirstOfSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The heap-pollution trace. A raw shelf takes the Kalsubai Trail and then Asha the Member; a lying cast then claims the raw shelf as a shelf of Trail. Trace every verdict — each add, the cast, and both reads — and say exactly where the failure surfaces and why.',
            solution: [
              'Take the raw shelf first: the raw door checks nothing, so the add of the Kalsubai Trail and the add of Asha the Member are both accepted without complaint — the second add is the crime.',
              'So, the lying cast compiles — but only with a warning: the cast to a parameterized type is unchecked, because the runtime has no type argument to verify against.',
              'Now, read slot 0: the compiler’s inserted boundary cast to Trail runs against the Kalsubai Trail and survives — by luck, not by check.',
              'Check the read of slot 1: the same inserted cast meets Asha the Member and refuses — the ClassCastException surfaces here, at the read, lines away from the add that armed it.',
              'Hence the pinned pollution verdict: the lie that compiles — the warning is the only complaint, and the crash lands on an innocent reader.',
            ],
            answer: 'Both adds accepted; the cast compiles with an unchecked warning; read 0 survives by luck; read 1 throws the ClassCastException — at the read, far from the crime, because the inserted boundary cast meets the Member.',
            figures: [
              {
                caption: 'The heap-pollution timeline. Five lines of the program, left to right: the raw shelf accepts the Kalsubai Trail (honest) and then Asha the Member (the crime); the lying cast claims a shelf of Trail and earns only an unchecked warning; read 0 survives by luck; read 1 detonates, where the inserted cast meets the Member. The failure lands at the read, two lines and one cast away from the add that armed it.',
                svg: jav43PollutionSvg(),
              },
            ],
          },
          {
            q: 'The erasure census, both rows. First: a generic method declares its type parameter with two bounds — the Member class first, then the Permitted contract — and is called with Asha the Guide. Which bound survives erasure, and how is the contract’s method reached? Second: a TrailShelf subclass overrides the add of its parameterized Shelf superclass. What does the compiler emit to repair the override, and what is it called?',
            solution: [
              'Take the bounded declaration: the type parameter carries Member first and Permitted second, and Asha the Guide satisfies both — a Guide is a Member, and the Guide of lesson 4.2 is a Permitted signatory.',
              'So, apply the census: erasure keeps the FIRST bound — the erased parameter is a Member, not a Permitted and not an Object.',
              'Now, reach for the contract’s method: canLead is declared by Permitted, not Member, so the compiler inserts a cast to Permitted at the call — the second bound is crossed to, never stored.',
              'Check the second row: the subclass override takes a Trail parameter while the erased superclass method takes an Object — the signatures no longer match, and polymorphism is broken on paper.',
              'Hence the bridge: the compiler silently emits a compiler-generated bridge method with the erased signature that forwards, cast in hand, to your override — and every dispatch through the parameterized view crosses it.',
            ],
            answer: 'Erasure keeps the first bound — Member — and crosses to Permitted by an inserted cast; the broken override is repaired by a compiler-generated bridge method with the erased signature, forwarding with a cast.',
          },
        ],
      },
    ],
  },
]
