# SPEC seat 37 — 'The Craft Census: Queries Written' (part files part-db37-a/b/c.ts, blocks37a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id db-craft-census-queries-written, number 3.7. Sources: cs-db-sks7e-ch3 + cs-db-gate-s9.

**Arc (sections):**
1. Opening — the chapter's gym: seven seats of syntax, one seat of CRAFT. The whole club world on the table (member, loan, fee, screening), and every query family exercised against it — the S9 query-writing muscle built the honest way (write, run, check).
2. THE SINGLE-RELATION SET: members with a classic out → {Ana, Divya} (Sahib ×2 — the join with a genre predicate); cities with more than one member → {Delhi, Pune} (group by + having); the most expensive fine → Ravan at 260 (m2) (max + the join back); films out at more than one copy → {Ravan, Sahib} (2 each) (group by film + count).
3. THE MULTI-RELATION SET: members with two loans → {Cara} (group by mid over loan, count = 2, the join back for the name); halls screening the thriller → {Beta} (the screening table's simple predicate); the fees-per-city ledger → Delhi 260, Nashik 0, Pune 250 (the full join-group roll-up table); the average city fee → 170 (510/3 — the average of the group sums, NOT the 102 average of rows — the trap priced).
4. THE EXAM CRAFT (the S9 register): the query-writing discipline census — (i) read the English, name the tables; (ii) name the shape (single relation? join? group? nest?); (iii) write the skeleton (select-from-where); (iv) fill the predicates; (v) run it mentally row by row (the club is small enough — always verify); the four standing traps named — the bag-vs-set (distinct forgotten), where-vs-having, the avg-of-groups vs avg-of-rows, the correlated-subquery direction.
5. Close — the chapter's whole register on one page (the query table: English → SQL → result, every line engine-checked); the ch.4 E-R doorstep (design now, not query) and the Cybersecurity injection echo; GATE lens: the whole S9 SQL rung served by one seat.

**Pinned witnesses (pins-db3.txt PIN G):** classic members {Ana, Divya}; multi-member cities {Delhi, Pune}; the max fine Ravan 260; multi-copy films {Ravan, Sahib}; two-loan members {Cara}; thriller halls {Beta}; the per-city fee ledger (Delhi 260, Nashik 0, Pune 250); the average city fee 170; the S9 line.

**Quiz key (V-DB37): [4, 3, 0, 1, 2]**

**Figure plan:** body: (1) THE QUERY TABLE — the English → SQL → result register as the chapter's one-page census plate; (2) THE TRAP LADDER — the four standing traps as rungs (bag/distinct, where/having, avg-of-groups, correlation direction) each with its one-line escape. SOLUTION figures: the craft-census pipeline (the 5-step discipline walked on the max-fine query); the verification board (a query's result cross-checked row by row).

**Illustrations:** Illustration 1 run the single-relation set cold; Illustration 2 walk the per-city ledger and its average trap. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `db37QueryTableSvg()`; part-b: `db37TrapLadderSvg()`; part-c: `db37PipelineSvg()`.

---
