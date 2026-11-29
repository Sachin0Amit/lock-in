# SEAT cf71 — CS RUN 14 swarm, chapter 7 'Files and Your Digital Space'
## Lesson 7.1 'File Management: Files, Folders and the Desktop Metaphor'

Read `docs/research/cf-ch07-wip/SPEC_CORE.md` FULLY first — it is the shared
contract (engine-first discipline, part-file shape, block vocabulary, SVG
rules, raw-TeX law, voice). THIS file pins your unique content. You touch
ONLY your two files:
- engine: `docs/research/cf-ch07-wip/v-cf71.ts` (>= 45 checks, ALL GREEN
  before prose; final >= 5 re-read checks import your part)
- part:   `docs/research/cf-ch07-wip/part-cf71.ts`
Unique prefix for EVERY helper/palette/const: `cf71` / `c71` / `f71` (the
assembler concatenates four seats verbatim — collisions are fatal).

## Identity (pinned, stable forever)
- `id: 'cf-file-management-files-folders-and-the-desktop-metaphor'`,
  `number: '7.1'`,
  `title: 'File Management: Files, Folders and the Desktop Metaphor'`
  (VERBATIM — never reword)
- `prerequisites: ['cf-unit-6-completion-review']`
- `sources: ['cs-cf-web-ground-ch07']`
- `quiz` key (5 items): `[4, 1, 0, 3, 2]` — the engine pins it and the
  explain lines say why EACH wrong option fails.

## The lesson you are writing (verified fact bank — carry EXACTLY)

1. **The file abstraction** (open with a definition callout): a file is a
   named sequence of bytes the system stores as one unit, plus its
   **metadata** — name, size in bytes, the timestamps (created, modified),
   type and permissions. Files are the unit the OS moves, copies, renames
   and deletes. The deep machinery (inodes, allocation, journaling) rides
   the 'Operating Systems' book — name the doorstep, never re-teach.
2. **Folders and hierarchy**: a folder (directory) is a container for
   files AND other folders — nesting builds a TREE. One root, every
   node one parent, unique names inside one folder. Use a `derivation`
   or `example` with the pinned fixed tree below.
3. **THE PINNED TREE** (use verbatim in figures, Illustrations, exercises):
   `/home/mira/` contains `Documents/` (which contains `school/` holding
   `essay.odt` + `data.csv`, plus `notes.txt`), `Pictures/picnic.png`,
   `Music/song.mp3`. Census: **5 files, 6 folders** (home, mira,
   Documents, school, Pictures, Music), depths 4-5, the school files at
   depth 5 (home-mira-Documents-school-file).
4. **The desktop metaphor, honestly historicized** (a `historical`
   callout, OUR OWN retelling): the screen as a desk, icons as papers and
   folders, drag-to-trash as discard. Xerox 8010 **Star shipped 1981** —
   the first commercial system with the GUI, icons and the desktop
   metaphor; David Canfield Smith is credited with naming it at Xerox.
   Apple **Lisa 1983**, **Macintosh 1984**, **Windows 1.0 1985** (Star ->
   Mac gap 3 years; Mac -> Windows 1.0 gap 1 year). Say the metaphor is a
   CONVENIENCE layered over the tree, not the truth of the system.
5. **Paths**: **absolute** = from the root, starts with `/`:
   `/home/mira/Documents/school/essay.odt` (5 components after root).
   **relative** = from the current working directory (CWD):
   `Documents/notes.txt` from `/home/mira`; `school/essay.odt` from
   `/home/mira/Documents`. `.` = current, `..` = parent. PINNED
   RESOLUTION WALKS (engine-checked, teach step by step):
   - from `/home/mira/Documents`, `../Pictures/picnic.png` -> pop
     Documents -> `/home/mira` -> push Pictures -> `/home/mira/Pictures`
     -> `picnic.png`.
   - from `/home/mira/Documents/school`, `../../Music/song.mp3` -> pop
     school -> pop Documents -> `/home/mira` -> Music -> song.mp3 (2 ups).
   - full circle: `../../Documents/school/data.csv` from
     `/home/mira/Documents/school` returns to itself.
   Windows shape: `C:\Users\mira\Documents\essay.odt` — drive letter +
   backslash separators; **case-insensitive** on Windows (`Essay.ODT` =
   `essay.odt`), **case-sensitive** on Linux (distinct files).
6. **Naming instincts** (the craft, ties forward to 7.3): CP/M **1974**
   ran 8-char name + 3-char type on 8-inch floppies; MS-DOS inherited the
   FAT **8.3** limit; VFAT (**Windows 95**) lifted names to **255**
   characters + spaces + multiple dots; modern systems keep 255 per
   component. Windows **MAX_PATH = 260** (drive + colon + backslash +
   256 + NUL). Forbidden in Windows names: `/ \ : * ? " < > |` (9
   characters); Linux forbids `/` and NUL. `.` and `..` are reserved.
   Good habits: no spaces (or quote them), hyphens/underscores,
   zero-padded versions, ISO dates `YYYY-MM-DD` (10 chars) that sort
   chronologically as strings.
7. **The version-sort trap** (a `warn` callout + worked Illustration):
   lexicographic sort puts **v10 BEFORE v2** (the character '1' 0x31 <
   '2' 0x32): v1, v10, v2, v9. Repairs: zero-pad (`v09` sorts before
   `v10`) or date-stamp (`2026-11-09` < `2026-11-10` < `2026-11-29`).
8. **The OS doorstep** (prose, once): file systems, permissions and the
   whole manager layer belong to 'Operating Systems' on this shelf; the
   file/folder vocabulary here is the user-level meeting.

## Figure plan (body >= 3, computed SVG, SPEC_CORE rules)
- FIG A (body) 'THE PINNED TREE': the /home/mira tree drawn node-and-edge,
  6 folders + 5 files labelled, depths ticked; caption carries the
  absolute path witness /home/mira/Documents/school/essay.odt.
- FIG B (body) 'THE DESKTOP METAPHOR MAP': a screen rectangle holding
  document icons, a folder icon and a trash can, arrows mapping each to
  its tree reality (icons -> files, folder -> directory, trash ->
  delete); caption names Xerox Star 1981.
- FIG C (body) 'THE .. WALK': the resolution of
  ../../Music/song.mp3 from /home/mira/Documents/school as a stepped
  arrow walk up two rungs then down into Music (2 ups pinned).
- FIG D (body) 'THE NAME-LENGTH LADDER' (optional): 8.3 -> VFAT 255 ->
  MAX_PATH 260 history strip with REPORTS.TXT vs school-reports.txt.
- SOLUTION figures (>= 4 across exercises): a path-resolution board for
  a fresh .. walk; an absolute-vs-relative classification panel; the
  version-sort trap board (v1, v10, v2, v9 in honest string order with
  the fixed zero-padded order beside it); a case-sensitivity compare
  (Essay.ODT vs essay.odt on Windows vs Linux).

## Exercises
15 questions across graded sets (L1..L3+, honest 'exam-style' labels):
count folders/files in a fresh tree, resolve .. paths step by step,
classify absolute vs relative, repair bad filenames (spaces, forbidden
characters, unpadded versions), the v10/v2 sort trap, case-sensitivity
judgement calls, metadata census (what a file's metadata holds).
Include a `terms` bank (file, folder, directory, tree, root, path,
absolute path, relative path, CWD, metadata, extension, desktop
metaphor) and an `exam` callout (SSC/banking computer awareness 'file
management, directories' + CBSE IX-X 'file and folder management' +
Cambridge 9618-style 'file types and organisation' asks).
