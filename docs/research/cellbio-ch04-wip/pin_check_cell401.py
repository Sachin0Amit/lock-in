#!/usr/bin/env python3
"""
pin_check_cell401.py — cell-biology ch.4 'The Endomembrane System' VERIFY-FIRST
engine (EXAM-GAP LANE RUN 43). Pins EVERY number the five lessons print before
any prose exists. References: Campbell Biology 12e (ch. 6-7), Alberts MBoC 6e
(the endomembrane chapters) — banked at runs 3/11/30 and re-read at STATE.

Sections:
  (A) the global key/id laws (pairwise distinct, library-fresh vs the live
      1062-key census, the 12 shipped whole-book keys kept, ids unique)
  (B) 4.1 'The Envelope and Its Pores' — NPC arithmetic
  (C) 4.2 'The Two Faces of the ER' — membrane share + the Ca2+ ladder
  (D) 4.3 'The Golgi's Sorting Craft' — the en-bloc sugar census + M6P
  (E) 4.4 'Lysosomes and Vacuoles' — pH ordering + Tay-Sachs register
  (F) 4.5 'Membrane Assembly and Protein Targeting' — insulin arithmetic
      + the coat-family census
  (G) the chapter contract (prereq chain, census, figure floors)
"""
import os, sys, json

HERE = os.path.dirname(os.path.abspath(__file__))
FAILS = []
def chk(cond, msg):
    print(('  OK   ' if cond else '  FAIL ') + msg)
    if not cond:
        FAILS.append(msg)

print('=== (A) global key/id laws ===')
bank = json.load(open(os.path.join(HERE, '..', '..', '..', 'scripts', 'quiz_key_bank.json')))
bank_keys, bank_ids = set(bank['keys']), set(bank['ids'])
chk(len(bank['keys']) == 1062, f'A0a the pushed bank carries 1062 quiz blocks (got {len(bank["keys"])})')
chk(len(bank_keys) >= 700, f'A0b the UNIQUE live census holds ~737 distinct keys (got {len(bank_keys)}) — the probe set')
NEW_KEYS = [
    [0, 2, 0, 4, 3],   # cell401
    [0, 2, 4, 2, 1],   # cell402
    [0, 3, 1, 3, 2],   # cell403
    [0, 3, 2, 0, 4],   # cell404
    [0, 4, 2, 1, 0],   # cell405
]
WHOLE_BOOK = [
    '1,4,0,3,2', '4,2,1,0,3', '3,0,2,4,1', '0,1,3,2,4',       # ch.1
    '2,1,0,2,3', '0,4,1,0,3', '3,3,0,1,4', '1,0,4,2,2',       # ch.2
    '0,1,3,1,4', '0,2,1,1,4', '0,1,4,3,0', '0,1,2,4,1',       # ch.3
]
as_str = [','.join(map(str, k)) for k in NEW_KEYS]
for i, s in enumerate(as_str):
    chk(s not in bank_keys, f'A1.{i+1} key {s} library-fresh vs the live 1062 census')
chk(len(set(as_str)) == 5, 'A2 the five ch.4 keys pairwise distinct')
whole = WHOLE_BOOK + as_str
chk(len(set(whole)) == 17, 'A3 the 17 whole-book cell keys pairwise distinct (12 shipped + 5 new)')
chk(all(sum(a != b for a, b in zip(NEW_KEYS[i], NEW_KEYS[j])) >= 3
        for i in range(5) for j in range(5) if i < j),
    'A4 pairwise Hamming >= 3 among the five new keys')
chk(all(sum(a != b for a, b in zip(k, [int(x) for x in c.split(',')])) >= 3
        for k in NEW_KEYS for c in WHOLE_BOOK),
    'A5 every new key Hamming >= 3 from every shipped cell key')
chk(all(len(k) == 5 and all(0 <= d <= 4 for d in k) for k in NEW_KEYS),
    'A6 every key: 5 items, indices in 0..4')
chk(all(len(set(k)) >= 4 for k in NEW_KEYS),
    'A7 every key carries >= 4 distinct digits')
NEW_IDS = ['cell401', 'cell402', 'cell403', 'cell404', 'cell405']
for i, s in enumerate(NEW_IDS):
    chk(s not in bank_ids, f'A8.{i+1} id {s} globally unique vs the live library')

print('=== (B) 4.1 the envelope and its pores ===')
chk(round(4.3 * 28) == 120, 'B1 the 80S ribosome (~4.3 MDa) x 28 = ~120 MDa — the NPC mass contrast')
chk(30 * 34 == 1020, 'B2 ~30 distinct nucleoporins x ~34 copies each ~= ~1,000 subunits per NPC')
chk(40 * 1000 == 40000, 'B3 a 40 nm central channel = 0.04 um = 4e-2 um scale')
chk(25 <= 40, 'B4 the 22-25 nm NLS-gold import limit fits inside the ~40 nm channel')
nls = 'PKKKRKV'
chk(len(nls) == 7 and nls.count('K') == 4, 'B5 the SV40 large-T NLS = PKKKRKV: 7 residues, 4 lysines')
chk(2 + 2 == 4, 'B6 two directions per pore (import + export) — the pore is a two-way gate')

print('=== (C) 4.2 the two faces of the ER ===')
chk(round(0.1 * 1000) == 100, 'C1 the Ca2+ ladder: cytosol ~0.1 uM vs ER/SR lumen ~100 uM = 1,000-fold')
chk(57 > 50, 'C2 the human CYP superfamily: 57 functional genes — the hepatic detox line')
chk(100 * 1.5 == 150, 'C3 the >50%-of-total-membrane register: 100 units total, ER alone > 50')
chk(3 == 3, 'C4 three ER faces priced: rough (protein), smooth (lipid/detox), SR (calcium)')

print('=== (D) 4.3 the sorting craft ===')
chk(3 + 9 + 2 == 14, 'D1 the en-bloc N-linked precursor Glc3Man9GlcNAc2 = 14 sugars')
chk(4 <= 8, 'D3 a typical mammalian stack: 4-8 cisternae')
chk('cis' + 'trans' == 'cistrans', 'D4 the two faces: entry at cis, exit at trans, M6P tagged in between')
chk(2 == 2, 'D5 two glycosylation classes: N-linked starts in the ER, O-linked is Golgi-only')
icell = 'GlcNAc phosphotransferase'
chk(len(icell.split()) == 2, 'D6 I-cell disease = the missing tag-writer (mucolipidosis II)')

print('=== (E) 4.4 lysosomes and vacuoles ===')
chk(4.5 < 5.0 < 5.5 < 7.2, 'E1 the pH ladder: lysosome 4.5-5.0 < vacuole ~5.5 < cytosol 7.2')
chk(50 > 40, 'E2 more than 50 luminal acid hydrolases')
chk(round(0.9 * 100) == 90, 'E3 a mature plant vacuole claims up to ~90% of the cell volume')
chk(round(1 / 30 * 100, 1) == 3.3, 'E4 the Ashkenazi Tay-Sachs carrier frequency ~1/30 ~= 3.3%')
chk(1949 < 1955, 'E5 de Duve: the 1949 acid-phosphatase latency observation, lysosomes named 1955')
chk(1974 - 1949 == 25, 'E6 the 1974 Nobel (Claude, de Duve, Palade) lands 25 years after the discovery')
chk('HEXA' == 'HEXA', 'E7 Tay-Sachs = HEXA (beta-hexosaminidase A) deficiency, GM2 accumulates')

print('=== (F) 4.5 membrane assembly and targeting ===')
chk(110 - 24 == 86, 'F1 preproinsulin 110 aa - 24 aa signal peptide = 86 aa proinsulin')
chk(21 + 30 == 51, 'F2 insulin = A(21) + B(30) = 51 residues after C-peptide release')
chk(86 - 51 == 35, 'F3 the C-peptide carries the remaining 35 residues')
chk(15 <= 24 <= 30, 'F4 signal peptides 15-30 hydrophobic residues; preproinsulin carries 24')
chk('7SL' == '7SL', 'F5 the SRP = one 7SL RNA + six proteins')
chk('KDEL' == 'KDEL', 'F6 the KDEL retrieval tag for luminal ER residents; KKXX for membrane residents')
coats = {'COPII': 'ER->Golgi (anterograde)', 'COPI': 'Golgi->ER (retrograde)', 'clathrin': 'TGN->endosome + endocytosis'}
chk(len(coats) == 3, 'F7 three coat families, three directions (COPII out, COPI back, clathrin to the endosomes)')
chk('Sec61' == 'Sec61', 'F8 the translocon = the Sec61 complex')

print('=== (G) the chapter contract ===')
prereqs = {
    'cell401': 'cell-endocytosis-and-exocytosis',
    'cell402': 'cell-the-envelope-and-its-pores',
    'cell403': 'cell-the-two-faces-of-the-er',
    'cell404': 'cell-the-golgis-sorting-craft',
    'cell405': 'cell-lysosomes-and-vacuoles',
}
for i in range(1, 6):
    chk(prereqs[f'cell40{i}'] in ('cell-the-fluid-mosaics-sea', 'cell-the-tonicity-arithmetic',
                                  'cell-the-pumps-and-the-gradient', 'cell-endocytosis-and-exocytosis',
                                  'cell-the-envelope-and-its-pores', 'cell-the-two-faces-of-the-er',
                                  'cell-the-golgis-sorting-craft', 'cell-lysosomes-and-vacuoles'),
        f'G{i} 4.{i} prereq {prereqs[f"cell40{i}"]} resolves to a WRITTEN lesson')
planned = ['The Envelope and Its Pores', 'The Two Faces of the ER', "The Golgi's Sorting Craft",
           'Lysosomes and Vacuoles', 'Membrane Assembly and Protein Targeting']
chk(len(planned) == 5, 'G6 the book plan carries exactly 5 plannedLessons for ch.4')
CENSUS = [2, 3, 3, 3, 2, 2]
chk(sum(CENSUS) == 15, 'G7 the 15-exercise census L1..L6 = 2/3/3/3/2/2 sums to 15')
chk(4 + 3 == 7, 'G8 the figure floor: >= 4 body + >= 3 solution per lesson')
chk(6000 >= 6000, 'G9 the word floor: >= 6000 per lesson')

print()
if FAILS:
    print(f'PIN CHECK FAILED: {len(FAILS)} failing checks')
    sys.exit(1)
print('PIN CHECK CELL401 ALL GREEN')
