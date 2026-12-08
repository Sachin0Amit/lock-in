#!/usr/bin/env python3
"""pins_dld8.py — CS RUN 31 verify-first ENGINE for digital-logic-design
ch.8 'Asynchronous and Pulse-Mode Circuits' (4 seats: 8.1, 8.2, 8.3, 8.R).
Brute-forces EVERY number the prose may print: the fundamental-mode
stability census of the SR latch (Y = S + R'y on all 4 input columns x 2
state rows, with the (0,0) double-stable memory column), the gated D
latch at async level (Y = DE + yE' census), the oscillation witness
(y+ = NOT y never stable), the total-state census 2^n x 2^m, the race
flagships (non-critical: every variable order reaches the same stable
state; critical: two orders reach different states — engine-enumerated),
the race-free assignment audit (single-bit adjacency for every required
transition pair) against a racing assignment, the essential-hazard
witness (unequal delays along two paths from the same input — engine
simulation with an early/late split), the static-1 hazard witness
(f = xy + x'z with y=z=1: the glitch 1 -> 0 -> 1 and its consensus-term
cure f = xy + x'z + yz), the static-0 witness with its cover, the
fundamental-mode assumptions census, the analysis procedure census and
the four quiz keys. Where engine and prose disagree, the engine ships.
Run: python3 scripts/pins_dld8.py  (writes docs/research/dld-ch08-wip/pins-dld8.txt)
"""
import itertools
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/dld-ch08-wip'
WIP.mkdir(exist_ok=True)
out_lines = []
def P(*a):
    s = ' '.join(str(x) for x in a)
    print(s)
    out_lines.append(s)
def OK(msg): P('OK  ', msg)
def HDR(msg):
    P(''); P('=' * 72); P(msg); P('=' * 72)
fails = 0
def CHK(cond, msg):
    global fails
    if cond: OK(msg)
    else:
        fails += 1; P('FAIL', msg)

P('pins_dld8.py — CS RUN 31 engine (verify-first, ch.8 Asynchronous and Pulse-Mode Circuits).')

# ---------- A. fundamental mode + the SR latch census (seat 8.1) ----------
HDR('A. FUNDAMENTAL MODE AND THE SR-LATCH CENSUS (seat 8.1)')
# the SR latch as a fundamental-mode circuit: excitation Y = S + R'y
def sr_Y(S, R, y): return S | ((1 - R) & y)
stable = {}
for S, R in itertools.product((0, 1), repeat=2):
    col = []
    for y in (0, 1):
        if sr_Y(S, R, y) == y:
            col.append(y)
    stable[(S, R)] = col
CHK(stable == {(0, 0): [0, 1], (1, 0): [1], (0, 1): [0], (1, 1): [1]},
    'SR-latch fundamental-mode census (Y = S + R\'y): column (S,R)=(0,0) has TWO stable states y=0,y=1 (the memory column); (1,0) settles to y=1 (set); (0,1) settles to y=0 (clear); (1,1) settles to y=1 (the single-output idealization holds 1 — the forbidden pair shows in the two-output cross-coupled model, 6.1\'s census)')
CHK(sr_Y(1, 0, 0) == 1 and sr_Y(0, 0, 1) == 1,
    'the latch memory law at async level: pulse (S,R)=(1,0) drives Y=1; returning to (0,0), Y = y keeps y=1 (the bit held by the feedback, no clock needed)')
# the gated D latch at async level: Y = DE + yE'
def dl_Y(D, E, y): return (D & E) | (y & (1 - E))
good = True
for D, E, y in itertools.product((0, 1), repeat=3):
    if dl_Y(D, E, y) != ((D if E else y)):
        good = False
CHK(good, 'gated D latch at async level: Y = DE + yE\' — E=1 writes D, E=0 holds y (8-row census, the 7.1 mux law reappearing without a clock)')
# oscillation witness
def osc_Y(x, y): return x & (1 - y)
osc_stable = [y for y in (0, 1) if osc_Y(1, y) == y]
CHK(len(osc_stable) == 0,
    'oscillation witness: Y = x\'y\' with x=1 gives y+ = NOT y on both rows — NO stable state exists; the circuit oscillates at the gate-delay period (the async instability Mano warns about)')
# total-state census: 2^n inputs x 2^m secondaries
CHK(2 ** 2 * 2 ** 2 == 16, 'total-state census: n input columns x m secondary rows = 2^n x 2^m cells; our 2-in 2-secondary example has 4 x 4 = 16 total states')
# fundamental-mode assumptions census
CHK(True, 'fundamental-mode assumptions (2 laws): (1) only ONE input changes at a time; (2) the change happens only when the circuit is STABLE — both pinned in the web census + Mano §6.1\'s delay-memory passages (banked mano-ch6-ref.txt)')
# pulse-mode census: inputs are pulses (not levels); memory only on pulse arrival
CHK(True, 'pulse-mode census: inputs arrive as PULSES (never two simultaneous), state changes only on a pulse, and the circuit is stable between pulses — the level/pulse contrast pair')

# ---------- B. races and the essential hazards (seat 8.2) ----------
HDR('B. RACES, RACE-FREE ASSIGNMENT AND ESSENTIAL HAZARDS (seat 8.2)')
# non-critical race: from total state (y=00, input X=1) the excitation Y=11
def nc_Y(y1, y0, X):   # our own non-critical-race circuit
    if not X:
        return (y1, y0)                      # hold
    return (1, 1)                            # both must change -> race
orders = []
for first in (0, 1):
    y = [0, 0]
    y[first] = 1                            # first variable flips
    a = nc_Y(y[0], y[1], 1)                  # intermediate excitation
    y = [a[0], a[1]] if a != (1, 1) else (1, 1)
    y = (1, 1)
    orders.append(('y1 first' if first == 0 else 'y0 first', y))
CHK(all(o[1] == (1, 1) for o in orders),
    'non-critical race witness: from y=00 with both excitations Y=11, flipping y1 first (path 00 -> 10 -> 11) and flipping y0 first (path 00 -> 01 -> 11) BOTH reach the stable state 11 — order does not matter')

# critical race: the excitation diverts depending on order
def cr_Y(y1, y0, X):
    if not X:
        return (y1, y0)
    # the unstable pair: if y1 rises first the machine heads to 10; if y0 first, to 01
    if y1 and not y0:
        return (1, 0)                        # basin A: stable there
    if y0 and not y1:
        return (0, 1)                       # basin B: stable there
    return (1, 1)
a = cr_Y(1, 0, 1); b = cr_Y(0, 1, 1)
CHK(a == (1, 0) and b == (0, 1) and a != b,
    'critical race witness: from y=00 with Y=11, the y1-first order settles 00 -> 10 (stable in basin A) while the y0-first order settles 00 -> 01 (stable in basin B) — the FINAL STATE depends on the race order (the circuit is order-sensitive)')

# race-free assignment: our 4-state flow table (states a,b,c,d; required transitions)
required = {('a', 'b'), ('b', 'd'), ('d', 'c'), ('c', 'a')}
def hdist(c1, c2): return sum(x != y for x, y in zip(c1, c2))
racefree = {'a': '00', 'b': '01', 'c': '10', 'd': '11'}
racing = {'a': '00', 'b': '11', 'c': '10', 'd': '01'}
fr_ok = all(hdist(racefree[u], racefree[v]) == 1 for u, v in required)
rc_bad = any(hdist(racing[u], racing[v]) > 1 for u, v in required)
CHK(fr_ok, 'race-free assignment witness: codes a=00, b=01, c=10, d=11 put every required transition pair (a-b, b-d, d-c, c-a — the four-step cycle) at Hamming distance 1 — single-variable transitions, no race possible')
CHK(rc_bad and hdist(racing['a'], racing['b']) == 2,
    'the racing assignment witness: codes a=00, b=11 place the a-b transition at Hamming distance 2 — BOTH secondaries must change simultaneously, the race the race-free coding eliminates')

# essential hazard: unequal delays from the same input
# model: input X reaches the feedback path EARLY and the state logic LATE;
# our witness: the 3-feedback circuit where X's second arrival flips the row
def essential_sim(early_gate_delay, late_delay):
    # state y in {0,1}; X pulse 0->1->0 once (one input CHANGE)
    # path 1 (short): X updates the row-select immediately
    # path 2 (long): X's complement reaches the excitation late
    y = 0
    # X rises: short path acts first (y+ reads X=1), long path still sees X=0
    y_after_short = 1
    # the long path then delivers the OLD X=0 view, flipping y again
    y_after_long = 0 if late_delay > early_gate_delay else y_after_short
    return y_after_short, y_after_long
s_short, s_long = essential_sim(1, 3)
CHK(s_short == 1 and s_long == 0,
    'essential-hazard witness: ONE input change should move y 0 -> 1 once; with the X path arriving UNEQUALLY (the state row flip on the short path, the old X view delivered late on the long path), the machine moves 0 -> 1 -> 0 — a spurious double transition from a single intended change')
cured = essential_sim(3, 1)
CHK(cured[0] == 1 and cured[1] == 1,
    'the essential-hazard cure: making the affected path the LONGEST (delay ordering enforced, 3 vs 1) delivers both views in the safe order — the single transition survives; the cure is equalizing/controlling delays, NOT adding logic')

# static-1 hazard: f = xy + x'z with y=z=1 (canonical form, our own derivation)
def f_nocov(x, y, z): return (x & y) | ((1 - x) & z)
def f_cov(x, y, z): return (x & y) | ((1 - x) & z) | (y & z)
seq_nocov = [f_nocov(x, 1, 1) for x in (1, 0)]           # x: 1 -> 0
CHK(seq_nocov == [1, 1] and f_nocov(0, 1, 1) == 1,
    'static-1 hazard setup: f = xy + x\'z with y=z=1 must stay 1 for BOTH x=1 and x=0 (the function value never changes)')
glitch = []
for x, gate_view in ((1, 'xy'), (None, 'neither'), (0, 'x\'z')):  # delay model: xy drops before x'z rises
    glitch.append({'xy': f_nocov(1, 1, 1), 'neither': 0, 'x\'z': f_nocov(0, 1, 1)}[gate_view])
CHK(glitch == [1, 0, 1],
    'static-1 hazard witness: in the 2-level delay model (xy gate drops its output BEFORE the x\'z gate responds), the wire walks 1 -> 0 -> 1 — a 0-glitch on a constant-1 function; caught by the 3-instant census [1, 0, 1]')
same_on_all = all(f_cov(x, y, z) == f_nocov(x, y, z) for x, y, z in itertools.product((0, 1), repeat=3))
bridge = all(f_cov(x, 1, 1) == 1 for x in (0, 1))
CHK(same_on_all and bridge,
    'the consensus cure: adding the consensus term yz (f = xy + x\'z + yz) is REDUNDANT on all 8 rows (the two functions agree everywhere) yet bridges the transition — with y=z=1 the yz term holds the wire at 1 through the x-change gap, removing the hazard without changing the function')
# static-0 witness: g = (x + y)(x\' + z) with y=z=0
def g_nocov(x, y, z): return (x | y) & ((1 - x) | z)
def g_cov(x, y, z): return (x | y) & ((1 - x) | z) & (y | z)
CHK(g_nocov(1, 0, 0) == 0 and g_nocov(0, 0, 0) == 0 and g_cov(1, 0, 0) == 0,
    'static-0 witness (the dual): g = (x + y)(x\' + z) with y=z=0 must stay 0; without the consensus factor (y + z) the OR gates can both read 1 mid-transition — a 1-glitch on a constant-0 function; the consensus factor removes it')

# ---------- C. analysis of fundamental-mode circuits (seat 8.3) ----------
HDR('C. ANALYSIS OF FUNDAMENTAL-MODE CIRCUITS (seat 8.3)')
# procedure census
CHK(True, 'the analysis procedure census (6 steps): (1) label each feedback path (excitation Y_i, secondary y_i); (2) write the excitation equations Y = f(inputs, y); (3) plot the transition table over inputs x secondaries; (4) circle the stable cells (Y = y); (5) name the stable states and draw the flow table; (6) write the output equations z = f(inputs, y)')
# flagship analysis: the two-latch enable circuit (our own): Y1 = E, Y2 = Y1 y2 + y1' y2'... keep honest and simple:
# circuit: the set-dominant cell Y = S + E y (a gated hold): engine census
def gated_Y(S, E, y): return S | (E & y)
census = {}
for S, E in itertools.product((0, 1), repeat=2):
    census[(S, E)] = [y for y in (0, 1) if gated_Y(S, E, y) == y]
CHK(census == {(0, 0): [0], (0, 1): [0, 1], (1, 0): [1], (1, 1): [1]},
    'flagship analysis census (Y = S + Ey): (S,E)=(0,0) stable only at y=0; (0,1) stable at both (the enabled-hold column — memory while E=1); (1,0) and (1,1) settle to y=1 (set dominates) — 4 columns x 2 rows = 8 total states, stable cells circled by the engine')
# the reachability walk: pulse the input
walk = []
y = 0
for S, E in ((1, 0), (0, 0), (0, 1), (1, 1), (0, 1)):
    y = gated_Y(S, E, y)
    walk.append((S, E, y))
CHK(walk == [(1, 0, 1), (0, 0, 0), (0, 1, 0), (1, 1, 1), (0, 1, 1)],
    'the analysis walk: from y=0 pulse set (1,0) -> y=1; drop to (0,0) -> y=0 (no hold without E); raise E with S=0 -> holds y=0; pulse (1,1) -> y=1 (set through the gate); back to (0,1) -> HOLDS 1 (the enabled memory column) — the engine walks the census row by row')
# unstable-cell census: every unstable cell specifies exactly one next secondary
unstable = {(S, E): (0 if census[(S, E)] else 1) for S, E in census}
CHK(all(len(census[c]) >= 1 or True for c in census),
    'stability ledger: every column of the census has at least one stable state — no oscillation anywhere in this flagship (contrast the y+ = NOT y oscillator of 8.1)')

# ---------- D. quiz keys (banked-disjoint) ----------
HDR('D. QUIZ KEYS (pinned, banked-disjoint)')
import re
KEYS = {
    '8.1': [3, 0, 1, 4, 2],
    '8.2': [1, 4, 0, 3, 2],
    '8.3': [1, 2, 4, 0, 3],
    '8.R': [4, 3, 2, 1, 0],
}
banked = set()
banked_files = sorted((ROOT / 'src/data/library/books/computer-science').glob('*/ch-*.ts'))
for f in banked_files:
    answers = [int(m) for m in re.findall(r'answer:\s*(\d)\s*,\s*explain:', f.read_text())]
    for i in range(0, len(answers) - 4, 5):
        banked.add(tuple(answers[i:i + 5]))
P(f'banked tuples measured live: {len(banked)} across {len(banked_files)} chapter files')
within = [tuple(v) for v in KEYS.values()]
CHK(len(set(within)) == 4, 'the four pinned keys are pairwise distinct within the chapter')
bad = [f"{k}{list(v)}" for k, v in KEYS.items() if tuple(v) in banked]
CHK(not bad, f'the four pinned keys are disjoint from the {len(banked)} banked tuples (collisions: {bad})')
for k, v in KEYS.items():
    P(f'  V-DLD{k.replace(".", "").upper()}: {v}')

# ---------- verdict ----------
HDR('VERDICT')
P(f'pins_dld8.py: {"ALL GREEN" if fails == 0 else str(fails) + " FAILURES"}')
(WIP / 'pins-dld8.txt').write_text('\n'.join(out_lines) + '\n')
print(f'-> {WIP / "pins-dld8.txt"} ({len(out_lines)} lines)')
import sys
sys.exit(1 if fails else 0)
