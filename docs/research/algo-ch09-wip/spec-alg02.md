# spec-alg02 — seat 9.2 'String Matching: KMP and Rabin-Karp'

Your contract = COMMON_SPEC.md in this folder (read it FIRST: laws, block
contract, SVG law, ELI5 voice, word floor, staged parts). Lesson id:
`alg-string-matching-kmp-and-rabin-karp` (the orchestrator assigns number '9.2' at assembly).

## Your pinned quiz key (digits are the `answer` indices of the 5 quiz items)

[0,2,1,4,2] — pin these five digits verbatim; every quiz item's `answer`
must equal the digit at its position, and each `explain` >= 60 chars.

## Outline (teach exactly this, in ELI5 voice)

Open on finding a friend's name in a long letter without re-reading.
The naive scan and its 16 comparisons on the witness T = "ababababca",
P = "abababca" (7 at shift 0, 1 at shift 1, 8 at shift 2). KMP: the
prefix-function pi(abababca) = [0,0,1,2,3,4,0,1]; the search finds the
pattern at shift 2 with 10 character comparisons and 1 fall-back. The
failure function as "how far can I slide without losing a chance".
Rabin-Karp: Horner hash h("26") base 10 mod 101 = 26; the rolling rehash
identity ((26 - 2*10)*10 + 5) mod 101 = 65 when the window slides from "26"
to "65"; the false-hit witness mod 10: h(36) = h(26), one false hit, zero
true hits on "362" vs "26". Close on when each tool wins (KMP worst-case
linear, RK for multiple patterns), honestly.

## PINNED REGISTERS (assert these EXACT tokens in prose/tables/figures; the verifier greps them)

naive comparisons 16 (7+1+8); pi(abababca) = [0,0,1,2,3,4,0,1];
KMP finds shift 2, 10 comparisons, 1 fall-back; h("26") = 26 base 10 mod
101; rolling rehash drop-2-add-5 gives 65; false-hit witness "362" vs "26"
mod 10: 1 false hit, 0 true. CLRS 3e ch.32 (naive, Rabin-Karp, KMP,
finite-automaton) + the GATE syllabus string-matching pole are the ground;
every number is OUR engine's.

## Figure plan (>= 6 body + >= 2 solution figures, all code-computed SVG in the
sanctioned CS palette, every svg aria-labelled, captions teach, built FROM THE
PINNED NUMBERS ONLY)

(1) the naive alignment strip with comparison counts 7/1/8, (2) the
prefix table drawn as a ladder with slide arrows, (3) the KMP fall-back walk
on the witness, (4) the Horner hash place-value panel, (5) the rolling
window rehash (drop 2, add 5 -> 65), (6) the false-hit collision panel.
Solutions: the pi-table construction walk; the rehash arithmetic figure.

## References on disk (read them before writing; study-never-reproduce)

- CLRS 3e extracts in this folder: clrs3e-ch17-ref.txt (amortized), clrs3e-ch31-ref.txt (number theory), clrs3e-ch32-ref.txt (string matching), clrs3e-ch33-ref.txt (geometry), clrs3e-ch34-ref.txt (NP), clrs3e-ch35-ref.txt (approximation), skiena3e-ch09-ref.txt + skiena3e-tsp-catalog-ref.txt (Skiena).
- Use them for structure and concept checks ONLY. Every roster, number, table and exercise you write must be OUR OWN (the pinned registers above).

## Output

Write `docs/research/algo-ch09-wip/part-alg02-a.ts`, then
`part-alg02-b.ts`, then `part-alg02-c.ts` (staged order,
each file complete on disk before the next). Exports: `blocks02a`,
`blocks02b`, `blocks02c` (each `Block[]`). Return the three
file paths plus a 5-line content summary.
