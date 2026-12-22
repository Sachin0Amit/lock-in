# REF EXTRACT — M3 :: 4. Circle (Cengage, printed 4.1–4.50) — Task 2-a

**Page offset:** printed `4.N` = PDF page `N+2` (verified: PDF 3→4.1, 20→4.18, 38→4.36, 52→4.50). Same as m2 precedent.
PDF 1–2 = chapter TOC; PDF 3–52 = printed 4.1–4.50; PDF 53–89 = book Solutions section (S-pages, not printed 4.x).
Scan has no text layer; extraction = Tesseract OCR of 100-DPI renders (notes = method shapes only, zero book prose).

## Notation register
| Symbol | Meaning |
|---|---|
| `S = x²+y²+2gx+2fy+c = 0` | general circle; centre `C(−g,−f)`, `r = √(g²+f²−c)` |
| reality | `g²+f²−c > 0` real; `= 0` point circle; `< 0` no real circle |
| quadratic-is-circle | `a=b, h=0`, determinant `Δ≠0` (Δ=0 ⇒ point circle) |
| `S₁` | value of S at `P(x₁,y₁)`: `x₁²+y₁²+2gx₁+2fy₁+c`; sign positions point (`<0` inside, `=0` on, `>0` outside); `√S₁` = tangent length |
| `T` | `xx₁+yy₁+g(x+x₁)+f(y+y₁)+c` (from S: `x²→xx₁, y²→yy₁, 2x→x+x₁, 2y→y+y₁`) |
| `L`, `λ` | fixed line; real parameter of a family |
| intercepts | x-axis: `2√(g²−c)`; y-axis: `2√(f²−c)` |

## Core equation forms
- Centre-radius: `(x−h)²+(y−k)²=r²`; through 3 points ⇒ 3 linear eqns in `g,f,c`.
- Touching x-axis: centre `(α,β)`, radius `|β|`; y-axis: radius `|α|`; both axes: centre `(a,a)`, `(x−a)²+(y−a)²=a²`.
- Chord ends A,B subtending angle θ at circumference: `(x−x₁)(x−x₂)+(y−y₁)(y−y₂) = ±cotθ·[(y−y₁)(x−x₂)−(x−x₁)(y−y₂)]` (two circles).
- Diameter form (θ=90°): `(x−x₁)(x−x₂)+(y−y₁)(y−y₂)=0` — smallest circle through A,B.
- Parametric: `x=h+a·cosθ, y=k+a·sinθ` (general: `x=−g+r·cosθ, y=−f+r·sinθ`); `P(θ)` notation.
- Circumscribing quad from 4 lines: `L₁L₂ + λ·L₃L₄ = 0` (λ-consistency ⇔ cyclic); triangle: `L₁L₂+λL₂L₃+μL₃L₁=0`; two curves: `S₁+λS₂=0` if circle conditions agree.
- Position: `S₁≷0`; max/min distance from P: `PC+r` and `|PC−r|` (along line CP).
- Line ∩ circle: `d(C,line) < = > r` ⇔ secant / tangent / none (⇔ discriminant > 0 / = 0 / < 0).
- Power of a point: `PA·PB = S₁` (secant pair: `AP·BP=CP·DP`; tangent-secant: `PC²=S₁`); chord bisected at `M(x₁,y₁)`: **`T = S₁`** (shortest chord through M).

## Tangent family (all forms)
| Object | Formula |
|---|---|
| Tangent at point on circle | **`T = 0`**; shifted-circle: `(x−h)(x₁−h)+(y−k)(y₁−k)=r²`; `x²+y²=a²` at `P(θ)`: `x·cosθ + y·sinθ = a` |
| Tangent with slope m | `x²+y²=a²`: **`y = mx ± a√(1+m²)`** (touch cond. `c₀²=a²(1+m²)`); general: `y+f = m(x+g) ± √(1+m²)·√(g²+f²−c)`; contact point `(∓am/√(1+m²), ±a/√(1+m²))` |
| Tangents from external P | slope quadratic via distance-from-centre = r (or `y₁ = m·x₁ ± a√(1+m²)`); 2/1/0 tangents ⇔ P outside/on/inside |
| Pair of tangents from P | **`SS₁ = T²`** (2nd-degree joint equation); angle: `tanθ = 2√(h²−ab)/|a+b|` or `sin(θ/2)=r/PC` |
| Chord of contact from P | **`T = 0`** (if P on circle, degenerates to tangent at P) |
| Director circle | **`x²+y² = 2a²`**; general `(x+g)²+(y+f)² = 2(g²+f²−c)` (concentric, radius `r√2`) |
| Normal at P | line through P and centre: `y−y₁ = [(y₁+f)/(x₁+g)](x−x₁)`; slope-m normal = through centre |

## Two circles (`S₁−S₂ = 0` after unitary normalisation)
- **Radical axis** `S₁−S₂ = 0` = `2(g₁−g₂)x + 2(f₁−f₂)y + (c₁−c₂) = 0`; ⊥ line of centres; bisects common-tangent contact segments.
- **Radical centre**: 3 axes concurrent (family trick `(S₁−S₂)+λ(S₂−S₃)=0`, λ=1 gives `S₁−S₃`); = point with equal tangent lengths to all three = centre of circle cutting all three orthogonally (radius = that tangent length).
- Five cases (d = C₁C₂):
  | Case | Condition | Common tangents |
  |---|---|---|
  | Disjoint | `d > r₁+r₂` | 4 (direct meet at D: external division `r₁:r₂`; transverse at T: internal `r₁:r₂`); lengths `√(d²−(r₁−r₂)²)`, `√(d²−(r₁+r₂)²)` |
  | External touch | `d = r₁+r₂` | 3; contact-point tangent = radical axis; contact divides internally `r₁:r₂` |
  | Internal touch | `d = \|r₁−r₂\|` | 1 (at contact = radical axis); contact divides externally `r₁:r₂` |
  | Intersecting | `\|r₁−r₂\| < d < r₁+r₂` | 2 direct; common chord = radical axis; chord length `2√(r₁²−CM²)`; angle `cosθ=(r₁²+r₂²−d²)/2r₁r₂` |
  | Contained | `d < \|r₁−r₂\|` | 0; radical axis misses both circles |
- **Orthogonal circles**: tangent of one passes through other's centre ⇔ `d² = r₁²+r₂²` ⇔ **`2g₁g₂ + 2f₁f₂ = c₁ + c₂`** (normalise first). Two circles both cutting a third orthogonally ⇒ their radical axis passes through the third's centre.
- "S bisects circumference of S′" ⇔ common chord through S′'s centre ⇔ `2g(g−g′)+2f(f−f′)=c−c′`.

## Family of circles (4 canonical pencils)
1. Through circle∩line points: **`S + λL = 0`**
2. Through two circles' points: **`S₁ + λS₂ = 0`** (`λ ≠ −1`, else radical axis)
3. Through two given points: diameter-circle `+ λ·(line AB) = 0` (smallest member = diameter member)
4. Touching line L at given P on it: point-circle `(x−x₁)²+(y−y₁)² + λL = 0`

## Orthogonal / coaxal status (honest)
- **Orthogonal condition: covered** (printed 4.30, with derivation + radical-axis link). ✓ grounded.
- **Coaxal systems: NOT a topic of this module** (no coaxal definition, limiting points, or membership tests; only the `S+λL / S₁+λS₂` family section touches the idea). ⇒ ch.4 seat 5 "Orthogonal and Coaxal Systems" **needs an internet ground leg** for the coaxal half.
- Minor gaps: no 3×3-determinant circumcircle formula (undetermined coefficients only); slope-tangent contact point stated only for the centred circle; general director-circle proof left as a shift.

## Problem archetypes (own-words; sampled from Illustrations, CAE 4.1–4.6, Exercises, Solutions)
1. Radius = centre-to-line distance tangency hunts; 2. axis-touching builds (one axis / both axes / + third line, centre `(±a,±a)`); 3. three-condition determination of `(g,f,c)`; 4. smallest circle through two points = diameter form (also OP-diameter circumcircles); 5. chord-subtended-angle circles via `cotθ` (two arc answers); 6. circumcircle of line-defined triangle/quadrilateral via line-product pencils + cyclicity test; 7. intercept engineering (`2√(g²−c)` etc.) + centre-locus by eliminating c; 8. parametric locus machines (eliminate θ by square-and-add; centroids scale radius); 9. region interrogation via sign of S₁ (major segment = inside ∧ centre-side of chord); 10. max/min distance `PC±r` with nearest/farthest points; 11. line strictly between two circles (double distance inequalities + opposite sides); 12. chord bookkeeping: `T=S₁` midpoint chords, shortest chord, midpoint loci; 13. tangent-length arithmetic with `√S₁` (determine circle from two lengths, predict a third); 14. secant-power invariants (`PA·PB = S₁`, concyclic intercept tests); 15. external-point tangent construction via slope quadratic + angle via `sin(θ/2)=r/PC`; 16. pole-style chord-of-contact problems (recover P from a given `T=0` line; concurrent chords-of-contact from a line of points); 17. director-circle arguments (orthogonal tangents ⇔ point on `x²+y²=2a²`; square geometry for chord-of-contact length); 18. five-case classification with contact point (section formula in `r₁:r₂`) + contact tangent `S₁−S₂=0` + common-tangent construction via division points D/T; 19. orthogonality algebra: plug into `2g₁g₂+2f₁f₂=c₁+c₂`, smallest circle cutting two circles orthogonally (minimise radius under linear constraints); 20. family recognition (`S+λL`) to expose fixed points, pick member through an extra point / smallest member / tangent-at-a-point member; 21. kinematic touch problems (`d(t)=r₁(t)±r₂(t)`, keep positive t); 22. triangle mash-ups: incircle from side lines, circumcircle via circumcentre+orthocenter (Euler); 23. centre-loci under touch constraints (eliminate radius; often conic answers).

---
*Extraction files: `docs/research/cg-ch04-wip/ref-m3-04.txt` (full notes) + this summary. Method shapes only; no book prose reproduced.*
