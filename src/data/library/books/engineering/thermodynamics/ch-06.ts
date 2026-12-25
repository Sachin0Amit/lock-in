import type { Chapter, Lesson } from '../../../types'

/**
 * Thermodynamics — chapter 6 — "Entropy" — COMPLETE 5 of 5
 * (Entropy Earned from the Inequality, The TdS Relations, Isentropic Processes and Efficiency, Entropy Generation Priced, Spontaneous Processes and Entropy).
 * Authored by the EXAM-GAP LANE RUN 49 (2026-12-25, the ALL-SUBJECTS rotation,
 * slot 7 engineering's seventh visit — ch.1 closed run 7, ch.2 RUN 16, ch.3
 * RUN 21, ch.4 RUN 25, ch.5 RUN 37). The seat parts are INLINED here from
 * docs/research/thermodynamics-ch06-wip/part-therm6ABCDE.ts (the
 * therm6A..E prefix law keeps every helper unique); the engines
 * v-therm6ABCDE.ts, the orchestrator's chapter verifier
 * scripts/verify-thermo-ch06.ts and pin_check_thermo6.py (61/61 GREEN
 * pre-prose) carry the gate. The quiz keys are library-fresh against the
 * live book census and pairwise-distinct across the whole book. Ground:
 * LibreTexts (Yan) Introduction to Engineering Thermodynamics ch.6
 * sections 6.06-6.08 live-read + Cengel & Boles 10e banked + the GATE 2026
 * ME organiser PDF (IIT Guwahati) re-verified verbatim — study-never-reproduce
 * absolute, every register OUR OWN.
 *
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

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

const c6B = { green:'#16a34a', deep:'#166534', lime:'#65a30d', teal:'#0d9488', tealDeep:'#0f766e', amber:'#d97706', orange:'#ea580c', red:'#dc2626', cream:'#fef3c7', peach:'#ffedd5', gold:'#fcd34d', mint:'#5eead4', white:'#ffffff', paper:'#fffdf5' }
const therm6BTxt = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const therm6BWht = '#ffffff'
const therm6BLine = '#d97706'
const therm6BArrow = '#dc2626'

const therm6BBlocks: Lesson['blocks'] = []

// seat-B svg helpers
const therm6BRect = (x: number, y: number, w: number, h: number, fill: string, rx = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`
const therm6BBadge = (x: number, y: number, w: number, h: number, fill: string, label: string, txtColor = '#ffffff'): string =>
  therm6BRect(x, y, w, h, fill, 6) +
  `<text x="${x + w / 2}" y="${y + h / 2 + 4.5}" text-anchor="middle" font-size="13" font-weight="700" fill="${txtColor}">${label}</text>`
const therm6BSvg = (w: number, h: number, body: string, aria: string): string =>
  `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${therm6BTxt}">` + body + `</svg>`
function therm6BT(x: number, y: number, s: string, size: number, fill: string, extra = ''): string {
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" paint-order="stroke" stroke-width="3" stroke="${therm6BWht}" ${extra}>${s}</text>`
}

// F1 — the derivation map: first law + property relations → the two TdS boxes
function therm6BFig1(): string {
  const b: string[] = []
  b.push(therm6BRect(40, 26, 320, 70, c6B.cream, 10))
  b.push(`<rect x="40" y="26" width="320" height="70" rx="10" fill="none" stroke="${c6B.tealDeep}" stroke-width="1.5"/>`)
  b.push(therm6BT(200, 52, 'energy balance, any process', 13.5, c6B.deep, 'text-anchor="middle" font-weight="700"'))
  b.push(therm6BT(200, 78, 'closed system: δQ = du + δW', 14, c6B.deep, 'text-anchor="middle"'))
  b.push(therm6BRect(420, 26, 300, 70, c6B.peach, 10))
  b.push(`<rect x="420" y="26" width="300" height="70" rx="10" fill="none" stroke="${c6B.orange}" stroke-width="1.5"/>`)
  b.push(therm6BT(570, 52, 'reversible-path reads', 13.5, c6B.deep, 'text-anchor="middle" font-weight="700"'))
  b.push(therm6BT(570, 78, 'δQ = T ds and δW = P dv', 14, c6B.deep, 'text-anchor="middle"'))
  b.push('<line x1="200" y1="100" x2="368" y2="136" stroke="' + therm6BLine + '" stroke-width="2"/>')
  b.push(`<line x1="570" y1="100" x2="402" y2="136" stroke="${therm6BLine}" stroke-width="2"/>`)
  b.push(`<circle cx="385" cy="140" r="5" fill="${c6B.amber}"/>`)
  b.push(`<line x1="370" y1="144" x2="222" y2="172" stroke="${therm6BLine}" stroke-width="2"/>`)
  b.push(`<polygon points="212,178 226,166 228,178" fill="${therm6BLine}"/>`)
  b.push(`<line x1="400" y1="144" x2="548" y2="172" stroke="${therm6BLine}" stroke-width="2"/>`)
  b.push(`<polygon points="558,178 544,166 542,178" fill="${therm6BLine}"/>`)
  b.push(therm6BRect(60, 186, 300, 84, c6B.mint, 10))
  b.push(`<rect x="60" y="186" width="300" height="84" rx="10" fill="none" stroke="${c6B.tealDeep}" stroke-width="1.5"/>`)
  b.push(therm6BT(210, 214, 'the first TdS relation', 13.5, c6B.deep, 'text-anchor="middle" font-weight="700"'))
  b.push(therm6BT(210, 246, 'T ds = du + P dv', 17, c6B.deep, 'text-anchor="middle" font-weight="700"'))
  b.push(therm6BRect(420, 186, 300, 84, c6B.gold, 10))
  b.push(`<rect x="420" y="186" width="300" height="84" rx="10" fill="none" stroke="${c6B.orange}" stroke-width="1.5"/>`)
  b.push(therm6BT(570, 214, 'the second TdS relation', 13.5, c6B.deep, 'text-anchor="middle" font-weight="700"'))
  b.push(therm6BT(570, 246, 'T ds = dh − v dP', 17, c6B.deep, 'text-anchor="middle" font-weight="700"'))
  b.push(therm6BT(385, 300, 'property equations — valid for every process between the two states', 12.5, c6B.deep, 'text-anchor="middle"'))
  return therm6BSvg(760, 312, b.join(''), 'Derivation map: the first law and the property relations feeding the two TdS relation boxes')
}

// F2 — constant-volume vs constant-pressure Δs bars sharing the ln 2 factor
function therm6BFig2(): string {
  const b: string[] = []
  b.push(therm6BT(380, 34, 'air, 300 → 600 K: the same ln 2, two registers', 14.5, c6B.deep, 'text-anchor="middle" font-weight="700"'))
  b.push(`<line x1="70" y1="250" x2="690" y2="250" stroke="${c6B.deep}" stroke-width="1.5"/>`)
  b.push(therm6BRect(150, 121, 170, 129, c6B.teal, 6))
  b.push(`<text x="235" y="147" text-anchor="middle" font-size="15" font-weight="700" fill="${therm6BWht}">0.4977</text>`)
  b.push(therm6BT(235, 272, 'constant volume', 13, c6B.deep, 'text-anchor="middle" font-weight="700"'))
  b.push(therm6BT(235, 290, 'cv ln 2, cv = 0.718', 12, c6B.deep, 'text-anchor="middle"'))
  b.push(therm6BRect(440, 69, 170, 181, c6B.orange, 6))
  b.push(`<text x="525" y="95" text-anchor="middle" font-size="15" font-weight="700" fill="${therm6BWht}">0.6966</text>`)
  b.push(therm6BT(525, 272, 'constant pressure', 13, c6B.deep, 'text-anchor="middle" font-weight="700"'))
  b.push(therm6BT(525, 290, 'cp ln 2, cp = 1.005', 12, c6B.deep, 'text-anchor="middle"'))
  b.push(`<line x1="320" y1="108" x2="438" y2="58" stroke="${c6B.amber}" stroke-width="1.8" stroke-dasharray="7 5"/>`)
  b.push(therm6BT(380, 80, 'shared factor: ln 2', 12.5, c6B.deep, 'text-anchor="middle"'))
  b.push(therm6BT(380, 310, 'the ratio 0.6966 / 0.4977 reads back cp / cv = 1.4', 12.5, c6B.deep, 'text-anchor="middle"'))
  return therm6BSvg(760, 322, b.join(''), 'Constant-volume and constant-pressure entropy-change bars sharing the ln 2 factor')
}

// F3 — the isothermal compression ledger: 100 → 500 kPa at 300 K
function therm6BFig3(): string {
  const b: string[] = []
  b.push(therm6BT(380, 34, 'reversible isothermal compression, 300 K: 100 → 500 kPa', 14.5, c6B.deep, 'text-anchor="middle" font-weight="700"'))
  b.push(therm6BRect(60, 58, 640, 76, c6B.cream, 10))
  b.push(`<rect x="60" y="58" width="640" height="76" rx="10" fill="none" stroke="${c6B.tealDeep}" stroke-width="1.5"/>`)
  b.push(therm6BT(90, 86, 'system (the air)', 13, c6B.deep, 'font-weight="700"'))
  b.push(therm6BT(90, 116, 'Δs = −R ln 5 = −0.287 × 1.6094', 14.5, c6B.deep, ''))
  b.push(therm6BT(670, 106, '−0.4619 kJ/(kg·K)', 16, c6B.red, 'text-anchor="end" font-weight="700"'))
  b.push(therm6BRect(60, 152, 640, 76, c6B.peach, 10))
  b.push(`<rect x="60" y="152" width="640" height="76" rx="10" fill="none" stroke="${c6B.orange}" stroke-width="1.5"/>`)
  b.push(therm6BT(90, 180, 'surroundings (the reservoir at 300 K)', 13, c6B.deep, 'font-weight="700"'))
  b.push(therm6BT(90, 210, 'Δs = +q/T with q = R T ln 5 = 138.6 kJ/kg', 14.5, c6B.deep, ''))
  b.push(therm6BT(670, 200, '+0.4619 kJ/(kg·K)', 16, c6B.green, 'text-anchor="end" font-weight="700"'))
  b.push(therm6BRect(60, 248, 640, 34, c6B.mint, 8))
  b.push(therm6BT(380, 270, 'ledger closes: −0.4619 + 0.4619 = 0 entropy generated', 13, c6B.deep, 'text-anchor="middle" font-weight="700"'))
  return therm6BSvg(760, 296, b.join(''), 'Isothermal compression ledger: system loses 0.4619 while surroundings gain 0.4619')
}

// F4 — the combined-state two-route check, both routes 0.2347
function therm6BFig4(): string {
  const b: string[] = []
  b.push(therm6BRect(40, 40, 190, 64, c6B.gold, 10))
  b.push(`<rect x="40" y="40" width="190" height="64" rx="10" fill="none" stroke="${c6B.deep}" stroke-width="1.5"/>`)
  b.push(therm6BT(135, 66, 'state 1', 13, c6B.deep, 'text-anchor="middle" font-weight="700"'))
  b.push(therm6BT(135, 90, '300 K, 100 kPa', 14, c6B.deep, 'text-anchor="middle"'))
  b.push(therm6BRect(40, 216, 190, 64, c6B.gold, 10))
  b.push(`<rect x="40" y="216" width="190" height="64" rx="10" fill="none" stroke="${c6B.deep}" stroke-width="1.5"/>`)
  b.push(therm6BT(135, 242, 'state 2', 13, c6B.deep, 'text-anchor="middle" font-weight="700"'))
  b.push(therm6BT(135, 266, '600 K, 500 kPa', 14, c6B.deep, 'text-anchor="middle"'))
  b.push(therm6BRect(300, 40, 430, 100, c6B.cream, 10))
  b.push(`<rect x="300" y="40" width="430" height="100" rx="10" fill="none" stroke="${c6B.tealDeep}" stroke-width="1.5"/>`)
  b.push(therm6BT(322, 64, 'route 1: the T,P pair', 13, c6B.deep, 'font-weight="700"'))
  b.push(therm6BT(322, 92, 'cp ln 2 − R ln 5 = 0.6966 − 0.4619', 14, c6B.deep, ''))
  b.push(therm6BT(322, 122, 'Δs = 0.2347 kJ/(kg·K)', 15, c6B.deep, 'font-weight="700"'))
  b.push(therm6BRect(300, 186, 430, 100, c6B.peach, 10))
  b.push(`<rect x="300" y="186" width="430" height="100" rx="10" fill="none" stroke="${c6B.orange}" stroke-width="1.5"/>`)
  b.push(therm6BT(322, 210, 'route 2: the T,v pair', 13, c6B.deep, 'font-weight="700"'))
  b.push(therm6BT(322, 238, 'cv ln 2 + R ln 0.4 = 0.4977 − 0.2630', 14, c6B.deep, ''))
  b.push(therm6BT(322, 268, 'Δs = 0.2347 kJ/(kg·K)', 15, c6B.deep, 'font-weight="700"'))
  b.push(`<line x1="135" y1="108" x2="135" y2="206" stroke="${therm6BArrow}" stroke-width="2"/>`)
  b.push(`<polygon points="135,214 129,202 141,202" fill="${therm6BArrow}"/>`)
  b.push(therm6BT(150, 160, 'any path between them', 12, c6B.deep, ''))
  b.push(`<line x1="230" y1="66" x2="292" y2="88" stroke="${c6B.amber}" stroke-width="2"/>`)
  b.push(`<polygon points="300,92 286,82 284,94" fill="${c6B.amber}"/>`)
  b.push(`<line x1="230" y1="254" x2="292" y2="238" stroke="${c6B.amber}" stroke-width="2"/>`)
  b.push(`<polygon points="300,234 286,244 284,232" fill="${c6B.amber}"/>`)
  b.push(therm6BRect(430, 148, 170, 26, c6B.green, 13))
  b.push(`<text x="515" y="166" text-anchor="middle" font-size="13" font-weight="700" fill="${therm6BWht}">identical: 0.2347</text>`)
  return therm6BSvg(760, 300, b.join(''), 'Two-route check on fixed states: the T,P route and the T,v route both give 0.2347')
}

// F5 — the incompressible Δs ladder: water 20 → 80 °C, total 0.7784
function therm6BFig5(): string {
  const b: string[] = []
  b.push(therm6BT(380, 32, 'water, c = 4.18 kJ/(kg·K): the c ln ladder, 20 → 80 °C', 14.5, c6B.deep, 'text-anchor="middle" font-weight="700"'))
  b.push(therm6BT(340, 56, 'dv ≈ 0 kills the P dv term', 12.5, c6B.deep, 'text-anchor="middle"'))
  b.push(`<line x1="90" y1="252" x2="640" y2="252" stroke="${c6B.deep}" stroke-width="1.5"/>`)
  b.push(therm6BRect(120, 180, 140, 72, c6B.teal, 4))
  b.push(`<text x="190" y="220" text-anchor="middle" font-size="13" font-weight="700" fill="${therm6BWht}">0.2759</text>`)
  b.push(therm6BRect(290, 113, 140, 139, c6B.amber, 4))
  b.push(`<text x="360" y="152" text-anchor="middle" font-size="13" font-weight="700" fill="${therm6BWht}">0.2589</text>`)
  b.push(therm6BRect(460, 50, 140, 202, c6B.orange, 4))
  b.push(`<text x="530" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="${therm6BWht}">0.2437</text>`)
  b.push(therm6BT(190, 274, '20 → 40 °C', 12, c6B.deep, 'text-anchor="middle"'))
  b.push(therm6BT(360, 274, '40 → 60 °C', 12, c6B.deep, 'text-anchor="middle"'))
  b.push(therm6BT(530, 274, '60 → 80 °C', 12, c6B.deep, 'text-anchor="middle"'))
  b.push(`<line x1="650" y1="50" x2="650" y2="252" stroke="${c6B.green}" stroke-width="2"/>`)
  b.push(`<line x1="644" y1="50" x2="656" y2="50" stroke="${c6B.green}" stroke-width="2"/>`)
  b.push(`<line x1="644" y1="252" x2="656" y2="252" stroke="${c6B.green}" stroke-width="2"/>`)
  b.push(therm6BT(664, 146, 'total', 12, c6B.deep, ''))
  b.push(therm6BT(664, 163, '0.7784', 13, c6B.deep, 'font-weight="700"'))
  b.push(therm6BT(380, 300, 'ladder sum: 4.18 ln(353.15/293.15) = 4.18 × 0.1862 = 0.7784 kJ/(kg·K)', 12.5, c6B.deep, 'text-anchor="middle"'))
  return therm6BSvg(760, 312, b.join(''), 'The incompressible entropy ladder for water: three c ln steps summing to 0.7784')
}

// ── sections 1 and 2 ──
therm6BBlocks.push(
  { kind: 'heading', text: 'Why a TdS Relation' },
  { kind: 'para', text: 'Entropy change $\\Delta s = s_2 - s_1$ is fixed by the two end states alone, yet the defining balance $ds = \\delta Q/T$ can only be integrated along a reversible path. Real compressors, turbines and heat exchangers run irreversibly, with friction, unresisted expansion and finite temperature gaps, so the heat they exchange cannot be fed into that integral directly. The engineer needs a way to price $s_2 - s_1$ without ever pretending the real process was reversible.' },
  { kind: 'para', text: 'The escape is the property trick. Specific internal energy $u$, specific enthalpy $h$, pressure $P$, specific volume $v$ and temperature $T$ are all properties: they carry a fixed value at each state, whatever road the system took to arrive there. So write the first law in its general, any-path form, swap in the reversible-path readings of $\\delta Q$ and $\\delta W$ purely as a bookkeeping device, and every differential left standing is a state function. The two relations that fall out are called the TdS relations, and they hold for every process between the end states, reversible or not.' },
  { kind: 'para', text: 'The payoff is enormous. With the air register $R = 0.287$ kJ/(kg·K), $c_p = 1.005$ and $c_v = 0.718$ kJ/(kg·K), the relations deliver closed-form entropy changes: $0.4977$ kJ/(kg·K) for air heated 300 → 600 K at constant volume, $0.6966$ at constant pressure, $−0.4619$ for isothermal compression from 100 to 500 kPa, $0.2347$ when both move together, and $0.7784$ kJ/(kg·K) for water with $c = 4.18$ warmed from 293.15 K to 353.15 K. Figure F1 maps how the two relations are manufactured; the sections below assemble each piece.' },
  { kind: 'para', text: 'Notice what the derivation actually did: it replaced a process narrative with property arithmetic. A process story would need the shape of the piston motion, the friction torque, the valve timing — none of it available in the end-state data. The TdS route needs only $u_1$, $v_1$, $u_2$, $v_2$, and arithmetic on $T\\,ds = du + P\\,dv$ does the rest. This is why property tables alone can price entropy: the relations are the bridge from the table columns to $\\Delta s$, and whenever a new substance class appears the first question is which property pair its door takes.' },
  { kind: 'para', text: 'The bookkeeping hinges on $ds$ being an exact differential. Because entropy is a property, the integral of $ds$ between two states is the same along any path, so the reversible path used in the derivation is merely a convenient spanner, not a physical claim. Exact differentials also mean the relations can be combined, added and subtracted like ordinary algebra, which is exactly how the second relation is manufactured from the first. If $ds$ were path-dependent the machinery would collapse, and the inequality of the previous lesson would remain the only entropy statement — useful for judging feasibility, powerless for pricing change.' },
  { kind: 'para', text: 'Two prerequisites carry the load into this lesson. From the entropy-inequality lesson comes the split of any real process into a reversible core plus generated entropy — the TdS relations price the core, and the inequality books the generation separately. From the path-functions lesson comes the discipline that heat and work are road-dependent while $u$, $h$, $P$, $v$ and $T$ are not; the TdS derivation is the punchline of that lesson wearing mathematics, the road-dependent transfer terms exchanged for state functions. What survives is a bridge between property tables and entropy change, and every audit in this chapter leans on one of the two prerequisites.' },
  { kind: 'callout', tone: 'insight', title: 'Escape from Path Dependence', text: 'Properties are the loophole. Because $u$, $h$, $P$, $v$ and $T$ do not care how the system travelled, any relation built exclusively from them inherits the same indifference. The TdS relations are therefore property equations, and they price entropy change on irreversible processes exactly as well as on reversible ones.' },
  { kind: 'heading', text: 'The First TdS Relation' },
  { kind: 'para', text: 'Start from the closed-system energy balance, which is true for any process whatsoever: $\\delta Q = du + \\delta W$. Now specialize the two transfer terms to a reversible path, where the definitions of entropy and of boundary work give $\\delta Q_{rev} = T\\,dS$ and $\\delta W_{rev} = P\\,dV$. Dividing by the mass turns everything intensive, and what remains contains nothing but properties.' },
  { kind: 'equation', latex: 'T\\,ds = du + P\\,dv \\tag{6.1}', note: 'the first TdS relation: entropy from the du, P dv pair' },
  { kind: 'derivation', title: 'Deriving the first TdS relation', statement: 'Combine the closed-system energy balance with the reversible-path readings of heat and work, then divide by the mass.', steps: [ { label: 'Energy balance, any process', formula: '\\delta Q = du + \\delta W', explanation: 'The first law written for a closed system between fixed end states; no reversibility assumed.' }, { label: 'Reversible-path readings', formula: '\\delta Q_{rev} = T\\,dS, \\quad \\delta W_{rev} = P\\,dV', explanation: 'On a reversible path the entropy definition and the boundary-work expression apply term by term.' }, { label: 'Per unit mass', formula: 'T\\,ds = du + P\\,dv', explanation: 'Everything left is a property, so the equation survives for every process between the states.' } ], result: '$T\\,ds = du + P\\,dv$ — a property equation, valid for every process between the two states.' },
  { kind: 'figure', caption: 'The derivation map: first law plus property relations feeding the two TdS relation boxes', svg: therm6BFig1() },
  { kind: 'callout', tone: 'definition', title: 'The First TdS Relation', text: 'For any simple compressible closed system, $T\\,ds = du + P\\,dv$ between any two states. It needs no path, no claim that the actual process was reversible, and no tables: given the property pair $u$ and $v$ at both ends, the entropy change follows in one line.' },
  { kind: 'callout', tone: 'warn', title: 'The P dv Term Is a Substitution, Not a Claim', text: 'Writing $P\\,dv$ into $T\\,ds = du + P\\,dv$ does not assert that the real process pushed a piston reversibly. The term enters only because on the reversible reference path $\\delta W = P\\,dV$; the relation then survives as a property equation. If the actual process stirs, throttles or frictions, the same $T\\,ds = du + P\\,dv$ still prices $\\Delta s$ from the end states alone.' },
  { kind: 'para', text: 'Figure F1 shows the assembly line: the first law supplies the skeleton $\\delta Q = du + \\delta W$, the reversible-path readings $\\delta Q = T\\,ds$ and $\\delta W = P\\,dv$ flesh it out, and the two TdS boxes drop out of the junction. Keep that map in mind; the second relation is the same machine fed with $h$ instead of $u$.' },
  { kind: 'para', text: 'Walk the derivation map of Figure F1 once more, slowly, because it is the chapter in miniature. The upper-left box is the any-process energy balance; the upper-right box holds the two reversible-path readings; the junction merges them; and the two boxes below are the TdS relations, one keyed to $u$ and $v$, one keyed to $h$ and $P$. Every entropy computation in this chapter is one of those two boxes integrated between end states, and every shortcut — the ideal-gas closed forms, the incompressible read, the relative-pressure craft — is a specialization of one of them. When a later read looks mysterious, climb back to the map, ask which box it came from, and name the approximation that tamed it.' },
  { kind: 'para', text: 'It is worth pausing on why the substitution is legitimate rather than sneaky. The energy balance $\\delta Q = du + \\delta W$ is true for every process, but its two transfer terms are path functions — they depend on the road. Replacing them with $T\\,ds$ and $P\\,dv$ inserts a reversible road into a road-independent statement; the difference between the real road and the reversible one is absorbed entirely by the entropy generated, which the closed-form read never needs to know. The price of the trick is discipline: never read the $T\\,ds$ equation as a description of the actual heat flow in an irreversible device.' },
  { kind: 'terms', items: [ { term: 'TdS relation', def: 'A differential equation linking entropy to other properties — $T\\,ds = du + P\\,dv$ and $T\\,ds = dh - v\\,dP$ — valid for every process between end states.' }, { term: 'property', def: 'A quantity with a fixed value at each state, independent of the path taken to reach it; $u$, $h$, $P$, $v$, $T$ and $s$ are all properties.' }, { term: 'reversible path', def: 'The imaginary frictionless, quasistatic route used only to read $\\delta Q = T\\,dS$ and $\\delta W = P\\,dV$; the actual process never has to follow it.' }, { term: 'closed system', def: 'A fixed quantity of matter with no mass crossing its boundary; its energy balance reads $\\delta Q = du + \\delta W$.' }, { term: 'simple compressible system', def: 'A system whose only relevant work mode is boundary pressure-volume work; both TdS relations are built for this class.' }, { term: 'the air register', def: 'The pinned constant set for air used throughout this lesson: $R = 0.287$, $c_p = 1.005$, $c_v = 0.718$ kJ/(kg·K), $\\gamma = 1.4$.' } ] },
)

// ── section 3 ──
therm6BBlocks.push(
  { kind: 'heading', text: 'The Second TdS Relation' },
  { kind: 'para', text: 'Many devices hand you the pressure drop rather than the volume change — a steam turbine with inlet and exit pressures, a nozzle, a diffuser — so a relation keyed to $h$ and $P$ is the practical one. Enthalpy is itself a property combination, $h = u + Pv$, and differentiating it bridges the two relations in three short lines.' },
  { kind: 'derivation', title: 'Deriving the second TdS relation', statement: 'Differentiate the enthalpy definition and substitute the first relation.', steps: [ { label: 'Enthalpy definition', formula: 'h = u + Pv', explanation: 'A property combination, so it too has a well-defined differential.' }, { label: 'Differentiate', formula: 'dh = du + P\\,dv + v\\,dP', explanation: 'The product rule splits the change of the product $Pv$ into two pieces.' }, { label: 'Substitute the first relation', formula: 'T\\,ds = dh - v\\,dP', explanation: 'Since $T\\,ds = du + P\\,dv$, the $du + P\\,dv$ pair collapses into $dh$.' } ], result: '$T\\,ds = dh - v\\,dP$ — the second TdS relation, keyed to the $h$ and $P$ pair.' },
  { kind: 'equation', latex: 'T\\,ds = dh - v\\,dP \\tag{6.2}', note: 'the second TdS relation: entropy from the dh, v dP pair' },
  { kind: 'callout', tone: 'definition', title: 'The Second TdS Relation', text: 'Between any two states of a simple compressible system, $T\\,ds = dh - v\\,dP$. Feed it the enthalpy and pressure pair and it returns the entropy change with no path and no reversibility claim about the real process. For a turbine or nozzle, where inlet and exit pressures are what the data gives, this is the door to use.' },
  { kind: 'para', text: 'Which relation serves which job is a matter of which property pair the data offers. The table below is the selection rule that later sections exploit: ideal gases come with $T$ and $P$ or $T$ and $v$ readings, incompressible substances come with a near-zero $dv$, and each case picks its own door into the same entropy. Figure F1 already showed both boxes side by side; Figure F4 will prove the two doors agree numerically to the fourth decimal, both returning $0.2347$ kJ/(kg·K) on one fixed pair of states.' },
  { kind: 'table', caption: 'Which relation serves which property pair', head: ['the pair the data offers', 'the door to use', 'the reading it gives'], rows: [ ['du and P dv', 'first relation: T ds = du + P dv', 'entropy tracks internal energy and volume'], ['dh and v dP', 'second relation: T ds = dh − v dP', 'entropy tracks enthalpy and pressure'], ['T and v, ideal gas', 'integrate the first with du = cv dT and Pv = RT', 'cv ln(T2/T1) + R ln(v2/v1)'], ['T and P, ideal gas', 'integrate the second with dh = cp dT', 'cp ln(T2/T1) − R ln(P2/P1)'] ] },
  { kind: 'para', text: 'The second relation rewards a steady-device reading. A turbine admits air at high $P$ and releases it at low $P$; enthalpy and pressure are exactly the pair its data sheet carries, so $T\\,ds = dh - v\\,dP$ prices the entropy change per kilogram without ever mentioning the volume. Nozzles and diffusers live on the same door: pressure is the controlled variable, and the $v\\,dP$ term is the only toll the entropy pays for it. This is also why tabulated functions of $T$ alone are so useful for gases — they feed the door directly.' },
  { kind: 'para', text: 'A consistency check closes the loop: subtract the two relations and $dh - du = P\\,dv + v\\,dP = d(Pv)$, which is exactly the differential of $h = u + Pv$. The two doors are not independent guesses but one property structure seen from two sides. That agreement becomes money in the bank when the air register is priced in the next section: the constant-volume read $0.4977$ and the constant-pressure read $0.6966$ kJ/(kg·K) shown in Figure F2 share the single factor $\\ln 2$, and their ratio reads back $c_p / c_v = 1.4$ straight from the table of properties.' },
)

// ── section 4: ideal-gas entropy changes ──
therm6BBlocks.push(
  { kind: 'heading', text: 'Ideal-Gas Entropy Changes' },
  { kind: 'para', text: 'For an ideal gas the TdS doors collapse to closed-form reads. In the first relation, $du = c_v\\,dT$ and $Pv = RT$ turn $P\\,dv$ into $R\\,dv/v$, so integrating between end states hands over the temperature and volume pair. In the second relation, $dh = c_p\\,dT$ does the same service for the temperature and pressure pair. Both integrals are exact because $c_v$, $c_p$ and $R$ are constants at this level of craft.' },
  { kind: 'para', text: 'The two pieces of the $T,P$ door earn their separation. The $c_p \\ln(T_2/T_1)$ piece is pure heating: it is what entropy would accumulate even if pressure never moved, and it depends only on how many kelvins the gas climbs. The $R \\ln(P_2/P_1)$ piece is pure squeezing or spreading: it charges or refunds entropy according to the crowding of the molecules, independent of how hot they are. Because the pieces separate, a compression that heats and squeezes at once can be audited term by term — a negative pressure piece competing against a positive temperature piece, the sign of the total settled by arithmetic rather than intuition.' },
  { kind: 'equation', latex: 's_2 - s_1 = c_v \\ln\\frac{T_2}{T_1} + R \\ln\\frac{v_2}{v_1} \\tag{6.3}', note: 'the T,v door: ideal-gas entropy from temperature and volume' },
  { kind: 'equation', latex: 's_2 - s_1 = c_p \\ln\\frac{T_2}{T_1} - R \\ln\\frac{P_2}{P_1} \\tag{6.4}', note: 'the T,P door: ideal-gas entropy from temperature and pressure' },
  { kind: 'para', text: 'The whole lesson runs on one pinned constant set — the air register: $R = 0.287$ kJ/(kg·K), $c_p = 1.005$, $c_v = 0.718$ kJ/(kg·K), and the ratio $\\gamma = 1.4$. The register is self-checking: $c_p - c_v = 1.005 - 0.718 = 0.287$, exactly $R$, and $c_p / c_v = 1.4$ within rounding. Whenever a computed entropy change looks odd, the first audit is the register.' },
  { kind: 'example', title: 'Air doubles its temperature from 300 K to 600 K. Read the entropy change twice: once at constant volume, once at constant pressure.', steps: [ 'Split: one temperature doubling, two doors — the T,v door carries $c_v$, the T,P door carries $c_p$.', 'Take: at constant volume $v_2 = v_1$ kills the volume log, so $\\Delta s = c_v \\ln\\frac{T_2}{T_1} = 0.718 \\ln 2$.', 'Check: $\\ln 2 = 0.6931$, and $0.718 × 0.6931 = 0.4977$ kJ/(kg·K).', 'Now: at constant pressure $P_2 = P_1$ kills the pressure log instead, so $\\Delta s = c_p \\ln\\frac{T_2}{T_1} = 1.005 \\ln 2 = 0.6966$ kJ/(kg·K).', 'So: the ratio $0.6966 / 0.4977 = 1.4$ reads back $c_p / c_v$ — the air register closing on itself.' ], answer: 'constant volume 0.4977 kJ/(kg·K), constant pressure 0.6966 kJ/(kg·K), ratio 1.4 = cp/cv' },
  { kind: 'figure', caption: 'the constant-volume and constant-pressure bars of F2 share the single factor ln 2', svg: therm6BFig2() },
  { kind: 'para', text: 'The two numbers in Figure F2 differ only through the register: the shared factor $\\ln 2$ is fixed by the temperature doubling, and the constants $0.718$ versus $1.005$ set the bar heights. That is why the ratio of the bars is exactly $\\gamma$ — a free consistency check that costs one division.' },
  { kind: 'para', text: 'Data shape picks the door. When the states are specified by $T$ and $v$ — a rigid tank of known mass and volume, or a free piston settling at fixed volume — the $T,v$ door is ready without a single pressure lookup. When the states come as $T$ and $P$, as they do from gauges and flow sheets, the $T,P$ door reads straight off. The worst move is converting data to fit the other door: each conversion adds round-off and one more chance for a sign slip, so a disciplined solution names its door in the first line.' },
  { kind: 'para', text: 'Read the units aloud once and keep them for life: $\\Delta s$ is in kJ/(kg·K), kelvin in the denominator because the logarithm compares absolute temperatures, kilogram in the denominator because $c_p$ and $R$ are per unit mass. The specific heats must enter on the same per-mass basis as $R = 0.287$ kJ/(kg·K); feed in a molar value and the number drifts by a factor of about twenty-nine. The logarithm itself is dimensionless, so the units of $\\Delta s$ are exactly the units of the specific heat fed in — the fastest unit audit in thermodynamics.' },
  { kind: 'para', text: 'Powers of whole numbers make the cleanest drills, and the register rewards them. A doubling contributes $\\ln 2 = 0.6931$, a fivefold pressure move contributes $\\ln 5 = 1.6094$, and since $5 = 2 × 2.5$ the identity $\\ln 5 = \\ln 2 + \\ln 2.5 = 0.6931 + 0.9163$ rebuilds it without a calculator. The same bookkeeping splits any awkward ratio into factors already priced: $\\ln 8$ is three doublings, $\\ln 6$ is a doubling plus a tripling. Entropy audits become factor audits — the pinned reads of this lesson, $0.4977$, $0.6966$, $−0.4619$ and $0.2347$ kJ/(kg·K), are all such factor sums wearing four decimal places.' },
  { kind: 'example', title: 'Air is compressed isothermally and reversibly at 300 K from 100 kPa to 500 kPa. Find the entropy change of the air and of the surroundings.', steps: [ 'Split: an isothermal read — $T_2 = T_1$ kills the temperature log, leaving the pressure term alone.', 'Take: $\\Delta s = -R \\ln\\frac{P_2}{P_1} = -0.287 \\ln 5$ for the system.', 'Check: $\\ln 5 = 1.6094$, so $\\Delta s = −0.287 × 1.6094 = −0.4619$ kJ/(kg·K).', 'Now: the reversible compression rejects $q_{out} = R\\,T \\ln 5 = 0.287 × 300 × 1.6094 = 138.6$ kJ/kg, which the surroundings bank at 300 K: $\\Delta S_{surr} = 138.6 / 300 = +0.4619$ kJ/(kg·K).', 'Hence: system $−0.4619$ plus surroundings $+0.4619$ closes at exactly zero — the reversible stamp on the ledger.' ], answer: 'air −0.4619 kJ/(kg·K), surroundings +0.4619 kJ/(kg·K), total 0 (reversible)' },
  { kind: 'figure', caption: 'the isothermal-compression ledger of F3: system −0.4619, surroundings +0.4619, total zero', svg: therm6BFig3() },
  { kind: 'para', text: 'Figure F3 is the ledger in one glance: the air loses exactly what the reservoir gains, because a reversible path generates no entropy of its own. The 138.6 kJ/kg of rejected heat is the price of squeezing fivefold at constant temperature, and dividing it by 300 K must land on $+0.4619$ — if the two rows of the ledger ever disagree, a sign or a temperature has slipped.' },
  { kind: 'para', text: 'Isothermal reads deserve their own sign discipline. With $T_2 = T_1$ the temperature piece vanishes and the read is all pressure: compression to higher $P$ banks $−R \\ln(P_2/P_1)$, negative; expansion to lower $P$ banks positive. The physical story matches the arithmetic — spreading a gas at fixed temperature is pure disorder gain, squeezing it is pure order imposition. Get the sign wrong and the reversible work that accompanies the read flips meaning, which is why every isothermal ledger should end with the system and surroundings rows cancelling, the $−0.4619$ against $+0.4619$ pair below.' },
  { kind: 'example', title: 'Air moves from 300 K and 100 kPa to 600 K and 500 kPa. Show that both TdS doors return the same entropy change.', steps: [ 'Split: fixed end states, two doors — read the T,P pair first, then rebuild the same journey from the T,v pair.', 'Take: the T,P door gives $c_p \\ln 2 - R \\ln 5 = 0.6966 - 0.4619$.', 'Check: subtract and $\\Delta s = 0.2347$ kJ/(kg·K).', 'Check: the audit line agrees — $R \\ln 5 = 0.287 × 1.6094 = 0.4619$, exactly the pressure piece both doors traded against the temperature piece.', 'Now: the T,v door needs the volumes, $v_1 = 0.861$ and $v_2 = 0.3444$ $\\mathrm{m}^3/\\mathrm{kg}$, so $\\Delta s = c_v \\ln 2 + R \\ln\\frac{v_2}{v_1} = 0.4977 - 0.2630$.', 'Hence: $0.4977 - 0.2630 = 0.2347$ kJ/(kg·K), identical to the fourth decimal — Figure F4 shows the two doors meeting.' ], answer: 'both doors give Δs = 0.2347 kJ/(kg·K)' },
  { kind: 'figure', caption: 'the two-route agreement of F4: both doors return 0.2347 for the same end states', svg: therm6BFig4() },
  { kind: 'para', text: 'Volume reads bring one new trap: the ratio can drop below one, and its logarithm goes negative. The combined journey of the $T,v$ door carries $\\ln 0.4 = −0.9163$, a refund of entropy because the gas ends more crowded than it started, and $R$ scales it to $−0.2630$ kJ/(kg·K). Never fold the negative into the temperature piece by hand; carry both pieces on paper to the last line and add them there — the two-route checks of this chapter were all won or lost in exactly that final addition.' },
  { kind: 'para', text: 'Figure F4 is the proof that the TdS relations are one property structure seen from two sides: pressure fivefold and temperature doubled together, yet the T,P read and the T,v read land on the same $0.2347$. In an exam this double-door check is the fastest way to audit an ideal-gas entropy change before committing to it.' },
)

// ── section 5: incompressible liquids and solids ──
therm6BBlocks.push(
  { kind: 'heading', text: 'Incompressible Liquids and Solids' },
  { kind: 'para', text: 'Liquids and solids barely change volume, so $dv ≈ 0$ kills the $P\\,dv$ term of the first relation outright. The second relation agrees: per unit mass the $v\\,dP$ term of liquids and solids is negligible against the temperature term, since $v$ is tiny and pressure swings contribute almost nothing to $h$. Both doors therefore reduce to one read keyed to a single specific heat $c$.' },
  { kind: 'equation', latex: 's_2 - s_1 = c \\ln\\frac{T_2}{T_1} \\tag{6.5}', note: 'incompressible read: entropy from temperature alone' },
  { kind: 'example', title: 'Water with c = 4.18 kJ/(kg·K) is heated from 20°C to 80°C at atmospheric pressure. Find the entropy change.', steps: [ 'Split: an incompressible body — the volume term is dead on arrival, so only the temperature ladder survives.', 'Take: convert the temperatures, $T_1 = 293.15$ K and $T_2 = 353.15$ K, and apply the incompressible read $\\Delta s = c \\ln\\frac{T_2}{T_1}$.', 'Check: the ratio $353.15 / 293.15 = 1.2047$ and its logarithm is $0.1862$.', 'Check: split the climb into rungs — $\\ln(313.15/293.15) + \\ln(333.15/313.15) + \\ln(353.15/333.15)$ rebuilds $0.1862$, the ladder identity of Figure F5.', 'Now: multiply through, $\\Delta s = 4.18 × 0.1862 = 0.7784$ kJ/(kg·K).', 'So: the full 60-degree climb banks $0.7784$ kJ/(kg·K) — Figure F5 shows the same total built rung by rung.' ], answer: 'Δs = 4.18 ln(353.15/293.15) = 0.7784 kJ/(kg·K)' },
  { kind: 'figure', caption: 'the incompressible ladder of F5: three c ln rungs climbing to 0.7784 for water', svg: therm6BFig5() },
  { kind: 'para', text: 'Figure F5 makes the additive structure visible: climbing 20 → 40, then 40 → 60, then 60 → 80 °C banks the same total as one 60-degree leap, because logarithms turn products of ratios into sums. The ladder is also the audit tool — each rung is a small $c \\ln$ read you can check against the next.' },
  { kind: 'para', text: 'The ladder habit generalizes beyond water. Any incompressible heating can be split into rungs, and the rungs must sum to the single leap because $\\ln$ turns products of temperature ratios into sums of logs. Splitting is also the audit: if a rung read disagrees with the leap read, a temperature conversion is wrong, most often a Celsius value smuggled into a ratio. Tables list $c$ for solids and liquids per kilogram; the read stays $c \\ln(T_2/T_1)$ whether the body is a steel billet at $0.9$ or brine near $3.8$, and the kelvin discipline never relaxes.' },
  { kind: 'callout', tone: 'insight', title: 'Entropy of a Solid Rides Temperature Only', text: 'For an incompressible substance the property pair is degenerate: pressure and volume carry no independent information, and $s$ is a function of $T$ alone through $c \\ln(T_2/T_1)$. Heat a steel billet at any pressure you like — its entropy bookkeeping still reads straight off the thermometer.' },
  { kind: 'para', text: 'The same read prices solids: a billet with $c = 0.9$ kJ/(kg·K) climbing from 20 °C to 120 °C banks $0.9 \\ln(393.15/293.15) = 0.2642$ kJ/(kg·K) — a fraction of the water read, because $c$ is a fraction of water\u2019s. Keep the units alert: the read needs absolute kelvin on both rungs, never Celsius differences dressed as ratios.' },
  { kind: 'para', text: 'The death of $v\\,dP$ deserves its own line of arithmetic. For liquids and solids $v$ is tiny — water carries about $0.001$ $\\mathrm{m}^3/\\mathrm{kg}$ against roughly $0.9$ for air at room conditions — and $dP$ in everyday machines is bounded by tens of megapascals, so $v\\,dP$ stays below a few kJ/kg while $c\\,dT$ ranges over hundreds. The specific heat is a single constant $c$ because the two principal specific heats collapse: $c_p$ and $c_v$ differ only through the volume-expansion work the substance can do, and an incompressible body does none. One constant, one read, and the pressure gauge can be ignored with a clean conscience.' },
  { kind: 'para', text: 'The agreement of the second door is worth one explicit line. Differentiate $h = u + Pv$ for an incompressible body: $dh = du + v\\,dP + P\\,dv$, and with $dv ≈ 0$ the last term dies. But $du = c\\,dT$ and $v\\,dP$ is negligible per unit mass, so $dh ≈ c\\,dT$ — enthalpy rides temperature exactly as entropy does. Feed that into $T\\,ds = dh - v\\,dP$ and both doors collapse to the same $c \\ln(T_2/T_1)$ the first door gave. The agreement is not luck; it is the same single-c physics read twice, and it is why one $c$ serves both the energy and the entropy bookkeeping of liquids and solids.' },
  { kind: 'terms', items: [ { term: 'incompressible substance', def: 'A liquid or solid whose specific volume is effectively constant, so $dv ≈ 0$ and entropy follows $s_2 - s_1 = c \\ln(T_2/T_1)$.' }, { term: 'relative pressure', def: 'The tabulated surrogate $P_r = \\exp(s^{\\circ}/R)$ for air: at constant entropy its ratio equals the pressure ratio.' }, { term: 'constant-pressure path', def: 'A process with $P_2 = P_1$, where the $T,P$ door collapses to $c_p \\ln(T_2/T_1)$ — the larger of the two equal-$\\Delta T$ reads.' }, { term: 'the air register', def: 'The pinned set $R = 0.287$, $c_p = 1.005$, $c_v = 0.718$ kJ/(kg·K), $\\gamma = 1.4$; it prices every ideal-gas entropy read in this lesson.' }, { term: 'the two-route check', def: 'Auditing one fixed pair of end states through both TdS doors — the $T,P$ read and the $T,v$ read must agree, as in $0.2347$ kJ/(kg·K).' }, { term: 'TdS relation', def: 'Either property equation $T\\,ds = du + P\\,dv$ or $T\\,ds = dh - v\\,dP$; the seed from which every read in this lesson grows.' } ] },
)

// ── section 6: the relative-pressure craft ──
therm6BBlocks.push(
  { kind: 'heading', text: 'The Relative-Pressure Craft' },
  { kind: 'para', text: 'Splitting the $T,P$ door into its two pieces, $ds = c_p\\,dT/T - R\\,dP/P$, pays off when one of the terms is pre-integrated. For air, the temperature piece $c_p\\,dT/T$ has been tabulated once and for all as the function $s^{\\circ}(T)$, so the entropy change between two states reduces to $s_2 - s_1 = s^{\\circ}(T_2) - s^{\\circ}(T_1) - R \\ln(P_2/P_1)$. The pressure piece is what remains to be handled — and it handles beautifully through a surrogate.' },
  { kind: 'para', text: 'The tabulation habit deserves respect because it is older and broader than this lesson. Engineers integrating $c_p\\,dT/T$ by hand published $s^{\\circ}(T)$ once and for all, and every later user inherits the integral for free — the table is a fossilized computation. What the table cannot pre-tabulate is the pressure piece, because pressure ratios are process-specific, so the craft splits the read into a table lookup plus one logarithm. That split is the whole trick: the expensive part is fossilized, the cheap part stays symbolic, and the engineer carries only the difference.' },
  { kind: 'equation', latex: 'P_r = \\exp\\left(\\frac{s^{\\circ}(T)}{R}\\right) \\tag{6.6}', note: 'the relative pressure: the exponential of the tabulated entropy function over R' },
  { kind: 'para', text: 'Exponentiating kills the logarithm: when $s_2 = s_1$, the entropy balance $s^{\\circ}(T_2) - s^{\\circ}(T_1) = R \\ln(P_2/P_1)$ inverts to the ratio read $P_{r2}/P_{r1} = P_2/P_1$. So an isentropic air process — every compressor and turbine stage of lesson 6.3 — becomes a table-free multiplication: read $P_r$ at the inlet, multiply by the pressure ratio, and read the exit temperature straight back from the same table. The relative volume $v_r$ is built the same way from the $T,v$ door, obeying the twin read $v_{r2}/v_{r1} = v_2/v_1$ at constant entropy.' },
  { kind: 'para', text: 'Pr values are read as ratios, never as absolutes. The table might list one $P_r$ at 300 K and another at 600 K, but neither number means anything alone — only $P_{r2}/P_{r1}$ enters an isentropic statement, and multiplying the whole column by any constant would leave the craft untouched. The relative volume $v_r$ carries the same grammar from the $T,v$ door: $v_{r2}/v_{r1} = v_2/v_1$ when $s_2 = s_1$, the twin of the pressure read. Examiners favor the setup because it is one multiplication away from a wrong sign or a forgotten ratio — the craft punishes sloppy bookkeeping and rewards the disciplined read.' },
  { kind: 'callout', tone: 'exam', title: 'Where GATE 2026 ME Prices This', text: 'GATE 2026 ME Section 3 lists both \u2018thermodynamic property charts and tables\u2019 and \u2018thermodynamic relations\u2019 among its priced topics — the relative-pressure craft is exactly where the two meet: the air table is the chart, and the TdS machinery is the relation that makes the chart portable.' },
  { kind: 'para', text: 'The craft buys speed exactly where exams are timed. An isentropic air problem solved from scratch would demand integrating $c_p\\,dT/T$ for the actual temperature span, then inverting that result for $T_2$ — heavy algebra for one number. With $P_r$ the same problem is a table read, a multiplication by the pressure ratio, and a reverse table read; lesson 6.3 will price entire compressor and turbine runs this way, one stage at a time. The deeper lesson survives the shortcut: everything here is a TdS relation wearing its Sunday clothes, and the property arithmetic underneath never changes.' },
  { kind: 'para', text: 'A worked whisper of the craft: an isentropic compressor with pressure ratio 8 drawing air at 300 K needs $P_{r2} = 8\\,P_{r1}$ — one multiplication — and the exit temperature falls out of the table where that $P_r$ lives. No iteration, no polynomial solving, no reversible-path integration at run time. The exercises below drill this ladder, and lesson 6.3 will price entire isentropic work runs with it.' },
)

// ── quiz ──
therm6BBlocks.push(
  { kind: 'quiz', title: 'Check the Reads', items: [
    { q: 'Which line is the first TdS relation?', options: [ 'T ds = dh − v dP', 'ds = cv dT/T − R dv/v', 'T ds = du − P dv', 'dh = du + d(Pv)', 'T ds = du + P dv' ], answer: 4, explain: 'The first TdS relation is the du + P dv form, manufactured by feeding the closed-system energy balance with the reversible-path readings of heat and work. The dh − v dP line is the second relation, and the du − P dv decoy flips the sign that the boundary work earned.' },
    { q: 'Why do the TdS relations price entropy change on irreversible processes too?', options: [ 'because friction contributes extra heat the integral can absorb', 'because every differential left in them is a property, fixed by the end states alone', 'because irreversibility adds a correction factor of gamma', 'because entropy is defined only for reversible processes', 'because real processes always run quasistatically anyway' ], answer: 1, explain: 'The reversible-path readings of heat and work are only a bookkeeping device; once substituted, every remaining differential is a state function. A relation built purely from properties inherits path-independence, so the end states alone fix the entropy change no matter how rough the road between them was.' },
    { q: 'Air climbs the same temperature range twice, once at constant volume and once at constant pressure. Which entropy read is larger, and why?', options: [ 'the constant-pressure read, because cp is the larger specific heat', 'the constant-volume read, because no boundary work steals entropy', 'neither — both share the ln factor so they are equal', 'the read with the smaller ln factor', 'undecidable without the actual pressure values' ], answer: 0, explain: 'At equal temperature rise both reads share the factor ln(T2/T1), so the comparison reduces to the constants: cp = 1.005 beats cv = 0.718 kJ/(kg·K). The constant-pressure process banks 0.6966 against 0.4977, and the ratio of the two bars is exactly gamma = 1.4.' },
    { q: 'What drives the entropy change of an incompressible liquid or solid?', options: [ 'the pressure swing through the v dP term', 'the volume change through the P dv term', 'the temperature change alone, through c ln(T2/T1)', 'the ratio of specific heats', 'the surface tension of the phase boundary' ], answer: 2, explain: 'With dv approximately zero the P dv term dies, and the v dP term is negligible per unit mass for liquids and solids, so both TdS relations collapse to c ln(T2/T1). Pressure and volume carry no independent bookkeeping here — the thermometer is the whole story, as water climbing 20 → 80 °C banks 0.7784 kJ/(kg·K).' },
    { q: 'For an isentropic air process, how do relative pressures and pressures connect?', options: [ 'their sums match: Pr2 + Pr1 = P2 + P1', 'their differences match: Pr2 − Pr1 = P2 − P1', 'their products match: Pr2 Pr1 = P2 P1', 'their ratios match: Pr2 / Pr1 = P2 / P1', 'they stay equal: Pr2 = Pr1 for any pressure ratio' ], answer: 3, explain: 'Setting s2 = s1 in s2 − s1 = s°(T2) − s°(T1) − R ln(P2/P1) and exponentiating converts the entropy balance into a pure ratio read: the relative pressures follow the pressures. That is why an isentropic compressor with ratio 8 only needs Pr2 = 8 Pr1 before the table returns the exit temperature.' },
  ] },
)

// S1 — solution ledger for E5.2: reversible isothermal compression
function therm6BSol1(): string {
  const b: string[] = []
  b.push(therm6BT(360, 30, 'ledger S1: reversible isothermal compression, 300 K, 100 → 500 kPa', 14, c6B.deep, 'text-anchor="middle" font-weight="700"'))
  b.push(therm6BRect(50, 50, 620, 70, c6B.cream, 10))
  b.push(`<rect x="50" y="50" width="620" height="70" rx="10" fill="none" stroke="${c6B.tealDeep}" stroke-width="1.5"/>`)
  b.push(therm6BT(75, 80, 'system (air)', 12.5, c6B.deep, 'font-weight="700"'))
  b.push(therm6BT(75, 104, 'Δs = −R ln 5 = −0.287 × 1.6094', 13.5, c6B.deep, ''))
  b.push(therm6BT(645, 95, '−0.4619 kJ/(kg·K)', 15, c6B.red, 'text-anchor="end" font-weight="700"'))
  b.push(therm6BRect(50, 138, 620, 70, c6B.peach, 10))
  b.push(`<rect x="50" y="138" width="620" height="70" rx="10" fill="none" stroke="${c6B.orange}" stroke-width="1.5"/>`)
  b.push(therm6BT(75, 168, 'surroundings (reservoir at 300 K)', 12.5, c6B.deep, 'font-weight="700"'))
  b.push(therm6BT(75, 192, 'ΔS = +q/T with q out = R T ln 5 = 138.6 kJ/kg', 13.5, c6B.deep, ''))
  b.push(therm6BT(645, 183, '+0.4619 kJ/(kg·K)', 15, c6B.green, 'text-anchor="end" font-weight="700"'))
  b.push(therm6BRect(50, 222, 620, 32, c6B.mint, 8))
  b.push(therm6BT(360, 243, 'S1 closes: −0.4619 + 0.4619 = 0 entropy generated', 13, c6B.deep, 'text-anchor="middle" font-weight="700"'))
  return therm6BSvg(720, 280, b.join(''), 'Solution ledger for the reversible isothermal compression: system and surroundings rows closing at zero')
}

// S2 — solution ladder for E6.1: the relative-pressure craft
function therm6BSol2(): string {
  const b: string[] = []
  b.push(therm6BT(360, 30, 'ladder S2: the Pr craft for an isentropic compressor, P2 / P1 = 8', 14, c6B.deep, 'text-anchor="middle" font-weight="700"'))
  b.push(therm6BRect(40, 90, 200, 70, c6B.cream, 10))
  b.push(`<rect x="40" y="90" width="200" height="70" rx="10" fill="none" stroke="${c6B.tealDeep}" stroke-width="1.5"/>`)
  b.push(therm6BT(140, 118, 'inlet: 300 K', 13, c6B.deep, 'text-anchor="middle" font-weight="700"'))
  b.push(therm6BT(140, 142, 'Pr1 read from the air table', 12, c6B.deep, 'text-anchor="middle"'))
  b.push(`<line x1="242" y1="125" x2="272" y2="125" stroke="${c6B.amber}" stroke-width="2"/>`)
  b.push(`<polygon points="282,125 268,118 268,132" fill="${c6B.amber}"/>`)
  b.push(therm6BT(258, 112, '× 8', 12, c6B.deep, 'text-anchor="middle"'))
  b.push(therm6BRect(284, 90, 200, 70, c6B.peach, 10))
  b.push(`<rect x="284" y="90" width="200" height="70" rx="10" fill="none" stroke="${c6B.orange}" stroke-width="1.5"/>`)
  b.push(therm6BT(384, 118, 'exit state', 13, c6B.deep, 'text-anchor="middle" font-weight="700"'))
  b.push(therm6BT(384, 142, 'Pr2 = 8 × Pr1', 12.5, c6B.deep, 'text-anchor="middle"'))
  b.push(`<line x1="486" y1="125" x2="516" y2="125" stroke="${c6B.amber}" stroke-width="2"/>`)
  b.push(`<polygon points="526,125 512,118 512,132" fill="${c6B.amber}"/>`)
  b.push(therm6BT(502, 112, 'table read', 12, c6B.deep, 'text-anchor="middle"'))
  b.push(therm6BRect(528, 90, 152, 70, c6B.mint, 10))
  b.push(`<rect x="528" y="90" width="152" height="70" rx="10" fill="none" stroke="${c6B.green}" stroke-width="1.5"/>`)
  b.push(therm6BT(604, 118, 'isentropic: s2 = s1', 12.5, c6B.deep, 'text-anchor="middle" font-weight="700"'))
  b.push(therm6BT(604, 142, 'T2 falls out', 12, c6B.deep, 'text-anchor="middle"'))
  b.push(therm6BT(360, 204, 'one multiplication: Pr2 = 8 Pr1, then the air table returns the exit temperature', 12.5, c6B.deep, 'text-anchor="middle"'))
  b.push(therm6BRect(160, 228, 400, 30, c6B.green, 8))
  b.push(`<text x="360" y="248" text-anchor="middle" font-size="13.5" font-weight="700" fill="${therm6BWht}">Pr2 / Pr1 = P2 / P1 = 8</text>`)
  return therm6BSvg(720, 280, b.join(''), 'Solution ladder for the isentropic compressor: relative pressure multiplied by eight then read back')
}

// S3 — solution two-route check for E6.2
function therm6BSol3(): string {
  const b: string[] = []
  b.push(therm6BT(380, 30, 'check S3: both doors on 300 K, 100 kPa → 600 K, 500 kPa', 14, c6B.deep, 'text-anchor="middle" font-weight="700"'))
  b.push(therm6BRect(40, 50, 180, 58, c6B.gold, 10))
  b.push(`<rect x="40" y="50" width="180" height="58" rx="10" fill="none" stroke="${c6B.deep}" stroke-width="1.5"/>`)
  b.push(therm6BT(130, 74, 'state 1', 12.5, c6B.deep, 'text-anchor="middle" font-weight="700"'))
  b.push(therm6BT(130, 96, '300 K, 100 kPa', 13, c6B.deep, 'text-anchor="middle"'))
  b.push(therm6BRect(40, 182, 180, 58, c6B.gold, 10))
  b.push(`<rect x="40" y="182" width="180" height="58" rx="10" fill="none" stroke="${c6B.deep}" stroke-width="1.5"/>`)
  b.push(therm6BT(130, 206, 'state 2', 12.5, c6B.deep, 'text-anchor="middle" font-weight="700"'))
  b.push(therm6BT(130, 228, '600 K, 500 kPa', 13, c6B.deep, 'text-anchor="middle"'))
  b.push(`<line x1="130" y1="112" x2="130" y2="172" stroke="${therm6BArrow}" stroke-width="2"/>`)
  b.push(`<polygon points="130,180 124,168 136,168" fill="${therm6BArrow}"/>`)
  b.push(therm6BT(130, 262, 'v1 = 0.861, v2 = 0.3444 m³/kg', 11.5, c6B.deep, 'text-anchor="middle"'))
  b.push(therm6BRect(300, 50, 430, 90, c6B.cream, 10))
  b.push(`<rect x="300" y="50" width="430" height="90" rx="10" fill="none" stroke="${c6B.tealDeep}" stroke-width="1.5"/>`)
  b.push(therm6BT(320, 72, 'door 1: the T,P pair', 12.5, c6B.deep, 'font-weight="700"'))
  b.push(therm6BT(320, 98, 'cp ln 2 − R ln 5 = 0.6966 − 0.4619', 13, c6B.deep, ''))
  b.push(therm6BT(320, 126, 'Δs = 0.2347 kJ/(kg·K)', 14, c6B.deep, 'font-weight="700"'))
  b.push(therm6BRect(300, 170, 430, 90, c6B.peach, 10))
  b.push(`<rect x="300" y="170" width="430" height="90" rx="10" fill="none" stroke="${c6B.orange}" stroke-width="1.5"/>`)
  b.push(therm6BT(320, 192, 'door 2: the T,v pair', 12.5, c6B.deep, 'font-weight="700"'))
  b.push(therm6BT(320, 218, 'cv ln 2 + R ln 0.4 = 0.4977 − 0.2630', 13, c6B.deep, ''))
  b.push(therm6BT(320, 246, 'Δs = 0.2347 kJ/(kg·K)', 14, c6B.deep, 'font-weight="700"'))
  b.push(therm6BRect(430, 148, 170, 22, c6B.green, 11))
  b.push(`<text x="515" y="164" text-anchor="middle" font-size="12.5" font-weight="700" fill="${therm6BWht}">identical: 0.2347</text>`)
  b.push(`<line x1="220" y1="79" x2="292" y2="94" stroke="${c6B.amber}" stroke-width="2"/>`)
  b.push(`<polygon points="300,96 286,86 284,100" fill="${c6B.amber}"/>`)
  b.push(`<line x1="220" y1="211" x2="292" y2="216" stroke="${c6B.amber}" stroke-width="2"/>`)
  b.push(`<polygon points="300,217 286,207 284,221" fill="${c6B.amber}"/>`)
  return therm6BSvg(760, 290, b.join(''), 'Solution check that the T,P and T,v doors agree at 0.2347 for the same end states')
}

// ── exercises ──
therm6BBlocks.push(
  { kind: 'exercises', title: 'Drill the Reads', sets: [
    { level: 'L1', questions: [
      { q: 'Name the property equation that prices entropy change from the du, P dv pair.', solution: [ 'Recall the two relations manufactured from the closed-system energy balance plus reversible-path readings.', 'The du, P dv pair is the door of the first relation.', 'State it together with its validity claim: it holds for every process between the end states, reversible or not.' ], answer: 'the first TdS relation: T ds = du + P dv' },
      { q: 'Which property pairs can fix the entropy change of an ideal gas without any path?', solution: [ 'For an ideal gas with constant specific heats, both TdS relations integrate in closed form.', 'Equation 6.3 fixes ds from the T,v pair through cv ln(T2/T1) + R ln(v2/v1).', 'Equation 6.4 fixes ds from the T,P pair through cp ln(T2/T1) − R ln(P2/P1).', 'The two doors agree on fixed states, so either pair suffices.' ], answer: 'the T,v pair or the T,P pair — both doors price ds from end states alone' },
    ] },
    { level: 'L2', questions: [
      { q: 'Air is heated from 400 K to 800 K at constant volume. Read Δs with the air register.', solution: [ 'Take: at constant volume the volume log dies, so Δs = cv ln(T2/T1).', 'Compute: cv = 0.718 kJ/(kg·K) and ln 2 = 0.6931.', 'Multiply: Δs = 0.718 × 0.6931 = 0.4977 kJ/(kg·K).' ], answer: 'Δs = 0.718 ln 2 = 0.4977 kJ/(kg·K)' },
      { q: 'Air is heated from 400 K to 800 K at constant pressure. Read Δs.', solution: [ 'Take: at constant pressure the pressure log dies, so Δs = cp ln(T2/T1).', 'Compute: cp = 1.005 kJ/(kg·K) and ln 2 = 0.6931.', 'Multiply: Δs = 1.005 × 0.6931 = 0.6966 kJ/(kg·K).', 'Audit: the ratio to the constant-volume read is 1.005 / 0.718 = 1.4 = gamma, the register closing.' ], answer: 'Δs = 1.005 ln 2 = 0.6966 kJ/(kg·K)' },
      { q: 'Water with c = 4.18 kJ/(kg·K) is heated from 30°C to 90°C. Find Δs.', solution: [ 'Convert to absolute: T1 = 303.15 K, T2 = 363.15 K.', 'Take the incompressible read: Δs = c ln(T2/T1).', 'Compute the log: ln(363.15/303.15) = ln 1.1978 = 0.1805.', 'Multiply: Δs = 4.18 × 0.1805 = 0.7549 kJ/(kg·K).' ], answer: 'Δs = 4.18 ln(363.15/303.15) = 0.7549 kJ/(kg·K)' },
    ] },
    { level: 'L3', questions: [
      { q: 'exam-style: air expands isothermally at 300 K from 250 kPa to 100 kPa, a pressure ratio of 2.5. Price Δs and fix its sign.', solution: [ 'Split: isothermal — the temperature log dies and only the volume or pressure log survives.', 'The expansion grows the volume by a factor of 2.5, so Δs = R ln(v2/v1) = 0.287 ln 2.5.', 'Compute: ln 2.5 = 0.9163 and 0.287 × 0.9163 = 0.2630.', 'Fix the sign: expansion at constant temperature banks entropy, so the read is positive.' ], answer: 'Δs = 0.287 ln 2.5 = +0.2630 kJ/(kg·K), positive because the isothermal expansion grows the volume' },
      { q: 'Air moves from 300 K, 200 kPa to 600 K, 400 kPa. Read Δs through the T,P door.', solution: [ 'Take: Δs = cp ln(T2/T1) − R ln(P2/P1).', 'Both ratios equal 2, so Δs = (cp − R) ln 2 = cv ln 2.', 'Compute: 1.005 − 0.287 = 0.718 and 0.718 × 0.6931 = 0.4977 kJ/(kg·K).', 'Notice: equal temperature and pressure doublings make the read exactly the constant-volume read.' ], answer: 'Δs = (1.005 − 0.287) ln 2 = 0.4977 kJ/(kg·K)' },
      { q: 'At the same temperature rise, which read is larger for air: the constant-volume read or the constant-pressure read? Justify with the register.', solution: [ 'Both reads share the factor ln(T2/T1) from the same temperature ratio.', 'The constants decide: cp = 1.005 exceeds cv = 0.718 kJ/(kg·K).', 'On the 300 → 600 K doubling the constant-pressure read banks 0.6966 against 0.4977.', 'The ratio 0.6966 / 0.4977 = 1.4 = cp/cv confirms the register.' ], answer: 'constant pressure, since cp > cv; the ratio of the two reads is gamma = 1.4' },
    ] },
    { level: 'L4', questions: [
      { q: 'exam-style: air is taken from 300 K, 100 kPa to 450 K, 200 kPa. Price Δs through the T,P door.', solution: [ 'Take: Δs = cp ln(T2/T1) − R ln(P2/P1).', 'The temperature ratio is 450/300 = 1.5 and the pressure ratio is 200/100 = 2.', 'Compute the temperature piece: 1.005 ln 1.5 = 1.005 × 0.4055 = 0.4075.', 'Compute the pressure piece: 0.287 ln 2 = 0.287 × 0.6931 = 0.1989.', 'Subtract: 0.4075 − 0.1989 = 0.2086 kJ/(kg·K).' ], answer: 'Δs = 1.005 ln 1.5 − 0.287 ln 2 = 0.2086 kJ/(kg·K)' },
      { q: 'A solid with c = 0.9 kJ/(kg·K) is heated from 20°C to 120°C. Find Δs.', solution: [ 'Convert to absolute: T1 = 293.15 K, T2 = 393.15 K.', 'Take the incompressible read: Δs = c ln(T2/T1).', 'Compute the log: ln(393.15/293.15) = ln 1.3412 = 0.2936.', 'Multiply: Δs = 0.9 × 0.2936 = 0.2642 kJ/(kg·K).' ], answer: 'Δs = 0.9 ln(393.15/293.15) = 0.2642 kJ/(kg·K)' },
      { q: 'Show what the second TdS relation says for an ideal gas heated at constant pressure.', solution: [ 'Start from T ds = dh − v dP.', 'At constant pressure dP = 0 kills the pressure term outright.', 'For an ideal gas dh = cp dT.', 'So the relation collapses to ds = cp dT/T: entropy rides temperature alone, carrying the larger specific heat.' ], answer: 'at constant pressure the second relation reads ds = cp dT/T' },
    ] },
    { level: 'L5', questions: [
      { q: 'Prove that the two TdS relations are consistent with each other for an ideal gas.', solution: [ 'Write both relations: T ds = du + P dv and T ds = dh − v dP.', 'Subtract the first from the second: dh − du = d(Pv).', 'For an ideal gas Pv = RT, so d(Pv) = R dT.', 'The identity matches cp − cv = R from the air register — the two relations are one property structure, not two guesses.' ], answer: 'subtracting gives dh − du = d(Pv) = R dT, consistent with cp − cv = R' },
      { q: 'exam-style: air is compressed reversibly and isothermally at 300 K from 100 kPa to 500 kPa. Close the universe ledger for the process.', solution: [ 'System: Δs = −R ln(P2/P1) = −0.287 ln 5 = −0.4619 kJ/(kg·K).', 'Heat rejected: q out = R T ln 5 = 0.287 × 300 × 1.6094 = 138.6 kJ/kg.', 'Surroundings: ΔS = +q/T = 138.6 / 300 = +0.4619 kJ/(kg·K).', 'Total: −0.4619 + 0.4619 = 0 — a reversible process generates no entropy of its own, as the ledger S1 shows.' ], answer: 'system −0.4619, surroundings +0.4619, total 0 (reversible)', figures: [ { caption: 'the isothermal ledger of S1: system −0.4619, surroundings +0.4619, total zero', svg: therm6BSol1() } ] },
    ] },
    { level: 'L6', questions: [
      { q: 'exam-style: an isentropic compressor with pressure ratio 8 draws air at 300 K. Set up the relative-pressure read that returns the exit temperature.', solution: [ 'Isentropic means s2 = s1, so the air-table read applies: Pr2 / Pr1 = P2 / P1.', 'With pressure ratio 8: Pr2 = 8 Pr1 — the ladder S2 shows the multiplication.', 'Read Pr1 at 300 K from the air table and multiply by 8.', 'Enter the table with Pr2 and read T2: the isentropic exit temperature falls out with no iteration.' ], answer: 'Pr2 / Pr1 = P2 / P1 = 8; read Pr1 at 300 K, multiply by 8, and the table returns T2', figures: [ { caption: 'the relative-pressure ladder of S2: one multiplication from inlet Pr to exit Pr', svg: therm6BSol2() } ] },
      { q: 'exam-style: air moves from 300 K, 100 kPa to 600 K, 500 kPa, with v1 = 0.861 and v2 = 0.3444 $\\mathrm{m}^3/\\mathrm{kg}$. Prove both TdS doors agree.', solution: [ 'Door 1, the T,P pair: Δs = cp ln 2 − R ln 5 = 0.6966 − 0.4619 = 0.2347 kJ/(kg·K).', 'Door 2, the T,v pair: Δs = cv ln 2 + R ln(v2/v1) = 0.4977 + 0.287 ln 0.4.', 'Compute the volume log: ln 0.4 = −0.9163, so the volume piece is −0.2630.', 'Total: 0.4977 − 0.2630 = 0.2347 kJ/(kg·K) — identical to the fourth decimal, as check S3 shows.' ], answer: 'both doors give 0.2347 kJ/(kg·K): 0.718 ln 2 + 0.287 ln 0.4 = 0.4977 − 0.2630', figures: [ { caption: 'the two-route check of S3: both doors return 0.2347 on the same end states', svg: therm6BSol3() } ] },
    ] },
  ] },
)

// ── formula cards + roman list of the five reads ──
therm6BBlocks.push(
  { kind: 'formula', name: 'The First TdS Relation', latex: 'T\\,ds = du + P\\,dv', note: 'entropy from the du, P dv pair; built from the closed-system energy balance, valid for every process between end states' },
  { kind: 'formula', name: 'The Second TdS Relation', latex: 'T\\,ds = dh - v\\,dP', note: 'entropy from the dh, v dP pair; the turbine-door form, consistent with the first through dh − du = d(Pv)' },
  { kind: 'formula', name: 'Ideal-Gas Entropy Change', latex: 's_2 - s_1 = c_p \\ln\\frac{T_2}{T_1} - R \\ln\\frac{P_2}{P_1}', note: 'the T,P door with the air register in tow: R = 0.287, cp = 1.005, cv = 0.718 kJ/(kg·K), gamma = 1.4; the T,v twin swaps in cv ln and + R ln(v2/v1)' },
  { kind: 'formula', name: 'Incompressible Entropy Change', latex: 's_2 - s_1 = c \\ln\\frac{T_2}{T_1}', note: 'dv ≈ 0 kills the P dv term; liquids and solids ride temperature only, water 20 → 80 °C banking 0.7784 kJ/(kg·K)' },
  { kind: 'list', items: [ 'Read one, the property trick: build the TdS relations from the first law plus reversible-path readings, and they price every process between the end states.', 'Read two, pick the door: the T,v pair integrates through cv ln(T2/T1) + R ln(v2/v1), the T,P pair through cp ln(T2/T1) − R ln(P2/P1).', 'Read three, the air register: R = 0.287, cp = 1.005, cv = 0.718 kJ/(kg·K), ratio 1.4 — it prices every ideal-gas read and audits every sign.', 'Read four, ride temperature: incompressible bodies bank c ln(T2/T1) alone, from water at 0.7784 kJ/(kg·K) down to a solid at 0.2642.', 'Read five, the craft: for isentropic air work the relative-pressure ratio Pr2 / Pr1 = P2 / P1 replaces the tables — the instrument lesson 6.3 prices.' ], ordered: true, marker: 'roman' },
)

export const lessonTherm6B: Lesson = {
  id: 'therm-tds-relations',
  number: '6.2',
  title: 'The TdS Relations',
  concepts: [
    'the first TdS relation',
    'the second TdS relation',
    'ideal-gas entropy change',
    'relative pressure',
    'incompressible substances',
    'cp and cv',
    'the air register',
  ],
  objectives: [
    'derive both TdS relations from the closed-system energy balance on a reversible path',
    'compute entropy change of ideal gases from T,P and from T,v',
    'price the air register (R 0.287, cp 1.005, cv 0.718, gamma 1.4)',
    'compute entropy change of incompressible liquids and solids from c ln(T2/T1)',
    'explain why Pr-ratio craft replaces the tables for isentropic air work',
    'show both TdS routes agree on fixed states',
  ],
  prerequisites: ['therm-entropy-earned-from-inequality', 'therm-work-heat-path-functions'],
  sources: ['thermo-ch06-ground'],
  blocks: therm6BBlocks,
}

/**
 * Thermodynamics — chapter 6 "Entropy" (EXAM-GAP LANE RUN 49). Seat C owns
 * lesson 6.3 'Isentropic Processes and Efficiency' only.
 *
 * VERIFY-FIRST LAW: docs/research/thermodynamics-ch06-wip/v-therm6C.ts (engine)
 * is the pin register for this seat — run `bun
 * docs/research/thermodynamics-ch06-wip/v-therm6C.ts` until 0 failures. All
 * pinned numbers in this file are governed by that engine.
 *
 * PALETTE LAW (seat C): warm census only — greens #16a34a/#166534/#65a30d,
 * teals #0d9488/#0f766e, amber #d97706, orange #ea580c, refusal red #dc2626,
 * panels #fef3c7/#ffedd5, separators #fcd34d, faint dots #5eead4, white.
 * NO blue, NO indigo/violet, NO retired muted set. Strokes >= 1.2px. Every
 * <text> carries the white paint-order halo, except plain-white in-bar value
 * labels on solid fills. SVG text is PLAIN (no math delimiters, no carets,
 * no markdown); minus is U+2212. Helpers carry the seat-C prefix (c6C, f6C,
 * r6C, therm6C*) so the assembler can keep them beside the other seats
 * without collision.
 *
 * SUPERSCRIPT LAW: powers live in KaTeX inside the math delimiters in prose
 * and in the latex fields; plain text (SVG, table cells, headings) uses words
 * or Unicode — never a caret character.
 */

const c6C = { green: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', panelA: '#fef3c7', panelB: '#ffedd5', sep: '#fcd34d', dots: '#5eead4', white: '#ffffff' }
const f6C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r6C = (n: number) => Math.round(n * 100) / 100

const therm6CTxt = (x: number, y: number, s: string, size = 12.5, color: string = c6C.ink, anchor = 'middle', weight = '600') =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r6C(x)}" y="${r6C(y)}" font-family="${f6C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

// plain-white in-bar value label: sits on a solid fill, no halo by the audit's own rule
const therm6CWht = (x: number, y: number, s: string, size = 12.5, anchor = 'middle', weight = '700') =>
  `<text x="${r6C(x)}" y="${r6C(y)}" font-family="${f6C}" font-size="${size}" fill="#ffffff" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const therm6CLine = (x1: number, y1: number, x2: number, y2: number, color: string = c6C.ink, w = 2.4, dash?: string) =>
  `<line x1="${r6C(x1)}" y1="${r6C(y1)}" x2="${r6C(x2)}" y2="${r6C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm6CRect = (x: number, y: number, w: number, h: number, fill: string = c6C.white, stroke: string = c6C.ink, sw = 1.6, rad = 0, dash?: string) =>
  `<rect x="${r6C(x)}" y="${r6C(y)}" width="${r6C(w)}" height="${r6C(h)}" rx="${r6C(rad)}" ry="${r6C(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm6CArrow = (x1: number, y1: number, x2: number, y2: number, color: string = c6C.ink, w = 2.4) => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = x2 - ux * 10
  const by = y2 - uy * 10
  const px = -uy * 4.6
  const py = ux * 4.6
  return therm6CLine(x1, y1, bx, by, color, w) +
    `<polygon points="${r6C(x2)},${r6C(y2)} ${r6C(bx + px)},${r6C(by + py)} ${r6C(bx - px)},${r6C(by - py)}" fill="${color}"/>`
}

const therm6CBadge = (x: number, y: number, w: number, h: number, fill: string, stroke: string, label: string, labelColor: string) =>
  therm6CRect(x, y, w, h, fill, stroke, 1.4, 6) +
  therm6CTxt(x + w / 2, y + h / 2 + 4, label, 10, labelColor, 'middle', '700')

const therm6CSvg = (w: number, h: number, label: string, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

// Figure F1 — the isentropic versus actual compression sketched on the T-s plane
const therm6CFig1 = ({ aria }: { aria: string }): string => {
  const P = c6C
  let b = ''
  b += therm6CTxt(460, 26, 'The isentropic benchmark against the actual compression on the T-s plane', 13.5, P.ink, 'middle', '700')
  b += therm6CTxt(460, 44, 'air compressed through ratio 8 from 300 K: the vertical ideal and the right-drifting real', 10.5, P.mid)
  // axes
  b += therm6CLine(90, 70, 90, 350, P.ink, 2)
  b += therm6CLine(90, 350, 840, 350, P.ink, 2)
  b += therm6CTxt(70, 62, 'T, kelvin', 11, P.ink, 'middle', '700')
  b += therm6CTxt(838, 368, 's, entropy', 11, P.ink, 'end', '700')
  const tick = (t: number, lab: string) => {
    const y = 330 - (t - 300) * 0.8
    return therm6CLine(84, y, 90, y, P.ink, 1.4) + therm6CTxt(78, y + 4, lab, 10.5, P.ink, 'end')
  }
  b += tick(300, '300')
  b += tick(400, '400')
  b += tick(500, '500')
  b += tick(600, '600')
  // isobars (dashed sketches)
  b += therm6CLine(160, 346.3, 430, 236.4, P.mid, 1.6, '6 4')
  b += therm6CTxt(436, 240, 'isobar P1: the inlet pressure', 10.5, P.mid, 'start')
  b += therm6CLine(150, 158.4, 400, 58.7, P.amber, 1.6, '6 4')
  b += therm6CTxt(406, 62, 'isobar P2', 10.5, P.amber, 'start', '700')
  // the 2s temperature read line
  b += therm6CLine(92, 135.3, 204, 135.3, P.sep, 1.2, '4 4')
  // the two process curves
  b += `<path d="M 200 330 C 200 270 202 200 208 135.3" fill="none" stroke="${P.teal}" stroke-width="2.6" stroke-linecap="round"/>`
  b += `<path d="M 200 330 C 210 255 255 150 330 86.6" fill="none" stroke="${P.orange}" stroke-width="2.6" stroke-linecap="round"/>`
  // states
  b += `<circle cx="200" cy="330" r="4.5" fill="${P.teal}"/>`
  b += therm6CTxt(190, 334, 'inlet 1: 300 K', 11, P.ink, 'end')
  b += `<circle cx="208" cy="135.3" r="4.5" fill="${P.teal}"/>`
  b += therm6CTxt(196, 122, '2s: 543.4 K', 11, P.tealInk, 'end', '700')
  b += therm6CTxt(196, 108, 'the isentropic exit', 10, P.tealInk, 'end')
  b += `<circle cx="330" cy="86.6" r="4.5" fill="${P.orange}"/>`
  b += therm6CTxt(342, 92, '2a: 604.3 K', 11, P.orange, 'start', '700')
  b += therm6CTxt(342, 106, 'the actual exit', 10, P.orange, 'start')
  b += therm6CTxt(460, 402, 'from 2s to 2a the shared exit isobar drifts right: the gap is S_gen, the receipt figures F2 and F3 price', 10.5, P.mid)
  return therm6CSvg(920, 420, aria, b)
}

// Figure F2 — the compressor benchmark bars: w_s 244.7 against w_a 305.8 at eta_C = 0.8
const therm6CFig2 = ({ aria }: { aria: string }): string => {
  const P = c6C
  let b = ''
  b += therm6CTxt(460, 26, 'The compressor benchmark: ideal core against actual input', 13.5, P.ink, 'middle', '700')
  b += therm6CTxt(460, 44, 'specific work to drive the compressor, kJ per kg — the input device pays more than the ideal', 10.5, P.mid)
  b += therm6CLine(250, 64, 250, 222, P.ink, 2)
  b += therm6CRect(250, 78, 416.1, 46, P.teal, P.tealInk, 1.6)
  b += therm6CWht(458, 106, '244.7 kJ/kg', 12.5)
  b += therm6CTxt(240, 106, 'w_s isentropic core', 11, P.tealInk, 'end', '700')
  b += therm6CRect(250, 158, 520, 46, P.orange, P.ink, 1.6)
  b += therm6CWht(510, 186, '305.8 kJ/kg', 12.5)
  b += therm6CTxt(240, 186, 'w_a actual machine', 11, P.orange, 'end', '700')
  b += therm6CRect(666.1, 158, 103.9, 46, 'none', P.red, 1.6, 0, '5 4')
  b += therm6CTxt(778, 186, '+61.1 kJ/kg extra', 11, P.red, 'start', '700')
  b += therm6CTxt(460, 248, 'η_C = w_s / w_a = 244.7 / 305.8 = 0.80 — the ideal cost over the actual cost', 11.5, P.tealInk, 'middle', '700')
  b += therm6CTxt(460, 272, 'exit temperature climbs from 543.4 K to 604.3 K: the 60.9 K drift is the friction receipt', 10.5, P.mid)
  return therm6CSvg(920, 290, aria, b)
}

// Figure F3 — the turbine benchmark bars: w_s 540.2 against w_a 459.2 at eta_T = 0.85
const therm6CFig3 = ({ aria }: { aria: string }): string => {
  const P = c6C
  let b = ''
  b += therm6CTxt(460, 26, 'The turbine benchmark: ideal yield against actual output', 13.5, P.ink, 'middle', '700')
  b += therm6CTxt(460, 44, 'specific work delivered, kJ per kg — the output device collects less than the ideal yields', 10.5, P.mid)
  b += therm6CLine(250, 64, 250, 222, P.ink, 2)
  b += therm6CRect(250, 78, 520, 46, P.teal, P.tealInk, 1.6)
  b += therm6CWht(510, 106, '540.2 kJ/kg', 12.5)
  b += therm6CTxt(240, 106, 'w_s isentropic yield', 11, P.tealInk, 'end', '700')
  b += therm6CRect(250, 158, 442, 46, P.orange, P.ink, 1.6)
  b += therm6CWht(471, 186, '459.2 kJ/kg', 12.5)
  b += therm6CTxt(240, 186, 'w_a actual machine', 11, P.orange, 'end', '700')
  b += therm6CRect(692, 158, 78, 46, 'none', P.red, 1.6, 0, '5 4')
  b += therm6CTxt(778, 186, '−81.0 kJ/kg shortfall', 11, P.red, 'start', '700')
  b += therm6CTxt(460, 248, 'η_T = w_a / w_s = 459.2 / 540.2 = 0.85 — the actual yield over the ideal yield', 11.5, P.tealInk, 'middle', '700')
  b += therm6CTxt(460, 272, 'exits: 662.5 K isentropic versus 743.1 K actual — the 80.6 K drift is the entropy receipt', 10.5, P.mid)
  return therm6CSvg(920, 300, aria, b)
}

// Figure F4 — the ratio ladder: pressure ratios 4, 8, 10, 16 to their temperature factors
const therm6CFig4 = ({ aria }: { aria: string }): string => {
  const P = c6C
  let b = ''
  b += therm6CTxt(460, 26, 'The ratio ladder at the 0.2857 exponent', 13.5, P.ink, 'middle', '700')
  b += therm6CTxt(460, 44, 'air, γ = 1.4 — the factor multiplies the inlet temperature', 10.5, P.mid)
  b += therm6CLine(100, 240, 820, 240, P.ink, 2)
  const bars = [
    { x: 150, fac: 1.4860, lab: 'ratio 4', fill: P.teal },
    { x: 320, fac: 1.8114, lab: 'ratio 8', fill: P.amber },
    { x: 490, fac: 1.9307, lab: 'ratio 10', fill: P.teal },
    { x: 660, fac: 2.2082, lab: 'ratio 16', fill: P.teal },
  ]
  bars.forEach((bar) => {
    const h = bar.fac * 85
    const y = 240 - h
    b += therm6CRect(bar.x, y, 110, h, bar.fill, P.ink, 1.6)
    b += therm6CTxt(bar.x + 55, y - 10, bar.fac.toFixed(4), 12, P.ink, 'middle', '700')
    b += therm6CTxt(bar.x + 55, 262, bar.lab, 11.5, P.ink, 'middle', '700')
  })
  b += therm6CBadge(312, 272, 126, 20, P.panelB, P.orange, 'the lesson witness', P.orange)
  b += therm6CTxt(460, 308, 'from 300 K: ratio 4 lands at 445.8 K, ratio 8 at 543.4 K, ratio 16 at 662.5 K — the exits the exercises verify', 10.5, P.mid)
  return therm6CSvg(920, 320, aria, b)
}

// Figure F5 — the entropy receipt of the actual turbine and its lost-work price
const therm6CFig5 = ({ aria }: { aria: string }): string => {
  const P = c6C
  let b = ''
  b += therm6CTxt(460, 26, 'The entropy receipt of the actual turbine and its lost-work price', 13.5, P.ink, 'middle', '700')
  b += therm6CTxt(460, 44, 'one adiabatic kilogram of air through ratio 8 at η_T = 0.85', 10.5, P.mid)
  b += therm6CLine(250, 64, 250, 222, P.ink, 2)
  b += therm6CRect(250, 78, 184.2, 44, P.teal, P.tealInk, 1.6)
  b += therm6CTxt(444, 105, '0.1151 kJ/(kg·K)', 12, P.ink, 'start', '700')
  b += therm6CTxt(240, 105, 'S_gen generated', 11, P.tealInk, 'end', '700')
  b += therm6CTxt(250, 140, 'adiabatic: Δs = s_out − s_in IS the generation', 9.5, P.mid, 'start')
  b += therm6CRect(250, 158, 414, 44, P.orange, P.ink, 1.6)
  b += therm6CWht(457, 185, '34.5 kJ/kg', 12.5)
  b += therm6CTxt(240, 185, 'T0 S_gen lost work', 11, P.orange, 'end', '700')
  b += therm6CTxt(250, 220, 'the 6.4 bridge: the 300 K ambient prices the receipt', 9.5, P.mid, 'start')
  b += therm6CTxt(460, 250, 'the exit-state shortfall is 81.0 kJ/kg; the ambient bills 34.5 kJ/kg — 6.4 reconciles the two ledgers', 10.5, P.mid)
  return therm6CSvg(920, 280, aria, b)
}

// Solution figure S1 — the compression ladder of the 0.8 compressor (for E3.2)
const therm6CSol1 = ({ aria }: { aria: string }): string => {
  const P = c6C
  let b = ''
  b += therm6CTxt(460, 24, 'The compression ladder: 300 K inlet, 543.4 K ideal, 604.3 K actual', 13, P.ink, 'middle', '700')
  b += `<circle cx="170" cy="140" r="6" fill="${P.teal}"/>`
  b += therm6CTxt(170, 116, 'inlet 1: 300 K', 11.5, P.ink, 'middle', '700')
  b += therm6CTxt(170, 168, 'the inlet state', 10, P.mid, 'middle')
  b += therm6CArrow(182, 140, 446, 140, P.teal, 2.4)
  b += therm6CTxt(314, 128, 'multiply by 1.8114', 9.5, P.tealInk, 'middle', '700')
  b += `<circle cx="460" cy="140" r="6" fill="${P.teal}"/>`
  b += therm6CTxt(460, 116, '2s: 543.4 K', 11.5, P.tealInk, 'middle', '700')
  b += therm6CTxt(460, 168, 'isentropic exit', 10, P.tealInk, 'middle')
  b += therm6CArrow(474, 140, 736, 140, P.orange, 2.4)
  b += therm6CTxt(605, 128, 'efficiency receipt, η_C = 0.8', 9.5, P.orange, 'middle', '700')
  b += `<circle cx="750" cy="140" r="6" fill="${P.orange}"/>`
  b += therm6CTxt(750, 116, '2a: 604.3 K', 11.5, P.orange, 'middle', '700')
  b += therm6CTxt(750, 168, 'actual exit', 10, P.orange, 'middle')
  b += therm6CLine(460, 186, 750, 186, P.red, 1.4, '5 4')
  b += therm6CLine(460, 180, 460, 192, P.red, 1.4)
  b += therm6CLine(750, 180, 750, 192, P.red, 1.4)
  b += therm6CTxt(605, 210, '+60.9 K of friction receipt', 11, P.red, 'middle', '700')
  b += therm6CTxt(460, 240, 'w_s = 244.7 kJ/kg ideal; w_a = 305.8 kJ/kg actual — the ladder the efficiency is priced on', 10.5, P.mid)
  return therm6CSvg(920, 270, aria, b)
}

// Solution figure S2 — the turbine benchmark bars at eta_T = 0.85 (for E4.1)
const therm6CSol2 = ({ aria }: { aria: string }): string => {
  const P = c6C
  let b = ''
  b += therm6CTxt(460, 24, 'The turbine benchmark bars at η_T = 0.85', 13, P.ink, 'middle', '700')
  b += therm6CLine(100, 230, 820, 230, P.ink, 2)
  b += therm6CRect(300, 35.5, 130, 194.5, P.teal, P.tealInk, 1.6)
  b += therm6CWht(365, 62, '540.2 kJ/kg', 12.5)
  b += therm6CTxt(365, 254, 'w_s isentropic yield', 11, P.tealInk, 'middle', '700')
  b += therm6CRect(520, 64.7, 130, 165.3, P.orange, P.ink, 1.6)
  b += therm6CWht(585, 92, '459.2 kJ/kg', 12.5)
  b += therm6CTxt(585, 254, 'w_a actual machine', 11, P.orange, 'middle', '700')
  b += therm6CLine(300, 35.5, 690, 35.5, P.red, 1.4, '5 4')
  b += therm6CLine(690, 35.5, 690, 64.7, P.red, 1.6)
  b += therm6CTxt(698, 54, 'the 81.0 kJ/kg shortfall', 11, P.red, 'start', '700')
  b += therm6CTxt(460, 280, 'η_T = 459.2 / 540.2 = 0.85; exits 662.5 K ideal, 743.1 K actual', 11, P.tealInk, 'middle', '700')
  return therm6CSvg(920, 300, aria, b)
}

// Solution figure S3 — the ratio-10 ladder at eta_T = 0.8 (for E6.1)
const therm6CSol3 = ({ aria }: { aria: string }): string => {
  const P = c6C
  let b = ''
  b += therm6CTxt(460, 24, 'The ratio-10 ladder at η_T = 0.8: 1000 K to 614.4 K', 13, P.ink, 'middle', '700')
  b += `<circle cx="170" cy="140" r="6" fill="${P.teal}"/>`
  b += therm6CTxt(170, 116, 'inlet 1: 1000 K', 11.5, P.ink, 'middle', '700')
  b += therm6CTxt(170, 168, 'the inlet state', 10, P.mid, 'middle')
  b += therm6CArrow(182, 140, 446, 140, P.teal, 2.4)
  b += therm6CTxt(314, 128, 'divide by 1.9307', 9.5, P.tealInk, 'middle', '700')
  b += `<circle cx="460" cy="140" r="6" fill="${P.teal}"/>`
  b += therm6CTxt(460, 116, '2s: 517.9 K', 11.5, P.tealInk, 'middle', '700')
  b += therm6CTxt(460, 168, 'isentropic exit', 10, P.tealInk, 'middle')
  b += therm6CArrow(474, 140, 736, 140, P.orange, 2.4)
  b += therm6CTxt(605, 128, 'efficiency receipt, η_T = 0.8', 9.5, P.orange, 'middle', '700')
  b += `<circle cx="750" cy="140" r="6" fill="${P.orange}"/>`
  b += therm6CTxt(750, 116, '2a: 614.4 K', 11.5, P.orange, 'middle', '700')
  b += therm6CTxt(750, 168, 'actual exit', 10, P.orange, 'middle')
  b += therm6CLine(460, 186, 750, 186, P.red, 1.4, '5 4')
  b += therm6CLine(460, 180, 460, 192, P.red, 1.4)
  b += therm6CLine(750, 180, 750, 192, P.red, 1.4)
  b += therm6CTxt(605, 210, '+96.5 K of entropy receipt', 11, P.red, 'middle', '700')
  b += therm6CTxt(460, 240, 'w_s = 484.5 kJ/kg ideal; w_a = 387.6 kJ/kg actual — the generalized census in one ladder', 10.5, P.mid)
  return therm6CSvg(920, 270, aria, b)
}

const therm6CBlocks: Lesson['blocks'] = [
  { kind: 'heading', text: 'The Honest Ideal: Reversible and Adiabatic at Once' },
  { kind: 'para', text: 'Strip a real compressor of its cooling jacket and a real turbine of its insulation and both become adiabatic — yet neither becomes clean. Friction still grinds inside, eddies still churn through the passages, the fluid still makes its abrupt unrestrained jumps, and every one of those defects writes itself into the entropy ledger as generation. A real adiabatic device leaves with S_gen above zero stamped on its exit, and the bigger the stamp, the further the machine sits from the best its pressure ratio could possibly buy. That best — the exit state no real machine can reach and none may beat — is where this lesson lives.' },
  { kind: 'para', text: 'The ledger read is one line long. For any adiabatic device the entropy balance collapses to S_gen = s_out − s_in: no heat crosses the boundary, so no entropy rides in or out on heat, and whatever the exit carries beyond the inlet is generation, pure and simple. The isentropic exit is the zero-generation edge of that ledger — the state the device would leave if friction, churn and every other defect were switched off together. Figure F1 sketches the two exits on the T-s plane and lets the eye do the audit.' },
  { kind: 'callout', tone: 'definition', title: 'Isentropic', text: 'A process that is reversible AND adiabatic together. Reversibility kills internal generation; adiabaticity bars entropy from crossing the boundary by heat; the two together force Δs = 0 and S_gen = 0. Iso means equal and entropic comes from entropy: the process walks a line of constant entropy on the T-s plane, which is why every sketch in this lesson treats vertical as ideal.' },
  { kind: 'equation', latex: 's_2 = s_1 \\quad\\Rightarrow\\quad \\Delta s = 0 \\tag{1}', note: 'the isentropic definition as a ledger line: reversible and adiabatic together leave the specific entropy unmoved between inlet and exit' },
  { kind: 'para', text: 'Why single out this double condition as the benchmark of the whole chapter? Because it is the only exit state a device cannot beat. The second law prices every actual adiabatic compression above the isentropic temperature and every actual adiabatic expansion below the isentropic work — always, for any fluid, any size, any manufacturer, any decade of engineering. The isentropic exit is therefore the honest ideal: not a machine someone might build, but the exact boundary between what work may lawfully be collected or must lawfully be paid, and what the law forbids outright.' },
  { kind: 'figure', caption: 'F1 · The isentropic versus actual compression sketched on the T-s plane: 300 K in, 543.4 K ideal, 604.3 K actual', svg: therm6CFig1({ aria: 'T s sketch of air compressed through ratio 8 from 300 kelvin: the vertical isentrope ends at 543.4 kelvin and the actual curve drifts right to 604.3 kelvin on the shared exit isobar' }) },
  { kind: 'para', text: 'Read the sketch in F1 the way the benchmarks below will read it. The vertical stroke from 300 K is the isentrope: entropy pinned, so the exit 2s lands at 543.4 K for a pressure ratio of 8. The real machine cannot hold the line — its drift to the right is S_gen itself — so it reaches the same exit pressure hotter, at 2a and 604.3 K. The gap that opens between 2s and 2a along the shared exit isobar is the entropy receipt, and everything this lesson prices hangs on pricing that gap.' },
  { kind: 'terms', items: [
    { term: 'isentropic process', def: 'reversible and adiabatic together: Δs = 0 and S_gen = 0 — the constant-entropy line on the T-s plane and the benchmark every adiabatic device is priced against' },
    { term: 'the isentropic benchmark', def: 'the exit state 2s a device would reach with friction, churn and every irreversibility switched off; the actual exit 2a must land on the correct side of it, always' },
    { term: 'S_gen', def: 'the entropy generated inside a device as it runs; for an adiabatic device it equals s_out − s_in directly, and the isentropic process is the one case where it reads exactly zero' },
    { term: 'η_T', def: 'turbine isentropic efficiency, w_a over w_s: what the machine actually yields divided by what the ideal would yield; the pinned case reads 459.2 over 540.2 = 0.85' },
    { term: 'η_C', def: 'compressor isentropic efficiency, w_s over w_a: what the ideal would cost divided by what the machine actually costs; the pinned case reads 244.7 over 305.8 = 0.8' },
    { term: 'exit states 2s and 2a', def: 'the two exits every benchmark compares: 2s on the isentrope, 2a the actual one — 543.4 K against 604.3 K for the lesson compressor, 662.5 K against 743.1 K for the lesson turbine' },
    { term: 'the honest ideal', def: 'the isentropic performance as the lawful boundary of achievement: no input device can be driven for less, no output device can yield more — the second law sees to both sides at once' },
  ] },
  { kind: 'heading', text: 'Deriving the Ideal-Gas Isentropic Relations' },
  { kind: 'para', text: 'The 6.2 lesson handed over the entropy change of the ideal gas as a formula pair — one relation in T and v, one in T and P — with the specific heats held constant. Impose the isentropic constraint on either relation and the formula stops describing entropy and starts dictating the path: temperature, pressure and volume may now move only in fixed proportion to one another. That dictated path is the whole content of the relations, and it integrates cleanly in five lines.' },
  { kind: 'derivation', title: 'Setting ds = 0 in the ideal-gas entropy relations', statement: 'For an ideal gas with constant specific heats cp and cv, impose the isentropic constraint ds = 0 on the combined entropy change relation and integrate between inlet state 1 and exit state 2 to earn the isentropic relations.', steps: [
    { label: 'Start from the TdS craft of 6.2', explanation: 'Take the combined entropy relation for the ideal gas with constant specific heats — the same relation that priced the 0.4977 and 0.6966 readings of the last lesson. The isentropic constraint turns it from a measuring device into a differential equation for the path: entropy may not move, so temperature and volume must trade against each other.', formula: 'ds = c_v\\,\\frac{dT}{T} + R\\,\\frac{dv}{v}' },
    { label: 'Set ds = 0 and separate', explanation: 'Freeze entropy and the relation splits into a pure trade between T and v. The constant R over cv converts through R = cp − cv and γ = cp/cv into γ − 1 — the exponent the whole lesson will carry on its back.', formula: '0 = c_v\\,\\frac{dT}{T} + R\\,\\frac{dv}{v} \\;\\Rightarrow\\; \\frac{dT}{T} = -(\\gamma - 1)\\,\\frac{dv}{v}' },
    { label: 'Integrate between the states', explanation: 'Integrate inlet to exit and collect the logarithms. Compression, with volume falling, drives temperature up; expansion drives it down — the sign lives inside the exponent and never needs rethinking.', formula: '\\ln\\frac{T_2}{T_1} = (\\gamma - 1)\\,\\ln\\frac{v_1}{v_2} \\;\\Rightarrow\\; T\\,v^{\\gamma-1} = \\text{const}' },
    { label: 'Trade volume for pressure', explanation: 'Push the ideal-gas law through the temperature-volume law: substituting v = RT/P converts the exponent γ − 1 into the full γ and produces the pressure-volume card every compressible-flow course opens with.', formula: 'P v = R T \\;\\Rightarrow\\; P v^{\\gamma} = \\text{const}' },
    { label: 'Divide out the working form', explanation: 'Divide the pressure card between the two states and the constants cancel, leaving temperature tied to pressure by the fraction (γ − 1)/γ. For air, γ = 1.4 and the working exponent is 0.4/1.4 = 0.2857 — the number every benchmark price below is computed with.', formula: '\\frac{T_2}{T_1} = \\left(\\frac{P_2}{P_1}\\right)^{(\\gamma-1)/\\gamma}' },
  ], result: '$T v^{\\gamma-1} = \\text{const}$, $P v^{\\gamma} = \\text{const}$ and $T_2/T_1 = (P_2/P_1)^{(\\gamma-1)/\\gamma}$ — the ideal-gas isentropic relations, earned in five lines from ds = 0' },
  { kind: 'equation', latex: '\\frac{T_2}{T_1} = \\left(\\frac{P_2}{P_1}\\right)^{(\\gamma-1)/\\gamma} \\tag{2}', note: 'the working form for air: γ = 1.4 makes the exponent 0.4/1.4 = 0.2857, and a pressure ratio of 8 multiplies the inlet temperature by 1.8114' },
  { kind: 'para', text: 'Hold the exponent up to the light before using it. For air, γ = cp/cv with cp = 1.005 and cv = 0.718 kJ/(kg·K), so γ = 1.4 and (γ−1)/γ = 0.4/1.4 = 0.2857 — and that single number converts any pressure ratio into a temperature factor: $8^{0.2857} = 1.8114$, $4^{0.2857} = 1.4860$, $10^{0.2857} = 1.9307$, $16^{0.2857} = 2.2082$. Compression multiplies the inlet temperature by the factor; expansion divides by it. Every benchmark price in this lesson is one multiplication away once the factor is on the table, and the ladder of factors gets its own figure in the final section.' },
  { kind: 'para', text: 'Two honest caveats keep the craft honest. First, the derivation froze cp and cv — accurate to a few percent for air across the temperature ranges here, and the standard convention every examination shares. Second, the relations carry no device inside them at all: they are property bookkeeping on the line s2 = s1, true of a piston cylinder, a turbine stage or an ideal nozzle alike. The device enters the story only when its efficiency is priced against what these relations promise — which is exactly what the next two sections do.' },
  { kind: 'heading', text: 'The Compressor Benchmark: Paying at η_C = 0.8' },
  { kind: 'para', text: 'A compressor is an input device: work flows in, and the second law guarantees that imperfection can only inflate the flow, never shrink it. The isentropic core — the same pressure ratio run with S_gen = 0 — therefore prices the minimum bill the machine could possibly pay. The ratio of that minimum to the actual bill is the compressor efficiency η_C = w_s/w_a, and the pinned case runs it at 0.8: the real machine pays a quarter more than the honest ideal charges.' },
  { kind: 'example', title: 'Compress air through a pressure ratio of 8 from 300 K and price the machine at η_C = 0.8', steps: [
    'Sol. Split: an adiabatic compressor taking air through ratio 8, with γ = 1.4 and cp = 1.005 kJ/(kg·K); the isentropic core first, the efficiency receipt second.',
    'Take the isentropic exit: the factor for ratio 8 is 1.8114, so T2s = 300 × 1.8114 = 543.4 K.',
    'Now, the ideal input: w_s = cp(T2s − T1) = 1.005 × (543.4 − 300) = 244.7 kJ/kg — the minimum bill for this ratio.',
    'So, the efficiency receipt: η_C = w_s/w_a = 0.8 rearranges to w_a = 244.7/0.8 = 305.8 kJ/kg — the actual machine pays 61.1 kJ/kg more than the ideal.',
    'Check the actual exit: T2a = 300 + 305.8/1.005 = 604.3 K — 60.9 K above the isentropic exit, friction writing its receipt in kelvin.',
    'Hence the benchmark prices this compressor at 244.7 kJ/kg, and the real machine pays 305.8 kJ/kg to leave the air at 604.3 K.',
  ], answer: 'w_s = 244.7 kJ/kg ideal, w_a = 305.8 kJ/kg actual at η_C = 0.8, exit T2a = 604.3 K' },
  { kind: 'figure', caption: 'F2 · The compressor benchmark bars: the isentropic core costs 244.7 kJ/kg, the actual machine 305.8 kJ/kg at η_C = 0.8', svg: therm6CFig2({ aria: 'Bar chart of compressor specific work: isentropic core 244.7 kilojoules per kilogram versus actual machine 305.8 at isentropic efficiency 0.8, with the 61.1 excess marked' }) },
  { kind: 'callout', tone: 'warn', title: 'The fraction flips with the device', text: 'The classic examination trap is the orientation. The compressor is an input device: the ideal costs LESS, so the ideal sits in the numerator and η_C = w_s/w_a = 244.7/305.8 = 0.8. Write the turbine fraction by reflex and you produce 305.8/244.7 — a number above 1, which should alone announce the error, since no passive device outperforms its ideal. Memorize the pairing as costs against yields: input devices divide ideal by actual; output devices divide actual by ideal.' },
  { kind: 'para', text: 'The receipt deserves a second read. The ideal core would have left the air at 543.4 K; the actual machine leaves it at 604.3 K, a 60.9 K rise bought with 61.1 kJ/kg of extra shaft work (figure F2). Nothing mysterious happened on the way: the extra work stirred the air as it passed through, exactly as the stirred tank of chapter 4 warmed its water, and the entropy ledger booked that stirring as generation. The exit temperature is friction writing its receipt in kelvin, and the next two sections price the same receipt on the output side of the ledger.' },
  { kind: 'heading', text: 'The Turbine Benchmark: Collecting at η_T = 0.85' },
  { kind: 'para', text: 'A turbine is an output device: work flows out, and imperfection can only shave the flow, never swell it. The isentropic core — the same expansion ratio run with S_gen = 0 — prices the maximum yield the machine could possibly collect. The ratio of the actual yield to that ceiling is the turbine efficiency η_T = w_a/w_s, and the pinned case runs it at 0.85: the real machine collects fifteen percent less than the honest ideal promises.' },
  { kind: 'example', title: 'Expand air through a pressure ratio of 8 from 1200 K and price the turbine at η_T = 0.85', steps: [
    'Sol. Split: an adiabatic turbine expanding air through ratio 8, with γ = 1.4 and cp = 1.005 kJ/(kg·K); the isentropic yield first, the efficiency receipt second.',
    'Take the isentropic exit: expansion divides, so T2s = 1200/1.8114 = 662.5 K.',
    'Now, the ideal yield: w_s = cp(T1 − T2s) = 1.005 × (1200 − 662.5) = 540.2 kJ/kg — the ceiling collection for this ratio.',
    'So, the efficiency receipt: η_T = w_a/w_s = 0.85 gives w_a = 0.85 × 540.2 = 459.2 kJ/kg — the actual machine collects 81.0 kJ/kg less than the ceiling.',
    'Check the actual exit: T2a = 1200 − 459.2/1.005 = 743.1 K — 80.6 K above the isentropic exit, the entropy receipt left in the stream.',
    'Hence the benchmark promises 540.2 kJ/kg, and the real machine delivers 459.2 kJ/kg while leaving the air at 743.1 K.',
  ], answer: 'w_s = 540.2 kJ/kg ideal, w_a = 459.2 kJ/kg actual at η_T = 0.85, exit T2a = 743.1 K' },
  { kind: 'figure', caption: 'F3 · The turbine benchmark bars: the isentropic core yields 540.2 kJ/kg, the actual machine 459.2 kJ/kg at η_T = 0.85', svg: therm6CFig3({ aria: 'Bar chart of turbine specific work: isentropic yield 540.2 kilojoules per kilogram versus actual 459.2 at isentropic efficiency 0.85, with the 81.0 shortfall marked' }) },
  { kind: 'equation', latex: '\\eta_T = \\frac{w_a}{w_s} \\tag{3}', note: 'the turbine is an output device: actual yield over ideal yield, so the fraction sits below 1 — the pinned witness reads 459.2/540.2 = 0.85' },
  { kind: 'equation', latex: '\\eta_C = \\frac{w_s}{w_a} \\tag{4}', note: 'the compressor is an input device: ideal cost over actual cost, so this fraction also sits below 1 — the pinned witness reads 244.7/305.8 = 0.8' },
  { kind: 'callout', tone: 'theorem', title: 'The benchmark bounds the work', text: 'Read equations (3) and (4) as bounds, not bookkeeping. Because S_gen can only be zero or positive, an adiabatic output device yields w_a at most w_s and an adiabatic input device costs w_a at least w_s — always, for any fluid, any scale, any maker. The two efficiencies are those inequalities wearing ratios, which is why both must sit below 1 and why neither can be negotiated past it. The pinned pair makes the bounds concrete: 459.2 kJ/kg collected against a 540.2 ceiling, 305.8 kJ/kg paid against a 244.7 floor.' },
  { kind: 'para', text: 'Set the two benchmarks side by side and the symmetry snaps into focus (figure F3). The compressor divides ideal by actual — 244.7 over 305.8 — because its ideal is a floor under the bill; the turbine divides actual by ideal — 459.2 over 540.2 — because its ideal is a ceiling over the yield. Both fractions must sit below 1, and each misses 1 by exactly the room its irreversibilities occupy. The two pinned machines — the 0.8 compressor heating its air to 604.3 K, the 0.85 turbine leaving its air at 743.1 K — are the census pair the exercises drill from every direction.' },
  { kind: 'heading', text: 'The Entropy Receipt of Inefficiency' },
  { kind: 'para', text: 'The turbine\u2019s 80.6 K exit drift is not merely heat squandered — it is entropy on the books, and the books can be audited to the last digit. The actual exit leaves at 743.1 K and at the full expansion ratio of 8, so the combined relation of 6.2 prices its entropy rise exactly. And because the machine is adiabatic, that rise is generation through and through: nothing carried it in, so everything of it was made inside.' },
  { kind: 'derivation', title: 'Auditing the actual turbine\u2019s exit entropy', statement: 'Air expands adiabatically through a pressure ratio of 8 from 1200 K with η_T = 0.85, leaving at 743.1 K. Price the entropy rise of the actual exit, read it as generation, and bill it at the 300 K ambient.', steps: [
    { label: 'Write the ideal-gas entropy rise', explanation: 'Apply the combined relation of 6.2 between inlet and actual exit: the temperature term runs from 1200 K down to 743.1 K, and the pressure term carries the full expansion ratio of 8. Both logs are honest to the actual state — no benchmark shortcuts.', formula: '\\Delta s = c_p\\,\\ln\\frac{T_{2a}}{T_1} - R\\,\\ln\\frac{P_2}{P_1}' },
    { label: 'Substitute the pinned chain', explanation: 'Insert cp = 1.005, R = 0.287 and the exit states. The temperature drop pushes entropy down; the pressure fall pushes it up; the actual exit keeps a net positive rise — the small excess that separates the real machine from the isentrope.', formula: '\\Delta s = 1.005\\,\\ln\\frac{743.1}{1200} + 0.287\\,\\ln 8 = 0.1151\\ \\text{kJ/(kg·K)}' },
    { label: 'Read it as generation', explanation: 'The turbine is adiabatic — no heat crosses the boundary, so no entropy crosses it either. The entire exit rise IS the entropy generated inside, per kilogram of air: the ledger line S_gen = s_out − s_in read directly off one state pair.', formula: 'S_{gen} = \\Delta s = 0.1151\\ \\text{kJ/(kg·K)}' },
    { label: 'Bill it at the ambient', explanation: 'Price the receipt exactly as the next lesson will price every device in the chapter: the environment converts generated entropy into a lost-work bill at ambient temperature. At T0 = 300 K the audit closes with a number worth memorizing.', formula: 'w_{lost} = T_0\\,S_{gen} = 300 \\times 0.1151 = 34.5\\ \\text{kJ/kg}' },
  ], result: '$S_{gen} = 0.1151\\ \\text{kJ/(kg·K)}$ per kilogram — billed as $34.5\\ \\text{kJ/kg}$ of lost work at the 300 K ambient, the 6.4 bridge met a lesson early' },
  { kind: 'equation', latex: 'w_{lost} = T_0\\,S_{gen} \\tag{5}', note: 'the 6.4 bridge previewed: 300 × 0.1151 = 34.5 kJ/kg bills the actual turbine\u2019s receipt at ambient temperature' },
  { kind: 'figure', caption: 'F5 · The entropy receipt read: 0.1151 kJ/(kg·K) generated in the adiabatic turbine, billed as 34.5 kJ/kg of lost work', svg: therm6CFig5({ aria: 'Two bars for the actual turbine: generated entropy 0.1151 kilojoule per kilogram kelvin and its lost-work price 34.5 kilojoules per kilogram at the 300 kelvin ambient' }) },
  { kind: 'para', text: 'Watch what the audit did (figure F5). It took the efficiency — a bare ratio, 0.85 — and converted it into an absolute entropy bill of 0.1151 kJ/(kg·K), then into a lost-work price of 34.5 kJ/kg at the 300 K ambient. That second conversion is the next lesson\u2019s whole method met a lesson early: every unit of generation is billed at ambient temperature times its size, and the environment is a patient but infallible collector. The hotter exit at 743.1 K is the receipt the surroundings will eventually collect, and no bookkeeping trick can hide it.' },
  { kind: 'callout', tone: 'insight', title: 'One relation, two ledgers', text: 'The audit converted a ratio into an absolute bill without a single new measurement: 0.85 became 0.1151 kJ/(kg·K) became 34.5 kJ/kg. The middle step is the quiet hero — for an adiabatic machine the generation equals the exit entropy rise, a property read off two states, so the whole audit is bookkeeping on state pairs. That is also why the bill is unavoidable: the exit states are what they are, and no narrative about hard working conditions can shrink the 0.1151.' },
  { kind: 'table', caption: 'The isentropic versus actual census for the two benchmark devices: η_C = 0.8 and η_T = 0.85', head: ['Device', 'Inlet T1', 'Ratio', 'Exit T2s', 'Exit T2a', 'w_s kJ/kg', 'w_a kJ/kg', 'η'], rows: [
    ['Compressor (input)', '300 K', '8', '543.4 K', '604.3 K', '244.7', '305.8', '0.80'],
    ['Turbine (output)', '1200 K', '8', '662.5 K', '743.1 K', '540.2', '459.2', '0.85'],
  ] },
  { kind: 'para', text: 'The table assembles the full census for both pinned machines — the isentropic column, the actual column, and the efficiency that couples them. Read it in one line: input devices pay more than the benchmark, output devices collect less, and the η column sits below 1 when approached from either side. The same three numbers that priced the machines — 244.7 against 305.8, 540.2 against 459.2 — now price the audit trail the figures F2 and F3 drew as bars.' },
  { kind: 'para', text: 'Two ledgers live in that table at once, and keeping them separate is the discipline. The first ledger is first-law bookkeeping: the 81.0 kJ/kg the turbine fails to deliver, the 61.1 kJ/kg the compressor fails to save. The second is the second-law bill: 0.1151 kJ/(kg·K) generated, worth 34.5 kJ/kg at ambient. They do not match, and they should not — one prices energy at the exits, the other prices lost work at the ambient — and the reconciliation is precisely the availability arithmetic the next lesson teaches properly.' },
  { kind: 'heading', text: 'Other Ratios and the Relative-Pressure Read' },
  { kind: 'para', text: 'The 0.2857 exponent is a machine for turning ratios into factors, and the ladder deserves to be climbed beyond the ratio of 8 the benchmarks used (figure F4). Ratio 4 multiplies by 1.4860, so 300 K air leaves a compressor at 445.8 K; ratio 10 multiplies by 1.9307; ratio 16 multiplies by 2.2082, landing 300 K air at 662.5 K — the same temperature the lesson turbine\u2019s isentropic exit reaches from 1200 K, a pleasing coincidence of two ladders meeting at one rung. Expansion runs the same ladder downward: divide the inlet temperature by the factor and the isentropic exit appears, which is exactly how the 662.5 K turbine exit was read from 1200 K.' },
  { kind: 'figure', caption: 'F4 · The ratio ladder at the 0.2857 exponent: pressure ratios 4, 8, 10 and 16 convert to temperature factors 1.4860 to 2.2082', svg: therm6CFig4({ aria: 'Bar ladder of temperature factors for pressure ratios 4, 8, 10 and 16 at the air exponent 0.2857: factors 1.4860, 1.8114, 1.9307 and 2.2082 with ratio 8 marked as the lesson witness' }) },
  { kind: 'para', text: 'When the air tables are priced instead of the algebra, the exponent retires and the relative pressure Pr takes over. The tables store, against every temperature, a column headed Pr, constructed so that on an isentropic stroke the pressure ratio equals the ratio of the relative pressure values: P2/P1 = Pr2/Pr1. The relative-pressure read thus replaces exponent arithmetic with table look-ups — the same craft 6.2 used to read entropy changes from the tables now serves the isentropic benchmark, and the 543.4 K witness falls out of the tables with nothing more than a multiplication.' },
  { kind: 'list', marker: 'roman', items: [
    'Enter the air table at the inlet temperature T1 and read the relative pressure Pr1 — the table\u2019s own stored function of temperature, doing the logarithm work in advance.',
    'Multiply by the pressure ratio: on the isentrope the tables promise Pr2/Pr1 = P2/P1, so the ratio hands you the exit value Pr2 with one multiplication.',
    'Re-enter the table at Pr2 and read across to the exit temperature T2s — the exponent algebra is done for you, and the 543.4 K witness appears without a calculator.',
  ] },
  { kind: 'terms', items: [
    { term: 'the ideal-gas isentropic relations', def: 'the trio earned by setting ds = 0: temperature times volume to the power γ−1 held constant, pressure times volume to the power γ held constant, and the temperature ratio equal to the pressure ratio raised to 0.2857 for air' },
    { term: 'the working exponent', def: '(γ−1)/γ = 0.4/1.4 = 0.2857 for air — the single number that converts pressure ratios into temperature factors on the isentrope, in either direction' },
    { term: 'relative pressure Pr', def: 'the air tables\u2019 column built so that P2/P1 = Pr2/Pr1 on s2 = s1: enter at T1, multiply by the ratio, re-enter at Pr2 and read T2s directly' },
    { term: 'the ratio ladder', def: '1.4860, 1.8114, 1.9307 and 2.2082 for pressure ratios 4, 8, 10 and 16 — the factor table the 0.2857 exponent generates, climber of every isentropic exit in this lesson' },
    { term: 'the entropy receipt', def: 'the 0.1151 kJ/(kg·K) the actual turbine generates per kilogram — equal to its exit entropy rise because the machine is adiabatic, and zero only on the isentrope' },
    { term: 'lost work', def: 'T0 times S_gen, the ambient\u2019s price for generated entropy — 300 × 0.1151 = 34.5 kJ/kg for the pinned turbine, the bridge the next lesson formalizes as availability arithmetic' },
    { term: 'nozzle isentropic drop', def: 'the exit speed a frictionless nozzle promises: v2 as the square root of 2 cp (T1 − T2), which for air falling from 500 K to 350 K reads 549.1 m/s' },
  ] },
  { kind: 'para', text: 'One more device borrows the benchmark before the chapter moves on. An adiabatic nozzle converts enthalpy into speed, and its isentropic version converts the whole isentropic temperature drop into kinetic energy: the exit speed v2 is the square root of 2 cp (T1 − T2). Air falling from 500 K to 350 K through an isentropic nozzle therefore leaves at the square root of 2 × 1005 × 150 — 549.1 m/s of honest promise. The actual nozzle keeps a little of the drop as heat, and its efficiency is defined as the kinetic-energy ratio of actual to isentropic exit speed squared — the same above-below logic in speed clothing, and the 6.5 exercises run the number both ways.' },
  { kind: 'callout', tone: 'exam', title: 'Where the papers land', text: 'GATE 2026 ME lists the register verbatim: thermodynamic property charts and tables, availability and irreversibility, plus the second-law line — and this lesson sits on all three at once. The favourite device question hands you an inlet temperature and a pressure ratio, asks for the isentropic exit and the actual work at a quoted η_T or η_C, then wants the entropy generated. Drill the reflexes in order: factor from the ratio at 0.2857, benchmark work from cp, flip the fraction the right way for the device, close with Δs and T0 S_gen. OUR OWN numbers on the pinned frames throughout.' },
  { kind: 'para', text: 'End where the lesson began, with the honest ideal. The isentropic benchmark is honest because the second law enforces it from both sides at once: S_gen at least zero forces every actual turbine to yield at most w_s and every actual compressor to cost at least w_s — the actual work always sits on the correct side of the benchmark, with no exceptions to memorize and no manufacturer to distrust. What remains is to price the gap itself, kilojoule by kilojoule, and that pricing is the next lesson\u2019s business. The quiz and the fifteen exercises below run every reflex the benchmarks demand, from the 445.8 K rung to the generalization at ratio 10.' },
  { kind: 'formula', name: 'Isentropic ideal-gas law (P-v form)', latex: 'P v^{\\gamma} = \\text{const}', note: 'air carries γ = 1.4; on s2 = s1 the exit temperature follows from the pressure ratio alone — no device details, no entropy bookkeeping left to do' },
  { kind: 'formula', name: 'Isentropic temperature ratio', latex: '\\frac{T_2}{T_1} = \\left(\\frac{P_2}{P_1}\\right)^{(\\gamma-1)/\\gamma}', note: 'the 0.2857 exponent for air; ratio 8 from 300 K gives the 543.4 K witness, and expansion simply divides' },
  { kind: 'formula', name: 'Turbine isentropic efficiency', latex: '\\eta_T = \\frac{w_a}{w_s}', note: 'output device: actual yield over ideal ceiling; the 0.85 witness collects 459.2 against a benchmark of 540.2 kJ/kg' },
  { kind: 'formula', name: 'Compressor isentropic efficiency', latex: '\\eta_C = \\frac{w_s}{w_a}', note: 'input device: ideal floor over actual cost; the 0.8 witness pays 305.8 against a benchmark of 244.7 kJ/kg' },
  { kind: 'quiz', title: 'The Benchmark Check', items: [
    {
      q: 'A process is called isentropic. What exactly does that require?',
      options: [
        'It must be reversible AND adiabatic together, so Δs = 0 and S_gen = 0',
        'It must be adiabatic only, with any amount of friction tolerated inside',
        'It must be reversible only, with heat leaking across the boundary at will',
        'It must keep entropy constant while S_gen accumulates a positive bill',
        'It must run at constant temperature with the entropy rising steadily',
      ],
      answer: 0,
      explain: 'The name folds two requirements into one: reversibility removes all internal generation (friction, churn, unrestrained jumps) and adiabaticity bars entropy from crossing the boundary by heat. Only the pair together forces Δs = 0 and S_gen = 0. Adiabatic alone still generates — the 604.3 K compressor exit proves it — and reversible alone still carries entropy by heat, while constant temperature is a different constraint entirely. The other four options each drop one of the two legs that make the line vertical on the T-s plane.',
    },
    {
      q: 'An input device such as a compressor prices its isentropic efficiency as which ratio?',
      options: [
        'w_a/w_s, the fraction the turbine uses',
        'w_s × w_a, a product of the two works',
        'w_a − w_s, the difference the friction pockets',
        'w_s/w_a — the ideal cost divided by the actual cost',
        'w_s + w_a, the sum of both bills',
      ],
      answer: 3,
      explain: 'Orientation is the whole trick. A compressor consumes work and its ideal is a floor under the bill, so efficiency compares the ideal cost to the actual cost: η_C = w_s/w_a, and the pinned machine reads 244.7/305.8 = 0.8. The turbine fraction w_a/w_s belongs to output devices, whose ideal is a ceiling over the yield. A product or a sum has no physical reading at all, and the bare difference of 61.1 kJ/kg is the receipt itself, not a ratio — writing any of them as an efficiency is the classic slip the warn callout in section 3 guards against.',
    },
    {
      q: 'For air with γ = 1.4, the working isentropic exponent (γ−1)/γ evaluates to which value?',
      options: [
        '0.4000, the numerator alone',
        '0.2857, the ratio 0.4/1.4',
        '0.7143, the inverse fraction 1/1.4',
        '1.4000, gamma itself in disguise',
        '0.2200, one minus the inverse fraction',
      ],
      answer: 1,
      explain: 'The exponent is built in two steps: γ − 1 = 0.4 from cp = 1.005 over cv = 0.718, then the division by γ = 1.4 gives 0.4/1.4 = 0.2857. That number converts any pressure ratio into a temperature factor — 8 raised to it gives 1.8114, 4 gives 1.4860, 10 gives 1.9307 and 16 gives 2.2082. The distractors are the raw numerator, the inverse of gamma, gamma itself and a near-miss rounding; each bends exit temperatures by tens of kelvin, which is why the drills compute the factor before any work is priced.',
    },
    {
      q: 'Air expands through a pressure ratio of 8 from 1200 K in a turbine with η_T = 0.85. The actual exit temperature T2a reads which value?',
      options: [
        '543.4 K, the compressor witness',
        '604.3 K, the actual compressor exit',
        '662.5 K, the isentropic turbine exit',
        '517.9 K, a ratio-10 isentropic exit',
        '743.1 K, the actual turbine exit',
      ],
      answer: 4,
      explain: 'The chain runs: divide 1200 by the factor 1.8114 to reach the isentropic exit 662.5 K; price the ideal yield w_s = 1.005 × (1200 − 662.5) = 540.2 kJ/kg; scale by the efficiency to w_a = 0.85 × 540.2 = 459.2 kJ/kg; then reheat the ledger, T2a = 1200 − 459.2/1.005 = 743.1 K. The isentropic exit 662.5 K is the benchmark the actual exit must sit above, the compressor numbers belong to the input-device witness, and 517.9 K is the ratio-10 rung — each distractor is a real number from this lesson wearing the wrong label.',
    },
    {
      q: 'Whose actual specific work sits ABOVE its isentropic benchmark, and why?',
      options: [
        'The turbine, because expansion always amplifies the work',
        'The turbine at η_T = 0.85, whose w_a beats w_s',
        'The compressor, because an input device pays more than the ideal costs',
        'Neither device, since actual work always equals the benchmark',
        'The nozzle, whose exit speed outruns the isentropic speed',
      ],
      answer: 2,
      explain: 'S_gen at least zero locks the sides. For an input device every defect adds cost, so the actual bill w_a sits above the ideal floor w_s — 305.8 against 244.7 for the pinned compressor, which is exactly why η_C = w_s/w_a stays below 1. The turbine sits on the other side: its actual yield is shaved below the ceiling, 459.2 against 540.2. The nozzle\u2019s actual speed is likewise below its isentropic promise, and equality belongs to the reversible case alone. Any device claiming to beat the benchmark on the yielding side is a perpetual-motion claim in disguise.',
    },
  ] },
  { kind: 'exercises', title: 'The Benchmark Workout', sets: [
    { level: 'L1', questions: [
      { q: 'State what isentropic means, and connect the definition to the generation ledger of an adiabatic device.', solution: [
        'Sol. Split: the definition has two legs, and the ledger reads them as one line.',
        'Take the legs: reversible, so no entropy is generated inside by friction, churn or unrestrained jumps; adiabatic, so no entropy crosses the boundary by heat.',
        'Now, add the ledger: for an adiabatic device S_gen = s_out − s_in, and with both legs holding, the exit carries exactly what the inlet carried.',
        'So, the consequence: Δs = 0 and S_gen = 0 at once — the isentrope is the zero-generation edge every real adiabatic device is measured from.',
        'Hence the phrase to keep: reversible and adiabatic together, the only process that walks a vertical line on the T-s plane.',
      ], answer: 'reversible and adiabatic together, giving Δs = 0 and S_gen = 0' },
      { q: 'Give γ for air and the specific heats it is built from, with the gas constant that closes the set.', solution: [
        'Sol. Split: three constants price every isentropic benchmark in this chapter.',
        'Take the specific heats: cp = 1.005 kJ/(kg·K) and cv = 0.718 kJ/(kg·K) for air over the usual range.',
        'Now, the ratio: γ = cp/cv = 1.005/0.718 = 1.4 — the heat-capacity ratio the whole lesson prices with.',
        'Check the closure: R = cp − cv = 1.005 − 0.718 = 0.287 kJ/(kg·K), the same R the entropy relations of 6.2 carried.',
        'Hence the set to memorize: 1.005, 0.718, γ = 1.4 and R = 0.287 — four numbers, one identity.',
      ], answer: 'γ = 1.4 for air, from cp = 1.005 and cv = 0.718 kJ/(kg·K), with R = 0.287 kJ/(kg·K)' },
    ] },
    { level: 'L2', questions: [
      { q: 'Derive the working isentropic exponent for air and state it to four decimals.', solution: [
        'Sol. Split: the exponent is a two-step construction from γ.',
        'Take the numerator: γ − 1 = 1.4 − 1 = 0.4, the exponent the T-v law carries.',
        'Now, divide by γ: (γ−1)/γ = 0.4/1.4 = 0.2857 to four decimals — the exponent the T-P form carries.',
        'Check the use: the exponent converts pressure ratios into temperature factors, so a ratio of 8 raised to 0.2857 gives 1.8114, the lesson factor.',
        'Hence the drill: 0.2857 for air, and every rung of the ratio ladder follows from it.',
      ], answer: '(γ−1)/γ = 0.4/1.4 = 0.2857 for air' },
      { q: 'exam-style (GATE one-liner pattern): air at 300 K is compressed isentropically through a pressure ratio of 4. Find the exit temperature.', solution: [
        'Sol. Split: an isentropic compression of air — the temperature ratio equals the pressure ratio raised to 0.2857.',
        'Take the factor: 4 raised to 0.2857 gives 1.4860, the second rung of the ratio ladder.',
        'Now, multiply: T2 = 300 × 1.4860 = 445.8 K.',
        'Check the sense: compression multiplies the inlet temperature, and 445.8 K sits above 300 K as it must.',
        'Hence the exit: 445.8 K, reached with the factor alone — no tables, no integration.',
      ], answer: 'T2 = 300 × 1.4860 = 445.8 K' },
      { q: 'Air at 300 K is compressed isentropically through a pressure ratio of 16. Find the exit temperature, and note which other lesson number it reproduces.', solution: [
        'Sol. Split: the same ladder, three rungs above the ratio-4 drill.',
        'Take the factor: 16 raised to 0.2857 gives 2.2082 — the top rung of the ladder in figure F4.',
        'Now, multiply: T2 = 300 × 2.2082 = 662.5 K.',
        'Check the coincidence: 662.5 K is also the isentropic exit the lesson turbine reaches from 1200 K through ratio 8 — two ladders meeting at one temperature.',
        'Hence the exit: 662.5 K, and the note that ratios and inlet temperatures trade places freely on the isentrope.',
      ], answer: 'T2 = 300 × 2.2082 = 662.5 K' },
    ] },
    { level: 'L3', questions: [
      { q: 'exam-style (GATE device pattern): an air compressor takes 300 K air through a pressure ratio of 8. Find the isentropic exit temperature and the isentropic specific work.', solution: [
        'Sol. Split: the benchmark first — no efficiency yet, only the ideal core.',
        'Take the factor: ratio 8 raised to 0.2857 gives 1.8114, so T2s = 300 × 1.8114 = 543.4 K.',
        'Now, the ideal work: w_s = cp(T2s − T1) = 1.005 × (543.4 − 300) = 244.7 kJ/kg.',
        'Check the units: cp in kJ/(kg·K) against kelvin gives kJ/kg directly — no conversions to trip on.',
        'Hence the benchmark: any real compressor through this ratio pays at least 244.7 kJ/kg, and the actual bill is what the efficiency will inflate.',
      ], answer: 'T2s = 543.4 K and w_s = 244.7 kJ/kg' },
      { q: 'The same compressor (ratio 8, inlet 300 K) runs at η_C = 0.8. Find the actual specific work and the actual exit temperature, with the compression ladder sketched.', figures: [
        { caption: 'S1 · The compression ladder of the 0.8 compressor: 300 K inlet, 543.4 K isentropic exit, 604.3 K actual exit', svg: therm6CSol1({ aria: 'Three node ladder for the compressor: inlet at 300 kelvin, isentropic exit at 543.4 kelvin, actual exit at 604.3 kelvin with the 60.9 kelvin drift marked' }) },
      ], solution: [
        'Sol. Split: the benchmark of 244.7 kJ/kg is already priced; the efficiency now inflates the bill, and the ladder is drawn in S1.',
        'Take the orientation: an input device divides ideal by actual, η_C = w_s/w_a = 0.8.',
        'Now, the actual bill: w_a = 244.7/0.8 = 305.8 kJ/kg — 61.1 kJ/kg above the benchmark.',
        'Check the exit: T2a = 300 + 305.8/1.005 = 604.3 K, a 60.9 K climb above the isentropic 543.4 K.',
        'So, the receipt read: the extra work stirred the air, the stirring is S_gen, and the exit temperature is its receipt in kelvin.',
        'Hence the ladder: 300 K to 543.4 K ideal, to 604.3 K actual — the vertical line and the drift beside it.',
      ], answer: 'w_a = 305.8 kJ/kg and T2a = 604.3 K at η_C = 0.8' },
      { q: 'exam-style (GATE device pattern): an air turbine expands air through a pressure ratio of 8 from 1200 K. Find the isentropic exit temperature and the isentropic specific work.', solution: [
        'Sol. Split: the output-side benchmark — expansion divides where compression multiplied.',
        'Take the factor: T2s = 1200/1.8114 = 662.5 K, the isentropic exit at ratio 8.',
        'Now, the ideal yield: w_s = cp(T1 − T2s) = 1.005 × (1200 − 662.5) = 540.2 kJ/kg.',
        'Check the sense: the yield is a ceiling — no real turbine through this ratio can collect more, whatever the brochure claims.',
        'Hence the benchmark: 662.5 K and 540.2 kJ/kg, the ceiling the next drill shaves by the efficiency.',
      ], answer: 'T2s = 662.5 K and w_s = 540.2 kJ/kg' },
    ] },
    { level: 'L4', questions: [
      { q: 'exam-style (GATE device pattern): the same turbine (ratio 8, inlet 1200 K) runs at η_T = 0.85. Find the actual specific work and the actual exit temperature, with the benchmark bars sketched.', figures: [
        { caption: 'S2 · The turbine benchmark bars at η_T = 0.85: 540.2 kJ/kg ideal against 459.2 kJ/kg actual', svg: therm6CSol2({ aria: 'Vertical bars for the turbine benchmark: isentropic yield 540.2 kilojoules per kilogram against actual 459.2 at efficiency 0.85, with the 81.0 shortfall marked' }) },
      ], solution: [
        'Sol. Split: the ceiling of 540.2 kJ/kg is priced; the efficiency now shaves the yield, and the bars are drawn in S2.',
        'Take the orientation: an output device divides actual by ideal, η_T = w_a/w_s = 0.85.',
        'Now, the actual yield: w_a = 0.85 × 540.2 = 459.2 kJ/kg — 81.0 kJ/kg below the ceiling.',
        'Check the exit: T2a = 1200 − 459.2/1.005 = 743.1 K, an 80.6 K climb above the isentropic 662.5 K.',
        'So, the receipt read: the uncollected work stayed in the stream as enthalpy, and the entropy books charged it as 0.1151 kJ/(kg·K).',
        'Hence the pair: 459.2 kJ/kg delivered, 743.1 K left behind — the turbine side of the census table.',
      ], answer: 'w_a = 459.2 kJ/kg and T2a = 743.1 K at η_T = 0.85' },
      { q: 'exam-style (audit pattern): for the actual turbine of the census (ratio 8, 1200 K in, 743.1 K out, adiabatic), find the entropy generated per kilogram and its lost-work price at a 300 K ambient.', solution: [
        'Sol. Split: the exit entropy rise of an adiabatic machine IS its generation — the audit is one relation plus one bill.',
        'Take the relation: Δs = cp ln(T2a/T1) − R ln(P2/P1), with the full ratio 8 in the pressure term.',
        'Now, substitute: Δs = 1.005 ln(743.1/1200) + 0.287 ln 8 = 0.1151 kJ/(kg·K) — net positive, as every actual exit must be.',
        'Check the reading: no heat crossed the boundary, so S_gen = Δs = 0.1151 kJ/(kg·K) exactly; only the isentrope would have read zero.',
        'So, the bill: w_lost = T0 S_gen = 300 × 0.1151 = 34.5 kJ/kg at the 300 K ambient.',
        'Hence the audit: 0.1151 kJ/(kg·K) generated and 34.5 kJ/kg billed — the 6.4 bridge met on the pinned turbine.',
      ], answer: 'S_gen = 0.1151 kJ/(kg·K), lost work = 34.5 kJ/kg at the 300 K ambient' },
      { q: 'Explain why the compressor efficiency is written η_C = w_s/w_a while the turbine is written η_T = w_a/w_s, and show both fractions sit below 1 on the pinned census.', solution: [
        'Sol. Split: the fractions differ because the two ideals sit on opposite sides of the actual work.',
        'Take the input device: the ideal is a floor under the bill, so efficiency compares the floor to the actual cost — η_C = w_s/w_a = 244.7/305.8 = 0.8, below 1 because w_a is inflated.',
        'Now, the output device: the ideal is a ceiling over the yield, so efficiency compares the actual collection to the ceiling — η_T = w_a/w_s = 459.2/540.2 = 0.85, below 1 because w_a is shaved.',
        'Check the second law: S_gen at least zero forces w_a above w_s for compressors and below w_s for turbines, so each fraction is a proper ratio of the smaller to the larger.',
        'Hence the mnemonic: costs and yields — input devices divide ideal by actual, output devices divide actual by ideal, and both live below 1.',
      ], answer: 'η_C = w_s/w_a = 244.7/305.8 = 0.8 and η_T = w_a/w_s = 459.2/540.2 = 0.85 — each ideal bounds its device from the correct side' },
    ] },
    { level: 'L5', questions: [
      { q: 'exam-style (GATE nozzle pattern): air flows isentropically through a nozzle from 500 K to 350 K. Find the exit speed.', solution: [
        'Sol. Split: an isentropic nozzle converts the whole temperature drop into kinetic energy — the steady-flow energy balance with no heat and no shaft work.',
        'Take the balance: cp T1 = cp T2 + v2 squared over 2, rearranged to v2 as the square root of 2 cp (T1 − T2).',
        'Now, substitute: v2 = the square root of 2 × 1005 × (500 − 350) = the square root of 2 × 1005 × 150.',
        'Check the arithmetic: 2 × 1005 × 150 = 301500, and its square root is 549.1 m/s — the units close since 1005 J/(kg·K) against kelvin gives m²/s².',
        'Hence the exit speed: 549.1 m/s, the isentropic promise the nozzle efficiency will discount.',
      ], answer: 'v2 = √(2 × 1005 × 150) = 549.1 m/s' },
      { q: 'Define the isentropic efficiency of an adiabatic nozzle, and say why it is a kinetic-energy ratio rather than a work ratio.', solution: [
        'Sol. Split: the nozzle has no shaft work to price, so the benchmark moves to the stream\u2019s kinetic energy.',
        'Take the definition: η_N equals v_a2 squared over v_s2 squared — the actual exit speed squared over the isentropic exit speed squared.',
        'Now, the reading: speeds squared are kinetic energies per unit mass, so the fraction compares the kinetic energy actually delivered to the isentropic promise.',
        'Check the sides: friction keeps part of the drop as heat, so the actual speed falls below the isentropic one and the fraction stays below 1 — the same above-below discipline as the compressor and turbine cases.',
        'Hence the line to write: a kinetic-energy ratio, below 1, discounting the 549.1 m/s promise to whatever the real nozzle delivers.',
      ], answer: 'η_N = v_a2²/v_s2², a kinetic-energy ratio below 1' },
    ] },
    { level: 'L6', questions: [
      { q: 'exam-style (GATE generalization pattern): an air turbine expands through a pressure ratio of 10 from 1000 K and runs at η_T = 0.8. Find T2s, w_s, w_a and T2a, with the ratio-10 ladder sketched.', figures: [
        { caption: 'S3 · The ratio-10 ladder at η_T = 0.8: 1000 K inlet, 517.9 K isentropic exit, 614.4 K actual exit', svg: therm6CSol3({ aria: 'Three node ladder for the ratio 10 turbine: inlet at 1000 kelvin, isentropic exit at 517.9 kelvin, actual exit at 614.4 kelvin with the 96.5 kelvin drift marked' }) },
      ], solution: [
        'Sol. Split: the whole benchmark chain reruns on a new ratio and a new efficiency — four numbers, one ladder, drawn in S3.',
        'Take the factor: 10 raised to 0.2857 gives 1.9307, so T2s = 1000/1.9307 = 517.9 K.',
        'Now, the ideal yield: w_s = 1.005 × (1000 − 517.9) = 1.005 × 482.1 = 484.5 kJ/kg.',
        'So, the actual yield: w_a = 0.8 × 484.5 = 387.6 kJ/kg — 96.9 kJ/kg below the ceiling.',
        'Check the exit: T2a = 1000 − 387.6/1.005 = 614.4 K, a 96.5 K climb above the isentropic exit.',
        'Hence the generalized census: T2s = 517.9 K, w_s = 484.5 kJ/kg, w_a = 387.6 kJ/kg, T2a = 614.4 K — every reflex of the lesson in one run.',
      ], answer: 'T2s = 517.9 K, w_s = 484.5 kJ/kg, w_a = 387.6 kJ/kg, T2a = 614.4 K' },
      { q: 'Argue from S_gen at least zero that the isentropic benchmark is the honest ideal: the actual work of any adiabatic device must sit on the correct side of w_s, always.', solution: [
        'Sol. Split: the argument is two inequalities, both born in the same ledger line S_gen = s_out − s_in at least zero.',
        'Take the turbine: imperfection leaves the exit hotter at the same pressure, so s2a exceeds s2s, and the first law converts that hotter exit into less collected work — w_a at most w_s, with equality only when S_gen = 0.',
        'Now, the compressor: imperfection forces the exit hotter still at the same pressure, so the first law demands more input work to reach the ratio — w_a at least w_s, again with equality only on the isentrope.',
        'Check the universality: no fluid, size or manufacturer appears in either inequality — the second law alone sets the sides, which is why no device can be built on the wrong side of its benchmark.',
        'Hence the honest ideal: the isentropic work is simultaneously the ceiling every output device strains toward and the floor every input device pays above, and any claim past it is a second-law violation in disguise.',
      ], answer: 'S_gen at least zero forces w_a at most w_s for turbines and w_a at least w_s for compressors — the actual work always sits on the correct side' },
    ] },
  ] },
]

export const lessonTherm6C: Lesson = {
  id: 'therm-isentropic-processes-efficiency',
  number: '6.3',
  title: 'Isentropic Processes and Efficiency',
  concepts: [
    'isentropic',
    'the ideal-gas isentropic relations',
    'isentropic efficiency',
    'turbine benchmark',
    'compressor benchmark',
    'the relative-pressure read',
    'the honest ideal',
  ],
  objectives: [
    'define isentropic as reversible + adiabatic and connect it to S_gen = 0',
    'derive and apply the ideal-gas isentropic relations with γ = 1.4',
    'price a turbine against its isentropic benchmark (η_T = 0.85 case)',
    'price a compressor against its benchmark (η_C = 0.8 case)',
    'read the relative-pressure ratio craft',
    'explain why the isentropic benchmark is the honest ideal and how it bounds actual work',
  ],
  prerequisites: ['therm-tds-relations', 'therm-carnot-ceiling'],
  sources: ['thermo-ch06-ground'],
  blocks: therm6CBlocks,
}
// SEAT D — RUN 50 — TASK 4-D — thermodynamics 6.4 'Entropy Generation Priced'
// STAGE 1 in progress: contract + warm palette + SVG helpers landed first.
// Figure builders F1..F5 and sections 1-3 of the content plan are appended in
// staged saves below. Stages 4-6 (device census, ranking, quiz, exercises,
// formulas, engine) ride the orchestrator resume call.


const therm6DBlocks: Lesson['blocks'] = []

export const lessonTherm6D: Lesson = {
  id: 'therm-entropy-generation-priced',
  number: '6.4',
  title: 'Entropy Generation Priced',
  concepts: [
    'the entropy balance',
    'entropy generation',
    'the universe ledger',
    'lost work',
    'the T0 S_gen pricing',
    'irreversibility census',
    'the throttle ledger',
  ],
  objectives: [
    'write the closed-system entropy balance with transfer and generation',
    'run reservoir-ledger arithmetic on real devices',
    'price lost work as T0·S_gen',
    'compare a reversible engine against its irreversible twin at the same QH',
    'read the throttle and finite-ΔT-transfer ledgers',
    'rank the classic irreversibilities by their generated entropy',
  ],
  prerequisites: ['therm-entropy-earned-from-inequality', 'therm-steady-flow-device-census'],
  sources: ['thermo-ch06-ground'],
  blocks: therm6DBlocks,
}

// ── warm palette: exactly the 13 census hexes plus paper ──
const c6D = {
  green: '#16a34a',
  deep: '#166534',
  lime: '#65a30d',
  teal: '#0d9488',
  tealDeep: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  cream: '#fef3c7',
  peach: '#ffedd5',
  gold: '#fcd34d',
  mint: '#5eead4',
  white: '#ffffff',
  paper: '#fffdf5',
}

const therm6DTxt = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const therm6DWht = '#ffffff'
const therm6DLine = '#d97706'
const therm6DArrow = '#dc2626'

// ── SVG helpers (all seat-6D prefixed) ──
const therm6DRect = (x: number, y: number, w: number, h: number, fill: string, rx = 8): string => {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${therm6DLine}" stroke-width="1.4"/>`
}

function therm6DT(x: number, y: number, s: string, size: number, fill: string, extra = ''): string {
  return `<text x="${x}" y="${y}" font-family="${therm6DTxt}" font-size="${size}" fill="${fill}" paint-order="stroke" stroke-width="3" stroke="${therm6DWht}" ${extra}>${s}</text>`
}

// white in-bar label on a solid fill: no halo, per the halo law
function therm6DTW(x: number, y: number, s: string, size: number, extra = ''): string {
  return `<text x="${x}" y="${y}" font-family="${therm6DTxt}" font-size="${size}" fill="${therm6DWht}" ${extra}>${s}</text>`
}

const therm6DBadge = (x: number, y: number, w: number, h: number, fill: string, label: string, txtColor = '#ffffff'): string => {
  const midX = x + w / 2
  const midY = y + h / 2 + 4
  const box = therm6DRect(x, y, w, h, fill, 6)
  if (txtColor === therm6DWht) return box + therm6DTW(midX, midY, label, 13, 'text-anchor="middle"')
  return box + therm6DT(midX, midY, label, 13, txtColor, 'text-anchor="middle"')
}

const therm6DSvg = (w: number, h: number, body: string, aria: string): string => {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}"><rect x="0" y="0" width="${w}" height="${h}" fill="${c6D.paper}"/>${body}</svg>`
}

function therm6DDefs(id: string, color: string): string {
  return `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${color}"/></marker></defs>`
}

function therm6DArrowLine(x1: number, y1: number, x2: number, y2: number, color: string, markerId: string, sw = 2.5): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${sw}" marker-end="url(#${markerId})"/>`
}

// ── F1: the entropy balance box (+in − out +gen, Q_k/T_k arrows, S_gen meter) ──
function therm6DFig1(): string {
  const body =
    therm6DDefs('m6D1a', c6D.green) +
    therm6DDefs('m6D1b', c6D.orange) +
    therm6DT(380, 30, 'The entropy balance of a closed system', 16, c6D.deep, 'text-anchor="middle" font-weight="bold"') +
    therm6DRect(280, 110, 200, 140, c6D.cream) +
    therm6DT(380, 158, 'closed system', 14, c6D.deep, 'text-anchor="middle" font-weight="bold"') +
    therm6DT(380, 186, 'ΔS = in − out + gen', 13, c6D.tealDeep, 'text-anchor="middle"') +
    therm6DT(380, 214, 'mass fixed, no leaks', 11, c6D.tealDeep, 'text-anchor="middle"') +
    therm6DArrowLine(90, 180, 276, 180, c6D.green, 'm6D1a') +
    therm6DT(180, 158, '+ Q_k in at T_k', 12, c6D.green, 'text-anchor="middle" font-weight="bold"') +
    therm6DT(180, 204, 'heat carries entropy in', 11, c6D.deep, 'text-anchor="middle"') +
    therm6DArrowLine(484, 180, 668, 180, c6D.orange, 'm6D1b') +
    therm6DT(578, 158, '− Q_k out at T_k', 12, c6D.orange, 'text-anchor="middle" font-weight="bold"') +
    therm6DT(578, 204, 'heat carries entropy out', 11, c6D.deep, 'text-anchor="middle"') +
    therm6DRect(60, 290, 400, 58, c6D.white, 8) +
    therm6DT(260, 314, 'the register:  ΔS = Σ (Q_k / T_k) + S_gen', 13, c6D.deep, 'text-anchor="middle" font-weight="bold"') +
    therm6DT(260, 336, 'every closed system must close this book', 11, c6D.tealDeep, 'text-anchor="middle"') +
    therm6DRect(500, 290, 220, 58, c6D.white, 8) +
    therm6DT(610, 312, 'S_gen meter', 12, c6D.tealDeep, 'text-anchor="middle" font-weight="bold"') +
    `<rect x="518" y="322" width="184" height="10" rx="5" fill="${c6D.cream}" stroke="${c6D.amber}" stroke-width="1.2"/>` +
    `<rect x="518" y="322" width="46" height="10" rx="5" fill="${c6D.green}"/>` +
    `<line x1="564" y1="318" x2="564" y2="336" stroke="${c6D.red}" stroke-width="2"/>` +
    therm6DT(518, 348, '0', 11, c6D.deep) +
    therm6DT(702, 348, '+', 11, c6D.deep, 'text-anchor="end"')
  return therm6DSvg(760, 360, body, 'Entropy balance box of a closed system with heat transfer arrows booked as Q over T and an S_gen meter pinned at zero for reversible operation')
}

// ── F2: twin-engine universe ledgers (reversible 0 vs real +0.3 kJ/K) ──
function therm6DFig2(): string {
  const barScale = 100
  const body =
    therm6DT(380, 28, 'Universe ledgers: the reversible twin vs the real engine', 16, c6D.deep, 'text-anchor="middle" font-weight="bold"') +
    therm6DRect(40, 56, 330, 250, c6D.white) +
    therm6DBadge(58, 72, 294, 28, c6D.green, 'reversible twin: W = 450 kJ') +
    therm6DT(70, 128, 'hot 600 K', 12, c6D.deep, 'font-weight="bold"') +
    `<rect x="168" y="114" width="150" height="16" rx="4" fill="${c6D.amber}"/>` +
    therm6DTW(243, 126, '−1.5', 12, 'text-anchor="middle"') +
    therm6DT(70, 166, 'cold 300 K', 12, c6D.deep, 'font-weight="bold"') +
    `<rect x="168" y="152" width="150" height="16" rx="4" fill="${c6D.green}"/>` +
    therm6DTW(243, 164, '+1.5', 12, 'text-anchor="middle"') +
    therm6DBadge(58, 196, 294, 30, c6D.teal, 'universe ledger: 0 (reversible)') +
    therm6DT(205, 252, 'the two heat books cancel pairwise', 11, c6D.tealDeep, 'text-anchor="middle"') +
    therm6DT(205, 274, 'nothing is generated anywhere', 11, c6D.tealDeep, 'text-anchor="middle"') +
    therm6DRect(390, 56, 330, 250, c6D.white) +
    therm6DBadge(408, 72, 294, 28, c6D.orange, 'real engine: W = 360 kJ') +
    therm6DT(420, 128, 'hot 600 K', 12, c6D.deep, 'font-weight="bold"') +
    `<rect x="518" y="114" width="150" height="16" rx="4" fill="${c6D.amber}"/>` +
    therm6DTW(593, 126, '−1.5', 12, 'text-anchor="middle"') +
    therm6DT(420, 166, 'cold 300 K', 12, c6D.deep, 'font-weight="bold"') +
    `<rect x="518" y="152" width="180" height="16" rx="4" fill="${c6D.green}"/>` +
    therm6DTW(608, 164, '+1.8', 12, 'text-anchor="middle"') +
    therm6DBadge(408, 196, 294, 30, c6D.red, 'universe ledger: +0.3 kJ/K') +
    therm6DT(555, 252, 'the cold book grew: 540 kJ rejected', 11, c6D.deep, 'text-anchor="middle"') +
    therm6DT(555, 274, 'the +0.3 kJ/K is S_gen', 11, c6D.red, 'text-anchor="middle" font-weight="bold"') +
    therm6DT(205, 296, `bar scale: ${barScale} px per kJ/K`, 11, c6D.tealDeep, 'text-anchor="middle"') +
    therm6DT(380, 336, 'same register, same QH: 900 kJ at 600 K — only the engine differs', 12, c6D.deep, 'text-anchor="middle"')
  return therm6DSvg(760, 360, body, 'Twin universe ledgers: the reversible engine closes at zero while the real engine leaves a plus 0.3 kJ per kelvin generation entry')
}

// ── F3: the W_lost ladder 90 / 300 / 800 at T_0 = 300 K ──
function therm6DFig3(): string {
  const body =
    therm6DDefs('m6D3a', c6D.red) +
    therm6DT(380, 28, 'The lost work ladder, priced at T_0 = 300 K', 16, c6D.deep, 'text-anchor="middle" font-weight="bold"') +
    therm6DRect(80, 240, 190, 70, c6D.green) +
    therm6DTW(175, 266, 'real engine', 13, 'text-anchor="middle" font-weight="bold"') +
    therm6DTW(175, 286, 'S_gen = 0.3 kJ/K', 12, 'text-anchor="middle"') +
    therm6DTW(175, 304, 'W_lost = 90 kJ', 12, 'text-anchor="middle"') +
    therm6DRect(300, 170, 190, 140, c6D.amber) +
    therm6DTW(395, 196, '600 → 400 K transfer', 13, 'text-anchor="middle" font-weight="bold"') +
    therm6DTW(395, 216, 'S_gen = 1.0 kJ/K', 12, 'text-anchor="middle"') +
    therm6DTW(395, 234, 'W_lost = 300 kJ', 12, 'text-anchor="middle"') +
    therm6DTW(395, 252, '1200 kJ dumped', 11, 'text-anchor="middle"') +
    therm6DRect(520, 100, 190, 210, c6D.orange) +
    therm6DTW(615, 126, '500 → 300 K dump', 13, 'text-anchor="middle" font-weight="bold"') +
    therm6DTW(615, 146, 'S_gen = 2.6667 J/K', 12, 'text-anchor="middle"') +
    therm6DTW(615, 164, 'W_lost = 800 J', 12, 'text-anchor="middle"') +
    therm6DTW(615, 182, '2000 J dumped', 11, 'text-anchor="middle"') +
    therm6DArrowLine(80, 330, 710, 330, c6D.red, 'm6D3a', 2) +
    therm6DT(395, 322, 'more entropy generated, higher T_0 price', 12, c6D.deep, 'text-anchor="middle"')
  return therm6DSvg(760, 360, body, 'Lost work ladder with three ascending steps: the real engine at 90 kilojoules, the 600 to 400 kelvin transfer at 300 kilojoules, and the 500 to 300 kelvin dump at 800 joules')
}

// ── F4: the throttle ledger 500 → 100 kPa, 0.4619 kJ/(kg·K), no work arrow ──
function therm6DFig4(): string {
  const body =
    therm6DDefs('m6D4a', c6D.green) +
    therm6DDefs('m6D4b', c6D.orange) +
    therm6DT(380, 28, 'The adiabatic throttle ledger: 500 → 100 kPa', 16, c6D.deep, 'text-anchor="middle" font-weight="bold"') +
    therm6DRect(120, 120, 420, 70, c6D.cream, 4) +
    `<path d="M320 120 L354 155 L320 190 Z" fill="${c6D.orange}" stroke="${c6D.amber}" stroke-width="1.2"/>` +
    `<path d="M388 120 L354 155 L388 190 Z" fill="${c6D.orange}" stroke="${c6D.amber}" stroke-width="1.2"/>` +
    therm6DT(354, 212, 'throttle valve', 12, c6D.deep, 'text-anchor="middle"') +
    therm6DArrowLine(56, 155, 116, 155, c6D.green, 'm6D4a') +
    therm6DT(86, 108, 'air in, 500 kPa', 12, c6D.green, 'text-anchor="middle" font-weight="bold"') +
    therm6DArrowLine(544, 155, 700, 155, c6D.orange, 'm6D4b') +
    therm6DT(622, 108, 'air out, 100 kPa', 12, c6D.orange, 'text-anchor="middle" font-weight="bold"') +
    therm6DBadge(140, 246, 180, 32, c6D.teal, 'Q = 0 (adiabatic)') +
    therm6DBadge(340, 246, 200, 32, c6D.red, 'W = 0 (no shaft work)') +
    therm6DRect(200, 292, 320, 36, c6D.peach) +
    therm6DT(360, 315, 'S_gen = 0.4619 kJ/(kg·K)', 14, c6D.deep, 'text-anchor="middle" font-weight="bold"') +
    therm6DT(380, 352, 'the pressure potential is destroyed with no work taken out', 12, c6D.tealDeep, 'text-anchor="middle"')
  return therm6DSvg(760, 360, body, 'Adiabatic throttle ledger for air expanding from 500 to 100 kilopascal: zero heat, zero work, and a generated entropy of 0.4619 kilojoule per kilogram kelvin')
}

// ── F5: the irreversibility census chips (the seven classic entries) ──
function therm6DChip(x: number, y: number, fill: string, name: string, note: string): string {
  return (
    therm6DRect(x, y, 330, 52, fill, 10) +
    therm6DTW(x + 16, y + 21, name, 13, 'font-weight="bold"') +
    therm6DTW(x + 16, y + 40, note, 11)
  )
}

function therm6DFig5(): string {
  const body =
    therm6DT(380, 28, 'The classic irreversibility census', 16, c6D.deep, 'text-anchor="middle" font-weight="bold"') +
    therm6DChip(56, 56, c6D.amber, 'heat transfer through a finite difference', 'the 600 to 400 K ledger books it fastest') +
    therm6DChip(396, 56, c6D.teal, 'unrestrained expansion', 'gas floods a vacuum for free') +
    therm6DChip(56, 122, c6D.green, 'mixing of unlike substances', 'gases that will not unmix on their own') +
    therm6DChip(396, 122, c6D.orange, 'friction', 'rubbing quietly turns work into heat') +
    therm6DChip(56, 188, c6D.red, 'electric resistance', 'Joule heating in every wire and coil') +
    therm6DChip(396, 188, c6D.deep, 'inelastic deformation', 'a bend that never springs back') +
    therm6DChip(215, 254, c6D.lime, 'chemical reactions', 'combustion and corrosion march forward')
  return therm6DSvg(760, 340, body, 'Census of the seven classic irreversibilities: finite difference heat transfer, unrestrained expansion, mixing, friction, electric resistance, inelastic deformation and chemical reactions')
}

// ── SECTION 1: The balance the second law writes ──
therm6DBlocks.push(
  { kind: 'heading', text: 'The balance the second law writes' },
  { kind: 'para', text: 'An energy balance never dies: every joule that leaves one register lands in another, and the books always close to zero. Entropy keeps a stranger set of books, because entropy can be generated inside the system and is never carried by work. The second law is the audit rule for that generated line, and F1 sketches the box: heat traffic crosses the boundary at the boundary temperature $T_k$, while a generation meter runs underneath the whole account.' },
  { kind: 'para', text: 'The traffic law is narrow. For a closed system, entropy crosses the boundary only with heat; work, however hard it pushes, carries no entropy at all. Mass flow would carry its own entropy, but our box here holds a fixed inventory, so the only imports and exports on the entropy ledger are the $Q_k / T_k$ entries — heat measured at the temperature of the exact patch of boundary it crosses.' },
  { kind: 'para', text: 'Why book each heat line at its own temperature? Because the same joule is worth different entropy depending on where it crosses. A thousand kilojoules delivered at 600 K books only 1.6667 kJ/K of traffic, while the same thousand delivered at 300 K books 3.3333 kJ/K — twice the ledger damage for the same energy. The boundary temperature is the exchange rate between heat and entropy, and every reservoir in this chapter is a body so large that its temperature never moves while it trades. That is why reservoir bookkeeping is pure arithmetic, and why the register in F1 draws one arrow per boundary patch, each carrying its own $T_k$.' },
  { kind: 'figure', caption: 'The entropy balance box of F1: heat traffic booked at T_k and the S_gen meter resting at zero', svg: therm6DFig1() },
  { kind: 'callout', tone: 'definition', title: 'The closed-system entropy balance', text: 'Book the entropy change of any closed system as transfers plus generation: $S_2 - S_1 = \\sum \\frac{Q_k}{T_k} + S_{gen}$ with $S_{gen} \\ge 0$. Each $Q_k$ is measured at the boundary temperature $T_k$ where it crosses, and the generation line $S_{gen}$ collects every internal irreversibility into one nonnegative entry.' },
  { kind: 'para', text: 'The register rewards a calm reading of its units. Every entry carries kelvin in the denominator: energy divided by temperature, and the whole account is read in kilojoules per kelvin. Entropy is extensive, so the ledger scales with the size of the system — a two-kilogram book is twice a one-kilogram book — and flow devices later shrink the same register to a per-kilogram basis without changing a single rule. What never scales away is the last line: generation is booked in the same units as the traffic, it is produced strictly inside the boundary, and no accounting trick can move it across the wall. F1 pins that line under the box where it belongs.' },
  { kind: 'para', text: 'Read the register from left to right. The change $S_2 - S_1$ is a property gap fixed by the two end states alone. The first right-hand term is boundary traffic, summed over every heat interaction with its own reservoir. The last term, $S_{gen}$, books what happened inside: friction, mixing, dumping heat across a finite temperature gap — everything the path did to degrade work potential.' },
  { kind: 'para', text: 'The inequality is the whole second law in one symbol. Set $S_{gen} = 0$ and the process sits on the reversible edge, the performance ceiling no real device can beat. Any actual device pushes the line above zero, and the further it climbs, the more work potential was destroyed along the way. That single generated line will price every device in this lesson.' },
  { kind: 'para', text: 'Work deserves one more line of respect here. A work interaction is energy crossing without any accompanying entropy, which is why an adiabatic turbine can leave the traffic columns empty and still book a large generation line, and why an adiabatic compressor at the reversible edge books nothing at all. For every purely work-driven device the traffic story is blank and the whole drama moves to the generation line. That asymmetry is the deep reason entropy generation is such a sharp diagnostic: any device that trades only in work and still grows the ledger is confessing to irreversibility somewhere inside, no matter how clean its energy balance looks.' },
  { kind: 'callout', tone: 'insight', title: 'S_gen is not a property', text: 'Entropy generation books the process, not the state. Two paths between identical end states can carry wildly different $S_{gen}$; only the reversible path books zero. That path dependence is exactly why $S_{gen}$ is the honest witness of irreversibility — the end states alone can never reveal it.' },
  { kind: 'callout', tone: 'historical', title: 'Clausius names the bookkeeper', text: 'Rudolf Clausius coined entropy in 1865, building the word deliberately from energy and trope, the Greek root for change. His two summarizing sentences — the energy of the universe is constant, the entropy of the universe tends to a maximum — are precisely the two ledgers of this lesson: one conserved book that always balances, and one generated book that only grows. Every register written since, including the balance sketched in F1, is a working form of that nineteenth-century sentence.' },
  { kind: 'equation', latex: 'S_2 - S_1 = \\sum \\frac{Q_k}{T_k} + S_{gen} \\qquad (S_{gen} \\ge 0) \\tag{1}', note: 'the closed-system entropy balance: change equals heat traffic plus internal generation, and the generated line can never go below zero.' },
  { kind: 'terms', items: [
    { term: 'entropy balance', def: 'The closed-system register $S_2 - S_1 = \\sum Q_k/T_k + S_{gen}$: the change equals heat traffic in and out plus internal generation.' },
    { term: 'entropy generation', def: 'Entropy created inside a system by irreversibilities; $S_{gen} \\ge 0$, zero only on the reversible edge, and not a property of the state.' },
    { term: 'boundary temperature', def: 'The temperature $T_k$ of the exact boundary patch where a heat transfer $Q_k$ crosses; the traffic entry is booked as $Q_k/T_k$.' },
    { term: 'reversible process', def: 'An idealized path run through a continuum of equilibrium states, generating no entropy; it is the ceiling every real device approaches but never reaches.' },
    { term: 'isolated system', def: 'A composite that exchanges neither energy nor entropy with anything outside; its entropy can only grow, which is the universe ledger view.' },
    { term: 'heat reservoir', def: 'A body so large that its temperature stays fixed while it trades heat; its ledger is pure traffic booked at that one temperature.' },
  ] },
)

// ── SECTION 2: The universe ledger ──
therm6DBlocks.push(
  { kind: 'heading', text: 'The universe ledger' },
  { kind: 'para', text: 'Now wrap the machine and both reservoirs in one giant boundary and treat the composite as isolated: no heat, no work, no mass crosses it. The reservoir books and the system books then add, and every pairwise heat transfer cancels — what one side exports at $T_k$, the other side imports at the same $T_k$. Everything that survives the cancellation is generation, and that survival is the whole point of the composite view.' },
  { kind: 'para', text: 'The composite trick deserves a second look, because it does real work in the argument. A reservoir is modeled as a body so large that any finite exchange leaves its temperature unmoved, and a body at fixed temperature trading heat reversibly books pure traffic: nothing stirs inside it, no finite gap drives gradients through it. That is why the surroundings book below is written as traffic alone, while the system book keeps its own generation line. When the two books are added, everything spoken twice cancels, and the composite can say only one thing: either nothing was generated, or the account grew by exactly the amount generated.' },
  { kind: 'derivation', title: 'From two books to one universe ledger', statement: 'Add the entropy books of the system and of the surroundings, treated together as one isolated composite.', steps: [
    { label: 'the system book', formula: '\\Delta S_{sys} = \\sum \\frac{Q_k}{T_k} + S_{gen,sys}', explanation: 'The closed-system balance of the device itself, with traffic booked at each boundary temperature $T_k$.' },
    { label: 'the surroundings book', formula: '\\Delta S_{sur} = -\\sum \\frac{Q_k}{T_k}', explanation: 'Each reservoir is a reversible giant, so its book is pure traffic: every $Q_k$ the system takes, the surroundings give, at the same $T_k$.' },
    { label: 'add the books', formula: '\\Delta S_{univ} = \\Delta S_{sys} + \\Delta S_{sur} = S_{gen,sys}', explanation: 'The transfer terms cancel pairwise, and nothing else can cross the composite boundary of the isolated universe.' },
  ], result: '$\\Delta S_{univ} = S_{gen} \\ge 0$ — the universe ledger and the entropy generation book are the same book.' },
  { kind: 'para', text: 'This derivation is why the second law is quoted as “the entropy of the universe always increases”. The universe is the ultimate isolated system, so its only allowed bookkeeping entry is a nonnegative generation line. Reversible operations leave the universe ledger untouched; every irreversibility anywhere writes a positive line into it, and nothing can ever erase one.' },
  { kind: 'para', text: 'Note carefully where the 0.3 kJ/K is born. The reservoirs are innocent: the hot book and the cold book are pure traffic at fixed temperatures, honest to the joule. The generation lives inside the engine — friction in the bearings, finite pressure differences in the working fluid, internal heat exchanges that were never quite reversible — and the universe ledger merely reveals it, because the reservoirs must reject more in order to absorb what the engine wastes. The engine is the only possible author of the positive line, and the 540 kJ cold-side receipt is how the authorship is traced.' },
  { kind: 'figure', caption: 'The twin universe ledgers of F2: the reversible twin closes at 0, the real engine books +0.3 kJ/K', svg: therm6DFig2() },
  { kind: 'example', title: 'Illustration: the 6.1 reversible engine, re-booked as a universe ledger', steps: [
    'First book the hot reservoir: it gives up 900 kJ at 600 K, so its line reads $-\\frac{900}{600} = -1.5$ kJ/K.',
    'Then book the cold reservoir: the reversible engine rejects 450 kJ at 300 K, so its line reads $+\\frac{450}{300} = +1.5$ kJ/K.',
    'Next close the books: $-1.5 + 1.5 = 0$, and the reversible engine adds no third line — the universe ledger closes at exactly 0.',
    'Now rerun the engine as a real machine with efficiency 0.4: it still takes 900 kJ but delivers only $W = 360$ kJ, so it must reject $Q_L = 540$ kJ at 300 K.',
    'Finally close the real books: $-1.5 + \\frac{540}{300} = -1.5 + 1.8 = +0.3$ kJ/K, and that $+0.3$ kJ/K is precisely the entropy generated inside the real engine.',
  ], answer: 'Reversible ledger 0 kJ/K; real engine ledger $+0.3$ kJ/K, which is $S_{gen}$ itself.' },
  { kind: 'para', text: 'F2 puts the two ledgers side by side: same register, same 900 kJ drawn from the 600 K reservoir, only the engine different. The cold book is the tell — the reversible twin rejects 450 kJ, the real machine rejects 540 kJ, and those extra 90 kJ of rejection are the universe pricing the gap between ideal and actual.' },
)

// ── SECTION 3: Lost work priced ──
therm6DBlocks.push(
  { kind: 'heading', text: 'Lost work priced' },
  { kind: 'para', text: 'A generation line is not just an accounting curiosity; it carries a price tag. Sit the whole scene in an environment at $T_0$ and the destroyed work potential is exactly the generated entropy times that ambient rate. This is the identity that converts bookkeeping into money: $W_{lost} = T_0 S_{gen}$, the one line every exam in this chapter loves to set.' },
  { kind: 'para', text: 'The ambient temperature earns its role honestly. An environment at $T_0$ is the ultimate sink: everything not captured as work eventually degrades to heat delivered at the ambient, so a kelvin of generated entropy is convertible, at the margin, into $T_0$ kelvin-dollars of work the world will never see. Colder climates price destruction cheaper and warmer ones price it dearer, but no price is ever zero, because the identity holds wherever the ambient sits. When an exam fixes $T_0$ at 300 K, it simply chooses one exchange rate for the whole problem, and every ledger in the register is then struck at that single rate.' },
  { kind: 'equation', latex: 'W_{lost} = T_0 S_{gen} \\tag{2}', note: 'multiply the generated entropy by the ambient temperature $T_0$ to obtain the work potential destroyed by the irreversibilities.' },
  { kind: 'example', title: 'Lost work of the real engine at an ambient T_0 = 300 K', steps: [
    'First take the generation book from the twin-engine ledger: the real engine generated $S_{gen} = 0.3$ kJ/K.',
    'Then price it at the ambient rate: $W_{lost} = T_0 S_{gen} = 300 \\times 0.3 = 90$ kJ.',
    'Next cross-check against the engines themselves: the reversible twin delivered 450 kJ, the real engine delivered 360 kJ, and $450 - 360 = 90$ kJ — the identity closes to the kilojoule.',
    'So the 90 kJ gap is not slack in the accounts; it is work potential the two reservoirs can never give back while they sit at 600 K and 300 K.',
  ], answer: '$W_{lost} = 90$ kJ, exactly the $450 - 360$ kJ gap between the twin engines.' },
  { kind: 'para', text: 'The units close the argument all by themselves. Generated entropy is measured in kilojoules per kelvin; the ambient price is a temperature in kelvin; multiply them and the kelvins cancel, leaving kilojoules of work. That cancellation is the identity in miniature, and it guards against the classic slips: pricing a per-kilogram ledger as if it were a total, or mixing a J/K book with a kJ book. The 800 J witness in F3 was booked in joules precisely because its ledger was written in joules per kelvin. Convert first, multiply second, and the units certify the result.' },
  { kind: 'callout', tone: 'warn', title: 'Lost work is a bookkeeping identity, not a metaphor', text: 'The 90 kJ is genuinely gone: no clever cycle, better wheel, or hotter working fluid can recover it while the two reservoirs sit where they sit. The only lever is shrinking $S_{gen}$ itself — smaller temperature gaps, less friction, gentler mixing. That is why lost work is priced, not mourned.' },
  { kind: 'para', text: 'F3 stacks our registers on one ladder. The real engine, with its modest 0.3 kJ/K book, costs 90 kJ. The direct 600 to 400 K transfer of 1200 kJ books a full 1.0 kJ/K and prices at 300 kJ. The small classroom dump of 2000 J from 500 K to 300 K generates 2.6667 J/K and prices at 800 J — tiny numbers, same identity, same ambient rate.' },
  { kind: 'para', text: 'Notice what the ladder does and does not compare: it prices destruction, it does not rank efficiency. The throttle register coming next books 0.4619 kJ/(kg·K) for every kilogram of air dropped from 500 to 100 kPa, and the reversible compressor alternative will ask 138.6 kJ/kg to preserve that same potential — the census is building toward exactly that trade.' },
  { kind: 'para', text: 'One habit closes the pricing section: state the basis beside every number. The engine prices 90 kJ per event, the direct transfer 300 kJ per event, the classroom dump 800 J per event, and the throttle 138.6 kJ per kilogram of flow — four honest figures, each stamped with its basis, and every one of them produced by the same two-line ritual: book the ledger first, strike the price second. Carried into an exam, that ritual turns a five-mark problem into two clean marks of bookkeeping plus one line of multiplication.' },
)

// ── SECTION 4: The device census ──
therm6DBlocks.push(
  { kind: 'heading', text: 'The device census' },
  { kind: 'para', text: 'The balance and the pricing identity are ready; now put them on the classic benches. A census needs specimens, and thermodynamics supplies three that every exam reuses: heat falling through a finite temperature difference, an adiabatic throttle, and a small demonstration dump. Each specimen gets the same two-line treatment — book the universe ledger, then multiply by $T_0$ — and the S_gen meter of F1 ticks forward on every one of them.' },
  { kind: 'example', title: 'Direct contact: 1200 kJ falls from 600 K to 400 K', steps: [
    'First book the hot body: it loses 1200 kJ at 600 K, so its line reads $-\\frac{1200}{600} = -2$ kJ/K.',
    'Then book the cold body: it gains the same 1200 kJ at 400 K, so its line reads $+\\frac{1200}{400} = +3$ kJ/K.',
    'Next add the books: $-2 + 3 = +1.0$ kJ/K, and with no work and no other traffic, that sum is $S_{gen}$ for the contact alone.',
    'Finally price it at the ambient rate: $W_{lost} = 300 \\times 1.0 = 300$ kJ — a full third of the transferred heat arrives as destroyed work potential.',
  ], answer: '$\\Delta S_{univ} = +1.0$ kJ/K and $W_{lost} = 300$ kJ at $T_0 = 300$ K.' },
  { kind: 'example', title: 'Adiabatic throttle: air drops from 500 kPa to 100 kPa', steps: [
    'First note the traffic: a throttle is adiabatic and takes no shaft work, so both the heat line and the work line of the ledger sit at zero.',
    'Then book the generation directly: for an ideal gas at constant temperature, $S_{gen} = -R \\ln\\frac{P_2}{P_1} = 0.287 \\ln 5 = 0.4619$ kJ/(kg·K).',
    'Next read what it means: the pressure potential of every kilogram is destroyed inside the valve, and not one joule of work is taken out on the way.',
    'Finally price it: at $T_0 = 300$ K each kilogram books $W_{lost} = 300 \\times 0.4619 = 138.6$ kJ — exactly the work the reversible compressor would have demanded to preserve it.',
  ], answer: '$S_{gen} = 0.4619$ kJ/(kg·K) per kilogram, with zero heat and zero work.' },
  { kind: 'example', title: 'Classroom dump: 2000 J falls from 500 K to 300 K', steps: [
    'First book the hot body: it loses 2000 J at 500 K, so its line reads $-\\frac{2000}{500} = -4$ J/K.',
    'Then book the cold body: it gains the same 2000 J at 300 K, so its line reads $+\\frac{2000}{300} = +6.6667$ J/K.',
    'Next add the books: $-4 + 6.6667 = +2.6667$ J/K, the largest per-joule generation of the census because the temperature gap is the widest.',
    'Finally price it at the ambient rate: $W_{lost} = 300 \\times 2.6667 = 800$ J — the very work a reversible engine between the two reservoirs would have delivered.',
  ], answer: '$\\Delta S_{univ} = +2.6667$ J/K and $W_{lost} = 800$ J at $T_0 = 300$ K.' },
  { kind: 'figure', caption: 'The lost work ladder of F3 at T_0 = 300 K: 90 kJ, 300 kJ and 800 J as generation climbs', svg: therm6DFig3() },
  { kind: 'figure', caption: 'The throttle ledger of F4: a 500 → 100 kPa adiabatic drop booking 0.4619 kJ/(kg·K) with no work arrow', svg: therm6DFig4() },
  { kind: 'para', text: 'F3 lays the three prices on one ladder, and the table below compresses the whole census. Read the generation column against the driving column and a pattern appears: the same heat moved across a wider gap generates more entropy, and every extra line is priced at the same ambient rate of 300 kelvin.' },
  { kind: 'para', text: 'Two different bases live side by side in this census, and confusing them is the classic error. The engine and the two transfer benches book totals: their ledgers cover the whole event, 900 kJ here, 1200 kJ there, 2000 J for the classroom dump. The throttle books a specific ledger, per kilogram of air, because a throttle holds no fixed batch — a continuous flow runs through it, and only the per-kilogram figure is honest. The price column respects the basis: 300 kJ and 800 J are totals, while the throttle line is priced per kilogram. Always read which basis a register uses before multiplying anything by the ambient rate.' },
  { kind: 'table', caption: 'The irreversibility census, all prices struck at T_0 = 300 K', head: ['device', 'Q or driving force', 'S_gen', 'W_lost'], rows: [
    ['the real engine, efficiency 0.4', 'QH 900 kJ at 600 K, QL 540 kJ', '0.3 kJ/K', '90 kJ'],
    ['direct 600 to 400 K contact', '1200 kJ transferred', '1.0 kJ/K', '300 kJ'],
    ['adiabatic throttle of air', '500 → 100 kPa per kg', '0.4619 kJ/(kg·K)', '138.6 kJ/kg'],
    ['the 500 to 300 K dump', '2000 J transferred', '2.6667 J/K', '800 J'],
  ] },
  { kind: 'para', text: 'Read the census like an auditor, not a spectator. The driving column tells how much heat or pressure drop produced each book, the generation column tells the entropy written, and the price column converts it at the single ambient rate. No row is meaningless: the engine row shows a modest book bought at the cost of real work delivery, the transfer rows show pure destruction with nothing to show for it, and the throttle row shows destruction of potential that no arrow ever collected. The audit question is always the same — what did the device get for its generation? — and the census answers it row by row.' },
  { kind: 'para', text: 'The dump bench earns the closest look because its gap is the widest of the census. Generation grows with the heat moved and with the temperature span, and the classroom pair pushes the span hard: 2000 J falls across 200 kelvin of separation and books 2.6667 J/K, the densest book in the table. The 600 to 400 K contact moved sixty times the heat but across a narrower relative span, and its per-joule book came out smaller. The lesson generalizes: the worst irreversibilities hide wherever a large driving force is spent on a small task, and that is exactly what a wide gap on a tiny bench looks like.' },
  { kind: 'para', text: 'One more specimen sits in the table without ceremony: the real engine itself, whose row simply repeats the twin-ledger arithmetic of F2. That is the quiet power of the census — one register, one price line, and the same $T_0$ multiplier governing the biggest power plant and the smallest classroom bench alike.' },
)

// ── SECTION 5: The throttle vs the compressor ──
therm6DBlocks.push(
  { kind: 'heading', text: 'The throttle vs the compressor' },
  { kind: 'para', text: 'The honest comparison runs the same pressure span in both directions. The reversible isothermal compressor takes air from 100 kPa up to 500 kPa, asking $w_{in} = R T \\ln 5 = 138.6$ kJ/kg of shaft work and rejecting exactly 138.6 kJ/kg of heat at 300 K with a generation line of zero. The throttle walks the same span downhill for free and books 0.4619 kJ/(kg·K) for the privilege. The compressor is the price of preserving availability; the throttle is the free path to destroying it.' },
  { kind: 'para', text: 'Why can the compressor sit on the reversible edge at all? Because isothermal compression at 300 K can be run through a continuum of equilibrium states: the piston advances by infinitesimal steps, the pressure gradient inside the gas never departs from equilibrium, and every bit of compression heat is rejected through a boundary patch at exactly 300 K, the same temperature the reservoir holds. No step of that path generates anything. The throttle has no such luxury — the pressure drop is a single irreducible event, the flow accelerates and dissipates inside the valve, and the whole potential of the span is spent in one stroke. Reversibility is a property of the path a device is willing to take, not of the hardware alone.' },
  { kind: 'para', text: 'F4 already showed the downhill ledger; F5 now files the whole gallery of suspects. Note the symmetry the two devices expose: work in and generation out are two sides of one account. Every kilojoule the compressor saves from destruction is a kilojoule the throttle would have burned for nothing, and only the chosen direction of the span decides which device you are operating.' },
  { kind: 'para', text: 'The availability framing makes the trade exact. The 138.6 kJ/kg of compressor work is not lost: it is stored as pressure potential in the gas, recoverable later by a turbine or a piston, and the generation book of the storage is zero. The throttle spends the same potential for nothing, booking 0.4619 kJ/(kg·K) that no future valve can unbook. Between those poles lies every real compressor, some of whose work is repaid in potential and some destroyed by its own friction and heat leaks. The engineering choice is therefore a generation question as much as a cost question: what fraction of the span must be preserved, and what will the preserving device itself book?' },
  { kind: 'list', ordered: false, marker: 'roman', items: [
    'heat transfer through a finite difference — the 600 to 400 K contact books +1.0 kJ/K on 1200 kJ',
    'unrestrained expansion — gas floods a vacuum and none of the pressure potential is collected',
    'mixing of unlike substances — gases or liquids blend and will not unmix of their own accord',
    'friction — rubbing turns shaft work straight into low-grade heat at the rubbing surface',
    'electric resistance — current through a wire degrades electric work to heat at one temperature',
    'inelastic deformation — a bend that never springs back has memorized its work as heat',
    'chemical reactions — combustion and corrosion march irreversibly toward their products',
  ] },
  { kind: 'figure', caption: 'The irreversibility census of F5: the seven classic entries as labelled chips', svg: therm6DFig5() },
  { kind: 'para', text: 'The roman list above is more than a museum. Every entry is a design leak with a known address: the finite-difference transfer hides in heat exchangers sized too small, the unrestrained expansion hides in burst discs and safety vents, mixing hides in every open feedwater heater, friction and electric resistance hide in bearings and heaters, inelastic deformation hides in structures that creep, and chemical reactions hide in combustors. A census is only useful if it can be walked like a checklist, and these seven entries have survived a century of design reviews precisely because each names a place an engineer can actually visit and tighten.' },
  { kind: 'terms', items: [
    { term: 'universe ledger', def: 'The summed entropy books of system and surroundings; by the composite argument it equals $S_{gen}$ and can only grow.' },
    { term: 'lost work', def: 'The work potential destroyed by irreversibilities, priced as $W_{lost} = T_0 S_{gen}$ at the ambient temperature $T_0$.' },
    { term: 'ambient temperature', def: 'The environment temperature $T_0$ that sets the exchange rate between generated entropy and destroyed work; here 300 K throughout.' },
    { term: 'throttle', def: 'A flow-restricting valve: adiabatic, shaft-work free, and for an ideal gas a generation of $-R \\ln(P_2/P_1)$ per kilogram.' },
    { term: 'reversible isothermal compression', def: 'The work-preserving twin of the throttle: $R T \\ln 5$ of input at 300 K for the 100 to 500 kPa span, with $S_{gen} = 0$.' },
    { term: 'irreversibility', def: 'Any effect — friction, mixing, a finite temperature gap — that writes a positive line into the universe ledger.' },
    { term: 'census', def: 'A ranked register of devices by their generated entropy, read only against like-for-like driving forces.' },
    { term: 'availability', def: 'The work potential a system or stream carries relative to the ambient; this lesson prices only its destroyed slice, and lesson 6.7 books the whole account.' },
  ] },
)

// ── SECTION 6: Ranking and the exam read ──
therm6DBlocks.push(
  { kind: 'heading', text: 'Ranking and the exam read' },
  { kind: 'para', text: 'Ranking is tempting and treacherous at once. On raw numbers the direct 600 to 400 K transfer books 1.0 kJ/K, the throttle books 0.4619 kJ/(kg·K) per kilogram, and the real engine only 0.3 kJ/K — so the transfer looks more than three times worse. But the honest caveat rides with the ladder of F3: generation scales with the heat moved and with the temperature span, so rankings mean something only like for like — same heat, same span, or normalized per kilogram.' },
  { kind: 'para', text: 'The ranking habit still has real value when handled honestly. Per-kilogram and per-kilojoule normalization lets unlike benches talk: divide each book by its own driving force and the throttle at 0.4619 kJ/(kg·K) for a five-to-one span reads differently than the raw number suggests. What the numbers can never do is excuse the bench: a small $S_{gen}$ on a huge wasteful flow still destroys more total work than a large $S_{gen}$ on a toy register. Rank, then weigh — order the benches by generation density, then multiply back by the scale of the operation before any decision about hardware, budget, or redesign is made.' },
  { kind: 'example', title: 'Rank the pinned registers, caveat included', steps: [
    'First line up the books as generated: the direct transfer at 1.0 kJ/K, the throttle at 0.4619 kJ/(kg·K), the real engine at 0.3 kJ/K.',
    'Then order them: transfer 1.0, then throttle 0.4619, then engine 0.3 — the 1200 kJ dump across 200 kelvin is the worst offender per register.',
    'Next apply the caveat: the transfer moved 1200 kJ while the engine processed 900 kJ, so this is a ranking of bench setups, not of device quality.',
    'Finally say it honestly: rank like with like, quote the driving force beside every $S_{gen}$, and let the priced kilojoules do the talking.',
  ], answer: 'transfer 1.0, then throttle 0.4619, then engine 0.3 kJ/K — valid only like for like.' },
  { kind: 'callout', tone: 'theorem', title: 'The generation floor', text: 'For any process of any system, $S_{gen} \\ge 0$, with equality if and only if every part of the process is reversible. The proof is the composite argument itself: wrap everything in one isolated boundary and the universe ledger can neither shrink nor be exported. The consequences follow immediately — no cycle of any device can return every kelvin it books, two irreversible devices in series book at least as much as either alone plus their interaction, and the reversible bench is the unique optimum against which every efficiency claim is defined.' },
  { kind: 'callout', tone: 'exam', title: 'GATE 2026 ME: availability and irreversibility', text: 'The syllabus prices this topic verbatim, and the one-liner it rewards is $W_{lost} = T_0 S_{gen}$. Compute the universe ledger, multiply by the ambient 300 K, and the result is a clean kilojoule figure — 90 kJ, 300 kJ, 800 J in our three benches. Expect it as a two-mark direct or as the back end of a five-mark cycle problem.' },
  { kind: 'para', text: 'The chapter is not done with this register. Lesson 6.7, Exergy and Irreversibility, will price the full availability account — not just the destroyed slice $T_0 S_{gen}$ but the whole work potential of every stream and reservoir. The census chips of F5 and the ladder of F3 are the training ground: read generation first, price it second, and the exergy book opens without ceremony.' },
  { kind: 'para', text: 'The exam read also rewards spotting the reversible edge in disguise. Any ledger closing at exactly zero is announcing a reversible bench, and any question handing you a zero-generation process is handing you the ceiling against which the real device must be scored. Hold that habit; it is the fastest sanity check in the whole chapter.' },
  { kind: 'para', text: 'Carry one more habit into the exam hall: write the ledger before computing anything else. Two lines — the reservoir books and the generation line — turn most availability problems into arithmetic, and they catch sign errors while the page is still clean. The pinned witnesses of this lesson are the sanity anchors: 0.3 kJ/K for the real twin, 90 kJ and 300 kJ and 800 J for the priced benches, 0.4619 for the throttle, 138.6 for the compressor. If a computed book lands wildly away from its neighbor on the ladder of F3, the error is in the ledger, not in the identity.' },
)

// ── QUIZ: five reads, key [3,0,2,1,4] ──
therm6DBlocks.push(
  { kind: 'quiz', title: 'Check the ledger: five quick reads', items: [
    { q: 'What carries entropy across a system boundary?',
      options: ['work transfer of any kind', 'heat alone, valid in every system', 'the generation term, exported outward', 'heat, and mass flow when the boundary is open', 'nothing crosses a closed boundary'],
      answer: 3,
      explain: 'Entropy crosses with heat booked at the boundary temperature and with mass flow in open systems; work never carries entropy, and generation is created inside, never imported. In this lesson the closed box imports entropy only through its heat patches, each booked at its own temperature.' },
    { q: 'The 6.1 reversible engine between 600 K and 300 K: what does its universe ledger read?',
      options: ['0 (reversible)', '+0.3 kJ/K', '+1.5 kJ/K', '+1.8 kJ/K', '+2.6667 J/K'],
      answer: 0,
      explain: 'The hot book of −1.5 and the cold book of +1.5 cancel exactly, and a reversible engine adds no generation line, so the universe ledger closes at exactly zero. F2 shows both books, and the real twin books +0.3 kJ/K instead.' },
    { q: 'The W_lost identity prices generated entropy at which rate?',
      options: ['the hot reservoir temperature', 'the cold reservoir temperature', 'the ambient temperature T_0', 'the working fluid temperature', 'the cycle mean temperature'],
      answer: 2,
      explain: 'Lost work equals the ambient temperature times the generated entropy, so the price is struck at the 300 K rate here; reservoir temperatures only build the ledger lines. At 300 K the rate reads 300 kelvin-dollars per kelvin of book, and F3 prices on exactly that scale.' },
    { q: 'An adiabatic throttle drops air from 500 kPa to 100 kPa. What is its S_gen read per kilogram?',
      options: ['0 (reversible)', '0.4619 kJ/(kg·K)', '1.0 kJ/K', '2.6667 J/K', '138.6 kJ/kg'],
      answer: 1,
      explain: 'For an ideal gas the throttle books minus R ln of the pressure ratio: 0.287 ln 5 = 0.4619 kJ/(kg·K), with zero heat and zero work at the boundary. The valve is the pure spender: no heat patch, no work arrow, one dense book.' },
    { q: 'Which device preserves the pressure potential between 100 and 500 kPa instead of destroying it?',
      options: ['the adiabatic throttle', 'a second throttle in series', 'direct-contact heat transfer', 'electric resistance heating', 'the reversible isothermal compressor'],
      answer: 4,
      explain: 'The reversible isothermal compressor walks the span uphill asking 138.6 kJ/kg and rejecting the same as heat at 300 K with zero generation; the throttle destroys for free. It is the only device on the register that books zero while moving the full span.' },
  ] },
)

// ── S1: the twin bars (solution figure for E4.1) ──
function therm6DSol1(): string {
  const body =
    therm6DT(340, 28, 'Twin bars: same QH, different rejection', 16, c6D.deep, 'text-anchor="middle" font-weight="bold"') +
    therm6DT(60, 96, 'rejects 540 kJ', 12, c6D.deep, 'font-weight="bold"') +
    `<rect x="200" y="80" width="270" height="26" rx="5" fill="${c6D.orange}"/>` +
    therm6DTW(335, 98, '+0.3 kJ/K', 13, 'text-anchor="middle" font-weight="bold"') +
    therm6DT(60, 156, 'rejects 450 kJ', 12, c6D.deep, 'font-weight="bold"') +
    `<rect x="200" y="140" width="225" height="26" rx="5" fill="${c6D.green}"/>` +
    therm6DTW(312, 158, '0 (reversible)', 13, 'text-anchor="middle" font-weight="bold"') +
    therm6DT(340, 216, 'the wider cold bar is the bigger book: 0.3 kJ/K wider', 12, c6D.tealDeep, 'text-anchor="middle"')
  return therm6DSvg(680, 240, body, 'Twin bars comparing the 540 kilojoule rejection that books plus 0.3 kilojoule per kelvin against the 450 kilojoule rejection that closes at zero')
}

// ── S2: the two-books ladder (solution figure for E4.2) ──
function therm6DSol2(): string {
  const body =
    therm6DT(340, 28, 'Two books, one transfer', 16, c6D.deep, 'text-anchor="middle" font-weight="bold"') +
    therm6DRect(100, 100, 200, 160, c6D.amber) +
    therm6DTW(200, 128, 'work potential', 13, 'text-anchor="middle" font-weight="bold"') +
    therm6DTW(200, 152, '400 kJ', 14, 'text-anchor="middle" font-weight="bold"') +
    therm6DTW(200, 176, 'reversible engine', 11, 'text-anchor="middle"') +
    therm6DTW(200, 192, '600 K to 400 K', 11, 'text-anchor="middle"') +
    therm6DRect(380, 140, 200, 120, c6D.orange) +
    therm6DTW(480, 168, 'T_0-priced destruction', 13, 'text-anchor="middle" font-weight="bold"') +
    therm6DTW(480, 192, '300 kJ', 14, 'text-anchor="middle" font-weight="bold"') +
    therm6DTW(480, 216, 'T_0 300 K × 1.0 kJ/K', 11, 'text-anchor="middle"') +
    therm6DT(340, 278, '1200 × (1 − 400/600) = 400 kJ  vs  300 × 1.0 = 300 kJ — two different books', 12, c6D.deep, 'text-anchor="middle"')
  return therm6DSvg(680, 300, body, 'Two-books ladder for the direct 1200 kilojoule transfer: 400 kilojoules of work potential beside 300 kilojoules of T_0-priced destruction')
}

// ── S3: the 800 J bridge (solution figure for E5.1) ──
function therm6DSol3(): string {
  const body =
    therm6DT(340, 28, 'The 800 J bridge', 16, c6D.deep, 'text-anchor="middle" font-weight="bold"') +
    therm6DRect(100, 110, 190, 120, c6D.green) +
    therm6DTW(195, 138, 'reversible engine', 13, 'text-anchor="middle" font-weight="bold"') +
    therm6DTW(195, 160, '500 K to 300 K', 11, 'text-anchor="middle"') +
    therm6DTW(195, 186, 'W = 800 J', 14, 'text-anchor="middle" font-weight="bold"') +
    therm6DRect(390, 110, 190, 120, c6D.orange) +
    therm6DTW(485, 138, 'direct 500 to 300 dump', 13, 'text-anchor="middle" font-weight="bold"') +
    therm6DTW(485, 160, '2000 J moved', 11, 'text-anchor="middle"') +
    therm6DTW(485, 186, 'W_lost = 800 J', 14, 'text-anchor="middle" font-weight="bold"') +
    `<line x1="290" y1="170" x2="390" y2="170" stroke="${c6D.tealDeep}" stroke-width="3"/>` +
    therm6DT(340, 158, 'the same 800 J', 11, c6D.tealDeep, 'text-anchor="middle" font-weight="bold"') +
    therm6DT(340, 268, 'QH 2000 J at 500 K, reject 1200 J at 300 K — the dump priced what the engine would have made', 12, c6D.deep, 'text-anchor="middle"')
  return therm6DSvg(680, 290, body, 'The 800 joule bridge: a reversible engine between 500 and 300 kelvin delivers exactly the work the direct dump destroys')
}

// ── EXERCISES: fifteen questions, census L1×2 L2×3 L3×3 L4×3 L5×2 L6×2 ──
therm6DBlocks.push(
  { kind: 'exercises', title: 'The census drill: fifteen questions', sets: [
    { level: 'L1', questions: [
      { q: 'State the sign floor of entropy generation and say why no device can beat it.',
        solution: [
          'First recall the balance: the generation line enters with a plus sign and has no exit route of its own.',
          'Then apply the second law: $S_{gen} \\ge 0$ on every admissible path, with equality only on the reversible edge.',
          'Finally answer: negative generation would reverse the second law itself, so the floor is zero and nothing sits below it.',
          'And so the floor holds in every ledger of this lesson: the S_gen meter in F1 rests at zero, never below it.',
        ], answer: 'S_gen can never be negative; the floor is zero, reached only on the reversible edge' },
      { q: 'Does a work transfer carry any entropy across a boundary?',
        solution: [
          'First recall what crosses a boundary: heat booked at $T_k$ and, if the boundary is open, mass flow.',
          'Then check work: work is an energy transfer with no entropy attached, however large.',
          'Finally answer: only heat and mass carry entropy; work carries none.',
        ], answer: 'no (only heat and mass carry entropy)' },
    ] },
    { level: 'L2', questions: [
      { q: 'exam-style: compute the universe ledger when 1200 kJ passes by direct contact from a 600 K body to a 400 K body.',
        solution: [
          'First book the hot body: $-\\frac{1200}{600} = -2$ kJ/K.',
          'Then book the cold body: $+\\frac{1200}{400} = +3$ kJ/K.',
          'Finally add the books: $-2 + 3 = +1.0$ kJ/K, all of it generation since no work and no other traffic exists.',
          'Finally price it: 300 K times the book gives $W_{lost} = 300$ kJ, the second witness of the ladder.',
        ], answer: '$\\Delta S_{univ} = +1.0$ kJ/K' },
      { q: 'Two thousand joules pass directly from a 500 K body to a 300 K body. Book the universe ledger.',
        solution: [
          'First book the hot body: $-\\frac{2000}{500} = -4$ J/K.',
          'Then book the cold body: $+\\frac{2000}{300} = +6.6667$ J/K.',
          'Finally add the books: $-4 + 6.6667 = +2.6667$ J/K.',
          'Finally note the density: 2.6667 J/K on only 2000 J is the densest book of the census.',
        ], answer: '$\\Delta S_{univ} = +2.6667$ J/K' },
      { q: 'Air is throttled adiabatically from 500 kPa to 100 kPa as an ideal gas at constant temperature. Book S_gen per kilogram.',
        solution: [
          'First note the traffic: adiabatic and shaft-work free, so the ledger holds generation alone.',
          'Then book it: $S_{gen} = -R \\ln\\frac{P_2}{P_1} = 0.287 \\ln 5 = 0.4619$ kJ/(kg·K).',
          'Finally read the meaning: the whole pressure potential dies inside the valve.',
          'Finally compare with the compressor register: preserving the same span would have asked 138.6 kJ/kg instead.',
        ], answer: '$S_{gen} = 0.4619$ kJ/(kg·K)' },
    ] },
    { level: 'L3', questions: [
      { q: 'The real twin of the 6.1 engine takes 900 kJ at 600 K and rejects 540 kJ at 300 K. Book its generation.',
        solution: [
          'First book the hot side: $-\\frac{900}{600} = -1.5$ kJ/K.',
          'Then book the cold side with the real rejection: $+\\frac{540}{300} = +1.8$ kJ/K.',
          'Finally add the books: $-1.5 + 1.8 = +0.3$ kJ/K of engine generation.',
          'Finally see where it lives: the reservoirs book pure traffic, so the whole line is engine interior.',
        ], answer: '$S_{gen} = +0.3$ kJ/K' },
      { q: 'exam-style: price the previous engine at an ambient of 300 K, and cross-check the figure against the reversible twin.',
        solution: [
          'First take the book: $S_{gen} = 0.3$ kJ/K.',
          'Then price it: $W_{lost} = 300 \\times 0.3 = 90$ kJ.',
          'Finally verify against the twins: the reversible twin made 450 kJ, the real engine 360 kJ, and $450 - 360 = 90$ kJ.',
        ], answer: '$W_{lost} = 90$ kJ, matching the 450 minus 360 kJ gap' },
      { q: 'Book the universe ledger of the reversible twin itself, rejecting 450 kJ at 300 K.',
        solution: [
          'First book the hot reservoir: $-1.5$ kJ/K.',
          'Then book the cold reservoir: the reversible twin rejects 450 kJ, booking $+\\frac{450}{300} = +1.5$ kJ/K.',
          'Finally add the books: zero generation and zero universe change.',
        ], answer: '0 (reversible)' },
    ] },
    { level: 'L4', questions: [
      { q: 'The real engine rejects 540 kJ where its reversible twin rejects 450 kJ at the same QH. Compare the two books.',
        solution: [
          'First compute the real book: $-1.5 + 1.8 = +0.3$ kJ/K.',
          'Then compute the twin book: $-1.5 + 1.5 = 0$.',
          'Finally compare: the 540-rejection book is bigger by exactly 0.3 kJ/K, and S1 shows the two bars side by side.',
        ], answer: 'the real one is bigger by exactly 0.3 kJ/K',
        figures: [{ caption: 'S1: the twin bars of the 540 and 450 rejection ledgers', svg: therm6DSol1() }] },
      { q: 'A reversible engine working between 600 K and 400 K on 1200 kJ would have made real work; the direct contact transfer of the same 1200 kJ makes none. Reconcile the two books.',
        solution: [
          'First book the destruction price: the direct transfer generates 1.0 kJ/K, so $W_{lost} = 300 \\times 1.0 = 300$ kJ.',
          'Then book the work potential: a reversible engine between 600 K and 400 K makes $W = 1200\\left(1 - \\frac{400}{600}\\right) = 400$ kJ.',
          'Next observe the two books differ: 400 kJ of potential against 300 kJ of priced destruction.',
          'Finally reconcile in words: the 400 kJ is the work the reservoir pair could have yielded anywhere; the 300 kJ is only the slice priced at the 300 K ambient — S2 shows both books on one ladder.',
        ], answer: 'work potential 400 kJ; T_0-priced lost work 300 kJ at $T_0 = 300$ K — two different books on one event',
        figures: [{ caption: 'S2: the two-books ladder — 400 kJ of work potential against 300 kJ of T_0-priced destruction', svg: therm6DSol2() }] },
      { q: 'exam-style: an adiabatic steam turbine flows 2 kg/s and generates 0.05 kJ/(kg·K) per kilogram. Find the generation and lost-work rates at T_0 = 300 K.',
        solution: [
          'First scale the specific generation: 2 kg/s at 0.05 kJ/(kg·K) gives $\\dot{S}_{gen} = 0.1$ kW/K.',
          'Then price the rate at ambient: $\\dot{W}_{lost} = 300 \\times 0.1 = 30$ kW.',
          'Finally read the units: kW/K times K gives kW, a rate of destroyed work, not an energy.',
          'Finally scale the habit: rates price flows exactly the way totals price batches.',
        ], answer: 'S_gen rate 0.1 kW/K; W_lost rate 30 kW' },
    ] },
    { level: 'L5', questions: [
      { q: 'exam-style: a reversible engine runs between 500 K and 300 K with QH = 2000 J. Show that its output equals the direct dump lost work.',
        solution: [
          'First compute the reversible output: $W = 2000\\left(1 - \\frac{300}{500}\\right) = 800$ J.',
          'Then compute the dump price: 2.6667 J/K at 300 K gives $W_{lost} = 800$ J.',
          'Finally close the bridge: the same register read two ways, and S3 draws it as one span.',
        ], answer: '800 J, exactly the direct dump lost work',
        figures: [{ caption: 'S3: the 800 J bridge from the reversible engine to the direct dump', svg: therm6DSol3() }] },
      { q: 'exam-style: build the full register of the reversible isothermal compressor raising air from 100 kPa to 500 kPa at 300 K.',
        solution: [
          'First compute the work: $w_{in} = R T \\ln 5 = 0.287 \\times 300 \\times 1.6094 = 138.6$ kJ/kg.',
          'Then balance the isothermal book: internal energy unchanged, so 138.6 kJ/kg of heat is rejected at 300 K.',
          'Finally check the generation: every step is reversible isothermal, so $S_{gen} = 0$.',
          'Finally set the throttled twin beside it: same span, zero book here, 0.4619 kJ/(kg·K) there.',
        ], answer: 'w_in 138.6 kJ/kg, heat 138.6 kJ/kg rejected at 300 K, S_gen 0' },
    ] },
    { level: 'L6', questions: [
      { q: 'exam-style: derive the direct-transfer pricing identity for heat Q falling from T_H to T_L with the ambient at T_0.',
        solution: [
          'First book the transfer: $S_{gen} = \\frac{Q}{T_L} - \\frac{Q}{T_H}$, the cold gain minus the hot loss.',
          'Then factor the books: $S_{gen} = Q\\left(\\frac{1}{T_L} - \\frac{1}{T_H}\\right)$, positive because $T_L$ is the smaller temperature.',
          'Finally price it at ambient: $W_{lost} = T_0 Q\\left(\\frac{1}{T_L} - \\frac{1}{T_H}\\right)$, the required identity.',
        ], answer: '$W_{lost} = T_0 Q\\left(\\frac{1}{T_L} - \\frac{1}{T_H}\\right)$' },
      { q: 'Rank the three pinned registers of this lesson and state the caveat that keeps the ranking honest.',
        solution: [
          'First line up the books: the transfer at 1.0 kJ/K, the throttle at 0.4619 kJ/(kg·K), the engine at 0.3 kJ/K.',
          'Then rank: transfer 1.0, then throttle 0.4619, then engine 0.3.',
          'Finally state the caveat: the registers moved different heat across different spans, so the ranking holds only like for like — same bench, same driving force.',
        ], answer: 'transfer 1.0, then throttle 0.4619, then engine 0.3 kJ/K — like for like only' },
    ] },
  ] },
)

// ── FORMULA cards: four, always LAST ──
therm6DBlocks.push(
  { kind: 'formula', name: 'the closed-system entropy balance', latex: 'S_2 - S_1 = \\sum \\frac{Q_k}{T_k} + S_{gen}', note: 'the register every process must close; the generation line obeys $S_{gen} \\ge 0$, zero only on the reversible edge. It is the first line written on every bench of this lesson.' },
  { kind: 'formula', name: 'the universe ledger', latex: '\\Delta S_{univ} = S_{gen}', note: 'the composite read: add system and surroundings, watch the heat books cancel pairwise, and only the generated line stands. It is why the second law speaks of the universe.' },
  { kind: 'formula', name: 'lost work priced', latex: 'W_{lost} = T_0 S_{gen}', note: 'the exam one-liner; the 90 kJ and 300 kJ witnesses of this lesson were both struck at $T_0 = 300$ K. It is the one-liner the exam rewards.' },
  { kind: 'formula', name: 'the throttle ledger', latex: 'S_{gen,throttle} = -R \\ln\\left(\\frac{P_2}{P_1}\\right)', note: '0.4619 kJ/(kg·K) for air dropped from 500 to 100 kPa; no heat, no work, pure destruction. It is the per-kilogram honesty of a flow device.' },
)

// SEAT-D-6D tail anchor: append staged content below

/**
 * Thermodynamics — chapter 6 "Entropy" (EXAM-GAP LANE). Seat E owns lesson
 * 6.5 'Spontaneous Processes and Entropy' only.
 *
 * STAGED BUILD: helpers first, then figure builders F1..F5, then sections of
 * the content plan appended into therm6EBlocks across multiple saves.
 *
 * PALETTE LAW (seat E): warm census only. NO blue, NO indigo, NO retired set.
 * Strokes at least 1.2 px. Every text node carries the white paint-order
 * halo, except plain-white in-bar value labels on solid fills. SVG text is
 * PLAIN: no math delimiters, no carets, no markdown, minus is U+2212, raw
 * ampersand replaced by the word "and". Superscripts in plain text are
 * Unicode (10⁻²³); powers in prose math live inside the math delimiters.
 * Helpers carry the seat-E prefix (c6E, therm6E*) so the assembler can keep
 * them beside the other seats without collision.
 */

const c6E = { green: '#16a34a', deep: '#166534', lime: '#65a30d', teal: '#0d9488', tealDeep: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', cream: '#fef3c7', peach: '#ffedd5', gold: '#fcd34d', mint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const therm6ETxt = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const therm6EWht = '#ffffff'
const therm6ELine = '#d97706'
const therm6EArrow = '#dc2626'

const therm6ERect = (x: number, y: number, w: number, h: number, fill: string, rx: number = 8): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" fill="' + fill + '" stroke="' + therm6ELine + '" stroke-width="1.2"/>'

const therm6EW = (x: number, y: number, s: string, size: number = 12, anchor: string = 'middle', weight: string = '700'): string =>
  '<text x="' + x + '" y="' + y + '" font-size="' + size + '" fill="' + therm6EWht + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'

const therm6ET = (x: number, y: number, s: string, size: number, fill: string, extra: string = ''): string =>
  '<text x="' + x + '" y="' + y + '" font-size="' + size + '" fill="' + fill + '" paint-order="stroke" stroke-width="3" stroke="' + therm6EWht + '" stroke-linejoin="round" ' + extra + '>' + s + '</text>'

const therm6EBadge = (x: number, y: number, w: number, h: number, fill: string, label: string, txtColor: string = '#ffffff'): string =>
  therm6ERect(x, y, w, h, fill, 6) +
  (txtColor === '#ffffff'
    ? therm6EW(x + w / 2, y + h / 2 + 4.5, label, 12)
    : therm6ET(x + w / 2, y + h / 2 + 4.5, label, 12, txtColor, 'text-anchor="middle" font-weight="700"'))

const therm6ESvg = (w: number, h: number, body: string, aria: string): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + aria + '" font-family="' + therm6ETxt + '">' + body + '</svg>'

const therm6EA = (x1: number, y1: number, x2: number, y2: number, color: string = therm6EArrow, w: number = 2): string => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = x2 - ux * 9
  const by = y2 - uy * 9
  const px = -uy * 4.5
  const py = ux * 4.5
  return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + bx + '" y2="' + by + '" stroke="' + color + '" stroke-width="' + w + '"/>' +
    '<polygon points="' + x2 + ',' + y2 + ' ' + (bx + px) + ',' + (by + py) + ' ' + (bx - px) + ',' + (by - py) + '" fill="' + color + '"/>'
}

// seat E figure builders land below this marker

const therm6EFig1 = (): string => {
  const rowY = [60, 106, 152, 198, 244]
  const left = [4, 3, 2, 1, 0]
  const ways = ['1 way', '4 ways', '6 ways', '4 ways', '1 way']
  let b = ''
  b += therm6ET(380, 28, 'Four particles in two boxes: five distributions and their microstate censuses', 15, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += therm6ET(115, 50, 'left box', 12, c6E.tealDeep, 'text-anchor="middle" font-weight="700"')
  b += therm6ET(325, 50, 'right box', 12, c6E.tealDeep, 'text-anchor="middle" font-weight="700"')
  b += therm6ET(490, 50, 'ways to realize', 12, c6E.tealDeep, 'text-anchor="middle" font-weight="700"')
  for (let i = 0; i < 5; i++) {
    const y = rowY[i]
    b += therm6ERect(40, y, 150, 34, i === 2 ? c6E.peach : c6E.cream, 6)
    b += therm6ERect(250, y, 150, 34, i === 2 ? c6E.peach : c6E.cream, 6)
    for (let d = 0; d < left[i]; d++) b += '<circle cx="' + (62 + d * 26) + '" cy="' + (y + 17) + '" r="6" fill="' + c6E.teal + '"/>'
    for (let d = 0; d < 4 - left[i]; d++) b += '<circle cx="' + (272 + d * 26) + '" cy="' + (y + 17) + '" r="6" fill="' + c6E.lime + '"/>'
    b += therm6ET(490, y + 22, ways[i], 13, i === 2 ? c6E.red : c6E.deep, 'text-anchor="middle" font-weight="700"')
  }
  b += therm6ERect(630, 60, 110, 46, c6E.gold, 8)
  b += therm6ET(685, 88, 'W = 1', 13, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += therm6EA(685, 112, 685, 190, c6E.red, 2.2)
  b += therm6ERect(630, 196, 110, 46, c6E.deep, 8)
  b += therm6EW(685, 224, 'W = 16', 13)
  b += therm6ET(685, 262, 'the spread wins', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6ET(380, 308, 'Even 2 and 2 split: 6 of 16 microstates. All lopsided splits together: 10 of 16.', 13, c6E.deep, 'text-anchor="middle"')
  b += therm6ET(380, 334, 'F1 census: the spread state holds W = 16 against the lone clumped frame W = 1', 13, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6ET(380, 372, 'Macrostate reading: clumped W = 1 against spread W = 16 for four particles in two boxes', 13, c6E.orange, 'text-anchor="middle"')
  b += therm6ET(380, 400, 'Reversal would need the lone clumped frame to return: a probability, not a force', 12, c6E.tealDeep, 'text-anchor="middle"')
  return therm6ESvg(760, 430, b, 'F1 two-box microstate census: four particles, five distributions with counts 1 4 6 4 1, an arrow from W = 1 to W = 16 showing the spread census wins')
}

const therm6EFig2 = (): string => {
  let b = ''
  b += therm6ET(380, 28, 'Free expansion into vacuum: the ledger that opens with zero work and zero heat', 15, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += therm6ERect(40, 60, 230, 150, c6E.cream, 10)
  b += '<line x1="155" y1="60" x2="155" y2="210" stroke="' + c6E.red + '" stroke-width="2.4"/>'
  for (let i = 0; i < 5; i++) {
    b += '<circle cx="' + (62 + i * 18) + '" cy="100" r="5" fill="' + c6E.teal + '"/>'
    b += '<circle cx="' + (62 + i * 18) + '" cy="140" r="5" fill="' + c6E.teal + '"/>'
  }
  b += therm6ET(100, 190, 'air', 12, c6E.tealDeep, 'text-anchor="middle" font-weight="700"')
  b += therm6ET(213, 130, 'vacuum', 12, c6E.deep, 'text-anchor="middle"')
  b += therm6ET(155, 234, 'insulated and rigid: Q = 0 and W = 0', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6EA(300, 135, 370, 135, c6E.red, 2.4)
  b += therm6ET(335, 120, 'partition bursts', 12, c6E.red, 'text-anchor="middle" font-weight="700"')
  b += therm6ERect(400, 60, 230, 150, c6E.cream, 10)
  for (let i = 0; i < 5; i++) {
    b += '<circle cx="' + (425 + i * 22) + '" cy="100" r="5" fill="' + c6E.teal + '"/>'
    b += '<circle cx="' + (447 + i * 22) + '" cy="140" r="5" fill="' + c6E.teal + '"/>'
  }
  b += therm6ET(515, 190, 'gas fills all of it', 12, c6E.tealDeep, 'text-anchor="middle" font-weight="700"')
  b += therm6ET(515, 234, 'v doubles, u holds, so T holds', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6EBadge(50, 268, 215, 40, c6E.peach, 'W = 0: no work arrow', c6E.deep)
  b += therm6EBadge(285, 268, 215, 40, c6E.peach, 'Q = 0: no heat arrow', c6E.deep)
  b += therm6EBadge(520, 268, 200, 40, c6E.peach, 'u holds: T holds', c6E.deep)
  b += therm6EBadge(170, 336, 420, 46, c6E.deep, 'Δs = R ln(v₂ / v₁) = 0.287 ln 2 = 0.1989 kJ/(kg·K)')
  b += therm6ET(380, 414, 'F2 ledger: no transfers exist, so the entire 0.1989 kJ/(kg·K) is S_gen made inside the gas', 13, c6E.deep, 'text-anchor="middle"')
  return therm6ESvg(760, 440, b, 'F2 free expansion ledger: insulated rigid chamber, partition bursts, gas doubles into vacuum with W = 0 and Q = 0, delta s equals 0.287 ln 2 = 0.1989 kJ/(kg·K)')
}

const therm6EFig3 = (): string => {
  let b = ''
  b += therm6ET(380, 30, 'Phase-change censuses priced: fusion against vaporization for water at 1 atm', 15, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += therm6ET(70, 70, 'Fusion of ice at 273.15 K', 13, c6E.tealDeep)
  b += therm6ERect(70, 80, 109, 44, c6E.teal, 8)
  b += therm6ET(187, 107, '1.2209 kJ/(kg·K)', 13, c6E.red, 'font-weight="700"')
  b += therm6ET(330, 107, 'from 333.5 / 273.15', 12, c6E.amber)
  b += therm6ET(70, 170, 'Vaporization of water at 373.15 K', 13, c6E.deep)
  b += therm6ERect(70, 180, 540, 44, c6E.green, 8)
  b += therm6EW(340, 207, '6.0485 kJ/(kg·K)', 13)
  b += therm6ET(620, 207, '2257 / 373.15', 12, c6E.amber)
  b += therm6ET(380, 268, 'Same quotient, latent heat over absolute temperature: the vapor census is the wider one', 13, c6E.deep, 'text-anchor="middle"')
  b += therm6ET(380, 296, 'F3 scale: both bars priced in kJ/(kg·K), and the vapor bar runs about five times the fusion bar', 12, c6E.tealDeep, 'text-anchor="middle"')
  return therm6ESvg(760, 330, b, 'F3 horizontal bars comparing the entropy rise of fusion 1.2209 against vaporization 6.0485 kJ/(kg·K) for water at 1 atm')
}

const therm6EFig4 = (): string => {
  let b = ''
  b += therm6ET(380, 32, 'Melting ice in a 300 K room: the universe ledger, read in three columns', 15, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += '<line x1="50" y1="240" x2="710" y2="240" stroke="' + c6E.amber + '" stroke-width="1.6"/>'
  b += therm6ERect(130, 69, 130, 171, c6E.green, 8)
  b += therm6ET(195, 59, '+1.2209 kJ/(kg·K)', 13, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += therm6ET(195, 262, 'ice, the system', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6ERect(320, 240, 130, 156, c6E.red, 8)
  b += therm6ET(385, 228, 'room, the surroundings', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6EW(385, 262, '−1.1117 kJ/(kg·K)', 12)
  b += therm6ERect(530, 225, 130, 15, c6E.amber, 6)
  b += therm6ET(595, 217, '+0.1092 kJ/(kg·K)', 13, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += therm6ET(595, 262, 'universe, net', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6ET(380, 416, 'F4 ledger: +1.2209 − 1.1117 = +0.1092 kJ/(kg·K), and only the universe total must rise', 13, c6E.deep, 'text-anchor="middle"')
  return therm6ESvg(760, 440, b, 'F4 universe ledger for ice melting in a 300 K room: system bar up 1.2209, surroundings bar down 1.1117, net universe bar up 0.1092 kJ/(kg·K)')
}

const therm6EFig5 = (): string => {
  let b = ''
  b += therm6ET(360, 30, 'One fair coin flip: the smallest information ledger there is', 15, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += therm6ERect(130, 70, 180, 84, c6E.peach, 10)
  b += therm6ET(220, 106, 'Heads', 16, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += therm6ET(220, 132, 'p = 0.5', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6ET(360, 116, 'or', 12, c6E.amber, 'text-anchor="middle" font-weight="700"')
  b += therm6ERect(410, 70, 180, 84, c6E.cream, 10)
  b += therm6ET(500, 106, 'Tails', 16, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += therm6ET(500, 132, 'p = 0.5', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6ERect(190, 186, 340, 46, c6E.deep, 8)
  b += therm6EW(360, 214, 'H = log₂ 2 = 1 bit', 14)
  b += therm6ET(360, 262, 'Two equally likely outcomes resolve to one bit of missing information', 13, c6E.deep, 'text-anchor="middle"')
  b += therm6ET(360, 290, 'F5 rhyme: one census doubling costs k ln 2 = 9.570 × 10⁻²⁴ J/K of thermodynamic entropy', 12, c6E.tealDeep, 'text-anchor="middle"')
  return therm6ESvg(720, 310, b, 'F5 coin flip read: two equal cells, heads and tails at p = 0.5 each, the Shannon entropy H = log₂ 2 = 1 bit, with the k ln 2 rhyme per bit')
}

const therm6ESol1 = (): string => {
  let b = ''
  b += therm6ET(380, 28, 'S1 the mixing grid: two different gases trade territories and both censuses widen', 15, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += therm6ERect(40, 60, 220, 140, c6E.cream, 10)
  b += '<line x1="150" y1="60" x2="150" y2="200" stroke="' + c6E.red + '" stroke-width="2.4"/>'
  for (let r = 0; r < 3; r++) {
    for (let c2 = 0; c2 < 3; c2++) {
      b += '<circle cx="' + (60 + c2 * 28) + '" cy="' + (85 + r * 30) + '" r="6" fill="' + c6E.teal + '"/>'
      b += '<circle cx="' + (170 + c2 * 28) + '" cy="' + (85 + r * 30) + '" r="6" fill="' + c6E.lime + '"/>'
    }
  }
  b += therm6ET(150, 224, 'before: A only left, B only right', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6EA(280, 130, 340, 130, c6E.red, 2.4)
  b += therm6ET(310, 116, 'partition removed', 12, c6E.red, 'text-anchor="middle" font-weight="700"')
  b += therm6ERect(360, 60, 220, 140, c6E.cream, 10)
  for (let r = 0; r < 3; r++) {
    for (let c2 = 0; c2 < 6; c2++) {
      b += '<circle cx="' + (385 + c2 * 32) + '" cy="' + (85 + r * 30) + '" r="6" fill="' + (c2 % 2 === 0 ? c6E.teal : c6E.lime) + '"/>'
    }
  }
  b += therm6ET(470, 224, 'after: both gases roam both halves', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6EBadge(150, 250, 460, 46, c6E.deep, 'Δs_mix = 2 R_u ln 2 = 2 × 8.314 × 0.6931 = 11.53 J/(mol·K)')
  b += therm6ET(380, 330, 'S1 ledger: each gas books R_u ln 2 as if the other were vacuum, and the two logs add', 13, c6E.deep, 'text-anchor="middle"')
  return therm6ESvg(760, 360, b, 'S1 mixing grid for two different gases at equal T and P: before and after panels with mixed dots, booking 2 R_u ln 2 = 11.53 J/(mol·K)')
}

const therm6ESol2 = (): string => {
  let b = ''
  b += therm6ET(380, 32, 'S2 the universe ledger rebuilt bar by bar: system, surroundings, and the net that must rise', 15, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += '<line x1="50" y1="240" x2="710" y2="240" stroke="' + c6E.amber + '" stroke-width="1.6"/>'
  b += therm6ERect(130, 69, 130, 171, c6E.green, 8)
  b += therm6ET(195, 59, '+1.2209 kJ/(kg·K)', 13, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += therm6ET(195, 262, 'ice, the system', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6ERect(320, 240, 130, 156, c6E.red, 8)
  b += therm6ET(385, 228, 'room at 300 K', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6EW(385, 262, '−1.1117 kJ/(kg·K)', 12)
  b += therm6ERect(530, 225, 130, 15, c6E.amber, 6)
  b += therm6ET(595, 217, '+0.1092 kJ/(kg·K)', 13, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += therm6ET(595, 262, 'universe, net', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6ET(380, 416, 'S2 ledger line: +1.2209 − 1.1117 = +0.1092 kJ/(kg·K), and only the sum is governed', 13, c6E.deep, 'text-anchor="middle"')
  return therm6ESvg(760, 440, b, 'S2 three-bar universe ledger for melting ice in a 300 K room: system up 1.2209, surroundings down 1.1117, net up 0.1092 kJ/(kg·K)')
}

const therm6ESol3 = (): string => {
  let b = ''
  b += therm6ET(380, 28, 'S3 the triple-volume ladder: three different gases each win a factor of three', 15, c6E.deep, 'text-anchor="middle" font-weight="700"')
  const cellX = [60, 300, 540]
  const dotColor = [c6E.teal, c6E.lime, c6E.orange]
  const cellName = ['gas A alone', 'gas B alone', 'gas C alone']
  for (let i = 0; i < 3; i++) {
    b += therm6ERect(cellX[i], 60, 180, 70, c6E.cream, 8)
    for (let r = 0; r < 2; r++) {
      for (let c2 = 0; c2 < 2; c2++) {
        b += '<circle cx="' + (cellX[i] + 55 + c2 * 34) + '" cy="' + (85 + r * 26) + '" r="6" fill="' + dotColor[i] + '"/>'
      }
    }
    b += therm6ET(cellX[i] + 90, 118, cellName[i], 12, c6E.tealDeep, 'text-anchor="middle"')
    b += therm6EA(cellX[i] + 90, 138, 330 + i * 60, 208, c6E.red, 2)
  }
  b += therm6ERect(60, 215, 660, 110, c6E.cream, 10)
  const colX = [110, 270, 430, 590, 690]
  for (let i = 0; i < 3; i++) {
    for (let c2 = 0; c2 < 5; c2++) {
      b += '<circle cx="' + colX[c2] + '" cy="' + (242 + i * 28) + '" r="6" fill="' + dotColor[i] + '"/>'
    }
  }
  b += therm6ET(390, 342, 'after: each gas roams the whole tripled volume', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6EBadge(150, 356, 460, 46, c6E.deep, 'ΔS = 3 R_u ln 3 = 3 × 8.314 × 1.0986 = 27.40 J/(mol·K)')
  b += therm6ET(380, 426, 'S3 ledger: ln 3 = 1.0986 prices each factor of three, and the three independent logs add', 13, c6E.deep, 'text-anchor="middle"')
  return therm6ESvg(760, 450, b, 'S3 triple-volume ladder: three different gases boxed alone at top, each spreading across the tripled volume below, booking 3 R_u ln 3 = 27.40 J/(mol·K)')
}

const therm6EBlocks: Lesson['blocks'] = [
  { kind: 'heading', text: 'Which way does it go' },
  { kind: 'para', text: "The first law of thermodynamics is a flawless bookkeeper and a hopeless judge. Compress a gas and it warms; let a gas expand against a piston and it cools; move heat from hot to cold or, with a sufficiently clever device, even from cold to hot. Every one of these exchanges conserves energy exactly, forward or backward, so a film of any process run in reverse violates nothing in the first law. Energy accounting alone cannot say which way nature will actually go. Something beyond conservation must price the direction of every real process, and that something is the second law. The point deserves emphasis because examinations love it. Energy conservation is symmetric in time, and no bookkeeping trick performed inside it can manufacture a one-way door; a ledger that only records energy debits and credits must balance in both directions of the film. Every arrow that thermodynamics draws on its diagrams, every one-way annotation in its tables, is drawn by the second law, and the drawing instrument this lesson builds is a census count of molecular arrangements." },
  { kind: 'para', text: "The second law prices only one direction of each exchange. Heat flows from hot to cold of its own accord and never the reverse without payment; a gas released into a room spreads to fill it and never gathers itself back into a corner; cream stirred into coffee never un-stirs. None of these familiar bans comes from energy conservation, because the reversed film conserves energy perfectly well. The ban comes from counting, and this lesson makes the counting precise: the direction of a spontaneous process is read directly off a microstate census. Each familiar ban is a coincidence of counting: the forward direction has astronomically many molecular ways to happen and the reverse almost none, and the imbalance grows combinatorially with the number of molecules involved, which is why laboratory-scale systems behave as if the reverse were impossible rather than merely unlikely." },
  { kind: 'para', text: "A macrostate is the gross specification that instruments can read, such as pressure, volume, temperature and phase. A microstate is one exact assignment of position and energy to every molecule, a single frame of the molecular film. The crucial fact is that macrostates are realized by wildly different numbers of microstates: the macrostate with the overwhelming census is the one a process walks toward, and the odds of walking back are crushed by the size of the count. F1 sketches the smallest honest version of this argument with just four particles in two boxes, where the spread census already beats the clumped census and the gap explodes as the particle number grows. The census also explains why thermodynamic properties feel smooth and reproducible even though molecules churn violently: macrostates are robust because huge families of microstates project onto the same gross reading, and the process wanders freely inside one macrostate without any instrument noticing. Direction, not smoothness, is what the census uniquely fixes." },
  { kind: 'figure', caption: 'F1 · The two-box microstate census: four particles, five distributions, and the spread count of 16 beating the clumped 1', svg: therm6EFig1() },
  { kind: 'callout', tone: 'definition', title: 'Boltzmann counting definition', text: "The entropy of a macrostate is $S = k \\ln W$: count the microstates $W$ that realize the macrostate, take the logarithm, and weigh by Boltzmann's constant k = 1.380649 × 10⁻²³ J/K, exact by SI 2019. A wider census means higher entropy, and the logarithm is what lets entropies add when independent censuses multiply." },
  { kind: 'callout', tone: 'historical', title: 'Boltzmann 1877: the counting face', text: "Clausius named and measured entropy in 1865 as a property that accumulates heat divided by temperature, but he never said what the quantity counted. Boltzmann 1877 supplied the answer: microstates. The formula carved on his gravestone in Vienna, S = k ln W, is the whole second law in four symbols: count the ways a macrostate can happen, take the logarithm, and let the overwhelming count choose the direction. The bridge between the Clausius integral and the Boltzmann census took decades of argument to defend." },
  { kind: 'para', text: "Why a logarithm rather than the raw count? Census counts multiply when independent systems are set side by side: the census of a combined system is the product of the two censuses. Entropy, however, must add when systems combine, because the Clausius ledger already demands extensivity. The logarithm converts that product into a sum, which is exactly the bookkeeping the second law needs: double the system at the same state and S doubles, even though W squares. Every entropy formula that follows, from free expansion to phase change to mixing, is this one counting law in different clothes, and the third law will fix its zero." },
  { kind: 'terms', items: [
    { term: 'spontaneous process', def: 'A change that proceeds by itself once the barrier is removed, with no work input and no compensating change in the surroundings; its direction is fixed by the microstate census, not by energy accounting.' },
    { term: 'macrostate', def: 'The gross description instruments can read, such as pressure, volume, temperature and phase, without caring which molecule is where.' },
    { term: 'microstate', def: 'One exact microscopic assignment of every particle position and energy; a single frame of the molecular film behind one macrostate.' },
    { term: 'microstate count W', def: 'The number of microstates consistent with a given macrostate; the number Boltzmann entropy logs.' },
    { term: 'Boltzmann entropy', def: 'S = k ln W with k = 1.380649 × 10⁻²³ J/K exact by SI 2019; the bridge between molecular counting and the Clausius ledger.' },
    { term: 'free expansion', def: 'Expansion of a gas into an evacuated region through a burst partition or open valve: zero work, zero heat, and entropy generated inside the gas alone.' },
  ] },
  { kind: 'heading', text: 'Free expansion, priced' },
  { kind: 'para', text: "Free expansion is the cleanest laboratory for the counting law, and F2 is its ledger sheet. Picture an insulated rigid chamber split by a partition: air on one side, vacuum on the other. The partition bursts and the gas pours into space that offers no resistance. Because the walls are rigid the boundary never moves, so the gas does no work; because the walls are insulated, no heat crosses. The first law then pins the internal energy, and for an ideal gas that pins the temperature: nothing energetic changes at all. Every transfer entry on the ledger reads zero, and yet the process is utterly irreversible, so the second law opens an account anyway. Nothing in the setup hints at an energy story: the vacuum exerts no back-pressure, the walls absorb nothing, and a thermometer dipped into the gas before and after the burst reads the same number. The chamber is the second law stripped of every distraction, which is why honest textbooks open the counting argument here." },
  { kind: 'para', text: "The charge comes from the volume census, not from any transfer. For an ideal gas with constant specific heats, the specific entropy change between two states is $\\Delta s = R \\ln(v_2/v_1)$, and that formula depends on nothing but the volume ratio. Doubling into vacuum therefore books $\\Delta s = 0.287 \\ln 2 = 0.1989$ kJ/(kg·K) for air, with the entire amount generated inside the gas because no heat crossed any boundary. Per mole the same doubling reads $R_u \\ln 2$ with $R_u = 8.314$ J/(mol·K), a form that returns when the mixing ledger is priced. F2 records the result: no work arrow exists to draw, no heat arrow exists to draw, and one generated entry carries the whole price." },
  { kind: 'figure', caption: 'F2 · The free-expansion ledger: air doubles into vacuum with W = 0 and Q = 0, booking 0.1989 kJ/(kg·K) as pure generation', svg: therm6EFig2() },
  { kind: 'example', title: 'Air doubles into an insulated vacuum chamber: price the ledger and book the generation', steps: [
    "Model the gas: 1 kg of air, treated as an ideal gas with R = 0.287 kJ/(kg·K), sits behind a partition in an insulated rigid chamber with vacuum on the far side; the partition bursts and the gas fills the whole chamber.",
    "Apply the first law: a rigid boundary means W = 0 and insulation means Q = 0, so Δu = 0; an ideal gas at fixed internal energy keeps its temperature, so the end state differs only by a doubled specific volume.",
    "Price the census: $\\Delta s = R \\ln(v_2/v_1) = 0.287 \\ln 2 = 0.1989$ kJ/(kg·K), the same value the free-expansion formula gives for any ideal gas doubling at any temperature.",
    "Book the generation: with Q = 0 the transfer term vanishes, so S_gen = 0.1989 kJ/(kg·K) in full; the entire charge is generated inside the gas, which is the signature of irreversibility.",
  ], answer: 'Δs = S_gen = 0.1989 kJ/(kg·K), with W = 0 and Q = 0 and the temperature unchanged.' },
  { kind: 'para', text: "Tripling the free volume sharpens the same reading: $\\Delta s = R \\ln 3 = 0.3153$ kJ/(kg·K), again with zero work and zero heat, all generation. And the gas never re-collects. For the spread macrostate to undo itself, the enormous census of spread arrangements would have to hand every molecule back through the hole in a coordinated retreat toward the W-narrow corner state, which is outnumbered beyond imagination; for laboratory-scale molecule counts the odds are not merely small but absurd. Spontaneity is a probability, not a force: nothing pushes the gas out and nothing holds it out, the odds simply crush the reversal. The asymmetry survives every change of substance, container shape and scale: doubling, tripling or hundredfolding, the logarithm books the census and the odds bury the return trip, and no flap, no shutter and no clever timing changes the sign of the book." },
  { kind: 'callout', tone: 'warn', title: 'No device un-rings free expansion', text: "Free expansion is NOT reversible by any device, however clever. Recompressing the gas to its original volume costs exactly the work the free expansion refused to give, and every practical scheme returns the gas at the price of extra generation elsewhere. The vacuum offer is free in exactly one direction, which is why the burst partition, the leak and the crack are all one-way doors in the ledger." },
  { kind: 'heading', text: 'Phase changes as counting ledgers' },
  { kind: 'para', text: "Melting and boiling are counting events in disguise. Add heat to a pure substance at its phase-change temperature and the thermometer refuses to move: every joule goes into unbinding the condensed structure rather than into speeding the molecules up. The Clausius integral then collapses to a single division, latent heat over absolute temperature, and each quotient prices how much wider the product phase census is than the parent phase census. F3 lines up the two water censuses as bars, and the vapor bar dwarfs the fusion bar by about five times. The thermometer refusing to move is the phase rim announcing itself: a reservoir of potential microstates opens at a fixed price per joule, and the substance walks that rim until one phase is exhausted, all at one temperature and one pressure." },
  { kind: 'figure', caption: 'F3 · The phase-change bars: fusion 1.2209 against vaporization 6.0485 kJ/(kg·K), the vapor census five times wider', svg: therm6EFig3() },
  { kind: 'derivation', title: 'From latent heat to a Δs census', statement: 'A pure substance changes phase at a fixed temperature while absorbing or releasing its latent heat; price the specific entropy change of the phase change from the latent heat alone.', steps: [
    { label: 'Start from the Clausius definition', formula: '\\Delta s = \\int \\frac{\\delta q_{int,rev}}{T}', explanation: 'Entropy change is defined along the internally reversible transfer path, per the inequality lesson this chapter already earned.' },
    { label: 'Hold the temperature fixed along the phase rim', formula: '\\Delta s = \\frac{1}{T} \\int \\delta q_{int,rev}', explanation: 'During a phase change at fixed pressure the temperature is constant, so T walks out of the integral as a pure factor.' },
    { label: 'Integrate the reversible heat into the latent heat', formula: '\\Delta s = \\frac{h_{fg}}{T}', explanation: 'The integral of the internally reversible heat per unit mass along the phase change is exactly the latent heat of the change, h_fg.' },
  ], result: '$\\Delta s = h_{fg}/T$ prices any phase change: fusion of ice at 273.15 K gives $333.5/273.15 = 1.2209$ kJ/(kg·K), and vaporization at 373.15 K gives $2257/373.15 = 6.0485$ kJ/(kg·K).' },
  { kind: 'example', title: 'Ice melts and water boils: read both censuses off the pinned latent heats', steps: [
    "Fusion: ice melts at 273.15 K with a latent heat of fusion of 333.5 kJ/kg, so the melting census is priced at $\\Delta s = 333.5/273.15 = 1.2209$ kJ/(kg·K).",
    "Vaporization: water boils at 373.15 K with a latent heat of vaporization of 2257 kJ/kg, so the boiling census is priced at $\\Delta s = 2257/373.15 = 6.0485$ kJ/(kg·K).",
    "Compare the two bars in F3: the vapor census runs $6.0485/1.2209 \\approx 4.95$ times the fusion census, because tearing a liquid into free-flying vapor multiplies microstates far beyond merely loosening a crystal into a liquid.",
  ], answer: 'Fusion 1.2209 kJ/(kg·K) against vaporization 6.0485 kJ/(kg·K): the vapor microstate census is the wider one by roughly five times.' },
  { kind: 'table', caption: 'The phase-change ledger census for water at 1 atm', head: ['Phase change', 'Equilibrium T (K)', 'Latent heat (kJ/kg)', 'Δs (kJ/(kg·K))'], rows: [['Fusion of ice', '273.15', '333.5', '1.2209'], ['Vaporization of water', '373.15', '2257', '6.0485']] },
  { kind: 'para', text: "Why is the vapor census so much wider? Melting loosens a lattice into a liquid whose molecules still crowd against neighbors, so the positional census grows modestly. Vaporization erases the geometry of the liquid: each molecule gains the run of the whole container instead of a cage a few molecular diameters wide, and vast numbers of new energy assignments open with it. The pair 1.2209 and 6.0485 is that difference priced in kJ/(kg·K), and the five-to-one bar ratio in F3 makes the gap visible at a glance." },
  { kind: 'para', text: "Both phase changes share one quotient, latent heat over temperature, so the entire difference lives in what the numerator buys. Fusion pays to loosen a crystal; vaporization pays to demolish the liquid structure entirely. Keep the melting number 1.2209 in hand: the next section drops it into a 300 K room, where it grows a surroundings column and a universe total, while the mixing ledger books 11.53 J/(mol·K) for two different gases by the same logarithm." },
  { kind: 'heading', text: 'Mixing and the universe ledger' },
  { kind: 'para', text: "Set one mole of a gas A against one mole of a different gas B at the same temperature and the same pressure, with a partition between them. Remove the partition and both gases spread: A behaves exactly as if it were expanding into vacuum, because B molecules, at equal pressure, offer no extra resistance to A, and B reads A the same way. Each gas doubles the volume available to it and books the free-expansion census on its own account, while the pair of them multiplies the total number of ways the combined system can be arranged." },
  { kind: 'para', text: "The logs of the two independent censuses add, which is why the mixing ledger doubles the single-gas entry: each gas books R_u ln 2, and the pair books twice that. The same ledger priced per kilogram instead of per mole is what the free-expansion formula already taught; here the universal constant carries the census because the gases are counted mole by mole. The result is one of the most quoted numbers in the chapter, and it lands in the derivation below as 11.53 J/(mol·K)." },
  { kind: 'derivation', title: 'The mixing ledger for two different gases', statement: 'One mole of gas A and one mole of a different gas B stand at the same temperature and pressure on opposite sides of a partition; the partition is removed and the gases mix. Price the molar entropy of mixing.', steps: [
    { label: 'Each gas expands as if into vacuum', formula: '\\Delta s_{each} = R_u \\ln\\frac{V_2}{V_1} = R_u \\ln 2', explanation: 'At equal pressure the other gas offers no resistance, so each component doubles the volume open to it and books the free-expansion census with the universal constant R_u.' },
    { label: 'Add the two independent censuses', formula: '\\Delta s_{mix} = 2 R_u \\ln 2', explanation: 'The molecules of A and B count independently, so the census of the pair is the product of the two censuses and the logarithms add.' },
    { label: 'Evaluate with the pinned constants', formula: '\\Delta s_{mix} = 2 \\times 8.314 \\times 0.6931 = 11.5257', explanation: 'R_u = 8.314 J/(mol·K) and ln 2 = 0.6931; the product rounds to the ledger line quoted across the chapter.' },
  ], result: '$\\Delta s_{mix} = 2 R_u \\ln 2 = 11.53$ J/(mol·K): two different gases, once allowed to trade territories, never un-mix, and the ledger that opens is the same logarithm the free expansion taught.' },
  { kind: 'equation', latex: '\\Delta s_{mix} = 2 R_u \\ln 2 = 11.53 \\tag{1}', note: 'J/(mol·K) for one mole of each of two different ideal gases at equal T and P; identical gases would book zero, which is the Gibbs paradox resolved by indistinguishability' },
  { kind: 'para', text: "The mixing ledger generalizes into the universe ledger with one more move: split any process into a system line and a surroundings line and add them. The melt of ice in a warm room is the cleanest illustration. The ice is the system, the room at 300 K is the surroundings, the latent heat 333.5 kJ/kg flows from room to ice, and every entry below is a census read, not a transfer guess. F4 draws the three bars: the system line rises, the surroundings line falls, and the net is what the second law actually governs." },
  { kind: 'example', title: 'Ice melts in a 300 K room: write the universe ledger in three lines and book the generation', steps: [
    "System: 1 kg of ice melts at 273.15 K, so the ice line reads $\\Delta s_{sys} = 333.5/273.15 = +1.2209$ kJ/(kg·K); the solid census widens into the liquid census at the pinned fusion price.",
    "Surroundings: the room at 300 K gives up the same 333.5 kJ, so the room line reads $\\Delta s_{surr} = -333.5/300 = -1.1117$ kJ/(kg·K); the warm-room census narrows by a smaller quotient because the room is hotter.",
    "Universe: add the two lines, $+1.2209 - 1.1117 = +0.1092$ kJ/(kg·K); the composite rises even though one of its parts fell, and with no work and no shaft anywhere the whole entry is generation.",
    "Read the verdict: the falling room line is legal precisely because the universe column still gains 0.1092 kJ/(kg·K); the second law prices the sum, never a single column alone.",
  ], answer: 'S_gen = +1.2209 − 1.1117 = +0.1092 kJ/(kg·K): the universe total rises even though the 300 K room line falls.' },
  { kind: 'equation', latex: '\\Delta s_{universe} = \\Delta s_{sys} + \\Delta s_{surr} = +1.2209 - 1.1117 = +0.1092 \\tag{2}', note: 'kJ/(kg·K) for melting ice in a 300 K room; the system line rises, the surroundings line falls, and only the sum is governed by S_gen at least zero' },
  { kind: 'figure', caption: 'F4 · The universe ledger in three bars: the ice rises 1.2209, the 300 K room falls 1.1117, and the net still gains 0.1092 kJ/(kg·K)', svg: therm6EFig4() },
  { kind: 'para', text: "Why is the net so small against its two parts? The two lines nearly cancel because the room is only about ten percent hotter than the ice: the same 333.5 kJ divided by 300 K gives a smaller narrow-down than the identical heat divided by 273.15 K gives a widen-up. The gap between the quotients, 1.2209 against 1.1117, is the second law's margin, and it shrinks toward zero as the room temperature approaches the melting point, which is exactly why melting ice in a room at 273.15 K would be the reversible limit with zero generation. The arithmetic also shows why entropy generation is called a bookkeeping residual: nobody transfers 0.1092 kJ/(kg·K) to the universe; the figure simply remains after the two honest columns are added, and every real melting ledger everywhere closes with such a positive remainder." },
  { kind: 'callout', tone: 'insight', title: 'A system may fall; the universe never does', text: "The honest reading this chapter demands: a system entropy CAN fall in a real process, and the room line above falls by 1.1117 kJ/(kg·K) with nothing illegal about it. What can never fall is the universe total: S_gen ≥ 0 governs the composite of system and surroundings, not either part alone. Any reading of the second law that bans a falling system line has confused the column with the sum." },
  { kind: 'heading', text: 'The third law and absolute entropy' },
  { kind: 'para', text: "Every ledger needs a zero, and the counting law finally gets one from the third law. In the Nernst and Planck register: the entropy of a perfect crystal approaches zero as the temperature approaches absolute zero. The census explains it in one breath: a perfect crystal has exactly one ground arrangement, so W = 1 and k ln 1 = 0. No matter how large k is, the logarithm of a single microstate is the counting floor, and the entire entropy scale of chemistry hangs from that anchor." },
  { kind: 'para', text: "What the third law buys is enormous: with a universal zero in hand, ABSOLUTE entropies become measurable from thermal data alone. Integrate the heat capacity from near 0 K up to the state of interest, add the latent-heat quotients at every phase change along the way, and the sum is the absolute entropy of that state, no reference state required and no arbitrary constant to carry. The chemistry shelf carries that register in detail: the foundation-chemistry lesson performs the integration for real substances, and this chapter only claims the anchor it stands on. The counting law promised a zero; the third law delivers it." },
  { kind: 'para', text: "The anchor also explains why the counting story and the Clausius story never disagree. Absolute entropies computed from thermal data and entropies computed from microstate censuses agree on every state they both can reach, because they are two measurements of one property, not two properties. When a later chapter prices a chemical reaction from tabulated absolute entropies, the tabulation is this law's dividend: a perfect crystal at 0 K, W = 1, and every heat capacity integrated honestly from there upward. The agreement is the quiet triumph of the chapter: two completely different measurement programs, one calorimetric and one combinatorial, converge on the same property over every state they can both reach, and that convergence is the strongest evidence a physical quantity can carry." },
  { kind: 'callout', tone: 'warn', title: 'The law prices the perfect crystal, not everything frozen', text: "Solutions, glasses and supercooled liquids keep residual entropy at 0 K: their molecular arrangements never settle into one unique order, so W stays above 1 even as the temperature vanishes. The third law is a statement about the perfect crystal, and quoting it against ice, alloys or solutions is the classic trap. The floor is real, but it belongs to the one-arrangement ground state, not to everything cold." },
  { kind: 'heading', text: 'The information glimpse' },
  { kind: 'para', text: "In 1948 Shannon asked how much uncertainty a probability distribution carries and wrote the answer in exactly Boltzmann's shape: $H = -\\sum p_i \\log_2 p_i$ prices the missing information in bits. A fair coin, two outcomes at $p = 0.5$ each, carries $H = \\log_2 2 = 1$ bit, and F5 draws that smallest ledger: two equal cells and one bit of unresolved guess. The shape is not an accident; it is the same logarithm-of-counting move, applied to information instead of to molecules. Shannon published the measure while building communication theory, and he chose the logarithm for the same reason Boltzmann did: independent uncertainties multiply, so a price measured in bits must add when independent sources combine, exactly as entropy adds when independent systems are set side by side." },
  { kind: 'para', text: "The rhyme has a number attached: one bit of census doubling costs k ln 2 = 9.570 × 10⁻²⁴ J/K of thermodynamic entropy, which is why wiping a 1-bit memory at room temperature dissipates at least that sliver of energy per bit. The conversion constant k ln 2 per bit is the bridge toll between the two ledgers, and it is exact because it is the same logarithm wearing two units. At room temperature the toll is about three zeptojoules per bit, far too small to notice in any single event and vast when multiplied by the bit traffic of the digital world, which is why the rhyme matters to refrigerator engineers as much as to information theorists." },
  { kind: 'para', text: "The honest boundary keeps the two quantities distinct: thermodynamic entropy prices energy dispersal in J/K, information entropy prices uncertainty in bits. The shapes rhyme, the quantities differ, and confusing them produces category errors such as calling a well-shuffled deck hot. What the correspondence genuinely buys is intuition: a wider census, molecular or informational, is a larger missing story, and both ledgers charge logarithmically for it. That is the glimpse; the pricing rules stay separate." },
  { kind: 'figure', caption: 'F5 · The fair coin priced twice: one bit of Shannon uncertainty, and k ln 2 = 9.570 × 10⁻²⁴ J/K of thermodynamic rhyme per bit', svg: therm6EFig5() },
  { kind: 'callout', tone: 'exam', title: 'GATE 2026 ME: the closing line', text: "GATE 2026 ME prices the second-law line hard, and the spontaneous-direction read closes the chapter register. Expect a free-expansion or a mixing item asking for the entropy change with no work and no heat quoted: the whole charge is generation, R ln(v₂/v₁) or 2 R_u ln 2, and the trap is hunting for a transfer that does not exist. Book the census, not the ghost of a heat arrow." },
  { kind: 'list', marker: 'roman', items: [
    'the inequality ledger: every real process pays a generation tax, S_gen at least zero, earned in the chapter opening lesson',
    'the TdS ledger: the exact relations turn heat and work data into entropy differentials for any simple compressible system',
    'the isentropic ledger: reversible and adiabatic together hold s constant, the ideal benchmark every real device is graded against',
    'the generation ledger: free expansion, mixing and friction book S_gen where no work and no heat exist to blame',
    'the spontaneity ledger: the microstate census chooses the direction, the universe total must rise, and the third law fixes the zero',
  ] },
  { kind: 'terms', items: [
    { term: 'entropy of mixing', def: 'The ledger opened when two different gases trade territories: each books R_u ln 2 at equal T and P, so the pair books 11.53 J/(mol·K) for one mole of each.' },
    { term: 'universe ledger', def: 'The composite account of system line plus surroundings line; only this sum is governed by the second law, and its rise equals the generated entropy.' },
    { term: 'third law', def: 'The Nernst and Planck register: a perfect crystal approaches S = 0 as temperature approaches 0 K, because W = 1 and k ln 1 = 0.' },
    { term: 'absolute entropy', def: 'An entropy measured against the third-law zero from thermal data alone, heat capacities integrated upward plus latent quotients at phase changes.' },
    { term: 'residual entropy', def: 'The census that survives at 0 K in solutions, glasses and supercooled liquids, whose arrangements never collapse to one unique order.' },
    { term: 'Shannon entropy', def: 'H = minus the sum of p_i log base 2 of p_i: uncertainty priced in bits, with the fair coin carrying exactly 1 bit.' },
    { term: 'Gibbs paradox', def: 'Identical gases mix with zero charge while different gases give 11.53 J/(mol·K); indistinguishability in the quantum census resolves the paradox.' },
  ] },
  { kind: 'quiz', title: 'Check the census', items: [
    { q: 'What does the spontaneous direction of a real process track?', options: ['the total energy change of the system, which must be positive', 'the sign of the heat transferred at the boundary', 'the microstate census: the macrostate with the overwhelming count wins', 'the useful work the process could deliver to a shaft', 'the temperature difference that drives the exchange'], answer: 2, explain: 'The first law blesses both directions of every exchange, so energy cannot choose; the counting argument does. The macrostate realized by the larger number of microstates is the one the process walks toward, which is why spontaneity is a probability and not a force.' },
    { q: 'Which statement prices Boltzmann constant k in the counting law S = k ln W?', options: ['8.314 J/(mol·K), the universal gas constant used per kilogram', '0.287 kJ/(kg·K), the specific gas constant of air', '6.022 × 10²³ per mole, the Avogadro census taken directly', '1.380649 × 10⁻²³ J/K, exact by SI 2019', '1.380649 × 10⁻²³ J/K, measured to five significant figures'], answer: 3, explain: 'SI 2019 fixed Boltzmann constant exactly at 1.380649 × 10⁻²³ J/K, removing measurement uncertainty from every counting computation in the chapter. The universal gas constant is k scaled per mole, and the specific constant of air prices kilogram ledgers, not microstate censuses.' },
    { q: 'Air doubles into an insulated vacuum chamber through a burst partition. What does the entropy ledger book?', options: ['R ln 2 = 0.1989 kJ/(kg·K), every entry of it generation', 'zero, because no work and no heat cross any boundary', 'cp ln 2, with the temperature rising behind the partition', 'cv ln 2, with the temperature falling as the gas spreads', 'R ln 3 = 0.3153 kJ/(kg·K), the tripling price charged instead'], answer: 0, explain: 'Rigid insulated walls give W = 0 and Q = 0, so u and T hold and only the volume census doubles: Δs = R ln(v₂/v₁) = 0.287 ln 2 = 0.1989 kJ/(kg·K). With nothing transferred, the whole entry is S_gen made inside the gas, the signature of irreversibility.' },
    { q: 'Can the entropy of a system fall during a real, perfectly legal process?', options: ['never, because the second law forbids any falling system line', 'yes, provided the universe total still rises when the lines are added', 'only when the process is reversible, which makes the fall harmless', 'only when the system is adiabatic, so nothing crosses to blame', 'no, a falling system line always forces S_gen negative somewhere'], answer: 1, explain: 'The melting-ice ledger shows it: the 300 K room line falls by 1.1117 kJ/(kg·K) while the ice rises 1.2209, and the composite gains 0.1092. S_gen at least zero governs the universe column, the sum of the lines, never a single column alone.' },
    { q: 'Which state does the third law pin to entropy exactly zero?', options: ['any substance frozen solid, whatever its molecular order', 'an ideal gas held at 0 K with its molecules parked in place', 'a supercooled liquid at 0 K with arrangements still frozen', 'any pure substance at 0 K, by definition of the kelvin scale', 'a perfect crystal at 0 K, whose census collapses to W = 1'], answer: 4, explain: 'Only the perfect crystal owns a unique ground arrangement, so W = 1 and k ln 1 = 0. Solutions, glasses and supercooled liquids keep residual entropy because their arrangements never collapse to one order, which is why the law prices the perfect crystal alone.' },
  ] },
  { kind: 'exercises', title: 'Census drills: fifteen ways to book the counting law', sets: [
    { level: 'L1', questions: [
      { q: 'A system sweeps from a macrostate with census W to one with census 2W. Compute the entropy change with the exact constant.', solution: ['Write the counting law as a ratio: $\\Delta S = k \\ln(W_2/W_1) = k \\ln 2$, since the census doubled.', 'Insert the exact constant: $\\Delta S = 1.380649 \\times 10^{-23} \\times 0.6931$ in SI units, exact by SI 2019.', 'Evaluate the product: the logarithm contributes 0.6931 and k carries the exponent, giving 9.570 × 10⁻²⁴ J/K.'], answer: 'ΔS = k ln 2 = 9.570 × 10⁻²⁴ J/K' },
      { q: 'State the exact value of Boltzmann constant and explain why exactness matters in the counting law S = k ln W.', solution: ['Quote the value: k = 1.380649 × 10⁻²³ J/K, exact by SI 2019, with zero measurement uncertainty.', 'Explain the role: k converts a pure, dimensionless census into an entropy in J/K; every counting price in the chapter multiplies by it.', 'Explain the exactness: a fixed constant makes k ln 2 = 9.570 × 10⁻²⁴ J/K per census doubling a bookkeeping constant, not a measured quantity with error bars.'], answer: 'k = 1.380649 × 10⁻²³ J/K exact (SI 2019); it is the conversion factor from microstate censuses to J/K' },
    ] },
    { level: 'L2', questions: [
      { q: 'exam-style: air modeled as an ideal gas doubles into an insulated vacuum chamber through a burst partition. Price the specific entropy change and book the generation.', solution: ['Apply the first law: rigid walls give W = 0, insulation gives Q = 0, so Δu = 0 and the temperature holds for the ideal gas.', 'Price the census: $\\Delta s = R \\ln(v_2/v_1) = 0.287 \\ln 2$ for the doubling, with R = 0.287 kJ/(kg·K) for air.', 'Book the generation: with no transfer at all, the entire 0.1989 kJ/(kg·K) is S_gen made inside the gas.'], answer: 'Δs = R ln 2 = 0.1989 kJ/(kg·K), all of it generation' },
      { q: 'Ice melts at 273.15 K with a latent heat of fusion of 333.5 kJ/kg. Price the melting census.', solution: ['Recognize the phase rim: at fixed pressure the temperature is constant, so the Clausius integral collapses to latent heat over temperature.', 'Divide the pinned pair: $\\Delta s = 333.5/273.15$ kJ/(kg·K) with both numbers exact for water at 1 atm.', 'Evaluate: the fusion census books 1.2209 kJ/(kg·K), the widening from crystal to liquid.'], answer: 'Δs = 333.5/273.15 = 1.2209 kJ/(kg·K)' },
      { q: 'Water vaporizes at 373.15 K with a latent heat of vaporization of 2257 kJ/kg. Price the boiling census.', solution: ['Stay on the phase rim: the temperature is pinned at 373.15 K while the liquid becomes vapor.', 'Divide the pinned pair: $\\Delta s = 2257/373.15$ kJ/(kg·K), the quotient of latent heat over absolute temperature.', 'Evaluate: the vapor census books 6.0485 kJ/(kg·K), roughly five times the fusion census, because vaporization erases the liquid geometry entirely.'], answer: 'Δs = 2257/373.15 = 6.0485 kJ/(kg·K)' },
    ] },
    { level: 'L3', questions: [
      { q: 'exam-style: the same air triples its free volume instead of doubling. Price the specific entropy change of the free expansion.', solution: ['Keep the ledger: still rigid insulated walls, so W = 0, Q = 0 and T holds; only the volume ratio changes.', 'Price the census: $\\Delta s = R \\ln 3 = 0.287 \\times 1.0986$ kJ/(kg·K).', 'Evaluate and book: the tripling books 0.3153 kJ/(kg·K), and every entry of it is generation, exactly as in the doubling.'], answer: 'Δs = R ln 3 = 0.3153 kJ/(kg·K)' },
      { q: 'Explain why free expansion never reverses spontaneously, in terms of the W-narrow corner state.', solution: ['Count the spread: after doubling, the spread macrostate is realized by an enormous census of molecular arrangements, one of which is the original corner state.', 'Count the corner: the W-narrow corner macrostate is realized by essentially one arrangement out of that enormous census.', 'Read the odds: spontaneous reversal would need the whole spread census to march back in coordination; the probability is crushed beyond imagination, so spontaneity is a probability, not a force.'], answer: 'the spread census outnumbers the W-narrow corner beyond imagination; reversal is a probability crushed to nothing, not a force' },
      { q: 'One mole of gas A and one mole of a different gas B mix at equal T and P. Price the molar entropy of mixing and read S1.', solution: ['Split the move: each gas doubles the volume open to it, so each books $R_u \\ln 2$ with R_u = 8.314 J/(mol·K), as if the other were vacuum.', 'Add the censuses: the two logs add, so $\\Delta s_{mix} = 2 R_u \\ln 2 = 2 \\times 8.314 \\times 0.6931 = 11.5257$.', 'Round to the ledger line and check the grid in S1: the mixing books 11.53 J/(mol·K), and neither gas can be told to un-mix afterwards.'], answer: 'Δs_mix = 2 R_u ln 2 = 11.53 J/(mol·K)', figures: [{ caption: 'S1 · The mixing grid: two different gases at equal T and P, before and after the partition vanishes, booking 11.53 J/(mol·K)', svg: therm6ESol1() }] },
    ] },
    { level: 'L4', questions: [
      { q: 'exam-style: 1 kg of ice melts in a room at 300 K. Write the universe ledger and book the generation, checking the bars in S2.', solution: ['System line: the ice melts at 273.15 K, so $\\Delta s_{sys} = 333.5/273.15 = +1.2209$ kJ/(kg·K).', 'Surroundings line: the 300 K room gives up the same heat, so $\\Delta s_{surr} = -333.5/300 = -1.1117$ kJ/(kg·K).', 'Universe line: $+1.2209 - 1.1117 = +0.1092$ kJ/(kg·K), positive with no work and no shaft anywhere, so the whole net is generation.'], answer: '+1.2209 − 1.1117 = +0.1092 kJ/(kg·K) of generation', figures: [{ caption: 'S2 · The three-bar universe ledger: the ice rises, the 300 K room falls, and the net still gains 0.1092 kJ/(kg·K)', svg: therm6ESol2() }] },
      { q: 'A process multiplies a system census by 8. Compute the entropy change with the exact constant.', solution: ['Write the ratio: $\\Delta S = k \\ln 8 = k \\ln 2^3 = 3 k \\ln 2$, since 8 is three census doublings.', 'Reuse the per-doubling price: each doubling contributes 9.570 × 10⁻²⁴ J/K.', 'Add the three doublings: 3 × 9.570 × 10⁻²⁴ = 2.871 × 10⁻²³ J/K.'], answer: 'ΔS = k ln 8 = 2.871 × 10⁻²³ J/K' },
      { q: 'A colleague proposes a device whose system entropy falls. State precisely when such a process is legal.', solution: ['Separate the columns: a falling system line is not the governed quantity, and the melting-ice room line falls by 1.1117 kJ/(kg·K) legally.', 'State the governing rule: the universe total, system plus surroundings, must still rise, because S_gen ≥ 0 governs the composite.', 'Apply the test: add the two lines; if the sum is positive the process is legal, however dramatic the fall of one part looks on its own.'], answer: 'the universe total still rises: S_gen ≥ 0 governs the composite of system and surroundings, not the system alone' },
    ] },
    { level: 'L5', questions: [
      { q: 'exam-style: price the information entropy of one fair coin flip and state its thermodynamic rhyme per bit.', solution: ['Price the distribution: two outcomes at p = 0.5 each give $H = \\log_2 2 = 1$ bit, the smallest honest ledger in information theory.', 'Name the rhyme: the same logarithm-of-counting shape as S = k ln W, applied to uncertainty instead of molecules.', 'Attach the toll: one bit of census doubling costs k ln 2 = 9.570 × 10⁻²⁴ J/K of thermodynamic entropy, exact because it is the same logarithm in two units.'], answer: 'H = log₂ 2 = 1 bit, and the thermodynamic rhyme is k ln 2 = 9.570 × 10⁻²⁴ J/K per bit' },
      { q: 'State the third law floor and what it buys for the entropy tables used across thermodynamics.', solution: ['State the floor: a perfect crystal at 0 K carries S = 0, because its unique ground arrangement gives W = 1 and k ln 1 = 0.', 'State the purchase: with a universal zero, absolute entropies become measurable from thermal data alone, integrating heat capacities and adding latent quotients.', 'Name the caveat: the floor prices the perfect crystal only; solutions and supercooled liquids keep residual entropy because their arrangements never collapse to one order.'], answer: 'a perfect crystal at 0 K carries S = 0, so absolute entropies become measurable from thermal data alone' },
    ] },
    { level: 'L6', questions: [
      { q: 'exam-style: three different gases, one mole of each, mix at equal T and P, and each ends with triple its original volume. Price the total entropy change and read the ladder in S3.', solution: ['Split the move: each gas triples its volume independently, so each books $R_u \\ln 3$ with ln 3 = 1.0986.', 'Add the censuses: three independent logs add, so $\\Delta S = 3 R_u \\ln 3 = 3 \\times 8.314 \\times 1.0986 = 27.3999$.', 'Round and read S3: the triple-volume ladder books 27.40 J/(mol·K), and no gas ever re-collects into its third of the container.'], answer: 'ΔS = 3 R_u ln 3 = 27.40 J/(mol·K)', figures: [{ caption: 'S3 · The triple-volume ladder: three different gases boxed alone at the top, each roaming the tripled volume below, 27.40 J/(mol·K) booked', svg: therm6ESol3() }] },
      { q: 'Two identical gases and two different gases present the same partition-removal experiment. Give the Gibbs-paradox glimpse and its resolution.', solution: ['Price the different pair: different gases each gain a doubling, booking 2 R_u ln 2 = 11.53 J/(mol·K) at equal T and P.', 'Price the identical pair: for identical gases, removing the partition changes nothing observable; the census is unchanged and ΔS = 0, though a classical counting argument wrongly charges the mixing fee.', 'State the resolution: indistinguishability in the quantum census removes the fee for identical particles, so no paradox survives; the counting was never classical.'], answer: 'identical gases mix with ΔS = 0 while different gases give 11.53 J/(mol·K); indistinguishability in the quantum census resolves it' },
    ] },
  ] },
  { kind: 'formula', name: 'Boltzmann counting law', latex: 'S = k \\ln W', note: 'k = 1.380649 × 10⁻²³ J/K exact by SI 2019; k ln 2 = 9.570 × 10⁻²⁴ J/K per census doubling, and W = 1 at the third-law floor' },
  { kind: 'formula', name: 'Free-expansion price', latex: '\\Delta s_{free} = R \\ln\\frac{v_2}{v_1}', note: 'doubling air books 0.1989 kJ/(kg·K) and tripling books 0.3153 kJ/(kg·K); with W = 0 and Q = 0 the whole entry is generation' },
  { kind: 'formula', name: 'Phase-change census', latex: '\\Delta s_{phase} = \\frac{h_{fg}}{T}', note: 'fusion of ice at 273.15 K books 1.2209 kJ/(kg·K); vaporization at 373.15 K books 6.0485 kJ/(kg·K), the wider census' },
  { kind: 'formula', name: 'Mixing ledger', latex: '\\Delta s_{mix} = 2 R_u \\ln 2', note: 'two different gases at equal T and P book 11.53 J/(mol·K); identical gases book zero, the Gibbs paradox resolved by indistinguishability' },
  // seat E staged blocks append here
]

export const lessonTherm6E: Lesson = {
  id: 'therm-spontaneous-processes-entropy',
  number: '6.5',
  title: 'Spontaneous Processes and Entropy',
  concepts: ['spontaneous direction', 'Boltzmann S = k ln W', 'microstates', 'free expansion', 'the mixing ledger', 'the third law', 'entropy and information'],
  objectives: [
    'read spontaneous direction from the microstate count',
    'compute Boltzmann entropy changes with the exact k',
    'price the free-expansion and mixing ledgers',
    'reconcile a falling system entropy with a rising universe ledger',
    'state the third law and what it buys (absolute entropies)',
    'glimpse the information-entropy correspondence',
  ],
  prerequisites: ['therm-entropy-earned-from-inequality', 'therm-kelvin-planck-clausius-equivalent'],
  sources: ['thermo-ch06-ground'],
  blocks: therm6EBlocks,
}

// smoke-test handle for staged builds: later stages also draw these into figure blocks
export const therm6EFigBuilders = [therm6EFig1, therm6EFig2, therm6EFig3, therm6EFig4, therm6EFig5]

export const chapter6: Chapter = {
  number: 6,
  slug: 'entropy',
  title: 'Entropy',
  summary: 'The property earned from the Clausius inequality (the reversible-cycle certificate and the T-s area read), the two TdS relations and the ideal-gas and incompressible entropy changes they price, the isentropic ideal and the device efficiencies it benchmarks, the entropy balance with generation priced on real devices (W_lost = T0 S_gen), and the statistical face of spontaneity (Boltzmann S = k ln W, free expansion, mixing, the third law floor).',
  status: 'complete',
  lessons: [lessonTherm6A, lessonTherm6B, lessonTherm6C, lessonTherm6D, lessonTherm6E],
}
