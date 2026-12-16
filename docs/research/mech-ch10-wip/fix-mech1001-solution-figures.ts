/* fix-mech1001-solution-figures.ts — the RUN 19 solution-figure completion for
 * seat 10.1 (master plan: '2 solution figures (L1 crank closure, L2 the
 * dof-count table drawing)'). AS1 = the crank closure at the two asked poses
 * (wired on the L2 crank-slider question — L2 Q2 carries the crank numbers);
 * AS2 = the dof-count table drawing (wired on the L1 cylinder question — L1 Q1
 * carries the (phi, z) census). Every value recomputed against the closure
 * x(theta) = r cos(theta) + l cos(asin(r sin(theta)/l)), r = 0.10, l = 0.30 —
 * x(30 deg) = 0.3824, phi = 9.5941 deg; x(120 deg) = 0.2374, phi = 16.7787 deg
 * (the same digits the L2 solution prints). 1 m = 480 px on the family slate.
 * Inserted verbatim into the assembled ch-10.ts BEFORE the F1 builder, so the
 * mech10A* helpers and c10A are already in scope. Amendment-15: no carets —
 * superscripts are Unicode; amendment-16: number badges are dark ink on a
 * light disc with the semantic color on the ring, labels >= 11 units. */

/* AS1 — the crank closure at the two asked poses. */
function mech10AS1(): string {
  const b: string[] = []
  const S = 480 // px per metre
  const poses: { ox: number; th: number; x: number; phi: number; label: string }[] = [
    { ox: 130, th: 30, x: 0.3824, phi: 9.5941, label: 'θ = 30°' },
    { ox: 470, th: 120, x: 0.2374, phi: 16.7787, label: 'θ = 120°' },
  ]
  const rad = (d: number) => (d * Math.PI) / 180
  for (const p of poses) {
    const oy = 138
    const R = 0.1 * S // 48 px crank
    const px = p.ox + R * Math.cos(rad(p.th))
    const py = oy - R * Math.sin(rad(p.th))
    const wx = p.ox + p.x * S
    b.push(mech10AHatch(p.ox - 58, oy + 44, 116))
    b.push(mech10ALine(p.ox - 58, oy + 44, p.ox + 58, oy + 44, c10A.mid, 1.6))
    // the cylinder wall the piston slides in
    b.push(mech10ALine(wx + 30, oy - 26, wx + 30, oy + 26, c10A.sep, 2))
    b.push(mech10ALine(p.ox - 62, oy - 26, p.ox - 62, oy + 26, c10A.sep, 2))
    b.push(mech10ALine(p.ox - 62, oy, wx + 30, oy, c10A.sep, 1.2, '4 4'))
    b.push(mech10APin(p.ox, oy))
    b.push(mech10ADot(p.ox, oy, c10A.ink, 3))
    b.push(mech10ALine(p.ox, oy, px, py, c10A.amber, 3.4))
    b.push(mech10ADot(px, py, c10A.ink, 3.4))
    b.push(mech10ALine(px, py, wx, oy, c10A.ink, 2.6))
    b.push(mech10ARect(wx - 11, oy - 17, 22, 34, c10A.panel, c10A.ink, 1.8, 3))
    b.push(mech10ADot(wx, oy, c10A.ink, 2.6))
    // theta arc at O
    b.push(mech10AArc(p.ox, oy, 26, 0, rad(p.th), c10A.orange, 1.8))
    // phi arc at the piston pin (rod below the axis line)
    b.push(mech10AArc(wx, oy, 34, rad(180) - rad(p.phi), rad(180), c10A.teal, 1.6))
    // dims
    b.push(mech10ADim(p.ox, oy + 58, wx, oy + 58, `x = ${p.x.toFixed(4)} m`, c10A.ink))
    b.push(mech10ADim(px + 14, py + 4, wx - 4, oy - 4, 'l = 0.30 m', c10A.mid, 10))
    b.push(mech10ATxt(p.ox - 40, oy - 44, 'r = 0.10 m', 11.5, c10A.amber, 'middle', '700'))
    b.push(mech10ATxt(p.ox, oy + 84, p.label, 12, c10A.ink, 'middle', '700'))
    b.push(mech10ATxt(p.ox, oy + 102, `φ = ${p.phi}°`, 11, c10A.teal, 'middle'))
  }
  b.push(mech10ATxt(370, 26, 'The crank closure at the two asked poses (1 m = 480 px)', 13, c10A.ink, 'middle', '700'))
  b.push(mech10ATxt(370, 286, 'x(30°) = 0.3824 m · x(120°) = 0.2374 m · one coordinate θ carries the whole chain', 11.5, c10A.mid, 'middle'))
  return mech10ASvg(740, 300, 'Two crank-slider poses at 30 and 120 degrees showing the rod angles 9.5941 and 16.7787 degrees and piston positions 0.3824 and 0.2374 metres', b.join(''))
}

/* AS2 — the dof-count table drawing for the cylinder census (L1 Q1). */
function mech10AS2(): string {
  const b: string[] = []
  b.push(mech10ATxt(370, 26, 'The cylinder census: from raw coordinates to the shipped pair', 13, c10A.ink, 'middle', '700'))
  const rows: { y: number; text: string; badge: string; ring: string }[] = [
    { y: 58, text: 'raw coordinates of a free particle in space: (x, y, z)', badge: '3', ring: c10A.green },
    { y: 104, text: 'the cylinder wall fixes the radius: distance from the axis = R', badge: '− 1', ring: c10A.red },
    { y: 150, text: 'the count d = 3 − 1: the surface, not one curve, is the theatre', badge: '= 2', ring: c10A.amber },
    { y: 196, text: 'the shipped pair: φ around the axis, z along the axis', badge: 'dof 2', ring: c10A.teal },
  ]
  for (const r of rows) {
    b.push(mech10ARect(60, r.y - 20, 560, 38, c10A.panel, '', 0, 8))
    b.push(mech10ARect(60, r.y - 20, 6, 38, r.ring, '', 0, 8))
    b.push(mech10ATxt(84, r.y + 4, r.text, 12.5, c10A.ink, 'start'))
    b.push(`<circle cx="668" cy="${r.y - 1}" r="17" fill="${c10A.white}" stroke="${r.ring}" stroke-width="2.4"/>`)
    b.push(mech10ATxt(668, r.y + 4.5, r.badge, 12.5, c10A.ink, 'middle', '700'))
  }
  b.push(mech10AArrow(370, 70, 370, 88, c10A.mid, 1.8))
  b.push(mech10AArrow(370, 116, 370, 134, c10A.mid, 1.8))
  b.push(mech10AArrow(370, 162, 370, 180, c10A.mid, 1.8))
  b.push(mech10ATxt(370, 238, 'hold φ, vary z (or the reverse) and the motion stays legal — the set is complete and independent', 11.5, c10A.mid, 'middle'))
  return mech10ASvg(740, 258, 'A four row census table counting the cylinder particle from three raw coordinates minus one radius constraint to two degrees of freedom and the phi z pair', b.join(''))
}
