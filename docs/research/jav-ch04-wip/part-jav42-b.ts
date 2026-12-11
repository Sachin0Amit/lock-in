import type { Block } from '../../../src/data/library/types'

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
