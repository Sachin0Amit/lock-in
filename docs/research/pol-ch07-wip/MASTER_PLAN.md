# POL CH.7 MASTER PLAN — "The Indian State at Work" (EXAM-GAP LANE RUN 62, 2026-12-31)

The ALL-SUBJECTS rotation slot 6 (humanities), the political-science standingBook's
seventh chapter WHOLE — the STATE-time re-derivation picked ch.7 (the GS2 machinery
chapter) from the four planned chapters (7-10), folding the chapter's 11 plannedLessons
census items into FIVE born-ELI5 lessons, one complete chapter, nothing left in flight.

## The re-derivation (planned census -> 5 lessons)

| planned item (book.ts) | lands in |
|---|---|
| Theories of the State (liberal, neo-liberal, Marxist, pluralist, post-colonial, feminist) | 7.1 |
| The Federal Structure's Challenges / Federalism, State Governments and Local Bodies | 7.2 |
| The Union Executive: President, Prime Minister and Council of Ministers | 7.3 |
| Parliament: Lok Sabha, Rajya Sabha and Committees / Legislatures and the Judiciary (legislature half) / The Organs at Work | 7.3 |
| The Judiciary and Judicial Review / The Organs at Work (judiciary half) | 7.4 |
| The Bodies' Census / Constitutional and Statutory Bodies: CAG to UPSC / The Election Commission and Electoral Reforms | 7.5 |

## The five lessons

| # | id | title | seat | quiz key |
|---|---|---|---|---|
| 7.1 | pol-theories-of-the-state | The State and Its Theories | A | [1,0,4,1,2] |
| 7.2 | pol-federal-structure-challenges | The Federal Structure and Its Challenges | B | [2,4,3,0,4] |
| 7.3 | pol-union-executive-parliament | The Union Executive and the Parliament | C | [4,3,2,1,1] |
| 7.4 | pol-judiciary-judicial-review | The Judiciary and Judicial Review | D | [3,3,1,4,0] |
| 7.5 | pol-bodies-census-rpa | The Bodies' Census and the RPA | E | [0,4,2,2,3] |

Keys seated FREE against the live census (1,203 lessons / 851 distinct keys, dumped
2026-12-30T23:24Z via scripts/dump_quiz_census.ts), disjoint from the 24 banked pol
keys, pairwise distinct across the whole book (29 keys after this chapter).

Prereq chain: pol-amendments-census (ch.6.4) -> 7.1 -> 7.2 -> 7.3 -> 7.4 -> 7.5.
Sources key: source:pol-ch7-ground (+ the reused source:laxmikanth-scan,
source:ncert-caw).

## Ground verified from official/web sources BEFORE the pin register

- CEC and Other ECs Act 2023: gazette 28 December 2023; selection committee = PM
  (chair) + LoP Lok Sabha + one PM-nominated Union Cabinet Minister; search committee
  under the Cabinet Secretary suggests five names; term 6 years or 65, no
  re-appointment; salary = Cabinet Secretary (the 1991 Act had it = SC judge);
  CEC removal like an SC judge, ECs on the CEC's recommendation. Anoop Baranwal
  (1 March 2023) interim committee was PM + CJI + LoP. (prsindia.org billtrack,
  sansad.in bill text, indiacode.)
- 16th Finance Commission: set up 31 December 2023, Chair Dr. Arvind Panagariya,
  award period 2026-31, report tabled 1 February 2026, state share 41% (same as the
  15th FC). (fincomindia.nic.in report Vol 1; prsindia.org summary.)
- 2022 presidential election (ECI result sheet): 4,803 electors = 771 MPs +
  4,032 MLAs; Murmu 676,803; Sinha 380,177; total valid 1,056,980; margin 296,626;
  MP vote value 700 that year. (hindi.eci.gov.in result declaration.)

## The gates after assembly (the run-61 close chain)

assemble_pol7.py -> ch-07.ts + book.ts swap -> scripts/verify-pol-ch07.ts
(engines re-run + shipped==parts + the Z census) -> scoped tsc + lint 0 new ->
lib:pack +N EXACTLY + lib:check -> routes 200 PROD -> audit-svg-overlaps 0 ->
e2e-pol7.sh battery (3 viewports x 5 lessons) -> verify_topic_coverage +
verify_toc_as_lessons green -> ledgers + pointer -> WORK_INVENTORY -> commit -> push.
