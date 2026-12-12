# SPEC seat 52 — 'try-with-resources and the IO Census' (part files part-jav52-a/b/c.ts, blocks52a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-try-with-resources-io-census, number 5.2. Sources: cs-jav-cj12e + cs-jav-ej3e.

**Arc (sections):**
1. Opening — the roster graduates to a file: roster.txt carries 5 lines, one per member (Asha 34 Pune G 2400 / Bala 28 Nashik T 1800 / Chetan 41 Pune M 2000 / Divya 25 Delhi T 1800 / Esha 31 Delhi G 2400). The read-back census: the fee sum 10,400, the honest mean 2,080. The IO door census: the BYTE doors (InputStream / OutputStream — raw 8-bit, binary) versus the CHARACTER doors (Reader / Writer — text, the charset applied); two families, four abstract roots.
2. THE CHECKED IO VERDICT: IOException is checked — every file door declares it; FileNotFoundException is its subclass (the missing roster.txt caught by its own arm first). The ch.2 Scanner cashed: new Scanner(Path.of("roster.txt")) walking hasNextLine / nextLine / nextInt.
3. THE OLD WAY PRICED: try { open } finally { close } — three honest failures: the close can be forgotten (the leak), the close itself throws (the masked exception), two resources need two nested try blocks. The leak walked on the roster read.
4. TRY-WITH-RESOURCES: try (var in = new Scanner(Path.of("roster.txt"))) { ... } — the resource declared in the header, AutoCloseable implemented, the close called AUTOMATICALLY even on exception; THE CLOSE-ORDER LAW: resources opened A then B then C are closed C then B then A (the reverse of creation); THE SUPPRESSED EXCEPTION: the body throws the primary (IOException on the read) and the close throws too — the close's exception rides alongside as suppressed; ex.getSuppressed()[0] carries it (not lost, not the primary).
5. THE MODERN SHORT DOORS: Path.of("data/roster.txt") the modern name (the File class the legacy door); Files.readString returns the WHOLE file as one String; Files.writeString writes it back; Files.lines streams it lazily (the ch.6 streams doorstep); Files.exists. The printf census cashed from ch.2 (the format specifiers inside code lines). OCA lens: the close-order questions, the suppressed-exception trivia, the byte-vs-character door recognition are standing exams.

**Pinned witnesses (pins-jav5.txt PIN B):** the roster file 5 lines; the fee sum 10,400 / mean 2,080; the byte/character door census (4 roots); IOException checked + FileNotFoundException subclass; the old way's three failures; AutoCloseable; the reverse close order A→B→C→C→B→A... opened A, B, C — closed C, B, A; getSuppressed()[0]; readString / writeString / lines; Path.of.

**Quiz key (V-JAV52): [4, 3, 0, 1, 2]**

**Figure plan:** body: (1) THE ROSTER FILE PLATE — the 5 lines with the fields, the reader door, the fee census 10,400 / 2,080; (2) THE CLOSE-ORDER STACK — three resources opened A → B → C (stacked), the close arrows leaving C → B → A with the law strip; (3) THE DOOR CENSUS — the byte doors (InputStream/OutputStream) and the character doors (Reader/Writer) as two door families, the text vs binary choice. SOLUTION figures: the suppressed-exception timeline (the primary thrown, the close's exception riding alongside, getSuppressed()[0]); the old-way leak ledger (the forgotten close, the masked exception, the nested finally).

**Illustrations:** Illustration 1 read the roster file back and verify the fee census; Illustration 2 walk a two-resource close order and name the suppressed exception. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav52FileSvg()`; part-b: `jav52CloseSvg()`; part-c: `jav52DoorsSvg()`.

---
