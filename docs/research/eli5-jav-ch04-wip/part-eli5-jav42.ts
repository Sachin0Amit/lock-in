import type { Block, Lesson } from '../../src/data/library/types'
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

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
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

