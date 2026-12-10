# SPEC seat 42 — 'Interfaces and Default Methods' (part files part-jav42-a/b/c.ts, blocks42a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-interfaces-default-methods, number 4.2. Sources: cs-jav-cj12e + cs-jav-ej3e.

**Arc (sections):**
1. Opening — the club's contracts: Permitted (canLead()) and Refundable (the refund policy). The implements walk: class Guide extends Member implements Permitted — ONE bloodline, MANY contracts (the ch.1 diamond bet cashed in code).
2. THE INTERFACE SHAPE: methods implicitly public abstract; fields implicitly public static final (MAX_SEATS = 24 in the contract); the abstract-class-vs-interface census (state + one bloodline vs no state + many contracts + defaults since Java 8).
3. DEFAULT METHODS: the Java 8 evolution problem (adding a method to a published interface would break every implementor) solved by the default keyword; the walk: interface Refundable { default int refundPercent(int days) { return days > 7 ? 100 : 50; } } — refundPercent(8) = 100 (full), refundPercent(3) = 50 (half).
4. THE DIAMOND OF DEFAULTS: two interfaces BOTH default refundPercent → the implementing class MUST override (the compiler refuses the ambiguity); the resolution walk (the class picks, or delegates as Refundable.super.refundPercent(days)); the ch.1 diamond-of-state contrast (interfaces carry no state, so only the METHOD diamond exists and it is resolved explicitly).
5. THE FUNCTIONAL + SEALED CENSUS: the functional interface census (exactly ONE abstract method — Runnable, Comparator, the club's Permitted; @FunctionalInterface verifies); the sealed walk (Java 17: sealed interface Permitted permits Guide, Trekker — the subtypes enumerated, the surprise subclass refused at compile time); the implements census on the roster (Guide: 2 contracts; the ordinary Trekker: Refundable only). OCA lens: the default-method diamond questions, the functional-interface recognition, the sealed trivia are standing exams.

**Pinned witnesses (pins-jav4.txt PIN B):** 2 interfaces; one extends + many implements; refundPercent(8) = 100 / (3) = 50; the diamond must-override + InterfaceName.super; the functional census (one abstract method, Runnable/Comparator/Permitted); abstract-vs-interface census; sealed permits; MAX_SEATS = 24 (9 chars); the 2014 default-method history; the implements census.

**Quiz key (V-JAV42): [3, 4, 2, 1, 2]**

**Figure plan:** body: (1) THE CONTRACT PLATES — Permitted and Refundable as plates with their method signatures, the Guide class extending Member while implementing both; (2) THE DIAMOND OF DEFAULTS — two interfaces offering the same default, the implementing class at the bottom vertex forced to override (the resolution arrow); (3) THE SEALED GATE — sealed permits Guide, Trekker with a third subclass attempt refused at the gate. SOLUTION figures: the refund ladder (days 8 → 100, days 3 → 50 on the club's cancellation policy); the functional census plate (one abstract method, the annotation checking).

**Illustrations:** Illustration 1 walk the refund policy on both windows; Illustration 2 resolve a default-method diamond on the roster. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav42PlatesSvg()`; part-b: `jav42DiamondSvg()`; part-c: `jav42SealedSvg()`.

---
