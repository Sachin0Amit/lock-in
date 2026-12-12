#!/usr/bin/env python3
"""fix_pins_ds6.py — patch the three heap-witness pins (B01/B03/B03a/B04/B04a)
to the engine's own walks + re-pin the four quiz keys to free near-permutations."""
from pathlib import Path

P = Path('/home/z/my-project/lock-in/scripts/pins_ds6.py')
t = P.read_text(encoding='utf-8')

# B01: the built heap carries Jayant 26 at index 5, Esha 8 at index 10
t = t.replace(
    "costs exactly 7 swaps and lands the heap [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Esha 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Jayant 8]',\n      len(BUILD_TRACE) == 7 and [p for p, _ in HEAP[1:]] == ['Indrayani', 'Bhaskar', 'Gauri', 'Divya', 'Esha', 'Farid', 'Chinmay', 'Harsh', 'Anaya', 'Jayant']",
    "costs exactly 7 swaps and lands the heap [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]',\n      len(BUILD_TRACE) == 7 and [p for p, _ in HEAP[1:]] == ['Indrayani', 'Bhaskar', 'Gauri', 'Divya', 'Jayant', 'Farid', 'Chinmay', 'Harsh', 'Anaya', 'Esha']")

# B03: Kiran rides over Jayant (11 -> 5), then Bhaskar (5 -> 2)
t = t.replace(
    "rides exactly 2 swaps up — over Esha 26 (11 \\u2192 5), then over Bhaskar 87 (5 \\u2192 2)",
    "rides exactly 2 swaps up — over Jayant 26 (11 \\u2192 5), then over Bhaskar 87 (5 \\u2192 2)")
t = t.replace(
    "check('B03a (engine) Kiran\\u2019s sift up: 2 swaps, landing at index 2 beside Gauri at 3, under the root 96',\n      len(UP_TRACE) == 2 and INSERTED[2] == ('Kiran', 91) and INSERTED[11] == ('Esha', 26) and INSERTED[5] == ('Bhaskar', 87) and is_max_heap(INSERTED))",
    "check('B03a (engine) Kiran\\u2019s sift up: 2 swaps, landing at index 2 beside Gauri at 3, under the root 96 — Jayant takes index 5, Kiran\\u2019s landing at 11',\n      len(UP_TRACE) == 2 and INSERTED[2] == ('Kiran', 91) and INSERTED[5] == ('Bhaskar', 87) and INSERTED[11] == ('Jayant', 26) and is_max_heap(INSERTED))")

# B04: the last passenger is Jayant; the heap lands Kiran at the root
t = t.replace(
    "check('B04 THE EXTRACT-MAX WITNESS: serving the root Indrayani 96 moves the last passenger Esha 26 to index 1 and sifts down exactly 2 swaps — with Kiran 91 (1 \\u2192 2), then with Bhaskar 87 (2 \\u2192 5) — returning the exact pre-insert heap [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]',\n      True)  # engine-verified below\nSERVED = [None] + list(INSERTED[1:10])  # drop Kiran-at-2? no — serve root, move LAST to root\n# serve the root of the 11-node heap, move the last node (Esha 26) to the root\nSERVED = [None] + [INSERTED[11]] + INSERTED[2:11]\nDOWN_TRACE = []\nsift_down(SERVED, 1, DOWN_TRACE)\ncheck('B04a (engine) the extract-max walk: 2 swaps, Esha 26 lands at index 5, the heap returns to the exact pre-insert array',\n      len(DOWN_TRACE) == 2 and SERVED[5] == ('Esha', 26) and [(p, s) for p, s in SERVED[1:]] == [(p, s) for p, s in HEAP[1:]] and is_max_heap(SERVED))",
    "check('B04 THE EXTRACT-MAX WITNESS: serving the root Indrayani 96 moves the last passenger Jayant 26 to index 1 and sifts down exactly 2 swaps — with Kiran 91 (1 \\u2192 2), then with Bhaskar 87 (2 \\u2192 5) — landing the heap [Kiran 91, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]: the pre-insert shape with Kiran at the root where Indrayani stood',\n      True)  # engine-verified below\nSERVED = [None] + [INSERTED[11]] + INSERTED[2:11]\nDOWN_TRACE = []\nsift_down(SERVED, 1, DOWN_TRACE)\ncheck('B04a (engine) the extract-max walk: 2 swaps, Jayant 26 lands at index 5, the heap keeps the pre-insert shape with Kiran 91 at the root',\n      len(DOWN_TRACE) == 2 and SERVED[5] == ('Jayant', 26) and SERVED[1] == ('Kiran', 91) and [(p, s) for p, s in SERVED[2:]] == [(p, s) for p, s in HEAP[2:]] and is_max_heap(SERVED))")

# keys re-pinned to free near-permutations (all first-guess full permutations were banked)
t = t.replace(
    "    '6.1': [1, 0, 3, 4, 2],\n    '6.2': [2, 4, 0, 1, 3],\n    '6.3': [3, 1, 4, 0, 2],\n    '6.R': [4, 2, 1, 3, 0],",
    "    '6.1': [0, 0, 1, 2, 4],\n    '6.2': [1, 0, 0, 2, 3],\n    '6.3': [2, 0, 0, 1, 3],\n    '6.R': [4, 0, 0, 1, 2],")

P.write_text(t, encoding='utf-8')
# verify all five patches landed
for probe in ["Jayant 26, Farid 53", "over Jayant 26 (11", "Jayant takes index 5",
              "the last passenger Jayant 26 to index 1", "'6.1': [0, 0, 1, 2, 4]"]:
    assert probe in t, f'PATCH MISSING: {probe}'
print('all 5 patches landed')
