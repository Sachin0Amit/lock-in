# SEAT 61 — part-eli5-61.ts — lesson 6.1 'The Network Idea'

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-cf-ch06-wip/part-eli5-61.ts
PINS: /home/z/my-project/docs/research/eli5-cf-ch06-wip/pins-61.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-cf-ch06-wip/SPEC-CORE.md (the RUN-6 seat contract — same laws)

THE LESSON'S ARC (know it before you re-voice): the first meeting with
networks — why two machines want to talk (files, printers, one Internet
connection shared); the five components of every conversation (sender,
receiver, communication medium, message, protocol); the distance census
(PAN about 10 m / Bluetooth class, LAN up to 1 km / room-floor-building,
MAN 30-40 km / cable-television class, WAN across countries — the
Internet as the largest WAN); wired versus wireless media; topology and
the link count (star n-1, bus 1 backbone, ring n, mesh n(n-1)/2 — the
wiring bill for n = 6 reads 5/1/6/15, the MDN case n = 10 gives mesh 45
cables versus 10 with one switch, a saving of 35); bandwidth and latency
named honestly (the units ladder 1,024 per rung, the megabit/megabyte
trap 1 MBps = 8 Mbps, the hop ribbon 4 hops x 25 ms = 100 ms one way,
200 ms round trip); packets and the postal idea (the 750-byte message in
3 packets of 250 + 20-byte headers = 810 bytes on the wire, 7.41%
overhead); the device census one line each (NIC, hub, switch, router,
modem, access point). 101 blocks, quiz key [3,0,2,4,1], 15 exercise
answers. WORD FLOOR: 10,918 (aim ~11,150-11,500).

BOLD CONVENTION (the RUN-4 seam lesson, now law): first-use technical
terms inside reader-facing strings are bolded with **term** pairs (the
house RichText renders ** as bold). NEVER use backticks in
reader-facing strings — the renderer shows them as literal characters.
Every ** you write must be a balanced pair inside the same string.
