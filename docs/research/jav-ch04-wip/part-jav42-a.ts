import type { Block } from '../../../src/data/library/types'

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
