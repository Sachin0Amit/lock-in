# SPEC seat 31 — 'The Basic Structure Walked' (part files part-db31-a/b/c.ts, blocks31a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id db-basic-structure-walked, number 3.1. Sources: cs-db-sks7e-ch3 + cs-db-gate-s9.

**Arc (sections):**
1. Opening — SQL as the algebra's industrial voice: the history echo (IBM System R, Sequel → SQL, ANSI/ISO SQL-86 → SQL-92 → SQL:2016 census), the language parts census (DDL, DML, integrity, view definition, transaction control, embedded SQL, authorization); ch.2 proved σ, π, ∪, −, ×, ⋈ — this chapter writes them and the engine runs them on the film club.
2. THE SINGLE-RELATION WALK: `select name from member` → 5 rows; the BAG honesty (SQL keeps duplicates: `select city from member` → 5 rows, Pune 2 / Delhi 2 / Nashik 1 — the π-without-dedup against ch.2's set law); `distinct` → 3 (Pune, Delhi, Nashik); the `where` walk (`=`, `<`, `and`/`or`/`not`): `where city = 'Pune'` → 2 (Ana, Cara).
3. THE JOIN AND THE RENAME: `select name, film from member, loan where member.mid = loan.mid` → the 5-row join (Ana-Sahib, Bala-Ravan, Cara-Vastra, Cara-Ravan, Divya-Sahib — ch.2's ⋈ now typed); the `as` rename (`member as m, loan as l`), the attribute-rename `as` in select; SQL-92's `join ... on` / `natural join` forms named.
4. THE PREDICATE EXTENSIONS: `like` with `%` and `_` (`name like 'A%'` → Ana; `film like '%an'` → Ravan twice); `order by` (city, name → the sorted walk); the SET OPERATIONS `union` (dedup honest: the Pune cities ∪ the Delhi cities → 2 distinct), `intersect` (classic films due 03-02 → {Sahib}), `except` named; `union all` the bag form named.
5. THE NULL HONESTY (the three-valued preview): a null city is neither `= 'Pune'` nor `<> 'Pune'` (unknown → the row drops from both); ch.2's calculus meets three-valued logic; the `is null` test named. Close — the DDL seat next (the tables have been queried before being declared: seat 3.2 declares them). GATE lens: the select-from-where writing + the like-pattern identification are standing S9 sets.

**Pinned witnesses (pins-db3.txt PIN A):** the 5-row name walk; the bag census (Pune 2, Delhi 2, Nashik 1 over 5); distinct → 3; where-Pune → {Ana, Cara}; the 5-row join with its pairs; like 'A%' → 1; like '%an' → 2; the union → {Delhi, Pune}; the intersect → {Sahib}; the null three-valued verdict.

**Quiz key (V-DB31): [3, 2, 0, 4, 1]**

**Figure plan:** body: (1) THE QUERY PIPE — select-from-where as the three-station pipe (from → where → select) walked on member; (2) THE JOIN BOARD — member × loan paired on mid with the 5 matched rows and Esha's dropped side. SOLUTION figures: the bag-vs-distinct panel (5 rows collapsing to 3); the three-valued ladder (true / false / unknown with the null row dropping from both sides).

**Illustrations:** Illustration 1 walk the single-relation queries; Illustration 2 walk the join with the rename. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `db31QueryPipeSvg()`; part-b: `db31JoinBoardSvg()`; part-c: `db31NullLadderSvg()`.

---
