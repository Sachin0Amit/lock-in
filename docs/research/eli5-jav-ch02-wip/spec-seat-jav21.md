# SEAT jav21 — chapter 02 — lesson 2.1 "Primitives versus References: the Two Worlds"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-jav-ch02-wip/part-eli5-jav21.ts
PINS: /home/z/my-project/docs/research/eli5-jav-ch02-wip/pins-jav21.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-jav-ch02-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the 8 primitive types with their widths (byte 8, short 16, int 32, long 64, float 32, double 64, char 16 Unicode, boolean) — the value world
  - int range −2,147,483,648 to 2,147,483,647 and the 32-bit wrap: max + 1 lands at the min; the cast law: (byte) 200 = −56, (int) 3.99 = 3
  - the binary floating-point honesty: 0.1 + 0.2 == 0.30000000000000004 (never test doubles with ==); integer division 7 / 2 = 3, 7 % 2 = 1, 7.0 / 2 = 3.5
  - the reference world: a variable holding the ADDRESS of a heap object; the literal pool; == comparing references; the null reference; assignment copying the address
  - the roster priced as types: ages sum 159 mean 31.8, fees sum 10,400, km sum 1,520 mean 304.0 — every column a type decision
  - var since Java 10: local type inference — the type is still there, the compiler writes it

MECHANICAL FACTS: 64 blocks, quiz key [0, 3, 0, 4, 4], 6 exercise answers pinned, 14 terms.
WORD FLOOR: 9776 (aim +2-5%, ~10069).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_jav_check_seat.py 02 21
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-jav-ch02-wip/part-eli5-jav21.ts
