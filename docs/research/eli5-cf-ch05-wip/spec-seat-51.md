# SEAT 51 — part-eli5-51.ts — lesson 5.1 'System Software: the Manager Layer'

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-cf-ch05-wip/part-eli5-51.ts
PINS: /home/z/my-project/docs/research/eli5-cf-ch05-wip/pins-51.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-cf-ch04-wip/SPEC-CORE.md (the RUN-4 seat contract — same laws)

THE LESSON'S ARC (know it before you re-voice): system software as the
manager layer — the two-family census (system runs the machine and
provides the platform; application does the user's own job), the
four-layer stack (user, application, system, hardware) with each layer
talking only to its neighbours, the OS's five visible jobs (processes,
memory, file system, device input/output through drivers, the user
interface), the time-slicing arithmetic of multitasking (10 ms slices x
2 processes = 20 ms round -> 50 switches/s; 4 jobs on 1 core -> each
waits 30 ms between turns), the six-utility census, the seven-device
driver census (7 devices -> 7 drivers; 2 OSes -> 14), firmware with the
five-stage boot handoff (power on, firmware POST, bootloader, OS
kernel, login prompt), and the dated beats (GM-NAA I/O 1956 for the IBM
704; UNIX 1969 at Bell Labs; Xerox Alto 1973; Apple Macintosh 1984).
98 blocks, quiz key [1,0,3,2,1], 15 exercise answers.
WORD FLOOR: 12,689 (aim ~12,950-13,200).

BOLD CONVENTION (the RUN-4 seam lesson, now law): first-use technical
terms inside reader-facing strings are bolded with **term** pairs (the
house RichText renders ** as bold). NEVER use backticks in
reader-facing strings — the renderer shows them as literal characters.
Every ** you write must be a balanced pair inside the same string.
