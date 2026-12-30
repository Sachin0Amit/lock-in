import type { Block, Lesson } from '../../src/data/library/types'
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

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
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

