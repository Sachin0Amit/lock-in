# SEAT jav62 — chapter 06 — lesson 6.2 "Streams: Declarative Pipelines"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-jav-ch06-wip/part-eli5-jav62.ts
PINS: /home/z/my-project/docs/research/eli5-jav-ch06-wip/pins-jav62.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-jav-ch06-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the external loop priced: the for-each census of ch.2 was US walking the container; the stream hands the walk to the library; THE PIPELINE CENSUS: source → intermediate operations (filter, map, sorted — LAZY) → terminal operation (collect, forEach, count — the switch that runs everything)
  - THE LAZINESS VERDICT: intermediates do NOTHING until the terminal runs — the pipeline is a recipe, not a computation; the recipe priced on the roster
  - the roster priced the pipeline way: the guides filter — tier-G → 2 of 5 (Asha, Esha), fees 2,400 and 2,400, sum 4,800; the whole-roster terminals — count 5, fee sum 10,400 (the 5.2 file census reborn), honest mean 2,080; the ratings pipeline — mapToInt on {4, 5, 4, 5, 3} → sum 21, average 4.2
  - the collectors: toList (an immutable List), joining (one String with a delimiter), groupingBy (a Map of lists), counting (a Long); THE GROUPING CENSUS: groupingBy city → Pune 2 (Asha, Chetan), Delhi 2 (Divya, Esha), Nashik 1 (Bala); Files.lines cashed from 5.2 (the roster file IS a stream source, lazy and close-managed)
  - the craft close: the lambda cash from 4.2 (a one-abstract-method test per element); the sorted-versus-order verdict (sorted() pays O(n log n) once; a TreeSet pays O(log n) on every insert); parallelStream named with the item 48 caution; the EJ verdicts — item 45 use streams judiciously, item 46 prefer side-effect-free functions

MECHANICAL FACTS: 59 blocks, quiz key [2, 1, 4, 0, 0], 6 exercise answers pinned, 11 terms.
WORD FLOOR: 9474 (aim +2-5%, ~9758).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_jav_check_seat.py 06 62
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-jav-ch06-wip/part-eli5-jav62.ts
