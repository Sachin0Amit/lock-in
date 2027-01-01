import type { Block, Lesson } from '../../../types'

// seat 5.3 (md503), ENG RUN 59 — machine-design ch.5, lesson 'Couplings and Their Honest
// Flexibility'. Orchestrator direct-write on the banked spec (spec-md503.md) after the
// swarm wave died empty (the degraded-gateway law, twelfth cycle — the direct-write
// fallback behind every seat, per the RUN 50-58 precedent). Born ELI5 (amendment 17): the
// voice of docs/project/ELI5_PEDAGOGY.md carries the whole seat — tiny sentences,
// home-first analogies, name-and-gloss, warm coach — while every formal anchor and every
// Cengage solution staircase stays (Sol. inline, Now,/So,/Hence, ∴ terminal line, no step
// numbers).
// REGISTER M23 (couplings, all OUR declared numbers):
//   OUR protected flange coupling on the 40-mm pair (the 5.1/5.2 thread) at
//   T 200000 N.mm: 4 bolts, shank 12 (M12), bolt circle D1 = 3d = 120; hub 2d = 80,
//   flange t_f = 0.5d = 20.
//   F per bolt = 2T/(n*D1) = 2*200000/(4*120) = 833.333 N EXACT-ish (engine 833.333).
//   A_bolt = pi/4*144 = 113.097; tau_bolt = 7.368284 MPa vs 40 declared: n 5.428672.
//   flange shear at the hub junction = 2T/(pi*d_h²*t_f) = 400000/(pi*6400*20) =
//   0.994718 MPa vs 25 declared (cast-iron band): n 25.132741 — chunk by design.
//   MUFF (sleeve): D = 2d = 80, L = 3.5d = 140: body shear 2T/(pi*D²*L) = 0.142103 —
//   the sleeve is chunk steel; the KEY inside is the working element.
//   BUSHED-PIN FLEXIBLE (same 4 pins, same 833.333): arm 30 -> M_pin = 25000 N.mm EXACT;
//   sigma = 32M/(pi*16³) = 62.169900 vs 80: n 1.286796; d_req = 32M/(pi*80) cube-rooted =
//   14.710137 -> the M16 shipped pin clears.
//   bush: projected 16 x 28 = 448: p = 833.333/448 = 1.860119 vs 2.0 declared:
//   n 1.0752 — THE BUSH GOVERNS: flexibility is paid in rubber.
//   misalignment taxonomy (declared OUR shop tolerances): rigid demands <= 0.05 mm
//   parallel and <= 0.05 degrees angular; flexible forgives <= 0.5 degrees, <= 1 mm
//   parallel, +/- 3 mm axial float.
// The real-book map: Shigley ch.16 'Clutches, Brakes, Couplings, and Flywheels'
//   (16.11 Miscellaneous Clutches and Couplings the flexible shelf, titles only);
//   Childs 7.3 shaft-shaft connection — couplings; Khurmi & Gupta the muff/flange/
//   flexible-bush coupling unit. No book numbers reproduced.
// All numbers ride scripts/pin_check_md5.py (92/92 green at engine truth).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing are
// OURS; no book figure or book example appears here.

// ------------------------------------------------------------------
// helper family mdS — palette c832, font f832 (seat 5.3 only)
// ------------------------------------------------------------------
const c832 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#92400e', rust: '#9a3412', red: '#b91c1c', green: '#166534', panel: '#e9ede8', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }
const f832 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mdSSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + (Array.isArray(body) ? body.join('') : body) + '</svg>'
const mdSTxt = (x: number, y: number, s: string, size = 13, color = c832.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f832 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'
const mdSLine = (x1: number, y1: number, x2: number, y2: number, color = c832.ink, w = 2.5, dash = ''): string =>
  '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdSCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c832.ink, sw = 1.8, dash = ''): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdSDot = (x: number, y: number, color = c832.ink, r = 4): string =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>'
const mdSArrow = (x1: number, y1: number, x2: number, y2: number, color = c832.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = (x2 - ah * Math.cos(ang - 0.42)) + ',' + (y2 - ah * Math.sin(ang - 0.42))
  const p3 = (x2 - ah * Math.cos(ang + 0.42)) + ',' + (y2 - ah * Math.sin(ang + 0.42))
  return mdSLine(x1, y1, x2, y2, color, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p2 + ' ' + p3 + '" fill="' + color + '"/>'
}
const mdSHalo = (x: number, y: number, s: string, size = 13, color = c832.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f832 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
const mdSPoly = (pts: [number, number][], color = c832.ink, w = 2.5, fill = 'none', dash = ''): string =>
  '<polyline points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdSRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c832.ink, sw = 1.6, rx = 0, dash = ''): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdSPill = (cx: number, cy: number, s: string, size = 11.5, color = c832.ink): string => {
  const wHalf = s.length * 3.6 + 12
  return mdSRect(cx - wHalf, cy - 11, 2 * wHalf, 22, c832.panel, c832.sep, 1.2, 11) + mdSTxt(cx, cy + 4, s, size, color, 'middle', '600')
}

export const lessonMd503: Lesson = {
  id: 'md-couplings-flexibility',
  number: '5.3',
  title: 'Couplings and Their Honest Flexibility',
  concepts: ['shaft couplings', 'muff coupling', 'flange coupling', 'bolt circle share', 'bushed-pin flexible coupling', 'misalignment', 'rubber bush wear', 'critical speed'],
  prerequisites: ['md-keys-splines-priced'],
  sources: ['eng-md-ch5-shigley-shafts', 'eng-md-ch5-childs-shafts', 'eng-md-ch5-khurmi-shafts', 'eng-md-ch5-gate-lines'],
  blocks: [
    { kind: 'heading', text: 'Two garden hoses and a connector' },
    { kind: 'para', text: 'The spine is sized (5.1), the grip is priced (5.2) — and one honest question remains: shafts come in PIECES. A motor shaft and a pump shaft are made separately, mounted separately, serviced separately. Something must join them, transmit the torque across the joint, and forgive the small sins of assembly. That something is the COUPLING, and this lesson prices its three classic faces — and is honest about what each one forgives and what each one demands.' },
    { kind: 'para', text: 'Try the picture a five-year-old already owns. Two garden hoses join through a connector, and the connector has opinions. The cheap rigid one demands the hoses line up PERFECTLY — a tiny kink and it leaks at the joint every time. The expensive one with the rubber ring forgives a small kink, and it forgives it by LETTING THE RUBBER DO THE BENDING — the rubber flexes so the plastic does not. Shaft couplings are the same trade priced in steel and rubber: the rigid families demand alignment and pay nothing per turn; the flexible family forgives misalignment and pays in rubber that ages. The whole lesson is learning to say WHICH payment each coupling makes.' },
    { kind: 'callout', tone: 'definition', title: 'Coupling, misalignment, and the honest ledger', text: 'A COUPLING joins two shafts end to end to transmit torque. Its whole design question is MISALIGNMENT — the imperfection of the join — in three kinds: ANGULAR (the two axes cross at a small angle), PARALLEL (the axes stay parallel but sit offset), and AXIAL (the ends drift apart or together along the line). Rigid couplings correct nothing and demand alignment; flexible couplings forgive some of all three by deforming an elastic element. In five-year-old words: the connector between the hoses either refuses to bend (and you must line the hoses up by hand) or bends a little itself (and wears out doing its job).', },
    { kind: 'terms', items: [
      { term: 'muff (sleeve) coupling', def: 'a hollow cylinder slipped over both shaft ends with a key through the whole length — the simplest rigid join' },
      { term: 'flange coupling', def: 'two discs bolted face to face, one on each shaft — the rigid workhorse of power drives' },
      { term: 'bolt circle (PCD)', def: 'the circle the bolts sit on; its radius is the arm the bolt forces act through' },
      { term: 'bushed-pin coupling', def: 'the flexible classic: pins through one flange ride in rubber bushes pressed into the other' },
      { term: 'flexible element', def: 'the part that bends so the steel does not — rubber bushes, discs, gear meshes or springs' },
      { term: 'critical speed', def: 'the spin rate where shaft deflection runs away — lowered when a coupling adds mass mid-span' },
    ] },
    { kind: 'heading', text: 'The misalignment ledger' },
    { kind: 'para', text: 'Before any arithmetic, build the ledger every coupling is judged on. ANGULAR misalignment: the two shaft axes cross at a small angle — the joint bends once per revolution, which fatigues whatever bends. PARALLEL (offset) misalignment: the axes stay parallel but sit a fraction of a millimetre apart — the joint cycles sideways once per revolution too. AXIAL misalignment: thermal growth, assembly gaps and thrust push the ends together and apart along the line. Each family of coupling answers each kind: with a stiff no, a measured forgiveness, or a priced elasticity.' },
    { kind: 'para', text: 'OUR register declares the shop tolerances, as every number in this book is declared: the RIGID families (muff, flange) demand parallel within 0.05 mm and angular within 0.05 degrees — essentially a dial-indicator discipline at assembly. The FLEXIBLE family forgives angular to 0.5 degrees, parallel to 1 mm, and carries axial float of plus or minus 3 mm. Read those numbers as a tenfold world: the flexible coupling forgives misalignment an order of magnitude larger than the rigid one demands — and charges for it continuously, in rubber that ages, in a joint whose precision is CONSUMED, not held. Neither is better; each is honest about its price. The rest of the lesson prices the two rigid classics and the flexible classic, all on the SAME torque thread the chapter has ridden since 5.1 — one register, three costumes, and a ledger that never hides a number.' },
    { kind: 'figure', caption: 'The misalignment taxonomy — angular, parallel and axial: the three sins every coupling either refuses or forgives', svg: mdSF1() },
    { kind: 'para', text: 'How does a shop actually ACHIEVE the rigid families\u2019 demanding numbers? With the dial indicator and the soft-foot ritual, worth naming because it is where the alignment price is physically paid. The indicator rides one coupling hub while the shaft is barred by hand, reading the runout at four clock positions; the FEET of the motor are then checked one by one — a soft foot (one foot floating on a bad machined face) twists the frame minutely and shows up as an unrepeatable reading. Shims go under the soft foot, the indicator reads again, and the loop closes when the runout sits inside the coupling\u2019s declared window. Half a day of millwright discipline buys the flange coupling its five-fold bolt margin honestly; skipping the ritual spends the margin where the arithmetic cannot see it — in shafts bending eight times past their window every revolution.' },
    { kind: 'heading', text: 'The muff: a sleeve and one long key' },
    { kind: 'para', text: 'The MUFF (sleeve) coupling is the honest minimum: a hollow cylinder — OUR register declares D = 2d = 80 mm outer, L = 3.5d = 140 mm long — slipped over both shaft ends with a single long key through the whole sleeve. The torque path is charmingly direct: shaft to key to sleeve to key to other shaft. Price the sleeve BODY in shear at the mid-plane where the two shaft ends meet: the body shears over a cylinder of diameter D and length L, tau = 2T/(pi*D²*L) = 400,000/(pi*6400*140) = 0.142103 MPa. Say that number out loud: a seventh of ONE megapascal. Cast steel allows fifty. The sleeve is CHUNK — it will never fail in the body.' },
    { kind: 'para', text: 'So where does the muff actually work? In the KEY — the same arithmetic as 5.2, stretched along 140 mm of length, and in the alignment demand: a long sleeve spanning two independent shafts is a rigid rod between them, so every tolerance error of mounting shows up as bending and bearing the sleeve cannot forgive. The muff teaches the lesson\u2019s first honest sentence: in a rigid coupling, the ARITHMETIC is easy and the ASSEMBLY is hard. All the difficulty is imported at installation time, paid in alignment hours, and re-paid at every re-assembly for the life of the machine — the muff\u2019s five bolts and one sleeve hide zero ongoing cost, which is its honest charm and its honest limitation in one sentence.' },
    { kind: 'heading', text: 'The flange coupling: bolts on a circle' },
    { kind: 'para', text: 'The FLANGE coupling is the rigid workhorse: two short hubs (OUR register: each hub 2d = 80 mm) carry two facing discs (flanges, thickness t_f = 0.5d = 20 mm) joined by bolts on a circle — OUR register: 4 bolts of 12 mm shank on the PCD D1 = 3d = 120 mm. The torque crosses the joint through the bolts: each bolt is sheared at the flange interface, and the SHARE arithmetic is the lesson\u2019s engine. The torque acts on the bolt circle\u2019s radius arm (D1/2 = 60 mm), so the total tangential force at the circle is 2T/D1, split across the bolts: F per bolt = 2T/(n*D1) = 2*200,000/(4*120) = 833.333 N. That number — the SAME force the key of 5.2 felt as 10,000 N at the shaft surface — is the coupling\u2019s whole load story, spread politely across four bolts.' },
    { kind: 'para', text: 'Price the bolts. Shear area of an M12 shank: A = pi/4*144 = 113.097 mm², so tau = 833.333/113.097 = 7.368284 MPa against the declared 40: n = 5.428672. Price the flange too — it shears at the HUB junction, where the hub meets the web, over a cylinder d_h = 80 by t_f = 20: tau = 2T/(pi*d_h²*t_f) = 400,000/(pi*6400*20) = 0.994718 MPa against 25 declared (the cast-iron band): n = 25.132741. Twenty-five. The flange is CHUNK by design — cast iron is cheap in compression and the flange\u2019s real job is STIFFNESS (the two discs must behave as one rigid plate), not strength. And the key inside each hub? The 5.2 walk, unchanged — the coupling never replaces the key; it carries the shafts whose key carries the torque.' },
    { kind: 'figure', caption: 'The flange coupling — four bolts on the 120 mm circle share 833.333 N each; the flange shears at the hub junction with room to spare', svg: mdSF2() },
    { kind: 'para', text: 'A note on how OUR register was built, because the flange coupling is where the declared-numbers discipline earns its keep the hardest. The bolts, the PCD, the hub and flange proportions were declared FIRST — 4 bolts of M12, D1 = 3d, hub 2d, t_f = 0.5d — all inside the proportion bands the element design practice uses for this class of coupling. Only THEN did the walk price them: share 833.333 N, bolt stress 7.368284 MPa, flange stress 0.994718 MPa. The honest reader will ask why declare before pricing rather than sizing after: because couplings are chosen from a catalogue, not forged from algebra — the designer picks the nearest standard coupling to the torque class, then PROVES the pick with exactly the walk above, and rejects the pick if the walk disagrees. Declare-then-prove is not a shortcut around design; it is what catalogue selection looks like when it is done honestly — the band chooses the candidate, the arithmetic signs it.' },
    { kind: 'derivation', title: 'The bolt share, derived once honestly', statement: 'Torque T crosses the joint through n bolts on a circle of diameter D1; the share follows from the moment arm.', steps: [
      { label: 'the total tangential push', explanation: 'the torque needs a force at the bolt circle: F_total * (D1/2) = T, so F_total = 2T/D1 — the arm is the circle\u2019s RADIUS, the same radius-arm logic the key\u2019s 2T/d used at the shaft surface.' },
      { label: 'the polite split', explanation: 'the n bolts share F_total equally: F per bolt = 2T/(n*D1) — for OUR register 2*200,000/(4*120) = 833.333 N per bolt.' },
      { label: 'the honest caveat', explanation: 'the equal share assumes precise hole positions and fitted bolts; sloppy hole grids let one bolt take a greedy share — which is why the n = 5.43 margin exists: it absorbs the grid\u2019s imperfection, the same bedding-in allowance the key\u2019s 4.2 carried.' },
      { label: 'our read', explanation: 'tau_bolt = 833.333/113.097 = 7.368284 MPa against 40 declared — five-fold-plus cover, sized by the shank the bolt class provides, proven by the walk.' },
    ], result: 'F per bolt = 2T/(n*D1) = 833.333 N — one radius arm, a polite four-way split, and a margin that forgives the hole grid.' },
    { kind: 'example', title: 'The flange walk in one pass — bolts and flange', steps: [
      'Sol. The share: F per bolt = 2T/(n*D1) = 2*200,000/(4*120) = 833.333 N.',
      'Now, the bolt shear: A = pi/4*144 = 113.097 mm², tau = 833.333/113.097 = 7.368284 MPa.',
      'So, n_bolt = 40/7.368284 = 5.428672 against the declared allowable.',
      'For the flange at the hub junction: tau = 2T/(pi*80²*20) = 0.994718 MPa against 25 — n = 25.132741, chunk by design.',
      'Hence the coupling\u2019s working element is the bolt set (5.43), the flange is stiffness (25.13), and the key inside does the 5.2 walk unchanged.',
      '∴ F = 833.333 N per bolt, tau = 7.368284 MPa, n = 5.428672; the flange never becomes the story.',
    ], answer: 'Bolt share 833.333 N at tau 7.368284 MPa (n 5.428672); flange 0.994718 MPa (n 25.132741) — the bolts work, the casting is chunk.' },
    { kind: 'heading', text: 'The bushed-pin coupling: flexibility priced' },
    { kind: 'para', text: 'Now the family that FORGIVES. The BUSHED-PIN coupling keeps the flange shape but changes the joint: instead of solid bolts clamping the flanges rigidly, PINS through one flange pass into RUBBER BUSHES pressed in the other — steel pins floating in rubber, the load crossing the joint THROUGH the rubber. The geometry bends where the rubber bends: angular misalignment up to half a degree, parallel to a millimetre, axial float of plus or minus 3 mm (OUR declared register) — all absorbed by the bushes\u2019 elasticity, all paid for in rubber that compresses, shears and ages — the forgiveness is real, and so is the invoice.' },
    { kind: 'para', text: 'Price it on the SAME four-pin circle and the SAME 833.333 N per pin. The pin bends where it projects out of its flange: OUR declared arm is 30 mm (flange 20, plus gap and half-bush), so M_pin = 833.333*30 = 25,000 N·mm EXACT. For the M16 pin (d = 16): sigma = 32*M/(pi*d³) = 32*25,000/(pi*4096) = 62.169900 MPa against the declared 80: n = 1.286796. The sizing walk runs backwards honestly: the required pin at sigma_allow = 80 is d = the cube root of 32*M/(pi*80) = 14.710137 mm — the M16 clears it with a visible but not luxurious margin. Now the bush: the pin\u2019s shank presses on the rubber over the projected area 16 x 28 = 448 mm², so p = 833.333/448 = 1.860119 MPa against the declared 2.0: n = 1.0752. THE BUSH GOVERNS.' },
    { kind: 'figure', caption: 'The bushed-pin anatomy — the pin bends over its 30 mm arm at 62.169900 MPa while the rubber carries 1.860119 MPa and governs', svg: mdSF3() },
    { kind: 'para', text: 'Read that verdict slowly, because it is the lesson\u2019s whole philosophy compressed into one margin: n_pin = 1.286796, n_bush = 1.0752 — the rubber is the weakest link ON PURPOSE. The bush is a standard part: a ring of rubber and steel costing a fraction of the coupling, swapped at service in minutes. The designer DELIBERATELY gives the wear item the smallest margin so that wear happens THERE — not in the pin (expensive to extract), not in the flange (cast), never in the shaft (the teardown). Flexibility is paid in rubber, and the rubber\u2019s margin is the payment schedule. When a bushed coupling grows noisy or develops play, the honest first move is not recalculation — it is replacing four bushes, the cheapest renewal in the machine, and the honest service book reads like the margin table of this lesson read aloud.' },
    { kind: 'callout', tone: 'definition', title: 'The governing-wear-item principle', text: 'A well-designed flexible coupling makes its WEAR ITEM the governing element: the replaceable elastic part carries the smallest margin, so service wear consumes the cheap ring, not the expensive hardware. In five-year-old words: let the eraser on the pencil shrink, never the pencil — and design it so the eraser unscrews.', },
    { kind: 'heading', text: 'The honest comparison' },
    { kind: 'para', text: 'The flexible shelf holds more than our bushed-pin specimen, and the census is worth one honest glance so the register\u2019s choice is seen as a choice. The GEAR coupling crosses the gap with crowned gear teeth in mesh — huge torque capacity in a small diameter, forgiving angularly, but it needs grease and transmits the shocks almost raw (teeth mesh, nothing squishes). The TYRE coupling carries the torque through a rubber tyre bolted between two flanges — generous misalignment, real damping, and the tyre is the wear item, exactly our governing-wear-item principle at larger scale. The DISC coupling crosses through thin steel discs that flex — no rubber to age, near-zero backlash, the choice when speed and precision outrun comfort. OUR bushed-pin register sits in the family\u2019s middle: honest misalignment forgiveness, honest damping, and the cheapest wear item in the machine. Same ledger, different rows — the walk you just priced transfers to every row with new geometry and new declared numbers.' },
    { kind: 'para', text: 'Set the three families side by side and the ledger closes itself. The MUFF: cheapest, one machined sleeve and a key, demands alignment (0.05 mm / 0.05 degrees), forgives nothing, and hides its whole working life in the key. The FLANGE: the power-drive standard, priced in bolts (n 5.43) and stiffness (flange n 25.13), demands the same alignment discipline, and re-opens at service without disturbing the shafts. The BUSHED-PIN: forgives an order of magnitude more (0.5 degrees, 1 mm, 3 mm float), damps the small shocks the rigid couples transmit raw, and pays continuously in bush wear (n 1.0752, the designed weakest link). Rigid couplings price in alignment hours once; flexible couplings price in rubber forever. The honest choice is not which is better — it is which payment the machine can afford where it stands: a coupling across a shop floor that a millwright can dial in gets the flange; a coupling between a motor on its base and a pump that grows and shrinks with temperature gets the bushes.' },
    { kind: 'figure', caption: 'The flexibility ledger — what each family forgives, what each demands, and where each pays', svg: mdSF4() },
    { kind: 'heading', text: 'The bill the flexible coupling sends downstream' },
    { kind: 'para', text: 'One consequence rides out of this lesson into the machine as a whole, and it is the chapter\u2019s closing thread. A coupling sits BETWEEN two spans of shaft, and everything bolted to the line — including the coupling\u2019s own hubs, flanges and pins — is MASS on a rotating, deflecting beam. Add mass mid-span and the first critical speed of the line DROPS: the whirl that 5.1 told you to check before signing now arrives at a lower rpm than the bare-shaft walk promised. A heavy rigid flange pair lowers it a little; a bushed-pin pair, with its longer overhanging pins and bushes, lowers it a little more. The designer\u2019s rule is honest arithmetic, not fear: after choosing the coupling, RE-price the first critical speed of the joined line — the theory-of-machines shelf\u2019s tom-critical-speed-whirling carries the full walk. Flexibility buys forgiveness at the flange and sends the bill downstream to the whirl.' },
    { kind: 'callout', tone: 'insight', title: 'The chapter closes its circle', text: 'The spine was sized (5.1: the equation, the iteration, the ladder), the grip was priced (5.2: two planes, one force at the radius), and the joint is now honest (5.3: what each coupling forgives and what it charges). One register carried all three: the 40 mm countershaft at 200 N·m — Kf 1.5 at the keyway, the key at 10,000 N surface force, the bolts at 833.333 N on the circle. In five-year-old words: the stick is strong enough, the chalk holds it to the wheel, and the connector between sticks forgives a wobble — each part priced, each price paid where it is cheapest.', },
    { kind: 'callout', tone: 'warn', title: 'The two classic blunders', text: 'Blunder one: bolting a flexible coupling onto a misaligned machine and calling it fixed. Flexibility forgives its DECLARED window (0.5 degrees, 1 mm) — ride outside the window and the bushes cook, the pins bend at the 30 mm arm for real, and the failure returns as chewed rubber every service. Align first, then let the forgiveness absorb the residue. Blunder two: pricing a rigid coupling\u2019s bolts and forgetting the alignment discipline is part of the price. A flange coupling with five-fold bolt margin but half-millimetre offset fatigue-bends its shafts every revolution — the arithmetic that passed is not the arithmetic that fails; the alignment is.', },
    { kind: 'para', text: 'Where does the THRUST go? One more path worth naming before the close, because assemblies ask it. Torque is the coupling\u2019s headline duty, but real lines also push: a helical gear pair generates axial force, a pump impeller pulls toward the suction, thermal growth shoves the line endwise. In the rigid families the thrust crosses the joint through the flange FACES — the two discs butt and the friction or the fitted body carries the push, with shoulders on the shafts taking it home. In the bushed-pin family the pins and bushes carry some axial glide BY DESIGN (the plus-or-minus 3 mm float is the feature), and any real thrust must be taken by a separate shoulder or bearing on one side — one anchor per line, decided once, written on the drawing — the coupling forgives drift, it does not anchor it. Say it once and the drawings make sense: the rigid coupling anchors the line, the flexible coupling floats it, and the designer says which one the thrust budget assumes.' },
    { kind: 'para', text: 'And the coupling is a SERVICE ITEM — the only element in this chapter that a maintenance schedule visits on purpose. The inspection walk is short and worth memorizing: listen (a clicking flange coupling or a rattling bushed pin announces wear before any instrument does); feel the temperature (a cooking bush is a misalignment report written in heat); check the keys (the 5.2 walk\u2019s cheap sacrificial stock, lifted and re-seated at overhaul); replace the bushes on the schedule, not on failure — the 1.0752 margin is a BUDGET, and budgets are spent by the calendar as much as by the load. The machines that run for decades are not the ones with perfect couplings; they are the ones whose couplings were designed to be visited, and were visited — the walk above is the visit, priced.' },
    { kind: 'figure', caption: 'The torque-path chain — key to coupling to key: one force-at-an-arm walk wearing several costumes along the line', svg: mdSF5() },
    { kind: 'figure', caption: 'The service walk — listen, feel, check, replace: the coupling is the element the schedule visits on purpose', svg: mdSF6() },
    { kind: 'quiz', title: 'Check yourself — seat 5.3', items: [
      { q: 'The bolt share formula is F = 2T/(n*D1). What is the arm, and why does the same logic appear in 5.2\u2019s key walk?',
        options: ['the bolt diameter — bolts are sized by their own shanks', 'the flange thickness — the load crosses the web', 'the hub length — the longer hub shares more', 'the bolt-circle RADIUS (D1/2), exactly as the key\u2019s surface force used the shaft radius d/2', 'there is no connection between the two'],
        answer: 3,
        explain: 'Torque needs a force times an arm, and the bolts sit on the circle whose radius is the arm: F_total = 2T/D1, split over n bolts. The key\u2019s walk used the SAME logic at the shaft surface (F = 2T/d, arm d/2). One idea — force at the radius — runs the whole chapter.' },
      { q: 'OUR flange coupling: bolt margin 5.428672, flange margin 25.132741. What is the flange\u2019s REAL design job, and why is a 25-fold margin not waste?',
        options: ['strength — the flange must not shear', 'thermal expansion — cast iron grows less than steel', 'balance — the flange counterweights the keyway', 'stiffness — the two discs must behave as one rigid plate, so the flange is deliberately chunk and the margin is a symptom of that, not the goal', 'cost — thick castings are cheaper'],
        answer: 3,
        explain: 'The flange\u2019s job is stiffness: the two discs must transmit torque as one rigid plate, so sections are chunk by design and the shear walk (0.994718 MPa against 25) reads 25.13 — the margin is the SYMPTOM of the stiffness sizing, not a strength target anyone optimized.' },
      { q: 'In the bushed-pin walk, which element governs and why is that the DESIGN rather than an oversight?',
        options: ['the pin at n 1.286796 — pins are meant to bend', 'the flange at n 25.13 — cast iron is weak', 'the key — it always governs', 'nothing governs; all margins are equal', 'the bush at n 1.0752 — the rubber is deliberately the weakest, most replaceable link, so service wear consumes the cheap ring'],
        answer: 4,
        explain: 'The walk lands pin 1.286796, bush 1.0752: the rubber carries the smallest margin ON PURPOSE — the governing-wear-item principle. Wear happens in the four rings swapped at service, never in the pins, flanges or shafts. Flexibility is paid in rubber, and the margin is the payment schedule.' },
      { q: 'A millwright installs a bushed-pin coupling without aligning the motor-pump line, citing the 0.5 degree forgiveness. What is the honest correction?',
        options: ['the coupling will fail immediately — flexibility means zero tolerance', 'the forgiveness is a WINDOW to absorb residue after alignment, not a substitute for it: outside the window the bushes cook and the pins bend for real', 'the bolts must be tightened more', 'the bush pressure must be doubled', 'rigid couplings need no alignment either'],
        answer: 1,
        explain: 'The declared forgiveness (0.5 degrees, 1 mm, 3 mm float) is the budget for assembly residue and thermal drift — not a license to skip the dial indicator. Ride outside the window and the rubber runs hot, the pin\u2019s 30 mm arm bends at full working stress, and the failure returns as chewed bushes. Align first; let the window eat the residue.' },
      { q: 'Why does the coupling choice send a bill to the CRITICAL SPEED of the joined line?',
        options: ['because the coupling adds MASS to the rotating, deflecting line, and added mid-span mass lowers the first critical speed — the whirl must be re-priced on the joined line', 'because couplings vibrate at their own frequency', 'because rubber increases the shaft stiffness', 'because bolt circles unbalance the shaft', 'because keys raise the whirl speed'],
        answer: 0,
        explain: '5.1 told you to check the first critical speed before signing. The coupling bolts hubs, flanges, pins and bushes onto the line — mass on the deflecting beam — and mid-span mass DRAGS the first critical speed down. The honest close: re-price the whirl on the joined line (the whirling arc carries the walk). Flexibility buys forgiveness at the flange and pays downstream at the whirl.' },
    ] },
    { kind: 'exercises', title: 'Practice — seat 5.3', sets: [
      { level: 'L1', questions: [
        { q: 'Name the three kinds of misalignment and give one physical cause of each.',
          solution: [
            'Sol. ANGULAR: the two axes cross at a small angle — a tilted motor pad.',
            'Now, PARALLEL: axes parallel but offset — a pump whose base sits a hair low.',
            'So, AXIAL: the ends drift along the line — thermal growth of a hot pipeline.',
            'Hence every coupling ledger prices all three: a stiff no, a measured forgiveness, or priced elasticity.',
            '∴ Angular, parallel, axial — tilt, offset, drift.',
          ], answer: 'Angular (tilted axes), parallel (offset axes), axial (end float) — caused by mounting, base level, and thermal growth.' },
        { q: 'Why does the muff coupling\u2019s body shear number (0.142103 MPa) tell you where the muff\u2019s REAL working element is?',
          solution: [
            'Sol. The body walk gives tau = 2T/(pi*D²*L) = 0.142103 MPa — a seventh of one megapascal against a fifty-MPa class material.',
            'Now, a stress that far under the allowable means the body will never be the story.',
            'So, the working element is the KEY running the sleeve\u2019s 140 mm — the 5.2 arithmetic at muff length.',
            'Hence the muff\u2019s honest bill is paid at assembly (alignment), not in service stress — and its two shaft ends never need re-machining, which is why the simple sleeve survives on lines that are assembled once and never opened.',
            '∴ The key works; the sleeve is chunk; alignment is the price.',
          ], answer: 'The body is chunk (0.142103 MPa); the long key and the alignment discipline are the muff\u2019s real working elements.' },
        { q: 'What does the flange coupling\u2019s PCD mean, and why does a BIGGER PCD lower the bolt load?',
          solution: [
            'Sol. PCD is the pitch circle diameter the bolts sit on — OUR register 3d = 120 mm.',
            'Now, the share is F = 2T/(n*D1): the load divides by the PCD.',
            'So, a bigger circle is a longer arm — the same torque needs less force at the bolts.',
            'Hence designers put the bolt circle as large as the flange honestly allows — the arm is free torque capacity.',
            '∴ F = 2T/(n*D1): bigger circle, smaller share per bolt.',
          ], answer: 'The PCD is the bolt circle; the share formula divides by it, so a larger circle directly lowers each bolt\u2019s load.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the per-bolt share on OUR flange coupling and the bolt shear stress.',
          solution: [
            'Sol. F per bolt = 2T/(n*D1) = 2*200,000/(4*120).',
            'Now, that is 833.333 N per bolt.',
            'So, the M12 shank area is pi/4*144 = 113.097 mm² and tau = 833.333/113.097 = 7.368284 MPa.',
            'Hence the margin against 40 declared is 5.428672 — sized by the bolt class, proven by the walk.',
            '∴ F = 833.333 N, tau = 7.368284 MPa, n = 5.428672.',
          ], answer: '833.333 N per bolt; tau = 7.368284 MPa on 113.097 mm²; n = 5.428672.', figures: [{ caption: 'The bolt-share walk: one radius arm, four bolts, 833.333 N each, sheared at the interface', svg: mdSS1() }] },
        { q: 'Walk the flange shear at the hub junction and interpret the 25.132741 margin.',
          solution: [
            'Sol. tau = 2T/(pi*d_h²*t_f) = 400,000/(pi*6400*20).',
            'Now, that is 0.994718 MPa against the declared 25.',
            'So, n = 25.132741.',
            'Hence the margin says the flange was sized for STIFFNESS (the discs must act as one plate), not strength — the number is a symptom of chunk, not a target.',
            '∴ tau = 0.994718 MPa, n = 25.132741 — stiffness sizing, not strength sizing.',
          ], answer: '0.994718 MPa, n = 25.132741: the flange is stiffness-sized, and the huge margin is the symptom.' },
        { q: 'The bushed-pin coupling uses the same 833.333 N per pin. Where does that force bend the pin, and over what arm?',
          solution: [
            'Sol. Each pin projects out of its flange and floats in the opposite bush; the load crosses through the rubber.',
            'Now, the bending happens at the flange face where the cantilever is clamped, over OUR declared arm of 30 mm (flange 20 plus gap and half-bush).',
            'So, M_pin = 833.333*30 = 25,000 N·mm EXACT.',
            'Hence the pin walk is a cantilever walk — the arm is the geometry of forgiveness, and longer arms (thicker gap stacks) raise the moment.',
            '∴ The pin bends at the flange face over the 30 mm arm: M = 25,000 N·mm EXACT.',
          ], answer: 'At the flange face, cantilevered over the 30 mm arm: M_pin = 25,000 N·mm EXACT.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Price the M16 pin\u2019s bending stress and margin, then walk the required diameter.',
          solution: [
            'Sol. sigma = 32*M/(pi*d³) = 32*25,000/(pi*4096).',
            'Now, that is 62.169900 MPa against the declared 80: n = 1.286796.',
            'So, the required diameter at 80 is d = the cube root of 32*25,000/(pi*80) = 14.710137 mm.',
            'Hence the M16 clears the requirement with visible but honest room — and the margin is THIN by design, because the bush below governs anyway.',
            '∴ sigma = 62.169900 MPa, n = 1.286796; required d = 14.710137 mm, the M16 ships.',
          ], answer: 'sigma = 62.169900 MPa (n 1.286796); the walk requires 14.710137 mm and the M16 clears it.' },
        { q: 'Compute the bush bearing pressure and its margin, and say what the margin BUYS in service.',
          solution: [
            'Sol. p = F/(d_p*l_bush) = 833.333/(16*28).',
            'Now, the projected area is 448 mm², so p = 1.860119 MPa against the declared 2.0.',
            'So, n_bush = 1.0752 — the smallest margin in the whole coupling.',
            'Hence the margin is the WEAR BUDGET: the rubber ages, the pressure climbs toward the allowable, and the bush is swapped — by design, at the cheapest point of the machine.',
            '∴ p = 1.860119 MPa, n = 1.0752 — the designed wear budget.', 
          ], answer: 'p = 833.333/448 = 1.860119 MPa, n = 1.0752 — the smallest margin on purpose: it is the wear budget.', figures: [{ caption: 'The governing walk: pin 1.286796, bush 1.0752 — the rubber is the designed weakest link', svg: mdSS2() }] },
        { q: 'State the governing-wear-item principle in one sentence and apply it: which part of a bushed coupling should a service schedule replace FIRST?',
        solution: [
            'Sol. A well-designed flexible coupling makes its wear item the governing element — the replaceable elastic part carries the smallest margin.',
            'Now, OUR walk: pin 1.286796, bush 1.0752.',
            'So, the bushes are the scheduled renewal: four rings, minutes of work, no teardown.',
            'Hence the service schedule replaces bushes first (and inspects pins second) — the design already chose where wear should live.',
            '∴ Replace the bushes; the principle already priced the choice.',
          ], answer: 'The bushes — the walk already made the rubber the governing (wear-first) element; the schedule follows the margins.' },
      ] },
      { level: 'L4', questions: [
        { q: 'A heavier duty needs 6 bolts instead of 4 on OUR coupling. Compute the new share and margin, and name what else changed.',
          solution: [
            'Sol. F per bolt = 2T/(n*D1) = 2*200,000/(6*120).',
            'Now, that is 555.556 N — the same torque over more hands.',
            'So, tau = 555.556/113.097 = 4.911975 MPa and n = 40/4.911975 = 8.143.',
            'Hence the bolts get safer — but the HOLE GRID changed too: six holes weaken the flange web and the grid\u2019s precision matters more; the walk prices the bolts, the shop prices the grid.',
            '∴ F = 555.556 N, n = 8.143 — safer bolts, a new grid to machine honestly.',
          ], answer: 'F = 555.556 N per bolt, tau = 4.911975 MPa, n = 8.143 — plus a six-hole grid whose precision is the new cost.' },
        { q: 'A rigid flange coupling runs with 0.4 mm parallel offset — inside no declared tolerance we named. What fails, and where does the arithmetic say the failure lives?',
          solution: [
            'Sol. The rigid pair demands 0.05 mm; 0.4 mm is eight times outside.',
            'Now, every revolution the offset forces the joined shafts to bend: a cyclic bending moment at the flanges and both shaft ends, once per revolution.',
            'So, the failure lives in the SHAFTS — fatigue at the shoulder and keyway notches 5.1 priced — not in the chunky flange (n 25.13) or the fat bolts (n 5.43).',
            'Hence the arithmetic that passed (bolts, flange) is not the arithmetic that fails (shaft fatigue under misalignment); alignment is part of the coupling\u2019s price.',
            '∴ The shafts fatigue; the coupling\u2019s bolt margin never sees the fight.',
          ], answer: 'Per-revolution bending fatigues the shafts at their notches; the passing bolt and flange margins are irrelevant — alignment is part of the price.' },
        { q: 'Why does the bushed-pin coupling DAMP small torque shocks that a rigid coupling transmits raw?',
          solution: [
            'Sol. In the rigid pair, torque crosses steel on steel: the stiffness is enormous, so a torque spike arrives at the driven shaft with nearly its full sharpness.',
            'Now, in the bushed-pin pair the same spike must CROSS THE RUBBER: the bushes shear and compress a little, storing and releasing the energy over milliseconds.',
            'So, the spike arrives softened — the rubber is a tiny, distributed spring in the torque path.',
            'Hence flexible couplings are chosen near shock sources (pump starts, compressor pulses) as much for damping as for misalignment.',
            '∴ The rubber crosses the torque, so it filters it — damping is the flexibility bought and paid for.',
          ], answer: 'The torque crosses the rubber, which flexes under the spike: the bushes act as a distributed spring and soften what a rigid joint would pass raw.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Choose a coupling for (a) a motor-pump line on a common machined base plate, and (b) a line where the pump end grows with process temperature. Justify each with the ledger.',
          solution: [
            'Sol. (a) The machined base holds alignment honestly: the millwright can dial in the 0.05 mm class the rigid families demand.',
            'Now, so the flange coupling fits: bolt margin 5.428672, stiffness by chunk, service re-assembly without disturbing the shafts.',
            'So, (b) thermal growth is an AXIAL plus a slow parallel wander — exactly what the flexible window carries: 0.5 degrees, 1 mm, plus or minus 3 mm float.',
            'Hence (b) takes the bushed-pin pair, with its bush-replacement schedule booked at service.',
            '∴ (a) flange on the machined base; (b) bushed-pin on the growing line — each payment where it is cheapest.',
          ], answer: '(a) flange — alignment is achievable and stiffness wins; (b) bushed-pin — the forgiveness window carries the thermal wander, paid in bush wear.' },
        { q: 'Compose the closing sentence of the chapter: the ONE force logic that ran all three seats, and the three margins it produced.',
          solution: [
            'Sol. The logic: torque is force at a radius arm — at the shaft surface (arm d/2) it gave the key\u2019s 10,000 N; at the bolt circle (arm D1/2 = 60) it gave the bolts\u2019 833.333 N.',
            'Now, the same arm logic priced every seat of chapter 5.',
            'So, the margins: shaft 2.508481 by the fatigue locus, key 4.2 bearing-governed, bolts 5.428672 — and the flexible pair\u2019s bush at 1.0752 as the designed wear budget.',
            'Hence the chapter\u2019s sentence: one idea (force at the radius), four margins, each placed where its member\u2019s replaceability demands.',
            '∴ Force at the radius: 10,000 N at the key, 833.333 N at the bolts, and margins 2.508481 / 4.2 / 5.428672 / 1.0752.',
          ], answer: 'One logic — torque as force at a radius arm — priced the key (10,000 N), the bolts (833.333 N), and the margins 2.508481 / 4.2 / 5.428672 / 1.0752.' },
      ] },
      { level: 'L6', questions: [
        { q: 'A designer proposes doubling the flange thickness to t_f = 40 to halve the flange shear. Price the new margin and judge the proposal honestly.',
          solution: [
            'Sol. tau = 2T/(pi*d_h²*t_f) = 400,000/(pi*6400*40) = 0.497359 MPa.',
            'Now, the margin doubles: n = 25/0.497359 = 50.265482.',
            'So, the proposal buys a number nobody needed — the flange already carried 25.13 for stiffness, not strength.',
            'Hence the honest judgment: reject; the added casting thickens the gap the pins must cross (longer arms in the flexible cousin), adds rotating mass (the whirl bill), and solves a problem that did not exist. Spend the material where the margins are thin: the bush budget and the bolt grid.',
            '∴ n = 50.265482 — a doubled answer to an unasked question; reject and re-read the ledger.',
          ], answer: 'New flange margin 50.265482 — bought at the cost of added mass and longer pin arms. Reject: the margin was never the binding element.' },
      ] },
    ],
  },
  ],
}

// ------------------------------------------------------------------
// body figures (hoisted declarations)
// ------------------------------------------------------------------
function mdSF1(): string {
  const g: string[] = []
  g.push(mdSRect(30, 40, 540, 160, c832.cream, c832.sep, 1.5, 8))
  // angular
  g.push(mdSLine(60, 130, 150, 130, c832.teal, 3))
  g.push(mdSLine(150, 130, 235, 118, c832.teal, 3))
  g.push(mdSHalo(148, 156, 'ANGULAR: axes cross', 11, c832.teal, 'middle', '700'))
  g.push(mdSHalo(148, 172, 'rigid: 0.05° max · flex: 0.5°', 10, c832.mid))
  // parallel
  g.push(mdSLine(300, 120, 390, 120, c832.amber, 3))
  g.push(mdSLine(300, 142, 390, 142, c832.amber, 3))
  g.push(mdSHalo(345, 156, 'PARALLEL: offset', 11, c832.amber, 'middle', '700'))
  g.push(mdSHalo(345, 172, 'rigid: 0.05 mm · flex: 1 mm', 10, c832.mid))
  // axial
  g.push(mdSLine(475, 118, 475, 144, c832.rust, 3))
  g.push(mdSArrow(460, 131, 430, 131, c832.rust, 2))
  g.push(mdSArrow(490, 131, 520, 131, c832.rust, 2))
  g.push(mdSHalo(492, 156, 'AXIAL: drift', 11, c832.rust, 'middle', '700'))
  g.push(mdSHalo(492, 172, 'flex carries ±3 mm', 10, c832.mid))
  g.push(mdSTxt(300, 226, 'three sins, tenfold forgiveness — the ledger every coupling is judged on', 10, c832.mid))
  return mdSSvg(600, 250, 'The misalignment taxonomy: angular axes crossing, parallel offset lines and axial drift arrows with the rigid and flexible tolerances', g.join(''))
}

function mdSF2(): string {
  const g: string[] = []
  const cx = 210
  // two flanges face to face with 4 bolts on the PCD
  g.push(mdSRect(60, 90, 150, 60, c832.panel, c832.teal, 2, 6))
  g.push(mdSRect(210, 90, 150, 60, c832.panel, c832.teal, 2, 6))
  g.push(mdSLine(210, 60, 210, 180, c832.sep, 1.4, '4 3'))
  for (const [bx, by] of [[95, 98], [95, 142], [325, 98], [325, 142]]) {
    g.push(mdSCirc(bx, by, 8, c832.white, c832.rust, 2))
  }
  g.push(mdSHalo(210, 52, '4 bolts M12 on D1 = 120', 11, c832.rust, 'middle', '700'))
  g.push(mdSHalo(135, 122, 'flange 1', 10.5, c832.tealInk))
  g.push(mdSHalo(285, 122, 'flange 2', 10.5, c832.tealInk))
  g.push(mdSHalo(210, 200, 'each bolt shears at the interface: F = 833.333 N, n = 5.428672', 10.5, c832.ink))
  // right panel: the flange shear at hub junction
  g.push(mdSRect(400, 40, 170, 150, c832.cream, c832.sep, 1.5, 8))
  g.push(mdSHalo(485, 62, 'flange at hub junction', 10, c832.ink))
  g.push(mdSHalo(485, 92, 'tau = 0.994718 MPa', 10.5, c832.teal, 'middle', '700'))
  g.push(mdSHalo(485, 112, 'vs 25 → n = 25.132741', 10.5, c832.tealInk))
  g.push(mdSHalo(485, 140, 'chunk by design:', 10, c832.mid))
  g.push(mdSHalo(485, 156, 'stiffness, not strength', 10, c832.mid))
  return mdSSvg(600, 230, 'The flange coupling: two discs with four bolts on the 120 millimetre circle and the hub-junction shear panel', g.join(''))
}

function mdSF3(): string {
  const g: string[] = []
  g.push(mdSRect(40, 40, 520, 160, c832.cream, c832.sep, 1.5, 8))
  // left flange with pins and rubber bushes into right flange
  g.push(mdSRect(70, 80, 120, 90, c832.panel, c832.teal, 2, 6))
  g.push(mdSRect(410, 80, 120, 90, c832.panel, c832.teal, 2, 6))
  for (const py of [98, 152]) {
    g.push(mdSRect(190, py - 7, 60, 14, c832.amber, c832.rust, 1.8, 4))
    g.push(mdSCirc(262, py, 11, c832.white, c832.rust, 1.8))
    g.push(mdSRect(254, py - 10, 34, 20, c832.white, c832.rust, 1.6, 8))
  }
  g.push(mdSHalo(130, 66, 'flange with pins', 10.5, c832.tealInk))
  g.push(mdSHalo(470, 66, 'bushes in the mate', 10.5, c832.tealInk))
  g.push(mdSHalo(300, 44, 'the torque crosses THROUGH the rubber', 11, c832.rust, 'middle', '700'))
  g.push(mdSHalo(300, 210, 'pin: sigma 62.169900 MPa, n 1.286796 — bush: p 1.860119 MPa, n 1.0752 THE GOVERNING MARGIN', 10.5, c832.ink))
  g.push(mdSTxt(300, 232, 'flexibility is paid in rubber — the bush is the wear item by design', 10, c832.mid))
  return mdSSvg(600, 250, 'The bushed-pin coupling: pins projecting from one flange into rubber bushes in the other, with the pin and bush margins', g.join(''))
}

function mdSF4(): string {
  const g: string[] = []
  const y0 = 196
  g.push(mdSLine(40, y0, 560, y0, c832.sep, 1.6))
  const cols: [number, string, string, string][] = [
    [120, 'MUFF', 'demands 0.05 mm / 0.05°', 'pays: alignment hours'],
    [300, 'FLANGE', 'demands 0.05 mm / 0.05°', 'pays: bolt n 5.428672'],
    [480, 'BUSHED-PIN', 'forgives 0.5° / 1 mm / ±3 mm', 'pays: bush n 1.0752'],
  ]
  for (const [x, name, line1, line2] of cols) {
    const flex = x === 480
    g.push(mdSRect(x - 80, 60, 160, 120, flex ? c832.panel : c832.cream, flex ? c832.teal : c832.sep, flex ? 2.2 : 1.5, 8))
    g.push(mdSHalo(x, 84, name, 12, flex ? c832.tealInk : c832.ink, 'middle', '700'))
    const lines1 = line1.split(' / ')
    g.push(mdSTxt(x, 108, lines1[0], 9.5, c832.mid))
    if (lines1[1]) g.push(mdSTxt(x, 122, lines1.slice(1).join(' / '), 9.5, c832.mid))
    g.push(mdSHalo(x, 152, line2, 10, flex ? c832.rust : c832.tealInk))
  }
  g.push(mdSTxt(300, 230, 'rigid pays once in alignment hours; flexible pays forever in rubber — choose the payment the machine can afford', 10, c832.mid))
  return mdSSvg(600, 250, 'The flexibility ledger: three columns for the muff, the flange and the bushed-pin coupling with their demands and payments', g.join(''))
}

// ------------------------------------------------------------------
// solution figures (exercises)
// ------------------------------------------------------------------
function mdSS1(): string {
  const g: string[] = []
  g.push(mdSRect(40, 40, 520, 150, c832.cream, c832.sep, 1.5, 8))
  g.push(mdSCirc(180, 115, 64, c832.panel, c832.teal, 2.2))
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI / 2 + Math.PI / 4
    g.push(mdSCirc(180 + 44 * Math.cos(ang), 115 + 44 * Math.sin(ang), 9, c832.white, c832.rust, 2))
  }
  g.push(mdSHalo(180, 40, '4 bolts on the radius arm 60', 11, c832.ink, 'middle', '700'))
  g.push(mdSArrow(250, 115, 300, 115, c832.rust, 2.2))
  g.push(mdSHalo(276, 103, 'share', 10, c832.mid))
  g.push(mdSHalo(390, 92, 'F per bolt = 833.333 N', 11, c832.rust, 'middle', '700'))
  g.push(mdSHalo(390, 116, 'tau = 7.368284 MPa on 113.097 mm²', 10.5, c832.ink))
  g.push(mdSHalo(390, 140, 'n = 5.428672 vs 40 declared', 10.5, c832.tealInk))
  g.push(mdSTxt(300, 216, 'one radius arm, a polite four-way split, a margin that forgives the hole grid', 10, c832.mid))
  return mdSSvg(600, 240, 'Solution figure: the bolt-share walk from the circle radius to the 833.333 newton share and its margin', g.join(''))
}

function mdSS2(): string {
  const g: string[] = []
  const y0 = 180
  g.push(mdSLine(40, y0, 560, y0, c832.sep, 1.6))
  const bars: [number, number, string, string, boolean][] = [
    [140, 1.286796, '1.29', 'pin', false],
    [300, 1.0752, '1.08', 'bush — THE GOVERNING MARGIN', true],
    [460, 5.428672, '5.43', 'flange bolts', false],
  ]
  for (const [x, v, lbl, name, gov] of bars) {
    const hh = v * 20
    g.push(mdSRect(x - 30, y0 - hh, 60, hh, gov ? c832.rust : c832.panel, gov ? c832.rust : c832.sep, gov ? 2.2 : 1.5))
    g.push(mdSHalo(x, y0 - hh - 9, lbl, 11, gov ? c832.rust : c832.mid, 'middle', '700'))
    const nm = name.length > 20 ? [name.slice(0, 20), name.slice(20)] : [name]
    nm.forEach((t, i) => g.push(mdSTxt(x, y0 + 16 + i * 14, t, 9.5, c832.mid)))
  }
  g.push(mdSTxt(300, 240, 'the smallest margin sits in the cheapest, most replaceable ring — the design working', 10, c832.mid))
  return mdSSvg(600, 260, 'Solution figure: the margins 1.29 for the pin, 1.08 for the governing bush and 5.43 for the bolts side by side', g.join(''))
}

function mdSF5(): string {
  const g: string[] = []
  g.push(mdSRect(30, 34, 540, 150, c832.cream, c832.sep, 1.5, 8))
  const chain: [number, string][] = [
    [70, 'motor shaft'],
    [160, 'KEY'],
    [250, 'coupling'],
    [340, 'KEY'],
    [430, 'driven shaft'],
  ]
  for (const [x, name] of chain) {
    const hot = name === 'coupling'
    g.push(mdSRect(x - 38, 90, 76, 44, hot ? c832.panel : c832.white, hot ? c832.teal : c832.sep, hot ? 2.2 : 1.6, 6))
    g.push(mdSHalo(x, 117, name, name === 'coupling' ? 11 : 10, hot ? c832.tealInk : c832.mid, 'middle', hot ? '700' : '500'))
  }
  for (let i = 0; i < 4; i++) g.push(mdSArrow(108 + i * 90, 112, 122 + i * 90, 112, c832.rust, 2.2))
  g.push(mdSHalo(300, 70, 'T = 200,000 N·mm crosses the line', 11, c832.rust, 'middle', '700'))
  g.push(mdSHalo(160, 152, 'F = 10,000 N at the skin', 9.5, c832.amber))
  g.push(mdSHalo(250, 170, '833.333 N at the bolts', 9.5, c832.amber))
  g.push(mdSHalo(340, 152, 'F = 10,000 N at the skin', 9.5, c832.amber))
  g.push(mdSTxt(300, 202, 'one force-at-an-arm walk, priced at every costume along the chain', 10, c832.mid))
  return mdSSvg(600, 222, 'The torque path chain: motor shaft, key, coupling, key, driven shaft with the force at each costume', g.join(''))
}

function mdSF6(): string {
  const g: string[] = []
  g.push(mdSRect(30, 34, 540, 170, c832.cream, c832.sep, 1.5, 8))
  const steps: [number, string, string][] = [
    [110, 'LISTEN', 'clicking or rattling announces wear'],
    [235, 'FEEL', 'a cooking bush is a misalignment report'],
    [365, 'CHECK', 'the key lifted and re-seated at overhaul'],
    [485, 'REPLACE', 'bushes on the schedule, not on failure'],
  ]
  for (const [x, name, line] of steps) {
    g.push(mdSCirc(x, 92, 24, c832.panel, c832.teal, 2))
    g.push(mdSHalo(x, 97, name, 10.5, c832.tealInk, 'middle', '700'))
    const words = line.split(' ')
    const l1 = words.slice(0, Math.ceil(words.length / 2)).join(' ')
    const l2 = words.slice(Math.ceil(words.length / 2)).join(' ')
    g.push(mdSTxt(x, 134, l1, 9, c832.mid))
    g.push(mdSTxt(x, 146, l2, 9, c832.mid))
    if (x < 485) g.push(mdSArrow(x + 28, 92, x + 95, 92, c832.sep, 1.6, ))
  }
  g.push(mdSHalo(300, 60, 'the n 1.0752 margin is a BUDGET — spent by the calendar as much as the load', 10.5, c832.rust))
  g.push(mdSTxt(300, 182, 'the machines that run for decades are the ones whose couplings were designed to be visited — and were', 10, c832.mid))
  return mdSSvg(600, 224, 'The service walk: listen, feel, check and replace as the four stations of coupling maintenance', g.join(''))
}

export default lessonMd503
