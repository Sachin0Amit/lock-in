# SEAT os92 — chapter 09 — lesson 9.2 "The Security Mechanism Census"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch09-wip/part-eli5-os92.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch09-wip/pins-os92.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch09-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the five violations: confidentiality, integrity, availability, theft of service, denial of service
  - the program-threat census: trojan, trap door, login spoofer, overflow, virus, worm
  - the smash geometry: 64-byte buffer, return address at 72, the 80-byte span
  - the canary: a $2^{64}$ blind guess
  - cryptography at census level: symmetric, asymmetric, the one-time pad (the Cybersecurity cross-reference declared)
  - the salt arithmetic: 65,536 variants, the 196,608x dictionary multiplier
  - the Linux craft: /etc/passwd 7 fields, /etc/shadow 9 fields, the field-2 conventions
  - the PAM stack: required accumulates, requisite aborts
  - the defense census: virus protection, auditing, IDS, firewall, hardening

MECHANICAL FACTS: 89 blocks, quiz key [2, 4, 3, 1, 0], 6 exercise answers pinned, 31 terms.
WORD FLOOR: 12019 (aim +2-5%, ~12379).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 09 92
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch09-wip/part-eli5-os92.ts
