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
    text: 'A new kind of member joins the club',
  },
  {
    kind: 'para',
    text: 'The Sahyadri Trek Club walks into its club year 2026 with five members on the roster. And the committee has been carrying a small honesty problem for a whole year. Some members do not merely walk the trails. They lead them. Asha and Esha are the two tier-G members. Their grade says guide. Picture the hut wall, where the roster sheet hangs. Now look at the paperwork. The tier letter G sits in a char column like any other fact. And the lead count lives on a clipboard no program ever saw. This lesson moves that clipboard into the program, where it belongs. How? The roster grows its first subtype — a class Guide built out of the class Member. A subtype is simply a special kind of one family. And at one extends clause, the big chapter of inheritance, interfaces and generics begins.',
  },
  {
    kind: 'para',
    text: 'The declaration is one line: class Guide extends Member. Think of a family photo for a moment. The existing class is the **superclass** — also called the parent class. The new class is the **subclass**, the child. What does the child get? Everything the parent has, plus whatever the child adds. The **extends** keyword states a bloodline: every Guide object is a Member object, with everything a Member has, plus whatever Guide adds. The test reads exactly that way. Every guide is a member, so Guide extends Member passes. The reverse would fail — not every member is a guide. And the census is pinned. Of the five 2026 members, exactly two — Asha and Esha, the tier-G pair — are constructed as Guide objects, 2 of 5. Bala, Chetan and Divya remain plain Member objects of the old six-field shape.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Superclass (parent class)',
        def: 'The class a new class extends — the parent. Member is the superclass of Guide. It holds the shared, more general shape. Every field and method the children receive lives here first.',
      },
      {
        term: 'Subclass (child class)',
        def: 'The class declared with extends — the child. Guide is the subclass of Member. A guide object carries the six Member fields, plus its own leadCount. Everything a member has, and then some.',
      },
      {
        term: 'extends',
        def: 'The Java keyword that declares the one bloodline. A class extends exactly one parent — that is the single-inheritance bet of ch. 1. The child inherits every non-private member of it.',
      },
      {
        term: 'Inheritance hierarchy',
        def: 'The family tree of classes joined by extends. This chapter grows two of them. Member stands above Guide. The abstract Trip stands above DayTrip and Expedition.',
      },
      {
        term: 'Substitution principle (the is-a rule)',
        def: 'A child object may appear wherever the program expects a parent object. A Guide may be assigned to a Member variable, passed to a Member parameter, stored in a Member array. The reverse direction is refused without a cast.',
      },
      {
        term: 'The inherited-but-untouchable law',
        def: 'The private members of the parent exist inside every child object. But code in the child class cannot reach them by name. The parent’s public doors are the only way in. The boundary is inherited along with everything else.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Now walk what Guide receives for free. All six Member fields come along: name, age, city, tier, fee and km. Every non-private method the club ever wrote on Member comes too. The accessors. The honest toString form. The equals and hashCode craft from lesson 3.2. So a Guide object carries seven fields. Count them like pencil slots in one pencil case. The six parent fields, plus its own int leadCount — the number of treks led. And notice one quiet thing: nothing is copied to build this. There is one Member class on the shelf and one Guide class beside it. Each object simply carries both layers of shape. The addition runs one way only. Inheritance can add, never remove. A Guide cannot shed its km field or unwrite toString. It can only add doors and re-price old ones.',
  },
  {
    kind: 'algorithm',
    title: 'Writing Guide — the first draft',
    lines: [
      { code: 'public class Guide extends Member {', note: 'one line carries the whole bloodline' },
      { code: '  private int leadCount;', note: 'the clipboard column, now a real field' },
      { code: '', note: '' },
      { code: '  public int getLeadCount() {', note: 'the door the clipboard never had' },
      { code: '    return leadCount;', note: 'a guide may report the treks it led' },
      { code: '  }', note: '' },
      { code: '}', note: 'no constructor yet — that gap is the next section’s honest trap' },
    ],
    note: 'The child declares only its DIFFERENCES: the added field and its door. Everything else arrives through extends and is not written again. Six fields, accessors, toString, equals — none of them re-typed. This is the design move inheritance exists for. The general shape lives once, in the parent. The special parts live once, in the child.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Inherited, yet untouchable — the private boundary survives the bloodline',
    text: 'The Java specification says private members are “not inherited” by a subclass, and the wording has confused readers for decades. Here is the honest reading, taken slowly. Every Guide object HAS the six Member fields. They occupy memory inside it. They hold Asha’s age and fee. But code written inside the Guide class cannot mention them by name. Try a line like this.fee = 0 in a Guide method. It does not compile. The boundary the club built in lesson 3.3 is not weakened by extends. It is inherited along with everything else. The child reaches the parent’s private facts only through the parent’s public doors — the accessors, the constructor. Or it goes through the super mechanism this lesson builds. What the child gets for free is the behaviour, not the keys. In five-year-old words: the Guide child gets the parent’s locked box, box and all. But it does not get the key. It must knock on the parent’s public doors, every time.',
  },
  {
    kind: 'para',
    text: 'One old law rides into the hierarchy unchanged: the two-worlds law of ch. 2. A Guide variable still holds a reference, not an object. What is a reference? A slip of paper that says where the object lives. The declaration Guide g creates a variable that can name a Guide object. The words new Guide(...) allocate the seven-field object on the heap and return its reference. And copying the variable copies the slip of paper, never the object. What is new is what the compiler accepts. A Guide reference may be assigned to a Member variable — Member m = new Guide(...). Why is that allowed? Every guide is a member. The compiler enforces the is-a direction at every assignment and every parameter passing. The reverse needs the cast gate of this lesson’s final section. And it needs it for an honest reason: not every member is a guide.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One bloodline, many contracts — the ch. 1 bet pays out',
    text: 'Turn back to chapter 1 for a moment. There the whole book made a bet about Java’s design. ONE bloodline — a class extends exactly one parent. No multiple class inheritance. No diamond of conflicting fields. Plus MANY contracts — the implements clause arriving in lesson 4.2, where one class may sign any number of interfaces. This lesson cashes the first half: Guide extends Member and Member only. The second half — Guide implements Permitted, the canLead contract — is lesson 4.2’s opening move. And the sealed hierarchies of that lesson will enumerate exactly which classes may sign. One shelf note: the Object-Oriented Programming volume on this shelf owns the IDEAS of inheritance and polymorphism. Cross-reference it for the concepts. This chapter owns the Java of them — the keywords, the order rules, the dispatch table. And the Java is where the exams live.',
  },
  {
    kind: 'table',
    caption: 'The 2026 roster with its types made honest. Two members are Guide objects. Three remain plain Member objects. And every object carries the filed 2026 facts.',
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
    text: 'Now notice what has not changed: the fees. Both guides filed at the full guide-year fee 2,400, exactly as the ch. 2 census recorded them. And the roster still totals 10,400 across the five members. So making Asha a Guide object did not re-price anything — yet. Where does the discount live, then? Not in the roster. The discount is a rule of renewal. And rules belong in methods. Hold onto this distinction — the field holds what was filed, the method computes what is owed. It is about to become the single most important line in this chapter. The next two sections trace first how a Guide object is born. Then they trace how one method call on it is answered.',
  },
  {
    kind: 'heading',
    text: 'The chain traced: super goes first',
  },
  {
    kind: 'para',
    text: 'The Guide constructor faces a wall the first draft hid: it cannot assign the parent’s private fields. Try a line like name = name inside the Guide body. It does not compile. Those fields belong to Member, and the boundary keeps the child out. So the child cannot build its parent’s half of the object. It must delegate that entire half to a parent constructor. And Java spells the delegation super. Picture a builder who cannot paint the upstairs rooms. He calls the parent builder to finish the walls first, then paints his own. Now look at the Guide door the club settles on. It takes five facts — name, age, city, fee and km. And it deliberately takes no tier argument. Why? The guide grade is not something a caller claims. It is something the class confers. So the Guide constructor itself inserts the tier letter G as it hands the facts upward.',
  },
  {
    kind: 'algorithm',
    title: 'The Guide constructor — five facts in, the tier conferred, super first',
    lines: [
      { code: 'public Guide(String name, int age, String city,', note: 'five facts in — the tier letter is not among them' },
      { code: '                int fee, int km) {', note: 'the parent’s six facts minus the grade' },
      { code: '  super(name, age, city, \'G\', fee, km);', note: 'super FIRST — the absolute rule' },
      { code: '  this.leadCount = 3;', note: 'the Guide body runs only after the parent half is finished' },
      { code: '}', note: 'the training rule: 3 qualifying leads from the training season' },
    ],
    note: 'A super(...) call, like the this(...) call of lesson 3.1, must be the first statement of the constructor. No exception. The reason is order. The parent fields are set before the child body runs, so no child ever builds on a half-built parent. The Guide body adds exactly one fact, leadCount 3, and adds it only after the six parent fields exist.',
  },
  {
    kind: 'para',
    text: 'Now trace the pinned walk in full, because this is the lesson’s namesake. The call new Guide("Asha", 34, "Pune", 2400, 412) runs the Guide door. Its first statement is super("Asha", 34, "Pune", \'G\', 2400, 412). Look closely: the same five facts, with the tier letter G inserted. That call climbs into Member’s six-argument room — the one room from lesson 3.1. There all six parent fields are assigned: name Asha, age 34, city Pune, tier G, fee 2,400, km 412. Only when that room finishes does the Guide body run. It adds leadCount 3. Can you picture the newborn object? Asha’s Guide object is born finished — seven fields, one breath, parent half first.',
  },
  {
    kind: 'para',
    text: 'Lesson 3.1’s ladder now gains its parent rungs. There, a construction climbed three rungs — static initializers once per class, instance field initializers, the constructor body. And a this(...) call chained to another door of the same class, running the chained constructor first. The super call is the same idea pointed up the bloodline. It chains into the parent’s door. And the parent’s door may chain further. Every class with no declared parent implicitly extends Object, the ancestor of every class. So every construction bottoms out there. Object’s constructor runs first of all. Then Member’s field rungs and its room. Then the Guide body last. The bodies unwind top-down, ancestor first, the actual class last. And that order is not a convention. It is a rule the compiler and the JVM both enforce.',
  },
  {
    kind: 'figure',
    caption: 'The parent rungs. A Guide construction climbs the bloodline first. Object’s constructor goes first — the silent ancestor. Then come Member’s field rungs and the one room. And only then does the Guide body run, adding leadCount 3. The witness panel traces the pinned walk — new Guide("Asha", 34, "Pune", 2400, 412) delegating through super("Asha", 34, "Pune", \'G\', 2400, 412). And the census: 2 of 5 members are Guide objects, each still holding the filed fee 2,400.',
    svg: jav41RungsSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Trace the Guide construction, rung by rung',
    steps: [
      'Take the pinned call first — new Guide("Asha", 34, "Pune", 2400, 412) — and read it as the Guide door: five facts, no tier letter. The class confers the guide grade itself.',
      'So, the first statement is super("Asha", 34, "Pune", \'G\', 2400, 412): the climb into Member’s six-argument room. There the six parent fields are assigned — name Asha, age 34, city Pune, tier G, fee 2,400, km 412. The one room from lesson 3.1 does the parent half of the work.',
      'Now, the Guide body runs last: this.leadCount = 3, the training rule. So the newborn object carries seven fields, and no rung ran out of order: parent first, child last, nothing half-built.',
      'Check the same walk on Esha: new Guide("Esha", 31, "Delhi", 2400, 301) delegates to super("Esha", 31, "Delhi", \'G\', 2400, 301), then adds leadCount 3 — the same door, the same order, her own facts.',
      'Hence the census: exactly 2 of the 5 roster members are Guide objects — Asha and Esha — and both hold the filed fee 2,400 in the fee field. The guide discount has not touched that field. The discount is not a mutation of the record. It is an override of the price — and that is the next section’s business.',
    ],
    answer: 'Asha is born through super("Asha", 34, "Pune", \'G\', 2400, 412) with leadCount 3. Esha likewise through super("Esha", 31, "Delhi", \'G\', 2400, 301). Two Guide objects of five members, each seven fields — parent fields set first, child body last.',
  },
  {
    kind: 'table',
    caption: 'The four rungs of one Guide construction. Whose rung is it, what runs on it, and the Asha witness.',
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
    text: 'One question is deliberately still open, and it is the trap that has caught every Java programmer at least once. What happens when a Guide constructor writes no super call at all? The compiler does not refuse the omission. It quietly inserts a call of its own. And which door that silent call picks decides whether the program is honest or quietly wrong. The answer, priced on the club’s own census, opens the next section. The section after it asks the question the chain exists to answer. When the roster finally calls annualFee() on a variable declared Member, whose version runs? Can you guess before you read on?',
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
    text: 'Write a Guide constructor with no super call, and the compiler writes one for you. An invisible super() becomes the first statement, invoking the parent’s no-argument constructor. The gift is exactly as conditional as the free constructor of lesson 3.1. And the club’s own census prices both outcomes. Outcome one: the parent HAS a no-argument door. Member does — the blank census form. So the code compiles, and the silent call runs it. The newborn is filled in like a form with pencil defaults. A first draft of Guide that forgot its super(...) line was born the same way, every single time. Its fields: a guide named "Newcomer", age 18, city "Pune", tier T, fee 0, km 0. And leadCount 3 was the only fact the Guide body could still add. The child body cannot repair the damage afterwards. The six parent fields are private, and the boundary keeps the child out.',
  },
  {
    kind: 'para',
    text: 'Outcome two is the compile failure. A parent with no no-argument door leaves the implicit super() with nothing to call. And when does the free no-arg vanish? The moment the parent declares any constructor of its own, exactly as ch. 3 taught. Then the compiler reports that the parent constructor cannot be applied to the given types. Both outcomes teach the same craft answer, the one the club settled on: never rely on the free super(). Name the parent door explicitly — super(name, age, city, \'G\', fee, km). Then the reader sees the climb, and the compiler checks the match. The free call is a door, not a default. It is honest only when the blank form is genuinely what a newborn child should receive.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The silent blank form — the free super() picks a door you never chose',
    text: 'The trap in one line: a Guide constructor with no super(...) does not build the guide whose facts you passed in. It builds whatever the parent’s blank form builds. In the club’s census that is "Newcomer", 18, "Pune", tier T, fee 0, km 0. The child body then adds its own facts on top — leadCount 3. And the program quietly contains a guide named Newcomer with a zero fee. Nothing throws. The wrongness surfaces later, at the first ledger print, as a mystery member nobody enrolled. The rule the club writes on the wall of the hut: every child constructor names its parent door, every time. The explicit super(...) is documentation the compiler checks. In five-year-old words: forget to name the parent door, and Java quietly picks the plain blank door for you. Your new guide comes out named Newcomer with zero rupees — and nothing warns you.',
  },
  {
    kind: 'para',
    text: 'The birth-line genre turns the chain into a standing program. Give the Member room a final line that prints "member: " plus the name. Give the Guide body the same shape, printing "guide: " plus the name. Now construct Asha as a Guide. The console answers in two lines — "member: Asha" first, then "guide: Asha". And that order is the whole chain compressed: the parent’s body runs to completion before the child’s body begins. Reverse the two lines in your prediction, and you have reversed the chain itself. The exams ask exactly this, with three and four rungs and an Object-level line at the top. Reciting the rungs aloud is the whole technique.',
  },
  {
    kind: 'table',
    caption: 'The two-line birth program — each console line, and the rung that printed it.',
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
    text: 'The OCA register’s favourite inheritance drill hands you a parent with a printing constructor, a child with another, and asks for the console order. Recite the chain before you answer. The implicit or explicit super(...) runs FIRST. The parent body finishes. Then the child body. If the parent itself extends something, keep climbing: Object first, then each ancestor’s body in turn, the actual class last. A close cousin asks what the compiler inserts when you write no super call at all. The honest answer names the parent’s no-argument door — not “nothing”. The AP CS A inheritance units ask the same census with fewer rungs. The order never changes. Only the number of printing bodies changes.',
  },
  {
    kind: 'heading',
    text: 'Overriding and dispatch: the guide discount',
  },
  {
    kind: 'para',
    text: 'Now the committee prices the guide grade: guides renew at a 20 percent discount. Member already owns a renewal-price method — public int annualFee(). It returns the filed fee: 2,400 for a guide year. The Guide class re-prices that method for its own objects. And the move has a name: **overriding**. What is an override? It declares a method with the SAME signature as the parent’s — same name, same parameter list. And wherever the actual object belongs to the child, the child’s version replaces the parent’s. The Guide override needs the parent’s price first. So it asks through the parent door — super.annualFee() — and then applies the discount: $2,400 \\times 0.8 = 1,920$.',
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
    note: 'The arithmetic is honest in whole rupees. 2,400 times 80 is 192,000, and dividing by 100 gives exactly 1,920 — the 20 percent discount, $2,400 \\times 0.8 = 1,920$, with no fractions to round. Both guides take it: Asha and Esha each renew at 1,920.',
  },
  {
    kind: 'equation',
    latex: '2400 \\times 0.8 = 1920',
    note: 'The guide discount pinned: both tier-G members renew at 1,920. That is down 480 each from the filed 2,400. And the fee field still holds 2,400 — an override computes a price, it does not mutate a record.',
  },
  {
    kind: 'para',
    text: 'Why super.annualFee() and not a bare annualFee()? Try the bare call in your head. Inside the Guide override, a bare annualFee() names the override itself. The call would recurse into itself — stack overflow, program dead. What is super, then? It is not a reference to an object — you cannot assign it to anything. It is an instruction: run the parent’s version of this method, on this same object. And why not read the fee field directly, fee * 80 / 100? Because fee is private in Member — the boundary survives the bloodline. So the override fetches the filed price through the parent’s public door. Both cautions are one law seen twice: the child reaches the parent’s facts through the parent’s doors, never over the wall.',
  },
  {
    kind: 'para',
    text: 'Overriding and overloading are the two signature moves, and the registers drill the recognition hourly. The SAME signature in a child class — same name, same parameter types, in order — is an **override**: the parent contract re-priced. One behaviour replaces another wherever the actual object is a child. A DIFFERENT signature — any difference in the parameter list — is an **overload**: a new door in the census, not a replacement. The old door keeps working beside it. Lesson 3.1’s three-constructor Member was all overloads — three doors under one roof, chosen by argument list. And the return type decides neither. It is not part of the signature. Changing it alone makes neither override nor overload. It makes a compile error.',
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
    text: 'Tag the override with @Override and the compiler verifies, on every build, that a parent version with that exact signature exists. Misspell annualFee as annualfee. Then the annotation converts what would have been a silent new method — a bug that ships — into a compile-time error at the line. Here is the classic trap it defuses: writing public boolean equals(Guide other) inside Guide. That is a different signature, hence not an override of Object’s equals at all — just a new door nobody reaches through the Object-typed call. With @Override above it, the compile fails on the spot. The house rule is one line: every override carries the annotation, and the OCA register reads it exactly that way. In five-year-old words: @Override is a friendly checker who reads your work at every build. Spell the name wrong, and the checker stops you at compile time — before the bug can hide.',
  },
  {
    kind: 'para',
    text: 'Now the verdict this chapter is named for. Put a Guide object behind a Member variable — Member m = new Guide("Asha", 34, "Pune", 2400, 412) — and call the price: m.annualFee(). Picture the club desk for a second. The renewal slip sits in a Member folder. But the person standing there is Asha, a guide. Who answers? The person, not the folder. The declared type of m is Member. The actual object on the heap is a Guide. So which version runs? The verdict is pinned: the GUIDE override runs — 1,920, not 2,400. A method call on an object is priced on the actual object at run time. The mechanism is **dynamic dispatch**: the call consults the actual type’s method table, and Guide’s table points annualFee() at the Guide override. This is **polymorphism** — many shapes behind one variable. And it is the substitution principle paying out. One line of code, m.annualFee(), honest for every member of the roster, whatever the actual class behind the variable.',
  },
  {
    kind: 'figure',
    caption: 'The dispatch arrow. The Member variable m holds a reference to a Guide object — the actual type. The call m.annualFee() consults Guide’s method table, where annualFee() points at the Guide override returning 1,920. The parent plate, Member.annualFee() returning 2,400, is greyed: inherited, reachable through super, but never the one that runs on a Guide. The table strip shows Guide’s full dispatch table: its re-pointed annualFee(), its own getLeadCount(), the entries still pointing up into Member. And the equals entry that calls super first.',
    svg: jav41DispatchSvg(),
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Override',
        def: 'A same-signature re-declaration of a method in a subclass. Guide.annualFee() replaces Member.annualFee() for every Guide object. The parent version survives, reachable only through super.',
      },
      {
        term: 'Overload',
        def: 'A same-name method with a DIFFERENT parameter list — a new door in the census. The ch. 3 constructor doors were overloads of one another. Nothing is replaced, and the compiler picks by argument list.',
      },
      {
        term: 'Dynamic dispatch (late binding)',
        def: 'The run-time rule that picks the method version by the ACTUAL type of the object, not by the declared type of the variable. The call m.annualFee() on a Guide behind a Member variable runs the Guide override.',
      },
      {
        term: 'Polymorphism',
        def: 'Many shapes behind one declared type. A Member variable may name a plain Member or any Guide — and each call is answered by the actual object’s version. One loop, many behaviours.',
      },
      {
        term: 'Method table',
        def: 'The per-class lookup table of signatures and the code that runs. It is built when the class loads. An override re-points an entry; inherited entries keep pointing into the parent.',
      },
      {
        term: 'Declared type vs actual type',
        def: 'The declared type of the variable against the actual type of the object it names. The compiler checks every call against the declared type. Dispatch prices the call on the actual type.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Picture the machinery the verdict runs on. Every class carries a method table — one entry per signature — built when the class loads. Member’s table points annualFee() at Member’s code. Guide’s table inherits a copy of that table and re-points annualFee() at the Guide override. Meanwhile getFee() and toString() still point up into Member. A call written against the declared type — m.annualFee() — compiles because Member has that door. At run time it consults the actual type’s table. Exactly one arrow escapes the rule. super.annualFee() consults the PARENT’s table — which is how the override reaches the filed 2,400 to discount it in the first place. And the table is why adding a new subclass never recompiles the loop that calls it. The new class simply brings its own table.',
  },
  {
    kind: 'para',
    text: 'The verdict earns its keep the moment the roster mixes. Build one array of Member and let it hold the whole club — two Guide constructions and three plain Member constructions. Then price the renewals in a single loop. Each pass takes a Member variable m naming one roster object. And each call m.annualFee() is answered by the actual object: 1,920 for Asha’s Guide, 1,800 for Bala, 2,000 for Chetan, 1,800 for Divya, 1,920 for Esha’s Guide. One loop. No instanceof. No branch on the tier letter. Dispatch does the sorting. The tier-G letter that once sat in a clipboard column has become a type — and the type now does the work.',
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
    note: 'The array is declared Member, so the compiler checks every call against Member. getName() and annualFee() both exist there, so the loop compiles. At run time each call consults the actual object’s table — the guides answer through the override, and the ordinary members through the parent door.',
  },
  {
    kind: 'table',
    caption: 'The renewal loop’s five lines — each one priced on the actual object at run time.',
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
      'Take the roster as constructed. Two Guide objects: Asha behind new Guide("Asha", 34, "Pune", 2400, 412), and Esha behind new Guide("Esha", 31, "Delhi", 2400, 301). Plus three plain Member objects — Bala, Chetan and Divya.',
      'So, predict each line before running anything. The loop’s m is declared Member, but dispatch prices the call on the actual object. The guides answer through the override at $2,400 \\times 0.8 = 1,920$ apiece. The three ordinary members answer through the parent door with their filed fees.',
      'Now, write the five lines in array order: Asha 1920, Bala 1800, Chetan 2000, Divya 1800, Esha 1920. One line per object. No sorting, no tier branch — dispatch does all the work.',
      'Check the census: the renewal total is 1,920 + 1,800 + 2,000 + 1,800 + 1,920 = 9,440 — against 10,400 at full price. So the guides’ combined saving is 480 + 480 = 960, the 20 percent discount priced twice.',
      'Hence the pinned field note: both Guide objects still hold fee 2,400 in the fee field — the override computes a price, it does not rewrite the record. A call to getFee() on a guide reports 2,400. A call to annualFee() on the same object reports 1,920. Both answers are honest, because they answer different questions.',
    ],
    answer: 'The console prints Asha 1920, Bala 1800, Chetan 2000, Divya 1800, Esha 1920. The renewal census is 9,440 — 960 below the 10,400 full-price ledger. And the fee field inside every Guide object still reads 2,400.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The dispatch questions — how the registers ask them',
    text: 'OCA and OCP hand you a mixed array or a re-typed variable and ask which version runs. The answer is always the actual object’s — with three exceptions the exams love. Private methods, static methods and final methods bind statically. The declared type picks, and no dispatch happens at all. The second favourite asks what compiles. The compiler checks the call against the DECLARED type. So m.getLeadCount() on a Member variable does not compile, even when m names a Guide — Member has no such door. The cast gate of the next section exists for exactly that case. The AP CS A inheritance units ask the same verdict in plainer clothes. The method that runs is the one on the actual object. The variable’s type decides only what may be written in the source.',
  },
  {
    kind: 'para',
    text: 'The dispatch verdict has one loose thread. Everything so far re-priced a parent method that had an honest body — a filed fee to return. But the committee’s next form, the trip ledger, has no honest parent body at all. Why? A trip’s cost is two different stories, depending on the kind of trip. And a parent class that picked either story would be lying for half its children. Java has a form for exactly that — a method declared with a shape and no body. And the abstract walk closes the thread.',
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
    text: 'The abstract walk: a shape without a body',
  },
  {
    kind: 'para',
    text: 'The committee’s next form is the trip ledger. Every trip the club runs has a trail and a seat count. But its price is two different stories. A day trip is the trail fee per seat. An expedition carries a fixed base on top — for the permits, the base camp and the cook team. The novice drafts one class Trip with a kind flag and an if inside a single cost() method. And the flag form is exactly the hack this chapter refuses. Every new kind of trip would edit the same method forever. And every reader would re-verify all the branches. The object answer is to make Trip the SHAPE — trail, seats, a label — and declare the price as **abstract**. What is abstract here? A method with a declaration and no body — a semicolon where the braces belong. The children own the arithmetic. The parent owns the promise that every child has arithmetic.',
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
    note: 'Trail is the record of lesson 3.3 — Trail("Kalsubai", 1646, 500) — so trail.fee() reads the standard fee the record carries. The children reach the fields directly because the fields are protected. Each child fills cost() with its own arithmetic. And the @Override annotation verifies, on every build, that the parent really declared that door.',
  },
  {
    kind: 'para',
    text: 'Four facts pin the abstract walk. First, a class with an abstract method must itself be declared abstract. The keyword on the class is the price of the hollow one. Second, abstract classes cannot be instantiated. new Trip(...) is a compile-time refusal — a Trip object would own a cost() with no body to run. Third, a variable of the abstract type is perfectly legal — Trip t = new DayTrip(...). The variable may name any concrete child, and the substitution principle cashes again one level up. Fourth, every concrete child must fill every abstract method. DayTrip and Expedition each implement cost(), so both are concrete and constructible. An abstract method is a promise. Only the children can sign it. And every child that wants to be constructible must.',
  },
  {
    kind: 'figure',
    caption: 'The abstract shape. The Trip plate carries the shared state (protected trail and seats) and one concrete method (label). Plus the hollow cost() — abstract int cost(), drawn with a dashed outline. Shape without body — and every concrete child must fill it. The refusal box prices the rule: new Trip(...) does not compile. The two children fill the shape differently. DayTrip computes Kalsubai 500 × 12 = 6,000. Expedition computes Harishchandragad 450 × 10 + 2,500 = 7,000. And a Trip variable may name either.',
    svg: jav41AbstractSvg(),
  },
  {
    kind: 'para',
    text: 'Now price the pinned witnesses. Read the two trips like two shopping lists. The day trip to Kalsubai: the trail fee is 500 and the van holds 12 seats, so the cost is $500 \\times 12 = 6{,}000$. The expedition to Harishchandragad: fee 450 across 10 seats, plus the pinned 2,500 base — permits, base camp, the cook team. So the cost is $450 \\times 10 + 2{,}500 = 7{,}000$. And the ledger loop is the dispatch verdict one level up. Hold the trips in a Trip array and call cost() on each. The declared type is the abstract shape. The actual objects fill it. The answers come back 6,000 then 7,000, with no flag anywhere. The parent declares WHAT every trip must answer. Only the children know HOW.',
  },
  {
    kind: 'derivation',
    title: 'The cost census priced',
    statement: 'The abstract Trip declares the shape. Each concrete child fills it with its own arithmetic. Price the two pinned witnesses from the trail fee and the seat count alone.',
    steps: [
      {
        label: 'DayTrip — the seat product',
        formula: '500 \\times 12 = 6000',
        explanation: 'The day trip prices the Kalsubai trail at its standard fee 500 for each of the 12 seats. The product is the entire cost. Nothing added.',
      },
      {
        label: 'Expedition — the seat product first',
        formula: '450 \\times 10 = 4500',
        explanation: 'The expedition starts the same way the day trip does. The Harishchandragad fee 450 across 10 seats.',
      },
      {
        label: 'Expedition — the base on top',
        formula: '4500 + 2500 = 7000',
        explanation: 'Then the fixed 2,500 base rides on top — the permits, the base camp, the cook team. The day trip never carries that cost.',
      },
    ],
    result: 'The DayTrip to Kalsubai costs 6,000 and the Expedition to Harishchandragad costs 7,000. One abstract declaration, two honest fillings — priced from facts the record already held.',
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
    note: 'The calls compile because Trip declares cost(). The compiler checks against the declared type, even an abstract one. And they run because the actual objects fill it. Add a third kind of trip next season, and these four lines do not change. That extensibility is the entire point of the abstract shape.',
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
    text: 'Why is Trip an abstract class and not an interface? Because Trip carries STATE — the trail and the seats — plus a concrete method that works on them, and its children extend one bloodline. An interface, lesson 4.2’s subject, carries no state at all. It is a pure contract — canLead, refundPercent — that any class may sign while keeping its own parent. And since Java 8 it may carry default method bodies that implementors inherit. The tools split the work honestly. The abstract class, when the children share fields and partial machinery. The interface, when unrelated classes share only a promise. The club will use both — Guide extends Member implements Permitted. One bloodline, many contracts. The full census is 4.2’s opening argument.',
  },
  {
    kind: 'heading',
    text: 'The craft close: the cast gate, the equals chain, the protected hook',
  },
  {
    kind: 'para',
    text: 'Dispatch hides the child doors behind the parent variable. And sometimes the club genuinely needs one back. The lead briefing calls getLeadCount() — a door Member does not have. On a Member variable m, that call does not compile, whatever m actually names. So what is the honest recovery? A two-step gate: test, then cast. The test is the **instanceof** operator. m instanceof Guide reads true exactly when the actual object is a Guide. For Bala, Chetan and Divya it reads false — quietly, without throwing anything, even on a null reference. Only inside the passing branch does the club write the downcast Guide g = (Guide) m. The run-time check prices the cast against the actual object, so the cast succeeds exactly where the test passed. And since Java 16 the two steps collapse into one honest line — if (m instanceof Guide g) — the check and the cast together.',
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
    note: 'The gate is the honest form of a cast. The test costs one read of the actual type. And the cast that follows can no longer fail. The pattern form since Java 16 — if (m instanceof Guide g) — makes the safety structural. The variable g exists only where the test has already passed.',
  },
  {
    kind: 'para',
    text: 'Now price the gate’s refusal. Cast without testing: Guide g = (Guide) bala; where bala names Bala’s plain Member object. The program still compiles. Why? The cast is within the bloodline, so the compiler allows a promise that could have been true. At run time the promise is checked against the actual object. Bala is not a Guide. And the JVM throws ClassCastException — uncaught, the program stops at that line. The exception is not the gate failing. It is the gate skipped. And the compiler still guards the far side. A cast between unrelated classes — (String) on a Member reference — is refused at compile time, because no object could ever satisfy it. Casts live only inside a bloodline. And inside a bloodline they are promises the run time checks.',
  },
  {
    kind: 'para',
    text: 'The equals craft of lesson 3.2 extends down the hierarchy with one new line. Guide.equals calls super.equals FIRST — the six parent fields compared by Member’s own recipe. Only then does it add the child field, leadCount. The order is the whole design. An object that fails as a Member never reaches the Guide-specific line. So the comparison is honest in stages — parent half before child half. The hashCode companion rides the same chain — 31 * super.hashCode() + leadCount. So two equal guides keep equal codes, whatever the parent’s code happens to be. Equal objects, equal codes — the inseparability verdict of 3.2 carried down the bloodline. And this is the @Override annotation earning its keep twice. On equals, where the exact-class rule keeps the contract symmetric. On hashCode, where the chain keeps it inseparable.',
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
    note: 'A Guide and a plain Member with six identical parent facts are NOT equal. The exact-class rule refuses the pair before any field is read, in both directions. Two Guide objects with identical facts — including leadCount 3 — are equal. And their hash codes agree, because both ride the same chain.',
  },
  {
    kind: 'para',
    text: 'The Trip children read trail.fee() and seats directly, and that is the third access level earning its keep. Lesson 3.3’s four-level census ran private, package-private, protected, public. Now the hierarchy finally gives **protected** its reason. What does protected mean? A protected member is visible to the subclass AND to the package — wider than private, narrower than public. Trip uses it precisely for inheritance’s sake. The fields are real state every child needs. Private would force a getter into every cost(). Public would let any stranger read them. But the caution travels with the grant. Every protected member is a promise to every future subclass that it will stay. So the honest designer exposes as few as possible. The club exposes two fields, and not one more. And a protected METHOD — a hook for the children — is priced the same way: a promise, made sparingly.',
  },
  {
    kind: 'para',
    text: 'The bloodline can also be closed. The **final** modifier on a class forbids extends — no subclass, ever. And the club uses it exactly where re-pricing would be corruption. The day-trip formula must never be re-derived by some junior class, so DayTrip is final while Trip stays abstract. The pairing is the honest shape of a hierarchy. Abstract FORCES extension where extension is the design. Final FORBIDS it where certainty is. The platform makes the same call. String is final, so a String reference names a String and nothing but a String. And lesson 3.3’s records are implicitly final — no class may extend the Trail record. A final method is the narrower form: one door frozen, the class still open. Design the hierarchy with intent at both ends. Force the promises. Seal the certainties.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The chain law’s deepest reason: constructors never call overridables',
    text: 'Why must the parent finish before the child body runs? Run the failure and watch it break. A parent constructor that calls an overridable method dispatches on the actual object — a Guide. So the GUIDE’s version runs while the Guide body has not run yet. leadCount still holds its default 0, and the override reads a half-built object. The rule that prevents this is the chain law itself. The parent body runs before the child body. So no parent constructor may invoke a method a child could override, directly or indirectly. The craft literature states the whole design flat: design and document a class for inheritance, or prohibit inheritance with final. The undocumented middle road — an overridable called from a constructor — is where programs go to die. In five-year-old words: the parent builds first, so the child never plays with half-built toys. A parent constructor must never call a method the child may replace — the child’s part is simply not ready yet.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The standing exam register for the chain',
    text: 'Four drills carry this lesson’s exam weight. The constructor-order predict-the-output: recite the chain — super first, each ancestor’s body in turn, the actual class last. The override-vs-overload recognition: compare signatures and nothing else. Same signature is an override. A different parameter list is an overload. A changed return type alone is a compile error. The abstract refusal: new Trip(...) does not compile. Abstract classes declare, children construct. And Trip t = new DayTrip(...) is legal precisely because the variable is not the object. The cast gate: instanceof reads false quietly, the unchecked downcast throws ClassCastException, and unrelated casts fail at compile time. The OCA and OCP registers price these four with mixed arrays and printing constructors. The AP CS A inheritance units ride exactly the same rails.',
  },
  {
    kind: 'para',
    text: 'The chapter’s arc is now open. This lesson grew the roster its first subtype. It traced the constructor chain to its Object rungs. It priced the override and its dispatch verdict. It gave the trip ledger its abstract shape. And it closed the craft with the cast gate, the super.equals chain, the protected hook and the final seal. Lesson 4.2 signs the contracts — the interfaces Permitted and Refundable, default methods, the diamond of defaults and the sealed census. Lesson 4.3 parameterises the collections, where an ArrayList of Trail and an ArrayList of Member will meet the erasure verdict. The ideas are the Object-Oriented Programming volume’s. The Java of them — the keywords, the orders, the tables — is this book’s. And it all began with one extends clause in Pune.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The desk runs new Guide("Asha", 34, "Pune", 2400, 412). In what order do the pieces of Asha’s Guide object come to exist?',
        options: [
          'The Guide body runs first — leadCount = 3 — and only then does super("Asha", 34, "Pune", \'G\', 2400, 412) fill in the six parent fields.',
          'super("Asha", 34, "Pune", \'G\', 2400, 412) runs FIRST. The six parent fields are assigned in Member’s one room, and only after that room finishes does the Guide body add leadCount 3.',
          'The compiler’s free super() runs instead — Member’s blank form. The object is born "Newcomer", 18, "Pune", tier T, fee 0, km 0, and leadCount 3 is added afterwards.',
          'All seven fields take their language defaults, and the parent assignments overwrite them only after the Guide body has finished running.',
          'Object’s constructor runs LAST, closing the construction after both the Member body and the Guide body are complete.',
        ],
        answer: 1,
        explain: 'Option 1 is the chain law: an explicit super(...) must be the first statement of the child constructor. So the parent half of the object is complete before the child body runs a single line. The six fields are assigned in Member’s room, then leadCount 3 by the training rule. Option 0 reverses the order. The Guide body cannot run first, because its very first statement is the climb. Option 2 describes the silent call the compiler inserts only when NO super is written at all. The pinned call writes one, so the blank form never runs. Option 3 half-describes rung 1 — the language defaults do come first. But the parent assignments are not deferred until after the child body; the room runs before the Guide body, never after it. Option 4 places the ancestor last. Object’s constructor is the FIRST body to run, because every chain bottoms out there before any Member or Guide code.',
      },
      {
        q: 'The desk stores Member m = new Guide("Asha", 34, "Pune", 2400, 412) and prints m.annualFee(). What appears, and why?',
        options: [
          '1,920 — dynamic dispatch prices the call on the ACTUAL object. That object is a Guide, so the Guide override runs, even though the variable is declared Member.',
          '2,400 — the declared type wins: a Member variable can only ever run Member’s version of the method.',
          'A compile-time error — a Member variable cannot call a method on a Guide object.',
          '2,400 followed by 1,920 — the parent version runs first, then the child version, one line each.',
          '9,440 — the single call prices the whole roster’s renewals through the one variable.',
        ],
        answer: 0,
        explain: 'Option 0 is the dispatch verdict. The compiler checks that Member has an annualFee() door — it does. And at run time the call consults the actual type’s method table, where Guide’s entry points at the override returning 1,920. Option 1 states the law backwards. The declared type decides what COMPILES — never which version runs. Option 2 invents a failure. The call compiles precisely because the door exists on Member; the actual object being a Guide makes the call more capable, not illegal. Option 3 invents a both-versions run. An override re-points the entry in the child’s table; the parent version runs only when the child asks for it by name through super. Option 4 confuses one call with the roster loop. 9,440 is the five-call renewal census, not the answer of a single call on one actual object.',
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
        explain: 'Option 3 applies the signature law: a signature is the name plus the parameter types, in order. annualFee() and annualFee(int) differ in the parameter list, so the second is an overload. It is a new door chosen by argument list, exactly like the ch. 3 constructor doors. The no-argument version keeps working beside it. Option 0 ignores the parameter list. The name alone decides nothing. Option 1 invents a rule. Same-named methods with different signatures are the ordinary mechanism of overloading, and the ch. 3 census is built entirely of them. Option 2 confuses overload with override. Only the SAME signature replaces anything — and even a replaced method still exists behind super; nothing stops existing. Option 4 invents a hiding mechanism. Shadowing is not what happens to methods here, and the cast gate recovers doors the declared type lacks — never versions a signature hid.',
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
        explain: 'Option 4 is the refusal: a class with an abstract method must itself be abstract, and an abstract class cannot be instantiated. new Trip(...) is a compile-time error whatever arguments follow. But Trip t = new DayTrip(...) is legal — only the variable, not the object, is the abstract shape. Option 0 invents a default body. Abstract means there IS no body — not a zero body — and no language default can stand in for a promise the children must sign. Option 1 invents an automatic child. No rule picks DayTrip for you; the construction must name the concrete class. Option 2 confuses the two refusals. ClassCastException is the run-time refusal of a bad downcast; this program never runs at all. Option 3 splits the refusal into stages. There is no object to construct and no call to make — the compile stops before either could happen.',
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
        explain: 'Option 4 prices the gate. The compiler allows the promise because Member and Guide share a bloodline — some object that variable could name really is a Guide. And at run time the check runs against the actual object. Bala is not a Guide, so ClassCastException refuses the broken promise at that line. Option 0 believes a cast converts objects. Casts never convert — they only re-describe a reference, and a leadCount field cannot be invented for an object that lacks one. Option 1 overstates the compiler. It refuses casts only between unrelated classes, like a String cast on a Member. Within the bloodline the promise is checkable, so it is allowed to compile. Option 2 invents a quiet null. Java never substitutes null for a failed cast — it throws, loudly, at the exact line. Option 3 imagines construction. Casting re-describes an existing object and never runs a constructor; an object is what it was born as.',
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
            q: 'Trace new Guide("Esha", 31, "Delhi", 2400, 301) rung by rung. Predict all seven fields of the newborn Guide object. Then state separately what the fee field holds and what annualFee() returns on her.',
            solution: [
              'Take the Guide door as declared: five facts — Esha, 31, Delhi, 2,400, 301 — and no tier argument. The Guide class confers the guide grade itself.',
              'So, the first statement is super("Esha", 31, "Delhi", \'G\', 2400, 301): the climb into Member’s six-argument room. There all six parent fields are assigned — name Esha, age 31, city Delhi, tier G, fee 2,400, km 301.',
              'Now, the Guide body runs last and adds leadCount 3, the training rule. So the newborn carries seven fields — the parent half complete before the child half begins.',
              'Check the two questions apart. The fee field holds the filed 2,400 — construction never re-prices a fact. And annualFee() on her runs the Guide override: $2,400 \\times 0.8 = 1,920$.',
              'Hence the census holds: Esha is the second of exactly 2 Guide objects among the 5 members, and her renewal line reads Esha 1920.',
            ],
            answer: 'Esha is born 31 · Delhi · G · fee 2,400 · km 301 with leadCount 3; the fee field holds 2,400 and annualFee() returns 1,920 — the same discount as Asha’s.',
          },
          {
            q: 'A first draft of the Guide constructor accidentally omits the super(...) line. (a) Which constructor does the compiler’s free super() call, and why? (b) Predict every field of the Guide object it builds. (c) Why can the Guide body not repair the parent fields afterwards?',
            solution: [
              'Take the omission as written. No super(...) appears, so the compiler inserts super() — the parent’s no-argument door — as the first statement of the constructor.',
              'So, (a) the silent call runs Member(), the blank census form of the ch. 3 census, because the free super() invokes exactly the no-arg parent constructor and Member still declares one.',
              'Now, (b) the blank form chains through the newcomer door with the placeholder facts. So every Guide is born "Newcomer", age 18, city "Pune", tier T, fee 0, km 0. The Guide body afterwards adds its one fact, leadCount 3.',
              'Check the arithmetic of the wrongness: annualFee() on such an object would run the override, super.annualFee() * 80 / 100. And with the fee at 0, the guide is priced at 0.',
              'Hence (c) the repair is impossible from the child body. The six parent fields are private to Member, and the boundary keeps Guide out. The only honest fix is naming the parent door explicitly, super(name, age, city, \'G\', fee, km).',
            ],
            answer: '(a) super() runs Member(), the blank form. (b) "Newcomer" · 18 · "Pune" · tier T · fee 0 · km 0 · leadCount 3. (c) The parent fields are private — the child cannot write them; the fix is the explicit super(...) call.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The roster loop prints m.annualFee() for the five members — two Guides (Asha, Esha) and three plain Members (Bala, Chetan, Divya). Predict the five console lines, the renewal total, and the combined saving against full price. Then state what the fee field holds in each Guide object after the loop has run.',
            solution: [
              'Take the loop one pass at a time. Each m is declared Member. And each call is priced on the actual object — the guides through the override, the ordinary members through the parent door.',
              'So, the five lines in array order: Asha 1920, Bala 1800, Chetan 2000, Divya 1800, Esha 1920. That is $2,400 \\times 0.8 = 1,920$ for each guide, the filed fees for the other three.',
              'Now, total the census: 1,920 + 1,800 + 2,000 + 1,800 + 1,920 = 9,440 — against the 10,400 full-price ledger the club has carried since ch. 2.',
              'Check the saving: the two guides at full price would pay 2,400 + 2,400 = 4,800, and they paid 1,920 + 1,920 = 3,840. So the combined saving is 480 + 480 = 960 — the 20 percent discount priced twice.',
              'Hence the field note: after the loop, the fee field in each Guide object still holds 2,400. The override computed a price five times and mutated nothing; getFee() on either guide would still report 2,400.',
            ],
            answer: 'Asha 1920, Bala 1800, Chetan 2000, Divya 1800, Esha 1920; the total is 9,440, the combined saving 960, and each Guide’s fee field still holds 2,400.',
          },
          {
            q: 'Four declarations are proposed for the Guide class. Classify each — override, overload, compile error, or silent new method. And state how @Override changes the last one: (a) public int annualFee(); (b) public int annualFee(int months); (c) public double annualFee(); (d) public int annualfee().',
            solution: [
              'Take the signature law first: a method’s signature is its name plus its parameter types, in order. The return type is no part of it.',
              'So, (a) is the SAME signature as Member’s annualFee() — an override, the contract re-priced. It is the only declaration of the four that replaces the parent plate in Guide’s dispatch table.',
              'Now, (b) differs in the parameter list — the pro-rata door — so it is an overload, a new door chosen by argument list. The no-argument version is untouched, and the two coexist like the ch. 3 constructor doors.',
              'Check (c): the same name, the same empty parameter list, only the return type changed. That is neither override nor overload. The compiler rejects it as a clash, because the return type cannot distinguish two doors.',
              'Hence (d): annualfee with the lower-case f is a DIFFERENT NAME — a brand-new method that would silently ship as a bug. But tagged @Override it becomes a compile error on the spot, the annotation doing exactly its one job.',
            ],
            answer: '(a) An override — the same signature. (b) An overload — a new door. (c) A compile error — same signature, different return type. (d) A silent new method by name difference; with @Override it fails the compile instead.',
            figures: [
              {
                caption: 'The signature bench. On the left, the SAME signature: Guide.annualFee() over Member.annualFee(), the contract re-priced 2,400 → 1,920. On the right, DIFFERENT signatures: the ch. 3 constructor doors of Member — three doors under one roof, a new door, never a replacement.',
                svg: jav41BenchSvg(),
              },
            ],
          },
          {
            q: 'The committee walks the roster to brief the guides: only a Guide object has the lead door. (a) Which members pass m instanceof Guide, and how many? (b) Write the gate and say exactly what runs inside each branch. (c) Price the rogue line Guide g = (Guide) bala; run without the check.',
            solution: [
              'Take the roster’s actual types: Asha and Esha are Guide objects — 2 of 5 — while Bala, Chetan and Divya are plain Member objects. So the instanceof test reads true exactly twice and false three times, quietly, without throwing anything.',
              'So, (a) the passers are Asha and Esha. The gate is if (m instanceof Guide) { Guide g = (Guide) m; … } — the test first. The cast goes only inside the passing branch, where the run-time check is guaranteed to succeed.',
              'Now, (b) inside the true branch the lead door opens: g.getLeadCount() returns 3 for both guides — the training rule. And inside the else branch the ordinary members print their line with no cast attempted at all.',
              'Check the modern form: since Java 16 the check and the cast collapse into one line — if (m instanceof Guide g). The same gate with less ceremony: the variable exists only where the test has passed.',
              'Hence (c) the rogue cast: it compiles, because Member and Guide share a bloodline and the promise is checkable. But at run time the check prices the cast against Bala’s actual object, which is not a Guide. The JVM throws ClassCastException right there — the gate skipped is the gate failed.',
            ],
            answer: '(a) Asha and Esha — 2 of 5. (b) The instanceof gate with the downcast inside the true branch — leadCount 3 for both; the else branch handles the other three. (c) It compiles and throws ClassCastException at run time — the cast is checked against the actual object.',
            figures: [
              {
                caption: 'The downcast gate. The test m instanceof Guide reads true for the two Guide objects — Asha and Esha, leadCount 3. And it reads false, quietly, for Bala, Chetan and Divya. The unchecked downcast of Bala compiles within the bloodline but is refused at run time with ClassCastException.',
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
            q: 'Predict the output, line by line. Member’s six-argument room ends with System.out.println("member: " + name). The Guide constructor body ends with System.out.println("guide: " + name). main constructs Bala as a plain Member, then Asha as a Guide. Then it runs Member m = the Asha guide reference and prints m.annualFee().',
            solution: [
              'Take the constructions in order. Bala first — a plain Member — so his call walks straight into the six-argument room; no Guide rungs exist for him.',
              'So, Bala’s construction prints one line, "member: Bala" — the room’s last statement — and the object is born.',
              'Now, Asha as a Guide: her construction climbs first. The Member room runs inside super(...) and prints "member: Asha". Only after the room returns does the Guide body run, printing "guide: Asha". Two lines, parent first, child last.',
              'Check the dispatch line: m is declared Member but names a Guide object. So m.annualFee() consults Guide’s table and runs the override — $2,400 \\times 0.8 = 1,920$ — printed as the bare number 1920.',
              'Hence the console, four lines in order: member: Bala, member: Asha, guide: Asha, 1920. The chain order fills the first three lines, and the dispatch verdict lands last.',
            ],
            answer: 'member: Bala · member: Asha · guide: Asha · 1920 — the parent body always prints before the child body, and the Member-typed call still runs the Guide override.',
          },
          {
            q: 'The club constructs two Guide objects with identical facts — new Guide("Asha", 34, "Pune", 2400, 412) twice. And it keeps a third object: a plain Member with the same six facts as Asha. (a) What does g1.equals(g2) return, and in what order are the fields compared? (b) What does g1.equals(ashaPlain) return, and why is the answer symmetric? (c) Why must hashCode ride the same chain?',
            solution: [
              'Take Guide.equals as written: identity shortcut, null check, exact-class rule — then super.equals FIRST, and only then the Guide field leadCount.',
              'So, (a) g1.equals(g2) returns true. The exact-class rule passes — both objects are Guide. Then super.equals compares the six parent fields through Member’s recipe and finds all six equal. And the added check leadCount == leadCount — 3 against 3 — passes too. The parent fields are compared BEFORE the child field, in that order.',
              'Now, (b) g1.equals(ashaPlain) returns false at the exact-class rule. The actual object is a plain Member, and Member is not Guide — the comparison never reaches a single field.',
              'Check the symmetry both ways: ashaPlain.equals(g1) runs Member’s recipe, applies the same getClass rule, compares Guide against Member, and answers false again. The exact-class rule is what keeps the equals contract symmetric down the hierarchy.',
              'Hence (c) the hashCode companion rides the chain as 31 * super.hashCode() + leadCount. Two equal guides have equal parent codes and equal leadCount values, so their codes are equal. Equal objects, equal codes — the inseparability verdict of lesson 3.2 carried down the bloodline.',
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
    text: 'One bloodline, many contracts: the club’s promise papers',
  },
  {
    kind: 'para',
    text: 'Lesson 4.1 gave the roster its first family line — its first **bloodline**: class Guide extends Member, the parent constructor finishing first through super, the child body running after. Do you remember the fee walk? Dynamic dispatch picked the Guide override of annualFee — 1,920 rupees for Asha and Esha alike. But the club’s paperwork has never been only a family tree. Ask one more question. May this member lead a trek? That answer is not a fact of parentage. It is a qualification the committee grants — and can withdraw. Ask another. What does a cancelling member get back? Nobody inherits that either. It is a policy the club publishes to every booker, member or guest. Java has a dedicated word for a published promise of this kind: the **interface** — a promise sheet a class signs and keeps. This lesson takes the full census of the club’s contracts. Their shape. The default methods that let them carry bodies. The diamond that appears when two contracts disagree. And the sealed gates that close the door list.',
  },
  {
    kind: 'para',
    text: 'Here is the grown-up definition, taken slowly. An interface is a named contract: a list of method promises a class signs up to keep, with no instance state of its own. What is state? The facts an object carries in its fields. The contract carries none of them. The club’s paperwork needs exactly two. **Permitted** is the lead permit — one promise, boolean canLead(), asking whether this member may lead a club trek at all. **Refundable** is the cancellation policy — one promise about money, refundPercent, answering what percent of the price comes back when a booking is cancelled a given number of days ahead. Neither contract knows a member’s name, fee or logged kilometres. A contract is pure obligation. The state stays where it belongs, in the class. That separation is the entire design: bloodlines carry the facts, contracts carry the promises. In five-year-old words: your family line is who you are — you get exactly one. A promise sheet is what you will do — you may sign many. The paper never carries your pocket money. Only your promises.',
  },
  {
    kind: 'para',
    text: 'Notice the asymmetry of the two, because it prices the whole lesson. Every booking can be cancelled. The ordinary trekker cancels. The guide cancels. A guest who has never joined cancels too. So Refundable is a promise nearly anyone may sign. The lead permit is rare. The committee grants it with care. The roster counts 2 of 5 members as Guides, and the ordinary trekker never signs it. Two promises, two audiences, one mechanism. Java does not build a third kind of class for this. It builds the contract, and lets each class choose which contracts it signs. Can you see how tidy that is?',
  },
  {
    kind: 'algorithm',
    title: 'The Permitted contract — three lines, no modifiers written',
    lines: [
      { code: 'public interface Permitted {', note: 'a promise sheet, not a parent — one file, Permitted.java' },
      { code: '  boolean canLead();', note: 'implicitly public abstract — the promise every signer must keep' },
      { code: '  int MAX_SEATS = 24;', note: 'implicitly public static final — the club-wide cap of 24 seats' },
      { code: '}', note: 'no constructors, no object fields — ever' },
    ],
    note: 'The compiler reads this file exactly as if the method carried public abstract and the field carried public static final. Writing those modifiers out is legal but redundant — spare paint. The house style is to trust the compiler and keep the contract bare. Count the name MAX_SEATS: it runs nine characters. Its value is 24, and the 24 is the same for every signer, today and forever.',
  },
  {
    kind: 'para',
    text: 'The two lines hide two different implicit worlds. boolean canLead() is implicitly public abstract. What does that mean? A promise with no body — and every signing class must fill it in, in public. int MAX_SEATS = 24 is implicitly public static final. That is a **constant** — one shared value, not a field in the object sense. It is the club-wide cap on seats a permitted leader may fill. The same 24 for Guide. The same 24 for Trekker. The same 24 for any class not yet written. It is set once, in the contract, where every signer reads it. This pair is the most-quoted exam item in the interface world, and the mnemonic fits one line: methods promise, constants fix. Remember 4.1’s abstract Trip? Declaring an abstract cost() there was a class-side promise in the same spirit. But Trip had to spend its single bloodline to say it. That is precisely the price a contract never charges.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Interface',
        def: 'A named contract of method promises a class can sign and keep. Its abstract methods are implicitly public abstract, its constants implicitly public static final. Since Java 8 it may also carry default and static method bodies — but never instance state or constructors.',
      },
      {
        term: 'Contract method',
        def: 'A method declared in an interface. Until a class supplies a public body for every abstract contract method, the class itself must be abstract — the 4.1 Trip rule, moved from family lines to promise sheets.',
      },
      {
        term: 'implements',
        def: 'The keyword that signs a contract. A class lists every contract it keeps after its single extends clause, comma-separated — one bloodline, many contracts.',
      },
      {
        term: 'Implementor',
        def: 'A class that has signed a contract. The implementor inherits the contract’s constants. It must supply public bodies for the abstract methods. It may override the defaults — or keep them as written.',
      },
      {
        term: 'Bloodline (extends)',
        def: 'The one family line every class has: Guide extends Member. It carries identity, state and constructors. There is exactly one — the ch. 1 bet.',
      },
      {
        term: 'Constant',
        def: 'A field of an interface, implicitly public static final — one value shared by every signer, like MAX_SEATS = 24. It is not state. It belongs to the contract, never to an object.',
      },
    ],
  },
  {
    kind: 'algorithm',
    title: 'The implements walk — one extends, a comma list of contracts',
    lines: [
      { code: 'public class Guide extends Member implements Permitted, Refundable {', note: 'one extends clause — the bloodline, exactly one, never two' },
      { code: '  public boolean canLead() {', note: 'the permit kept in public — the contract promised public' },
      { code: '    return leadCount > 0;', note: 'leadCount 3 for each guide — 3 beats 0, so the answer is true' },
      { code: '  }', note: 'the Guide body of the contract method — promise kept' },
      { code: '}', note: 'no refundPercent written here — the contract supplies it' },
      { code: '', note: '' },
      { code: 'public class Trekker extends Member implements Refundable {', note: 'the ordinary trekker signs Refundable only' },
      { code: '}', note: 'no permit — the census stays lopsided on purpose' },
    ],
    note: 'Both classes spend the same single bloodline — extends Member — while signing different contract lists. Guide’s canLead() must be public. The contract promised public, and a body at package access is more restrictive. So the compiler refuses it — the ch. 3 access-level census biting the contract world.',
  },
  {
    kind: 'para',
    text: 'Walk the Guide declaration from left to right, and the shape of the language shows itself. After the class name comes the one extends clause — Member, the bloodline. There can never be a second. Then comes the implements list — Permitted, Refundable. That comma is the whole point: one bloodline, many contracts. Guide keeps the permit by writing a public canLead(). Does Guide write refundPercent anywhere? No — not one line. Yet every Guide object answers the refund question, because the contract itself supplies that body. How a contract carries a body is the middle third of this lesson — hold that thought. The ordinary Trekker signs only Refundable: the cancellation policy applies to every booker, the lead permit does not.',
  },
  {
    kind: 'para',
    text: 'A contract is also a type, and that is half its power. Picture a variable of type Permitted. It may name any Guide object. Call canLead() through it, and the call dispatches to the Guide body — the dynamic-dispatch verdict of 4.1, riding unchanged. Only the slip of paper is different: a contract-typed reference instead of a parent-typed one. The instanceof operator tests contracts too, so a roster loop can ask whether a member holds the permit before offering the lead. And a method written against Permitted accepts Guide today and any future implementor tomorrow — the way the standard library’s sorting accepts anything that keeps the comparison contract. Nothing about the promise depends on where the implementor sits in the class tree. That independence is the entire point.',
  },
  {
    kind: 'para',
    text: 'The whole relationship fits on one plate. The class Member sits at the parent position. The two contracts float above. Guide sits below, signing both while extending the one. Draw one solid arrow for the bloodline and two dashed arrows for the contracts — the visual grammar this chapter keeps reusing. Solid for identity. Dashed for obligation.',
  },
  {
    kind: 'figure',
    caption: 'The contract plates. Interface Permitted (blue) declares the abstract method boolean canLead() and the constant int MAX_SEATS = 24 — methods implicitly public abstract, fields implicitly public static final. Interface Refundable (violet) declares a default refundPercent whose body returns days > 7 ? 100 : 50. Below, class Guide extends class Member through one solid bloodline arrow while signing both contracts through dashed arrows. The strip underneath records the census — one bloodline, many contracts, Guide carrying 2.',
    svg: jav42PlatesSvg(),
  },
  {
    kind: 'para',
    text: 'Why split the world this way? Because the two needs pull in opposite directions. A bloodline is identity: a Guide IS a Member. It carries Member’s six fields through the constructor chain of ch. 3, and it pays the single-slot price — extends can appear once. A contract is capability: any class, anywhere in the tree, may sign one tomorrow without touching its parent. That retrofit move is the practical gold. Trekker already extends Member. Suppose the committee someday lets senior trekkers lead. The class simply adds Permitted to its implements list and writes canLead(). Member is never edited. No new parent appears. No other roster class even notices. Had the lead permit been an abstract class, the club would face the impossible: Trekker cannot extend Member and a permit class both. And moving the capability up into Member would hand the permit to all five members — wanted or not. Bala never asked to lead. Chetan never asked to lead.',
  },
  {
    kind: 'para',
    text: 'The abstract-class route fails a second way: arithmetic. If every capability demanded a parent class, count the bill. A class needing the lead permit and the refund policy and a future gear-loan capability would need a parent combining exactly those three. And so would every other combination — $2^{n}$ parent classes for $n$ capabilities, before the club has written one useful method. Contracts hold the count at $n$: each capability is one interface, and the comma list expresses the combination. The object-oriented literature calls this a **mixin** — a capability mixed in beside the primary type. It works precisely because the contract is stateless. A mixin that carried fields would reopen every question the single-bloodline bet closed.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The bet chapter 1 recorded, cashed in code',
    text: 'Chapter 1 made a wager on Java’s design: one bloodline per class, and a separate mechanism — the interface — for everything a class promises to do. Some older languages allow a class several parents, and pay for it with the classic diamond problem: two parents carrying the same member, and the language forced to guess which copy wins. Java declined the guessing. It built the interface instead: stateless, many-signable, exactly the multiple-behaviour door the bet promised. This lesson is where the wager is cashed — Guide signs two contracts on one bloodline. It is also where the one diamond Java does allow is met head-on, in the middle third — a diamond of method bodies, and never of state. In five-year-old words: you belong to one family line, always exactly one. But you may sign as many promise papers as you like. And when two promise papers disagree, nobody guesses for you. You write down, in your own hand, which paper you follow.',
  },
  {
    kind: 'heading',
    text: 'What goes inside a contract — and the census against abstract classes',
  },
  {
    kind: 'para',
    text: 'Take a full census of what a contract may contain, because the compiler’s rules are short and absolute. Methods first. Abstract ones — implicitly public abstract, the classic form — and, since Java 8, default methods with bodies and static methods. Since Java 9, a contract may even keep private helper methods, visible only inside the interface itself, to share code between its defaults. Fields next: constants only, implicitly public static final — MAX_SEATS = 24 is the shape of every one of them. What never appears? Instance fields. Constructors. Initialization blocks. A contract describes obligation. It cannot hold state, and it cannot be constructed — no object of the contract type is ever born. A variable of the type is perfectly legal, though, and a Permitted reference naming a Guide object is the standing idiom.',
  },
  {
    kind: 'para',
    text: 'The implements side has obligations of its own, and the ch. 3 access-level census prices them. Every abstract contract method must receive a public body in the implementor. Write the body without public, and it lands at package access — more restrictive than the contract promised. So the compiler reports a weakened-access error and refuses the file. Every contract constant is inherited whole. Guide reads MAX_SEATS as 24 without declaring anything, and no code anywhere may assign it again. And an implementor that leaves an abstract promise unkept does not compile as a concrete class. It must either keep every promise or declare itself abstract — exactly the rule 4.1 built for the abstract Trip and its unkept cost(). The two chapters share one law: an unkept promise turns the class itself into a promise.',
  },
  {
    kind: 'para',
    text: 'Now the census the whole chapter keeps asking: contract or abstract class? Run the two side by side, and the differences fall into rows. An abstract class carries state — instance fields, constructors, the initialization ladder of ch. 3 — and partial implementation. But a class can extend only one of them. An interface carries no state at all — only promises, constants and, since Java 8, default bodies. But a class may sign as many as it likes. One bloodline, many contracts: the same arithmetic as the implements walk, now stated as a design rule. The table below fixes it, row by row.',
  },
  {
    kind: 'table',
    caption: 'The abstract-class-versus-interface census — the chapter’s standing design question, row by row. Read each row like a score sheet.',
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
    text: 'Choose by asking one question: does this type carry state? The abstract Trip earns its bloodline because every trip owns a fee and a seat count, and cost() computes over them. State plus partial implementation — that is the abstract class’s exact job. Watch the prices. DayTrip prices Kalsubai at 500 × 12 = 6,000, and Expedition prices Harishchandragad at 450 × 10 + 2,500 = 7,000. Permitted earns its contract for the opposite reason. canLead() needs no state beyond what the implementor already carries — the promise travels light, so any class may sign it. When a capability seems to want a little of both, the house answer is the pair: a contract for the promise and a helper class for the mechanics. But the decision always starts from the state question. And 4.3 will re-price it the moment contracts grow type parameters.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The recognition traps both syllabi set',
    text: 'AP CS A asks you to recognise an interface declaration and its implicit modifiers; the OCA/OCP registers drill four standing traps. One: interface methods are implicitly public abstract — an implementor body missing public fails to compile as weakened access. Two: interface fields are implicitly public static final — MAX_SEATS is a constant, not assignable and not hidden by any subclass. Three: a class extends one class but may implement many interfaces — the comma list belongs to implements only. Four: construction applies to classes, never to interfaces — a contract has no constructors, though a contract-typed variable naming an implementor object is perfectly legal. All four are multiple-choice material in every register this book serves. In five-year-old words: promise-sheet methods come out loud and bodiless, all by themselves. Promise-sheet fields come out frozen — public, shared, unchangeable. One family line, many promise sheets. And you never build a promise sheet — you build the class that signs it.',
  },
  {
    kind: 'para',
    text: 'One row of that census was law from the beginning until 2014: a contract could carry no code at all. Pure promises are honest. But they age badly — a promise published to thousands of implementors cannot grow a new clause without breaking someone. How did Java fix that in 2014, without breaking a single published contract in the wild? The answer is the story of the default method. And it begins, fittingly, with the club’s own cancellation policy.',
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
    text: 'Default methods: the 2014 growth problem, solved',
  },
  {
    kind: 'para',
    text: 'Until 2014, the census of a contract was brutally simple: every method was an abstract promise, and every implementor supplied every body. For a young interface in one codebase that discipline is fine — the compiler simply refuses the class until the promises are kept. But a published interface is a promise to strangers. The moment thousands of implementors have signed a contract, the contract is frozen in all but name. Add one new abstract method, and every one of those signed classes stops compiling at its next rebuild. Every single one. The club feels the same law in miniature. If the committee added a new promise to the Refundable contract — a cancellation-window question, say — then Guide owes a new body. Trekker owes a new body. The guest-booking class owes one. Every past and future signer owes one they never budgeted for.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: '2014: the default keyword ships',
    text: 'The history is short and important. In 2014, Java 8 introduced default methods — the same release that introduced lambda expressions — to solve exactly the evolution problem above. The standard library’s own collection contracts needed new methods. Had those methods been abstract, every collection class ever written would have broken at once. Making a new method a default gives every existing implementor the new behaviour without touching a single line of its code. The lesson’s rule of thumb follows: abstract additions break the world; default additions do not. In five-year-old words: a new promise with no body breaks every friend who signed your paper. A new promise with its body already inside is a gift — nobody has to redo anything.',
  },
  {
    kind: 'para',
    text: 'Walk the fine print, because the two failure modes differ. Adding an abstract method to a published contract breaks source compatibility — every implementor stops compiling until it writes the new body. Is skipping the rebuild an escape? No. An old compiled class still loads, but the first call to the missing method dies at run time with an AbstractMethodError — a failure far from the crime scene. The default keyword solves both sides at once. The implementor’s source compiles unchanged, because nothing is missing any more. And the un-recompiled old class inherits the new body where it stands, because the default body lives in the contract, not in the implementor. Evolution without breakage — that is the entire invention.',
  },
  {
    kind: 'algorithm',
    title: 'The Refundable contract, with its policy in the contract itself',
    lines: [
      { code: 'public interface Refundable {', note: 'the cancellation policy — signed by nearly everyone' },
      { code: '  default int refundPercent(int days) {', note: 'the default keyword — a body inside the contract' },
      { code: '    return days > 7 ? 100 : 50;', note: 'the club policy: more than 7 days out, full; else half' },
      { code: '  }', note: 'every signer inherits this body unless it overrides' },
      { code: '}', note: 'no signer is forced to write refundPercent ever again' },
    ],
    note: 'Read the body as the club’s published cancellation rule, in force on every signed booking. Cancel more than 7 days ahead, and 100 percent comes back. Cancel within the week, and 50 percent comes back. The body is real code, inherited by every signer, and any signer with a better rule simply overrides it, as with any inherited method.',
  },
  {
    kind: 'para',
    text: 'Read the walk carefully, because every token is load-bearing. The default keyword turns a promise into a promise-plus-body. refundPercent still counts as a member of the contract. It still participates in the implements relationship. It still dispatches dynamically. But an implementor may keep it untouched. Guide signs Refundable and writes no refundPercent at all — the Guide object answers the refund question with the contract’s own body. Trekker does the same. Should the committee ever re-price the policy — a stricter window, a gentler half — one edit in the contract moves every signer at once. That leverage was precisely what was impossible when every body lived in every class. The one honest limit: a default body may call the contract’s other methods, abstract or default, but it may never touch instance state, because a contract has none. The body computes from its parameters and its contract-mates. Nothing else.',
  },
  {
    kind: 'formula',
    name: 'The club refund ladder',
    latex: '\\mathrm{refundPercent}(d)=\\begin{cases}100, & d>7\\[2pt]50, & d\\le 7\\end{cases}',
    note: 'The two-window policy as one line: the full window above the week line, the half window at or below it. Every implementor inherits the ladder; every override replaces it. In five-year-old words: wait more than a week to cancel, and everything comes back. Wait a week or less, and half comes back.',
  },
  {
    kind: 'para',
    text: 'Now walk the policy on the club’s own trips. The Kalsubai DayTrip of 4.1 costs 500 × 12 = 6,000 rupees — twelve seats at five hundred each. The Harishchandragad Expedition costs 450 × 10 + 2,500 = 7,000 — ten seats at four hundred fifty, plus the expedition base. A member cancels the Kalsubai booking 8 days before the trek. The member cancels the Harishchandragad booking 3 days before. Both cancellations run the same default body. Yet the two windows price them differently. The arithmetic is the pinned policy, verbatim.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the refund ladder on both windows',
    steps: [
      'Take the Kalsubai cancellation first. 8 days out means the default body tests 8 > 7, which is true, so refundPercent(8) returns 100 — the full window.',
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
    statement: 'A Harishchandragad Expedition cancelled 3 days out. Exactly what comes back — from the trip cost of 4.1 down to the bank statement?',
    steps: [
      {
        label: 'The trip cost',
        formula: '450 \\times 10 + 2500 = 7000',
        explanation: 'Fee times seats, plus the 2,500 base — the 4.1 pin: 7,000 rupees for the whole booking.',
      },
      {
        label: 'The policy window',
        formula: '3 > 7 \\text{ is false} \\Rightarrow 50',
        explanation: 'Three days out lands at or below the week line. So the default body returns the half window, 50 percent.',
      },
      {
        label: 'The refund amount',
        formula: '7000 \\times \\tfrac{50}{100} = 3500',
        explanation: 'Half of the expedition price comes back. The week line keeps the other 3,500.',
      },
    ],
    result: 'The refund is 3,500 rupees — half of the 7,000-rupee Harishchandragad Expedition. Three days lands in the half window of the default body.',
  },
  {
    kind: 'para',
    text: 'Defaults earn their keep in one more way: they can build on the contract’s abstract promises. Picture a contract for a booking ledger. It promises an abstract size, then supplies a default isEmpty that answers size() == 0 — the default composed from the promise. So every implementor receives the convenience method for free, while still owning the primitive one. This is the honest division of labour inside a contract. The implementor owns the facts. The contract owns the derivations. Neither owns state. When 4.3 gives contracts type parameters, this compositional style becomes the backbone of the whole collections library.',
  },
  {
    kind: 'heading',
    text: 'The diamond of defaults: the clash the compiler refuses',
  },
  {
    kind: 'para',
    text: 'The club’s monsoon season exposes the one place defaults can collide. Sometimes the club itself cancels a trek — the trail is closed, the rain is dangerous. Then the monsoon desk publishes a second contract: every booking refunded in full. No windows. No half measures. As an interface, MonsoonRefundable is one default method, and its body is the flattest policy imaginable: return 100. The desk drafts a class for monsoon-season participants — and here the trouble starts. A class that signs both the standard policy and the monsoon policy inherits two default bodies for the one signature refundPercent(int days). Two ladders. One method name. No rule for choosing. What should poor Java do? It refuses to guess.',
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
    note: 'The compiler reports the inherited bodies as conflicting and refuses the file. Does the listing order of the implements clause matter? No. Does the bodies’ complexity matter? No. Does marking the class abstract help? Not at all — the clash is between two inherited bodies, and only the class can settle it.',
  },
  {
    kind: 'figure',
    caption: 'The diamond of defaults. Refundable offers the standard ladder, days > 7 ? 100 : 50. MonsoonRefundable offers the flat 100. MonsoonTrekker implements both and inherits two default bodies for the one refundPercent signature. The amber badge marks the clash the compiler refuses. The bottom strip gives the only resolution: the class overrides, choosing its own body or a delegation such as Refundable.super.refundPercent(days).',
    svg: jav42DiamondSvg(),
  },
  {
    kind: 'para',
    text: 'Java refuses to guess, and the refusal is the rule. When two signed contracts both carry a default with the same signature, the compiler declares the class ambiguous and demands an override. The class MUST write refundPercent itself, or the file does not compile. The resolution has exactly two shapes. The class may write its own body — the ordinary override of 4.1. Or it may delegate to a chosen contract with the **InterfaceName.super** syntax: return Refundable.super.refundPercent(days) — keep the standard ladder — or return MonsoonRefundable.super.refundPercent(days) — adopt the flat 100. The delegation is not a comment or a preference. It is a mandatory, written, checkable choice, spelled in code at the exact point of ambiguity.',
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
    note: 'The InterfaceName.super syntax exists for exactly this moment. Inside the overriding body, it names one parent contract and borrows its default, bypassing the clash. The @Override annotation of 4.1 rides along as always — it asks the compiler to confirm the signature is genuinely the inherited one.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Resolve a default-method diamond on the roster',
    steps: [
      'Take the draft as written. MonsoonTrekker signs both contracts and supplies nothing. So it inherits the standard ladder and the flat 100 for the same signature — and the compiler refuses the ambiguity before anything runs.',
      'So, settle it by overriding. Add a public refundPercent to the class, whose single statement returns Refundable.super.refundPercent(days) — the standard ladder, chosen in writing.',
      'Now, predict through the standard ladder. refundPercent(8) tests 8 > 7, true, and returns 100. refundPercent(3) tests 3 > 7, false, and returns 50 — the ladder of Illustration 1, now reached through a delegation.',
      'Check the other choice. Had the delegation read MonsoonRefundable.super.refundPercent(days), both calls would return the flat 100 — 8 days, 3 days, any days at all. That default never consults the calendar.',
      'Hence the class is the only judge in a diamond. The compiler refuses to pick. The syntax makes the pick explicit. And swapping one contract name in the delegation re-prices the whole policy.',
    ],
    answer: 'Unresolved, the class does not compile; with the Refundable.super delegation, refundPercent(8) = 100 and refundPercent(3) = 50; with MonsoonRefundable.super, both return 100.',
  },
  {
    kind: 'para',
    text: 'Two neighbouring rules complete the diamond law, and both favour the bloodline. First, the superclass wins. If a concrete method with the signature exists anywhere up the class’s single bloodline, it beats any contract default — regardless of what the interfaces carry. Member supplies no refundPercent, so the monsoon clash fell to the class. But had Member defined one, the diamond would have dissolved before forming. Second, no contract default may redefine a method of Object. toString, equals, hashCode — they are beyond the reach of defaults entirely. The guard follows from the first rule: Object sits at the top of every bloodline, so its methods would always win anyway. The ch. 3 equals craft therefore never meets a competing contract default. The equality contract belongs to the bloodline, full stop.',
  },
  {
    kind: 'para',
    text: 'Set the diamond of defaults beside the diamond of ch. 1, and the contrast teaches the design. The classic multiple-inheritance diamond is a diamond of state: two parents each carrying fields, and a child forced to ask which copy of the parent fields it owns — the question that made multiple inheritance notorious. Java’s interfaces carry no state, so that diamond cannot form here. What forms instead is a diamond of bodies: two inherited implementations of one promise. And even that diamond appears only when two defaults collide on an identical signature. When it does appear, the language’s answer is not a hidden tie-breaker but a refusal. The class overrides, and the choice is written in the source for every reader to audit. The ch. 1 bet — one bloodline for the state, many contracts for the behaviour — cashes out exactly here.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The diamond questions every register asks',
    text: 'The OCA/OCP registers love the predict-the-compile format: given two interfaces with clashing defaults and a class implementing both, what is the result? The standing answer: a compile error until the class overrides. The follow-ups come in three flavours — which syntax delegates to a chosen contract (InterfaceName.super.methodName), what a superclass method does to the clash (it wins, the class-wins rule), and whether a default may redefine toString or equals (never — Object methods are off the table). Each is a standing multiple-choice item, and each is answered by one sentence from this section. In five-year-old words: two gifts with the same name? Nobody picks for you — you must write your pick down. A gift from your parent beats both. And the doors every object is born with can never be re-gifted.',
  },
  {
    kind: 'para',
    text: 'Defaults changed the arithmetic of a contract, so the bookkeeping questions change too. How many abstract promises does a contract actually carry? And why does that single number matter so much that Java keeps an annotation to verify it? Once the census is exact, another question follows. Who is allowed to sign the contract at all — can the committee close the door list? The final third answers both: the functional census and the sealed gate.',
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
    text: 'The functional census: exactly one abstract method',
  },
  {
    kind: 'para',
    text: 'A **functional interface** is a contract whose abstract promises number exactly one. The count is a census, not a vibe. One abstract method — however many defaults, statics or constants ride along — and the contract is functional. Two abstract methods and it is not. Zero and it is not. The number matters because it is the exact shape a **lambda expression** converts to — the one-promise contract a short block of code can keep whole. Java’s most-used contracts are functional for precisely this reason. And the club’s own Permitted joins them: one promise, canLead(), one census line, functional.',
  },
  {
    kind: 'para',
    text: 'Run the census on the standing examples. Runnable — the contract of a task that can run — declares one abstract method, run, taking nothing and returning nothing. Comparator — the contract of an ordering — declares one abstract method, compare, taking two things and returning a negative number, zero, or a positive number. The club’s Permitted declares one abstract method, boolean canLead(), and passes the census just as cleanly. All three share the shape. One unkept promise. The implementor supplies one body. And a lambda could supply it instead.',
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
    note: 'The annotation is optional, but the house style annotates every single-promise contract. If a later edit adds a second abstract method, the annotation turns a silent census change into a compile error at the scene. Refundable could not carry the annotation honestly — its only method is a default, so its abstract count is zero.',
  },
  {
    kind: 'para',
    text: 'The census has fine print, and every line of it is worth knowing. Default and static methods never count — they have bodies, so they are not promises. Constants never count — they are fields, and fields have no vote in a method census. That is why Permitted stays functional with MAX_SEATS = 24 riding along. Redeclarations of Object methods never count either. Comparator restates equals purely to attach documentation, and a restatement of an Object method does not make it abstract — so Comparator keeps its census of one. And Refundable fails from the other side: its single method is a default, so the abstract count is zero, one short of functional. No annotation can wish it otherwise. Count the unkept promises — that is the whole census.',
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
        def: 'The closed door list of a sealed type. Only the named classes may implement or extend. The list may also be omitted — then every direct subtype must live in the same source file.',
      },
      {
        term: 'non-sealed',
        def: 'The declaration a permitted subtype uses to reopen the door below itself. The sealing stops at this class, and its subclasses are free again. Every permitted subtype must choose final, sealed, or non-sealed.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The sealed gate and the roster’s implements census',
  },
  {
    kind: 'para',
    text: 'The committee has one more worry, and it is a worry about the future. The lead permit is a safety question — a trek leader carries people up a 1,646-metre trail. So the club wants the door list fixed and auditable: the classes that may ever sign Permitted should be enumerable, on paper, in one place. An ordinary interface is an open door. Any class anywhere may implement it tomorrow, and nothing in the source records who has. Java 17’s **sealed types** close exactly this gap. The contract itself carries its own door list, and the compiler enforces it.',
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
    note: 'The refusal happens at the gate, before any code runs. The permits clause is an allow-list, not an obligation. Trekker is named and currently signs only Refundable — its seat at the permit table is reserved for the day the committee promotes it. And each named class must also declare how the sealing continues, in its own header.',
  },
  {
    kind: 'figure',
    caption: 'The sealed gate. The sealed interface Permitted carries the clause permits Guide, Trekker — the door list is the contract, finalized in Java 17. Guide is named and implements it. Trekker is named and keeps its seat reserved while implementing Refundable only. A third class, Porter, is not on the list. Its attempt is stopped at the red gate and refused at compile time, however correct its body.',
    svg: jav42SealedSvg(),
  },
  {
    kind: 'para',
    text: 'Read the sealing law through the gate picture. A sealed interface enumerates its direct subtypes — the classes that may implement it and the interfaces that may extend it. And the compiler refuses every name not on the list, exactly as Porter learned. The list may be dropped entirely; then every direct subtype must live in the same source file as the sealed contract — the door closed by geography instead of by name. And each permitted subtype must declare how the sealing continues. final — the line stops here. sealed — the line narrows again, with a permits clause of its own. non-sealed — the door reopens below. The committee’s draft names Guide as final (the guide line is closed) and Trekker as non-sealed (senior-trekker subclasses may follow). The payoff is auditability: code that handles every permitted subtype can be checked complete, because the compiler knows the full list.',
  },
  {
    kind: 'para',
    text: 'Close the lesson the way it opened — with the club’s census, now in its final form. Two contracts exist: Permitted for the lead, Refundable for the money. Guide signs both — 2 contracts. Its objects are the roster’s two tier-G members, Asha and Esha: 2 of the 5 members. Each constructs through the Guide chain with leadCount 3. Each keeps the permit with a public canLead(). Each pays the Guide-priced fee of 2,400, before the 20 percent discount lands it at 1,920. The ordinary Trekker signs Refundable only — 1 contract. Its tier-T riders, Bala and Divya, cancel on the standard ladder like everyone else. Chetan, the maintenance member, never enters the permit question at all. One bloodline, five members, two contracts, one census.',
  },
  {
    kind: 'table',
    caption: 'The implements census of the 2026 roster — classes, contracts, and the permit. Three classes, three different doors.',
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
    text: 'The registers close this lesson with its three banks of questions. The diamond bank: two clashing defaults, one class — predict the compile error, then the resolution through InterfaceName.super. The functional bank: count the abstract methods only — Runnable, Comparator and Permitted pass, Refundable fails at zero, and Object-method redeclarations never count. The sealed bank: read the permits clause as a closed allow-list, know that an unlisted class never compiles, and know the three continuations — final, sealed, non-sealed. AP CS A rides the first two families heavily; the OCA/OCP registers hit all three. In five-year-old words: count the promises without bodies. Say which paper wins when two papers clash. And read the name list at the gate before you try to sign.',
  },
  {
    kind: 'para',
    text: 'One step remains in this chapter’s arc, and it is a step the contracts themselves will take. Lesson 4.3 gives contracts type parameters: a comparison contract that names the thing compared, a list contract that names the thing held — an ArrayList of Trail standing beside an ArrayList of Member, three trails against five members, distinct to the compiler. The honest twist is already waiting: at run time both erase to the same class. The compiler checks, and the JVM forgets. The implements list you can now read fluently is about to carry angle brackets — and every census of this lesson will need one more column.',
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
        explain: 'Right: the default body tests its parameter. 8 > 7 is true, so the ternary yields 100 — the full window, 8 days out. 0 fails because the policy has no zero window: some refund is always due on a signed booking. 24 fails because that is MAX_SEATS, the seat cap of the Permitted contract — a constant, not a refund value. 50 fails because that is the other window, the one for 7 or fewer days. 8 fails because the method returns a percentage, never the day count. The argument goes in, the policy comes out.',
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
        explain: 'Right: two inherited default bodies for one signature is a clash the compiler will not settle silently. The class must override refundPercent — with its own body or a delegation such as Refundable.super.refundPercent(days). Listing order decides nothing, so the first option fails. No simplicity rule exists anywhere in the resolution, so the second fails. Marking the class abstract does not dissolve the clash — the two bodies are still inherited, so the third fails. And the superclass-wins rule applies only when the superclass actually declares the method — Member supplies no refundPercent, so the fourth fails.',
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
        explain: 'Right: the census counts abstract methods. Permitted carries exactly one — boolean canLead() — while its constant MAX_SEATS never votes. Refundable fails at zero abstract methods: its only method is a default, a body already kept. Two abstract methods already exceed the census, and static methods never count, so the second option fails. Member is a class, not an interface, and constructors have no place in a method census, so the third fails. Sealing governs who may implement — never the method count — and zero abstract is still not one, so the last fails.',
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
        explain: 'Right: every contract field is implicitly public static final. MAX_SEATS is a constant visible to every implementor, fixed once in the contract at 24. private would hide the constant from the very implementors the contract serves, so the first fails. public abstract is the implicit form of contract methods, and no field can be abstract — a field must hold a value, so the third fails. protected is not an interface level for members — contracts face the world — so the fourth fails. And finality is never the implementor’s choice: no code anywhere may reassign MAX_SEATS, so the fifth fails.',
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
        explain: 'Right: the census is asymmetric by design. Guide signs Permitted and Refundable — 2 contracts — while the ordinary Trekker signs Refundable only — 1. Not every class signs both, so the first fails — the lead permit belongs to the guides. The trekker does not sign Permitted either, so the second fails: walking is a roster fact, leading is a permit. The fourth fails because Trekker genuinely implements Refundable — it inherits the default refundPercent like every booker. The fifth fails twice over: Trekker extends Member, its one bloodline, and classes implement contracts — extending a contract is a move reserved for other contracts.',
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
            q: 'Walk the club’s cancellation policy on both windows — take it slowly, one window at a time. The contract reads: interface Refundable { default int refundPercent(int days) { return days > 7 ? 100 : 50; } }. (a) Compute refundPercent(8) and refundPercent(3). (b) A Kalsubai DayTrip costs 6,000 rupees (fee 500 × 12 seats) and a Harishchandragad Expedition costs 7,000 rupees (fee 450 × 10 seats plus the 2,500 base). The Kalsubai booking is cancelled 8 days before the trek and the Harishchandragad booking 3 days before. What rupee amounts come back?',
            solution: [
              'Take the policy as a two-window ladder. Days greater than 7 pay the full window, 100. Days 7 or fewer pay the half window, 50. One default body, two outcomes.',
              'So, refundPercent(8) tests 8 > 7, which is true, and returns 100. The Kalsubai cancellation, 8 days out, falls in the full window.',
              'Now, refundPercent(3) tests 3 > 7, which is false, and returns 50. The Harishchandragad cancellation, 3 days out, falls in the half window.',
              'Check the money. The Kalsubai refund is 6,000 × 100 ÷ 100 = 6,000 rupees back. The Harishchandragad refund is 7,000 × 50 ÷ 100 = 3,500 rupees back.',
              'Hence one default body priced both bookings — no switch, no signer code. 100 above the week line, 50 at or below it.',
            ],
            answer: 'refundPercent(8) = 100 and refundPercent(3) = 50; the refunds are 6,000 rupees for the Kalsubai DayTrip and 3,500 rupees for the Harishchandragad Expedition.',
            figures: [
              {
                caption: 'The refund ladder: the policy’s two windows as heights. 8 days out lands on the 100-percent rung, above the week line. 3 days out lands on the 50-percent rung, at or below it.',
                svg: jav42RefundLadderSvg(),
              },
            ],
          },
          {
            q: 'Write the club’s Permitted contract with no explicit modifiers — one abstract method canLead() and one constant MAX_SEATS = 24. Then state, for each member of the contract, the modifiers the compiler supplies implicitly. Finally, explain why an implementor’s canLead() body must carry the word public, and what its absence produces.',
            solution: [
              'Take the minimal honest form: the interface keyword, the name Permitted, the method boolean canLead(); and the field int MAX_SEATS = 24.',
              'So, the method line means public abstract boolean canLead();. The compiler supplies both modifiers the moment the semicolon lands — a contract promises public behaviour and carries no bodies.',
              'Now, the field line means public static final int MAX_SEATS = 24;. Every signer — Guide today, Trekker whenever it signs — reads the same constant 24. And no code anywhere may assign it again.',
              'Check the implementor: Guide writes public boolean canLead(). Drop the public, and the body lands at package access — more restrictive than the contract promised. So the compiler reports the weakened-access error and refuses the file.',
              'Hence the contract stays minimal and its meanings stay maximal: two lines in, four modifiers implied, and the public promise enforced at every signer.',
            ],
            answer: 'Methods are implicitly public abstract; fields are implicitly public static final; an implementor body missing public is a compile error for weakening access.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Run the implements census on the 2026 roster — count each class’s signed contracts. Class Guide extends Member implements Permitted, Refundable; class Trekker extends Member implements Refundable. (a) How many contracts does each class sign? (b) Which of the five members — Asha, Bala, Chetan, Divya, Esha — hold the lead permit, given the two Guides are Asha and Esha? (c) What seat cap does a permitted leader fill, and where is that number declared?',
            solution: [
              'Take the two declarations and count the comma lists. Guide signs Permitted and Refundable — 2 contracts. The ordinary Trekker signs Refundable only — 1 contract.',
              'So, the permit lives on the Guide side alone. The Guides are Asha and Esha — 2 of the 5 members. Only their objects answer canLead() with the Guide body: leadCount 3, greater than zero, true.',
              'Now, the other members ride classes that never signed Permitted. Bala and Divya ride the ordinary Trekker — Refundable only. No cast and no wish grants them the permit; 4.1’s instanceof census already refuses it.',
              'Check the cap: a permitted leader may fill at most MAX_SEATS = 24 seats. The constant is declared once in the Permitted contract, implicitly public static final, inherited by every signer.',
              'Hence the census reads: Guide 2 contracts, Trekker 1, permit-holders Asha and Esha, cap 24 — one bloodline shared, two contract lists, different by design.',
            ],
            answer: 'Guide signs 2 contracts (Permitted, Refundable); the ordinary Trekker signs Refundable only; the permit-holders are Asha and Esha — 2 of 5 members; the cap is MAX_SEATS = 24, declared in the contract.',
          },
          {
            q: 'The committee opens a monsoon desk with a second refund contract, and drafts class MonsoonTrekker implements Refundable, MonsoonRefundable with an empty body, where interface MonsoonRefundable carries default int refundPercent(int days) { return 100; } and Refundable keeps its standard ladder days > 7 ? 100 : 50. (a) Does MonsoonTrekker compile? (b) Repair it by overriding refundPercent with the single statement return Refundable.super.refundPercent(days);. (c) Predict refundPercent(8) and refundPercent(3) after the repair — and say what the two answers become if the delegation is switched to MonsoonRefundable.super.refundPercent(days).',
            solution: [
              'Take the inheritance picture. MonsoonTrekker receives two default bodies for the one signature refundPercent(int days) — the standard ladder from Refundable, the flat 100 from MonsoonRefundable.',
              'So, the compiler refuses the ambiguity. Two inherited defaults for one method is a clash no silent rule resolves. The empty-body class does not compile.',
              'Now, the repair: an override in the class itself. Its body delegates to the standard ladder with return Refundable.super.refundPercent(days); — the InterfaceName.super syntax names the chosen contract in writing.',
              'Check the predictions. Through the standard ladder, refundPercent(8) returns 100 — 8 > 7 is true. And refundPercent(3) returns 50 — 3 > 7 is false.',
              'Hence the delegation is the decision. Switched to MonsoonRefundable.super, both calls return the flat 100 — that default never consults the calendar at all.',
            ],
            answer: 'Before the repair it does not compile — the clash must be overridden; after the Refundable.super delegation the answers are 100 and 50; after the MonsoonRefundable.super delegation both answers are 100.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Run the functional census on four types — Runnable, Comparator, the club’s Permitted, and Refundable. For each, count the abstract methods and say whether @FunctionalInterface would verify it. Address the Comparator subtlety too: it redeclares equals from Object — does that redeclaration count against the census?',
            solution: [
              'Take the census rule first. A functional interface has exactly one abstract method. Defaults, statics, constants and redeclarations of Object methods never enter the count.',
              'So, Runnable passes with its single abstract run(). Comparator passes with its single abstract compare. The equals redeclaration restates an Object method, and restatements of Object methods are never abstract. They document. They do not count.',
              'Now, the club’s Permitted passes too. Its one abstract method is boolean canLead(). The constant MAX_SEATS = 24 is a field, and fields have no vote in a method census.',
              'Check Refundable. Its only method, refundPercent, is a default — it carries a body. So the abstract count is zero, one short of the census, and the annotation would refuse it.',
              'Hence the verdicts: Runnable, Comparator and Permitted are functional; Refundable is not — the census counts unkept promises, and Refundable keeps its only one.',
            ],
            answer: 'Runnable (run), Comparator (compare) and Permitted (canLead) each pass with one abstract method; Refundable fails with zero; the equals redeclaration never counts.',
            figures: [
              {
                caption: 'The functional census plate: three passing contracts, each with exactly one abstract method. And Refundable failing at zero abstract — one default, no promises left unkept.',
                svg: jav42FunctionalCensusSvg(),
              },
            ],
          },
          {
            q: 'The committee seals the lead permit in Java 17: public sealed interface Permitted permits Guide, Trekker. (a) A helper class is drafted as Porter implements Permitted — does it compile? (b) Trekker is named in the permits clause yet implements only Refundable today — is that legal, and what does the naming reserve? (c) What must every class named in a permits clause declare about continuing the sealing, and what does the choice non-sealed mean?',
            solution: [
              'Take the gate seriously. The permits clause is the entire door list — Guide and Trekker. Porter is not on it. So the compiler refuses Porter implements Permitted, however correct its canLead() body is.',
              'So, the refusal is the point of sealing. The door list is closed and auditable. No surprise subclass joins the contract family without the committee editing the interface itself.',
              'Now, the named-but-unsigned case. permits is an allow-list, not an obligation. Trekker legally implements Refundable only today. Its name in the clause reserves its seat for the day the senior trekkers qualify for the permit.',
              'Check the continuation law. Every class named in a permits clause must declare how the sealing continues: final, so the line stops. sealed, so the line narrows again with a further permits. Or non-sealed, so the door reopens below.',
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
    text: 'The shelf of everything — what the old shelf costs',
  },
  {
    kind: 'para',
    text: 'The chapter has already grown the club’s world twice. In lesson 4.1 you met the family tree — Guide under Member, and the abstract Trip above DayTrip and Expedition — and we priced the dispatch verdict. In lesson 4.2 you pinned the contracts, from canLead to the sealed permits list. Now look at what the club still does not own. It has no container that grows. Remember the arrays of chapter 2? They served the club nobly. But their one rigid law was priced there honestly: the length is fixed at creation and never revisited. A trek club’s season does not stay one size. Trekkers join. Trails are added. So the 2026 committee wants shelves. One shelf of trails, holding exactly the three the club walks — Kalsubai at 1,646 m, Harishchandragad at 1,422 m and Rajgad at 1,318 m. And one shelf of members, holding all five.',
  },
  {
    kind: 'para',
    text: 'The club needs a shelf that grows. Java ships one ready-made: the **ArrayList** class — the growable list that chapter 6 will make the backbone of the club’s collections. An ArrayList begins small. It grows by one each time an element is added. No capacity arithmetic by hand. No resizing loop from chapter 2. But growability is only half of what a shelf must decide. The other half is quieter: what is the shelf allowed to hold? Java has given two very different answers to that question in its lifetime. The old answer trusted the programmer completely. The modern answer checks at the door. This lesson walks both worlds. Why both? Because the modern answer cannot be understood honestly without the old one. And because the difference between them hides the single most surprising fact about how Java runs your code.',
  },
  {
    kind: 'para',
    text: 'The old answer rests on one type. Start with a club picture. One packing list that works for any trek is the club’s dream — one list, many treks. **Generic programming** means writing code that works for objects of many types. The pre-generics world achieved it with a shelf of **Object** — the ancestor at the very top of the class hierarchy that lesson 4.1’s diagram drew. Because every reference type descends from Object, a shelf that holds Object holds anything. A Trail, a Member, a String, whatever arrives at the door. That permissiveness is total. And it is priced in two currencies the club pays on every single read. The program below is the honest 2004 form — pinned in this chapter’s ledger as the pre-generics era — run against the club’s own objects.',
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
    note: 'Walk the program line by line. It compiles without one complaint. Every add is legal, because everything is an Object. Both casts are legal too — a cast is a promise the compiler cannot verify. But one of those promises is false. When the refusal comes, it is the runtime’s, on the last line. And it lands on a reader who never made the mistake.',
  },
  {
    kind: 'table',
    caption: 'The 2004 shelf’s ledger — what the compiler does with each line, and what the runtime does instead. The trap is armed on one line, and it fires on another.',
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
    text: 'Price the crash before fixing the design, because its location is the real scandal. Where was the crime? At the third add — the line that let a Member onto a shelf of trails. Where was the sentence carried out? On the last line, by a cast written by somebody who merely assumed the shelf was honest. Nothing points back. The exception names the read line, not the add line. And in a real program the two can sit in different files, written months apart by different hands. The person who sees the crash may never meet the person who armed it.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Noise — every read of a shelf of Object must spell out a cast. So the honest reads pay the tax that the dishonest adds caused.',
      'Unchecked promises — the compiler accepts every cast. The shelf can promise only Object at a read, so the promise is yours to keep.',
      'Mislocated failure — the wrong object enters at an add. It detonates at a read, far from the line that armed it.',
    ],
  },
  {
    kind: 'para',
    text: 'Pause on why the old shelf accepted everything. The answer is this chapter’s theme in miniature. Lesson 4.1 drew the family tree with Object at the very top. Every Trail is an Object. Every Member is an Object. Every Guide is both a Member and an Object. So a shelf of Object speaks only the least common language. It can hold anything, because it promises nothing. Chapter 2’s arrays made the opposite trade: a Trail array holds trails only, and its length is fixed at birth. The 2004 shelf chose flexibility and paid in trust. The array chose rigidity and kept its type. The modern shelf, as the next section shows, buys both. But the purchase has a receipt — and the receipt is this lesson’s title.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The compatibility bet — why 2004 still lives in the bytecode',
    text: 'Generics arrived with Java 5 in 2004. The designers faced a hard promise they had to keep: programs already compiled had to keep running unchanged, side by side with new generic code. So they kept one virtual machine and one ArrayList class for everybody. The new type checks became a compile-time overlay — an extra checking layer at the compiler’s desk — rather than a runtime mechanism. That choice held the ecosystem together. It is also why this chapter pins THE ERASURE VERDICT, arriving in the next section: the shelf of trails and the shelf of members share one runtime class. Hold the two-sided fact now, and the rest of the lesson becomes consequence. The compiler adds the checks. The JVM forgets the parameter.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Generic programming',
        def: 'Writing code once that works for objects of many types — no rewriting for each type. The club’s one shelf class serves trails and members alike. That reuse is the whole point.',
      },
      {
        term: 'Object (the root type)',
        def: 'The class at the very top of Java’s type family. Every reference type descends from it, so a variable of type Object can name any object at all. The 2004 shelf used exactly that permissiveness.',
      },
      {
        term: 'Type argument',
        def: 'The specific type you supply to a generic type in a declaration — Trail for a shelf of Trail, Member for a shelf of Member. Code writes it between angle brackets; prose speaks it in words.',
      },
      {
        term: 'Parameterized type',
        def: 'A generic type plus its supplied type argument, taken as one single, checkable type. The shelf of Trail is a different parameterized type from the shelf of Member — even though both compile to one runtime class.',
      },
      {
        term: 'Cast',
        def: 'An explicit instruction to treat a value as a more specific type — the Trail cast in front of a read. In the pre-generics world the compiler accepted every such promise. The runtime was left to keep it or break it.',
      },
      {
        term: 'ClassCastException',
        def: 'The runtime’s refusal when a cast does not match the object’s real class — a Member read as a Trail. It lands at the cast line, not at the line that stored the wrong object.',
      },
    ],
  },
  {
    kind: 'figure',
    caption: 'The two shelves, side by side. Left — the 2004 shelf of Object: the door checks nothing. A Trail and a Member sit side by side. Every read needs a cast. The wrong object off the shelf crashes at the read, far from the add that armed it. Right — the parameterized shelf of Trail: the compiler stands at the door. It accepts the trails, and it refuses a Member at the line, with no suitable method found for add(Member). Every read hands back a Trail with no cast written.',
    svg: jav43ShelvesSvg(),
  },
  {
    kind: 'para',
    text: 'So the old world must be left behind. The fix is famously small: one declaration. Since Java 5 the shelf declaration carries a type argument. That single addition turns the shelf from a container that trusts you into a container that checks you. The next two sections price that change — at the door, and at the read. Then they ask the uncomfortable question: where does the checking actually live? The club’s two shelves are the pinned census of this lesson. Three trails on one. Five members on the other. Never the twain.',
  },
  {
    kind: 'heading',
    text: 'The parameterized world — the compiler checks at the door',
  },
  {
    kind: 'para',
    text: 'Write the argument, and the shelf stops being a shelf of everything. A declaration of an ArrayList of Trail names the element type, the way a variable declaration names its own type. From that one fact the compiler polices both directions of the shelf. What goes in must be a Trail — or the door refuses it. What comes out is a Trail, so the read needs no cast. Now declare a second shelf as an ArrayList of Member. The same rule draws a different door. The two shelves of this lesson’s census — the 3-trail shelf and the 5-member shelf — are different types to the compiler. Checked separately. Mixed never.',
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
    note: 'The bare angle brackets on the right-hand side are the diamond. javac infers the type argument from the variable’s declared type, so Trail is written once and once only. The last line is left in on purpose. It is the refusal this section prices.',
  },
  {
    kind: 'para',
    text: 'The read side improves by exactly as much as the write side did. The old shelf could promise only an Object, so every read opened with a cast. The new shelf promises a Trail, so a read of any slot arrives already typed. No cast written by you. No promise you have to keep. No gamble taken at the desk. Notice the economy of the trade. The declaration tells the compiler what every read returns — once. Then a season’s hundred reads cost nothing extra at the keyboard. One declaration replaces a hundred promises.',
  },
  {
    kind: 'para',
    text: 'The refusal at the door deserves to be read slowly. It is the pinned witness of the parameterized world. Try to add Asha to the trail shelf. She is a Member — and even a Guide — and the shelf is a shelf of Trail. The line never compiles. The compiler’s message names the crime at the line: no suitable method found for add(Member). It does not say maybe. It does not defer the question to the runtime. It does not require a test run. The wrong kind is caught at your desk, before a single trekker runs the program. Compare the 2004 shelf: the same line compiled silently there, and the failure surfaced chapters later, in somebody else’s cast.',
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
    note: 'This is the compile-time refusal of the chapter’s ledger. The parameterized world rejects the line before the program exists, and the message names the type that did not fit. The fix is found in seconds — delete the line, or move Asha to the member shelf. The person who wrote the bug fixes it, at the desk.',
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
    text: 'The exam registers are the OCA, the OCP, and the AP CS A multiple choice. They repeatedly test the three things a program can say when a type does not fit. Can you name all three? In the parameterized world, an add that does not fit is a compile error that names the type at the line. In the cast world, a mismatched read is the runtime’s ClassCastException. In the raw world of the next section, the program says neither: it accepts everything and pays with a warning. Learn to identify the verdict from where the failure lands — before the program runs, while it runs, or never at all. Then these questions stop being risky.',
  },
  {
    kind: 'para',
    text: 'So the checks are real — the door refuses, the read arrives typed. Now comes the natural next question, the one this lesson is named for. If the trail shelf and the member shelf are genuinely different types, policed at every door, then the running program must carry two different classes. One class per kind of shelf, the way the club keeps one ledger per kind of member. That feels right. Ask the JVM anyway. The answer is the most quoted verdict in this chapter. It rearranges everything you thought you just learned.',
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
    text: 'The checks are real — so real that you would swear the running program carries them somewhere. If the trail shelf and the member shelf are policed differently at their doors, the natural guess is that they are different classes at runtime. After all, a Trail array and a Member array from chapter 2 are different runtime creations. Java lets you ask any object what its class is. So the club’s program asks both shelves the question directly. Can you guess the answers? The two answers it gets back are the single most quoted fact about Java generics. They are also the reason this lesson carries the word honesty in its title.',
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
    note: 'The question is put to the objects themselves, after erasure has done its work — so the printout comes from the one class both shelves share. Read the two answers in the table below. Then read them again.',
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
    text: 'Read the verdict slowly, because it deserves it: at runtime, both shelves print the same class — java.util.ArrayList. The type argument is erased. **Type erasure** means the compiler throws the argument away when it writes the bytecode. So the shelf of trails and the shelf of members are two types to the compiler and one class to the JVM. The runtime never sees the Trail-ness or the Member-ness. It cannot tell the two shelves apart — not even in principle. Ask any shelf, in any program, what its element type is. You get the same non-answer every time: the argument is gone. This is THE ERASURE VERDICT of this chapter’s ledger. Everything else in the lesson is its consequence.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Ask both shelves their class and say what each side knows',
    steps: [
      'Take the two declarations of the pinned census: a trail shelf built for the 3 trails — Kalsubai at 1,646 m, Harishchandragad at 1,422 m and Rajgad at 1,318 m. And a member shelf built for the 5 members of the roster.',
      'So, ask each shelf its class at runtime. Both questions reach the same object machinery, because the type argument never left the compiler’s desk.',
      'Now, read the verdict off the printout: both lines say class java.util.ArrayList. The two runtime classes are one class — not two, not similar, but the same.',
      'Check what each side therefore knows: the compiler knows the difference — it refused the Member at the trail door, refused the Trail at the member door, and typed every read. The JVM knows only java.util.ArrayList; the Trail-ness and the Member-ness are absent from the running program.',
      'Hence the two-sided honesty of the ledger: the checks are real but compile-time only. The type argument is a label on the declaration, not a fact of the machine. The JVM never sees it.',
    ],
    answer: 'Both prints read class java.util.ArrayList — the type argument is erased. The compiler knows the difference between the shelves; the runtime does not, and cannot.',
  },
  {
    kind: 'figure',
    caption: 'The erasure plate. At compile time there are two distinct, checked types — the shelf of Trail and the shelf of Member. Each has its own door rules and its own cast-free reads. Erasure strikes the type argument through. At runtime a single plate remains: the one class java.util.ArrayList, whose elements are plain Object references. The getClass question cannot tell the two shelves apart.',
    svg: jav43ErasureSvg(),
  },
  {
    kind: 'para',
    text: 'Erasure has two sides, and honesty means holding both at once. On the compiler’s side, the checks are added — real refusals at real doors. The Member is turned away from the trail shelf before any program exists. On the JVM’s side, the parameter is forgotten. The compiled shelf class carries its elements as plain Object — exactly the 2004 shelf, because it IS the 2004 shelf. The generic information is a **compile-time overlay**: the declaration you write is checked against the argument, and the bytecode the compiler emits is honest old pre-generics bytecode. A programmer who knows only the first half is shocked by the verdict above. A programmer who knows only the second half writes raw lists and calls the warnings noise. Both halves, held together, are the truth.',
  },
  {
    kind: 'para',
    text: 'The economy of the design is worth admiring before its costs. Because erasure throws the argument away, the whole family of shelves — trails, members, strings, anything — compiles to one class, one library file, one copy of every method. The C++ template makes the opposite trade: each instantiation there stamps a fresh class. Its folklore calls that template bloat. Java’s bet keeps the runtime small and the compatibility complete. The price is real. No program, ever, can ask a shelf at runtime what it holds. The type argument is a label on the declaration, not a fact of the machine.',
  },
  {
    kind: 'para',
    text: 'Then where did the casts go? Nowhere — that is the second surprise. A read from the trail shelf arrives at your desk as a Trail with no cast written. But the erased read returns an Object. Who reconciles the two? The compiler inserts a cast for you at the **boundary** — the crossing where the value steps from the erased world into your declared type. Your source got cleaner; the bytecode kept every cast it ever had. And the inserted cast is a real, checked cast. If a wrong element ever sits on a shelf that claims trails, the inserted cast fails at the read, exactly as a hand-written 2004 cast would. Hold that fact. It is the engine of the heap pollution waiting at the end of this lesson.',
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
    text: 'Pause for the contrast with chapter 2’s arrays, because the two containers make opposite bets. An array remembers its component type at runtime. The runtime itself refuses a wrong store, with the ArrayStoreException, because the type genuinely lives in the array object. A generic shelf remembers nothing. The runtime store check cannot exist, because there is no argument left to check against. That is why the compiler polices the parameterized world so hard at the doors. Every check the runtime cannot perform must happen before the program runs, or not at all. The array pays for its runtime knowledge with a fixed length. The shelf buys its growth with erasure.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Type erasure',
        def: 'The rule that the compiler removes the type argument when it writes the bytecode. A shelf of Trail and a shelf of Member both become the one class java.util.ArrayList, whose elements are Object references. The JVM never sees the argument.',
      },
      {
        term: 'Raw type',
        def: 'A generic type used with its type argument simply left off — List without its element type. The pre-generics form: legal, warned about, open at every door, and Object at every read.',
      },
      {
        term: 'Unchecked warning',
        def: 'The compiler’s testimony that it is washing its hands. The line will compile, but the type safety the parameterized world would have given you is now yours to guarantee by hand. It is named unchecked because the runtime check cannot exist after erasure.',
      },
      {
        term: 'Boundary cast',
        def: 'The cast the compiler inserts where a value crosses from the erased world of Object into your declared type. The price of a cast-free read is a compiler-written cast in the bytecode.',
      },
      {
        term: 'Compile-time overlay',
        def: 'What generics really are: an extra layer of checking, applied by the compiler on top of pre-generics bytecode. The overlay explains both halves of the honesty — the checks are real, and the machine underneath is unchanged.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Before 2004, the whole language looked like the 2004 shelf. The modern name for that old shape is the **raw type** — the generic shelf with its argument simply left off. The raw form compiles. The compiler recognizes the shelf, reopens the old permissive door, and says its piece in a warning. Every add is accepted, exactly as in the old program. Every read hands back an Object, so every read needs a cast. The raw type is not an error, and it is not a museum piece. It is the compatibility mechanism itself — the shape in which pre-generics code keeps running today. When you meet one, the message is the pinned verdict of the raw world: the 2004 form, accepted with a warning, unsafe by design.',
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
    note: 'The warning is the compiler’s only complaint, and its family name is unchecked: the code is the 2004 shelf wearing a modern badge. At runtime it behaves exactly like the pre-generics program of the first section — byte for byte, it is one.',
  },
  {
    kind: 'para',
    text: 'The craft answer, when raw code is forced on you, is narrow — and it is worth learning early. First, eliminate the warning if you honestly can. Most raw uses are fixable by supplying the argument the declaration was missing. Second, when the raw form is forced on you by old code you cannot change, confine it. Let the rawness live at the boundary, in one small place, and hand the rest of the program a parameterized shelf. Third, if a warning truly cannot be removed and you can prove the line safe, silence it on the narrowest scope that covers the proof. The annotation for the job exists. But a suppressed warning you cannot prove is a lie with the alarm unplugged.',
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
    text: 'THE COMPILER ADDS THE CHECKS; THE JVM FORGETS THE PARAMETER. Both halves are load-bearing. The erased class carries Object, and the compiler inserts the cast at the boundary. So a cast-free read at the desk is a checked cast in the machine. A programmer who believes only the first half is surprised by the erasure verdict. A programmer who believes only the second half treats warnings as noise. Hold both, and every strange generics fact still to come stops being trivia. It becomes consequence: invariance, the wildcard doors, the generic method, the heap pollution. In five-year-old words: a helper checks your bag at the door and writes down your rule. Then the helper forgets the rule, and the box just holds stuff. The checking came first; the forgetting came after. Both are true at once.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The erasure exam lens',
    text: 'Three standing questions ride this section through the OCA and OCP registers. First: what does a shelf print at runtime? Class java.util.ArrayList — argument gone, for every shelf alike, whatever it holds. Second: what does the raw type earn? A warning, never an error, because it is the compatibility door. Third: which failures are found by whom? The parameterized refusal at the desk, the ClassCastException at the read, the raw warning cashed by nobody until a reader pays it. The exam phrasings rotate; those three verdicts do not.',
  },
  {
    kind: 'para',
    text: 'Erasure also explains the two puzzles that close the lesson. Puzzle one: why can a method that totals shelves of trips not simply accept the day-trip shelf? Because the compiler refuses the subtyping that would let an Expedition ride onto a day-trip shelf through the back door. And with erasure there is no runtime net to catch it. Puzzle two: how can one method serve every shelf the club owns? Through the **generic method**, which brings its own type parameter to the door. Both answers live in the producer-consumer board of the next section. The board is easier to read than its reputation suggests.',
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
    text: 'Close the chapter’s first two acts, and the club’s paperwork is complete. Every DayTrip is a Trip. Every Expedition is a Trip. The costs are pinned too. The Kalsubai day trip costs 500 a seat for 12 seats. The Harishchandragad expedition costs 450 a seat for 10 seats, plus the 2,500 base. Now the committee asks the obvious question. Can one method total any shelf of trips, whatever flavor of Trip it holds? And here the parameterized world delivers its first disappointment. Declare the method for a shelf of Trip, and it accepts neither caller. Not the day-trip shelf. Not the expedition shelf. Even though every element on both shelves is a Trip. Strange? The next paragraph explains why.',
  },
  {
    kind: 'para',
    text: 'The refusal has a name, and it needs the name early, because it is not a bug: **invariance**. A shelf of DayTrip is not a shelf of Trip, even though every DayTrip is a Trip. Why? The door again, plus erasure. Imagine the compiler treated the day-trip shelf as a shelf of Trip. Then through that view an Expedition — also a Trip — could ride onto a shelf that promised day trips only. And because the runtime is erased, no runtime check would catch it. Exactly the 2004 world again. Chapter 2’s arrays allowed the subtyping. There, an array of a subtype stands where an array of the supertype is wanted — that is **covariance** — and it paid with the runtime store check. The parameterized shelf cannot pay that way, so it refuses the subtyping outright. The rule is harsh but honest: the same element type at the door, or no deal.',
  },
  {
    kind: 'para',
    text: 'The fix is to weaken the door’s claim — on purpose. A **wildcard** is a question mark standing for some specific type. The caller knows which type; the method does not. Bounded with extends, it means some type that is at least a Trip. A door declared with a List of ? extends Trip therefore accepts a shelf of DayTrip and a shelf of Expedition alike. Both are the two callers from lesson 4.1’s census, and both element types clear the at-least-a-Trip bar. What the door buys on the read side, it pays for on the write side. The compiler cannot know which specific shelf arrived, so it refuses every write through the wildcard. It will not risk putting an Expedition onto a shelf that might hold day trips. The door is a read-only window.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Route a DayTrip shelf and an Expedition shelf through one method with a wildcard',
    steps: [
      'Take the two shelves from lesson 4.1’s trip census: a shelf of DayTrip holding the Kalsubai day trip — 500 a seat, 12 seats. And a shelf of Expedition holding the Harishchandragad expedition — 450 a seat, 10 seats, plus the 2,500 base.',
      'So, write the method once against the producer door: a parameter declared as a List of ? extends Trip. The method reads each element as a Trip and totals the cost. It never needs to know which flavor arrived.',
      'Now, route both shelves through the one method: the day-trip shelf is accepted, because DayTrip is at least a Trip; the expedition shelf is accepted, because Expedition is too. One declaration, both callers, no overloading.',
      'Check the arithmetic: the day-trip shelf totals $500 \\times 12 = 6000$ rupees and the expedition shelf totals $450 \\times 10 + 2500 = 7000$ rupees — the two pinned costs, unchanged by the packaging.',
      'Hence the producer verdict: the wildcard door accepts every producer of trips. It pays for the read side with the write side — nothing can be added through it, not even a Trail, which is not a Trip at all.',
    ],
    answer: 'Both shelves pass the one door: 6,000 rupees from the day-trip shelf, 7,000 from the expedition shelf, 13,000 across the two — with every write through the door refused.',
  },
  {
    kind: 'equation',
    latex: '6000 + 7000 = 13000',
    note: 'The trip-cost census through the wildcard door: the Kalsubai day trip at 500 × 12 and the Harishchandragad expedition at 450 × 10 + 2,500. The same two costs lesson 4.1 pinned, now routed through one parameter.',
  },
  {
    kind: 'figure',
    caption: 'The PECS board. Left — the producer door, declared with a List of ? extends Trip: the shelf of DayTrip and the shelf of Expedition are both accepted. Reading is safe, because every element is at least a Trip. Every write is refused — including a Trail, which is not a Trip at all. Right — the consumer door, declared with a List of ? super DayTrip: the shelf of DayTrip, the shelf of Trip and the shelf of Object are accepted. Writing a DayTrip is safe. Reading yields only Object. The mnemonic strip carries the pinned PECS.',
    svg: jav43PecsSvg(),
  },
  {
    kind: 'para',
    text: 'Flip the bound, and the door flips its trade. A List of ? super DayTrip means some type that is at most DayTrip — a supertype. So the door accepts a shelf of DayTrip, a shelf of Trip, even a shelf of Object. Through this view, a write of a DayTrip is always safe. Whatever the shelf really holds, a day trip qualifies — a DayTrip is a Trip and an Object, so it fits any slot the door could hide. But the read side now pays. The compiler cannot promise more than Object for what comes out. The super door is a write-only chute. The extends door is a read-only window. Each is safe in exactly one direction, and useless in the other.',
  },
  {
    kind: 'para',
    text: 'The two doors earn their mnemonic: **PECS** — Producer Extends, Consumer Super. Say a parameter hands elements to your method. You read from it; it produces for you. Declare it with extends. Say a parameter receives elements from your method. You write into it; it consumes what you make. Declare it with super. The mnemonic is a compression of everything erasure forces: each door keeps only the direction it can prove. And when a parameter must work in both directions — read and write — no wildcard helps at all. The honest tool is a type parameter, which is exactly what the generic method brings to the door.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Wildcard',
        def: 'The question mark standing in a type argument — a door that accepts a whole family of shelves instead of one. Bounded above with extends, or below with super. Left unbounded, it accepts everything and allows nothing.',
      },
      {
        term: 'Bounded wildcard',
        def: 'A wildcard with a bound attached. A List of ? extends Trip admits every shelf whose element type is a subtype of Trip. A List of ? super DayTrip admits every shelf whose element type is a supertype of DayTrip.',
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
        def: 'The rule that a shelf of DayTrip is not a shelf of Trip, even though every DayTrip is a Trip. Parameterized types do not inherit their element subtyping. Chapter 2’s arrays were covariant; generic shelves are invariant.',
      },
      {
        term: 'Generic method',
        def: 'A method that declares its own type parameter, written before the return type. The compiler infers it from the call’s argument, so one declaration serves the trail shelf, the member shelf and every shelf besides — in both directions.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'The generic method is the honest answer when one method must work for every type, reading and writing alike. The declaration is small. The type parameter is written before the return type, and the body is written once against it. The club’s own witness is **firstOf** — a method that returns element 0 of whatever shelf it is handed. Call it with the trail shelf, and it hands back a Trail. Call it with the member shelf, and it hands back a Member. At neither call is a cast written, because the compiler infers the type parameter from the argument and inserts the boundary cast itself. The family of firstOf methods is a compile-time fiction. After erasure there is one method, reading an Object and returning an Object, with the casts living at the call sites.',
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
    note: 'javac picks T from the argument at each call — Trail at the first, Member at the second — and inserts the boundary cast at each call site. Unlike a wildcard door, a generic method may read and write both. Why? Because T names one specific type for the whole call; the door argument and the boundary cast ride on that one fact.',
  },
  {
    kind: 'para',
    text: 'A type parameter can carry bounds of its own. The declaration can say: this type must be a Member and a Permitted signatory. Then the body may call the contract’s method on it. The bounds matter twice. At the desk, they widen what the body may call. After erasure, they decide what the compiled parameter becomes — a census with its own pinned verdict, taken in the closing section. But before that census, the lesson owes you one last trap. It is the lie a cast can tell, and how long the program takes to notice.',
  },
  {
    kind: 'heading',
    text: 'The honesty close — pollution, bounds and the bridge',
  },
  {
    kind: 'para',
    text: 'Picture the club office after closing. One more danger is waiting there — and this one comes from putting the type argument back on, with a cast. Java will let you cast a raw shelf to a parameterized type. The compiler marks the cast unchecked, prints its warning, and emits the cast anyway, because the runtime has no argument to verify against. The cast is a claim the machine cannot check, so the compiler passes the claim through with a note attached. When the claim is false, the falsehood does not surface at the cast. It surfaces later, at an unrelated read, when the compiler’s own inserted boundary cast meets a foreign element. The literature calls the state **heap pollution**, and the name is exact: the shelf is polluted long before anyone falls ill.',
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
    note: 'The variable now claims a shelf of Trail, while the object underneath is the polluted raw shelf holding a Trail and a Member. The cast line compiles with an unchecked warning — that is the whole complaint. The failure waits two more lines: the boundary cast inserted at the read meets Asha the Member and refuses, exactly as the 2004 cast did. The crash is at the read, chapters away from the add.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Heap pollution, defined',
    text: 'A variable of a parameterized type naming an object that is not of that type. The lying cast is the usual cause. The compiler’s warning says unchecked for exactly this reason: no runtime check can exist, because the type argument is erased. The failure, when it comes, is a ClassCastException at an unrelated read: the inserted boundary cast refusing a foreign element. The warning is not noise; it is the only testimony the lie will ever give. In five-year-old words: the box says it holds only red balls. A blue ball sneaks in through a door that checks nothing. It sits quietly for a while. Much later, someone reaches in for a red ball — and out comes the blue one, and everything stops. The door that lied is far away by then.',
  },
  {
    kind: 'para',
    text: 'The closing census has two rows, both pinned. Row one: erasure keeps the first bound. The club’s witness is a method that asks whether a member may lead. Its type parameter is bounded as a Member first and a Permitted signatory second. And it is called with Asha the Guide, who is both. After erasure the parameter is a Member — the first bound, the one the compiler keeps. The contract’s method is reached across by an inserted cast. The craft rule follows directly: order the bounds so the type you need most comes first. Every later bound is crossed to, never stored.',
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
    note: 'Asha is the standing witness of 4.1 and 4.2: a Guide — hence a Member — and a signatory of the Permitted contract. Both bounds hold at the call. The erased signature keeps only Member. The crossing to the contract is a cast the compiler writes for you.',
  },
  {
    kind: 'formula',
    name: 'The erasure census — the first bound wins',
    latex: 'T \\text{ extends Member and Permitted} \\;\\longrightarrow\\; \\text{erasure}(T) = \\text{Member}',
    note: 'A type variable with several bounds erases to its FIRST bound — the one the compiled signature keeps. Order the bounds so the type you need most comes first. Every later bound is reached across by an inserted cast. In five-year-old words: the machine remembers only your first promise, and the second promise is kept by a hidden helper.',
  },
  {
    kind: 'para',
    text: 'Row two of the census repairs a break you cannot see. Say a subclass overrides a method whose parameter came from a parameterized supertype. After erasure, the two signatures disagree. Your override takes a Trail. The erased supertype method takes an Object. On paper the override is no longer an override — polymorphism is broken. The compiler repairs its own mess silently. It emits an extra method with the erased signature, forwarding to your override, cast in hand. The generated method is named a **bridge method**. It is the reason the dispatch verdict of lesson 4.1 still holds inside generic code. A call through the parameterized view crosses the bridge, and it reaches your override every time.',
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
    note: 'The declared override and the erased supertype method have different signatures, so erasure broke the override. The bridge restores it. You never call the bridge by name, and you will never see it in your source. But every polymorphic call through the parameterized view crosses it, cast in hand. This is the bridge method named in the chapter’s census.',
  },
  {
    kind: 'para',
    text: 'The ground is now laid for chapter 6, which receives it directly. The collections the club will use every day — the lists, the sets, the maps — are parameterized types. Every one of them is checked at the door and erased at the machine. The PECS board is how their libraries talk. The generic method is how the club will write its own helpers over them. And the crash this lesson kept meeting — the ClassCastException at the read — is chapter 5’s first exhibit in the exceptions debate. It is an unchecked failure: the compiler neither requires you to catch it nor promises to warn about it. Priced honestly, both ways. One lesson ends; its facts travel.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The honesty, stated plainly',
    text: 'A type argument is a promise between you and the compiler — a promise the runtime never hears. That is not an apology; it is the recorded cost of the 2004 compatibility bet. Once you hold it, every rule stops being trivia and becomes consequence. Invariance, because there is no runtime net. The wildcard doors, because each direction must be provable at the desk. The generic method, because a type parameter names what a wildcard can only bound. The inserted casts, because the bytecode is still 2004 bytecode. The compiler checks; the JVM forgets. Say it in one breath, and generics is yours. In five-year-old words: you make a promise to the checker at the door, and the checker keeps it for you. The box itself never heard the promise. It just holds whatever is inside.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club builds the pinned shelves — the trail shelf with its 3 trails and the member shelf with its 5 members. At runtime, the program asks each shelf what its class is. What does the program print for the two shelves?',
        options: [
          'Two different classes — each shelf’s runtime class names its own type argument',
          'The same class for both — java.util.ArrayList — because the type argument is erased',
          'The class Object for both — erasure erases the whole shelf down to the root type',
          'Trail for one and Member for the other — the runtime asks the elements what they are',
          'Nothing — the program refuses to run when two parameterized shelves are printed',
        ],
        answer: 1,
        explain: 'The pinned ERASURE VERDICT: both prints read class java.util.ArrayList. The compiler checked two different types, but the JVM never sees the type argument. So both shelves share one erased runtime class. Option 0 fails because no runtime class ever carries the argument; the argument is a compile-time label. Option 2 fails because erasure removes the type argument, not the shelf class — the ArrayList survives, and only its slots carry Object. Option 3 fails because the runtime never asks the elements; a shelf with nothing on it still prints java.util.ArrayList. Option 4 fails because two parameterized shelves coexist without complaint; the shared class is the surprise, not a refusal.',
      },
      {
        q: 'A programmer writes one line. It adds Asha — a Member — to the trail shelf, which is declared as an ArrayList of Trail. What verdict does the toolchain deliver?',
        options: [
          'It compiles and runs; the ClassCastException arrives later, at the read',
          'It compiles, but only with an unchecked warning, like the raw type',
          'It compiles and silently stores Asha as if she were a Trail',
          'It never compiles — the refusal message names the type at the line',
          'It compiles and throws at the add line, when the shelf runs out of room',
        ],
        answer: 3,
        explain: 'The pinned refusal: an add of a Member to a shelf of Trail never compiles. The message reads no suitable method found for add(Member), naming the type at the line — so the bug dies at the desk. Option 0 describes the 2004 shelf of Object, where the add was accepted and a reader’s cast paid the price. Option 1 describes the raw type, which accepts every add and pays only a warning. Option 2 fails because no conversion happens. A Member is never a Trail. The club’s trails and members are unrelated families, and a Trail is not even a Trip. Option 4 fails twice over: shelves grow instead of refusing, and this refusal happens at compile time anyway.',
      },
      {
        q: 'The raw type is the pre-generics form, kept alive inside the modern compiler. It is a List declared with no type argument at all. Which sentence states its pinned verdict honestly?',
        options: [
          'It is illegal since Java 5 — the compiler refuses raw declarations outright',
          'It compiles and is fully type-safe — the compiler still checks every add',
          'It compiles cleanly with no message at all — the compiler simply ignores it',
          'It compiles with a warning — every add is accepted, but reads need no cast',
          'It compiles with a warning — every add is accepted, and every read needs a cast',
        ],
        answer: 4,
        explain: 'The pinned verdict of the raw world: it compiles with a WARNING — the 2004 deal under a modern compiler. The raw door checks nothing, so every add is accepted, Trail or Member alike. And because the raw shelf can promise only Object, every read needs a cast. Option 0 fails because raw types are legal — they are how pre-2004 code keeps running. Option 1 fails because the warning exists precisely because the checks are gone. Option 2 fails because the compiler does speak — the unchecked warning is its testimony. Option 3 is half right and wholly wrong: the read side of the raw shelf hands back Object, so the cast is yours to write.',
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
        explain: 'The pinned wildcard census: a List of ? extends Trip accepts a List of DayTrip AND a List of Expedition — the producer side. Both element types are at least Trip, so reads are safe and writes are refused. Option 1 is the consumer door: it accepts shelves whose element type is a supertype of DayTrip. That means the DayTrip shelf itself, a Trip shelf, an Object shelf. So the Expedition shelf is refused. Option 2 fails because parameterized types are invariant: a shelf of DayTrip is not a shelf of Trip, so the honest-sounding parameter refuses both callers. Option 3 is true but is the wrong answer: a raw List accepts everything, paying with the warning and the casts — the door this lesson retired. Option 4 fails because the Expedition shelf holds a sibling of DayTrip, not a subtype — only DayTrip’s own family fits that door.',
      },
      {
        q: 'Here is the heap-pollution program. A raw shelf takes a Trail, then a Member. A lying cast then claims the raw shelf as a shelf of Trail. Where does the failure finally surface?',
        options: [
          'At the cast — the runtime checks the claim and refuses it there',
          'Later, at an unrelated read — the compiler’s inserted boundary cast meets the Member and throws',
          'Never — the erased shelf carries Object, so every read succeeds',
          'At the second add — the raw shelf refuses a Member once a Trail is aboard',
          'At compile time — the compiler refuses the lying cast outright',
        ],
        answer: 1,
        explain: 'The pinned pollution verdict: the cast to a parameterized type is unchecked — the runtime has no type argument to verify. So the lie compiles with a warning, and it detonates later, when the boundary cast inserted at a read meets the Member in that slot. The verdict is a ClassCastException at the read, away from the crime. Option 0 fails because that runtime check cannot exist after erasure. Option 2 fails because the inserted cast at the read is real, and it fails on the foreign element. Option 3 fails because the raw door checks nothing — the Member goes on without complaint. Option 4 fails because the compiler’s only answer to the lying cast is the warning; the cast is legal bytecode, and that is the whole problem.',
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
            q: 'The club runs the erasure-verdict program. The 3-trail shelf and the 5-member shelf are each asked, at runtime, what class they are. Predict both printouts. Then say what the compiler knows that the runtime does not.',
            solution: [
              'Take the two declarations of the pinned census: a trail shelf built for the 3 trails — Kalsubai at 1,646 m, Harishchandragad at 1,422 m and Rajgad at 1,318 m. And a member shelf built for the 5 members of the roster.',
              'So, ask each shelf its class at runtime. Both questions reach the same erased machinery, because the type argument never left the compiler’s desk.',
              'Now, read the verdict: both printouts say class java.util.ArrayList — one runtime class for two differently checked shelves.',
              'Check the split of knowledge: the compiler refused the Member at the trail door and typed every read. The runtime knows only the erased class, and the Trail-ness is nowhere in the bytecode.',
              'Hence the two-sided honesty: the checks are real but compile-time only — the JVM never sees the type argument.',
            ],
            answer: 'Both shelves print class java.util.ArrayList — the type argument is erased. The compiler knows the difference; the runtime does not, and cannot.',
          },
          {
            q: 'A new volunteer writes a line that adds Bala — a Member — to the trail shelf. What verdict does the toolchain deliver, and in what words? And how does that verdict compare with the same line on a 2004 shelf of Object?',
            solution: [
              'Take the door in question: the trail shelf is declared with the Trail type argument. Its add accepts trails, and trails only.',
              'So, the compiler refuses the line before any program runs, and the pinned message names the type at the line: no suitable method found for add(Member).',
              'Now, compare the eras: on the 2004 shelf of Object the same line compiled without a murmur — a Member is an Object. The failure waited for a reader’s cast: a ClassCastException at the read.',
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
            q: 'Read the boundary cast. The trail shelf holds the 3 trails in order — Kalsubai, Harishchandragad, Rajgad. What does a read of slot 0 hand back? What does the erased class actually return? And who writes the cast that reconciles the two?',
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
              'So, declare the method against the producer door — a List of ? extends Trip. It accepts the shelf of DayTrip and the shelf of Expedition alike, reading each element as a Trip.',
              'Now, route both shelves through it: the day-trip shelf totals 6,000 rupees and the expedition shelf totals 7,000 rupees — one method, both callers, no overloading.',
              'Check the census across both shelves: 6,000 + 7,000 = 13,000 — the two trip costs lesson 4.1 pinned, unchanged by the packaging.',
              'Hence the PECS verdict: the producer door buys every Trip-producing shelf and pays for the read side with the write side — no adds are possible through it.',
            ],
            answer: '6,000 rupees from the day-trip shelf, 7,000 from the expedition shelf, 13,000 across both — through one producer door, with every write through the door refused.',
          },
          {
            q: 'The generic-method walk. The club declares a static generic method with its own type parameter — the firstOf method, which returns element 0 of whatever shelf it is given. Walk the two calls: the 3-trail shelf and the 5-member shelf. Who infers the type, and where is the cast?',
            solution: [
              'Take the declaration: the type parameter is written before the return type, so the method is one declaration for a whole family of calls, not one per shelf.',
              'So, call it with the 3-trail shelf: the compiler infers Trail from the argument, because the shelf is a shelf of Trail. The call site hands back a Trail with no cast written.',
              'Now, call it with the 5-member shelf: the same declaration serves, the compiler infers Member, and again no cast is written at the desk.',
              'Check the erasure beneath: the compiled method is the single erased form, and it reads an Object. Each call site carries the compiler-inserted boundary cast — Trail at one, Member at the other.',
              'Hence the census: inference at the call, the cast at the boundary, and one declaration serving every shelf the club owns.',
            ],
            answer: 'The compiler infers the type from the argument — Trail for the trail shelf, Member for the member shelf — and the cast lives at the boundary, inserted by the compiler at each call site.',
            figures: [
              {
                caption: 'The generic-method walk. One declaration — the type parameter written before the return type — serves both shelves. The call with the 3-trail shelf infers Trail; the call with the 5-member shelf infers Member; each call site carries the compiler-inserted boundary cast. Under erasure the method is a single erased form that reads an Object; the family of methods is a compile-time fiction.',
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
            q: 'The heap-pollution trace. A raw shelf takes the Kalsubai Trail, and then Asha the Member. A lying cast then claims the raw shelf as a shelf of Trail. Trace every verdict — each add, the cast, and both reads. Then say exactly where the failure surfaces, and why.',
            solution: [
              'Take the raw shelf first: the raw door checks nothing, so the add of the Kalsubai Trail and the add of Asha the Member are both accepted without complaint — the second add is the crime.',
              'So, the lying cast compiles — but only with a warning. The cast to a parameterized type is unchecked, because the runtime has no type argument to verify against.',
              'Now, read slot 0: the compiler’s inserted boundary cast to Trail runs against the Kalsubai Trail and survives — by luck, not by check.',
              'Check the read of slot 1: the same inserted cast meets Asha the Member and refuses — the ClassCastException surfaces here, at the read, lines away from the add that armed it.',
              'Hence the pinned pollution verdict: the lie that compiles — the warning is the only complaint, and the crash lands on an innocent reader.',
            ],
            answer: 'Both adds accepted; the cast compiles with an unchecked warning; read 0 survives by luck; read 1 throws the ClassCastException — at the read, far from the crime, because the inserted boundary cast meets the Member.',
            figures: [
              {
                caption: 'The heap-pollution timeline. Five lines of the program, left to right: the raw shelf accepts the Kalsubai Trail (honest), and then Asha the Member (the crime). The lying cast claims a shelf of Trail and earns only an unchecked warning. Read 0 survives by luck. Read 1 detonates, where the inserted cast meets the Member. The failure lands at the read, two lines and one cast away from the add that armed it.',
                svg: jav43PollutionSvg(),
              },
            ],
          },
          {
            q: 'The erasure census, both rows. First: a generic method declares its type parameter with two bounds — the Member class first, then the Permitted contract. It is called with Asha the Guide. Which bound survives erasure, and how is the contract’s method reached? Second: a TrailShelf subclass overrides the add of its parameterized Shelf superclass. What does the compiler emit to repair the override, and what is it called?',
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
    text: 'The Unit Census — Four Lessons, One Trail',
  },
  {
    kind: 'para',
    text: 'The Sahyadri Trek Club in Pune has climbed a long trail this month. Unit 4 had three teaching lessons. This review is the fourth. Together they tell one story: the club roster grew its type machinery. A type is the label that says what a thing is. The compiler is the helper that checks those labels before the program runs. The JVM is the machine that runs it after. Lesson 4.1 traced the CHAIN. The class Guide extends Member — one family line. The child constructor — the birth door of a class — hands its arguments up through super(...) FIRST. Then the re-priced override answers on dispatch. Lesson 4.2 wrote the CONTRACTS. Two interfaces — the club’s own Permitted and Refundable. They arrived with defaults, a diamond that must be resolved, a functional census and a sealed gate. Lesson 4.3 opened the TYPE PARAMETERS. The compiler checks. The JVM forgets. That honest forgetting is called **type erasure**, and it closes the unit. This review recites the census. It walks the concept map edge by edge. It drills the exam craft. Then it stops at the doorstep of chapter 5.',
  },
  {
    kind: 'para',
    text: 'The review runs in four moves, and the order is the pedagogy. First comes the census. Every lesson recites with its pinned witnesses — the specific numbers the unit verified. Anything unfamiliar gets flagged for a re-read. Second comes the concept map. The lessons are drawn as stations on one trail, then walked edge by edge. Why? Because the connections are the curriculum. Third comes the exam craft. This unit is tested by three question shapes — predict-the-output, find-the-bug and recognition trivia. Each gets its own worked chain. Fourth come the plan and the doorstep. A five-day schedule makes the unit permanent. And the census of chapter 5 waits on the other side. Read with a pencil. Every number below is one the unit already printed. So read slowly. Say each number out loud. If one feels new, the unit has a lesson for it.',
  },
  {
    kind: 'para',
    text: 'Lesson 4.1 taught the chain. The roster grew its first subtype — class Guide extends Member. The 2 of 5 tier-G members, Asha and Esha, became Guide objects. One bloodline carries the whole census. The constructor chain is pinned rung by rung. The Guide door takes five facts — name Asha, age 34, city Pune, fee 2,400 and km 412. Its first move hands them up. The tier letter G is inserted by the door itself. So the parent’s six fields are set before the child body runs. Only then does the Guide body add leadCount 3. The override — the child’s own re-priced answer to a parent method — re-prices the parent contract. annualFee now answers at 20 percent off: $2,400 × 0.8 = 1,920$, for Asha and Esha both. And the dispatch verdict is the unit’s first emblem. A Member variable holding a Guide answers the annualFee call with 1,920. The actual object decides — dynamic dispatch. Never the parent’s 2,400.',
  },
  {
    kind: 'para',
    text: 'The same lesson closed the shape and the guards. First the abstract walk. abstract class Trip declares an abstract cost — a shape without a body. A shape without a body cannot be born. So Trip refuses instantiation. DayTrip fills the shape with fee × seats. The Kalsubai day trip computes 500 × 12 = 6,000. Expedition adds the 2,500 base. The Harishchandragad run computes 450 × 10 + 2,500 = 7,000. Then overriding met overloading, and the census drew the line. The SAME signature re-prices the parent contract. A DIFFERENT signature adds a new door — an overload. The @Override annotation turns a typo into a compile error, not a silent new method. instanceof asks before the checked downcast, refusing the ClassCastException at the gate. The equals craft calls super.equals FIRST, then adds the Guide fields. And the protected level — visible to the subclass and the package — finally had its reason.',
  },
  {
    kind: 'para',
    text: 'Lesson 4.2 wrote the contracts. The club’s interface census is TWO. Permitted carries the single promise canLead(). Refundable carries the refund policy. The implements walk cashed the chapter 1 bet in code: class Guide extends Member implements Permitted. One bloodline, many contracts. On the roster the Guide keeps 2 contracts. The ordinary Trekker keeps Refundable only. Interface methods are implicitly public abstract. Interface fields are implicitly public static final. The club’s MAX_SEATS = 24 is declared in the contract. It is a constant whether or not the words are written. The default method solved the Java 8 evolution problem. A default method is a body the interface itself lends to every implementor. So a published interface could finally gain a method without breaking every implementor. The club’s witness is pinned. refundPercent returns 100 when the cancellation comes more than seven days out. It returns 50 otherwise. So eight days refunds in full, and three days refunds half.',
  },
  {
    kind: 'para',
    text: 'The diamond and the gates closed that lesson. Two interfaces both defaulting refundPercent form a diamond. The compiler refuses the ambiguity outright. The implementing class MUST override — either picking its own body or delegating through the interface’s own name, Refundable.super.refundPercent. The functional census counts exactly one abstract method. Runnable, Comparator and the club’s own Permitted are the standing examples. @FunctionalInterface lets the compiler verify it. And the sealed gate is Java 17’s census of subtypes: sealed interface Permitted permits Guide, Trekker. The subtypes are enumerated at the declaration. So a surprise subclass is refused at compile time. Last came the abstract-class-versus-interface census. State and one bloodline on one side. No state, many contracts and defaults on the other.',
  },
  {
    kind: 'para',
    text: 'Lesson 4.3 opened the type parameters with the club’s two shelves. A type parameter is the tag on the shelf that names what it carries. One shelf is an ArrayList of Trail. It holds 3 trails — Kalsubai, Harishchandragad and Rajgad. The other is an ArrayList of Member. It holds all 5. The compiler knows the difference. Adding a Member to the trail shelf never compiles. The error names the type at the line. Then came the unit’s second emblem, the erasure verdict. Ask both shelves for their class at runtime. They both print java.util.ArrayList. The type argument is erased. The JVM never sees the Trail-ness or the Member-ness. The two-sided honesty carries the whole lesson. The COMPILER adds the checks and inserts the cast at each read boundary. The JVM forgets the parameter and carries Object.',
  },
  {
    kind: 'para',
    text: 'The honesty close walked the borders. The raw type is the pre-generics 2004 form. It compiles with a WARNING. Every add is accepted. Every read needs a hand-written cast. The door is unguarded. The wildcards’ PECS census draws the direction: Producer Extends, Consumer Super. A wildcard is a question-mark tag that opens one method to many shelf types. An extends wildcard reads. So one method accepts a List of DayTrip and a List of Expedition alike. A super wildcard writes. The generic method declares its own type parameter before the return type. Called with the List of Trail, it returns a Trail with no cast. The heap pollution names the lying cast. A cast to a List of Trail on a raw list deceives the compiler. The pollution surfaces later, at an unrelated read. And the erasure census keeps the honesty technical. Erasure keeps the first bound. The bridge method keeps the overriding honest. Chapter 6’s collections receive this ground.',
  },
  {
    kind: 'para',
    text: 'A unit this dense needs its borders named. Otherwise it seems to own things it merely borrows. The Object-Oriented Programming volume on this shelf owns the IDEAS — inheritance, polymorphism, interfaces as concepts. It is cross-referenced at every door. This chapter owns the JAVA of them, and it said so at every turn. Chapter 1’s bet was cashed here in code, exactly as promised. Single inheritance carries the heavy structure. Interfaces carry the multiple roles. Chapter 3’s constructor census and equals craft rode every walk. The ladder gained its parent rungs, and super.equals kept the contract down the hierarchy. Chapter 6’s collections will receive the generics ground. The exam registers ride the same rails. The OCA and OCP ask the constructor-order and dispatch predictions, the default-method diamond questions and the erasure trivia. The AP CS A inheritance units examine exactly this census.',
  },
  {
    kind: 'para',
    text: 'The unit’s arithmetic never left the standing world. The census deserves one recital together. The five fees the ch.2 roster pinned still stand: 2,400, 1,800, 2,000, 1,800 and 2,400. The type machinery re-priced only the two tier-G members. 2,400 × 0.8 = 1,920 each. The discount sum is 3,840. The trails kept their facts. Kalsubai stands 1,646 metres with a 500 fee. Harishchandragad stands 1,422 with a 450 fee. Rajgad stands 1,318 with a 400 fee. The abstract Trip census priced two of them. The day trip computes 500 × 12 = 6,000. The expedition computes 450 × 10 + 2,500 = 7,000. The census totals 13,000. The refund windows added their own pair: 100 and 50. The sealed gate added its own list: permits Guide and Trekker. The shelves added their sizes: 3 trails and 5 members. Every number this review recites is one of those. None of them is new. That is exactly the point of a review. Can you say each number before you read it? Try it. The misses are the map of what to re-read.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The whole unit in one sentence',
    text: 'Formal words first: a type says what its objects promise, and Java enforces the promise at the moment it can. The chain enforces it at birth. Dispatch enforces it at the call. The interface enforces it at the contract. Generics enforce it at the compile — and the runtime forgets only what the compiler already verified. Ask of any line in the unit: who enforces this promise, and when? The answer places the line on the map, and the map is next. In five-year-old words: every Java fact wears a promise bracelet. Someone always checks the bracelet. The birth door checks it. The method call checks it. The contract checks it. The compiler checks it — and then forgets, because its job is done.',
  },
  {
    kind: 'table',
    caption: 'The unit census at a glance — four lessons, one trail, every witness pinned.',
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
    note: 'The abstract Trip census: the day trip is fee × seats — Kalsubai at 500 × 12 = 6,000. The expedition adds the 2,500 base — Harishchandragad at 450 × 10 + 2,500 = 7,000. The two priced trips total 13,000 for the unit.',
  },
  {
    kind: 'derivation',
    title: 'The guide discount, worked out',
    statement: 'Both guides renew through the tier’s 20 percent discount. This is the unit’s arithmetic, run once, honestly.',
    steps: [
      { label: 'the parent fee', formula: '2400', explanation: 'The tier-G roster price — the fee field both Asha and Esha carry. The parent’s constructor sets it before the child body runs.' },
      { label: 'the discount', formula: '2400 × 0.8', explanation: 'A 20 percent discount is a multiplier of 0.8. The override re-prices the parent’s contract on the annual fee.' },
      { label: 'one guide', formula: '1920', explanation: 'The pinned verdict: 2,400 × 0.8 = 1,920. Asha’s call and Esha’s call answer the same.' },
      { label: 'both guides', formula: '1920 + 1920 = 3840', explanation: 'The discount census the review pins. The two discounted fees together sum to 3,840.' },
    ],
    result: 'Each guide pays 1,920 — that is 2,400 × 0.8 — and the discount sum for the club’s two guides is 3,840.',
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
      { term: 'unit census', def: 'The recital of a unit’s lessons as one counted list. Here it is 3 content seats plus this review, on the arc the chain → the contracts → the type parameters.' },
      { term: 'constructor chain', def: 'The rule that a child constructor’s first move hands its arguments up through super(...). The parent’s fields are set before the child’s body runs.' },
      { term: 'dynamic dispatch', def: 'The rule that a method call through a variable consults the ACTUAL object on the heap, not the variable’s declared type. The Guide override answers through a Member variable.' },
      { term: 'diamond of defaults', def: 'The shape formed when two interfaces both offer a default method with one signature. The implementing class must override, or the compiler refuses the ambiguity.' },
      { term: 'functional interface', def: 'An interface with exactly one abstract method — Runnable, Comparator, the club’s own Permitted. The @FunctionalInterface annotation lets the compiler verify it.' },
      { term: 'sealed interface', def: 'An interface whose permitted subtypes are enumerated at the declaration — permits Guide, Trekker. An unlisted implementor is refused at compile time (Java 17).' },
      { term: 'type erasure', def: 'The honesty that the compiler checks the type argument and the runtime drops it. Both parameterized lists are java.util.ArrayList at runtime, carrying Object.' },
      { term: 'PECS', def: 'Producer Extends, Consumer Super — the wildcard mnemonic. An extends wildcard reads from a structure. A super wildcard writes into it.' },
      { term: 'heap pollution', def: 'The state where a variable’s declared type does not match the object it names. Born of a lying cast to a parameterized type on a raw list, it surfaces as a ClassCastException far from the crime.' },
      { term: 'abstract class', def: 'A class that declares at least one method without a body — a shape its children must fill. It cannot be born directly, so Trip exists only as DayTrip and Expedition.' },
      { term: 'the raw type', def: 'The pre-generics 2004 form — a shelf with no type argument. It compiles with a warning, accepts every add, and needs a hand-written cast on every read.' },
      { term: 'bridge method', def: 'The synthetic method the compiler generates so a generic override still dispatches correctly after erasure. It keeps the overriding honest under the forgetting.' },
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. Retell the type journey, station by station',
    steps: [
      'Take the census as a trail walk. The unit opened with the chain — class Guide extends Member — and its first law, super(...) FIRST. The parent’s fields are set before the child body runs. The ch.3 ladder gained its parent rungs.',
      'So, station one’s witnesses. 2 of 5 members are Guides. The door hands five facts up and inserts the tier letter G. The Guide body then adds leadCount 3. The re-priced annualFee answers 1,920 on both guides — the discount sum 3,840. The abstract Trip census fills its two children: DayTrip at 6,000 and Expedition at 7,000, totalling 13,000.',
      'Now, station two — the contracts. Two interfaces: Permitted with canLead() and Refundable with the default refundPercent. The implements walk gives the Guide 2 contracts and the ordinary Trekker 1. The refund verdicts pin at 100 for eight days and 50 for three. The diamond of defaults must be overridden. The functional census counts one abstract method. And the sealed gate permits Guide and Trekker, refusing the surprise subclass at compile time.',
      'Check station three — the type parameters. The compiler knows a shelf of 3 Trail objects from a shelf of 5 Member objects, and it refuses the wrong add at the line. Then the JVM forgets the parameter — both shelves print java.util.ArrayList at runtime. The raw form warns. PECS directs the wildcards. The generic method declares its own type parameter. And the heap pollution names the lying cast.',
      'Hence the journey in one breath. One bloodline carries many contracts, checked at compile time and honest about the erasure. That is the type-machinery census this review keeps returning to.',
    ],
    answer: 'The arc recited. The chain: super first, 1,920 both, the discount sum 3,840, the trip census 13,000. The contracts: 2 interfaces, refund 100 and 50, the diamond overridden, permits Guide and Trekker. The type parameters: the compiler checks, the JVM forgets, both java.util.ArrayList.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The review’s three temptations',
    text: 'Reciting a census is not knowing it. Watch for the three temptations. One: nodding at “the compiler checks, the JVM forgets” without seeing the two shelves print the same class. The erasure verdict is a printed line, not a slogan. Two: calling the default method “a concrete method on an interface”. That misses both the Java 8 evolution problem it solved and the diamond it created. Three: treating generics as a collections feature. It is a COMPILER feature. The collections merely consume it. That is why the wrong add is refused at the line, and the raw form only warns. Every one of these collapses an active law into a phrase. The exam tests the law, not the phrase. In five-year-old words: do not just say the magic words. Point at the place where the words come true. The exam will ask you to point.',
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
    text: 'The map’s first edge runs class → extends. A class is a blueprint — the drawing every object is built from. It is chapter 3’s census. And extends opens ONE bloodline. The child inherits the parent’s fields and methods. The private fields come along too, but they are not directly reachable. So the Guide carries the member census without rewriting it. The bloodline’s first law is the parent rungs. The child constructor’s first move is super(...). It hands the arguments up, so the parent’s fields are set before the child’s body runs. The ch.3 ladder extended upward. The second edge runs extends → overriding. The parent’s promise may be re-priced, but only under the SAME signature. annualFee must keep the same empty parameter list. A different signature re-prices nothing. It only adds a new door — an overload. @Override guards the edge. It asks the compiler to verify the signature truly matches, turning a typo into a compile error.',
  },
  {
    kind: 'para',
    text: 'The third edge runs overriding → dispatch, and it is the unit’s first emblem. A parent variable may name a child object. A Member variable can hold a Guide. When the call goes out, the ACTUAL object decides which body answers. The annualFee call returns 1,920 — the Guide override. Never the parent’s 2,400. This is dynamic dispatch, and it is why the abstract shape works at all. abstract class Trip declares cost without a body; instantiation is refused. Each child fills the shape its own way. DayTrip computes 500 × 12 = 6,000. Expedition computes 450 × 10 + 2,500 = 7,000. And one variable of type Trip carries either. It dispatches every call to the actual trip on the heap. One variable, many possible bodies — that is the whole trick. The fourth edge, dispatch → the abstract shape, closes the loop. The promise is declared in the parent. The body is chosen by the object.',
  },
  {
    kind: 'para',
    text: 'The fifth edge crosses from the bloodline to the contracts: the interfaces. Java allows only ONE extends clause. But implements may be plural — class Guide extends Member implements Permitted, Refundable. Many contracts on one bloodline: the ch.1 bet cashed in code. The contracts carry no state. State is the fields an object carries — and a contract carries none. Their methods are implicitly public abstract. Their fields are implicitly public static final — MAX_SEATS = 24, a constant whether or not the words are written. And since Java 8 they may carry default bodies. That is the evolution solution: a published interface can grow without breaking its implementors. But two interfaces both defaulting one signature form the diamond of defaults — the sixth edge. The class MUST override, picking a body or delegating through the interface’s own name. Otherwise the compiler refuses the ambiguity. The seventh edge closes the census of subtypes: the sealed gate. sealed interface Permitted permits Guide, Trekker. The subtypes are enumerated at the declaration, and the surprise subclass is refused at compile time.',
  },
  {
    kind: 'para',
    text: 'The eighth edge crosses from types to type parameters: the shelf that says what it carries. An ArrayList of Trail holds 3 trails — Kalsubai, Harishchandragad, Rajgad. An ArrayList of Member holds all 5. The compiler knows the difference and refuses the wrong add at the line. The ninth edge is the two-sided honesty: the compiler checks, and the JVM forgets. Ask both shelves at runtime. They name java.util.ArrayList. The type argument is erased, and the erased class carries Object. The compiler inserts the cast at each read boundary. The raw form keeps the pre-generics 2004 door open, with a warning. PECS directs the wildcards by direction: extends reads, super writes. The generic method declares its own type parameter before the return type. And the heap pollution names the lying cast that stores a ClassCastException for a later, unrelated read. The map ends where the unit ends. At the compiler’s desk, where every check happened. And on the heap, where the object — never the variable — answered every call.',
  },
  {
    kind: 'table',
    caption: 'The concept map redrawn as a table — the law each seat taught, with its pinned witness.',
    head: ['Seat', 'The law it taught', 'The pinned witness'],
    rows: [
      ['4.1', 'A child is born through its parent first — super’s rungs, the override’s signature, the object’s dispatch. The abstract shape declares; the child fills.', 'super first · leadCount 3 · 1,920 both guides · the discount sum 3,840 · dispatch 1,920 not 2,400 · DayTrip 6,000 / Expedition 7,000 · the trip census 13,000'],
      ['4.2', 'One bloodline, many contracts — defaults for evolution, the diamond resolved explicitly, the functional census verified, the subtypes enumerated', '2 interfaces · refundPercent(8) = 100 / (3) = 50 · the diamond must be overridden · one abstract method · sealed permits Guide, Trekker · MAX_SEATS = 24'],
      ['4.3', 'The compiler checks what the shelf carries, and the JVM forgets it — the two-sided honesty, with the wildcards directed and the raw form warned', '3 trails · 5 members · both java.util.ArrayList at runtime · the 2004 raw warning · PECS · the generic method · the heap pollution'],
      ['4.R', 'The spine holds, and the trail continues into failure, files and wiring', 'the census recited · the map redrawn · the craft drilled · the doorstep named'],
    ],
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The spine, as one law',
    text: 'Every lesson of unit 4 reduces to one question: WHO enforces the type’s promise, and WHEN? The chain enforces it at birth — super first. Dispatch enforces it at the call — the actual object answers. The interface enforces it at the contract — the class must keep it, and the diamond must be resolved. Generics enforce it at the compile — then honestly forget it at runtime. Prove it on any witness. The 1,920 fee is the promise re-priced. The 100-or-50 refund is the promise carried by default. The erased class is the promise kept where only the compiler could keep it. When an exam question looks unfamiliar, ask who enforces the promise. The answer places the question on the map. In five-year-old words: every promise in this unit has a grown-up who checks it. Find the grown-up. Find the moment of the check. Then the question is easy.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The contract’s two birthdays',
    text: 'The interface has two birthdays in the Java timeline, and both are pinned. The first birthday: 2014. Java 8 shipped the default method. The evolution problem was solved — a published interface finally allowed to grow without breaking every implementor. The price was the diamond that must now be resolved. The second birthday: Java 17. The sealed gate shipped the other direction. Not growth but closure — the subtypes enumerated at the declaration, permits Guide and Trekker. The surprise implementor is refused before the program ever runs. Between the two birthdays the contract learned to evolve AND to close. The club’s two contracts carry one each: Refundable the default, Permitted the permits list. In five-year-old words: one birthday said the contract may grow up. The other said the contract may also lock its gate. Both birthdays live in Java today.',
  },
  {
    kind: 'para',
    text: 'The map is also the exam. A predict-the-output question is the map walked in time. The chain edge is printed line by line. The dispatch edge is answered at the call. The default edge is priced at the boundary. A find-the-bug question is the map with one edge cut. The override edge severed by a typo. The diamond edge left unresolved. The type-parameter edge unguarded by the raw form. And the recognition questions simply ask you to name an edge: override or overload, extends or super. The exam gives you the program. You supply the map. This is why the review walks the map before the craft. The strategies that follow are all one strategy — find the edge, and check its law.',
  },
  {
    kind: 'heading',
    text: 'The Exam Craft — the Three Question Shapes',
  },
  {
    kind: 'para',
    text: 'This unit’s exams ask in three shapes. The **predict-the-output** question prints a program and demands its exact output. This unit’s signatures are the constructor order with super and a static counter, the dispatch through a parent variable, and the default method’s verdict. The **find-the-bug** question plants one broken law and asks you to name it and repair it. This unit’s plants are the override typo without @Override, the missing diamond override, and the raw type. The **recognition trivia** question hands you a line and asks you to classify it. Override versus overload turns on the signature. Extends versus super turns on the direction. The OCA and OCP registers ask exactly these shapes — the constructor-order predictions, the default-method diamond, the erasure and raw-type trivia. The AP CS A inheritance units ride the same rails. Three worked chains follow, one per shape, each taken cold. Cold means no notes and no peeking — just you and the code.',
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
    title: 'Illustration 2. Predict a dispatch output, cold',
    steps: [
      'Take the question cold, the way an exam room demands. One line constructs the Guide with Esha’s five facts — name Esha, age 31, city Delhi, fee 2,400, km 301 — and assigns it to a Member variable. A second constructs Bala, an ordinary trekker, with his five facts. Two calls then print the annual fee through each variable. Predict both lines before reading on.',
      'So, the first call. The variable’s declared type is Member. But the ACTUAL object on the heap is a Guide. Dynamic dispatch consults the object. So the Guide override answers: 2,400 × 0.8 = 1,920.',
      'Now, the second call. Bala’s object is an ordinary Member. No Guide override exists for it. So the parent’s body answers with his own fee: 1,800.',
      'Check the trap the distractors are built from. The declared type never answers anything — only an object can. The parent body is reachable, but only through an object that IS a plain Member. That is exactly what Bala’s is.',
      'Hence the two printed lines: 1,920, then 1,800. The dispatch verdict and the honest default in one program. It is the object, never the variable, that decides.',
    ],
    answer: '1,920 — the Guide override answering through the Member variable — then 1,800 — Bala’s own fee from the parent body. The actual object decides both calls.',
  },
  {
    kind: 'para',
    text: 'The find-the-bug shape is won by naming laws, not by staring at characters. This unit planted three bugs worth knowing cold, and all three appeared in the seat lessons. Bug one: the override typo without @Override. A mistyped name compiles as a silent new method, while dispatch quietly answers the parent price. Bug two: the missing diamond override. Two interfaces both defaulting one signature, the class overriding neither — the compiler refuses the ambiguity outright. Bug three: the raw type. The 2004 form compiles with a warning, accepts every add, and needs a hand-written cast on every read. Each is a broken verification with a one-line repair. The exam asks for both: the name of the law and the fix. Stare less, name more — that is the whole craft. Illustration 3 audits all three in one chain.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Find the bug — three quick audits',
    steps: [
      'Take the three standing plants one at a time. Plant one: a Guide override mistyped — annualfee with a lowercase f — and written without @Override. Plant two: a class implementing two interfaces that BOTH default refundPercent, overriding neither. Plant three: a raw shelf of trails, the 2004 form.',
      'So, the first audit names the law. An override must match the parent’s signature exactly. The typo does not, so it is a silent NEW method. The dispatch verdict breaks: a Member variable’s annualFee now answers the parent’s 2,400, not the Guide’s 1,920. The repair is @Override. The annotation asks the compiler to verify, and the typo becomes a compile error.',
      'Now, the second audit names the diamond. Two defaults for one signature and no override — the compiler refuses the ambiguity outright, and the program does not compile. The repair is the override itself. The class picks a body or delegates through the interface’s own name, Refundable.super.refundPercent.',
      'Check the third audit names the raw form. The unparameterized shelf compiles with a WARNING. It accepts every add — trail or member alike. Every read needs a hand-written cast, and the ClassCastException waits for whichever read meets the wrong element. The repair is the parameterized form. It hands the checks back to the compiler and the casts back to its insertion.',
      'Hence the pattern across all three. Each bug is a broken verification — the unverified override, the unresolved diamond, the unguarded shelf. Find-the-bug questions are won by naming which law each line relies on, then checking it.',
    ],
    answer: 'The typo: @Override to verify — otherwise the parent’s 2,400 answers. The diamond: the override or delegation, or nothing compiles. The raw type: the parameterized form — three plants, three repairs.',
  },
  {
    kind: 'para',
    text: 'The recognition trivia shape is the fastest points in the unit if the censuses are yours. It is the slowest if they are not. Two classifications dominate. Override versus overload turns on the signature alone. The same name with the same parameter list re-prices the parent’s promise. A different parameter list is a new door, whatever the name. And PECS turns on direction. A producer-side extends wildcard reads — so one method accepts a List of DayTrip and a List of Expedition alike. A consumer-side super wildcard writes. The sealed permits list and the functional census round out the register’s trivia: Java 17’s enumerated subtypes, and the one-abstract-method census with its verifying annotation. Two questions, two answers — recite them until they are reflexes. Illustration 4 runs the two standing classifications at exam speed.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. Recognition trivia — the two standing censuses',
    steps: [
      'Take the two standing trivia shapes: override versus overload, and PECS.',
      'So, the first census turns on the SIGNATURE. The Guide’s annualFee has the same name and the same empty parameter list as the parent’s. That re-prices the contract — an override. A variant taking a boolean early-renewal flag would carry a DIFFERENT signature. That is a new door in the census — an overload. The exam shows one method and asks which it is. Compare the parameter lists, nothing else.',
      'Now, the second census turns on direction: PECS — Producer Extends, Consumer Super. A producer-side wildcard with extends READS. One method may be handed a List of DayTrip and a List of Expedition alike, because both produce Trip objects out. A consumer-side wildcard with super WRITES. The method puts DayTrip objects in.',
      'Check the mnemonic against the club’s own numbers. The shelf of 3 Trail objects is a producer when a method only reads trails out of it. The ledger that collects DayTrip bookings is a consumer when the method only writes them in. Read out, write in — extends and super respectively.',
      'Hence the two censuses. The signature decides override versus overload. The direction decides extends versus super. Both are recited, not reasoned out — which is what makes them the fastest points in the register.',
    ],
    answer: 'Same signature — override; different — overload. Extends reads, super writes — Producer Extends, Consumer Super.',
  },
  {
    kind: 'para',
    text: 'The craft closes with a drilling order, because the shapes are not equally perishable. Recite the three shapes and their standing traps first. The counter walk. The parent-variable dispatch. The boundary default. The typo. The diamond. The raw form. The signature census. The direction census. Then run each exam snippet once by hand, on paper, predicting every line before reading the note. The six-line constructor walk and the three-line refund walk both fit on an index card. Keep the card in a pocket. Read it once a day. Then close the book and redraw the map. The shapes will hold for a week. The laws they drill are meant for the career.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Why exams love the parent variable',
    text: 'The sharpest dispatch question in the OCA register hands you a parent variable naming a child object and asks which method body runs. The answer is always the ACTUAL object’s. A Member variable holding a Guide answers 1,920. But the distractors are built from the variable’s declared type, the parent’s body, or an invented compile error. So mark the object on the heap first, then answer. The same discipline wins the erasure questions. Mark which side is asking — the compiler or the runtime. Half the options delete themselves. In five-year-old words: the tag on the box can lie. The toy inside cannot. Always look inside the box first.',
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
    text: 'The unit closes better than it opens if the closing is scheduled. The week plan gives each content seat one day, then gives the review two. Day 1 recites the chain. Super first. The Guide discount 1,920 on both guides, for the sum 3,840. The dispatch verdict. And the abstract Trip census at 6,000 and 7,000, totalling 13,000. Day 2 drills the contracts. The two interfaces. The refund verdicts 100 and 50. The diamond that must be overridden. The functional census. And the sealed permits list. Day 3 walks the type parameters. The erasure verdict with both shelves printing java.util.ArrayList. The raw form’s warning. PECS. And the generic method. Day 4 is the honest test: redraw the concept map from memory. Three stations and the two emblems. Check it against the figure. The witness that will not come back is the lesson to reopen. Pencil and paper only — the plan is analog on purpose. Day 5 stands on the doorstep and reads chapter 5’s census before crossing.',
  },
  {
    kind: 'figure',
    caption: 'The week plan: one content seat per day for three days — the chain, the contracts, the type parameters — then day 4 redraws the concept map from memory (three stations, two emblems) and day 5 stands on the doorstep; the banner marks chapter 5 “Exceptions, IO and Annotations” with its census.',
    svg: jav4RWeekSvg(),
  },
  {
    kind: 'para',
    text: 'The redraw is not decoration. It is the review’s one real examination. A census recited from the page feels like knowledge and tests like a slogan. A map redrawn from memory shows exactly which station is weak. This is retrieval practice — pulling knowledge out rather than pushing it in again. It is what turns a unit from visited to owned, and the redraw is its cheapest honest form. That is why the plan gives day 4 the pencil. When the map comes back whole, the unit is done. The chain’s station carries the discount sum 3,840. The contracts’ station carries MAX_SEATS 24 and the sealed permits list. The type parameters’ station carries the erased class. And the trail keeps going. Chapter 5 waits on the other side, and its census is priced below.',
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
    text: 'The doorstep deserves its census recited once, the way the unit recited its own. Chapter 5 is “Exceptions, IO and Annotations”. Its first item is the checked/unchecked debate priced both ways — the ch.1 bet’s verdict. Recite the bet. Chapter 1 claimed the compiler could be trusted with a promise, and every program would be checked before it ran. This unit kept cashing that bet. The override typo refused. The diamond refused. The wrong add refused. The surprise subclass refused at the sealed gate. Chapter 5 prices the same question for FAILURE. A checked exception is part of a method’s contract. The compiler forces the choice — catch it or declare it. An unchecked exception is left to the runtime — the programmer’s call. Both prices are paid daily. Picture a club form that refuses to file when a phone number is missing. The compiler is that careful. And the debate is honest precisely because neither side is free. The compiler’s enforcement buys safety at the cost of ceremony. The runtime’s freedom buys brevity at the cost of surprise.',
  },
  {
    kind: 'para',
    text: 'The second item is try-with-resources. It is the constructor chain’s honesty applied to closing. A resource declares itself in the try header. It closes itself however the block exits — the failure path included. So the resource’s close is as guaranteed as the parent’s constructor run. The third item is the modern IO census. It is the stream and path layer that will carry the club’s ledgers. The ledgers are the club’s records you already met — they will learn to live in files. The records and shelves of this chapter gain a persistence layer. And the fourth is the annotation wiring layer. The club has already used @Override to ask the compiler to verify an override. It has used @FunctionalInterface to verify the one-abstract-method census. Chapter 5 opens that whole layer and lets the club write its own wiring. Three items pinned, with the IO census as the chapter’s middle name. And every one of them grows from a root this unit planted.',
  },
  {
    kind: 'para',
    text: 'Crossing the doorstep has an order, and the week plan’s fifth day already sketches it. Read the debate first — the checked/unchecked question priced both ways. It is the chapter’s spine and the ch.1 bet’s verdict, and every later item answers to it. Then read the wiring layer, the annotations. @Override and @FunctionalInterface will be waiting there — old friends promoted from tricks to a system. Then the modern IO census, the streams and paths that carry the ledgers. And read try-with-resources last. It reads best once the chain’s honesty is fresh. A birth, a work block, and a close that always happens. The constructor’s promise, kept against failure too.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The type machinery is closed',
    text: 'Unit 4 answered the question chapter 1 asked: how do types relate? One bloodline — extends, the chain. Many contracts — implements, the interfaces. And compiler-checked type parameters the runtime honestly forgets. Chapter 5 does not add a new relation. It asks what happens when things FAIL. Which failures may the compiler force you to face? And which stay runtime surprises? The primitives never moved. The roster never changed. Only the machinery around them grew. In five-year-old words: the club bought new machines, but every member still has the same two legs. The next chapter teaches the club what to do when a machine breaks.',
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
      { term: 'concept map', def: 'The unit drawn as stations and edges. Three stations on one trail with their laws and witnesses — redrawn from memory on day 4.' },
      { term: 'predict-the-output', def: 'The exam shape that prints a program and demands its exact output. This unit’s signatures are the constructor order with super and a static counter, the dispatch through a parent variable, and the default method’s verdict.' },
      { term: 'find-the-bug', def: 'The exam shape that plants one broken law and asks for the name and the repair. This unit’s plants are the override typo without @Override, the missing diamond override, and the raw type.' },
      { term: 'recognition trivia', def: 'The exam shape that asks you to classify a given line from a recited census. Override versus overload turns on the signature. Extends versus super turns on the direction.' },
      { term: 'doorstep', def: 'The first threshold of the next chapter. Chapter 5’s census: the checked/unchecked debate priced both ways, try-with-resources, the modern IO census, and the annotation wiring layer.' },
    ],
  },
  {
    kind: 'para',
    text: 'The unit is now one census, one map, one craft and one plan. The quiz below checks the spine. The exercises walk every seat one more time — the chain, the contracts, the type parameters. The doorstep stands open. Take the quiz cold. Grade yourself honestly. Let the misses tell you which station of the map to revisit before the trail continues into chapter 5.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club constructs both of its guides — Asha and Esha, the 2 of 5 — through the Guide door. Each Guide overrides annualFee() with the tier’s 20 percent discount. What is the honest report of the two calls and their sum?',
        options: [
          'Each override returns 2,400 × 0.8 = 1,920, and the two discounted fees together sum to 3,840.',
          'Each guide still pays the parent’s 2,400, because super(...) ran first — the sum is 4,800.',
          'The discount applies once, to whichever guide was constructed first, so the sum is 2,400 + 1,920 = 4,320.',
          'Each override returns 1,920, but the sum is 1,920, because both guides share one fee field on the class.',
          'Asha’s override returns 1,920 while Esha’s returns 2,400, because Esha logged fewer kilometres — the sum is 4,320.',
        ],
        answer: 0,
        explain: 'The pinned arithmetic: the override re-prices each guide’s OWN fee. 2,400 × 0.8 = 1,920 for each. The discount sum for the two guides is 1,920 + 1,920 = 3,840. That is option 0. Option 1 confuses construction order with pricing. super(...) first sets the parent fields — but the call runs the Guide override, and the override is the whole point. Option 2 invents a one-time discount. The override is a method. It runs on every guide object, on every call. Option 3 invents a class-level fee. Fees are instance fields, one per object — the ch.3 blueprint law. Option 4 invents a kilometres condition. The discount is the tier’s 20 percent and nothing else; km never enters the override. Remember: the door sets fields. The call runs methods.',
      },
      {
        q: 'The club’s Refundable interface offers the default refundPercent. It returns 100 when the cancellation comes more than seven days before the trek, and 50 otherwise. Three members cancel — one 8 days before, one exactly 7 days before, one 3 days before. What are the three verdicts?',
        options: [
          '100, 100, 50 — the boundary day itself clears the window, so a cancellation seven days out earns the full refund.',
          '50, 50, 100 — the test runs inverted: the later you cancel, the more you are refunded, so three days out earns the full refund.',
          '100, 50, 50 — eight days clears the seven-day window; exactly seven does not, because seven is not more than seven; three does not either.',
          '50, 50, 50 — a default method’s body never runs until a class overrides it, and half is the placeholder verdict until then.',
          '100, 100, 100 — the club’s hierarchy overrides the default to refund in full everywhere, so the window never mattered.',
        ],
        answer: 2,
        explain: 'The pinned verdicts are refundPercent(8) = 100 and refundPercent(3) = 50. The boundary day is one step from the pin. The window is MORE than seven days. So 7 > 7 is false, and day seven answers 50 — option 2 is the honest report. Option 0 treats the boundary as inclusive — the strict inequality’s classic trap. Option 1 inverts the policy’s direction: later cancellations earn less, not more. Option 3 kills the default body, which is exactly backwards. The body runs for every implementor that does not override it — the Java 8 evolution win itself. Option 4 invents an override the question never stated. A default needs no override to run. Say the window in words first: MORE than seven. Then test the days.',
      },
      {
        q: 'The club builds its two shelves — an ArrayList of Trail holding 3 trails and an ArrayList of Member holding 5 members. Each shelf is asked, at runtime, for its class. What is the honest report, and where did each shelf’s type safety live?',
        options: [
          'The two runtime classes differ — the trail shelf remembers Trail and the member shelf remembers Member, because the JVM keeps the type argument as long as the list lives.',
          'Both print java.lang.Object — erasure collapses the class itself down to the bound, and an unbounded shelf erases its whole class to Object.',
          'Both print java.util.ArrayList, and the safety lived in the JVM, which refuses the wrong add at the door with a runtime exception.',
          'Both print java.util.ArrayList of Object — the erased parameter survives inside the class name, printed after it in angle brackets.',
          'Both print java.util.ArrayList — the type argument is erased — and the safety lived entirely in the compiler, which checked every add and inserted the casts; the JVM forgets the parameter and carries Object.',
        ],
        answer: 4,
        explain: 'The erasure verdict is pinned. At runtime both shelves print the same class, java.util.ArrayList. And the two-sided honesty assigns the work. The COMPILER adds the checks and inserts the casts. The JVM forgets the parameter. That is option 4. Option 0 claims the runtime keeps the type argument — the exact opposite of the verdict. Option 1 erases too much. The list’s CLASS survives, and it is the element parameter that drops to Object. Option 2 moves the safety to the JVM. But a wrong add on a parameterized shelf never even compiles, so the runtime never gets the chance to refuse it. Option 3 invents a printed parameter. The runtime class name carries no type argument after it. Compile time is the compiler’s desk. Runtime is the JVM’s floor. This verdict lives on the compiler’s desk.',
      },
      {
        q: 'The club walks its dispatch verdict. A Member variable m holds a newly constructed Guide — the pinned Asha walk. The Guide class overrides annualFee() at the tier’s 20 percent discount. What does the annualFee call through m return, and why?',
        options: [
          '2,400 — the variable’s declared type, Member, decides which method body answers the call.',
          '1,920 — dynamic dispatch consults the actual object on the heap: it is a Guide, so the Guide override answers, whatever the variable’s declared type.',
          '3,840 — one call through one Member variable prices both guides at once, because the override belongs to the class, not to any object.',
          'The call does not compile — a Member variable cannot name a method body that belongs to the Guide subclass.',
          '2,400, with a compiler warning — the parent body runs through the parent variable, and the override is consulted only after an explicit cast to Guide.',
        ],
        answer: 1,
        explain: 'The dispatch verdict is pinned. A Member variable holding a Guide answers the annualFee call with 1,920 — the Guide override. Why? Dynamic dispatch consults the ACTUAL object, never the variable’s declared type. That is option 1. Option 0 hands the decision to the declared type — the trap the verdict exists to refute. Option 2 prices both guides through one call. The override runs on ONE object, and the discount sum 3,840 needs two calls. Option 3 invents a compile error. annualFee is declared in the parent, so the call through a Member variable compiles exactly as written. It would fail only for a Guide-only member, such as a leadCount accessor. Option 4 inverts the override rule. No cast is needed for a parent-declared method, and no such warning exists. Variables have labels. Objects have bodies. Only bodies answer.',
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
        explain: 'The doorstep census is pinned. Chapter 5 is “Exceptions, IO and Annotations”. Its items are the checked/unchecked debate priced both ways, try-with-resources, the modern IO census and the annotation wiring layer — option 4. Option 0 names chapter 6’s ground: the collections that receive this unit’s generics. A real door, but the second one down the trail. Option 2 names the functional-census extensions, which this unit’s interfaces opened but which are not this doorstep’s census. Option 3 invents a concurrency chapter the book has not announced. Option 1 keeps the title but erases the debate. Pricing the checked half while deleting the unchecked half is exactly the one-sided reading chapter 5 exists to refuse. A doorstep is for reading the price tag, not for arguing with it.',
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
            q: 'The club constructs its two guides through the Guide door. Recite the pinned chain walk for Asha — the call taking name Asha, age 34, city Pune, fee 2,400 and km 412. Name what super receives, what the Guide body adds, and the order the two bodies run.',
            solution: [
              'Take the door as the census reads it. The Guide constructor takes the five facts — name Asha, age 34, city Pune, fee 2,400, km 412. Its FIRST move is the handoff up the bloodline.',
              'So, super receives all six parent facts, with the tier letter inserted by the door itself: name Asha, age 34, city Pune, tier letter G, fee 2,400 and km 412. The parent fields are set before anything else happens.',
              'Now, the parent body finishes first — the ch.3 ladder walked inside the parent. Only then does the Guide body run, adding its own field: leadCount 3.',
              'Check the order against the law. Super first, child second. The parent’s fields are set before the child body runs — which is exactly why the child body can rely on them.',
              'Hence the chain in one breath. The Guide door hands five facts up. super inserts the letter G and sets the six parent fields. The Guide body then adds leadCount 3 — the pinned walk.',
            ],
            answer: 'super first — the six parent facts, tier G included — then the Guide body adds leadCount 3.',
          },
          {
            q: 'Name the club’s two interfaces and the promise each carries. State the implicit modifiers every interface field carries, and give the club’s own witness constant.',
            solution: [
              'Take the census. The club wrote TWO contracts — Permitted and Refundable.',
              'So, Permitted carries the leadership promise — the single abstract method canLead(), returning a boolean. Refundable carries the refund policy as a default method.',
              'Now, the constant law. Interface fields are implicitly public static final. A contract can describe promises but never carry state, so what looks like a field is a constant.',
              'Check the witness. The club’s MAX_SEATS = 24 is declared in the contract. It is public static final whether or not the words are written.',
              'Hence two interfaces — one abstract promise, one default policy — and every field a constant. MAX_SEATS 24 is the pinned witness.',
            ],
            answer: 'Permitted — canLead(); Refundable — the refund policy with its default; fields implicitly public static final — MAX_SEATS = 24.',
          },
          {
            q: 'The club builds an ArrayList of Trail holding 3 trails and an ArrayList of Member holding 5 members. State what the compiler knows about each. What happens when a Member is added to the trail shelf? And what does each shelf print when asked at runtime for its class?',
            solution: [
              'Take the two shelves as the compiler sees them. One carries Trail objects — 3 of them: Kalsubai, Harishchandragad and Rajgad. The other carries Member objects, all 5 of the roster.',
              'So, the compiler knows the difference, and the wrong add never compiles. Adding a Member to the trail shelf is refused at the line, and the error names the type.',
              'Now, the runtime question. Asked for its class, EACH shelf answers java.util.ArrayList. The type argument is erased. The JVM never sees the Trail-ness or the Member-ness.',
              'Check the two-sided honesty. The COMPILER added the checks and inserts the cast at each read boundary. The JVM forgot the parameter — the erased class carries Object.',
              'Hence the census. Two distinct types at compile time. One erased class at runtime — java.util.ArrayList both. And the safety lived entirely in the compiler.',
            ],
            answer: 'The compiler knows Trail from Member; the wrong add is a compile-time refusal; both shelves print java.util.ArrayList at runtime.',
          },
          {
            q: 'Both guides renew through the overridden annualFee. State the discount, the fee each guide pays, and the discount sum for the two. Then say what the same call returns for Bala, an ordinary trekker, through a Member variable.',
            solution: [
              'Take the override. The Guide re-prices the parent contract at a 20 percent discount — the tier’s privilege.',
              'So, each guide’s parent fee is 2,400 — the tier-G roster price. The discount computes 2,400 × 0.8 = 1,920 for each. Asha and Esha both.',
              'Now, the sum. 1,920 + 1,920 = 3,840 — the pinned discount census for the club’s two guides.',
              'Check Bala. He is an ordinary trekker, and no Guide override applies to his object. So through a Member variable his annualFee answers the parent’s body — his own fee of 1,800.',
              'Hence the dispatch census in one line. Guides at 1,920 each, for the sum 3,840. The trekker at his roster fee — Bala 1,800. The actual object deciding every call.',
            ],
            answer: '20 percent off: 1,920 each, sum 3,840 — while Bala’s call answers 1,800, the trekker fee.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The diamond: a class implements two interfaces that BOTH offer a default refundPercent. State what the compiler refuses, and why. Give the two honest resolutions. Then price the resolved policy at 8 days and at 3 days.',
            solution: [
              'Take the shape. Two interfaces both carry a default refundPercent. The implementing class sits at the bottom vertex of a diamond, inheriting two bodies for one signature.',
              'So, the compiler refuses the ambiguity outright. The class MUST override the method itself, or the program does not compile. A diamond of defaults is never resolved silently.',
              'Now, resolution one. The class writes its own body, picking whichever policy it wants. The class decides.',
              'Check resolution two. The class delegates to one parent explicitly — Refundable.super.refundPercent — naming the interface whose default it wants.',
              'Hence the pricing on the club’s policy, either way. At 8 days the verdict is 100 — the full refund. At 3 days it is 50 — the half. The pinned windows ride through the resolution unchanged.',
            ],
            answer: 'The compiler refuses the ambiguity — the class must override, either picking a body or delegating through the interface’s own name; the policy answers 100 at 8 days, 50 at 3.',
          },
          {
            q: 'A trainee shelves trails the 2004 way — List raw = new ArrayList(); — and adds a trail and, by accident, a member. State what the compiler says, what each add does, and what every read now needs. Then name the repair.',
            solution: [
              'Take the declaration as the compiler sees it. The raw form uses the pre-generics spelling. So the shelf carries Object, and the compiler has lost the Trail story.',
              'So, the compiler speaks a WARNING, not an error. The raw form compiles, flagged. The pre-generics 2004 form is kept alive for the old world’s code.',
              'Now, every add is accepted. The trail goes in, and the accidental member goes in too. The door is unguarded, because there is no type argument to check against.',
              'Check every read. The erased get returns Object, so each read needs a hand-written cast. The member-shaped element surfaces its ClassCastException only when THAT element is read — far from the crime.',
              'Hence the repair. The parameterized form — a List of Trail. It hands the whole burden back to the compiler: the wrong add refused at the line, the reads cast-free.',
            ],
            answer: 'Compiles with a warning; every add accepted; every read needs a cast — repair: the parameterized List of Trail.',
          },
          {
            q: 'The abstract Trip census. State what abstract class Trip declares, what each subclass computes, and the census total. Then say why Trip itself can never be born.',
            solution: [
              'Take the declaration. abstract class Trip declares an abstract cost — a shape without a body — alongside whatever state every trip shares.',
              'So, DayTrip fills the shape with fee × seats. The Kalsubai day trip computes 500 × 12 = 6,000.',
              'Now, Expedition fills it with fee × seats plus the 2,500 base. The Harishchandragad expedition computes 450 × 10 + 2,500 = 7,000.',
              'Check the census. 6,000 + 7,000 = 13,000 — the two trips the unit priced.',
              'Hence why Trip cannot be born. Abstract means shape without body. Instantiation is refused at the door, and only the filled children, DayTrip and Expedition, exist.',
            ],
            answer: 'The abstract cost; DayTrip 500 × 12 = 6,000; Expedition 450 × 10 + 2,500 = 7,000; the census 13,000; Trip itself refuses instantiation.',
          },
          {
            q: 'The functional and sealed censuses together. What makes an interface functional? What does the verifying annotation do, and what are the standing examples? Then what does the sealed gate refuse, and when?',
            solution: [
              'Take the functional census first. An interface is functional when it carries exactly ONE abstract method — one promise, ready to be carried as behavior.',
              'So, the standing examples are Runnable, Comparator and the club’s own Permitted. Each has one abstract method and no more.',
              'Now, the verifying annotation. @FunctionalInterface asks the compiler to check the census. A second abstract method becomes a compile error — caught rather than discovered.',
              'Check the sealed gate. sealed interface Permitted permits Guide, Trekker. The subtypes are enumerated at the declaration — Java 17’s census of subtypes.',
              'Hence what it refuses, and when. Any implementor outside the permits list. The surprise subclass is a COMPILE-time error, never a runtime surprise.',
            ],
            answer: 'Functional: exactly one abstract method — Runnable, Comparator, Permitted — verified by @FunctionalInterface. Sealed: permits Guide, Trekker; the unlisted subclass is a compile-time refusal.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Predict-the-output, the full walk. A Member class declares a static block that prints roster boot. It declares a static counter at 0. Its constructor increments the counter and prints the member’s name and tier. A Guide subclass calls super first and then prints guide followed by the counter. The main method constructs the two guides — Asha and Esha, the pinned facts — and then prints the counter. Write every printed line in order.',
            solution: [
              'Take the static rung first. The class loads before any birth. So the static block prints roster boot — once, and never again.',
              'So, birth one walks the parent’s body first. super(...) runs to completion, the counter climbs 0 → 1, and the parent prints Asha G.',
              'Now, the Guide body runs second — only after super has returned. So the counter already includes this birth, and it prints guide 1.',
              'Check birth two on the same rails. The static block does NOT run again — once per class. The counter climbs 1 → 2, and the lines are Esha G, then guide 2.',
              'Now, the final print. The counter is class-level and shared, so it prints 2.',
              'Hence six lines in order: roster boot, Asha G, guide 1, Esha G, guide 2, 2. The chain order and the shared counter, audited in one program and walked below.',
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
            q: 'The find-the-bug triple audit. A Guide override whose name is mistyped — annualfee with a lowercase f — and written without @Override. A class implementing two interfaces that both default refundPercent, overriding neither. A raw shelf of trails. Name each bug, its symptom, and its repair.',
            solution: [
              'Take the typo first. The mistyped name does not match the parent’s signature. So it is NOT an override — it is a silent new method.',
              'So, the symptom. Without @Override the compiler says nothing, and the dispatch verdict breaks. A Member variable’s annualFee now answers the parent’s 2,400, not the Guide’s 1,920.',
              'Now, the repair. Add @Override, and the typo becomes a compile error. The annotation asks the compiler to verify — and verification is exactly what the typo survived without.',
              'Check the diamond bug. Two defaults for one signature and no override — the compiler refuses the ambiguity outright, so nothing runs. The repair is the class overriding refundPercent: picking a body or delegating through the interface’s own name.',
              'Now, the raw bug. The 2004 form compiles with a warning, accepts every add, and needs a hand-written cast on every read. The ClassCastException waits for the read. The repair is the parameterized List of Trail.',
              'Hence three bugs, three repairs. @Override to verify the override. The override — or the delegation — to resolve the diamond. The type argument to re-arm the compiler.',
            ],
            answer: 'The typo: a silent new method, dispatch answers 2,400 — repair @Override. The diamond: refused at compile — repair the override or the delegation. The raw type: warning, unguarded adds, cast reads — repair the parameterized form.',
          },
          {
            q: 'Audit the unit’s three exam shapes. Name each shape, the standing trap it plants from THIS unit, and the strategy that wins it. Then run one line of each strategy on the unit’s own numbers.',
            solution: [
              'Take the shapes as the unit taught them. Predict-the-output. Find-the-bug. Recognition trivia. The plate below carries all three.',
              'So, predict-the-output is won by walking every line. The standing traps are the constructor order with super and a static counter (roster boot once, then Asha G, guide 1, Esha G, guide 2, then 2), the dispatch through a parent variable (1,920, not 2,400), and the default method’s verdict (100 at eight days, 50 at three).',
              'Now, find-the-bug is won by naming the law each line relies on, then checking it. This unit’s plants are the override typo without @Override, the missing diamond override, and the raw type with its warning.',
              'Check recognition trivia, won by reciting the census and then matching. Override versus overload turns on the signature — the same signature re-prices, a different one adds a door. And PECS turns on direction — extends reads, super writes.',
              'Hence the audit. Three shapes, three strategies. Walk every line. Name the law. Recite then match. Every trap is pinned to a number the unit already printed.',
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
            q: 'Stand on the doorstep and audit the handover. Name chapter 5’s census. Match each item to a unit root it grows from. Then trace the shape of the first item on one club example.',
            solution: [
              'Take the census as pinned. Chapter 5 is Exceptions, IO and Annotations. Its items: the checked/unchecked debate priced both ways, try-with-resources, the modern IO census, and the annotation wiring layer.',
              'So, the debate grows from the compiler’s refusals this unit kept meeting. The override typo refused. The diamond refused. The wrong add refused. The unlisted subclass refused at the sealed gate. Chapter 5 prices the SAME question for failure: catch it, or declare it.',
              'Now, try-with-resources grows from the constructor chain’s honesty. Birth, work, and a close that must happen however the block exits. The resource declares itself in the try header and closes itself at the end.',
              'Check the annotation layer. The club already asked the compiler to verify with @Override and @FunctionalInterface. Chapter 5 opens the wiring behind both, letting the club write its own.',
              'Hence the handover. The chain (4.1) → the contracts (4.2) → the type parameters (4.3) → failure, files and wiring (chapter 5). The trail continues, with the ch.1 bet’s verdict waiting at the first door.',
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
    'walk the Guide construction rung by rung through super and predict every field of the newborn object',
    'compute the 20-percent discount on both guides and say which annualFee() runs through a Member variable',
    'tell overriding from overloading on a signature walk and use @Override to catch the typo',
    'read the abstract Trip shape and compute the DayTrip and Expedition costs cold',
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
    'read the implements walk and say what one extends buys that implements cannot',
    'walk the default refundPercent on both windows — days 8 and days 3 — and predict the refund',
    'resolve a default-method diamond two ways: the class picks, or InterfaceName.super delegates',
    'run the functional-interface census on four candidates and justify every verdict',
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
    'price the pre-generics shelf against the parameterized shelf, with a program for each',
    'state the erasure verdict, and explain the two-sided honesty — the compiler checks, the JVM forgets',
    'predict which adds compile and which ones only warn, on the raw type',
    'route DayTrip and Expedition lists through one wildcard method, using PECS',
    'trace a heap-pollution crime to where it surfaces, far from the cast',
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
    'recite the unit census seat by seat, calling every pinned number by name (3,840; 6,000; 7,000; 13,000; 100/50; 24)',
    'walk the concept map and say each edge’s law in your own words',
    'solve the three exam question shapes cold, with no notes (predict, find-the-bug, recognition)',
    'state the erasure verdict in one breath, both sides of its honesty included',
    'say what chapter 5 adds to the platform (the robustness machinery — failure, files and wiring)',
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
  summary: 'The type machinery chapter grows the club its first subtype. The constructor chain traces super first: the parent rungs, the Guide discount 1,920 on both guides, the dispatch verdict on the actual object, and the abstract Trip with DayTrip 6,000 and Expedition 7,000. Then the contracts census: interfaces with implicit public abstract methods and public static final fields, default methods and the diamond resolved, the functional census, and the sealed permits gate. Generics close it with the type-erasure honesty: the compiler checks what the JVM forgets, the raw-type warning, the PECS wildcards, the generic method, and the heap pollution priced honestly.',
  status: 'complete',
  lessons: [
  lesson41,
  lesson42,
  lesson43,
  lesson4R
  ],
  plannedLessons: [],
}
