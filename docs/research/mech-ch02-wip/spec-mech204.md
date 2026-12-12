# SEAT SPEC 2.4 — River-Boat and Rain-Man Registers (mech2D)

You write ONE file: `/home/z/my-project/lock-in/docs/research/mech-ch02-wip/part-mech204.ts`
exporting `lessonMech204: Lesson`. Read `SPEC_CORE.md` beside this brief FIRST — every law there
(file anatomy, helper family `mech2D`, word floor, dollar/caret/palette laws, quiz/exercise shapes)
binds you exactly as written. This brief adds only what is specific to YOUR lesson.

- `id`: `pmech-river-boat-rain-man` · `number`: `'2.4'` · `title`: `River-Boat and Rain-Man Registers`
- `prerequisites`: `['pmech-relative-velocity-craft']`
- `sources`: `['openstax-up1-relative-motion', 'ncert-class11-motion-in-a-plane', 'jeemain-2026-kinematics-unit', 'mechanics-ch01-calculus-spine']`

## Teaching arc (seat 2.3's law put to work — two classic registers, one craft)

1. Open from 2.3: the subtraction law is now a working tool; this lesson runs it on the two
   archetypes the competitive papers and university texts both reach for — crossing a river
   that carries you, and walking under rain that you cannot stop. Name the register pair.
2. **World R (the river)**: current 4 m/s east, boat 5 m/s in still water, width 60 m.
   Register one — SHORTEST TIME: aim straight across (the boat's still-water velocity all
   spent northward): T = 60/5 = 12 s; the current steals 4 m/s the whole time → drift
   48 m downstream; ground velocity √(5² + 4²) = √41 ≈ 6.40 m/s at 38.66° east of north.
   Register two — SHORTEST PATH (zero drift): aim upstream so the boat's east component
   cancels the current: sin α = 4/5 → α = 53.13° west of north; remaining northward component
   5 cos α = 3 m/s; T = 60/3 = 20 s. The trade named: 12 s with a 48 m walk-back versus
   20 s landing straight across — the optimisation the register exists to teach.
3. The general reading: to cancel a current the boat must point above the line sin α = c/b
   (possible only when b > c — the honest impossibility case named: boat 3 m/s in a 4 m/s
   current can never land straight across; shortest time still well-defined).
4. **World M (the rain)**: rain falls 10 m/s vertical, man walks 4 m/s east: the rain's
   velocity relative to the man = (−4, −10) — speed √116 ≈ 10.77 m/s coming from 21.80°
   ahead of vertical; the umbrella tilts 21.80° from vertical toward the walk direction.
   Derive tan θ = v_man/v_rain honestly.
5. The variant register: rain actually falling at 30° from vertical (velocity 5 east, 8.66
   down — driven by wind): the man who RUNS 5 m/s east sees it fall straight (apparent speed
   8.66 m/s vertical); the man at 3 m/s sees tilt 13.00°. The lesson's honest moral: your
   motion re-writes the sky's geometry.
6. The photograph beside a late section (the orchestrator splices it): a river-crossing
   scene as the real-world anchor — reference it in ONE sentence generically ("the photograph
   beside this paragraph shows the ferry angle the register computes") — no kind:'image'
   block from you.

## Figure plan (4 body figures, all code-computed SVG)

- Figure 1: World R register one — the river band drawn horizontal (banks top/bottom, 60 m
  dimensioned), boat arrow straight across (5 m/s), current arrow along the bank (4 m/s),
  ground velocity √41 at 38.66°, the landing point 48 m downstream marked on the far bank.
- Figure 2: World R register two — same river, boat aimed 53.13° upstream, the upstream
  component (4 m/s) cancelling the current arrow shown as the cancelled pair, the northward
  3 m/s crossing arrow, T = 20 s, straight-across landing marked; the two landing points of
  registers one and two ringed for contrast.
- Figure 3: World M — the man (stick figure or simple silhouette shape from palette shapes),
  rain streaks parallel at the TRUE vertical, and the relative streaks at 21.80° (dashed),
  the umbrella line tilted 21.80°, the velocity triangle (−4, −10) with √116 labelled.
- Figure 4: the variant sky — rain streaks at 30° from vertical (true), the three walkers'
  apparent rains as small panels: standing (streaks at 30°), walking 3 m/s (13.00°), running
  5 m/s (vertical) — honest angle labels, the tan-table beneath.

## Quiz (key [0,1,1,3,0])

Five questions ON the registers: (1) World R shortest-time drift (48 m); (2) the cancellation
condition (boat speed must exceed current speed); (3) World R shortest-path time (20 s);
(4) World M umbrella tilt (21.80°); (5) the run speed that verticalises the 30°-tilted rain
(5 m/s). Explains >= 60 chars, distractors honest (12 s vs 20 s; 38.66° vs 53.13°).

## Exercises (12 questions, L1..L6 × 2, all on pinned/derivable numbers; >= 2 carry solution figures)

- L1: World R register one re-computed for width 80 m (T = 16 s, drift 64 m).
- L2: World R register two components: aim angle when current 3 m/s, boat 5 m/s (sin α = 3/5,
  α = 36.87°; crossing speed 4 m/s; width 60 → T = 15 s).
- L3: the impossibility case: boat 3 m/s, current 4 m/s — show sin α = 4/3 > 1 has no solution;
  shortest time across 60 m still 20 s with drift 80 m.
- L4: World M generalisation: rain 12 m/s vertical, man 5 m/s — tilt atan(5/12) = 22.62°,
  apparent speed 13 m/s (the 5-12-13 triangle).
- L5: the 30°-variant with man at 2 m/s: apparent horizontal 3 m/s, vertical 8.66 → tilt
  atan(3/8.66) = 19.11°; apparent speed √(9 + 75) = √84 ≈ 9.17 m/s.
- L6: the combined register: World R register one PLUS rain: the boatman crossing at 12 s
  feels rain (10 m/s vertical) at what apparent angle if he drifts with the current? His
  ground velocity (4 east, 5 north) — relative rain = (−4, −5) − ... pin honestly:
  rain relative to boatman = (0,−10) − (4,5) = (−4,−15), speed √241 ≈ 15.52 m/s at
  atan(4/15) = 14.93° from vertical — compute carefully.
- Solution figures: (a) the L2 aim-angle triangle with the 3-4-5 cancellation drawn;
  (b) the L4 5-12-13 rain triangle with the umbrella line honest.

## Voice

Rich narrative prose, every section >= 150 words, headings carry the arc: two archetypes /
the river's two questions / shortest time read honestly / shortest path and the cancellation
craft / when the crossing is impossible / the rain-man's tilted sky / the variant sky / the
photograph's ferry. Word floor 6,000. Define drift, upstream component, apparent velocity
on first use. Every number from the pin register.
