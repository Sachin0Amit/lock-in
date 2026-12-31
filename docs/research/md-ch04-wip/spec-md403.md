# SPEC md403 — seat 4.3 'Fillet and Butt Welds Priced' (machine-design ch.4, ENG RUN 57)

## Output contract
File: `docs/research/md-ch04-wip/part-md403.ts`. Shape: begins
`import type { Block, Lesson } from '../../../types'`, comment header (seat id,
register digest M19, born-ELI5 line, STUDY-NEVER-REPRODUCE line), YOUR OWN
helper family prefix `mdO` (palette `c792`, font `f792`; copy the helper PATTERN
from `docs/research/md-ch03-wip/part-md303.ts` lines 24-77 renamed mdO* — no
template literals, no `$` anywhere; the dot helper MUST use `cy=` for circle
centers), body figures F1..F6 as local functions,
then `export const lessonMd403: Lesson = { ... }` and
`export default lessonMd403`.
Lesson: `id: 'md-fillet-butt-welds'`, `number: '4.3'`,
`title: 'Fillet and Butt Welds Priced'`,
`concepts: ['fillet weld', 'butt weld', 'leg size', 'throat', 'weld length', 'parallel weld', 'transverse weld', 'weld allowable']`,
`prerequisites: ['md-bolt-preloaded-spring']`,
`sources: ['eng-md-ch4-shigley-ch89', 'eng-md-ch4-weld-web', 'gate-2026-me-syllabus']`.

## The pins (scripts/pin_check_md4.py 81/81 — write EXACTLY)
- Open INSIDE the child's world (gluing two popsicle sticks: a bead along the
  seam — the bead's SKINNY waist decides, not its fat legs) BEFORE any formal
  term; name-and-gloss at first use; the formal definition callout carries the
  'In five-year-old words: ...' gloss; warm coach voice.
- Welding as the PERMANENT joint (the ch.4 family: bolt removable, rivet
  drilled out, weld cut); the two forms named with OUR figures: the FILLET
  (the corner bead, leg size h, the 45-degree throat) and the BUTT (the seam
  full-thickness match).
- THE THROAT LAW: the fillet's strength lives on its shortest section —
  throat = 0.707*h. OUR weld: h = 8 mm -> throat t = 0.707*8 = 5.656 mm
  EXACT (the shop's pricing line); the TRUE throat h/sqrt(2) = 5.656854 mm
  named honestly — 0.707 rounds DOWN, the code's margin keeps the difference.
- OUR allowables declared: weld shear tau_w = 96 MPa, weld tension
  sigma_w = 120 MPa. OUR lap joint: two parallel fillets, L = 100 mm each.
- Single fillet: t*L*tau = 5.656*100*96 = 54,297.6 N EXACT; the PAIR:
  2*t*L*tau = 108,595.2 N EXACT. The true-throat pair = 108,611.601590 N —
  the pricing gap under 0.02 percent (the honesty line priced).
- Transverse (corner) welds carry the TENSION allowable: the pair
  2*t*L*sigma_w = 2*5.656*100*120 = 135,744 N EXACT — and the honest note:
  older texts credit transverse fillets extra credit for the 45-degree
  geometry; the modern code prices ALL fillets by throat shear (named, not
  reproduced) — OUR register prices the conservative way.
- THE BUTT WELD: plate t = 12 mm, L = 100, sigma_w = 120: P = t*L*sigma_w =
  12*100*120 = 144,000 N EXACT — the seam that carries the plate's OWN
  strength (the solid-plate line 12*100*120 is the same 144,000: a full-
  penetration butt weld priced equal to the parent metal under OUR allowables).
- THE LENGTH WALK (design in reverse): a bracket must carry P = 96,000 N on
  OUR h-8 pair -> required total length = 96,000/(5.656*96) = 176.803395 mm,
  88.401697 mm per side — the shop rounds UP and the layout sketch pays.
- Size discipline named: h >= 3 mm floor, h <= the thinner plate (the plate
  burns, the bead does not strengthen it); end-return practice named.
- Born ELI5 per the master plan; the Cengage staircase in every exercise.

## HARD LAWS
>= 6,000 counted words; exercises 3/3/3/3/2/1 (L1..L6) with Sol./Now,/So,/
Hence/∴ step-array solutions (no step numbers), >= 2 with worked solution
FIGURES (mdOS1, mdOS2); >= 6 body figures (mdOF1..mdOF6) in the c792 design
system — the fillet cross-section with the throat line, the butt seam, the
lap pair plan view, the strength census bar walk, the length-walk layout, the
size rules band; aria-label on every svg, fontSize >= 9.5, in-viewBox, labels
on plates or haloed never on strokes, NO `^` (unicode superscripts only), no
`$`, no LaTeX commands inside svg text; quiz 5 questions x 5 options with the
seated key [1,0,3,0,2] (answers EXACTLY in that order — option index,
zero-based) and every explain >= 60 chars; prereq chip
md-bolt-preloaded-spring; the chapter beats: 4.2's census replaced the spring;
4.3 replaces the fastener entirely — the weld is the joint and the throat is
its only passport.
