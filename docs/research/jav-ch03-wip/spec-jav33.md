# SPEC seat 33 — 'Records and the Package Census' (part files part-jav33-a/b/c.ts, blocks33a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-records-package-census, number 3.3. Sources: cs-jav-cj12e + cs-jav-ej3e.

**Arc (sections):**
1. Opening — the honest data carrier: most of the club's classes (Trail, the fee entry, the trip tuple) are pure data — fields, equals, hashCode, toString, and nothing else. Java 16's record writes all of it in one line: record Trail(String name, int altitude, int fee) {}.
2. THE RECORD CENSUS: the compiler generates SIX artifacts from one line — the constructor, the accessors (name(), altitude(), fee() — component-style, NOT getX getters), equals, hashCode, toString; the honest toString "Trail[name=Kalsubai, altitude=1646, fee=500]"; the 3.2 verdict cashed: two Trail("Kalsubai", 1646, 500) records are equals-true with matching hashCodes — generated correct, the whole bug class dead.
3. THE COMPACT CONSTRUCTOR: validation WITHOUT a parameter list — record Trail(...) { Trail { if (altitude <= 0) throw new IllegalArgumentException("altitude must be positive"); } } — the validation runs before the fields set; the implicitly final components (records are immutable data carriers); the deconstruction named (pattern matching preview, one paragraph).
4. THE PACKAGE CENSUS: package stc.roster; declares the namespace (the directory stc/roster matches it); the import census — single-type import (import stc.roster.Trail;) and on-demand (import stc.roster.*; the ambiguity trap priced when two packages carry the same name); the FOUR access levels (private, package-private — the package boundary, protected + subclasses, public).
5. JAR + JAVADOC + Close: the JAR census (jar cvf roster.jar stc/roster/*.class — the class files packaged, the manifest named, the classpath walk java -cp roster.jar stc.roster.RosterMain); javadoc (the /** ... */ doc comments, javadoc -d docsrc — the documentation generated from source; the ch.1 toolchain census cashed); the club's 8 objects (5 Member + 3 Trail records) as the chapter's closing census. Forward: ch.4 — the constructor chain traced through super, inheritance, interfaces, generics. OCA lens: the record trivia (which methods are generated, the compact constructor rules), the import ambiguity, the access-level table.

**Pinned witnesses (pins-jav3.txt PIN C):** the one-line record; the 6 artifacts; the toString "Trail[name=Kalsubai, altitude=1646, fee=500]"; the compact constructor + IllegalArgumentException; implicitly final; the equals-true records; package stc.roster + the two import forms; the 4 access levels; jar cvf + the classpath walk; javadoc; the 8-object census.

**Quiz key (V-JAV33): [4, 1, 0, 2, 4]**

**Figure plan:** body: (1) THE ONE-LINE EXPANSION — record Trail(...) {} on the left unfolding into its six generated artifacts on the right (constructor, accessors, equals, hashCode, toString, deconstruction); (2) THE COMPACT GATE — the compact constructor as a gate the values pass before the fields set, the negative altitude refused with the exception card; (3) THE PACKAGE MAP — stc/roster as a directory room with the class files inside, the import arrows from the using file, the four access-level doors labeled. SOLUTION figures: the JAR packaging walk (the .class files boxed into roster.jar, the classpath walk to RosterMain); the record-vs-class honesty plate (the class with hand-written boilerplate on one side, the record one-liner on the other, same behavior).

**Illustrations:** Illustration 1 expand the record into its artifacts and name each; Illustration 2 walk the packaging and classpath of the roster JAR. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav33ExpandSvg()`; part-b: `jav33GateSvg()`; part-c: `jav33PackageSvg()`.

---

