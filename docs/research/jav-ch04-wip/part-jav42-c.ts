import type { Block } from '../../../src/data/library/types'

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
