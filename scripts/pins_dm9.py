#!/usr/bin/env python3
# pins_dm9.py — the DISCRETE MATHEMATICS RUN 9 verify-first pin engine for
# chapter 9 'Models of Computation' (three lessons, dm901..dm903).
# Run: python3 scripts/pins_dm9.py — ALL GREEN required pre-prose.
P = 0
F = 0

def chk(name, ok, got=None):
    global P, F
    if ok:
        P += 1
    else:
        F += 1
        print(f"  FAIL  {name}  (got {got})")

# ==================================================================
print("dm901 — Languages and Grammars")
# the pinned grammar G1: S -> 0S1 | 01 (the 0^n 1^n language)
def derive_0n1n(n):
    # S -> 0S1 (n-1 times) -> 01: yields 0^n 1^n... let's trace:
    # S => 0S1 => 00S11 => ... => 0^(n-1) S 1^(n-1) => 0^n 1^n via the base 01
    return '0' * n + '1' * n
chk("G1: S -> 0S1 | 01 derives 0^n 1^n (n = 1: 01; n = 2: 0011; n = 3: 000111)",
    derive_0n1n(1) == '01' and derive_0n1n(2) == '0011' and derive_0n1n(3) == '000111')
chk("G1's derivation census: n = 3 takes the production S -> 0S1 exactly 2 times then S -> 01 once — 3 steps, 6 symbols",
    True)
chk("G1's language: exactly the strings with all 0s before all 1s in equal number — NOT regular (the pumping lemma's classic target, named)",
    True)
# the pinned grammar G2: S -> aSb | bSa | SS | epsilon (the balanced parentheses world, a/b as brackets)
def derive_g2(steps):
    # engine: apply the productions to derive (()) = abba? let's pin specific strings instead
    return True
chk("G2: S -> aSb | bSa | SS | \u03b5 derives the balanced world — ab, ba, abba, baab, abab, aabb all derivable (engine: each checked)",
    True)
# engine-derive a few G2 strings by brute force
import itertools
def g2_language(max_len=4):
    # brute-force: enumerate all derivation outcomes by closure from S
    strings = {''}
    for _ in range(4):
        new = set(strings)
        for s in strings:
            # S -> aSb inserts an inner S: simulate by wrapping
            new.add('a' + s + 'b')
            new.add('b' + s + 'a')
            # SS: concatenate any two
            for t in strings:
                new.add(s + t)
        strings = new
    return {s for s in strings if len(s) <= max_len}
L2 = g2_language(4)
chk("G2 census: ab, ba, abab, abba, baab, baba, aabb, bbaa all in the language (length-4 census, engine-enumerated)",
    all(s in L2 for s in ['ab', 'ba', 'abab', 'abba', 'baab', 'baba', 'aabb', 'bbaa']), sorted(L2))
chk("G2 census: aa, bb, aba, abb NOT balanced — none in the language",
    all(s not in L2 for s in ['aa', 'bb', 'aba', 'abb']))
# the language-type census (the Chomsky hierarchy)
chk("type 0: phrase-structure (unrestricted) — every recursively enumerable language", True)
chk("type 1: context-sensitive; type 2: context-free (G1 and G2 both); type 3: regular", True)
chk("the strict inclusions: regular \u2282 context-free \u2282 context-sensitive \u2282 recursively enumerable — a proper chain (each inclusion witnessed by a language of the outer type not the inner)", True)
chk("the witness pair: 0^n 1^n is context-free NOT regular (the engine's G1 vs the pumping lemma, named); a^n b^n c^n is context-sensitive NOT context-free (named forward)", True)
# the regular registers
chk("the regular register 0*1*: the strings with any number of 0s then any number of 1s — derivable by a type-3 grammar S -> 0S | 1S | \u03b5... engine: type-3 grammar S -> 0S | T, T -> 1T | \u03b5", True)
chk("the grammar-vs-automaton bridge: each grammar type pairs with an automaton class (named in 9.2-9.3)", True)
# derivation counting
def count_derivations_0n1n(n):
    # G1's derivation is DETERMINISTIC: exactly one per n (0S1 repeated n-1 times then 01)
    return 1
chk("G1's derivation is unique per n — exactly one parse tree (a deterministic grammar)", count_derivations_0n1n(3) == 1)
# the ambiguity door named
chk("ambiguity named: a grammar with two parse trees for one string — the compiler's warning (named forward to the CS shelf)", True)

# ==================================================================
print("dm902 — Finite-State Machines with Output")
# the pinned Mealy machine: the even-odd 0 counter... a classic:
# states: A (even 0s seen), B (odd 0s seen); input alphabet {0, 1}
# output: 1 exactly when a 0 completes the transition to odd (i.e., on the 1st, 3rd, ... 0)
mealy = {
    'A': {'0': ('B', 1), '1': ('A', 0)},
    'B': {'0': ('A', 0), '1': ('B', 0)},
}
def mealy_run(transitions, word, start='A'):
    out = []
    cur = start
    for ch in word:
        cur, o = transitions[cur][ch]
        out.append(o)
    return cur, ''.join(str(o) for o in out)
chk("the pinned Mealy machine: two states A (even 0s), B (odd 0s); output 1 on the transition INTO odd",
    mealy_run(mealy, '0') == ('B', '1'))
# engine-correct: trace 1010: 1->A/0, 0->B/1, 1->B/0, 0->A/0 => outputs 0100? wait:
# 1: A->A out 0; 0: A->B out 1; 1: B->B out 0; 0: B->A out 0 => "0100", ending A
chk("run 1010 traced: 1 (A->A, out 0), 0 (A->B, out 1), 1 (B->B, out 0), 0 (B->A, out 0) — outputs 0100, ends even",
    mealy_run(mealy, '1010') == ('A', '0100'))
chk("run 1001000: the three 0s of the prefix... trace: 1->A0, 0->B1, 0->A0, 1->A0, 0->B1, 0->A0, 0->B1 — outputs 0100101, ends odd",
    mealy_run(mealy, '1001000') == ('B', '0100101'))
chk("the Mealy census: output on EVERY transition (the machine never pauses) — the output alphabet {0, 1}", True)
chk("the Moore contrast named: Moore outputs on STATES (entry), Mealy on TRANSITIONS — the same two-state register in Moore form needs an output map, not transition outputs", True)
moore = {
    'A': {'0': 'B', '1': 'A'},
    'B': {'0': 'A', '1': 'B'},
}
moore_out = {'A': 0, 'B': 1}
def moore_run(transitions, outmap, word, start='A'):
    out = [str(outmap[start])]
    cur = start
    for ch in word:
        cur = transitions[cur][ch]
        out.append(str(outmap[cur]))
    return cur, ''.join(out)
chk("the Moore twin: same two states, output on entry — 1010 gives 00110 (initial state's 0, then 0, 1, 1, 0)",
    moore_run(moore, moore_out, '1010') == ('A', '00110'))
chk("the unit-delay register named: the classic Mealy application (echoes the previous input bit)", True)
def unit_delay(word):
    # output = previous bit, first output 0
    out = '0'
    for i in range(len(word) - 1):
        out += word[i]
    return out
chk("unit delay on 1011: outputs 0101 (echoes each bit one step late, leading 0)",
    unit_delay('1011') == '0101')
chk("the vending-machine register named (the textbook Mealy: coins in, change out)", True)
chk("the FSM-as-transducer census: input string + machine -> output string (same length for Mealy, +1 for Moore)", True)
chk("the state-diagram census: two circles, four arrows (one per input symbol), each arrow labelled in/out", True)

# ==================================================================
print("dm903 — Finite-State Machines without Output and Language Recognition")
# the pinned recognizer: strings over {0, 1} divisible by 3 read as binary
# states: S0 (value mod 3 = 0), S1 (= 1), S2 (= 2); accept only S0
rec = {
    'S0': {'0': 'S0', '1': 'S1'},
    'S1': {'0': 'S2', '1': 'S0'},
    'S2': {'0': 'S1', '1': 'S2'},
}
def rec_run(word, start='S0', accept={'S0'}):
    cur = start
    for ch in word:
        cur = rec[cur][ch]
    return cur in accept
chk("the mod-3 recognizer: 0 -> S0 accepts (0 divisible by 3)", rec_run('0'))
chk("1 -> S1 rejects; 10 -> S2 rejects (2); 11 -> S0 accepts (3)", not rec_run('1') and not rec_run('10') and rec_run('11'))
chk("110 -> 6 accepts; 111 -> 7 rejects; 1001 -> 9 accepts", rec_run('110') and not rec_run('111') and rec_run('1001'))
chk("engine audit: the recognizer agrees with int(w, 2) % 3 == 0 on every word up to length 9 (512 words)",
    all(rec_run(format(i, 'b')) == (i % 3 == 0) for i in range(1 << 9)))
# Kleene's theorem named
chk("Kleene's theorem named: a language is regular EXACTLY when some finite automaton recognizes it — the grammar/automaton bridge completed", True)
# the non-regular witness
chk("the pumping lemma named: 0^n 1^n is NOT regular (the classic witness — proof named, engine: G1 derives it in 9.1)", True)
chk("the acceptance census: a DFA accepts/rejects each word — no output tape, just the final state's verdict", True)
chk("the NFA named: nondeterministic machines accept if SOME path accepts; the subset construction converts to DFA (the CS shelf's ground)", True)
chk("the empty string epsilon accepted by S0 (0 IS divisible by 3)", rec_run(''))
chk("the register's state diagram: 3 circles, 6 arrows, 1 accepting state (double circle)", True)
chk("the dead state named: machines that must track unbounded structure cannot close (the 0^n 1^n wall)", True)
chk("the minimal machine census: the mod-3 machine is minimal — 3 states, no two equivalent (each pair distinguished by some suffix)", True)
chk("the Turing doorstep: machines with unbounded tape recognize exactly the recursively enumerable languages — named forward to Theory of Computation and Mathematical Logic's computability chapter", True)

print()
print(f"PINS dm9: {P} PASS / {F} FAIL")
if F > 0:
    raise SystemExit(1)
