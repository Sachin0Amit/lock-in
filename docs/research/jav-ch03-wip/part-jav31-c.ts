import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE CONSTRUCTOR CENSUS: three doors into one room — */
/* the 3-arg chains to the 6-arg with this(...), the no-arg chains     */
/* through the 3-arg; every door ends in the one room.                 */
/* ------------------------------------------------------------------ */

function jav31CensusSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 410" role="img" aria-label="The constructor census: three doors into one room. Door one, the full form: new Member with six arguments — Asha, 34, Pune, tier G, 2,400, 412 — and it enters the room directly. Door two, the newcomer form: new Member with three arguments — Farid, 26, Pune — and its single statement calls this with the trekker tier letter and zeros for fee and km, entering the same room. Door three, the blank form: new Member with no arguments — it calls this with Newcomer, 18, Pune, chaining through door two and onward into the same room. The one room is the 6-arg constructor body, the only place all six fields are assigned, where the shared counter is incremented. Every door ends in the one room — one initialization path, never duplicated.">`)
  parts.push(`<defs><marker id="jav31cBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<defs><marker id="jav31cViolet" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<defs><marker id="jav31cAmber" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#d97706"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the constructor census — three doors, one room</text>`)
  // door 1 — the full form
  parts.push(`<rect x="24" y="48" width="320" height="84" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="184" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">DOOR 1 · the full form</text>`)
  parts.push(`<text x="184" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">new Member("Asha", 34, "Pune",</text>`)
  parts.push(`<text x="184" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">'G', 2400, 412)</text>`)
  // door 2 — the newcomer form
  parts.push(`<rect x="24" y="150" width="320" height="84" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="184" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">DOOR 2 · the newcomer form</text>`)
  parts.push(`<text x="184" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">new Member("Farid", 26, "Pune")</text>`)
  parts.push(`<text x="184" y="216" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">chains: this(name, age, city, 'T', 0, 0)</text>`)
  // door 3 — the blank form
  parts.push(`<rect x="24" y="252" width="320" height="84" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="184" y="274" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">DOOR 3 · the blank form</text>`)
  parts.push(`<text x="184" y="298" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">new Member()</text>`)
  parts.push(`<text x="184" y="318" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">chains: this("Newcomer", 18, "Pune")</text>`)
  // the chain arrow from door 3 up into door 2
  parts.push(`<line x1="184" y1="250" x2="184" y2="238" stroke="#d97706" stroke-width="2" marker-end="url(#jav31cAmber)"/>`)
  // the one room
  parts.push(`<rect x="500" y="100" width="276" height="190" rx="10" fill="#1e293b"/>`)
  parts.push(`<text x="638" y="130" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">THE ONE ROOM</text>`)
  parts.push(`<text x="638" y="158" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the 6-arg constructor body</text>`)
  parts.push(`<text x="638" y="180" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the only place all six fields</text>`)
  parts.push(`<text x="638" y="202" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">are assigned · count++ lives here</text>`)
  parts.push(`<text x="638" y="232" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">one path — never duplicated</text>`)
  // arrows into the room
  parts.push(`<line x1="344" y1="108" x2="498" y2="138" stroke="#2563eb" stroke-width="2" marker-end="url(#jav31cBlue)"/>`)
  parts.push(`<text x="426" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#2563eb">direct — six arguments</text>`)
  parts.push(`<line x1="344" y1="192" x2="498" y2="172" stroke="#7c3aed" stroke-width="2" marker-end="url(#jav31cViolet)"/>`)
  parts.push(`<text x="422" y="160" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">this(...) — chained</text>`)
  // law strip
  parts.push(`<rect x="24" y="352" width="752" height="40" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="378" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">every door ends in the one room — one initialization path, never duplicated</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE STATIC COUNTER WALK: the class-level count   */
/* takes one increment per construction: 0 → 5 across the roster.     */
/* ------------------------------------------------------------------ */

function jav31CounterSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 296" role="img" aria-label="The static counter walk. The class Member holds one static field count — a single copy at class level, not present in any object. Five constructions walk it: constructing Asha runs the increment and the counter reads 1; Bala takes it to 2; Chetan to 3; Divya to 4; Esha to 5. The progression runs 0 to 1 to 2 to 3 to 4 to 5 — one increment per construction, the census pinned at 5.">`)
  parts.push(`<defs><marker id="jav31eGray" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#94a3b8"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the static counter — one copy, five constructions</text>`)
  // the class-level counter bar
  parts.push(`<rect x="24" y="44" width="752" height="60" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="48" y="70" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">class Member · static int count</text>`)
  parts.push(`<text x="752" y="70" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">ONE copy — class level</text>`)
  parts.push(`<text x="400" y="90" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">not present in any object — every construction writes the same one</text>`)
  // five construction chips, each writing the one counter
  const walk = [
    { name: 'Asha', reads: 1 },
    { name: 'Bala', reads: 2 },
    { name: 'Chetan', reads: 3 },
    { name: 'Divya', reads: 4 },
    { name: 'Esha', reads: 5 },
  ]
  for (let i = 0; i < walk.length; i++) {
    const x = 40 + i * 146
    const cx = x + 68
    parts.push(`<line x1="${cx}" y1="130" x2="${cx}" y2="106" stroke="#94a3b8" stroke-width="1.5" marker-end="url(#jav31eGray)"/>`)
    parts.push(`<rect x="${x}" y="132" width="136" height="84" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx}" y="158" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${walk[i].name}</text>`)
    parts.push(`<text x="${cx}" y="180" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">count++</text>`)
    parts.push(`<text x="${cx}" y="202" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">counter reads ${walk[i].reads}</text>`)
  }
  // the progression
  parts.push(`<text x="400" y="250" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">0 → 1 → 2 → 3 → 4 → 5</text>`)
  parts.push(`<text x="400" y="280" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">one increment per construction — the census pins it at 5</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE ACCESS BOUNDARY: private fields behind a wall, */
/* getFee() the door reads pass through, the rogue write refused.      */
/* ------------------------------------------------------------------ */

function jav31WallSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 340" role="img" aria-label="The access boundary. The class Member keeps its fields private behind a wall: name, age, city, tier, fee 2,400, km 412. A caller’s read, ledger.getFee(), passes through the accessor door and 2,400 returns. A caller’s write, asha.fee = 0, is refused at the gate — private means no code outside the class may mention the field by name. Private fields plus public accessors plus constructors keep the fee census at 10,400.">`)
  parts.push(`<defs><marker id="jav31fGreen" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<defs><marker id="jav31fRed" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the access boundary — reads at the door, writes refused at the gate</text>`)
  // the caller’s two attempts
  parts.push(`<rect x="24" y="64" width="272" height="84" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="160" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">THE READ</text>`)
  parts.push(`<text x="160" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">ledger.getFee()</text>`)
  parts.push(`<text x="160" y="136" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">→ returns 2,400 — allowed</text>`)
  parts.push(`<rect x="24" y="176" width="272" height="84" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="160" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">THE WRITE</text>`)
  parts.push(`<text x="160" y="224" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">asha.fee = 0</text>`)
  parts.push(`<text x="160" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">→ refused at the gate</text>`)
  // the wall
  parts.push(`<rect x="336" y="48" width="440" height="224" rx="10" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>`)
  parts.push(`<text x="556" y="76" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">class Member — the fields behind the wall</text>`)
  const chips = [
    { x: 356, y: 92, label: 'name' },
    { x: 486, y: 92, label: 'age' },
    { x: 616, y: 92, label: 'city' },
    { x: 356, y: 134, label: 'tier' },
    { x: 486, y: 134, label: 'fee = 2,400' },
    { x: 616, y: 134, label: 'km = 412' },
  ]
  for (const c of chips) {
    const stroke = c.label === 'fee = 2,400' ? '#d97706' : 'none'
    const sw = c.label === 'fee = 2,400' ? 1.5 : 0
    parts.push(`<rect x="${c.x}" y="${c.y}" width="116" height="30" rx="6" fill="#334155" stroke="${stroke}" stroke-width="${sw}"/>`)
    parts.push(`<text x="${c.x + 58}" y="${c.y + 20}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${c.label}</text>`)
  }
  parts.push(`<text x="556" y="190" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">the reader — getFee(): reads pass at the door</text>`)
  parts.push(`<text x="556" y="214" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">the writer — the constructor: the one room</text>`)
  parts.push(`<text x="556" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">no outside line may mention a field by name</text>`)
  // the door and the refusal
  parts.push(`<rect x="330" y="92" width="12" height="28" rx="2" fill="#059669"/>`)
  parts.push(`<line x1="296" y1="106" x2="326" y2="106" stroke="#059669" stroke-width="2" marker-end="url(#jav31fGreen)"/>`)
  parts.push(`<line x1="296" y1="218" x2="322" y2="218" stroke="#dc2626" stroke-width="2" marker-end="url(#jav31fRed)"/>`)
  parts.push(`<line x1="328" y1="212" x2="340" y2="224" stroke="#dc2626" stroke-width="2"/>`)
  parts.push(`<line x1="328" y1="224" x2="340" y2="212" stroke="#dc2626" stroke-width="2"/>`)
  // law strip
  parts.push(`<rect x="24" y="284" width="752" height="40" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">private fields + public accessors + constructors — the fee census stays 10,400</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks31c: Block[] = [
  {
    kind: 'para',
    text: 'Fix the whole constructor census in one plate before this section prices its alternative. Three doors stand side by side: the full form carrying six arguments, the newcomer form carrying three, the blank form carrying none. The full door enters the room directly; the newcomer door enters through a single this(...) call that inserts the honest defaults; the blank door chains through the newcomer door and onward into the same room. The room itself is the 6-arg body — the only place all six fields are assigned, and the home of the shared counter’s one increment. Every door ends there, and no door duplicates a single assignment.',
  },
  {
    kind: 'figure',
    caption: 'The constructor census. Door 1 — the full form — enters the one room directly with six arguments. Door 2 — the newcomer form — chains with this(...), inserting the trekker tier letter and zeros for fee and km. Door 3 — the blank form — chains through door 2 with the placeholder facts. The one room holds all six assignments and the counter’s increment: one initialization path, never duplicated.',
    svg: jav31CensusSvg(),
  },
  {
    kind: 'heading',
    text: 'Static factories: naming what gets built',
  },
  {
    kind: 'para',
    text: 'A constructor has one naming problem it can never solve: its name is frozen at the class name, so a call can say THAT a Trail is being built but never WHICH Trail, or from what. The club met the escape already — ch. 2’s date work used LocalDate.now() and LocalDate.of(1999, 12, 31) to obtain objects with no new in sight, and that shape is the static factory: a static method that returns an instance of the class. The craft counsel prices it seriously — consider static factory methods instead of, or alongside, public constructors — and the club’s trail registry is the natural place to try it: Trail.of("Kalsubai", 1646) names what it builds, where a second constructor never could.',
  },
  {
    kind: 'algorithm',
    title: 'The Trail class and its factory — of names what it builds',
    lines: [
      { code: 'public class Trail {', note: 'the trail census: three fields' },
      { code: '  private String name;', note: 'the trail’s name' },
      { code: '  private int altitude;', note: 'in metres — 1,646 for Kalsubai' },
      { code: '  private int fee;', note: 'the permit fee, in rupees' },
      { code: '  public Trail(String name, int altitude, int fee) {', note: 'the full constructor — still here' },
      { code: '    this.name = name;  this.altitude = altitude;  this.fee = fee;', note: 'one room, three assignments' },
      { code: '  }', note: 'construction unchanged' },
      { code: '  public static Trail of(String name, int altitude) {', note: 'the factory — a NAME, not a signature' },
      { code: '    int fee = 400;', note: 'Rajgad’s standard fee' },
      { code: '    if (name.equals("Kalsubai")) fee = 500;', note: 'the pinned schedule' },
      { code: '    else if (name.equals("Harishchandragad")) fee = 450;', note: 'all three trails priced' },
      { code: '    return new Trail(name, altitude, fee);', note: 'the factory may still use the constructor' },
      { code: '  }', note: 'Trail.of("Kalsubai", 1646) — reads as what it builds' },
    ],
    note: 'The factory is a static method — no this, no implicit parameter — that hands back an instance. Nothing about construction changed: the factory DELEGATES to the constructor. What changed is the calling side, where of now says what the call means.',
  },
  {
    kind: 'table',
    caption: 'The factory-name census — the conventional names and what each promises. The list runs longer in the craft literature; these three carry most clubs’ weight.',
    head: ['Name', 'Promises', 'The club’s witness'],
    rows: [
      ['from', 'a type-conversion — one parameter, converted into this type', 'from a saved ledger line, parsed into a Trail'],
      ['of', 'an aggregation — several parameters, combined into this type', 'of("Kalsubai", 1646) — the trail registry call'],
      ['valueOf', 'the verbose twin of from and of', 'valueOf — the same call, spelled out for tradition'],
    ],
  },
  {
    kind: 'para',
    text: 'The wins are priced one at a time, and the first is naming. A class can have only ONE constructor with a given signature; programmers who need two same-shaped doors resort to swapping parameter order, which no caller can ever remember — the craft counsel calls that out as a trap and the factory answers it: two factories with two names, no collision possible. The second win is instance control: a factory is not required to build a new object each call. Boolean.valueOf never creates anything — it hands back one of two pre-built objects — and the club could cache its three standard trails so that two calls of Trail.of("Kalsubai", 1646) name ONE object. A constructor can never make that guarantee: combined with new, it always allocates. The third win is return-type freedom: a factory may return an object of a SUBCLASS of its declared type — the formatting classes hand back a specific formatter through a general factory, hiding the implementing class entirely.',
  },
  {
    kind: 'para',
    text: 'The costs are honest too. A class without public or protected constructors cannot be subclassed — the factory-only class closes that door — and factories hide in documentation where constructors stand out, which is precisely why the naming conventions in the table above exist. The counsel lands in the middle: static factories and constructors both have their uses; understand the trade before reflexively writing public constructors. The club keeps both — the Trail constructor for full control, the factory for the registry call the ledger actually reads.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The builder, named now and built in ch. 8 — the day the parameters multiply',
    text: 'One more shape belongs in this census, named here and fully built in ch. 8: the builder. When a class grows past a handful of parameters — the craft rule of thumb says four or more — telescoping constructor chains stop scaling, and the honest cure is a static member class whose setter-like methods each return the builder, ending in a build method that produces the object. The club’s itinerary is the standing case: an Itinerary built through its builder — Builder("Kalsubai") first, then .date(...), .seats(...) and .fee(...) one call at a time, each returning the builder, and finally .build() — names every fact it supplies, in any order, with no comma-counting. The full pattern — including the immutable objects it protects — is ch. 8’s doorstep; for now, know its name and its reason.',
  },
  {
    kind: 'algorithm',
    title: 'The builder chain — named facts, no telescope',
    lines: [
      { code: 'Itinerary trip = new Itinerary.Builder("Kalsubai")', note: 'the required fact first' },
      { code: '    .date(...)', note: 'each setter-like method returns the builder' },
      { code: '    .seats(...)', note: 'optional facts, named, in any order' },
      { code: '    .fee(...)', note: 'no telescoping, no counting commas' },
      { code: '    .build();', note: 'build() produces the itinerary — ch. 8 owns the pattern' },
    ],
    note: 'The ellipses mark the arguments elided — the shape is the lesson here, not the values. Compare the telescoping alternative: a single constructor with every parameter positional, where two same-typed facts swapped silently produce a wrong-but-compiling call.',
  },
  {
    kind: 'para',
    text: 'Factories and constructors both decide who gets objects, and the club’s registry now has both. The next worry is different: what happens AFTER birth — who may write to an object once it exists. A public fee field would let any line in the program rewrite any member’s dues, and the ledger would never know which line lied. The cure is the access boundary, and it closes the lesson.',
  },
  {
    kind: 'heading',
    text: 'The access boundary: private fields and honest objects',
  },
  {
    kind: 'para',
    text: 'Encapsulation is the boundary, and its Java recipe is short: private instance fields, public accessor methods — getters — and the constructors that set the fields at birth. Private means the only code that may mention a field by its name is code inside the class itself; everything else must knock at a method. Price the alternative honestly: were fee public, one rogue line — asha.fee = 0 — would erase Asha’s 2,400 in a single assignment, and the fee census would read 8,000 instead of 10,400 with no gate, no check and no clue which of a thousand lines wrote it. With fee private and a getFee() accessor, reads pass at the door and return the honest 2,400, while the only legitimate writers are the one room and any mutator the club deliberately writes — and a mutator can check its argument before assigning, a bare public field never can.',
  },
  {
    kind: 'algorithm',
    title: 'The boundary in code — accessors, and the honest toString',
    lines: [
      { code: '  public int getFee() {', note: 'the accessor door — reads pass' },
      { code: '    return fee;', note: 'the value leaves; the field stays inside' },
      { code: '  }', note: 'every field gets one of these' },
      { code: '  public String getName() { return name; }', note: 'the same door for the name' },
      { code: '  public char getTier() { return tier; }', note: 'and for the tier letter' },
      { code: '  public String toString() {', note: 'the honest override' },
      { code: '    return name + " (" + tier + ", " + city + ", " + km + " km)";', note: 'Asha (G, Pune, 412 km)' },
      { code: '  }', note: 'what the ledger actually reads' },
    ],
    note: 'The getters are accessors — they read state without changing it. A mutator, if the club ever writes one, is a method that changes state — and it is where argument checking lives: a setFee that rejects negatives turns corruption into a refused call at the gate.',
  },
  {
    kind: 'para',
    text: 'The null reference is the boundary’s failure mode. A Member variable that has not been constructed yet holds null — it names no object — and calling any method on it throws NullPointerException at run time. The sequence is worth walking once: Member pending; declares a variable that names nothing; pending.getFee() then fails at the call itself, because there is no object to receive it. The failure is a run-time exception, not a compile error, because the compiler cannot in general know whether a variable names an object; since Java 17 the message helpfully names the variable or method that was null, which narrows the hunt. The disciplines are two: construct before use, and when a constructor accepts reference arguments, reject null at the gate — Objects.requireNonNull(name, "The name cannot be null") fails at the door with a message, instead of letting null seep into the object and fail later, far from the cause.',
  },
  {
    kind: 'para',
    text: 'Printing closes the census. Every class inherits from Object, whose toString prints the class name, an at-sign, and the object’s identity hash code in hexadecimal — for one Member that reads Member@1b6d3586. That trailing hex is the identity hash — a label unique to the object for its lifetime, though not its memory address — and it tells the ledger nothing worth knowing. The honest override in the code above returns "Asha (G, Pune, 412 km)" — name, tier, city, km — the form a human reads in one glance. The discipline generalises: every class the club prints gets a toString that says what the object IS, because the default inherited form only says that an object EXISTS.',
  },
  {
    kind: 'table',
    caption: 'The printing census — the same object, printed before and after the override.',
    head: ['The call', 'Prints', 'Why'],
    rows: [
      ['println(asha) — no override', 'Member@1b6d3586', 'Object’s default: class name, at-sign, identity hash in hex'],
      ['println(asha) — with the override', 'Asha (G, Pune, 412 km)', 'the honest form: name, tier, city, km — state, not existence'],
    ],
  },
  {
    kind: 'para',
    text: 'The chapter’s doorstep is now visible. Build two trails from the same facts — new Trail("Kalsubai", 1646, 500) twice — and two objects exist at two addresses; the test t1 == t2 compares references and reads false, however identical the contents. Are they EQUAL? The == operator cannot say; that question belongs to equals, and equals drags hashCode with it — the HashSet proof, the two-bucket bug, and the whole identity-versus-equality craft wait in lesson 3.2. The DBMS shelf walks the same divide in its key/identity work: a primary key NAMES a row, while equality of contents is a separate question entirely — two worlds, one distinction, and the objects chapter owns its Java half.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The collected OCA lens for this lesson',
    text: 'Three question families ride everything above. The constructor-order predict-the-output: walk the ladder aloud — static once, instance initializers, body — and remember that a this(...) construction runs the chained constructor first. The static-versus-instance trivia: one copy at class level against one copy per object, and a static method has no this, so it never touches instance fields. The default-constructor trap: the free no-arg exists only in a class with no declared constructors; one declaration withdraws it. AP CS A asks the same census in its class-and-object units — the shapes differ, the laws do not.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club’s first draft of Member declares exactly one constructor — the full 6-arg door. What happens when the enrolment desk runs new Member()?',
        options: [
          'It compiles and runs: the compiler always supplies a no-argument constructor, whatever else the class declares.',
          'It compiles and runs, with every field at the language defaults — name null, age 0, fee 0, km 0.',
          'It compiles but throws NullPointerException at run time, because the object was built without a constructor.',
          'It does not compile: the free no-argument constructor exists only while a class declares no constructor at all, and declaring the 6-arg door made it vanish.',
          'It compiles and runs the 3-arg constructor instead, quietly passing null and 0 for the missing facts.',
        ],
        answer: 3,
        explain: 'Option 3 is the honest trap: the compiler writes the free no-arg constructor only for a class that declares NO constructor; one declaration of your own — any declaration — withdraws the gift, so new Member() finds no matching door and the compile fails. Option 0 states the law backwards — the gift is conditional, not permanent. Option 1 describes exactly what the FREE constructor would have done — numbers 0, references null — the behaviour is right, but the door no longer exists to produce it. Option 2 invents a run-time failure where the failure is at compile time: the compiler refuses the call before any object exists. Option 4 invents an argument-filling service Java never offers — overloading resolution never invents missing arguments; the signature must match a declared door.',
      },
      {
        q: 'The club adds a class-level counter — private static int count = 0 — incremented by one line in the 6-arg body. After a program constructs the five roster members through that door, what does Member.count read, and why?',
        options: [
          '5 — count is static, ONE copy shared at class level, and each of the five constructions ran the one room where the increment lives, so five increments from 0 land at 5.',
          '1 — the static field is created when the class loads, so only the first construction writes it; the other four write to their own copies.',
          '4 — the counter increments after the object is handed back, so the last construction’s increment never lands.',
          'The program does not compile — a constructor body may assign instance fields but never a static field.',
          '6 — the counter starts at 1 when the class loads, and five constructions carry it to 6.',
        ],
        answer: 0,
        explain: 'Option 0 is the pinned census: a static field is one class-level copy, not present in any object, and because the increment sits in the one room every construction pays it — five increments from 0 land at 5. Option 1 confuses static with per-object: there are no per-object copies of count, and every construction writes the same single field. Option 2 invents a lost increment — the body completes before the reference is returned, so nothing is dropped. Option 3 states a non-rule: a constructor may freely read and write static fields; the restriction runs the other way — a static METHOD cannot touch instance fields. Option 4 is the off-by-one the id-counter patterns plant: this counter is initialised to 0, and five increments give 5, never 6.',
      },
      {
        q: 'The club writes its 3-arg convenience constructor with a single this(...) statement that supplies the trekker tier letter and honest zeros for fee and km. What does the call new Member("Farid", 26, "Pune") actually do?',
        options: [
          'It builds the object directly, assigning the three argument fields and leaving fee and km to Java’s silent field defaults — the six assignments duplicated in the 3-arg body.',
          'It compiles the object half-formed, deferring the tier, fee and km assignments until the first accessor call.',
          'It calls the no-arg constructor first, then runs the 3-arg body over that object.',
          'It is illegal Java — one constructor may never call another.',
          'It calls the 6-arg constructor with the newcomer facts and the honest defaults inserted — so all six fields are assigned on ONE path, in the 6-arg body, with no assignment duplicated anywhere.',
        ],
        answer: 4,
        explain: 'Option 4 is the pinned chain: a constructor whose first statement is this(...) hands its work to the matching constructor of the same class; the 3-arg inserts the honest newcomer defaults and delegates, so the six assignments live in exactly one room. Option 0 describes the duplication the chain exists to prevent — and silent field defaults are no substitute for writing the assignment where a reader can see it. Option 1 invents lazy assignment — every field is settled when construction ends, not at first read. Option 2 invents a detour through the blank-form door; the chain matches the argument list supplied, which is the 6-arg signature. Option 3 states the law backwards — this(...) chaining is precisely the legal, idiomatic way to share one initialization path; languages in the C++ family lack it, Java does not.',
      },
      {
        q: 'The club writes Trail.of("Kalsubai", 1646) instead of a second constructor. What does the static factory buy that a constructor cannot?',
        options: [
          'It is the only way to construct an object without the new operator appearing somewhere in the program.',
          'It runs before the class is loaded, so the trail exists before any code does.',
          'It has a NAME — of says what is built — and it need not build a fresh object each call: it may hand back a cached instance, a control over instances no constructor has.',
          'It is required by the compiler whenever a class has three or more fields.',
          'It constructs the object on the stack instead of the heap, making the trail cheaper.',
        ],
        answer: 2,
        explain: 'Option 2 prices the two wins together: constructors are frozen at the class name — a second same-signature door is impossible without parameter-order tricks — while of names its product; and unlike a constructor, a factory may return a previously built instance, as Boolean.valueOf does, or the club’s cached Kalsubai — control over instances. Option 0 overstates: the new operator still does the allocating inside the factory; the caller avoids writing new, the program does not abandon it. Option 1 invents a load-order power — factories run when the class loads like any static code, never before. Option 3 invents a rule — factories are a design choice at any field count, and the club’s Member thrives on plain constructors. Option 4 invents a memory promise — all objects live on the heap; a factory changes who hands out objects, not where they live.',
      },
      {
        q: 'The club prints a Member object with System.out.println(asha) before overriding toString. What appears, and what is the trailing hex part?',
        options: [
          'Asha (G, Pune, 412 km) — the honest form, printed by every object automatically.',
          'A compile-time error — println does not accept objects.',
          'The six field values in declaration order, separated by commas.',
          'Member@1b6d3586 — the class name, an at-sign, and the object’s identity hash code rendered in hexadecimal.',
          'A blank line — an object with no toString prints nothing.',
        ],
        answer: 3,
        explain: 'Option 3 is the default inheritance: every class extends Object, whose toString prints the class name, an at-sign, and the identity hash code in hexadecimal — a stable label for the object’s lifetime, though not its memory address. Option 0 is what the club wrote once it OVERRODE toString — the honest Asha (G, Pune, 412 km) is a deliberate choice, not a default. Option 1 fails because println accepts any object; it quietly calls toString on it, which is exactly why the default form appears at all. Option 2 invents field-aware printing the language never promised — the default toString does not know the fields exist. Option 4 understates the default — Object’s toString always prints something; it simply says nothing honest about the state.',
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
            q: 'Construct the 2026 roster through the full door, then Farid through the newcomer door — new Member("Farid", 26, "Pune") — then one blank form through the no-arg door. Predict every field of each construction that is not a roster member, and state what the five roster fees total.',
            solution: [
              'Take the doors in turn and read what each supplies before running anything: the full door assigns every field from its six arguments; the newcomer door supplies the honest defaults — the trekker tier letter, fee 0 and km 0 — through this(...); the blank door supplies the placeholder facts and then inherits the same newcomer defaults.',
              'So, Farid: name "Farid", age 26, city "Pune", the trekker tier letter, fee 0 and km 0 — honest, because nothing has been collected and nothing walked.',
              'Now, the blank form: new Member() chains through the newcomer door with the placeholder facts — name "Newcomer", age 18, city "Pune" — and inherits the same defaults, so all six fields are predictable.',
              'Check the roster side: each of the five renewals walks the full door and is born with the filed facts — Asha 34, Pune, G, 2,400, 412 through Esha 31, Delhi, G, 2,400, 301 — six assignments each, all in the one room.',
              'Hence the fee census through the object world: 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 rupees — the ch. 2 pin held exactly — while Farid’s honest 0 and the blank form’s 0 add nothing to it.',
            ],
            answer: 'Farid: "Farid", 26, "Pune", trekker tier, fee 0, km 0. Blank form: "Newcomer", 18, "Pune", trekker tier, fee 0, km 0. The five roster fees total 10,400 rupees — the pin rides the constructors unchanged.',
          },
          {
            q: 'A first draft of the club’s TripLog class declares only one constructor, TripLog(int days). (a) What happens when some desk runs new TripLog()? (b) What did the free constructor do back when the class declared no constructors at all? (c) Write the door that restores the blank form.',
            solution: [
              'Take the draft’s declaration census: exactly one constructor, the int door — which means the class is no longer constructor-free.',
              'So, (a) new TripLog() does not compile: the compiler’s free no-arg constructor exists only while a class declares no constructor at all, and one declaration of your own withdraws the gift.',
              'Now, (b) while the class had no declarations, the free constructor built objects with every field at the language defaults — numbers 0, booleans false, references null.',
              'Check the remedy the club chooses: declare the no-arg door by hand — TripLog() with an empty body — the blank form restored as a real door of the census.',
              'Hence the census holds two doors: the int door and the no-arg door, new TripLog() matches the second, and the compile is restored — the trap priced, the cure written.',
            ],
            answer: '(a) A compile-time failure — the free no-arg constructor vanished with the first declaration. (b) It set every field to the language defaults: numbers 0, booleans false, references null. (c) Declare TripLog() by hand — the blank-form door, restored.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The club adds private static int count = 0 and increments it in the 6-arg body. A program constructs Asha, Bala, Chetan, Divya and Esha through the full door, then Farid through the newcomer door, then one blank form through the no-arg door. (a) Which rung runs once, and when? (b) What does Member.count read at the end? (c) Why can no door dodge the increment?',
            solution: [
              'Take the ladder in order: rung 1 — static field initializers and static blocks — runs ONCE, when the class is first loaded; rungs 2 and 3 — the instance field initializers and the constructor body — run for every construction.',
              'So, rung 1 fires at the first construction, Asha’s, setting the shared count to 0; each of the five roster constructions then pays rungs 2 and 3, and each body’s increment lifts the one counter: 1, 2, 3, 4, 5.',
              'Now, Farid’s newcomer door: its single this(...) statement hands control straight to the 6-arg room, so the increment lands again — 6 — and the blank form follows the same road through the newcomer door: 7.',
              'Check the arithmetic: Member.count reads 7 — the pinned five-member census plus two more constructions, exactly one increment apiece, none lost and none doubled.',
              'Hence no door dodges: the increment lives in the one room every door chains into; a door that bypassed the room would have to duplicate all six assignments elsewhere — the very duplication the census forbids.',
            ],
            answer: '(a) Rung 1 — the static initializers — runs once, at class load, triggered by the first construction. (b) 7: five roster increments (the pinned 5) plus Farid and the blank form. (c) Every door chains into the 6-arg body, where the single increment lives.',
            figures: [
              {
                caption: 'The static counter walk: the class-level count — one copy, not present in any object — starts at 0 and takes one increment per construction; the five roster members lift it 0 → 5, and Farid plus the blank form carry it to 7.',
                svg: jav31CounterSvg(),
              },
            ],
          },
          {
            q: 'The fee field is private with a public getFee() accessor. (a) Why must fee be private — price the corruption if it were public. (b) What exactly does the boundary let through? (c) Where can the fee still legitimately change?',
            solution: [
              'Take the boundary as a wall: private means the only code that may mention asha.fee by name is code inside the Member class itself; everything else must knock at a method.',
              'So, (a) the corruption priced: were fee public, one rogue line — asha.fee = 0 — would drop the fee census from 10,400 to 8,000 in a single assignment, with no gate to refuse it and no clue which of a thousand lines wrote it.',
              'Now, (b) the boundary lets reads pass at the door: ledger.getFee() returns the honest 2,400 — the value leaves, the field stays behind the wall.',
              'Check (c): the legitimate writers are the one room — the constructor body — and any mutator the club deliberately writes, and a mutator can check its argument before assigning; the boundary forbids unvetted change, not change itself.',
              'Hence the encapsulation census holds — private fields, public accessors, constructors — and the fee census stays 10,400, because every write that could move it had to pass a door the club controls.',
            ],
            answer: '(a) A public fee admits unvetted writes — one assignment drops the census 10,400 → 8,000. (b) Reads, through getFee(). (c) The constructor body — the one room — and any validating mutator the club writes.',
            figures: [
              {
                caption: 'The access boundary: the private fields sit behind the wall; getFee() is the door reads pass through, returning 2,400; the rogue write asha.fee = 0 is refused at the gate — the fee census stays 10,400.',
                svg: jav31WallSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The club gives Trail a static factory — Trail.of("Kalsubai", 1646) builds the Kalsubai trail at its standard fee 500 (Harishchandragad 450, Rajgad 400). (a) Name the two wins the factory prices over a constructor. (b) The club then caches its standard trails, so two calls of Trail.of("Kalsubai", 1646) hand back one object — what would == say, and why? (c) Why could a constructor never make that guarantee?',
            solution: [
              'Take the two wins one at a time: naming — the factory’s name, of, says what it builds, where a constructor’s name is frozen at the class name — and instance control — a factory need not build a fresh object per call, but may consult a cache.',
              'So, (b) the two calls name ONE object — the cached Kalsubai — and == on references compares addresses, so the test reads true: same address, same object.',
              'Now, (c) a constructor combined with new ALWAYS allocates a fresh object — every construction is a new address — so two new Trail(...) expressions are two objects however identical their fields, and == must read false.',
              'Check the doorstep this opens: that false is lesson 3.2’s opening fact — two trails with identical content are still two objects — and the question a cache cannot answer for arbitrary trails is what EQUALS should mean, the very next lesson’s business.',
              'Hence the design lesson: factories and constructors differ in who controls instances — the factory may share, the constructor never can — and the club prices that control deliberately rather than by accident.',
            ],
            answer: '(a) Names — of names its product where a constructor cannot; instance control — a factory may return a cached instance. (b) true — both calls name the one cached object, and == compares references. (c) new always allocates: two constructions are two objects, so == reads false.',
          },
          {
            q: 'Predict the output, line by line. Member carries the ladder-annotated census: a static block printing "class loaded", a constructor body ending with count++ and printing "born: " plus the name, and the honest toString. main constructs Divya, then Asha, prints both objects, then prints "count: " + Member.count, and finally calls getFee() on a Member variable that was never constructed.',
            solution: [
              'Take the ladder order first: the static block is rung 1 — it runs ONCE, when the class loads, which the FIRST construction (Divya’s) triggers — so "class loaded" prints before any birth line.',
              'So, the two constructions each print their body line in order — "born: Divya", then "born: Asha" — and each body’s increment lifts the one shared counter: 1, then 2.',
              'Now, the two println calls invoke the honest toString on each object — "Divya (T, Delhi, 154 km)" and "Asha (G, Pune, 412 km)" — the pinned form, not identity-hash labels like Member@1b6d3586.',
              'Check the counter line: "count: 2" — one class-level copy, two increments, read through the class name because no object owns it.',
              'Hence the last line fails at run time: the never-constructed variable holds null — a reference to no object — and calling getFee() on it throws NullPointerException, at the call itself, not at the declaration.',
            ],
            answer: 'class loaded · born: Divya · born: Asha · Divya (T, Delhi, 154 km) · Asha (G, Pune, 412 km) · count: 2 · then NullPointerException at the getFee() call on the null reference.',
          },
        ],
      },
    ],
  },
]
