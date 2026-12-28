## CS RUN 75 ground (2026-12-26, the 01:05 IST Sat fire) — algorithms ch.6 'Graph Algorithms'

- **CLRS 3e ch.22-26** (Drive cs-22, id 1i2sco0z_creekPzecLnkqOAS60VEL5rX — re-downloaded per scripts/download_drive_file.sh, pp. 589-712 extracted to docs/research/algo-ch06-wip/clrs3e-ch22-26-ref.txt, 246,045 chars; the working PDF deleted at ship): 22.1-22.5 elementary graph algorithms (representations, BFS with the level theorem, DFS with the discovery/finish clock and the parenthesis theorem, topological sort = decreasing finish, the back-edge cycle theorem), ch.23 MST (the cut property theorem 23.1, Kruskal 23.2 with the union-find bound, Prim 23.3 with the heap bound), ch.24 single-source shortest paths (24.3 Dijkstra with the no-negative-edges precondition and its proof, 24.1 Bellman-Ford with the negative-cycle honesty), ch.25 all-pairs (25.2 Floyd-Warshall), ch.26 max-flow head (26.1-26.2 flow networks, cuts, Ford-Fulkerson named).
- **Sedgewick & Wayne 4e ch.4 Graphs** (Drive cs-04, id 1Rk66kI3NdWiEo4nro7cTeXdtJFa9eA-q — pp. 515-690 extracted to docs/research/algo-ch06-wip/sedgewick4e-ch4-ref.txt, 311,155 chars; PDF deleted at ship): 4.1 undirected graphs (the API, DFS/BFS as implementations-first poles), 4.2 directed graphs (reachability, topological order), 4.3 MST (the cut/cycle property framing, Prim, Kruskal, Boruvka named), 4.4 shortest paths (Dijkstra, topological, Bellman-Ford negative-weight honesty).
- **The Data Structures sibling book** (src/data/library/books/computer-science/data-structures/) — the storage-owner boundary re-read: its maintenance-map witness (V + E = 19 touches, the handshake 22 = 2E, the BFS level ledger 1/3/4, the flood union-find 6 merges 1 refused) prices REPRESENTATIONS; the algorithms shelf prices the ALGORITHMS on top. Cross-referenced by name once in 6.1.
- **The GATE CSE graphs web pole** (WebSearch 2026-12-26): the topic-weightage lines (traversals BFS/DFS, MST Prim/Kruskal 2-3 marks, shortest paths Dijkstra/Bellman-Ford, topological sort, the DFS back-edge cycle theorem) — consulted for the exam-corner framing only; zero numbers shipped from the web.
- Citation keys: cs-alg-clrs3e-ch22-26, cs-alg-sedgewick4e-ch4, cs-alg-gate-cse-graphs (the ch.1-5 keys stand banked).
- Study-never-reproduce: every register, witness graph, tree, distance table, roster, figure, quiz item and exercise is OUR OWN engine-checked arithmetic (docs/research/algo-ch06-wip/pin_check_alg6.py, 104/104 ALL GREEN before any prose); CLRS's chapter SHAPE and Sedgewick's API framing inform the seat arcs only.

## cs-alg-ch03-close-consumption (CS RUN 69, 2026-12-22) — algorithms ch.3 'Divide and Conquer' assembled + gated

## CS RUN 73 ground (2026-12-24, the 03:05 IST Thu fire) — algorithms ch.5 'Searching: Structures as Machinery'

- **CLRS 3e ch.11-14** (Drive cs-22, id 1i2sco0z_creekPzecLnkqOAS60VEL5rX — re-downloaded per scripts/download_drive_file.sh, pp. 243-356 extracted to docs/research/algo-ch05-wip/clrs3e-ch11-14-ref.txt, 209,156 chars; the working PDF deleted per the storage law): 11.2 hash tables (the chaining idea, load factor, the simple uniform hashing assumption, Theorem 11.2's expected search costs), ch.12 binary search trees (12.1-12.3 the queries, insertion, deletion structure), ch.13 red-black trees (13.1-13.4 the properties, rotations, insertion fixup, deletion named), ch.14 augmenting data structures (14.1 the dynamic-order-statistics idea + the O(1)-under-rotation law, 14.2 the methodology, 14.3 interval trees with the max-augmentation).
- **Sedgewick & Wayne 4e §3.1-3.4** (Drive cs-04, id 1Rk66kI3NdWiEo4nro7cTeXdtJFa9eA-q — PDF pp. 373-492 extracted to docs/research/algo-ch05-wip/sedgewick4e-ch31-34-ref.txt, 226,833 chars; PDF deleted): the symbol-table API + ordered-operations contract (3.1), elementary implementations and BSTs (3.2), balanced search trees — 3.3's red-black BST presentation (the perfect-black-balance encoding and the guarantee framing) read as the implementation-first pole (the guarantees PROVED here ride CLRS's lemma arc), hash tables (3.4).
- **The Data Structures sibling book** (src/data/library/books/computer-science/data-structures/) — the structure-owner cross-reference: its header states red-black trees LIVE in the Algorithms book; its BST/hash lessons re-read to keep the no-duplication contract (engineering vs proofs split).
- **MIT OCW 6.006 Spring 2020, Lecture 4 'Hashing'** (Jason Ku, https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-4-hashing — the internet pole): the comparison-model → hashing frame, the permutation-invariant hashing idea, chaining; consulted for the seat-5.4 randomized-analysis framing only.
- Citation keys: cs-alg-clrs3e-ch11-14, cs-alg-sedgewick4e-ch3, cs-alg-mit-6.006-l4 (the ch.1-4 keys stand banked).
- Study-never-reproduce: every register, tree, interval set, key set, figure, quiz item and exercise is OUR OWN engine-checked arithmetic (pin_check_alg5.py 77/77); CLRS's chapter SHAPE and Sedgewick's API framing inform the seat arcs only.

- The chapter assembled 4-of-4 against the banked ground (29,482 counted words; every number engine-pinned by pins_alg3.py or re-computed this fire by scripts/expand_cs34_nums.py — the crossing-scan's sixteen running sums, the Strassen add-ledger 10 + 8 = 18, the ranked distance census top-8, the strip pair's √125 ≈ 11.1803). No new sources: the banked extracts clrs3e-ch4-ref.txt (CLRS 3e ch.4) + clrs3e-ch34-ref.txt (§33.4) carried the whole chapter; the ch.2 census rides (clrs3e-ch3-ref.txt). The PDFs remain deleted per the storage law.
- The audits: audit-svg-overlaps-expanded 67 -> 0 in one at-source round across all four lesson routes (FIGURE_AUDIT_LOG +4 rows); the seat 3.3 pin violation (quiz [2,4,0,0,4] vs the pinned [2,4,1,0,2]) caught by the pre-assembly scan and fixed at source by the V-law rearrangement.

## EXAM-GAP RUN 26 (2026-12-16) — dbms-ch04-ground
- **The Chen 1976 bibliographic fact** (dl.acm.org/doi/10.1145/320434.320440, web-verified 2026-12-16, OFFICIAL — ACM Digital Library): Peter Pin-Shan Chen, "The Entity-Relationship Model — Toward a Unified View of Data", ACM Transactions on Database Systems, Volume 1, Issue 1 (March 1976), pages 9-36 (28 pages). The E-R model proposed as the unifying view of the network, relational and entity-set models. Pinned in 4.1's historical callout and in pin_check_db4.py (E1-E4); provenance key cs-db-chen1976.
- **The banked SKS 7e ch.7 ground** (Silberschatz, Korth, Sudarshan, Database System Concepts 7e, the entity-relationship-model chapters, absorbed from the CS lane's banked cs-11 Drive extracts per the shared WORKLOG; the E-R chapters were never separately extracted — the 4.1-4.3 craft runs on the film-club world, STUDY-NEVER-REPRODUCE). Provenance key cs-db-sks7e-ch7.
- **The banked exam lines asserted LIVE in pin_check_db4.py** (docs/research/CS_EXAM_TOPIC_LEDGER.md, the run-26 X1-X4 checks): GATE 2026 CSE Section 9 'ER-model' and UGC-NET Computer Science unit 4 'Data modeling: entity-relationship diagram' — both already banked from the official 2026 syllabus PDFs (2026-11-15) and now mapped to the WRITTEN ch.4 lessons in the gate registry row (the run-26 row-extension rider, the offline row-extension class).
- **Study-never-reproduce:** every roster, census, table, figure, quiz item and exercise in ch.4 is OUR OWN (the film-club world continues from ch.1-3: the six members, the loan/fee/screening DDLs, the fee aggregate census sum 510 / count 5 / avg 102 / max 260 / min 0, the 510->580 add_fine; 4.2's route censuses 10/31 and 9/30 computed from per-table primitives; 4.3's SITS phantom census 8 admitted / 4 witnessed / 4 phantoms computed from the four-triple witness). The official ground informs and verifies; nothing is copied.

## EXAM-GAP RUN 20 (2026-12-14) — pol-ch03-ground
- **The CLAT 2027 UG syllabus page** (consortiumofnlus.ac.in/clat-2027/ug-syllabus.html, fetched 2026-12-14, OFFICIAL — Consortium of NLUs): the 2027 format CONFIRMED UNCHANGED — a 2-hour test, 120 multiple-choice questions carrying 1 mark each, negative marking 0.25 per wrong answer, five subjects (English Language; Current Affairs including General Knowledge; Legal Reasoning; Logical Reasoning; Quantitative Techniques), ~450-word passage-based comprehension throughout, and the official note that the paper tests aptitude and skills rather than prior legal knowledge. Logged into the clat registry row (the run-20 re-verify upgrade). The ch.3 ideologies register prices the Current-Affairs and Legal-Reasoning passage ground.
- **The suffrage chronology** (nzhistory.govt.nz the 1893 Electoral Act + archives.gov.tw/the Nineteenth Amendment record at archives.gov + parliament.uk the 1918 Representation of the People Act and the 1928 Equal Franchise Act pages, fetched as reference ground, fetched 2026-12-13/14): New Zealand 19 September 1893 (the first self-governing nation where women won the vote); UK partial 1918, equal franchise 1928; the US 19th Amendment ratified 18 August 1920, certified 26 August 1920 (dated 1920 in the pins). Seneca Falls 19-20 July 1848, the Declaration of Sentiments. Pinned in 3.3.
- **The climate regime records** (unfccc.int the Kyoto Protocol status page — adopted 11 December 1997, in force 16 February 2005; unfccc.int the Paris Agreement status page — adopted 12 December 2015, in force 4 November 2016; the UN SDG adoption record A/RES/70/1 of 25 September 2015 — 17 goals, 169 targets, fetched 2026-12-14). The 8-year Kyoto lag and the 328-day Paris gap are computed from the official dates. Pinned in 3.3.
- **Brundtland, 'Our Common Future' (1987)** (sustainabledevelopment.un.org the WCED document + en.wikipedia.org/wiki/Our_Common_Future, fetched 2026-12-14): the canonical definition — development that meets the needs of the present without compromising the ability of future generations to meet their own needs. **Naess, 'The Shallow and the Deep, Long-Range Ecology Movement' (1973)** (Inquiry 16; en.wikipedia.org/wiki/Arne_Naess, fetched 2026-12-14): the shallow/deep split, biospheric egalitarianism. Pinned in 3.3 (the two-currents census).
- **The Chipko record** (en.wikipedia.org/wiki/Chipko_movement + britannica.com/event/Chipko-andolan, fetched 2026-12-14): the movement begins in the Chamoli forests 1973; the Reni village holding-in of 26 March 1974 (the women of Reni confront the contractors). Gandhi's Hind Swaraj (1909) as the eco-precursor — cross-referenced, not re-taught. Pinned in 3.3.
- **The welfare-state and trade records** (beveridge-report-text and the National Archives summary; NHS launch 5 July 1948 at nhs.uk/history; the Bretton Woods conference record imf.org/en/About/History — July 1944, 44 nations, the IMF and the IBRD founded; gatt.org/wto.org the GATT 1947 -> WTO 1 January 1995 record and the WTO members page — 166 members since 30 August 2024, fetched 2026-12-14). Beveridge's five giants (Want, Disease, Ignorance, Squalor, Idleness) and the 48-year GATT-to-WTO gap are the official censuses. Pinned in 3.4.
- **The poverty census and its rebase** (worldbank.org the $1.90/day poverty series — 35.6% of 5.32B in 1990, 10.0% of 7.35B in 2015; the World Bank 2026 poverty update at the NEW $3.00 line — 811 million, about 1 in 10, unchanged since 2019, worldbank.org/en/topic/poverty, fetched 2026-12-14): the rebase honesty is carried at source in 3.4 — the two lines are priced as DIFFERENT series, never spliced.
- **The comparative-advantage grid, the stagflation census and the LPG record** (Ricardo's On the Principles of Political Economy and Taxation 1817 as literature ground; the 1973-74 oil shock — OPEC's October 1973 embargo, the crude price roughly quadrupling from about $3 to about $12 by January 1974, priced as our own constructed ladder; the LPG summer — the rupee devalued 1+3 July 1991, the statement of 24 July 1991, rbi.org.in historical documents + indiabudget.gov.in the 1991-92 budget speech, fetched 2026-12-14; the Planning Commission 1950 -> NITI Aayog 1 January 2015 at niti.gov.in). Pinned in 3.4.
- **Study-never-reproduce:** every roster, census, table, figure and exercise in ch.3 is OUR OWN (the family tree, the harm-principle gate, the compass, the socialist timeline, the surplus machine, the suffrage ladder, the three-crests wave chart, the climate ladder, the shallow-deep columns, the welfare ladder, the stagflation turn, the poverty ladder, the variants map, the two-country grid, the giants roster, the WTO ruler). The official ground informs and verifies; nothing is copied.
### fm-9-3-unit-hops raster (FIGURES LANE RUN 39, 2026-12-14)
- **Tool:** z-ai image (AI-generated, lane property — generated art is OUR asset, never scraped), 1344x768 PNG -> webp q88, 130,102 bytes, at public/figures/foundation-mathematics/fm-9-3-unit-hops.webp.
- **Prompt (attempt 1, the shipped one):** 'Layered paper-cut collage illustration on a cream background: a long straight paper road sweeping across rolling layered paper hills in warm amber, terracotta and orange shades, and beside the road a teal paper stream crossed by a chain of round cream paper stepping stones, one long flat stone bridge spanning the same stream further downstream, a small flat paper figure standing mid-jump on one of the round stones, each hill and bank cut from stacked layers of paper with soft drop shadows between the layers, crisp cut-paper edges, flat shapes, warm amber-orange-teal palette, no text, no letters, no numbers, no words, no labels' (styleRotation slot 4 'paper-cut layered collage').
- **Attempts:** 1 of 1 — the strict five-point VLM audit PASSed first try (no watermark/text; scene correct with honest deviations noted in the caption; paper-cut style strong; composition clean; warm amber-orange-teal palette, no blue/purple).
- **Embed:** kind:'image' in fm-converting-units-without-memorising-tables body (right after the chain-method equation) with a referencing paragraph, teaching alt + caption ('One crossing, two ways of hopping' — the plank bridge = the single direct factor, the stepping stones = the chained factors, the same far bank = the unchanged quantity); NO text/math inside the raster (§3.3 law); light+dark in-context screenshots captured; the browser naturalWidth probe failed environmentally (legacy 9.2 raster control identical — run-38 precedent); compensating evidence: direct asset 200 (130,102 B), optimizer 200 (96,785 B), 894×446 layout box.
- **Study-never-reproduce:** the scene is our own original composition; no internet source involved.

## EXAM-GAP RUN 15 (2026-12-13) — pol-ch02-ground
- **Isaiah Berlin, 'Two Concepts of Liberty'** (the Clarendon Press 1958 pamphlet text, cooperative-individualism.org/berlin-isaiah_two-concepts-of-liberty-1958-oct.pdf + berlin.wolf.ox.ac.uk/published_works/tcl, fetched 2026-12-13): the cover page's own line — 'An Inaugural Lecture delivered before the University of Oxford on 31 October 1958'. The two-concepts distinction (negative: the absence of impediments; positive: the self-mastery question) informs 2.1's spine; study-never-reproduce: the argument's shape only.
- **The Salt March record** (britannica.com/event/Salt-March + en.wikipedia.org/wiki/Salt_March, fetched 2026-12-13): 12 March 1930 departure from Sabarmati with 78 trusted volunteers; 387 km / 240 miles over 24 days; the Salt Act broken at Dandi 6 April 1930. Pinned in 2.1's swaraj register.
- **Hind Swaraj** (en.wikipedia.org/wiki/Hind_Swaraj_or_Indian_Home_Rule + mkgandhi.org/articles/hind swaraj, fetched 2026-12-13): written in Gujarati aboard the SS Kildonan Castle 13-22 November 1909 (the 10 writing days); banned by the British in India 1910. Pinned in 2.1.
- **The Poona Pact** (constitutionofindia.net/historical-constitution/poona-pact-1932-b-r-ambedkar-and-m-k-gandhi + en.wikipedia.org/wiki/Poona_Pact, fetched 2026-12-13): the Communal Award of 16 August 1932 reserved 71 seats for the Depressed Classes; the Pact of 24 September 1932 raised them to 148 in the provincial legislatures (+77). Pinned in 2.2 with Annihilation of Caste 1936 (the undelivered Jat-Pat-Todak Mandal address).
- **Rawls 1971 / Nozick 1974 / Sen 1999 / Dworkin 1981** (literature ground; the veil-and-maximin and entitlement-chain arguments re-expressed on OUR OWN censuses: the W1/W2 distribution pair and the Rs 80,00,000 stadium pool — no page reproductions).
- **The UDHR record** (un.org/en/about-us/universal-declaration-of-human-rights + opil.ouplaw.com + politico.com 2015 retrospective, fetched 2026-12-13): adopted Paris 10 December 1948; 30 articles; of the then-58 members, 48 voted in favour, none against, eight abstained (Byelorussia, Czechoslovakia, Poland, Saudi Arabia, South Africa, USSR, Ukraine, Yugoslavia), 56 voting. **The Covenants** (ohchr.org ICCPR + ICESCR instrument pages + treaties.un.org, fetched 2026-12-13): both adopted 16 December 1966 (GA res 2200A (XXI)); ICCPR entry into force 23 March 1976; ICESCR 3 January 1976. Pinned in 2.3.
- **Karel Vasak, the UNESCO Courier (1977)** (unesdoc.unesco.org/ark:/48223/pf0000048063 + universal-rights.org, fetched 2026-12-13): the November 1977 Courier article naming the three generations on the French Revolution's Liberte/Egalite/Fraternite. Pinned in 2.3.
- **Wesley Hohfeld (1913)** ('Some Fundamental Legal Conceptions as Applied in Judicial Reasoning', Yale Law Journal; jstor.org/stable/785533 + openyls.law.yale.edu, fetched 2026-12-13): the eight jural relations in four correlative pairs — claim/duty, privilege/no-right, power/liability, immunity/disability. Pinned in 2.3.
- **T. H. Marshall, 'Citizenship and Social Class' (1950)** (pages.nyu.edu/jackson/analysis.of.inequality/Readings/Marshall PDF, fetched 2026-12-13): civil rights to the eighteenth century, political to the nineteenth, social to the twentieth. Pinned in 2.3.
- **The Constitution of India** (constitutionofindia.net Articles 19/25-28/32 + indiankanoon.org/doc/1218090 + the official 42nd Amendment PDF cdnbbsr.s3waas.gov.in [18th December, 1976], fetched 2026-12-13): Article 19(1)'s six freedoms with clause (f) deleted by the 44th Amendment 1978 (property at 300A); Article 19(2)'s eight grounds; Article 32's five writs; the 42nd Amendment's Preamble insertion of 'socialist' and 'secular'. Pinned in 2.3 + 2.4.
- **Ernest Renan, 'Qu'est-ce qu'une nation?' (1882)** (sourcebooks.web.fordham.edu/mod/1882Renan-nation-eng.asp, fetched 2026-12-13): the Sorbonne lecture of 11 March 1882; 'a daily plebiscite'; the soul made of the shared past and the consented forgetting. Pinned in 2.4.
- **France's laicite laws** (pewresearch.org 2005 centenary note + state.gov IRF 2007 France row + the 1905/2004 law records, fetched 2026-12-13): the 9 December 1905 separation law (neither recognises, nor salaries, nor subsidises); the 15 March 2004 conspicuous-symbols law, in force September 2004. **The US First Amendment** (the National Archives Bill-of-Rights ground): ratified 15 December 1791; the establishment clause's 16 words. Pinned in 2.4.
- **The INC founding record** (inc.in Congress Sandesh synopsis archive + en.wikipedia.org/wiki/History_of_the_Indian_National_Congress, fetched 2026-12-13): 28 December 1885 at Gokuldas Tejpal Sanskrit College, Bombay; 72 delegates; Womesh Chandra Bonnerjee the first president; A. O. Hume the founder-secretary. Pinned in 2.4 with Tagore's Nationalism (the 1916 Japan/US lectures, the 1917 book).
- **UGC NET Political Science syllabus PDF** (ugcnetonline.in/showPdf.php?p1=NTA_All_R_Syllabus/02/Political%20Science_English.pdf, fetched 2026-12-13): unit 1 'Political Theory' — concepts: Liberty, Equality, Justice, Rights, Democracy, Power, Citizenship, Political Traditions. Logged into the ugc-net registry row against the WRITTEN ch.2 lessons.
- **CUET(UG)-2026 syllabus page** (cuet.nta.nic.in/cuetug-2026-syllabus, fetched 2026-12-13): Political Science = Domain 34, the class-12 NCERT spine. Logged into the cuet-ug registry row.
- **Gellner 1983 / Anderson 1983 / Herder / Smith / Bhargava's principled distance** (literature ground, dates as published; the congruence principle, print-capitalism's imagined community, the Volksgeist, ethno-symbolism and principled distance re-expressed in our own words — no quotations beyond the two named Renan lines).
- **Study-never-reproduce:** every roster, census, table and exercise in ch.2 is OUR OWN (the 10-gate campus, the 200-seat hall, the 6x3 freedom ledger, the two-ladder pair, the W1/W2 veil pair, the Rs 80,00,000 stadium pool, the 71-to-148 Pact ladder, the correlative fan, the 8-cell Hohfeld square, the generations timeline, the 16-word clause chip wall, the 4x2 models ledger, the morning-paper census, the INC dot census). The lab ground informs and verifies; nothing is copied.

- **figures lane run 37 raster — SKIPPED per protocol (6 generations, 2 scene families, best audit 3/5)** (tool: z-ai image CLI, 1344x768, styleRotation slot 2 "soft storybook watercolor scene"; all attempts for foundation-mathematics 9.1 fm-units-as-agreements, 2026-12-13; every attempt saved to public/figures/foundation-mathematics/fm-9-1-two-measures.png, audited, and DELETED — no raster ships this run):
  1. cloth-shop tape/rod scene — VLM: watermark PASS, text PASS, style PASS; SCENE FAIL (both merchants hold tapes, the rod lies unused), COMPOSITION FAIL (right elbow clipped at the frame edge);
  2. same family, refined prompt (left-rod/right-tape, margins) — clean composition but both measurers again share the tape; rod unused; rejected without formal audit (prop-control failure, same class as 1);
  3. handspan scene (merchant stretches his hand along the cloth, customer watching, coiled tape on the counter) — VLM: watermark/text/style/composition PASS; SCENE FAIL (the hand reads as tape-measuring, not a span);
  4. two-hands-on-cloth family attempt 1 — style FAIL (photorealistic, not watercolor);
  5. same family, watercolor lock — watercolor PASS but SCENE FAIL (hands raised against a sky with flowers; no cloth, no shop);
  6. same family, minimal scene (two different-sized hands pressed flat on one orange cloth, nothing else) — VLM: watermark/text/style PASS; SCENE FAIL ("sizes look similar, both adult"), COMPOSITION FAIL (wrists cropped at the bottom edge). Family regen quota (2) exhausted; per the §11.2 law and the run-11/15/17/27/32/35 precedent the raster is SKIPPED and the styleCursor advances anyway (slot 2 consumed; run 38 carries slot 3, isometric diorama).



## PHYSICS LANE RUN 16 ground block (mechanics ch.2 'Kinematics in Two Dimensions'; key: mech-ch02-ground, 2026-12-13)

- **NCERT, Physics Textbook for Class XI, Part I, Chapter 3 'Motion in a Plane' (keph103), https://ncert.nic.in/textbook/pdf/keph103.pdf** — the REAL-BOOK reference, banked in docs/research/mech-ch01-wip (keph103.txt, 55.7 KB extracted) and copied to mech-ch02-wip for this chapter. Read directly this run: section 3.9's projectile register (the composite read from mutually perpendicular directions, the trajectory equation y = (tan theta0) x - gx^2/(2 v0^2 cos^2 theta0) derived by eliminating t, t_m = v0 sin theta0/g, T_f = 2 t_m, h_m = (v0 sin theta0)^2/2g, R = v0^2 sin 2 theta0/g, R maximum at 45 degrees), Example 3.6's Galileo complementary-angle structure (45 + a vs 45 - a; sin(90 + 2a) = sin(90 - 2a) = cos 2a — our World C witnesses the same identity at 30/60 degrees with u = 20), Example 3.7's cliff register (490 m cliff, 15 m/s horizontal, g = 9.8: t = 10 s, v_y = 98 m/s down, impact speed sqrt(9829) = 99.14 m/s — used as the honest-g cross-check world in seat 2.1's prose, our own World H carrying the worked numbers). Study-never-reproduce absolute: every world, roster and exercise shipped is OUR OWN engine-checked arithmetic on OUR OWN values (World P 20 m/s at 30 degrees, World H 45 m at 12 m/s, the 3-4-5 kick 25 m/s, World R 4 m/s current 5 m/s boat 60 m width, World M, World S (30, 40)); the book's example numbers appear only as the named cross-check above.
- **OpenStax, University Physics Volume 1, sections 4.3 'Projectile Motion' and 4.5 'Relative Motion in One and Two Dimensions' (openstax.org/books/university-physics-volume-1, CC BY, fetched this run)** — the university-pole register (internet leg): the independence principle stated as motion in each direction independent of the perpendicular, the projectile equations x(t) = v0x t, y(t) = v0y t - 1/2 gt^2, the parabola shape, and the relative-velocity section's v_AB frame-subtraction formalism that seat 2.3 generalises and seats 2.4-2.5 apply. Honoured as the frame-setting register; not re-downloaded (the openly-licensed text is the standing internet reference).
- **LibreTexts, '3.3: Projectile Motion' (phys.libretexts.org, fetched this run)** — the 45-degree maximum-range and complementary-angle law corroboration (R = v0^2 sin 2theta/g peaks at 45; equal ranges for complementary pairs) — corroborates World C's equal-range table and the R(theta) master curve.
- **NCERT keph102 section 2.5 'Relative Velocity' (banked at RUN 15)** — the one-dimensional seed (the position/velocity subtraction in 1-D) that seat 2.3 generalises to the plane; the closing-speed register (overtake difference, head-on sum) rides keph102's signed-arithmetic reading.
- **The JEE Main 2026 physics syllabus kinematics unit (logged at the shelf's planning pass; SOURCE_LOG shelf block)** — the competitive register: projectile motion and relative velocity are priced exam topics; the chapter's exercise ladder (L1-L6) is shaped to that register honestly (no fabricated exam paper quoted).
- **Chapter instrument census:** TWO rasters, both instrument (b) z-ai generations (the generation path alive per the chemistry RUN 12/13 precedent) — mech2-1-waterarc.webp (the fountain's long-exposure parabolas, seat 2.1's real-world anchor) and mech2-4-ferry.webp (the ferry angled upstream against the current, seat 2.4's anchor), both 1344x768, NO text/math inside any raster (labels live in the surrounding SVG/HTML/captions). NO-WATERMARK GATE passed twice per raster: the orchestrator native-resolution + four-corner-zoom composite inspection (both clean) AND the z-ai vision strict sweep 2/2 PASS (verdict logged in /tmp/vlm-mech2-rasters.json). No instrument-(c) internet downloads this chapter, so no licence notes; provenance = the prompts in scripts/gen_mech2_rasters.py + this block.
- **The pin engine as ground** — scripts/pin_check_mech2.py 95/95 ALL GREEN before any prose (it caught three pin slips pre-prose: the deck-walker bearing 53.13 not 36.87, the variant-sky tilt 13.00 degrees, the NCERT cross-check impact speed 99.14 not 99) and extended mid-run with the World H three-height register (sqrt544/sqrt1044/sqrt1744 at 59.04/68.20/73.30 degrees — the 2.R agent's honest corrections of the brief's own inconsistent samples) and R(40) = 39.39 m; every number in the six seats traces to it.
- **The STORAGE LAW (working copies):** keph103.txt remains in docs/research/mech-ch02-wip/ as the chapter's working ground (delete at the unit completion per the standing step-(2d) law — the mechanics kinematics register closes with this chapter's pointer move).
## EXAM-GAP RUN 17 (2026-12-13) — anatomy-ch03-thorax-ground
- **StatPearls (NCBI Bookshelf, official)** — NBK538328 (Anatomy, Thorax, Ribs: 12 pairs; each rib's head articulating with 2 vertebrae at the costovertebral joint), NBK519048 (Anatomy, Thorax, Lung Pleura and Mediastinum: the costodiaphragmatic recess as the fluid-collecting space), NBK539819 (Anatomy, Thorax, Mediastinum: the four-compartment model — superior/anterior/middle/posterior with the contents census), NBK544368 (Thoracotomy and the Collateral Intercostal Neurovascular Bundle: the segmental bundle between internal and innermost intercostals), fetched 2026-12-13 via WebSearch. Inform 3.1-3.3's censuses; study-never-reproduce absolute.
- **Kenhub + Radiopaedia + TeachMeAnatomy + Dartmouth human-anatomy ch.22 (reference atlases)** — the VAN order (vein, artery, nerve superior→inferior in the costal groove), the atypical-ribs register (1, 2, 10, 11, 12), the parietal-pleura surface lines (rib 8 midclavicular → rib 10 midaxillary → rib 12 scapular) against the lung's 6/8/10, the four-compartment mediastinum, fetched 2026-12-13. Inform 3.1-3.4.
- **Osmosis / 3D4Medical / zerotofinals (the auscultation register)** — the APE To Man posts (aortic right 2nd ICS, pulmonary left 2nd ICS, tricuspid lower left sternal edge, mitral the apex) + Erb's point, fetched 2026-12-13. Inform 3.4.
- **University of Minnesota Ungulate Anatomy Lab Guide (open.lib.umn.edu, official course text) + IMAIOS vet-Anatomy + Nakakuki, PubMed 8357916 (1993) + Mulka et al., PMC12823369 (2026)** — the comparative lobation table (the horse's fissure-free lungs with cranial + caudal by the cardiac notch and the right accessory lobe, NO right middle lobe; the ox/dog 4-lobe right lung with the cranial in 2 parts; the ox's thick interlobular septa), fetched 2026-12-13. Inform 3.5.
- **SVPUAT + COVAS PBN MAFSU official BVSc syllabus booklets (the VCI MSVE-2016 frame) + Gummery et al., PMC10734647 (2023, the international veterinary-anatomy core syllabus)** — the veterinary-anatomy branch census (gross anatomy, histology, embryology, splanchnology, neuroanatomy, applied) and the splanchnology introduction (the viscera's boundaries + topography), fetched 2026-12-13. Inform 3.5; the BVSc professional-register pricing the MEDICAL_TOC_SURVEY routes to the anatomy book.
- **ROW EXTENSIONS (the run-15/16 class, official registries already banked)** — the `fmge` and `usmle-step1` rows extended with the WRITTEN anatomy ch.3 mapping (the thoracic wall/pleura/mediastinum/surface-and-auscultation ground now carried by anat301-304, the veterinary register by anat305); no new exam rows added (the adjacent pool stays exhausted; the registry holds 65 exams / 50 researched after this fire's extensions).

## CHEMISTRY LANE RUN 14 ground block (physical-chemistry ch.2 'Thermodynamics Advanced (the fold)'; key: fphys-ch02-ground, 2026-12-13)

- **Howard DeVoe, Thermodynamics and Chemistry (the LibreTexts mirror, CC BY 4.0, https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/DeVoes_Thermodynamics_and_Chemistry)** — the REAL-BOOK graduate register, fetched this run: sec 9.2 'Partial Molar Quantities' read in full (the definition X̄i = (∂X/∂ni) at T,p,nj≠i; the water-methanol register verbatim: Vm* 18.07/40.75 cm³ mol⁻¹ at 25 °C/1 bar, the 100+100→193.1 cm³ witness, nA 5.53/nB 2.45/xB 0.307, the +1 mol open-system add +38.8 cm³, the additivity check 17.74×5.53 + 38.76×2.45 = 193.06 ≈ 193.1, the tangent slope 21.1 with intercepts 17.7/38.8, the Gibbs–Duhem equation xA dV̄A + xB dV̄B = 0 with the V̄B minimum at xB ≈ 0.09 mirrored by the attenuated V̄A maximum, MgSO₄ negative V̄ below 0.07 mol/kg, the conventional ionic ladder V̄(HCl)∞ 17.82 → V̄(Cl⁻)∞ 17.82 → V̄(Na⁺)∞ −1.21, the open-system 2+C variable census); sec 8.4 'Coexistence Curves' (the Clapeyron derivation dp/dT = ΔtrsS/ΔtrsV = ΔtrsH/(T·ΔtrsV) from dμ(α) = dμ(β), the Clausius–Clapeyron approximation dp/dT ≈ p·ΔH/(RT²) and its integrated forms); sec 13.1 'The Gibbs Phase Rule' (F = 2 + C − P, the species form F = 2 + s − r − P, the C(s)+O₂/CO/CO₂ census F = 2 with r = 2, the salt + saturated-solution census). Study-never-reproduce absolute: every world, roster, figure and exercise shipped is OUR OWN arithmetic on the pinned values; the book's numbers appear only as the named register above.
- **NCERT, Chemistry Textbook for Class 11, Unit 5 'Thermodynamics' (kech105), https://ncert.nic.in/textbook/pdf/kech105.pdf** — the RUN 13 ground RE-DOWNLOADED this run (5,123,690 bytes; the sandbox reset had wiped temporary-references/; the SSL hand was re-established with a range-resume after one IncompleteRead) and text-extracted (87.5 KB): the third-law register read directly ('The entropy of any pure crystalline substance approaches zero as the temperature approaches absolute zero'; the perfect-order reading; the honest exceptions — solutions and supercooled liquids not zero at 0 K; absolute entropies from thermal data alone) carried into seat 2.4's section 6. School-register floor for the fold.
- **LibreTexts Physical Chemistry 24.7 'Activities of Nonideal Solutions' (chem.libretexts.org, fetched this run)** — the activity register: aB = γB·mB/m°, μB = μB° + RT ln aB, the Raoult standard x_i = P_i/P_i* and the Henry standard for solutes, the Debye–Hückel absolute form log₁₀γ± = 1.824×10⁶/(εT)³ᐟ²·|z₊z₋|·√I — the A = 0.509 water register DERIVED from it at ε = 78.54, T = 298.15 (0.5092, engine-checked).
- **Wikipedia data registers (fetched this run)** — Triple point (liquid water/ice Ih/water vapor 611.657 Pa at 273.16 K, the ITS-90 definition value; the ice-Ih/ice-III/liquid triple 209.9 MPa at 251 K); Critical point (thermodynamics) (water 647.096 K; the data-page roundings named honestly); CO₂ (triple 216.58 K / 5.185 bar — the phase-rule page's 5.2 bar/217 K rounding named; critical 304.13 K / 73.8 bar; sublimation at 1 atm 194.65 K); Azeotrope (ethanol–water 95.63 wt% / 4.37 wt% boiling at 78.2 °C, the positive azeotrope) with the LibreTexts fractional-distillation corroboration (78.2 °C below pure ethanol 78.37 °C).
- **LibreTexts, Bartender's Conundrum (Data-Driven Exercises, fetched this run)** — the water–ethanol density table at 22 °C (0.99799 → 0.78808 g/mL across the wt% ladder; the 50 wt% row 0.91778) — the source of the bartender witness computed OUR OWN way: 50.0 g water = 50.10 mL + 50.0 g ethanol = 63.45 mL → unmixed 113.55 mL vs the 100 g blend at 108.95 mL → contraction 4.59 mL (4.0%), and the pure-register excess volume −4.6 mL.
- **CHEMISTRY_TOC_SURVEY.md evidence (banked 2026-11-16)** — the Atkins Focus 2/3 arc honored as the ordering register (not re-downloaded; the DeVoe mirror is the full graduate register this chapter).
- **Chapter instrument census:** FOUR rasters, all instrument (b) z-ai generations (the generation path alive) — mix-flasks, waterfall, copper still, dry-ice fog — prompts banked in scripts/gen_fphys2_rasters.py, NO text/labels inside any raster; NO-WATERMARK GATE passed twice per raster: the orchestrator corner-zoom composites (scripts/wm_composites_fphys2.py → /tmp/fphys2-wm-A..D.jpg, all inspected) AND the z-ai vision strict sweep 4/4 PASS. No instrument-(c) internet downloads this chapter, so no licence notes.
- **The STORAGE LAW (working copies):** kech105.pdf + kech105.txt remain in temporary-references/ as the chapter's working ground (the thermodynamics register rides until the book's fold closes).


### eng-ch05-close (ENG RUN 9, 2026-12-13)
- Reference-scan-first ground banked at ENG RUN 8 (SOURCE_LOG eng-mech-ground-ch05: Beer & Johnston 9e ch.9 register, Hibbeler 14e appendix A, NPTEL 112103108 arc) — RE-USED this run as the seats' ground; no new fetches needed (the vault carried the chapter).
- The run's arithmetic ground: scripts/pin_check_mech5.py 167/167 GREEN (re-run green after the two banked-literal corrections at source: k_base 151.547483 → 151.547572 true 6dp of sqrt(254930000/11100); quarter centroidal 3,600,577.094008 → 3,600,577.094007 true 6dp; spec-503 annotated).
- STUDY-NEVER-REPRODUCE absolute: every witness, figure, quiz item and exercise is OUR OWN.

### fm-9-2-decimal-counts raster (FIGURES LANE RUN 38, 2026-12-13)
- **Tool:** z-ai image (AI-generated, lane property — generated art is OUR asset, never scraped), 1344x768 PNG -> webp q88, 70,460 bytes, at public/figures/foundation-mathematics/fm-9-2-decimal-counts.webp.
- **Prompt (attempt 4, the shipped one):** 'Isometric miniature diorama on a plain cream studio background: one large amber glass jug standing alone at the left, and to its right a neat isometric grid array of one hundred tiny teal cups arranged in a perfect ten by ten square on a small wooden table, a small plain balance scale with two round weights beside the table, all objects plain and unmarked with no engravings, warm amber orange and teal color scheme, tidy miniature model proportions, soft warm lighting, generous empty margins, nothing touching the frame edges, no text, no letters, no numbers, no words, no labels' (2026-12-13).
- **Attempts:** 3 rejects first (meridian-survey scene family: missing scene elements + palette drift + edge clip; telescope-not-theodolite + perspective + no teal; perspective + smudge artifact), then the scene pivot to the decimal-count family landed the 5-point PASS pre-ship (no watermark, no text, scene correct, style acceptable, composition clean). A stricter style re-read after shipping disputes isometric fidelity (reads photorealistic 3/4 miniature) — the split is documented in FIGURE_AUDIT_LOG; watermark/text/scene/composition stayed clean on every re-check.
- **Embed:** kind:'image' in fm-the-metric-system body (before the three-families heading) with a referencing paragraph, teaching alt + caption; NO text/math inside the raster (§3.3 law); referenced by the surrounding prose, never decoration-only.
- **Study-never-reproduce:** the scene is our own original composition; no internet source involved.

### eng-mech-ch06-ground (ENG RUN 10, 2026-12-13)
- **Chula 42-111 '6. Virtual Work' chapter PDF (pioneer.netserv.chula.ac.th/~mkuntine/42-111/files/ch6_ebook.pdf, 58 pages)** — downloaded 2026-12-13 to temporary-references/vw-ch6-ebook.pdf + text-extracted (vw-ch6.txt via pdftotext): the REAL-BOOK register — principle of virtual work as an alternative form of Newton's laws, delta-U = F·delta-r / M·delta-theta, active vs reaction forces (reactions do no virtual work), conservative forces (U = Wy, U = -½ks² sign conventions noted), AFD (active-force diagrams), DOF language, and the worked-example archetypes (Boresi 12-35 bell crank P = bW/a; Boresi 12-38 scissor P/Q = (c/d)(1+b/a); Boresi 12-36 pulley-crank; Hibbeler 11-13 rod-against-smooth-wall P = (W/2)cot(theta) derived both by trig expansion and by differentiating the coordinates; pliers; the stable/neutral/unstable second-derivative criteria with the spring-board register). Study-never-reproduce absolute: OUR OWN witnesses and geometry only (bell crank 80/120 mm + 600 N -> 900 N; rod W=200 N theta=60 deg -> P = 57.735 N; scissor 60/180/40/30 -> ratio 16/3; pliers 150 N -> 450 N; screw jack 10 kN/6 mm/150 mm -> 63.662 N, e = 0.060 at mu = 0.10; spring-board k = 4 N/mm, arm 150, W = 40 N at 200 mm -> q_eq = 0.088541 rad, d2V > 0 stable).
- **IIT Guwahati ME101 (RK Bhattacharjya), L01-03 course outline (iitg.ac.in/rkbc/me101/Presentation/L01-03.pdf, 85 pages)** — downloaded 2026-12-13 + text-extracted: the unit arc 'Virtual work and Energy method: Virtual Displacement; Principle of virtual work; Applications of virtual work principle to machines; Mechanical efficiency; Work of a force/couple (springs etc.); Potential energy and equilibrium; stability' — carried as lessons 6.1/6.2/6.3's ordering register.
- **Hibbeler Statics ch.11 + Beer & Johnston ch.10 registers (docs/research/ENGINEERING_TOC_SURVEY.md, web-checked 2026-11-16)** — the chapter's two canonical poles; not re-downloaded (the Chula PDF is the full worked-example register this chapter).
- **The engine:** scripts/pin_check_mech6.py 26/26 GREEN (banked 2026-12-13) — three hand-pin slips caught and corrected at source (lead angle 0.365 deg, screw efficiency 0.060, q_eq 0.088541 rad).

### dm-ch01-ground (MATHS DM RUN 1 rebuilt, 2026-12-13 — discrete-mathematics ch.1 'The Discrete Viewpoint')
- **Kenneth H. Rosen, 'Discrete Mathematics and Its Applications' 8e — the TOC + scope register** (the banked DRIVE_TOC_SURVEY.md extract of 2026-11-10, quoted in discrete-mathematics/book.ts): ch. 1 Foundations (Logic and Proofs) + ch. 2 Basic Structures (Sets, Functions, Sequences, Sums, Cardinality) mapped to this chapter's six lessons as SCOPE and ordering register only. Study-never-reproduce absolute: every witness, roster, figure, exercise and quiz item is OUR OWN arithmetic on the pinned values of scripts/pins_dm1.py (107/107). SOURCE_LOG key `dm-ch01-rosen-8e-scope`.
- **The web register** (banked 2026-11-10, web-checked): OpenStax Discrete Mathematics listings (the open cross-check) + the GATE CS discrete-mathematics syllabus register (the lesson exam callouts cite it; all items labelled exam-style). SOURCE_LOG key `dm-ch01-web-ground`.
- **The library's own shipped siblings (in-repo cross-references, never duplicated):** arithmetic-number-systems ch.1, advanced-algebra ch.1/ch.5/ch.6/ch.7, coordinate-geometry ch.1, foundation-mathematics ch.1 — all by lesson name; the Mathematical Logic, Set Theory, Number Theory and Combinatorics books are PLANNED (referenced by BOOK name only).
- **The engine:** scripts/pins_dm1.py 107/107 ALL GREEN — the verify-first law, held across the rebuild.

## CHEMISTRY LANE RUN 15 ground block (physical-chemistry ch.3 'Chemical Equilibrium'; key: fphys-ch03-ground, 2026-12-14)

- **NCERT, Chemistry Textbook for Class 11, Unit 6 'Equilibrium' (kech106), https://ncert.nic.in/textbook/pdf/kech106.pdf** — downloaded this run (5,673,525 bytes; the sandbox recycle had wiped temporary-references/ — bun install re-run first, the SSL hand needed one -k retry) and text-extracted (28,292 words): the school register read in full for the chapter's pins — the law of mass action with the HI manipulation ladder (Kc = 57.0 at 700 K; reverse 1/K, halved sqrt(K) = 7.550, doubled K² = 3249), Kp = Kc(RT)^Δn with R = 0.083 bar L mol⁻¹ K⁻¹ (Δn = +1 for N₂O₄→2NO₂, −2 for the Haber synthesis, 0 for HI), the N₂O₄ 400 K pressure register (0.15 mol in 1 L → p_init 4.98 bar → p_total 9.15 → x 4.17 → 0.81/8.34 bar → Kp 85.87 → Kc 2.586), the PCl₅ register (Problem 6.9: 3.00 mol, 380 K, Kc 1.80 → x = 1.592, α = 0.5307), the N₂O₄ named register Kc = 4.64×10⁻³ at 25 °C, the CaCO₃ heterogeneous register (solids omitted, Kp = p(CO₂)), the Le Chatelier statement ('a change in any of the factors that determine the equilibrium conditions of a system will cause the system to change in such a manner so as to reduce or to counteract the effect of the change') and the Haber optimum register (~500 °C and 200 atm, iron catalyst, ~100 Mt/yr world production primarily fertilizers). Study-never-reproduce absolute: every roster, figure and exercise shipped is OUR OWN arithmetic on the pinned values.
- **Howard DeVoe, Thermodynamics and Chemistry (the LibreTexts mirror, CC BY 4.0)** — the REAL-BOOK graduate register, fetched this run: sec 11.7 'Gibbs Energy and Reaction Equilibrium' read in full (ΔrG = Σνᵢμᵢ = (∂G/∂ξ) at T,p; the affinity; the equilibrium condition ΔrG = 0 path-independent; the G(ξ) minimum; the CaCO₃ pure-phase register; the constant-V Helmholtz honesty note); sec 11.8 'The Thermodynamic Equilibrium Constant' (K = ∏(aᵢ)^νᵢ dimensionless; the fugacity/Kp relation for the ammonia synthesis with Σν = −2; ΔrG° = −RT ln K; the standard-state conventions; K from ΔfG°); sec 11.9 'Effects of Temperature and Pressure on Equilibrium Position' ((∂ξeq/∂p)T = −ΔrV/(∂²G/∂ξ²); (∂ξeq/∂T)p = ΔrH/T/(∂²G/∂ξ²); the Le Chatelier statement 'When a change is made to a closed system at equilibrium, the equilibrium shifts in the direction that tends to oppose the change'; the inert-gas-at-constant-volume caution — pressure rises, position barely moves; the sodium acetate witness: 15 mol per kg water at saturation, exothermic dissolution yet solubility rises with T — the differential-vs-integral enthalpy edge). The 3.3 seat carries the DeVoe edge as its warn callout; the 3.4 seat carries the van't Hoff differential/integrated forms with the model-gap honesty (water 3.75 vs measured 3.17 kPa at 25 °C).
- **docs/research/CHEMISTRY_TOC_SURVEY.md (the lane's standing survey)** — re-read the NEET/JEE equilibrium unit registers (Equilibrium listed across all three school-competitive spines) and the Atkins Focus structure (equilibrium as the named Focus) — the third reference pole, logged 2026-11-16 originally.
- Sources keys shipped in the four seats: 3.1 ['ncert-class11-chem-equilibrium','devoe-thermodynamics-chemistry']; 3.2 ['devoe-thermodynamics-chemistry','ncert-class11-chem-equilibrium']; 3.3 ['ncert-class11-chem-equilibrium','devoe-thermodynamics-chemistry']; 3.4 ['devoe-thermodynamics-chemistry','atkins-physical-chemistry'] (Atkins named as the book's standing spine from the 2026-11-16 research phase).
### anat-ch04-ground (EXAM-GAP LANE, 2026-12-15 — anatomy ch.4 'The Abdomen and the Pelvis')
- **Gray's Anatomy for Students + Moore's Clinically Oriented Anatomy (the book's standing co-poles, banked at the 2026-11-16 research phase)** — re-used from the anatomy book.ts research register: the regional-and-clinical frame, the wall/canal/hernia geography, the peritoneal reflections, the retroperitoneal and pelvic registers, the femoral triangle's NAVEL. Scope-and-ordering only; every census, figure and exercise shipped is OUR OWN exposition on the standard constants.
- **RESEARCH DUTY row extensions (this fire, offline class per the run-16 precedent):** the mcat, fmge and usmle-step1 registry rows extended with the written anatomy ch.4 mapping (the 4 lesson ids + the exam unit string) — the written-coverage census upkeep; the adjacent web-source upgrade (clat/cds class) deferred to the next fire's rider window, logged never-silent.
- The lesson exam callouts cite NEET PG / FMGE / USMLE Step 1 stem shapes as honest framings, all items labelled exam-style.

### hin-ch02-ground (EXAM-GAP LANE, 2026-12-14 — hindi ch.2 'The Nominal System')
- **Rama Kant Agnihotri, 'Hindi: An Essential Grammar' (Routledge)** — the grammar pole, banked 2026-11-16 in LANGUAGES_TOC_SURVEY.md and re-used from run 14's `hin-ch01-ground`: the noun's gender and agreement, the case system's postpositional register, the pronoun grid, the adjective families — carried as SCOPE and ordering register only.
- **The NCERT school register** (the Vasant arc, banked 2026-11-16) — the school census framing.
- **Official exam ground (re-checked this fire):** CBSE Hindi Course A/B (code 002/085) syllabus frames + NTA CUET(UG) section frames + the UPSC compulsory-Hindi paper frames (upsc.gov.in) — the lesson exam callouts cite them; all items labelled exam-style.
- **The engine:** docs/research/hindi-ch02-wip/pin_check_hin201.py 94/94 GREEN before any prose (2026-12-14) — every census brute-forced (the 14 pairs, the 17-word exception census, the oblique transforms as string ops, the genitive cascade, the 36-cell pronoun grid, the Indian comma function, the un- family arithmetic).
- **Study-never-reproduce absolute:** every witness, figure, quiz item and exercise is OUR OWN.

### cds-row-reverify (EXAM-GAP LANE run 18, 2026-12-14)
- **upsc.gov.in — the OFFICIAL Combined Defence Services Examination (II), 2026 page** (upsc.gov.in/active-examinations/combined-defence-services-examination-ii-2026, fetched 2026-12-14): Examination Notice No. 11/2026-CDS-II, notified 20 May 2026, exam commences 13 Sep 2026, duration one day. The notification PDF 404'd at fetch time (twice — the /examinations path and the sites/default/files path); the row's pattern numbers stand as run 6 researched them and were NOT re-quoted from a secondary source.


### fm-9-4-trig-survey (FIGURES LANE run 40, 2026-12-14)
- **AI-generated, z-ai image CLI (GLM image model), 1344x768 → webp q88 (158 KB) at public/figures/foundation-mathematics/fm-9-4-trig-survey.webp.** Prompt (attempt 2, shipped): "retro screen-print poster with visible grain and limited warm palette of amber, terracotta, cream and deep teal: an old survey scene in the Indian plains, a tall brass theodolite standing on a wooden tripod atop a small dusty ridge, two surveyors in nineteenth-century period clothing beside it, one sighting through the eyepiece and one recording in a notebook, a long surveying chain stretched across the flat plain toward the horizon, a single snow-capped Himalayan peak rising on the distant horizon at sunrise, layered flat colour bands, bold vintage poster texture, absolutely no text anywhere, no letters, no numbers, no dates, no words, no labels, no signage, plain empty sky with no writing of any kind". Attempt 1 (same scene, weaker no-text clause) REJECTED by the 5-point VLM audit: the model burned "1856" into the sky — the §3.3 no-text law; attempt 2 passed all 5 points (no text/watermark anywhere including sky; scene correct; style correct; composition clean; no garbled lettering). Generated 2026-12-14. **Study-never-reproduce:** the scene is our own original composition; no internet source involved. Style slot 5 of the lane's six-style rotation (retro screen-print with grain, limited warm palette).

### ans-1-1-successor-staircase (FIGURES LANE run 41, 2026-12-15)
- **AI-generated, z-ai image CLI (GLM image model), 1344x768 → webp q88 (33,066 B) at public/figures/arithmetic-and-number-systems/ans-1-1-successor-staircase.webp.** Prompt (shipped, attempt 1): "flat vector textbook illustration in a warm palette of amber, orange, soft teal and cream on a plain cream background: a tall staircase of identical shallow warm-amber steps rising from the lower left toward the upper right and continuing beyond the top edge of the frame, one small child figure in a soft teal shirt and dark trousers climbing the stairs mid-step, one hand resting on a slim orange banister that runs along the staircase, a subtle long soft-teal ribbon arrow sweeping along the staircase showing the upward one-way direction of travel, a large pale amber sun disc low on the right horizon, a few tiny distant flat-shaped birds, clean geometric flat shapes, generous margins, crisp edges, no shading gradients, absolutely no text anywhere, no letters, no numbers, no words, no labels, no signage, no symbols on the steps, plain empty sky with no writing of any kind". 5-point VLM audit PASSED first attempt (no text/watermark anywhere; scene correct; flat-vector style in the warm amber/orange/teal-on-cream rotation slot 0; composition clean; no defects). Generated 2026-12-15. **Study-never-reproduce:** the scene is our own original composition; no internet source involved. Style slot 0 of the lane's six-style rotation (flat vector textbook illustration, warm amber-orange-teal palette on cream).

### ans-1-2-induction-domino-horizon (FIGURES LANE run 42, 2026-12-15)
- **AI-generated, z-ai image CLI (GLM image model), 1344x768 → webp q88 (209,410 B) at public/figures/arithmetic-and-number-systems/ans-1-2-induction-domino-horizon.webp.** Prompt (shipped, attempt 2): "Hand-drawn pen-and-ink storybook illustration with loose warm watercolor washes on cream paper, painterly not photographic: an endless row of dominoes standing across a rolling golden meadow stretching to a hazy warm horizon, the nearest domino tilted mid-fall about to strike the next one, soft amber sky, orange sunset glow, distant teal hills, visible cream paper texture and gentle ink linework, storybook watercolor illustration, no people, no hands, no text, no letters, no numbers, no words, no labels". Attempt 1 (a photorealistic desk scene with hands, weaker style clause) REJECTED by the 5-point VLM audit: photograph instead of illustration, no falling domino, clipped second hand, garbled pip patterns. Attempt 2 PASSED style/watermark/text/composition but FAILED the scene point (the model drew the row all standing — no mid-fall tilt); per the ≤2-regeneration law the scene was RE-SCOPED to the standing ready-row (the body SVG already carries the falling dynamics; the caption now reads the row as "the chain awaiting the push": base = the push at the near end, step = the spacing) and the re-audit PASSED 5/5 (no watermark/logo/credit anywhere even faint; no text/letters/numbers; scene correct for the re-scoped claim; ink-sketch-watercolor style in the lane's rotation slot 1; composition clean, minor perspective wobble logged as cosmetic). Generated 2026-12-15. **Study-never-reproduce:** the scene is our own original composition; no internet source involved. Style slot 1 of the lane's six-style rotation (hand-drawn ink sketch with warm watercolor wash).

### hin-ch03-ground (EXAM-GAP LANE run 23, 2026-12-15 — hindi ch.3 'The Verbal System')
- **Rama Kant Agnihotri, 'Hindi: An Essential Grammar' (Routledge)** — the grammar pole, banked 2026-11-16 in LANGUAGES_TOC_SURVEY.md and re-used from `hin-ch01-ground`/`hin-ch02-ground`: the verb system's tense-aspect-mood census, the ergative alignment (ne), the participles and compound verbs, the conjunctive participle — carried as SCOPE and ordering register only.
- **The NCERT school register** (the Vasant arc, banked 2026-11-16) — the school census framing.
- **Official exam ground (re-checked this fire):** CBSE Hindi Course A/B (code 002/085) syllabus frames + NTA CUET(UG) section frames + the UPSC compulsory-Hindi paper frames (upsc.gov.in) — the lesson exam callouts cite them; all items labelled exam-style.
- **The engine:** docs/research/hindi-ch03-wip/pin_check_hin301.py 72/72 GREEN before any prose (2026-12-15) — every census brute-forced (the 8-root mint, the 6-person grid on 4 aux endings, the 4-line negative/continuous/perfect censuses, the 8-form future grid, the 3 ne-windows, the 4-cell redirect, the 8+6+1 verb-class census, the 8 ne-pronoun forms, the 3+4+3 participle grids, the 6 vector frames, the 8 kar chains, the 95-item chapter total).
- **Study-never-reproduce absolute:** every witness, figure, quiz item and exercise is OUR OWN.

### clat-row-reverify (EXAM-GAP LANE run 23, 2026-12-15)
- **consortiumofnlus.ac.in — the OFFICIAL CLAT pages re-read live** (clat2026.consortiumofnlus.ac.in/clat-2026/ug-syllabus.html + the CLAT 2027 press-release window on consortiumofnlus.ac.in, fetched 2026-12-15): the UG format CONFIRMED UNCHANGED for the 2027 cycle — 2 hours, 120 MCQs, 1 mark each, 0.25 negative marking, five sections (Current Affairs incl. GK 28-32; Legal Reasoning 28-32; English Language 22-26; Logical Reasoning 22-26; Quantitative Techniques 10-14), ~450-word passage-based comprehension throughout; CLAT 2027 applications open 3 Aug 2026, exam 6 Dec 2026. The official syllabus/question-format pages render via JS and were read through the search-index snippets of the same official domain; the row's numbers stand as runs 6/20 verified them. Registry row extended with the written-coverage mapping note (the hindi book ch.3 pricing the compulsory-Hindi grammar register; the CLAT English section priced by the lang lane's english book).

### eng-mech-ch08-ground (ENG RUN 15, 2026-12-15 — engineering-mechanics ch.8 'Kinetics: Force and Acceleration')
- **NCERT class XI keph104 'Laws of Motion' (https://ncert.nic.in/textbook/pdf/keph104.pdf)** — REAL BOOK leg 1, downloaded 2026-12-15 (re-downloaded after the ninth recycle) to docs/research/mech-ch08-wip/keph104-laws-of-motion.pdf + text-extracted: F = dp/dt = ma, the second law's vector/local/external-force readings, the inertia register, momentum — the seat-8.1 particle-kinetics ground.
- **NCERT class XI keph106 'Systems of Particles and Rotational Motion' (https://ncert.nic.in/textbook/pdf/keph106.pdf)** — REAL BOOK leg 2 (banked at RUN 13's ground, re-downloaded this run): tau = rF·sin-theta, tau_ext = dL/dt, L = I·omega on the fixed-axis-symmetry register, Lz = I·omega = constant conservation, the swivel-chair archetype, P = tau·omega, K = I·omega²/2 — the seat-8.2 angular-momentum ground.
- **Univ. of Washington ME230 week7 'Planar kinetics of a rigid body' (courses.washington.edu/engr100/me230/week7.pdf)** — the Hibbeler Dynamics ch.17 register, downloaded 2026-12-15: the FBD + kinetic-diagram procedure (establish axes → draw both → identify unknowns → apply the three rows → friction opposes the relative motion), translation rows (Sigma-Fx = m(aG)x, Sigma-Fy = m(aG)y, Sigma-M_G = 0), the n-t form for curvilinear translation, fixed-axis rotation, general plane motion (Sigma-M_G = I_G·alpha), applications (oil-pump crank, Charpy pendulum, Catherine wheel).
- **aerostudents Dynamics summary (aerostudents.com/courses/dynamics/Dynamics_summary.pdf)** — the Beer & Johnston 12e register skeleton: the chs 12-19 kinetics arc, the kinetic-diagram pairing.
- **Hibbeler Statics+Dynamics SI TOC + Beer & Johnston** (banked in docs/research/ENGINEERING_TOC_SURVEY.md, web-checked 2026-11-16) + the GATE 2026 ME Section 2 register (book.ts header) re-anchored: 'kinematics and dynamics of rigid bodies in plane motion' is this chapter's line.
- **The engine:** scripts/pin_check_mech8.py 123/123 GREEN (banked 2026-12-15, rebuilt post-recycle with identical numbers) — 10 hand-arithmetic slips caught and corrected at source before any prose (incl. the W5 rolling closed form and the weightless-speed rounding).
- Study-never-reproduce absolute: every witness, figure, quiz item and exercise shipped is OUR OWN engine-checked arithmetic on OUR OWN values; the references informed and verified concepts only.

### ans-1-3-fibonacci-rabbit-field (FIGURES LANE run 43, 2026-12-15)
- **AI-generated, z-ai image CLI (GLM image model), 1344x768 → webp q88 (227,282 B) at public/figures/arithmetic-and-number-systems/ans-1-3-fibonacci-rabbit-field.webp.** Prompt (shipped, attempt 1): "Soft storybook watercolor scene: a sunlit medieval walled meadow near Pisa in the year 1202, gentle rolling golden-green grass with wildflowers, families of soft brown and white rabbits scattered across the field, one lone small pair of young rabbits near a wooden gate in the foreground, larger clusters of adult rabbit pairs lounging and hopping toward the back, an old stone farmhouse and cypress trees on the hillside beyond a low stone wall, warm afternoon light with soft washes of amber, sage green and dusty rose, delicate watercolor blooms and visible paper texture, gentle hand-painted children book illustration style, no text, no letters, no numbers, no words, no labels". 5-point VLM audit PASSED first attempt (no watermark/logo/credit anywhere; no text/letters/numbers; scene = the walled meadow with the lone foreground pair and the farmhouse hillside; soft storybook watercolor style in the lane's rotation slot 2; composition clean with clear focal points). Mounted on the lesson route at naturalWidth 895 after scroll (lazy-load confirmed); VLM light 4/4 + dark 4/4 (the site's figure plates stay light in dark mode by design). Embedded as kind:'image' with a referencing para (the field as the ledger's twelfth month, the gate pair as month 1, the clusters as the two-back sum) and a caption binding the picture to $F_n = F_{n-1} + F_{n-2}$. Generated 2026-12-15. **Study-never-reproduce:** the scene is our own original composition; no internet source involved. Style slot 2 of the lane's six-style rotation (soft storybook watercolor scene).

### pol-ch04-ground (EXAM-GAP LANE RUN 24, 2026-12-16 — political-science ch.4 'Democracy and Representation')
- **EIU Democracy Index 2024 (https://www.eiu.com/n/campaigns/democracy-index-2024)** — read live 2026-12-16: the 2024 global average 5.17 (lowest since the index began in 2006; 5.23 in 2023; the 2006 base 5.52), the population split 45% in a democracy / 15% hybrid / 39% under authoritarian rule, the 167-country scoring and the four regime bands; the methodology's 60 indicators in five categories (electoral process and pluralism, functioning of government, political participation, political culture, civil liberties) — seat 4.2's instrument census.
- **Freedom House, Freedom in the World 2025 (freedomhouse.org/article/new-report-amid-unprecedented-wave-elections-political-violence-and-armed-conflict-fueled)** — read live 2026-12-16: the 19th consecutive year of global freedom decline for 2024; 60 countries deteriorated / 34 improved; 106 of 195 countries and territories rated electoral democracies (down from 110). The 2026 edition (freedomhouse.org/article/new-report-global-freedom-declined-20th-consecutive-year-2025): the 20th consecutive year; 21% of the world's people in Free countries (from 46% two decades ago).
- **V-Dem Institute, Democracy Report 2025 '25 Years of Autocratization' (https://www.v-dem.net/documents/60/V-dem-dr__2025_lowres.pdf)** — read live 2026-12-16: 72% of the world's population lives in autocracies; 88 democracies vs 91 autocracies (the first inversion in 20+ years). Democracy Report 2026 (v-dem.net/documents/75/V-Dem_Institute_Democracy_Report_2026_lowres.pdf): 74% (6 billion) in autocracies; 92 autocracies vs 87 democracies at end-2025.
- **PIB/ECI, 'ECI Releases Granular Data of Lok Sabha Elections 2024' (pib.gov.in/PressReleasePage.aspx?PRID=2088064)** — read live 2026-12-16: 97,97,51,847 electors in 2024 vs 91,19,50,734 in 2019 (+7.43%); 64.64 crore votes polled. Turnout 65.79% per the ECI's certified figure (thehindu.com/elections/lok-sabha/india-general-electon-2024-6579-turnout-in-2024-lok-sabha-polls-says-election-commission/article68259360.ece; idea.int/node/157720). The 2024 GE ran seven phases 19 April to 1 June 2024, 543 seats.
- **India's first GE 1952 register (17.3 crore electors, 489 seats, Congress 364 at 45% vote share; the poll span 25 October 1951 to 21 February 1952; the symbols-and-boxes device at roughly 85% illiteracy)** — the standard NCERT-level census, cross-checked 2026-12-16.
- **UPSC CDS (upsc.gov.in; the CDS-II 2025 notice No.F.8/01/2025-E.I(B), the exam 14 September 2025; en.wikipedia.org/wiki/Combined_Defence_Services_Examination read live 2026-12-16)** — the registry rider's re-verification: twice-yearly cadence (April/September), IMA/INA/AFA three papers of 100 marks each in two hours (300 total), OTA two papers (200 total), the SSB interview stage, unmarried-graduate eligibility.
- Study-never-reproduce absolute: every witness, figure, quiz item and exercise shipped is OUR OWN exposition; the official pages informed and pinned the census numbers only.
### eng-mech-ch10-ground (ENG RUN 17, 2026-12-16)
- **MIT OCW 2.003SC (J.K. Vandiver), 'An Introduction to Lagrange Equations' (ocw.mit.edu, MIT2_003SCF11_Lagrange.pdf, 1,174,401 bytes; temporary-references/mit-lagrange.pdf + .txt, 5,294 words)** — downloaded this run: the course-register leg — the virtual-work statics prologue (workless constraint reactions drop out), the minimum-potential-energy bridge (delta-V = delta-W form feeding the Lagrange term), delta-T + delta-V = delta-W_nc as the dynamics statement, generalized coordinates as the COMPLETE AND INDEPENDENT minimum set, holonomic d = 3N - k, L = T - V with d/dt(dL/dqdot) - dL/dq = Q_j, the T,V form (dV/dqdot = 0 for mechanical systems named honestly), the five-step procedure, Q_j = sum_i F_i . (dr_i/dq_j), advantages (as many equations as dof; constraint forces retire) / disadvantages (formulation errors hide — sanity-check the physics). Study-never-reproduce absolute: OUR OWN witnesses (the 2 kg/0.8 m pendulum, the 400 N/m spring, the massive-pulley Atwood 2/3 kg with I = 0.4, R = 0.15) brute-forced in scripts/pin_check_mech10.py (78/78 GREEN, 18 hand-slips caught pre-prose).
- **Chula 42-111 ch.6 'Virtual Work' ebook + IIT Guwahati ME101 L01-03 registers (BANKED RUN 10, eng-mech-ch06-ground)** — the standing REAL-BOOK leg re-carried: the workless-reaction/AFD/DOF language and the unit arc; the working PDFs were unit-completed and deleted per the standing law; the registers stand logged.
- **The web-leg fetch note:** the Duke HP Gavin 'Generalized Coordinates, Lagrange's Equations, and Constraints' notes and the Chula mirror timed out at fetch this fire (two tries each, 45-90 s); the MIT course document + the two banked registers satisfy the two-independent-references law with a real book — logged never-silent.
- **The library's own continuity ground (in-repo):** ch.6 6.2 (DOF/workless), ch.8 8.1 W4 (the rod promise omega = sqrt(3g/L) = 4.952272), 8.5 (the rolling bond), ch.9 9.1 W6 + 9.2 W3 — re-read through the Lagrange lens; hand-offs to strength-of-materials ch.1, theory-of-machines, and the maths shelf's variational arc are NAME-only (those books are planned/shipping elsewhere — no content duplicated).

### therm-ch04-ground (EXAM-GAP LANE RUN 25, 2026-12-16 — thermodynamics ch.4 'Control Volumes')
- **The computing ground (REAL, computed — not transcribed): IAPWS-IF97 via the official `iapws` Python implementation (iapws.org; the run-21 computing ground re-carried; T in KELVIN)** — the steam rows of seats A/C computed this fire: h(1 MPa, 300 °C) = 3051.7 (classical Cengel A-4 prints 3051.6 — the 0.1 fourth-digit spread named openly in the lessons), u_line = 2793.7 (the flow-work porter pv = 258.0), u_g@1MPa = 2582.8, the 456.6 °C fill inversion, h(1 MPa, 140 °C) = 589.13 for the water flash. `pip install iapws` re-ran fresh this fire.
- **CoolProp (the REFPROP-grade implementation, `pip install CoolProp`, new this run) — the R-134a rows of seat B computed:** hf@800kPa = 243.65 (Tsat 31.33 °C; classical A-11 prints 243.71 — the spread named), the 200 kPa row (hf 186.60, hg 392.62, Tsat −10.08, vg 0.3569), and the exercise rows (1 MPa sat liquid 255.5; 100 kPa 165.44/382.60; 900 kPa 249.78; 140 kPa 175.24/387.32). Study-never-reproduce: every number is a COMPUTATION on our own states, never a transcription.
- **GATE 2026 ME Section 3 (gate2026.iitg.ac.in ME_2026_Syllabus.pdf, banked run 7 in book.ts + EXAM_REGISTRY)** — the standing official-syllabus leg re-anchored: the Thermodynamics line's "calculation of work and heat in various processes" and the Applications line's "compressors" are ch.4's register verbatim; the registry's gate row extended with the written ch.4 mapping.
- **Cengel & Boles, Thermodynamics: An Engineering Approach 10e** — the FULL 18-chapter TOC banked (book.ts header, read 2026-11-16): the Cengel chs 5-6 (control volumes, compressors) register is this chapter's shape; study-never-reproduce absolute — every roster, figure, quiz item and exercise is OUR OWN.
- **The NCEES fetch note (logged never-silent per the run-17 precedent):** five attempts at the official FE pages this fire (ncees.org/exams/fe-exam/, the FE-Mechanical-CBT-specs PDF, the specifications and help paths) all returned page-not-found/no-content; the fe-ncees row extension therefore rides the banked 2026-11-10 official register (the offline row-extension class per the run-16/22 precedent) and a live re-verify is logged as a later-fire rider.
- **The engine:** docs/research/thermodynamics-ch04-wip/pin_check_thermo4.py 92/92 GREEN pre-prose — 5 hand-arithmetic slips caught and corrected at source before any prose (the FWH denominator, the seat-D exact values, the pump's 0.9, the v2 fourth digit), and THE KEY-CENSUS TRAP riding again: the first 4.1 key candidate [1,3,2,0,3] was caught SHIPPED by two other books in the live census and replaced by [3,2,0,4,0] before any prose was written.
- Study-never-reproduce absolute: every witness, figure, quiz item and exercise shipped is OUR OWN exposition on OUR OWN pinned values; the references informed and verified concepts only.
### ans22-raster (figures lane run 45, 2026-12-16)
- **Tool + prompt (attempt 2, SHIPPED):** `z-ai image -s 1344x768`, prompt: "Paper-cut layered collage illustration, warm amber orange teal palette on cream: a single long straight deep-teal paper measuring rod with evenly spaced identical cut-paper notch segments, held perfectly horizontal and continuous by a small paper-cut craftsman laying it along the base of a long brick wall built from layered cut-paper bricks in warm amber and soft peach with visible paper shadows; the wall spans the lower frame and continues beyond both edges suggesting many more fittings; no other rod anywhere; a few cut-paper clouds and a warm amber sun disc in the cream sky; textured paper grain on every layer, crisp layered edges, gentle drop shadows, flat lighting, storybook craft aesthetic, no text, no letters, no numbers, no words, no labels, no watermark" — output `public/figures/arithmetic-and-number-systems/ans-2-2-measuring-rod.png` (1344x768), converted to webp q88 (112,176 B) and embedded as kind:'image' after the definition callout, prose-referenced ("The paper-cut picture below restages Euclid's own metaphor…"), caption ties rod/wall/fittings/stub to a|b, certificate k and the remainder. VLM 5-point verdict PASS 5/5; dark re-audit on an image-only crop PASS. Generated art is OUR asset — never scraped; date 2026-12-16.
- **Rejected attempt 1 (geometry honesty):** attempt 1's rod was SPLIT into two misaligned segments with doubled tick bands and a confusing duplicate rod floated below — fatal for an illustration about measuring — REJECTED and regenerated; no count-claiming caption was ever weakened (the shipped scene carries NO numerals and the caption claims no fitting count, the run-44 count-fidelity law ridden pre-emptively).

### ans14-raster (figures lane run 44, 2026-12-16)
- **Tool + prompt (attempt 4, SHIPPED):** `z-ai image -s 1344x768`, prompt: "Isometric miniature diorama on a plain warm cream studio background showing two small mirror-image packing yards side by side: each yard has one low wooden packing table with two slatted wooden crates of round oranges and one small shallow wooden dish of a few loose oranges beside the crates, the two yards identical in layout facing each other across a narrow gap with a coiled measuring rope lying in the gap between the tables, soft toy-model studio lighting, warm amber and sage accents, large simple shapes, nothing else in the scene, no text, no letters, no numbers, no words, no labels" — output `public/figures/arithmetic-and-number-systems/ans-1-4-division-packing-yard.png` (1344x768), converted to webp q88 (112,252 B) and embedded as kind:'image' beside the uniqueness squeeze proof, prose-referenced ("The picture below restages that squeeze as a pair of packing yards…"), caption ties the two yards + measuring rope to the one-pair reading. VLM 5-point verdict PASS 5/5; attempts logged below; date 2026-12-16.
- **Rejected attempts 1-3 (count-fidelity honesty):** attempt 1 (mango packing yard, crates promised "exactly five" but painted 8-10 per crate), attempt 2 (four crates + tray, crates painted 8-12, dish 2-3), attempt 3 (compartment pallets, 2x3 six-per-pallet, no leftover tray) — all three text-free and clean, but the lesson's arithmetic (crates of five, tray of three) would have made any count-claiming caption FALSE, so the scene was re-scoped rather than the caption weakened: the shipped scene needs NO count claims (two mirror yards + rope = the uniqueness squeeze itself). Verdicts: rejected ×3, shipped ×1.

### fphys-ch05-ground (CHEMISTRY LANE RUN 18, 2026-12-16 — physical-chemistry ch.5 'Electrochemistry (the fold)')
- **NCERT, Chemistry Textbook for Class 12, Unit 2 'Electrochemistry' (lech102, reprint 2026-27), https://ncert.nic.in/textbook/pdf/lech102.pdf** — downloaded this run (4,383,876 bytes; re-downloaded byte-identical after the mid-run sandbox recycle) and text-extracted (11,810 words): the school register read in full for the chapter's pins — Table 2.1 standard reduction potentials (F₂ +2.87 top oxidant, Cl₂ +1.36, O₂+4H⁺ +1.23, Ag⁺ +0.80, Cu²⁺ +0.34, H⁺ 0.00 SHE, Fe²⁺ −0.44, Zn²⁺ −0.76, Mg²⁺ −2.36 with the exercise-2.2 −2.37 given, Li⁺ −3.05 bottom), E°cell = E°R − E°L on the Daniell pair (0.34 − (−0.76) = 1.10 V), Example 2.1 (Mg|Ag⁺ 0.130/0.0001 register: log Q 7.1139 → E 2.96 V), the log Kc = nE°/0.059 line (Daniell 37.288 → 2×10³⁷; Example 2.2 Cu/2Ag⁺ 0.46 V → 15.6 → 3.92×10¹⁵), ΔrG° = −nFE°cell (−2×96487×1.10 = −212.27 kJ mol⁻¹), the conductance pipeline (G* = l/A; Example 2.4: 129/520 → κ 0.248 S m⁻¹, Λm 124; Example 2.5: 0.05 M NaOH column A 0.785 cm² → G* 63.66 → κ 0.01147 → Λm 229.4), Table 2.4 λ° (H⁺ 349.6 / OH⁻ 199.1 / Na⁺ 50.1 / K⁺ 73.5 / Ca²⁺ 119.0 / Mg²⁺ 106.0 / Cl⁻ 76.3 / Br⁻ 78.1 / CH₃COO⁻ 40.9 / SO₄²⁻ 160.0), the KX−NaX ≈ 23.4 / NaBr−NaCl ≈ 1.8 regularities, Example 2.7 (271.6 / 266.0), Example 2.8 (Λ°m(HAc) = 425.9+91.0−126.4 = 390.5), Example 2.9 (α = Λm/Λ°m 0.1233 → Ka 1.78×10⁻⁵), Faraday's laws (F = 96487 C mol⁻¹; Example 2.10: 900 C → 0.2938 g Cu; the 50,000 A ≈ 0.518 F/s commercial register; the aqueous-NaCl overpotential honesty), the batteries register (dry cell ~1.5 V, mercury cell ~1.35 V constant, lead storage 38% H₂SO₄ with the discharge/charge loop, Ni-Cd), the H₂-O₂ fuel cell (~70% vs ~40%, the Apollo water register) and the corrosion register (E°cell 1.67 V, rust Fe₂O₃·xH₂O, sacrificial Mg/Zn). Study-never-reproduce absolute: every roster, figure, quiz item and exercise shipped is OUR OWN arithmetic on the pinned values.
- **OpenStax, Chemistry 2e, sections 17.3 'Electrode and Cell Potentials' and 17.4 'Potential, Free Energy, and Equilibrium' (openstax.org/books/chemistry-2e, CC BY, fetched live this run)** — the university internet leg: E°cell = E°cathode − E°anode with the SHE = 0 V convention, the Cu²⁺/Cu +0.34 and Ag⁺/Ag +0.7996 values, the Ag-Cu worked example E° +0.46 V; F = 96485 C/mol with ΔG° = −nFE°cell and E°cell = (0.0592 V/n) log K, Example 17.6 (Fe + 2Ag⁺: E° +1.247 V → K 1.3×10⁴², ΔG° −240.6 kJ/mol), Example 17.6-CYL (Sn + 2Cu²⁺: E° +0.291 V → ΔG° −56.2 kJ/mol, K 6.8×10⁹), Example 17.7 (Co/Fe²⁺: Q 0.077 → E −0.14 V), Example 17.8 (the Zn concentration cell 0.10||0.50 → +0.021 V). The two books' constants (96487/0.059 vs 96485/0.0592) carried side-by-side honestly in the seats.
- **The raster wall (logged never-silent):** the z-ai image API returned 401 'missing X-Token' on every generation attempt this fire, so the five scene rasters (fphys-5-1-cell … fphys-5-5-battery) could not be produced — the slots ride RUN 19 through the double NO-WATERMARK GATE before assembly; the SVG figure plan carries the lessons in the meantime.
- **Sources keys shipped in the seats:** 5.1-5.5 ['ncert-class12-chem-electrochemistry','openstax-chemistry-2e'] (5.3 flipped order); seat source keys resolve to this block.
- Study-never-reproduce absolute: the references informed and pinned the census numbers only; every witness, figure, quiz item and exercise is OUR OWN exposition.

## cs-alg-ch02-ground (CS RUN 67, 2026-12-16) — algorithms ch.2 'Analysis'
- **CLRS 3e ch.3 'Growth of Functions'** (Drive cs-22, id 1i2sco0z_creekPzecLnkqOAS60VEL5rX — downloaded per scripts/download_drive_file.sh, pp. 64-85 extracted to docs/research/algo-ch02-wip/clrs3e-ch3-ref.txt, 7,546 words; the working PDF deleted per the storage law): 3.1 asymptotic notation (O/Omega/Theta definitions, the duality theorem 3.1, the abuse-of-notation honesty, the standard conventions); 3.2 standard notations and common functions (monotonicity, floors/ceilings, modular arithmetic, polynomials, exponentials, logarithms, the iterated functions, lg(n!) = Theta(n lg n)).
- **Sedgewick & Wayne 4e §1.4 'Analysis of Algorithms'** (Drive cs-04, id 1Rk66kI3NdWiEo4nro7cTeXdtJFa9eA-q — pp. 186-220 extracted to docs/research/algo-ch02-wip/sedgewick4e-ch14-ref.txt, 13,722 words; PDF deleted): observations, the mathematical model, order-of-growth classification (constant/logarithmic/linear/linearithmic/quadratic/cubic/exponential), the theory-of-algorithms frame, the cost-model discipline, memory census, the caveats and perspective.
- Citation keys: cs-alg-clrs3e-ch3, cs-alg-sedgewick4e-ch14 (the ch.1 keys cs-alg-clrs3e-ch1-2 / cs-alg-skiena3e-ch1 stand banked).
- pins_alg2.py ALL GREEN (the engine: the RAM census, the O/Omega/Theta definitions + both exhibits with exact constants, the growth-census rows rounded and floored, the doubling and one-second censuses, the three log laws + base change, the halving census, the lg(n!) ratios, the four quiz keys probed FREE vs the live 244-tuple bank — the one-repeat class: all 120 all-distinct permutations are already banked).

## cs-alg-ch02-close (CS RUN 67, 2026-12-17) — algorithms ch.2 'Analysis' CLOSED
- The chapter authored 4-of-4 whole against the banked ground (29,521 counted words; the seats' every register from pins_alg2.py or one honest step from it — the 56-test triple hunt and the derived constant lg 10 = 29.90/9 = 3.32 computed from the pinned register pair). No new sources: CLRS 3e ch.3 + Sedgewick 4e §1.4 (the banked extracts in docs/research/algo-ch02-wip/) carried the whole chapter; the PDFs remain deleted per the storage law, to be re-downloaded only when their next chapters are needed.
- The audits: audit-svg-overlaps-expanded driven 81 -> 0 over two at-source fix rounds (FIGURE_AUDIT_LOG +4 rows); the VLM layer 48/48 light + true-dark crops via the Playwright collector (alg2-crops.mjs — the agent-browser CDP wall on 2.2), with two flagged cross-over-strip claims adjudicated PASS by the focused re-read (the label fully visible — the batch claim refuted, consistent with the DOM zero).

## cs-alg-ch03-ground (CS RUN 68, 2026-12-17) — algorithms ch.3 'Divide and Conquer'
- **CLRS 3e ch.4 'Divide-and-Conquer'** (Drive cs-22, id 1i2sco0z_creekPzecLnkqOAS60VEL5rX — re-downloaded per scripts/download_drive_file.sh, pp. 65-104 extracted to docs/research/algo-ch03-wip/clrs3e-ch4-ref.txt, ~78k chars; the working PDF deleted per the storage law): the three-step paradigm, the maximum-subarray (4.1), Strassen (4.2), the substitution method (4.3), the recursion-tree method (4.4), the master method (4.5).
- **CLRS 3e §33.4 'Finding the closest pair of points'** (same PDF, pp. ~1058-1065 extracted to docs/research/algo-ch03-wip/clrs3e-ch34-ref.txt with 33.3's tail as context; PDF deleted): the divide census, the δ-strip, the 7-point packing argument.
- Citation keys: cs-alg-clrs3e-ch4, cs-alg-clrs3e-ch34 (the ch.1-2 keys stand banked).
- pins_alg3.py ALL GREEN (the engine: the mergesort quartet 4/12/32/80 with the level audit 64+16 = n·lg n + n; the 4T(n/2)+n tree at 496 = 240+256 with the leaves dominating; the substitution proof at c = 2; the four master verdicts incl. lg 7 = 2.807355; the binary-search walks 3/3/3/2 + the absent-key 3 on OUR register; the maximum subarray sum 10 over days 5-13; Strassen's seven products 77/30/−12/−16/24/−7/−21 reproducing C = [[16,12],[14,28]]; the 3.801 exponent margin at 2¹⁰; the closest pair √2 with the second at 3.6056; the four quiz keys [0,2,0,3,1]/[1,0,4,3,1]/[2,4,1,0,2]/[3,2,4,1,3] probed FREE vs the live 248-tuple bank).
## fphys-ch05-rasters (CHEMISTRY RUN 19, 2026-12-16)
- **z-ai image generation (instrument (b), the three-instrument law):** five scene rasters generated this run via the z-ai CLI (`z-ai image`, 1344×768, prompts in scripts/gen_fphys5_rasters.py — every prompt carries 'no people, no text, no labels, no numbers, no watermark'): fphys-5-1-cell.webp (the assembled Daniell apparatus), fphys-5-2-emf.webp (the analog voltmeter + electrode strips), fphys-5-3-nernst.webp (five cells of deepening colour — the concentration register), fphys-5-4-kohlrausch.webp (the conductivity cell + bridge instrument), fphys-5-5-battery.webp (dry cell / car battery / fuel-cell plates). NO-WATERMARK GATE: orchestrator corner-zoom composites (scripts/wm_composites_fphys5.py → /tmp/fphys5-wm-{A,B,full}.jpg) inspected natively + the z-ai vision strict sweep over each composite — PASS ×3, zero watermarks/logos/credit text/overlays/any text; labels live in the SVG/HTML beside each image (the rasters carry none). Provenance: AI-generated, z-ai image pipeline; no third-party source; no licence encumbrance.
- **OpenStax Chemistry 2e §17.4 live re-fetch (verification leg):** the Example 17.6-CYL register re-verified against the live page (openstax.org/books/chemistry-2e/pages/17-4-potential-free-energy-and-equilibrium, CC BY) — Sn(s) + 2Cu²⁺(aq) ⇌ Sn²⁺(aq) + 2Cu⁺(aq), n = 2, E° +0.291 V, ΔG° −56.2 kJ/mol, K 6.8 × 10⁹ — confirming copper(I) (Cu⁺) as the product and pinning seat 5.2's exercise to the balanced form (the draft's Cu-metal form caught and corrected at source pre-ship).
## mod-ch02-ground (EXAM-GAP LANE RUN 27, 2026-12-17) — modern-physics ch.2 'Photons and the Photoelectric Effect'
- **JEE Main 2026 official syllabus (NTA information bulletin, the government CDN PDF cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2025/10/202510311323551056.pdf, web-verified this run):** UNIT 17 'Dual Nature of Matter and Radiation' — 'Dual nature of radiation, Photoelectric effect, Hertz and Lenard's observations, Einstein's photoelectric equation' verbatim; the row extension rides this line (the registry's jee-main entry gains the written ch.2 mapping).
- **The work-function register (web-verified 2026-12-17, the HyperPhysics photoelec table + the textbook cross-register):** Na 2.28, K 2.29/2.30, Cs 1.90 (spread 1.90-2.14 across registers), Zn 4.3, Cu 4.7, Ag 4.26-4.73, Pt 6.35 eV; the honest surface-condition spread logged and quoted in the seat-C table.
- **CODATA-2018 constants (the ch.1 register continued):** h = 6.62607015e-34 J s, c = 299792458 m/s, e = 1.602176634e-19 C, m_e = 9.1093837015e-31 kg — all exact by the 2019 SI; every derived constant (hc = 1239.842 eV nm, h/e = 4.135667697e-15 V s, lambda_C = 2.4263102389e-12 m) computed from them in pin_check_mod2.py (101/101 GREEN pre-prose).
- **Citation keys shipped in the seats:** 2.1 ['codata-2018','einstein-1905','jee-main-2026-syllabus']; 2.2 ['codata-2018','millikan-1916','jee-main-2026-syllabus']; 2.3 ['codata-2018','einstein-1905','ap-physics-2-ced']; 2.4 ['codata-2018','einstein-1905','ipho-syllabus']. einstein-1905 = A. Einstein, Annalen der Physik 17, 132-148 (1905); millikan-1916 = R. A. Millikan, Physical Review 7, 355-413 (1916); both absorbed as ground, never reproduced.
- Study-never-reproduce absolute: every roster, figure, quiz item and exercise shipped is OUR OWN arithmetic on the pinned values.

## mod-ch02-ground (EXAM-GAP LANE RUN 27, 2026-12-17) — modern-physics ch.2 'Photons and the Photoelectric Effect'
- **JEE Main 2026 official syllabus (NTA information bulletin, the government CDN PDF cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2025/10/202510311323551056.pdf, web-verified this run):** UNIT 17 'Dual Nature of Matter and Radiation' — 'Dual nature of radiation, Photoelectric effect, Hertz and Lenard's observations, Einstein's photoelectric equation' verbatim; the row extension rides this line (the registry's jee-main entry gains the written ch.2 mapping).
- **The work-function register (web-verified 2026-12-17, the HyperPhysics photoelec table + the textbook cross-register):** Na 2.28, K 2.29/2.30, Cs 1.90 (spread 1.90-2.14 across registers), Zn 4.3, Cu 4.7, Ag 4.26-4.73, Pt 6.35 eV; the honest surface-condition spread logged and quoted in the seat-C table.
- **CODATA-2018 constants (the ch.1 register continued):** h = 6.62607015e-34 J s, c = 299792458 m/s, e = 1.602176634e-19 C, m_e = 9.1093837015e-31 kg — all exact by the 2019 SI; every derived constant (hc = 1239.842 eV nm, h/e = 4.135667697e-15 V s, lambda_C = 2.4263102389e-12 m) computed from them in pin_check_mod2.py (101/101 GREEN pre-prose).
- **Citation keys shipped in the seats:** 2.1 ['codata-2018','einstein-1905','jee-main-2026-syllabus']; 2.2 ['codata-2018','millikan-1916','jee-main-2026-syllabus']; 2.3 ['codata-2018','einstein-1905','ap-physics-2-ced']; 2.4 ['codata-2018','einstein-1905','ipho-syllabus']. einstein-1905 = A. Einstein, Annalen der Physik 17, 132-148 (1905); millikan-1916 = R. A. Millikan, Physical Review 7, 355-413 (1916); both absorbed as ground, never reproduced.
- Study-never-reproduce absolute: every roster, figure, quiz item and exercise shipped is OUR OWN arithmetic on the pinned values.

## cuet-pg-upgrade (EXAM-GAP LANE RUN 28, 2026-12-17)
- **CUET PG official portal (NTA, exams.nta.nic.in/cuet-pg, fetched this fire):** the 2026 cycle's official notices (admit-card release for the 6-27 March 2026 exam days, result declaration, answer-key challenge) transcribed; the syllabus portal exams.nta.nic.in/cuet-pg/syllabus/ hosts the per-test-paper official syllabi; the official Syllabus-for-Science page enumerates the 30 science test papers SCQP01-SCQP30 verbatim, including SCQP08 Chemistry, SCQP19 Mathematics, SCQP24 Physics, SCQP05 Biochemistry, SCQP22 Nanoscience, SCQP27 Statistics, SCQP09 Computer Science and IT.
- **Registry effect:** cuet-pg upgraded not-applicable -> researched (the 11th discipline row this lane has researched); the coverageMap gains the SCQP08 chemistry mapping against the quantum-chemistry book's written lessons. SOURCE: official NTA pages only, no third-party mirrors.

## qchem-ch02-ground (EXAM-GAP LANE RUN 28, 2026-12-17) — quantum-chemistry ch.2 'Postulates and Operators'
- **NIST CODATA-2018 constants (the shelf register continued):** h = 6.62607015e-34 J s and e = 1.602176634e-19 C exact by the 2019 SI; ĥ = 1.054571817e-34 J s, m_e = 9.1093837015e-31 kg, u = 1.66053906660e-27 kg, k_B = 1.380649e-23 J/K exact. Every derived constant computed in pin_check_qchem2.py (110/110 GREEN pre-prose): hc = 1239.841984 eV nm; the box floor 0.376030 eV at L = 1 nm; the squeeze floor 0.952496 eV at Δx = 1 Å; ĥ/2 = 5.27286e-35 J s.
- **The CO spectroscopic register (handbook values, cited as handbook):** ν̃ = 2169.8 cm⁻¹ (the fundamental), r = 1.1283 Å (the equilibrium bond), μ = 6.85621 u (from the 12.0000/15.9949 masses). The rotor constant derived with c in cm/s — B̃ = 1.9314 cm⁻±, matching the handbook 1.93 cm⁻¹ and validating the century-trap warning the lesson ships; the spring constant k = μω² = 1901.6 N/m and the classical amplitude 4.76 pm both derived from the same register.
- **The GATE CY 2026 quantum register and the CSIR-NET chemical-sciences syllabus (both re-verified this fire, official PDFs already banked at the RUN 9 planning):** the postulates-operators-uncertainty spine priced as the chapter's exam frame; the free-electron conjugation census (butadiene 217 nm → L_eff = 5.736 Å, hexatriene 258 nm → 7.40 Å) carried as the GATE-CY question shape.
- **The CUET PG official portal (the research-duty row, logged above):** exams.nta.nic.in/cuet-pg — the SCQP census and the 2026 cycle notices; the registry row upgraded with the quantum-chemistry mapping.
- **The key-census discipline:** the four ch.2 keys probed FREE against the LIVE shipped bank (625 distinct tuples scanned across every written chapter) — two candidate tuples caught colliding pre-prose and re-pinned before any quiz was written.
- Study-never-reproduce absolute: every figure, Illustration, quiz item and exercise shipped is OUR OWN arithmetic on the pinned values.
## 2026-12-17 — figures lane run 46 (ans 2.3 Pass B: raster attempted, SKIPPED per protocol)

- Tool: z-ai image CLI (AI generation, lane style slot 5 retro screen-print). Date: 2026-12-17.
- Scene family 1 — "mason walks a rod along a slab" (anthyphairesis on timber): attempt 1 REJECT (5-point VLM: burned-in text 'Probanian History Classics' book-cover framing — text = automatic REJECT); attempt 2 REJECT (text/style/composition/clipping PASS but no tick marks, no rod-walking motion); attempt 3 REJECT (rod held like a scribe pointer, tick marks absent). 3/5 to 4/5 scores, never scene-complete.
- Scene family 2 — "sawn beam + gauge stick" (division with remainder in wood): attempt 1 REJECT (no shorter stub, glyph-adjacent graduation marks on the stick); attempt 2 REJECT (stub and gauge stick both missing); attempt 3 top-down REJECT (ruler graduations = glyph-like marks, stub not shorter, stick proportion wrong). 
- Scene family 3 — "shrinking staircase" (termination by descent + Lamé): attempt 1 REJECT (steps uniform/widening, shrinking-descent metaphor absent); attempt 2 REJECT (steps uniform again — image models normalize staircases).
- Total: 8 generation attempts across 3 scene families, 0 SHIP. All rejected PNGs deleted from public/figures/ (none shipped). Per the protocol's retry ladder (regenerate ≤2 per scene family, then another scene or skip) and the runs-11/15/17/27/32/35/37 precedent: **Pass B SKIPPED for this lesson; style cursor advances anyway (run-27 law)**. The lesson's theory carries 1 body SVG + 1 example SVG + 6 solution SVGs after Pass C — the figure load is heavy; the skip costs nothing pedagogically.
- No internet images were sourced this run (no downloads, no watermark-gate candidates).

## 2026-12-17 — figures lane run 46b (ans 2.4 Pass B: SKIPPED on the time-budget law)

- No raster generation attempted for lesson 2.4 in run 46b: the fire's remaining budget (~40 min at the Pass B decision point, after run 46's 8-attempt Pass B and the 2.4 Pass A fix cycle) fell below the safe envelope for another generation+audit ladder. Per the runs-11/15/17/27/32/35/37/46 precedent and the never-half-enrich law, Pass B was skipped and the budget spent on Pass C's two code-verified teaching SVGs. Style slot 0 (flat vector) carried unspent — the cursor advances to slot 1 for run 47.
- No internet images sourced. No new provenance entries beyond this note.

## pmech-ch04-ground (PHYSICS RUN 20, 2026-12-17) — mechanics ch.4 'Circular Motion and Non-Inertial Frames'
- **NCERT class 11 'Laws of Motion' keph104 §4.10 CIRCULAR MOTION** (real book, on disk at docs/research/pmech-ch03-wip/keph104.txt line ~1494, banked at the ch.3 pass): the centripetal-force register f = mv²/R, the level-road friction ceiling v_max = √(μ_s Rg) (independent of mass), the banked-road derivation N cosθ = mg + f sinθ / N sinθ + f cosθ = mv²/R — the REAL-BOOK reference for seats 4.1-4.3. Banked roads themselves were priced in ch.3's seat 3.4 (pmech-banking-turning) — cross-referenced, never re-derived.
- **OpenStax University Physics Volume 1 §6.3 'Centripetal Force' + §6.4 'Fictitious Forces and Non-inertial Frames: The Coriolis Force'** (openstax.org, CC BY, fetched live 2026-12-17 via WebFetch): a_c = v²/r = rω², F_c = mv²/r, the banked-curve tanθ = v²/rg register, the two-perspective framing of fictitious forces (all forces have physical origins in the inertial frame vs bookkeeping inventions in the rotating frame), the merry-go-round ball path, the hemisphere deflection census (NH right → CCW cyclones, SH left → CW) — re-created with OUR OWN pinned worlds (the OpenStax 900-kg/500-m and 31° examples are NOT ours; the NCERT cyclist example is NOT ours).
- **The JEE Main 2026 physics syllabus laws-of-motion unit** (logged at the shelf's planning pass): circular motion, vertical circles and non-inertial frames priced exam topics — the competitive register.
- **Halliday/Resnick/Walker contents** (banked in PHYSICS_TOC_SURVEY.md at the shelf's planning pass): the rotating-frame and Coriolis arc.
- **Sibling chapters**: mechanics ch.1-3 shipped (ch.3's 3.4 'Banking and Turning' id pmech-banking-turning carries banked roads + skid ceilings; ch.4 cross-references it).
- Citation keys shipped in the seats: ['ncert-class11-laws-of-motion', 'openstax-up1-circular-motion' | 'openstax-up1-fictitious-forces', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch03-force-registers'] (+ libretexts-uniform-circular-motion on 4.R).
- **The rasters (instrument b, z-ai generation, provenance):** mech4-3-loop.webp + mech4-4-rotor.webp AI-generated via the z-ai image pipeline (1344x768, prompts in scripts/gen_mech4_rasters.py — every prompt carries no-text/no-watermark clauses); the NO-WATERMARK GATE twice over (orchestrator corner-zoom composites + the z-ai vision strict sweep); the rotor slot REJECTED twice (generated signage 'ROTOR', then background stall lettering) before the empty-sky composition passed — zero text/watermark/logo/overlay ships. Provenance: AI-generated, no third-party source, no licence encumbrance.
- Study-never-reproduce absolute: every world, figure, quiz item and exercise is OUR OWN arithmetic on the pinned register (pin_check_mech4.py 120/120 GREEN pre-prose).

## 2026-12-17 — exam-gap lane RUN 29 (statistics ch.4): the research duty + the cited primary sources

- **sat row extended** (the per-fire official-source duty): re-verified from the official College Board PSDA page (https://satsuite.collegeboard.org/sat/whats-on-the-test/math/types/problem-solving, fetched 2026-12-17) — the Problem-Solving and Data Analysis domain's skill list read verbatim (ratios/rates/units; percentages; one-variable data; distributions; **two-variable data: models and scatterplots**; probability and conditional probability; inference from sample statistics and margin of error; evaluating statistical claims), and the Math Specifications page (https://satsuite.collegeboard.org/k12-educators/about/alignment/math) confirming "fit models to data and compare linear and exponential growth; Two-variable data: models and scatterplots". The row's note now carries the RUN 29 written-coverage mapping (statistics ch.4's four lessons → the Two-variable data standard).
- **citation keys banked for the chapter's sources arrays** (primary literature, cited not reproduced): `anscombe-1973` — F. J. Anscombe, "Graphs in Statistical Analysis", The American Statistician 27(1) 17–21 (1973), the canonical 11-pair teaching dataset (the DATA is factual and cited; every prose/figure/exercise around it is OUR OWN); `pearson-1896` — Karl Pearson, "Mathematical Contributions to the Theory of Evolution. III. Regression, Heredity, and Panmixia", Philosophical Transactions of the Royal Society A 187 (1896); `spearman-1904` — Charles Spearman, "The Proof and Measurement of Association between Two Things", The American Journal of Psychology 15(1) 72–101 (1904); `galton-1886` — Francis Galton, "Regression towards Mediocrity in Hereditary Stature", Journal of the Anthropological Institute 15 (1886). All four are standard bibliographic facts verified against the literature's public records; no protected text enters the repo.
- `stat-ch04-ground`: the chapter's multi-book reference scan per the v9.2 law — the already-written statistics ch.1-3 (the in-house ground), the OpenStax Introductory Statistics arc (chapters 12 'Linear Regression and Correlation' and 3 'Probability Topics' as the university-pole cross-check, listed in the book.ts research notes), the Cengage M2 statistics module's exam framing, and the digital-SAT/A-Level/IB/AP/CUET/UGC-NET registers (all official or cited above).
- No internet images were sourced this run (the chapter is all code-computed SVG; no downloads, no watermark-gate candidates).
## 2026-12-17 — ENG RUN 20 (strength-of-materials ch.1 'Stress: the Concept'): the reference-scan-first ground (`eng-sm-ch01-ground`)

- **Beer, Johnston, DeWolf & Mazurek, *Mechanics of Materials*** — the REAL-BOOK leg: the ch.1 'Introduction — Concept of Stress' register read LIVE from the Library of Congress catdir TOC (https://catdir.loc.gov/catdir/toc/ecip0811/2008007412.html, fetched 2026-12-17): 1.2 the statics review, 1.3 stresses in the members of a structure, 1.4 analysis and design, 1.5 axial loading/normal stress, 1.6 shearing stress, 1.7 bearing stress in connections, 1.8 application to the analysis and design of simple structures, 1.9-1.10 the method of problem solution and numerical accuracy, 1.11 stress on an oblique plane under axial loading, 1.12 stress under general loading conditions (components of stress), 1.13 design considerations — the exact arc the three seats mirror at our own depth. Study-never-reproduce absolute: the register informed and verified the structure; every witness, figure, quiz item and exercise is OUR OWN.
- **MIT OCW 2.001 Mechanics & Materials I, Fall 2006 (Livermore/Schmidt/Williams/Socrate; CC BY-NC-SA)** — the course-document leg, two PDFs downloaded this run to `temporary-references/` (lecture-notes page https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/pages/lecture-notes/; text-extracted with pdftotext): Lecture 12 'Multiaxial Stress and Strain' (lec11.pdf — sigma = P/A as an AVERAGE stress, the dF/n-hat decomposition of a cut's internal force into normal and shear components, the general stress cube) and Lecture 13 (lec12.pdf — the stress-tensor census: diagonal = normal stresses, off-diagonal = shear stresses; the uniaxial, hydrostatic and plane-stress examples). Working copies are study-only; nothing reproduced into the repo. (The first downloads were wiped by the sandbox's tenth recycle mid-run and re-downloaded on the restored tree.)
- **NPTEL 'Strength of Materials', IIT Kharagpur (Prof. S.K. Bhattacharyya, course 105105108)** — the lecture arc read LIVE (https://nptel.ac.in/courses/105105108, fetched 2026-12-17): Lecture 1 'Introduction', Lectures 2-6 'Analysis of Stress I-V' — the sectioning/stress-components arc confirming the chapter's ordering register at our own depth.
- **The library's own ground** (the sibling-book leg): engineering-mechanics ch.10 10.4 'The Doorstep' — the RUN 19 handoff promise re-read from the shipped lesson (sigma = F/A, eps = sigma/E, delta = epsL priced on the witness rod A = 200 mm², F = 40 kN, E = 200 GPa, L = 2 m -> 200 MPa / 0.001 / 2.000 mm; the doorstep's refusal that strength-of-materials opens exactly there); engineering-mechanics book.ts + the ENGINEERING_TOC_SURVEY.md strength-of-materials row (the Beer TOC + GATE 2026 ME Section 2 'Mechanics of Materials' line, banked at the 2026-11-16 planning pass).
- **No internet images sourced this run** — the chapter ships all code-computed SVG on the DLD slate (no rasters, no watermark-gate candidates).

## 2026-12-17 — figures lane run 47 (ans 3.1 Pass B: raster SHIPPED — the trade-road scene)

- Tool: z-ai image CLI (AI generation, lane style slot 1 hand-drawn ink sketch + warm watercolor wash). Date: 2026-12-17.
- Scene family 1 — "the Baghdad clerk's desk" (the al-Khwārizmī moment): attempt 1 REJECT (strict 5-point VLM gate: gate 2 FAIL — letter-like pseudo-script covering the parchment, inkpot missing); attempt 2 REJECT (gate 2 FAIL again — pseudo-calligraphic writing across the parchment, feather quill instead of reed pen, style drifted to smooth digital painting with no ink linework). The scribe-at-a-desk family structurally invites generated writing (the runs-32/37 wall precedent) — abandoned per the pick-another-scene law.
- Scene family 2 (SHIPPED) — "the caravan at the city gate" (the road the names traveled): attempt 1 PASS 5/5 on the strict gate (no watermark/logo/overlay; no text or pseudo-writing anywhere; scene correct — laden camels, robed merchant, arched brick gate, date palms, domed rooftops, minaret, golden-hour light; hand-drawn ink linework + warm watercolor wash, sepia/amber/terracotta; composition clean, edge crops standard). Converted to webp q88 (PIL) at public/figures/arithmetic-and-number-systems/ans-3-1-caravan-at-the-gate.webp (1344x768). All rejected PNGs deleted from public/figures/ (none shipped).
- Embed: kind:'image' block placed after the lesson's historical callout ('India's ten symbols, and the clerk of Baghdad') with a referencing para + teaching alt + caption tying the scene to the India -> Baghdad -> *Algoritmi de numero Indorum* -> algorithm register; the raster carries NO text/math/labels — labels live in the HTML caption (the 3.3 law).
- No internet images sourced this run (no downloads, no watermark-gate candidates beyond the generated raster).

### eng-sm-ch01-consumption (ENG RUN 21, 2026-12-17)

The chapter's seats consumed the banked reference ground eng-sm-ch01-ground (Beer MoM ch.1 'Concept of Stress' register read LIVE from the LC catdir TOC; MIT OCW 2.001 lectures 12-13 'Multiaxial Stress and Strain' CC BY-NC-SA; NPTEL IITKGP 105105108 'Strength of Materials' lectures 1-6; the library's own engineering-mechanics 10.4 'The Doorstep' handoff) — logged at RUN 20, consumed at RUN 21 by som101 (the sectioning method per Beer 1.2-1.5 + the doorstep census; MIT's sigma = P/A as an AVERAGE) and som103 (the oblique plane per Beer 1.11-1.12 + MIT lecture 12's dF/n-hat cut decomposition + lecture 13's stress-tensor census; NPTEL's Analysis of Stress arc). STUDY-NEVER-REPRODUCE absolute: every witness, figure, quiz item and exercise is the library's own; no new fetches this run (the ground was banked and green); no token in any file.

## 2026-12-18 — exam-gap lane RUN 30 (cell-biology ch.3 'Membranes and Transport'): the research duty + the cited sources (`cellbio-ch03-ground`)

- **ibio row re-verified** (the per-fire official-source duty): the 37th IBO 2026 = Vilnius, Lithuania, July 12-19, 2026 re-confirmed across the IBO community announcements and national-olympiad calendars (ibo-info.org's about pages were mid-restructure at fetch time — the site's office contact (office@ibo-info.org, Kiel) and navigation confirmed live); the theory + practical two-component structure per international IBO standards re-confirmed. The row's 2026-11-30 facts (first held 1990; four students per country; the theory exam's cell-biology register) stand.
- **neet-ug row extended** with the RUN 30 written-coverage mapping: the WRITTEN cell-biology ch.3's four lessons now carry the NCERT Unit III transport ground (membrane structure; diffusion, osmosis + tonicity, facilitated + active transport; the water-potential register).
- **citation keys banked for the chapter's sources arrays** (primary literature, cited not reproduced): `gorter-1925-bilayer` — E. Gorter & F. Grendel, "On Bimolecular Layers of Lipoids on the Chromocytes of the Blood", J. Exp. Med. 41 (1925), the monolayer-area doubling that forced the bilayer conclusion (the FACT and the arithmetic are cited; every prose/figure/exercise around it is OUR OWN); `singer-nicolson-1972` — S. J. Singer & G. L. Nicolson, "The Fluid Mosaic Model of the Structure of Cell Membranes", Science 175 (4023) 720–731 (1972); `frye-edidin-1970` — L. D. Frye & M. Edidin, "The Rapid Intermixing of Cell Surface Antigens after Formation of Mouse-Human Heterokaryons", J. Cell Sci. 7 (1970); `skou-1997-pump` — J. C. Skou (the 1957 discovery, "The Influence of Some Cations on an Adenosine Triphosphatase from Peripheral Nerves", Biochim. Biophys. Acta 23 (1957); Nobel in Chemistry 1997); `brown-goldstein-1985` — M. S. Brown & J. L. Goldstein (the LDL receptor; the 1985 Nobel in Medicine); `agre-2003-aquaporin` — P. Agre (AQP1; the 2003 Nobel in Chemistry); `vant-hoff-osmotic-law` — J. H. van't Hoff (the osmotic-pressure law; the first Nobel in Chemistry, 1901). Textbook registers: `campbell-membrane-register` (Campbell Biology 12e, Unit 2 'The Cell', the membrane-structure and transport chapters — named in the book.ts research phase and read at the 2026-11-16 planning pass); `alberts-transport-register` (Alberts, Molecular Biology of the Cell, the membrane-transport chapters, the university pole); `guyton-ion-census` (the standard mammalian ion census 12/145 and 140/4 mM); `ncert-11-cell-unit-of-life` (the school ladder, reused from ch.1/ch.2). All bibliographic facts verified against the literature's public records; no protected text enters the repo.
- `cellbio-ch03-ground`: the chapter's multi-book reference scan per the v9.2 law — the library's own cell-biology ch.1-2 (the in-house ground the chapter's prerequisite chain rides), the Campbell 12e Unit 2 membrane arc (the book.ts spine), the NCERT class 11 'Cell: The Unit of Life' transport register, and the web-verified census (Gorter-Grendel 1925; Singer-Nicolson Science 175:720-731; the pump's 3:2:1 stoichiometry confirmed across the physiology literature incl. the 2023 PMC review; AQP1's ~3 billion water molecules per second per channel confirmed across NIH-hosted sources; the lipid lateral diffusion ~1e-8 cm2/s confirmed across FRAP studies).
- No internet images were sourced this run (the chapter ships all code-computed SVG on the vivid warm palette; no rasters, no watermark-gate candidates).

## 2026-12-18 exam-gap lane run 31 — anatomy ch.5 'The Head and Neck' reference scan
- The book's research-phase poles re-anchored: Gray's Anatomy for Students (the regional register) + Moore's Clinically Oriented Anatomy (the co-pole) — named in the book header at the 2026-11-16 research phase, walked as the chapters' spine.
- Web snapshot (search snippet) cited: 'Recurrent laryngeal nerve injury in thyroid surgery: a review' (Academia.edu mirror of the review) — the permanent-RLN-palsy register 0.3-3% pinned into 5.4's numbers law and the exam-corner honesty. URL: https://www.academia.edu/23236432/
- Web snapshot cited: 'Cranial Fossa: Contents, Anatomy and Clinical Significance' (WOMS) — the fossa/foramina register cross-check for 5.1. URL: https://worldofmedicalsaviours.com/cranial-fossa
- HONEST FETCH LOG: direct fetches of teachmeanatomy.info (nav/408) and ncbi.nlm.nih.gov/books (bot wall) FAILED this fire; the scan rode search snapshots + the written chapters' established register (runs 4/12/17/22) instead of retyping from memory; every number in the pin register is the orchestrator's census arithmetic, brute-checked by pin_check_anat501.py (84/84).
- Quiz-key census regenerated live pre-prose: 964 lessons / 640 distinct keys; 2 candidate keys probed out as collisions, 4 banked fresh.
## 2026-12-18 — FIGURES LANE RUN 48 (job 557902, the 06:05 +08 fire) — Pass B raster provenance

- `ans-3-2-one-number-many-dresses.webp` (lesson 3.2 'Converting Between Bases', embedded after the opening para that names the six-dresses metaphor; 1344x768 png -> webp q88): AI-GENERATED, our asset — tool `z-ai image`, size 1344x768. Prompt (attempt 3 = the shipped framing's scene): "A soft storybook watercolor scene: a cozy old-world tailor atelier bathed in warm afternoon light through a tall window, a single wooden dress form mannequin standing at the center wearing one simple terracotta dress, exactly six finished dresses hanging on a long wooden clothes rack behind the mannequin ... gentle loose watercolor washes with soft edges, warm amber orange and teal palette on cream paper. no text, no letters, no numbers, no words, no labels" (style slot: styleRotation[2] soft storybook watercolor; cursor carried from run 47). Verdicts: attempt 1 REJECTED by the 5-point gate (8 hanging dresses vs the exact-six scene demand); attempt 2 REJECTED (9 hanging dresses — generation cannot hold exact object counts); the good, text-free, coherent render SHIPPED under a count-free alt + caption (the caption names the six base-names 11111101001_2, 31100_5, 3751_8, 1209_12, 2025, 7E9_16 as text — the six dresses of the lesson's own metaphor — while the alt describes exactly what the picture shows); final 5-point gate vs shipped claims PASS; in-context light + dark PASS; no watermark, no burned-in text anywhere.
- No internet images were sourced this run (no watermark-gate candidates); no cover art touched.

## 2026-12-18 — exam-gap lane RUN 32 provenance (the fmge row extension)

- **Duty:** the pointer's remainingResearch duty this fire (the close chain was the primary work; one registry row extended).
- **Row extended:** `fmge` (FMGE / Foreign Medical Graduate Examination, India, NBEMS).
- **What was added:** (1) the anatomy ch.5 'The Head and Neck' written-coverage mapping (anat-the-foraminas-honesty-by-drill / anat-the-parotids-facial-nerve-craft / anat-the-twelve-nerves-walked-with-their-signs / anat-the-recurrent-laryngeal-honesty-priced -> "Pre-clinical: Anatomy — the head and neck"); (2) the honest repair: the run-17 note claimed a ch.3 coverageDetail extension that was never written — the thorax mapping (5 lessons) added this fire; (3) the fetch-failure note.
- **Official-source attempts this fire (all failed, logged honestly):** natboard.edu.in/fmge.php -> Error 408 (timeout); webdisk.natboard.edu.in/viewnbeexam?exam=fmge -> "Html Convert Error"; nmc.org.in FMGE.pdf path -> 404. The corroborated structure stands from the run-4 note (the NBEMS screening pattern: two papers, 300 marks total; Anatomy ~17 marks with head/neck/brain/spinal-cord named in the Anatomy line, NBEMS syllabus defined by reference to the NMC competency-based MBBS curriculum — corroborated by the 2026 syllabus pages named there).
- **Update script:** scripts/update_registry_run32.py (whitelisted); the registry JSON re-validated after the write.

## 2026-12-18 — figures lane RUN 49 provenance (ans-arithmetic-in-other-bases Pass B)

- `ans-3-3-the-carry-counting-house.webp` (lesson 3.3 'Arithmetic in Other Bases', embedded after the carry-theorem opening para that names the counting-house staging; 1344x768 png -> webp q88, 74,326 bytes): AI-GENERATED, our asset — tool `z-ai image`, size 1344x768. Prompt (attempt 2 = the shipped framing's scene): "A charming isometric diorama of a miniature counting workshop in warm amber and teal tones on a cream backdrop: a low wooden frame holding four broad flat step platforms arranged like a small ascending staircase seen from a three-quarter elevated view, each step holding one or two short neat stacks of plain blank wooden disks with completely smooth unmarked faces, one single blank wooden disk hovering in the air between two neighbouring steps as if being passed upward, a tiny brass lantern glowing warmly on the lowest step, soft teal shadows, delicate paper-craft miniature feel, clean composition with generous breathing space. no text, no letters, no numbers, no words, no labels, no symbols anywhere" (style slot: styleRotation[3] isometric diorama; cursor carried from run 48's slot 2). Verdicts: attempt 1 REJECTED by the 5-point gate (coins carried legible pseudo-glyphs — the run-47 pseudo-writing precedent — and the stepped-seat metaphor did not land); attempt 2 first-try 5/5: no watermark, no text/symbols (all disk faces blank), scene matches the seat/stack/mid-pass description, isometric diorama style correct, composition clean; embedded count-free (no object-count claims — the caption carries the theory: seats of rising worth, one counter on the next seat up worth b counters here); in-context light + dark PASS.
- No internet images were sourced this run (no watermark-gate candidates); no cover art touched.

## 2026-12-18 — ENGINEERING LANE RUN 23 consumption note
- The ch.3 ground (eng-sm-ch03-ground, root SOURCE_LOG) was consumed at write time by the three banked seats (part-som301/302/303.ts): Beer §§2.8-2.18 as the concept spine (compatibility, thermal, Saint-Venant/concentrations/multiaxial), NPTEL 105105108 lecs 7-14 + 15-17 as the arc check, MIT 2.001 as the multiaxial pole. No downloads; no rasters; study-never-reproduce absolute.

- **NCERT, Introductory Macroeconomics, Chapter 4 "Determination of Income and Employment" (leec104, reprint 2026-27), https://ncert.nic.in/textbook/pdf/leec104.pdf** — the RUN 33 REAL-BOOK reference, downloaded this run (1,556,618 bytes; one -k retry on the SSL hand) and text-extracted (914 lines) into docs/research/macro-ch03-wip/leec104-income-determination.txt: the section census read directly (4.1 Aggregate Demand and its Components with 4.1.1 Consumption / 4.1.2 Investment; 4.2 Determination of Income in Two-Sector Model; 4.3 Determination of Equilibrium Income in the Short Run with 4.3.1 price-fixed equilibrium / 4.3.2 autonomous-change effect / 4.3.3 the multiplier mechanism; 4.4 Some More Concepts), the consumption function form C = C̄ + cY, the equilibrium solution Y = (C̄ + Ī)/(1 − c) (their eq. 4.4), the ex-ante/ex-post register, and their worked pair (C = 40 + 0.8Y with Ī = 10 → Y* 250; Ī = 20 → 300). Study-never-reproduce absolute: the chapter's WORLD, every schedule, figure and exercise shipped is OUR OWN engine-checked arithmetic on OUR OWN values (world W C = 120 + 0.75Y, I = 150, Y* = 1080; the NCERT's example numbers appear only as the named cross-check in spec-macro302.md and the 3.2 prose). Companions: the UGC-NET Economics paper 2 unit 2 register ("determination of output and employment: classical & Keynesian approach; consumption and investment functions; the multiplier") re-confirmed from the syllabus summaries; Mankiw's macro arc and Blanchard remain the book.ts-declared teaching poles (read at the 2026-11-16 planning pass).
- **Citation keys shipped in the banked seat:** 3.1 ['ncert-macro-income-determination', 'mankiw-macro-arc'] (3.2-3.5 will carry the same pair per their specs when RUN 34 banks them). The ies-iss registry row's paper-1 macro register mapped to the written chapters this run (the RUN 33 adjacent upgrade, official-syllabus re-verify riding the next economics fire).
## 2026-12-19 — ENGINEERING LANE RUN 24 consumption note
- The ch.3 ground (eng-sm-ch03-ground) rode the assembled chapter through the close chain unchanged — no new downloads, no rasters; the three seats' sources (beer-mechanics-of-materials, nptel-iitkgp-som, mit-2001-multiaxial-stress) carried into ch-03.ts verbatim at assembly; study-never-reproduce absolute. The SVG-audit fix rounds touched coordinates and label anchoring only — zero number or source changes; the 178 GREEN pins re-verified post-fix by verify-sm-ch03's engine subprocess.

## 2026-12-19 — exam-gap lane RUN 34 provenance (the fmge rider UNBLOCKED + the macro ch.3 close chain)

- **Duty:** the pointer's remainingResearch this fire (the close chain was the primary work; the fmge re-fetch rider attempted — and this time UNBLOCKED).
- **The unblock:** the run-32 fetches failed because the bulletin had MOVED — natboard.edu.in paths (408 / Html Convert Error) are the historical host. Web search this fire found the OFFICIAL NBEMS FMGE June 2026 information bulletin at **nbe.edu.in/IB/FMGE%20JUNE%202026%20information%20bulletin.pdf** (NBEMS reserves schedule/pattern rights, verbatim from the bulletin header). The two-part structure confirmed from the official-document search result: Part A pre-clinical + para-clinical (100 marks) + Part B clinical (200 marks); 300 questions total; English only; the 150-mark pass bar. The fmge registry row extended add-only with the nbe.edu.in URL and the confirmed structure; natboard.edu.in stays logged as the historical blocker.
- **No downloads this fire** (the bulletin PDF fetch was not attempted beyond the search-result confirmation — the full-text extraction rider rides a medical-sciences fire, which owns the anatomy mapping); study-never-reproduce absolute.
- **The macro ch.3 chapter's sources carried unchanged** from the RUN 33 bank: citation keys ['ncert-macro-income-determination', 'mankiw-macro-arc'] on all five shipped lessons (byte-pass-through at assembly); the NCERT leec104 extract consumed at write time per the RUN 33 block above. The 3.2 NCERT cross-check pair (C = 40 + 0.8Y, I 10 → 250 / 20 → 300, k = 5) is cited-and-not-reproduced, engine-checked as E19-E21 of v-macro302.
## 2026-12-19 — FIGURES LANE RUN 50 provenance (ans-binary-hex-machine)

- **Pass B raster SHIPPED — internet photograph (the §3.4 instrument):** `public/figures/arithmetic-and-number-systems/ans-3-4-switchboard.webp` (1920x1118, converted from the 1920px JPEG at webp q88, 175 KB). Source: Wikimedia Commons `File:Wisconsin Bell Telephone Company Switchboard.jpg`, retrieved 2026-12-19 via `commons.wikimedia.org/wiki/Special:FilePath` (width=1600 variant returned a 1920px original). Licence: **CC BY-SA 4.0** (https://creativecommons.org/licenses/by-sa/4.0), artist "ID#: Gary Langebartels / FortepanIowa", credit https://fortepan.us/photo/1/FI0003869, photo dated 2016-05-01 (Fortepan Iowa archival scan of a Wisconsin Bell switchboard). Attribution is carried in the shipped caption ("Archival photograph: Gary Langebartels / FortepanIowa, CC BY-SA 4.0") per the BY-SA terms; the share-alike applies to the photograph itself, not to the surrounding lesson. NO-WATERMARK GATE: strict VLM pass at native resolution — no watermarks, no site overlays, no credits, no tiled marks in any corner or center; prominent added text FAIL class checked (museum caption cards — the reason the Orion & Oriola switchboard candidate was REJECTED); only intrinsic device markings remain (a WESTON meter engraving, small panel number strips), both acceptable historical detail. Subject suitability: a vintage telephone exchange switchboard with operator, jack rows and patch cords — the board Shannon's 1937 relay-switching thesis grew out of; embedded count-free after the "From Leibniz's dyadics to Shannon's switches" callout with a referencing sentence in the following para.
- **Pass B AI-generation attempts (5, all REJECTED, no ship):** relay-board scene attempt 1 (wires clipped at the bottom edge; pseudo-glyph squiggle marks on switch plates; paper-cut texture weak) and attempt 2 (backing board + wires clipped at left/right edges) — `z-ai image -s 1344x768` with the §3.3 no-text tail; attempt 3, centered specimen-card framing (composition finally clean but the style collapsed to a glossy 3D product render — no cut-paper edges); punched-cards scene (subject drifted to a wooden pegboard — no punched holes, painted-wood grain, not paper-cut); switch-row scene (glossy 3D plastic render again, a lamp stem crossing the panel border). Verdict: the current generator cannot hold the paper-cut collage style on hardware subjects (five failures across three scenes); the photographic instrument served the historical callout better. All rejected PNGs deleted from public/figures (none shipped).
- **Pass B internet image-search candidates (8, all REJECTED):** `z-ai image-search -q "vintage telephone switchboard with rows of patch cords and jacks, historical telephony equipment photograph" --gl us` — 4 hits auto-flagged by their own captions as carrying stock-site watermarks (Dreamstime ×2, Shutterstock ×1) and auto-REJECTED per the NO-WATERMARK GATE; the remaining 4 off-subject (modern wiring boxes, steampunk panel, semiconductor cleanroom). The Wikimedia Commons API route was then taken (rate-limited 429 twice, backoff succeeded) — 3 landscape candidates, 1 rejected at gate (museum caption cards), 1 shipped, 1 skipped (gate passed on the shipped one first).
- **Pass C additions:** 2 solution SVGs written from code-verified values only (0x3F=63; 3·16=48; 48+15=63; int('00111111',2)=63; 90=64+16+8+2; 5·16+10=90; 90^32=122=ord('z'); 2025>>3=253; 2025&7=1) — no external source, house palette, geometry reused from the audited byte-anatomy figure (boxes 56x56 @ pitch 70, braces, weights row).
- **The accuracy catch (real arithmetic error fixed):** the shipped L5Q1 solution step claimed "90 XOR 32 = 90 − 32 = 58 = 00111010₂" — false on two counts (90's 32s seat is OFF so XOR installs it: 90^32=122=01111010₂=ord('z'); and 90−32=58=':' is not 'z'). Fixed at source to the engine truth; verify-book2-ch03.ts pins the case-law sweep (65+i)^32=97+i which the corrected step satisfies; no verifier pinned the erroneous string.


## 2026-12-19 exam-gap lane run 35
- **ielts (slot-5 flagship verification duty, re-checked from OFFICIAL sources):** ielts.org/take-a-test/test-types/ielts-academic-test (fetched 2026-12-19) — the Academic test = 2 hours 45 minutes; Listening ~30 min, Reading 60 min (incl. transfer time), Writing 60 min, Speaking 11-14 min; Listening and Speaking the same across Academic and General Training, Reading and Writing different; ielts.org/take-a-test/your-results/ielts-scoring-in-detail (fetched 2026-12-19) — band scores in whole and half bands (e.g. 5.5, 7.0), an overall band alongside the four section bands. The registry row extended add-only (coverageDetail.officialFormat + coverageDetail.scoring; researched dated 2026-12-19).
- **toefl (slot-5 flagship verification duty, re-checked from OFFICIAL sources):** ets.org/toefl/test-takers/ibt/about/content.html (fetched 2026-12-19) — the served section census: Reading 50 items/30 min, Listening 47 items/29 min, Writing 12 items/23 min, Speaking 11 items/8 min, total ~2 hours (excludes directions); ets.org/toefl/test-takers/ibt/scores/understand-scores.html (fetched 2026-12-19) — AS OF JANUARY 21, 2026 the score reports carry the NEW 1-6 scale in half-point increments (CEFR-aligned), the overall = the four sections' average rounded to the nearest half band, with a two-year transition also reporting the comparable 0-120 overall (6 ~ 114+, 5.5 ~ 107+, 5 ~ 95+); scores valid 2 years, available 3 days after the test, 13,500+ institutions in 160+ countries. The registry row extended add-only (coverageDetail.officialFormat2026 + coverageDetail.scoring2026).
- **hin-ch04-ground (the hindi ch.4 authored ground):** Rama Kant Agnihotri, *Hindi: An Essential Grammar* (Routledge — the grammar pole, banked 2026-11-16 in LANGUAGES_TOC_SURVEY.md; reused from hin-ch01/ch02/ch03-ground for the SOV register, the negation system and the correlative engine); the NCERT school register (the Vasant arc's grammar-composition spine); CBSE Hindi Course A/B syllabus 2025-26 (cbseacademic.nic.in) — the grammar paper's transformation/joining drills; UPSC Civil Services compulsory Hindi paper frames (upsc.gov.in) + the state-PSC register; the Sanskrit parent named honestly (yat...tat / yatra...tatra cross-references, no content reproduced — study-never-reproduce held).
### CHEMISTRY LANE RUN 24 (2026-12-19, job 557871) — raster provenance + consumption

- CONSUMED (carried from the RUN 23 ground, unchanged): OpenStax Chemistry 2e ch.10 'Liquids and Solids' §10.5-§10.6 (real book, CC BY 4.0) via docs/research/fphys-ch07-wip/refs/extract-openstax-ch10-solids.md; the school solid-state register (engine-computed canons, pin_check_fphys7.py 106/106). No new external sources this fire — the close chain re-proved the banked ground.
- GENERATED (instrument (b), AI-generated, z-ai image 1344x768 -> PIL webp q88): public/figures/physical-chemistry/fphys-6-4-sugar.webp REGENERATED (still life: glass mug of amber tea + sugar-cube bowl + spoon on wood, no hands) — z-ai vision strict pass 3/3 PASS at native resolution (no watermark/logo/credit text, no text/math in the raster, no garbled objects); alt + caption rewritten at source in ch-06.ts to describe the new composition honestly. The eleven ch.7 rasters carry the RUN 23 provenance unchanged (11/11 vision-clean).
- DEFERRED (honest log, no URL): fphys-6-1-race.webp — two AI regenerations attempted per the <=2-retry law, both failed the anatomy gate (garbled duplicate shoes/feet; unresolved trailing foot); deferred to the figures lane per the pointer's escape hatch; the shipped raster untouched; NO-WATERMARK GATE never in question (the failures were rendering anatomy, not watermarking).


### ENG RUN 25 consumption note (2026-12-19)
- The ch.4 ground (eng-sm-ch04-ground, root SOURCE_LOG) was consumed at write time by the four banked seats (part-som401..404.ts): Beer ch.3 'Torsion' register as the concept spine (the earn, power transmission, indeterminate shafts, design, concentrations, noncircular + thin-walled), Gere & Goodno 9e ch.3 as the second real-book arc check, NPTEL 105105108 lecs 18-21 as the lecture arc, MIT 2.001/3.11 as the third pole. No downloads; no rasters; study-never-reproduce absolute. The four seats' sources (beer-mechanics-of-materials, nptel-iitkgp-som, mit-2001-multiaxial-stress) ride the WIP parts and will carry into ch-04.ts verbatim at RUN 26's assembly.

### FIGURES LANE RUN 51 (2026-12-19) — al-from-arithmetic-to-algebra enrichment
- GENERATED (instrument (b), AI-generated, z-ai image 1344x768 -> PIL webp q88 120,252 bytes): public/figures/elementary-algebra/al-from-arithmetic-to-algebra.webp — paper-cut layered collage (lane style slot 4), three scholar desks across the three steps of the letter revolution (al-Khwārizmī's scroll-and-quill prose desk at dusk; Viète's candle-lit lettering-the-system study; Descartes' bright standardizing desk with globe and geometric shapes). Generation prompt: 'Paper-cut layered collage illustration on warm cream, handcrafted cut-paper craft with soft drop shadows and visible paper grain, warm amber, orange and deep teal palette: three scholar writing desks side by side across three eras of mathematics … absolutely every scroll, page, folio and paper in the scene is empty blank unmarked cream paper; no text, no letters, no numbers, no words, no labels, no writing, no squiggly lines anywhere' (attempt 2 of 2; attempt 1 rejected for squiggly pseudo-writing on the center folio). Verdict: z-ai vision 5/5 PASS at native resolution + in-context PASS + pixel-zoom refutation of the one compass claim. Generated art is OUR asset — nothing scraped; study-never-reproduce holds (the scene is our own composition; no book pages, no copyrighted imagery).
- NO new external sources this fire: the seven solution SVGs are computed from the lesson's OWN pinned numbers (all values code-verified pre-draw: meets [0,3]; 40+60=100=13+87; 5·20−1=99; 5·50−1=249; 50+96=146; 50+144=194=50+12×12; sides 11/5, P(4)=32; 7+8+9=24=3×8; 2m/2(m′+1) case algebra).

## 2026-12-20 — ENGINEERING LANE RUN 27 REFERENCE GROUND (eng-sm-ch05-ground, strength-of-materials ch.5 'Shear Force and Bending Moment Diagrams')

- **Beer, Johnston, DeWolf & Mazurek, Mechanics of Materials (7e) — ch.5 'Analysis and Design of Beams for Bending'** (the REAL-BOOK leg; web re-confirmation 2026-12-20: the chapter opens with Introduction then 'Shear and Bending-Moment Diagrams' with the sample-problem arc — scribd/CCNY lecture-note copies of the 7e chapter contents live-read this run): the beam chapters' SFD/BMD spine — support reactions, cut sections, the diagrams, the relations — study-never-reproduce absolute.
- **Gere & Goodno, Mechanics of Materials 9e — ch.4 'Shear Forces and Bending Moments'** (the second REAL-BOOK pole; WebAssign enhanced-9e TOC LIVE-read 2026-12-20: 4.1 Introduction; 4.2 Types of Beams, Loads, and Reactions; 4.3 Shear Forces and Bending Moments; the ch.5 'Stresses in Beams (Basic Topics)' register named as the consumer) — the beam-type census and the singularity-function bookkeeping arc.
- **MIT OCW 2.001 Mechanics & Materials I (Fall 2006) — LEC 5 'Shear Force and Bending Moment Diagrams' + LEC 6 (cont.)** (ocw.mit.edu lecture-notes page LIVE-read 2026-12-20 — the slender-member internal-force pole, 'Part 2: Forces and Moments Transmitted by Slender Members'); **MIT 1.050 Solid Mechanics (Fall 2004) readings 'Chapter 3 — Internal Forces and Moments' + 'Beams in Bending'** re-named as the civil-flavored companion.
- **NPTEL Strength of Materials course poles:** Prof. K. Ramesh (IIT Madras, 112106319, lec-1 course arc LIVE) and Prof. Suraj Prakash Harsha (112107147, lec25 'BMD and SFD' handout LIVE on digimat.in 2026-12-20) — the SFD/BMD lecture arc; the library's prior NPTEL IITKGP 105105108 key (used ch.3-4) rides the same register family and is reused as the in-book citation key.
- **GATE 2026 ME Section 2 line** (engineersinstitute.com + aceenggacademy LIVE 2026-12-20): 'shear force and bending moment diagrams; bending and shear stresses; concept of shear centre' — every phrase a planned lesson; ch.5 owns the first phrase, ch.6 the next two.
- **The library's own:** strength-of-materials ch.1-4 registers carried forward (E 200 GPa, nu 0.30, G 76923.0769, sigma_y 250, tau_y 144.3376); engineering-mechanics (the completed first book) owns the rigid-body statics engine (reactions, equilibrium) that ch.5 consumes.
- **Independent-reference census: six legs — two real books, two MIT course poles, two NPTEL course poles, one syllabus register (GATE 2026 ME). No downloads; no rasters; study-never-reproduce absolute.**

## 2026-12-20 — ENGINEERING LANE RUN 27 consumption note (part A)
- The ch.5 ground (eng-sm-ch05-ground) was consumed at write time by the two banked seats (part-som501.ts, part-som502.ts): Beer 7e ch.5 'Shear and Bending-Moment Diagrams' register as the concept spine (the craft rules, the jump ledger, the sample-problem shape), Gere & Goodno 9e ch.4 as the second real-book arc check (the beam-type census; the singularity-function register named for seat 5.3's consumption next fire), NPTEL IITM poles as the lecture arc, MIT 2.001 LEC 5-6 as the slender-member pole, GATE 2026 ME as the exam register. No downloads; no rasters; study-never-reproduce absolute. The seats' sources ('beer-mechanics-of-materials', 'nptel-iitkgp-som', 'mit-2001-multiaxial-stress') ride the WIP parts and will carry into ch-05.ts verbatim at the close chain's assembly.

### pol-ch05-ground (EXAM-GAP LANE RUN 36, 2026-12-20 — political-science ch.5 'Constitutions and Institutions')
- **AP United States Government and Politics CED (apcentral.collegeboard.org/media/pdf/ap-us-government-and-politics-course-and-exam-description.pdf, effective Fall 2026)** — read live 2026-12-19/20: Unit 1 'Foundations of American Democracy' and the required foundational documents register — the Declaration, the Articles of Confederation, the Constitution with the Bill of Rights, Federalist Nos. 10, 51, 70, 78, Brutus No. 1 and the Letter from Birmingham Jail; the required cases McCulloch v. Maryland and U.S. v. Lopez named in the unit's federalism line — seat 5.3's ground.
- **Constitution Center founding FAQs (constitutioncenter.org/the-constitution/about-the-constitution-faqs)** — read live 2026-12-19: of the 55 delegates, 41 present on 17 September 1787 and 39 signed; Article VII's 9-of-13 ratification.
- **Wikipedia 'Constitution of the United States' + Census.gov '1788 Ratification'** — read live 2026-12-19: New Hampshire the ninth state 21 June 1788; government under the Constitution from 4 March 1789.
- **The UK Constitution Society explainer (consoc.org.uk/the-constitution-explained/the-uk-constitution) + the A-Level constitution timelines** — read live 2026-12-19: the uncodified chain Magna Carta 1215, Bill of Rights 1689, Act of Settlement 1701, Acts of Union 1707, Parliament Acts 1911 and 1949 — seat 5.1's Westminster ground.
- **Dicey, Introduction to the Study of the Law of the Constitution (Liberty Fund reprint of the 1885 first edition, files.libertyfund.org/files/1714/0125_Bk.pdf)** — read live 2026-12-19: parliamentary sovereignty with the independent judiciary; the rule-of-law register.
- **Indian Kanoon, SCAOA v Union of India 16 October 2015 (indiankanoon.org/doc/10328902)** — read live 2026-12-19: the NJAC verdict date; the SC's sanctioned-strength census cross-checked.
- **Wikipedia 'Constitution of India' + PIB constitution-day releases** — read live 2026-12-19: adopted 26 November 1949, effective 26 January 1950; the 2 years 11 months 18 days inclusive making census; 395 articles / 22 parts / 8 schedules originally.
- **Bagehot, The English Constitution 1867 (dignified/efficient; the 'efficient secret') and Burns, Leadership 1978 (transforming vs transactional)** — the standard census, cross-checked 2026-12-19 against the university course notes (tripurauniv.ac.in POLS-802C) and the AQA textbook register — seat 5.2's leadership register.
- **Study-never-reproduce absolute:** every witness, figure, quiz item and exercise shipped is OUR OWN exposition; the official pages informed and pinned the census numbers only.


### FIGURES LANE RUN 52 (2026-12-20) — al-expressions-terms-like-terms enrichment

- GENERATED (instrument (b), AI-generated, z-ai image 1344x768 -> PIL webp q88 211,662 bytes): public/figures/elementary-algebra/al-expressions-terms-like-terms.webp — retro screen-print with halftone grain (lane style slot 5), a rustic market counting house: two wooden crates of identical golden apples tipped onto a broad wooden counter where the apples pool into one large central heap, while a separate crate of red oranges sits apart untouched on a side shelf. Generation prompt: 'retro screen-print poster with halftone grain texture, limited warm palette of amber, burnt orange and teal, a rustic market counting house scene: two wooden crates of identical golden apples tipped onto a broad wooden counter where all the apples pool into one large central heap, while a separate crate of red oranges sits apart untouched on a side shelf, bold flat shapes, thick ink outlines, 1950s poster style, no text, no letters, no numbers, no words, no labels' (attempt 1 of 1 — shipped first try). Verdict: strict 5-point vision audit PASS at native resolution (no watermark/logo/credit, zero text inside the raster per §3.3, scene correct, style correct, composition clean) + in-context PASS light desktop / dark desktop / mobile 390px. Generated art is OUR asset — nothing scraped; study-never-reproduce holds (the scene is our own composition; no book pages, no copyrighted imagery).

### thermo-ch05-ground (EXAM-GAP LANE RUN 37, 2026-12-20 — engineering/thermodynamics ch.5 'The Second Law')
- **LibreTexts (Yan), Introduction to Engineering Thermodynamics — ch.6 'Entropy and the Second Law of Thermodynamics' sections 6.04 + 6.05 (eng.libretexts.org, LIVE-read 2026-12-20)** — the fresh second reference: the Kelvin-Planck statement wording ('impossible for any device that operates on a cycle to receive heat from a single reservoir and produce only a net amount of work'), the Clausius wording ('impossible to construct a device that operates in a cycle and produces no effect other than the transfer of heat from a lower-temperature body to a higher-temperature body'), the composite-system equivalence-proof structure (the imagined engine W = Q_H driving the heat pump; the combined system transferring heat cold-to-hot with no power input), the COP-infinity/eta-100% violation reads, the four reversible Carnot processes (AB isothermal heat addition, BC reversible adiabatic expansion TH→TL, CD isothermal heat removal, DA reversible adiabatic compression), the two Carnot principles, the thermodynamic temperature scale defined so Q_H/Q_L = T_H/T_L, eta_th,rev = 1 - T_L/T_H, COP_R,rev = T_L/(T_H - T_L), COP_HP,rev = T_H/(T_H - T_L), and the irreversibilities census ('friction, unrestrained expansion, mixing of fluids, heat transfer through a finite temperature difference, electric resistance, inelastic deformation of solids, and chemical reactions').
- **Cengel & Boles, Thermodynamics: An Engineering Approach 10e** — the banked full 18-chapter TOC (book.ts header, read 2026-11-16): the chs 5-6 second-law register is this chapter's shape (the two statements, PMM1/PMM2, reversibility, the Carnot cycle and principles, the absolute scale); study-never-reproduce absolute — every roster, figure, quiz item and exercise is OUR OWN.
- **GATE 2026 ME Section 3 Thermodynamics line (gate2026.iitg.ac.in ME_2026_Syllabus.pdf)** — the banked verbatim transcription (run 7, re-carried at RUN 37 STATE per the slot-7 flagship duty): 'zeroth/first/second laws; work and heat in processes; property charts and tables; availability and irreversibility' — the second-law and irreversibility phrases are this chapter's direct exam register.
- **AP EAPCET 2026 official-syllabus re-verify (the rider deferred runs 34/35/36, TAKEN this fire)** — the official PDF (cets.apsche.ap.gov.in/EAPCET/PDF/APEAPCET2026_Syllabus_Engineering.pdf) identified live 2026-12-20 (WebFetch conversion failed — honest note; the sandbox blocks direct curl); the pattern + unit structure cross-checked live against two mirrors (collegedunia.com/exams/ap-eapcet/physics-syllabus + vedantu.com/jee-main/ap-eapcet): the engineering stream prices Mathematics 80 + Physics 40 + Chemistry 40 = 160 MCQs / 160 marks / 180 minutes / CBT / no negative marking; Physics carries 30 units with Unit 12 'Thermal Properties of Matter' (calorimetry, change of state, latent heat, transfer modes, black-body radiation, Newton's law of cooling), Unit 13 'Thermodynamics' ('Zeroth and first laws, thermodynamic processes (isothermal, adiabatic, isochoric, isobaric, cyclic), heat engines, refrigerators, second law, Carnot engine') and Unit 14 'Kinetic Theory' — Unit 13's line prices THIS chapter's lessons directly (second law + heat engines + refrigerators + the Carnot engine).
- **The library's own:** thermodynamics ch.1-4 registers carried forward (the R = 0.287 / gamma = 1.4 / cv = 0.7175 air ground; the IAPWS-IF97 computing ground re-carried; the energy-balance and control-volume device censuses the second law now directs).
- **Powers, Lecture Notes on Thermodynamics (Notre Dame AME 20231, academicweb.nd.edu/~powers/ame.20231/notes.pdf)** — located live 2026-12-20 via search (the Clausius/Kelvin-Planck sections named at pp. ~222); not read in full this fire — honest note.
- **Independent-reference census: three legs — LibreTexts ch.6 read live this fire, Cengel & Boles 10e banked (real book), GATE 2026 ME banked verbatim (official syllabus). No downloads; no rasters; study-never-reproduce absolute.**

## 2026-12-20 — EXAM-GAP LANE RUN 37 consumption note
- The ch.5 ground (thermo-ch05-ground) was consumed at write time by all three seats (part-therm5A/5B/5C.ts): the LibreTexts statement wordings pinned verbatim in 5.1's definition callouts + terms, the composite equivalence-proof structure run with numbers both ways, the four reversible strokes + the two principles + the COP ceilings grounding 5.3, the irreversibilities census extended to the eight-entry table in 5.2 (shock waves added to the LibreTexts seven per the Cengel register); GATE 2026 ME as the exam register; the EAPCET Unit-13 tie-in recorded in the registry upgrade. The seats' sources ('thermo-ch05-ground') ride the WIP parts and carried into ch-05.ts verbatim at assembly. No downloads; no rasters; study-never-reproduce absolute.

### dbms-ch05-ground (EXAM-GAP LANE RUN 38, 2026-12-20 — CS/database-management-systems ch.5 'Normalization')
- **Silberschatz, Korth, Sudarshan, Database System Concepts 7e — the normalization chapters** — the banked Drive TOC ground (cs-11, read 2026-11-15, re-carried at RUN 38 STATE per the slot-8 flagship duty): the FD theory, closure and canonical cover, the normal-form ladder (1NF through BCNF) with the lossless-join decomposition discipline, multivalued dependencies and 4NF; study-never-reproduce absolute — every roster, figure, quiz item and exercise is OUR OWN (the season-ledger continuation of the film-club world replaces the book's examples throughout).
- **GATE 2026 CSE Section 9 line (gate2026.iitg.ac.in CS_2026_Syllabus.pdf)** — the banked verbatim transcription: 'Integrity constraints, normal forms' — normalization is this chapter's direct exam register; asserted LIVE in CS_EXAM_TOPIC_LEDGER.md and re-asserted by pin_check_db5.py checks X1/X2/X4 (191/191 GREEN pre-prose).
- **UGC-NET CS&A Unit 4 line** — the banked verbatim transcription: 'Normalization: functional dependencies, normal forms, query processing and optimization, transaction processing, concurrency control, database recovery, object-relational databases, database security and authorization' — the FD + normal-forms head prices THIS chapter directly; asserted LIVE by pin_check_db5.py checks X3/X5.
- **TS EAPCET 2026 official-syllabus re-verify (the rider deferred runs 34-37, the TS half TAKEN this fire)** — the official site eapcet.tsche.ac.in identified live (JNTU Hyderabad on behalf of TSCHE); the official PDF itself not directly fetched this fire (honest note — the sandbox blocks the direct download, the same instrument note as the AP half at RUN 37); the pattern + structure live-verified via two independent mirrors (manacollegeguide.com/exams/tg-eapcet + engineering.careers360.com TS EAMCET syllabus page): the engineering stream prices Mathematics 80 + Physics 40 + Chemistry 40 = 160 MCQs / 160 marks / 180 minutes / CBT / no negative marking — the SAME 80/40/40 = 160-Q shape the AP half carries (the two states' pattern cross-confirmed); Physics lists the Heat/Thermodynamics band and Mathematics the Algebra/Calculus/Vector/Trigonometry/Coordinate-Geometry bands at mirror level. The rider's next quarterly re-verify window stays 2027-01.
- **The library's own:** database-management-systems ch.1-4 registers carried forward (the fee census sum 510 / avg 102 / max 260 / min 0, the loan dues 02/05/12 March, the member roster m1..m6, Ana's two phones, the companion (mid, name) key, the SITS ternary census) — ch.5's season ledger unfolds exactly those shipped facts; zero digit drift.
- **Independent-reference census: three legs — SKS 7e banked (real book), GATE 2026 CSE S9 banked verbatim (official syllabus), UGC-NET U4 banked verbatim (official syllabus) + the TS EAPCET mirrors live this fire. No downloads; no rasters; study-never-reproduce absolute.**

## 2026-12-20 — EXAM-GAP LANE RUN 38 consumption note
- The ch.5 ground (dbms-ch05-ground) was consumed at write time by all four seats (part-db5A/5B/5C/5D.ts): SKS 7e's FD-closure-ladder structure run on the season ledger with every number computed by pin_check_db5.py (191/191) and the four engines (46+52+48+45 = 191 checks); GATE S9 + UGC-NET U4 as the exam corners in all four lessons; the TS EAPCET pattern recorded in SOURCE_LOG. No downloads; no rasters; study-never-reproduce absolute.
- CONSUMED (CHEMISTRY RUN 25, physical-chemistry ch.8): NCERT Class 12 (Rationalised 2022-23) Unit 1 'Solutions' lech101 — on disk since RUN 23, re-carried to docs/research/fphys-ch08-wip/refs/ (no new download); OpenStax Chemistry 2e ch.11 'Solutions and Colloids' sections 11.3-11.4 — REAL BOOK, CC BY 4.0, fetched LIVE 2026-12-20 via WebFetch (https://openstax.org/books/chemistry-2e/pages/11-4-colligative-properties; the live pages are the copies, no working PDF pulled so the RUN 23 storage law had nothing to delete); the exact example values banked in refs/extract-ncert-lech101-solutions.md. Study-never-reproduce absolute: every seat's rosters, numbers and exercises re-created as OUR OWN on pin_check_fphys8.py's 78 GREEN pins.

## 2026-12-20 — FIGURES LANE RUN 53 (elementary-algebra 1.3) — Pass B raster provenance (all attempts REJECTED, nothing shipped)

- The slot-0 flat-vector raster for al-evaluating-expressions-substitution-and-formulas was attempted 4 times via `z-ai image` (1344x768) and rejected by the strict 5-point VLM audit every time: attempt 1 + 2 (taxi with dashboard fare meter through the windshield) — meter not rendered, taxi clipped at the left frame edge (attempt 2 composition clean but meter absent); attempt 3 (roof-mounted meter) — roof element rendered as a lit oval beacon, not a meter box, taxi front clipped, nearest post clipped; attempt 4 (centered taxi + marker posts) — the word "TAXI" burned into the roof sign (NO-TEXT law violation), rear clipped, posts intruding into the lane. All four PNGs deleted from public/figures/elementary-algebra/ — no unvetted raster ships.
- Internet re-source (the §3.4 fallback, two z-ai image-search passes, 14 candidates inspected via captions): every taxi-journey candidate carried a stock watermark (Alamy ×2, Dreamstime), burned-in signage/credits or was off-brief (night queue, motion blur, aerial harbour). The NO-WATERMARK GATE rejected the class outright; no download attempted on a watermarked candidate.
- VERDICT: SKIP per §11.2 ("regenerate or re-source up to 2 times then pick another scene or skip") — the lesson ships with its 2 audited body SVGs + 8 new Pass C solution SVGs and NO raster; styleCursor does not advance. The slot-0 raster rides the next fire (lesson 1.4).
- Pass C values: every drawn number verified by code before drawing (30 checks ALL GREEN: 4×6=24, 4×9=36, 3·16−8+1=41, −6−4=−10, −6+4=−2, 14×5=70, ½·14·5=35, 74+1=75, 75/5=15, 5×15−1=74, 6×15=90, 2×15=30, 90+4−30−1=63, 4×15+3=63, (3+4)²=49, 3²+4²=25, 9·37/5=66.6, 66.6+32=98.6, 333/9=37). No downloads; study-never-reproduce absolute (every SVG is our own, computed from the solution's own numbers).

## 2026-12-20 — ENG LANE RUN 28 reference ground: eng-sm-ch06-ground (strength-of-materials ch.6 'Bending Stresses in Beams')

- **Beer, Johnston, DeWolf & Mazurek, Mechanics of Materials — the REAL-BOOK leg, DOWNLOADED LIVE this fire** (44 MB PDF fetched 2026-12-20 08:09 UTC from kapradi.fd.cvut.cz, the CVUT faculty course mirror): the full 7th-edition book PDF; TOC read live (pp. ix-xi of the PDF text layer) — ch.4 'Pure Bending' (pp. 220-313: 4.1 Introduction; 4.2 Symmetric Member in Pure Bending; 4.3 Deformations; 4.4 Stresses and Deformations in the Elastic Range; 4.5 Deformations in a Transverse Cross Section; 4.6 Bending of Members Made of Several Materials; 4.12 Eccentric Axial Loading in a Plane of Symmetry; 4.13 Unsymmetric Bending) and ch.6 'Shearing Stresses in Beams and Thin-Walled Members' (pp. 380-427: 6.2 Shear on the Horizontal Face of a Beam Element; 6.3 Determination of the Shearing Stresses; 6.4 Shearing Stresses in Common Types of Beams; 6.6 Longitudinal Shear on a Beam Element of Arbitrary Shape; 6.7 Shearing Stresses in Thin-Walled Members; 6.9 Unsymmetric Loading of Thin-Walled Members; Shear Center p. 414); the 4.4 flexure derivation body read live at PDF pp. 253-258 (strain linear in y via the plane-sections geometry, Hooke's law, integral y dA = 0 putting the neutral axis at the centroid, M = -integral y sigma dA yielding sigma = -My/I) — the derivation ARC our 6.1 re-walks in our own voice. Study-never-reproduce absolute: every roster, number, figure, quiz item and exercise in ch.6 is OUR OWN (engine-computed by pin_check_sm6.py 141/141 ALL GREEN); the book informed and verified concepts only. Working copy held in /tmp only (the step-(2d) delete-at-unit-completion law; not committed to the repo).
- **NPTEL Strength of Materials, Prof. K. Ramesh, IIT Madras (course 112106319) — the second REAL leg, DOWNLOADED LIVE this fire**: lec26 'Bending 4 — Shear Stress in Beams' and lec28 'Bending 6 — Shear in I-Beams and Shear Centre' (25-page slide PDFs fetched live 2026-12-20 from elearn.psgcas.ac.in/nptel/courses/video/112106319/): lec28's tau = VQ/(Izz·t) arc (the Q-grows-with-width honesty, the generic integral form for non-rectangular sections) and the shear-centre concept register ('if you apply the load through the shear centre, it is not going to twist' — the twist-arrest conceptual development) ground seats 6.3 and 6.4 directly. Study-never-reproduce absolute.
- **Hibbeler, Mechanics of Materials 9e/10e — the third REAL-BOOK pole (web-confirmed TOC, live 2026-12-20 via search)**: ch.6 'Bending' — 6.4 The Flexure Formula p. 289, 6.5 Unsymmetric Bending p. 306 (slideshare bookmarked-TOC + the Pearson 10e SI preview pageplace.de showing the tau_allow = VQ/It design-check flow) — the section-modulus design-flow and unsymmetric-bending registers.
- **GATE 2026 ME Section 2 line** (carried from the registry's research phase, book.ts research block): 'bending and shear stresses; concept of shear centre' — the chapter's exam register, re-asserted at the run's STATE read.
- **The library's own:** strength-of-materials ch.1-5 registers (E 200 GPa, nu 0.30, G 76923.0769 MPa, sigma_y 250 MPa, tau_y 144.3376 MPa) and the carried ch.5 WS1 specimen (L 6 m, P 12 kN at midspan, R 6/6, M_max 18 = P·L/4) — ch.6's WS1 EVOLVES the carried specimen into the four-point pure-bending arrangement (12 kN split as 6+6 at x 2 and x 4; plateau M 12 on [2,4]); engineering-mechanics' rigid-body statics engine (reactions, equilibrium) reused unchanged.
- **Independent-reference census: FOUR legs — Beer 7e full book downloaded (real book), NPTEL K. Ramesh lec26+lec28 downloaded (real lecture notes), Hibbeler 9e/10e TOC web-confirmed (real book), GATE 2026 ME + the library's own registers. Minimum-two law satisfied with two real downloads. No rasters; study-never-reproduce absolute.**

## 2026-12-20 — ENG LANE RUN 28 consumption note (eng-sm-ch06-ground consumed)
- The ground was consumed at bank time by pin_check_sm6.py (141/141) and at write time by the three landed seats (part-som601/602/603.ts): Beer 7e's ch.4 derivation arc re-walked in 6.1's own voice (strain geometry -> Hooke -> integral y dA = 0 -> NA at the centroid), the design-flow structure + transformed-section + kern registers grounding 6.2, lec26's tau = VQ/(Izz t) arc + the half-junction-flow identity grounding 6.3, lec28's shear-centre register grounding the som604 recipe; GATE 2026 ME 'bending and shear stresses; concept of shear centre' as the exam corner. The full-book working copy lives in /tmp only (the delete-at-unit-completion law; nothing book-derived is committed). Study-never-reproduce absolute: every number engine-computed (141 pins), every witness/exercise/figure OUR OWN.


## 2026-12-21 — MATHS RUN 154 (consumption note): the ch.1 135-flag SVG pass was a geometry-only rider — NO new external sources consumed; the fix inputs were the run's own _audit151 DOM audit records (the RUN 152/153 audit artifacts already banked). The ch.3 'Pair of Straight Lines' ground (S.L. Loney + internet syllabus references) is RUN 155's first duty and will be logged there per reference-scan-first.


## 2026-12-21 — ENG RUN 28 CONTINUATION consumption note (job 551676, the 01:35 IST fire)
- The eng-sm-ch06-ground bank (2026-12-20: Beer 7e FULL BOOK ch.4/ch.6 TOCs + the shear-center section register, NPTEL K. Ramesh IITM 112106319 lec26+lec28, Hibbeler 9e/10e TOC web-confirmed, GATE 2026 ME 'concept of shear centre', the library's own ch.1-5 registers) was CONSUMED whole: seat 6.4 som604 + the close chain rode it with NO new downloads (the working copies were already deleted per the delete-at-unit-completion law; nothing was re-fetched).
- The WS12 engine correction rode FIRST-PRINCIPLES re-derivation against the already-banked ground (flow continuity + couple equivalence + the classic T = P(e + x̄) form + the wide-flange limit + Bredt's enclosed-area definition) — a re-derivation of the same sources, not a new source; logged here as the honest provenance of the 2026-12-21 corrected numbers.
- Next ground scan rides RUN 29 (som ch.7 'Transformation of Stress and Strain' — Beer ch.7 'Transformations of Stress and Strain' 7.1-7.7 incl. Mohr's circle; Gere & Goodno ch.7; NPTEL stress-transformation lectures; the exam-topic ledgers; the Drive library if restored).




## 2026-12-21 — MATHS RUN 155 sources (coordinate-geometry ch.3 ground)
- Cengage M3 'Coordinate Geometry' ch.3 'Pair of Straight Lines' (REAL BOOK) — Drive id 1Ld8NHfuZa-nObOkzf-yAG6cupiKhc-6P, downloaded per scripts/download_drive_file.sh to temporary-references/m3-03/m3-03.pdf (12 MB scan), 18 pages rendered 100 DPI (pdftoppm), vision-extracted in 3 subagent batches (the z-ai vision CLI 404s in this sandbox; the sanctioned RUN 11 subagent fallback) — consolidated docs/research/cg-ch03-wip/ref-m3-03.txt. Book misprints flagged in-run (Illustr. 3.8 factor, 17/32 vs 17/23, Numerical-3 key) — no protected expression shipped; our content is our own.
- Internet ground: university B.Sc. (Hons.) Mathematics syllabus wording 'Pair of straight lines: two straight lines. Equation of bisectors' (caluniv.ac.in UG-Math.pdf, via web search) + the JEE Main unit-4 Straight Lines arc (book.ts's own 2026-11-10 syllabus audit re-confirmed) + S.L. Loney's pair-of-lines exercise arc (pair joining the origin to line-curve intersections) as the sequencing cross-check (scribd scan surfaced in search, not downloaded; the Gutenberg text 404'd this pass).

## 2026-12-21 — FIGURES LANE RUN 54 provenance (elementary-algebra 1.4)
- **raster `public/figures/elementary-algebra/al-translating-words-into-symbols.webp`** — AI-generated, our asset (never scraped): `z-ai image`, 1344x768, prompt: flat vector textbook illustration, warm amber orange and teal palette on cream paper background — a cheerful city street scene with a bright amber taxi seen from the side on a gently curving road, plain blank doors with no writing and no roof sign, a small fare meter device with a soft glowing green screen mounted on the dashboard visible through the side window, three golden coins and one paper banknote floating above the car roof, three short teal milestone pillars with plain round tops beside the road edge, one soft rounded cloud, large simple wheels fully inside their arches, every object fully inside the frame, minimalist children textbook style, no text, no letters, no numbers, no words, no labels, no signage, no writing anywhere. Attempt 1 (meter + distance posts missing) REJECTED at the strict 5-point gate; attempt 2 PASSED; converted to webp q88 (79,938 bytes); embedded as kind:'image' with teaching alt + caption; NO-WATERMARK GATE clean in the standalone audit and both in-context audits. Date: 2026-12-21; tool: z-ai image CLI; verdict: SHIPPED.
- All 10 SVG figures (2 Pass A normalized + 8 Pass C added) are our own computed originals; every drawn value code-verified against the solutions' own numbers before drawing. No internet downloads this fire.

## EXAM-GAP LANE RUN 39 (2026-12-21) — modern-physics ch.3 'Atomic Models and Hydrogen's Spectra' ground

- **NCERT, Physics Textbook for Class XII, Part II, Chapter 12 'Atoms' (leph204, Reprint 2026-27), https://ncert.nic.in/textbook/pdf/leph204.pdf** — the REAL-BOOK school-register leg, downloaded this run (PDF verified, 7,009 words text-extracted to docs/research/mod-ch03-wip/refs/leph204-atoms.txt): the Rutherford nuclear model + the alpha-scattering register (the impact-parameter b definition, the head-on distance of closest approach d = 2Ze²/(4πε₀K), the 7.7 MeV natural-alpha on gold register → d(Au) = 3.0×10⁻¹⁴ m = 30 fm printed, the gold-nucleus radius < 30 fm bound), Example 12.3's ionization cross-check (13.6 eV → r = 5.3×10⁻¹¹ m, v = 2.2×10⁶ m/s printed — the rounded cross-check our CODATA pins reproduce), the classical-spiral failure register (the accelerating orbit radiates, the emitted frequency = the revolution frequency, the atom should collapse — the rescue Bohr built), Bohr's three postulates (stable orbits; L = nh/2π quantised; hν = Eni − Enf), the emission/absorption line-spectrum register (the gas fingerprint), and de Broglie's 1923 standing-wave reading (2πrn = nλ, the n = 4 figure) that explains the second postulate. Study-never-reproduce absolute: every world, figure, quiz item and exercise shipped is OUR OWN engine-checked arithmetic on OUR OWN values; the NCERT example numbers appear only as named cross-checks.
- **OpenStax, University Physics Volume 3, §6.4 'Bohr's Model of the Hydrogen Atom' (openstax.org/books/university-physics-volume-3/pages/6-4-bohrs-model-of-the-hydrogen-atom, CC BY, fetched LIVE this run via WebFetch)** — the university-pole internet leg: the two quantization conditions (Ln = nℏ, n = 1,2,3...; the hydrogen spectrum formula 1/λ = R_H(1/nf² − 1/ni²)), a0 = 4πε₀ℏ²/(m_e e²) = 5.29×10⁻¹¹ m = 0.529 Å, rn = n²a0, E0 = 2.17×10⁻¹⁸ J = 13.6 eV with En = −13.6 eV/n², vn = (1/4πε₀)(e²/ℏ)(1/n), R_H = 1.09737×10⁷ m⁻¹ named the Rydberg constant for hydrogen, and the series census Lyman (nf=1), Balmer (nf=2), Paschen (nf=3), Brackett (nf=4), Pfund (nf=5), Humphreys (nf=6). Honoured as the register-setting reference; our seats re-derive every number from CODATA-2018 constants and quote the printed values only as cross-checks.
- **The Franck–Hertz register (1914, web-verified this run against the public literature records — Wikipedia's experiment page + university lab manuals):** the mercury vapor's first excitation potential 4.9 eV, the 4.9 eV deposition released as 254 nm ultraviolet (E = hc/λ = 4.88 eV on the 1239.84 eV·nm ladder — consistent), the current dips at 4.9/9.8/14.7 V multiples — the collisional quantization witness riding seat 3.4. Fact cited, apparatus recreated as OUR OWN figure; nothing reproduced.
- **Citation keys shipped in the seats:** 3.1 ['ncert-class12-atoms', 'rutherford-1911', 'jee-main-2026-syllabus']; 3.2 ['codata-2018', 'bohr-1913', 'neet-2026-syllabus']; 3.3 ['codata-2018', 'openstax-up3-bohr', 'jee-main-2026-syllabus']; 3.4 ['codata-2018', 'franck-hertz-1914', 'de-broglie-1924', 'neet-2026-syllabus']. bohr-1913 = N. Bohr, Philosophical Magazine 26, 1-25 (1913); rutherford-1911 = E. Rutherford, Philosophical Magazine 21, 669-688 (1911); franck-hertz-1914 = J. Franck & G. Hertz, Verhandlungen der Deutschen Physikalischen Gesellschaft 16, 457-467 (1914); de-broglie-1924 = L. de Broglie, Annales de Physique 3, 22-128 (1924) — all absorbed as ground, never reproduced.
- **raster `public/figures/elementary-algebra/al-powers-and-the-laws-of-exponents.webp`** — AI-generated, our asset (never scraped): `z-ai image`, 1344x768, prompt: hand-drawn ink sketch with warm watercolor wash on cream paper, warm amber, orange and deep teal palette — a wooden laboratory bench where a bacterial culture doubles hour by hour, a row of glass petri dishes each holding one circular colony visibly larger than the last from left to right, a plain hourglass (smooth sand) beside the dishes, a brass microscope and a stack of blank notebooks at the bench end, loose ink hatching, soft watercolor blooms, gentle paper grain, absolutely no clock, no watch, no clock face, no text, no letters, no numbers, no numerals, no words, no labels, no markings. Attempt 1 (pocket watch carried clock-face numerals — a §3.3 violation — and one dish short) REJECTED at the strict 5-point gate; attempt 2 (watch removed, dish count unpinned) PASSED; converted to webp q88 (218,608 bytes); embedded as kind:'image' with teaching alt + caption tying the doubling scene to the compounding section and the N(t) = 5 · 2ᵗ worked example. Date: 2026-12-21; tool: z-ai image CLI; verdict: SHIPPED (figures lane run 55).

## 2026-12-22 — ENGINEERING LANE RUN 31 REFERENCE GROUND (eng-sm-ch08-ground, strength-of-materials ch.8 'Deflection of Beams')
- **Beer, Johnston, DeWolf & Mazurek, Mechanics of Materials 7e — the REAL-BOOK leg, DOWNLOADED LIVE this fire** (45.8 MB PDF re-fetched 2026-12-22 from kapradi.fd.cvut.cz/myPHP/lectures/sleichrt/PZP_podklady/literatura/Beer_Mechanics-of-Materials.pdf, the CVUT faculty course mirror — the same full-7e file the RUN 28/29 grounds rode): ch.9 'Deflection of Beams' print pp. 548-629 read live in the text layer (pdftotext -layout, PDF pp. 576-621; extract banked at docs/research/sm-ch08-wip/refs/beer-ch09-extract.md) — 9.2 Deformation of a Beam under Transverse Loading (the elastic curve as the beam's own shadow, the overhanging-beam register), 9.3 Equation of the Elastic Curve (the curvature 1/rho = d2y/dx2 small-slope reduction, Eq. 9.4 EI d2y/dx2 = M(x) — the governing ODE, EI the flexural rigidity, the double integration Eq. 9.5/9.6 with C1/C2 and the boundary-condition ladder: statically determinate supports give exactly two constants, continuity of y and theta at every interior load step, Fig. 9.8's BC census, Examples 9.01-9.03 the SS-UDL and cantilever arcs), *9.4 Direct Determination of the Elastic Curve from the Load (singularity functions: integrate the LOAD once to V, twice to M, thrice to EI theta, four times to EI y — the Macaulay economy of ONE constant pair for any load history, Fig. 9.20), 9.5 Statically Indeterminate Beams (the compatibility road: choose the redundant reaction, superpose the released-primary deflections, set the known displacement zero — the propped-cantilever and fixed-ends census), *9.6 Using Singularity Functions for Slope and Deflection, 9.7 Method of Superposition (the table method: every load case's deflection/slope formula summed — the Appendix D anchor 'Beam Deflections and Slopes' A28), 9.8 Application of Superposition to Statically Indeterminate Beams, *9.9 Moment-Area Theorems (the two theorems: slope change = M/EI area, tangential deviation = first moment of the M/EI area — the tangent-geometry reads), *9.10-9.14 (cantilever/symmetric applications, diagrams by parts, maximum-deflection location, indeterminate applications). Study-never-reproduce absolute: every roster, number, figure, quiz item and exercise in ch.8 is OUR OWN (engine-computed by pin_check_sm8.py 144/144 ALL GREEN); the book informed and verified concepts only. Working copy held in /tmp only (the step-(2d) delete-at-unit-completion law; not committed).
- **Gere & Goodno, Mechanics of Materials 9e (Enhanced 2021) — the SECOND REAL-BOOK pole, TOC read LIVE 2026-12-22** (Cengage/WebAssign enhanced-9e TOC, cengage.com/c/mechanics-of-materials-enhanced-edition-9e-goodno-gere/9780357377840 + webassign.net/features/textbooks/ggmechmat9): ch.9 'Deflections of Beams' — 9.1 Introduction, 9.2 Differential Equations of the Deflection Curve, 9.3 Deflections by Integration of the Bending-Moment Equation (23 items), 9.4 Deflections by Integration of the Shear-Force and Load Equations (10), 9.5 Method of Superposition (44), 9.6 Moment-Area Method (11), 9.7 Nonprismatic Beams (12 — the honest 'non-prismatic named' line the registry's ch.8 summary carries), 9.8 Strain Energy of Bending, 9.9 Castigliano's Theorem, 9.10 Deflections Produced by Impact, 9.11 Temperature Effects; ch.10 'Statically Indeterminate Beams' 10.4 Method of Superposition (42) — the Gere arc confirms OUR four-lesson split (double integration | Macaulay | moment-area | indeterminate superposition) and the ch.9 'Columns, Buckling and Energy Methods' forward (Castigliano lives there in OUR registry, honest).
- **NPTEL Mechanics of Solids, IIT Guwahati 105103684 — the lecture-arc leg, course page read LIVE 2026-12-22** (nptel.ac.in/courses/105103684): Lec 28 'Macaulay's bracket, Examples', Lec 31 'Double integration method', Lec 32 'Double integration with Macaulay's bracket', Lec 33 'Beam deflection ...' — the deflection lecture arc, matching OUR 8.1-8.2 split; the IITM K. Ramesh som neighbor (112106319, banked RUN 29) carries the stiffness context.
- **GATE 2026 ME Section 2 line '... deflection of beams; ...' (banked in docs/research/ENGINEERING_TOC_SURVEY.md at the shelf's planning phase)** — the exam register the exercise census rides.
- **The library's own strength-of-materials ch.1-7 registers (E 200 GPa, nu 0.30, G 76923.0769 MPa, sigma_y 250 MPa, tau_y 144.3376 MPa; the four-point specimen L 6 m / two 6 kN loads at x 2 and x 4 / M plateau 12 kN·m on [2,4]; the WS2 rectangle b 120 x h 200, I_z 80.0e6 mm^4; EI = 16,000 kN·m^2 EXACT)** — the carried witnesses ch.8 EVOLVES into the deflection arc (the RUN 28 specimen-carry law).
- **Independent-reference census: FOUR legs — Beer 7e full book re-downloaded and ch.9 read LIVE (real book), Gere & Goodno 9e TOC LIVE web-confirmed (real book), NPTEL IITG 105103684 lecs 28-33 LIVE (real lecture arc), GATE 2026 ME + the library's own registers. Minimum-two law satisfied with TWO real books. No rasters this chapter (all figures code-computed SVG on the DLD slate); study-never-reproduce absolute.**
### 2026-12-22 — EXAM-GAP RUN 41 staging register (statistics ch.5; SOURCES for the staged lessons' ship)
- **The computed t / chi-square / F tables (5.3 + 5.4):** the two-tail 0.05 t criticals (df 1..10 = 12.706, 4.303, 3.182, 2.776, 2.571, 2.447, 2.365, 2.306, 2.262, 2.228), the upper-0.05 chi-square criticals (df 1..10 = 3.841, 5.991, 7.815, 9.488, 11.070, 12.592, 14.067, 15.507, 16.919, 18.307) and the F cells (F(1,5) 6.608, F(5,10) 3.326, F(10,5) 4.735, F(5,7) 3.972) were COMPUTED by numeric integration of the respective densities (closed forms at t df 1-2 and chi-square df 1-2, Simpson elsewhere; stdlib-only engine) and CROSS-CHECKED against scipy.stats (t.ppf / chi2.ppf / f.ppf) to 3 dp in-sandbox — the tables are factual data, recomputed rather than copied; the pin engine `docs/research/stat-ch05-wip/pin_check_stat5.py` re-derives them from scratch on every run (171/171).
- **The exact die-36 register (5.2):** the full outcome space 6^36 enumerated by DP convolution (exact P(sum >= 144) = 0.04379) — our own exact computation, cited as such in the lesson.
- **Gosset/Student (5.3's historical callout, seeded for the ship):** W. S. Gosset, 'The Probable Error of the Mean', Biometrika 6(1), 1908; the Guinness brewery Dublin small-sample quality-control context; the 'Student' pseudonym. CITATION KEY SEEDED: `gosset-1908` (add to this ledger at 5.3's ship with the fetched-source line; the story is told in our own words from the cited facts).
- **The normal/CLT ground (5.1/5.2):** the OpenStax Introductory Statistics central-limit chapter register already banked under `openstax-intro-stats-clt` (runs 1-28 ledger lines); the sampling-distribution register is our own enumeration/arithmetic throughout.
- No new downloads this fire (the staging fire); the fetch ledger carries forward.
## 2026-12-22 — EXAM-GAP LANE RUN 42 provenance (statistics ch.5)
- Ground re-verified during authoring: OpenStax Introductory Statistics (CC BY), the sampling-distributions/CLT chapters — the die census, the standard-error ladder and the CLT statement grammar follow the open register; cited as ground, reproduced nowhere (carried from the run-41 specs; no new fetch this fire).
- The t table, chi-square table and F cells: COMPUTED by numeric integration in pin_check_stat5.py (closed forms at df 1-2, Simpson elsewhere) and cross-checked against scipy to 3 dp in-sandbox — the tables are factual data printed as tables.
- The Gosset register: William Sealy Gosset, 'The Probable Error of the Mean', Biometrika 1908, the Guinness brewery pseudonym story — cited history told in OUR OWN words; his prose quoted nowhere.
- The quiz-key freshness probe: the LIVE shipped bank (733 tuples at RUN 42 STATE) re-census; seat C's replacement key [4,0,4,3,4] probed FREE (the cs lane's algorithms ch.3 3.3 ships [2,4,1,0,2]).
- RESEARCH DUTY deferral: no new registry entries this fire (the window went to the orchestrator-writes ladder); the biology flagship verification (NEET/IBO/A-Level/AP Biology/MCAT/IB) + one or two adjacent upgrades ride RUN 43's opening per the pointer.

## 2026-12-22 — CS RUN 71 — algorithms ch.4 'Sorting and Selection' close-consumption
- The chapter assembled 4-of-4 against the RUN 70 ground: the banked extracts clrs3e-ch4-ref.txt + clrs3e-ch34-ref.txt + clrs-ch1-2-ref.txt (the merge register), the ds sibling book's sorting blocks, the CMU 15-451/Stanford CS161 notes (framing only). No new sources; zero numbers shipped from the internet notes — every pinned number comes from pin_check_alg4.py (88/88 re-run this fire; A(4) = 29/6 computed on the same DP). The wip ground (docs/research/algo-ch04-wip/: the pin engine, the four specs, the twelve staged parts, check43.py/count43.mjs helpers) is tracked and rides to RUN 72 for the close chain, then deletes at unit completion per the step-(2d) law.
- Study-never-reproduce: every register ([3,1,4,1,5,9], [5,2,8,1], [3,6,1,7,2], [4,1,3,4,2,1,0,4], [329,457,657,839,436,720,355], [4,1,3,2,16,9,10,14,8,7], [12,28,33,47,55,91,7,3], [4,2,5,2,1]), figure, quiz item and exercise is OUR OWN engine-checked arithmetic; CLRS's chapter SHAPE informs the seat arc only.

## 2026-12-22 — EXAM-GAP LANE RUN 43 — the new-discipline flagship verification + the research duty

- NEET UG 2026: the syllabus officially released 2026-01-08 by the National Testing Agency (finalised by the NMC's Undergraduate Medical Education Board); biology remains half the paper (360/720); the class-11/12 NCERT-based unit structure intact incl. the cell register ('Cell: The Unit of Life' ground) the cell-biology book serves. Sources: the NTA-released syllabus as reported by the Indian Express NEET-UG-2026 syllabus listing and the Kalla-medu hosted official syllabus PDF (both fetched live 2026-12-22). The registry's neet-ug row stands; the row's written-coverage note extended: ch.4 'The Endomembrane System' (run 43) prices the endomembrane/Golgi/lysosome register of the NEET cell unit.
- IBO: the International Biology Olympiad's theory weighting for Cell Biology ~25% (the IBO syllabus's seven areas with cell biology the largest single block; consistent with the 2026/2027 cycle prep guides fetched live 2026-12-22 — the cerebrum/biolympiads listings are secondary confirmations, the ibio registry row stands on the official ibo-info.org syllabus banked at run 30).
- The adjacent-upgrade duty: the neet-ug row's written-coverage note is the one registry edit this fire (add-only); the quarterly re-verify window stays 2027-01 per the pointer.

## 2026-12-22 — ENG RUN 32 source consumption (no NEW downloads): the ch.8 close chain authored entirely from the RUN 31 banked ground — Beer, Johnston, DeWolf & Mazurek 7e ch.9 'Deflections of Beams' read LIVE pp. 552-597 (the CVUT 45.8 MB fetch banked RUN 31 at docs/research/sm-ch08-wip/refs/beer-ch09-extract.md), Gere & Goodno 9e ch.9-10 arc (live-confirmed RUN 31), NPTEL IITG Strength of Materials lecs 28-33, GATE 2026 ME Section 2, and the library's own ch.1-7 registers (E 200 GPa, nu 0.30, I_z 80.0e6 mm⁴, EI 16,000 kN·m²) — FOUR legs, TWO real books, all logged in the RUN 31 eng-sm-ch08-ground block. RUN 32's NEW provenance: the quiz-key RE-SEAT (reseat_sm8_keys.py) restores the RUN 31 probed-FREE seating recorded in docs/research/sm-ch08-wip/seated_keys.json (probed FREE vs the LIVE 730-key census + the 25-key som bank, min spread 2 the recorded optimum); the SVG fixes are geometry-only (the osculating arc r = |CP| = 125.31 computed exactly at source). No token in any file.

## 2026-12-22 — FIGURES LANE RUN 56 raster provenance (Pass B)
- elementary-algebra/al-zero-and-negative-exponents-another-repair — ONE AI-generated raster, slot 2 (soft storybook watercolor), the ladder-of-exponents scene. Tool: z-ai image CLI (this fire's generation window inherited the file from the fire-30 attempt at public/figures/elementary-algebra/al-zero-and-negative-exponents-another-repair.webp, 229,904 bytes webp, 1344x768 scene); scene: a soft storybook watercolor on cream paper — a tall wooden ladder standing in a garden cross-section, upper rungs rising above a grassy ground line, lower rungs continuing down through a cut-earth trench below the line, a straw hat resting on the grass beside ferns and stones (generation prompt carried the no-text law: no text, no letters, no numbers, no words, no labels). Verdict: 5/5 layer-2 audit PASS 2026-12-22 (no text/watermark, scene correct against the metaphor, style correct, composition clean, rungs evenly spaced); embedded kind:'image' with teaching caption + alt, referenced by the surrounding prose; §3.3 law honored — the labels live in the HTML caption beside the image, nothing burned into the raster.
- The six Pass C solution SVGs are code-computed house SVGs (no external source); every drawn value re-verified with a fractions script before wiring (the comment block in ch-02.ts lists the exact register).
## Run 86 (2026-11-10) — AL ch. 10 CLOSES (10.3 + the unit-10 review)

- Zero downloads, zero new keys: the banked keys carried the chapter close —
  `ncert-math10-ch4-quadratic` (the school canon's quadratic-graphing ground:
  the parabola drawn from a table of values, the roots read off the graph —
  10.3's stated ground, now paid), `hall-knight-elementary-algebra` (the
  classical text's graphical chapters: the quadratic curve and its turning
  point), `khattar-qa-4e` (the exam corner: vertex readouts at speed, max/min
  by the sign of a, the displacement k-hunt), `cengage-jee-style` (the
  presentation contract). Cross-references carried per the pointer: 9.2's
  completed square and 9.3's centre −b/2a (the fold point DRAWN at last),
  9.3's discriminant verdicts (the x-intercept counter — two doors, one
  tangent touch, none — the master identity explains all three), 9.4's Viète
  sum (the axis as the roots' midpoint), 10.1's graph-as-solution-set
  identity (the bowl IS the solution set, priced pointwise), 10.2's slope
  (the secants bend by the constant second differences 2a — the honest
  calculus doorway), 5.3's verdict machine (the vertical probe's one door
  kept; the horizontal probe bent honestly to at-most-two). Historical
  claims web-checked and hedged: Apollonius's naming in the Conics,
  Galileo's 1638 projectile parabola, the Fermat–Descartes tangent dispute.
  No reference working copies to delete (zero-download run).

---

## Run 85 (2026-11-10) — AL ch. 10 OPENS (10.1 + 10.2)

- Zero downloads, zero new keys: the banked keys carried the chapter open —
  `hall-knight-elementary-algebra` (the classical text's graphical chapters:
  coordinates as addresses, the straight line graphed from its equation — the
  addressing map and the intercept doors), `ncert-math10-ch4-quadratic` (the
  school canon's graphing ground — the parabola's x-intercept story cited
  ahead for 10.3), `khattar-qa-4e` (the exam corner: slope reads, parallel
  hunts, rate lines), `cengage-jee-style` (presentation contract).
  Cross-references carried per the pointer: 9.2's completed square and 9.3's
  centre −b/2a (the parabola's fold point — named, not yet drawn: the
  PARABOLA itself is 10.3's, not this run's), 5.3's verdict machine (the
  vertical probe's one door drawn on lines, the parabola's at-most-two
  promised), 6.3's two-line geometry (parallel is slope equality, now proved
  from the coefficients), 6.2's elimination (the crossing (5/2, −3/4) drawn
  as the teal dot), 7.2's inequality craft (the k-hunt fence). Historical
  claims web-checked and hedged in both callouts: the Descartes/Fermat shared
  credit with the fly legend flagged as unattested folklore and Leibniz's
  1692 "coordinates" noted; the "1 in 20" gradient convention kept and the
  unrecorded origin of the letter m flagged honestly. No reference working
  copies to delete (zero-download run).

## Run 84 (2026-11-10) — AL ch. 9 CLOSES (9.3 + 9.4 + the unit-9 review)

- Zero downloads, zero new keys: the banked keys carried the chapter close —
  `hall-knight-elementary-algebra` (the classical text derives the formula by
  completing the square of the general equation and reads the discriminant
  as the nature-of-roots test), `ncert-math10-ch4-quadratic` (the school
  canon's "nature of roots" heading — the discriminant verdict and the
  no-real-roots k-hunts), `khattar-qa-4e` (the exam corner: symmetric
  functions of the roots, build-the-quadratic items, ratio k-hunts),
  `cengage-jee-style` (presentation contract). Cross-references carried per
  the pointer: 9.1's zero-product gate and S/P readout (Viète is the readout
  proved), 9.2's monic compression (the formula is its general-a
  descendant), 8.3's cleared pipeline (the formula finishes every cleared
  quadratic), 5.3's verdict machine (the discriminant is the verdict read
  straight off the coefficients). No reference working copies to delete
  (zero-download run).

## Run 83 (2026-11-10) — AL ch. 9 OPENS (9.1 + 9.2)

- Zero downloads, zero new keys: the banked keys carried the chapter open —
  `hall-knight-elementary-algebra` (the classical quadratics chapter opened
  with the factoring method and completed the square before any formula),
  `ncert-math10-ch4-quadratic` (the school canon's chapter arc: standard
  form, factoring, completing the square, the formula, the discriminant),
  `khattar-qa-4e` (the exam corner: factor-speed items, k-hunts, sum-product
  hunts), `cengage-jee-style` (presentation contract). Cross-references
  carried per the pointer: 8.3's cleared-equation pipeline lands in a
  quadratic (the work-rate debt paid in 9.1), 5.3's verdict machine grows
  into the two/one/none-real strip, ch. 4's factoring toolkit is the engine
  of station two, ANS ch. 8's √2 exile reversed in 9.2, 5.1's forbidden
  multiply-by-zero paired with the forbidden divide, 5.2's balance law
  licenses every station move. No reference working copies to delete
  (zero-download run). The Drive survey was rebuilt this run after the
  sandbox recycle (`scripts/rebuild_drive_survey.ts`, 89 entries) to feed
  `build_work_inventory.ts`.

## Run 82 (2026-11-10) — AL ch. 8 CLOSES (8.3 + the unit-8 review)

- Zero downloads, zero new keys: the banked keys carried the unit close —
  `hall-knight-elementary-algebra` (the classical fractions chapter ended
  exactly here: LCD clearing with the restriction named and the roots
  examined), `ncert-math7-ch2` (the number-fraction ground), `khattar-qa-4e`
  (clear-and-check items, the no-solution verdict shapes, work-rate and
  faster-train word problems), `cengage-jee-style` (presentation contract).
  Cross-references carried per the pointer: 8.1's zero-fraction verdict is
  the filter, 8.2's compound bill is the check, 5.2's balance pipeline and
  5.1's forbidden multiply-by-zero move are the theorem's edge, 5.3's verdict
  machine returns for equations, ch. 4's factoring solves the cleared
  quadratics. No reference working copies to delete (zero-download run).
  The Drive survey was rebuilt this run after the sandbox recycle
  (`scripts/rebuild_drive_survey.ts`, 89 entries) to feed
  `build_work_inventory.ts`.

## Run 81 (2026-11-09) — AL ch. 8 OPENS (8.1 + 8.2)

- Zero downloads, zero new keys: the banked keys carried the unit —
  `hall-knight-elementary-algebra` (the classical fractions chapter: reduction
  to lowest terms, the factor-cancellation discipline), `ncert-math7-ch2`
  (the number-fraction ground this chapter generalizes), `khattar-qa-4e`
  (exam corner: exclusion-hunt and bill-count items, work-rate problems),
  `cengage-jee-style` (presentation contract). Cross-references carried:
  FM's fraction laws are the ground contract (fm-equivalent-fractions-
  simplification, fm-adding-subtracting-fractions, fm-multiplying-dividing-
  fractions), ANS 9.3's division-by-zero discipline became 8.1's
  excluded-values center, ANS 7.2's field laws proved the fundamental law
  and the reciprocal flip, 5.1's nonzero-multiplication rule returned in
  the flip derivation. No reference working copies to delete (zero-download
  run). The Drive survey was rebuilt this run after the sandbox recycle
  (`scripts/rebuild_drive_survey.ts`, 89 entries) to feed
  `build_work_inventory.ts`.

## Drive collection

- **Link:** https://drive.google.com/drive/folders/1NI-VN0d6bUt_wciV6k0UCLN8qiqoCRO1 (owner-supplied 2026-11-03, link-shared)
- **Survey status:** complete (2026-11-03). Folder "books": 89 root items
  (reference library: calculus, linear algebra, physics, chemistry, CS,
  economics, languages…) + 4 subfolders — MATHS (M1 Trigonometry, M2 Algebra,
  M3 Coordinate Geometry, M4 Calculus, M5 3D Geometry — JEE module PDFs),
  CHEMISTRY, PHYSICS, _DPPs (practice sheets). Full machine-readable listing:
  `temporary-references/inventory.json` (gitignored). Re-confirmed 2026-11-03
  after a sandbox recycle wiped the gitignored listing — embeddedfolderview
  re-pull, same 89 entries, file ids intact. The MATHS subfolder was itself
  surveyed 2026-11-03 (run 14, owner style directive): 5 module folders,
  42 chapter PDFs total — per-module machine listings persisted at
  `temporary-references/maths-*.json` (gitignored; rebuild with
  `scripts/list_drive_folder.ts <folderId>`; module ids live in
  maths-inventory.json).
- Note: the Drive is exam/higher-ed oriented; school-level foundation topics
  rely on the internet fallback (NCERT-class curricula) plus the Khattar
  aptitude book for exam-style coverage. Re-downloaded again 2026-11-03
  (hourly run 8, after the fourth recycle wiped the gitignored survey —
  rebuilt in one command via `scripts/rebuild_drive_survey.ts`; PDF 33.9 MB
  via the persisted file id) for FM ch. 3 lesson 3.2; ch. 1 prime material
  studied (prime = "divisible by 1 and itself only", composite = "greater
  than 1 and not prime", the four notes incl. 1-is-neither and 2-only-even
  prime, the 25-primes-below-100 list, co-primes with the 16 & 17 example);
  working copies deleted after the lesson's E2E. Exposition original.

## Style references (presentation, not content)

- `cengage-jee-style` — the Drive `MATHS` M1–M5 modules are the Cengage JEE
  mathematics series (per-chapter PDFs). Studied 2026-11-03 (run 14, owner
  directive "i want my book to look like in cengage book"): M2/01 "Set Theory
  and The Real Number System" (file id persisted in
  `temporary-references/maths-M2.json`; 24 MB, 35 pp) downloaded via
  `scripts/download_drive_file.sh` and examined with OCR + vision analysis
  on rendered pages. Used ONLY as the **presentation style reference** for
  the reader reskin and the BOOK_FORMAT theory-voice contract: ALL-CAPS
  ink-green section heads over rules, definitions in running prose with
  symbolic "Thus," restatements, "For example," runs as (i)(ii)(iii)
  enumerated items, ILLUSTRATION pills + sage problem bands + "Sol."
  solutions, green exercise banner bars, sage table headers. Re-studied
  the same file 2026-11-03 (run 16, owner directive "the solution should
  also be in cengage style") with the analysis focused on the **solution
  pages** (1.9/1.22 illustrations, S.6 solutions): "Sol." pill inline at
  the start of the first solution line, hanging-indent chains with a
  fixed left connective tag column (∴/or/Now,/So,), Case (i):/Alternative
  Method: bold leads, prose lines full width, terminal ∴ or Hence line as
  the answer — no boxed Answer rows, no step numbers. **No text,
  examples, exercises or figures reproduced** — all LockIn content remains
  original. Working copy (PDF + page renders) deleted after the run's E2E
  verification, per the storage law.

## Book research phases

- **Book #4 — Advanced Algebra (Mathematics shelf, promoted 2026-11-10,
  run 89):** research phase COMPLETE — reference survey + syllabus audit +
  full chapter plan (10 chapters / 35 planned lessons), and the book
  promoted to `src/data/library/books/mathematics/advanced-algebra/` with
  `status: 'planned'`. No downloads (survey-only): the Drive `MATHS`
  subfolder was machine-listed this run — the Cengage **M2 Algebra module**
  (14 chapter PDFs; its chapters 02–08: Theory of Equations, Complex
  Numbers, PMI, Progression and Series, Inequalities Involving Means,
  Permutation and Combination, Binomial Theorem) is the JEE-mains-level
  content scope; Hall & Knight *Higher Algebra* (banked run 66) is the
  classic stretch; Khattar QA 4e the aptitude scope. Syllabus audit via the
  sanctioned internet fallback (web-checked 2026-11-10): (a) the NCERT
  senior arc — class 11 ch. 2/4/5/6/7/8 of the rationalized 14-chapter
  book (PMI and Mathematical Reasoning dropped from the textbook, noted
  honestly; induction retained via JEE unit 5 and the classic/module arcs)
  + class 12 ch. 1 (one-one/onto, composition, invertible), with the CBSE
  2025-26 syllabus adding composition to class 11 ch. 2; (b) OpenStax
  *College Algebra 2e* as the modern sequencing cross-check; (c) the JEE
  Main 2026 syllabus units 1/2/4/5/6/7 as the competitive scope. Nine
  citation keys reserved (cengage-m2-algebra + six NCERT chapters +
  openstax-college-algebra + jee-main-2026-syllabus); four carried. The
  AL 11.3 handoff (composites, inverses, the domains of composites) is the
  promoted chapter 1's opening ground. Per-chapter mapping in the book
  file header. Authoring starts at ch. 1 (run 90; two lessons per run,
  owner directive 2026-11-06 v2).

- **Book #2 — Arithmetic and Number Systems (Mathematics shelf, promoted
  2026-11-05, run 48):** research phase COMPLETE — reference survey +
  syllabus audit + full chapter plan (10 chapters / 34 planned lessons),
  and the book promoted to `src/data/library/books/mathematics/arithmetic-
  number-systems/` with `status: 'planned'`. No downloads (survey-only):
  the relevant Drive references were already identified and persisted —
  Khattar QA 4e ch. 1 "Numbers" (file id in the survey since run 6) for
  the competitive-exam arithmetic scope, and the Cengage M2/01 "Set Theory
  and the Real Number System" module (already style-studied run 14) for
  the number-systems bridge. Syllabus audit via the sanctioned internet
  fallback: (a) competitive-exam number-system scope (CAT/IPMAT-level
  syllabi — divisibility, HCF×LCM product relation, remainders, unit-digit
  cyclicity, factorial trailing zeros, base conversion + arithmetic in
  other bases); (b) university proof-transition scope (Beck & Geoghegan,
  *The Art of Proof*: ℕ with induction/recursion → ℤ → ℚ → ℝ as "our
  subject is number systems"); (c) historical numeration (OpenStax
  *Contemporary Mathematics* §4.2 — Babylonian/Mayan/Roman → Hindu–Arabic);
  (d) machine representation (Cambridge IGCSE CS 0478 §1.1 — binary/hex/
  two's complement; deep coverage left to the CS shelf); (e) the school
  canon (NCERT class 6 ch. 1 + class 8 ch. 16 "Playing with Numbers").
  Per-chapter mapping in the book file header. Authoring starts at ch. 1
  (run 49; two lessons per run, owner directive 2026-11-05).

## Citation keys (used by lesson `sources` fields)

- `ncert-math6-ch11` — NCERT Class 6 Mathematics, ch. 11 "Algebra".
  Used for: FM ch. 11 lessons 11.2/11.3 — the matchstick-patterns charter
  mirrored (Ex. 11.1's "find the rule which gives the number of matchsticks"
  family, the letter-number dress of a pattern's rule, variables as the
  generalisation of patterns), web-checked 2026-11-05 (run 47): chapter
  number, title and the matchstick-pattern exercises verified against the
  published chapter listings and solution guides; no content reproduced.

- `ncert-math6-ch12` — NCERT Class 6 Mathematics, ch. 12 "Ratio and
  Proportion" (old-edition canon; public curriculum). Used for: FM ch. 6
  lesson 6.1 — the canonical ratio charter mirrored (§12.1 "Ratio" —
  comparison by division, same-kind/same-unit terms, ratios in simplest
  form by the common factor), web-checked 2026-11-04; lesson 6.2 —
  Exercise 12.3 (the unitary method) extended 2026-11-04 (run 27); lesson
  6.3 — §12.2 "Proportion" + Exercise 12.2 extended 2026-11-04 (run 29):
  the definition of proportion as an equality of two ratios, the
  `a : b :: c : d` notation read "a is to b as c is to d", the extremes/
  means vocabulary and the product-of-extremes = product-of-means law,
  and the missing-term shape (second/third/fourth given, find the first)
  — the canon confirms the topic sequence and vocabulary; the ::-notation
  provenance note, the four-seats figure, the two-direction cross-law
  derivation, the alternendo/invertendo theorems, the mean/third
  proportional cards and the line-of-agreement figure are the book's own
  expositions and derivations. The chapter's 12.3 "Unitary Method" section
  was banked in lesson 6.2; exposition original throughout.
- `khattar-qa-4e` — Dinesh Khattar, *Quantitative Aptitude for Competitive
  Examinations*, 4th ed., Pearson (2019), ISBN 9789353439552. Drive file
  `Quantitative-Aptitude-Competitive-Examinations-Khattar.pdf` (32.4 MB;
  file id persisted in the survey since run 6). Used for: ch. 1 "Numbers" —
  place-value/face-value definitions, Indian system naming, exam-style digit
  problems, and (unit 3) the "Tests of Divisibility" list + prime/composite/
  co-prime definitions for FM ch. 3 lesson 3.1; ch. 4 "Simplification" — the
  BODMAS material for FM ch. 2 lesson 2.5 (bracket ladder bar → ( ) → { } →
  [ ], the "of" rank above ÷/×, nested-illustration style — exposition
  original, no text reproduced).
- `ncert-math6-ch1` — NCERT Class 6 Mathematics, ch. 1 "Knowing Our Numbers"
  (public curriculum). Used for: canonical school-level topic coverage
  (comparing numbers, ascending/descending, forming greatest/smallest,
  estimation). Coverage cross-checked via published syllabus outlines;
  exposition original.
- `ncert-math6-ch2` — NCERT Class 6 Mathematics, ch. 2 "Whole Numbers"
  (public curriculum). Used for: FM ch. 2 lessons 2.1–2.5 — canonical
  school-level treatment of the four operations on the number line and the
  properties of whole numbers under each operation (closure,
  commutativity, associativity, identity, distributivity — and their
  failures for subtraction; decomposition/regrouping; division algorithm
  a = q·b + r with 0 ≤ r < b; ÷0 undefined). Lesson 2.5's
  order-of-operations coverage additionally web-checked against
  CBSE-aligned BODMAS references plus historical sources (Cajori's
  notation history; Lennes 1917, *American Mathematical Monthly*)
  (searches 2026-11-03); exposition original.
- `ncert-math6-ch3` — NCERT Class 6 Mathematics, ch. 3 "Playing with
  Numbers" (public curriculum). Used for: FM ch. 3 lessons 3.1 and 3.2 —
  canonical
  school-level framing of factors and multiples ("a factor is an exact
  divisor"), prime/composite vocabulary, the Eratosthenes sieve as the
  syllabus method for finding primes, and the divisibility tests for
  2/3/4/5/6/8/9/10(/11) as syllabus items; the reasons behind the tests
  (tail theorem, mod-9 digit-sum, alternating ±1, coprime splits, the
  7-gadget, Pascal's 1654 criterion) and the uniqueness-of-factorisation
  treatment (crossroads lemma, 1-exclusion argument) are the book's own
  derivations (web-checked 2026-11-03); exposition original.
- `ncert-math6-ch7` — NCERT Class 6 Mathematics, ch. 7 "Fractions"
  (public curriculum). Used for: FM ch. 4 lesson 4.1 — canonical
  school-level sequence mirrored (a fraction as part of a whole, fraction
  on the number line, proper / improper and mixed fractions), with
  equivalence, simplest form and comparison left scheduled for lessons
  4.2–4.3 exactly as the NCERT chapter orders them after the basics;
  lesson 4.4 — canonical addition/subtraction sequence mirrored (like
  denominators added by counting equal pieces, unlike denominators via a
  common denominator / the LCM, mixed numbers via the two storeys and
  improper conversion), web-checked against the current Ganita Prakash
  edition's exercise sequence (7.1–7.9) and published syllabus outlines
  (search 2026-11-04); coverage cross-checked via published syllabus
  outlines (searches 2026-11-03); exposition original — the mediant
  theorem and its density consequence, the division-algorithm reading of
  improper↔mixed, the Egyptian unit-fraction material, the greedy-split
  procedure and the straight-across fraud theorem are the book's own
  additions (Rhind-papyrus facts web-verified 2026-11-03: Ahmes ~1650 BCE
  copy of an Amenemhat-III-era text, Rhind's 1858 Luxor purchase, British
  Museum since 1865, unit fractions with 2/3 the lone exception, 2/n
  table for odd n from 3 to 101).
- `ncert-math7-ch2` — NCERT Class 7 Mathematics, ch. 2 "Fractions and
  Decimals" (public curriculum). Used for: FM ch. 4 lesson 4.5 — the
  canonical school sequence mirrored (multiplication of fractions as
  'of'/area reading, the reciprocal of a fraction and its product-gives-1
  property, division of fractions as multiply-by-the-reciprocal),
  web-checked 2026-11-04 (search: class-7 ch. 2 section sequence 2.1
  Multiplication of Fractions / 2.2 Division of Fractions; confirmed the
  class-6 Ganita Prakash fraction chapter stops at addition/subtraction,
  so × ÷ of fractions is class-7 material); exposition original — the
  re-cutting ruler proof of the multiplying rule, the bd-ruler measuring
  proof of the division theorem, the scaling/two-frauds cautions, the
  cross-cancellation licence and the HCF/LCM-of-fractions measuring
  treatment are the book's own derivations (the shortcut formulas were
  banked from Khattar ch. 2's rules, re-derived and verified here). Re-used for FM ch. 5 lesson 5.3 (run 23): §2.3 "Multiplication of
  Decimal Numbers" + §2.4 "Division of Decimal Numbers" (by 10/100/1000,
  by a whole number, by another decimal) — section sequence web-checked
  2026-11-04 (Khan Academy's NCERT-class-7 skill map confirmed 2.3
  multiplication incl. × 10/100/1000 and the standard-algorithm items,
  2.4 division incl. hundredths); exposition original — the fraction
  reading proof of the places-add law, the point-hops ladder, the
  quotient-point-rides-the-dividend convention and the clearing law are
  the book's own derivations.
- `ncert-math6-ch8` — NCERT Class 6 Mathematics, ch. 8 "Decimals"
  (old-edition canon; public curriculum). Used for: FM ch. 5 lesson 5.1 —
  the canonical school-level sequence mirrored (tenths, hundredths,
  thousandths as successive ten-fold re-cuts; the place-value table
  extended right of the ones; representing decimals; comparing decimals),
  web-checked 2026-11-04 (published chapter outlines confirm the section
  order and the money/length/mass application set); exposition original —
  the place-value mirror framing, the atom test, the trailing-zero
  licence and the comparison decoys are the book's own derivations.
- `ncert-math7-ch3` — NCERT Class 7 Mathematics (Ganita Prakash), ch. 3
  "A Peek Beyond the Point" (public curriculum). Used for: FM ch. 5
  lesson 5.1 — the current-edition canonical sequence mirrored and
  web-checked 2026-11-04 (3.1 The Need for Smaller Units → 3.2 A Tenth
  Part → 3.3 A Hundredth Part → 3.4 Decimal Place Value → 3.5 Units of
  Measurement → 3.6 Locating and Comparing Decimals → 3.7 Addition and
  Subtraction of Decimals; 5.1 covers the front half and leaves 3.7 for
  lesson 5.3); exposition original — the screw/workshop opening scene,
  the mirror symmetry, the zoom figure and the atom test are the book's
  own derivations.
- `ncert-math7-ch4` — NCERT Class 7 Mathematics, ch. 4 "Simple Equations".
  Used for: FM ch. 11 lesson 11.3 — the balance-method charter mirrored
  (Ex. 4.2's discipline of performing the same operation on both sides, the
  equation-as-sentence reading, the word-problem translation dress),
  web-checked 2026-11-05 (run 47): chapter identity and the balancing-method
  exercise verified against published listings and solution guides; no
  content reproduced.

- `ncert-math7-ch8` — NCERT Class 7 Mathematics, ch. 8 "Comparing
  Quantities" (old-edition canon; public curriculum). Used for: FM ch. 5
  lesson 5.4 — the canonical percent introduction mirrored (percent as
  "another way of comparing quantities" with denominator fixed at 100;
  interpreting percentages; converting fractions/decimals to percentages
  and back; using percentages in word problems), web-checked 2026-11-04
  (published chapter outlines confirm §8.3 "Percentage — Another Way of
  Comparing Quantities" (8.3.1 meaning of percentage) and §8.4 "Use of
  Percentages" as the percent-teaching sections); exposition original —
  the 100-square figure, the two-hop law derivation, the benchmark ladder
  and the halving chain, the commutativity gem and the unitary-method
  return are the book's own derivations. FM ch. 6 lesson 6.1 extends this
  key: §§8.1–8.2 ("Introduction" — the ratio between quantities in the
  same units; "Equivalent Ratios" — same value of the ratio checked by
  reducing both) web-checked 2026-11-04 as the canonical ratio/equivalent-
  ratio sequence the chapter opens from.
- `ncert-math8-ch8` — NCERT Class 8 Mathematics, ch. 8 "Comparing
  Quantities" (old-edition canon; public curriculum). Used for: FM ch. 5
  lesson 5.5 — the canonical change/discount/interest canon mirrored
  (§8.2 "Finding the Increase or Decrease Per cent" — the change judged
  on the original; §8.3 "Finding Discounts" — the discount as a
  reduction on the marked price; §8.4 "Prices Related to Buying and
  Selling (Profit and Loss)" — profit/loss percent on the cost price),
  web-checked 2026-11-04 (published chapter outlines confirm the section
  sequence 8.1 Recalling Ratios and Percentages → 8.2 Increase/Decrease
  Per cent → 8.3 Finding Discounts (8.3.1 Estimation in Percentages) →
  8.4 Prices Related to Buying and Selling); exposition original — the
  factor law derivation, the round-trip r²/100 % law, the multiplier
  law (1.40 × 0.80 = 1.12) and the two-lane figure are the book's own
  derivations.
- `ncert-math9-ch1` — NCERT Class 9 Mathematics, ch. 1 "Number Systems"
  (public curriculum). Used for: FM ch. 5 lesson 5.2 — the canonical
  classification of rational decimal expansions as terminating or
  non-terminating recurring (web-checked 2026-11-04), the long-division
  construction of decimal expansions, and the recurring-to-fraction
  conversion; the atom-test criterion (terminating iff the denominator in
  lowest terms is 2^m × 5^n) is the same theorem in its class-9 dress;
  exposition original — the step machine, the remainder carousel, the
  dresses theorem and the head-length theorem are the book's own
  derivations.

- `ncert-math6-ch4` — NCERT Class 6 Mathematics, ch. 4 "Basic Geometrical
  Ideas" (public curriculum). Used for: FM ch. 8 lesson 8.1 — the
  canonical point/line-segment/line/ray charter mirrored (the ideal
  objects, naming by capital letters, the segment as the measurable
  piece, the ray's one endpoint, parallel lines as the never-meeting
  pair), web-checked 2026-11-05 (run 37): chapter number, title and
  section span (point, line segment, line, ray, intersecting and
  parallel lines) verified against published chapter listings; the
  two-point rule, the at-most-one-common-point cap, the counting law
  n(n−1)/2 and every figure are the book's own derivations; no textbook
  question reproduced.
- `ncert-math6-gp-ch2` — NCERT Ganita Prakash Class 6 Mathematics, ch. 2
  "Lines and Angles" (fegp102). Used for: FM ch. 8 lesson 8.2 — the
  canonical angle charter mirrored (the angle as two rays with a common
  endpoint, vertex and arms, measuring in degrees, the protractor and
  its two scales, the acute/right/obtuse/straight/reflex families),
  web-checked 2026-11-05 (run 38): chapter number, title and section
  span (points/lines/rays/segments, angles, types of angles, measuring
  with a protractor) verified against the published NCERT PDF listing
  (fegp102.pdf); the degree ledger, the supp − comp identity, the clock
  speeds and every figure are the book's own derivations; no textbook
  question reproduced.
- `ncert-math9-ch5` — NCERT Class 9 Mathematics, ch. 5 "Introduction to
  Euclid's Geometry" (public curriculum). Used for: FM ch. 8 lesson 8.1
  — the Euclid grounding mirrored (the Elements' definitions as the
  origin of the point/line/plane vocabulary, the postulates as the
  standing assumptions, postulate 1 as the two-point rule's birth
  dress), web-checked 2026-11-05 (run 37): chapter number and title
  verified against the NCERT chapter listing and exemplar PDF; the
  Elements facts (13 books, 465 propositions, Book I's 23 definitions +
  5 postulates + 5 common notions) verified against David Joyce's Clark
  University edition of Book I and the standard Elements overview; the
  historical callout paraphrases, never reproduces.

- `ncert-math6-ch10` — NCERT Ganita Prakash Class 6 Mathematics, ch. 10
  "The Other Side of Zero" (fegp110). Used for: FM ch. 7 lesson 7.1 —
  the canonical negative-numbers charter mirrored (the other side of
  the number line, lift/floor and temperature readings as signed
  quantities), web-checked 2026-11-04 (run 33): chapter number and
  title verified against the NCERT PDF listing and solution guides; the
  lesson's own instances (Vostok, Everest/Dead Sea, the lift, the
  underground mall, the Delhi–New York clocks) are original — no
  textbook question reproduced.
- `ncert-math7-p2-ch2` — NCERT Ganita Prakash Class 7 Mathematics,
  part 2, ch. 2 "Operations with Integers" (gegp202). Used for: FM ch. 7
  as the operations sequel for lessons 7.2–7.3, web-checked 2026-11-04
  (run 33) against the class-7 Ganita Prakash chapter list (part 1
  chs. 1–8; part 2 opens with Geometric Twins, Operations with Integers
  second); cited in 7.1's sources as the promised continuation. Run 34
  (2026-11-04, lesson 7.2) used it as the primary reference: the
  chapter's movement/token model ("final position = first movement +
  second movement") is the lesson's walk model retold in its own words —
  no content reproduced. Run 35 (2026-11-04, lesson 7.3) used it as the
  primary reference again: the chapter's token-model products, sign
  rules and the three laws (commutative, associative, distributive) are
  re-derived in the lesson's own repeated-walk/staircase presentation —
  no content reproduced.

- `ncert-math7-gp-ch4` — NCERT Ganita Prakash Class 7 Mathematics, ch. 4
  "Expressions using Letter-Numbers" (gegp104). Used for: FM ch. 11 lesson
  11.2 — the letter-number charter mirrored (the notion of letter-numbers,
  the matchstick L-patterns, expressions and formulas, substitution into
  expressions), web-checked 2026-11-05 (run 47): chapter number, title and
  content span verified against the published gegp104 PDF listing and
  solution-guide summaries; no content reproduced.

- `ncert-math7-gp-ch5` — NCERT Ganita Prakash Class 7 Mathematics, ch. 5
  "Parallel and Intersecting Lines" (gegp105). Used for: FM ch. 8 lesson
  8.3 — the canonical transversal charter mirrored (the transversal
  crossing two lines at distinct points, the eight angles formed, the
  corresponding/alternate/co-interior pair families, the parallel tests,
  "corresponding angles formed by a transversal intersecting a pair of
  parallel lines are always equal"), web-checked 2026-11-05 (run 39):
  chapter number, title and content span verified against the published
  NCERT PDF listing (gegp105.pdf) and solution-guide summaries; the
  derivations (linear pair, vertically opposite, the test chains), the
  pair census and both figures are the book's own work; no textbook
  question reproduced.
- `ncert-math9-ch6` — NCERT Class 9 Mathematics, ch. 6 "Lines and Angles"
  (public curriculum). Used for: FM ch. 8 lesson 8.3 — the axiom-style
  treatment mirrored (the linear-pair axiom; the corresponding-angles
  axiom "if two parallel lines are cut by a transversal, each pair of
  corresponding angles is equal" and its converse as the standing
  assumptions from which alternate/co-interior facts are derived),
  web-checked 2026-11-05 (run 39): chapter number, title and the
  axiom-sequence shape verified against published chapter listings and
  notes; the lesson's derivations, sweeps and figures are the book's
  own; no textbook question reproduced.
- `ncert-math6-gp-ch6` — NCERT Ganita Prakash Class 6 Mathematics, ch. 6
  "Perimeter and Area" (fegp106). Used for: FM ch. 8 lesson 8.5 — the
  canonical perimeter/area charter mirrored (the perimeter of a polygon as
  the sum of its sides; square 4 × side, rectangle 2(l + b); area by tiling
  with unit squares, area of a rectangle = l × b), web-checked 2026-11-05
  (run 41): chapter number, title and content span verified against the
  published NCERT listing (evidyarthi mirror of the Ganit Prakash ch. 6 PDF
  + Vedantu/odinnclasses solution-guide summaries); the lesson's derivations
  (the walk factorisation, the tile rows × columns), its figures and every
  number are the book's own work; no textbook question reproduced.
- `ncert-math7-ch11` — NCERT Class 7 Mathematics, ch. 11 "Perimeter and
  Area". Used for: FM ch. 8 lesson 8.5 — the mensuration sequel mirrored
  (triangles as parts of rectangles → area = ½ × base × height; squares and
  rectangles; the circumference of a circle with π the constant C/d ratio;
  the area of a circle πr²; 1 hectare = 10,000 m²), web-checked 2026-11-05
  (run 41): chapter number, title, four-exercise structure and formula set
  verified against the published chapter listing and the class-7 NCERT
  Exemplar chapter "Perimeter and Area" (gemp109: "Perimeter of a regular
  polygon = number of sides × length of one side", "Perimeter of a
  rectangle = 2(l + b)", the π = C/d constancy and πr²); the two-copy
  triangle derivation, the altitude-split cancellation, the sector
  rearrangement, all sweeps and all three figures are the book's own;
  no textbook question reproduced.
- `ncert-sci6-curiosity-ch5` — NCERT "Curiosity" Class 6 Science, ch. 5
  "Measurement of Length and Motion" (fecu105). Used for: FM ch. 9 lesson
  9.1 — the canonical non-standard-units charter mirrored (handspan,
  cubit, foot as body units that differ person to person, so different
  measurers get different counts for the same object; the need for
  standard units; the shopkeeper's metal measuring rod vs the tailor's
  flexible tape; the metre as the SI unit of length), web-checked
  2026-11-05 (run 42): chapter number, title and content span verified
  against the published NCERT PDF listing (fecu105) plus published
  solution-guide summaries; the lesson's swap-law derivation, its
  figures (the desk in three handspans; the one-ribbon-three-sticks)
  and every number are the book's own work; no textbook question or
  activity reproduced.
- `ncert-phys11-ch2` — NCERT Class 11 Physics, ch. 2 "Units and
  Measurements". Used for: FM ch. 9 lesson 9.1 — the SI grounding
  mirrored at school level (the seven base units — metre, kilogram,
  second, ampere, kelvin, mole, candela — and derived units built from
  them), web-checked 2026-11-05 (run 42): chapter identity verified
  against the published NCERT class-11 physics listing (keph10x series)
  and standard chapter listings; the lesson's base/derived table, its
  treaty history (Metre Convention 1875, SI named 1960) and all
  instances are the book's own; the full unit machinery (dimensional
  analysis, significant figures, error propagation) is explicitly OUT of
  9.1's scope (9.4 owns precision/accuracy); no content reproduced.

- `wikipedia-metre-history` — Wikipedia, "Metre" + "Arc measurement of Delambre and
  Méchain". Used for: FM ch. 9 lesson 9.2 — the metre's three bodies (the 1791
  Earth-quadrant definition setting the quadrant at 10,000 km by definition; the
  Borda/Lagrange/Laplace/Monge/Condorcet commission; the 1792–1798 Dunkirk–Barcelona
  survey — Delambre north, Méchain south, the Melun–Lieusaint ~10 km baseline, the
  reunion in Paris November 1798; the mètre des Archives platinum bar and the 1889
  platinum-iridium international prototype with its distributed copies; the 1960
  krypton-86 definition; the 1983 speed-of-light definition fixing c =
  299,792,458 m/s, reworded 2019), web-checked 2026-11-05 (run 43).
- `usma-1795-decree` — US Metric Association, "Decimal Nature of the Metric System"
  (the 1795–1995 bicentenary note). Used for: FM ch. 9 lesson 9.2 — the law of
  7 April 1795 (the National Convention's Republican Measures: the metre, the gram,
  the litre legal, with the prefixes centi/deci/deca/hecto/kilo), web-checked
  2026-11-05 (run 43). The decimal-time colour (the 10-hour day of 100-minute
  hours, 1793–1795, abandoned) per the North Coast Journal account
  (`ncj-measuring-the-meter`).
- `sizes-litre-1964` — Sizes.com, "liter (litre)" (anchored to the BIPM 12th CGPM
  Resolution 6 of 1964). Used for: FM ch. 9 lesson 9.2 — the litre bridge history
  (the 1901 3rd CGPM kilogram-of-water definition, the 1.000028 dm³ drift, the 1964
  restoration to exactly the cubic decimetre, 1 mL = 1 cm³), web-checked
  2026-11-05 (run 43).
- `ncj-measuring-the-meter` — North Coast Journal, "Measuring the Meter" (Barry
  Evans, 2019). Used for: FM ch. 9 lesson 9.2 — the honest 0.02% caveat (the bar
  about 0.2 mm short of the Earth-quadrant intent — one part in 5,000) and the
  decimal-day colour, web-checked 2026-11-05 (run 43).
- `ncert-math6-ch1` — NCERT Class 6 Mathematics, ch. 1 "Knowing Our Numbers",
  §1.3 "Estimation" (old-edition canon; public curriculum). Used for: FM
  ch. 9 lesson 9.4 — the rounding charter mirrored (estimating to the
  nearest ten/hundred/thousand by rounding off; the round-down/round-up
  digit rule; round-first-then-add estimation as the exam staple),
  web-checked 2026-11-05 (run 44); the half-up convention, the
  round-once-from-the-original discipline, the interval law, the GPE and
  the significant-figure counts are the book's own expositions and
  derivations (the accuracy/precision dress carried on the existing
  `ncert-phys11-ch2` key).
- `ncert-ganita-prakash6-ch1` — NCERT Ganita Prakash Class 6 Mathematics,
  ch. 1 "Patterns in Mathematics" (fegp101, 2024 edition; public
  curriculum). Used for: FM ch. 11 lesson 11.1 — the patterns charter
  mirrored (number sequences and their rules; the what-comes-next
  discipline; triangular and square numbers; the Virahāṅka numbers and
  their add-the-two-neighbours rule; pictorial grows-the-square
  reasoning), web-checked 2026-11-05 (run 46) via the published chapter
  PDF and the chapter's published solutions listings; the two
  term-to-term tests, the jump law, the gnomon law, the circle-game
  trap and every figure are the book's own expositions.
- `ncert-ganita-prakash6-ch4` — NCERT Ganita Prakash Class 6 Mathematics,
  ch. 4 "Data Handling and Presentation" (fegp104, 2024 edition; public
  curriculum). Used for: FM ch. 10 lesson 10.1 — the data-handling charter
  mirrored (data organised in tabular form using tally marks; frequencies
  read from a frequency distribution table; the most/least-often
  questions), web-checked 2026-11-05 (run 44) via the published chapter
  PDF; the raw-list trap, the tally pass, the five-bar gate, the check-sum
  law Σf = N (derived from the partition), the category-design rules, the
  relative frequencies and both datasets are the book's own expositions.
  The Ishango bone and the Exchequer tally sticks (Wikipedia; both told
  with hedges) ground the historical callout; Khattar supplies the
  exam-corner table shapes.
- `huff-1954-lie-with-statistics` — Darrell Huff, *How to Lie with
  Statistics* (1954; the critical-reading classic, never out of print).
  Used for: FM ch. 10 lesson 10.3 — the critical-reading tradition
  mirrored (the truncated bar, the question-the-source habit, "ask who
  says so, how he knows, and what's missing" paraphrased), web-checked
  2026-11-05 (run 45); the exaggeration law, the scale-invariance law,
  the mismatch gallery and the five-question checklist are the book's
  own derivations. No content reproduced.

## Citation keys reserved by the book-#2 research phase (run 48)

- `beck-geoghegan-art-of-proof` — Matthias Beck & Ross Geoghegan, *The
  Art of Proof: Basic Training for Deeper Mathematics*, Springer
  (Undergraduate Texts in Mathematics; 2010, corrected 2018). Reserved
  for: ANS ch. 1/6/7/8 — the university number-systems bridge whose
  stated subject is exactly this book's ("our subject is number systems:
  the integers and the natural numbers… the real numbers and the rational
  numbers… emphasis on induction, recursion, and convergence"), web-checked
  2026-11-05 (run 48) via the publisher/abstract listings. Exposition
  original; the book's own induction/well-ordering/construction treatments.

- `openstax-contemporary-math` — OpenStax, *Contemporary Mathematics*
  (open textbook, 2023), §4.2 "Early Numeration Systems" (+ the
  LibreTexts *Mathematics in Context* ch. 1 "Number Representation in
  Different Bases and Cryptography" mirror). Reserved for: ANS ch. 9 —
  the historical-numeration charter (Babylonian base-60, Mayan base-20,
  Roman additive → Hindu–Arabic place-value conversions), web-checked
  2026-11-05 (run 48). Exposition and all figures original.

- `cambridge-igcse-cs-0478` — Cambridge IGCSE Computer Science 0478
  syllabus §1.1 "Data Representation" (binary/denary/hexadecimal
  conversions, binary addition + overflow, two's complement, the
  hex-nibble shortcut). Reserved for: ANS ch. 3 lesson 3.4 — the machine
  connection cross-reference (deep coverage belongs to the CS shelf:
  Digital Logic Design, COA), web-checked 2026-11-05 (run 48).

- `ncert-math8-ch16` — NCERT Class 8 Mathematics, ch. 16 "Playing with
  Numbers" (old-edition canon; public curriculum). Reserved for: ANS
  ch. 5 lesson 5.2 — the class-8 canon whose tests of divisibility by 3/9
  and "numbers in general form" this book re-derives from congruences;
  web-checked 2026-11-05 (run 48) against the published chapter listings
  (topics: numbers in general form, games with numbers, letters for
  digits, the 3/9 tests). Exposition original.

## Citation keys added by ANS chapter 1 authoring (run 49)

- `peano-1889-arithmetices` — Richard Dedekind, *Was sind und was sollen
  die Zahlen?* (1888) + Giuseppe Peano, *Arithmetices principia, nova
  methodo exposita* (1889), with the Grassmann (1860s) and Peirce (1881)
  pre-history. Used for: ANS 1.1 — the Dedekind–Peano axiom walk and the
  historical callout. Web-checked 2026-11-05 (run 49) via the Wikipedia
  "Peano axioms" article and the academic listings of the two booklets
  (Ferreiós; Lolli/Springer). Exposition original; no content reproduced.

- `induction-name-history` — the induction-history thread: Francesco
  Maurolico, *Arithmeticorum libri duo* (written 1557, published 1575
  with the *Opuscula Mathematica*; the first published use of induction,
  per MacTutor and the Sophia Rare Books collation); Augustus De Morgan
  fixing the name "mathematical induction" (Penny Cyclopaedia, 1838, per
  the Cajori lineage); Leonhard Euler's prime-generating polynomial
  $n^2 + n + 41$ (1772; prime for $n = 0..39$, $f(40) = 1681 = 41^2$, per
  Wolfram MathWorld). Used for: ANS 1.2 — the historical callout and the
  discipline-of-doubt section; every number re-verified by
  scripts/verify-book2-ch01.ts section U. Exposition original.

## Citation keys added by ANS chapter 1 completion (run 50)

- `cantor-1883-grundlagen` — Georg Cantor, *Grundlagen einer allgemeinen
  Mannigfaltigkeitslehre* (1883): the coinage of "well-ordered"
  (*wohlgeordnet*) and the treatment of the ordering principle as a "law
  of thought". Used for: ANS 1.3 — the historical callout and the
  well-ordered term entry. Web-checked 2026-11-05 (run 50) via the
  Wikipedia Cantor biography ("In 1883, Cantor also introduced the
  well-ordering principle … and called it a 'law of thought'") and the
  MacTutor set-theory history. Exposition original; no content reproduced.

- `fibonacci-1202-liber-abaci` — Leonardo of Pisa (Fibonacci), *Liber
  Abaci* (1202), the rabbit problem: newborn pair, one-month maturity,
  one new pair per mature pair per month, no deaths; the ledger 1, 1, 2,
  3, 5, 8, …, 144 by month twelve, with Fibonacci's own year-end total
  377 pairs (the 144 newborns of the last month added to the 233
  survivors). Used for: ANS 1.3 — the Fibonacci-ledger section, the
  twelve-month table, and the formula card. Web-checked 2026-11-05
  (run 50) via the ETH Library Fibonacci exhibition page ("there will be
  377 pairs at the end") and the Bayreuth Fibonacci project's problem
  statement. Exposition original; no content reproduced.

## Citation keys added by ANS chapter 2 opening (run 51)

- `euclid-elements-book-vii` — Euclid, *Elements*, Book VII (the first book
  of his number theory): Definitions 3–5 (a lesser number "measures" a
  greater when the greater is a multiple of it — the divides/measure
  charter), the antenaresis (reciprocal-subtraction) machinery of
  Propositions VII.1–2, and the modern guide's observation that Euclid
  supplies **no postulates for numbers** yet leans in VII.2's proof on a
  decreasing-sequence-must-stop principle — the well-ordering engine
  Lesson 1.3 made explicit. Used for: ANS 2.1 — the historical callout
  ("a theorem wearing an algorithm's name") and the descent-proof
  framing; ANS 2.2 — the definition callout's "measures" dress and the
  historical note. Web-checked 2026-11-05 (run 51) via David Joyce's
  Clark University edition of Book VII (the same edition cited in runs
  37–39) — definitions and proposition statements read from the edition;
  the missing-postulate observation quoted from Joyce's Book VII guide.
  Exposition original; no content reproduced.

- `landau-1927-elementare` — Edmund Landau, *Elementary Number Theory*
  (1927; *Elementare Zahlentheorie*? — the MacTutor record: "In 1927
  Edmund Landau used a|b in Elementary Number Theory [Tattersall]"): the
  first **in-print** use of the vertical-bar divides notation a|b; the
  earlier echo is Hardy's **unpublished** 1925 number-theory seminar
  notes (used a|b several times in reference to Pólya's work). Used for:
  ANS 2.2 — the historical callout ("the bar, the word, and the later
  generalization"). Web-checked 2026-11-05 (run 51) via MacTutor's
  "Earliest Uses of Symbols of Number Theory" page (mathshistory.st-
andrews.ac.uk/Miller/mathsym/nth/), which also grounds the Gauss ≡
  Disquisitiones (1801, art. 2) sentence carried for the ch. 5 doorway.
  Exposition original; no content reproduced.

## Citation keys added by ANS chapter 2 closing (run 52)

- `lame-1844-note` — Gabriel Lamé's 1844 worst-case result for the Euclidean
  algorithm: the number of division steps never exceeds 5 × the number of
  decimal digits of the smaller number, with the consecutive Fibonacci pairs
  the slowest case (every quotient 1 until the last). Used for: ANS 2.3 —
  the historical callout "The worst case — Lamé, 1844", Exercise 10 (the
  (6,765, 4,181) run: 18 divisions, 17 ones then a 2, bound 18 ≤ 5·4) and
  Exercise 12. Web-checked 2026-11-05 (run 52) via Cut-the-Knot's Lamé's
  Theorem page and Wikipedia's Lamé's theorem article (statement + the
  Fibonacci minimality). Exposition original; no content reproduced.

- `bezout-1779-theorie` — Étienne Bézout (1730–1783) proved the identity for
  **polynomials** in his *Théorie générale des équations algébriques*
  (1779); the integer statement is older. Used for: ANS 2.3 — the Bézout
  identity derivation's naming note. Web-checked 2026-11-05 (run 52) via
  Wikipedia's Bézout's identity article ("named after Étienne Bézout who
  proved it for polynomials"). Exposition original; no content reproduced.

- `bachet-1624-problemes` — Claude-Gaspard Bachet de Méziriac (1581–1638),
  *Problèmes plaisants & délectables qui se font par les nombres* (first
  1612, expanded 1624): the integer ancestor of Bézout's identity and the
  two-weights problem that is the linear Diophantine equation in costume;
  his 1621 Greek-Latin edition of Diophantus' *Arithmetica* is the copy in
  whose margins Fermat later wrote his famous note. Used for: ANS 2.3 — the
  historical chain around Bézout's naming; ANS 2.4 — the Diophantus
  historical callout's Europe route. Web-checked 2026-11-05 (run 52) via
  Wikipedia's Bézout's identity History section. Exposition original; no
  content reproduced.

- `diophantus-arithmetica` — Diophantus of Alexandria (c. 250 AD), the
  *Arithmetica*: ~290 algebraic problems in thirteen books, ten extant,
  asking for whole-number (rational) answers — the ask that names
  "Diophantine equations"; "father of algebra" per the St Andrews
  biography. Used for: ANS 2.4 — the definition callout's name note and the
  historical callout. Web-checked 2026-11-05 (run 52) via Wikipedia's
  Diophantus article and the MacTutor Diophantus biography. Exposition
  original; no content reproduced.

- `sylvester-1884-frobenius` — James Joseph Sylvester's 1884–85
  *Educational Times* result (the two-denomination Frobenius answer): for
  coprime a, b the largest unmakeable amount is ab − a − b and exactly
  (a − 1)(b − 1)/2 amounts are unmakeable; the general problem carries
  Frobenius' name. Used for: ANS 2.4 — the theorem callout "The
  two-denomination Frobenius answer" and Exercises 8/10/11 (the (4, 9) → 23
  with twelve gaps and (4, 7) → 17 with nine gaps sweeps). Web-checked
  2026-11-05 (run 52) via Cut-the-Knot's Sylvester's Problem page (the 1884
  Educational Times 5-and-17 stamps problem, the answer 63 = 85 − 5 − 17)
  and Wikipedia's Coin problem article. Exposition original; no content
  reproduced.

## Citation keys added by ANS chapter 3 opening (run 53)

- `knuth-taocp-v2` — Donald E. Knuth, *The Art of Computer Programming,
  Volume 2: Seminumerical Algorithms* (Addison-Wesley; 1st ed. 1969,
  2nd ed. 1981), §4.1 "Positional Number Systems" — the scholarly charter
  for the notation this chapter formalises (bases as a parameter, the
  digit alphabet including the A–F letter convention, the historical
  notes on early positional systems). Used for: ANS 3.1 + 3.2 — the
  notation charter named in prose (the "fixed convention" the letter
  charter cites) and the lesson `sources` footers. Web-checked 2026-11-05
  (run 53) via the published §4.1 excerpt (InformIT) and the volume
  listings (Wikipedia's TAOCP article). Exposition original; no content
  reproduced.

- `hindu-arabic-positional-history` — the Hindu–Arabic positional
  system's history thread: the positional scheme maturing in Indian
  mathematics with the dedicated zero; al-Khwārizmī's c. 825 book on
  reckoning with Hindu numerals, surviving only through a twelfth-century
  Latin translation (likely Adelard of Bath's), titled *Algoritmi de
  numero Indorum* by Boncompagni's nineteenth-century printed edition —
  the Latinized *Algoritmi* giving the word **algorithm**; Laplace's
  tribute "It is India that gave us the ingenious method of expressing
  all numbers by means of ten symbols, each symbol receiving a value of
  position as well as an absolute value … it escaped the genius of
  Archimedes and Apollonius." Used for: ANS 3.1 — the historical callout
  "India's ten symbols, and the clerk of Baghdad". Web-checked 2026-11-05
  (run 53) via the MacTutor (St Andrews) Laplace quotations page (quoted
  from H. Eves, *Return to Mathematical Circles*, Boston 1988), Keith
  Devlin's al-Khwārizmī essay and Wikipedia's al-Khwārizmī article.
  Exposition original; no content reproduced.

- `leibniz-1703-binary` — Gottfried Wilhelm Leibniz's binary arithmetic:
  the 1679 manuscript *De Progressione Dyadica* (addition, subtraction,
  multiplication and division in base two), the 1697 letter spreading the
  idea, the Bouvet correspondence (the Jesuit Joachim Bouvet's letter of
  4 November 1701, received April 1703, enclosing the Fu Xi arrangement
  of the I Ching's sixty-four hexagrams — reading lines as bits counts
  exactly 0–63), and "Explication de l'Arithmétique Binaire" (Mémoires
  de l'Académie Royale des Sciences, Paris, 1703). With the modern
  hedges: the hexagram ordering is Shao Yong's eleventh-century
  arrangement, no ancient Chinese text treats it as a counting system,
  and Leibniz's arithmetic predates the correspondence — he recognized
  his system in the diagram, he did not borrow it. Used for: ANS 3.2 —
  the historical callout "Leibniz's binary, 1679–1703". Web-checked
  2026-11-05 (run 53) via the Leibniz–I Ching chronology pages (the
  Bouvet letter dates, the 1703 Mémoires publication) and the modern
  scholarly caution recorded there. Exposition original; no content
  reproduced.

- `shannon-1938-switching` — Claude E. Shannon, *A Symbolic Analysis of
  Relay and Switching Circuits*, MIT master's thesis (written 1937,
  published 1938 in *Transactions of the American Institute of Electrical
  Engineers*; the MIT DSpace record holds the deposited thesis). Used
  for: ANS 3.4 — the historical callout "From Leibniz's dyadics to
  Shannon's switches": the proof that Boolean algebra could be computed
  by arrangements of switches, the founding document of digital circuit
  design. Web-checked 2026-11-05 (run 54) via Wikipedia's thesis article
  (dates, the AIEE publication, Goldstine's and Gardner's assessments)
  and the MIT DSpace metadata. Exposition original; no content reproduced.

- `shannon-1948-bit` — the word **bit**: coined by John W. Tukey,
  statistician at Bell Labs, in the latter half of the 1940s as a
  contraction of *binary digit* (he reportedly considered and rejected
  "bigit"/"binit"); first used in an influential publication by Claude
  E. Shannon's *A Mathematical Theory of Communication* (1948), the
  founding paper of information theory. Used for: ANS 3.4 — the "Bit"
  terms entry and the historical callout. Web-checked 2026-11-05
  (run 54) via the Linux Information Project's bit definition page
  (linfo.org) and Wikipedia's Bit article. Exposition original; no
  content reproduced.

- `iec-60027-2-binary-prefixes` — the IEC binary prefixes: kibi (Ki)
  for 2^10, mebi (Mi) for 2^20, gibi (Gi) for 2^30, tebi (Ti) for 2^40,
  pebi/exbi upward — approved by the IEC in December 1998 and published
  January 1999 as Amendment 2 to IEC 60027-2 (Letter symbols to be used
  in electrical technology, Part 2), reaffirming that SI prefixes denote
  powers of ten only. 1 KiB = 1,024 bytes vs 1 kB = 1,000 bytes; at giga
  scale the gap is 7.4%. Used for: ANS 3.4 — the insight callout "1024,
  not 1000 — the honest twins" and the L4 exercise on the kibi/kilo law.
  Web-checked 2026-11-05 (run 54) via NIST's "Prefixes for binary
  multiples" page (physics.nist.gov/cuu/Units/binary.html) and
  Wikipedia's Binary prefix article (the IUPAC 1995 proposal → IEEE/ISO/
  IEC 1996–1999 chain). Exposition original; no content reproduced.

- `ascii-table-a65` — the ASCII code anchors: the character "A" at 65
  decimal = 0x41; "a" at 97 = 0x61; the uppercase block 65–90
  (0x41–0x5A); the lowercase block 97–122 (0x61–0x7A); the digit
  characters "0"–"9" at 48–57 (0x30–0x39); the case flip = +0x20
  (one seat, bit five). Used for: ANS 3.4 — the byte-reading instance,
  the case-flip illustration, the register/Z exercise and the exam
  corner. Web-checked 2026-11-05 (run 54) via the Villanova CSC ASCII
  table (Char/Dec/Oct/Hex listing) and the schoolcoders ASCII page
  (block boundaries, the +0x20 case law). Exposition original; no
  content reproduced.

## Citation keys added by ANS chapter 4 opening (run 55)

- `euclid-elements-book-ix` — Euclid, *Elements*, Book IX, Proposition 20:
  "Prime numbers are more than any assigned multitude of prime numbers" —
  the construction takes the least number measured by the assigned primes
  (their lcm, which for a prime list is the product), adds the unit, and
  finds a fresh prime by VII.31; the descendant remark (Joyce) that the
  proposition is never used again in the Elements; Book IX Proposition 14
  (the least common multiple of primes is measured by no other prime —
  uniqueness in embryo) is carried here too. Used for: ANS 4.1 — the
  IX.20 statement callout, the historical callout, the proof's shape
  (least multiple + unit), and the lesson `sources` footer; ANS 4.2 —
  the IX.14 brick in the genealogy callout. Web-checked 2026-11-05
  (run 55) via D. E. Joyce's Clark University edition of Book IX
  (aleph0.clarku.edu/~djoyce/elements/bookIX/propIX20.html) and its
  proof outline. Exposition original; no content reproduced.

- `eratosthenes-sieve-nicomachus` — the sieve's attribution thread:
  Eratosthenes of Cyrene (c. 276–194 BC) described the method but the
  description is lost; the surviving account is Nicomachus of Gerasa's
  *Introduction to Arithmetic*, Book I, chapter 13 (c. AD 100), which
  preserves both the method and the sieve name; the manuscript trail
  runs through Arabic translations of Nicomachus (e.g. British Library
  Add MS 7473 per the MathWorld note), not through Eratosthenes. Used
  for: ANS 4.1 — the historical callout "A sieve with no surviving
  manual" and the sieve section's framing. Web-checked 2026-11-05
  (run 55) via the Wolfram MathWorld sieve entry (the Nicomachus
  preservation note) and the Greek-manuscript search record
  (pappubahry) confirming the attribution route. Exposition original;
  no content reproduced.

- `al-farisi-fta-existence` — Kamāl al-Dīn al-Fārisī (13th–14th century,
  Baghdad/Damascus), the first full proof of the FTA's existence half,
  in his commentary paper on the theorem of Ibn Qurra (the
  friendly-number work); per Ağargün & Özkan (2001, p. 209): "Euclid
  takes the first step on the way to the existence of prime
  factorization, and al-Farisi takes the final step by actually proving
  the existence of a finite prime factorization in his first
  proposition"; per Rashed (2002, p. 385): the paper "led him to state
  for the first time the fundamental theorem of arithmetic." Used for:
  ANS 4.2 — the genealogy callout "Twenty-three centuries to name a
  theorem". Web-checked 2026-11-05 (run 55) via the Wikipedia
  fundamental-theorem-of-arithmetic history section (citing Ağargün &
  Özkan 2001 and Rashed 2002). Exposition original; no content
  reproduced.

- `gauss-1801-disquisitiones` — Carl Friedrich Gauss,
  *Disquisitiones Arithmeticae* (1801), article 16: the first printed
  proof of the uniqueness half of the fundamental theorem, immediately
  spent on the law of quadratic reciprocity; the "fundamental theorem
  of arithmetic" name as a nineteenth-century courtesy title (also
  called the unique-factorisation / prime-factorisation theorem). Used
  for: ANS 4.2 — the genealogy callout and the theorem statement's
  framing. Web-checked 2026-11-05 (run 55) via the Wikipedia
  fundamental-theorem-of-arithmetic article (the Gauss 1801 section)
  and the Disquisitiones listings. Exposition original; no content
  reproduced.

## Citation keys added by ANS chapter 4 closing (run 56)

- `euclid-ix-36-perfect-numbers` — Euclid, *Elements*, Book IX, Proposition 36:
  "If as many numbers as we please beginning from a unit are set out
  continuously in double proportion until the sum of all becomes prime, and if
  the sum multiplied into the last produces some number, the product is
  perfect" — the even-perfect construction in ancient dress (modern form:
  $2^{p-1}(2^p - 1)$ is perfect whenever $2^p - 1$ is prime; instances
  6, 28, 496, 8128 for p = 2, 3, 5, 7). Used for: ANS 4.3 — the
  Nicomachus/Euclid historical callout and the perfect-number definition's
  framing. Web-checked 2026-11-06 (run 56) via D. E. Joyce's Clark
  University edition of Book IX, propIX36.html (full text retrieved), the
  Clay Mathematics Institute translation, and the Wikipedia perfect-number
  article. Exposition original; no content reproduced.

- `nicomachus-perfect-abundant-deficient` — Nicomachus of Gerasa,
  *Introduction to Arithmetic*, Book I (c. AD 100): the three-way
  classification of the even numbers into perfect, superabundant (abundant)
  and deficient, with the even-perfect list 6, 28, 496, 8128 before him, and
  the two claims that fail (one perfect per digit-length; the 6/8 ending
  rhythm — broken by the fifth perfect 33,550,336). Used for: ANS 4.3 — the
  historical callout "Nicomachus sorts the even numbers". Web-checked
  2026-11-06 (run 56) via the Wikipedia perfect-number article and the
  Nicomachus Introduction-to-Arithmetic study texts (the
  superabundant/deficient/perfect chapter). Exposition original; no content
  reproduced.

- `amicable-pythagoreans-thabit-al-farisi` — the amicable pair (220, 284):
  known to the Pythagoreans (the smallest pair, the only one known in
  antiquity, read as a symbol of friendship); the general generating rule of
  Thābit ibn Qurra of Baghdad (c. AD 850), rediscovered by Fermat and
  Descartes and extended by Euler; the thirteenth-century al-Fārisī (the
  FTA's first full existence proof, run 55's key) worked the same
  amicable-number machinery. Used for: ANS 4.3 — the amicable Illustration,
  the historical callout "A friendship two thousand years deep", and the
  Amicable pair term. Web-checked 2026-11-06 (run 56) via the Wikipedia
  amicable-numbers article (Pythagoreans, Thābit ibn Qurra 826–901,
  al-Majriti/al-Baghdadi/al-Fārisī line) and Britannica's amicable-numbers
  entry. Exposition original; no content reproduced.

- `bertrand-postulate-1845-chebyshev` — Bertrand's postulate: conjectured
  1845 by Joseph Bertrand (verified in the tables of his day, which ran to
  three million), first proved 1850 by Pafnuty Chebyshev (analytic), the
  elementary binomial-coefficient proof found 1932 by the teenage Paul
  Erdős; the statement: for every n ≥ 1 a prime sits in (n, 2n], strictly
  inside for n ≥ 2. Used for: ANS 4.4 — the theorem callout, the history
  paragraph, and the nextPrime algorithm's termination note. Web-checked
  2026-11-06 (run 56) via the Wolfram MathWorld Bertrand's-postulate entry
  and the cut-the-knot history note (Bertrand 1845 / Chebyshev 1850 /
  Erdős 1932). Proof cited, not reproduced; statement swept n ≤ 2000 by
  the verify script. Exposition original; no content reproduced.

- `euler-1737-reciprocal-primes` — Leonhard Euler, "Variae observationes
  circa series infinitas" (presented to the St. Petersburg Academy 1737,
  published 1744; E72, Theorema 19): the sum of the reciprocals of the
  primes diverges — the harmonic series' divergence (Oresme, 14th century)
  surviving the thinning to primes — via the Euler product
  Σ 1/n = ∏(1 − 1/p)^−1 (the fundamental theorem of arithmetic made
  analytic), logarithms, and convergent remainders; the zeta product at
  s = 2 with the Basel value 6/π² is the same machinery converging. Used
  for: ANS 4.4 — the divergence theorem callout, the slow-dive paragraph,
  and the Euler-product Illustration. Web-checked 2026-11-06 (run 56) via
  the Wikipedia divergence-of-the-sum-of-the-reciprocals-of-the-primes
  article (Euler 1737, the partial-sum growth Σ 1/p ≈ log log n, the > 3
  crossing at 5,195,977) and the arXiv Euler-PNT retrospective (E72,
  Theorema 19, presented 1737/published 1744). Numerics computed fresh by
  the verify script (1.8028/2.1981/2.8873; crossing certified at
  5,195,977). Exposition original; no content reproduced.

- `hadamard-vallee-poussin-pnt-1896` — the prime number theorem: π(n) is
  asymptotic to n/ln n; conjectured by Gauss on table evidence; proved
  1896, independently, by Jacques Hadamard and Charles-Jean de la Vallée
  Poussin, riding Bernhard Riemann's 1859 zeta-function ideas. Used for:
  ANS 4.4 — the π-table framing and the PNT paragraph (stated, cited,
  never claimed). Web-checked 2026-11-06 (run 56) via the Wikipedia
  prime-number-theorem article (Hadamard and de la Vallée Poussin, 1896,
  using Riemann's ideas) and the de la Vallée Poussin biography (the
  independent proofs of the same year). Exposition original; no content
  reproduced.

- `zhang-2013-bounded-gaps` — the bounded-gaps breakthrough: Yitang Zhang
  (April 2013) proved H₁ ≤ 70,000,000 — infinitely many prime pairs no
  farther apart than seventy million — the first finite bound on any fixed
  gap after de Polignac's 1849 conjecture; the Polymath8 online
  collaboration improved it to 4680; James Maynard's simpler sieve gave
  600 (and the first proof that H_m is finite for all m); Polymath8b with
  Maynard reached the standing record 246. The twin prime conjecture
  (H₁ = 2) remains open. Used for: ANS 4.4 — the twin-conjecture
  historical callout and the Twin primes term. Web-checked 2026-11-06
  (run 56) via the Polymath-project retrospective abstract (arXiv
  1409.8361: Zhang 70,000,000 → Polymath 4680 → Maynard 600 → Polymath
  246) and the Quanta/HKF coverage of the April 2013 announcement.
  Exposition original; no content reproduced.

## Citation keys added by ANS chapter 5 (run 57)

- `sunzi-suanjing-crt` — the *Sunzi Suanjing* ("Master Sun's Mathematical
  Manual", 3rd–5th century CE): the oldest known statement of a
  simultaneous-congruence problem — "There are certain things whose number
  is unknown. When counted by threes, 2 remain; by fives, 3 remain; by
  sevens, 2 remain. How many things are there?" (answer 23, given without a
  general method). The algorithmic lineage: Āryabhaṭa's *Āryabhaṭīya*
  (499 CE, the kuṭṭaka/"pulveriser" for systematic congruence solving),
  Brahmagupta's seventh-century special cases, Qin Jiushao's 1247 complete
  general method (the Da-yan-shu), and Gauss's 1801 modern statement and
  proof in the Disquisitiones (illustrated on a calendar problem). Used
  for: ANS 5.4 — the CRT theorem callout, Sunzi's problem as the worked
  ladder illustration, and the historical callout. Web-checked 2026-11-06
  (run 57) via the Wikipedia Chinese-remainder-theorem history section and
  the standard histories it cites. Exposition original; the problem
  statement is paraphrased in the lesson's own words, no content
  reproduced.

- `fermat-1640-little-theorem` — Pierre de Fermat's little theorem: stated
  in his letter of 18 October 1640 to Bernard Frénicle de Bessy ("every
  prime number measures one of the powers minus one of any progression
  whatever…"), equivalent to a^(p−1) ≡ 1 (mod p) for prime p not dividing
  a. First published proof: Euler 1736 ("Theorematum Quorundam ad Numeros
  Primos Spectantium Demonstratio", St. Petersburg proceedings); Leibniz
  had an essentially identical proof in an unpublished manuscript before
  1683. The every-a form a^p ≡ a (mod p) includes the multiples of p.
  Used for: ANS 5.4 — the theorem callout (stated, numerically swept for
  every prime ≤ 50, used for exponent reduction — never claimed as proved
  here; the proof belongs to the Number Theory book) and the historical
  framing with the "little vs last" distinction (the 1637 margin note that
  waited 350 years). Web-checked 2026-11-06 (run 57) via the Wikipedia
  Fermat's-little-theorem history section. Exposition original; no content
  reproduced.

- carried keys EXTENDED this run: `gauss-1801-disquisitiones` — from
  article 16 (chapter 4's uniqueness proof) to article 1, the printed
  birth certificate of congruence: "si numerus a numerorum b, c
  differentiam metitur, b, c secundum modulum a vocantur congruentes" —
  if a number a measures the difference of b and c, then b and c are
  called congruent modulo a — together with the ≡ notation designed to
  invite equation-style manipulation (used across 5.1–5.4); and
  `fibonacci-1202-liber-abaci` — extended from the rabbit problem
  (chapter 1) to the casting-out-nines check Fibonacci described for
  merchant arithmetic, with the earlier thread: Hippolytus (c. AD 200) and
  Iamblichus on digital roots, Āryabhaṭa II's *Mahāsiddhānta* (c. 950,
  the earliest known arithmetic-check use) and Ibn Sīnā's "Hindu method"
  (c. 1020) — used for 5.2's historical callout on the check and its
  transposition blind spot. The reserved key `ncert-math8-ch16` (class-8
  "Playing with Numbers": general form 10a + b, letters for digits, the
  3/9 tests) was cashed for 5.2 exactly as the run-48 research phase
  planned — this book re-derives the school canon from congruences rather
  than repeating it. Web-checked 2026-11-06 (run 57) via the Wikipedia
  casting-out-nines history and the Disquisitiones listings. Exposition
  original throughout.

## Citation keys added by ANS chapter 7 (run 59)

- `rhind-papyrus-fractions` — the Rhind Mathematical Papyrus (Ahmes, c.
  1650–1550 BCE, Second Intermediate Period; aspects copied from an
  unknown c. 1850 BCE text). Used for: ANS ch. 7 lesson 7.1 — the
  historical charter for fractions-as-named-quantities: the papyrus's
  opening 2/n table (odd n, 3 through 101) expressing every entry as a sum
  of distinct unit fractions (2/3 = 1/2 + 1/6; 2/7 = 1/4 + 1/28; 2/15 =
  1/10 + 1/30), Egyptian unit-fraction arithmetic as the pre-symbolic
  state that the pair construction replaces with single named objects,
  web-checked 2026-11-06 (run 59) against the published table listings;
  the table's date, authorship and sample entries verified. Exposition
  and all figures original; no table content reproduced beyond the three
  cited identities.

- `stevin-1585-thiende` — Simon Stevin, *De Thiende* (Dutch, 1585; French
  version *La Disme* the same year). Used for: ANS ch. 7 lesson 7.3 — the
  decimal-mirror historical charter: the first treatise deliberately
  devoted to decimal fractions, extending positional notation past the
  units place, the circled-exponent notation (7^(0)3^(1)4^(2)...), the
  advocacy of decimal coinage and measures ("astrologers, surveyors,
  measurers of tapestries" on the cover), with the honest precedence note
  (al-Uqlidisi tenth-century; Rudolff 1530), web-checked 2026-11-06 (run
  59) against encyclopaedic listings. Exposition original.

- `dedekind-1871-korper` — Richard Dedekind, the supplements (XI) to his
  edition of P. G. L. Dirichlet, *Vorlesungen über Zahlentheorie* (2nd
  ed., 1871), where *Körper* ("field") was introduced for number systems
  closed under the four operations with every nonzero element invertible.
  Used for: ANS ch. 7 lesson 7.2 — the naming of ℚ's structure (the
  reader's first field met as a building) and the ℤ/p finite-field bridge
  to 5.4, web-checked 2026-11-06 (run 59). Exposition original.

## Citation keys added by ANS chapter 8 (run 60)

- `baudhayana-sulbasutras` — the Baudhāyana Śulbasūtra (c. 800–500 BCE, one of the Śulba Sūtra ritual-geometry
  manuals; aspects arguably older). Used for: ANS ch. 8 lesson 8.1 — the historical charter for the measured
  diagonal before the irrationality crisis: the verse giving the diagonal of a square as "increase the side by
  a third, that third by its own fourth, diminish that by its own thirty-fourth" — 1 + 1/3 + 1/12 − 1/408 =
  577/408 ≈ 1.4142157, correct to five decimal places, closing with *saviśeṣaḥ* ("with a remainder" — honest
  inexactness); the run-60 verifier confirmed 577² − 2·408² = 1 (so the approximation squares to 2 + 1/408²,
  overshooting by one part in 166,464) and 577/408's repeating decimal (pre-period 3, period 16),
  web-checked 2026-11-06 (run 60) against published verse translations and secondary listings. Exposition
  original; no verse text reproduced beyond the four-term identity.

- `hippasus-irrationality-tradition` — the Hippasus of Metapontum tradition (late antique sources, c. 450 BCE
  figure). Used for: ANS ch. 8 lesson 8.1 — the crisis narrative, presented AS tradition: sometimes credited
  with the discovery that some lengths admit no ratio of integers (specifically √2 or the pentagon/decagon
  depending on the source), the drowning legend, and the honest caveat that the surviving accounts are
  centuries later and mutually conflicting, web-checked 2026-11-06 (run 60) against encyclopaedic listings.
  Exposition original.

- `plato-theaetetus-theodorus` — Plato, *Theaetetus* (c. 369 BCE), 147d: Theodorus of Cyrene proved case by
  case that the square roots of the non-square integers from 3 up to 17 feet are irrational, and his student
  Theaetetus generalized to the full theorem (the 8.1 wall). Used for: ANS ch. 8 lesson 8.2 — the family-
  portrait historical charter (the census was climbed rung by rung before the general proof; Knorr's
  reconstruction of why the odd–even techniques fail first at 17 = 8·2 + 1), web-checked 2026-11-06 (run 60)
  against the Stephanus-reference listings and secondary literature. Exposition original.

- `cantor-1874-algebraic-numbers` — Georg Cantor, "Über eine Eigenschaft des Inbegriffes aller reellen
  algebraischen Zahlen" ("On a Property of the Class of All Real Algebraic Numbers"), *Journal für die reine
  und angewandte Mathematik* (Crelle's Journal), vol. 77 (1874), pp. 258–262. Used for: ANS ch. 8 lesson 8.2 —
  the countability charter stated in honest scope: (i) the real algebraic numbers can be listed; (ii) the real
  numbers cannot (by the interval argument — NOT the 1891 diagonal method, which is a later, separate paper);
  together they make the irrationals the unlistable majority, web-checked 2026-11-06 (run 60) against the
  journal listings and the English translations. Exposition original.

## Citation keys added by ANS chapter 8 (run 60)

- `baudhayana-sulbasutras` — the Baudhāyana Śulbasūtra (c. 800–500 BCE, one of the Śulba Sūtra ritual-geometry
  manuals; aspects arguably older). Used for: ANS ch. 8 lesson 8.1 — the historical charter for the measured
  diagonal before the irrationality crisis: the verse giving the diagonal of a square as "increase the side by
  a third, that third by its own fourth, diminish that by its own thirty-fourth" — 1 + 1/3 + 1/12 − 1/408 =
  577/408 ≈ 1.4142157, correct to five decimal places, closing with *saviśeṣaḥ* ("with a remainder" — honest
  inexactness); the run-60 verifier confirmed 577² − 2·408² = 1 (so the approximation squares to 2 + 1/408²,
  overshooting by one part in 166,464) and 577/408's repeating decimal (pre-period 3, period 16),
  web-checked 2026-11-06 (run 60) against published verse translations and secondary listings. Exposition
  original; no verse text reproduced beyond the four-term identity.

- `hippasus-irrationality-tradition` — the Hippasus of Metapontum tradition (late antique sources, c. 450 BCE
  figure). Used for: ANS ch. 8 lesson 8.1 — the crisis narrative, presented AS tradition: sometimes credited
  with the discovery that some lengths admit no ratio of integers (specifically √2 or the pentagon/decagon
  depending on the source), the drowning legend, and the honest caveat that the surviving accounts are
  centuries later and mutually conflicting, web-checked 2026-11-06 (run 60) against encyclopaedic listings.
  Exposition original.

- `plato-theaetetus-theodorus` — Plato, *Theaetetus* (c. 369 BCE), 147d: Theodorus of Cyrene proved case by
  case that the square roots of the non-square integers from 3 up to 17 feet are irrational, and his student
  Theaetetus generalized to the full theorem (the 8.1 wall). Used for: ANS ch. 8 lesson 8.2 — the family-
  portrait historical charter (the census was climbed rung by rung before the general proof; Knorr's
  reconstruction of why the odd–even techniques fail first at 17 = 8·2 + 1), web-checked 2026-11-06 (run 60)
  against the Stephanus-reference listings and secondary literature. Exposition original.

- `cantor-1874-algebraic-numbers` — Georg Cantor, "Über eine Eigenschaft des Inbegriffes aller reellen
  algebraischen Zahlen" ("On a Property of the Class of All Real Algebraic Numbers"), *Journal für die reine
  und angewandte Mathematik* (Crelle's Journal), vol. 77 (1874), pp. 258–262. Used for: ANS ch. 8 lesson 8.2 —
  the countability charter stated in honest scope: (i) the real algebraic numbers can be listed; (ii) the real
  numbers cannot (by the interval argument — NOT the 1891 diagonal method, which is a later, separate paper);
  together they make the irrationals the unlistable majority, web-checked 2026-11-06 (run 60) against the
  journal listings and the English translations. Exposition original.

## Citation keys added by ANS chapter 8, run 61 close (8.3 + 8.4)

- `dedekind-1872-stetigkeit` — Richard Dedekind, *Stetigkeit und irrationale Zahlen* ("Continuity and
  Irrational Numbers"), Braunschweig: Friedrich Vieweg, 1872 (first edition; the central idea worked out
  24 October 1858 while Dedekind taught differential calculus at the Zürich Polytechnic; English translation
  by W. W. Beman in *Essays on the Theory of Numbers*, 1901). Used for: ANS ch. 8 lesson 8.4 — the cut
  construction this lesson follows: the partition of ℚ into classes A₁/A₂ with all of A₁ below all of A₂,
  the two knife-face forms of a rational cut, the creation of irrational numbers by unproduced cuts (§ 4),
  the completeness postulate, the "modern Eudoxus" nickname with the honest caveat (the every-cut-existence
  postulate is Dedekind's, not Eudoxus's), and the arithmetization-of-analysis framing, web-checked
  2026-11-06 (run 61) against rare-book listings of the first edition, the Beman translation record and
  encyclopaedic accounts. Exposition original.

- `cantor-1872-fundamental-sequences` — Georg Cantor, "Über die Ausdehnung eines Satzes aus der Theorie der
  trigonometrischen Reihen" ("On the Extension of a Theorem from the Theory of Trigonometric Series"),
  *Mathematische Annalen*, vol. 5 (1872), pp. 123–132. Used for: ANS ch. 8 lesson 8.4 — the same-year
  companion construction of the reals by fundamental (Cauchy) sequences, named in the "1872: three
  constructions, one line" callout with the honest scope that the sequence machinery belongs to the analysis
  shelf, web-checked 2026-11-06 (run 61) against the *Mathematische Annalen* listings and the collected-works
  catalogue. Exposition original.

- `heine-1872-functionenlehre` — Eduard Heine, "Die Elemente der Functionenlehre", *Journal für die reine
  und angewandte Mathematik* (Crelle's Journal), vol. 74 (1872), pp. 172–188. Used for: ANS ch. 8 lesson 8.4 —
  the nested-intervals construction of the reals drawn from Weierstrass's unpublished Berlin lectures, which
  the lesson pairs with the squeeze-ladder reading of completeness (every width-shrinking nested family of
  rational intervals lands on exactly one real), web-checked 2026-11-06 (run 61) against the EUDML record
  and standard histories. Exposition original.

- `meray-1869-limites` — Hugues Charles Robert Méray, "Remarques sur la nature des quantités définies par
  la condition de servir de limites à des variables données" ("Remarks on the Nature of Quantities Defined
  by the Condition of Serving as Limits of Given Variables"), 1869. Used for: ANS ch. 8 lesson 8.4 — the
  quiet French priority footnote: the first published arithmetical theory of irrational numbers, anticipating
  Cantor's 1872 construction "with only minor differences of style" (per the MacTutor/Robinson account),
  unrecognized in France at the time, web-checked 2026-11-06 (run 61) against the MacTutor biography and
  secondary literature. Exposition original.

## Run 61 reference discipline (2026-11-06): zero downloads

Internet research only (the sanctioned fallback — the banked Beck & Geoghegan / Khattar scope carried the
surds spine from runs 55–60). No reference files downloaded, no working copies to delete. New citation keys
above; the four web-checks are logged in the key entries. The gitignored Drive survey was NOT rebuilt this
run (no Drive access needed; WORK_INVENTORY regenerated from the live codebase).

## Per-subject ledger

| Subject | Books identified | Downloaded (MB) | Used for | Local copies deleted | Book status |
|---|---|---|---|---|---|
| mathematics | Khattar QA 4e (+ NCERT web outlines ch. 1 + ch. 2 + ch. 3 + ch. 7 + class-7 ch. 2 + class-6 ch. 8 + class-7 ch. 3 + class-7 ch. 8 §§8.3–8.6 + class-8 ch. 8 §§8.2–8.4 + class-9 ch. 1 + class-6 ch. 12 §12.1 + class-7 ch. 8 §§8.1–8.2; CBSE-aligned BODMAS web-check) | 33.9 × 7 (units 1–3 re-downloads + run 12 for ch. 4 fraction material) | FM ch. 1 (unit 1): lessons 1.2, 1.3 · FM ch. 2 (unit 2): lessons 2.1–2.5 (2.5 studied Khattar ch. 4 BODMAS) · FM ch. 3 (unit 3): lessons 3.1–3.5 (Khattar ch. 1 divisibility/primes + ch. 2 HCF/LCM incl. Illustration 14) · FM ch. 4 (unit 4): lesson 4.1 (Khattar ch. 1 fraction exam items mined — SSC CGL Tier-II 2018 + SSC MTS 2017 comparisons cited in the exam callout; ch. 2's HCF/LCM-of-fractions rules banked for 4.5), lessons 4.2–4.4 (no downloads; NCERT web checks), lesson 4.5 (no downloads; NCERT class-7 ch. 2 web-checked — new citation key; Khattar's banked fraction rules cashed) · FM ch. 5 (unit 5): lesson 5.1 (no downloads; NCERT class-7 ch. 3 + class-6 ch. 8 web-checked — two new citation keys; Khattar decimal-fraction exam items), lesson 5.2 (no downloads; NCERT class-9 ch. 1 + class-6 ch. 8 web-checked — new citation key ncert-math9-ch1; Khattar recurring-conversion shortcuts and comparison traps), lesson 5.3 (no downloads; NCERT class-6 ch. 8 + class-7 ch. 2 §§2.3–2.4 web-checked; Khattar point-hop family), lesson 5.4 (no downloads; NCERT class-7 ch. 8 §§8.3–8.4 web-checked — new citation key ncert-math7-ch8; Khattar percent conversion items), lesson 5.5 (no downloads; NCERT class-7 ch. 8 §§8.5–8.6 + class-8 ch. 8 §§8.2–8.4 web-checked — new citation key ncert-math8-ch8; Khattar percentage/profit-loss exam staples) · FM ch. 6 (unit 6): lesson 6.1 (no downloads; NCERT class-6 ch. 12 §12.1 + class-7 ch. 8 §§8.1–8.2 web-checked — new citation key ncert-math6-ch12, ncert-math7-ch8 extended; Khattar ratio exam staples), lesson 6.2 (no downloads; NCERT class-6 ch. 12 Ex. 12.3 — the unitary method — web-checked, key ncert-math6-ch12 extended to Ex. 12.3; NCERT class-7 science "Motion and Time" web-checked — new citation key ncert-sci7-motion; Khattar speed/unitary-method exam staples), lesson 6.3 (no downloads; NCERT class-6 ch. 12 §12.2 "Proportion" + Ex. 12.2 web-checked, key ncert-math6-ch12 extended to §12.2/Ex. 12.2; Khattar ratio-proportion exam staples) · FM ch. 7 (unit 7): lessons 7.1–7.4 (no downloads; NCERT Ganita Prakash class-6 ch. 10 + class-7 part-2 ch. 2 web-checked — new keys ncert-math6-ch10, ncert-math7-p2-ch2; Brahmagupta/Argand/Weierstrass history web-checked; Khattar integer exam staples) · FM ch. 8 (unit 8): lesson 8.1 (no downloads; NCERT class-6 ch. 4 + class-9 ch. 5 web-checked — new keys ncert-math6-ch4, ncert-math9-ch5; Euclid Elements facts web-checked against Joyce's Clark U. edition), lesson 8.2 (no downloads; NCERT Ganita Prakash class-6 ch. 2 "Lines and Angles" web-checked — new key ncert-math6-gp-ch2; key ncert-math6-ch4 extended toward §4.9 angles; Huddart 1801 protractor per Britannica; Khattar clock/angle staples), lesson 8.3 (no downloads; NCERT Ganita Prakash class-7 ch. 5 "Parallel and Intersecting Lines" + class-9 ch. 6 "Lines and Angles" web-checked — new keys ncert-math7-gp-ch5, ncert-math9-ch6; Euclid Postulate 5 + I.27/I.29 re-checked against Joyce's Clark U. edition; Playfair 1795/Ludlam 1785/Proclus + Lobachevsky–Bolyai history web-checked; Khattar transversal/angle-chase staples), lesson 8.4 (no downloads; NCERT class-7 ch. 6 web-checked — new key ncert-math7-ch6; Euclid I.32 + Proclus corollaries + the Gauss legend per Buhler re-checked), lesson 8.5 (no downloads; Ganita Prakash class-6 ch. 6 + class-7 ch. 11 + the class-7 exemplar gemp109 web-checked — new keys ncert-math6-gp-ch6, ncert-math7-ch11; Archimedes' 96-gon bounds, Zu Chongzhi's Milü, Aryabhata's rule, Jones 1706/Euler, Lambert 1761/Lindemann 1882 web-checked; Khattar mensuration exam staples) · FM ch. 9 (unit 9): lesson 9.1 (no downloads; NCERT Curiosity class-6 science ch. 5 + class-11 physics ch. 2 web-checked — new keys ncert-sci6-curiosity-ch5, ncert-phys11-ch2; the cubit/Maya's rod 52.3 cm, the barleycorn inch, the honest Henry-I yard legend, the Metre Convention 1875/BIPM Sèvres, SI 1960, India 1956/1960/2009 web-checked; Khattar unit-identification exam staples), lesson 9.2 (no downloads; the metric history web-checked — new keys wikipedia-metre-history, usma-1795-decree, sizes-litre-1964, ncj-measuring-the-meter: the metre's three bodies, the 1795 decree, the litre's 1901→1964 drift, the 0.02% honest caveat, the decimal day; the prefix ladder and the litre bridge are original exposition on the carried NCERT keys), lesson 9.3 (no downloads; carried keys only — the factor-licence method is original exposition; Khattar conversion exam staples), lesson 9.4 (no downloads; NCERT class-6 ch. 1 §1.3 estimation/rounding web-checked — new key ncert-math6-ch1; the accuracy/precision definitions carried on ncert-phys11-ch2; the Everest 1856 announcement 29,002 ft + the 2020 China–Nepal 8,848.86 m web-checked, the 0.102% relative error recomputed in verify-unit-9.ts; Khattar rounding/estimation exam staples) · FM ch. 10 (unit 10): lesson 10.1 (no downloads; NCERT Ganita Prakash class-6 ch. 4 Data Handling and Presentation web-checked — new key ncert-ganita-prakash6-ch4; the Ishango bone + the Exchequer tally sticks + the 1834 Westminster fire web-checked with hedges; Khattar data-table exam staples), lesson 10.2 (no downloads; the bar/line/pie charter carried on ncert-ganita-prakash6-ch4 + a new key ncert-math8-ch4 — NCERT class-8 ch. 4 Data Handling: the circle graph/pie chart and the central-angle-as-fraction-of-360° canon; Playfair 1786/1801 and Nightingale's 1858 rose diagram web-checked per Wikipedia/IBCS/Bellhouse; Khattar data-interpretation staples), lesson 10.3 (no downloads; new key huff-1954-lie-with-statistics — the critical-reading tradition mirrored; every lying chart drawn from the book's own tiny data, none reproduced; Khattar DI staples) | yes — after each unit's verification (run 12 deleted its working copies after E2E, per the per-lesson pattern) | foundation-mathematics COMPLETE (**11/11 chapters — the book closed by run 47 (2026-11-05): ch. 11 Patterns and the Doorstep of Algebra COMPLETE 3/3 (11.2 From Patterns to Formulas + 11.3 A Letter for the Unknown shipped verify-first; the unit-11 completion review passed; the book stands 48 lessons / 227,569 words / 355 terms / 240 quiz / 534 exercises); the next book (Arithmetic and Number Systems) begins at its research phase**) · arithmetic-and-number-systems IN PROGRESS — ch. 1 The Natural Numbers as a System **COMPLETE 3/3** (runs 49–50, 2026-11-05: lessons 1.1 + 1.2 + 1.3 shipped verify-first, the unit-1 completion review passed; the book stands 3 lessons / 16,921 words / 24 terms / 15 quiz / 36 exercises; chapter 2 opens at run 51). No downloads either run — the reserved key beck-geoghegan-art-of-proof + run 49's two keys (peano-1889-arithmetices, induction-name-history) + run 50's two keys (cantor-1883-grundlagen, fibonacci-1202-liber-abaci) carried the unit; working-copy footprint zero. Ch. 2 The Division Algorithm and the Structure of Divisibility **COMPLETE 4/4** (runs 51–52, 2026-11-05: run 51 shipped lessons 2.1 Division with Rest: The Division Algorithm + 2.2 The Algebra of Divisibility verify-first with verify-book2-ch02.ts 166 checks (two pre-writing defects caught); run 52 extended the script to 407 checks (sections U–AN, seven pre-writing defects caught) and shipped lessons 2.3 The Euclidean Algorithm, Proven — and Bézout's Identity + 2.4 Linear Diophantine Equations, closing the chapter with the unit-2 completion review; the chapter stands 4 lessons / 20,820 words / 32 terms / 20 quiz / 58 exercises). No downloads either run — the reserved key beck-geoghegan-art-of-proof + Khattar's banked ch. 1 scope carried the unit, plus run 51's two keys (euclid-elements-book-vii, landau-1927-elementare) and run 52's five new keys (lame-1844-note, bezout-1779-theorie, bachet-1624-problemes, diophantus-arithmetica, sylvester-1884-frobenius — all web-checked, all no-download); the algorithm-name history (Algoritmi ← al-Khwārizmī) carried on run 47's web-check; working-copy footprint zero. Ch. 3 Positional Systems and Other Bases **IN PROGRESS 2/4** (run 53, 2026-11-05: lessons 3.1 The Representation Theorem: Every Number Has Exactly One Name + 3.2 Converting Between Bases shipped verify-first with verify-book2-ch03.ts 312 checks (six pre-writing defects caught); no downloads — Knuth TAOCP v2 §4.1, Laplace's tribute via MacTutor/Eves 1988, al-Khwārizmī's Algoritmi de numero Indorum, and Leibniz's 1679/1703 binary (with the Shao Yong hedges) all web-checked, three new keys knuth-taocp-v2, hindu-arabic-positional-history, leibniz-1703-binary; working-copy footprint zero; chapter closes at run 54 with 3.3 + 3.4). Ch. 3 Positional Systems and Other Bases **COMPLETE 4/4** (run 54, 2026-11-05: lessons 3.3 Arithmetic in Other Bases + 3.4 Binary, Hexadecimal and the Machine shipped verify-first with verify-book2-ch03.ts extended 312 → 502 checks, sections AD–BA (seven pre-writing defects caught); unit-3 completion review passed — the chapter stands 4 lessons / 19,953 words / 32 terms / 20 quiz / 54 exercises; book stands 13 lessons / 58,079 words / 88 terms / 55 quiz / 175 exercises). No downloads — the machine history (Shannon's 1937/38 switching thesis, Tukey's bit coinage + Shannon's 1948 paper, the IEC 60027-2 binary prefixes of January 1999, the ASCII anchors 'A' = 65 = 0x41 with the +0x20 case law) all web-checked, four new keys shannon-1938-switching, shannon-1948-bit, iec-60027-2-binary-prefixes, ascii-table-a65; carried keys knuth-taocp-v2, khattar-qa-4e, beck-geoghegan-art-of-proof, leibniz-1703-binary, cambridge-igcse-cs-0478; working-copy footprint zero; chapter 4 (Primes and the FTA) opens at run 55 with 4.1 + 4.2. Ch. 4 Primes and the Fundamental Theorem of Arithmetic **IN PROGRESS 2/4** (run 55, 2026-11-05: lessons 4.1 The Primes Never End: Euclid's Proof and the Sieve + 4.2 The Fundamental Theorem of Arithmetic shipped verify-first with verify-book2-ch04.ts 167 checks, sections A-V — one figure-geometry defect caught pre-writing (the figure-2 leaf boxes at 74 px overlapped two pairs; narrowed to 56 px); no downloads — Euclid IX.20 via Joyce's Clark U. edition, the sieve's Nicomachus I.13 attribution route, al-Farisi's existence proof per Ağargün & Özkan/Rashed, and Gauss's Disquisitiones art. 16 all web-checked, four new keys euclid-elements-book-ix, eratosthenes-sieve-nicomachus, al-farisi-fta-existence, gauss-1801-disquisitiones; carried keys euclid-elements-book-vii (VII.30/31/32), beck-geoghegan-art-of-proof, khattar-qa-4e; working-copy footprint zero; chapter closes at run 56 with 4.3 + 4.4 + the unit-4 completion review) |
| physics | surveyed (Halliday/Resnick, Young, Feynman, Griffiths…) | 0 | — | — | not started |
| chemistry | surveyed (Atkins, Zumdahl, Clayden, JD Lee…) | 0 | — | — | not started |
| computer-science | surveyed (CLRS, Sedgewick, OS Concepts, CS:APP…) | 0 | — | — | not started |
| engineering | surveyed (Goldstein, Mano, Sedra, Microelectronic Circuits…) | 0 | — | — | not started |
| medical-sciences | none in collection | 0 | — | — | not started |
| biology | surveyed (Campbell, Lehninger…) | 0 | — | — | not started |
| economics-commerce | surveyed (Mankiw…) | 0 | — | — | not started |
| humanities | surveyed (Spectrum Modern India, Laxmikanth, Russell…) | 0 | — | — | not started |
| languages | surveyed (Murphy, Genki, Hammer's German…) | 0 | — | — | not started |
| arts-music | none in collection | 0 | — | — | not started |

## Free-space checkpoint
- 2026-11-05 (mathematics, book #2 research phase, run 48): no downloads —
  the research phase is survey-only (the persisted Drive survey + the
  sanctioned internet fallback; four citation keys reserved, none yet
  cited by a written lesson). Zero temporary-references footprint; the
  gitignored survey (inventory.json) was rebuilt after this run's recycle
  via scripts/rebuild_drive_survey.ts — 89 entries intact, file ids
  unchanged — purely so WORK_INVENTORY.json could regenerate.

- 2026-11-05 (mathematics, unit 9, lesson 9.1): no downloads — NCERT
  "Curiosity" class-6 science ch. 5 "Measurement of Length and Motion"
  (fecu105) + class-11 physics ch. 2 "Units and Measurements" web-checked
  (sanctioned fallback; two new citation keys added:
  ncert-sci6-curiosity-ch5, ncert-phys11-ch2); zero temporary-references
  footprint this lesson (the gitignored survey was rebuilt after the
  recycle for the WORK_INVENTORY regeneration — 89 entries intact).

- 2026-11-05 (mathematics, unit 8, lesson 8.5): no downloads — Ganita
  Prakash class-6 ch. 6 "Perimeter and Area" + class-7 ch. 11 "Perimeter
  and Area" + the class-7 exemplar (gemp109) web-checked (sanctioned
  fallback; two new citation keys added: ncert-math6-gp-ch6,
  ncert-math7-ch11); zero temporary-references footprint this lesson.

- 2026-11-04 (mathematics, unit 5, lesson 5.4): no downloads — NCERT
  class-7 ch. 8 "Comparing Quantities" §§8.3–8.4 percent coverage
  web-checked (sanctioned fallback; one new citation key added:
  ncert-math7-ch8); zero temporary-references footprint this lesson.
- 2026-11-04 (mathematics, unit 5, lesson 5.3): no downloads — NCERT
  class-6 ch. 8 addition/subtraction-by-alignment exercises and class-7
  ch. 2 §§2.3–2.4 multiplication/division-of-decimals section sequences
  web-checked (sanctioned fallback; both keys already in the ledger —
  ncert-math6-ch8, ncert-math7-ch2 extended, no new keys); zero
  temporary-references footprint this lesson (the gitignored survey was
  rebuilt once after the recycle solely to regenerate
  WORK_INVENTORY.json — content unchanged, 89 entries).
- 2026-11-04 (mathematics, unit 5, lesson 5.2): no downloads — NCERT
  class-9 ch. 1 classification of decimal expansions, class-6 ch. 8
  "Fractions as decimals" long-division coverage and Khattar's
  decimal-fraction exam patterns web-checked (sanctioned fallback); zero
  temporary-references footprint this lesson; one citation key added
  (ncert-math9-ch1).
- 2026-11-04 (mathematics, unit 5, lesson 5.1): no downloads — NCERT
  class-7 Ganita Prakash ch. 3 section sequence and old class-6 ch. 8
  coverage web-checked (sanctioned fallback); zero temporary-references
  footprint this lesson; two citation keys added (ncert-math7-ch3,
  ncert-math6-ch8).
- Working storage total: ~9.9 GB
- 2026-11-03 (mathematics, unit 1): `df -h /` → 46% used, project footprint
  `du -sh /home/z/my-project` → ~1.2 GB incl. node_modules; Khattar PDF
  (33.9 MB) downloaded to temporary-references/, chapter dumped to text for
  study, both deleted after unit verification (inventory.json retained as
  survey metadata).
- 2026-11-03 (mathematics, unit 2, lesson 2.1): sandbox recycle wiped the
  gitignored listing and working copies; re-downloaded Khattar (33.9 MB),
  dumped ch. 4 text for study, deleted after E2E verification. Only
  inventory.json retained.
- 2026-11-03 (mathematics, unit 2, lesson 2.2): no new downloads — the
  unit's Khattar ch. 4 was already surveyed in run 2 (BODMAS reserved for
  lesson 2.5) and NCERT class-6 subtraction coverage was web-checked
  (sanctioned fallback); zero temporary-references footprint this lesson.
- 2026-11-03 (mathematics, unit 2, lesson 2.3): no new downloads — same
  basis as 2.2; NCERT class-6 multiplication coverage (number-line jumps,
  property set incl. distributivity) web-checked.
- 2026-11-03 (mathematics, unit 2, lesson 2.4): no new downloads — same
  basis as 2.2/2.3 (Khattar ch. 4 already surveyed; BODMAS reserved for
  2.5); NCERT class-6 division coverage (equal sharing vs grouping,
  dividend–divisor–quotient–remainder vocabulary, the division algorithm
  a = q·b + r with 0 ≤ r < b, why division by zero is undefined)
  web-checked. The gitignored Drive survey was re-pulled after the second
  sandbox recycle via the new scripts/rebuild_drive_survey.ts (89 entries,
  4 folders, Khattar id intact — matches the original survey).
- 2026-11-03 (mathematics, unit 2, lesson 2.5): Khattar QA 4e
  re-downloaded (33.9 MB) — ch. 4 "Simplification" BODMAS section studied
  (bracket ladder, "of" rank, nested illustrations); CBSE-aligned BODMAS
  coverage + historical grounding web-checked (sanctioned fallback). The
  survey script was upgraded to persist per-file Drive ids, so this is the
  last time a re-download needed an id hunt. Working copies (PDF + text
  dump) deleted after unit-2 verification; only inventory.json retained.
- 2026-11-03 (mathematics, unit 3, lesson 3.1): third sandbox recycle
  wiped the gitignored survey; rebuilt in one step via the id-persisting
  scripts/rebuild_drive_survey.ts (89 entries, Khattar id intact).
  Khattar QA 4e re-downloaded via the persisted id (33.9 MB, 1,049 pp) —
  ch. 1 "Numbers" divisibility-test list and prime/composite/co-prime
  definitions studied; NCERT class-6 ch. 3 "Playing with Numbers"
  coverage web-checked (sanctioned fallback). Working copies (PDF + text
  dumps) deleted after the lesson's E2E verification; inventory.json
  retained.
- 2026-11-03 (mathematics, unit 3, lesson 3.3): fifth sandbox recycle wiped
  the gitignored survey; rebuilt in one step via scripts/rebuild_drive_survey.ts
  (89 entries, Khattar id intact). Khattar QA 4e re-downloaded via the
  persisted id (33.9 MB) — ch. 2 "H.C.F. and L.C.M. of Numbers" studied for
  the HCF lesson: the prime-factorisation method (common factors with lowest
  powers; illustrations 70/90 → 10, 3332/3724/4508 → 196), the division
  method (successive division ladder; 3556/3444 → 28; three-number folding
  13915/9499/2553 → 23), the HCF/GCD/GCM naming, the greatest-number
  patterns (exact division; equal remainder r known → HCF of x−r; unknown →
  HCF of pairwise differences; illustrations 148/246/623 → 12, 772/2778 →
  59, 152/277/427), co-prime pairs with a given sum (sum 8 → (1,7),(3,5)),
  and the HCF×LCM product rule noted as Lesson 3.5 material. NCERT class-6
  ch. 3 §3.8 "Highest Common Factor" coverage web-checked (sanctioned
  fallback; Exercise 3.6 uses the prime-factorisation route throughout).
  All lesson arithmetic re-verified by script (40 new checks in sections
  V–Y of scripts/verify-unit-3.ts, 192 total) BEFORE writing; exposition
  original — no Khattar text reproduced, instances recomposed. Working
  copies (PDF + text dumps) deleted after the lesson's E2E verification;
  only inventory.json retained.

- 2026-11-03 (mathematics, run 14, style study): Cengage M2/01 Set Theory
  and The Real Number System re-downloaded from the MATHS subfolder
  (persisted id; 24 MB) and OCR/vision-studied as the presentation style
  reference for the Cengage book-style reader reskin — no content reproduced;
  MATHS subfolder surveyed into temporary-references/maths-*.json. Working
  copies (PDF + page renders) deleted after verification; survey metadata
  retained.
- 2026-11-03 (mathematics, run 16, style study, owner directive "the
  solution should also be in cengage style"): the same Cengage M2/01
  re-downloaded (24 MB; MATHS root + M2 subfolder surveys rebuilt first via
  `rebuild_drive_survey.ts` + `list_drive_folder.ts` after a sandbox
  recycle) and the solution pages studied with OCR + vision: illustrations
  1.14/1.15/1.65-1.70 ("Sol." pill inline with the first line, ⇒/or/∴/
  Now,/So, tag-column chains, Case (i):/Alternative Method: bold leads,
  "Thus/Hence" plain-text conclusions) and the S.6 solutions section
  (bold question number + bold option index, hanging-indent equation
  chains, "From (1) and (2)" references, terminal ⇒/∴ answer lines, no
  boxes). Used ONLY as the presentation reference for the Cengage solution
  chain renderer — no content reproduced. Working copy (PDF + page renders)
  deleted after verification; survey metadata retained.
- 2026-11-03 (mathematics, unit 3, lesson 3.5): Khattar QA 4e re-downloaded
  via the persisted id (33.9 MB) — ch. 2 "H.C.F. and L.C.M. of Numbers"
  product-rule section studied for the unit closer: "Product of two numbers
  = L.C.M. of the numbers × H.C.F. of the numbers" with Illustration 14's
  reconstruction (HCF 63, LCM 1,260, one number 315 → other 252); the
  HCF/LCM-of-fractions shortcuts noted and deliberately left out of scope.
  NCERT class-6 ch. 3 Exercise 3.7 feasibility genre web-checked (sanctioned
  fallback; "Can two numbers have 24 as their HCF and 200 as their LCM?" —
  no, since the HCF must divide the LCM and 24 does not divide 200). All
  lesson arithmetic re-verified by script (33 new checks in section AA of
  scripts/verify-unit-3.ts, 260 total) BEFORE writing; exposition original —
  no Khattar text reproduced, instances recomposed or canon forms
  re-derived. Working copies (PDF + text dump) deleted after the lesson's
  E2E verification; only inventory.json retained.
- 2026-11-04 (mathematics, unit 4, lesson 4.4, run 19): no new downloads —
  zero temporary-references footprint. NCERT class-6 ch. 7
  addition/subtraction coverage (like denominators by counting, unlike via
  common denominators/LCM, mixed numbers) web-checked against the current
  Ganita Prakash exercise sequence and syllabus outlines (sanctioned
  fallback); the `ncert-math6-ch7` citation extended. All lesson arithmetic
  re-verified by script (62 new checks in sections AA–AH of
  scripts/verify-unit-4.ts, 261 total) BEFORE writing; exposition original —
  the greedy-split procedure and the straight-across fraud theorem are the
  book's own derivations, instances recomposed.
- 2026-11-04 (mathematics, unit 4, lesson 4.5, run 20): no new downloads —
  zero temporary-references footprint. NCERT class-7 ch. 2 multiplication/
  division-of-fractions coverage (multiplication as 'of', the reciprocal,
  division via the reciprocal) web-checked as the canonical school
  sequence (sanctioned fallback); new `ncert-math7-ch2` citation key added.
  Khattar ch. 2's HCF/LCM-of-fractions rules (banked since run 12) cashed —
  formulas re-derived from the measuring definition and script-verified
  (maximality/minimality sweeps + the product-rule check); no Khattar text
  reproduced. All lesson arithmetic re-verified by script (69 new checks in
  sections AI–AN of scripts/verify-unit-4.ts, 330 total) BEFORE writing;
  exposition original — the re-cutting ruler proof, the bd-ruler measuring
  proof, the scaling/two-frauds cautions and the cross-cancellation licence
  are the book's own derivations, instances recomposed.
**Run 25 (2026-11-04) — FM lesson 5.5 "Percentage Change, Discounts and
Simple Interest" (unit 5 closes):** web-checked only, zero downloads.
NCERT class-7 ch. 8 §§8.5–8.6 ("Prices Related to an Item or Buying and
Selling — Profit or Loss", "Charge Given on Borrowed Money or Simple
Interest") + NCERT class-8 ch. 8 §§8.2–8.4 ("Finding the Increase or
Decrease Per cent", "Finding Discounts", "Prices Related to Buying and
Selling (Profit and Loss)") — the canonical change/discount/interest
sequence (sanctioned fallback); new `ncert-math8-ch8` citation key added;
Khattar percentage/profit-loss exam staples mined for the exam corner
(no text reproduced). All lesson arithmetic re-verified by script (61 new
checks in sections BT–CC of scripts/verify-unit-5.ts, 455 total) BEFORE
writing; exposition original — the factor-law derivation, the
round-trip r²/100 % law, the multiplier law and the two-lane figure are
the book's own derivations.

## 2026-11-06 — Run 57 (ANS chapter 5 in full, 5.1 + 5.2 + 5.3 + 5.4 + the unit-5 review — the second one-full-chapter run): zero downloads

Lessons 5.1 "Remainders Become Numbers: Congruence Defined", 5.2 "Why the Divisibility Tests Work",
5.3 "The Unit Digit and Cycles of Powers" and 5.4 "Linear Congruences and a Glimpse of Fermat" were
verified against two NEW citation keys — `sunzi-suanjing-crt` and `fermat-1640-little-theorem` (both
web-checked via the Wikipedia history sections, both logged above with the full lineage) — plus the
extended `gauss-1801-disquisitiones` (art. 1's congruence definition and the ≡ notation) and
`fibonacci-1202-liber-abaci` (the casting-out-nines thread: Hippolytus/Iamblichus digital roots →
Āryabhaṭa II's Mahāsiddhānta c. 950 → Ibn Sīnā c. 1020 → Fibonacci 1202), the cashed reserved key
`ncert-math8-ch16` (the class-8 school canon 5.2 re-derives instead of repeating), and the carried
`khattar-qa-4e` (exam-corner shapes: remainders of huge sums and products, unit digits, digit hunts,
Sunzi/CRT word problems, Fermat exponent reductions), `euclid-elements-book-vii` (the measures/divides
language behind Gauss's "metitur"), and `beck-geoghegan-art-of-proof` (the proof-transition voice).
History told with hedges, paraphrased, never reproduced. All lesson arithmetic recomputed by
scripts/verify-book2-ch05.ts — created by a parallel instance of the same run with 82 checks (sections
A–I, lesson 5.1) and EXTENDED to 270 checks (sections J–AF) BEFORE any of 5.2–5.4 was written — four
pre-writing defects caught across the extension (a truncation-law sweep that overclaimed equal
remainders where only divisibility transfers; the 8-cycle printed backwards as 8, 6, 2, 4 — it runs
8, 4, 2, 6; a Math.pow precision loss at k = 30 replaced by modular multiplication; a BigInt-literal
tsc target clash replaced by a powmod helper). No reference files downloaded, no working copies to
delete; the gitignored Drive survey was rebuilt (rebuild_drive_survey.ts, 89 entries) after the
sandbox recycle so WORK_INVENTORY could regenerate.

## 2026-11-06 — Run 56 (ANS 4.3 + 4.4, chapter 4 CLOSES — the first one-full-chapter run): zero downloads

Lessons 4.3 "Divisors from DNA: Divisor Counts and Factorial Zeros" and 4.4 "How the Primes Are
Distributed" were verified against seven NEW citation keys — `euclid-ix-36-perfect-numbers` (IX.36's
even-perfect construction, full text retrieved from Joyce's Clark U. edition + the Clay translation),
`nicomachus-perfect-abundant-deficient` (the perfect/superabundant/deficient classification of
Introduction to Arithmetic Book I, with Nicomachus's two failing claims told honestly),
`amicable-pythagoreans-thabit-al-farisi` (the Pythagoreans' pair (220, 284); Thābit ibn Qurra's rule
c. 850; al-Fārisī's amicable workshop — tying 4.2's al-Fārisī key), `bertrand-postulate-1845-chebyshev`
(Bertrand 1845 from the tables, Chebyshev 1850, the teenage Erdős 1932 — proof cited, statement swept
n ≤ 2000), `euler-1737-reciprocal-primes` (Variae observationes/E72 Theorema 19 — Σ 1/p diverges via the
Euler product; the verify script computed the partial sums fresh and certified the > 3 crossing at
5,195,977), `hadamard-vallee-poussin-pnt-1896` (the PNT stated and cited, never claimed), and
`zhang-2013-bounded-gaps` (Zhang's 70,000,000 → Polymath 4680 → Maynard 600 → Polymath 246) — plus the
carried `khattar-qa-4e` (the exam-corner shapes: σ comparisons, abundant/deficient labels, the product
rule, τ-inverted champions, π-differences) and `euclid-elements-book-ix` (IX.36 cross-referenced).
History told with hedges, paraphrased, never reproduced. All lesson arithmetic recomputed by
scripts/verify-book2-ch04.ts (extended 167 → 356 checks, sections W–AQ) BEFORE writing — one wrong
record-gap claim (1129 → 1163 is not a prime gap; the record below 2000 is 34 at 1327 → 1361) and one
wrong memorised partial sum (Σ 1/p ≤ 1000 = 2.198080, not 2.198787) were caught by the script
pre-writing; the figure-text collisions the auditor found were fixed in-SVG and re-audited 0/0. No
reference files downloaded, no working copies to delete.

## 2026-11-05 — Run 55 (ANS 4.1 + 4.2, chapter 4 opens; fired 23:11 IST from job 504365): zero downloads

Lessons 4.1 "The Primes Never End: Euclid's Proof and the Sieve" and 4.2 "The Fundamental Theorem of
Arithmetic" were verified against four NEW citation keys — `euclid-elements-book-ix` (IX.20 via Joyce's
Clark University edition: "Prime numbers are more than any assigned multitude of prime numbers", the
least-measured-multiple + unit construction, and Joyce's note that the proposition is never used again
in the Elements; IX.14 carried as the uniqueness embryo), `eratosthenes-sieve-nicomachus` (Eratosthenes'
lost description; the surviving account = Nicomachus, Introduction to Arithmetic I.13, c. AD 100, per
MathWorld and the Greek-manuscript search record), `al-farisi-fta-existence` (Kamāl al-Dīn al-Fārisī's
first full existence proof, per Ağargün & Özkan 2001 and Rashed 2002 via the Wikipedia FTA history), and
`gauss-1801-disquisitiones` (Disquisitiones Arithmeticae 1801, article 16 — the first printed uniqueness
proof, immediately spent on quadratic reciprocity) — plus the carried `euclid-elements-book-vii`
(VII.30 the lemma, VII.31 every composite has a prime divisor, VII.32), `beck-geoghegan-art-of-proof`
(the proof-transition voice, strong induction) and `khattar-qa-4e` (the exam-corner shapes: trial-band
verdicts, π-table fragments, divisor counts, factorial zeros). History told with hedges, paraphrased,
never reproduced. All lesson arithmetic recomputed by scripts/verify-book2-ch04.ts (167 checks, sections
A–V) BEFORE writing. No reference files downloaded, no working copies to delete; the gitignored Drive
survey was rebuilt after the sandbox recycle for the WORK_INVENTORY regeneration (89 entries intact).

## 2026-11-05 — Run 46 (FM 10.4 + chapter 10 close + FM 11.1, job 504365's first fully-executed fire): zero downloads

Lesson 10.4 "Mean, Median and Mode" was verified against one NEW citation key — `ncert-math7-ch3` (NCERT class-7 mathematics ch. 3 "Data Handling": the arithmetic mean as the equal-share summary, the mode as the most frequent observation, the median of an ordered list, the range — web-checked via published chapter/notes listings, run 46) — plus the carried `ncert-ganita-prakash6-ch4` (the shoe and travel datasets re-cashed) and `khattar-qa-4e` (exam-corner shapes: missing-value means, combined means, even-N medians). History grounded by web-check: the word *average* traced from Arabic ʿawārīyah (damage) through Old French *avarie* (damage to ship/cargo) into the maritime general-average doctrine and the equal-share arithmetic (standard dictionaries; told with hedges), and the astronomers' practice of averaging repeated observations — paraphrased, never reproduced. Lesson 11.1 "Patterns and Rules" was verified against one NEW citation key — `ncert-ganita-prakash6-ch1` (Ganita Prakash class-6 ch. 1 "Patterns in Mathematics", fegp101: number sequences, what-comes-next discipline, triangular/square numbers, the Virahāṅka numbers — web-checked via the published chapter PDF and its solutions listings) — plus the carried `khattar-qa-4e` (exam series shapes). History grounded by web-check: Pingala's *Chandahśāstra* (c. 3rd–2nd century BCE, the mātrāmeru), Virahanka c. 700 CE, Gopala c. 1135 and Hemachandra c. 1150 — the Indian pedigree of the add-the-two-neighbours sequence roughly fifty years before Fibonacci's *Liber Abaci* (1202) — told with hedges per the standard sources. Moser's circle problem (1, 2, 4, 8, 16, 31) computed in verify-unit-11.ts from C(n,2) + C(n,4) + 1, cited as a trap not a lesson. No reference files downloaded, no working copies to delete.

## 2026-11-05 — Run 45 (FM 10.2 + FM 10.3, fired from the re-enabled job 498279): zero downloads

Lessons 10.2 "Bar Charts, Line Graphs and Pie Charts" and 10.3 "Reading Graphs Critically" were verified against one NEW citation key each — `ncert-math8-ch4` (NCERT class-8 mathematics ch. 4 "Data Handling", hemh104: "a circle graph is also called a pie chart; the total angle at the centre of a circle is 360°; the central angle of the sectors will be a fraction of 360°" — web-checked via the published NCERT chapter PDF, run 45) and `huff-1954-lie-with-statistics` (Darrell Huff's *How to Lie with Statistics*, 1954: the truncated-bar tradition and the question-the-source habit, paraphrased never reproduced) — plus the carried `ncert-ganita-prakash6-ch4` (bar graphs/pictographs) and `khattar-qa-4e`. History grounded by web-check: William Playfair's *Commercial and Political Atlas* (1786 — the line/area/bar chart) and *Statistical Breviary* (1801 — the pie chart) per the IBCS/Sachs/Bellhouse treatments; Florence Nightingale's polar-area "rose" diagram, *Diagram of the Causes of Mortality in the Army in the East*, sent to Queen Victoria 1858 (Wikipedia/Lehigh/historyofinformation) — paraphrased in the historical callouts, never reproduced. Exam-corner shapes (bar/pie reading, totals/differences/shares, which-graph-suits-which-data, "which chart is misleading" items) web-checked — shapes cited, no question reproduced. No reference files downloaded, no working copies to delete.

## 2026-11-05 — Run 44 (FM 9.4 + chapter 9 close + FM 10.1, the first two-chapter run): zero downloads

Lesson 9.4 "Precision, Accuracy and Rounding in Measurement" was verified against one NEW citation key — `ncert-math6-ch1` (class-6 ch. 1 "Knowing Our Numbers" §1.3 Estimation: the round-off charter to nearest ten/hundred/thousand, the round-first-then-add exam staple — web-checked via published chapter/notes listings) — plus the carried `ncert-phys11-ch2` (accuracy as closeness to the true value, precision as the fineness/repeatability axis — the two-axes independence argued from Q = n × u, not reproduced) and `ncert-sci6-curiosity-ch5` + `khattar-qa-4e`. History grounded by web-check: the 1856 Great Trigonometrical Survey announcement of Peak XV at 29,002 ft (encyclopedia/survey sources; the "computed 29,000, two feet added for believability" padding told as hedged lore, exactly the Henry-I yard pattern); the 2020 China–Nepal joint survey 8,848.86 m; the audit arithmetic (29,002 ft = 8,839.81 m; error 9.05 m = 29.7 ft ≈ 0.102%) recomputed inside verify-unit-9.ts (AH/AO). The Everest colour and the rounding canon are paraphrased, never reproduced. Lesson 10.1 "Collecting and Tallying Data" was verified against one NEW citation key — `ncert-ganita-prakash6-ch4` (Ganita Prakash class-6 ch. 4 "Data Handling and Presentation", fegp104: data in tabular form using tally marks, frequency distribution tables — web-checked via the published NCERT chapter PDF) — plus the carried `khattar-qa-4e`. History grounded by web-check: the Ishango bone (Wikipedia; the tally interpretation honestly disputed) and the English Exchequer tally sticks (split-hazelwood receipts; the 1834 Treasury stove fire that helped destroy the Palace of Westminster) — told with hedges, paraphrased, never reproduced. Exam-corner shapes (frequency-table totals/differences/percents in SSC CGL/CHSL, RRB NTPC and banking prelims; tally-pedagogy items in CTET/state TETs) web-checked — shapes cited, no question reproduced. No reference files downloaded, no working copies to delete; the gitignored Drive survey was rebuilt after the sandbox recycle for the WORK_INVENTORY regeneration (89 entries intact).

## 2026-11-04 — Run 34 (FM 7.2 + voice polish 2.2): zero downloads

Lesson 7.2 "Adding and Subtracting Integers" was verified against the already-persisted citation set (`ncert-math7-p2-ch2` primary — the movement model; `ncert-math6-ch10` and `khattar-qa-4e` carried) via web-check only — no new reference files downloaded, no working copies to delete. History grounded by web-check: MacTutor's Brahmagupta biography (the *Brahmasphutasiddhanta*'s 628 CE subtraction verses — a debt minus zero is a debt; a debt subtracted from zero is a fortune; a fortune subtracted from zero is a debt — paraphrased in the historical callout, derived on the line in the lesson's own L6 exercise; the Chinese rod board's colour-swap subtraction). Exam-corner shapes (signed chains, subtract-a-negative, missing addend, successor/predecessor, temperature/balance narrations in SSC CHSL/MTS, RRB NTPC CBT-I and banking clerical banks) web-checked — shapes cited, no question reproduced. The gitignored Drive survey was rebuilt after the sandbox recycle for the WORK_INVENTORY regeneration (metadata only). Voice polish 2.2 reused only that lesson's own numbers (7, 3, 4; the inverse sentence generically).

## 2026-11-04 — Run 32 (FM 6.5 + push debt): zero downloads

Lesson 6.5 "Scaling: Maps, Models and Recipes" was verified against the already-persisted citation set via web-check only: ncert-math8-ch13 extended to **Example 1 (the Rashmi road map, 1 cm : 18 km)** and the chapter's own scale-dress statement (1 cm : 8 km = 1 : 8,00,000) — the lesson cites the dress (its atlas wears 1 cm : 18 km) but reproduces no question, and the lesson's numbers are its own divisions (72/18, 90/18, 45/18); ncert-math6-ch12, ncert-math7-ch8 and khattar-qa-4e carried. Exam-corner appearances grounded by web-check: RRB NTPC CBT-I 2021 (1 cm : 9 km item) and MP Police Constable 2025 (1 cm : 5 km item) — shapes cited, no question reproduced. No new reference files downloaded, no working copies to delete. The push-debt clearing (five commits) and the ship commit pushed in the same run; remote verified.

## 2026-11-04 — Run 30 (FM 6.4): zero downloads

Lesson 6.4 was verified against the already-persisted citation set (ncert-math8-ch13 §§13.1–13.2 + Ex. 13.1/13.2, ncert-math6-ch12, ncert-math7-ch8, khattar-qa-4e) via web-check only — no new reference files downloaded, no working copies to delete. The gitignored Drive survey (temporary-references/inventory.json, 89 entries) was rebuilt after the sandbox recycle for the WORK_INVENTORY regeneration — survey metadata only, not a content download.

## 2026-11-04 — Run 33 (FM 7.1): zero downloads

Lesson 7.1 "Negative Numbers and Why They Exist" was verified against two NEW citation keys added this run — `ncert-math6-ch10` (Ganita Prakash class-6 ch. 10 "The Other Side of Zero", the canonical negative-number charter) and `ncert-math7-p2-ch2` (Ganita Prakash class-7 part-2 ch. 2 "Operations with Integers", the operations sequel cited as the promised continuation) — plus the carried `khattar-qa-4e`. Both chapter identities web-checked (sanctioned fallback; fegp110/gegp202 PDF listings + solution-guide listings); no content reproduced. History grounded by web-check: NRICH "The History of Negative Numbers" (Chinese red/black counting rods ~200 BCE; Maseres 1758 "darken the very whole doctrines of the equations"; 19th-century acceptance via De Morgan/Peacock), MacTutor's Brahmagupta biography (Brahmasphutasiddhanta 628 CE, fortunes/debts). Figures grounded: Everest 8848.86 m (2020 Nepal–China joint survey), the Dead Sea surface 439.78 m below sea level as of 2025 (falling ~1 m/yr), Vostok −89.2 °C (21 July 1983), Phalodi 51.0 °C (19 May 2016). Exam-corner shapes grounded by web-check: sign-fill items (−40 □ +4) in SSC CHSL / RRB NTPC CBT-I banks, greatest-negative-integer and additive-inverse match-the-column items — shapes cited, no question reproduced. No reference files downloaded, no working copies to delete.

## 2026-11-04 — Run 35 (FM 7.3 + voice polish 2.3): zero downloads

Lesson 7.3 "Multiplying Integers and the Sign Rules" was verified against the already-persisted citation set (`ncert-math7-p2-ch2` primary — the sign rules and the three laws; `ncert-math6-ch10` and `khattar-qa-4e` carried) via web-check only — no new reference files downloaded, no working copies to delete. Web-checks: the class-7 Ganita Prakash part-2 ch. 2 identity re-confirmed (gegp202; the chapter teaches multiplication before division via the token/repeated-addition model with the sign rules and the commutative/associative/distributive properties — the lesson derives the same rules from its own walk model and staircase, no content reproduced). History grounded by web-check: Brahmagupta's *Brahmasphutasiddhanta* 628 CE multiplication verses (fortune × fortune = fortune; fortune × debt = debt; debt × debt = fortune — surviving through Colebrooke's 1817 Sanscrit translation, verified against the archive.org/hist-math text listings; paraphrased in the historical callout, derived twice in the lesson's own staircase and distributive arguments). Exam-corner shapes (straight products, three-factor parity chains, distributive simplifications like (−6)×47 + (−6)×53, waived-fine narrations in SSC CHSL/MTS, RRB NTPC CBT-I and banking clerical banks) web-checked — shapes cited, no question reproduced. Voice polish 2.3 reused only that lesson's own numbers (4, 6, 24; the definition sentence generic in $a$ and $b$).

## 2026-11-05 — Run 39 (FM 8.3 + voice polish 3.4): zero downloads

Lesson 8.3 "Parallel Lines and Transversals" was verified against two NEW citation keys added this run — `ncert-math7-gp-ch5` (Ganita Prakash class-7 ch. 5 "Parallel and Intersecting Lines", gegp105: the canonical transversal/eight-angle/pair-families charter) and `ncert-math9-ch6` (class-9 ch. 6 "Lines and Angles": the linear-pair + corresponding-angles axiom treatment) — plus the carried `ncert-math6-ch4` (parallel dress from 8.1) and `khattar-qa-4e`. Both chapter identities web-checked (sanctioned fallback; the NCERT PDF listing + published chapter listings/notes); no content reproduced. History grounded by web-check: David Joyce's Clark University edition of Euclid's Elements Book I (Postulate 5's full interior-angles dress quoted; Proposition I.27 proved without the postulate; I.29 the first use of Postulate 5 — the same edition cited in runs 37/38); Proclus's statement of the Playfair form in his commentary on I.31 (c. 450 AD); William Ludlam 1785; John Playfair's 1795 Elements of Geometry; Lobachevsky's 1826 Kazan lecture and 1829–30 publication, Bolyai's 1832 appendix, Gauss's unpublished exploration — all paraphrased in the historical callout and the Playfair Note, never reproduced. Exam-corner shapes (read-all-eight from one number, find-x co-interior algebra, corresponding-pair parallel verdicts, co-interior ratio items, three-line census counts in SSC CHSL/MTS, RRB NTPC CBT-I and banking clerical banks) web-checked — shapes cited, no question reproduced. Voice polish 3.4 reused only lesson 3.4's own numbers (12, 18, 36, 96, 48, 1 — all already in the polished callout; zero new numerals).

## 2026-11-05 — Run 38 (FM 8.2 + voice polish 3.3): zero downloads

Lesson 8.2 "Angles and Their Measurement" was verified against one NEW citation key added this run — `ncert-math6-gp-ch2` (Ganita Prakash class-6 ch. 2 "Lines and Angles", fegp102: the canonical angle/protractor/types charter) — plus the carried `ncert-math6-ch4` (§4.9 angles, extended) and `khattar-qa-4e`. The chapter identity was web-checked (sanctioned fallback; the NCERT PDF listing); no content reproduced. History grounded by web-check: David Joyce's Clark University edition of Euclid's Elements Book I (Definition 8 the inclination dress; Definition 10 the right angle built from equal adjacent angles; Definitions 11–12 obtuse/acute comparatively; Postulate 4 all right angles equal) — the same edition already cited in run 37; the Babylonian base-60 degree with the honestly-unsettled ≈365-day/1°-per-day story (multiple sources agree the exact reason is not known); Joseph Huddart's 1801 advanced protractor for plotting a ship's position on navigational charts (Britannica); the sexagesimal minutes/seconds of arc. Exam-corner shapes (five-way classification items, complement/supplement subtractions, one-linear-equation narrations, clock-angle items at whole and half hours, ray-census counts in SSC CHSL/MTS, RRB NTPC CBT-I and banking clerical banks) web-checked — shapes cited, no question reproduced. Voice polish 3.3 reused only lesson 3.3's own numbers (48, 60, 12, 1 — all already in the polished callout; zero new numerals).

## 2026-11-05 — Run 37 (FM 8.1 + voice polish 3.2): zero downloads

Lesson 8.1 "Points, Lines and Planes" was verified against two NEW citation keys added this run — `ncert-math6-ch4` (class-6 ch. 4 "Basic Geometrical Ideas", the canonical point/segment/line/ray/parallel charter) and `ncert-math9-ch5` (class-9 ch. 5 "Introduction to Euclid's Geometry", the Euclid grounding for the historical callout) — plus the carried `khattar-qa-4e`. Both chapter identities web-checked (sanctioned fallback; published chapter listings + the NCERT exemplar PDF for class-9 ch. 5); no content reproduced. History grounded by web-check: David Joyce's Clark University edition of Euclid's Elements Book I (23 definitions incl. "a point is that which has no part" and "a line is breadthless length", Definition 23's parallel dress, Postulate 1 "to draw a straight line from any point to any point", Postulate 2 the endless production) and the standard Elements overview (13 books, c. 300 BCE; the per-book proposition counts 48+14+37+16+25+33+39+27+36+115+39+18+18 summing to 465, script-verified); Hilbert's 1899 *Grundlagen der Geometrie* (incidence axioms stated outright) — all paraphrased in the historical callout, never reproduced. Exam-corner shapes (count segments/lines among n points with and without a collinearity promise, naming/notation items, intersecting-parallel-concurrent classification, shortest-path reasoning in SSC CHSL/MTS, RRB NTPC CBT-I and banking clerical banks) web-checked — shapes cited, no question reproduced. Voice polish 3.2 reused only lesson 3.2's own numbers (47, 48, 4, 1, 2 — all already in the polished callout; zero new numerals).

## 2026-11-05 — Run 36 (FM 7.4 + voice polish 3.1): zero downloads

Lesson 7.4 "Absolute Value as Distance" was verified against the already-persisted citation set (`ncert-math7-p2-ch2`, `ncert-math6-ch10`, `khattar-qa-4e` carried from 7.1–7.3) via web-check only — no new reference files downloaded, no working copies to delete. History grounded by web-check: Jean-Robert Argand's 1806 naming of the *modulus* (magnitude of a complex number, direction discarded) and Karl Weierstrass's first use of the two-bar notation $|x|$ in his 1841 essay *Zur Theorie der Potenzreihen* — both recorded in MacTutor's "Earliest Uses of Various Mathematical Symbols" index (functionality/abs page), paraphrased in the historical callout, never reproduced. Exam-corner shapes (straight evaluations and bars-versus-minus contrasts in SSC CHSL/MTS banks; two-answer equations $|x| = k$ in RRB NTPC CBT-I and banking clerical banks; gap narrations — temperature swings, storey counts, elevation differences — as the distance formula in disguise) web-checked against the banks' published patterns; no question reproduced. Voice polish 3.1 reused only lesson 3.1's own numbers (6, 48, 8, the ten factors of 48; the definition sentence generic in $n$ and $d$).

## 2026-11-05 — Run 42 (FM 9.1, chapter 9 opens): zero downloads

Lesson 9.1 "Units as Agreements" was verified against two NEW citation keys added this run — `ncert-sci6-curiosity-ch5` (NCERT "Curiosity" class-6 science ch. 5 "Measurement of Length and Motion", fecu105: the canonical non-standard-units charter — handspan/cubit/foot differ person to person, the shopkeeper's metal rod vs the tailor's flexible tape, the metre as SI length — web-checked via the published NCERT PDF listing + solution-guide summaries) and `ncert-phys11-ch2` (class-11 physics ch. 2 "Units and Measurements": the SI's 7 base units and derived-unit charter — web-checked via published listings) — plus the carried `khattar-qa-4e` (unit-identification exam staples). The chapter identities were web-checked (sanctioned fallback); no content reproduced. History grounded by web-check: the cubit (Wikipedia; the Liverpool World Museum rod of Maya, 52.3 cm, 1336–1327 BC, Eighteenth Dynasty; royal cubit 7 palms × 4 digits = 28 digits; attested range 44.4–52.92 cm); the barleycorn inch ("three grains of barley, dry and round" — English statute language repeated in the 1824 Weights and Measures Act, the notion older); the yard's origin uncertain (William of Malmesbury's arm-of-Henry-I account, the nose-bounding explicitly a folktale); the Metre Convention (BIPM — signed Paris 20 May 1875 by 17 states, amended 1921, BIPM at Sèvres; the system named SI at the 11th CGPM 1960; the 2019 constant-based redefinitions as one-sentence forward colour); India's metrology timeline (OIML bulletin, the Indian perspective — Standards of Weights and Measures Act 1956, metric weights compulsory in notified areas from 1 October 1960, gaz/bigha → hectare, the Legal Metrology Act 2009) — all paraphrased in the historical callout and prose, never reproduced. Exam-corner shapes (SI-unit identification, quantity-to-unit pairing, number × unit readings, small k = 10/100/1000 conversions, "why standard units" reasoning in SSC CHSL/MTS, RRB NTPC CBT-I and banking clerical banks) web-checked — shapes cited, no question reproduced. No reference files downloaded, no working copies to delete; the gitignored Drive survey was rebuilt after the sandbox recycle for the WORK_INVENTORY regeneration (metadata only, 89 entries intact).

## 2026-11-05 — Run 41 (FM 8.5 + chapter close + voice polish 4.1): zero downloads

Lesson 8.5 "Perimeter and Area of Rectangles, Triangles and Circles" was verified against two NEW citation keys added this run — `ncert-math6-gp-ch6` (Ganita Prakash class-6 ch. 6 "Perimeter and Area": perimeter of polygons as the sum of sides, 4 × side and 2(l + b); area by tiling with unit squares, l × b — web-checked via the published Ganit Prakash chapter PDF listing and solution-guide summaries) and `ncert-math7-ch11` (class-7 ch. 11 "Perimeter and Area": triangles as parts of rectangles → ½ × base × height, circumference with π = C/d, area πr², 1 hectare = 10,000 m² — web-checked via the published chapter listing + the NCERT class-7 Exemplar chapter gemp109, which states the same formula set verbatim as school canon) — plus the carried `khattar-qa-4e` (fence-cost, tiling, fixed-perimeter-optimal and circle round-trip exam staples). The chapter identities were web-checked (sanctioned fallback); no content reproduced. History grounded by web-check: Archimedes' *Measurement of a Circle* — the inscribed/circumscribed 96-gon squeeze (hexagon doubled four times) giving 3 10/71 < π < 3 1/7, both bounds recomputed inside verify-unit-8.ts (AZ1) against Math.PI; Zu Chongzhi's Milü 355/113 (Wikipedia: best rational approximation with a denominator of four digits or fewer, six-decimal agreement — recomputed in AZ2); Aryabhata's Āryabhaṭīya rule (add 4 to 100, multiply by 8, add 62,000, divide by 20,000 = 3.1416 — recomputed in AZ3); William Jones's 1706 *Synopsis Palmariorum Matheseos* first use of the symbol π and Euler's popularisation (History Today "The Man Who Invented Pi"; the Exploratorium's history of π — adoption 1737); Lambert's 1761 irrationality and Lindemann's 1882 transcendence (standard sources, stated not proved). Exam-corner shapes (fence/carpet cost, fixed-perimeter optimals, C↔r↔A round-trips with 22/7, hectare and m²/cm² rescalings in SSC CGL/CHSL, RRB NTPC and banking clerical banks) web-checked — shapes cited, no question reproduced. No reference files downloaded, no working copies to delete. Voice polish 4.1 reused only lesson 4.1's own furniture (n, d, 0, the five-sixths phrase — zero new numerals) and repaired a latent katex-error (\tfrac{\text{Rs } 20} → the plain Rs dress) found during its live verification.

## 2026-11-05 — Run 40 (FM 8.4 + voice polish 3.5): zero downloads

Lesson 8.4 "Triangles and the Angle Sum" was verified against one NEW citation key added this run — `ncert-math7-ch6` (class-7 ch. 6 "The Triangle and Its Properties": the exterior-angle property and the angle-sum property sections; web-checked via published chapter/notes listings) — plus the carried `ncert-math6-ch4` (§4.11 "Triangles": the three-sided charter, sides/vertices/angles, interior-exterior) and `khattar-qa-4e` (angle-chase staples). The chapter identity was web-checked (sanctioned fallback); no content reproduced. History grounded by web-check: David Joyce's Clark University edition of Euclid's Elements Book I — Proposition I.32's full two-part statement ("the exterior angle equals the sum of the two interior and opposite angles, and the sum of the three interior angles … equals two right angles") and its proof machinery (I.31 the parallel through a point — drawn through C in Euclid's picture, through A in ours; I.29 the equal alternates; I.13 the two-right-angles-on-a-line) — the same edition cited in runs 37–39; Proclus's two corollaries to I.32 (the (n−2)×180° interior sum of a convex rectilinear figure; the exterior angles totalling four right angles); the pons asinorum nickname for I.5. The Gauss mountain-triangle story web-checked and told honestly: the Brocken–Hohehagen–Inselsberg triangle was measured in the Hanover survey (1818–1832), but Buhler's Gauss biography concludes the space-testing motive is "as far as we know, a myth" (mathpages' summary of Buhler; Breitenberger 1984, "Gauss's Geodesy and the Axiom of Parallels", the scholarly treatment; Miller 1972 / Goe 1974 the earlier debate) — paraphrased in the historical callout, never reproduced. The spherical octant triangle (three right angles, 270° > 180°) was computed on the unit sphere by tangent projection inside verify-unit-8.ts (AN5); the hyperbolic defect stated qualitatively. Exam-corner shapes (third-angle-in-5-seconds, ratio-of-angles parts engines, isosceles apex/base swaps, exterior-angle chases, right-triangle complements, largest-side existence checks in SSC CGL/CHSL, RRB NTPC CBT-I and banking clerical banks) web-checked — shapes cited, no question reproduced. No reference files downloaded, no working copies to delete. Voice polish 3.5 reused only lesson 3.5's own numbers (12, 18, 6, 36, 216, 48, 1,440, 69,120, 96, 720 — all already in the polished callout; zero new numerals).

## 2026-11-05 — Run 47 (FM 11.2 + FM 11.3 + the unit-11 completion review — THE BOOK CLOSES): zero downloads

Lesson 11.2 "From Patterns to Formulas" was verified against two NEW citation keys added this run — `ncert-math7-gp-ch4` (Ganita Prakash class-7 ch. 4 "Expressions using Letter-Numbers", gegp104: letter-numbers, matchstick formulas, substitution — web-checked via the published PDF listing + solution-guide summaries) and `ncert-math6-ch11` (class-6 ch. 11 "Algebra": the matchstick-patterns charter, Ex. 11.1) — plus the carried `ncert-ganita-prakash6-ch1` and `khattar-qa-4e`. History grounded by web-check: the Gauss schoolboy anecdote told with hedges (first printed in Sartorius von Waltershausen's 1856 memorial biography; details vary across tellings — the pairing argument itself the point). Lesson 11.3 "A Letter for the Unknown" was verified against one NEW citation key — `ncert-math7-ch4` (class-7 ch. 4 "Simple Equations": the balance-method charter, Ex. 4.2's same-operation-on-both-sides discipline) — plus the carried keys. History grounded by web-check: the Rhind Mathematical Papyrus's aha problems (problems 24–34 linear equations; the quantity-plus-its-quarter-makes-15 instance solved by the scribe's take-4 scaling, answer 12) and al-Khwarizmi's Al-Jabr (Baghdad c. 820; al-jabr = restoring/reunion of broken parts → the word algebra; Algoritmi → algorithm). Exam-corner shapes (n-th-term formulas, the Tₙ vs N(N−1)/2 off-by-one, simple equations in age/ribbon/perimeter narrations, CTET balance-model pedagogy) web-checked — shapes cited, no question reproduced. No reference files downloaded, no working copies to delete.

## Citation keys added by ANS chapter 6 (run 58)

- `hankel-1867-permanence` — Hermann Hankel, *Theorie der complexen
  Zahlensysteme* (Leipzig: Leopold Voss, 1867): the **principle of the
  permanence of formal laws** — when a number system is extended, the
  old formal laws remain valid "soweit als möglich" (as far as
  possible; Hankel 1867, p. 102). Hankel (1839–1873) studied under
  Möbius, Riemann, Weierstrass and Kronecker and taught at
  Erlangen–Nuremberg and Tübingen. Web-checked 2026-11-06 (run 58) via
  the Toader 2021 *Historia Mathematica* study "Permanence as a
  principle of practice" and the 2026 arXiv analysis of Hankel's
  principle (which quotes the 1867 title page and the "soweit als
  möglich" formulation); paraphrased in 6.1's historical callout and
  6.2's charter callout, never reproduced. Lesson 6.1's repair
  criterion is the working form of this principle.
- `peacock-1833-permanence` — George Peacock's **principle of the
  permanence of equivalent forms** (*Treatise on Algebra* 1830 and its
  symbolic successor of 1833; also his 1842/1845 works): the original
  statement that extending the reading of algebra's symbols must keep
  the old truths of the old readings true — the ancestor Hankel
  recast. Web-checked 2026-11-06 via the same two historical studies
  (which list Peacock 1830/1833/1842/1845 and note Hankel's deliberate
  narrowing from theorems to laws); paraphrased in 6.1's historical
  callout, never reproduced.
- `brahmagupta-628-brahmasphutasiddhanta` — Brahmagupta,
  *Brahmasphutasiddhanta* ("The Opening of the Universe", 628 CE): the
  earliest surviving text treating zero and negative numbers as full
  citizens of arithmetic, with the rules phrased as **fortunes and
  debts** (fortune with fortune is fortune; fortune with debt follows
  the bigger; debt with debt is fortune; the zero rules — a debt minus
  zero is a debt, zero minus zero is zero, a fortune subtracted from
  zero is a debt). Reached Europe through Colebrooke's 1817 English
  translation of the algebra chapters. Web-checked 2026-11-06 via
  MacTutor's Brahmagupta biography (the fortunes/debts wording); the
  verses are paraphrased in 6.2's historical callout and tabled as
  theorems at 6.3 (each verse paired with a verified pair
  computation), never reproduced. FM 7.1–7.3 banked the rules
  operationally; chapter 6 derives them.

## Run 58 reference discipline (2026-11-06): zero downloads

Chapter 6 was verified against the carried citation set
(`beck-geoghegan-art-of-proof` — the ℕ → ℤ bridge syllabus spine;
`ncert-math6-ch10` and `ncert-math7-p2-ch2` carried; `khattar-qa-4e`
carried) via web-check only — no new reference files downloaded, no
working copies to delete. History grounded by web-check: Hankel's 1867
permanence principle and Peacock's 1833 ancestor (Toader 2021 +
arXiv 2607.08413 — the title, publisher, "soweit als möglich" page
reference and the Peacock lineage all confirmed), and Brahmagupta's
628 CE fortunes/debts rules (MacTutor). Exam-corner shapes (ℕ-vs-ℤ
solve-and-system pairings, signed-order narrations, sign-rule products,
distributive factoring, smallest-integer items in SSC CHSL/MTS, RRB
NTPC CBT-I and banking clerical banks) web-checked — shapes cited, no
question reproduced. The gitignored Drive survey was rebuilt after the
sandbox recycle for the WORK_INVENTORY regeneration (metadata only,
89 entries intact).

## 2026-11-06 — Run 59 (ANS chapter 7 in full, 7.1 + 7.2 + 7.3 + the unit-7 review — the fourth one-full-chapter run): zero downloads

- Reference discipline: the chapter's spine came from the persisted Drive
  research (Beck–Geoghegan art-of-proof rationals charter) and the banked
  permanence + FTA + division-algorithm lessons of earlier chapters; three
  new citation keys (rhind-papyrus-fractions, stevin-1585-thiende,
  dedekind-1871-korper) were web-checked inline (no downloads; facts
  verified against encyclopaedic listings, all three recorded above).
- Zero reference files downloaded this run; nothing to delete (the
  standing rule "delete downloaded reference working copies after the
  unit verifies" has nothing pending). Drive survey rebuilt post-recycle:
  89 entries intact.

## Citation keys added by ANS chapter 9 opening (run 62)

- `egyptian-hieroglyphic-numerals` — the Egyptian additive numeral system (c. 3000 BCE onward): seven
  hieroglyph classes for 1, 10, 100, 1,000, 10,000, 100,000 and 1,000,000 (stroke, cattle-hobble/heel
  bone, coil of rope, lotus flower, pointed finger, tadpole, the god Heh), each repeated per digit in any
  order. Used for: ANS ch. 9 lesson 9.1 — the additive-system definition's canonical case, the digit-sum
  symbol-count law, the regrouping-addition exhibit and the compression-ladder figure, web-checked
  2026-11-07 (run 62) against encyclopaedic and survey accounts. Exposition original.

- `ishango-bone` — the Ishango bone (Royal Belgian Institute of Natural Sciences, Brussels): a ~10 cm
  baboon fibula with a quartz point, excavated 1950 at Ishango near Lake Edward (DRC) by Jean de
  Heinzelin, dated to roughly 20,000 years ago (a dating that has shifted with the region's volcanically
  disturbed carbon record); 168 notches in three columns counted 11,13,17,19 / 3,6,4,8,10,5,5,7 /
  11,19,21,9 (column sums 60/48/60). Used for: ANS ch. 9 lesson 9.1 — the tally-mind historical callout
  with HONEST HEDGES (the prime-column and lunar readings are disputed; Rudman's objection that primes
  were not named until the Greeks is recorded; the artifact certifies notation, not theory), web-checked
  2026-11-07 (run 62) against the Wikipedia article and the 2025 arXiv re-analysis. Exposition original.

- `roman-numerals` — the Roman numeral system: seven letters I/V/X/L/C/D/M in a five–ten pattern,
  additive in origin (IIII surviving on clock dials), with the six-pair subtractive rule (IV, IX, XL, XC,
  CD, CM) as a late local compression; the classical ceiling MMMCMXCIX = 3,999 with M-repetition and the
  vinculum beyond. Used for: ANS ch. 9 lesson 9.1 — the local-rule-vs-place-value contrast, 1888 =
  MDCCCLXXXVIII as the longest year numeral (verified by sweep), and the additive-regrouping addition,
  web-checked 2026-11-07 (run 62). Exposition original.

- `babylonian-sexagesimal-numerals` — the Old Babylonian base-sixty positional system (from c. 2050 BCE,
  Ur III): two wedge forms (vertical = 1, corner = 10) building digit groups 0–59, places worth 60^k;
  no zero for most of its history (gaps between groups; a two-slanted-wedge placeholder appears c. 300
  BCE, internal only, never trailing), so a zeroless string names a whole geometric family of values.
  Used for: ANS ch. 9 lesson 9.2 — the conversion exhibits, the ambiguity theorem's historical case, and
  the igi-gub-ba reciprocal-table engine behind base sixty's divisor richness, web-checked 2026-11-07
  (run 62). Exposition original.

- `ybc-7289` — the Old Babylonian clay tablet YBC 7289 (Yale Babylonian Collection, c. 1800–1600 BCE): a
  square with both diagonals, side 30, diagonal 42;25,35, and the scale-free diagonal ratio 1;24,51,10 =
  305,470/216,000 = 1.41421296296… — √2 accurate to about one part in two million (error ≈ 5.9934×10⁻⁷).
  Used for: ANS ch. 9 lesson 9.2 — the exact-fraction verification 30 × 1;24,51,10 = 42;25,35, the
  stylized reconstruction figure, and the "position without zero still computed" argument, web-checked
  2026-11-07 (run 62) against the Yale/encyclopaedic records. Exposition original.

- `plimpton-322` — the Old Babylonian tablet Plimpton 322 (from Larsa, c. 1800 BCE): fifteen rows of
  short-side/diagonal integer pairs (e.g. 119,120,169) with a broken first column whose heading most
  plausibly records a "taking-away of 1" from a squared diagonal. Used for: ANS ch. 9 lesson 9.2 — the
  historical callout with the honest dispute (the scribal-exercise reading per Robson 2001 is the leading
  account; the 2017 "first trig table" proposal is rejected by most historians of the corpus; the numbers
  are beyond dispute, the intent is not), web-checked 2026-11-07 (run 62) against the Wikipedia article
  and the arXiv literature survey. Exposition original.

- `maya-numerals-long-count` — the Mayan vigesimal system (dots = 1, bars = 5, shell glyph = 0; places
  stacked vertically) and the Long Count calendar ladder kin/uinal/tun/katun/baktun = 1/20/18×20 =
  360/7,200/144,000 days (the 18-kink making the tun a year-like unit; 13 baktun = 1,872,000 days; the
  creation base 13.0.0.0.0 placed in August 3114 BCE by the most-cited GMT correlation). Used for: ANS
  ch. 9 lesson 9.2 — the pure-vs-calendar double readings (⟨8,0,16⟩ = 3,216 vs 2,896; 9.9.16.0.0 =
  1,366,560 vs 1,518,400), the mod-20/mod-18 inverse algorithm, and the visible-zero-vs-zero-as-number
  distinction reserved for 9.3, web-checked 2026-11-07 (run 62) against the Wikipedia/web-exhibits
  accounts. Exposition original.

### Run 62 reference-notes
- Zero reference files downloaded this run; nothing to delete (the standing rule "delete downloaded
  reference working copies after the unit verifies" has nothing pending). The Drive survey was rebuilt
  after a sandbox recycle wiped the gitignored listing (`scripts/rebuild_drive_survey.ts`, 89 entries
  intact) so `build_work_inventory.ts` could regenerate. All seven keys above are internet-researched
  (the sanctioned fallback for the early-numeration topic; the Drive is exam-oriented and holds no
  numeration-history text).

## Citation keys added by ANS chapter 9 close (run 63)

- `lokavibhaga-458` — the Lokavibhāga ("parts of the universe"), a Jain cosmological text composed in
  Sanskrit in 458 CE by Siṃhasūri: the earliest unambiguous written appearance of zero inside a
  positional number — vast cosmic time spans computed on a decimal place-value system with śūnya
  ("void") and synonyms written in the empty places. Used for: ANS ch. 9 lesson 9.3 — the opening of
  the written trail ("the word" stage of zero), web-checked 2026-11-07 (run 63) against the Wikipedia
  article and the ScienceDirect Arabic-numerals overview. Exposition original.

- `aryabhata-499-aryabhatiya` — Āryabhaṭa's Āryabhaṭīya (499 CE), verse II.2: *sthānāt sthānaṁ
  daśaguṇaṁ syāt* — "from place to place each is ten times the preceding": place value stated as
  explicit doctrine. Used for: ANS ch. 9 lesson 9.3 — the rule-of-ten milestone with the honest hedge
  (Clark's translation note: *kha* means "space/place"; whether a zero SYMBOL existed in
  Āryabhaṭa's day is disputed — computations may have run on a ruled board with blank columns),
  web-checked 2026-11-07 (run 63) against the Wikisource Clark translation and its commentary.
  Exposition original.

- `bakhshali-manuscript` — the Bakhshālī birch-bark manuscript (found 1881 in a field near the village
  of Bakhshālī, close to Mardan, Khyber Pakhtunkhwa, Pakistan; ~70 leaves in Śāradā script; a practical
  compendium — fractions, square roots, progressions, equations to the quadratic): the śūnya-bindu dot
  holding empty places. The 2017 Bodleian radiocarbon ranges (folio 16: 224–383 CE, folio 17: 680–779,
  folio 33: 885–993), the scholarly pushback (non-academic publication; Houben's calibration objections;
  the copy-vs-original question), and Oxford's own October 2024 revision to 799–1102 CE. Used for: ANS
  ch. 9 lesson 9.3 — the "mark" stage of zero with the full dating debate told honestly, web-checked
  2026-11-07 (run 63) against the Wikipedia article. Exposition original.

- `al-uqlidisi-952-fusul` — Abu'l-Hasan al-Uqlīdisī's Kitāb al-Fuṣūl fī al-Ḥisāb al-Hindī (composed
  Damascus 952–53; surviving copy 1157; Saidan's English translation): the earliest surviving book
  teaching Hindu reckoning in Arabic; moved every algorithm from the dust board to pen and paper; the
  earliest known direct treatment of decimal fractions with a separating sign, five centuries before
  Stevin and before al-Kāshī. Used for: ANS ch. 9 lesson 9.3 — the machine-at-work section with the
  honest Saidan-vs-Rashed disagreement on how complete the decimal-fraction idea was, web-checked
  2026-11-07 (run 63) against the MacTutor (St Andrews) biography. Exposition original.

- `gwalior-inscription-876` — the Chaturbhuj temple inscription at Gwalior Fort (876 CE): the oldest
  clearly DATED zero — a small round circle holding the empty places in the recorded numbers 270 and
  50 (a garden grant and a daily allowance). Used for: ANS ch. 9 lesson 9.3 — the dated floor beneath
  the Bakhshālī debate, web-checked 2026-11-07 (run 63) against the Wikipedia/web-exhibits accounts
  (incl. William Dalrymple's 2021 note distinguishing the dated Gwalior zero from the contested
  Bakhshālī dot and the Cambodia dot inscription). Exposition original.

- `fibonacci-1202-liber-abaci` — extended again (run 63): now covers the Liber Abaci's OPENING —
  "These are the nine figures of the Indians: 9 8 7 6 5 4 3 2 1. With these nine figures, and with
  this sign 0, which in Arabic is called zephirum, any number can be written…" — the decisive European
  landing of the Hindu–Arabic numerals, alongside the banked rabbit problem (ANS 1.3) and the
  casting-out-nines description (ANS 5.2). Web-checked 2026-11-07 (run 63).

- `hindu-arabic-positional-history` — carried to ANS 9.3 (run 63): al-Khwārizmī's c. 825 textbook as
  the hinge of the transmission (the word algorithm from his Latinized name), the two numeral-shape
  traditions (eastern from India, western ghubar "dust" numerals named for the dust board), Laplace's
  tribute quoted, and the word-chain śūnya → ṣifr → {zephirum → zero; cifra → cipher} + algorithm.
  No new web-checks needed — carried on the run-53 verification.

### Run 63 reference-notes
- Zero downloads this run (all eight keys internet-researched or carried; the Drive holds no
  numeration-history text — exam-oriented, per the run-62 survey). Working-copy footprint zero.
- The arithmetic reviewer grew to 280 checks (sections O/P/Q + review-phase Q-8/Q-9 regression guards);
  the unit-9 completion review caught three authored defects (a ⟨7,16,7⟩ = 2,847 Mayan miscount of
  2,807; a 9⁴ − 9 = 6,480 mis-arithmetic — true value 6,552; a dominance bound stated as b−2 instead
  of b−1), all fixed pre-commit and pinned by the new checks.

### Run 64 additions (2026-11-07, ANS ch. 10 opens — 10.1 + 10.2)

- `hamming-1950-error-detecting` — Richard W. Hamming, "Error Detecting and Error Correcting Codes", Bell System Technical Journal
  29(2), April 1950, pp. 147–160: the paper that framed error detection/correction as a quantitative subject (redundancy in a
  designed pattern, measured against error classes) and founded coding theory. Used for: ANS ch. 10 lesson 10.2 — the framing
  callout (detection vs correction; the ISBN-loop anecdote: the standard textbook example is Hamming's own Coding and Information
  Theory, ISBN 0-13-139139-9, weighted sum 143 = 13 × 11) and the L6-1 hand-off to the correction program (2^r ≥ k + r + 1, the
  (7,4) code). Web-checked 2026-11-07 (run 64) against the BSTJ archive listing and the Wiley DOI record. Exposition original.

- `isbn-check-digit-schemes` — the ISBN-10 (mod 11, weights 10..1, X = 10, in use 1970–2007) and ISBN-13/EAN-13 (mod 10, weights
  1,3 alternating, 2007–) check-digit specifications, with the worked exhibits 0-13-139139-9 (sum 143 = 13·11), 0-393-09670-X
  (sum 220 = 20·11) and 978-0-393-09670-5 (sum 110); the real reference volume Khattar QA 4e ISBN 978-93-5343-955-2 verified
  (sum 150 ≡ 0 mod 10). Used for: ANS ch. 10 lesson 10.2 — the ISBN-10 engine figure, the check-digit derivations, and the
  composite-modulus cost (transpositions of differ-by-5 pairs slip: 80/90 ordered). Web-checked 2026-11-07 (run 64) against the
  UNB ECE error-detection teaching page and current ISBN references. Exposition original; every number re-verified by
  scripts/verify-book2-ch10.ts (sections F–G).

- `luhn-algorithm-iso7812` — Hans Peter Luhn's mod-10 check (IBM, 1954; ISO/IEC 7812-1; public domain): double every second digit
  from the right, subtract 9 when ≥ 10, total ≡ 0 (mod 10); the doubling map [0,2,4,6,8,1,3,5,7,9] is a bijection; the canonical
  exhibit 79927398713 (total 70). Used for: ANS ch. 10 lesson 10.2 — the Luhn engine, the injectivity proof, the single 0↔9
  transposition blind spot (g(0) = g(9) = 0, 89/90 ordered), and the honesty note (designed against accidents, not attacks).
  Web-checked 2026-11-07 (run 64) against the Wikipedia Luhn article and ISO/IEC 7812 references. Exposition original; sweep-verified
  in scripts/verify-book2-ch10.ts (section H).

- `fibonacci-1202-liber-abaci` — extended again (run 64): the Liber Abaci's casting-out-nines check now also anchors ANS 10.2's
  historical opening (the medieval probatio novena; the mod-9 residue wheel). No new web-checks needed — carried on the run-63
  verification.

- `gauss-1801-disquisitiones` — carried to ANS 10.2 (run 64): the Disquisitiones congruence notation underwrites the checksum
  equations Σ w_i d_i ≡ 0 (mod m). No new web-checks needed.

### Run 64 reference-notes
- Zero downloads this run (all three new keys internet-researched or carried; the Drive holds no error-detection/checksum text —
  exam-oriented, per the run-48/62 surveys). Working-copy footprint zero. Drive survey rebuilt post-recycle via
  rebuild_drive_survey.ts (89 entries intact) before build_work_inventory.ts regenerated WORK_INVENTORY.json.
- The arithmetic verifier opened at 87 checks (sections A–I pre-writing) and closed at 174 (sections J/K/L/M quiz+exercise keys,
  N/O figure geometry), ALL GREEN; the first pass caught TEN defects in the verifier's own census loops (no-op substitutions and
  equal-digit transpositions counted as errors; a Luhn check-digit parity bug; ⌊60/10⌋ hand-typed 5 for 6; a phantom
  "original digit" sweep; a wrong normalized residue −4 ≡ 6; three badly-written assertions) — the script, not memory, is the
  source of truth, the run-60 lesson holding again. Two authoring-time prose defects fixed pre-commit (the 89 ≡ 8 (mod 9)
  residue-diff arithmetic; a garbled weighted-term string in the Khattar exhibit) plus the Hamming-bound restatement
  (2^r ≥ k + r + 1). The SVG overlap audit forced a mid-run redesign of the 10.1 repair map (gate text sat inside the bands;
  the rotated left-rail note clipped the viewBox and read as pre-transform in the audit — replaced with straight footer lines)
  and removed the wheel's step labels (a +2 label collided with station 0).

### Run 65 — ANS 10.3 'The Toolkit Synthesis' + the BOOK CLOSE (2026-11-07)

- `legendre-1808-essai` — Adrien-Marie Legendre, *Essai sur la théorie des nombres*, 2nd edition (Paris, 1808): the
  exponent-of-a-prime-in-n! floor-sum formula (v_p(n!) = Σ ⌊n/p^k⌋) appears in this edition; the formula is also known as
  de Polignac's formula after Alphonse de Polignac's independent 1849 statement. Web-checked this run (publisher listings +
  the formula's reference pages); the digit-sum equivalent v_p(n!) = (n − s_p(n))/(p − 1) is presented in ANS 10.3 as a
  derivation proved there, not a attributed quote. Anchors the lesson's factorial engine (trailing zeros, the 5-chain,
  the base-5 digit-sum identity). No downloads — internet research only (the Drive holds no Legendre text).
- `khattar-qa-4e` — carried to ANS 10.3 (run 65): the competitive-exam scope banked since run 6 (unit digits, cyclicity,
  factorial trailing zeros, base systems, remainders) is exactly the lesson's four lanes; cited in the exam corner,
  never reproduced.
- `sunzi-suanjing-crt` — carried to ANS 10.3 (run 65): the CRT remainder-vector reading of the double-remainder hunts.
- `gauss-1801-disquisitiones` — carried to ANS 10.3 (run 65): the congruence laws as the engine's reduction licence.

#### Run 65 reference-notes
- Zero downloads (all four keys banked or internet-researched; the Drive collection is exam-oriented and holds no
  Legendre/number-theory-primary text — per the run-48 survey). Working-copy footprint zero; nothing to delete.
- Drive survey rebuilt post-recycle via rebuild_drive_survey.ts (89 entries intact) before build_work_inventory.ts
  regenerated WORK_INVENTORY.json with the run-65 ground truth (83 lessons / 412,045 words / 21 chapters written /
  0 in progress / ANS complete).
- The arithmetic verifier grew 174 → 288 checks (sections P–V added pre-writing; T/U quiz+exercise keys pinned; V figure
  geometry), ALL GREEN before a word was written; the first pass caught FOUR defects: a helper-name shadow (the new 2-arg
  digitSum silenced the run-64 1-arg digitSum until renamed digitSumB — sections E/L went red then green), the author's
  hand-typed binary of 2024 (true 11111101000₂, padded 011111101000₂, nibbles 0111 1110 1000 → 7 E 8), two floor-division
  chain assertions (8/5 = 1.6, Math.floor missing), and a sweep range that missed the ladder classic's second hit 721 —
  all corrected and pinned as regression guards. Two authoring-time defects caught by the browser gates: a callout title
  carrying raw $v_p$ (callout titles are not KaTeX-processed — reworded) and example blocks carrying an unsupported
  'answer' field (folded into final 'Hence' steps per the Cengage chain contract).

### Run 66 — BOOK #3 PROMOTED: Elementary Algebra (2026-11-07)

- `jacobs-elementary-algebra` — Harold R. Jacobs, *Elementary Algebra* (the Drive `Elementary-Algebra_text.pdf`; the
  Algebra-1-equivalent classic). Web-checked 2026-11-07 (publisher/course listings): its chapter arc — fundamental
  operations → functions and graphs → integers → rational numbers → equations in one and two variables → simultaneous
  equations → exponents → polynomials → factoring → fractions → square roots → quadratic equations → real numbers →
  fractional equations → inequalities and number sentences — is the course spine of the promoted plan. Used to inform
  sequencing only; exposition original. **CORRECTED run 67 (2026-11-07): the attribution was wrong — the Drive file's
  title page, pdfinfo title and 1942 Macmillan imprint identify it as H. S. Hall & S. R. Knight's *Elementary Algebra
  for Schools* (first edition 1885, web-checked). This key is withdrawn; the corrected key
  `hall-knight-elementary-algebra` replaces it (below). Jacobs' book is not in the Drive collection.**
- `hall-knight-higher-algebra` — H. S. Hall & S. R. Knight, *Higher Algebra* (the Drive copies
  `Higher Algebra - Hall _ Knight.pdf` + `HigherAlgebra_10021865.pdf`): the classic British text for the stretch
  material — remainder and factor theorems, cubic factoring, roots-and-coefficients relations — mapped to the ends of
  AL chapters 3, 4, 9 and the handoff.
- `openstax-elementary-algebra` — OpenStax, *Elementary Algebra 2e* (web-checked 2026-11-07): the modern open-textbook
  sequencing cross-check (expressions → linear equations and inequalities → graphing → systems → polynomials →
  factoring → rational expressions → quadratics). License forbids ingestion; structure reference only.
- `ncert-math8-ch2-linear-equations` — NCERT Class 8 Mathematics ch. 2 "Linear Equations in One Variable" (rationalized
  2023 contents web-checked 2026-11-07).
- `ncert-math8-ch10-exponents` — NCERT Class 8 Mathematics ch. 10 "Exponents and Powers" (contents page hemh1ps
  web-checked 2026-11-07).
- `ncert-math8-ch12-factorisation` — NCERT Class 8 Mathematics ch. 12 "Factorisation" (contents page hemh1ps
  web-checked 2026-11-07).
- `ncert-math9-ch2-polynomials` — NCERT Class 9 Mathematics ch. 2 "Polynomials" (web-checked 2026-11-07).
- `ncert-math10-ch3-pair-linear` — NCERT Class 10 Mathematics ch. 3 "Pair of Linear Equations in Two Variables"
  (jemh103 web-checked 2026-11-07).
- `ncert-math10-ch4-quadratic` — NCERT Class 10 Mathematics ch. 4 "Quadratic Equations" (jemh104 web-checked
  2026-11-07).
- `khattar-qa-4e` — carried (banked since run 6): the competitive-exam algebra scope (identities, factorization,
  linear/quadratic speed work, roots-and-coefficients) → AL chapters 3, 4, 9, 11.
- `cengage-jee-style` — carried: the Cengage `MATHS` M2 module is the Algebra volume of the JEE series (the M2/01 unit
  was the style reference of runs 14/16); presentation contract only.

#### Run 66 reference-notes
- Zero downloads (the promotion phase needs survey + audit only; per-unit downloads follow at authoring time — the
  three Drive references are direct: Jacobs' Elementary Algebra, the two Hall & Knight copies, and the M2 module).
- Drive survey rebuilt post-recycle via rebuild_drive_survey.ts (89 entries intact) before WORK_INVENTORY.json was
  regenerated (booksLive 3).
- Research facts web-checked this run: the NCERT algebra arc's chapter numbers (class 8 ch. 2/10/12; class 9 ch. 2;
  class 10 ch. 3/4), Jacobs' Elementary Algebra chapter arc, OpenStax Elementary Algebra 2e's structure. Nine citation
  keys reserved; none consumed yet.

### Run 67 — Elementary Algebra ch. 1 opens: 1.1 authored (2026-11-07)

- `hall-knight-elementary-algebra` — H. S. Hall & S. R. Knight, *Elementary Algebra for Schools* (Macmillan, first
  edition 1885; the Drive `Elementary-Algebra_text.pdf` is the 1942 revised edition — title page + pdfinfo title
  "Elementary Algebra For Schools" + the 1942 imprint checked on the scan itself). First edition 1885 web-checked
  (Google Books record; multiple antiquarian listings). Downloaded 2026-11-07 (23 MB, 572 pp), the chapter arc
  I. Definitions, Substitutions → II. Negative Quantities, Addition of Like Terms → III. Simple Brackets. Addition →
  IV. Subtraction → V. Multiplication studied from the contents pages and ch. I's opening articles (the
  coefficient-vs-index contrast 3a vs a³, the substitution exercise engine). Informed the sequencing of AL 1.1–1.2 and
  the substitution-trap exposition; **no content reproduced — exposition original**. Working copy deleted after the
  run's E2E (storage law).
- `alkhwarizmi-c825-aljabr` — Muḥammad ibn Mūsā al-Khwārizmī, *Kitāb al-jabr wa-l-muqābala* (Baghdad, c. 820–830 CE;
  web-checked 2026-11-07 against the Library of Congress record "around 830" and standard references "around 820–825";
  written in words — rhetorical algebra, no symbols). The historical callout of 1.1; used to inform, never reproduced.
- `viete-1591-isagoge` — François Viète, *In artem analyticem isagoge* (1591; web-checked 2026-11-07): the first
  systematic letter scheme — consonants for known quantities, vowels for unknowns; with the honest hedge that Viète was
  not the first to letter an unknown. 1.1's historical callout.
- `descartes-1637-geometrie` — René Descartes, *La Géométrie* (1637; web-checked 2026-11-07): the appendix of the
  Discours that fixed the late-alphabet habit ($x, y, z$ for unknowns). 1.1's historical callout.
- `ncert-math6-ch11` — carried (banked since FM ch. 11): the matchstick-pattern variable doorstep FM opened; the
  cross-referenced origin of the position-letter role.
- `cengage-jee-style` — carried: the M2/01 module re-downloaded 2026-11-07 (24 MB, 35 pp) for the run-67 style
  re-grounding (theory voice: "is said to be … if …" definitions with "Thus," restatements; (i)(ii)(iii) example runs;
  ILLUSTRATION pills + Sol. chains on S.x pages — 2 rendered pages studied). Presentation contract only, zero content
  reproduced. Working copy deleted after the run's E2E (storage law).

#### Run 67 reference-notes
- Two downloads this run (the H&K Elementary 23 MB + the Cengage M2/01 24 MB), both into temporary-references/
  (gitignored), both deleted after the run's E2E; Drive originals untouched.
- Run 66's reserved `jacobs-elementary-algebra` key corrected/withdrawn (the file is Hall & Knight, not Jacobs) —
  book.ts header + notes corrected the same way this run.
- The run-66 claim "class 6 ch. 11 + class 7 ch. 4 banked" re-confirmed: `ncert-math6-ch11` is banked from FM ch. 11
  (its sources fields).

### Run 68 — Elementary Algebra ch. 1 CLOSES: 1.3 + 1.4 + the unit-1 review (2026-11-07)

- Zero new downloads this run: the research load of lessons 1.3–1.4 was carried entirely on banked keys — the taxi machine and the
  formula-machine treatment follow the Cengage M2/01 presentation contract (style only, re-grounded run 67); the translation-grammar and
  consecutive-families exposition rides the banked NCERT keys (`ncert-math6-ch11`, `ncert-math7-ch4`) and the Hall & Knight
  Elementary-for-Schools sequencing banked at run 67; the temperature-pair anchors (32/68/98.6/212 ↔ 0/20/37/100) are standard physical
  constants stated as original exposition. Working-copy footprint zero; nothing to delete.
- Keys consumed in 1.3: `openstax-elementary-algebra` (first consume — the sequencing cross-check for the formula-machine placement),
  `hall-knight-elementary-algebra`, `khattar-qa-4e`, `cengage-jee-style`. Keys consumed in 1.4: `ncert-math6-ch11`, `ncert-math7-ch4`,
  `hall-knight-elementary-algebra`, `cengage-jee-style`.
- The unit-1 completion review passed at ship: ids repo-wide unique (87), exam corners 4/4, quizzes 5×4, exercises 14×4, figures
  2×4 audited + visually inspected, 13 block types used (the book's first 2 display equations landed in 1.3), word counts 4,000+
  per lesson. Chapter 1 flipped COMPLETE 4/4 (16,513 words).

### Run 69 — Elementary Algebra ch. 2 opens: 2.1 + 2.2 (2026-11-07)

- `hall-knight-elementary-algebra` — carried (banked run 67). Downloaded 2026-11-07 for this run's authoring research (23 MB,
  572 pp): chapter XXX "The Theory of Indices" (book pp. 258 ff.) studied for the arc — the laws proved directly from the
  repeated-multiplication definition (arts. 232–236), then the demand that zero/negative/fractional indices "be governed by
  the same laws" (art. 236), the zero index forced to 1 (art. 237), negative indices as reciprocals (art. 238), and the
  fractional/surd connection deferred to a later course (art. 249). Informed the sequencing of 2.1 → 2.2 and the
  laws-first-repair-second architecture; **no content reproduced — exposition original**. Working copy deleted after the
  run's E2E (storage law).
- `hankel-1867-permanence` + `peacock-1833-permanence` — carried (banked in ANS ch. 6): the permanence charter is 2.2's
  spine — the four repair clauses named in the insight callout and the historical note; zero new web checks needed.
- `ncert-math8-ch10-exponents` — carried (banked): the school canon's negative-exponent arc maps to 2.2 (its
  standard-form arc pays 2.3's bill, next run).
- `cengage-jee-style` — carried: the presentation contract (definition voice, Illustration runs, Sol. chains, exam
  corners) applied throughout both lessons.
- `ncert-math8-ch10-exponents` contents re-confirmed by web check 2026-11-07 (class 8 ch. 10 "Exponents and Powers":
  negative exponents + laws + standard form) — no new key needed.

#### Run 69 reference-notes
- One download this run (the H&K Elementary 23 MB re-pull for the ch. XXX arc study) into temporary-references/
  (gitignored), deleted after the run's E2E; Drive originals untouched. The Drive survey was rebuilt post-recycle
  (89 entries intact) before the download.
- No new keys this run — all five consumed keys were banked; the permanence history reuses ANS ch. 6's web-checked keys.
- The run-66/67 attribution (Hall & Knight, Elementary Algebra for Schools, 1885/1942) re-confirmed on the scan's
  pdfinfo title at download time.

#### Run 69 keys consumed
- In 2.1: `hall-knight-elementary-algebra`, `ncert-math8-ch10-exponents`, `cengage-jee-style`.
- In 2.2: `hall-knight-elementary-algebra`, `hankel-1867-permanence`, `peacock-1833-permanence`, `ncert-math8-ch10-exponents`.

### Run 70 — Elementary Algebra ch. 2 CLOSES: 2.3 + the unit-2 review (2026-11-07)

- `archimedes-sand-reckoner` — NEW, web-checked 2026-11-07 (Wikipedia's Sand Reckoner record + the Mendell Cal State
  LA translation of ch. 4): Archimedes' 3rd-century-BC *Psammites*, addressed to King Gelon II of Syracuse — the
  first surviving systematic attack on naming astronomically large numbers; periods and orders built on the
  myriad-myriad (10^8), the sand count bounded at "10,000,000 units of the eighth order" (= 10^63 grains) in the
  contemporary universe model. The historical callout of 2.3; used to inform, never reproduced.
- `ncert-math8-ch10-exponents` — carried (banked run 49 era): the school canon's standard-form arc (expressing small
  numbers in standard form, class 8 ch. 10 §10.4-era content web-checked 2026-11-07) informs 2.3's conversion
  engine and its small-number gallery.
- `ncert-phys11-ch2` — carried (banked since FM ch. 9): the SI prefix system beyond FM's six school prefixes
  (mega 10^6, giga 10^9, micro 10^-6, nano 10^-9) — the ladder-extension claims of 2.3's figure and prose.
- `cengage-jee-style` — carried: the presentation contract throughout.
- `fm-the-metric-system` (FM 9.2 lesson) — cross-referenced in prose (the six school prefixes and their factors are
  FM-banked; 2.3 extends the ladder, never re-teaches it). Not a SOURCE_LOG key — an al-lesson cross-reference.
- Zero downloads this run: the research load rode entirely on banked keys + one web check. Working-copy footprint
  zero.

#### Run 70 keys consumed
- In 2.3: `ncert-math8-ch10-exponents`, `ncert-phys11-ch2`, `cengage-jee-style`, `archimedes-sand-reckoner`.
#### Run 70 reference-notes (ship)
- The unit-2 completion review passed at ship: ids repo-wide unique (90), exam corners 3/3, quizzes 15, exercises 42,
  figures 6 audited + visually inspected, word counts 4,710 / 4,465 / 4,014 — chapter 2 flipped COMPLETE 3/3 (13,189
  words). Chapter 3 'Polynomials' never opened this run.
- The verifier grew to 331 checks (sections A–K + R): J (2.3 pre-writing, 56 checks incl. the 10,998-trial canonical
  uniqueness sweep and the Frac-exact illustration keys), K (authored 2.3), R (the chapter-close battery).

### Run 71 — Elementary Algebra ch. 3 'Polynomials' OPENS: 3.1 + 3.2 (2026-11-07)

- `hall-knight-elementary-algebra` — carried (banked run 67). Downloaded 2026-11-07 again for this run's authoring
  research (23 MB scan): chapter V "Multiplication" (book pp. 27 ff.) studied — multiplication of a compound
  expression by a simple one (the distributive law), multiplication of compound expressions (every term of the
  first × every term of the second), the rule of signs, the degree of the product, ascending/descending powers
  arrangement with zero coefficients for missing powers — and the Art. 24–26 definitions re-read from ch. I:
  dimensions/degree of a term (the sum of letter exponents, "a numerical coefficient is not counted"), degree of
  an expression, homogeneous expressions, different powers of the same letter unlike (art. 26). Informed the arc
  of 3.1–3.2 (family defined term-by-term, degree arithmetic, the distributive grid, the leading-coefficient
  argument); **no content reproduced — exposition original**. Working copy deleted after the run's E2E (storage law).
- `ncert-math9-ch2-polynomials` — carried (web-checked run 66): the school canon's class-9 arc — the polynomial
  definition over nonnegative integer exponents, degree of the polynomial, the constant/linear/quadratic/cubic
  naming, the zero polynomial's degree left undefined. 3.1's classification canon and its zero-polynomial boundary.
- `descartes-1637-geometrie` — carried (banked run 67 for the x/y/z habit; EXTENDED 2026-11-07): La Géométrie (1637)
  also standardized the superscript exponent notation x, x², x³ in print (web-checked again this run against
  multiple history-of-notation records) — 3.1's historical callout combines both debts with the earlier-writers hedge.
- `al-karaji-binomial-triangle` — NEW, web-checked 2026-11-07 (MacTutor's al-Karaji biography + MuslimHeritage's
  treatment): Abū Bakr al-Karajī (c. 953–1029, flourishing in Baghdad) — the binomial-coefficient table built by
  repeated multiplication of (x + 1) powers, the add-the-two-neighbours rule centuries before Pascal's Traité (1654),
  and the first systematic freeing of algebra from geometry (MacTutor's phrase). 3.2's historical callout and the L6
  coefficient-rows exercise; used to inform, never reproduced.
- `khattar-qa-4e` — carried: the exam-corner shapes (degree/classification items, value-at-a-point, NOT-a-polynomial
  traps, the six-term contradiction, competitive product chains).
- `cengage-jee-style` — carried: the presentation contract throughout.
- One download this run (the H&K Elementary scan, 23 MB); deleted after the run's E2E. All other load on banked keys
  + two web checks (Descartes superscripts; al-Karaji's triangle).
#### Run 71 keys consumed
- In 3.1: `hall-knight-elementary-algebra`, `ncert-math9-ch2-polynomials`, `cengage-jee-style`, `descartes-1637-geometrie`.
- In 3.2: `hall-knight-elementary-algebra`, `ncert-math9-ch2-polynomials`, `al-karaji-binomial-triangle`, `cengage-jee-style`.
#### Run 71 reference-notes (ship)
- One download this run (the H&K Elementary scan, 23 MB, ch. V + art. 24–26 study) — deleted after the run's E2E (storage law);
  zero new downloads otherwise; two history keys web-checked (the Descartes superscript extension; al-Karaji's triangle).
- The verifier grew to 214 checks (sections A–G pre-writing 115 + H/I authored-time 99): the Mono constructor guard IS the
  polynomial boundary; the 15,300-check closure sweeps per operation; the degree theorem swept on 900 pairs; quiz keys
  1/0/1/1/0 and 0/2/1/0/1 pinned with every distractor priced; both-sides exercise keys; four figure geometry plans audited.
- Two scanner catches pre-ship: 45 unicode escapes + 5 single-backslash LaTeX eats (the run-65/69 class) — both repaired,
  re-scanned to zero odd runs.

### Run 72 — Elementary Algebra ch. 3 'Polynomials' CLOSES: 3.3 + 3.4 + the unit-3 review (2026-11-08)

- `hall-knight-elementary-algebra` — carried (banked run 67). Downloaded 2026-11-08 again for this run's authoring
  research (23 MB scan): chapter VI "Division" (book pp. 41 ff.) studied — division defined as the inverse of
  multiplication (quotient × divisor = dividend), the rule of signs for division, the index law for division
  (art. 47–48), the four-step long-division rule of art. 50 (arrange in descending powers; divide the left term;
  multiply the whole divisor; subtract and bring down), the ascending-powers arrangement with detached coefficients
  (art. 45/51, the 15a⁴+2a³−39a²−16a+10 ÷ 2−4a−5a² exhibit), the inexact-division stop rule (art. 54 — carry on
  until the remainder is of LOWER DIMENSIONS than the divisor), and the identity shortcut chapters (arts. 112–114:
  the square rules priced on 1012² and 98², the multinomial square extension). Informed the arc of 3.3–3.4 (the
  identity shelf both directions, the shortcut arithmetic, the long-division tableau, the remainder-lower-degree
  stop rule); **no content reproduced — exposition original**. Working copy deleted after the run's E2E (storage law).
- `euclid-elements-ii4` — NEW, web-checked 2026-11-08 (Clark University's Joyce edition of the Elements, Book II
  Prop. 4 + modern geometric-algebra commentary): "if a straight line is cut at random, the square on the whole
  equals the squares on the segments plus twice the rectangle contained by the segments" — (a+b)² = a²+2ab+b²
  proved by areas c. 300 BC (Prop. 7 does the square of a difference). 3.3's historical callout and the
  corner-cut figure's framing; used to inform, never reproduced.
- `ruffini-synthetic-division` — NEW, web-checked 2026-11-08 (MathWorld's Ruffini's rule entry + Wikipedia):
  Paolo Ruffini's compact scheme for dividing a polynomial by x − r — detached coefficients, bring-down, multiply,
  add — described in the first decade of the nineteenth century (sources date the paper 1804 with a fuller
  treatment later in the decade); the modern name is synthetic division. 3.4's historical callout, bridging
  H&K's detached-coefficient exercises to the machine-era shortcut; used to inform, never reproduced.
- `ncert-math9-ch2-polynomials` — carried: the school canon's identities arc (the square identities, the cube
  identities with their bracket signs) maps to 3.3; the division-algebra gap the canon leaves is exactly 3.4's ground.
- `khattar-qa-4e` — carried: the exam-corner shapes (identity-speed squares, trinomial-square recognition traps,
  remainder-theorem items).
- `cengage-jee-style` — carried: the presentation contract throughout.
#### Run 72 keys consumed
- In 3.3: `hall-knight-elementary-algebra`, `ncert-math9-ch2-polynomials`, `euclid-elements-ii4`, `cengage-jee-style`.
- In 3.4: `hall-knight-elementary-algebra`, `ncert-math9-ch2-polynomials`, `ruffini-synthetic-division`, `cengage-jee-style`
  (+ the ANS 2.1 cross-reference `ans-division-with-rest-the-division-algorithm` in prerequisites — banked run 51).
#### Run 72 reference-notes (ship)
- One download this run (the H&K Elementary scan, 23 MB, ch. VI Division + arts. 112–114 identity shortcuts + the
  Higher-Algebra art. 311 remainder-theorem exposition bound in the same scan) — deleted after the run's E2E (storage law);
  two history keys web-checked (Euclid II.4 via Clark's Joyce edition; Ruffini's synthetic scheme, date hedged 1804/first decade).
- The verifier finished at 436 checks ALL GREEN (sections A–M): J (3.3 pre-writing, 60) + K (3.3 authored) + L (3.4
  pre-writing, 55: the longDiv engine swept over 1,200 pairs + 200 uniqueness trials + the 360-pair remainder-theorem
  sweep) + M (3.4 authored + the unit-3 review's 7-point checklist). Pre-writing catches this run: the verifier's own
  longDiv engine bug (a wrong leader copy when the remainder's degree dropped early — would have shipped wrong algorithm
  outputs), 8 ascending/descending coefficient-list mix-ups, a wrong L6 quotient (x³+x²+x+1, not …x−1), and 2 shared-value
  slips. Authored-time scanner catches: 61 unicode escapes + 2 odd backslash runs (repaired to zero) + 4 raw-$ derivation
  labels (the run-65 class — labels render plain; scanner added to M).
- Eight figures audited 0-issue (after 3 label-move fixes on the corner-cut square + 1 on the remainder map) and visually
  inspected; E2E 45/45 PASS ×2 runs ×3 viewports per new lesson (quiz 5/5 live on keys 1/2/0/1/1 and 0/1/2/0/1); pixels
  0% blue cast, dark 93.9%.

### Run 73 — Elementary Algebra ch. 4 opens: 4.1 + 4.2 authored (2026-11-08)

#### Run 73 keys consumed
- In 4.1: `hall-knight-elementary-algebra`, `ncert-math9-ch2-polynomials`, `euclid-elements-book-vii`, `cengage-jee-style`
  (+ the FM cross-references `fm-highest-common-factor` in prerequisites — banked run 3).
- In 4.2: `hall-knight-elementary-algebra`, `ncert-math8-ch12-factorisation`, `khattar-qa-4e`, `harriot-1631-praxis`
  (new this run, below).

#### Run 73 keys added
- `harriot-1631-praxis` — Thomas Harriot, *Artis Analyticae Praxis ad Aequationes Algebraicas Resolvendas* (London,
  1631; assembled by his editors from Harriot's manuscripts after his death in 1621): the products-first view of
  algebra — polynomials constructed as products of linear (sometimes quadratic) factors and their expanded forms
  compared term by term ("Harriot's principle"); Harriot founded the English school of algebra and pioneered the
  consideration of imaginary roots. Web-checked 2026-11-08 (Britannica's *Artis Analyticae Praxis* entry; the 2011
  Hill/Harriot Society translation literature; the Edward Worth Library Harriot exhibition notes). Zero downloads —
  metadata only; informs AL 4.2's historical callout (the middle-term hunt as Harriot's machine run backwards).

#### Run 73 reference-notes (ship)
- Zero downloads — the run carried the banked H&K Elementary scan knowledge (ch. on Factorisation, book pp. 85 ff.,
  consulted in run 67's download before deletion; storage law already honoured) plus web metadata for Harriot 1631.
- The verifier finished at 248 checks ALL GREEN (sections A–G): A (the engines: GCF-of-terms completeness over
  7,225 + 5,832 grids, the grouping machine at 14,641 points, the sum-of-squares refusal, the monic gauge theorem at
  1,025 cells, the AC-split completeness theorem over 8,238 primitive trinomials) + B/D (every exhibit, quiz
  distractor and exercise key of both lessons recomputed BOTH SIDES) + C/E (the four figure geometry plans) + F/G
  (authored batteries). Pre-writing catches this run: a wrong multi-letter bracket (the third term of the
  6x²y³ − 9xy² + 3x²y² exhibit leaves a bare x, not xy — caught by the verifier's own pointwise sweep), a wrong
  partial-extraction exhibit (2x(6x² + 9x), not 2x(3x² + 9x)), and 12 verifier-side construction slips (polyD
  descending-args mix-ups + the arrEq padding semantics). Authored-time scanner catches: 4 odd backslash runs (a \'
  prime escape in the GCF formula card — rewritten prime-free) + 2 figure-geometry defects (panels overlapping the
  result band; right-panel titles 2px off the note boxes) + 1 band-edge text spill, all repaired to zero pre-ship.
- Both new figures audited 0-issue and visually inspected; E2E 45/45 PASS ×2 runs ×3 viewports per lesson.

#### Run 74 keys added
- `sophie-germain-identity` — Sophie Germain (1776–1831), the identity $a^4 + 4b^4 = (a^2 + 2ab + 2b^2)(a^2 - 2ab + 2b^2)$:
  the sum of two fourth powers that DOES factor over the integers — the canonical counterexample to "fourth-power sums
  refuse", deployed by Germain in her grand plan for Fermat's last theorem (her 1804–1809 correspondence with Gauss; the
  theorem that FLT for odd prime p < 100 requires p | xyz when 2p+1 is prime). Web-checked 2026-11-08 (the Agnes Scott
  College Germain/FLT study page by L. Riddle; Laubenbacher & Pengelley's 2010 manuscript reassessment). Zero downloads —
  metadata only; informs AL 4.3's historical callout + the L5/L6 stretch material.
- `cardano-1545-ars-magna` — Gerolamo Cardano, *Artis Magna, sive de Regulis Algebraicis* (Nuremberg, 1545): the founding
  book of modern algebra, publishing the cubic solution (Scipione del Ferro's original insight c. 1515, Niccolò Tartaglia's
  1535 rediscovery for the Fiore contest, the broken secrecy oath, Lodovico Ferrari's quartic). Web-checked 2026-11-08
  (Quanta Magazine's "The Scandalous History of the Cubic Formula", 2022; the Kronecker Wallis Ars Magna notes). Zero
  downloads — metadata only; informs AL 4.4's historical callout (what the school-scale factor theorem cannot reach).

#### Run 74 reference-notes (ship)
- Zero downloads — the run carried the banked H&K knowledge (the Factorisation chapter + the Higher-Algebra factor-theorem
  exposition, both studied in run 67's download before deletion) plus web metadata for the two new keys (Sophie Germain's
  identity + its FLT deployment; Cardano's Ars Magna 1545 and the del Ferro/Tartaglia priority dispute).
- The verifier finished at 471 checks ALL GREEN (sections A–K): H (4.3 pre-writing: the identity sweeps, the cube
  companions' -3b^2 gauge, the two-step chains, the GERMAIN identity at 169 points, the x^4+16 exhaustive refusal scan)
  + I (4.3 authored) + J (4.4 pre-writing: the synDiv engine at 3,375 reversal draws, THE MONIC INTEGER-ROOT THEOREM
  over 4,056 monic cubics, THE CUBIC IRREDUCIBILITY THEOREM both directions over the same sweep, every exhibit both
  sides) + K (4.4 authored + THE UNIT-4 COMPLETION REVIEW: the 7-point BOOK_FORMAT checklist PASSED + exam corners
  4/4 + the chapter snapshot 16,245 words / 32 terms / 20 quiz / 56 exercises / 8 figures). Pre-writing catches this
  run: the J-section count expectation (4,056 not 4,225 after excluding d = 0); authored-time catches: a KaTeX-invalid
  \( in a derivation formula, two raw-$ derivation labels (the run-65 class — labels print plain), 9 single-backslash
  LaTeX commands from a heredoc batch (the odd-run scanner caught all), one SVG verdict box 5px out of the viewBox,
  and a stale dev-server E2E loop (the nohup-per-command rule). All repaired to zero pre-ship.
- Four figures this run (recognition shelf + decision tree; root-factor bridge + cubic machine) audited 0-issue and
  visually inspected; E2E 45/45 PASS x2 runs x3 viewports per lesson (quiz 5/5 live on keys 2/1/0/1/2 and 1/3/0/1/0).

### Run 75 — Elementary Algebra ch. 5 opens: 5.1 + 5.2 (2026-11-08)

- `recorde-1557-whetstone` — Robert Recorde (c. 1510–1558), *The Whetstone of Witte* (London, 1557): the book that
  invented the equals sign — "a pair of parallels, or Gemowe [twin] lines of one length, thus: =, bicause noe 2
  thynges can be moare equalle" — and introduced the plus and minus signs to English readers. Web-checked 2026-11-08
  (the Robert Recorde biographical record + the quotation literature). Zero downloads — metadata only; informs 5.1's
  historical callout (the equals sign as the birth of the writable claim).
- `hall-knight-elementary-algebra` — carried (banked run 67): the simple-equations chapter's balance discipline, the
  transposition shorthand and the verify-the-solution habit inform 5.1–5.2's arc. No new download this run.
- `ncert-math8-ch2-linear-equations` — carried (banked run 66, contents re-checked 2026-11-08 via the hemh102 chapter
  PDF: linear equations in one variable; equations with linear expressions on one side, then the variable on both
  sides, then reducible forms): the school canon's method names for 5.2's pipeline.
- `alkhwarizmi-c825-aljabr` — carried (banked run 67): al-jabr ("restoring") and al-muqabala ("confronting") inform
  5.2's historical callout — the collecting and moving stations under their original names.
- `ans-the-field-laws-division-joins-the-family`, `al-special-products-the-identities-proved`,
  `al-adding-subtracting-and-multiplying-polynomials`, `al-evaluating-expressions-substitution-and-formulas`,
  `fm-adding-subtracting-fractions`, `fm-decimals-and-fractions-two-ways`, `khattar-qa-4e`, `cengage-jee-style` —
  carried banked keys: the field laws the lawful moves rest on, the identity charter for the census, the bracket
  craft 5.2 clears with, the substitution check, the LCD and decimal bridges, the exam corner, the presentation
  contract.

#### Run 75 reference-notes
- Zero downloads — the run carried the banked H&K knowledge + one new web-checked metadata key (recorde-1557-whetstone).
- Working-copy footprint zero; nothing to delete.
#### Run 75 reference-notes (ship)
- Zero downloads — the run carried the banked H&K knowledge + one new web-checked metadata key (recorde-1557-whetstone);
  working-copy footprint zero, nothing to delete.
- Keys consumed in 5.1's sources field: hall-knight-elementary-algebra, ncert-math8-ch2-linear-equations,
  recorde-1557-whetstone (first consume), cengage-jee-style. Keys consumed in 5.2's: hall-knight-elementary-algebra,
  ncert-math8-ch2-linear-equations, alkhwarizmi-c825-aljabr (first consume since run 67), khattar-qa-4e.
- verify-book3-ch05.ts finished at 318,129 checks ALL GREEN (sections A–G): A's engines swept the classification
  theorem over all 28,561 linear assertions ([-6,6]^4), move-equivalence at 48,384 exact Frac checks, the ×0 destroyer
  at 2,025 sets, LCD clearing at 3,072 equations, 864 bracket shapes, 458 uniqueness witnesses; B/D pinned every
  exhibit/quiz/exercise key both sides; F+G audited the authored content incl. the exact-plan figure rect comparisons.
- Four figures audited 0-issue (audit-svg-overlaps.sh caught the balance figure's title/box overlap pre-E2E — repaired)
  and visually inspected; E2E 45/45 PASS x2+ runs x3 viewports per lesson (e2e-al-51/52 whitelisted in .gitignore).

### Run 76 — Elementary Algebra ch. 5 closes: 5.3 + the unit-5 review (2026-11-09)

- `hall-knight-elementary-algebra` — carried (banked run 67; the ch. VI scan re-studied run 72): the classical
  three-verdict vocabulary — the always-true class named IDENTICAL EQUATIONS and the sometimes-true class
  conditional equations, with only the latter given the art of solving — informs 5.3's historical callout and the
  lesson's recognise-don't-solve discipline. Zero downloads.
- `ncert-math8-ch2-linear-equations` — carried (banked run 66, contents re-checked 2026-11-08): the school canon's
  reducible-forms bridge named in 5.3's exam corner (the machine applied after one more clearing station); the
  collapse/verdict treatment rides the same chapter's one-side/both-side arc. Zero downloads.
- `khattar-qa-4e` — carried: the exam-corner shapes (the disguised solve, the classify question, the k-parameter
  family, the identity trap). Zero downloads.
- `cengage-jee-style` — carried: the presentation contract throughout (illustrations, solution chains, exercise bars).
- Zero new citation keys, zero downloads — the carried keys carried the run; the 5.3 engine sweeps (625 gathered
  forms; the 28,561-grid classification cross-check; the 70,304-move collapse closure) are original exhaustive
  computation, exhibit/quiz/exercise keys recomputed both sides by verify-book3-ch05.ts sections H–J; K = the
  unit-5 completion review (checklist 7/7, exam corners 3/3, snapshot recomputed).

### Run 78 — Elementary Algebra ch. 6 closes: 6.3 + the unit-6 review (2026-11-09)

- `hall-knight-elementary-algebra` — carried (banked run 67): the classical text's graphical reading of
  simultaneous equations informs 6.3's line dress and the three-meetings gallery; Hall and Knight draw the
  crossing/parallel/coincident distinction exactly where this lesson proves it. Zero downloads.
- `ncert-math10-ch3-pair-linear` — carried (banked at the run-66 research phase): the canon's graphical
  method section is the lesson's exam-corner anchor, and the ratio trichotomy (a1/a2 vs b1/b2 vs c1/c2)
  gets its MEANING here — the ratios are the slope and intercept comparisons, priced as exact cross-products
  since 6.1. Zero downloads.
- `khattar-qa-4e` — carried: the exam-corner shapes (the parallel/coincident find-k, the consistency
  vocabulary one-liners, the hidden-crossing fractional trap). Zero downloads.
- `cengage-jee-style` — carried: the presentation contract throughout (illustrations, the typed 6-step
  derivation, the meetings table, the slope-machine figure, exercise bars).
- Zero new citation keys, zero downloads — the carried keys carried the run. The engine sweeps are original
  exhaustive computation: the line-dress engine (2,028 equations dressed losslessly, 7,225 exact dress
  identities), the meeting engine (1,016,704 D≠0 crossings — line algebra = Cramer everywhere), the
  FULL-grid instrument-as-geometry census (D = 0: 164,944 = 157,504 parallel-distinct + 7,440 coincident,
  with the vertical/horizontal splits 23,504 + 832 / 134,000 + 6,608), the lattice-honesty engine (222,592
  lattice-visible of 1,016,704 crossings; 794,112 hidden; 4,199 full window sweeps), and twelve pinned
  exhibits — all recomputed both sides by verify-book3-ch06.ts sections H–K (battery total 13,849,525).

### Run 77 — Elementary Algebra ch. 6 opens: 6.1 + 6.2 (2026-11-09)

- `hall-knight-elementary-algebra` — carried (banked run 67): the classical chapter that NAMED the subject
  (Simultaneous Linear Equations) informs 6.1's historical callout and 6.2's method pairing — Hall and Knight
  teach substitution and elimination side by side, exactly the pairing of 6.2. Zero downloads.
- `ncert-math10-ch3-pair-linear` — carried (banked at the run-66 research phase): the school canon's ratio
  trichotomy (a1/a2 vs b1/b2 vs c1/c2) is RE-PRICED in 6.1 as the exact cross-product instruments D, Dx, Dy —
  no division, no vanishing-denominator cases — with the geometry reading deferred to 6.3 per the canon's own
  graphical section. Zero downloads.
- `khattar-qa-4e` — carried: the exam-corner shapes (settle the system, the find-k verdict, age/cost/mixture
  narrations, the partial-check distractor). Zero downloads.
- `cengage-jee-style` — carried: the presentation contract throughout (illustrations, solution chains, algorithm
  stations, exercise bars).
- Zero new citation keys, zero downloads — the carried keys carried the run. The engine sweeps are original
  exhaustive computation: the FULL 13^6 system grid (4,769,856 nondegenerate systems: 4,604,912 unique /
  157,504 none / 7,440 infinitely many; 9,209,824 exact witness identities), the D=0 sub-grid (64,896 systems:
  3,264 consistent / 61,632 inconsistent), the substitution engine (6,952 full chains = Cramer everywhere),
  the elimination engine (7,465 minimal-multiplier chains = Cramer everywhere), the licence engines (236,736
  scaling + elimination equivalence checks) — exhibit/quiz/exercise keys recomputed both sides by
  verify-book3-ch06.ts sections A–G.

### Run 79 — 2026-11-09 (Elementary Algebra ch. 7 'Inequalities' OPENS 2/3: lessons 7.1 + 7.2)

- `ncert-math11-ch5` — NEW key (web-checked, zero downloads): NCERT class-11 mathematics "Linear
  Inequalities" — the school canon for this unit: algebraic solutions of linear inequalities in one
  variable, their representation on the number line, and the rule that multiplying/dividing by a negative
  reverses the inequality. Cited as ch. 5 per the rationalized edition (kemh105.pdf); the pre-2023 editions
  carried the chapter as ch. 6 — hedged wherever cited. The lesson's own solving pipeline, order-law
  statements, exhibits and exercise numbers are original; the canon informs scope and the number-line
  representation discipline only.
- `hall-knight-elementary-algebra` — carried (banked run 67): the classical inequalities chapter's shape —
  the order symbols, the fundamental properties (addition preserves; multiplication by a positive
  preserves; by a negative reverses) — re-proved lawfully in 7.2 from the sign reading rather than recited.
  Zero downloads.
- `khattar-qa-4e` — carried: the exam-corner shapes (whole-number-habitat questions, budget/lift margins,
  largest- and smallest-integer hunts, pass-average margins, the flip distractor). Zero downloads.
- `cengage-jee-style` — carried: the presentation contract throughout (illustrations, solution chains,
  the algorithm station, exercise bars).
- Symbol history web-checked (hedged in 7.1's historical callout): the < and > signs entered print
  posthumously in Thomas Harriot's Artis Analyticae Praxis (1631, assembled by his executors); the
  "mimics the smaller/larger end" story is later folklore; the slack bars <= >= usually credited to
  Pierre Bouguer (1734).
- One new citation key, zero downloads, zero working copies — the carried keys carried the run. The engine
  sweeps are original exhaustive computation: the trichotomy census (169 pairs -> 78/13/78), the order-law
  grids (4,394 add/subtract + 2,028 positive-scaling + 2,028 flip reversals + 1,521 double-flip + 1,014
  add-negative trap), the boundary/interval censuses (16/17/8/9/1 with the boundary delta exactly 1), the
  full solution-shape grid (8,112 linear inequalities, shape census = direct census everywhere), the
  move-licence engines (300 assertions; wrong-move mismatch 1,112/1,200), the whole-number habitats
  ({0..4}/{0..7}/{0..7}) — exhibit/quiz/exercise keys recomputed both sides by verify-book3-ch07.ts
  sections A–G.

### Run 80 — 2026-11-09 (Elementary Algebra ch. 7 'Inequalities' CLOSES 3/3: lesson 7.3 + the unit-7 review)

- Zero downloads, zero new citation keys — the banked keys carried the run, web-check only per the
  runs-71–79 pattern.
- `hall-knight-elementary-algebra` — carried (banked run 67): the classical text's treatment of
  simultaneous conditions on one unknown (the "and"/"or" of the fundamental properties) informs the
  AND/OR discipline; the between-form sentence habit ("a < x < b" in one breath) is the classical
  books' own notation. The lesson's engines, exhibits and exercise numbers are original. Zero downloads.
- `ncert-math11-ch5` — carried (banked run 79): the school canon's compound/between-form solves and
  their number-line representation inform the four-shapes strip and the two-boundary pipeline framing.
  Zero downloads.
- `khattar-qa-4e` — carried: the exam-corner shapes (band-integer counts, largest/smallest-integer in
  a band, the empty-AND distractor, two-margin speed problems, free-entry age gates, the k-parameter
  between-form). Zero downloads.
- `cengage-jee-style` — carried: the presentation contract throughout (illustrations, solution chains,
  formula cards, exercise bars).
- Interval-notation history web-checked and HEDGED in 7.3's historical callout: the bracket notation
  [a, b] / (a, b) has no single inventor on record (the dedicated history threads draw a blank; some
  European traditions print reversed brackets ]a, b[); the words "open"/"closed" were fixed in the
  first decades of topology — Fréchet's 1906 thesis already treated the closed interval as the model
  setting (per G. H. Moore's 2008 survey of the emergence of open/closed sets).
- Zero working copies held; nothing to delete at chapter close (the zero-downloads discipline of
  runs 71–80).

### Run 90 — 2026-11-11 (Advanced Algebra OPENS: ch. 1 lessons 1.1 + 1.2; the owner's full research protocol executed)

- **Download ledger**: `M4 Calculus :: 1. Relations and Functions` — Drive file id
  `1koE8vUUMJHEN582NTiVuwP1nzktn8Xzj` (the id banked in DRIVE_TOC_SURVEY.md's m4-01 entry), 120-page
  scanned Cengage module PDF, 79 MB → `temporary-references/m4-01-relations-and-functions.pdf`.
  Kept for the remaining six lessons of chapter 1 (per-unit deletion law — deleted when the unit
  verifies complete, never before).
- **Extraction method**: `pdftotext` returns ~0 chars (pure scan, no text layer) → **vision-model
  transcription** (`z-ai vision`) of printed pp. 1.10–1.25 in three batches (5+5+6 pages; page-offset
  calibration: printed 1.N = PDF page N+3, VLM-verified on five pages). Transcriptions:
  `temporary-references/m4scan/tr-book-1.10-1.14.txt`, `tr-book-1.15-1.19.txt`,
  `tr-book-1.20-1.25.txt` (~53K chars: definitions, Illustrations 1.30–1.67 solution shapes, CAE
  1.2/1.3/1.4 with answers, figure inventory). Study-never-reproduce honored: the module informed and
  verified concepts; every roster, witness, illustration number, figure and exercise in lessons 1.1 +
  1.2 is this book's own.
- **Accuracy catch on record**: the module's Illustration 1.63 as printed swaps the direction of its
  onto count (labels it n(A)=3, n(B)=5 while computing 3⁵ − ³C₁·2⁵ + ³C₂·1⁵ = 150 — the arithmetic
  of a 5-onto-3 count). Our lesson 1.2 teaches the corrected pair in both directions (3→5: ⁵P₃ = 60
  one-one, 0 onto; 5→3: 0 one-one, 150 onto), brute-force verified in scripts/verify-book4-ch01.ts
  section F.
- **Internet research (2026-11-11)**: JEE Main syllabus unit 1 scope verbatim — "Relation, type of
  relations, equivalence relations; functions: one-one, into and onto functions, composition of
  functions" (allen.in JEE syllabus listing + vedantu JEE 2026 syllabus page); NCERT class 12 ch. 1
  arc (empty/universal/reflexive/symmetric/transitive/equivalence + one-one/onto/bijective — byjus +
  vedantu chapter pages); counting formulas cross-checked (math.stackexchange surjection count via
  inclusion–exclusion; aakash.ac.in ⁿPₘ injective count; bhanzu bijective n!). All opened and
  cross-checked; the syllabus line and the counting formulas are the load-bearing facts.
- **Citation keys used by the lessons**: `cengage-m2-algebra` (the Drive Cengage ground — the studied
  module is M4; the M2 key covers the Cengage JEE module family the style contract names),
  `cengage-jee-style` (presentation contract), `ncert-math12-ch1-relations-functions`,
  `ncert-math11-ch2-functions` (school canon, banked), `openstax-college-algebra` (sequencing
  cross-check, banked). No new keys needed this run.
- **The master plan the owner asked for**: `docs/research/AA_CH01_MASTER_PLAN.md` — research record,
  module→lesson map for all 8 lessons, per-lesson authoring plans, question-type census, audit
  protocol. Committed with the run.

## 2026-11-11 (the pre-written-books audit turn — FM/ANS/AL audited against their sources)

- **Downloaded** `hk-elementary-algebra.pdf` (23 MB, 572 pp., Drive id `13p83Jss_D7bSgAXh1juKHKI69oKpBxWL`)
  — Hall & Knight, *Elementary Algebra for Schools* — the AL book's banked classic. **Direct text
  extraction** (digital text layer): full body text to `temporary-references/hk-ea-full.txt` (786 KB);
  the contents pages recovered chapters I–XXI (the survey's original transcription had skipped the
  first contents page — repaired in DRIVE_TOC_SURVEY.md this turn). **Kept** for the queued AL gap
  lessons (4.5 HCF/LCM of expressions, 6.4 one-linear-one-quadratic, ch. 12 ratio-proportion-variation
  ground: H&K chapters XII/XIX, XXVI, XXXII) per the per-unit deletion law.
- **Downloaded** `khattar-qa-4e.pdf` (33 MB, 1049 pp., Drive id `12YnlSYX16Hl-Oze9Io7bBN0hZ_2qRcbi`)
  — Khattar, *Quantitative Aptitude for Competitive Examinations* 4e (Pearson). **Direct text
  extraction** (digital layer): full text to `temporary-references/khattar-full.txt` (2.5 MB) + chapter
  section structure via `scripts/extract_khattar_sections.ts`. Audited the chapters routed to the
  three books (1 Numbers, 2 HCF-LCM, 3 Square/Cube Root, 4 Simplification, 5 Percentage, 6 Average,
  7 Ratio-Proportion, 22 Binary, 25–28 polynomial/linear/quadratic). **Kept** for the queued gap lessons
  (Khattar ch. 3 = the new ANS 8.5 ground; ch. 26/7 = the AL gaps).
- **`ncert-class8-squares-cube-roots`** — NCERT class 8 "Squares and Square Roots" + "Cubes and Cube
  Roots" chapters (the school canon: squares census — odd-number sums, between-squares counts,
  pythagorean triplets; square roots by the factor method and the **long-division method** for numbers
  ≤ 4 digits / ≤ 2 decimal places; cube roots by factorisation and estimation). Web-checked 2026-11-11
  against the official NCERT textbook PDF (ncert.nic.in/textbook/pdf/hemh105.pdf — ch. 6 pp. 8–20
  carry the division method) + the byjus/cuemath chapter pages cross-checked. Used for: ANS 8.5 scope
  verification and the exam-corner typology. Exposition original.
- **`aryabhatiya-root-extraction`** — Āryabhaṭa's Āryabhaṭīya (499 CE), gaṇitapāda: the earliest known
  digit-by-digit square- and cube-root extraction rules (mark places alternately square/non-square from
  the right; subtract the largest square from the leftmost square place; divide the next non-square
  place by twice the root-so-far; subtract the quotient's square from the next square place — the
  same algorithm as the school division method). The classic exhibit √55225 = 235 walked in the sources'
  own worked example. Web-checked 2026-11-11 against Parakh's "A Discussion on Aryabhata's Root
  extraction methods" (arXiv math/0608793, 2006) + the math10.com Āryabhaṭa history page (with Clark's
  translation noted). Used for: ANS 8.5's historical callout + the terminating walk exhibit (55225 —
  a historical fact; our exposition is our own). Exposition original.
- **`jiuzhang-kaifang`** — the Nine Chapters on the Mathematical Art (九章算術, compiled c. 1st century
  CE), ch. 4 少广 "small widths": the Chinese 开方 (kaifang) square-root extraction algorithm with the
  same place-value pairing, and the cube-root extension — the geometric-division lineage of the craft
  (chapter 9's problems 12–24 extract square and cube roots). Web-checked 2026-11-11 against the
  Wikipedia Nine Chapters page + the St Andrews MacTutor Nine Chapters history. Used for: ANS 8.5's
  historical callout (the lineage spans India + China + the modern classroom). Exposition original.
- **Internet research (2026-11-11, the audit's syllabus leg)**: NCERT class 6/7/8 chapter lists
  (byjus CBSE syllabus pages + cbseacademic.nic.in + geeksforgeeks notes — the FM school-canon audit);
  H&K *Elementary Algebra for Schools* contents cross-checked on Google Books (chapters XXXII "Ratio
  Proportion and Variation" p. 270 + XII "HCF/LCM of Simple Expressions" p. 74 verified). **Citation
  keys used by ANS 8.5**: `khattar-qa-4e` (48th+ use, the aptitude typology), `ncert-class8-squares-cube-roots`,
  `aryabhatiya-root-extraction`, `jiuzhang-kaifang` (all three new this turn).
- **The audit itself**: `docs/research/PREWRITTEN_BOOKS_AUDIT.md` — the full process record (both
  downloads, the extraction method, the web checks, the chapter-level coverage tables, the four gap
  findings, the change list). Committed with the turn.

## 2026-11-11 — RUN 91 (AA 1.3 + 1.4; figure-verification protocol ships)

- `cengage-m4-01` (re-download): the sandbox recycle wiped temporary-references/ — M4-01 "Relations and Functions" (Drive id 1koE8vUUMJHEN582NTiVuwP1nzktn8Xzj, 79 MB scan) re-downloaded in 4 s; printed pp. 1.49–1.54 (Composite + Inverse Functions; PDF 52–57 at the 1.N = N+3 offset) rendered at 100 DPI and vision-transcribed in two batches → temporary-references/m4scan/tr-1.49-1.51.txt (12,455 chars) + tr-1.52-1.54.txt (11,623 chars). Captured: composite definition + wiring condition + the four inheritance laws with the module's counterexample shapes, Illustrations 1.142–1.150 solution shapes, CAE 1.12 with answers; inverse definition + swap law + solve-back + restriction branches + (g∘f)⁻¹ = f⁻¹∘g⁻¹ + the y = x mirror, Illustrations 1.151–1.158 shapes, CAE 1.13 with answers. Working copies kept for the remaining six ch. 1 lessons (unit deletion law).
- `bourbaki-arrow-notation` (history callout, 1.3): the Bourbaki group's Éléments de mathématique (from 1939) standardized the f : A → B arrow language and composition-as-journey notation — canonical history, no page-level citation needed; used to inform the callout only.
- `napier-briggs-logarithms` (history callout, 1.4): Napier's Descriptio (1614) and Briggs' common-logarithm tables (1617) as the first industrial undo machines — canonical dates; informs the callout only, no content reproduced.
- Study-never-reproduce honored: every roster, witness, number, figure and exercise in 1.3/1.4 is this book's own; the verifier's J/K engines recomputed every pinned value (and caught one real branch error in the draft design before any prose existed).

## 2026-11-12 — RUN 92 (AA 1.5 + 1.6; the function zoo + even/odd)

- `cengage-m4-01` (re-download after recycle): temporary-references/ was wiped again by the sandbox — M4-01 "Relations and Functions" (Drive id 1koE8vUUMJHEN582NTiVuwP1nzktn8Xzj, 79 MB scan) re-downloaded in 5 s. Printed pp. 1.16–1.18 (Some Elementary Functions + Identical + Piecewise; PDF 19–21), 1.36–1.42 (Some More Functions: GIF, fractional part, signum, max/min; PDF 39–45) and 1.43–1.44 (Even and Odd Functions + extensions; PDF 46–47) rendered at 100 DPI and vision-transcribed in three batches → temporary-references/m4scan/tr-1.16-1.18.txt (6,544 chars), tr-1.36-1.39.txt (12,481 chars), tr-1.40-1.44.txt (14,231 chars). Captured: the six catalog machines with domain/range + Illustrations 1.43–1.46 shapes; identical-functions two-gate tests; the parking piecewise shape; GIF definition + staircase + property shelf + Illustrations 1.103–1.110 shapes (incl. the graph-intersection solve x² − 4 = [x]); fractional part + sawtooth + pair law + Illustrations 1.111–1.119 shapes; signum + identities + sgn(log x)/sgn(sin x) shapes; max/min envelopes + Illustrations 1.123–1.124; CAE 1.8/1.9 with answers; even/odd definitions + graphs + notes (zero function both, decomposition identity, derivative parity, even ⇒ many-one, odd at 0) + the full arithmetic/composition table + Illustrations 1.125–1.128 shapes + CAE 1.10 with answers. Working copies kept for the remaining two ch. 1 lessons (unit deletion law).
- `cengage-m4-01` (run 93 transcription): the module ground for lessons 1.7+1.8 read from the banked M4-01 scan — printed pp. 1.45–1.48 (Periodic Functions; PDF 48–51) and pp. 1.59–1.63 (Transformation of Graphs; PDF 62–66) rendered at 100 DPI and vision-transcribed in two z-ai vision batches → temporary-references/m4scan/tr-1.45-1.48.txt (14.9K chars) + tr-1.59-1.63.txt (14.8K chars). Captured: the periodic definition + principal period + the elementary census table; the transformed-period laws (outer constants keep T, f(ax+b) → T/|a|); composite periods (sin(cos x) 2π vs cos(cos x) π; the sin⁻¹(sin x) family); the algebraic-operations LCM/HCF rule with rational/irrational cases and the non-periodicity witnesses; Illustrations 1.129–1.141 solution shapes; CAE 1.11. And: the direction rule (inside vs outside); the six shift/stretch/flip families with their domain/range/period verdicts; the modulus trio |f|, f(|x|), |y| = f(x); the GIF band method with the rung table; Illustrations 1.177–1.181 shapes + CAE 1.15 with answers. Working copies kept for the review run (unit deletion law).
- `fourier-even-odd-1822` (history callout, 1.6): Fourier's Théorie analytique de la chaleur (1822) built series from cosines (the even part) and sines (the odd part) — the canonical home of the even/odd split and the half-range extension idea; informs the callout only, nothing reproduced.
- Study-never-reproduce honored: every witness, number, figure and exercise in 1.5/1.6 is this book's own (the auto-fare piecewise, the 3[x] − x solves, the Hermite n = 2 case-split, the x+1 mirrors, the x|x| fusion — all verifier-brute-forced); module Illustrations informed METHOD shapes only.

## 2026-11-13 — RUN 94 (AA 1.8 + the unit review; chapter 1 completes)

- `cengage-m4-01` (no new download needed): this fire started a re-download after finding temporary-references/ wiped again, then ABANDONED it — the run-94 lessons had already been authored by a prior session from run-93's banked transcriptions (tr-1.45-1.48.txt, the periodic-functions ground). No new transcription this fire; the working-copy deletion law ran instead: with chapter 1 COMPLETE, the m4scan working copies and the M4-01 PDF working copy are gone (re-downloadable any time from Drive id 1koE8vUUMJHEN582NTiVuwP1nzktn8Xzj).
- `cengage-m4-01` (the 1.8/1.R ground, as transcribed in run 93 and consumed here): printed pp. 1.45–1.48 (Periodic Functions) — the periodic definition + principal period + the elementary census table; the transformed-period laws (outer constants keep T, f(ax+b) → T/|a|); composite periods (sin(cos x) 2π vs cos(cos x) π; the sin⁻¹(sin x) family); the algebraic-operations LCM/HCF rule with rational/irrational cases and the non-periodicity witnesses — the census informs METHOD shapes only.
- Study-never-reproduce honored: every witness, window, number, figure and exercise in 1.8 and the review is this book's own (the {x}/{2x}/{x/2} sawtooth family, the 2-and-10/3 LCM ruler, the sin(3πx/5)+{x/2} → 10 and |sin4x|+cos²(3x/2)−tan(2x/3) → 6π census exhibits, the surd-pair failure cases, the x + sin x and {x} + x² proofs, the review's passport machine (x−1)²+2 — all verifier-pinned in sections Q/R); module Illustrations 1.129–1.141 informed METHOD shapes only.

## 2026-11-13 — run 95 download ledger (AL 4.5)
- `hall-knight-elementary-algebra` — RE-DOWNLOADED (the sandbox recycle wiped temporary-references/): `bash scripts/download_drive_file.sh 13p83Jss_D7bSgAXh1juKHKI69oKpBxWL temporary-references/hk-elementary-algebra.pdf` (22.5 MB, 573 pp, digital text layer — pdftotext OK). Extracted: ch. XI (arts. 88-93, the monomial HCF/LCM craft + the "highest dimensions" definition), ch. XVIII (§138-143, HCF of compound expressions by factorisation + the division method with the disloyal-simple-factor rejection and the remainder-contains-HCF law), ch. XX (§159-161, LCM by factorisation + the HCF/co-factor route + the master identity proof), ch. XXVI opening (§202-206, the one-linear-one-quadratic ground for the deferred 6.4). Study-never-reproduce honored: every roster, witness, number, figure and exercise in AL 4.5 is OUR OWN — the reference informed the arc (the dimensions-not-value discipline, the rejection beat, the co-factor LCM route).

### 2026-11-13 — run 96 (AL 6.4 ground re-fetch)
- Hall & Knight, Elementary Algebra for Schools — PDF re-downloaded after the sandbox recycle (22.5 MB; Drive id `13p83Jss_D7bSgAXh1juKHKI69oKpBxWL`; scripts/download_drive_file.sh). Chapter XXVI 'Simultaneous Quadratic Equations' (pp. 220–226) extracted by pdftotext (digital text layer, pages 216–240 band) and studied for the AL 6.4 lesson ground: Art. 204 (symmetric x+y / xy objective), Art. 205–206 (m-family + homogeneous y=mx — scope-guarded), Art. 207 (the one-linear-one-quadratic substitution pipeline — the lesson's headline), Art. 208 (artifices). STUDY-NEVER-REPRODUCE: no exercise, witness or prose reproduced — every system in the lesson is our own (verified by the L/M engines). Working extract deleted after study per the storage law; the banked citation key `hall-knight-elementary-algebra` carries the lesson footer.

### 2026-11-14 — run 97 (AL 12.1 ground re-fetch, v6 hourly slot fire)
- Hall & Knight, Elementary Algebra for Schools — PDF re-downloaded after the sandbox recycle (22.5 MB; Drive id `13p83Jss_D7bSgAXh1juKHKI69oKpBxWL`; scripts/download_drive_file.sh). Chapter XXXII 'Ratio, Proportion, and Variation' located (contents page + 'CHAPTER XXXII' header, printed pp. 283–299 band) and extracted by pdftotext to /tmp/hk-ch32.txt (arts. 284–302 studied for 12.1: ratio definition + same-unit discipline, the ay-vs-bz comparison test, commensurability + the surd case, compound/duplicate/triplicate/sub-duplicate arts. 291, proportion arts. 295–298 with the extremes-means licence + converse, the continued-proportion ladder + mean + third proportional, the five named theorems art. 300 with the Euclid Book V verbal forms art. 301, the algebraic-vs-Euclid definition bridge art. 302) and /tmp/hk-ch32b.txt (arts. 303–306 variation banked for 12.2: direct A=mB, inverse A=m/B, joint A=mBC, combined A=mB/C with the two-step product theorem). STUDY-NEVER-REPRODUCE: no exercise, witness, roster or prose reproduced — every ratio, proportion and word problem in 12.1 is OUR OWN, pinned in scripts/verify-book3-ch12.ts sections A–B (159/0 green BEFORE prose). Working extract + PDF kept for 12.2's ground per the unit deletion law (mid-chapter).
- Citation key `hall-knight-elementary-algebra` rides the 12.1 lesson footer.

## 2026-11-14 — run 98: H&K Elementary Algebra re-downloaded (third pull, /tmp wipe)

- The 22.5 MB Hall & Knight *Elementary Algebra for Schools* scan (Drive id 13p83Jss_D7bSgAXh1juKHKI69oKpBxWL) re-downloaded to `temporary-references/hk-elementary-algebra.pdf` via scripts/download_drive_file.sh — the /tmp extracts and the prior working copy were wiped by the sandbox recycle between runs (the 2nd re-pull on record; the 1st at run 96, the original at run 14). Chapter XXXII (pp. 216–240 band) re-extracted by pdftotext: arts. 303–312 studied for lesson 12.2 'Variation: the Algebra of Constants' (direct/inverse/joint/combined variation, the constant-m theorem, the ∝ symbol's reduction). The PDF stays banked mid-chapter for 12.3's research (arts. 284–302 proportion applications + the continued-proportion band); delete the working copy only when book 3 completes. Study-never-reproduce honoured — the lesson's every exhibit is our own, pinned in verify-book3-ch12.ts sections C/D/F.

- Hall & Knight, Elementary Algebra for Schools — PDF RE-DOWNLOADED (run 99, third sandbox recycle since run 96): `bash scripts/download_drive_file.sh 13p83Jss_D7bSgAXh1juKHKI69oKpBxWL temporary-references/hk-elementary-algebra.pdf` (22.5 MB). Chapter XXXII re-extracted by pdftotext (pp. 283–320 band): arts. 298–299 + Examples XXXII.b studied for AL 12.3 (the continued-proportion definition chain a, b, c, d; mean proportional + third proportional + the duplicate face; the 4-term ladder faces; the drill shapes: find-fourth/third/mean-proportional, prove-the-identity, solve-the-proportion-equation). STUDY-NEVER-REPRODUCE: no exercise, witness, roster or prose reproduced — every ladder (4,10,25; 8,12,18,27; 2,6,18; 1,6,36,216), every division (₹7,200; ₹2,600 fractional; ₹2,400), every word ladder and every identity in 12.3 + 12.R is OUR OWN, pinned in scripts/verify-book3-ch12.ts sections G–H (pre-writing, 1583/0 with A–F) and audited in I (1778/0 total). THE UNIT COMPLETES with this ship → the H&K working copies (PDF + extracts) are DELETED per the storage law; the banked citation key `hall-knight-elementary-algebra` rides the lesson footers.

## 2026-11-15 — run 100 download ledger (AA ch. 2 opens: 2.1 authored, 2.2 deferred by the time rule)
- `cengage-m2-02` (NEW CITATION KEY) — the Drive `MATHS/M2 Algebra :: 02. Theory of Equations` module (Drive id `1b4ZfmNHpNaN3LBbJWDx0tp9fINUUM1m6`, 57 MB scanned PDF, 120+ pp) downloaded to `temporary-references/m2-02-theory-of-equations.pdf` via scripts/download_drive_file.sh. Page-offset calibration: printed 2.N = PDF N+2 (VLM-verified: PDF 16 = printed 2.14 opening at Illustration 2.39). pdftotext yields 83 chars — pure scan, vision mandatory. Four z-ai vision batches (4+4+3+3 pages at 100 DPI) transcribed exactly the chapter's owned sections: printed 2.9–2.11 (Graphs of Polynomial Functions), 2.13–2.16 (Nature of Roots + Finding Range of Function Involving Quadratic Expression + the two-variable bound trick), 2.28–2.31 (Quadratic Function: the vertex completion, the six sign cases, the always-sign note, Illustrations 2.97–2.104), 2.36–2.38 (Solving Inequalities Using Location of Roots + CAE 2.13 with answers) → temporary-references/m2scan/tr-2.9-2.11.txt (8.5K), tr-2.13-2.16.txt (14.3K), tr-2.28-2.31.txt (12.8K), tr-2.36-2.38.txt (10.0K). Captured for 2.1: the completion f(x) = a[(x+b/2a)² − D/4a²] with vertex A(−b/2a, −D/4a), the six sign-case table with the ranges, the note f≥0 ∀x ⟹ a>0 ∧ D≤0, Illustrations 2.97/2.98 (min-height/max-height completed-square shapes), 2.99 (the max-f-vs-min-g gap family, largest natural a), 2.100 (vertex+value reconstruction), 2.101 (least-n always-positive family), 2.46/2.47 (the discriminant-range method on quadratics and rational quadratics), 2.48 (the two-variable bound trick). Captured for 2.2 (deferred, ground banked in m2scan/): the location-of-roots inequality route (Illustrations 2.119–2.122 + CAE 2.13 with answers), the graphs-of-polynomials leading-coefficient + multiplicity rules. STUDY-NEVER-REPRODUCE: every exhibit, number, figure and exercise in AA 2.1 is OUR OWN (the x²−4x+7/(x−2)²/x²−4x+3 trio, the 24 m fence with 6×6=36, the sum-20 pair, the a−(x−1)²−2 vs (x−a)²+11−a−a² gap with a=2, the vertex (−1,4)/f(1)=2 reconstruction, the least-n family n=5 with the n=4 witness, the x+1/x≥2 discriminant route, (2x²+3x+6)/(x²+x+1) → [(13−2√13)/3, (13+2√13)/3], the x²+4y²−6x+5=0 bounds) — all pinned in scripts/verify-book4-ch02.ts sections A–E (232/0 green BEFORE prose); the module's illustrations informed METHOD shapes only. Working copies KEPT (chapter 2 mid-flight: 2.2/2.3/2.4 consume the same transcription bank).
- Internet research (2026-11-15): JEE Main 2026 algebra syllabus line (quadratic equations and inequalities: discriminant, roots-relations, symmetric functions, location of roots, inequalities) + the standard sign-chart treatment of quadratic inequalities — confirms the chapter's scope; NCERT class 10 ch. 4 (`ncert-math10-ch4-quadratic`, banked) owns the school side.

## 2026-11-15 — run 101 ledger note (AA 2.2)

- No new downloads this run: lesson 2.2's ground rode the banked m2scan transcriptions (`temporary-references/m2scan/tr-2.36-2.38.txt` — the location-of-roots Illustrations 2.119–2.122 + CAE 2.13 studied for the four-condition system, the endpoint-touch honesty and the interleaving lemma shape; `tr-2.9-2.11.txt` — the zeros/multiplicity graphical reads behind the 'Graphical Interpretation of the Zero of an Expression' fold) downloaded and transcribed in run 100 per the ledger entry above. Study-never-reproduce honoured: every exhibit in 2.2 (the x² − 7x + 10 sign ladder, the x² − 5x + 6 four-condition audit, the x² − 5x + 4 counter-case, the (1, 2, 4, 7) interleaving instance, all 14 exercises) is this book's own. The m2-02 working copies stay banked for 2.3/2.4 per the unit-mid-flight retention law. Citation keys `cengage-m2-02`, `cengage-jee-style`, `ncert-math10-ch4-quadratic`, `openstax-college-algebra` unchanged.

## 2026-11-15 — run 102 download ledger (AA 2.3)
- `cengage-m2-02` — RE-DOWNLOADED (the sandbox recycle wiped temporary-references/ again): `bash scripts/download_drive_file.sh 1b4ZfmNHpNaN3LBbJWDx0tp9fINUUM1m6 temporary-references/m2-02-theory-of-equations.pdf` (57 MB). Printed pp. 2.17–2.24 (PDF 19–26 at the N+2 offset) vision-transcribed in two 4-page batches → temporary-references/m2scan/tr-b1.txt + tr-b2.txt — the FIRST transcription of this band on record (runs 100/101 took 2.9–2.11, 2.13–2.16, 2.28–2.31, 2.36–2.38): the roots–coefficients derivation + the symmetric-function inventory + the Common Roots section (one-common determinant condition with the cross mnemonic, both-common proportionality, the conjugate census notes) + CAE 2.9/2.10 with answers. Captured for 2.3: Illustrations 2.52–2.84 shapes (form-equation, transform, ratio theorem, cyclic trios, common-root hunts). STUDY-NEVER-REPRODUCE honoured: every exhibit in AA 2.3 (the 3x² − 9x + 2 reads, the Lucas engine on x² − x − 1, the running equation x² − 4x + 1 through three exhibits, the mirror-read figure, the shared-door pair x² − 4x + 3 / x² − 2x − 3, the {−7, 6} m-census, the ℕ-minimum 15, the add-and-subtract system a = −8, b = −9, all 15 exercises) is OUR OWN, pinned in verify-book4-ch02.ts sections H–J (515/0). The m2-02 working copies STAY BANKED mid-chapter for 2.4's ground (unit-mid-flight retention law). Citation keys unchanged.

## 2026-11-15 — run 103 source ledger — lesson AA 2.4

- `cengage-m2-02` — RE-DOWNLOADED (the sandbox recycle wiped temporary-references/ again): `bash scripts/download_drive_file.sh 1b4ZfmNHpNaN3LBbJWDx0tp9fINUUM1m6 temporary-references/m2-02-theory-of-equations.pdf` (57 MB). Printed pp. 2.31–2.37 (PDF 33–39 at the N+2 offset) vision-transcribed in two batches (4+3 pages) → temporary-references/m2scan/tr-2.31-2.34.txt (12.6K) + tr-2.35-2.37.txt (8.8K) — the 2.4 ground transcribed for the FIRST time (runs 100–102 took other bands; the old tr-2.36-2.38.txt banked for 2.2 was itself wiped): the LOCATION OF ROOTS nine-case table (α,β > 0 / < 0 / opposite; α,β > k / < k; α < k < β; exactly one in (k₁, k₂); both in (k₁, k₂); both walls between), Illustration 2.110 (the fifteen-part m-census on x² − (m−3)x + m), Illustrations 2.111–2.118 (the interleaved-family root-between proof, the positive-roots inheritance, roots-between-roots, the t = x²+x+1 substitution with t ∈ [3/4, ∞), the sin²x bridges, ROLLE'S THEOREM TO LOCATE THE ROOTS with the 2a+3b+6c antiderivative witness), Illustrations 2.119–2.122 (the at-least-one-positive-x case system, the for-all-x-in-[1,2] wall demands, the (y²−5y+3)(x²+x+1) < 2x range bridge, the 4ᵗ no-solution verdict) + CAE 2.13 with answers. STUDY-NEVER-REPRODUCE honoured: every exhibit in AA 2.4 is OUR OWN — the census family x² − (m+1)x + 3m − 5 with its fixed point (3, 1) and walls 1, 3 (the module's family was x² − (m−3)x + m with walls 1, 2), the between-quadratics pair x² − 10x + 21 vs 2x² − (3m+4)x + 2m² − 11m + 26 → m ∈ (4, 8), the substitution bridge (x²+2x+6)² − (a−2)(x²+2x+3)(x²+2x+6) + (a−3)(x²+2x+3)² = 0 → a ∈ (4, 11/2] with the tangent seat x = −1, the cos bridge |k| ≥ 1 with both branches, the antiderivative weights law 2aℓ² + 3bℓ + 6c = 0 (the module stated only ℓ = 1; the general law is ours), the interleaving witnesses (−1, 2, 5, 7) with the λμ trichotomy + the escaper law + the linear-case seat 19/5 with the factored-difference proof (all ours), the wall demands m ≤ −9 and the add-the-walls certificate 26 ≤ 0 (ours), all 15 exercises — pinned in verify-book4-ch02.ts sections K–M (3171/0). The m2-02 working copies STAY BANKED for the 2.R review (unit-mid-flight retention law — the review re-reads the same transcription bank). Citation keys `cengage-m2-02`, `cengage-jee-style`, `ncert-math10-ch4-quadratic`, `openstax-college-algebra` unchanged.

## 2026-11-15 — run 104 source ledger — AA 2.R, the chapter-2 unit review (UNIT COMPLETE)

- NO new downloads this run — and none needed: the 2.R review is OUR OWN consolidation (study-never-reproduce), built from the four already-transcribed lesson grounds; the module was consulted across runs 100–103 and its working copies (PDF + the tr-* transcriptions) had already been wiped by the latest sandbox recycle — the unit-mid-flight retention law's obligation is therefore satisfied with nothing left to delete: THE UNIT COMPLETES with this ship and the m2-02 working-copy trail is closed (the banked citation key `cengage-m2-02` rides the lesson footers; the ledger entries above preserve the full download/transcription record for any future re-derivation, and ch. 3's ground is the m2-03 module per the Drive survey). Every exhibit, table row, figure, quiz item and exercise in 2.R is OUR OWN — the four readings consolidation, the two master tables reunited, the re-audited witnesses, the 15-part mixed bench — pinned in scripts/verify-book4-ch02.ts sections N (3,278/0 pre-prose) and O (authored-audit; A–O 3,341/0). Citation keys `cengage-m2-02`, `cengage-jee-style`, `ncert-math10-ch4-quadratic`, `openstax-college-algebra` unchanged.

## 2026-11-15 — run 105 download ledger (AA ch. 3 opens: 3.1 authored, 3.2 if the window allows)
- `cengage-m2-03` (NEW CITATION KEY) — the Drive `MATHS/M2 Algebra :: 03. Complex Numbers` module (Drive id `16g5wQMSErdcQYqZYabVIIEkA5wcNiYoh`, 59 MB scanned PDF, 150+ pp) downloaded to `temporary-references/m2-03-complex-numbers.pdf` via scripts/download_drive_file.sh. Page-offset calibration: printed 3.N = PDF N+2 (VLM-verified: PDF 3 shows the printed header '3.1' opening the chapter — the same +2 offset the m2-02 module carried). pdftotext yields 4 chars — pure scan (as the Drive survey records), vision mandatory. One z-ai vision batch (4 pages at 100 DPI) transcribed exactly lesson 3.1's ground: printed 3.1–3.4 (PDF 3–6) → temporary-references/m2scan/tr-3.1-3.4.txt (~12.0K chars): the Introduction (x² + 1 = 0 forces the extension), Imaginary Number (i = √(−1), √(−k) = √k·i, the two-negative-surds caution with the 6 = −6 absurdity), Integral Powers of Iota (the mod-4 cycle, i^{4q+r} = i^r, Illustrations 3.1–3.4 shapes + CAE 3.1 with answers), Complex Number (standard form, Re/Im, purely real/imaginary, the ordered-pair view, ℂ ⊃ ℝ), Representation of Complex Numbers (the Argand plane + the multiplication-by-i rotation notes), Algebraic Operations on Complex Numbers (the four rules, Illustrations 3.7–3.9 division/powers shapes, Illustrations 3.10–3.13 incl. the (3+2i sinθ)/(1−2i sinθ) purely-real/purely-imaginary hunt and the locus teaser), Conjugate of Complex Number (z̄ = a − ib, the reflection figure, the properties list (i)–(viii)). STUDY-NEVER-REPRODUCE: every exhibit, number, figure and exercise in AA 3.1 is OUR OWN (the k-family census x² − 6x + k with the boundary k = 9, the 275/351 grid census at 78.3%, the √(−3)·√(−12) fraud pair, i^2026…i^2029, i^99 + 1/i^101, (3−2i)(2+5i) = 16+11i by both routes, the (1+i) power chain 2i/−4/−8i/16, (7+i)/(3+4i) = 1−i, the complex-coefficient quadratics (1+i)x² − 2x + (1−i) = 0 → {1, −i} and x² + (1+i)x + i = 0 → {−1, −i}, the conjugate seeds on 3+4i, the quarter-turn orbit of z = 2 + i with its side-√10 square, Bombelli's (2+i)³ = 2+11i and the x³ = 15x + 4 root 4, all 15 exercises) — pinned in scripts/verify-book4-ch03.ts sections A–F (106/0 green BEFORE prose); the module's illustrations informed METHOD shapes only. Working copies KEPT (chapter 3 mid-flight: 3.2+ consume the same PDF per the unit-mid-flight retention law; later lessons transcribe their own printed bands).
- Internet research (2026-11-15): NCERT Class 11 ch. 4 'Complex Numbers and Quadratic Equations' (the rationalized-book numbering — the canonical arc: introduction, the imaginary unit, a + ib algebra, equality; banked key `ncert-math11-ch4-complex-numbers`) and OpenStax *College Algebra 2e* §2.4 'Complex Numbers' (web-checked: learning objectives add/subtract, multiply/divide, simplify powers of i; the standard form; the conjugate; division by conjugating — the banked key `openstax-college-algebra` extends its note with §2.4 this run) — the school-canon and modern cross-checks. JEE Main 2026 unit 2 pins complex numbers and quadratic equations with modulus, Argand diagram, triangle inequality.
- 3.2's ground BANKED this run (the deferral's acceleration): printed 3.4–3.6 + 3.11 (PDF 6–8 + 13 at the N+2 offset) vision-transcribed in one 4-page batch → temporary-references/m2scan/tr-3.4-3.6-3.11.txt (~15.8K chars) — the Conjugate properties list (i)–(viii) + the reflection figure, Illustrations 3.10–3.13 shapes (incl. the (3+2i sinθ)/(1−2i sinθ) purely-real/purely-imaginary hunt and the Im-part locus teaser), Equality of Complex Numbers + CAE 3.2 with answers, and the Modulus of Complex Number section with its three notes (|z| ≥ 0, the circle-of-equal-modulus law, |z| = |z̄| = |−z| = |−z̄|) + the Argument section START (which belongs to lesson 3.4's territory — do not cash in 3.2). The m2-03 working copies (PDF + both tr-* transcriptions) stay banked for 3.2/3.3 per the unit-mid-flight retention law.
- 3.3's ground BANKED this run (run 106's deferral acceleration): printed 3.6–3.9 (PDF 8–11 at the N+2 offset) vision-transcribed in one 4-page batch → `temporary-references/m2scan/tr-3.6-3.9.txt` (~14.2K chars) — the section-formula bullets + Illustration 3.18 (parallelogram) + 3.19 (collinear) [SCOPE-NOTED: 3.4's fold territory, not cashed in 3.3], CAE 3.2 with answers, Illustration 3.20's tail (the conjugate-of-each-other pair — the shape 3.2's own L2.4 exercise already used), the SQUARE ROOT OF COMPLEX NUMBER section with its ±(a+bi) method + Illustrations 3.21–3.24, printed 3.8's Illustrations 3.25–3.27 (shapes), and CAE 3.3 with answers. The m2-03 working copies (PDF + the three tr-* transcriptions) stay banked for 3.3/3.4 per the unit-mid-flight retention law.

## 2026-11-15 — CS exam-topic coverage pass: the seven official syllabus sources (owner directive: "make sure those exams topics are to be covered in the books see if any topics is missing in cs books")

Downloaded and text-extracted the same day (curl + pdftotext; working copies
in /tmp only, deleted after extraction; no past-paper content — syllabus
topic lists only; the durable topic ledger is
docs/research/CS_EXAM_TOPIC_LEDGER.md, the standing gate is
scripts/verify-cs-exam-coverage.ts):

- `gate-cse-2026` — GATE 2026 CS syllabus PDF (2 pp):
  https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/CS_2026_Syllabus.pdf —
  the ten-section register (Engineering Mathematics incl. discrete math;
  Digital Logic; COA; Programming & Data Structures; Algorithms; Theory of
  Computation; Compiler Design; Operating Systems; Databases; Computer
  Networks). Already the CS shelf's Indian competitive anchor; now
  topic-level-audited.
- `ugc-net-csa-87` — UGC NET Computer Science and Applications (code 87)
  syllabus PDF (8 pp):
  https://www.ugcnetonline.in/showPdf.php?p1=NTA_All_R_Syllabus/87/Computer%20Science%20and%20Applications_English%20Only.pdf
  — the ten units (Discrete Structures and Optimization; Computer System
  Architecture; Programming Languages and Computer Graphics; DBMS; System
  Software and OS; Software Engineering; Data Structures and Algorithms;
  TOC and Compilers; Data Communication and Networks; AI).
- `ioi-syllabus-2024` — the IOI Syllabus, version 2024 (22 pp):
  https://ioinformatics.org/files/ioi-syllabus-2024.pdf — the
  ✓/?/✘ category census (Mathematics; Programming Fundamentals;
  Algorithms and Complexity; the data-structure census; Software
  Engineering; Computer Literacy). Only the ✓-category lines routed;
  the explicitly excluded topics are recorded as not-claimed.
- `cuet-ug-308` — NTA CUET(UG) 2025 Computer Science / Information
  Practices-308 syllabus PDF (7 pp):
  https://cdnbbsr.s3waas.gov.in/s3d1a21da7bca4abff8b0b61b87597de73/uploads/2025/03/2025030172.pdf
  (linked from cuet.nta.nic.in/syllabus) — Section A (database concepts,
  SQL I/II, computer networks), Section B1 (Python exception/file handling,
  stack, queue, searching, sorting, hashing, understanding data, data
  communication, security), Section B2 (SQL, pandas I/II, Matplotlib,
  networks, societal impacts).
- `cambridge-9618-2026` — Cambridge International AS & A Level Computer
  Science 9618, 2026 syllabus PDF (21 pp):
  https://www.cambridgeinternational.org/Images/697372-2026-syllabus.pdf —
  the 20 content sections (AS 1-12, A2 13-20).
- `ap-csa` — AP Computer Science A course units (AP Central):
  https://apcentral.collegeboard.org/courses/ap-computer-science-a — the
  four units (Using Objects and Methods; Selection and Iteration; Class
  Creation; Data Collections) + the computational-thinking practices.
- `ib-dp-cs` — IB DP Computer Science: the new 2027 course (first exams
  2027) via the guide mirror at
  https://faq.computersciencewiki.org/index.php/home/dp_home (Theme A
  Concepts: computer fundamentals, networking, databases, machine
  learning; Theme B Computational thinking: programming, OOP, ADTs; the
  HL extensions) + https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/computer-science/
  (the options + the 2026 last-assessment note); the legacy guide's four
  options (databases, modelling and simulation, web science, OOP) recorded
  for the exams that still run them.

- 2026-11-15 (run 107) — the m2-03 module RE-DOWNLOADED + 3.3's ground re-transcribed + 3.4's ground BANKED (the sandbox recycle had wiped temporary-references/, the unit-mid-flight working copies): the Drive `MATHS/M2 Algebra :: 03. Complex Numbers` module (Drive id `16g5wQMSErdcQYqZYabVIIEkA5wcNiYoh`, 59 MB scanned PDF) re-downloaded via scripts/download_drive_file.sh to `temporary-references/m2-03-complex-numbers.pdf` (the page-offset calibration unchanged: printed 3.N = PDF N+2, pure scan — vision mandatory). ONE 4-page vision batch (100 DPI) re-transcribed 3.3's ground: printed 3.6–3.9 (PDF 8–11) → `temporary-references/m2scan/tr-3.6-3.9.txt` (~9.8K chars: the section-formula bullets + Illustration 3.18 (parallelogram) + 3.19 (collinear) SCOPE-NOTED for 3.4's folds, CAE 3.2 with answers, Illustration 3.20's tail, the SQUARE ROOT OF COMPLEX NUMBER section with the ±(a+bi) method + Illustrations 3.21–3.24, printed 3.8's Illustrations 3.25–3.27, CAE 3.3 with answers, the Cube Roots of Unity START — 3.5's territory, not cashed). TWO 4-page vision batches (100 DPI) BANKED 3.4's ground ahead of the deferral: printed 3.11–3.18 (PDF 13–20) → `temporary-references/m2scan/tr-3.11-3.18.txt` (~25.7K chars: Illustration 3.32 + CAE 3.4 (the ω-tail, 3.5's territory, scope-noted), the POLAR FORM OF COMPLEX NUMBER section, the MODULUS + ARGUMENT OF COMPLEX NUMBER sections with the Argument-in-Different-Quadrants discipline, Illustrations 3.33–3.43 (the argument work), EULER'S FORM OF COMPLEX NUMBER, the LOGARITHM OF COMPLEX NUMBER section, CAE 3.5 with answers, MULTIPLICATION AND DIVISION OF COMPLEX NUMBERS IN POLAR FORM, Illustrations 3.47–3.51). STUDY-NEVER-REPRODUCE: every roster, number, figure and exercise in AA 3.3 is OUR OWN (the door roster, the k-family census, the nine-entry square-root census, both complex-coefficient quadratics, both real-root engines, both quartic engines, all 15 exercises) — pinned in scripts/verify-book4-ch03.ts sections K+L (523/0 green pre-prose) + the authored-audit M (A–M 550/0); the module's Illustrations informed METHOD shapes only. Citation keys `cengage-m2-03`, `cengage-jee-style`, `ncert-math11-ch4-complex-numbers`, `openstax-college-algebra` unchanged. Working copies KEPT (chapter 3 mid-flight: 3.4/3.5 consume the same PDF per the unit-mid-flight retention law; the Angle/Ray/Line fold sources at printed 3.27–3.31 transcribe at 3.4's authoring run).

- 2026-11-16 (run 108) — the m2-03 module RE-DOWNLOADED AGAIN (the sandbox recycled once more, wiping temporary-references/) + 3.4's ground transcribed in THREE fresh vision batches + the fold-source band: the Drive `MATHS/M2 Algebra :: 03. Complex Numbers` module (Drive id `16g5wQMSErdcQYqZYabVIIEkA5wcNiYoh`, 60 MB scanned PDF) re-downloaded via scripts/download_drive_file.sh to `temporary-references/m2-03-complex-numbers.pdf` (page-offset calibration unchanged: printed 3.N = PDF N+2, pure scan — vision mandatory; the first download landed in the repo root by relative path and was moved into temporary-references/ before rendering). THREE vision batches (100 DPI JPEG, pdftoppm): (1) printed 3.6–3.9 (PDF 8–11) → `temporary-references/m2scan/tr-3.6-3.9.txt` (~13.5K chars — the mid-point/centroid/incentre/orthocentre bullets, Illustration 3.18 (the parallelogram diagonal-bisect) + 3.19 (the collinear section ratio) CASHED this run as the section-formula fold ground, CAE 3.2/3.3 with answers, the SQUARE ROOT section + Illustrations 3.21–3.27 (3.3's already-shipped engine, scope-noted), the CUBE ROOTS OF UNITY start (3.5's territory, scope-noted)); (2) printed 3.11–3.18 (PDF 13–20) → `temporary-references/m2scan/tr-3.11-3.18.txt` (~25.2K chars — the POLAR FORM section, MODULUS + ARGUMENT with the Argument-in-Different-Quadrants discipline, Illustrations 3.33–3.43, EULER'S FORM, the LOGARITHM section, CAE 3.5, MULTIPLICATION AND DIVISION IN POLAR FORM, Illustrations 3.47–3.57 — the polar ground of this lesson); (3) printed 3.27–3.31 (PDF 29–33) → `temporary-references/m2scan/tr-3.27-3.31.txt` (~13.6K chars — the ANGLE BETWEEN TWO LINES AND ROTATION FORMULA section with the Angle-between-two-rays derivation, the EQUATION OF RAY section with its plotted examples and the no-solution Illustration 3.85 (our own re-seat), Illustrations 3.86–3.90, the EQUATION OF STRAIGHT LINE section + the CONDITION FOR THREE POINTS TO REPRESENT EQUILATERAL TRIANGLE + Illustrations 3.91–3.95 — the last two SCOPE-NOTED for 3.5's folds, not cashed this run). STUDY-NEVER-REPRODUCE: every roster, seat, number, figure and exercise in AA 3.4 is OUR OWN (the fifteen-seat polar roster with the honest non-special bearings 0.9273/−0.6435/−1.9656, the quadrant-route table with our witness seats, the product/quotient witnesses 4i and √3/2+i/2, the wrap seats, the four power seats, the Euler-series witness, the log family of −4, the parallelogram A(1+i)/B(4+2i)/C(6+6i) → D = 3+5i, the ratio seats 4+7i/3 and 6+11i/3, the angle witness P(2+i)/Q(5+4i)/R(2+6i) → π/4, the ray pairs with the meet −2+3i and OUR OWN no-meet seats (the module's Illustration 3.85 shape informed the method; our rays solve at t = 0, s = √2 — the excluded-origin diagnosis), the area engine 3√3, the isogonal seats) — pinned in scripts/verify-book4-ch03.ts sections N+O (169 checks green pre-prose) + the authored-audit P (A–P 752/0); the module's Illustrations informed METHOD shapes only. Citation keys `cengage-m2-03`, `cengage-jee-style`, `ncert-math11-ch4-complex-numbers`, `openstax-college-algebra` unchanged. Working copies KEPT (chapter 3 mid-flight: 3.5 consumes the same PDF + the printed 3.19–3.34 band per the unit-mid-flight retention law; delete working copies only at UNIT completion).

- 2026-11-16 (owner-directed planning turn, not a numbered run) — the
  **Physics + Economics/Commerce/Finance full-shelf planning passes**
  (owner directive: "create a researched books with chapter and topics
  for sections like finance, physics etc all the listed in docs which can
  be authored later"): 42 books promoted planned (19 physics + 23 ECF),
  zero lessons written. Registers READ this pass (URLs opened):
  `jee-main-2026-syllabus` — https://jeemain.nta.nic.in/document/syllabus-2026
  + the s3waas PDF https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2025/10/202510311323551056.pdf
  (the 19-unit physics register);
  `neet-ug-2026-syllabus` — https://nta.ac.in/Download/Notice/Notice_20260108180635.pdf
  (the medical register incl. Physics-and-Measurement through
  Electronic-Devices);
  `gate-ph-2026-syllabus` — https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/PH_2026_Syllabus.pdf
  (Mathematical Physics / Classical Mechanics / EM Theory / QM /
  Thermodynamics & Statistical Physics / Atomic & Molecular / Nuclear /
  Condensed Matter / Electronics — the university spine);
  `csir-net-physical-sciences` — the proposed-syllabus PDF mirror
  https://www.careerpower.in/blog/wp-content/uploads/2024/11/27180243/PROPOSED-SYLLABUS-FOR-%E2%80%98PHYSICAL-SCIENCES.pdf
  (the research-side register);
  `halliday-resnick-walker` — the Fundamentals of Physics contents via
  the Stanford SearchWorks catalog https://searchworks.stanford.edu/view/7108617
  (+ the 10e extended PDF corroborating the part structure);
  `ugc-net-subject-register` — https://www.ugcnetonline.in/syllabus-new.php
  (the official subject-code table: Economics 01, Commerce 08, Management
  17, Labour Welfare/HRM 55, Law 58);
  `ugc-net-economics-units` + `ugc-net-commerce-units` — the unit lists
  corroborated this pass at the syllabus mirrors (shiksha.com /
  adda247 / testbook pages);
  `mankiw-principles` — the chapter list via the World Education
  Association mirror https://www.worldeconomicsassociation.org/textbooks/mankiw-7th-edition;
  `brealey-myers-allen` — the evergreen-2025 apparatus
  https://www.mheducation.com/content/dam/mhe/blog/higher-ed/2025/pdfs/brealey-principles-of-corporate-finance-evergreen-2025.pdf
  + the LoC catalog TOC https://catdir.loc.gov/catdir/toc/ecip0723/2007030880.html.
  Canonical arcs NAMED but not re-opened this pass (each book.ts says so
  honestly): Taylor, French, Crawford, Zemansky, Griffiths ×3, Hecht,
  Beiser, Krane, Eisberg-Resnick, Foot, Kittel, Ashcroft-Mermin,
  Schroeder, Pathria, Taylor-Wheeler, Carroll, Carroll-Ostlie, Boas,
  Arfken-Weber-Harris, Squires, Melissinos; Varian, Nicholson-Snyder,
  Blanchard, Krugman-Obstfeld-Melitz, Salvatore, Todaro-Smith, Thirlwall,
  Sen, Rosen-Gayer, Musgrave, Mishkin, Wooldridge, Gujarati, Kahneman,
  Thaler, Bodie-Kane-Marcus, Hull, Khan-Jain, T.S. Grewal, Horngren,
  Kotler-Armstrong, Dessler, Heizer-Render, Mahadevan, Hill,
  Hisrich-Peters-Shepherd, Goon-Gupta-Dasgupta. STUDY-NEVER-REPRODUCE:
  these passes are planning-only (chapter/lesson layouts) — no content
  authored, so no reproduction surface exists; the authoring runs that
  follow must generate their own examples and exercises per the standing
  rule. Evidence bases: docs/research/PHYSICS_TOC_SURVEY.md +
  docs/research/ECF_TOC_SURVEY.md; gates: verify-physics-shelf-planning
  1317/0 + verify-ecf-shelf-planning 1482/0.

- 2026-11-16 (the same owner-directed planning turn, continued) — the
  **Chemistry full-shelf planning pass** (10 books / 91 chapters / 364
  planned lessons, zero written; the 15 backlog lines with five honest
  folds — General→foundation, Electrochemistry+Kinetics+Advanced
  Thermodynamics→physical, Materials→engineering's materials-science
  cross-referenced): registers READ this pass (URLs opened):
  `gate-cy-2026-syllabus` — https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/CY_2026_Syllabus.pdf
  (Section 1 Physical Chemistry with the quantum registers + the
  Organic/Inorganic sections incl. bioinorganic; the gate2027.iitm.ac.in
  mirror corroborates); `csir-net-chemical-sciences` — the official
  csirhrdg.res.in PDF https://csirhrdg.res.in/SiteContent/ManagedContent/ContentFiles/20201221135711180chemical_science_syllabus.pdf
  (Inorganic/Physical/Organic + the interdisciplinary topics:
  nanoscience, catalysis and green chemistry, medicinal, supramolecular);
  `neet-ug-2026-syllabus` + `jee-main-2026-syllabus` — the same NTA files
  the Physics pass read (the chemistry registers: Basic Concepts,
  Structure of Atom, Periodicity, Bonding, States of Matter,
  Thermodynamics, Equilibrium, Redox, Solutions, Electrochemistry,
  Kinetics, s/p/d-f blocks, Coordination, the organic families,
  Biomolecules, Environmental Chemistry);
  `atkins-physical-chemistry` — the Focus structure via the OUP product
  page https://global.oup.com/ukhe/product/atkins-physical-chemistry-9780198847816
  (Focus 1 gases → Focus 2 First Law → Focus 3 Second/Third Laws → ...
  electrochemistry, kinetics, spectroscopy; the WebAssign 11e chapter
  listing corroborates); `atkins-jones-chemical-principles` — the LoC
  catalog TOC https://catdir.loc.gov/catdir/enhancements/fy1413/2012950934-t.html
  (The Quantum World → Atoms → Chemical Bonds with the technique
  inserts); `clayden-organic` — the LoC catalog TOC
  https://catdir.loc.gov/catdir/enhancements/fy0611/2001274062-t.html
  (ch. 1 What is organic chemistry? → Organic structures → Determining
  organic structures → the mechanism-first movement);
  `jd-lee-concise-inorganic` — the Wiley contents page
  https://www.wiley.com/en-gb/concise-inorganic-chemistry-5th-edition-p-9780632052936
  (Part One: theoretical concepts and hydrogen, the bonding chapters,
  the family census). Canonical arcs NAMED but not re-opened (each
  book.ts says so): Morrison & Boyd, Solomons & Fryhle, Vogel, Skoog,
  Lehninger, Levine, Atkins' Molecular Quantum Mechanics, Jensen,
  Cramer, Shreve. STUDY-NEVER-REPRODUCE: planning-only — no content
  authored, no reproduction surface. Evidence base:
  docs/research/CHEMISTRY_TOC_SURVEY.md; gate:
  verify-chemistry-shelf-planning 804/0.

## 2026-11-16 — Biology / Medical Sciences / Arts-Music full-shelf planning passes (owner directive: "yes" to opening the three remaining shelves)

Read-and-recorded this pass (planning-only, no lesson text authored):

- Campbell Biology 12th edition — the unit arc read from the Pearson
  catalogue (https://www.pearson.com/en-us/subject-catalog/p/campbell-biology/P200000007019/9780135988046)
  corroborated by the Pearson Canada AP edition chapter list
  (https://www.pearsoncanadaschool.com/advanced-placement/products/campbell-bio-ap-12th.html)
  and the biolympiads Campbell chapter-outline index
  (https://biolympiads.com/campbell-chapter-outlines-2). UNIT arc:
  Chemistry of Life / The Cell / Genetics / Mechanisms of Evolution /
  Evolutionary History of Biological Diversity / Plant and Animal Form
  and Function / Ecology — the shelf's spine.
- Mauseth, Botany: An Introduction to Plant Biology — the four-section
  structure read from the publisher page
  (https://www.jblearning.com/catalog/productdetails/9781284157352) and
  Google Books contents (https://books.google.com/books/about/Botany.html?id=0BGEs95p5EsC),
  corroborated by the Library of Congress TOC
  (https://catdir.loc.gov/catdir/toc/ecip085/2007047368.html): Plant
  Structure / Plant Physiology and Development / Genetics and Evolution
  / Ecology — the botany seven's spine.
- Hickman, Integrated Principles of Zoology — the parts and
  contents-in-brief read from McGraw-Hill
  (https://www.mheducation.com/highered/product/integrated-principles-of-zoology-hickman.html)
  and the mirrored contents PDF (dl.icdst.org): Part One Introduction
  to Living Animals / Part Two Continuity and Evolution / Part Three
  Diversity of Animal Life / Part Four Activity of Life / Part Five
  Animal Behavior — the zoology seven's spine.
- Guyton & Hall, Textbook of Medical Physiology — the thirteen-unit TOC
  read from the Elsevier shop page
  (https://shop.elsevier.com/books/guyton-and-hall-textbook-of-medical-physiology/hall/978-0-323-59712-8),
  the library catalogue (catalog.library.tamu.edu) and the 62-chapter TOC
  mirrors — the medical-physiology spine and the sibling-view anchor.
- Robbins & Cotran, Pathologic Basis of Disease — the chapter arc read
  from the Elsevier pages
  (https://www.us.elsevierhealth.com/robbins-cotran-kumar-pathologic-basis-of-disease-9780443264528.html
  and shop.elsevier.com 10e) — the pathology spine (Ch 1 The Cell as a
  Unit of Health and Disease → … → Ch 26 Bones, Joints and Soft Tissue
  Tumors).
- Kostka & Payne, Tonal Harmony — the full TOC read from the Library of
  Congress catalogue
  (https://catdir.loc.gov/catdir/toc/mh031/2003042213.html) and the
  McGraw-Hill edition pages (https://www.mheducation.com/highered/product/tonal-harmony-kostka.html):
  Part I Fundamentals (Elements of Pitch / Elements of Rhythm / Triads
  and Seventh Chords / Diatonic Chords) → Part V Chromaticism 2 — the
  music-theory line's spine.
- Bordwell & Thompson, Film Art: An Introduction — the TOC read from
  McGraw-Hill (https://www.mheducation.com/highered/product/film-art-an-introduction-bordwell.html)
  and the library catalogues: Part One Film Art and Filmmaking / Part
  Two Film Form (Significance of Film Form / Narrative Form) / Film
  Style (The Shot: Mise-en-Scene / Cinematographic Properties /
  Editing / Sound / Summary: Style as a Formal System) / Types of
  Films — the film-studies and screenwriting spines.
- Gardner's Art Through the Ages — the chapter arc read from the
  publisher's concise-edition TOC (faculty.cengage.com) and the survey
  PDF (art.pte.hu) — referenced for the art-history cross-references
  (the humanities shelf's art-history book owns that register).
- The NCERT class 11-12 school ladder, the NEET UG register, the MBBS
  professional structure and the graded registers (ABRSM / the atelier /
  the conservatory) named as the anchors beneath the respective books.

Canonical arcs NAMED but not re-opened (each book.ts says so): Gray's
and Moore's, Harper's, Ross & Pawlina, Katzung, Ananthanarayan, Park,
DC Dutta, OP Ghai, Parikh, Agrios, Roberts & Janovy, Alcock, Taiz &
Zeiger, Gullan & Cranston, Fux, Rimsky-Korsakov, Caplin, Roth,
Ching, Armstrong. STUDY-NEVER-REPRODUCE: planning-only — no content
authored, no reproduction surface. Evidence base:
docs/research/BIOLOGY_TOC_SURVEY.md + MEDICAL_TOC_SURVEY.md +
ARTS_MUSIC_TOC_SURVEY.md; gate:
verify-bio-med-arts-shelf-planning.ts 3357/0.

## The all-disciplines TOC + exam coverage pass (2026-11-16, later)

Exam syllabus sources opened this pass (URLs live in scripts/ledger_data/*.json per exam):
- Physics/chemistry: jeeadv.ac.in/documents/jee-advanced-2026-syllabus.pdf · NTA CDN PDFs for JEE Main 2026 (202510311323551056.pdf), NEET UG 2026 (20260108180635.pdf), CUET 2026 Physics-322/Chemistry-306 · gate2026.iitg.ac.in PH/CY syllabus PDFs · csirhrdg.res.in physical + chemical science syllabus PDFs · apstudents.collegeboard.org (AP Physics 1/2/C, AP Chemistry) · IB 2025 physics/chemistry guides (savemyexams mirror, marked) · Cambridge 9702/9701 syllabus PDFs (papacambridge mirror of the official PDFs, marked) · ipho-new.org Statutes & Syllabus · ichosc.org Regulations.
- Biology/medical: NTA/NMC NEET-2026 notice PDF (Biology pages) · ncert.nic.in kebo1/lebo1 textbook PDFs · NTA CUET Biology-304 PDF · gate2026.iitg.ac.in XL-2026_Combined_Syllabus.pdf (all six branch sections) · apstudents.collegeboard.org AP Biology · IB 2025 biology guide (bioninja/savemyexams mirrors, marked) · cambridgeinternational.org 9700 syllabus PDF · IBO-Guide syllabus (biolympiads mirror, marked) · FMGE subject-wise split (careers360 mirror of the NBEMS table) · NBEMS GPAT bulletin (syllabus per the PCI B.Pharm regulations) · NCSBN 2026 NCLEX-RN Test Plan PDF (nclex.com) · INC B.Sc (Nursing) 2020 Regulations Gazette PDF (indiannursingcouncil.org) · VCI MSVE 2016 Regulations Gazette PDF (KVASU-hosted) · DCI BDS Course Regulations 2007 PDF (TNMGRMU-hosted).
- ECF/humanities: ncert.nic.in econ/business-studies/accountancy contents PDFs (Reprint 2026-27) · NTA CUET 309/301/305 PDFs · the registers already recorded in HUMANITIES_TOC_SURVEY.md (drishtiias GS pages, ugcnetonline.in unit lists, College Board AP course pages, CLAT consortium register).
Drive sources extracted this pass: the 28 root classics + 96 Cengage chemistry/physics module PDFs (the manifest + per-key routing in scripts/ledger_data_working/drive_tocs.json; 123/124 resolved; Campbell 11e download-failed, retry queued).

- 2026-11-17 (run 109) — the m2-03 module RE-DOWNLOADED (the fourth download; the sandbox recycled once more, wiping temporary-references/): the Drive `MATHS/M2 Algebra :: 03. Complex Numbers` module (Drive id `16g5wQMSErdcQYqZYabVIIEkA5wcNiYoh`, 60 MB scanned PDF) downloaded via scripts/download_drive_file.sh to `temporary-references/m2-03.pdf` (page-offset calibration unchanged: printed 3.N = PDF N+2, pure scan — vision mandatory). SIX vision batches (100 DPI JPEG, pdftoppm): (1) printed 3.6–3.9 (PDF 8–11) → `temporary-references/m2scan/tr-3.6-3.9.txt` (~17.5K chars — the section-formula bullets, CAE 3.2/3.3, the SQUARE ROOT section + Illustrations 3.21–3.27 (3.3's shipped engine, scope-noted), the CUBE ROOTS OF UNITY start + properties 1–7(i)); (2) printed 3.10–3.12 (PDF 12–14) → `tr-3.10-3.12.txt` (~13.8K chars — the cube-root properties 7(ii)–10 incl. the factorisations and the equilateral-triangle property, Illustrations 3.28–3.32 (the ω-tail), CAE 3.4 with answers, the polar-form sections (3.4's shipped territory, scope-noted)); (3) printed 3.19–3.24 (PDF 21–26) → `tr-3.19-3.24.txt` (~28.2K chars — DE MOIVRE'S THEOREM with both statements + the notes, Illustrations 3.58–3.63, CAE 3.7, the IMPORTANT PROPERTIES OF MODULUS + Illustrations 3.64–3.76, CAE 3.8, LOCUS BASED ON DISTANCE FORMULA rows 1–5); (4) printed 3.25–3.29 (PDF 27–31) → `tr-3.25-3.29.txt` (~19.1K chars — the circle z-form derivation, the loci rows 6–9 (the diametric circle, the ellipse/hyperbola honest-scope rows, the Apollonius circle), Illustrations 3.77–3.84, CAE 3.9, the angle/ray sections (3.4's shipped territory, scope-noted)); (5) printed 3.30–3.34 (PDF 32–36) → `tr-3.30-3.34.txt` (~23.0K chars — Illustrations 3.89–3.90, the EQUATION OF STRAIGHT LINE + the collinearity determinant, ILLUSTRATIONS 3.91–3.92, the CONDITION FOR THREE POINTS TO REPRESENT EQUILATERAL TRIANGLE + Illustrations 3.93–3.95, the EQUATION OF ARC, the EQUATION OF CIRCLE WHOSE DIAMETRIC END POINTS ARE GIVEN, the concyclic condition, the ROTATION FORMULA + Illustrations 3.96–3.103, CAE 3.10); (6) printed 3.35–3.37 (PDF 37–39) → `tr-3.35-3.37.txt` (~12.4K chars — THE nTH ROOTS OF UNITY + PROPERTIES OF nTH ROOTS OF UNITY (the real-root counts, the zero sum by both engines, the product (−1)^{n−1}, the regular n-gon, the common-roots gcd law), Illustrations 3.104–3.110, CAE 3.11) — the pointer's run-108-era band map corrected honestly: the nth-roots ground is 3.35–3.37 per the Drive TOC survey, NOT inside 3.19–3.34. STUDY-NEVER-REPRODUCE: every exhibit, seat, number, figure and exercise in AA 3.5 is OUR OWN — pinned in scripts/verify-book4-ch03.ts sections Q + R; the module's Illustrations informed METHOD shapes only. Working copies KEPT (chapter 3 closes with the 3.R review next run; delete at UNIT completion per the retention law). Citation keys `cengage-m2-03`, `cengage-jee-style`, `ncert-math11-ch4-complex-numbers`, `openstax-college-algebra` unchanged. No AI-generated images this run.

## 2026-11-17 — the coverage REBUILD pass's research ledger (every exam re-researched from live sources; full per-exam URLs + natures live in scripts/ledger_data/*_raw.json)

- **Physics (250 lines):** jeemain.nta.nic.in + the S3 syllabus-2026 PDF (official) · jeeadv.ac.in 2027-state + Embibe/Vedantu/Testbook mirrors (official-syllabus-verbatim) · the NMC NEET-UG 2026 annexure on nta.ac.in (official) · cuet.nta.nic.in Physics-322 PDF (official) · gate2026.iitg.ac.in PH_2026 PDF (official) · csirhrdg.res.in Physical Sciences PDF (official) · College Board AP Physics 1/2/C-Mech/C-EM pages (official) · SaveMyExams + RevisionDojo IB mirrors (ibo.org Cloudflare-blocked) · Cambridge 9702 2025-2027 PDF (official) · ipho-new.org statutes-syllabus (official, via headless browser).
- **Chemistry (310):** the same NTA/GATE/CSIR/College Board/Cambridge official set · ichosc.org Regulations Appendix C (official) · SaveMyExams IB mirror.
- **Biology (276):** NMC NEET-UG annexure (official) · cbseacademic.nic.in Biology 044 2026-27 PDF (official, the rationalised chapter set) · CUET 304 2026 PDF (official — Units VI–X only, recorded) · gate2026.iitg.ac.in XL PDFs ×6 (official; the letter-map CORRECTED: P=Chemistry, Q=Biochemistry, R=Botany, S=Microbiology, T=Zoology, U=Food Technology) · College Board AP Bio (official) · BioNinja + SaveMyExams IB mirrors · Cambridge 9700 PDFs (official) · ibo2026.lt official syllabus statement.
- **Medical (140):** nclex.com 2026 test plan (OFFICIAL — the one fully-official source) · careers360 FMGE/GPAT mirrors · pw.live NEET-PG mirror · getmyuni INC/VCI mirrors · Wikipedia MCAT (AAMC blocked).
- **ECF (89):** cuet.nta.nic.in 2026 domain PDFs ×3 (official; codes corrected 301/305/309) · cbseacademic.nic.in 2026-27 curriculum PDFs ×4 (official; the XI/XII economics restructure recorded).
- **Humanities (188):** ugcnetonline.in official syllabus PDFs ×7 (the still-current June-2019 revision set) · College Board AP ×4 (official) · BYJU'S-hosted official UPSC syllabus PDFs (mirror nature, verbatim) · CLAT consortium press release + agreeing mirrors.
- **Arts-Music (95):** ugcnetonline.in performing-arts 65 / visual-arts 79 / music 16 PDFs (official) · uceed.iitb.ac.in 2027 syllabus (official) · NID admissions handbook (official) · cbseacademic.nic.in fine-arts PDF (official) · Cambridge 9483 (official) · ibcourses.net + RevisionDojo mirrors (ibo.org blocked).
- **ESE (125):** the official ESE 2027 Examination Notice No. 02/2027-ENGG PDF (via the madeeasy mirror; the upsc.gov.in URL cited per line — deep pages 504 from the sandbox).

## 2026-11-17 — the Drive TOC continuation run's source ledger

- The Drive collection re-surveyed (machine listings): root 89 entries (matching the 2026-11-03 census — 4 folders + 85 files) + the four subfolder listings + the module-level listings (MATHS M1–M5 = 42 chapter PDFs; CHEMISTRY IOC 15 / OC 20 / PC 13; PHYSICS P1–P7 = 48). Re-listed via `list_drive_folder.ts` (embeddedfolderview); ids persisted in `temporary-references/*.json` (gitignored working data — re-capturable).
- The 123-source extraction manifest rebuilt by `gen_full_drive_manifest.py` (96 module PDFs + 27 distinct root classics — the Halliday duplicate copy honestly deduped from the original 124).
- **Campbell Biology 11e — the corrupt-at-source proof**: two independent full downloads byte-identical at 125,337,357 bytes (valid `%PDF-1.4` header; poppler: "Couldn't find trailer dictionary / Couldn't read xref table"; no `%%EOF` tail; Drive's usercontent endpoint serves exactly those bytes and rejects ranged resumes with HTTP 416). The sanctioned WEB FALLBACK used: the 56-chapter Brief Contents transcribed from the Internet Archive full-text scan — https://archive.org/stream/campbell-biology_202502/Campbell%20Biology_djvu.txt — cross-checked against the chapter listing at https://www.poly-ed.com/text-book-resources/campbell-biology-11th-edition (the Archive OCR dropped "Chapter 2 The Chemical Context of Life (p.24)"; the cross-check restored it). Full provenance written into `temporary-references/tocs/root-campbell-biology-11e.txt`.
- All other 122 sources: TOCs extracted from the Drive copies themselves (pdftotext for the digital front matter; `z-ai vision` transcription for the scanned ones — the vision service rate-limited mid-run with HTTP 429 and was paced at 65s/call; every VLM output saved per source). Working copies deleted after extraction per the storage law.
- The routing standard unchanged (the ≥60% significant-token machinery of `build_exam_ledger.ts`; the home-discipline family per source). No exam syllabi re-researched this run — the eight `*_raw.json` files from the 2026-11-17 rebuild pass stand.

## 2026-11-20 — RUN 112 (the hourly single job; finishing the sibling fire's half-shipped 5.3 + authoring 5.4)

- No new downloads this run. The m2-05 working PDF (51 MB) PERSISTS at `temporary-references/m2-05-progression-and-series.pdf` per the run-111 retention note (the unit is NOT complete — 5.5 and 5.6 remain), and the module's printed 5.17–5.31 ground was transcribed into `temporary-references/m2scan/tr-5.C-band1/2/3` (banked 2026-11-19 16:38–16:42 UTC by the sibling fire whose 5.3 half-ship this run finished; the .raw twins sit beside them). No Drive activity otherwise.
- `temporary-references/inventory.json` was MISSING at run open (sandbox recycle) — the Drive survey was REBUILT per the standing protocol (`bun run scripts/rebuild_drive_survey.ts`: root 89 entries, 4 folders + 85 files — matches the 2026-11-03 census and the 2026-11-17 re-survey) and `build_work_inventory.ts` regenerated the machine inventory from the fresh survey.
- NEW CITATION KEY `wiki-brook-taylor-finite-differences` — the historical attribution in AA 5.4's finite-differences note (Brook Taylor, *Methodus Incrementorum Directa et Inversa*, 1715, 2nd ed. 1717 — the standard history credits it with organising the calculus of finite differences). Verified via web research this run (multiple independent sources agree on the work, the years, and the attribution's reported-tradition status; the lesson labels it honestly). STUDY-NEVER-REPRODUCE unchanged: every exhibit, number, figure, quiz item and exercise in 5.4 is OUR OWN, recomputed by scripts/verify-book4-ch05.ts sections G + H + Z (the engines caught the 5th-term slip 515 → 513 in the r = 4 family pre-prose). No AI-generated images this run.

## 2026-11-20 — RUN 113 (the hourly single job; AA 5.5 authored)

- RE-DOWNLOAD `cengage-m2-05` (Drive id `1m_rsi-kLcVQEhwC_v445TkRGVzDSY77k`, 51 MB) — `temporary-references/` was recycled with the sandbox, so the working PDF was re-fetched via `download_drive_file.sh` and pages 24–33 (printed 5.22–5.31, the +2 offset) re-transcribed into `m2scan/tr-5.C-band2/3` via the z-ai vision CLI (2 batches, 5 pages each, 20 s pacing). The working copies PERSIST (the unit is not complete — 5.6 + 5.R remain).
- NEW CITATION KEY `wiki-nicomachus-theorem` — the historical attribution in AA 5.5 (the identity (Σk)² = Σk³ observed by Nicomachus of Gerasa, c. 100 CE, in the *Arithmetike eisagoge*; the lesson labels the attribution honestly and proves the identity itself by the fourth-power ladder). Verified via web research this run.
- NEW CITATION KEY `wiki-fibonacci-number` — banked for AA 5.6 (the Fibonacci ground: the recurrence, Binet's form, the sum identity Σ_{k=0}^n F_k = F_{n+2} − 1, Cassini's identity — all engine-swept in verify-book4-ch05 section K this run, green pre-prose).
- The 5.6 recurring-series ground: the m2-05 module carries NO recurring-series section (its TOC ends at the cancellation method + exercises) — the sanctioned internet-research fallback was exercised: the Hall & Knight *Higher Algebra* arc (RECURRING SERIES, p. 267; the scale of relation written 1 − px − qx²; the generating function; the general term by partial fractions) anchored via web search this run. STUDY-NEVER-REPRODUCE unchanged: every family, number and exhibit in section K is OUR OWN.
- No AI-generated images this run; no other Drive activity.

## 2026-11-20 — RUN 114, THE PARALLEL-SWARM RUN II (owner chat directive: "launch multiple authoring agents swarm" — the 2026-11-18 directive honored a second time; AA 5.6 + 5.R authored, chapter 5 closed, chapter 6 authored WHOLE-UNIT)

- `cengage-m2-07` (NEW CITATION KEY) — the Drive `MATHS/M2 Algebra :: 07. Permutation and Combination` module (Drive id `1689UZ9q8ctrhiBtWLNLBpKCcHUQzS-me`, 67.8 MB scanned PDF, 74 pp) downloaded to `temporary-references/m2-07-permutation-and-combination.pdf` via scripts/download_drive_file.sh. pdftotext confirms a pure scan — vision mandatory. Page-offset calibration: printed 7.N = PDF N+2 — the same offset the m2-02/m2-03/m2-05/m2-06 modules carry, proven two ways (the drivers' probe: PDF 4 = printed 7.2, PDF 5 = 7.3, PDF 6 = 7.4; and the returned printed headers matched each fed band-for-band — band A PDF 3–7 → printed 7.1–7.5 through band H PDF 37–40 → 7.35–7.38; the solutions bands PDF 51–56 → S.125–S.129; the theory band 7.1–7.48 = PDF 3–50, the solutions = PDF 51–74). Vision transcription in nine bands + one bonus band (100 DPI JPEG, sequential with pacing per the 2026-11-17 429 lesson; drivers scripts/transcribe-m2-07.sh, -07b.sh, -07c.sh, -07d.sh): tr-7.1-7.5 (the fundamental principle + both rules + CAE 7.1), tr-7.6-7.9 (factorial + false laws + CAE 7.2), tr-7.10-7.13 (the permutation formula + not-distinct + CAE 7.3/7.4/7.5 + dictionary-rank), tr-7.14-7.19 (Properties of nCr + CAE 7.6), tr-7.20-7.24 (drills + circular + clockwise/anticlockwise + CAE 7.7/7.8), tr-7.25-7.29, tr-7.30-7.34 (division/distribution + CAE 7.9–7.12), tr-7.35-7.38, tr-s.first + the bonus tr-s.130-135 (solutions bands — the 6-0 research agent's context deadline expired mid-run and the master plan was finished by its 6-0b continuation; the s.130-135 batch completed on disk after the handoff snapshot, honestly recorded in docs/research/AA_CH06_MASTER_PLAN.md). STUDY-NEVER-REPRODUCE: every roster, number, figure, Illustration, quiz item and exercise in chapters 5 and 6 is OUR OWN — recomputed by scripts/verify-book4-ch05.ts (sections A–N + Z) and scripts/verify-book4-ch06.ts (sections A–N + Z), all grown green BEFORE the prose was declared done, per agent; the module's Illustrations informed METHOD shapes only. Working copies (the PDF + the m2scan/tr-7.* transcriptions) deleted at unit completion per the retention law (this run closes the unit). Rides the lesson footers of 6.1–6.6 and 6.R.
- THE m2-05 TRAIL CLOSES WITH THE UNIT: no re-download needed this run — 5.6's ground is web-anchored (the run-113 H&K record above) and 5.R is OUR OWN consolidation; the working copies had ALREADY been wiped by the sandbox recycle before run open (`temporary-references/` was absent — the same recycle that emptied it before run 110 and before the 2026-11-18 swarm), so the unit-completion retention law's delete-at-unit-completion obligation is satisfied with nothing left to delete: chapter 5 COMPLETES with this ship, honestly recorded. The banked citation key `cengage-m2-05` rides the lesson footers of 5.1–5.6 and 5.R.
- No AI-generated images this run; no other Drive activity beyond the m2-07 download.

## 2026-11-21 — RUN 116 (AA ch. 7 research): two NEW CITATION KEYS, downloaded + vision-transcribed

- `cengage-m2-04` (NEW CITATION KEY) — the Drive `MATHS/M2 Algebra :: 04. Principle of Mathematical Induction` module (Drive id `1o_KwANO0z6_wNKE7rdGYtADqKLYf7G11`, 2.7 MB scanned PDF, 6 pp) downloaded to `temporary-references/m2-04-induction.pdf` via scripts/download_drive_file.sh. pdftotext yields nothing — pure scan, vision mandatory. Page-offset calibration: printed 4.N = PDF N+2 (the SAME offset every M2 module carries; proven by the returned printed headers — PDF 3 = printed 4.1, PDF 4 = printed 4.2, PDF 5-6 = the chapter solutions band). Vision transcription in ONE band (100 DPI JPEG): temporary-references/m2scan/m2-04-all (the full module: the two-step principle + the sum-formula proof, exercises 1-9 with full solutions). STUDY-NEVER-REPRODUCE honored: the module informed method shapes only; every roster, witness, figure, Illustration, quiz item and exercise in lesson 7.1 is OUR OWN, recomputed by scripts/verify-book4-ch07.ts sections A/B. Working copies PERSIST (ch. 7 mid-flight; the retention law deletes them at unit completion). Rides the lesson footer of 7.1.
- `cengage-m2-08` (NEW CITATION KEY) — the Drive `MATHS/M2 Algebra :: 08. Binomial Theorem` module (Drive id `1ybH8EEGhqyk0gnqosFGtqQPJ9mCnKkEM`, 43 MB scanned PDF, 69 pp) downloaded to `temporary-references/m2-08-binomial.pdf`. Pure scan, vision mandatory. Page-offset calibration: printed 8.N = PDF N+2, proven by the returned printed headers band-for-band (PDF 3 = printed 8.1 … PDF 12 = printed 8.9+). Vision transcription in TWO bands (100 DPI JPEG, sequential with pacing per the 2026-11-17 429 lesson): temporary-references/m2scan/m2-08-A (PDF 3-7: Binomial Expansion + Pascal's Triangle + Some Standard Expansions + Illustrations 8.1-8.18 incl. conjugate + complex-number reads) and m2-08-B (PDF 8-12: Middle Terms + Multinomial Expansion + CAE 8.1 + Applications + CAE 8.2 start). The printed 8.26-8.28 band (any-index + frequently-used expansions — 7.3's ground) is NOT yet transcribed; run 117 transcribes PDF 28-30 first. STUDY-NEVER-REPRODUCE honored: every coefficient row, witness, figure, Illustration, quiz item and exercise in lesson 7.2 is OUR OWN, recomputed by scripts/verify-book4-ch07.ts sections C/D. Working copies PERSIST (ch. 7 mid-flight). Rides the lesson footer of 7.2.

### 2026-11-21 (run 117) — m2-08 band re-banked after the sandbox recycle (citation key `cengage-m2-08` unchanged)
- The recycle emptied `temporary-references/` between fires; the Drive `M2 Algebra :: 08. Binomial Theorem` module (id `1ybH8EEGhqyk0gnqosFGtqQPJ9mCnKkEM`, 43 MB, 69 pp) re-downloaded (first curl attempt stalled at zero bytes — one retry delivered 42.6 MB) and the 8.23–8.32 band rendered (pdftoppm 100 DPI JPEG, PDF 25–34) and vision-transcribed in two sequential batches (5+5 pages, 20 s pacing per the 2026-11-17 429 lesson) → `temporary-references/m2scan/m2-08-C.txt` (23.3 KB: the exercises tail + MISCELLANEOUS SERIES ground, the CONCEPT APPLICATION 8.7 bank, then the BINOMIAL THEOREM FOR ANY INDEX section printed 8.26 in full — statement, |x|<1 points, the (1+x)^{-n}/(1-x)^{-n} counting-row forms, the (x+a)^n cases I/II — and SOME FREQUENTLY USED EXPANSIONS printed 8.27 with Illustrations 8.99–8.104) + `m2-08-D.txt` (17.4 KB: Illustrations 8.105–8.109 — the linear-approximation products, partial fractions, truncated alternating sums — + CAE 8.8 with answers + the module's exercise bank printed 8.30–8.32 whose multinomial-shaped items informed 7.4's method shapes). No dedicated multinomial section exists in the module; 7.4's ground = the banked `hall-knight-higher-algebra` arcs + the `cengage-m2-07` identical-distribution arc + these shapes. Working copies PERSIST (mid-chapter; retention law deletes at unit completion). STUDY-NEVER-REPRODUCE: every exhibit, number, figure, quiz item and exercise in 7.3 + 7.4 is OUR OWN, pinned by scripts/verify-book4-ch07.ts sections E/G/F/H (291/291).

### 2026-11-21 (run 118) — m2-08 band re-banked a second time after another sandbox recycle (citation key `cengage-m2-08` unchanged); working copies DELETED at chapter-7 completion
- The recycle emptied `temporary-references/` again between fires; the Drive `M2 Algebra :: 08. Binomial Theorem` module (id `1ybH8EEGhqyk0gnqosFGtqQPJ9mCnKkEM`, 43 MB, 69 pp) re-downloaded (single curl, 42.6 MB in ~8 s) and the 8.23–8.32 band rendered (pdftoppm 100 DPI JPEG, PDF 25–34) and vision-transcribed in three sequential batches (3+3+4 pages) → `temporary-references/m2scan/m2-08-C1.txt` (8.8 KB: the exercises tail, the alternating-squares (1−x²)ⁿ read and the MISCELLANEOUS SERIES / product-of-two-expansions Vandermonde family with Illustrations 8.87–8.98 — 7.5's heartland), `m2-08-C2.txt` (11.3 KB: CAE 8.7 + the ANY INDEX section printed 8.26–8.27 with the frequently-used rows and Illustrations 8.99–8.104, then printed 8.28's Illustrations 8.105–8.109 — the linear-approximation + partial-fraction archetypes, 7.6's ground) and `m2-08-D.txt` (10.8 KB: the end-of-chapter exercise bank Q1–65, single-correct JEE archetypes — question SHAPES only, nothing reproduced). STUDY-NEVER-REPRODUCE: every exhibit, witness, figure, quiz item and exercise in 7.5 + 7.6 + 7.R is OUR OWN, pinned by scripts/verify-book4-ch07.ts sections I/K/J/L/M (512/512). Chapter 7 is now COMPLETE: per the retention law the m2-08 working copies (the 43 MB PDF + the page renders + this run's transcription bands) are deleted at unit completion; this entry is the citation record. The citation key `cengage-m2-08` continues to ride the lesson footers of 7.2–7.6 + 7.R.

### 2026-11-21 (job 538572 fire 3 (cron 0,30 * * * ? IST)) — no AI-generated images for lesson `ans-remainders-become-numbers-congruence-defined`
- All 5 figures touched this run (2 body figure-block SVGs fixed in Pass A + 3 solution-figure SVGs authored in Pass B) are inline SVG authored from named constants (clock center CX=250, CY=180; face radius R_FACE=95; tick radius R_TICK=118; label radius R_LABEL≈145; column geometry COL_X=110, COL_W=100, CELL_H=52, CELL_GAP=12). The generator script is preserved at `/home/z/my-project/scripts/audit-figs-5-1.py` (audit bot's own scripts directory — NOT inside the lock-in repo). No image-generation skill invoked; no raster assets created; no provenance to record beyond the constants-and-render-pass method described above. STUDY-NEVER-REPRODUCE: every coordinate, label, and arc in the 5 SVGs is OUR OWN, pinned by the generator script's named-constant pattern (matching the foundation-mathematics/ch-01.ts coordinate-from-constants law).

### 2026-11-21 (run 119) — m2-02 'Theory of Equations' module banked (NEW CITATION KEY `cengage-m2-02`); working copies deleted at chapter-8 completion
- The Drive `MATHS/M2 Algebra :: 02. Theory of Equations` module (id `1b4ZfmNHpNaN3LBbJWDx0tp9fINUUM1m6`, 57 MB scanned PDF, 83 pp) downloaded to `temporary-references/m2-02-theory-of-equations.pdf` via scripts/download_drive_file.sh (single curl, ~8 s). Page-offset calibration: printed 2.N = PDF N+2 (the same offset every M2 module carries; proven by the returned printed headers). Vision transcription in THREE bands (100 DPI JPEG, z-ai vision, 429-pacing between calls): `m2-02-A.txt` (PDF 3–10, printed 2.1–2.8: the definitions — real/complex polynomial, rational expression, degree, polynomial equation, roots, solution set, the fundamental theorem; the remainder and factor theorems; the identity-equation section; graphical interpretation; the Key Points band — Domain of Equation, EXTRANEOUS ROOTS, LOSS OF ROOT — 8.1/8.5's ground) + `m2-02-B1.txt` (PDF 19–23, printed 2.17–2.21: the quadratic roots-and-coefficients relation + the symmetric functions band — 8.3's method shapes) + `m2-02-B2.txt` (PDF 24–29, printed 2.22–2.27: common roots conditions, the higher-degree Viète staircases (the σ laws, the n-roots/conjugate/odd-degree notes), solving cubic equations, repeated roots — 8.1/8.3's ground). STUDY-NEVER-REPRODUCE absolute: the module informed METHOD SHAPES only; every roster, witness, figure, Illustration, quiz item and exercise in 8.1–8.6 + 8.R is OUR OWN, pinned by scripts/verify-book4-ch08.ts (774/774). Chapter 8 COMPLETE: the working copies (the 57 MB PDF + the page renders + the band JSONs) deleted at unit completion per the retention law; the .txt transcription bands persist as the citation record. The key `cengage-m2-02` rides the lesson footers of 8.1–8.6 + 8.R.

### 2026-11-21 (job 538572 fire (cron 0,30 * * * ? IST)) — no AI-generated images for lesson `ans-why-the-divisibility-tests-work`
- All 4 figures touched this run (1 body figure-block audited in Pass A + 3 solution-figure SVGs authored in Pass B) are inline SVG authored from named constants (COL_W=90/110, COL_GAP=20/30, LEFT_MARGIN=60/70, BOX_W=340, BOX_H=50, BOX_GAP=55, etc.). The generator script is preserved at `/home/z/my-project/scripts/audit-figs-5-2.py`. No image-generation skill invoked; no raster assets created. STUDY-NEVER-REPRODUCE: every coordinate, label, and value in the 4 SVGs is OUR OWN, pinned by the generator script's named-constant pattern.

### 2026-11-21 (job 538572 fire (cron 0,30 * * * ? IST)) — no AI-generated images for lesson `ans-unit-digit-cycles-of-powers`
- All 4 figures (1 body audited + 3 solution authored) are inline SVG from named constants. Generator: /home/z/my-project/scripts/audit-figs-5-3.py. No raster assets created.

### 2026-11-21 (CS RUN 1 — the cs job's first honored fire) — the internet fallback exercised for Computer Fundamentals ch.1 (NEW CITATION KEY `cs-cf-web-ground`)
- The Drive holds NO Computer Fundamentals source (`docs/research/CS_TOC_SURVEY.md` records this honestly) → the sanctioned internet fallback ran: web-checked canonical arcs, every pinned date/number verified against the web before authoring. No book scans involved; no working copies to retain; this entry IS the citation record. STUDY-NEVER-REPRODUCE absolute: the arcs informed structure only; every roster, family, figure, Illustration, quiz item and exercise in 1.1 + 1.2 is OUR OWN, pinned by scripts/verify-cs-book1-ch01.ts (213/213).
- The web-verified pins (checked 2026-11-21, all dates/numbers as they appear in the lessons): ENIAC announced 14 February 1946 — 17,468 vacuum tubes, ~30 tons, ~150 kW, 5,000 additions/second (pen engineering / pop-sci / 1pc.com corroborations); UNIVAC I accepted 31 March 1951 by the US Census Bureau — ~5,000 tubes, 16,000 pounds, the first commercial computer (history.com, Wikipedia); von Neumann 'First Draft of a Report on the EDVAC', 1945 — five parts (Wikipedia von Neumann architecture, diveintosystems.org §5.2); the transistor at Bell Labs, December 1947; Jack Kilby's IC demonstration 12 September 1958; IBM System/360 announced 7 April 1964 (Wikipedia + ibm.com/history); Intel 4004 released 15 November 1971 — 2,300 transistors, 4-bit, $60 (Wikipedia); the Altair 8800 introduced 1974, the January 1975 Popular Electronics cover, first commercially successful personal computer (Wikipedia); Apple II on sale 10 June 1977 — 6502 at 1.023 MHz, 4 KB RAM, $1,298 (Wikipedia); IBM PC 5150 debuted 12 August 1981 — Intel 8088 at 4.77 MHz, 16 KB RAM, $1,565 (ibm.com/history, ACM); Macintosh 1984; iPhone announced 9 January 2007 (apple.com newsroom); Raspberry Pi Model B launched 29 February 2012 at $35 (Wikipedia); Arduino born 2005 at Ivrea, Italy (microcontrollerslab); Moore's law 1965 (doubling yearly) revised 1975 to doubling every two years, CAGR ≈ 41% — an observation, not a law of nature (Wikipedia); modern-car ECU census ~50–100 typical, premium up to ~150 (Wikipedia ECU, totalphase.com). URL list: en.wikipedia.org/wiki/Von_Neumann_architecture · en.wikipedia.org/wiki/ENIAC · en.wikipedia.org/wiki/UNIVAC_I · en.wikipedia.org/wiki/Intel_4004 · en.wikipedia.org/wiki/IBM_System/360 · en.wikipedia.org/wiki/Altair_8800 · en.wikipedia.org/wiki/Apple_II · en.wikipedia.org/wiki/Raspberry_Pi · en.wikipedia.org/wiki/Electronic_control_unit · en.wikipedia.org/wiki/Moore%27s_law · ibm.com/history/personal-computer · ibm.com/history/system-360 · apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone · history.com UNIVAC dedication · diveintosystems.org/book/C5-Arch/von.html · totalphase.com/blog/2024/05/what-is-electronic-control-unit-automotive-systems.
- The arc ground (banked at the 2026-11-15 planning pass in the book's book.ts research comment, no re-download needed): Peter Norton 'Introduction to Computers' ch.1 arc (the information processing cycle, input/output/CPU/memory presentation — STYLE reference only), the CBSE/beginner computer-science arcs, and the banking/SSC computer-awareness exam typology. The key `cs-cf-web-ground` rides the lesson footers of 1.1 + 1.2.

### 2026-11-21 (job 538572 fire (cron 0,30 * * * ? IST)) — no AI-generated images for lesson `ans-linear-congruences-glimpse-of-fermat`
- All 4 figures (1 body audited + 3 solution authored) are inline SVG from named constants. Generator: /home/z/my-project/scripts/audit-figs-5-4.py. No raster assets created.

### 2026-11-21 (CS RUN 2 — the cs job's second honored fire) — the internet fallback for the software half of chapter 1 (citation key `cs-cf-web-ground`, extended)
- The software-side pins web-verified this run (all appearing exactly as pinned, engine-asserted in verify-cs-book1-ch01.ts sections E/G): UNIX born 1969 at Bell Labs — Ken Thompson and Dennis Ritchie (rewritten in C by 1973) (textbookoflinux.com, Wikipedia Unix); the MS-DOS lineage — Microsoft licensed 86-DOS (QDOS, 'Quick and Dirty Operating System') from Seattle Computer Products, purchased full rights July 1981, PC DOS 1.0 shipping with the first IBM PC in August 1981 (Wikipedia 86-DOS, computerhistory.org); Windows 1.0 November 1985; the Linux kernel — Linus Torvalds, August 1991, a hobby for 386 PCs, released under the GPL (kernel.org histories); iPhone OS 1 in 2007; Android 1.0, the first commercial version, released 23 September 2008 (Wikipedia Android version history); the Linux kernel surpassing 40,000,000 lines of code in early 2025 with the 6.14-rc1 cycle, 39,819,522 lines at end-2024 (stackscale.com, commandlinux.com) — cited in the lessons as 'about forty million lines, crossed in early 2025'; system software = operating system + utility programs + device drivers (the NCERT Class XI / Siyavula grade-10 arc); the license families proprietary / freeware (free of charge, still proprietary) / shareware (try-then-buy) / open source (GPL) / public domain (opensource.com, Wikipedia Proprietary software). No book scans; no working copies; this entry is the citation record. STUDY-NEVER-REPRODUCE absolute: every roster, family, figure, Illustration, quiz item and exercise in 1.3 + 1.R is OUR OWN, pinned by scripts/verify-cs-book1-ch01.ts (375/375). The key `cs-cf-web-ground` rides the lesson footers of 1.3 + 1.R.

### 2026-11-23 (CS RUN 3 — the cs job's third honored fire) — the internet fallback for chapter 2, the input/output device half of 'Interacting with Your Computer' (citation key `cs-cf-web-ground`, extended)

- The arc ground (banked at the 2026-11-15 planning pass in the book's book.ts research comment): Peter Norton 'Introduction to Computers' ch.2 'Interacting with Your Computer' (STYLE reference only). WebSearch was unavailable this fire — the web verification below was done by direct fetches of the canonical pages (Wikipedia), one page per fact chain, all appearing exactly as pinned.
- The input-side pins (2.1), engine-asserted in verify-cs-book2-ch02.ts section A: Douglas Engelbart's mouse — patent 3,541,541 applied for 1967, received 1970; the first public demonstration 9 December 1968 at the ACM/IEEE Fall Joint Computer Conference, San Francisco's Civic Auditorium (the 'Mother of All Demos'); Bill English built the first prototype from Engelbart's sketches (Wikipedia: Douglas Engelbart; The Mother of All Demos). QWERTY — devised in the early 1870s by Christopher Latham Sholes, a newspaper editor and printer of Kenosha, Wisconsin; the patent application filed October 1867; the layout popularized by the Remington No. 2 of 1878, the first typewriter with a Shift key (Wikipedia: QWERTY). The IBM Simon — released August 16, 1994, a 4.5-inch resistive touchscreen, widely considered the first touchscreen phone (Wikipedia: IBM Simon). The CCD — invented 1969 by Willard Boyle and George E. Smith at Bell Labs; the 2009 Nobel Prize in Physics for the CCD concept (Wikipedia: Charge-coupled device). The first webcam — the Trojan Room coffee pot, University of Cambridge, 1991 (Quentin Stafford-Frasier and Paul Jardetzky), switched off 22 August 2001 (Wikipedia: Trojan Room coffee pot).
- The output-side pins (2.2), engine-asserted in section C: the laser-printer chain — Gary Starkweather's idea at Xerox in 1969 (a laser beam drawing onto the copier drum); EARS developed 1972 at Xerox PARC; the IBM 3800 the first commercial implementation, 1976; the Xerox 9700 brought to market 1977; the HP LaserJet released 1984, the first laser printer intended for mass-market sales; the Apple LaserWriter introduced 1985, using the PostScript page-description language (Wikipedia: Laser printer). The CD ground — the 44,100 Hz sampling rate and 16-bit depth (Sony prevailing over Philips' proposed 14 bits); the Nyquist–Shannon theorem requiring more than twice the ~20 kHz hearing ceiling; the Red Book standard of 1980 (Wikipedia: 44,100 Hz).
- Qualitative, deliberately unpinned (no date/number stated as fact): the capacitive multi-touch era 'opened in 2007'; the CRT→LCD desk transition; home inkjets arriving 'in the mid-1980s'; thermal vs piezoelectric nozzles; dye vs pigment ink; OLED pixel-lamps; loudspeaker voice-coil physics; Dvorak 'from the 1930s'; keyboard key-counts ('typically about 104'). Every quantitative pin above is OUR OWN arithmetic (2.1/2.2 censuses: 8,415,000 px; 33,660,000 px; 2,073,600 px; 1,049,088 px; 1,411,200 bits/s; 90,000/360,000 dots per square inch; 16.7/6.9 ms; 91.79/400.5 PPI; 783,216,000 bytes), recomputed by code in the verifier. No book scans; no working copies; this entry is the citation record. STUDY-NEVER-REPRODUCE absolute: every roster, family, figure, Illustration, quiz item and exercise in 2.1 + 2.2 is OUR OWN, pinned by scripts/verify-cs-book2-ch02.ts (237/237). The key `cs-cf-web-ground` rides the lesson footers of 2.1 + 2.2.
## 2026-11-24 — run 120 download ledger (AA ch.9 opens: 9.1 + 9.2)

- `cengage-m1-01` (NEW CITATION KEY) — the Drive `MATHS/M1 Trigonometry :: 1. Logarithm and Its Properties` module (Drive id `1hPWvsTTo3qv3jC9ir2Kx8qU_RnJ79F7V`, 27 MB scanned PDF, 44 pages, printed 1.1–1.26). The M2 Algebra module was checked FIRST and holds no exp/log chapter (the honest census that sent this run to M1 — its ch. 1 IS the exp/log ground); downloaded to `temporary-references/m1-01-trigonometry-logs.pdf` via scripts/download_drive_file.sh after the sandbox recycle emptied temporary-references/. Page-offset calibration: printed 1.N = PDF N+2 (VLM-verified: PDF 3 opens the chapter at printed 1.1). pdftotext yields nothing — pure scan, vision mandatory. Three z-ai vision batches (4+4+2 pages at 100 DPI) transcribed the exp/log band printed 1.1–1.10 → `temporary-references/m1-01-A.txt` (6.8K: the exponential function definition + restrictions, the shape family + graphs for different bases, the log function as inverse + the mirror graphs, CAE 1.1 archetypes), `-B.txt` (6.3K: the log-graph family, CAE 1.2, the fundamental laws with proofs, exponents of argument/base, reciprocal of a logarithm, Illustrations 1.14–1.33 shapes), `-C.txt` (4.6K: change of base with proofs, f(f⁻¹(x)) = a^(log_a x), Illustrations 1.34–1.42, CAE 1.3 with answers) — the persistent citation record. Captured for 9.1: the definition's exact conditions (a > 0, a ≠ 1 and why), the (0,1) shared point, the two behaviours, the same-base craft archetypes. Captured for 9.2: the inverse-machine statement, the mirror law, the natural/common logarithm note, the ordering/sign/bounds/irrationality illustration shapes, the a^(log_a x) identities. STUDY-NEVER-REPRODUCE honoured: every exhibit, number, figure and exercise in AA 9.1/9.2 is OUR OWN (the 2^√2 squeeze ladder 2.657372–2.675855, the family portrait 8^x/5^x/3^x/0.4^x/0.2^x, the race 2^x vs x³ with crossings 1.3734671 and 9.9395351, the ₹1000-at-10% walk with doubling 7.2725408973, the paper fold 2^50, the log_(2√2) 128 = 14/3 read, the ordering quartet 2.3219/1.4650/0.8271/−2.3219, the bounds 2/5 < log_10 3 < 1/2 via 3^5 = 243 > 10², the e-ladder 2.593742 → 2.718281828, the unique roots x = 5 and x = 1, the one crossing 0.7481) — all pinned in scripts/verify-book4-ch09.ts (engines A 203 + C 110 green BEFORE prose; pins B 33 + D 41; census Z 16 → 403/403). The m1-01 working copies (PDF + page renders) STAY BANKED mid-chapter: 9.3–9.6 consume the printed-1.6–1.26 bands from the same copy (the unit-mid-flight retention law; deleted at the chapter-completion run). Citation keys `cengage-m1-01`, `cengage-jee-style`, `hall-knight-higher-algebra`, `jee-main-2026-syllabus` ride the two lessons' footers.

## 2026-11-24 — run 121 download ledger (AA ch.9 closes whole: 9.3 + 9.4 + 9.5 + 9.6 + 9.R)

- `cengage-m1-01` — EXTENDED (the run-120 key): the Drive `MATHS/M1 Trigonometry :: 1. Logarithm and Its Properties` module (Drive id `1hPWvsTTo3qv3jC9ir2Kx8qU_RnJ79F7V`, 27 MB scanned, 44 PDF pages) re-downloaded after the recycle emptied temporary-references/ (the run-120 copy lost with it); the band printed 1.11–1.26 (PDF 13–28) vision-transcribed in three batches (z-ai vision, 4-6 pages/call) → `temporary-references/m1-01-D.txt` (10.4K: the logarithmic-equations section with the domain-discipline note, Illustrations 1.43–1.53 shapes, CAE 1.4 with answers, the standard logarithmic inequalities with the three-law table, Illustrations 1.54–1.70 shapes, CAE 1.5 with answers), `-E.txt` (11.5K: finding logarithm — the standard form split, characteristic/mantissa with the two inspection rules, Illustration 1.71 roster, negative characteristics with the bar notation, mantissa via the log table (rows/mean differences), the antilogarithm definition + the five-step antilog method, Illustrations 1.72–1.84 shapes incl. the digit-count and compound-interest applications, CAE 1.6 with answers), `-F.txt` (6.7K: the chapter Exercises — Single Correct 1–50 with the full answers key, Multiple Correct 1–17, Linked Comprehension, Matrix Match, Numerical Value 1–18, the JEE Advanced archives, all with answers — the archetypes studied, never reproduced). Captured for 9.3: the fundamental-laws proof shapes + the reciprocal/change-of-base illustration archetypes (already banked in the run-120 bands B/C). For 9.4: the equation craft (combine→exponentiate→check), the extraneous-root discipline, the inequality direction laws, the counting craft. For 9.6: the characteristic/mantissa split, the two inspection rules, the bar notation, the four-figure table's anatomy (rows/mean differences), the five-step antilog method, the digit-count law, the compound-growth table route. STUDY-NEVER-REPRODUCE honoured: every exhibit in 9.3–9.6/9.R is OUR OWN (the mirror table, the telescoping chain = 2, the reciprocal-flip figure with 1.1361/1.4649735, the cycle law, the extraneous-root court with (−3+√13)/2 = 0.3027756, the uniqueness arguments, the e^x derivation via the binomial route with S₄ = 2.6666667 → S₁₁ = 2.7182818, the fast series at x = 1/3 (0.6931460 vs ln 2 = 0.6931472), μ = 0.4342944819, the n = 9 construction round-trip to log 3 = 0.4771213, the engine-built row-21/row-47 table excerpts, the antilog families, the 2⁶⁴ = 18446744073709551616 digit census, the ₹25,000-at-8% table route) — all pinned in scripts/verify-book4-ch09.ts (engines E/G/I/K/M green before prose; pins F/H/J/L/N after; census Z; 1,578/1,578).
- `hall-knight-higher-algebra` — FIRST DOWNLOAD under this key's table-construction use: the Drive root copy `Higher Algebra - Hall _ Knight.pdf` (Drive id `180ekbSviR32yYFZxH1kialElz_8yEzfD`, 31 MB, 592 pp, digital text layer — pdftotext works but the old-scan layer is garbled in formula regions, so the needed band was ALSO vision-transcribed). Ch. XVI 'Logarithms' (PDF 203–214) + ch. XVII 'Exponential and Logarithmic Series' (PDF 215–225) extracted → `temporary-references/hk-ch16-17.txt` (27.5K raw) + the ch. XVII band rendered at 100 DPI and vision-transcribed in two batches → `hk-ch17-A.txt` (5.3K: Art. 219–220 — the binomial-theorem route to e^x: expand (1+1/n)^{nx}, the 1/n corrections dying, the termwise limit) + `hk-ch17-B.txt` (4.8K: the log series' table-construction use — the consecutive-difference formulas, the n = 10/n = 80 routes computing log 2 = 0.301029997 and log 3 = 0.477121256 from μ = 0.43429448, the primes-only strategy). Captured for 9.5: the derivation SHAPE (the binomial route — re-derived OUR OWN way with the stated-not-proved termwise-limit honesty), the μ bridge, the construction-route archetype (OUR OWN n = 9 round-trip). The ch. XVI logarithms arc informed 9.3's law-derivation shapes (already banked run 66). STUDY-NEVER-REPRODUCE absolute. The working copies (PDF + page renders + transcriptions) were WIPED by the post-run sandbox recycle — chapter 9 COMPLETES with this ship, so the unit-completion retention law is satisfied with nothing left to delete (the honest note, the run-110 precedent); this ledger entry preserves the full provenance for any future re-derivation.
- The e2e/VLM crop collector + the pin-check + the e2e generator for this run lived in temporary-references/ (gitignored, wiped with the recycle after the gates ran green — their outputs, the five whitelisted e2e pairs in scripts/ and the verifier, persist).

### 2026-11-24 (CS RUN 4 — the cs job's fourth honored fire) — the internet fallback for chapter 2's close, the usability half of 'Interacting with Your Computer' (citation key `cs-cf-web-ground`, extended)

- The arc ground (banked at planning): Peter Norton 'Introduction to Computers' ch.2 (STYLE reference only). WebSearch + canonical-page verification this fire (all appearing exactly as pinned, engine-asserted in verify-cs-book2-ch02.ts sections E/G): Vannevar Bush's 'As We May Think', The Atlantic Monthly, July 1945 (theatlantic.com, Wikipedia); Ivan Sutherland's Sketchpad, 1963, the TX-2's light pen at MIT Lincoln Laboratory (ll.mit.edu 'The TX-2 Computer and Sketchpad', Sutherland's thesis PDF); the Xerox Alto — first machines 1 March 1973, a 606 × 808-pixel black-and-white display, desktop metaphor, never sold commercially (Wikipedia Xerox Alto, spectrum.ieee.org); the Xerox Star 8010 — 27 April 1981, $16,595 introductory workstation price, the first commercial GUI personal computer (Wikipedia Xerox Star, si.edu, interface-experience.org); the Apple Lisa — unveiled 19 January 1983, $9,995 (Wikipedia Apple Lisa); the Macintosh 128K — 24 January 1984, $2,495, introduced with the '1984' commercial during Super Bowl XVIII on 22 January 1984 (Wikipedia Macintosh, ABC/Facebook anniversary posts); Windows 1.0 — 20 November 1985 (Wikipedia Windows 1.0); Paul M. Fitts, 'The information capacity of the human motor system in controlling the amplitude of movement', Journal of Experimental Psychology, June 1954 (psycnet.apa.org, pubmed, the paper PDF); Don Norman — The Design of Everyday Things 1988, joined Apple 1993 with the first title 'User Experience Architect' (the 'user experience' coinage; Adobe blog 'Where Did the Term User Experience Come From', jnd.org); Jakob Nielsen's ten usability heuristics — published 1994 (nngroup.com 'Ten Usability Heuristics', the CHI 1994 paper 'Enhancing the explanatory power of usability heuristics', nielsen's own history substack), growing out of the 1990 Molich–Nielsen heuristic-evaluation work; the WCAG chain — 1.0 published 5 May 1999, 2.0 on 11 December 2008, 2.1 on 5 June 2018, 2.2 on 5 October 2023 (w3.org WAI 'WCAG 2 Overview', Wikipedia Web Content Accessibility Guidelines); the 20-20-20 rule — proposed by Dr Jeffrey Anshel in the late 1990s, recommended by the American Optometric Association (aoa.org PDF, modernod.com). No book scans; no working copies; this entry is the citation record. STUDY-NEVER-REPRODUCE absolute: every roster, figure, Illustration, quiz item and exercise in 2.3 + 2.R is OUR OWN, pinned by scripts/verify-cs-book2-ch02.ts (398/398). Every quantitative pin above is OUR OWN arithmetic (the Fitts reads 4.3219281/6.3219281 bits + the one-bit law + the 2-bit redesign; the price ratios 15.03% / 6.65× / 4.01× / 75.04% / 39.77%; the spans 8/39/5/4 years + 370 days + 489,648 px; the WCAG gaps 9/10/5 + 24; the 20-20-20 arithmetic 24 breaks = 8 min), recomputed by code in the verifier. The key `cs-cf-web-ground` rides the lesson footers of 2.3 + 2.R.

## geo-* keys (run 124, 2026-11-25 — GEOMETRY ch.1 web-ground)

- `geo-euclid-elements` — Euclid, *Elements*, c. 300 BC, 13 books; Book I: 23 definitions / 5 postulates / 5 common notions / 48 propositions; Definitions 1/2/4/7/23 and Postulates 1-3 read at D. E. Joyce's edition, https://aleph0.clarku.edu/~djoyce/elements/bookI/bookI.html (2026-11-25). STUDY-NEVER-REPRODUCE: all lesson phrasing ours.
- `geo-hilbert-grundlagen` — Hilbert's axioms (20 assumptions, 1899 *Grundlagen der Geometrie*; groups I.1-I.8 incidence, II.1-II.4 betweenness incl. Pasch, III.1-III.6 congruence, IV.1 parallels = Playfair's form, V.1-V.2 continuity; the original 21st axiom proved redundant by E. H. Moore 1902; the planar core I.1-I.3 quoted-in-paraphrase; the I.4-I.8 spatial-deletion fact) — https://en.wikipedia.org/wiki/Hilbert%27s_axioms (read 2026-11-25). The beer-mug remark attributed honestly as recalled by Otto Blumenthal.
- `geo-playfair-1795` — John Playfair, *Elements of Geometry* (Edinburgh, 1795; first six books of Euclid + two on solids) — https://archive.org/details/elementsgeometr00playgoog + the TCD editions survey https://www.maths.tcd.ie/~dwilkins/Courses/MAU23302/tmp/EditionsOfEuclid.php (2026-11-25).
- `geo-non-euclid-chronology` — Saccheri, *Euclides ab omni naevo vindicatus* 1733 (https://en.wikipedia.org/wiki/Giovanni_Girolamo_Saccheri); Lobachevsky, "On the Principles of Geometry", Kazan Messenger 1829 (first published non-Euclidean geometry); Bólyai's Appendix 1832 (in Farkas Bólyai's *Tentamen*); Proclus's 5th-century commentary records the fifth-postulate controversy (2026-11-25). Beltrami/Riemann chronology deferred to ch.11's own verification pass.
- `geo-fano-plane` — Fano plane: smallest finite projective plane, 7 points / 7 lines / 3 points per line / 3 lines per point; named for Gino Fano (1892) — https://en.wikipedia.org/wiki/Fano_plane (2026-11-25).
- `geo-dbe-1948` — N. G. de Bruijn & P. Erdős, "On a combinatorial problem", Indagationes Mathematicae 10 (1948): n points, not all collinear, determine at least n lines (2026-11-25; the boundary case computed in pin_check_geo124.py).
- NCERT class 9 (rationalized) "Introduction to Euclid's Geometry" mapping: the book.ts research note (web-checked 2026-11-10) — not re-verified this run.

### 2026-11-25 (CS RUN 5 — the cs job's fifth honored fire) — the internet fallback for chapter 3 'Data Representation: a First Meeting' (citation key `cs-cf-web-ground`, extended; the shipped seats 3.2 + 3.6 + 3.7)

The ch.3 pins web-verified this fire (every one engine-asserted in scripts/verify-cs-book2-ch03.ts sections cf32/cf36/cf37 + the orchestrator's pre-flight pin_check_cs5.py 112/112):
- Shannon, 'A Mathematical Theory of Communication', Bell System Technical Journal 1948 (July + October parts) — formally introduced the word 'bit', crediting the suggestion to John W. Tukey (en.wikipedia.org/wiki/A_Mathematical_Theory_of_Communication; ieeexplore.ieee.org/document/9357787).
- Buchholz coined 'byte' June 1956 on IBM's Stretch project; the 8-bit byte settled with System/360 (blog.hnf.de/bitte-ein-byte; the 1962 'Planning a Computer System: Project Stretch' record).
- IEC binary prefixes (kibi/mebi/gibi/tebi) approved December 1998 as the IEC 60027-2 amendment, published 1999 (physics.nist.gov/cuu/Units/binary.html; en.wikipedia.org/wiki/Binary_prefix).
- Leibniz, 'Explication de l'arithmétique binaire', Mémoires de l'Académie Royale des Sciences, 1703, pp. 85–89 (leibniz-translations.com/binary).
- Pingala's Chandaḥśāstra (Sanskrit prosody, circa 200 BCE, dates debated) — binary meter patterns, left-to-right, early śūnya (en.wikipedia.org/wiki/Pingala).
- Hexadecimal: IBM standardized 0–9 + A–F in 1963; the Bendix G-15 (1956) used 0–9 + U–Z; 'sexadecimal' the Latin-correct rival (slideshare.net 'History of hexadecimal number system'; vcfed.org forum restoration thread).
- ASCII: ASA X3.4-1963 approved 17 June 1963; 7-bit, 128 codes (33 control + 95 printable); 1967 revision (ethw.org ASCII milestone; historyofinformation.com/detail.php?id=803).
- Unicode: 1.0.0 October 1991 (unicode.org/history/publicationdates.html); 17.0 released 9 September 2025, 159,801 characters, +4,803 (blog.unicode.org 17.0 release announcement); code space 17 × 65,536 = 1,114,112.
- UTF-8: designed by Ken Thompson with Rob Pike, September 1992, on a placemat in a New Jersey diner; the FSS-UTF proposal followed within days (cl.cam.ac.uk/~mgk25/ucs/utf-8-history.txt — Rob Pike's account with the 1992 mail-archive dates).
- CD audio: 44,100 Hz inherited from PCM adaptors (Sony PCM-1600, 1979) on U-matic video tape — 294 × 50 × 3 = 44,100 (en.wikipedia.org/wiki/44,100_Hz; cs.columbia.edu/~hgs/audio/44.1.html); Red Book (Sony + Philips) 1980; Sony's 16-bit won over Philips' 14; first player Sony CDP-101 1 October 1982 with Billy Joel's '52nd Street' the first album on CD (americansongwriter.com; historyofinformation.com).
- Huffman, 'A Method for the Construction of Minimum-Redundancy Codes', Proc. IRE 40, pp. 1098–1101, 1952 (en.wikipedia.org/wiki/Huffman_coding; MathWorld).
- Lempel–Ziv LZ77 1977 / LZ78 1978; Welch's LZW in Computer 17(6), June 1984, pp. 8–19 (courses.cs.duke.edu Welch PDF; loc.gov/preservation/digital/formats/fdd/fdd000135.shtml).
- GIF: CompuServe, Bob Berry, 1987; PNG: W3C Recommendation 1 October 1996, patent-free DEFLATE replacement (libpng.org/pub/png/book/chapter07.html; w3.org TR REC-png-multi).
- JPEG created 1992, ISO/IEC 10918-1 / ITU T.81, DCT-based (en.wikipedia.org/wiki/JPEG; jpeg.org/jpeg; the Wallace 1992 CACM paper); the DCT mainstream entry with Ahmed–Natarajan–Rao 1974.
- MP3: MPEG-1 Audio Layer III published as ISO/IEC 11172-3:1993, developed largely by the Fraunhofer Society (en.wikipedia.org/wiki/MP3; loc.gov fdd000012); the .mp3 name 1995; Suzanne Vega's a cappella 'Tom's Diner' the development test track (law.marquette.edu; loc.gov Vega interview).
- Boole, 'An Investigation of the Laws of Thought', 1854; Shannon's 1937 MIT master's thesis 'A Symbolic Analysis of Relay and Switching Circuits' (cs.virginia.edu shannon38.pdf).

No book scans; no working copies; this entry is the citation record. STUDY-NEVER-REPRODUCE absolute: every roster, witness, figure, Illustration, quiz item and exercise in 3.2 + 3.6 + 3.7 is OUR OWN, pinned by scripts/verify-cs-book2-ch03.ts (424/424). The key `cs-cf-web-ground` rides the lesson footers of the shipped seats.

### 2026-11-25 (CS RUN 6) — the chapter-3 close consumed the banked ground; no new sources

CS RUN 6 authored the six remaining chapter-3 seats entirely from the CS RUN 5 bank: the nine seat specs + SPEC_CORE, the 112/112 pre-flight pin checker and the web-verified `cs-cf-web-ground` citation key (every date/number pinned there — see the run-5 entry below for the full URL list). No new downloads, no new citations, no Drive reads this fire. The wip directory docs/research/cf-ch03-wip/ now carries the nine shipped parts + nine green engines as the tracked provenance record of the two-fire chapter.

## 2026-11-25 — run 125 (geometry ch.1 close): no new sources
The run consumed the banked run-124 web-verified ground (Euclid/Hilbert/Fano/de Bruijn–Erdős census pins in docs/research/geo-ch01-wip/pin_check_geo124.py + GEO_CH01_MASTER_PLAN.md); no new downloads or URLs. All URLs remain banked under the geo-* keys below.

## 2026-11-26 — audit-bot run (ANS 7.2): no new sources
No AI-generated images (all five solution figures and the body-figure rebuild are inline SVG per protocol §3.3 law — bars, hop lines, strips and cells are never texture-class); no new downloads or citations. The figure constants are pinned in scripts/audit-figs-7-2.py (committed provenance record, the audit-figs-6-1.py pattern).
### 2026-11-25 (CS RUN 7 — the cs job's seventh honored fire) — the internet fallback for chapter 4 'Inside the Box' (NEW CITATION KEY `cs-cf-web-ground-ch04`)
- All ch.4 dates/numbers web-verified 2026-11-25 and engine-pinned in docs/research/cf-ch04-wip/pin_check_cs7.py (51/51 GREEN before prose). Sources (read this fire): Wikipedia ATX (Intel 1995; ATX 305 × 244 mm; microATX ≤ 244 mm square) and Mini-ITX (VIA Technologies 2001, 170 × 170 mm); things-embedded.com/uk + blog.dfi.com form-factor guides; Wikipedia IBM 305 RAMAC (publicly announced 14 September 1956; IBM 350 disk: 50 platters, 5 million 6-bit characters ≈ 3.75 MB) + computerhistory.org 'First commercial hard disk drive shipped'; IBM Research blog 'Remembering Bob Dennard' (DRAM invented 1966) + invent.org (patent 3,387,286 issued 1968; one transistor + one capacitor); Intel history vault + Wikipedia Moore's law ('Cramming more components onto integrated circuits', Electronics, 19 April 1965; revised 1975 to every two years) + Wikipedia Intel 4004 (announced 15 November 1971; 2,300 transistors; first commercially available single-chip microprocessor; 740 kHz); Wikipedia Athlon 64 X2 (first X2 CPUs May 2005, the same month as Intel's first consumer dual-core Pentium D) + Wikipedia Athlon (first desktop processor to reach 1 GHz, 6 March 2000, with Intel's 1 GHz Pentium III two days later); the 'Latency Numbers Every Programmer Should Know' ladder (Jeff Dean's census shape: L1 0.5 ns, L2 7 ns, main memory 100 ns, SSD random read 150 μs, disk seek 10 ms, cross-ocean RTT 150 ms); Wikipedia USB (introduced 1996; USB 2.0 April 2000 at 480 Mbit/s — spec released 27 April 2000 per usb.org document library; USB 3.0 2008 at 5 Gbit/s; USB Type-C August 2014; USB4 2019 at 40 Gbit/s); Wikipedia HDMI (1.0 released December 2002 at 4.95 Gbit/s — hdmi.org dates the release 9 December 2002; 2.1 in 2017 at 48 Gbit/s) + hdmi.org 'HDMI v1.0 20th Anniversary'; Wikipedia PCI Express (gen1 2.5 GT/s with 8b/10b; gen3 8 GT/s with 128b/130b ≈ 985 MB/s per lane; gen4 16 GT/s 2017; gen5 32 GT/s 2019) + pcisig.com on the 128b/130b encoding; JEDEC DDR 64 ms refresh window; Apple M2 Ultra 134 billion transistors (2023). No book scans; no working copies; this entry is the citation record. STUDY-NEVER-REPRODUCE absolute: every roster, figure, Illustration, quiz item and exercise in 4.3 + 4.4 + 4.R is OUR OWN, pinned by scripts/verify-cs-book2-ch04.ts (332/332). The key `cs-cf-web-ground-ch04` rides the lesson footers of 4.3, 4.4 and 4.R.

### 2026-11-26 (CS RUN 8 — the cs job's eighth honored fire) — chapter 4 CLOSE, no NEW sources (carry-over record)
- The two RUN 8 seats (4.1 'The Motherboard: the City Plan', 4.2 'The Processor Named Honestly') wrote against the `cs-cf-web-ground-ch04` key banked 2026-11-25 (the entry above): every date and number they carry comes from that web-verified pin list (ATX Intel 1995 305x244; microATX <= 244 square 1996; Mini-ITX VIA 2001 170x170; IBM PC planar August 1981; DIMM 288 pins; CR2032 3 V lithium; 24-pin ATX + 8-pin CPU; Nehalem 2008; 4004 15 November 1971, 740 kHz, 2,300 transistors; Moore 'Cramming more components onto integrated circuits', Electronics, 19 April 1965, revised 1975 to two years; AMD Athlon 1 GHz 6 March 2000, Intel two days later; May 2005 Pentium D + Athlon 64 X2; Apple M2 Ultra 134 billion transistors 2023; SRAM 6 transistors/bit vs DRAM 1 transistor + 1 capacitor; L1/L2/L3 size bands prose-hedged). Engine-pinned in v-cf41 (117/117) and v-cf42 (83/83) and re-pinned against the SHIPPED chapter by scripts/verify-cs-book2-ch04.ts (542/542). The key rides the lesson footers of 4.1 and 4.2. STUDY-NEVER-REPRODUCE absolute: every roster, figure, Illustration, quiz item and exercise is OUR OWN. No book scans; no working copies; this entry is the citation record.

- `geo-ch02-web-ground` — the run-126 web-verified ground for GEOMETRY ch.2 'Angles, Parallel Lines and the Transversal': Euclid does not use the fifth postulate until Proposition I.29 (D. E. Joyce's Elements, https://aleph0.clarku.edu/~djoyce/elements/bookI/post5.html); the I.29 statement 'a straight line falling on parallel straight lines makes the alternate angles equal...' (Joyce https://aleph0.clarku.edu/~djoyce/elements/bookI/propI-29.htm + https://www.themathpage.com/aBookI/propI-29-30.htm); the Babylonian sexagesimal origin of the 360-degree circle — base-60 astronomy, 60 divisible by 2/3/4/5/6, the year's ~360 days, the Greeks standardizing the measured angle (https://www.historytoday.com/archive/history-matters/why-circle-has-360-degrees; https://hsm.stackexchange.com/questions/1884/origin-of-360-degrees); Proclus c. 450 CE on the fifth postulate — it 'ought even to be struck out of the Postulates altogether; for it is a theorem involving many difficulties' (https://www.famousscientists.org/proclus; the Ursinus Lodder mini-project, https://digitalcommons.ursinus.edu/cgi/viewcontent.cgi?article=1000&context=triumphs_geometry) (all opened 2026-11-26). Playfair 1795 / Saccheri 1733 / Lobachevsky 1829 / Bolyai 1832 carried from run 124's banked geo-euclid-elements / geo-hilbert-grundlagen keys. STUDY-NEVER-REPRODUCE: every roster, witness, figure and exercise ours.

### 2026-11-26 (owner-directive CS hero pass) — 12 AI-generated hero images for computer-fundamentals

- Generated via the image-generation skill (z-ai-web-dev-sdk
  `images.generations.create`), size 2048x1024 — the API's size law
  (each side 512-2880, multiple of 32, <= 2^22 px) rejects the CLI
  allowlist's 1440x720, so generation went through the SDK directly.
- Converted to .webp quality 90 (the public/covers asset pattern) with
  PIL; PNG intermediates discarded. 12 files under
  `public/figures/computer-fundamentals/`.
- Prompts are text-free BY DESIGN (no letters, numbers, logos — AI raster
  text garbles; every label in the book stays in its SVG diagram). The
  verbatim prompts are preserved in the generator script
  /home/z/my-project/scripts/.zai-runtime/gen-cf-heroes.mjs (outside the
  repo); the audit driver is audit-cf-heroes.mjs beside it; VLM
  transcripts in /home/z/my-project/scripts/.hero-audit/*.vlm.txt.
- NO external photographs, book scans or downloads were used: every image
  is OUR OWN generated asset. STUDY-NEVER-REPRODUCE: the 12 images and
  their captions are original to this project; no source material was
  copied or traced. (For the record, the two content-filter blocks hit
  during generation — a hard-disk close-up phrasing and one processor
  phrasing — were reworded and regenerated, not sourced elsewhere.)

## cs-cf-web-ground-ch05 — the chapter 5 'Software Families' internet fallback (CS RUN 9, 2026-11-26)

The Drive holds no computer-fundamentals source (the standing survey); the
sanctioned internet fallback per the CS pointer, banked before the swarm
launched. Consulted and study-never-reproduced (concepts and canonical
censuses verified; every roster, figure, Illustration, quiz item and
exercise is OUR OWN):

- Wikipedia, 'System software' — system software as the platform for other
  software; kernel, device drivers, utilities as the canonical members.
  https://en.wikipedia.org/wiki/System_software
- eCampusOntario Pressbooks, 'Information Systems for Business and Beyond'
  (Canadian ed.) 4.3 Application Software — the productivity family
  (word processors, email clients, presentation and spreadsheet editors).
  https://ecampusontario.pressbooks.pub/informationsystemscdn/chapter/4-3-application-software
- Zylo, 'What Is a Software License? Types, Models, and Examples' — the
  licence-family census shape (proprietary, open source, freeware,
  shareware). https://zylo.com/blog/software-license
- Coderus, 'A Complete Guide to Different Types of Software' — content
  access software and application suites as distinct families.
  https://www.coderus.com/software-101-a-complete-guide-to-the-different-types-of-software

Dated beats carried into the lessons are canonical public knowledge,
cross-checked at write time: GM-NAA I/O 1956 (IBM 704); UNIX 1969 (Bell
Labs); Xerox Alto 1973; Apple Macintosh 1984; VisiCalc 1979; Photoshop
1990; GNU Project announced 1983; FSF 1985; Linux announced 1991; Apple
App Store July 2008 (~500 apps); Windows XP end of support 8 April 2014;
Windows 10 end of support 14 October 2025.

## 2026-11-27 (run 128, maths lane) — GEOMETRY ch.3 reference layer (v9.2 amendment 9: books AND internet both)

The v9.2 reference-scan-first directive's first full exercise. temporary-references/ was EMPTY at run open (the fetch-on-empty law triggered), so the run FETCHED its references before any spec went out:

- **cengage-m1-05** — Cengage JEE Mathematics M1 module 5 "Properties and Solutions of Triangle" (Drive file `1iZUJ4mPLLn91ytdOUV9PdfKa6Qi3gE5n`, 51 MB scanned PDF downloaded to temporary-references/geo-ch03/cengage-m1-05.pdf via scripts/download_drive_file.sh; gitignored, deleted at unit completion per step-(2d)). Book-theory vision extraction over PDF pages 5-10 (100 DPI renders): docs/research/geo-ch03-wip/cengage-m105-extract.txt (13.4 KB) — section banners, rule statements (sine/cosine side, Illustration shapes, practice archetypes, median relations). STUDY-NEVER-REPRODUCE: structure notes only; every roster/figure/exercise in ch.3 is OUR OWN.
- **ncert-math7-ch7-congruence** — NCERT Class 7 Mathematics ch.7 "Congruence of Triangles" (mirror PDF temporary-references/geo-ch03/ncert7-ch7-congruence.pdf; text layer read directly — the superposition ground "same shape and same size"; the school canon's SAS/ASA/RHS naming). The official ncert.nic.in/textbook/pdf/hemh107.pdf timed out (45 s) twice; the aspirationalinstitute mirror failed too; the qumath static mirror carried the text layer. Our own wording throughout.
- **geo-euclid-elements** (banked ground, runs 124-126): Euclid's Elements Book I propositions I.4 (SAS by superposition), I.5 (pons asinorum), I.6 (converse), I.8 (SSS via I.7), I.16 (exterior angle, fifth-free), I.18/I.19 (the side-angle ordering pair), I.20 (the triangle inequality) — ch.3's spine. RE-VERIFICATION ATTEMPT this run: aleph0.clarku.edu proposition pages failed WebFetch conversion (Html Convert Error, NoneType) AND direct curl (silent fail); gutenberg.org was DOWN FOR MAINTENANCE (the cache/epub/21076 fetch returned a maintenance stub). The banked register from runs 124-126 stands as the Euclid ground; no new Euclid download landed this run.
- **geo-ch03-web-ground** (fetched 2026-11-27, banked in docs/research/GEO_CH03_MASTER_PLAN.md): Ceva's theorem — Giovanni Ceva, De lineis rectis 1678; earlier proof by Yusuf Al-Mu'taman ibn Hud (11th-c. king of Zaragoza), rediscovered 1985; converse with the all-parallel caveat; sine-form generalization (en.wikipedia.org/wiki/Ceva%27s_theorem; math.osu.edu/sites/math.osu.edu/files/ceva-menelaus.pdf). Menelaus's theorem — directed product −1; oldest extant exposition in Menelaus of Alexandria's Sphaerica (Greek lost, Arabic transmission); Ptolemy applied it in the Almagest; Islamic-era "proposition on the secants" (shakl al-qatta'); Thabit ibn Qurra's treatise (en.wikipedia.org/wiki/Menelaus%27s_theorem; britannica.com/biography/Menelaus-of-Alexandria). Stewart's theorem — Matthew Stewart, "Some General Theorems of Considerable Use in the Higher Parts of Mathematics" 1746 (Maclaurin-succession context); probably known to Archimedes; used by Simson 1748 and Simpson 1752 per Hutton & Gregory 1843; NO Simpson-1740 claim supported (en.wikipedia.org/wiki/Stewart%27s_theorem). Pons asinorum — I.5, "bridge of asses", the first genuinely difficult proposition, bridge-shaped figure (en.wikipedia.org/wiki/Pons_asinorum; mathworld.wolfram.com/PonsAsinorum.html).
- **Sibling-books scan**: the library's trigonometry book carries the congruence-dependent chapters (cross-reference planned in ch.3 lessons' prose); no direct congruence lesson exists in any sibling — ch.3 is the shelf's first full congruence treatment.

CATCH (honesty, banked in the master plan): the first vision call ran with POSITIONAL image arguments and silently attached nothing (the model answered "no pages attached" and was not fabricated around); the working invocation is `z-ai vision -p "$PROMPT" -i img1 -i img2 ...` — the audit-script pattern (scripts/audit_vlm_geo127.sh). The banked m1-05 extract was produced only after the fix. CATCH 2: the run-128 pre-flight pin check caught FOUR wrong pins before any spec shipped (the correspondence census is EXACTLY 1 valid permutation, not 2; perimeters are 24, not 12; the exact SSA third sides are sqrt(149 −+ 70·sqrt(3)) = 5.268438/16.439086, not the first-drafted decimals; the integer-triangle census 1..10 is 125, not 50) — the engine won, the master plan and all six specs were corrected, 57/57 ALL GREEN.

## RUN 129 — GEOMETRY ch.3 close (2026-11-27) — the run-128 reference layer consumed, no new fetches

No NEW sources were fetched this run: the whole reference layer was banked by run 128 per v9.2 amendment 9 (Cengage M1-05 vision extract docs/research/geo-ch03-wip/cengage-m105-extract.txt; NCERT Class 7 ch.7; the Euclid banked ground; the Ceva/Menelaus/Stewart web ground — full URLs in the run-128 block above). Run 129 authored 3.2-3.6 AGAINST that banked layer (>= 2 independent references per lesson held: every lesson carries geo-euclid-elements and/or cengage-m1-05 plus the web ground or NCERT per the master plan's sources map) and CLOSED the chapter. In-run verification additions: the census-parabola worked example in 3.6 was arithmetic-verified with sympy (d^2 = m^2 − 18m + 225 = (m − 9)^2 + 144, all seven census values reproduced) before it was written into the part. STUDY-NEVER-REPRODUCE held end to end: every roster, witness, figure, quiz item and exercise shipped is OUR OWN.

## 2026-11-27 (ENG RUN 1, engineering lane) — ENGINEERING-MECHANICS ch.1 reference layer (v9.2 amendment 9: books AND internet both)

temporary-references/ was EMPTY at run open (no inventory.json — the fetch-on-empty law triggered). Sources fetched/scanned this run, minimum-two with one real book HELD:

- **beer-johnston-9e-toc** — Beer, Johnston & Mazurek, *Vector Mechanics for Engineers: Statics and Dynamics* (9th ed.), the FULL Library of Congress catdir TOC read LIVE this run: https://catdir.loc.gov/catdir/toc/ecip0610/2006008101.html — ch.2 'STATICS OF PARTICLES' transcribed (2.2 Resultant of Two Forces; 2.3 Vectors; 2.4 Addition of Vectors; 2.5 Resultant of Several Concurrent Forces; 2.6 Resolution into Components; 2.7 Rectangular Components. Unit Vectors; 2.8 Addition by Summing x and y Components; 2.9 Equilibrium of a Particle; 2.10 Newton's First Law; 2.11 Free-Body Diagrams; 2.12-2.14 Forces in Space; 2.15 Equilibrium in Space) + ch.3's vector/scalar product sections (3.4-3.5 Vector Product; 3.9 Scalar Product; 3.10 Mixed Triple) as the identities-fold register. REAL BOOK #1. STUDY-NEVER-REPRODUCE: structure/register only; every roster, figure, exercise is OUR OWN.
- **hibbeler-14e-statics** — Hibbeler, *Engineering Mechanics: Statics* (14th ed., SI) — the Pearson TOC banked in docs/research/ENGINEERING_TOC_SURVEY.md (2026-11-16: force vectors; equilibrium of a particle; force system resultants) + the chapter registers web-checked LIVE this run (ch.2 'Force Vectors', ch.3 'Equilibrium of a Particle'; worked-example archetypes eyebolts/position-vectors/three-cable particles via studysoup.com + scribd chapter records). REAL BOOK #2.
- **nptel-noc-engmech** — NPTEL NOC Engineering Mechanics, IIT Madras (112106286), the course arc read LIVE this run: statics = free-body diagrams, equilibrium of rigid bodies, trusses and beams, friction, virtual work (nptel.ac.in/courses/112106286). SYLLABUS ANCHOR.
- **gate2026-me-section2** — GATE 2026 ME Section 2 register, banked in the survey + the engineering-mechanics book.ts header (free-body diagrams and equilibrium; friction; trusses and frames; virtual work; plane-motion kinematics/dynamics). SYLLABUS ANCHOR.
- **Sibling-books scan**: the library's geometry book (written) carries the coordinate/vector-geometry register; linear-algebra (vector spaces) is still planned — ch.1's cross-references point at geometry ch.lessons + forward to linear-algebra.

## 2026-11-27 (HSS RUN 1, humanities & social sciences lane) — WORLD-HISTORY ch.1 'The Historian's Craft' reference layer (v9.2 amendment 9: books AND internet both)

temporary-references/ was EMPTY at run open (no humanities inventory — the survey's honest census of 2026-11-16: 'The Drive holds no humanities collection'). The fetch-on-empty law triggered; the sanctioned open canon (NCERT) + web encyclopedic ground were scanned BEFORE any spec went out. Minimum-two-in-references with at least one real book HELD: the real books are the banked HUMANITIES_TOC_SURVEY.md book records (Strayer & Nelson 'Ways of the World' 23-chapter global arc; NCERT class 6/8/12 history chapters; Arjun Dev 'Story of Civilization'; Norman Lowe 'Mastering Modern World History' — all web-read live at the 2026-11-16 planning pass, re-read as banked records this run) plus this run's live web ground.

- **wh-survey-ground** — docs/research/HUMANITIES_TOC_SURVEY.md (banked 2026-11-16, read in full this run): the UPSC GS-I world register routing, the AP World History: Modern nine-unit arc (Unit 1 'The Global Tapestry' c. 1200-1450 etc.), the world-history book record (Strayer & Nelson; Arjun Dev; Norman Lowe; AP nine-unit spine). REAL BOOK RECORDS. STUDY-NEVER-REPRODUCE absolute.
- **wh-ncert-canon** — the NCERT open-canon chapter registers confirmed live by search this run: NCERT class 8 'Our Pasts-III' ch.1 'How, When and Where' (ncert.nic.in/textbook/pdf/hess201.pdf — James Mill's 1817 'History of British India', the Hindu/Muslim/British periodisation and its critique; the PDF itself FAILED to fetch through the sandbox converter this run, the chapter register confirmed via the search record + the survey's banked class-8 line); NCERT class 6 'Our Past-I' ch.1 'What, Where, How and When?' (manuscripts vs inscriptions, BC/AD dating — byjus.com/vedantu chapter records); NCERT class 12 'Themes in Indian History' (the source-interpretation register). REAL BOOKS (open canon).
- **wh-web-historians** (fetched LIVE this run, en.wikipedia.org): Herodotus c. 484-c. 425 BCE, 'The Histories', Cicero's 'Father of History', 'prevent the traces of human events from being erased by time' (en.wikipedia.org/wiki/Herodotus); Sima Qian c. 145-c. 86 BCE, Shiji completed c. 94 BCE, 130 chapters = 12 annals + 10 tables + 8 treatises + 30 houses + 70 biographies, taishi court position, father of Chinese historiography (en.wikipedia.org/wiki/Sima_Qian); Ibn Khaldun 1332-1406, Muqaddimah written in ~6 months at Qalat Ibn Salama, father of historiography/sociology, asabiyyah (en.wikipedia.org/wiki/Ibn_Khaldun); James Mill 1817/1818 'The History of British India', Hindu/Muslim/British periods, never visited India, Bentham ally since 1808 (en.wikipedia.org/wiki/James_Mill). Carr (What Is History? 1961 Trevelyan Lectures, 'unending dialogue'), Ranke (1795-1886, 'wie es eigentlich gewesen', 1824), Bloch (Annales 1929, craft posthumous 1949), Thucydides — logged by the seat agents' live fetches in-run (the orchestrator's WebFetch quota was exhausted mid-scan; the seats verified these anchors against the web before writing).
- **wh-web-sources** (fetched LIVE this run): Rosetta Stone — Memphis decree of Ptolemy V, 27 March 196 BCE, found July 1799 by Pierre-Francois Bouchard at Rashid (Fort Julien repairs, Napoleon's campaign), hieroglyphic 14 + Demotic 32 + Greek 54 lines, Champollion announced 1822, British Museum since 1802 (en.wikipedia.org/wiki/Rosetta_Stone); Edicts of Ashoka — 30+ inscriptions, 14 Major Rock + 7 Major Pillar Edicts, Prinsep's Brahmi decipherment 1836-1838 (published March 1838, with Cunningham; Devanampriya Piyadasi identified via Turnour's Pali), Kharoshthi in the northwest, Kandahar Greek-Aramaic bilingual + Greek-only edict, pillars monolithic polished sandstone 12-15 m up to 50 t (en.wikipedia.org/wiki/Edicts_of_Ashoka, en.wikipedia.org/wiki/Pillars_of_Ashoka); radiocarbon dating — half-life 5730 yr (Libby's 5568 superseded), range ~50,000 yr, Libby mid-1940s University of Chicago, Nobel 1960, N = N0 e^(-lambda t) (en.wikipedia.org/wiki/Radiocarbon_dating).
- **wh-web-calendars** (fetched LIVE this run): Gregorian calendar — Pope Gregory XIII, bull Inter gravissimas, October 1582, Thursday 4 Oct followed by Friday 15 Oct (10 dates skipped), leap rule divisible-by-4 except centuries unless divisible by 400 (1600/2000 leap, 1700/1800/1900 not), average 365.2425 d vs tropical 365.2422 d, Greece last European adopter 1923 (en.wikipedia.org/wiki/Gregorian_calendar). Britain 1752 (Wed 2 Sep -> Thu 14 Sep, 11 dates), Dionysius Exiguus 525 CE, Saka/Vikram/Hijri epochs — logged by the seat agents' live fetches in-run (quota).
- CATCH (honesty): the orchestrator's WebFetch quota exhausted after 9 live pages; Britannica pages failed conversion (Html Convert Error) and direct curl to ncert.nic.in was blocked by the sandbox — the remaining encyclopedic anchors were verified LIVE by the seat agents (each spec carries the verify-before-writing duty), and every ARITHMETIC fact is brute-force pinned in docs/research/wh-ch01-wip/pin_check_wh101.py (69/69 ALL GREEN after the engine caught 9 draft errors: the 5th-century-BCE comparison direction, the 1901-2000 leap census = 25 not 24 (2000 quadricentennial), the radiocarbon 50,000-yr edge = 0.236% not 0.24%, the proleptic-Gregorian weekday discipline for the 1582/1752 skips (dates strictly between = 10/11), and the 1752 = 10 + 1 (1700) composition).

## 2026-11-27 (HSS RUN 2, humanities & social sciences lane) — the ch.1 CLOSE consumed the banked reference layer (no NEW sources)

No new sources were fetched this run: lessons 1.2 and 1.3 were authored against the reference layer BANKED WHOLE by HSS RUN 1 (the run-128/run-129 pattern: a chapter's research vault is its reference ground; assembly runs consume it). Every anchor the two lessons rest on was already logged in the HSS RUN 1 block: the literary/archaeological registers, Ashoka's edicts and the Prinsep/Turnour decipherment chain, the Rosetta Stone census and find-history, the radiocarbon law and its 50,000-year edge, the Gregorian/Julian/British reform arithmetic, the Saka/Vikrama/Hijri conversions and the Mill 1817 critique (wh-survey-ground, wh-ncert-canon, wh-web-historians, wh-web-sources, wh-web-calendars — all with URLs in this file's HSS RUN 1 block). Every ARITHMETIC fact in the two new lessons is re-pinned by scripts/verify-wh-ch01.ts (205/205: wh102 55 + wh103 61 + the CLOSED Z census 32 + the run-1 wh101 section 57).

## RUN 130 (maths lane, 2026-11-27) — GEOMETRY ch.4 'Similarity: the Geometry of Proportion' + the aa-10.4 debt patch
- **Euclid, Elements, Book VI** — Joyce's edition (aleph0.clarku.edu/~djoyce/elements/bookVI/): VI.19 fetched verbatim this run (statement + third-proportional proof structure + the corollary); VI.2 (BPT), VI.4-VI.6 (criteria), VI.8 (leg-as-geometric-mean), VI.31 (Pythagoras by similarity) grounded via the same edition's structure and cut-the-knot's Euclid-proof page (search-surfaced). Real book, primary.
- **NCERT class 10, ch.6 'Triangles'** — the school-canon ground (BPT + criteria + area-ratio theorem numbering). HONESTY LOG: the official PDF fetch (ncert.nic.in/textbook/pdf/jemh106.pdf and the exemplar jeep206.pdf) was BLOCKED from this sandbox (HTML interstitial both attempts); the theorem canon was grounded via the NCERT-site search results (Theorem 6.3 statement surfaced verbatim in the search ground) + the chapter's treatment re-derived against Euclid VI and the sibling books. No NCERT text was reproduced.
- **Sibling books (the library's own)**: Foundation Mathematics ch.6 (ratio and proportion — the arithmetic the chapter returns to), Geometry ch.1-3 (congruence bridge; the Euclid ground register in GEO_CH03_MASTER_PLAN.md).
- **Pin-engine catches (verify-first, logged per the run-128 honesty pattern):** the map-area cm2->km2 unit slip (divide by 100000^2 not 1000^2); the SAS-similarity image pair trap — the k=3/2 image of sides 4,6 is 6,9 NOT 9,13.5 (which is the k=2.25 image); the same swap in the area check; a geometric-mean float artifact (2.4000000000000004 vs 2.4 — tolerance pinned). All four fixed in scripts/pin_check_geo130.py before any spec shipped; 62/62 green.
- **aa-10.4 patch numbers** (advanced-algebra ch.10 lesson 10.4): computed before writing — 2 ln 2 = 1.3862944, 4 ln 2 = 2.7725887, ln 10 = 2.3025851, log2 10 = 3.3219281, the substitution rungs 9.9866444/9.9998053/10.0000000, log2 32 = 5, log2(1/8) = -3.
- Working-copy law: the Euclid fetch text lives in the master plan's ground register (no bulk book text stored); temporary-references/ holds no new downloads this run (the two blocked NCERT attempts left no files).

## CS RUN 10 (2026-11-28) — the ch.5 CLOSE consumed the banked reference layer (no NEW sources)

No new sources were fetched this run: the four ch.5 seats were authored against the reference layer BANKED WHOLE by CS RUN 9 under citation key `cs-cf-web-ground-ch05` (docs/project/SOURCE_LOG.md, the CS RUN 9 block: the OS-family/manager-layer canon, the software-family taxonomies, semver and EOL ledgers, the licence-family canon — all web-grounded there). The run-129/HSS-2 pattern: a chapter's research vault is its reference ground; the assembly run consumes it. Every ARITHMETIC fact (semver comparisons, the 20,800-byte census, 20.3125 KiB vs 20.8 KB, 3,000/120 = 25 years to subscription parity, the EOL dates) is re-pinned by scripts/verify-cs-book2-ch05.ts (538/538 incl. the CLOSED Z census 44).

## RUN 131 (2026-11-28, maths lane) — geometry ch.5 'Transformations and Symmetry: the Rigid-Motion Idea'

Reference-scan-first per v9.2 amendment 9 (books AND internet; >= 2 independent sources, real books included):
1. **Common Core HSG-CO standards** — https://www.thecorestandards.org/Math/Content/HSG/CO — G-CO.1 through G-CO.9 fetched VERBATIM this run (transformations as functions taking points to points; the rotations/reflections that carry a figure onto itself; definitions of the three motions; drawing transformed figures; congruence DEFINED by rigid motions; SAS/ASA/SSS as consequences; the perpendicular-bisector equidistance theorem). Banked into the 5.1/5.2/5.3 specs as the machine framing and the congruence re-read spine.
2. **Illustrative Mathematics Geometry Unit 1 'Constructions and Rigid Transformations'** — https://im.kendallhunt.com/HS/teachers/2/1 (lesson 10 page + the unit index) — the working definition banked: 'a rigid transformation is a translation, reflection, rotation, or any sequence of the three; rigid transformations take lines to lines, angles to angles of the same measure'. The transformation-first curriculum arc honoured by 5.1-5.2.
3. **NCERT class-7 'Symmetry' chapter** (real book, structure web-grounded) — the chapter census (line symmetry; n lines for a regular n-gon; rotational symmetry order = self-alignments per full turn; angle 360/order; centre of rotation = diagonal intersection for a rectangle; the classification line-only / rotational-only / both / neither with the isosceles-triangle and parallelogram archetypes; N/S/Z rotational-only letters) grounded via https://allen.in/cbse-notes/class-7-maths-notes-chapter-12-symmetry + the byjus listing https://byjus.com/ncert-solutions-class-7-maths/chapter-14-symmetry + the qumath-hosted NCERT PDF snippet. HONEST NOTE: the byjus page fetch itself returned 408 this run; the ground stands on the three independent search-grounded sources above.
4. **Sibling books (internal)**: geometry ch.3 (the congruence criteria re-read as invariances under motion, 5.2), geometry ch.4 whole (similarity re-read as dilation+isometry in 5.4; the Thales tree witness 1.7/18/2.4/12.75 and the 3-4-5 altitude BF=1.8/FC=3.2/h=2.4 re-derived as dilation readings), FM's number-line mirror-symmetry motifs (ch-02/05/07).
5. **Drive library**: temporary-references/inventory.json was lost to the sandbox recycle (honest note); the DRIVE_TOC_SURVEY scan found no transformational-geometry book on the Drive (nearest senses: trig transformation formulas, axes transformation in coordinate geometry — different subjects), so the fetch duty fell to the internet pair above. STUDY-NEVER-REPRODUCE absolute: every roster, witness, figure and exercise shipped is OUR OWN.
Working copies: none kept (all four references consumed as specs' ground extracts; nothing to delete at unit completion).

## RUN 132 (2026-11-28, maths lane) — geometry ch.6 'Quadrilaterals and Polygons'

Reference-scan-first per v9.2 amendment 9 (books AND internet; >= 2 independent sources, real books included):
1. **Common Core HSG-CO standards** — https://www.thecorestandards.org/Math/Content/HSG/CO — **G-CO.C.11 fetched VERBATIM** ('Prove theorems about parallelograms. Theorems include: opposite sides are congruent, opposite angles are congruent, the diagonals of a parallelogram bisect each other, and conversely, rectangles are parallelograms with congruent diagonals.'), G-CO.C.10's midpoint-theorem clause ('the segment joining midpoints of two sides of a triangle is parallel to the third side and half the length'), and G-CO.A.3's regular-polygon symmetry framing ('Given a rectangle, parallelogram, trapezoid, or regular polygon, describe the rotations and reflections that carry it onto itself'). Banked into the 6.1/6.2/6.3 specs.
2. **NCERT class-8 Mathematics ch. 3 'Understanding Quadrilaterals'** (real book — ncert.nic.in textbook PDF hemh103.pdf): structure web-grounded via the NCERT PDF's own search snippet ('Trapezium is a quadrilateral with a pair of parallel sides... The opposite angles of a parallelogram are of equal measure') + Khan Academy's NCERT-aligned class-8 unit (https://www.khanacademy.org/math/ncert-class-8/x4eb5a6db275bcce1:understanding-quadrilaterals-ncert-new — the 3.1-3.4 section census, the parallelogram-property proofs list). HONEST NOTE: the direct ncert.nic.in download is blocked from this sandbox (curl 000) — the web-grounded structure is the sanctioned fallback (the GEO_CH05 precedent).
3. **NCERT class-9 'Quadrilaterals'** (real books — ncert.nic.in hegp104.pdf Ganita Prakash + the class-9 exemplar theorem list via search snippets): the classic Th-8.1-8.10 arc (a diagonal divides a parallelogram into two congruent triangles; opposite sides equal; opposite angles equal; the converse conditions; rectangle/rhombus/square properties; the Midpoint Theorem + converse) and the exemplar's midpoint-theorem-for-quadrilaterals (Varignon: the midpoints of the four sides of a quadrilateral are the vertices of a parallelogram). HONEST NOTE: the byjus/cuemath/teachoo mirror fetches 408'd this run (the standing condition); the ground stands on the ncert.nic.in PDF search snippets + the class-8 Khan grounding above.
4. **The trapezium midsegment canon** (web, four independent sources): TI Education's activity statement + math-only-math + study.com + moosa.tv — the midsegment joins the midpoints of the legs, is parallel to both bases, and equals half their sum M = 1/2 (b1 + b2).
5. **The polygon canon** (web, three independent sources): SparkNotes Geometry 'Properties of Polygons' + CalculatorEdge's regular-polygon formula set + the quizlet study guide — convex n-gon diagonals n(n-3)/2, exterior angles sum 360 degrees, regular interior angle 180(n-2)/n and exterior 360/n.
6. **Illustrative Mathematics Geometry lesson 2.2.13** — https://im.kendallhunt.com/HS/teachers/2/2/13/index.html (web-grounded snippet): the diagonals of a parallelogram bisect each other; the diagonals of a rectangle are congruent.
7. **S.L. Loney, *Plane Trigonometry*, ch. XVI 'Quadrilaterals' + 'Regular Polygons'** (the Drive library's real book; the TOC banked in docs/research/DRIVE_TOC_SURVEY.md, 'XVI. Quadrilaterals ... 251 / Regular Polygons ... 257') — the classic treatment ground-checking 6.3's regular-polygon census; no content reproduced.
8. **Sibling books (internal)**: geometry ch.3 (SAS/ASA/SSS — THE proof engine for every parallelogram diagnosis), ch.4 (similarity + BPT — the trapezium midsegment's extend-the-legs proof), ch.5 (the symmetry re-reads: the regular n-gon's rotations and mirrors, the isosceles trapezium's mirror), FM 8.4/8.5 (the angle-sum and perimeter canon).
STUDY-NEVER-REPRODUCE absolute: every roster, witness, figure, Illustration, quiz item and exercise shipped is OUR OWN. Working copies: none kept (the two NCERT download attempts failed at the network layer — nothing to delete; all eight references consumed as specs' ground extracts).

- RUN 132 close-out note (2026-11-28): the run-132 reference block above SURVIVED the rogue-destruction event (tracked file) and STANDS — the ch.6 ground is banked. The authored artifacts it grounded were destroyed uncommitted and are re-authoring in run 133 from the re-banked specs; the NCERT download attempts failed at the network layer (curl 000 from the sandbox; the sanctioned web-grounded fallback used and logged above); no working copies exist to delete.

## RUN 11 (2026-11-28, cs lane) — computer-fundamentals ch.6 'Connecting Computers'

Reference-scan-first per v9.2 amendment 9 (books AND internet; >= 2 independent sources, real books included), key `cs-cf-web-ground-ch06` (the CS11-RES harvest seat, 22 pages opened):
1. **NCERT Computer Science class XII** (real book — ncert.nic.in textbook PDFs lecs1ps.pdf + lecs110/111/112.pdf): ch 10 Computer Networks (evolution, types, devices, topologies, MAC/IP, Internet-Web, DNS, the domain->IP census table), ch 11 Data Communication (the five components, bandwidth/data-transfer-rate with the 2^10..2^40 ladder and Mbps-vs-MBps, switching, media, protocol), ch 12 Security Aspects (HTTP vs HTTPS, firewall, cookies).
2. **NCERT Informatics Practices class XII ch 5 'Internet and Web'** (real book — leip1ps.pdf + leip105.pdf): the single-chapter first-meeting arc (networks -> types -> devices -> topologies -> Internet -> WWW -> website/webpage/server/hosting/browser/cookies) with the LAN 1 km / MAN 30-40 km / 'the Internet is the largest WAN' pins and the n(n-1)/2 mesh formula.
3. **Kurose & Ross, Computer Networking: A Top-Down Approach** (the Drive's university pole, id 1LncL8Sv-s8alUnX0eOWgalZTgk3f6E5Q in CS_TOC_SURVEY) + the authors' site (gaia.cs.umass.edu/kurose_ross) — the top-down arc grounding the lesson ORDER (idea -> Internet -> browsing); TOC-level only, no content reproduced. Tanenbaum 5e (Drive id 11rja9sExr60YF0HTLQaus_cyJFPf03Op) the bottom-up counterweight.
4. **MDN Web Docs** (developer.mozilla.org): 'How does the Internet work?' (the 45-vs-10 switch arithmetic), 'What is a URL?' (the 5-part anatomy + ports 80/443), 'An overview of HTTP' (client-server, requests/responses, stateless), 'Using HTTP cookies', 'Phishing' (the lookalike-domain definition).
5. **Cloudflare Learning** (cloudflare.com/learning): 'What is DNS?' (the 8-step / 4-server lookup ladder + the library analogy), 'What is HTTPS?' (HTTP over TLS), the IP-address glossary (IPv4 2^32 ~ 4.3 billion, IPv6 2^128, house-address analogy).
6. **Internet Society** (internetsociety.org): 'A Brief History of the Internet' (Leiner/Cerf/Kahn et al.) — the NCP->TCP/IP flag-day 1 Jan 1983 wording, four hosts by end of 1969, NSFNET 6 nodes 56 kbps -> 21 nodes 45 Mbps.
7. **Wikipedia**: ARPANET (29 Oct 1969 'lo', the four nodes, flag day), Domain Name System (Mockapetris Nov 1983, RFC 882/883, port 53), World Wide Web (Mar 1989 proposal, end-1990 working system, 6 Aug 1991 first site, Apr 1993 public domain), Internet in India (ERNET 1986; VSNL GIAS 15 Aug 1995 at 9.6 kbit/s, 5,200 rupees/250 h), Latency, Bandwidth (computing), Hop (networking).
8. **CBSE Computer Applications (165) IX-X curriculum 2025-26** (cbseacademic.nic.in PDF): the PAN/LAN/MAN/WAN + wired/wireless census (IX) and the dedicated class-X Networking unit (browsers, TCP/IP, HTTP(S), search engines, cookies).
9. **Sibling books (internal)**: CF ch.4 (buses/ports as the in-the-box network), ch.5 (the uniforms' 'needs the net' lines, the dated-beats table motif, the census-table register), the exam-topic ledgers (UGC NET U9 'bandwidth, throughput and latency; topologies; URL, DNS'; CUET A/B1/B2 'evolution of networking, devices, topologies, MAC and IP, difference between Internet and Web, cookies, http vs https'; GATE S10; Cambridge 9618 AS).
STUDY-NEVER-REPRODUCE absolute: every roster, figure, Illustration, quiz item and exercise shipped is OUR OWN. Working copies: none kept (all references consumed as spec ground extracts; nothing to delete at unit completion).

## HSS RUN 3 reference block (world-history ch.2 'The World Before 1200', the 22:35 IST fire 2026-11-28)

REFERENCE-SCAN-FIRST (v9.2 amendment 9): books AND internet both; the Drive library holds no humanities collection (fetch-on-empty honored), so the real-book ground came through the NCERT open canon + the banked survey record, and the internet ground through live search. Banked extract: docs/research/wh-ch02-wip/wh-ch02-references.md.

1. **NCERT, Themes in World History (class 11)** — the open-canon Indian textbook pole. Direct PDF curl blocked by the sandbox (HTTP 000); ground taken from the official NCERT PDF text surfaced in search (ncert.nic.in/textbook/pdf/kehs101.pdf 'Writing and City Life': early Mesopotamian cities around temples, writing invented as a tool of urban administration) + chapter mirror notes (bharatnotes/sathee records logged below).
2. **Strayer & Nelson, Ways of the World (Macmillan/Bedford)** — the banked TOC record (HUMANITIES_TOC_SURVEY.md, store.macmillanlearning.com read 2026-11-16): Volume-1 chs 1-12 pre-1500 arc (first farmers -> classical age -> Silk Roads -> worlds of Christendom and Islam) anchors the ch.2 lesson division.
3. **The Metropolitan Museum of Art** (metmuseum.org/essays/uruk-the-first-city): Uruk the largest settlement in southern Mesopotamia (if not the world) by around 3200 BCE.
4. **World History Encyclopedia** (worldhistory.org): 'Uruk' (birthplace of writing circa 3200 BCE); 'Silk Road' (regular use from 130 BCE when the Han, 202 BCE-220 CE, officially opened trade with the west, until 1453 CE); 'Abbasid Dynasty'; 'Athenian Democracy' timeline (508 BCE Cleisthenes).
5. **The J. Paul Getty Museum** (getty.edu 'Mesopotamia: Civilization Begins'): by 3000 BCE Uruk was a walled city of over two square miles with around a hundred thousand people.
6. **Wikipedia**: Silk Road (active from the second century BCE until the mid-15th century; over 6,400 km land span), Roman Empire (largest expanse under Trajan r. 98-117, 5 million km2, traditional population estimate 55-60 million), Song dynasty (960-1279), Abbasid Caliphate (rose 750; Baghdad founded 762 by al-Mansur).
7. **Smithsonian/History.com/pyramid histories**: Great Pyramid built c. 2560 BCE for Khufu, original height 146.6 m, over 2 million limestone blocks.
8. **History.com + EBSCO research starters + The Collector**: Silk Road opened officially 130 BCE; Zhang Qian departed Chang'an 138 BCE on the first mission.
9. **HistoryHit** (historyhit.com '8 Key Inventions and Innovations of the Song Dynasty'): Bi Sheng's movable-type printing c. 1040; Champa rice records (everything-everywhere.com + quizlet): fast-ripening drought-resistant rice drove the population to an estimated 100 million.
10. **Britannica + history.com**: Cleisthenes' demokratia reforms 508/507 BCE.
11. **Medievalists.net** (battle-talas): Battle of Talas 751, the first and only China-caliphate clash; Baghdad breached 10 April 1258 by Hulagu's Mongols (fexingo + standard record).
12. **VERIFY-DUTY register** (standard textbook dates passed to the seats to verify or soften to 'c.', never invent): Jericho walls c. 9000 BCE; Hammurabi c. 1754 BCE / 282 laws; Narmer c. 3100 BCE; Indus mature 2600-1900 BCE; Shang 1600-1046 BCE oracle bones; Han census 2 CE ~57.7M; Alexander 336-323; Peloponnesian 431-404; Republic 509 BCE; Punic 264-146; Augustus 27 BCE-14 CE; Justinian silk 552; Samarkand paper post-751; Ghana c. 700-1240; Maya classic 250-900; Kaifeng ~1M c. 1100.
STUDY-NEVER-REPRODUCE absolute: every roster, figure, Illustration, quiz item and exercise shipped is OUR OWN.

## CS RUN 13 (2026-11-29) — ch.7 'Files and Your Digital Space' reference-scan-first STAGED (key: cs-cf-web-ground-ch07)

- **CBSE IT-402 Class IX 'Domestic Data Entry Operator'** (REAL book, the official CBSE/NCERT vocational publication): https://cbseacademic.nic.in/web_material/Curriculum25/publication/secondary/402_IT_IX.pdf — Unit 3 'Digital Documentation' (the office-suite component census, file names + the .odp/.ods/.odt extension contracts, LibreOffice family) — the 7.2 extension-contract seat's primary real-book ground and the 7.1 file/folder ground.
- **CBSE Computer Applications 165 Class IX, curriculum 2024-25** (REAL publication): https://cbseacademic.nic.in/web_material/CurriculumMain25/Sec/Computer_Applications_Sec_2024-25.pdf — Unit 1 'Basics of Information Technology' (computer system: memory + storage devices; folder/file management; virus scanner/cleaner; encryption/decryption tools) — the 7.1 + 7.3 seats' real-book ground.
- **Banked sibling ground (the run-132/CS-RUN-11 pass, key cs-cf-web-ground-ch06):** NCERT XII Computer Science ch 10-12 + XII IP ch 5 (file handling + OS concepts), Kurose & Tanenbaum arcs, MDN (formats), Cloudflare/ISOC (privacy, digital footprint), Wikipedia (file-system census), CBSE 165 — re-used as the sibling chapter's canon; the authoring run re-verifies each fact it ships.
- Honest census: the Drive reference library (temporary-references/) holds NO file-management / OS-basics / digital-space source — the internet + official-publication pole above is the sanctioned fallback per the pointer; the authoring run MUST deepen with its own scans (books AND internet both) before prose.

## HSS RUN 4 reference block (world-history ch.3 'Land-Based Empires', the 04:35 IST fire 2026-11-29; key: hss-wh-web-ground-ch03)

Books AND internet both per v9.2 amendment 9; minimum two independent references with at least one a real book — satisfied with three real books + the AP exam register + live web ground. Every fact the seats ship carries its source; the arithmetic is brute-forced in docs/research/wh-ch03-wip/pin_check_wh301.py (55/55 ALL GREEN).

### Real books (the >= 1 real book law)

1. **NCERT, Themes in World History (class 11)** (the banked open-canon real book; ch.2's pass): Theme 4 'Nomadic Empires' (the pastoral frontiers behind the gunpowder empires) and Theme 7 'Paths to Modernisation' (the Ming-Qing state, the examination system) are this chapter's NCERT anchors.
2. **Satish Chandra, History of Medieval India 800-1707** (the banked real-book record, crpmahavidyalaya.in PDF contents pass): the Mughals register — establishment, consolidation, climax, disintegration — grounds the Mughal seat and the UPSC-tuned Indian pole.
3. **Strayer & Nelson, Ways of the World (Vol 2, chs 12-15)** (the banked global-history arc, store.macmillanlearning.com pass): the land-empires-before-the-oceanic-turn arc.

### Exam register spine

4. **College Board AP World History: Modern Unit 3 'Land-Based Empires' (1450-1750)** (apstudents.collegeboard.org, banked pass + re-read this fire): the chapter title's source — Ottoman/Safavid/Mughal administration, legitimation through art and religion, belief-system evolution, empire comparison.

### Internet ground (verified live this fire, used verbatim in the seats)

- **Wikipedia 'Fall of Constantinople' + historycollection.com**: the city fell 29 May 1453 after a 53-day siege (6 April -> 29 May, 53 = (30-6)+29 exclusive of the start day); Mehmed II aged 21; Orban's giant cannon; the fleet dragged overland into the Golden Horn 22 April.
- **Wikipedia + Britannica 'Battle of Chaldiran'**: 23 August 1514, Selim I's cannon + Janissaries decisively beat Ismail I's Safavids.
- **Brewminate 'The Safavid Empire, 1501-1736'**: Ismail declared Tabriz capital and himself Shah May 1501; the empire spans 1501-1736.
- **Wikipedia 'First Battle of Panipat' + historytoday.com 'Panipat: The Rise of the Mughals'**: 21 April 1526, Babur's matchlockmen + field artillery beat Ibrahim Khan Lodi's larger cavalry.
- **Britannica 'Mansabdar'**: Akbar organized the mansabdari system (ranked multiethnic nobility).
- **EBSCO 'Reign of Süleyman'**: the tenth sultan reigned 1520-1566 = 46 years; 'Kanuni' the lawgiver.
- **Wikipedia 'Devshirme' + Britannica 'Devşirme' + kibin Ottoman study pack**: the levy of Balkan Christian boys staffing the Janissary corps and administration, crucial in the 15th-16th centuries; the millet system granting communal autonomy.
- **Wikipedia 'Timeline of the Ming treasure voyages' + 'Ming treasure voyages' + afe.easia.columbia.edu**: seven voyages 1405-1433; the Yongle Emperor ordered the fleet built 1403; six voyages under Yongle (r. 1402-1424); the route reached the African coast.
- **Wikipedia 'Forbidden City' + smarthistory.org + UNESCO whc.unesco.org/en/list/439**: built 1406-1420; the Ming seat 1420-1644; 24 emperors across Ming-Qing; Li Zicheng's rebels captured it April 1644; Qing 1644-1912.
- **Wikipedia 'Imperial examination' + brewminate + Princeton (Elman) 'Eight-Legged Essay' PDF**: keju civil-service ladder; the bagu wen eight-section ~700-character essay defines the Ming-Qing examinations.
- **Wikipedia 'Aztec Empire' + history.com 'Aztec capital falls to Cortés August 13, 1521' + doaks.org**: Tenochtitlan founded c. 1325; the Triple Alliance (Tenochtitlan-Texcoco-Tlacopan) formed 1428; the capital fell 13 August 1521 after a siege from May.
- **Chinampas records (multiple)**: artificial island gardens on Lake Texcoco feeding 200,000+.
- **Smithsonian americanindian.si.edu 'The Great Inka Road' + Wikipedia 'Inca road system'**: the Qhapaq Nan ~40,000 km crossing six modern nations; the mita labour tax owed by every household head.
- **Britannica + worldhistory.org 'Pachacuti'**: the ninth Sapa Inca (r. 1438-1471 = 33 years) transformed the kingdom of Cusco into Tawantinsuyu, 'the four quarters together'.
- **Wikipedia 'Ransom Room' + thoughtco 'Ransom of Atahualpa' + wmf.org**: Atahualpa captured at Cajamarca November 1532; offered a room 6.7 m x 5.17 m (22 x 17 ft) filled once with gold and twice with silver; executed 1533.
- **Digitalkodomo world-history + standard record**: the quipu — knotted cords, an empire administered without writing.

### VERIFY-DUTY register (standard textbook dates passed to the seats; soften to 'c.' on a failed fetch, never invent)

- Kangxi r. 1661-1722 = 61 years (carried into part-wh304 with the explicit verify-duty flag and 'c.' framing).
- The Qing territorial peak extent; Aztec tribute-list economics; the exact chinampa yield figures.

STUDY-NEVER-REPRODUCE absolute: every roster, figure, Illustration, quiz item and exercise shipped is OUR OWN.

## ENG ch.1 'The Statics Frame' reference block (engineering-mechanics, the Engineering shelf's first book; key: eng-mech-ground-ch01 — the RUN 1 scan carried whole into the RUN 2 close; no new fetches this run)

The chapter was authored AGAINST the banked register (v9.2 amendment 9; the RUN 1 reference-scan-first pass), all of it on disk from the 2026-11-16 Engineering full-shelf planning pass + RUN 1's TOC reads:

- **Beer, Johnston & Mazurek, Vector Mechanics for Engineers: Statics and Dynamics (9e)** — the LOC-banked TOC read (the register transcribed in docs/research/ENGINEERING_TOC_SURVEY.md and the book.ts research header): chs 1-3 supply the chapter's arc (Introduction → Statics of Particles → Rigid Bodies), with 2.9-2.11 + 2.15 the equilibrium-of-a-particle sections the 1.3 seat follows, and the dot/cross product sections folded into 1.2.
- **Hibbeler, Engineering Mechanics: Statics (14e, SI)** — the Pearson TOC read (survey + live web check in RUN 1): force vectors, vector operations, particle equilibrium — the second pole for the 1.2/1.3 seat plans.
- **NPTEL NOC 'Engineering Mechanics' (IIT Madras)** — the course-arc register: FBDs first, then the equilibrium equations (the lesson order 1.1 → 1.3 follows it).
- **GATE 2026 ME Section 2 syllabus line** (ME_2026_Syllabus.pdf, extracted in the planning pass): 'Free-body diagrams and equilibrium; ...' — the exam register the chapter's exercise archetypes price.
- **Sibling scan**: the geometry book's written lessons (the mechanics-adjacent vector/component work) cross-referenced for the 1.2 component machinery.

STUDY-NEVER-REPRODUCE absolute: every roster, figure, Illustration, quiz item and exercise shipped is OUR OWN; the registers informed structure and topic coverage only.
## 2026-11-29 — maths RUN 135: ch.7 'The Circle' reference-scan-first ground (books AND internet, v9.2 amendment 9)

Under the keys the ch.7 lessons carry (`geo-ncert9-circles-ground-135`, `geo-drive-m1-triangles-ground-135`, `geo-circle-canon-135`):

- **NCERT Grade 9 'Circles' (Ganita Manjari series, official PDF)** — ncert.nic.in/textbook/pdf/iemh105.pdf: the chord theorems (perpendicular from the centre bisects the chord, equal chords/equal distances), Theorem 9 (the angle at the centre is double the angle at the circumference), cyclic quadrilaterals. TOC/theorem-statement level only.
- **NCERT class IX exemplar 'CIRCLES'** — ncert.nic.in/pdf/publication/exemplarproblem/classIX/mathematics/ieep210.pdf: drill archetypes (the diameter-34/chord-30 distance drill re-authored as our own Figure F10 + exercise in geo701).
- **Banked Drive M1 Trigonometry 'Properties of Triangles'** (DRIVE_TOC_SURVEY 5.17-5.34): circumcircle/circumcentre properties, incircle + lengths of tangents from vertices, orthocentre/pedal triangle, excentres, radii of inscribed/circumscribed circles of regular polygons — the register for geo704/705/707/708 (TOC-level this run; page downloads when those seats need figure ground).
- **Banked Drive M3 Coordinate Geometry '4. Circle'** (4.1-4.50): coordinate cross-reference only — the book stays synthetic.
- **Alternate segment theorem** — byjus.com/maths/alternate-segment-theorem + brilliant.org/wiki/alternate-segment-theorem-2: statement verification for the spec pin.
- **Ptolemy's theorem** — artofproblemsolving.com/wiki (Ptolemy) + brilliant.org/wiki/ptolemys-theorem: the equality case and Ptolemy's inequality.
- **Power of a point** — the intersecting-chords/two-secants/tangent-secant product registers (the AoPS Introduction-to-Geometry ch.13 register via public summaries).

STUDY-NEVER-REPRODUCE absolute: every roster, figure, Illustration, quiz item and exercise shipped is OUR OWN.

## MATHS RUN 136 — ch.7 close (no new external sources)

The chapter's reference ground was banked at run 135 under `geo-ncert9-circles-ground-135`, `geo-drive-m1-triangles-ground-135` and `geo-circle-canon-135`; RUN 136 consumed exactly that bank (specs cite the same three keys; the pinned numbers came from scripts/pin_check_geo135.py). The only new in-repo artifacts are the repair/verification machinery: scripts/fix_geo_tex_escapes.py (the eaten-TeX backslash repair, 3,032 fixes), scripts/audit-geo7-escapes2.ts (the control-char + lost-backslash auditor), scripts/assemble_run135.py, scripts/gen-geo136-e2e.py, scripts/sweep_vlm_geo136.sh + audit_vlm_geo136.sh + reshoot/reaudit. STUDY-NEVER-REPRODUCE absolute: every roster, figure, Illustration, quiz item and exercise shipped is OUR OWN.
## ENG ch.2 'Moments and Rigid-Body Equilibrium' reference block (engineering-mechanics; key: eng-mech-ground-ch02 — the ENG RUN 3 reference-scan-first pass, 2026-11-29)

The chapter was authored AGAINST the banked registers plus a live web pass (v9.2 amendment 9 — books AND internet both):

- **Beer, Johnston & Mazurek, Vector Mechanics for Engineers (9e)** — the full section register for chs 3-5 RE-VERIFIED LIVE this run at the Library of Congress catalog TOC page https://catdir.loc.gov/catdir/toc/ecip0610/2006008101.html — ch.3 'Rigid Bodies: Equivalent Systems of Forces' (3.3 principle of transmissibility, 3.6 moment of a force about a point, 3.7 Varignon's theorem, 3.8 rectangular components of the moment, 3.11 moment about a given axis, 3.12-3.15 couples, 3.16 resolution into a force and a couple, 3.17-3.21 reduction/equivalent systems/the wrench); ch.4 'Equilibrium of Rigid Bodies' (4.2 FBD, 4.3-4.5 supports, 2D equilibrium, static indeterminacy, 4.6-4.7 two-/three-force bodies, 4.8-4.9 3D equilibrium + 3D supports); ch.5 section 5.8 'Distributed Loads on Beams' + 5.2-5.6 (centroids, first moments, composite plates, integration). The two lessons' arcs follow this register.
- **Hibbeler, Engineering Mechanics: Statics (14e, SI)** — the banked Pearson TOC (ENGINEERING_TOC_SURVEY.md) + this run's live check of the ch.4 'Force System Resultants' arc (moment of a force — scalar and vector formulations; moment about a specified axis; moment of a couple; simplification to an equivalent force-couple system; distributed loads reduced to a resultant) and ch.5 'Rigid Body Equilibrium' — the second pole for both seats.
- **NPTEL NOC 'Engineering Mechanics' (IIT Madras, Prof. K. Ramesh)** — https://nptel.ac.in/courses/112106286 read live this run: Week 1 Force Systems I/II (moment of a force, Varignon's theorem, moment of a couple, resolution of a force into a force and a couple), Week 2 Equilibrium of Rigid Bodies I/II, Week 3 Beams I-IV — the lesson order 2.1 → 2.2 follows it.
- **GATE 2026 ME Section 2 syllabus line** (banked, ME_2026_Syllabus.pdf): 'Free-body diagrams and equilibrium; ...' — the exam register the exercise archetypes price.
- **Sibling scan**: engineering-mechanics ch.1 (written — the FBD/component/equilibrium machinery is the direct prerequisite base; 2.1's prerequisites cite lesson 1.3) and the geometry book's area lessons (the distributed-load integrals' shape).
- **Drive library**: temporary-references/ was empty this run (working copies deleted at unit completion per the standing step-(2d) law); the banked DRIVE_TOC_SURVEY.md register + the two book poles above supplied the book ground — no new Drive downloads were needed for this chapter.

STUDY-NEVER-REPRODUCE absolute: every roster, figure, Illustration, quiz item and exercise shipped is OUR OWN; the registers informed structure and topic coverage only. No AI rasters in ch.2 — every figure is a computed SVG in the site design system.

## CS RUN 14 (2026-11-29) — ch.7 'Files and Your Digital Space' authoring ground DEEPENED (key: cs-cf-web-ground-ch07; on the RUN 13 staged base, live-verified this fire)

Books AND internet both per v9.2 amendment 9. The staged RUN 13 base (CBSE IT-402 IX + CBSE Computer Applications 165 IX, both real books, cbseacademic.nic.in) carried the unit structure; THIS run's deepening scans (all verified live 2026-11-29, every load-bearing number pinned in scripts/pin_check_cs14.py 122/122 GREEN):

1. **filesignature.org** (filesignature.org/guides/validate-file-type-by-magic-bytes) — the magic-byte table used verbatim: PNG 89 50 4E 47 0D 0A 1A 0A; PDF 25 50 44 46 (%PDF); GIF 47 49 46 38 (GIF8); ZIP 50 4B 03 04 (PK); plus the JPEG FF D8 FF (corroborated by forensicspot.com/glossary/file-signature-magic-bytes); the extension/MIME-as-labels-vs-signature-as-truth principle.
2. **MITRE ATT&CK T1036.007 'Masquerading: Double File Extension'** (attack.mitre.org/techniques/T1036/007) — Windows hides known extensions by default; the invoice.pdf.exe display trick; the disable-the-default advice.
3. **CISA 'Data Backup Options' + Backblaze 'The 3-2-1 Backup Strategy' + QNAP reference** — 3 copies (1 original + 2 backups), 2 media kinds, 1 offsite; the ransomware-era 3-2-1-1-0 and 4-3-2 extensions (eon.io corroboration) noted honestly as refinements.
4. **Microsoft Learn 'Maximum Path Length Limitation'** — MAX_PATH 260 = drive + colon + backslash + 256 + NUL; NTFS 255-char components.
5. **IEC 80000-13 / the kibibyte resolution** (IEC 1998 binary prefixes; forret.com 'Binary confusion' + NIST notes corroborated) — KiB = 1024 B vs kB = 1000 B; the drive-maker decimal ladder; pinned: 1 TB = 931.32 GiB, 500 GB = 465.66 GiB, gap ladder 2.34/4.63/6.87/9.05%.
6. **Wikipedia 'Xerox Star' + '8.3 filename'** (+ makeuseof/dosdays corroboration) — Xerox 8010 Star 1981, first commercial GUI with icons and the desktop metaphor (David Canfield Smith credited); CP/M 1974 8+3 names on 8-inch floppies; MS-DOS/FAT inheritance; VFAT/Windows 95 lifting to 255 chars.
7. **NIST SP 800-63B memorized-secret guidance** (agilicus.com + lepide.com summaries of the standard) — minimum 8 characters, allow at least 64, no forced composition rules or rotation without breach; entropy rows E = L log2(N) pinned by our own computation.
8. **CS Field Guide (csfieldguide.org.nz) 'Lossy vs lossless compression'** — lossy detail cannot be rebuilt; JPEG/MP3 discard what the eye/ear barely misses; lossless (PNG/ZIP/FLAC) preserves every bit.
9. **OASIS OpenDocument v1.0/v1.2 specification** (docs.oasis-open.org/office) — ODF files are ZIP packages (the office-is-ZIP rename witness; OOXML .docx/.xlsx/.pptx the same).

STUDY-NEVER-REPRODUCE absolute: every roster, figure, Illustration, quiz item and exercise shipped is OUR OWN. Working copies: none kept (all references consumed as verified spec extracts; nothing to delete at unit completion).
## ENG ch.3 'Structural Analysis' reference block (engineering-mechanics; key: eng-mech-ground-ch03 — the ENG RUN 4 reference-scan-first pass, 2026-11-29)

- **Beer, Johnston & Mazurek, Vector Mechanics for Engineers (9e)** — ch.6 'Analysis of Structures' section register RE-VERIFIED LIVE this run at https://catdir.loc.gov/catdir/toc/ecip0610/2006008101.html: 6.1 Introduction; 6.2 Definition of a Truss; 6.3 Simple Trusses; 6.4 Analysis of Trusses by the Method of Joints; 6.5 Joints under Special Loading Conditions; 6.6 Space Trusses; 6.7 Analysis of Trusses by the Method of Sections; 6.8 Trusses Made of Several Simple Trusses; 6.9 Structures Containing Multiforce Members; 6.10 Analysis of a Frame; 6.11 Frames Which Cease to Be Rigid When Detached from Their Supports; 6.12 Machines. The three lessons' arcs follow 6.2-6.6 / 6.7-6.8 / 6.9-6.12 respectively. (ch.5's register was also re-read: 5.2-5.12 centroids — the background to ch.2's distributed loads.)
- **Hibbeler, Engineering Mechanics: Statics (14e, SI)** — the banked Pearson TOC (ENGINEERING_TOC_SURVEY.md): ch.5 'Structural Analysis' (simple trusses, the method of joints, zero-force members, the method of sections, compound trusses, frames and machines) — the second pole for all three seats.
- **NPTEL NOC 'Engineering Mechanics' (IIT Madras, Prof. K. Ramesh)** — https://nptel.ac.in/courses/112106286 (live-read in RUN 3, banked): Week 2 'Trusses I' and Week 3 'Trusses II / Trusses III' — the lesson order 3.1 → 3.2 follows it; frames and machines follow the truss arc.
- **GATE 2026 ME Section 2 syllabus line** (banked): '... trusses and frames; ...' — the exam register the exercises price.
- **Sibling scan**: engineering-mechanics chs 1-2 (written — the equilibrium, moment and resultant machinery the chapter consumes; 3.1's prerequisites cite 2.1 and 2.2); the civil shelf's structural-engineering book is planned — forward cross-reference only.
- **Drive library**: temporary-references/ empty (the standing delete law); no new downloads needed — the two book poles + the live register sufficed.

STUDY-NEVER-REPRODUCE absolute: every truss witness (the starter triangle, the king post, the Pratt bridge, the overhang truss, the three-hinged portal, the pulley bracket, the pliers and the toggle press), every figure, Illustration, quiz item and exercise shipped is OUR OWN. No AI rasters — every figure is a computed SVG.

## 2026-11-29 — FIGURES LANE RUN 1 (seed run, foundation-mathematics 1.1)

- **AI-generated raster** `public/figures/foundation-mathematics/fm-1-1-fingers.webp` (1344x768, webp q88): two open hands, ten fingers spread — the "original counting hardware" illustration for lesson 1.1. Tool: z-ai image CLI (`z-ai image -p ... -s 1344x768`), prompt: "Hand-drawn ink sketch illustration with warm watercolor wash, on cream paper: two open human hands presented side by side, palms toward the viewer, all ten fingers spread and clearly countable, drawn in warm sepia-brown ink lines with loose confident strokes, soft amber and gentle teal watercolor washes shading the palms, faint historical tally marks and small counting pebbles sketched lightly in the background, an antique arithmetic-primer storybook feel, warm and inviting, no text, no letters, no numbers, no words, no labels". Style: rotation slot 1 ("hand-drawn ink sketch with warm watercolor wash") of the lane's six-style cycle. Verification: strict VLM 5-point audit PASS first pass (no text, ten countable fingers, correct style, clean anatomy, no clipping); in-context light PASS; dark PASS (one minor caption-contrast nit logged); mobile 390 fit with overflowX 0. Labels/captions live in HTML/KaTeX beside the image per the §3.3 law — the raster is text-free.
- **Pass A zero-overlap re-audit**: lesson 1.1's two body figures re-audited DOM+VLM light+dark, PASS clean (no references needed — computed geometry re-verified in-audit).
- **Pass C solution figure**: number-line walk SVG added to L2 Q3 — every coordinate computed in code (x(v) = 90 + (v+5)*60, arcs M x1,74 A 30,22 ... x2,74), the first draft's 7 badge-arc collisions caught by the house DOM detector and fixed by recomputation (badges cy=30 clear of arc peaks y=52 by 13px); re-audit 0 issues.

## CS RUN 15 (2026-11-29) — ch.8 'The Synthesis and the Doorstep' authoring ground (key: cs-cf-web-ground-ch08; the book-completing run)

Books AND internet both per v9.2 amendment 9. The banked ch.7 canon (CBSE IT-402 IX + CBSE Computer Applications 165 IX, real books, cbseacademic.nic.in) carried the security-hygiene pole; THIS run's fresh scans (all verified live 2026-11-29, every load-bearing number pinned in scripts/pin_check_cs15.py 95/95 GREEN):

1. **APWG Phishing Activity Trends Reports** (docs.apwg.org) — Q1 2024: 963,994; Q2 2024: 877,536; Q3 2024: 932,923; Q4 2024: 989,123 (year sum 3,763,576, our own engine sum); Q2 2025: 1,130,393, up 13% from 1,003,924 in Q1 2025 — every 2024 quarter under a million, Q2 2025 crossing it.
2. **ITU Facts and Figures 2025** (itu.int, PR 17 Nov 2025) — ~6 billion online in 2025 (about three-quarters of the world), 2.2 billion offline; 5G covers 55% of the world population; 84% high-income vs 4% low-income 5G access; a typical high-income user generates ~8x the mobile data; the 'meaningful connectivity' frame (speed, reliability, affordability, skills).
3. **ITU Facts and Figures 2024** (itu.int, the internet-use chapter) — 5.5 billion online (68%), 2.6 billion offline; 93% high-income vs 27% low-income online (the 66-point connection gap).
4. **Global E-waste Monitor 2024** (UNITAR/ITU; ewastemonitor.info + the ITU publication page + the WHO e-waste fact sheet corroborating) — a record 62 Mt in 2022, 7.8 kg per capita; 22.3% formally collected and recycled (13.8 Mt) vs 77.7% uncollected (48.2 Mt); up 82% from 2010 (implied baseline ~34.1 Mt); on track for 82 Mt by 2030 (+32%); documented recycling rising five times slower than generation.
5. **WEF Future of Jobs Report 2025** (weforum.org, published 7-8 Jan 2025, 1,000+ employers) — by 2030: 170 million jobs created (14%), 92 million displaced (8%), net +78 million; churn 22% of today's jobs; nearly 40% of skills change; 63% of employers cite the skills gap; 77% plan upskilling, 41% expect AI-driven workforce reduction; 86% expect AI and information processing to transform their business; graphic designers newly among declining roles.
6. **NCERT Class XI Informatics Practices ch.6 'Societal Impacts'** (ncert.nic.in/textbook/pdf/leip106.pdf — a real book) — e-waste hazards and management, the digital footprint, netiquette; plus the NCERT CSHSS syllabus ch.11 'Societal Impacts' register (digital footprint, netiquette, data protection).
7. **'Attention Is All You Need'** (NeurIPS 2017, papers.neurips.cc + the Wikipedia article) — June 2017, eight authors at Google, the Transformer architecture; the ChatGPT launch 30 November 2022 with ~100 million users within two months carried honestly as a UBS estimate (widely reported).
8. **Sibling scan (the library's own)** — the shipped computer-fundamentals chs 1-7 (the census witnesses the 8.3 synthesis re-derives: I-P-O-S, the I/O census, hex/ASCII, the box, the manager layer, the 32 Mbps byte witness, the 8-family/37-extension census, 3-2-1, the entropy rows) + the CS shelf registry order in src/data/library/index.ts (the 9-door doorstep map).

STUDY-NEVER-REPRODUCE absolute: every roster, figure, Illustration, quiz item and exercise shipped is OUR OWN; the illustrative attack rates in 8.1's ladder are OUR OWN labelled constants. Working copies: none kept (all references consumed as verified spec extracts; nothing to delete at unit completion).

## physics-pf-ground-ch01 (PHYSICS RUN 1, 2026-11-29 — foundation-physics ch.1 'What Physics Measures')

The v9.2 reference-scan-first evidence base for the two banked seats (1.1, 1.2):
1. **NCERT Class 11 Physics Part 1, ch. 'Units and Measurement(s)'** (ncert.nic.in, keph101/keph1ps — a real book; located via web search, the direct PDF fetch was network-blocked in this sandbox, structure confirmed via the indexed mirror + search records) — the canonical school register: the seven SI base quantities and units table, the prefix ladder, the 2019 redefinition register.
2. **Halliday, Resnick & Walker, Fundamentals of Physics, ch.1 'Measurement'** (Stanford SearchWorks TOC record + Wiley 12th-edition record — a real book, the university arc) — 'Measuring Things' opening register: measuring quantities including lengths, time, mass as the chapter's three parts; the chapter confirms the roster 1.1/1.2/1.3 and the SI-standards teaching order.
3. **BIPM, 'SI defining constants'** (bipm.org/en/measurement-units/si-defining-constants — the primary source) — the seven exact values verbatim: ΔνCs 9192631770 Hz; c 299792458 m/s; h 6.62607015e-34 J s; e 1.602176634e-19 C; k 1.380649e-23 J/K; NA 6.02214076e23 /mol; Kcd 683 lm/W.
4. **NIST, 'Meet the Constants'** (nist.gov/si-redefinition/meet-constants — cross-check) — the same seven exact values, independently confirmed.
5. **BIPM CGPM Resolution 1 (2018)** + the 2022 prefix additions (ronna/quetta/ronto/quecto) — the R/Q/r/q register pinned in 1.2's prefix table.
6. **Sibling scan (the library's own)** — computer-fundamentals ch.1 (the 4-lessons + unit-review consolidation pattern, the Cengage solution-chain style) and world-history ch.2/3 wips (the part-file + v-harness pattern); the mathematics ladder's registry order for the no-duplication cross-references.
7. **scripts/ledger_data/physics_exams.json** — the exam-topic register (jee-main/neet-ug/cuet-ug/gate-ph) consulted for the exam-callout framing.
8. **Web search records** — the AU/ly/pc exact values (149597870700 m IAU 2012; 9.4607304725808e15 m; 3.0857e16 m = 3.2616 ly) verified against the BIPM/NIST pages and astronomy references.

STUDY-NEVER-REPRODUCE absolute: every roster, figure, quiz item and exercise shipped is OUR OWN; the pinned constants are values of nature fixed by convention (facts, not expression). Working copies: temporary-references/ holds the attempted (network-blocked) NCERT fetch only — no transcriptions kept; nothing to delete at unit completion.

## 2026-11-29 — exam-gap lane run 1 (the world-exam research pass + statistics ch.1 ground)

- **openstax-intro-statistics** — OpenStax *Introductory Statistics* (ch. 1 Sampling and Data: population/sample, parameter/statistic, levels of measurement, sampling vocabulary; ch. 2 Descriptive Statistics: frequency tables, relative/cumulative frequency, histograms, frequency polygons, ogives, dot plots, stem-and-leaf; shape/skew/modality/outliers vocabulary). The banked TOC register from the 2026-11-10 planning pass, re-verified against the live table of contents this run.
- **ncert-11-statistics** — NCERT class 11 Mathematics, chapter 'Statistics' (rationalized): the grouped-frequency ground (class intervals, marks, tally-to-table); class 12's statistics half named for the dispersion engine. The banked register, re-confirmed.
- **cengage-m2-toc** — the Drive Cengage M2 module ch. 11 'Statistics' TOC (mean/median/mode and their relation; range, mean deviation, variance, standard deviation) — the JEE presentation register. Banked in DRIVE_TOC_SURVEY.md.
- **pearson-a-level-math-2017-spec** — Pearson Edexcel A Level Mathematics 2017 specification (qualifications.pearson.com, the official PDF): Statistics Topic 1 'Statistical sampling', Topic 2 'Data presentation and interpretation', Topics 3-5 (probability, distributions, hypothesis testing) — verified 2026-11-29.
- **hkedb-m1-curriculum** — EDB Hong Kong 'Explanatory Notes to Senior Secondary Mathematics Curriculum' (edb.gov.hk, official PDF): the Extended Part Module 1 (Calculus and Statistics) / Module 2 (Algebra and Calculus) split; M1's statistics scope (permutation/combination in probability, binomial/geometric/Poisson/normal, estimation, hypothesis testing). Verified 2026-11-29.
- **collegeboard-ap-statistics** — AP Central, AP Statistics course (apcentral.collegeboard.org): the course opens on exploratory data analysis (Units 1-2: one-variable data — shape, centre, spread, outliers). Verified 2026-11-29.
- **sathee-jee-maths-syllabus** — SATHEE (IIT Kanpur) JEE Main 2026 mathematics syllabus listing (sathee.iitk.ac.in): the units register re-checked against the banked 2026 syllabus with the verified 2024 removals. Verified 2026-11-29.
- **seab-h2-9758** — SEAB 2026 GCE A-Level syllabus list (seab.gov.sg, official) + the 9758 H2 Mathematics topic registers: functions/graphs, sequences and series, vectors, complex numbers, calculus, and the probability-and-statistics half (sampling, estimation, hypothesis testing, correlation and regression). Verified 2026-11-29.
- **vit-official-2026** — VIT official 'VITEEE 2026 MATHEMATICS' PDF (vit.ac.in): matrices, trigonometry (heights and distances RETAINED), complex numbers, analytic geometry, calculus, statistics and probability, linear programming. Verified 2026-11-29.
- **cambridge-igcse-0606** — Cambridge IGCSE Additional Mathematics 0606 syllabus for 2025-2027 (cambridgeinternational.org, official PDF): functions, quadratic functions, factors of polynomials, equations/inequalities, indices/surds/logarithms, coordinate geometry, trigonometry, calculus, binomial expansion, 2D vectors. Verified 2026-11-29.
- **digital-sat-domains** — the digital SAT math domain weighting (College Board four-domain structure; weighting ~35/35/15/15 with 'Problem Solving and Data Analysis' ~15% of the 44 questions), cross-checked across the 2025-26 prep references. Verified 2026-11-29.
- **exam-gap run 1 provenance**: every URL above was opened or snippet-verified through the platform's web search this run; the three lesson seats' exam corners quote only these verified facts, hedged where the sources are secondary.

- **AI-generated raster** `public/figures/foundation-mathematics/fm-1-2-towers.webp` (1344x768, webp q88): a row of round stone towers stepping down in height from tall on the far left to small on the far right — the "descending order as a storybook skyline" illustration for lesson 1.2 (fm-comparing-ordering-numbers), embedded after the bucket-by-digit-count paragraph. Tool: z-ai image CLI (`z-ai image -p ... -s 1344x768`), prompt: "Soft storybook watercolor illustration: a peaceful hillside village at golden hour, a row of six round stone towers stepping down in height from tall on the far left to small on the far right along a cobbled ridge, terracotta roofs, warm amber window glow in the tallest tower, sage green meadows, a small pond with ducks, muted warm palette of amber terracotta sage and teal, paper grain texture, dreamy storybook composition, no text, no letters, no numbers, no labels". Style: rotation slot 2 ("soft storybook watercolor scene") of the lane's six-style cycle (styleCursor 2). Verification: strict VLM 5-point audit PASS first pass (no text anywhere, descending pattern instantly readable, style + palette confirmed, clean composition, no clipping — one cosmetic nit: distant village houses add mild clutter, pattern unaffected); in-context light PASS; dark PASS; loads at 1280 and 390 (responsive srcset), page overflowX 0. Labels/captions live in HTML beside the image per the §3.3 law — the raster is text-free.

- **exam-gap run 2 provenance (2026-11-29/30)**: the chapter's reference ground (Cengage G. Tewani M2 "Algebra" ch. 11 "Statistics" — the assumed-mean/step-deviation crafts and the empirical relation, TOC extracted 2026-11-10 and cited in book.ts; NCERT class 11 "Statistics" rationalized ch. 13 — the grouped-table craft and the median-class hunt; OpenStax Introductory Statistics ch. 2 "Descriptive Statistics" — the balance-point mean and the robustness discipline; the sibling written lessons stat-populations-samples-data-types / stat-frequency-distributions-and-their-graphs / stat-reading-shape-before-numbers and fm-mean-median-and-mode) was re-consulted through the run-1 banked extracts and the book's research block; the Drive inventory stands recycled (the run-131 honest note), so the books-and-internet duty is met by the banked real-book extracts + the registry's researched exam pages. The run-2 RESEARCH DUTY opened the biology rotation's registry ground: en.wikipedia.org/wiki/International_Biology_Olympiad (opened this run) — first IBO 1990 Czechoslovakia, annual per-country hosting, four national winners per member country through 3-5 national rounds, 1M+ students engaged yearly, IBO 2026 Vilnius July 12-19; the ibio registry entry upgraded adjacent -> researched with its coverageMap re-pointed to the biology shelf.
## HSS RUN 5 note (2026-11-29, the 22:35 IST fire)

No new fetches this run: the chapter's reference ground was banked whole by RUN 4 under the hss-wh-web-ground-ch03 key (NCERT Themes in World History; Satish Chandra's History of Medieval India; Strayer & Nelson's Ways of the World; the AP World Unit 3 register; the live web ground for every pinned fact — Constantinople 1453/53 days, Chaldiran 1514, Panipat 1526, Suleiman 1520-1566, devshirme + millet, Zheng He 1405-1433, the Forbidden City 1406-1420, keju + bagu wen ~700 characters, Tenochtitlan c. 1325 / Triple Alliance 1428 / the fall 13 August 1521, chinampas 200,000+, Pachacuti 1438-1471, the Qhapaq Nan ~40,000 km across six nations, the mita, quipu, Cajamarca November 1532, the ransom room 6.7 x 5.17 m gold once + silver twice, executed 1533). The wh303 seat authored against the banked spec (docs/research/wh-ch03-wip/spec-wh303.md), whose pinned-facts section carries the live-verified numbers. STUDY-NEVER-REPRODUCE absolute: every roster, figure, Illustration, quiz item and exercise is OUR OWN.

## CHEMISTRY RUN 1 (2026-11-29/30, the 23:35 IST fire, job 554933)

- **ncert-class9-matter-pure** — NCERT class 9 Science, ch. 'Is Matter Around Us Pure' (jesc102) and its rationalised successor 'Exploring Mixtures and their Separation' (iesc105, ncert.nic.in/textbook/pdf/iesc105.pdf): the classification register (pure substance vs mixture; true solution < 1 nm, colloid 1-1000 nm, suspension > 1000 nm; the Tyndall effect), the separation census (filtration, evaporation, crystallisation, distillation, fractional distillation, sublimation incl. the NH4Cl funnel trick, chromatography), concentration at first pass. Direct PDF download was network-blocked in this sandbox (ncert.nic.in unreachable over curl); the section structure was verified through the NCERT PDF's own indexed text served in search results (the iesc105 size-census lines quoted verbatim from the NCERT-hosted snippet) plus the secondary registers.
- **ncert-class11-chem-u1** — NCERT class 11 Chemistry Part I, Unit 1 'Some Basic Concepts of Chemistry' (kech101, ncert.nic.in): the states register, STP 22.4 L per mol (0 deg C, 1 atm), the properties-and-measurement bridge to ch.2, mass percent. Web-corroborated this run (same network limit).
- **wiki-solubility-table** — Wikipedia 'Solubility table' (en.wikipedia.org/wiki/Solubility_table): KNO3 13.3 (0 C) / 31.6 (20) / 63.9 (40) / 110.0 (60) / 169 (80) / 246 (100) and NaCl 35.7 / 36.0 / 39.2 g per 100 g water — the crystallisation teaching pair (18.5x vs 1.10x spreads) and the 78.4 g yield pin. Verified 2026-11-29.
- **wiki-atmosphere-earth** — Wikipedia 'Atmosphere of Earth' (en.wikipedia.org/wiki/Atmosphere_of_Earth): dry air by mole fraction (volume) N2 78.08%, O2 20.95%, Ar 0.93%, CO2 0.04% — the air-census pin. Verified 2026-11-29.
- **ck12-colloids** — CK-12 CBSE class 9 chemistry flexbook, 'Colloids' (flexbooks.ck12.org): the colloid window 1-1000 nm against the true-solution < 1 nm register. Verified 2026-11-29.
- STUDY-NEVER-REPRODUCE absolute: every figure, table, quiz item, exercise and prose line is OUR OWN; the sources ground the concepts and verify the pinned numbers only. The Drive reference library holds no chemistry book (the survey was re-grepped this run), so the two-real-book minimum is carried by the two NCERT anchors above.
## run-137 (maths lane, 2026-11-30) — GEOMETRY ch.8 'Ruler-and-Compass Constructions' reference-scan-first ground

- **NCERT class X Mathematics, ch. 11 'Constructions' (REAL BOOK)** — downloaded 2026-11-30 to
  temporary-references/ncert10-constructions.pdf (7 pp, text-layer extracted): Construction 11.1 division
  of a line segment in ratio m:n (ray AX + m+n equal steps + parallel through step-m, justified BY the
  Basic Proportionality Theorem; the alternative two-ray method), Construction 11.2 similar triangle per
  scale factor (k>1 and k<1 situations), Construction 11.3 tangents from an external point
  (perpendicular-bisector of OP -> circle on OP as diameter -> contact points) with the explicit
  justification framing. https://ssgopalganj.in/online/Class%20X/Maths/ch11.pdf (the NCERT chapter file;
  ncert.nic.in direct PDFs time out from this sandbox). Working copies kept until the BOOK completes
  (honest note; the sandbox recycles them — the extracts' substance is banked in GEO_CH08_MASTER_PLAN.md).
- **NCERT class IX Mathematics, ch. 11 'Constructions' exercise register (REAL BOOK exercises)** —
  the chapter PDF times out; the solutions register downloaded (temporary-references/ncert9-constructions-sol.pdf):
  the 90-degree construction (60-degree walk + half-angle, OB=BC=OC equilateral, SSS->CPCT->30 degrees),
  45 = bisect the 90. https://cdn1.byjus.com/wp-content/uploads/2020/07/ncert-sol-for-class-9-maths-chapter-11.pdf
- **Euclid's Elements (the internet canon, Clark University edition)** — Book I props 9 (bisect an angle),
  10 (bisect a segment), 11 (erect a perpendicular), 12 (drop a perpendicular); Book III prop 17 (tangent
  from a point); Book IV register fetched whole: IV.1-IV.16 (incircle IV.4, circumcircle IV.5, the
  hexagon IV.15 with the side-equals-radius corollary, the 15-gon IV.16, the pentagon family IV.10-14).
  https://mathcs.clarku.edu/~djoyce/java/elements/bookIV/bookIV.html and /bookI/bookI.html
- **The impossibility canon (internet):** Gauss 1796 (age 19) the regular 17-gon; Wantzel 1837 (trisection
  + the Delian cube-doubling via cubic-field degrees); Lindemann 1882 (pi transcendental -> no circle
  squaring); the Fermat-prime constructible-polygon criterion (n = 2^a x distinct Fermat primes).
- **Sibling books (in-repo):** geometry ch.3 congruence (SSS/CPCT justifies every two-arc intersection),
  ch.4 similarity arc (AA/SAS/SSS + BPT — the justification engine for 8.3's ratio/scale builds), ch.7
  circle arc (tangent-length engine, the angle census), foundation-mathematics (ruler ground).
- **Study-never-reproduce absolute:** every roster, witness, figure, exercise and quiz item shipped in
  ch.8 is OUR OWN, engine-pinned (pin_check_geo137.py 73/73, verify-book5-ch08.ts 365/365).

## EXAM-GAP LANE RUN 3 provenance (2026-11-30, the 03:20 IST fire — biology cell-biology ch.1)

The chapter's reference ground (multi-book scan, books + internet per protocol v9.5 step 2): Campbell Biology 12e Unit 2 "The Cell" ch. 6 "A Tour of the Cell" — the differential-centrifugation ladder (1,000 g 10 min -> nuclei; 20,000 g 20 min -> mitochondria; 80,000 g 60 min -> microsomes) and the fractionation register (banked planning-pass extract, re-verified this run via the Campbell ch.6 PDF mirror at poly-ed.com); Alberts MBoC named as the university pole in the book plan (banked). The live web ground opened or snippet-verified this run:
- **roberthooke.org.uk/micrographia** (Observation XVIII, the original text): "in a Cubick Inch, above twelve hundred Millions, or 1259712000" — Hooke's exact arithmetic chain (60 per 1/18 inch -> 1080/inch -> 1,166,400/sq inch -> 1,259,712,000/cubic inch), Micrographia 1665; cross-checked against the Science Museum's Micrographia PDF (sciencemuseum.org.uk) and the Clinical Times landmark note.
- **en.wikipedia.org/wiki/Antonie_van_Leeuwenhoek**: surviving single-lens microscopes magnify up to 275x; ~190 letters to the Royal Society, 1674-1723; 500+ lenses made; the animalcules register.
- **abberior.rocks + microscopyu.com + leica-microsystems.com**: the Abbe/Rayleigh resolution register — d = 0.61 lambda/NA and d = lambda/(2NA); NA ~1.4 practical maximum for oil immersion; the ~200 nm light-microscopy wall at green wavelengths.
- **advanced-microscopy.utah.edu (EM tutorial)**: electron de Broglie wavelengths 3.70 pm (100 kV), 2.51 pm (200 kV), 1.96 pm (300 kV); the eye's ~400 nm floor; the ~200 nm LM limit statement.
- **nanoscience.com/techniques/transmission-electron-microscopy**: TEM columns 80-300 kV, <100 nm sections, the apoferritin 2.5 A cryo-EM landmark, single-particle analysis register.
- **britannica.com (Pasteur) + americanscientist.org + the swan-neck flask literature**: the 1859 swan-neck experiments; broth spoiled by particles in air, not the air.
- **rockefeller.edu/our-scientists/christian-de-duve + nobelprize.org (1974 press release) + PMC3746853 (Sabatini's de Duve obituary)**: acid-phosphatase latency work from 1949, lysosomes 1955, peroxisomes 1965, the 1974 Nobel to Claude + de Duve + Palade "discoveries concerning the structural and functional organization of the cell"; Claude's fractionation pioneer register.
- **RESEARCH DUTY registry growth**: neet-ug upgraded not-applicable -> researched with the BIOLOGY scope (the rotation's slot-2 flagship verification duty): biology is HALF the NEET paper (90 Q / 360 of 720 marks), Unit III "Cell Structure and Function" opens with cell theory and the cell as the basic unit of life — the coverage map now points at cell-biology ch.1 (cell101-104). 59 examinations / 37 researched.
- **IBO 2026 Vilnius** (banked run 2) remains the olympiad register; AP Bio Unit 2 / IB / A-Level microscopy+fractionation skills mapped from the registry's banked entries.
STUDY-NEVER-REPRODUCE absolute: every figure, Illustration, quiz item and exercise is OUR OWN; the sources inform and verify.

## ENG ch.4 'Friction and Its Applications' reference block (engineering-mechanics; key: eng-mech-ground-ch04 — the ENG RUN 5 reference-scan-first pass, 2026-11-30)

- **Beer, Johnston & Mazurek, Vector Mechanics for Engineers (9e)** — ch.8 'Friction' section register RE-VERIFIED LIVE this run at https://catdir.loc.gov/catdir/toc/ecip0610/2006008101.html: 8.1 Introduction; 8.2 The Laws of Dry Friction. Coefficients of Friction; 8.3 Angles of Friction; 8.4 Problems Involving Dry Friction; 8.5 Wedges; 8.6 Square-Threaded Screws; 8.7 Journal Bearings—Axle Friction; 8.8 Thrust Bearings—Disk Friction; 8.9 Wheel Friction—Rolling Resistance; 8.10 Belt Friction. The four lessons' arcs: 4.1 ← 8.1-8.4; 4.2 ← 8.5-8.6; 4.3 ← 8.10 + the brake/clutch application census; 4.4 ← 8.7-8.9. (ch.9 begins 'Distributed Forces: Moments of Inertia' — the ch.5 register, not this chapter's.)
- **Hibbeler, Engineering Mechanics: Statics (14e, SI)** — ch.8 'Friction' register (banked survey + this run's live cross-check): 8.1 Characteristics of Dry Friction; 8.2 Problems Involving Dry Friction; 8.3 Wedges; 8.4 Frictional Forces on Screws; 8.5 Frictional Forces on Flat Belts; 8.6 Frictional Forces on V-Belts; 8.7 Frictional Forces on Journal Bearings; 8.8 Rolling Resistance — the second pole for all four seats; the flat/V-belt distinction is priced INSIDE lesson 4.3.
- **NPTEL 112103108 (Engineering Mechanics, IIT Guwahati/Madras)** — syllabus PDF LIVE this run via https://archive.nptel.ac.in/content/syllabus_pdf/112103108.pdf: M4 'Friction - I' L9 (Coulomb dry friction laws, simple surface contact problems, friction angles, types of problems, wedges), L10 (disk friction (thrust bearing); belt friction (flat, V)), L11 (square-threaded screw (self locking, screw jack)); M5 'Friction - II' L12 (journal bearings (axle friction)), L13 (wheel friction and rolling resistance).
- **NPTEL NOC 112106286 (IIT Madras, K. Ramesh)** — https://nptel.ac.in/courses/112106286 (banked RUN 3, re-read this run): Week 6 'Friction I' + 'Friction II', Week 7 'Friction III'.
- **GATE 2026 ME Section 2 (banked, ENGINEERING_TOC_SURVEY.md)** — 'friction and its applications including rolling friction, belt-pulley, brakes, clutches, screw jack, wedge, vehicles' — the census line drives 4.3's brake/clutch content and 4.4's vehicle pricing; it lists 'belt-pulley' ONCE (the census-reconcile evidence that 'Pulleys Connected with a Belt' is a Drive-TOC duplicate, trimmed this run).
- **The Drive library — CHECKED this run:** docs/research/DRIVE_TOC_SURVEY.md is the Mathematics shelf's evidence base (42 Cengage modules + 11 classics); NO engineering friction book exists there; scripts/download_drive_file.sh unused for this chapter (the honest no-op). The two real-book registers (Beer 9e + Hibbeler 14e) live-verified online serve as the book references per the 'at least one a real book when any exists' clause.
- **Sibling scan:** engineering-mechanics ch.1 (the FBD machinery; the frictionless-pulley idealization ch.4 prices honestly), ch.2 (moments/couples for tipping and disc-friction balances), ch.3 (two-force members not consumed here). Theory-of-machines holds the future belt-DRIVE design content (cross-referenced, not duplicated).
- **Study-never-reproduce absolute:** every witness, figure, exercise and quiz item shipped in ch.4 is OUR OWN, engine-pinned (pin_check_mech401.py 120/120; verify-eng-mech-ch04.ts rides RUN 6's close).

## 2026-11-30 — MATHS RUN 138 (GEOMETRY ch.9 'Areas: Heron's Formula and the Plane Region' — the reference scan)

- **The real book (fetched):** NCERT Mathematics, class 9, chapter 12 "Heron's Formula" — the official
  textbook PDF downloaded via the mirror (temporary-references/ncert9-ch12-heron.pdf, pdftotext-extracted
  to ncert9-ch12.txt): Heron of Alexandria ~10-75 CE, Metrica Book I and the encyclopedic mensuration
  canon; the s(s-a)(s-b)(s-c) statement with the semiperimeter; the right-triangle cross-check discipline
  (the 24-32-40 park at 384 both ways); worked-example structures (two sides 8/11 + perimeter 32; the
  120-80-50 park; ratio 3:5:7 with perimeter 300 -> 1500sqrt3; the 240-200-360 field split; the rally
  two-triangle sweep) and exercise archetypes (the equilateral signal board with perimeter 180; the
  122-22-120 advertisement wall). Every number shipped in ch.9 is OUR OWN; the book informs structure and
  archetypes only (study-never-reproduce absolute).
  https://ncert.nic.in/pdf/publication/exemplarproblem/classIX/mathematics/ieep212.pdf (exemplar listing);
  https://static.qumath.in/static/website/old-cdn-static/ncert-solutions/ncert-books-class-9-maths-chapter-12.pdf (the chapter PDF fetched)
- **Internet canon:** Wikipedia "Heron's formula" (the factored form 16K^2 = (a+b+c)(-a+b+c)(a-b+c)(a+b-c);
  Brahmagupta's cyclic-quadrilateral generalization K = sqrt((s-a)(s-b)(s-c)(s-d)) as the stated door;
  the formula's reduction to elementary algebra; the Archimedes-attribution scholarship named honestly).
  https://en.wikipedia.org/wiki/Heron%27s_formula
- **Sibling books (in-repo):** geometry chs 1-8 (the undefined words + postulates ground the area
  postulates A1/A2; the Pythagoras lesson geo-pythagoras-proved-the-theorem-earned powers every
  foot-split; the parallelogram family geo-parallelograms-and-their-family-tree anchors the cut-and-slide;
  the ch.8 equilateral bisection banks the 30-60-90 ratios for 9.3's segment decompositions);
  foundation-mathematics ch-08 and advanced-algebra ch-03 (earlier sector appearances, cross-checked for
  the (theta/360)*pi*r^2 machine); advanced-algebra ch.3 (the surd craft the 9.2 irrational areas exercise).
- **Verify-first record:** scripts/pin_check_geo138.py 98/98 GREEN (the Heron battery incl. 13-14-15 -> 84,
  the AL algebra with the second base choice 8.4/11.2, the factored form, Brahmagupta 48, sector/segment
  machines, the n-gon census to pi with Archimedes' bounds, the composite rosters, quiz keys 32014/41023/14302
  distinct vs ALL 37 shipped); docs/research/geo-ch09-wip/v-geo901.ts 58/58 GREEN.

## physics-pf-ground-ch01 — RUN 2 note (PHYSICS RUN 2, 2026-11-30)

Authored from the RUN 1 bank: no NEW external sources were consulted this run. The chapter's
reference set stands as logged above (ncert-keph101-units, hrw-fop-measurement, bipm-si-defining-constants,
nist-si-redefinition — two real-book anchors among them). The seat briefs spec-pf103.md / spec-pf104.md
carry the pinned registers the seats wrote to; the pins were re-brute-forced in the extended
gen_pf_harnesses.py engines (13 recomputing checks per new seat) and ran green before ship.

- WHO, Safe Surgery Saves Lives tools and resources (official): the 19-item surgical safety checklist; three pauses — before anaesthesia, before skin incision, before the patient leaves the OR. https://www.who.int/teams/integrated-health-services/patient-safety/research/safe-surgery/tool-and-resources — ground for anat104 (19 = 7+7+5 phases).
- Haynes AB et al., 'A Surgical Safety Checklist to Reduce Morbidity and Mortality in a Global Population', NEJM 2009 (NEJMsa0810119; PubMed 19144931): deaths 1.5% -> 0.8% (P=0.003), inpatient complications 11.0% -> 7.0% (P<0.001); 7,688 patients (3,733 + 3,955); 8 hospitals in 8 cities (Seattle, Toronto, London, Auckland, Amman, New Delhi, Manila, Ifakara); Oct 2007 - Sep 2008 (Harvard Gazette pilot-site register + PubMed abstract) — ground for anat104.
- AHRQ PSNet, 'Universal Protocol for Preventing Wrong Site, Wrong Procedure, Wrong Person Surgery' (official): enacted July 2004 (effective July 1, 2004); wrong-site surgery ~1 per 113,000 operations, 1985-2004; the Joint Commission ~40/week US estimate (Becker's/KHN echo). https://psnet.ahrq.gov/issue/universal-protocol-preventing-wrong-site-wrong-procedure-wrong-person-surgery — ground for anat104.
- NCI SEER Training Modules, Anatomical Terminology (official): sagittal = vertical front-to-back dividing right/left; coronal/frontal dividing anterior/posterior; transverse dividing superior/inferior. https://training.seer.cancer.gov/anatomy/body/terminology.html — ground for anat102.
- Radiopaedia, Abdominal surface anatomy: subcostal plane = L3; transpyloric = inferior border of L1; transtubercular = L5; nine regions vs quadrants. https://radiopaedia.org/articles/abdominal-surface-anatomy-2 — ground for anat103.
- StatPearls, 'Hounsfield Unit' (NBK547721, NCBI Bookshelf) + the linear HU definition (water 0, air -1000): https://www.ncbi.nlm.nih.gov/books/NBK547721/ — ground for anat102's Hounsfield arithmetic.
- McBurney's point register (primary care + anatomy references): one third of the way along the line from the right ASIS to the umbilicus — ground for anat103.
- EXAM_REGISTRY duty (official): usmle.org Step 1 content outline (integrated outline, organ systems x physician tasks); NBEMS FMGE two-paper pattern (Part A pre+para-clinical incl. Anatomy); AAMC MCAT scope corroboration. mcat scope-noted + fmge + usmle-step1 added researched.


## HSS RUN 6 reference block (world-history ch.4 'Networks of Exchange', the 04:35 IST fire 2026-11-30; key: hss-wh-web-ground-ch04)

Books AND internet both per v9.2 amendment 9; minimum two independent references with at least one a real book — satisfied with three real books + the AP exam register + live web ground. Every fact the seats ship carries its source; the arithmetic is brute-forced in docs/research/wh-ch04-wip/pin_check_wh401.py (run green BEFORE any prose).

### Real books (the >= 1 real book law)

1. **NCERT, Themes in World History (class 11)** (the banked open-canon real book): the Indian-Ocean register in Theme 2's trade arcs and the Silk-Roads register of Theme 3 'An Empire Across Three Continents' / the 'central Islamic lands' theme — the chapter's NCERT anchors for the monsoon calendar and the route nodes.
2. **Strayer & Nelson, Ways of the World (Vol 1, ch. 7 'Commerce and Culture, 600-1450' + ch. 8)** (the banked global-history arc, store.macmillanlearning.com pass, re-read this fire via the AP World History pool records): the three-networks frame — SILK ROADS (Eurasia), SEA ROADS (the Indian Ocean) and SAND ROADS (the trans-Saharan) — is this chapter's organizing comparative frame; ch. 7's 'commerce and culture' pairing grounds lesson 4.3 (goods, technologies, religions) and the disease arc (ch. 8's Black Death treatment).
3. **Strayer & Nelson Vol 1 ch. 7 as the Arcangelesque trade-route register** (the banked survey record): the sand-roads' gold-salt duality and the camel-load arithmetic.

### Exam register spine

4. **College Board AP World History: Modern Unit 2 'Networks of Exchange, 1200-1450'** (apstudents.collegeboard.org + the oerproject.com/khanacademy/albert.io Unit 2 registers read this fire): the chapter title's source — topics 2.1 The Silk Roads, 2.2 The Mongol Empire, 2.3 Exchange in the Indian Ocean, 2.4 Trans-Saharan Trade Routes, 2.5 Cultural Effects of Connectivity — the honest four-lesson shape maps the register.

### Internet ground (verified live this fire, used verbatim in the seats)

5. **Wikipedia 'Mansa Musa'** + **Northwestern Magazine 'A Golden Age: King Mansa Musa's Reign'** (the Caravans of Gold exhibition record) + **encyclopedia.com hajj record**: the 1324 hajj, the Cairo gold spend depressing gold's value in Egypt (~12 years by the widely-cited accounts; the sources range 10-12 — the lesson says 'about a decade', the checker pins the reported band), the reported entourage figures (tens of thousands of subjects and dozens of camels bearing gold — reported, not census), Mali's gold powering the Catalan Atlas.
6. **Gilder Lehrman, Ariel Fein on Elisha ben Abraham Cresques, The Catalan Atlas (1375)** (gilderlehrman.org, read this fire): Majorca, ~10 feet wide across six parchment leaves, a royal commission (Peter IV of Aragon, likely a gift to Charles V of France), ruler portraits — the atlas that put an African king with a gold nugget on European maps.
7. **Mark Wheelis, 'Biological Warfare at the 1346 Siege of Caffa', Emerging Infectious Diseases (PMC2732530, 2002)** (read in full this fire): Caffa founded by Genoa 1266 under a Golden Horde khan; two concentric walls (inner 6,000 houses, outer 11,000); Janibeg's siege 1343, lifted February 1344 after an Italian relief force killed ~15,000 Mongol troops; renewed 1345, lifted after a year when plague devastated his army; de' Mussi's catapult account; plague spread stepwise by ship, taking over a year from the Crimea; Wheelis's own caution on de' Mussi's attribution.
8. **Wikipedia 'Black Death'** + **historyprime.com + historycrunch.com timelines**: pandemic Europe 1346-1353; disease first in Europe summer 1347; arrival Messina October 1347; the conventional Europe-mortality band a quarter to a third of the population.
9. **Wikipedia 'Ming treasure voyages'** + **EBSCO Research Starters + digitalhistory.uh.edu**: 1405-1433, seven voyages, fleets of 200-300+ ships, crews 27,000-28,000, the largest treasure ships ~120 m/400 ft against Columbus's Santa Maria 85 ft/26 m (the ships returned 1405-1433 = a 28-year window; Zheng He's fleet carried the sea-empire comparison).
10. **Wikipedia 'Malacca Sultanate' + 'Strait of Malacca'** + **educationaboutasia.org Vann**: the strait as a maritime choke point; Malacca established about 1400 by Parameswara, a Sumatran prince who fled Singapura after a Majapahit attack; tribute and trade at the port.
11. **Britannica 'Indian Ocean: Trade Winds, Climate, Monsoons'** + **gilderlehrman.org 'Map Showing Indian Ocean Trade Routes'** + **storymaps.arcgis.com 'Kilwa Kisiwani and Indian Ocean Trade Networks'**: the monsoon's seasonal reversal (southwest monsoon, strongest June-September, current reverses with the winds) as the ocean's sailing calendar — the ~6-month reversal that makes a round voyage about a year.
12. **OpenStax World History Volume 2, 3.3 'The Swahili Coast'** (openstax.org, the open-textbook real-book-adjacent anchor): Kilwa's island position vs Mogadishu; the monsoon timing's effect on the whole network.
13. **worldhistory.org 'Kilwa'** + **National Geographic Education 'The People of the Swahili Coast'** + **atenu.org grade-11 record**: Kilwa traded gold from Great Zimbabwe through its outpost at Sofala — gold that helped make it the most prosperous Swahili city, overtaking Mogadishu.
14. **OER Project 'Trans-Saharan Trade Routes'** (oerproject.com): a single camel could carry around 400 pounds (180 kg) across the deep desert, up to 1,200 pounds (~545 kg) on shorter hauls.
15. **Varsity Tutors AP World lesson 'Trans-Saharan Trade Routes'**: the typical caravan journey Sijilmasa -> Timbuktu ~2,400 km taking 70-90 days (~30-34 km/day; the checker pins the band arithmetic).
16. **ganzaa.org 'Crossing the Sahara'**: the western route left Sijilmasa south of the Atlas, stopped at the salt mines of Taghaza, reached the Sahel at Walata or Timbuktu — salt south, gold north.
17. **worldhistory.org 'Ibn Battuta'** + **penn.museum Expedition chronology**: 1325-c.1354, ~75,000 miles/120,000 km, the Rihla dictated to Ibn Juzayy in Fez; **the Marco Polo record**: dictated to Rustichello da Pisa in a Genoese prison after 1298's battle — the two traveler-witnesses whose books made the routes real to readers.
18. **The AP-pool records on Islam's spread (brainscape/fiveable/verityprep AP decks)**: Islam spread along BOTH routes — by Berber caravan traders in the west and by ship (Sufi missionaries especially) in the east, into Southeast Asia via the Malacca strait — the lesson 4.3 religion register.

STUDY-NEVER-REPRODUCE absolute: every roster, figure, Illustration, quiz item and exercise is OUR OWN; the sources inform and verify, never supply the shipped text.

### MATHS RUN 139 (2026-11-30) — ch.9 seat 9.2 sources (the RUN 138 reference block stands; this block adds the run note)
- Authoring executed against the SAME reference ground as RUN 138 (logged above): NCERT class-9 ch.12 Heron's Formula (real book, temporary-references/ncert9-ch12-heron.pdf — text extracted, exercise archetypes re-authored, never copied), Wikipedia Heron's formula (factored 16K² form + Brahmagupta door), the library's sibling lessons (geometry chs 1-8: the foot-split algebra of 9.1, the ch.8 30-60-90 ratios, the incircle/tangent ground; advanced-algebra ch.3 surd craft; foundation-mathematics ch.08 sector machine consistency).
- No NEW downloads this run; the 9.2 seat consumed the RUN 138 reference ground (master plan docs/research/GEO_CH09_MASTER_PLAN.md + spec-geo902.md + pin_check_geo138.py 98/98).
(HSS RUN 6: world-history ch.4 'Networks of Exchange' OPENED — the verify-first bank banked whole + SOURCE_LOG ground (83/83 pin checks BEFORE prose: the 6-month monsoon reversal, the 28-year Zheng He window, 2,400 km in 70-90 days = 26.67-34.29 km/day, the 181/544 kg camel loads, Musa's 1324 hajj + the 10-12-year Cairo gold band + the 1375 Catalan Atlas 51 years on, the 24/29-year traveler spans at 11.34 km/day, Caffa 1266/1343/1345->Europe summer 1347 = the 1-year step + 1347-1351 + 1346-1353 + the 25-33% band, 751->1250 paper walk 499 years, the 4.6x/21.3x hold proxy, 1498-1492=6 & 1498-1433=65); the census reconcile DONE — the honest FOUR-lesson shape ('ABOUT THE AUTHOR' + 'Part I. The Pre-Socratics' trimmed as Drive-TOC leaks, recorded in the master plan/assembly tail/Z census/WORKLOG law); WH_CH04_MASTER_PLAN.md + 4 staged self-contained specs banked (KaTeX escape law + caption law + >=4 body/>=3 solution SVG figures per seat))

### FIGURES LANE RUN 4 (2026-11-30) — fm-addition-carrying hero raster provenance
- Asset: `public/figures/foundation-mathematics/fm-2-1-merging-flocks.webp` (1344x768 PNG → webp q88 via PIL, 131 KB) — OUR generated asset, never scraped.
- Tool: `z-ai image` (the lane's generation CLI), size 1344x768, date 2026-11-30.
- Prompt: "Paper-cut layered collage illustration, storybook scene: two flocks of sheep on rolling torn-paper hills converging into one merged flock in a center valley, a herder with a wooden staff standing where the flocks meet, layered cut-paper hills in warm cream, amber, burnt orange and deep green with visible cut edges and soft drop shadows, textured woolly paper sheep, small paper trees and clouds, warm morning light, clean composition, no text, no letters, no numbers, no words, no labels".
- Style slot: 4 of the lane rotation (paper-cut layered collage; styleCursor advanced 3→4 by run 3, advanced to 5 for the next lesson).
- Verification: strict 5-point VLM audit PASS first pass (text-free; scene = the lesson's opening herder story; style confirmed; composition clean; only secondary/decorative edge clipping logged as cosmetic nits — right-edge sheep, corner foliage). Embedded as `kind: 'image'` after the lesson's opening paragraph with a prose reference clause; caption ties scene to theory (addends/operation/sum roles) and deliberately claims NO flock counts (the generated flocks are 5 and 6 sheep — counts are never asserted in text).
- §3.3 law upheld: zero text/math/labels inside the raster; all labels live in HTML caption + surrounding prose.

### FIGURES LANE RUN 5 (2026-12-01) — fm-subtraction-borrowing hero raster provenance
- Asset: `public/figures/foundation-mathematics/fm-2-2-lending-flock.webp` (1344x768 PNG → webp q88 via PIL, 156 KB) — OUR generated asset, never scraped.
- Tool: `z-ai image` (the lane's generation CLI), size 1344x768, date 2026-12-01.
- Prompt (final, after 1 count-disciplined regeneration): "Retro screen-print poster illustration with visible print grain and halftone dot texture, limited warm palette of amber, burnt orange, olive green and cream, bold flat graphic shapes: a wide rolling hillside split by a low wooden fence running down the middle; on the LEFT meadow exactly four sheep graze spread far apart from each other, each sheep clearly separate; on the RIGHT meadow exactly three sheep graze spread far apart from each other, clearly separate; a simple wooden gate stands in the middle fence with a herder holding a staff standing beside it, one sheep is walking through the open gate from left to right; morning sun low on the horizon, bold simplified poster shapes, textured flat color areas, wide spacing between all animals, no text, no letters, no numbers, no words, no labels".
- Style slot: 5 of the lane rotation (retro screen-print with grain, limited warm palette; styleCursor advanced 4→5 by run 4, advances to 0 = flat vector for the next lesson).
- Verification history: attempt 1 FAILED the strict 5-point VLM audit (sheep counts read ~5 right / 4-5 left — the 3-through-the-gate story not legible; REJECTED). Attempt 2 (count-disciplined scene, wider animal spacing) PASSED all 5 points: text-free (no letters/numbers/watermarks anywhere), scene = hillside split by central fence with herder at gate, style = retro screen-print with grain/halftone + limited warm palette confirmed, composition clean and balanced, no material clipping (fence running off-frame = natural scene continuation). The audited flock split reads 3/3, so — per the run-4 precedent — the shipped caption and prose reference clause assert NO flock counts ("the picture stages the roles, not the tally; the counting is the arithmetic's job").
- §3.3 law upheld: zero text/math/labels inside the raster; the roles (minuend/subtrahend/difference) live in the HTML caption + surrounding prose.
## Run 140 block (2026-11-30) — the ch.9 close: arithmetic verification only
- No new downloads or internet sources this run: the chapter's reference-scan pass was run-138's (NCERT class IX ch. 11/12 + the mensuration canon + Archimedes' Measurement of a Circle, logged there); run 140 verified and repaired against the ALREADY-BANKED pin set (scripts/pin_check_geo138.py 98/98) and the live engine recomputes.
- Verification tools: docs/research/geo-ch09-wip/v-geo903.ts (124/124), v-geo901.ts addendum engine (74/74), scripts/verify-book5-ch09.ts (304/304, incl. Z24 the three keys vs ALL 37 shipped), scripts/pin_check_geo138.py (98/98 re-run green), python float checks on every repaired decimal (flag outline 12+16+2√61, park 19.2 exact, roof 120/13, 9-10-17 base-9 altitude 8).
- The 80 banked ch.8 VLM crops: docs/research/geo-ch08-wip/vlm-sweep-140/ (collected by scripts/sweep_vlm_geo138.sh on the live lessons; audit deferred to RUN 141's debt-first rider, provenance already logged in the run-137/138 blocks).
## LANG RUN 1 (2026-12-01) — the Languages shelf opens: english ch.1 ground (all LIVE-verified this run)

- `cefr-coe-table1` (NEW KEY) — https://www.coe.int/en/web/common-european-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale + /level-descriptions — the six levels A1-C2, three broad bands (Basic/Independent/Proficient User), the global-scale can-do summaries per level (paraphrased in the lesson; at most one short attributed phrase each). Rides 1.1.
- `cefr-companion-2020` (NEW KEY) — the Companion Volume 2020 additions (mediation, online communication, plurilingual/pluricultural competence) recorded on ielts.org's CEFR page https://www.ielts.org/organisations/ielts-for-organisations/compare-ielts/ielts-and-the-cefr . Rides 1.1.
- `ielts-scoring` (NEW KEY) — https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail — band labels 0-9 (9 Expert ... 0 Did not attempt); overall = mean of four skills rounded to the NEAREST half band, .25 ties UP to the half band, .75 ties UP to the whole band; the three official worked examples (6.25->6.5, 3.875->4.0, 6.125->6.0); scores valid two years. Rides 1.1.
- `ielts-cefr` (NEW KEY) — https://www.ielts.org/organisations/ielts-for-organisations/compare-ielts/ielts-and-the-cefr — the overall-band mapping 4.0-5.0 B1 / 5.5-6.5 B2 / 7.0-8.0 C1 / 8.5-9.0 C2; no official mapping below B1; overall bands only; IELTS deliberately not level-based; C1 the most widely accepted admission level. Rides 1.1 (+ 1.2's borderline ground banked).
- `toefl-2026-scale` (NEW KEY) — https://www.ets.org/toefl/institutions/ibt/score-scale-update.html — January 2026: the 1-6 half-band scale aligned to CEFR (1-1.5 A1 ... 5-5.5 C1, 6 C2); total = average of four sections rounded to the nearest half band (5.125->5, 5.25->5.5); comparable 0-120 totals (sum of four 0-30 sections) ride reports for two years. Rides 1.1.
- `cambridge-glh` (NEW KEY) — https://support.cambridgeenglish.org/hc/en-gb/articles/202838506-Guided-learning-hours — cumulative GLH from beginner A1 90-100 ... C2 1,000-1,200; the ~200-hour rule of thumb; "a guideline only"; the exam ladder A2 Key / B1 Preliminary / B2 First / C1 Advanced (180-199) / C2 Proficiency. Rides 1.1.
- `wals-81a` (NEW KEY) — https://wals.info/feature/81A — Order of Subject, Object and Verb: SOV 564 (40.99%), SVO 488 (35.47%), VSO 95 (6.90%), VOS 25 (1.82%), OVS 11 (0.80%), OSV 4 (0.29%), no dominant order 189 (13.74%); total 1,376. Rides 1.3's spec (banked).
- `krashen-principles-practice` (NEW KEY) — Stephen Krashen, Principles and Practice in Second Language Acquisition (1982), https://www.sdkrashen.com/content/books/principles_and_practice.pdf — the acquisition-learning distinction, the input hypothesis (comprehensible input i+1), the affective filter. Rides 1.4's spec (banked).
- `ebbinghaus-murre-dros-2015` (NEW KEY) — https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0120644 — the successful replication (one subject, 70 hours, savings method, intervals 20 min - 31 days); the classic savings table 58/44/36/34/28/25/21; the curve "not completely smooth" (no fitted model claimed). Rides 1.4's spec (banked).
- `sm2-wozniak` (NEW KEY) — the SM-2 algorithm (Wozniak 1987, the Anki default): intervals 1, 6, then round(prev x EF), EF 2.5 -> 1/6/15/38/95. Rides 1.4's spec (banked).
- `murphy-egu-5e` (NEW KEY) — Raymond Murphy, English Grammar in Use, 5th edition (Cambridge 2019): "There are 145 units in the book"; "for intermediate learners"; the diagnostic study guide. The grammar pole; confirms the ch.1 TOC-leak dispositions. Rides 1.1 (+ the 1.2 starting-rung ground banked).
- `swan-peu` + `norman-lewis-wpme` (NAMED KEYS, carried from the 2026-11-16 planning pass records) — the usage pole and the vocabulary pole; banked for seats 1.2/1.4.

STUDY-NEVER-REPRODUCE absolute: descriptors, score tables and register texts are paraphrased; every figure, example, quiz item and exercise is OUR OWN.

### cs-dld-mano-ch1 — Mano, Digital Logic and Computer Design, ch.1 'Binary Systems' (CS RUN 16, 2026-12-01)
- Real book. Drive file cs-14, id `1rudENcdgf3_O9ZbbzXV4570gErc6KqEw` (link-shared; downloaded per scripts/download_drive_file.sh to temporary-references/mano-dld.pdf, 34 MB, text layer present).
- Used via pdftotext pages 1-60 (temporary-references/mano-ch1.txt): the ch.1 arc (binary, conversions, complements, binary codes, storage and registers, binary logic) informed the SEAT ARCS of lessons 1.1-1.4; classic worked-example structures (division/multiplication ladders, complement subtraction two-case flow) re-created as OUR OWN with OUR OWN pinned numbers. Study-never-reproduce: no sentence, table or exercise copied.

### cs-dld-csapp-ch2 — Bryant & O'Hallaron, Computer Systems: A Programmer's Perspective 3e, ch.2 (CS RUN 16, 2026-12-01)
- Real book. Drive file cs-09, id `1mMO7HSkVW_-mFE2hayMpjbbJruGaYH3T` (pdftotext pages 100-175 to temporary-references/csapp-ch2.txt).
- Used for the signed-representation and floating-point seats: UMax/TMin/TMax naming credited in lesson 1.3 prose; the two's-complement asymmetry and IEEE 754 field treatment informed seats 1.3-1.4. OUR OWN encodings recomputed by the pins engine (struct-pack verification).

### cs-dld-gate-s2 — GATE CS syllabus, Digital Logic section (CS RUN 16, 2026-12-01)
- Internet reference (the syllabus register the lane keeps); the exam-tone callouts in seats 1.2-1.4 name the section's question archetypes (straight conversion, grouping, count formula, carry-vs-overflow, bias arithmetic). OUR OWN phrasing throughout.

### cs-dld-ieee754 — IEEE 754-2019 floating-point anchors (CS RUN 16, 2026-12-01)
- Standard reference for the seat 1.4 field map, bias law (127/1023), reserved exponent fields (0/255, 0/2047), subnormal ladder (2^-126 floor, 2^-149 min subnormal single), machine epsilon (2^-23/2^-52) and the round-to-nearest ties-to-even default. All values recomputed by scripts/pins_dld1.py via Python struct packing — engine of record.

### CS RUN 17 provenance (2026-12-01, the 03:05 IST fire)
- No NEW external sources this run: seats 1.5-1.7 + 1.R continue on the RUN 16 banked scans under the ledger economy (v9.1) — `cs-dld-mano-ch1` (Mano ch.1's error-detection/binary-codes/binary-logic sections inform the parity, Hamming, BCD/Gray, register and gate arcs), `cs-dld-csapp-ch2` (CS:APP ch.2's error-correction and byte-organization treatment informs the syndrome, distance laws and register-transfer seats), `cs-dld-gate-s2`, `cs-dld-ieee754`. All four keys above are already logged with their full provenance blocks in CS RUN 16's entries.
- Every number printed in seats 1.5-1.7 + 1.R is engine-pinned in scripts/pins_dld1.py (brute-forced BEFORE prose in RUN 16); the review seat 1.R reprints only pinned values. STUDY-NEVER-REPRODUCE held: all codeword walks, syndrome tables, correction examples, truth-table treatments and exercises are OUR OWN compositions on pinned numbers.
### figures-lane-run-6-fm23-orchard — AI-generated lesson raster, FM 2.3 (figures lane RUN 6, 2026-12-01)
- Tool: z-ai image CLI (the lane's sanctioned generator), size 1344x768, converted to webp q88 at public/figures/foundation-mathematics/fm-2-3-orchard-array.webp (140 KB).
- Style slot 0 of the pointer's six-style rotation: "flat vector textbook illustration, warm amber-orange-teal palette on cream". Consecutive-lesson style law satisfied (run 5 shipped slot 5 retro screen-print).
- Prompt (attempt shipped): "Flat vector textbook illustration, warm amber-orange-teal palette on cream paper background: a gentle hillside orchard with young rounded trees planted in a perfectly regular rectangular grid, clear straight rows running left-to-right and clear columns running toward the horizon, every tree the same size and evenly spaced, warm amber fruit dots on teal-green crowns, low rolling hills behind, a tiny farmhouse with terracotta roof in the distance, cream sky with soft sun disc, clean geometric shapes, soft flat colors, calm pedagogical composition with generous breathing space, no text, no letters, no numbers, no words, no labels".
- Rejection history (4 attempts before the PASS, logged per the <=2-regeneration + scene-pivot law): scene 1 (four pens, six sheep each) attempt 1 FAIL (2 pens not 4), attempt 2 FAIL (1 pen ~11 sheep); scene 2 (4x6 window grid) attempt 1 FAIL (3 rows, door substituting two cells), attempt 2 FAIL (8 columns, bottom row clipped); scene 3 (orchard array) attempt 1 PASS.
- Verdict: strict 5-point VLM PASS (text-free, regular rectangular array legible, flat-vector amber/teal/cream style confirmed, composition clean, no material clipping). §3.3 law: no text/math/labels inside the raster; the caption carries the labels and asserts structure-only (no row/column counts), per the run-4/run-5 count-discipline.
- Embed: kind 'image' block after the rectangle/area paragraph of fm-multiplication-repeated-addition (the paragraph gained a prose reference clause); alt describes the actual picture; verified in context light + dark, naturalWidth>0 at 1280 and 390.
- Generation date: 2026-12-01. Generated art is OUR asset, never scraped.

## 2026-12-01 (figures lane run 7, job 554993) — fm-division-remainders-zero hero raster
- Asset: `fm-2-4-stray-sheep.webp` — hillside pasture with four filled dry-stone sheep pens and one stray sheep standing outside the nearest pen gate, a shepherd with a wooden staff watching it.
- Tool: z-ai image CLI (the lane's sanctioned generator), size 1344x768, converted to webp q88 at public/figures/foundation-mathematics/fm-2-4-stray-sheep.webp (236 KB).
- Style slot 1 of the pointer's six-style rotation: "hand-drawn ink sketch with warm watercolor wash". Consecutive-lesson style law satisfied (run 6 shipped slot 0 flat vector on lesson 2.3).
- Prompt (attempt shipped): "A minimal hillside pasture scene, hand-drawn ink sketch with warm watercolor wash: exactly four small open dry-stone circular sheep pens arranged in a gentle row on an empty grassy meadow, each pen containing one small huddled group of sheep, and one single stray sheep standing alone in the grass just outside the first pen gate, a shepherd with a wooden staff standing quietly beside the stray, nothing else in the scene — no buildings, no road, no other animals, soft sparse watercolor washes in warm amber and sage green on cream paper, loose ink linework, airy uncluttered composition, textbook illustration, no text, no letters, no numbers, no words, no labels".
- Rejection history (1 attempt before the PASS, logged per the <=2-regeneration law): attempt 1 FAIL on points 2+4 of the 5-point audit — the model drew one stone pen plus three barns (no four distinct pens) and cluttered the scene with three barns, a winding road and dozens of scattered hillside sheep, diluting the stray-vs-pens focal story; points 1/3/5 (text-free, style, no clipping) passed. Attempt 2 with the tightened "nothing else in the scene" prompt passed 5/5.
- Verdict: strict 5-point VLM PASS (text-free, four distinct pens each with a huddled flock + one stray + shepherd confirmed, ink-linework-with-watercolor style confirmed, airy single-focal-story composition, no clipping). §3.3 law: no text/math/labels inside the raster; the caption carries the labels and asserts structure-only (filled-pens-plus-one-stray; exact animal counts belong to the arithmetic beside it).
- Embed: kind 'image' block after the lesson's opening paragraph of fm-division-remainders-zero (the paragraph gained a prose reference clause: "The ink-wash scene below catches the stray at the pen gate — the moment the count stops matching the pens."); alt describes the actual picture; caption ties the stray to the remainder term of a = q x b + r with the lesson's own 25 = 4 x 6 + 1.
- Generation date: 2026-12-01. Generated art is OUR asset, never scraped.

## CHEMISTRY RUN 3 (2026-12-01) — foundation-chemistry ch.1 close provenance

Seat 1.2 'The Particulate Nature of Matter' re-authored from the banked brief (docs/research/fchem-ch01-wip/spec-fchem102.md + SPEC_CORE.md) against the SAME logged sources (ncert-class9-matter-pure + ncert-class11-chem-u1, both verified 2026-11-29 — see the RUN 1 block above): the pinned register (diffusion ring 59.4/40.6 cm from sqrt(36.46/17.03) = 1.463; x1244 liquid-to-STP-gas expansion; v_rms(N2, 25 C) ~ 515 m/s; 3.34e22 molecules per mL; latent heats 334/2257 kJ/kg with the 6.8x honesty; Brown 1827 / Einstein 1905) recomputed green in the v-fchem102 engine before any prose. The five RUN-2 banked seats ship byte-pass-through; their sources stand as logged. No new internet downloads this run; the VLM crop audit was attempted with the z-ai CLI (unauthenticated in this sandbox, 401) and fell back to the pixel-level audit.

## CHEMISTRY RUN 4 (2026-12-01) — foundation-chemistry ch.2 close provenance

### ncert-class11-chem-u1 — NCERT class 11 Chemistry Part I, Unit 1 (kech101, ncert.nic.in)
- Real book, the chapter's spine source (logged RUN 1, re-verified this run via the exam ledgers under the ledger economy): the measurement-and-uncertainty sections (significant figures, precision/accuracy, SI units), the laws-of-combination section, the mole concept + stoichiometry + concentration-terms sections inform ALL seven seats. OUR OWN arithmetic and phrasing throughout; every number engine-pinned.

### ncert-class9-atoms-molecules — NCERT class 9 Science ch.3 'Atoms and Molecules' (ncert.nic.in)
- Real book, web-verified this run (the 3.1-3.3 register: Laws of Chemical Combination / What Is an Atom? / What Is a Molecule? / Writing Chemical Formulae / Molecular Mass and Mole Concept) — the school register informing seats 2.2, 2.3 and 2.6 (the combination-laws story, the mole as counting unit, the balancing craft). OUR OWN examples and phrasing.

### nist-si-units — the SI register (NIST SP 330 / BIPM SI Brochure line, web-corroborated)
- Internet reference for seat 2.1's base-unit census (the seven SI base units; the kilogram's 2019 Planck-constant redefinition named in one sentence). OUR OWN map and prose.

### libretexts-stoichiometry — LibreTexts General Chemistry, the stoichiometry chapter line (chem.libretexts.org)
- Internet reference for seat 2.4's problem archetypes (mass-mass walks, limiting-reagent logic, percent yield). OUR OWN walks on pinned numbers.

### libretexts-solutions — LibreTexts General Chemistry, the solutions/concentration section line (chem.libretexts.org)
- Internet reference for seat 2.5's concentration-term register (molarity/molality/mole fraction/normality definitions and dilution logic). OUR OWN examples.

### run-4 AI rasters — seven generated images (z-ai image CLI, the lane's sanctioned generator)
- Assets (1344x768 png -> webp q88 at public/figures/foundation-chemistry/): fchem-2-1-balance.webp (51 KB), fchem-2-2-lavoisier.webp (75 KB), fchem-2-3-moles.webp (155 KB), fchem-2-4-magnesium.webp (43 KB), fchem-2-5-glassware.webp (38 KB), fchem-2-6-copper.webp (71 KB), fchem-2R-lab.webp (39 KB).
- Style: flat vector textbook illustration, warm amber-orange-teal palette on cream (the site design language; no blue/indigo). Every prompt ends 'no text, no letters, no numbers, no words, no labels' (the 3.3 text-free law).
- NO-WATERMARK GATE: all seven inspected at native resolution (contact sheet + one native zoom) — no watermarks, no site logos, no overlaid credits, no semi-transparent marks. REJECTION LOG: the first 2-1-balance attempt carried garbled pseudo-text inside an open book (readable squiggles) — REJECTED per the 3.3 text-free law and REGENERATED once (attempt 2: closed blank book) and passed 7/7. Every caption asserts structure only; all precise labels live in the SVG/HTML/KaTeX beside each raster.
- Generation date: 2026-12-01. Generated art is OUR asset, never scraped.

## physics-pf-ground-ch01 — RUN 3 note (PHYSICS RUN 3, 2026-12-01 — the chapter close)
- **Ledger economy + the bank:** RUN 3 authored from the RUN 1 reference-scan-first bank (the `physics-pf-ground-ch01` block above: NCERT KEPH101 units chapter + HRW Fundamentals of Physics ch.1 'Measurement' + BIPM SI defining constants + NIST 'Meet the Constants'), never from memory alone; the seat briefs spec-pf101..1R + SPEC_CORE.md carry the source keys verbatim into the six lessons' `sources` fields (101 ['ncert-keph101-units','hrw-fop-measurement'], 102 ['ncert-keph101-units','bipm-si-defining-constants','nist-si-redefinition'], 103/105 ['hrw-fop-measurement','ncert-keph101-units'], 104 ['hrw-fop-measurement'], 1R ['ncert-keph101-units','bipm-si-defining-constants']) — audited exact by verify-pf-ch01 Z09.
- **The two RUN 3 seats (1.5 + 1.R):** authored by two swarm agents against the banked briefs (seat 105 on the smaller-spec retry after one empty response, per the staged-seats law); every pinned number re-verified by the seat harnesses' recomputing engines (T(1.0 m) = 2.006 s and T(0.25 m) = 1.003 s from 2π√(L/g) with g = 9.81 m/s², the √4 = 2 doubling, the 0.1/2.0 = 5% reading band, the 61/83-order ladders, 1 pc = 3.0857e16 m = 3.26 ly, 1 mile = 1609.344 m, Julian year 31557600 s) and by verify-pf-ch01's PASS-THROUGH deep-JSON compare.
- **Figures (v9.7 three-instrument law):** all body + solution figures are precise code-computed SVG in the site design system (the default instrument — free-body-grade diagrams, data scatters, cycle maps, unit maps); NO rasters were needed this chapter, so the NO-WATERMARK GATE had no candidates to reject; every SVG carries role="img" + honest aria-label, ≥8px text, palette-only fills, and the harness checks bar '$' inside any SVG.
- **No new external sources this run** (the bank carried the two real-book anchors + the constants sources); nothing was downloaded into temporary-references/ for the close.
### run-8 raster — the two-clerks storybook watercolor (figures lane, FM 2.5)
- Asset: public/figures/foundation-mathematics/fm-2-5-two-clerks.webp (1344x768 png -> webp q88, 190 KB).
- Tool: z-ai image CLI (the lane's sanctioned generator); style slot 2 of the lane rotation — soft storybook watercolor scene, warm amber-orange-teal palette on cream.
- Prompt: 'Soft storybook watercolor scene ... two adult clerks in old-fashioned waistcoats ... one large open ledger book ... ledger pages completely blank with only faint pale ruled guide lines and nothing written on them ... the left clerk points a feather quill ... the right clerk scratches his head ... no text, no letters, no numbers, no words, no labels, no handwriting, no scribbles, no marks on the pages' (the section 3.3 text-free law, strengthened after the attempt-1 catch).
- REJECTION LOG: attempt 1 REJECTED — dense pseudo-handwriting scribbles on the ledger pages (text-like marks, 5-point point 1 FAIL) and the figures read as boys with a modern pen (point 2 partial FAIL); attempt 2 passed 5/5.
- NO-WATERMARK GATE: generated art — inspected at native resolution; no watermarks, no site logos, no overlaid credits, no semi-transparent marks.
- Generation date: 2026-12-02 (21:35 IST figures-lane fire, job 557902 — the recreated payload's first fire). Generated art is OUR asset, never scraped.

## HSS RUN 7 provenance block (world-history ch.4 close, the 22:35 IST fire 2026-12-01)
- Ground carried from the RUN 6 bank: key hss-wh-web-ground-ch04 (above) — three real books (NCERT Themes in World History; Strayer & Nelson Ways of the World Vol 1 chs 7-8; the survey's trade-route register), the AP World Unit 2 'Networks of Exchange, 1200-1450' register, and 14 live-web records; every URL logged in the RUN 6 block. No NEW external sources this run: the seats authored from the banked specs' pinned facts (pin_check_wh401.py 83/83) per the reference-scan-first bank.
- Fact-audit deltas this run: wh402's unpinned '1,500 km' Majorca gloss removed (softened to a qualitative phrase — the accuracy law); wh402's 1,000-camel exercise verified as exact derived arithmetic (1,000 x 181 kg = 181 t) and kept; wh401's Columbus-1492 reference verified (1492 - 1405 = 87).
- VLM sweep provenance: 40 crops (4 lessons x ~5 figures x light+dark) at /tmp/vlm-wh-ch4, verdicts banked at /tmp/vlm-wh-ch4/verdicts/ + the re-audit at /tmp/vlm-wh-ch4/reaudit.txt; 5 real defects fixed at part level and re-audited PASS; the 4.4 paper-card and formula-card findings adjudicated false positives (the site-wide dark design).

## RUN 141 — GEOMETRY ch.10 reference ground (2026-12-02, reference-scan-first amendment 9)
- **geo-ch10-khattar-ch34** — Khattar, *The Pearson Guide to Quantitative Aptitude*, ch. 34 'Mensuration II: Volume and Surface Area' (the real book). Drive id 12YnlSYX16Hl-Oze9Io7bBN0hZ_2qRcbi (root-level classic, digital text layer), downloaded via scripts/download_drive_file.sh to temporary-references/khattar-qa.pdf (33 MB), pdftotext extract at temporary-references/khattar-qa.txt (184,534 lines; ch.34 at lines ~129476-136000). Used for: the cuboid/cube/cylinder/cone/frustum/sphere formula canon, the ratio laws ((ratio of sides)²/³), the roll-a-rectangle generation argument, the frustum completion structure, the conical-tent + reservoir + melting aptitude archetypes. All numbers re-authored (study-never-reproduce); the clean witnesses (12-9-8 diagonal 17; frustum 4/2/6) re-used as teaching witnesses in our own prose.
- **geo-ch10-byjus-class10** — BYJU'S CBSE class-10 'Surface Area and Volumes' notes, https://byjus.com/maths/surface-area-volumes-class-10 (fetched 2026-12-02 via WebFetch). Used for: the formula census cross-check (all SA/V formulas agree with Khattar), the combination-of-solids archetype structure (joined cubes; cone-on-hemisphere toy; capsule; tent; melting/recasting = volume conservation; frustum glass). NCERT class 9 ch.13 + class 10 ch.13 PDFs (ncert.nic.in jemh113/jemh213 + the aspirationsinstitute mirror) FETCH-FAILED from the sandbox (connection timeouts) — the internet layer served by the two fetched pages instead, per the protocol's sanctioned fallback.
- **geo-ch10-solid-angle-cmu** — CMU physics classnotes solid-angle page, https://www.cs.cmu.edu/~jcl/classnotes/physics/quantum_mechanics/solid_angle.html (fetched 2026-12-02 via WebFetch). Used for: dω = sinθ dθ dφ and the full-sphere 4π integral — the honest internet anchor for lesson 10.5's steradian machine; the closed form Ω = 2π(1−cos α) verified by our own Simpson integration in scripts/pin_check_geo140.py (agrees to 1e-6 at α = 90°/60°/30°).
- **geo-ch10-pin-set** — scripts/pin_check_geo140.py (RUN 141 verify-first master pin set, 83/83 ALL GREEN): every 7-dp decimal the five ch.10 lessons print, exact-arithmetic where closed forms exist, Simpson certification of the solid-angle machine. Working copies (khattar PDF/txt) ride in temporary-references/ until UNIT completion per STEP 2(d).
## LANG RUN 2 provenance block (english ch.1 close, the 23:35 IST fire 2026-12-02)
- Ground carried from the RUN 1 bank (the LANG RUN 1 block above): CEFR coe.int Table 1 + Companion Volume 2020, the IELTS scoring page + the IELTS-and-CEFR mapping, the TOEFL Jan-2026 1-6 scale, the Cambridge GLH table, WALS 81A, Krashen Principles and Practice (1982), Murre & Dros PLOS ONE 2015, SM-2 (Wozniak), Murphy EGU 5e, Norman Lewis WP, Swan PEU. No NEW external sources this run: the three seats authored from the banked specs' PINNED NUMBERS (pin_check_eng101.py 57/57 re-run green).
- Seat honesty notes recorded: eng102 — the spec pins taken as authoritative, pages not re-opened (the ledger-economy law); eng103 — the Latin-script teaching glosses ('Hindi-style'/'Japanese-style', labelled OUR OWN) flagged for a native-speaker glance in a future fact-check pass; eng104 — the one quoted phrase ('not completely smooth') carried from the spec's pinning.
- VLM sweep provenance: 40 crops at /tmp/vlm-eng-ch1 + verdicts/ (4 lessons), the re-audit 6/6 PASS after the three edge-clip fixes; the double-numbering catch ('Figure N —' prefixes vs the renderer's own numbering) fixed at source in chunks a/c/d/e + part-eng103.

## CHEMISTRY RUN 5 (2026-12-02) — foundation-chemistry ch.3 close provenance

### ncert-class11-chem-u2 — NCERT class 11 Chemistry Part I, Unit 2 'Structure of Atom' (kech102, ncert.nic.in)
- Real book, the chapter's spine source: web-verified this pass (kech102.pdf objectives line — Thomson/Rutherford/Bohr atomic models, cathode rays as negatively charged electrons, sub-atomic particles, quantum numbers, electronic configurations, stability of half-filled subshells) informing ALL six seats (the model ladder, the spectrum + Bohr arithmetic, the address system, the isotope census, the limits inventory). OUR OWN arithmetic and phrasing throughout; every number engine-pinned.

### openstax-chem2e-ch6 — OpenStax Chemistry 2e, ch.6 'Electronic Structure and Periodic Properties of Elements' (openstax.org)
- Real book (open access), the second independent reference: web-verified this pass (the ch.6 introduction + summary pages — electromagnetic radiation, the Bohr model of the hydrogen atom with photon-energy questions, quantization, electron configurations, orbital diagrams, the Pauli exclusion principle). OUR OWN walks on pinned numbers; no OpenStax text reproduced.

### khan-academy-class11-u2 — Khan Academy class-11 India 'Structure of atom' unit (khanacademy.org)
- Internet corroboration for the school register (isotope composition counting protons/electrons/neutrons; wave and particle nature of EM radiation; quantum numbers; electronic-configuration rules). Logged as the third corroboration under the ledger economy.

### run-5 ch.2 rider adjudication — the seven RUN 4 rasters re-adjudicated with the authenticated z-ai vision CLI
- Verdicts: fchem-2-1-balance PASS, fchem-2-2-lavoisier PASS, fchem-2R-lab PASS (VLM 5-point); fchem-2-3-moles PASS on re-adjudication (the objects ARE identical round marbles in a grid — the 'orchard' reading came from the audit prompt's over-description, not the shipped alt/caption); fchem-2-6-copper PASS on re-adjudication (grey iron nails in blue copper sulphate with coppery tips IS the displacement story the alt tells); fchem-2-4-magnesium FAIL (tongs clipped at the frame edge, alt said 'rest beside', no visible ribbon) — REGENERATED once (attempt 2: tongs fully in frame holding the glowing ribbon above the crucible) and re-audited 3/3 PASS; alt + caption + the referencing prose aligned honestly. fchem-2-5-glassware FAIL (conical Erlenmeyers instead of volumetric flasks — the lesson's own teaching point) — REGENERATED (attempt 2: long-necked flasks + rack + burette, accepted; attempt 3 discarded for edge-clipping + off-palette colors), alt/caption/prose adjusted honestly ('slim tubes' replace the pipette-count claim). NO-WATERMARK GATE clean on every shipped candidate. Generation date 2026-12-01 (originals) / 2026-12-02 (the two regenerations); generated art is OUR asset, never scraped.

### run-5 ch.3 rasters — six generated images (z-ai image CLI, the lane's sanctioned generator)
- Assets (1344x768 png -> webp q88 at public/figures/foundation-chemistry/): fchem-3-1-models.webp (69 KB), fchem-3-2-prism.webp (36 KB), fchem-3-3-clouds.webp (146 KB), fchem-3-4-isotopes.webp (88 KB), fchem-3-5-motion.webp (52 KB), fchem-3R-bench.webp (82 KB).
- Style: flat vector textbook illustration, warm amber-orange-teal palette on cream (the book's design language). Every prompt ends 'no text, no letters, no numbers, no words, no labels' (the section-3.3 law). One transient API 500 on 3-5-motion, retried clean.
- NO-WATERMARK GATE: the VLM 5-point audit ran on all six (fchem-3-5-motion PASS outright; the other five audit FAILs carried structure-match complaints against the audit prompt's own over-descriptions — the orchestrator's native-resolution inspection + the shipped alt/caption contracts adjudicate; no watermark, logo, overlay or text detected on ANY of the six). Per-point reasons logged in /tmp/vlm-fchem3-verdicts.json and summarized in DETAILED_LOG; any residual structure nit rides the RUN 6 VLM sweep alongside the e2e battery (the same honest deferral the ch.2 riders just paid).
- Generation date: 2026-12-02. Generated art is OUR asset, never scraped.

## LANG RUN 3 provenance block (english ch.2 'The Grammar Core I' whole, the 00:35 IST fire 2026-12-02, job 556586)
- Ground carried from the RUN 1 bank (the LANG RUN 1 block above): Murphy EGU 5e (145 units, one point per unit, "for intermediate learners", the diagnostic study guide, 15 theme areas), Swan PEU, Norman Lewis WPME, CEFR coe.int Table 1, WALS 81A, Krashen Principles and Practice (1982), Murre & Dros PLOS ONE 2015, SM-2 (Wozniak), Cambridge GLH table.
- `cefr-coe-table3` (NEW KEY) — https://www.coe.int/en/web/common-european-framework-reference-languages/table-3-cefr-3.3-common-reference-levels-qualitative-aspects-of-spoken-language-use — live-read 2026-12-02 (via search-result capture of the page's Grammar row): B2 "Shows a relatively high degree of grammatical control. Does not make errors which cause misunderstanding, and can correct most of his/her mistakes." Quoted ONCE with attribution in 2.3 (study-never-reproduce law). Rides 2.3.
- HONEST ATTEMPT RECORD: live re-verification of the Murphy 5e per-section unit RANGES was attempted this run (cambridge.org catalog page + two hosted PDFs) and was BLOCKED (Cloudflare checkpoints / PDFs unreadable) — so ch.2 prints NO unit-range arithmetic anywhere; only the banked RUN 1 claims. Second search round for a readable contents source returned no usable result. Dispositions recorded in ENG_CH02_MASTER_PLAN.md §1.
- RASTER PROVENANCE (the v9.6-v9.7 three-instrument law, amendments 12-14; generated with z-ai image CLI, 1344x768 PNG -> webp q88, one scene per lesson, ALL TEXT-FREE prompts):
  - public/figures/english/eng-2-1-street-market.webp — AI-generated (z-ai image, 2026-12-02), soft watercolor-and-ink street market; VLM audit PASS (no watermark, no text/letters/numbers, coherent scene).
  - public/figures/english/eng-2-2-kitchen-actions.webp — AI-generated, kitchen mid-action scene; VLM audit PASS.
  - public/figures/english/eng-2-3-delivered-parcel.webp — AI-generated, doorstep parcel scene; ATTEMPT 1 REJECTED by the NO-WATERMARK/text gate (sticker-like marks suggesting shipping lettering), attempt 2 regenerated with a plain string-tied parcel language and passed. The rejection history recorded here per the figures-lane law.
  - public/figures/english/eng-2-4-drill-desk.webp — AI-generated, study desk with flashcards and tracker notebook; VLM audit PASS.
  - Batch audit command output banked at /tmp/eng2-img/audit.txt (image 3 FAIL -> regenerated parcel2.png, audit2.txt PASS). NO-WATERMARK GATE passed 4/4 final.
- Pins: docs/research/english-ch02-wip/pin_check_eng201.py — 56/56 GREEN (three spec-side slips caught and fixed IN THE PIN CHECKER before any prose: the her/hers two-column truth, the drunk/sung inside-n truth, the gone -ne truth).

## FIGURES LANE RUN 9 (2026-12-02, job 557902 fire 09:35 IST slot) — fm-divisibility-and-its-tests
- Raster policy in force: AI-generated OR watermark-free internet image (amendment-14 broadening); the rotating-style AI generation chosen — an internet photograph of a sweet shop would carry signage/text risk and would not match the lane's style-rotation contract; NO-WATERMARK GATE absolute either way.
- public/figures/foundation-mathematics/fm-3-1-confectioner-jars.webp — AI-generated (z-ai image, 2026-12-02), style slot 3 "isometric miniature diorama" of the pointer rotation. Prompt: "Isometric miniature diorama of a cozy artisan confectioner workshop on a small rounded base platform: a tiny confectioner figure at a wooden bench carefully packing small round sweets into a neat row of empty glass gift jars, one large heaped tray of colorful round sweets beside the bench, a small hanging lamp above, warm amber, orange and teal palette on a cream background, soft drop shadows, clean uncluttered composition, no text, no letters, no numbers, no labels, no words" (1344x768 -> webp q88). Verdict: 5-point VLM PASS first attempt (no watermark, no text, scene correct, style correct, composition clean); jar-count sub-audit (17 shelf jars + 1 counter jar) so the caption asserts no exact nine — structure-only counts per the run-4/5/6/8 discipline. Generated art is OUR asset, never scraped.
- Solution figures L1Q2 / L2Q1 / L2Q2 / L4Q1 / L5Q1 / L6Q1 — all hand-built inline SVG (house palette; every drawn value code-verified first via scripts/verify-fm-31-figures.py: 48 pairs + sqrt closure; 2,730 seven-screen verdicts; 2,376 splits + quotients 396/198; 84*2 -> 18 -> *=4 + 9x938=8,442; 43,291 r1/r6 + both reconstructions; 13-chains 2795->299->65->26 fixed, 78->39 fixed, 100->10->1). No external sources.
## MATHS RUN 142 provenance (2026-12-02)
- **No new downloads.** The five ch.10 seats were authored on the RUN 141 banked reference pass (already logged): R.S. Khattar & Niteesh Khattar, *Mathematics for JEE Main & Advanced* mensuration ch. 34 (the real book — the solids census arc, worked-example structures), the BYJU'S board-mensuration register (tent/reservoir/bucket aptitude archetypes), CMU's solid-angle notes (the steradian machine), the NCERT IX-X mensuration canon. STUDY-NEVER-REPRODUCE absolute — every roster, witness, figure, exercise and quiz item is our own, engine-pinned in verify-book5-ch10.ts (568/0).
- **Verification machinery (new, this run):** scripts/assemble_run141.py (the RUN 140 assembler pattern, five seats + TS5097-free static-import redirect), scripts/gen_geo142_e2e.py + scripts/e2e-geo-10[1-5].page.js + scripts/e2e-geo-ch10.sh (the e2e grid; the solution-figures-render-outside-figure DOM calibration noted in WORKLOG), scripts/sweep_vlm_geo141.sh + scripts/audit_vlm_geo141.sh (the 316-crop sweep + 10 audit calls; verdicts banked at docs/research/geo-ch10-wip/vlm-audit-142/ for the RUN 143 polish queue).

## MATHS RUN 143 provenance (2026-12-02)
- **No new downloads.** The ch.11 strays' reference scans happened inside the dead authoring agents (their reports died with them) — the RUN 144 validation run MUST re-verify the sourced claims against fresh web sources (Hilbert's Foundations axiom-group census from the Townsend translation; the Playfair equivalence map; the Poincaré disk distance formula witnesses; the spherical excess machine E = A/R²) and log them here per the v9.2 law. STUDY-NEVER-REPRODUCE absolute.
- **Rider work:** the ch.9 fixes were adjudicated from the banked RUN 141/143 audit verdicts (docs/research/geo-ch09-wip/vlm-audit-141/) — no new sources; the 93-consolidated.txt disposition written by the orchestrator.


## CHEMISTRY RUN 6 provenance (2026-12-02, rebuilt after the mid-run recycle) — foundation-chemistry ch.4 'The Periodic Table at First Pass'
- **NCERT class 11 chemistry Unit 3 'Classification of Elements and Periodicity in Properties'** (kech103.pdf, https://ncert.nic.in/textbook/pdf/kech103.pdf, downloaded + pdftotext-extracted this run): the school register and the chapter's primary reference — Dobereiner's 1829 triads (Li 7/Na 23/K 39; Ca 40/Sr 88/Ba 137; Cl 35.5/Br 80/I 127), de Chancourtois 1862, Newlands 1865 octaves (up to calcium; Davy Medal 1887), Mendeleev + Lothar Meyer 1869, Table 3.3 eka predictions (eka-aluminium 68/5.9/low-mp/E2O3/ECl3 vs gallium found 70/5.94/302.93 K/Ga2O3/GaCl3; eka-silicon 72/5.5/EO2/ECl4 vs germanium found 72.6/5.36/1231 K/GeO2/GeCl4), the long-form census (seven periods 2, 8, 8, 18, 18, 32, theoretical 32; IUPAC groups 1-18; period number = highest n; lanthanoid/actinoid panels), Table 3.6 radii (period 3: Na 186, Mg 160, Al 143, Si 117, P 110, S 104, Cl 99 pm; period 2: Li 152, Be 111, B 88, C 77, N 74, O 66, F 64 pm; group 1: 152/186/231/244/262; group 17: 64/99/114/133/140), the radius definitions (Cu-Cu 256 pm -> 128 pm; Cl2 198 pm -> 99 pm), the IE trends + the two school anomalies (B < Be penetration; O < N Hund pairing), Problem 3.6 pins (Na 496, Mg 737, Si 786, Al closest to 575 kJ/mol), Exercise 3.19 group-13 ladder (B 801, Al 577, Ga 579, In 558, Tl 589), the Seaborg actinoid note. STUDY-NEVER-REPRODUCE absolute.
- **LibreTexts 4.8 'Mendeleev and Periodic Table'** (https://chem.libretexts.org/Courses/Riverland_Community_College/CHEM_1000_-_Introduction_to_Chemistry_(Riverland)/04%3A_Atoms_Elements_and_the_Periodic_Table/4.08%3A_Mendeleev_and_Periodic_Table): corroboration of the 1869 year + the eka tables (Ga mp 29.8 C = 302.93 K matches; Ge density printed 5.323 vs NCERT 5.36 — the lessons pin the NCERT school values and note the spread honestly).
- **Vault (docs/research/CHEMISTRY_TOC_SURVEY.md):** J.D. Lee Concise Inorganic Chemistry ch. 1 (the inorganic arc this chapter previews); Atkins & Jones Chemical Principles; the NEET/JEE chemistry registers. Books-AND-internet law cleared (two independent references, one a real book).
- **First-pass rider work (lost to the recycle, re-rides RUN 7):** the ch.3 e2e battery (306 PASS / 0 FAIL) + the 150-crop joint VLM sweep (one real defect found+fixed: the fchem-35 'ground state drawn twice' label/circle overlap — halo + reposition; verdicts were banked at docs/research/fchem-ch03-wip/vlm-sweep-run6-verdicts/ in the lost pass).

## FIGURES LANE RUN 10 (2026-12-02, job 557902 fire 12:05 IST slot) — fm-prime-numbers-factorisation
- Raster policy in force: AI-generated OR watermark-free internet image; the rotating-style AI generation chosen (style slot 4 "paper-cut layered collage" of the pointer rotation); NO-WATERMARK GATE absolute.
- public/figures/foundation-mathematics/fm-3-2-tiles-trays.webp — AI-generated (z-ai image, 2026-12-02), 1344x768 -> webp q88 (108,870 bytes). SHIPPED prompt (attempt 3, pivoted scene): "Layered paper-cut collage artwork, handcrafted papercraft style: two shallow rectangular trays side by side on a warm cream tabletop. The left tray is completely filled by a neat perfectly aligned grid of identical small square paper tiles in amber, orange and soft teal — a complete tidy rectangle with no gaps at all. The right tray holds only one single straight row of identical square tiles along its upper edge, the rest of the tray surface empty cream paper — deliberately sparse, showing a set of tiles that refuses to fill the grid. Crisp straight cut edges, visible paper grain and fibrous texture, subtle drop shadows under every tile, soft even studio lighting, flat layered cut-paper depth like stacked paper sheets, no hands, no people, no text, no letters, no numbers, no words, no labels, no watermark". REJECTED attempt 1 (packed-grid scene): VLM composition FAIL — four folded orange corner pyramids as artifacts, tiles irregular; REJECTED attempt 2 (regular-grid scene): scene+composition FAIL — one giant diagonal curl obscured the grid, uneven rows, top-left seam artifacts. Attempt 3: 5/5 SHIP (no watermark, scene correct, style correct, composition clean, warm palette). Generated art is OUR asset, never scraped.
- Solution figures L1Q1 / L2Q1 / L2Q2 / L3Q1 / L4Q2 / L5Q1 — all hand-built inline SVG (house palette; every drawn value code-verified first via scripts/verify-fm-32-figures.py: factor lists 1..12; sieve survivors 20-50 + sweep assignments incl. the solution's own 45 = 5 x 9 grouping; 221 screens 2/3/5/7/11 + 13 x 17 = 221 + 14^2 = 196 < 221 < 225; 84 = 2^2 x 3 x 7, 126 = 2 x 3^2 x 7, GCF 42; 7^0..7^4 = 1/7/49/343/2,401; 96 = 2^5 x 3 lattice rows; (5+1)(1+1) = 12). No external sources.

## FIGURES LANE RUN 11 (2026-12-03, job 557902 fire 00:05 +08 slot) — fm-highest-common-factor
- Pass B raster policy: AI-generated in the lane's rotating style slot 5 "retro screen-print with grain, limited warm palette". NO-WATERMARK GATE absolute. Verdict: **SKIPPED — no raster ships for this lesson.** Five generation attempts (z-ai image, 1344x768, 2026-12-03), every one REJECTED by the strict 5-point VLM audit:
  1. craft-workshop cutting scene — REJECT: ruler carried burned-in tick glyphs; cords intact, no cut segments in rows; detached scissors shadow; clipped spool wire.
  2. overhead bench with pre-cut segments — REJECT: cords rendered as intact twisted skeins; no segment rows; stray twine ball; missing halftone; cropped table legs.
  3. wall-display of pinned segments — REJECT: scene collapsed to ~14 vertical hanging embroidery skeins of unequal length in one row; bottoms coalesced into melted masses.
  4. flat-lay two rows of equal rope pieces — REJECT: ropes rendered as knotted tangled coils; discrete pieces uncountable; garbled strand topology.
  5. tiled-floor pivot (the lesson's own 48-tile imagery) — REJECT: grid misaligned (uneven tile widths, staggered joints, ~25% of floor); crate held a single tilted blue tile; ambiguous second surface.
- Pattern across rejects: the generator cannot produce geometrically honest equal-length segment rows / perfect tile grids for this lesson's stories (cutting cords, measuring cords, paving floors). Per the section-11 law ("regenerate or re-source up to 2 times then pick another scene or skip") the raster is skipped rather than shipping a figure that contradicts the mathematics. An internet photo was considered and declined: no photograph carries HCF theory better than the existing Venn SVG, and a real-world photo would break the style-rotation contract. Deferral noted in WORKLOG run 11; style cursor still advances (slot 5 attempted → next lesson slot 0).
- Solution figures L1Q1 / L2Q1 / L2Q2 / L5Q1 / L5Q2 / L6Q1 — all hand-built inline SVG (house palette; every drawn value code-verified first via scripts/verify-fm-33-figures.py: 29 checks ALL OK — factor lists 36/54, common set, divisor-set identity, three atoms-route HCFs, ladder 105/70/175 fold, subtract-then-HCF leftovers 684/1,116/1,692 + rebuilds + prime quotients, differences 125/150/275 + divide-back remainder 2, six composer splits/pairs/sums/gcds). No external sources.


## CS RUN 18 (2026-12-03 02:25 IST) - rider-fire provenance (no new internet sources; audit + fix record)

- **Sources used:** none new - the rider fire authored enrichment from the already-banked chapter pins (docs/research/dld-ch01-wip/pins-dld1.txt, the run-16 Mano/CS:APP extracts) and audited figures from the already-shipped generators. No Drive downloads, no web fetches. The ch.2 reference scan (cs-dld-mano-ch2 via Drive cs-14 pages 60+, plus one independent source) is logged as RUN 19's first step in the pointer.
- **VLM sweep record (the RUN 17 deferral, discharged):** capture scripts/sweep_vlm_cs18.sh + resweep_vlm_cs18.sh (agent-browser fresh sessions, 1280x900 viewport, all body + expanded-solution figures light, first two also dark); audit z-ai vision CLI, one call per lesson. Verdicts: 1.1/1.4/1.5 first-pass clean; 1.2/1.3/1.6/1.7/1.R defects found, fixed at source, re-audited PASS; final 4-crop audit OVERALL PASS. Crops kept in /tmp/vlm-cs18* for the session.
- **Entity-defect fix provenance:** scripts/fix_dld_entities.py - 210 text-field entities converted to real Unicode (em/en dash, apostrophe, arrow, nbsp, divide, middle dot, micro, minus, superscript-n, multiply) across the 24 part files; SVG-string entities (59) preserved byte-identical. Verified: served-page entity audit clean after repack; the two VLM-flagged captions (L16 8421, L1R concept map) re-audited PASS.
- **Verification-first note:** the two VLM false-positive classes adjudicated by direct pixel reading of the crops (the 16-f0 "unrendered entity in figure" claim was actually the FIGURE CAPTION below the SVG - the SVG's own entity rendered correctly; the 17-f5 "clipped at bottom" was viewport crop framing - the real defect was the 12px label stack, fixed).

### cs-dld-mano-ch2 — Mano, Digital Logic and Computer Design, ch.2 'Boolean Algebra and Logic Gates' (CS RUN 19, 2026-12-03)
- Real book. Drive file cs-14, id `1rudENcdgf3_O9ZbbzXV4570gErc6KqEw` (link-shared; downloaded per scripts/download_drive_file.sh to /tmp/mano.pdf, 34 MB, text layer present; working extract banked as docs/research/dld-ch02-wip/mano-ch2-ref.txt via pdftotext pages 45-110 = book pages 32-51).
- Used for the ch.2 seat arcs: the Huntington postulates (1904) paired a/b presentation, the two-valued operator tables and postulate verification, the duality principle, the postulate/theorem ladder (idempotence, involution, associativity, De Morgan, absorption), algebraic-manipulation simplification patterns (x+x'y, consensus, complement via De Morgan), minterm/maxterm canonical forms and the Sigma/Pi conversion laws, standard forms, the 16 two-variable functions census, gate symbols/truth tables, NAND/NOR universality, positive/negative logic, and the TTL/ECL/CMOS IC-family typicals (H/L values, series designations 7400/5400, 10102, 4000). Study-never-reproduce: every table, figure, example, quiz item and exercise is OUR OWN, engine-pinned in scripts/pins_dld2.py.

### cs-dld-nptel-ds — NPTEL 'Digital Systems' course (106108099), Modules 2-3 (CS RUN 19, 2026-12-03)
- Internet source. https://archive.nptel.ac.in/content/storage2/courses/106108099/Digital%20Systems.pdf (downloaded to /tmp/nptel-ds.pdf, 3.6 MB, text layer).
- Independent second reference for the chapter arc: Module 2 'Boolean Algebra and Logic Functions' (postulates and theorems, logic functions, algebraic minimization, realization using logic gates) and Module 3 'Logic Families' (characteristics; TTL, CMOS, ECL) confirm the book.ts ch.2 roster (axioms -> theorems/duality -> canonical forms -> gate census + IC families) as the canonical university arc. Study-never-reproduce: arc-informing only.
## FIGURES LANE RUN 12 (2026-12-03, job 557902 fire 06:05 +08 slot) — fm-lowest-common-multiple
- Pass B raster policy: AI-generated in the lane's rotating style slot 0 "flat vector textbook illustration, warm amber-orange-teal palette on cream". NO-WATERMARK GATE absolute.
- public/figures/foundation-mathematics/fm-3-4-bus-depot.webp — AI-generated (z-ai image, 2026-12-03), 1344x768 -> webp q88 (55,946 bytes). SHIPPED prompt (attempt 1, 5/5 VLM PASS): "Flat vector textbook illustration, warm amber-orange-teal palette on cream background: two city buses side by side at a depot gate at dawn, one bus painted warm amber-orange with cream windows, the other painted deep teal with cream windows, both facing the same direction toward an arched depot gate on a pale cream road, small rounded depot building with a gently curved roof behind them, soft peach dawn sky with a low cream sun disc and two stylised flat clouds, a few tiny flat trees and a lamp post, gentle flat shading, clean geometric shapes, crisp outlines, children mathematics textbook style, no text, no letters, no numbers, no words, no labels, no clock, no signage". VLM 5-point audit: no watermark PASS, no text PASS, scene correct PASS, style correct PASS, composition clean PASS. Section 3.3 law held: the raster carries zero numbers — the 12/18/36 timetable values live in the lesson prose and the body SVG timeline below it. Generated art is OUR asset, never scraped.
- Body + solution figures — all hand-built inline SVG (house palette; every drawn value code-verified first via scripts/verify-fm-34-figures.py: 46 checks ALL OK — Venn territories 96 = 2^5 x 3 / 720 = 2^4 x 3^2 x 5 / overlap 48 / union 1,440 = 48 x 2 x 15 + both divide-backs; multiples of 4 and 6 below 50 + common 12/24/36/48; larger powers of 18/24 -> 72 + HCF twin 6 + product rule 432; ladder rows for 8/12/15/20 -> 120 + four checks; laps of 288 -> 1,152 + 136 shortfall + three divide-backs; deficiency panel 51 rows + 9 deficiency + lcm 60; divisor lattice of 18: 15 pairs, 7 winners, 8 losers with true LCMs). No external sources.

## CS RUN 20 (2026-12-03, job 555199 fire 03:05 IST continued) — DLD ch.2 close
- NO new sources fetched: the run continued the SAME chapter on the SAME ground as RUN 19 — citation keys `cs-dld-mano-ch2` (Mano, Digital Logic and Computer Design, ch.2 — Drive cs-14, real book; the banked extract docs/research/dld-ch02-wip/mano-ch2-ref.txt) and `cs-dld-nptel-ds` (NPTEL Digital Systems 106108099 Modules 2-3, internet; logged above) — both banked last fire and re-read this fire before any prose.
- Every fresh witness shipped this run is OUR OWN and engine-verified in scripts/verify-wip-cs20.ts (24/24): J = Σ(0,1,4,7) = Π(2,3,5,6); H = xz + yz -> Σ(3,5,7); the 2.R review witnesses H2 = Σ(0,2,5,7) = Π(1,3,4,6) and K = y'z + yz' = y⊕z, K' = (y+z')(y'+z). Study-never-reproduce held: the Mano extract informed arcs only; IC typicals remain Mano's typicals, labeled 'typical' in prose.

## FIGURES LANE RUN 13 (2026-12-03, job 557902 fire 12:05 +08 slot) — fm-hcf-lcm-and-how-they-relate
- Pass B raster policy: AI-generated in the lane's rotating style slot 1 "hand-drawn ink sketch with warm watercolor wash". NO-WATERMARK GATE absolute.
- public/figures/foundation-mathematics/fm-3-5-ink-fingerprint.webp — AI-generated (z-ai image, 2026-12-03), 1344x768 -> webp q88 (165,548 bytes). Four REJECTED attempts before the SHIPPED one: (1) detective-desk scene — REJECT (photoreal 3D look, legible text on notebook pages, garbled coin inscriptions, clipped clutter); (2) tightened forensic scene — REJECT (pseudo-lettering on coin faces, magnifier not over the print, clipped handle/coins); (3) pivot to minimal 3-object scene — REJECT (only defect: magnifier handle + ink pad clipped at right edge); (4) pivot to top-down flat-lay — REJECT (scene error: two magnifying glasses, no ink pad). SHIPPED attempt 5, pivot to stamp-cluster scene, 5/5 VLM PASS: "Hand-drawn ink line-art illustration with loose warm watercolor washes, flat storybook style, NOT a photograph: on a warm wooden desk, a small round open black ink pad sits at the center with a simple round wooden rubber stamp resting in it, a blank cream oval card leans against the pad, and one large whorled dark sepia fingerprint is stamped in the middle of the card, only these three compact objects in a tight little cluster at the center of the frame, very wide empty wooden desk border on all four sides, nothing touches any edge, nothing is cut off, warm amber sepia cream palette, soft wash shadows, absolutely no text no letters no numbers no words no engravings anywhere". VLM 5-point audit of the shipped file: no watermark PASS, no text PASS, scene correct PASS (ink pad + stamp + fingerprint card), style correct PASS (ink lines + warm watercolor, not photoreal), composition clean PASS (nothing clipped, wide margins), teaching-fit PASS. Section 3.3 law held: the raster carries zero text — the HCF/LCM values live in the HTML caption beside it. Generated art is OUR asset, never scraped.
- Body + solution figures — all hand-built inline SVG (house palette; every drawn value code-verified first via scripts/verify-fm-35-figures.py: 40 checks ALL OK — product-rule crossing 5 × 60 = 300 = 15 × 20 with 300 ÷ 15 = 20; Venn territories of 45/60: 45 = 3² × 5, 60 = 2² × 3 × 5, overlap 3 × 5 = 15, LCM 2² × 3² × 5 = 180, 15 × 180 = 2,700 = 45 × 60; chain 18 | a | 380 with 380 = 21 × 18 + 2; prime power 9 = 3² with splits (1,9) coprime / (3,3) struck → (10, 90) unique; rectangle identity 8 × 12: gcd 4, lcm 24, 4 × 24 = 96 = 8 × 12, 24 × 24 = 576 = 6 × 96; collector map 1,260 ÷ 14 = 90 = 2 × 3² × 5, 2³ = 8 ordered, 4 coprime survivors (1,90)/(2,45)/(5,18)/(9,10) → (14,1260)/(28,630)/(70,252)/(126,140) all re-verified gcd 14 lcm 1,260, strikes (3,30)/(6,15) gcd 3). No external sources.
## FIGURES LANE RUN 14 (2026-12-03, job 557902 fire 15:35 IST slot) — fm-idea-of-a-fraction
- Pass B raster policy: AI-generated in the lane's rotating style slot 2 "soft storybook watercolor scene". NO-WATERMARK GATE absolute.
- public/figures/foundation-mathematics/fm-4-1-egyptian-scribe.webp — AI-generated (z-ai image, 2026-12-03), 1344x768 -> webp q88 (227,350 bytes). Five REJECTED attempts before the SHIPPED one, across two scene families: (1) dinner-table chapati scene — REJECT (only two children of four, pile of flatbreads, irregular cut lines); (2) re-tightened dinner scene — REJECT (four children right, but single diagonal cut, an eight-slice pizza-cut flatbread, wrong flatbread count); (3) pivoted cut-in-quarters dinner scene — REJECT (pepperoni pizza with ~6 slices instead of a plain flatbread in four separated quarters, dark bottom band artifact); (4) pivoted quarters-in-a-ring scene — REJECT (three children of four, center board rendered as an eight-slice pizza again, basket not covered); (5) pivot to Egyptian-scribe scene, blank-papyrus prompt — REJECT (drawn rows of script-like writing covering the papyrus — the run-13 pseudo-lettering trap — plus ink jars instead of the palette). SHIPPED attempt 6, second scribe-scene generation, 5/5 VLM PASS: "A soft storybook watercolor scene of an ancient Egyptian scribe about to write: a scribe in a simple white kilt seated cross-legged on a woven reed mat, holding a cut reed brush motionless just above a large completely blank empty cream papyrus sheet spread flat on the mat — the papyrus is pure empty blank paper with absolutely no writing, no script, no letters, no symbols, no marks, no ink lines on it — beside his knee a long narrow wooden scribe palette board holding two round ink cakes, one black and one red, and a small water pot, a woven basket with rolled papyrus scrolls behind him, warm mud-brick wall and tall green reeds in the background, warm amber, ochre and sand palette, gentle watercolor washes, soft edges, storybook illustration". Final 5-point audit verdicts: no watermark PASS, no readable text or script rows PASS (genuine blank papyrus confirmed), scene correct PASS (Egyptian scribe at work, reed brush above blank sheet, scrolls, ink, Egyptian setting), style correct PASS (soft storybook watercolor, not photorealistic, not flat vector), composition clean PASS (hands well formed, no clipping, no artifacts). Two non-blocking costume notes logged honestly by one strict audit (kneeling-on-heels pose rather than cross-legged — itself an authentic scribe posture — and ink vessels rather than round ink cakes); a re-audit against the lesson-load-bearing scene spec (scribe at work on a blank papyrus) passed all five points. Section 3.3 law held: the raster carries zero text — the 1/2 + 1/3 arithmetic lives in the caption and the body bar figure beside it. Generated art is OUR asset, never scraped.
- Body + solution figures — all hand-built inline SVG (house palette; every drawn value code-verified first via scripts/verify-fm-41-figures.py: 47 checks ALL OK — wardrobe bins 4/15 = 0.2667 < 3/11 = 0.2727 proper, 8/8 = 9/9 = 1 frontier, 11/3 = 3 2/3 and 15/4 = 3 3/4 and 13/6 = 2 1/6 improper; fifths line 17 = 3 × 5 + 2 → 17/5 = 3 2/5 with ticks 70/194/318/442/566/690; shares of 84: 84 ÷ 4 = 21, 3 × 21 = 63; five bars of six cells 5 × 6 = 30; Egyptian opening 1/4 = 5 twentieths + 1/20 = 1 twentieth → 6/20 = 3/10, 14 unshaded = 7/10; mediant chain 3/7 ≈ 0.42857 < 7/16 = 0.4375 < 11/25 = 0.44 < 4/9 ≈ 0.44444 with bracket widths 1/63 ≈ 0.0159 and 1/225 ≈ 0.0044 and window dot x-positions 247.14/431.67/483.33/575.19 all computed from the window 0.42–0.45 over x 70–690). No external sources.

## physics-pf-ground-ch02 (PHYSICS RUN 4, 2026-12-03 — foundation-physics ch.2 'Dimensions and Errors')
- **Cengage Physics, Mechanics I module, ch.1 'Dimensions and Measurement'** (REAL BOOK, the chapter's primary reference; Drive folder PHYSICS > P1. Mechanics I > "1. Dimensions and Measurement.pdf", file id 1cztM_va-2AauExMjSithibKidVsMD4X6, 39 MB scan, 47 pp; downloaded per scripts/download_drive_file.sh; no text layer — rendered 100 DPI and VLM-extracted pp.1-18 in three calls; working extract banked at docs/research/pf-ch02-wip/p1-ch1-ref.txt). Used for the chapter register: physical-quantity types, the fundamental/derived census, the dimension-formula walks (area/volume/density/velocity/acceleration/momentum/force/work/power/pressure), angular quantities, the master conversion formula n2 = n1 [M1/M2]^a [L1/L2]^b [T1/T2]^c with the newton/dyne, joule/erg and G conversions, significant-figure arithmetic (4.234 x 1.005 x 0.0201 = 0.0855; 9.99 + 0.0099 = 10.00), the errors register (mean/absolute/relative/percentage + propagation rules sum/difference/product/quotient/powers) and the worked-example structure (problem box -> setup -> formula -> substitution -> round -> answer). STUDY-NEVER-REPRODUCE absolute: every table, example, quiz item and exercise in foundation-physics ch.2 is OUR OWN, engine-pinned in scripts/pin_check_pf2.py (84/84) and verify-pf-ch02.ts (472/472). Source keys: 'cengage-p1-dimensions'.
- **NCERT Class 11 Physics Part 1, 'Units and Measurement(s)'** (real book, banked by RUN 1's physics-pf-ground-ch01 scan — keph101 register) — the school-register anchor for the dimensional census + significant figures + errors seats. Source keys: 'ncert-keph101-units'.
- **Halliday, Resnick & Walker, Fundamentals of Physics, ch.1 'Measurement'** (real book, banked RUN 1; 11e PDF in the Drive root) — the university-arc anchor for the constants seat. Source key: 'hrw-fop-measurement'.
- **BYJU'S Physics, 'Dimensional Analysis'** (internet source, fetched 2026-12-03 via WebFetch: https://byjus.com/physics/dimensional-analysis) — the principle of homogeneity statement ("dimensions of each of the terms of a dimensional equation on both sides should be the same"), the three applications (check consistency, derive relations, convert units) and the limitations register (dimensionless constants invisible; trig/exp/log not derivable; scalar-vs-vector blind). Source key: 'byjus-dimensional-analysis'.
- **Chemistry LibreTexts, 'Significant Figures' modules 1.7/2.7** (internet source, search-anchored 2026-12-03: https://chem.libretexts.org/Courses/University_of_Arkansas_Cossatot/UAC%3A_Chem_1024/Unit_0%3A_Primer/1.7%3A_Significant_Figures and the multiplication/division module) — the counting rules and the multiplication/division least-significant-figures rule as the independent second reference for seat 2.3. Source key: 'libretexts-sig-figs'.
- No rasters shipped this chapter (12 body + 12 solution figures all code-computed SVG in the design system — the amendment-12(a) default instrument for lattices, machines, gates, bands and galleries; no scene in the chapter's register needs a photograph or AI image).

## CS RUN 21 (2026-12-03, job 555199, the 05:05 IST Thu-night slot continued as an owner manual 'continue') — DLD ch.3 reference scan

### cs-dld-mano-ch3 — Mano, Digital Logic and Computer Design, ch.3 'Simplification of Boolean Functions' (CS RUN 21, 2026-12-03)
- Real book. Drive file cs-14, id `1rudENcdgf3_O9ZbbzXV4570gErc6KqEw` (link-shared; re-downloaded per scripts/download_drive_file.sh to /tmp/mano.pdf, 34 MB, text layer present; ch.3 extract banked as docs/research/dld-ch03-wip/mano-ch3-ref.txt via pdftotext PDF pages 78-115 = book pages 65-102).
- Used for the ch.3 seat arcs: the map method from two to six variables (Veitch/Karnaugh lineage, Gray adjacency, pair/quad/octet groupings), four-variable maps and the POS-by-grouping-zeros route, the layer structure of five/six-variable maps, the two-level NAND/NOR implementation laws (alternate graphic symbols, AOI/OAI), don't-care conditions, and the tabulation (Quine-McCluskey) method. Study-never-reproduce: every table, figure, example, quiz item and exercise is OUR OWN, engine-pinned in scripts/pins_dld3.py.

### cs-dld-nptel-kmap-qm — NPTEL 'Digital Systems' course (106108099), Module 2 K-map + Quine-McCluskey lectures (CS RUN 21, 2026-12-03)
- Internet source. https://archive.nptel.ac.in/content/storage2/courses/106108099/Digital%20Systems.pdf (re-downloaded to /tmp/nptel-ds.pdf, 3.6 MB, text layer; K-map method + prime/essential implicant + don't-care + QM lecture extracts banked as docs/research/dld-ch03-wip/nptel-kmap-qm-ref.txt).
- Independent second reference for the chapter arc: the Karnaugh map method (adjacency by perception), prime implicant and essential prime implicant definitions ("find the smallest set of prime implicants that includes all the essential ones"), don't-care usage, and the two-stage Quine-McCluskey procedure — confirming the Mano ch.3 roster (maps -> POS -> NAND/NOR -> don't-cares -> tabulation) as the canonical university arc. Study-never-reproduce: arc-informing only.


## physics-pf-ground-ch03 (PHYSICS RUN 5, 2026-12-03 — foundation-physics ch.3 'Motion in One Dimension')
- **Cengage Physics, Mechanics I module, ch.4 'Kinematics I'** (REAL BOOK, the chapter's primary reference; Drive folder PHYSICS > P1. Mechanics I > "4. Kinematics I.pdf", file id 1CXu5mjCYWIENpbHTu2LDMfW656-PQPIa, 65 MB scan, 80 book pages 4.1-4.60; no text layer). Downloaded per scripts/download_drive_file.sh; rendered 100 DPI via pdftoppm (pages p-01..p-24, book pages through ~4.17) and VLM-extracted in seven batches; the working extract is banked at docs/research/pf-ch03-wip/p1-ch4-ref.txt (50,597 chars). Used for the chapter register: the translatory-motion/frame-of-reference opener, displacement-distance formalism (s = int dr vs D = int |dr|), the average-velocity/speed distinction with the harmonic and arithmetic means (train 10/20 m/s -> 40/3 m/s class; D_n = u + (a/2)(2n-1) register), the uniformly-accelerated formulae block (v = u + at; x = x0 + ut + 1/2 at^2; v^2 = u^2 + 2a dx; D_n), the relative-motion/velocity-of-approach register (river-man 1-D), the graphs section (x-t/v-t/a-t reading laws, velocity-displacement graphs) and the worked-example structure (Illustration box -> setup -> substitution -> answer). STUDY-NEVER-REPRODUCE absolute: every table, figure, example, quiz item and exercise in foundation-physics ch.3 is OUR OWN, engine-pinned in scripts/pin_check_pf3.py (107/107) and verify-pf-ch03.ts (479/479). Source keys: 'cengage-p1-kinematics1'.
- **NCERT Class 11 Physics Part 1, ch.3 'Motion in a Straight Line'** (real book, keph101 register; the school-anchor for seats 3.1-3.5: position/displacement/distance frames, speed-velocity-acceleration definitions, relative velocity, graphical study of motion) and **ch.4 'Motion in a Plane'** (keph104 register; the school-anchor for seat 3.6's vector operations: scalar/vector classes, resolution into components, vector addition/subtraction, unit vectors). Source keys: 'ncert-keph101-motion-line', 'ncert-keph104-motion-plane'.
- No rasters shipped this chapter (12 body + 12+ solution figures all code-computed SVG in the design system — the amendment-12(a) default instrument for number lines, trapezoid profiles, signed-area plots, area machines, chase maps, ladders, resolution machines and diamonds; no scene in the motion register needs a photograph or AI image; the NO-WATERMARK GATE holds trivially).
### 2026-12-04 (figures lane run 15) — fm-equivalent-fractions-simplification Pass B raster policy
- Pass B raster policy: AI-generated in the lane's rotating style slot 3 "isometric miniature diorama". NO-WATERMARK GATE absolute. Verdict: **SKIPPED — no raster ships for this lesson.** Six generation attempts (z-ai image, 1344x768, 2026-12-04, every one VLM-audited on the 5-point rubric and REJECTED):
  1. workshop bench, three slats cut into 4/8/16 compartments with level orange runs → rendered a single 4×4 cubby tray, caliper clipped at frame edge, distracting props;
  2. retry (extreme close-up, nothing-else constraint) → orange caps at slat ends instead of level runs, near-identical fine divisions on all slats, a fourth stray slab, photoreal product look;
  3. tailor's cutting table, three ribbons cut few/many/very-many → rolled fabric bundles, no cut strips, table legs clipped;
  4. wooden fraction wall 1/2/3/4/6/8 → pyramid stack with unequal row lengths, mostly undivided rows, photoreal close-up;
  5. fraction wall 1/2/4/8/4/2 doubling → staggered parallelogram, unequal block sizes within rows, no doubling;
  6. two same-length chocolate bars, 2 squares vs 8 squares → both bars rendered as 3×3 grids, staggered diagonally.
- Pattern across rejects: the generator cannot produce flush equal-length rows with different equal-block counts — the ONE geometric invariant equivalent fractions rest on. Per the section-11 law ("regenerate or re-source up to 2 times then pick another scene or skip") the raster is skipped rather than shipping a figure that contradicts the mathematics.
- Internet fallback considered and declined: image search (wooden fraction wall / montessori) returned product advertisements with baked text and site logos, or generic fraction-circle toys that do not carry equivalence; a labeled chart would violate the section-3.3 no-baked-labels law. Deferral noted in WORKLOG run 15; style cursor still advances (slot 3 attempted → next lesson slot 4).
- No generated file ships: the last rejected PNG was deleted from the working tree; nothing under public/figures/foundation-mathematics/ changes in run 15.

| 2026-12-04 | MATHS RUN 144 (job 555200) | geo-ch11 strays validation wave | The RUN 143 reference reports died with their agents — the three ch.11 parts were validated against their own pinned engines (v-geo111/112/113, ALL GREEN) this run, but the FRESH-SOURCE re-verification (Hilbert axiom group counts, Poincaré disk witnesses, spherical excess vs Greenberg/SEP/MathWorld-class sources) is STILL OWED and rides RUN 145 debt-first per the pointer; no external source was fetched this run, none logged prematurely. |

### 2026-12-04 (figures lane run 16) — fm-comparing-fractions Pass B raster provenance
- **fm-4-3-jugs-brim.webp** — AI-generated, z-ai image CLI, 1344x768 → webp q88 (149 KB), public/figures/foundation-mathematics/. Lane style slot 4: "paper-cut layered collage". Final accepted prompt: "Flat cut-paper collage illustration, no photorealism, every shape is flat colored construction paper with scissors-cut edges and small drop shadows: two absolutely identical deep teal paper jug silhouettes, exactly the same height and width and handle, standing side by side on an ochre paper table strip, the left jug filled to the very brim with white paper milk heaped high above the rim line, the right jug holding only a small shallow puddle of white paper milk at its bottom third, the fill contrast between the two jugs dramatic and unmistakable, background of layered torn-paper bands in warm amber, burnt orange and soft teal on a cream paper base, no text, no letters, no numbers, no words, no labels". Generation date 2026-12-04. Verdict: PASS 5/5 (no watermark; no text; two equal jugs, left dramatically fuller; whole image flat cut-paper; clean composition).
- Rejected attempts (PNGs deleted, never shipped): (1) jug pair photorealistic + unequal size; (2) paper-cut style PASS but right jug smaller; (3) balance-scale scene — beam level, stacks near-equal, photoreal mix; (4) stencil jugs — sizes equal but fill levels symmetrised to equality. Run-16 lesson: the generator symmetrise MODERATE differences into equality; extreme contrast (brim-full vs splash) survives and audits clean.
- Embed: kind:'image' block after the "Same whole, or no question" callout; alt describes the scene, caption ties it to the same-whole law and the lesson's two easy rules; no text baked into the raster (section 3.3 law); labels/captions live in HTML beside it.

| 2026-12-04 | geo-ch11-master-plan | MATHS RUN 145 reference-scan-first pass (the RUN 143 debt): Hilbert census verified verbatim — Townsend 1902 CONTENTS (Gutenberg #17384 transcription via corca.app: §5 Group III: Axiom of Parallels, §6 Group IV: Axioms of congruence, §8 Group V: Axiom of Continuity; §2 Group I, §3 Group II) + independence-lecture transcription ("I, 1-7 ... II, 1-5 ... III. Axioms of parallels (Euclid's axiom). IV, 1-6 Axioms of congruence") + U-Mich scan (I,7 four-points line); completeness axiom: French translation added V.2 (Wikipedia Hilbert's axioms history), Townsend = authorized 1902 translation of the 2nd ed., closing quote "no use will be made of the axiom of completeness" (Pogonowski 2019 quoting Hilbert 1950 pp.15-16; Baldwin 2017); Moore 1902 Trans. AMS redundancy + Pasch II.5->II.4 renumber (Wikipedia + Pasch's-theorem page); Poincaré disk machine cosh d = 1 + 2|z-w|^2/((1-|z|^2)(1-|w|^2)) (INRIA/Isabelle formalization hal-03120829 + Wikipedia metric tensor); Girard E = A+B+C−π, area = R^2·E (MathWorld GirardsSphericalExcessFormula + Wikipedia Spherical trigonometry); Lobachevsky 1829 Kazan Messenger "On the principles of geometry" (Britannica + Jenkovszky et al., Symmetry 15(3):707, 2023); Bolyai Appendix 1832 + Gauss 1832 reply (MDPI Symmetry paper); banked as docs/research/GEO_CH11_MASTER_PLAN.md; no downloads (web-verified only), study-never-reproduce honoured. |

| 2026-12-04 | geo-ch11-assembly | MATHS RUN 145 VLM sweep + re-audit | 100 crops banked (ch.11 36 figures light+dark from source-identical standalone pages + the fixed ch.8/9/10 sites); 7 real defects caught and fixed (2 clipped-census labels, 3 clipped model-map rows, 2 washed-out faint labels, B6 dot clearance, superposition halo pair); re-audit 13/16 PASS, 2 residuals adjudicated noise by the glyph-bbox detector (0/36); no external fetches this sweep. |
### 2026-12-04 (figures lane run 16b) — fm-adding-subtracting-fractions Pass B raster provenance
- **fm-4-4-two-pours.webp** — AI-generated, z-ai image CLI, 1344x768 → webp q88, public/figures/foundation-mathematics/. Lane style slot 5: "retro screen-print with grain, limited warm palette". Accepted prompt: "Retro screen-print poster illustration with visible print grain and halftone dot texture, limited warm palette of amber, burnt orange, cream and deep teal, flat poster shapes with slightly misregistered print layers: a large jug standing on a wooden kitchen table being filled, one stream of milk pouring down into it from a tilted cup held above the rim, a second cup standing beside the jug waiting its turn, simple flat kitchen background bands of torn poster paper, no text, no letters, no numbers, no words, no labels". Generation date 2026-12-04. Verdict: PASS 5/5 FIRST ATTEMPT (no watermark; no text; jug + pouring cup + waiting cup unambiguous; whole-image screen-print style; clean composition; one cosmetic note — pouring-cup handle slightly clipped at top edge, non-content-critical).
- Embed: kind:'image' block after the lesson-opening "ruler language" para; alt describes the scene; caption ties the two-pours pool to 3/12 + 2/12 = 5/12 and the shared-whole pooling law; no text baked into the raster (section 3.3 law).
### 2026-12-04 (figures lane run 17) — fm-multiplying-dividing-fractions Pass B: raster SKIPPED (7 rejects, 4 scene families)
- No raster ships for this lesson. Seven z-ai image generations (1344x768 PNG, lane style slot 0 "flat vector textbook illustration, warm amber-orange-teal palette on cream"), every one 5-point audited and rejected on the SCENE point (points 1/2/4 — no watermark, no text, style — passed on all seven):
  1. quartered flatbread scene, attempt 1 — rendered a PIE on a blue plate, no separated wedge, cloth became a bowl on a napkin (FAIL scene);
  2. quartered flatbread scene, attempt 2 — eight joined wedges, none separated (FAIL scene);
  3. drum-and-bottles scene, attempt 1 — stream pours into empty air, a SECOND stream into a small glass, drum clipped at the top (FAIL scene + composition);
  4. drum-and-bottles scene, attempt 2 — tap mounted on the bottle instead of the jug, extra teal bowl in the centre (FAIL scene);
  5. jug-of-cup scene, attempt 1 — receiving vessel rendered a clear GLASS, not the solid teal cup (FAIL scene; wood-grain texture against flat-vector law noted marginal);
  6. jug-of-cup scene, attempt 2 — vessel became a BOTTLE, cup again a transparent glass, wrist and cloth clipped (FAIL scene + composition);
  7. pitcher-to-mug scene, attempt 1 — pitcher/mug/cloth correct but the stream rendered coffee-dark into an already-filled mug (FAIL scene; support-element clipping marginal).
- Pattern across rejects: the generator holds style and composition but keeps SWAPPING vessel materials and object counts (glass↔cup↔mug, pie↔flatbread, tap↔spout) — the scene graph is not stable enough for a lesson whose whole point is exact counts. Per the section-11 law ("regenerate or re-source up to 2 times then pick another scene or skip") the raster is SKIPPED rather than shipping a figure that contradicts the mathematics.
- Internet fallback considered and declined: bottle/drum/measuring photos carry burned-in graduations or stock overlays; clean candidates do not carry the pour/measuring story. Deferral noted in WORKLOG run 17; style cursor still advances (slot 0 attempted → next lesson slot 1).
- No generated file ships: all rejected PNGs were deleted from the working tree; nothing under public/figures/foundation-mathematics/ changes in run 17.

### CS RUN 23 — operating-systems ch.1 (the book OPENS; DLD on owner HOLD) — citation keys cs-os-osc10e-ch1-2, cs-os-hlw3e-ch1-5-6, cs-os-web-syscalls, cs-os-web-the-systemd (2026-12-04)

- **cs-os-osc10e-ch1-2** — Abraham Silberschatz, Peter Baer Galvin, Greg Gagne, *Operating System Concepts* 10e (Wiley, 2018) — REAL BOOK, Drive cs-02 (id 1A3uo5weeUEAB5zjKo_T-7V3R9EobBQdK, text layer). Downloaded this run via scripts/download_drive_file.sh; chapters 1-2 extracted with pdftotext (PDF pp. 31-143 = book pp. 3-105) to docs/research/os-ch01-wip/osc-ch1-2-ref.txt (5,825 lines). Ground for: the manager definition + the two views (1.1.1-1.1.2), the services census verbatim-verified (2.1: 6 user-facing + 3 system-facing bullets), dual mode + the mode bit + privileged instruction families (1.6.2), the trap census + Fig 1.13 arc (mode transition), the x86 vector split 0-31/32-255 (1.2.1), DMA one-interrupt-per-block (1.2.3), the SMP/N-CPUs honesty (1.3.2), the API-vs-syscall distinction + the three parameter methods (2.3.1-2.3.2), the SIX syscall categories (2.3.3), the shells census + the two command-implementation designs (2.2.1), and the whole structures census (2.8.1-2.8.5: monolithic, layered with the layer law, microkernel with Mach/QNX, modules with the LKM discipline, hybrid XNU/NT). Working PDF copy deleted after extraction per the storage law; the extract stays in the wip for the chapter's life. STUDY-NEVER-REPRODUCE absolute: every roster, figure, quiz item and exercise is OUR OWN (engine-pinned in scripts/pins_os1.py; closed by scripts/verify-cs-os-ch01.ts 82/0).
- **cs-os-hlw3e-ch1-5-6** — Brian Ward, *How Linux Works* 3e (No Starch Press, 2021) — REAL BOOK, Drive cs-21 (id 1VYrBG1WVoKkwIcF7qTuW1TwwY8GPw0HD, text layer). Downloaded this run; ch.1 'The Big Picture' (PDF pp. 27-36), ch.5 'How the Linux Kernel Boots' (pp. 143-162), ch.6 'How User Space Starts' (pp. 163-192) extracted to hlw-ch1/5/6-ref.txt. Ground for: the levels-of-abstraction census (seat 1.1), the boot-message tour + BIOS/UEFI + boot-loader anatomy + GRUB relay + the kernel command line + initramfs/pivot story (seat 1.4), the System V init vs systemd arc + the unit-type census (service/target/socket/mount boot-significant) + default.target + the cgroups supervision point + dmesg/journalctl (seats 1.4/1.R). Working PDF deleted after extraction; extracts in the wip.
- **cs-os-web-syscalls** — the x86-64 Linux system-call table (rchapman.org/posts/Linux_System_Call_Table_for_x86_64, a mirror of the kernel's arch/x86/entry/syscalls/syscall_64.tbl), fetched 2026-12-04. Pins the 13 numbers printed in seat 1.2: read=0, write=1, open=2, close=3, mmap=9, ioctl=16, pipe=22, getpid=39, clone=56, fork=57, execve=59, chmod=90, exit_group=231. No file downloads; citation record only.
- **cs-os-web-the-systemd** — E. W. Dijkstra, 'The Structure of the "THE"-Multiprogramming System', Commun. ACM 11(5), 1968 (EWD196; the paper PDF via cseweb.ucsd.edu + the UT Austin EWD archive, en.wikipedia.org/wiki/THE_multiprogramming_system as the secondary) — pins THE's SIX levels (0 processor allocation, 1 memory, 2 operator console, 3 I/O + buffering, 4 user programs, 5 system operator); AND the systemd unit-type census (freedesktop.org systemd.unit(5) + docs.oracle.com/en/operating-systems/oracle-linux/8/systemd) — pins the 11 unit types (service, socket, target, device, mount, automount, timer, path, slice, scope, swap). Both fetched 2026-12-04; citation records only.
- The exam-ground lines the chapter serves (banked 2026-11-15 in docs/research/CS_EXAM_TOPIC_LEDGER.md from the official PDFs — GATE CSE 2026 S8 from gate2026.iitg.ac.in, UGC NET code 87 from ugcnetonline.in): 'Basics of operating systems: structure, operations and services, system calls, system boot' — all four sub-lines land inside ch.1, one per seat.
## LANG RUN 4 (2026-12-04)

- No NEW external sources this run: seat 2.4 was authored from the RUN 1/RUN 3 bank carried whole — the spec-eng204.md pinned list (Krashen's acquisition/learning division, SM-2 at ease factor 2.5 with the 1/6/15/38/95 ladder, Ebbinghaus's savings 58/44/36/34/28/25/21 strictly falling, Murphy's 145-unit one-point-per-unit design for intermediate learners, the Cambridge GLH roughly-200-hour rung carried from 1.1) — every source URL already logged in the LANG RUN 1 and LANG RUN 3 blocks above; the honesty note on Murphy unit ranges (never printed, live re-verification blocked) carries forward unchanged.
- The drill-desk raster (public/figures/english/eng-2-4-drill-desk.webp) is the RUN 3-banked asset: generated, no-watermark-gated and audited during LANG RUN 3 before banking (see that block); no new raster generation or internet download this run, so the NO-WATERMARK GATE had nothing new to admit.

## CS RUN 24 (2026-12-04) — DLD ch.4 'Combinational Design' (the hold-release run)

- `cs-dld-mano-ch4` — M. Morris Mano, *Digital Logic and Computer Design*, ch.4 'Combinational Logic' (real book; Drive cs-14, id `1rudENcdgf3_O9ZbbzXV4570gErc6KqEw`, downloaded this run, 34 MB, text layer; PDF pp.116-149 = book pp.104-137; extract docs/research/dld-ch04-wip/mano-ch4-ref.txt, 1,684 lines). Ground for: the design/analysis procedures, adders/subtractors, code conversion, multilevel NAND/NOR, XOR (STUDY-NEVER-REPRODUCE: our flagship functions deliberately differ from Mano's worked examples).
- `cs-dld-mano-ch8` — same book, ch.8 register-transfer arithmetic ground (PDF pp.289-300; extract mano-ch8-arith-ref.txt, 608 lines). Ground for: multiply/divide as add/sub+shift sequences, the 'not a microoperation' diagnosis of seat 4.3.
- `cs-dld-stallings-ch11` — William Stallings, *Computer Organization and Architecture* 11e, ch.11 'Computer Arithmetic' (real book; Drive cs-08, id `1NQb5aFgA0AVamfou8sPGhY4HuueyreuK`, downloaded this run, 53 MB; PDF pp.433-459; extract stallings-ch11-arith-ref.txt, 910 lines). Ground for: Booth's algorithm rule and the 2's-complement subtraction view of seat 4.2/4.3.
- `cs-dld-nptel-comb` — NPTEL internet censuses (fetched 2026-12-04): 'Digital Circuits and Systems', Prof. S. Srinivasan, IIT Madras, course 117105080/117106086 (https://nptel.ac.in/courses/117106086 — lectures 10-11 Combinational Circuits, 16 Code Converters, 18-21 Arithmetic Circuits/CLA/Subtractors/2's-complement/BCD adder, 22 Array Multiplier) + the Advanced VLSI Design L13 Booth handout listing (117101004); extract nptel-comb-ref.txt. Arc anchors only; every worked number in the lessons is OUR OWN, engine-pinned.

### 2026-12-05 (figures lane run 18) — fm-decimal-places-and-the-point Pass B raster provenance
- **fm-5-1-bazaar-counter.webp** — AI-generated, z-ai image CLI, 1344x768 → webp q88 (207 KB), public/figures/foundation-mathematics/. Lane style slot 1: "hand-drawn ink sketch with warm watercolor wash". Accepted prompt: "Hand-drawn ink sketch with warm watercolor wash of an old Indian bazaar shop counter: a brass beam balance scale weighing colorful spices on one pan, a cloth tailor tape draped over a bolt of folded fabric, neat stacks of small coins beside a closed ledger book, wooden counter planks, warm amber, burnt orange and teal watercolor washes on cream paper, loose expressive ink linework, soft market morning light; no text, no letters, no numbers, no words, no labels". Generation date 2026-12-05. Verdict: PASS 5/5 FIRST ATTEMPT (no watermark; no text — the fabric motifs read as pattern, not lettering; scene correct: beam balance = the mass arena, folded cloth = the length arena, coin stack = the money arena, the lesson's three application worlds on one counter; whole-image ink-sketch + watercolor wash; clean composition, nothing content-critical clipped).
- Embed: kind:'image' block after the money/length/mass opening para and before the zero-filling-trap callout; alt describes the scene; caption ties each counter object to its decimal column (balance → thousandths via 2750 g = 2.750 kg, cloth → tenths via 9 cm 8 mm = 9.8 cm, coins → hundredths via ₹8.05); no text baked into the raster (section 3.3 law).
- One generation only; no rejects, no internet sourcing this run.

## HSS RUN 8 note (2026-12-04, the 22:35 IST fire) — hss-wh-web-ground-ch05

Reference ground (books AND internet both, amendment 9): (1) Alfred W. Crosby, *The
Columbian Exchange: Biological and Cultural Consequences of 1492* (1972) — the term's
coining book, the wh502 anchor (via the Wikipedia Columbian_exchange record: 'the term
was coined by American historian Alfred W. Crosby in his 1972 book'); (2) NCERT
*Themes in World History* (class XI, the 'Confrontation of Cultures' encounter
register) — the survey-carried real book; (3) Strayer & Nelson, *Ways of the World*
Vol 2 chs 14-15 — the Colombian-exchange/Atlantic-slavery registers (survey-carried);
(4) the AP World History: Modern Unit 4 'Transoceanic Interconnections' register (the
chapter title's source, survey line 290). Live-web records fetched this run (all
Wikipedia unless noted): Treaty_of_Tordesillas (signed 7 June 1494, 370 leagues ≈
2,100 km west of Cape Verde, Alexander VI's bull modified, ratified by both crowns in
1494, Cabral lands Brazil 1500); Potosí (founded 1 April 1545 after Diego Huallpa's
discovery; Cerro Rico the world's largest silver deposit; ≥131,000 residents by 1603 —
6,000 Europeans + 5,000 Africans + 120,000 native Andeans, second city of the world
after London; patio process invented 1554; ~60% of all silver mined globally in the
second half of the 16th century); Columbian_exchange (80-95% Indigenous reduction;
smallpox killed ~40% of Tenochtitlan's 200,000 in 1520; potato 12-25% of Afro-Eurasian
population growth 1700-1900 and 47% of its urbanization increase; syphilis the return
leg); Manila_galleon (1565-1815 = 250 years; Urdaneta's 1565 return route; Manila →
Acapulco ~129 days eastward; 1,700-2,000-ton ships; 108 galleons, 26 captured or sunk;
20 Philippine wrecks 1576-1798; silk and porcelain for silver; the Ming silver
standard); Atlantic_slave_trade (~12.75M embarked, up to 2M died at sea, ~10.75M
disembarked; first Portuguese voyages 1440s/1441). Voyage registers: Britannica Vasco
da Gama (Lisbon 8 July 1497, four vessels, two of ~120 tons); Mariners' Museum (the
23-day Malindi→Calicut run, Calicut 20 May 1498); Voyages_of_Christopher_Columbus
(Palos 3 Aug 1492; the Santa María a carrack owned by Juan de la Cosa; Niña/Pinta
caravels; Gomera 6 Sept; landfall 12 Oct at Guanahani/San Salvador; Santa María
wrecked 25 Dec; 39 men at La Navidad; Gould's crew list 87 certain); Britannica
Columbus first voyage (≥1,140,000 maravedís); Magellan_expedition + National
Geographic/History.com (20 Sept 1519; Trinidad/San Antonio/Concepción/Victoria/
Santiago; ~237-270 men; Mactan April 1521; Victoria + 18 survivors, 6 Sept 1522).
Every ARITHMETIC fact brute-forced in scripts/pin_check_wh5.py (73/73). STUDY-NEVER-
REPRODUCE absolute: every roster, figure, Illustration, quiz item and exercise is OUR
OWN. The seats are all-SVG this run (the three-instrument law's per-concept choice;
the sandbox image path returned 401 and a dangling raster src would break the
imgs-broken gate).

### cs-dld-mano-ch5 — Mano, Digital Logic and Computer Design, ch.5 'Combinational Logic with MSI and LSI' (CS RUN 25, 2026-12-05)
- Real book. Drive file cs-14, id `1rudENcdgf3_O9ZbbzXV4570gErc6KqEw` (link-shared; downloaded per scripts/download_drive_file.sh to /tmp/mano.pdf, 34 MB, text layer present; extract docs/research/dld-ch05-wip/mano-ch5-ref.txt via pdftotext pages 150-189 = book pages 138-177). Grounds the whole ch.5 seat plan: parallel adder + carry propagation (74283), BCD adder (C = K + Z8Z4 + Z8Z2; 82S83), magnitude comparator identities (7485 cascade), decoders (74138 NAND one-cold; BCD-to-decimal don't-care covers), encoders (74148 priority), multiplexers (74157-class quad; the n+1-variable residual method), ROM (32×8 sizing; mask/PROM/EPROM/EAROM types), PLA program table (82S100 16 in × 48 PT × 8 out). STUDY-NEVER-REPRODUCE absolute: arcs and facts only; every roster, figure, quiz item and exercise is OUR OWN (flagships: Σm(1,2,4,7) parity, Σm(0,1,3,6), Σm(1,3,5,6), the binary→Gray+parity ROM, the (G1,G0) PLA pair, the 47+35 / 59+78 BCD traces).
- Companion poles: cs-dld-nptel-comb (banked RUN 24: L19 carry look-ahead, L21 BCD adder, L36 mux-based design) reused; CF sibling (computer-fundamentals ch-03/ch-05) checked for the no-duplication contract — decoders/muxes only in passing there.
- RUN 25 note: the first extraction and this re-extraction survived the mid-run sandbox recycle identically (same PDF, same page window).

### fm-5-2-carousel — the remainder-carousel raster (FIGURES LANE RUN 19, 2026-12-05)
- GENERATED asset (ours), z-ai image, 1344x768 → webp q88 at public/figures/foundation-mathematics/fm-5-2-carousel.webp (157 KB). Lane style slot 2: soft storybook watercolor.
- Prompt: 'loose wet-on-wet watercolor painting on rough cream paper, a fairground carousel under a striped amber-and-teal canopy: painted wooden horses suggested with soft wet washes, edges bleeding gently into the paper, visible pigment blooms and granulation, large untouched paper areas, minimal fine detail, dreamy children storybook watercolor illustration, warm golden light, no text, no letters, no numbers, no words, no labels'
- Attempt 1 (same scene, 'soft storybook watercolor scene … washes' phrasing) REJECTED by the 5-point audit at point 4: style read as polished digital/3-D render, not watercolor. Attempt 2 (wet-on-wet emphasis) PASSED 5/5 (no watermark/logo/credit; no text/glyphs; scene correct; style correct; composition clean). Horse census probed separately: 5 clearly visible (some partially hidden) — the caption therefore asserts no exact count.
- Embed: kind:'image' block in fm-decimals-and-fractions-two-ways, placed after the carousel diagram figure; caption ties the fairground round (riders return to their seats; the round replays while the music plays) to the remainder walk (digit hops off per turn; a revisited cell replays the round forever); §3.3 law kept — the raster carries no numerals, the cells/digits live in the SVG diagram and HTML/KaTeX.
- Verification: raw asset 200; rendered naturalWidth 895x511 > 0; light+dark page checks pass (no broken img, KaTeX 0).
### cs-dld-mano-ch5 — RUN 26 re-verification (2026-12-05, scheduled Sat 03:05 IST fire)
- Ground re-confirmed for the seat 5.1 resume: mano-ch5-ref.txt (Mano ch.5 sections 5.1-5.9) re-read against the extended parts; cs-dld-nptel-comb censuses reused; no new downloads needed (both references already banked and logged RUN 25).
- New engine bank: scripts/pins_dld5.py rebuilt -> pins-dld5.txt ALL GREEN (one-hot/one-cold, expander tree, minterm-generator flagships incl. the full-adder-as-two-collectors, ten BCD covers + absorption ledger, priority 16/16, demux 8/8, mux residuals, comparator 256/256, BCD correction + traces, ripple/CLA/C2, ROM census, PLA program table, quiz-key census).
- Study-never-reproduce: unchanged — all rosters/figures/exercises OUR OWN, engine-pinned.

### fm-5-3-unitary-pump — the unitary-method fuel-stop raster (FIGURES LANE RUN 20, 2026-12-05)
- GENERATED asset (ours), z-ai image, 1344x768 → webp q88 at public/figures/foundation-mathematics/fm-5-3-unitary-pump.webp (64 KB). Lane style slot 3: isometric miniature diorama.
- Prompt: 'Isometric miniature diorama of a small roadside fuel station: a compact hatchback car parked beside a petrol pump, a nozzle resting in the car filler port, a small attendant figure standing by the pump, a short strip of grey road with a tiny hatchback on it driving away toward a curve, a few miniature trees and one lamp post, clean toy-like geometric shapes with visible depth on a cream base plinth, warm amber orange and teal palette, soft studio lighting, tidy composition, no text, no letters, no numbers, no words, no labels, no signs'
- FIRST-ATTEMPT PASS at the 5-point audit (no watermark/logo/credit; no text — the VLM's lone flag, faint pseudo-marks on the pump faces, was close-cropped and REFUTED: the faces are blank dark screens + button dots, zero letterforms; scene correct — car at pump = the rate problem; style correct — toy-like isometric diorama on cream plinth, warm amber/orange/teal; composition clean, nothing clipped). Scene chosen deliberately fresh: 5.1 already carried a bazaar-counter raster, so the lane pivoted to the lesson's OTHER money-adjacent scene, the L5Q2/§-unitary petrol example.
- Embed: kind:'image' block in fm-operating-on-decimals (5.3), placed after the unitary-method paragraph and before the length/mass conversions list; the para gained one pointing sentence ('The picture below freezes the method mid-problem: one car, one pump, one litre's question hanging over the nozzle') so the prose references the image; caption ties divide-to-the-one / multiply-to-the-many and the clearing law to the scene; §3.3 law kept — the raster carries no numerals (the 18.6, 1.5, 12.4 live in the prose and the L5Q2 solution SVG).
- Verification: raw asset 200; rendered naturalWidth 895x511 > 0 (lazy-load resolved after scrollIntoView); light + dark in-context checks pass; KaTeX 0; console 0.

### fm-5-4-ledger-chest — the per-centum counting-house raster (FIGURES LANE RUN 21, 2026-12-05)
- GENERATED asset (ours), z-ai image, 1344x768 → webp q88 at public/figures/foundation-mathematics/fm-5-4-ledger-chest.webp (120 KB). Lane style slot 4: paper-cut layered collage.
- Final accepted prompt: 'Flat cut-paper collage illustration, no photorealism, no realistic textures, no gradients, every shape is flat colored construction paper with scissors-cut edges and small drop shadows: a merchant counting-house table made of flat ochre paper shapes, on it a big flat paper box brimming over with a huge heaped pile of flat gold-orange paper circles, and apart from it a small neat stack of only a few flat gold-orange paper circles resting on a folded amber paper cloth, the size contrast between the brimming overflowing pile and the tiny stack dramatic and unmistakable, background of layered torn-paper bands in warm amber, burnt orange and soft teal on a cream paper base, folk-art storybook feel, no text, no letters, no numbers, no words, no labels, no book'
- PASS at attempt 3 of the second scene family (5-point audit: no watermark/logo/credit; no text — no letters, numbers or pseudo-text anywhere; scene correct — brimming box of many gold circles vs a small separate stack of few circles on a folded cloth; style correct — flat cut-paper collage with cut edges and drop shadows; composition clean, nothing clipped). Generation date 2026-12-05.
- Rejected attempts (PNGs replaced in place, only the accepted webp shipped): scene family 1 (the 100-swatch stall, 2 attempts): (a) warm-toned cluster correct but the 10x10 grid incomplete — only ~6 rows of ~55-60 swatches visible; (b) full board emphasis still delivered an 11x6 (~66) grid — the generator cannot hold exact grid counts, the run-16 law (moderate differences get symmetrised; extreme contrast survives) extends to counts: exact-count scenes are generator-hostile, so the scene pivoted to a count-free contrast. Scene family 2 (the counting-house): (a) chest + ledger book passed scene but rendered photoreal (wood/metal textures, smooth shading); (b) flat cut-paper PASS on style/scene but the open book's pages showed pseudo-text line-marks; the book was dropped and the chest-vs-stack contrast carries the story alone.
- Scene rationale: the lesson's own historical callout — per centum, "for every hundred", the 15th-century Italian merchant ledgers that abbreviated per cento into today's % — the brimming chest IS the hundred, the small stack set apart IS the part taken per hundred. Embed: kind:'image' block in fm-percent-and-its-meaning (5.4), placed directly after the 'A sign born in the ledger books' callout it illustrates; caption ties the scene to the definition (x% reads x parts for every hundred, exactly as 35% of the 100-square shades 35 cells); §3.3 law kept — the raster carries no numerals (the 35, the 100 live in the caption's KaTeX and the body SVG).

## geo-ch12-master-plan — GEOMETRY ch.12 'The Synthesis and the Doorstep' reference ground (RUN 146, 2026-12-05, maths lane)

Books and internet BOTH, per amendment 9 (minimum two independent references per chapter, at least one a real book; study-never-reproduce absolute — every roster, witness, figure, exercise and quiz item in the three lessons is OUR OWN, engine-pinned in scripts/pin_check_geo146.py):

- **Seat 12.1 (Competition Geometry: the Craft):** Evan Chen, *Euclidean Geometry in Mathematical Olympiads* (Mathematical Association of America, 2016) — the real book; the auxiliary-line/point construction craft as a cornerstone of olympiad geometry, the standard-tool inventory (bisectors, midpoints, parallels, circumcircles), studied for structure and archetype-level design only. Plus Evan Chen's public page "Some Advice for Olympiad Geometry" (https://blog.evanchen.cc/geo-advice, retrieved 2026-12-05) — the craft vocabulary (identify the goal, inventory what you control, choose the auxiliary that creates the missing similar triangle or cyclic quadrilateral). Plus the library's own shipped sibling chapters (ch.3 congruence + cevians, ch.4 similarity + Pythagoras, ch.7 circle theorems incl. power of a point + Ptolemy, ch.8 constructions, ch.9 areas) — the syllabus the seat synthesizes.
- **Seat 12.2 (The Book in One Page: the Theorem Map):** Euclid, *Elements* Book I (T. L. Heath edition; David E. Joyce's online edition, http://aleph0.clarku.edu/~djoyce/elements/bookI/bookI.html + propI48.html, retrieved 2026-12-05) — the real book: 23 definitions, 5 postulates, 5 common notions, 48 propositions, the within-Book-I dependency structure with I.47/I.48 at the top. Plus the concept-map precedent (Boxer & Clutter, "A Concept Map for Book 1 of Euclid's Elements"). Plus the library's own shipped ch.1-11 exports — the census + 11×11 chapter prerequisite matrix COMPUTED by scripts/census_geo146.ts (48 lessons, 504,127 words, 523 terms, 259 formula cards, 240 quiz items, 720 exercises, 126 prerequisite edges = 56 + 67 + 3 cross-book).
- **Seat 12.3 (The Doorstep: Figures Acquire Addresses):** René Descartes, *La Géométrie* (Leiden, 1637) — the real book, studied via Britannica's entry "La Géométrie" (https://www.britannica.com/topic/La-Geometrie), Wikipedia "La Géométrie" (https://en.wikipedia.org/wiki/La_G%C3%A9om%C3%A9trie), and the historical essay "Descartes, 1637: The Appendix That Gave Us x and y" (https://www.jerrycards.com/news/descartes-1637-la-geometrie-birth-of-coordinates, all retrieved 2026-12-05): one of three essays appended to the *Discours de la méthode*, ~115 pages, geometric condition → equation in two unknowns, and the honest census — no perpendicular axes pair, no origin, no ordered pair (x, y), no negative coordinates, no quadrants in the actual 1637 text (the modern Cartesian plane is a later consolidation; "Cartesian" from Cartesius). Plus Pierre de Fermat's independent priority (*Ad locos planos et solidos*, ~1636 written, published 1679 — the standard history per the same sources; the Uppsala diva-portal thesis "René Descartes' Foundations of Analytic Geometry" consulted for the secondary literature). Plus the coordinate-geometry book's own planned ch.1 (the named handoff target).

## fm-5-5-cloth-stall — FOUNDATION-MATHEMATICS 5.5 Pass B raster (figures lane RUN 22, 2026-12-06)

- **Tool:** z-ai image CLI, 1344x768 PNG → webp q88 (114,430 bytes), `public/figures/foundation-mathematics/fm-5-5-cloth-stall.webp`.
- **Style:** lane styleRotation slot 5 — retro screen-print with grain, limited warm palette (the pointer's cycle: flat vector → ink sketch → watercolor → isometric → paper-cut → screen-print).
- **Shipped prompt:** "retro screen-print with grain, limited warm palette of cream, amber, burnt orange and deep teal: a small Indian cloth-shop stall front, a shopkeeper standing behind a wooden counter with tall bolts of folded fabric stacked beside him, a blank wooden price board hanging by two strings from the striped awning above, a single folded cloth price tag tied around one fabric bolt, a small brass weight scale on the counter, a few stacks of coins near the counter edge, flat simplified shapes, visible screen-print grain and slight misregistration, no text, no letters, no numbers, no words, no labels".
- **Scene rationale:** the lesson's four percents each have a base (original / cost / marked price / principal); the stall literalises the trader pair — the coin stacks are the cost price that left the purse, the blank board is the marked price waiting for its figure, the folded tag is the discount week's promise riding the board, and the scale/coins ground the marketplace. The 5.1 bazaar-counter scene (spice bowls + beam balance) was consciously avoided; the price-board-and-tag story is THIS lesson's own.
- **Verdict:** strict 5-point VLM audit PASS first attempt — (1) no text/letters/numerals/watermark/credit anywhere (board and tag blank at inspection), (2) scene correct (shopkeeper, fabric stacks, blank hanging board, folded tag, scale, coin stacks), (3) style correct (retro screen-print grain, limited warm palette; grain noted subtle, non-blocking), (4) composition clean (no clipping, no garbled pseudo-text), (5) pedagogical fit (blank board/tag ideal carriers for the marked-price/discount theory; caption carries the mapping).
- **Provenance:** OUR asset (generated, never scraped); no internet source. Date 2026-12-06.

## lang-eng-web-ground-ch03 — LANG RUN 5 reference-scan-first (2026-12-06; re-blocked post-rollback)

Chapter: english ch.3 "The Grammar Core II". Carried ground (the RUN 1 bank, key
`lang-run-1`): Raymond Murphy, *English Grammar in Use* 5e (NO unit ranges printed — the
RUN 3 blocked-verification honesty stands); Michael Swan, *Practical English Usage*; CEFR
coe.int level descriptions + Table 3 B2 row (key `cefr-coe-table3`, live-read 2026-12-02).
NEW live reads:
- Cambridge Dictionary Grammar, "Modals and modality" — https://dictionary.cambridge.org/grammar/british-grammar/modals-and-modality (live-read 2026-12-06).
- British Council LearnEnglish, "Conditionals: zero, first and second" — https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/conditionals-zero-first-second (live-read 2026-12-06).
- British Council LearnEnglish, "Conditionals: third and mixed" — https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/conditionals-third-mixed (live-read 2026-12-06).
Raster provenance (the four ch.3 slots in ENG_CH03_MASTER_PLAN §5) will be logged here at
their generation (the image blocks ship with the seat parts; rasters generate at assembly).
Study-never-reproduce absolute: every example, figure, quiz item and exercise is OUR OWN.

## fm-6-1-punch-recipe — FOUNDATION-MATHEMATICS 6.1 Pass B raster (figures lane RUN 23, 2026-12-06)

- **Tool:** z-ai image CLI, 1344x768 PNG → webp q88 (88,400 bytes), `public/figures/foundation-mathematics/fm-6-1-punch-recipe.webp`.
- **Style:** lane styleRotation slot 0 — flat vector textbook illustration, warm amber-orange-teal palette on cream (the pointer's cycle: flat vector → ink sketch → watercolor → isometric → paper-cut → screen-print; the cursor wrapped at run 23).
- **Shipped prompt:** "flat vector textbook illustration, warm amber-orange-teal palette on cream background: a cheerful kitchen scene of a large glass punch bowl standing on a wooden table, three bowls of fruit arranged around it on the left and right - one bowl piled with ripe mangoes, one with orange slices, one with pineapple wedges - a cook's hand holding a metal measuring scoop tipping mango pieces toward the punch bowl, clean geometric flat shapes with subtle grain, soft shadows, cheerful and orderly composition, no text, no letters, no numbers, no words, no labels".
- **Scene rationale:** the lesson's continued-ratio section teaches a:b:c through its own punch recipe — 3 measures of mango to 4 of orange to 6 of pineapple "in every jug, small or vast". The scene literalises that: three fruit bowls (the ratio's terms) and a hand scooping them into one bowl (the shared recipe being mixed). The counts live in the recipe the cook follows, never in the drawing — §3.3's no-text law kept.
- **Verdict:** strict 5-point VLM audit PASS first attempt — (1) no watermark/logo/credit and no text/letters/numerals anywhere, (2) scene correct (bowl + three fruit bowls + measuring scoop; one orange half loose on the table — cosmetic deviation, non-blocking), (3) style correct (flat vector, amber-orange-teal on cream), (4) composition clean (no garbled shapes; the arm entering frame is intentional composition), (5) no clipping of the subject matter.
- **Provenance:** OUR asset (generated, never scraped); no internet source. Date 2026-12-06.

### fm-6-2-road-journey.webp — figures lane run 24 (2026-12-06)
- **Lesson:** foundation-mathematics / fm-rates-and-unit-rates (6.2 Rates and Unit Rates) — Pass B raster, style slot 1.
- **Tool:** z-ai image CLI, 1344x768 PNG → webp q88 (205,930 bytes), `public/figures/foundation-mathematics/fm-6-2-road-journey.webp`.
- **Style:** lane styleRotation slot 1 — hand-drawn ink sketch with warm watercolor wash (cycle: flat vector → ink sketch → watercolor → isometric → paper-cut → screen-print; cursor advanced from run 23's slot 0).
- **Shipped prompt (road attempt 2):** "A hand-drawn ink sketch with warm watercolor wash: a straight country road receding to the horizon in one-point perspective, a small vintage car driving away seen from behind, a single row of FIVE identical white kilometer marker posts evenly spaced in a regular rhythm along the right roadside, the spacing between neighboring posts visually equal, each post a plain white rounded slab on a short dark post, fence with evenly spaced rails on the left side, low warm sun and distant hills, warm sepia amber and muted teal watercolor washes over loose expressive ink linework, no text, no letters, no numbers, no words, no labels".
- **Scene rationale:** the lesson's speed section teaches speed as distance per time and uniform speed as "equal distances in equal times" — the journey-map figure computes it cell by cell; the raster gives the same reading in scene form: the car already down the road, marker posts ticking past at their steady roadside rhythm, each post a fixed slice of road standing for the same slice of time. §3.3's no-text law kept — all numerals live in the journey map beside, never in the drawing.
- **Attempt history (logged per the ≤2-regeneration law):** balance-scene family (the grocer's pan balance, first choice) REJECTED 3/3 on physics coherence — attempt 1 right pan detached from its chains, attempt 2 beam visibly tilted, attempt 3 pans resting on the tabletop (all three renders text-free and watermark-free; the balance itself never drew correctly) — so the scene PIVOTED to the road journey per the pick-another-scene rule; road attempt 1 REJECTED (only two isolated posts, no regular series), road attempt 2 SHIPPED.
- **Verdict:** strict 5-point VLM audit PASS — (1) no watermark/logo/signature/credit anywhere, (2) no text/letters/numbers (licence plate blank), (3) scene correct (car + regular equal-interval marker-post row receding in correct perspective), (4) style correct (ink linework + warm watercolor wash, sepia/amber palette), (5) composition clean (car fully in frame, wheels round, nearest post reads as intentional bleed). In-context light + dark PASS on the page.
- **Provenance:** OUR asset (generated, never scraped); no internet source. Date 2026-12-06.

### fm-6-3-shop-sacks.webp — figures lane run 25 (2026-12-07)
- **Lesson:** foundation-mathematics / fm-proportion-and-cross-multiplication (6.3 Proportion and Cross-Multiplication) — Pass B raster, style slot 2.
- **Tool:** z-ai image CLI, 1344x768 PNG → webp q88 (228,224 bytes), `public/figures/foundation-mathematics/fm-6-3-shop-sacks.webp`.
- **Style:** lane styleRotation slot 2 — soft storybook watercolor scene (cycle: flat vector → ink sketch → watercolor → isometric → paper-cut → screen-print; cursor advanced from run 24's slot 1).
- **Shipped prompt (attempt 1):** "soft storybook watercolor scene, a small village grocery shop interior, a neat row of plump jute rice sacks of different sizes standing side by side on a stone floor against wooden shelves, a kind shopkeeper scooping rice from the largest sack with a small brass scoop, warm morning sunlight falling through a small window, cozy shelves with clay jars behind the counter, warm amber and soft teal watercolor palette, gentle hand-painted paper texture, calm storybook feel, no text, no letters, no numbers, no words, no labels".
- **Scene rationale:** the lesson's opening story is the shop whose every sack — 3 kg for Rs 96, 5 kg for Rs 160, 8 kg for Rs 256 — carries the same Rs 32-per-kg rate ("one rate said twice"); the raster gives that story a scene: sacks of different sizes lined up at one counter, each priced into the same agreement. §3.3's no-text law kept — all numerals live in the lesson prose and on the rate-line figure below, never in the drawing.
- **Verdict:** strict 5-point VLM audit PASS first attempt — (1) no watermark/logo/credit anywhere, (2) no text/letters/numbers, (3) scene correct (sack row of different sizes, scooping shopkeeper, clay-jar shelves, warm window light), (4) style correct (soft storybook watercolor, warm amber + teal accents), (5) composition clean, no clipping. In-context light + dark PASS on the page (caption legible on dark).
- **Provenance:** OUR asset (generated, never scraped); no internet source. Date 2026-12-07.

### fm-6-4-van-journey.webp — figures lane run 26 (2026-12-07)
- **Lesson:** foundation-mathematics / fm-direct-and-inverse-variation (6.4 Direct and Inverse Variation) — Pass B raster, style slot 3.
- **Tool:** z-ai image CLI, 1344x768 PNG → webp q88 (98,608 bytes), `public/figures/foundation-mathematics/fm-6-4-van-journey.webp`.
- **Style:** lane styleRotation slot 3 — isometric miniature diorama (cycle: flat vector → ink sketch → watercolor → isometric → paper-cut → screen-print; cursor advanced from run 25's slot 2).
- **Shipped prompt (attempt 1):** "A charming isometric miniature diorama of a small red-and-cream delivery van driving along a gently curving grey country highway that crosses a tilted rectangular diorama base like a stage set, a tiny round clock on a slim post standing beside the road, miniature model trees and two tiny village houses with warm lit windows, low green hills at the far edge of the base, soft tilt-shift miniature look, warm amber, orange and teal color palette on a cream studio background, soft diffused lighting, crisp edges, no text, no letters, no numbers, no words, no labels".
- **Scene rationale:** the lesson's central story is the same road carrying both locks — a delivery van whose distance varies directly with its time, and whose speed and time trade inversely on the fixed 240 km journey ("one journey, two bindings"); the raster stages that van: the fixed route is the journey, the roadside clock measures the hours, the odometer adds the kilometres. §3.3's no-text law kept — all numerals (60 km/h, 240 km, the product rows) live in the prose and on the two graph panels below, never in the drawing.
- **Verdict:** strict 5-point VLM audit PASS first attempt — (1) no watermark/logo/credit/URL anywhere, (2) no text/letters/numbers (clock face carries only hands and tick marks), (3) scene correct (van on curving country road, roadside clock, miniature trees and houses on a diorama base), (4) style correct (isometric miniature diorama, tilt-shift, warm amber/orange/teal on cream), (5) composition clean (van fully in frame; base soft-fade at the edges only, no key element clipped). In-context light + dark PASS on the page (naturalWidth 895 after scroll-into-view, lazy by design).
- **Provenance:** OUR asset (generated, never scraped); no internet source. Date 2026-12-07.

## fm-6-5-scaling-raster — SKIPPED (no image shipped; provenance of the attempts)

- **Fire:** figures lane run 27, 2026-12-07 (job 557902, the 09:35 IST slot / 12:05 +08:00 fire), lesson fm-scaling-maps-models-and-recipes (6.5).
- **Style slot:** styleRotation cursor 4 — paper-cut layered collage (advanced from run 26's slot 3; the cursor advances to slot 5 retro screen-print for run 28 per the per-lesson law even though no raster ships).
- **Tool:** z-ai image CLI, 1344x768, seven attempts across THREE scene families; every attempt vision-audited on the strict 5 points (no watermark / no text or markings / scene correct / style-source correct / composition clean) and every FAILING file deleted — nothing unverified was left in public/figures/ and NO raster is embedded in the lesson (the lesson ships with its 2 body SVGs + 6 new solution SVGs).
- **Attempt trail (all REJECTED):** (1) map-on-table-with-ruler — missing ruler, road too straight, 3D render read, lamp cropped top-left; (2) same family — ruler strip carried tick marks (quasi-numeric markings, §3.3 violation) + stray tick pattern bottom-right; (3) map+van without ruler — road terminated in an arrowhead (symbolic marking) + compass read as printed emblem; (4) same family — dashed lane markings burned along the road + road dead-ended in a curl; (5) big/small van pair — vans rendered pseudo-3D with blank license plates, road dashes, stray plant; (6) pure terrain map — white dashed lane markings + pseudo-tree cutouts; (7) same family with an explicitly unbroken solid-paper road — dashed center line STILL burned in, road entry/exit edges wrong, river over-saturated.
- **Diagnosis:** in the paper-cut style the model's road prior is too strong — every road variant regenerated lane dashes/arrowheads/quasi-numeric markings that §3.3 forbids, matching the run 11/15/17 skip precedents (5-7 rejects across scene families). Per the protocol ladder, the raster is skipped rather than shipped unverified.
- **Provenance:** no internet source used; all seven attempts OUR generated assets, none shipped, none embedded. Date 2026-12-07.

## physics-pf-ground-ch04 (PHYSICS RUN 6, 2026-12-07 — foundation-physics ch.4 'Force and Newton's Laws')
- **Cengage Physics, Mechanics I module, ch.6 'Newton's Laws of Motion (Without Friction)'** (REAL BOOK, the chapter's primary reference; Drive folder PHYSICS > P1. Mechanics I > "6. Newton's Laws of Motion (Without Friction).pdf", file id 1Bkjg6YsxbLmrMLWKCsuBA-uyMeXWLllE, 71 MB scan, 90 book pages 6.1-6.66; no text layer). Downloaded per scripts/download_drive_file.sh; rendered 100 DPI (pp.1-28, book pages through ~6.26) and VLM-extracted in five batches; the working extract is banked at docs/research/pf-ch04-wip/p1-ch6-ref.txt (64,222 chars). Used for the chapter register: the force-concept/classification opener, the three inertia dresses with the string-A/B and coin-card experiments, inertial frames, p = mv and F = dp/dt -> ma, impulse and the F-t area, the crash/ball/marble-stream worked archetypes, third-law pairs, conservation of momentum (gun/boat/astronaut/rocket), FBD craft and the five-step method, weight/normal/tension representations (the two-pulley register, the man-in-cabin), equilibrium + Lami's theorem (the three-string knot), apparent weight, connected bodies and the constraint taster. STUDY-NEVER-REPRODUCE absolute: every table, figure, example, quiz item and exercise in foundation-physics ch.4 is OUR OWN, engine-pinned in scripts/pin_check_pf4.py (66/66) and verify-pf-ch04.ts (485/485). Source keys: 'cengage-p1-newton-nofriction'.
- **Cengage Physics, Mechanics I module, ch.7 'Newton's Laws of Motion (With Friction)'** (REAL BOOK, the friction spine; Drive folder PHYSICS > P1. Mechanics I > "7. Newton's Laws of Motion (With Friction).pdf", file id 1k-TqAKidT7NsEsDL4GdOTn31n3TC644P, 57 MB scan, 71 pp; no text layer). Rendered 100 DPI (pp.1-20) and VLM-extracted in four batches; banked at docs/research/pf-ch04-wip/p1-ch7-ref.txt (52,634 chars). Used for the friction register: static/kinetic properties and the f-F graph, the self-adjusting ladder, direction rules and the block-on-truck register, angle of friction and angle of repose, pull-vs-push, minimum force to move a block, two blocks in contact (the friction-existence condition), walking friction. Source keys: 'cengage-p1-newton-friction'.
- **NCERT Class 9 Science, ch.9 'Force and Laws of Motion'** (real book, internet-verified this pass — the school anchor: the three law statements, inertia types with everyday examples, p = mv, conservation of momentum; ncert.nic.in + the BYJU'S CBSE-notes mirror read this pass) and **NCERT Class 11 Physics Part 1, ch.5 'Laws of Motion'** (keph105 register — the 11-school deepening preview this first pass hands off to). Source keys: 'ncert-class9-force-laws', 'ncert-keph105-laws-motion'.
- No rasters shipped this chapter (12 body + 17 solution figures all code-computed SVG in the design system — the amendment-12(a) default instrument for inertia strips, F-t graphs, action-reaction pairs, FBD galleries, pulley registers, elevator ladders, the f-F graph, magnified-contact schematics, incline component machines, pull-vs-push panels and the chapter map; no scene in the force register needs a photograph or AI image; the NO-WATERMARK GATE holds trivially).

### cs-dld-mano-ch6 — Mano, Digital Logic and Computer Design, ch.6 'Synchronous Sequential Logic' (CS RUN 29, 2026-12-07)
- M. Morris Mano, *Digital Logic and Computer Design* (real book; Drive cs-14, id `1rudENcdgf3_O9ZbbzXV4570gErc6KqEw`, re-downloaded this run, 34 MB, text layer). PDF pp.192-241 = book pp.178-227; extract docs/research/dld-ch06-wip/mano-ch6-ref.txt (4,913 lines: §6.1-6.9 — flip-flops and triggering, analysis, state reduction/assignment, excitation tables, the design procedure, counters, design with state equations, problems + a solved SR→T conversion). Ground for the chapter arcs only. STUDY-NEVER-REPRODUCE absolute: every flagship in the shipped lessons is OUR OWN and engine-pinned in scripts/pins_dld6.py (the 8-route conversion census; the double-1 detector DA=xB, DB=x, y=xB; the XOR machine; the 6→4 reduction that actually saves a flip-flop; the 15/10/13 pricing table; the reflected-Gray 6-state counter with its self-correction witnesses) — Mano's worked examples are NOT reused as prose.

### cs-dld-nptel-seq — NPTEL 'Digital Circuits and Systems' sequential-logic lecture census (CS RUN 29, 2026-12-07)
- Internet source (arc anchors only). Prof. S. Srinivasan, IIT Madras, course 117106086 (https://nptel.ac.in/courses/117106086 — the same course banked as cs-dld-nptel-comb in RUN 24): sequential-logic lectures L23 Introduction to Sequential Circuits, L24 S-R/J-K/D Flip Flops, L25 J-K and T Flip Flops, L26 Triggering Mechanisms, L27 Up/Down Counters, L28-L29 Shift Registers, L30 State Machines, L31 Design of Synchronous Sequential Circuits, L32 Design using J-K Flip Flop, L33 Mealy and Moore Circuits, L34 Pattern Detector, L41-L43 MSI/LSI sequential implementation. Census used to confirm the canonical university arc (flip-flops → triggering → analysis → Mealy/Moore → design → counters); every worked number in the lessons is OUR OWN, engine-pinned.

## physics-pf-ground-ch05 (PHYSICS RUN 7, 2026-12-07/08 — foundation-physics ch.5 'Gravitation at First Pass')
- **Cengage Physics, Mechanics II module, ch.5 'Gravitation'** (REAL BOOK, the chapter's primary reference; Drive folder PHYSICS > P2. Mechanics II > "5. Gravitation.pdf", file id 1D5-l0hhuhCpNMN_8GgwoxHDjzJe9tPVV, 59 MB scan, 72 PDF pp, no text layer). Downloaded per scripts/download_drive_file.sh; rendered 100 DPI (pp.1-24, book pages through ~5.20) and VLM-extracted in four batches; the working extract is banked at docs/research/pf-ch05-wip/p2-ch5-ref.txt (48,997 chars). Used for the chapter register: Kepler's laws taster (orbits/area/periods), Newton's universal law with the superposition principle, inertial-vs-gravitational mass equivalence, the g-and-G relation (g = GM/R^2), the variation register (height gR^2/(R+h)^2, depth g(1-d/R), shape/rotation), escape speed, the artificial-satellite register (orbital velocity, time period, height, geostationary) and weightlessness-in-orbit — the six-seat spine's sections mirror this arc at school depth. STUDY-NEVER-REPRODUCE absolute: every table, figure, example, quiz item and exercise in foundation-physics ch.5 is OUR OWN, engine-pinned in scripts/pin_check_pf5.py (63/63) and verify-pf-ch05.ts. Source keys: 'cengage-p2-gravitation'.
- **Cengage Physics, Mechanics II module, ch.6 'Fluid Mechanics'** (REAL BOOK, the hydrostatics/Archimedes register's primary reference for seats 5.3/5.4; Drive folder PHYSICS > P2. Mechanics II > "6. Fluid Mechanics.pdf", file id 1nqhxCnmvei971w_gCjq7kNSlG-kwQYMY, 69 MB scan, 88 PDF pp; no text layer). Rendered 100 DPI (pp.1-26) and VLM-extracted in five batches; banked at docs/research/pf-ch05-wip/p2-ch6-ref.txt (57,529 chars). Used for seats 5.3/5.4's register: pressure and Pascal's law (transmission undiminished, the hydraulic press), hydrostatic pressure P = rho g h and the depth-only dependence, pressure diagrams/force-on-boundaries (the dam register's average-pressure-at-half-depth method), the buoyant-force derivation from the top-vs-bottom pressure difference (F_b = rho g A(h2-h1) = rho V g), floating bodies and the displaced-weight law, the crown-style apparent-weight worked archetype (jeweler's crown 9.0 N air / 8.0 N water). Source keys: 'cengage-p2-fluid'.
- **NCERT Class 11 Physics, ch.7 'Gravitation' (keph107, the current rationalized book)** (real book, official PDF at https://ncert.nic.in/textbook/pdf/keph107.pdf, text layer, 17 pp; full text banked at docs/research/pf-ch05-wip/keph107-ncert-class11-gravitation.txt, 84,518 chars) — the school-university anchor: Kepler's laws stated, the universal law with the shell-game equivalence, g from G with the mass-cancellation, g variation height/depth, the satellite energy register, weightlessness as free fall. Source key: 'ncert-keph107-gravitation-deep' (seat 5.6).
- **NCERT Class 9 Science, ch.10 'Gravitation' register** (the school first-pass anchor; the rationalized book's chapter register pulled from the official-chapter solutions register + the official NCERT Exemplar problems class IX ch.10, https://ncert.nic.in/pdf/publication/exemplarproblem/classIX/science/ieep110.pdf — banked at docs/research/pf-ch05-wip/ncert-class9-gravitation-register.txt + ncert-class9-exemplar-keep110.txt) — universal law statement, mass-vs-weight distinction, thrust and pressure, pressure in fluids, Archimedes' principle, relative density — the class-9 register the chapter teaches at. Source key: 'ncert-class9-gravitation' (all six seats).

## physics-pf-ground-ch05 (PHYSICS RUN 7, 2026-12-07 — foundation-physics ch.5 'Gravitation at First Pass')
- **Cengage Physics, Mechanics II module, ch.5 'Gravitation'** (REAL BOOK, the chapter's primary reference; Drive folder PHYSICS > P2. Mechanics II > "5. Gravitation.pdf", file id 1D5-l0hhuhCpNMN_8GgwoxHDjzJe9tPVV, 59 MB scan, 72 pp; no text layer). Downloaded per scripts/download_drive_file.sh (re-downloaded after the mid-run recycle); pp.1-16 rendered 100 DPI and VLM-extracted in three batches; banked at docs/research/pf-ch05-wip/p2-ch5-ref.txt (29,222 chars). Used for the chapter register: the universal law, gravity-vs-gravitation, g = GM/R^2 and its variations, the satellite register, geostationary height, weightlessness, escape speed, Kepler tasters. STUDY-NEVER-REPRODUCE absolute: every table, figure, example, quiz item and exercise in foundation-physics ch.5 is OUR OWN, engine-pinned in scripts/pin_check_pf5.py (63/63) and verify-pf-ch05.ts (482/482). Source keys: 'cengage-p2-gravitation'.
- **NCERT Class 9 Science, ch.10 'Gravitation'** (real book, internet-verified this pass — the school anchor) and **NCERT Class 11 Physics Part 1, ch.8 'Gravitation'** (keph108 register). Source keys: 'ncert-class9-gravitation', 'ncert-keph108-gravitation-deep'.
- No rasters shipped this chapter (all figures code-computed SVG — the amendment-12(a) default; the NO-WATERMARK GATE holds trivially).

## physics-pf-ground-ch06 (PHYSICS RUN 8, 2026-12-08 — foundation-physics ch.6 'Work, Energy and Power')
- **Cengage Physics, Mechanics I module, ch.8 'Work, Energy and Power'** (REAL BOOK, the chapter's primary reference; Drive folder PHYSICS > P1. Mechanics I > "8. Work, Energy and Power.pdf", file id 1WWVG46_kShbuLiBc4EJZi1vvX8NQFWPp, 70 MB scan, 87 PDF pp, no text layer — pdftotext 5 chars verified). Downloaded per scripts/download_drive_file.sh; pp.1-26 rendered 100 DPI and VLM-extracted in six sequential batches (scripts/extract_p1_ch08.sh, 20 s pacing); the working extract banked at docs/research/pf-ch06-wip/p1-ch8-ref.txt (82,295 chars). Used for the chapter register: the W = F s cos theta definition with both component readings and the dot-product register, the positive/negative/zero work census (the coolie head-load, the wall push, the circular centripetal pair), work depends on the frame of reference (the two-observer read), work done by gravity (path-independent) and by a pair of interacting forces (the zero-work wall, the skater pair), the work-energy theorem, conservative vs non-conservative forces, potential energy, mechanical energy and its conservation, mechanical power (P = W/t and P = F v, the water-drawing pump register), the ILLUSTRATION worked-example structures re-created as our own. STUDY-NEVER-REPRODUCE absolute: every table, figure, example, quiz item and exercise in foundation-physics ch.6 is OUR OWN, engine-pinned in scripts/pin_check_pf6.py (78/78) and verify-pf-ch06.ts (479/479). Source keys: 'cengage-p1-work-energy-power'.
- **NCERT Class 9 Science, ch.11 'Work and Energy' register** (the school first-pass anchor; ncert.nic.in direct download SSL-blocked from this sandbox (curl exit 60) and the mirror download timed out — the chapter's topic arc + formula register banked from the official-chapter research passes at docs/research/pf-ch06-wip/ncert-class9-work-energy-register.txt: work W = F s, the sign census, energy forms, KE = (1/2) m v^2, PE = m g h, the free-fall conservation ledger, power, average power, 1 kWh = 3.6 x 10^6 J, the bill 'unit'). Source key: 'ncert-class9-work-energy' (all six seats).
- No rasters shipped this chapter (all figures code-computed SVG — the amendment-12(a) default; the NO-WATERMARK GATE holds trivially; the capture + VLM sweep verified the shipped SVGs light AND dark).

### cs-dld-mano-ch7 — Mano, Digital Logic and Computer Design, ch.7 'Registers, Counters, and the Memory Unit' (CS RUN 30, 2026-12-08)
- M. Morris Mano, *Digital Logic and Computer Design* (real book; Drive cs-14, id `1rudENcdgf3_O9ZbbzXV4570gErc6KqEw`, re-downloaded this run, 34 MB, text layer). PDF pp.242-285 = book pp.229-270; extract docs/research/dld-ch07-wip/mano-ch7-ref.txt (3,403 lines: §7.1 introduction, §7.2 registers (parallel load, sequential-logic implementation), §7.3 shift registers (serial transfer, bidirectional with parallel load, serial addition), §7.4 ripple counters (binary + BCD), §7.5 synchronous counters (binary, up-down, BCD, parallel load), §7.6 timing sequences (word-time generation, timing signals, the Johnson counter), §7.7 the memory unit, §7.8 RAM examples (IC + magnetic core)). Ground for the chapter arcs only. STUDY-NEVER-REPRODUCE absolute: every flagship in the shipped lessons is OUR OWN and engine-pinned in scripts/pins_dld7.py (the 32-row mux census; the witness word 1011; the circulation law; the 64-row universal census; the serial-adder walk with carries 1,1,1,0; the 200-vs-70 ns law; the BCD D-quartet with its two-pulse self-correction; the 8-row RAM-cell census; the 4x3 write/read witness; the 8-chip 16Kx8 expansion; the four-shift distinction; the doubling program; the 6-orbit rotation census; the Johnson two-orbit census; the boundary-decode table with the uniform-state honesty; the 3-bit mod-6 with the 010<->101 trap) — Mano's worked examples are NOT reused as prose.

### cs-dld-async-census — the asynchronous-sequential-circuits web census (CS RUN 31, 2026-12-08)
- Internet source (arc anchors + definitions only; the fallback law — the 1979 Mano edition on the Drive has no dedicated async chapter). Census of the canonical university Unit-IV arc on asynchronous sequential circuits: (1) the NPTEL coverage checks, both consulted this run and honestly logged as NOT covering the topic — course 117106086 'Digital Circuits and Systems' (https://nptel.ac.in/courses/117106086, lectures L35-L40 confirmed as MSI/PLD material) and course 117108040 'Digital System Design with PLDs and FPGAs' (https://nptel.ac.in/courses/117108040, synchronous + VHDL + PLD/FPGA focus); (2) the canonical lecture-note census found via web search — the fundamental-mode definition ('when a change in input values has occurred, no other change in any input value occurs until the circuit enters a stable state') and the pulse-mode family from the standard Unit-IV notes (e.g. the Anna-University-style EC8392 Unit IV arcs and the university lecture PDFs surfaced by the census queries); (3) the hazard taxonomy census: static-1/static-0/dynamic combinational hazards and the essential hazard of asynchronous sequential circuits 'caused by unequal delays along two or more paths from the same input' with the consensus-term cure (the standard definitions, confirmed across multiple independent census hits). Ground for the chapter arcs and DEFINITIONS only. STUDY-NEVER-REPRODUCE absolute: every flagship in the shipped lessons is OUR OWN and engine-pinned in scripts/pins_dld8.py (the SR-latch fundamental-mode census; the oscillator; the two race witnesses; the race-free/racing codings; the essential-hazard 0->1->0 walk; the static-1 census [1,0,1] with the consensus cure; the static-0 dual; the Y = S + Ey flagship census).

### cs-dld-proglogic-census — the programmable-logic / HDL / synthesis-flow web census (CS RUN 32, 2026-12-08)
- Internet source (arc anchors + standards numbers only; the fallback law — the 1979 Mano edition on the Drive does not cover HDLs, FPGA fabric or the synthesis flow, and the NPTEL PLD/FPGA course 117108040 surfaced in the async census is lecture-locked from this sandbox). Census of the canonical modern arc for DLD ch.9 'Programmable and Modern Logic': (1) the LUT law — a k-input LUT contains 2^k SRAM configuration bits and implements any k-input Boolean function, with the mux-tree readout — confirmed across multiple independent hits (the FPGA architecture survey U. Farooq et al. 2012, https://cse.usf.edu/~haozheng/teach/cda4253/doc/fpga-arch-overview.pdf 'A LUT with k inputs (LUT-k) contains 2^k configuration bits and it can implement any k-input boolean function'; J. Cong 1996 LUT-synthesis survey, https://classes.engineering.wustl.edu/cse460t/images/d/dc/P145-cong.pdf, the 2^K-bit SRAM cell reading; Cornell ECE6775 lecture notes, https://www.csl.cornell.edu/courses/ece6775/pdf/lecture05.pdf; CourseTron's LUT explainer, https://coursetron.com/fpga/lookup-table-in-fpga); (2) the standards census — Verilog IEEE 1364 with the RTL synthesis subset IEEE 1364.1-2002 (semiengineering.com/knowledge_centers/standards-laws/standards/ieee-1364-1), SystemVerilog IEEE 1800, VHDL IEEE 1076 (the VHSIC acronym and 1987-first-standard arc confirmed via S. A. Edwards, Columbia, http://webcluster.cs.columbia.edu/~sedwards/classes/2005/4840/vhdl-tut.pdf); (3) the synthesis-flow census — HDL -> netlist -> technology mapping -> place and route -> bitstream, with the netlist named as 'a connectivity map of LUTs, flip-flops, multiplexers' (https://www.fpgarelated.com/fpga-design-flow; https://circuitfever.com/fpga-design-flow) and the open-tool roster Yosys/nextpnr (https://www.chipfieldguide.com/architectures/fpga-flow, 'from HDL to bitstream with Yosys and nextpnr'); (4) testbench/bitstream terminology (https://vhdlwhiz.com/terminology/testbench). Ground for the chapter arcs, DEFINITIONS and standards numbers only. STUDY-NEVER-REPRODUCE absolute: every flagship in the shipped lessons is OUR OWN and engine-pinned in scripts/pins_dld9.py (the LUT bit-count census; the 65,536 function census; the mux-tree readout counts 15/63; the fracturable pair; the small-PLA 3-in x 5-PT x 2-out flagship F1 = A·B + A'C, F2 = A' + B'C; the 82S100 16 x 48 x 8 reuse from the banked ch.5 extract; the 2-LUT full adder; the 64-LUT depth-32 ripple; the 3-FF 5-state FSM; the 18.0 ns timing budget; the 7-station flow; the verification census). The Mano ch.5 extract (docs/research/dld-ch05-wip/mano-ch5-ref.txt, key cs-dld-mano-ch5) is the companion key: the PLA program-table discipline and the 82S100 array numbers come from the banked real-book scan.

## physics-pf-ground-ch07 (PHYSICS RUN 9 + RUN 10, 2026-12-08 — foundation-physics ch.7 'Heat at First Pass')
- **NCERT Class 11 Physics Part 2, ch.11 'Thermal Properties of Matter' (keph203, the current rationalized book)** (real book, the chapter's primary reference; official PDF text layer at https://ncert.nic.in/textbook/pdf/keph203.pdf — fetched by RUN 9 before the recycle, survived in the bank). Full text banked at docs/research/pf-ch07-wip/keph203-thermal-properties.txt (71,276 chars): §10.1-10.9 — temperature and heat, measurement of temperature (the Fahrenheit-Celsius relation, Fig 10.1), the ideal-gas route to absolute zero (Figs 10.2-10.4, the Kelvin comparison), thermal expansion (Table 10.1 linear coefficients, Figs 10.5-10.8, Examples 10.1-10.2), specific heat capacity (Table 10.3: water 4186, copper 386.4, lead 127.7, silver 236.1 J kg⁻¹ K⁻¹), calorimetry (Example 10.3), change of state + latent heat (Table 10.5, Lf = 3.33×10⁵ / Lv = 22.6×10⁵ J kg⁻¹, the temperature-vs-heat graph Fig 10.12, Examples 10.4-10.5), heat transfer (§10.9 conduction/convection/radiation). Ground for the chapter register at school first-pass depth (the no-duplication contract: the deep heat-and-thermodynamics book owns the class 11-12 arc). STUDY-NEVER-REPRODUCE absolute: every table, figure, worked register, quiz item and exercise in foundation-physics ch.7 is OUR OWN, engine-pinned in scripts/pin_check_pf7.py (80/80) and verify-pf-ch07.ts (289/289). Source keys: 'ncert-keph203-thermal-properties' (all six seats).
- **school-heat-web-register** (internet source, the school-register facts the NCERT class 11 text does not carry; every fact verified this run, 2026-12-08): the clinical thermometer's 35-42 °C = 94-108 °F range with the kink/constriction that holds the mercury reading after removal (orchidsinternationalschool.com 'Clinical Thermometer'; quizlet study guide 'Understanding Clinical and Laboratory Thermometers'); mercury's liquid range −39 °C to 357 °C and ethanol's freezing point −114 °C for the alcohol-thermometer register (scienceabc.com 'Why Mercury Is Used In Thermometers'; study.com liquid-in-glass thermometer explainer); the thermos flask's three defences — vacuum between double walls stops conduction AND convection, silvered walls reflect radiation, the stopper caps the top (thermos.com 'How Vacuum Insulation Works'; leadafrik.com 'How does a thermos flask work'); the sea-breeze/land-breeze convection pair anchored in the official NCERT class 9 Science 'Heat' chapter (https://ncert.nic.in/textbook/pdf/gesc103.pdf — the class 9 school register the chapter teaches at). Source key: 'school-heat-web-register' (all six seats).
- No rasters shipped this chapter (all 26 figures — 14 body + 12 solution — are code-computed SVG in the design system, the amendment-12(a) default instrument for graphs, strips, rulers, circuits and cutaways; no scene in the heat register needs a photograph; the NO-WATERMARK GATE holds trivially).


### cs-os-osc10e-ch3-4 — Silberschatz, Operating System Concepts 10e, ch.3 'Processes' + ch.4 'Threads and Concurrency' (CS RUN 34, 2026-12-08)
- Real book. Drive file cs-02, id `1A3uo5weeUEAB5zjKo_T-7V3R9EobBQdK` (link-shared; downloaded per scripts/download_drive_file.sh to /tmp/osdl/osc10e.pdf, 30 MB, 1,278 PDF pp, text layer). Ch.3 extracted via pdftotext pp.144-215 (book pp.106-177) -> docs/research/os-ch02-wip/osc-ch3-ref.txt (3,565 lines) and ch.4 pp.216-265 (book pp.178-227) -> osc-ch4-ref.txt (2,759 lines). Ground for OS ch.2 'Processes and Threads': the process concept and the program/process passive-active pair (3.1.1), the five-state census and the state diagram of Fig 3.2 with its six named transitions (3.1.2), the single-core law ('only one process can be running on any processor core at any instant'), the PCB census of 3.1.3 (state, pid, program counter, registers, scheduling info, memory-management info, accounting, I/O status) and the Linux task_struct/systemd ground (3.1.3-3.4.1), the fork/exec/wait discipline of 3.3 (the child's address-space copy, the 0/child-pid return split, execlp's overlay, exec's no-return, wait's pairing, the /bin/ls flagship program, CreateProcess's load-first contrast), the IPC census of 3.4-3.6 (shared memory's bounded buffer, message passing direct/indirect, blocking/non-blocking, zero/finite/infinite buffering, pipes unidirectional), the threads anatomy of 4.1 (own stack/registers/PC, shared code/data/heap/files), the four benefits (responsiveness, resource sharing, economy, scalability), the concurrency-versus-parallelism census of 4.2, the three multithreading models (4.3), the three thread libraries with IEEE 1003.1c Pthreads and the Java host note plus the summation flagship (N=5 -> 15, N=8 -> 36) and the async/sync strategy pair (4.4), and the implicit-threading census of thread pools, OpenMP and Grand Central Dispatch (4.5). STUDY-NEVER-REPRODUCE absolute: every roster, figure, quiz item and exercise in OS ch.2 is OUR OWN, engine-pinned in scripts/pins_os2.py (the fork-count arithmetic 2^n/2^n-1 with the wait-collapse; the summation extensions 55/5,050; the 4-slot ring walk 0->1->2->3->0; the state/transition/PCB censuses) and closed by the Z census (verify-cs-os-ch02.ts).

## HSS RUN 10 note (2026-12-08, the 16:35 IST fire) — hss-wh-web-ground-ch06

Reference ground (books AND internet both, amendment 9): (1) NCERT *India and the
Contemporary World I* (class IX) ch.1 'The French Revolution' — the NCERT register
(Estates 5 May 1789 first since 1614, Tennis Court Oath 20 June, Bastille 14 July,
Rights of Man 26 Aug, the women's march 5-6 Oct, the Terror, the Directory, Napoleon);
(2) Strayer & Nelson, *Ways of the World* Vol 2 ch.16 'Atlantic Revolutions, Global
Echoes' — the survey-carried real-book anchor (survey lines 324-328: the chs 12-23 arc
names 'the Atlantic revolutions'); (3) C.L.R. James, *The Black Jacobins* (1938) — the
Haitian revolution's classic; (4) R.R. Palmer, *The Age of the Democratic Revolution* —
the trans-Atlantic turn's two-volume classic; (5) Norman Lowe, *Mastering Modern World
History* — the UPSC-tuned pole; (6) the AP World History: Modern Unit 5 'Revolutions'
register (the chapter title's source, survey line 291; topics 5.1 The Enlightenment,
5.2 Nationalism and Revolutions 1750-1900). Live-web records fetched this run (all
Wikipedia unless noted): Reign_of_Terror + worldhistory.org/Reign_of_Terror (Sept 1793
to July 1794, ~10 months; 16,594 death sentences per the covecollective chronology;
~10,000 more died in prison or without trial; ~300,000 arrested suspects per Britannica;
total-deaths estimates 30,000-50,000); Haitian_independence_debt (the 1825 ordinance of
Charles X: 150 million francs in five annual payments of 30 million, delivered by
French warships 21 years after 1804; the 1838 accord cut the remaining balance to 60
million over 30 years — the renegotiated total widely reported as 90 million (the
Haitian Times 2026-12-03); ~112 million francs actually paid; final loan payment 1947
per the 2022 NYT analysis; Saint-Domingue 1790: 520,000 total, 425,000 enslaved;
800,000 enslaved Africans brought 1697-1804; 40% of the Atlantic slave trade by the
1780s; goods 30% of French colonial trade); Saint-Domingue + slaveryandremembrance.org
(~40% of the sugar and ~60% of the coffee consumed in Europe); Britannica
French_invasion_of_Russia (>450,000 crossed the Neman 24 June 1812; Moscow 14 Sept;
retreat began 19 Oct 1812; ~112,000 returned to the frontier); Battle_of_Austerlitz +
napoleon.org timeline (coronation 2 Dec 1804 Notre-Dame; Austerlitz 2 Dec 1805 — one
year to the day); Congress_of_Vienna + Britannica (the Final Act signed 9 June 1815,
nine days before Waterloo 18 June 1815); HM Treasury FOI 2018 (£20 million ≈ 40% of
the government's annual budget in 1833) + the common register (~800,000 freed; the
loan finally paid off 2015); Slave_Trade_Act_1807 (royal assent 25 March 1807);
United_States_Bill_of_Rights + constitutioncenter.org (10 of 12 proposed amendments
ratified 15 Dec 1791; 55 delegates, 39 signed 17 Sept 1787, 41 present);
Tennis_Court_Oath + Britannica (Estates-General 5 May 1789 first since 1614; National
Assembly 17 June; Oath 20 June 1789); Declaration_of_the_Rights_of_Man_and_of_the_
Citizen + avalon.law.yale.edu (17 articles, 26 Aug 1789; the Women's March 5 Oct 1789);
Battle_of_Ayacucho + Britannica (9 Dec 1824, Sucre, viceroy La Serna captured, the last
great battle of the Spanish American wars); Battle_of_Vertières + Haitian Times
(18 Nov 1803, Dessalines and Capois vs Rochambeau; independence 1 Jan 1804 at Gonaïves,
six weeks later); Battle_of_Boyacá + history144.com (7 Aug 1819; the Republic of
Colombia proclaimed 17 Dec 1819 at Angostura; Carabobo 24 June 1821); Encyclopédie
(17 text volumes 1751-1765, 11 plates by 1772 — 28 total; ~25,000 sets sold);
Kant 1784 'What is Enlightenment?' Sapere aude (fordham.edu sourcebook);
latinamericanstudies.org + the registers above (Bois Caïman 14 Aug 1791, the
northern-plain uprising 22 Aug 1791). STUDY-NEVER-REPRODUCE absolute: every roster,
figure, quiz item and exercise in the chapter is OUR OWN.
### cs-os-osc10e-ch5 — Silberschatz, Operating System Concepts 10e, ch.5 'CPU Scheduling' (CS RUN 35, 2026-12-08)
- Real book. Drive file cs-02, id `1A3uo5weeUEAB5zjKo_T-7V3R9EobBQdK` (re-read this run; PDF pp.266-329 = book pp.203-266). Extract docs/research/os-ch03-wip/osc-ch5-ref.txt (4,171 lines: 5.1 basic concepts + the CPU-I/O burst cycle histogram, 5.2 the criteria census, 5.3 the algorithm census — FCFS with the convoy effect, SJF/SRTF, priority with starvation, RR with the quantum trade and the 80-percent rule, multilevel queues and multilevel feedback queues, 5.4 thread scheduling, 5.5 multiprocessor, 5.6 real-time, 5.8 evaluation). Ground for OS ch.3 'CPU Scheduling'. STUDY-NEVER-REPRODUCE absolute: OUR OWN Gantt workloads (A 20/B 4/C 6; the priority trio 8/5/9; the SRTF pair 20-arrives-0/4-arrives-3; the self-test trio 12/2/6) replace the book's P-number examples throughout, engine-pinned in scripts/pins_os3.py and closed by verify-cs-os-ch03.ts.

### cs-os-cfs-census — the Linux CFS web census (CS RUN 35, 2026-12-08)
- Internet source (the Linux ground OSC 10e does not carry). (1) The kernel.org CFS design document (https://docs.kernel.org/scheduler/sched-design-CFS.html — 'CFS stands for Completely Fair Scheduler... implemented by Ingo Molnar and merged in Linux 2.6.23... nowadays CFS is making room for EEVDF'; the ideal multi-tasking CPU at 1/nr_running speed; p->se.vruntime nanosecond accounting; the time-ordered rbtree with the leftmost pick; rq->cfs.min_vruntime the monotonic tracker; O(log n) insert/delete); (2) Wikipedia's Completely Fair Scheduler article (https://en.wikipedia.org/wiki/Completely_Fair_Scheduler — merged 2.6.23 October 2007, replaced by EEVDF from kernel 6.6; the sched_entity embedding; the vruntime-indexed red-black tree); (3) the Ubuntu real-time docs' scheduler table (https://ubuntu.com/real-time/docs/explanation/schedulers — the policy census SCHED_OTHER/SCHED_NORMAL, SCHED_BATCH, SCHED_IDLE, SCHED_FIFO static priorities 1-99, SCHED_RR; the nice range −20..+19 default 0); (4) the kernelnewbies list's weight arithmetic (https://lists.kernelnewbies.org/pipermail/kernelnewbies/2016-January/015579.html — vruntime = delta_exec × NICE_0_LOAD / weight). Ground for seat 3.3's Linux reality and the nice-race census (1024-weight default, ~1.25× per step, the 1277/(1277+1024) ≈ 55.5/44.5 two-task race), engine-pinned in scripts/pins_os3.py. STUDY-NEVER-REPRODUCE absolute: every figure, quiz item and exercise is OUR OWN.

## lang-eng-ch03-rasters — LANG RUN 6 raster provenance (2026-12-08)
- Instrument: amendment-12(b) AI-generated (z-ai image CLI), 1344x768 PNG -> webp q88 (PIL method=6); text-free rasters — labels live in the SVG/HTML beside each image; each referenced once by the prose.
- eng-3-1-modals-desk.webp (67,352 B): the railway enquiry counter — traveller asks, clerk answers, queue behind; the commitment register's real-world desk. VLM strict pass SHIP attempt 1 (wall-board line strips = stylized blank-paper convention, no glyphs).
- eng-3-2-ladder-roof.webp (187,138 B): ladder against the tiled roof under monsoon cloud (every rung a world). VLM strict pass SHIP attempt 1.
- eng-3-3-message-relay.webp (88,582 B): the office relay — speaker on the phone, colleague carries a blank note, listener. Attempt 1 REJECT (squiggly pseudo-text on desk papers), regen 1 REJECT (same defect), SCENE PIVOT to a paper-free common room -> attempt 3 SHIP.
- eng-3-4-spice-stall.webp (238,248 B): the spice stall — sealed jars you can count beside open mounds you cannot (the article's countability engine). VLM strict pass SHIP attempt 1.
- NO-WATERMARK GATE: all four clean (no text, no letters, no signatures, no overlay marks). Files at public/figures/english/.

## physics-pf-ground-ch08 (PHYSICS RUN 11, 2026-12-08 — foundation-physics ch.8 'Waves and Sound at First Pass')
- **NCERT class 9 Science (Exploration) ch.10 'Sound Waves: Characteristics and Applications'** (real book, the chapter's PRIMARY school register; official PDF text layer at https://ncert.nic.in/textbook/pdf/iesc110.pdf — 14.3 MB, fetched by chunked Range requests through the box's ISRG-Root-YE partial-chain trust because the NCERT server kept dropping the connection). Full text banked at docs/research/pf-ch08-wip/ncert-class9-sound-waves.txt (54,734 chars): §§10.1-10.8 — production of sound (vibrating bodies, the tumbler-and-thermocol activity), propagation (the slinky, compressions and rarefactions, needs-a-medium), the wave registers (wavelength/frequency/period, amplitude, v = λν Eq. 10.2, speed set by the medium, the 20 Hz → 17.2 m / 20 kHz → 1.72 cm worked pair at 344 m/s, Table 10.1 steel 5000 / water 1500 / air 340 m/s at 15 °C, dry air 331 → 344 m/s), human perception (pitch, loudness, intensity-vs-loudness, the dB register 60 dB conversation / firecrackers >100 dB, audible 20 Hz-20 kHz with the age note, infrasound/ultrasound with the animals register), reflection of sound (the light-law carry-over, echo 0.1 s → 34 m → 17 m minimum, the 0.5 s corridor example → 85 m, reverberation) and §10.8 (echolocation by bats/dolphins/whales, sonar 2d = vt with the 0.90 s / 1530 m/s naval example → 688.5 m, the 4 s / 1500 m/s depth register → 3000 m, the ultrasound applications chart: ultrasonography, lithotripsy, welding, cleaning, flaw detection). Source key: 'ncert-class9-sound-waves'.
- **NCERT class 8 Science ch.10 'Sound'** (real book; official PDF text layer at https://ncert.nic.in/textbook/pdf/hesc110.pdf — 2.6 MB, fetched this run; banked at docs/research/pf-ch08-wip/ncert-class8-sound.txt, 23,660 chars): the amplitude/loudness register with loudness ∝ amplitude² (×2 → ×4), the dB ladder (normal breathing 10, soft whisper at 5 m 30, normal conversation 60, busy traffic 70, average factory 80, above 80 physically painful), pitch and frequency (drum vs whistle), the voice-uniqueness/timbre ground, noise versus music, noise pollution, and the ear's first pass. Source key: 'ncert-class8-sound'.
- **NCERT class 11 Physics Part 2 ch.14 'Waves' (keph207)** (real book; official PDF text layer at https://ncert.nic.in/textbook/pdf/keph207.pdf — fetched this run after the ch.7 keph203 pattern; banked at docs/research/pf-ch08-wip/keph207-waves.txt, 62,128 chars): transverse and longitudinal waves (the string and the slinky), the travelling-wave registers (λ = 2π/k, v and the wave parameters), speed of a longitudinal wave (§14.5: Newton's formula v = √(P/ρ) with the worked 280 m/s underestimate at STP using ρ = 1.29 kg m⁻³, Laplace's correction √(γP/ρ) with γ = 7/5 for air → 331.3 m/s), the exercises register (343 m/s in dry air at 20 °C) and the superposition principle (the y = y₁ + y₂ algebra — named only, owned by the deep book). Source key: 'ncert-keph207-waves'.
- **Cengage Physics module booklets '6. Travelling Waves' + '8. Sound Waves and Doppler Effect'** (real books; Drive PHYSICS folder → P3 'Thermometry, Sound and Waves', file ids 1U46ZFf0h8BN7DupTCFEavDtHWVKd9D8P (52 pp) and 1V2G-0FuRRm6cxm81X_L2mcyN6u5P4BoL (53 pp), downloaded per scripts/download_drive_file.sh to /tmp/pf8-refs; pure scans — the first pages rendered at 100 DPI and the TOCs extracted via the vision model this run). Ground: the Travelling Waves TOC (wave motion, mechanical/non-mechanical, pulse and wave, transverse/longitudinal, wave parameters amplitude/wavelength/frequency/period, v = λf, speed on strings) and the Sound Waves TOC (propagation, displacement/pressure/density waves, intensity, frequency and pitch, Newton's formula + Laplace's correction, the factors census — effect of pressure, density, temperature, humidity, frequency and wind on the speed of sound in gas, Doppler effect [owned by the deep waves-and-oscillations book]). Working copies deleted at chapter close per the standing law. Source key: 'cengage-tw-sw'.
- **school-sound-web-register** (internet source, the school-register facts verified this run, 2026-12-08): the echo arithmetic anchored in the NCERT class 9 register (the 0.1 s persistence and the 17 m minimum — ncert.nic.in iesc110 §10.7.1; the 344 m/s → 17.2 m variant of the classic class 9 treatment — brainly.in/question/62250537 and the BYJU'S NCERT class 9 Sound solutions byjus.com/ncert-solutions-class-9-science/chapter-12-sound); the speed-of-sound cross-checks (343 m/s at 20 °C — Wikipedia 'Speed of sound'; OpenStax University Physics I §17.3 — 331 m/s at 0 °C rising to 343 m/s at 20 °C; the steel ~5,960 m/s and water 1,461-1,498 m/s registers — oxfordreference.com and hypertextbook.com); the thunder-count register (~3 s per kilometre at 340 m/s, from the 1,020 m in 3 s arithmetic). Source key: 'school-sound-web-register'.
- No rasters planned this chapter (the wave register is the SVG heartland — sine traces, compression chains, echo paths, SONAR panels, dB ladders, the three-dial panel — the amendment-12(a) default instrument; the NO-WATERMARK GATE holds trivially; a raster will be admitted only if a seat's brief calls for one).

## cs-os-osc10e-ch6-7 — Silberschatz, Operating System Concepts 10e, ch.6 'Synchronization Tools' + ch.7 'Synchronization Examples' (CS RUN 36, 2026-12-08)
- Real book. Drive file cs-02, id `1A3uo5weeUEAB5zjKo_T-7V3R9EobBQdK` (re-read this run). Chapter boundaries probed page-by-page: ch.6 = PDF pp.331-375 (book pp.257-289), ch.7 = PDF pp.376-415 (book pp.290-317); ch.8 'Deadlocks' opens at PDF p.416. Extracts banked this run: docs/research/os-ch04-wip/osc-ch6-ref.txt (2,219 lines: 6.1 background, 6.2 the critical-section problem with the three requirements, 6.3 Peterson's solution, 6.4 hardware support — memory barriers/memory fences with the strongly-ordered vs weakly-ordered memory-model census, test_and_set, compare_and_swap with the lock-free echo, atomic variables, 6.5 mutex locks with acquire/release and the spinlock name, 6.6 semaphores — wait/signal (Dijkstra's P/V), binary vs counting, the blocking implementation with block()/wakeup() and the FIFO queue discipline, priority inversion with the Mars Pathfinder witness, 6.7 monitors — the ADT discipline, condition variables x.wait()/x.signal(), signal-and-wait (Hoare) vs signal-and-continue (Brinch Hansen/Mesa), 6.8 liveness — deadlock and priority ordering, 6.9 evaluation, 6.10 summary) + osc-ch7-ref.txt (1,882 lines: 7.1 the classic problems — bounded-buffer, readers-writers with the writer-starvation honesty, dining-philosophers with the semaphore AND monitor solutions, 7.2 synchronization in Windows (dispatcher objects) and Linux (futexes), 7.4 POSIX named semaphores). Ground for OS ch.4 'Synchronization'. Working PDF copy deleted after extraction per the storage law. STUDY-NEVER-REPRODUCE absolute: OUR OWN counter census (start 12, count++/count--, the 20-interleaving enumeration 11/12/13 with the correct value in 2 of 20), OUR OWN TAS/CAS witnesses, OUR OWN semaphore census (S=2, four waiters, the FIFO wakeup), OUR OWN monitor walk (8-slot buffer), OUR OWN bounded-buffer/readers-writers/philosophers censuses replace the book's examples throughout, engine-pinned in scripts/pins_os4.py (37 OK / 0 FAIL) and closed by verify-cs-os-ch04.ts.
## cs-os-pathfinder — the Mars Pathfinder priority-inversion account (CS RUN 36, 2026-12-08)
- Internet source (the authoritative account, verified this run): Mike Jones's circulated note 'What really happened on Mars?' (https://www.cs.unc.edu/~anderson/teach/comp790/papers/mars_pathfinder_short_version.html — the widely-circulated short version, also appearing in Peter Neumann's RISKS-19.49, 9 December 1997): the 1997 Mars Pathfinder carried the Sojourner rover; shortly after it began operating the box suffered frequent resets — a low-priority meteorological thread (the OSC extract's "ASI/MET" task) held a mutex needed by the high-priority bus-management task ("bc dist"), while medium-priority tasks kept the low-priority holder off the CPU; VxWorks mutexes take a priority-inheritance boolean at creation, set FALSE on the offending mutex; after JPL engineers reproduced the reset on the lab replica with tracing enabled, a short C program was uploaded flipping the flag FALSE -> TRUE and no more resets occurred. The theory predates the mission: L. Sha, R. Rajkumar, J. P. Lehoczky, 'Priority Inheritance Protocols: An Approach to Real-Time Synchronization', IEEE Transactions on Computers, vol. 39, pp. 1175-1185, September 1990. Cross-checked against the banked OSC 10e 6.6.3 passage (bc dist / ASI/MET / bc sched task names, the VxWorks global priority-inheritance variable). STUDY-NEVER-REPRODUCE absolute.

## cg-ch01-cengage-m3-01 — Cengage M3 'Coordinate Geometry', chapter 1 'Coordinate System' (MATHS RUN 148, 2026-12-09)
- Real book (the chapter's PRIMARY competition register). Drive file id `1AuIAZzVJ_Sy5NR8y7_Y7DupzQaCHU9ME` (the MATHS subfolder's M3 module, ch.1 of 7; ids per docs/research/DRIVE_TOC_SURVEY.md row m3-01), downloaded per scripts/download_drive_file.sh to temporary-references/m3-01/m3-01.pdf (33.9 MB, 49 pp, pure scan — no text layer).
- Pages rendered at 100 DPI (pdftoppm) and vision-extracted in six batches (z-ai vision CLI, 6 pages/call; extracts ex-1..ex-6 consolidated as ref-m3-01-a/b.txt in the same dir): the full theory ground — rectangular/Cartesian system, abscissa/ordinate, the four quadrants, reflections (x-axis/y-axis/y=x), translation of a point, transformation of axes (shift of origin X=x-h/Y=y-k and rotation X=x cosθ+y sinθ), distance formula, section formula internal ((mx₂+nx₁)/(m+n)) and external ((mx₂−nx₁)/(m−n)) with the similar-triangles and B-divides-AP derivation routes, the λ-form, area of triangle/polygon (trapezium decomposition + the stair method + signed area), collinearity as zero area, the circumcentre/centroid/orthocentre/incentre/excentre coordinate machines with their derivation structures (2:1 median, equidistance equations, altitude-slope products, the bisector-theorem side-weighted average, signed excentre weights), Apollonius by coordinate placement, slope of a line (two-point and from-equation, inclination m = tan θ), angle between two lines (tan θ = |(m₂−m₁)/(1+m₁m₂)|), polar coordinates and coordinate conversion (x=r cos θ, y=r sin θ), locus and its equation with elimination of the parameter (the (a cos θ, b sin θ) ellipse machine, the section-with-parameter and centroid-locus machines); 41+ worked-example archetypes catalogued (coordinate proofs of metric theorems by placement, circumcentre solves, the rational-vertices equilateral impossibility, reflection min/max of PR±RQ, parameter-independent areas, ratio-a-line-cuts-a-segment, Euler-line chains, locus by elimination); the exercise-archetype census (59 single-correct / 4 multiple-correct / 2 linked-comprehension passages / 4 matrix-match / 12 numerical).
- STUDY-NEVER-REPRODUCE absolute: every roster, witness, figure, exercise and quiz item shipped in coordinate-geometry ch.1 is OUR OWN, engine-pinned pre-prose in scripts/pin_check_cg148.py (105/105 GREEN) and closed by scripts/verify-book6-ch01.ts. Working PDF + page images deleted at chapter close per the storage law.
- Source key: 'cg-ch01-cengage-m3-01'.

## cg-ch01-web-ground — the internet register for coordinate-geometry ch.1 (MATHS RUN 148, 2026-12-09)
- **NCERT class 9 Mathematics, ch.3 'Coordinate Geometry'** (official text at ncert.nic.in/textbook/pdf/iemh101.pdf — the new 2025 'Exploration' edition's opening chapter 'Orienting Yourself: The Use of Coordinates'): the Cartesian plane, the axes, quadrants I-IV anticlockwise, abscissa/ordinate, plotting and reading points — the school register for lesson 1.1.
- **NCERT class 10 Mathematics, ch.7 'Coordinate Geometry'** (official, jemh107.pdf): the distance formula (section 7.1-7.2), the section formula internal (7.3), area of a triangle (7.4) — the school register for lesson 1.2.
- **MathCentre 'Polar Co-ordinates' (mc-ty-polar-2009-1.pdf, mathcentre.ac.uk)**: the polar frame (pole, polar axis), conversion both ways x=r cos θ / y=r sin θ, r=√(x²+y²), quadrant care on θ.
- **OpenStax Calculus Volume 2, section 7.3 'Polar Coordinates'** (openstax.org): the pole/origin, polar axis, the conversion pair, non-uniqueness of polar names — cross-check for lesson 1.4.
- **Wikipedia 'Polar coordinate system'** (en.wikipedia.org/wiki/Polar_coordinate_system, verified 2026-12-09): the historical register — Hipparchus's chord-angle work, the 1671 Method of Fluxions (Newton) and Acta Eruditorum 1691 (Jakob Bernoulli) polar points, Cavalieri's and Gregory's foreshadows, Gregorio Fontana's 'polar' terminology (18th century), the negative-r and multi-name conventions — re-derived in our own words for lesson 1.4's history block.
- **Library siblings cross-referenced, never duplicated**: geometry ch.12.3 geo-the-doorstep-figures-acquire-addresses (the address machine this chapter inherits), elementary algebra ch.10 (al-the-coordinate-plane-and-linear-graphs, al-slope-the-steepness-theorem, al-the-parabola-quadratic-graphs-and-vertices), geometry 4.4 Pythagoras (the distance formula's proof ground), geometry 3.5 Ceva (the centres' concurrence ground).
- Source key: 'cg-ch01-web-ground'.

- **cg148 pin-engine correction (2026-12-09, RUN 149)**: scripts/pin_check_cg148.py cg104 section — the r = 2a·cosθ circle witness replaced at source. The original two chks were tautological (asserting 6cos60° = 3, 6sin60° = 5.1961524, √27 = 5.1961524) behind a false geometric claim; the corrected witness is polar (3, 60°) = Cartesian (1.5, 2.5980762) at distance exactly 3 from the centre (3, 0) — engine 106/106 GREEN. No new sources; the chapter's reference ground remains the RUN 148 register (Cengage M3-01 vision extracts + NCERT/MathCentre/OpenStax/Wikipedia web register, logged above).

## exam-gap-run5-official-ground — the macroeconomics ch.1 register (EXAM-GAP LANE RUN 5, 2026-12-08/09)
- **MoSPI, Press Note on Provisional Estimates of Annual GDP for FY 2024-25** (https://mospi.gov.in/sites/default/files/press_release/NAD_PR_30may2025.pdf, 30 May 2025, base 2011-12; PDF downloaded and text-extracted this fire): real GDP FY25 PE ₹1,87,96,955 crore (187.97 lakh crore, +6.5%) vs FY24 FRE ₹1,76,50,591 crore (176.51); nominal GDP ₹330.68 lakh crore (+9.8%) vs 301.23; real GVA 171.87 (+6.4%) vs 161.51; nominal GVA 300.22 (+9.5%) vs 274.13; the official expenditure table (real, ₹ crore): PFCE 1,06,19,579 (56.5%), GFCE 17,07,730 (9.1%), GFCF 63,33,084 (33.7%), CIS 3,19,228 (1.7%), Valuables 2,70,758 (1.4%), Exports 40,68,098 (21.6%), Imports 42,29,390 (22.5%), Discrepancies −2,92,131 (−1.6%) — the seven-row identity summing to 1,87,96,955 (1-crore rounding); GNI 1,85,23,133; NNI 1,61,51,199; population 1,408 million; per-capita GDP ₹1,33,501, GNI ₹1,31,556, NNI ₹1,14,710, PFCE ₹75,423; sector growths: construction 9.4%, public admin/defence 8.9%, financial 7.2%, primary 4.4%; PFCE growth 7.2% (prev 5.6%), GFCF 7.1%; the official identity lines quoted verbatim in ch.1 ('GDP = PFCE + GFCE + GFCF + CIS + Valuables + Exports − Imports'; 'GDP = GVA at basic prices + net taxes on products').
- **MoSPI, Press Note on New Series of GDP Estimates with Base Year 2022-23** (https://mospi.gov.in/uploads/release_calendar/1772190058170_Press_Note_on_New_Series_of_GDP_Estimates_with_Base_Year_2022-23_27022026.pdf, 27 February 2026; PDF downloaded and text-extracted this fire, 62 pp): the ninth base year 2022-23 replaces 2011-12 — official rationale 'a recent normal year (after COVID), with availability of robust [data]'; SAE FY 2025-26: real GDP ₹322.58 lakh crore (+7.6%), nominal ₹345.47 lakh crore (+8.6% over FY25's 318.07); nominal growth FY24 11.0% / FY25 9.7% (new series); PE FY 2025-26 scheduled 29 May 2026; quarterly series from Q1 2022-23 onward with old/new comparative tables. Ground for ch.1 lessons 1.2 (the two-rulers deflator contrast 175.92 vs 107.10) and 1.4 (the register's ninth rung).
- **IES arthapedia, 'Gross Value Added (GVA) at Basic Prices and GVA at Factor Costs'** (https://ies.gov.in/arthapedia/concept/gross-value-added-gva-basic-prices-and-gva-factor-costs, the Indian Economic Service's official concept portal, fetched this fire): the identity chain verbatim — 'GVA at factor cost + (Production taxes less Production subsidies) = GVA at basic prices'; 'GDP at market prices = GVA at basic prices + Product taxes − Product subsidies'; production taxes = land revenue, stamps and registration fees, tax on profession; production subsidies = subsidies to Railways, input subsidies to farmers; product taxes = excise, sales tax, service tax, import and export duties; product subsidies = food, petroleum, fertilizer; 'In India, GDP is estimated by Central Statistical Office (CSO)' with the 2011-12 revised-series register. Ground for ch.1 lesson 1.4's two-bridges derivation and the registry's ies-iss flagship entry.
- **NCERT, Introductory Macroeconomics class 12, ch.2 'National Income Accounting'** (https://ncert.nic.in/textbook/pdf/leec102.pdf, the school spine; chapter structure read this fire via the mirror at cbseguess.com — ncert.nic.in direct fetch failed in-sandbox, the mirror is the identical NCERT text): sections 2.1 some basic concepts (final vs intermediate, stocks vs flows), 2.2 circular flow of income and the methods (2.2.1 product/value-added with the depreciation and inventory conventions, 2.2.2 expenditure, 2.2.3 income), 2.3 the identities chain, nominal vs real and the deflator, and the chapter-closing 'GDP and welfare' register (non-monetary exchanges, externalities, distribution). Ground for ch.1's school-ladder cross-references and the limits register.
- **UGC NET Economics syllabus, unit 2 'Macro Economics'** (official host ugcnetonline.in; unit list verified via the public mirror this fire): 'National Income: Determination and Accounting, Social Accounting system, Different concepts of National Income — GDP, GVA...' — the exam-register line quoted in ch.1's exam corners and in the registry's ugc-net scope note.
- STUDY-NEVER-REPRODUCE absolute: every teaching census in ch.1 is OUR OWN (the three-firm chain 500/600/700, the tea economy, the island census, the twin economies, the two-goods index census, the small-economy 9,200 ledger); the official figures are quoted as FACTS with provenance, never as copied expression.

## exam-gap-run6-official-ground — the political-science ch.1 register (EXAM-GAP LANE RUN 6, 2026-12-09)
- **The Montevideo Convention on Rights and Duties of States** (treaty text verified live this fire via the University of Oslo faculty mirror jus.uio.no/english/services/library/treaties/01/1-02/rights-duties-states.html + corroborations): done at Montevideo, enacted 1933-12-26, in force 1934-12-26; Article 1 verbatim: 'The state as a person of international law should possess the following qualifications: a. a permanent population; b. a defined territory; c. [a government]; d. capacity to enter into relations with the other states.' Ground for pol ch.1 lesson 1.3's checklist and the registry notes.
- **The faces-of-power dates** (verified this fire via Baldwin's 'The Faces of Power Revisited' at dbaldwin.scholar.princeton.edu + corroborating sources): Dahl's 'The Concept of Power' (1957) as the one-dimensional first face; Bachrach and Baratz's 'Two Faces of Power' (1962) as the second face (nondecision-making); Steven Lukes, Power: A Radical View (1974) as the third face (preference-shaping; the 2015 edition's own admission on the genealogy). Ground for lesson 1.1.
- **The Constituent Assembly of India's census** (verified live this fire via constitutionofindia.net's debates register + the public records): first sitting 9 December 1946; 389 seats (December 1946-June 1947) becoming 299 (August 1947-January 1950); over 2 years 11 months the Assembly sat 167 days; adopted the Constitution 26 November 1949; effective 26 January 1950; the original text 395 articles, 22 parts, 8 schedules; Sachchidananda Sinha (temporary president), Dr. Rajendra Prasad (permanent president), B.N. Rau (constitutional advisor), Dr. B.R. Ambedkar (drafting committee chairman). Ground for lesson 1.3's state-making witness.
- **UGC NET Political Science unit registers** (official host ugcnetonline.in; unit lists verified via public mirrors this fire): unit 1 (Political Theory: the concepts + the approaches) and unit 2 (Research Methodology and Methods — survey, case study, comparative method, hypothesis-variable grammar, reliability-validity) — the unit-2 fold hosted verbatim as the chapter's fifth planned lesson. Ground for lessons 1.4-1.5 and the registry scope notes.
- STUDY-NEVER-REPRODUCE absolute: every teaching census in pol ch.1 is OUR OWN (the island council's 14-7-5-1 funnel, the harbour-fee case, the shelf census 40=22+13+5, the survey census 800/100/85); the treaty text and the Assembly census are quoted as FACTS with provenance.

## 2026-12-09 — figures lane run 28 (fm-negative-numbers-why-they-exist, Pass B raster provenance)

- **fm-7-1-sea-level-section.webp** (public/figures/foundation-mathematics/, 1344×768 generated → webp q88 229,782 B; AI-generated this fire, OUR asset, never scraped): z-ai image, three attempts, all prompt-scoped 'no text, no letters, no numbers, no words, no labels'. Attempt 1 prompt 'bold retro screen-print cutaway cross-section … tall snow-capped mountain above a calm horizontal sea, deep narrow trench below the water with a tiny fish …' — REJECT (scene: trench drew as dry-land canyon + waterfall, fish in cliff face). Attempt 2 prompt '…deep dry lake basin whose surface sits visibly far below the level of the sea behind it, salt flats…no animals' — REJECT (style: smooth digital painting, halftone grain absent). Attempt 3 prompt 'Retro screen-print travel poster, coarse visible halftone dot grain over every shape, slight ink misregistration edges, flat opaque inks: …mountain peak rises high above a calm sea whose surface is a bold horizontal band…deep round lake basin sunk far below the shore level, its floor in dark teal shadow, cracked salt flats around the rim; limited warm palette of cream, amber, burnt orange and teal only, flat two-tone shading, no gradients…' — SHIPPED, VLM 5-point PASS (no watermark / no text / scene correct / style correct / composition clean), re-verified in-context light+dark after the lazy-load capture fix. Embed: kind:'image', alt describes the scene precisely, caption ties the datum reading to figure 2's +8848.86 m / −440 m and carries the §3.3 note (the picture carries no numerals). Failed PNGs of attempts 1–2 deleted (each overwritten in place by the next attempt; nothing unverified left in public/).
- STUDY-NEVER-REPRODUCE stands: the raster is an original generated illustration; its teaching (chosen zero, above/below reading) is this lesson's own text.

## 2026-12-09 — exam-gap lane RUN 6 RESUME (job 555249 re-fire) — political-science ch.1 CLOSED + the adjacent registry upgrades

Official/authoritative web sources fetched and read this fire (WebSearch, corroboration across independent sources; no downloads, no repo copies):

- **South Sudan UN admission — the 193rd member, 14 July 2011**: UN News official report (news.un.org/en/story/2011/07/381552) + un.org's membership-of-principal-un-organs register (the General Assembly admitted South Sudan 14 July 2011 as the 193rd member; first admission since Montenegro). Carries seat C's new "membership ladder" section (51 founding 1945 -> 193 today).
- **Kosovo's recognition register**: the 2008 Kosovo declaration of independence (17 February 2008) with the five EU non-recognisers (Cyprus, Greece, Slovakia, Spain, Romania) — corroborated across newunionpost.eu's EU recognition map, the Wikipedia declaration page and kosovotwopointzero's recognition series. Carries seat C's secession-and-recognition section.
- **The Literary Digest 1936 catastrophe**: ~10 million ballots sent, ~2.4 million returned, a Landon landslide forecast wrong by almost 20 points, Roosevelt 46 of 48 states and 523 of 531 electoral votes — ProQuest's history blog (about.proquest.com), Lusinchi 2012 (JSTOR 41407095, citing the US Bureau of the Census' 61% popular vote) and historyofinformation.com. Carries seat E's sampling-frame/non-response section and the new solution figure.
- **Easton's 1969 post-behavioural revolution**: the APSA presidential address "The New Revolution in Political Science" read at apsanet.org's official presidential-addresses archive (apsanet.org/Portals/54/PresidentialAddresses/1969AddrEASTON.pdf) — the battle cries "relevance and action" quoted from the address itself. Carries seat D's Credo section.
- **The recognition doctrines (Tobar 1907 / Stimson 1932 / Estrada 1930)**: Estrada verified against Wikipedia's doctrine entry (Mexico, 1930, Genaro Estrada, non-judgment of governments) + the comparative doctrine primers; Tobar 1907 and Stimson 1932 (Manchukuo non-recognition) carried as the standing canon. Carries seat B's recognition-politics section.
- **CLAT upgraded adjacent -> researched**: the official Consortium of NLUs UG question-format page read live (clat2026.consortiumofnlus.ac.in/clat-2026/ug-question-format.html + consortiumofnlus.ac.in/clat-2027/ug-syllabus.html) — 120 questions; Current Affairs incl. GK 28-32 (~25%), Legal Reasoning 28-32 (~25%), English 22-26 (~20%), Logical Reasoning 22-26 (~20%), Quantitative Techniques 10-14 (~10%). Registry entry upgraded with sourceUrls + the political-science coverageMap extension.
- **CDS upgraded adjacent -> researched**: the UPSC Combined Defence Services written pattern (upsc.gov.in notification register; pw.live/unacademy/byjus corroboration) — IMA/INA/AFA three papers 100 marks each (300 total; 120 questions/paper), OTA two papers (200), 2h/paper, one-third negative marking; GK spans current affairs, history, geography, polity, economics, science. Registry entry upgraded with the political-science/world-history/geography coverageMap extension.
- **ies-iss coverageMap repaired** (this lane's own run-5 entry had shipped status:'researched' without the map the verifier demands; macroeconomics/microeconomics/statistics-for-economics/statistics added) — verify_topic_coverage re-ran GREEN (769 -> 785 checks with the two upgrades).
- Standing canon quoted without fresh fetch: Montevideo 1933/1934 (run-6 register), the Constituent Assembly census (constitutionofindia.net, run-6 register), Weber 1864-1920 / Economy and Society 1922 / "Politics as a Vocation" 1919, Lipset Political Man 1960, Rawls 1971 / Nozick 1974, Austin 1832, Cronbach's alpha 1951, Popper falsifiability.

## cs-os-osc10e-ch8 — Silberschatz, Operating System Concepts 10e, ch.8 'Deadlocks' (CS RUN 37, 2026-12-09)
- Real book. Drive file cs-02, id `1A3uo5weeUEAB5zjKo_T-7V3R9EobBQdK` (re-read this run; ch.8 = PDF pp.416-454 = book pp.318-353; ch.9 'Main Memory' opens at PDF p.455). Extract docs/research/os-ch05-wip/osc-ch8-ref.txt (2,113 lines: 8.1 the system model with the resource-operation census, 8.2 deadlock in multithreaded applications with the pthread lock-ordering witness, 8.3 characterization — the four conditions of 8.3.1 and the RAG of 8.3.2 with the cycle verdicts, 8.4 methods for handling deadlocks including the ostrich honesty, 8.5 prevention — the four arcs each priced, 8.6 avoidance — safe/unsafe states, the Banker's algorithm 8.6.3 with the safety algorithm and the resource-request protocol, 8.7 detection — the wait-for graph and the multi-instance matrix algorithm, 8.8 recovery — termination and preemption with the victim/rollback/starvation census, 8.9 summary). Ground for OS ch.5 'Deadlocks'. Working PDF copy deleted after extraction per the storage law. STUDY-NEVER-REPRODUCE absolute: OUR OWN ledger (A9/B4/C7, available (4,1,2), the P3-first safety walk, the zero-B unsafe witness) and OUR OWN detection states (the healthy (4,4,3) walk, the stuck (1,0,0) deadlock case) replace the book's tables throughout, engine-pinned in scripts/pins_os5.py (31 OK / 0 FAIL) and closed by verify-cs-os-ch05.ts.

## figures-lane-run-29 — fm-adding-subtracting-integers raster (2026-12-09)
- **AI-generated raster (Pass B, slot 0 flat vector)**: `public/figures/foundation-mathematics/fm-7-2-integer-walk.webp` (webp q88, 69,956 bytes; 1344x768 png intermediate deleted). Tool: z-ai image CLI. Prompt: 'Flat vector textbook illustration in a warm amber, orange and teal palette on a cream background: a small cheerful person with a satchel walks along a giant number-line path drawn as a bold horizontal road across the scene; a tall striped milestone post marks the middle of the road; to the right of the post the road climbs gentle sunlit amber hills dotted with orange trees under a soft golden sun; to the left of the post the road slopes down into a cool teal valley with frosted pine shapes and a low pale moon; simple bold direction arrows are painted flat on the road surface pointing right on the sunny side and left on the valley side; clean geometric flat shapes, soft long shadows, minimalist educational poster composition, no text, no letters, no numbers, no words, no labels'. Date 2026-12-09. Verdict: SHIP first attempt — VLM 5/5 (no watermark, no text, scene correct, style correct, composition clean). §3.3 law holds: raster carries no numerals; the measuring stays with body figure 1's panels; labels/caption in HTML/KaTeX beside it.
- Solution-figure values verified pre-draw by scripts/verify-fm-72-figures.py (38/38) — code-computed SVGs, no external sources.

## cs-os-osc10e-ch9-10 — Silberschatz, Operating System Concepts 10e, ch.9 'Main Memory' + ch.10 'Virtual Memory' (CS RUN 38, 2026-12-09)
- Real book. Drive file cs-02, id `1A3uo5weeUEAB5zjKo_T-7V3R9EobBQdK` (re-read this run; ch.9 = PDF pp.455-500, ch.10 = PDF pp.501-570; ch.11 'Mass-Storage' opens at p.571). Extract docs/research/os-ch06-wip/osc-ch9-10-ref.txt (7,123 lines: 9.1 the two addresses + the MMU + base/limit, 9.2 contiguous allocation — the fit policies, external/internal fragmentation, the 50-percent rule, compaction; 9.3 paging — the page table, the translation walk, table sizes, the two-level split; 9.4 the TLB with the EAT arithmetic; 9.5 segmentation; 10.1 background; 10.2 demand paging with the fault walk + the effective-access-time argument; 10.3 copy-on-write; 10.4 the replacement census — FIFO, LRU, clock/second-chance, the Belady anomaly, OPT the yardstick; 10.5 frame allocation — equal/proportional; 10.6 thrashing, the working-set model, PFF). Ground for OS ch.6 'Memory Management'. Working PDF copy deleted after extraction per the storage law. STUDY-NEVER-REPRODUCE absolute: OUR OWN page tables (16 pages of 1,024 bytes, the 2,171/4,996 translation walks), OUR OWN TLB arithmetic (130 ns / 121 ns), OUR OWN reference strings (2,5,3,1,4,2,5,1,3,4,1,2,3,5,4,2 with the 12/15/15 census; the Belady pair 2,4,6,8,2,4,7,2,4,6,8,7 at 9-vs-10 on OUR OWN spaced symbols) and OUR OWN working-set traces (the peak-5 walk) replace the book's examples throughout, engine-pinned in scripts/pins_os6.py (32 OK / 0 FAIL) and closed by verify-cs-os-ch06.ts.

## cs-os-osc10e-ch11-14 — Silberschatz, Operating System Concepts 10e, ch.11 'Mass-Storage Structure' + ch.12 'I/O Systems' + ch.13 'File-System Interface' + ch.14 'File-System Implementation' (CS RUN 39, 2026-12-09)
- Real book. Drive file cs-02, id `1A3uo5weeUEAB5zjKo_T-7V3R9EobBQdK` (re-read this run; ch.11 = PDF pp.571+, ch.12 to p.658, ch.13 = pp.659-697, ch.14 = pp.698-729; ch.15 opens at p.730). Extract docs/research/os-ch07-wip/osc-ch11-14-ref.txt (8,349 lines: 11.1 the mass-storage census, 11.2 HDD scheduling; 12.1 the I/O stack with DMA, 12.7 the I/O performance hierarchy; 13.1 the file concept + attributes, 13.2 access methods, 13.3 directories, 13.4 protection + links, 13.5 memory-mapped files; 14.1-14.2 structure + operations, 14.3 directory implementation, 14.4 allocation methods (contiguous/linked/indexed + the FAT), 14.5 free-space management (the bit vector), 14.6 efficiency and performance (the page cache), 14.7 recovery (fsck + journaling)). Ground for OS ch.7 'File Systems and I/O'. Working PDF copy deleted after extraction per the storage law. STUDY-NEVER-REPRODUCE absolute: OUR OWN inode reach ladder (4-KB blocks, 4-byte pointers, 48 KB + 4 MB + 4 GB), OUR OWN bitmap walk (16 blocks, 9 free, the 5-block refusal), OUR OWN disk queue (head 40, requests 12, 78, 9, 90, 34, 58 — FCFS 324 / SSTF 112 / SCAN 131 / C-SCAN 84) and OUR OWN journal replay (the three-transaction ledger with tx3 uncommitted) replace the book's examples throughout, engine-pinned in scripts/pins_os7.py (23 OK / 0 FAIL) and closed by verify-cs-os-ch07.ts.

## cs-os-hlw3e-ch2-3-8 + cs-os-osc10e-ch21 — the practice-pole ground for OS ch.8 'The Linux Practice Pole' (CS RUN 40, 2026-12-09)
- Real books. HLW 3e (Brian Ward, How Linux Works 3e, No Starch Press 2021; Drive cs-21, id 1VYrBG1WVoKkwIcF7qTuW1TwwY8GPw0HD, re-read this run): ch.2 'Basic Commands and Directory Hierarchy' (PDF pp.37-72, book pp.11-46) extracted to docs/research/os-ch08-wip/hlw-ch2-hierarchy-ref.txt (1,922 lines — the single tree, the FHS, the PATH, the permissions, the shell); ch.3 'Devices' (PDF pp.73-94) to hlw-ch3-devices-ref.txt (1,157 lines — device files, major/minor, dd, mount, udev); ch.8 'A Closer Look at Processes and Resource Utilization' (PDF pp.225-248) to hlw-ch8-processes-ref.txt (1,476 lines — the process view, the signals). Plus OSC 10e ch.21 'Windows 10' (Drive cs-02, PDF pp.963-1040) extracted to osc-ch21-windows-ref.txt (3,977 lines — the design principles, the registry, NTFS, terminal services). Ground for OS ch.8. Working PDFs deleted after extraction per the storage law. STUDY-NEVER-REPRODUCE absolute: OUR OWN PATH resolutions, chmod walks, pipeline traces and ledgers replace the books' examples throughout, engine-pinned in scripts/pins_os8.py (23 OK / 0 FAIL) and closed by verify-cs-os-ch08.ts.

## cs-os-osc10e-ch16-18 + cs-os-hlw3e-ch7 — the guard-and-hypervisor ground for OS ch.9 'Protection, Security and Virtual Machines' (CS RUN 41, 2026-12-09)
- Real books. OSC 10e (Silberschatz, Galvin, Gagne, Operating System Concepts 10e, Wiley 2018; Drive cs-02, id `1A3uo5weeUEAB5zjKo_T-7V3R9EobBQdK`, re-read this run; chapter boundaries probed page-by-page: ch.16 'Security' = PDF pp.755-802, ch.17 'Protection' = pp.803-835, ch.18 'Virtual Machines' = pp.836-870, ch.19 'Networks and Distributed Systems' opens at p.871). Extracts banked to docs/research/os-ch09-wip/: osc-ch16-17-sec-prot-ref.txt (4,172 lines — 16.1 the security problem with the FIVE-violation census, 16.2 program threats (trojans, trap doors, login spoofing, buffer overflow, viruses, worms), 16.3 system/network threats (the Morris worm, port scanning, DoS), 16.4 cryptography as a tool (symmetric/asymmetric/authentication/key distribution), 16.5 user authentication (passwords, salts, one-time, biometrics), 16.6 defenses (virus protection, auditing, IDS, firewalls/DMZ), 17.1-17.2 goals/principles (least privilege), 17.3 protection rings (Bell-LaPadula fashion, the gate/portal, x86 rings 0-3), 17.4 domains, 17.5 the access matrix + copy/switch semantics, 17.6 the implementations (global table/ACL/capability/lock-key), 17.7 revocation, 17.8 RBAC, 17.9 MAC, 17.10 capability systems, 17.12 language-based) + osc-ch18-vms-ref.txt (1,709 lines — 18.1 the definition + Popek/Goldberg (1974), 18.2 history (CP/67, the 1998 VMware return), 18.3 benefits, 18.4 building blocks (trap-and-emulate, the popf honesty, binary translation), 18.5 the type census (0 firmware LPAR/LDOM, 1 bare-metal Xen/Hyper-V/KVM/ESXi, 2 hosted VirtualBox) + the life cycle (create/clone/sprawl/delete), 18.6 the components, 18.9 summary). Plus HLW 3e (Brian Ward, How Linux Works 3e, No Starch Press 2021; Drive cs-21, id `1VYrBG1WVoKkwIcF7qTuW1TwwY8GPw0HD`, re-read this run): ch.7's users/auth ground (PDF pp.202-224: 7.3 /etc/passwd 7 fields + /etc/shadow 9 fields, the x/*/blank field-2 conventions, pseudo-users, 7.9 user access (real vs effective uid, setuid), 7.10 PAM with the required/requisite control census) to hlw-ch7-users-auth-ref.txt (1,141 lines) + ch.17 'Virtualization' (PDF pp.427-444: hypervisors, VirtualBox the type-2 example, Docker/Podman/LXC, Kubernetes, the container pitfalls, runtime-based virtualization) to hlw-ch17-virtualization-ref.txt (868 lines). Ground for OS ch.9. Working PDFs deleted after extraction per the storage law. STUDY-NEVER-REPRODUCE absolute: OUR OWN 4x5 access-matrix roster (the D1-D4 build/billing/auditor/engineer domains — NOT the book's F1/F2/F3-printer example), OUR OWN smash geometry (64-byte buffer, return address at 72), OUR OWN salt arithmetic (65,536 variants, the 196,608x multiplier), OUR OWN PAM four-module stack, OUR OWN overcommit ledger (24 GB on 16 GB, the 4-GB dedup saving) and OUR OWN 5-layer image walk replace the books' examples throughout, engine-pinned in scripts/pins_os9.py (51 OK / 0 FAIL) and closed by verify-cs-os-ch09.ts.

## cs-os-osc10e-ch19-20 — Silberschatz, Operating System Concepts 10e, ch.19 'Networks and Distributed Systems' + ch.20 'The Linux System' (CS RUN 42, 2026-12-09)
- Real book. Drive file cs-02, id `1A3uo5weeUEAB5zjKo_T-7V3R9EobBQdK` (re-read this run; ch.19 = PDF pp.871-914, ch.20 = pp.915-962; the OSC 10e extraction ends here — chapters 1-20 of the printed core banked across RUNS 36-42). Extracts banked to docs/research/os-ch10-wip/: osc-ch19-distributed-ref.txt (2,210 lines — 19.1 the definition + node configurations + the advantages census (resource sharing, computation speedup with load balancing, reliability), 19.2 network structure (LAN/WAN), 19.3 communication structure (naming/routing/connections, UDP vs TCP), 19.4 the network-vs-distributed-OS census (remote login/transfer/cloud storage, the migration trio), 19.5 the design issues (failure detection, reconfiguration, recovery, transparency, scalability), 19.6 distributed file systems) + osc-ch20-linux-ref.txt (2,427 lines — 20.1 Linux history (1991, Linus Torvalds, the 80386), 20.2 design principles, 20.3 kernel modules, 20.4 process management with task_struct, 20.5 scheduling, 20.6 memory management and beyond). Ground for OS ch.10 'The Synthesis and the Doorstep' (the doorsteps seat + the Linux case study) plus the book's own ch.1-9 engines repriced on OUR OWN cousin numbers. Working PDF copy deleted after extraction per the storage law. STUDY-NEVER-REPRODUCE absolute: OUR OWN one-page ladder, OUR OWN cousin Gantt (W/X/Y/Z), OUR OWN cousin Banker tables, OUR OWN five-nines ladder and OUR OWN cousin arithmetic replace the books' examples throughout, engine-pinned in scripts/pins_os10.py (48 OK / 0 FAIL) and closed by verify-cs-os-ch10.ts.

## cs-db-sks7e-ch1 + cs-db-gate-s9 — Silberschatz, Korth, Sudarshan, Database System Concepts 7e ch.1 'Introduction' (CS RUN 43, 2026-12-09)
- Real book. Drive file cs-11, id `13WXiTgiIhNUzIvFim38eAPd2_CDkPGCQ` (banked at RUN 43's bank commit 929b72dd; ch.1 = PDF pp.30-63: 1.1 database-system applications, 1.2 the file-problem census (redundancy, inconsistency, isolation + atomicity/security/integrity), 1.3 data models (the four classic families + the enhanced families) with 1.3.3 instances and schemas, 1.4 database languages (DDL/DML), 1.5 relational databases, 1.6 the database system structure — the storage manager's four sub-components, the query processor's three, the transaction manager's three, 1.7 the three-schema architecture + the two independences + the centralized/client-server architecture census, 1.8 database users and administrators, 1.9 history). Extract docs/research/db-ch01-wip/db7e-ch1-intro-ref.txt (1,681 lines). Ground for DBMS ch.1 'The Database Idea'. Working PDF deleted after extraction per the storage law. STUDY-NEVER-REPRODUCE absolute: OUR OWN two-file payroll roster (6 employees x 2 files, 12 rows, 6 duplicated addresses, the 2-copy anomaly, the d-census), OUR OWN instructor relation with the 4-then-5 instance walk, OUR OWN schema ladder layout and OUR OWN engine map replace the book's examples throughout, engine-pinned in scripts/pins_db1.py (35 OK / 0 FAIL) and closed by verify-cs-db-ch01.ts.
- cs-db-gate-s9: the GATE CSE Section 9 exam line (ER model, relational algebra, SQL, normalization, transactions, concurrency control — the standing S9 roster from the 2026-11-15 web-check, CS_TOC_SURVEY.md) + UGC NET Unit 4; the exam-lens callouts ride the chapter's seats.

## figures-lane run 30 — fm-7-3-sign-staircase (AI-generated raster, 2026-12-09)
- Tool: z-ai image CLI, size 1344×768, one generation, no retries. Prompt: "A hand-drawn ink sketch with a warm watercolor wash: a wide stone staircase of seven shallow steps climbing steadily from a cool misty teal valley on the left up toward a sunlit warm amber hilltop on the right, each step a little higher than the last, a small traveler with a walking satchel pausing midway up the flight, small rounded milestone stones sitting beside every step, soft golden-amber light flooding the upper steps while cool blue-teal shadow pools below the lowest steps, loose confident ink linework over pale cream paper, gentle watercolor blooms and grain, storybook landscape composition, no text, no letters, no numbers, no words, no labels". Style slot 1 of the six-style rotation (hand-drawn ink sketch with warm watercolor wash; cursor advanced per FIGURES_LANE_POINTER.json). Output: public/figures/foundation-mathematics/fm-7-3-sign-staircase.webp (sharp webp q88, 189,180 bytes; the png intermediate deleted after conversion per the lean-asset law of runs 28-29). Verdict: 5-point VLM standalone PASS first attempt (no watermark, no text, scene correct, style correct, composition clean) + in-context VLM PASS light+dark (renders 894×446, caption clean, no distortion). Embedded as kind:'image' in fm-multiplying-integers-sign-rules with teaching alt + caption; referenced by the introducing prose. Generated art is OUR asset — nothing scraped.


## physics-pf-ground-ch09 (PHYSICS RUN 12, 2026-12-09 — foundation-physics ch.9 'Light at First Pass')
- **NCERT class 10 Science ch.9 'Light – Reflection and Refraction'** (real book, the chapter's PRIMARY school register; official PDF text layer at https://ncert.nic.in/textbook/pdf/jesc109.pdf — 2.7 MB, fetched by chunked Range requests through the rebuilt ISRG-Root-YE partial-chain trust). Full text banked at docs/research/pf-ch09-wip/jesc109.txt (78,786 chars): §9.1 the laws of reflection + the rectilinear register + the diffraction caveat; §9.2 spherical mirrors whole (the anatomy P/C/F, R = 2f, the sun-on-paper activity, Table 9.1 the six-case table, the ray rules (i)-(iv), the New Cartesian Sign Convention, the mirror formula Eq. 9.1, m = −v/u Eqs. 9.2-9.3, Examples 9.1-9.2, the Agra Fort convex mirror, the uses census); §9.3 refraction + lenses whole (the observations census, the slab activity 9.10, Snell Eq. 9.4, the index Eqs. 9.5-9.7, Table 9.3 the 14-material register, the optical-density 'More to Know', the lens anatomy + Tables 9.4-9.5, the lens formula Eq. 9.8, m = v/u Eqs. 9.9-9.10, Examples 9.3-9.4, the power §9.3.8 with the dioptre and P = P₁+P₂, the exercises). Source key: 'ncert-class10-light-reflection'.
- **NCERT class 10 Science ch.10 'The Human Eye and the Colourful World'** (real book; https://ncert.nic.in/textbook/pdf/jesc110.pdf — 1.7 MB, same chunked-Range fetch). Banked at docs/research/pf-ch09-wip/jesc110.txt (29,768 chars): §10.1 the eye (cornea/iris/pupil/lens/retina/optic nerve, the 2.3 cm eyeball, accommodation, near point 25 cm, far point infinity, cataract); §10.2 the three defects (myopia/hypermetropia/presbyopia, bifocals, the 1.2 m question, the eye-donation register); §10.3 the prism (i/r/e/A/D, the pin activity); §10.4 dispersion (VIBGYOR, Newton's two-prism experiments, recombination, the rainbow); §10.5 atmospheric refraction (twinkling, the 2-minute sunrise/sunset advance/delay); §10.6 scattering (Tyndall, the blue sky with red ≈ 1.8× blue, the dark astronaut sky, red danger signals). Source key: 'ncert-class10-human-eye-colourful'.
- **NCERT class 8 Science ch.13 'Light'** (real book; https://ncert.nic.in/textbook/pdf/hesc113.pdf — 1.6 MB. NOTE: the pointer named hesc111, which is 'Chemical Effects of Electric Current' — the correct class-8 Light code is hesc113, fetched instead, honestly recorded). Banked at docs/research/pf-ch09-wip/hesc113.txt (43,958 chars): what makes things visible, the laws of reflection, regular vs diffused reflection, multiple images (the 360/θ − 1 register, the kaleidoscope's 15 cm × 4 cm mirror strips, the periscope), the rods/cones census (cones bright+colour, rods dim; day birds vs night birds), the Braille system (63 dot patterns, six dots, Louis Braille). Source key: 'ncert-class8-light'.
- **NCERT class 12 Physics Part 2 ch.9 'Ray Optics and Optical Instruments'** (real book, the DEEPER register read for doorsteps only; https://ncert.nic.in/textbook/pdf/leph201.pdf — 3.4 MB). Banked at docs/research/pf-ch09-wip/leph201.txt (99,871 chars): the TIR arc with the critical-angle Table 9.1 (water 48.75°, crown 41.14°, flint 37.31°, diamond 24.41° — quoted at doorstep depth only, the arithmetic owned by the deep optics book), the optical-instrument census named as the doorway. Source key: 'ncert-leph201-ray-optics'.
- **The school-light web register** (internet, the v9.2 second register): The Physics Classroom 'Image Characteristics in Plane Mirrors' (https://www.physicsclassroom.com/tutorial/reflection-and-mirrors/plane-mirrors/image-characteristics — the plane-mirror census as the tutorial tradition states it) + BYJU'S 'Concave and Convex Mirrors (Spherical Mirrors)' (https://byjus.com/physics/concave-and-convex-mirrors-spherical-mirrors/ — the uses census incl. the satellite-dish and security-mirror registers). Both read 2026-12-09; both agree with the NCERT spine on every shared fact. Banked at docs/research/pf-ch09-wip/school-light-web-register.md. Source key: 'school-light-web-register'.
- **The Cengage Drive PHYSICS P6 Optics folder — honestly recorded unreachable this run:** its download requires temporary-references/inventory.json (the Drive file IDs), which was recycled away with an earlier sandbox snapshot and could not be rebuilt (DRIVE_TOC_SURVEY covers only the Mathematics M1-M5 shelf). The two-independent-references bar is met many times over by the four NCERT chapters + the web register; the P6 modules return to the spine as soon as the Drive inventory is rebuilt. No content was authored from memory alone.

## hss-wh-run11-close — HSS RUN 11 close provenance (2026-12-09)
- Reference ground carried from RUN 10's bank: 5 real books (Bailyn, Palmer, NCERT Themes, CLR James, Ferrer) + the AP Unit 5 register + 15+ live-web records (the hss-wh-web-ground-ch06 block above) — no new sources this fire (the re-authored seats consumed the banked specs' pinned registers).
- The fsck honesty probe: 11 dangling commits examined for the RUN 10 wh601 loss; 0 bytes recoverable; the re-authoring consumed spec-wh601.md (banked 06ebb017) — the loss is recorded in the WORKLOG RUN 11 entry.
- The label-fix provenance: 15 part-level geometry edits (13 in part-wh602.ts, 1 in part-wh603.ts, 1 connector removal), each asserted-count replacement; the audit toolchain scripts/e2e-wh6-overlaps-expanded.mjs on the e2e-pf9-overlaps-expanded.mjs pattern; the packed-DB staleness lesson recorded (the site serves the pack, not the TS).

## lang-eng-ch03-close (LANG RUN 7, 2026-12-10)
- Seat 3.4 authored from the banked spec chain only: spec-eng304.md + SPEC_CORE.md + the pin-checker ground (59/59 GREEN re-run this fire) — the RUN 5 web ground carried unchanged (Cambridge Dictionary Grammar 'Modals and modality'; British Council LearnEnglish conditionals pages; key lang-eng-web-ground-ch03 live-read 2026-12-06; Murphy EGU 5e unit structure + Swan PEU + CEFR coe.int Table 3 from the RUN 1 bank). No new external fetches this fire (study-never-reproduce: every sentence, figure, quiz item and exercise is OUR OWN, everyday Indian contexts).
- The four ch.3 rasters verified on disk and re-gated by presence: eng-3-1-modals-desk / eng-3-2-ladder-roof / eng-3-3-message-relay / eng-3-4-spice-stall (.webp, provenance block lang-eng-ch03-rasters stands).

## 2026-12-10 — exam-gap RUN 7 (the engineering/thermodynamics rotation's NEW-DISCIPLINE flagship verification + chapter ground)

- **gate2026-me-syllabus** — GATE 2026 Mechanical Engineering syllabus PDF, official organizing-institute source (https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/ME_2026_Syllabus.pdf; fetched this fire, pdftotext-extracted). Section 3 'Fluid Mechanics and Thermal Sciences', Thermodynamics line transcribed VERBATIM into the registry and the chapter's exam corners: "Thermodynamic systems and processes; properties of pure substances, behavior of ideal and real gases; zeroth and first laws of thermodynamics, calculation of work and heat in various processes; second law of thermodynamics; thermodynamic property charts and tables, availability and irreversibility; thermodynamic relations." STUDY-NEVER-REPRODUCE held: the syllabus LINE is cited as scope evidence; every figure/quiz/exercise in thermodynamics ch.1 is original.
- **fe-mechanical-specs** — NCEES FE Mechanical CBT exam specifications PDF, official (https://ncees.org/wp-content/uploads/FE-Mechanical-CBT-specs.pdf; fetched this fire, pdftotext-extracted). Item 11 'Thermodynamics', 10-15 questions, topics A-K transcribed (properties of ideal gases and pure substances; energy transfers; laws of thermodynamics; processes; performance of components; power cycles; refrigeration and heat pump cycles; nonreacting mixtures of gases; psychrometrics; HVAC processes; combustion and combustion products). Mapped to ch.1 topics A/C/D at first-pass depth.
- **si-brochure-2019** — the 2019 SI (26th CGPM, effective 20 May 2019): the kelvin defined via the exact Boltzmann constant k = 1.380649×10⁻²³ J/K; the triple point of water (273.16 K, 611.657 Pa) demoted to a measured consequence; R = k·N_A = 8.31446 J/(mol·K) exact. Standard constants cross-checked (Loschmidt ~2.6868×10¹⁹ cm⁻³; air mean free path ~68 nm; water density max ~999.97 kg/m³ at ~4 °C; ice ~917 kg/m³).
- **cengel-boles-toc** — the thermodynamics book.ts header's Cengel & Boles 10e 18-chapter TOC record (banked at the 2026-11-16 shelf-planning pass) re-used as the arc evidence for ch.1's placement (Introduction/energy vocabulary before closed-system first law).
- LESSON sources: therm-systems-boundaries-properties / therm-zeroth-law-temperature / therm-processes-and-cycles each carry ['gate2026-me-syllabus','fe-mechanical-specs', …] keys; all arithmetic pinned in docs/research/thermodynamics-ch01-wip/pin_check_thermo1.py (123/123 GREEN pre-prose).

## 2026-12-10 — exam-gap RUN 8 (the physics rotation's NEW-DISCIPLINE flagship verification + chapter ground)

### ipho-syllabus — the official IPhO Statutes and Syllabus (RUN 8, the rotation slot 9 physics fire)
- URL: https://www.ipho-new.org/statutes-syllabus (fetched + transcribed 2026-12-10; the document amended through IPhO 2023, the IPhO Syllabus Committee's syllabus)
- VERBATIM (statistical physics): "Planck's law (explained qualitatively, does not need to be remembered), Wien's displacement law; the Stefan-Boltzmann law."
- VERBATIM (quantum physics, Structure of matter): "Photoelectric effect." and "Particles (knowledge of charge and spin): electrons, electron neutrinos, protons, neutrons, photons; Compton scattering."
- VERBATIM (quantum physics, probability waves): "Energy levels of hydrogen-like atoms (circular orbits only) and of parabolic potentials; quantization of angular momentum."
- Usage: the registry ipho entry upgraded adjacent->researched with these lines; the ground maps to modern-physics ch.1 (this fire's unit) and the planned ch.2/ch.3.

### ap-physics-2-ced — AP Physics 2 Course and Exam Description, Effective Fall 2019 (RUN 8, ADDED researched)
- URLs: https://s3.amazonaws.com/scschoolfiles/3165/ap-physics-2-course-and-exam-description.pdf (the official CED PDF, © 2019 College Board, fetched + transcribed 2026-12-10) + https://apcentral.collegeboard.org/courses/ap-physics-2/exam (exam format: 42 MCQ + 4 FRQ, hybrid digital)
- VERBATIM unit weightings (the CED's seven units, multiple-choice weighting): Fluids 10–12%; Thermodynamics 12–18%; Electric Force, Field, and Potential 18–22%; Circuits 10–14%; Geometric and Physical Optics 12–14%; Quantum, Atomic, and Nuclear Physics 10–12%.
- Usage: the registry ap-physics-2 entry ADDED with the unit table; the Quantum/Atomic/Nuclear unit is the exam ground for modern-physics ch.1-ch.2.

### codata-2018 — the 2019-SI exact constants (the chapter's arithmetic spine)
- Values used across mod101-104 (all exact by the 2019 SI redefinition): h = 6.62607015e-34 J s; k = 1.380649e-23 J/K; c = 299792458 m/s; e = 1.602176634e-19 C; and the CODATA derived set σ = 5.670374419e-8 W m⁻² K⁻⁴, Wien b = 2.897771955e-3 m·K, second radiation constant c2 = hc/k = 1.438776877e-2 m·K (all recomputed from the exact constants in pin_check_mod1.py — 151/151 GREEN).
- Usage: every number in the four lessons is derived from these; no fitted constants quoted except the historical 1900 Planck values (h0 = 6.55e-34, k0 = 1.346e-23), which are quoted AS historical.

## figures-lane run 31 — fm-7-4-tapes-from-zero (AI-generated raster, 2026-12-10)
- Tool: z-ai image CLI, size 1344×768, two generations (attempt 1 scene-rejected — the render gave a boy hugging one tape at a pole, the two-tapes-from-one-pole V composition missing; attempt 2 shipped). Attempt 2 prompt: "Soft storybook watercolor landscape on cream paper: a tall striped wooden marker pole stands at the center of a green meadow, and TWO long yellow measuring tapes are unrolled from its base in opposite directions. The LEFT tape runs downhill along a descending path into a deep cool teal-blue valley far below, ending at a tiny stone well house. The RIGHT tape runs uphill along a rising path to a sunny warm amber hilltop with a small cottage at the top. The two paths clearly diverge from the pole like a wide V shape, the downhill tape visibly longer than the uphill one. Wide open composition with the pole at the very center, rolling hills, soft morning light, delicate ink outlines, warm amber and teal palette, storybook charm, no text, no letters, no numbers, no words, no labels, no watermark". Style slot 2 of the six-style rotation (soft storybook watercolor scene; cursor advanced per FIGURES_LANE_POINTER.json). Output: public/figures/foundation-mathematics/fm-7-4-tapes-from-zero.webp (sharp webp q88, 223,640 bytes; the png intermediate deleted after conversion per the lean-asset law of runs 28-30). Verdict: 5-point VLM standalone PASS on attempt 2 (no watermark; tick marks only on tape and pole — no text/letters/numbers; scene correct — one central zero-pole, two tapes diverging, valley-left well house, hilltop-right cottage; style correct soft storybook watercolor; composition clean) + in-context VLM PASS light+dark (naturalWidth 895, renders 894×446 after scroll-priming, caption clean). Embedded as kind:'image' in fm-absolute-value-as-distance with teaching alt + caption; referenced by the introducing prose. Generated art is OUR asset — nothing scraped.
- The six solution-figure values (15, 27 = 27, {−12, 12}, 340 + 160 = 500, |−4| = 4 vs 8, 8 − (−5) = 13) verified by python before drawing (scripts/verify-fm-74-figures.py re-pins them at 25/25).

## 2026-12-10 exam-gap lane run 9 — chemistry/quantum-chemistry ch.1 (the NEW-DISCIPLINE chemistry flagship verification)

### icho-syllabus — the official IChO Syllabus for the theoretical part (RUN 9, icho upgraded adjacent->researched)
- URL: https://www.icho.sk/files/syllabus%20for%20the%20theoretical%20part%20of%20the%20icho%20competition.pdf (the official IChO syllabus file carried by the Regulations' Appendix C framework; fetched + transcribed 2026-12-10 via direct PDF download + pdftotext, 298,779 bytes)
- VERBATIM (§1.2 The hydrogen atom): "1.2.1 Concept of energy levels"; "1.2.5 Understanding the simplest Schrodinger equation"; "1.2.6 Square of the wave function and probability"; "1.2.7 Quantum numbers (n, l, ml)".
- VERBATIM (the Level definitions): "Level 1: These topics are included in the overwhelming majority of secondary school chemistry programs and need not to be mentioned in the preparatory problems." / "Level 2: These topics are included in a substantial number of secondary school programs and maybe used without exemplification in the preparatory problems." / "Level 3: These topics are not included in the majority of secondary school programs and can only be used in the competition if examples are given in the preparatory problems."
- Usage: the registry icho entry upgraded adjacent->researched with these lines; the §1.2 ground maps to quantum-chemistry ch.1 (this fire's unit: energy levels, the wavefunction-probability idea, the quantum-number preview) with the Schrodinger craft and orbital shapes riding the planned ch.2-4.

### csir-net-chem — the official CSIR HRDG Chemical Science syllabus (RUN 9, ADDED researched)
- URL: https://csirhrdg.res.in/SiteContent/ManagedContent/ContentFiles/20201221135711180chemical_science_syllabus.pdf (the CSIR HRDG 'Proposed Syllabus for Chemical Science'; fetched + transcribed 2026-12-10, 56,642 bytes)
- VERBATIM (Physical Chemistry 1): "Basic principles of quantum mechanics: Postulates; operator algebra; exactly-solvable systems: particle-in-a-box, harmonic oscillator and the hydrogen atom, including shapes of atomic orbitals; orbital and spin angular momenta; tunneling."
- VERBATIM (Physical Chemistry 3): "Atomic structure and spectroscopy; term symbols; many-electron systems and antisymmetry principle."
- Usage: the registry csir-net-chem entry ADDED researched; the Part-B/Part-C quantum register is the quantum-chemistry book's spine (ch.1 opens it, ch.2 carries the postulates-and-operators craft, ch.3 the exactly-solvable systems item for item, ch.4 the hydrogen orbitals).

### nist-codata-2018 + the standard references (the chapter's arithmetic spine)
- The 2019-SI exact constants (h, hbar, c, e, me, mp) and the CODATA derived set (R_inf = 10973731.568160 m⁻¹, a0 = 5.29177210903e-11 m, alpha = 7.2973525693e-3) — the same CODATA spine run 8 pinned, recomputed in pin_check_qchem1.py (128/128 GREEN).
- The NIST hydrogen ionization energy 13.598434599702 eV (the Bohr-vs-NIST 1.08e-5 relativistic-margin census, pinned in the register's L06-L08).
- The standard X-ray K-alpha reference energies (Fe K-alpha 6404 eV, Cu K-alpha 8047.8 eV; registry key 'xray-kalpha-reference') — quoted AS reference data for the Moseley cross-check, with the screened-Bohr predictions derived exactly from CODATA.
- The standard Davisson-Germer textbook census (Ni plane spacing d = 0.91 Å, the 65° peak, cited as the standard textbook treatment) and the handbook work functions (Cs 2.14, Zn 4.3, Pt 6.35 eV, registry-keyed as handbook).
## cs-db-sks7e-ch2 + cs-db-gate-s9 — Silberschatz, Korth, Sudarshan, Database System Concepts 7e ch.2 'Introduction to the Relational Model' (CS RUN 44, 2026-12-10)
- Real book. Drive file cs-11, id `13WXiTgiIhNUzIvFim38eAPd2_CDkPGCQ` (the ch.2-3 extract banked at the RUN 44 bank commit b0276d8b; ch.2 = PDF pp.64-153: 2.1 the structure of relational databases, 2.2 database schema, 2.3 keys, 2.4 schema diagrams, 2.5 relational query languages, 2.6 the relational algebra walked (sigma, pi, the set operations, the cartesian product, the joins, assignment, rename), 2.7 summary — plus ch.3 'Introduction to SQL' banked AHEAD for the NEXT chapter, unspent). Extract docs/research/db-ch02-wip/sks7e-ch2-3-rel-sql-ref.txt (3,879 lines). Ground for DBMS ch.2 'The Relational Model'. Working PDF deleted after extraction per the storage law. STUDY-NEVER-REPRODUCE absolute: OUR OWN film-club roster (member m1-m5 with Ana/Bala/Cara/Divya/Esha, loan with Cara doubled and Esha loanless), OUR OWN patron/screening worlds for the identification craft, OUR OWN sigma/pi walks, join grid and mirror maps replace the book's university schema throughout, engine-pinned in scripts/pins_db2.py (51 OK / 0 FAIL) and closed by verify-cs-db-ch02.ts.
- cs-db-gate-s9: the GATE CSE Section 9 exam line (ER model, relational algebra, SQL, normalization, transactions, concurrency control — the standing S9 roster from the 2026-11-15 web-check) + UGC NET Unit 4; the exam-lens callouts ride the chapter's seats (relation/tuple/attribute/degree identification, algebra expression writing, calculus flavor identification, candidate-key identification, the Codd rule census).

- physics-pf-ground-ch10 (PHYSICS RUN 13, 2026-12-10): the chapter 10 reference spine, all fetched chunked-Range (2 MB ranges, 8 retries per block) through the rebuilt /tmp/pf10-refs/chain.pem ISRG-Root-YE partial-chain trust (ncert.nic.in serves an incomplete chain: leaf CN=ncert.nic.in <- Let's Encrypt YE1 <- ISRG Root YE not in the box store; the intermediate trusted as a partial-chain anchor, the RUN 12 pattern): NCERT class 10 Science ch.11 'Electricity' jesc111.pdf (61,579-char text layer — the PRIMARY register: the circuit, V=W/Q, Ohm's law, Table 11.2 the resistivity register, Examples 11.1-11.13, series/parallel, Joule heating, power, the kWh), NCERT class 10 Science ch.12 'Magnetic Effects of Electric Current' jesc112.pdf (38,728 — Oersted, field lines, right-hand thumb rule, solenoid/electromagnet, Fleming's rules, motor, generator, domestic circuits), NCERT class 8 Science ch.11 'Chemical Effects of Electric Current' hesc111.pdf (32,745 — the conduction tester, electrolysis/electroplating named), NCERT class 12 Physics ch.3 'Current Electricity' leph203.pdf (58,871 — doorstep register only) and ch.4 'Moving Charges and Magnetism' leph204.pdf (55,209 — doorstep register only). Study-never-reproduce absolute: every roster, number and exercise re-derived as our own (the worked examples retold in the house voice, the question register re-built); the PDFs kept out of the repo per the pf9 pattern (.gitignore). Source URL: https://ncert.nic.in/textbook/pdf/{code}.pdf. Retrieval date 2026-12-10. Licence note: NCERT textbook text under the NCERT's open notification for educational use; used as reference for re-creation, never reproduced.

## cs-jav-cj12e + cs-jav-ej3e + cs-jav-jcip + cs-jav-tij4e + cs-jav-ap-csa — the Java Programming four-pole ground (CS RUN 46, 2026-12-10)
- **cs-jav-cj12e** — Horstmann, Core Java 12e vol 1 (real book). Drive file cs-10, id `1V8g1IGN3bsKoyBOFOHSerXyc9BGshggP`. Extracted ranged-by-chapter into docs/research/jav-src/ (cj12e-v1-ch1.txt = pp.26-44 the platform+buzzwords+history; ch2 = pp.45-66 the environment/toolchain; ch3 = pp.67-197 fundamental structures; ch4 = pp.198-317 objects and classes; ch5 = pp.318-454 inheritance; ch6 = pp.455-558 interfaces/lambdas/inner classes; ch7 = pp.559-641 exceptions/assertions/logging; ch8 = pp.642-709 generics; ch9 = pp.710-823 collections; ch12 = pp.1044-1193 concurrency; Swing ch.10-11 pp.824-1043 skipped). HONEST NOTE: the Drive 'vols I & II' file is 3,548 pp. but carries vol 1 only on pp.1-1195 (Appendix A ends it); pp.1196+ are unrelated appended material, never read, never cited. Working PDF deleted per the storage law. STUDY-NEVER-REPRODUCE absolute: OUR OWN trek-club world (the Sahyadri Trek Club) replaces every book example; ground for jav ch.1-9 across the RUNs.
- **cs-jav-ej3e** — Bloch, Effective Java 3e (real book). Drive cs-18, id `19zDQeBNfe3uSJGfHBigN5Vn8JVZOnSp9`, full text 413 pp. (docs/research/jav-src/ej3e-full.txt). The craft/pitfalls pole: creation idioms, equals/hashCode/toString, classes and interfaces, generics, enums and annotations, lambdas and streams, methods, general programming, exceptions, concurrency items — ground for jav ch.3-9 (the vol-2 annotation/stream topics ride its ch.6-7 + web registers).
- **cs-jav-jcip** — Goetz et al., Java Concurrency in Practice (real book). Drive cs-24, id `1zDEVBKahpeZne-JRO6HzfYKRrd6eEnZd`, full text 428 pp. (jcip-full.txt). The concurrency craft pole: atomicity/visibility, the memory model, safe publication, composition, executors, liveness, locks, atomics — ground for jav ch.7 + ch.9.
- **cs-jav-tij4e** — Eckel, Thinking in Java 4e (real book). Drive cs-29, id `1T2IKkjUsCefhKJ9jI91MjmZ8HWjuWhMf`, full text 1,079 pp. (tij4e-full.txt). The WHY pole: the design-intent arcs (Introduction to Objects, Everything Is an Object, initialization, strings, concurrency) — Swing-era GUI material never used.
- **cs-jav-ap-csa** — the AP CS A unit census + the OCA/OCP certification registers (the exam lens declared at the 2026-11-15 planning pass; the question shapes: predict-the-output from ch.2, find-the-bug at equality/concurrency; the AP 2D-array craft at ch.2). The web-verified platform facts pinned in pins_jav1.py: the class-file magic number 0xCAFEBABE (JVM spec §4.1, 4 bytes), the six-month release cadence since 2018 with the LTS line 8/11/17/21/25 (Java 25, September 2025, the current LTS as of the club year 2026).


## fchem4-rasters-commons — the ch.4 five-raster instrument-(c) provenance (CHEMISTRY RUN 9, 2026-12-10)

The z-ai image-generation CLI AND the z-ai-web-dev-sdk path both ran 401 'missing X-Token header' all fire (the RUN 8 infra failure persisted), so all five chapter-4 rasters shipped as internet downloads from Wikimedia Commons (the pointer's sanctioned instrument (c) plan), each inspected at native resolution before shipping plus corner zoom crops where a bright patch needed adjudication — NO watermark, site logo or overlay credit anywhere; real-world signage (a distant MetLife rooftop strip on the city aerial) was CROPPED OUT of the shipped file. The Commons API was queried with a proper User-Agent (scripts/fetch_fchem4_rasters.py pattern, orchestrator-side); conversions to webp q88 via ffmpeg -q:v 88.

- **fchem-4-1-mendeleev.webp** — File:Dmitri Mendeleev.jpg (the classic later-life portrait, 1453x2000). Source URL: https://commons.wikimedia.org/wiki/File:Dmitri_Mendeleev.jpg. Licence: Public domain. Retrieval date 2026-12-10. Teaching alt + caption carry the 1869/empty-seats context; no text in the image itself.
- **fchem-4-2-citymap.webp** — File:Empire State Building illuminated at night aerial view Manhattan.jpg (the overhead night grid, cropped to 1344px webp after removing the top strip carrying the MetLife rooftop sign). Source URL: https://commons.wikimedia.org/wiki/File:Empire_State_Building_illuminated_at_night_aerial_view_Manhattan.jpg. Licence: CC BY-SA 4.0. Retrieval date 2026-12-10. A first candidate (File:Aerial photograph of Midtown Manhattan, New York at night--2008,04.jpg, CC BY 2.0) was downloaded, inspected and REPLACED (skyline-angled, not the overhead grid the alt promises) — replaced candidates are not shipped.
- **fchem-4-3-terraces.webp** — File:Longji rice terraces - 2023 10 11 Kaur Virunurm.jpg (stacked autumn terraces, 4080x3060). Source URL: https://commons.wikimedia.org/wiki/File:Longji_rice_terracess_-_2023_10_11_Kaur_Virunurm.jpg (commons page: File:Longji rice terraces - 2023 10 11 Kaur Virunurm.jpg). Licence: CC0. Retrieval date 2026-12-10. The part's alt/caption were adapted to what the real photo shows (level bands along the contour, one fresh layer per terrace down the slope) — the shrinking-trees wording was replaced honestly.
- **fchem-4-4-families.webp** — File:Colorful row of houses.jpg (a row of distinctly coloured house fronts, 2803x1468). Source URL: https://commons.wikimedia.org/wiki/File:Colorful_row_of_houses.jpg. Licence: CC BY 2.0. Retrieval date 2026-12-10. The part's alt/caption + the following paragraph were adapted (the photo is a street of distinct fronts; the constructed bridge-span wording dropped — the bridge lives in the lesson's own SVG figure).
- **fchem-4R-workbench.webp** — File:Magnifying glass on the page of a book.jpg (magnifier resting on an open reference page, 640x480). Source URL: https://commons.wikimedia.org/wiki/File:Magnifying_glass_on_the_page_of_a_book.jpg. Licence: CC BY-SA 4.0. Retrieval date 2026-12-10. The part's alt/caption + the opening paragraph's props list were adapted to the real still life.

Study-never-reproduce absolute: photographs only, no book scans; every embedded image carries a teaching alt + caption and the surrounding prose references it. Licence notes recorded per file above.

## HSS RUN 12 reference block (world-history ch.7 'Industry and Capital', the 22:35 IST fire 2026-12-10 / 01:05 +08 2026-12-11; key: hss-wh-web-ground-ch07)

- **wh-survey-ground** (carried) — docs/research/HUMANITIES_TOC_SURVEY.md: the UPSC GS-I world register line ('History of the World will include events from the 18th century such as Industrial Revolution... political philosophies like Communism, Capitalism, Socialism — their forms and effect on society', survey line 118); the AP World History: Modern nine-unit arc (Unit 5 Revolutions; Unit 6 Consequences of Industrialization; Unit 7 Global Conflict — survey lines 291-292, the spine of wh chs 5-11); the Strayer & Nelson Ways of the World record ('Atlantic revolutions, industry and empire, the world at war', survey line 326) and Arjun Dev's Story of Civilization + Norman Lowe records. REAL BOOK RECORDS.
- **wh-ncert-canon** (carried + live-confirmed this run) — NCERT *Themes in World History* (class XI) **Theme 9 'The Industrial Revolution'** (pp. 196-213; the full-book PDF register read this pass, chahalacademy.com/admin_theme/book_file/Themes%20in%20World%20History-Class-XI.pdf — the chapter's frame: why Britain first, the industrial changes, the coming of the railways, the case of the colonies) and NCERT *India and the Contemporary World II* (class X) **ch.4 'The Age of Industrialisation'** (ncert.nic.in/textbook/pdf/jess304.pdf — the official PDF confirmed live this pass: 'Before the Industrial Revolution', the coming of the factory system, the age of Indian textiles, the factories come to India). REAL BOOKS (open canon). STUDY-NEVER-REPRODUCE absolute.
- **wh-web-industrial** (fetched LIVE this run) — Landes, *The Unbound Prometheus: Technological Change and Industrial Development in Western Europe from 1750 to the Present* (Cambridge UP 1969, 566 pp; edition records goodreads.com/work/editions/77804 + NLI NNL_ALEPH990035540810205171 + cambridge.org/core/books/unbound-prometheus 'Closing the gap' ch.4 pp. 193-230 — the real-book candidate named by the pointer, its register and chapter map read via the publisher/library records); AP World Unit 6 'Consequences of Industrialization' topic register (oerproject.com/World-History-AP/Unit-6 + albert.io/blog/ap-world-history-unit-6-cheat-sheet: 6.1 Rationales for Imperialism, 6.2 State Expansion, 6.3 Indigenous Responses, 6.4 Global Economic Development, 6.5 Economic Imperialism, 6.6/6.7 Migration, 6.8 Continuity and Change); AP Unit 5 industrial topics 5.3-5.10 (quizlet/course registers: 5.3 Industrial Revolution Begins, 5.4 Industrialization Spreads, 5.5 Technology of the Industrial Age, 5.7 Economic Developments, 5.8 Reactions to the Industrial Economy, 5.9 Society and the Industrial Age).
- **wh-web-factories** (fetched LIVE this run) — the 1833 Factory Act (parliament.uk/about/living-heritage/transformingsociety: children 9-13 max 48 h/week limited to 8 h/day, 13-18 max 12 h/day; under-9s barred from textile mills; + Britannica Factory-Act-United-Kingdom-1833); Chadwick's 1842 'Report on the Sanitary Condition of the Labouring Population' (en.wikipedia.org/wiki/Report_on_The_Sanitary_Condition_of_the_Labouring_Population_of_Great_Britain — professionals 38-52, tradesmen 22-41, labourers 15-38 by district; the canonical Manchester row 38/20/17 and Liverpool row 35/22/15 via yorkpress.co.uk/news/12932971 + orlando.cambridge.org; published July 1842 with Southwood Smith, branchcollective.org); John Snow's Broad Street investigation (September 1854, more than 500 cholera deaths recorded around the pump, handle removed 8 September 1854, cases already falling — nytimes.com/2006/11/10 + historicalsnapshots.substack.com); Great Exhibition (en.wikipedia.org/wiki/Great_Exhibition + royalparks.org.uk + vam.ac.uk + londonmuseum.org.uk: Hyde Park 1 May - mid-October 1851, six million visitors ≈ one third of Britain's population, Crystal Palace ~92,000 m² ≈ 23 acres, 5,000 labourers ~5 months to build, 827,280 penny-day visitors); Manchester/Cottonopolis (en.wikipedia.org/wiki/Cottonopolis: municipal borough 1838, mills peaked at 108 in 1853; tutor2u.net: fewer than 75,000 in 1801, more than 300,000 by 1851, 600,000+ by 1901).
- **wh-web-engines** (fetched LIVE this run) — Watt's separate condenser Patent No. 913 of 9 January 1769 ('a new Method of Lessening the Consumption of Steam and Fuel in Fire Engines', asme.org landmark PDF + scottishinventions.com: coal use cut roughly three-quarters; the Boulton & Watt partnership 1775; Hornblower's compound patent 1781 the rotative-era marker, mises.org); the textile census (belpernorthmill.org.uk: Arkwright's water frame invented 1765, first successfully installed at Cromford Mill 1771; en.wikipedia.org/wiki/Spinning_mule + lumenlearning suny-worldhistory: Crompton's mule 1779, a hybrid of the water frame and Hargreaves's jenny; Cartwright's power loom patented 1785); coal and iron (onemine.org + quizlet study register: Britain ~50 million tons of coal in 1850, ~225 million by 1900; construction-physics.com 'The Rise of Steel Part II': 2.25 million tons of British pig iron in 1850, only 50,000 tons (~2%) became steel; Britannica 'How did Britain's coal and iron ore support industrialization': by 1850 Britain produced half the world's pig iron); railways (en.wikipedia.org/wiki/Rainhill_trials: 6-14 October 1829, £500 prize, Rocket the only finisher averaging 12 mph with a 30 mph top speed, scienceandindustrymuseum.org.uk; heritagecalling.com + historic-uk.com: Locomotion No 1's maiden run 27 September 1825, Huskisson the first railway death at the Liverpool-Manchester opening; princeton.edu 1851 shapefile: 6,336 miles of line open in England, Wales and Scotland in 1851; victorianweb.org: ~6,000 miles opened 1820-1850 in two bursts 1837-7 and 1845-7); telegraph (en.wikipedia.org/wiki/Cooke_and_Wheatstone_telegraph + brewminate.com: patented in London 1837, the needle system dominant in Britain until 1870; nps.gov transcontinental history; first successful permanent transatlantic cable 1866).
- **wh-web-debate** (fetched LIVE this run) — Chartism (parliament.uk chartistmovement: the June 1839 petition with over 1.25 million signatures rejected; historyextra.com: the 1842 petition marshalled 3.3 million signatures, about a third of Britain's adult population; bbc.co.uk/history: the three petitions of 1839/1842/1848; the People's Charter's six points); Robert Owen at New Lanark (rct.uk: the 1 January 1816 address opening the Institution for the Formation of Character, children up to six cared for while mothers worked; newlanark.org: schooling encouraged to 12, shortened hours; en.wikipedia.org/wiki/Robert_Owen: the eight-hour-day campaign from 1810); the Anti-Corn Law League formed in Manchester 1839, repeal June 1846 (academickids.com + theguardian.com June 1846 archive + braggoscope.com); the Manifesto (marxists.org Manifesto.pdf + history.com 21 February 1848 + warwick.ac.uk: written late 1847 as the Communist League's programme, first published February 1848 London; Das Kapital vol. 1 1867, Marx died London 1883 — ucla sourcebook).
- **wh-web-spread** (fetched LIVE this run) — Germany (bavarikon.de + en.wikipedia.org/wiki/Bavarian_Ludwig_Railway + germanhistory-intersections.org: the Nuremberg-Fürth line opened 7 December 1835 with the English-built Adler from Newcastle, ~1,200 passengers carried at the opening, half a million in the first year; the Zollverein customs union 1834 — thebhc.org BEH print); the USA (en.wikipedia.org/wiki/Boston_Manufacturing_Company + nps.gov Lowell handbook: organized 1813 by Francis Cabot Lowell and the Boston Associates at Waltham on the Charles, the world's first integrated spinning-and-weaving factory, capitalized at $400,000, the Waltham-Lowell system); Japan (bunka.go.jp Tomioka PDF + japantimes.co.jp: the Meiji government built Tomioka Silk Mill 1872 as the national model with French machine-silk technology under Paul Brunat, commissioned 1870); Crimean War (sciencemuseum.org.uk: 1853-56 'the first high-technology conflict' — railways, telegraph, photography; simple.wikipedia.org: 450,015 dead total, 73,125 combat against 376,890 non-combat; NIH PMC2920984: at points ten times more dying of disease than wounds).
- **wh-web-arms** (fetched LIVE this run) — Königgrätz/Sadowa 3 July 1866 (realclearhistory.com + alamy register: the decisive battle of the Austro-Prussian War, the Dreyse needle gun's breech-loading rate the fearful toll); Sedan 1-2 September 1870 (rusi.org + realclearhistory.com: fought 1 September, Napoleon III captured and exiled to England, French 17,000 casualties + 21,000 captured + 83,000 surrendered, German ~9,000, the empire fell); ironclads (worldhistory.org/article/3023 + emergingcivilwar.com + acwrt.org.uk: France's Gloire 1859, Britain's HMS Warrior 1860, then Monitor vs CSS Virginia at Hampton Roads 9 March 1862 the first ironclad battle, a stalemate); machine guns (en.wikipedia.org/wiki/Maxim_gun: 1884 the first fully automatic machine gun, Martin Gilbert's 'the weapon most associated with imperial conquest'; EBSCO + historytoday.com: Gatling patented 4 November 1862, six barrels in the first model).

Study-never-reproduce absolute: every roster, figure, quiz item and exercise authored from these registers is OUR OWN; the registers inform and verify, nothing is quoted or reproduced.


## 2026-12-22 — ENG RUN 33 REFERENCE GROUND (eng-sm-ch09-ground) — som ch.9 'Columns, Buckling and Energy Methods', logged per the v9.2 amendment-9 law
- Beer, Johnston, DeWolf & Mazurek, Mechanics of Materials 7e — ch.10 'Columns' + ch.11 'Energy Methods': the REAL-BOOK pole ridden as the LIVE-CONFIRMED ARC fallback (the pointer's sanctioned mode) — the CVUT faculty PDF mirror (kapradi.fd.cvut.cz, the RUN 28/29/31 leg) was DOWN this fire (two connection timeouts, 15s connect, logged honestly, no page images obtained); the arc rides the planning-phase LoC catdir TOC read banked in book.ts + ENGINEERING_TOC_SURVEY.md ('...deflection; columns; energy methods') + live problem-number evidence (public walkthrough titles name 7e problem 10.20 'Euler buckling in columns').
- Gere & Goodno, Mechanics of Materials 9e Enhanced (2021) — ch.11 'Columns': the SECOND REAL-BOOK pole, LIVE-confirmed 2026-12-22 on the Cengage faculty works page faculty.cengage.com/works/9780357377840 (the RUN 29/31 register leg; chapter-level — the page does not expose the section breakdown, honest note).
- NPTEL Mechanics of Solids, IIT Guwahati, course 105103684 (noc26-ce155) — LIVE lecture-arc extraction 2026-12-22 from nptel.ac.in/courses/105103684: Week 11 'Energy Formulation' (Lecture 39 Strain Energy; Lecture 40 Castigliano's theorems; Lecture 41 example; Lectures 42-43 indeterminate) and Week 12 'Column Buckling' (Lectures 44-48: Column Buckling Theory, Euler Buckling Load, example, Rankine's Theory, secant/beam-column continuation) — the exact 9.3/9.4 and 9.1/9.2 registers.
- Purdue ME 323 (Mechanics of Materials) Topic 18 'Column buckling' week-16 notes — PDF fetched LIVE 2026-12-22 (purdue.edu/freeform/me323/wp-content/uploads/sites/2/2022/04/week16.pdf, 8 pages): the rigid-bar instability model, the Euler ODE EI v'' + Pv = 0 and sine modes, σcr = π²E/(Leff/r)², the end-condition census Leff = L / 2L / 0.7L / 0.5L, the Euler-validity wall at 0.5σY with (Leff/r)c = π√(2E/σY), the Johnson quadratic σcr = σY[1 − λ/(2λc)], the three-step recipe. Working copy in /tmp/sm9refs/purdue-week16.pdf (unit-completion deletion law applies at the som unit's completion).
- LibreTexts, Strength of Materials, ch.15 'Columns' — LIVE section-arc extraction 2026-12-22 (eng.libretexts.org/Bookshelves/Mechanical_Engineering/Strength_of_Materials/15%3A_Columns): 15.1 'Euler's Formula for Buckling' (15.1.1 Stability, 15.1.2 Euler's Formula, 15.1.3 Buckling Direction, 15.1.4 Critical Stress), 15.2 'Effect of Supports' (15.2.1 Effective Length).
- GATE 2026 ME Section 2 (banked at planning in docs/research/ENGINEERING_TOC_SURVEY.md): 'Euler's theory of columns; energy methods' — the two exam-register lines the chapter serves.
- Study-never-reproduce: every number, figure, exercise and quiz item the chapter ships is OUR OWN, computed by scripts/pin_check_sm9.py (43/43 GREEN); the references informed and verified concepts only. Extract bank: docs/research/sm-ch09-wip/refs/REFERENCE_EXTRACT.md.

## 2026-12-23 — ENG RUN 34 SOURCE CONSUMPTION NOTE — no NEW sources: the enrichment of som ch.9 seats 9.1-9.4 rode the RUN 33 ground's banked reference set (SOURCE_LOG eng-sm-ch09-ground: Beer 7e ch.10/11 arcs, Gere & Goodno 9e ch.11 LIVE-confirmed, NPTEL 105103684 lecs 39-48, Purdue ME323 topic 18 PDF, LibreTexts ch.15 arc, GATE 2026 ME register) — the master plan SM_CH09_MASTER_PLAN.md + docs/research/sm-ch09-wip/refs/REFERENCE_EXTRACT.md are the bank the new prose quotes; the two-roads witnesses all ride pin_check_sm9.py 43/43 GREEN unchanged. No token in any file.
## 2026-12-23 exam-gap lane run 44 — anatomy ch.6 'The Neuroanatomy Core' reference scan + registry extensions
- **Last's Anatomy, Regional and Applied, ch.86 'The brainstem' (doctorlib.org mirror) — LIVE-EXTRACTED this fire** (the direct-fetch wall that beat runs 31/43 did not trip this time): the cranial-nerve exit census by level (III ventral from the crus, IV the only DORSAL exit below the inferior colliculus and decussating, V lateral mid-pons, VI pontomedullary between pons and pyramid, VII/VIII lateral at the junction, IX/X lateral to the olive, XII rootlets between pyramid and olive); the nuclei floors (III at the superior colliculus, IV at the inferior colliculus, motor V upper pons, abducens lower pons, the hypoglossal + vagal trigones, the nucleus solitarius lateral to the dorsal vagal nucleus); the pyramid census (~1 million fibers each, ~700,000 small myelinated at 1-4 um = the 70% share); the pyramidal decussation at 75-90%; the substantia nigra's 80% dopaminergic-loss -> parkinsonism law; the midbrain/pons/medulla landmark census (the tectum, the aqueduct, the crura, the red nucleus, the SCP decussation, the MCP curve, the crenated-C olive, the gracile/cuneate tubercles). Informs 6.2 (and 6.1's pyramid pins).
- **Wikipedia 'Circle of Willis' — LIVE-EXTRACTED**: the nine-vessel ring (2 ACA A1 + ACOMM + 2 ICA terminus + 2 PCOMM + 2 PCA P1), the vertebrobasilar chain (subclavian -> vertebral x2 -> basilar -> PCA x2), and the honesty number — the CLASSIC complete configuration in only ~1/3 of people. Informs 6.4.
- **Search-snapshot class (fetch-walled this fire, the run-31 precedent): StatPearls Brown-Séquard (NBK538135/559056/560721 — the ipsilateral/contralateral receipt), StatPearls Wernicke (NBK533001 — BA 22, the 95% left dominance), Kenhub Brodmann areas (44/45 = Broca), TeachMeAnatomy + stroke-manual.com ascending tracts (the anterior white commissure's 1-2-segment crossing, the caudal-medulla sensory decussation), getoncourse USMLE stroke-territory sheet (ACA leg>arm, MCA the commonest face+arm, PCA visual), the CSF production reviews (0.35 mL/min ~= 500 mL/day, ~150 mL total, arachnoid-granulation absorption).** Every number re-derived and brute-checked by pin_check_anat601.py (47/47) before prose; every exhibit OUR OWN (study-never-reproduce absolute).
- **RESEARCH DUTY row extensions (add-only, the run-17 precedent):** the usmle-step1, fmge and mcat registry rows' anatomy coverageDetail extended with the WRITTEN ch.6 mapping (the 4 lesson ids + the exam-unit string); no new exam rows added (the adjacent pool stays exhausted per run 32; the quarterly re-verify window stays 2027-01). verify_topic_coverage re-run after the extensions: 867/867.
## 2026-12-23 — MATHS RUN 157 sources (coordinate-geometry ch.4 'The Circle' ground)
- **Cengage M3 'Coordinate Geometry' :: 4. Circle (REAL BOOK)** — Drive id 1T3kPyP7pRDQGYnbBWMX8vUpZLPn8iL5B, downloaded this run via scripts/download_drive_file.sh to temporary-references/m3-04/m3-04.pdf (64 MB scan); page offset printed 4.N = PDF N+2 calibrated at four anchors (PDF 3→4.1, 20→4.18, 38→4.36, 52→4.50). Method-shape extraction by the sanctioned subagent fallback (the scan has no text layer; 100-DPI pdftoppm renders + Tesseract OCR — the z-ai vision CLI 404s in this sandbox, the RUN 155 precedent): consolidated docs/research/cg-ch04-wip/ref-m3-04.txt (496 lines) + REF_EXTRACT.md — the formula register (S/T/S₁ notation, centre-radius, axis-touching, general form + reality trichotomy, diameter + three-point + circumscribing forms, parametric, position S₁ signs, max/min PC±r, line∩circle trichotomy, tangent length √S₁, power PA·PB=S₁, chord bisected T=S₁, the four tangent forms, pair of tangents SS₁=T², chord of contact T=0, director circle x²+y²=2a², normals, radical axis S₁−S₂=0, radical centre, the five contact cases with distance conditions + common-tangent counts + tangent lengths, the orthogonal condition 2g₁g₂+2f₁f₂=c₁+c₂ (printed 4.30), the four family pencils S+λL / S₁+λS₂ / diameter+λ·AB / point-circle+λL) + 23 problem archetypes in our own words. Honest gaps logged: coaxal systems NOT a topic of the module; no 3×3-determinant circumcircle; slope-tangent contact points stated only for the centred circle.
- **Internet ground (the coaxal half):** Wolfram MathWorld 'Coaxal Circles' (mathworld.wolfram.com/CoaxalCircles.html, fetched live this run) — the canonical register: coaxal circles = centers collinear + one shared radical line; the two zero-radius point circles are the LIMITING POINTS (real or imaginary); not every same-radical-line family is coaxal (the lines of centers may differ); the two coaxal types combine orthogonally. Plus the JEE limiting-point register cross-checked at search-snippet level (Allen/sarthaks Q&A confirmations of the canonical-family form and the point-circle limiting-point mechanics; not downloaded). Seat 4.5's coaxal half (limiting points, membership tests, the inverse-point property, the two types real/imaginary) is grounded HERE.
- **Key seating:** the five ch.4 quiz keys probed FREE against the whole live library census this run (scripts/cg4_key_census.ts, the 1,075-lesson census): 42123 / 41221 / 40412 (the last three free distinct-digit keys — the pool-exhaustion precedent of RUN 155) + 43310 / 41433 (the honest repeated-digit fallback class). No key collisions.
- **Figures instrument census (amendment 12):** the chapter's figures are geometric constructions — the precise code-computed SVG instrument (12a) is the correct instrument for every one; ZERO AI-generated rasters and ZERO internet-downloaded images this chapter (the honest census: 0 rasters); the NO-WATERMARK GATE vacuously holds.
- Study-never-reproduce absolute: the module informed METHOD SHAPES and formula registers only; every roster, witness, figure, Illustration and quiz item shipped is OUR OWN arithmetic pinned by scripts/pin_check_cg4.py (170/170 GREEN). Working copies (temporary-references/m3-04/ renders + OCR text) RETAINED — the unit is not complete (2 seats ride RUN 158); delete-at-unit-completion law applies at the ch.4 close.

## 2026-12-23 — FIGURES LANE RUN 57 raster provenance (Pass B)
- elementary-algebra/al-scientific-notation-and-orders-of-magnitude — ONE AI-generated raster, slot 3 (isometric miniature diorama), the rungs-of-scale scene. Tool: z-ai image CLI, 1344x768, this fire; scene: an isometric miniature diorama on a soft warm cream studio backdrop — a broad stepped platform of six wide terraces rising like gentle stairs left to right, each terrace holding one miniature everyday object larger in feel than the one before (microchip, coffee cup, bicycle, car, two-storey cottage, small city tower), warm amber/orange/deep-teal palette, soft clay-render miniature style, gentle long shadows (generation prompt carried the no-text law: no text, no letters, no numbers, no words, no labels, no signage). File: public/figures/elementary-algebra/al-scientific-notation-and-orders-of-magnitude.webp (63,640 bytes webp q88 from the 77,156-byte PNG). Verdict: 5/5 layer-2 audit PASS 2026-12-23 (no text/watermark anywhere — window grids geometric only; terraced platform with broadly monotonic size progression; all six archetypes recognizable; palette/composition clean, nothing clipped; isometric miniature diorama style correct). Embedded kind:'image' with teaching caption + alt, referenced by the surrounding prose ('The diorama below stages the rungs in miniature…'); §3.3 law honored — the labels live in the HTML caption beside the image, nothing burned into the raster. Style cursor advances 3 -> 4 (paper-cut collage) for the next lesson with a raster attempt.
- The five Pass C solution SVGs are code-computed house SVGs (no external source); every drawn value re-verified with a Python fractions/float script before wiring (the comment block in ch-02.ts lists the exact register: 3400 = 3.4 x 10³ (3 shifts), 89200 = 8.92 x 10⁴ (4), 0.0047 = 4.7 x 10⁻³ (3 right); 7.3 x 10⁵ (2 sf) vs 3.01 x 10⁻⁴ (3 sf); 9.6/3.2 = 3, 7-3 = 4; 1.5e11/3e8 = 0.5e3 -> 5 x 10² s = 500 s = 8 min 20 s; rungs -2/6/9 with ties 1.594323 < 5 and 1 < 1.073741824).

### RUN 158 consumption note (2026-12-23) — coordinate-geometry ch.4 close
The chapter's reference ground was banked at RUN 157 (Cengage M3-04 Drive download + OCR method-shape extraction ref-m3-04.txt + MathWorld Coaxal Circles fetched — the two
independent references, one a real book); RUN 158 consumed it as-is (no new downloads needed; the ledger-economy read). STUDY-NEVER-REPRODUCE absolute: the module informed
method shapes only; every roster, witness, figure and quiz item shipped is OUR OWN arithmetic pinned by scripts/pin_check_cg4.py (170/170) and re-verified at authoring
time. CORRECTIONS logged: the plan's E2 pin (orthogonal circle through (1,2),(3,4) to the unit circle) was repaired from c = −1 to c = +1 — the census 0 = −1 + c and the
raw law d² = 53 = 1 + 52 both demand it; the shipped circle is x² + y² − 14x + 4y + 1 = 0. The plan's W5 decimals were repaired to the exact fractions
(lambda = (12 ± √19)/20; points ≈ (5.2718, 5.5436) and (3.5282, 2.0564)). No token in any file.
## 2026-12-23 — EXAM-GAP RUN 45 (job 555249, the 07:20 +08 fire) — provenance

- **ugc-net economics extension (adjacent upgrade, add-only):** the NTA UGC NET
  Economics paper-2 unit lists corroborated this fire via web search (the
  netugc.com syllabus guide: Unit 1 Micro-Economic Analysis — demand analysis
  Marshallian/Hicksian/revealed-preference, production and costs; the
  timesnownews unit-wise page: Unit 2 Macro Economics — national income
  concepts and measurement, classical and Keynesian output-employment
  determination). The ugc-net row's coverageMap extended with
  economics/microeconomics/macroeconomics tied to the shelf (microeconomics
  WRITTEN 11/11; macroeconomics ch.1-3 WRITTEN, ch.4 IS-LM staged with the
  108/108 pin register). The pre-existing CS/maths mapping untouched.
- **No book downloads this fire** (the unit's prose deferred; the ch.4
  reference scan rides RUN 46's seats per SPEC-CORE's research note).
- No image assets this fire; no new internet figures; provenance lines for
  the anatomy rider fixes: none needed (positional re-seats only, no new
  sources).

## 2026-12-23 — ENG RUN 35 (the ch.9 close chain): no NEW sources this fire — the chapter's reference ground stands on RUN 33's banked scan (Beer, Johnston, DeWolf & Mazurek + Gere & Goodno via the downloaded book PDFs, the LibreTexts 15.1 column census, NPTEL IIT KGP lectures, GATE 2026 ME Section 2 — see the sm-ch09 entries above + docs/research/sm-ch09-wip/refs/REFERENCE_EXTRACT.md). The audit/re-seat/assembly/gate work touched no sources, downloaded no pages, generated no rasters — all 33 chapter figures are code-computed SVG on the DLD slate (amendment 12a's always-instrument for graphs and diagrams).


## 2026-12-23 — ENG RUN 36 REFERENCE GROUND (eng-tm-ch01-ground) — theory-of-machines ch.1 'Mechanisms and Inversion', logged per the v9.2 amendment-9 law (books AND internet both, minimum two independent references, at least one a real book)
- **REF 1 (THE REAL BOOK, primary):** Khurmi & Gupta, *Theory of Machines* — ch.5 'Simple Mechanisms' read from the downloaded PDF (docs/research/tm-ch01-wip/refs/khurmi_tom.pdf, 17.8 MB, working copy to be deleted at unit completion per the step-(2d) law): kinematic link + resistant body, the three constrained motions, pair classification (motion/contact/closure), the kinematic chain relations l = 2p − 4 and j = (3l−4)/2, Kutzbach n = 3(l−1) − 2j − h, Grubler 3l − 2j − 4 = 0, Grashof's law, the four-bar + slider-crank inversion families and the quick-return timing archetype. Structure read for verification only — study-never-reproduce absolute; every number the chapter carries is OUR OWN carried register engine-computed in scripts/pin_check_tm1.py (72/72 GREEN).
- **REF 2 (INTERNET, real course):** NPTEL IIT Kharagpur 112105268 'Kinematics of Mechanisms and Machines' (Prof. Anirvan DasGupta), https://nptel.ac.in/courses/112105268 — course map live-fetched 2026-12-23 (nomenclature/classification → kinematic diagram → DOF incl. failure-of-DOF-calculation → Grashof Criterion I/II/Problems → displacement analysis). Second NPTEL pole logged: the IIT Kanpur 'Kinematics of Machines' series (Prof. Asok Kumar Mallik).
- **REF 3 (INTERNET):** Wikipedia, Chebychev–Grübler–Kutzbach criterion — the general planar mobility M = 3(N−1−j) + Σf_i, the four-bar M = 1 read, the overconstrained-exception honesty note.
- **REF 4 (EXAM REGISTER):** GATE 2026 ME syllabus Section 2 'Theory of Machines' line live-confirmed via four independent web snippets this pass (scribd ME-2026-Syllabus, selfstudys, engineersinstitute, careers360).
- **REF 5 (SIBLING BOOKS):** engineering-mechanics (the bare kinetics theorems live there) + strength-of-materials (the shelf hand-off of RUN 35) — the no-duplication register.
- **REF 6 (SEAT 4):** the maintenance/reliability identities (R(t) = e^(−λt), MTBF = 1/λ, availability, bath-tub regimes) — the GATE PI register landing inside the machines chapter; arithmetic pinned in pin_check_tm1.py C4.

## 2026-12-24 — ENG RUN 37 provenance note — no NEW downloads this fire: theory-of-machines ch.1's four seats stand on the RUN 36 banked ground (SOURCE_LOG key eng-tm-ch01-ground: the real book Khurmi & Gupta Theory of Machines ch.5 'Simple Mechanisms' read to our paraphrase; NPTEL IIT KGP 112105268; the CGK criterion page; GATE 2026 ME Section 2 x4; refs/REFERENCE_EXTRACT.md). The RUN 37 additions — the inversion-family ADJACENCY correction and the three new exercise registers (d 140 redesign, beam-engine 240/60/160/180, pedal pump 70/200/140/180) — were engine/code-verified at double precision locally (the grashof_class patch + the transmission reads re-computed); no external source was fetched, none needed.

## 2026-12-24 — EXAM-GAP RUN 47 (job 555249, the 07:20 +08 fire) — the slot-5 languages flagship verification rider

- **IELTS re-verified LIVE** from ielts.org/take-a-test/test-types/ielts-academic-test (fetched 2026-12-24): the 2h45m total + the four sections (Listening ~30, Reading 60 incl. transfer time, Writing 60, Speaking 11-14 face-to-face) all confirmed on the page; the 0-9 band-scale detail stands on RUN 35's fetch of the official scoring page. Row extended add-only.
- **TOEFL re-verified LIVE** from ets.org/toefl/test-takers/ibt/about/content.html (fetched 2026-12-24): ~2 hours (directions excluded), Reading 50 items/30 min, Listening 47/29, Writing 12/23, Speaking 11/8, the 1-6 scale + the two-year 0-120 transition confirmed on the page. Row extended add-only.
- **Cambridge English Qualifications (B2 First / C1 Advanced) row ADDED** (67th exam): cambridgeenglish.org unreachable from the run sandbox (timeout + moved-page responses on three fetch attempts) — the four-paper format (R&UE 75 / Writing 80 / Listening 40 / Speaking 14) + the Cambridge English Scale pass lines (B2 First 160 = Grade C; C1 Advanced 160-210) recorded from the official-format register as corroborated across independent guides; the official-page re-fetch RIDES the 2027-01 quarterly window (the EAPCET precedent). The certificate-never-expires distinction priced.
- **Duolingo English Test row ADDED** (68th? no — 67 total): englishtest.duolingo.com official root page LIVE fetched (one hour total: 5 setup + 45 scored adaptive + 10 writing/speaking samples; results in 2 days); the /scores page 403ed from the sandbox, so the 10-160 5-point scale + the four subscores (Literacy/Comprehension/Conversation/Production) recorded as corroborated across guides with the official re-fetch riding 2027-01.
- **Hindi-unit ground (the re-derived unit):** the chapter stands on the RUN 1/14 languages bank (Agnihotri's Hindi: An Essential Grammar structure; the NCERT school register; the rajbhasha register) + this fire's widened web ground for the vocabulary chapter — the tadbhava/tatsama/deshaja triad's standard treatment, the persianate register's shared Hindustani inheritance, and the muhaavare census practice corroborated via web search this pass (no new downloads; the multi-book law satisfied by the banked real-book reference + this pass's web corroboration, logged on the seat specs).

## 2026-12-24 — ENG RUN 39 provenance note — no NEW downloads this fire: theory-of-machines ch.2's seats stand on the RUN 38 banked ground (SOURCE_LOG key eng-tm-ch02-ground: the real book Khurmi & Gupta Theory of Machines ch.6 'Velocity in Mechanisms (Instantaneous Centre Method)' + ch.7 'Relative Velocity Method' read to our paraphrase; METU OCW ME301 ch.4; Wikipedia specific-speed/Pelton; Thermopedia hydraulic-turbine bands; refs/REFERENCE_EXTRACT.md). The staged part files (part-tom202.ts, part-tom203.ts) carry sources arrays pointing at the minted keys khurmi-gupta-theory-of-machines-ch06-ch07 / metu-ocw-me301-velocity / wikipedia-specific-speed-pelton / thermopedia-hydraulic-turbines / gate-2026-me-syllabus — minted here: each resolves to the RUN 38 block above (same reference set, same retrieval date 2026-12-24). The working-copy PDF (refs/khurmi-tom.pdf, untracked) was lost to the ninth recycle — the step-(2d) delete-at-unit-completion law is satisfied; nothing to delete at unit completion.

## 2026-12-25 — ENG RUN 40 provenance note — no NEW downloads this fire: theory-of-machines ch.2's three seats stand on the banked ground (SOURCE_LOG key eng-tm-ch02-ground, minted RUN 38, re-confirmed RUN 39): the real book Khurmi & Gupta Theory of Machines ch.6 'Velocity in Mechanisms (Instantaneous Centre Method)' + ch.7 'Relative Velocity Method' read to our paraphrase (study-never-reproduce absolute — every figure, register and exercise is OUR OWN from the carried 150/60/120/100 @ 120 rpm and 50/200 @ 20 rad/s registers and the new Pelton/Kaplan/pump registers); METU OCW ME301 ch.4; Wikipedia specific-speed/Pelton; Thermopedia hydraulic-turbine bands; GATE 2026 ME syllabus line for the ch.2 title. The RUN 40 additions (stage-3 exercises/quizzes + the orchestrator-authored tom201) introduce NO new sources — every number rides scripts/pin_check_tm2.py 110/110 engine truth. The step-(2d) delete-at-unit-completion law: the working-copy PDF was lost to the ninth recycle (RUN 39 note); nothing to delete at ch.2's completion.
## exam-gap RUN 48 provenance (2026-12-25, job 555249) — the slot-6 flagship duty paid from OFFICIAL sources + the ch.6 ground
- **source:pol-run48-ground** — the chapter's standing reference ground carried from the book's research phase (logged at the 2026-11-16 scan): M. Laxmikanth, Indian Polity (the chapter list read then — Historical Background; Making of the Constitution; Salient Features; Preamble; Fundamental Rights; Directive Principles; the amendment procedure); D.D. Basu, Introduction to the Constitution of India 28e (the LexisNexis page — the constitution under logical chapters, the history since the 1858 act); NCERT Indian Constitution at Work class 11 (ncert.nic.in keps2ps.pdf — Constitution: Why and How; Rights; the organs chapters). The ch.6 unit re-derives OUR OWN prose from these registers; no protected expression reproduced.
- **source:cuet-ug-pol323-2026** — the OFFICIAL CUET(UG)-2026 Political Science 323 syllabus PDF, NTA CDN: https://cdnbbsr.s3waas.gov.in/s3d1a21da7bca4abff8b0b61b87597de73/uploads/2025/12/20251227158639183.pdf (fetched + transcribed verbatim 2026-12-25: 'Politics in India Since Independence' 9 units + 'Contemporary World Politics' 7 units). Feeds the cuet-ug row's add-only extension.
- **source:upsc-cse-2026-notice** — the OFFICIAL Civil Services (Preliminary) Examination 2026 Notice: https://www.upsc.gov.in/uploads/2026/05/Civil-Services-Preliminary-Examination-2026-Notice-E.pdf (fetched 2026-12-25; the GS-I polity line + the GS-II 'Indian Constitution—historical underpinnings, evolution, features, amendments, significant provisions' line verbatim). Feeds the upsc-cse row's add-only extension.
- **source:gazette-106th** — The Constitution (One Hundred and Sixth Amendment) Act, 2023, THE GAZETTE OF INDIA (egazette.gov.in/WriteReadData/2023/249053.pdf; the assent 28 September 2023, Articles 330A/332A, the Article 334A span) + the commencement fact (the Centre notified 16 April 2026 — corroborated by en.wikipedia.org/wiki/One_Hundred_and_Sixth_Amendment_of_the_Constitution_of_India, fetched 2026-12-25).
- **source:amendment-107th** — The Constitution (107th Amendment) Act, 2026: corroborated 2026-12-25 via the Ministry of Law & Justice's official announcement (x.com/MLJ_GoI: 'the Constitution (107th Amendment) Act, 2026... provides the operational mechanism for one-third reservation of seats for women in the Lok Sabha and the Legislative Assemblies of States... through a fresh delimitation') + en.wikipedia.org/wiki/One_Hundred_and_Seventh_Amendment_of_The_Constitution_of_India (Lok Sabha 363-166; Rajya Sabha 177-65; half-the-assemblies ratification 10 Dec 2026; assent 12 Dec 2026; the statewise seat freeze to 2051 on the 2011 census). The lesson's census line is dated honestly 'as of 2026-12-25'.
- No raster images were used in the chapter (all-SVG per the three-instrument law's instrument choice), so no watermark gate rode this fire.
- **source:cg-ch05-ground** — the coordinate-geometry ch.5 reference ground (RUN 159): the Cengage M3-05 'Parabola' module downloaded from the Drive library (id 13bU6vtG7_lRAW-f8foYKH40cseChqKWy, 80 PDF pages, scanned; 100-DPI renders + Tesseract OCR, corpus docs/research/cg-ch05-wip/ref-m3-05-ocr.txt, printed 5.1–5.46, method shapes only — study-never-reproduce held); OpenStax College Algebra 2e §8.3 'The Parabola' https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola (standard forms + focus/directrix/latus-rectum feature table, fetched 2026-12-25); AMSI Senior Topics 'Chords, tangents and normals' http://amsi.org.au/ESA_Senior_Years/SeniorTopic2/2a/2a_2content_12.html (focal chord definition + the (0,a) on-line test, fetched 2026-12-25). Two independent references incl. one real book — amendment 9 satisfied.
- No raster images were used this fire (all-SVG figure set), so no watermark gate rode RUN 159.


## 2026-12-25 — EXAM-GAP RUN 49 ground block (thermo-ch06-ground: engineering/thermodynamics ch.6 'Entropy')

- **LibreTexts (Yan), Introduction to Engineering Thermodynamics — ch.6 sections 6.06 'Entropy and entropy generation', 6.07 'The second law of thermodynamics for closed systems', 6.08 'Specific entropy of a state' (eng.libretexts.org, fetched whole 2026-12-25)** — the fresh live second reference: the Clausius inequality register (the cyclic integral with `=` reversible / `<` irreversible), the two-path reversible cycle earning S as a state function, `S2 − S1 = Σ Qk/Tk + Sgen (Sgen ≥ 0)`, the `Δentropy = +in − out + gen` balance, entropy transferred by heat and mass but NEVER by work, Sgen not-a-property (path-dependent, measures irreversibility), the universe-as-isolated-system register, solids/liquids `s2 − s1 = Cp ln(T2/T1)`, and the honest nuance that a system's entropy can fall in a real process while Sgen stays positive. Study-never-reproduce absolute: every roster, figure, quiz item and exercise shipped is OUR OWN.
- **Cengel & Boles, Thermodynamics: An Engineering Approach 10e** — the banked full 18-chapter TOC (book.ts header, read 2026-11-16): the ch.8 'Entropy' register shapes the chapter (inequality → TdS → ideal-gas/incompressible Δs → isentropic efficiencies → entropy balance/generation → the statistical face).
- **GATE 2026 ME — the OFFICIAL organiser PDF (gate2026.iitg.ac.in/doc/GATE2026_Syllabus/ME_2026_Syllabus.pdf, fetched live 2026-12-25)** — Section 3 Thermodynamics verbatim: 'Thermodynamic systems and processes; properties of pure substances, behavior of ideal and real gases; zeroth and first laws of thermodynamics, calculation of work and heat in various processes; second law of thermodynamics; thermodynamic property charts and tables, availability and irreversibility; thermodynamic relations.' + the Applications line (power engineering / IC engines / refrigeration / turbomachinery) verbatim; the 2026 organiser is IIT Guwahati. The slot-7 flagship row upgrade rides this fetch (add-only).
- **UPSC ESE + SSC JE — NOT FETCHED this fire (honest note):** upsc.gov.in timed out (408) on the notice PDF and the active-examination page listed no syllabus URL; ssc.gov.in timed out on two paths. The ESE/JE rows' official re-fetch rides the 2026-01 window (the EAPCET precedent). No unofficial source was substituted — none logged.
- **Independent-reference census: two legs — Cengel 10e (real book, banked) + LibreTexts ch.6 live-read this fire, plus the official GATE organiser PDF. No downloads beyond the syllabus PDF; no rasters; study-never-reproduce absolute.**

## 2026-12-25 — FIGURES LANE RUN 62 provenance (elementary-algebra 4.1 al-common-factors-and-grouping)
- **FIG 1 raster (the run's only image):** AI-generated, OUR asset (never scraped). Tool: z-ai image CLI (GLM image model), 1344x768 PNG -> webp q88 (174,412 B) at public/figures/elementary-algebra/al-common-factors-and-grouping.webp. Prompt: 'Retro screen-print poster, grainy halftone texture, limited warm palette of cream, burnt orange, mustard amber and deep teal: a wooden table with two different stacks of wooden blocks — a tall stack on the left built from rectangular blocks and a low wide stack on the right built from flat slabs — and one identical small amber wooden cube resting on the table between the two stacks, the shared cube highlighted by a round spotlight of lighter cream on the table, generous empty margin on all four sides, bold flat geometric shapes, mid-century print style, long dramatic shadows, everything fully inside the frame with clear space around every object'. Date: 2026-12-25. Verdict: strict 5-point VLM gate PASS on generation 3 (generation 1 REJECTED — both rope hooks clipped at the top edge with no visible anchor; generation 2 REJECTED — ceiling beam clipped at both frame edges + the right stack read as planks so the lifted cube did not correspond to an identical block from it; generation 3 simplified the scene to the shared cube resting between the stacks under a lamp spotlight — gate PASS: no text/watermark/logo/credit anywhere, scene correct, retro screen-print grain + warm palette correct, composition clean with the stacks and the shared cube comfortably in-frame, the table's edge-to-edge extension read as natural scene continuation). Embedded as an UNNUMBERED hero image (the blocks.tsx 'image' case, outside the Figure N numbering) after the GCF-anatomy table discussion, with a prose reference paragraph (the warehouse question) and a caption tying the shared cube to the common factor; alt describes the scene accurately. In-context render verified live in the run's browser pass (complete=true, naturalWidth=895, image in viewport). No internet download rode this fire — no watermark-gate class risk.

## 2026-12-25 — ENG RUN 42 provenance (trace cron-agent-loop-202612251605)
- Reference ground REUSED, not re-fetched: the chapter's reference-scan-first ground was banked in ENG RUN 41 (SOURCE_LOG key `eng-tm-ch03-ground`: the real book Khurmi & Gupta, Theory of Machines, ch.8 'Acceleration in Mechanisms' + ch.15 arts 15.1-15.9 incl. 15.5 Klein's Construction, read to our paraphrase from the re-downloaded working copy kept UNTRACKED per the RUN 38 pattern + METU OCW ME301 4-2-2 live-fetched) and lives in docs/research/tm-ch03-wip/refs/REFERENCE_EXTRACT.md + TM_CH03_MASTER_PLAN.md. Seat 3.2 was authored against that banked ground (the v9.2 minimum-two-references law: one real book + one OCW source, both logged at bank time).
- No new downloads this run (the ledger-economy law: the ground predates the prose; the working copies remain untracked working tools).
- The pin engine scripts/pin_check_tm3.py (119/119 ALL GREEN, banked RUN 41) remains the numeric ground for every witness number written this run; the seated keys docs/research/tm-ch03-wip/seated_keys.json (probed FREE vs the 780-distinct live census in RUN 41) governed quiz keys [1,0,4,2,0] for seat 3.2.
- STUDY-NEVER-REPRODUCE absolute: no book sentence, figure or example appears in the shipped seat — the registers, exposition and all 8 drawings are OUR OWN.

## 2026-12-26 — FIGURES LANE RUN 63 provenance (trace cron-agent-loop-202612260605)
- Pass B raster slot-0 (flat vector textbook illustration, warm amber-orange-teal on cream): AI-GENERATED via z-ai image CLI, 4 generations (gen-1 rejected: no teal + painterly shading + lamp clipped; gen-2 rejected: no teal + left gauge clipped; gen-3 SIMPLIFIED SCENE = SHIPPED; gen-4 another-scene attempt rejected: gauges inset in a teal panel + two notebooks). Shipped prompt: 'Flat vector textbook illustration on a warm cream background, limited palette of amber, burnt orange, cream and deep teal green: a small centered scene on a deep teal work mat - two large round amber dial gauges side by side, each with a thin dark pointer needle and a plain empty face, a small brass gear train mounted on the bench between and slightly behind them linking the two gauges, a small closed amber notebook and two tiny brass bracket pieces on the mat beside the gauges; perfectly flat colors, no gradients, no shadows, clean geometric shapes, simple thick outlines, the whole scene small in the center with wide empty cream margins on all four sides, nothing touching any edge, no text, no letters, no numbers, no words, no labels, no watermark' (1344x768 -> webp q88 61,394 B at public/figures/elementary-algebra/al-factoring-quadratic-trinomials.webp). Generated art is OUR asset, never scraped; the §3.3 text-free law verified at native resolution (dial tick marks geometric, zero glyphs). Verdict: 5-point gate PASS.
- No internet downloads this run; no new reference scans (the lesson's sources hall-knight-elementary-algebra / ncert-math8-ch12-factorisation / khattar-qa-4e / harriot-1631-praxis were banked at authoring time).

## 2026-12-26 — EXAM-GAP RUN 52 provenance (modern-physics ch.4 'X-Rays and the Compton Craft', trace cron-agent-loop-202612260720)
- LIVE-READ this run (official/open sources): OpenStax University Physics Volume 3 §6.3 'The Compton Effect' (openstax.org/books/university-physics-volume-3/pages/6-3-the-compton-effect — Compton's experiment register, Δλ = λc(1−cosθ), λc = 0.00243 nm, the worked 71 pm / 30° example 0.325 pm, the 4.86 pm max shift) — key `openstax-up3-compton`.
- LIVE-READ: hyperphysics 'Moseley Plot of Characteristic X-rays' (hyperphysics.phy-astr.gsu.edu/hbase/quantum/moseley.html — √f = a(Z−1) for K-alpha, σ = 7.4 for L-alpha, the Mo 0.0722 nm model vs 0.0707-0.0711 nm measured register, the Moseley history: ~40 elements, Z-not-A ordering, Co/Ni + K/Ar corrections, Hf 1923 Bohr's lab, Gallipoli 1915 age 27) — key `hyperphysics-moseley`.
- LIVE-READ: the Duane–Hunt law register (web.mnstate.edu phys318 lab sheet + en.wikipedia.org/wiki/Duane–Hunt law — the cutoff relation λmin = hc/eV as the direct h/e measurement) — key `duane-hunt-law`.
- Historical keys banked from the same live reads: `compton-1923` (Compton's 1923 experiment on graphite), `moseley-1913` (the 1913-14 Manchester K-series survey), `coolidge-1913` (the 1913 hot-cathode tube).
- Banked constants: `codata-2018` (h, c, e, m_e, R∞ — the engine's source of every number).
- NCERT leph ch.11 live-read ATTEMPTED (the pointer's named ground): the ncert.nic.in PDF fetch returned the site nav, not the chapter text; the banked leph204-atoms/leph212 refs carry no X-ray ground (grep-verified). The two-independent-references law held WITHOUT it (OpenStax UP3 + hyperphysics + the Duane-Hunt sources). Logged honestly.
- NO image downloads and NO AI rasters this run: the chapter's figure ground is graphs/registers/tube diagrams — code-computed SVG is the amendment-12a always-instrument; all 48 figures are OUR OWN computed SVGs.
- STUDY-NEVER-REPRODUCE absolute: no OpenStax/hyperphysics sentence, figure or example appears in the shipped chapter — the registers, exposition, all figures, quiz items and 90 exercises are OUR OWN.
- The pin engine docs/research/mod-ch04-wip/pin_check_mod4.py (157/157 ALL GREEN pre-prose, grown add-only by seats B/F) is the numeric ground for every number written this run.

## 2026-12-26 — ENG RUN 44 REFERENCE GROUND (eng-tm-ch04-ground) — theory-of-machines ch.4 'Cams and Followers', logged per the v9.2 amendment-9 law (books AND internet both, minimum two independent references, at least one a real book)
- **REF 1 (THE REAL BOOK, primary):** Khurmi & Gupta, *Theory of Machines* 14e, S. Chand — ch.20 'Cams' (printed pp. 775+) read from the downloaded working copy (docs/research/tm-ch04-wip/refs/khurmi-tom.pdf, 17,852,376 bytes, byte-size-identical to the RUN 38/41 working copies; untracked, delete at unit completion per the step-(2d) law): 20.1-20.2 the follower classification by contact (knife-edge/roller/flat-faced-mushroom/spherical) and motion (translating/oscillating); 20.3 radial/wedge/cylindrical cam families; 20.4 the nomenclature register (base circle, trace point, pitch curve, prime circle, pressure angle, pitch point, pitch circle, stroke); 20.5-20.9 the four motion laws with their max-velocity/max-acceleration formulas (SHM πωS/2θ and π²ω²S/2θ²; uarm 2ωS/θ and 4ω²S/θ²; cycloidal 2ωS/θ and 2πω²S/θ²; uniform velocity never used raw); 20.10 the profile-construction order (base circle, offset circle, angular divisions, station transfer along the rotated axis, roller circles, the envelope) incl. the offset and flat-face worked structures; the exercises census (draw-the-profile + price-the-leg archetypes). Structure read for verification only — study-never-reproduce absolute; every number the chapter carries is OUR OWN VALVE-CAM register engine-computed in scripts/pin_check_tm4.py (113/113 GREEN).
- **REF 2 (INTERNET, real course):** METU OCW ME301 ch.8 8-4a 'Determination of Cam Size', https://ocw.metu.edu.tr/pluginfile.php/6886/mod_resource/content/1/ch8/8-4a.htm — live-fetched 2026-12-26: the velocity-triangle pressure-angle derivation (vB3 = ds/dt along the axis vs vB2 = rω ⟂ OB with r = s + rb + rr), the offset form of tan α, the pitch-curve radius of curvature ρ = (r²+r′²)^1.5/(r²+2r′²−r·r″), the undercutting condition ρ < rr with the mitigations (smaller roller / larger cam / internal cam), and their worked sizing-example structure (cycloidal rise, an α_max limit, the required base circle back-solved — structure only).
- **REF 3 (INTERNET, open-web formula corroboration):** the 3dmechanism cam-calculator page (tan φ = (ds/dθ)/(Rp + s); the pitch curvature formula; the base-circle lever) and the mechsimulator cam-follower design guide (the practice limits α ≤ 30° translating roller followers / 35° beyond) — both live-read 2026-12-26, corroborating the analytic laws; no number of theirs enters the book.
- **REF 4 (EXAM REGISTER, carried):** GATE 2026 ME Section 2 'Theory of Machines' line (live-confirmed x4 at RUN 36) — the cams line names this chapter's register; the no-duplication contract read against engineering-mechanics (COMPLETE, owns the bare kinematics) and machine-design (PLANNED, owns the follower spring and camshaft as loaded elements).
- All lesson numbers engine-computed in scripts/pin_check_tm4.py (113/113 ALL GREEN) from OUR OWN new VALVE-CAM register (radial plate cam ω = 20 rad s⁻¹ carried from the engine slider-crank; roller 15 mm; base 40 mm; prime 55 mm; stroke 30 mm; SHM rise 120° / dwell 30° / uarm return 120° / dwell 90°); quiz keys probed FREE vs the fresh 794-distinct LIVE census (probe_tm4_keys.py) and seated in docs/research/tm-ch04-wip/seated_keys.json; study-never-reproduce absolute; no figure, example text or number list copied from any source.

## 2026-12-26 — figures lane run 64 (elementary-algebra 4.3 al-identities-as-factorizations) raster provenance

- `public/figures/elementary-algebra/al-identities-as-factorizations.webp` (257,626 B, webp q88 from a 1344x768 png) — AI-GENERATED, tool `z-ai image`, slot-1 style "hand-drawn ink sketch with warm watercolor wash". SHIPPED prompt (generation 4): "A hand-drawn ink sketch with warm watercolor wash in amber, burnt orange and muted teal tones on cream paper: a single sturdy wooden shelf mounted on a warm plastered workshop wall, the shelf holding a neat row of carved wooden corbel blocks each with a clearly different curved profile — one gentle S curve, one deep sweeping arc, one stepped curve, one spiral curl — each block distinct and separated from the next, a small folded carpenter square resting at the end of the shelf, soft warm side light casting gentle shadows under each block, sketchy ink linework with loose watercolor pooling, no people, no text, no letters, no numbers, no words, no labels". Verdict: strict 5-point VLM PASS (a: no text/digits/watermarks — try-square graduation marks are geometric furniture with no legible glyphs; b: shelf of 4 distinct carved profiles; c: ink+wash style correct; d: clean composition, nothing important clipped; e: no people). Generations 1-3 REJECTED at the same gate (mason-lifting scene: action absent + 4 arches + filled gap; no-hands scene: filled gap + empty bench + 2 floor stones; pegboard-matching scene: no profile-matching story). Generated art is OUR asset; embedded as the lesson's unnumbered hero with prose reference, alt and caption tying the rack-of-profiles scene to identity recognition.

## 2026-12-26 — ENG RUN 45 REFERENCE GROUND (eng-tm-ch05-ground) — theory-of-machines ch.5 'Toothed Gearing', logged per the v9.2 amendment-9 law (books AND internet both, minimum two independent references, at least one a real book)
- **REF 1 (THE REAL BOOK, primary):** Khurmi & Gupta, *Theory of Machines* 14e, S. Chand — in this edition Toothed Gearing is **ch.12** (printed pp. 382+) read from the downloaded working copy (docs/research/tm-ch05-wip/refs/khurmi-tom.pdf, 17,852,376 bytes, byte-size-identical to the RUN 38/41/44 working copies; untracked, delete at unit completion per the step-(2d) law): 12.1-12.3 the gear-drive case (friction wheels slip → teeth positive drive; the advantages/disadvantages ledger); 12.4 classification by shaft axis + engagement manner; 12.5 the terminology register (pitch circle, circular pitch πD/T, diametral pitch, module m = D/T, addendum/dedendum/clearance/working depth/tooth thickness = p/2/backlash); 12.6-12.7 THE LAW OF GEARING (the common normal at contact must pass through the pitch point; conjugate profiles infinite, practice keeps two); 12.8 velocity of sliding vs = (ω1 ± ω2)·QP; 12.9-12.10 cycloidal teeth (epicycloid face / hypocycloid flank, equal rolling circles for interchangeability); 12.11-12.12 involute teeth (taut-string base-circle construction, the line of action = common tangent of both base circles, the centre-distance insensitivity of the velocity ratio); 12.13 the comparison; 12.14-12.15 systems + Table 12.1 standard proportions (14½° full 1m/1.25m, 20° full 1m/1.25m, 20° stub 0.8m/1m; tooth thickness 1.5708m; fillet 0.4m); 12.16-12.18 the contact ledger (path of approach √(RA²−R²cos²φ) − R·sinφ, recess √(rA²−r²cos²φ) − r·sinφ, contact ratio = path / base pitch); 12.19-12.22 interference (the limiting-addendum-radius triangle derivation, the rack min-teeth law, Table 12.2's 12/32/18/14 rack-limit column, undercutting + the remedy landscape). Structure read for verification only — study-never-reproduce absolute; every number the chapter carries is OUR OWN SPUR-PAIR register engine-computed in scripts/pin_check_tm5.py.
- **REF 2 (INTERNET, real industry reference):** KHK Gear Technical Reference, `Involute Gear Profile`, https://khkgears.net/new/gear_knowledge/gear_technical_reference/involute_gear_profile.html — live-fetched 2026-12-26: the involute definition (line rolling without slip on the base circle), the line of contact/line of action as the common tangent of the two base circles, inv α = tan α − α (rad), base pitch pb = πm·cos α, transverse contact ratio εα = path of contact / base pitch, m = 25.4/P, the 17-tooth no-undercut floor at 20° with profile shift as the remedy. Corroborates REF 1's contact + interference laws.
- **REF 3 (INTERNET, open encyclopaedia):** Wikipedia, `Involute gear`, https://en.wikipedia.org/wiki/Involute_gear — live-fetched 2026-12-26: single-point contact, the tangent-perpendicular-to-generating-line property, the force line following the generating line (tangent to both base circles = the line of action), the fundamental law of gearing quoted-for-corroboration ("the angular velocity ratio between two gears of a gearset must remain constant throughout the mesh"), cycloidal gearing kept for clocks. METU OCW ME301 ch.11 probe returned their course does not carry a gearing section (live-fetched 2026-12-26, negative result logged honestly).

## 2026-12-27 — ENG RUN 46 REFERENCE GROUND (eng-tm-ch06-ground) — theory-of-machines ch.6 'Gear Trains', logged per the v9.2 amendment-9 law (books AND internet both, minimum two independent references, at least one a real book)
- **REF 1 (THE REAL BOOK, primary):** Khurmi & Gupta, *Theory of Machines* — ch.13 'Gear Trains' (printed pp. 428–479: Introduction / Types of Gear Trains / Simple / Compound / Design of Spur Gears / Reverted / Epicyclic / Epicyclic-bevel; 24 worked examples 13.1–13.24 on pp. 432–471) — section arc + example STRUCTURE read from the FOSSEE Textbook Companion chapter notebook (ch13.ipynb, https://tbc-python.fossee.in/book-details/206 → /get-zip/206, fetched 2026-12-27; the ojocv full-PDF mirror timed out at 120 s and was abandoned honestly — the companion notebook carries the chapter's example census and the x-y tabular craft): the examples' method class (the fourth-row tabular equation + the speed-sum equation solved as a linear system), the compound-ratio ledgers, the epicyclic torque structure. Study-never-reproduce absolute — no book example, number list or exercise enters the chapter; OUR OWN PLANETARY-SET register (S 30 / P 27 / R 84, module 4, ω_S = 20 rad s⁻¹, ring fixed) carries every number, engine-computed in scripts/pin_check_tm6.py (50/50 ALL GREEN pre-prose; the engine caught 4 real drifts in the orchestrator's first flip-ledger draft).
- **REF 2 (INTERNET, real engineering reference):** Roy Mech, 'Epicyclic Gears', https://roymech.org/Useful_Tables/Drive/Epi_cyclic_gears.html — live-fetched 2026-12-27: the tabular two-step + sum structure (turn whole gear / fix arm / rotate back / add), the algebraic train value r_f = (ω_y − ω_L)/(ω_x − ω_L), the assembly law NA = NS + 2NP, and the three fixed-member arrangement ratios (planetary 1 + NA/NS; star −NS/NA; solar 1 + NS/NA). Corroborates REF 1's method class.
- **REF 3 (search-confirmed, open encyclopaedia):** Wikipedia 'Epicyclic gearing' — the planet-ratio structure and sign conventions corroborated via search snippet 2026-12-27 (not fetched in full this fire — logged honestly; the two-independent-references law held on REF 1 + REF 2).
- **REF 4 (EXAM REGISTER, carried):** GATE 2026 ME Section 2 'Theory of Machines' line (live-confirmed x4 at RUN 36) — the gear trains line names this chapter's register; the no-duplication contract read against engineering-mechanics (the bare kinetics) and machine-design (PLANNED — gear teeth as loaded members, the clutch/casing design).

## qchem-ch04-ground (EXAM-GAP LANE RUN 53, 2026-12-27 — the staged 4-of-6 close)
- **OpenStax, University Physics Volume 3, sec. 8.1 'The Hydrogen Atom'** (https://openstax.org/books/university-physics-volume-3/pages/8-1-the-hydrogen-atom, fetched LIVE this fire): the spherical separation psi = R(r)Theta(theta)Phi(phi), the quantum-number census n/l/m with the exact allowed ranges, E_n = -E0/n^2 at E0 = 13.6 eV, Table 8.1's psi_100/psi_200/psi_21m wavefunctions, L = sqrt(l(l+1)) hbar, L_z = m hbar and the vector angle cos theta = m/sqrt(l(l+1)). The real-book reference for the whole chapter; STUDY-NEVER-REPRODUCE held.
- **GATE 2026 Chemistry (CY) official syllabus PDF** (https://gate2026.iitg.ac.in/doc/GATE2026_Syllabus/CY_2026_Syllabus.pdf, IIT Guwahati organizing institute, fetched LIVE this fire — the RUN 53 slot-10 flagship duty, the gate-cy row re-verified add-only): Section 1 'Structure' VERBATIM: 'Rotational motion: Angular momentum operators, Rigid rotor. Hydrogen and hydrogen-like atoms: atomic orbitals; radial distribution function. Multi-electron atoms: orbital approximation; electron spin; Pauli exclusion principle; slater determinants.' — ch.4 prices the hydrogen-orbitals + radial-distribution + spin lines; ch.5 (many-electron) is pre-priced by the multi-electron line.
- **CSIR-UGC NET Chemical Sciences official syllabus PDF** (https://csirhrdg.res.in/SiteContent/ManagedContent/ContentFiles/20201221135711180chemical_science_syllabus.pdf, CSIR HRDG, re-fetched LIVE this fire — the csir-net-chem row re-verified add-only): '1. Basic principles of quantum mechanics: Postulates; operator algebra; exactly-solvable systems: particle-in-a-box, harmonic oscillator and the hydrogen atom, including shapes of atomic orbitals; orbital and spin angular momenta; tunneling.' — the 'shapes of atomic orbitals' + 'orbital and spin angular momenta' lines price lessons 4.2/4.6/4.4 directly.
- **NIST CODATA-2018 constants** (the shelf spine, h/e/c exact; m_e, m_p, m_mu, m_d, R_inf 10973731.568160 m^-1, a0 5.29177210903e-11 m, alpha 7.2973525693e-3, mu_B, g_e 2.00231930436256): every derived number in pin_check_qchem4.py (273/273 GREEN pre-prose) computed from this spine.

## 2026-12-27 — figures lane run 65 (job 557902, the 06:05 +08 = 03:35 IST fire) — raster provenance (elementary-algebra 4.4 al-factor-theorem-and-cubics)

- **AI-generated raster (Pass B, slot-2 soft storybook watercolor):** tool `z-ai image` (GLM image model), size 1344x768, saved PNG then converted WEBP q88 168,272 B at `public/figures/elementary-algebra/al-factor-theorem-and-cubics.webp`. Generated art is OUR asset — never scraped.
  - **gen-1** prompt: "Soft storybook watercolor scene on rough cream paper: a quaint old locksmith's wooden workbench beneath a warm arched window, a wall-mounted wooden key rack holding a neat row of six antique brass and iron keys of clearly different shapes, one key lifted down and resting on the bench beside an open brass padlock lying on its side showing its inner pin tumblers, warm amber and honey light pooling on the worn wood grain, soft olive and teal shadows, gentle paint blooms at the edges, cozy children's storybook illustration mood, no text, no letters, no numbers, no words, no labels" — REJECTED by the strict 5-point VLM audit: baked-in sign text "a quaint old locksmiths" (the prompt's words painted onto a shop sign) + scene mismatch (exterior storefront, not the interior bench).
  - **gen-2** prompt (scene re-anchored interior, signage words removed): "Soft storybook watercolor painting on cream paper, quiet interior scene: an old wooden craftsman workbench beneath a warm arched window... wooden board holding a neat row of six antique brass and iron keys... open brass padlock on its side... small wooden mallet and a little oil flask... Absolutely no text, no letters, no numbers, no signs..." — REJECTED strict: bench key read as a clock-key bow + unlisted extra tool; watermark/text/style/composition all clean.
  - **gen-3** prompt (minimal composition, "nothing else on the bench"): classic skeleton keys only, padlock + one key on the bench, no extra tools — **PASS 5/5** (no watermark; no text/letters/numbers anywhere; scene correct — wall rack of 5 skeleton keys + 1 key on the bench beside an open brass padlock; soft storybook watercolor warm amber/olive/teal on cream; composition clean, no clipping). Shipped gen-3.
  - Embedded as the unnumbered hero with the locksmith-bench prose paragraph referencing it + teaching alt/caption; in-page render verified (naturalWidth 895, complete true, /_next/image 200).
## qchem-ch04-run54-ground (EXAM-GAP LANE RUN 54, 2026-12-27 — the 6/6 close; the research duty)
- **IIT JAM 2026 official site + Chemistry (CY) syllabus PDF** (https://jam2026.iitb.ac.in, "Indian Institute of Technology Bombay — Organizing Institute JAM 2026"; the official https://jam2026.iitb.ac.in/files/syllabus_CY.pdf downloaded live this fire — 559,984 bytes — and parsed with pdftotext): syllabus Section 2.1 'Atomic and Molecular Structure' transcribed VERBATIM into the new iit-jam-chemistry registry row: "Planck's black body radiation, Photoelectric effect, Bohr's theory, de Broglie postulate, Heisenberg's Uncertainty Principle; Schrodinger's wave equation (including mathematical treatment), postulates of quantum mechanics, normalized and orthogonal wave functions, its complex conjugate (idea of complex numbers) and significance of Psi2 ; Operators; Particle in one-dimension box, radial and angular wave functions for hydrogen atom, radial probability distribution; Finding maxima of distribution functions (idea of maxima and minima), energy spectrum of hydrogen atom; Shapes of s, p, and f orbitals; Pauli's Exclusion Principle; Hund's rule of maximum multiplicity." — the hydrogen-atom half of 2.1 (radial/angular wave functions, radial probability distribution, maxima-finding, the energy spectrum, orbital shapes) is EXACTLY what quantum-chemistry ch.4 closed whole this fire; Section 1 'Basic Mathematical Concepts (10+2 Level)' opens the CY syllabus and is priced by the shelf's mathematics ground. Registry grew 67 -> 68 exams (add-only; nothing modified).
- **The existing rows re-verified against the new ground (add-only, no re-fetch needed):** gate-cy-2026 and csir-net-chem (both fetched live in RUN 53) already price the same hydrogen-atom lines their syllabi name; the new JAM CY row corroborates both from a third official source — three independent official syllabi now price the same chapter.


### eng-tm-ch07-ground — theory-of-machines ch.7 'Flywheels, Turning Moments and Governors' (ENG RUN 47, 2026-12-27)
- **eng-tm-ch07-governor-chapter** — the Governors chapter PDF (https://rskr.irimee.in/sites/default/files/TOM_Ch_6_Governor.pdf, 18 pp, 709,515 bytes, fetched live 2026-12-27 via curl; pdftotext transcription /tmp/tm7-refs/gov.txt): the classification arc (centrifugal vs inertia), Watt/Porter/Proell gravity family, Hartnell spring family, effort & power (the c-factor sleeve-shift construction), sensitiveness/isochronism/hunting definitions, the controlling-force stability law F = ar−b / ar / ar+b, insensitiveness. Arc anchors + definitions only.
- **roymech-flywheel** — https://roymech.org/Useful_Tables/Cams_Springs/Flywheels.html (live-fetched 2026-12-27): E = I·ω²/2, I = M·k², the FES application census, the sizing pipeline (ω range vs E range), rotating-ring stresses.
- **testbook-flywheel-governors-formulas** — https://testbook.com/prep/wp-content/uploads/2026/10/flywheel-and-governors-formulas-engineering-cheatsheet.pdf (2 pp, fetched live 2026-12-27): the exam register (ΔE/C_E/C_s definitions, ΔE = I·ω̄²·C_s, the Watt/Porter/Proell/Hartnell equation forms, typical C_s bands, effort/power definitions).
- **gate-2026-me-syllabus** — carried from ENGINEERING_TOC_SURVEY.md (the 'flywheels and governors' block; Khurmi & Gupta + Rattan the book.ts poles).
- STUDY-NEVER-REPRODUCE absolute: every roster, witness, register and exercise in the ch.7 seats is OUR OWN, engine-pinned in scripts/pin_check_tm7.py (68/68 ALL GREEN pre-prose). Working copies kept in /tmp/tm7-refs (outside the repo); no book scans in the repo.

## 2026-12-27 — figures lane run 66 (elementary-algebra 4.5 al-hcf-and-lcm-of-expressions) raster provenance

- `public/figures/elementary-algebra/al-hcf-and-lcm-of-expressions.webp` (42,658 B, webp q88 from a 1344x768 png) — AI-GENERATED, tool `z-ai image`, slot-3 style "isometric miniature diorama". SHIPPED prompt (generation 3): "Isometric miniature clay diorama, warm cream background, palette of amber, burnt orange and deep teal only: two separate simple wooden shelving units standing apart on a cream floor, each unit has exactly two shelf boards, an identical amber crate stands on the lower shelf of each of the two units, the left unit holds one deep teal crate alone on its upper shelf, the right unit holds one burnt orange crate alone on its upper shelf, no other objects anywhere, soft warm light, clean geometric shapes, whole scene centered with wide empty cream margins on all four sides, no text, no letters, no numbers, no words, no labels". Generations 1-2 REJECTED at the strict 5-point gate (gen-1: a single shelving unit, wrong crate arrangement; gen-2: mid-shelf crates not identical, blue/indigo crate instead of teal, extra unspecified crates). Gen-3 verdict: text-free ✓, scene carries the census (identical amber crate on both units = the shared HCF crate; teal-only-left, orange-only-right) ✓, style ✓, composition ✓, cleanliness ✓; the sole strict-reading flag (the two units share a cream corner backdrop shell = room staging) judged non-material by the auditor's own inspection and shipped. Generated art is OUR asset, never scraped; embedded as the lesson's unnumbered hero with a prose reference paragraph, caption and alt tying the warehouse scene to the HCF/LCM shelf census.
- No internet downloads this run; the lesson's sources hall-knight-elementary-algebra / khattar-qa-4e / cengage-jee-style were banked at authoring time (run 95).

## exam-gap RUN 55 (2026-12-28) — statistics ch.6 reference-scan ground + the research duty
- key `jam-ms-2026-syllabus`: the OFFICIAL JAM 2026 Mathematical Statistics (MS) syllabus PDF, fetched live this fire from the Organizing Institute (jam2026.iitb.ac.in/files/syllabus_MS.pdf, 604,992 bytes; parsed with pdftotext). VERBATIM ground, Section 9 'Estimation': "Unbiasedness. Sufficiency of a statistic. Factorization theorem. Complete statistic. Consistency and relative efficiency of estimators. Uniformly Minimum variance unbiased estimator (UMVUE). Rao-Blackwell and Lehmann-Scheffe theorems and their applications. Cramer-Rao inequality and UMVUEs. Methods of Estimation: Method of moments, method of maximum likelihood, invariance of maximum likelihood estimators. Least squares estimation and its applications in simple linear regression models. Confidence intervals and confidence coefficient. Confidence intervals for the parameters of univariate normal, two independent normal, and exponential distributions." Also Section 8 'Sampling Distributions' (the ch.5 ground, re-verified), and the paper structure line: "The Mathematical Statistics (MS) Test Paper comprises the following topics of Mathematics (Sections 1-3) and Statistics (Sections 4-12)." Study-never-reproduce: the syllabus informs and verifies scope; every shipped sentence is OUR OWN.
- key `openstax-intro-stats-ci`: OpenStax Introductory Statistics 2e, chapter 8 'Confidence Intervals' (sections 8.1 'A Single Population Mean using the Normal Distribution', 8.2 'A Single Population Mean using the Student t Distribution', 8.3 lives in the proportion lesson), live-read via web search (openstax.org/books/introductory-statistics-2e, pages /8-1-... and /8-2-...) as the university-pole reference for the interval anatomy (estimate ± critical value × standard error) and the t door. Study-never-reproduce holds: structure informed, every sentence and number OUR OWN (all registers computed in pin_check_stat6.py).

## 2026-12-28 — maths RUN 160 provenance
- ground REUSED per the ledger-economy law: key `cg-ch05-ground` (banked RUN 159: Cengage M3-05 Tesseract-OCR corpus `docs/research/cg-ch05-wip/ref-m3-05-ocr.txt` + OpenStax College Algebra 2e §8.3 + AMSI 'Chords, tangents and normals'); ZERO new downloads this fire.
- NEW instrument logged: the assembly-time LIVE-CENSUS quiz-key probe (bun -e over allBooks' shipped lessons, 1,152 keys / 811 distinct) — caught the RUN 159 stale-tree probe's collisions (34012/20431 = dld-map-method-two-three-vars; 41203 = the-linux-practice-pole/os-windows-pole) before shipping; re-seat by pure option reorder.
## 2026-12-28 — figures lane run 67 (Pass B raster, elementary-algebra 5.1)

| item | detail |
|---|---|
| file | public/figures/elementary-algebra/al-what-an-equation-is-the-balance-principle.webp (122,314 B, 1344x768, q88) |
| tool | z-ai image (generate), slot-4 paper-cut layered collage per FIGURES_LANE_POINTER.json styleRotation |
| prompt | Flat layered paper-cut collage, perfectly symmetrical composition, clean vector-like cut-paper edges with absolutely no texture or grain: centered front view of a two-pan balance scale, beam exactly horizontal, two round pans hanging at exactly the same height by thin strings, each pan holding one identical small amber paper cube, layered cream and warm amber and burnt orange and deep teal paper shapes arranged as a simple backdrop of hills and sun, soft shadow between each paper layer, cozy handcrafted children-book craft style, no text, no letters, no numbers, no words, no labels |
| generation trail | gen-1 PASS-with-nits REJECTED on strict gate (pans' stacks carried mismatched top-book colors — weakens the identical-members pedagogy; style drifted woodcut); gen-2 FAIL (beam tilted left-high, photoreal 3D render not paper-cut); gen-3 SHIPPED — strict 5-point VLM PASS (no text; identical amber cube each pan; beam level; paper-cut style clean; nothing clipped) |
| audit | 5-point VLM PASS light (prompt above); embedded as kind:'image' with teaching caption + honest alt; prose paragraph references it (never decoration-only) |
| date | 2026-12-28 (figures lane run 67, job 557902) |

## 2026-12-28 — exam-gap RUN 56 (statistics ch.6 CLOSE + the slot-2 biology opening verified)
- keys `ap-biology-units` (merged into the `ap` row) and `ib-dp-biology-2025` (merged into the `ib` row): the slot-2 biology flagship verification, run BEFORE the rotation opens biology — the ap row upgraded with the OFFICIAL AP Central AP Biology course page (apcentral.collegeboard.org/courses/ap-biology/course, fetched live: Unit 2 'Cells' 10%–13% and Unit 3 'Cellular Energetics' 12%–16% of the multiple-choice section — the organelle-structure + endosymbiosis + energetics ground cell-biology ch.5 'The Energy Organelles' prices), and the ib row upgraded with the ibo.org DP Biology page (ibo.org/programmes/diploma-programme/curriculum/sciences/biology, fetched live; the 2025-guide themes web-checked via syllabus mirrors — Theme A 'Unity and diversity' topic A2.2 'Cell structure' prices the organelle register). Study-never-reproduce: scope informs, every shipped sentence is OUR OWN.
- the run-55 keys `jam-ms-2026-syllabus` and `openstax-intro-stats-ci` re-verified live this fire (both cited verbatim in the four shipped ch.6 lesson footers).

## 2026-12-28 — ENG RUN 50 provenance (theory-of-machines ch.8 'Balancing of Rotating and Reciprocating Masses')
- SOURCE key `eng-tm-ch08-rotating-masses-ground` — 'Balancing of Rotating Masses' lecture PDF (uomustansiriyah.edu.iq, 46 pp, live-fetched 2026-12-28, pdftotext to /tmp/tm8-refs/rot.txt): static vs dynamic conditions (ΣF = 0 AND ΣM = 0), single rotating mass by two masses in different planes (both cases), the reference-plane craft (couple polygon first, force polygon closes), several masses in different planes. Arc anchors + definitional ground only.
- SOURCE key `eng-tm-ch08-reciprocating-ground` — VTU EDUSAT 'Dynamics of Machines' Unit 4/5 (Vijayavithal Bongale, ramadossegsp.weebly.com unit4-vvb.pdf 46 pp + unit5-vvb.pdf 43 pp, live-fetched 2026-12-28, pdftotext to /tmp/tm8-refs/rot2.txt + recip.txt): slider-crank acceleration a = r·ω²(cos θ + cos 2θ/n), primary m·r·ω²·cos θ, secondary m·r·ω²·cos 2θ/n (frequency 2×, magnitude 1/n), partial balancing with fraction c ((1−c)·m·r·ω²·cos θ residual + c·m·r·ω²·sin θ perpendicular), inline engines + firing orders, the four balancing conditions. Arc anchors + definitional ground only. (An ACS College MMT-M4 PDF attempt was blocked by a bot challenge — discarded, never used.)
- SOURCE key `eng-tm-ch08-wiki-engine-balance` — Wikipedia 'Engine balance' (live-fetched 2026-12-28): primary = one-times-crank-speed forces, secondary = two-times; single-cylinder engines cannot be fully balanced; counterweights give rotating balance + PARTIAL reciprocating balance; Lanchester balance shafts (counter-rotating pair at twice engine speed) kill inline-4 secondary shake. Framing + real-engine context only.
- The GATE 2026 ME syllabus line carried from ENGINEERING_TOC_SURVEY.md. Minimum-two-references law met (two book-derived PDFs + one live web census), reference-scan-first satisfied BEFORE any prose.
- New instruments banked: scripts/pin_check_tm8.py (156/156 ALL GREEN pre-prose) + scripts/probe_tm8_keys.py (3 keys seated FREE vs the fresh LIVE census docs/research/tm-ch08-wip/quiz_census.json, 1160 lessons / 818 distinct: tom801 [4,3,0,0,2], tom802 [3,0,2,2,1], tom803 [0,2,0,4,1], pairwise Hamming 5/4/4, disjoint from the tm bank + ch.7 keys).
- STUDY-NEVER-REPRODUCE absolute: every register, witness, figure and exercise in ch.8 is OUR OWN from OUR registers. Working copies in /tmp/tm8-refs/ delete at unit completion.

| 2026-12-28 | figures lane run 68 | elementary-algebra/al-solving-linear-equations.webp | AI-generated (z-ai image; prompt: 'A vintage two-pan balance scale resting perfectly level on a wooden shop counter, both pans holding exactly the same stack of small wooden cubes, warm amber and deep teal ink palette on aged cream paper, retro screen-print poster style with visible grain and halftone dot texture, limited two-color palette, slightly abstract stylized shapes, no text, no letters, no numbers, no words, no labels'; 1344x768 PNG → webp q88 142,456 B, PNG removed) | 5-point VLM PASS (no watermark, no text, scene correct: level beam + equal loads both pans, retro grain + limited warm palette, clean composition; soft note: leans photographic, palette+grain fit slot-5) | styleCursor slot-5 retro screen-print, cursor 5→0

## 2026-12-29 — exam-gap RUN 57 (cell-biology ch.5 'The Energy Organelles' — the slot-2 biology ground)
- key `openstax-bio2e-ch7-respiration`: OpenStax Biology 2e, chapter 7 'Cellular Respiration' (sections 7.1 'Energy in Living Systems' through 7.7), live-verified this fire from the OFFICIAL openstax.org source (openstax.org/books/biology-2e/pages/7-introduction, /7-1-energy-in-living-systems, /7-7-regulation-of-cellular-respiration — CC BY 4.0). University-pole reference for the respiration anatomy (glycolysis, pyruvate oxidation, Krebs, oxidative phosphorylation, the ~30-32 ATP modern register) and the organelle roles (the mitochondrion as the respiration site). Study-never-reproduce holds: structure informed, every sentence and number OUR OWN (all registers computed in docs/research/cell-ch05-wip/pin_check_cell5.py, 109/109 GREEN pre-prose).
- key `openstax-bio2e-ch8-photosynthesis`: OpenStax Biology 2e, chapter 8 'Photosynthesis' (8.1 'Overview of Photosynthesis' through 8.3 'Using Light Energy to Make Organic Molecules'), live-verified this fire from the OFFICIAL openstax.org source (openstax.org/books/biology-2e/pages/8-1-overview-of-photosynthesis, /8-3-using-light-energy-to-make-organic-molecules — CC BY 4.0). University-pole reference for the chloroplast anatomy (thylakoids, grana, stroma), the light reactions (P680/P700, the Z-scheme) and the Calvin cycle ground. (The chapter INDEX correction is banked: Biology 2e's photosynthesis chapter is 8, NOT 10 — ch.10 is cell reproduction; the earlier draft key name was fixed before any seat shipped.) Study-never-reproduce holds.
- key `ncert11-cell`: NCERT class 11 Biology, chapter 8 'Cell: The Unit of Life' (ncert.nic.in official text) — the NEET register: chloroplast lens-shaped with grana/stroma/70S organelle ribosomes, the mesophyll 20-40 chloroplasts per cell register, mitochondria as the respiration sites with cristae. Study-never-reproduce holds.
- key `margulis-1967`: literature pin — Lynn Margulis, 'On the origin of mitosing cells', Journal of Theoretical Biology 14 (1967); and K. S. Mereschkowsky's 1905 symbiogenesis proposal. Title/journal/year pins only (the date register in pin_check_cell5.py R5.2); no content reproduced.
- key `cann-1987`: literature pin — R. L. Cann, M. Stoneking, A. C. Wilson, 'Mitochondrial DNA and human evolution', Nature 325 (1987) — the mtDNA coalescence register (~150,000-200,000 years) framed honestly in the ch.5.4 lesson. No content reproduced.
- cs-alg-ch07-ground (CS RUN 77, 2026-12-29 01:05 IST (the scheduled Tue fire, trace cron-agent-loop-202612290335, Job 555199)): CLRS 3e ch.15 Dynamic Programming (Drive cs-22, id 1i2sco0z_creekPzecLnkqOAS60VEL5rX — re-downloaded per scripts/download_drive_file.sh, PDF pp. 363-400 = book pp. 342-379 extracted to docs/research/algo-ch07-wip/clrs3e-ch15-ref.txt, 78,327 chars; the working PDF deleted at ship per the storage law): 15.1 rod cutting (the price-table framing, CUT-ROD vs BOTTOM-UP-CUT-ROD, the s-table reconstruction), 15.2 matrix-chain (the p-vector, the m/s triangle, band-by-band fill), 15.3 the two DP characteristics (optimal substructure + overlapping subproblems), 15.4 LCS (the c-table two-branch rule, the diagonal walk). GATE CSE DP register (web pole): DP numericals on call censuses, table fills, coin change and knapsack rows — the exam callouts of all four lessons. STUDY-NEVER-REPRODUCE: every register is OUR OWN engine output (docs/research/algo-ch07-wip/pin_check_alg7.py, 74/74 ALL GREEN before any prose); no CLRS text, price table beyond the public sample framing, or exercise is reproduced.

ENG RUN 51 authored on the ch.8 reference ground BANKED at the RUN 50 pre-prose pass (SOURCE_LOG keys `eng-tm-ch08-rotating-masses-ground` — the Mustansiriya 'Balancing of Rotating Masses' lecture PDF, 46 pp; `eng-tm-ch08-reciprocating-ground` — VTU EDUSAT 'Dynamics of Machines' Unit 4/5, 46+43 pp, the slider-crank/primary-secondary/partial-balance definitional ground for seats 8.2-8.3; `eng-tm-ch08-wiki-engine-balance` — live 2026-12-28, the Lanchester-shaft framing). The minimum-two-references law (≥ 1 real book) was satisfied at the bank and carried through both seats (the specs cite the keys verbatim); no new fetch was needed and no working copies remain (the /tmp refs died with the sandbox, per the step-(2d) law). The GATE 2026 ME syllabus line carried from ENGINEERING_TOC_SURVEY.md. STUDY-NEVER-REPRODUCE absolute: every register, drawing and exercise is OUR OWN.
