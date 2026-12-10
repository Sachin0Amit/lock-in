# SPEC seat 11 — 'The JVM's Contract' (part files part-jav11-a/b/c.ts, blocks11a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-the-jvm-contract, number 1.1. Sources: cs-jav-cj12e + cs-jav-ap-csa.

**Arc (sections):**
1. Opening — the club and its ledger: the Sahyadri Trek Club (founded 2016, Pune, the club year 2026; members Asha, Bala, Chetan, Divya, Esha; trails Kalsubai 1,646 m, Harishchandragad 1,422 m, Rajgad 1,318 m; 12 trips in the 2026 season, the honest even average 4 per trail). The chapter's question: what must a machine PROMISE so one program runs everywhere? Name the three parties: the compiler, the class file, the JVM.
2. THE COMPILE-RUN WALK: `WelcomeStc.java` → `javac` → `WelcomeStc.class` → `java` → the banner `Sahyadri Trek Club - 5 members, 3 trails` (40 chars). The .class census: the magic number 0xCAFEBABE first 4 bytes (JVM spec §4.1); bytecode = the JVM's instruction set, NOT machine code; the stack-machine honesty (operand stack, javap -c shows getstatic / ldc / invokevirtual for the banner walk); javac is the COMPILER, java is the LAUNCHER (spins ONE JVM instance, loads the main class, calls main).
3. THE CONTRACT ITSELF: the compiler promises only bytecode; the JVM promises to run any valid class file — the verifier checking it BEFORE the first instruction executes (the four passes named honestly, one line each), the class loader's delegation walk. Write-once-run-anywhere priced: compiled ONCE, the same bytes run on 3 machines (Linux x64, Windows x64, Linux ARM) → 3 runs, 1 identical output. Architecture-neutrality: the .class carries no machine code; the JIT translates per machine.
4. THE RUNTIME SERVICES CENSUS (what the JVM does for you): 5 services — class loading + verification, garbage collection, JIT compilation (the 3-tier ladder: interpreter → C1 → C2, hot methods promoted), thread scheduling, security. Each service one paragraph with the OS-book cross-reference named (the OS owns the theory; the JVM exercises it). The bytecode stack walk as a worked illustration (push the constant, call println).
5. Close — the honesty: the JVM is a program, not magic; a promise kept by an engineering ledger. The bets that made this contract possible are the next seat. GATE/AP lens: the platform census (compiler/bytecode/JVM roles) is standing exam ground; the magic-number and services census are pinned.

**Pinned witnesses (pins-jav1.txt PIN A):** the charter census (5 members, 3 trails, 2016, 2026); the banner 40 chars; 1 source → 1 class → 1 output; 3 machines one banner; the 5 services; 0xCAFEBABE 4 bytes; the 3 JIT tiers; getstatic/ldc/invokevirtual; javac compiler vs java launcher; the trail census (1,646 highest / 1,318 lowest / 328 m spread); 12 trips → 4 per trail.

**Quiz key (V-JAV11): [3, 4, 0, 2, 1]**

**Figure plan:** body: (1) THE COMPILE-RUN PIPELINE — WelcomeStc.java → javac → WelcomeStc.class (0xCAFEBABE head shown) → java → the banner, three stations with the promise labels; (2) THE THREE-MACHINES PANEL — one .class plate feeding Linux x64 / Windows x64 / Linux ARM machines, each printing the identical banner line; (3) THE SERVICES BENCH — the JVM as a bench of 5 service windows (loading+verification, GC, JIT with its 3-tier ladder inside, scheduling, security). SOLUTION figures: the bytecode stack walk (the operand stack pushing the banner constant and popping at the call); the verifier's before-first-instruction gate (the .class at the door, the checks, then execution).

**Illustrations:** Illustration 1 walk the banner's bytecode (the getstatic/ldc/invokevirtual stack story); Illustration 2 the three-machine run census. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav11PipeSvg()`; part-b: `jav11MachinesSvg()`; part-c: `jav11BenchSvg()`.

---

