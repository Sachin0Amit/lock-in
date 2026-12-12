import type { Block } from '../../../src/data/library/types'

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
