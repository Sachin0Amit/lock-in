# SEAT alg34 — chapter 03 — lesson 3.4 "The Census: Subarray, Strassen, Closest Pair"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch03-wip/part-eli5-alg34.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch03-wip/pins-alg34.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch03-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - Three flagships price the frame on real problems: a sum, a product, a distance
  - The maximum subarray on OUR 16-day register: the best window sums 10 over days 5-13 — the crossing-window census (wholly left / wholly right / crossing) prices T(n) = 2T(n/2) + Θ(n) = Θ(n lg n) against the brute O(n²)
  - Strassen on OUR matrices A = [[3,1],[2,4]], B = [[5,2],[1,6]]: the classical C = [[16,12],[14,28]] at 8 multiplications + 4 additions; the seven products M1..M7 = 77, 30, −12, −16, 24, −7, −21 reproduce it at 7 + 18
  - The exponent margin: T(n) = 7T(n/2) + Θ(n²) = Θ(n^lg 7), lg 7 = 2.807355 — at n = 2¹⁰ the bill 7¹⁰ = 282,475,249 vs 8¹⁰ = 1,073,741,824, the factor 3.801 growing without limit
  - The closest pair on OUR 8 points: sort by x, split at the median, δ = min of the halves, the δ-strip with the 7-point packing window — T(n) = 2T(n/2) + Θ(n) = Θ(n lg n)
  - The pair priced: (2,3)-(3,4) at √2 = 1.414214, the second-closest at 3.6056, the strip candidates enumerated on the witness set


MECHANICAL FACTS: 42 blocks, quiz key [3, 2, 4, 1, 3], 12 exercise answers pinned, 0 terms.
WORD FLOOR: 7258 (aim +2-5%, ~7475).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 03 34
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch03-wip/part-eli5-alg34.ts
