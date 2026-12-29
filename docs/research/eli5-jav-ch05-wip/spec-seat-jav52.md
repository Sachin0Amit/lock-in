# SEAT jav52 — chapter 05 — lesson 5.2 "try-with-resources and the IO Census"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-jav-ch05-wip/part-eli5-jav52.ts
PINS: /home/z/my-project/docs/research/eli5-jav-ch05-wip/pins-jav52.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-jav-ch05-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the roster graduates to a file: roster.txt carries 5 lines, one per member; the read-back census: the fee sum 10,400, the honest mean 2,080; the IO door census: the BYTE doors (InputStream / OutputStream — raw 8-bit, binary) versus the CHARACTER doors (Reader / Writer — text, the charset applied)
  - THE CHECKED IO VERDICT: IOException is checked — every file door declares it; FileNotFoundException its subclass (the missing roster.txt caught by its own arm first); the ch.2 Scanner cashed: new Scanner(Path.of("roster.txt")) walking hasNextLine / nextLine / nextInt
  - THE OLD WAY PRICED: try { open } finally { close } — three honest failures: the close can be forgotten (the leak), the close itself throws (the masked exception), two resources need two nested try blocks; the leak walked on the roster read
  - TRY-WITH-RESOURCES: the resource declared in the header, AutoCloseable implemented, the close called AUTOMATICALLY even on exception; THE CLOSE-ORDER LAW: opened A then B then C, closed C then B then A (the reverse of creation); THE SUPPRESSED EXCEPTION: the body throws the primary and the close throws too — the close’s exception rides alongside as suppressed; ex.getSuppressed()[0] carries it
  - THE MODERN SHORT DOORS: Path.of the modern name (the File class the legacy door); Files.readString returns the WHOLE file as one String; Files.writeString writes it back; Files.lines streams it lazily (the ch.6 streams doorstep); Files.exists; the printf census cashed from ch.2

MECHANICAL FACTS: 59 blocks, quiz key [4, 3, 0, 1, 2], 6 exercise answers pinned, 11 terms.
WORD FLOOR: 9189 (aim +2-5%, ~9464).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_jav_check_seat.py 05 52
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-jav-ch05-wip/part-eli5-jav52.ts
