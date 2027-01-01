# SEAT C — lesson 7.3 'The Optimizer's Transformation Rules' (id `db-optimizer-transform-rules`)

Read `COMMON_SPEC.md` + `GROUND.md` first. Your lesson = section 7.3 of the
DBMS book (the file will be ch-07.ts of
src/data/library/books/computer-science/database-management-systems/).

- number: '7.3', title: 'The Optimizer's Transformation Rules', id:
  'db-optimizer-transform-rules' (note: apostrophe in the TITLE is fine in TS
  as long as the string quotes are right — use the Unicode ' as ch.6 does)
- prerequisites: ['db-join-algorithms-compared', 'db-operator-cost-census']
- concepts (pin): 'query plan', 'equivalence rules', 'selection pushdown',
  'projection pushdown', 'cost-based optimization', 'selectivity estimate'
- YOUR quiz key: **[0, 3, 2, 4, 0]** — arrange options so the correct answers
  sit at these indices.

## Outline (every number pinned by pin_check_db7.py 107/107 — recompute in v-db7C.ts)

1. Opening: 7.1 priced operators, 7.2 priced the join. Who assembles the
   operators into the cheapest plan? Not the human — the optimizer. The
   spine query: "the name of every member whose season fees exceed 200" =
   π_mname(σ_amount>200(fee ⋈ member)).
2. The plan space: for 3 relations there are 6 left-deep orders and 12 join
   trees (3! × Catalan(2)); plans multiply fast — the optimizer cannot
   brute-force real queries; it searches smartly.
3. The equivalence rules (the census, each with a one-line proof-shaped
   statement and a tiny archive instance):
   (i) conjunction cascade σ_c1∧c2(E) = σ_c1(σ_c2(E)); (ii) selection
   commutes; (iii) selection pushdown σ_c(E1 ⋈ E2) = σ_c(E1) ⋈ E2 when c
   cites only E1's attributes; (iv) the split pushdown (c1 on E1, c2 on E2);
   (v) projection pushdown π_L(E1 ⋈ E2) = π_L(π_(L∪keys)(E1) ⋈
   π_(L∪keys)(E2)); (vi) join commutativity + associativity.
4. The four priced plans (the lesson's heart — the spine query):
   - P0 join-first, materialized: 87 (pool block loop) + the 158-I/O tax
     (10,000 rows = 79 pages written + read) = 245 I/Os; pipelined: 87.
   - P1 pushdown, pipelined: the selection rides the fee scan (79 reads),
     2,220 rows stream into the join: tuple-wise 79 + 2,220 × 4 = 8,959 —
     4.47x cheaper than the 40,079 unpushed tuple-wise plan.
   - P2 pushdown via the amount tree: 9 index reads + 2,220 scattered
     fetches = 2,229 — the optimizer PRICES it and REJECTS it (the ch.6
     trap, now inside the optimizer: the scan 79 wins).
   - P3 projection pushdown (24-B rows, 169/page, 60 pages): materialized
     87 + 120 = 207 — the tax cut 158 → 120.
5. The Pune variant: σ_mcity='Pune' selects 120 of 400 (0.3); the mcity
   tree (203 entries/leaf, 2 leaves, Pune = 1 leaf) costs 2 + 1 + 120 = 123
   reads — the optimizer keeps the 4-page member scan. Pushdown cuts ROWS
   always; it cuts PAGES when an access path lets it skip pages.
6. Cost-based optimization: enumerate (pruned) → price (the 7.1/7.2 cost
   formulas) → pick the min. The join-order question: fee⋈member vs
   member⋈fee priced 87 vs 83. Historical callout: Selinger et al., System
   R, 1979 — the access-path selection paper; bottom-up dynamic programming
   over join orders named.
7. The statistics: the uniform histogram (27 amount bars × 370) as the
   histogram idea; the selection estimate 2,220/10,000 = 0.222; the join
   estimate n1×n2/max(V1,V2) = 10,000×400/400 = 10,000 — exact here because
   the census is uniform; real data is skewed (the ch.6 champion-renter
   echo) and histograms help.
8. The honest close: the optimizer is a SEARCH problem over priced plans;
   the exam's three questions — the plan cost, the equivalence step, the
   join-order count — all answered by the census.

## Figure plan (>= 4 body figures, exactly 3 solution figures)

Body: (1) the pushdown before/after plan tree; (2) the 6 left-deep orders
sketch (the plan space); (3) the four-plan price ladder (245 / 207 / 8,959 /
2,229 with the winner marked); (4) the histogram bar sketch (27 bars × 370,
> 200 shaded). Solutions: a plan-tree sketch, a pushdown sketch, a
selectivity sketch.
