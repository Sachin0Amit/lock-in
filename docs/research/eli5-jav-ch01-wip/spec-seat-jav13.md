# SEAT jav13 — chapter 01 — lesson 1.3 "The First Program and the Toolchain"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-jav-ch01-wip/part-eli5-jav13.ts
PINS: /home/z/my-project/docs/research/eli5-jav-ch01-wip/pins-jav13.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-jav-ch01-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the smallest honest Java program: 1 class, 1 method, 1 statement — the 40-char banner on the screen
  - the main signature priced keyword by keyword: public (the JVM calls from outside), static (no object first), void (nothing returns), main (the agreed name), String[] args (the command line: args[0] is "kalsubai", args.length 1)
  - the file-name law: the public class WelcomeStc lives in WelcomeStc.java — the names match exactly, case included
  - the toolchain census: 6 tools (javac, java, javadoc, jar, jshell, jdb) + the two-command walk and the Java 11+ single-file launch that compiles in memory
  - the honest diagnostics: the case law (java welcomestc → NoClassDefFoundError, the classpath miss), the semicolon law (1 deletion → exactly 1 error, pointing at the NEXT line), the brace discipline
  - jshell the REPL (Java 9+): 2 + 2 → 4, no class shell needed, /exit closes the session

MECHANICAL FACTS: 65 blocks, quiz key [4, 2, 0, 3, 2], 7 exercise answers pinned, 12 terms.
WORD FLOOR: 8969 (aim +2-5%, ~9238).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_jav_check_seat.py 01 13
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-jav-ch01-wip/part-eli5-jav13.ts
