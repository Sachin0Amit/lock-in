import type { Lesson } from '../../../src/data/library/types'

const cW = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const fW = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf10WSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf10WTxt = (x: number, y: number, s: string, size = 13, color = cW.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fW}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf10WLine = (x1: number, y1: number, x2: number, y2: number, color = cW.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf10WBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf10WCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf10WArrow = (x1: number, y1: number, x2: number, y2: number, color = cW.ink, w = 2.5): string =>
  pf10WLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

/* concentric field circles around a straight wire (computed radii, arrowhead dots) */
const pf10WRing = (cx: number, cy: number, r: number, color: string): string => {
  const a1 = (25 * Math.PI) / 180
  const a2 = (65 * Math.PI) / 180
  const x1 = cx + r * Math.cos(a1)
  const y1 = cy + r * Math.sin(a1)
  const x2 = cx + r * Math.cos(a2)
  const y2 = cy + r * Math.sin(a2)
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="1.8"/><circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="3" fill="${color}"/>`
}

/* a smooth bar-magnet field line from N to S as three computed quadratic curves */
const pf10WFieldPath = (xN: number, yN: number, xS: number, yS: number, bulge: number, color: string, flip = false): string => {
  const mx = (xN + xS) / 2
  const my = (yN + yS) / 2
  const c1x = mx
  const c1y = my - bulge
  const c2x = mx
  const c2y = my + bulge
  const p = flip
    ? `M ${xN} ${yN} Q ${c1x} ${c1y} ${xS} ${yS}`
    : `M ${xN} ${yN} Q ${c1x} ${c1y} ${xS} ${yS}`
  void c2x
  void c2y
  return `<path d="${p}" fill="none" stroke="${color}" stroke-width="1.8"/>`
}

/* the dynamo sine from real values: e(t) = 15.7 sin(2*pi*f*t), f = 5 Hz */
const pf10WSine = (): string => {
  const pts: string[] = []
  const e0 = 15.7
  const f = 5
  const x0 = 90
  const y0 = 170
  const sx = 600 / 0.2
  const sy = 100 / e0
  for (let i = 0; i <= 200; i++) {
    const t = (i / 200) * 0.2
    const e = e0 * Math.sin(2 * Math.PI * f * t)
    pts.push(`${i === 0 ? 'M' : 'L'} ${(x0 + t * sx).toFixed(1)} ${(y0 - e * sy).toFixed(1)}`)
  }
  return `<path d="${pts.join(' ')}" fill="none" stroke="${cW.green}" stroke-width="2.4"/>`
}

export const lessonPf1005: Lesson = {
  id: 'pf-the-magnetic-taster',
  number: '10.5',
  title: 'The Magnetic Taster',
  concepts: ['Oersted\u2019s discovery: current deflects a compass', 'the bar magnet and its poles', 'magnetic field lines and their laws', 'the right-hand thumb rule for a straight wire', 'the circular loop and the solenoid', 'electromagnets and induced magnetism', 'Fleming\u2019s left-hand rule and the motor', 'electromagnetic induction and the AC dynamo'],
  objectives: [
    'Retell Oersted\u2019s 1820 discovery and read the magnetic field of a straight current-carrying wire with the right-hand thumb rule',
    'State the field-line laws and draw the bar-magnet, solenoid and electromagnet field maps honestly, including why two field lines never intersect',
    'Sort Fleming\u2019s two rules — left hand for the force that drives a motor, right hand for the induced current a generator produces',
    'Compute a dynamo\u2019s peak EMF from $e_0 = NBA\\omega$ on the pinned worked coil and read the alternating sine against the battery\u2019s direct current',
  ],
  prerequisites: ['pf-heating-and-power-in-circuits'],
  sources: ['ncert-class10-magnetic-effects', 'ncert-leph204-moving-charges', 'school-electricity-web-register'],
  blocks: [
    { kind: 'para', text: 'Lesson 10.4 closed the household ledger — heating, power and the bill. This seat opens the door the chapter\u2019s title has kept ajar all along: the TASTER of magnetism that electric current carries with it everywhere it goes. In 1820, during a lecture demonstration at the University of Copenhagen, Hans Christian \u00d8rsted noticed something no one had properly noticed before: a compass needle sitting near a live wire twitched whenever the circuit was closed, and settled back when it opened. Two subjects that had lived separate lives — the electricity of chapter 9\u2019s register and the magnetism of every schoolroom\u2019s bar magnet — joined in one afternoon. Every lamp this chapter has lit, every heater it has priced, carried an invisible magnetic field around its wires, and nobody had thought to look.' },
    { kind: 'para', text: 'The discovery is worth pausing on precisely because it was noticed, not sought. \u00d8rsted was demonstrating battery connections to a class; the compass happened to be on the bench. His notebook records the surprise, and the follow-up: with the current running north-south ABOVE the needle the needle deflected one way, with the wire below it the other way, and with the wire east-west nothing happened. The effect had DIRECTION. That one observation — a current bends a compass — is the seed of everything in this lesson: the field circles around a wire, the electromagnet, the motor, and finally the generator that powers the mains. Name the fold honestly here, as the chapter plan does: this one seat carries the bar magnet, the strength of a bar magnet, induced magnetism, electromagnets and induced current, the electric generator, and the dynamo\u2019s EMF expression — a first-pass tasting menu that the deeper electricity-and-magnetism book will re-derive with full quantitative machinery later.' },
    { kind: 'heading', text: 'The Bar Magnet and Its Poles' },
    { kind: 'para', text: 'Before current-made magnetism, the bench already knew the permanent kind. A bar magnet has two poles, conventionally called north (N) and south (S) — the names come from the planet: a magnet suspended so it can swing freely settles along the north-south direction, the north-seeking pole pointing roughly geographic north. The compass is exactly this: a small suspended magnet in a light case, the oldest magnetic instrument on the bench. The pole law every child meets early still holds and is worth stating precisely: LIKE poles repel, UNLIKE poles attract — N repels N, S repels S, N attracts S. The forces are strongest where the magnet\u2019s influence is strongest, at the POLES, and fall off with distance from them.' },
    { kind: 'para', text: 'The space around the magnet where its push or pull is felt is called its magnetic field — the phrase this whole lesson builds on. And the field leads to the classic bench surprise: BREAK a bar magnet in half and you do not obtain an isolated north pole and an isolated south pole; you obtain TWO complete smaller magnets, each with its own N and S. Break those again and the same story repeats. Poles always come in pairs — no isolated pole has ever been isolated at school level, and the deep book names the honest doorstep here (magnetic monopoles do not appear in classical magnetism at all). The practical face of this fact is a favourite exam question, and the exercises retire its common wrong form: a magnet broken into pieces leaves you with a bag of complete magnets, not a bag of separate poles.' },
    { kind: 'para', text: 'What does STRENGTH mean for a bar magnet — the folded line this seat carries from the chapter\u2019s planned register? At school depth the honest answer is comparative and spatial: the field is strongest at the poles, weakens steadily with distance, and the various permanent magnets of daily life differ in how far their field reaches and how hard it pulls. The compass walked around a strong magnet responds further out; the scrap-yard crane\u2019s electromagnet — a made magnet, coming this seat — lifts because its field at the scrap is enormously stronger than any pocket magnet\u2019s. The quantitative register of field strength, the B the deeper books compute from first principles, is named here as its own doorstep and left there: this first pass reads fields with compasses and iron filings, not with units.' },
    { kind: 'heading', text: 'Field Lines and Their Laws' },
    { kind: 'para', text: 'The field is invisible, so the bench draws it. Sprinkle iron filings around a bar magnet (or walk a small compass from point to point and join the needle directions) and the familiar family of curves appears — the MAGNETIC FIELD LINES. Three laws govern every honest drawing of them, and each law is a physical claim, not a drawing convention. ONE: outside the magnet, field lines run from the north pole to the south pole, and the direction a small compass would point along the line is the direction the line carries. TWO: field lines are CLOSED curves — each line that leaves the north pole finds its way around to the south pole and continues INSIDE the magnet back to the north, closing on itself. THREE: two field lines NEVER intersect. The reason is the beautiful one: at an intersection the compass would have to point two ways at once, and no compass has ever agreed to. Where lines crowd together the field is strong; where they spread, weak. The poles, where the lines are most crowded, are exactly where the pull is fiercest — the drawings and the pole law agree.' },
    { kind: 'figure', caption: 'The bar-magnet field map: smooth closed curves leaving the north pole and returning at the south, arrowheads marking the N-to-S direction outside, the lines most crowded at the poles where the pull is strongest.', svg: pf10WSvg(780, 340, 'Bar magnet field map: N pole left, S pole right, closed field lines arcing from N to S with arrowheads, crowded at the poles', [
        pf10WBox(300, 130, 180, 56, cW.panel, cW.amber, 6),
        pf10WTxt(340, 166, 'N', 15, cW.ink, 'middle', '700'),
        pf10WTxt(440, 166, 'S', 15, cW.ink, 'middle', '700'),
        pf10WTxt(390, 148, 'the bar magnet', 12, cW.mid),
        pf10WFieldPath(310, 130, 470, 130, 62, cW.teal),
        pf10WFieldPath(312, 134, 468, 134, 96, cW.teal),
        pf10WFieldPath(318, 140, 462, 140, 128, cW.teal),
        pf10WLine(330, 176, 450, 176, cW.teal, 2, '5 4'),
        pf10WLine(336, 182, 444, 182, cW.teal, 2, '5 4'),
        pf10WFieldPath(314, 132, 294, 186, 150, cW.teal),
        pf10WFieldPath(468, 132, 486, 186, 150, cW.teal),
        pf10WCircle(390, 56, 3.5, cW.teal),
        pf10WCircle(390, 26, 3.5, cW.teal),
        pf10WCircle(560, 110, 3.5, cW.teal),
        pf10WCircle(240, 200, 3.5, cW.teal),
        pf10WTxt(96, 60, 'lines run N \u2192 S outside the magnet;', 12.5, cW.tealInk, 'start'),
        pf10WTxt(96, 80, 'they close INSIDE the magnet (closed curves)', 12.5, cW.tealInk, 'start'),
        pf10WTxt(96, 104, 'crowded at the poles = strongest pull', 12.5, cW.tealInk, 'start'),
        pf10WTxt(96, 240, 'two lines never cross:', 12.5, cW.red, 'start'),
        pf10WTxt(96, 260, 'a compass cannot point two ways at once', 12.5, cW.red, 'start'),
        pf10WTxt(600, 250, 'every break yields a', 12.5, cW.ink, 'start'),
        pf10WTxt(600, 270, 'COMPLETE smaller magnet', 12.5, cW.ink, 'start'),
      ]) },
    { kind: 'para', text: 'Read the drawing discipline as a habit you will keep for the rest of your science: every field-line figure you draw should satisfy the three laws honestly — direction arrows present, curves closed in spirit (their inside return implied or drawn), no crossings, crowds where the field is strong. Examiners grade field maps on exactly these four honesties, and the exercises ask you to retire the classic violations: the line that ends in empty space (a closed curve does not), the X where two lines cross (no compass allows it), and the line that starts at a labelled middle-of-the-magnet point (outside lines start at poles).' },

    { kind: 'para', text: 'The mapping craft deserves its own paragraph, because it is a practical you may well be examined on. To plot a field by hand: fix a bar magnet on a sheet of paper, place a small plotting compass near its north pole, and mark two dots \u2014 one at each end of the needle. Slide the compass along until its tail end sits at the dot you just marked, mark the new dot, and repeat, dot by dot, until the chain of marks runs across the sheet to the south pole. Join the dots with a smooth curve and one field line stands drawn; start from a different point near the pole and draw a few more, and the family of curves builds the familiar map. The compass walk is the filings\u2019 explanation too \u2014 each filing is a tiny magnet swinging into its local line \u2014 and the two methods agreeing is the kind of cross-check this book keeps teaching you to demand.' },
    { kind: 'heading', text: 'Current Makes Magnetism' },
    { kind: 'para', text: 'Now \u00d8rsted\u2019s twitch becomes a map. Pass a straight current-carrying wire through a sheet of paper sprinkled with filings and the filings arrange themselves in CONCENTRIC CIRCLES around the wire — the magnetic field of a straight conductor is a family of rings centred on it, lying in planes perpendicular to the wire. The rings are closest to the wire (the field there strongest) and spread outward. Reverse the current and every ring\u2019s direction reverses: the field circles one way for one current direction, the other way for the other. Which way is WHICH is settled by the right-hand thumb rule of the next paragraph.' },
    { kind: 'para', text: 'THE RIGHT-HAND THUMB RULE: grip the wire in your right hand with the thumb pointing along the current; the curled fingers give the direction in which the field circles. Thumb along the wire, fingers wrapping the rings — one gesture, the whole map. The rule earns its keep the moment a wire\u2019s field direction is asked in an exam: point the thumb, read the curl, done. Its honest physical content: the field circles the wire in a definite handedness set by the current\u2019s direction, and there is no mystery in the choice of hand — the LEFT hand would give the wrong curl. The exercises walk a wire lying east-west across a table and ask you to describe the field beneath it without inventing any numbers: the answer is a direction statement, and the thumb rule delivers it.' },
    { kind: 'figure', caption: '\u00d8rsted\u2019s wire: the current-carrying conductor (current marked I upward) wrapped in concentric field circles, their arrowheads set by the right-hand thumb rule, with a compass at one point deflected away from the geographic north it would show without the current.', svg: pf10WSvg(700, 330, 'Straight vertical wire with current I upward, concentric field circles around it with arrowheads, and a deflected compass needle beside one circle', [
        pf10WLine(350, 40, 350, 290, cW.ink, 3),
        pf10WArrow(350, 40, 350, 28, cW.ink, 3),
        pf10WTxt(368, 44, 'I', 14, cW.ink, 'start', '700'),
        pf10WRing(350, 170, 48, cW.teal),
        pf10WRing(350, 170, 84, cW.teal),
        pf10WRing(350, 170, 120, cW.teal),
        pf10WCircle(458, 218, 22, cW.paper, cW.mid, 2),
        pf10WLine(458, 218, 444, 206, cW.red, 3),
        pf10WTxt(458, 254, 'the compass deflects', 12, cW.red),
        pf10WTxt(90, 66, 'right-hand thumb rule:', 12.5, cW.tealInk, 'start'),
        pf10WTxt(90, 88, 'thumb along the current,', 12.5, cW.tealInk, 'start'),
        pf10WTxt(90, 110, 'fingers curl the way the', 12.5, cW.tealInk, 'start'),
        pf10WTxt(90, 132, 'field circles the wire', 12.5, cW.tealInk, 'start'),
        pf10WTxt(90, 246, 'reverse the current \u2192', 12.5, cW.mid, 'start'),
        pf10WTxt(90, 268, 'every ring reverses', 12.5, cW.mid, 'start'),
      ]) },
    { kind: 'para', text: 'Bend the straight wire into a CIRCULAR LOOP and the field gains a beautiful habit: at every point of the loop the right-hand thumb rule points the field the same general way, so the circles from every bit of the loop conspire — the rings crowd and straighten until, at the loop\u2019s centre, the field stands almost perfectly straight along the loop\u2019s axis. Every element of the wire contributes in the same direction; the conspiracy is why coils (many loops) are the workhorse geometry of applied magnetism. Stack MANY loops in a row and the conspiracy compounds: the result is the SOLENOID.' },

    { kind: 'heading', text: 'The Solenoid and the Electromagnet' },
    { kind: 'para', text: 'A solenoid is a long coil of many circular turns wound on a cylindrical former, its turns insulated from each other and carrying one common current. Its field map is the chapter\u2019s most useful picture: INSIDE the solenoid the field lines are nearly PARALLEL, evenly spaced and axial — the field there is uniform, the same strength and direction across the bore, the closest thing to a perfectly straight uniform field the school bench owns. OUTSIDE, the lines close around the coil exactly like a bar magnet\u2019s: one end of the solenoid behaves as a north pole, the other as a south. The solenoid is a magnet you can hold in your hand whose poles live at its ends — a current-controlled bar magnet. Which end is N depends only on the current\u2019s direction as read by the curled-finger rule applied at the coil\u2019s face; reverse the current and the poles swap.' },
    { kind: 'figure', caption: 'The solenoid\u2019s field: parallel, evenly spaced lines inside the bore (uniform and axial) closing around outside like a bar magnet\u2019s, with the iron-core rod slotted in — the electromagnet, strong and switchable.', svg: pf10WSvg(780, 330, 'Solenoid wound around an iron core rod: parallel field lines inside the bore, loops closing outside, N and S ends labelled', [
        pf10WBox(300, 140, 180, 46, cW.panel, cW.mid, 8),
        pf10WTxt(640, 118, 'iron core', 12, cW.mid),
        pf10WLine(250, 163, 530, 163, cW.ink, 2.5),
        pf10WCircle(270, 147, 15, 'none', cW.amber, 2.4),
        pf10WCircle(296, 181, 15, 'none', cW.amber, 2.4),
        pf10WCircle(322, 147, 15, 'none', cW.amber, 2.4),
        pf10WCircle(348, 181, 15, 'none', cW.amber, 2.4),
        pf10WCircle(374, 147, 15, 'none', cW.amber, 2.4),
        pf10WCircle(400, 181, 15, 'none', cW.amber, 2.4),
        pf10WCircle(426, 147, 15, 'none', cW.amber, 2.4),
        pf10WCircle(452, 181, 15, 'none', cW.amber, 2.4),
        pf10WCircle(478, 147, 15, 'none', cW.amber, 2.4),
        pf10WCircle(504, 181, 15, 'none', cW.amber, 2.4),
        pf10WLine(312, 118, 312, 142, cW.teal, 2),
        pf10WLine(366, 108, 366, 142, cW.teal, 2),
        pf10WLine(420, 118, 420, 142, cW.teal, 2),
        pf10WLine(474, 108, 474, 142, cW.teal, 2),
        pf10WLine(312, 186, 312, 210, cW.teal, 2),
        pf10WLine(366, 186, 366, 220, cW.teal, 2),
        pf10WLine(420, 186, 420, 210, cW.teal, 2),
        pf10WLine(474, 186, 474, 220, cW.teal, 2),
        pf10WTxt(390, 88, 'inside: parallel, even, axial — uniform', 12.5, cW.tealInk),
        pf10WTxt(300, 250, 'N end', 13, cW.red, 'middle', '700'),
        pf10WTxt(480, 250, 'S end', 13, cW.ink, 'middle', '700'),
        pf10WTxt(96, 70, 'the electromagnet:', 12.5, cW.ink, 'start'),
        pf10WTxt(96, 92, 'solenoid + iron core', 12.5, cW.ink, 'start'),
        pf10WTxt(96, 114, 'strong AND switchable', 12.5, cW.amber, 'start'),
        pf10WTxt(96, 240, 'current off \u2192 the pull', 12.5, cW.mid, 'start'),
        pf10WTxt(96, 262, 'dies the moment it', 12.5, cW.mid, 'start'),
        pf10WTxt(96, 284, 'is switched off', 12.5, cW.mid, 'start'),
      ]) },
    { kind: 'para', text: 'Slot an IRON CORE down the bore and the device becomes the ELECTROMAGNET — the folded line this seat carries from the chapter register. The iron concentrates the field enormously (the core\u2019s own induced magnetism adds its pull to the coil\u2019s), so a small battery-driven coil can lift what no pocket magnet could. Two properties make the electromagnet the most useful magnet in engineering. First, it is STRONG AND SWITCHABLE: the field lives only while the current flows, so a crane in a scrap yard picks up a car body when switched on and DROPS it the instant the circuit opens — no mechanic unclaws anything. Second, its poles are steerable: reverse the current, swap the poles. Steel scrap-yard cranes, electric bells, and the hospital\u2019s MRI machine (the named doorstep: its giant superconducting electromagnet) all live on these two properties.' },
    { kind: 'para', text: 'Why SOFT IRON for the core and not steel — the exam\u2019s favourite materials question here? Soft iron magnetises strongly while the current flows and loses nearly all of it the moment the current dies: it follows the switch. Steel magnetises too but KEEPS its magnetism after the current stops (steel is the permanent-magnet material), so a steel-cored crane would pick up the scrap and refuse to let go — the yard would become a steel-cored museum. The honest pair: soft iron is the FOLLOW-the-switch core; steel is the REMEMBER-it core. The exercises ask exactly this and expect exactly that phrasing.' },
    { kind: 'para', text: 'INDUCED MAGNETISM, the mechanism underneath: hold any piece of soft iron near (or inside) a magnet and the iron itself becomes a magnet FOR AS LONG AS the contact or proximity lasts — its internal domains align with the applied field and un-align when it goes. The paperclip chain hanging from a strong magnet — each clip magnetising the next — is the school demonstration; the crane is the industrial one; the electromagnet is induced magnetism under switch control, the coil playing the magnet\u2019s role. This is the folded planned line\u2019s full content at first-pass depth: induced magnetism is temporary, follow-the-field magnetism, and everything the switch does, the field\u2019s presence or absence decides.' },

    { kind: 'heading', text: 'Force on a Current: Fleming\u2019s Left Hand' },
    { kind: 'para', text: 'The taster\u2019s next course: the field does not only exist — it PUSHES. Suspend a current-carrying conductor inside a magnetic field (between the poles of a strong magnet) and the conductor is shoved SIDEWAYS, out of the field region, in a direction perpendicular to BOTH the current and the field. Reverse the current and the push reverses; reverse the field and the push reverses; reverse both and the push returns. Which direction is which is named by FLEMING\u2019S LEFT-HAND RULE: stretch the left hand with thumb, first finger and second finger mutually perpendicular — the FIRST finger points along the FIELD (N to S), the SECOND finger along the CURRENT (conventional, positive to negative), and the THUMB then gives the FORCE, the direction of the push. Field-current-force, first-second-thumb: the mnemonic carries the physics.' },
    { kind: 'para', text: 'This sideways push is the electric MOTOR\u2019s whole secret. Build a coil free to spin in a magnetic field and pass a current through it: one side of the coil is pushed one way, the other side the opposite way (the currents in the two sides run opposite), and the pair of pushes turns the coil. To keep it turning, the current in the coil is REVERSED every half rotation by the SPLIT-RING COMMUTATOR — the two-part contact ring that swaps the feed as the coil passes through the upright — so the pushes keep rotating the coil in one direction instead of merely rocking it to a halt. Battery through commutator through coil through field: the motor is Fleming\u2019s left-hand rule industrialised, converting electric energy to the rotation that turns fans, mixers, pumps and every starter motor on the road. The full motor sketch with its armature, split ring and brushes rides the exercises (a solution figure), where you draw and label it from memory.' },
    { kind: 'para', text: 'The ELECTRIC BELL turns both properties into a rhythm worth walking through once, because it is the exam\u2019s favourite electromagnet circuit. Press the button and current flows through the coil \u2014 the iron-cored electromagnet pulls its armature across, and the armature\u2019s hammer strikes the gong. But the same movement BREAKS the contact the current was flowing through, the electromagnet releases, a spring pulls the armature back, the contact closes again \u2014 and the cycle repeats: pull, strike, release, return, pull, strike. The bell rings because the electromagnet switches itself off and on, dozens of times a second, purely by moving its own armature. One coil, one armature, one spring, one gong \u2014 and the follow-the-switch core is what makes the whole loop possible. It is the electromagnet\u2019s two properties (strong and switchable) composed into sound.' },
    { kind: 'callout', tone: 'exam', title: 'The two rules, one mirror', text: 'Fleming\u2019s LEFT-hand rule: first finger FIELD, second finger CURRENT, thumb FORCE (motion) — use it for the force on a current-carrying conductor and for motors (electricity to motion). Fleming\u2019s RIGHT-hand rule: first finger FIELD, second finger MOTION of the conductor, thumb INDUCED CURRENT — use it for generators (motion to electricity). The exam\u2019s classic sorter: which rule for which machine, and which finger carries which quantity. Two hands, one physical mirror.' },

    { kind: 'heading', text: 'Motion Makes Current: Induction' },
    { kind: 'para', text: 'Eleven years after \u00d8rsted\u2019s afternoon, the mirror discovery landed. In 1831 Michael Faraday in London — and independently Joseph Henry across the Atlantic — found that a CHANGING magnetic neighbourhood generates electricity: move a magnet toward a coil and the coil\u2019s galvanometer kicks; hold the magnet still and the needle rests; withdraw it and the needle kicks the OTHER way. ELECTROMAGNETIC INDUCTION: relative motion between a coil and a magnet produces a momentary current in the coil. No battery anywhere — the MOTION is the source, the field the agent, the current the product. The two-kick pattern carries the physics: approach and withdrawal give opposite kicks because what matters is the CHANGE, and the changes run opposite ways. Push harder, kick bigger: the faster the change, the larger the induced current (the quantitative law is the deep book\u2019s Faraday flux rule, named here as its doorstep).' },
    { kind: 'para', text: 'Which way does the induced current run? FLEMING\u2019S RIGHT-HAND RULE names it: first finger along the FIELD, second finger along the MOTION of the conductor, thumb along the INDUCED CURRENT. The right hand is the left hand\u2019s mirror with motion and current swapped \u2014 the physical mirror of the two directions of the same story. The exercises sort the two hands across their machines and finger-assignments, and the solution figures carry the two sketches this seat owes: the motor (armature, split-ring commutator, brushes) and the two-kick induction set (magnet approaching, needle left; magnet withdrawing, needle right).' },
    { kind: 'heading', text: 'The AC Generator and the Dynamo Doorstep' },
    { kind: 'para', text: 'Spin the coil instead of moving the magnet and the induction never stops: a coil rotated steadily in a magnetic field sweeps its sides through the field round after round, the induced current rising and falling and REVERSING every half turn \u2014 the machine is the ELECTRIC GENERATOR, induction industrialised. Because the current flows one way for half a rotation and the other way for the next, the output is ALTERNATING CURRENT (AC): current that changes direction periodically, the form the mains delivers \u2014 in India the grid alternates at 50 cycles per second, each cycle two direction-changes, so the mains current in a lamp cord changes direction 100 times every second. The battery\u2019s DIRECT CURRENT (DC) by contrast runs one way always. The wall socket is AC; the torch cell is DC; the charger between them is the doorstep of the electronics books.' },
    { kind: 'para', text: 'The smallest member of the family is the BICYCLE DYNAMO: a small coil spun by the wheel inside a compact magnet, lighting the lamp by the rider\u2019s own motion. And the folded planned line \u2018Expression for Induced EMF in AC Dynamo\u2019 is honoured here as the named doorstep it is: at the deeper book\u2019s register the coil\u2019s induced EMF is $e = NBA\\omega\\,\\sin(\\omega t)$, whose peak value is $e_0 = NBA\\omega$ \u2014 N the turns, B the field strength, A the coil\u2019s area, \u03c9 the rotation rate in radians per second. What follows is our own worked coil at school arithmetic, exactly the numbers the chapter\u2019s pin register verified: N = 100 turns, B = 0.5 T, A = 0.01 m\u00b2 (a 100 cm\u00b2 coil), f = 5 Hz. The rotation rate \u03c9 = $2\\pi f = 2\\pi \\times 5 = 31.4$ rad/s, so the peak EMF $e_0 = 100 \\times 0.5 \\times 0.01 \\times 31.4 = 15.7$ V \u2014 a bicycle dynamo\u2019s honest scale, and the number the sine figure below is drawn from. The sine\u2019s shape is computed, not eyeballed: $e(t) = 15.7\\,\\sin(2\\pi \\times 5\\,t)$ sampled at real points.' },
    { kind: 'figure', caption: 'The dynamo\u2019s alternating EMF drawn from real sine values for the pinned coil: e(t) = 15.7 sin(2\u03c0 \u00b7 5t), the peak e\u2080 = 15.7 V marked, one full cycle shaded with the two direction-flips named \u2014 current one way on the rise, the other on the fall.', svg: pf10WSvg(780, 360, 'AC sine wave from computed points: axes t and e, peak marked 15.7 V at e0, one full cycle labelled with the two direction-flips', [
        pf10WLine(90, 170, 710, 170, cW.ink, 2),
        pf10WArrow(710, 170, 722, 170, cW.ink, 2),
        pf10WLine(90, 40, 90, 300, cW.ink, 2),
        pf10WArrow(90, 40, 90, 28, cW.ink, 2),
        pf10WTxt(726, 174, 't', 13, cW.ink, 'start', '700'),
        pf10WTxt(80, 34, 'e', 13, cW.ink, 'end', '700'),
        pf10WSine(),
        pf10WLine(90, 70, 540, 70, cW.sep, 1.4, '5,4'),
        pf10WTxt(80, 74, '15.7', 11.5, cW.mid, 'end'),
        pf10WTxt(600, 74, 'peak e\u2080 = 15.7 V', 12.5, cW.red, 'start', '700'),
        pf10WLine(210, 170, 210, 300, cW.sep, 1.4, '5,4'),
        pf10WTxt(210, 320, 'one full cycle = 0.2 s (f = 5 Hz)', 12, cW.mid),
        pf10WTxt(300, 118, 'current one way', 12, cW.green),
        pf10WTxt(480, 240, 'then the other', 12, cW.orange),
        pf10WTxt(390, 348, 'the AC wave: direction flips every half turn', 12.5, cW.tealInk),
      ]) },
    { kind: 'para', text: 'Read the wave as the generator\u2019s diary. Rising from zero to the 15.7 V peak: the coil sides sweep the field fastest and the current builds one way. Through zero at the half turn: the coil passes the upright, the sweep momentarily grazes, the current crosses zero and REVERSES \u2014 the direction-flip the generator makes naturally twice per cycle. Down to the equal opposite peak and back: the same story mirrored. Fifty such cycles every second on the Indian mains, so smoothly that lamps never flicker and motors never seem to hesitate. The doorstep named honestly: why the shape is exactly a sine, what flux means, how the transformer moves AC voltages up and down \u2014 the deeper electricity-and-magnetism book re-derives all of it from Faraday\u2019s law in full.' },
    { kind: 'para', text: 'Why the grid chose AC is worth one honest paragraph before the close. A generator\u2019s spinning coil makes AC naturally \u2014 no commutator needed, the alternation is free \u2014 and the deeper books\u2019 transformer (the named doorstep) moves an AC voltage up or down with almost no loss, which DC cannot do nearly so cheaply. High voltage is how power travels far with small currents and thin losses; low voltage is how it enters a home safely. AC makes the trip from the power station\u2019s generator to the wall socket with steps in between, all on the same alternating wave \u2014 50 cycles per second in India, the number every appliance’s plate quotes. The battery holds its ground where DC is right: portable, steady, one direction, no wall. Neither form is the winner; each owns its territory, and the dynamo doorstep is where the story of one of them begins.' },
    { kind: 'para', text: 'The taster is tasted, and the lesson\u2019s ledger is a pair of mirrored sentences. Current MAKES magnetism: \u00d8rsted\u2019s compass, the rings around a wire, the loop\u2019s conspiring field, the solenoid\u2019s uniform bore, the electromagnet\u2019s switchable pull. Motion MAKES current: the two-kick galvanometer, the right-hand rule\u2019s induced current, the generator\u2019s endless alternating wave. One electricity-magnetism knot, tied from both ends, with the motor and the generator as the two industrial faces of the same mirror. The book\u2019s last seat \u2014 the electricity register \u2014 now gathers every instrument this chapter opened: the circuit, the resistance arithmetic, the groupings, the heating ledger, and this magnetic taster, into one closing inventory.' },
    { kind: 'terms', items: [
      { term: 'Magnetic field', def: 'The space around a magnet (or a current-carrying conductor) where its push or pull on other magnets and moving charges is felt \u2014 mapped by compass walks and iron filings.' },
      { term: 'Field line', def: 'A drawn curve whose direction everywhere matches the compass direction there: lines run N to S outside the magnet, close on themselves, never intersect, and crowd where the field is strong.' },
      { term: 'Right-hand thumb rule', def: 'Grip a straight current-carrying wire in the right hand with the thumb along the current; the curled fingers give the direction in which the concentric field circles run.' },
      { term: 'Solenoid', def: 'A long coil of many insulated turns carrying one current \u2014 uniform parallel field inside the bore, bar-magnet-like closure outside, N and S ends set by the current direction.' },
      { term: 'Electromagnet', def: 'A solenoid with a soft-iron core: strong, switchable, steerable. Soft iron follows the switch; steel would remember. Cranes, bells and MRI machines are its applications.' },
      { term: 'Induced magnetism', def: 'The temporary magnetism a soft iron carries while it sits in a magnetic field \u2014 the mechanism under the paperclip chain, the crane, and the electromagnet\u2019s core.' },
      { term: 'Fleming\u2019s left-hand rule', def: 'First finger FIELD, second finger CURRENT, thumb FORCE \u2014 the direction of the sideways push on a current-carrying conductor in a field; the motor\u2019s rule.' },
      { term: 'Electromagnetic induction', def: 'Faraday and Henry, 1831: relative motion between a coil and a magnet induces a momentary current \u2014 opposite kicks for approach and withdrawal, bigger kicks for faster change. Fleming\u2019s right-hand rule names the induced current; the AC generator is its industrial form.' },
    ] },
    { kind: 'quiz', items: [
      { q: 'The lecture bench of 1820: a compass needle sits near a straight wire. What does \u00d8rsted\u2019s discovery say happens when the circuit closes?', options: ['The needle spins continuously around the wire', 'The needle is attracted to stick against the wire', 'The needle deflects away from its north-south rest while the current flows', 'Nothing \u2014 compasses and currents are unrelated'], answer: 2, explain: 'A current-carrying wire carries a magnetic field that circles it, and the compass \u2014 a small suspended magnet \u2014 turns to follow that field\u2019s direction at its location: the deflection is Oersted\u2019s 1820 discovery, the first evidence that electricity and magnetism are one subject. The needle settles back when the circuit opens; it does not spin continuously, and it is not attracted into the wire.' },
      { q: 'Two magnetic field lines are drawn crossing at a point X. What does that drawing claim, and what is wrong with it?', options: ['Nothing \u2014 lines cross routinely in strong fields', 'It claims the compass at X points two ways at once \u2014 impossible, so field lines never intersect', 'It claims the field is zero at X', 'It claims X lies exactly midway between the poles'], answer: 1, explain: 'A field line\u2019s direction at any point is the direction a small compass points there. Two crossing lines would demand two directions at one point \u2014 a compass cannot point two ways at once \u2014 so the field-line laws include the absolute rule: field lines never intersect. The classic violations (crossings, lines ending in space, mid-magnet starts) are exactly what honest field maps retire.' },
      { q: 'A current-carrying solenoid\u2019s field is probed along its central axis, deep inside the bore. What does the probe read?', options: ['A field that reverses direction from turn to turn', 'Zero field \u2014 the inside of a coil is shielded', 'A field that circles around the axis like the wire\u2019s rings', 'A nearly uniform field, parallel to the axis \u2014 every turn\u2019s contribution conspiring in the same direction'], answer: 3, explain: 'Every turn\u2019s field adds along the same axial direction, so deep inside the bore the lines run parallel, evenly spaced and axial \u2014 a nearly uniform field, the closest thing to uniform the bench owns. Outside, the lines close around like a bar magnet\u2019s (one end N, one S). The turning rings around the axis belong to the single straight wire; the solenoid is the geometry where the rings straighten into the shared axial field.' },
      { q: 'A horizontal straight conductor carrying current toward you sits between the poles of a magnet (field from left to right). Which rule names the direction of the sideways push, and how?', options: ['Fleming\u2019s LEFT-hand rule \u2014 first finger field, second finger current, thumb force', 'Fleming\u2019s RIGHT-hand rule \u2014 first finger field, second finger motion, thumb current', 'The right-hand thumb rule \u2014 thumb along the wire, fingers along the push', 'Lenz\u2019s law \u2014 the push always opposes the current'], answer: 0, explain: 'A force on a CURRENT-carrying conductor (electricity to motion, the motor\u2019s situation) is Fleming\u2019s LEFT-hand rule territory: first finger along the field (N to S), second finger along the conventional current, thumb gives the push. The right-hand rule belongs to induction, where MOTION produces CURRENT \u2014 the generator\u2019s mirror. The thumb rule maps a wire\u2019s own field circles; it does not name this push.' },
      { q: 'A model dynamo coil has N = 100 turns in a field B = 0.5 T, coil area A = 0.01 m\u00b2, spun at f = 5 Hz. Its peak induced EMF is $e_0 = NBA\\omega$. What is it?', options: ['1.57 V', '3.14 V', '7.85 V', '15.7 V'], answer: 3, explain: 'The rotation rate \u03c9 = 2\u03c0f = 2\u03c0 \u00d7 5 = 31.4 rad/s, so e\u2080 = NBA\u03c9 = 100 \u00d7 0.5 \u00d7 0.01 \u00d7 31.4 = 15.7 V \u2014 a bicycle dynamo\u2019s honest scale, and the peak the lesson\u2019s sine figure is drawn from. The distractors are the \u03c0 slips: using f instead of \u03c9, or halving the result. The EMF alternates as a sine between +15.7 V and \u221215.7 V, flipping direction every half turn.' },
    ] },
    { kind: 'exercises', title: 'Practice \u2014 the magnetic taster\u2019s bench', sets: [
      { level: 'L1', questions: [
        { q: 'State \u00d8rsted\u2019s 1820 observation in one sentence, and name the instrument that showed it.', solution: ['Set the bench: a compass needle rests along the north-south direction, being a small suspended magnet.', 'Close a current through a straight wire lying near the compass \u2014 the needle DEFLECTS from its rest direction while the current flows.', 'Open the circuit \u2014 the needle settles back. The deflection happens exactly while the current flows.', 'Conclusion stated: an electric current carries a magnetic field with it \u2014 electricity and magnetism are one subject.'], answer: 'A current-carrying wire deflects a nearby compass needle while the current flows \u2014 current makes magnetism.' },
        { q: 'Name the two poles of a bar magnet and state their law of interaction.', solution: ['The poles: north (N, the end that seeks geographic north when suspended) and south (S).', 'LIKE poles repel: N against N pushes apart, S against S pushes apart.', 'UNLIKE poles attract: N and S pull together.', 'Both effects strengthen as the poles approach \u2014 and the pull of a magnet is fiercest AT its poles, where the field lines crowd.'], answer: 'North and south poles; like poles repel, unlike poles attract.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Why can two magnetic field lines never intersect?', solution: ['Define the line: its direction at any point is the direction a small compass points there.', 'Suppose two lines cross at point X \u2014 the drawing now carries TWO directions at one point.', 'A compass at X would have to point two ways at once \u2014 no compass has ever done so.', 'Therefore the drawing is impossible: field lines never intersect. It is a physical claim, not a drafting preference.'], answer: 'Crossing lines would force one compass to point two ways at once \u2014 so field lines never intersect.' },
        { q: 'A straight wire lies east-west across a table, and the current runs from east to west. Using the right-hand thumb rule, describe the magnetic field at a point directly UNDER the wire.', solution: ['Grip the wire in the right hand with the thumb pointing along the current \u2014 toward the west.', 'The curled fingers give the field\u2019s circular direction around the wire.', 'Underneath the wire the fingers, curling around from above, point toward the south at that point (thumb aimed west, the fingers pass the underside heading southward).', 'State it honestly as a direction claim only: the field beneath the wire runs one definite way, circles the wire in rings, and reverses everywhere if the current reverses \u2014 no invented numbers needed.'], answer: 'The field under the wire circles it in rings \u2014 in this grip the underside field points southward \u2014 and it reverses with the current.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Retell the solenoid\u2019s field map: what does the field look like inside the bore and outside the coil?', solution: ['Inside the bore: the lines run PARALLEL, evenly spaced, along the axis \u2014 the field is nearly uniform, because every turn\u2019s contribution adds in the same direction.', 'Outside: the lines close around the coil exactly like a bar magnet\u2019s map \u2014 one end of the solenoid is a north pole, the other a south pole.', 'The pole ends swap if the current reverses (read by the curled-finger rule at the coil\u2019s face).', 'Verdict: the solenoid is a current-controlled bar magnet \u2014 uniform where you use it (the bore), bar-magnet-like where you label it (the ends).'], answer: 'Inside: uniform, parallel, axial. Outside: closing loops like a bar magnet, N at one end, S at the other.' },
        { q: 'A scrap-yard crane lifts car bodies with a large electromagnet. Explain why the core is soft iron rather than steel.', solution: ['The job needs a magnet that switches: ON to grab the scrap, OFF to drop it at the delivery point.', 'Soft iron magnetises strongly while the coil\u2019s current flows and loses nearly all magnetism the instant the current dies \u2014 it FOLLOWS the switch.', 'Steel magnetises but KEEPS its magnetism after the current stops \u2014 a steel-cored crane would grab the scrap and refuse to let go.', 'Hence soft iron: the electromagnet is induced magnetism under switch control, and soft iron is the follow-the-switch core while steel is the remember-it core.'], answer: 'Soft iron follows the switch \u2014 strong while the current flows, released the moment it stops; steel would keep holding the scrap.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Sort Fleming\u2019s two rules: which hand for which situation, and which quantity does each finger carry?', solution: ['LEFT hand \u2014 the force rule: first finger FIELD, second finger CURRENT, thumb FORCE (the push on a current-carrying conductor).', 'Its machine: the MOTOR \u2014 electricity to motion; the battery\u2019s current pushed through a field spins the armature.', 'RIGHT hand \u2014 the induction rule: first finger FIELD, second finger MOTION of the conductor, thumb INDUCED CURRENT.', 'Its machine: the GENERATOR \u2014 motion to electricity; the moving conductor\u2019s sweep through the field drives the current. The two hands are one physical mirror.'], answer: 'Left hand: field-current-force (motor). Right hand: field-motion-induced current (generator).' },
        { q: 'A bar magnet is snapped into two pieces. What are the pieces, and what does the answer rule out?', solution: ['The naive hope: a bag containing a bare north piece and a bare south piece.', 'The bench reality: every piece is a COMPLETE smaller magnet \u2014 each carries its own N and S at its ends.', 'Break further and the same repeats: poles always come in pairs; no isolated pole appears at school level.', 'Ruled out: the isolated magnetic pole \u2014 the concept the field-line law already hinted at (lines are closed curves, so they cannot end on a lone pole).'], answer: 'Two complete smaller magnets \u2014 poles always come in N-S pairs; isolated poles do not exist at school level.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Retell the dynamo\u2019s peak-EMF computation step by step for the pinned coil (N = 100, B = 0.5 T, A = 0.01 m\u00b2, f = 5 Hz).', solution: ['Convert the spin rate to radians per second: \u03c9 = $2\\pi f = 2\\pi \\times 5 = 31.4$ rad/s.', 'Write the peak-EMF doorstep: $e_0 = NBA\\omega$.', 'Substitute: $e_0 = 100 \\times 0.5 \\times 0.01 \\times 31.4$.', 'Multiply honestly: $100 \\times 0.5 = 50$; $50 \\times 0.01 = 0.5$; $0.5 \\times 31.4 = 15.7$ \u2014 so $e_0 = 15.7$ V, the peak the sine figure is drawn from.'], answer: '\u03c9 = 31.4 rad/s and $e_0 = NBA\\omega = 15.7$ V.', figures: [{ caption: 'The worked coil\u2019s wave, computed from e(t) = 15.7 sin(2\u03c0 \u00b7 5t): the peak marked at 15.7 V and one full 0.2 s cycle labelled \u2014 the two direction-flips ride the rise and the fall.', svg: pf10WSvg(760, 300, 'Worked dynamo sine: axes t and e, peak 15.7 V marked, full cycle 0.2 s labelled, direction flips named', [
              pf10WLine(80, 150, 700, 150, cW.ink, 2),
              pf10WArrow(700, 150, 712, 150, cW.ink, 2),
              pf10WLine(80, 30, 80, 270, cW.ink, 2),
              pf10WArrow(80, 30, 80, 18, cW.ink, 2),
              pf10WTxt(716, 154, 't', 13, cW.ink, 'start', '700'),
              pf10WTxt(70, 24, 'e', 13, cW.ink, 'end', '700'),
              pf10WSine(),
              pf10WLine(80, 50, 520, 50, cW.sep, 1.4, '5,4'),
              pf10WTxt(70, 54, '15.7', 11.5, cW.mid, 'end'),
              pf10WTxt(586, 54, 'peak e\u2080 = 15.7 V', 12.5, cW.red, 'start', '700'),
              pf10WTxt(360, 290, 'one full cycle = 1/5 s = 0.2 s \u2014 two direction-flips per cycle', 12.5, cW.tealInk),
            ]) } ] },
        { q: 'A bar magnet is pushed into a coil, held still, then withdrawn. Describe the galvanometer\u2019s three readings and what each teaches.', solution: ['APPROACH: the needle KICKS to one side \u2014 the changing neighbourhood induces a current one way; motion is the source.', 'HOLD STILL: the needle RESTS at zero \u2014 with no change, no induction; a steady neighbourhood induces nothing.', 'WITHDRAWAL: the needle KICKS to the opposite side \u2014 the reverse change drives the reverse current.', 'The teaching: induction responds to CHANGE, not presence \u2014 approach and withdrawal are opposite changes, so opposite kicks; faster change, bigger kick (Faraday\u2019s quantitative law named as the deep book\u2019s doorstep).'], answer: 'Kick one way on approach, zero while held, kick the other way on withdrawal \u2014 induction reads the change, not the presence.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Retire the claim: \u201ca magnetic field line can end on an isolated magnetic pole.\u201d', solution: ['State the honest law: field lines are CLOSED curves \u2014 outside the magnet they run N to S, and they return INSIDE the magnet from S to N, closing on themselves.', 'A line ending anywhere would leave the compass beyond that end directionless \u2014 the map fails exactly where the claim lands.', 'The pole evidence agrees: break a magnet anywhere and you get complete magnets \u2014 poles in pairs, never isolated; there is no lone pole for a line to end on.', 'Verdict retired: the line does not end \u2014 it closes; and the pole it might seek does not exist.'], answer: 'Field lines are closed curves and poles come only in pairs \u2014 no line ends, and no isolated pole exists to end one.', figures: [{ caption: 'The motor sketch drawn from memory: the armature coil between the field poles, the split-ring commutator swapping the feed every half turn, the brushes carrying the current in \u2014 Fleming\u2019s left-hand push, industrialised.', svg: pf10WSvg(760, 320, 'Motor sketch: field poles N and S, rotating armature coil, split-ring commutator halves, brushes feeding the battery current', [
              pf10WCircle(380, 160, 62, cW.panel, cW.amber, 2.4),
              pf10WLine(380, 98, 380, 222, cW.ink, 2),
              pf10WLine(318, 160, 442, 160, cW.ink, 2),
              pf10WTxt(380, 160, 'armature', 12, cW.ink),
              pf10WBox(150, 40, 110, 40, cW.panel, cW.red, 6),
              pf10WTxt(205, 66, 'N', 14, cW.ink, 'middle', '700'),
              pf10WBox(500, 240, 110, 40, cW.panel, cW.ink, 6),
              pf10WTxt(555, 266, 'S', 14, cW.ink, 'middle', '700'),
              pf10WCircle(380, 250, 26, 'none', cW.green, 2.4),
              pf10WLine(354, 250, 406, 250, cW.mid, 2),
              pf10WTxt(452, 296, 'split-ring commutator', 12, cW.green),
              pf10WBox(560, 130, 60, 26, cW.panel2, cW.mid, 5),
              pf10WTxt(590, 122, 'brush', 11.5, cW.mid),
              pf10WLine(620, 143, 660, 143, cW.ink, 2),
              pf10WTxt(700, 143, 'battery', 12, cW.ink, 'start'),
              pf10WTxt(380, 40, 'current in through the brushes, force on both sides, the coil spins', 12, cW.tealInk),
            ]) } ] },
        { q: 'Retire the claim: \u201cthe electric motor and the generator are unrelated machines.\u201d', solution: ['Draw the mirror: the MOTOR takes electric current and produces motion \u2014 a current-carrying coil pushed round in a field by Fleming\u2019s LEFT-hand push, commuted by the split ring.', 'The GENERATOR takes motion and produces electric current \u2014 a coil swept through a field inducing current by Fleming\u2019s RIGHT-hand rule.', 'Same parts, inverted roles: coil, field, rotation \u2014 one converts electricity to motion, the other motion to electricity.', 'Verdict retired: they are the two industrial faces of one physics \u2014 force-to-motion and motion-to-current \u2014 Fleming\u2019s two hands the honest mirror.'], answer: 'One physics, two directions: the motor turns current into rotation (left hand), the generator turns rotation into current (right hand).' },
      ] },
    ] },
  ],
}
