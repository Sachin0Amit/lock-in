import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE TELESCOPING LADDER: the Trip constructor       */
/* growing 2 → 4 → 6 parameters, the 4-arg call with the two           */
/* ambiguous ints circled and priced.                                 */
/* ------------------------------------------------------------------ */

function jav81TelescopeSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 540" role="img" aria-label="The telescoping ladder. The Trip constructor grows by seasons: the founding season, 2 parameters — trail and seats; the fee season, 4 parameters — trail, fee, seats, guide; the 2026 season, 6 parameters — adding the guide rate and transport. Beside it the 4-argument call — Trip with Kalsubai, 500, 12, Asha — 33 characters, with 500 and 12 circled: the fee, or the seats? Swapped, the call still compiles — a 12-rupee fee and 500 seats — and the total even reads 12 × 500 = 6,000, the same; the compiler checks types, not meanings. The strip: the ambiguity the compiler cannot catch — two ints, either order, both legal; a wrong number, not an error.">`)
  parts.push(`<defs><marker id="jav81tArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the telescoping ladder — the Trip constructor that grew</text>`)
  // rung 1 — 2 parameters
  parts.push(`<rect x="24" y="48" width="396" height="76" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="222" y="72" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">the founding season — 2 parameters</text>`)
  parts.push(`<text x="222" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Trip(String trail, int seats)</text>`)
  parts.push(`<line x1="222" y1="124" x2="222" y2="150" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav81tArrow)"/>`)
  parts.push(`<text x="238" y="142" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">fees and guides arrive</text>`)
  // rung 2 — 4 parameters
  parts.push(`<rect x="24" y="154" width="396" height="92" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="222" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">the fee season — 4 parameters</text>`)
  parts.push(`<text x="222" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Trip(String trail, int fee, int seats,</text>`)
  parts.push(`<text x="222" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">String guide)</text>`)
  parts.push(`<line x1="222" y1="246" x2="222" y2="272" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav81tArrow)"/>`)
  parts.push(`<text x="238" y="264" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the guide rate and transport arrive</text>`)
  // rung 3 — 6 parameters
  parts.push(`<rect x="24" y="276" width="396" height="108" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="222" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">the 2026 season — 6 parameters</text>`)
  parts.push(`<text x="222" y="322" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Trip(String trail, int fee, int seats,</text>`)
  parts.push(`<text x="222" y="340" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">int guideFee, String guide,</text>`)
  parts.push(`<text x="222" y="358" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">String transport)</text>`)
  parts.push(`<text x="222" y="410" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">2 → 4 → 6 — each rung honest, the ladder unreadable</text>`)
  // the ambiguous call panel
  parts.push(`<rect x="436" y="48" width="340" height="340" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="606" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">the 4-argument call — 33 characters</text>`)
  parts.push(`<text x="606" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Trip("Kalsubai", <tspan fill="#d97706" font-weight="600">500</tspan>, <tspan fill="#dc2626" font-weight="600">12</tspan>, "Asha")</text>`)
  parts.push(`<circle cx="546" cy="152" r="27" fill="#e2e8f0" stroke="#d97706" stroke-width="2.0"/>`)
  parts.push(`<text x="546" y="157" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">500</text>`)
  parts.push(`<text x="606" y="157" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#334155">?</text>`)
  parts.push(`<circle cx="666" cy="152" r="27" fill="#e2e8f0" stroke="#dc2626" stroke-width="2.0"/>`)
  parts.push(`<text x="666" y="157" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">12</text>`)
  parts.push(`<text x="606" y="206" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">500 — the fee? or the seats?</text>`)
  parts.push(`<text x="606" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">12 — the seats? or the fee?</text>`)
  parts.push(`<line x1="456" y1="250" x2="756" y2="250" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="606" y="276" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">swapped, it still compiles:</text>`)
  parts.push(`<text x="606" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Trip("Kalsubai", <tspan fill="#dc2626" font-weight="600">12</tspan>, <tspan fill="#d97706" font-weight="600">500</tspan>, "Asha")</text>`)
  parts.push(`<text x="606" y="324" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">a 12-rupee fee and 500 seats</text>`)
  parts.push(`<text x="606" y="348" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the total even reads 12 × 500 = 6,000 — the same</text>`)
  parts.push(`<text x="606" y="372" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the compiler checks types, not meanings</text>`)
  // the law strip
  parts.push(`<rect x="24" y="452" width="752" height="68" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="478" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the ambiguity the compiler cannot catch — two ints, either order, both legal</text>`)
  parts.push(`<text x="400" y="500" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">a wrong number, not an error — the 7.1 lesson echoed at the construction door</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks81b: Block[] = [
  {
    kind: 'heading',
    text: 'The telescoping problem: the constructor that grew',
  },
  {
    kind: 'para',
    text: 'The club’s Trip class was born small, the way classes are. In the founding season it needed two facts — which trail, how many seats — and a two-parameter constructor was exactly the right door: every call read honestly, because two positions are two positions and nobody miscounts two. Trip("Kalsubai", 12) is ambiguous to no one. Then the club grew, and the class grew with it. Fees arrived, so the trail fee became a parameter; guides were booked by name, so the guide became a parameter; the guide’s own rate and the meeting-point transport followed later. Nobody made a bad decision at any single step — every addition was honest — and the class arrived at the 2026 season with a constructor ladder nobody could read.',
  },
  {
    kind: 'para',
    text: 'The ladder has a name, and the name is a warning: the telescoping constructor pattern. Each rung adds one more optional parameter and delegates upward — the 2-arg door inserts a default and calls the 4-arg, the 4-arg inserts its own defaults and calls the 6-arg — until one constructor, at the top, assigns every field. The mechanism works. It compiles, it runs, and the defaults live in exactly one place per rung — precisely the chaining discipline lesson 3.1 taught. What breaks is not the class but the call site, and the call site is where programs are read, reviewed and audited.',
  },
  {
    kind: 'algorithm',
    title: 'The Trip ladder — 2 → 4 → 6, each rung honest, the whole unreadable',
    lines: [
      { code: 'public Trip(String trail, int seats) {', note: 'rung one — the founding season' },
      { code: '  this(trail, DEFAULT_FEE, seats, "none");', note: 'delegates upward, inserting the era’s default fee' },
      { code: '}', note: 'the chain discipline of 3.1, intact' },
      { code: 'public Trip(String trail, int fee, int seats, String guide) {', note: 'rung two — fees and guides arrive' },
      { code: '  this(trail, fee, seats, DEFAULT_GUIDE_FEE, guide, "bus");', note: 'delegates again — four facts now' },
      { code: '}', note: 'still readable, barely' },
      { code: 'public Trip(String trail, int fee, int seats, int guideFee,', note: 'rung three — the 2026 season: six facts' },
      { code: '               String guide, String transport) {', note: 'two lines just to declare it' },
      { code: '  this.trail = trail;  this.fee = fee;  this.seats = seats;', note: 'the one room where every field is set' },
      { code: '  this.guideFee = guideFee;  this.guide = guide;', note: 'the assignments keep going' },
      { code: '  this.transport = transport;', note: 'six fields, six positions, zero names' },
      { code: '}', note: 'the top rung — the class works; the call site is next' },
    ],
    note: 'DEFAULT_FEE and DEFAULT_GUIDE_FEE are the club’s era constants — the exact numbers do not matter to the pattern; what matters is that each rung must insert SOMETHING for every fact it does not take, and the ladder grows by one rung per season. The mechanics are impeccable. The failure is at the call site, and it is next.',
  },
  {
    kind: 'para',
    text: 'Now stand at the call site. The committee books the December Kalsubai walk — the trail fee 500 a seat, 12 seats, the guide Asha — and the program writes the 4-argument call Trip("Kalsubai", 500, 12, "Asha"). Thirty-three characters; two of them ints; none of them names. The compiler reads it perfectly: a String, an int, an int, a String — the types line up, the call compiles, the object is born. The reader gets nothing. Which number is the fee and which the seats? The source cannot say; the documentation must; and the maintenance programmer at two in the morning will not. This is the ambiguity the compiler cannot catch, because the compiler checks types, not meanings — and both orders of the two ints are perfectly typed.',
  },
  {
    kind: 'para',
    text: 'Price the failure mode, because it is worse than unreadable — it is silent. The swapped call Trip("Kalsubai", 12, 500, "Asha") compiles just as cleanly: a String, an int, an int, a String. It books a 12-rupee fee and 500 seats. The manifest is absurd — five hundred trekkers on one Kalsubai dawn — but the money looks right, because multiplication commutes: 12 × 500 = 6,000 = 500 × 12. The itinerary total is 6,000 + 2,400 = 8,400 either way, so even the club’s honest ledger check cannot flag the swap. That is lesson 7.1’s silent wrong number, echoed at the construction door: the program is wrong, the arithmetic agrees with itself, and nothing anywhere raises an exception.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'A wrong number, not an error — the 7.1 echo',
    text: 'Chapter 7’s first lesson priced the arithmetic door’s cruellest property: the wrong number that computes. The telescoping constructor plants the same property at the moment of birth. Swap two same-typed parameters and every tool the platform offers — the compiler, the tests, the totals — stays green, because the types check and the arithmetic commutes. The defence is not vigilance, because vigilance is what failed. The defence is structural: make the wrong call hard to write. First, though, the census owes the classic escape an honest reading, because the obvious fix is a trap of its own.',
  },
  {
    kind: 'figure',
    caption: 'The telescoping ladder. The Trip constructor grows 2 → 4 → 6 parameters as the seasons add facts, each rung honest in itself; beside it, the 4-argument call Trip("Kalsubai", 500, 12, "Asha") — 33 characters — with the two ints circled: which is the fee, which the seats? The swapped call compiles too, and its total even reads the same, because 12 × 500 = 500 × 12.',
    svg: jav81TelescopeSvg(),
  },
  {
    kind: 'para',
    text: 'The obvious escape is to stop putting facts in the parameter list: build the object empty, then set each fact by name. That is the JavaBeans pattern — a no-arg constructor plus a setter per field — and it solves exactly what telescoping could not: the call site becomes setSeats(12) followed by setGuide("Asha"), and every number is named. But the purchase is a trade, and the trade is a bad one. Construction is now spread across many calls, so a half-built Trip is representable — a trail with no seat count, an itinerary with a guide but no fee — and the class can no longer check its invariants once, at the door. Worse, the setters make the class mutable by construction, and lesson 7.3’s whole verdict — the one lesson 8.2 turns into a playbook — is that state which can change after birth must be guarded forever. Telescoping had safety and no names; JavaBeans has names and no safety.',
  },
  {
    kind: 'table',
    caption: 'Three ways to build an object with many facts — the trade each door makes.',
    head: ['The pattern', 'Names at the call site', 'Half-built states', 'The result'],
    rows: [
      ['the telescoping ladder', 'no — positions only', 'impossible — one door, one birth', 'can be immutable — but ambiguous to read'],
      ['the JavaBeans setters', 'yes — every setter names its fact', 'representable — the real danger', 'mutable by construction'],
      ['the builder (next)', 'yes — every parameter named', 'impossible — build() is the one birth', 'immutable at the end'],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'OCA/OCP: recognising the ladder',
    text: 'The examinations ask this as recognition: a class showing constructors of two, four, then six parameters, each delegating to the next — name the pattern (the telescoping constructor), name its danger (positional ambiguity between same-typed parameters), name the recommended cure (a builder, once the parameter count reaches a handful — four or so — especially with optional or identically typed parameters). The swapped-arguments trap is the pinned exam shape: two int parameters, either order legal, the program misbehaving at run time with no exception raised. Learn the table above and the question answers itself.',
  },
  {
    kind: 'heading',
    text: 'The builder walk: every parameter named',
  },
  {
    kind: 'para',
    text: 'The third alternative keeps what each door bought and drops what each cost. A builder is a staging object: the client first creates it, handing it the required facts at its own door; then names every optional parameter at its call site; then calls build() and receives the finished object. The naming comes from the JavaBeans world — each parameter gets its own method. The safety comes from the telescoping world — nothing real exists until build(), so no half-built Trip is ever representable. And the finished object can be immutable, because it is born once, complete, with every field final — the 7.3 recipe arriving as a consequence of the idiom rather than a discipline remembered separately. The club’s itinerary class is the pinned walk.',
  },
  {
    kind: 'algorithm',
    title: 'The TripItinerary builder — the staging object and the one birth',
    lines: [
      { code: 'public final class TripItinerary {', note: 'the finished class — immutable at the end' },
      { code: '  private final String trail;', note: 'final — set once, at birth' },
      { code: '  private final int seats;', note: 'final — no setter will ever exist' },
      { code: '  private final String guide;', note: 'final — the guide booked by name' },
      { code: '  private TripItinerary(Builder b) {', note: 'private — the only way in is through the builder' },
      { code: '    this.trail = b.trail;', note: 'the one room where fields are assigned' },
      { code: '    this.seats = b.seats;', note: 'born once, born complete' },
      { code: '    this.guide = b.guide;', note: 'no invariants to re-check later' },
      { code: '  }', note: '' },
      { code: '  public static final class Builder {', note: 'the staging object — a static member class' },
      { code: '    private final String trail;', note: 'the required fact — at the builder’s door' },
      { code: '    private int seats = 1;', note: 'the honest default: one trekker' },
      { code: '    private String guide = "none";', note: 'the honest default: no guide booked' },
      { code: '    public Builder(String trail) {', note: 'the required parameter cannot be skipped' },
      { code: '      this.trail = trail;', note: '' },
      { code: '    }', note: '' },
      { code: '    public Builder seats(int seats) {', note: 'a named parameter — the 12 is the seats, said' },
      { code: '      this.seats = seats;', note: '' },
      { code: '      return this;', note: 'return the builder itself — chaining' },
      { code: '    }', note: '' },
      { code: '    public Builder guide(String guide) {', note: 'another named parameter' },
      { code: '      this.guide = guide;', note: '' },
      { code: '      return this;', note: 'chaining again' },
      { code: '    }', note: '' },
      { code: '    public TripItinerary build() {', note: 'the one birth' },
      { code: '      return new TripItinerary(this);', note: 'the immutable object, complete' },
      { code: '    }', note: '' },
      { code: '  }', note: '' },
      { code: '}', note: 'the shape to memorise: outer constructor private, methods return the builder, build() is the one birth' },
    ],
    note: 'Validity checks belong where the facts arrive: each builder method may refuse its own bad value, and build() may refuse combinations that are individually legal but jointly absurd. That is the phrase the examinations quote — the invalid states unrepresentable — and it is why the builder can be safer than either escape above.',
  },
  {
    kind: 'algorithm',
    title: 'The pinned walk — the December Kalsubai itinerary',
    lines: [
      { code: 'TripItinerary december = new TripItinerary.Builder("Kalsubai")', note: 'the required fact at the staging door' },
      { code: '    .seats(12)', note: 'the 12 is named: seats' },
      { code: '    .guide("Asha")', note: 'the guide is named: Asha' },
      { code: '    .build();', note: 'the immutable itinerary, born once' },
    ],
    note: 'Read the chain aloud: a new TripItinerary builder for Kalsubai, with seats 12, with guide Asha, build. Every parameter named at its call site, the object immutable at the end — a half-built itinerary is a builder, a different and harmless thing, and a finished itinerary can never go back.',
  },
  {
    kind: 'para',
    text: 'The walk earns its name as a reading exercise. The required fact — the trail — stands at the builder’s own door, where it cannot be forgotten: a builder cannot exist without it. Every optional fact arrives named: .seats(12) cannot be misread as a fee, and .guide("Asha") cannot be misread as a trekker list. The build() call is the single moment of birth, and after it the object is immutable — every field final, no setters anywhere, exactly the 7.3 recipe arriving for free. Compare the walk with the 33-character positional call: the same facts, the same object, and the difference between a program that must be deciphered and a program that reads.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the builder chain and predict the itinerary total',
    steps: [
      'Take the walk door by door. new TripItinerary.Builder("Kalsubai") — the required fact, the trail, at the staging door. Then .seats(12) — the number 12 named as the seats at its own call site. Then .guide("Asha") — the guide named. Then .build() — the one birth: an immutable itinerary with trail Kalsubai, seats 12, guide Asha.',
      'So, the object is born complete: no moment exists at which the itinerary has a trail but no seat count, and none in which Asha is booked against a trail the program never chose. The defaults were honest — one trekker, no guide — and the walk overrode both by name.',
      'Now, the arithmetic, from the club’s rate card. Kalsubai’s trail fee is 500 rupees a seat and the walk carries 12 seats, so the trail side is $500 \\times 12 = 6{,}000$ rupees. Asha guides at the G-tier rate, 2,400 — and $6{,}000 + 2{,}400 = 8{,}400$.',
      'Check the reading against the telescoping call: Trip("Kalsubai", 500, 12, "Asha") computes the same 8,400 — the doors never change the arithmetic — but the builder walk says which number is the fee and which the seats, where the 33 characters said nothing at all.',
      'Hence the honest itinerary total is 8,400 rupees — the trail fee 500 × 12 seats = 6,000, plus the guide fee 2,400 — and every fact in the sum is named at its call site.',
    ],
    answer: 'The walk builds an immutable Kalsubai itinerary — 12 seats, Asha guiding — and the honest total is 500 × 12 + 2,400 = 8,400 rupees.',
  },
  {
    kind: 'equation',
    latex: '500 \\times 12 + 2400 = 8400',
    note: 'The itinerary arithmetic, pinned: the trail fee 500 a seat times 12 seats makes 6,000, and the guide fee 2,400 makes the honest total 8,400. Lesson 8.2 carries this total forward as an immutable — one state, forever, every reader seeing the same 8,400.',
  },
  {
    kind: 'table',
    caption: 'The itinerary the walk produced — every field final, every value named at its call site.',
    head: ['Field', 'Value', 'Named where?'],
    rows: [
      ['trail', 'Kalsubai', 'the Builder’s door — the required fact'],
      ['seats', '12', 'the .seats(12) call site'],
      ['guide', 'Asha', 'the .guide("Asha") call site'],
      ['total (computed)', '8,400 rupees', 'the rate card — 500 × 12 + 2,400'],
    ],
  },
  {
    kind: 'para',
    text: 'The immutability is not decoration; it is the reason the builder exists. An object born complete with final fields has one state forever, can be shared freely, needs no defensive copying on read, and cannot be corrupted by a caller’s careless setter — the full benefits census is lesson 8.2’s opening business, where this same itinerary meets the exposure bug and the with-pattern: a 14-seat variant is not a mutated December walk but a fresh itinerary, 500 × 14 + 2,400 = 9,400 rupees, the old object untouched. And the builder composes with everything this lesson prices: the club could hand the builder a ledger through its own constructor parameter — the dependency-injection verdict below — and the finished itinerary will sit safely in a List of TripItinerary that no list can change.',
  },
  {
    kind: 'para',
    text: 'The census closes the pattern with its honest costs. A builder is verbose — a whole staging class for what telescoping did in three overloaded rungs — and it allocates one extra object per construction, the builder itself, before the real one exists. The professional’s rule of thumb comes from the same ground the pattern does: the builder earns its keep when the parameter count reaches a handful — around four, especially when parameters are optional or identically typed — or when the class is on a trajectory that ends there. Starting with a builder early is cheaper than migrating to one late: the obsolete telescoping rungs, left behind after a migration, stick out exactly like the defaults they once inserted.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Invalid states unrepresentable',
    text: 'The phrase is the builder’s one-line philosophy. A half-built itinerary cannot exist, because the half-built thing is a Builder — a staging object with no totals, no ledger and no meaning yet — and the finished TripItinerary cannot be half-built, because build() is its only door and every field is final behind it. Checks belong where the facts arrive: each builder method may refuse its own bad value, and build() may refuse combinations that are individually legal but jointly absurd. The class does not document "do not build this"; the class makes this unbuildable. That is the difference between a convention and a door.',
  },
]
