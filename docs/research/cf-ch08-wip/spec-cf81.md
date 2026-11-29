# SEAT cf81 — CS RUN 15 swarm, chapter 8 'The Synthesis and the Doorstep'
## Lesson 8.1 'Security Basics for Every User'

Read `docs/research/cf-ch08-wip/SPEC_CORE.md` FULLY first — it is the shared
contract (engine-first discipline, part-file shape, block vocabulary, SVG
rules, raw-TeX law, voice). THIS file pins your unique content. You touch
ONLY your two files:
- engine: `docs/research/cf-ch08-wip/v-cf81.ts` (>= 45 checks, ALL GREEN
  before prose; final >= 5 re-read checks import your part)
- part:   `docs/research/cf-ch08-wip/part-cf81.ts`
Unique prefix for EVERY helper/palette/const: `cf81` / `c81` / `f81` (the
assembler concatenates four seats verbatim — collisions are fatal).

## Identity (pinned, stable forever)
- `id: 'cf-security-basics-for-every-user'`,
  `number: '8.1'`,
  `title: 'Security Basics for Every User'` (VERBATIM — never reword)
- `prerequisites: ['cf-unit-7-completion-review']`
- `sources: ['cs-cf-web-ground-ch08']`
- `quiz` key (5 items): `[3, 2, 0, 1, 4]` — the engine pins it and the
  explain lines say why EACH wrong option fails.

## The lesson you are writing (verified fact bank — carry EXACTLY)

1. **Opening frame**: 7.3 gave you the arithmetic of protection (entropy,
   3-2-1, the malware census of six). This lesson is the USER'S side of the
   war: how attacks actually arrive, and the four habits that blunt almost
   all of them. The full threat theory belongs to 'Cybersecurity' on this
   shelf — name the doorstep, never re-teach.
2. **Phishing and social engineering** (the arrival vector): APWG observed
   **963,994 / 877,536 / 932,923 / 989,123** phishing attacks in Q1-Q4 2024
   (sum **3,763,576** for the year) and **1,130,393 in Q2 2025**, up
   **13%** from 1,003,924 in Q1 2025 — every 2024 quarter below one
   million, Q2 2025 crossing it. Social engineering = hacking the HUMAN,
   not the machine. THE RED-FLAG CENSUS (OUR OWN five, teach each):
   sender mismatch, urgency pressure, generic greeting, unexpected
   link/attachment, lookalike domain. Homoglyph witness:
   swapping `rn` for `m` turns **modern** into **modem** — near-identical
   glyphs in sans-serif. Tie back to 7.2's hidden-extension trojan
   (`invoice.pdf.exe` displays as `invoice.pdf` — MITRE T1036.007 ground).
3. **Passwords, carried forward and EXTENDED**: restate 7.3's entropy law
   $E = L \times \log_2 N$ and the verdict LENGTH BEATS COMPLEXITY
   (16 lowercase 75.21 bits > 8 full-mix 47.63 bits; rows 71.45 / 75.21 /
   94.01 / 95.27 bits at (12,62) / (16,26) / (20,26) / (16,62)). NEW: THE
   ATTACK-TIME LADDER (OUR OWN illustrative rates, HONESTLY LABELLED as
   such — 'expected' = half the search space):
   - 4-digit PIN (space 10,000) at 10 guesses/s: **500 s = 8.3 minutes**.
   - 8-char full-mix ($62^8 = 218{,}340{,}105{,}584{,}896$) at
     $10^9$/s: **109,170 s = 30.3 hours**; at $10^{12}$/s: **109 s**.
   - 16 lowercase ($26^{16} \approx 4.36 \times 10^{22}$) at
     $10^{12}$/s: **691 years** (365.25-day years).
   - 16 full-mix ($62^{16} \approx 4.77 \times 10^{28}$) at
     $10^{12}$/s: **755 million years**.
   - The bar: **~66 bits** defeats an attacker at $10^{12}$/s running a
     full year (space $2 \times 10^{12} \times 31{,}557{,}600$).
   - Honesty notes: ONLINE attacks are rate-limited by the server
     (throttling); OFFLINE runs at hardware speed (a stolen hash file) —
     the ladder shows both rates. NIST SP 800-63B (banked ch.7 ground):
     minimum 8 characters, allow up to at least 64 (passphrases), drop
     forced composition rules and rotation without reason. Password
     manager: one strong master + unique per site — the reuse domino.
4. **Two-factor authentication**: THE FACTOR CENSUS = 3 kinds —
   **knowledge** (something you know), **possession** (something you
   have), **inherence** (something you are). Why it works: a stolen
   password fails when the second factor is absent — the phishing
   economics break. SMS codes are possession-factor but the weakest
   common channel (SIM-swap risk — say so honestly); app-based codes and
   hardware keys are stronger.
5. **Updates and patching**: patches close KNOWN holes; the window between
   disclosure and your update is the exposure. Unpatched = a door with a
   known key circulating.
6. **Backup as the ransomware answer** (recap from 7.3): 3-2-1 — 3 copies,
   2 media, 1 offsite; the offline copy is the one the malware cannot
   reach. This is resilience, not prevention — say the difference.
7. **The safe-habits census** (OUR OWN closing set): lock your screen,
   think before you click, treat public Wi-Fi as shared paper (avoid
   sensitive logins or use the site's encrypted transport), log out when
   done, verify the sender out-of-band before acting.
8. **The doorsteps**: 'Cybersecurity' owns the full threat theory and
   defence economics; 'Cryptography' owns how plaintext becomes
   ciphertext properly. This lesson is the every-user meeting.

## Figure plan (body >= 3, computed SVG, SPEC_CORE rules)
- FIG A (body) 'THE ATTACK-TIME LADDER': a horizontal strip of the five
  rungs (8.3 min -> 30.3 h -> 109 s note the rate change -> 691 years ->
  755 million years), each labelled with space and rate; use a computed
  log-scale mapping (compute $\log_{10}$ of each seconds value in the
  engine; never eyeball bar lengths).
- FIG B (body) 'THE PHISHING ANATOMY BOARD': a mock message panel with the
  five red flags annotated by callout arrows at pinned coordinates
  (OUR OWN drawing, no real brand names).
- FIG C (body) 'THE THREE FACTORS': a triangle of knowledge / possession /
  inherence with everyday examples at each vertex.
- FIG D (body, optional) 'DEFENCE IN DEPTH': concentric rings — password,
  2FA, patches, backup — each ring labelled with what it stops.
- SOLUTION figures (>= 4): a homoglyph compare board (modern/modem +
  your own second pair); an entropy-vs-time grid (recompute two cells);
  a phishing triage flow (the 5 flags as decision gates); a 3-2-1 audit
  diagram for a named household scenario.

## Exercises
15 questions across graded sets (L1..L3+, honest 'exam-style' labels):
identify red flags in a described message, compute entropy rows and
attack-time cells with given rates, classify factors, order the defence
rings, repair weak password practices, a phishing-triage judgement call,
the homoglyph spot-the-fake, 3-2-1 audits. Include a `terms` bank
(phishing, social engineering, two-factor authentication, factor kinds,
patch, exposure window, ransomware, password manager, homoglyph) and an
`exam` callout (banking/SSC computer awareness 'cyber security basics,
phishing, one-time passwords' + CBSE IX-X 'safe browsing, cyber safety'
+ NCERT Societal Impacts register, honestly labelled).
