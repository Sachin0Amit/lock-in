# SPEC tom101 — 1.1 "Kinematic Pairs and Chains"
ENG RUN 36, theory-of-machines ch.1 'Mechanisms and Inversion' (the FIRST
chapter of the book). You are ONE seat of a four-seat swarm; write ONE file:
`/home/z/my-project/lock-in/docs/research/tm-ch01-wip/part-tom101.ts`
(TypeScript, compile-clean against `src/data/library/types.ts`), then report
the file path + a content summary. Hard window: write the file EARLY — stage
the helpers + figures first, then the prose blocks, then example/exercises/
quiz; never hold everything in memory (the STAGED SEATS law: write-early-
often; if you cannot finish, ship what is complete — the file must ALWAYS
parse).

## THE MODULE CONTRACT (verbatim pattern from the banked som ch.9 seats)
```ts
import type { Block, Lesson } from '../../../src/data/library/types'
```
Then a helper FAMILY (seat-only names, family tomA): palette const
`c101 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }`, font `f101 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`, and seat-prefixed helpers `tomASvg/tomATxt/tomALine/tomARect/tomACirc/tomADot/tomAPoly/tomAArrow/tomABadge/tomAPill/tomAHalo` — copy the EXACT helper bodies from the banked pattern below (Svg wraps viewBox + role/aria; Txt text-anchor middle, weight 600 default; Arrow with the polygon head; Badge = circle r 11 panel fill + 10.5 dark digit (amendment-16: badge digits >= 10.5 dark-on-light, the ring carries the color); Pill width COMPUTED `Math.ceil(s.length*size*0.62+24)`; Halo = paint-order stroke white plate behind dark ink):
```ts
const c101 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f101 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomATxt = (x: number, y: number, s: string, size = 13, color = c101.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f101}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomALine = (x1: number, y1: number, x2: number, y2: number, color = c101.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomARect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const tomACirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomADot = (x: number, y: number, color = c101.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomAPoly = (pts: [number, number][], color = c101.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomAArrow = (x1: number, y1: number, x2: number, y2: number, color = c101.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomALine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomABadge = (cx: number, cy: number, label: string): string =>
  tomACirc(cx, cy, 11, c101.panel, c101.ink, 1.5) + tomATxt(cx, cy + 3.5, label, 10.5, c101.ink, 'middle', '700')
const tomAPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c101.panel}" stroke="${c101.ink}" stroke-width="1.5"/>` + tomATxt(cx, y + size + 4, s, size, c101.ink, 'middle', '700')
}
const tomAHalo = (x: number, y: number, s: string, size = 13, color = c101.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f101}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
```
Then SIX body-figure builders `tomAF1()..tomAF6()` (each returns an SVG
string, viewBox ~700x330-420), then the example/exercises/quiz, then:
```ts
export const lessonTom101: Lesson = { id: 'tom-kinematic-pairs-and-chains', number: '1.1', title: 'Kinematic Pairs and Chains', concepts: [7-9 chips], objectives: [4 strings], prerequisites: [], sources: ['khurmi-gupta-theory-of-machines', 'rattan-theory-of-machines', 'nptel-iitkgp-kom', 'gate-2026-me-syllabus'], blocks: [ ... ] }
```
BLOCK BUDGET: >= 4 `heading`, >= 19 `para`, 6 `figure`, 1 `example` (steps
array 8 steps + answer), 1 `exercises` (12 exercises, levels L1-L6 spread
3/3/2/2/1/1, each with worked `solution` as a steps array + `answer`, >= 2
questions carrying `figures` solution SVGs via the seat helpers
{ caption, svg }), 1 `quiz` (5 items, seated key). countLessonWords floor
6,000. Escape `<` as `&lt;` inside SVG text strings.

## THE LESSON'S TEACHING ARC (against the reference ground)
The machine vocabulary from zero: link (kinematic element) and the
resistant-body idea; rigid/flexible/fluid link types; the kinematic pair
and the THREE constrained motions (completely / incompletely / successfully
constrained — the square-bar-in-square-hole, shaft-in-circular-hole,
footstep-bearing teaching pictures are COMMON PROPERTY mechanical examples,
write OUR own words); the pair families by motion (sliding, turning,
rolling, screw, spherical), by contact (LOWER surface-contact vs HIGHER
point/line-contact — cam-follower, toothed gearing, belt), by closure
(self-closed vs force-closed); the kinematic chain (pairs coupled so the
last link joins the first with constrained motion; each link part of two
pairs); the counting relations l = 2p − 4 and j = (3l−4)/2 read on the
binary four-loop (holds) and the five-loop (fails — unconstrained); the
mobility engine: Kutzbach n = 3(l−1) − 2j − h (each free link 3 dof in the
plane; each lower pair destroys 2), Grubler's 3l − 2j − 4 = 0 as the n = 1
special case; the census: n = 0 structure, n = 1 single-input mechanism,
n = 2 two-input mechanism, n < 0 redundant constraints (statically
indeterminate); the chain → mechanism (one link fixed) → machine
(mechanism + forces/energy) ladder. End on why GATE 2026 ME Section 2
opens here (the vocabulary every later analysis speaks).
NO reproduction from Khurmi & Gupta or any source — the exposition is OURS.

## THE PINNED NUMBERS (engine scripts/pin_check_tm1.py 72/72 ALL GREEN —
quote EXACTLY these, never re-derive by hand)
- Chain relations: four-loop l 4, p 4, j 4 — l = 2p−4 holds, j = (3l−4)/2
  = 4 holds; five-loop l 5, p 5, j 5 — 5 < 6 FAILS the chain relation.
- Kutzbach census (l, j, h): (3,3,0) → 0; (4,4,0) → 1; (5,5,0) → 2;
  (5,6,0) → 0; (6,8,0) → −1; (3,2,1) → 1; (4,3,1) → 2.
- Grubler identity: n = 1 ∧ h = 0 ⇒ 3l − 2j − 4 = 0 ⇒ j = (3l−4)/2:
  l 4 → j 4; l 6 → j 7 (the six-bar named for ch.2).
- Slider-crank: l 4, j 4 (three turning + one sliding, all lower pairs)
  → n = 1; the DOF-INVARIANCE law: all four inversions carry n = 1.
- The carried workshop four-bar (ground 150 / crank 60 / coupler 120 /
  rocker 100 mm): n = 1 (forward-named for 1.2).

## FIGURE PLAN (6 body figures, all seat helpers, no overlap at 390/1280,
amendment-16 badge/pill laws, dark-mode safe DLD palette only — the hexes
in c101 are the whole allowed set, NO other hex anywhere)
- tomAF1 DECK: machine → mechanism → chain → pairs ladder (4 panels, the
  vocabulary tree with badges).
- tomAF2 DECK: the three constrained motions (square bar/square hole
  complete; shaft/circular hole incomplete; footstep bearing + load
  successful) — three labeled panels.
- tomAF3 DECK: the pair families by contact — lower (surface) vs higher
  (line/point) with the cam-follower and gear-teeth contact witnesses.
- tomAF4 DECK: the kinematic chain counting — the binary four-loop with
  its 4 links/4 pairs/4 joints labeled + the failing five-loop beside it.
- tomAF5 DECK: the Kutzbach census ladder — five bars for the five (l,j)
  reads (0, 1, 2, 0, −1) with structure/mechanism/redundant verdict pills.
- tomAF6 DECK: the chain→mechanism→machine ladder with the inversion
  arrow preview (fixing a link changes the mechanism, never the count).
SOLUTION FIGURES (>= 2, in exercise solutions): a joint-census diagram
(ternary-vs-binary equivalence counting) + a DOF-ladder bar read.
