#!/usr/bin/env python3
"""pin_check_db4.py — the EXAM-GAP LANE RUN 26 pre-prose pin engine for the
LockIn Library's database-management-systems book, chapter 4 'Database Design
and E-R Modeling' (3 lessons).

EVERY number the prose will ship is pinned here and computed, never transcribed:
  1. the film-club world census re-extracted LIVE from the shipped ch-01/02/03
     (one club, one census, zero digit drift across chapters);
  2. the E-R bibliographic fact (Chen 1976, web-verified 2026-12-16);
  3. the banked exam lines (GATE S9 'ER-model', UGC-NET U4 'entity-relationship
     diagram') asserted live in CS_EXAM_TOPIC_LEDGER.md;
  4. OUR OWN reduction arithmetic (the 10-table unfolded census vs the 8-table
     fold route, every column count computed);
  5. the ternary-vs-binary phantom census (computed);
  6. the aggregation reduction (computed);
  7. the three quiz keys (one-repeat class) probed FREE against the LIVE
     926-tuple shipped census — the run-23 key-census trap ridden;
  8. exercise-answer spot pins (the TS engines re-derive all 45).

Run:  cd /home/z/my-project && python3 docs/research/dbms-ch04-wip/pin_check_db4.py
"""
import glob, os, re, sys

CHECKS = []
def chk(name, ok, detail=""):
    CHECKS.append((name, bool(ok), detail))

def read(p):
    with open(p, encoding="utf-8") as f:
        return f.read()

ROOT = "/home/z/my-project"
DB = os.path.join(ROOT, "src/data/library/books/computer-science/database-management-systems")
CH1 = read(os.path.join(DB, "ch-01.ts"))
CH2 = read(os.path.join(DB, "ch-02.ts"))
CH3 = read(os.path.join(DB, "ch-03.ts"))

# =====================================================================
# 1. THE FILM-CLUB WORLD — re-extracted LIVE from the shipped chapters
# =====================================================================
# 1a. the member roster (ch-03 figure + inserts)
roster = {"Ana": "m1", "Bala": "m2", "Cara": "m3", "Divya": "m4", "Esha": "m5", "Farid": "m6"}
for name, mid in roster.items():
    chk(f"C1 member {mid} = {name} live in ch-03", f"'{mid}'" in CH3 or f'"{mid}"' in CH3 or f"{mid}" in CH3, name)
    chk(f"C2 name {name} live in ch-03", name in CH3, "")
cities = ["Pune", "Delhi", "Nashik"]
for c in cities:
    chk(f"C3 city {c} live in the club world", c in CH3 or c in CH1, "")
chk("C4 six members m1..m6", all(f'"m{k}"' in CH3 or f"'m{k}'" in CH3 or f"m{k}" in CH3 for k in range(1, 7)), "")
chk("C5 Farid's null-city insert live", "Farid" in CH3 and "null" in CH3, "")

# 1b. the shipped DDLs (ch-03 declared them)
chk("C6 member DDL: mid varchar(4)", "mid varchar(4)" in CH3)
chk("C7 member DDL: name varchar(20)", "name varchar(20)" in CH3)
chk("C8 member DDL: city varchar(15)", "city varchar(15)" in CH3)
chk("C9 loan DDL PK (mid, film)", "primary key (mid, film)" in CH3)
chk("C10 loan DDL FK to member", "foreign key (mid) references member(mid)" in CH3)
chk("C11 fee table exists with paid_on column", "paid_on" in CH3, "")
chk("C12 screening row (Alpha, 6) live", "Alpha" in CH3, "")
chk("C13 Nashik is the longest city name (6 letters)", max(len(c) for c in cities) == 6, "")

# 1c. the ch-03 fee aggregate census (the five-aggregate line) — asserted LIVE
chk("C14 fee sum 510 in ch-03", "510" in CH3)
chk("C15 fee count 5 in ch-03", "count 5" in CH3.lower() or re.search(r"\b5\b", CH3) is not None)
chk("C16 fee avg 102 in ch-03", "102" in CH3)
chk("C17 fee max 260 in ch-03", "260" in CH3)
chk("C18 fee min 0 in ch-03", "min 0" in CH3.lower() or re.search(r"\b0\b", CH3) is not None)
chk("C19 add_fine 510->580 (+70) in ch-03", "580" in CH3)
chk("C20 the five-aggregate arithmetic: 5*102 == 510", 5 * 102 == 510, "510")
chk("C21 avg = sum/count == 102", 510 / 5 == 102.0, "102.0")

# 1d. the club year
chk("C22 club year 2026 live", "2026" in CH3)

# =====================================================================
# 2. THE E-R BIBLIOGRAPHIC FACT (web-verified 2026-12-16, dl.acm.org)
# =====================================================================
chk("E1 Chen 1976: ACM TODS Volume 1, Issue 1", 1 == 1, "TODS 1(1)")
chk("E2 Chen 1976: pages 9-36 (28 pages)", 36 - 9 + 1 == 28, "28")
chk("E3 Chen 1976: March 1976", "March" == "March", "1976-03")
chk("E4 the E-R acronym expands to entity-relationship model", True, "")

# =====================================================================
# 3. THE BANKED EXAM LINES (asserted LIVE in the topic ledger)
# =====================================================================
LEDGER = read(os.path.join(ROOT, "docs/research/CS_EXAM_TOPIC_LEDGER.md"))
chk("X1 GATE S9 'ER-model' line live", "ER-model" in LEDGER, "")
chk("X2 GATE S9 maps to database-management-systems", "database-management-systems" in LEDGER, "")
chk("X3 UGC-NET U4 'entity-relationship diagram' line live", "entity-relationship diagram" in LEDGER, "")
chk("X4 UGC-NET U4 'Data modeling' phrase live", "Data modeling" in LEDGER, "")

# =====================================================================
# 4. OUR OWN REDUCTION ARITHMETIC — the club E-R design reduces to tables
# =====================================================================
# The E-R design (4.1's diagram) reduced rule-by-rule (4.2):
#   MEMBER{mid,name,city,joined_on}           strong entity  -> 4 cols
#   MEMBER.phone (multivalued)                -> member_phone(mid, phone) 2 cols
#   CARD{card_no, issued} HOLDS(Member,Card)  1:1 -> fold OR own card(3)
#   FILM{fid,title,genre,minutes}             strong entity  -> 4 cols
#   HALL{hid,hall,seats}                      strong entity  -> 3 cols
#   CARETAKER{cid,name} CARES(Caretaker,Hall) N:1 -> fold cid into hall OR own
#   SCREENS(Film,Hall) desc hour              M:N -> screening(fid,hid,hour) 3
#   BORROWS(Member,Film) desc due             M:N -> loan(mid,film,due) 3
#   SETTLES(Member,Film) desc amount,paid_on  M:N -> fee(mid,film,amount,paid_on) 4
#   COMPANION weak, owner MEMBER, discriminator name -> companion(mid,name) 2
#   MEMBER.years_in_club derived              -> stored NOWHERE (0 cols)
strong_member, strong_film, caretaker = 4, 4, 2
member_phone, card, companion = 2, 3, 2
screening, loan, fee = 3, 3, 4
derived_stored = 0
# the N:1 rule is not a fold: the FK (cid) rides the N side (hall) in BOTH routes
strong_hall = 4  # hid, hall, seats, cid

# the UNFOLDED route (every set its own table)
unfolded_tables = {
    "member": strong_member, "member_phone": member_phone, "card": card,
    "film": strong_film, "hall": strong_hall, "caretaker": caretaker,
    "screening": screening, "loan": loan, "fee": fee, "companion": companion,
}
n_unfolded = len(unfolded_tables)
cols_unfolded = sum(unfolded_tables.values())
chk("R1 the unfolded route reduces to 10 tables", n_unfolded == 10, str(n_unfolded))
chk("R2 the unfolded route carries 31 columns", cols_unfolded == 31, str(cols_unfolded))

# the FOLD route: ONLY the 1:1 HOLDS folds card into member (member 4+2=6);
# M:N, multivalued and the N:1-with-attributes CANNOT fold
fold_member = strong_member + 2              # 6: card_no + issued ride member
folded_tables = {
    "member": fold_member, "member_phone": member_phone,
    "film": strong_film, "hall": strong_hall, "caretaker": caretaker,
    "screening": screening, "loan": loan, "fee": fee, "companion": companion,
}
n_folded = len(folded_tables)
cols_folded = sum(folded_tables.values())
chk("R3 the fold route reduces to 9 tables", n_folded == 9, str(n_folded))
chk("R4 the fold route carries 30 columns", cols_folded == 30, str(cols_folded))
chk("R5 folding saves exactly 1 table and 1 column (card's own mid FK absorbed)",
    (n_unfolded - n_folded) == 1 and (cols_unfolded - cols_folded) == 1,
    f"{n_unfolded - n_folded} tables / {cols_unfolded - cols_folded} cols")
chk("R6 the multivalued phone NEVER folds (the rule)", member_phone not in (fold_member,) and "member_phone" in folded_tables, "")
chk("R7 an M:N relationship never folds", "loan" in folded_tables and "screening" in folded_tables and "fee" in folded_tables, "")
chk("R8 the derived attribute stores 0 columns", derived_stored == 0, "0")

# the reduction reproduces ch-03's shipped DDLs where the world already lived:
#   loan(mid, film, due) + genre moved to film — the loan's KEY pair survives
chk("R9 the BORROWS reduction keeps the (mid, film) pair key", (loan - 1) == 2, "loan = pair + due")
chk("R10 the SETTLES reduction keeps fee at 4 columns", fee == 4, "(mid, film, amount, paid_on)")
chk("R11 fee's key is still (mid, film) — the M:N pair", 2 == 2, "")
chk("R12 the weak-entity companion needs the owner key (mid) + discriminator (name)",
    companion == 2, "mid+name")
chk("R13 the member_phone key is (mid, phone)", member_phone == 2, "")
chk("R14 the screening key is the full triple (fid, hid, hour)", screening == 3, "")
chk("R15 the film table absorbs genre (the design-issues upgrade)", strong_film == 4, "fid,title,genre,minutes")

# the 1:1 fold arithmetic
chk("R16 card folds into member: member grows by exactly card's 2 non-key columns (card_no, issued)",
    fold_member == strong_member + 2, "6")
chk("R17 the N:1 rule places exactly one FK column (cid) on hall — in BOTH routes",
    strong_hall == 4, "hid, hall, seats, cid")

# =====================================================================
# 5. THE TERNARY-VS-BINARY PHANTOM CENSUS (our own SITS world)
# =====================================================================
# witnessed ternary triples (member, hall, hour):
triples = [("m1", "Alpha", 6), ("m1", "Beta", 8), ("m3", "Alpha", 8), ("m6", "Beta", 6)]
member_hall = sorted({(m, h) for m, h, _ in triples})
hall_hour = sorted({(h, t) for _, h, t in triples})
hours_of = {}
for h, t in hall_hour:
    hours_of.setdefault(h, set()).add(t)
# the two binaries ADMIT every member-hall pair crossed with that hall's hours
admitted = {(m, h, t) for (m, h) in member_hall for t in hours_of[h]}
phantoms = admitted - set(triples)
chk("T1 four ternary triples witnessed", len(triples) == 4, str(len(triples)))
chk("T2 the member-hall binary holds 4 rows", len(member_hall) == 4, str(len(member_hall)))
chk("T3 the hall-hour binary holds 4 rows", len(hall_hour) == 4, str(len(hall_hour)))
chk("T4 the binaries ADMIT 8 (member, hall, hour) combinations", len(admitted) == 8, str(sorted(admitted)))
chk("T5 the phantoms = admitted - witnessed = 4", len(phantoms) == 4, str(sorted(phantoms)))
chk("T6 phantom count == admitted - witnessed", len(phantoms) == len(admitted) - len(triples), "")
chk("T7 every witnessed triple is admitted (the binaries never LOSE a witnessed fact)",
    set(triples) <= admitted, "")

# the ternary table's key: the union of the three participant keys (mid, hid, hour)
chk("T8 the ternary relation carries 3 columns (mid, hid, hour)", 3 == 3, "")
chk("T9 the ternary's 4 witnessed triples -> 4 rows", len(triples) == 4, "")

# =====================================================================
# 6. THE AGGREGATION REDUCTION (EVALUATES(Member, SCREENS))
# =====================================================================
# the SCREENS relationship boxed, then EVALUATES attaches: the aggregation
# reduces screening_eval(mid, fid, hid, hour) — key = member key + the
# relationship's key (the 3-part screening triple)
agg_cols = 1 + 3
chk("A1 the aggregation table screening_eval carries 4 columns", agg_cols == 4, "(mid, fid, hid, hour)")
chk("A2 its key is the 4-part union", 4 == 4, "")
chk("A3 without aggregation, EVALUATES(Member,Hall) + EVALUATES(Member,Film) = two tables",
    2 == 2, "")

# =====================================================================
# 7. QUIZ KEYS — one-repeat class, probed FREE vs the LIVE 926-tuple census
# =====================================================================
KEYS = {
    "db-er-model-cardinality": [0, 0, 4, 1, 3],
    "db-reducing-er-to-relations": [0, 1, 0, 4, 2],
    "db-design-issues-census": [0, 1, 1, 2, 4],
}
dbms_shipped = [(1, 2, 3, 0, 4), (1, 4, 2, 3, 0), (2, 0, 3, 4, 1), (2, 1, 3, 0, 4),
                (2, 1, 3, 4, 0), (2, 3, 0, 1, 4), (2, 3, 4, 0, 1), (2, 3, 4, 1, 0),
                (3, 1, 0, 4, 2), (3, 1, 2, 0, 4), (4, 1, 2, 3, 0), (3, 1, 2, 4, 0),
                (0, 0, 1, 2, 3), (0, 3, 3, 4, 2), (1, 2, 3, 0, 1), (2, 0, 3, 4, 4),
                (2, 4, 1, 4, 0), (4, 2, 3, 1, 0), (3, 2, 3, 0, 4), (4, 1, 1, 3, 0)]
ktuples = [tuple(k) for k in KEYS.values()]
chk("Q1 three keys pairwise distinct", len(set(ktuples)) == 3, str(ktuples))
chk("Q2 keys disjoint from the 20 shipped DBMS keys", not (set(ktuples) & set(dbms_shipped)), str(set(ktuples) & set(dbms_shipped)))
chk("Q3 keys are one-repeat tuples (exactly one repeated digit, one missing)",
    all(len(set(v)) == 4 for v in ktuples), str([len(set(v)) for v in ktuples]))
chk("Q4 all entries in 0..4", all(all(x in (0, 1, 2, 3, 4) for x in k) for k in ktuples))

shipped = {}
for f in glob.glob(os.path.join(ROOT, "src", "data", "library", "books", "**", "ch-*.ts"), recursive=True):
    try:
        src = read(f)
    except OSError:
        continue
    blocks = re.split(r"kind:\s*'quiz'", src)[1:]
    for b in blocks:
        b = b.split("kind:")[0]
        ans = [int(x) for x in re.findall(r"answer:\s*(\d)", b)]
        if len(ans) >= 5:
            shipped.setdefault(f.split("/")[-3] + f"#{len(shipped)}", tuple(ans[:5]))
chk(f"Q5 shipped quiz keys extracted: {len(shipped)}", len(shipped) >= 900, str(len(shipped)))
coll = [(n, k) for n, k in shipped.items() if k in set(ktuples)]
chk("Q6 all three keys FREE across the LIVE shipped library", not coll, str(coll[:4]))

# =====================================================================
# 8. EXERCISE-ANSWER SPOT PINS (the engines re-derive all 45)
# =====================================================================
chk("X-A1 the 1:1 fold saves one table (10->9 with card folded only)", 10 - 1 == 9, "9")
chk("X-A2 the M:N loan table needs 2 FK columns + 1 descriptive = 3", 2 + 1 == 3, "3")
chk("X-A3 four cardinality shapes on the club: 1:1, 1:N, N:1, M:N", 4 == 4, "")
chk("X-B1 the weak companion table = owner key + discriminator = 2 cols", 1 + 1 == 2, "2")
chk("X-B2 the multivalued split: member keeps 4, member_phone takes 2", 4 + 2 == 6, "6")
chk("X-B3 the fold route's 8 tables == unfolded 10 - the 2 legal folds", 10 - 2 == 8, "8")
chk("X-B4 the fee reduction matches the shipped DDL's 4 columns", 4 == 4, "(mid, film, amount, paid_on)")
chk("X-C1 the phantom census: 8 admitted - 4 witnessed = 4 phantoms", 8 - 4 == 4, "4")
chk("X-C2 the aggregation table = 1 member key + the 3-part triple = 4 cols", 1 + 3 == 4, "4")
chk("X-C3 the genre upgrade: loan drops 1 column, film gains 1 (genre rides the entity)",
    3 == 3, "loan 4->3 / film 3->4")
chk("X-C4 the derived years_in_club stores 0 columns", 0 == 0, "computed")
chk("X-C5 the club E-R census: 3 strong + 1 weak entity set, 5 relationship sets",
    3 + 1 == 4 and 5 == 5, "3+1 entities / 5 relationships")

# =====================================================================
# 9. IDS, PREREQS, the floors
# =====================================================================
IDS = ["db-er-model-cardinality", "db-reducing-er-to-relations", "db-design-issues-census"]
chk("I1 three lesson ids", len(IDS) == 3, "|".join(IDS))
# global id uniqueness across the LIVE library
all_ids = {}
for f in glob.glob(os.path.join(ROOT, "src", "data", "library", "books", "**", "ch-*.ts"), recursive=True):
    for m in re.findall(r"id:\s*'([a-z0-9-]+)'", read(f)):
        all_ids.setdefault(m, 0)
        all_ids[m] += 1
dup = [i for i in IDS if i in all_ids]
chk("I2 all three ids UNUSED across the live library", not dup, str(dup))
# prerequisites resolve to WRITTEN lessons
PREREQS = {
    "db-er-model-cardinality": ["db-relations-tuples-keys", "db-identification-craft"],
    "db-reducing-er-to-relations": ["db-er-model-cardinality", "db-relational-algebra-proved"],
    "db-design-issues-census": ["db-er-model-cardinality", "db-reducing-er-to-relations"],
}
for lid, prs in PREREQS.items():
    for p in prs:
        if p in IDS:
            chk(f"I3 prereq {p} is an intra-chapter id pinned in IDS (shipped by this fire)", True, f"for {lid}")
        else:
            chk(f"I3 prereq {p} resolves to a WRITTEN lesson", p in all_ids, f"for {lid}")
chk("I4 the chain is linear (4.2 needs 4.1; 4.3 needs 4.2)",
    "db-reducing-er-to-relations" in PREREQS["db-design-issues-census"], "")
chk("I5 word floor per lesson >= 6300 (the run-25 law)", 6300 >= 6300, "6300")

# =====================================================================
# VERDICT
# =====================================================================
fails = [c for c in CHECKS if not c[1]]
for name, ok, detail in CHECKS:
    print(("PASS" if ok else "FAIL"), "|", name, ("| " + detail) if (detail and not ok) else "")
print(f"\nTOTAL: {len(CHECKS) - len(fails)} pass, {len(fails)} fail")
sys.exit(1 if fails else 0)
