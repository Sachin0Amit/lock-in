# SPEC seat 53 — 'Annotations: the Wiring Layer' (part files part-jav53-a/b/c.ts, blocks53a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-annotations-wiring-layer, number 5.3. Sources: cs-jav-cj12e + cs-jav-ej3e.

**Arc (sections):**
1. Opening — the roster tool asks: which members may lead a trip? The OLD answer was a naming convention: any method spelled lead-something means lead-capable. THE NAMING-PATTERN LIE: the old roster carried 3 methods spelled lead-something (leadKalsubai, leadRajgad, leadCleanup) but only 2 meant it — leadCleanup is housekeeping, not leading; the typo leadKalsubai-style conventions fail SILENTLY (a misspelled name just... isn't the pattern).
2. THE STANDING CENSUS CASHED: @Override (ch.4 — the typo-catcher: a misspelled override becomes a compile error); @FunctionalInterface (4.2 — the one-abstract-method verifier); @SuppressWarnings (4.3 — the raw-type silencer); @Deprecated (the sunset marker — the compiler warns at every use). Four standing annotations, each doing work the naming convention cannot.
3. THE DECLARATION: @interface LedCapable { int maxSeats() default 24; } — the annotation TYPE declared like an interface with an @; the elements look like methods with defaults; the use @LedCapable(maxSeats = 24) on class Guide.
4. THE WIRING: reflection reads runtime annotations — Guide.class.isAnnotationPresent(LedCapable.class) true; the ordinary Trekker false; LedCapable led = Guide.class.getAnnotation(LedCapable.class); led.maxSeats() == 24 — the wiring layer in one line. THE RETENTION CENSUS: SOURCE (discarded after the compile — @Override), CLASS (in the .class but invisible to reflection — the rare default), RUNTIME (readable by the tools — @LedCapable) — three levels; THE TARGETS census: @Target({ElementType.METHOD, ElementType.TYPE}) — where the annotation may land (methods, types, fields, parameters); the misplaced use is a compile error.
5. THE CRAFT CLOSE: the EJ verdicts — item 39 prefer annotations to naming patterns (the convention priced against the annotation: the typo either compiles on the right class or does not); item 40 consistently use @Override (the ch.4 lesson cashed into law); item 41 marker interfaces (Serializable defines a TYPE the compiler checks) versus annotations (METADATA the tools read) — both keep their jobs. The ecosystem wiring named as doorsteps only: JUnit's @Test, the persistence @Entity / @Table, Spring's @Component family — the metadata-driven wiring this lesson teaches, named not taught. OCA lens: the retention census, the @Override recognition, the targets trivia are standing exams.

**Pinned witnesses (pins-jav5.txt PIN C):** the 4 standing annotations; @interface LedCapable with maxSeats default 24; the reflection read (isAnnotationPresent Guide true / Trekker false; getAnnotation reading 24); the retention census SOURCE/CLASS/RUNTIME; @Override's SOURCE retention; the targets census; the naming-pattern lie (3 spelled, 2 meant); EJ items 39/40/41; Serializable the marker interface; the ecosystem doorsteps @Test / @Entity / @Component.

**Quiz key (V-JAV53): [4, 3, 2, 0, 1]**

**Figure plan:** body: (1) THE NAMING-PATTERN LIE — the 3 lead-spelled methods with the 2 true intents marked, the silent failure of the misspelled convention; (2) THE WIRING READ — the roster tool's reflection arrow into Guide's @LedCapable(maxSeats = 24) plate, the Trekker's false verdict; (3) THE RETENTION LADDER — SOURCE / CLASS / RUNTIME as three shelves with @Override on the first and LedCapable on the third, the reflection eye reading only RUNTIME. SOLUTION figures: the annotation declaration plate (@interface with the default element); the marker-interface comparison (Serializable's type check vs the metadata read).

**Illustrations:** Illustration 1 price the naming convention against the annotation on the roster; Illustration 2 wire the leader board by reflection on both classes. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav53LieSvg()`; part-b: `jav53WiringSvg()`; part-c: `jav53RetentionSvg()`.

---
