# SPEC seat 34 — 'Aggregation, Grouping and Subqueries' (part files part-db34-a/b/c.ts, blocks34a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id db-aggregation-grouping-subqueries, number 3.4. Sources: cs-db-sks7e-ch3 + cs-db-gate-s9.

**Arc (sections):**
1. Opening — the aggregate five met at seat 3.3's close; now the GROUPING ENGINE: groups form, aggregates compute per group, and the subquery nests a whole select inside a predicate — SQL's most exam-loaded ground.
2. GROUP BY: `select city, count(*) from member group by city` → Pune 2, Delhi 2, Nashik 1; the group-then-count discipline (NOT count-then-group); `select city, sum(amount) from member join fee on member.mid = fee.mid group by city` → Pune 250 (120 + 40 + 90), Delhi 260, Nashik 0 — the join-then-group pipe with Esha's drop-out priced again.
3. HAVING: `having count(*) >= 2` → Pune 2, Delhi 2 (Nashik's 1 refused); the where-vs-having census (where filters ROWS before grouping; having filters GROUPS after — a standing S9 trap).
4. THE NESTED SUBQUERY: membership — `where due = '2026-03-02'` → {Sahib, Vastra}; `not in`: members with no fee row → Esha (the algebra's difference written as a nest); the correlated pair `exists` / `not exists`: borrowers → {Ana, Bala, Cara, Divya} (4), non-borrowers → {Esha}; `count(distinct mid)` over loan = 4 (Cara doubled collapses); the scalar subquery — `where amount > (select avg(amount) from fee)` → {Ravan, Sahib} (260 and 120 both > 102).
5. SOME/ALL + the craft close: `> all` the maximal comparison (empty when tested on the max itself), `> some` the non-minimal set (4 of the 5 amounts); the subquery-in-from (`as` the derived table) named; the GATE lens — nested subqueries are NAMED in the S9 line (the ledger quote); the equivalence echo: every nest is ch.2's algebra wearing a suit.

**Pinned witnesses (pins-db3.txt PIN D):** group by city → Pune 2, Delhi 2, Nashik 1; the join-group → Pune 250, Delhi 260, Nashik 0; having → Pune 2, Delhi 2; the due-03-02 set {Sahib, Vastra}; not in → Esha; exists → the 4 borrowers; not exists → Esha; count distinct over loan = 4; the avg-subquery → {Ravan, Sahib}; the some/all discipline.

**Quiz key (V-DB34): [3, 4, 1, 2, 0]**

**Figure plan:** body: (1) THE GROUPING ENGINE — the 5 member rows funnelled into 3 city groups with the per-group counters; (2) THE SUBQUERY NEST — the inner select feeding the outer predicate drawn as the nest (the avg-102 threshold with Ravan 260 and Sahib 120 above it, the three below). SOLUTION figures: the having gate (Nashik's group refused); the exists corridor (member rows with lit corridors to loan, Esha's dark).

**Illustrations:** Illustration 1 walk the group-by on member; Illustration 2 nest the avg subquery and price its survivors. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `db34GroupingEngineSvg()`; part-b: `db34SubqueryNestSvg()`; part-c: `db34HavingGateSvg()`.

---
