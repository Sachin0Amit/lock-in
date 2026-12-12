import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Java Programming - chapter 4 "Inheritance, Interfaces, Generics" (
 * whole-chapter 4-of-4: CS RUN 49, 2026-12-11). The pins engine ALL GREEN
 * 46/46 before any prose: the type machinery on the trek-club world. The
 * roster grows its first subtype — class Guide extends Member (Asha and
 * Esha, 2 of 5, tier G at fee 2,400), the constructor chain traced
 * super("Asha", 34, "Pune", 'G', 2400, 412) FIRST, the Guide body adding
 * leadCount 3; the 20-percent discount 2,400 x 0.8 = 1,920 on both guides;
 * THE DISPATCH VERDICT — Member m = new Guide(...); m.annualFee() runs the
 * Guide override on the actual object; the abstract Trip with DayTrip
 * Kalsubai 500 x 12 = 6,000 and Expedition Harishchandragad 450 x 10 +
 * 2,500 = 7,000. The contracts: Permitted (canLead) and Refundable (the
 * default refundPercent — days 8 giving 100, days 3 giving 50), the
 * diamond of defaults resolved, the functional census (exactly one
 * abstract method), sealed interface Permitted permits Guide, Trekker,
 * MAX_SEATS = 24. Generics with the type-erasure honesty: the ArrayList
 * of Trail (3 trails) and of Member (5 members), THE ERASURE VERDICT (both
 * java.util.ArrayList at runtime — the compiler checks, the JVM forgets),
 * the raw-type warning, PECS, the generic method, the heap pollution. The
 * palette is the DLD slate scheme - the library-wide standard since
 * 2284c81f.)
 *
 * PROVENANCE: ground = cs-jav-cj12e (Horstmann, Core Java 12e vol 1
 * ch.5 'Inheritance' + ch.6 'Interfaces, Lambda Expressions, and Inner
 * Classes' + ch.8 'Generic Programming' - the jav-src extracts) +
 * cs-jav-ej3e (Bloch, Effective Java 3e ch.4-5) + the Eckel polymorphism
 * WHY pole (tij4e ch.8-9). STUDY-NEVER-REPRODUCE absolute: every class,
 * roster, program, output, figure, quiz item and exercise below is OUR
 * OWN, engine-pinned in scripts/pins_jav4.py and closed per-lesson by
 * the Z census (verify-cs-jav-ch04.ts).
 */
// ---------------------------------------------------------------------------
// seat 41 part part-jav41-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE PARENT RUNGS: the ch.3 construction ladder      */
/* drawn with the parent rungs inserted — a Guide construction        */
/* climbs the bloodline first (Object, then Member's field rungs and   */
/* its one room) and only then runs the Guide body.                    */
/* ------------------------------------------------------------------ */

function jav41RungsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 470" role="img" aria-label="The parent rungs — the construction ladder of a Guide object with the parent rungs inserted. Rung zero, Object, the silent ancestor: the implicit super call runs the Object constructor before any Member code. Rung one, Member fields, every object: language defaults, then the field initializers in declaration order — city equals Pune before any room runs. Rung two, the one room, the Member body: the six assignments — name Asha, age 34, city Pune, tier G, fee 2,400, km 412. Rung three, the Guide body, the child runs last, adding leadCount 3. The witness panel traces one construction: the call new Guide with Asha, 34, Pune, 2400, 412 hands its facts to super with the same facts plus the tier letter G, then the Guide body adds leadCount 3 — born, one Guide object with seven fields. The census: 2 of 5 members are Guide objects — Asha and Esha. The law: super first — the parent fields are set before the child body runs; this chains within the class, super chains up the bloodline.">`)
  parts.push(`<defs><marker id="jav41aArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#94a3b8"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the construction ladder — the parent rungs inserted</text>`)
  // rung 0 — Object, the silent ancestor
  parts.push(`<rect x="24" y="44" width="400" height="72" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="224" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">RUNG 0 · OBJECT — the silent ancestor</text>`)
  parts.push(`<text x="224" y="90" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the implicit super() — every chain climbs here first</text>`)
  parts.push(`<text x="224" y="108" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">no class code runs above it</text>`)
  parts.push(`<line x1="44" y1="118" x2="44" y2="132" stroke="#94a3b8" stroke-width="1.5" marker-end="url(#jav41aArrow)"/>`)
  // rung 1 — Member fields
  parts.push(`<rect x="24" y="136" width="400" height="72" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="224" y="160" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">RUNG 1 · MEMBER FIELDS — every object</text>`)
  parts.push(`<text x="224" y="182" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">language defaults, then the field initializers in order</text>`)
  parts.push(`<text x="224" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">city = "Pune" before any room — the 3.1 rung</text>`)
  parts.push(`<line x1="44" y1="210" x2="44" y2="224" stroke="#94a3b8" stroke-width="1.5" marker-end="url(#jav41aArrow)"/>`)
  // rung 2 — the one room
  parts.push(`<rect x="24" y="228" width="400" height="72" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="224" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">RUNG 2 · THE ONE ROOM — Member’s body</text>`)
  parts.push(`<text x="224" y="274" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the six-argument room: name · age · city · tier · fee · km</text>`)
  parts.push(`<text x="224" y="292" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">Asha · 34 · Pune · G · 2,400 · 412</text>`)
  parts.push(`<line x1="44" y1="302" x2="44" y2="316" stroke="#94a3b8" stroke-width="1.5" marker-end="url(#jav41aArrow)"/>`)
  // rung 3 — the Guide body
  parts.push(`<rect x="24" y="320" width="400" height="72" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="224" y="344" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">RUNG 3 · THE GUIDE BODY — the child, last</text>`)
  parts.push(`<text x="224" y="366" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">runs only after super(...) returns</text>`)
  parts.push(`<text x="224" y="384" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">leadCount = 3 — the training rule</text>`)
  // the witness panel
  parts.push(`<rect x="444" y="44" width="332" height="348" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="610" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the witness — one Guide construction</text>`)
  parts.push(`<text x="610" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">new Guide("Asha", 34, "Pune", 2400, 412)</text>`)
  parts.push(`<text x="610" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">first statement: super(...) — the climb</text>`)
  parts.push(`<text x="464" y="142" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">1 · rung 0: the Object constructor runs</text>`)
  parts.push(`<text x="464" y="166" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">2 · rung 1: Member defaults, city = "Pune"</text>`)
  parts.push(`<text x="464" y="190" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">3 · rung 2: the room assigns all six fields</text>`)
  parts.push(`<text x="464" y="214" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">4 · rung 3: the Guide body adds leadCount 3</text>`)
  parts.push(`<text x="464" y="238" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">5 · born — one Guide object, seven fields</text>`)
  parts.push(`<line x1="464" y1="258" x2="756" y2="258" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="610" y="282" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the Guide census</text>`)
  parts.push(`<text x="610" y="304" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">2 of 5 members are Guide objects</text>`)
  parts.push(`<text x="610" y="326" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">Asha · Esha — the tier-G pair</text>`)
  parts.push(`<text x="610" y="356" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the fee field holds 2,400 in both —</text>`)
  parts.push(`<text x="610" y="374" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the discount is an override, not a mutation</text>`)
  // the law strip
  parts.push(`<rect x="24" y="404" width="752" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="426" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">super FIRST — the parent fields are set before the child body runs</text>`)
  parts.push(`<text x="400" y="446" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">this(...) chains within the class · super(...) chains up the bloodline</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks41a: Block[] = [
  {
    kind: 'heading',
    text: 'The roster grows its first subtype',
  },
  {
    kind: 'para',
    text: 'The Sahyadri Trek Club enters the 2026 season with a roster of five members and a decision the committee has been putting off for a year: some members do not merely walk the trails — they lead them. Asha and Esha, the two tier-G members, carry the guide grade, and the paperwork has been quietly dishonest about it: the tier letter G sat in a char column like any other fact, and the lead count lived on a clipboard no program ever saw. This lesson merges that clipboard into the type system. The roster grows its first subtype — a class Guide built out of the class Member — and the chapter of inheritance, interfaces and generics begins here, at one extends clause.',
  },
  {
    kind: 'para',
    text: 'The declaration is one line: class Guide extends Member. The existing class is the superclass — also called the parent class — and the new class is the subclass, the child. The extends keyword states a bloodline: every Guide object is a Member object, with everything a Member has, plus whatever Guide adds. The test reads exactly that way — every guide is a member, so Guide extends Member passes; the reverse would fail, because not every member is a guide. And the census is pinned: of the five 2026 members, exactly two — Asha and Esha, the tier-G pair — are constructed as Guide objects, 2 of 5, while Bala, Chetan and Divya remain plain Member objects of the old six-field shape.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Superclass (parent class)',
        def: 'The class a new class extends. Member is the superclass of Guide; it holds the shared, more general shape — every field and method the children receive.',
      },
      {
        term: 'Subclass (child class)',
        def: 'The class declared with extends. Guide is the subclass of Member: a guide object carries the six Member fields plus its own leadCount — everything a member has, and then some.',
      },
      {
        term: 'extends',
        def: 'The Java keyword that declares the one bloodline. A class extends exactly one parent — the single-inheritance bet of ch. 1 — and inherits every non-private member of it.',
      },
      {
        term: 'Inheritance hierarchy',
        def: 'The family tree of classes joined by extends. This chapter grows two: Member with Guide beneath it, and the abstract Trip with DayTrip and Expedition beneath that.',
      },
      {
        term: 'Substitution principle (the is-a rule)',
        def: 'A subclass object may appear wherever the program expects a superclass object — a Guide may be assigned to a Member variable, passed to a Member parameter, stored in a Member array. The reverse direction is refused without a cast.',
      },
      {
        term: 'The inherited-but-untouchable law',
        def: 'The private members of the parent exist inside every child object, but code in the child class cannot reach them by name — the parent’s public doors are the only way in, and the boundary is inherited along with everything else.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Walk what Guide receives for free. All six Member fields — name, age, city, tier, fee and km — and every non-private method the club ever wrote on Member: the accessors, the honest toString form, the equals and hashCode craft from lesson 3.2. A Guide object therefore carries seven fields: the six parent fields plus its own int leadCount, the number of treks led. Nothing is copied to build this — there is one Member class on the shelf and one Guide class beside it, and each object simply carries both layers of shape. The addition runs one way only: inheritance can add, never remove — a Guide cannot shed its km field or unwrite toString, only add doors and re-price old ones.',
  },
  {
    kind: 'algorithm',
    title: 'The Guide declaration — the first draft',
    lines: [
      { code: 'public class Guide extends Member {', note: 'one line — the whole bloodline' },
      { code: '  private int leadCount;', note: 'the clipboard column, now a field' },
      { code: '', note: '' },
      { code: '  public int getLeadCount() {', note: 'the door the clipboard never had' },
      { code: '    return leadCount;', note: 'a guide may report leads led' },
      { code: '  }', note: '' },
      { code: '}', note: 'no constructor yet — that omission is the next section’s honest trap' },
    ],
    note: 'The child declares only its DIFFERENCES: the added field and its door. Everything else — six fields, accessors, toString, equals — arrives through extends and is not written again. This is the design move inheritance exists for: the general shape lives once, in the parent; the specialisation lives once, in the child.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Inherited, yet untouchable — the private boundary survives the bloodline',
    text: 'The Java specification says private members are “not inherited” by a subclass, and the wording has confused readers for decades. The honest reading: every Guide object HAS the six Member fields — they occupy memory inside it, they hold Asha’s age and fee — but code written inside the Guide class cannot mention them by name. A line like this.fee = 0 in a Guide method does not compile; the boundary the club built in lesson 3.3 is not weakened by extends, it is inherited along with everything else. The child reaches the parent’s private facts only through the parent’s public doors — the accessors, the constructor — or through the super mechanism this lesson builds. What the child gets for free is the behaviour, not the keys.',
  },
  {
    kind: 'para',
    text: 'The two-worlds law of ch. 2 rides into the hierarchy unchanged. A Guide variable still holds a reference, not an object: the declaration Guide g creates a variable that can name a Guide object, new Guide(...) allocates the seven-field object on the heap and returns its reference, and copying the variable copies the reference, never the object. What is new is what the compiler accepts. A Guide reference may be assigned to a Member variable — Member m = new Guide(...) — because every guide is a member, and the compiler enforces the is-a direction at every assignment and every parameter passing. The reverse needs the cast gate of this lesson’s final section, and it needs it for an honest reason: not every member is a guide.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One bloodline, many contracts — the ch. 1 bet pays out',
    text: 'Chapter 1 bet the whole book on Java’s design: ONE bloodline — a class extends exactly one parent, no multiple class inheritance, no diamond of conflicting fields — plus MANY contracts, the implements clause arriving in lesson 4.2, where one class may sign any number of interfaces. This lesson is the first half cashed: Guide extends Member and Member only. The second half — Guide implements Permitted, the canLead contract — is lesson 4.2’s opening move, and the sealed hierarchies of that lesson will enumerate exactly which classes may sign. The Object-Oriented Programming volume on this shelf owns the IDEAS of inheritance and polymorphism; cross-reference it for the concepts. This chapter owns the Java of them — the keywords, the order rules, the dispatch table — and the Java is where the exams live.',
  },
  {
    kind: 'table',
    caption: 'The 2026 roster with its types made honest — two members are Guide objects, three remain plain Member objects, and every object carries the filed 2026 facts.',
    head: ['Member', 'Constructed as', 'Fields carried', 'The 2026 facts'],
    rows: [
      ['Asha', 'a Guide object', 'the six Member fields + leadCount', '34 · Pune · G · fee 2,400 · km 412'],
      ['Bala', 'a Member object', 'the six Member fields', '28 · Nashik · T · fee 1,800 · km 265'],
      ['Chetan', 'a Member object', 'the six Member fields', '41 · Pune · M · fee 2,000 · km 388'],
      ['Divya', 'a Member object', 'the six Member fields', '25 · Delhi · T · fee 1,800 · km 154'],
      ['Esha', 'a Guide object', 'the six Member fields + leadCount', '31 · Delhi · G · fee 2,400 · km 301'],
    ],
  },
  {
    kind: 'para',
    text: 'Notice what has not changed: the fees. Both guides filed at the full guide-year fee 2,400, exactly as the ch. 2 census recorded them, and the roster still totals 10,400 across the five members. Making Asha a Guide object did not re-price anything — yet. The discount is not a fact of the roster; it is a rule of renewal, and rules belong in methods. That distinction — the field holds what was filed, the method computes what is owed — is about to become the single most important line in this chapter, because the next two sections trace first how a Guide object is born, and then how one method call on it is answered.',
  },
  {
    kind: 'heading',
    text: 'The chain traced: super first',
  },
  {
    kind: 'para',
    text: 'The Guide constructor faces a wall the first draft hid: it cannot assign the parent’s private fields. A line like name = name inside the Guide body does not compile — those fields belong to Member, and the boundary keeps the child out. So the child cannot build its parent’s half of the object; it must delegate that entire half to a parent constructor, and Java spells the delegation super. The Guide door the club settles on takes five facts — name, age, city, fee and km — and deliberately no tier argument. The guide grade is not something a caller claims; it is something the class confers, so the Guide constructor itself inserts the tier letter G as it hands the facts upward.',
  },
  {
    kind: 'algorithm',
    title: 'The Guide constructor — five facts in, the tier conferred, super first',
    lines: [
      { code: 'public Guide(String name, int age, String city,', note: 'five facts — the tier letter is not among them' },
      { code: '                int fee, int km) {', note: 'the parent’s six facts minus the grade' },
      { code: '  super(name, age, city, \'G\', fee, km);', note: 'super FIRST — the absolute rule' },
      { code: '  this.leadCount = 3;', note: 'the Guide body runs only after the parent half is finished' },
      { code: '}', note: 'the training rule: 3 qualifying leads from the training season' },
    ],
    note: 'A super(...) call, like the this(...) call of lesson 3.1, must be the first statement of the constructor — no exception. The reason is order: the parent fields are set before the child body runs, so no child ever builds on a half-built parent. The Guide body adds exactly one fact, leadCount 3, and adds it only after the six parent fields exist.',
  },
  {
    kind: 'para',
    text: 'Trace the pinned walk in full, because this is the lesson’s namesake. The call new Guide("Asha", 34, "Pune", 2400, 412) runs the Guide door. Its first statement is super("Asha", 34, "Pune", \'G\', 2400, 412) — the same five facts with the tier letter G inserted — which climbs into Member’s six-argument room, the one room from lesson 3.1, where all six parent fields are assigned: name Asha, age 34, city Pune, tier G, fee 2,400, km 412. Only when that room finishes does the Guide body run, adding leadCount 3. Asha’s Guide object is born finished — seven fields, one breath, parent half first.',
  },
  {
    kind: 'para',
    text: 'Lesson 3.1’s ladder now gains its parent rungs. There, a construction climbed three rungs — static initializers once per class, instance field initializers, the constructor body — and a this(...) call chained to another door of the same class, running the chained constructor first. The super call is the same idea pointed up the bloodline: it chains into the parent’s door, and the parent’s door may chain further. Every class with no declared parent implicitly extends Object, the ancestor of every class, so every construction bottoms out there: Object’s constructor runs first of all, then Member’s field rungs and its room, then the Guide body last. The bodies unwind top-down, ancestor first, the actual class last — and that order is not a convention but a rule the compiler and the JVM both enforce.',
  },
  {
    kind: 'figure',
    caption: 'The parent rungs. A Guide construction climbs the bloodline first: Object’s constructor — the silent ancestor — then Member’s field rungs and the one room, and only then the Guide body adding leadCount 3. The witness panel traces the pinned walk — new Guide("Asha", 34, "Pune", 2400, 412) delegating through super("Asha", 34, "Pune", \'G\', 2400, 412) — and the census: 2 of 5 members are Guide objects, each still holding the filed fee 2,400.',
    svg: jav41RungsSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Trace the Guide construction rung by rung',
    steps: [
      'Take the pinned call first — new Guide("Asha", 34, "Pune", 2400, 412) — and read it as the Guide door: five facts, no tier letter, because the class confers the guide grade itself.',
      'So, the first statement is super("Asha", 34, "Pune", \'G\', 2400, 412): the climb into Member’s six-argument room, where the six parent fields are assigned — name Asha, age 34, city Pune, tier G, fee 2,400, km 412 — the one room from lesson 3.1 doing the parent half of the work.',
      'Now, the Guide body runs last: this.leadCount = 3, the training rule — so the newborn object carries seven fields, and no rung ran out of order: parent first, child last, nothing half-built.',
      'Check the same walk on Esha: new Guide("Esha", 31, "Delhi", 2400, 301) delegates to super("Esha", 31, "Delhi", \'G\', 2400, 301) and then adds leadCount 3 — the same door, the same order, her own facts.',
      'Hence the census: exactly 2 of the 5 roster members are Guide objects — Asha and Esha — and both hold the filed fee 2,400 in the fee field. The guide discount has not touched that field, because the discount is not a mutation of the record; it is an override of the price, and that is the next section’s business.',
    ],
    answer: 'Asha is born through super("Asha", 34, "Pune", \'G\', 2400, 412) with leadCount 3; Esha likewise through super("Esha", 31, "Delhi", \'G\', 2400, 301). Two Guide objects of five members, each seven fields — parent fields set first, child body last.',
  },
  {
    kind: 'table',
    caption: 'The four rungs of one Guide construction — whose rung it is, what runs, and the Asha witness.',
    head: ['Rung', 'Whose', 'What runs', 'The Asha witness'],
    rows: [
      ['0 · the silent ancestor', 'Object', 'the implicit super() — every chain climbs here first', 'the Object constructor runs before any Member code'],
      ['1 · the field rungs', 'Member', 'language defaults, then field initializers in order', 'city = "Pune" before any room — lesson 3.1’s rung 2'],
      ['2 · the one room', 'Member', 'the six-argument constructor body', 'Asha · 34 · Pune · G · fee 2,400 · km 412'],
      ['3 · the child body', 'Guide', 'the Guide constructor body, after super returns', 'leadCount = 3 — the training rule'],
    ],
  },
  {
    kind: 'para',
    text: 'One question is deliberately still open, and it is the trap that has caught every Java programmer at least once. What happens when a Guide constructor writes no super call at all? The compiler does not refuse the omission — it quietly inserts a call of its own, and which door that silent call picks decides whether the program is honest or quietly wrong. The answer, priced on the club’s own census, opens the next section; the section after it asks the question the chain exists to answer — when the roster finally calls annualFee() on a variable declared Member, whose version runs?',
  },
]

// ---------------------------------------------------------------------------
// seat 41 part part-jav41-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE DISPATCH ARROW: a Member variable holds a        */
/* reference to a Guide object on the heap; the call m.annualFee()     */
/* consults Guide's method table and runs the GUIDE override (1,920);  */
/* the parent plate (2,400) is greyed.                                 */
/* ------------------------------------------------------------------ */

function jav41DispatchSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 450" role="img" aria-label="The dispatch verdict, priced on the actual object. Left: a variable plate — Member m, declared type Member, the call m dot annualFee, one call and the question of which plate answers. Center: the heap card — a Guide object, actual type Guide, name Asha, age 34, Pune, tier G, fee 2,400, km 412, leadCount 3 the Guide addition, seven fields in one object. The variable names the object. Right, top: the parent plate, Member dot annualFee, returns 2,400 — greyed, inherited but not the one that runs. Right, bottom: the Guide override plate — the Override annotation, the body super dot annualFee times 80 divided by 100, returns 1,920 — this one runs. The dispatch arrow goes from the Guide object to the override plate. Below: Guide’s method table, built when the class loads — annualFee points at the Guide override, getLeadCount points at the Guide door, getFee and toString still point at Member’s versions, equals Object points at Guide’s which calls super first. The law: the call prices on the actual object; the declared type only decides what compiles; super dot annualFee is the one door that consults the parent’s plate.">`)
  parts.push(`<defs><marker id="jav41bBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<defs><marker id="jav41bGreen" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<defs><marker id="jav41bGrey" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#94a3b8"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the dispatch verdict — priced on the actual object</text>`)
  // the variable plate
  parts.push(`<rect x="24" y="72" width="224" height="120" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="136" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">Member m</text>`)
  parts.push(`<text x="136" y="120" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">declared type: Member</text>`)
  parts.push(`<text x="136" y="142" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">m.annualFee()</text>`)
  parts.push(`<text x="136" y="164" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">one call — which plate answers?</text>`)
  parts.push(`<line x1="248" y1="132" x2="292" y2="132" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav41bBlue)"/>`)
  parts.push(`<text x="270" y="118" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="2">names</text>`)
  // the heap card — the actual object
  parts.push(`<rect x="296" y="56" width="240" height="200" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="416" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">a Guide object</text>`)
  parts.push(`<text x="416" y="104" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">actual type: Guide</text>`)
  parts.push(`<text x="416" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">name Asha · age 34 · Pune</text>`)
  parts.push(`<text x="416" y="150" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">tier G · fee 2,400 · km 412</text>`)
  parts.push(`<text x="416" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">leadCount 3 — the Guide addition</text>`)
  parts.push(`<text x="416" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">seven fields, one object</text>`)
  // the parent plate — greyed
  parts.push(`<rect x="560" y="64" width="216" height="88" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  parts.push(`<text x="668" y="90" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#94a3b8">Member.annualFee()</text>`)
  parts.push(`<text x="668" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">returns 2,400</text>`)
  parts.push(`<text x="668" y="134" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">greyed — inherited, not chosen</text>`)
  parts.push(`<line x1="536" y1="100" x2="556" y2="100" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#jav41bGrey)"/>`)
  // the override plate — the one that runs
  parts.push(`<rect x="560" y="184" width="216" height="96" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="2.0"/>`)
  parts.push(`<text x="668" y="210" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">Guide.annualFee() — @Override</text>`)
  parts.push(`<text x="668" y="232" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">super.annualFee() * 80 / 100</text>`)
  parts.push(`<text x="668" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">returns 1,920 — this one runs</text>`)
  parts.push(`<line x1="536" y1="216" x2="556" y2="216" stroke="#059669" stroke-width="2.0" marker-end="url(#jav41bGreen)"/>`)
  // the method table strip
  parts.push(`<rect x="24" y="288" width="752" height="88" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">Guide’s method table — built when the class loads</text>`)
  parts.push(`<rect x="36" y="322" width="168" height="44" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="120" y="340" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">annualFee()</text>`)
  parts.push(`<text x="120" y="358" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">→ Guide’s override</text>`)
  parts.push(`<rect x="216" y="322" width="168" height="44" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="300" y="340" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">getLeadCount()</text>`)
  parts.push(`<text x="300" y="358" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">→ Guide’s own door</text>`)
  parts.push(`<rect x="396" y="322" width="168" height="44" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="480" y="340" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">getFee() · toString()</text>`)
  parts.push(`<text x="480" y="358" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">→ Member’s versions</text>`)
  parts.push(`<rect x="576" y="322" width="168" height="44" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="660" y="340" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">equals(Object)</text>`)
  parts.push(`<text x="660" y="358" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">→ Guide’s, super first</text>`)
  // the law strip
  parts.push(`<rect x="24" y="392" width="752" height="44" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="410" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the call prices on the ACTUAL object · the declared type only decides what compiles</text>`)
  parts.push(`<text x="400" y="428" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">super.annualFee() — the one door that consults the parent’s plate</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks41b: Block[] = [
  {
    kind: 'para',
    text: 'Write a Guide constructor with no super call and the compiler writes one for you — an invisible super() as the first statement, invoking the parent’s no-argument constructor. The gift is exactly as conditional as the free constructor of lesson 3.1, and the club’s own census prices both outcomes. Outcome one: the parent HAS a no-argument door — Member does, the blank census form — so the code compiles and the silent call runs it. A first draft of Guide that forgot its super(...) line was thus born, every single time, as a guide named "Newcomer", age 18, city "Pune", tier T, fee 0, km 0 — with leadCount 3 as the only fact the Guide body could still add. The child body cannot repair the damage afterwards: the six parent fields are private, and the boundary keeps the child out.',
  },
  {
    kind: 'para',
    text: 'Outcome two is the compile failure. A parent with no no-argument door — the free no-arg vanishes the moment the parent declares any constructor of its own, exactly as ch. 3 taught — leaves the implicit super() with nothing to call, and the compiler reports that the parent constructor cannot be applied to the given types. Both outcomes teach the same craft answer, the one the club settled on: never rely on the free super(); name the parent door explicitly — super(name, age, city, \'G\', fee, km) — so the reader sees the climb and the compiler checks the match. The free call is a door, not a default; it is honest only when the blank form is genuinely what a newborn child should receive.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The silent blank form — the free super() picks a door you never chose',
    text: 'The trap in one line: a Guide constructor with no super(...) does not build the guide whose facts you passed in — it builds whatever the parent’s blank form builds, and in the club’s census that is "Newcomer", 18, "Pune", tier T, fee 0, km 0. The child body then adds its own facts on top — leadCount 3 — and the program quietly contains a guide named Newcomer with a zero fee. Nothing throws; the wrongness surfaces later, at the first ledger print, as a mystery member nobody enrolled. The rule the club writes on the wall of the hut: every child constructor names its parent door, every time — the explicit super(...) is documentation the compiler checks.',
  },
  {
    kind: 'para',
    text: 'The birth-line genre turns the chain into a standing program. Give the Member room a final line that prints "member: " plus the name; give the Guide body the same shape printing "guide: " plus the name; construct Asha as a Guide. The console answers in two lines — "member: Asha" first, then "guide: Asha" — and that order is the whole chain compressed: the parent’s body runs to completion before the child’s body begins. Reverse the two lines in your prediction and you have reversed the chain itself. The exams ask exactly this, with three and four rungs and an Object-level line at the top; reciting the rungs aloud is the whole technique.',
  },
  {
    kind: 'table',
    caption: 'The two-line birth program — each console line and the rung that printed it.',
    head: ['Console line', 'The rung that printed it'],
    rows: [
      ['member: Asha', 'rung 2 — the Member room, inside super(...), before the child body'],
      ['guide: Asha', 'rung 3 — the Guide body, only after super(...) returned'],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCA lens: constructor order, the standing predict-the-output',
    text: 'The OCA register’s favourite inheritance drill hands you a parent with a printing constructor, a child with another, and asks for the console order. Recite the chain before answering: the implicit or explicit super(...) runs FIRST, the parent body finishes, then the child body — and if the parent itself extends something, keep climbing: Object first, then each ancestor’s body in turn, the actual class last. A close cousin asks what the compiler inserts when you write no super call at all, and the honest answer names the parent’s no-argument door, not “nothing”. The AP CS A inheritance units ask the same census with fewer rungs; the order never changes, only the number of printing bodies.',
  },
  {
    kind: 'heading',
    text: 'Overriding and dispatch: the guide discount',
  },
  {
    kind: 'para',
    text: 'The committee prices the guide grade next: guides renew at a 20 percent discount. Member already owns a renewal-price method — public int annualFee() — which returns the filed fee: 2,400 for a guide year. The Guide class re-prices that method for its own objects, and the move has a name: overriding. An override declares a method with the SAME signature as the parent’s — same name, same parameter list — and the child’s version replaces the parent’s whenever the actual object belongs to the child. The Guide override needs the parent’s price first, so it asks through the parent door — super.annualFee() — and then applies the discount: $2,400 \\times 0.8 = 1,920$.',
  },
  {
    kind: 'algorithm',
    title: 'The renewal price — the parent door and the Guide override',
    lines: [
      { code: '// in Member — the renewal price, the filed fee', note: 'the parent door: 2,400 for a guide year' },
      { code: 'public int annualFee() {', note: 'no parameters — this signature is the contract' },
      { code: '  return fee;', note: 'the filed fact, priced honestly' },
      { code: '}', note: '' },
      { code: '', note: '' },
      { code: '// in Guide — the SAME signature, re-priced', note: 'same name, same empty parameter list — an override' },
      { code: '@Override', note: 'the annotation that verifies: a parent version exists' },
      { code: 'public int annualFee() {', note: 'the guide contract at 20 percent off' },
      { code: '  return super.annualFee() * 80 / 100;', note: '2,400 × 80 = 192,000, ÷ 100 = 1,920 — exact in int' },
      { code: '}', note: 'the discount, computed — never a field rewrite' },
    ],
    note: 'The arithmetic is honest in whole rupees: 2,400 times 80 is 192,000, and dividing by 100 gives exactly 1,920 — the 20 percent discount, $2,400 \\times 0.8 = 1,920$, with no fractions to round. Both guides take it: Asha and Esha each renew at 1,920.',
  },
  {
    kind: 'equation',
    latex: '2400 \\times 0.8 = 1920',
    note: 'The guide discount pinned: both tier-G members renew at 1,920, down 480 each from the filed 2,400 — and the fee field still holds 2,400, because an override computes a price, it does not mutate a record.',
  },
  {
    kind: 'para',
    text: 'Why super.annualFee() and not a bare annualFee()? Because inside the Guide override, a bare annualFee() names the override itself — the call would recurse into itself, stack overflow, program dead. The super keyword is not a reference to an object — you cannot assign it to anything — it is an instruction: run the parent’s version of this method, on this same object. And why not read the fee field directly, fee * 80 / 100? Because fee is private in Member — the boundary survives the bloodline — so the override fetches the filed price through the parent’s public door. Both cautions are one law seen twice: the child reaches the parent’s facts through the parent’s doors, never over the wall.',
  },
  {
    kind: 'para',
    text: 'Overriding and overloading are the two signature moves, and the registers drill the recognition hourly. The SAME signature in a child class — same name, same parameter types, in order — is an override: the parent contract re-priced, one behaviour replacing another wherever the actual object is a child. A DIFFERENT signature — any difference in the parameter list — is an overload: a new door in the census, not a replacement, and the old door keeps working beside it. Lesson 3.1’s three-constructor Member was all overloads — three doors under one roof, chosen by argument list. The return type decides neither: it is not part of the signature, and changing it alone makes neither override nor overload — it makes a compile error.',
  },
  {
    kind: 'table',
    caption: 'The two signature moves — what each one is, and the club witness that prices it.',
    head: ['The move', 'The signature law', 'What it means', 'The club witness'],
    rows: [
      ['Override', 'SAME signature — name and parameter types identical', 'the parent contract re-priced; the child version replaces the parent plate at dispatch', 'Guide.annualFee() over Member.annualFee() — 1,920 over 2,400'],
      ['Overload', 'the name matches, the parameter list differs', 'a new door in the same census; no door is replaced', 'the ch. 3 constructor doors — the 6-arg, the 3-arg, the no-arg Member'],
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: '@Override — the annotation that turns typos into compile errors',
    text: 'Tag the override with @Override and the compiler verifies, on every build, that a parent version with that exact signature exists. Misspell annualFee as annualfee and the annotation converts what would have been a silent new method — a bug that ships — into a compile-time error at the line. The classic trap it defuses: writing public boolean equals(Guide other) inside Guide — a different signature, hence not an override of Object’s equals at all, just a new door nobody reaches through the Object-typed call. With @Override above it, the compile fails on the spot. The house rule is one line: every override carries the annotation, and the OCA register reads it exactly that way.',
  },
  {
    kind: 'para',
    text: 'Now the verdict this chapter is named for. Put a Guide object behind a Member variable — Member m = new Guide("Asha", 34, "Pune", 2400, 412) — and call the price: m.annualFee(). The declared type of m is Member, the actual object on the heap is a Guide, and the question is which version runs. The verdict is pinned: the GUIDE override runs — 1,920, not 2,400 — because a method call on an object is priced on the actual object at run time. The mechanism is dynamic dispatch: the call consults the actual type’s method table, and Guide’s table points annualFee() at the Guide override. This is polymorphism — many shapes behind one variable — and it is the substitution principle paying out: one line of code, m.annualFee(), honest for every member of the roster, whatever the actual class behind the variable.',
  },
  {
    kind: 'figure',
    caption: 'The dispatch arrow. The Member variable m holds a reference to a Guide object — the actual type — and the call m.annualFee() consults Guide’s method table, where annualFee() points at the Guide override returning 1,920. The parent plate, Member.annualFee() returning 2,400, is greyed: inherited, reachable through super, but never the one that runs on a Guide. The table strip shows Guide’s full dispatch table — its re-pointed annualFee(), its own getLeadCount(), the entries still pointing up into Member, and the equals entry that calls super first.',
    svg: jav41DispatchSvg(),
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Override',
        def: 'A same-signature re-declaration of a method in a subclass. Guide.annualFee() replaces Member.annualFee() for every Guide object; the parent version survives, reachable only through super.',
      },
      {
        term: 'Overload',
        def: 'A same-name method with a DIFFERENT parameter list — a new door in the census. The ch. 3 constructor doors were overloads of one another; nothing is replaced, and the compiler picks by argument list.',
      },
      {
        term: 'Dynamic dispatch (late binding)',
        def: 'The run-time rule that selects the method version by the ACTUAL type of the object, not the declared type of the variable. The call m.annualFee() on a Guide behind a Member variable runs the Guide override.',
      },
      {
        term: 'Polymorphism',
        def: 'Many shapes behind one declared type: a Member variable may name a plain Member or any Guide — each call answered by the actual object’s version. One loop, many behaviours.',
      },
      {
        term: 'Method table',
        def: 'The per-class lookup table of signatures and the code that runs, built when the class loads. An override re-points an entry; inherited entries keep pointing into the parent.',
      },
      {
        term: 'Declared type vs actual type',
        def: 'The declared type of the variable against the actual type of the object it names. The compiler checks every call against the declared type; dispatch prices the call on the actual type.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Picture the machinery the verdict runs on. Every class carries a method table — one entry per signature — built when the class loads: Member’s table points annualFee() at Member’s code; Guide’s table inherits a copy of that table and re-points annualFee() at the Guide override, while getFee() and toString() still point up into Member. A call written against the declared type — m.annualFee() — compiles because Member has that door, and at run time consults the actual type’s table. Exactly one arrow escapes the rule: super.annualFee() consults the PARENT’s table, which is how the override reaches the filed 2,400 to discount it in the first place. The table is why adding a new subclass never recompiles the loop that calls it — the new class simply brings its own table.',
  },
  {
    kind: 'para',
    text: 'The verdict earns its keep the moment the roster mixes. Build one array of Member and let it hold the whole club — two Guide constructions and three plain Member constructions — then price the renewals in a single loop. Each pass takes a Member variable m naming one roster object, and each call m.annualFee() is answered by the actual object: 1,920 for Asha’s Guide, 1,800 for Bala, 2,000 for Chetan, 1,800 for Divya, 1,920 for Esha’s Guide. One loop, no instanceof, no branch on the tier letter — dispatch does the sorting. The tier-G letter that once sat in a clipboard column has become a type, and the type now does the work.',
  },
  {
    kind: 'algorithm',
    title: 'The roster loop — one array, two actual classes, one call',
    lines: [
      { code: 'Member[] roster = {', note: 'a Member array — substitution lets Guides sit in it' },
      { code: '  new Guide("Asha", 34, "Pune", 2400, 412),', note: 'a Guide object — 2 of 5, the census' },
      { code: '  new Member("Bala", 28, "Nashik", \'T\', 1800, 265),', note: 'a plain Member object' },
      { code: '  new Member("Chetan", 41, "Pune", \'M\', 2000, 388),', note: 'a plain Member object' },
      { code: '  new Member("Divya", 25, "Delhi", \'T\', 1800, 154),', note: 'a plain Member object' },
      { code: '  new Guide("Esha", 31, "Delhi", 2400, 301),', note: 'a Guide object — the second guide' },
      { code: '};', note: '' },
      { code: '', note: '' },
      { code: 'for (Member m : roster) {', note: 'one loop — no tier branch anywhere' },
      { code: '  System.out.println(m.getName() + " " + m.annualFee());', note: 'priced per actual object — the dispatch verdict' },
      { code: '}', note: 'five lines, two different behaviours' },
    ],
    note: 'The array is declared Member, so the compiler checks every call against Member: getName() and annualFee() both exist there, so the loop compiles. At run time each call consults the actual object’s table — the guides answer through the override, the ordinary members through the parent door.',
  },
  {
    kind: 'table',
    caption: 'The renewal loop’s five lines — each priced on the actual object at run time.',
    head: ['Console line', 'Actual type of the object', 'The verdict'],
    rows: [
      ['Asha 1920', 'Guide', 'the override — $2,400 \\times 0.8 = 1,920$'],
      ['Bala 1800', 'Member', 'the parent door — the filed fee'],
      ['Chetan 2000', 'Member', 'the parent door — the filed fee'],
      ['Divya 1800', 'Member', 'the parent door — the filed fee'],
      ['Esha 1920', 'Guide', 'the override — the same discount'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the dispatch on both guides and predict the fee output',
    steps: [
      'Take the roster as constructed: two Guide objects — Asha behind new Guide("Asha", 34, "Pune", 2400, 412), Esha behind new Guide("Esha", 31, "Delhi", 2400, 301) — and three plain Member objects, Bala, Chetan and Divya.',
      'So, predict each line before running anything: the loop’s m is declared Member, but dispatch prices the call on the actual object — the guides answer through the override at $2,400 \\times 0.8 = 1,920$ apiece, and the three ordinary members answer through the parent door with their filed fees.',
      'Now, write the five lines in array order: Asha 1920, Bala 1800, Chetan 2000, Divya 1800, Esha 1920 — one line per object, no sorting, no tier branch, dispatch doing all the work.',
      'Check the census: the renewal total is 1,920 + 1,800 + 2,000 + 1,800 + 1,920 = 9,440 — against 10,400 at full price, so the guides’ combined saving is 480 + 480 = 960, the 20 percent discount priced twice.',
      'Hence the pinned field note: both Guide objects still hold fee 2,400 in the fee field — the override computes a price, it does not rewrite the record. A call to getFee() on a guide reports 2,400; a call to annualFee() on the same object reports 1,920; both answers are honest because they answer different questions.',
    ],
    answer: 'The console prints Asha 1920, Bala 1800, Chetan 2000, Divya 1800, Esha 1920; the renewal census is 9,440 — 960 below the 10,400 full-price ledger — and the fee field inside every Guide object still reads 2,400.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The dispatch questions — how the registers ask them',
    text: 'OCA and OCP hand you a mixed array or a re-typed variable and ask which version runs; the answer is always the actual object’s — with three exceptions the exams love: private methods, static methods and final methods bind statically, so the declared type picks and no dispatch happens at all. The second favourite asks what compiles: the compiler checks the call against the DECLARED type, so m.getLeadCount() on a Member variable does not compile even when m names a Guide, because Member has no such door — the cast gate of the next section exists for exactly that case. The AP CS A inheritance units ask the same verdict in plainer clothes: the method that runs is the one on the actual object; the variable’s type decides only what may be written in the source.',
  },
  {
    kind: 'para',
    text: 'The dispatch verdict has one loose thread. Everything so far re-priced a parent method that had an honest body — a filed fee to return. But the committee’s next form, the trip ledger, has no honest parent body at all: a trip’s cost is two different stories depending on the kind of trip, and a parent class that picked either story would be lying for half its children. Java has a form for exactly that — a method declared with a shape and no body — and the abstract walk closes the thread.',
  },
]

// ---------------------------------------------------------------------------
// seat 41 part part-jav41-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE ABSTRACT SHAPE: the Trip plate with the hollow   */
/* cost(), DayTrip and Expedition filling it (6,000 / 7,000), the      */
/* instantiation refused.                                             */
/* ------------------------------------------------------------------ */

function jav41AbstractSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 448" role="img" aria-label="The abstract shape — one declaration, two fillings. Top center, the Trip plate, dashed: abstract class Trip, carrying protected Trail trail and protected int seats, the concrete label method shared by the children, and the hollow cost — abstract int cost, shape without body, a dashed amber outline meaning every child must fill it. Top right, the refusal box: new Trip refused — abstract classes cannot be instantiated. Below left, the DayTrip plate: class DayTrip extends Trip, its cost returns trail dot fee times seats, the day rule fee times seats, the witness Kalsubai 500 times 12 equals 6,000. Below right, the Expedition plate: class Expedition extends Trip, its cost returns trail dot fee times seats plus 2500, the base on top, the witness Harishchandragad 450 times 10 plus 2,500 equals 7,000. The abstract type may name a concrete child. The law: abstract means shape without body; new Trip is refused; every concrete child must fill cost; dispatch through the abstract type runs the child filling.">`)
  parts.push(`<defs><marker id="jav41cArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the abstract shape — one declaration, two fillings</text>`)
  // the Trip plate
  parts.push(`<rect x="200" y="44" width="400" height="132" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="7 4"/>`)
  parts.push(`<text x="400" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">abstract class Trip</text>`)
  parts.push(`<text x="400" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">protected Trail trail · protected int seats</text>`)
  parts.push(`<text x="400" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">String label() — concrete, shared by the children</text>`)
  parts.push(`<rect x="228" y="128" width="344" height="36" rx="6" fill="none" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  parts.push(`<text x="400" y="150" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">abstract int cost() — shape without body</text>`)
  // the refusal box
  parts.push(`<rect x="620" y="64" width="156" height="84" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="698" y="90" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">new Trip(...)</text>`)
  parts.push(`<text x="698" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">compile-time refusal</text>`)
  parts.push(`<text x="698" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">abstract = no objects</text>`)
  // the extends arrows
  parts.push(`<line x1="330" y1="176" x2="226" y2="242" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav41cArrow)"/>`)
  parts.push(`<line x1="470" y1="176" x2="594" y2="242" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav41cArrow)"/>`)
  parts.push(`<text x="400" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="2">the abstract type names a concrete child</text>`)
  // the DayTrip plate
  parts.push(`<rect x="60" y="244" width="330" height="120" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="225" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">class DayTrip extends Trip</text>`)
  parts.push(`<text x="225" y="294" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">int cost() { return trail.fee() * seats; }</text>`)
  parts.push(`<text x="225" y="316" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the day rule — fee × seats</text>`)
  parts.push(`<text x="225" y="344" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">Kalsubai 500 × 12 = 6,000</text>`)
  // the Expedition plate
  parts.push(`<rect x="410" y="244" width="330" height="120" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="575" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">class Expedition extends Trip</text>`)
  parts.push(`<text x="575" y="294" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">int cost() { return trail.fee() * seats + 2500; }</text>`)
  parts.push(`<text x="575" y="316" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the base on top — permits, camp, cook team</text>`)
  parts.push(`<text x="575" y="344" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">Harishchandragad 450 × 10 + 2,500 = 7,000</text>`)
  // the law strip
  parts.push(`<rect x="24" y="380" width="752" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="402" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">abstract = shape without body · new Trip(...) refused · every concrete child must fill cost()</text>`)
  parts.push(`<text x="400" y="422" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">Trip t = new DayTrip(...) — dispatch through the abstract type runs the child’s filling</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE SIGNATURE BENCH: same signature / different   */
/* signature, the override bench and the overload bench side by side.  */
/* ------------------------------------------------------------------ */

function jav41BenchSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 400" role="img" aria-label="The signature bench. Left bench, same signature means override: Member, int annualFee, returning the filed fee 2,400 — and below it Guide, int annualFee, with the Override annotation, re-priced at 2,400 times 0.8 equals 1,920; the same door re-priced, the child version replaces the parent plate in the dispatch table — one door, never two. Right bench, different signatures mean overload: three dark bars — Member with String, int, String, char, int, int, the renewal form; Member with String, int, String, the newcomer form; Member with no arguments, the blank census form — three doors, one class, different parameter lists; a new door, never a replacement. The law: compare the signature — name plus parameter types, in order; identical is an override, anything else is an overload, a new door.">`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the signature bench — same means override, different means overload</text>`)
  // left bench — override
  parts.push(`<rect x="24" y="48" width="372" height="280" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="210" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">SAME signature — OVERRIDE</text>`)
  parts.push(`<rect x="48" y="92" width="324" height="56" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="210" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">Member · int annualFee()</text>`)
  parts.push(`<text x="210" y="134" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">returns the filed fee — 2,400</text>`)
  parts.push(`<rect x="48" y="164" width="324" height="56" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="210" y="186" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">Guide · int annualFee() — @Override</text>`)
  parts.push(`<text x="210" y="206" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">re-priced — 2,400 × 0.8 = 1,920</text>`)
  parts.push(`<text x="210" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the same door, re-priced: the child version</text>`)
  parts.push(`<text x="210" y="264" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">replaces the parent plate in the dispatch table</text>`)
  parts.push(`<text x="210" y="294" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">one door — never two</text>`)
  // right bench — overload
  parts.push(`<rect x="404" y="48" width="372" height="280" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="590" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">DIFFERENT signatures — OVERLOAD</text>`)
  parts.push(`<rect x="428" y="92" width="324" height="44" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="590" y="110" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">Member(String, int, String, char, int, int)</text>`)
  parts.push(`<text x="590" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the renewal — all six facts</text>`)
  parts.push(`<rect x="428" y="146" width="324" height="44" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="590" y="164" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">Member(String, int, String)</text>`)
  parts.push(`<text x="590" y="182" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the newcomer form</text>`)
  parts.push(`<rect x="428" y="200" width="324" height="44" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="590" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">Member()</text>`)
  parts.push(`<text x="590" y="236" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the blank census form</text>`)
  parts.push(`<text x="590" y="268" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">three doors, one class — different parameter lists</text>`)
  parts.push(`<text x="590" y="294" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">a NEW door, never a replacement</text>`)
  // the law strip
  parts.push(`<rect x="24" y="344" width="752" height="44" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="362" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">compare the SIGNATURE — name plus parameter types, in order</text>`)
  parts.push(`<text x="400" y="380" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">identical is an override · anything else is an overload (a new door)</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE DOWNCAST GATE: the instanceof check before    */
/* the cast, the ClassCastException refusal priced on Bala.            */
/* ------------------------------------------------------------------ */

function jav41GateSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 412" role="img" aria-label="The downcast gate — check, then cast. Left: a Member variable m, walked from the roster one member at a time. Center, the gate box, amber: the test m instanceof Guide — true or false, never throws. Upper right, the TRUE branch, green: 2 of 5 pass — Asha and Esha, actual type Guide; the cast Guide g equals Guide m; the lead door opens — leadCount 3. Lower right, the FALSE branch, grey: no cast attempted — Bala, Chetan and Divya are plain Member objects, skipped. Lower center, the rogue path, red: the cast Guide g equals Guide bala with no check — it compiles, being within the bloodline — and at run time the result is ClassCastException, the cast checked against the actual object. The law: instanceof reads false quietly; the unchecked downcast throws ClassCastException; check first, the cast is priced on the actual object at run time.">`)
  parts.push(`<defs><marker id="jav41gBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<defs><marker id="jav41gGreen" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<defs><marker id="jav41gGrey" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<defs><marker id="jav41gRed" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the downcast gate — check, then cast</text>`)
  // the entry box
  parts.push(`<rect x="24" y="64" width="200" height="72" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="124" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">Member m</text>`)
  parts.push(`<text x="124" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the roster, one by one</text>`)
  parts.push(`<line x1="224" y1="100" x2="268" y2="100" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav41gBlue)"/>`)
  // the gate box
  parts.push(`<rect x="276" y="56" width="220" height="88" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="386" y="80" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">THE TEST</text>`)
  parts.push(`<text x="386" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">m instanceof Guide</text>`)
  parts.push(`<text x="386" y="130" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">true or false — never throws</text>`)
  // the TRUE branch
  parts.push(`<line x1="496" y1="84" x2="548" y2="84" stroke="#059669" stroke-width="2.0" marker-end="url(#jav41gGreen)"/>`)
  parts.push(`<rect x="552" y="48" width="224" height="96" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="664" y="72" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">TRUE — 2 of 5 pass</text>`)
  parts.push(`<text x="664" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Asha · Esha — actual type Guide</text>`)
  parts.push(`<text x="664" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Guide g = (Guide) m;</text>`)
  parts.push(`<text x="664" y="134" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the lead door opens — leadCount 3</text>`)
  // the FALSE branch
  parts.push(`<line x1="496" y1="120" x2="548" y2="200" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav41gGrey)"/>`)
  parts.push(`<rect x="552" y="168" width="224" height="80" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="664" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">FALSE — no cast attempted</text>`)
  parts.push(`<text x="664" y="214" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Bala · Chetan · Divya</text>`)
  parts.push(`<text x="664" y="234" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">plain Member objects — skip</text>`)
  // the rogue path
  parts.push(`<rect x="276" y="200" width="220" height="88" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="386" y="226" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">the rogue cast — no check</text>`)
  parts.push(`<text x="386" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Guide g = (Guide) bala;</text>`)
  parts.push(`<text x="386" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">compiles — within the bloodline</text>`)
  parts.push(`<line x1="496" y1="244" x2="548" y2="296" stroke="#dc2626" stroke-width="1.5" marker-end="url(#jav41gRed)"/>`)
  parts.push(`<rect x="552" y="264" width="224" height="72" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="664" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">ClassCastException</text>`)
  parts.push(`<text x="664" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">at run time — the cast is</text>`)
  parts.push(`<text x="664" y="328" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">checked against the actual object</text>`)
  // the law strip
  parts.push(`<rect x="24" y="356" width="752" height="44" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="374" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">instanceof reads false quietly · the unchecked downcast throws ClassCastException</text>`)
  parts.push(`<text x="400" y="392" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">check first — the cast is priced on the ACTUAL object at run time</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks41c: Block[] = [
  {
    kind: 'heading',
    text: 'The abstract walk: shape without body',
  },
  {
    kind: 'para',
    text: 'The committee’s next form is the trip ledger. Every trip the club runs has a trail and a seat count, but its price is two different stories: a day trip is the trail fee per seat, while an expedition carries a fixed base on top for the permits, the base camp and the cook team. The novice drafts one class Trip with a kind flag and an if inside a single cost() method — and the flag form is exactly the hack this chapter refuses: every new kind of trip would edit the same method forever, and every reader would re-verify all the branches. The object answer is to make Trip the SHAPE — trail, seats, a label — and declare the price as abstract: a method with a declaration and no body, a semicolon where the braces belong. The children own the arithmetic; the parent owns the promise that every child has arithmetic.',
  },
  {
    kind: 'algorithm',
    title: 'The trip ledger — the abstract shape and its two fillings',
    lines: [
      { code: 'public abstract class Trip {', note: 'abstract on the class — the honesty tax for the hollow method' },
      { code: '  protected final Trail trail;', note: 'protected — visible to the children and the package' },
      { code: '  protected final int seats;', note: 'the shared state every kind of trip needs' },
      { code: '  protected Trip(Trail trail, int seats) {', note: 'children construct through this door — super first' },
      { code: '    this.trail = trail;', note: 'the parent half of the object' },
      { code: '    this.seats = seats;', note: 'the chain law, unchanged one level up' },
      { code: '  }', note: '' },
      { code: '  public String label() {', note: 'concrete — an abstract class may carry working methods' },
      { code: '    return trail.name() + " (" + seats + " seats)";', note: 'every child inherits this door ready-made' },
      { code: '  }', note: '' },
      { code: '  public abstract int cost();', note: 'shape without body — the promise every child signs' },
      { code: '}', note: '' },
      { code: '', note: '' },
      { code: 'public class DayTrip extends Trip {', note: 'concrete — it fills the shape' },
      { code: '  public DayTrip(Trail trail, int seats) { super(trail, seats); }', note: 'the parent rungs first, as always' },
      { code: '  @Override public int cost() { return trail.fee() * seats; }', note: 'the day rule — fee × seats' },
      { code: '}', note: '' },
      { code: '', note: '' },
      { code: 'public class Expedition extends Trip {', note: 'concrete — a different filling' },
      { code: '  public Expedition(Trail trail, int seats) { super(trail, seats); }', note: 'the same climb, the same order' },
      { code: '  @Override public int cost() { return trail.fee() * seats + 2500; }', note: 'the base on top — permits, camp, cook team' },
      { code: '}', note: 'two honest fillings of one declared shape' },
    ],
    note: 'Trail is the record of lesson 3.3 — Trail("Kalsubai", 1646, 500) — so trail.fee() reads the standard fee the record carries. The children reach the fields directly because they are protected, and each fills cost() with its own arithmetic; the @Override annotation verifies, on every build, that the parent really declared that door.',
  },
  {
    kind: 'para',
    text: 'Four facts pin the abstract walk. First, a class with an abstract method must itself be declared abstract — the keyword on the class is the price of the hollow one. Second, abstract classes cannot be instantiated: new Trip(...) is a compile-time refusal, because a Trip object would own a cost() with no body to run. Third, a variable of the abstract type is perfectly legal — Trip t = new DayTrip(...) — the variable may name any concrete child, and the substitution principle cashes again one level up. Fourth, every concrete child must fill every abstract method — DayTrip and Expedition each implement cost(), so both are concrete and constructible. An abstract method is a promise; only the children can sign it, and every child that wants to be constructible must.',
  },
  {
    kind: 'figure',
    caption: 'The abstract shape. The Trip plate carries the shared state (protected trail and seats), one concrete method (label), and the hollow cost() — abstract int cost(), drawn with a dashed outline: shape without body, which every concrete child must fill. The refusal box prices the rule: new Trip(...) does not compile. The two children fill the shape differently — DayTrip computes Kalsubai 500 × 12 = 6,000; Expedition computes Harishchandragad 450 × 10 + 2,500 = 7,000 — and a Trip variable may name either.',
    svg: jav41AbstractSvg(),
  },
  {
    kind: 'para',
    text: 'Price the pinned witnesses. The day trip to Kalsubai: the trail fee is 500 and the van holds 12 seats, so the cost is $500 \\times 12 = 6{,}000$. The expedition to Harishchandragad: fee 450 across 10 seats plus the pinned 2,500 base — permits, base camp, the cook team — so the cost is $450 \\times 10 + 2{,}500 = 7{,}000$. And the ledger loop is the dispatch verdict one level up: hold the trips in a Trip array and call cost() on each — the declared type is the abstract shape, the actual objects fill it, and the answers come back 6,000 then 7,000 with no flag anywhere. The parent declares WHAT every trip must answer; only the children know HOW.',
  },
  {
    kind: 'derivation',
    title: 'The cost census priced',
    statement: 'The abstract Trip declares the shape; each concrete child fills it with its own arithmetic. Price the two pinned witnesses from the trail fee and the seat count alone.',
    steps: [
      {
        label: 'DayTrip — the seat product',
        formula: '500 \\times 12 = 6000',
        explanation: 'The day trip prices the Kalsubai trail at its standard fee 500 for each of the 12 seats — the product is the entire cost, nothing added.',
      },
      {
        label: 'Expedition — the seat product first',
        formula: '450 \\times 10 = 4500',
        explanation: 'The expedition starts the same way the day trip does: the Harishchandragad fee 450 across 10 seats.',
      },
      {
        label: 'Expedition — the base on top',
        formula: '4500 + 2500 = 7000',
        explanation: 'Then the fixed 2,500 base rides on top — the permits, the base camp, the cook team — a cost the day trip never carries.',
      },
    ],
    result: 'The DayTrip to Kalsubai costs 6,000 and the Expedition to Harishchandragad costs 7,000 — one abstract declaration, two honest fillings, priced from facts the record already held.',
  },
  {
    kind: 'algorithm',
    title: 'The ledger loop — dispatch through the abstract type',
    lines: [
      { code: 'Trip k = new DayTrip(new Trail("Kalsubai", 1646, 500), 12);', note: 'the abstract type names a concrete child' },
      { code: 'Trip h = new Expedition(new Trail("Harishchandragad", 1422, 450), 10);', note: 'the same shape, a different filling' },
      { code: 'System.out.println(k.label() + " " + k.cost());', note: 'Kalsubai (12 seats) 6000' },
      { code: 'System.out.println(h.label() + " " + h.cost());', note: 'Harishchandragad (10 seats) 7000' },
    ],
    note: 'The calls compile because Trip declares cost() — the compiler checks against the declared type, even an abstract one — and they run because the actual objects fill it. Add a third kind of trip next season and these four lines do not change; that extensibility is the entire point of the abstract shape.',
  },
  {
    kind: 'table',
    caption: 'The trip census — one abstract shape, two concrete fillings, the pinned prices.',
    head: ['The class', 'The cost rule', 'The pinned witness', 'The price'],
    rows: [
      ['DayTrip', 'fee × seats', 'Kalsubai — fee 500, 12 seats', '6,000'],
      ['Expedition', 'fee × seats + 2,500', 'Harishchandragad — fee 450, 10 seats', '7,000'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Abstract class or interface? — the census question the next lesson answers',
    text: 'Trip is an abstract class because it carries STATE — the trail and the seats — plus a concrete method that works on them, and its children extend one bloodline. An interface, lesson 4.2’s subject, carries no state at all: it is a pure contract — canLead, refundPercent — that any class may sign while keeping its own parent, and since Java 8 it may carry default method bodies that implementors inherit. The tools split the work honestly: the abstract class when the children share fields and partial machinery, the interface when unrelated classes share only a promise. The club will use both — Guide extends Member implements Permitted — one bloodline, many contracts; the full census is 4.2’s opening argument.',
  },
  {
    kind: 'heading',
    text: 'The craft close: the cast gate, the equals chain, the protected hook',
  },
  {
    kind: 'para',
    text: 'Dispatch hides the child doors behind the parent variable, and sometimes the club genuinely needs one back. The lead briefing calls getLeadCount() — a door Member does not have — and on a Member variable m that call does not compile, whatever m actually names. The honest recovery is a two-step gate: test, then cast. The test is the instanceof operator — m instanceof Guide reads true exactly when the actual object is a Guide, and it reads false for Bala, Chetan and Divya quietly, without throwing anything, even on a null reference. Only inside the passing branch does the club write the downcast Guide g = (Guide) m — and because the run-time check prices the cast against the actual object, the cast succeeds exactly where the test passed. Since Java 16 the two steps collapse into one honest line — if (m instanceof Guide g) — the check and the cast together.',
  },
  {
    kind: 'algorithm',
    title: 'The gate — the roster walked, the guides briefed, nobody thrown',
    lines: [
      { code: 'for (Member m : roster) {', note: 'one loop over the mixed roster' },
      { code: '  if (m instanceof Guide) {', note: 'the test — honest false, never an exception' },
      { code: '    Guide g = (Guide) m;', note: 'the downcast, safe inside the passing branch' },
      { code: '    System.out.println(g.getName() + " leads " + g.getLeadCount());', note: 'the lead door opens — 3 for both guides' },
      { code: '  } else {', note: 'the false branch — no cast attempted' },
      { code: '    System.out.println(m.getName() + " - no briefing");', note: 'Bala, Chetan, Divya — skipped, not thrown' },
      { code: '  }', note: '' },
      { code: '}', note: 'two members pass — the 2 of 5 census again' },
    ],
    note: 'The gate is the honest form of a cast: the test costs one read of the actual type, and the cast that follows can no longer fail. The pattern form since Java 16 — if (m instanceof Guide g) — makes the safety structural: the variable g exists only where the test has already passed.',
  },
  {
    kind: 'para',
    text: 'Price the gate’s refusal. Cast without testing — Guide g = (Guide) bala; where bala names Bala’s plain Member object — and the program still compiles: the cast is within the bloodline, so the compiler allows a promise that could have been true. At run time the promise is checked against the actual object, Bala is not a Guide, and the JVM throws ClassCastException — uncaught, the program stops at that line. The exception is not the gate failing; it is the gate skipped. And the compiler still guards the far side: a cast between unrelated classes, (String) on a Member reference, is refused at compile time because no object could ever satisfy it. Casts live only inside a bloodline, and inside a bloodline they are promises the run time checks.',
  },
  {
    kind: 'para',
    text: 'The equals craft of lesson 3.2 extends down the hierarchy with one new line. Guide.equals calls super.equals FIRST — the six parent fields compared by Member’s own recipe — and only then adds the child field, leadCount. The order is the whole design: an object that fails as a Member never reaches the Guide-specific line, so the comparison is honest in stages, parent half before child half. The hashCode companion rides the same chain — 31 * super.hashCode() + leadCount — so two equal guides keep equal codes, whatever the parent’s code happens to be: equal objects, equal codes, the inseparability verdict of 3.2 carried down the bloodline. This is the @Override annotation earning its keep twice — on equals, where the exact-class rule keeps the contract symmetric, and on hashCode, where the chain keeps it inseparable.',
  },
  {
    kind: 'algorithm',
    title: 'Guide.equals — the parent fields first, then the guide field',
    lines: [
      { code: '@Override', note: 'verify: Object really declares this door' },
      { code: 'public boolean equals(Object otherObject) {', note: 'the parameter type is Object — non-negotiable' },
      { code: '  if (this == otherObject) return true;', note: 'the identity shortcut' },
      { code: '  if (otherObject == null) return false;', note: 'non-nullity — quiet false' },
      { code: '  if (getClass() != otherObject.getClass()) return false;', note: 'the exact-class rule — symmetry kept' },
      { code: '  if (!super.equals(otherObject)) return false;', note: 'the parent fields FIRST — the six Member facts' },
      { code: '  Guide other = (Guide) otherObject;', note: 'safe — every check above has passed' },
      { code: '  return leadCount == other.leadCount;', note: 'then the guide field — 3 against 3' },
      { code: '}', note: '' },
      { code: '', note: '' },
      { code: '@Override', note: 'the inseparable companion' },
      { code: 'public int hashCode() {', note: 'the SAME chain — parent code first' },
      { code: '  return 31 * super.hashCode() + leadCount;', note: 'equal guides, equal codes — always' },
      { code: '}', note: 'the 3.2 contract kept down the hierarchy' },
    ],
    note: 'A Guide and a plain Member with six identical parent facts are NOT equal — the exact-class rule refuses the pair before any field is read, in both directions. Two Guide objects with identical facts — including leadCount 3 — are equal, and their hash codes agree because both ride the same chain.',
  },
  {
    kind: 'para',
    text: 'The Trip children read trail.fee() and seats directly, and that is the third access level earning its keep. Lesson 3.3’s four-level census ran private, package-private, protected, public; the hierarchy finally gives protected its reason. A protected member is visible to the subclass AND to the package — wider than private, narrower than public — and Trip uses it precisely for inheritance’s sake: the fields are real state every child needs, so private would force a getter into every cost(); public would let any stranger read them. The caution travels with the grant: every protected member is a promise to every future subclass that it will stay, so the honest designer exposes as few as possible. The club exposes two fields and not one more, and a protected METHOD — a hook for the children — is priced the same way: a promise, made sparingly.',
  },
  {
    kind: 'para',
    text: 'The bloodline can also be closed. The final modifier on a class forbids extends — no subclass, ever — and the club uses it exactly where re-pricing would be corruption: the day-trip formula must never be re-derived by some junior class, so DayTrip is final while Trip stays abstract. The pairing is the honest shape of a hierarchy — abstract FORCES extension where extension is the design; final FORBIDS it where certainty is. The platform makes the same call: String is final, so a String reference names a String and nothing but a String; and lesson 3.3’s records are implicitly final — no class may extend the Trail record. A final method is the narrower form: one door frozen, the class still open. Design the hierarchy with intent at both ends: force the promises, seal the certainties.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The chain law’s deepest reason: constructors never call overridables',
    text: 'Why must the parent finish before the child body runs? Run the failure and watch it break. A parent constructor that calls an overridable method dispatches on the actual object — a Guide — so the GUIDE’s version runs while the Guide body has not run yet: leadCount still holds its default 0, and the override reads a half-built object. The rule that prevents this is the chain law itself: the parent body runs before the child body, so no parent constructor may invoke a method a child could override, directly or indirectly. The craft literature states the whole design flat: design and document a class for inheritance, or prohibit inheritance with final — the undocumented middle road, an overridable called from a constructor, is where programs go to die.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The standing exam register for the chain',
    text: 'Four drills carry this lesson’s exam weight. The constructor-order predict-the-output: recite the chain — super first, each ancestor’s body in turn, the actual class last. The override-vs-overload recognition: compare signatures and nothing else — same signature is an override, a different parameter list is an overload, a changed return type alone is a compile error. The abstract refusal: new Trip(...) does not compile — abstract classes declare, children construct, and Trip t = new DayTrip(...) is legal precisely because the variable is not the object. The cast gate: instanceof reads false quietly, the unchecked downcast throws ClassCastException, unrelated casts fail at compile time. The OCA and OCP registers price these four with mixed arrays and printing constructors; the AP CS A inheritance units ride exactly the same rails.',
  },
  {
    kind: 'para',
    text: 'The chapter’s arc is now open. This lesson grew the roster its first subtype, traced the constructor chain to its Object rungs, priced the override and its dispatch verdict, gave the trip ledger its abstract shape, and closed the craft with the cast gate, the super.equals chain, the protected hook and the final seal. Lesson 4.2 signs the contracts — the interfaces Permitted and Refundable, default methods, the diamond of defaults and the sealed census — and lesson 4.3 parameterises the collections, where an ArrayList of Trail and an ArrayList of Member will meet the erasure verdict. The ideas are the Object-Oriented Programming volume’s; the Java of them — the keywords, the orders, the tables — is this book’s, and it all began with one extends clause in Pune.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The desk runs new Guide("Asha", 34, "Pune", 2400, 412). In what order do the pieces of Asha’s Guide object come to exist?',
        options: [
          'The Guide body runs first — leadCount = 3 — and only then does super("Asha", 34, "Pune", \'G\', 2400, 412) fill in the six parent fields.',
          'super("Asha", 34, "Pune", \'G\', 2400, 412) runs FIRST: the six parent fields are assigned in Member’s one room, and only after that room finishes does the Guide body add leadCount 3.',
          'The compiler’s free super() runs instead — Member’s blank form — so the object is born "Newcomer", 18, "Pune", tier T, fee 0, km 0, and leadCount 3 is added afterwards.',
          'All seven fields take their language defaults, and the parent assignments overwrite them only after the Guide body has finished running.',
          'Object’s constructor runs LAST, closing the construction after both the Member body and the Guide body are complete.',
        ],
        answer: 1,
        explain: 'Option 1 is the chain law: an explicit super(...) must be the first statement of the child constructor, so the parent half of the object is complete before the child body runs a single line — the six fields assigned in Member’s room, then leadCount 3 by the training rule. Option 0 reverses the order — the Guide body cannot run first, because its very first statement is the climb. Option 2 describes the silent call the compiler inserts only when NO super is written at all; the pinned call writes one, so the blank form never runs. Option 3 half-describes rung 1 — the language defaults do come first — but the parent assignments are not deferred until after the child body; the room runs before the Guide body, never after it. Option 4 places the ancestor last: Object’s constructor is the FIRST body to run, because every chain bottoms out there before any Member or Guide code.',
      },
      {
        q: 'The desk stores Member m = new Guide("Asha", 34, "Pune", 2400, 412) and prints m.annualFee(). What appears, and why?',
        options: [
          '1,920 — dynamic dispatch prices the call on the ACTUAL object, and that object is a Guide, so the Guide override runs even though the variable is declared Member.',
          '2,400 — the declared type wins: a Member variable can only ever run Member’s version of the method.',
          'A compile-time error — a Member variable cannot call a method on a Guide object.',
          '2,400 followed by 1,920 — the parent version runs first, then the child version, one line each.',
          '9,440 — the single call prices the whole roster’s renewals through the one variable.',
        ],
        answer: 0,
        explain: 'Option 0 is the dispatch verdict: the compiler checks that Member has an annualFee() door — it does — and at run time the call consults the actual type’s method table, where Guide’s entry points at the override returning 1,920. Option 1 states the law backwards — the declared type decides what COMPILES, never which version runs. Option 2 invents a failure: the call compiles precisely because the door exists on Member; the actual object being a Guide makes the call more capable, not illegal. Option 3 invents a both-versions run — an override re-points the entry in the child’s table; the parent version runs only when the child asks for it by name through super. Option 4 confuses one call with the roster loop — 9,440 is the five-call renewal census, not the answer of a single call on one actual object.',
      },
      {
        q: 'A draft of Guide carries the annotated override public int annualFee() and ALSO a new method public int annualFee(int months) — the pro-rata door. Relative to Member’s public int annualFee(), what is the second declaration?',
        options: [
          'An override — sharing the method name always means the parent contract is re-priced.',
          'A compile-time error — one class may not declare two methods that share a name.',
          'A replacement — the int-parameter version takes over, and the no-argument version stops existing.',
          'An overload — the parameter list differs, so it is a NEW door in the census; the no-argument override is untouched and both doors coexist.',
          'A shadow — the parent version is hidden until the cast gate restores it.',
        ],
        answer: 3,
        explain: 'Option 3 applies the signature law: a signature is the name plus the parameter types, in order. annualFee() and annualFee(int) differ in the parameter list, so the second is an overload — a new door chosen by argument list, exactly like the ch. 3 constructor doors, and the no-argument version keeps working beside it. Option 0 ignores the parameter list; the name alone decides nothing. Option 1 invents a rule — same-named methods with different signatures are the ordinary mechanism of overloading, and the ch. 3 census is built entirely of them. Option 2 confuses overload with override — only the SAME signature replaces anything, and even a replaced method still exists behind super; nothing stops existing. Option 4 invents a hiding mechanism — shadowing is not what happens to methods here, and the cast gate recovers doors the declared type lacks, never versions a signature hid.',
      },
      {
        q: 'The desk writes new Trip(new Trail("Kalsubai", 1646, 500), 12), where Trip is the abstract class declaring abstract int cost(). What happens?',
        options: [
          'It constructs a Trip whose cost() returns 0 — the abstract method body defaults to zero.',
          'It runs the DayTrip version automatically — the first concrete child silently fills the shape.',
          'It throws ClassCastException at run time — the abstract class is the wrong type for the new operator.',
          'It constructs the Trip, and cost() throws when called, since the body is missing.',
          'The compile fails — abstract classes cannot be instantiated; only the concrete children, DayTrip and Expedition, may follow the new operator.',
        ],
        answer: 4,
        explain: 'Option 4 is the refusal: a class with an abstract method must itself be abstract, and an abstract class cannot be instantiated — new Trip(...) is a compile-time error whatever arguments follow, while Trip t = new DayTrip(...) is legal because only the variable, not the object, is the abstract shape. Option 0 invents a default body — abstract means there IS no body, not a zero body, and no language default can stand in for a promise the children must sign. Option 1 invents an automatic child — no rule picks DayTrip for you; the construction must name the concrete class. Option 2 confuses the two refusals — ClassCastException is the run-time refusal of a bad downcast; this program never runs at all. Option 3 splits the refusal into stages — there is no object to construct and no call to make; the compile stops before either could happen.',
      },
      {
        q: 'Bala is a plain Member object. The desk runs Guide g = (Guide) bala; on the variable naming him. What happens?',
        options: [
          'It compiles and runs — the cast converts Bala’s object into a Guide with leadCount 0.',
          'A compile-time error — a Member reference can never be cast to Guide.',
          'It compiles, and the JVM quietly sets g to null rather than build a false guide.',
          'It compiles and runs the Member body again, rebuilding Bala as a guide on the spot.',
          'It compiles — the cast is within the bloodline — but at run time it throws ClassCastException, because the actual object is a plain Member and the downcast is checked against the actual object.',
        ],
        answer: 4,
        explain: 'Option 4 prices the gate: the compiler allows the promise because Member and Guide share a bloodline — some object that variable could name really is a Guide — and at run time the check runs against the actual object; Bala is not a Guide, so ClassCastException refuses the broken promise at that line. Option 0 believes a cast converts objects — casts never convert, they only re-describe a reference, and a leadCount field cannot be invented for an object that lacks one. Option 1 overstates the compiler — it refuses casts only between unrelated classes, like a String cast on a Member; within the bloodline the promise is checkable, so it is allowed to compile. Option 2 invents a quiet null — Java never substitutes null for a failed cast; it throws, loudly, at the exact line. Option 3 imagines construction — casting re-describes an existing object and never runs a constructor; an object is what it was born as.',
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
            q: 'Trace new Guide("Esha", 31, "Delhi", 2400, 301) rung by rung. Predict all seven fields of the newborn Guide object, then state separately what the fee field holds and what annualFee() returns on her.',
            solution: [
              'Take the Guide door as declared: five facts — Esha, 31, Delhi, 2,400, 301 — and no tier argument, because the Guide class confers the guide grade itself.',
              'So, the first statement is super("Esha", 31, "Delhi", \'G\', 2400, 301): the climb into Member’s six-argument room, where all six parent fields are assigned — name Esha, age 31, city Delhi, tier G, fee 2,400, km 301.',
              'Now, the Guide body runs last and adds leadCount 3, the training rule — so the newborn carries seven fields, the parent half complete before the child half begins.',
              'Check the two questions apart: the fee field holds the filed 2,400 — construction never re-prices a fact — while annualFee() on her runs the Guide override, $2,400 \\times 0.8 = 1,920$.',
              'Hence the census holds: Esha is the second of exactly 2 Guide objects among the 5 members, and her renewal line reads Esha 1920.',
            ],
            answer: 'Esha is born 31 · Delhi · G · fee 2,400 · km 301 with leadCount 3; the fee field holds 2,400 and annualFee() returns 1,920 — the same discount as Asha’s.',
          },
          {
            q: 'A first draft of the Guide constructor accidentally omits the super(...) line. (a) Which constructor does the compiler’s free super() call, and why? (b) Predict every field of the Guide object it builds. (c) Why can the Guide body not repair the parent fields afterwards?',
            solution: [
              'Take the omission as written: no super(...) appears, so the compiler inserts super() — the parent’s no-argument door — as the first statement of the constructor.',
              'So, (a) the silent call runs Member(), the blank census form of the ch. 3 census, because the free super() invokes exactly the no-arg parent constructor and Member still declares one.',
              'Now, (b) the blank form chains through the newcomer door with the placeholder facts, so every Guide is born "Newcomer", age 18, city "Pune", tier T, fee 0, km 0 — with the Guide body afterwards adding its one fact, leadCount 3.',
              'Check the arithmetic of the wrongness: annualFee() on such an object would run the override, super.annualFee() * 80 / 100 — and with the fee at 0, the guide is priced at 0.',
              'Hence (c) the repair is impossible from the child body: the six parent fields are private to Member and the boundary keeps Guide out — the only honest fix is naming the parent door explicitly, super(name, age, city, \'G\', fee, km).',
            ],
            answer: '(a) super() runs Member(), the blank form. (b) "Newcomer" · 18 · "Pune" · tier T · fee 0 · km 0 · leadCount 3. (c) The parent fields are private — the child cannot write them; the fix is the explicit super(...) call.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The roster loop prints m.annualFee() for the five members — two Guides (Asha, Esha) and three plain Members (Bala, Chetan, Divya). Predict the five console lines, the renewal total, and the combined saving against full price; then state what the fee field holds in each Guide object after the loop has run.',
            solution: [
              'Take the loop one pass at a time: each m is declared Member, and each call is priced on the actual object — the guides through the override, the ordinary members through the parent door.',
              'So, the five lines in array order: Asha 1920, Bala 1800, Chetan 2000, Divya 1800, Esha 1920 — $2,400 \\times 0.8 = 1,920$ for each guide, the filed fees for the other three.',
              'Now, total the census: 1,920 + 1,800 + 2,000 + 1,800 + 1,920 = 9,440 — against the 10,400 full-price ledger the club has carried since ch. 2.',
              'Check the saving: the two guides at full price would pay 2,400 + 2,400 = 4,800, and they paid 1,920 + 1,920 = 3,840, so the combined saving is 480 + 480 = 960 — the 20 percent discount priced twice.',
              'Hence the field note: after the loop, the fee field in each Guide object still holds 2,400 — the override computed a price five times and mutated nothing; getFee() on either guide would still report 2,400.',
            ],
            answer: 'Asha 1920, Bala 1800, Chetan 2000, Divya 1800, Esha 1920; the total is 9,440, the combined saving 960, and each Guide’s fee field still holds 2,400.',
          },
          {
            q: 'Four declarations are proposed for the Guide class. Classify each — override, overload, compile error, or silent new method — and state how @Override changes the last one: (a) public int annualFee(); (b) public int annualFee(int months); (c) public double annualFee(); (d) public int annualfee().',
            solution: [
              'Take the signature law first: a method’s signature is its name plus its parameter types, in order — the return type is no part of it.',
              'So, (a) is the SAME signature as Member’s annualFee() — an override, the contract re-priced, and the only declaration of the four that replaces the parent plate in Guide’s dispatch table.',
              'Now, (b) differs in the parameter list — the pro-rata door — so it is an overload, a new door chosen by argument list; the no-argument version is untouched, and the two coexist like the ch. 3 constructor doors.',
              'Check (c): the same name, the same empty parameter list, only the return type changed — that is neither override nor overload; the compiler rejects it as a clash, because the return type cannot distinguish two doors.',
              'Hence (d): annualfee with the lower-case f is a DIFFERENT NAME — a brand-new method that would silently ship as a bug — but tagged @Override it becomes a compile error on the spot, the annotation doing exactly its one job.',
            ],
            answer: '(a) An override — the same signature. (b) An overload — a new door. (c) A compile error — same signature, different return type. (d) A silent new method by name difference; with @Override it fails the compile instead.',
            figures: [
              {
                caption: 'The signature bench: on the left, the SAME signature — Guide.annualFee() over Member.annualFee(), the contract re-priced 2,400 → 1,920; on the right, DIFFERENT signatures — the ch. 3 constructor doors of Member, three doors under one roof, a new door, never a replacement.',
                svg: jav41BenchSvg(),
              },
            ],
          },
          {
            q: 'The committee walks the roster to brief the guides: only a Guide object has the lead door. (a) Which members pass m instanceof Guide, and how many? (b) Write the gate and say exactly what runs inside each branch. (c) Price the rogue line Guide g = (Guide) bala; run without the check.',
            solution: [
              'Take the roster’s actual types: Asha and Esha are Guide objects — 2 of 5 — while Bala, Chetan and Divya are plain Member objects, so the instanceof test reads true exactly twice and false three times, quietly, without throwing anything.',
              'So, (a) the passers are Asha and Esha; the gate is if (m instanceof Guide) { Guide g = (Guide) m; … } — the test first, the cast only inside the passing branch, where the run-time check is guaranteed to succeed.',
              'Now, (b) inside the true branch the lead door opens: g.getLeadCount() returns 3 for both guides — the training rule — and inside the else branch the ordinary members print their line with no cast attempted at all.',
              'Check the modern form: since Java 16 the check and the cast collapse into one line — if (m instanceof Guide g) — the same gate with less ceremony, the variable existing only where the test has passed.',
              'Hence (c) the rogue cast: it compiles, because Member and Guide share a bloodline and the promise is checkable — but at run time the check prices the cast against Bala’s actual object, which is not a Guide, and the JVM throws ClassCastException right there; the gate skipped is the gate failed.',
            ],
            answer: '(a) Asha and Esha — 2 of 5. (b) The instanceof gate with the downcast inside the true branch — leadCount 3 for both; the else branch handles the other three. (c) It compiles and throws ClassCastException at run time — the cast is checked against the actual object.',
            figures: [
              {
                caption: 'The downcast gate: the test m instanceof Guide reads true for the two Guide objects — Asha and Esha, leadCount 3 — and false, quietly, for Bala, Chetan and Divya; the unchecked downcast of Bala compiles within the bloodline but is refused at run time with ClassCastException.',
                svg: jav41GateSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Predict the output, line by line. Member’s six-argument room ends with System.out.println("member: " + name); the Guide constructor body ends with System.out.println("guide: " + name); main constructs Bala as a plain Member, then Asha as a Guide, then runs Member m = the Asha guide reference and prints m.annualFee().',
            solution: [
              'Take the constructions in order: Bala first — a plain Member — so his call walks straight into the six-argument room; no Guide rungs exist for him.',
              'So, Bala’s construction prints one line, "member: Bala" — the room’s last statement — and the object is born.',
              'Now, Asha as a Guide: her construction climbs first — the Member room runs inside super(...) and prints "member: Asha" — and only after the room returns does the Guide body run, printing "guide: Asha"; two lines, parent first, child last.',
              'Check the dispatch line: m is declared Member but names a Guide object, so m.annualFee() consults Guide’s table and runs the override — $2,400 \\times 0.8 = 1,920$ — printed as the bare number 1920.',
              'Hence the console, four lines in order: member: Bala, member: Asha, guide: Asha, 1920 — the chain order in the first three lines, the dispatch verdict in the last.',
            ],
            answer: 'member: Bala · member: Asha · guide: Asha · 1920 — the parent body always prints before the child body, and the Member-typed call still runs the Guide override.',
          },
          {
            q: 'The club constructs two Guide objects with identical facts — new Guide("Asha", 34, "Pune", 2400, 412) twice — and keeps a third object, a plain Member with the same six facts as Asha. (a) What does g1.equals(g2) return, and in what order are the fields compared? (b) What does g1.equals(ashaPlain) return, and why is the answer symmetric? (c) Why must hashCode ride the same chain?',
            solution: [
              'Take Guide.equals as written: identity shortcut, null check, exact-class rule — then super.equals FIRST, and only then the Guide field leadCount.',
              'So, (a) g1.equals(g2) returns true: the exact-class rule passes — both objects are Guide — then super.equals compares the six parent fields through Member’s recipe and finds all six equal, and the added check leadCount == leadCount — 3 against 3 — passes too; the parent fields are compared BEFORE the child field, in that order.',
              'Now, (b) g1.equals(ashaPlain) returns false at the exact-class rule: the actual object is a plain Member, and Member is not Guide — the comparison never reaches a single field.',
              'Check the symmetry both ways: ashaPlain.equals(g1) runs Member’s recipe, applies the same getClass rule, compares Guide against Member, and answers false again — the exact-class rule is what keeps the equals contract symmetric down the hierarchy.',
              'Hence (c) the hashCode companion rides the chain as 31 * super.hashCode() + leadCount: two equal guides have equal parent codes and equal leadCount values, so their codes are equal — equal objects, equal codes, the inseparability verdict of lesson 3.2 carried down the bloodline.',
            ],
            answer: '(a) true — the six parent fields compared first through super.equals, then leadCount 3 against 3. (b) false in both directions — the exact-class rule refuses the mixed pair. (c) The chain-built hash keeps equal objects equally coded — the 3.2 contract intact.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 42 part part-jav42-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE CONTRACT PLATES: the two club contracts,        */
/* Permitted and Refundable, as plates with their members, and the    */
/* Guide class extending the one bloodline Member while signing both  */
/* contracts with dashed implements arrows.                           */
/* ------------------------------------------------------------------ */

function jav42PlatesSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 610" role="img" aria-label="The contract plates. Interface Permitted declares the abstract method boolean canLead() and the constant int MAX_SEATS = 24; interface methods are implicitly public abstract and interface fields implicitly public static final. Interface Refundable declares a default method refundPercent taking an int days parameter whose body returns days > 7 ? 100 : 50. Class Guide extends class Member — one solid bloodline arrow upward — while two dashed arrows run from Guide up to the two contracts, implements Permitted and implements Refundable. The bottom strip states the census: one bloodline through extends, many contracts through implements; Guide carries 2 contracts and the ordinary Trekker implements Refundable only.">`)
  parts.push(`<defs><marker id="jav42aArrowBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<defs><marker id="jav42aArrowViolet" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="400" y="30" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the bloodline and the contracts — the implements walk</text>`)
  // the Permitted plate
  parts.push(`<rect x="40" y="52" width="330" height="128" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="205" y="80" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">interface Permitted</text>`)
  parts.push(`<text x="205" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">boolean canLead()</text>`)
  parts.push(`<text x="205" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">int MAX_SEATS = 24</text>`)
  parts.push(`<text x="205" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">implicit: public abstract · public static final</text>`)
  // the Refundable plate
  parts.push(`<rect x="430" y="52" width="330" height="128" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="595" y="80" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">interface Refundable</text>`)
  parts.push(`<text x="595" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">default int refundPercent(int days)</text>`)
  parts.push(`<text x="595" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">return days > 7 ? 100 : 50</text>`)
  parts.push(`<text x="595" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">a body in the contract — inherited, not forced</text>`)
  // middle annotation
  parts.push(`<text x="400" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="4">one parent · two contracts</text>`)
  // the Member strip — the one bloodline
  parts.push(`<rect x="280" y="300" width="240" height="84" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">class Member</text>`)
  parts.push(`<text x="400" y="352" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the one parent blueprint</text>`)
  parts.push(`<text x="400" y="372" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">state · constructors · fees</text>`)
  // the extends arrow — solid, blue, one only
  parts.push(`<line x1="400" y1="424" x2="400" y2="384" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav42aArrowBlue)"/>`)
  parts.push(`<text x="412" y="408" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#2563eb" paint-order="stroke" stroke="#ffffff" stroke-width="4">extends — the one bloodline</text>`)
  // the implements arrows — dashed, violet, many allowed
  parts.push(`<line x1="250" y1="424" x2="205" y2="180" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="6 4" marker-end="url(#jav42aArrowViolet)"/>`)
  parts.push(`<line x1="550" y1="424" x2="595" y2="180" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="6 4" marker-end="url(#jav42aArrowViolet)"/>`)
  parts.push(`<text x="60" y="268" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">implements Permitted</text>`)
  parts.push(`<text x="740" y="268" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">implements Refundable</text>`)
  // the Guide plate
  parts.push(`<rect x="230" y="424" width="340" height="92" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="452" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">class Guide</text>`)
  parts.push(`<text x="400" y="474" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">extends Member implements Permitted, Refundable</text>`)
  parts.push(`<text x="400" y="496" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">canLead() kept · refundPercent inherited</text>`)
  // the law strip
  parts.push(`<rect x="40" y="540" width="720" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="564" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">one bloodline — extends · many contracts — implements</text>`)
  parts.push(`<text x="400" y="586" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">Guide carries 2 contracts · the ordinary Trekker: Refundable only</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks42a: Block[] = [
  {
    kind: 'heading',
    text: 'One bloodline, many contracts: the club’s paperwork',
  },
  {
    kind: 'para',
    text: 'Lesson 4.1 gave the roster its first bloodline: class Guide extends Member, the constructor chain climbing through super before the child body runs, and dynamic dispatch choosing the Guide override of annualFee — 1,920 rupees for Asha and Esha alike. But the club’s paperwork has never been only a family tree. Whether a member may lead a trek is not a fact of parentage — it is a qualification the committee grants and withdraws. What a cancelling member gets back is not inherited from anyone — it is a policy the club publishes to every booker, member or guest. Java has a dedicated word for a published promise of this kind: the interface. This lesson takes the full census of the club’s contracts — their shape, the default methods that let them carry bodies, the diamond that appears when two contracts disagree, and the sealed gates that close the door list.',
  },
  {
    kind: 'para',
    text: 'An interface is a named contract: a list of method promises a class signs up to keep, with no instance state of its own. The club’s paperwork needs exactly two. Permitted is the lead permit — one promise, boolean canLead(), asking whether this member may lead a club trek at all. Refundable is the cancellation policy — one promise about money, refundPercent, answering what percent of the price comes back when a booking is cancelled a given number of days ahead. Neither contract knows a member’s name, fee or logged kilometres; a contract is pure obligation, and the state stays where it belongs, in the class. That separation is the entire design: bloodlines carry the facts, contracts carry the promises.',
  },
  {
    kind: 'para',
    text: 'Notice the asymmetry of the two, because it prices the whole lesson. Every booking is refundable — the ordinary trekker, the guide, a guest who has never joined — so Refundable is a promise nearly anyone may sign. The lead permit is rare — the committee grants it, the roster counts 2 of 5 members as Guides, and the ordinary trekker never signs it. Two promises, two audiences, one mechanism. Java does not build a third kind of class for this; it builds the contract, and lets each class choose which contracts it signs.',
  },
  {
    kind: 'algorithm',
    title: 'The Permitted contract — three lines, no explicit modifiers',
    lines: [
      { code: 'public interface Permitted {', note: 'a contract, not a parent — one file, Permitted.java' },
      { code: '  boolean canLead();', note: 'implicitly public abstract — the promise every implementor must keep' },
      { code: '  int MAX_SEATS = 24;', note: 'implicitly public static final — the club-wide seat cap' },
      { code: '}', note: 'no constructors, no instance fields — ever' },
    ],
    note: 'The compiler reads this file exactly as if the method carried public abstract and the field carried public static final. Writing those modifiers out is legal but redundant; the house style is to trust the compiler and keep the contract bare. The name MAX_SEATS runs nine characters, and the value 24 is the same for every implementor, today and forever.',
  },
  {
    kind: 'para',
    text: 'The two lines hide two different implicit worlds. boolean canLead() is implicitly public abstract — a promise with no body, which every implementing class must fulfil in public. int MAX_SEATS = 24 is implicitly public static final — a constant, not a field in the object sense: the club-wide cap on seats a permitted leader may fill, the same 24 for Guide, for Trekker and for any future class, set once in the contract where every implementor reads it. The pair is the most-quoted exam item in the interface world, and the mnemonic fits one line: methods promise, constants fix. When 4.1’s abstract Trip declared an abstract cost(), it was writing a class-side promise in the same spirit — but Trip had to spend its single bloodline to say it, and that is precisely the cost a contract never charges.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Interface',
        def: 'A named contract of method promises a class can sign and keep. Declares abstract methods (implicitly public abstract) and constants (implicitly public static final); since Java 8 it may also carry default and static method bodies — but never instance state or constructors.',
      },
      {
        term: 'Contract method',
        def: 'A method declared in an interface. Until a class supplies a public body for every abstract contract method, the class itself must be abstract — the 4.1 Trip rule, transplanted from bloodlines to contracts.',
      },
      {
        term: 'implements',
        def: 'The keyword that signs a contract. A class lists every contract it keeps after its single extends clause, comma-separated — one bloodline, many contracts.',
      },
      {
        term: 'Implementor',
        def: 'A class that has signed a contract. The implementor inherits the contract’s constants, must supply public bodies for its abstract methods, and may override its defaults — or keep them as written.',
      },
      {
        term: 'Bloodline (extends)',
        def: 'The one family line every class has: Guide extends Member. Carries identity, state and constructors, and there is exactly one — the ch. 1 bet.',
      },
      {
        term: 'Constant',
        def: 'A field of an interface, implicitly public static final — one value shared by every implementor, like MAX_SEATS = 24. It is not state: it belongs to the contract, never to an object.',
      },
    ],
  },
  {
    kind: 'algorithm',
    title: 'The implements walk — one extends, a comma list of contracts',
    lines: [
      { code: 'public class Guide extends Member implements Permitted, Refundable {', note: 'one extends clause — the bloodline, exactly one' },
      { code: '  public boolean canLead() {', note: 'the permit kept in public — the contract promised public' },
      { code: '    return leadCount > 0;', note: 'leadCount 3 for each guide, so canLead() is true' },
      { code: '  }', note: 'the Guide body of the contract method' },
      { code: '}', note: 'refundPercent is never written here — the contract supplies it' },
      { code: '', note: '' },
      { code: 'public class Trekker extends Member implements Refundable {', note: 'the ordinary trekker signs Refundable only' },
      { code: '}', note: 'no permit — the census is asymmetric by design' },
    ],
    note: 'Both classes spend the same single bloodline — extends Member — while signing different contract lists. Guide’s canLead() must be public: the contract promised public, and a body at package access is more restrictive, so the compiler refuses it — the ch. 3 access-level census biting the contract world.',
  },
  {
    kind: 'para',
    text: 'Walk the Guide declaration left to right and the shape of the language is exposed. After the class name comes the one extends clause — Member, the bloodline, and there can never be a second. Then comes the implements list — Permitted, Refundable — and the comma is the whole point: one bloodline, many contracts. Guide keeps the permit by writing a public canLead(); it never writes refundPercent at all, and yet every Guide object answers the refund question, because the contract itself supplies that body — how a contract carries a body is the middle third of this lesson. The ordinary Trekker signs only Refundable: the cancellation policy applies to every booker, the lead permit does not.',
  },
  {
    kind: 'para',
    text: 'A contract is also a type, and that is half its power. A variable of type Permitted may name any Guide object, and calling canLead() through it dispatches to the Guide body — the dynamic-dispatch verdict of 4.1 riding unchanged, now through a contract-typed reference instead of a parent-typed one. The instanceof operator tests contracts too, so a roster loop can ask whether a member holds the permit before offering the lead. And a method written against Permitted accepts Guide today and any future implementor tomorrow, the way the standard library’s sorting accepts anything that keeps the comparison contract. Nothing about the promise depends on where the implementor sits in the class tree — that independence is the entire point.',
  },
  {
    kind: 'para',
    text: 'The whole relationship fits on one plate: the class Member at the parent position, the two contracts above, and Guide below signing both while extending the one. One solid arrow for the bloodline, two dashed arrows for the contracts — the visual grammar this chapter keeps reusing, solid for identity and dashed for obligation.',
  },
  {
    kind: 'figure',
    caption: 'The contract plates. Interface Permitted (blue) declares the abstract method boolean canLead() and the constant int MAX_SEATS = 24 — methods implicitly public abstract, fields implicitly public static final. Interface Refundable (violet) declares a default refundPercent whose body returns days > 7 ? 100 : 50. Class Guide extends class Member through one solid bloodline arrow while implementing both contracts through dashed arrows; the strip below records the census — one bloodline, many contracts, Guide carrying 2.',
    svg: jav42PlatesSvg(),
  },
  {
    kind: 'para',
    text: 'Why split the world this way? Because the two needs pull in opposite directions. A bloodline is identity: a Guide IS a Member, carries Member’s six fields through the constructor chain of ch. 3, and pays the single-slot price — extends can appear once. A contract is capability: any class, anywhere in the tree, may sign one tomorrow without touching its parent. That retrofit move is the practical gold. Trekker already extends Member; if the committee someday lets senior trekkers lead, the class simply adds Permitted to its implements list and writes canLead() — Member is never edited, no new parent appears, and no other roster class even notices. Had the lead permit been an abstract class, the club would face the impossible: Trekker cannot extend Member and a permit class both, and moving the capability up into Member would hand the permit to all five members, wanted or not.',
  },
  {
    kind: 'para',
    text: 'The abstract-class route fails a second way: arithmetic. If every capability demanded a parent class, then a class needing the lead permit and the refund policy and a future gear-loan capability would need a parent combining exactly those three — and so would every other combination, $2^{n}$ parent classes for $n$ capabilities before the club has written one useful method. Contracts hold the count at $n$: each capability is one interface, and the comma list expresses the combination. The object-oriented literature calls this a mixin — a capability mixed in beside the primary type — and it works precisely because the contract is stateless. A mixin that carried fields would reopen every question the single-bloodline bet closed.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The bet chapter 1 recorded, cashed in code',
    text: 'Chapter 1 made a wager on Java’s design: one bloodline per class, and a separate mechanism — the interface — for everything a class promises to do. Some older languages allow a class several parents, and pay for it with the classic diamond problem: two parents carrying the same member, and the language forced to guess which copy wins. Java declined the guessing. It built the interface instead: stateless, many-signable, exactly the multiple-behaviour door the bet promised. This lesson is where the wager is cashed — Guide signs two contracts on one bloodline — and where the one diamond Java does allow, a diamond of method bodies and never of state, is met head-on in the middle third.',
  },
  {
    kind: 'heading',
    text: 'The shape of a contract — and the census against abstract classes',
  },
  {
    kind: 'para',
    text: 'Take a full census of what a contract may contain, because the compiler’s rules are short and absolute. Methods: abstract ones, implicitly public abstract — the classic form — and, since Java 8, default methods with bodies and static methods. Since Java 9, a contract may even keep private helper methods, visible only inside the interface itself, to share code between its defaults. Fields: constants only, implicitly public static final — MAX_SEATS = 24 is the shape of every one of them. What never appears: instance fields, constructors, initialization blocks. A contract describes obligation; it cannot hold state, and it cannot be constructed — no object of the contract type is ever born. A variable of the type is perfectly legal, though, and a Permitted reference naming a Guide object is the standing idiom.',
  },
  {
    kind: 'para',
    text: 'The implements side has obligations of its own, and the ch. 3 access-level census prices them. Every abstract contract method must receive a public body in the implementor — write the body without public and it lands at package access, which is more restrictive than the contract promised, so the compiler reports a weakened-access error and refuses the file. Every contract constant is inherited whole: Guide reads MAX_SEATS as 24 without declaring anything, and no code anywhere may assign it again. And an implementor that leaves an abstract promise unkept does not compile as a concrete class — it must either keep every promise or declare itself abstract, exactly the rule 4.1 built for the abstract Trip and its unkept cost(). The two chapters share one law: an unkept promise turns the class itself into a promise.',
  },
  {
    kind: 'para',
    text: 'Now the census the whole chapter keeps asking: contract or abstract class? Run the two side by side and the differences fall into rows. An abstract class carries state — instance fields, constructors, the initialization ladder of ch. 3 — and partial implementation, but a class can extend only one of them. An interface carries no state at all, only promises, constants and, since Java 8, default bodies — but a class may sign as many as it likes. One bloodline, many contracts: the same arithmetic as the implements walk, now stated as a design rule the table below fixes.',
  },
  {
    kind: 'table',
    caption: 'The abstract-class-versus-interface census — the chapter’s standing design question, row by row.',
    head: ['Question', 'Abstract class (Trip)', 'Interface (Permitted, Refundable)'],
    rows: [
      ['Instance state', 'yes — fields, constructors, the ch. 3 ladder', 'no — constants only, implicitly public static final'],
      ['Bodies it may carry', 'concrete methods beside abstract ones', 'default and static bodies since Java 8 · private helpers since Java 9'],
      ['How many can one class take', 'one — extends appears once', 'many — the comma-separated implements list'],
      ['What it costs the class', 'the single bloodline slot', 'nothing but the promises it lists'],
      ['Constructible', 'no — abstract, like Trip', 'no — no constructors exist at all'],
      ['The club’s use', 'the trip family: DayTrip and Expedition', 'the club’s promises: Permitted and Refundable'],
    ],
  },
  {
    kind: 'para',
    text: 'Choose by asking one question: does this type carry state? The abstract Trip earns its bloodline because every trip owns a fee and a seat count, and cost() computes over them — state plus partial implementation, the abstract class’s exact job, with DayTrip pricing Kalsubai at 500 × 12 = 6,000 and Expedition pricing Harishchandragad at 450 × 10 + 2,500 = 7,000. Permitted earns its contract because canLead() needs no state beyond what the implementor already carries — the promise travels light, so any class may sign it. When a capability seems to want a little of both, the house answer is the pair: a contract for the promise and a helper class for the mechanics. But the decision always starts from the state question, and 4.3 will re-price it the moment contracts grow type parameters.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The recognition traps both syllabi set',
    text: 'AP CS A asks you to recognise an interface declaration and its implicit modifiers; the OCA/OCP registers drill four standing traps. One: interface methods are implicitly public abstract — an implementor body missing public fails to compile as weakened access. Two: interface fields are implicitly public static final — MAX_SEATS is a constant, not assignable and not hidden by any subclass. Three: a class extends one class but may implement many interfaces — the comma list belongs to implements only. Four: construction applies to classes, never to interfaces — a contract has no constructors, though a contract-typed variable naming an implementor object is perfectly legal. All four are multiple-choice material in every register this book serves.',
  },
  {
    kind: 'para',
    text: 'One row of that census was law from the beginning until 2014: a contract could carry no code at all. Pure promises are honest, but they age badly — a promise published to thousands of implementors cannot grow a new clause without breaking someone. The story of how Java fixed that in 2014, without breaking a single published contract in the wild, is the story of the default method. It begins, fittingly, with the club’s own cancellation policy.',
  },
]

// ---------------------------------------------------------------------------
// seat 42 part part-jav42-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE DIAMOND OF DEFAULTS: two interfaces both        */
/* offering a default refundPercent, the implementing class at the    */
/* bottom vertex inheriting two bodies for one signature — the clash  */
/* the compiler refuses — and the resolution strip: override, then    */
/* choose your own body or delegate through InterfaceName.super.      */
/* ------------------------------------------------------------------ */

function jav42DiamondSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 560" role="img" aria-label="The diamond of defaults. Interface Refundable offers a default refundPercent of an int days parameter returning days > 7 ? 100 : 50 — the standard ladder. Interface MonsoonRefundable offers a default refundPercent returning a flat 100 — the monsoon desk. Class MonsoonTrekker implements both, so it inherits two default bodies for the one signature; an amber badge between the arrows marks the clash — two defaults inherited, the compiler refuses. The bottom strip gives the resolution: the class must override, in writing — its own body, or a delegation such as Refundable.super.refundPercent(days).">`)
  parts.push(`<defs><marker id="jav42bArrowBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<defs><marker id="jav42bArrowViolet" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="400" y="30" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the diamond of defaults — two bodies, one signature</text>`)
  // the left vertex — the standard ladder
  parts.push(`<rect x="60" y="56" width="300" height="112" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="210" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">interface Refundable</text>`)
  parts.push(`<text x="210" y="108" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">default int refundPercent(int days)</text>`)
  parts.push(`<text x="210" y="130" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">return days > 7 ? 100 : 50</text>`)
  parts.push(`<text x="210" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the standard ladder</text>`)
  // the right vertex — the monsoon desk
  parts.push(`<rect x="440" y="56" width="300" height="112" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="590" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">interface MonsoonRefundable</text>`)
  parts.push(`<text x="590" y="108" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">default int refundPercent(int days)</text>`)
  parts.push(`<text x="590" y="130" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">return 100</text>`)
  parts.push(`<text x="590" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the monsoon desk: everything back</text>`)
  // the two offers flowing down to the class
  parts.push(`<line x1="210" y1="168" x2="310" y2="340" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav42bArrowBlue)"/>`)
  parts.push(`<line x1="590" y1="168" x2="490" y2="340" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#jav42bArrowViolet)"/>`)
  // the clash badge
  parts.push(`<rect x="300" y="208" width="200" height="64" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="234" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">two defaults inherited</text>`)
  parts.push(`<text x="400" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the compiler refuses</text>`)
  // the bottom vertex — the class that must choose
  parts.push(`<rect x="230" y="340" width="340" height="96" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="368" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">class MonsoonTrekker</text>`)
  parts.push(`<text x="400" y="390" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">implements Refundable, MonsoonRefundable</text>`)
  parts.push(`<text x="400" y="412" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">no override — the compile fails here</text>`)
  // the resolution strip
  parts.push(`<rect x="60" y="460" width="680" height="72" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="488" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">resolution — the class picks, in writing</text>`)
  parts.push(`<text x="400" y="512" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">an own body · or return Refundable.super.refundPercent(days);</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks42b: Block[] = [
  {
    kind: 'heading',
    text: 'Default methods: the 2014 evolution problem, solved',
  },
  {
    kind: 'para',
    text: 'Until 2014, the census of a contract was brutally simple: every method was an abstract promise, and every implementor supplied every body. For a young interface in one codebase that discipline is fine — the compiler simply refuses the class until the promises are kept. But a published interface is a promise to strangers. The moment thousands of implementors have signed a contract, the contract is frozen in all but name: add one new abstract method, and every one of those signed classes stops compiling at its next rebuild. The club feels the same law in miniature. If the committee added a new promise to the Refundable contract — a cancellation-window question, say — then Guide, Trekker, the guest-booking class, every past and future signer, all would owe a new body they never budgeted for.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: '2014: the default keyword ships',
    text: 'The history is short and important. In 2014, Java 8 introduced default methods — the same release that introduced lambda expressions — to solve exactly the evolution problem above. The standard library’s own collection contracts needed new methods, and had those methods been abstract, every collection class ever written would have broken at once. Making a new method a default gives every existing implementor the new behaviour without touching a single line of its code. The lesson’s rule of thumb follows: abstract additions break the world; default additions do not.',
  },
  {
    kind: 'para',
    text: 'Walk the fine print, because the two failure modes differ. Adding an abstract method to a published contract breaks source compatibility — every implementor stops compiling until it writes the new body. Not recompiling is no escape: an old compiled class still loads, but the first call to the missing method dies at run time with an AbstractMethodError, a failure far from the crime scene. The default keyword solves both sides at once. The implementor’s source compiles unchanged, because nothing is missing any more; and the un-recompiled old class inherits the new body where it stands, because the default body lives in the contract, not in the implementor. Evolution without breakage — that is the entire invention.',
  },
  {
    kind: 'algorithm',
    title: 'The Refundable contract, with its policy in the contract itself',
    lines: [
      { code: 'public interface Refundable {', note: 'the cancellation policy — signed by nearly everyone' },
      { code: '  default int refundPercent(int days) {', note: 'the default keyword — a body inside the contract' },
      { code: '    return days > 7 ? 100 : 50;', note: 'the club policy: more than 7 days out, full; else half' },
      { code: '  }', note: 'implementors inherit this unless they override' },
      { code: '}', note: 'no implementor is forced to write refundPercent ever again' },
    ],
    note: 'Read the body as the club’s published cancellation rule, in force on every signed booking: cancel more than 7 days ahead and 100 percent comes back; cancel within the week and 50 percent comes back. The body is real code, inherited by every implementor, and any implementor with a better rule simply overrides it, as with any inherited method.',
  },
  {
    kind: 'para',
    text: 'Read the walk carefully, because every token is load-bearing. The default keyword turns a promise into a promise-plus-body: refundPercent still counts as a member of the contract, still participates in the implements relationship, still dispatches dynamically — but an implementor may keep it untouched. Guide signs Refundable and writes no refundPercent; the Guide object answers the refund question with the contract’s own body. Trekker does the same. Should the committee ever re-price the policy — a stricter window, a gentler half — one edit in the contract moves every signer at once, which is precisely the leverage that was impossible when every body lived in every class. The one honest limit: a default body may call the contract’s other methods, abstract or default, but it may never touch instance state, because a contract has none. The body computes from its parameters and its contract-mates, nothing else.',
  },
  {
    kind: 'formula',
    name: 'The club refund ladder',
    latex: '\\mathrm{refundPercent}(d)=\\begin{cases}100, & d>7\\[2pt]50, & d\\le 7\\end{cases}',
    note: 'The two-window policy as one line: the full window above the week line, the half window at or below it. Every implementor inherits the ladder; every override replaces it.',
  },
  {
    kind: 'para',
    text: 'Now walk the policy on the club’s own trips. The Kalsubai DayTrip of 4.1 costs 500 × 12 = 6,000 rupees — twelve seats at five hundred each. The Harishchandragad Expedition costs 450 × 10 + 2,500 = 7,000 — ten seats at four hundred fifty plus the expedition base. A member cancels the Kalsubai booking 8 days before the trek and the Harishchandragad booking 3 days before. Both cancellations run the same default body; the two windows price them differently, and the arithmetic is the pinned policy verbatim.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the refund policy on both windows',
    steps: [
      'Take the Kalsubai cancellation first: 8 days out means the default body tests 8 > 7, which is true, so refundPercent(8) returns 100 — the full window.',
      'So, the Kalsubai refund is the whole trip price back: 6,000 × 100 ÷ 100 = 6,000 rupees of the 6,000-rupee DayTrip.',
      'Now, the Harishchandragad cancellation: 3 days out means the body tests 3 > 7, which is false, so refundPercent(3) returns 50 — the half window.',
      'Check the money: 7,000 × 50 ÷ 100 = 3,500 rupees of the 7,000-rupee Expedition — half back, half forfeited to the week line.',
      'Hence one default body priced both bookings, and neither Guide nor Trekker wrote a line: 8 days bought back everything, 3 days bought back half — the ladder, walked twice.',
    ],
    answer: 'refundPercent(8) = 100 — the Kalsubai DayTrip refunds all 6,000 rupees; refundPercent(3) = 50 — the Harishchandragad Expedition refunds 3,500 of its 7,000.',
  },
  {
    kind: 'derivation',
    title: 'The Harishchandragad refund, derived',
    statement: 'A Harishchandragad Expedition cancelled 3 days out — exactly what comes back, from the trip cost of 4.1 to the bank statement?',
    steps: [
      {
        label: 'The trip cost',
        formula: '450 \\times 10 + 2500 = 7000',
        explanation: 'The Expedition prices itself as fee times seats plus the 2,500 base — the 4.1 pin, 7,000 rupees for the whole booking.',
      },
      {
        label: 'The policy window',
        formula: '3 > 7 \\text{ is false} \\Rightarrow 50',
        explanation: 'Three days out falls at or below the week line, so the default body returns the half window, 50 percent.',
      },
      {
        label: 'The refund amount',
        formula: '7000 \\times \\tfrac{50}{100} = 3500',
        explanation: 'Half of the expedition price comes back; the week line keeps the other 3,500.',
      },
    ],
    result: 'The refund is 3,500 rupees — half of the 7,000-rupee Harishchandragad Expedition, because 3 days lands in the half window of the default body.',
  },
  {
    kind: 'para',
    text: 'Defaults earn their keep in one more way: they can build on the contract’s abstract promises. A contract for a booking ledger might promise an abstract size and then supply a default isEmpty that answers size() == 0 — the default composed from the promise, so every implementor receives the convenience method for free while still owning the primitive one. This is the honest division of labour inside a contract: the implementor owns the facts, the contract owns the derivations, and neither owns state. When 4.3 gives contracts type parameters, this compositional style becomes the backbone of the whole collections library.',
  },
  {
    kind: 'heading',
    text: 'The diamond of defaults: the clash the compiler refuses',
  },
  {
    kind: 'para',
    text: 'The club’s monsoon season exposes the one place defaults can collide. When the club itself cancels a trek — the trail is closed, the rain is dangerous — the monsoon desk publishes a second contract: every booking refunded in full, no windows, no half measures. As an interface, MonsoonRefundable is one default method, and its body is the flattest policy imaginable: return 100. The desk drafts a class for monsoon-season participants, and here the trouble starts: a class that signs both the standard policy and the monsoon policy inherits two default bodies for the one signature refundPercent(int days). Two ladders, one method name, no rule for choosing.',
  },
  {
    kind: 'algorithm',
    title: 'The clash — two defaults, one signature, no override',
    lines: [
      { code: 'interface MonsoonRefundable {', note: 'the monsoon desk: the club cancels, everyone is repaid' },
      { code: '  default int refundPercent(int days) {', note: 'the same signature as Refundable' },
      { code: '    return 100;', note: 'a flat full refund — no windows at all' },
      { code: '  }', note: 'a default body, just like the standard one' },
      { code: '}', note: '' },
      { code: 'class MonsoonTrekker implements Refundable, MonsoonRefundable {', note: 'signing both contracts' },
      { code: '}', note: 'the compile FAILS: two inherited defaults, no override' },
    ],
    note: 'The compiler reports the inherited bodies as conflicting and refuses the file. The listing order of the implements clause is irrelevant, the bodies’ complexity is irrelevant, and marking the class abstract does not help — the clash is between two inherited bodies, and only the class can settle it.',
  },
  {
    kind: 'figure',
    caption: 'The diamond of defaults. Refundable offers the standard ladder, days > 7 ? 100 : 50; MonsoonRefundable offers the flat 100; MonsoonTrekker implements both and inherits two default bodies for the one refundPercent signature. The amber badge marks the clash the compiler refuses, and the bottom strip gives the only resolution: the class overrides, choosing its own body or a delegation such as Refundable.super.refundPercent(days).',
    svg: jav42DiamondSvg(),
  },
  {
    kind: 'para',
    text: 'Java refuses to guess, and the refusal is the rule. When two signed contracts both carry a default with the same signature, the compiler declares the class ambiguous and demands an override — the class MUST write refundPercent itself, or the file does not compile. The resolution has exactly two shapes. The class may write its own body, the ordinary override of 4.1. Or it may delegate to a chosen contract with the InterfaceName.super syntax: return Refundable.super.refundPercent(days) — keep the standard ladder — or return MonsoonRefundable.super.refundPercent(days) — adopt the flat 100. The delegation is not a comment or a preference; it is a mandatory, written, checkable choice, spelled in code at the exact point of ambiguity.',
  },
  {
    kind: 'algorithm',
    title: 'The resolution — override, then delegate through super',
    lines: [
      { code: 'class MonsoonTrekker implements Refundable, MonsoonRefundable {', note: 'still both contracts — the clash is real' },
      { code: '  @Override', note: 'the compiler now verifies a true override' },
      { code: '  public int refundPercent(int days) {', note: 'the class settles the ambiguity in public' },
      { code: '    return Refundable.super.refundPercent(days);', note: 'InterfaceName.super — delegate to the standard ladder' },
      { code: '  }', note: 'switch the name to delegate to the monsoon desk instead' },
      { code: '}', note: 'the clash is resolved — the compile succeeds' },
    ],
    note: 'The InterfaceName.super syntax exists for exactly this moment: inside the overriding body, it names one parent contract and borrows its default, bypassing the clash. The @Override annotation of 4.1 rides along as always — it asks the compiler to confirm the signature is genuinely the inherited one.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Resolve a default-method diamond on the roster',
    steps: [
      'Take the draft as written: MonsoonTrekker signs both contracts and supplies nothing, so it inherits the standard ladder and the flat 100 for the same signature — and the compiler refuses the ambiguity before anything runs.',
      'So, settle it by overriding: add a public refundPercent to the class whose single statement returns Refundable.super.refundPercent(days) — the standard ladder, chosen in writing.',
      'Now, predict through the standard ladder: refundPercent(8) tests 8 > 7, true, and returns 100; refundPercent(3) tests 3 > 7, false, and returns 50 — the ladder of Illustration 1, now reached through a delegation.',
      'Check the other choice: had the delegation read MonsoonRefundable.super.refundPercent(days), both calls would return the flat 100 — 8 days, 3 days, any days at all, because that default never consults the calendar.',
      'Hence the class is the only judge in a diamond: the compiler refuses to pick, the syntax makes the pick explicit, and swapping one contract name in the delegation re-prices the whole policy.',
    ],
    answer: 'Unresolved, the class does not compile; with the Refundable.super delegation, refundPercent(8) = 100 and refundPercent(3) = 50; with MonsoonRefundable.super, both return 100.',
  },
  {
    kind: 'para',
    text: 'Two neighbouring rules complete the diamond law, and both favour the bloodline. First, the superclass wins: if a concrete method with the signature exists anywhere up the class’s single bloodline, it beats any contract default, regardless of what the interfaces carry. Member supplies no refundPercent, so the monsoon clash fell to the class — but had Member defined one, the diamond would have dissolved before forming. Second, no contract default may redefine a method of Object — toString, equals, hashCode are beyond the reach of defaults entirely, a guard that follows from the first rule: Object sits at the top of every bloodline, so its methods would always win anyway. The ch. 3 equals craft therefore never meets a competing contract default: the equality contract belongs to the bloodline, full stop.',
  },
  {
    kind: 'para',
    text: 'Set the diamond of defaults beside the diamond of ch. 1 and the contrast teaches the design. The classic multiple-inheritance diamond is a diamond of state: two parents each carrying fields, and a child forced to ask which copy of the parent fields it owns — the question that made multiple inheritance notorious. Java’s interfaces carry no state, so that diamond cannot form here; what forms instead is a diamond of bodies, two inherited implementations of one promise, and even that diamond appears only when two defaults collide on an identical signature. And when it does appear, the language’s answer is not a hidden tie-breaker but a refusal: the class overrides, and the choice is written in the source for every reader to audit. The ch. 1 bet — one bloodline for the state, many contracts for the behaviour — cashes out exactly here.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The diamond questions every register asks',
    text: 'The OCA/OCP registers love the predict-the-compile format: given two interfaces with clashing defaults and a class implementing both, what is the result? The standing answer: a compile error until the class overrides. The follow-ups come in three flavours — which syntax delegates to a chosen contract (InterfaceName.super.methodName), what a superclass method does to the clash (it wins, the class-wins rule), and whether a default may redefine toString or equals (never — Object methods are off the table). Each is a standing multiple-choice item, and each is answered by one sentence from this section.',
  },
  {
    kind: 'para',
    text: 'Defaults changed the arithmetic of a contract, so the bookkeeping questions change too. How many abstract promises does a contract actually carry — and why does that single number matter so much that Java keeps an annotation to verify it? And once the census is exact, who is allowed to sign the contract at all — can the committee close the door list? The final third answers both: the functional census and the sealed gate.',
  },
]

// ---------------------------------------------------------------------------
// seat 42 part part-jav42-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE SEALED GATE: the sealed Permitted contract      */
/* enumerating its direct subtypes, Guide and Trekker through the      */
/* gate, and a third class, Porter, refused at the gate because it is  */
/* not in the permits list.                                            */
/* ------------------------------------------------------------------ */

function jav42SealedSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 570" role="img" aria-label="The sealed gate. A sealed interface Permitted — sealed in Java 17 — carries the clause permits Guide, Trekker, the abstract method boolean canLead(), and the note that the door list is the contract. Class Guide, named in permits, is allowed through; class Trekker, also named, has its seat reserved even though it implements Refundable only today; a third class, Porter, is not in the permits list, so its attempt to implement Permitted is stopped at a red gate and refused at compile time. The bottom strip states the law: the permits clause enumerates every direct subtype, and a class not in the list is refused at compile time, however correct its body.">`)
  parts.push(`<defs><marker id="jav42cArrowGreen" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<defs><marker id="jav42cArrowRed" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker></defs>`)
  parts.push(`<text x="400" y="30" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the sealed gate — the subtypes enumerated</text>`)
  // the sealed contract plate
  parts.push(`<rect x="40" y="130" width="250" height="170" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="165" y="160" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">sealed interface Permitted</text>`)
  parts.push(`<text x="165" y="186" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">permits Guide, Trekker</text>`)
  parts.push(`<text x="165" y="210" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">boolean canLead()</text>`)
  parts.push(`<text x="165" y="234" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the door list is the contract</text>`)
  parts.push(`<text x="165" y="258" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">sealed in Java 17</text>`)
  // the two allowed paths
  parts.push(`<line x1="290" y1="170" x2="480" y2="105" stroke="#059669" stroke-width="1.5" marker-end="url(#jav42cArrowGreen)"/>`)
  parts.push(`<line x1="290" y1="232" x2="480" y2="242" stroke="#059669" stroke-width="1.5" marker-end="url(#jav42cArrowGreen)"/>`)
  parts.push(`<text x="350" y="118" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669" paint-order="stroke" stroke="#ffffff" stroke-width="4">in the permits list</text>`)
  parts.push(`<text x="350" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669" paint-order="stroke" stroke="#ffffff" stroke-width="4">named in permits</text>`)
  // the refused path
  parts.push(`<line x1="290" y1="268" x2="388" y2="330" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6 4" marker-end="url(#jav42cArrowRed)"/>`)
  parts.push(`<line x1="400" y1="296" x2="400" y2="364" stroke="#dc2626" stroke-width="2.0"/>`)
  parts.push(`<text x="400" y="386" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">refused at compile time</text>`)
  // the Guide plate
  parts.push(`<rect x="480" y="60" width="280" height="92" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="620" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">class Guide</text>`)
  parts.push(`<text x="620" y="110" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">implements Permitted, Refundable</text>`)
  parts.push(`<text x="620" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">named in permits — allowed through</text>`)
  // the Trekker plate
  parts.push(`<rect x="480" y="196" width="280" height="92" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="620" y="224" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">class Trekker</text>`)
  parts.push(`<text x="620" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">implements Refundable</text>`)
  parts.push(`<text x="620" y="268" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">named too — the seat is reserved</text>`)
  // the Porter plate
  parts.push(`<rect x="480" y="340" width="280" height="92" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="620" y="368" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">class Porter</text>`)
  parts.push(`<text x="620" y="390" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">implements Permitted</text>`)
  parts.push(`<text x="620" y="412" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">not in the permits list — refused</text>`)
  // the law strip
  parts.push(`<rect x="40" y="480" width="720" height="60" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="506" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the permits clause enumerates every direct subtype — the list is closed</text>`)
  parts.push(`<text x="400" y="528" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">a class not in the list is refused at compile time, however correct its body</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE REFUND LADDER: the two policy windows as      */
/* heights, with the two pinned calls on them.                         */
/* ------------------------------------------------------------------ */

function jav42RefundLadderSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 310" role="img" aria-label="The refund ladder. The default body returns days > 7 ? 100 : 50. A tall green bar of height 100 percent is labelled refundPercent of 8 — 8 days out, more than 7, the full window; a shorter blue bar of 50 percent is labelled refundPercent of 3 — 3 days out, a week or less, the half window.">`)
  parts.push(`<text x="380" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the refund ladder — both policy windows</text>`)
  parts.push(`<text x="380" y="50" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">refundPercent: days > 7 ? 100 : 50</text>`)
  // the full window bar
  parts.push(`<rect x="130" y="92" width="100" height="148" rx="4" fill="#059669"/>`)
  parts.push(`<text x="180" y="168" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#ffffff">100</text>`)
  parts.push(`<text x="180" y="190" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">percent</text>`)
  parts.push(`<text x="180" y="76" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">refundPercent(8)</text>`)
  // the half window bar
  parts.push(`<rect x="530" y="168" width="100" height="72" rx="4" fill="#2563eb"/>`)
  parts.push(`<text x="580" y="202" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#ffffff">50</text>`)
  parts.push(`<text x="580" y="224" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">percent</text>`)
  parts.push(`<text x="580" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">refundPercent(3)</text>`)
  // the baseline and labels
  parts.push(`<line x1="100" y1="240" x2="660" y2="240" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="180" y="264" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">8 days out — more than 7</text>`)
  parts.push(`<text x="180" y="286" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the full window</text>`)
  parts.push(`<text x="580" y="264" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">3 days out — a week or less</text>`)
  parts.push(`<text x="580" y="286" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the half window</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE FUNCTIONAL CENSUS PLATE: three passing         */
/* contracts with one abstract method each, and Refundable failing     */
/* with zero abstract methods.                                         */
/* ------------------------------------------------------------------ */

function jav42FunctionalCensusSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 330" role="img" aria-label="The functional census plate. Runnable has one abstract method run; Comparator has one abstract method compare, and its redeclared equals does not count because Object-method redeclarations are never abstract; Permitted has one abstract method canLead, and its constant MAX_SEATS = 24 does not affect the census. Refundable fails: its only method is a default, so it has zero abstract methods. The strip below states that the FunctionalInterface annotation verifies the census, and a second abstract method fails the compile.">`)
  parts.push(`<text x="380" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the functional census — exactly one abstract method</text>`)
  // three passing plates
  parts.push(`<rect x="30" y="56" width="230" height="104" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="145" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">Runnable</text>`)
  parts.push(`<text x="145" y="104" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">void run()</text>`)
  parts.push(`<text x="145" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">no parameters</text>`)
  parts.push(`<text x="145" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">one abstract — functional</text>`)
  parts.push(`<rect x="265" y="56" width="230" height="104" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="380" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">Comparator</text>`)
  parts.push(`<text x="380" y="104" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">int compare(a, b)</text>`)
  parts.push(`<text x="380" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">equals redeclared — not abstract</text>`)
  parts.push(`<text x="380" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">one abstract — functional</text>`)
  parts.push(`<rect x="500" y="56" width="230" height="104" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="615" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">Permitted</text>`)
  parts.push(`<text x="615" y="104" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">boolean canLead()</text>`)
  parts.push(`<text x="615" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">MAX_SEATS = 24 — constant</text>`)
  parts.push(`<text x="615" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">one abstract — functional</text>`)
  // the failing plate
  parts.push(`<rect x="230" y="184" width="300" height="76" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="380" y="210" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">Refundable</text>`)
  parts.push(`<text x="380" y="232" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">one default method — refundPercent</text>`)
  parts.push(`<text x="380" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">zero abstract — NOT functional</text>`)
  // the law strip
  parts.push(`<rect x="30" y="284" width="700" height="34" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="380" y="306" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">@FunctionalInterface verifies the census — a second abstract method fails the compile</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks42c: Block[] = [
  {
    kind: 'heading',
    text: 'The functional census: one abstract method',
  },
  {
    kind: 'para',
    text: 'A functional interface is a contract whose abstract promises number exactly one. The count is a census, not a vibe: one abstract method — however many defaults, statics or constants ride along — and the contract is functional; two abstract methods and it is not; zero and it is not. The number matters because it is the exact shape a lambda expression converts to — the one-promise contract a short block of code can keep whole. Java’s most-used contracts are functional for precisely this reason, and the club’s own Permitted joins them: one promise, canLead(), one census line, functional.',
  },
  {
    kind: 'para',
    text: 'Run the census on the standing examples. Runnable — the contract of a task that can run — declares one abstract method, run, taking nothing and returning nothing. Comparator — the contract of an ordering — declares one abstract method, compare, taking two things and returning a negative number, zero, or a positive number. The club’s Permitted declares one abstract method, boolean canLead(), and passes the census just as cleanly. All three share the shape: one unkept promise, the implementor supplies one body, and a lambda could supply it instead.',
  },
  {
    kind: 'algorithm',
    title: 'The census, verified by annotation',
    lines: [
      { code: '@FunctionalInterface', note: 'a compile-time check, not a behaviour change' },
      { code: 'public interface Permitted {', note: 'the club’s lead permit' },
      { code: '  boolean canLead();', note: 'the one abstract method — the census passes' },
      { code: '  int MAX_SEATS = 24;', note: 'a constant — fields never vote in a method census' },
      { code: '}', note: 'one promise, one body owed' },
    ],
    note: 'The annotation is optional but the house style annotates every single-promise contract: if a later edit adds a second abstract method, the annotation turns a silent census change into a compile error at the scene. Refundable could not carry the annotation honestly — its only method is a default, so its abstract count is zero.',
  },
  {
    kind: 'para',
    text: 'The census has fine print, and every line of it is worth knowing. Default and static methods never count — they have bodies, so they are not promises. Constants never count — they are fields, and fields have no vote in a method census, which is why Permitted stays functional with MAX_SEATS = 24 riding along. Redeclarations of Object methods never count either: Comparator restates equals purely to attach documentation, and a restatement of an Object method does not make it abstract — so Comparator keeps its census of one. And Refundable fails from the other side: its single method is a default, so the abstract count is zero, one short of functional, and no annotation can wish it otherwise. Count the unkept promises — that is the whole census.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Functional interface',
        def: 'A contract with exactly one abstract method — like Runnable, Comparator or the club’s Permitted. Defaults, statics, constants and Object-method redeclarations never enter the count.',
      },
      {
        term: '@FunctionalInterface',
        def: 'The annotation that asks the compiler to verify the functional census. A second abstract method anywhere in the contract becomes a compile error at the moment of the edit.',
      },
      {
        term: 'Sealed interface',
        def: 'A contract whose direct subtypes are enumerated in a permits clause — sealed interface Permitted permits Guide, Trekker. Sealed types were finalized in Java 17.',
      },
      {
        term: 'permits clause',
        def: 'The closed door list of a sealed type. Only the named classes may implement or extend; the list may also be omitted, in which case every direct subtype must live in the same source file.',
      },
      {
        term: 'non-sealed',
        def: 'The declaration a permitted subtype uses to reopen the door below itself — the sealing stops at this class and its subclasses are free again. Every permitted subtype must choose final, sealed, or non-sealed.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The sealed gate and the roster’s implements census',
  },
  {
    kind: 'para',
    text: 'The committee has one more worry, and it is a worry about the future. The lead permit is a safety question — a trek leader carries people up a 1,646-metre trail — so the club wants the door list fixed and auditable: the classes that may ever sign Permitted should be enumerable, on paper, in one place. An ordinary interface is an open door: any class anywhere may implement it tomorrow, and nothing in the source records who has. Java 17’s sealed types close exactly this gap: the contract itself carries its own door list, and the compiler enforces it.',
  },
  {
    kind: 'algorithm',
    title: 'The sealed walk — the door list, and the refused stranger',
    lines: [
      { code: 'public sealed interface Permitted permits Guide, Trekker {', note: 'sealed in Java 17 — the door list is the contract' },
      { code: '  boolean canLead();', note: 'the one promise, unchanged' },
      { code: '}', note: 'Guide and Trekker are the only names on the list' },
      { code: '', note: '' },
      { code: 'public class Porter implements Permitted {', note: 'the surprise subclass — drafted in good faith' },
      { code: '  public boolean canLead() { return true; }', note: 'the body is perfect — and irrelevant' },
      { code: '}', note: 'COMPILE-TIME ERROR: Porter is not in the permits list' },
    ],
    note: 'The refusal happens at the gate, before any code runs. The permits clause is an allow-list, not an obligation: Trekker is named and currently signs only Refundable — its seat at the permit table is reserved for the day the committee promotes it. Each named class must also declare how the sealing continues, in its own header.',
  },
  {
    kind: 'figure',
    caption: 'The sealed gate. The sealed interface Permitted carries the clause permits Guide, Trekker — the door list is the contract, finalized in Java 17. Guide is named and implements it; Trekker is named and keeps its seat reserved while implementing Refundable only; a third class, Porter, is not on the list, so its attempt is stopped at the red gate and refused at compile time, however correct its body.',
    svg: jav42SealedSvg(),
  },
  {
    kind: 'para',
    text: 'Read the sealing law through the gate picture. A sealed interface enumerates its direct subtypes — the classes that may implement it and the interfaces that may extend it — and the compiler refuses every name not on the list, exactly as Porter learned. The list may be dropped entirely; then every direct subtype must live in the same source file as the sealed contract, which closes the door by geography instead of by name. And each permitted subtype must declare how the sealing continues: final — the line stops here; sealed — the line narrows again, with a permits clause of its own; or non-sealed — the door reopens below. The committee’s draft names Guide as final (the guide line is closed) and Trekker as non-sealed (senior-trekker subclasses may follow), and the payoff is auditability: code that handles every permitted subtype can be checked complete, because the compiler knows the full list.',
  },
  {
    kind: 'para',
    text: 'Close the lesson the way it opened — with the club’s census, now in its final form. Two contracts exist: Permitted for the lead, Refundable for the money. Guide signs both — 2 contracts — and the roster’s two tier-G members, Asha and Esha, are its objects: 2 of the 5 members, each constructing through the Guide chain with leadCount 3, each keeping the permit with a public canLead(), each paying the Guide-priced fee of 2,400 before the 20 percent discount lands it at 1,920. The ordinary Trekker signs Refundable only — 1 contract — and its tier-T riders, Bala and Divya, cancel on the standard ladder like everyone else. Chetan, the maintenance member, never enters the permit question at all. One bloodline, five members, two contracts, one census.',
  },
  {
    kind: 'table',
    caption: 'The implements census of the 2026 roster — classes, contracts, and the permit.',
    head: ['Class', 'extends', 'implements', 'Contracts signed', 'The permit'],
    rows: [
      ['Guide', 'Member', 'Permitted, Refundable', '2', 'signed — canLead() kept, leadCount 3'],
      ['Trekker', 'Member', 'Refundable', '1', 'not signed — the seat is reserved under the seal'],
      ['Porter (drafted)', '—', 'hoped for Permitted', '0', 'refused at compile time — not in permits'],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Three lenses, three standing question families',
    text: 'The registers close this lesson with its three banks of questions. The diamond bank: two clashing defaults, one class — predict the compile error, then the resolution through InterfaceName.super. The functional bank: count the abstract methods only — Runnable, Comparator and Permitted pass, Refundable fails at zero, and Object-method redeclarations never count. The sealed bank: read the permits clause as a closed allow-list, know that an unlisted class never compiles, and know the three continuations — final, sealed, non-sealed. AP CS A rides the first two families heavily; the OCA/OCP registers hit all three.',
  },
  {
    kind: 'para',
    text: 'One step remains in this chapter’s arc, and it is a step the contracts themselves will take. Lesson 4.3 gives contracts type parameters: a comparison contract that names the thing compared, a list contract that names the thing held — an ArrayList of Trail standing beside an ArrayList of Member, three trails against five members, distinct to the compiler. The honest twist is already waiting: at run time both erase to the same class, the compiler checks and the JVM forgets. The implements list you can now read fluently is about to carry angle brackets — and every census of this lesson will need one more column.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club’s cancellation contract is declared exactly as: interface Refundable { default int refundPercent(int days) { return days > 7 ? 100 : 50; } }. A member cancels a Kalsubai booking 8 days before the trek. What does refundPercent(8) return?',
        options: [
          '0 — the window has closed',
          '24 — the contract cap',
          '50 — the half window',
          '100 — the full window',
          '8 — the day count echoes back',
        ],
        answer: 3,
        explain: 'Right: the default body tests its parameter — 8 > 7 is true — so the ternary yields 100, the full window, 8 days out. 0 fails because the policy has no zero window: some refund is always due on a signed booking. 24 fails because that is MAX_SEATS, the seat cap of the Permitted contract — a constant, not a refund value. 50 fails because that is the other window, the one for 7 or fewer days. 8 fails because the method returns a percentage, never the day count — the argument goes in, the policy comes out.',
      },
      {
        q: 'The monsoon desk drafts class MonsoonTrekker implements Refundable, MonsoonRefundable, where BOTH interfaces carry a default refundPercent(int days). The class body is empty. What does the compiler do?',
        options: [
          'It compiles, and Refundable wins because it is listed first',
          'It compiles, and MonsoonRefundable wins because its body is simpler',
          'It compiles once the class is marked abstract',
          'It compiles, because the superclass Member supplies the method',
          'It refuses to compile — the class MUST override refundPercent',
        ],
        answer: 4,
        explain: 'Right: two inherited default bodies for one signature is a clash the compiler will not settle silently — the class must override refundPercent, with its own body or a delegation such as Refundable.super.refundPercent(days). Listing order decides nothing, so the first option fails. No simplicity rule exists anywhere in the resolution, so the second fails. Marking the class abstract does not dissolve the clash — the two bodies are still inherited, so the third fails. And the superclass-wins rule applies only when the superclass actually declares the method — Member supplies no refundPercent, so the fourth fails.',
      },
      {
        q: 'Which of these types passes the functional interface census — exactly one abstract method?',
        options: [
          'Refundable — its single method refundPercent counts',
          'An interface with two abstract methods and one static method',
          'Permitted — the one abstract method boolean canLead()',
          'Member — it has exactly one constructor, so exactly one abstract method',
          'A sealed interface with no abstract methods at all',
        ],
        answer: 2,
        explain: 'Right: the census counts abstract methods, and Permitted carries exactly one — boolean canLead() — while its constant MAX_SEATS never votes. Refundable fails at zero abstract methods: its only method is a default, a body already kept. Two abstract methods already exceed the census, and static methods never count, so the second option fails. Member is a class, not an interface, and constructors have no place in a method census, so the third fails. Sealing governs who may implement — never the method count — and zero abstract is still not one, so the last fails.',
      },
      {
        q: 'Inside a contract, the declaration int MAX_SEATS = 24; is implicitly —',
        options: [
          'private static final',
          'public static final',
          'public abstract',
          'protected static final',
          'static only — finality is up to each implementor',
        ],
        answer: 1,
        explain: 'Right: every contract field is implicitly public static final — MAX_SEATS is a constant visible to every implementor, fixed once in the contract at 24. private would hide the constant from the very implementors the contract serves, so the first fails. public abstract is the implicit form of contract methods, and no field can be abstract — a field must hold a value, so the third fails. protected is not an interface level for members — contracts face the world — so the fourth fails. And finality is never the implementor’s choice: no code anywhere may reassign MAX_SEATS, so the fifth fails.',
      },
      {
        q: 'The implements census of the 2026 roster: what does the ordinary Trekker class implement?',
        options: [
          'Permitted and Refundable — every class signs both club contracts',
          'Permitted only — every class that walks may lead',
          'Refundable only — the cancellation policy without the lead permit',
          'Neither — only Guide implements anything at all',
          'It extends Permitted instead of implementing it',
        ],
        answer: 2,
        explain: 'Right: the census is asymmetric by design — Guide signs Permitted and Refundable, 2 contracts, while the ordinary Trekker signs Refundable only, 1. Not every class signs both, so the first fails — the lead permit belongs to the guides. The trekker does not sign Permitted either, so the second fails: walking is a roster fact, leading is a permit. The fourth fails because Trekker genuinely implements Refundable — it inherits the default refundPercent like every booker. The fifth fails twice over: Trekker extends Member, its one bloodline, and classes implement contracts — extending a contract is a move reserved for other contracts.',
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
            q: 'Walk the club’s cancellation policy on both windows. The contract reads: interface Refundable { default int refundPercent(int days) { return days > 7 ? 100 : 50; } }. (a) Compute refundPercent(8) and refundPercent(3). (b) A Kalsubai DayTrip costs 6,000 rupees (fee 500 × 12 seats) and a Harishchandragad Expedition costs 7,000 rupees (fee 450 × 10 seats plus the 2,500 base). The Kalsubai booking is cancelled 8 days before the trek and the Harishchandragad booking 3 days before. What rupee amounts come back?',
            solution: [
              'Take the policy as a two-window ladder: days greater than 7 pays the full window, 100; 7 or fewer days pays the half window, 50 — one default body, two outcomes.',
              'So, refundPercent(8) tests 8 > 7, which is true, and returns 100 — the Kalsubai cancellation, 8 days out, falls in the full window.',
              'Now, refundPercent(3) tests 3 > 7, which is false, and returns 50 — the Harishchandragad cancellation, 3 days out, falls in the half window.',
              'Check the money: the Kalsubai refund is 6,000 × 100 ÷ 100 = 6,000 rupees back; the Harishchandragad refund is 7,000 × 50 ÷ 100 = 3,500 rupees back.',
              'Hence one default body priced both bookings with no switch and no implementor code: 100 above the week line, 50 at or below it.',
            ],
            answer: 'refundPercent(8) = 100 and refundPercent(3) = 50; the refunds are 6,000 rupees for the Kalsubai DayTrip and 3,500 rupees for the Harishchandragad Expedition.',
            figures: [
              {
                caption: 'The refund ladder: the policy’s two windows as heights — 8 days out lands on the 100-percent rung above the week line; 3 days out lands on the 50-percent rung at or below it.',
                svg: jav42RefundLadderSvg(),
              },
            ],
          },
          {
            q: 'Write the club’s Permitted contract with no explicit modifiers — one abstract method canLead() and one constant MAX_SEATS = 24 — then state, for each member, the modifiers the compiler supplies implicitly. Finally, explain why an implementor’s canLead() body must carry the word public, and what its absence produces.',
            solution: [
              'Take the minimal honest form: the interface keyword, the name Permitted, the method boolean canLead(); and the field int MAX_SEATS = 24.',
              'So, the method line means public abstract boolean canLead(); — the compiler supplies both modifiers the moment the semicolon lands, because a contract promises public behaviour and carries no bodies.',
              'Now, the field line means public static final int MAX_SEATS = 24; — every implementor, Guide today and Trekker whenever it signs, reads the same constant 24, and no code anywhere may assign it again.',
              'Check the implementor: Guide writes public boolean canLead() — drop the public and the body lands at package access, more restrictive than the contract promised, so the compiler reports the weakened-access error and refuses the file.',
              'Hence the contract stays minimal and its meanings stay maximal: two lines in, four modifiers implied, and the public promise enforced at every implementation site.',
            ],
            answer: 'Methods are implicitly public abstract; fields are implicitly public static final; an implementor body missing public is a compile error for weakening access.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Run the implements census on the 2026 roster. Class Guide extends Member implements Permitted, Refundable; class Trekker extends Member implements Refundable. (a) How many contracts does each class sign? (b) Which of the five members — Asha, Bala, Chetan, Divya, Esha — hold the lead permit, given the two Guides are Asha and Esha? (c) What seat cap does a permitted leader fill, and where is that number declared?',
            solution: [
              'Take the two declarations and count the comma list: Guide signs Permitted and Refundable — 2 contracts — while the ordinary Trekker signs Refundable only — 1 contract.',
              'So, the permit lives on the Guide side alone: the Guides are Asha and Esha, 2 of the 5 members, and only their objects answer canLead() with the Guide body — leadCount 3, greater than zero, true.',
              'Now, the other members ride classes that never signed Permitted — Bala and Divya on the ordinary Trekker, Refundable only — so no cast and no wish grants them the permit; 4.1’s instanceof census already refuses it.',
              'Check the cap: a permitted leader may fill at most MAX_SEATS = 24 seats — the constant declared once in the Permitted contract, implicitly public static final, inherited by every implementor.',
              'Hence the census reads: Guide 2 contracts, Trekker 1, permit-holders Asha and Esha, cap 24 — one bloodline shared, two contract lists, different by design.',
            ],
            answer: 'Guide signs 2 contracts (Permitted, Refundable); the ordinary Trekker signs Refundable only; the permit-holders are Asha and Esha — 2 of 5 members; the cap is MAX_SEATS = 24, declared in the contract.',
          },
          {
            q: 'The committee opens a monsoon desk with a second refund contract, and drafts class MonsoonTrekker implements Refundable, MonsoonRefundable with an empty body, where interface MonsoonRefundable carries default int refundPercent(int days) { return 100; } and Refundable keeps its standard ladder days > 7 ? 100 : 50. (a) Does MonsoonTrekker compile? (b) Repair it by overriding refundPercent with the single statement return Refundable.super.refundPercent(days);. (c) Predict refundPercent(8) and refundPercent(3) after the repair — and say what the two answers become if the delegation is switched to MonsoonRefundable.super.refundPercent(days).',
            solution: [
              'Take the inheritance picture: MonsoonTrekker receives two default bodies for the one signature refundPercent(int days) — the standard ladder from Refundable and the flat 100 from MonsoonRefundable.',
              'So, the compiler refuses the ambiguity — two inherited defaults for one method is a clash no silent rule resolves, and the empty-body class does not compile.',
              'Now, the repair: an override in the class itself, whose body delegates to the standard ladder with return Refundable.super.refundPercent(days); — the InterfaceName.super syntax names the chosen contract in writing.',
              'Check the predictions: through the standard ladder, refundPercent(8) returns 100 — 8 > 7 is true — and refundPercent(3) returns 50 — 3 > 7 is false.',
              'Hence the delegation is the decision: switched to MonsoonRefundable.super, both calls return the flat 100, because that default never consults the calendar at all.',
            ],
            answer: 'Before the repair it does not compile — the clash must be overridden; after the Refundable.super delegation the answers are 100 and 50; after the MonsoonRefundable.super delegation both answers are 100.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Run the functional census on four types — Runnable, Comparator, the club’s Permitted, and Refundable. For each, count the abstract methods and say whether @FunctionalInterface would verify it. Address the Comparator subtlety: it redeclares equals from Object — does that redeclaration count against the census?',
            solution: [
              'Take the census rule first: a functional interface has exactly one abstract method — defaults, statics, constants and redeclarations of Object methods never enter the count.',
              'So, Runnable passes with its single abstract run(), and Comparator passes with its single abstract compare — the equals redeclaration restates an Object method, and restatements of Object methods are never abstract: they document, they do not count.',
              'Now, the club’s Permitted passes too: its one abstract method is boolean canLead(); the constant MAX_SEATS = 24 is a field, and fields have no vote in a method census.',
              'Check Refundable: its only method, refundPercent, is a default — it carries a body, so the abstract count is zero, one short of the census, and the annotation would refuse it.',
              'Hence the verdicts: Runnable, Comparator and Permitted are functional; Refundable is not — the census counts unkept promises, and Refundable keeps its only one.',
            ],
            answer: 'Runnable (run), Comparator (compare) and Permitted (canLead) each pass with one abstract method; Refundable fails with zero; the equals redeclaration never counts.',
            figures: [
              {
                caption: 'The functional census plate: three passing contracts, each with exactly one abstract method, and Refundable failing at zero abstract — one default, no promises left unkept.',
                svg: jav42FunctionalCensusSvg(),
              },
            ],
          },
          {
            q: 'The committee seals the lead permit in Java 17: public sealed interface Permitted permits Guide, Trekker. (a) A helper class is drafted as Porter implements Permitted — does it compile? (b) Trekker is named in the permits clause yet implements only Refundable today — is that legal, and what does the naming reserve? (c) What must every class named in a permits clause declare about continuing the sealing, and what does the choice non-sealed mean?',
            solution: [
              'Take the gate seriously: the permits clause is the entire door list — Guide and Trekker — and Porter is not on it, so the compiler refuses Porter implements Permitted however correct its canLead() body is.',
              'So, the refusal is the point of sealing: the door list is closed and auditable, and no surprise subclass joins the contract family without the committee editing the interface itself.',
              'Now, the named-but-unsigned case: permits is an allow-list, not an obligation — Trekker legally implements Refundable only today, and its name in the clause reserves its seat for the day the senior trekkers qualify for the permit.',
              'Check the continuation law: every class named in a permits clause must declare how the sealing continues — final, so the line stops; sealed, so the line narrows again with a further permits; or non-sealed, so the door reopens below.',
              'Hence the committee can write Guide as final and Trekker as non-sealed: the guide line closes, the trekker line reopens, and the compiler audits every door.',
            ],
            answer: 'Porter does not compile — it is not in the permits list; Trekker stays legal with Refundable only, its seat reserved; each named subtype must declare final, sealed or non-sealed — non-sealed reopens subclassing below it.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 43 part part-jav43-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE TWO SHELVES: the pre-generics shelf of Object   */
/* (every read a cast, the wrong object a runtime crash at the read)  */
/* against the parameterized shelf of Trail (the compiler standing    */
/* at the door, refusing a Member at the line).                       */
/* ------------------------------------------------------------------ */

function jav43ShelvesSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 840 470" role="img" aria-label="The two shelves. Left, the 2004 shelf of Object: the door checks nothing, a Trail and a Member sit side by side in the slots, every read needs a cast, and the wrong object off the shelf crashes at the read with a ClassCastException far from the line that armed it. Right, the parameterized shelf of Trail: the compiler stands at the door, accepts the three Trails, refuses a Member at the line, and every read hands back a Trail with no cast written.">`)
  parts.push(`<defs><marker id="jav43aArr" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="420" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">two shelves, two eras — the shelf of everything against the shelf of Trail</text>`)
  // LEFT PANEL — the 2004 shelf of Object
  parts.push(`<rect x="22" y="44" width="394" height="330" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="219" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the 2004 shelf — a shelf of Object</text>`)
  parts.push(`<text x="219" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">the door checks nothing — every add is accepted</text>`)
  parts.push(`<rect x="52" y="104" width="334" height="132" rx="8" fill="none" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="219" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">ArrayList — no type argument, the 2004 form</text>`)
  parts.push(`<text x="219" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">slot 0 — a Trail (Kalsubai)</text>`)
  parts.push(`<text x="219" y="174" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">slot 1 — a Trail (Rajgad)</text>`)
  parts.push(`<text x="219" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">slot 2 — a Member (Asha) — slipped in</text>`)
  parts.push(`<text x="219" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the shelf cannot tell them apart — all are Object</text>`)
  parts.push(`<text x="219" y="262" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">read 0 with a cast to Trail — survives</text>`)
  parts.push(`<text x="219" y="284" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">read 2 with a cast to Trail — ClassCastException</text>`)
  parts.push(`<text x="219" y="314" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">the crash lands at the read</text>`)
  parts.push(`<text x="219" y="340" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">armed at the add — three lines earlier</text>`)
  // RIGHT PANEL — the parameterized shelf of Trail
  parts.push(`<rect x="424" y="44" width="394" height="330" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="621" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the parameterized shelf — a shelf of Trail</text>`)
  parts.push(`<text x="621" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#2563eb">the compiler stands at the door</text>`)
  parts.push(`<rect x="454" y="104" width="334" height="132" rx="8" fill="none" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="621" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">ArrayList&lt;Trail&gt; — the argument in the declaration</text>`)
  parts.push(`<text x="621" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">slot 0 — a Trail (Kalsubai)</text>`)
  parts.push(`<text x="621" y="174" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">slot 1 — a Trail (Harishchandragad)</text>`)
  parts.push(`<text x="621" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">slot 2 — a Trail (Rajgad)</text>`)
  parts.push(`<text x="621" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">every read hands back a Trail</text>`)
  parts.push(`<text x="621" y="262" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">add a Trail — accepted at the door</text>`)
  parts.push(`<text x="621" y="284" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">add a Member — REFUSED at the line</text>`)
  parts.push(`<text x="621" y="314" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">no suitable method found for add(Member)</text>`)
  parts.push(`<text x="621" y="340" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the bug dies at the desk — no run needed</text>`)
  // the law strip
  parts.push(`<rect x="22" y="396" width="796" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="420" y="418" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the shelf of everything trusts you and crashes at the read</text>`)
  parts.push(`<text x="420" y="440" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the shelf of Trail checks at the door — and the wrong kind never gets in</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks43a: Block[] = [
  {
    kind: 'heading',
    text: 'The shelf of everything — the pre-generics price',
  },
  {
    kind: 'para',
    text: 'The chapter has grown the club’s world twice over. Lesson 4.1 traced the bloodline — Guide under Member, the abstract Trip above DayTrip and Expedition — and priced the dispatch verdict; lesson 4.2 pinned the contracts, from canLead to the sealed permits list. What the club still does not own is a container that grows. Chapter 2’s arrays served nobly, but their one rigid law — the fixed length, chosen at creation and never revisited — was priced there honestly, and a trek club’s season does not stay the same size. The 2026 committee wants shelves: a shelf of trails holding exactly the three the club walks — Kalsubai at 1,646 m, Harishchandragad at 1,422 m and Rajgad at 1,318 m — and a shelf of members holding all five.',
  },
  {
    kind: 'para',
    text: 'Java’s shelf is the ArrayList class — the growable list that chapter 6 will make the backbone of the club’s collections. An ArrayList begins small and grows by one each time an element is added: no capacity arithmetic by hand, no ch. 2 resizing loop. But growability is only half of what a shelf must decide. The other half is what it is allowed to hold, and Java has given two very different answers to that question in its lifetime — an old answer that trusted the programmer completely, and a modern answer that checks at the door. This lesson walks both, because the modern answer cannot be understood honestly without the old one, and because the difference between them hides the single most surprising fact about how Java runs your code.',
  },
  {
    kind: 'para',
    text: 'The old answer rests on one type. Generic programming means writing code that works for objects of many types, and the pre-generics world achieved it with a shelf of Object — the ancestor at the very top of the class hierarchy that lesson 4.1’s diagram drew. Because every reference type descends from Object, a shelf that holds Object holds anything: a Trail, a Member, a String, whatever arrives at the door. That permissiveness is total, and it is priced in two currencies the club pays on every single read. The program below is the honest 2004 form — pinned in this chapter’s ledger as the pre-generics era — run against the club’s own objects.',
  },
  {
    kind: 'algorithm',
    title: 'The 2004 shelf — the pre-generics program',
    lines: [
      { code: 'import java.util.ArrayList;', note: 'the shelf class, brought in by name' },
      { code: '// the ch. 3 Trail objects and Member objects, constructed once', note: 'the standing world, carried forward — kalsubai, rajgad, asha' },
      { code: 'ArrayList shelf = new ArrayList();', note: 'no type argument — the 2004 form' },
      { code: 'shelf.add(kalsubai);', note: 'a Trail goes on the shelf — accepted' },
      { code: 'shelf.add(rajgad);', note: 'a Trail goes on the shelf — accepted' },
      { code: 'shelf.add(asha);', note: 'a MEMBER goes on the shelf — also accepted' },
      { code: 'Trail t = (Trail) shelf.get(0);', note: 'read 0 — the cast survives: a Trail lives there' },
      { code: 'Trail u = (Trail) shelf.get(2);', note: 'read 2 — the cast LIES: a Member lives there' },
    ],
    note: 'The program compiles without one complaint. Every add is legal because everything is an Object; both casts are legal because a cast is a promise the compiler cannot verify. When the refusal comes, it is the runtime’s, on the last line — aimed at a reader who never made the mistake.',
  },
  {
    kind: 'table',
    caption: 'The 2004 shelf’s ledger — what the compiler does with each line, and what the runtime does instead.',
    head: ['The line', 'The compiler', 'The runtime'],
    rows: [
      ['add the Kalsubai Trail', 'accepts — a Trail is an Object', 'the Trail sits in slot 0'],
      ['add the Rajgad Trail', 'accepts — a Trail is an Object', 'the Trail sits in slot 1'],
      ['add Asha, a Member', 'accepts — a Member is an Object too', 'the Member sits in slot 2 — the trap is armed'],
      ['read 0 with a cast to Trail', 'accepts — a cast cannot be checked here', 'survives — a Trail really lives there'],
      ['read 2 with a cast to Trail', 'accepts — a cast cannot be checked here', 'ClassCastException — a Member lives there'],
    ],
  },
  {
    kind: 'para',
    text: 'Price the crash before fixing the design, because its location is the real scandal. The crime is committed at the third add — the line that let a Member onto a shelf of trails. The sentence is carried out on the last line, by a cast written by somebody who merely assumed the shelf was honest. Nothing points back: the exception names the read line, not the add line, and in a real program the two can sit in different files, written months apart by different hands.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Noise — every read of a shelf of Object must spell a cast, so the honest reads pay the tax the dishonest ones caused.',
      'Unchecked promises — the compiler accepts every cast, because the shelf can only promise Object at a read.',
      'Mislocated failure — the wrong object enters at an add and detonates at a read, far from the line that armed it.',
    ],
  },
  {
    kind: 'para',
    text: 'It is worth pausing on why the old shelf accepted everything, because the answer is a chapter theme in miniature. Lesson 4.1 drew the hierarchy with Object at the very top: every Trail is an Object, every Member is an Object, and every Guide is both a Member and an Object. A shelf of Object is therefore a shelf that speaks only the least common language — it can hold anything because it promises nothing. Chapter 2’s arrays made the opposite trade: a Trail array holds trails only, and its length is fixed at birth. The 2004 shelf chose flexibility and paid in trust; the array chose rigidity and kept its type. The modern shelf, as the next section shows, buys both — but the purchase has a receipt, and the receipt is this lesson’s title.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The compatibility bet — why 2004 still lives in the bytecode',
    text: 'Generics arrived with Java 5 in 2004, and the designers faced a hard constraint: programs already compiled had to keep running unchanged, side by side with new generic code. They kept one virtual machine and one ArrayList class for everybody, and implemented the new type checks as a compile-time overlay rather than a runtime mechanism. The choice held the ecosystem together — and it is also why this chapter pins THE ERASURE VERDICT, arriving in the next section: the shelf of trails and the shelf of members share one runtime class. Hold the two-sided fact now and the rest of the lesson becomes consequence: the compiler adds the checks, the JVM forgets the parameter.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Generic programming',
        def: 'Writing code that works for objects of many types without rewriting it per type. The club’s one shelf class serves trails and members alike — that reuse is the whole point.',
      },
      {
        term: 'Object (the root type)',
        def: 'The class at the very top of Java’s type hierarchy; every reference type descends from it, so a variable of type Object can name any object at all. The 2004 shelf exploited exactly that permissiveness.',
      },
      {
        term: 'Type argument',
        def: 'The specific type supplied to a generic type in a declaration — Trail for a shelf of Trail, Member for a shelf of Member. It is written between angle brackets in code and spoken in words in prose.',
      },
      {
        term: 'Parameterized type',
        def: 'A generic type together with its supplied type argument — the shelf of Trail as one single, checkable type, distinct from the shelf of Member even though both compile to one runtime class.',
      },
      {
        term: 'Cast',
        def: 'An explicit instruction to treat an expression as a more specific type — the Trail cast in front of a read. In the pre-generics world the compiler accepted every such promise; the runtime was left to keep it or break it.',
      },
      {
        term: 'ClassCastException',
        def: 'The runtime’s refusal when a cast does not match the object’s actual class — the Member read as a Trail. It lands at the cast line, not at the line that stored the wrong object.',
      },
    ],
  },
  {
    kind: 'figure',
    caption: 'The two shelves. Left — the 2004 shelf of Object: the door checks nothing, a Trail and a Member sit side by side, every read needs a cast, and the wrong object off the shelf crashes at the read, far from the add that armed it. Right — the parameterized shelf of Trail: the compiler stands at the door, accepts the trails, refuses a Member at the line with no suitable method found for add(Member), and every read hands back a Trail with no cast written.',
    svg: jav43ShelvesSvg(),
  },
  {
    kind: 'para',
    text: 'So the old world must be left behind, and the fix is famously small: one declaration. Since Java 5 the shelf declaration carries a type argument, and that single addition turns the shelf from a container that trusts you into a container that checks you. The next two sections price that change at the door and at the read — and then ask the uncomfortable question of where the checking actually lives. The club’s two shelves are the pinned census of this lesson: 3 trails on one, 5 members on the other, and never the twain.',
  },
  {
    kind: 'heading',
    text: 'The parameterized world — the compiler checks at the door',
  },
  {
    kind: 'para',
    text: 'Write the argument and the shelf stops being a shelf of everything. A declaration of an ArrayList of Trail names the element type the way a variable declaration names its type, and the compiler polices both directions of the shelf from that one fact. What goes in must be a Trail, or the door refuses. What comes out is a Trail, so the read needs no cast. A second shelf declared as an ArrayList of Member draws a different door with the same rule: the two shelves of this lesson’s census — the 3-trail shelf and the 5-member shelf — are different types to the compiler, checked separately, mixed never.',
  },
  {
    kind: 'algorithm',
    title: 'The two shelves, declared with their type arguments',
    lines: [
      { code: 'ArrayList<Trail> trails = new ArrayList<>();', note: 'a shelf of Trail — the argument lives in the declaration' },
      { code: 'trails.add(kalsubai);', note: 'fine — a Trail onto the trail shelf' },
      { code: 'trails.add(harishchandragad);', note: 'fine — a Trail onto the trail shelf' },
      { code: 'trails.add(rajgad);', note: 'fine — three trails, the census pinned' },
      { code: 'ArrayList<Member> members = new ArrayList<>();', note: 'a shelf of Member — a different type of shelf' },
      { code: 'members.add(asha);', note: 'fine — a Member onto the member shelf' },
      { code: '// then Bala, Chetan, Divya and Esha — five members in all', note: 'the roster completes the second census' },
      { code: 'trails.add(asha);', note: 'NEVER COMPILES — the door refuses a Member' },
    ],
    note: 'The bare angle brackets on the right-hand side are the diamond — javac infers the type argument from the variable’s declared type, so Trail is written once and once only. The last line is left in on purpose: it is the refusal this section prices.',
  },
  {
    kind: 'para',
    text: 'The read side improves by exactly the amount the write side did. The old shelf could promise only an Object, so every read opened with a cast; the new shelf promises a Trail, so a read of any slot arrives already typed — no cast written by you, no promise you have to keep, no gamble taken at the desk. Notice the economy of the trade: the declaration tells the compiler what every read returns, once, so a season’s hundred reads cost nothing at the keyboard. One declaration replaces a hundred promises.',
  },
  {
    kind: 'para',
    text: 'The refusal at the door deserves to be read slowly, because it is the pinned witness of the parameterized world. The attempt to add Asha — a Member, and even a Guide — to the trail shelf never compiles. The compiler’s message names the crime at the line: no suitable method found for add(Member). It does not say maybe, it does not defer the question to the runtime, and it does not require a test run: the wrong kind is caught at your desk, before a single trekker runs the program. Compare the 2004 shelf, where the same line compiled silently and the failure surfaced chapters later, in somebody else’s cast.',
  },
  {
    kind: 'algorithm',
    title: 'The refusal — the compiler names the type at the line',
    lines: [
      { code: 'trails.add(kalsubai);', note: 'fine — a Trail through the trail door' },
      { code: 'trails.add(asha);', note: 'never compiles — Asha is a Member' },
      { code: '// javac answers, at this very line:', note: 'the refusal is attached to the add' },
      { code: '// error: no suitable method found for add(Member)', note: 'the pinned message — the type is named at the line' },
    ],
    note: 'This is the compile-time refusal of the chapter’s ledger: the parameterized world rejects the line before the program exists, and the message names the type that did not fit. The fix — delete the line, or move Asha to the member shelf — is found in seconds, by the person who wrote the bug.',
  },
  {
    kind: 'table',
    caption: 'The shelf census under the two eras — what each shelf holds, what each door refuses, and what each read hands back.',
    head: ['Shelf', 'Holds', 'A Trail at the door', 'A Member at the door', 'A read hands back'],
    rows: [
      ['the 2004 shelf of Object', 'anything — trails and members mixed', 'accepted', 'accepted, silently', 'an Object — every read needs a cast'],
      ['the shelf of Trail', 'exactly the 3 trails', 'accepted', 'refused at the line', 'a Trail — no cast written'],
      ['the shelf of Member', 'exactly the 5 members', 'refused at the line', 'accepted', 'a Member — no cast written'],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Three verdicts to keep apart — the standing trap',
    text: 'The exam registers — OCA, OCP, and the AP CS A multiple choice — repeatedly test the difference between the three things a program can say when a type does not fit. In the parameterized world, an add that does not fit is a compile error that names the type at the line. In the cast world, a mismatched read is the runtime’s ClassCastException. In the raw world of the next section, the program says neither: it accepts everything and pays with a warning. Learn to identify the verdict from where the failure lands — before the program runs, while it runs, or never at all — and these questions stop being risky.',
  },
  {
    kind: 'para',
    text: 'So the checks are real — the door refuses, the read arrives typed. The natural next question is the one this lesson is named for. If the trail shelf and the member shelf are genuinely different types, policed differently at every door, then the running program must carry two different classes — one per kind of shelf, the way the club keeps one ledger per kind of member. Ask the JVM. The answer is the most quoted verdict in this chapter, and it rearranges everything you thought you just learned.',
  },
]

// ---------------------------------------------------------------------------
// seat 43 part part-jav43-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE ERASURE PLATE: at compile time, two distinct   */
/* checked types (the shelf of Trail, the shelf of Member); erasure   */
/* strikes the type argument through, and at runtime one plate        */
/* remains — the single class java.util.ArrayList carrying Object.    */
/* ------------------------------------------------------------------ */

function jav43ErasureSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 840 470" role="img" aria-label="The erasure plate. At compile time the compiler knows two different types: the shelf of Trail with three trails admitted and a Member refused at the line, and the shelf of Member with five members admitted and a Trail refused at the line. Erasure strikes the type argument through. At runtime one plate remains: the single class java.util.ArrayList, whose elements are plain Object references — the getClass call cannot tell the two shelves apart.">`)
  parts.push(`<defs><marker id="jav43bArr" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#334155"/></marker><marker id="jav43bArrA" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="420" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">one compile time, two checked types — one runtime, one erased class</text>`)
  // COMPILE-TIME PANEL
  parts.push(`<rect x="22" y="44" width="796" height="176" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="420" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">COMPILE TIME — the compiler knows two different types</text>`)
  parts.push(`<rect x="62" y="88" width="320" height="100" rx="8" fill="none" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="222" y="110" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the shelf of Trail</text>`)
  parts.push(`<text x="222" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">ArrayList&lt;Trail&gt; — 3 trails admitted</text>`)
  parts.push(`<text x="222" y="154" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">add a Member — refused at the line</text>`)
  parts.push(`<text x="222" y="176" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">reads arrive as Trail — no cast written</text>`)
  parts.push(`<rect x="458" y="88" width="320" height="100" rx="8" fill="none" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="618" y="110" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the shelf of Member</text>`)
  parts.push(`<text x="618" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">ArrayList&lt;Member&gt; — 5 members admitted</text>`)
  parts.push(`<text x="618" y="154" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">add a Trail — refused at the line</text>`)
  parts.push(`<text x="618" y="176" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">reads arrive as Member — no cast written</text>`)
  // arrows into the erasure band
  parts.push(`<line x1="222" y1="190" x2="222" y2="207" stroke="#334155" stroke-width="1.5" marker-end="url(#jav43bArr)"/>`)
  parts.push(`<line x1="618" y1="190" x2="618" y2="207" stroke="#334155" stroke-width="1.5" marker-end="url(#jav43bArr)"/>`)
  // ERASURE BAND
  parts.push(`<rect x="22" y="210" width="796" height="44" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="420" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">ERASURE — the type argument is struck through</text>`)
  parts.push(`<text x="420" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the checks happened at compile time — none of them reaches the runtime</text>`)
  // arrow into the runtime plate
  parts.push(`<line x1="420" y1="254" x2="420" y2="267" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#jav43bArrA)"/>`)
  // RUNTIME PLATE
  parts.push(`<rect x="180" y="270" width="480" height="112" rx="8" fill="none" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="420" y="292" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">RUNTIME — one class, no arguments</text>`)
  parts.push(`<text x="420" y="316" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">class java.util.ArrayList — printed by BOTH shelves</text>`)
  parts.push(`<text x="420" y="340" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the elements are plain Object — the Trail-ness is gone</text>`)
  parts.push(`<text x="420" y="362" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">getClass cannot tell the two shelves apart</text>`)
  // the law strip
  parts.push(`<rect x="22" y="396" width="796" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="420" y="418" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the compiler knows the difference — the JVM sees only java.util.ArrayList</text>`)
  parts.push(`<text x="420" y="440" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the type argument is a compile-time label, not a runtime fact</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks43b: Block[] = [
  {
    kind: 'heading',
    text: 'The erasure verdict — the JVM forgets',
  },
  {
    kind: 'para',
    text: 'The checks are real — so real that you would swear the running program must carry them somewhere. If the trail shelf and the member shelf are policed differently at their doors, the natural guess is that they are different classes at runtime, the way a Trail array and a Member array from ch. 2 are different runtime creations. Java lets you ask any object what its class is, and the club’s program asks both shelves the question directly. The two answers it gets back are the single most quoted fact about Java generics, and the reason this lesson carries the word honesty in its title.',
  },
  {
    kind: 'algorithm',
    title: 'Ask the JVM — the erasure-verdict program',
    lines: [
      { code: 'ArrayList<Trail> trails = new ArrayList<>();', note: 'the 3-trail shelf of the pinned census' },
      { code: 'trails.add(kalsubai);', note: 'Kalsubai, 1,646 m' },
      { code: 'trails.add(harishchandragad);', note: 'Harishchandragad, 1,422 m' },
      { code: 'trails.add(rajgad);', note: 'Rajgad, 1,318 m — three trails aboard' },
      { code: 'ArrayList<Member> members = new ArrayList<>();', note: 'the 5-member shelf of the same census' },
      { code: 'members.add(asha);', note: 'then Bala, Chetan, Divya and Esha — five aboard' },
      { code: 'System.out.println(trails.getClass());', note: 'ask the trail shelf its class at runtime' },
      { code: 'System.out.println(members.getClass());', note: 'ask the member shelf the same question' },
    ],
    note: 'The question is put to the objects themselves, after erasure has done its work — so the printout comes from the one class both shelves share. Read the two answers in the table below, then read them again.',
  },
  {
    kind: 'table',
    caption: 'The erasure verdict, printed — both shelves, asked at runtime, name the same class.',
    head: ['The shelf', 'The question asked at runtime', 'What the runtime prints'],
    rows: [
      ['the shelf of Trail — 3 trails', 'what is your class?', 'class java.util.ArrayList'],
      ['the shelf of Member — 5 members', 'what is your class?', 'class java.util.ArrayList'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the verdict slowly, because it deserves it: at runtime, both shelves print the same class — java.util.ArrayList. The type argument is erased. The shelf of trails and the shelf of members are two types to the compiler and one class to the JVM; the runtime never sees the Trail-ness or the Member-ness, and cannot, even in principle, tell the two shelves apart. Any question you put to a shelf about its element type gets the same non-answer for every shelf in every program: the argument is gone. This is THE ERASURE VERDICT of this chapter’s ledger, and everything else in the lesson is its consequence.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read the erasure verdict on both shelves and say what each side knows',
    steps: [
      'Take the two declarations of the pinned census: the trail shelf built to hold the 3 trails — Kalsubai at 1,646 m, Harishchandragad at 1,422 m and Rajgad at 1,318 m — and the member shelf built to hold the 5 members of the roster.',
      'So, ask each shelf its class at runtime. Both questions reach the same object machinery, because the type argument never left the compiler’s desk in the first place.',
      'Now, read the verdict off the printout: both lines say class java.util.ArrayList. The runtime class of the trail shelf and the runtime class of the member shelf are one class — not two, not similar, but the same.',
      'Check what each side therefore knows: the compiler knows the difference — it refused the Member at the trail door, refused the Trail at the member door, and typed every read — while the JVM knows only java.util.ArrayList, and the Trail-ness and the Member-ness are absent from the running program.',
      'Hence the two-sided honesty of the ledger: the checks are real but compile-time only. The type argument is a label on the declaration, not a fact of the machine — the JVM never sees it.',
    ],
    answer: 'Both prints read class java.util.ArrayList — the type argument is erased. The compiler knows the difference between the shelves; the runtime does not, and cannot.',
  },
  {
    kind: 'figure',
    caption: 'The erasure plate. At compile time there are two distinct, checked types — the shelf of Trail and the shelf of Member, each with its own door rules and its own cast-free reads. Erasure strikes the type argument through, and at runtime a single plate remains: the one class java.util.ArrayList, whose elements are plain Object references. The getClass question cannot tell the two shelves apart.',
    svg: jav43ErasureSvg(),
  },
  {
    kind: 'para',
    text: 'Erasure has two sides, and honesty means holding both at once. On the compiler’s side, the checks are added — real refusals at real doors, the Member turned away from the trail shelf before any program exists. On the JVM’s side, the parameter is forgotten — the compiled shelf class carries its elements as plain Object, exactly the 2004 shelf, because it is the 2004 shelf. The generic information is a compile-time overlay: the declaration you write is checked against the argument, and the bytecode the compiler emits is honest old pre-generics bytecode. A programmer who knows only the first half is shocked by the verdict above; a programmer who knows only the second half writes raw lists and calls the warnings noise. Both halves, held together, are the truth.',
  },
  {
    kind: 'para',
    text: 'The economy of the design is worth admiring before its costs. Because erasure throws the argument away, the whole family of shelves — trails, members, strings, anything — compiles to one class, one library file, one copy of every method. The C++ template makes the opposite trade: each instantiation there stamps a fresh class, a phenomenon its folklore calls template bloat. Java’s bet keeps the runtime small and the compatibility complete. The price is that no program, ever, can ask a shelf at runtime what it holds — the type argument is a label on the declaration, not a fact of the machine.',
  },
  {
    kind: 'para',
    text: 'Then where did the casts go? Nowhere — that is the second surprise. A read from the trail shelf arrives at your desk as a Trail with no cast written, but the erased read returns an Object; the reconciliation is a cast the compiler inserts for you at the boundary, where the value crosses from the erased world into your declared type. Your source got cleaner; the bytecode kept every cast it ever had. And the inserted cast is a real, checked cast: if a wrong element ever sits on a shelf that claims trails, the inserted cast fails at the read, exactly as a hand-written 2004 cast would. That fact is the engine of the heap pollution waiting at the end of this lesson.',
  },
  {
    kind: 'algorithm',
    title: 'The cast at the boundary — what a cast-free read compiles to',
    lines: [
      { code: '// what you write at the desk:', note: 'the parameterized read — no cast in sight' },
      { code: 'Trail t = trails.get(0);', note: 'a Trail comes back, as far as the desk can tell' },
      { code: '// what the erased class offers:', note: 'the type argument is not in the bytecode' },
      { code: '//   Object get(int i)', note: 'the one read the runtime class actually has' },
      { code: '// so the compiler inserts the boundary cast:', note: 'the cast moved — it did not vanish' },
      { code: '//   Trail t = (Trail) trails.get(0);', note: 'checked at runtime, written by javac' },
    ],
    note: 'The cast is still in the program — written by the compiler instead of by you, and checked at runtime exactly like a hand-written cast. This is the pinned boundary verdict: the erased read returns Object, and the compiler inserts the cast for you at the crossing.',
  },
  {
    kind: 'para',
    text: 'Pause for the contrast with ch. 2’s arrays, because the two containers make opposite bets. An array remembers its component type at runtime: the runtime itself refuses a wrong store, with the ArrayStoreException, because the type genuinely lives in the array object. A generic shelf remembers nothing — the runtime store check cannot exist, because there is no argument left to check against. That is why the compiler polices the parameterized world so hard at the doors: every check the runtime cannot perform must happen before the program runs, or not at all. The array pays for its runtime knowledge with fixed length; the shelf buys its growth with erasure.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Type erasure',
        def: 'The rule that the compiler removes the type argument when it emits bytecode: a shelf of Trail and a shelf of Member both become the one class java.util.ArrayList, whose elements are Object references. The JVM never sees the argument.',
      },
      {
        term: 'Raw type',
        def: 'A generic type used with its type argument simply left off — List without its element type. The pre-generics form: legal, warned about, permissive at every door, and Object at every read.',
      },
      {
        term: 'Unchecked warning',
        def: 'The compiler’s testimony that it is washing its hands: the line will compile, but the type safety the parameterized world would have given you is now yours to guarantee by hand. Named unchecked because the runtime check cannot exist after erasure.',
      },
      {
        term: 'Boundary cast',
        def: 'The cast the compiler inserts where a value crosses from the erased world of Object into your declared type. The price of a cast-free read is a compiler-written cast in the bytecode.',
      },
      {
        term: 'Compile-time overlay',
        def: 'What generics really are: an extra layer of checking applied by the compiler on top of pre-generics bytecode. The overlay explains both halves of the honesty — the checks are real, and the machine underneath is unchanged.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Now meet the raw type — the generic shelf with its argument simply left off, which is how the whole language looked before 2004. The raw form compiles: the compiler recognizes the shelf, reopens the old permissive door, and says its piece in a warning. Every add is accepted, exactly as in the old program; every read hands back an Object, so every read needs a cast. The raw type is not an error and not a museum piece — it is the compatibility mechanism itself, the shape in which pre-generics code keeps running today. When you meet one, the message is the pinned verdict of the raw world: the 2004 form, accepted with a warning, unsafe by design.',
  },
  {
    kind: 'algorithm',
    title: 'The raw type — the 2004 form under the modern compiler',
    lines: [
      { code: 'List raw = new ArrayList();', note: 'the raw type — no type argument anywhere' },
      { code: 'raw.add(kalsubai);', note: 'accepted — the raw door checks nothing' },
      { code: 'raw.add(asha);', note: 'accepted — the 2004 deal, reopened' },
      { code: 'Trail t = (Trail) raw.get(0);', note: 'every read needs a cast — the shelf promises only Object' },
      { code: '// javac answers the adds with the raw verdict:', note: 'a warning — never an error' },
      { code: '// warning: [unchecked] unchecked call to add(E)', note: 'as a member of the raw type java.util.List — one message, two lines' },
    ],
    note: 'The warning is the compiler’s only complaint, and its family name is unchecked: the code is the 2004 shelf wearing a modern badge. At runtime it behaves exactly like the pre-generics program of the first section, because byte for byte it is one.',
  },
  {
    kind: 'para',
    text: 'The craft answer when raw code is forced on you is narrow, and it is worth internalizing early. First, eliminate the warning if you honestly can — most raw uses are fixable by supplying the argument the declaration was missing. Second, when the raw form is forced on you by old code you cannot change, confine it: let the rawness live at the boundary, in one small place, and hand the rest of the program a parameterized shelf. Third, if a warning truly cannot be removed and you can prove the line safe, silence it on the narrowest scope that covers the proof — the annotation for the job exists, and a suppressed warning you cannot prove is a lie with the alarm unplugged.',
  },
  {
    kind: 'table',
    caption: 'The three verdicts of this chapter, side by side — where each failure is found, and by whom.',
    head: ['The world', 'The line that does not fit', 'The verdict', 'Found by'],
    rows: [
      ['the parameterized world', 'a Member added to a shelf of Trail', 'a compile error — no suitable method found for add(Member), the type named at the line', 'the compiler, at your desk'],
      ['the 2004 and raw world', 'a Member added to a raw shelf', 'accepted — only an unchecked warning', 'nobody — until a reader pays'],
      ['the cast world', 'a Member read as a Trail', 'ClassCastException at the read', 'the runtime, far from the crime'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The two-sided honesty — say it in one breath',
    text: 'THE COMPILER ADDS THE CHECKS; THE JVM FORGETS THE PARAMETER. Both halves are load-bearing. The erased class carries Object, and the compiler inserts the cast at the boundary — so a cast-free read at the desk is a checked cast in the machine. A programmer who believes only the first half is surprised by the erasure verdict; a programmer who believes only the second half treats warnings as noise. Hold both, and every strange generics fact still to come — invariance, the wildcard doors, the generic method, the heap pollution — stops being trivia and becomes consequence.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The erasure exam lens',
    text: 'Three standing questions ride this section through the OCA and OCP registers. What does a shelf print at runtime — class java.util.ArrayList, argument gone, for every shelf alike, whatever it holds. What does the raw type earn — a warning, never an error, because it is the compatibility door. And which failures are found by whom — the parameterized refusal at the desk, the ClassCastException at the read, the raw warning cashed by nobody until a reader pays it. The exam phrasings rotate; those three verdicts do not.',
  },
  {
    kind: 'para',
    text: 'Erasure also explains the two puzzles that close the lesson. Why can a method that totals shelves of trips not simply accept the day-trip shelf — because the compiler refuses the subtyping that would let an Expedition ride onto a day-trip shelf through the back door, and with erasure there is no runtime net to catch it. And how can one method serve every shelf the club owns — through the generic method, which brings its own type parameter to the door. Both answers live in the producer-consumer board of the next section, and the board is easier to read than its reputation suggests.',
  },
]

// ---------------------------------------------------------------------------
// seat 43 part part-jav43-c.ts
// ---------------------------------------------------------------------------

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

// ---------------------------------------------------------------------------
// seat 4R part part-jav4R-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE UNIT CONCEPT MAP: the three seats as stations   */
/* on one trail (the chain → the contracts → the type parameters),     */
/* with the dispatch arrow and the erasure plate drawn as the unit’s   */
/* two emblems.                                                        */
/* ------------------------------------------------------------------ */

function jav4RMapSvg(): string {
  const stations = [
    {
      chip: '4.1', title: 'The Chain',
      law1: 'super first — the parent rungs run', law2: 'the Guide discount: 20 percent',
      w1: '2 of 5 guides · 1,920 each · sum 3,840', w2: 'Trip census 6,000 + 7,000 = 13,000'
    },
    {
      chip: '4.2', title: 'The Contracts',
      law1: 'one bloodline, many contracts', law2: 'the diamond must be overridden',
      w1: '2 interfaces · refund 100 / 50', w2: 'MAX_SEATS 24 · permits Guide, Trekker'
    },
    {
      chip: '4.3', title: 'The Type Parameters',
      law1: 'the compiler checks, the JVM forgets', law2: 'PECS — extends reads, super writes',
      w1: '3 trails · 5 members · both ArrayList', w2: 'the raw warning · the generic method'
    }
  ]
  const xs = [36, 368, 700]
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 1092 336" role="img" aria-label="Unit 4 concept map: three stations on one trail. Station 4.1 The Chain: super first, the parent rungs run; the Guide discount 20 percent; witnesses 2 of 5 guides, 1,920 each, discount sum 3,840; the trip census 6,000 plus 7,000 equals 13,000. Station 4.2 The Contracts: one bloodline, many contracts; the diamond must be overridden; witnesses 2 interfaces, refund 100 or 50; MAX_SEATS 24, permits Guide and Trekker. Station 4.3 The Type Parameters: the compiler checks, the JVM forgets; PECS, extends reads, super writes; witnesses 3 trails, 5 members, both ArrayList; the raw warning and the generic method. Below the trail, the unit's two emblems: the dispatch arrow — the variable says Member, the object is a Guide, annualFee answers 1,920, not the parent 2,400; and the erasure plate — compile time, two types checked, Trail versus Member; runtime, one erased class java.util.ArrayList; the compiler inserts the casts while the JVM forgets.">`)
  parts.push(`<defs><marker id="jav4RMapArr" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<g font-family="ui-sans-serif, system-ui, sans-serif">`)
  parts.push(`<text x="36" y="44" font-size="12" fill="#64748b">the unit spine — the roster grows its type machinery</text>`)
  parts.push(`<text x="986" y="118" font-size="12" fill="#64748b">to ch.5</text>`)
  parts.push(`<line x1="16" y1="130" x2="30" y2="130" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<circle cx="24" cy="130" r="3" fill="#94a3b8"/>`)
  parts.push(`<line x1="968" y1="130" x2="1040" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav4RMapArr)"/>`)
  for (let i = 0; i < 2; i++) {
    const x1 = xs[i] + 264 + 4
    const x2 = xs[i + 1] - 4
    parts.push(`<line x1="${x1}" y1="130" x2="${x2}" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav4RMapArr)"/>`)
  }
  xs.forEach((x, i) => {
    const st = stations[i]
    parts.push(`<rect x="${x}" y="64" width="264" height="118" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
    parts.push(`<rect x="${x + 10}" y="72" width="44" height="18" rx="5" fill="#2563eb"/>`)
    parts.push(`<text x="${x + 32}" y="85" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${st.chip}</text>`)
    parts.push(`<text x="${x + 62}" y="86" font-size="13" fill="#1e293b" font-weight="700">${st.title}</text>`)
    parts.push(`<text x="${x + 10}" y="112" font-size="12" fill="#334155">${st.law1}</text>`)
    parts.push(`<text x="${x + 10}" y="129" font-size="12" fill="#334155">${st.law2}</text>`)
    parts.push(`<line x1="${x + 10}" y1="140" x2="${x + 254}" y2="140" stroke="#94a3b8" stroke-width="1"/>`)
    parts.push(`<text x="${x + 10}" y="158" font-size="12" fill="#2563eb">${st.w1}</text>`)
    parts.push(`<text x="${x + 10}" y="173" font-size="12" fill="#059669">${st.w2}</text>`)
  })
  // dashed connectors: station 1 down to the dispatch emblem, station 3 down to the erasure emblem
  parts.push(`<line x1="168" y1="182" x2="292" y2="216" stroke="#94a3b8" stroke-width="1.0" stroke-dasharray="4 3"/>`)
  parts.push(`<line x1="832" y1="182" x2="814" y2="216" stroke="#94a3b8" stroke-width="1.0" stroke-dasharray="4 3"/>`)
  // emblem 1 — the dispatch arrow
  parts.push(`<rect x="36" y="216" width="512" height="112" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="56" y="240" font-size="13" fill="#2563eb" font-weight="700">emblem 1 — the dispatch arrow</text>`)
  parts.push(`<rect x="56" y="254" width="156" height="26" rx="5" fill="#ffffff" stroke="#64748b" stroke-width="1.0"/>`)
  parts.push(`<text x="134" y="271" font-size="12" fill="#1e293b" text-anchor="middle">the variable: Member m</text>`)
  parts.push(`<line x1="216" y1="267" x2="252" y2="267" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav4RMapArr)"/>`)
  parts.push(`<rect x="260" y="254" width="172" height="26" rx="5" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="346" y="271" font-size="12" fill="#1e293b" text-anchor="middle">the object: a Guide</text>`)
  parts.push(`<text x="56" y="300" font-size="12" fill="#334155">annualFee() answers 1,920 — the Guide override</text>`)
  parts.push(`<text x="56" y="318" font-size="12" fill="#334155">not the parent 2,400 — the actual object decides</text>`)
  // emblem 2 — the erasure plate
  parts.push(`<rect x="572" y="216" width="484" height="112" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="592" y="240" font-size="13" fill="#7c3aed" font-weight="700">emblem 2 — the erasure plate</text>`)
  parts.push(`<text x="592" y="264" font-size="12" fill="#334155">compile time — two types checked: Trail vs Member</text>`)
  parts.push(`<text x="592" y="284" font-size="12" fill="#dc2626">runtime — one erased class: java.util.ArrayList</text>`)
  parts.push(`<text x="592" y="304" font-size="12" fill="#334155">the compiler inserts the casts · the JVM forgets</text>`)
  parts.push(`</g></svg>`)
  return parts.join('')
}

export const blocks4Ra: Block[] = [
  {
    kind: 'heading',
    text: 'The Unit Census — Four Lessons, One Arc',
  },
  {
    kind: 'para',
    text: 'Unit 4 is complete: three content lessons plus this review make four, and together they walk one arc — the roster grew its type machinery. Lesson 4.1 traced the CHAIN: the class Guide extends Member, the child constructor hands its arguments up through super(...) FIRST, and the re-priced override answers on dispatch. Lesson 4.2 wrote the CONTRACTS: two interfaces — the club’s own Permitted and Refundable — with defaults, a diamond that must be resolved, a functional census and a sealed gate. Lesson 4.3 opened the TYPE PARAMETERS: the compiler checks, the JVM forgets — the type-erasure honesty that closes the unit. This review recites that census, walks the concept map edge by edge, drills the exam craft, and ends at the doorstep of chapter 5.',
  },
  {
    kind: 'para',
    text: 'The review runs in four moves, and the order is the pedagogy. First the census: every lesson recited with its pinned witnesses — the specific numbers the unit verified — so that anything unfamiliar is flagged for a re-read. Second the concept map: the lessons drawn as stations on one trail and then walked edge by edge, because the connections are the curriculum. Third the exam craft: the three question shapes this unit is tested by — predict-the-output, find-the-bug and recognition trivia — each drilled with a worked chain. Fourth the plan and the doorstep: a five-day schedule for making the unit permanent, and the census of chapter 5 waiting on the other side. Read with a pencil — every number below is one the unit already printed.',
  },
  {
    kind: 'para',
    text: 'Lesson 4.1 taught the chain. The roster grew its first subtype — class Guide extends Member — and the 2 of 5 tier-G members, Asha and Esha, became Guide objects, one bloodline carrying the whole census. The constructor chain is pinned rung by rung: the Guide door takes five facts — name Asha, age 34, city Pune, fee 2,400 and km 412 — and its first move hands them up, with the tier letter G inserted by the door itself, so the parent’s six fields are set before the child body runs; only then does the Guide body add leadCount 3. The override re-prices the parent contract: annualFee at 20 percent off, $2,400 × 0.8 = 1,920$, Asha and Esha both. And the dispatch verdict is the unit’s first emblem: a Member variable holding a Guide answers the annualFee call with 1,920 — dynamic dispatch on the actual object, never the parent’s 2,400.',
  },
  {
    kind: 'para',
    text: 'The same lesson closed the shape and the guards. The abstract walk: abstract class Trip declares an abstract cost — a shape without a body — and refuses to be born; DayTrip fills the shape with fee × seats, the Kalsubai day trip at 500 × 12 = 6,000, while Expedition adds the 2,500 base, the Harishchandragad run at 450 × 10 + 2,500 = 7,000. Overriding met overloading and the census drew the line: the SAME signature re-prices the parent contract, a DIFFERENT signature adds a new door. The @Override annotation turns a typo into a compile error instead of a silent new method; instanceof asks before the checked downcast, refusing the ClassCastException at the gate; the equals craft calls super.equals FIRST and then adds the Guide fields; and the protected level — visible to the subclass and the package — finally had its reason.',
  },
  {
    kind: 'para',
    text: 'Lesson 4.2 wrote the contracts. The club’s interface census is TWO: Permitted, carrying the single promise canLead(), and Refundable, carrying the refund policy. The implements walk cashed the chapter 1 bet in code: class Guide extends Member implements Permitted — one bloodline, many contracts — and on the roster the Guide keeps 2 contracts while the ordinary Trekker keeps Refundable only. Interface methods are implicitly public abstract, and interface fields are implicitly public static final — the club’s MAX_SEATS = 24, declared in the contract, is a constant whether or not the words are written. The default method solved the Java 8 evolution problem — a published interface could finally gain a method without breaking every implementor — and the club’s witness is pinned: refundPercent returns 100 when the cancellation comes more than seven days out and 50 otherwise, so eight days refunds in full and three days refunds half.',
  },
  {
    kind: 'para',
    text: 'The diamond and the gates closed that lesson. Two interfaces both defaulting refundPercent form a diamond, and the compiler refuses the ambiguity outright: the implementing class MUST override — either picking its own body or delegating through the interface’s own name, Refundable.super.refundPercent. The functional census counts exactly one abstract method — Runnable, Comparator and the club’s own Permitted are the standing examples — verifiable with @FunctionalInterface. And the sealed gate is Java 17’s census of subtypes: sealed interface Permitted permits Guide, Trekker — the subtypes enumerated at the declaration, so the surprise subclass is refused at compile time. The abstract-class-versus-interface census closed the lesson: state and one bloodline on one side; no state, many contracts and defaults on the other.',
  },
  {
    kind: 'para',
    text: 'Lesson 4.3 opened the type parameters with the club’s two shelves: an ArrayList of Trail holding 3 trails — Kalsubai, Harishchandragad and Rajgad — and an ArrayList of Member holding all 5. The compiler knows the difference: adding a Member to the trail shelf never compiles, and the error names the type at the line. Then the unit’s second emblem, the erasure verdict: asked at runtime for their classes, both shelves print java.util.ArrayList — the type argument is erased, and the JVM never sees the Trail-ness or the Member-ness. The two-sided honesty carries the whole lesson: the COMPILER adds the checks and inserts the cast at each read boundary; the JVM forgets the parameter and carries Object.',
  },
  {
    kind: 'para',
    text: 'The honesty close walked the borders. The raw type — the pre-generics 2004 form — compiles with a WARNING: every add accepted, every read a hand-written cast, the door unguarded. The wildcards’ PECS census draws the direction: Producer Extends, Consumer Super — an extends wildcard reads, so one method accepts a List of DayTrip and a List of Expedition alike; a super wildcard writes. The generic method declares its own type parameter before the return type — called with the List of Trail it returns a Trail with no cast. The heap pollution names the lying cast: a cast to a List of Trail on a raw list deceives the compiler, and the pollution surfaces later at an unrelated read. And the erasure census keeps the honesty technical: erasure keeps the first bound, and the bridge method keeps the overriding honest. Chapter 6’s collections receive this ground.',
  },
  {
    kind: 'para',
    text: 'A unit this dense needs its borders named, or it will seem to own things it merely borrows. The Object-Oriented Programming volume on this shelf owns the IDEAS — inheritance, polymorphism, interfaces as concepts — cross-referenced at every door; this chapter owns the JAVA of them, and it said so at every turn. Chapter 1’s bet — single inheritance carrying the heavy structure, interfaces carrying the multiple roles — was cashed here in code, exactly as promised. Chapter 3’s constructor census and equals craft rode every walk: the ladder gained its parent rungs, and super.equals kept the contract down the hierarchy. Chapter 6’s collections will receive the generics ground. The exam registers ride the same rails: the OCA and OCP constructor-order and dispatch predictions, the default-method diamond questions, the erasure trivia — and the AP CS A inheritance units examine exactly this census.',
  },
  {
    kind: 'para',
    text: 'The unit’s arithmetic never left the standing world, and the census deserves one recital together. The five fees the ch.2 roster pinned still stand — 2,400, 1,800, 2,000, 1,800 and 2,400 — and the type machinery re-priced only the two tier-G members: 2,400 × 0.8 = 1,920 each, for the discount sum 3,840. The trails kept their facts — Kalsubai at 1,646 metres and a 500 fee, Harishchandragad at 1,422 and 450, Rajgad at 1,318 and 400 — and the abstract Trip census priced two of them: the day trip at 500 × 12 = 6,000, the expedition at 450 × 10 + 2,500 = 7,000, the census 13,000. The refund windows added their own pair, 100 and 50; the sealed gate added its own list, permits Guide and Trekker; and the shelves added their sizes, 3 trails and 5 members. Every number this review recites is one of those — none of them is new, and that is exactly the point of a review.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The unit in one sentence',
    text: 'A type says what its objects promise, and Java enforces the promise at the moment it can: the chain enforces it at birth, dispatch at the call, the interface at the contract, generics at the compile — and the runtime forgets only what the compiler already verified. Ask of any line in the unit: who enforces this promise, and when? The answer places the line on the map, and the map is next.',
  },
  {
    kind: 'table',
    caption: 'The unit census at a glance — four lessons, one arc, every witness pinned.',
    head: ['Seat', 'The vocabulary it owns', 'The pinned witnesses'],
    rows: [
      ['4.1 The constructor chain traced', 'extends, the super(...) handoff, the parent rungs, overriding vs overloading, @Override, dynamic dispatch, the abstract shape, instanceof and the checked cast, super.equals, protected', '2 of 5 guides · super first · leadCount 3 · 2,400 × 0.8 = 1,920 both · the discount sum 3,840 · dispatch 1,920 not 2,400 · DayTrip 6,000 / Expedition 7,000 · the trip census 13,000'],
      ['4.2 Interfaces and default methods', 'implements, the implicit modifiers, default methods, the diamond of defaults, delegation through the interface’s own name, the functional census, @FunctionalInterface, sealed permits', '2 interfaces · refundPercent(8) = 100 / (3) = 50 · the diamond must be overridden · one abstract method · sealed permits Guide, Trekker · MAX_SEATS = 24 · Guide 2 contracts, Trekker 1'],
      ['4.3 Generics: the type-erasure honesty', 'the parameterized shelf, the compile-time refusal, the erasure verdict, the raw type and its warning, the cast at the boundary, PECS, the generic method, heap pollution, the first bound, the bridge method', '3 trails · 5 members · both java.util.ArrayList at runtime · the compiler checks, the JVM forgets · the raw form’s 2004 warning · Producer Extends, Consumer Super'],
      ['4.R This review', 'the census recited, the map redrawn, the exam craft, the week plan, the doorstep', '3 + 1 lessons · the arc the chain → the contracts → the type parameters · the ch.5 census of three'],
    ],
  },
  {
    kind: 'equation',
    latex: '500 × 12 = 6000 ; 450 × 10 + 2500 = 7000',
    note: 'The abstract Trip census: the day trip is fee × seats — Kalsubai at 500 × 12 = 6,000 — and the expedition adds the 2,500 base — Harishchandragad at 450 × 10 + 2,500 = 7,000 — totalling 13,000 for the unit’s two priced trips.',
  },
  {
    kind: 'derivation',
    title: 'The guide discount, derived',
    statement: 'Both guides renew through the tier’s 20 percent discount — the unit’s arithmetic, run once, honestly.',
    steps: [
      { label: 'the parent fee', formula: '2400', explanation: 'The tier-G roster price — the fee field both Asha and Esha carry, set by the parent’s constructor before the child body runs.' },
      { label: 'the discount', formula: '2400 × 0.8', explanation: 'A 20 percent discount is a multiplier of 0.8 — the override re-prices the parent’s contract on the annual fee.' },
      { label: 'one guide', formula: '1920', explanation: 'The pinned verdict: 2,400 × 0.8 = 1,920 — Asha’s call and Esha’s call both answer the same.' },
      { label: 'both guides', formula: '1920 + 1920 = 3840', explanation: 'The discount census the review pins: the two discounted fees together sum to 3,840.' },
    ],
    result: 'Each guide pays 1,920 — 2,400 × 0.8 — and the discount sum for the club’s two guides is 3,840.',
  },
  {
    kind: 'algorithm',
    title: 'The unit in one program — three seats, one walk',
    lines: [
      { code: 'class Guide extends Member implements Permitted, Refundable {', note: 'One bloodline (extends Member) and two contracts (implements) — the 4.1 walk and the 4.2 census in one header.' },
      { code: '  private int leadCount;', note: 'The child’s own field — the one fact the Guide census adds to the parent’s six.' },
      { code: '  Guide(String name, int age, String city, int fee, int km) {', note: 'The pinned door: five facts in.' },
      { code: "    super(name, age, city, 'G', fee, km);", note: 'The FIRST move: the parent’s six facts, the tier letter G inserted by the door — the parent fields are set before the child body runs.' },
      { code: '    this.leadCount = 3;', note: 'The child body adds leadCount 3 — only after super has returned.' },
      { code: '  }', note: 'The door closes; the Guide is born complete.' },
      { code: '  @Override', note: 'The annotation asks the compiler to verify — a typo becomes a compile error, not a silent new method.' },
      { code: '  int annualFee() { return fee * 80 / 100; }', note: 'The discount: the parent’s protected fee, re-priced at 20 percent — 2,400 × 80 ÷ 100 = 1,920.' },
      { code: '}', note: 'The class closes — one extends, two implements, and the discount in one line.' },
      { code: 'Guide asha = new Guide("Asha", 34, "Pune", 2400, 412);', note: 'The pinned chain walk: five facts in, super first, leadCount 3 last.' },
      { code: 'Member m = asha;', note: 'The dispatch setup: a parent variable naming a child object.' },
      { code: 'System.out.println(m.annualFee());', note: 'The verdict: 1,920 — the Guide override answers, not the parent’s 2,400.' },
      { code: 'System.out.println(asha.canLead());', note: 'The Permitted contract: true — a Guide may lead.' },
      { code: 'System.out.println(asha.refundPercent(8));', note: 'The Refundable default: 100 — eight days out clears the seven-day window.' },
      { code: 'System.out.println(asha.refundPercent(3));', note: 'The same default: 50 — three days out does not clear it.' },
      { code: 'List<Trail> shelf = new ArrayList<>();', note: 'The parameterized shelf — the compiler now knows it carries Trail.' },
      { code: 'shelf.add(new Trail("Kalsubai", 1646, 500));', note: 'The first of the 3-trail census.' },
      { code: 'shelf.add(new Trail("Harishchandragad", 1422, 450));', note: 'The second trail — a wrong add, a Member say, would be refused at this door.' },
      { code: 'shelf.add(new Trail("Rajgad", 1318, 400));', note: 'The third trail — the shelf now holds 3.' },
      { code: 'System.out.println(shelf.size());', note: '3 — the pinned trail census.' },
      { code: 'System.out.println(shelf.getClass().getName());', note: 'The erasure verdict: java.util.ArrayList — the JVM never sees the Trail-ness.' },
    ],
    note: 'Six printed lines carry all three seats: 1,920 (the dispatch verdict through a parent variable), true (the Permitted contract), 100 and 50 (the Refundable default’s two windows), 3 (the trail shelf) — and java.util.ArrayList, the erasure verdict, the JVM forgetting the Trail-ness the compiler remembered. The Guide header carries the rest: one extends, two implements, super first, and the 20 percent discount in one line.',
  },
  {
    kind: 'figure',
    caption: 'The unit concept map. Three stations on one trail — the chain (super first, the Guide discount 1,920 each for the sum 3,840, the trip census 6,000 + 7,000 = 13,000), the contracts (two interfaces, the refund verdicts 100 and 50, the sealed permits list with MAX_SEATS 24) and the type parameters (the compiler’s checks, the JVM’s forgetting, PECS). Below the trail stand the unit’s two emblems: the dispatch arrow — the actual object decides, 1,920 not 2,400 — and the erasure plate — both lists java.util.ArrayList at runtime.',
    svg: jav4RMapSvg(),
  },
  {
    kind: 'terms',
    items: [
      { term: 'unit census', def: 'The recital of a unit’s lessons as one counted list — here 3 content seats plus this review, on the arc the chain → the contracts → the type parameters.' },
      { term: 'constructor chain', def: 'The rule that a child constructor’s first move hands its arguments up through super(...), so the parent’s fields are set before the child’s body runs.' },
      { term: 'dynamic dispatch', def: 'The rule that a method call through a variable consults the ACTUAL object on the heap, not the variable’s declared type — the Guide override answers through a Member variable.' },
      { term: 'diamond of defaults', def: 'The shape formed when two interfaces both offer a default method with one signature — the implementing class must override, or the compiler refuses the ambiguity.' },
      { term: 'functional interface', def: 'An interface with exactly one abstract method — Runnable, Comparator, the club’s own Permitted — verifiable with the @FunctionalInterface annotation.' },
      { term: 'sealed interface', def: 'An interface whose permitted subtypes are enumerated at the declaration — permits Guide, Trekker — so an unlisted implementor is refused at compile time (Java 17).' },
      { term: 'type erasure', def: 'The honesty that the compiler checks the type argument and the runtime drops it: both parameterized lists are java.util.ArrayList at runtime, carrying Object.' },
      { term: 'PECS', def: 'Producer Extends, Consumer Super — the wildcard mnemonic: an extends wildcard reads from a structure, a super wildcard writes into it.' },
      { term: 'heap pollution', def: 'The state where a variable’s declared type does not match the object it names — born of a lying cast to a parameterized type on a raw list, surfacing as a ClassCastException far from the crime.' },
      { term: 'abstract class', def: 'A class that declares at least one method without a body — a shape its children must fill; it cannot be born directly, so Trip exists only as DayTrip and Expedition.' },
      { term: 'the raw type', def: 'The pre-generics 2004 form — a shelf with no type argument: it compiles with a warning, accepts every add, and needs a hand-written cast on every read.' },
      { term: 'bridge method', def: 'The synthetic method the compiler generates so a generic override still dispatches correctly after erasure — keeping the overriding honest under the forgetting.' },
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. Retell the type-machinery journey, station by station',
    steps: [
      'Take the census as a trail walk: the unit opened with the chain — class Guide extends Member — and its first law, super(...) FIRST: the parent’s fields are set before the child body runs, the ch.3 ladder gaining its parent rungs.',
      'So, station one’s witnesses: 2 of 5 members are Guides; the door hands five facts up and inserts the tier letter G; the Guide body then adds leadCount 3; and the re-priced annualFee answers 1,920 on both guides — the discount sum 3,840 — while the abstract Trip census fills its two children, DayTrip at 6,000 and Expedition at 7,000, totalling 13,000.',
      'Now, station two — the contracts: two interfaces, Permitted with canLead() and Refundable with the default refundPercent; the implements walk gives the Guide 2 contracts and the ordinary Trekker 1; the refund verdicts pin at 100 for eight days and 50 for three; the diamond of defaults must be overridden; the functional census counts one abstract method; and the sealed gate permits Guide and Trekker, refusing the surprise subclass at compile time.',
      'Check station three — the type parameters: the compiler knows a shelf of 3 Trail objects from a shelf of 5 Member objects and refuses the wrong add at the line; then the JVM forgets the parameter — both shelves print java.util.ArrayList at runtime; the raw form warns, PECS directs the wildcards, the generic method declares its own type parameter, and the heap pollution names the lying cast.',
      'Hence the journey in one breath: one bloodline carrying many contracts, checked at compile time and honest about the erasure — the type-machinery census this review keeps returning to.',
    ],
    answer: 'The arc recited: the chain (super first, 1,920 both, the discount sum 3,840, the trip census 13,000) → the contracts (2 interfaces, refund 100 and 50, the diamond overridden, permits Guide and Trekker) → the type parameters (the compiler checks, the JVM forgets, both java.util.ArrayList).',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The review’s three temptations',
    text: 'Reciting a census is not knowing it. The three temptations are: nodding at “the compiler checks, the JVM forgets” without seeing the two shelves print the same class — the erasure verdict is a printed line, not a slogan; calling the default method “a concrete method on an interface” and missing both the Java 8 evolution problem it solved and the diamond it created; and treating generics as a collections feature — it is a COMPILER feature, and the collections merely consume it, which is why the wrong add is refused at the line and the raw form only warns. Every one of these collapses an active law into a phrase, and the exam tests the law, not the phrase.',
  },
]

// ---------------------------------------------------------------------------
// seat 4R part part-jav4R-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE WEEK PLAN: the five-day board, one content     */
/* seat per day for three days, the map redrawn on day 4, and the      */
/* ch.5 doorstep marked on day 5 by the banner.                        */
/* ------------------------------------------------------------------ */

function jav4RWeekSvg(): string {
  const days = [
    { chip: 'Day 1', color: '#2563eb', title: '4.1 The Chain', d1: 'super first · discount 1,920', d2: 'dispatch · Trip census 13,000' },
    { chip: 'Day 2', color: '#2563eb', title: '4.2 The Contracts', d1: '2 interfaces · refund 100 / 50', d2: 'the diamond · sealed permits' },
    { chip: 'Day 3', color: '#2563eb', title: '4.3 Type Parameters', d1: 'erasure: both ArrayList', d2: 'PECS · the raw warning' },
    { chip: 'Day 4', color: '#7c3aed', title: 'Redraw the map', d1: '3 stations · 2 emblems', d2: 'witnesses, from memory' },
    { chip: 'Day 5', color: '#7c3aed', title: 'The doorstep', d1: 'checked vs unchecked · IO', d2: 'try-with-resources · wiring' }
  ]
  const xs = [36, 240, 444, 648, 852]
  let s = '<svg viewBox="0 0 1092 272" role="img" aria-label="The week plan board: Day 1 the chain — super first, the discount 1,920, dispatch, the trip census 13,000. Day 2 the contracts — 2 interfaces, refund 100 or 50, the diamond, sealed permits. Day 3 type parameters — erasure, both java.util.ArrayList, PECS, the raw warning. Day 4 redraw the map — 3 stations and 2 emblems, witnesses from memory. Day 5 the doorstep — checked versus unchecked, the IO census, try-with-resources, the wiring layer. The doorstep banner: chapter 5 Exceptions, IO and Annotations — the checked and unchecked debate priced both ways, try-with-resources, the modern IO census, the annotation wiring layer.">'
  s += '<defs><marker id="jav4RWeekArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="40" font-size="12" fill="#64748b">the five-day board — three seats, one redraw, one doorstep</text>'
  xs.forEach((x, i) => {
    const d = days[i]
    s += `<rect x="${x}" y="56" width="188" height="112" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x + 10}" y="66" width="52" height="18" rx="5" fill="${d.color}"/>`
    s += `<text x="${x + 36}" y="79" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${d.chip}</text>`
    s += `<text x="${x + 10}" y="106" font-size="13" fill="#1e293b" font-weight="700">${d.title}</text>`
    s += `<text x="${x + 10}" y="128" font-size="12" fill="#334155">${d.d1}</text>`
    s += `<text x="${x + 10}" y="146" font-size="12" fill="#334155">${d.d2}</text>`
  })
  for (let i = 0; i < 4; i++) {
    const x1 = xs[i] + 188 + 2
    const x2 = xs[i + 1] - 3
    s += `<line x1="${x1}" y1="112" x2="${x2}" y2="112" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav4RWeekArr)"/>`
  }
  s += '<line x1="946" y1="172" x2="946" y2="200" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav4RWeekArr)"/>'
  s += '<rect x="36" y="204" width="1004" height="52" rx="8" fill="#059669"/>'
  s += '<text x="56" y="226" font-size="13" fill="#ffffff" font-weight="700">the doorstep — ch.5 “Exceptions, IO and Annotations”</text>'
  s += '<text x="56" y="246" font-size="12" fill="#ffffff">the checked/unchecked debate, priced both ways · try-with-resources · the modern IO census · the annotation wiring layer</text>'
  s += '</g></svg>'
  return s
}

export const blocks4Rb: Block[] = [
  {
    kind: 'heading',
    text: 'The Concept Map, Edge by Edge',
  },
  {
    kind: 'para',
    text: 'The map’s first edge runs class → extends. A class is a blueprint — chapter 3’s census — and extends opens ONE bloodline: the child inherits the parent’s fields and methods, the private fields included but not directly reachable, so the Guide carries the member census without rewriting it. The bloodline’s first law is the parent rungs: the child constructor’s first move is super(...), handing the arguments up, so the parent’s fields are set before the child’s body runs — the ch.3 ladder extended upward. The second edge runs extends → overriding: the parent’s promise may be re-priced, but only under the SAME signature — annualFee with the same empty parameter list — while a different signature re-prices nothing and only adds a new door, an overload. @Override guards the edge: it asks the compiler to verify the signature truly matches, turning a typo into a compile error.',
  },
  {
    kind: 'para',
    text: 'The third edge runs overriding → dispatch, and it is the unit’s first emblem. A parent variable may name a child object — a Member variable holding a Guide — and when the call goes out, the ACTUAL object decides which body answers: the annualFee call returns 1,920, the Guide override, never the parent’s 2,400. This is dynamic dispatch, and it is why the abstract shape works at all: abstract class Trip declares cost without a body, instantiation refused, and each child fills the shape its own way — DayTrip at 500 × 12 = 6,000, Expedition at 450 × 10 + 2,500 = 7,000 — while one variable of type Trip carries either, dispatching every call to the actual trip on the heap. The fourth edge, dispatch → the abstract shape, closes the loop: the promise is declared in the parent, and the body is chosen by the object.',
  },
  {
    kind: 'para',
    text: 'The fifth edge crosses from the bloodline to the contracts: the interfaces. One extends clause is all Java allows, but implements may be plural — class Guide extends Member implements Permitted, Refundable — many contracts on one bloodline, the ch.1 bet cashed in code. The contracts carry no state; their methods are implicitly public abstract, their fields implicitly public static final — MAX_SEATS = 24, a constant whether or not the words are written — and since Java 8 they may carry default bodies, the evolution solution that lets a published interface grow without breaking its implementors. But two interfaces both defaulting one signature form the diamond of defaults, the sixth edge: the class MUST override — picking a body or delegating through the interface’s own name — or the compiler refuses the ambiguity. The seventh edge closes the census of subtypes: the sealed gate — sealed interface Permitted permits Guide, Trekker — the subtypes enumerated at the declaration, the surprise subclass refused at compile time.',
  },
  {
    kind: 'para',
    text: 'The eighth edge crosses from types to type parameters: the shelf that says what it carries. An ArrayList of Trail holds 3 trails — Kalsubai, Harishchandragad, Rajgad; an ArrayList of Member holds all 5; the compiler knows the difference and refuses the wrong add at the line. The ninth edge is the two-sided honesty: the compiler checks, and the JVM forgets. Asked at runtime, both shelves name java.util.ArrayList — the type argument is erased, the erased class carries Object, and the compiler inserts the cast at each read boundary. The raw form keeps the pre-generics 2004 door open, with a warning; PECS directs the wildcards by direction — extends reads, super writes; the generic method declares its own type parameter before the return type; and the heap pollution names the lying cast that stores a ClassCastException for a later, unrelated read. The map ends where the unit ends: at the compiler’s desk, where every check happened, and on the heap, where the object — never the variable — answered every call.',
  },
  {
    kind: 'table',
    caption: 'The concept map redrawn as a table — the law each seat taught, with its pinned witness.',
    head: ['Seat', 'The law it taught', 'The pinned witness'],
    rows: [
      ['4.1', 'A child is born through its parent first — super’s rungs, the override’s signature, and the object’s dispatch; the abstract shape declares, the child fills', 'super first · leadCount 3 · 1,920 both guides · the discount sum 3,840 · dispatch 1,920 not 2,400 · DayTrip 6,000 / Expedition 7,000 · the trip census 13,000'],
      ['4.2', 'One bloodline, many contracts — defaults for evolution, the diamond resolved explicitly, the functional census verified, the subtypes enumerated', '2 interfaces · refundPercent(8) = 100 / (3) = 50 · the diamond must be overridden · one abstract method · sealed permits Guide, Trekker · MAX_SEATS = 24'],
      ['4.3', 'The compiler checks what the shelf carries, and the JVM forgets it — the two-sided honesty, with the wildcards directed and the raw form warned', '3 trails · 5 members · both java.util.ArrayList at runtime · the 2004 raw warning · PECS · the generic method · the heap pollution'],
      ['4.R', 'The spine holds, and the trail continues into failure, files and wiring', 'the census recited · the map redrawn · the craft drilled · the doorstep named'],
    ],
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The spine, as one law',
    text: 'Every lesson of unit 4 reduces to one question: WHO enforces the type’s promise, and WHEN? The chain enforces it at birth — super first. Dispatch enforces it at the call — the actual object answers. The interface enforces it at the contract — the class must keep it, and the diamond must be resolved. Generics enforce it at the compile — then honestly forget it at runtime. Prove it on any witness: the 1,920 fee is the promise re-priced, the 100-or-50 refund is the promise carried by default, and the erased class is the promise kept where only the compiler could keep it. When an exam question looks unfamiliar, ask who enforces the promise — the answer places the question on the map.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The contract’s two birthdays',
    text: 'The interface has two birthdays in the Java timeline, and both are pinned. In 2014, Java 8 shipped the default method — the evolution problem solved, a published interface finally allowed to grow without breaking every implementor, at the price of the diamond that must now be resolved. In Java 17, the sealed gate shipped the other direction: not growth but closure — the subtypes enumerated at the declaration, permits Guide and Trekker, the surprise implementor refused before the program ever runs. Between the two birthdays the contract learned to evolve AND to close, and the club’s two contracts carry one each: Refundable the default, Permitted the permits list.',
  },
  {
    kind: 'para',
    text: 'The map is also the exam. A predict-the-output question is the map walked in time — the chain edge printed line by line, the dispatch edge answered at the call, the default edge priced at the boundary. A find-the-bug question is the map with one edge cut — the override edge severed by a typo, the diamond edge left unresolved, the type-parameter edge unguarded by the raw form. And the recognition questions simply ask you to name an edge: override or overload, extends or super. This is why the review walks the map before the craft: the strategies that follow are all one strategy — find the edge, and check its law.',
  },
  {
    kind: 'heading',
    text: 'The Exam Craft — the Unit’s Question Shapes',
  },
  {
    kind: 'para',
    text: 'This unit’s exams ask in three shapes. The **predict-the-output** question prints a program and demands its exact output; this unit’s signatures are the constructor order with super and a static counter, the dispatch through a parent variable, and the default method’s verdict. The **find-the-bug** question plants one broken law — the override typo without @Override, the missing diamond override, the raw type — and asks you to name it and repair it. The **recognition trivia** question hands you a line and asks you to classify it — override versus overload on the signature, extends versus super on the direction. The OCA and OCP registers ask exactly these shapes — the constructor-order predictions, the default-method diamond, the erasure and raw-type trivia — and the AP CS A inheritance units ride the same rails. Three worked chains follow, one per shape, each taken cold.',
  },
  {
    kind: 'algorithm',
    title: 'The exam snippet — the constructor order with super and a static counter',
    lines: [
      { code: 'class Member {', note: 'The parent — the roster type, elided to the census an exam needs.' },
      { code: '  static int count = 0;', note: 'The static rung: born once at class load, shared by every object.' },
      { code: '  static { System.out.println("roster boot"); }', note: 'The static block — also once per class; it runs before any birth.' },
      { code: '  Member(String name, int age, String city, char tier, int fee, int km) {', note: 'The parent door — the pinned six-parameter form.' },
      { code: '    count++;', note: 'The parent body bumps the shared counter — count 0 → 1 on the first birth.' },
      { code: '    System.out.println(name + " " + tier);', note: 'The parent’s line — printed BEFORE the child body adds anything.' },
      { code: '  }', note: 'The parent body finishes; the child’s body has not run yet.' },
      { code: '}', note: 'The parent class closes.' },
      { code: 'class Guide extends Member {', note: 'The child — one bloodline.' },
      { code: '  Guide(String name, int age, String city, int fee, int km) {', note: 'The child door — five facts in.' },
      { code: "    super(name, age, city, 'G', fee, km);", note: 'The FIRST move: the handoff up — the parent door runs to completion before the child body starts.' },
      { code: '    System.out.println("guide " + count);', note: 'The child’s line — super has already returned, so count already includes this birth.' },
      { code: '  }', note: 'The child door closes.' },
      { code: '}', note: 'The child class closes.' },
      { code: 'new Guide("Asha", 34, "Pune", 2400, 412);', note: 'Birth one: the class load prints roster boot; the parent prints Asha G; the child prints guide 1.' },
      { code: 'new Guide("Esha", 31, "Delhi", 2400, 301);', note: 'Birth two: no second boot — the static rung is once per class; then Esha G, then guide 2.' },
      { code: 'System.out.println(Member.count);', note: 'The final line: the shared, class-level counter.' },
    ],
    note: 'Six printed lines, in order: roster boot, Asha G, guide 1, Esha G, guide 2, 2 — the static rung once, super’s body to completion before the child’s, and one counter shared by both births. The trace figure in the exercises walks this program to its verdict.',
  },
  {
    kind: 'algorithm',
    title: 'The exam snippet — the default method’s verdict',
    lines: [
      { code: 'interface Refundable {', note: 'The club’s refund contract.' },
      { code: '  default int refundPercent(int days) {', note: 'The default keyword — a body on the interface, carried by every implementor that does not override.' },
      { code: '    return days > 7 ? 100 : 50;', note: 'The policy: more than seven days out is a full refund; otherwise half.' },
      { code: '  }', note: 'The default body closes.' },
      { code: '}', note: 'The interface closes.' },
      { code: 'class Trekker extends Member implements Refundable {', note: 'The ordinary trekker — one contract, no Refundable override.' },
      { code: '  // no override — the default carries the policy', note: 'The evolution win: Trekker compiles against a policy it never mentions.' },
      { code: '}', note: 'The class closes; the door still inserts the trekker tier.' },
      { code: 'Trekker divya = new Trekker("Divya", 25, "Delhi", 1800, 154);', note: 'Divya, the pinned roster facts.' },
      { code: 'System.out.println(divya.refundPercent(8));', note: 'Eight days out: 8 > 7 — true — prints 100.' },
      { code: 'System.out.println(divya.refundPercent(7));', note: 'Exactly seven days: 7 > 7 is FALSE — the boundary is strict — prints 50.' },
      { code: 'System.out.println(divya.refundPercent(3));', note: 'Three days out: prints 50.' },
    ],
    note: 'Three lines: 100, 50, 50 — the boundary day is the trap. The window is MORE than seven days, so day eight clears it and day seven does not; and the default body runs for every implementor that does not override it, which is exactly what the Java 8 evolution problem asked it to do.',
  },
  {
    kind: 'table',
    caption: 'The refund policy’s verdicts — the default method’s three windows.',
    head: ['Cancellation', 'The test: days > 7', 'refundPercent'],
    rows: [
      ['8 days before the trek', '8 > 7 — true', '100 — the full refund'],
      ['exactly 7 days before', '7 > 7 — false (the boundary is strict)', '50 — the half refund'],
      ['3 days before the trek', '3 > 7 — false', '50 — the half refund'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk a dispatch predict-the-output cold',
    steps: [
      'Take the question cold, the way an exam room demands: one line constructs the Guide with Esha’s five facts — name Esha, age 31, city Delhi, fee 2,400, km 301 — and assigns it to a Member variable; a second constructs Bala, an ordinary trekker, with his five facts; two calls then print the annual fee through each variable. Predict both lines before reading on.',
      'So, the first call: the variable’s declared type is Member, but the ACTUAL object on the heap is a Guide — dynamic dispatch consults the object, so the Guide override answers: 2,400 × 0.8 = 1,920.',
      'Now, the second call: Bala’s object is an ordinary Member — no Guide override exists for it — so the parent’s body answers with his own fee: 1,800.',
      'Check the trap the distractors are built from: the declared type never answers anything — only an object can. The parent body is reachable, but only through an object that IS a plain Member, which is exactly what Bala’s is.',
      'Hence the two printed lines: 1,920, then 1,800 — the dispatch verdict and the honest default in one program. It is the object, never the variable, that decides.',
    ],
    answer: '1,920 — the Guide override answering through the Member variable — then 1,800 — Bala’s own fee from the parent body. The actual object decides both calls.',
  },
  {
    kind: 'para',
    text: 'The find-the-bug shape is won by naming laws, not by staring at characters. This unit planted three bugs worth knowing cold, and all three appeared in the seat lessons: the override typo without @Override — a mistyped name that compiles as a silent new method while dispatch quietly answers the parent price; the missing diamond override — two interfaces both defaulting one signature, the class overriding neither, and the compiler refusing the ambiguity outright; and the raw type — the 2004 form that compiles with a warning, accepts every add, and needs a hand-written cast on every read. Each is a broken verification with a one-line repair, and the exam asks for both: the name of the law and the fix. Illustration 3 audits all three in one chain.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Find the bug — three one-line audits',
    steps: [
      'Take the three standing plants one at a time: a Guide override mistyped — annualfee with a lowercase f — and written without @Override; a class implementing two interfaces that BOTH default refundPercent, overriding neither; and a raw shelf of trails, the 2004 form.',
      'So, the first audit names the law: an override must match the parent’s signature exactly — the typo does not, so it is a silent NEW method, and the dispatch verdict breaks: a Member variable’s annualFee now answers the parent’s 2,400, not the Guide’s 1,920. The repair is @Override — the annotation asks the compiler to verify, and the typo becomes a compile error.',
      'Now, the second audit names the diamond: two defaults for one signature and no override — the compiler refuses the ambiguity outright, and the program does not compile. The repair is the override itself — the class picks a body or delegates through the interface’s own name, Refundable.super.refundPercent.',
      'Check the third audit names the raw form: the unparameterized shelf compiles with a WARNING, accepts every add — trail or member alike — and needs a hand-written cast on every read, with the ClassCastException deferred to whichever read meets the wrong element. The repair is the parameterized form, which hands the checks back to the compiler and the casts back to its insertion.',
      'Hence the pattern across all three: each bug is a broken verification — the unverified override, the unresolved diamond, the unguarded shelf — and find-the-bug questions are won by naming which law each line relies on, then checking it.',
    ],
    answer: 'The typo: @Override to verify — otherwise the parent’s 2,400 answers. The diamond: the override or delegation, or nothing compiles. The raw type: the parameterized form — three plants, three repairs.',
  },
  {
    kind: 'para',
    text: 'The recognition trivia shape is the fastest points in the unit if the censuses are yours, and the slowest if they are not. Two classifications dominate. Override versus overload turns on the signature alone — the same name with the same parameter list re-prices the parent’s promise; a different parameter list is a new door, whatever the name. And PECS turns on direction — a producer-side extends wildcard reads, so one method accepts a List of DayTrip and a List of Expedition alike; a consumer-side super wildcard writes. The sealed permits list and the functional census round out the register’s trivia: Java 17’s enumerated subtypes, and the one-abstract-method census with its verifying annotation. Illustration 4 runs the two standing classifications at exam speed.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. Recognition trivia — the two standing censuses',
    steps: [
      'Take the two standing trivia shapes: override versus overload, and PECS.',
      'So, the first census turns on the SIGNATURE: the Guide’s annualFee — the same name and the same empty parameter list as the parent’s — re-prices the contract, an override; a variant taking a boolean early-renewal flag would carry a DIFFERENT signature — a new door in the census, an overload. The exam shows one method and asks which it is: compare the parameter lists, nothing else.',
      'Now, the second census turns on direction: PECS — Producer Extends, Consumer Super. A producer-side wildcard with extends READS: one method may be handed a List of DayTrip and a List of Expedition alike, because both produce Trip objects out. A consumer-side wildcard with super WRITES: the method puts DayTrip objects in.',
      'Check the mnemonic against the club’s own numbers: the shelf of 3 Trail objects is a producer when a method only reads trails out of it, and the ledger that collects DayTrip bookings is a consumer when the method only writes them in — read out, write in, extends and super respectively.',
      'Hence the two censuses: the signature decides override versus overload, and the direction decides extends versus super — both recited, not reasoned out, which is what makes them the fastest points in the register.',
    ],
    answer: 'Same signature — override; different — overload. Extends reads, super writes — Producer Extends, Consumer Super.',
  },
  {
    kind: 'para',
    text: 'The craft closes with a drilling order, because the shapes are not equally perishable. Recite the three shapes and their standing traps first — the counter walk, the parent-variable dispatch, the boundary default; the typo, the diamond, the raw form; the signature census and the direction census. Then run each exam snippet once by hand, on paper, predicting every line before reading the note — the six-line constructor walk and the three-line refund walk both fit on an index card. Then close the book and redraw the map. The shapes will hold for a week; the laws they drill are meant for the career.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Why exams love the parent variable',
    text: 'The sharpest dispatch question in the OCA register hands you a parent variable naming a child object and asks which method body runs. The answer is always the ACTUAL object’s — a Member variable holding a Guide answers 1,920 — but the distractors are built from the variable’s declared type, the parent’s body, or an invented compile error. If a question ever shows a parent variable, mark the object on the heap first, then answer. The same discipline wins the erasure questions: mark which side is asking — the compiler or the runtime — and half the options delete themselves.',
  },
  {
    kind: 'list',
    items: [
      'The constructor order: the static rung once per class, then super’s body to completion, then the child’s body — an exam prints from any rung to test the order.',
      'The boundary default: refundPercent answers 100 only MORE than seven days out — day seven is 50, and the strict inequality is the trap.',
      'The typo without @Override: it compiles as a silent new method, and dispatch quietly answers the parent price — 2,400, not 1,920.',
      'The unresolved diamond: two defaults, one signature — the compiler refuses, and nothing runs until the class overrides.',
      'The raw form: a warning, not an error — every add accepted, every read a cast, and the ClassCastException deferred to the read.',
      'The sealed gate: an implementor outside the permits list is refused at COMPILE time — before the program can run at all.',
    ],
  },
  {
    kind: 'heading',
    text: 'The Week Plan',
  },
  {
    kind: 'para',
    text: 'The unit closes better than it opens if the closing is scheduled. The week plan gives each content seat one day, then gives the review two. Day 1 recites the chain — super first, the Guide discount 1,920 on both guides for the sum 3,840, the dispatch verdict, and the abstract Trip census at 6,000 and 7,000, totalling 13,000. Day 2 drills the contracts — the two interfaces, the refund verdicts 100 and 50, the diamond that must be overridden, the functional census, and the sealed permits list. Day 3 walks the type parameters — the erasure verdict with both shelves printing java.util.ArrayList, the raw form’s warning, PECS, and the generic method. Day 4 is the honest test: redraw the concept map from memory — three stations and the two emblems — and check it against the figure; the witness that will not come back is the lesson to reopen. Day 5 stands on the doorstep and reads chapter 5’s census before crossing.',
  },
  {
    kind: 'figure',
    caption: 'The week plan: one content seat per day for three days — the chain, the contracts, the type parameters — then day 4 redraws the concept map from memory (three stations, two emblems) and day 5 stands on the doorstep; the banner marks chapter 5 “Exceptions, IO and Annotations” with its census.',
    svg: jav4RWeekSvg(),
  },
  {
    kind: 'para',
    text: 'The redraw is not decoration; it is the review’s one real examination. A census recited from the page feels like knowledge and tests like a slogan; a map redrawn from memory shows exactly which station is weak. Retrieval practice — pulling knowledge out rather than pushing it in again — is what turns a unit from visited to owned, and the redraw is its cheapest honest form. When the map comes back whole — the chain’s station with the discount sum 3,840, the contracts’ station with MAX_SEATS 24 and the sealed permits list, the type parameters’ station with the erased class — the unit is done, and the trail keeps going: chapter 5 waits on the other side, and its census is priced below.',
  },
]

// ---------------------------------------------------------------------------
// seat 4R part part-jav4R-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Solution figure 1 — THE EXAM-CRAFT PLATE: the unit’s three          */
/* question shapes with their standing traps and strategies.           */
/* ------------------------------------------------------------------ */

function jav4RCraftSvg(): string {
  const panels = [
    {
      title: 'Predict the output',
      s1: 'walk the chain rung by',
      s2: 'rung — never guess a line',
      t1: 'super order + the static counter',
      t2: 'dispatch via a parent variable',
      t3: 'the default method: 100 / 50'
    },
    {
      title: 'Find the bug',
      s1: 'name the law each line',
      s2: 'relies on — then check it',
      t1: 'the override typo, no @Override',
      t2: 'the missing diamond override',
      t3: 'the raw type and its warning'
    },
    {
      title: 'Recognition trivia',
      s1: 'recite the census, then',
      s2: 'match the shape to its law',
      t1: 'override vs overload — signature',
      t2: 'PECS — extends reads, super writes',
      t3: 'sealed permits Guide, Trekker'
    }
  ]
  const xs = [36, 372, 708]
  let s = '<svg viewBox="0 0 1012 216" role="img" aria-label="The exam-craft plate: three question shapes. Predict the output — walk the chain rung by rung, never guess a line; the standing traps are super order with the static counter, dispatch through a parent variable, and the default method’s 100 or 50. Find the bug — name the law each line relies on, then check it; the standing traps are the override typo without @Override, the missing diamond override, and the raw type with its warning. Recognition trivia — recite the census, then match the shape to its law; the standing traps are override versus overload on the signature, PECS extends reads and super writes, and the sealed permits list.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  xs.forEach((x, i) => {
    const p = panels[i]
    s += `<rect x="${x}" y="44" width="296" height="158" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x}" y="44" width="296" height="26" rx="8" fill="#2563eb"/>`
    s += `<rect x="${x}" y="58" width="296" height="12" fill="#2563eb"/>`
    s += `<text x="${x + 148}" y="62" font-size="13" fill="#ffffff" text-anchor="middle" font-weight="700">${p.title}</text>`
    s += `<text x="${x + 16}" y="92" font-size="12" fill="#334155">${p.s1}</text>`
    s += `<text x="${x + 16}" y="110" font-size="12" fill="#334155">${p.s2}</text>`
    s += `<text x="${x + 16}" y="134" font-size="12" fill="#d97706" font-weight="700">the standing traps:</text>`
    s += `<text x="${x + 16}" y="152" font-size="12" fill="#d97706">${p.t1}</text>`
    s += `<text x="${x + 16}" y="168" font-size="12" fill="#d97706">${p.t2}</text>`
    s += `<text x="${x + 16}" y="184" font-size="12" fill="#d97706">${p.t3}</text>`
  })
  s += '</g></svg>'
  return s
}

/* ------------------------------------------------------------------ */
/* Solution figure 2 — THE PREDICT-THE-OUTPUT TRACE: the                */
/* constructor-order chain with the static counter walked to its        */
/* verdict — six printed lines, in order.                              */
/* ------------------------------------------------------------------ */

function jav4RTraceSvg(): string {
  const rows = [
    { moment: 'class load — the static block', ann: 'once per class', print: 'roster boot' },
    { moment: 'birth one — super(...) runs first', ann: 'count 0 → 1', print: 'Asha G' },
    { moment: 'birth one — the Guide body second', ann: 'after super returns', print: 'guide 1' },
    { moment: 'birth two — super(...) runs first', ann: 'count 1 → 2', print: 'Esha G' },
    { moment: 'birth two — the Guide body second', ann: 'after super returns', print: 'guide 2' },
    { moment: 'the final print — Member.count', ann: 'one shared counter', print: '2' }
  ]
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 1012 340" role="img" aria-label="The predict-the-output trace: the constructor-order chain with the static counter walked to its verdict. Class load runs the static block once per class, printing roster boot. Birth one: super(...) runs first, the counter climbs 0 to 1, printing Asha G; then the Guide body runs second, printing guide 1. Birth two: super(...) runs first again, the counter climbs 1 to 2, printing Esha G; the Guide body prints guide 2. The final print reads the one shared counter: 2. The law strip: the static rung runs once per class, super’s body runs to completion before the child’s, and one counter is shared by every object.">`)
  parts.push(`<defs><marker id="jav4RTraceArr" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<g font-family="ui-sans-serif, system-ui, sans-serif">`)
  parts.push(`<text x="36" y="36" font-size="13" fill="#64748b">the constructor-order trace — six printed lines, walked to the verdict</text>`)
  parts.push(`<text x="36" y="58" font-size="12" fill="#94a3b8">the program’s moment</text>`)
  parts.push(`<text x="636" y="58" font-size="12" fill="#94a3b8">the printed line</text>`)
  rows.forEach((r, i) => {
    const y = 66 + i * 36
    parts.push(`<rect x="36" y="${y}" width="320" height="26" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
    parts.push(`<text x="48" y="${y + 18}" font-size="12" fill="#1e293b">${r.moment}</text>`)
    parts.push(`<line x1="364" y1="${y + 13}" x2="500" y2="${y + 13}" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav4RTraceArr)"/>`)
    parts.push(`<text x="572" y="${y + 17}" font-size="12" fill="#64748b" text-anchor="middle">${r.ann}</text>`)
    parts.push(`<rect x="636" y="${y}" width="340" height="26" rx="5" fill="#1e293b" stroke="#1e293b" stroke-width="1.0"/>`)
    parts.push(`<text x="648" y="${y + 18}" font-size="12" fill="#ffffff">${r.print}</text>`)
  })
  parts.push(`<rect x="36" y="288" width="940" height="44" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="506" y="306" font-size="12" fill="#ffffff" text-anchor="middle">the static rung runs once per class — and super’s body runs to completion before the child’s</text>`)
  parts.push(`<text x="506" y="324" font-size="12" fill="#ffffff" text-anchor="middle">one counter, shared by every object — after the two guide births it reads 2</text>`)
  parts.push(`</g></svg>`)
  return parts.join('')
}

export const blocks4Rc: Block[] = [
  {
    kind: 'heading',
    text: 'The Doorstep — Chapter 5 on the Other Side',
  },
  {
    kind: 'para',
    text: 'The doorstep deserves its census recited once, the way the unit recited its own. Chapter 5 is “Exceptions, IO and Annotations”, and its first item is the checked/unchecked debate priced both ways — the ch.1 bet’s verdict. The bet, recited: chapter 1 claimed the compiler could be trusted with a promise, and every program would be checked before it ran. This unit kept cashing that bet — the override typo refused, the diamond refused, the wrong add refused, the surprise subclass refused at the sealed gate. Chapter 5 prices the same question for FAILURE: a checked exception is part of a method’s contract, and the compiler forces the choice — catch it or declare it — while an unchecked exception is left to the runtime, the programmer’s call. Both prices are paid daily, and the debate is honest precisely because neither side is free: the compiler’s enforcement buys safety at the cost of ceremony, and the runtime’s freedom buys brevity at the cost of surprise.',
  },
  {
    kind: 'para',
    text: 'The second item is try-with-resources — the constructor chain’s honesty applied to closing: a resource declares itself in the try header and closes itself however the block exits, the failure path included, so the resource’s close is as guaranteed as the parent’s constructor run. The third is the modern IO census — the stream and path layer that will carry the club’s ledgers, the records and shelves of this chapter gaining a persistence layer. And the fourth is the annotation wiring layer: the club has already used @Override to ask the compiler to verify an override and @FunctionalInterface to verify the one-abstract-method census — chapter 5 opens that whole layer and lets the club write its own wiring. Three items pinned, with the IO census as the chapter’s middle name — and every one of them grows from a root this unit planted.',
  },
  {
    kind: 'para',
    text: 'Crossing the doorstep has an order, and the week plan’s fifth day already sketches it. Read the debate first — the checked/unchecked question priced both ways — because it is the chapter’s spine and the ch.1 bet’s verdict, and every later item answers to it. Then read the wiring layer, the annotations — @Override and @FunctionalInterface will be waiting there, old friends promoted from tricks to a system. Then the modern IO census, the streams and paths that carry the ledgers. And read try-with-resources last, because it reads best once the chain’s honesty is fresh: a birth, a work block, and a close that always happens — the constructor’s promise, kept against failure too.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The type machinery is closed',
    text: 'Unit 4 answered the question chapter 1 asked: how do types relate? One bloodline (extends, the chain), many contracts (implements, the interfaces), and compiler-checked type parameters the runtime honestly forgets. Chapter 5 does not add a new relation — it asks what happens when things FAIL: which failures the compiler may force you to face, and which stay runtime surprises. The primitives never moved, the roster never changed — only the machinery around them grew.',
  },
  {
    kind: 'algorithm',
    title: 'The doorstep, in eight lines — a taste of chapter 5',
    lines: [
      { code: 'void renew(Member m) throws IOException {', note: 'Door one: DECLARE — the checked failure named in the signature, and the compiler satisfied that a caller will face it.' },
      { code: '  try {', note: 'The guarded block opens.' },
      { code: '    club.save(m);', note: 'The club’s own save — it declares the checked failure, so every caller must choose a door.' },
      { code: '  } catch (IOException e) {', note: 'Door two: CATCH — the failure met at the site instead.' },
      { code: '    System.err.println("renewal failed: " + e.getMessage());', note: 'The honest report — the failure priced, not swallowed.' },
      { code: '  }', note: 'The catch closes; with the failure met, the throws clause could even be dropped — one door is enough.' },
      { code: '}', note: 'The method closes — and chapter 5 adds the third form: try-with-resources, where the resource closes itself.' },
    ],
    note: 'This is the shape of the debate: the checked failure is part of the contract the way MAX_SEATS is part of the contract — declared, and enforced at compile time. Whether that enforcement is a fair price is the debate chapter 5 runs both ways, and the club’s rosters, files and annotations wait behind it.',
  },
  {
    kind: 'table',
    caption: 'The doorstep census — chapter 5’s items, each matched to the unit root it grows from.',
    head: ['The ch.5 item', 'What it asks', 'The unit root it grows from'],
    rows: [
      ['the checked/unchecked debate, priced both ways', 'which failures the compiler may force you to handle — catch it, or declare it', 'the compiler’s refusals this unit kept meeting: the typo, the diamond, the wrong add, the unlisted subclass'],
      ['try-with-resources', 'a resource that closes itself however the block exits', 'the constructor chain’s honesty — birth, work, and a close that always happens'],
      ['the modern IO census', 'the stream and path layer that will carry the club’s ledgers', 'the record carriers and the parameterized shelves that hold them'],
      ['the annotation wiring layer', 'annotations that ask the compiler to verify a claim', '@Override and @FunctionalInterface, already met — the layer formalized'],
    ],
  },
  {
    kind: 'terms',
    items: [
      { term: 'concept map', def: 'The unit drawn as stations and edges — three stations on one trail with their laws and witnesses, redrawn from memory on day 4.' },
      { term: 'predict-the-output', def: 'The exam shape that prints a program and demands its exact output — this unit’s signatures are the constructor order with super and a static counter, the dispatch through a parent variable, and the default method’s verdict.' },
      { term: 'find-the-bug', def: 'The exam shape that plants one broken law — the override typo without @Override, the missing diamond override, the raw type — and asks for the name and the repair.' },
      { term: 'recognition trivia', def: 'The exam shape that asks you to classify a given line — override versus overload on the signature, extends versus super on the direction — from a recited census.' },
      { term: 'doorstep', def: 'The first threshold of the next chapter — chapter 5’s census: the checked/unchecked debate priced both ways, try-with-resources, the modern IO census, and the annotation wiring layer.' },
    ],
  },
  {
    kind: 'para',
    text: 'The unit is now one census, one map, one craft and one plan. The quiz below checks the spine; the exercises walk every seat one more time — the chain, the contracts, the type parameters — and the doorstep stands open. Take the quiz cold, grade yourself honestly, and let the misses tell you which station of the map to revisit before the trail continues into chapter 5.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club constructs both of its guides — Asha and Esha, the 2 of 5 — through the Guide door, and each Guide overrides annualFee() with the tier’s 20 percent discount. What is the honest report of the two calls and their sum?',
        options: [
          'Each override returns 2,400 × 0.8 = 1,920, and the two discounted fees together sum to 3,840.',
          'Each guide still pays the parent’s 2,400, because super(...) ran first — the sum is 4,800.',
          'The discount applies once, to whichever guide was constructed first, so the sum is 2,400 + 1,920 = 4,320.',
          'Each override returns 1,920, but the sum is 1,920, because both guides share one fee field on the class.',
          'Asha’s override returns 1,920 while Esha’s returns 2,400, because Esha logged fewer kilometres — the sum is 4,320.',
        ],
        answer: 0,
        explain: 'The pinned arithmetic: the override re-prices each guide’s OWN fee — 2,400 × 0.8 = 1,920 — and the discount sum for the two guides is 1,920 + 1,920 = 3,840, which is option 0. Option 1 confuses construction order with pricing: super(...) first sets the parent fields, but the call runs the Guide override — the override is the whole point. Option 2 invents a one-time discount: the override is a method, and it runs on every guide object, on every call. Option 3 invents a class-level fee — fees are instance fields, one per object, which is the ch.3 blueprint law. Option 4 invents a kilometres condition — the discount is the tier’s 20 percent and nothing else; km never enters the override.',
      },
      {
        q: 'The club’s Refundable interface offers the default refundPercent: it returns 100 when the cancellation comes more than seven days before the trek, and 50 otherwise. Three members cancel — one 8 days before, one exactly 7 days before, one 3 days before. What are the three verdicts?',
        options: [
          '100, 100, 50 — the boundary day itself clears the window, so a cancellation seven days out earns the full refund.',
          '50, 50, 100 — the test runs inverted: the later you cancel, the more you are refunded, so three days out earns the full refund.',
          '100, 50, 50 — eight days clears the seven-day window; exactly seven does not, because seven is not more than seven; three does not either.',
          '50, 50, 50 — a default method’s body never runs until a class overrides it, and half is the placeholder verdict until then.',
          '100, 100, 100 — the club’s hierarchy overrides the default to refund in full everywhere, so the window never mattered.',
        ],
        answer: 2,
        explain: 'The pinned verdicts are refundPercent(8) = 100 and refundPercent(3) = 50, and the boundary day is one step from the pin: the window is MORE than seven days, so 7 > 7 is false and day seven answers 50 — option 2 is the honest report. Option 0 treats the boundary as inclusive, the strict inequality’s classic trap. Option 1 inverts the policy’s direction — later cancellations earn less, not more. Option 3 kills the default body, which is exactly backwards: the body runs for every implementor that does not override it, the Java 8 evolution win itself. Option 4 invents an override the question never stated — a default needs no override to run.',
      },
      {
        q: 'The club builds its two shelves — an ArrayList of Trail holding 3 trails and an ArrayList of Member holding 5 members — and each shelf is asked, at runtime, for its class. What is the honest report, and where did each shelf’s type safety live?',
        options: [
          'The two runtime classes differ — the trail shelf remembers Trail and the member shelf remembers Member, because the JVM keeps the type argument as long as the list lives.',
          'Both print java.lang.Object — erasure collapses the class itself down to the bound, and an unbounded shelf erases its whole class to Object.',
          'Both print java.util.ArrayList, and the safety lived in the JVM, which refuses the wrong add at the door with a runtime exception.',
          'Both print java.util.ArrayList of Object — the erased parameter survives inside the class name, printed after it in angle brackets.',
          'Both print java.util.ArrayList — the type argument is erased — and the safety lived entirely in the compiler, which checked every add and inserted the casts; the JVM forgets the parameter and carries Object.',
        ],
        answer: 4,
        explain: 'The erasure verdict is pinned: at runtime both shelves print the same class, java.util.ArrayList, and the two-sided honesty assigns the work — the COMPILER adds the checks and inserts the casts, while the JVM forgets the parameter — which is option 4. Option 0 claims the runtime keeps the type argument, the exact opposite of the verdict. Option 1 erases too much: the list’s CLASS survives, and it is the element parameter that drops to Object. Option 2 moves the safety to the JVM — but a wrong add on a parameterized shelf never even compiles, so the runtime never gets the chance to refuse it. Option 3 invents a printed parameter — the runtime class name carries no type argument after it.',
      },
      {
        q: 'The club walks its dispatch verdict: a Member variable m holds a newly constructed Guide — the pinned Asha walk — and the Guide class overrides annualFee() at the tier’s 20 percent discount. What does the annualFee call through m return, and why?',
        options: [
          '2,400 — the variable’s declared type, Member, decides which method body answers the call.',
          '1,920 — dynamic dispatch consults the actual object on the heap: it is a Guide, so the Guide override answers, whatever the variable’s declared type.',
          '3,840 — one call through one Member variable prices both guides at once, because the override belongs to the class, not to any object.',
          'The call does not compile — a Member variable cannot name a method body that belongs to the Guide subclass.',
          '2,400, with a compiler warning — the parent body runs through the parent variable, and the override is consulted only after an explicit cast to Guide.',
        ],
        answer: 1,
        explain: 'The dispatch verdict is pinned: a Member variable holding a Guide answers the annualFee call with 1,920 — the Guide override — because dynamic dispatch consults the ACTUAL object, never the variable’s declared type; that is option 1. Option 0 hands the decision to the declared type, the trap the verdict exists to refute. Option 2 prices both guides through one call — the override runs on ONE object, and the discount sum 3,840 needs two calls. Option 3 invents a compile error: annualFee is declared in the parent, so the call through a Member variable compiles exactly as written — it would fail only for a Guide-only member such as a leadCount accessor. Option 4 inverts the override rule: no cast is needed for a parent-declared method, and no such warning exists.',
      },
      {
        q: 'This review closes the unit at a doorstep. Which census names chapter 5’s items — what waits on the other side of the trail?',
        options: [
          'Collections in full — the List of Trail handed over to a broader census of maps, sets and the collections framework.',
          'Exceptions, IO and Annotations — but only the checked half: the unchecked debate was settled for good before this book began.',
          'Lambda expressions and inner classes — the functional census extended from one abstract method into behavior carried as data.',
          'Concurrency — the shared static counter made parallel, with threads walking the roster at once.',
          'Exceptions, IO and Annotations — the checked/unchecked debate priced both ways, try-with-resources, the modern IO census, and the annotation wiring layer.',
        ],
        answer: 4,
        explain: 'The doorstep census is pinned: chapter 5 is “Exceptions, IO and Annotations”, and its items are the checked/unchecked debate priced both ways, try-with-resources, the modern IO census and the annotation wiring layer — option 4. Option 0 names chapter 6’s ground — the collections that receive this unit’s generics — a real door, but the second one down the trail. Option 2 names the functional-census extensions, which this unit’s interfaces opened but which are not this doorstep’s census. Option 3 invents a concurrency chapter the book has not announced. Option 1 keeps the title but erases the debate — pricing the checked half while deleting the unchecked half is exactly the one-sided reading chapter 5 exists to refuse.',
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
            q: 'The club constructs its two guides through the Guide door. Recite the pinned chain walk for Asha — the call taking name Asha, age 34, city Pune, fee 2,400 and km 412 — naming what super receives, what the Guide body adds, and the order the two bodies run.',
            solution: [
              'Take the door as the census reads it: the Guide constructor takes the five facts — name Asha, age 34, city Pune, fee 2,400, km 412 — and its FIRST move is the handoff up the bloodline.',
              'So, super receives all six parent facts with the tier letter inserted by the door itself: name Asha, age 34, city Pune, tier letter G, fee 2,400 and km 412 — the parent fields are set before anything else happens.',
              'Now, the parent body finishes first — the ch.3 ladder walked inside the parent — and only then does the Guide body run, adding its own field: leadCount 3.',
              'Check the order against the law: super first, child second — the parent’s fields are set before the child body runs, which is exactly why the child body can rely on them.',
              'Hence the chain in one breath: the Guide door hands five facts up, super inserts the letter G and sets the six parent fields, and the Guide body then adds leadCount 3 — the pinned walk.',
            ],
            answer: 'super first — the six parent facts, tier G included — then the Guide body adds leadCount 3.',
          },
          {
            q: 'Name the club’s two interfaces and the promise each carries, state the implicit modifiers every interface field carries, and give the club’s own witness constant.',
            solution: [
              'Take the census: the club wrote TWO contracts — Permitted and Refundable.',
              'So, Permitted carries the leadership promise — the single abstract method canLead(), returning a boolean — and Refundable carries the refund policy as a default method.',
              'Now, the constant law: interface fields are implicitly public static final — a contract can describe promises but never carry state, so what looks like a field is a constant.',
              'Check the witness: the club’s MAX_SEATS = 24, declared in the contract, is public static final whether or not the words are written.',
              'Hence two interfaces — one abstract promise, one default policy — and every field a constant: MAX_SEATS 24 the pinned witness.',
            ],
            answer: 'Permitted — canLead(); Refundable — the refund policy with its default; fields implicitly public static final — MAX_SEATS = 24.',
          },
          {
            q: 'The club builds an ArrayList of Trail holding 3 trails and an ArrayList of Member holding 5 members. State what the compiler knows about each, what happens when a Member is added to the trail shelf, and what each shelf prints when asked at runtime for its class.',
            solution: [
              'Take the two shelves as the compiler sees them: one carries Trail objects — 3 of them, Kalsubai, Harishchandragad and Rajgad — and the other carries Member objects, all 5 of the roster.',
              'So, the compiler knows the difference, and the wrong add never compiles: adding a Member to the trail shelf is refused at the line, the error naming the type.',
              'Now, the runtime question: asked for its class, EACH shelf answers java.util.ArrayList — the type argument is erased, and the JVM never sees the Trail-ness or the Member-ness.',
              'Check the two-sided honesty: the COMPILER added the checks and inserts the cast at each read boundary; the JVM forgot the parameter — the erased class carries Object.',
              'Hence the census: two distinct types at compile time, one erased class at runtime — java.util.ArrayList both — and the safety lived entirely in the compiler.',
            ],
            answer: 'The compiler knows Trail from Member; the wrong add is a compile-time refusal; both shelves print java.util.ArrayList at runtime.',
          },
          {
            q: 'Both guides renew through the overridden annualFee. State the discount, the fee each guide pays, and the discount sum for the two — then say what the same call returns for Bala, an ordinary trekker, through a Member variable.',
            solution: [
              'Take the override: the Guide re-prices the parent contract at a 20 percent discount — the tier’s privilege.',
              'So, each guide’s parent fee is 2,400 — the tier-G roster price — and the discount computes 2,400 × 0.8 = 1,920 for each, Asha and Esha both.',
              'Now, the sum: 1,920 + 1,920 = 3,840 — the pinned discount census for the club’s two guides.',
              'Check Bala: he is an ordinary trekker — no Guide override applies to his object — so through a Member variable his annualFee answers the parent’s body, his own fee of 1,800.',
              'Hence the dispatch census in one line: guides at 1,920 each for the sum 3,840, the trekker at his roster fee — Bala 1,800 — the actual object deciding every call.',
            ],
            answer: '20 percent off: 1,920 each, sum 3,840 — while Bala’s call answers 1,800, the trekker fee.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The diamond: a class implements two interfaces that BOTH offer a default refundPercent. State what the compiler refuses, why, and the two honest resolutions — then price the resolved policy at 8 days and at 3 days.',
            solution: [
              'Take the shape: two interfaces, both carrying a default refundPercent — the implementing class sits at the bottom vertex of a diamond, inheriting two bodies for one signature.',
              'So, the compiler refuses the ambiguity outright: the class MUST override the method itself, or the program does not compile — a diamond of defaults is never resolved silently.',
              'Now, resolution one: the class writes its own body, picking whichever policy it wants — the class decides.',
              'Check resolution two: the class delegates to one parent explicitly — Refundable.super.refundPercent — naming the interface whose default it wants.',
              'Hence the pricing on the club’s policy either way: at 8 days the verdict is 100 — the full refund — and at 3 days it is 50 — the half: the pinned windows ride through the resolution unchanged.',
            ],
            answer: 'The compiler refuses the ambiguity — the class must override, either picking a body or delegating through the interface’s own name; the policy answers 100 at 8 days, 50 at 3.',
          },
          {
            q: 'A trainee shelves trails the 2004 way — List raw = new ArrayList(); — and adds a trail and, by accident, a member. State what the compiler says, what each add does, and what every read now needs — then name the repair.',
            solution: [
              'Take the declaration as the compiler sees it: the raw form uses the pre-generics spelling, so the shelf carries Object and the compiler has lost the Trail story.',
              'So, the compiler speaks a WARNING, not an error — the raw form compiles, flagged: the pre-generics 2004 form kept alive for the old world’s code.',
              'Now, every add is accepted: the trail goes in, and the accidental member goes in too — the door is unguarded, because there is no type argument to check against.',
              'Check every read: the erased get returns Object, so each read needs a hand-written cast — and the member-shaped element surfaces its ClassCastException only when THAT element is read, far from the crime.',
              'Hence the repair: the parameterized form — a List of Trail — which hands the whole burden back to the compiler: the wrong add refused at the line, the reads cast-free.',
            ],
            answer: 'Compiles with a warning; every add accepted; every read needs a cast — repair: the parameterized List of Trail.',
          },
          {
            q: 'The abstract Trip census: state what abstract class Trip declares, what each subclass computes, and the census total — then say why Trip itself can never be born.',
            solution: [
              'Take the declaration: abstract class Trip declares an abstract cost — a shape without a body — alongside whatever state every trip shares.',
              'So, DayTrip fills the shape with fee × seats: the Kalsubai day trip computes 500 × 12 = 6,000.',
              'Now, Expedition fills it with fee × seats plus the 2,500 base: the Harishchandragad expedition computes 450 × 10 + 2,500 = 7,000.',
              'Check the census: 6,000 + 7,000 = 13,000 — the two trips the unit priced.',
              'Hence why Trip cannot be born: abstract means shape without body — instantiation is refused at the door, and only the filled children, DayTrip and Expedition, exist.',
            ],
            answer: 'The abstract cost; DayTrip 500 × 12 = 6,000; Expedition 450 × 10 + 2,500 = 7,000; the census 13,000; Trip itself refuses instantiation.',
          },
          {
            q: 'The functional and sealed censuses together. What makes an interface functional, what does the verifying annotation do, and what are the standing examples — then what does the sealed gate refuse, and when?',
            solution: [
              'Take the functional census first: an interface is functional when it carries exactly ONE abstract method — one promise, ready to be carried as behavior.',
              'So, the standing examples are Runnable, Comparator and the club’s own Permitted — each one abstract method and no more.',
              'Now, the verifying annotation: @FunctionalInterface asks the compiler to check the census — a second abstract method becomes a compile error, caught rather than discovered.',
              'Check the sealed gate: sealed interface Permitted permits Guide, Trekker — the subtypes enumerated at the declaration, Java 17’s census of subtypes.',
              'Hence what it refuses, and when: any implementor outside the permits list — the surprise subclass is a COMPILE-time error, never a runtime surprise.',
            ],
            answer: 'Functional: exactly one abstract method — Runnable, Comparator, Permitted — verified by @FunctionalInterface. Sealed: permits Guide, Trekker; the unlisted subclass is a compile-time refusal.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Predict-the-output, the full walk: a Member class declares a static block that prints roster boot, a static counter at 0, and a constructor that increments the counter and prints the member’s name and tier; a Guide subclass calls super first and then prints guide followed by the counter; the main method constructs the two guides — Asha and Esha, the pinned facts — and then prints the counter. Write every printed line in order.',
            solution: [
              'Take the static rung first: the class loads before any birth, so the static block prints roster boot — once, and never again.',
              'So, birth one walks the parent’s body first: super(...) runs to completion, the counter climbs 0 → 1, and the parent prints Asha G.',
              'Now, the Guide body runs second — only after super has returned — so the counter already includes this birth: it prints guide 1.',
              'Check birth two on the same rails: the static block does NOT run again — once per class — the counter climbs 1 → 2, and the lines are Esha G, then guide 2.',
              'Now, the final print: the counter is class-level and shared, so it prints 2.',
              'Hence six lines in order: roster boot, Asha G, guide 1, Esha G, guide 2, 2 — the chain order and the shared counter audited in one program, walked below.',
            ],
            answer: 'roster boot · Asha G · guide 1 · Esha G · guide 2 · 2 — six lines, every number pinned.',
            figures: [
              {
                caption: 'The predict-the-output trace: the constructor-order chain with the static counter walked to its verdict — class load printing roster boot once; each birth running super’s body first (Asha G, Esha G) and the Guide body second (guide 1, guide 2); the final print reading the one shared counter, 2.',
                svg: jav4RTraceSvg(),
              },
            ],
          },
          {
            q: 'The find-the-bug triple audit: a Guide override whose name is mistyped — annualfee with a lowercase f — and written without @Override; a class implementing two interfaces that both default refundPercent, overriding neither; a raw shelf of trails. Name each bug, its symptom, and its repair.',
            solution: [
              'Take the typo first: the mistyped name does not match the parent’s signature, so it is NOT an override — it is a silent new method.',
              'So, the symptom: without @Override the compiler says nothing, and the dispatch verdict breaks — a Member variable’s annualFee now answers the parent’s 2,400, not the Guide’s 1,920.',
              'Now, the repair: add @Override, and the typo becomes a compile error — the annotation asks the compiler to verify, and verification is exactly what the typo survived.',
              'Check the diamond bug: two defaults for one signature and no override — the compiler refuses the ambiguity outright, so nothing runs; the repair is the class overriding refundPercent, picking a body or delegating through the interface’s own name.',
              'Now, the raw bug: the 2004 form compiles with a warning, accepts every add, and needs a hand-written cast on every read — the ClassCastException deferred to the read; the repair is the parameterized List of Trail.',
              'Hence three bugs, three repairs: @Override to verify the override; the override — or the delegation — to resolve the diamond; the type argument to re-arm the compiler.',
            ],
            answer: 'The typo: a silent new method, dispatch answers 2,400 — repair @Override. The diamond: refused at compile — repair the override or the delegation. The raw type: warning, unguarded adds, cast reads — repair the parameterized form.',
          },
          {
            q: 'Audit the unit’s three exam shapes. Name each shape, the standing trap it plants from THIS unit, and the strategy that wins it — then run one line of each strategy on the unit’s own numbers.',
            solution: [
              'Take the shapes as the unit taught them: predict-the-output, find-the-bug and recognition trivia — the plate below carries all three.',
              'So, predict-the-output is won by walking every line: the standing traps are the constructor order with super and a static counter (roster boot once, then Asha G, guide 1, Esha G, guide 2, then 2), the dispatch through a parent variable (1,920, not 2,400), and the default method’s verdict (100 at eight days, 50 at three).',
              'Now, find-the-bug is won by naming the law each line relies on and then checking it: this unit’s plants are the override typo without @Override, the missing diamond override, and the raw type with its warning.',
              'Check recognition trivia, won by reciting the census and then matching: override versus overload turns on the signature — the same signature re-prices, a different one adds a door — and PECS turns on direction — extends reads, super writes.',
              'Hence the audit: three shapes, three strategies — walk every line; name the law; recite then match — every trap pinned to a number the unit already printed.',
            ],
            answer: 'Predict: walk every line · find-the-bug: name the law · trivia: recite then match — witnessed by the counter 2, the dispatch 1,920, and the refunds 100 and 50.',
            figures: [
              {
                caption: 'The exam-craft plate: the three question shapes — predict the output (walk the chain rung by rung), find the bug (name the law each line relies on), and recognition trivia (recite the census, then match) — each with this unit’s standing traps.',
                svg: jav4RCraftSvg(),
              },
            ],
          },
          {
            q: 'Stand on the doorstep and audit the handover. Name chapter 5’s census, match each item to a unit root it grows from, and trace the shape of the first item on one club example.',
            solution: [
              'Take the census as pinned: chapter 5 is Exceptions, IO and Annotations — the checked/unchecked debate priced both ways, try-with-resources, the modern IO census, and the annotation wiring layer.',
              'So, the debate grows from the compiler’s refusals this unit kept meeting: the override typo refused, the diamond refused, the wrong add refused, the unlisted subclass refused at the sealed gate — chapter 5 prices the SAME question for failure, catch it or declare it.',
              'Now, try-with-resources grows from the constructor chain’s honesty: birth, work, and a close that must happen however the block exits — the resource declares itself in the try header and closes itself at the end.',
              'Check the annotation layer: the club already asked the compiler to verify with @Override and @FunctionalInterface — chapter 5 opens the wiring behind both, letting the club write its own.',
              'Hence the handover: the chain (4.1) → the contracts (4.2) → the type parameters (4.3) → failure, files and wiring (chapter 5) — the trail continues with the ch.1 bet’s verdict waiting at the first door.',
            ],
            answer: 'Exceptions, IO and Annotations — the debate, try-with-resources, the IO census, the annotation layer — grown from the compiler’s refusals, the chain’s honesty, the ledgers’ carriers and the annotations already met.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 4.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson41: Lesson = {
  id: 'jav-constructor-chain-traced',
  number: '4.1',
  title: 'The Constructor Chain Traced',
  concepts: [
    'the roster grows its first subtype: class Guide extends Member — the two tier-G members Asha and Esha become Guide objects (2 of 5); one bloodline, fields and methods inherited, the private fields inherited but not directly reachable (the ch.1 single-inheritance bet cashed)',
    'THE CHAIN TRACED: new Guide("Asha", 34, "Pune", 2400, 412) → super("Asha", 34, "Pune", ’G’, 2400, 412) FIRST — the ch.3 ladder gains its parent rungs, the parent fields set before the child body adds leadCount 3; the compiler’s free super() call when you write none',
    'OVERRIDING AND DISPATCH: the Guide discount — annualFee() overridden at 20 percent (2,400 × 0.8 = 1,920, both guides); overriding vs overloading (same signature = the contract re-priced, different = a new door); @Override the typo-catcher; THE DISPATCH VERDICT — Member m = new Guide(...); m.annualFee() runs the GUIDE override (dynamic dispatch on the actual object)',
    'THE ABSTRACT WALK: abstract class Trip declares abstract int cost(); DayTrip computes fee × seats (Kalsubai 500 × 12 = 6,000); Expedition adds the 2,500 base (Harishchandragad 450 × 10 + 2,500 = 7,000); abstract = shape without body, instantiation refused',
    'the craft close: instanceof and the checked downcast (the ClassCastException refusal priced); Guide.equals calls super.equals FIRST then adds the Guide fields; the protected level’s reason (the ch.3 four-level census cashed); the final class named',
  ],
  objectives: [
    'trace the Guide construction rung by rung through super and predict every field',
    'price the 20-percent discount on both guides and say which annualFee() runs through a Member variable',
    'distinguish overriding from overloading on a signature walk and use @Override to catch the typo',
    'read the abstract Trip shape and compute DayTrip and Expedition costs cold',
    'gate a downcast with instanceof and extend equals the honest way (super first)',
  ],
  prerequisites: [],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks41a, ...blocks41b, ...blocks41c],
}

// ---------------------------------------------------------------------------
// Lesson 4.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson42: Lesson = {
  id: 'jav-interfaces-default-methods',
  number: '4.2',
  title: 'Interfaces and Default Methods',
  concepts: [
    'the club’s contracts: Permitted (boolean canLead()) and Refundable (the refund policy); the implements walk — class Guide extends Member implements Permitted, ONE bloodline, MANY contracts (the ch.1 diamond bet cashed in code)',
    'the interface shape: methods implicitly public abstract; fields implicitly public static final (MAX_SEATS = 24 in the contract); the abstract-class-vs-interface census (state + one bloodline vs no state + many contracts + defaults since Java 8)',
    'DEFAULT METHODS: the Java 8 evolution problem (adding a method to a published interface would break every implementor) solved by the default keyword; the walk refundPercent(8) = 100 (full), refundPercent(3) = 50 (half)',
    'THE DIAMOND OF DEFAULTS: two interfaces both default refundPercent → the implementing class MUST override (the compiler refuses the ambiguity); the resolution walk (the class picks, or delegates as Refundable.super.refundPercent(days)); the ch.1 diamond-of-state contrast — interfaces carry no state, so only the method diamond exists and it is resolved explicitly',
    'the functional + sealed census: exactly ONE abstract method (Runnable, Comparator, the club’s Permitted; @FunctionalInterface verifies); sealed interface Permitted permits Guide, Trekker (Java 17 — the subtypes enumerated, the surprise subclass refused at compile time); the roster implements census (Guide: 2 contracts; the ordinary Trekker: Refundable only)',
  ],
  objectives: [
    'read the implements walk and say what extends gives that implements cannot',
    'walk the default refundPercent on both windows (days 8 and days 3) and predict the refund',
    'resolve a default-method diamond two ways (the class picks; InterfaceName.super delegates)',
    'run the functional-interface census on four candidates and justify each verdict',
    'read the sealed permits gate and predict which subclass attempts compile',
  ],
  prerequisites: [
    'jav-constructor-chain-traced',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks42a, ...blocks42b, ...blocks42c],
}

// ---------------------------------------------------------------------------
// Lesson 4.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson43: Lesson = {
  id: 'jav-generics-type-erasure',
  number: '4.3',
  title: 'Generics: the Type-Erasure Honesty',
  concepts: [
    'the club wants a shelf of trails: an ArrayList of Trail holding 3 trails, an ArrayList of Member holding 5 — the pre-generics world (a shelf of Object, every read a cast, the runtime ClassCastException) priced honestly',
    'the parameterized world: the compiler knows the difference — adding a Member to the List of Trail is a compile error naming the type at the line; the reads need no cast (Trail t = trails.get(0))',
    'THE ERASURE VERDICT: at runtime both lists print the same class — java.util.ArrayList — the type argument erased; the two-sided honesty (the COMPILER adds the checks, the JVM forgets the parameter; the erased class carries Object, the compiler inserts the cast at the boundary); the raw type’s warning (the pre-generics 2004 form)',
    'wildcards + the generic method: List of ? extends Trip accepts a List of DayTrip AND a List of Expedition (the producer side); List of ? super DayTrip writes (the consumer side) — the PECS mnemonic; <T> T firstOf(List of T) returns a Trail without a cast',
    'the honesty close: the heap pollution (a lying cast on a raw list surfaces LATER at an unrelated read); erasure keeps the FIRST bound; the bridge method named; ch.6’s collections receive this ground',
  ],
  objectives: [
    'price the pre-generics shelf against the parameterized shelf with a program each',
    'state the erasure verdict and explain the two-sided honesty (compiler checks, JVM forgets)',
    'predict which adds compile and which warn on the raw type',
    'route DayTrip and Expedition lists through one wildcard method using PECS',
    'trace a heap-pollution crime to its far-from-the-cast surfacing',
  ],
  prerequisites: [
    'jav-constructor-chain-traced',
    'jav-interfaces-default-methods',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks43a, ...blocks43b, ...blocks43c],
}

// ---------------------------------------------------------------------------
// Lesson 4.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson4R: Lesson = {
  id: 'jav-unit-4-completion-review',
  number: '4.R',
  title: 'Unit 4 Completion Review',
  concepts: [
    'the unit census: the chain (super first, the Guide discount 1,920 both — sum 3,840; the dispatch verdict; the abstract Trip census DayTrip 6,000 / Expedition 7,000 — 13,000), the contracts (2 interfaces, refundPercent(8) = 100 and (3) = 50, the diamond of defaults must be overridden, the functional census, sealed permits, MAX_SEATS 24), the type parameters (the compiler checks + the JVM forgets, the raw-type warning, the PECS census, the generic method, the heap pollution)',
    'the concept map walked edge by edge: class → extends (one bloodline, the parent rungs) → overriding (same signature) → dispatch (the actual object decides) → the abstract shape → the interfaces (many contracts, defaults) → the diamond resolved → the sealed gate → the type parameters (the compiler’s checks) → the erasure (the JVM’s forgetting)',
    'the exam craft: the predict-the-output (the constructor order with super and a static counter; the dispatch through a parent variable; the default method’s verdict), the find-the-bug (the override typo without @Override; the missing diamond override; the raw type), the recognition trivia (override vs overload; PECS) — the OCA/OCP registers named',
    'the week plan: one seat per day (3 days), the map redrawn, the doorstep on day 5',
    'the doorstep: ch.5 Exceptions, IO and Annotations — the checked/unchecked debate priced both ways, try-with-resources, the modern IO census, the annotation wiring layer',
  ],
  objectives: [
    'recite the unit census seat by seat with every pinned number (3,840; 6,000; 7,000; 13,000; 100/50; 24)',
    'walk the concept map and name each edge’s law',
    'solve the three exam question shapes cold (predict, find-the-bug, recognition)',
    'state the erasure verdict and its two-sided honesty in one breath',
    'say what chapter 5 adds to the platform (the robustness machinery)',
  ],
  prerequisites: [
    'jav-constructor-chain-traced',
    'jav-interfaces-default-methods',
    'jav-generics-type-erasure',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks4Ra, ...blocks4Rb, ...blocks4Rc],
}

// ---------------------------------------------------------------------------
// Chapter 4 export
// ---------------------------------------------------------------------------

export const chapter4: Chapter = {
  number: 4,
  slug: 'inheritance-interfaces-generics',
  title: 'Inheritance, Interfaces, Generics',
  summary: 'The type machinery: the roster grows its first subtype with the constructor chain traced through super (the parent rungs first, the Guide discount 1,920 on both guides, the dispatch verdict on the actual object, the abstract Trip with DayTrip 6,000 and Expedition 7,000), the contracts census (interfaces with implicit public abstract methods and public static final fields, default methods and the diamond resolved, the functional census, the sealed permits gate), and generics with the type-erasure honesty — the compiler checks what the JVM forgets, the raw-type warning, the PECS wildcards, the generic method and the heap pollution priced honestly.',
  status: 'complete',
  lessons: [
  lesson41,
  lesson42,
  lesson43,
  lesson4R
  ],
  plannedLessons: [],
}
