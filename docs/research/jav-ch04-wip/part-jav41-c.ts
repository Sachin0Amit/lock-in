import type { Block } from '../../../src/data/library/types'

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
