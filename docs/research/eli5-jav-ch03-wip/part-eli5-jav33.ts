import type { Block, Lesson } from '../../src/data/library/types'
export const blocks33a: Block[] = [
  {
    kind: 'heading',
    text: 'Data that is just data',
  },
  {
    kind: 'para',
    text: 'Chapter 3 gave the club’s facts a home in the language. Do you remember the two builders? Lesson 3.1 built Member. It gave her six fields. It gave her three chained constructors. Its static counter reached 5. Lesson 3.2 put Trail on the witness stand. It proved equals and hashCode inseparable. The hand-written class with both overridden held 1 entry in the HashSet. The class that forgot hashCode silently held 2. Now stand back from all that honest work. Ask a small question. What was most of it *for*? The Trail of 3.2 never really had behaviour. It held a name, an altitude and a fee. Every method it carried — the constructor, the accessors, equals, hashCode, toString — existed only to serve those three values. That shape is everywhere in the club’s books. A fee entry is that shape. A season tuple is that shape. A row of the trail table is that shape. Data. Ceremony around the data. Nothing else. Once you see the shape, you cannot unsee it.',
  },
  {
    kind: 'para',
    text: 'Give the shape its name. A **data carrier** is a type whose whole job is to hold values honestly. It constructs them. It reads them back. It compares them, hashes them and prints them. It has no behaviour of its own beyond that service. Can you write such a type by hand? Java let programmers do it for most of the language’s life. And the cost was never the typing. The cost was the forgetting. A tired programmer skips one method, and the compiler says nothing. The 3.2 proof showed a Trail class whose equals was overridden while its hashCode was not. The class compiled happily. It ran happily. It answered the HashSet question wrongly — two entries where one was true. Why? Equal objects had landed in different buckets. The ceremony was the bug surface. So picture a form of declaration that makes the ceremony impossible to get wrong. It would kill the whole bug class at one stroke.',
  },
  {
    kind: 'para',
    text: 'Java 16 shipped exactly that form. It is called a **record** — the language’s one-line way to declare a data carrier. The record was previewed in JDK 14. It was delivered as a final language feature in JDK 16. A record has two parts. The **header** names every value the carrier holds. Then comes the body, and the body is usually empty. Empty, because the compiler fills in the work. Here is the club’s Trail as a record:',
  },
  {
    kind: 'algorithm',
    title: 'The one line — Trail as a record',
    lines: [
      { code: 'record Trail(String name, int altitude, int fee) { }', note: 'the whole declaration: a header of three components, an empty body — nothing else to write' },
    ],
    note: 'One line stands for everything 3.2 wrote by hand — and, as the census below shows, for one artifact more than the hand-written version ever carried.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Record',
        def: 'A class-like declaration for transparent, immutable data — data anyone may read and nobody may change. You write a header listing the carrier’s components. From that header the compiler writes the fields and six artifacts: the constructor, the accessors, equals, hashCode, toString and the deconstruction. Declared with the record keyword. A final form of class, so it cannot be extended.',
      },
      {
        term: 'Component',
        def: 'One named value in a record’s header. Name, altitude and fee are Trail’s three components. Each one becomes a private final field of the record. Each one also grows a component-style accessor with the same name.',
      },
      {
        term: 'Data carrier',
        def: 'A type whose whole job is to hold values. It constructs them, reads them, compares them, hashes them and prints them. It has no behaviour of its own. The season book’s trail rows are the picture: each holds a name, a height and a fee — and does nothing else. The record is the language’s dedicated declaration for this shape.',
      },
      {
        term: 'Immutable',
        def: 'Unchangeable after construction. An immutable object sits in exactly one state — the state it was born in. So you can share it freely, even between threads, with no locking. Ch. 2 met the idea in String. Records make it the default, not a discipline.',
      },
      {
        term: 'Canonical constructor',
        def: 'The constructor whose parameter list matches the record header exactly — Trail(String name, int altitude, int fee). Every record has one. The compiler writes it for you, unless the body asks to help — and that helper is the compact constructor of the next section.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'JDK 14 preview, JDK 16 final — the record’s short road',
    text: 'Records entered the language as a preview feature in JDK 14. They were delivered as a final feature in JDK 16. By Java standards, that is a short road. The question behind them was old. For years the community had circled it. How should a language say "this type is nothing but its data" without a page of ceremony? The answer that shipped is the one this lesson walks. Its parts: immutable components, generated equality, and a header pattern matching can consume. The preview year mattered too. The form landed only after its semantics had been argued honest.',
  },
  {
    kind: 'para',
    text: 'The craft pole said it first, and it is worth hearing the echo. Effective Java item 17 says: minimise mutability. It prices the immutable class by five rules. Provide no mutator methods. Prevent subclassing. Make all fields final. Make all fields private. Keep exclusive access to any mutable component. Now watch the record. It is the language itself compressing the first four rules into a single header. The components are final by law. The class cannot be extended. And no mutator can be declared, because no field can be reassigned. The fifth rule — the mutable-component hazard — the record cannot enforce for you. This lesson prices that hazard honestly below. And what does the record add beyond the craft? One guarantee, the one this chapter needs most: the equality ceremony is generated, not remembered. That is the gift you are about to open.',
  },
  {
    kind: 'heading',
    text: 'The record census: six artifacts from one line',
  },
  {
    kind: 'para',
    text: 'Here is the census that gives the lesson its name. From the single line record Trail(String name, int altitude, int fee) { }, the compiler generates six artifacts. Count them on your fingers. The **canonical constructor** carries the header’s exact shape. The **component accessors** come one per component. They are named name(), altitude() and fee(). The equals compares every component. The hashCode hashes exactly the same components. The toString prints the honest bracketed form. And the sixth artifact, the **deconstruction**, is not a method at all. It is the header itself. Pattern matching can consume it to take a record back apart, one component at a time. Six artifacts. And not one of them typed by the club.',
  },
  {
    kind: 'list',
    items: [
      '**The canonical constructor** — Trail(String name, int altitude, int fee): the header’s shape, the only door a Trail comes through.',
      '**The component accessors** — name(), altitude(), fee(): one per component, component-style, never get-prefixed.',
      '**equals** — every component compared, all five laws of the 3.2 contract held.',
      '**hashCode** — the same components hashed: the 3.2 law obeyed by construction, never by discipline.',
      '**toString** — the honest bracketed census, Trail[name=Kalsubai, altitude=1646, fee=500].',
      '**The deconstruction** — the header as a recipe pattern matching consumes to pull a record apart.',
    ],
  },
  {
    kind: 'figure',
    caption: 'The one-line expansion. Left: the whole declaration — record Trail(String name, int altitude, int fee) { }. Right: the six artifacts the compiler writes from it. The canonical constructor. The component accessors name(), altitude() and fee(). equals. hashCode. toString. And the deconstruction. The bottom strip states the verdict: the 3.2 bug class — equals written without hashCode — cannot happen on a record.',
    svg: jav33ExpandSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the naming law first. It startles programmers who grew up on getters. The accessors are component-style. They are name(), altitude(), fee() — the same word as the component. Not getName(), getAltitude(), getFee(). So where does the get prefix come from? From the **bean convention** — the get-prefixed naming style of the mutable class world, where getters and setters travel in pairs. A record has no setters to pair with. So Java chose the component name over the prefix. And yes, a field and a method may share a name. The parentheses tell them apart. The result reads well at the call site. kalsubai.altitude() names exactly the component it returns. Try saying it out loud. It sounds like the header.',
  },
  {
    kind: 'table',
    caption: 'The accessor census — component-style, by the record’s law, beside the bean convention a hand-written class would carry.',
    head: ['Component', 'The record generates', 'The bean convention would say'],
    rows: [
      ['name — a String', 'String name()', 'String getName()'],
      ['altitude — an int', 'int altitude()', 'int getAltitude()'],
      ['fee — an int', 'int fee()', 'int getFee()'],
    ],
  },
  {
    kind: 'para',
    text: 'The census names the callable artifacts. Underneath them sits the state. Each component becomes a private final field. It is **implicitly final** — final by the language’s own law, not by the programmer’s discipline. That is why no setter can ever exist. That is why the record is called an immutable data carrier. What follows is the compiler’s equivalent, written as you would have had to write it. It is the listing a hand-author produces to stand in for the one line above. Read it twice. Once for respect. Once for suspicion. Every line in it is a line the 3.2 proof showed a human can forget.',
  },
  {
    kind: 'algorithm',
    title: 'The compiler’s equivalent — what the one line stands for',
    lines: [
      { code: 'final class Trail {', note: 'records are implicitly final — no subclasses, ch. 4’s doorstep' },
      { code: '  private final String name;', note: 'the header’s first component — a field, immutable by law' },
      { code: '  private final int altitude;', note: 'the second — the same three words every time' },
      { code: '  private final int fee;', note: 'the third' },
      { code: '  Trail(String name, int altitude, int fee) {', note: 'ARTIFACT 1 — the canonical constructor, the header’s shape' },
      { code: '    this.name = name;', note: 'the implicit assignments, written by the compiler' },
      { code: '    this.altitude = altitude;' },
      { code: '    this.fee = fee;' },
      { code: '  }' },
      { code: '  public String name() { return name; }', note: 'ARTIFACT 2 — the accessors, component-style' },
      { code: '  public int altitude() { return altitude; }', note: 'no get prefix — the record’s naming law' },
      { code: '  public int fee() { return fee; }', note: 'one accessor per component, three in all' },
      { code: '  public boolean equals(Object other) {', note: 'ARTIFACT 3 — every component compared' },
      { code: '    return other instanceof Trail t', note: 'the type test and the cast in one — pattern matching' },
      { code: '        && t.name.equals(name) && t.altitude == altitude' },
      { code: '        && t.fee == fee;' },
      { code: '  }' },
      { code: '  public int hashCode() {', note: 'ARTIFACT 4 — the same components hashed' },
      { code: '    return Objects.hash(name, altitude, fee);', note: 'the 3.2 law held by construction' },
      { code: '  }' },
      { code: '  public String toString() {', note: 'ARTIFACT 5 — the honest form' },
      { code: '    return "Trail[name=" + name + ", altitude=" + altitude' },
      { code: '        + ", fee=" + fee + "]";' },
      { code: '  }' },
      { code: '}', note: 'ARTIFACT 6 — the deconstruction — is not a method: the header itself teaches pattern matching to take a Trail apart, so it has no line in this listing' },
    ],
    note: 'The listing is the contract made visible: same fields, same assignments, same comparisons, same hash inputs, same printed form — but written by the compiler, every time, from one line.',
  },
  {
    kind: 'para',
    text: 'Print one record. Read what comes back. The generated toString is honest. It names the record. It brackets the state. It lists every component in declaration order — Trail[name=Kalsubai, altitude=1646, fee=500]. Now compare. 3.1 buried an identity hex: Member@1b6d3586. That is a class name at an address. It says nothing the club cared about. Then compare the hand-written member form "Asha (G, Pune, 412 km)" — the honest override 3.1 priced. The record’s form is a census. Every component, by name, in order, nothing hidden. A toString that forgets a component is a small lie. A generated one cannot forget.',
  },
  {
    kind: 'table',
    caption: 'The record session — one record, every generated method answering in turn.',
    head: ['Expression', 'Value', 'The artifact answering'],
    rows: [
      ['new Trail("Kalsubai", 1646, 500)', 'the record k', 'the canonical constructor — artifact 1'],
      ['k.name()', 'Kalsubai', 'the component accessor — artifact 2'],
      ['k.altitude()', '1646', 'the component accessor — artifact 2'],
      ['k.fee()', '500', 'the component accessor — artifact 2'],
      ['k.toString()', 'Trail[name=Kalsubai, altitude=1646, fee=500]', 'the honest toString — artifact 5'],
      ['k.equals(new Trail("Kalsubai", 1646, 500))', 'true', 'generated equals — artifact 3'],
      ['k.hashCode() == new Trail("Kalsubai", 1646, 500).hashCode()', 'true', 'generated hashCode — artifact 4'],
    ],
  },
  {
    kind: 'para',
    text: 'Now cash the verdict 3.2 paid for. Build two records from the same three components. k1 = new Trail("Kalsubai", 1646, 500). k2 = new Trail("Kalsubai", 1646, 500). Now ask the generated methods. equals answers true. Every component agrees. The hashCodes match. The same three components feed the same hash. Drop both into a HashSet. The set holds exactly 1 entry. The hash lands both in one bucket. equals confirms. The census closes. Remember the hand-written class that forgot hashCode? It held 2. The record cannot forget. That is the whole promise of the record, kept by the compiler. So the inseparability verdict — override equals, and hashCode must follow — changes shape. It stops being a discipline the programmer maintains. It becomes a fact the compiler maintains.',
  },
  {
    kind: 'equation',
    latex: 'x \\equiv y \\;\\Rightarrow\\; h(x) = h(y)',
    note: 'The record law, cashed. If two Trail records are equal — every component agrees — then their hash codes are equal too. Both methods are generated from the same header. So the implication cannot fail. The 3.2 discipline is now a guarantee.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Expand the record into its artifacts and name each',
    steps: [
      'Take the one line — record Trail(String name, int altitude, int fee) { } — and read its header as an order form. Three components: name a String, altitude an int, fee an int. The empty braces say "write everything for me."',
      'So, the first artifact: the canonical constructor Trail(String name, int altitude, int fee). It has the exact shape of the header. It is the only door through which a Trail comes into existence.',
      'Now, the second: the three component accessors — name(), altitude() and fee(). One per component. Component-style. No get prefix anywhere. The hand-written class would carry the trio getName(), getAltitude(), getFee().',
      'Check the middle three. equals compares all three components. hashCode hashes exactly the same three — the 3.2 law, same fields as equals, obeyed by construction. toString prints the honest census Trail[name=Kalsubai, altitude=1646, fee=500].',
      'Hence the sixth: the deconstruction. The same header doubles as a recipe. Pattern matching consumes that recipe to take a Trail back apart. Six artifacts from one line, and the compiler wrote every one.',
    ],
    answer: 'The six artifacts: the canonical constructor; the accessors name(), altitude(), fee(); equals; hashCode; toString; the deconstruction. The honest toString reads Trail[name=Kalsubai, altitude=1646, fee=500], and two same-component records are equals-true with matching hashCodes.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The record census is standing exam material',
    text: 'The OCA and OCP registers ask it straight. Which methods does a record generate? The constructor, the accessors, equals, hashCode, toString — six artifacts with the header’s deconstruction. What are the accessors called? Component-style — name(), not getName(). May a record be extended? No. May its components be reassigned? No again — implicitly final, both. The AP CS A Class-and-Object units ride the same census one register down. They ask you to write a record, read the generated toString, and predict whether two same-component instances are equal. Learn the census as a list you can recite. The options on the paper are always the near-misses.',
  },
  {
    kind: 'para',
    text: 'Honesty cuts both ways. So price the wrong tool too. When is a record wrong? When the data is not the whole story. A fee ledger that must accumulate a running total is mutable state. And Member behaves. It counts its own population with a static field. It owns a constructor census. So Member remains a class, not a row. A record is wrong when the representation may evolve. A class can change its private fields without touching a single caller. A record’s header is a public promise about its shape. The craft tip is the one the ground gives. Use a record for immutable data that is completely described by a set of values. Use a class when the data is mutable or the representation may change. And what the club keeps in records — Trail above all — is exactly that completely-described, never-changing shape.',
  },
]

// ---------------------------------------------------------------------------
// seat 33 part part-jav33-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE COMPACT GATE: the compact constructor as a      */
/* gate the parameter values pass before the fields set; the green    */
/* exit (the record born) and the red exit (the exception card).      */
/* ------------------------------------------------------------------ */

function jav33GateSvg(): string {
  const parts: string[] = []
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 470" role="img" aria-label="The compact gate. Two calls approach the gate panel: the passing call, new Trail of Kalsubai, 1646, 500, and the failing call, new Trail of Rajgad, minus 1318, 400 — a sign error. The gate is the compact constructor, Trail with no parameter list: if altitude is at most zero, throw new IllegalArgumentException with the message altitude must be positive. The green exit: 1646 passes, the implicit assignments run, and the record is born — Trail[name=Kalsubai, altitude=1646, fee=500], immutable from birth. The red exit: minus 1318 fails the check, the exception is thrown before the fields set, and no Trail object exists. The bottom strip states the prelude law: the compact body may read and fix the parameter variables, never this.altitude; the compiler writes the field assignments after the body.">`)
  parts.push(`<defs><marker id="jav33gtGreen" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker><marker id="jav33gtRed" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker></defs>`)
  parts.push(`<text x="430" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the compact gate — the check runs before the fields set</text>`)
  // left: the two calls
  parts.push(`<rect x="24" y="56" width="232" height="104" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="140" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">THE CALL THAT PASSES</text>`)
  parts.push(`<text x="140" y="104" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">new Trail(</text>`)
  parts.push(`<text x="140" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">"Kalsubai", 1646, 500)</text>`)
  parts.push(`<rect x="24" y="232" width="232" height="104" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="140" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">THE CALL THAT FAILS</text>`)
  parts.push(`<text x="140" y="280" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">new Trail(</text>`)
  parts.push(`<text x="140" y="302" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">"Rajgad", −1318, 400)</text>`)
  // the gate
  parts.push(`<rect x="308" y="56" width="236" height="280" rx="10" fill="#1e293b"/>`)
  parts.push(`<text x="426" y="80" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">THE COMPACT GATE</text>`)
  parts.push(`<text x="426" y="100" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">Trail { … } — no parameter list</text>`)
  parts.push(`<text x="426" y="130" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">Trail {</text>`)
  parts.push(`<text x="426" y="154" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">if (altitude &lt;= 0)</text>`)
  parts.push(`<text x="426" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">throw new</text>`)
  parts.push(`<text x="426" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">IllegalArgumentException(</text>`)
  parts.push(`<text x="426" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">"altitude must be</text>`)
  parts.push(`<text x="426" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">positive");</text>`)
  parts.push(`<text x="426" y="268" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">}</text>`)
  parts.push(`<text x="426" y="294" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">the prelude — it reads and</text>`)
  parts.push(`<text x="426" y="312" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">fixes the parameters,</text>`)
  parts.push(`<text x="426" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">never the fields</text>`)
  // arrows: calls into the gate
  parts.push(`<line x1="260" y1="108" x2="302" y2="108" stroke="#059669" stroke-width="2" marker-end="url(#jav33gtGreen)"/>`)
  parts.push(`<line x1="260" y1="284" x2="302" y2="284" stroke="#dc2626" stroke-width="2" marker-end="url(#jav33gtRed)"/>`)
  // green exit: the record is born
  parts.push(`<line x1="548" y1="120" x2="594" y2="120" stroke="#059669" stroke-width="2" marker-end="url(#jav33gtGreen)"/>`)
  parts.push(`<text x="571" y="104" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">1646</text>`)
  parts.push(`<text x="571" y="140" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">passes</text>`)
  parts.push(`<rect x="600" y="64" width="236" height="132" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="718" y="86" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">THE RECORD IS BORN</text>`)
  parts.push(`<text x="718" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">Trail[name=Kalsubai,</text>`)
  parts.push(`<text x="718" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">altitude=1646, fee=500]</text>`)
  parts.push(`<text x="718" y="158" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the implicit assignments ran —</text>`)
  parts.push(`<text x="718" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">immutable from birth</text>`)
  // red exit: the refusal
  parts.push(`<line x1="548" y1="300" x2="594" y2="300" stroke="#dc2626" stroke-width="2" marker-end="url(#jav33gtRed)"/>`)
  parts.push(`<text x="571" y="284" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">−1318</text>`)
  parts.push(`<text x="571" y="322" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">fails</text>`)
  parts.push(`<rect x="600" y="252" width="236" height="128" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="718" y="274" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">REFUSED — NO OBJECT</text>`)
  parts.push(`<text x="718" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">IllegalArgumentException:</text>`)
  parts.push(`<text x="718" y="320" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">"altitude must be positive"</text>`)
  parts.push(`<text x="718" y="350" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">thrown before the fields set —</text>`)
  parts.push(`<text x="718" y="368" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">no Trail object exists</text>`)
  // the law strip
  parts.push(`<rect x="24" y="404" width="812" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="430" y="427" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the compact body is the prelude — it may read and fix the parameter variables, never this.altitude</text>`)
  parts.push(`<text x="430" y="449" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">after the body, the compiler itself writes this.name = name · this.altitude = altitude · this.fee = fee</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks33b: Block[] = [
  {
    kind: 'heading',
    text: 'The compact constructor: a gate before the fields',
  },
  {
    kind: 'para',
    text: 'The one-line record has one blind spot. Honesty demands it be named. A header cannot check its own inputs. It only lists names and types. It cannot look at the values. And the club’s data carries laws. An altitude is positive. A fee is a whole number of rupees. A trail has a name. A carrier that accepts any int at all can hold nonsense as easily as it holds Kalsubai. In the class world, validation lives in the constructor body. It is an if that throws. The record keeps the same law, with a strange and beautiful form. It is called the **compact constructor** — validation without a parameter list. The club’s gate refuses any Trail whose altitude is not positive. And it does so inside a declaration whose header is still written exactly once.',
  },
  {
    kind: 'para',
    text: 'Read the form slowly. Every deliberate difference from an ordinary constructor is a rule. The compact constructor repeats nothing. No parameter list — the header already names the parameters. Its body is a **prelude** — a part that runs before the fields are set. It works over the parameter variables themselves. It may read them. It may even reassign them. What it may never do is read or assign the instance fields. this.altitude is out of bounds, because the fields do not exist yet. When the body ends, the compiler writes the assignments itself. this.name = name. this.altitude = altitude. this.fee = fee. The gate checks. The compiler sets.',
  },
  {
    kind: 'algorithm',
    title: 'The gate — Trail with a compact constructor',
    lines: [
      { code: 'record Trail(String name, int altitude, int fee) {', note: 'the header — unchanged, still the whole state, written once' },
      { code: '  Trail {', note: 'the compact constructor: no parameter list — the header is never repeated' },
      { code: '    if (altitude <= 0)', note: 'the gate reads the PARAMETER — not this.altitude, which does not exist yet' },
      { code: '      throw new IllegalArgumentException(', note: 'the refusal — thrown before any object is born' },
      { code: '          "altitude must be positive");', note: 'the message the exception card carries' },
      { code: '  }', note: 'the prelude ends here — the compiler now writes the field assignments' },
      { code: '}', note: 'the body closes — everything else was generated' },
    ],
    note: 'The compact form exists so the header is written exactly once. Assigning this.altitude inside the body would be a compile-time error — the fields are the compiler’s to set, after the gate.',
  },
  {
    kind: 'figure',
    caption: 'The compact gate. Two calls walk up to the gate. One is new Trail("Kalsubai", 1646, 500). The other is a sign-error call: new Trail("Rajgad", −1318, 400). The gate’s body checks the parameter altitude before the fields set. The green exit: 1646 passes, the implicit assignments run, and the record is born — immutable from its first breath. The red exit: −1318 fails the check. The gate throws IllegalArgumentException("altitude must be positive"). No object exists at all. The bottom strip states the prelude law.',
    svg: jav33GateSvg(),
  },
  {
    kind: 'table',
    caption: 'The gate verdicts — every club trail passes; the sign error is refused before any object exists.',
    head: ['The call', 'The gate checks', 'The verdict'],
    rows: [
      ['new Trail("Kalsubai", 1646, 500)', '1646 > 0 — passes', 'born: Trail[name=Kalsubai, altitude=1646, fee=500]'],
      ['new Trail("Harishchandragad", 1422, 450)', '1422 > 0 — passes', 'born: Trail[name=Harishchandragad, altitude=1422, fee=450]'],
      ['new Trail("Rajgad", 1318, 400)', '1318 > 0 — passes', 'born: Trail[name=Rajgad, altitude=1318, fee=400]'],
      ['new Trail("Rajgad", −1318, 400)', '−1318 fails the check', 'IllegalArgumentException: "altitude must be positive" — no object'],
    ],
  },
  {
    kind: 'para',
    text: 'The gate can heal as well as refuse. The compact body may reassign the parameter variables. So it can normalise a value on its way in. name = name.trim(); strips the stray spaces a tired trekker typed. The trimmed name is what the compiler later assigns to the field. The ground’s teaching example swaps two bounds that arrive in the wrong order. A low and a high are exchanged in the prelude, before they ever become fields. Every assignment inside the compact constructor routes through to the implicit fields. Fix the parameter, and the fixed value is what gets stored. One discipline to keep: know the difference between refusing and quietly rewriting. A gate that refuses teaches its caller. A gate that silently invents data teaches nobody. Refusing is the honest gate.',
  },
  {
    kind: 'para',
    text: 'Why can no setter exist, even for the healer? Because the components are implicitly final. The language pins them, not the programmer. A final field can be assigned exactly once — in construction. And the compact constructor is construction. After the prelude and the implicit assignments, the record is sealed. Here is the deep reason records are called immutable data carriers. Not because mutation is discouraged. Because mutation is structurally impossible. Chapter 2 met the pattern in String. Every modification produced a new object, never an edit. Effective Java item 17 prices it as the quiet advantage. An immutable object is in exactly one state — the state it was created in. So you can share it freely between threads, with no locking and no surprises.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The mutable-component leak',
    text: 'Implicitly final is not the same as deeply immutable. Picture a record whose component is a reference to a mutable object — an array, a list, a date-like type. The record holds that reference forever. But it cannot freeze the object it names. A caller can reach through the accessor and mutate the state the record appears to own. Item 17’s fifth clause prices the repair. Keep exclusive access to mutable components. For a record, the honest counsel is simply this: do not put mutable component types in the header at all. Trail’s String, int and int are safe. A record carrying a list of boot sizes would not be — however final its field.',
  },
  {
    kind: 'para',
    text: 'One artifact of the census was deferred. Here is its paragraph. The **deconstruction** is the header read backwards. Pattern matching — the preview-era feature that arrived alongside records — can take a record apart as easily as the constructor put it together. 3.2 wrote the type test and the cast as two steps. The pattern era writes if (t instanceof Trail(String n, int a, int f)) instead. That one line binds all three components in one breath. Now n, a and f name the trail’s state, taken back out of the record. So the header is a recipe in both directions. Construct from components. Deconstruct to components. That two-way symmetry is the sixth artifact of the census.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The gate makes nonsense unrepresentable',
    text: 'A class with a validating constructor still lets a bad value reach the fields. How? Any constructor can forget to validate. And 3.1’s census counted three constructors. Each one had to remember. A record has one door — the canonical constructor — and the compact gate stands in it. After the gate, an invalid Trail cannot be constructed. It cannot be printed, compared or hashed. Why? Because it cannot exist. So validation moved house. It used to say "every constructor must remember." Now it says "the one door remembers for everyone." The whole failure mode of forgotten ceremony — which the record census killed for equality — the gate kills for validity. One form, two whole bug classes dead. In five-year-old words: a record has one door. A guard stands in that door. He checks every single bag. So a bad bag never gets inside. It cannot be lost later, because it never existed.',
  },
  {
    kind: 'heading',
    text: 'The package census: namespaces and doors',
  },
  {
    kind: 'para',
    text: 'Data carriers still need somewhere to live. And the club now owns a small estate: Member, Trail, RosterMain, and the season book that ties them together. Java’s estate law is the **package** — a named collection of classes. A package is a **namespace**, a named home for names. Its first job is the one databases solve with keys: uniqueness of names. Picture two clubs in two cities. Both write a Trail class. In one directory, their class files would collide. In different packages, both are fine. Why? A class’s full name is its package plus its own name. The convention the ground teaches is the reversed Internet domain — com.horstmann for a company. The club’s own estate is named the same honest way: package stc.roster. stc for the Sahyadri Trek Club. roster for the season book. The declaration is one line. It is the first line of the file, before any code.',
  },
  {
    kind: 'para',
    text: 'The package statement brings a filing law with it. The directory must match the package. A class declared package stc.roster; lives in the source file stc/roster/Trail.java. The compiler writes its class file to stc/roster/Trail.class. Dots in the package name. Slashes in the path. One level per name. Work from the base directory — the one containing stc — and the compiler finds sources through the tree. And what about a file with no package statement? It belongs to the unnamed package. Every program so far in this book has quietly lived there. Two cautions from the ground complete the law. First: a source file can hold only one public class, and the file’s name must match that class. Second: nested packages are unrelated. java.util and java.util.jar share a prefix and nothing else, for the compiler treats each package as its own collection. And here is a trap. The compiler will even compile a misfiled source without complaint. It is the virtual machine that refuses. It hunts stc/roster/Trail.class through the class path and finds nothing. So file the sources where the package says, and both programs stay happy.',
  },
  {
    kind: 'algorithm',
    title: 'Trail.java, filed — the package declaration as the first line',
    lines: [
      { code: 'package stc.roster;', note: 'the first line of the file — the namespace, declared before anything else' },
      { code: 'record Trail(String name, int altitude, int fee) {', note: 'the record — now a resident of stc.roster' },
      { code: '  Trail {', note: 'the gate, from the section above' },
      { code: '    if (altitude <= 0)', note: 'the gate’s law, unchanged by the move' },
      { code: '      throw new IllegalArgumentException("altitude must be positive");' },
      { code: '  }' },
      { code: '}', note: 'the file is Trail.java, filed at stc/roster/Trail.java' },
    ],
    note: 'One package statement per file, first line. The compiled twin lands at stc/roster/Trail.class — the directory matching the package, the rule the JAR walk below depends on.',
  },
  {
    kind: 'para',
    text: 'Residents of one package may use each other freely. From outside, a class must be named. Java offers three disciplines for the naming. The first is the fully qualified name. It writes the package at every use — stc.roster.Trail t = new stc.roster.Trail(...); — honest and exhausting. The second is the **single-type import**. It names one class once, at the top of the file: import stc.roster.Trail; From then on, the bare name Trail means that class and no other. The third is the **on-demand import**. It names the package once: import stc.roster.*; Now every class in that package is reachable by its bare name. But mind the star. The star is one package deep. It does not reach into subpackages. And there is no double star for a tree of packages.',
  },
  {
    kind: 'table',
    caption: 'The import census — three disciplines for naming a class from another package, plus the static cousin.',
    head: ['Form', 'Written as', 'What it does'],
    rows: [
      ['fully qualified name', 'stc.roster.Trail t;', 'names the package at every use — never wrong, never brief'],
      ['single-type import', 'import stc.roster.Trail;', 'imports exactly one class — the reader sees precisely which'],
      ['on-demand import', 'import stc.roster.*;', 'reaches every class in one package — one level only, never subpackages'],
      ['static import', 'import static java.lang.System.out;', 'imports a static member by its own name — out.println(...) with no System prefix'],
    ],
  },
  {
    kind: 'para',
    text: 'The on-demand import carries the one trap in the census. It is a compile-time trap. That is the kindest kind. Here is the scene. Both java.util and java.sql — two real, ordinary packages of the standard library — carry a class named Date. Import both on demand. Then write the bare name Date d;. The compiler finds two candidates. It cannot choose between them. It refuses the file with a compile-time error — not a run-time surprise. Two escapes exist. Both are census answers. Escape one: add the single-type import — import java.util.Date; — which beats the on-demand form. Escape two: write the fully qualified name at every use, and let no import decide at all. And note what does not matter. The order of the imports. Fully qualified names must be unique. So ordering can never be the tiebreaker.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The ambiguity trap, priced',
    text: 'The Date collision — java.util against java.sql under two on-demand imports — is the standing exam witness. The escape families are exactly two. One: a specific import. Two: the fully qualified name at every use. And here is the deeper counsel. Import specifically when you can. Why? The specific import is documentation. The reader of the file sees exactly which classes the file uses. No wildcard can promise that later — when a package grows a new name that collides with yours.',
  },
  {
    kind: 'para',
    text: 'Close the census with the tool law that trips beginners. Two programs, two languages. The compiler operates on files. javac stc/roster/Trail.java reads a path, with slashes, and writes stc/roster/Trail.class. The launcher loads classes. java stc.roster.RosterMain names a class, with dots, and the virtual machine hunts for it through the **class path** — the list of places to look. Until this lesson, that list has simply been the current directory. Slashes for files. Dots for classes. One estate, two addressing systems. And carry one fact into the next section. In the bytecode itself, every reference to another class uses the fully qualified name. So the imports were convenience for the compiler’s human, all along. The machine never needed them.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The import census on the exam papers',
    text: 'OCA-style registers ask the forms cold. Single-type against on-demand. What the star reaches — one package, never a tree. What two on-demand imports sharing one class name produce — a compile-time error. And which escape wins — the single-type import. The AP CS A papers ride the same census one step earlier. They ask the order of the lines. Package statement first. Imports below it. Type declarations below those. Recite the order until it is reflex: package, imports, types.',
  },
]

// ---------------------------------------------------------------------------
// seat 33 part part-jav33-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE PACKAGE MAP: the directory room stc/roster      */
/* with its class files inside, the import arrows from the using      */
/* file outside, and the four access-level doors labeled.             */
/* ------------------------------------------------------------------ */

function jav33PackageSvg(): string {
  const parts: string[] = []
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 470" role="img" aria-label="The package map. Left: the using file SeasonReport.java, which lives outside the room in the unnamed package, carrying the two import forms — the single-type import of stc.roster.Trail and the on-demand import of stc.roster — drawn as two arrows into the room. Centre: the room — the package stc.roster, whose directory stc/roster holds Trail.class, Member.class and RosterMain.class, one class file per class, the directory matching the package. Right: the four access doors — private, the declaring class only; package-private with no modifier, every class inside stc.roster; protected, the room plus subclasses anywhere; public, everyone in every package. The bottom strip states that package stc.roster declares the namespace and the directory stc/roster must match it, and that the second door is the package boundary itself.">`)
  parts.push(`<defs><marker id="jav33pkBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker><marker id="jav33pkAmber" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#d97706"/></marker></defs>`)
  parts.push(`<text x="430" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the package map — a room, its import arrows, and the four access doors</text>`)
  // left: the using file
  parts.push(`<rect x="24" y="56" width="222" height="252" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="135" y="80" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">THE USING FILE</text>`)
  parts.push(`<text x="135" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">SeasonReport.java</text>`)
  parts.push(`<text x="135" y="124" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">lives outside the room —</text>`)
  parts.push(`<text x="135" y="142" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the unnamed package</text>`)
  parts.push(`<rect x="40" y="156" width="190" height="122" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="135" y="182" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">import stc.roster.Trail;</text>`)
  parts.push(`<text x="135" y="206" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">import stc.roster.*;</text>`)
  parts.push(`<text x="135" y="236" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">single-type · on-demand</text>`)
  parts.push(`<text x="135" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">the two import forms</text>`)
  // centre: the room
  parts.push(`<rect x="300" y="56" width="280" height="316" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="440" y="80" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">THE ROOM — package stc.roster</text>`)
  parts.push(`<text x="440" y="100" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the directory stc/roster/</text>`)
  const chips: { label: string }[] = [
    { label: 'Trail.class' },
    { label: 'Member.class' },
    { label: 'RosterMain.class' },
  ]
  const chipY = [116, 164, 212]
  for (let k = 0; k < 3; k++) {
    parts.push(`<rect x="340" y="${chipY[k]}" width="200" height="40" rx="6" fill="#1e293b"/>`)
    parts.push(`<text x="440" y="${chipY[k] + 25}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">${chips[k].label}</text>`)
  }
  parts.push(`<text x="440" y="280" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">one class file per class —</text>`)
  parts.push(`<text x="440" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the directory must match</text>`)
  parts.push(`<text x="440" y="318" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the package name</text>`)
  // the import arrows
  parts.push(`<line x1="250" y1="182" x2="294" y2="182" stroke="#2563eb" stroke-width="2" marker-end="url(#jav33pkBlue)"/>`)
  parts.push(`<line x1="250" y1="206" x2="294" y2="206" stroke="#d97706" stroke-width="2" marker-end="url(#jav33pkAmber)"/>`)
  // right: the four doors
  parts.push(`<text x="723" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">THE FOUR DOORS</text>`)
  const doors: { y: number; title: string; color: string; who: string }[] = [
    { y: 92, title: 'private', color: '#64748b', who: 'the declaring class only' },
    { y: 168, title: 'package-private — no modifier', color: '#059669', who: 'every class inside stc.roster' },
    { y: 244, title: 'protected', color: '#d97706', who: 'the room plus subclasses anywhere' },
    { y: 320, title: 'public', color: '#2563eb', who: 'everyone, in every package' },
  ]
  for (const d of doors) {
    parts.push(`<rect x="610" y="${d.y}" width="226" height="66" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
    parts.push(`<text x="723" y="${d.y + 22}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="${d.color}">${d.title}</text>`)
    parts.push(`<text x="723" y="${d.y + 44}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${d.who}</text>`)
  }
  // the law strip
  parts.push(`<rect x="24" y="404" width="812" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="430" y="427" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">package stc.roster; declares the namespace — the directory stc/roster must match it</text>`)
  parts.push(`<text x="430" y="449" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the second door is the package boundary itself: no modifier means the room, and only the room</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE HONESTY PLATE: the class with hand-written    */
/* boilerplate on one side, the record one-liner on the other, the    */
/* same behaviour.                                                    */
/* ------------------------------------------------------------------ */

function jav33HonestySvg(): string {
  const parts: string[] = []
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 430" role="img" aria-label="The honesty plate. Left panel, the class written by hand: the three private final fields written by hand, the constructor assigning every field, three get-prefixed accessors, equals comparing every component with every law obeyed, hashCode built with Objects.hash over the same fields, toString in the honest bracketed form — and any line of it can be forgotten: forget hashCode and the HashSet holds two. Right panel, the record in one line — record Trail of String name, int altitude, int fee, with an empty body — from which the compiler writes the fields, the constructor, the accessors, equals, hashCode, toString and the deconstruction; equals-true with matching hashCodes, the set holds one, correct by construction. The bottom strip: same behaviour — the class costs the whole left panel, the record costs one line, and only the record makes the forgotten hashCode impossible.">`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the honesty plate — the class written by hand, the record in one line</text>`)
  // left panel — the class by hand
  parts.push(`<rect x="24" y="56" width="360" height="280" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="204" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">THE CLASS, BY HAND</text>`)
  const hand = [
    'the three private final fields, written by hand',
    'the constructor — assign every field, no typo',
    'three accessors — the get-prefixed trio',
    'equals — every component compared, every law obeyed',
    'hashCode — Objects.hash over the same fields',
    'toString — the honest bracketed form',
  ]
  const handY = [112, 136, 160, 184, 208, 232]
  for (let k = 0; k < hand.length; k++) {
    parts.push(`<text x="44" y="${handY[k]}" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${hand[k]}</text>`)
  }
  parts.push(`<text x="204" y="264" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">and any line of it can be forgotten —</text>`)
  parts.push(`<text x="204" y="284" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">forget hashCode: the HashSet holds 2</text>`)
  // right panel — the record, one line
  parts.push(`<rect x="416" y="56" width="360" height="280" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="596" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">THE RECORD, ONE LINE</text>`)
  parts.push(`<rect x="432" y="98" width="328" height="80" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="596" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">record Trail(String name,</text>`)
  parts.push(`<text x="596" y="150" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">int altitude, int fee) { }</text>`)
  const free = [
    'the compiler writes the fields,',
    'the constructor, the accessors,',
    'equals, hashCode, toString —',
    'and the deconstruction',
  ]
  const freeY = [196, 216, 236, 256]
  for (let k = 0; k < free.length; k++) {
    parts.push(`<text x="596" y="${freeY[k]}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${free[k]}</text>`)
  }
  parts.push(`<text x="596" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">equals-true, hashCodes matching —</text>`)
  parts.push(`<text x="596" y="308" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">the set holds 1 — correct by construction</text>`)
  // the verdict strip
  parts.push(`<rect x="24" y="356" width="752" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="379" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">same behaviour — the class costs the whole left panel, the record costs one line</text>`)
  parts.push(`<text x="400" y="401" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">and only the record makes the forgotten hashCode impossible</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE JAR PACKAGING WALK: the .class files boxed    */
/* into roster.jar, and the classpath walk to RosterMain.              */
/* ------------------------------------------------------------------ */

function jav33JarSvg(): string {
  const parts: string[] = []
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 440" role="img" aria-label="The JAR walk. Left: the class files in the directory stc/roster — Trail.class, Member.class and RosterMain.class, one class file per class, bytecode only. Centre top: the command jar cvf roster.jar stc/roster/*.class — c to create, v for verbose, f for the file name. Centre bottom: the archive roster.jar, holding META-INF/MANIFEST.MF and the three class files under their stc/roster path, compressed in place and never extracted. Right top: the run command java -cp roster.jar stc.roster.RosterMain — the -cp flag names the class path. Right bottom: the loader looks inside the archive for stc/roster/RosterMain.class, the directory matching the package — slashes for files, dots for classes — and one JVM runs the book anywhere. The bottom strip: three class files boxed into one archive, the manifest along for the ride; the loader reads the archive in place, and stc/roster inside the JAR mirrors the package.">`)
  parts.push(`<defs><marker id="jav33jrBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker><marker id="jav33jrGreen" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker><marker id="jav33jrViolet" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="430" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the JAR walk — the class files boxed, the classpath run</text>`)
  // left: the class files
  parts.push(`<rect x="24" y="56" width="210" height="280" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="129" y="80" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">THE CLASS FILES</text>`)
  parts.push(`<text x="129" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">stc/roster/</text>`)
  const files = ['Trail.class', 'Member.class', 'RosterMain.class']
  const fileY = [118, 166, 214]
  for (let k = 0; k < 3; k++) {
    parts.push(`<rect x="40" y="${fileY[k]}" width="178" height="40" rx="6" fill="#1e293b"/>`)
    parts.push(`<text x="129" y="${fileY[k] + 25}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${files[k]}</text>`)
  }
  parts.push(`<text x="129" y="278" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">one class file per class —</text>`)
  parts.push(`<text x="129" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">bytecode only</text>`)
  // centre top: the jar command
  parts.push(`<rect x="276" y="56" width="250" height="96" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="401" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">&gt; jar cvf roster.jar</text>`)
  parts.push(`<text x="401" y="104" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">stc/roster/*.class</text>`)
  parts.push(`<text x="401" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">c create · v verbose · f file</text>`)
  parts.push(`<line x1="401" y1="156" x2="401" y2="176" stroke="#2563eb" stroke-width="2" marker-end="url(#jav33jrBlue)"/>`)
  // centre bottom: the archive
  parts.push(`<rect x="276" y="180" width="250" height="156" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="401" y="204" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">roster.jar — the archive</text>`)
  parts.push(`<rect x="292" y="220" width="218" height="32" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="401" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">META-INF/MANIFEST.MF</text>`)
  parts.push(`<rect x="292" y="260" width="218" height="32" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="401" y="280" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">stc/roster/ — the 3 class files</text>`)
  parts.push(`<text x="401" y="316" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">compressed in place — never extracted</text>`)
  // right top: the run command
  parts.push(`<rect x="574" y="56" width="262" height="96" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="705" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">&gt; java -cp roster.jar</text>`)
  parts.push(`<text x="705" y="104" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">stc.roster.RosterMain</text>`)
  parts.push(`<text x="705" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">-cp names the class path</text>`)
  parts.push(`<line x1="705" y1="156" x2="705" y2="176" stroke="#059669" stroke-width="2" marker-end="url(#jav33jrGreen)"/>`)
  // right bottom: the loader
  parts.push(`<rect x="574" y="180" width="262" height="156" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="705" y="204" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">THE LOADER LOOKS INSIDE</text>`)
  parts.push(`<text x="705" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">stc/roster/RosterMain.class</text>`)
  parts.push(`<text x="705" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the directory matches the package —</text>`)
  parts.push(`<text x="705" y="276" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">slashes for files · dots for classes</text>`)
  parts.push(`<text x="705" y="308" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">one JVM — the book runs anywhere</text>`)
  parts.push(`<line x1="530" y1="258" x2="568" y2="258" stroke="#7c3aed" stroke-width="2" marker-end="url(#jav33jrViolet)"/>`)
  // the law strip
  parts.push(`<rect x="24" y="364" width="812" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="430" y="387" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">three class files boxed into one archive — the manifest along for the ride</text>`)
  parts.push(`<text x="430" y="409" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the loader reads the archive in place — stc/roster inside the JAR mirrors the package</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks33c: Block[] = [
  {
    kind: 'para',
    text: 'The package is also a wall. And walls need doors. Java’s access census counts exactly four levels. The second one is invisible. You will see why in a moment. **private** opens the name to the declaring class only. No modifier at all — the package-private default — opens it to every class in the same package, and nothing else. **protected** opens it to the package plus every subclass, wherever a subclass may live. **public** opens it to everyone. The four levels answer one question. Who may see this name? And the answer is a census of trust. Myself. My room. My room and my heirs. The world.',
  },
  {
    kind: 'table',
    caption: 'The access census — four levels, one question: who may see this name?',
    head: ['Modifier', 'Who may see it', 'The club’s example'],
    rows: [
      ['private', 'the declaring class only', 'Member’s fee field — 3.1’s encapsulation census'],
      ['(no modifier) — package-private', 'every class in the same package — the boundary', 'a season helper inside stc.roster, invisible outside'],
      ['protected', 'the package, plus subclasses anywhere', 'a hook left for ch. 4’s subclasses to inherit'],
      ['public', 'every class, in every package', 'the record Trail — the door the season book walks through'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The package map. Left: the using file SeasonReport.java, outside the room. It carries the two import forms — the single-type import stc.roster.Trail and the on-demand import stc.roster — drawn as arrows into the room. Centre: the room itself. The directory stc/roster holds Trail.class, Member.class and RosterMain.class — one class file per class, the directory matching the package. Right: the four access doors — private, package-private, protected, public — and who may pass each. The bottom strip states the boundary law.',
    svg: jav33PackageSvg(),
  },
  {
    kind: 'para',
    text: 'Now walk the doors on the club’s own estate. The record Trail is public. Its whole point is to be imported by whoever writes the next season’s book. Member’s fee field is private. 3.1’s encapsulation census left it exactly that way: private fields, public accessors, one boundary. Now picture a helper the club writes with no modifier at all — a package-private season counter, say. It is visible to every class inside stc.roster. It is visible to nobody else. The package boundary is the wall. And protected waits for ch. 4. A class built for extension marks its hooks protected. Then subclasses anywhere can reach them, while strangers cannot. Four levels, one estate. And the level people forget is the invisible one.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'No modifier is not private',
    text: 'The most-forgotten door is the one you do not type. A field declared with no modifier is not private. It is package-private — visible to every class in the package. In a codebase you do not control, that is a hole. The ground tells a true story. A standard-library window class kept its warning field at package-access for more than twenty years. About half the fields that joined it later were just as open. And the moral is worse than carelessness. Packages are not closed. A stranger can declare a class into your package with one package line. Then that stranger can read everything package-private you own. The JDK itself had to forbid user classes from the java. packages by name, to keep its own house shut. The modern repair is the module system, which seals packages properly. This book points at it and keeps walking.',
  },
  {
    kind: 'heading',
    text: 'JAR, javadoc and the chapter’s closing census',
  },
  {
    kind: 'para',
    text: 'The estate is written. Now ship it. Picture a club handing its season book to another city. It does not hand over a directory tree. It hands over one file. One file is easy to carry. A tree is not. Java’s form for one file is the **JAR** — a Java archive in the familiar ZIP format, holding class files, their directory structure, and whatever else the program needs. The tool is jar. The club’s census command is jar cvf roster.jar stc/roster/*.class. Read the flags with me. c creates a new archive. v narrates what goes in. f names the file roster.jar. The class files are boxed under their stc/roster/ path, so the archive mirrors the estate. Inside every JAR lives the **manifest** — META-INF/MANIFEST.MF. Its minimum legal content is a single line: Manifest-Version: 1.0. The manifest can also name the entry point — Main-Class: stc.roster.RosterMain, written without the .class extension. Then java -jar roster.jar runs the archive with no further ceremony.',
  },
  {
    kind: 'para',
    text: 'Running from the archive is the classpath walk. The command is java -cp roster.jar stc.roster.RosterMain. The -cp flag — short for classpath — names roster.jar as the class path. The class path is the list of places the loader will search. Until this lesson, it was simply the current directory. Now watch the loader work. It opens the archive. It looks for stc/roster/RosterMain.class — slashes building the path, the directory law intact. It loads the class. The season book runs, and the class files are never extracted to disk. One caution: prefer the flag to the CLASSPATH environment variable. The variable persists after the shell forgets it. Programs that compiled happily but will not run are the classic inheritance of a global class path. And notice what you just saw. This is ch. 1’s platform census cashed at distribution scale. Bytecode written once. Archived once. Run by any JVM that is handed the file.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the packaging and the classpath of the roster JAR',
    steps: [
      'Take the club’s sources where they live. Trail.java, Member.java and RosterMain.java. Each begins package stc.roster;. Each is filed under stc/roster/ — the directory matching the package, the rule the package census set.',
      'So, compile from the base directory — javac stc/roster/*.java. The compiler writes the class files into the same stc/roster/ tree: Trail.class, Member.class, RosterMain.class. Bytecode only. One class file per class.',
      'Now, box them: jar cvf roster.jar stc/roster/*.class. c creates. v narrates. f names the file roster.jar. The archive carries the three class files under their stc/roster/ path, plus META-INF/MANIFEST.MF, whose minimum legal content is the single line Manifest-Version: 1.0.',
      'Check the run: java -cp roster.jar stc.roster.RosterMain. The -cp names roster.jar as the class path — the single place the loader searches. Inside it, the loader seeks stc/roster/RosterMain.class. Slashes for files. Dots for the class. The directory still matching the package.',
      'Hence the whole walk. Three sources. Three class files. One archive. One command. The season book runs on any machine with a JVM. That is ch. 1’s write-once promise, kept.',
    ],
    answer: 'javac stc/roster/*.java; jar cvf roster.jar stc/roster/*.class; java -cp roster.jar stc.roster.RosterMain — the class files boxed under stc/roster/ inside roster.jar with META-INF/MANIFEST.MF along, and the loader finding stc/roster/RosterMain.class inside the archive.',
  },
  {
    kind: 'algorithm',
    title: 'The season book shipped — four commands, the toolchain census',
    lines: [
      { code: 'javac stc/roster/*.java', note: 'compile from the base directory — the class files land in stc/roster/' },
      { code: 'jar cvf roster.jar stc/roster/*.class', note: 'box the class files under their package path — manifest included' },
      { code: 'java -cp roster.jar stc.roster.RosterMain', note: 'the classpath walk — the loader searches the archive for stc/roster/RosterMain.class' },
      { code: 'javadoc -d docsrc stc/roster/*.java', note: 'the documentation, generated from the source — the next paragraph’s walk' },
    ],
    note: 'The same two programs ch. 1 named — javac and java — now with jar and javadoc alongside for packaging and documentation. Files for the compiler (slashes), classes for the launcher (dots): every command above obeys the tool law.',
  },
  {
    kind: 'para',
    text: 'The fourth command documents the estate. A **documentation comment** — /** to open, */ to close — sits immediately above the class, constructor, field or method it describes. The javadoc tool turns every such comment into HTML pages. That is the very form the standard library’s own documentation takes. The pages you browse for the standard library begin life exactly here. Why keep the comments in the file? The ground makes the argument best. Documentation kept in a separate file drifts away from the code. Documentation living directly above what it describes gets edited when the code gets edited. The first sentence of a comment is the summary the index pages extract. The tags carry the structure. @param for each parameter. @return for the result. @throws for the failure a caller must expect. And {@code …} for names that should print in code form. Run javadoc -d docsrc stc/roster/*.java. The club’s season book acquires a documentation directory, docsrc/, generated entirely from the source it documents.',
  },
  {
    kind: 'algorithm',
    title: 'The Trail record documented — a doc comment as javadoc reads it',
    lines: [
      { code: '/**', note: 'the comment opens — two stars, not one' },
      { code: ' * A walking trail of the season book, carrying its name, its', note: 'the first sentence is the summary the index pages extract' },
      { code: ' * summit altitude in metres and its permit fee in rupees.' },
      { code: ' *' },
      { code: ' * @param name the trail name, for example "Kalsubai"', note: 'one tag per component of the canonical constructor' },
      { code: ' * @param altitude the summit altitude in metres, strictly positive', note: 'the tag documents the gate’s law in words' },
      { code: ' * @param fee the season permit fee in rupees' },
      { code: ' */', note: 'the comment closes — javadoc turns these lines into an HTML page' },
    ],
    note: 'The comment sits above the record declaration, inside the same file: the code and its documentation edited together, never allowed to drift.',
  },
  {
    kind: 'table',
    caption: 'The toolchain census cashed — ch. 1’s two programs plus the two this lesson adds.',
    head: ['Tool', 'The command', 'What it produces'],
    rows: [
      ['javac — the compiler', 'javac stc/roster/*.java', 'the class files in stc/roster/ — bytecode, one file per class'],
      ['jar — the archiver', 'jar cvf roster.jar stc/roster/*.class', 'roster.jar — the estate in one file, manifest included'],
      ['java — the launcher', 'java -cp roster.jar stc.roster.RosterMain', 'the run — the class loaded from inside the archive'],
      ['javadoc — the documenter', 'javadoc -d docsrc stc/roster/*.java', 'docsrc/ — HTML documentation generated from the doc comments'],
    ],
  },
  {
    kind: 'para',
    text: 'Now count what the chapter built. The chapter deserves its own census. The club’s season book walks with exactly 8 objects. First, 5 Member objects: Asha, Bala, Chetan, Divya and Esha. Each is a class instance with private fields, hand-written accessors, and the static counter resting at 5. Then 3 Trail records: Kalsubai at 1,646 metres with fee 500. Harishchandragad at 1,422 with 450. Rajgad at 1,318 with 400. Each record was generated from a single line. One line each. Three lines in all. The 5 cost the whole of 3.1’s craft: three constructors, this-chaining, the initialization ladder. The 3 cost one line each. Each carries six artifacts, all correct, none remembered. Five class instances. Three record instances. One estate — packaged in roster.jar, documented in docsrc/, shipped.',
  },
  {
    kind: 'para',
    text: 'Recite the chapter in one breath, the way the review lesson will demand it. Constructors: three for Member, chained through this(...), walking the ladder — static once, instance fields, then the body — with the static counter reaching 5. Equality: the five equals laws, the one hashCode law, and the proof. A HashSet holding 1 entry when hashCode was overridden. 2 when it was not. And the inseparability verdict that follows. Records: one line, six artifacts, the compact gate, components implicitly final. Packages: the namespace declared. The directory matching it. The import census with its ambiguity trap. The four access doors. The JAR that ships the estate. The javadoc that documents it. That is the chapter: from fields, to carriers, to a shipped and documented book.',
  },
  {
    kind: 'para',
    text: 'Chapter 4 opens the door this lesson kept pointing at. Inheritance — the constructor chain traced upward through super. Abstract classes against interfaces. Default methods. Generics and the type erasure that carries them. The record, it turns out, was the honest floor to build on. An immutable, correctly-equal, self-documenting carrier is exactly what a tower of types wants at its base. The club’s Members will gain a common ancestor. The trails will keep their one line. The estate is packaged. The tower begins.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCA lens, closed',
    text: 'Three registers close this lesson’s exam file. First, the record trivia. Which six artifacts are generated? What are the component-style accessor names? What are the compact constructor’s rules? No parameter list. No this-assignments. The prelude runs before the fields set. Second, the import census. Single-type against on-demand. The ambiguity verdict when two on-demand imports share a name. And the two escape hatches. Third, the access table. All four levels, with the invisible package-private default as the trap. That trap separates the informed guess from the reflex. Each of the three appears on OCA-style papers in essentially this form. And the AP CS A Class-and-Object units walk the same ground one register down.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'From the single line record Trail(String name, int altitude, int fee) { }, what exactly does the compiler generate?',
        options: [
          'Nothing but the three fields — a record is only a field list, and the club must still write the constructor and the accessors by hand.',
          'The constructor and the accessors only — equals, hashCode and toString stay unwritten unless the club overrides them itself.',
          'The constructor, the get-prefixed accessors getName(), getAltitude() and getFee(), equals, hashCode and toString — the bean convention, generated.',
          'The constructor, the accessors, equals and toString — hashCode is deliberately left to the programmer, because only she knows which fields matter.',
          'The canonical constructor, the component accessors name(), altitude() and fee(), equals, hashCode, toString and the deconstruction — six artifacts, and not one get-prefixed getter among them.',
        ],
        answer: 4,
        explain: 'Option 4 is the pinned census. One line buys the canonical constructor, the component-style accessors, equals, hashCode, toString and the header’s deconstruction. Six artifacts, generated correct. Option 0 fails because the header is an order form, not a field list. The constructor and accessors are written for you. Option 1 fails on the 3.2 verdict. The three Object methods are generated — which is exactly why the record cannot forget its hashCode. Option 2 fails on the naming law. Component-style accessors: name(), not getName(). The get prefix is the bean convention of the mutable class world. Option 3 fails on the same ground. hashCode is generated over every component. That is the whole point: the bug class is dead.',
      },
      {
        q: 'The club wants a Trail record that refuses a non-positive altitude at construction, using the compact constructor. Which body is the honest one?',
        options: [
          'Trail(String name, int altitude, int fee) { if (altitude <= 0) throw new IllegalArgumentException("altitude must be positive"); }',
          'Trail { if (altitude <= 0) throw new IllegalArgumentException("altitude must be positive"); }',
          'Trail { this.altitude = altitude; if (altitude <= 0) throw new IllegalArgumentException("altitude must be positive"); }',
          'Trail { if (altitude <= 0) altitude = Math.abs(altitude); }',
          'Trail(String altitude) { if (altitude <= 0) throw new IllegalArgumentException("altitude must be positive"); }',
        ],
        answer: 1,
        explain: 'Option 1 is the compact form. No parameter list. The check is written over the parameter variables. After the body, the compiler itself writes the field assignments — the gate before the fields. Option 0 is legal Java, but it is not the compact form. It repeats the header as a full canonical constructor. The compact form exists to avoid exactly that. Option 2 fails on the prelude law. The compact body may never assign this.altitude, because the fields do not exist yet. The assignments are the compiler’s to write, after the gate. Option 3 fails on honesty. It silently rewrites a bad value instead of refusing it. So a nonsense altitude never announces itself. Option 4 invents a parameter list the compact form forbids — and with the wrong shape besides.',
      },
      {
        q: 'A roster file carries import java.util.*; for the HashSet and import java.sql.*; for an export tool, and then declares Date d;. What is the verdict?',
        options: [
          'A compile-time error — both packages supply a Date, the compiler cannot choose between two on-demand candidates, and the bare name is refused until a single-type import or the fully qualified name names the class.',
          'The file compiles, and java.util.Date wins because its import came first.',
          'The file compiles, and java.sql.Date wins because the later import shadows the earlier one.',
          'The file compiles, and whichever Date the class loader happens to find first is the one that runs.',
          'The file compiles and runs; the ambiguity surfaces only at run time, when the wrong Date is constructed.',
        ],
        answer: 0,
        explain: 'Option 0 is the ambiguity trap in full. java.util and java.sql both carry a Date. Two on-demand imports reach for both. The compiler refuses the bare name rather than guess. The fix is a single-type import (import java.util.Date;) or the fully qualified name at every use. Option 1 and Option 2 both fail on the same law. Fully qualified names must be unique. So the order of imports can never be the tiebreaker. Option 3 fails on timing. Names are resolved by the compiler at compile time, not by the loader at run time. Option 4 fails for the same reason. This is a compile-time error — the kindest kind, caught before any run exists.',
      },
      {
        q: 'Inside package stc.roster, a helper field is declared with no access modifier at all: int season = 2026;. Who may read it?',
        options: [
          'Only the class that declares it — no modifier means private.',
          'The declaring class and all its subclasses, wherever those subclasses live.',
          'Every class inside package stc.roster, and nothing outside it — the package-private default, the package boundary as a wall.',
          'Every class everywhere — no modifier means public by omission.',
          'Only classes in the unnamed package, because stc.roster is a user-defined package.',
        ],
        answer: 2,
        explain: 'Option 2 is the second door of the access census. No modifier means package-private. Every class in the same package may see the name. No class outside it can — not even a subclass living elsewhere. Option 0 fails because private is a keyword you must type. Omission is a level of its own. Option 1 describes protected — the third door, which adds subclasses everywhere to the package. Option 3 fails because public is also a keyword. No door opens to the world by accident. Option 4 inverts the census. The unnamed package is where files without a package statement land. It holds no privilege over anyone’s estate.',
      },
      {
        q: 'The club ships the estate with jar cvf roster.jar stc/roster/*.class and then runs java -cp roster.jar stc.roster.RosterMain. What is -cp roster.jar doing?',
        options: [
          'Extracting the archive into the current directory, so the class files reappear as ordinary files before the run.',
          'Telling the JVM to ignore packages for this run and load RosterMain as an unpackaged class.',
          'Compiling RosterMain.java inside the archive one last time, in case the sources are newer.',
          'Setting the CLASSPATH environment variable permanently, so every future run also searches roster.jar.',
          'Naming roster.jar as the class path — the list of places the loader searches — where the loader looks for stc/roster/RosterMain.class inside the archive, the directory inside the JAR matching the package name.',
        ],
        answer: 4,
        explain: 'Option 4 is the classpath walk. -cp names the class path. The loader opens roster.jar. Inside it, the loader seeks stc/roster/RosterMain.class — the package name mirrored by the directory path. The class files are never extracted. Option 0 fails because a JAR is read in place. The loader consumes the ZIP format directly. No extraction ever happens. Option 1 fails because the package is part of the class’s name. The fully qualified stc.roster.RosterMain is exactly what is loaded. Option 2 fails because the launcher runs bytecode and never compiles anything. Compiling is javac’s half of the tool law. Option 3 fails because -cp is per-invocation. The environment variable is the separate, discouraged mechanism. A class path that persists after the shell forgets it is the classic source of programs that compile but will not run.',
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
            q: 'Write the one-line record for the club’s trail data, then answer three census questions. (a) Name the six artifacts the compiler generates from the line. (b) Write the exact toString of the Kalsubai record. (c) Why are the accessors not called getName(), getAltitude() and getFee()?',
            solution: [
              'Take the club’s three trail facts. Name, altitude in metres, fee in rupees. Let the header name every one of them: record Trail(String name, int altitude, int fee) { }.',
              'So, list the six artifacts in census order. The canonical constructor Trail(String name, int altitude, int fee). The component accessors name(), altitude() and fee(). equals, comparing every component. hashCode, hashing exactly the same components. toString, printing the honest bracketed form. And the deconstruction — the header as a recipe pattern matching consumes.',
              'Now, print the Kalsubai record — new Trail("Kalsubai", 1646, 500). It answers Trail[name=Kalsubai, altitude=1646, fee=500]. First the record’s name. Then every component by name, in declaration order.',
              'Check the naming law. The accessors are component-style, matching the header word for word. Why no get prefix? That prefix belongs to the mutable bean world of getters paired with setters. And a record has no setters to pair with.',
              'Hence one line buys the whole ceremony. Constructor, accessors, equals, hashCode, toString, deconstruction. And the club wrote none of it by hand.',
            ],
            answer: 'record Trail(String name, int altitude, int fee) { }; the six artifacts: canonical constructor, accessors name() · altitude() · fee(), equals, hashCode, toString, deconstruction; toString prints Trail[name=Kalsubai, altitude=1646, fee=500]; component-style accessors because there are no setters to pair with.',
          },
          {
            q: 'Name the four access levels, who may see each, and place the club’s four items: (a) the record Trail, (b) Member’s fee field, (c) a season helper with no modifier at all, (d) a hook field marked protected in a class built for extension.',
            solution: [
              'Take the census in order of trust. private: the declaring class only. package-private, written with no modifier: every class in the same package, and nothing else. protected: the package plus subclasses anywhere. public: every class in every package.',
              'So, (a) the record Trail is public. The season book imports it from another file. A public class is the only kind an import can reach across a package boundary.',
              'Now, (b) Member’s fee field is private. 3.1’s encapsulation census priced it that way. Private fields. Public accessors. One boundary.',
              'Check (c): the season helper with no modifier is package-private. It is visible to every class inside stc.roster. It is invisible outside it. The package boundary is the wall.',
              'Hence (d): the protected hook is for ch. 4’s subclasses. The room, plus every subclass, wherever it lives. That is precisely the level a class built for extension marks on the members its heirs must reach.',
            ],
            answer: 'private — the declaring class (Member’s fee); package-private, no modifier — the package only (the season helper); protected — the package plus subclasses anywhere (the extension hook); public — everyone (the record Trail).',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The 3.2 proof, cashed on the record. (a) What do k1 = new Trail("Kalsubai", 1646, 500) and k2 = new Trail("Kalsubai", 1646, 500) answer for equals, and what do their hashCodes do? (b) How many entries does a HashSet hold after adding both? (c) Contrast the hand-written class whose equals was overridden but whose hashCode was not — and say why the record makes that bug impossible.',
            solution: [
              'Take the two records as 3.2 took the two objects. Same components, distinct constructions. k1 and k2 name two separate records on the heap.',
              'So, ask the generated equals. It compares every component. Name: Kalsubai against Kalsubai. Altitude: 1646 against 1646. Fee: 500 against 500. All three agree. So k1.equals(k2) is true.',
              'Now, the hashCodes. Both records feed the same three components to the same generated hash. So k1.hashCode() == k2.hashCode(). Equal records, equal hash codes. The contract is held by construction.',
              'Check the HashSet. The hash lands both in one bucket. equals confirms. The set holds exactly 1 entry. The hand-written class without hashCode held 2. Why? The identity hash separated the "equal" objects into different buckets.',
              'Hence the bug is impossible on a record. equals and hashCode are generated from the same header. Neither can be written without the other. The whole bug class 3.2 proved inseparable is dead by declaration.',
            ],
            answer: 'equals is true; the hashCodes match; the HashSet holds 1 entry (the hand-written class without hashCode held 2). The record cannot have equals without hashCode — both are generated together from the header.',
            figures: [
              {
                caption: 'The honesty plate. Left: the class written by hand. Fields, constructor, the get-prefixed trio, equals, hashCode, toString — every line forgettable. Right: the record’s one line, from which the compiler writes all six artifacts. equals-true with matching hashCodes, and the set holds 1.',
                svg: jav33HonestySvg(),
              },
            ],
          },
          {
            q: 'The gate, walked. (a) Write the Trail record with a compact constructor that refuses a non-positive altitude with IllegalArgumentException("altitude must be positive"). (b) Which of the club’s three trails pass the gate — Kalsubai 1,646, Harishchandragad 1,422, Rajgad 1,318? (c) What happens to new Trail("Kalsubai", −1646, 500), a sign error? (d) Why may the compact body not write this.altitude?',
            solution: [
              'Take the compact form. The header stays single. The body follows with no parameter list: Trail { if (altitude <= 0) throw new IllegalArgumentException("altitude must be positive"); }.',
              'So, the three real trails walk the gate. 1646, 1422 and 1318 are all positive. All three pass. Three records are born: Trail[name=Kalsubai, altitude=1646, fee=500], Trail[name=Harishchandragad, altitude=1422, fee=450], Trail[name=Rajgad, altitude=1318, fee=400].',
              'Now, the sign error. −1646 fails the check. The exception card is thrown before the fields set. No Trail object exists. The caller learns its mistake at the door, not in the ledger.',
              'Check the prelude law. The compact body runs before the fields exist. It works over the parameter variables. It may read them. It may even fix them. But this.altitude is out of bounds. Why? There is no altitude field yet.',
              'Hence the assignments belong to the compiler. When the body ends, it writes this.name = name, this.altitude = altitude, this.fee = fee. The gate checks. The compiler sets. An invalid Trail can never exist.',
            ],
            answer: 'The compact form: Trail { if (altitude <= 0) throw new IllegalArgumentException("altitude must be positive"); }. All three real trails pass (1,646, 1,422, 1,318); the sign error −1,646 is refused at construction — no object. The compact body may not touch this.altitude because the fields do not exist until the compiler assigns them after the prelude.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Walk the packaging and the classpath, end to end. (a) The club compiles from the base directory and the class files land in stc/roster/. Write the jar command that packs them into roster.jar. (b) Write the command that runs the main class from the archive. (c) Name the file inside the JAR that describes the archive, and its minimum legal content. (d) Why must the directory inside the JAR read stc/roster, not just roster? (e) Why does javac take slashes while java takes dots?',
            solution: [
              'Take the estate as compiled. Trail.class, Member.class and RosterMain.class, all inside stc/roster/. The directory matches the package stc.roster.',
              'So, box them: jar cvf roster.jar stc/roster/*.class. c creates. v narrates. f names the file. The archive carries the three class files under their package path.',
              'Now, the run: java -cp roster.jar stc.roster.RosterMain. The -cp names roster.jar as the class path — the single place the loader searches.',
              'Check the inside of the archive. The manifest, META-INF/MANIFEST.MF, rides along. Its minimum legal content is the single line Manifest-Version: 1.0. The loader then seeks stc/roster/RosterMain.class. The package name is mirrored by the directory path. That is why the path must be stc/roster, not bare roster.',
              'Hence the tool law. javac operates on files, named with slashes down the directory tree. The launcher loads classes, named with dots through the package. Same estate, two addressing systems. The JAR honours both at once.',
            ],
            answer: 'jar cvf roster.jar stc/roster/*.class; java -cp roster.jar stc.roster.RosterMain; the manifest META-INF/MANIFEST.MF with Manifest-Version: 1.0; the directory stc/roster mirrors the package stc.roster so the loader can find stc/roster/RosterMain.class inside the archive; files take slashes, classes take dots.',
            figures: [
              {
                caption: 'The JAR walk. The three class files in stc/roster are boxed by jar cvf into roster.jar — META-INF/MANIFEST.MF along for the ride. Then the classpath run: the loader looks inside the archive for stc/roster/RosterMain.class.',
                svg: jav33JarSvg(),
              },
            ],
          },
          {
            q: 'The chapter’s closing census. (a) Count the club’s objects: how many Member objects and how many Trail records walk the chapter, and what is the total? (b) Recite what each Trail record carries. (c) Sum the three trail fees. (d) Which of the objects are class instances and which are record instances — and what did the record instances get for free that the class instances had to write by hand?',
            solution: [
              'Take the roster first. Asha, Bala, Chetan, Divya and Esha. That is 5 Member objects. Each was constructed through 3.1’s census of three chained constructors.',
              'So, the trails. 3 record instances: Kalsubai, Harishchandragad and Rajgad. Each was born from a single line of record.',
              'Now, the total. 5 + 3 = 8 club objects walking the chapter. And the three records carry Kalsubai at 1,646 metres with fee 500. Harishchandragad at 1,422 with 450. Rajgad at 1,318 with 400.',
              'Check the fee column. 500 + 450 + 400 = 1,350 rupees. The trail fees of the season, summed in one step from the pinned three.',
              'Hence the kinds. 5 class instances: private fields, hand-written accessors, the static counter at 5. And 3 record instances, which received the six artifacts free. Constructor, accessors, equals, hashCode, toString, deconstruction. All generated correct. None remembered by hand.',
            ],
            answer: '5 Member objects + 3 Trail records = 8 club objects. The trails: Kalsubai 1,646 m fee 500 · Harishchandragad 1,422 m fee 450 · Rajgad 1,318 m fee 400; fees sum 1,350 rupees. Five class instances and three record instances — the records’ six artifacts were generated, not written.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 3R part part-jav3R-a.ts
// ---------------------------------------------------------------------------

function jav3RMapSvg(): string {
  const stations = [
    {
      chip: '3.1', title: 'Constructors',
      law1: 'three doors, one init path', law2: 'this(...) chains to the 6-arg',
      w1: '6 fields · 3 constructors', w2: 'counter 5 · fees 10,400'
    },
    {
      chip: '3.2', title: 'Equality',
      law1: '== is identity, equals content', law2: 'the hash picks the bucket',
      w1: '5 equals laws + the hash law', w2: 'the proof: 1 with · 2 without'
    },
    {
      chip: '3.3', title: 'Records · packages',
      law1: 'one line, six artifacts', law2: 'the package draws the line',
      w1: 'compact gate · final fields', w2: '4 access levels · 8 objects'
    }
  ]
  const xs = [36, 368, 700]
  let s = '<svg viewBox="0 0 1092 310" role="img" aria-label="Unit 3 concept map: three stations on one trail. Station 3.1 Constructors: three doors one init path, 6 fields, 3 constructors, the counter 5, the fee census 10,400. Station 3.2 Equality: identity versus content, the hash picks the bucket, 5 equals laws plus the hash law, the proof 1 entry with hashCode and 2 without. Station 3.3 Records and packages: one line six artifacts, the compact gate, final fields, 4 access levels, 8 objects. The 3.2 bug panel inset: equals without hashCode leaves the set holding both, 2 entries. The trail continues to chapter 4.">'
  s += '<defs><marker id="j3rMapArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="44" font-size="12" fill="#64748b">the unit spine — the roster becomes objects</text>'
  s += '<text x="986" y="118" font-size="12" fill="#64748b">to ch.4</text>'
  s += '<line x1="16" y1="130" x2="30" y2="130" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<circle cx="24" cy="130" r="3" fill="#94a3b8"/>'
  s += '<line x1="968" y1="130" x2="1040" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#j3rMapArr)"/>'
  for (let i = 0; i < 2; i++) {
    const x1 = xs[i] + 264 + 4
    const x2 = xs[i + 1] - 4
    s += `<line x1="${x1}" y1="130" x2="${x2}" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#j3rMapArr)"/>`
  }
  xs.forEach((x, i) => {
    const st = stations[i]
    s += `<rect x="${x}" y="64" width="264" height="118" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x + 10}" y="72" width="44" height="18" rx="5" fill="#2563eb"/>`
    s += `<text x="${x + 32}" y="85" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${st.chip}</text>`
    s += `<text x="${x + 62}" y="86" font-size="13" fill="#1e293b" font-weight="700">${st.title}</text>`
    s += `<text x="${x + 10}" y="112" font-size="12" fill="#334155">${st.law1}</text>`
    s += `<text x="${x + 10}" y="129" font-size="12" fill="#334155">${st.law2}</text>`
    s += `<line x1="${x + 10}" y1="140" x2="${x + 254}" y2="140" stroke="#94a3b8" stroke-width="1"/>`
    s += `<text x="${x + 10}" y="158" font-size="12" fill="#2563eb">${st.w1}</text>`
    s += `<text x="${x + 10}" y="173" font-size="12" fill="#059669">${st.w2}</text>`
  })
  s += '<line x1="500" y1="184" x2="500" y2="206" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>'
  s += '<rect x="368" y="210" width="264" height="84" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5 3"/>'
  s += '<text x="380" y="230" font-size="13" fill="#dc2626" font-weight="700">the 3.2 bug panel</text>'
  s += '<text x="380" y="250" font-size="12" fill="#334155">equals WITHOUT hashCode</text>'
  s += '<text x="380" y="268" font-size="12" fill="#dc2626">the set holds BOTH — 2 entries</text>'
  s += '<text x="380" y="286" font-size="12" fill="#334155">contains() asks the hash first</text>'
  s += '</g></svg>'
  return s
}

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 3.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson33: Lesson = {
  id: 'jav-records-package-census',
  number: '3.3',
  title: 'Records and the Package Census',
  concepts: [
    'the honest data carrier: record Trail(String name, int altitude, int fee) {} — one line writes fields, accessors, equals, hashCode, toString, deconstruction',
    'the record census: SIX generated artifacts — the constructor, the component-style accessors (name(), altitude(), fee() — NOT getters), equals, hashCode, toString "Trail[name=Kalsubai, altitude=1646, fee=500]"; the 3.2 verdict cashed: the bug class is dead on a record',
    'the compact constructor: validation without a parameter list — if (altitude <= 0) throw new IllegalArgumentException; the implicitly final components (records are immutable data carriers)',
    'the package census: package stc.roster with the matching directory; the import census (single-type and on-demand, the ambiguity trap); the FOUR access levels (private, package-private, protected, public)',
    'the JAR census: jar cvf roster.jar stc/roster/*.class, the manifest, the classpath walk java -cp roster.jar stc.roster.RosterMain; javadoc from the /** ... */ doc comments',
    'the 8-object closing census: 5 Member objects + 3 Trail records walking the chapter',
  ],
  objectives: [
    'expand the record one-liner into its six artifacts and name each one',
    'write a compact constructor gate that refuses a negative altitude',
    'read the import census and predict the ambiguity error',
    'walk the JAR packaging and the classpath launch of the roster estate',
    'choose between a class and a record for a given data carrier, and say why',
  ],
  prerequisites: [
    'jav-constructor-census',
    'jav-equals-hashcode-inseparable',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks33a, ...blocks33b, ...blocks33c],
}

