# SPEC seat # SPEC8.1 — 'The Hierarchy and the Shell Lever' (part files part-os81-a/b/c.ts, blocks81a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-hierarchy-and-shell-lever, number 8.1. Sources: cs-os-hlw3e-ch2 (the banked extract hlw-ch2-hierarchy-ref.txt) + cs-os-hlw3e-ch1-5-6 (the banked HLW extracts).

**Arc (sections):**
1. Opening — the theory is built; this is the practice pole: the manager touched by hand. The command line and the single tree.
2. THE SINGLE TREE (banked HLW ch.2): one root for everything (against Windows's drive letters — 8.4's pole); mount grafts filesystems INTO the tree; the path resolution walk (/var/log/syslog = root → var → log → syslog); the dot-dot walk (from /home/ash/bin, .. twice lands at /home then /; .. at the root stays the root).
3. THE FHS CENSUS (the seat's engine): /bin the binaries, /etc the configuration, /home the users, /var the variable data, /usr the bulk, /tmp the scratch (world-writable, often wiped at boot), /proc the live kernel view, /dev the devices (8.2's subject) — each with its honest one-liner.
4. THE PATH RESOLUTION WALK (the seat's second engine): the PATH environment variable as an ordered list; ls resolves at /usr/bin (the first matching directory), ifconfig at /usr/sbin, useradd at /usr/sbin — the FIRST match wins, which is why a fake earlier entry shadows the real command (the shadow attack named honestly).
5. THE PERMISSIONS TRIO (OUR OWN arithmetic): r=4, w=2, x=1 per class (user, group, other, left to right) — 755 = rwxr-xr-x, 644 = rw-r--r--, 700 = rwx------; the walk: what can the other class do to a 644 file? read only. What can the owner do? read and write.
6. THE SHELL LEVER (banked): the shell as a REPL — read the line, expand the words (glob, variable, quote), resolve through PATH, fork (ch.2's fork/exec), exec in the child, wait for the exit status; the pipeline | (8.3's pipe preview).
7. Close: the tree is the map, the shell is the lever; the tree's strangest leaves are the device files — 8.2's subject. GATE lens: the FHS paths and the permissions arithmetic are repeat marks.

**Pinned witnesses you may print (all engine-verified in pins-os8.txt section A):** the FHS census; the single-root honesty; the dot-dot walk; the PATH resolution (ls → /usr/bin, ifconfig → /usr/sbin); the chmod arithmetic (755/644/700); the shell-lever census.

**Quiz key (V-OS81): [2, 0, 1, 4, 3]** — the 5 quiz items' correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE SINGLE TREE — the FHS as a rooted tree with the honest one-liners; (2) THE PATH WALK — the ordered list with ls and ifconfig resolving at their first matches. SOLUTION figures (2-3): the permissions trio panel (the rwx bits as three class-rows with 755/644/700 priced); the dot-dot walk; the shell REPL cycle (read → expand → resolve → fork → exec → wait).

**Illustrations:** Illustration 1 the tree read aloud; Illustration 2 the PATH walked; Illustration 3 the permission bits priced. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `os81SingleTreeSvg()`, `os81PathWalkSvg()`; part-b: `os81PermissionsTrioSvg()`, `os81DotDotWalkSvg()`; part-c: `os81ShellReplSvg()`.

---
