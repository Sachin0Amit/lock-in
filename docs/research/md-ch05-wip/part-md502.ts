import type { Block, Lesson } from '../../../types'

// seat 5.2 (md502), ENG RUN 59 — machine-design ch.5, lesson 'Keys and Splines Priced'.
// Orchestrator direct-write on the banked spec (spec-md502.md) after the swarm wave died
// empty (the degraded-gateway law, twelfth cycle — the direct-write fallback behind every
// seat, per the RUN 50-58 precedent). Born ELI5 (amendment 17): the voice of
// docs/project/ELI5_PEDAGOGY.md carries the whole seat — tiny sentences, home-first
// analogies, name-and-gloss, warm coach — while every formal anchor and every Cengage
// solution staircase stays (Sol. inline, Now,/So,/Hence, ∴ terminal line, no step numbers).
// REGISTER M22 (keys and splines, all OUR declared numbers):
//   the SAME 40-mm shaft of 5.1 at T_m 200000 N.mm; OUR square key 12x12x70 (the 12x12
//   band serves 38-44 mm shafts).
//   F = 2T/d = 2*200000/40 = 10000 N EXACT (the surface force at the radius).
//   A_shear = w*L = 12*70 = 840 EXACT; tau = F/A = 11.904762 MPa.
//   A_bearing = (t/2)*L = 6*70 = 420 EXACT; sigma_b = 23.809524 MPa.
//   allowables declared 60 / 100 (mild-steel key band): n_shear = 5.04 EXACT,
//   n_bearing = 4.2 EXACT — BEARING GOVERNS.
//   capacity: shear 60*12*70*20 = 1,008,000 N.mm = 1008 N.m; bearing 100*6*70*20 =
//   840,000 N.mm = 840 N.m (governing); n = 840/200 = 4.2 EXACT consistent.
//   required lengths: L_shear = 13.888889, L_bearing = 16.666667 — the 70-mm key clears.
//   flat 12x8: bearing face 4 -> capacity 560,000 = 560 N.m = EXACTLY 2/3 of the square.
//   splines: N 8, h 4, L_s 60, r_m 21, tau_allow 15 declared: capacity 15*8*4*60*21 =
//   604,800 N.mm = 604.8 N.m (0.72 of the key); per-face F = 200000/(8*21) = 1190.476 N,
//   tau_face 4.960317, n 3.024 EXACT.
// The real-book map: Shigley ch.7 (keyways inside the shaft chapter) / 8.14 Keys and Pins
//   named (titles only); Childs 7.2 shaft-hub connection; Khurmi & Gupta the keys/splines
//   unit. Section TITLES only — no book numbers reproduced.
// All numbers ride scripts/pin_check_md5.py (92/92 green at engine truth).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing are
// OURS; no book figure or book example appears here.

// ------------------------------------------------------------------
// helper family mdR — palette c822, font f822 (seat 5.2 only)
// ------------------------------------------------------------------
const c822 = { ink: '#1f2937', mid: '#6b7280', teal: '#115e59', tealInk: '#1c4d48', amber: '#92400e', rust: '#9a3412', red: '#b91c1c', green: '#166534', panel: '#e7ebe6', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }
const f822 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mdRSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + (Array.isArray(body) ? body.join('') : body) + '</svg>'
const mdRTxt = (x: number, y: number, s: string, size = 13, color = c822.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f822 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'
const mdRLine = (x1: number, y1: number, x2: number, y2: number, color = c822.ink, w = 2.5, dash = ''): string =>
  '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdRCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c822.ink, sw = 1.8, dash = ''): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdRDot = (x: number, y: number, color = c822.ink, r = 4): string =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>'
const mdRArrow = (x1: number, y1: number, x2: number, y2: number, color = c822.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = (x2 - ah * Math.cos(ang - 0.42)) + ',' + (y2 - ah * Math.sin(ang - 0.42))
  const p3 = (x2 - ah * Math.cos(ang + 0.42)) + ',' + (y2 - ah * Math.sin(ang + 0.42))
  return mdRLine(x1, y1, x2, y2, color, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p2 + ' ' + p3 + '" fill="' + color + '"/>'
}
const mdRHalo = (x: number, y: number, s: string, size = 13, color = c822.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f822 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
const mdRPoly = (pts: [number, number][], color = c822.ink, w = 2.5, fill = 'none', dash = ''): string =>
  '<polyline points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdRRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c822.ink, sw = 1.6, rx = 0, dash = ''): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdRPill = (cx: number, cy: number, s: string, size = 11.5, color = c822.ink): string => {
  const wHalf = s.length * 3.6 + 12
  return mdRRect(cx - wHalf, cy - 11, 2 * wHalf, 22, c822.panel, c822.sep, 1.2, 11) + mdRTxt(cx, cy + 4, s, size, color, 'middle', '600')
}

export const lessonMd502: Lesson = {
  id: 'md-keys-splines-priced',
  number: '5.2',
  title: 'Keys and Splines Priced',
  concepts: ['keys', 'square key', 'flat key', 'keyway stress concentration', 'shear and bearing pricing', 'splines', 'torque capacity', 'axial slide'],
  prerequisites: ['md-shaft-design-equation'],
  sources: ['eng-md-ch5-shigley-shafts', 'eng-md-ch5-childs-shafts', 'eng-md-ch5-khurmi-shafts', 'eng-md-ch5-gate-lines'],
  blocks: [
    { kind: 'heading', text: 'A chalk in a chalk-holder' },
    { kind: 'para', text: 'The spine is sized — 5.1 shipped 40 mm. Now ask the oldest question on the drawing: HOW does the torque actually get from the shaft into the gear? Steel does not grip steel by wishing. Something small must sit in both parts and take the whole twist. That something is the KEY, and this lesson prices it — then prices the bigger family, the SPLINE, that shares the same job over more faces.' },
    { kind: 'para', text: 'Try the picture a five-year-old already owns. A stick of chalk sits in a chalk-holder, and a little screw presses it tight. Twist the chalk gently: nothing turns in the holder — the screw\u2019s grip and the chalk\u2019s sides carry everything. Twist harder: the chalk SHEARS along a seam inside the holder, or the holder\u2019s edge CRUSHES the chalk\u2019s face. Two ways to fail, and the weaker one goes first. A key in a shaft is the chalk\u2019s seam and face turned into arithmetic — and the designer\u2019s job is knowing which failure knocks first.' },
    { kind: 'callout', tone: 'definition', title: 'The key and its two prices', text: 'A KEY is a piece of stock seated half in a shaft slot (the keyway) and half in a matching hub slot (the keyseat), transmitting torque through two kinds of stress: SHEAR on the mid-height seam of the key and BEARING (crushing) on the projected half-depth face against the hub. The pricing force is the surface force F = 2T/d — the torque acts at the shaft surface, so the arm is the radius d/2. In five-year-old words: the little chalk takes the whole twist at two places — sliced across its middle, or crushed on its side — and whichever runs out first is the price you pay.' },
    { kind: 'terms', items: [
      { term: 'keyway', def: 'the slot milled into the SHAFT for the key — the notch 5.1 priced into Kf' },
      { term: 'keyseat', def: 'the matching slot in the HUB (the gear or pulley bore)' },
      { term: 'square key', def: 'the commonest key: width w equals height t, seated half in shaft half in hub' },
      { term: 'flat key', def: 'the shallower cousin: height t smaller than width w — a shallower slot buys a smaller notch penalty' },
      { term: 'spline', def: 'many keys machined as one: integral teeth over the whole contact length, sharing the load and permitting axial slide' },
      { term: 'torque capacity', def: 'the torque a key or spline can carry before its governing stress hits its allowable — read backwards from the pricing arithmetic' },
      { term: 'Woodruff key', def: 'the half-moon key riding in a semicircular pocket — self-aligning on tapered shafts, at the cost of the deepest slot' },
      { term: 'gib-head key', def: 'a square key with a projecting head so a puller can extract it — the tapered family\u2019s handle' },
      { term: 'involute spline', def: 'the gear-toothed spline: curved flanks share load progressively and roll under slide — the smooth-cruising cousin of the straight-sided spline' },
    ] },
    { kind: 'heading', text: 'The chapter thread and the surface force' },
    { kind: 'para', text: 'Nothing new is declared this lesson — 5.2 rides the SAME register. The shaft is OUR 40 mm countershaft from 5.1; the torque through the key is the SAME steady T = 200,000 N·mm. Even the concentration penalty closes its loop: 5.1 declared Kf = 1.5 for the shaft, and the honest ancestry is the end-milled keyway itself — the stress-concentration band for an end-milled keyway sits near Kt = 2.0-2.14, and with a notch sensitivity q near 0.75 the fatigue factor Kf = 1 + q*(Kt − 1) lands right in the 1.5 band the shaft was sized with. The two seats are one story: the notch the key\u2019s slot cuts is the notch the shaft paid for.' },
    { kind: 'para', text: 'Now the one force that runs the whole lesson. The key transmits torque where the shaft\u2019s SURFACE pushes on it — the arm is the radius, not the diameter. Torque T on a radius arm d/2 gives the surface force F = T/(d/2) = 2T/d. For OUR register: F = 2*200,000/40 = 10,000 N EXACT. Ten thousand newtons pressing the key sideways against its hub face and shearing it along its middle — from a modest 200 N·m. Hold that surprise: keys work HARD. It is why the keyway notch matters (the shaft story) and why the key is priced seriously (this story).' },
    { kind: 'figure', caption: 'The surface force — the torque acts at the radius, so F = 2T/d presses the key sideways at the skin', svg: mdRF1() },
    { kind: 'para', text: 'A word on the slot itself, because the slot is where the two lessons physically meet. The common END-MILLED keyway is cut by a rotating cutter: it ends in a pocket with a rounded bottom — strong grip for the key, but the pocket’s end is a stress raiser with its Kt band near 2.0-2.14 (the band 5.1 priced). The alternative SLED-RUNNER profile is milled by a long cutter passing THROUGH the whole seat: it ends at the shaft surface with gentler exits and a smaller concentration, at the cost of cutting a full-length open slot where the shaft may not want one. Same key, same force arithmetic, different notch — which is why the honest designer reads Kf AFTER choosing the profile, not before. The key’s own arithmetic does not change; the shaft’s does.' },
    { kind: 'para', text: 'The hub side has its own craft: the keyseat is BROACHED — pushed through the bore tooth by tooth — so the hub slot is straight and sized for a slide fit over the key. The FIT is a whole quiet discipline: the key should rock neither in the shaft slot (which frets) nor in the hub slot (which hammers), and shop practice seats keys with a light side-fit and orders the grinding to match. None of that changes a single number below — but it explains why the same 12x12 stock is ordered with fit tolerances, and why a key that rattles loose in service was almost always a fit problem, never a strength problem.' },
    { kind: 'para', text: 'Before the arithmetic, pause on WHY the grip exists at all — the question sounds childish and is not. The gear could be welded to the shaft, and on a machine that never opens, welding is honest engineering: no slot, no notch, no key to price. But real machines are ASSEMBLED — gears are replaced, bearings are serviced, shafts are swapped — and the grip must come apart without destroying either part. That single requirement generates the whole family this lesson prices: the key (cheap stock, cut slots, disassemble with a drift punch), the Woodruff and gib-head variants (the same idea tuned for taper and extraction), the spline (the grip that also slides). Every element this lesson prices is a compromise between transmitting torque TODAY and forgiving a screwdriver TOMORROW. Welding wins the first and forfeits the second; the key family exists for the second. Assembly, not strength, is why keys are on every drawing in the shop — and why the shop stocks key bar by the metre rather than designing each one: the grip is a consumable by philosophy long before the arithmetic proves it.' },
    { kind: 'para', text: 'One more honest material note: the key is almost never exotic steel. OUR register declares mild steel (the 60/100 allowable band) because the key is a SACRIFICIAL standard — bought by the metre, cut with a hacksaw, replaced in minutes. The hierarchy section returns to this: making the grip from exotic steel would be spending money where failure is acceptable and cheap. Reserve the exotics for the shaft itself, where 5.1\u2019s fatigue arithmetic does the choosing. The key\u2019s material is a policy answer, and the policy is replaceability — the arithmetic merely verifies that the policy holds at OUR torque.' },
    { kind: 'heading', text: 'The two failure planes, priced' },
    { kind: 'para', text: 'With the force named, the two ways to fail are two simple areas. The SHEAR plane is the key\u2019s mid-height seam — width w times length L — the plane along which the shaft half tries to slide past the hub half. OUR square key is 12 wide and 70 long: A_shear = 12*70 = 840 mm² EXACT, and the shear stress is tau = F/A_shear = 10,000/840 = 11.904762 MPa. The BEARING face is the projected half-depth against the hub — half the key\u2019s height times the same length, because the key is seated HALF in the shaft and only the upper half presses the hub: A_bearing = (12/2)*70 = 6*70 = 420 mm² EXACT, and sigma_b = 10,000/420 = 23.809524 MPa. Notice the structural accident hiding in the halves: the bearing face is EXACTLY HALF the shear area of a square key, so the same 10,000 N doubles the stress on the crushing face. For a square key, bearing almost always knocks first.' },
    { kind: 'para', text: 'Now the allowables — declared, as every allowable in this book is declared — for a mild-steel key: tau_allow = 60 MPa in shear and sigma_b_allow = 100 MPa in bearing. The margins: n_shear = 60/11.904762 = 5.04 EXACT and n_bearing = 100/23.809524 = 4.2 EXACT. BEARING GOVERNS — 4.2 is the smaller margin, so the crushing face is the binding price. And read the two numbers against 5.1\u2019s shipped shaft margin (2.508481 by the fatigue locus): the key carries MORE margin than the shaft it sits in. That is not waste; it is the correct hierarchy — the shaft is the expensive, hard-to-replace member, so the cheap key must never be the weak link by accident. The key\u2019s arithmetic PROVES the hierarchy instead of hoping for it.' },
    { kind: 'figure', caption: 'The two failure planes — the 840 mm² shear seam at 11.904762 MPa and the 420 mm² bearing face at 23.809524 MPa', svg: mdRF2() },
    { kind: 'derivation', title: 'The capacity ladder, derived once', statement: 'Read the same arithmetic backwards: the largest torque whose governing stress stays inside its allowable is the capacity.', steps: [
      { label: 'shear capacity', explanation: 'the shear plane carries F = tau_allow*w*L, and that force is 2T/d, so T_shear = tau_allow*w*L*d/2: the width, the length, the radius arm — every key dimension earning torque.' },
      { label: 'bearing capacity', explanation: 'the bearing face carries F = sigma_b_allow*(t/2)*L, so T_bearing = sigma_b_allow*(t/2)*L*d/2 — the half-depth face priced at the same radius arm.' },
      { label: 'the governing read', explanation: 'the capacity of the key is the SMALLER of the two — a chain is only as strong as its weakest plane, and for a square key the arithmetic predicts bearing governs (half the area against a 60/100 allowable ratio).' },
      { label: 'our numbers', explanation: 'T_shear = 60*12*70*20 = 1,008,000 N·mm = 1008 N·m and T_bearing = 100*6*70*20 = 840,000 N·mm = 840 N·m — bearing governs, and the margin against OUR 200 N·m is 840/200 = 4.2 EXACT, the same 4.2 the forward walk gave.' },
    ], result: 'Capacity 840 N·m governed by bearing — the same 4.2 margin read forwards as stresses and backwards as torque. The ladder is one arithmetic walked both ways.' },
    { kind: 'example', title: 'The capacity walk in one pass — forwards and backwards agree', steps: [
      'Sol. Forwards: F = 2T/d = 2*200,000/40 = 10,000 N EXACT.',
      'Now, the stresses: tau = 10,000/840 = 11.904762 MPa against 60 (n = 5.04 EXACT); sigma_b = 10,000/420 = 23.809524 MPa against 100 (n = 4.2 EXACT).',
      'So, bearing governs — 4.2 under 5.04.',
      'Backwards: T_shear = 60*12*70*20 = 1008 N·m; T_bearing = 100*6*70*20 = 840 N·m — the capacity is 840 N·m, and 840/200 = 4.2 EXACT again.',
      'Hence the two walks are one arithmetic: whichever direction you read it, the margin is 4.2 and the governing plane is the bearing face.',
      '∴ Capacity 840 N·m, governed by bearing, n = 4.2 EXACT both ways.',
    ], answer: 'The key carries 840 N·m — bearing-governed — a 4.2 EXACT margin over OUR 200 N·m, consistent forwards and backwards.' },
    { kind: 'heading', text: 'How long must it be? The required-length walk' },
    { kind: 'para', text: 'Flip the question a designer actually asks: not what does THIS key carry, but how LONG must a key be to carry the torque with a chosen margin. Invert the capacity forms for L. From shear: L = 2T/(tau_allow*w*d) = 400,000/(60*12*40) = 13.888889 mm. From bearing: L = 2T/(sigma_b_allow*(t/2)*d) = 400,000/(100*6*40) = 16.666667 mm — bearing demands the longer key again, the same hierarchy wearing the length question. OUR shipped key is 70 mm long: it clears the bearing requirement by more than four times, and that surplus is the honest margin the ladder of hub lengths hands you — hub length near 1.5d on a 40 mm shaft is a natural 60-70 mm band, and the key follows the hub, not the other way around, and the walk’s honest job is to prove that the convention holds at OUR torque rather than at somebody else’s.' },
    { kind: 'para', text: 'The assembly sequence closes the length question with hands rather than formulas, and it is worth thirty seconds of respect. The key drops into the shaft slot first, seated with a soft drift and a tap; the hub slides over, its broached seat riding the key\u2019s exposed half; a firm push beds both faces together. Everything the arithmetic priced — the 10,000 N surface force, the 840 and 420 mm² areas, the 5.04 and 4.2 margins — happens through that contact, cold and quiet. When a hub fights the slide, the honest fitter checks the key\u2019s side fit and the burr at the slot ends before reaching for a bigger hammer; a peened burr is the classic thief of the 4.2 margin the drawing promised. Disassembly runs the same film in reverse — drift punch on the key\u2019s exposed end, hub eased off, key lifted — the whole drama priced above, performed in under a minute at the bench. That is the payoff of choosing cheap sacrificial stock: strength on paper and grace in the hands, both at once.' },
    { kind: 'para', text: 'And now the sentence that surprises every newcomer, and it is the deepest fact in the lesson: in practice the arithmetic almost never BINDS. Keys are chosen by the shaft diameter\u2019s band (a 12x12 key serves the 38-44 mm band OUR 40 mm sits in) and cut to the hub\u2019s length — and the walk above then PROVES the choice carries margin instead of guessing it. The tables are condensed history: decades of shops discovered the key that never breaks is the key the shaft\u2019s own band suggests. The arithmetic is how you verify the history against YOUR torque, YOUR allowable, YOUR geometry — the chapter\u2019s whole discipline in one sentence: prove the convention, never trust it blindly.' },
    { kind: 'figure', caption: 'The length walk — shear asks 13.888889 mm, bearing asks 16.666667 mm, and the 70 mm key clears both', svg: mdRF3() },
    { kind: 'heading', text: 'The flat key\u2019s honest price' },
    { kind: 'para', text: 'Why would anyone choose a FLAT key — 12 wide but only 8 tall? Because the keyway slot cut into the shaft is shallower, and a shallower slot is a gentler notch: less metal removed, smaller stress concentration on a shaft that may be thin or already crowded with features. The price is exact and the arithmetic makes no friends: the bearing face drops from (12/2)*70 = 420 to (8/2)*70 = 280 mm², so the bearing capacity falls to 100*4*70*20 = 560,000 N·mm = 560 N·m — EXACTLY 2/3 of the square key\u2019s 840. The depth ratio IS the capacity ratio on the same allowables: the flat key pays precisely one third of its capacity to buy one shallower slot. Whether that trade is wise depends on the shaft: on a chunky 40 mm drive with margin to spare (OUR case — n 4.2 becomes 2.8, still generous), the flat key is thrift; on a shaft near its fatigue limit, the shallower notch is the whole argument.' },
    { kind: 'figure', caption: 'The flat-key price — the shallow 8 mm face pays exactly one third: 840 to 560 N·m', svg: mdRF4() },
    { kind: 'heading', text: 'Splines: many keys as one' },
    { kind: 'para', text: 'When the torque grows, the shaft shrinks relative to it, or the hub must SLIDE along the shaft — the key\u2019s single pair of faces stops being the right tool. The SPLINE is the answer: keys machined integral with the shaft, many teeth around the circumference, engaging matching grooves in the hub. OUR register: 8 straight-sided splines, effective height h = 4 mm, effective length L_s = 60 mm, mean radius r_m = 21 mm, and an allowable tau = 15 MPa declared — splines ride LOWER than keys (60 became 15) because spline faces are case-hardened, often sliding under load, and cannot be inspected as easily as one fat key.' },
    { kind: 'para', text: 'Price it the same way, shared over the faces. Per-face force: F_face = T/(N*r_m) = 200,000/(8*21) = 1190.476 N. Face area h*L_s = 4*60 = 240 mm², so tau_face = 1190.476/240 = 4.960317 MPa and the margin is 15/4.960317 = 3.024 EXACT. Capacity: T = tau_allow*N*h*L_s*r_m = 15*8*4*60*21 = 604,800 N·mm = 604.8 N·m — 0.72 of the square key\u2019s 840, the honest price of shallower faces. So why pay it? Two honest differences the capacity number cannot show. First, the SHARE: a key concentrates the whole story on TWO faces; a spline spreads it over SIXTEEN (8 teeth, two faces each) — local wear, fretting and misfit all divide by sixteen. Second, the SLIDE: a key FORBIDS axial motion by design; a spline INVITES it — the sliding gear\u2019s home, the clutch hub\u2019s travel. Keys grip one position; splines grip a whole path — and the 3.024 EXACT margin says the sixteen-face grip carries OUR torque with room to spare while it does it.' },
    { kind: 'para', text: 'The key family has two more common faces worth naming before the splines, because real drawings carry them. The WOODRUFF key is a half-moon disc sunk in a semicircular pocket: it tilts to meet a slightly misaligned hub and is at home on tapered shaft ends — the price is the DEEPEST slot of the family, the worst notch per unit of capacity, which is exactly why OUR walk stays with square and flat stock. The GIB-HEAD key is a square or flat key grown a head, paired with a slight taper on the seating faces so tightening the hub drives the grip home — the head exists purely for the puller that extracts it. Both are the same arithmetic wearing different clothes: surface force, two areas, two allowables. The lesson\u2019s walk transfers unchanged; only the geometry feeding it changes.' },
    { kind: 'para', text: 'And the splines themselves come in two dialects. OUR register is STRAIGHT-SIDED: flat faces, priced face-by-face as above, the workhorse of sliding hubs. The INVOLUTE spline is gear-teethed: curved flanks whose contact rolls under relative motion and shares load progressively around the circumference, which is why heavy-duty and high-speed pairs choose it — the same share-and-slide virtues, refined. The honest note for the learner: an involute spline\u2019s exact capacity walk needs its own tooth arithmetic (the Lewis ideas the gears chapter will build), so OUR 604.8 N·m register prices the straight-sided form and NAMES the involute upgrade rather than faking its numbers.' },
    { kind: 'figure', caption: 'The share — two faces carry a key\u2019s world; sixteen faces carry a spline\u2019s', svg: mdRF5() },
    { kind: 'figure', caption: 'The decision map — torque class down the side, axial-motion need across the top: the band chooses square, flat, Woodruff or spline honestly', svg: mdRF6() },
    { kind: 'para', text: 'One more honesty line closes the seat, and it belongs to manufacturing. Everything priced above assumed the keys and splines CONCENTRIC and FULL-CONTACT: the hub running true on its grip, every face sharing its appointed share. Reality grades that assumption — a bored-and-broached hub on a milled shaft sits within a few hundredths of a millimetre, faces touch progressively as the first turn beds them in, and the sliding spline\u2019s faces wear from full share to uneven share across years of duty. The margins bought above (4.2, 3.024) are exactly the budget that absorbs that bedding-in — which is the deep reason the hierarchy of the last section wants MORE margin on the grip than on the shaft: the grip\u2019s margin is not idle safety, it is the wear-and-bedding allowance the joint will actually spend. Price it, ship it, and inspect it at service — the key is the cheapest inspection in the machine, and its margin the cheapest insurance.' },
    { kind: 'para', text: 'The torque path deserves one closing look, because it strings every element of the chapter into a single chain. Follow the power: the motor shaft carries torque through ITS key into the coupling half; the coupling (whatever family the machine chose) crosses the joint; the driven-side coupling half hands the torque to the driven shaft through the driven key; and each shaft spends the torque at its own mounted parts through their own keys. The 5.2 arithmetic appears at EVERY key in that chain, and the share logic of the coupling appears at every bolt circle. One force, one arm, one lesson wearing several hats — which is exactly why the chapter taught the surface force once and reused it everywhere: the discipline is not memorizing formulas, it is recognizing the same force-at-an-arm walk under different costumes and pricing each costume\u2019s weakest plane — the seam, the face, the spline flank, the bolt shank: four costumes, one discipline, and the same honest demand at every one of them: name the weakest plane before you sign the drawing.' },
    { kind: 'callout', tone: 'insight', title: 'The honest hierarchy of the joint', text: 'The shaft sized in 5.1 at margin 2.508481 (fatigue-governed), the key at 4.2 (bearing-governed), the spline at 3.02 (face-governed at the lower allowable): the margins DECREASE as the elements get cheaper and more replaceable — and that ordering is designed, not lucky. The wear item may wear; the shaft must not. In five-year-old words: the expensive bone is protected by the cheap pads around it, and each pad\u2019s margin proves the protection.', },
    { kind: 'callout', tone: 'warn', title: 'The two classic blunders', text: 'Blunder one: sizing the key by feel — a bigger key for safety. A bigger key cuts a BIGGER slot: the Kf the shaft paid in 5.1 grows with the key, so over-keying the joint weakens the very member it protects. The band and the hub length choose the key; the arithmetic proves them. Blunder two: forgetting the TWO failure modes and pricing only shear. The bearing face of a square key is half the area — the crushing check is the binding one more often than not, and a key verified in shear alone is a key only half-verified.', },
    { kind: 'quiz', title: 'Check yourself — seat 5.2', items: [
      { q: 'Why does the pricing force use F = 2T/d rather than T/d?',
        options: ['to make the numbers larger', 'because two keys always share the load', 'because the hub doubles the torque', 'because shear needs twice the force of bearing', 'because the key sits at the surface, whose arm is the radius d/2 — so F = T/(d/2) = 2T/d'],
        answer: 4,
        explain: 'Torque is force times arm, and the key is pressed by the shaft SURFACE, whose arm is the radius d/2. Inverting gives F = 2T/d — for OUR shaft 2*200,000/40 = 10,000 N EXACT. No doubling fudge: it is just the radius arm written honestly.' },
      { q: 'OUR square key: shear margin 5.04 EXACT, bearing margin 4.2 EXACT. Which governs, and what structural accident makes it so?',
        options: ['shear — the seam is longer', 'neither — they tie by symmetry', 'bearing — the projected face is exactly half the shear area of a square key', 'shear — steel is weaker in shear', 'bearing — the hub is cast iron'],
        answer: 2,
        explain: 'A square key seated half in the shaft presents (t/2)*L to the hub against w*L on the seam — for a square key that is EXACTLY half the area, so the same 10,000 N doubles the bearing stress. 23.809524 against 100 gives 4.2, under shear\u2019s 5.04: bearing governs.' },
      { q: 'The flat 12x8 key costs exactly how much capacity on OUR register, and what does it buy?',
        options: ['one third (840 to 560 N·m) — and a shallower, gentler slot in the shaft', 'one half — and a lighter key', 'nothing — flat and square keys are interchangeable', 'two thirds — and a shorter hub', 'one quarter — and a cheaper key'],
        answer: 0,
        explain: 'The bearing face drops from (12/2)*70 = 420 to (8/2)*70 = 280 mm², so capacity falls from 840 to 560 N·m — EXACTLY 2/3. The purchase is the shallower shaft slot: less metal removed and a smaller stress concentration where the shaft may be near its fatigue budget.' },
      { q: 'The spline\u2019s capacity (604.8 N·m) is BELOW the square key\u2019s (840 N·m). Why choose the spline anyway?',
        options: ['because the load shares over sixteen faces and the hub can SLIDE axially along the shaft', 'because splines are cheaper to cut', 'because splines run cooler', 'because splines never need lubrication', 'because keys are obsolete'],
        answer: 0,
        explain: 'The capacity read is per-face at a deliberately lower allowable (15 vs 60 MPa — hardened, sliding faces). What the number hides: sixteen loaded faces divide local wear and misfit by sixteen, and the spline is the only grip that PERMITS axial motion — the sliding gear\u2019s home. Keys grip a position; splines grip a path.' },
      { q: 'OUR shipped margins run 2.508481 (shaft, fatigue) then 4.2 (key) then 3.024 (spline faces). What is the honest reading of that ordering?',
        options: ['an accident of the arithmetic', 'evidence the shaft is overdesigned', 'proof the allowables are wrong', 'designed hierarchy: the expensive, hard-to-replace member carries the tightest margin; cheap replaceable items carry more', 'evidence the key should be flat'],
        answer: 3,
        explain: 'The margin ordering is the design intent: the shaft is fatigue-governed at 2.51 because it is the member you cannot swap; the key at 4.2 and the spline faces at 3.02 are sized by band and proven by arithmetic to NEVER be the accidental weak link. The wear item may wear; the bone must not.' },
    ] },
    { kind: 'exercises', title: 'Practice — seat 5.2', sets: [
      { level: 'L1', questions: [
        { q: 'Name the two failure modes of a key and say where each stress lives.',
          solution: [
            'Sol. The key fails two ways: sheared across its mid-height seam, or crushed on its projected face against the hub.',
            'Now, the seam area is w*L (width by length); the bearing face is (t/2)*L (half-depth by length).',
            'So, shear stress rides the seam; bearing (crushing) stress rides the face pressed into the hub.',
            'Hence every key calculation is these two areas against the same surface force — nothing else enters.',
            '∴ Shear on the w*L seam, bearing on the (t/2)*L face.',
          ], answer: 'Shear on the w*L mid-height seam; bearing (crushing) on the (t/2)*L projected face against the hub.' },
        { q: 'Compute the surface force on OUR key: T = 200,000 N·mm on the 40 mm shaft.',
          solution: [
            'Sol. The key is pressed at the shaft surface, so the arm is the radius: F = 2T/d.',
            'Now, F = 2*200,000/40.',
            'So, F = 10,000 N EXACT.',
            'Hence a modest 200 N·m presses the key with ten thousand newtons — keys work hard, which is why the notch they cut matters to the shaft.',
            '∴ F = 10,000 N EXACT.',
          ], answer: 'F = 2T/d = 10,000 N EXACT — the surface force at the radius arm.' },
        { q: 'Why does 5.1\u2019s Kf = 1.5 belong partly to THIS lesson?',
          solution: [
            'Sol. The Kf the shaft was sized with prices the notches at its critical element.',
            'Now, the dominant notch beside the gear is the end-milled keyway itself: the Kt band for an end-milled keyway sits near 2.0-2.14.',
            'So, with notch sensitivity q near 0.75, Kf = 1 + q*(Kt − 1) lands in the 1.5 band.',
            'Hence the keyway cut for THIS lesson\u2019s key is the notch the shaft ALREADY paid for — the two seats are one story, and the material note belongs here too: the key itself stays mild steel, the sacrificial standard, because replaceability is its job description.',
            '∴ The keyway is the notch behind 5.1\u2019s Kf = 1.5.',
          ], answer: 'The end-milled keyway (Kt band 2.0-2.14, q near 0.75) is the notch priced into Kf = 1.5 — the shaft and the key share one story.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Price the shear stress and margin on OUR 12x12x70 key.',
          solution: [
            'Sol. A_shear = w*L = 12*70 = 840 mm² EXACT.',
            'Now, tau = F/A = 10,000/840 = 11.904762 MPa.',
            'So, the margin is n = 60/11.904762 = 5.04 EXACT against the declared allowable.',
            'Hence the seam carries more than five-fold cover — comfortable, and about to lose to bearing.',
            '∴ tau = 11.904762 MPa, n_shear = 5.04 EXACT.',
          ], answer: 'tau = 10,000/840 = 11.904762 MPa; n_shear = 60/11.904762 = 5.04 EXACT.' },
        { q: 'Price the bearing stress and margin on the same key, and name the governing mode.',
          solution: [
            'Sol. A_bearing = (t/2)*L = 6*70 = 420 mm² EXACT.',
            'Now, sigma_b = 10,000/420 = 23.809524 MPa against the declared 100.',
            'So, n_bearing = 100/23.809524 = 4.2 EXACT.',
            'Hence bearing governs (4.2 under shear\u2019s 5.04) — the halved area of a square key doubles the crushing stress.',
            '∴ sigma_b = 23.809524 MPa, n_bearing = 4.2 EXACT — bearing governs.',
          ], answer: 'sigma_b = 23.809524 MPa, n_bearing = 4.2 EXACT — the bearing face governs the key.', figures: [{ caption: 'The two margins side by side: the seam at 5.04, the face at 4.2 — the face is the binding price', svg: mdRS1() }] },
        { q: 'A square key and a flat key carry the same F. Explain in one sentence why the square\u2019s bearing stress is exactly double the flat\u2019s on OUR depths (12 vs 8).',
          solution: [
            'Sol. Bearing stress is F over (t/2)*L.',
            'Now, the square presents (12/2) = 6 of depth; the flat presents (8/2) = 4 — hmm, read the ratio honestly: 6/4 = 1.5, NOT 2.',
            'So, on OUR depths the flat\u2019s bearing stress is 1.5 times the square\u2019s — and its CAPACITY is 2/3 of the square\u2019s, which is where the exact 2/3 lives.',
            'Hence the honest sentence: stress scales as 1/depth, capacity scales with depth, and OUR depths give 6/4 = 1.5 in stress, 4/6 = 2/3 in capacity.',
            '∴ The exact ratio lives in the CAPACITY (2/3); the stress ratio on OUR depths is 1.5.',
          ], answer: 'Bearing stress scales as 1/(t/2): 6/4 = 1.5 on OUR depths; the famous exact 2/3 is the CAPACITY ratio 560/840.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Give the shear and bearing capacities of OUR key and name the governing one.',
          solution: [
            'Sol. T_shear = tau_allow*w*L*d/2 = 60*12*70*20.',
            'Now, that is 1,008,000 N·mm = 1008 N·m.',
            'So, T_bearing = sigma_b_allow*(t/2)*L*d/2 = 100*6*70*20 = 840,000 N·mm = 840 N·m.',
            'Hence the capacity is the SMALLER: 840 N·m, bearing-governed — consistent with the forward margin of 4.2 EXACT.',
            '∴ 1008 N·m shear, 840 N·m bearing — the key carries 840 N·m.',
          ], answer: 'Shear capacity 1008 N·m, bearing capacity 840 N·m — the key is bearing-governed at 840 N·m.' },
        { q: 'How long must a key be to carry OUR 200 N·m? Walk both modes.',
          solution: [
            'Sol. Invert the capacities for L: L = 2T/(tau_allow*w*d) and L = 2T/(sigma_b_allow*(t/2)*d).',
            'Now, L_shear = 400,000/(60*12*40) = 13.888889 mm.',
            'So, L_bearing = 400,000/(100*6*40) = 16.666667 mm — bearing again demands the longer key.',
            'Hence the honest minimum is about 16.7 mm, and the shipped 70 mm clears it four-fold — the hub length, not the stress, chose 70.',
            '∴ L_shear 13.888889, L_bearing 16.666667 — the 70 mm key clears both.',
          ], answer: 'Shear asks 13.888889 mm, bearing 16.666667 mm — the 70 mm key clears both with four-fold room.' },
        { q: 'The hub length on a 40 mm shaft lands near 60-70 mm. Why does the key FOLLOW the hub rather than the reverse?',
          solution: [
            'Sol. The hub exists to carry its own bending and bearing duties on the shaft; the key lives inside the hub\u2019s length.',
            'Now, a key longer than the hub is dead steel — no face to press against; a key shorter than the hub wastes capacity the hub already offers.',
            'So, practice seats key length to hub length (the 1.5d band), and the arithmetic PROVES the margin (4.2 EXACT on OUR walk).',
            'Hence the convention is verified, not obeyed blindly — the chapter\u2019s discipline in one sentence.',
            '∴ The key follows the hub; the arithmetic proves the convention\u2019s margin.',
          ], answer: 'The key follows the hub\u2019s 1.5d band; the walk proves the convention carries n = 4.2 instead of trusting it blindly.' },
      ] },
      { level: 'L4', questions: [
        { q: 'OUR spline register: 8 splines, h = 4, L_s = 60, r_m = 21, tau_allow = 15. Compute the per-face force and face stress at T = 200,000 N·mm.',
          solution: [
            'Sol. The torque acts on the mean-radius arm shared by the teeth: F_face = T/(N*r_m).',
            'Now, F_face = 200,000/(8*21) = 1190.476 N.',
            'So, the face area is h*L_s = 4*60 = 240 mm² and tau_face = 1190.476/240 = 4.960317 MPa.',
            'Hence the margin is 15/4.960317 = 3.024 EXACT — comfortable at the deliberately low spline allowable.',
            '∴ F_face = 1190.476 N, tau_face = 4.960317 MPa, n = 3.024 EXACT.',
          ], answer: 'F_face = 1190.476 N on 240 mm²: tau_face = 4.960317 MPa, n = 3.024 EXACT.', figures: [{ caption: 'The spline share: eight teeth, sixteen faces, each face carrying 1190.476 N at 4.960317 MPa', svg: mdRS2() }] },
        { q: 'Compute the spline\u2019s torque capacity and its ratio against the square key\u2019s 840 N·m.',
          solution: [
            'Sol. Capacity = tau_allow*N*h*L_s*r_m = 15*8*4*60*21.',
            'Now, that product is 604,800 N·mm = 604.8 N·m.',
            'So, the ratio is 604.8/840 = 0.72.',
            'Hence the spline carries LESS per length than the fat square key — shallower faces at a lower allowable — and pays for it with share and slide; the involute dialect refines both virtues further, named here and priced when the gears chapter builds the tooth arithmetic.',
            '∴ Capacity 604.8 N·m, exactly 0.72 of the key\u2019s 840.',
          ], answer: '604.8 N·m — 0.72 of the square key\u2019s capacity, the honest price of shallower faces.' },
        { q: 'A colleague proposes the flat 12x8 key for OUR 40 mm shaft to reduce the keyway notch. What is the honest trade?',
          solution: [
            'Sol. The flat key cuts a shallower slot: less metal removed, a gentler notch on the shaft.',
            'Now, the price: bearing capacity 100*4*70*20 = 560,000 N·mm = 560 N·m against the square\u2019s 840.',
            'So, the margin falls from 4.2 EXACT to 560/200 = 2.8 — still generous against OUR torque.',
            'Hence on OUR chunky 40 mm shaft the trade is thrift; on a shaft near its fatigue limit the shallower notch is the whole argument — read Kf before choosing.',
            '∴ 560 N·m at n = 2.8: an honest trade of one third of the capacity for a gentler shaft notch.',
          ], answer: 'Capacity 560 N·m (margin 2.8, still generous) bought for a shallower, gentler shaft slot — wise on crowded shafts.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A hub must SLIDE along the shaft during operation. Which grip do you specify and why — and what does the arithmetic say about its margin on OUR register?',
          solution: [
            'Sol. A key forbids axial motion by design; the spline is the grip that permits slide.',
            'Now, specify the 8-spline register: F_face = 1190.476 N per face, tau_face = 4.960317 MPa against the 15 allowable.',
            'So, n = 3.024 EXACT — and under repeated slide, the wear budget (not the static margin) will govern in service.',
            'Hence the specification is honest about both: capacity 604.8 N·m proven, and the sliding duty named as the wear driver.',
            '∴ The spline, n = 3.024 EXACT static, with slide duty named as the wear budget\u2019s owner.',
          ], answer: 'The 8-spline: n = 3.024 EXACT on the static walk, capacity 604.8 N·m — and slide duty owns the wear budget in service.' },
        { q: 'Compose the hierarchy sentence for OUR joint: shaft 2.508481 (fatigue), key 4.2 (bearing), spline 3.024 (faces). Why is DECREASING margin toward cheaper items correct design, not sloppiness?',
          solution: [
            'Sol. The margins sit on members of different replaceability and cost.',
            'Now, the shaft is forged, machined, mounted — swapping it is a teardown; the key is a 12x12 bar cut to length; spline faces are already the wear surface.',
            'So, the design keeps the expensive member\u2019s margin tight (2.508481, fatigue-governed) and gives the cheap, replaceable items MORE margin (4.2, 3.024) so they are never the accidental weak link.',
            'Hence decreasing margin toward cheaper items is the hierarchy working: the wear item may wear; the bone must not.',
            '∴ The ordering is designed protection — margins fall as replaceability rises.',
          ], answer: 'Margins fall as replaceability rises: the shaft at 2.508481 is the protected member; the key at 4.2 and spline at 3.024 are the proven, sacrificial grips.' },
      ] },
      { level: 'L6', questions: [
        { q: 'A 45 mm shaft (next band up) carries 250 N·m. Its 14x9 flat key (band 44-50) with an 80 mm length: walk the bearing capacity with OUR allowables and say whether the hierarchy holds.',
          solution: [
            'Sol. Surface force: F = 2T/d = 2*250,000/45 = 11,111.111 N.',
            'Now, bearing face: (9/2)*80 = 360 mm², so sigma_b = 11,111.111/360 = 30.864198 MPa against 100.',
            'So, n_bearing = 100/30.864198 = 3.24 — and the shear seam: 14*80 = 1120 mm², tau = 11,111.111/1120 = 9.920635 MPa, n = 6.04.',
            'Hence bearing governs again (3.24 under 6.04) — the flat key\u2019s shallow face is still the binding plane, and the margin sits between the shaft\u2019s fatigue margin and the key\u2019s square-key cousin, the hierarchy intact.',
            '∴ n_bearing = 3.24, n_shear = 6.04 — bearing governs; the hierarchy holds.',
          ], answer: 'n_bearing = 3.24, n_shear = 6.04: bearing governs the flat key again — the designed hierarchy survives the band change.' },
      ] },
    ],
  },
  ],
}

// ------------------------------------------------------------------
// body figures (hoisted declarations)
// ------------------------------------------------------------------
function mdRF6(): string {
  const g: string[] = []
  const x0 = 90, y0 = 196, w = 440, h = 130
  g.push(mdRRect(30, 26, 540, 224, c822.cream, c822.sep, 1.5, 8))
  g.push(mdRArrow(x0, y0, x0, y0 - h - 10, c822.mid, 1.6))
  g.push(mdRArrow(x0, y0, x0 + w + 10, y0, c822.mid, 1.6))
  g.push(mdRHalo(x0 - 14, y0 - h - 14, 'axial motion needed', 10.5, c822.mid, 'start'))
  g.push(mdRHalo(x0 + w, y0 + 4, 'torque class', 10.5, c822.mid, 'end'))
  g.push(mdRHalo(x0 + 70, y0 - 34, 'square key', 11, c822.tealInk, 'middle', '700'))
  g.push(mdRHalo(x0 + 70, y0 - 50, 'the band default', 9.5, c822.mid))
  g.push(mdRHalo(x0 + 350, y0 - 34, 'SPLINE', 11, c822.tealInk, 'middle', '700'))
  g.push(mdRHalo(x0 + 350, y0 - 50, 'grip a whole path', 9.5, c822.mid))
  g.push(mdRHalo(x0 + 70, y0 - 104, 'flat / Woodruff', 11, c822.amber, 'middle', '700'))
  g.push(mdRHalo(x0 + 70, y0 - 120, 'crowded thin shafts', 9.5, c822.mid))
  g.push(mdRHalo(x0 + 350, y0 - 104, 'involute spline', 11, c822.amber, 'middle', '700'))
  g.push(mdRHalo(x0 + 350, y0 - 120, 'heavy duty in motion', 9.5, c822.mid))
  g.push(mdRTxt(300, 238, 'the band chooses the candidate; the arithmetic of this lesson signs it', 10, c822.mid))
  return mdRSvg(600, 250, 'The key-versus-spline decision map: torque class against axial-motion need, with square, flat, Woodruff and spline families placed', g.join(''))
}

function mdRF1(): string {
  const g: string[] = []
  const cx = 300, cy = 120, R = 62
  g.push(mdRCirc(cx, cy, R, c822.cream, c822.teal, 2.4))
  g.push(mdRCirc(cx, cy, 10, c822.panel, c822.sep, 1.4))
  // the key slot at the top of the shaft, hub face pressing right
  g.push(mdRRect(cx - 18, cy - R - 7, 36, 14, c822.amber, c822.rust, 1.8))
  g.push(mdRRect(cx - 40, cy - R - 30, 80, 22, c822.panel, c822.sep, 1.6, 3))
  g.push(mdRHalo(cx, cy - R - 40, 'hub face presses the key\u2019s side', 10, c822.rust))
  g.push(mdRArrow(cx + R, cy, cx + R + 52, cy, c822.rust, 2.4))
  g.push(mdRHalo(cx + R + 56, cy + 4, 'F = 2T/d = 10,000 N', 11, c822.rust, 'start', '700'))
  g.push(mdRLine(cx, cy, cx + R, cy, c822.mid, 1.6, '4 3'))
  g.push(mdRHalo(cx + 34, cy - 10, 'radius d/2', 10, c822.mid, 'start'))
  g.push(mdRArrow(cx + 30, cy + 40, cx + 60, cy + 66, c822.amber, 1.8))
  g.push(mdRHalo(cx + 64, cy + 72, 'T = 200,000 N·mm twists', 10, c822.amber, 'start'))
  g.push(mdRTxt(cx, cy + R + 26, 'the key lives at the skin: the arm is the radius, so the force is 2T/d', 10, c822.mid))
  return mdRSvg(600, 230, 'The key at the shaft surface: the torque acting at the radius arm d/2 presses the key sideways with force 2T/d', g.join(''))
}

function mdRF2(): string {
  const g: string[] = []
  // key cross-section with the two planes
  g.push(mdRRect(60, 60, 90, 90, c822.amber, c822.rust, 2))
  g.push(mdRLine(60, 105, 150, 105, c822.red, 2.6))
  g.push(mdRHalo(196, 96, 'shear seam w*L = 840 mm²', 11, c822.red, 'start'))
  g.push(mdRHalo(338, 112, 'tau = 11.904762 MPa vs 60 → n 5.04', 10.5, c822.ink, 'end'))
  g.push(mdRRect(60, 58, 90, 5, c822.teal, c822.teal, 1.4))
  g.push(mdRHalo(196, 160, 'bearing face (t/2)*L = 420 mm²', 11, c822.teal, 'start'))
  g.push(mdRHalo(196, 176, 'sigma_b = 23.809524 MPa vs 100 → n 4.2', 10.5, c822.tealInk, 'start'))
  g.push(mdRHalo(196, 200, 'half the area — the face governs', 11, c822.rust, 'start', '700'))
  g.push(mdRRect(360, 60, 180, 90, c822.panel, c822.sep, 1.5, 6))
  g.push(mdRRect(385, 66, 130, 20, c822.teal, c822.teal, 1.6))
  g.push(mdRRect(385, 124, 130, 20, c822.teal, c822.teal, 1.6))
  g.push(mdRHalo(450, 110, 'margins: 5.04 vs 4.2', 11, c822.ink, 'middle', '700'))
  g.push(mdRTxt(300, 216, 'the square key sits half in the shaft — only the upper half presses the hub', 10, c822.mid))
  return mdRSvg(600, 240, 'The key cross-section with the shear seam at 840 square millimetres and the bearing face at 420 square millimetres and their margins', g.join(''))
}

function mdRF3(): string {
  const g: string[] = []
  const y0 = 190
  g.push(mdRLine(40, y0, 560, y0, c822.sep, 1.6))
  const bars: [number, number, string, string][] = [
    [110, 13.888889, '13.89', 'shear asks'], [250, 16.666667, '16.67', 'bearing asks'], [420, 70, '70', 'shipped'],
  ]
  for (const [x, v, lbl, name] of bars) {
    const hh = Math.min(v * 2.2, 118)
    const ship = x === 420
    g.push(mdRRect(x - 26, y0 - hh, 52, hh, ship ? c822.teal : c822.panel, ship ? c822.teal : c822.sep, ship ? 2.2 : 1.5))
    g.push(mdRHalo(x, y0 - hh - 9, lbl, 10.5, ship ? c822.tealInk : c822.ink, 'middle', '700'))
    g.push(mdRTxt(x, y0 + 16, name, 10, c822.mid))
  }
  g.push(mdRHalo(420, y0 - 118 - 24, 'clears both four-fold', 10.5, c822.tealInk))
  g.push(mdRTxt(300, 226, 'the hub\u2019s 1.5d band chose 70 mm — the walk proves the margin, not the reverse', 10, c822.mid))
  return mdRSvg(600, 250, 'The required lengths: shear asks 13.89 millimetres, bearing asks 16.67, the shipped key is 70', g.join(''))
}

function mdRF4(): string {
  const g: string[] = []
  const y0 = 180
  g.push(mdRLine(40, y0, 560, y0, c822.sep, 1.6))
  const bars: [number, number, string, string][] = [[140, 840, '840', 'square 12x12'], [420, 560, '560', 'flat 12x8']]
  for (const [x, v, lbl, name] of bars) {
    const hh = (v / 900) * 120
    const sq = x === 140
    g.push(mdRRect(x - 34, y0 - hh, 68, hh, sq ? c822.teal : c822.amber, sq ? c822.teal : c822.amber, 2))
    g.push(mdRHalo(x, y0 - hh - 9, lbl + ' N·m', 11, sq ? c822.tealInk : c822.rust, 'middle', '700'))
    g.push(mdRTxt(x, y0 + 16, name, 10, c822.mid))
  }
  g.push(mdRArrow(232, 96, 330, 96, c822.rust, 2))
  g.push(mdRHalo(280, 84, 'pays exactly 2/3', 10.5, c822.rust))
  g.push(mdRTxt(300, 226, 'the depth ratio IS the capacity ratio: 4/6 — the shallow slot\u2019s honest price', 10, c822.mid))
  return mdRSvg(600, 250, 'The flat-key price: the square key carries 840 newton-metres, the flat 560 — exactly two thirds', g.join(''))
}

function mdRF5(): string {
  const g: string[] = []
  g.push(mdRRect(30, 46, 250, 140, c822.cream, c822.sep, 1.5, 8))
  g.push(mdRHalo(155, 70, 'KEY: 2 loaded faces', 11.5, c822.ink, 'middle', '700'))
  g.push(mdRRect(120, 86, 70, 12, c822.amber, c822.rust, 1.6))
  g.push(mdRArrow(120, 100, 96, 100, c822.teal, 2))
  g.push(mdRArrow(190, 100, 214, 100, c822.teal, 2))
  g.push(mdRHalo(155, 128, 'no axial motion — ever', 10.5, c822.rust))
  g.push(mdRPill(155, 156, 'concentrates the story', 10, c822.mid))
  g.push(mdRRect(320, 46, 250, 140, c822.cream, c822.sep, 1.5, 8))
  g.push(mdRHalo(445, 70, 'SPLINE: 16 loaded faces', 11.5, c822.ink, 'middle', '700'))
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4
    g.push(mdRLine(445 + 22 * Math.cos(ang), 118 + 22 * Math.sin(ang), 445 + 40 * Math.cos(ang), 118 + 40 * Math.sin(ang), c822.teal, 2.6))
  }
  g.push(mdRCirc(445, 118, 14, c822.panel, c822.sep, 1.4))
  g.push(mdRHalo(445, 156, 'shares wear — invites axial slide', 10.5, c822.tealInk))
  g.push(mdRPill(445, 172, 'the sliding gear\u2019s home', 10, c822.mid))
  g.push(mdRTxt(300, 216, 'grip a position or grip a path — the two faces of the same job', 10, c822.mid))
  return mdRSvg(600, 240, 'The key with two loaded faces forbidding axial motion beside the spline with sixteen faces inviting slide', g.join(''))
}

// ------------------------------------------------------------------
// solution figures (exercises)
// ------------------------------------------------------------------
function mdRS1(): string {
  const g: string[] = []
  const y0 = 170
  g.push(mdRLine(40, y0, 560, y0, c822.sep, 1.6))
  const bars: [number, number, string, string][] = [[150, 5.04, '5.04', 'shear seam'], [420, 4.2, '4.2', 'bearing face']]
  for (const [x, v, lbl, name] of bars) {
    const hh = v * 18
    const gov = x === 420
    g.push(mdRRect(x - 30, y0 - hh, 60, hh, gov ? c822.teal : c822.panel, gov ? c822.teal : c822.sep, gov ? 2.2 : 1.5))
    g.push(mdRHalo(x, y0 - hh - 9, lbl, 11, gov ? c822.tealInk : c822.mid, 'middle', '700'))
    g.push(mdRTxt(x, y0 + 16, name, 10, c822.mid))
  }
  g.push(mdRHalo(420, y0 - 4.2 * 18 - 24, 'governs', 10.5, c822.rust))
  g.push(mdRTxt(300, 216, 'same 10,000 N on 840 and on 420 mm² — the halved area halves the margin', 10, c822.mid))
  return mdRSvg(600, 240, 'Solution figure: the shear margin 5.04 beside the governing bearing margin 4.2 on the same key', g.join(''))
}

function mdRS2(): string {
  const g: string[] = []
  g.push(mdRRect(40, 40, 520, 160, c822.cream, c822.sep, 1.5, 8))
  g.push(mdRCirc(300, 120, 66, c822.panel, c822.teal, 2.2))
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4
    g.push(mdRLine(300 + 44 * Math.cos(ang), 120 + 44 * Math.sin(ang), 300 + 66 * Math.cos(ang), 120 + 66 * Math.sin(ang), c822.teal, 3))
  }
  g.push(mdRCirc(300, 120, 20, c822.cream, c822.sep, 1.4))
  g.push(mdRHalo(300, 42, '8 teeth x 2 faces = 16 shares', 11, c822.ink, 'middle', '700'))
  g.push(mdRHalo(486, 96, 'per face: 1190.476 N', 10.5, c822.tealInk, 'middle'))
  g.push(mdRHalo(486, 116, 'on 240 mm² → 4.960317 MPa', 10.5, c822.tealInk, 'middle'))
  g.push(mdRHalo(486, 140, 'n = 3.024 EXACT', 11, c822.rust, 'middle', '700'))
  g.push(mdRTxt(300, 226, 'the torque divided by the mean-radius arm, then shared across all sixteen faces', 10, c822.mid))
  return mdRSvg(600, 250, 'Solution figure: the eight-spline register sharing the torque over sixteen faces at 1190.476 newtons each', g.join(''))
}

export default lessonMd502
