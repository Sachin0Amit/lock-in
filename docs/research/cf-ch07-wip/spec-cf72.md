# SEAT cf72 — CS RUN 14 swarm, chapter 7 'Files and Your Digital Space'
## Lesson 7.2 'File Formats: the Extension Contracts'

Read `docs/research/cf-ch07-wip/SPEC_CORE.md` FULLY first — it is the shared
contract (engine-first discipline, part-file shape, block vocabulary, SVG
rules, raw-TeX law, voice). THIS file pins your unique content. You touch
ONLY your two files:
- engine: `docs/research/cf-ch07-wip/v-cf72.ts` (>= 45 checks, ALL GREEN
  before prose; final >= 5 re-read checks import your part)
- part:   `docs/research/cf-ch07-wip/part-cf72.ts`
Unique prefix for EVERY helper/palette/const: `cf72` / `c72` / `f72` (the
assembler concatenates four seats verbatim — collisions are fatal).

## Identity (pinned, stable forever)
- `id: 'cf-file-formats-the-extension-contracts'`, `number: '7.2'`,
  `title: 'File Formats: the Extension Contracts'` (VERBATIM — never
  reword)
- `prerequisites: ['cf-file-management-files-folders-and-the-desktop-metaphor']`
- `sources: ['cs-cf-web-ground-ch07']`
- `quiz` key (5 items): `[0, 4, 2, 1, 3]` — the engine pins it and the
  explain lines say why EACH wrong option fails.

## The lesson you are writing (verified fact bank — carry EXACTLY)

1. **The extension as an honest contract** (definition callout): the
   extension is the suffix after the final dot in a filename — a
   PROMISE about the contents' format, a label the OS and apps read to
   choose the icon and the opening program. It is a **label, not a
   guarantee**: renaming `report.pdf` to `report.txt` changes ZERO
   content bytes. Windows Explorer hides known extensions BY DEFAULT —
   the classic abuse is the **double-extension trick**
   (`invoice.pdf.exe` displays as `invoice.pdf`; MITRE ATT&CK documents
   it as technique T1036.007) — tie to 7.3's malware census and advise
   showing extensions.
2. **The history ladder** (brief `historical` callout): CP/M 1974 fixed
   the dot convention with 8+3 names; MS-DOS/FAT inherited it; VFAT
   (Windows 95) allowed long names with multiple dots — the LAST dot
   still starts the extension.
3. **THE FORMAT-FAMILY CENSUS** (one big `table`, engine-pinned: **8
   families, 37 extensions**):
   - documents (5): .txt, .odt, .docx, .pdf, .md
   - spreadsheets (3): .ods, .xlsx, .csv
   - presentations (2): .odp, .pptx
   - images (7 — the largest): .png, .jpg, .jpeg, .gif, .svg, .bmp,
     .webp
   - audio (5): .mp3, .wav, .flac, .aac, .ogg
   - video (5): .mp4, .mkv, .avi, .mov, .webm
   - archives (5): .zip, .rar, .7z, .tar, .gz
   - data+code (5): .json, .xml, .html, .py, .js
   Note .jpg and .jpeg are the SAME format, two spellings. The
   LibreOffice trio .odt/.ods/.odp (OpenDocument) is the CBSE IT-402
   Class IX ground: .odt = text document, .ods = spreadsheet, .odp =
   presentation; the Microsoft counterparts .docx/.xlsx/.pptx.
4. **Plain text vs binary** (definition + byte strip): text files
   (.txt/.csv/.html/.json/.py) hold readable character codes line by
   line; binary files (.png/.jpg/.docx/.exe/.mp3) hold raw bytes that
   only their owning program understands — open a JPEG in Notepad and
   you see noise. Text survives round trips; binary corrupts on sloppy
   transfer (the old FTP ASCII-mode story is a fair `warn` note).
5. **Lossy vs lossless** (the compression question):
   - LOSSLESS preserves every bit: **PNG, GIF, FLAC, ZIP** — the file
     re-expands to the exact original. Required for text, data,
     archives: a ZIP that loses bits is simply corrupt.
   - LOSSY discards detail permanently: **JPEG** targets high-frequency
     image detail the eye barely misses; **MP3/AAC** remove
     barely-audible sound; video inside .mp4/.mkv is usually lossy.
     The discarded detail CANNOT be rebuilt (irreversible), and
     re-saving a JPEG again and again degrades it further
     (generation loss — a `warn` callout).
   - THE RLE WITNESS (a `derivation`): run-length encoding compresses
     runs. `AAAAAAAAAAAA` (12 bytes) -> the pair `12A` (3 bytes):
     ratio 4:1, saving 9 bytes = 75%. THE HONEST FAILURE:
     `ABABABAB` (8 bytes) -> `1A1B1A1B1A1B1A1B` (16 bytes) = 2x
     EXPANSION when there are no runs. Compression is a bet on
     pattern, never a law.
   - THE RAW-BITMAP WITNESS (worked `example`): a 1920 x 1080 image
     at 3 bytes (RGB) per pixel = $1920 \times 1080 \times 3 =
     6{,}220{,}800$ bytes $= 5.93$ MiB $= 6.22$ MB decimal. Why formats
     compress: raw bitmaps are enormous; PNG squeezes losslessly,
     JPEG throws detail away.
6. **Magic numbers — the real identity** (definition + table + figure):
   the first bytes of a well-formed file carry a fixed **signature**
   the creating program wrote: **PNG `89 50 4E 47 0D 0A 1A 0A`** (8
   bytes; the middle four spell "PNG"), **JPEG `FF D8 FF`**, **PDF `25
   50 44 46`** (reads `%PDF`), **ZIP `50 4B 03 04`** (the first two
   bytes spell "PK"), **GIF `47 49 46 38`** ("GIF8"), Windows EXE `4D
   5A` ("MZ"), MP3 with an ID3 tag starts `49 44 33` ("ID3"). The
   extension can lie; the signature is what file-type checkers and
   antivirus actually read.
7. **The office-formats-are-ZIP story** (an `insight` note, engine
   count: the OOXML trio .docx/.xlsx/.pptx + the ODF trio
   .odt/.ods/.odp = 6 extensions that ALL sniff as `50 4B` PK): modern
   office documents are ZIP packages of XML parts. Rename a copy of
   `report.docx` to `report.zip` and it opens in any archive tool —
   same bytes, two contracts. (Ground: the OASIS OpenDocument
   specification defines ODF files as ZIP packages.)

## Figure plan (body >= 3, computed SVG, SPEC_CORE rules)
- FIG A (body) 'THE FORMAT-FAMILY MAP': 8 family panels, each with its
  member extensions and its count (5/3/2/7/5/5/5/5), the census total
  37 in a corner badge.
- FIG B (body) 'TEXT VS BINARY, BYTE BY BYTE': two file strips — the
  .txt strip showing readable characters above their byte cells, the
  .png strip showing signature bytes then noise cells; caption pins
  'the extension is a label, the bytes are the truth'.
- FIG C (body) 'THE MAGIC-NUMBER WITNESS': a hex-viewer strip of 16
  cells per row for PNG / JPEG / PDF / ZIP with the signature cells
  highlighted and the ASCII decode below (PNG, %PDF, PK).
- FIG D (body) 'LOSSY VS LOSSLESS': the same source image flowing into
  two pipelines — PNG/ZIP/FLAC ('every bit returns') vs JPEG/MP3
  ('discarded detail never returns') — with the 12-byte -> 3-byte RLE
  witness strip inset.
- SOLUTION figures (>= 4 across exercises): a magic-number sniff board
  (identify the format from the bytes); an RLE arithmetic board (encode
  + the expansion failure); a lossy/lossless classification ladder; an
  office-is-ZIP panel (the rename witness with PK highlighted).

## Exercises
15 questions across graded sets (L1..L3+, honest 'exam-style' labels):
match extensions to families, spot the odd one out, sniff the format
from a signature, RLE encode/decode with ratios, classify lossy vs
lossless for a given purpose (photo album vs spreadsheet backup),
the rename-changes-nothing principle, the hidden-extension security
ask. Include a `terms` bank (file format, extension, plain text,
binary, lossless, lossy, compression, run-length encoding, magic
number, signature, archive, container) and an `exam` callout
(SSC/banking 'file extensions' + CBSE IT-402 'digital documentation,
.odt/.ods/.odp' + Cambridge 9618-style 'file types and formats' asks).
