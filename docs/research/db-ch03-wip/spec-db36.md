# SPEC seat 36 — 'Stored Procedures, Triggers and the SQL-Injection Risk' (part files part-db36-a/b/c.ts, blocks36a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id db-procedures-triggers-injection, number 3.6. Sources: cs-db-sks7e-ch3 + cs-db-sks7e-ch4-5 + cs-db-owasp + cs-db-gate-s9.

**Arc (sections):**
1. Opening — SQL beyond the single statement: logic stored IN the database (functions and procedures, banked 5.2), logic that FIRES on events (triggers, banked 5.3), and the risk born when data is allowed to masquerade as code (the injection — the OWASP ground).
2. FUNCTIONS AND PROCEDURES (banked 5.2): the `create procedure add_fine(in p_mid varchar(4), in p_film varchar(20), in p_amount numeric(6,2)) begin insert into fee values(p_mid, p_film, p_amount, curdate()); end` walk — `call add_fine('m3', 'Vastra', 70)` → the 6th fee row, sum 510 → 580; the declare/begin/end census; the function-vs-procedure distinction (returns a value vs performs work); why the app calls a procedure instead of shipping SQL (the DBA owns the logic).
3. TRIGGERS (banked 5.3): the event-condition-action census; OUR OWN loan-arrival trigger — `after insert on loan` → `begin atomic insert into fee values (new.mid, new.film, 0, curdate()); end` — inserting loan (m5, 'Gulaab', 'drama', '2026-03-15') fires the trigger ONCE → the zero-fee row (m5, Gulaab, 0); `begin atomic` the guarantee; before/after and insert/update/delete the trigger events census.
4. THE SQL-INJECTION RISK (the OWASP ground): the quote-break — a name input carrying `' OR '1'='1` turns `where name = '...' and password = '...'` into a tautology → ALL 5 member rows return, not 1; the string-building sin (data concatenated into code); THE DEFENSE CENSUS — parameterized queries / prepared statements (the structure and the data separated at the API — the OWASP line), stored procedures as the blast-radius reducer, least privilege, input validation; the Cybersecurity shelf's injection arc cross-referenced by name (never duplicated).
5. Close — the discipline picture: code lives in procedures, reactions live in triggers, data NEVER lives as code; the GATE lens (the injection recognition is a standing security-adjacent trap); ch.4's E-R doorstep named again (the schema-craft the procedures serve).

**Pinned witnesses (pins-db3.txt PIN F):** the procedure census (in/declare/begin/end); the add_fine walk (sum 510 → 580); the trigger census; the loan-arrival firing (m5, Gulaab, 0) exactly once; the tautology making the predicate true for every row; the parameterized defense (the data never parsed as code); the naive query returning ALL 5 rows not 1; the 3-item defense census.

**Quiz key (V-DB36): [4, 2, 3, 1, 0]**

**Figure plan:** body: (1) THE TRIGGER FLOW — the insert on loan lighting the AFTER INSERT lamp that writes the zero-fee row; (2) THE TAUTOLOGY PANEL — the quote-break input sliding into the predicate, `1 = 1` always true, all 5 rows pouring out. SOLUTION figures: the procedure call board (add_fine's parameters flowing into the 6th row); the parameterized wall (the same input stopped — data never parsed as code).

**Illustrations:** Illustration 1 author and call the procedure; Illustration 2 fire the trigger exactly once. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `db36TriggerFlowSvg()`; part-b: `db36TautologyPanelSvg()`; part-c: `db36ParameterizedWallSvg()`.

---
