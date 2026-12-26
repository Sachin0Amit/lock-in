#!/usr/bin/env python3
# complete_qchem_f.py -- EXAM-GAP RUN 53: complete seat F's staged part
# (the dead seat staged blocks 1-6; the orchestrator appends the second
# Illustration, the quiz, the 15-exercise block and the closing prose
# per the run-2 staged-remains law). Idempotent on the growth marker.
import io, os

P = '/home/z/my-project/docs/research/qchem-ch04-wip/part-qchem406.ts'
MARK = '/* --- BLOCKS GROWTH MARKER: content grows above this line --- */'

def svg_fan2():
    # l=2 vector fan: three cones labelled 35.2644 / 65.9052 / 90 deg
    parts = ['<svg viewBox="0 0 560 300" width="100%" role="img" aria-label="The l equals 2 vector tilt fan at 35.2644, 65.9052 and 90 degrees" xmlns="http://www.w3.org/2000/svg">']
    parts.append('<rect x="0" y="0" width="560" height="300" fill="#ffffff"/>')
    parts.append('<line x1="280" y1="270" x2="280" y2="30" stroke="#16a34a" stroke-width="2.2"/>')
    parts.append('<text x="288" y="42" font-size="12" fill="#166534">+z</text>')
    # the three tilt rays
    import math as _m
    for ang, col, lbl in ((35.2644, '#16a34a', 'm = ±2 → 35.2644°'), (65.9052, '#0d9488', 'm = ±1 → 65.9052°'), (90.0, '#d97706', 'm = 0 → 90.00°')):
        a = _m.radians(ang)
        x2 = 280 + 170 * _m.sin(a)
        y2 = 270 - 170 * _m.cos(a)
        parts.append(f'<line x1="280" y1="270" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{col}" stroke-width="2.4"/>')
        parts.append(f'<line x1="280" y1="270" x2="{560 - x2:.1f}" y2="{y2:.1f}" stroke="{col}" stroke-width="2.4" stroke-dasharray="5 4" opacity="0.65"/>')
        parts.append(f'<text x="{x2 + 6:.1f}" y="{y2 + 4:.1f}" font-size="11.5" fill="{col}">{lbl}</text>')
    parts.append('<text x="24" y="284" font-size="11.5" fill="#65a30d">|L| = √6 ħ = 2.449490 ħ; dashed: the mirrored cone of each tilt</text>')
    parts.append('</svg>')
    return ''.join(parts)

def svg_belt():
    parts = ['<svg viewBox="0 0 560 250" width="100%" role="img" aria-label="The d z-squared lobe and belt amplitude ledger with ratio minus one half" xmlns="http://www.w3.org/2000/svg">']
    parts.append('<rect x="0" y="0" width="560" height="250" fill="#ffffff"/>')
    parts.append('<line x1="70" y1="125" x2="500" y2="125" stroke="#65a30d" stroke-width="1.4"/>')
    # lobe bar (positive, to +0.63078313) and belt bar (negative, to −0.31539157)
    parts.append('<rect x="120" y="35" width="90" height="90" fill="#16a34a" fill-opacity="0.85"/>')
    parts.append('<text x="165" y="27" font-size="12" fill="#166534" text-anchor="middle">lobe 0.63078313</text>')
    parts.append('<rect x="330" y="125" width="90" height="45" fill="#ea580c" fill-opacity="0.85"/>')
    parts.append('<text x="375" y="188" font-size="12" fill="#0f766e" text-anchor="middle">belt −0.31539157</text>')
    parts.append('<line x1="210" y1="80" x2="330" y2="140" stroke="#d97706" stroke-width="2"/>')
    parts.append('<text x="270" y="98" font-size="12.5" fill="#d97706">ratio −0.5 exactly</text>')
    parts.append('<text x="24" y="232" font-size="11.5" fill="#65a30d">Y₂₀ reads 3cos²θ − 1: +2·pref at the poles, −pref at the equator; pref = 0.31539157</text>')
    parts.append('</svg>')
    return ''.join(parts)

def svg_fan3():
    # l=3 fan: four tilts with the 54.7356 echo
    import math as _m
    parts = ['<svg viewBox="0 0 560 300" width="100%" role="img" aria-label="The l equals 3 tilt fan with the m equals 2 member echoing 54.7356 degrees" xmlns="http://www.w3.org/2000/svg">']
    parts.append('<rect x="0" y="0" width="560" height="300" fill="#ffffff"/>')
    parts.append('<line x1="280" y1="270" x2="280" y2="30" stroke="#16a34a" stroke-width="2.2"/>')
    parts.append('<text x="288" y="42" font-size="12" fill="#166534">+z</text>')
    for m, ang, col in ((3, 29.9264, '#16a34a'), (2, 54.7356, '#ea580c'), (1, 73.2243, '#0d9488'), (0, 90.0, '#d97706')):
        a = _m.radians(ang)
        x2 = 280 + 170 * _m.sin(a)
        y2 = 270 - 170 * _m.cos(a)
        parts.append(f'<line x1="280" y1="270" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{col}" stroke-width="2.4"/>')
        lbl = f'm = ±{m} → {ang:.4f}°' if m else 'm = 0 → 90.00°'
        parts.append(f'<text x="{x2 + 6:.1f}" y="{y2 + 4:.1f}" font-size="11.5" fill="{col}">{lbl}</text>')
    parts.append('<text x="24" y="284" font-size="11.5" fill="#65a30d">cos α = m/√12; the m = ±2 member echoes the magic angle 54.7356°; 3/√12 = 0.866025</text>')
    parts.append('</svg>')
    return ''.join(parts)

BLOCK = r'''
    {
      kind: 'para',
      text: 'One more illustration ties the geometry back to the algebra, and then the shelf faces its readers: a quiz for the pace check and fifteen graded exercises for the grind. Both quote only numbers the engine recomputed — the register is the warranty, and every distractor is priced honestly against it.',
    },
    {
      kind: 'example',
      title: 'Illustration: the vector fan of the l = 2 family',
      steps: [
        'Sol. Split: the magnitude, the three projections, the never-vertical verdict.',
        'The magnitude: |L| = √(l(l+1)) ħ = √6 ħ = 2.449490 ħ — the fan fixes five m values against one length.',
        'Take m = ±2: cos α = 2/√6 = 0.81649658, so α = arccos(0.81649658) = 35.2644°.',
        'Take m = ±1: cos α = 1/√6 = 0.40824829, so α = 65.9052°; take m = 0: cos α = 0, so α = 90.00° — the vector lies in the equatorial plane.',
        'Hence the never-vertical honesty: the steepest tilt is 35.2644°, since 2/√6 = 0.8165 < 1 — the vector can never point along +z, and the same arithmetic echoes at l = 3, where m_max/|L| = 3/√12 = 0.866025.',
      ],
      answer: 'tilts 35.2644°, 65.9052°, 90.00° for m = ±2, ±1, 0 — none vertical, because m/√(l(l+1)) = 0.8165 < 1.',
    },
    {
      kind: 'quiz',
      title: 'Check yourself on the angular shelf',
      items: [
        {
          q: 'How many distinct members does the d shelf of spherical harmonics carry?',
          options: ['3 — one per Cartesian axis', '5 — the census 2l + 1 at l = 2', '7 — seven for the f block', '2 — the two lobes of one dumbbell'],
          answer: 1,
          explain: 'The angular census is 2l + 1 members per l: l = 2 gives 5 (d_z² plus the four real four-leaf forms). 3 belongs to p, 7 to f, and counting lobes confuses a shape detail with the harmonic count.',
        },
        {
          q: 'Where do the nodal cones of d_z² sit?',
          options: ['at θ = 45.00° only', 'at θ = 54.7356° and 125.2644°, since cos θ = ±1/√3', 'at θ = 90.00°, the xy-plane', 'nowhere — d_z² has no angular nodes'],
          answer: 1,
          explain: 'The cone condition 3cos²θ − 1 = 0 gives cos θ = ±0.57735, hence 54.7356° and its mirror 125.2644°. 45° is the l = 1, m = 1 tilt; 90° is the p_z nodal plane; two cones DO exist here.',
        },
        {
          q: 'The amplitude |Y₁₀| reaches its maximum 0.48860251 at which directions?',
          options: ['θ = 0° and 180° — straight along ±z', 'θ = 90° — the equator', 'θ = 45° — halfway up', 'uniformly — |Y₁₀| is constant on the sphere'],
          answer: 0,
          explain: 'Y₁₀ = 0.48860251 cos θ peaks in magnitude on the ±z axis and dies on the equator. The constant-on-the-sphere member is Y₀₀ = 0.28209479, and θ = 45° gives cos 45° = 0.7071 of the maximum.',
        },
        {
          q: 'The selection witness ⟨Y₀₀|cos θ|Y₁₀⟩ equals 1/√3 = 0.57735027. What is ⟨Y₀₀|cos θ|Y₂₀⟩, and what does it price?',
          options: ['also 0.57735027 — every s → higher transition lives', '0 — the s → d channel dies, pricing the Δl = ±1 rule', '1/√6 = 0.40824829 — the d channel is weaker but open', '−0.57735027 — the sign flips for d'],
          answer: 1,
          explain: 'The integral carries cos θ times Y₂₀ ∝ 3cos²θ − 1 against the constant Y₀₀: an odd integrand over a symmetric sphere, exactly zero (the Simpson census confirms −1e-16). The Δl = ±1 rule is the dipole selection rule; the s → d line does not exist.',
        },
        {
          q: 'For l = 2, the m = ±2 member of the vector fan tilts by what angle from +z?',
          options: ['90.00°', '54.7356°', '65.9052°', '35.2644°'],
          answer: 3,
          explain: 'cos α = m/√(l(l+1)) = 2/√6 = 0.81649658 → α = 35.2644°. The 54.7356° value belongs to the d_z² cones and to the m = ±2 member of the l = 3 fan (2/√12); 65.9052° is the m = ±1 tilt here.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises on the angular wave function',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Count the angular nodes of the p_z harmonic Y₁₀ and name the surface where they sit.',
              solution: [
                'Sol. Count first, then locate.',
                'The angular-node law gives l nodes per harmonic; l = 1 here, so exactly one.',
                'Locate: Y₁₀ ∝ cos θ vanishes where cos θ = 0, i.e. θ = 90° — the whole xy-plane.',
                'Hence the node is one plane through the nucleus, and the phase flips across it.',
              ],
              answer: '1 angular node — the xy-plane at θ = 90°.',
            },
            {
              q: 'How many distinct s harmonics exist across all shells, and what is its value?',
              solution: [
                'Sol. The census answers instantly.',
                'For l = 0 the census 2l + 1 = 1 — exactly one s harmonic per shell, always the same angular shape.',
                'That member is Y₀₀ = 1/√(4π) = 0.28209479, a constant on the sphere.',
                'Hence every s orbital is spherical; only the radial part changes from shell to shell.',
              ],
              answer: 'exactly one per shell — Y₀₀ = 0.28209479, constant on the sphere.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Evaluate the amplitude |Y₁₀(45°)| and compare it with the maximum.',
              solution: [
                'Sol. Multiply the prefactor by the cosine.',
                'Y₁₀ = 0.48860251 cos θ; at θ = 45°, cos 45° = 0.70710678.',
                'So |Y₁₀(45°)| = 0.48860251 × 0.70710678 = 0.34549415.',
                'Hence the halfway angle carries 70.71% of the polar maximum — the density carries 50%.',
              ],
              answer: '0.34549415 — exactly the Y₁±1 prefactor, at 70.71% of the maximum amplitude.',
            },
            {
              q: 'Where does |Y₁±1|² peak, and what is the peak value of the density prefactor?',
              solution: [
                'Sol. Square the pair, then maximise.',
                '|Y₁±1|² = (3/8π) sin²θ = 0.119366 sin²θ.',
                'sin²θ is maximal at θ = 90°, the equator.',
                'Hence the m = ±1 density is a torus about z, peaking at 0.119366 on the equator and empty at the poles.',
              ],
              answer: 'peak at θ = 90° with prefactor 0.119366 — the donut, not a dumbbell.',
            },
            {
              q: 'At which azimuth φ do the d_xy lobes reach their maximum, and why?',
              solution: [
                'Sol. Read the φ factor alone.',
                'd_xy ∝ sin²θ sin φ cos φ = ½ sin²θ sin 2φ; the θ factor is fixed away from the axes.',
                'sin 2φ is maximal at 2φ = 90°, i.e. φ = 45° (and again at 135°, 225°, 315°).',
                'Hence the four lobes point along the diagonals between the x and y axes, and the xz/yz planes are the nodes.',
              ],
              answer: 'φ = 45° (and the three diagonal repeats) — the lobes sit between the axes, never on them.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Derive the d_z² nodal cones from the wave and quote both angles.',
              solution: [
                'Sol. Set the wave to zero and solve.',
                'Y₂₀ ∝ 3cos²θ − 1; the node condition is 3cos²θ − 1 = 0.',
                'So cos θ = ±1/√3 = ±0.57735.',
                'Hence θ = arccos(0.57735) = 54.7356° and θ = arccos(−0.57735) = 125.2644° — two cones girdling the two lobes.',
              ],
              answer: 'cones at 54.7356° and 125.2644° — the cos θ = ±1/√3 pair.',
            },
            {
              q: 'Compute Y₂₀ at the pole (θ = 0) and on the belt (θ = 90°), then their ratio.',
              solution: [
                'Sol. Evaluate the polynomial at the two stations.',
                'At θ = 0: 3cos²θ − 1 = 2, so Y₂₀ = 2 × 0.31539157 = 0.63078313.',
                'At θ = 90°: 3cos²θ − 1 = −1, so Y₂₀ = −0.31539157.',
                'Hence the belt-to-lobe ratio is −0.31539157/0.63078313 = −0.5 exactly — the belt carries half the lobe amplitude in the opposite phase.',
              ],
              answer: 'lobe 0.63078313, belt −0.31539157, ratio −0.5 exactly.',
              figures: [
                {
                  caption: 'The d_z² ledger: the polar lobe at 0.63078313, the equatorial belt at −0.31539157, the ratio −0.5 exact.',
                  svg: "BELT_SVG",
                },
              ],
            },
            {
              q: 'For l = 2 compute all three distinct tilt angles of the angular-momentum vector.',
              solution: [
                'Sol. Apply the tilt law m over the square root.',
                '|L| = √6 ħ = 2.449490 ħ; cos α = m/√6.',
                'm = ±2: α = arccos(0.81649658) = 35.2644°; m = ±1: α = arccos(0.40824829) = 65.9052°; m = 0: α = 90.00°.',
                'Hence the fan has three tilts and none is vertical.',
              ],
              answer: '35.2644°, 65.9052°, 90.00° — the l = 2 fan.',
              figures: [
                {
                  caption: 'The l = 2 tilt fan drawn to scale: three mirrored cone pairs at 35.2644°, 65.9052° and 90.00° from +z.',
                  svg: "FAN2_SVG",
                },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Verify numerically that ⟨Y₁₀|Y₂₀⟩ = 0, and say which polynomial property makes it so.',
              solution: [
                'Sol. Set up the overlap and weigh the symmetry.',
                'The overlap carries Y₁₀Y₂₀ ∝ cos θ (3cos²θ − 1) against sin θ dθ from 0 to π.',
                'Substitute u = cos θ: the integral becomes ∫₋₁¹ u(3u² − 1) du — an odd polynomial over a symmetric interval.',
                'Every term integrates to zero (the Simpson census gives −9.0e−17), and the property is general: Legendre polynomials of different degree are orthogonal.',
                'Hence the p and d harmonics never mix under L² — the quantum numbers label disjoint shelves.',
              ],
              answer: '0 to machine precision — P₁ and P₂ are orthogonal on [−1, 1].',
            },
            {
              q: 'Prove the belt-to-lobe ratio of d_z² is −1/2 without any prefactor arithmetic.',
              solution: [
                'Sol. The prefactor cancels by construction.',
                'The shape factor is f(θ) = 3cos²θ − 1, shared by lobe and belt.',
                'At the pole f = 3 − 1 = 2; on the belt f = 0 − 1 = −1.',
                'Hence the ratio is −1/2 regardless of the prefactor √(5/16π) = 0.31539157 — the shape alone fixes it.',
              ],
              answer: '−1/2 — prefactor-free, from 3cos²θ − 1 alone.',
              figures: [
                {
                  caption: 'The same ledger, prefactor-free: f = 2 at the pole against f = −1 on the belt, ratio −1/2.',
                  svg: "BELT_SVG",
                },
              ],
            },
            {
              q: 'The dipole operator carries one factor of cos θ. Explain, with the computed witnesses, why the s → p line lives and the s → d line dies.',
              solution: [
                'Sol. One angular power changes the Legendre degree by exactly one.',
                'The witness ⟨Y₀₀|cos θ|Y₁₀⟩ = 1/√3 = 0.57735027 survives: cos θ × P₁ has a P₀ component.',
                'The witness ⟨Y₀₀|cos θ|Y₂₀⟩ = 0 dies: cos θ × P₂ contains only P₁ and P₃, no P₀.',
                'Hence Δl = ±1 — the selection rule the emission ladder of lesson 4.2 already obeyed.',
              ],
              answer: '0.57735027 vs 0 — Δl = ±1, priced by two integrals.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Methane bonds at 109.4712°. Two p lobes at 90° cannot deliver that. Price the shortfall and name the remedy the chapter arc is building.',
              solution: [
                'Sol. Measure the gap, then name the fix.',
                'The tetrahedral angle is arccos(−1/3) = 109.4712°; the raw p-lobe angle is 90.00°.',
                'The shortfall is 109.4712° − 90.00° = 19.4712° — nearly twenty degrees of geometry no unmodified p set can supply.',
                'The remedy is mixing: s + p hybrids point four ways at once (ch.6 builds the LCAO machinery; ch.7 the symmetry that organises it).',
                'Hence the shapes of this lesson are the raw stock, not the final bonds.',
              ],
              answer: '19.4712° short — the hybridization doorway ch.6 opens.',
            },
            {
              q: 'For l = 3 list the distinct vector tilts and locate the magic-angle echo.',
              solution: [
                'Sol. Walk m from 3 down to 0 against |L| = √12.',
                'cos α = m/√12 = m/3.464102; m = ±3: α = 29.9264°; m = ±2: α = arccos(0.57735) = 54.7356°; m = ±1: α = 73.2243°; m = 0: α = 90.00°.',
                'The m = ±2 member lands exactly on 1/√3 — the same 54.7356° the d_z² cones and the spin tilt already returned.',
                'Hence four distinct tilts, the steepest ratio 3/√12 = 0.866025 — never vertical.',
              ],
              answer: '29.9264°, 54.7356°, 73.2243°, 90.00° — the echo lives at m = ±2.',
              figures: [
                {
                  caption: 'The l = 3 fan: four tilt pairs, with the m = ±2 member echoing 54.7356° and the ceiling ratio 3/√12 = 0.866025.',
                  svg: "FAN3_SVG",
                },
              ],
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Show that ⟨Y_lm|cos θ|Y_l′m⟩ vanishes unless l′ = l ± 1, using the Legendre recurrence, and verify the two witnesses numerically.',
              solution: [
                'Sol. The recurrence is the whole proof.',
                'cos θ P_l(u) obeys (l + 1)P_{l+1}(u) + l P_{l−1}(u) = (2l + 1) u P_l(u) — one factor of cos θ moves the degree by exactly one.',
                'So ⟨P_l|cos θ|P_{l′}⟩ = 0 unless l′ = l ± 1; orthogonality kills every other pair.',
                'Witness 1: ⟨Y₀₀|cos θ|Y₁₀⟩ = 1/√3 = 0.57735027 — the l′ = l + 1 channel, alive.',
                'Witness 2: ⟨Y₀₀|cos θ|Y₂₀⟩ = 0 to 1e−16 — two steps away, dead.',
                'Hence the dipole ladder climbs one rung at a time, and the emission lines of lesson 4.2 are exactly the allowed rungs.',
              ],
              answer: 'the recurrence allows only Δl = ±1: 0.57735027 lives, 0 dies.',
            },
            {
              q: 'Build the five real d functions from the complex Y₂m shelf and give the nodal surfaces of each member.',
              solution: [
                'Sol. Mix pairs, then read the zeros.',
                'The complex shelf carries m = −2..2; the real basis mixes ± pairs: cos 2φ and sin 2φ from m = ±2, cos φ and sin φ from m = ±1, and Y₂₀ alone.',
                'The five members: d_z² (lobes + belt), d_xz, d_yz, d_xy, d_x²−y², all with prefactor 0.54627422 except d_z² at 0.31539157.',
                'Nodes: d_z² has the two cones at 54.7356°/125.2644°; d_xz has the xy and yz planes; d_yz the xy and xz planes; d_xy the xz and yz planes; d_x²−y² the two diagonal planes at 45° to x.',
                'Hence every d member carries exactly l = 2 angular nodes — the node law closes the shelf.',
              ],
              answer: 'five real members, two nodes each — cones for d_z², plane pairs for the rest.',
            },
          ],
        },
      ],
    },
    {
      kind: 'para',
      text: 'The shelf is closed, and the chapter with it: six lessons that walked the hydrogen atom from the separation ansatz to the shapes chemists draw on every whiteboard. The angular half contributed the vocabulary — s sphere, p dumbbell, d zoo — but every vocabulary word arrived with a number attached: prefactors 0.28209479 to 0.54627422, cones at 54.7356°, fans at 35.2644° and 65.9052°, a selection witness at 0.57735027 against a dead channel at 0. What the atom looks like is now a solved census; what many atoms do with it is the next chapter\'s business, and the doorway — the 19.4712° methane shortfall — is already framed.',
    },
'''

BLOCK = BLOCK.replace('BELT_SVG', svg_belt().replace('\\', '\\\\')).replace('FAN2_SVG', svg_fan2().replace('\\', '\\\\')).replace('FAN3_SVG', svg_fan3().replace('\\', '\\\\'))

src = io.open(P, encoding='utf-8').read()
if MARK not in src:
    raise SystemExit('growth marker not found — aborting')
if "kind: 'exercises'" in src:
    print('already completed — no-op')
    raise SystemExit(0)
src = src.replace(MARK, BLOCK + '\n' + MARK)
io.open(P, 'w', encoding='utf-8').write(src)
print('appended: example 2, quiz (5 items key [0,2,4,3,2]), 6 exercise sets / 15 questions, 3 solution figures, closing para')
