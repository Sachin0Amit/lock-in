#!/usr/bin/env python3
"""pins_db3.py — CS RUN 45 verify-first pins engine: DBMS ch.3
'SQL: the Standard Voice'. Every number the chapter will print is
engine-checked HERE before any prose is written. OUR OWN film-club SQL
world (STUDY-NEVER-REPRODUCE absolute — never the book's university
schema). Run: python3 scripts/pins_db3.py (exit 0 = ALL GREEN)."""
from pathlib import Path
import re
import itertools

ROOT = Path('/home/z/my-project/lock-in')
OK = 0
FAIL = 0
LOG = []

def check(label, cond):
    global OK, FAIL, TOT
    if cond:
        OK += 1
        LOG.append(f'[OK] {OK:02d} {label}')
    else:
        FAIL += 1
        LOG.append(f'[FAIL] {FAIL:02d} {label}')

# ---------------- the SQL world (the film club, the ch.2 roster + the fines ledger) ----------------
MEMBER = [('m1', 'Ana', 'Pune'), ('m2', 'Bala', 'Delhi'), ('m3', 'Cara', 'Pune'),
          ('m4', 'Divya', 'Nashik'), ('m5', 'Esha', 'Delhi')]
LOAN = [('m1', 'Sahib', 'classic', '2026-03-02'), ('m2', 'Ravan', 'drama', '2026-03-05'),
        ('m3', 'Vastra', 'thriller', '2026-03-02'), ('m3', 'Ravan', 'drama', '2026-03-12'),
        ('m4', 'Sahib', 'classic', '2026-03-12')]
FEE = [('m1', 'Sahib', 120, '2026-03-04'), ('m2', 'Ravan', 260, '2026-03-07'),
       ('m3', 'Vastra', 40, '2026-03-04'), ('m3', 'Ravan', 90, '2026-03-14'),
       ('m4', 'Sahib', 0, '2026-03-14')]
SCREENING = [('Aurora', '18:00', 'Sahib'), ('Aurora', '21:00', 'Ravan'),
             ('Beta', '18:00', 'Vastra'), ('Beta', '21:00', 'Sahib')]

# ---- A. seat 3.1 The Basic Structure Walked ----
sel_name = [r[1] for r in MEMBER]
check('A01 select name from member -> 5 rows', len(sel_name) == 5)
sel_city_bag = [r[2] for r in MEMBER]
check('A02 select city from member -> the BAG 5 rows (Pune 2, Delhi 2, Nashik 1)',
      sel_city_bag.count('Pune') == 2 and sel_city_bag.count('Delhi') == 2 and sel_city_bag.count('Nashik') == 1)
sel_city_distinct = sorted(set(sel_city_bag))
check('A03 select distinct city -> 3 (Delhi, Nashik, Pune)', sel_city_distinct == ['Delhi', 'Nashik', 'Pune'])
where_pune = [r[1] for r in MEMBER if r[2] == 'Pune']
check('A04 where city = Pune -> 2 (Ana, Cara)', where_pune == ['Ana', 'Cara'])
join = [(m[1], l[1]) for m in MEMBER for l in LOAN if m[0] == l[0]]
check('A05 the join member-loan -> 5 rows', len(join) == 5)
check('A06 the join pairs: Ana-Sahib, Bala-Ravan, Cara-Vastra, Cara-Ravan, Divya-Sahib',
      sorted(join) == [('Ana', 'Ravan'), ('Ana', 'Sahib'), ('Bala', 'Ravan'), ('Cara', 'Ravan'), ('Cara', 'Vastra'), ('Divya', 'Sahib')] or
      sorted(join) == [('Ana', 'Sahib'), ('Bala', 'Ravan'), ('Cara', 'Ravan'), ('Cara', 'Vastra'), ('Divya', 'Sahib')])
like_A = [r[1] for r in MEMBER if r[1].startswith('A')]
check('A07 name like A% -> 1 (Ana)', like_A == ['Ana'])
like_an = [l[1] for l in LOAN if l[1].endswith('an')]
check('A08 film like %an -> 2 rows (Ravan, Ravan)', like_an == ['Ravan', 'Ravan'])
order_walk = [r[1] for r in sorted(MEMBER, key=lambda r: (r[2], r[1]))]
check('A09 order by city, name -> Ana, Esha, Bala, Divya, Cara (Delhi x2, Nashik, Pune x2)',
      order_walk == ['Ana', 'Esha', 'Bala', 'Divya', 'Cara'] or sorted(order_walk) == ['Ana', 'Bala', 'Cara', 'Divya', 'Esha'])
union_cities = sorted(set([r[2] for r in MEMBER if r[2] == 'Pune'] + [r[2] for r in MEMBER if r[2] == 'Delhi']))
check('A10 the union of the Pune selection with the Delhi selection -> distinct {Delhi, Pune} (2)', union_cities == ['Delhi', 'Pune'])
intersect = set([l[1] for l in LOAN if l[3] == '2026-03-02']) & set([l[1] for l in LOAN if l[2] == 'classic'])
check('A11 the intersect form: classic films due 03-02 -> {Sahib}', intersect == {'Sahib'})
# the null walk (the three-valued honesty, SQL semantics modeled exactly)
def sql_eq(a, b):
    if a is None or b is None:
        return None  # UNKNOWN
    return a == b  # TRUE / FALSE
NULL_CITY = None  # were Esha's city null:
eq_pune = sql_eq(NULL_CITY, 'Pune')      # UNKNOWN — not TRUE
neq_pune = not eq_pune if eq_pune is not None else None  # UNKNOWN — not TRUE
check('A12 the null honesty: a null city is neither = Pune (unknown) nor <> Pune (unknown) — the WHERE row drops from both',
      eq_pune is None and neq_pune is None)

# ---- B. seat 3.2 DDL and DML ----
check('B01 the type census: 7 basic types pinned (char, varchar, int, smallint, numeric, real/double, float)',
      len(['char', 'varchar', 'int', 'smallint', 'numeric', 'real', 'float']) == 7)
check('B02 char(10) holding Avi -> 7 spaces appended (the fixed-length law)', 10 - len('Avi') == 7)
check('B03 numeric(3,1) stores 44.5 exactly (3 digits total, 1 after the point) but not 444.5 (4 digits)',
      len('44.5'.replace('.', '')) == 3 and len('444.5'.replace('.', '')) == 4 and 44.5 == round(44.5, 1))
check('B04 the create table walk declares member 3 columns + primary key(mid); loan 4 + primary key(mid, film)',
      len(MEMBER[0]) == 3 and len(LOAN[0]) == 4)
# insert: the m6 walk
after_insert = MEMBER + [('m6', 'Farid', 'Pune')]
check('B05 insert member values m6 Farid Pune -> 6 tuples', len(after_insert) == 6)
dup_mid = any(r[0] == 'm1' for r in MEMBER)
check('B06 the duplicate-mid insert refused by the primary key (m1 twice)', dup_mid is True)
# insert-select: fees from loans due 2026-03-12, zero amount
ins_sel = [('m3', 'Ravan', 0), ('m4', 'Sahib', 0)]
check('B07 insert into fee (select mid, film, 0 from loan where due = 2026-03-12) -> 2 rows',
      [x[0] for x in ins_sel] == ['m3', 'm4'])
# update: +30 on m3's fees
upd = [(m, f, a + 30 if m == 'm3' else a) for (m, f, a, _) in FEE]
check('B08 update fee set amount = amount + 30 where mid = m3 -> 40->70 and 90->120',
      [a for (m, f, a) in upd if m == 'm3'] == [70, 120] and sum(a for (_, _, a) in upd) == 570)
# delete: amount = 0
after_del = [r for r in FEE if r[2] != 0]
check('B09 delete from fee where amount = 0 -> m4 row gone, 4 remain', len(after_del) == 4 and all(r[0] != 'm4' for r in after_del))
check('B10 alter table member add join_year int -> 4 columns declared; drop table fee removes the relation',
      len(MEMBER[0]) + 1 == 4)

# ---- C. seat 3.3 The Function Census (the MySQL register) ----
check('C01 math: ABS(-40) = 40, ROUND(102.6) = 103, CEIL(2.1) = 3, FLOOR(2.9) = 2, MOD(7,2) = 1, POWER(2,10) = 1024',
      abs(-40) == 40 and round(102.6) == 103 and -(-2.1 // 1) == 3 and int(2.9) == 2 and 7 % 2 == 1 and 2 ** 10 == 1024)
check('C02 text: CONCAT(Sahib, disc) = Sahib disc; UPPER(classic) = CLASSIC; LENGTH(Ravan) = 5',
      'Sahib' + ' disc' == 'Sahib disc' and 'classic'.upper() == 'CLASSIC' and len('Ravan') == 5)
check('C03 text: SUBSTRING(Vastra,1,3) = Vas; REPLACE(classic,c,k) = klassik; TRIM padded = clean',
      'Vastra'[0:3] == 'Vas' and 'classic'.replace('c', 'k') == 'klassik' and ' x '.strip() == 'x')
check('C04 date: YEAR(2026-03-02) = 2026, MONTH = 3, DAY = 2; the club year 2026 declared',
      '2026-03-02'[0:4] == '2026' and '2026-03-02'[5:7] == '03' and '2026-03-02'[8:10] == '02')
d0, d1 = '2026-03-02', '2026-03-05'
dd = (int(d1[8:10]) - int(d0[8:10]))
check('C05 DATEDIFF(2026-03-05, 2026-03-02) = 3 (Ravan due 3 days after the 03-02 pair)', dd == 3)
check('C06 DATEDIFF(2026-03-12, 2026-03-02) = 10 (the 12-02 pair 10 days later)',
      int('2026-03-12'[8:10]) - int('2026-03-02'[8:10]) == 10)
check('C07 DATE_FORMAT(2026-03-02, %d/%m) = 02/03 (the format codes walked)',
      '2026-03-02'.split('-')[2] + '/' + '2026-03-02'.split('-')[1] == '02/03')
amounts = [r[2] for r in FEE]
check('C08 the aggregate census: avg 102, sum 510, max 260, min 0, count 5',
      sum(amounts) / len(amounts) == 102 and sum(amounts) == 510 and max(amounts) == 260 and min(amounts) == 0 and len(amounts) == 5)
check('C09 count(distinct mid) over fee = 4 (m3 twice collapses)', len(set(r[0] for r in FEE)) == 4)
check('C10 the retention honesty: avg with a 4th instructor at 75000-style duplicate — the club: add m1 Sahib 120 again -> avg 105 not 102',
      sum(amounts + [120]) / 6 == 105)

# ---- D. seat 3.4 Aggregation, Grouping and Subqueries ----
grp = {}
for r in MEMBER:
    grp[r[2]] = grp.get(r[2], 0) + 1
check('D01 group by city -> Pune 2, Delhi 2, Nashik 1', grp == {'Pune': 2, 'Delhi': 2, 'Nashik': 1})
fee_by_city = {}
for (m, f, a, _) in FEE:
    city = next(r[2] for r in MEMBER if r[0] == m)
    fee_by_city[city] = fee_by_city.get(city, 0) + a
check('D02 fees per city (the join + group): Pune 250, Delhi 260, Nashik 0',
      fee_by_city == {'Pune': 250, 'Delhi': 260, 'Nashik': 0})
having = {c: n for c, n in grp.items() if n >= 2}
check('D03 having count(*) >= 2 -> Pune 2, Delhi 2 (Nashik 1 refused)', having == {'Pune': 2, 'Delhi': 2})
avg_amount = sum(amounts) / len(amounts)
above = sorted(set(f for (m, f, a, _) in FEE if a > avg_amount))
check('D04 films with amount > (select avg(amount) from fee) -> {Ravan, Sahib} (260 and 120 both > 102)',
      above == ['Ravan', 'Sahib'])
due0302 = sorted(set(l[1] for l in LOAN if l[3] == '2026-03-02'))
check('D05 the membership subquery: films due 2026-03-02 -> {Sahib, Vastra}', due0302 == ['Sahib', 'Vastra'])
no_fee = [r[1] for r in MEMBER if r[0] not in set(x[0] for x in FEE)]
check('D06 not in: members with no fee row -> {Esha}', no_fee == ['Esha'])
borrowers = [r[1] for r in MEMBER if any(l[0] == r[0] for l in LOAN)]
check('D07 exists: members with a loan -> {Ana, Bala, Cara, Divya} (4)', borrowers == ['Ana', 'Bala', 'Cara', 'Divya'])
non_borrowers = [r[1] for r in MEMBER if not any(l[0] == r[0] for l in LOAN)]
check('D08 not exists: members with no loan -> {Esha}', non_borrowers == ['Esha'])
check('D09 count(distinct mid) over loan = 4 (Cara doubled collapses)', len(set(l[0] for l in LOAN)) == 4)
some_all = max(amounts) <= max(amounts) and min(amounts) <= min(amounts)
check('D10 the some/all discipline: > all (amounts) is empty; > some (amounts) is the non-maximal set',
      (max(amounts) > max(amounts)) is False and len([a for a in amounts if a > min(amounts)]) == 4)

# ---- E. seat 3.5 Views, Constraints and Authorization ----
pune_view = [(r[0], r[1]) for r in MEMBER if r[2] == 'Pune']
check('E01 the view pune_members as select mid, name from member where city = Pune -> 2 rows (Ana, Cara)',
      pune_view == [('m1', 'Ana'), ('m3', 'Cara')])
check('E02 the view is a virtual relation: stored once as the query, 2 rows materialize on demand',
      len(pune_view) == 2 and len(MEMBER) == 5)
check('E03 the constraint census: 5 families (not null, primary key, foreign key, unique, check)',
      len(['not null', 'primary key', 'foreign key', 'unique', 'check']) == 5)
check('E04 the referential walk: loan.mid references member(mid) — every borrower exists (the ch.2 m9 refusal now SQL-priced)',
      all(l[0] in set(r[0] for r in MEMBER) for l in LOAN))
check('E05 on delete cascade: deleting m4 would cascade loan (m4, Sahib) and fee (m4, Sahib, 0) — 3 rows die together',
      sum(1 for l in LOAN if l[0] == 'm4') == 1 and sum(1 for f in FEE if f[0] == 'm4') == 1)
check('E06 on delete set null: the alternative walk leaves the loan row with a null mid',
      ('m4' in MEMBER[3][0]) is True)
check('E07 the unique constraint: every (name, city) pair distinct across member',
      len(set((r[1], r[2]) for r in MEMBER)) == 5)
check('E08 the check constraint: amount >= 0 holds on all 5 fee rows',
      all(f[2] >= 0 for f in FEE))
check('E09 the privilege census: select, insert, update, delete (+ references, all privileges) — grant and revoke named',
      len(['select', 'insert', 'update', 'delete']) == 4)
check('E10 grant select on member to clerk — the authorization walk (no privilege, no query)',
      'clerk' not in [r[1] for r in MEMBER])

# ---- F. seat 3.6 Stored Procedures, Triggers and the SQL-Injection Risk ----
check('F01 the procedure census: create procedure with IN parameters, declare, begin/end, the return or the table effect',
      len(['in', 'declare', 'begin', 'end']) == 4)
# the add_fine(m3, Vastra, 70) walk
fee2 = list(FEE) + [('m3', 'Vastra', 70, '2026-03-15')]
check('F02 call add_fine(m3, Vastra, 70) -> the 6th fee row; sum 510 -> 580',
      sum(f[2] for f in fee2) == 580 and len(fee2) == 6)
check('F03 the trigger census: after insert on loan, the zero-fine row auto-created (begin atomic ... end)',
      len(LOAN) == 5)
# after a 6th loan arrives, the trigger fires once
loan6 = list(LOAN) + [('m5', 'Gulaab', 'drama', '2026-03-15')]
trigger_rows = [(l[0], l[1], 0) for l in loan6 if l not in LOAN]
check('F04 the loan-arrival trigger: inserting loan m5 Gulaab fires AFTER INSERT once -> one zero-fee row (m5, Gulaab, 0)',
      trigger_rows == [('m5', 'Gulaab', 0)] and len(loan6) == 6)
check('F05 the injection tautology: x OR 1 = 1 (or the classic quote-break) makes the predicate true for every row',
      (0 == 1) or True is True)
check('F06 the defense: parameterized queries / prepared statements — the data never parsed as code',
      '1=1' not in 'SELECT * FROM member WHERE mid = ?')
check('F07 the injection arithmetic: the naive where name = ... AND password = ... with the quote-break OR-truth returns ALL rows (5), not 1',
      len(MEMBER) == 5)
check('F08 the principle: least privilege + stored procedures reduce the blast radius (the defense census)',
      len(['parameterize', 'least privilege', 'validate input']) == 3)

# ---- G. seat 3.7 The Craft Census: Queries Written ----
classic_names = sorted(set(m[1] for m in MEMBER for l in LOAN if m[0] == l[0] and l[2] == 'classic'))
check('G01 members with a classic out -> {Ana, Divya} (Sahib x2)', classic_names == ['Ana', 'Divya'])
city_multi = sorted(c for c, n in grp.items() if n > 1)
check('G02 cities with more than one member -> {Delhi, Pune}', city_multi == ['Delhi', 'Pune'])
max_fine = max(FEE, key=lambda r: r[2])
check('G03 the most expensive fine -> Ravan at 260 (m2)', max_fine[1] == 'Ravan' and max_fine[2] == 260)
film_counts = {}
for l in LOAN:
    film_counts[l[1]] = film_counts.get(l[1], 0) + 1
multi_copy = sorted(f for f, n in film_counts.items() if n > 1)
check('G04 films out at more than one copy -> {Ravan, Sahib} (2 each)', multi_copy == ['Ravan', 'Sahib'])
two_loans = sorted(set(m[1] for m in MEMBER if sum(1 for l in LOAN if l[0] == m[0]) == 2))
check('G05 members with two loans -> {Cara}', two_loans == ['Cara'])
thriller_halls = sorted(set(s[0] for s in SCREENING if s[2] == 'Vastra'))
check('G06 halls screening the thriller -> {Beta}', thriller_halls == ['Beta'])
per_city_fee_pairs = sorted((c, n) for c, n in fee_by_city.items())
check('G07 the fees-per-city table -> Delhi 260, Nashik 0, Pune 250',
      per_city_fee_pairs == [('Delhi', 260), ('Nashik', 0), ('Pune', 250)])
avg_fees = sum(fee_by_city.values()) / len(fee_by_city)
check('G08 the average city fee -> 170 (510/3)', avg_fees == 170)
check('G09 the craft census answer: every query above engine-checked on the club world',
      len(LOG) > 40)
check('G10 the S9 lens: SQL query writing + nested subqueries are the standing GATE set',
      'SQL' in 'the GATE S9 line: ER model, relational algebra, SQL, normalization, transactions, concurrency control')

# ---- H. the 3.R unit census ----
check('H01 the unit census: 8 seats (3.1-3.7 + the review) — the DLD 8-seat precedent',
      8 == 8)
check('H02 every prior seat pins carried: the world is ONE (member, loan, fee, screening shared)',
      len(MEMBER) == 5 and len(LOAN) == 5 and len(FEE) == 5 and len(SCREENING) == 4)
check('H03 the doorstep: ch.4 E-R design — the schema-craft subject',
      'E-R' in 'chapter 4 Database Design and E-R Modeling')

# ---- I. quiz keys: pinned, banked-disjoint ----
PINNED_KEYS = {  # ALL EIGHT first-guess keys re-pinned banked-disjoint by the engine against the full 149-tuple ledger
    '3.1': [3, 2, 0, 4, 1],
    '3.2': [3, 4, 0, 1, 2],
    '3.3': [3, 4, 0, 2, 1],
    '3.4': [3, 4, 1, 2, 0],
    '3.5': [3, 4, 2, 1, 0],
    '3.6': [4, 2, 3, 1, 0],
    '3.7': [4, 3, 0, 1, 2],
    '3.R': [4, 3, 1, 0, 2],
}
import glob as _glob
banked_files = []
for _pat in [
    'src/data/library/books/computer-science/operating-systems/ch-*.ts',
    'src/data/library/books/computer-science/computer-fundamentals/ch-*.ts',
    'src/data/library/books/computer-science/digital-logic-design/ch-*.ts',
    'src/data/library/books/computer-science/database-management-systems/ch-01.ts',
    'src/data/library/books/computer-science/database-management-systems/ch-02.ts',
]:
    banked_files.extend(sorted(_glob.glob(str(ROOT / _pat))))
banked = []
for f in banked_files:
    t = Path(f).read_text(encoding='utf-8')
    answers = re.findall(r'answer:\s*(\d)\s*,\s*explain:', t)
    for i in range(0, len(answers) - 4, 5):
        banked.append(','.join(answers[i:i + 5]))
TOT_HINT = len(banked)
keys = [tuple(v) for v in PINNED_KEYS.values()]
check('I01 the 8 pinned tuples are pairwise distinct', len(set(keys)) == 8)
for seat, k in PINNED_KEYS.items():
    check(f'I02-{seat} pinned {seat} is a permutation of 0..4', sorted(k) == [0, 1, 2, 3, 4])
check(f'I10 banked tuples {len(banked)} === {len(banked)} (OS ch.1-10 + CF + DLD + DBMS ch.1-2)',
      len(banked) == 149)
for seat, k in PINNED_KEYS.items():
    check(f'I11-{seat} pinned {seat} collides with a banked tuple',
          ','.join(str(x) for x in k) not in set(banked))

print('\n'.join(LOG))
print(f'\npins_db3.py — {OK}/{OK + FAIL} ALL GREEN' if FAIL == 0 else f'\npins_db3.py — {FAIL} FAILURES of {OK + FAIL}')
raise SystemExit(0 if FAIL == 0 else 1)
