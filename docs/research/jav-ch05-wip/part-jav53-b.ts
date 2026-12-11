import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE WIRING READ: the roster tool's two probes on    */
/* the Class objects — Guide's plate answering true and reading 24,   */
/* the ordinary Trekker's bare type answering false.                    */
/* ------------------------------------------------------------------ */

function jav53WiringSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 840 484" role="img" aria-label="The wiring read. The roster tool, the reflection eye, runs two probes on Class objects. Probe one, is the plate present: Guide.class.isAnnotationPresent of LedCapable.class answers true, because the Guide type carries the plate @LedCapable(maxSeats = 24); the ordinary Trekker type carries no plate and answers false. Probe two, read the plate: LedCapable led equals Guide.class.getAnnotation of LedCapable.class, and led.maxSeats() answers 24 — the wiring layer in one line. On Trekker the read would hand back null — a reference to nothing, never an exception. The law strip: the plate rides on the type — Guide answers true, the ordinary Trekker false, and the value reads in one line.">`)
  parts.push(`<defs><marker id="jav53bArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="420" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the wiring read — the tool asks the class, and the plate answers</text>`)
  // the tool plate
  parts.push(`<rect x="24" y="48" width="330" height="330" rx="10" fill="none" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="189" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">the roster tool — the reflection eye</text>`)
  parts.push(`<text x="40" y="102" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">two probes, on the Class object:</text>`)
  parts.push(`<text x="40" y="126" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">probe 1 — present?</text>`)
  parts.push(`<text x="40" y="148" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Guide.class.isAnnotationPresent(</text>`)
  parts.push(`<text x="52" y="166" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">LedCapable.class)</text>`)
  parts.push(`<text x="40" y="190" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">Guide → true · Trekker → false</text>`)
  parts.push(`<text x="40" y="214" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">probe 2 — read:</text>`)
  parts.push(`<text x="40" y="236" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">LedCapable led =</text>`)
  parts.push(`<text x="40" y="254" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Guide.class.getAnnotation(</text>`)
  parts.push(`<text x="52" y="272" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">LedCapable.class);</text>`)
  parts.push(`<text x="40" y="296" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">led.maxSeats() → 24</text>`)
  parts.push(`<text x="40" y="322" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">on Trekker the read hands back null —</text>`)
  parts.push(`<text x="40" y="340" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">a reference to nothing, never an exception</text>`)
  parts.push(`<text x="40" y="364" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">ask first, read second</text>`)
  // the Guide plate
  parts.push(`<rect x="420" y="48" width="396" height="150" rx="10" fill="none" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="618" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">class Guide</text>`)
  parts.push(`<rect x="448" y="88" width="250" height="58" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="573" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">@LedCapable(maxSeats = 24)</text>`)
  parts.push(`<text x="573" y="134" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the plate the class carries</text>`)
  parts.push(`<text x="618" y="170" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">extends Member · the tier-G members: Asha, Esha</text>`)
  // the Trekker plate
  parts.push(`<rect x="420" y="222" width="396" height="118" rx="10" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="618" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#64748b">class Trekker — the ordinary trekker</text>`)
  parts.push(`<text x="618" y="274" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">no plate — nothing for the eye to read</text>`)
  parts.push(`<text x="618" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">implements Refundable only — the 4.2 census</text>`)
  parts.push(`<text x="618" y="318" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">isAnnotationPresent → false</text>`)
  // the probe arrows and verdicts
  parts.push(`<line x1="358" y1="117" x2="444" y2="117" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav53bArrow)"/>`)
  parts.push(`<text x="401" y="104" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">true</text>`)
  parts.push(`<line x1="358" y1="280" x2="416" y2="280" stroke="#94a3b8" stroke-width="1.5" marker-end="url(#jav53bArrow)"/>`)
  parts.push(`<text x="387" y="268" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">false</text>`)
  // the law strip
  parts.push(`<rect x="24" y="404" width="792" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="420" y="426" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the plate rides on the type — Guide answers true, the ordinary Trekker false</text>`)
  parts.push(`<text x="420" y="446" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">and the value reads in one line — led.maxSeats() is 24</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks53b: Block[] = [
  {
    kind: 'heading',
    text: 'The declaration: an interface with an @',
  },
  {
    kind: 'para',
    text: 'The club’s own plate is declared in one short file, and every token of the declaration is load-bearing. The form is @interface — the familiar interface keyword with an @ in front — and it declares an annotation type, a new kind of type whose business is to be applied to other declarations rather than implemented by classes. Here is the whole of it, the pinned form: @interface LedCapable { int maxSeats() default 24; } — the annotation type LedCapable, carrying one element. No body, no constructors, no state: a shape for a fact, waiting to be read.',
  },
  {
    kind: 'algorithm',
    title: 'The declaration — the bare pinned form',
    lines: [
      { code: 'public @interface LedCapable {', note: 'the @ on interface — an annotation type, not a contract' },
      { code: '  int maxSeats() default 24;', note: 'the element — method-like; the default is the standing seat ceiling' },
      { code: '}', note: 'declared once, in LedCapable.java — used many times' },
    ],
    note: 'The ch. 1 file census rides the new declaration kind unchanged: the public type lives in LedCapable.java and compiles to LedCapable.class, one type per file, exactly as Member did in ch. 3. The @ does not change the filing; it changes the business — this type will be applied to Guide, never implemented by it.',
  },
  {
    kind: 'para',
    text: 'Read the body the way the compiler reads it. int maxSeats() is an element — a declaration that looks exactly like a method with no parameters and no body, and it names a value slot that a use may fill. default 24 is the element’s default: the value that answers when a use omits it — and the club’s 24 is no accident, it is the standing seat ceiling MAX_SEATS 24 that the 4.2 contract census pinned, riding again as the plate’s fallback. An annotation type with no elements at all is a marker annotation — a pure mark, like @Override; LedCapable is a valued one, and its value is the ceiling.',
  },
  {
    kind: 'para',
    text: 'The use is a different register from the declaration, and keeping the two apart is half the craft. A declaration is written once; a use is written wherever a declaration is to be marked, and it looks like this: @LedCapable(maxSeats = 24) on class Guide — the type name with its @, the element filled as a name = value pair, placed just above the declaration it marks. When every element has a default, the use may go bare — @LedCapable alone on a class — and maxSeats() still answers 24, the default filling the omission. One element name is special: an element named value may be written without its name at the use, which is why single-valued annotations read so clean in the wider world.',
  },
  {
    kind: 'algorithm',
    title: 'The use — the plate on the Guide type',
    lines: [
      { code: '// the full use — the element spelled out', note: '' },
      { code: '@LedCapable(maxSeats = 24)', note: 'the plate on the Guide type, the lead-capable subtype of ch. 4' },
      { code: 'public class Guide extends Member implements Permitted { /* body */ }', note: 'one bloodline, the lead permit — the ch. 4 census, unchanged' },
      { code: '// the bare use — the default fills the omission', note: '' },
      { code: '@LedCapable', note: 'legal: maxSeats() still answers 24 — the standing seat ceiling' },
    ],
    note: 'The plate changes none of the Guide body — no semantics move, nothing re-prices, canLead answers as it answered in ch. 4. What changes is what tools can know about the type; the roster tool of the next section is the plate’s first customer.',
  },
  {
    kind: 'para',
    text: 'The element itself has a census, and it is short: an element may be a primitive, a String, a Class, an enum type, an annotation, or an array of any of those — and nothing else. No Member, no Trail, no live roster object: the values must be spelled in the source, at the use, readable without running a single constructor. That is why an element can carry a seat ceiling or a Class literal, but never a constructed object. The constraint is not pedantry — a plate is read by tools that never run the club’s code, so every value on it must survive being read cold.',
  },
  {
    kind: 'list',
    items: [
      'A primitive — int maxSeats(), the club’s seat ceiling.',
      'A String — a name, a code, a label.',
      'A Class literal — a type named, never constructed.',
      'An enum constant — one of a closed census.',
      'An annotation — a plate riding a plate.',
      'An array of any of these — several values, one element.',
    ],
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Annotation type',
        def: 'The declaration @interface LedCapable { … } — a type declared like an interface with an @ in front, whose business is to be applied to other declarations. It lives in its own file and compiles to its own class file, like every type.',
      },
      {
        term: 'Element',
        def: 'A value slot declared inside an annotation type, shaped exactly like a method with no parameters and no body — int maxSeats(). A use fills the element as a name = value pair; nothing else on the plate carries data.',
      },
      {
        term: 'Default value',
        def: 'The value an element answers when the use omits it — default 24 for maxSeats. A plate whose every element has a default may be used bare, @LedCapable alone.',
      },
      {
        term: 'Marker annotation',
        def: 'An annotation type with no elements at all — a pure mark, like @Override. The wiring works the same; there is simply nothing to read but presence.',
      },
      {
        term: 'Reflection',
        def: 'The facility by which a running program inspects its own loaded classes — the eye this lesson wires. The annotation probes isAnnotationPresent and getAnnotation are reflection calls on the Class object.',
      },
      {
        term: 'Class object and class literal',
        def: 'Every loaded type has one Class object — the type’s mirror in the running program. The class literal Guide.class names that mirror in code; the probes live on it.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Declaration once, use everywhere',
    text: 'The declaration @interface LedCapable { int maxSeats() default 24; } is written once and lives in its own file; the uses @LedCapable(maxSeats = 24) are written at every declaration the fact belongs to. Confusing the two registers is the beginner’s standing slip: filling the element inside the declaration as if the declaration were a use, or annotating a use as if it declared the type. The declaration owns the shape — which elements exist and what each defaults to; the use owns the values — what this particular marked declaration says.',
  },
  {
    kind: 'para',
    text: 'Before the wiring, one honest paragraph about what the plate does: nothing. An annotation changes no semantics — the marked class compiles and runs exactly as it would unmarked, dispatches the same, prices the same, refunds the same. This is not a weakness; it is the design. The plate is a fact held still for tools to read: the compiler is one such tool, the roster tool is another, and neither needs the fact to change behaviour to make it valuable. Metadata that changed behaviour on the sly would be a hidden method call — the plate is a label, and labels are read, never executed.',
  },
  {
    kind: 'heading',
    text: 'The wiring: reflection reads the plates',
  },
  {
    kind: 'para',
    text: 'The reader of the plate is reflection, the same facility the old tool used for its name scan — but pointed at plates now instead of spellings. Every loaded type has one Class object, the type’s mirror in the running program, and the class literal — Guide.class, Trekker.class, LedCapable.class — names that mirror in code. On that mirror live the two probes this section needs: isAnnotationPresent, which asks whether a plate of a given annotation type is present, and getAnnotation, which reads the plate itself. Reflection is the eye; the plates are what it sees; and unlike the old scan, the eye is reading facts the compiler has already checked.',
  },
  {
    kind: 'para',
    text: 'Walk the wiring on the two classes the census cares about. The Guide type carries the plate, so the presence read on the Guide type — the isAnnotationPresent probe with the LedCapable plate as its argument — answers true. The ordinary Trekker type carries no plate — its contracts, by the 4.2 census, are Refundable only — so the same probe answers false on the Trekker type. And the reading probe behaves differently on each: on Guide it returns the plate instance, on Trekker it returns null — a reference to nothing, not an exception. The footgun is standard issue: dereference before checking presence, and the tool crashes on the Trekker line; ask first, read second, and the walk never stumbles.',
  },
  {
    kind: 'figure',
    caption: 'The wiring read. The roster tool — the reflection eye — runs its two probes on the Class objects: the presence probe answers true on Guide, whose type carries the plate @LedCapable(maxSeats = 24), and false on the ordinary Trekker, whose type carries no plate; the reading probe returns the plate instance on Guide and would return null on Trekker. The value reads in one line — led.maxSeats() is 24.',
    svg: jav53WiringSvg(),
  },
  {
    kind: 'algorithm',
    title: 'The roster tool — the wiring, end to end',
    lines: [
      { code: 'if (Guide.class.isAnnotationPresent(LedCapable.class)) {', note: 'the probe — true on the Guide type' },
      { code: '  LedCapable led = Guide.class.getAnnotation(LedCapable.class);', note: 'the read — the plate instance' },
      { code: '  System.out.println("Guide — lead-capable, max seats " + led.maxSeats());', note: 'the value — 24, the standing ceiling' },
      { code: '}', note: 'the presence asked first, the value read second' },
      { code: '// on the ordinary Trekker: the probe answers false,', note: 'the plate rides the type, and the Trekker type has none' },
      { code: '// and getAnnotation would hand back null — never an exception', note: 'ask first, read second — the walk never stumbles' },
    ],
    note: 'Two probes, one guard, one read: the whole tool. The output line prints Guide — lead-capable, max seats 24, and the Trekker line prints nothing at all, because the tool never reads what the presence probe has refused.',
  },
  {
    kind: 'table',
    caption: 'The wiring walk’s verdicts, probe by probe — the Guide type carries the plate; the ordinary Trekker does not.',
    head: ['The probe, on the Class object', 'Guide', 'The ordinary Trekker'],
    rows: [
      ['isAnnotationPresent(LedCapable.class)', 'true — the plate is present on the type', 'false — no plate to find'],
      ['getAnnotation(LedCapable.class)', 'the LedCapable plate instance', 'null — a reference to nothing, not an exception'],
      ['the read, led.maxSeats()', '24 — the value the use spelled', 'no read — the probe answered false first'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the one line that matters, because the pins call it the wiring layer in one line: the getAnnotation read on the Guide type hands back the plate, and asking it maxSeats() answers 24. The declaring programmer wrote the plate onto the type; the tool-writing programmer wrote the probe against it; and the two never met — the annotation is the hand-off, reflection the courier. The board then walks the roster exactly as the club’s loops always have: for each of the five members, ask the object’s class, and print the members whose class answers true. Two names survive — Asha and Esha, the tier-G guides — and the leader board is wired, not hand-listed.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Wire the leader board by reflection on both classes',
    steps: [
      'Take the two classes exactly as marked: Guide carries @LedCapable(maxSeats = 24) on its type declaration; the ordinary Trekker carries no plate — its contracts, by the 4.2 census, are Refundable only. The tool will ask each Class object, never each object’s fields.',
      'So, probe Guide: the isAnnotationPresent read answers true — the plate is present on the type — and every Guide object, Asha’s and Esha’s among them, answers for it through the shared mirror.',
      'Now, probe Trekker: the same question answers false. The reading probe getAnnotation would hand back null on this class — a reference to nothing, never an exception — so the tool asks first and reads second, and the Trekker line never crashes the board.',
      'Check the read on Guide: the getAnnotation probe hands back the plate, and asking it maxSeats() answers 24 — the value the use spelled, and the same 24 that would answer had the use gone bare, the default filling the omission. The wiring layer in one line.',
      'Hence the printed board, five members walked, two names surviving: Asha — lead-capable, max seats 24; Esha — lead-capable, max seats 24. The footer carries the 5.1 ratings census unchanged — five guide ratings {4, 5, 4, 5, 3}, sum 21, honest mean 4.2 — because the wiring carries facts about types, and the arithmetic of the facts stays exactly where ch. 2 and 5.1 left it.',
    ],
    answer: 'Guide answers true and reads 24; the ordinary Trekker answers false and would read null; the board prints the two guides Asha and Esha, both at max seats 24, with the ratings census mean 4.2 riding along unchanged.',
  },
  {
    kind: 'equation',
    latex: '(4 + 5 + 4 + 5 + 3) \\div 5 = 4.2',
    note: 'The board’s footer rides the 5.1 ratings census through the wiring unchanged: five guide ratings, sum 21, honest mean 4.2. Annotations carry facts about declarations; the arithmetic of the facts is not theirs to touch.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The wiring layer in one line',
    text: 'A naming pattern asked every future reader to know a convention; a plate asks only the tool. The declaration once, the use at every marked declaration, the probe at run time — three moves, possibly three different programmers, one fact carried without a meeting. That is the wiring layer: the annotation is the contract between the declarer and the tool, and reflection is the courier who never reads what he carries.',
  },
  {
    kind: 'para',
    text: 'The walk, though, quietly depended on a question neither section asked: where does the plate live? If the compiler discards it after checking, the eye at run time sees nothing; if it rides into the class file but reflection cannot find it, the eye sees nothing all the same — and both failures are silent, in exactly the 2016 way. The answer is a census of three levels — retention — and a census of landing places — targets — and together they close the wiring layer’s last door.',
  },
]
