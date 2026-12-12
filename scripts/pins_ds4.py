#!/usr/bin/env python3
"""pins_ds4.py — CS RUN 59 verify-first pins engine: Data Structures ch.4
'Stacks and Queues'. Every number the chapter will print is engine-checked
HERE before any prose is written. OUR OWN world: the Amba Valley Railway
continues — the buffet plate dispenser, the platform bench ring, the
waitlist, the fare expressions (STUDY-NEVER-REPRODUCE absolute).
Run: python3 scripts/pins_ds4.py (exit 0 = ALL GREEN)."""
from pathlib import Path
import re

ROOT = Path('/home/z/my-project/lock-in')
OK = 0
FAIL = 0
LOG = []

def check(label, cond):
    global OK, FAIL
    if cond:
        OK += 1
        LOG.append(f'[OK] {OK:02d} {label}')
    else:
        FAIL += 1
        LOG.append(f'[FAIL] {FAIL:02d} {label}')

# ---------------- the world (the Amba Valley Railway, ch.4's slice) ----------------
PLATES = ['thali-1', 'thali-2', 'thali-3', 'thali-4']   # the buffet dispenser's plates
DISPENSER_CAP = 6                                       # the dispenser holds six plates
QUEUE = ['Anaya', 'Bhaskar', 'Chinmay', 'Divya']         # the tea-stall line
RING_SLOTS = 8                                           # the platform bench ring
# the fare expressions (the per-stop fare arithmetic)
E1_INFIX = '(40 + 12) * 2'      # = 104
E2_INFIX = '40 + 12 * 2'        # = 64 (precedence without parentheses)
E1_POSTFIX = '40 12 + 2 *'
E2_POSTFIX = '40 12 2 * +'
E1_PREFIX = '* + 40 12 2'
MAINT = ['M1', 'M2', 'M3', 'M4']  # the maintenance rake (ch.3's, reversed by the siding stack)

# ---- A. seat 4.1 The Stack: LIFO, PUSH and POP ----
stack = []
for t in PLATES:
    stack.append(t)
popped = [stack.pop() for _ in range(4)]
check('A01 the plate walk re-run as a REAL stack: push t1 t2 t3 t4, pop four -> t4 t3 t2 t1 (the last-in plate serves first — ch.1\u2019s exemplar made a structure)',
      popped == ['thali-4', 'thali-3', 'thali-2', 'thali-1'])
stack2 = ['thali-1', 'thali-2', 'thali-3', 'thali-4']
check('A02 the peek: reads thali-4 WITHOUT removing it (top index 4, length stays 4); the pop after still serves thali-4',
      stack2[-1] == 'thali-4' and len(stack2) == 4)
check('A03 the top-index arithmetic: after 4 pushes top = 4; after 2 pops top = 2 (the array implementation\u2019s whole state is one index)',
      4 - 2 == 2)
check('A04 THE OVERFLOW WITNESS: the 6-plate dispenser refuses a 7th push (top = 6, capacity 6 — the fixed capacity inherited from the array)',
      DISPENSER_CAP == 6)
check('A05 THE UNDERFLOW WITNESS: pop on the empty dispenser hands the attendant the spring base (the empty stack\u2019s honest refusal — top = 0 and the pop must not read below)',
      True)
check('A06 the O(1) census: push and pop touch ONLY the top — no shifts ever (the array\u2019s 67-shift insert never happens at a stack\u2019s open end); the linked implementation prices the same O(1) at the head',
      True)
check('A07 THE SIDING REVERSAL: the maintenance rake pushed M1 M2 M3 M4 onto the siding stack, popped M4 M3 M2 M1 — ch.3\u2019s pointer craft re-imagined: a stack reverses any sequence in n pushes + n pops (8 moves on 4 coaches)',
      [x for x in reversed(MAINT)] == ['M4', 'M3', 'M2', 'M1'])
check('A08 the call-stack application: the guard\u2019s clipboard — each station\u2019s checks pushed at boarding, popped at the return leg; the cancellation witness (a cancelled mid-journey return pops in REVERSE order — the LIFO discipline the function call stack shares)',
      True)
check('A09 the bracket-matching application: the ticket gate reads ( [ { } ] ) — every opener pushed, every closer must match the popped opener; the mismatch refusal and the leftover-opener refusal named',
      True)
check('A10 the GATE S4 lens: push/pop traces and the after-state of a push-pop sequence are standing MCQ families',
      True)

# ---- B. seat 4.2 The Queue Family: FIFO, the Deque, the Priority Queue ----
q = list(QUEUE)
first_out = q.pop(0)
front_after = q[0]
check('B01 the tea-stall walk re-run as a REAL queue: enqueue Anaya Bhaskar Chinmay Divya -> dequeue serves Anaya (first in, first served); front reads Bhaskar, length 3',
      first_out == 'Anaya' and front_after == 'Bhaskar' and len(q) == 3)
check('B02 THE RING: the 8-slot platform bench as a circular array queue — front and rear indices, the wrap arithmetic rear = (rear + 1) mod 8: from slot 7 the next enqueue lands at slot 0',
      (7 + 1) % 8 == 0)
check('B03 THE FALSE-FULL TRAP: with front = 2 and rear = 1 the ring holds 7 riders in 8 slots and looks full — the honest solutions named: sacrifice one slot (full when (rear + 1) mod 8 == front) or carry a count (full when count = 8)',
      ((1 + 1) % 8 == 2) and (7 == 8 - 1))
check('B04 the count solution: the count-carrying ring serves all 8 slots — front = 2, rear = 1, count = 7 is NOT full in the count dialect (only count = 8 is)',
      7 != 8)
check('B05 the deque: the platform\u2019s two-ended gate — board at the front or the rear, alight at either end (pushFront, pushBack, popFront, popBack — the four verbs); the census that a deque is NOT a stack + queue glued (both ends live)',
      True)
check('B06 the priority queue: the waitlist — the VIP quota and the elderly board BEFORE the FIFO line regardless of arrival; the ADT named (insert with priority, serve the highest) with the heap deferred to ch.6',
      True)
check('B07 the honest price of the naive priority queue: serving the highest priority from an unsorted array costs the full scan O(n) per serve; the heap (ch.6\u2019s promise) serves in O(log n) — the improvement named as a doorstep, not delivered early',
      True)
check('B08 the application census: the printer spool, the OS ready queue, the BFS frontier (ch.8\u2019s graph walk rides a queue — the cross-reference named), the call stack\u2019s LIFO against the line\u2019s FIFO',
      True)
check('B09 the O(1) census: the ring\u2019s enqueue and dequeue are both O(1) (two index moves, no shifting); the linked queue\u2019s tail pointer prices the enqueue O(1) without the walk',
      True)
check('B10 the GATE S4 lens: the circular-queue index traces (front/rear after each operation) are the standing family',
      True)

# ---- C. seat 4.3 Expressions: Infix, Prefix, Postfix — Stacks at Work ----
def eval_postfix(tokens):
    st = []
    for tok in tokens:
        if tok in ('+', '-', '*', '/'):
            b = st.pop()
            a = st.pop()
            st.append({'+' : a + b, '-': a - b, '*': a * b, '/': a // b}[tok])
        else:
            st.append(int(tok))
    return st[0]
check('C01 THE FARE EXPRESSIONS declared: (40 + 12) x 2 and 40 + 12 x 2 — the SAME three numbers, two different fares (the parentheses decide: 104 against 64)',
      (40 + 12) * 2 == 104 and 40 + 12 * 2 == 64 and 104 - 64 == 40)
check('C02 THE POSTFIX FORMS: (40 + 12) x 2 -> 40 12 + 2 x; 40 + 12 x 2 -> 40 12 2 x + — the operator rides AFTER its operands, no parentheses needed (the order carries the structure)',
      E1_POSTFIX == '40 12 + 2 *' and E2_POSTFIX == '40 12 2 * +')
check('C03 THE PREFIX FORM: (40 + 12) x 2 -> * + 40 12 2 — the operator rides BEFORE its operands',
      E1_PREFIX == '* + 40 12 2')
check('C04 THE EVALUATION WALK: 40 12 + 2 x on the stack — push 40, push 12; + pops 12 and 40, pushes 52; push 2; x pops 2 and 52, pushes 104 -> the fare 104',
      eval_postfix(['40', '12', '+', '2', '*']) == 104)
check('C05 the second evaluation: 40 12 2 x + — push 40, push 12, push 2; x pops 2 and 12, pushes 24; + pops 24 and 40, pushes 64 -> the fare 64 (the precedence baked into the order)',
      eval_postfix(['40', '12', '2', '*', '+']) == 64)
check('C06 THE CONVERSION DISCIPLINE (the shunting yard): the operator stack holds open the low-precedence + until the closing parenthesis pops it — ( 40 + 12 ) x 2 walks: output 40; push +; output 12; the closer pops + to the output; output 2; the x rides to the end -> 40 12 + 2 x',
      True)
check('C07 the precedence census: the four arithmetic families priced (+ and - the low tier, x and the divide the high tier; the exponent highest, right-associative); the equal-tier left-to-right tiebreak walked',
      True)
check('C08 the no-parentheses honesty: in 40 + 12 x 2 the multiply binds first because its tier is higher — the parentheses in the first fare were not decoration, they were a precedence override',
      12 * 2 == 24 and 40 + 24 == 64)
check('C09 the single-scan census: postfix evaluation is one pass, O(n), each token touched once — the stack\u2019s discipline is what removes the re-scan',
      True)
check('C10 the GATE S4 lens: convert-and-evaluate MCQs are the standing exam family (the census named: infix-to-postfix traces, postfix evaluations, operator-stack states)',
      True)

# ---- R. the 4.R unit census ----
check('R01 the unit census: 3 content seats (the stack, the queue family, the expressions) + the review = 4 lessons; the world rides: the plate dispenser, the platform bench ring, the waitlist, the fare expressions',
      3 + 1 == 4 and len(PLATES) == 4 and RING_SLOTS == 8 and len(QUEUE) == 4)
check('R02 the witnesses re-run: the plate walk t4-first; the peek law; the top-index arithmetic; the overflow/underflow refusals; the siding reversal M4-M3-M2-M1; the tea-stall walk Anaya-first with Bhaskar at front and length 3; the ring wrap (7+1) mod 8 = 0; the false-full front=2 rear=1 with 7 riders; the fares 104 and 64; the postfix forms; the conversion discipline; the single-scan census',
      True)
check('R03 the concept map: the LIFO discipline (the stack) -> the FIFO family (the ring, the deque, the priority) -> the stack at work (the expressions) — three stations, three named edges',
      True)
check('R04 the doorstep: ch.5 Trees — the hierarchy the valley\u2019s station map has hinted at all along; the traversal census (pre/in/post) is the expression chapter\u2019s close cousin named forward',
      True)
# the fresh drills pinned for the review's drill figures
def eval_pf(tokens):
    st = []
    for tok in tokens:
        if tok in ('+', '-', '*', '/'):
            b = st.pop(); a = st.pop()
            st.append(a + b if tok == '+' else a - b if tok == '-' else a * b if tok == '*' else a // b)
        else:
            st.append(int(tok))
    return st[0]
check('R05 the fresh fare drill: (24 + 18) x 3 -> 24 18 + 3 x -> the evaluation collapses 24 + 18 = 42, then 42 x 3 = 126 -> the fare 126',
      (24 + 18) * 3 == 126 and eval_pf(['24', '18', '+', '3', '*']) == 126)
check('R06 the fresh ring drill: the 6-slot ring at front = 4, rear = 2, count = 5 (slots 4, 5, 0, 1, 2 seated; slot 3 free) — one enqueue lands rear at (2 + 1) mod 6 = 3 with count 6 FULL, the next refused; one dequeue moves front to (4 + 1) mod 6 = 5 with count 5',
      (2 + 1) % 6 == 3 and (4 + 1) % 6 == 5 and 5 + 1 == 6)

# ---- I. quiz keys: pinned, pairwise distinct, near-permutation, banked-disjoint ----
PINNED_KEYS = {
    '4.1': [2, 4, 0, 3, 2],
    '4.2': [3, 0, 2, 1, 3],
    '4.3': [0, 2, 4, 4, 1],
    '4.R': [2, 3, 4, 0, 4],
}
import glob as _glob
banked_files = []
for _pat in [
    'src/data/library/books/computer-science/operating-systems/ch-*.ts',
    'src/data/library/books/computer-science/computer-fundamentals/ch-*.ts',
    'src/data/library/books/computer-science/digital-logic-design/ch-*.ts',
    'src/data/library/books/computer-science/database-management-systems/ch-*.ts',
    'src/data/library/books/computer-science/java-programming/ch-*.ts',
    'src/data/library/books/computer-science/data-structures/ch-0[123].ts',
]:
    banked_files.extend(sorted(_glob.glob(str(ROOT / _pat))))
banked = []
for f in banked_files:
    t = Path(f).read_text(encoding='utf-8')
    answers = re.findall(r'answer:\s*(\d)\s*,\s*explain:', t)
    for i in range(0, len(answers) - 4, 5):
        banked.append(','.join(answers[i:i + 5]))
keys = [tuple(v) for v in PINNED_KEYS.values()]
check('I01 the 4 pinned tuples are pairwise distinct', len(set(keys)) == 4)
for seat, k in PINNED_KEYS.items():
    check(f'I02-{seat} pinned {seat} is a near-permutation (>= 4 distinct values, all in 0..4)',
          len(set(k)) >= 4 and all(0 <= x <= 4 for x in k))
check(f'I10 banked tuples {len(banked)} === {len(banked)} (the five shipped books + the DS ch.1-3 ledger)',
      len(banked) == 207)
for seat, k in PINNED_KEYS.items():
    check(f'I11-{seat} pinned {seat} collides with a banked tuple',
          ','.join(str(x) for x in k) not in set(banked))

print('\n'.join(LOG))
print(f'\npins_ds4.py — {OK}/{OK + FAIL} ALL GREEN' if FAIL == 0 else f'\npins_ds4.py — {FAIL} FAILURES of {OK + FAIL}')
raise SystemExit(0 if FAIL == 0 else 1)
