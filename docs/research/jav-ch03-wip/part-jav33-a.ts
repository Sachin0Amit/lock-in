import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE ONE-LINE EXPANSION: record Trail(...) {} on    */
/* the left, unfolding into the six artifacts the compiler writes on   */
/* the right (constructor, accessors, equals, hashCode, toString,     */
/* deconstruction).                                                   */
/* ------------------------------------------------------------------ */

function jav33ExpandSvg(): string {
  const parts: string[] = []
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 460" role="img" aria-label="The one-line expansion. On the left, the record declaration — record Trail with components String name, int altitude, int fee, in an empty-bodied one line. An arrow labelled compiler writes leads to six artifact boxes on the right: one, the canonical constructor Trail of String name, int altitude, int fee; two, the component accessors name, altitude and fee — component-style, with no get prefix; three, equals — every component compared, all five laws held; four, hashCode — the same components hashed, the 3.2 law by construction; five, toString printing Trail[name=Kalsubai, altitude=1646, fee=500]; six, the deconstruction — the header as a recipe pattern matching consumes. The bottom strip states: one line in, six artifacts out — the 3.2 bug class, equals written without hashCode, cannot happen on a record.">`)
  parts.push(`<defs><marker id="jav33exViolet" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="430" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the one-line expansion — one line of record, six artifacts written by the compiler</text>`)
  // left card — the one line
  parts.push(`<rect x="24" y="56" width="220" height="308" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="134" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">THE ONE LINE</text>`)
  parts.push(`<text x="134" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the whole declaration</text>`)
  parts.push(`<rect x="44" y="118" width="180" height="132" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="134" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">record Trail(</text>`)
  parts.push(`<text x="134" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">String name,</text>`)
  parts.push(`<text x="134" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">int altitude,</text>`)
  parts.push(`<text x="134" y="220" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">int fee) { }</text>`)
  parts.push(`<text x="134" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the header names every</text>`)
  parts.push(`<text x="134" y="276" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">component — the compiler</text>`)
  parts.push(`<text x="134" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">writes the rest</text>`)
  parts.push(`<text x="134" y="340" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">JDK 14 preview · JDK 16 final</text>`)
  // the arrow
  parts.push(`<line x1="250" y1="210" x2="320" y2="210" stroke="#7c3aed" stroke-width="2" marker-end="url(#jav33exViolet)"/>`)
  parts.push(`<text x="285" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">compiler</text>`)
  parts.push(`<text x="285" y="232" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">writes</text>`)
  // the six artifact boxes
  const boxes: { x: number; y: number; n: string; name: string; color: string; d1: string; d2: string }[] = [
    { x: 330, y: 56, n: '1', name: 'the canonical constructor', color: '#2563eb', d1: 'Trail(String name,', d2: 'int altitude, int fee)' },
    { x: 590, y: 56, n: '2', name: 'the component accessors', color: '#059669', d1: 'name() · altitude() · fee()', d2: 'component-style — no get prefix' },
    { x: 330, y: 162, n: '3', name: 'equals', color: '#7c3aed', d1: 'every component compared —', d2: 'all five laws held' },
    { x: 590, y: 162, n: '4', name: 'hashCode', color: '#7c3aed', d1: 'the same components hashed —', d2: 'the 3.2 law by construction' },
    { x: 330, y: 268, n: '5', name: 'toString', color: '#7c3aed', d1: 'Trail[name=Kalsubai,', d2: 'altitude=1646, fee=500]' },
    { x: 590, y: 268, n: '6', name: 'the deconstruction', color: '#d97706', d1: 'the header as a recipe —', d2: 'pattern matching consumes it' },
  ]
  for (const b of boxes) {
    parts.push(`<rect x="${b.x}" y="${b.y}" width="246" height="92" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<rect x="${b.x + 12}" y="${b.y + 12}" width="24" height="24" rx="5" fill="#1e293b"/>`)
    parts.push(`<text x="${b.x + 24}" y="${b.y + 29}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">${b.n}</text>`)
    parts.push(`<text x="${b.x + 123}" y="${b.y + 32}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="${b.color}">${b.name}</text>`)
    parts.push(`<text x="${b.x + 123}" y="${b.y + 58}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${b.d1}</text>`)
    parts.push(`<text x="${b.x + 123}" y="${b.y + 78}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${b.d2}</text>`)
  }
  // the bottom law strip
  parts.push(`<rect x="24" y="384" width="812" height="62" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="430" y="409" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">one line in — six artifacts out: constructor · accessors · equals · hashCode · toString · deconstruction</text>`)
  parts.push(`<text x="430" y="431" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the 3.2 bug class — equals written without hashCode — cannot happen on a record</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks33a: Block[] = [
  {
    kind: 'heading',
    text: 'Data that is just data',
  },
  {
    kind: 'para',
    text: 'Chapter 3 gave the club’s facts a home in the language. Lesson 3.1 built Member — six fields, three chained constructors, a static counter that reached 5 — and lesson 3.2 put Trail on the witness stand and proved equals and hashCode inseparable: the hand-written class with both overridden held 1 entry in the HashSet, and the class that forgot hashCode silently held 2. Stand back from all that honest labour and ask what most of it was *for*. The Trail of 3.2 never really had behaviour: it held a name, an altitude and a fee, and every method it carried — the constructor, the accessors, equals, hashCode, toString — existed only to serve those three values. That shape is everywhere in the club’s books. A fee entry, a season tuple, a row of the trail table: data, and ceremony around data, and nothing else.',
  },
  {
    kind: 'para',
    text: 'Give the shape its name. A *data carrier* is a type whose whole job is to hold values honestly — to construct them, read them back, compare them, hash them and print them, with no behaviour of its own beyond that service. Java let programmers write such types by hand for most of the language’s life, and the cost was never the typing. The cost was the forgetting. The 3.2 proof showed a Trail class whose equals was overridden while its hashCode was not: the class compiled happily, ran happily, and answered the HashSet question wrongly — two entries where one was true — because equal objects had landed in different buckets. The ceremony was the bug surface. A form of declaration that made the ceremony impossible to get wrong would kill the whole bug class at a stroke.',
  },
  {
    kind: 'para',
    text: 'Java 16 shipped exactly that form. The *record* — previewed in JDK 14, delivered as a final language feature in JDK 16 — declares a data carrier in one line: a header that names every value the carrier holds, and a body that is usually empty. Here is the club’s Trail as a record:',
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
        def: 'A class-like declaration for transparent, immutable data: a header listing the carrier’s components, from which the compiler writes the fields and six artifacts — the constructor, the accessors, equals, hashCode, toString and the deconstruction. Declared with the record keyword; a final form of class that cannot be extended.',
      },
      {
        term: 'Component',
        def: 'One named value in a record’s header. Name, altitude and fee are Trail’s three components; each becomes a private final field of the record and grows a component-style accessor of the same name.',
      },
      {
        term: 'Data carrier',
        def: 'A type whose whole job is to hold values — construct them, read them, compare them, hash them, print them — with no behaviour of its own. The record is the language’s dedicated declaration for the shape.',
      },
      {
        term: 'Immutable',
        def: 'Unchangeable after construction. An immutable object is in exactly one state, the state it was born in, so it can be shared freely, even between threads, with no locking. Ch. 2 met the idea in String; records make it the default rather than a discipline.',
      },
      {
        term: 'Canonical constructor',
        def: 'The constructor whose parameter list matches the record header exactly — Trail(String name, int altitude, int fee). Every record has one, and the compiler writes it unless the body asks to help, which is the compact constructor of the next section.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'JDK 14 preview, JDK 16 final — the record’s short road',
    text: 'Records entered the language as a preview feature in JDK 14 and were delivered as a final feature in JDK 16 — a short road by Java standards, for a question the community had circled for years: how should a language say "this type is nothing but its data" without a page of ceremony? The answer that shipped — immutable components, generated equality, a header pattern matching can consume — is the one this lesson walks. The preview year mattered: the form landed only after its semantics had been argued honest.',
  },
  {
    kind: 'para',
    text: 'The craft pole said it first, and it is worth hearing the echo. Effective Java item 17 — minimise mutability — prices the immutable class by five rules: provide no mutator methods; prevent subclassing; make all fields final; make all fields private; and keep exclusive access to any mutable component. A record is the language itself compressing the first four rules into a single header — the components are final by law, the class cannot be extended, and no mutator can be declared because no field can be reassigned. The fifth rule, the mutable-component hazard, the record cannot enforce for you, and this lesson prices it honestly below. What the record adds beyond the craft is the guarantee that matters most to this chapter: the equality ceremony is generated, not remembered.',
  },
  {
    kind: 'heading',
    text: 'The record census: six artifacts from one line',
  },
  {
    kind: 'para',
    text: 'Here is the census that gives the lesson its name. From the single line record Trail(String name, int altitude, int fee) { }, the compiler generates six artifacts. The *canonical constructor* carries the header’s exact shape. The *component accessors* — one per component — are named name(), altitude() and fee(). The equals compares every component. The hashCode hashes exactly the same components. The toString prints the honest bracketed form. And the sixth artifact, the *deconstruction*, is not a method at all: it is the header itself, which pattern matching can consume to take a record back apart, one component at a time. Six artifacts, and not one of them typed by the club.',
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
    caption: 'The one-line expansion. Left: the whole declaration — record Trail(String name, int altitude, int fee) { }. Right: the six artifacts the compiler writes from it — the canonical constructor, the component accessors name(), altitude() and fee(), equals, hashCode, toString, and the deconstruction. The bottom strip states the verdict: the 3.2 bug class — equals written without hashCode — cannot happen on a record.',
    svg: jav33ExpandSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the naming law first, because it startles programmers who grew up on getters. The accessors are component-style: name(), altitude(), fee() — the same word as the component, not getName(), getAltitude(), getFee(). The get-prefixed bean convention belongs to the mutable class world, where getters and setters travel in pairs; a record has no setters to pair with, and Java chose the component name over the prefix. It is perfectly legal for a field and a method to share a name — the parentheses distinguish them — and the result reads well at the call site: kalsubai.altitude() names exactly the component it returns.',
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
    text: 'The census names the callable artifacts; underneath them sits the state. Each component becomes a private final field — implicitly final, pinned by the language rather than by the programmer’s discipline, which is why no setter can ever exist and why the record is called an immutable data carrier. What follows is the compiler’s equivalent written as you would have had to write it — the listing a hand-author produces to stand in for the one line above. Read it once for respect and once for suspicion: every line in it is a line the 3.2 proof showed a human can forget.',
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
    text: 'Print one record and read what comes back. The generated toString is honest: it names the record, brackets the state, and lists every component in declaration order — Trail[name=Kalsubai, altitude=1646, fee=500]. Compare that with the identity hex 3.1 buried — Member@1b6d3586, a class name at an address, saying nothing the club cared about — and with the hand-written member form "Asha (G, Pune, 412 km)" that 3.1 priced as the honest override. The record’s form is a census: every component, by name, in order, nothing hidden. A toString that forgets a component is a small lie; a generated one cannot forget.',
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
    text: 'Now cash the verdict 3.2 paid for. Build two records from the same three components — k1 = new Trail("Kalsubai", 1646, 500) and k2 = new Trail("Kalsubai", 1646, 500) — and ask the generated methods. equals answers true: every component agrees. The hashCodes match: the same three components feed the same hash. Drop both into a HashSet and the set holds exactly 1 entry — the hash lands both in one bucket, equals confirms, the census closes. The hand-written class that forgot hashCode held 2; the record cannot forget. The inseparability verdict — override equals, and hashCode must follow — stops being a discipline the programmer maintains and becomes a fact the compiler maintains.',
  },
  {
    kind: 'equation',
    latex: 'x \\equiv y \\;\\Rightarrow\\; h(x) = h(y)',
    note: 'The record law, cashed: if two Trail records are equal — every component agrees — then their hash codes are equal too. Both methods are generated from the same header, so the implication cannot fail. The 3.2 discipline is now a guarantee.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Expand the record into its artifacts and name each',
    steps: [
      'Take the one line — record Trail(String name, int altitude, int fee) { } — and read its header as an order form: three components, name a String, altitude an int, fee an int, and the empty braces saying "write everything for me."',
      'So, the first artifact: the canonical constructor Trail(String name, int altitude, int fee) — the exact shape of the header, and the only door through which a Trail comes into existence.',
      'Now, the second: the three component accessors — name(), altitude() and fee(), one per component, component-style — no get prefix anywhere, unlike the getName(), getAltitude(), getFee() trio a hand-written class would carry.',
      'Check the middle three: equals compares all three components; hashCode hashes exactly the same three — the 3.2 law, same fields as equals, obeyed by construction; toString prints the honest census Trail[name=Kalsubai, altitude=1646, fee=500].',
      'Hence the sixth: the deconstruction — the same header doubles as a recipe that pattern matching consumes to take a Trail back apart. Six artifacts from one line, and the compiler wrote every one.',
    ],
    answer: 'The six artifacts: the canonical constructor; the accessors name(), altitude(), fee(); equals; hashCode; toString; the deconstruction. The honest toString reads Trail[name=Kalsubai, altitude=1646, fee=500], and two same-component records are equals-true with matching hashCodes.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The record census is standing exam material',
    text: 'The OCA and OCP registers ask it straight. Which methods does a record generate? The constructor, the accessors, equals, hashCode, toString — six artifacts with the header’s deconstruction. What are the accessors called? Component-style — name(), not getName(). May a record be extended, may its components be reassigned? No and no — implicitly final, both. The AP CS A Class-and-Object units ride the same census one register down: writing a record, reading the generated toString, predicting whether two same-component instances are equal. Learn the census as a list you can recite — the options on the paper are always the near-misses.',
  },
  {
    kind: 'para',
    text: 'Honesty cuts both ways, so price the wrong tool too. A record is wrong when the data is not the whole story: a fee ledger that must accumulate a running total is mutable state, and Member — which behaves, counts its own population with a static field and owns a constructor census — remains a class, not a row. A record is wrong when the representation may evolve: a class can change its private fields without touching a single caller, while a record’s header is a public promise about its shape. The craft tip is the one the ground gives: use a record for immutable data that is completely described by a set of values; use a class when the data is mutable or the representation may change. What the club keeps in records — Trail above all — is exactly the completely-described, never-changing shape.',
  },
]
