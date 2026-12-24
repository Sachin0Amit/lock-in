import type { Chapter, Lesson } from '../../../types'

/**
 * Thermodynamics — chapter 6 — "Entropy" — IN-PROGRESS 2 of 5
 * (Entropy Earned from the Inequality, Isentropic Processes and Efficiency; planned still: The TdS Relations, Entropy Generation Priced, Spontaneous Processes and Entropy).
 * Authored by the EXAM-GAP LANE RUN 49 (2026-12-25, the ALL-SUBJECTS rotation,
 * slot 7 engineering's seventh visit — ch.1 closed run 7, ch.2 RUN 16, ch.3
 * RUN 21, ch.4 RUN 25, ch.5 RUN 37). The seat parts are INLINED here from
 * docs/research/thermodynamics-ch06-wip/part-therm6AC.ts (the
 * therm6A..E prefix law keeps every helper unique); the engines
 * v-therm6AC.ts, the orchestrator's chapter verifier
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
  p.push(therm6AWht(392, 55, '−900 kJ → ΔS = −1.5 kJ/K', 10.5))
  // engine box
  p.push(therm6ARect(168, 108, 124, 64, c6A.white, c6A.green, 2.2, 10))
  p.push(therm6ATxt(230, 134, 'CARNOT', 12.5, c6A.ink, 'middle', '700'))
  p.push(therm6ATxt(230, 152, 'ENGINE', 12.5, c6A.ink, 'middle', '700'))
  p.push(therm6ATxt(230, 168, 'W = 450 kJ', 11, c6A.orange, 'middle', '700'))
  // cold reservoir band
  p.push(therm6ARect(24, 210, 412, 46, c6A.panelB, c6A.orange, 1.6, 8))
  p.push(therm6ATxt(60, 239, 'COLD RESERVOIR', 12.5, c6A.ink, 'start', '700'))
  p.push(therm6ATxt(200, 239, '300 K', 13, c6A.orange, 'middle', '700'))
  p.push(therm6AWht(392, 239, '+450 kJ → ΔS = +1.5 kJ/K', 10.5))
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
    p.push(therm6AWht(400, 55, '−500 kJ → −0.83 kJ/K', 10.5))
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

export const chapter6: Chapter = {
  number: 6,
  slug: 'entropy',
  title: 'Entropy',
  summary: 'The property earned from the Clausius inequality (the reversible-cycle certificate and the T-s area read), the two TdS relations and the ideal-gas and incompressible entropy changes they price, the isentropic ideal and the device efficiencies it benchmarks, the entropy balance with generation priced on real devices (W_lost = T0 S_gen), and the statistical face of spontaneity (Boltzmann S = k ln W, free expansion, mixing, the third law floor).',
  status: 'in-progress',
  lessons: [lessonTherm6A, lessonTherm6C],
  plannedLessons: [
    'The TdS Relations',
    'Entropy Generation Priced',
    'Spontaneous Processes and Entropy',
  ],
}
