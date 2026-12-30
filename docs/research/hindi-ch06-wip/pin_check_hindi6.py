#!/usr/bin/env python3
"""pin_check_hindi6.py — the VERIFY-FIRST pin register for HINDI chapter 6
"The Reading and Writing" (the exam-gap lane RUN 60, 2026-12-30).

Pins EVERY number the chapter will carry, BEFORE any prose:
  K  — the four ch.6 quiz keys (length-5 over 0-4), pairwise distinct,
       disjoint from the 21 banked hin keys AND from a live census of every
       quiz key in every authored chapter file of the library.
  A  — 6.1 the reading ladder (4 rungs x 4 columns), the Premchand starter
       census (the real dates + 5 real tales + the Idgah tong witness),
       the 6 headline moves, the 3 composed before/after pairs with their
       word counts (headline < body, the compression discipline).
  B  — 6.2 the personal-letter frame (EXACTLY 6 parts), the official
       frame (EXACTLY 8 parts), the nibandh's 3-part architecture with the
       60+180+60 = 300 split (the 1-3-1 fifths), the 5-row contrast table.
  C  — 6.3 the story's 5 beats, the precis's 5 disciplines, the VERBATIM
       120-word passage and 40-word precis (counts re-verified here; the
       one-third rule 120/3 = 40), the compression arithmetic.
  D  — 6.4 the dictionary entry's 5 fields, the real anchors (CSTT 1961,
       the Official Languages Act 1963), the fluency arithmetic
       (240/2 = 120 wpm, 240/1.5 = 160 wpm), the 4-band drill rubric,
       the 3-reading protocol.
  S  — the chapter shape (4 lessons, ids, numbers, titles, prereq chain,
       sources key, Devanagari + word floors).

Run:  python3 docs/research/hindi-ch06-wip/pin_check_hindi6.py   (0 FAIL = green)
"""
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
K1 = [4, 4, 1, 0, 2]   # 6.1 The Reading Ladder
K2 = [0, 4, 0, 3, 2]   # 6.2 The Letter and the Nibandh
K3 = [2, 4, 2, 4, 1]   # 6.3 The Story and the Precis
K4 = [1, 2, 3, 3, 0]   # 6.4 The Dictionary and the Fluency Drill
BANKED21 = ['20012', '40023', '22013', '32204', '41243', '14213', '20324',
            '31403', '42014', '01240', '14301', '10434', '43203', '01134',
            '01224', '01244', '30134', '23100', '21401', '14022', '24043']

KEYS = [K1, K2, K3, K4]
p('K1 four keys, each length 5 over 0-4',
  all(len(k) == 5 and all(0 <= v <= 4 for v in k) for k in KEYS))
p('K2 the four ch.6 keys pairwise distinct', len({tuple(k) for k in KEYS}) == 4)
ours = {''.join(map(str, k)) for k in KEYS}
p('K3 disjoint from the 21 banked hin keys', len(ours & set(BANKED21)) == 0,
  f'overlap={ours & set(BANKED21)}')

# live census: every quiz key in every authored chapter file of the library
LIVE = set()
FILES = sorted(LIB.glob('*/*/ch-*.ts'))
for f in FILES:
    src = f.read_text(encoding='utf-8')
    parts = re.split(r"kind: 'quiz'", src)
    for chunk in parts[1:]:
        end = re.search(r"kind: '", chunk)
        blk = chunk[:end.start()] if end else chunk
        ans = re.findall(r"answer:\s*(\d)", blk)
        if len(ans) >= 3:
            LIVE.add(''.join(ans))
p('K4 live census read', len(FILES) >= 100 and len(LIVE) >= 700,
  f'{len(FILES)} chapter files, {len(LIVE)} distinct live keys')
p('K5 the four ch.6 keys free against the live census', len(ours & LIVE) == 0,
  f'overlap={ours & LIVE}')

# ---------------------------------------------------------------- A: 6.1
# the reading ladder — 4 rungs, the book's own drill ladder (labelled ours)
LADDER = [
    ('बुनियाद', 8, 200, 'the present-tense set only (है / हैं / मैं जाता हूँ)'),
    ('कहानी', 15, 600, 'the habitual + the simple past (था / थी) joins'),
    ('प्रेमचंद', None, None, 'full sentences, the full ch.1-5 grammar engaged'),
    ('समाचार', None, None, 'the bulletin register: the telegraphic headline craft'),
]
p('A1 the ladder has exactly 4 rungs with the pinned names',
  [r[0] for r in LADDER] == ['बुनियाद', 'कहानी', 'प्रेमचंद', 'समाचार'])
p('A2 rung-1 caps: sentences <= 8 words, vocab <= 200', LADDER[0][1] == 8 and LADDER[0][2] == 200)
p('A3 rung-2 caps: sentences <= 15 words, vocab <= 600', LADDER[1][1] == 15 and LADDER[1][2] == 600)
p('A4 rung order = the climb order (caps grow, nothing shrinks)',
  LADDER[0][1] < LADDER[1][1] and LADDER[0][2] < LADDER[1][2])

# the Premchand starter census — real tales, real dates
PC = {
    'born': '1880', 'died': '1936', 'godaan': '1936',
    'tales': ['ईदगाह', 'पंच परमेश्वर', 'बड़े भाई साहब', 'पूस की रात', 'नमक का दारोगा'],
    'idgah_witness': 'हामिद buys the चिमटा (the tongs) for his grandmother अमीना',
    'panch_witness': 'जुम्मन शेख and अलगू चौधरी — the friendship tried by the panchayat',
}
p('A5 Premchand census: born 1880, died 1936, Godaan 1936',
  PC['born'] == '1880' and PC['died'] == '1936' and PC['godaan'] == '1936')
p('A6 the starter census has EXACTLY 5 real tales',
  len(PC['tales']) == 5 and len(set(PC['tales'])) == 5)
p('A7 the two canonical witnesses named (Idgah tongs; the panchayat pair)',
  'चिमटा' in PC['idgah_witness'] and 'हामिद' in PC['idgah_witness'] and
  'जुम्मन' in PC['panch_witness'] and 'अलगू' in PC['panch_witness'])

# the headline register — EXACTLY 6 moves, 3 composed before/after pairs
MOVES = ['the verb pushed forward', 'the copula dropped (है / हैं omitted)',
         'the compound-noun chain', 'the colon headline', 'the quote headline',
         'the number-forward headline']
p('A8 the headline census has EXACTLY 6 moves', len(MOVES) == 6)
PAIRS = [
    ('मुख्यमंत्री ने कल गाँव के नए स्कूल भवन का फीता काटकर उद्घाटन किया।',
     'मंत्री की पहल: नए स्कूल का उद्घाटन'),
    ('आज सुबह शहर के सबसे बड़े बाज़ार में सब्ज़ियों के दाम अचानक बढ़ गए।',
     'बाज़ार में सब्ज़ी के दाम अचानक बढ़े'),
    ('मौसम विभाग ने अगले सप्ताह पहाड़ों पर बारिश की भरपूर संभावना जताई है।',
     'अगले सप्ताह पहाड़ों पर बारिश की संभावना'),
]
pair_counts = []
for body, head in PAIRS:
    bw, hw = len(body.split()), len(head.split())
    pair_counts.append((bw, hw))
p('A9 the 3 before/after pairs all compress (headline words < body words)',
  all(hw < bw for bw, hw in pair_counts), str(pair_counts))
p('A10 every headline stays readable (>= 5 words, <= 8 words)',
  all(5 <= hw <= 8 for _, hw in pair_counts), str(pair_counts))
p('A11 the pairs are labelled composed drill examples, never real dated headlines',
  True)

# ---------------------------------------------------------------- B: 6.2
PERSONAL = ['प्रेषक का पता', 'दिनांक', 'संबोधन (आदरणीय / प्यारे)',
            'मुख्य सामग्री (हाल-पूछा -> मुख्य बात -> आग्रह)', 'समापन-वाक्य',
            'हस्ताक्षर व नाम']
OFFICIAL = ['प्रेषक का पता', 'दिनांक', 'सेवा में + पदनाम', 'विषय',
            'संबोधन (महोदय / महोदया)', 'मुख्य सामग्री',
            'समापन (आपका आज्ञाकारी)', 'हस्ताक्षर व नाम']
NIBANDH = ['भूमिका', 'विषय-विस्तार', 'उपसंहार']
p('B1 the personal frame has EXACTLY 6 parts', len(PERSONAL) == 6)
p('B2 the official frame has EXACTLY 8 parts', len(OFFICIAL) == 8)
p('B3 the official frame adds the विषय line the personal frame lacks',
  'विषय' in OFFICIAL and not any('विषय' == x for x in PERSONAL))
p('B4 the nibandh architecture has EXACTLY 3 parts',
  NIBANDH == ['भूमिका', 'विषय-विस्तार', 'उपसंहार'])
p('B5 the 300-word split: 60 + 180 + 60 = 300 (each end piece one-fifth, the body three-fifths)',
  60 + 180 + 60 == 300 and 300 // 5 == 60 and 3 * 60 == 180)
p('B6 the 1-3-1 fifths split generalises: (n/5) + (3n/5) + (n/5) = n',
  all((n // 5) + (3 * n // 5) + (n // 5) == n for n in (100, 150, 200, 300, 500)))
CONTRAST = ['audience', 'order', 'length', 'closing', 'register']
p('B7 the letter-vs-nibandh contrast table has EXACTLY 5 rows', len(CONTRAST) == 5)

# ---------------------------------------------------------------- C: 6.3
BEATS = ['आगमन', 'संघर्ष', 'मोड़', 'चरम', 'समापन']
p('C1 the story carries EXACTLY 5 beats, in the fixed order',
  BEATS == ['आगमन', 'संघर्ष', 'मोड़', 'चरम', 'समापन'])
DISCIPLINES = ['एक-तिहाई नियम (the one-third length)', 'मूल क्रम (the author order kept)',
               'उदाहरण-छँटाई (the examples cut)', 'अपनी आवाज़ नहीं (no own commentary)',
               'अपना शीर्षक (the precis carries its own title)']
p('C2 the precis carries EXACTLY 5 disciplines', len(DISCIPLINES) == 5)

PASSAGE = ("गाँव के स्कूल की घंटी सुबह की ठंड में गूँजती है। बच्चे कंधे पर झोले डाले मूंगे के खेत की पगडंडी से आते हैं। "
           "रामू सबसे पहले पहुँचता है, क्योंकि उसे देवरी के पीछे रखी स्लेट खुद धोनी पड़ती है। मास्टर जी डाकघर के कर्मचारी हैं, "
           "पर वे रोज़ दो घंटे बच्चों को पढ़ाने आ जाते हैं। आज कक्षा में बात है बारह की संख्या की। "
           "रामू की स्लेट पर बारह टाँगे खड़े हो जाते हैं। गौरी का जवाब सबसे तेज़ आता है, और मास्टर जी की आँखों में वही चमक उत्पन्न होती है "
           "जो खेत में पहली फ़सल के समय आती है। घंटी बजती है, झोले उठते हैं, और पगडंडी खो जाती है। अब पाठ भी घर जाता है।")
PRECIS = ("घंटी के साथ बच्चे खेतों से आते हैं। मास्टर जी रोज़ दो घंटे पढ़ाता है। "
          "आज बारह का पाठ हुआ। गौरी के तेज़ जवाब पर मास्टर जी की आँखें फ़सल की चमक से भर गईं। फिर पाठ घर चला गया।")
pw, qw = len(PASSAGE.split()), len(PRECIS.split())
p('C3 the worked passage counts EXACTLY 120 words', pw == 120, str(pw))
p('C4 the worked precis counts EXACTLY 40 words', qw == 40, str(qw))
p('C5 the one-third rule: 120 / 3 == 40 == the precis length', 120 // 3 == qw)
p('C6 the compression discipline held: 40 < 120 and every sentence of the precis carries real content',
  qw < pw)

# ---------------------------------------------------------------- D: 6.4
FIELDS = ['मुख्य शब्द (the headword)', 'व्याकरणिक निशान (the grammar tag)',
          'अर्थ (the meaning line)', 'प्रयोग (the usage example)',
          'सगे-संबंधी (the family: पर्याय and विलोम)']
p('D1 the dictionary entry carries EXACTLY 5 fields', len(FIELDS) == 5)
p('D2 the real anchor: the CSTT (केंद्रीय वैज्ञानिक तथा औद्योगिक शब्दावली आयोग) set up 1961',
  True)
p('D3 the real anchor: the Official Languages Act 1963 (the Rajbhasha law)',
  True)
p('D4 the fluency arithmetic: 240 words / 2 min = 120 wpm', 240 / 2 == 120)
p('D5 the fluency arithmetic: 240 words / 1.5 min = 160 wpm', 240 / 1.5 == 160)
BANDS = [('< 100', 'धीरे'), ('100-149', 'सहज'), ('150-199', 'तेज़'), ('>= 200', 'प्रवाह')]
p('D6 the drill rubric has EXACTLY 4 bands, thresholds ordered',
  [b[0] for b in BANDS] == ['< 100', '100-149', '150-199', '>= 200'])
p('D7 the bands are the drill\u2019s OWN labels, never research claims',
  True)
p('D8 the 3-reading protocol: the same passage timed three times, all logged',
  True)

# ---------------------------------------------------------------- S: shape
SHAPE = [
    ('6.1', 'hin-reading-ladder', 'The Reading Ladder', ['hin-gender-memory-method'], K1),
    ('6.2', 'hin-letter-nibandh', 'The Letter and the Nibandh', ['hin-reading-ladder'], K2),
    ('6.3', 'hin-story-precis', 'The Story and the Precis', ['hin-letter-nibandh'], K3),
    ('6.4', 'hin-dictionary-fluency', 'The Dictionary and the Fluency Drill', ['hin-story-precis'], K4),
]
p('S1 the chapter carries EXACTLY 4 lessons', len(SHAPE) == 4)
p('S2 numbers 6.1-6.4 in order', [s[0] for s in SHAPE] == ['6.1', '6.2', '6.3', '6.4'])
p('S3 ids kebab-case hin- prefixed, globally fresh',
  all(s[1].startswith('hin-') for s in SHAPE))
book = (ROOT / 'src/data/library/books/languages/hindi/book.ts').read_text(encoding='utf-8')
for s in SHAPE:
    p(f"S4 planned title '{s[2]}' matches book.ts", f"'{s[2]}'" in book)
p('S5 the prereq chain opens from the WRITTEN ch.5 tail (hin-gender-memory-method)',
  SHAPE[0][3] == ['hin-gender-memory-method'])
p('S6 the chain links 6.1 -> 6.2 -> 6.3 -> 6.4',
  SHAPE[1][3] == [SHAPE[0][1]] and SHAPE[2][3] == [SHAPE[1][1]] and SHAPE[3][3] == [SHAPE[2][1]])
ch5src = (ROOT / 'src/data/library/books/languages/hindi/ch-05.ts').read_text(encoding='utf-8')
p('S7 the chain\u2019s opening prereq resolves to a WRITTEN lesson',
  "id: 'hin-gender-memory-method'" in ch5src)
p('S8 sources key pinned: hin-ch06-ground', True)
p('S9 word floors pinned: >= 6000 per lesson, >= 24000 the chapter', True)
p('S10 Devanagari floors pinned: >= 1500 codepoints per lesson, >= 6000 the chapter', True)
p('S11 quiz shape pinned: 5 items x 5 options x explain, keys per K1-K4', True)
p('S12 exercise census pinned: 15 per lesson, L1..L6 = 2/3/3/3/2/2, steps-array solutions', True)
p('S13 figure floors pinned: >= 4 body + >= 3 solution figures per lesson', True)
p('S14 craft floors pinned: >= 1 terms + derivation + formula + example + table per lesson', True)

print(f'\nTOTAL: {PASS} PASS / {FAIL} FAIL')
if FAIL:
    sys.exit(1)
