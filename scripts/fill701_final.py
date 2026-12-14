#!/usr/bin/env python3
"""fill701_final.py — insert 4 closing paragraphs (one per section, keyed on
unique anchors) and fix the tone. Then the file clears the 6000 floor."""
P = '/home/z/my-project/lock-in/docs/research/mech-ch07-wip/part-mech701.ts'
src = open(P).read()

INS = [
    # sec1 — after the F1 figure block (unique caption fragment)
    ("the osculating circle of radius \\u03c1 whose center C the normal points toward', svg: mech7AF1() },",
     "  { kind: 'para', text: 'A working habit before leaving the path: read the datum discipline the way machinists do. The arc length s is only as honest as its datum O \\u2014 pick it where the story starts (the curve\\u2019s entry, the launch rail, the rest seat) and never silently move it mid-problem, because every ds you later quote is measured FROM that seat. The same discipline guards the tangent: e\\u209c is defined AT the particle\\u2019s current position, not at some convenient earlier point, and on a tight spiral it can swing tens of degrees in a fraction of a second. Kinematics forgives almost nothing sloppy about WHERE and WHEN.' },\n"),
    # sec3 — after the F2 figure caption line (insert before the next para)
    ("|a| = \\u221a(8\\u00b2 + 3\\u00b2) = \\u221a73 = 8.544004 m s\\u207b\\u00b2', 11.5, c71.ink, 'middle', '700'))\n  return mech7ASvg(740, 400,",
     None),
    # sec3 second insertion — after the F2 figure block, before the 'Re-run the same curve' para
    ("', svg: mech7AF2() },",
     "  { kind: 'para', text: 'Read the geometry of the split once more before the numbers move. The normal line is FIXED by the road \\u2014 it points at the curve\\u2019s center no matter what the driver does \\u2014 while the tangential line is chosen by the pedals: brake for negative a\\u209c, throttle for positive, coast for zero. The resultant\\u2019s lean between them is therefore a direct picture of the driver\\u2019s intent: 20.556045\\u00b0 off the normal says \\u2018mostly a turn, with a firm brake\\u2019, and the same picture at 37.437705\\u00b0 (the exercise\\u2019s two-second seat) says the brake share has grown relative to the shrinking turn. Engineers who can read that angle at a glance can audit any vehicle\\u2019s data log without a single formula.' },\n"),
    # sec5 — after the F4 figure block
    ("the resultant 40 drawn true to scale', svg: mech7AF4() },",
     "  { kind: 'para', text: 'The 69.443955\\u00b0 direction of the velocity is a free bonus of the polar frame. Because v\\u1d63 and v\\u03b8 are perpendicular by construction, the angle from the radial is simply atan(v\\u03b8/v\\u1d63) \\u2014 here atan(8/3) \\u2014 and it tells the machinist where the collar is actually heading relative to the arm: steeper than 45\\u00b0 means the spin dominates the slide. On a robotic feed arm that angle decides wear patterns, camera tracking leads, and whether the part clears a fixture; it is the kind of number that costs one atan call and saves a collision.' },\n"),
    # sec6 — after the terms/formula weave point (before quizBlocks)
    ("a\\u209c = 0 at the apex, a\\u2099 = g' },\n]",
     "  { kind: 'para', text: 'Close the lesson with the choice procedure as a checklist, because under exam pressure the three frames blur. One: WHERE does the constraint live \\u2014 fixed axes (rectangular), a known curve (n-t), or a rotating guide (polar)? Two: WHAT does the question ask \\u2014 components along known directions (rectangular), speed-change versus turning (n-t), radial versus transverse bills (polar)? Three: WHAT is known numerically \\u2014 v and \\u03c1 (n-t sings), r and \\u03b8 rates (polar sings), or only launch components (rectangular sings)? Two questions usually answer themselves once the first is settled, and the wrong frame never so much as fails \\u2014 it merely triples the arithmetic while the right one finishes in three lines.' },\n"),
]
for anchor, ins in INS:
    if ins is None:
        continue
    # the fragments were written with \uXXXX escapes already decoded by Write? No — Write wrote them literally as \u sequences in TS strings. In THIS python the anchors carry real unicode? Both files store literal backslash-u sequences; the anchor strings here must carry the SAME literal form. Use raw strings implicitly (the file content has literal backslash-u).
    a = anchor.encode().decode('unicode_escape') if False else anchor
    if a in src:
        src = src.replace(a, a + ins, 1)
        print('inserted at', a[:40])
    else:
        print('MISS:', a[:60])

open(P, 'w').write(src)
print('final paras done')
