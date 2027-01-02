# SPEC md603 — seat 6.3 'Selection, Mounting, Preload' (machine-design ch.6, ENG RUN 60)

## Output contract
File: `docs/research/md-ch06-wip/part-md603.ts`. Shape: begins
`import type { Block, Lesson } from '../../../types'`, comment header (seat id,
register digest M26, born-ELI5 line, STUDY-NEVER-REPRODUCE line), YOUR OWN
helper family prefix `mdV` (palette `c862`, font `f862`; copy the helper PATTERN
from `docs/research/md-ch05-wip/part-md501.ts` — the mdQ family lines ~35-66 —
renamed mdV*: the Svg/Txt/Halo/Line/Circ/Dot/Arrow/Poly/Rect/Pill helpers with
`c862 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#92400e', rust: '#9a3412', red: '#b91c1c', green: '#15803d', panel: '#e8ece7', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }`,
`f862 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`;
no template literals, no `$` anywhere; the dot helper uses `cy=` for centers),
body figures F1..F6 as local functions (mdVF1..mdVF6), then
`export const lessonMd603: Lesson = { ... }` and
`export default lessonMd603`.
Lesson: `id: 'md-selection-mounting-preload'`, `number: '6.3'`,
`title: 'Selection, Mounting, Preload'`,
`concepts: ['bearing selection', 'required dynamic capacity', 'mounting practice', 'fixed-floating pair', 'fits and shoulders', 'duplex preload', 'lift-off boundary', 'lubrication and speed bands']`,
`prerequisites: ['md-rolling-l10-arithmetic']`,
`sources: ['eng-md-ch6-shigley-bearings', 'eng-md-ch6-khurmi-bearings', 'eng-md-ch6-mrcet-bearings', 'eng-md-ch6-gate-lines']`.

## The pins (scripts/pin_check_md6.py 77/77 — write EXACTLY)
- Open INSIDE the child's world (choosing shoes for a hike: you know the
  trail (the duty), you know the shoe shelf (the catalog), and the arithmetic
  picks the pair — then the LACES (mounting) and the arch support (preload)
  decide whether the shoes actually last) BEFORE any formal term; home-first
  analogies; name-and-gloss; formal definition callouts carry 'In
  five-year-old words: ...'; warm coach voice.
- Chapter-arc beats: 6.1 priced the sliding film, 6.2 the L10 arithmetic;
  6.3 turns the arithmetic into DECISIONS — what you buy, how you hold it,
  and how you pre-tighten it.
- THE SELECTION WALK on the 6.2 combined duty: P_eq = 8680 N at n = 720
  rpm, demanded L_h = 16,000 h (the 2-shift duty declared): **L = 16,000·60·720
  = 691.2 EXACT million rev; C_req = P·L^(1/3) = 8680·8.841676 =
  76,745.744180 N**. THE SHELF VERDICT: vs OUR biggest deep-groove 6211
  (C 43,000) the ratio is **76,745.744180/43,000 = 1.784785 — THE SHELF IS
  OVERRUN**; the honest routes: (a) the roller exponent a = 10/3 buys C back:
  **C_req_roller = 8680·691.2^0.3 = 61,716.436787 N** — still beyond the
  deep-groove shelf, the cylindrical-roller class territory (the 10/3 walk
  inverted: L^(3/10)); (b) the duty redesign (split the load between two
  bearings, lower the surge) — named honestly.
- THE 96 PERCENT PREMIUM: demanded reliability 96 percent rides a1 = 0.53:
  **C_req = 8680·(691.2/0.53)^(1/3) = 94,833.623563 N** — the growth factor
  **(1/0.53)^(1/3) = 1.235686**: +23.6 percent of C for +6 points of
  reliability (reliability is bought with capacity, not luck).
- THE MOUNTING CANON: the FIXED-FLOATING pair — one bearing LOCATES the
  shaft (takes thrust both ways: shoulders both sides), the other FLOATS
  (its outer ring slides in the housing to forgive thermal growth; name the
  crisis it prevents: two fixed bearings fight over a warm shaft). The
  parts: shoulder ring faces, the locknut + tab washer, the crush plate;
  thermal growth named with the arithmetic shape delta-L = alpha·L·delta-T
  (DECLARED walk: steel alpha 12e-6, a 600 mm span at 40 degrees C growth =
  0.288 mm — the float clearance must swallow it).
- THE FITS: k6 on the shaft seat (+0.002/+0.018 mm band declared — a hair
  of interference: the inner ring creeps-locks under rotation), H7 in the
  housing (0/+0.035 mm declared — clearance-lite: the floating ring may
  slide); the shoulder heights named (touch the ring faces, not the cage);
  the mounting checks (warm the inner ring, never hammer the races).
- THE DUPLEX PRELOAD REGISTER: two deep-groove bearings ground so that
  clamping face-to-face (DB/back-to-back declared) removes their play — the
  pair starts PUSHING on each other with **F_p = 400 N declared**. The
  linearized sharing law: an external thrust F_a shifts the pair:
  **F_loaded = F_p + F_a/2, F_unloaded = F_p − F_a/2**. OUR working thrust
  F_a = 500 N: **F_loaded = 650 EXACT, F_unloaded = 150 EXACT > 0 — both
  rings engaged, preload held**. **THE LIFT-OFF BOUNDARY F_a_max = 2·F_p =
  800 EXACT**: past it the unloaded side lifts (at F_a = 900:
  F_unloaded = 400 − 450 = **−50 < 0** — the pair collapses to ONE bearing
  carrying everything; preload sized so 2·F_p > peak thrust). The rule
  stated once and priced: preload buys stiffness and kills play, and its
  budget is the lift-off line.
- THE HERTZ BEAT (declared, simplified honestly): ball deflection delta
  grows as F^(2/3), so stiffness k = dF/d(delta) grows as F^(1/3);
  **k ratio (650/400)^(1/3) = 1.175667** — the preloaded side is stiffer
  precisely BECAUSE it carries more; the pair doubling the spring count is
  named (two contacts share every displacement).
- LUBRICATION AND SPEED BANDS: grease (slow/moderate, sealed, low upkeep)
  vs oil (fast/hot, circulated — the 6.1 heat walk is why); the DN glance:
  **DN = 50·720 = 36,000 EXACT mm·rpm** — deep in grease territory for OUR
  duty; sealing vocabulary (contact lip vs non-contact labyrinth) named.
- THE CLOSE: selection -> mounting -> preload as ONE discipline: the
  arithmetic buys the part, the fits and shoulders make it hold, the
  preload makes it stiff; cross-reference the 6.1 film (the floating side's
  slip is what the journal rides on) and the shaft-line stiffness of
  `tom-critical-speed-whirling`.

## Figure plan (body F1..F6, all mdV*, all aria-label, fontSize >= 9.5, in-viewBox)
- F1 the selection map: the duty box (8680 N, 720 rpm, 16,000 h) -> L = 691.2
  million -> C_req 76,745.744180 vs the shelf ladder (6208/6209/6210/6211
  bars 29,100/31,900/35,100/43,000) with the C_req line CLEARLY above the
  tallest bar (1.784785x) and the two honest routes drawn out.
- F2 the fixed-floating pair: a two-bearing shaft line — the left bearing
  shouldered both sides (FIXED, thrust arrows both ways), the right one
  with a clearance ring in the housing (FLOATING) + the thermal growth
  arrow labeled 0.288 mm declared walk.
- F3 the fits anatomy: the shaft seat with the k6 band (+0.002/+0.018),
  the housing bore with the H7 band (0/+0.035), the shoulder, the locknut
  + tab washer; labels plate-backed, tiny but >= 9.5.
- F4 the duplex pair: two bearings face-to-face/back-to-back with the
  grinding offset shown, F_p arrows pushing outward at assembly, the
  working thrust F_a arriving.
- F5 the preload sharing map: F_a on the x-axis, the two lines F_loaded =
  F_p + F_a/2 and F_unloaded = F_p − F_a/2 crossing zero at **F_a_max = 800
  EXACT** (the lift-off line drawn, the collapse region shaded), OUR point
  at 500 pinned (650/150).
- F6 the lubrication bands: DN on the x-axis with the grease/oil zones
  named (schematic, declared), OUR DN = 36,000 pinned deep in grease
  territory; the 6.1 heat-walk callback line.

## Exercises (15, census 3/3/3/3/2/1 on L1..L6, Sol./Now,/So,/Hence/∴ staircase)
- L1 x3: definition-flavored (why one bearing floats; what the 10/3
  inversion L^(3/10) is for; why preload sized by 2·F_p).
- L2 x3: arithmetic (L = 691.2 EXACT million; the C_req inversion shape
  from a demanded life; the thermal growth 0.288 mm declared walk).
- L3 x3: the selection walk (C_req ball = 76,745.744180; the shelf ratio
  1.784785; C_req roller = 61,716.436787 and why it is still beyond) — ONE
  carries solution figure mdVS1 (the shelf ladder + the C_req line).
- L4 x3: the reliability premium ((1/0.53)^(1/3) = 1.235686; C_req 96 =
  94,833.623563; the trade priced in percent) — ONE carries solution figure
  mdVS2 (the lift-off map with OUR point and the 800 boundary).
- L5 x2: the preload walk (F_loaded 650 / F_unloaded 150 EXACT; the 900
  collapse −50 reasoned).
- L6 x1: the synthesis (the whole discipline: C_req vs shelf verdict, the
  fit bands, the fixed-floating choice, the preload budget vs the 500 N
  thrust, DN 36,000 grease verdict).

## HARD LAWS
>= 6,000 counted words; exercises 3/3/3/3/2/1 (L1..L6) with Sol./Now,/So,/
Hence/∴ step-array solutions (no step numbers), >= 2 with worked solution
FIGURES (mdVS1, mdVS2); >= 6 body figures (mdVF1..mdVF6) in the c862 design
system; aria-label on every svg, fontSize >= 9.5, in-viewBox, labels on
plates or haloed never on strokes, NO `^` (unicode superscripts only), no
`$`, no LaTeX commands inside svg text; quiz 5 questions x 5 options with
the seated key [3,2,0,2,4] (answers EXACTLY in that order — option index,
zero-based) and every explain >= 60 chars; prereq chip
md-rolling-l10-arithmetic.
