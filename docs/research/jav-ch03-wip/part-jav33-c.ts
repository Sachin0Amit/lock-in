import type { Block } from '../../../src/data/library/types'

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
    text: 'The package is also a wall, and walls need doors. Java’s access census counts exactly four levels, and the second one is invisible. *private* opens the name to the declaring class only. No modifier at all — the package-private default — opens it to every class in the same package and nothing else. *protected* opens it to the package plus every subclass, wherever a subclass may live. *public* opens it to everyone. The four levels answer one question — who may see this name? — and the answer is a census of trust: myself; my room; my room and my heirs; the world.',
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
    caption: 'The package map. Left: the using file SeasonReport.java, outside the room, with its two import forms — the single-type import stc.roster.Trail and the on-demand import stc.roster — drawn as arrows into the room. Centre: the room itself, the directory stc/roster holding Trail.class, Member.class and RosterMain.class — one class file per class, the directory matching the package. Right: the four access doors — private, package-private, protected, public — with who may pass each. The bottom strip states the boundary law.',
    svg: jav33PackageSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the doors on the club’s own estate. The record Trail is public — its whole point is to be imported by whoever writes the next season’s book. Member’s fee field is private, exactly as 3.1’s encapsulation census left it: private fields, public accessors, one boundary. A helper the club writes with no modifier at all — a package-private season counter, say — is visible to every class inside stc.roster and to nobody else, because the package boundary is the wall. And protected waits for ch. 4: a class built for extension marks its hooks protected so subclasses anywhere can reach them while strangers cannot. Four levels, one estate — and the level people forget is the invisible one.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'No modifier is not private',
    text: 'The most-forgotten door is the one you do not type. A field declared with no modifier is not private — it is package-private, visible to every class in the package, and in a codebase you do not control that is a hole. The ground tells the story of a standard-library window class whose warning field stayed package-access for more than twenty years, with about half the fields that joined it later just as open, and the moral is worse than carelessness: packages are not closed. A stranger can declare a class into your package with one package line and read everything package-private you own — the JDK itself had to forbid user classes from the java. packages by name to keep its own house shut. The modern repair is the module system, which seals packages properly; this book points at it and keeps walking.',
  },
  {
    kind: 'heading',
    text: 'JAR, javadoc and the chapter’s closing census',
  },
  {
    kind: 'para',
    text: 'The estate is written; now ship it. A club that hands its season book to another city does not hand over a directory tree — it hands over one file, and Java’s form for one file is the *JAR*, a Java archive in the familiar ZIP format, holding class files, their directory structure, and whatever else the program needs. The tool is jar, and the club’s census command is jar cvf roster.jar stc/roster/*.class — c to create a new archive, v to narrate what goes in, f to name the file roster.jar, with the class files boxed under their stc/roster/ path so the archive mirrors the estate. Inside every JAR lives the *manifest* — META-INF/MANIFEST.MF — whose minimum legal content is a single line, Manifest-Version: 1.0. The manifest can also name the entry point — Main-Class: stc.roster.RosterMain, written without the .class extension — and then java -jar roster.jar runs the archive with no further ceremony.',
  },
  {
    kind: 'para',
    text: 'Running from the archive is the classpath walk. The command is java -cp roster.jar stc.roster.RosterMain, and the -cp flag — short for classpath — names roster.jar as the *class path*: the list of places the loader will search, which until this lesson was simply the current directory. The loader opens the archive, looks for stc/roster/RosterMain.class — slashes building the path, the directory law intact — loads the class, and the season book runs without the class files ever being extracted to disk. Prefer the flag to the CLASSPATH environment variable: the variable persists after the shell forgets it, and programs that compiled happily but will not run are the classic inheritance of a global class path. This is ch. 1’s platform census cashed at distribution scale: bytecode written once, archived once, run by any JVM that is handed the file.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the packaging and the classpath of the roster JAR',
    steps: [
      'Take the club’s sources where they live: Trail.java, Member.java and RosterMain.java, each beginning package stc.roster;, each filed under stc/roster/ — the directory matching the package, the rule the package census set.',
      'So, compile from the base directory — javac stc/roster/*.java — and the compiler writes the class files into the same stc/roster/ tree: Trail.class, Member.class, RosterMain.class, bytecode only, one class file per class.',
      'Now, box them: jar cvf roster.jar stc/roster/*.class — c creates, v narrates, f names the file roster.jar — and the archive carries the three class files under their stc/roster/ path, plus META-INF/MANIFEST.MF, whose minimum legal content is the single line Manifest-Version: 1.0.',
      'Check the run: java -cp roster.jar stc.roster.RosterMain — the -cp names roster.jar as the class path, the single place the loader searches, and inside it the loader seeks stc/roster/RosterMain.class: slashes for files, dots for the class, the directory still matching the package.',
      'Hence the whole walk: three sources, three class files, one archive, one command — and the season book runs on any machine with a JVM, which is ch. 1’s write-once promise, kept.',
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
    text: 'The fourth command documents the estate. A *documentation comment* — /** to open, */ to close — sits immediately above the class, constructor, field or method it describes, and the javadoc tool turns every such comment into HTML pages: the very form the standard library’s own documentation takes. The craft argument for the form is the one the ground makes best: documentation kept in a separate file drifts away from the code, while documentation living directly above what it describes gets edited when the code gets edited. The first sentence of a comment is the summary the index pages extract; the tags carry the structure — @param for each parameter, @return for the result, @throws for the failure a caller must expect, and {@code …} for names that should print in code form. Run javadoc -d docsrc stc/roster/*.java and the club’s season book acquires a documentation directory, docsrc/, generated entirely from the source it documents.',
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
    text: 'Now count what the chapter built, because the chapter deserves its own census. The club’s season book walks with exactly 8 objects: 5 Member objects — Asha, Bala, Chetan, Divya and Esha, each a class instance with private fields, hand-written accessors and the static counter resting at 5 — and 3 Trail records — Kalsubai at 1,646 metres with fee 500, Harishchandragad at 1,422 with 450, Rajgad at 1,318 with 400 — each generated from a single line. The 5 cost the whole of 3.1’s craft: three constructors, this-chaining, the initialization ladder. The 3 cost one line each and carried six artifacts apiece, all correct, none remembered. Five class instances, three record instances, one estate — packaged in roster.jar, documented in docsrc/, shipped.',
  },
  {
    kind: 'para',
    text: 'Recite the chapter in one breath, the way the review lesson will demand it. Constructors: three for Member, chained through this(...), walking the ladder — static once, instance fields, then the body — with the static counter reaching 5. Equality: the five equals laws, the one hashCode law, and the proof — a HashSet holding 1 entry when hashCode was overridden, 2 when it was not, and the inseparability verdict that follows. Records: one line, six artifacts, the compact gate, components implicitly final. Packages: the namespace declared, the directory matching it, the import census with its ambiguity trap, the four access doors, the JAR that ships the estate, the javadoc that documents it. That is the chapter: from fields to carriers to a shipped, documented book.',
  },
  {
    kind: 'para',
    text: 'Chapter 4 opens the door this lesson kept pointing at. Inheritance — the constructor chain traced upward through super; abstract classes against interfaces; default methods; generics and the type erasure that carries them. The record, it turns out, was the honest floor to build on: an immutable, correctly-equal, self-documenting carrier is exactly what a tower of types wants at its base. The club’s Members will gain a common ancestor; the trails will keep their one line. The estate is packaged; the tower begins.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCA lens, closed',
    text: 'Three registers close this lesson’s exam file. The record trivia: which six artifacts are generated, the component-style accessor names, the compact constructor’s rules — no parameter list, no this-assignments, the prelude running before the fields set. The import census: single-type against on-demand, the ambiguity verdict when two on-demand imports share a name, and the two escape hatches. The access table: all four levels, with the invisible package-private default as the trap that separates the informed guess from the reflex. Each of the three appears on OCA-style papers in essentially this form, and the AP CS A Class-and-Object units walk the same ground one register down.',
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
        explain: 'Option 4 is the pinned census: one line buys the canonical constructor, the component-style accessors, equals, hashCode, toString and the header’s deconstruction — six artifacts, generated correct. Option 0 fails because the header is an order form, not a field list: the constructor and accessors are written for you. Option 1 fails on the 3.2 verdict — the three Object methods are generated, which is exactly why the record cannot forget its hashCode. Option 2 fails on the naming law: component-style accessors, name() not getName() — the get prefix is the bean convention of the mutable class world. Option 3 fails on the same ground — hashCode is generated over every component, and that is the whole point: the bug class is dead.',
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
        explain: 'Option 1 is the compact form: no parameter list, the check written over the parameter variables, and after the body the compiler itself writes the field assignments — the gate before the fields. Option 0 is legal Java but not the compact form: it repeats the header as a full canonical constructor, which the compact form exists to avoid. Option 2 fails on the prelude law — the compact body may never assign this.altitude, because the fields do not exist yet; the assignments are the compiler’s to write, after the gate. Option 3 fails on honesty — it silently rewrites a bad value instead of refusing it, so a nonsense altitude never announces itself. Option 4 invents a parameter list the compact form forbids, and with the wrong shape besides.',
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
        explain: 'Option 0 is the ambiguity trap in full: java.util and java.sql both carry a Date, two on-demand imports reach for both, and the compiler refuses the bare name rather than guess — the fix is a single-type import (import java.util.Date;) or the fully qualified name at every use. Option 1 and Option 2 both fail on the same law: fully qualified names must be unique, so the order of imports can never be the tiebreaker. Option 3 fails on timing — names are resolved by the compiler at compile time, not by the loader at run time. Option 4 fails for the same reason: this is a compile-time error, the kindest kind, caught before any run exists.',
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
        explain: 'Option 2 is the second door of the access census: no modifier means package-private — every class in the same package may see the name, and no class outside it can, not even a subclass living elsewhere. Option 0 fails because private is a keyword you must type; omission is a level of its own. Option 1 describes protected, the third door, which adds subclasses everywhere to the package. Option 3 fails because public is also a keyword; no door opens to the world by accident. Option 4 inverts the census — the unnamed package is where files without a package statement land, and it holds no privilege over anyone’s estate.',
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
        explain: 'Option 4 is the classpath walk: -cp names the class path, the loader opens roster.jar, and inside it seeks stc/roster/RosterMain.class — the package name mirrored by the directory path, and the class files never extracted. Option 0 fails because a JAR is read in place: the loader consumes the ZIP format directly, and no extraction ever happens. Option 1 fails because the package is part of the class’s name — the fully qualified stc.roster.RosterMain is exactly what is loaded. Option 2 fails because the launcher runs bytecode and never compiles anything — compiling is javac’s half of the tool law. Option 3 fails because -cp is per-invocation; the environment variable is the separate, discouraged mechanism, and a class path that persists after the shell forgets it is the classic source of programs that compile but will not run.',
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
              'Take the club’s three trail facts — name, altitude in metres, fee in rupees — and let the header name every one of them: record Trail(String name, int altitude, int fee) { }.',
              'So, the six artifacts, in census order: the canonical constructor Trail(String name, int altitude, int fee); the component accessors name(), altitude() and fee(); equals, comparing every component; hashCode, hashing exactly the same components; toString, printing the honest bracketed form; and the deconstruction, the header as a recipe pattern matching consumes.',
              'Now, the Kalsubai record — new Trail("Kalsubai", 1646, 500) — prints itself as Trail[name=Kalsubai, altitude=1646, fee=500]: the record’s name, then every component by name, in declaration order.',
              'Check the naming law: the accessors are component-style, matching the header word for word, because the get prefix belongs to the mutable bean world of getters paired with setters — and a record has no setters to pair with.',
              'Hence one line buys the whole ceremony — constructor, accessors, equals, hashCode, toString, deconstruction — and the club wrote none of it by hand.',
            ],
            answer: 'record Trail(String name, int altitude, int fee) { }; the six artifacts: canonical constructor, accessors name() · altitude() · fee(), equals, hashCode, toString, deconstruction; toString prints Trail[name=Kalsubai, altitude=1646, fee=500]; component-style accessors because there are no setters to pair with.',
          },
          {
            q: 'Name the four access levels, who may see each, and place the club’s four items: (a) the record Trail, (b) Member’s fee field, (c) a season helper with no modifier at all, (d) a hook field marked protected in a class built for extension.',
            solution: [
              'Take the census in order of trust: private — the declaring class only; package-private, written with no modifier — every class in the same package and nothing else; protected — the package plus subclasses anywhere; public — every class in every package.',
              'So, (a) the record Trail is public: the season book imports it from another file, and a public class is the only kind an import can reach across a package boundary.',
              'Now, (b) Member’s fee field is private — 3.1’s encapsulation census priced it that way: private fields, public accessors, one boundary.',
              'Check (c): the season helper with no modifier is package-private — visible to every class inside stc.roster, invisible outside it, the package boundary as the wall.',
              'Hence (d): the protected hook is for ch. 4’s subclasses — the room plus every subclass, wherever it lives — which is precisely the level a class built for extension marks on the members its heirs must reach.',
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
              'Take the two records as 3.2 took the two objects: same components, distinct constructions — k1 and k2 name two separate records on the heap.',
              'So, ask the generated equals: it compares every component — name Kalsubai against Kalsubai, altitude 1646 against 1646, fee 500 against 500 — and all three agree, so k1.equals(k2) is true.',
              'Now, the hashCodes: both records feed the same three components to the same generated hash, so k1.hashCode() == k2.hashCode() — equal records, equal hash codes, the contract held by construction.',
              'Check the HashSet: the hash lands both in one bucket, equals confirms, and the set holds exactly 1 entry — where the hand-written class without hashCode held 2, because the identity hash separated the "equal" objects into different buckets.',
              'Hence the bug is impossible on a record: equals and hashCode are generated from the same header, so neither can be written without the other — the whole bug class 3.2 proved inseparable is dead by declaration.',
            ],
            answer: 'equals is true; the hashCodes match; the HashSet holds 1 entry (the hand-written class without hashCode held 2). The record cannot have equals without hashCode — both are generated together from the header.',
            figures: [
              {
                caption: 'The honesty plate: the class written by hand — fields, constructor, the get-prefixed trio, equals, hashCode, toString, every line forgettable — against the record’s one line, from which the compiler writes all six artifacts; equals-true with matching hashCodes, the set holds 1.',
                svg: jav33HonestySvg(),
              },
            ],
          },
          {
            q: 'The gate, walked. (a) Write the Trail record with a compact constructor that refuses a non-positive altitude with IllegalArgumentException("altitude must be positive"). (b) Which of the club’s three trails pass the gate — Kalsubai 1,646, Harishchandragad 1,422, Rajgad 1,318? (c) What happens to new Trail("Kalsubai", −1646, 500), a sign error? (d) Why may the compact body not write this.altitude?',
            solution: [
              'Take the compact form: the header stays single, and the body follows with no parameter list — Trail { if (altitude <= 0) throw new IllegalArgumentException("altitude must be positive"); }.',
              'So, the three real trails walk the gate: 1646, 1422 and 1318 are all positive, all three pass, and three records are born — Trail[name=Kalsubai, altitude=1646, fee=500], Trail[name=Harishchandragad, altitude=1422, fee=450], Trail[name=Rajgad, altitude=1318, fee=400].',
              'Now, the sign error: −1646 fails the check, and the exception card is thrown before the fields set — no Trail object exists, and the caller learns its mistake at the door rather than in the ledger.',
              'Check the prelude law: the compact body runs before the fields exist, over the parameter variables — it may read and even fix them, but this.altitude is out of bounds because there is no altitude field yet.',
              'Hence the assignments belong to the compiler: when the body ends, it writes this.name = name, this.altitude = altitude, this.fee = fee — the gate checks, the compiler sets, and an invalid Trail can never exist.',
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
              'Take the estate as compiled: Trail.class, Member.class and RosterMain.class, all inside stc/roster/ — the directory matching the package stc.roster.',
              'So, box them: jar cvf roster.jar stc/roster/*.class — c to create, v to narrate, f to name the file — and the archive carries the three class files under their package path.',
              'Now, the run: java -cp roster.jar stc.roster.RosterMain — the -cp names roster.jar as the class path, the single place the loader searches.',
              'Check the inside of the archive: the manifest, META-INF/MANIFEST.MF, rides along, and its minimum legal content is the single line Manifest-Version: 1.0; the loader then seeks stc/roster/RosterMain.class — the package name mirrored by the directory path, which is why the path must be stc/roster and not bare roster.',
              'Hence the tool law: javac operates on files, named with slashes down the directory tree, while the launcher loads classes, named with dots through the package — the same estate, two addressing systems, and the JAR honours both at once.',
            ],
            answer: 'jar cvf roster.jar stc/roster/*.class; java -cp roster.jar stc.roster.RosterMain; the manifest META-INF/MANIFEST.MF with Manifest-Version: 1.0; the directory stc/roster mirrors the package stc.roster so the loader can find stc/roster/RosterMain.class inside the archive; files take slashes, classes take dots.',
            figures: [
              {
                caption: 'The JAR walk: the three class files in stc/roster boxed by jar cvf into roster.jar — META-INF/MANIFEST.MF along — and the classpath run, where the loader looks inside the archive for stc/roster/RosterMain.class.',
                svg: jav33JarSvg(),
              },
            ],
          },
          {
            q: 'The chapter’s closing census. (a) Count the club’s objects: how many Member objects and how many Trail records walk the chapter, and what is the total? (b) Recite what each Trail record carries. (c) Sum the three trail fees. (d) Which of the objects are class instances and which are record instances — and what did the record instances get for free that the class instances had to write by hand?',
            solution: [
              'Take the roster first: Asha, Bala, Chetan, Divya and Esha — 5 Member objects, each constructed through 3.1’s census of three chained constructors.',
              'So, the trails: 3 record instances — Kalsubai, Harishchandragad and Rajgad — each born from a single line of record.',
              'Now, the total: 5 + 3 = 8 club objects walking the chapter, and the three records carry Kalsubai at 1,646 metres with fee 500, Harishchandragad at 1,422 with 450, and Rajgad at 1,318 with 400.',
              'Check the fee column: 500 + 450 + 400 = 1,350 rupees — the trail fees of the season, summed in one step from the pinned three.',
              'Hence the kinds: 5 class instances — private fields, hand-written accessors, the static counter at 5 — and 3 record instances, which received the six artifacts free: constructor, accessors, equals, hashCode, toString, deconstruction, all generated correct, none remembered by hand.',
            ],
            answer: '5 Member objects + 3 Trail records = 8 club objects. The trails: Kalsubai 1,646 m fee 500 · Harishchandragad 1,422 m fee 450 · Rajgad 1,318 m fee 400; fees sum 1,350 rupees. Five class instances and three record instances — the records’ six artifacts were generated, not written.',
          },
        ],
      },
    ],
  },
]
