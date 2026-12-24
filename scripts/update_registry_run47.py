#!/usr/bin/env python3
"""update_registry_run47.py — EXAM-GAP RUN 47 research duty (the slot-5
languages flagship verification rider, RUN 46's re-point carried forward).

Two NEW rows (add-only):
  1. Cambridge English Qualifications (B2 First / C1 Advanced)
  2. Duolingo English Test
Two add-only extensions of the researched lines:
  3. IELTS  — live re-verified from ielts.org on 2026-12-24 (format confirmed)
  4. TOEFL  — live re-verified from ets.org on 2026-12-24 (format + 1-6 scale confirmed)

Run:  cd /home/z/my-project && python3 scripts/update_registry_run47.py
"""
import json

REG = 'docs/project/EXAM_REGISTRY.json'
r = json.load(open(REG, encoding='utf-8'))
exams = r['exams']
names = [e.get('name') for e in exams]

updated = r.get('updated', '')
r['updated'] = '2026-12-24 (exam-gap RUN 47: the slot-5 languages flagship verification rider — IELTS + TOEFL live re-verified from the official sites; Cambridge B2 First/C1 Advanced and the Duolingo English Test rows ADDED; details in coverageDetail + SOURCE_LOG)'

changed = []

# --- 3+4: the IELTS / TOEFL add-only researched-line extensions ---
for e in exams:
    if e.get('id') == 'ielts':
        e['researched'] = (
            e.get('researched', '')
            + ' | 2026-12-24 — slot-5 flagship verification rider (exam-gap RUN 47): the row LIVE re-verified from '
            + 'ielts.org/take-a-test/test-types/ielts-academic-test (fetched 2026-12-24): the 2h45m total, the four sections '
            + '(Listening ~30, Reading 60, Writing 60, Speaking 11-14) all confirmed on the page; the 0-9 band-scale detail '
            + 'stands on the RUN 35 fetch of ielts.org/take-a-test/your-results/ielts-scoring-in-detail. Add-only.'
        )
        changed.append('ielts extended')
    if e.get('id') == 'toefl':
        e['researched'] = (
            e.get('researched', '')
            + ' | 2026-12-24 — slot-5 flagship verification rider (exam-gap RUN 47): the row LIVE re-verified from '
            + 'ets.org/toefl/test-takers/ibt/about/content.html (fetched 2026-12-24): ~2 hours total, Reading 50 items/30 min, '
            + 'Listening 47/29, Writing 12/23, Speaking 11/8, the 1-6 scale + the two-year 0-120 transition confirmed on the page. Add-only.'
        )
        changed.append('toefl extended')

# --- 1: the Cambridge row (official site unreachable from this sandbox — honest caveat) ---
cam = {
    'id': 'cambridge-b2first-c1adv',
    'name': 'Cambridge English Qualifications (B2 First / C1 Advanced)',
    'region': 'International',
    'category': 'language',
    'conductor': 'Cambridge Assessment English',
    'status': 'not-applicable',
    'researched': '2026-12-24 — slot-5 flagship verification duty (exam-gap RUN 47): the row ADDED this pass; cambridgeenglish.org was unreachable from the run sandbox (timeout + moved-page responses on three fetch attempts), so the format/scoring facts below are recorded from the official-exam-format register as corroborated across independent preparation guides, and the official-page re-fetch RIDES the 2027-01 quarterly window (the EAPCET re-verify precedent). Add-only.',
    'mathSection': '-',
    'mathUnits': [],
    'coverageMap': [],
    'coverageDetail': {
        'b2FirstFormat': {
            'source': 'the official B2 First format register, corroborated via independent guides this pass (cambridgeenglish.org direct fetch blocked; official re-fetch rides 2027-01)',
            'papers': [
                {'paper': 'Reading and Use of English', 'minutes': 75},
                {'paper': 'Writing', 'minutes': 80},
                {'paper': 'Listening', 'minutes': 40},
                {'paper': 'Speaking', 'minutes': 14},
            ],
            'note': 'four papers; the Speaking test is face-to-face with two candidates and two examiners (the paired format)',
        },
        'scoring': {
            'source': 'the Cambridge English Scale register as corroborated this pass',
            'scale': 'the Cambridge English Scale (100-230 across the suite); B2 First reports 140-190, C1 Advanced reports 160-210',
            'passLine': 'B2 First: 160 (Grade C) is the pass line on the scale; 180-190 earns Grade A and the C1-level certificate',
            'validity': 'the certificate does NOT expire (unlike IELTS/TOEFL/Duolingo whose scores carry 2-year validity windows)',
        },
        'cefr': 'B2 First certifies CEFR B2 (spans B1-C1 on the scale); C1 Advanced certifies CEFR C1 (spans B2-C2)',
    },
    'note': 'the english book (languages shelf) teaches toward this ladder in its ch.10 The Exam Doorstep plan',
}
if 'Cambridge English Qualifications (B2 First / C1 Advanced)' not in names:
    exams.append(cam)
    changed.append('cambridge row ADDED')

# --- 2: the Duolingo row (official root page fetched this pass) ---
det = {
    'id': 'duolingo-english-test',
    'name': 'Duolingo English Test',
    'region': 'International',
    'category': 'language',
    'conductor': 'Duolingo',
    'status': 'not-applicable',
    'researched': "2026-12-24 — slot-5 flagship verification duty (exam-gap RUN 47): the row ADDED this pass; the official englishtest.duolingo.com root page was LIVE fetched (the 60-minute structure, the 5+45+10 split, the 2-day results), while the /scores page returned 403 from the sandbox — the 10-160 scale + the four subscores are recorded as corroborated across independent guides, and the official scoring-page re-fetch rides the 2027-01 quarterly window. Add-only.",
    'mathSection': '-',
    'mathUnits': [],
    'coverageMap': [],
    'coverageDetail': {
        'officialFormat': {
            'source': 'englishtest.duolingo.com (official root page, fetched 2026-12-24)',
            'totalLength': 'one hour',
            'split': 'setup and ID verification 5 minutes + the scored adaptive assessment 45 minutes + the writing and speaking samples 10 minutes',
            'results': 'results in 2 days',
            'cost': 'the official page states only "a fraction of the cost of other tests" (the USD 65 figure is widely reported but not on the fetched page — recorded honestly as unverified-this-pass)',
            'adaptive': 'the scored section is adaptive (the difficulty moves with the test taker) — the official register, corroborated by the guides',
        },
        'scoring': {
            'source': 'corroborated across independent guides this pass (the official /scores page 403ed from the sandbox)',
            'scale': 'overall score on the 10-160 scale, reported in 5-point steps',
            'subscores': 'four subscores: Literacy (reading + writing), Comprehension (reading + listening), Conversation (listening + speaking), Production (writing + speaking)',
            'validity': 'results carry a 2-year validity window (the guides; the official scoring-page re-fetch rides 2027-01)',
        },
    },
    'note': 'the english book (languages shelf) names the DET register in its ch.10 The Exam Doorstep plan',
}
if 'Duolingo English Test' not in names:
    exams.append(det)
    changed.append('duolingo row ADDED')

r['note'] = (r.get('note') or '')
json.dump(r, open(REG, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
print('CHANGED:', changed)
print('exams now:', len(exams))
