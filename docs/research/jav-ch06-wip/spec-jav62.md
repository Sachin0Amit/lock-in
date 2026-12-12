# SPEC seat 62 — 'Streams: Declarative Pipelines' (part files part-jav62-a/b/c.ts, blocks62a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-streams-declarative-pipelines, number 6.2. Sources: cs-jav-cj12e + cs-jav-ej3e.

**Arc (sections):**
1. Opening — the external loop priced: the for-each census of ch.2 was US walking the container; the stream hands the walk to the library. THE PIPELINE CENSUS: source → intermediate operations (filter, map, sorted — LAZY) → terminal operation (collect, forEach, count — the switch that runs everything).
2. THE LAZINESS VERDICT: intermediate operations do NOTHING until the terminal runs — the pipeline is a recipe, not a computation; the recipe priced on the roster (nothing moves until the terminal fires).
3. THE ROSTER PRICED THE PIPELINE WAY: the guides filter — tier-G → 2 of 5 (Asha, Esha), their fees 2,400 and 2,400, sum 4,800; the whole-roster terminals — count 5, the fee sum 10,400 (the 5.2 file census reborn), the honest mean 2,080; the ratings pipeline — mapToInt on {4, 5, 4, 5, 3} → sum 21, average 4.2 (the 5.1 census reborn).
4. THE COLLECTORS: toList (an immutable List), joining (one String with a delimiter), groupingBy (a Map of lists), counting (a Long); THE GROUPING CENSUS: groupingBy city → Pune 2 (Asha, Chetan), Delhi 2 (Divya, Esha), Nashik 1 (Bala) — the map built by one collector; Files.lines cashed from 5.2 (the roster file IS a stream source, lazy and close-managed).
5. THE CRAFT CLOSE: the lambda cash from 4.2 (the functional interface is exactly what filter consumes — a one-abstract-method test per element); the sorted-vs-order verdict (sorted() pays O(n log n) once; a TreeSet pays O(log n) on every insert); the parallelStream named with the item 48 caution; the EJ verdicts — item 45 use streams judiciously (the loop stays honest for simple walks), item 46 prefer side-effect-free functions in pipelines (no mutation in the lambdas). OCA lens: the pipeline predict-the-output (what runs, in what order, how many times), the laziness questions, the collector recognition are standing exams.

**Pinned witnesses (pins-jav6.txt PIN B):** the pipeline census; the laziness verdict; the guides 2 of 5 / fees 4,800; count 5 / sum 10,400 / mean 2,080; the ratings 21 / 4.2; Files.lines; the collect census (toList/joining/groupingBy/counting); EJ items 45/46; the sorted-vs-order verdict; parallelStream + item 48; the 4.2 lambda cash.

**Quiz key (V-JAV62): [2, 1, 4, 0, 0]**

**Figure plan:** body: (1) THE PIPELINE BOARD — source → the lazy intermediates stacked → the terminal switch, the roster flowing through filter-tier-G → 2 survivors; (2) THE GROUPING MAP — the roster falling into Pune 2 / Delhi 2 / Nashik 1 buckets by one collector; (3) THE TWO ERAS — the external loop (the code walking the container) versus the internal iteration (the library walking, the recipe declaring). SOLUTION figures: the laziness timeline (the intermediates doing nothing until the terminal fires); the fee-ladder pipeline (the whole roster → the sum 10,400 and mean 2,080 terminals).

**Illustrations:** Illustration 1 price the guides filter and predict the terminal outputs cold; Illustration 2 route a roster file through a pipeline with a grouping terminal. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav62BoardSvg()`; part-b: `jav62GroupingSvg()`; part-c: `jav62ErasSvg()`.

---
