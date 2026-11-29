# SEAT cf7R — CS RUN 14 swarm, chapter 7 'Files and Your Digital Space'
## Lesson 7.R 'Unit 7 Completion Review'

Read `docs/research/cf-ch07-wip/SPEC_CORE.md` FULLY first — it is the shared
contract (engine-first discipline, part-file shape, block vocabulary, SVG
rules, raw-TeX law, voice). THIS file pins your unique content. You touch
ONLY your two files:
- engine: `docs/research/cf-ch07-wip/v-cf7R.ts` (>= 45 checks, ALL GREEN
  before prose; final >= 5 re-read checks import your part)
- part:   `docs/research/cf-ch07-wip/part-cf7R.ts`
Unique prefix for EVERY helper/palette/const: `cf7R` / `c7R` / `f7R` (the
assembler concatenates four seats verbatim — collisions are fatal).

## Identity (pinned, stable forever)
- `id: 'cf-unit-7-completion-review'`, `number: '7.R'`,
  `title: 'Unit 7 Completion Review'` (VERBATIM — never reword)
- `prerequisites: ['cf-file-management-files-folders-and-the-desktop-metaphor',
  'cf-file-formats-the-extension-contracts',
  'cf-managing-and-protecting-your-digital-space']`
- `sources: ['cs-cf-web-ground-ch07']`
- `quiz` key (5 items): `[1, 0, 3, 4, 2]` — the engine pins it and the
  explain lines say why EACH wrong option fails.

## The lesson you are writing (the 6.R review pattern — banked at
## docs/research/cf-ch06-wip/part-cf6R.ts, read its shape first)

A REVIEW seat, not new ground: the whole chapter pulled together, the
way a class revises the night before. Structure:

1. **The chapter in one table** (`table` block): the three lessons,
   their one-line big idea, their 2-3 hardest facts. Word floor is
   6,500 (hard gate 5,200) — you have room; spend it on WORKED
   recap, not padding.
2. **The census recap** (sectioned by lesson):
   - 7.1 recap: the file abstraction + metadata; folders as the tree;
     absolute vs relative paths with the pinned /home/mira tree (5
     files, 6 folders); the desktop metaphor history ladder (Xerox
     Star 1981 -> Lisa 1983 -> Macintosh 1984 -> Windows 1.0 1985);
     the naming instincts (8.3 -> VFAT 255 -> MAX_PATH 260; forbidden
     characters; the v10-before-v2 sort trap and its zero-pad / ISO
     date repairs).
   - 7.2 recap: the extension as an honest contract (label, not
     guarantee; hidden extensions + invoice.pdf.exe); the 8-family /
     37-extension census; text vs binary; lossy vs lossless (PNG/GIF/
     FLAC/ZIP vs JPEG/MP3/AAC; JPEG drops high-frequency detail, MP3
     drops barely-audible sound; generation loss); the RLE witness
     (12 A's -> '12A', 4:1, 75%; failure ABABABAB -> 2x expansion);
     the raw bitmap 1920 x 1080 x 3 = 6,220,800 bytes = 5.93 MiB;
     magic numbers (PNG 89 50 4E 47 0D 0A 1A 0A, JPEG FF D8 FF, PDF
     25 50 44 46, ZIP 50 4B 03 04, GIF 47 49 46 38); the office
     formats are ZIP story (.docx/.xlsx/.pptx + .odt/.ods/.odp all
     sniff PK).
   - 7.3 recap: the storage ladder both systems (1 KiB = 1024 B; IEC
     1998 KiB family; 1 TB = 931.32 GiB, 500 GB = 465.66 GiB; gap
     ladder 2.34/4.63/6.87/9.05%); the 3-2-1 backup rule (3 copies =
     1 original + 2 backups, 2 media, 1 offsite; media census 6;
     CD 700 MB / DVD 4.7 GB / Blu-ray 25 GB); passwords ($E = L
     \times \log_2 N$; 8 lowercase 37.60 vs 16 lowercase 75.21 —
     length beats complexity; NIST 800-63B minimum 8, allow >= 64;
     the reuse domino; 2FA); encryption (plaintext -> ciphertext with
     a key); the malware census (virus/worm/trojan/ransomware/
     spyware/adware); the digital footprint (active vs passive).
3. **The key-families drill**: a `list` of 'if the exam says X, reach
   for Y' pairs (e.g. 'a file renamed .txt still opens as a PDF' ->
   magic numbers; 'drive shows fewer GB than the box' -> 1000 vs
   1024; 'v10 sorts before v2' -> lexicographic order / zero-pad).
4. **The exam corner** (`exam` callout): the exam families this
   chapter serves — SSC/banking computer awareness (memory units,
   file extensions, security basics), CBSE IX-X (IT-402 digital
   documentation + CA-165 basics of IT), Cambridge 9618-style file
   organisation asks. Honest 'exam-style' wording only.
5. **Mixed worked Illustrations** (6-10 `example` blocks) crossing
   lesson borders: a path walk that ends in a format judgement; a
   backup audit that needs the storage ladder; an entropy row that
   needs the alphabet census; a sniff-the-file exercise that needs
   the extension table.
6. **A closing map**: where this chapter sits — the file vocabulary
   the reader now owns, and the doors ahead ('Operating Systems'
   owns the file-system machinery; 'Cybersecurity' owns the threat
   theory; 'Computer Networks' owns the cloud transport).

## Figure plan (body >= 3, computed SVG, SPEC_CORE rules)
- FIG A (body) 'THE CHAPTER MAP': three lesson panels (7.1 tree+paths /
  7.2 formats+signatures /  7.3 ladder+protection) with the cross-links
  drawn (naming -> versioning; extensions -> hidden-extension trojan ->
  malware census; storage ladder -> backup media).
- FIG B (body) 'THE EXAM TRAP BOARD': the four classic traps — the
  1000-vs-1024 gap, the hidden double extension, the v10-before-v2
  sort, the lossy-zip misconception (ZIP is lossless) — one panel each
  with the repair.
- FIG C (body) 'THE NIGHT-BEFORE LADDER': the unit census as one
  revision strip (file -> folder -> path -> extension -> format ->
  compression -> storage unit -> backup -> password -> malware ->
  footprint).
- SOLUTION figures (>= 4 across exercises): a mixed-drill solve board;
  a recap path-walk on the pinned tree; a sniff-and-classify board
  (bytes -> format -> family -> lossy/lossless); a 3-2-1 + storage
  audit combined diagram.

## Exercises
15 questions across graded sets (L1..L3+): at least one from EVERY
lesson family — path resolution, census counting, format
classification, magic-number sniffing, RLE arithmetic, unit
conversion both systems, the marketing gap, 3-2-1 audit, entropy
computation, malware classification, footprint reflection. Honest
'exam-style' labels where the genre matches.
Include a `terms` bank (the chapter's 12-16 load-bearing terms) and
the `exam` callout above.
