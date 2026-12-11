import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE RETENTION LADDER: three shelves — SOURCE        */
/* (discarded after the compile, @Override), CLASS (in the class file  */
/* but invisible to reflection, the rare default) and RUNTIME         */
/* (@LedCapable, readable by the tools) — with the reflection eye     */
/* reading only the RUNTIME shelf.                                     */
/* ------------------------------------------------------------------ */

function jav53RetentionSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 820 544" role="img" aria-label="The retention ladder. Three shelves. Shelf SOURCE — discarded after the compile: @Override sits here; the compiler checks the override, then throws the plate away — nothing of it rides into the class file; nothing left for any eye to read. Shelf CLASS — the rare default: the plate is in the class file but invisible to reflection; a declaration with no @Retention lands here by default; the eye can look, and still see nothing. Shelf RUNTIME — readable by the tools: @LedCapable(maxSeats = 24) sits here; the plate stays live in the running program; the reflection eye reads this shelf only. The eye — the roster tool, reflection — sees the RUNTIME shelf, is blocked from the CLASS shelf, and finds nothing on the SOURCE shelf. The law strip: three levels — SOURCE discarded after the compile, CLASS the unseen default, RUNTIME tool-readable.">`)
  parts.push(`<defs><marker id="jav53cArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<text x="410" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the retention ladder — three shelves, one eye</text>`)
  // shelf SOURCE
  parts.push(`<rect x="40" y="56" width="500" height="118" rx="10" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="70" y="82" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#334155">SOURCE — discarded after the compile</text>`)
  parts.push(`<text x="70" y="106" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">@Override sits here — the compiler checks the override,</text>`)
  parts.push(`<text x="70" y="126" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">then throws the plate away: nothing rides into the .class file</text>`)
  parts.push(`<text x="70" y="150" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">nothing left for any eye to read</text>`)
  // shelf CLASS
  parts.push(`<rect x="40" y="194" width="500" height="118" rx="10" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="70" y="220" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#334155">CLASS — the rare default</text>`)
  parts.push(`<text x="70" y="244" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">in the .class file, but invisible to reflection —</text>`)
  parts.push(`<text x="70" y="264" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">a declaration with no @Retention lands here by default</text>`)
  parts.push(`<text x="70" y="288" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">the eye can look, and still see nothing</text>`)
  // shelf RUNTIME
  parts.push(`<rect x="40" y="332" width="500" height="118" rx="10" fill="none" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="70" y="358" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">RUNTIME — readable by the tools</text>`)
  parts.push(`<text x="70" y="382" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">@LedCapable(maxSeats = 24) sits here —</text>`)
  parts.push(`<text x="70" y="402" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the plate stays live in the running program</text>`)
  parts.push(`<text x="70" y="426" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">the reflection eye reads this shelf only</text>`)
  // the eye
  parts.push(`<circle cx="680" cy="230" r="46" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<circle cx="680" cy="230" r="16" fill="#2563eb"/>`)
  parts.push(`<text x="680" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">the roster tool</text>`)
  parts.push(`<text x="680" y="320" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">reflection — the eye</text>`)
  parts.push(`<text x="680" y="340" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">reads RUNTIME only</text>`)
  // sight lines
  parts.push(`<line x1="634" y1="258" x2="546" y2="390" stroke="#059669" stroke-width="1.5" marker-end="url(#jav53cArrow)"/>`)
  parts.push(`<line x1="634" y1="246" x2="546" y2="253" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>`)
  parts.push(`<line x1="584" y1="244" x2="596" y2="256" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<line x1="584" y1="256" x2="596" y2="244" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="590" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">unseen</text>`)
  parts.push(`<text x="560" y="118" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">discarded — nothing to read</text>`)
  // the law strip
  parts.push(`<rect x="24" y="470" width="772" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="410" y="492" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">three levels — SOURCE discarded after the compile · CLASS the unseen default · RUNTIME tool-readable</text>`)
  parts.push(`<text x="410" y="512" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">@Override on the first · @LedCapable on the third — and the eye reads only the third</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE DECLARATION PLATE: the @interface form with    */
/* its method-like element, the default 24, and the two use registers. */
/* ------------------------------------------------------------------ */

function jav53DeclSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 330" role="img" aria-label="The declaration plate. Left, the meta-annotated declaration: @Retention(RetentionPolicy.RUNTIME) — the plate stays readable at run time; @Target(ElementType.TYPE) — it may land on types only; public @interface LedCapable — the @ on interface declares an annotation type; int maxSeats() default 24 — the element, method-like with no body, and the default 24 that answers when a use omits it. Below, the two use registers: the full use @LedCapable(maxSeats = 24) on class Guide, and the bare use @LedCapable, where maxSeats still answers 24 — the default fills every omission. The law strip: an interface with an @, elements like methods, defaults fill the omissions.">`)
  parts.push(`<text x="380" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the declaration plate — an interface with an @, an element with a default</text>`)
  parts.push(`<text x="40" y="60" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">@Retention(RetentionPolicy.RUNTIME)</text>`)
  parts.push(`<text x="40" y="80" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">@Target(ElementType.TYPE)</text>`)
  parts.push(`<text x="40" y="100" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">public @interface LedCapable {</text>`)
  parts.push(`<text x="40" y="120" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">  int maxSeats() default 24;</text>`)
  parts.push(`<text x="40" y="140" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">}</text>`)
  parts.push(`<line x1="290" y1="56" x2="382" y2="56" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="390" y="60" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">the plate stays readable at run time</text>`)
  parts.push(`<line x1="300" y1="96" x2="382" y2="96" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="390" y="100" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the @ on interface — an annotation TYPE</text>`)
  parts.push(`<line x1="300" y1="116" x2="382" y2="116" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="390" y="120" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the element — method-like, no body; default 24</text>`)
  parts.push(`<rect x="40" y="160" width="680" height="90" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="60" y="186" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">the use on Guide:  @LedCapable(maxSeats = 24)</text>`)
  parts.push(`<text x="60" y="212" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the bare use:      @LedCapable — maxSeats() still answers 24</text>`)
  parts.push(`<text x="60" y="236" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the default fills every omission — 24, the standing seat ceiling</text>`)
  parts.push(`<rect x="24" y="270" width="712" height="44" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="380" y="298" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">an interface with an @ · elements like methods · defaults fill the omissions</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE MARKER COMPARISON: Serializable's compile-    */
/* time type check beside the plate's run-time metadata read.          */
/* ------------------------------------------------------------------ */

function jav53MarkerSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 780 344" role="img" aria-label="The marker interface versus the marker annotation. Left, the marker interface: interface Serializable — a method that demands the type, void archive of a Serializable sheet; an unmarked argument such as archive of a new TrailMap is refused at compile time; the compiler checks the type — no tool needed. Right, the marker annotation: @interface LedCapable — a tool that reads the plate, Guide.class.isAnnotationPresent of LedCapable.class, answered at run time — true on Guide; the tool reads the metadata — no type involved. The law strip: the interface defines a type the compiler checks, the annotation marks metadata the tools read — both keep their jobs.">`)
  parts.push(`<text x="390" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the marker interface vs the marker annotation — a type vs metadata</text>`)
  parts.push(`<rect x="30" y="48" width="350" height="210" rx="10" fill="none" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="205" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">marker interface — Serializable</text>`)
  parts.push(`<text x="50" y="104" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">interface Serializable { }</text>`)
  parts.push(`<text x="50" y="128" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a method that demands the type:</text>`)
  parts.push(`<text x="50" y="152" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">void archive(Serializable sheet)</text>`)
  parts.push(`<text x="50" y="176" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">archive(new TrailMap()) — an unmarked argument</text>`)
  parts.push(`<text x="50" y="196" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">is refused AT COMPILE TIME</text>`)
  parts.push(`<text x="50" y="222" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">the compiler checks the type — no tool needed</text>`)
  parts.push(`<rect x="400" y="48" width="350" height="210" rx="10" fill="none" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="575" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">marker annotation — @LedCapable</text>`)
  parts.push(`<text x="420" y="104" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">@interface LedCapable { }</text>`)
  parts.push(`<text x="420" y="128" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a tool that reads the plate:</text>`)
  parts.push(`<text x="420" y="152" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">Guide.class.isAnnotationPresent(</text>`)
  parts.push(`<text x="440" y="172" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">LedCapable.class)</text>`)
  parts.push(`<text x="420" y="196" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">is answered AT RUN TIME — true on Guide</text>`)
  parts.push(`<text x="420" y="222" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">the tool reads the metadata — no type involved</text>`)
  parts.push(`<rect x="24" y="270" width="732" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="390" y="292" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the interface defines a TYPE the compiler checks · the annotation marks METADATA the tools read</text>`)
  parts.push(`<text x="390" y="312" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">both keep their jobs — each where its check happens</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks53c: Block[] = [
  {
    kind: 'heading',
    text: 'Retention, targets and the craft close',
  },
  {
    kind: 'para',
    text: 'The first closing question is survival: where does the plate live, and for how long? The compiler is the plate’s first reader, but it need not be the last, and the language lets the declaration choose. There are exactly three levels — the retention census. SOURCE: the plate is discarded after the compile; the compiler checks it and throws it away, and nothing of it rides into the class file. CLASS: the plate is written into the class file but is invisible to reflection — and this, surprisingly, is the default that applies when the declaration says nothing. RUNTIME: the plate stays readable in the running program, which is the only shelf the reflection eye can read. Three shelves, one eye, and the eye reads the third shelf only.',
  },
  {
    kind: 'figure',
    caption: 'The retention ladder. Three shelves — SOURCE, where @Override lives, discarded once the compiler has checked it; CLASS, the rare default, in the class file but invisible to reflection; and RUNTIME, where @LedCapable(maxSeats = 24) lives, readable by the tools. The reflection eye reads only the RUNTIME shelf: the CLASS shelf is blocked to it, and the SOURCE shelf is empty by the time any tool runs.',
    svg: jav53RetentionSvg(),
  },
  {
    kind: 'para',
    text: 'Place the witnesses. @Override is SOURCE retention — exactly right, because only the compiler ever needs it: the check happens, the plate is discarded, and the class file carries no trace of it. The club’s LedCapable must be RUNTIME retention — the roster tool reads it at run time, by reflection, while the board is being built. And the CLASS shelf, the default, is the trap: it sounds like it ought to work — the plate is in the class file, after all — and the eye still reads nothing from it. A plate nobody can read is a spell with the meaning left out, which is why the meta-annotation is not optional decoration for any tool-read annotation.',
  },
  {
    kind: 'algorithm',
    title: 'The declaration, meta-annotated — the tool-readable form',
    lines: [
      { code: '@Retention(RetentionPolicy.RUNTIME)', note: 'the plate survives into the running program — the eye can read it' },
      { code: '@Target(ElementType.TYPE)', note: 'the plate may land on type declarations only' },
      { code: 'public @interface LedCapable {', note: 'the same pinned declaration' },
      { code: '  int maxSeats() default 24;', note: 'the element — default 24, the standing seat ceiling' },
      { code: '}', note: 'the full form a tool-readable plate needs' },
    ],
    note: 'The two annotations on the annotation are meta-annotations — annotations on an annotation type declaration, read by the compiler itself as it checks the declaration and every future use. They are the declaration’s own wiring: retention says where the plate lives, target says where it may land.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Meta-annotation',
        def: 'An annotation on an annotation type declaration — @Retention and @Target are the two this lesson uses. Read by the compiler as it checks the declaration and every future use of the plate.',
      },
      {
        term: 'Retention policy',
        def: 'The survival level of a plate: SOURCE (discarded after the compile — @Override), CLASS (in the class file, invisible to reflection — the rare default) or RUNTIME (readable by the tools — @LedCapable). Chosen with the @Retention meta-annotation.',
      },
      {
        term: 'ElementType',
        def: 'The enumeration of landing places an annotation may mark — METHOD, TYPE, FIELD and PARAMETER among them. Named in the @Target meta-annotation; a use outside the named places is a compile error.',
      },
      {
        term: 'Marker interface',
        def: 'An interface with no methods that marks implementors as having a property — Serializable is the standing example. It defines a type, so the compiler checks it; a marker annotation defines metadata, so the tools read it.',
      },
      {
        term: 'Serializable',
        def: 'The standard library’s standing marker interface: no methods, a pure mark, declaring that instances may be written to an object stream. Because it is a type, the compiler can check it wherever a parameter demands it.',
      },
    ],
  },
  {
    kind: 'table',
    caption: 'The retention census — three levels, one eye: reflection reads RUNTIME plates only.',
    head: ['Level', 'Where the plate lives', 'Who can read it', 'The pinned witness'],
    rows: [
      ['SOURCE', 'nowhere, after the compile — discarded once checked', 'the compiler, and nobody after it', '@Override — nothing of it rides into the class file'],
      ['CLASS', 'inside the class file', 'nobody by reflection — invisible to the eye', 'the rare default, when the declaration says nothing'],
      ['RUNTIME', 'the class file, live in the running program', 'the tools, by reflection', '@LedCapable — the roster tool’s shelf'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The forgotten @Retention — the annotation era’s own silent failure',
    text: 'Declare LedCapable without @Retention(RetentionPolicy.RUNTIME) and it lands on the CLASS shelf — the default. The source plainly carries the plate, the class file quietly contains it, and the roster tool’s isAnnotationPresent answers false anyway, because the eye reads only RUNTIME plates. The board prints nothing, no error is raised, and the season’s leader list is silently empty — the re-spelled leadKalsubai, reborn in the annotation era, with the same silence and the same missing line. Every tool-read plate carries @Retention(RetentionPolicy.RUNTIME); make it a reflex, written before the element is.',
  },
  {
    kind: 'para',
    text: 'The second census is about landing places. @Target({ElementType.METHOD, ElementType.TYPE}) — braces and all, a set of values from the ElementType enumeration — names the declarations a given annotation may mark: methods and types in this form, and fields and parameters among the other values. The misplaced use is a compile error, not a warning: an annotation whose target says types, used on a field, does not compile at all — and @Override, whose target is methods alone, does not compile on a class. This is the guard the naming convention never had. The old lead- spelling could be pasted onto any name anywhere — a class, a field, a parameter — and the convention could refuse none of it; the plate is confined to its named places, and the compiler polices the border.',
  },
  {
    kind: 'list',
    items: [
      'ElementType.METHOD — the annotation may mark method declarations.',
      'ElementType.TYPE — classes and interfaces.',
      'ElementType.FIELD — the fields.',
      'ElementType.PARAMETER — the method parameters.',
      'The misplaced use is a compile error — @Override on a class does not compile.',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCA/OCP lens on the wiring layer',
    text: 'Three registers drill this lesson. The retention census: which level is the default (CLASS), which the reflection tools read (RUNTIME), and where @Override sits (SOURCE — discarded after the compile). The @Override recognition: which annotations are standard, what each verifies, and the equals-typo trap item 40 prices. The targets trivia: the ElementType values, the braces form @Target({ElementType.METHOD, ElementType.TYPE}), and the misplaced use as a compile error rather than a warning. The exam phrasings rotate every season; those verdicts do not.',
  },
  {
    kind: 'para',
    text: 'The craft closes with three verdicts, all from Effective Java’s chapter on enums and annotations. Item 39: prefer annotations to naming patterns — the verdict this whole lesson priced. The convention’s three failures — the silent typo, the unconfined placement, the valueless mark — are each answered by the plate: a misspelled use does not compile, a misplaced use does not compile, and the element carries the value the spelling never could. The typo either compiles on the right class or does not; there is no third outcome, and that absence of a third outcome is the entire item.',
  },
  {
    kind: 'para',
    text: 'Item 40: consistently use @Override — the ch. 4 lesson cashed into law. Price it at the check-in desk: Divya, wiring the roster’s equality, writes public boolean equals(Member other) and believes she has overridden equals. She has overloaded it — the parameter type differs — so the inherited equals, which compares references, is what the set actually calls; drop the five roster objects plus one duplicate Divya record into a set of Member and it counts 6, not 5. Write @Override above her signature and the compiler refuses it on the spot: the method does not override or implement a supertype method. The annotation costs one line and catches the bug at the desk, before the season — the ch. 4 law, now with its verdict number on it.',
  },
  {
    kind: 'para',
    text: 'Item 41: use marker interfaces to define types — the verdict that keeps two tools in their jobs. A marker interface, like the standard library’s Serializable, is an interface with no methods that marks a class as having a property; because it is a type, the compiler can check it — a method whose parameter is Serializable refuses an unmarked argument at compile time. A marker annotation is metadata, not a type: no compile-time check, but readable at run time by the tools, and able to land on methods, fields and parameters where no interface could ever go. The rule of thumb is one question: will you write methods that accept only the marked objects? Then the marker interface — the type is the check. Must the mark land where no interface can, or ride an annotation-driven framework? Then the annotation. Both keep their jobs; neither retired the other, and the verdict exists precisely to refuse the claim that one did.',
  },
  {
    kind: 'algorithm',
    title: 'The item 40 law at the check-in desk — the slip refused',
    lines: [
      { code: '// the slip: an overload, not an override — and @Override refuses it', note: 'item 40, priced at the desk' },
      { code: '@Override public boolean equals(Member other) { /* … */ }', note: 'compile error — does not override or implement a supertype method' },
      { code: '// the craft: the true override', note: '' },
      { code: '@Override public boolean equals(Object o) { /* super.equals first, then the fields */ }', note: 'compiles — the set then counts 5, refusing the duplicate' },
    ],
    note: 'The desk’s arithmetic prices the slip: with the overload, the set calls the inherited reference-equality and counts 6 — the five members plus the duplicate record; with the true override, the duplicate is recognised and refused, and the count is 5. One annotation line stands between the two counts.',
  },
  {
    kind: 'table',
    caption: 'The craft close — Effective Java’s three verdicts on the wiring layer, priced on the club’s own witnesses.',
    head: ['Verdict', 'The rule', 'The club’s witness'],
    rows: [
      ['Item 39 — prefer annotations to naming patterns', 'the typo either compiles on the right class or does not; the mark is confined and carries values', 'the re-spelled line failed silently; a misspelled @LedCapalbe does not compile at all'],
      ['Item 40 — consistently use @Override', 'every override carries the annotation; the typo becomes a compile error', 'the equals(Member) overload refused at the desk — the set counts 5, not 6'],
      ['Item 41 — marker interfaces define types', 'the interface is a compiler-checked type; the annotation is tool-read metadata', 'Serializable refuses the unmarked argument at compile time; the plate is read at run time'],
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Before the plates',
    text: 'The naming pattern is not a straw man — it was the industry’s working default for years. The early JUnit asked its users to spell test methods test-something, and a typo there meant a test that silently never ran, with a false sense of security to follow. When annotations arrived, the testing world adopted them, and the test mark became a plate that a runner reads — the exact shape of this lesson’s leader-board tool, at industrial width. The wider world paid the same tuition the club paid on its own board; the plates are the refund.',
  },
  {
    kind: 'para',
    text: 'Where does this layer go next? Named as doorsteps only — the wiring this lesson teaches, at industrial width. The test framework JUnit marks test methods with @Test, and its runner reads the plates and invokes the marked methods — the leader-board tool’s exact shape. The persistence world marks classes @Entity and @Table, and its tools map the marked classes onto database tables by their plates. Spring marks its building blocks with the @Component family, and the container discovers the marked classes and wires them together — annotation-driven wiring as the whole architecture of a program. None of these is taught here; each is a doorstep, and every one of them is a plate, a target census and a RUNTIME read, exactly as this lesson built them.',
  },
  {
    kind: 'list',
    items: [
      'JUnit’s @Test — the runner invokes the marked methods: the leader-board tool’s exact shape.',
      'The persistence world’s @Entity and @Table — the tools map marked classes onto tables.',
      'Spring’s @Component family — the container discovers the marked classes and wires them together.',
    ],
  },
  {
    kind: 'para',
    text: 'The unit closes as it opened, on the club’s season. Lesson 5.1 priced the failure doors — the hierarchy, the checked refusal, the honest mean of the ratings census. Lesson 5.2 priced the resource discipline — the roster file, the streams, the reverse close order. This lesson priced the wiring — the plates, the eye, the census of survival and landing places. The next stop is the unit’s review, where the three lessons are recited together; and beyond it waits chapter 6, the collections and streams, where the annotated, wired club meets the shelves that will hold it. The naming convention of the founding season is retired, marked @Deprecated in spirit; the plate of 2026 is wired; and the roster now answers its own questions, in one line, to any tool that asks.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The old roster carried three methods spelled lead-something: leadKalsubai, leadRajgad and leadCleanup. What is the honest census, and what does the old scan report?',
        options: [
          'Three lead duties — the spelling is the meaning, so all three count and the scan reports three honestly.',
          'One lead duty — only the Kalsubai line is true leading; the other two are support work.',
          'None — a naming convention marks nothing, so no method counts and the scan reports zero.',
          'Two lead duties — leadKalsubai and leadRajgad — and the scan, reading meanings rather than names, also reports two.',
          'Two lead duties — leadKalsubai and leadRajgad lead treks, leadCleanup is housekeeping — yet the scan reports three, because it counts spellings, not meanings.',
        ],
        answer: 4,
        explain: 'Option 4 is the pinned census: two true intents, one housekeeping liar, and a scan that over-reports at three because it kept every name starting with lead. Option 0 is the convention’s own lie — spelling is not meaning, which is the whole defect. Option 1 wrongly demotes leadRajgad, a true lead of the Rajgad fort trek. Option 2 over-corrects — a convention does mark, it just marks unreliably; the scan reported three, not zero. Option 3 invents a scan that reads meanings — the old tool read names only, and that is precisely why it lied.',
      },
      {
        q: 'The roster tool must read @LedCapable plates at run time by reflection. Which retention must the declaration carry — and what happens if the meta-annotation is left off entirely?',
        options: [
          'SOURCE — the compiler keeps the plate alive and hands it to the tool for later reading.',
          'CLASS — the default, and the reflection eye reads CLASS plates without trouble.',
          'RUNTIME — the correct choice, and the default too, so leaving the meta-annotation off changes nothing.',
          'RUNTIME — the plate stays readable in the running program; left off, the rare CLASS default applies and reflection sees nothing.',
          'Any of the three — isAnnotationPresent reads SOURCE, CLASS and RUNTIME plates alike.',
        ],
        answer: 3,
        explain: 'Option 3 is the law: RUNTIME is the only shelf the reflection eye reads, and the silent default is CLASS — present in the class file, invisible to reflection, so the tool answers false. Option 0 confuses checking with survival — SOURCE plates are discarded after the compile, exactly as @Override’s are. Option 1 is the trap itself — CLASS is indeed the default, but the eye cannot read it. Option 2 is half right and fatally wrong: RUNTIME is correct, the default is not. Option 4 invents an eye it does not have — isAnnotationPresent answers false for everything below RUNTIME.',
      },
      {
        q: '@LedCapable(maxSeats = 24) sits on class Guide; the ordinary Trekker carries no plate. Predict the three verdicts of the wiring walk.',
        options: [
          'Guide answers true; Trekker answers true as well, since both are roster members; the read answers 24.',
          'Guide answers true; Trekker answers false; and getAnnotation on Trekker throws an exception for the missing plate.',
          'Guide answers true; Trekker answers false; and the full read on the Guide type — the plate, then its maxSeats element — answers 24.',
          'Guide answers false, because the plate belongs on a method; Trekker answers false; and the read answers 24 only by the default.',
          'Guide answers true; Trekker answers false; and led.maxSeats() answers 0, because maxSeats is a field the tool reads, not an element.',
        ],
        answer: 2,
        explain: 'Option 2 is the pinned walk: presence true on Guide, false on Trekker, and the value 24 read off the plate instance in one line. Option 0 invents membership-based wiring — the probe asks the Class object, and the Trekker type carries no plate. Option 1 mistakes the null return: getAnnotation hands back a reference to nothing, never an exception — the craft is ask first, read second. Option 3 misplaces the plate — it rides the type declaration, which is exactly what @Target(ElementType.TYPE) confines. Option 4 misreads the element: maxSeats() is a method-like element with default 24, not a field, and no path answers 0.',
      },
      {
        q: 'Which declaration creates the club’s annotation type so that maxSeats carries the standing default 24?',
        options: [
          '@interface LedCapable { int maxSeats() default 24; }',
          'interface LedCapable { int maxSeats() default 24; }',
          '@class LedCapable { int maxSeats() = 24; }',
          '@interface LedCapable { int maxSeats = 24; }',
          'annotation LedCapable { int maxSeats() default 24; }',
        ],
        answer: 0,
        explain: 'Option 0 is the pinned form: the @ on interface declares an annotation type, and the element is method-like — int maxSeats() — with a default clause supplying 24 whenever a use omits it. Option 1 drops the @ and so declares an ordinary interface, where the line is not even legal — there, default marks default methods, not element fallbacks. Option 2 invents an @class keyword that does not exist. Option 3 writes a field-shaped constant — annotation types declare elements, not fields, and it is the element maxSeats() that a use fills. Option 4 invents an annotation keyword — the language has none; the @interface pair is the whole trick.',
      },
      {
        q: 'Following the Effective Java verdict on markers: when is a marker INTERFACE the right choice over a marker annotation?',
        options: [
          'When the mark must also land on methods and fields — interfaces travel to every landing place.',
          'When you will write methods that accept only the marked objects — the marker becomes a parameter type the compiler checks, as Serializable does.',
          'When the mark must carry values, such as a seat ceiling of 24.',
          'When the tools must read the mark at run time by reflection.',
          'Never — marker annotations replaced marker interfaces when annotations arrived.',
        ],
        answer: 1,
        explain: 'Option 1 is the item 41 rule: a marker interface defines a type, so a parameter of that type refuses unmarked arguments at compile time — Serializable’s own trick. Option 0 reverses the strengths — only classes and interfaces can implement an interface, so marks that must land on methods or fields force an annotation. Option 2 reverses the mechanism — values live in annotation elements, and interfaces carry none. Option 3 names the annotation’s own strength — the RUNTIME read is exactly what an interface cannot give a tool. Option 4 is the claim the verdict exists to refuse — both keep their jobs, each where its check happens: the compiler’s desk for the type, the tool’s eye for the metadata.',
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
            q: 'The naming-pattern census, recited. The old DutyBoard carried three methods spelled lead-something: leadKalsubai, leadRajgad, leadCleanup. State the honest census, name the liar, and explain why the re-spelled leadKalsubai — one s short — failed without a single complaint.',
            solution: [
              'Take the three spellings as the pins hold them: leadKalsubai, leadRajgad and leadCleanup, every one of them a hit for the old scan, which kept names starting with lead.',
              'So, the honest census is two: leadKalsubai leads the Kalsubai day trek — the 500-rupee seat of 5.1’s refund walk — and leadRajgad leads the Rajgad fort trek; both are true intents.',
              'Now, name the liar: leadCleanup is the litter patrol — housekeeping, honest work, and no kind of leading; the scan counts it all the same, so the board over-reports by exactly one lie, $3 - 2 = 1$.',
              'Check the typo lane: the re-spelled leadKalsubai matches nothing, because a misspelled name simply is not the pattern — no error, no warning, and the Kalsubai leader line vanishes from the board.',
              'Hence the two failures every naming pattern carries: it over-counts meanings it cannot read, and it fails silently on the spellings it cannot match — and neither failure says a word.',
            ],
            answer: '3 spelled, 2 meant — leadCleanup is the liar; the re-spelled line failed silently because a misspelled name just is not the pattern, and no tool ever complains.',
          },
          {
            q: 'The declaration, token by token. Write the club’s annotation type in the bare pinned form, then the meta-annotated form a tool-readable plate needs. Say what the @ does, what shape an element has, and what the default 24 means for a bare use.',
            solution: [
              'Take the bare form: @interface LedCapable { int maxSeats() default 24; } — one annotation type, one element, one default.',
              'So, the @ before interface declares an annotation type — a mark to be applied to declarations, never implemented as a contract; it files as LedCapable.java and compiles to LedCapable.class, the ch. 1 census riding unchanged.',
              'Now, the element: int maxSeats() looks exactly like a method with no parameters and no body — a value slot the use may fill — and default 24 is what answers when the use does not fill it: the standing seat ceiling the 4.2 contract census pinned.',
              'Check the bare use: @LedCapable alone on a class is legal, and the reader still calls led.maxSeats() and hears 24 — the default fills every omission.',
              'Hence the tool-readable form: add @Retention(RetentionPolicy.RUNTIME) so the plate survives into the running program, and @Target(ElementType.TYPE) so it may land on types only.',
            ],
            answer: '@interface LedCapable { int maxSeats() default 24; } — the @ declares the annotation type, the element is method-like, and the default 24 answers every bare use; RUNTIME retention and a TYPE target make the plate tool-readable.',
            figures: [
              {
                caption: 'The declaration plate — the @interface form, the method-like element with its default 24, and the two use registers beside it.',
                svg: jav53DeclSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The wiring walk. The plate @LedCapable(maxSeats = 24) sits on class Guide; the ordinary Trekker carries no plate. Predict isAnnotationPresent on both classes, what getAnnotation returns on each, and the value led.maxSeats() answers — and say what changes if the use had been the bare @LedCapable.',
            solution: [
              'Take the two types as marked: Guide carries the plate on its type declaration; the Trekker type carries none — its contracts, by the 4.2 census, are Refundable only.',
              'So, probe both types: the isAnnotationPresent read answers true on Guide — the plate is there — and false on Trekker, which never carried one.',
              'Now, read both: getAnnotation returns the LedCapable plate instance on Guide, and null on Trekker — a reference to nothing, never an exception, so the tool asks first and reads second.',
              'Check the value: the getAnnotation read on Guide hands back the plate, and asking it maxSeats() answers 24 — the wiring layer in one line, the value the use spelled.',
              'Hence the bare use changes nothing the tool can see: @LedCapable alone still reads 24, because the default fills the omission — spelling the element out was documentation, not difference.',
            ],
            answer: 'Guide true, Trekker false; the plate instance versus null; led.maxSeats() answers 24 — and the bare use answers the same 24 by its default.',
          },
          {
            q: 'The retention census. Name the three levels, place @Override and the club’s LedCapable on their shelves, and say exactly what the roster tool reads if the LedCapable declaration forgets @Retention(RetentionPolicy.RUNTIME) altogether.',
            solution: [
              'Take the census: three levels — SOURCE, CLASS and RUNTIME — and one eye, reflection, which reads RUNTIME plates only.',
              'So, place the first witness: @Override is SOURCE — the compiler checks the override and throws the plate away, and nothing of it rides into the class file.',
              'Now, place the second: LedCapable must be RUNTIME — the roster tool reads it at run time, while building the board, so its declaration carries @Retention(RetentionPolicy.RUNTIME).',
              'Check the forgotten meta-annotation: the silent default is CLASS — the plate is written into the class file yet stays invisible to reflection, so isAnnotationPresent answers false even though the source plainly carries the plate.',
              'Hence the standing law for every tool-read plate: @Retention(RetentionPolicy.RUNTIME), written as a reflex — the annotation era’s own silent failure is the default shelf.',
            ],
            answer: 'SOURCE — @Override, discarded after the compile; CLASS — the unseen default; RUNTIME — LedCapable, the tool’s shelf; forgotten, the declaration lands on CLASS and the tool reads nothing.',
          },
          {
            q: 'The targets census. A new club annotation is declared @Target({ElementType.METHOD, ElementType.TYPE}). List the places it may and may not land, predict the compiler’s verdict on a misplaced field use, and say what the old naming convention could ever have refused.',
            solution: [
              'Take the census from the braces: the annotation may mark method declarations and type declarations — the two ElementTypes named in the set.',
              'So, it may not land on fields or parameters: those landing places have values of their own — ElementType.FIELD, ElementType.PARAMETER — and neither is in this set.',
              'Now, the misplaced use: the annotation on a field declaration is a compile error, refused on the spot — the guard is the compiler’s, and it is an error, not a warning.',
              'Check the convention’s verdict: the old naming pattern could refuse nothing — the lead- spelling could be pasted onto any name anywhere, and no tool ever said no.',
              'Hence the trade the plate makes good: confinement — the same mechanism that refuses the typo refuses the misplacement, and both refusals happen at compile time.',
            ],
            answer: 'Methods and types — yes; fields and parameters — no, a compile error; and the convention, having no compiler behind it, could never refuse anything.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The item 40 law, priced at the check-in desk. Divya writes public boolean equals(Member other) for the roster and believes she has overridden equals. The desk drops the five roster objects plus one duplicate Divya record into a set of Member. Predict the set’s size with her slip and with a true override, and say exactly how @Override catches the slip.',
            solution: [
              'Take the two signatures: equals(Member other) is a new signature — an overload — while the inherited equals takes an Object; the slip never touches the inherited method.',
              'So, with the slip the set calls the inherited equals, which compares references; the duplicate Divya record is a distinct object, so nothing is refused and the set counts 6 — five members plus one duplicate.',
              'Now, with a true override — equals(Object o), calling super.equals first and then the fields, the ch. 4 craft — the duplicate is recognised as equal and refused: the set counts 5, the roster census.',
              'Check the annotation: write @Override above her slipped signature and the compiler refuses it — the method does not override or implement a supertype method — a compile error at the desk, not a wrong count in the season.',
              'Hence the item 40 law: every override carries @Override; the annotation is one line, and it is the only line standing between 5 and 6.',
            ],
            answer: '6 with the slip — the inherited reference-equality refuses nothing; 5 with the true override; and @Override turns the slip into a compile error on the spot.',
          },
          {
            q: 'The item 41 verdict, priced at the archive desk. The club wants one door that accepts only member sheets marked storable, and one tool that discovers lead-capable classes at run time. Choose marker interface or marker annotation for each, justify with where each check happens, and name the standard library’s standing marker-interface witness.',
            solution: [
              'Take the archive door: a method that accepts only marked objects — the mark belongs on the type, because the check belongs to the compiler.',
              'So, choose the marker interface for the door: a parameter of the marker type refuses every unmarked sheet at compile time — Serializable is the standard library’s standing witness of exactly this trick.',
              'Now, take the wiring tool: it must discover classes at run time, by reflection — the check belongs to the eye, so the mark must be readable where the eye reads.',
              'So, choose the annotation with RUNTIME retention for the tool: a plate on the type, read by isAnnotationPresent and getAnnotation — metadata the tool reads, never a type the compiler checks.',
              'Check the division of labour: the interface defines a type the compiler checks; the annotation marks metadata the tools read — item 41’s both-keep-their-jobs verdict, priced on the club’s two desks.',
              'Hence the rule of thumb the verdict leaves behind: if you will write methods that accept only the marked objects, reach for the interface; if the mark must reach where no interface can, reach for the plate.',
            ],
            answer: 'The archive door takes a marker interface — a compiler-checked type, as Serializable witnesses; the discovery tool takes a RUNTIME annotation — tool-read metadata; both keep their jobs.',
            figures: [
              {
                caption: 'The marker interface versus the marker annotation — Serializable’s compile-time type check beside the plate’s run-time read.',
                svg: jav53MarkerSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
