import type { Lesson } from '../../../src/data/library/types'

/**
 * Thermodynamics — chapter 6 "Entropy" (EXAM-GAP LANE RUN 49). Seat A owns
 * lesson 6.1 'Entropy Earned from the Inequality' only (orchestrator-solo
 * after the gateway wall took the seat's agent three empty waves; the
 * run-37 amendment-5 ladder precedent).
 *
 * VERIFY-FIRST LAW: docs/research/thermodynamics-ch06-wip/pin_check_thermo6.py
 * (61/61 GREEN pre-prose) + scripts/verify-thermo-ch06.ts carry this seat's
 * gate; every pinned number below is engine-governed.
 *
 * PALETTE LAW (seat A): warm census only — greens #16a34a/#166534/#65a30d,
 * teals #0d9488/#0f766e, amber #d97706, orange #ea580c, refusal red #dc2626,
 * panels #fef3c7/#ffedd5, separators #fcd34d, faint dots #5eead4, white.
 * NO blue, NO indigo/violet, NO retired muted set. Strokes >= 1.2px. Every
 * <text> carries the white paint-order halo, except plain-white in-bar value
 * labels on solid fills. SVG text is PLAIN (no math delimiters, no carets,
 * no markdown); minus is U+2212. Helpers carry the seat-A prefix (c6A, f6A,
 * r6A, therm6A*) so the assembler keeps them beside the other seats without
 * collision.
 *
 * SUPERSCRIPT LAW: powers live in KaTeX inside the math delimiters in prose
 * and in the latex fields; plain text (SVG, table cells, headings) uses words
 * or Unicode — never a caret character.
 */

const c6A = { green: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', panelA: '#fef3c7', panelB: '#ffedd5', sep: '#fcd34d', dots: '#5eead4', white: '#ffffff' }
const f6A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r6A = (n: number) => Math.round(n * 100) / 100

const therm6ATxt = (x: number, y: number, s: string, size = 12.5, color: string = c6A.ink, anchor = 'middle', weight = '600') =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r6A(x)}" y="${r6A(y)}" font-family="${f6A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

// plain-white in-bar value label: sits on a solid fill, no halo by the audit's own rule
const therm6AWht = (x: number, y: number, s: string, size = 12.5, anchor = 'middle', weight = '700') =>
  `<text x="${r6A(x)}" y="${r6A(y)}" font-family="${f6A}" font-size="${size}" fill="#ffffff" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const therm6ALine = (x1: number, y1: number, x2: number, y2: number, color: string = c6A.ink, w = 2.4, dash?: string) =>
  `<line x1="${r6A(x1)}" y1="${r6A(y1)}" x2="${r6A(x2)}" y2="${r6A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm6ARect = (x: number, y: number, w: number, h: number, fill: string = c6A.white, stroke: string = c6A.ink, sw = 1.6, rad = 0, dash?: string) =>
  `<rect x="${r6A(x)}" y="${r6A(y)}" width="${r6A(w)}" height="${r6A(h)}" rx="${r6A(rad)}" ry="${r6A(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm6AArrow = (x1: number, y1: number, x2: number, y2: number, color: string = c6A.ink, w = 2.4) => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = x2 - ux * 10
  const by = y2 - uy * 10
  const px = -uy * 4.6
  const py = ux * 4.6
  return therm6ALine(x1, y1, bx, by, color, w) +
    `<polygon points="${r6A(x2)},${r6A(y2)} ${r6A(bx + px)},${r6A(by + py)} ${r6A(bx - px)},${r6A(by - py)}" fill="${color}"/>`
}

const therm6ABadge = (x: number, y: number, w: number, h: number, fill: string, stroke: string, label: string, labelColor: string) =>
  therm6ARect(x, y, w, h, fill, stroke, 1.4, 6) +
  therm6ATxt(x + w / 2, y + h / 2 + 4, label, 10, labelColor, 'middle', '700')

// F1 — the two-reservoir Carnot ledger: −1.5 and +1.5 closing to zero
const therm6AFig1 = (): string => {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A reversible Carnot engine between 600 K and 300 K reservoirs: the hot reservoir loses 1.5 kilojoules per kelvin, the cold reservoir gains 1.5, and the ledgers close to zero." font-family="${f6A}">`)
  p.push(therm6ARect(8, 8, 444, 284, '#fffdf5', c6A.sep, 1.4, 10))
  // hot reservoir band
  p.push(therm6ARect(24, 26, 412, 46, c6A.panelA, c6A.amber, 1.6, 8))
  p.push(therm6ATxt(60, 55, 'HOT RESERVOIR', 12.5, c6A.ink, 'start', '700'))
  p.push(therm6ATxt(200, 55, '600 K', 13, c6A.amber, 'middle', '700'))
  p.push(therm6ATxt(424, 55, '−900 kJ → ΔS = −1.5 kJ/K', 10.5, c6A.ink, 'end', '700'))
  // engine box
  p.push(therm6ARect(168, 108, 124, 64, c6A.white, c6A.green, 2.2, 10))
  p.push(therm6ATxt(230, 134, 'CARNOT', 12.5, c6A.ink, 'middle', '700'))
  p.push(therm6ATxt(230, 152, 'ENGINE', 12.5, c6A.ink, 'middle', '700'))
  p.push(therm6ATxt(230, 168, 'W = 450 kJ', 11, c6A.orange, 'middle', '700'))
  // cold reservoir band
  p.push(therm6ARect(24, 210, 412, 46, c6A.panelB, c6A.orange, 1.6, 8))
  p.push(therm6ATxt(60, 239, 'COLD RESERVOIR', 12.5, c6A.ink, 'start', '700'))
  p.push(therm6ATxt(200, 239, '300 K', 13, c6A.orange, 'middle', '700'))
  p.push(therm6ATxt(424, 239, '+450 kJ → ΔS = +1.5 kJ/K', 10.5, c6A.ink, 'end', '700'))
  // heat arrows
  p.push(therm6AArrow(230, 74, 230, 104, c6A.amber, 2.6))
  p.push(therm6ATxt(258, 96, '900 kJ in', 11, c6A.ink, 'start'))
  p.push(therm6AArrow(230, 174, 230, 206, c6A.orange, 2.6))
  p.push(therm6ATxt(258, 196, '450 kJ out', 11, c6A.ink, 'start'))
  // work arrow
  p.push(therm6AArrow(300, 140, 404, 140, c6A.green, 2.6))
  p.push(therm6ATxt(352, 128, 'work', 11, c6A.green, 'middle', '700'))
  // the closing read
  p.push(therm6ARect(24, 262, 412, 24, c6A.white, c6A.sep, 1.4, 6))
  p.push(therm6ATxt(230, 278, 'ledger total: −1.5 + 1.5 = 0 kJ/K — the reversible engine books nothing', 11.5, c6A.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// F2 — the closed-loop path-A/path-B cycle with the ∮ read
const therm6AFig2 = (): string => {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A reversible cycle on a state plane: path A carries the system from state 1 to state 2, path B carries it back, and the cyclic integral of the reversible exchange is zero." font-family="${f6A}">`)
  p.push(therm6ARect(8, 8, 444, 284, '#fffdf5', c6A.sep, 1.4, 10))
  // axes
  p.push(therm6AArrow(60, 240, 60, 44, c6A.ink, 2))
  p.push(therm6AArrow(60, 240, 400, 240, c6A.ink, 2))
  p.push(therm6ATxt(40, 50, 'T', 13, c6A.ink, 'middle', '700'))
  p.push(therm6ATxt(406, 244, 'S', 13, c6A.ink, 'middle', '700'))
  // the loop: path A (upper arc), path B (lower arc)
  p.push(therm6ALine(120, 170, 300, 110, c6A.green, 3))
  p.push(therm6ALine(300, 110, 120, 170, c6A.amber, 3, '7 5'))
  p.push(therm6AArrow(240, 134, 248, 130, c6A.green, 3))
  p.push(therm6AArrow(200, 144, 192, 148, c6A.amber, 3))
  p.push(therm6ATxt(206, 116, 'path A', 12, c6A.green, 'middle', '700'))
  p.push(therm6ATxt(206, 162, 'path B', 12, c6A.amber, 'middle', '700'))
  // states
  p.push(`<circle cx="120" cy="170" r="5.5" fill="${c6A.ink}"/>`)
  p.push(`<circle cx="300" cy="110" r="5.5" fill="${c6A.ink}"/>`)
  p.push(therm6ATxt(112, 188, 'state 1', 12, c6A.ink, 'middle', '700'))
  p.push(therm6ATxt(310, 100, 'state 2', 12, c6A.ink, 'middle', '700'))
  // the integral read
  p.push(therm6ARect(300, 40, 140, 44, c6A.panelA, c6A.amber, 1.5, 8))
  p.push(therm6ATxt(370, 58, '∮ (δQ/T)rev', 12, c6A.ink, 'middle', '700'))
  p.push(therm6ATxt(370, 74, '= 0 on the loop', 11.5, c6A.tealInk, 'middle', '700'))
  p.push(therm6ATxt(230, 268, 'the same two states, the same ΔS — the path only carries the certificate', 11.5, c6A.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

export const therm6ABlocks: Lesson['blocks'] = [
  { kind: 'heading', text: 'The Law the Ledger Needs' },
  { kind: 'para', text: 'Chapter 5 left us with a direction and a ceiling. The Kelvin-Planck and Clausius statements priced what no cycle device may do, the reversible census catalogued the defects that make real processes lossy, and the Carnot ceiling $\\eta = 1 - T_L/T_H$ fixed the best any engine between two reservoirs can ever convert. What that chapter never gave us was a PROPERTY to carry the direction — a bookkeeping quantity that is bigger after every spontaneous exchange, zero only on the reversible edge, and the same between two fixed states however the journey runs. This chapter builds it, and the tool that earns it is one inequality.' },
  { kind: 'para', text: 'The inequality belongs to Rudolf Clausius, the same physicist whose 1850 statement of the second law opened chapter 5. In the form we need, it reads over a whole cycle: take every exchange of heat δQ between the system and its boundary, divide each by the absolute temperature T at the boundary spot where that exchange happens, and add them around the loop. The sum can never be positive. That single sentence is the whole chapter-6 engine: $\\oint \\frac{\\delta Q}{T} \\le 0$, with equality for reversible cycles and strict inequality for irreversible ones.' },
  { kind: 'callout', tone: 'definition', title: 'The Clausius inequality', text: 'For any cycle, $\\oint \\frac{\\delta Q}{T} \\le 0$, where δQ is the heat exchanged with the system through an infinitesimal part of the boundary and T the absolute temperature at that spot: the equality holds when the cycle is reversible, the strict inequality when it is irreversible. A cycle reading a POSITIVE sum is impossible.' },
  { kind: 'para', text: 'Two readings of the sign matter from the start. The equality, $\\oint (\\delta Q/T)_{rev} = 0$, is the reversible certificate — everything the loop exchanges is booked at a temperature that belongs to the system itself, and the loop closes clean. The strict inequality is the irreversibility receipt: the loop lost something it cannot book, and chapter 6.4 will price exactly that loss. The inequality never hands out a positive number, because a cycle that created more transfer-per-kelvin than it destroyed would let heat climb out of nowhere — the impossible device F5 crosses out.' },
  { kind: 'para', text: 'Notice what the inequality does NOT claim. It says nothing about how much heat a cycle may move, nothing about efficiency directly, and nothing about any single leg of a journey — a reversible expansion can carry a big positive exchange with perfect legality. The law binds only the CLOSED LOOP, the place where every real device must return to its beginning and face the total. That is why the exam asks about cycles so relentlessly: the loop is where no bookkeeping trick can hide, and the inequality is the auditor that never accepts a positive total.' },
  { kind: 'heading', text: 'The Inequality Earns a Property' },
  { kind: 'para', text: 'The remarkable move is to run the inequality on a cycle assembled from TWO reversible paths. Let a system travel from state 1 to state 2 along a reversible path A, then return from 2 to 1 along a different reversible path B. The loop is reversible, so its cyclic integral is zero: the A-leg plus the B-leg sum to nothing. But the B-leg runs backwards, which flips its sign — so the A-integral from 1 to 2 equals minus the B-integral from 2 to 1, which is the B-integral from 1 to 2. The integral of $\\delta Q/T$ between two fixed states is the SAME on both reversible paths (F2 draws exactly this).' },
  { kind: 'derivation', title: 'Entropy from the reversible cycle', statement: 'The Clausius inequality applied to a two-path reversible cycle defines a state function.', steps: [
    { label: 'Write the loop', formula: '\\oint \\left(\\frac{\\delta Q}{T}\\right)_{rev} = \\int_{1,A}^{2} \\left(\\frac{\\delta Q}{T}\\right)_{rev} + \\int_{2,B}^{1} \\left(\\frac{\\delta Q}{T}\\right)_{rev} = 0', explanation: 'The reversible cycle 1→2→1 decomposes into the two reversible legs; the inequality binds their sum to zero.' },
    { label: 'Flip the return leg', formula: '\\int_{2,B}^{1} \\left(\\frac{\\delta Q}{T}\\right)_{rev} = -\\int_{1,B}^{2} \\left(\\frac{\\delta Q}{T}\\right)_{rev}', explanation: 'Integrating the same reversible path backwards negates the integral — the path itself is unchanged.' },
    { label: 'Read the equality', formula: '\\int_{1,A}^{2} \\left(\\frac{\\delta Q}{T}\\right)_{rev} = \\int_{1,B}^{2} \\left(\\frac{\\delta Q}{T}\\right)_{rev}', explanation: 'Two different reversible paths between the same states carry the SAME integral: it depends on the states only.' },
    { label: 'Name the property', formula: 'S_2 - S_1 = \\int_{1}^{2} \\left(\\frac{\\delta Q}{T}\\right)_{rev}', explanation: 'A state function S — entropy — exists with units of joules per kelvin (J/K, kJ/K, and per unit mass kJ/(kg·K)).' },
  ], result: 'Entropy is a property: $S_2 - S_1 = \\int (\\delta Q/T)_{rev}$ between fixed states, path-independent, in $\\mathrm{kJ/K}$.' },
  { kind: 'para', text: 'The subscript rev is a certificate for the PATH we integrate along, never a claim that the real process was reversible. This is the point students slip on most often, so it earns its own caution below. A real compression with friction still connects state 1 to state 2; to compute its ΔS we draw ANY reversible path between those same states and integrate along it. The irreversibility of the actual journey shows up not in ΔS but in the strict inequality — and in the generation ledger that 6.4 prices.' },
  { kind: 'callout', tone: 'warn', title: 'ΔS is not the actual δQ/T integral', text: 'For an irreversible process, $\\Delta S \\ne \\int \\delta Q/T$ along the actual path — the actual integral is smaller, which is exactly what the strict `<` of the inequality records. To compute ΔS, integrate along ANY reversible path between the same two states. The `rev` subscript certifies the integration path, not the process.' },
  { kind: 'para', text: 'A boundary note belongs beside the new property before the ledgers begin. Entropy is EXTENSIVE - it scales with the size of the system - which is why the books can be kept per kilogram for a flowing device and then multiplied by the mass flow when the whole plant is judged. It is also additive across subsystems: the composite ledger of this lesson is nothing deeper than the additivity of the property itself. Both habits - the per-kilogram book and the summed composite - ride on nothing more exotic than extensivity, and they carry every ledger in the pages that follow.' },
  { kind: 'callout', tone: 'historical', title: 'The word is young', text: 'Clausius coined entropy in 1865, deliberately shaping the word after energy and from the Greek tropē (transformation): he wanted the new property to rhyme with energy because both are state functions measured on the system, while only one of them books a direction. The inequality itself grew out of his 1850s papers on the mechanical theory of heat.' },
  { kind: 'heading', text: 'Reservoir Ledgers' },
  { kind: 'para', text: 'A reservoir holds its temperature fixed no matter what it gives or takes — that is the idealization behind every heat engine of chapter 5. For such a body the entropy book is almost trivial: a heat amount Q handed over reversibly at constant T moves the reservoir by $\\Delta S = Q/T$. The sign carries the direction: heat OUT books negative, heat IN books positive. With that one line, the whole two-reservoir drama of a heat engine becomes arithmetic on two ledgers.' },
  { kind: 'example', title: 'Book the reversible Carnot engine: 900 kJ drawn at 600 K, 450 kJ rejected at 300 K', steps: [
    'Split the composite: the engine itself runs a closed cycle, so its own ΔS is zero — only the two reservoirs carry the book.',
    'Take the hot reservoir: it loses 900 kJ at 600 K, so its ledger reads −900/600 = −1.5 kJ/K.',
    'Now, the cold reservoir: it gains 450 kJ at 300 K, so its ledger reads +450/300 = +1.5 kJ/K.',
    'Sum the composite: −1.5 + 1.5 = 0 kJ/K exactly — the ledger closes, and F1 draws the closing read.',
    'Hence, the zero total is the reversible signature: the engine converted W = 450 kJ at η = 0.5, exactly the Carnot ceiling 1 − 300/600 = 0.5 from chapter 5.3.',
  ], answer: 'ΔS total = 0 kJ/K: the reversible engine books nothing.' },
  { kind: 'para', text: 'A small read fixes the scale: 2000 J exchanged reversibly at a constant 500 K moves that body by 2000/500 = 4 J/K. The same heat at a colder temperature would move it MORE — entropy per joule is richer where temperature is lower, which is why rejecting heat to a cold reservoir is so generous a book and why the ceiling of chapter 5 exists at all. Notice too what did NOT enter: the engine\u2019s own cycle. Property changes belong to states, and a cycle returns to its state.' },
  { kind: 'para', text: 'The sign discipline deserves its own drill because every later ledger inherits it. Heat OUT of a body books negative — the body\u2019s stored book shrinks; heat IN books positive — the book grows. Work never appears in an entropy ledger at all: work is energy transferred without a temperature, and the property counts only heat carried per kelvin. That is why the F1 drawing shows a work arrow leaving the engine box but no work term in either reservoir book — the ledgers are heat books only, and the work sits between them as the difference of two heat numbers.' },
  { kind: 'para', text: 'The composite view is the second habit to build here. Whenever an exchange touches two bodies, draw BOTH books and sum them — the composite is what the second law actually watches. A reversible exchange closes the composite at zero, an irreversible one opens it positive, and an impossible one would close it NEGATIVE, which is the giveaway. Single-body books can shrink legally all day long; only the composite has the no-close rule. Nearly every exam trap in this chapter is a single book quoted where the composite was the one being judged.' },
  { kind: 'heading', text: 'The T-s Diagram and the Area Read' },
  { kind: 'para', text: 'Since $dS = (\\delta Q)_{rev}/T$, rearranging gives $\\delta Q_{rev} = T\\,dS$ — and the integral over any reversible path is $Q_{rev} = \\int T\\,dS$: the AREA under the path drawn on temperature-entropy axes. This is the T-s diagram\u2019s whole power: what a P-v diagram does for boundary work, T-s does for reversible heat. The constant-temperature isotherm is a horizontal line, so its area is a rectangle: T times the entropy span.' },
  { kind: 'example', title: 'Read the rectangle: a 400 K isotherm spanning 1.5 kJ/K', steps: [
    'Split the read: on T-s axes the isotherm at 400 K is horizontal between S and S + 1.5 kJ/K.',
    'Take the area: a rectangle of height 400 K and width 1.5 kJ/K holds 400 × 1.5 = 600 kJ.',
    'Check the ledger: the body received 600 kJ reversibly at 400 K, so ΔS = 600/400 = 1.5 kJ/K — the read closes both ways, and F3 shades the rectangle.',
    'Hence, the area under a reversible path IS the reversible heat — the T-s diagram is the heat engine\u2019s natural sketchpad.',
  ], answer: 'Q = 600 kJ for the 400 K isotherm over 1.5 kJ/K.' },
  { kind: 'para', text: 'The Carnot cycle of chapter 5 was a rectangle on T-s all along — that is no accident but the deepest reason the cycle is reversible: every stroke books its heat at the system\u2019s own temperature, so the loop\u2019s upper and lower areas are exactly the two reservoir books. Run the stroke numbers once to see the machinery: hot isotherm at 600 K over ΔS = 0.4 kJ/K, cold isotherm at 300 K over the same span. F4 draws the loop.' },
  { kind: 'para', text: 'The area read also gives the T-s sketch its quick-answer grammar, and it is worth listing the shapes before the exercises use them. A horizontal isotherm reads T × ΔS. A vertical reversible adiabatic carries δQ = 0, so it runs straight up the S axis and books nothing — the isentrope is the free wall of every engine sketch. A cycle encloses its net work between its top and bottom bands, exactly as F4\u2019s rectangle does. With those three shapes, almost every cycle question in the exam becomes a rectangle, a staircase, or both — no integration required.' },
  { kind: 'example', title: 'The Carnot rectangle: TH = 600 K, TL = 300 K, ΔS = 0.4 kJ/K per stroke', steps: [
    'Split the strokes: the hot isotherm takes in 600 × 0.4 = 240 kJ; the cold isotherm rejects 300 × 0.4 = 120 kJ.',
    'Take the work: the enclosed area is 240 − 120 = 120 kJ, which the first law confirms as W.',
    'Check the ceiling: η = 120/240 = 0.5, and 1 − 300/600 = 0.5 — the rectangle is the ceiling drawn as geometry.',
    'Hence, the T-s rectangle converts the Carnot engine into a picture: heat in is the top band, heat out the bottom band, work the height between.',
  ], answer: 'Q_in = 240 kJ, Q_out = 120 kJ, W = 120 kJ, η = 0.5.' },
  { kind: 'callout', tone: 'exam', title: 'GATE and university papers', text: 'GATE 2026 ME Section 3 prices the second-law line and \'availability and irreversibility\' verbatim, and the T-s area read is the fastest instrument on both: cycle work questions dissolve into enclosed areas, and the reservoir-ledger arithmetic (ΔS = Q/T with signs) is a one-line check on almost any entropy question. Expect it as exam-style short work every year.' },
  { kind: 'heading', text: 'Path Independence, Run with Numbers' },
  { kind: 'para', text: 'The property claim deserves one numerical stroll. Between fixed states, suppose a reversible isotherm at 500 K carries 1000 kJ into a body: the ledger reads +1000/500 = +2 kJ/K. Now imagine a two-step reversible detour — the same body carried first along some reversible path at lower temperature, then brought to the same final state along another isotherm. However the detour distributes the heat, the TOTAL must still come to +2 kJ/K, because the start and end states have not moved. Any reversible path B drawn between the same states returns the same integral as path A — that is F2\u2019s whole message, now with numbers attached.' },
  { kind: 'para', text: 'The detour argument also explains why the integration path can be entirely fictional. No real body ever needs to actually traverse the chosen reversible route; the route exists on paper to carry the certificate from one state to the other. The steam table\u2019s absolute entropy values were computed along such paper paths from a reference state, and every reader since has inherited the same freedom: pick the path whose arithmetic is cheapest, and the property cannot tell the difference. Exam questions exploit exactly this — the shortest reversible route between the printed states is almost always the intended one.' },
  { kind: 'equation', latex: '\\oint \\frac{\\delta Q}{T} \\le 0', note: 'the Clausius inequality over any cycle — `=` reversible, `<` irreversible, `>` impossible; δQ positive into the system, T the absolute boundary temperature.' },
  { kind: 'equation', latex: '\\Delta S = S_2 - S_1 = \\int_1^2 \\left(\\frac{\\delta Q}{T}\\right)_{rev}', note: 'the property the equality earns — the same integral on every reversible path between the states.' },
  { kind: 'callout', tone: 'insight', title: 'Why this matters beyond the exam', text: 'Path independence is what makes entropy a design quantity: a turbine\u2019s inlet and outlet states fix Δs no matter how badly the blades chewed the flow, so the entropy book can be kept on PROPERTY tables alone. Every steam-table entry of chapter 3 is an absolute entropy precisely because the property is path-independent — the tables could not exist otherwise.' },
  { kind: 'terms', items: [
    { term: 'Clausius inequality', def: 'The cyclic statement $\\oint \\delta Q/T \\le 0$: zero for reversible cycles, negative for irreversible ones, never positive.' },
    { term: 'Entropy (S)', def: 'The state function earned from the inequality, with $\\Delta S = \\int (\\delta Q/T)_{rev}$ between fixed states; units J/K.' },
    { term: 'State function', def: 'A quantity fixed by the state alone — its change depends on the end states and never on the path taken between them.' },
    { term: 'Reversible path', def: 'A frictionless, quasistatic idealization used as the integration certificate for computing ΔS between real end states.' },
    { term: 'Reservoir', def: 'An ideal body at fixed temperature; a reversible exchange of Q with it moves the reservoir by exactly Q/T.' },
    { term: 'T-s diagram', def: 'The temperature-entropy plane on which the area under a reversible path equals the reversible heat exchanged.' },
    { term: 'Entropy ledger', def: 'The signed book of ΔS = Q/T over every exchange of a process; the composite ledger closes on reversible journeys.' },
  ] },
  { kind: 'heading', text: 'What the Inequality Forbids' },
  { kind: 'para', text: 'The inequality\u2019s teeth are in its signs, and they are worth a table. A reversible cycle closes its book exactly: nothing generated. An irreversible cycle opens the book by a positive amount — the generation that 6.4 prices per device. And a cycle that would read a POSITIVE cyclic integral is not merely lossy but impossible: it would manufacture transfer-per-kelvin from nothing, the arithmetic face of the perpetuum mobile of the second kind that chapter 5 banned by statement and this chapter bans by ledger.' },
  { kind: 'table', caption: 'The three verdicts of the Clausius inequality', head: ['Cyclic integral', 'Cycle class', 'Entropy generated', 'Verdict'], rows: [
    ['$\\oint \\frac{\\delta Q}{T} = 0$', 'reversible', 'S_gen = 0', 'the honest ideal'],
    ['$\\oint \\frac{\\delta Q}{T} < 0$', 'irreversible', 'S_gen > 0 (priced in 6.4)', 'every real device'],
    ['$\\oint \\frac{\\delta Q}{T} > 0$', '—', 'negative generation', 'impossible: a PMM2'],
  ] },
  { kind: 'para', text: 'The forbidden row is worth one sentence of care. A device whose loop read positive would convert heat entirely into work over a cycle — it would drain one reservoir and give nothing back — which is precisely the Kelvin-Planck violation. The ledger and the statements of chapter 5 are the same law in two languages: the statements say it in words, the inequality says it in arithmetic, and the property the equality earns is the bridge between them.' },
  { kind: 'callout', tone: 'theorem', title: 'The statements stand behind the ledger', text: 'The Clausius inequality is equivalent to the second law\u2019s statements: a loop reading a positive integral could drive a composite that moves heat from cold to hot with no other effect (Clausius violated), or converts a single reservoir\u2019s heat entirely to work (Kelvin-Planck violated). One proof serves both directions — the chapter-5 equivalence argument is the ledger\u2019s ancestor.' },
  { kind: 'figure', caption: 'F1 — the two-reservoir ledger of the reversible Carnot engine: −1.5 kJ/K at the hot end, +1.5 kJ/K at the cold end, total zero', svg: therm6AFig1() },
  { kind: 'figure', caption: 'F2 — the two-path reversible cycle on the state plane: the A and B integrals between fixed states agree, so the loop closes to zero', svg: therm6AFig2() },
  { kind: 'heading', text: 'The Scale and the Units of ΔS' },
  { kind: 'para', text: 'Entropy\u2019s unit deserves a paragraph of respect because it carries the physics. Dividing heat by temperature makes the unit J/K, and per unit mass kJ/(kg·K) — the same unit the steam tables of chapter 3 print. A joule handed over at 1 K books a full joule per kelvin; at 300 K the same joule books three-thousandths of that. The unit is therefore a per-kelvin density of heat, and the reservoir arithmetic above is just that density in action. When the exam prints a table value like s = 6.9 kJ/(kg·K), it is reading an absolute entropy measured upward from the property\u2019s reference state — the path-independence is what made tabulating it legal.' },
  { kind: 'para', text: 'The scale of the numbers is worth feeling once. The chapter\u2019s ledgers run in tenths of kJ/K because the heat books run in hundreds of kJ: 900 kJ at 600 K is 1.5 kJ/K. A 4 J/K entry is a 2000 J pocket exchange. Both sizes obey the same inequality — the law never cares how grand the process is, only that the book cannot open downward over a cycle. That scale-free quality is what makes the ledger useful for everything from a power plant\u2019s boiler to a 2 kJ pulse in a calorimeter.' },
  { kind: 'para', text: 'A caution about units closes the census, because unit slips are the cheapest way to lose an exam mark here. Temperatures enter as ABSOLUTE kelvin — 300 K, never 27 °C — and the division only makes sense in J/K or kJ/K with the heat in matching units: 900 kJ over 600 K is 1.5 kJ/K, while 900000 J over 600 K is 1500 J/K, the same book in a different shirt. Keep one unit family per problem and the arithmetic stays one line; mix them and even the honest ledger lies.' },
  { kind: 'para', text: 'One more instrument enters here because the next three lessons will lean on it: the STATE POSTULATE\u2019s promise that two independent properties fix the state, so ΔS can always be unfolded from two property tables — for an ideal gas from T and P (6.2), for a two-phase state from quality (chapter 3\u2019s craft), for an incompressible solid from T alone. The inequality earned the property; property relations price it. That division of labor is the chapter\u2019s architecture, and it is why 6.1 stays deliberately light on formulas: the engine of this lesson is the EARNING, not the pricing.' },
  { kind: 'callout', tone: 'definition', title: 'The state postulate at work', text: 'Two independent intensive properties fix a simple compressible system\u2019s state. Entropy joins that census as a property, so $\\Delta S$ is always recoverable from the states — through the TdS relations of 6.2, the air tables, or the steam tables. The reversible path is only ever the certificate, never a physical requirement.' },
  { kind: 'para', text: 'A closing word on what this lesson does NOT yet attempt: it never prices the generation that the strict `<` records, and it never unfolds ΔS into computable property formulas. Both are deliberate deferrals — the first belongs to 6.4, whose balance equation turns the inequality into a per-process meter; the second belongs to 6.2, whose TdS relations are the algebra the property deserves. The discipline of building one floor at a time is the same discipline the ledgers teach: book only what the state earns, and price only what the process spends.' },
  { kind: 'terms', items: [
    { term: 'Entropy generation', def: 'The positive book a real process opens — the gap between the actual exchange book and the reversible certificate; priced in 6.4.' },
    { term: 'Carnot ceiling', def: 'The bound $\\eta = 1 - T_L/T_H$ of chapter 5, re-read here as the ledger\u2019s refusal to let any composite book close.' },
    { term: 'PMM2', def: 'The perpetuum mobile of the second kind — a claimed single-reservoir engine whose positive cyclic integral the inequality refuses.' },
    { term: 'Isentropic (preview)', def: 'The constant-entropy ideal of 6.3: reversible AND adiabatic, so the property book stays closed between the device\u2019s states.' },
    { term: 'Absolute entropy', def: 'A tabulated value of S measured from a reference state — legal precisely because the property is path-independent.' },
    { term: 'Composite ledger', def: 'The sum of every book touched by an exchange — system plus surroundings; the composite of a reversible journey closes at zero.' },
  ] },
  { kind: 'heading', text: 'Closing the Chapter\u2019s Ledger' },
  { kind: 'para', text: 'What should travel with you from this lesson is a short list, and the chapter\u2019s remaining lessons are its expansion. The inequality is the gate; the equality earns the property; the property is path-independent; reservoirs book at Q/T with signs; T-s areas are reversible heat; the impossible row is the statements in arithmetic. Everything that follows — the TdS pricing of 6.2, the isentropic benchmarks of 6.3, the generation books of 6.4, the spontaneous direction of 6.5 — is this lesson\u2019s machinery turned to a different register.' },
  { kind: 'callout', tone: 'insight', title: 'The one-line summary', text: 'The inequality gates every cycle, the equality mints the property, and the property makes the books auditable: reservoirs at Q/T, areas on T-s, tables from the states. Everything the chapter prices later is this lesson read at a different depth \u2014 keep the three signs (`=`, `<`, `>`) in one pocket and the property in the other.' },
  { kind: 'para', text: 'The recap in roman order:' },
  { kind: 'list', marker: 'roman', items: [
    'the Clausius inequality $\\oint \\delta Q/T \\le 0$ governs every cycle: `=` reversible, `<` irreversible, `>` impossible;',
    'a reversible cycle\u2019s zero integral splits into path-independent state integrals, earning entropy as a property;',
    'ΔS between fixed states is computed on ANY reversible path — the rev subscript certifies the path, not the process;',
    'reservoir books read ΔS = Q/T with heat-out negative and heat-in positive; the reversible engine\u2019s composite ledger closes to zero;',
    'on T-s axes the area under a reversible path is the reversible heat, and the Carnot cycle is a rectangle whose bands are the two reservoir books;',
    'a positive cyclic integral is a PMM2 — the ledger version of the chapter-5 ban.',
  ] },
  { kind: 'para', text: 'And the impossible row earns its own picture, because crossing it out is half the chapter\u2019s discipline. F5 draws the claim that cannot be: an engine that would read $\\oint \\delta Q/T > 0$, taking 500 kJ from one reservoir and returning nothing. The ledger refuses the arithmetic — no cold book exists for the composite to close — and the statements of chapter 5 refuse it in words. Between them stands this lesson\u2019s real product: a property whose books close exactly on the honest ideal and open forever on everything real.' },
  { kind: 'para', text: 'One last habit belongs in the pocket: before trusting any entropy answer, ask which PATH the book was read along and whether that path was reversible. If the numbers came from a reservoir division, an isotherm area, or a property table, the certificate holds; if they came from an actual heating curve on an irreversible journey, the number is not ΔS at all but the smaller actual integral — the receipt of generation. That one question separates the correct answers from the plausible ones in every entropy section of every exam paper this shelf has priced.' },
  { kind: 'figure', caption: 'F3 — the T-s rectangle shaded: the 400 K isotherm over 1.5 kJ/K spans 600 kJ of reversible heat', svg: therm6AFig3() },
  { kind: 'figure', caption: 'F4 — the Carnot rectangle on T-s: the 600 K and 300 K bands over 0.4 kJ/K give 240, 120 and a 0.5 read', svg: therm6AFig4() },
  { kind: 'figure', caption: 'F5 — the impossible row crossed out: a single-reservoir loop claiming a positive cyclic integral is the PMM2 the ledger refuses', svg: (() => {
    const p: string[] = []
    p.push(`<svg viewBox="0 0 460 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The impossible cycle: an engine box drawing 500 kilojoules from a single 600 K reservoir with zero rejection, the claimed positive cyclic integral crossed out in red as a PMM2." font-family="${f6A}">`)
    p.push(therm6ARect(8, 8, 444, 224, '#fffdf5', c6A.sep, 1.4, 10))
    p.push(therm6ARect(24, 26, 412, 46, c6A.panelA, c6A.amber, 1.6, 8))
    p.push(therm6ATxt(60, 55, 'SINGLE RESERVOIR', 12.5, c6A.ink, 'start', '700'))
    p.push(therm6ATxt(210, 55, '600 K', 13, c6A.amber, 'middle', '700'))
    p.push(therm6ATxt(424, 55, '−500 kJ → −0.83 kJ/K', 10.5, c6A.ink, 'end', '700'))
    p.push(therm6ARect(168, 106, 124, 60, c6A.white, c6A.red, 2.2, 10))
    p.push(therm6ATxt(230, 132, 'CLAIMED', 12.5, c6A.red, 'middle', '700'))
    p.push(therm6ATxt(230, 150, 'ENGINE', 12.5, c6A.red, 'middle', '700'))
    p.push(therm6ATxt(230, 196, 'no rejection: the cold book is empty', 11, c6A.red, 'middle', '700'))
    p.push(therm6AArrow(230, 74, 230, 102, c6A.amber, 2.6))
    p.push(therm6ATxt(258, 94, '500 kJ in', 11, c6A.ink, 'start'))
    p.push(therm6AArrow(300, 136, 404, 136, c6A.orange, 2.6))
    p.push(therm6ATxt(352, 124, 'all of it as work', 11, c6A.orange, 'middle', '700'))
    p.push(therm6ALine(140, 104, 320, 168, c6A.red, 3))
    p.push(therm6ALine(140, 168, 320, 104, c6A.red, 3))
    p.push(therm6ARect(24, 208, 412, 20, c6A.white, c6A.sep, 1.4, 6))
    p.push(therm6ATxt(230, 222, '∮ δQ/T would read +0.83 kJ/K — positive — the ledger says impossible', 11, c6A.tealInk, 'middle', '700'))
    p.push('</svg>')
    return p.join('')
  })() },
  { kind: 'formula', name: 'The Clausius inequality', latex: '\\oint \\frac{\\delta Q}{T} \\le 0', note: 'zero for reversible cycles, negative for irreversible ones, never positive — the gate the property is earned through.' },
  { kind: 'formula', name: 'Entropy as a property', latex: 'dS = \\left(\\frac{\\delta Q}{T}\\right)_{rev}, \\quad \\Delta S = \\int_1^2 \\left(\\frac{\\delta Q}{T}\\right)_{rev}', note: 'the integration path is any reversible route between the same states; units J/K.' },
  { kind: 'formula', name: 'Reservoir ledger', latex: '\\Delta S = \\frac{Q}{T}', note: 'a reservoir at fixed T: heat out negative, heat in positive — the −1.5/+1.5 closing read.' },
  { kind: 'formula', name: 'The T-s area read', latex: 'Q_{rev} = \\int T\\,dS', note: 'area under the reversible path on T-s axes; the 400 K × 1.5 kJ/K rectangle spans 600 kJ.' },
  { kind: 'formula', name: 'The impossible row', latex: '\\oint \\frac{\\delta Q}{T} > 0 \\;\\Rightarrow\\; \\text{PMM2}', note: 'a positive cyclic integral converts one reservoir\u2019s heat entirely to work — banned by ledger and by statement.' },
  { kind: 'quiz', title: 'Six-minute self-check', items: [
    { q: 'A reversible cycle\u2019s Clausius integral reads:', options: ['strictly negative', 'positive', 'zero', 'any sign, path-dependent', 'undefined without a reservoir'], answer: 2, explain: 'The equality is the reversible certificate: every exchange is booked at the system\u2019s own temperature and the loop closes clean. Strictly negative is the irreversible cycle\u2019s receipt, positive is the impossible row, and path-dependence belongs to non-property quantities — ΔS between states is path-independent.' },
    { q: '900 kJ is drawn reversibly from a reservoir at 600 K and 450 kJ is delivered to one at 300 K. The composite ledger reads:', options: ['zero — −1.5 kJ/K and +1.5 kJ/K close exactly', '−1.5 kJ/K', '+1.5 kJ/K', '+3.0 kJ/K', '+0.5 kJ/K'], answer: 0, explain: 'The hot reservoir books −900/600 = −1.5 kJ/K and the cold one +450/300 = +1.5 kJ/K; the sum is exactly zero, the reversible signature (and η = 0.5 equals the 600/300 K ceiling). The non-zero options would correspond to an irreversible or impossible book — the whole point of F1.' },
    { q: 'To compute ΔS of a REAL (irreversible) process between states 1 and 2 you must:', options: ['integrate δQ/T along the actual path', 'integrate δQ/T along any reversible path between the same states', 'add the generated entropy to the actual integral', 'use only the heat actually transferred at the boundary', 'give up: ΔS cannot be computed for irreversible processes'], answer: 1, explain: 'ΔS is a property: any reversible path between the same two states returns the same integral. The actual path\u2019s integral is smaller (the strict `<`), and the missing piece is the generation 6.4 prices — not part of ΔS. Option A is the classic trap the warn callout crosses out.' },
    { q: 'On T-s axes, the reversible heat exchanged along a path equals:', options: ['the slope of the path', 'the area to the left of the path', 'the path length', 'twice the enclosed area', 'the area under the path'], answer: 4, explain: 'Since $Q_{rev} = \\int T\\,dS$, the area under the reversible path is the heat — the 400 K isotherm over 1.5 kJ/K spans the 600 kJ rectangle of F3. The slope IS the temperature, not the heat; area to the left has no meaning on these axes.' },
    { q: 'A claimed engine takes 500 kJ from a single 600 K reservoir each cycle and delivers 500 kJ of work. Its cyclic integral is:', options: ['zero, so it is legal', '−0.83 kJ/K — merely irreversible', 'uncomputable without T-s data', '+0.83 kJ/K — impossible, a PMM2', 'positive but legal for an ideal gas'], answer: 3, explain: 'The single reservoir books −500/600 ≈ −0.83 kJ/K, the engine\u2019s cycle books nothing, and no cold book exists — the composite would read positive, the impossible row of F5 and the PMM2 chapter 5 banned. The first law is satisfied (500 kJ in, 500 kJ out), which is exactly why this is a SECOND-law violation, not an energy error.' },
  ] },
  { kind: 'exercises', title: 'Graded exercises', sets: [
    { level: 'L1', questions: [
      { q: '3000 J is exchanged reversibly with a body at a constant 600 K. Book the body\u2019s ΔS.', solution: [
        'Split the read: a reversible exchange at constant temperature integrates to ΔS = Q/T directly.',
        'Take the numbers: 3000/600 = 5 J/K.',
        'Check the scale: the same 3000 J at 300 K would have booked 10 J/K - the colder the body, the richer the book, which is the whole register the ceiling rides on.',
        'Hence, the body\u2019s book opens by 5 J/K if the heat entered, or reads −5 J/K if it left.',
      ], answer: 'ΔS = 5 J/K (into the body)' },
      { q: 'State the sign the Clausius integral takes for a reversible cycle, and what property that sign earns.', solution: [
        'Split the statement: for a reversible cycle the loop integral $\\oint (\\delta Q/T)_{rev}$ is exactly zero.',
        'Take the consequence: a two-path cycle then shows the state integrals agree, so a state function S exists with ΔS = ∫(δQ/T)rev.',
        'Hence, the equality is the certificate that earns entropy as a path-independent property.',
      ], answer: 'zero — and it earns entropy as a state function' },
    ] },
    { level: 'L2', questions: [
      { q: 'A 400 K reservoir hands out 800 J reversibly. Book the reservoir\u2019s ΔS with its sign.', solution: [
        'Split the ledger: heat OUT of a reservoir books negative at the reservoir\u2019s fixed temperature.',
        'Take the ratio: −800/400 = −2 J/K.',
        'Hence, the reservoir\u2019s book reads −2 J/K.',
      ], answer: 'ΔS = −2 J/K' },
      { q: 'A 350 K isotherm spans an entropy increase of 2 kJ/K on a T-s diagram. What reversible heat does the area read?', solution: [
        'Split the geometry: the area under a horizontal isotherm is the rectangle T × ΔS.',
        'Take the product: 350 × 2 = 700 kJ.',
        'Check the book: the receiving body opens by 700/350 = +2 kJ/K, matching the span the isotherm was drawn over.',
        'Hence, the reversible heat along that isotherm is 700 kJ — and the receiving body\u2019s book opens by exactly +2 kJ/K.',
      ], answer: 'Q = 700 kJ' },
      { q: 'Compute ΔS for 2 kJ exchanged reversibly at a constant 500 K, and state which ledger unit you used.', solution: [
        'Split the read: ΔS = Q/T with Q = 2000 J and T = 500 K.',
        'Take the ratio: 2000/500 = 4 J/K.',
        'Hence, the book reads +4 J/K — joules per kelvin, the property\u2019s native unit.',
      ], answer: 'ΔS = +4 J/K' },
    ] },
    { level: 'L3', questions: [
      { q: 'Exam-style: a Carnot engine runs its isotherms between 600 K and 300 K with ΔS = 0.4 kJ/K per stroke. Read Q_in, Q_out, W and η from the rectangle.', solution: [
        'Split the strokes: the hot band is 600 × 0.4 = 240 kJ; the cold band is 300 × 0.4 = 120 kJ.',
        'Take the enclosed area: W = 240 − 120 = 120 kJ, the height between the bands on T-s axes.',
        'Check the ceiling: η = 120/240 = 0.5 and 1 − 300/600 = 0.5 agree — F4\u2019s rectangle is the ceiling drawn as geometry.',
        'Hence, Q_in = 240 kJ, Q_out = 120 kJ, W = 120 kJ, η = 0.5.',
      ], answer: 'Q_in 240 kJ, Q_out 120 kJ, W 120 kJ, η 0.5' },
      { q: 'The reversible engine of F1 (900 kJ at 600 K, reject 450 kJ at 300 K): book BOTH reservoir ledgers and the composite total.', solution: [
        'Split the composite: the engine\u2019s own cycle books zero, so only the reservoirs carry the ledger.',
        'Take the hot book: −900/600 = −1.5 kJ/K; the cold book: +450/300 = +1.5 kJ/K.',
        'Sum them: −1.5 + 1.5 = 0 kJ/K — the reversible ledger closes exactly.',
        'Hence, the zero total is the reversible signature, and the W = 450 kJ sits at the Carnot ceiling.',
      ], answer: '−1.5 + 1.5 = 0 kJ/K (reversible)' },
      { q: 'Exam-style: a cycle\u2019s Clausius integral reads −0.2 kJ/K. What entropy was generated over the cycle, and why can the cycle itself book no property change?', solution: [
        'Split the book: a cycle returns to its state, so the system\u2019s ΔS over the loop is zero.',
        'Take the balance: 0 = ∮δQ/T + S_gen, so S_gen = −(−0.2) = +0.2 kJ/K.',
        'Hence, the cycle generated +0.2 kJ/K — the strict `<` receipt that 6.4 prices per device.',
      ], answer: 'S_gen = +0.2 kJ/K' },
    ] },
    { level: 'L4', questions: [
      { q: 'Exam-style: the same 600/300 K engine takes QH = 900 kJ but rejects QL = 540 kJ (η = 0.4). Book the composite ledger and state the verdict.', solution: [
        'Split the ledgers: hot −900/600 = −1.5 kJ/K; cold +540/300 = +1.8 kJ/K.',
        'Sum them: −1.5 + 1.8 = +0.3 kJ/K — the book opens positive.',
        'Check the verdict: positive is LEGAL for an irreversible engine (only a negative total would be impossible), and η = 0.4 sits below the 0.5 ceiling.',
        'Book the reservoirs for the full audit: −900/600 + 540/300 = −1.5 + 1.8, and the engine\u2019s own cycle adds zero — S1 draws the three bars.',
        'Hence, ΔS_total = +0.3 kJ/K: a real engine\u2019s book, whose 0.3 kJ/K is the generation 6.4 prices at 90 kJ of lost work — S1 draws the three bars.',
      ], answer: '+0.3 kJ/K — irreversible and legal', figures: [{ caption: 'S1 — the composite ledger of the 900/540 engine: −1.5, +1.8 and the +0.3 opening', svg: therm6AS1() }] },
      { q: 'Could an engine between 600 K and 300 K run at η = 0.6? Answer from the ledger, not the ceiling formula alone.', solution: [
        'Split the claim: η = 0.6 on QH = 900 kJ would take W = 540 kJ and reject only 360 kJ.',
        'Take the ledger: −900/600 + 360/300 = −1.5 + 1.2 = −0.3 kJ/K — the composite book would CLOSE by 0.3 kJ/K.',
        'Check the ban: a negative composite ledger means destruction of the property from nothing — the impossible row, the PMM2 in ledger language.',
        'Hence, no: η = 0.6 exceeds what the 600/300 K pair can ever convert (the 0.5 ceiling is the ledger\u2019s no-destroying bound).',
      ], answer: 'impossible — the ledger would close at −0.3 kJ/K' },
      { q: '6 kJ is exchanged reversibly between two bodies that are both at 300 K. Book the exchange.', solution: [
        'Split the read: at constant 300 K, ΔS = Q/T for each side of the exchange.',
        'Take the pair: the giver books −6000/300 = −20 J/K and the taker books +20 J/K.',
        'Check the temperature discipline: both books divide by the SAME 300 K — an exchange at a common temperature is the reversible edge, which is why the composite closes exactly.',
        'Hence, the composite closes at zero — an exchange at a common temperature with no driving difference is the reversible edge.',
      ], answer: '−20 J/K and +20 J/K, total 0' },
    ] },
    { level: 'L5', questions: [
      { q: 'Path A between two fixed states of a system carries ΔS = +1.2 kJ/K. Path B is a different reversible route between the same states. What does B read, and why?', solution: [
        'Split the claim: the property depends on the states alone, not on the reversible route taken.',
        'Take the two-path argument: a loop made of A and B-reversed is reversible, so its integral is zero, which forces B\u2019s integral to equal A\u2019s.',
        'Hence, B also reads +1.2 kJ/K — F2\u2019s ladder drawn with numbers; S2 sketches the two routes.',
      ], answer: '+1.2 kJ/K, by path independence', figures: [{ caption: 'S2 — the path-independence ladder: both reversible routes book the same +1.2 kJ/K', svg: therm6AS2() }] },
      { q: 'Exam-style: on T-s axes, a reversible path carries a body along the 500 K isotherm from S to S + 2 kJ/K. Read the heat, and state what the SAME body\u2019s ΔS would be if the actual process to the same end state were irreversible.', solution: [
        'Split the read: the area under the 500 K isotherm over 2 kJ/K is 500 × 2 = 1000 kJ.',
        'Take the property: ΔS is fixed by the end states at +2 kJ/K regardless of how the real process ran.',
        'Check the difference: the real process\u2019s actual ∫δQ/T would fall BELOW 2 kJ/K by the strict `<` — the gap is generation, not property.',
        'Book the composite too: the 1000 kJ handed over at 500 K leaves the giver at a matching -2 kJ/K book, so a two-body version of this stroll closes its composite at zero only when the giving is reversible - the habit E4.3 drills.',
        'Hence, Q_rev = 1000 kJ and ΔS = +2 kJ/K either way; only the path\u2019s receipt changes.',
      ], answer: 'Q = 1000 kJ; ΔS = +2 kJ/K regardless' },
    ] },
    { level: 'L6', questions: [
      { q: 'Generalize: show that ANY engine between TH and TL must reject at least QH·TL/TH, and read the number for QH = 900 kJ between 600 K and 300 K.', solution: [
        'Split the bound: the composite ledger ΔS = −QH/TH + QL/TL can never go negative (the impossible row).',
        'Take the inequality: QL/TL ≥ QH/TH, so the rejection floor is QL,min = QH·TL/TH.',
        'Read the number: 900 × 300/600 = 450 kJ — exactly the reversible engine\u2019s rejection.',
        'Check the sign: at the floor the composite ledger reads -1.5 + 1.5 = 0, the closing edge; every kJ of rejection above it opens the book by that kJ divided by 300 K.',
        'Hence, the floor is 450 kJ: any real rejection above it opens the composite ledger (the 540 kJ engine of E4.1), and none below it can exist — S3 bands the floor.',
      ], answer: 'QL_min = 450 kJ (the reversible rejection)', figures: [{ caption: 'S3 — the rejection floor at 450 kJ: legal above, banned below', svg: therm6AS3() }] },
      { q: 'The generalized composite proof: an engine with η = 1/3 takes QH = 900 kJ from one reservoir; a violator device moves 600 kJ from cold to hot with zero work input. Show the composite is a PMM2 and read its single-reservoir intake.', solution: [
        'Split the engine: η = 1/3 gives W = 300 kJ and rejection QL = 600 kJ to the cold reservoir.',
        'Take the violator: it returns those 600 kJ straight back to the hot reservoir with no work — the cold ledger nets to zero.',
        'Check the composite: the hot reservoir now supplies 900 − 600 = 300 kJ net, and the pair delivers exactly W = 300 kJ.',
        'Book the full ledger: the hot book nets to -0.5 kJ/K, the cold book nets to zero, and the claimed positive would be the violation - the composite has nowhere legal to sit except at the ban.',
        'Hence, the composite converts a single reservoir\u2019s 300 kJ entirely into work — the PMM2, the ledger\u2019s version of the chapter-5 ban (the generalized converse of 5.1).',
      ], answer: 'a PMM2 with W = 300 kJ from one reservoir' },
    ] },
  ] },
]

// S1 — the E4.1 composite ledger: the 900/540 engine books +0.3 kJ/K (hoisted declaration)
function therm6AS1(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The irreversible engine ledger of exercise E4.1: the hot book at minus 1.5, the cold book at plus 1.8, the composite bar reading plus 0.3 kilojoules per kelvin." font-family="${f6A}">`)
  p.push(therm6ARect(8, 8, 444, 234, '#fffdf5', c6A.sep, 1.4, 10))
  p.push(therm6ALine(80, 200, 80, 40, c6A.ink, 2))
  p.push(therm6ALine(80, 120, 420, 120, c6A.sep, 1.6, '5 4'))
  p.push(therm6ATxt(60, 124, '0', 11, c6A.ink, 'middle'))
  // hot bar (negative, drawn below the zero line)
  p.push(therm6ARect(130, 120, 70, 60, c6A.panelA, c6A.amber, 1.6, 6))
  p.push(therm6ATxt(165, 196, 'hot book −1.5', 11.5, c6A.ink, 'middle', '700'))
  // cold bar (positive, above the zero line)
  p.push(therm6ARect(230, 48, 70, 72, c6A.panelB, c6A.orange, 1.6, 6))
  p.push(therm6ATxt(265, 40, 'cold book +1.8', 11.5, c6A.ink, 'middle', '700'))
  // composite bar
  p.push(therm6ARect(330, 60, 70, 60, c6A.green, c6A.ink, 1.8, 6))
  p.push(therm6AWht(365, 96, '+0.3', 13))
  p.push(therm6ATxt(365, 140, 'composite', 11.5, c6A.ink, 'middle', '700'))
  p.push(therm6ATxt(230, 226, 'the irreversible engine\u2019s book opens by 0.3 kJ/K — the generation receipt', 11.5, c6A.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// S2 — the E5.1 path ladder: both reversible paths return +1.2 (hoisted declaration)
function therm6AS2(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Exercise E5.1: two reversible paths between the same states both book plus 1.2 kilojoules per kelvin, the path-independence ladder." font-family="${f6A}">`)
  p.push(therm6ARect(8, 8, 444, 234, '#fffdf5', c6A.sep, 1.4, 10))
  p.push(therm6ALine(60, 200, 60, 44, c6A.ink, 2))
  p.push(therm6ALine(60, 200, 410, 200, c6A.ink, 2))
  p.push(therm6ATxt(44, 52, 'T', 13, c6A.ink, 'middle', '700'))
  p.push(therm6ATxt(416, 204, 'S', 13, c6A.ink, 'middle', '700'))
  p.push(therm6ALine(110, 160, 330, 90, c6A.green, 3))
  p.push(therm6ALine(110, 160, 190, 168, c6A.amber, 2.6))
  p.push(therm6ALine(190, 168, 330, 90, c6A.amber, 2.6))
  p.push(`<circle cx="110" cy="160" r="5" fill="${c6A.ink}"/>`)
  p.push(`<circle cx="330" cy="90" r="5" fill="${c6A.ink}"/>`)
  p.push(therm6ATxt(104, 178, 'state 1', 11.5, c6A.ink, 'middle', '700'))
  p.push(therm6ATxt(338, 82, 'state 2', 11.5, c6A.ink, 'middle', '700'))
  p.push(therm6ATxt(236, 106, 'path A: +1.2', 11.5, c6A.green, 'middle', '700'))
  p.push(therm6ATxt(216, 186, 'path B: also +1.2', 11.5, c6A.amber, 'middle', '700'))
  p.push(therm6ARect(60, 216, 340, 22, c6A.panelA, c6A.amber, 1.4, 6))
  p.push(therm6ATxt(230, 231, 'same states, same ΔS — the ladder has no third rung', 11, c6A.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// S3 — the E6.1 rejection-floor ladder: 450 kJ is the reversible floor (hoisted declaration)
function therm6AS3(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Exercise E6.1: the rejection floor at 450 kilojoules, with the 540 kilojoule real rejection above the floor opening the ledger and any rejection below it banned." font-family="${f6A}">`)
  p.push(therm6ARect(8, 8, 444, 234, '#fffdf5', c6A.sep, 1.4, 10))
  p.push(therm6ALine(80, 190, 420, 190, c6A.ink, 2))
  p.push(therm6ATxt(60, 194, 'QL', 12, c6A.ink, 'middle', '700'))
  // floor band
  p.push(therm6ARect(140, 90, 240, 100, c6A.panelB, c6A.orange, 1.6, 8))
  p.push(therm6ALine(140, 140, 380, 140, c6A.green, 2.6))
  p.push(therm6ATxt(400, 144, '450', 12, c6A.green, 'middle', '700'))
  p.push(therm6ATxt(260, 128, 'LEGAL: rejection above the floor', 11.5, c6A.ink, 'middle', '700'))
  p.push(therm6ATxt(260, 166, '(the 540 kJ engine books +0.3 kJ/K)', 11, c6A.tealInk, 'middle'))
  p.push(therm6ATxt(260, 112, 'reversible floor: the 450 kJ book closes at zero', 11, c6A.tealInk, 'middle'))
  // banned zone
  p.push(therm6ARect(140, 60, 240, 30, c6A.panelA, c6A.red, 1.8, 8))
  p.push(therm6ATxt(260, 80, 'BANNED: below 450 — the ledger would close', 11, c6A.red, 'middle', '700'))
  p.push(therm6ATxt(230, 226, 'the floor IS the reversible rejection QH·TL/TH', 11.5, c6A.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

export const lessonTherm6A: Lesson = { id: 'therm-entropy-earned-from-inequality', number: '6.1', title: 'Entropy Earned from the Inequality', concepts: ['the Clausius inequality', 'entropy as a property', 'the reversible path', 'state function', 'the T-s diagram', 'kJ per kelvin', 'Clausius 1865'], objectives: ['state the Clausius inequality and its two signs', 'explain how a reversible cycle earns entropy as a property', 'compute reservoir entropy ledgers with signs and numbers', 'read Q as the area under a reversible path on T-s axes', 'prove path-independence of ΔS between fixed states', 'connect the zero-ledger reversible engine to the Carnot ceiling'], prerequisites: ['therm-carnot-ceiling', 'therm-reversibility-honest-census'], sources: ['thermo-ch06-ground'], blocks: therm6ABlocks }

// F3 — the shaded 400 K x 1.5 rectangle (hoisted declaration)
function therm6AFig3(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The T-s area read: a horizontal 400 kelvin isotherm spanning 1.5 kilojoules per kelvin shades a rectangle whose area is 600 kilojoules of reversible heat." font-family="${f6A}">`)
  p.push(therm6ARect(8, 8, 444, 244, '#fffdf5', c6A.sep, 1.4, 10))
  p.push(therm6AArrow(70, 210, 70, 40, c6A.ink, 2))
  p.push(therm6AArrow(70, 210, 410, 210, c6A.ink, 2))
  p.push(therm6ATxt(52, 48, 'T', 13, c6A.ink, 'middle', '700'))
  p.push(therm6ATxt(416, 214, 'S', 13, c6A.ink, 'middle', '700'))
  p.push(therm6ARect(120, 80, 240, 100, c6A.panelA, c6A.amber, 1.6, 0))
  p.push(therm6ALine(120, 80, 360, 80, c6A.amber, 3))
  p.push(therm6ATxt(240, 70, 'isotherm 400 K', 12, c6A.ink, 'middle', '700'))
  p.push(therm6AWht(240, 136, 'area = 400 x 1.5 = 600 kJ', 12))
  p.push(therm6ALine(120, 80, 120, 180, c6A.teal, 1.8, '4 4'))
  p.push(therm6ALine(360, 80, 360, 180, c6A.teal, 1.8, '4 4'))
  p.push(therm6ATxt(120, 196, 'S', 11.5, c6A.tealInk, 'middle', '700'))
  p.push(therm6ATxt(360, 196, 'S + 1.5 kJ/K', 11.5, c6A.tealInk, 'middle', '700'))
  p.push(therm6ATxt(240, 236, 'the area under the reversible path IS the reversible heat', 11.5, c6A.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// F4 — the Carnot rectangle loop (hoisted declaration)
function therm6AFig4(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Carnot cycle as a rectangle on T-s axes: the 600 kelvin top band takes in 240 kilojoules, the 300 kelvin bottom band rejects 120, and the enclosed height is the 120 kilojoule work at an efficiency of 0.5." font-family="${f6A}">`)
  p.push(therm6ARect(8, 8, 444, 244, '#fffdf5', c6A.sep, 1.4, 10))
  p.push(therm6AArrow(70, 210, 70, 40, c6A.ink, 2))
  p.push(therm6AArrow(70, 210, 410, 210, c6A.ink, 2))
  p.push(therm6ATxt(52, 48, 'T', 13, c6A.ink, 'middle', '700'))
  p.push(therm6ATxt(416, 214, 'S', 13, c6A.ink, 'middle', '700'))
  p.push(therm6ARect(130, 70, 220, 80, c6A.panelB, c6A.green, 1.8, 0))
  p.push(therm6ALine(130, 70, 350, 70, c6A.amber, 3))
  p.push(therm6ALine(350, 70, 350, 150, c6A.teal, 2.6, '6 4'))
  p.push(therm6ALine(350, 150, 130, 150, c6A.orange, 3))
  p.push(therm6ALine(130, 150, 130, 70, c6A.teal, 2.6, '6 4'))
  p.push(therm6ATxt(240, 60, '600 K — Q_in = 240 kJ', 11.5, c6A.ink, 'middle', '700'))
  p.push(therm6ATxt(240, 166, '300 K — Q_out = 120 kJ', 11.5, c6A.ink, 'middle', '700'))
  p.push(therm6AWht(240, 114, 'W = 120 kJ', 12.5))
  p.push(therm6ATxt(386, 112, 'ΔS = 0.4', 11.5, c6A.tealInk, 'middle', '700'))
  p.push(therm6ATxt(240, 200, 'η = 120/240 = 0.5 = the 600/300 K ceiling', 12, c6A.tealInk, 'middle', '700'))
  p.push(therm6ATxt(240, 236, 'the cycle is a rectangle: every stroke books its heat at the system\u2019s own temperature', 11, c6A.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}
