import type { Block } from '../../../src/data/library/types'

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
    text: 'The one-line record has one blind spot, and honesty demands it be named: a header cannot check its own inputs. The club’s data carries laws — an altitude is positive, a fee is a whole number of rupees, a trail has a name — and a carrier that accepts any int whatever can hold nonsense as easily as it holds Kalsubai. In the class world, validation lives in the constructor body, as an if that throws. The record keeps the same law with a strange and beautiful form: the *compact constructor* — validation without a parameter list. The club’s gate refuses any Trail whose altitude is not positive, and it does so inside a declaration whose header is still written exactly once.',
  },
  {
    kind: 'para',
    text: 'Read the form slowly, because every deliberate difference from an ordinary constructor is a rule. The compact constructor repeats nothing: no parameter list, because the header already names the parameters. Its body is a *prelude* — it runs before the fields are set, over the parameter variables themselves. It may read them and even reassign them; what it may never do is read or assign the instance fields — this.altitude is out of bounds, because the fields do not exist yet. When the body ends, the compiler writes the assignments itself: this.name = name, this.altitude = altitude, this.fee = fee. The gate checks; the compiler sets.',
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
    caption: 'The compact gate. Two calls approach the gate: new Trail("Kalsubai", 1646, 500), and a sign-error call new Trail("Rajgad", −1318, 400). The gate’s body checks the parameter altitude before the fields set. The green exit: 1646 passes, the implicit assignments run, and the record is born — immutable from its first breath. The red exit: −1318 fails the check, the gate throws IllegalArgumentException("altitude must be positive"), and no object exists at all. The bottom strip states the prelude law.',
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
    text: 'The gate can heal as well as refuse. Because the compact body may reassign the parameter variables, it can normalise a value on its way in: name = name.trim(); strips the stray spaces a tired trekker typed, and the trimmed name is what the compiler later assigns to the field. The ground’s teaching example swaps two bounds that arrive in the wrong order — a low and a high exchanged in the prelude before they ever become fields. Assignments inside the compact constructor route through to the implicit fields: fix the parameter, and the fixed value is what gets stored. The discipline to keep is the difference between refusing and quietly rewriting — a gate that refuses teaches its caller; a gate that silently invents data teaches nobody.',
  },
  {
    kind: 'para',
    text: 'Why can no setter exist, even for the healer? Because the components are *implicitly final* — pinned, once more, by the language rather than the programmer. A final field can be assigned exactly once, in construction, and the compact constructor is construction; after the prelude and the implicit assignments, the record is sealed. This is the deep reason records are called immutable data carriers: not because mutation is discouraged, but because it is structurally impossible. Chapter 2 met the pattern in String — every modification produced a new object, never an edit — and Effective Java item 17 priced it as the quiet advantage: an immutable object is in exactly one state, the state it was created in, so it can be shared freely between threads with no locking and no surprises.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The mutable-component leak',
    text: 'Implicitly final is not the same as deeply immutable. A record whose component is a reference to a mutable object — an array, a list, a date-like type — holds that reference forever but cannot freeze the object it names: a caller can reach through the accessor and mutate the state the record appears to own. Item 17’s fifth clause prices the repair — keep exclusive access to mutable components — and for a record the honest counsel is simply this: do not put mutable component types in the header at all. Trail’s String, int and int are safe; a record carrying a list of boot sizes would not be, however final its field.',
  },
  {
    kind: 'para',
    text: 'One artifact of the census was deferred, and here is its paragraph. The *deconstruction* is the header read backwards: pattern matching — the preview-era feature that arrived alongside records — can take a record apart as easily as the constructor put it together. Where 3.2 wrote the type test and the cast as two steps, the pattern era writes if (t instanceof Trail(String n, int a, int f)) and binds all three components in one breath: n, a and f now name the trail’s state, taken back out of the record. The header is thus a recipe in both directions — construct from components, deconstruct to components — and that two-way symmetry is the sixth artifact of the census.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The gate makes nonsense unrepresentable',
    text: 'A class with a validating constructor still lets a bad value reach the fields if any constructor forgets to validate — and 3.1’s census counted three constructors, each of which had to remember. A record has one door, the canonical constructor, and the compact gate stands in it. After the gate, an invalid Trail cannot be constructed, printed, compared or hashed — because it cannot exist. Validation moved from "every constructor must remember" to "the one door remembers for everyone": the whole failure mode of forgotten ceremony, which the record census killed for equality, the gate kills for validity.',
  },
  {
    kind: 'heading',
    text: 'The package census: namespaces and doors',
  },
  {
    kind: 'para',
    text: 'Data carriers still need somewhere to live, and the club now owns a small estate: Member, Trail, RosterMain, and the season book that ties them together. Java’s estate law is the *package* — a named collection of classes, a namespace whose first job is the one databases solve with keys: uniqueness of names. Two clubs in two cities could both write a Trail class, and in one directory their class files would collide; in different packages both are fine, because a class’s full name is its package plus its own name. The convention the ground teaches is the reversed Internet domain — com.horstmann for a company — and the club’s own estate is named the same honest way: package stc.roster, stc for the Sahyadri Trek Club, roster for the season book. The declaration is one line, the first line of the file, before any code.',
  },
  {
    kind: 'para',
    text: 'The package statement brings a filing law with it: the directory must match the package. A class declared package stc.roster; lives in the source file stc/roster/Trail.java, and the compiler writes its class file to stc/roster/Trail.class — dots in the package name, slashes in the path, one level per name. Work from the base directory — the one containing stc — and the compiler finds sources through the tree. A file with no package statement belongs to the unnamed package, which is where every program so far in this book has quietly lived. Two cautions from the ground complete the law: a source file can hold only one public class, and the file’s name must match that class; and nested packages are unrelated — java.util and java.util.jar share a prefix and nothing else, for the compiler treats each package as its own collection. The compiler will even compile a misfiled source without complaint; it is the virtual machine that refuses, hunting stc/roster/Trail.class through the class path and finding nothing. File the sources where the package says, and both programs stay happy.',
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
    text: 'Residents of one package may use each other freely; from outside, a class must be named, and Java offers three disciplines for the naming. The fully qualified name writes the package at every use — stc.roster.Trail t = new stc.roster.Trail(...); — honest and exhausting. The *single-type import* names one class once, at the top of the file: import stc.roster.Trail; — and from then on the bare name Trail means that class and no other. The *on-demand import* names the package once: import stc.roster.*; — and every class in that package becomes reachable by its bare name. The star is one package deep: it does not reach into subpackages, and there is no double star for a tree of packages.',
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
    text: 'The on-demand import carries the one trap in the census, and it is a compile-time trap, which is the kindest kind. Both java.util and java.sql — two real, ordinary packages of the standard library — carry a class named Date. Import both on demand, then write the bare name Date d;: the compiler finds two candidates, cannot choose between them, and refuses the file with a compile-time error — not a run-time surprise. Two escapes exist, and both are census answers: add the single-type import — import java.util.Date; — which beats the on-demand form; or write the fully qualified name at every use and let no import decide at all. Note what does not matter: the order of the imports. Fully qualified names must be unique, so ordering can never be the tiebreaker.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The ambiguity trap, priced',
    text: 'The Date collision — java.util against java.sql under two on-demand imports — is the standing exam witness, and the escape families are exactly two: one specific import, or the fully qualified name at every use. The deeper counsel: import specifically when you can, because the specific import is documentation — the reader of the file sees exactly which classes the file uses, and no wildcard can promise that later, when a package grows a new name that collides with yours.',
  },
  {
    kind: 'para',
    text: 'Close the census with the tool law that trips beginners. The compiler operates on files: javac stc/roster/Trail.java reads a path, with slashes, and writes stc/roster/Trail.class. The launcher loads classes: java stc.roster.RosterMain names a class, with dots, and the virtual machine hunts for it through the class path — the list of places to look, which until this lesson has simply been the current directory. Slashes for files, dots for classes: one estate, two addressing systems. And one fact worth carrying into the next section: in the bytecode itself, every reference to another class uses the fully qualified name. The imports were convenience for the compiler’s human, all along — the machine never needed them.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The import census on the exam papers',
    text: 'OCA-style registers ask the forms cold: single-type against on-demand, what the star reaches (one package, never a tree), what two on-demand imports sharing one class name produce (a compile-time error), and which escape wins (the single-type import). The AP CS A papers ride the same census one step earlier — the order of the lines: package statement first, imports below it, type declarations below those. Recite the order until it is reflex: package, imports, types.',
  },
]
