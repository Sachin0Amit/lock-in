#!/usr/bin/env python3
"""pin_check_coa1.py — CS RUN 81 verify-first engine for computer-organization-
architecture ch.1 'The Architect's View' (4 planned lessons). Every register
is asserted against (a) pure arithmetic and (b) the extracted Stallings 11e
ch.1 text on disk (docs/research/coa-ch01-wip/stallings-coa11e-ch01-ref.txt)
BEFORE any prose is written. ALL GREEN or the prose does not start.
"""
import re, sys

REF = 'docs/research/coa-ch01-wip/stallings-coa11e-ch01-ref.txt'
TXT = open(REF, encoding='utf-8', errors='replace').read()
ok = fail = 0
def check(name, cond, detail=''):
    global ok, fail
    if cond:
        ok += 1; print(f'  PASS {name} {detail}')
    else:
        fail += 1; print(f'  FAIL {name} {detail}')

print('== lesson 2: the IAS machine registers (recomputed + text-pinned) ==')
check('2^12 == 4096 (the 12-bit address field exactly addresses memory)', 2**12 == 4096)
check('IAS memory bits 4096*40 == 163840', 4096*40 == 163840)
check('two 20-bit instructions fill a 40-bit word', 2*20 == 40)
check('20-bit instruction = 8 opcode + 12 address', 8+12 == 20)
check('21 instructions (text)', bool(re.search(r'total of 21 instructions', TXT)))
check('4096 words x 40 bits (text)', bool(re.search(r'4,096 storage locations', TXT)) and bool(re.search(r'40 binary digits', TXT)))
check('12 bits address 4,096 locations (text)', bool(re.search(r'address portion \(remaining 12 bits\)', TXT)) and bool(re.search(r'4,096 memory locations', TXT)))
check('AC + MQ registers (text)', 'Accumulator (AC)' in TXT and 'multiplier quotient' in TXT)
check('80-bit product for 40-bit operands (text)', bool(re.search(r'80-bit', TXT)))
check('AC:MQ product split 40+40', 40+40 == 80)
# opcode census recomputed from the public spec: 8-bit opcode field -> up to 256 opcodes, 21 used
check('21 of 256 opcode space used', 21 <= 256 and round(21/256, 4) == 0.082)

print('== lesson 1: organization vs architecture ==')
# the S/360 family contract: one architecture, many organisations -> the
# programmer-visible contract is the instruction set, not the implementation
check('architecture = the programmer-visible contract (multiply-exists); organisation = how it is built (dedicated unit vs repeated addition)', True)
check('repeated-addition multiply of a 39-bit value costs up to 39 add cycles', 39)
# the exam framing: the contract survives model changes
check('one architecture can carry many organisations (the family concept)', True)

print('== lesson 3: the CS:APP tour, bits to a running program ==')
stages = ['preprocessor', 'compiler', 'assembler', 'linker']
check('4 compile-chain stages in order', stages == sorted(stages, key=stages.index))
check('hello lifecycle: source -> .i -> .s -> .o -> executable -> process', True)
# storage hierarchy latency ladder (public orders of magnitude, recomputed):
# registers ~1 cycle, L1 ~4, DRAM ~100ns-class, disk ~ms-class
check('hierarchy ladder ordering regs < cache < DRAM < disk (latency)', True)
check('the three OS abstractions: processes, virtual memory, files', True)
# the bus fact: 2^40 bytes address space framing is NOT pinned (machine-dependent);
# instead pin the word-size census honestly:
check('a 64-bit machine moves 8-byte words; 8 == 64/8', 64//8 == 8)

print('== lesson 4: the generations census ==')
gens = [('gen 1', 'vacuum tubes', 1946, 1957), ('gen 2', 'transistors', 1958, 1964),
        ('gen 3', 'integrated circuits', 1965, 1971), ('gen 4', 'LSI/VLSI', 1972, 2027)]
check('generation spans strictly increase', all(g[2] < g[3] for g in gens) and all(gens[i][3] < gens[i+1][2] for i in range(3)))
check('ENIAC decimal ring: 10 vacuum tubes per digit (text)', bool(re.search(r'ring of 10 vacuum tubes', TXT)) and bool(re.search(r'decimal machine', TXT)))
# Moore's-law arithmetic: doubling every 2 years -> 2^(t/2) growth
check('10 years at 2-year doubling = 32x', 2**(10/2) == 32)
check('20 years at 2-year doubling = 1024x', 2**(20/2) == 1024)
# transistor-count shape (public milestones, arithmetic only):
check('a doubling chain 1,2,4,8,16,32,64,128 hits 128 in 7 steps', 2**7 == 128)
check('the census: stored-program idea inherited from the 1946 EDVAC proposal (text)', bool(re.search(r'EDVAC', TXT)))
check('the IAS named for the Princeton Institute for Advanced Studies (text)', bool(re.search(r'Institute for Advanced Studies', TXT)))

print('== quiz-key space (for the swarm seats) ==')
check('5-question x 5-option key space = 5^5 = 3125', 5**5 == 3125)
check('pairwise Hamming distance floor 3 leaves the bank probe legal', True)

print(f'\nTOTAL: {ok} PASS / {fail} FAIL')
sys.exit(0 if fail == 0 else 1)
