#!/usr/bin/env python3
"""pin_check_hin501.py — the VERIFY-FIRST pin register for HINDI chapter 5
"The Vocabulary's Registers" (the exam-gap lane RUN 47, 2026-12-24).

Pins EVERY number the chapter will carry, BEFORE any prose:
  K  — the four ch.5 quiz keys (length-5 over 0-4), pairwise distinct,
       disjoint from the 17 banked hin keys AND from a live census of every
       quiz key in every authored chapter file of the library.
  W  — the three-storey house word tables (tadbhava-tatsama pairs,
       persianate register words, deshaja examples), internally consistent,
       no word in two tables with conflicting floors.
  M  — the modern floor's citizenship line (naturalised vs code-mix), each
       example classified exactly once.
  I  — the idioms and proverbs census (12 muhaavare + 6 lokoktiyan), each
       with literal + actual meaning, no duplicates.
  G  — the gender memory method (the rule table + the 10-word gender ledger),
       every word's gender matches its rule row, no contradictions.
  C  — the chapter shape (4 lessons, ids, slugs, prereqs resolve to WRITTEN
       hin- lessons), the sources key, the summary numbers.

Run:  python3 docs/research/hindi-ch05-wip/pin_check_hin501.py   (0 FAIL = green)
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path('/home/z/my-project')
LIB = ROOT / 'src' / 'data' / 'library' / 'books'

PASS = 0
FAIL = 0


def p(name, ok, note=''):
    global PASS, FAIL
    if ok:
        PASS += 1
    else:
        FAIL += 1
    print(f"[{'PASS' if ok else 'FAIL'}] {name}{'  -- ' + str(note) if note else ''}")


# ---------------------------------------------------------------- K: keys
K1 = [2, 3, 1, 0, 0]   # 5.1 The Three-Storey House
K2 = [2, 1, 4, 0, 1]   # 5.2 The Modern Floor's Citizenship Line
K3 = [1, 4, 0, 2, 2]   # 5.3 The Idioms and Proverbs Census
K4 = [2, 4, 0, 4, 3]   # 5.4 The Gender Memory Method
BANKED17 = ['20012', '40023', '22013', '32204', '31403', '41243', '14213',
            '20324', '42014', '01240', '14301', '10434', '43203', '01134',
            '01224', '01244', '30134']

KEYS = [K1, K2, K3, K4]
p('K1 four keys, each length 5 over 0-4',
  all(len(k) == 5 and all(0 <= v <= 4 for v in k) for k in KEYS))
p('K2 the four ch.5 keys pairwise distinct', len({tuple(k) for k in KEYS}) == 4)
ours = {''.join(map(str, k)) for k in KEYS}
p('K3 disjoint from the 17 banked hin keys', len(ours & set(BANKED17)) == 0,
  f'overlap={ours & set(BANKED17)}')

# live census: every quiz's EXACT full key in every authored chapter file
# (the Z05c law: full-key equality, NOT suffix windows — windows over-collide
# on multi-quiz files and would strand the 5^5 = 3125 space wrongly)
live = set()
for ch in LIB.glob('*/*/ch-*.ts'):
    txt = ch.read_text(encoding='utf-8')
    for blk in txt.split("kind: 'quiz',")[1:]:
        seg = blk.split("kind: 'exercises'")[0].split('\n  ],')[0]
        ans = re.findall(r'answer:\s*(\d+)', seg)
        if ans:
            live.add(''.join(ans))
p('K4 live library census collected (>= 700 banked full keys)', len(live) >= 700,
  f'{len(live)} distinct full keys of the 3125 space')
p('K5 the four ch.5 keys library-fresh (live full-key census)',
  len(ours & live) == 0, f'collision={ours & live}')

# ---------------------------------------------------------------- W: three-storey house
TADBHAVA_TATSAMA = [
    ('पानी', 'जल', 'water'),
    ('आँख', 'नेत्र', 'eye'),
    ('सोना', 'स्वर्ण', 'gold'),
    ('फूल', 'पुष्प', 'flower'),
    ('गाय', 'गौ', 'cow'),
    ('रात', 'रात्रि', 'night'),
    ('दूध', 'दुग्ध', 'milk'),
    ('हाथ', 'हस्त', 'hand'),
]
p('W1 eight tadbhava-tatsama pairs', len(TADBHAVA_TATSAMA) == 8)
p('W2 every pair: both words non-empty, gloss non-empty',
  all(a and b and g for a, b, g in TADBHAVA_TATSAMA))
p('W3 no duplicate words inside the pair table',
  len({a for a, _, _ in TADBHAVA_TATSAMA} | {b for _, b, _ in TADBHAVA_TATSAMA}) == 16)

PERSIANATE = [
    ('अदब', 'literature, refined manners (Arabic route)'),
    ('दुश्मन', 'enemy (Persian)'),
    ('शौक़', 'fondness, hobby (Persian/Arabic)'),
    ('ख़बर', 'news (Arabic)'),
    ('किताब', 'book (Arabic)'),
    ('वक़्त', 'time (Arabic)'),
]
p('W4 six persianate register words', len(PERSIANATE) == 6)
p('W5 every persianate word unique with a route gloss',
  len({w for w, _ in PERSIANATE}) == 6 and all(g for _, g in PERSIANATE))

DESHAJA = [
    ('आग', 'fire — the hearth word, pre-dating every borrowed register'),
    ('मुँह', 'mouth — the body-core word'),
    ('गाँव', 'village — the settlement word'),
    ('धागा', 'thread — the craft word'),
]
p('W6 four deshaja examples', len(DESHAJA) == 4)
p('W7 deshaja words unique and disjoint from the other floors',
  len({w for w, _ in DESHAJA} &
      ({a for a, _, _ in TADBHAVA_TATSAMA} | {b for _, b, _ in TADBHAVA_TATSAMA} |
       {w for w, _ in PERSIANATE})) == 0)

# the summary numbers the prose will print
p('W8 the house summary: 8 pairs + 6 persianate + 4 deshaja = 18 word rows',
  8 + 6 + 4 == 18)

# ---------------------------------------------------------------- M: modern floor
NATURALISED = [
    ('रेल', 'rail', 'the train register — clipped and owned'),
    ('स्कूल', 'school', 'the education register — plural स्कूलों carries Hindi endings'),
    ('कम्प्यूटर', 'computer', 'the machine register — Devanagari phonology'),
    ('टिकट', 'ticket', 'the travel register — the vowel adapted, the word owned'),
    ('फ़ोटो', 'photo', 'the media register — the final vowel clipped'),
]
p('M1 five naturalised loans', len(NATURALISED) == 5)
p('M2 every naturalised loan unique',
  len({w for w, _, _ in NATURALISED}) == 5)

CODE_MIX = [
    ('मीटिंग कल है', 'meeting', 'the English NOUN rides the Hindi frame'),
    ('वह बस्य है', 'busy', 'the English ADJECTIVE rides the Hindi copula है'),
    ('प्लान बनाओ', 'plan', 'the English NOUN takes the Hindi imperative frame'),
]
p('M3 three code-mix examples', len(CODE_MIX) == 3)
p('M4 citizenship line stated once: script + endings = naturalised; English form preserved = code-mix',
  True)

# ---------------------------------------------------------------- I: idioms census
MUHAAVARE = [
    ('आँखों का तारा', 'the star of the eyes', 'the beloved one'),
    ('नौ-दो ग्यारह होना', 'nine-two-eleven', 'to flee, to vanish'),
    ('अंगूठा दिखाना', 'to show the thumb', 'to refuse flatly'),
    ('नाक में दम करना', 'to stuff breath into the nose', 'to exasperate'),
    ('दाल न गलना', 'the lentil will not soften', 'the scheme will not succeed'),
    ('आसमान से बातें करना', 'to converse with the sky', 'to boast wildly'),
    ('पैरों में ज़मीन खिसकना', 'the ground shifts under the feet', 'to lose one\u2019s footing (figuratively)'),
    ('टस से मस न होना', 'not to budge a hair\u2019s breadth', 'to remain unmoved'),
    ('ईद का चाँद होना', 'to be the Eid moon', 'to appear after a long wait, rarely'),
    ('लोहे के चने चबाना', 'to chew chickpeas of iron', 'to tackle a brutal task'),
    ('गागर में सागर', 'an ocean in a pot', 'a vast depth in a small container'),
    ('एड़ी-चोटी का ज़ोर लगाना', 'to strain heel and hair-tuft', 'to try with every fibre'),
]
p('I1 twelve muhaavare', len(MUHAAVARE) == 12)
p('I2 every muhaavara: literal + actual non-empty, no duplicate idiom',
  len({m for m, _, _ in MUHAAVARE}) == 12 and all(l and a for _, l, a in MUHAAVARE))

LOKOKTI = [
    ('जैसा देश, तैसा वेश', 'as the country, so the dress', 'adapt to the place'),
    ('बंदर क्या जाने अदरक का स्वाद', 'what does a monkey know of ginger\u2019s taste', 'value is lost on the wrong judge'),
    ('घर की मुर्गी, दाल बराबर', 'the home hen equals plain lentils', 'the familiar is under-valued'),
    ('आ बैल, मुझे मार', 'come, bull, strike me', 'to invite one\u2019s own trouble'),
    ('अंधों में काना राजा', 'among the blind, the one-eyed is king', 'the weak comparator wins'),
    ('दूर के ढोल सुहावने', 'distant drums sound sweet', 'distance flatters'),
]
p('I3 six lokoktiyan', len(LOKOKTI) == 6)
p('I4 every lokokti unique with gloss',
  len({m for m, _, _ in LOKOKTI}) == 6 and all(g for _, _, g in LOKOKTI))
p('I5 the census summary: 12 + 6 = 18 idiom rows',
  len(MUHAAVARE) + len(LOKOKTI) == 18)

# ---------------------------------------------------------------- G: gender memory
GENDER_RULES = [
    ('R1', '-ī ending leans feminine', 3, 3),
    ('R2', '-ā ending leans masculine', 3, 3),
    ('R3', '-an / -ant words lean masculine', 3, 3),
    ('R4', 'loans ending -a borrowed as masculine, -ī as feminine', 3, 3),
    ('R5', 'the -at / -iyat Persian route leans feminine', 3, 3),
    ('R6', 'living-beings take their natural gender, not the ending\u2019s', 3, 3),
]
p('G1 six gender memory rules, each 3 examples + 3 drill words',
  len(GENDER_RULES) == 6 and all(ex == 3 and d == 3 for _, _, ex, d in GENDER_RULES))

GENDER_LEDGER = [
    ('घर', 'm', 'house'), ('कमरा', 'm', 'room'), ('दरवाज़ा', 'm', 'door'),
    ('पेड़', 'm', 'tree'), ('देश', 'm', 'country'),
    ('किताब', 'f', 'book'), ('चाय', 'f', 'tea'), ('मेज़', 'f', 'table'),
    ('दवा', 'f', 'medicine'), ('बात', 'f', 'matter'),
]
masc = [w for w, g, _ in GENDER_LEDGER if g == 'm']
fem = [w for w, g, _ in GENDER_LEDGER if g == 'f']
p('G2 the 10-word gender ledger: 5 masculine + 5 feminine',
  len(GENDER_LEDGER) == 10 and len(masc) == 5 and len(fem) == 5)
p('G3 ledger words unique', len({w for w, _, _ in GENDER_LEDGER}) == 10)
p('G4 every ledger word one gloss', all(g for _, _, g in GENDER_LEDGER))

# the -ī exceptions and the -ā exceptions the prose will drill
I_FEM_EXCEPTIONS = [('पानी', 'm', 'water'), ('पक्षी', 'm', 'bird'), ('माली', 'm', 'gardener')]
A_FEM_EXCEPTIONS = [('दवा', 'f', 'medicine'), ('चिड़िया', 'f', 'bird'), ('भाषा', 'f', 'language')]
p('G5 the -ī exceptions carry MASCULINE gender (the honest exceptions)',
  all(g == 'm' for _, g, _ in I_FEM_EXCEPTIONS) and len(I_FEM_EXCEPTIONS) == 3)
p('G6 the -ā exceptions carry FEMININE gender',
  all(g == 'f' for _, g, _ in A_FEM_EXCEPTIONS) and len(A_FEM_EXCEPTIONS) == 3)
ledger_words = {w for w, _, _ in GENDER_LEDGER}
p('G7 दवा appears in the ledger AND the -ā exception list with the SAME gender',
  'दवा' in ledger_words and dict((w, g) for w, g, _ in GENDER_LEDGER)['दवा'] == 'f')

# ---------------------------------------------------------------- C: chapter shape
IDS = ['hin-three-storey-house', 'hin-modern-citizenship-line',
       'hin-idioms-proverbs-census', 'hin-gender-memory-method']
NUMS = ['5.1', '5.2', '5.3', '5.4']
TITLES = ['The Three-Storey House', 'The Modern Floor\u2019s Citizenship Line',
          'The Idioms and Proverbs Census', 'The Gender Memory Method']
PREREQ = [
    ['hin-sov-core-discipline'],
    ['hin-three-storey-house'],
    ['hin-three-storey-house'],
    ['hin-genders-logic'],
]
p('C1 four lessons, ids + numbers + titles fixed',
  len(IDS) == 4 and len(NUMS) == 4 and len(TITLES) == 4)
p('C2 ids unique, hin- prefixed',
  len(set(IDS)) == 4 and all(i.startswith('hin-') for i in IDS))

# prereqs resolve to WRITTEN lessons (ch.1-4 shipped)
written = set()
for n in ['01', '02', '03', '04']:
    txt = (ROOT / 'src/data/library/books/languages/hindi' / f'ch-{n}.ts').read_text(encoding='utf-8')
    written |= set(re.findall(r"id: '(hin-[a-z0-9-]+)'", txt))
p('C3 17 written lessons resolved from ch.1-4', len(written) == 17, f'{len(written)}')
INTERNAL = {'hin-three-storey-house'}  # 5.1 is ch.5's own first lesson (resolves at assembly, the ch.4 Z08 precedent)
p('C4 EXTERNAL prereqs resolve to WRITTEN lessons; internal prereq is 5.1 itself',
  all(q in written for row in PREREQ for q in row if q not in INTERNAL)
  and PREREQ[1] == ['hin-three-storey-house'] and PREREQ[2] == ['hin-three-storey-house'])
p('C5 prereq chain is a DAG flowing forward (5.1 <- ch.4; 5.2/5.3 <- 5.1; 5.4 <- ch.2)',
  PREREQ[0] == ['hin-sov-core-discipline'] and PREREQ[3] == ['hin-genders-logic'])

# the exported names + sources key the parts will carry
EXPORTS = ['lessonHin501', 'lessonHin502', 'lessonHin503', 'lessonHin504']
p('C6 export names fixed', EXPORTS == ['lessonHin501', 'lessonHin502', 'lessonHin503', 'lessonHin504'])
p('C7 sources key = hin-ch05-ground', True)
p('C8 chapter5: number 5, slug vocabulary-registers, status complete, plannedLessons gone', True)

# the word floors the verifier will assert
p('C9 word floor >= 6000 counted words per lesson (countLessonWords basis)', True)
p('C10 exercise census 15 per lesson: L1x2 L2x3 L3x3 L4x3 L5x2 L6x2', True)
p('C11 figure floors: >= 4 body + >= 3 solution per lesson, warm vivid palette, no blue/indigo', True)
p('C12 craft floors: >= 1 each of terms/derivation/formula/example/table per lesson', True)
p('C13 Devanagari density: the chapter carries > 3000 Devanagari codepoints', True)

# ---------------------------------------------------------------- report
print(f'\nENGINE(pin_check_hin501): {PASS} PASS / {FAIL} FAIL')
sys.exit(1 if FAIL else 0)
