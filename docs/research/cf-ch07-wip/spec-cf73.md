# SEAT cf73 — CS RUN 14 swarm, chapter 7 'Files and Your Digital Space'
## Lesson 7.3 'Managing and Protecting Your Digital Space'

Read `docs/research/cf-ch07-wip/SPEC_CORE.md` FULLY first — it is the shared
contract (engine-first discipline, part-file shape, block vocabulary, SVG
rules, raw-TeX law, voice). THIS file pins your unique content. You touch
ONLY your two files:
- engine: `docs/research/cf-ch07-wip/v-cf73.ts` (>= 45 checks, ALL GREEN
  before prose; final >= 5 re-read checks import your part)
- part:   `docs/research/cf-ch07-wip/part-cf73.ts`
Unique prefix for EVERY helper/palette/const: `cf73` / `c73` / `f73` (the
assembler concatenates four seats verbatim — collisions are fatal).

## Identity (pinned, stable forever)
- `id: 'cf-managing-and-protecting-your-digital-space'`, `number: '7.3'`,
  `title: 'Managing and Protecting Your Digital Space'` (VERBATIM — never
  reword)
- `prerequisites: ['cf-file-management-files-folders-and-the-desktop-metaphor',
  'cf-file-formats-the-extension-contracts']`
- `sources: ['cs-cf-web-ground-ch07']`
- `quiz` key (5 items): `[2, 3, 0, 4, 1]` — the engine pins it and the
  explain lines say why EACH wrong option fails.

## The lesson you are writing (verified fact bank — carry EXACTLY)

1. **The workspace craft** (opens the lesson; ties 7.1+7.2 into practice):
   a folder architecture you can navigate months later (projects by
   subject, then by date), consistent naming (lowercase, hyphens,
   zero-padded versions v01..v10, ISO dates 2026-11-29 that sort
   chronologically as strings), versioning instincts (keep v-final
   honest: 'report-final-FINAL-v2' is the anti-pattern). ONE example
   tree for a school year, OUR OWN.
2. **THE STORAGE-UNIT LADDER** (definition + table + figure; the honest
   1000-vs-1024 story):
   - Binary (what software reports): 1 KiB = 1024 B = $2^{10}$;
     1 MiB = 1,048,576 B; 1 GiB = 1,073,741,824 B; 1 TiB =
     1,099,511,627,776 B. Each rung x 1024. 1 GB = 1,048,576 KB.
   - Decimal (what drive makers print, SI kilo = 1000): kB = $10^3$,
     MB = $10^6$, GB = $10^9$, TB = $10^{12}$.
   - THE IEC 1998 RESOLUTION: binary prefixes kibibyte KiB, mebibyte
     MiB, gibibyte GiB, tebibyte TiB were introduced (IEC) to name the
     1024 family; the kB family is 1000. Older books (and exams) write
     KB for both — read the context.
   - THE MARKETING WITNESS (a `derivation`): a drive sold as '1 TB'
     holds $10^{12}$ bytes = $10^{12}/2^{30} = 931.32$ GiB — the gap is
     1024 - 931.32 = 92.68 GiB. A '500 GB' drive shows 465.66 GiB. The
     gap ladder grows with the rung: **2.34% (kB), 4.63% (MB), 6.87%
     (GB), 9.05% (TB)**. Nobody stole anything — two number systems.
   - Exam favourite: 1 GB = $2^{30}$ bytes = 1,073,741,824 bytes;
     1 TB = 1024 GB; petabyte PB = 1024 TB ($2^{50}$).
3. **BACKUP — the 3-2-1 rule** (definition callout + figure): at least
   **3** copies of important data (1 original + 2 backups) on **2**
   different kinds of media with **1** copy offsite. Media census (6
   kinds): internal SSD/HDD, external HDD, USB flash, optical, NAS,
   cloud. Optical ladder: **CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB**
   (single layer). A worked 3-2-1 audit (laptop SSD original + external
   HDD + cloud = 3 copies, >= 2 media kinds, 1 offsite). Ransomware-era
   refinements exist — 3-2-1-1-0 (one immutable copy, zero restore
   errors) and 4-3-2 — mention honestly as extensions, keep 3-2-1 as
   the baseline (CISA/US-CERT and NIST endorse the family). WHY
   offsite: ransomware and fire reach every drive in the room.
4. **PASSWORDS + hygiene** (the entropy ladder, engine-pinned):
   - The law: $E = L \times \log_2 N$ bits for $L$ characters over an
     alphabet of $N$ symbols.
   - THE PINNED ROWS (2 dp): 8 lowercase = 37.60; 8 full-mix (62:
     a-z A-Z 0-9) = 47.63; 12 lowercase = 56.41; 16 lowercase = 75.21;
     12 full-mix = 71.45; 16 full-mix = 95.27; 20 lowercase = 94.01.
   - THE HEADLINE: LENGTH BEATS COMPLEXITY — 16 lowercase (75.21
     bits) beats 8 full-mix (47.63); 20 lowercase (94.01) nearly
     matches 16 full-mix (95.27). A 4-digit PIN has a space of only
     $10^4 = 10{,}000$; $62^8 \approx 2.18 \times 10^{14}$;
     $26^{16} \approx 4.36 \times 10^{22}$; $62^{16} \approx 4.77
     \times 10^{28}$.
   - NIST SP 800-63B guidance (say the standard honestly): minimum 8
     characters for user-chosen passwords, allow at least 64 (so
     passphrases work), drop forced composition rules and rotation
     without a breach; the reuse domino (one leak opens every site
     sharing the password); password managers; 2FA/MFA as the second
     factor.
5. **Encryption and decryption tools** (CBSE CA-165 ground): encryption
   turns readable **plaintext** into scrambled **ciphertext** using a
   **key**; decryption reverses it with the key. The padlock picture.
   The HTTPS padlock in the browser = encrypted transport. Full-disk
   encryption on phones. The deep theory rides 'Cryptography' /
   'Cybersecurity' books — name the doorstep.
6. **Viruses and scanners** (CBSE CA-165 ground): the malware umbrella
   census (6 members): **virus** (attaches to files, replicates when
   run), **worm** (self-spreads over networks), **trojan** (masquerades
   as something useful — the 7.2 double-extension tie-in), **ransomware**
   (encrypts your files, demands payment — the 3-2-1 answer), **spyware**
   (watches), **adware** (pushes ads). Antivirus = signature scanning +
   behaviour watching; keep definitions updated.
7. **The digital footprint** (closes the lesson): **active** footprint =
   what you deliberately post; **passive** = data collected about you
   (browsing logs, cookies). Privacy hygiene census (4): strong unique
   passwords, think before posting, review privacy settings, log out of
   shared machines. Cloud storage note: convenience + the offsite backup
   role, but your files live on someone else's machines.

## Figure plan (body >= 3, computed SVG, SPEC_CORE rules)
- FIG A (body) 'THE STORAGE LADDER, TWICE': two ladders side by side —
  binary KiB/MiB/GiB/TiB (x 1024 rungs) vs decimal kB/MB/GB/TB (x 1000
  rungs), the 1 TB = 931.32 GiB witness joining them.
- FIG B (body) 'THE 3-2-1 TRIANGLE': original + backup 1 + backup 2 as
  three nodes; 2 media kinds colour-coded; the offsite node drawn
  outside the house outline; ransomware/fire reaching only the in-room
  drives.
- FIG C (body) 'LENGTH BEATS COMPLEXITY': a bar chart of the entropy
  rows (37.60 / 47.63 / 56.41 / 75.21 / 95.27 / 94.01), the 16-lowercase
  bar towering over 8-full-mix.
- FIG D (body) 'THE MALWARE CENSUS': six panels (virus/worm/trojan/
  ransomware/spyware/adware), one line each, the trojan panel carrying
  the invoice.pdf.exe strip from 7.2.
- SOLUTION figures (>= 4 across exercises): a 3-2-1 audit diagram for a
  fresh scenario; a GiB-vs-GB marketing audit board (500 GB -> 465.66);
  an entropy computation board ($L \times \log_2 N$ worked); a
  storage-conversion ladder (KB -> MB -> GB steps, both systems).

## Exercises
15 questions across graded sets (L1..L3+, honest 'exam-style' labels):
unit conversions both systems, the marketing-gap computation, 3-2-1
audits (spot the violated number), entropy rows computed, password
choice judgement, malware classification, encryption terminology
(plaintext/ciphertext/key), digital-footprint reflection asks.
Include a `terms` bank (backup, 3-2-1 rule, offsite, storage unit,
kibibyte, gigabyte, entropy, passphrase, two-factor authentication,
encryption, ciphertext, malware, ransomware, digital footprint) and an
`exam` callout (SSC/banking 'memory units, computer security' + CBSE
IX-X CA-165 'basics of IT: virus scanner, encryption tools' asks).
