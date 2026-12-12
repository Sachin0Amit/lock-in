# SPEC seat 13 — 'The First Program and the Toolchain' (part files part-jav13-a/b/c.ts, blocks13a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-first-program-toolchain, number 1.3. Sources: cs-jav-cj12e + cs-jav-ap-csa.

**Arc (sections):**
1. Opening — the charter banner on the screen: what the club's first program costs in Java, line by line. The program (algorithm block): `public class WelcomeStc { public static void main(String[] args) { System.out.println("Sahyadri Trek Club - 5 members, 3 trails"); } }` — the smallest honest Java program: 1 class, 1 method (main), 1 statement.
2. THE MAIN SIGNATURE, KEYWORD BY KEYWORD: `public static void main(String[] args)` — public (the JVM calls from OUTSIDE the class), static (no object needed first — the class loads, main runs), void (nothing returns to the JVM), main (the agreed name the launcher looks for), String[] args (the command line's reach: `java WelcomeStc kalsubai` → args[0] is "kalsubai", args.length 1). The file-name law: the public class WelcomeStc lives in WelcomeStc.java — the names match exactly, case included (`welcomestc.java` is a DIFFERENT file; a public class inside it refuses).
3. THE TWO-COMMAND WALK + THE TOOLCHAIN CENSUS: `javac WelcomeStc.java` → 1 .class file; `java WelcomeStc` → the banner. The single-file launch (Java 11+): `java WelcomeStc.java` compiles in memory and runs — no .class left in the directory. The 6-tool census: javac (compiler), java (launcher), javadoc (doc generator), jar (packager), jshell (the REPL — Java 9+; 2 + 2 → 4, /exit closes; no class shell needed), jdb (debugger).
4. WHEN IT BREAKS (the honest diagnostics walk): the case law (`java welcomestc` → NoClassDefFoundError, the classpath miss priced); the missing-semicolon law (deleting 1 semicolon yields exactly 1 compile-time error, and the diagnostic points at the NEXT line — `error: ';' expected` walked honestly); the brace-balance discipline; the class-name/file-name mismatch refusal. One worked illustration per failure, the diagnostic read like a sentence.
5. THE CLUB PROGRAM CENSUS + Close: 1 class, 1 method, 1 statement, 40 chars of banner — and behind it the whole platform of seat 1.1 (javac's promise, the JVM's services) and the bets of seat 1.2 (no headers, no memory bookkeeping, the String + the one sanctioned overload). Forward: ch.2 gives the club its data — types, operators, control flow, arrays. AP/OCA lens: this program and its failure modes are the FIRST questions of every Java exam (predict-the-output begins here; find-the-bug at the signature and the file-name law).

**Pinned witnesses (pins-jav1.txt PIN C):** the main signature's 4 priced keywords + String[] args; the banner 40 chars, 1 statement, 1 line of output; the 6 tools; the two-command walk; the Java 11+ single-file launch; the case law (welcomestc ≠ WelcomeStc); NoClassDefFoundError; the semicolon law (1 deletion → 1 error, pointing at the NEXT line, `error: ';' expected`); jshell 2 + 2 → 4; args[0] = "kalsubai", args.length 1; 1 class, 1 method, 1 statement.

**Quiz key (V-JAV13): [4, 2, 0, 3, 2]**

**Figure plan:** body: (1) THE SIGNATURE DISSECTION — the main signature blown up word by word with each keyword's price label (public/static/void/main/String[] args); (2) THE TOOLCHAIN BENCH — six workstations (javac, java, javadoc, jar, jshell, jdb) each with its one-line job and the two-command walk marked; (3) THE FAILURE PANEL — the two classic breaks side by side (the NoClassDefFoundError case miss; the semicolon pointing at the NEXT line). SOLUTION figures: the single-file launch vs the two-command walk (the .class plate appearing in one, in-memory only in the other); the jshell session walk (the prompt, 2 + 2, the result 4, /exit).

**Illustrations:** Illustration 1 run the banner's two-command walk reading every artifact; Illustration 2 break the program twice and read the diagnostics like sentences. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav13SignatureSvg()`; part-b: `jav13ToolchainSvg()`; part-c: `jav13FailureSvg()`.

---

