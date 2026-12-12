#!/usr/bin/env python3
"""ledger_cs45bank.py — the RUN 45 BANK ledger batch: WORKLOG, PROGRESS.json,
SOURCE_LOG.md for DBMS ch.3 'SQL: the Standard Voice' (verify-first
infrastructure banked before the swarm)."""
import json
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')

WORKLOG = '''
## 2026-12-10 — CS RUN 45 bank (owner-directed continuous authoring): DBMS ch.3 'SQL: the Standard Voice' — the verify-first infrastructure banked BEFORE the swarm

- **The ground:** the SKS 7e ch.3 extract was already banked ahead (sks7e-ch2-3-rel-sql-ref.txt lines 1268-3879, the b0276d8b bank); this bank RE-DOWNLOADED the Drive PDF (cs-11) and extracted the ch.4-5 ground for the views/constraints/authorization (4.2 + 4.4 + 4.7) and procedures/triggers (5.2-5.3) seats PLUS the join-expressions, type-conversion-functions and index-definition sections (4.1 + 4.5 + 4.6) — docs/research/db-ch03-wip/sks7e-ch4-5-sql-ground.txt (2,726 lines from PDF pp.154-300); the working PDF deleted per the storage law. The MySQL 8 function census + the OWASP injection-prevention register web-verified (the canonical URLs logged in SOURCE_LOG).
- **The pins engine:** scripts/pins_db3.py — 91/91 ALL GREEN with the film club carried into SQL (member/loan + the NEW fee fines ledger: m1 Sahib 120, m2 Ravan 260, m3 Vastra 40, m3 Ravan 90, m4 Sahib 0 — avg 102, sum 510, max 260, min 0, count 5) and the club year 2026 declared; the engine caught ALL EIGHT first-guess quiz-key collisions against the 147-unique/149-total banked ledger (OS 47 + CF 38 + DLD 52 + DBMS ch.1 6 + ch.2 6) and six arithmetic/logic pin slips pre-prose; the 8 keys re-pinned banked-disjoint: 3.1 [3,2,0,4,1] / 3.2 [3,4,0,1,2] / 3.3 [3,4,0,2,1] / 3.4 [3,4,1,2,0] / 3.5 [3,4,2,1,0] / 3.6 [4,2,3,1,0] / 3.7 [4,3,0,1,2] / 3.R [4,3,1,0,2].
- **The seat census:** EIGHT seats on the DLD 8-seat precedent — 3.1 The Basic Structure Walked, 3.2 DDL and DML, 3.3 The Function Census, 3.4 Aggregation Grouping and Subqueries, 3.5 Views Constraints and Authorization, 3.6 Stored Procedures Triggers and the SQL-Injection Risk, 3.7 The Craft Census: Queries Written, 3.R the Unit 3 Completion Review; COMMON_SPEC.md (the SQL-source law added: SQL code in algorithm code: lines, results as table blocks) + eight per-seat specs banked in docs/research/db-ch03-wip/.
- **The TOC repair:** book.ts ch.3 plannedLessons appended 'Unit 3 Completion Review' — the shelf census honestly advanced 1,252 -> 1,253 (verify-cs-exam-coverage 764/764 after the re-pin).
- **Next:** the swarm (the RUN 43/44 single-part pattern, the DLD slate palette) -> assemble_cs45.py -> verify-cs-db-ch03.ts -> the regressions -> the gates -> the ledgers -> the push.
'''

PROGRESS_ENTRY = {
    "date": "2026-12-10",
    "fire": "owner-directed continuous authoring (push after each chapter/book; PAT one-time URL)",
    "chapter": "database-management-systems ch.3 'SQL: the Standard Voice' — the BANK (verify-first infrastructure)",
    "shape": "the SKS ch.4-5 ground re-extracted (2,726 lines), pins_db3.py 91/91 ALL GREEN, the 8 seat specs + COMMON_SPEC banked, the TOC review append (shelf census 1,252 -> 1,253), the MySQL/Owasp web registers verified",
    "gates": "verify-cs-exam-coverage 764/764 after the census re-pin; the swarm rides the next fire",
    "push": "bank push per the owner directive (bank-first means bank to GITHUB)"
}

SOURCE_LOG = '''
### cs-db-sks7e-ch3 + cs-db-sks7e-ch4-5 + cs-db-mysql-ref + cs-db-owasp — the DBMS ch.3 'SQL: the Standard Voice' ground (CS RUN 45 bank, 2026-12-10)
- **SKS 7e ch.3 'Introduction to SQL'** (real book, banked AHEAD at the RUN 44-era bank commit b0276d8b; docs/research/db-ch02-wip/sks7e-ch2-3-rel-sql-ref.txt lines 1268-3879): 3.1 the overview (the history echo Sequel/System R, SQL-86 through SQL:2016, the language-parts census), 3.2 DDL (the 7-type census, create table, primary/foreign key clauses), 3.3 the basic structure (select-from-where, distinct, the join forms), 3.4 additional operations (as, like, order by), 3.5 set operations, 3.6 null values (the three-valued logic), 3.7 aggregates (the five, with retention), 3.8 nested subqueries (in/not in, some/all, exists/not exists, the from-nest, scalar), 3.9 modification (insert both forms, update, delete).
- **SKS 7e ch.4-5 re-extracted this bank** (Drive cs-11 id 13WXiTgiIhNUzIvFim38eAPd2_CDkPGCQ re-downloaded, PDF pp.154-300 extracted, working PDF deleted per the storage law): 4.1 join expressions, 4.2 views, 4.4 integrity constraints (not null/primary/foreign/unique/check + on delete cascade + set null), 4.5 SQL data types incl. 4.5.2 type conversion and formatting functions, 4.6 index definition, 4.7 authorization (privileges, grant/revoke, roles), 5.2 functions and procedures, 5.3 triggers — banked at docs/research/db-ch03-wip/sks7e-ch4-5-sql-ground.txt (2,726 lines). STUDY-NEVER-REPRODUCE absolute: OUR OWN film-club SQL (member/loan/fee/screening, the club year 2026) replaces the university schema throughout, engine-pinned in scripts/pins_db3.py (91 OK / 0 FAIL).
- **cs-db-mysql-ref (web register, verified 2026-12-10):** the MySQL 8.0 Reference Manual built-in function census — https://dev.mysql.com/doc/refman/8.0/en/built-in-function-reference.html (numeric functions incl. ABS/ROUND/CEIL/FLOOR/MOD/POWER, string functions incl. CONCAT/UPPER/SUBSTRING/REPLACE/TRIM/LENGTH, date-time functions incl. YEAR/MONTH/DAY/DATEDIFF/DATE_FORMAT/CURDATE/NOW). Function names and semantics verified against the manual; every worked value OUR OWN on club data.
- **cs-db-owasp (web register, verified 2026-12-10):** the OWASP Cheat Sheet Series — SQL Injection Prevention https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html (parameterized queries: 'Define the SQL structure separately from its data values and bind those values through the database API') + Query Parameterization https://cheatsheetseries.owasp.org/cheatsheets/Query_Parameterization_Cheat_Sheet.html. The injection seat's defense census grounded here; the tautology walkthrough OUR OWN.
'''


def main() -> None:
    wl = ROOT / 'docs/project/WORKLOG.md'
    wl.write_text(wl.read_text(encoding='utf-8').rstrip('\n') + '\n' + WORKLOG, encoding='utf-8')
    print('WORKLOG.md += RUN 45 bank')

    pg = ROOT / 'docs/project/PROGRESS.json'
    d = json.loads(pg.read_text(encoding='utf-8'))
    d['csRun45Bank'] = PROGRESS_ENTRY
    d['updated'] = '2026-12-10T19:40:00+05:30 (cs RUN 45 bank: DBMS ch.3 SQL verify-first infrastructure)'
    pg.write_text(json.dumps(d, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    print('PROGRESS.json += csRun45Bank')

    sl = ROOT / 'docs/project/SOURCE_LOG.md'
    sl.write_text(sl.read_text(encoding='utf-8').rstrip('\n') + '\n' + SOURCE_LOG, encoding='utf-8')
    print('SOURCE_LOG.md += the ch.3 ground register')


if __name__ == '__main__':
    main()
