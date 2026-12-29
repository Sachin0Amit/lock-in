# SEAT jav32 — chapter 03 — lesson 3.2 "equals and hashCode, Proved Inseparable"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-jav-ch03-wip/part-eli5-jav32.ts
PINS: /home/z/my-project/docs/research/eli5-jav-ch03-wip/pins-jav32.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-jav-ch03-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the meeting: t1 = new Trail("Kalsubai", 1646, 500) and t2 = new Trail("Kalsubai", 1646, 500) — identical content, two objects; t1 == t2 is false (references compared); Object’s default equals IS identity
  - the equals contract: 5 laws — reflexive, symmetric, transitive, consistent, x.equals(null) false — each priced on a Trail walk (the symmetry break shown honestly)
  - the hashCode contract: equal objects MUST have equal hash codes — the law that unlocks HashSet and HashMap; hash picks the bucket, equals confirms: two questions, both must agree
  - THE PROOF: the HashSet census both ways — WITH hashCode overridden, two "Kalsubai 1,646" Trails collapse to 1 entry; WITHOUT it the identity hash separates them into different buckets → 2 entries, the silent bug until contains() lies (EJ item 11)
  - the craft: the good hashCode uses the SAME fields equals uses (Objects.hash(name, altitude)); the cheap constant hashCode priced at O(n); the instanceof vs getClass debate (EJ item 10); the mutable-key stranding hazard
  - the record verdict: records get equals/hashCode generated free and correct — the whole bug class cannot happen on a record

MECHANICAL FACTS: 66 blocks, quiz key [0, 4, 3, 1, 0], 6 exercise answers pinned, 13 terms.
WORD FLOOR: 8833 (aim +2-5%, ~9097).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_jav_check_seat.py 03 32
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-jav-ch03-wip/part-eli5-jav32.ts
