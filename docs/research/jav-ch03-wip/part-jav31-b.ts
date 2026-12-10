import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE INITIALIZATION LADDER: three rungs — static     */
/* once per class, instance field initializers every object, the       */
/* constructor body every object — walked on one live construction.   */
/* ------------------------------------------------------------------ */

function jav31LadderSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 434" role="img" aria-label="The initialization ladder, walked on one construction. Rung one, static: static field initializers and static blocks run once per class, when the class is first loaded — the Member witness sets count = 0. Rung two, instance fields: every object first takes the language defaults, then the field initializers run in declaration order — city = Pune before any body runs. Rung three, the constructor body: the one room assigns all six fields and increments the shared counter. On the witness construction of Divya the class loads once, city is initialized, the body sets name Divya, age 25, city Delhi, tier T, fee 1,800, km 154, and count moves 0 to 1; five constructions leave Member.count at 5. A construction that begins with this(...) runs the chained constructor first.">`)
  parts.push(`<defs><marker id="jav31bArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#94a3b8"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the initialization ladder — walked on one construction</text>`)
  // rung 1 — static
  parts.push(`<rect x="24" y="44" width="348" height="88" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="198" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">RUNG 1 · STATIC — once per class</text>`)
  parts.push(`<text x="198" y="90" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">static field initializers + static blocks</text>`)
  parts.push(`<text x="198" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">run when the class first loads · witness: count = 0</text>`)
  // rung 2 — instance field initializers
  parts.push(`<rect x="24" y="154" width="348" height="88" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="198" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">RUNG 2 · INSTANCE FIELDS — every object</text>`)
  parts.push(`<text x="198" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">defaults first, then field initializers, in order</text>`)
  parts.push(`<text x="198" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">witness: city = "Pune" before any body runs</text>`)
  // rung 3 — the constructor body
  parts.push(`<rect x="24" y="264" width="348" height="88" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="198" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">RUNG 3 · CONSTRUCTOR BODY — every object</text>`)
  parts.push(`<text x="198" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the one room: six assignments, then count++</text>`)
  parts.push(`<text x="198" y="332" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">every door pays this rung — none can dodge it</text>`)
  // ladder arrows
  parts.push(`<line x1="44" y1="132" x2="44" y2="152" stroke="#94a3b8" stroke-width="1.5" marker-end="url(#jav31bArrow)"/>`)
  parts.push(`<line x1="44" y1="242" x2="44" y2="262" stroke="#94a3b8" stroke-width="1.5" marker-end="url(#jav31bArrow)"/>`)
  // witness panel
  parts.push(`<rect x="396" y="44" width="380" height="308" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="586" y="72" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">witness — one construction</text>`)
  parts.push(`<text x="586" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">new Member("Divya", 25, "Delhi", T, 1800, 154)</text>`)
  parts.push(`<text x="416" y="122" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">1 · the class loads — rung 1 once: count = 0</text>`)
  parts.push(`<text x="416" y="146" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">2 · rung 2: defaults, then city = "Pune"</text>`)
  parts.push(`<text x="416" y="170" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">3 · rung 3, the room: all six fields assigned</text>`)
  parts.push(`<text x="416" y="194" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">4 · count++ — the shared counter 0 → 1</text>`)
  parts.push(`<text x="416" y="218" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">5 · rung 1 never runs again — once means once</text>`)
  parts.push(`<line x1="416" y1="236" x2="756" y2="236" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="586" y="260" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">five constructions, one shared counter</text>`)
  parts.push(`<text x="586" y="282" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">leave Member.count == 5</text>`)
  parts.push(`<text x="586" y="304" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the pinned census</text>`)
  // law strip
  parts.push(`<rect x="24" y="366" width="752" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="390" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">static once per class · instance fields and body on every construction</text>`)
  parts.push(`<text x="400" y="412" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">a construction that begins with this(...) runs the chained constructor first</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks31b: Block[] = [
  {
    kind: 'para',
    text: 'The compiler’s side of the census comes first. Three doors share one name, so when a call arrives the compiler must choose among them — a process called overloading resolution. The mechanism is honest bookkeeping: match the argument list, value by value, against each constructor’s parameter list, and pick the door that fits. The matching is described by the signature — a method’s signature is its name plus its parameter types, in order, and nothing else. The call new Member("Farid", 26, "Pune") offers a String, an int and a String, so it matches the three-parameter signature and no other; six arguments would match the full door; none matches the no-arg door exactly.',
  },
  {
    kind: 'table',
    caption: 'The signature census of Member — three doors, three signatures, one name. The return type is not part of a signature, and constructors have none anyway.',
    head: ['Door', 'Signature', 'Serves'],
    rows: [
      ['the full form', 'Member(String, int, String, char, int, int)', 'the renewal — all six facts'],
      ['the newcomer form', 'Member(String, int, String)', 'name, age, city — honest defaults for the rest'],
      ['the blank form', 'Member()', 'the placeholder census form'],
    ],
  },
  {
    kind: 'para',
    text: 'Watch the resolution fail, because failure is instructive. The call new Member("Farid", 26) offers two arguments, and no door offers a two-parameter signature — the compile stops right there, and the compiler reports that no constructor matches the given types. Two equally good matches would stop the compile just as firmly: the compiler refuses to guess between doors. And a signature fact worth pinning: parameter NAMES are not part of the signature, so two constructors differing only in what they call their parameters do not differ at all. Only the types, in order, distinguish doors — (String, int, String) and (String, String, int) are different signatures even though they involve the same three types.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The signature traps the registers plant',
    text: 'OCA and OCP questions love the recognition drill: which constructor does THIS call invoke? Recite the signature law before answering — name plus parameter types, in order, and the return type is not part of it. The planted traps: two same-signature constructors differing only in parameter names, which the compiler rejects as duplicates; a call with a missing or extra argument, which matches nothing; and the void trap from the previous section — public void Member(...) is not a constructor at all, so it never enters the census. AP CS A asks the same drill in its class-and-object units: match the call to the header, types first, names never.',
  },
  {
    kind: 'para',
    text: 'Now the honest trap of the whole subject: the vanishing default constructor. A class that declares NO constructor at all receives one from the compiler, free of charge — a no-argument constructor that sets every field to the language defaults: numbers to 0, booleans to false, references to null. The gift is conditional in the strictest way: the moment you declare any constructor of your own — the full door, say — the free one vanishes. The club’s first draft declared only the 6-arg door, and the enrolment desk’s blank-form line, new Member(), stopped compiling that afternoon. The remedy is the census’s third door: the club declares its own no-arg constructor, and the blank form works again.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The free constructor vanishes — and the invisible defaults stay',
    text: 'Two cautions travel together. First, the free no-arg constructor exists ONLY while the class declares no constructor at all; one declaration of your own withdraws the gift entirely, and new ClassName() becomes a compile-time error. Second, even when defaults exist — the free ones or a forgotten assignment in your own body — relying on them is poor practice: a field initialized invisibly to 0, false or null makes every reader of the code do mental archaeology. The club’s rule is stricter and simpler: every field assigned on every path, which the one room guarantees. Fields always get defaults; local variables never do — a local must be explicitly initialized before use, a distinction the exams also ask.',
  },
  {
    kind: 'table',
    caption: 'The field-default census — what an unassigned field quietly holds. Local variables obey none of this: they must be initialized before use or the compile fails.',
    head: ['Field kind', 'Default if never assigned'],
    rows: [
      ['numeric (int, long, double …)', '0 — the honest zero'],
      ['boolean', 'false'],
      ['reference (String, any class)', 'null — names no object'],
      ['char', 'the character with code unit 0'],
    ],
  },
  {
    kind: 'heading',
    text: 'The initialization ladder: three rungs, one construction',
  },
  {
    kind: 'para',
    text: 'Where does initialization actually happen? Java offers three places, and the ladder pins their order. Rung one: static field initializers and static blocks — these run ONCE per class, when the class is first loaded, before any object exists. Rung two: instance field initializers — these run for EVERY object, in declaration order, after every field has taken its language default. Rung three: the constructor body — every object again. And one rule glues the census to the ladder: a construction that begins with this(...) runs the chained constructor FIRST, with the arguments supplied — so Farid’s 3-arg door hands its newcomer facts to the 6-arg room, which walks rungs two and three on the object’s behalf; only after the room finishes does the caller’s own body run, and the 3-arg body is empty.',
  },
  {
    kind: 'algorithm',
    title: 'The ladder-annotated Member — every rung visible in the source',
    lines: [
      { code: 'public class Member {', note: 'the census, ladder-annotated' },
      { code: '  private static int count = 0;', note: 'RUNG 1 — a static initializer: once, at class load' },
      { code: '  static { System.out.println("class loaded"); }', note: 'RUNG 1 — a static block: also once, in declaration order' },
      { code: '  private String city = "Pune";', note: 'RUNG 2 — an instance initializer: every object, before any body' },
      { code: '  private String name;', note: 'the remaining fields take the language defaults first' },
      { code: '  private int age;', note: '0 until the room assigns it' },
      { code: '  private char tier;', note: 'the code-unit-0 character until assigned' },
      { code: '  private int fee;', note: '0 until the room assigns it' },
      { code: '  private int km;', note: '0 until the room assigns it' },
      { code: '  public Member(String name, int age, String city,', note: 'the one room begins' },
      { code: '                char tier, int fee, int km) {', note: 'six parameters, six assignments' },
      { code: '    this.name = name;', note: 'RUNG 3 — the body, after rung 2' },
      { code: '    this.age = age;', note: 'the shape of the room is unchanged' },
      { code: '    this.city = city;', note: 'overwrites the initializer for Delhi members' },
      { code: '    this.tier = tier;', note: 'one letter — G, T or M' },
      { code: '    this.fee = fee;', note: 'whole rupees' },
      { code: '    this.km = km;', note: 'whole kilometres' },
      { code: '    count++;', note: 'the shared counter — every door pays this line' },
      { code: '    System.out.println("born: " + name);', note: 'the birth line the predict-the-output genre prints' },
      { code: '  }', note: 'the room ends — the object is born finished' },
    ],
    note: 'One increment line, placed in the one room, counts every construction from every door. Move it to the 3-arg body instead and the full door would dodge the count — which is exactly why the census keeps one room.',
  },
  {
    kind: 'para',
    text: 'The static counter deserves its own reading, because it is the chapter’s first class-level field. private static int count = 0 declares ONE copy — it belongs to the class, not to any object, and it is not present inside any of the five roster objects. It exists even when no object does, the way Math.PI and System.out exist before any program constructs anything. Because count++ lives in the one room, every door pays it: the 3-arg chains into the room, the no-arg chains through the 3-arg into the room, and no construction can dodge the line. So the pinned census falls out: constructing the five roster members leaves Member.count == 5 — five increments on one shared field, read through the class name, never through an object.',
  },
  {
    kind: 'figure',
    caption: 'The initialization ladder. Rung 1 — static field initializers and static blocks — runs once per class, at first load, setting the shared counter to 0. Rung 2 — the language defaults, then instance field initializers in declaration order — runs for every object: city = Pune before any body. Rung 3 — the one room — assigns all six fields and increments the counter. The witness panel walks one construction of Divya, and the census: five constructions leave Member.count at 5.',
    svg: jav31LadderSvg(),
  },
  {
    kind: 'para',
    text: 'Rung two’s witness is the single line private String city = "Pune"; — every object, before any body runs, gets its city field set to Pune; the room then overwrites it for Divya and Esha, whose Delhi arrives as a constructor argument. Why want a rung two at all? Because when every constructor needs the same initial value, the initializer states it once, at the declaration, where the field itself is described — the honest alternative to writing the same assignment into every door. The club keeps exactly one instance initializer; everything else the club needs to say about a newborn member is said in the room. The three rungs are not in competition — they are a division of labour, and knowing which rung a line belongs to is half of reading anyone else’s class.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Why the keyword is static — a holdover with three past lives',
    text: 'The word arrived in C meaning "stays put": a local variable that survives between calls to its block. C then reused it for a second, unrelated job — globals and functions invisible outside their file — and C++ reused it again for a third: members that belong to a class but to no object of it. Java kept the keyword with only that third meaning, which is why "static" feels meaningless here: what Java wants to say is simply CLASS-LEVEL, and some object-oriented languages indeed call these class fields. When you read static in Java, translate it on sight — one copy, at class level, shared.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the ladder on one construction, with the counter',
    steps: [
      'Take the program’s first construction to be Divya’s renewal — new Member("Divya", 25, "Delhi", T, 1800, 154) — and note that the class has never been loaded before this moment.',
      'So, rung 1 fires exactly once, now: the class loads, the static initializer sets count = 0, and the static block prints its "class loaded" line — the only time that line will ever appear.',
      'Now, rungs 2 and 3 run for Divya’s object: every field first takes its language default, then the city initializer sets "Pune"; then the room assigns name Divya, age 25, city Delhi — overwriting the initializer — tier T, fee 1,800, km 154, and finally count++ lifts the shared counter from 0 to 1.',
      'Check the census against the roster: the other four members’ constructions each repeat rungs 2 and 3 — four more increments, 2, 3, 4, 5 — while rung 1 never runs again, because once means once.',
      'Hence the pinned verdict: after constructing the five roster members, Member.count == 5 — one class-level copy, five increments — and a sixth construction, Farid’s, would take it to 6, one step past the census.',
    ],
    answer: 'One construction costs: one class load (rung 1, once ever), one pass of defaults-plus-initializers (rung 2), one pass of the body (rung 3). Five constructions leave Member.count == 5; Farid’s would make it 6.',
  },
  {
    kind: 'table',
    caption: 'The ladder census — when each rung runs, what it runs, and the Member witness.',
    head: ['Rung', 'When it runs', 'What runs', 'The Member witness'],
    rows: [
      ['1 · static', 'once per class, at first load', 'static field initializers + static blocks, in order', 'count = 0 · the "class loaded" line'],
      ['2 · instance fields', 'every object', 'language defaults, then field initializers, in order', 'city = "Pune" before any body'],
      ['3 · constructor body', 'every object', 'the one room — all six assignments, then count++', 'Divya: 25, Delhi, T, 1,800, 154 · count 0 → 1'],
    ],
  },
  {
    kind: 'para',
    text: 'The predict-the-output genre turns the ladder into a standing exam format, so walk one program aloud before the exercises do it for you. The ladder-annotated class prints "class loaded" from its static block and "born: " plus the name from the room. A main method constructs Divya first, then Asha, then prints Member.count. The console answers in four lines: the class-load line arrives with the FIRST construction and never again, the two birth lines arrive with each body, and the counter reports 2 — two increments on the one shared copy. The trap is believing the static block re-runs per object; it does not, and the table below is the whole proof.',
  },
  {
    kind: 'table',
    caption: 'The console census of the two-construction program — each line and the rung that printed it.',
    head: ['Console line', 'Why it appears'],
    rows: [
      ['class loaded', 'rung 1 — the static block, once, when Divya’s construction first loads the class'],
      ['born: Divya', 'rung 3 — Divya’s constructor body, after her rung 2'],
      ['born: Asha', 'rung 3 — Asha’s body; rung 1 does NOT repeat'],
      ['count: 2', 'the shared static counter after two increments'],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Static versus instance — the trivia that never leaves',
    text: 'The OCA register’s favourite drill pairs with the ladder. A static method has no this parameter — it does not operate on an object, so it may read and write static fields but never instance fields, which exist only inside objects. Calling a static method through an object reference is legal but misleading, which is why the house style writes Member.count and Math.pow, never asha.count. AP CS A asks the same census from the other side: static members belong to the class, one copy; instance members belong to each object, one copy apiece. Five roster members, five age fields, one count field — that arithmetic is the whole distinction.',
  },
  {
    kind: 'para',
    text: 'The census and the ladder together are the entire story of new: three doors resolved by signature, one room where the work happens, and a fixed order of initialization that no construction can reorder. The craft literature now asks an uncomfortable question — should the club be handing out objects through constructors at all? A constructor cannot even say what it builds; its name is frozen at the class name, and a second door with the same signature is illegal. The factory door answers that, and beyond it waits the builder for the day the parameter list grows long. Both wait in the next section — along with the wall the club builds around its fee field.',
  },
]
