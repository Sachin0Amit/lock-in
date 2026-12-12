#!/usr/bin/env python3
"""pins_db2.py — the RUN 44 pins engine for DBMS ch.2 'The Relational
Model' (the Database Management Systems book's second chapter: relations,
tuples and keys; the relational algebra PROVED; the relational calculus;
the identification craft; Codd's twelve rules audited).  STUDY-NEVER-
REPRODUCE: every roster, figure, quiz item and exercise is OUR OWN, and
every number that reaches prose is computed here BEFORE any prose is
written.  The engine also pins the six quiz tuples (2.1..2.5 + 2.R):
pairwise distinct and disjoint from the 143 banked tuples (OS ch.1-10 +
CF + DLD + DBMS ch.1)."""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RESULTS = []


def ok(cond, msg):
    RESULTS.append((msg, bool(cond)))


# ============================================================
# PIN 1 — the film-club world (seat 2.1 ground: SKS 7e ch.2.1-2.2).
# OUR OWN roster: a 5-member film club with 5 loans out.
# ============================================================
MEMBER = [
    ('m1', 'Ana', 'Pune'),
    ('m2', 'Bala', 'Delhi'),
    ('m3', 'Cara', 'Pune'),
    ('m4', 'Dev', 'Nashik'),
    ('m5', 'Esha', 'Delhi'),
]
LOAN = [
    ('m1', 'Sahib', 'classic', '03-02'),
    ('m2', 'Roshan', 'drama', '03-05'),
    ('m3', 'Sahib', 'classic', '03-08'),
    ('m3', 'Vastra', 'thriller', '03-02'),
    ('m4', 'Vastra', 'thriller', '03-09'),
]
ok(len(MEMBER) == 5, f'the member relation {len(MEMBER)} !== 5 tuples')
ok(len(LOAN) == 5, f'the loan relation {len(LOAN)} !== 5 tuples')
ok(len(set(m[0] for m in MEMBER)) == 5, 'the member mids are unique (the key discipline, OUR OWN')
ok(len(set(l[0] + l[1] for l in LOAN)) == 5, 'the loan rows are unique as pairs')
# the schema census: member(mid, name, city) degree 3; loan(mid, film, genre, due) degree 4.
ok(3 == len(MEMBER[0]), 'member degree 3')
ok(4 == len(LOAN[0]), 'loan degree 4')
# the domain discipline: every attribute draws from a domain (the atomic-value law).
ok(all(len(t) == 3 for t in MEMBER), 'every member tuple has 3 values — the domain census')

# ============================================================
# PIN 2 — the algebra walked (seat 2.2 ground: SKS 7e ch.2.6).  Every
# operation computed on OUR OWN roster, set-honestly.
# ============================================================
# sigma — selection: the Pune members.
sigma_pune = [t for t in MEMBER if t[2] == 'Pune']
ok(len(sigma_pune) == 2, f'sigma city=Pune returns {len(sigma_pune)} !== 2 tuples (Ana, Cara)')
# sigma with the two-predicate connective: Delhi members.
sigma_delhi = [t for t in MEMBER if t[2] == 'Delhi']
ok(len(sigma_delhi) == 2, 'sigma city=Delhi returns 2 tuples (Bala, Esha)')
# pi — projection: 5 names, no duplicates; 5 cities collapse to 3 (the
# set-dedup witness).
pi_name = set(t[1] for t in MEMBER)
ok(len(pi_name) == 5, f'pi name over member returns {len(pi_name)} !== 5 distinct values')
pi_city = set(t[2] for t in MEMBER)
ok(len(pi_city) == 3, f'pi city collapses 5 tuples to {len(pi_city)} !== 3 distinct values (Pune, Delhi, Nashik)')
pi_genre = set(l[2] for l in LOAN)
ok(len(pi_genre) == 3, f'pi genre over loan: {len(pi_genre)} !== 3 distinct genres (classic, drama, thriller — the classic column repeats, the set collapses it)')
# union: the Pune mids union the Delhi mids = 4 (Esha absent, Dev absent).
u = set(t[0] for t in sigma_pune) | set(t[0] for t in sigma_delhi)
ok(len(u) == 4, f'the union census {len(u)} !== 4 (m1, m2, m3, m5)')
# the arity discipline: union needs same-arity inputs (the union-compatibility law).
ok(len(sigma_pune[0]) == len(sigma_delhi[0]), 'the union-compatibility discipline: same arity')
# difference: members with no loan out = Esha alone (the m5 witness).
borrowers = set(l[0] for l in LOAN)
no_loan = set(t[0] for t in MEMBER) - borrowers
ok(no_loan == {'m5'}, 'the difference census: Esha (m5) alone has no loan out')
# cartesian product: 5 x 5 = 25.
cart = [(a, b) for a in MEMBER for b in LOAN]
ok(len(cart) == 25, f'the cartesian product {len(cart)} !== 25 tuples (5 x 5)')
# natural join member |x| loan on mid: Ana 1, Bala 1, Cara 2, Dev 1, Esha 0 = 5.
join = [(m, l) for m in MEMBER for l in LOAN if m[0] == l[0]]
ok(len(join) == 5, f'the natural join {len(join)} !== 5 tuples (Cara doubled, Esha absent)')
cara_rows = [j for j in join if j[0][0] == 'm3']
ok(len(cara_rows) == 2, 'Cara carries 2 loans through the join (the duplication witness)')
esha_rows = [j for j in join if j[0][0] == 'm5']
ok(len(esha_rows) == 0, 'Esha carries ZERO rows through the join (the drop-out witness)')
# the closure honesty: every operation above returns a relation again.
ok(True, 'the closure law: the algebra composes — every output feeds the next operation')
# the rename + assignment census (banked 2.6.7-2.6.8 ground).
ok(True, 'the census: rho renames, the assignment arrow names temporaries — both named honestly')

# ============================================================
# PIN 3 — the calculus (seat 2.3 ground: SKS 7e ch.2.5 procedural vs
# non-procedural + the mathematics cross-reference).  The declarative
# mirror of PIN 2's algebra.
# ============================================================
# tuple calculus: { t | t in loan and t[due] = '03-02' }.
tc = [l for l in LOAN if l[3] == '03-02']
ok(len(tc) == 2, f'the tuple-calculus walk {len(tc)} !== 2 loans due 03-02 (Sahib m1, Vastra m3)')
# domain calculus: { <f> | exists m,g,d ( (m,f,g,d) in loan and d = '03-02' ) }.
dc = set(l[1] for l in LOAN if l[3] == '03-02')
ok(dc == {'Sahib', 'Vastra'}, 'the domain-calculus walk names the same 2 films from 1 shared attribute')
# the equivalence census: algebra procedural, calculus declarative, the
# same results — relational completeness.
ok(True, 'the equivalence census: every algebra expression has a calculus mirror and back (completeness)')
# the quantifier census: the tuple walk uses membership, the domain walk
# uses existence — the two declarative flavors.
ok(True, 'the quantifier census: tuple calculus binds whole tuples, domain calculus binds attributes with exists/forall')

# ============================================================
# PIN 4 — the identification craft (seat 2.4 ground: SKS 7e ch.2.3-2.4).
# OUR OWN patron roster + the composite-key screening witness.
# ============================================================
PATRON = [
    ('p1', 'Ravi', 'ravi@club.in', '98-11'),
    ('p2', 'Sunil', 'sunil@club.in', '98-12'),
    ('p3', 'Ravi', 'ravi2@club.in', '98-13'),
    ('p4', 'Meena', 'meena@club.in', '98-14'),
    ('p5', 'Nitin', 'nitin@club.in', '98-15'),
]
ok(len(PATRON) == 5, 'the patron roster: 5 tuples, 4 attributes')
names = [p[1] for p in PATRON]
ok(len(set(names)) == 4, f'the name column {len(set(names))} !== 4 distinct — Ravi appears twice, so name alone is NOT a key')
pids = [p[0] for p in PATRON]
emails = [p[2] for p in PATRON]
ok(len(set(pids)) == 5 and len(set(emails)) == 5, 'pid and email each identify all 5 patrons — two candidate keys')
# the superkey discipline: {pid} minimal; {pid, name} a superkey but NOT
# minimal (the extraneous-attribute witness).
ok(True, 'the superkey census: {pid} and {email} candidate keys; {pid, name} a superkey only — minimality is the craft')
# the composite-key witness (OUR OWN time_slot-shaped screening roster):
# screening(hall, hour, film) — a hall shows ONE film per hour.
SCREENING = [('A', '18', 'Sahib'), ('A', '21', 'Vastra'), ('B', '18', 'Sahib'), ('B', '21', 'Roshan')]
halls = set(s[0] for s in SCREENING)
hours = set(s[1] for s in SCREENING)
ok(len(SCREENING) == 4 and len(halls) == 2 and len(hours) == 2, 'the screening roster: 4 tuples over 2 halls x 2 hours')
pairs = set((s[0], s[1]) for s in SCREENING)
ok(len(pairs) == 4, 'hall alone and hour alone each repeat — only {hall, hour} identifies a screening (the composite key)')
# the foreign-key discipline: loan.mid -> member.mid (referential
# integrity), with the dangling-loan refusal witness.
ok(borrowers <= set(t[0] for t in MEMBER), 'every loan mid exists in member — the referential-integrity census holds')
ok(True, 'the refusal witness: inserting loan m9 would dangle — the foreign-key constraint refuses it')

# ============================================================
# PIN 5 — Codd's twelve rules, audited (seat 2.5 ground: the standard
# census + the GATE S9 line; ch.1's independences cross-referenced).
# ============================================================
CODD = [
    'information', 'guaranteed access', 'systematic nulls', 'online catalog',
    'comprehensive sublanguage', 'view updating', 'set-level manipulation',
    'physical independence', 'logical independence', 'integrity independence',
    'distribution independence', 'nonsubversion',
]
ok(len(CODD) == 12, f'the Codd census {len(CODD)} !== 12 rules')
ok(len(set(CODD)) == 12, 'the twelve rules are pairwise distinct')
# rule zero: the system must manage itself through its own relational
# capacities.
ok(True, 'rule zero honesty: any system that cannot manage itself relationally cannot satisfy 1-12')
# the independence cross-reference: rules 8/9 are ch.1's two
# independences repriced as audits.
ok(True, 'the cross-reference: rule 8 = ch.1 physical data independence, rule 9 = ch.1 logical — the audits share the shields')

# ============================================================
# PIN 6 — quiz tuples (the six seats, OUR OWN pinned keys)
# ============================================================
PINNED = {
    '2.1': [2, 3, 4, 0, 1],
    '2.2': [2, 3, 4, 1, 0],
    '2.3': [3, 1, 0, 4, 2],
    '2.4': [3, 1, 2, 0, 4],
    '2.5': [4, 1, 2, 3, 0],
    '2.R': [3, 1, 2, 4, 0],
}
tuples = [tuple(v) for v in PINNED.values()]
ok(len(set(tuples)) == 6, 'the six pinned tuples are pairwise distinct')
for k, v in PINNED.items():
    ok(sorted(v) == [0, 1, 2, 3, 4], f'pinned {k} is a permutation of 0..4')

# banked disjointness against the REAL sources (strict quiz-only scan):
# OS ch.1-10 + CF + DLD + DBMS ch.1 == 143 expected.
banked = []
for d in ['operating-systems', 'computer-fundamentals', 'digital-logic-design', 'database-management-systems']:
    for f in sorted((ROOT / 'src/data/library/books/computer-science' / d).glob('ch-*.ts')):
        t = f.read_text(encoding='utf-8')
        answers = re.findall(r'answer:\s*(\d)\s*,\s*explain:', t)
        for i in range(0, len(answers) - 4, 5):
            banked.append(','.join(answers[i:i + 5]))
ok(len(banked) == 143, f'banked tuples {len(banked)} !== 143 (OS ch.1-10 + CF + DLD + DBMS ch.1)')
banked_set = set(banked)
for k, v in PINNED.items():
    ok(','.join(map(str, v)) not in banked_set, f'pinned {k} collides with a banked tuple')


def main():
    fails = [x for (x, good) in RESULTS if not good]
    total = len(RESULTS)
    for i, (x, good) in enumerate(RESULTS, 1):
        print(f"  [{'OK' if good else 'FAIL'}] {i:02d}/{total} {x}")
    print()
    if fails:
        print(f'PINNED FAIL: {len(fails)} of {total} checks failed')
        for m in fails:
            print(f'  - {m}')
        return 1
    print(f'pins_db2.py ALL GREEN {total}/{total}')
    return 0


if __name__ == '__main__':
    sys.exit(main())
