# SEAT jav11 — chapter 01 — lesson 1.1 "The JVM’s Contract"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-jav-ch01-wip/part-eli5-jav11.ts
PINS: /home/z/my-project/docs/research/eli5-jav-ch01-wip/pins-jav11.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-jav-ch01-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the charter census: the Sahyadri Trek Club — 5 members, 3 trails (Kalsubai 1,646 m, Harishchandragad 1,422 m, Rajgad 1,318 m), founded 2016, the club year 2026, 12 trips with the honest even mean 4 per trail
  - the compile-run walk: WelcomeStc.java → javac → WelcomeStc.class → java → the 40-char banner — 1 source, 1 class file, 1 output line
  - the class-file census: the magic number 0xCAFEBABE over the first 4 bytes (JVM spec §4.1), bytecode as the JVM’s instruction set — not machine code, the stack-machine honesty (getstatic / ldc / invokevirtual)
  - javac the COMPILER and java the LAUNCHER (spins one JVM instance, loads the main class, calls main); write-once-run-anywhere priced: compiled once, the same bytes run on 3 machines with 1 identical output
  - the runtime-services census: 5 services (class loading + verification, garbage collection, JIT compilation with the 3-tier ladder interpreter → C1 → C2, thread scheduling, security) — each cross-referenced to the OS book that owns its theory
  - the contract’s two sides: the compiler promises only bytecode; the JVM promises to run any valid class file, the verifier checking it BEFORE the first instruction executes

MECHANICAL FACTS: 58 blocks, quiz key [3, 4, 0, 2, 1], 6 exercise answers pinned, 10 terms.
WORD FLOOR: 8580 (aim +2-5%, ~8837).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_jav_check_seat.py 01 11
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-jav-ch01-wip/part-eli5-jav11.ts
