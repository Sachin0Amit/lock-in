# spec-tom702.md — seat 7.2 'The Governor Family' (tom702, ENG RUN 47)

SELF-CONTAINED SPEC. Output: docs/research/tm-ch07-wip/part-tom702.ts — exporting
`const lessonTom702: Lesson` (block grammar of ch-06.ts; helper family with palette
block `c407`, font `f407`, ALL helpers self-contained in the part file).

## Lesson identity
- id 'tom-governor-family', number '7.2', title 'The Governor Family'
- prerequisites: ['tom-turning-moment-flywheel']
- sources: ['eng-tm-ch07-governor-chapter','testbook-flywheel-governors-formulas','gate-2026-me-syllabus']
- concepts (8): 'the division of labor','the watt height law','the porter ledger','the proell extension','the hartnell spring','the bell-crank ratio','the sleeve effort','the governor power'
- objectives (4): 'state the flywheel-versus-governor division of labor precisely'; 'run the Watt height law and the Porter equilibrium ledger on our registers'; 'set a Hartnell spring from the bell-crank ratio and solve its radius swing'; 'price the governor effort and power from the sleeve ledger'

## THE REGISTERS (engine truth — pin_check_tm7.py C3-C4, g = 9.81 m/s²; every number pinned)
REGISTER W: Watt h = g/ω²: N = 60 → h = 0.248490 m; N = 120 → h = 0.062123 m;
h·N² = 894.565 (the textbook's 895 is the rounded convention — name it honestly).
Porter: m = 4 kg, M = 20 kg, equal arms (K = 1), h = 0.2 m → ω² = 294.3 rad² s⁻²,
N = 163.819846 rpm; at h = 0.19 m: sensitiveness = 0.025978.
REGISTER H (Hartnell): m = 2 kg balls, a = 0.15 m ball arm, b = 0.10 m roller arm,
r₁ = 0.10 m at N₁ = 300 rpm (ω₁ = 31.415927): Fc₁ = 197.392088 N;
S₁ = 2(a/b)·Fc₁ = 592.176264 N; spring s = 16000 N·m⁻¹ → preload y₀ = 0.037011 m.
At N₂ = 330 rpm (ω₂ = 34.557519, +10%): 2(a/b)·m·ω₂²·r = s(y₀ + (b/a)(r−r₁)) →
r₂ = 0.135517 m; sleeve lift Δy = (b/a)(r₂−r₁) = 0.023678 m; S₂ = 971.024692 N;
effort P = (S₂−S₁)/2 = 189.424214 N; power = P·Δy = 4.485192 J.
Stability check (rides 7.3's law): reflected stiffness s·b²/(2a²) = 3555.556 N·m⁻¹
> m·ω₂² = 2388.444 N·m⁻¹.

## The arc (write ~6,200 words; floor ≥ 6,000)
1. Opening para: 7.1 closed with the honest limit — the flywheel rides the cycle but
   never governs the mean; the governor is the mean-speed office, and the family splits
   by what supplies the controlling force: gravity or a spring.
2. heading 'The division of labor' — flywheel = cycle-level ripple, governor = mean-speed
   drift under load; the fuel-linkage sketch in words; centrifugal vs inertia classes
   named. fig F1 (the two-loop picture: the engine cycle feeding both offices).
3. heading 'The Watt height law' — h = g/ω²; our register: h = 0.248490 m at 60 rpm,
   h = 0.062123 m at 120 rpm; h·N² = 894.565 (the 895 convention named); the collapse of
   sensitiveness at speed (Δh shrinks as N² grows) — why Watt dies at high speed.
   fig F2 (the h-against-N curve with both register points marked).
4. heading 'The Porter ledger' — the sleeve mass M enters the balance: ω²h = g(m+M)/m
   (equal arms); our register m = 4, M = 20, h = 0.2 → N = 163.819846 rpm; the h = 0.19
   companion read: sensitiveness 0.025978; the unequal-arm (K) generalization named, not
   computed — honest scope. fig F3 (the Porter free-body with the pinned weights).
5. heading 'The Proell extension' — the balls on arm extensions (the a/e lever): more
   sensitivity from the same balls; the formula glance only (N² = (895/h)·(a/e)·(m+M)/m
   — the convention form named as the textbook's), no full register — honest glance with
   the reason (our Hartnell register carries the spring story better).
6. heading 'The Hartnell spring' — REGISTER H whole: the bell-crank ratio a/b = 1.5;
   Fc₁ = 197.392088; S₁ = 592.176264; s = 16000 → y₀ = 0.037011; the +10% step solving
   r₂ = 0.135517 m, Δy = 0.023678 m; S₂ = 971.024692 N. fig F4 (the Hartnell mechanism
   to scale: the bell crank, the spring, both radii marked with the pinned values).
   callout (theorem): 'the bell crank is a force transformer — the ball's centrifugal
   growth arrives at the sleeve multiplied by a/b and the sleeve's motion returns to the
   ball divided by it'.
7. heading 'Effort and power' — the definitions FIRST (effort = the mean sleeve force for
   the % speed change; power = effort × lift): P = (S₂−S₁)/2 = 189.424214 N;
   power = 189.424214 × 0.023678 = 4.485192 J. fig F5 (the sleeve ledger strip: S₁ → S₂,
   the lift, the two prices). Para: why the mean-of-the-change (the /2) is the honest
   reading of 'mean force over the lift'.
8. heading 'The family's ledger' — the comparison table in prose: Watt (simple, dies at
   speed), Porter (gravity + dead weight, the classic), Proell (sensitive), Hartnell
   (compact, high-speed, spring-set) — and the stability/sensitiveness question handed
   to 7.3. fig F6 (the four-panel family portrait, one panel each, our register values
   as each panel's witness).
9. terms block, quiz (5×5, key [0,0,1,0,3]), exercises census 3/3/3/3/2/1 (13 questions;
   solution step-arrays; solution figures: S1 the Watt-height re-read on the L2 question
   (N = 90 → h = 0.11044009, h·N² = 894.565 — the same law, pinned); S2 the Hartnell
   sleeve-ledger re-solve on the L4 question (the same register at N₂ = 315, +5%:
   ω₂ = 32.986723, r₂ = 0.11466873, Δy = 0.00977915, S₂ = 748.642683, effort
   78.233209 N, power 0.765054 J — pinned)).

## Figure bar / Output contract
Same laws as spec-tom701 (SVG default, zero-overlap absolute, pinned numbers only, badges
≥ 10.5, haloed pill text, labels ≥ 9.5, Unicode superscripts only, aria-labels, dark-safe,
solution figures captioned for THEIR question). Write early, enrich often. Return: file
path + word count + seated key + figure census (6 body + 2 solution). Never touch any
other file. Never change a pinned number.
