const sec6Blocks: Block[] = [
  { kind: 'heading', text: 'Choosing the frame: an engineer\u2019s decision rule' },
  { kind: 'para', text: 'Three frames, one particle \u2014 the choice is a design decision, and a wrong frame turns clean physics into algebra soup. Choose RECTANGULAR when the forces come as x/y components or the path is unknown (projectiles, streams, any trajectory you must derive rather than follow). Choose n-t when the PATH is known and the questions live along and across it \u2014 braking on a curve, looping the loop, any \u2018how much grip does this bend cost\u2019 problem; its blind spot is that \u03c1 must be known or computable. Choose POLAR when the geometry itself rotates \u2014 rotating guides, slots, arms, link pins sweeping around hubs; its gift is that r and \u03b8 then follow the constraint directly, and the Coriolis term surfaces automatically instead of hiding in a chain rule.' },
  { kind: 'para', text: 'Two closing disciplines. First, UNITS: every acceleration here is m s\u207b\u00b2, every speed m s\u207b\u00b9, \u03b8\u0307 in rad s\u207b\u00b9 \u2014 radians carry no unit precisely because they are length ratios, and that is why v\u03b8 = r\u00b7\u03b8\u0307 comes out in m s\u207b\u00b9 without conversion. Second, DIRECTION sanity: a\u2099 ALWAYS points toward the center of curvature (the v\u00b2/\u03c1 form is inherently positive), while a\u209c takes its sign from the speed trend. If your sketch shows a\u2099 pointing away from the turn\u2019s inside, the frame, not the physics, is wrong. The next lesson rides these habits onto whole rigid bodies \u2014 where every point of a link must obey the same kinematic ledger at once.' },
]

const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'arc length s', def: 'the distance measured along the path from a fixed datum; its rate ds/dt is the speed' },
    { term: 'unit tangent e\u209c', def: 'the unit vector along the velocity at the particle\u2019s position; rotates with the path' },
    { term: 'radius of curvature \u03c1', def: 'the radius of the osculating circle that best fits the path at the point; the turning term a\u2099 = v\u00b2/\u03c1 reads it' },
    { term: 'tangential acceleration a\u209c', def: 'the dv/dt component \u2014 the rate of change of the SPEED alone' },
    { term: 'normal acceleration a\u2099', def: 'the v\u00b2/\u03c1 component \u2014 the cost of turning, always toward the center of curvature' },
    { term: 'Coriolis component', def: 'the 2\u00b7\u1e63\u00b7\u03b8\u0307 term of a\u03b8 \u2014 acceleration charged for sliding across a rotating frame' },
    { term: 'polar frame (r-\u03b8)', def: 'the coordinate system of radial distance and angle, native to rotating guides' },
    { term: 'osculating circle', def: 'the instantaneous best-fit circle of the path at a point; its radius is \u03c1 and its center the n-t normal\u2019s target' },
  ] },
]

const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'speed from path', latex: 'v = \\frac{ds}{dt}', note: 'the arc-length clock' },
  { kind: 'formula', name: 'n-t split', latex: 'a_t = \\frac{dv}{dt}, \\quad a_n = \\frac{v^2}{\\rho}', note: 'the speed line and the turning line' },
  { kind: 'formula', name: 'resultant in the n-t frame', latex: '|\\mathbf{a}| = \\sqrt{a_t^2 + a_n^2}, \\quad \\tan\\theta = \\frac{|a_t|}{a_n}', note: '\u03b8 measured from the normal' },
  { kind: 'formula', name: 'polar velocity', latex: 'v_r = \\dot{r}, \\quad v_\\theta = r\\,\\dot{\\theta}', note: 'slide + ride' },
  { kind: 'formula', name: 'polar acceleration', latex: 'a_r = \\ddot{r} - r\\dot{\\theta}^2, \\quad a_\\theta = r\\ddot{\\theta} + 2\\dot{r}\\dot{\\theta}', note: 'the 2\u00b7\u1e63\u00b7\u03b8\u0307 term is Coriolis' },
  { kind: 'formula', name: 'projectile apex radius', latex: '\\rho_{\\text{apex}} = \\frac{v_x^2}{g}', note: 'a\u209c = 0 at the apex, a\u2099 = g' },
]
