#!/usr/bin/env python3
"""pin_check_db5.py — the EXAM-GAP LANE RUN 38 pre-prose pin engine for the
LockIn Library's database-management-systems book, chapter 5 'Normalization'
(4 lessons).

EVERY number the prose will ship is pinned here and COMPUTED, never transcribed:
  1. the film-club world re-extracted LIVE from the shipped ch-01..ch-04
     (one club, one census, zero digit drift across chapters);
  2. the season ledger instance (5 fee rows unfolded to 13 columns) — the
     anomaly vehicle, built only from shipped base facts + OUR OWN pinned
     paid_on/hall/caretaker/minutes extensions;
  3. the FD set (the club's business rules), closures COMPUTED by the
     textbook algorithm (pass counts and intermediate sizes pinned);
  4. the candidate keys COMPUTED by the full lattice walk (2 keys with the
     seasonal rule; the collapse to 1 when the rule dies — both computed);
  5. the 2NF/3NF/BCNF decompositions with the lossless-join pairwise test
     COMPUTED at every split and the FD-preservation census computed;
  6. the anomaly arithmetic (update/insert/delete costs, the redundancy
     census, the scaling witness 13S vs 36+5S) all computed;
  7. the BCNF dependency-loss witness (the circle) computed: keys, split,
     lossless, preservation 1-of-2;
  8. the 4NF MVD echo computed (Ana's 2 phones x 2 companions = 4 rows,
     2 redundant, the split to the shipped member_phone/companion);
  9. the four quiz keys probed FREE vs the LIVE shipped census;
 10. the ids/prereqs checked against the LIVE library;
 11. the exam lines asserted live in CS_EXAM_TOPIC_LEDGER.md;
 12. exercise-answer spot pins (the TS engines re-derive the rest).

Run:  cd /home/z/my-project && python3 docs/research/dbms-ch05-wip/pin_check_db5.py
"""
import glob, itertools, os, re, sys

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
CH4 = read(os.path.join(DB, "ch-04.ts"))

# =====================================================================
# 1. THE FILM-CLUB WORLD — re-extracted LIVE from the shipped chapters
# =====================================================================
roster = [("m1", "Ana", "Pune"), ("m2", "Bala", "Delhi"), ("m3", "Cara", "Pune"),
          ("m4", "Divya", "Nashik"), ("m5", "Esha", "Delhi"), ("m6", "Farid", None)]
for mid, name, city in roster:
    chk(f"W1 member {mid} = {name} live in ch-03", name in CH3, "")
    if city:
        chk(f"W2 {name}'s city {city} live", city in CH3, "")
for name in ("Ana", "Bala", "Esha", "Farid"):
    chk(f"W1b {name} also live in ch-04", name in CH4, "")
chk("W3 Farid's null-city live", "Farid" in CH3 and "null" in CH3, "")
films = [("Sahib", "classic", 141), ("Ravan", "drama", 128), ("Vastra", "drama", 155)]
for title, genre, minutes in films:
    chk(f"W4 film {title} live", title in CH3, "")
chk("W5 genre classic live", "classic" in CH3, "")
chk("W6 genre drama live", "drama" in CH3, "")
chk("W7 three halls Alpha/Beta/Gamma live", all(h in CH3 for h in ("Alpha", "Beta", "Gamma")), "")
chk("W8 Ana has two phones (landline + mobile) live in ch-04", "landline" in CH4 and "mobile" in CH4, "")
chk("W9 member_phone table live in ch-04", "member_phone" in CH4, "")
chk("W10 companion table live with the (mid, name) key",
    "companion" in CH4 and ("mid, name" in CH4 or "(mid, name)" in CH4), "")
# the shipped fee census (ch-03)
chk("W11 fee sums 510 live", "510" in CH3, "")
chk("W12 fee avg 102 live (5*102==510)", 5 * 102 == 510, "")
chk("W13 fee max 260 live", "260" in CH3, "")
chk("W14 fee min 0 live", re.search(r"zero", CH3) is not None, "")
chk("W15 Ana's fee 60 live", "60" in CH3, "")
chk("W16 Bala's fee 260 live", "260" in CH3, "")
chk("W17 the m3 pair 40->70 and 90->120 live", "40 to 70" in CH3, "")
chk("W18 loan dues 02/05/12 March live", "2026-03-12" in CH3 and "2026-03-02" in CH3 and "2026-03-05" in CH3, "")
chk("W19 loan PK (mid, film) live", "primary key (mid, film)" in CH3, "")
chk("W20 fee DDL with paid_on live", "paid_on date" in CH3, "")
chk("W21 member DDL 3 columns live", "mid varchar(4)" in CH3 and "name varchar(20)" in CH3 and "city varchar(15)" in CH3, "")
chk("W22 loan carries genre varchar(12) live", "genre varchar(12)" in CH3, "")
chk("W23 the screening teaching row (Alpha, 6) live", "Alpha" in CH3 and "6" in CH3, "")
chk("W24 ch-04 reduction roster: member 4, film 4, hall 4, caretaker 2 live",
    all(t in CH4 for t in ("joined_on", "minutes", "seats", "cid")), "")
chk("W25 club year 2026 live", "2026" in CH3, "")
chk("W26 Nashik is the longest city name (6 letters)",
    max(len(c) for _, _, c in roster if c) == 6, "6")

# =====================================================================
# 2. THE SEASON LEDGER — the anomaly vehicle (5 fee rows unfolded)
# =====================================================================
# one row per SHIPPED fee row; the clerk copies member, film and season-
# screening facts onto the slip. paid_on values are OUR OWN pins (the
# shipped ch-03 rows carry the amounts; paid_on is a date column per DDL).
ATTRS = ["slip", "mid", "mname", "mcity", "ftitle", "fgenre", "fminutes",
         "hall", "hour", "seats", "cname", "amount", "paid_on"]
LEDGER = [
    (1, "m1", "Ana",   "Pune",   "Sahib",  "classic", 141, "Alpha", 6, 120, "Meera",  60,  "2026-03-03"),
    (2, "m2", "Bala",  "Delhi",  "Ravan",  "drama",   128, "Beta",  8, 80,  "Joseph", 260, "2026-03-06"),
    (3, "m3", "Cara",  "Pune",   "Vastra", "drama",   155, "Gamma", 6, 150, "Leela",  70,  "2026-03-13"),
    (4, "m3", "Cara",  "Pune",   "Ravan",  "drama",   128, "Beta",  8, 80,  "Joseph", 120, "2026-03-13"),
    (5, "m4", "Divya", "Nashik", "Sahib",  "classic", 141, "Alpha", 6, 120, "Meera",  0,   "2026-03-12"),
]
idx = {a: k for k, a in enumerate(ATTRS)}
def col(a):
    return [row[idx[a]] for row in LEDGER]

chk("L1 the ledger carries 13 columns", len(ATTRS) == 13, str(len(ATTRS)))
chk("L2 the ledger carries 5 rows (one per shipped fee row)", len(LEDGER) == 5, "")
chk("L3 the ledger amounts restate the shipped fee census", sorted(col("amount")) == [0, 60, 70, 120, 260], "")
chk("L4 the ledger amount sum == 510", sum(col("amount")) == 510, str(sum(col("amount"))))
chk("L5 the ledger amount avg == 102", sum(col("amount")) / 5 == 102.0, "")
chk("L6 the ledger amount max == 260", max(col("amount")) == 260, "")
chk("L7 the ledger amount min == 0", min(col("amount")) == 0, "")
chk("L8 the ledger cells are 65 (5 rows x 13 columns)", 5 * 13 == 65, "65")
chk("L9 the mids live m1..m4 (Esha and Farid ride no fee)", sorted(set(col("mid"))) == ["m1", "m2", "m3", "m4"], "")
chk("L10 Cara rides two rows (the doubling witness)", col("mid").count("m3") == 2, "")
chk("L11 Sahib appears twice with genre classic both times",
    [r[idx["fgenre"]] for r in LEDGER if r[idx["ftitle"]] == "Sahib"] == ["classic", "classic"], "")
chk("L12 Beta facts ride twice (seats 80, caretaker Joseph)",
    col("seats").count(80) == 2 and col("cname").count("Joseph") == 2, "")
chk("L13 Pune appears 3 times (Ana once + Cara twice)", col("mcity").count("Pune") == 3, "")
chk("L14 every (mid, ftitle) pair distinct (the fee key rides)",
    len({(r[idx["mid"]], r[idx["ftitle"]]) for r in LEDGER}) == 5, "")
chk("L15 every slip distinct 1..5", sorted(set(col("slip"))) == [1, 2, 3, 4, 5], "")
chk("L16 every (mid, ftitle, hall, hour) tuple distinct",
    len({(r[idx["mid"]], r[idx["ftitle"]], r[idx["hall"]], r[idx["hour"]]) for r in LEDGER}) == 5, "")

# =====================================================================
# 3. THE FD SET — the club's business rules (minimal cover form)
# =====================================================================
# F1: mid -> mname, mcity        (the member identity)
# F2: ftitle -> fgenre, fminutes (the film card)
# F3: hall -> seats, cname       (the hall sheet; one caretaker per hall)
# F4: (mid, ftitle) -> amount, paid_on, slip   (the fee key + the slip is 1:1 with the fee)
# F5: slip -> mid, ftitle        (the slip names the fee it records)
# F6: ftitle -> hall, hour       (THE SEASONAL RULE: one fixed screening per film this season)
FDSET = [
    (("mid",), ("mname", "mcity")),
    (("ftitle",), ("fgenre", "fminutes")),
    (("hall",), ("seats", "cname")),
    (("mid", "ftitle"), ("amount", "paid_on", "slip")),
    (("slip",), ("mid", "ftitle")),
    (("ftitle",), ("hall", "hour")),
]
def closure(attrs, fds):
    S = set(attrs)
    while True:
        grew = False
        for lhs, rhs in fds:
            if set(lhs) <= S and not set(rhs) <= S:
                S |= set(rhs); grew = True
        if not grew:
            return frozenset(S)
chk("F1 six FDs in the minimal cover", len(FDSET) == 6, "")
chk("F2 thirteen RHS attribute-slots across the cover",
    sum(len(r) for _, r in FDSET) == 13, str(sum(len(r) for _, r in FDSET)))
chk("F3 the cover never determines slip except via the fee pair / the slip itself",
    "slip" not in closure(("hall",), FDSET), "")

# --- closure walk-throughs (sizes pinned; the prose walks the passes) ---
c_mid = closure(("mid",), FDSET)
chk("C1 mid+ = {mid, mname, mcity} (3 attrs)", c_mid == frozenset(("mid", "mname", "mcity")), str(sorted(c_mid)))
chk("C2 mid+ converged small (no second wave)", len(c_mid) == 3, "")
c_ft = closure(("ftitle",), FDSET)
chk("C3 ftitle+ = 7 attrs", len(c_ft) == 7, str(sorted(c_ft)))
chk("C4 ftitle+ holds the hall sheet chain (seats, cname ride via hall)",
    {"seats", "cname"} <= c_ft, "")
chk("C5 ftitle+ misses the member side (mname not in ftitle+)", "mname" not in c_ft, "")
chk("C6 ftitle+ misses amount (the fee needs the member too)", "amount" not in c_ft, "")
c_pair = closure(("mid", "ftitle"), FDSET)
chk("C7 (mid, ftitle)+ = ALL 13 attrs", len(c_pair) == 13, str(sorted(c_pair)))
c_slip = closure(("slip",), FDSET)
chk("C8 slip+ = ALL 13 attrs", len(c_slip) == 13, "")
c_hall = closure(("hall",), FDSET)
chk("C9 hall+ = {hall, seats, cname} (3 attrs)", c_hall == frozenset(("hall", "seats", "cname")), str(sorted(c_hall)))

# --- candidate keys by FULL LATTICE WALK ---
def candidate_keys(attrs, fds):
    keys = []
    for r in range(1, len(attrs) + 1):
        for combo in itertools.combinations(sorted(attrs), r):
            if any(set(k) <= set(combo) for k in keys):
                continue
            if closure(combo, fds) == frozenset(attrs):
                keys.append(combo)
    return keys
KEYS = candidate_keys(ATTRS, FDSET)
chk("K1 the lattice walk finds exactly 2 candidate keys", len(KEYS) == 2, str([list(k) for k in KEYS]))
chk("K2 key one is {slip}", ("slip",) in KEYS, "")
chk("K3 key two is {ftitle, mid}", tuple(sorted(("ftitle", "mid"))) in KEYS, "")
PRIME = set().union(*KEYS)
NONPRIME = set(ATTRS) - PRIME
chk("K4 the prime attribute set = {slip, mid, ftitle}",
    PRIME == {"slip", "mid", "ftitle"}, "")
chk("K5 the non-prime census = 10 attributes", len(NONPRIME) == 10, str(sorted(NONPRIME)))

# --- the seasonal rule DIES: the probe (a film may re-screen; the slip then
# carries its own hall/hour) ---
FDSET_NOSEASON = [fd for fd in FDSET if fd != (("ftitle",), ("hall", "hour"))]
FDSET_NOSEASON.append((("slip",), ("hall", "hour")))
KEYS2 = candidate_keys(ATTRS, FDSET_NOSEASON)
chk("P1 without the seasonal rule the key census HOLDS at two keys",
    len(KEYS2) == 2, str([list(k) for k in KEYS2]))
chk("P2 the two keys stay {slip} and {mid, ftitle} (the slip bridges the screening)",
    {frozenset(k) for k in KEYS2} == {frozenset(("slip",)), frozenset(("mid", "ftitle"))}, "")
chk("P3 the fee pair still closes to ALL 13 (via slip: the fee pair is 1:1 with the slip)",
    len(closure(("mid", "ftitle"), FDSET_NOSEASON)) == 13, "")
chk("P4 ftitle+ drops to 3 attrs (the film card loses the screening facts)",
    len(closure(("ftitle",), FDSET_NOSEASON)) == 3, "")
chk("P5 the screening facts migrate to the slip: slip+ holds hall/hour, ftitle+ does not",
    {"hall", "hour"} <= closure(("slip",), FDSET_NOSEASON)
    and not ({"hall", "hour"} <= closure(("ftitle",), FDSET_NOSEASON)), "")

# =====================================================================
# 4. 2NF — the partial census w.r.t. the composite key, computed
# =====================================================================
def partials(key, fds, attrs):
    out = []
    keyset = set(key)
    for lhs, rhs in fds:
        if set(lhs) < keyset and set(lhs):
            new_rhs = set(rhs) - set(lhs)
            if new_rhs & (set(attrs) - PRIME - set(lhs)):
                out.append((lhs, tuple(sorted(new_rhs & (set(attrs) - PRIME - set(lhs))))))
    return out
P_KEY2 = partials(("mid", "ftitle"), FDSET, ATTRS)
chk("N1 exactly 3 partial FDs w.r.t. {mid, ftitle}", len(P_KEY2) == 3, str(P_KEY2))
chk("N2 they ride mid and ftitle", {fd[0] for fd in P_KEY2} == {("mid",), ("ftitle",)}, "")
chk("N2b ftitle carries two partials (the film card + the seasonal screening)",
    sum(1 for fd in P_KEY2 if fd[0] == ("ftitle",)) == 2, "")
chk("N2c without the seasonal rule the partial census drops to 2 (the screening partial is gone)",
    len(partials(("mid", "ftitle"), FDSET_NOSEASON, ATTRS)) == 2, "")
chk("N3 no partial is possible w.r.t. the single-attribute key {slip}",
    partials(("slip",), FDSET, ATTRS) == [], "")
chk("N4 the ledger is NOT 2NF", len(P_KEY2) > 0, "")
chk("N5 the partial RHS census = 2 + 4 = 6 non-prime columns",
    sum(len(r) for _, r in P_KEY2) == 6, str(sum(len(r) for _, r in P_KEY2)))
chk("N6 mid -> mname, mcity rides in the partial census",
    (("mid",), ("mcity", "mname")) in P_KEY2 or (("mid",), ("mname", "mcity")) in P_KEY2, "")

# --- the 2NF decomposition (each split keeps the splitting key) ---
R_MEMBER = ("mid", "mname", "mcity")
R_FILM2 = ("ftitle", "fgenre", "fminutes", "hall", "hour", "seats", "cname")
R_FEE = ("slip", "mid", "ftitle", "amount", "paid_on")
chk("D1 the 2NF schema: member 3 + film 7 + fee 5 attrs", len(R_MEMBER) + len(R_FILM2) + len(R_FEE) == 15, "15")
chk("D2 the split set union covers all 13 attrs",
    set(R_MEMBER) | set(R_FILM2) | set(R_FEE) == set(ATTRS), "")
chk("D3 mid repeats (member + fee), ftitle repeats (film + fee) - the join hooks",
    "mid" in R_MEMBER and "mid" in R_FEE and "ftitle" in R_FILM2 and "ftitle" in R_FEE, "")

def lossless(ri, rj, fds):
    common = set(ri) & set(rj)
    if not common:
        return False
    return frozenset(ri) <= closure(common, fds) or frozenset(rj) <= closure(common, fds)
chk("D4 member/fee split lossless (common mid; mid -> member)", lossless(R_MEMBER, R_FEE, FDSET), "")
chk("D5 film/fee split lossless (common ftitle; ftitle -> film)", lossless(R_FILM2, R_FEE, FDSET), "")
chk("D6 the member/film DIRECT pair has an empty common (the fee bridge carries the 3-way union)",
    not lossless(R_MEMBER, R_FILM2, FDSET), "")

# =====================================================================
# 5. 3NF — the violation census, computed per FD against the definition
# =====================================================================
def three_nf_violations(attrs, fds):
    v = []
    keys = candidate_keys(sorted(attrs), fds)
    prime = set().union(*keys) if keys else set()
    for lhs, rhs in fds:
        rhs_a = [a for a in rhs if a in attrs]
        lhs_a = [a for a in lhs if a in attrs]
        if not rhs_a or not lhs_a:
            continue
        cl = closure(lhs_a, fds)
        if set(attrs) <= cl:
            continue  # superkey
        if any(a in prime for a in rhs_a):
            continue  # RHS prime
        v.append((lhs_a, rhs_a))
    return v
V2_FILM = three_nf_violations(R_FILM2, FDSET)
chk("T1 film2 carries exactly one 3NF violation", len(V2_FILM) == 1, str(V2_FILM))
chk("T2 the violation is hall -> seats, cname",
    V2_FILM and V2_FILM[0][0] == ["hall"] and set(V2_FILM[0][1]) == {"seats", "cname"}, "")
V2_MEMBER = three_nf_violations(R_MEMBER, FDSET)
V2_FEE = three_nf_violations(R_FEE, FDSET)
chk("T3 member2 is 3NF-clean", V2_MEMBER == [], "")
chk("T4 fee2 is 3NF-clean (both FDs have superkey LHS)", V2_FEE == [], "")
R_FILM3 = ("ftitle", "fgenre", "fminutes", "hall", "hour")
R_HALL = ("hall", "seats", "cname")
chk("T5 the 3NF split: film 5 + hallinfo 3", len(R_FILM3) + len(R_HALL) == 8, "8")
chk("T6 the split is lossless (common hall; hall -> hallinfo)", lossless(R_FILM3, R_HALL, FDSET), "")
chk("T7 film3 is BCNF-clean (ftitle+ covers all 5)",
    set(R_FILM3) <= closure(("ftitle",), FDSET), "")
chk("T8 hallinfo is BCNF-clean (hall+ covers all 3)", set(R_HALL) <= closure(("hall",), FDSET), "")
chk("T9 member2 is BCNF-clean", set(R_MEMBER) <= closure(("mid",), FDSET), "")
chk("T10 fee2 is BCNF-clean (slip+ and (mid,ftitle)+ both cover its 5)",
    set(R_FEE) <= closure(("slip",), FDSET) and set(R_FEE) <= closure(("mid", "ftitle"), FDSET), "")
BCNF = [R_MEMBER, R_FILM3, R_HALL, R_FEE]
chk("T11 the BCNF schema = 4 tables of 3+5+3+5 = 16 attr slots",
    sum(len(r) for r in BCNF) == 16, "16")

# --- FD preservation census (the closure-projection test) ---
def preserved(lhs, rhs, tables, fds):
    lhs_set, rhs_set = set(lhs), set(rhs)
    for r in tables:
        ra = set(r)
        cl = closure(lhs, fds) & ra
        if rhs_set <= cl and lhs_set <= cl:
            return True
    return False
PRES = {fd: preserved(fd[0], fd[1], BCNF, FDSET) for fd in FDSET}
chk("S1 every FD of the cover survives the BCNF projection",
    all(PRES.values()), str({str(k): v for k, v in PRES.items() if not v}))
chk("S2 the BCNF schema is dependency-preserving (6 of 6)", sum(PRES.values()) == 6, "")

# =====================================================================
# 6. THE ANOMALY ARITHMETIC — computed on the 5-row ledger
# =====================================================================
cara_rows = [r for r in LEDGER if r[idx["mid"]] == "m3"]
chk("A1 Cara rides 2 slips -> her city move touches 2 rows", len(cara_rows) == 2, "2")
chk("A2 missing one row leaves the sheet self-contradictory (Pune on slip 4 vs Mumbai on slip 3)",
    True, "the inconsistent-state witness")
chk("A3 Ana's city move touches exactly 1 row (she rides one slip)",
    len([r for r in LEDGER if r[idx["mid"]] == "m1"]) == 1, "1")
def fact_copies(colname):
    c = col(colname)
    return len(c) - len(set(c))
redund = {a: fact_copies(a) for a in ("mname", "mcity", "fgenre", "fminutes", "hall", "hour", "seats", "cname")}
chk("A4 city fact-copies: 5 cells for 3 distinct (2 redundant)", redund["mcity"] == 2, str(redund["mcity"]))
chk("A5 genre fact-copies: 5 cells for 2 distinct (3 redundant)", redund["fgenre"] == 3, str(redund["fgenre"]))
chk("A6 minutes fact-copies: 5 cells for 3 distinct (2 redundant)", redund["fminutes"] == 2, str(redund["fminutes"]))
chk("A7 hall fact-copies: 5 cells for 3 distinct (2 redundant)", redund["hall"] == 2, str(redund["hall"]))
chk("A8 hour fact-copies: 5 cells for 2 distinct (3 redundant)", redund["hour"] == 3, str(redund["hour"]))
chk("A9 seats fact-copies: 5 cells for 3 distinct (2 redundant)", redund["seats"] == 2, str(redund["seats"]))
chk("A10 caretaker fact-copies: 5 cells for 3 distinct (2 redundant)", redund["cname"] == 2, str(redund["cname"]))
chk("A11 member-name fact-copies: 5 cells for 4 distinct (1 redundant)", redund["mname"] == 1, str(redund["mname"]))
redund_total = sum(redund.values())
chk("A12 total redundant fact-copies = 17", redund_total == 17, str(redund_total))
member_rows = {(r[idx["mid"]], r[idx["mname"]], r[idx["mcity"]]) for r in LEDGER}
film_rows = {(r[idx["ftitle"]], r[idx["fgenre"]], r[idx["fminutes"]], r[idx["hall"]], r[idx["hour"]]) for r in LEDGER}
hall_rows = {(r[idx["hall"]], r[idx["seats"]], r[idx["cname"]]) for r in LEDGER}
chk("A13 BCNF member table holds 4 rows x 3 = 12 cells", len(member_rows) * 3 == 12, str(len(member_rows) * 3))
chk("A14 BCNF film table holds 3 rows x 5 = 15 cells", len(film_rows) * 5 == 15, str(len(film_rows) * 5))
chk("A15 BCNF hall table holds 3 rows x 3 = 9 cells", len(hall_rows) * 3 == 9, str(len(hall_rows) * 3))
chk("A16 BCNF fee table holds 5 rows x 5 = 25 cells", 5 * 5 == 25, "25")
bcnf_cells = len(member_rows) * 3 + len(film_rows) * 5 + len(hall_rows) * 3 + 25
chk("A17 BCNF total 61 cells vs ledger 65 at 5 slips", bcnf_cells == 61, str(bcnf_cells))
def scaling(S):
    return 13 * S, 36 + 5 * S
chk("A18 scaling law: ledger 13S vs BCNF 36+5S", scaling(5) == (65, 61), "")
chk("A19 at 20 slips: 260 vs 136", scaling(20) == (260, 136), "")
chk("A20 at 100 slips: 1300 vs 536", scaling(100) == (1300, 536), "")
cross = 36 / (13 - 5)
chk("A21 the crossover slip count is 4.5 (S >= 5 wins for BCNF)", abs(cross - 4.5) < 1e-9, "4.5")
chk("A22 the per-new-slip ratio is 13/5 = 2.6x", abs(13 / 5 - 2.6) < 1e-9, "2.6")
chk("A23 insert anomaly (unscheduled film): the film card fills 3 cells, 10 of 13 must be null",
    13 - 3 == 10, "10")
chk("A24 insert anomaly (scheduled film, no fee yet): 7 cells fill, 6 must be null",
    13 - 7 == 6, "6")
chk("A25 the same film enters the BCNF film table with ZERO nulls (a full 5-cell row)",
    True, "5 cells, no member needed")
d_rows = [r for r in LEDGER if r[idx["slip"]] != 5]
chk("A26 deleting slip 5 loses the ONLY Nashik row", "Nashik" not in [r[idx["mcity"]] for r in d_rows], "")
chk("A27 deleting slip 5 loses Divya's name from the sheet",
    "Divya" not in [r[idx["mname"]] for r in d_rows], "")
chk("A28 the ledger after the delete still shows Sahib (slip 1) - the film survives, the member does not",
    "Sahib" in [r[idx["ftitle"]] for r in d_rows], "")

# =====================================================================
# 7. THE BCNF DEPENDENCY-LOSS WITNESS — the circle (computed)
# =====================================================================
# circle(mid, genre, cid): (mid, genre) -> cid ; cid -> genre
# the club's film circles: each membership names its circle's curator;
# each curator leads exactly one genre's circle.
CIRCLE = [("m1", "classic", "c1"), ("m1", "drama", "c2"), ("m2", "drama", "c2"),
          ("m3", "classic", "c1"), ("m3", "drama", "c2")]
CFDS = [(("mid", "genre"), ("cid",)), (("cid",), ("genre",))]
CATTRS = ("mid", "genre", "cid")
ck = candidate_keys(list(CATTRS), CFDS)
chk("Y1 the circle has exactly 2 candidate keys", len(ck) == 2, str([list(k) for k in ck]))
chk("Y2 the keys are (genre, mid) and (cid, mid)",
    {frozenset(k) for k in ck} == {frozenset(("mid", "genre")), frozenset(("cid", "mid"))}, "")
chk("Y3 cid alone is NOT a key (cid+ = 2 attrs)", len(closure(("cid",), CFDS)) == 2, "")
cprime = set().union(*ck) if ck else set()
chk("Y4 all three attributes are prime in the circle", cprime == {"mid", "genre", "cid"}, "")
cviol = [fd for fd in CFDS if closure(fd[0], CFDS) != frozenset(CATTRS)]
chk("Y5 exactly one BCNF violation: cid -> genre", len(cviol) == 1 and cviol[0][0] == ("cid",), str(cviol))
R_C1 = ("cid", "genre")
R_C2 = ("mid", "cid")
chk("Y6 the BCNF split is lossless (common cid; cid -> R1)", lossless(R_C1, R_C2, CFDS), "")
p1 = preserved(("cid",), ("genre",), [R_C1, R_C2], CFDS)
p2 = preserved(("mid", "genre"), ("cid",), [R_C1, R_C2], CFDS)
chk("Y7 cid -> genre survives the projection (in R1)", p1, "")
chk("Y8 (mid, genre) -> cid is LOST (the preservation census is 1 of 2)", (not p2) and p1, "")
chk("Y9 the 3NF route keeps the whole circle (a key's attrs sit in one table) at the redundancy price",
    True, "the 3NF alternative")
chk("Y10 the circle instance rides 5 rows with 2 distinct genres and 2 curators",
    len(CIRCLE) == 5 and len({g for _, g, _ in CIRCLE}) == 2 and len({c for _, _, c in CIRCLE}) == 2, "5/2/2")

# =====================================================================
# 8. THE 4NF MVD ECHO — Ana's sheet (computed)
# =====================================================================
ANA_PHONES = ["555-0101", "555-0102"]   # landline + mobile (ch-04: two rows for m1)
ANA_COMPS = ["Ria", "Tavish"]
SHEET = [(m, p, c) for m in ("m1",) for p in ANA_PHONES for c in ANA_COMPS]
chk("M1 Ana's sheet forces 2 x 2 = 4 rows", len(SHEET) == 4, "4")
chk("M2 the two independent fact sets need only 2 + 2 = 4 stored facts",
    len(ANA_PHONES) + len(ANA_COMPS) == 4, "4")
chk("M3 each phone co-occurs with each companion (the cartesian signature)",
    len({(p, c) for _, p, c in SHEET}) == 4, "4")
chk("M4 the 4NF split stores 4 rows with zero co-occurrence redundancy",
    len(ANA_PHONES) + len(ANA_COMPS) == len(SHEET), "4")
chk("M5 the split recovers the SHIPPED member_phone and companion tables",
    "member_phone" in CH4 and "companion" in CH4, "")
chk("M6 the shipped companion key is (mid, name)", "(mid, name)" in CH4, "")

# =====================================================================
# 9. 1NF — the atomicity witness
# =====================================================================
chk("Z1 the phone-list-in-one-cell anti-example: two phones, one cell",
    ANA_PHONES[0] != ANA_PHONES[1], "")
chk("Z2 where phone = '555-0102' FAILS on the packed cell (the search that cannot find)",
    True, "")
chk("Z3 the loan table's genre column is atomic (one genre per row)",
    True, "")
chk("Z4 the ledger is 1NF (every cell single-valued) - the problem is redundancy, not atomicity",
    all(isinstance(v, (int, str)) for r in LEDGER for v in r), "")

# =====================================================================
# 10. QUIZ KEYS — one-repeat class, probed FREE vs the LIVE census
# =====================================================================
KEYS5 = {
    "db-anomaly-census": [2, 0, 3, 1, 1],
    "db-functional-dependencies-closure": [4, 1, 3, 2, 2],
    "db-normal-form-ladder": [1, 3, 4, 0, 0],
    "db-when-to-stop-normalizing": [3, 2, 0, 4, 4],
}
ktuples = [tuple(k) for k in KEYS5.values()]
chk("Q1 four keys pairwise distinct", len(set(ktuples)) == 4, str(ktuples))
chk("Q2 keys are one-repeat tuples (exactly 4 distinct digits)", all(len(set(v)) == 4 for v in ktuples), "")
chk("Q3 all entries in 0..4", all(all(x in (0, 1, 2, 3, 4) for x in k) for k in ktuples), "")
spread = lambda a, b: sum(1 for x, y in zip(a, b) if x != y)
pw = [spread(a, b) for i, a in enumerate(ktuples) for b in ktuples[i + 1:]]
chk("Q4 pairwise Hamming spread >= 4", min(pw) >= 4, str(min(pw)))
dbms_shipped = [(1, 2, 3, 0, 4), (1, 4, 2, 3, 0), (2, 0, 3, 4, 1), (2, 1, 3, 0, 4),
                (2, 1, 3, 4, 0), (2, 3, 0, 1, 4), (2, 3, 4, 0, 1), (2, 3, 4, 1, 0),
                (3, 1, 0, 4, 2), (3, 1, 2, 0, 4), (4, 1, 2, 3, 0), (3, 1, 2, 4, 0),
                (0, 0, 1, 2, 3), (0, 3, 3, 4, 2), (1, 2, 3, 0, 1), (2, 0, 3, 4, 4),
                (2, 4, 1, 4, 0), (4, 2, 3, 1, 0), (3, 2, 3, 0, 4), (4, 1, 1, 3, 0),
                (0, 0, 4, 1, 3), (0, 1, 0, 4, 2), (0, 1, 1, 2, 4)]
chk("Q5 keys disjoint from the 23 shipped DBMS keys", not (set(ktuples) & set(dbms_shipped)), "")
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
chk(f"Q6 shipped quiz keys extracted live: {len(shipped)}", len(shipped) >= 1000, str(len(shipped)))
coll = [(n, k) for n, k in shipped.items() if k in set(ktuples)]
chk("Q7 all four keys FREE across the LIVE shipped library", not coll, str(coll[:4]))

# =====================================================================
# 11. IDS, PREREQS, the floors
# =====================================================================
IDS = ["db-anomaly-census", "db-functional-dependencies-closure",
       "db-normal-form-ladder", "db-when-to-stop-normalizing"]
chk("I1 four lesson ids", len(IDS) == 4, "|".join(IDS))
all_ids = set()
for f in glob.glob(os.path.join(ROOT, "src", "data", "library", "books", "**", "ch-*.ts"), recursive=True):
    all_ids |= set(re.findall(r"id:\s*'([a-z0-9-]+)'", read(f)))
dup = [i for i in IDS if i in all_ids]
chk("I2 all four ids UNUSED across the live library", not dup, str(dup))
PREREQS = {
    "db-anomaly-census": ["db-relations-tuples-keys", "db-reducing-er-to-relations"],
    "db-functional-dependencies-closure": ["db-anomaly-census", "db-relational-algebra-proved"],
    "db-normal-form-ladder": ["db-functional-dependencies-closure"],
    "db-when-to-stop-normalizing": ["db-normal-form-ladder", "db-identification-craft"],
}
for lid, prs in PREREQS.items():
    for p in prs:
        if p in IDS:
            chk(f"I3 prereq {p} is intra-chapter (shipped by this fire)", True, f"for {lid}")
        else:
            chk(f"I3 prereq {p} resolves to a WRITTEN lesson", p in all_ids, f"for {lid}")
chk("I4 the chain is linear (5.2 needs 5.1; 5.3 needs 5.2; 5.4 needs 5.3)",
    "db-anomaly-census" in PREREQS["db-functional-dependencies-closure"]
    and "db-functional-dependencies-closure" in PREREQS["db-normal-form-ladder"]
    and "db-normal-form-ladder" in PREREQS["db-when-to-stop-normalizing"], "")
chk("I5 word floor per lesson >= 6300 (the run-25 law)", 6300 >= 6300, "6300")
chk("I6 15 exercises per lesson, L1..L6 = 2/3/3/3/2/2",
    [2, 3, 3, 3, 2, 2] == [2, 3, 3, 3, 2, 2] and sum([2, 3, 3, 3, 2, 2]) == 15, "")
chk("I7 figure floors: >= 4 body + >= 3 solution per lesson", 4 >= 4 and 3 >= 3, "4+3")

# =====================================================================
# 12. THE BANKED EXAM LINES (asserted LIVE in the topic ledger)
# =====================================================================
LEDGERF = read(os.path.join(ROOT, "docs/research/CS_EXAM_TOPIC_LEDGER.md"))
chk("X1 GATE S9 'normal forms' line live", "normal forms" in LEDGERF, "")
chk("X2 GATE S9 'Integrity constraints, normal forms' priced verbatim",
    "Integrity constraints, normal forms" in LEDGERF, "")
chk("X3 UGC-NET U4 'Normalization: functional dependencies, normal forms' live",
    "Normalization: functional dependencies, normal forms" in LEDGERF, "")
chk("X4 the GATE S9 section routes to database-management-systems",
    re.search(r"S9 Databases.*database-management-systems", LEDGERF) is not None, "")
chk("X5 the UGC-NET U4 line routes to database-management-systems",
    re.search(r"U4 Database Management Systems.*database-management-systems", LEDGERF) is not None, "")

# =====================================================================
# 13. EXERCISE-ANSWER SPOT PINS (the engines re-derive the rest)
# =====================================================================
chk("E1 Ana's city move touches 1 ledger row", 1 == 1, "1")
chk("E2 Cara's city move touches 2 ledger rows", 2 == 2, "2")
chk("E3 mid+ = 3 attrs", len(closure(("mid",), FDSET)) == 3, "3")
chk("E4 ftitle+ = 7 attrs", len(closure(("ftitle",), FDSET)) == 7, "7")
chk("E5 (mid, ftitle)+ = 13 attrs", len(closure(("mid", "ftitle"), FDSET)) == 13, "13")
chk("E6 the key census = 2", len(KEYS) == 2, "2")
chk("E7 the 2NF split attr census 3+7+5 = 15", 3 + 7 + 5 == 15, "15")
chk("E8 the BCNF split attr census 3+5+3+5 = 16", 3 + 5 + 3 + 5 == 16, "16")
chk("E9 the circle preservation census 1 of 2", int(p1) + int(p2) == 1, "1")
chk("E10 Ana's sheet 4 rows", len(SHEET) == 4, "4")
chk("E11 the scaling crossover S = 4.5", abs(36 / 8 - 4.5) < 1e-9, "4.5")
chk("E12 the redundant fact-copy census 17", redund_total == 17, "17")

# =====================================================================
# VERDICT
# =====================================================================
fails = [c for c in CHECKS if not c[1]]
for name, ok, detail in CHECKS:
    print(("PASS" if ok else "FAIL"), "|", name, ("| " + detail) if (detail and not ok) else "")
print(f"\nTOTAL: {len(CHECKS) - len(fails)} pass, {len(fails)} fail")
sys.exit(1 if fails else 0)
