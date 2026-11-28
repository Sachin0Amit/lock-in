# COMPUTER-FUNDAMENTALS (book 2 of the CS shelf) — Chapter 7 'Files and Your Digital Space' MASTER PLAN (CS RUN 13 staging, 2026-11-29)

> STAGED by CS RUN 13 (the 01:05 IST fire arrived mid-maths-run; the 35-minute law forbade opening a lesson seat). CS RUN 14 executes this plan whole: pin checker BEFORE prose, staged specs, one agent per seat, COMMIT IMMEDIATELY on ALL GREEN (the run-132 law), then the ch.7 E2E + VLM riders.

## Census reconcile (book.ts verbatim)

Chapter 7 'Files and Your Digital Space' (slug `files-and-your-digital-space`), status planned, 3 planned lessons + the unit-review seat per the whole-chapter cadence (the ch.6 precedent: 4 seats incl. 6.R):

1. **7.1 'File Management: Files, Folders and the Desktop Metaphor'** — the file abstraction; folders and hierarchy; the desktop metaphor honestly historicized (Xerox Star -> Mac -> Windows); paths (absolute vs relative); naming instincts; the OS hands the machinery to the Operating Systems book.
2. **7.2 'File Formats: the Extension Contracts'** — the extension as an honest contract (it is a label, not a guarantee); the format families (documents, images, audio, video, data/code); plain text vs binary; lossy vs lossless compression; magic numbers as the real identity; the .odp/.odt/.ods family from the CBSE IT-402 ground.
3. **7.3 'Managing and Protecting Your Digital Space'** — the workspace craft: naming conventions, versioning instincts, folder architecture; backup (the 3-2-1 rule); storage-unit ladder (KB/MB/GB/TB — the honest 1000-vs-1024 story); passwords + password hygiene; encryption/decryption tools (the CBSE 165 ground); viruses/scanners; the digital footprint and privacy basics (Cloudflare/ISOC ground).
4. **7.R review** — the chapter-close review seat on the 6.R pattern (census, key-families, the exam corner).

## Verify-first (BEFORE any prose)

`docs/research/cf-ch07-wip/pin_check_cf13.py` — pins every number to be written: the storage ladder (1 KB = 1024 B honest + the 1000-byte marketing note; KB->TB row), extension tables per family with magic numbers (PNG 89 50 4E 47, JPEG FF D8, PDF %PDF, ZIP 50 4B), path-shape witnesses (absolute vs relative on a fixed tree), the 3-2-1 rule arithmetic (3 copies, 2 media, 1 offsite), version-name sort traps (v2 vs v10 — lexicographic), compression ratios (a fixed 12-byte->3-byte run-length witness), password entropy rows (length vs alphabet arithmetic, honest exponents), the quiz keys (5 keys pairwise distinct AND disjoint from ch.1-6's key census). Run it green FIRST.

## Reference ground (staged by RUN 13; the seats deepen with their own scans — BOOKS AND INTERNET BOTH)

- REAL BOOK 1: CBSE IT-402 Class IX 'Domestic Data Entry Operator' (cbseacademic.nic.in .../402_IT_IX.pdf) — Unit 3 'Digital Documentation': office-suite components, file names + the .odp/.odt/.ods extension contracts.
- REAL BOOK 2: CBSE Computer Applications 165 Class IX 2024-25 (cbseacademic.nic.in .../Computer_Applications_Sec_2024-25.pdf) — Unit 1 'Basics of IT': storage devices, folder/file management, virus scanner/cleaner, encryption/decryption tools.
- Sibling banked ground (key cs-cf-web-ground-ch06): NCERT XII CS ch 10-12, XII IP ch 5, Kurose/Tanenbaum arcs, MDN, Cloudflare/ISOC, Wikipedia, CBSE 165.
- Log every added source in SOURCE_LOG.md under cs-cf-web-ground-ch07; study-never-reproduce absolute.

## Figure plan (amendments 10-11)

BODY: the desktop-metaphor map; the folder-tree diagram (with absolute + relative path witnesses); the format-family map; the text-vs-binary byte strip; the magic-number header witness; the lossy-vs-lossless compare; the 3-2-1 backup triangle; the storage ladder. SOLUTION: a path-resolution walk on the tree; a magic-number sniff exercise; a 3-2-1 audit diagram. All code-computed SVG in the site design system (AI images only if an SVG cannot express it — no text in rasters).
