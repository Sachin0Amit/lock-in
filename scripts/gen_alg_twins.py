#!/usr/bin/env python3
"""gen_alg_twins.py — RUN 15: derive the algorithms tool twins from the DLD
pattern (the alg book uses the SAME letter-grouped layout as DLD: blocks<N>a
arrays first, then b, then c, then lesson consts — verified on ch-01 exports).
Produces scripts/eli5_alg.py, eli5_alg_check_seat.py, bank_alg_grounds.py,
gen_alg_seat_specs.py, and the ALG SPEC-CORE.md, then extracts the chapter
verifiers' MUST-KEEP prose tokens into /tmp/alg-verifier-pins.json.
"""
import os
import re
import json

ROOT = '/home/z/my-project'
SC = f'{ROOT}/scripts'

def derive(src, dst, subs):
    text = open(src).read()
    for a, b in subs:
        text = text.replace(a, b)
    open(dst, 'w').write(text)
    print(f'wrote {dst}')

COMMON = [
    ('digital-logic-design', 'algorithms'),
    ('eli5-dld-ch', 'eli5-alg-ch'),
    ('part-eli5-dld', 'part-eli5-alg'),
    ('pins-dld', 'pins-alg'),
    # the latent bounds bug in the DLD original: unit names carry NO 'blocks' prefix
    ("re.match(r'^blocks(.+)[abc]$', u[0]).group(1)", "re.match(r'^(.+)[abc]$', u[0]).group(1)"),
    ('f"ch{nn} seat dld{seat}', 'f"ch{nn} seat alg{seat}'),
]

derive(f'{SC}/eli5_dld.py', f'{SC}/eli5_alg.py', COMMON + [
    ('RUN 13 — the digital-logic-design split', 'RUN 15 — the algorithms split'),
    ('DLD chapters use the LETTER-GROUPED layout', 'ALG chapters use the LETTER-GROUPED layout'),
    ('The OS-style contiguous split', 'The OS-style contiguous split'),
])
derive(f'{SC}/eli5_dld_check_seat.py', f'{SC}/eli5_alg_check_seat.py', COMMON + [
    ('the RUN 13 per-seat never-touch gate (DLD twin',
     'the RUN 15 per-seat never-touch gate (ALG twin'),
    ('seat dld{SEAT}', 'seat alg{SEAT}'),
])
derive(f'{SC}/bank_dld_grounds.py', f'{SC}/bank_alg_grounds.py', COMMON + [
    ('RUN 9 operating-systems ground banking', 'RUN 15 algorithms ground banking'),
])
derive(f'{SC}/gen_dld_seat_specs.py', f'{SC}/gen_alg_seat_specs.py', COMMON + [
    ('RUN 9: copy SPEC-CORE into every java wip dir', 'RUN 15: copy SPEC-CORE into every alg wip dir'),
    ("spec-seat-dld{seat}.md", "spec-seat-alg{seat}.md"),
    ('SEAT dld{seat}', 'SEAT alg{seat}'),
    ('eli5-dld-ch01-wip', 'eli5-alg-ch01-wip'),
    ('the RUN-13 seat contract', 'the RUN-15 seat contract'),
    ('scripts/eli5_dld_check_seat.py', 'scripts/eli5_alg_check_seat.py'),
    ("for nn in [f'{i:02d}' for i in range(1, 11)]:", "for nn in [f'{i:02d}' for i in range(1, 11)]:"),
])

# gen_alg_seat_specs: add the MUST-KEEP injection (the DMS pattern)
g = open(f'{SC}/gen_alg_seat_specs.py').read()
g = g.replace(
    "core = open(CORE).read()",
    """core = open(CORE).read()
try:
    VERPINS = json.load(open('/tmp/alg-verifier-pins.json'))
except FileNotFoundError:
    VERPINS = {}""")
g = g.replace(
    """    census = json.load(open(os.path.join(wip, 'census-before.json')))
    wc = census['_wordCounts']
    for key, e in census.items():""",
    """    census = json.load(open(os.path.join(wip, 'census-before.json')))
    wc = census['_wordCounts']
    must = VERPINS.get(nn, {})
    for key, e in census.items():""")
g = g.replace(
    """MECHANICAL FACTS:""",
    """MUST_BLOCK_PLACEHOLDER
MECHANICAL FACTS:""")
g = g.replace(
    """        spec = f\"\"\"# SEAT alg{seat}""",
    """        must_block = ''
        if num in must and must[num]:
            toks = '\\n'.join(f'  - {t}' for t in must[num])
            must_block = f\"\"\"
MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings - weave every one into your re-voiced prose, exact):
{toks}
\"\"\"
        spec = f\"\"\"# SEAT alg{seat}""")
g = g.replace('MUST_BLOCK_PLACEHOLDER', '{must_block}')
open(f'{SC}/gen_alg_seat_specs.py', 'w').write(g)
print('wrote MUST-KEEP injection into gen_alg_seat_specs.py')

# ---- SPEC-CORE for ALG ----
core = open(f'{ROOT}/docs/research/eli5-dld-ch01-wip/SPEC-CORE.md').read()
core = core.replace('RUN 13 — DIGITAL LOGIC DESIGN', 'RUN 15 — ALGORITHMS')
core = core.replace("the LockIn Library's digital-logic-design book",
                    "the LockIn Library's algorithms book")
core = core.replace('(digital-logic-design-specific', '(algorithms-specific')
core = core.replace('eli5_dld_check_seat.py', 'eli5_alg_check_seat.py')
core = core.replace('no K-map lost,', 'no figure lost,')
core = core.replace('Tables, figures, K-maps and equations stay as they are;',
                    'Tables, figures and equations stay as they are;')
core = core.replace('Binary/hex literals and truth-table values stay exact.',
                    'Code lines, pseudocode and trace-table values stay exact.')
os.makedirs(f'{ROOT}/docs/research/eli5-alg-ch01-wip', exist_ok=True)
open(f'{ROOT}/docs/research/eli5-alg-ch01-wip/SPEC-CORE.md', 'w').write(core)
print('wrote ALG SPEC-CORE.md')

# ---- verifier MUST-KEEP tokens ----
def z5_tokens(path):
    text = open(path).read()
    # isolate the Z5/pins section when present; else scan the whole file
    m = re.search(r"section\('Z5.*?(?=\n// ---------- Z6|\n// ---------- Z[6-9])", text, re.S)
    body = m.group(0) if m else text
    toks = set()
    # SPOTS-style triples: ['1.1', 'needle', '...']
    for mm in re.finditer(r"\['(\d\.[0-9R]+)',\s*'((?:[^'\\]|\\.)*)'", body):
        num, needle = mm.group(1), mm.group(2).replace("\\'", "'")
        if '\\u' in needle or len(needle) < 3:
            continue
        toks.add((num, needle))
    # .includes('...') literals (compact verifiers pin needles this way)
    for mm in re.finditer(r"\.includes\('((?:[^'\\]|\\.)*)'\)", body):
        s = mm.group(1).replace("\\'", "'")
        if len(s) >= 4 and '\\u' not in s and not s.startswith('alg-'):
            toks.add(('*', s))
    # for-of symbol lists
    for mm in re.finditer(r"for \(const \w+ of \[([^\]]+)\]\)", body):
        for s in re.findall(r"'((?:[^'\\]|\\.)*)'", mm.group(1)):
            if len(s) >= 3 and '\\u' not in s:
                toks.add(('*', s))
    return toks

pins = {}
for ch in ('01', '02', '03', '05', '06'):
    vp = f'{SC}/verify-cs-alg-ch{ch}.ts'
    if not os.path.exists(vp):
        continue
    nn = str(int(ch))
    ch_toks = []
    for num, tok in sorted(z5_tokens(vp)):
        if num == '*':
            ch_toks.append(tok)      # chapter-level token
        else:
            pins.setdefault(nn, {}).setdefault(num, [])
            if tok not in pins[nn][num]:
                pins[nn][num].append(tok)
    for t in ch_toks:
        pins.setdefault(nn, {}).setdefault('*', []).append(t)
json.dump(pins, open('/tmp/alg-verifier-pins.json', 'w'), indent=1)
total = sum(len(v) for d in pins.values() for v in d.values())
print(f'verifier pins: {len(pins)} chapters, {total} tokens -> /tmp/alg-verifier-pins.json')
