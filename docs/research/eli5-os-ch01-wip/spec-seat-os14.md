# SEAT os14 — chapter 01 — lesson 1.4 "A Linux Boots: the Live Tour"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch01-wip/part-eli5-os14.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch01-wip/pins-os14.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch01-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - firmware
  - BIOS and UEFI
  - MBR and GPT
  - the bootloader
  - GRUB2
  - vmlinuz and initramfs
  - early user space
  - PID 1
  - systemd units
  - the boot log

MECHANICAL FACTS: 56 blocks, quiz key [1, 0, 4, 2, 3], 6 exercise answers pinned, 30 terms.
WORD FLOOR: 9100 (aim +2-5%, ~9373).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 01 14
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch01-wip/part-eli5-os14.ts
