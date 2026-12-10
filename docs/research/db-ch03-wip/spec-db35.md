# SPEC seat 35 — 'Views, Constraints and Authorization' (part files part-db35-a/b/c.ts, blocks35a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id db-views-constraints-authorization, number 3.5. Sources: cs-db-sks7e-ch3 + cs-db-sks7e-ch4-5 + cs-db-gate-s9.

**Arc (sections):**
1. Opening — the table is not the whole story: three promises layered over it — the VIEW (a stored query worn as a table), the CONSTRAINT (a promise the engine keeps), and the AUTHORIZATION (a promise about who may touch what). Ground: banked SKS 4.2 (views) + 4.4 (integrity constraints) + 4.7 (authorization).
2. THE VIEW: `create view pune_members as select mid, name from member where city = 'Pune'` → 2 rows (Ana, Cara); the virtual-relation honesty (stored once as the QUERY, the rows materialize on demand — ch.1's external level repriced); the view-update honesty (insert into pune_members — SQL restricts: the row would need a city the view cannot see); views for security (the salary-free view named as the classic use).
3. THE CONSTRAINT CENSUS (5 families): not null; primary key; foreign key — `loan.mid references member(mid)` priced on ch.2's m9 refusal now in SQL; `on delete cascade` (deleting m4 would take loan (m4, Sahib) AND fee (m4, Sahib, 0) with it — 3 rows die together) vs `on delete set null` (the loan row survives with a null mid); unique — every (name, city) pair distinct across member; check — `amount >= 0` holds on all 5 fee rows; the constraint names (constraint syntax) named.
4. AUTHORIZATION: the privilege census — select, insert, update, delete (+ references, all privileges); `grant select on member to clerk` and the revoke mirror; the authorization-on-views honesty; roles (grant to a role, the role to users — the administration census); the GATE lens: grant/revoke identification is a standing set.
5. Close — the three promises as one picture: the view narrows what you SEE, the constraint narrows what you may WRITE, the privilege narrows what you may TOUCH; the Cybersecurity shelf's access-control arc cross-referenced (never duplicated); the transactions echo named (ch.8's doorstep). GATE lens: the constraint-violation identification (which statement fails and why) is the standing trap.

**Pinned witnesses (pins-db3.txt PIN E):** the pune view → (m1, Ana), (m3, Cara); the 5-family constraint census; the m9 referential refusal in SQL; the cascade arithmetic (deleting m4 → 3 rows die); set null the alternative; unique (name, city) all distinct; check amount >= 0 on 5 rows; the 4-privilege census + grant/revoke; clerk not a member.

**Quiz key (V-DB35): [0, 3, 4, 2, 1]**

**Figure plan:** body: (1) THE VIEW PLATE — member behind, pune_members the 2-row window in front, the stored query written on the frame; (2) THE PROMISE TRIANGLE — view/constraint/privilege as the three narrowing rings around one table. SOLUTION figures: the cascade chain (m4's three rows linked, all falling together); the grant tree (select/insert/update/delete on member to clerk, the revoke edge).

**Illustrations:** Illustration 1 build and query the view; Illustration 2 price the cascade against set-null. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `db35ViewPlateSvg()`; part-b: `db35CascadeChainSvg()`; part-c: `db35GrantTreeSvg()`.

---
