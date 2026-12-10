import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE TWO TRAILS: t1 and t2 as two heap objects with  */
/* identical fields, the == comparison between them crossed out, the  */
/* default-equals strip, and the law strip beneath.                   */
/* ------------------------------------------------------------------ */

function jav32TrailsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 440" role="img" aria-label="The two trails. Two reference variables, t1 and t2, each hold an address; each address names its own heap object, and the two objects hold identical fields — name Kalsubai, altitude 1,646 metres, fee 500 rupees. Between the objects the comparison t1 == t2 is drawn as a red arrow crossed out, with the verdict false: two new expressions built two objects at two different addresses, and the identity comparison fails. A strip beneath adds that the default equals inherited from Object compares references exactly as the identity operator does, so t1.equals(t2) is false as well. The bottom law strip states: two new expressions always build two objects — identical fields, two addresses; identity asks whether this is the same object, content equality asks whether this is the same trail.">`)
  parts.push(`<defs>`)
  parts.push(`<marker id="jav32tB" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker>`)
  parts.push(`<marker id="jav32tV" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker>`)
  parts.push(`<marker id="jav32tR" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker>`)
  parts.push(`</defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">two constructions — two heap objects — one comparison</text>`)
  // left column: t1 and its object
  parts.push(`<rect x="90" y="56" width="120" height="44" rx="6" fill="#334155"/>`)
  parts.push(`<text x="150" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#ffffff">t1</text>`)
  parts.push(`<line x1="150" y1="100" x2="150" y2="138" stroke="#2563eb" stroke-width="2" marker-end="url(#jav32tB)"/>`)
  parts.push(`<rect x="60" y="142" width="300" height="150" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="210" y="166" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">Trail object #1</text>`)
  parts.push(`<text x="210" y="194" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">name · Kalsubai</text>`)
  parts.push(`<text x="210" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">altitude · 1,646 m</text>`)
  parts.push(`<text x="210" y="242" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">fee · 500</text>`)
  parts.push(`<text x="210" y="272" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">built by the first new</text>`)
  // right column: t2 and its object
  parts.push(`<rect x="530" y="56" width="120" height="44" rx="6" fill="#334155"/>`)
  parts.push(`<text x="590" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#ffffff">t2</text>`)
  parts.push(`<line x1="590" y1="100" x2="590" y2="138" stroke="#7c3aed" stroke-width="2" marker-end="url(#jav32tV)"/>`)
  parts.push(`<rect x="440" y="142" width="300" height="150" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="590" y="166" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">Trail object #2</text>`)
  parts.push(`<text x="590" y="194" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">name · Kalsubai</text>`)
  parts.push(`<text x="590" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">altitude · 1,646 m</text>`)
  parts.push(`<text x="590" y="242" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">fee · 500</text>`)
  parts.push(`<text x="590" y="272" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">built by the second new</text>`)
  // middle: the crossed-out identity comparison
  parts.push(`<text x="400" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">t1 == t2</text>`)
  parts.push(`<line x1="368" y1="210" x2="428" y2="210" stroke="#dc2626" stroke-width="2" marker-end="url(#jav32tR)"/>`)
  parts.push(`<line x1="382" y1="196" x2="418" y2="224" stroke="#dc2626" stroke-width="2"/>`)
  parts.push(`<line x1="418" y1="196" x2="382" y2="224" stroke="#dc2626" stroke-width="2"/>`)
  parts.push(`<text x="400" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#dc2626">false</text>`)
  parts.push(`<text x="400" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">two addresses</text>`)
  // the default-equals strip
  parts.push(`<rect x="60" y="308" width="680" height="50" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">t1.equals(t2) → false as well — Object’s default equals compares references, exactly as == does</text>`)
  parts.push(`<text x="400" y="350" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the default equals IS identity — content equality must be written (or asked of a record)</text>`)
  // the law strip
  parts.push(`<rect x="24" y="376" width="752" height="48" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="398" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">two new expressions always build two objects — identical fields, two addresses</text>`)
  parts.push(`<text x="400" y="416" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">identity asks: the same object? — content equality asks: the same trail?</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks32a: Block[] = [
  {
    kind: 'heading',
    text: 'Two trails, one question',
  },
  {
    kind: 'para',
    text: 'Lesson 3.1 gave the club its classes: Member with six fields, Trail with three, constructors chained through this(...), the fields private behind their accessors. One question lesson 3.1 never asked is the one the season catalog now forces: what does it mean for two trails to be the same trail? Divya keeps the ledger, and the same peak reaches her twice in one week — once from the morning batch, once from the confirmation email. If the catalog cannot recognise the second entry as the first, the club will book Kalsubai twice, pay the permit twice, and walk one ridge twice in a single season. So the club writes the trail down twice, exactly as the two sources describe it, and asks the machine what it sees.',
  },
  {
    kind: 'para',
    text: 'Here is the class exactly as lesson 3.1 left it, and here are the two entries. The fields are private, the accessors are public, and the constructor sets every field — but nothing in the class yet has an opinion about equality. That silence is the point of this lesson: the opinion must be written, priced and proved.'
  },
  {
    kind: 'algorithm',
    title: 'The catalog’s Trail — three fields, one constructor, no opinions yet',
    lines: [
      { code: 'public class Trail {', note: 'lesson 3.1’s carrier — encapsulated, constructed, silent on equality' },
      { code: '    private String name;', note: 'the peak — a String, compared field by field one day' },
      { code: '    private int altitude;' },
      { code: '    private int fee;', note: 'this season’s price — NOT part of the trail’s identity, as the committee is about to decide' },
      { code: '' },
      { code: '    public Trail(String name, int altitude, int fee) {', note: 'the canonical constructor of the 3-constructor census' },
      { code: '        this.name = name;' },
      { code: '        this.altitude = altitude;' },
      { code: '        this.fee = fee;' },
      { code: '    }' },
      { code: '' },
      { code: '    public String getName()  { return name; }' },
      { code: '    public int getAltitude() { return altitude; }' },
      { code: '    public int getFee()      { return fee; }' },
      { code: '}' },
    ],
  },
  {
    kind: 'algorithm',
    title: 'Two constructions — the morning batch and the confirmation email',
    lines: [
      { code: '// typed Monday, from the morning batch' },
      { code: 'Trail t1 = new Trail("Kalsubai", 1646, 500);', note: 'a new expression: the constructor runs, the heap gains one object' },
      { code: '// typed Friday, from the confirmation email' },
      { code: 'Trail t2 = new Trail("Kalsubai", 1646, 500);', note: 'a second new expression: the constructor runs again — a second object' },
      { code: '' },
      { code: 'System.out.println(t1 == t2);       // the identity question' },
      { code: 'System.out.println(t1.equals(t2));  // the inherited question' },
    ],
  },
  {
    kind: 'para',
    text: 'Ask the machine whether these two are the same trail, and its first answer disappoints everyone. Chapter 2’s two worlds decide the question before it is asked: t1 and t2 are reference variables, and a reference variable holds the address of an object — never the object itself. Each new expression ran the constructor once more, so the heap now holds two Trail objects: two full copies of the same three facts, sitting at two different addresses. The == operator, applied to references, compares those addresses and nothing else. Two addresses means false — t1 == t2 is false, however identical the fields look.',
  },
  {
    kind: 'table',
    caption: 'What the machine actually answers — the identity verdicts on two content-identical trails.',
    head: ['The club asks', 'The machine answers', 'Why'],
    rows: [
      ['t1 == t2', 'false', 'two new expressions built two objects at two addresses'],
      ['t1.equals(t2)', 'false', 'the default equals inherited from Object compares references too'],
      ['t1.equals(t1)', 'true', 'one reference, one address — identity holds'],
      ['t1.equals(null)', 'false', 'null names no object, so the identity comparison fails quietly'],
      ['t1.toString()', 'Trail@1b6d3586', 'the class name at the identity hash in hex — a storage code, not content'],
    ],
  },
  {
    kind: 'para',
    text: 'The second answer is the one that surprises the club: t1.equals(t2) is false as well. Every class in Java — Trail included — extends the class Object whether or not the extension is written down, and the equals method Trail inherits from Object compares references, exactly as == does. The printed identity t1.toString() makes the same point in another alphabet: it reads Trail@1b6d3586 — the class name, an at-sign, and the object’s identity hash code in hexadecimal, a code derived from where the object sits, not from what it holds.',
  },
  {
    kind: 'para',
    text: 'So the inherited trio — ==, the default equals, the default toString — all speak one sentence, and the sentence is identity. Identity asks am I the same object as you? The club needs a different question, content equality: do I describe the same trail as you? That question does not arrive by inheritance. It must be written.',
  },
  {
    kind: 'figure',
    caption: 'The two trails. Each new expression built its own object: t1 names object #1, t2 names object #2, and the two objects hold identical fields — Kalsubai, 1,646 metres, fee 500. The crossed red arrow is the == verdict: the references hold two different addresses, so t1 == t2 is false — and the default equals, which compares references too, answers false as well.',
    svg: jav32TrailsSvg(),
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Identity',
        def: 'Two references name the very same object. The == operator tests it, Object’s default equals tests it, and two new expressions can never produce it — each builds its own object at its own address.',
      },
      {
        term: 'Content equality',
        def: 'Two objects describe the same value — the same trail, in the club’s sense. Content equality is what an overridden equals tests, field by field, and it is the question hash-based collections need answered.',
      },
      {
        term: 'Override',
        def: 'A subclass providing its own implementation of a method the superclass already declares — Trail overriding Object’s equals. The @Override annotation asks the compiler to verify that an override is really happening.',
      },
      {
        term: 'Contract',
        def: 'The obligations a method carries for every implementation of it — the five equals laws and the hashCode law below. Collections assume the contract holds; breaking it surfaces far from the cause.',
      },
      {
        term: 'Equivalence relation',
        def: 'A comparison that partitions objects into groups whose members are interchangeable — reflexive, symmetric and transitive. Java’s equals must be one, plus consistent and non-null.',
      },
      {
        term: 'Equivalence class',
        def: 'One group of that partition: all the objects equals calls mutually equal — every catalog entry describing Kalsubai at 1,646 metres, however many were typed.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Object — the cosmic superclass',
    text: 'Object is the ultimate ancestor of every Java class: extend it explicitly or not, it sits at the top of the chain, and arrays ride along too. That is why t1.equals, t1.hashCode and t1.toString all ran in this lesson’s very first program without a single import: they arrived with the object. The defaults are honest identity tools — equals compares references, hashCode derives a code from storage, toString prints the storage code in hex. The craft of this chapter is deciding, class by class, which of those defaults to replace.',
  },
  {
    kind: 'para',
    text: 'Before writing the override, the club must decide what content equality should mean for a trail, because equals is where the decision gets encoded. The committee settles it in one meeting: a trail is a peak on the map, so the name and the altitude identify it — Kalsubai at 1,646 metres is one trail, and a second entry describing Kalsubai at 1,646 metres is that same trail again. The fee is not the trail: it is this season’s price for walking it, and the committee may revise a fee without changing which ridge the trail climbs. So equals will compare name and altitude, and it will ignore fee — a decision with consequences that run through the entire lesson, because whatever equals reads, hashCode must read too.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The DBMS echo — choosing equality fields is choosing a key',
    text: 'The DBMS book’s key craft (its chapter 2.4) faces the identical decision with different vocabulary: which columns identify a row, and which merely describe it. A candidate key uniquely identifies; everything else is a descriptive fact. The club has just chosen the key of Trail — (name, altitude) — and demoted fee to description. And the DBMS lesson about indexes returns in the next section: an index that files rows by a rule different from the key’s rule answers queries with silence. equals is the key; hashCode is about to be the index.',
  },
  {
    kind: 'para',
    text: 'Writing content equality means overriding equals — providing, in a subclass, a new implementation of a method the superclass already declares. The override has one non-negotiable formality: the parameter type is Object, exactly as Object declares it. An equals that takes a Trail parameter overrides nothing — it overloads, defining a second, unrelated method the collections never call; that trap is priced two sections down, and the @Override annotation is the guard that defuses it. But an override written blind is worse than none, because the collections assume the method obeys a contract — five laws, each priced on a trail below. Break one, and HashSet, HashMap and every cousin misbehave in ways the compiler cannot see. The contract comes first.',
  },
  {
    kind: 'heading',
    text: 'The equals contract — five laws',
  },
  {
    kind: 'list',
    items: [
      'Reflexive — x.equals(x) must return true, for any non-null reference x.',
      'Symmetric — x.equals(y) returns true exactly when y.equals(x) returns true.',
      'Transitive — if x.equals(y) and y.equals(z) both return true, then x.equals(z) must return true.',
      'Consistent — repeated calls of x.equals(y) keep returning the same answer while no field involved in the comparison changes.',
      'Non-nullity — x.equals(null) must return false: never true, and never an exception.',
    ],
  },
  {
    kind: 'para',
    text: 'Reflexivity says every object is equal to itself, and it is hard to break by accident — unless the override tries to be clever. Suppose the club guards against placeholder entries by refusing any trail whose fee is 500 — a well-meant check that now refuses t1 to itself, since Kalsubai’s fee is exactly 500. The immediate casualty is any set that has just stored the trail: asked whether it contains the very object it holds, the set consults equals, and equals has just perjured itself — the set may honestly answer no. Reflexivity broken, the collection’s own bookkeeping lies about its own shelves.',
  },
  {
    kind: 'para',
    text: 'Symmetry is the law that bites the careless subclass. The club experiments: GuidedTrail extends Trail and adds a guide — Asha, tier G, who walks the group up. A careless GuidedTrail.equals accepts any Trail by instanceof and compares name and altitude, while the club’s Trail.equals compares classes with getClass and refuses anything that is not exactly a Trail. Now g.equals(t) is true — the guided entry describes the same peak — while t.equals(g) is false, because Trail sees a different class. The two directions disagree, and that is the entire violation: the contract demands x.equals(y) exactly when y.equals(x). A collection may ask its question in either order, so contains becomes weather — true, false or worse, depending on which side happens to speak first.',
  },
  {
    kind: 'para',
    text: 'The obvious repair breaks a worse law. Let GuidedTrail.equals ignore the guide whenever the other object is a plain Trail — a colour-blind comparison, generous in both directions. Symmetry returns; transitivity leaves. Take g1 guided by Asha, the plain entry t, and g2 guided by Esha, all three describing Kalsubai at 1,646 metres: g1.equals(t) is true and t.equals(g2) is true, but g1.equals(g2) is false the moment the guides are compared — two trues forcing a false, which is precisely what the third law forbids. Worse, two sibling subclasses each deferring to the other can chase each other forever and exhaust the call stack. The honest theorem underneath: you cannot extend an instantiable class, add a value component that equality can see, and keep the contract. The cure is not a smarter comparison — it is composition (a guided walk has a Trail) or a class that cannot be subclassed at all.',
  },
  {
    kind: 'para',
    text: 'Consistency demands that repeated calls of x.equals(y) keep answering the same thing while no field involved in the comparison changes. The law sounds idle until an override reaches outside the object: an equals that reads the fee from a live permit portal, or consults the clock, or asks the network, can answer true on Monday and false on Tuesday while both objects stand perfectly still. A set that stored the pair on Monday now holds a contradiction it cannot see, and no error message will say so. The discipline the law forces is simple to state: equals must be a deterministic function of the object’s own fields, computed in memory, identical on every call.',
  },
  {
    kind: 'para',
    text: 'Non-nullity is the smallest law with the largest trap: x.equals(null) must return false — never true, and never an exception. The override that casts its parameter to Trail before checking what it is dies on the very first null, throwing NullPointerException where the contract demands a quiet false. The free guard is the instanceof operator: applied to null it returns false for every type, so a type check written with instanceof has already handled null without a separate test. The recipe the next section writes leans on exactly that.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCA lens — name the broken law',
    text: 'The certification exams love this lesson: given a printed override, name the violated provision. The standing three — the instanceof pair whose two directions answer differently, which breaks symmetry; the colour-blind subclass that mixes two trues into a false, which breaks transitivity; the cast-before-check override that throws on null, which breaks non-nullity. Reflexivity appears as the guard that refuses the object to itself, and consistency as the comparison that reads a changing ledger. The AP CS A reader meets the same ground as the equals-versus-== distinction on references. Learn the five laws as a ledger, and the exam questions read themselves.',
  },
  {
    kind: 'para',
    text: 'Why the absolute tone? Because no class is an island. Trail objects will be handed to HashSet, to HashMap, to library methods the club will never read, and every one of them calls equals on the club’s behalf, in an order the club does not choose. The contract is the admission price of that world: keep all five laws and every collection behaves; break one, and the failure surfaces far from its cause, months later, in a contains call nobody suspected. Which raises the question the next section answers: what does any of this have to do with hashCode, a method nobody has mentioned yet? The answer is that the collections consult hashCode first — and a broken hashCode can silence a perfectly correct equals.',
  },
]
