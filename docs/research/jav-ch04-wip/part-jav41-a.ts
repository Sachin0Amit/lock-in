import type { Block } from '../../../src/data/library/types'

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
