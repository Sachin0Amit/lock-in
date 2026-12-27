import type { Lesson } from '../../src/data/library/types'

function interactionLoopSvg(): string {
  // computed geometry: the quality band wraps everything; the human sits
  // centre-left; six act chips cross the input rail into the machine; three
  // output families cross the output rail out; the loop closes along the bottom
  const W = 760
  const H = 520
  const STRUCT = '#2563eb', INK = '#1e293b', MID = '#64748b', TEAL = '#059669'
  const TEALINK = '#334155', TICK = '#d97706', ACC = '#7c3aed'
  const tri = (tipX: number, tipY: number, dx: number, dy: number, fill: string, size = 8): string => {
    const len = Math.hypot(dx, dy) || 1
    const ux = dx / len, uy = dy / len
    const px = -uy, py = ux
    const bx = tipX - ux * size, by = tipY - uy * size
    return `<path d="M ${tipX} ${tipY} L ${+(bx + px * size * 0.45).toFixed(1)} ${+(by + py * size * 0.45).toFixed(1)} L ${+(bx - px * size * 0.45).toFixed(1)} ${+(by - py * size * 0.45).toFixed(1)} Z" fill="${fill}"/>`
  }
  const p: string[] = []
  p.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The chapter in one map: the interaction loop. A dashed quality band wraps the whole drawing, labelled with lesson 2.3's usability instincts — visibility, feedback, mapping, affordance, consistency. The human stands at the centre-left. Six input acts of lesson 2.1 flow from the act column across the amber input rail into the machine: a press becomes a scan code, a move becomes counts, a flick on glass becomes a coordinate, a scanned page becomes a pixel grid, a photon becomes pixel values, and a pressure wave becomes samples. The machine box at the centre runs the stored program — the processing beat. Three output families of lesson 2.2 flow out across the amber output rail: screens, where numbers become light for the eye (2,073,600 lamps on a 1080p panel); printers, where numbers become ink for the hand (six beats, pages exit warm); and sound, where numbers become pressure for the ear (44,100 times 16 times 2 bits per second). The loop closes along the bottom: what the machine shows becomes the human's next act.">`)
  // title + the quality band
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="22" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">the chapter in one map — the interaction loop and its quality band</text>`)
  p.push(`<rect x="6" y="44" width="748" height="468" rx="18" fill="none" stroke="${TEAL}" stroke-width="2" stroke-dasharray="9 6"/>`)
  p.push(`<rect x="228" y="34" width="304" height="19" rx="9.5" fill="#e2e8f0" stroke="${TEAL}" stroke-width="1.4"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="47" font-size="9.5" font-weight="700" text-anchor="middle" fill="${TEALINK}">the usability instincts of 2.3 — the band around the loop</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="64" font-size="10" font-weight="600" text-anchor="middle" fill="${TEALINK}">visibility · feedback · mapping · affordance · consistency</text>`)
  // the human, centre-left
  p.push(`<circle cx="88" cy="200" r="15" fill="#e2e8f0" stroke="${INK}" stroke-width="2"/>`)
  p.push(`<rect x="62" y="219" width="52" height="62" rx="17" fill="#e2e8f0" stroke="${STRUCT}" stroke-width="2"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="88" y="178" font-size="10" font-weight="700" text-anchor="middle" fill="${INK}">the human</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="88" y="166" font-size="9" text-anchor="middle" fill="${TEALINK}">acts first, judges last</text>`)
  // the six act chips + the bus bracket
  const acts: [string, string][] = [
    ['a press', '→ a scan code'],
    ['a move', '→ counts'],
    ['a flick on glass', '→ a coordinate'],
    ['a scanned page', '→ a pixel grid'],
    ['a photon at the lens', '→ pixel values'],
    ['a pressure wave', '→ samples'],
  ]
  const chipX = 150, chipW = 156, chipH = 48
  acts.forEach((a, k) => {
    const y = 108 + k * 56
    p.push(`<rect x="${chipX}" y="${y - chipH / 2}" width="${chipW}" height="${chipH}" rx="7" fill="#e2e8f0" stroke="${STRUCT}" stroke-width="1.6"/>`)
    p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${chipX + chipW / 2}" y="${y - 4}" font-size="9.5" font-weight="700" text-anchor="middle" fill="${INK}">${a[0]}</text>`)
    p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${chipX + chipW / 2}" y="${y + 13}" font-size="9" font-weight="600" text-anchor="middle" fill="${MID}">${a[1]}</text>`)
    // tick from the bracket onto each chip
    p.push(`<line x1="132" y1="${y}" x2="${chipX - 2}" y2="${y}" stroke="${TICK}" stroke-width="1.4"/>`)
  })
  // the human's bus bracket up the act column
  p.push(`<line x1="132" y1="108" x2="132" y2="388" stroke="${TICK}" stroke-width="2"/>`)
  p.push(`<line x1="112" y1="248" x2="132" y2="248" stroke="${TICK}" stroke-width="2"/>`)
  // the input rail
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="326" y="78" font-size="9.5" font-weight="700" text-anchor="middle" fill="${INK}">the input unit — I</text>`)
  p.push(`<line x1="326" y1="92" x2="326" y2="400" stroke="${TICK}" stroke-width="1.8"/>`)
  acts.forEach((_, k) => {
    const y = 108 + k * 56
    p.push(`<line x1="${chipX + chipW + 2}" y1="${y}" x2="318" y2="${y}" stroke="${ACC}" stroke-width="2"/>` + tri(326, y, 1, 0, ACC))
  })
  // the machine
  p.push(`<line x1="326" y1="246" x2="356" y2="246" stroke="${ACC}" stroke-width="1.8"/>` + tri(363, 246, 1, 0, ACC))
  p.push(`<rect x="366" y="176" width="150" height="140" rx="10" fill="#e2e8f0" stroke="${STRUCT}" stroke-width="2"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="441" y="202" font-size="12" font-weight="800" text-anchor="middle" fill="${INK}">the machine</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="441" y="220" font-size="9.5" font-weight="700" text-anchor="middle" fill="${INK}">P — the processing beat</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="441" y="238" font-size="9" text-anchor="middle" fill="${TEALINK}">the stored program</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="441" y="251" font-size="9" text-anchor="middle" fill="${TEALINK}">runs the loop</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="441" y="272" font-size="9" font-weight="700" text-anchor="middle" fill="${MID}">numbers in — numbers out</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="441" y="292" font-size="9" text-anchor="middle" fill="${TEALINK}">S keeps the earned results</text>`)
  // the output rail
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="546" y="78" font-size="9.5" font-weight="700" text-anchor="middle" fill="${INK}">the output unit — O</text>`)
  p.push(`<line x1="546" y1="92" x2="546" y2="400" stroke="${TICK}" stroke-width="1.8"/>`)
  p.push(`<line x1="516" y1="246" x2="538" y2="246" stroke="${ACC}" stroke-width="1.8"/>` + tri(546, 246, 1, 0, ACC))
  // the three output families
  const fams: [string, string, string, string][] = [
    ['SCREENS', 'numbers become light', 'the eye receives', '2,073,600 lamps at 1080p'],
    ['PRINTERS', 'numbers become ink', 'the hand receives', 'six beats — pages exit warm'],
    ['SOUND', 'numbers become pressure', 'the ear receives', '44,100 × 16 × 2 b/s'],
  ]
  fams.forEach((f, k) => {
    const y = 144 + k * 104
    p.push(`<line x1="546" y1="${y}" x2="560" y2="${y}" stroke="${ACC}" stroke-width="2"/>` + tri(566, y, 1, 0, ACC))
    p.push(`<rect x="568" y="${y - 42}" width="158" height="86" rx="7" fill="#e2e8f0" stroke="${STRUCT}" stroke-width="1.6"/>`)
    p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="647" y="${y - 22}" font-size="10.5" font-weight="800" text-anchor="middle" fill="${INK}">${f[0]}</text>`)
    p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="647" y="${y - 6}" font-size="9" text-anchor="middle" fill="${TEALINK}">${f[1]}</text>`)
    p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="647" y="${y + 8}" font-size="9" text-anchor="middle" fill="${TEALINK}">${f[2]}</text>`)
    p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="647" y="${y + 26}" font-size="9" font-weight="700" text-anchor="middle" fill="${MID}">${f[3]}</text>`)
  })
  // the lesson tags
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="228" y="446" font-size="9" font-weight="700" text-anchor="middle" fill="${TEALINK}">lesson 2.1 — the input half</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="647" y="424" font-size="9" font-weight="700" text-anchor="middle" fill="${TEALINK}">lesson 2.2 — the output half</text>`)
  // the closing loop
  p.push(`<path d="M 441 316 L 441 470 L 88 470 L 88 296" fill="none" stroke="${ACC}" stroke-width="2" stroke-dasharray="7 5"/>` + tri(88, 290, 0, -1, ACC))
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="264" y="463" font-size="9" font-weight="600" text-anchor="middle" fill="${TEALINK}">the loop closes — the machine's output becomes the human's next act</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="500" font-size="9" text-anchor="middle" fill="${TEAL}">acts in as numbers · out as light, ink and pressure · quality wrapped around the whole loop</text>`)
  p.push(`</svg>`)
  return p.join('')
}

// ==================================================================
// BODY FIGURE 2 — the three seats and the thesis at the centre
// ==================================================================
function threeSeatsSvg(): string {
  // computed geometry: the quality band over both seats, the input seat left,
  // the output seat right, the thesis circle at the centre
  const W = 720
  const H = 440
  const STRUCT = '#2563eb', INK = '#1e293b', MID = '#64748b', TEAL = '#059669'
  const TEALINK = '#334155', TICK = '#d97706', ACC = '#7c3aed'
  const tri = (tipX: number, tipY: number, dx: number, dy: number, fill: string, size = 7): string => {
    const len = Math.hypot(dx, dy) || 1
    const ux = dx / len, uy = dy / len
    const px = -uy, py = ux
    const bx = tipX - ux * size, by = tipY - uy * size
    return `<path d="M ${tipX} ${tipY} L ${+(bx + px * size * 0.45).toFixed(1)} ${+(by + py * size * 0.45).toFixed(1)} L ${+(bx - px * size * 0.45).toFixed(1)} ${+(by - py * size * 0.45).toFixed(1)} Z" fill="${fill}"/>`
  }
  const p: string[] = []
  p.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The chapter's three seats as one drawing. A dashed quality band sits over everything, labelled the quality seat, lesson 2.3: visibility, feedback, mapping, affordance, consistency — Nielsen's heuristics of 1994 and WCAG 2.2 of 2023. The input seat of lesson 2.1 fills the left: physical act in, numbers out — press to scan code, move to counts, flick to coordinate, page to pixel grid, photon to pixel values, wave to samples; every device a transducer; QWERTY 1867 to the Simon 1994. The output seat of lesson 2.2 fills the right: numbers out as light, ink and pressure — the screen's 2,073,600 lamps, the printer's six beats with warm pages, the speaker's 1,411,200 bits per second; a transducer in reverse; the laser chain 1969 to 1985. At the centre, in an orange circle, the thesis: the best interface is the one you stop noticing — the chapter's honest close.">`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="22" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">the chapter's three seats — and the thesis at the centre</text>`)
  // the quality band
  p.push(`<rect x="30" y="44" width="660" height="58" rx="12" fill="#e2e8f0" stroke="${TEAL}" stroke-width="2" stroke-dasharray="7 5"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="66" font-size="11" font-weight="800" text-anchor="middle" fill="${TEALINK}">THE QUALITY SEAT — lesson 2.3 asks: how should the handshake feel?</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="86" font-size="9.5" text-anchor="middle" fill="${TEALINK}">visibility · feedback · mapping · affordance · consistency — Norman 1988, Nielsen 1994, WCAG 2.2 in 2023</text>`)
  // connectors band → seats and thesis
  p.push(`<line x1="140" y1="102" x2="140" y2="134" stroke="${TICK}" stroke-width="1.8" stroke-dasharray="4 3"/>` + tri(140, 140, 0, 1, TICK))
  p.push(`<line x1="580" y1="102" x2="580" y2="134" stroke="${TICK}" stroke-width="1.8" stroke-dasharray="4 3"/>` + tri(580, 140, 0, 1, TICK))
  p.push(`<line x1="360" y1="102" x2="360" y2="141" stroke="${TICK}" stroke-width="1.8" stroke-dasharray="4 3"/>` + tri(360, 147, 0, 1, TICK))
  // the input seat
  p.push(`<rect x="20" y="140" width="240" height="190" rx="12" fill="#e2e8f0" stroke="${STRUCT}" stroke-width="2"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="140" y="164" font-size="11" font-weight="800" text-anchor="middle" fill="${INK}">THE INPUT SEAT</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="140" y="180" font-size="9" text-anchor="middle" fill="${TEALINK}">lesson 2.1 — the human handshake</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="140" y="202" font-size="9.5" font-weight="700" text-anchor="middle" fill="${INK}">physical act in — numbers out</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="140" y="221" font-size="9" text-anchor="middle" fill="${MID}">press → scan code · move → counts</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="140" y="235" font-size="9" text-anchor="middle" fill="${MID}">flick → coordinate · page → grid</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="140" y="249" font-size="9" text-anchor="middle" fill="${MID}">photon → values · wave → samples</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="140" y="271" font-size="9.5" font-weight="700" text-anchor="middle" fill="${INK}">every device a transducer</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="140" y="290" font-size="9" text-anchor="middle" fill="${TEALINK}">QWERTY 1867 → the Simon 1994</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="140" y="307" font-size="9" text-anchor="middle" fill="${TEALINK}">the census: what the act becomes</text>`)
  // the output seat
  p.push(`<rect x="460" y="140" width="240" height="190" rx="12" fill="#e2e8f0" stroke="${STRUCT}" stroke-width="2"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="580" y="164" font-size="11" font-weight="800" text-anchor="middle" fill="${INK}">THE OUTPUT SEAT</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="580" y="180" font-size="9" text-anchor="middle" fill="${TEALINK}">lesson 2.2 — the machine's answer</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="580" y="202" font-size="9.5" font-weight="700" text-anchor="middle" fill="${INK}">numbers out — light, ink, pressure</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="580" y="221" font-size="9" text-anchor="middle" fill="${MID}">the screen: 2,073,600 lamps</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="580" y="235" font-size="9" text-anchor="middle" fill="${MID}">the printer: six beats, warm pages</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="580" y="249" font-size="9" text-anchor="middle" fill="${MID}">the speaker: 1,411,200 bits/s</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="580" y="271" font-size="9.5" font-weight="700" text-anchor="middle" fill="${INK}">a transducer in reverse</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="580" y="290" font-size="9" text-anchor="middle" fill="${TEALINK}">the laser chain 1969 → 1985</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="580" y="307" font-size="9" text-anchor="middle" fill="${TEALINK}">the census: what the numbers become</text>`)
  // the thesis circle
  p.push(`<circle cx="360" cy="235" r="88" fill="#e2e8f0" stroke="${ACC}" stroke-width="1.8"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="204" font-size="9.5" font-weight="700" text-anchor="middle" fill="${TEALINK}">the thesis</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="228" font-size="12" font-weight="800" text-anchor="middle" fill="${INK}">the best interface</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="245" font-size="12" font-weight="800" text-anchor="middle" fill="${INK}">is the one you</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="262" font-size="12" font-weight="800" text-anchor="middle" fill="${INK}">stop noticing</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="288" font-size="9" text-anchor="middle" fill="${TEALINK}">— the chapter's honest close</text>`)
  // double arrows between the seats and the thesis
  p.push(`<line x1="260" y1="235" x2="272" y2="235" stroke="${ACC}" stroke-width="2"/>` + tri(272, 235, 1, 0, ACC, 6) + tri(260, 235, -1, 0, ACC, 6))
  p.push(`<line x1="448" y1="235" x2="460" y2="235" stroke="${ACC}" stroke-width="2"/>` + tri(460, 235, 1, 0, ACC, 6) + tri(448, 235, -1, 0, ACC, 6))
  // the essay line
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="360" font-size="10" font-weight="700" text-anchor="middle" fill="${INK}">a device census alone makes a museum</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="378" font-size="10" text-anchor="middle" fill="${TEALINK}">the quality question turns the devices into a conversation</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="396" font-size="9" text-anchor="middle" fill="${TEAL}">— the essay the synthesis argues below</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="420" font-size="9" text-anchor="middle" fill="${MID}">the loop of the one map, re-seated: input left, output right, quality over both</text>`)
  p.push(`</svg>`)
  return p.join('')
}

// ==================================================================
// BODY FIGURE 3 — the chapter timeline: a 156-year rail, 1867 to 2023
// ==================================================================
function chapterRailSvg(): string {
  // computed geometry: x = 60 + (year - 1867) * 640 / 156 on a rail at y = 250
  const W = 760
  const H = 500
  const RAILY = 250
  const X0 = 60
  const SPAN = 640
  const x = (year: number) => X0 + ((year - 1867) * SPAN) / 156
  const STRUCT = '#2563eb', INK = '#1e293b', MID = '#64748b', TEAL = '#059669'
  const TEALINK = '#334155', TICK = '#d97706', ACC = '#7c3aed', FAINT = '#94a3b8'
  const p: string[] = []
  p.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The chapter's timeline: a 156-year rail from the QWERTY patent application of October 1867 to WCAG 2.2 of 5 October 2023, with x positions computed linearly from the years. Thirteen pinned witnesses ride the rail, alternating above and below: 1867 the QWERTY patent filed in October; 1878 the Remington No. 2; 1945 the Memex in July; 1963 Sketchpad; 1968 the Mother of All Demos on 9 December; 1973 the Xerox Alto with its 606 by 808 bitmap; 1981 the Xerox Star at 16,595 dollars; 1984 the Macintosh 128K at 2,495 dollars and the HP LaserJet; 1991 the Trojan Room coffee-pot webcam online; 1994 the IBM Simon with its 4.5-inch resistive touchscreen; 1999 WCAG 1.0 on 5 May; 2007 the capacitive multi-touch era opens; 2023 WCAG 2.2 on 5 October. Two span bars sit below the rail: the GUI decade, Alto 1973 to Mac 1984 equals 11 years; and the WCAG chain, 1999 to 2023 equals 24 years with gaps of 9, 10 and 5.">`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="20" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">the chapter's timeline — a 156-year rail, 1867 to 2023</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="36" font-size="9.5" text-anchor="middle" fill="${TEAL}">x positions computed linearly from the years; every witness banked in the lesson that earned it</text>`)
  // the rail
  p.push(`<line x1="40" y1="${RAILY}" x2="736" y2="${RAILY}" stroke="${STRUCT}" stroke-width="1.8"/>`)
  p.push(`<path d="M 744 ${RAILY} L 733 ${RAILY - 5} L 733 ${RAILY + 5} Z" fill="${STRUCT}"/>`)
  // decade ticks at 1900, 1950, 2000
  for (const yr of [1900, 1950, 2000]) {
    const tx = x(yr)
    p.push(`<line x1="${tx.toFixed(1)}" y1="${RAILY - 6}" x2="${tx.toFixed(1)}" y2="${RAILY + 6}" stroke="${FAINT}" stroke-width="1.6"/>`)
    p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${tx.toFixed(1)}" y="${RAILY + 20}" font-size="9" text-anchor="middle" fill="${TEAL}">${yr}</text>`)
  }
  // the milestone set: year, row (above A/B/C or below A/B), label lines
  type MS = { yr: number; row: 'A+' | 'B+' | 'C+' | 'A-' | 'B-'; lines: string[] }
  const MS: MS[] = [
    { yr: 1867, row: 'A+', lines: ['QWERTY patent', 'filed (October)'] },
    { yr: 1878, row: 'A-', lines: ['Remington No. 2'] },
    { yr: 1945, row: 'A+', lines: ['the Memex', '(The Atlantic, July)'] },
    { yr: 1963, row: 'A-', lines: ['Sketchpad'] },
    { yr: 1968, row: 'B+', lines: ['the Mother of', 'All Demos (9 Dec)'] },
    { yr: 1973, row: 'B-', lines: ['Xerox Alto', '606 × 808 px'] },
    { yr: 1981, row: 'C+', lines: ['Xerox Star', '16,595 dollars'] },
    { yr: 1984, row: 'A-', lines: ['Macintosh', '2,495 dollars', '+ HP LaserJet'] },
    { yr: 1991, row: 'B+', lines: ['Trojan Room', 'pot online'] },
    { yr: 1994, row: 'B-', lines: ['IBM Simon', '4.5-inch resistive'] },
    { yr: 1999, row: 'C+', lines: ['WCAG 1.0', '(5 May)'] },
    { yr: 2007, row: 'A-', lines: ['capacitive multi-', 'touch era opens'] },
    { yr: 2023, row: 'A+', lines: ['WCAG 2.2', '(5 October)'] },
  ]
  const rowY: Record<string, number> = { 'A+': 212, 'B+': 167, 'C+': 122, 'A-': 296, 'B-': 341 }
  const stemEnd: Record<string, number> = { 'A+': 216, 'B+': 171, 'C+': 126, 'A-': 292, 'B-': 337 }
  MS.forEach((m) => {
    const mx = x(m.yr)
    p.push(`<line x1="${mx.toFixed(1)}" y1="${m.row.endsWith('+') ? RAILY - 6 : RAILY + 6}" x2="${mx.toFixed(1)}" y2="${stemEnd[m.row]}" stroke="${TICK}" stroke-width="1.4"/>`)
    p.push(`<circle cx="${mx.toFixed(1)}" cy="${RAILY}" r="4.5" fill="${ACC}" stroke="${INK}" stroke-width="1.4"/>`)
    const base = rowY[m.row]
    const lh = 12
    const block = [String(m.yr), ...m.lines]
    block.forEach((ln, i) => {
      const ty = m.row.endsWith('+') ? base - (block.length - 1 - i) * lh : base + i * lh
      p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${mx.toFixed(1)}" y="${ty}" font-size="${i === 0 ? 10 : 9}" font-weight="${i === 0 ? 800 : 500}" text-anchor="middle" fill="${i === 0 ? INK : TEALINK}">${ln}</text>`)
    })
  })
  // the two span bars
  const guiX0 = x(1973), guiX1 = x(1984)
  p.push(`<rect x="${guiX0.toFixed(1)}" y="399" width="${(guiX1 - guiX0).toFixed(1)}" height="12" fill="#94a3b8" stroke="${TICK}" stroke-width="1.4"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(guiX1 + 8).toFixed(1)}" y="409" font-size="9" font-weight="600" fill="${INK}">the GUI decade: 1973 → 1984 = 11 years</text>`)
  const wcX0 = x(1999), wcX1 = x(2023)
  p.push(`<rect x="${wcX0.toFixed(1)}" y="431" width="${(wcX1 - wcX0).toFixed(1)}" height="12" fill="#e2e8f0" stroke="${TEAL}" stroke-width="1.4"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(wcX0 - 8).toFixed(1)}" y="436" font-size="9" font-weight="600" text-anchor="end" fill="${TEALINK}">the WCAG chain: 1999 → 2023 = 24 years</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(wcX0 - 8).toFixed(1)}" y="448" font-size="9" text-anchor="end" fill="${TEALINK}">gaps 9 · 10 · 5 years</text>`)
  // the footer
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="480" font-size="9.5" text-anchor="middle" fill="${TEAL}">thirteen pinned witnesses on one rail — the review only re-arranges them</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="494" font-size="9" text-anchor="middle" fill="${MID}">the typewriter era at the left, the GUI decade at the centre, the access era at the right</text>`)
  p.push(`</svg>`)
  return p.join('')
}

// ==================================================================
// SOLUTION FIGURE A — the census strip (1920 × 1080)
// ==================================================================
function censusStripSvg(): string {
  const VW = 660
  const VH = 132
  const y0 = 66
  const chipH = 46
  const x1 = 28, w1 = 96
  const x2 = 156
  const x3 = 188, w3 = 84
  const x4 = 300
  const x5 = 330, w5 = 190
  const p: string[] = []
  p.push(`<svg viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The census strip: a multiplication strip with a chip reading 1920, a times sign, a chip reading 1080, an equals sign, and the result chip reading 2,073,600 pixels — width times height, the law every grid obeys.">`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x1}" y="26" font-size="10" font-weight="600" fill="#059669">the census strip — width times height</text>`)
  p.push(`<rect x="${x1}" y="${y0 - chipH / 2}" width="${w1}" height="${chipH}" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x1 + w1 / 2}" y="${y0 + 5}" font-size="15" font-weight="700" text-anchor="middle" fill="#1e293b">1920</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x2}" y="${y0 + 5}" font-size="15" font-weight="700" text-anchor="middle" fill="#64748b">×</text>`)
  p.push(`<rect x="${x3}" y="${y0 - chipH / 2}" width="${w3}" height="${chipH}" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x3 + w3 / 2}" y="${y0 + 5}" font-size="15" font-weight="700" text-anchor="middle" fill="#1e293b">1080</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x4}" y="${y0 + 5}" font-size="15" font-weight="700" text-anchor="middle" fill="#64748b">=</text>`)
  p.push(`<rect x="${x5}" y="${y0 - chipH / 2}" width="${w5}" height="${chipH}" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x5 + w5 / 2}" y="${y0 + 5}" font-size="15" font-weight="700" text-anchor="middle" fill="#1e293b">2,073,600</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x1 + w1 / 2}" y="112" font-size="9" text-anchor="middle" fill="#334155">width in pixels</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x3 + w3 / 2}" y="112" font-size="9" text-anchor="middle" fill="#334155">height in pixels</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x5 + w5 / 2}" y="112" font-size="9" text-anchor="middle" fill="#334155">the pixel census</text>`)
  p.push(`</svg>`)
  return p.join('')
}

// ==================================================================
// SOLUTION FIGURE B — the ×4 areal law: one square inch, two densities
// ==================================================================
function dpiSquaresSvg(): string {
  const VW = 660
  const VH = 250
  const S = 140
  const p: string[] = []
  p.push(`<svg viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The ×4 areal law drawn: two schematic square inches side by side. The left square at 300 dots per inch carries a coarse grid and 90,000 dots; the right square at 600 dots per inch carries a grid twice as fine in each direction and 360,000 dots — exactly four times as many, because twice the linear density in both directions is two times two. An amber arrow between the squares is labelled double the linear density.">`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="330" y="20" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">the ×4 areal law: (2d)² = 4d²</text>`)
  // left square: 300 dpi, 7 divisions
  const LX = 60, LY = 56
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${LX + S / 2}" y="46" font-size="10" font-weight="700" text-anchor="middle" fill="#1e293b">one square inch at 300 dpi</text>`)
  p.push(`<rect x="${LX}" y="${LY}" width="${S}" height="${S}" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
  for (let i = 1; i < 7; i++) {
    p.push(`<line x1="${LX + (i * S) / 7}" y1="${LY}" x2="${LX + (i * S) / 7}" y2="${LY + S}" stroke="#94a3b8" stroke-width="1.2"/>`)
    p.push(`<line x1="${LX}" y1="${LY + (i * S) / 7}" x2="${LX + S}" y2="${LY + (i * S) / 7}" stroke="#94a3b8" stroke-width="1.2"/>`)
  }
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${LX + S / 2}" y="${LY + S + 24}" font-size="10" font-weight="700" text-anchor="middle" fill="#1e293b">300² = 90,000 dots</text>`)
  // the arrow between
  p.push(`<line x1="228" y1="126" x2="382" y2="126" stroke="#d97706" stroke-width="2"/>`)
  p.push(`<path d="M 392 126 L 380 120 L 380 132 Z" fill="#d97706"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="305" y="114" font-size="9" font-weight="600" text-anchor="middle" fill="#d97706">double the linear density</text>`)
  // right square: 600 dpi, 14 divisions
  const RX = 420, RY = 56
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${RX + S / 2}" y="46" font-size="10" font-weight="700" text-anchor="middle" fill="#1e293b">one square inch at 600 dpi</text>`)
  p.push(`<rect x="${RX}" y="${RY}" width="${S}" height="${S}" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
  for (let i = 1; i < 14; i++) {
    p.push(`<line x1="${RX + (i * S) / 14}" y1="${RY}" x2="${RX + (i * S) / 14}" y2="${RY + S}" stroke="#94a3b8" stroke-width="1.2"/>`)
    p.push(`<line x1="${RX}" y1="${RY + (i * S) / 14}" x2="${RX + S}" y2="${RY + (i * S) / 14}" stroke="#94a3b8" stroke-width="1.2"/>`)
  }
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${RX + S / 2}" y="${RY + S + 24}" font-size="10" font-weight="700" text-anchor="middle" fill="#1e293b">600² = 360,000 dots</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="330" y="244" font-size="9.5" text-anchor="middle" fill="#334155">twice the dots per inch in BOTH directions: 2 × 2 = 4 — the census is an area, and areas scale with the square</text>`)
  p.push(`</svg>`)
  return p.join('')
}

// ==================================================================
// SOLUTION FIGURE C — two Fitts indexes and the 2-bit gap
// ==================================================================
function fittsBarsSvg(): string {
  const VW = 680
  const VH = 240
  const SCALE = 40 // px per bit
  const b1 = 4.3219281 * SCALE
  const b2 = 6.3219281 * SCALE
  const p: string[] = []
  p.push(`<svg viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two Fitts indexes as horizontal bars, scaled at 40 pixels per bit. The first bar, for a 20 mm target at 200 mm distance where 2D over W equals 20, has length log2 of 20 equals 4.3219281 bits. The second bar, for a 10 mm target at 400 mm where 2D over W equals 80, has length log2 of 80 equals 6.3219281 bits. A red bracket marks the difference between the bars — exactly 2 bits, the saving of the icon redesign. A note states the one-bit law: double W or halve D and the index drops exactly 1 bit.">`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="340" y="20" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">two Fitts indexes — and the 2-bit gap</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="20" y="52" font-size="9.5" font-weight="600" fill="#334155">W = 20 mm, D = 200 mm</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="20" y="66" font-size="9" fill="#334155">2D/W = 400/20 = 20</text>`)
  p.push(`<rect x="150" y="42" width="${b1.toFixed(1)}" height="28" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(150 + b1 / 2).toFixed(1)}" y="60" font-size="9.5" font-weight="700" text-anchor="middle" fill="#1e293b">log2(20) = 4.3219281 bits</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="20" y="112" font-size="9.5" font-weight="600" fill="#334155">W = 10 mm, D = 400 mm</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="20" y="126" font-size="9" fill="#334155">2D/W = 800/10 = 80</text>`)
  p.push(`<rect x="150" y="102" width="${b2.toFixed(1)}" height="28" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(150 + b2 / 2).toFixed(1)}" y="120" font-size="9.5" font-weight="700" text-anchor="middle" fill="#1e293b">log2(80) = 6.3219281 bits</text>`)
  // the 2-bit bracket
  p.push(`<line x1="${(150 + b1).toFixed(1)}" y1="150" x2="${(150 + b2).toFixed(1)}" y2="150" stroke="#dc2626" stroke-width="2"/>`)
  p.push(`<line x1="${(150 + b1).toFixed(1)}" y1="144" x2="${(150 + b1).toFixed(1)}" y2="156" stroke="#dc2626" stroke-width="2"/>`)
  p.push(`<line x1="${(150 + b2).toFixed(1)}" y1="144" x2="${(150 + b2).toFixed(1)}" y2="156" stroke="#dc2626" stroke-width="2"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(150 + (b1 + b2) / 2).toFixed(1)}" y="170" font-size="9.5" font-weight="700" text-anchor="middle" fill="#dc2626">exactly 2 bits — the icon redesign's saving</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="150" y="200" font-size="9.5" font-weight="600" fill="#1e293b">the redesign: W 6 → 12 mm and D 240 → 120 mm takes 6.3219281 bits down to 4.3219281</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="150" y="218" font-size="9.5" fill="#334155">the one-bit law: double W, or halve D, and the index drops exactly 1 bit — two tricks, two bits</text>`)
  p.push(`</svg>`)
  return p.join('')
}

// ==================================================================
// SOLUTION FIGURE D — the price ladder as bars
// ==================================================================
function priceLadderSvg(): string {
  const VW = 680
  const VH = 230
  const X0 = 140
  const SCALE = 460 / 16595 // px per dollar
  const bars: [string, number, string][] = [
    ['Xerox Star · 27 Apr 1981', 16595, '16,595 dollars'],
    ['Apple Lisa · 19 Jan 1983', 9995, '9,995 dollars'],
    ['Macintosh 128K · 24 Jan 1984', 2495, '2,495 dollars'],
  ]
  const p: string[] = []
  p.push(`<svg viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The price ladder as three horizontal bars with length proportional to price. The Xerox Star of 27 April 1981 at 16,595 dollars is the longest bar; the Apple Lisa of 19 January 1983 at 9,995 dollars is about sixty percent as long; the Macintosh 128K of 24 January 1984 at 2,495 dollars is a short bar, 15.03 percent of the Star's length. Annotations give Star over Mac equals 6.65 times, Lisa over Mac equals 4.01 times, and the two drops: minus 39.77 percent from Star to Lisa, minus 75.04 percent from Lisa to Mac, separated by 370 days.">`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="340" y="20" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">the price ladder — three GUI machines, bar length ∝ price</text>`)
  bars.forEach((b, k) => {
    const y = 46 + k * 46
    const w = b[1] * SCALE
    p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="132" y="${y + 20}" font-size="9" font-weight="600" text-anchor="end" fill="#1e293b">${b[0]}</text>`)
    p.push(`<rect x="${X0}" y="${y}" width="${w.toFixed(1)}" height="30" rx="4" fill="${k === 2 ? '#94a3b8' : '#e2e8f0'}" stroke="#2563eb" stroke-width="1.8"/>`)
    p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(X0 + w + 8).toFixed(1)}" y="${y + 20}" font-size="9.5" font-weight="700" fill="#1e293b">${b[2]}</text>`)
  })
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="500" y="64" font-size="9" font-weight="700" fill="#334155">Star/Mac = 6.65×</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="500" y="110" font-size="9" font-weight="700" fill="#334155">Lisa/Mac = 4.01×</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="500" y="156" font-size="9" font-weight="700" fill="#334155">Mac = 15.03% of Star</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="94" font-size="9" font-weight="700" fill="#dc2626">−39.77%</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="300" y="140" font-size="9" font-weight="700" fill="#dc2626">−75.04%</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="340" y="204" font-size="9.5" text-anchor="middle" fill="#334155">Lisa → Mac fell 75.04% — and only 370 days separate the two machines</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="340" y="220" font-size="9" text-anchor="middle" fill="#059669">the GUI reached a family's budget in one leap, priced by the chapter's own arithmetic</text>`)
  p.push(`</svg>`)
  return p.join('')
}

const lesson2R: Lesson = {
  id: 'cf-unit-2-completion-review',
  number: '2.R',
  title: 'Unit 2 Completion Review',
  concepts: [
    'the chapter in one map: the interaction loop and its quality instincts',
    'input devices recap: the human handshake and its number streams',
    'output devices recap: screens, printers and sound, by their censuses',
    'usability recap: the GUI lineage, Fitts’s law and the design instincts',
    'the price ladder and the one-bit law, recomputed',
    'the chapter’s formula and vocabulary harvest',
    'the forward door: data representation as a first meeting',
  ],
  objectives: [
    'by the end you can draw the chapter’s one map again from memory — the human, the six input acts, the machine, the three output families, and the quality band wrapped around them all',
    'by the end you can say the chapter’s engine-pinned censuses out loud, cold: the pixel counts, the ×4 law, the CD bitrate, the Fitts indexes and the price ladder',
    'by the end you can sort any device you meet with the boundary question — which physical act it turns into numbers, and which number stream or human sense it serves',
    'by the end you can price a usability claim with honest arithmetic — a Fitts index, a price ratio, a WCAG date — instead of just an opinion',
    'by the end you can argue the chapter’s essay honestly: why the best interface is the one you stop noticing — and what that thesis costs',
  ],
  prerequisites: [
    'cf-input-devices-the-human-handshake',
    'cf-output-devices-screens-printers-and-sound',
    'cf-interacting-well-the-first-usability-instincts',
  ],
  sources: ['cs-cf-web-ground'],
  blocks: [
    // ---------- the opening ----------
    { kind: 'para', text: 'Two lessons ago, this chapter owned only halves. Lesson 2.1, ‘Input Devices: the Human Handshake’, stood on your side of the boundary — the fence between you and the machine — and watched your physical acts cross in as numbers. A press. A move. A flick. A page. A photon. A pressure wave. Lesson 2.2, ‘Output Devices: Screens, Printers and Sound’, stood on the machine’s side. It watched the finished numbers cross back out to you as light, ink and pressure. Two halves, one fence between them. And one question sat in the middle that neither half could answer alone: how should the handshake *feel*? Lesson 2.3, ‘Interacting Well: the First Usability Instincts’, shipping beside this review, asked exactly that — the QUALITY question. And it answered with the GUI lineage, Fitts’s law, and a set of design instincts old enough to be classics. So the chapter now owns three things. An input half. An output half. And a quality band wrapped around both. This review has two jobs. First, put the whole chapter back together into ONE map you can redraw from memory. Second, make you USE it — because a chapter’s content that cannot be used was never learned. Can you name the six input acts out loud already? Try it. Then read on. Every number below was engine-pinned before this prose was written; the recap is the chapter, restated at bench speed.' },

    // ---------- the one map ----------
    { kind: 'heading', text: 'The Chapter in One Map' },
    { kind: 'figure', caption: 'The chapter in one map: the interaction loop. The human stands centre-left. The six input acts of lesson 2.1 cross the input rail as number streams — a press → a scan code, a move → counts, a flick → a coordinate, a scanned page → a pixel grid, a photon → pixel values, a pressure wave → samples. The machine processes them under the stored program. The three output families of lesson 2.2 cross back out — screens give light, printers give ink, sound gives pressure. The loop closes along the bottom. And the usability instincts of lesson 2.3 wrap the whole loop as a labelled band — visibility, feedback, mapping, affordance, consistency.', svg: interactionLoopSvg() },
    { kind: 'para', text: 'Read the map the way it is drawn, outside in. The dashed band around everything is lesson 2.3’s gift: the *usability instincts*. Say them slowly, one by one. **Visibility** — the machine shows its state. **Feedback** — every act gets a prompt answer. **Mapping** — the controls look like their effects. **Affordance** — the device suggests its own use. **Consistency** — the same act works the same way everywhere. That is quality wrapped around the whole loop, not bolted on after it. Inside the band, at the centre-left, stands *the human* — acting first, judging last. Now watch the six arrows carry lesson 2.1’s acts across the input rail. A press becomes a *scan code*. A move becomes *counts*. A flick on glass becomes a *coordinate*. A scanned page becomes a *pixel grid*. A photon becomes *pixel values*. A pressure wave becomes *samples*. Six physical acts, six number streams, one conversion. The rail itself is the input unit, the I beat of chapter 1’s cycle. The machine’s box is the P beat, the stored program chewing numbers. And out through the output rail — the O beat — flow lesson 2.2’s three families: **screens**, turning numbers into light ($2{,}073{,}600$ lamps on a 1080p panel); **printers**, turning numbers into ink (the laser’s six beats, pages warm from the fuse); and **sound**, turning numbers into pressure ($44{,}100 \\times 16 \\times 2 = 1{,}411{,}200$ bits every second). And the loop closes along the bottom: what the machine shows becomes the human’s next act. That is exactly why the quality band cannot sit anywhere else but around the whole loop.' },
    { kind: 'callout', tone: 'definition', title: 'The interaction loop, defined once', text: 'The interaction loop is said to be the repeated crossing of the boundary between the human and the machine: the human’s physical acts cross in as numbers through the input unit, the machine processes them under the stored program, and the finished numbers cross back out through the output unit as light, ink or pressure — with the human’s judgement of that output becoming the next input act. In five-year-old words: you do something. The machine turns it into numbers and thinks about it. Then it shows you, prints you, or plays you the answer. And your judgement of that answer becomes your next move. Input, processing and output are not three separate devices. They are one circle. And the circle feels good or bad as ONE circle — never because of a single device sitting on it.' },

    // ---------- lesson 2.1 recap ----------
    { kind: 'heading', text: 'Lesson 2.1 Recap: the Input Handshake' },
    { kind: 'para', text: 'The first lesson asked how a press, a flick, a photon or a pressure wave becomes numbers a machine can chew. Its answer was a census: five input families, one conversion. Ready to walk it again? The *keyboard* is a position sensor. A switch closes under your finger. The controller sends out a *scan code* — a number naming the key’s position, never a letter. Then software (driver, layout, operating system) decides the letter. The layout in force is QWERTY, devised by Christopher Latham Sholes: its patent application was filed in October 1867, and the arrangement was popularized by the Remington No. 2 of 1878 — the first typewriter to carry a Shift key. The QWERTY letter census is small enough to own cold: $10 + 9 + 7 = 26$ letters on three rows, eight home keys (A S D F … J K L ;) with G and H sitting between them. And a typing rate prices the human side: 60 WPM at the five-character convention is $60 \\times 5 = 300$ characters per minute — a mere $5$ per second. The *pointing devices* are counters. An 800-CPI mouse slid two inches delivers $800 \\times 2 = 1600$ counts. The mouse’s own paper trail is pinned: patent US 3,541,541 applied for in 1967, received in 1970 — and first shown to the public on 9 December 1968, the ‘Mother of All Demos’. The *touchscreen* folds the boundary flat. Resistive screens read pressure; capacitive screens read the fingertip’s field. And the IBM Simon — released August 16, 1994, a 4.5-inch resistive touchscreen — is widely considered the first touchscreen phone. The *scanner* measures a page line by line, at a DPI you choose. A US Letter page at 300 DPI becomes $2550 \\times 3300 = 8{,}415{,}000$ pixels; at 600 DPI exactly four times more, $33{,}660{,}000$ — the ×4 law, derived once from $(2d)^{2} = 4d^{2}$. The *camera* grabs the whole grid at once: VGA $307{,}200$, 720p $921{,}600$, 1080p $2{,}073{,}600$ pixels. The genre’s founding witness is the Trojan Room coffee-pot webcam, online from 1991 and switched off 22 August 2001. Its light-measuring heart, the CCD, was invented in 1969 at Bell Labs by Willard Boyle and George E. Smith, and earned the 2009 Nobel Prize in Physics. And the *microphone* samples pressure $44{,}100$ times a second per channel — $88{,}200$ samples per second in stereo. Every row of the census sings the same one-line song: physical act in, numbers out. That is a *transducer* — the chapter’s name for the boundary worker that turns a physical act into numbers.' },
    { kind: 'table', caption: 'The lesson 2.1 harvest, one row per idea: the concept, its one-line essence, and the engine-pinned witness that proves it.', head: ['Concept', 'One-line essence', 'The engine-pinned witness'], rows: [
      ['Input device', 'Physical act in, numbers out across the boundary', 'Six acts → six number streams'],
      ['Scan code', 'The keyboard names a position, never a letter', 'PRESS → CODE → DRIVER → OS → ECHO'],
      ['QWERTY', 'Sholes’s layout; software decides the letters', 'Patent filed October 1867; Remington No. 2, 1878'],
      ['Home row', 'Eight resting keys for trained fingers', 'A S D F … J K L ; with G and H between'],
      ['Typing rate', 'Words per minute priced as characters per second', '60 WPM = 300 per minute = 5 per second'],
      ['Counts per inch', 'Motion reported as counts, never inches', '800 CPI × 2 inches = 1600 counts'],
      ['Touchscreens', 'Resistive reads pressure, capacitive reads field', 'IBM Simon, August 16, 1994, 4.5-inch resistive'],
      ['Scanner census', 'Width × height, each scaled by the DPI', '2550 × 3300 = 8,415,000 px at 300 DPI'],
      ['The ×4 law', 'Doubling the DPI quadruples the census', '33,660,000 px at 600 DPI — exactly 4×'],
      ['Camera grids', 'The same census law, grabbed all at once', '307,200 / 921,600 / 2,073,600 px'],
      ['Sampling', 'Pressure measured at regular tiny intervals', '44,100 per second per channel; 88,200 stereo'],
    ] },
    { kind: 'para', text: 'Here come three worked recaps, to keep the input half honest. Same rates. Same censuses. Same law. These are the very numbers the lesson’s engines pinned before any prose was declared done. Think of them as your warm-up laps.' },
    { kind: 'example', title: 'Recap Illustration: two input rates — the typing hand and the counting mouse.', steps: [
      'Take the typing law first: $R = \\mathrm{WPM} \\times 5 \\div 60$, with a steady typist at $60$ WPM.',
      'So, $60 \\times 5 = 300$ characters per minute, and $300 \\div 60 = 5$ characters per second. A human pace — one tiny letter every fifth of a second.',
      'Now, the mouse: an $800$-CPI sensor slid $2$ inches reports $800 \\times 2 = 1600$ counts. Counts to add — never inches to measure.',
      'Hence both rates are honest arithmetic: five characters a second going in, sixteen hundred counts a slide — and neither ever crosses the boundary in human units. Numbers only. That is the whole trick.',
    ] },
    { kind: 'example', title: 'Recap Illustration: the scanner’s census at two settings — the ×4 law on a US Letter page.', steps: [
      'Take the page: $8.5$ inches by $11$ inches, scanned at $300$ DPI.',
      'So, the linear counts: $8.5 \\times 300 = 2550$ columns and $11 \\times 300 = 3300$ rows, a census of $2550 \\times 3300 = 8{,}415{,}000$ pixels.',
      'Now, rescan at $600$ DPI: $5100 \\times 6600 = 33{,}660{,}000$ pixels.',
      'Hence $33{,}660{,}000 \\div 8{,}415{,}000 = 4$ exactly. That is the ×4 law: double the DPI, and each linear count doubles — and $2 \\times 2 = 4$.',
    ] },
    { kind: 'example', title: 'Recap Illustration: the camera ladder and the stereo stream — the input side’s two censuses.', steps: [
      'Take the resolution ladder: VGA $640 \\times 480 = 307{,}200$ pixels, 720p $1280 \\times 720 = 921{,}600$, 1080p $1920 \\times 1080 = 2{,}073{,}600$. And note: $921{,}600 \\div 307{,}200 = 3$ — exactly three VGA censuses per 720p frame.',
      'So, the microphone’s census: $44{,}100$ samples per second per channel at CD quality.',
      'Now, stereo runs two channels: $44{,}100 \\times 2 = 88{,}200$ samples every second.',
      'Hence the input half’s two great censuses: grids of pixels for light, streams of samples for sound — both priced by multiplication before the machine ever sees them.',
    ] },
    { kind: 'callout', tone: 'warn', title: 'The two cautions that carried 2.1', text: 'Two cautions travel with you from lesson 2.1. First: pixels are not detail. The ×4 law is honest arithmetic about sampling — never a promise about information. A blurry original rescanned at 600 DPI holds four times the pixels of blur. Just blur, four times over. Second: the division of labour is the census’s quiet law. The keyboard has no idea what language you type — scan codes in, letters decided in software. And OCR and speech recognition are software, not devices. Dumb sensor, clever software, all the way down. Both cautions travel forward. The first returns in chapter 3 as the representation question. The second returns every time a device seems to “understand”.' },
    // ---------- lesson 2.2 recap ----------
    { kind: 'heading', text: 'Lesson 2.2 Recap: the Output Half' },
    { kind: 'para', text: 'The second lesson crossed the boundary the other way — from the machine out to you — and found three households, one for each receiving sense. The *screen* turns numbers into light. The pixel is the atom: one cell, one colour at a time, out of a 24-bit palette of $2^{24} = 16{,}777{,}216$. The census is multiplication: $1920 \\times 1080 = 2{,}073{,}600$ lamps on a 1080p panel, exactly 16:9 because $16 \\times 1080 = 9 \\times 1920 = 17{,}280$. The honest cousin $1366 \\times 768$ holds $1{,}049{,}088$ pixels — and is “16:9” only after rounding the ideal $1365\\tfrac{1}{3}$ up. The panels come in families. LCD: shutters over a backlight (a “LED monitor” names the lamps behind the shutters). OLED: every pixel its own lamp. And the CRT, faded from desks and dated only qualitatively. Two numbers price a panel’s workload. The refresh rate: its frame budget $T = 1000/f$ ms gives $33.3$, $16.7$ and $6.9$ ms at 30, 60 and 144 Hz. And the pixel density, which is a division — the same $2{,}202.9$-pixel diagonal spreads to about 92 PPI on a 24-inch monitor and about 400 PPI on a 5.5-inch phone. The *printer* turns numbers into ink, and its census splits on mechanics. Impact: the dot matrix’s striking pins, the daisy wheel. Non-impact: the inkjet’s flung droplets, the laser’s fused toner. The impact branch survives wherever carbon-copy forms must print on every ply. The laser’s chain is pinned: Starkweather’s idea at Xerox in 1969, EARS at Xerox PARC in 1972, the IBM 3800 of 1976, the Xerox 9700 of 1977, the HP LaserJet of 1984 — the first laser printer intended for the mass market — and the Apple LaserWriter of 1985 carrying PostScript. And its page walks six beats — charge, write, develop, transfer, fuse, clean — which is why laser pages come out warm. Dot density is a square law: $300^{2} = 90{,}000$ dots per square inch and $600^{2} = 360{,}000$ — the ×4 law again, met from the output side. A 4 × 6-inch snapshot at 300 dpi carries $2{,}160{,}000$ dots, pleasingly close to the 1080p census. And speed is a division too: $60/20 = 3$ seconds per page at 20 ppm. And *sound* turns numbers into pressure through the DAC–amplifier–speaker pipeline, at the CD arithmetic the Red Book standard fixed in 1980: $44{,}100 \\times 16 \\times 2 = 1{,}411{,}200$ bits per second, or 1411.2 kbps — its Nyquist ceiling of $22{,}050$ Hz overtopping the ear’s roughly $20{,}000$ Hz with room to spare.' },
    { kind: 'table', caption: 'The lesson 2.2 harvest, one row per idea: the concept, its one-line essence, and the engine-pinned witness that proves it.', head: ['Concept', 'One-line essence', 'The engine-pinned witness'], rows: [
      ['Output device', 'Finished numbers out, re-presented to a sense', 'Light for the eye, ink for the hand, pressure for the ear'],
      ['Pixel census', 'Width times height, always by multiplication', '1920 × 1080 = 2,073,600; 1366 × 768 = 1,049,088'],
      ['Aspect check', '16h = 9w for an exact 16:9', '17,280 both ways; the cousin rounds up from 1365⅓'],
      ['Panel families', 'LCD shutters, OLED own lamps, CRT faded', '“LED monitor” names the backlight, not the grid'],
      ['Frame budget', 'T = 1000/f ms per frame', '33.3 / 16.7 / 6.9 ms at 30 / 60 / 144 Hz'],
      ['Pixel density', 'A division: diagonal pixels over diagonal inches', '≈ 92 PPI at 24 in; ≈ 400 PPI at 5.5 in'],
      ['Printer split', 'Impact strikes; non-impact flings or fuses', 'dot matrix, daisy wheel vs inkjet, laser'],
      ['Laser chain', 'Idea to mass market in fifteen years', '1969 → 1972 → 1976 → 1977 → 1984 → 1985'],
      ['Six beats', 'One page, one drum revolution', 'charge, write, develop, transfer, fuse, clean'],
      ['CD bitrate', 'Samples × bits × channels', '44,100 × 16 × 2 = 1,411,200 b/s; Red Book 1980'],
    ] },
    { kind: 'para', text: 'Three more worked recaps keep the output half honest. The census and its label. The two divisions. And the CD chain, rebuilt from its factors. Same warm-up laps — now from the other side of the fence.' },
    { kind: 'example', title: 'Recap Illustration: count the 1080p panel, then check its label — and its cousin’s.', steps: [
      'Take the census law: $N = W \\times H$ with $W = 1920$ and $H = 1080$.',
      'So, $1920 \\times 1080 = 2{,}073{,}600$ pixels — the same census the 1080p camera met from the input side.',
      'Now, the exactness check: $16 \\times 1080 = 17{,}280$ and $9 \\times 1920 = 17{,}280$, so 1080p is exactly 16:9.',
      'Hence the cousin: $1366 \\times 768 = 1{,}049{,}088$ pixels — but the ideal width for 768 is $1365\\tfrac{1}{3}$, so its “16:9” label is honest only after rounding up.',
    ] },
    { kind: 'example', title: 'Recap Illustration: the two divisions — the frame budget and the pixel density.', steps: [
      'Take the frame-budget law: $T = 1000/f$ ms.',
      'So, at 60 Hz: $1000/60 = 16.7$ ms per frame — and at 144 Hz only $6.9$ ms, the faster panel’s tighter deadline.',
      'Now, the density law: $P = \\sqrt{W^{2} + H^{2}}/d$, and the 1080p diagonal is $\\sqrt{1920^{2} + 1080^{2}} \\approx 2202.9$ pixels.',
      'Hence $2202.9 \\div 24 \\approx 92$ PPI on the monitor and $2202.9 \\div 5.5 \\approx 400$ PPI on the phone — the pixels did not shrink, the inches did.',
    ] },
    { kind: 'example', title: 'Recap Illustration: rebuild the CD bitrate from its three factors, and price the square inch of print.', steps: [
      'Take the three factors: $44{,}100$ samples per second, $16$ bits per sample, $2$ channels.',
      'So, the product: $44{,}100 \\times 16 \\times 2 = 1{,}411{,}200$ bits per second — 1411.2 kbps, the Red Book pair of 1980 at work.',
      'Now, the print side: one square inch at 300 dpi carries $300^{2} = 90{,}000$ dots, and at 600 dpi $360{,}000$.',
      'Hence both censuses close on the same law: multiply the factors, square them for area. One arithmetic, both halves of the handshake.',
    ] },
    { kind: 'callout', tone: 'insight', title: 'One arithmetic, both halves', text: 'The chapter’s quietest discovery: the boundary is symmetric. The two sides share their arithmetic. The scanner of 2.1 and the printer of 2.2 share the ×4 law, because both count samples per inch — and both square it for area. The camera and the screen share the 1080p census of 2,073,600, because what one gathers, the other re-presents. The microphone and the speaker share 44,100 and 16, because one digitizes what the other re-builds. And the discipline the symmetry teaches is the chapter’s own: check the label with arithmetic. The 1366 × 768 “16:9” survives only a rounded quotation mark. And “twice the dpi” is four times the dots — never twice as many.' },

    // ---------- lesson 2.3 recap ----------
    { kind: 'heading', text: 'Lesson 2.3 Recap: the First Usability Instincts' },
    { kind: 'para', text: 'The third lesson — shipping beside this review — asked the question the census could not ask. Not what the devices ARE. How the handshake should FEEL. Its answer has a lineage, and the lineage has pinned dates. The idea of a machine a human could leaf through is Bush’s Memex, in The Atlantic Monthly of July 1945. Sketchpad put direct manipulation on a screen in 1963. And the public proof was Engelbart’s session of 9 December 1968 — the same ‘Mother of All Demos’ that carried the mouse. The Xerox Alto, first machines 1 March 1973, ran a bitmap of $606 \\times 808 = 489{,}648$ pixels and WIMP — windows, icons, menus, pointer — but was never sold commercially. The Xerox Star 8010 (27 April 1981) put the GUI on sale at $16{,}595$. The Apple Lisa (unveiled 19 January 1983) asked $9{,}995$. And the Macintosh 128K (24 January 1984, $2{,}495$, launched with the ‘1984’ Super Bowl XVIII commercial of 22 January 1984) brought the GUI to a family’s budget — with Windows 1.0 following on 20 November 1985. The lesson’s theory is just as dated. Fitts’s law of 1954 prices a pointing task as $\\mathrm{ID} = \\log_{2}(2D/W)$ bits — $4.3219281$ bits for a 20 mm target at 200 mm, $6.3219281$ for a 10 mm target at 400 mm. And its one-bit law (doubling $W$ or halving $D$ subtracts exactly one bit) keeps the arithmetic honest: the icon redesign from $W = 6$ mm at $D = 240$ mm to $W = 12$ mm at $D = 120$ mm saves exactly $2$ bits. Norman’s design instincts of 1988 named the band — visibility, feedback, mapping, affordance, consistency. The phrase ‘user experience’ was coined at Apple in 1993. Nielsen’s ten heuristics arrived in 1994. The WCAG accessibility chain runs 1.0 on 5 May 1999, 2.0 on 11 December 2008, 2.1 on 5 June 2018, 2.2 on 5 October 2023 — gaps of 9, 10 and 5 years over a 24-year span. And the 20-20-20 rule of Dr Jeffrey Anshel (late 1990s) asks 20 seconds at 20 feet every 20 minutes — 24 breaks, 8 minutes, per 8-hour day. So the chapter’s quality question has numbers of its own: a price ladder to compute, an index in bits, a standard with dates. Usability is not decoration. It is measurable — and the review’s last arithmetic proves it.' },
    { kind: 'table', caption: 'The lesson 2.3 harvest, one row per idea — the instinct or witness, who pinned it, and the dated witness that proves it.', head: ['The instinct or witness', 'Who pinned it', 'The dated witness'], rows: [
      ['The idea of the personal machine', 'Bush’s Memex', 'The Atlantic Monthly, July 1945'],
      ['Direct manipulation on a screen', 'Sutherland’s Sketchpad', '1963'],
      ['The public proof', 'Engelbart’s session', '9 December 1968 — the Mother of All Demos'],
      ['The first GUI machine', 'Xerox Alto', '1 March 1973; 606 × 808 = 489,648 px; never sold'],
      ['The GUI goes on sale', 'Xerox Star 8010', '27 April 1981, at 16,595 dollars'],
      ['The price falls', 'Apple Lisa, then the Macintosh 128K', '19 January 1983 at 9,995; 24 January 1984 at 2,495'],
      ['The clone era opens', 'Windows 1.0', '20 November 1985'],
      ['Pointing priced in bits', 'Fitts’s law', '1954; ID = log2(2D/W); the one-bit law'],
      ['Design instincts named', 'Norman; UX coined; Nielsen', '1988; 1993 at Apple; ten heuristics, 1994'],
      ['Access as a standard', 'The WCAG chain', '1.0 in 1999 → 2.0 in 2008 → 2.1 in 2018 → 2.2 in 2023'],
      ['Rested eyes', 'Dr Jeffrey Anshel’s 20-20-20 rule', 'late 1990s; 24 breaks = 8 minutes a day'],
    ] },
    { kind: 'para', text: 'Three last worked recaps keep the quality half honest. The ladder. The index. The cadence. Each one recomputed from its own factors — because even feelings get arithmetic here.' },
    { kind: 'example', title: 'Recap Illustration: price the GUI ladder — Star to Lisa to Mac.', steps: [
      'Take the three pinned prices: $16{,}595$, $9{,}995$ and $2{,}495$ dollars.',
      'So, the Mac as a share of the Star: $2495 \\div 16{,}595 = 0.1503465$, that is $15.03\\%$ — about a seventh.',
      'Now, the ratios: $16{,}595 \\div 2495 = 6.65\\times$ (Star over Mac) and $9995 \\div 2495 = 4.01\\times$ (Lisa over Mac).',
      'Hence the drops: Star → Lisa fell $(16{,}595 - 9995) \\div 16{,}595 = 39.77\\%$, and Lisa → Mac fell $(9995 - 2495) \\div 9995 = 75.04\\%$ — inside just $370$ days.',
    ] },
    { kind: 'example', title: 'Recap Illustration: two Fitts indexes, and the one-bit law at work.', steps: [
      'Take the law: $\\mathrm{ID} = \\log_{2}(2D/W)$, with $D$ the distance and $W$ the target width.',
      'So, a $20$ mm target at $200$ mm: $2D/W = 400/20 = 20$, and $\\log_{2}20 = 4.3219281$ bits.',
      'Now, a $10$ mm target at $400$ mm: $2D/W = 800/10 = 80$, and $\\log_{2}80 = 6.3219281$ bits — smaller and farther costs more.',
      'Hence the one-bit law: doubling $W$ (or halving $D$) drops the index by exactly $1$ bit — so the icon redesign, which does both, saves exactly $2$ bits.',
    ] },
    { kind: 'example', title: 'Recap Illustration: the WCAG chain and the 20-20-20 workday.', steps: [
      'Take the WCAG dates as pinned: 1999, 2008, 2018, 2023.',
      'So, the gaps: $2008 - 1999 = 9$, $2018 - 2008 = 10$, $2023 - 2018 = 5$ — over a span of $2023 - 1999 = 24$ years.',
      'Now, the cadence: an 8-hour day is $480$ minutes, so a break every $20$ minutes gives $480 \\div 20 = 24$ breaks.',
      'Hence the cost: $24 \\times 20 = 480$ seconds $= 8$ minutes — the rule prices rested eyes at eight minutes a day.',
    ] },
    { kind: 'callout', tone: 'warn', title: 'Do not grade by era — grade by evidence', text: 'Two cautions close the quality recap. First: dates are witnesses, not merit badges. The resistive Simon of 1994 is not “worse” than a capacitive screen of 2007. One reads pressure, the other reads a field — and the honest test is a gloved hand. Second: a usability claim without arithmetic is only an opinion. “This button feels too small” becomes science only when you price it — $\\log_{2}(2D/W)$ bits, before and after the redesign. And accessibility becomes engineering only when it carries a standard and a date. The lesson’s whole method is that one move: instinct first, then measurement.' },
    // ---------- the synthesis ----------
    { kind: 'heading', text: 'The Synthesis: a Good Interface Disappears' },
    { kind: 'para', text: 'Put the three lessons side by side, and the chapter’s argument assembles itself. A device census alone — keyboard, mouse, scanner, camera, microphone; screen, printer, speaker — is a museum. Labels. Dates. Mechanisms. Nothing happening. The census still matters, because you cannot reason about what you cannot name — and the chapter has made you fluent in the naming: the six acts, the three families, the censuses that price them. But no list of devices ever told anyone why one machine felt good and another felt like work. The quality question is what turns the devices into a conversation. Visibility and feedback make the loop answer. Mapping and affordance make the controls guessable. Consistency makes the whole thing learnable once, instead of forever. Fitts’s law prices the pointing in bits. And the WCAG chain widens the circle of who is allowed into the conversation at all. Figure 2 re-seats the chapter that way: the input seat and the output seat facing each other, the quality band over both, and the thesis at the centre.' },
    { kind: 'figure', caption: 'The chapter’s three seats as one drawing. The input seat of lesson 2.1 — physical act in, numbers out: six acts, six number streams, every device a transducer. The output seat of lesson 2.2 — numbers out as light, ink and pressure: screens, printers, sound, a transducer in reverse. The two face each other, with the quality seat of lesson 2.3 banding both from above — visibility, feedback, mapping, affordance, consistency. And the thesis sits visible at the centre: the best interface is the one you stop noticing.', svg: threeSeatsSvg() },
    { kind: 'para', text: 'And the thesis deserves its honest close. The best interface is the one you stop noticing. Not because it is beautiful — though it may be. Because noticeability is the tax a bad design charges on every act. You notice the keyboard when the layout surprises you. You notice the screen when the frame budget is missed and the image stutters. You notice the printer only when it jams, or when a page arrives cold from a machine that should have fused it warm. Read the chapter’s whole census backwards, and it becomes a list of ways a device can disappear. The scan code so fast the letter seems to appear as you think it. The counts so fine the pointer seems to follow intention. The PPI so dense the mosaic merges. The sample rate so wide no audible tone escapes. Even the 20-20-20 rule is the body’s version of the same law — a rest cadence for a loop the eye was never built to run all day. And the honest note that keeps the thesis true: this chapter has only opened the question. The full study of the conversation — its methods, its measures, its experiments — belongs to the shelf’s book ‘Human-Computer Interaction’, exactly as the painting of pixels belongs to ‘Computer Graphics’. What the chapter owns is the census, the instincts, and the arithmetic to price a claim.' },
    { kind: 'callout', tone: 'insight', title: 'What the three seats share', text: 'Every seat on the loop is a conversion. The input seat converts acts to numbers. The output seat converts numbers to senses. And the quality seat converts opinions into measurements — a Fitts index in bits, a price ratio, a dated standard. That is the chapter’s method in one line: name the device, count the census, then price the claim. Carry the method forward. Chapter 3 asks what the number streams themselves are made of — and the method will hold there too.' },

    // ---------- the formula and vocabulary harvest ----------
    { kind: 'heading', text: 'The Formula and Vocabulary Harvest' },
    { kind: 'para', text: 'A chapter ends by packing the bag for the next trip. What goes in? The things you must know cold. The table below harvests the chapter’s formulas and dated facts into one place, restated once, each with its engine-pinned witness. And the vocabulary list beneath it names the ten words a reader must own after unit 2. Pick each row up. Say it out loud. Then put it in the bag.' },
    { kind: 'table', caption: 'The chapter’s formula and fact harvest, one row per law: the law or fact, its statement, and the engine-pinned witness that proves it.', head: ['The law or fact', 'Its statement', 'The engine-pinned witness'], rows: [
      ['The pixel census law', '$N = W \\times H$', '1920 × 1080 = 2,073,600; 1366 × 768 = 1,049,088'],
      ['The aspect check', '16h = 9w for an exact 16:9', '17,280 both ways; the cousin rounds up from 1365⅓'],
      ['The ×4 areal law', '$(2d)^{2} = 4d^{2}$', '8,415,000 → 33,660,000 px; 90,000 → 360,000 dots'],
      ['The typing-rate law', '$R = \\mathrm{WPM} \\times 5 \\div 60$', '60 WPM = 300 per minute = 5 per second'],
      ['The CPI counting law', '$C = \\mathrm{CPI} \\times \\text{inches}$', '800 CPI × 2 inches = 1600 counts'],
      ['The frame budget', '$T = 1000/f$ ms', '33.3 / 16.7 / 6.9 ms at 30 / 60 / 144 Hz'],
      ['The PPI law', '$P = \\sqrt{W^{2} + H^{2}} \\div d$', '2,202.9 px ÷ 24 ≈ 92; ÷ 5.5 ≈ 400'],
      ['The CD bitrate', '$44{,}100 \\times 16 \\times 2$', '1,411,200 b/s = 1411.2 kbps; Red Book 1980'],
      ['Fitts’s law', '$\\mathrm{ID} = \\log_{2}(2D/W)$', '4.3219281 bits at W = 20, D = 200; 6.3219281 at W = 10, D = 400'],
      ['The one-bit law', 'double $W$ or halve $D$: exactly $-1$ bit', 'the icon redesign saves exactly 2 bits'],
      ['The 20-20-20 cadence', 'every 20 minutes, 20 s at 20 feet', '24 breaks = 8 minutes per 8-hour day'],
      ['The price ladder', 'Mac = 15.03% of Star', 'Star/Mac 6.65×; Lisa/Mac 4.01×; drops 39.77%, 75.04%'],
      ['The WIMP census', 'windows, icons, menus, pointer', 'the Alto’s furniture, 1 March 1973'],
      ['The WCAG chain', '1.0 → 2.0 → 2.1 → 2.2', '1999 → 2008 → 2018 → 2023; gaps 9, 10, 5; span 24'],
    ] },
    { kind: 'para', text: 'And here are the ten vocabulary words a reader must own after unit 2 — one line each. Tick each one off as you read: do you own it yet?' },
    { kind: 'list', marker: 'roman', items: [
      'transducer — every device on the loop is one: a physical act in, numbers out, or the same conversion run in reverse;',
      'scan code — the keyboard’s position report; software, never the switch, decides the letter;',
      'counts per inch — the pointing device’s resolution: counts to add, never inches to measure;',
      'pixel — the atom of every screen and every scan: one cell, one colour at a time;',
      'aspect ratio — the grid’s shape, checked by arithmetic (16h = 9w), never by the label on the box;',
      'frame budget — the milliseconds one frame may take, 1000 divided by the refresh rate;',
      'toner — the laser’s dry ink, clinging to the written drum and fused warm into the page;',
      'sampling — the microphone’s digitizing beat, 44,100 measurements a second per channel;',
      'WIMP — windows, icons, menus, pointer: the GUI census every desktop inherits;',
      'affordance — what a control suggests you can do with it, the instinct that makes a device guessable.',
    ] },
    { kind: 'terms', items: [
      { term: 'Interaction loop', def: 'The interaction loop is the circle you and the machine run together: your acts cross in as numbers through the input unit, the finished numbers cross back out as light, ink or pressure, and your judgement of what came out becomes your next input act.' },
      { term: 'Transducer', def: 'A transducer is a device that converts a physical quantity into another form. An input device turns your physical act into numbers; an output device runs the same conversion in reverse.' },
      { term: 'Scan code', def: 'A scan code is the number a keyboard sends out when you press a key: it names the key’s position, and the letter is decided later, in software.' },
      { term: 'Counts per inch (CPI)', def: 'Counts per inch is a pointing device’s resolution — the number of motion reports it gives per inch of travel. Counts per inch times inches gives plain counts.' },
      { term: 'Pixel', def: 'A pixel is the smallest patch of light a screen can steer on its own — one cell of the grid, showing one colour at a time out of a 24-bit palette of 16,777,216.' },
      { term: 'Aspect ratio', def: 'The aspect ratio of a rectangle is its shape — width to height, written w:h. And you check exactness with arithmetic, 16h = 9w, never by trusting the label on the box.' },
      { term: 'Frame budget', def: 'The frame budget is the time one frame is allowed to take: 1000 divided by the refresh rate in hertz, measured in milliseconds.' },
      { term: 'Toner', def: 'Toner is the laser printer’s dry ink — a powder that clings to the written drum and is fused warm and permanent into the page by the heated roller of the fuse beat.' },
      { term: 'WIMP', def: 'WIMP names the graphical interface’s four furniture pieces — windows, icons, menus, pointer — carried by the Xerox Alto and inherited by every desktop since.' },
      { term: 'Fitts’s law', def: 'Fitts’s law (1954) prices a pointing task in bits: ID = log2(2D/W), the distance over the target width. Its one-bit corollary makes size and nearness exactly countable — double the width, save one bit.' },
      { term: 'Affordance', def: 'An affordance is what a control suggests you can do with it — the handle asks to be pulled, the button asks to be pressed — the instinct that makes a device guessable.' },
      { term: 'WCAG', def: 'The Web Content Accessibility Guidelines are the accessibility chain this chapter dates — 1.0 in 1999, 2.0 in 2008, 2.1 in 2018, 2.2 in October 2023 — and each step widens who the conversation includes.' },
    ] },
    { kind: 'figure', caption: 'The chapter’s timeline: a 156-year rail, running from the QWERTY patent application of October 1867 to WCAG 2.2 of 5 October 2023, with x positions computed linearly from the years. Thirteen pinned witnesses from all three lessons ride the rail. And two spans sit as bars beneath: the GUI decade (Alto 1973 → Mac 1984 = 11 years) and the WCAG chain (1999 → 2023 = 24 years, gaps 9 · 10 · 5).', svg: chapterRailSvg() },
    { kind: 'para', text: 'The timeline puts the chapter’s witnesses on one line, left to right — walk it like a picture on a wall. At the far left sits the typewriter era: Sholes’s QWERTY patent application of October 1867, then the Remington No. 2 of 1878 that popularized it. Input’s oldest witnesses — older than every electronic machine on the rail. The middle belongs to the GUI decade and its approaches: Bush’s Memex of July 1945, Sketchpad 1963, the Mother of All Demos on 9 December 1968, the Alto of 1 March 1973 (never sold, 489,648 pixels), the Star of 27 April 1981 at 16,595 dollars, and the Macintosh of 24 January 1984 at 2,495 — eleven years from Alto to Mac, thirty-nine from Memex to Mac. The laser chain rides the same stretch: Starkweather’s 1969 idea, and the HP LaserJet sharing the Mac’s year, 1984, with the LaserWriter following in 1985. And at the right sits the access era: the Simon of 1994, the capacitive multi-touch era of 2007, and the WCAG chain from 1999 to 2023 — twenty-four years in four steps. Every date on the rail was banked in the lesson that earned it. The review only re-arranges the witnesses, and draws the two spans as bars so the chapter’s reach is visible in one glance: one hundred fifty-six years from a patent application for arranging letters to a standard for including people.' },
    { kind: 'callout', tone: 'historical', title: 'The arc in one breath', text: 'Say it in one breath. From Sholes’s October 1867 patent application to WCAG 2.2’s 5 October 2023 is 156 years — and the chapter’s whole argument fits inside that span. First the acts were mechanized: the typewriter, the mouse. Then the outputs were electrified: the CCD’s 1969 strip, the laser’s 1969 idea. Then the conversation itself was designed: the GUI decade, 1973 to 1984. And finally it was opened to everyone: the WCAG chain, 1999 to 2023. The honest note that keeps the rail true: it is the chapter’s own witness list, nothing more. The review invents no dates — and that restraint is exactly what a review is for.' },

    // ---------- exam-style practice across the chapter ----------
    { kind: 'heading', text: 'Exam-Style Practice Across the Chapter' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner — the chapter’s typology, honestly labelled', text: 'This corner is honest about what exams ask. Banking and SSC computer-awareness papers, and school and board computer-science papers, draw on this chapter with a stable typology across all three lessons. Count the five shapes on your fingers. (i) Classify-the-device — which of a listed set is an input or an output device. (ii) The history chains — QWERTY (Sholes, October 1867, the Remington No. 2 of 1878), the mouse (1967 applied, 1970 received, demonstrated 9 December 1968), the laser printer (1969, 1972, 1976, 1977, 1984, 1985) and the GUI lineage (Memex 1945 to Windows 1.0 1985). (iii) Census arithmetic — pixel counts, the ×4 law, the CD bitrate, frame budgets. (iv) The impact-versus-non-impact split and the six beats. (v) The touchscreen physics — pressure versus field. The mixed sets below include items in exactly this style, labelled exam-style — original items in the examination idiom, not real past-paper questions.' },
    { kind: 'para', text: 'The sets below climb four rungs of a ladder. L1 begins. L2 consolidates. L3 advances. And L4 trains the examination idiom — every L4 item is exam-style, an original item in the examination idiom, not a real past-paper question. Every question spans at least one of the three lessons. Every solution is a worked chain. And the figures inside the solutions are the arithmetic, drawn.' },
    { kind: 'exercises', title: 'Exercises 2.R — the mixed bench across the chapter', sets: [
      { level: 'L1', questions: [
        { q: 'Sort each device with the boundary question, and name the number stream or the human sense it serves: (a) a keyboard; (b) a monitor; (c) a microphone; (d) an inkjet printer; (e) a trackball; (f) a speaker.', solution: [
          'Take the one question that sorts the whole census: does the device carry data INTO the machine, or carry finished numbers OUT to a human sense?',
          'So, (a) the keyboard sends scan codes in — input; (c) the microphone feeds samples in — input; (e) the trackball rolls counts in — input.',
          'Now, (b) the monitor shows light out — output; (d) the inkjet flings droplets of ink out — output; (f) the speaker pushes pressure waves out — output.',
          'Hence (a), (c) and (e) are input devices — scan codes, samples and counts crossing in; (b), (d) and (f) are output devices — light, ink and pressure crossing out.',
        ], answer: 'input: the keyboard (scan codes), the microphone (samples), the trackball (counts); output: the monitor (light for the eye), the inkjet printer (ink for the hand), the speaker (pressure for the ear).' },
        { q: 'Say the QWERTY census and the home row out loud: count the three letter rows, name the eight home keys, and price a steady typist at 60 WPM as a character rate.', solution: [
          'Take the three letter rows as printed: QWERTYUIOP, ASDFGHJKL and ZXCVBNM — $10$, $9$ and $7$ letters.',
          'Add them: $10 + 9 + 7 = 26$ letters, the whole English alphabet once each.',
          'Now, the home row: A S D F … J K L ; — eight home keys, with G and H sitting between them, unhomed.',
          'So, the rate: $60 \\text{ WPM} \\times 5 = 300$ characters per minute, and $300 \\div 60 = 5$ per second.',
          'Hence 26 letters, eight home keys, and a human pace of 5 characters every second — the honest size of a typing data rate.',
        ], answer: '10 + 9 + 7 = 26 letters; home keys A S D F … J K L ; (eight); 60 WPM = 300 characters per minute = 5 per second.' },
        { q: 'Count the pixels of a 1080p panel, check its 16:9 label with the aspect arithmetic, and give the census of the honest 1366 × 768 cousin.', solution: [
          'Take the census law: $N = W \\times H$, with $W = 1920$ and $H = 1080$.',
          'Multiply: $1920 \\times 1080 = 2{,}073{,}600$ pixels.',
          'Now, the exactness check: a grid is exactly 16:9 when $16h = 9w$ — here $16 \\times 1080 = 17{,}280$ and $9 \\times 1920 = 17{,}280$, so the label is exact.',
          'So, the honest cousin: $1366 \\times 768 = 1{,}049{,}088$ pixels — roughly half the 1080p census.',
          'Hence 1080p carries $2{,}073{,}600$ pixels, exactly 16:9, and the cousin carries $1{,}049{,}088$. Its label is honest only after rounding the ideal width $1365\\tfrac{1}{3}$ up to 1366 — as the strip below shows.',
        ], answer: '2,073,600 pixels, exactly 16:9 (17,280 both ways); the 1366 × 768 cousin holds 1,049,088 pixels.', figures: [
          { caption: 'The census strip: 1920 across times 1080 down equals 2,073,600 pixels — the one multiplication the whole chapter keeps meeting.', svg: censusStripSvg() },
        ] },
        { q: 'Name the five usability instincts wrapped around the interaction loop, and say in one line each what visibility and feedback ask of a machine.', solution: [
          'Take the band around the loop as lesson 2.3 drew it: visibility, feedback, mapping, affordance, consistency.',
          'So, visibility: the machine shows its state — you can see what it is doing and what it knows.',
          'Now, feedback: every act of yours gets a prompt, visible answer — the handshake answers as fast as it is crossed.',
          'Hence the five instincts are visibility, feedback, mapping, affordance and consistency — quality properties of the whole loop, never of any single device on it.',
        ], answer: 'visibility, feedback, mapping, affordance, consistency; visibility — the machine shows its state; feedback — every act gets a prompt answer.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Two input rates: (i) an 800-CPI mouse is slid 2 inches — how many counts does it report? (ii) the same slide on a 1600-CPI sensor — and what does the CPI doubling do to the count?', solution: [
          'Take the counting law: $C = \\mathrm{CPI} \\times \\text{inches}$.',
          'So, (i) $800 \\times 2 = 1600$ counts for the two-inch slide.',
          'Now, (ii) at 1600 CPI the same slide reports $1600 \\times 2 = 3200$ counts — the count tracks the sensor, not the desk.',
          'Hence 1600 counts at 800 CPI and 3200 at 1600 CPI: the machine never sees inches at all, only counts to add.',
        ], answer: '(i) 1600 counts; (ii) 3200 counts — doubling the CPI doubles the counts for the very same slide.' },
        { q: 'Compute the frame budget at 30 Hz, 60 Hz and 144 Hz, arrange the three budgets in order, and say why a faster panel means a tighter budget.', solution: [
          'Take the frame-budget law: $T = 1000/f$ milliseconds for a refresh rate $f$ in hertz.',
          'So, at 30 Hz: $1000/30 = 33.3$ ms per frame.',
          'Now, at 60 Hz: $1000/60 = 16.7$ ms; and at 144 Hz: $1000/144 = 6.9$ ms.',
          'Hence the budgets fall in order 33.3 ms, 16.7 ms, 6.9 ms — the same pie of 1000 milliseconds, sliced by more frames. And a frame that misses its budget shows up as a visible stutter.',
        ], answer: '33.3 ms at 30 Hz; 16.7 ms at 60 Hz; 6.9 ms at 144 Hz — decreasing, because more frames per second leave fewer milliseconds each.' },
        { q: 'One square inch of paper is printed at 300 dpi and again at 600 dpi. Count the dots in each, prove the factor between them, and state the law.', solution: [
          'Take the areal census law: $d$ dots per linear inch give $d^{2}$ dots per square inch.',
          'So, at 300 dpi: $300^{2} = 90{,}000$ dots.',
          'Now, at 600 dpi: $600^{2} = 360{,}000$ dots.',
          'And the factor: $360{,}000 \\div 90{,}000 = 4$ — exactly, because $(2d)^{2} = 4d^{2}$ whatever $d$ is, as the two squares below show.',
          'Hence 90,000 dots become 360,000 — the ×4 areal law, the same law the scanner met from the input side of the boundary.',
        ], answer: '90,000 dots at 300 dpi; 360,000 at 600 dpi — exactly 4×, since (2d)² = 4d².', figures: [
          { caption: 'The ×4 areal law drawn: one square inch at 300 dpi versus 600 dpi — twice the linear density in both directions, four times the dots.', svg: dpiSquaresSvg() },
        ] },
        { q: 'The 20-20-20 rule asks a break every 20 minutes: 20 seconds looking at something 20 feet away. Across an 8-hour working day, how many breaks is that, and how many minutes of work do they cost?', solution: [
          'Take the working day: $8$ hours is $8 \\times 60 = 480$ minutes.',
          'So, the breaks: one every 20 minutes gives $480 \\div 20 = 24$ breaks.',
          'Now, the cost: 24 breaks at 20 seconds each is $24 \\times 20 = 480$ seconds.',
          'Hence $480 \\div 60 = 8$ minutes — the rule prices rested eyes at eight minutes of an eight-hour day.',
        ], answer: '24 breaks, costing 8 minutes of the 480-minute day.' },
      ] },
      { level: 'L3', questions: [
        { q: 'A US Letter page (8.5 inches by 11 inches) is scanned at 300 DPI and rescanned at 600 DPI. Compute both pixel censuses and verify the ×4 law on the numbers.', solution: [
          'Take the 300-DPI scan: the width becomes $8.5 \\times 300 = 2550$ columns and the height $11 \\times 300 = 3300$ rows.',
          'So, the census: $2550 \\times 3300 = 8{,}415{,}000$ pixels.',
          'Now, the 600-DPI rescan: $8.5 \\times 600 = 5100$ and $11 \\times 600 = 6600$, so $5100 \\times 6600 = 33{,}660{,}000$ pixels.',
          'Hence $33{,}660{,}000 \\div 8{,}415{,}000 = 4$ exactly — the ×4 law, because doubling the DPI doubles each linear count and $2 \\times 2 = 4$.',
        ], answer: '8,415,000 pixels at 300 DPI; 33,660,000 at 600 DPI — exactly four times.' },
        { q: 'Build the CD’s bitrate chain from its three factors, convert it to kilobits per second, and state the Nyquist ceiling that justifies the 44,100 rate.', solution: [
          'Take the three factors: $44{,}100$ samples per second, $16$ bits per sample, $2$ channels for stereo.',
          'So, the product: $44{,}100 \\times 16 \\times 2 = 1{,}411{,}200$ bits per second.',
          'Now, in kilobits: $1{,}411{,}200 \\div 1000 = 1411.2$ kbps.',
          'And the ceiling: the Nyquist law halves the rate — $44{,}100 \\div 2 = 22{,}050$ Hz — which overtops the ear’s roughly $20{,}000$ Hz ceiling with room to spare.',
          'Hence 1,411,200 bits per second, or 1411.2 kbps, fixed by the Red Book standard of 1980 — the margin, not the mystique, is the reason for the number.',
        ], answer: '1,411,200 bits per second = 1411.2 kbps; the Nyquist ceiling is 22,050 Hz, above hearing’s roughly 20,000 Hz.' },
        { q: 'Fitts’s law prices a pointing task as ID = log2(2D/W) bits. (i) Compute the index for a 20 mm target at a distance of 200 mm. (ii) Compute it for a 10 mm target at 400 mm. (iii) A phone icon is redesigned from W = 6 mm at D = 240 mm to W = 12 mm at D = 120 mm — how many bits are saved?', solution: [
          'Take the law: $\\mathrm{ID} = \\log_{2}(2D/W)$, with $D$ the distance and $W$ the target width.',
          'So, (i) $2D/W = 400/20 = 20$, and $\\log_{2}20 = 4.3219281$ bits.',
          'Now, (ii) $2D/W = 800/10 = 80$, and $\\log_{2}80 = 6.3219281$ bits — the smaller, farther target costs more.',
          'So, (iii) the old icon: $2D/W = 480/6 = 80$, giving $6.3219281$ bits; the new: $2D/W = 240/12 = 20$, giving $4.3219281$ bits.',
          'Hence the redesign saves $6.3219281 - 4.3219281 = 2$ bits exactly — doubling $W$ and halving $D$ take off one bit each, the one-bit law twice over, as the bars below show.',
        ], answer: '(i) 4.3219281 bits; (ii) 6.3219281 bits; (iii) exactly 2 bits saved.', figures: [
          { caption: 'Two Fitts indexes as bars, 40 pixels per bit: log2(20) = 4.3219281 bits against log2(80) = 6.3219281 bits — and the red bracket of exactly 2 bits the icon redesign closes.', svg: fittsBarsSvg() },
        ] },
        { q: 'A 24-inch monitor and a 5.5-inch phone show the same 1920 × 1080 grid. Compute the diagonal pixel count once, then the PPI of each screen, and state the law the pair illustrates.', solution: [
          'Take the diagonal in pixels: Pythagoras on the grid, $\\sqrt{1920^{2} + 1080^{2}} \\approx 2202.9$ pixels. The same count on every 1080p panel, however it is held.',
          'So, the monitor: $2202.9 \\div 24 \\approx 91.79$, about 92 pixels per inch.',
          'Now, the phone: $2202.9 \\div 5.5 \\approx 400.5$, about 400 pixels per inch — the same census in a different cabinet.',
          'Hence pixel density is a division, not a property of the pixels: the pixels did not shrink, the inches did.',
        ], answer: 'diagonal ≈ 2,202.9 px; about 92 PPI on the 24-inch monitor and about 400 PPI on the 5.5-inch phone — density is a division.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Exam-style MCQ chain (original items in the bank/SSC computer-awareness idiom — not a real past paper): (i) which of these is an input device — a plotter, a trackball, a line printer, a visual display unit? (ii) the dot matrix printer belongs to which family? (iii) the first public demonstration of the computer mouse took place on — 9 December 1968; August 16, 1994; October 1867; 1970. (iv) the first laser printer intended for the mass market was — the Xerox 9700, the IBM 3800, the HP LaserJet, the Apple LaserWriter.', solution: [
          'Take (i) against the boundary question: only the trackball rolls counts INTO the machine — the plotter, the line printer and the visual display unit all hand results out.',
          'So, (ii): the dot matrix’s pins strike an inked ribbon — the impact family, the branch that still prints multi-part carbon forms legibly on every ply.',
          'Now, (iii): the demonstration was 9 December 1968, the ‘Mother of All Demos’ — August 16, 1994 is the IBM Simon’s date, October 1867 the QWERTY patent application, and 1970 the mouse patent’s grant year.',
          'So, (iv): the HP LaserJet of 1984 was the first laser printer intended for mass-market sales — the Xerox 9700 of 1977 and the IBM 3800 of 1976 were institutional machines, and the Apple LaserWriter followed in 1985 carrying PostScript.',
          'Hence (i) the trackball; (ii) the impact family; (iii) 9 December 1968; (iv) the HP LaserJet.',
        ], answer: '(i) the trackball; (ii) the impact family; (iii) 9 December 1968; (iv) the HP LaserJet, 1984.' },
        { q: 'Exam-style (an original item in the examination idiom, not a real past paper): the GUI price ladder runs Xerox Star 16,595 dollars (27 April 1981) → Apple Lisa 9,995 dollars (19 January 1983) → Macintosh 128K 2,495 dollars (24 January 1984). Compute (i) the Mac’s price as a percentage of the Star’s; (ii) the Star/Mac and Lisa/Mac ratios; (iii) the two percentage drops.', solution: [
          'Take the three prices as pinned: $16{,}595$, $9{,}995$ and $2{,}495$ dollars.',
          'So, (i) $2495 \\div 16{,}595 = 0.1503465$, that is $15.03\\%$ — the Mac cost about a seventh of the Star.',
          'Now, (ii) the ratios: $16{,}595 \\div 2495 = 6.65\\times$ (Star over Mac) and $9995 \\div 2495 = 4.01\\times$ (Lisa over Mac).',
          'So, (iii) the drops: Star → Lisa, $(16{,}595 - 9995) \\div 16{,}595 = 39.77\\%$; Lisa → Mac, $(9995 - 2495) \\div 9995 = 75.04\\%$.',
          'Hence 15.03%, ratios of 6.65× and 4.01×, drops of 39.77% and then 75.04% — the GUI fell from an institution’s budget to a family’s in two steps, the second only 370 days after the first, as the bars below show.',
        ], answer: '15.03%; Star/Mac 6.65× and Lisa/Mac 4.01×; drops 39.77% (Star→Lisa) and 75.04% (Lisa→Mac).', figures: [
          { caption: 'The price ladder as bars, length proportional to price: 16,595 → 9,995 → 2,495 dollars — the Mac is 15.03% of the Star, and the Lisa→Mac drop is 75.04%.', svg: priceLadderSvg() },
        ] },
        { q: 'Exam-style (an original item in the examination idiom, not a real past paper): arrange the GUI lineage in order and price three of its spans — Bush’s Memex (The Atlantic Monthly, July 1945), Sketchpad (1963), the Mother of All Demos (9 December 1968), the Xerox Alto (first machines 1 March 1973), the Xerox Star 8010 (27 April 1981), the Apple Lisa (19 January 1983), the Macintosh 128K (24 January 1984), Windows 1.0 (20 November 1985).', solution: [
          'Take the eight witnesses and read their dates in one pass: 1945, 1963, 1968, 1973, 1981, 1983, 1984, 1985 — the order is already the list’s order.',
          'So, the first span: Bush’s Memex to the Mac is $1984 - 1945 = 39$ years — the idea waited four decades for a family’s budget.',
          'Now, the GUI decade: the Alto (1973) to the Mac (1984) is $11$ years — from a machine never sold commercially to one launched with the ‘1984’ Super Bowl commercial.',
          'And the last gap: the Lisa (19 January 1983) to the Mac (24 January 1984) is $370$ days — the price fell 75.04% inside a single year.',
          'Hence Memex → Sketchpad → the demo → the Alto → the Star → the Lisa → the Mac → Windows 1.0; spans of 39 years, 11 years and 370 days.',
        ], answer: 'Memex 1945 → Sketchpad 1963 → the 1968 demo → the Alto 1973 → the Star 1981 → the Lisa 1983 → the Mac 1984 → Windows 1.0 1985; Bush→Mac 39 years, Alto→Mac 11 years, Lisa→Mac 370 days.' },
      ] },
    ] },
    // ---------- the quiz ----------
    { kind: 'quiz', title: 'Check yourself — the chapter in five questions', items: [
      { q: 'A keypress, a mouse slide and a spoken word all cross the input boundary. What does the machine actually receive?', options: ['light, ink and pressure waves', 'characters, inches and decibels', 'a scan code, counts and samples — numbers', 'pixels on the output grid'], answer: 2, explain: 'Option 3 carries the handshake’s cargo. The press becomes a scan code. The slide becomes counts — $800 \\times 2 = 1600$ of them at 800 CPI. And the word becomes samples, $44{,}100$ per second per channel. Option 1 lists the OUTPUT families — light, ink and pressure cross back out, the wrong way across the boundary. Option 2 names human units, and the machine receives none of them: the driver turns scan codes into characters afterwards, and inches and decibels never cross at all. Option 4 confuses input with the screen’s output grid — a pixel census like $1920 \\times 1080 = 2{,}073{,}600$ belongs to the display.' },
      { q: 'A widely sold laptop grid of 1366 × 768 pixels holds —', options: ['2,073,600 pixels', '1,049,088 pixels', '1,411,200 pixels', '16,777,216 pixels'], answer: 1, explain: 'Option 2 is the census: $1366 \\times 768 = 1{,}049{,}088$ pixels, roughly half the 1080p census — and “16:9” only after rounding the ideal width $1365\\tfrac{1}{3}$ up. Option 1’s 2,073,600 is the 1080p census ($1920 \\times 1080$) — the cousin’s exact neighbour on the ladder. Option 3’s 1,411,200 is the CD’s bitrate in bits per second — a sound quantity, not a screen one. And Option 4’s 16,777,216 is the 24-bit colour census of ONE pixel — the powers-of-two ladder, climbed in the wrong unit.' },
      { q: 'One second of CD-quality stereo audio costs —', options: ['44,100 bits', '88,200 bits', '16,777,216 bits', '1,411,200 bits'], answer: 3, explain: 'Option 4 is the bitrate law: $44{,}100 \\times 16 \\times 2 = 1{,}411{,}200$ bits per second (1411.2 kbps), the pair of numbers the Red Book standard fixed in 1980. Option 1’s 44,100 counts only the samples of ONE channel — the rate, not the cost, and without the 16 bits each. Option 2’s 88,200 counts the stereo SAMPLES per second ($44{,}100 \\times 2$) but forgets that each sample carries 16 bits. Option 3’s 16,777,216 is the 24-bit colour census — the scanner’s and screen’s ladder, not sound’s.' },
      { q: 'The laser printer’s six beats, in their true order, are —', options: ['charge, write, develop, transfer, fuse, clean', 'write, charge, develop, fuse, transfer, clean', 'charge, develop, write, transfer, clean, fuse', 'clean, charge, write, develop, transfer, fuse'], answer: 0, explain: 'Option 1 walks the ring: the drum is CHARGED, the laser WRITES the page as lifted charge, toner DEVELOPS where the light wrote, the pattern TRANSFERS to the paper, heat FUSES it (why laser pages come out warm), and the drum is CLEANED for the next page. Option 2 writes before the drum is charged — there is no charge pattern to lift yet. Option 3 develops before the laser has written — the toner would have no pattern to cling to. Option 4 begins with cleaning, the beat that ENDS a page; the cycle is a ring, but its named start is the charge.' },
      { q: 'In Fitts’s law ID = log2(2D/W), doubling the target’s width W —', options: ['doubles the index', 'adds exactly 2 bits', 'subtracts exactly 1 bit — the one-bit law', 'leaves the index unchanged'], answer: 2, explain: 'Option 3 is the one-bit law: doubling $W$ halves the ratio $2D/W$, and the logarithm of a halved number drops by exactly $1$ — so the task gets exactly one bit cheaper ($\\log_{2}20 = 4.3219281$ against $\\log_{2}10 = 3.3219281$). Option 1 confuses the logarithm with its argument — the index moves by bits, never by factors. Option 2 overstates: two bits come off only when $W$ doubles AND $D$ halves together, which is the icon redesign’s trick. Option 4 forgets that $W$ sits inside the logarithm — target size is precisely what the law prices.' },
    ] },

    // ---------- the forward door ----------
    { kind: 'heading', text: 'The Forward Door' },
    { kind: 'para', text: 'Which door opens next? Chapter 3, ‘Data Representation: a First Meeting’, asks the question this chapter has been circling without naming. What IS a number stream — that a press can become one and a lamp can obey one? The answer starts with bits: why two little symbols can carry everything. Then the binary language. The numbering systems census — binary, octal and hexadecimal, with the conversion craft. Codes — ASCII, Unicode and BCD. The honest SI ladder from the bit upward. And text, images and sound as bits, with compression as the packing question — lossless versus lossy, and what images and audio actually give up. And look: you have already met the doorstep from both sides of the boundary. The scanner’s 24-bit colour census ($2^{24} = 16{,}777{,}216$ values). The 16-bit sample’s $65{,}536$ levels. The $2^{n}$ ladder of chapter 1 that priced them all. Chapter 3 builds the theory those censuses stand on — before handing the full number-systems depth to ‘Arithmetic and Number Systems’ and the gate-level view to ‘Digital Logic Design’. So look at what you now hold. The handshake is mapped. Its censuses are counted. Its quality has instincts, dates and arithmetic. The word *interact* has earned its width. Carry the loop whole into chapter 3, where the numbers themselves finally get introduced.' },
  ],
}


