# SPEC md401 — seat 4.1 'The Bolt as a Preloaded Spring' (machine-design ch.4, ENG RUN 57)

## Output contract
File: `docs/research/md-ch04-wip/part-md401.ts`. Shape: begins
`import type { Block, Lesson } from '../../../types'`, comment header (seat id,
register digest M17, born-ELI5 line, STUDY-NEVER-REPRODUCE line), YOUR OWN
helper family prefix `mdM` (palette `c772`, font `f772`; copy the helper PATTERN
from `docs/research/md-ch03-wip/part-md303.ts` lines 24-77 renamed mdM* — no
template literals, no `$` anywhere; the dot helper MUST use `cy=` for circle
centers), body figures F1..F6 as local functions,
then `export const lessonMd401: Lesson = { ... }` and
`export default lessonMd401`.
Lesson: `id: 'md-bolt-preloaded-spring'`, `number: '4.1'`,
`title: 'The Bolt as a Preloaded Spring'`,
`concepts: ['preload', 'joint diagram', 'bolt stiffness', 'member stiffness', 'load factor', 'clamp force', 'separation', 'gasket']`,
`prerequisites: ['md-miners-rule-cumulative']`,
`sources: ['eng-md-ch4-shigley-ch89', 'eng-md-ch4-boltjoint-web', 'gate-2026-me-syllabus']`.

## The pins (scripts/pin_check_md4.py 81/81 — write EXACTLY)
- Open INSIDE the child's world (a door held shut by a stretched rubber band:
  the band is already stretched before anyone pushes — the push must FIRST
  un-stretch it, and only the leftover pushes the door) BEFORE any formal term;
  home-first analogies throughout; name-and-gloss at every term's first use;
  the formal definition callout carries the 'In five-year-old words: ...'
  gloss inside it; warm coach voice.
- OUR bolt: d = 12 mm, tensile-stress area A_t = 84.3 mm squared (declared, OUR
  register); grade 8.8-style: S_p = 600 MPa proof, S_ut = 800 MPa, S_y =
  0.8*800 = 640 MPa EXACT. E = 200,000 N/mm squared; grip L_b = 40 mm.
- Bolt stiffness k_b = A_t*E/L_b = 421,500 N/mm EXACT. Member stiffness
  declared k_m = 4*k_b = 1,686,000 N/mm EXACT (steel against steel typically
  3-6 times stiffer than the bolt — OUR share picked at 4).
- THE LOAD FACTOR: C = k_b/(k_b + k_m) = 0.2 EXACT — the bolt's share of any
  external load; the members' share (1-C) = 0.8 EXACT. The whole point: a
  soft bolt in a stiff joint barely feels the load.
- Preload: F_i = 0.75*S_p*A_t = 37,935 N EXACT (the reusable-connection rule);
  sigma_i = 450 MPa EXACT. THE 0.2*S_p PRELOAD FLOOR (OUR shop's discipline):
  never ship a joint preloaded below 0.2*S_p*A_t = 10,116 N EXACT (sigma 120
  MPa) — below the floor the clamp rattles open under working loads.
- External load P = 16,000 N per bolt: bolt's share C*P = 3,200 N EXACT;
  members' share (1-C)*P = 12,800 N EXACT; F_b = F_i + C*P = 41,135 N EXACT;
  F_c = F_i - (1-C)*P = 25,135 N EXACT (the clamp survives).
- sigma_b = F_b/A_t = 487.959668 MPa; n_y = S_y/sigma_b = 1.311584.
- Separation: the clamp hits zero when C... P_sep = F_i/(1-C) = 47,418.75 N
  EXACT. The floor walk: the clamp touches OUR 0.2*S_p floor at
  P = (F_i - 10,116)/0.8 = 34,773.75 N EXACT — the discipline's arithmetic.
- THE AMPLITUDE LAW (the fatigue payoff, naming ch.3's lines): the preloaded
  bolt's stress cycles with amplitude sigma_a = C*P/A_t = 37.959668 MPa around
  the raised mean 487.959668; an UNpreloaded bolt swings 0 to P/A_t =
  189.798339 MPa. The ratio is EXACTLY C = 0.2: preload raises the mean and
  NEVER the amplitude — the bolt's fatigue life is bought with the wrench.
- The torque rule: T = K*F_i*d with the dry nut factor K = 0.2 ->
  T = 0.2*37,935*12 = 91,044 N.mm = 91.044 N.m EXACT.
- The honesty note: k_m from frustum cones is the real method (named, not
  reproduced); OUR declared 4x share is the honest teaching simplification;
  the gasket case: a soft gasket raises C toward 1 (the bolt feels almost
  everything) — that is why gasketed joints need careful preload discipline.
- Born ELI5 per the master plan; the Cengage staircase in every exercise.

## HARD LAWS
>= 6,000 counted words; exercises 3/3/3/3/2/1 (L1..L6) with Sol./Now,/So,/
Hence/∴ step-array solutions (no step numbers), >= 2 with worked solution
FIGURES (mdMS1, mdMS2); >= 6 body figures (mdMF1..mdMF6) in the c772 design
system — the JOINT DIAGRAM (the two spring lines sharing P), the bolt/member
stiffness bar walk, the F_b/F_c walk, the separation cliff, the amplitude
comparison, the torque wrench line; aria-label on every svg, fontSize >= 9.5,
in-viewBox, labels on plates or haloed never on strokes, NO `^` (unicode
superscripts only), no `$`, no LaTeX commands inside svg text; quiz 5
questions x 5 options with the seated key [0,3,3,2,1] (answers EXACTLY in
that order — option index, zero-based) and every explain >= 60 chars; prereq
chip md-miners-rule-cumulative; the chapter-open beats: ch.3 taught the bolt
itself to survive a spectrum; ch.4 teaches the JOINT — the bolt stretched
into a spring, the clamp it buys, the share arithmetic.
