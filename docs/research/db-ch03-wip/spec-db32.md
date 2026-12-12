# SPEC seat 32 — 'DDL and DML: CREATE, ALTER, DROP, INSERT, UPDATE, DELETE' (part files part-db32-a/b/c.ts, blocks32a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id db-ddl-dml-census, number 3.2. Sources: cs-db-sks7e-ch3 + cs-db-gate-s9.

**Arc (sections):**
1. Opening — ch.3.1 queried tables that were never declared; now the declaration: the DDL against ch.1's schema-vs-instance contract (the DDL writes the SCHEMA; the DML moves the INSTANCE).
2. THE TYPE CENSUS (banked 3.2.1): char(n) the fixed-length law (char(10) holding 'Avi' → 7 spaces appended; the varchar(10) contrast; the why-varchar warning); int / smallint; numeric(p, d) — numeric(3,1) stores 44.5 exactly (3 digits, 1 after the point) but not 444.5 (4 digits); real / double precision / float(n); null the special value named (the absent value, unknown or non-existent).
3. CREATE TABLE: the film club declared — `create table member (mid varchar(4), name varchar(20), city varchar(15), primary key (mid))`; `create table loan (mid varchar(4), film varchar(20), genre varchar(12), due date, primary key (mid, film), foreign key (mid) references member(mid))`; the create table fee walk (mid, film, amount numeric(6,2), paid_on date); the primary-key and foreign-key constraint clauses priced on ch.2's identification craft.
4. THE DML TRIO: `insert into member values ('m6', 'Farid', 'Pune')` → 6 tuples; the duplicate-mid insert REFUSED by the primary key; `insert into fee (select mid, film, 0 from loan where due = '2026-03-12')` → 2 rows (the insert-select); `update fee set amount = amount + 30 where mid = 'm3'` → the two m3 rows walk 40→70 and 90→120; `delete from fee where amount = 0` → m4's row gone, 4 remain.
5. ALTER AND DROP: `alter table member add join_year int` → 4 columns declared; `drop table fee` the relation itself removed (vs `delete` the rows only); the DDL/DML census table. Close — the transaction echo named (ch.8's doorstep: the all-or-nothing update). GATE lens: the DDL statement identification and the type census are standing S9 sets.

**Pinned witnesses (pins-db3.txt PIN B):** the 7-type census; char(10)-Avi → 7 spaces; numeric(3,1) → 44.5 yes, 444.5 no; member 3 columns + primary key(mid), loan 4 + primary key(mid, film); insert m6 → 6 tuples; the duplicate-mid refusal; insert-select → 2 rows; the +30 update → [70, 120]; delete → 4 remain; alter → 4 columns.

**Quiz key (V-DB32): [3, 4, 0, 1, 2]**

**Figure plan:** body: (1) THE TYPE LEDGER — the 7-type census as a ledger plate with the char/varchar contrast and the numeric(3,1) geometry; (2) THE LIFECYCLE — create → insert → update → delete → drop walked on the fee table with the row counts at every station. SOLUTION figures: the insert-select board (loan due-03-12 → the 2 fee rows); the refused-duplicate panel (the primary-key wall).

**Illustrations:** Illustration 1 declare the club (the three create-table walks); Illustration 2 walk the update arithmetic on the m3 pair. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `db32TypeLedgerSvg()`; part-b: `db32LifecycleSvg()`; part-c: `db32InsertSelectSvg()`.

---
