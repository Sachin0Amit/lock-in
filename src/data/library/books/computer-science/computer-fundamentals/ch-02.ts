import type { Chapter, Lesson } from '../../../types'

/**
 * Computer Fundamentals — chapter 2 "Interacting with Your Computer"
 * (opened by the CS RUN 3 SWARM, 2026-11-23, and CLOSED COMPLETE by the
 * CS RUN 4 SWARM, 2026-11-24 — the whole-chapter cadence, owner
 * directive 2026-11-24): 2.1 'Input Devices: the Human Handshake' (the
 * cf21 agent) + 2.2 'Output Devices: Screens, Printers and Sound' (the
 * cf22 agent) by CS RUN 3's two parallel agents; the closing pair by
 * CS RUN 4's two parallel agents — 2.3 'Interacting Well: the First
 * Usability Instincts' (the cf23 agent) and the 2.R 'Unit 2 Completion
 * Review' (the cf2R agent) — each with its verify-first engine section
 * grown green BEFORE its prose (the part verifiers 52 + 58 + 70 + 75
 * checks); the orchestrator assembled, gated and shipped this file. The
 * chapter stands COMPLETE at four lessons; CS RUN 5 opens chapter 3.
 *
 * PROVENANCE: the Drive holds NO Computer Fundamentals source (the honest
 * note in docs/research/CS_TOC_SURVEY.md) — ground = the sanctioned
 * internet fallback: the web-checked canonical arcs banked at planning
 * (citation key `cs-cf-web-ground`, docs/project/SOURCE_LOG.md: the
 * Norton 'Introduction to Computers' ch.2 arc + this run's 2026-11-23
 * web verification of every pinned date/number) + the book's research
 * comment. STUDY-NEVER-REPRODUCE absolute: every roster, family, figure,
 * Illustration, quiz item and exercise is OUR OWN, engine-pinned in
 * scripts/verify-cs-book2-ch02.ts.
 */

// ------------------------------------------------------------------
// lesson 2.1 — authored by the CS RUN 3 swarm (the cf21 agent), integrated verbatim
// ------------------------------------------------------------------
// Input Devices: the Human Handshake — the INPUT half of the human-machine
// handshake: how a press, a flick, a photon and a pressure wave become
// numbers a machine can chew. All pinned numbers are verified green by
// temporary-references/v-cf21.ts (52/52) before this prose was written.

// ------------------------------------------------------------------
// BODY FIGURE 1 — the handshake map (human acts -> input unit -> numbers)
// ------------------------------------------------------------------
function in21HandshakeSvg(): string {
  // Six human acts on the left; the input-unit rail across the middle;
  // one machine box on the right listing the six number streams.
  const W = 720
  const M = 16
  const acts: { act: string; num: string }[] = [
    { act: 'a press', num: 'scan code' },
    { act: 'a move', num: 'counts' },
    { act: 'a flick', num: 'coordinate' },
    { act: 'a scanned page', num: 'pixel grid' },
    { act: 'a photon', num: 'pixel values' },
    { act: 'a pressure wave', num: 'samples' },
  ]
  const boxH = 46
  const gap = 26
  const headY = 44
  const topY = headY + 28
  const span = acts.length * boxH + (acts.length - 1) * gap
  const H = topY + span + M + 8
  const leftW = 170
  const leftX = M
  const railX = 252
  const railW = 46
  const rightX = 462
  const rightW = W - M - rightX
  const arrowX1 = leftX + leftW + 6
  const labelX = railX + railW + (rightX - railX - railW) / 2
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The human handshake map of input devices. On the left, six labelled boxes for human acts: a press, a move, a flick, a scanned page, a photon, a pressure wave. A vertical rail in the middle is labelled the input unit, the cycle’s first beat. Six orange arrows cross the rail into one large green box on the right labelled numbers the machine can chew; the arrows are labelled scan code, counts, coordinate, pixel grid, pixel values and samples, and the right box lists the same six number streams. Every physical act becomes a number stream at the boundary.">`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${leftX + leftW / 2}" y="${headY}" text-anchor="middle" font-size="11" letter-spacing="2" font-weight="bold" fill="#059669">HUMAN ACTS</text>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rightX + rightW / 2}" y="${headY}" text-anchor="middle" font-size="11" letter-spacing="2" font-weight="bold" fill="#059669">MACHINE NUMBERS</text>`)
  // the machine box (drawn first — the arrows land on its left border)
  s.push(`<rect x="${rightX}" y="${topY - 14}" width="${rightW}" height="${span + 28}" rx="14" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rightX + rightW / 2}" y="${topY + 6}" text-anchor="middle" font-size="15" font-weight="bold" fill="#1e293b">numbers the machine</text>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rightX + rightW / 2}" y="${topY + 26}" text-anchor="middle" font-size="15" font-weight="bold" fill="#1e293b">can chew</text>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rightX + rightW / 2}" y="${topY + 44}" text-anchor="middle" font-size="9.5" fill="#059669">one number stream per act</text>`)
  const listTop = topY + 62
  const listStep = (span - 66) / acts.length
  acts.forEach((a, k) => {
    const ry = listTop + k * listStep
    s.push(`<rect x="${rightX + 26}" y="${ry - 8}" width="9" height="9" fill="#2563eb"/>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rightX + 44}" y="${ry}" font-size="10.5" fill="#334155">${a.num}</text>`)
  })
  // the six act boxes + crossing arrows (each arrowhead tip lands ON the machine box border)
  acts.forEach((a, k) => {
    const by = topY + k * (boxH + gap)
    const y = by + boxH / 2
    s.push(`<line x1="${arrowX1}" y1="${y}" x2="${rightX - 12}" y2="${y}" stroke="#d97706" stroke-width="2"/>`)
    s.push(`<polygon points="${rightX},${y} ${rightX - 12},${y - 5.5} ${rightX - 12},${y + 5.5}" fill="#d97706"/>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${labelX}" y="${y - 7}" text-anchor="middle" font-size="10.5" fill="#334155">${a.num}</text>`)
    s.push(`<rect x="${leftX}" y="${by}" width="${leftW}" height="${boxH}" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${leftX + leftW / 2}" y="${by + boxH / 2 + 4.5}" text-anchor="middle" font-size="13" fill="#1e293b">${a.act}</text>`)
  })
  // the boundary rail, drawn LAST so its opaque band rides OVER the arrows (they pass behind the
  // rail, emerging on both sides) and the rotated label keeps clear air (the VLM-audit fix: the
  // label used to sit in the arrows' path — four arrow lines crossed the glyphs)
  s.push(`<rect x="${railX}" y="${topY - 14}" width="${railW}" height="${span + 28}" rx="12" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>`)
  const railMidY = topY - 14 + (span + 28) / 2
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${railX + railW / 2}" y="${railMidY}" transform="rotate(-90 ${railX + railW / 2} ${railMidY})" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">the input unit — the cycle’s first beat</text>`)
  s.push('</svg>')
  return s.join('')
}

// ------------------------------------------------------------------
// BODY FIGURE 2 — the QWERTY map (3 letter rows, home keys highlighted)
// ------------------------------------------------------------------
function in21KeyboardMapSvg(): string {
  // All geometry derives from the key size, the row letters and the canvas.
  const W = 720
  const M = 16
  const kw = 50
  const kh = 46
  const kgap = 7
  const rows = [
    { keys: 'QWERTYUIOP', stagger: 0, home: [] as number[] },
    { keys: 'ASDFGHJKL;', stagger: 34, home: [0, 1, 2, 3, 6, 7, 8, 9] },
    { keys: 'ZXCVBNM', stagger: 96, home: [] as number[] },
  ]
  const row1W = rows[0].keys.length * kw + (rows[0].keys.length - 1) * kgap
  const baseX = Math.round((W - row1W) / 2)
  const rowY0 = 64
  const rowStep = kh + 16
  const stripX = 160
  const stripW = 400
  const stripY = rowY0 + 3 * rowStep + 4
  const H = 360
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The QWERTY keyboard map. Three rows of key rectangles: the top row has ten letters Q W E R T Y U I O P; the middle row has nine letters A S D F G H J K L plus the semicolon key; the bottom row has seven letters Z X C V B N M. The eight home keys A S D F J K L and semicolon are highlighted in orange; G and H between them are not. A caption strip reads: row one ten, row two nine plus the semicolon key, row three seven, totalling ten plus nine plus seven equals twenty-six letters; the home row holds eight home keys. Two arrows from below show where the left hand and the right hand rest.">`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="38" text-anchor="middle" font-size="12" font-weight="bold" fill="#059669">the QWERTY map — three letter rows, one home row</text>`)
  rows.forEach((r, ri) => {
    const rowX = baseX + r.stagger
    const rowY = rowY0 + ri * rowStep
    for (let k = 0; k < r.keys.length; k++) {
      const kx = rowX + k * (kw + kgap)
      const isHome = r.home.includes(k)
      s.push(`<rect x="${kx}" y="${rowY}" width="${kw}" height="${kh}" rx="7" fill="${isHome ? '#e2e8f0' : '#ffffff'}" stroke="${isHome ? '#7c3aed' : '#2563eb'}" stroke-width="${isHome ? 1.8 : 2}"/>`)
      s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${kx + kw / 2}" y="${rowY + kh / 2 + 5.5}" text-anchor="middle" font-size="16" font-weight="${isHome ? 'bold' : 'normal'}" fill="#1e293b">${r.keys[k]}</text>`)
    }
  })
  // the census caption strip
  s.push(`<rect x="${stripX}" y="${stripY}" width="${stripW}" height="54" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${stripX + stripW / 2}" y="${stripY + 22}" text-anchor="middle" font-size="9.5" fill="#1e293b">row 1: 10 letters · row 2: 9 · row 3: 7 — 10 + 9 + 7 = 26</text>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${stripX + stripW / 2}" y="${stripY + 42}" text-anchor="middle" font-size="9.5" fill="#334155">the home row: A S D F … J K L ; — 8 home keys (G, H between)</text>`)
  // the resting-hand arrows (computed from the home keys of the middle row)
  const midRowX = baseX + rows[1].stagger
  const midRowY = rowY0 + rowStep
  const keyAX = midRowX + kw / 2
  const keySemiX = midRowX + 9 * (kw + kgap) + kw / 2
  const arrowTop = midRowY + kh + 4
  const arrowBot = stripY + 70
  s.push(`<line x1="${keyAX}" y1="${arrowBot}" x2="${keyAX}" y2="${arrowTop + 12}" stroke="#d97706" stroke-width="2"/>`)
  s.push(`<polygon points="${keyAX},${arrowTop} ${keyAX - 5.5},${arrowTop + 12} ${keyAX + 5.5},${arrowTop + 12}" fill="#d97706"/>`)
  s.push(`<line x1="${keySemiX}" y1="${arrowBot}" x2="${keySemiX}" y2="${arrowTop + 12}" stroke="#d97706" stroke-width="2"/>`)
  s.push(`<polygon points="${keySemiX},${arrowTop} ${keySemiX - 5.5},${arrowTop + 12} ${keySemiX + 5.5},${arrowTop + 12}" fill="#d97706"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${keyAX}" y="${arrowBot + 18}" text-anchor="middle" font-size="10" fill="#334155">the left hand rests on A S D F</text>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W - M}" y="${arrowBot + 18}" text-anchor="end" font-size="10" fill="#334155">the right hand rests on J K L ;</text>`)
  s.push('</svg>')
  return s.join('')
}

// ------------------------------------------------------------------
// BODY FIGURE 3 — the flatbed raster (scan head mid-sweep + optics)
// ------------------------------------------------------------------
function in21ScannerRasterSvg(): string {
  const W = 720
  const M = 16
  const pageW = 186
  const pageH = Math.round((pageW * 11) / 8.5)
  const pageX = M + 6
  const pageY = 92
  const sweepY = pageY + Math.round(pageH * 0.46)
  const cell = 10
  const gridX = pageX + 3
  const gridY = pageY + 3
  const gridRows = Math.floor((sweepY - pageY - 4) / cell)
  const gridCols = Math.floor((pageW - 6) / cell)
  const zoomCell = 16
  const zoomCols = 8
  const zoomRows = 6
  const zoomX = 300
  const zoomY = 176
  const boxW = 80
  const boxH = 46
  const chainY = 64
  const chainLabels = ['lamp', 'mirror', 'lens', 'CCD line sensor']
  const chainXs = [300, 403, 506, 609]
  const H = 352
  const fills = ['#ffffff', '#e2e8f0', '#e2e8f0', '#e2e8f0']
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The flatbed scanner raster. A page lies on the glass in letter proportion; a scanning head, the lamp plus CCD line sensor, sits mid-page mid-sweep; the strip above it has already filled with a pixel grid of small measured squares while the area below is still to be measured. A dashed orange arrow shows the head travelling top to bottom, one sweep line per pass. On the right, the optical path drawn as four connected boxes: lamp, mirror, lens, CCD line sensor. A zoom inset shows eight by six measured squares, each square one measured number, one pixel.">`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${M}" y="33" font-size="12" font-weight="bold" fill="#059669">a flatbed scanner reads the page one line at a time</text>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${pageX}" y="84" font-size="10" fill="#059669">the page on the glass</text>`)
  // the page
  s.push(`<rect x="${pageX}" y="${pageY}" width="${pageW}" height="${pageH}" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>`)
  // the measured strip above the head: a filling pixel grid
  for (let r = 0; r < gridRows; r++) {
    for (let col = 0; col < gridCols; col++) {
      const b = (r * 3 + col * 5) % 4
      s.push(`<rect x="${gridX + col * cell}" y="${gridY + r * cell}" width="${cell}" height="${cell}" fill="${fills[b]}" stroke="#94a3b8" stroke-width="1.2"/>`)
    }
  }
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${pageX + 6}" y="${pageY + pageH - 10}" font-size="9.5" fill="#334155">still to be measured</text>`)
  // the sweeping head (lamp + CCD line sensor)
  s.push(`<rect x="${pageX - 6}" y="${sweepY}" width="${pageW + 12}" height="12" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${pageX + 6}" y="${sweepY + 26}" font-size="9.5" fill="#334155">lamp + CCD line sensor — the sweeping head</text>`)
  // the dashed travel path, top to bottom
  const travelX = pageX + pageW + 14
  s.push(`<line x1="${travelX}" y1="${pageY}" x2="${travelX}" y2="${pageY + pageH - 10}" stroke="#d97706" stroke-width="1.8" stroke-dasharray="7 6"/>`)
  s.push(`<polygon points="${travelX},${pageY + pageH + 5} ${travelX - 5},${pageY + pageH - 6} ${travelX + 5},${pageY + pageH - 6}" fill="#d97706"/>`)
  const travelMid = pageY + pageH / 2
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${travelX + 16}" y="${travelMid}" transform="rotate(-90 ${travelX + 16} ${travelMid})" text-anchor="middle" font-size="10" fill="#334155">one sweep line per pass</text>`)
  // the optical path chain
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${chainXs[0]}" y="52" font-size="10.5" font-weight="bold" fill="#059669">the optical head, box by box</text>`)
  chainXs.forEach((cx, i) => {
    s.push(`<rect x="${cx}" y="${chainY}" width="${boxW}" height="${boxH}" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
    if (i < 3) {
      s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx + boxW / 2}" y="${chainY + boxH / 2 + 4}" text-anchor="middle" font-size="11" fill="#1e293b">${chainLabels[i]}</text>`)
    } else {
      s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx + boxW / 2}" y="${chainY + 19}" text-anchor="middle" font-size="10" fill="#1e293b">CCD line</text>`)
      s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx + boxW / 2}" y="${chainY + 34}" text-anchor="middle" font-size="10" fill="#1e293b">sensor</text>`)
    }
    if (i < chainXs.length - 1) {
      const ax1 = cx + boxW + 4
      const ax2 = chainXs[i + 1] - 5
      const ay = chainY + boxH / 2
      s.push(`<line x1="${ax1}" y1="${ay}" x2="${ax2 - 8}" y2="${ay}" stroke="#d97706" stroke-width="2"/>`)
      s.push(`<polygon points="${ax2},${ay} ${ax2 - 8},${ay - 4.5} ${ax2 - 8},${ay + 4.5}" fill="#d97706"/>`)
    }
  })
  // the zoom inset: 8 x 6 measured squares
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${zoomX}" y="168" font-size="10.5" font-weight="bold" fill="#059669">zoom — 8 x 6 measured squares from the strip</text>`)
  for (let r = 0; r < zoomRows; r++) {
    for (let col = 0; col < zoomCols; col++) {
      const b = (r * 3 + col * 5) % 4
      s.push(`<rect x="${zoomX + col * zoomCell}" y="${zoomY + r * zoomCell}" width="${zoomCell}" height="${zoomCell}" fill="${fills[b]}" stroke="#94a3b8" stroke-width="1.2"/>`)
    }
  }
  s.push(`<rect x="${zoomX}" y="${zoomY}" width="${zoomCols * zoomCell}" height="${zoomRows * zoomCell}" fill="none" stroke="#2563eb" stroke-width="2"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${zoomX}" y="${zoomY + zoomRows * zoomCell + 16}" font-size="9.5" fill="#334155">each square is one measured number — one pixel</text>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${zoomX}" y="${zoomY + zoomRows * zoomCell + 34}" font-size="9.5" fill="#334155">the rows stack, line on line, into the full page grid</text>`)
  // the leader from the page’s measured strip to the zoom
  s.push(`<line x1="${gridX + 4 * cell}" y1="${gridY + 15}" x2="${zoomX - 8}" y2="${zoomY + 8}" stroke="#059669" stroke-width="1.4" stroke-dasharray="4 4"/>`)
  s.push('</svg>')
  return s.join('')
}

// ------------------------------------------------------------------
// SOLUTION FIGURE — the DPI x4 ladder (150 / 300 / 600 dpi rungs)
// ------------------------------------------------------------------
function in21DpiLadderSvg(): string {
  const W = 760
  const M = 40
  const steps = [
    { dpi: '150 dpi', cell: 12, note: ['a quarter of the 300-dpi', 'census (by the x4 law)'] },
    { dpi: '300 dpi', cell: 8, note: ['US Letter: 2550 x 3300', '= 8,415,000 px'] },
    { dpi: '600 dpi', cell: 6, note: ['5100 x 6600 = 33,660,000', '= 4 x the 300-dpi rung'] },
  ]
  const pw = 96
  const ph = Math.round((pw * 11) / 8.5)
  const gap = (W - 2 * M - 3 * pw) / 2
  const pageY = 52
  const H = 246
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The DPI x4 ladder for one US Letter page. Three page icons at increasing pixel density: 150 dpi, drawn sparsest, noted as holding a quarter of the 300-dpi census by the x4 law; 300 dpi, with 2550 x 3300 equal to 8,415,000 pixels; 600 dpi, with 5100 x 6600 equal to 33,660,000 pixels, four times the 300-dpi rung. The arrows between rungs are labelled linear times two and pixels times four.">`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${M}" y="34" font-size="11.5" font-weight="bold" fill="#059669">the DPI x4 ladder — one US Letter page, three settings</text>`)
  steps.forEach((st, k) => {
    const px = M + k * (pw + gap)
    s.push(`<rect x="${px}" y="${pageY}" width="${pw}" height="${ph}" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>`)
    const vLines = Math.floor(pw / st.cell)
    const hLines = Math.floor(ph / st.cell)
    for (let i = 1; i < vLines; i++) {
      s.push(`<line x1="${px + i * st.cell}" y1="${pageY}" x2="${px + i * st.cell}" y2="${pageY + ph}" stroke="#94a3b8" stroke-width="1.2"/>`)
    }
    for (let j = 1; j < hLines; j++) {
      s.push(`<line x1="${px}" y1="${pageY + j * st.cell}" x2="${px + pw}" y2="${pageY + j * st.cell}" stroke="#94a3b8" stroke-width="1.2"/>`)
    }
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${px + pw / 2}" y="${pageY + ph + 20}" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e293b">${st.dpi}</text>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${px + pw / 2}" y="${pageY + ph + 36}" text-anchor="middle" font-size="9.5" fill="#334155">${st.note[0]}</text>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${px + pw / 2}" y="${pageY + ph + 49}" text-anchor="middle" font-size="9.5" fill="#334155">${st.note[1]}</text>`)
    if (k < steps.length - 1) {
      const ax1 = px + pw + 8
      const ax2 = px + pw + gap - 8
      const ay = pageY + ph / 2
      s.push(`<line x1="${ax1}" y1="${ay}" x2="${ax2 - 10}" y2="${ay}" stroke="#d97706" stroke-width="2"/>`)
      s.push(`<polygon points="${ax2},${ay} ${ax2 - 10},${ay - 5} ${ax2 - 10},${ay + 5}" fill="#d97706"/>`)
      s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(ax1 + ax2) / 2}" y="${ay - 8}" text-anchor="middle" font-size="9.5" fill="#d97706">linear x2 · pixels x4</text>`)
    }
  })
  s.push('</svg>')
  return s.join('')
}

// ------------------------------------------------------------------
// SOLUTION FIGURE — the typing-rate strip (60 WPM -> 300/min -> 5/s)
// ------------------------------------------------------------------
function in21TypingRateSvg(): string {
  const W = 760
  const boxW = 170
  const boxH = 64
  const gap = 109
  const x0 = 16
  const y0 = 72
  const boxes = [
    { big: '60', small: 'words per minute' },
    { big: '300', small: 'characters per minute' },
    { big: '5', small: 'characters per second' },
  ]
  const arrowLabels = ['x 5 characters per word', '÷ 60 seconds in a minute']
  const H = 184
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The typing-rate strip. Three green boxes in a chain: 60 words per minute; multiply by 5 characters per word to get 300 characters per minute; divide by the 60 seconds in a minute to get 5 characters per second. A note reads: one word equals 5 characters, the typing-test convention, a ballpark rather than a law.">`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x0}" y="40" font-size="11.5" font-weight="bold" fill="#059669">the typing-rate strip: 60 WPM becomes 5 characters each second</text>`)
  const arrowParts: string[] = []
  boxes.forEach((b, k) => {
    const bx = x0 + k * (boxW + gap)
    s.push(`<rect x="${bx}" y="${y0}" width="${boxW}" height="${boxH}" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${bx + boxW / 2}" y="${y0 + 30}" text-anchor="middle" font-size="20" font-weight="bold" fill="#1e293b">${b.big}</text>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${bx + boxW / 2}" y="${y0 + 50}" text-anchor="middle" font-size="10.5" fill="#334155">${b.small}</text>`)
    if (k < boxes.length - 1) {
      const ax1 = bx + boxW + 6
      const ax2 = bx + boxW + gap - 12
      const ay = y0 + boxH / 2
      arrowParts.push(`<line x1="${ax1}" y1="${ay}" x2="${ax2 - 10}" y2="${ay}" stroke="#d97706" stroke-width="2"/>`)
      arrowParts.push(`<polygon points="${ax2},${ay} ${ax2 - 10},${ay - 5} ${ax2 - 10},${ay + 5}" fill="#d97706"/>`)
      const lx = ax1 + (ax2 - ax1) / 2 + 8
      arrowParts.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${lx}" y="${ay - 9}" text-anchor="middle" font-size="9.5" fill="#d97706">${arrowLabels[k]}</text>`)
    }
  })
  s.push(...arrowParts)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x0}" y="170" font-size="9.5" fill="#334155">one word = 5 characters — the typing-test convention (a ballpark, not a law)</text>`)
  s.push('</svg>')
  return s.join('')
}

// ------------------------------------------------------------------
// SOLUTION FIGURE — the home-row strip (8 highlighted home keys)
// ------------------------------------------------------------------
function in21HomeRowSvg(): string {
  const W = 680
  const keys = 'ASDFGHJKL;'
  const home = [0, 1, 2, 3, 6, 7, 8, 9]
  const kw = 56
  const kh = 44
  const kgap = 8
  const total = keys.length * kw + (keys.length - 1) * kgap
  const x0 = (W - total) / 2
  const y0 = 44
  const H = 132
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The home row strip: ten key rectangles in one row, A S D F G H J K L and the semicolon. The eight home keys A S D F J K L and semicolon are highlighted in orange; G and H between them are plain. The caption reads: the home row, eight home keys, with G and H waiting between them.">`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x0}" y="26" font-size="11" font-weight="bold" fill="#059669">where the hands rest — the home row</text>`)
  for (let k = 0; k < keys.length; k++) {
    const kx = x0 + k * (kw + kgap)
    const isHome = home.includes(k)
    s.push(`<rect x="${kx}" y="${y0}" width="${kw}" height="${kh}" rx="8" fill="${isHome ? '#e2e8f0' : '#ffffff'}" stroke="${isHome ? '#7c3aed' : '#2563eb'}" stroke-width="${isHome ? 1.8 : 2}"/>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${kx + kw / 2}" y="${y0 + kh / 2 + 5.5}" text-anchor="middle" font-size="17" font-weight="${isHome ? 'bold' : 'normal'}" fill="#1e293b">${keys[k]}</text>`)
  }
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x0}" y="116" font-size="10" fill="#334155">the home row: A S D F … J K L ; — 8 home keys, G and H waiting between them</text>`)
  s.push('</svg>')
  return s.join('')
}

// ------------------------------------------------------------------
// SOLUTION FIGURE — the counting mouse (800 CPI x 2 inches ruler)
// ------------------------------------------------------------------
function in21MouseCountsSvg(): string {
  const W = 680
  const M = 40
  const pxPerInch = 280
  const inches = 2
  const rulerY = 84
  const x0 = M
  const x1 = x0 + inches * pxPerInch
  const H = 168
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The counting mouse. A ruler of two inches: an 800 counts-per-inch sensor reports 800 counts over each inch, so the two-inch slide reports 800 times 2 equals 1600 counts in all. The mouse never reports inches — only counts.">`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${M}" y="34" font-size="11" font-weight="bold" fill="#059669">the counting mouse: an 800-CPI sensor reports counts, not inches</text>`)
  s.push(`<line x1="${x0}" y1="${rulerY}" x2="${x1}" y2="${rulerY}" stroke="#1e293b" stroke-width="2"/>`)
  for (let i = 0; i <= inches; i++) {
    const tx = x0 + i * pxPerInch
    s.push(`<line x1="${tx}" y1="${rulerY - 7}" x2="${tx}" y2="${rulerY + 7}" stroke="#1e293b" stroke-width="2"/>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${tx}" y="${rulerY + 22}" text-anchor="middle" font-size="10" fill="#1e293b">${i} in</text>`)
    if (i < inches) {
      s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${tx + pxPerInch / 2}" y="${rulerY - 18}" text-anchor="middle" font-size="11" font-weight="bold" fill="#d97706">800 counts</text>`)
    }
  }
  s.push(`<path d="M ${x0} ${rulerY + 40} v 6 H ${x1} v -6" fill="none" stroke="#7c3aed" stroke-width="2"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(x0 + x1) / 2}" y="${rulerY + 64}" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">2 inches of slide = 800 x 2 = 1600 counts in all</text>`)
  s.push('</svg>')
  return s.join('')
}

// ------------------------------------------------------------------
// SOLUTION FIGURE — the resolution ladder (VGA in 720p in 1080p)
// ------------------------------------------------------------------
function in21ResolutionLadderSvg(): string {
  const W = 680
  const x0 = 40
  const y0 = 56
  const outerW = 560
  const outerH = Math.round((outerW * 9) / 16)
  const midW = Math.round((outerW * 2) / 3)
  const midH = Math.round((outerH * 2) / 3)
  const vgaScale = Math.sqrt(307200 / 2073600)
  const vgaW = Math.round(outerW * vgaScale)
  const vgaH = Math.round((vgaW * 3) / 4)
  const H = 412
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The pixel-census ladder drawn to scale: nested rectangles anchored at one corner. 1080p, at 1920 x 1080 equals 2,073,600 pixels, contains 720p at 1280 x 720 equals 921,600 pixels, which contains VGA at 640 x 480 equals 307,200 pixels. Each rectangle is drawn to its true pixel-census proportion.">`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x0}" y="36" font-size="11.5" font-weight="bold" fill="#059669">the pixel-census ladder, drawn to scale</text>`)
  s.push(`<rect x="${x0}" y="${y0}" width="${outerW}" height="${outerH}" fill="none" stroke="#2563eb" stroke-width="2"/>`)
  s.push(`<rect x="${x0}" y="${y0}" width="${midW}" height="${midH}" fill="none" stroke="#059669" stroke-width="2"/>`)
  s.push(`<rect x="${x0}" y="${y0}" width="${vgaW}" height="${vgaH}" fill="none" stroke="#7c3aed" stroke-width="2"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x0 + 8}" y="${y0 + vgaH - 10}" font-size="9.5" font-weight="bold" fill="#7c3aed">VGA — 640 x 480 = 307,200 px</text>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x0 + 8}" y="${y0 + midH - 12}" font-size="10.5" fill="#334155">720p — 1280 x 720 = 921,600 px</text>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x0 + 8}" y="${y0 + outerH - 12}" font-size="10.5" font-weight="bold" fill="#1e293b">1080p — 1920 x 1080 = 2,073,600 px</text>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x0}" y="${y0 + outerH + 24}" font-size="9.5" fill="#334155">VGA nests inside 720p nests inside 1080p — 307,200 within 921,600 within 2,073,600 pixels</text>`)
  s.push('</svg>')
  return s.join('')
}

// ------------------------------------------------------------------
// SOLUTION FIGURE — the sampling ruler (1 second of CD-quality stereo)
// ------------------------------------------------------------------
function in21SamplingRulerSvg(): string {
  const W = 680
  const M = 60
  const x1 = 620
  const lanes = [
    { label: 'left channel — 44,100 ticks per second', tickY: 70 },
    { label: 'right channel — 44,100 ticks per second', tickY: 112 },
  ]
  const ticksPerLane = 14
  const spacing = (x1 - M) / (ticksPerLane - 1)
  const H = 200
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="One second of CD-quality stereo audio, drawn schematically. Two lanes of tick marks, left channel and right channel, each standing for 44,100 ticks per second; a bracket across the whole second reads two times 44,100 equals 88,200 samples in all. A red note says: not to scale — each lane truly holds 44,100 ticks every second.">`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${M}" y="30" font-size="11.5" font-weight="bold" fill="#059669">one second of CD-quality stereo — schematically</text>`)
  lanes.forEach((lane) => {
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${M}" y="${lane.tickY - 12}" font-size="10" fill="#1e293b">${lane.label}</text>`)
    s.push(`<line x1="${M}" y1="${lane.tickY}" x2="${x1}" y2="${lane.tickY}" stroke="#334155" stroke-width="1.6"/>`)
    for (let i = 0; i < ticksPerLane; i++) {
      const tx = M + i * spacing
      s.push(`<line x1="${tx}" y1="${lane.tickY - 6}" x2="${tx}" y2="${lane.tickY + 6}" stroke="#059669" stroke-width="1.8"/>`)
    }
  })
  s.push(`<path d="M ${M} 136 v 6 H ${x1} v -6" fill="none" stroke="#7c3aed" stroke-width="2"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(M + x1) / 2}" y="166" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1e293b">one second — 2 x 44,100 = 88,200 samples in all</text>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(M + x1) / 2}" y="188" text-anchor="middle" font-size="10" fill="#dc2626">not to scale — each lane truly holds 44,100 ticks every second</text>`)
  s.push('</svg>')
  return s.join('')
}

// ------------------------------------------------------------------
// the lesson itself
// ------------------------------------------------------------------
const lesson21: Lesson = {
  id: 'cf-input-devices-the-human-handshake',
  number: '2.1',
  title: 'Input Devices: the Human Handshake',
  concepts: [
    'input devices and the input unit',
    'scan code and the keypress chain',
    'QWERTY and the home row',
    'counts per inch (CPI)',
    'resistive and capacitive touchscreens',
    'scanner resolution, DPI and the ×4 law',
    'cameras, microphones and sampling',
    'the transducer view of input',
  ],
  objectives: [
    'By the end of this lesson you can say of any device whether it is an input device or an output device, and name the physical act it turns into numbers.',
    'By the end of this lesson you can follow one keypress all the way — from switch to scan code to character — and say why the keyboard sends positions, not letters.',
    'By the end of this lesson you can count pixels — a scanned page at 300 or 600 DPI, a 720p or 1080p frame — and prove the ×4 law for doubled DPI.',
    'By the end of this lesson you can explain the resistive screen and the capacitive screen in one sentence each, and name the touch each one answers.',
    'By the end of this lesson you can work out input speeds: typing in characters per second, mouse counts from CPI, and CD-quality stereo samples per second.',
    'By the end of this lesson you can say the transducer idea in one line: every input device turns a physical act into numbers the machine can chew.',
  ],
  prerequisites: ['cf-the-basic-structure-and-operation-of-the-computer', 'cf-a-census-of-hardware-desktops-to-embedded-chips'],
  sources: ['cs-cf-web-ground'],
  blocks: [
    // ================================================================
    // 1. THE HANDSHAKE AT THE BOUNDARY
    // ================================================================
    { kind: 'heading', text: 'The Handshake: Where You Meet the Machine' },
    { kind: 'para', text: 'Chapter 1 drew the machine’s map. The five units? Still there. The stored program? Still there. The census of hardware, from desktop cabinets down to a chip inside a kettle? Still there. This chapter walks you to the machine’s front door and asks you to stand right where the human meets the machine. That spot has a name: the **boundary** — the line where your world ends and the machine’s world begins. Every useful thing a computer ever does begins with something you do — a physical act, a thing your body does to the device. It can be a press, a slide, a tap. It can be a page laid on glass, a photon arriving at a lens, or a sound wave pressing on a diaphragm. Input is the first beat of the cycle you met in chapter 1 — I, then P, then O, then S — and this lesson is that beat’s census, device by device.' },
    { kind: 'image', src: '/figures/computer-fundamentals/cf-2-1-input.webp', alt: 'Two hands typing on a mechanical keyboard whose round keycaps are blank.', caption: 'Here the handshake begins. A finger presses a key. That press is a physical act — and what crosses the boundary into the machine is a number. This lesson walks every device that makes that crossing.' },
    { kind: 'para', text: 'Here is the path we shall walk, in order. Keyboards and their kin. Pointing devices. Touchscreens. Scanners. Cameras and webcams. Microphones. And the sensors hiding inside embedded chips. Each section asks the same three questions. What physical act does the device take in? What numbers does the machine get back? And what little sum connects the two? By the end, one big honest question will have its full answer: how does a press, a flick, a photon or a pressure wave become numbers a machine can chew?' },
    { kind: 'callout', tone: 'definition', title: 'Definition — input device', text: 'An `input device` is said to be any unit that carries data from the world outside the machine across the boundary and into the machine’s own electrical domain, where the processor can chew it. In five-year-old words: an input device is the machine’s front door for facts. A hand does something on one side, and numbers come out on the other. Thus a keyboard, a mouse, a touchscreen, a scanner, a camera and a microphone are all input devices. Each takes a physical act on one side of the boundary and hands over numbers on the other.' },
    { kind: 'figure', caption: 'Figure 1. The human handshake, drawn as a map. Six human acts stand on the left: a press, a move, a flick, a scanned page, a photon, a pressure wave. Each crosses the input-unit rail and arrives as numbers the machine can chew — the press becomes a scan code, the move becomes counts, the flick becomes a coordinate, the page becomes a pixel grid, the photon becomes pixel values, and the pressure wave becomes samples. One act in, one number stream out.', svg: in21HandshakeSvg() },
    { kind: 'para', text: 'Figure 1 is the map of everything this lesson does — so give it a slow look before any device gets its own section. On the left stand the human acts: a press, a move, a flick, a scanned page, a photon, a pressure wave. The vertical rail is the input unit — the cycle’s first beat, standing exactly where chapter 1 put it in the machine’s five-unit structure. Six arrows cross the rail. Can you guess what every arrow carries? The same cargo: numbers. Keep this map in view all through the lesson. Each section below is one arrow, walked slowly.' },
    { kind: 'terms', items: [
      { term: 'Input device', def: 'a unit that takes data from outside the machine and carries it across the boundary, inside — a physical act in, numbers out.' },
      { term: 'Input unit', def: 'the machine part that owns the front door and takes the numbers in first — the I of the I→P→O→S cycle, the cycle’s first beat.' },
    ] },

    // ================================================================
    // 2. THE KEYBOARD
    // ================================================================
    { kind: 'heading', text: 'The Keyboard: the Busiest Input Device' },
    { kind: 'para', text: 'Begin with the device under your fingers right now. By any honest count, the keyboard is the dominant — the boss — input device of the desktop era. Most of the world’s text still enters machines through keyswitches. Even the newest tablet offers an on-screen copy of the same layout. Yet the mechanism is almost embarrassingly simple. Under each key sits a tiny **switch** — a small mechanical or membrane contact. Press the key: the switch closes. Let go: the switch opens. That closing is a purely physical event. Nothing numerical has happened yet, anywhere in the machine.' },
    { kind: 'para', text: 'The numbers arrive one beat later — and that beat deserves a name. When a switch closes, the keyboard’s own small controller reports not a letter but a **scan code** — a number that names this key, at this position, on this keyboard. The scan code runs down the cable to the keyboard **driver** — the piece of software that owns the translation. The driver looks up the layout in force (QWERTY, Dvorak or any other) and hands a character to the operating system. The operating system delivers it to the window in focus. And the window’s output side — the screen — shows it back to you. The character you see is the last link of a chain that began as a mechanical touch. The algorithm block below walks the whole chain in five lines.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — scan code', text: 'A `scan code` is said to be the number a keyboard’s controller issues when a key is pressed or released — a code that names the key’s position, not the letter printed on it. In five-year-old words: the keyboard never says ‘A’. It says ‘this key here’ — as a number. Which letter that key means is decided later, by software. Thus the same physical press yields the same scan code whatever layout the software later applies. Turning the code into a character is software’s business, never the switch’s.' },
    { kind: 'algorithm', title: 'How a keypress becomes a character', lines: [
      { code: 'PRESS    the finger closes the switch under the key', note: 'a mechanical contact — still no numbers anywhere' },
      { code: 'CODE     the keyboard controller issues a scan code', note: 'a number naming THIS key at THIS position — not a letter' },
      { code: 'DRIVER   the keyboard driver looks the code up in the layout', note: 'QWERTY, Dvorak or any other layout is applied here, in software' },
      { code: 'OS       the character is posted to the window in focus', note: 'now it is data the machine can chew' },
      { code: 'ECHO     the screen shows the character back to you', note: 'the output side answers — the handshake closes' },
    ], note: 'The keyboard is a position sensor — it says which key, never which letter. The character is software’s verdict on the position.' },
    { kind: 'callout', tone: 'insight', title: 'Note — the keyboard is a position sensor', text: 'The keyboard has no idea what language you are typing. Really — none. It reports scan codes — positions — and lets software decide what each position means. QWERTY today. Dvorak tomorrow. Another layout the day after. Dumb sensor, clever software: that division of labour comes back again and again across the whole input census, and it is worth meeting here, first.' },
    { kind: 'callout', tone: 'historical', title: 'QWERTY’s paper trail', text: 'A man named Christopher Latham Sholes devised the QWERTY layout in the early 1870s; the patent application was filed in October 1867. The layout won the market with the Remington No. 2 of 1878 — the first typewriter to carry a Shift key, and with it upper and lower case on one set of keys. Every keyboard you have touched since inherits that 1878 arrangement. Yes — even the on-screen glass you tap now.' },
    { kind: 'para', text: 'Now lay the QWERTY letter rows on the table and count them — the census is small enough to hold in your head. The top row carries ten letters: Q W E R T Y U I O P. The middle row carries nine: A S D F G H J K L. The bottom row carries seven: Z X C V B N M. Add them: $10 + 9 + 7 = 26$ — the whole English alphabet, once each. Illustration 1 does the counting honestly, and Table 1 files it.' },
    { kind: 'example', title: 'Illustration 1. Count the QWERTY rows: three rows, twenty-six letters.', steps: [
      'Take the three letter rows of a QWERTY keyboard, exactly as printed: QWERTYUIOP, ASDFGHJKL and ZXCVBNM.',
      'Count each row: the top row carries $10$ letters, the middle row $9$, the bottom row $7$.',
      'Add them: $10 + 9 + 7 = 26$ letters.',
      'Check: the English alphabet has exactly $26$ letters, and no letter shows up twice across the three rows — the census closes.',
      'Hence a full QWERTY letter census is $10 + 9 + 7 = 26$ letters — and the middle row holds the home keys.',
    ] },
    { kind: 'table', caption: 'Table 1. The QWERTY letter census: three rows, twenty-six letters, each letter exactly once.', head: ['Row', 'Letters as printed', 'Census'], rows: [
      ['Top', 'Q W E R T Y U I O P', '10 letters'],
      ['Middle (the home row)', 'A S D F G H J K L', '9 letters (the ; key sits at the row’s end)'],
      ['Bottom', 'Z X C V B N M', '7 letters'],
      ['All three rows', '10 + 9 + 7', '26 letters — the alphabet, once each'],
    ] },
    { kind: 'para', text: 'Now the row your hands care about. The middle row is the home row, and eight of its keys are the home keys. A S D F serve the left hand. J K L ; serve the right. G and H sit between them, unhomed. Those eight are the resting position of trained fingers. The touch-typist returns to them the way a pianist returns to middle C. Every other key on the board is a reach from one of them. Figure 2 draws the full map, home keys highlighted, with the resting arrows of both hands shown.' },
    { kind: 'figure', caption: 'Figure 2. The QWERTY map drawn out: ten, nine and seven letters in the three rows — 26 in all. The eight home keys A S D F … J K L ; stand highlighted, and the arrows below show where the left hand and the right hand come to rest.', svg: in21KeyboardMapSvg() },
    { kind: 'para', text: 'A keyboard is also a speed, and this is where input becomes arithmetic. Typing speed is quoted in **words per minute (WPM)**. The convention rounds one word to five characters — a typing-test convention, honest as a ballpark, not a law. Take a steady typist at $60$ WPM. Sixty words at five characters each is $60 \\times 5 = 300$ characters per minute. Now divide by the sixty seconds in a minute, and the rate is $300 \\div 60 = 5$ characters per second. Five characters every second — that is the honest size of a typing data rate. Slow, by the machine’s standards. But continuous, and entirely yours. Illustration 2 works it as a chain, and equation (1) files the law.' },
    { kind: 'example', title: 'Illustration 2. Turning a typing speed into a number stream.', steps: [
      'Take a steady typist at $60$ words per minute, using the standard convention of $5$ characters per word.',
      'Multiply first: $60 \\times 5 = 300$ characters per minute.',
      'Now, divide by the $60$ seconds in a minute: $300 \\div 60 = 5$ characters per second.',
      'Check the scale: one character arrives about every slow blink you make — a human pace, not a machine one.',
      'Hence $60$ WPM $= 300$ characters per minute $= 5$ characters per second.',
    ] },
    { kind: 'equation', latex: 'R = \\frac{\\mathrm{WPM} \\times 5}{60} \\; \\text{characters per second} \\tag{1}', note: 'The typing-rate law: words per minute, at the 5-character convention, become characters per second — 60 WPM gives 300 per minute and 5 per second.' },
    { kind: 'formula', name: 'The typing-rate law', latex: 'R = \\dfrac{\\mathrm{WPM} \\times 5}{60}', note: 'Characters per second from words per minute: multiply by 5, divide by 60 — 60 WPM is 300 characters per minute and 5 per second.' },
    { kind: 'para', text: 'Two closing words about keyboards. First: the physical keyswitch keyboard and the on-screen keyboard — the touchscreen copy drawn in software — are the same device in two bodies. Both send scan codes to the same driver. Both are laid out by the same software. Second: QWERTY is not the only layout. Dvorak and other alternative layouts have existed since the 1930s — the same 26 letters, rearranged around different home rows. The machine never notices the change. As the algorithm above showed, layout is software’s business, and the scan code stays loyal to position alone.' },
    { kind: 'terms', items: [
      { term: 'Scan code', def: 'the number a keyboard sends for a key press — it names the key’s position, and the letter is decided later, in software.' },
      { term: 'QWERTY', def: 'the boss of Latin-key layouts, devised by Christopher Latham Sholes in the early 1870s; its three letter rows carry 10, 9 and 7 letters — 26 in all.' },
      { term: 'Home row', def: 'the middle keyboard row where trained fingers rest: A S D F … J K L ; — eight home keys, with G and H waiting between them.' },
      { term: 'Words per minute (WPM)', def: 'the standard way to quote typing speed; at the 5-characters-per-word convention, 60 WPM is 300 characters per minute — 5 per second.' },
    ] },

    // ================================================================
    // 3. POINTING DEVICES
    // ================================================================
    { kind: 'heading', text: 'Pointing Devices: the Mouse and Its Cousins' },
    { kind: 'para', text: 'The mouse has the best origin story in computing — and every date in it is pinned to real paper. The device was born at SRI, the Stanford Research Institute, inside Douglas Engelbart’s team. Their whole programme was one big dream: augmenting the human intellect with machines. Bill English built the first prototype from Engelbart’s sketches. The patent, US 3,541,541, was applied for in 1967 and received in 1970. And the world met the mouse in public on 9 December 1968. The place: the ACM/IEEE Fall Joint Computer Conference in San Francisco. The session is now remembered as the ‘Mother of All Demos’. There, a seated audience watched a hand-sized device steer a cursor across a projected screen — for the very first time.' },
    { kind: 'callout', tone: 'historical', title: 'The mouse’s paper trail', text: 'The paper trail in one box. The mouse was invented at SRI (the Stanford Research Institute) in Douglas Engelbart’s team, with Bill English building the first prototype from Engelbart’s sketches. The patent, US 3,541,541, was applied for in 1967 and received in 1970. The first public demonstration came on 9 December 1968, at the ACM/IEEE Fall Joint Computer Conference in San Francisco. That is the one now remembered as the ‘Mother of All Demos’.' },
    { kind: 'para', text: 'The mouse’s body has grown through three honest stages, and every stage is about one thing: how motion becomes numbers. The **mechanical mouse** rolled a ball against two small wheels inside. Count each wheel’s turns, and you have motion in two directions. The **optical mouse** threw the ball away and read the desk’s surface with light — a tiny camera watching texture slide by. The **laser mouse** refined the light source, to read finer surfaces. The stages are qualitative, not a strict timeline: each replaces a mechanical counting trick with a cleaner optical one. And every stage still ends in the same cargo — counts.' },
    { kind: 'para', text: 'That word counts deserves its formal moment, because it is the whole secret of the device. A modern mouse is a counting device. Its resolution is quoted in **CPI — counts per inch**: the number of distinct motion reports it can issue per inch of travel. Take a typical optical mouse rated at $800$ CPI and slide it two inches to the right. The machine receives not ‘two inches’ but $800 \\times 2 = 1600$ counts — pure numbers, added into the pointer’s position by software. The inch is a human idea. The count is the machine’s. Illustration 3 does the arithmetic.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — counts per inch (CPI)', text: '`Counts per inch` (CPI) is said to be the number of distinct motion reports a pointing device issues for each inch of travel across a surface. In five-year-old words: the mouse counts its tiny steps, and CPI says how many steps make an inch. Thus an 800-CPI mouse slid through 2 inches reports $800 \\times 2 = 1600$ counts: the machine receives counts to add, never inches to measure.' },
    { kind: 'example', title: 'Illustration 3. The mouse counts its little steps across the desk.', steps: [
      'Take an $800$-CPI mouse: its sensor reports $800$ counts for every inch it travels.',
      'Move it $2$ inches to the right: the count it delivers is $800 \\times 2 = 1600$ counts.',
      'Check the units: counts per inch times inches leaves plain counts — a pure number the machine can add to its pointer position.',
      'So, a $2$-inch slide delivers $1600$ counts — and the machine never sees inches at all, only the count.',
      'Hence motion has become arithmetic: $800 \\text{ CPI} \\times 2 \\text{ inches} = 1600$ counts.',
    ] },
    { kind: 'formula', name: 'The CPI counting law', latex: 'C = \\mathrm{CPI} \\times \\text{inches}', note: 'The mouse reports counts, not motion: an 800-CPI mouse slid 2 inches counts out 1600 — tiny steps, added up.' },
    { kind: 'para', text: 'The mouse’s cousins all share the one idea, and the census is worth a walk. The **touchpad** — the flat rectangle under your thumbs on a laptop — is a sensing grid. Its readings change as the finger slides, and the change is counted into motion. The **trackball** is a mouse turned upside down: the hand rolls the ball, and the device counts the roll. The **stylus**, and pen input generally, reports a position — and typically pressure too — to a **digitizer** grid under the glass. Every one of them turns motion into numbers. The census differs only in what the hand moves.' },
    { kind: 'callout', tone: 'insight', title: 'Note — two ways to point: how far, or where', text: 'The mouse and the trackball are **relative** devices: their counts tell the machine how far you moved, not where you are. Lift the mouse — the pointer stays put. The touchscreen and the stylus grid are **absolute**: they name a position on the grid itself. Watch for the change in the next section. A touch is a coordinate, not a count.' },
    { kind: 'terms', items: [
      { term: 'Counts per inch (CPI)', def: 'the number of tiny motion reports a pointing device issues per inch of travel; counts per inch times inches gives counts.' },
      { term: 'Touchpad', def: 'a flat sensing rectangle, the laptop kind, whose grid readings are counted into pointer motion — the mouse’s idea without the mouse.' },
      { term: 'Trackball', def: 'a mouse turned upside down: your hand rolls the ball, and the device counts the roll.' },
      { term: 'Stylus', def: 'a pen-shaped pointer that reports its position — and usually how hard you press — to a digitizer grid under the glass.' },
    ] },

    // ================================================================
    // 4. TOUCHSCREENS
    // ================================================================
    { kind: 'heading', text: 'Touchscreens: the Screen Listens Too' },
    { kind: 'para', text: 'The touchscreen folds the boundary right into the glass. The same surface is both an input device and an output device — and that is why it deserves a slow walk. Two physics families rule the market, and they differ in exactly one thing: the physical act they accept. A **resistive screen** is a sandwich — two thin, flexible layers with a tiny gap between. Press, and the layers touch, closing a circuit at that spot. This screen reads pressure — and pressure can come from a fingertip, a stylus, a gloved hand, even a fingernail. A **capacitive screen** carries a transparent field of electrical charge across its face. A bare fingertip — conductive, as you are — disturbs the field, and the glass reads the disturbance. Pressure versus field: that is the whole physics, at concept level.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — capacitive touchscreen', text: 'A `capacitive touchscreen` is said to be a screen whose face carries a transparent electrical field and reports the position where a conductive object — typically a bare fingertip — disturbs it. In five-year-old words: the glass feels your finger’s tiny electric tickle, not your push. Thus it answers to the finger’s electrical field rather than to pressure. A gloved hand typically goes unnoticed, while a resistive screen, which closes two layers under pressure, typically answers the glove.' },
    { kind: 'para', text: 'Now the history, pinned. The IBM Simon was released on August 16, 1994, carrying a 4.5-inch resistive touchscreen — and it is widely considered the first touchscreen phone. A one-finger, stylus-and-fingertip machine, resistive by the physics above. The modern era belongs to capacitive **multi-touch**: that era opened in 2007, when a phone you could touch with several fingers at once changed what a phone was. The dates are the witness. The physics is the lesson — and Illustration 4 tests the physics against a single gloved hand.' },
    { kind: 'callout', tone: 'historical', title: 'The Simon: first of its kind', text: 'The IBM Simon was released on August 16, 1994, with a 4.5-inch resistive touchscreen — and it is widely considered the first touchscreen phone. The capacitive multi-touch era opened in 2007. Since then, the touchscreen has been the pocket’s primary input device.' },
    { kind: 'example', title: 'Illustration 4. Two screens, two kinds of physics — and one gloved hand.', steps: [
      'Take a resistive screen: it closes when two bendy layers are pressed together — so a gloved fingertip, any firm push, works.',
      'Take a capacitive screen next: it reads the fingertip’s electrical field, and an ordinary glove typically blocks that field.',
      'So, the same glove works on one screen and typically fails on the other — pressure versus field, not old versus new.',
      'Hence the two touchscreen families are told apart by the physical act they convert, and the honest test is a glove.',
    ] },
    { kind: 'callout', tone: 'warn', title: 'Caution — do not grade screens by era', text: 'It is tempting to call resistive ‘old’ and capacitive ‘new’, as though quality were a timeline. Do not grade screens by their birthday. The honest test is physical: resistive reads pressure; capacitive reads the fingertip’s field. A gloved hand typically works on the first and typically fails on the second — a conversion choice, not a merit badge.' },
    { kind: 'para', text: 'The grid is the touchscreen’s arithmetic. Whatever the physics, the report is the same: a **coordinate** — a pair of numbers naming a position on the screen’s grid. The screen is itself a grid of picture elements (you will meet the **pixel** formally in the scanner section below, and the whole grid from the output side in lesson 2.2, ‘Output Devices: Screens, Printers and Sound’). A touch is located as a position on that grid. The boundary moment deserves its own sentence: the same glass is an output device when it shows, and an input device when it is touched. One surface, two directions — the handshake folded flat.' },
    { kind: 'terms', items: [
      { term: 'Resistive touchscreen', def: 'a screen of two bendy layers with a gap between; pressure closes them, and the touch position is read from the contact.' },
      { term: 'Capacitive touchscreen', def: 'a screen whose face carries an electrical field; a bare fingertip disturbs it, and the spot of disturbance is located.' },
      { term: 'Multi-touch', def: 'a touchscreen’s ability to report several touches at once — the capacitive era’s signature, opened in 2007.' },
    ] },

    // ================================================================
    // 5. SCANNERS
    // ================================================================
    { kind: 'heading', text: 'Scanners: Reading a Page One Line at a Time' },
    { kind: 'para', text: 'A scanner is the machine reading a page the way your eye does: light in, numbers out. Take the flatbed apart at concept level. It has four working parts. A **lamp** — a bright, usually cold, strip of light — lights up one line of the page. A **mirror** bounces the reflected light. A **lens** focuses it. And a **CCD line sensor** — a slim strip of light-sensitive cells — measures the brightness of that one line, cell by cell. The CCD is the heart of the device: the charge-coupled device was invented in 1969 at Bell Labs by Willard Boyle and George E. Smith, and the two shared the 2009 Nobel Prize in Physics for it. A machine part — with a Nobel on its shelf.' },
    { kind: 'callout', tone: 'historical', title: 'The CCD and its Nobel', text: 'The charge-coupled device — the CCD — was invented in 1969 at Bell Labs by Willard Boyle and George E. Smith. The two shared the 2009 Nobel Prize in Physics for it. Every scanner line-sensor and every camera chip in this lesson stands on that one 1969 strip of silicon.' },
    { kind: 'para', text: 'The sweep is the geometry. The whole optical head — lamp, mirror, lens, CCD strip — slides down the page, top to bottom, one line at a time. That is the **raster sweep** — the same line-by-line idea you will meet again from the output side in lesson 2.2, ‘Output Devices: Screens, Printers and Sound’. Figure 3 draws it. The head is mid-sweep; the strip it has already passed is filled with a measured pixel grid; the strip below is still waiting; the dashed arrow shows the direction of travel. Each pass yields one row of measurements. The rows stack into the full grid. So scanning is not one photograph — it is many one-line measurements, stacked.' },
    { kind: 'figure', caption: 'Figure 3. The flatbed raster at work: the lamp–mirror–lens–CCD head sweeps the page top to bottom, one line per pass. The strip already measured fills with a pixel grid — and the zoom at right shows eight-by-six measured squares, one measured number each.', svg: in21ScannerRasterSvg() },
    { kind: 'para', text: 'Resolution is where the arithmetic lives. It is quoted in **DPI — dots per inch**, and on a scanner the ‘dot’ is one measured sample (you will meet it everywhere below as the pixel). Take a US Letter page, $8.5$ inches by $11$ inches, scanned at $300$ DPI — an ordinary setting. The width becomes $8.5 \\times 300 = 2550$ measured columns. The height becomes $11 \\times 300 = 3300$ measured rows. The census is $2550 \\times 3300 = 8{,}415{,}000$ pixels. One page, one ordinary setting: more than eight million measured squares. Now rescan the same page at $600$ DPI: $8.5 \\times 600 = 5100$ and $11 \\times 600 = 6600$, so the census is $5100 \\times 6600 = 33{,}660{,}000$ pixels — four times as many, exactly. Hold that word ‘exactly’. It is this section’s law, and the derivation proves it.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — resolution (DPI)', text: '`Resolution`, quoted as `DPI` (dots per inch), is said to be the number of separate samples a scanner measures along each inch of the page. In five-year-old words: DPI is how finely the ruler is marked — more marks per inch means more little squares, and more numbers. Thus a 300-DPI scan of an $8.5$-inch-by-$11$-inch page measures $8.5 \\times 300 = 2550$ columns and $11 \\times 300 = 3300$ rows, and the census of measured squares follows by multiplication.' },
    { kind: 'example', title: 'Illustration 5. Counting the pixels of one scanned page.', steps: [
      'Take a US Letter page: $8.5$ inches wide, $11$ inches tall, scanned at $300$ DPI.',
      'Multiply the width by the DPI: $8.5 \\times 300 = 2550$ pixels across.',
      'Multiply the height by the DPI: $11 \\times 300 = 3300$ pixels down.',
      'Now, take the area: $2550 \\times 3300 = 8{,}415{,}000$ pixels.',
      'Hence one ordinary page at one ordinary setting carries $8{,}415{,}000$ measured squares — and the same page at $600$ DPI carries $5100 \\times 6600 = 33{,}660{,}000$.',
    ] },
    { kind: 'derivation', title: 'The DPI ×4 law: why doubling resolution quadruples the census', statement: 'Take a page of any size. Scan it at $D$ DPI, and again at $2D$ DPI. The second scan holds exactly four times as many pixels as the first — whatever the page’s dimensions.', steps: [
      { label: 'Set up the census at D', formula: 'N(D) = (W \\cdot D)\\,(H \\cdot D)', explanation: 'A page $W$ inches wide and $H$ inches tall becomes $W \\cdot D$ measured columns and $H \\cdot D$ measured rows — columns times rows gives the census.' },
      { label: 'Double the resolution', formula: 'N(2D) = (W \\cdot 2D)\\,(H \\cdot 2D)', explanation: 'The same page at double the DPI: every linear count — width and height alike — is now measured twice as finely.' },
      { label: 'Regroup the factors', formula: 'N(2D) = (2 \\cdot WD)\\,(2 \\cdot HD) = 4\\,(WD)(HD)', explanation: 'Pull the twos out front: one two from the width, one from the height, and $2 \\times 2 = 4$.' },
      { label: 'Read the geometry', formula: 'N(2D) = 4\\,N(D)', explanation: 'The pixel census is an area, and area grows with the square of its length — tiles on a floor learn the same law when the tiles shrink.' },
    ], result: 'N(2D) = 4\\,N(D): doubling the DPI exactly quadruples the pixel count, for every page size — the ×4 law.' },
    { kind: 'example', title: 'Illustration 6. Double the DPI — and the census quadruples.', steps: [
      'Take a $1$-inch square scanned at $300$ DPI: it holds $300 \\times 300 = 90{,}000$ pixels.',
      'Now, rescan the same square at $600$ DPI: $600 \\times 600 = 360{,}000$ pixels.',
      'Compare: $360{,}000 \\div 90{,}000 = 4$ — exactly four times as many.',
      'Check the sides: the width in pixels doubled ($300 \\to 600$), the height doubled too, and $2 \\times 2 = 4$.',
      'Hence doubling DPI doubles each linear count and quadruples the pixel census — the ×4 law at work on the smallest page there is.',
    ] },
    { kind: 'equation', latex: 'N(2D) = 4\\,N(D) \\tag{2}', note: 'The ×4 law: double the DPI of any scan, and the pixel census exactly quadruples — area grows with the square of the length.' },
    { kind: 'formula', name: 'The pixel census law', latex: 'N = W \\times H', note: 'Pixels in a scan or frame: width times height, each already multiplied by the DPI when scanning — 2550 x 3300 gives 8,415,000 little squares.' },
    { kind: 'formula', name: 'The DPI ×4 law', latex: 'N(2D) = 4\\,N(D)', note: 'Double the DPI, and each linear count doubles while the census quadruples — 8,415,000 at 300 DPI becomes 33,660,000 at 600 DPI.' },
    { kind: 'callout', tone: 'warn', title: 'Caution — pixels are not detail', text: 'The ×4 law is honest arithmetic about sampling — never a promise about information. Double the DPI, and you quadruple the pixels of the page as it is, fuzz and all. A blurry original, rescanned at 600 DPI, holds four times the pixels of blur. More pixels do not make a blurry page smarter. Pixels measure the sampling; the page supplies the detail. (The same caution returns in lesson 2.2, from the screen’s side of the boundary.)' },
    { kind: 'para', text: 'Colour deserves its own small census. A scanner measures brightness. To see colour, it typically splits the light into three filtered passes — or uses a **tri-linear sensor**: three CCD strips side by side. One pass, three measurements. Either way, each pixel ends up with three numbers, typically eight bits each: $2^8 = 256$ levels per channel, and three channels give $256 \\times 256 \\times 256 = 2^{24} = 16{,}777{,}216$ distinguishable values per pixel. Did chapter 1 teach you the powers of two? Good — this is where they clock in for work. The machine’s census of colour is a powers-of-two census. Illustration 7 climbs it.' },
    { kind: 'example', title: 'Illustration 7. Three colour channels, twenty-four bits — one census.', steps: [
      'Take a scanner that stores colour at $24$ bits per pixel — typically $8$ bits for each of three colour channels.',
      'One $8$-bit channel distinguishes $2^8 = 256$ levels.',
      'Combine three channels: $256 \\times 256 \\times 256 = 2^{24} = 16{,}777{,}216$ distinguishable values.',
      'So, every pixel names one value out of $16{,}777{,}216$ — chapter 1’s powers-of-two census, returning at the boundary.',
      'Hence $24$-bit colour means $16{,}777{,}216$ values per pixel, $256$ levels per channel.',
    ] },
    { kind: 'formula', name: 'The colour depth law', latex: 'C = 2^{24} = 16{,}777{,}216', note: '24-bit colour: 256 levels per channel, across three channels — the powers-of-two census of colour.' },
    { kind: 'para', text: 'Two honest names before we leave the glass. First: resolution is not the same as detail — the caution above holds that line. Second: **OCR — optical character recognition** — is software, not a device. It turns pictures of characters back into characters themselves. And it is the doorstep of chapter 3’s codes, where a ‘character’ becomes a number by agreement. The scanner’s business ends at faithful numbers. Interpretation is downstream software’s business — and the next section’s camera shares exactly that division of labour.' },
    { kind: 'terms', items: [
      { term: 'CCD (charge-coupled device)', def: 'the light-measuring strip invented at Bell Labs in 1969 by Willard Boyle and George E. Smith — two inventors who shared the 2009 Nobel Prize in Physics.' },
      { term: 'Raster sweep', def: 'the line-by-line reading of a page — one measured line per pass, rows stacking into the full grid.' },
      { term: 'DPI (dots per inch)', def: 'the fineness of a scan — samples measured along each inch; 300 DPI on US Letter gives 2550 x 3300 = 8,415,000 pixels.' },
      { term: 'OCR (optical character recognition)', def: 'software that turns pictures of characters back into characters — the doorstep of chapter 3’s codes.' },
      { term: 'Tri-linear sensor', def: 'three CCD strips lying side by side — three colour channels measured in one pass, instead of three filtered passes.' },
    ] },

    // ================================================================
    // 6. CAMERAS AND WEBCAMS
    // ================================================================
    { kind: 'heading', text: 'Cameras and Webcams: a Grid of Light Counters' },
    { kind: 'para', text: 'A camera is an input device. Does that sentence surprise you? Test it against the definition above: light arrives from the world, and numbers cross the boundary into the machine. The anatomy is one line of optics and one grid. A **lens** focuses the scene onto a sensor grid. Each cell of that grid — the CCD you just met, or its cousin **CMOS** — measures the light landing on it. One cell, one number. A whole grid of cells, a whole grid of numbers. A digital photograph is exactly that: a grid of measured values. And it is the doorstep on which chapter 3’s representation of images will stand.' },
    { kind: 'para', text: 'The census runs in pixels, and three rungs cover the honest ladder. A **VGA** frame — the old webcam standard — is $640 \\times 480 = 307{,}200$ pixels. A 720p frame is $1280 \\times 720 = 921{,}600$ pixels. A 1080p frame is $1920 \\times 1080 = 2{,}073{,}600$ pixels — the same census that lesson 2.2, ‘Output Devices: Screens, Printers and Sound’, will meet from the screen’s side of the boundary. Table 2 lays the ladder out. Every rung is the same width-times-height law you used on the scanner — which is why the camera inherits the scanner’s arithmetic wholesale.' },
    { kind: 'table', caption: 'Table 2. The resolution ladder — the pixel census a webcam meets, rung by rung; lesson 2.2 meets the same ladder again from the screen’s side.', head: ['Frame', 'Grid (width x height)', 'Pixel census'], rows: [
      ['VGA', '640 x 480', '307,200 pixels'],
      ['720p', '1280 x 720', '921,600 pixels'],
      ['1080p', '1920 x 1080', '2,073,600 pixels'],
    ] },
    { kind: 'example', title: 'Illustration 8. Counting the pixels of a high-definition frame.', steps: [
      'Take a 1080p frame: $1920$ pixels wide and $1080$ pixels tall.',
      'Multiply: $1920 \\times 1080 = 2{,}073{,}600$ pixels.',
      'Compare with 720p: $1280 \\times 720 = 921{,}600$ pixels.',
      'So, climbing from 720p to 1080p more than doubles the census — $2{,}073{,}600$ against $921{,}600$.',
      'Hence one 1080p frame carries $2{,}073{,}600$ pixel values — the same census lesson 2.2 meets from the screen’s side.',
    ] },
    { kind: 'para', text: 'And the webcam’s first witness is a delight — pinned and true. The world’s first webcam watched a coffee pot. The Trojan Room coffee pot, at the University of Cambridge, was watched from 1991. Colleagues elsewhere in the building could see whether the pot was full before walking to it. The camera was switched off on 22 August 2001. The lesson inside the story is the lesson of the whole section. A camera is a sensor pointed at the world — and even the world’s most trivial light, a half-empty pot, arrives as numbers.' },
    { kind: 'callout', tone: 'historical', title: 'The first webcam watched a coffee pot', text: 'The world’s first webcam was pointed at the Trojan Room coffee pot at the University of Cambridge. It was online from 1991, so that colleagues could see whether the pot was worth the walk. The camera was switched off on 22 August 2001. Input devices begin in practicality, not grandeur: the genre’s founding witness is a half-empty pot.' },
    { kind: 'callout', tone: 'insight', title: 'Note — a scanner is a slow camera', text: 'A scanner is a slow camera: it measures one line at a time. A camera is a fast scanner: it grabs the whole grid at once. Both end in exactly the same cargo — a grid of measured values, one number per cell. Only the sweep differs.' },

    // ================================================================
    // 7. MICROPHONES
    // ================================================================
    { kind: 'heading', text: 'Microphones: Sound Becomes Numbers' },
    { kind: 'para', text: 'Sound is the last physical act on our map — and it is a wave. Air pressure rises and falls, thousands of times each second, wherever there is something to hear. The microphone’s job is to turn that pressure into numbers, and two families of mechanism do it. The **dynamic microphone** is coil-and-magnet: the wave pushes a **diaphragm** — a little drum-skin — and the drum-skin drags a coil through a magnet’s field. The moving coil induces a voltage: pressure has become an electrical signal. The **condenser microphone** is a charged plate: the wave pushes one plate of a charged capacitor, the capacitance changes, and the change is read as a voltage. Coil-and-magnet versus charged plate — both end in a voltage that mirrors the pressure.' },
    { kind: 'para', text: 'Then comes **sampling** — the digitizing beat. The machine cannot chew a smooth wave. So it measures the wave — thousands of times each second — and keeps each measurement as a number. The CD-quality standard runs at $44{,}100$ measurements per second, per channel. Stereo runs two channels — so a CD-quality stereo stream feeds the machine $44{,}100 \\times 2 = 88{,}200$ samples every second. Say the number slowly: eighty-eight thousand two hundred samples, every second, from two channels of one room. The full theory of sampling — why $44{,}100$, and what a sample can faithfully carry — belongs to lesson 2.2’s output side, where sound returns through speakers. This section needs only the conversion.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — sampling', text: '`Sampling` is said to be the act of measuring a continuous wave at regular, tiny intervals and keeping each measurement as a number. In five-year-old words: the wave is a long wiggly line, and sampling takes tiny bites of it. One bite, one number — tens of thousands of bites every second. Thus a microphone plus sampling turns a pressure wave into a stream of numbers — $44{,}100$ per second per channel at CD quality, $88{,}200$ for the two channels of stereo.' },
    { kind: 'example', title: 'Illustration 9. Sound pressure becomes a stereo census.', steps: [
      'Take CD-quality stereo: $44{,}100$ samples each second, for each channel.',
      'Count the channels: stereo means two — a left channel and a right channel.',
      'Multiply: $44{,}100 \\times 2 = 88{,}200$ samples per second in total.',
      'So, the microphone’s pressure wave has become a stream of numbers — $88{,}200$ of them every second.',
      'Hence CD-quality stereo feeds the machine $88{,}200$ samples each second.',
    ] },
    { kind: 'formula', name: 'The stereo samples law', latex: 'S = 2 \\times 44{,}100 = 88{,}200', note: 'CD-quality stereo: 44,100 samples per second per channel, times two channels — 88,200 samples every second.' },
    { kind: 'para', text: 'Depth is the census’s second half. Each sample is stored in a fixed number of bits, and the depth sets how finely the loudness can be named. An $8$-bit sample distinguishes $2^8 = 256$ levels. A $16$-bit sample distinguishes $2^{16} = 65{,}536$ — two hundred fifty-six times as many. The powers-of-two census from chapter 1 returns here too: audio depth is the same ladder as scanner colour depth, climbed in a different unit. Illustration 10 climbs it once, slowly.' },
    { kind: 'example', title: 'Illustration 10. How many loudnesses can a number name?', steps: [
      'Take a $16$-bit audio sample: each measurement is stored in $16$ bits.',
      'Count the levels: $2^{16} = 65{,}536$ distinguishable values.',
      'Compare with $8$ bits: $2^8 = 256$ levels.',
      'Divide: $65{,}536 \\div 256 = 256$ — a $16$-bit sample distinguishes $256$ times as many levels as an $8$-bit one.',
      'Hence $16$-bit audio names each loudness out of $65{,}536$ possible values — $256$ times the $256$ of $8$-bit.',
    ] },
    { kind: 'para', text: 'One honest naming closes the section. **Speech recognition** is software, not a microphone. The microphone’s business ends at samples; the software that turns those numbers back into words is another discipline’s door. The usability questions around speaking to machines belong to lesson 2.3, ‘Interacting Well: the First Usability Instincts’ — and beyond it to the shelf’s book ‘Human-Computer Interaction’. Both pick up exactly where this census stops.' },
    { kind: 'terms', items: [
      { term: 'Dynamic microphone', def: 'coil-and-magnet: the wave pushes a diaphragm (a little drum-skin), the moving coil induces a voltage — pressure becomes signal.' },
      { term: 'Condenser microphone', def: 'charged plate: the wave pushes on a charged plate pair, the capacitance changes, and the change is read as a voltage.' },
      { term: 'Sampling', def: 'taking tiny, regular bites of a smooth wave — each bite kept as a number.' },
      { term: 'Speech recognition', def: 'software that turns a microphone’s samples back into words — named here, taught elsewhere.' },
    ] },

    // ================================================================
    // 8. SENSORS AND THE WIDER CENSUS
    // ================================================================
    { kind: 'heading', text: 'Sensors: the Census Widens' },
    { kind: 'para', text: 'Step off the desk, and the census widens — but the boundary does not change. The **barcode reader** is a laser sweep over stripes. Dark stripes drink the light; light stripes bounce it back. The pattern of dark and light is read as a code — a number naming a product. The **biometric reader** is the same idea pointed at you. A fingerprint reader images the ridge pattern of a fingertip and turns it into a template of numbers. And inside the embedded chips that chapter 1’s census met — the ones inside kettles, cars and watches — sit **sensors**: temperature sensors, motion sensors, accelerometers. Each is a whole input unit scaled down to a chip’s size. A sensor is an input device the way a keyswitch is one: physical act in, number out.' },
    { kind: 'callout', tone: 'insight', title: 'Note — scale is the only difference', text: 'Chapter 1’s census met embedded chips — whole computers the size of a coin. A temperature sensor beside such a chip is the same unit as the keyboard on your desk. Only the size differs. One physical act in, one number out. The census table’s three columns — device, physical act, numbers — never change width.' },
    { kind: 'para', text: 'The census is honest about its own edges. We have walked keyboards, pointing devices, touchscreens, scanners, cameras, microphones, barcode readers, biometric readers and chip-scale sensors. That is the working census of the desktop-and-device world — deliberately a first meeting. Deeper doors — digitizer tablets, game controllers, VR gloves, instrument sensors — open elsewhere on the shelf. And every door opens onto the same boundary. What never changes, door to door, is the conversion itself: every device on the list accepts a physical act and delivers numbers.' },

    // ================================================================
    // 9. THE INPUT CENSUS (SYNTHESIS)
    // ================================================================
    { kind: 'heading', text: 'The Input Census: Every Device Is a Transducer' },
    { kind: 'para', text: 'From the above discussion, one thing follows. Every input device is, at root, one machine — a transducer stood at the boundary. It converts a physical act (a press, a slide, a touch, a sweep, a photon, a pressure) into numbers the machine can chew. The device’s name tells you the physical act. The number stream’s name — scan code, count, coordinate, pixel, sample, reading — tells you the machine’s side of the handshake. Table 3 files the whole lesson in ten rows, and the roman list beneath it is the take-away list to carry forward.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — transducer', text: 'A `transducer` is said to be any device that converts a physical quantity into another form — in this lesson’s census, into numbers a machine can chew. In five-year-old words: a transducer is a turning-into-numbers machine — whatever you do, out comes a number. Thus every input device is a transducer stood at the boundary. The keyboard transduces a press into a scan code, the mouse a slide into counts, the scanner a page into a pixel grid, the microphone a pressure wave into samples.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) Input is the cycle’s first beat: every input device carries a physical act across the boundary as numbers — the I of I→P→O→S.',
      '(ii) The keyboard reports scan codes — positions — and software, never the switch, decides the letter.',
      '(iii) Pointing devices are counters: counts per inch times inches gives counts — $800 \\times 2 = 1600$.',
      '(iv) A touch is a coordinate on a grid; on a touchscreen the same glass serves both directions of the handshake.',
      '(v) A scanner measures a page line by line; the census is width times height at the DPI — $8{,}415{,}000$ pixels at 300 DPI, $33{,}660{,}000$ at 600 DPI, exactly four times.',
      '(vi) A camera is a grid of light measurements — $921{,}600$ pixels at 720p, $2{,}073{,}600$ at 1080p — and a microphone turns pressure into samples, $88{,}200$ per second in CD-quality stereo.',
      '(vii) Every input device is a transducer: physical act in, numbers out — the whole lesson in one line.',
      '(viii) The output half of the handshake — screens, printers, sound — is lesson 2.2’s walk, begun from the other side of the same boundary.',
    ] },
    { kind: 'table', caption: 'Table 3. The input census: every device takes a physical act and turns it into numbers the machine can chew — ten rows, one law.', head: ['Device', 'Physical act it converts', 'Numbers the machine receives'], rows: [
      ['Keyboard', 'a press on a key', 'a scan code, then a character'],
      ['Mouse or touchpad', 'a slide across a surface', 'counts of motion'],
      ['Trackball', 'a roll of the ball', 'counts of motion'],
      ['Touchscreen', 'a touch, a flick', 'a coordinate pair on the grid'],
      ['Scanner', 'light reflecting off a page', 'a grid of pixel values'],
      ['Camera or webcam', 'light arriving through a lens', 'a grid of pixel values'],
      ['Microphone', 'a pressure wave in air', 'a stream of samples'],
      ['Barcode reader', 'a laser sweep over stripes', 'a code read from dark and light'],
      ['Biometric reader', 'a fingertip’s ridge pattern', 'a numeric template'],
      ['Embedded sensor', 'temperature, motion, acceleration', 'a reading — a number'],
    ] },
    { kind: 'para', text: 'The handshake now stands half-complete. You know how the human’s acts become the machine’s numbers. The other half — how the machine’s numbers become human experience again, through screens, printers and speakers — is the very next lesson, 2.2, ‘Output Devices: Screens, Printers and Sound’. It meets the same censuses (pixels, samples) from the other side. And between the two halves sits a question neither can answer alone: how should the handshake be designed, so humans stay comfortable? That is lesson 2.3, ‘Interacting Well: the First Usability Instincts’, and beyond it the shelf’s book ‘Human-Computer Interaction’. For now, one sentence carries the whole lesson. Input is a conversion — physical act in, numbers out — performed by a transducer at the boundary, one press, one count, one coordinate, one pixel, one sample at a time.' },

    // ================================================================
    // 10. EXAM CORNER
    // ================================================================
    { kind: 'heading', text: 'Exam Corner: What the Papers Ask' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner — what the papers ask', text: 'What do the papers ask here? A small, stable list. Banking and SSC-style computer-awareness papers, and school and board examinations, keep five asks (all exam-style — original items in the examination idiom, not real past-paper questions). Count them on your fingers. (i) Classify-the-device questions — ‘which of the following is an input device?’. (ii) The QWERTY history chain — devised by Sholes in the early 1870s, patent application October 1867, Remington No. 2 of 1878. (iii) The mouse’s inventor-history chain — Engelbart’s team at SRI, patent applied 1967 and received 1970, first public demo 9 December 1968. (iv) Resistive versus capacitive — pressure versus field. (v) Scanner DPI arithmetic — the ×4 census. Master the input census table above, and each of the five asks shrinks to a lookup.' },

    // ================================================================
    // 11. CHECK YOUR UNDERSTANDING (QUIZ)
    // ================================================================
    { kind: 'heading', text: 'Check Your Understanding' },
    { kind: 'quiz', items: [
      {
        q: 'Which one of the following is an input device?',
        options: ['A monitor', 'A speaker', 'A keyboard', 'A laser printer'],
        answer: 2,
        explain: 'A keyboard carries data INTO the machine: every press sends a scan code across the boundary — the very definition of an input device. A monitor and a laser printer only show or print results coming out. A speaker turns numbers into sound going out. All three are output devices — the subject of lesson 2.2. Hence only the keyboard qualifies.',
      },
      {
        q: 'You press the A key. What crosses from the keyboard into the operating system first?',
        options: ['A scan code naming the key', 'A pixel of the letter A', 'An audio sample', 'A print job'],
        answer: 0,
        explain: 'The keyboard’s controller issues a scan code — a number naming the key’s position. Only afterwards does the driver translate it into a character. A pixel is a picture element on the screen side — keyboards never send those. An audio sample belongs to a microphone’s stream, and a print job belongs to printers. Hence the first crossing is the scan code.',
      },
      {
        q: 'A page is scanned at 300 DPI and rescanned at 600 DPI. The pixel census becomes —',
        options: ['exactly 2 times larger', 'exactly 4 times larger', 'exactly 8 times larger', 'unchanged'],
        answer: 1,
        explain: 'Doubling the DPI doubles the linear count both ways — width and height — and 2 × 2 = 4, the ×4 law derived in this lesson ($8{,}415{,}000$ pixels become $33{,}660{,}000$). Two times would forget the second dimension. Eight or sixteen times has no source in the geometry. And ‘unchanged’ contradicts the arithmetic outright. Hence the census is exactly four times larger.',
      },
      {
        q: 'The IBM Simon, released on August 16, 1994, carried which kind of touchscreen?',
        options: ['A capacitive multi-touch screen', 'A resistive touchscreen', 'A laser-projected keyboard', 'A CCD line sensor'],
        answer: 1,
        explain: 'The Simon carried a 4.5-inch resistive touchscreen — the pressure-reading sandwich — and it is widely considered the first touchscreen phone. The capacitive multi-touch era opened later, in 2007, so option (a) names the wrong era. A laser-projected keyboard is an input gadget, not a screen technology. A CCD line sensor is a scanner’s measuring strip, not a touchscreen. Hence the Simon was resistive.',
      },
      {
        q: 'How many pixels does one 1920 × 1080 frame carry?',
        options: ['307,200', '921,600', '16,777,216', '2,073,600'],
        answer: 3,
        explain: 'The census is width times height: $1920 \\times 1080 = 2{,}073{,}600$ pixels. The wrong options are censuses borrowed from elsewhere in the lesson. $307{,}200$ is a VGA frame ($640 \\times 480$). $921{,}600$ is 720p ($1280 \\times 720$). $16{,}777{,}216$ is the 24-bit colour count — not a pixel census at all. Hence one 1080p frame carries $2{,}073{,}600$ pixels.',
      },
    ] },

    // ================================================================
    // 12. PRACTICE SETS (15 exercises: L1x2, L2x2, L3x3, L4x3, L5x3, L6x2)
    // ================================================================
    { kind: 'heading', text: 'Practice Sets' },
    { kind: 'para', text: 'The sets below climb the shelf’s six rungs, L1 to L6. L1 begins. L2 consolidates. L3 advances. L4 trains the examination idiom — and every L4 item is exam-style, an original item in the examination idiom, not a real past-paper question. L5 works at professional depth. L6 argues and proves. Work every solution chain with a pencil. The connectives are the method, and the figures inside the solutions are the arithmetic, drawn.' },
    { kind: 'exercises', sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'A US Letter page measures $8.5$ inches by $11$ inches. It is scanned once at $300$ DPI and once at $600$ DPI. Count the pixels of each scan, and say how the two censuses compare.',
            solution: [
              'Take the page: $8.5$ inches wide, $11$ inches tall, and scan it first at $300$ DPI.',
              'Multiply the width: $8.5 \\times 300 = 2550$ pixels across.',
              'Multiply the height: $11 \\times 300 = 3300$ pixels down.',
              'Now, take the area: $2550 \\times 3300 = 8{,}415{,}000$ pixels — the 300-DPI census.',
              'Repeat at $600$ DPI: $8.5 \\times 600 = 5100$ and $11 \\times 600 = 6600$, so the census is $5100 \\times 6600 = 33{,}660{,}000$ pixels.',
              'Compare: $33{,}660{,}000 \\div 8{,}415{,}000 = 4$ — exactly four times, the ×4 law.',
              'Hence the page holds $8{,}415{,}000$ pixels at $300$ DPI and $33{,}660{,}000$ at $600$ DPI. (The ladder figure shows the two pinned rungs side by side.)',
            ],
            answer: '300 DPI: 2550 × 3300 = 8,415,000 px; 600 DPI: 5100 × 6600 = 33,660,000 px — exactly 4×.',
            figures: [
              { caption: 'The ×4 ladder for one US Letter page: every doubling of DPI doubles the linear counts and quadruples the census — 8,415,000 at the 300-DPI rung, 33,660,000 at the 600-DPI rung.', svg: in21DpiLadderSvg() },
            ],
          },
          {
            q: 'A typist keeps up $60$ words per minute at the standard $5$ characters per word. Say the rate in characters per minute, and then in characters per second.',
            solution: [
              'Take the given rate: $60$ words per minute, at the convention of $5$ characters per word.',
              'Multiply: $60 \\times 5 = 300$ characters per minute.',
              'Now, divide by the $60$ seconds in a minute: $300 \\div 60 = 5$ characters per second.',
              'Check the scale: one character every fifth of a second — a human pace, continuous and unhurried.',
              'Hence $60$ WPM is $300$ characters per minute, or $5$ characters per second. (The strip figure shows the two conversions end to end.)',
            ],
            answer: '60 WPM × 5 = 300 characters per minute = 5 characters per second.',
            figures: [
              { caption: 'The typing-rate strip: 60 words per minute, times 5 characters per word, gives 300 characters per minute — which is 5 characters every second.', svg: in21TypingRateSvg() },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'An $800$-CPI mouse slides $2$ inches to the right. How many counts does it report? And if the same mouse slid twice as far, what would happen to the count?',
            solution: [
              'Take the mouse: its sensor reports $800$ counts for every inch of travel.',
              'Multiply by the distance: $800 \\times 2 = 1600$ counts for the $2$-inch slide.',
              'Now, think about twice the distance: twice the inches at the same CPI gives twice the counts — the count follows the distance.',
              'Check the units: counts per inch times inches leaves plain counts, a pure number the machine adds to the pointer position.',
              'Hence the $2$-inch slide reports $1600$ counts, and a slide twice as far would report twice as many. (The ruler figure shows the two inches as two 800-count segments.)',
            ],
            answer: '800 CPI × 2 inches = 1600 counts; twice the distance would give twice the counts.',
            figures: [
              { caption: 'The counting mouse: an 800-CPI sensor reports 800 counts for every inch, so the 2-inch slide reports 1600 counts in all.', svg: in21MouseCountsSvg() },
            ],
          },
          {
            q: 'Count the letters on the three QWERTY letter rows, check the total, and name the eight home keys.',
            solution: [
              'Take the three rows as printed: QWERTYUIOP, ASDFGHJKL, ZXCVBNM.',
              'Count each row: $10$, $9$ and $7$ letters.',
              'Add them: $10 + 9 + 7 = 26$ letters.',
              'Check: the English alphabet has exactly $26$ letters, none repeats across the rows, and the census closes at $26$.',
              'Hence the rows carry $26$ letters, and the home keys are A S D F … J K L ; — eight of them, with G and H between. (The strip figure shows the eight highlighted.)',
            ],
            answer: '10 + 9 + 7 = 26 letters; home keys: A S D F … J K L ; (8 keys).',
            figures: [
              { caption: 'The home row at a glance: eight highlighted home keys — A S D F … J K L ; — and G and H plain between them.', svg: in21HomeRowSvg() },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Count the pixels of a 1080p frame ($1920 \\times 1080$) and of a 720p frame ($1280 \\times 720$), then compare the two.',
            solution: [
              'Take 1080p first: $1920$ pixels wide and $1080$ pixels tall.',
              'Multiply: $1920 \\times 1080 = 2{,}073{,}600$ pixels.',
              'Now, take 720p: $1280 \\times 720 = 921{,}600$ pixels.',
              'Compare: $2{,}073{,}600$ against $921{,}600$ — the 1080p census is a little over twice the 720p census.',
              'Hence a 1080p frame carries $2{,}073{,}600$ pixels against 720p’s $921{,}600$. (The ladder figure draws all three rungs to scale.)',
            ],
            answer: '1080p: 2,073,600 px; 720p: 921,600 px — 1080p carries a little over twice as many.',
            figures: [
              { caption: 'The pixel-census ladder drawn to scale: VGA (307,200 pixels) nests inside 720p (921,600), which nests inside 1080p (2,073,600).', svg: in21ResolutionLadderSvg() },
            ],
          },
          {
            q: 'Sort each of these into input device or output device: (i) a keyboard, (ii) a monitor, (iii) a barcode reader, (iv) a speaker.',
            solution: [
              'Take each device in turn and ask only one question: does data cross INTO the machine, or OUT of it?',
              '(i) A keyboard: each press sends a scan code in — an input device.',
              '(ii) A monitor: it shows results coming out — an output device (lesson 2.2’s territory).',
              '(iii) A barcode reader: it sweeps stripes and sends a code in — an input device.',
              '(iv) A speaker: it turns numbers into sound going out — an output device.',
              'Hence (i) and (iii) are input devices; (ii) and (iv) are output devices.',
            ],
            answer: 'Input devices: the keyboard and the barcode reader; output devices: the monitor and the speaker.',
          },
          {
            q: 'A scanner stores each pixel’s colour in $24$ bits. How many colour values can one pixel tell apart, and how many levels does each colour channel carry?',
            solution: [
              'Take the $24$ bits as three $8$-bit colour channels.',
              'One channel: $2^8 = 256$ levels.',
              'Combine the three: $256 \\times 256 \\times 256 = 2^{24} = 16{,}777{,}216$ values.',
              'So, each pixel names one value out of $16{,}777{,}216$ — chapter 1’s powers-of-two census returning at the boundary.',
              'Hence $24$-bit colour gives $16{,}777{,}216$ distinguishable values per pixel, at $256$ levels per channel.',
            ],
            answer: '16,777,216 distinguishable values per pixel; 256 levels per channel.',
          },
        ],
      },
      {
        level: 'L4',
        questions: [
          {
            q: 'Exam-style (an original item in the examination idiom, not a real past-paper question): Which of the following is an input device? (a) a plotter (b) a trackball (c) a line printer (d) a visual display unit.',
            solution: [
              'Test each option with the one question that matters: does it carry data into the machine?',
              '(a) A plotter draws on paper — output. So, (a) fails.',
              '(b) A trackball is a mouse turned upside down: rolling the ball sends counts in — input. So, (b) passes.',
              '(c) A line printer prints lines of output. So, (c) fails.',
              '(d) A visual display unit shows output. So, (d) fails.',
              'Hence (b) the trackball is the input device.',
            ],
            answer: '(b) the trackball.',
          },
          {
            q: 'Exam-style (an original item in the examination idiom, not a real past-paper question): The first public demonstration of the computer mouse took place — (a) at SRI in 1970, when the patent was granted (b) on 9 December 1968, at the ACM/IEEE Fall Joint Computer Conference in San Francisco (c) in October 1867, with the QWERTY patent application (d) in 1878, with the Remington No. 2.',
            solution: [
              'Recall the mouse’s paper trail: Engelbart’s team at SRI applied for the patent in 1967 and received it in 1970 — so (a) mixes up the grant with the demo.',
              'The demonstration itself: 9 December 1968, at the ACM/IEEE Fall Joint Computer Conference in San Francisco — the ‘Mother of All Demos’. So, (b) matches.',
              'October 1867 belongs to Sholes’s QWERTY patent application, decades before the electronic mouse. So, (c) fails.',
              '1878 belongs to the Remington No. 2 typewriter. So, (d) fails.',
              'Hence (b) is correct.',
            ],
            answer: '(b) 9 December 1968, at the ACM/IEEE Fall Joint Computer Conference in San Francisco.',
          },
          {
            q: 'Exam-style (an original item in the examination idiom, not a real past-paper question): A US Letter page ($8.5$ in $\\times$ $11$ in) is scanned at $300$ DPI. The pixel census is — (a) $8{,}415{,}000$ (b) $921{,}600$ (c) $33{,}660{,}000$ (d) $307{,}200$.',
            solution: [
              'Set up the census: $8.5 \\times 300 = 2550$ across, and $11 \\times 300 = 3300$ down.',
              'Multiply: $2550 \\times 3300 = 8{,}415{,}000$. So, (a) matches.',
              '(b) $921{,}600$ is the 720p frame census — a different device entirely. So, (b) fails.',
              '(c) $33{,}660{,}000$ is the same page at $600$ DPI — right page, wrong setting. So, (c) fails.',
              '(d) $307{,}200$ is a VGA frame. So, (d) fails.',
              'Hence (a) $8{,}415{,}000$ pixels.',
            ],
            answer: '(a) 8,415,000 pixels.',
          },
        ],
      },
      {
        level: 'L5',
        questions: [
          {
            q: 'CD-quality stereo audio is sampled at $44{,}100$ samples per second per channel. Count the total samples the machine receives each second, and explain why the count doubles.',
            solution: [
              'Take the per-channel rate: $44{,}100$ samples every second, for one channel.',
              'Count the channels: stereo means two — a left channel and a right channel.',
              'Multiply: $44{,}100 \\times 2 = 88{,}200$ samples per second.',
              'Check the doubling: two channels each feeding $44{,}100$ per second — so the total is twice the single-channel census.',
              'Hence the machine chews $88{,}200$ samples every second of stereo audio. (The ruler figure lays the second out schematically, both lanes drawn.)',
            ],
            answer: '44,100 × 2 = 88,200 samples per second.',
            figures: [
              { caption: 'One second of CD-quality stereo, drawn schematically: two channels of 44,100 ticks each — 88,200 samples in all (not to scale).', svg: in21SamplingRulerSvg() },
            ],
          },
          {
            q: 'An audio sample stored in $16$ bits can tell apart how many loudness levels? And how many times more than an $8$-bit sample?',
            solution: [
              'Take the sample depth: $16$ bits per measurement.',
              'Count the levels: $2^{16} = 65{,}536$.',
              'Compare with $8$ bits: $2^8 = 256$ levels.',
              'Divide: $65{,}536 \\div 256 = 256$ — two hundred fifty-six times as many.',
              'Hence a $16$-bit sample distinguishes $65{,}536$ levels — $256$ times the $256$ of an $8$-bit sample.',
            ],
            answer: '65,536 levels; 256 times the 256 levels of 8-bit.',
          },
          {
            q: 'A VGA webcam frame is $640 \\times 480$ pixels. Count its pixels, and work out how many VGA censuses fit inside one 720p frame’s census.',
            solution: [
              'Take the VGA frame: $640$ wide and $480$ tall.',
              'Multiply: $640 \\times 480 = 307{,}200$ pixels.',
              'Now, take 720p: $1280 \\times 720 = 921{,}600$ pixels.',
              'Divide: $921{,}600 \\div 307{,}200 = 3$ — exactly three VGA censuses.',
              'Hence a VGA frame carries $307{,}200$ pixels, and exactly three of those censuses fit inside one 720p frame.',
            ],
            answer: 'VGA: 307,200 pixels; 921,600 ÷ 307,200 = 3 — three VGA censuses per 720p frame.',
          },
        ],
      },
      {
        level: 'L6',
        questions: [
          {
            q: 'Prove, from the geometry of area alone, that doubling the DPI of any scan multiplies the pixel count by exactly $4$ — whatever the page’s size.',
            solution: [
              'Take any page $W$ inches by $H$ inches, scanned at $D$ DPI.',
              'Its census is $N(D) = (W \\cdot D)(H \\cdot D)$ — width-pixels times height-pixels.',
              'Now, double the DPI: $N(2D) = (W \\cdot 2D)(H \\cdot 2D)$.',
              'Regroup: $N(2D) = (2 \\cdot WD)(2 \\cdot HD) = 4\\,(WD)(HD) = 4\\,N(D)$.',
              'Check the essence: each linear factor doubles, and $2 \\times 2 = 4$ — the census is an area, and area scales with the square of the linear scale.',
              'Hence $N(2D) = 4\\,N(D)$ for every page size — the ×4 law, proved from area alone.',
            ],
            answer: 'N(2D) = 4 N(D): doubling the DPI exactly quadruples the pixel count, for any page.',
          },
          {
            q: 'Argue that every input device met in this lesson — keyboard, mouse, touchscreen, scanner, camera, microphone, sensor — is at heart a transducer: a physical act turned into numbers. Back the claim with the census.',
            solution: [
              'Take the definition: a transducer converts a physical quantity into another form — here, into numbers a machine can chew.',
              'The keyboard converts a press into a scan code — a number naming a key.',
              'The mouse converts a slide into counts; the touchscreen converts a touch into a coordinate pair on a grid.',
              'The scanner converts reflected light into a pixel grid; the camera converts arriving light into pixel values.',
              'The microphone converts a pressure wave into samples; the sensor converts temperature or motion into a reading.',
              'So, in every case a physical act on one side of the boundary becomes a number stream on the other — the input census table is the same three columns ten times over.',
              'Hence the whole lesson is one idea: every input device is a transducer, and the handshake is a conversion.',
            ],
            answer: 'Every input device converts a physical act into numbers — the definition of a transducer; the census table confirms it row by row.',
          },
        ],
      },
    ] },
  ],
}

// ------------------------------------------------------------------
// lesson 2.2 — authored by the CS RUN 3 swarm (the cf22 agent), integrated verbatim
// ------------------------------------------------------------------

// ==================================================================
// BODY FIGURE 1 — the output half of the human handshake (mirror of 2.1)
// ==================================================================
function out22HandshakeSvg(): string {
  // computed geometry: left box (machine side) | boundary rail | three crossing lanes
  const VW = 720
  const VH = 330
  const M = 16
  const railX = 208
  const railTop = 42
  const railBottom = VH - 14
  const lane0 = 78
  const laneGap = 96
  const boxW = 158
  const boxH = 84
  const boxX = M
  const boxY = (VH - boxH) / 2
  const chipW = 168
  const chipH = 52
  const chipX = railX + 60
  const senseX = 540
  const senseW = 164
  const senseH = 52
  const FS_HEAD = 14
  const FS_T = 12
  const FS_S = 11
  const FS_C = 10
  const SW_BOX = 1.8
  const SW_ARROW = 1.8
  const arrowLen = 9
  const lanes = [0, 1, 2].map((i) => lane0 + i * laneGap)
  const med = [
    { head: 'light', sub: 'the pixel grid', sense: ['the eye'] },
    { head: 'ink', sub: 'the printed page', sense: ['the paper', 'in your hand'] },
    { head: 'pressure', sub: 'the sound wave', sense: ['the ear'] }
  ]
  const p: string[] = []
  p.push(`<svg viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The output side of the human handshake: a box of numbers the machine finished with sits on the left; the boundary rail of the output unit, the cycle’s third beat, stands in the middle; three arrows cross it to the right — light from the pixel grid landing on the eye, ink from the printed page landing on the paper in your hand, and pressure from the sound wave landing on the ear.">`)
  // machine-side box
  p.push(`<rect x="${boxX}" y="${boxY}" width="${boxW}" height="${boxH}" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="${SW_BOX}"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${boxX + boxW / 2}" y="${boxY - 12}" text-anchor="middle" font-size="${FS_C}" fill="#334155">the machine’s side</text>`)
  const boxLines = ['numbers the', 'machine finished', 'with']
  boxLines.forEach((t, i) => {
    p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${boxX + boxW / 2}" y="${boxY + 34 + i * 18}" text-anchor="middle" font-size="${FS_T}" font-weight="600" fill="#1e293b">${t}</text>`)
  })
  // boundary rail
  p.push(`<rect x="${railX - 5}" y="${railTop}" width="10" height="${railBottom - railTop}" rx="5" fill="#94a3b8" stroke="#d97706" stroke-width="${SW_BOX}"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${railX}" y="20" text-anchor="middle" font-size="${FS_T}" font-weight="600" fill="#334155">the output unit</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${railX}" y="34" text-anchor="middle" font-size="${FS_C}" fill="#334155">the cycle’s third beat</text>`)
  // three crossing lanes
  med.forEach((m, i) => {
    const y = lanes[i]
    // arrow 1: rail → chip
    const a1x1 = railX + 12
    const a1x2 = chipX - 6
    p.push(`<line x1="${a1x1}" y1="${y}" x2="${a1x2 - arrowLen}" y2="${y}" stroke="#d97706" stroke-width="${SW_ARROW}"/>`)
    p.push(`<polygon points="${a1x2},${y} ${a1x2 - arrowLen},${y - 5} ${a1x2 - arrowLen},${y + 5}" fill="#d97706"/>`)
    // the medium chip (light / ink / pressure)
    p.push(`<rect x="${chipX}" y="${y - chipH / 2}" width="${chipW}" height="${chipH}" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
    p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${chipX + chipW / 2}" y="${y - 2}" text-anchor="middle" font-size="${FS_HEAD}" font-weight="700" fill="#1e293b">${m.head}</text>`)
    p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${chipX + chipW / 2}" y="${y + 16}" text-anchor="middle" font-size="${FS_S}" fill="#64748b">${m.sub}</text>`)
    // arrow 2: chip → human sense box
    const a2x1 = chipX + chipW + 8
    const a2x2 = senseX - 8
    p.push(`<line x1="${a2x1}" y1="${y}" x2="${a2x2 - arrowLen}" y2="${y}" stroke="#d97706" stroke-width="${SW_ARROW}"/>`)
    p.push(`<polygon points="${a2x2},${y} ${a2x2 - arrowLen},${y - 5} ${a2x2 - arrowLen},${y + 5}" fill="#d97706"/>`)
    // the human sense box
    p.push(`<rect x="${senseX}" y="${y - senseH / 2}" width="${senseW}" height="${senseH}" rx="10" fill="#ffffff" stroke="#059669" stroke-width="2"/>`)
    if (m.sense.length === 1) {
      p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${senseX + senseW / 2}" y="${y + 4}" text-anchor="middle" font-size="${FS_T}" font-weight="600" fill="#1e293b">${m.sense[0]}</text>`)
    } else {
      p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${senseX + senseW / 2}" y="${y - 2}" text-anchor="middle" font-size="${FS_T}" font-weight="600" fill="#1e293b">${m.sense[0]}</text>`)
      p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${senseX + senseW / 2}" y="${y + 14}" text-anchor="middle" font-size="${FS_T}" font-weight="600" fill="#1e293b">${m.sense[1]}</text>`)
    }
  })
  p.push(`</svg>`)
  return p.join('')
}

// ==================================================================
// BODY FIGURE 2 — the pixel census (macro-grid + census strip + zoom)
// ==================================================================
function out22PixelGridSvg(): string {
  // computed geometry: 16×9 schematic lattice, census strip, one zoomed pixel
  const VW = 720
  const VH = 400
  const COLS = 16
  const ROWS = 9
  const CELL = 16
  const GX = 40
  const GY = 92
  const GW = COLS * CELL
  const GH = ROWS * CELL
  const censusX = GX + GW + 40
  const bigS = 84
  const bigX = 336
  const bigY = 268
  const sub = bigS / 3
  const hiCol = 12
  const hiRow = 4
  const hiX = GX + hiCol * CELL
  const hiY = GY + hiRow * CELL
  const subFills = ['#dc2626', '#64748b', '#059669']
  const subNames = ['R', 'G', 'B']
  const p: string[] = []
  p.push(`<svg viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The pixel census: a schematic 16-by-9 macro-grid of small squares stands for the real screen lattice of 1920 by 1080 pixels; a side strip computes the census, 1920 times 1080 equals 2,073,600 pixels, and checks 1920 times 9 equals 1080 times 16 equals 17,280 — exactly 16 to 9; one lattice cell is magnified to show a pixel made of three sub-lamps R, G and B, each showing one colour at a time.">`)
  // the macro-grid
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${GX}" y="${GY - 16}" font-size="11" fill="#059669">a 16 × 9 macro-grid — schematic, not the real scale</text>`)
  p.push(`<rect x="${GX}" y="${GY}" width="${GW}" height="${GH}" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>`)
  for (let i = 1; i < COLS; i++) {
    p.push(`<line x1="${GX + i * CELL}" y1="${GY}" x2="${GX + i * CELL}" y2="${GY + GH}" stroke="#94a3b8" stroke-width="1.2"/>`)
  }
  for (let j = 1; j < ROWS; j++) {
    p.push(`<line x1="${GX}" y1="${GY + j * CELL}" x2="${GX + GW}" y2="${GY + j * CELL}" stroke="#94a3b8" stroke-width="1.2"/>`)
  }
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${GX + GW / 2}" y="${GY + GH + 20}" text-anchor="middle" font-size="11" fill="#059669">16 columns across × 9 rows down</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${GX + GW / 2}" y="${GY + GH + 38}" text-anchor="middle" font-size="11" fill="#64748b">the real grid: 1920 across × 1080 down — 2,073,600 lamps</text>`)
  // the census strip
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${censusX}" y="100" font-size="11" fill="#059669">the pixel census</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${censusX}" y="126" font-size="15" font-weight="700" fill="#1e293b">1920 × 1080</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${censusX}" y="150" font-size="15" font-weight="700" fill="#1e293b">= 2,073,600 pixels</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${censusX}" y="180" font-size="11" fill="#059669">the exact 16:9 check</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${censusX}" y="204" font-size="13" fill="#1e293b">1920 × 9 = 1080 × 16</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${censusX}" y="228" font-size="13" fill="#64748b">= 17,280 — exactly 16:9</text>`)
  // the highlighted cell and its connector
  p.push(`<rect x="${hiX}" y="${hiY}" width="${CELL}" height="${CELL}" fill="none" stroke="#7c3aed" stroke-width="2"/>`)
  const hx = hiX + CELL / 2
  const hy = hiY + CELL / 2
  const tx = bigX + bigS / 2
  const ty = bigY - 4
  p.push(`<line x1="${hx}" y1="${hy}" x2="${tx}" y2="${ty}" stroke="#d97706" stroke-width="1.6" stroke-dasharray="5,4"/>`)
  // the zoomed pixel with three sub-lamps
  p.push(`<rect x="${bigX}" y="${bigY}" width="${bigS}" height="${bigS}" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>`)
  for (let k = 0; k < 3; k++) {
    p.push(`<rect x="${bigX + k * sub}" y="${bigY}" width="${sub}" height="${bigS}" fill="${subFills[k]}"/>`)
    p.push(`<text x="${bigX + k * sub + sub / 2}" y="${bigY + bigS / 2 + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">${subNames[k]}</text>`)
  }
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${bigX + bigS + 16}" y="${bigY + 22}" font-size="12" font-weight="600" fill="#1e293b">one pixel, zoomed</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${bigX + bigS + 16}" y="${bigY + 40}" font-size="11" fill="#64748b">three sub-lamps — R, G, B</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${bigX + bigS + 16}" y="${bigY + 56}" font-size="10" fill="#64748b">each shows one colour at a time</text>`)
  p.push(`</svg>`)
  return p.join('')
}

// ==================================================================
// BODY FIGURE 3 — the laser printer’s six-beat ring
// ==================================================================
function out22PrinterLaserSvg(): string {
  // computed geometry: six nodes on a circle, clockwise arcs, central drum, paper path
  const VW = 720
  const VH = 460
  const CX = 360
  const CY = 240
  const R = 132
  const NR = 36
  const GAP = 0.31 // radians of clearance either side of each node
  const beats = ['charge', 'write', 'develop', 'transfer', 'fuse', 'clean']
  const ang = beats.map((_, k) => ((-90 + k * 60) * Math.PI) / 180)
  const nx = ang.map((a) => CX + R * Math.cos(a))
  const ny = ang.map((a) => CY + R * Math.sin(a))
  const p: string[] = []
  p.push(`<svg viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The laser printer’s six-beat print cycle drawn as a clockwise ring of six nodes: charge the drum, write with the laser, develop with toner, transfer to paper, fuse with heat, clean the drum; the drum cylinder sits at the centre; the paper path enters at the transfer beat and the warm page exits at the fuse beat — pages come out warm.">`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${CX}" y="24" text-anchor="middle" font-size="11" fill="#059669">the six-beat print cycle — clockwise</text>`)
  // clockwise arcs between consecutive beats (arrowheads point along the travel)
  for (let k = 0; k < beats.length; k++) {
    const a1 = ang[k] + GAP
    const a2 = ang[(k + 1) % beats.length] - GAP
    const sx = CX + R * Math.cos(a1)
    const sy = CY + R * Math.sin(a1)
    const ex = CX + R * Math.cos(a2)
    const ey = CY + R * Math.sin(a2)
    p.push(`<path d="M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${R} ${R} 0 0 1 ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="#d97706" stroke-width="2"/>`)
    const tX = -Math.sin(a2)
    const tY = Math.cos(a2)
    const nX = Math.cos(a2)
    const nY = Math.sin(a2)
    const tipX = ex + tX * 2
    const tipY = ey + tY * 2
    const b1X = tipX - tX * 10 + nX * 4.5
    const b1Y = tipY - tY * 10 + nY * 4.5
    const b2X = tipX - tX * 10 - nX * 4.5
    const b2Y = tipY - tY * 10 - nY * 4.5
    p.push(`<polygon points="${tipX.toFixed(1)},${tipY.toFixed(1)} ${b1X.toFixed(1)},${b1Y.toFixed(1)} ${b2X.toFixed(1)},${b2Y.toFixed(1)}" fill="#d97706"/>`)
  }
  // the six beat nodes
  beats.forEach((b, k) => {
    p.push(`<circle cx="${nx[k].toFixed(1)}" cy="${ny[k].toFixed(1)}" r="${NR}" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
    p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${nx[k].toFixed(1)}" y="${(ny[k] - 8).toFixed(1)}" text-anchor="middle" font-size="10" fill="#64748b">${k + 1}</text>`)
    p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${nx[k].toFixed(1)}" y="${(ny[k] + 12).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${b}</text>`)
  })
  // the drum cylinder at the centre
  p.push(`<rect x="${CX - 24}" y="${CY - 6}" width="48" height="44" fill="#ffffff" stroke="#059669" stroke-width="2"/>`)
  p.push(`<ellipse cx="${CX}" cy="${CY + 38}" rx="24" ry="10" fill="#ffffff" stroke="#059669" stroke-width="2"/>`)
  p.push(`<ellipse cx="${CX}" cy="${CY - 6}" rx="24" ry="10" fill="#ffffff" stroke="#059669" stroke-width="2"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${CX}" y="${CY + 66}" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">the drum</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${CX}" y="${CY + 82}" text-anchor="middle" font-size="10" fill="#334155">turns through the six beats</text>`)
  // the paper path: enters at transfer (bottom node), exits warm at fuse (lower-left node)
  const transferIdx = 3
  const fuseIdx = 4
  const entryTop = ny[transferIdx] + NR + 2
  p.push(`<rect x="${CX - 24}" y="${entryTop.toFixed(1)}" width="48" height="${(VH - 8 - entryTop).toFixed(1)}" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${CX + 58}" y="${(entryTop + 24).toFixed(1)}" font-size="10" fill="#64748b">paper enters at transfer</text>`)
  const fuseLX = nx[fuseIdx] - NR - 14 // 14px of clear air between the exit strip and the fuse node's stroke (the VLM-audit fix: 2px abutted)
  const exitY = ny[fuseIdx] - 10
  p.push(`<rect x="16" y="${exitY.toFixed(1)}" width="${(fuseLX - 16).toFixed(1)}" height="22" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="16" y="${(exitY - 8).toFixed(1)}" font-size="10" fill="#7c3aed">pages come out warm</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(16 + (fuseLX - 16) / 2).toFixed(1)}" y="${(exitY + 14).toFixed(1)}" text-anchor="middle" font-size="10" fill="#d97706">the warm page exits at fuse</text>`)
  p.push(`</svg>`)
  return p.join('')
}

// ==================================================================
// SOLUTION FIGURE A — the census strip (1366 × 768)
// ==================================================================
function out22CensusStripSvg(): string {
  // computed left-to-right cursor layout: 1366 | × | 768 | = | 1,049,088
  const VW = 660
  const VH = 132
  const y0 = 66
  const chipH = 46
  const x1 = 28
  const w1 = 96
  const x2 = x1 + w1 + 34
  const x3 = x2 + 34
  const w3 = 84
  const x4 = x3 + w3 + 34
  const x5 = x4 + 40
  const w5 = 168
  const p: string[] = []
  p.push(`<svg viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The census strip for the honest 16:9 cousin: 1366 times 768 equals 1,049,088 pixels, drawn as a multiplication strip of two chips, a times sign, an equals sign, and the result chip.">`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x1}" y="26" font-size="10" fill="#059669">the census strip: the honest 16:9 cousin</text>`)
  p.push(`<rect x="${x1}" y="${y0 - chipH / 2}" width="${w1}" height="${chipH}" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x1 + w1 / 2}" y="${y0 + 5}" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">1366</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x2}" y="${y0 + 5}" text-anchor="middle" font-size="15" font-weight="700" fill="#64748b">×</text>`)
  p.push(`<rect x="${x3}" y="${y0 - chipH / 2}" width="${w3}" height="${chipH}" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x3 + w3 / 2}" y="${y0 + 5}" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">768</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x4}" y="${y0 + 5}" text-anchor="middle" font-size="15" font-weight="700" fill="#64748b">=</text>`)
  p.push(`<rect x="${x5}" y="${y0 - chipH / 2}" width="${w5}" height="${chipH}" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x5 + w5 / 2}" y="${y0 + 5}" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">1,049,088</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x1}" y="${VH - 18}" font-size="10" fill="#64748b">roughly half the 1080p census — the label “16:9” holds only after rounding up</text>`)
  p.push(`</svg>`)
  return p.join('')
}

// ==================================================================
// SOLUTION FIGURE B — the frame-budget ladder (30 / 60 / 144 Hz)
// ==================================================================
function out22FrameLadderSvg(): string {
  // computed geometry: bar length proportional to the frame budget in ms
  const VW = 720
  const VH = 230
  const x0 = 96
  const y0 = 46
  const rowH = 52
  const barH = 26
  const scale = 11 // pixels per millisecond
  const rows = [30, 60, 144]
  const p: string[] = []
  p.push(`<svg viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The frame-budget ladder: three horizontal bars whose lengths are the frame budgets in milliseconds — 33.3 milliseconds at 30 hertz, 16.7 milliseconds at 60 hertz, and 6.9 milliseconds at 144 hertz; the faster the refresh rate, the shorter the bar.">`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="16" y="24" font-size="10" fill="#059669">the frame-budget ladder — bar length is the frame budget in milliseconds</text>`)
  rows.forEach((f, i) => {
    const y = y0 + i * rowH
    const ms = 1000 / f
    const w = Math.round(ms * scale)
    p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x0 - 14}" y="${y + 18}" text-anchor="end" font-size="13" font-weight="700" fill="#1e293b">${f} Hz</text>`)
    p.push(`<rect x="${x0}" y="${y}" width="${w}" height="${barH}" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
    p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x0 + w + 14}" y="${y + 18}" font-size="11" fill="#334155">${ms.toFixed(1)} ms per frame</text>`)
  })
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="16" y="${VH - 22}" font-size="10" fill="#64748b">the faster the refresh rate, the shorter the budget per frame</text>`)
  p.push(`</svg>`)
  return p.join('')
}

// ==================================================================
// SOLUTION FIGURE C — the PPI triangle (portrait phone, Pythagoras)
// ==================================================================
function out22PpiTriangleSvg(): string {
  // computed geometry: legs proportional to 1080 and 1920, hypotenuse the diagonal
  const VW = 720
  const VH = 360
  const k = 240 / 1920 // scale: pixels → drawing units (both legs share it)
  const legW = 1080 * k // the 1080-px width leg
  const legH = 1920 * k // the 1920-px height leg
  const ax = 168
  const ay = 286
  const bx = ax + legW
  const by = ay
  const cx = ax
  const cy = ay - legH
  const midY = (ay + cy) / 2
  const p: string[] = []
  p.push(`<svg viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The PPI triangle for a 5.5-inch phone screen: a right triangle whose legs are the 1080-pixel width and the 1920-pixel height of the portrait grid; the hypotenuse carries about 2,202.9 pixels on the diagonal; dividing 2,202.9 by 5.5 inches gives about 400.5 pixels per inch — about 400 PPI.">`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="16" y="22" font-size="10" fill="#059669">the PPI triangle — a 1080 × 1920 phone screen, 5.5-inch diagonal</text>`)
  p.push(`<polygon points="${ax},${ay} ${bx},${by} ${cx},${cy}" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
  // the right-angle marker
  const rq = 16
  p.push(`<polyline points="${ax + rq},${ay} ${ax + rq},${ay - rq} ${ax},${ay - rq}" fill="none" stroke="#64748b" stroke-width="1.4"/>`)
  // leg labels
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(ax + bx) / 2}" y="${ay + 22}" text-anchor="middle" font-size="11" fill="#334155">width — 1080 px</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="26" y="${midY - 6}" font-size="10" fill="#64748b">height</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="26" y="${midY + 12}" font-size="11" fill="#334155">1920 px</text>`)
  // hypotenuse labels
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="330" y="152" font-size="12" font-weight="700" fill="#1e293b">2,202.9 px</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="330" y="168" font-size="10" fill="#64748b">on the diagonal</text>`)
  // the division strip
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${VW / 2}" y="330" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">2,202.9 px ÷ 5.5 in ≈ 400.5 PPI</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${VW / 2}" y="348" text-anchor="middle" font-size="11" fill="#64748b">about 400 pixels per inch — density is a division</text>`)
  p.push(`</svg>`)
  return p.join('')
}

// ==================================================================
// SOLUTION FIGURE D — one square inch at 300 dpi vs 600 dpi (the ×4 law)
// ==================================================================
function out22DpiGridsSvg(): string {
  // computed geometry: two equal squares, dot counts 6×6 and 12×12 (schematic)
  const VW = 720
  const VH = 270
  const sq = 150
  const xL = 64
  const xR = 310
  const y0 = 54
  const nL = 6 // drawn dots per side at 300 dpi (schematic)
  const nR = 12 // drawn dots per side at 600 dpi (schematic)
  const p: string[] = []
  p.push(`<svg viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The ×4 census: two equal square inches drawn side by side; the first at 300 dpi carries 90,000 dots, the second at 600 dpi carries 360,000 dots — twice the dots per inch gives four times the dots per square inch; the drawn dot grids are schematic, not the real counts.">`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="16" y="20" font-size="10" fill="#059669">the ×4 census — the same square inch, twice the dots per inch</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${xL + sq / 2}" y="40" text-anchor="middle" font-size="10" fill="#64748b">one square inch at 300 dpi</text>`)
  p.push(`<rect x="${xL}" y="${y0}" width="${sq}" height="${sq}" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>`)
  for (let i = 0; i < nL; i++) {
    for (let j = 0; j < nL; j++) {
      const dx = xL + ((i + 0.5) * sq) / nL
      const dy = y0 + ((j + 0.5) * sq) / nL
      p.push(`<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="7" fill="#64748b"/>`)
    }
  }
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${xL + sq / 2}" y="${y0 + sq + 22}" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">90,000 dots</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${xR + sq / 2}" y="40" text-anchor="middle" font-size="10" fill="#64748b">one square inch at 600 dpi</text>`)
  p.push(`<rect x="${xR}" y="${y0}" width="${sq}" height="${sq}" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>`)
  for (let i = 0; i < nR; i++) {
    for (let j = 0; j < nR; j++) {
      const dx = xR + ((i + 0.5) * sq) / nR
      const dy = y0 + ((j + 0.5) * sq) / nR
      p.push(`<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="3.4" fill="#7c3aed"/>`)
    }
  }
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${xR + sq / 2}" y="${y0 + sq + 22}" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">360,000 dots</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${VW / 2}" y="${VH - 18}" text-anchor="middle" font-size="10" fill="#334155">twice the dpi gives four times the dots per square inch (dot grids schematic)</text>`)
  p.push(`</svg>`)
  return p.join('')
}

// ==================================================================
// SOLUTION FIGURE E — one second of CD stereo as a labelled ruler
// ==================================================================
function out22CdStripSvg(): string {
  // computed geometry: ruler bar with tick marks, sample lines, total band
  const VW = 720
  const VH = 300
  const barX = 150
  const barW = 530
  const barY = 48
  const barH = 22
  const ticks = 22 // schematic tick marks inside the one-second bar
  const bandY = 186
  const bandH = 48
  const p: string[] = []
  p.push(`<svg viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="One second of CD-quality stereo drawn as a labelled ruler, not to scale: the bar is one second and carries 44,100 samples; each sample is 16 bits, giving 65,536 possible levels; there are two stereo channels; the total band reads 44,100 times 16 times 2 equals 1,411,200 bits per second, which is 1411.2 kilobits per second.">`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="16" y="22" font-size="10" fill="#059669">one second of CD-quality stereo, drawn as a labelled ruler — not to scale</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${barX - 12}" y="62" text-anchor="end" font-size="12" font-weight="700" fill="#1e293b">44,100</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${barX - 12}" y="76" text-anchor="end" font-size="10" fill="#64748b">samples</text>`)
  p.push(`<rect x="${barX}" y="${barY}" width="${barW}" height="${barH}" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
  for (let i = 0; i < ticks; i++) {
    const tx = barX + ((i + 0.5) * barW) / ticks
    p.push(`<line x1="${tx.toFixed(1)}" y1="${barY}" x2="${tx.toFixed(1)}" y2="${barY + barH}" stroke="#64748b" stroke-width="1.3"/>`)
  }
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${barX}" y="90" font-size="10" fill="#64748b">tick marks schematic — the bar is one second</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${barX}" y="128" font-size="12" fill="#1e293b">1 sample = 16 bits — 65,536 possible levels</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${barX}" y="162" font-size="12" fill="#1e293b">× 2 channels (stereo)</text>`)
  p.push(`<rect x="${barX}" y="${bandY}" width="${barW}" height="${bandH}" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${barX + barW / 2}" y="${bandY + 24}" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">44,100 × 16 × 2 = 1,411,200 bits per second</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${barX + barW / 2}" y="${bandY + 42}" text-anchor="middle" font-size="12" fill="#334155">= 1411.2 kbps</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${barX}" y="264" font-size="10" fill="#64748b">the output twin of the microphone arithmetic of lesson 2.1</text>`)
  p.push(`</svg>`)
  return p.join('')
}

const lesson22: Lesson = {
  id: 'cf-output-devices-screens-printers-and-sound',
  number: '2.2',
  title: 'Output Devices: Screens, Printers and Sound',
  concepts: [
    'output devices',
    'pixels, resolution and PPI',
    'impact and non-impact printers',
    'the laser printer’s six-beat cycle',
    'dots per inch and the ×4 law',
    'digital sound and the DAC'
  ],
  objectives: [
    'By the end of this lesson you can tell how the output unit turns the machine’s finished numbers into light, ink and pressure waves.',
    'By the end of this lesson you can count a screen’s pixels, and check a “16:9” label with a little sum.',
    'By the end of this lesson you can tell impact printers apart from non-impact ones, and walk the laser printer’s six beats in order.',
    'By the end of this lesson you can work out dots per square inch, pixel density and the frame budget.',
    'By the end of this lesson you can work out the CD’s bitrate, and argue via Nyquist why 44.1 kHz covers every sound the human ear can catch.'
  ],
  prerequisites: ['cf-the-basic-structure-and-operation-of-the-computer', 'cf-input-devices-the-human-handshake'],
  sources: ['cs-cf-web-ground'],
  blocks: [
    // ---------------- the output half of the handshake ----------------
    {
      kind: 'para',
      text: 'In lesson 2.1 you watched the human’s acts walk INTO the machine. Keypresses. Clicks. Photographs. Spoken words. Every one of them arrived as numbers. Now walk the same road the other way. The machine has finished its work. The result is still just numbers. Those numbers must cross back out of the machine. And they must become something a human can see, touch or hear. Remember the four beats of chapter 1? Input, Processing, Output, Storage. This crossing is beat three — Output. This lesson is the O of I→P→O→S — the output half of the handshake.'
    },
    { kind: 'image', src: '/figures/computer-fundamentals/cf-2-2-output.webp', alt: 'A printer pushing out a glossy printed page.', caption: 'The handshake comes back. Numbers become light for the eye, ink for the hand, and pressure for the ear. The output half of the boundary starts right where the processing ends.' },
    {
      kind: 'para',
      text: 'The census of **output devices** is short. You can carry it in your head. Why so short? Because every member serves one of the three human senses that can catch a machine’s result. The screen turns numbers into light — and the eye receives. The printer turns numbers into ink on paper — and the hand receives the page. The speaker turns numbers into pressure waves in the air — and the ear receives. That is the whole census. And the honest question of this lesson is the mirror of lesson 2.1’s. There we asked: how do human acts become numbers? Here we ask: how do numbers become light, ink and pressure? The figure below shows the crossing, from the machine’s side to the human’s senses.'
    },
    {
      kind: 'figure',
      caption: 'The output half of the handshake: the machine’s finished numbers cross the output unit — beat three of the cycle — and turn into light for the eye, ink for the paper in your hand, and pressure for the ear.',
      svg: out22HandshakeSvg()
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — output device',
      text: 'An output device is said to be any unit of the computer that carries the machine’s finished numbers across the output boundary and re-presents them to a human sense. In five-year-old words: an output device is the machine’s back door for finished work — the work walks out as light, ink, or pressure waves. Thus a screen, a printer and a speaker are output devices: each turns numbers into something a human can perceive. And each is a **transducer** — a turner of one kind of signal into another — running in reverse, the mirror of lesson 2.1’s input devices.'
    },
    {
      kind: 'para',
      text: 'Here is the census again, sorted into three households — one for each receiving sense:'
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'the screen — the numbers become light on a grid of pixels, and your eye receives them;',
        'the printer — the numbers become ink or toner on paper, and your hand receives the page;',
        'the speaker — the numbers become pressure waves in the air, and your ear receives them.'
      ]
    },

    // ---------------- the pixel ----------------
    {
      kind: 'heading',
      text: 'The Pixel: the Tiny Lamp of Every Screen'
    },
    {
      kind: 'para',
      text: 'Start with the screen. And start at the very bottom, with the tiniest piece of every display: the **pixel**. A pixel is one tiny lamp on the screen. The whole screen is a grid of these lamps — millions of them — set out in neat rows and columns. And each lamp is told, many times a second, exactly one colour to show. Think of a colouring book. Fill every tiny square with a colour. Stand back, and the squares blend into one picture. A screen works the same way. Whatever you see this moment — a letter, a face, a graph — is not painted as one smooth picture. It is assembled from these lamps, tile by tile, like a mosaic. Stand close and you can see the grid. Step back and the tiles merge into an image.'
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — pixel',
      text: 'A **pixel** is said to be the smallest independently controlled patch of light on a display — one cell of the screen’s grid, showing one colour at a time. In five-year-old words: a pixel is one tiny lamp in the big lamp grid, and the machine can tell just that one lamp what to show. Thus a 1080p screen is a grid of $2{,}073{,}600$ such patches, each commanded separately, many times a second.'
    },
    {
      kind: 'para',
      text: 'Counting a grid is plain multiplication — width times height. A full-HD panel — the one shops call “1080p” — is a grid 1920 pixels across and 1080 pixels down. So its census is $1920 \\times 1080 = 2{,}073{,}600$ pixels. Pause on that number. You have met it before! In lesson 2.1, a 1080p camera handed its photographs across the input boundary as a grid of 1920 × 1080 samples — the same census, counted from the far side. One census, both directions of the handshake: what the camera gathered, the screen re-presents. The figure below draws the census. The equation beneath it states the law once.'
    },
    {
      kind: 'figure',
      caption: 'The pixel census: the small 16 × 9 macro-grid stands in for the real 1920 × 1080 lattice; one cell is zoomed up into its three sub-lamps, and the census strip does the multiplication.',
      svg: out22PixelGridSvg()
    },
    {
      kind: 'equation',
      latex: 'N = W \\times H \\quad\\Longrightarrow\\quad N = 1920 \\times 1080 = 2{,}073{,}600 \\text{ pixels} \\tag{1}',
      note: 'The pixel census law: multiply how many pixels are across by how many are down.'
    },
    {
      kind: 'example',
      title: 'Count the tiny lamps on a 1080p panel.',
      steps: [
        'A full-HD panel — “1080p” — is a grid 1920 pixels across and 1080 pixels down.',
        'Take the census law $N = W \\times H$ and fill it in: $N = 1920 \\times 1080$.',
        'Now, multiply: $1920 \\times 1080 = 2{,}073{,}600$.',
        'Hence a 1080p screen lights $2{,}073{,}600$ pixels — the very census a 1080p camera met from the input side in lesson 2.1.'
      ]
    },
    {
      kind: 'formula',
      name: 'Pixel census',
      latex: 'N = W \\times H',
      note: 'the pixel census of any grid: count across, count down, then multiply — 1920 × 1080 gives 2,073,600 pixels.'
    },
    {
      kind: 'para',
      text: 'A grid has a size. It also has a shape. The shape is called the **aspect ratio** — width to height, written w:h. Think of a birthday card. Is it tall and thin, or short and wide? That is its shape. The 1080p grid is 1920 across and 1080 down, and the shop label says 16:9. Is that exactly true? Or only nearly true? For 1080p it is exact. And you can check it in one line of arithmetic: sixteen times the height must equal nine times the width. Learn that check by heart. Why? Because — as the next paragraph shows — not every “16:9” label survives it.'
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — aspect ratio',
      text: 'The aspect ratio of a screen (or any rectangle) is said to be the ratio of its width to its height, written w:h. In five-year-old words: the aspect ratio is the card’s shape — how wide it stands next to how tall. Thus a 1080p grid has aspect ratio 16:9, and the check is exact: $16 \\times 1080 = 9 \\times 1920 = 17{,}280$. Sixteen times the height matches nine times the width, to the pixel.'
    },
    {
      kind: 'example',
      title: 'The one-line check: is 1080p exactly 16:9?',
      steps: [
        'A grid is exactly 16:9 when sixteen times its height equals nine times its width: $16h = 9w$. That is the whole check.',
        'Take the 1080p grid and work out both sides: $16 \\times 1080$ on the left, $9 \\times 1920$ on the right.',
        'Now, multiply each one out: $16 \\times 1080 = 17{,}280$ and $9 \\times 1920 = 17{,}280$.',
        'Check: the two answers agree, so the shape is exact, not approximate.',
        'Hence 1080p is exactly 16:9 — $17{,}280$ both ways.'
      ]
    },
    {
      kind: 'formula',
      name: 'Aspect check (16:9)',
      latex: '16h = 9w',
      note: 'a w × h grid is exactly 16:9 when 16h equals 9w — 1080p passes the check: 17,280 both ways.'
    },
    {
      kind: 'para',
      text: 'Now meet the honest cousin. A very common laptop grid is 1366 × 768, and it wears a “16:9” label too. Its census is $1366 \\times 768 = 1{,}049{,}088$ pixels — roughly half the 1080p census. But run the exactness check. For a height of 768, the ideal 16:9 width is $768 \\times 16/9 = 1365\\tfrac{1}{3}$ pixels. And the panel is 1366 wide — one pixel more than the ideal. So the label is honest only after rounding up. Can your eye see that single stray pixel? No. But it teaches the lesson this book keeps repeating: check the arithmetic before trusting the label.'
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'A Caution — screen makers round up',
      text: 'The 1366 × 768 panel is “16:9” only after its width is rounded up from the ideal $1365\\tfrac{1}{3}$ pixels. The rounding is harmless to the eye. It is honest in intent, too. But “near enough” is not “exact”. So before you trust an aspect-ratio label on a specification sheet, run the check $16h = 9w$ yourself. A label that survives the arithmetic deserves your trust. One that does not deserves a rounded quotation mark.'
    },
    {
      kind: 'example',
      title: 'The honest cousin: count a 1366 × 768 grid.',
      steps: [
        'A common laptop grid is 1366 pixels across and 768 pixels down, and it is labelled “16:9”.',
        'Take the census law: $N = 1366 \\times 768$.',
        'Now, multiply: $1366 \\times 768 = 1{,}049{,}088$ pixels — roughly half the 1080p census.',
        'So, test the label: the ideal width for a height of 768 is $768 \\times 16/9 = 1365\\tfrac{1}{3}$ pixels.',
        'Hence 1366 is the ideal $1365\\tfrac{1}{3}$ rounded up — the grid is nearly 16:9, not exactly 16:9.'
      ]
    },
    {
      kind: 'para',
      text: 'A pixel shows one colour at a time. Which colour? It is picked from a palette, and the palette’s size is set by the bits per pixel. Today’s screens typically set aside 24 bits per pixel. Let chapter 1’s powers ladder count the census: $2^{24} = 16{,}777{,}216$ possible colours per pixel. Why do 24 bits give exactly that census? That is a question of data representation — chapter 3’s doorstep — and we borrow the result here without re-proving it. The census itself is worth one honest visit. It is the pixel’s own arithmetic, twin to the grid census above it.'
    },
    {
      kind: 'example',
      title: 'The colour census of one little pixel.',
      steps: [
        'A pixel shows one colour at a time, picked from a palette sized in bits per pixel.',
        'Take the typical 24-bit pixel of today’s screens: the palette holds $2^{24}$ colours.',
        'Now, climb the powers ladder of chapter 1: $2^{24} = 16{,}777{,}216$ colours.',
        'Hence one 24-bit pixel can show any of $16{,}777{,}216$ colours — and a full 1080p grid holds $2{,}073{,}600$ such pixels, each re-choosing its colour many times a second.'
      ]
    },
    {
      kind: 'terms',
      items: [
        { term: 'pixel', def: 'the smallest patch of light a screen can control on its own; one cell of the screen’s grid, showing one colour at a time — one tiny lamp.' },
        { term: 'resolution', def: 'how many pixels a display has, counted across and down, written width × height — such as 1920 × 1080.' },
        { term: 'aspect ratio', def: 'the shape of a rectangle — its width to its height, written w:h; a 1080p grid is exactly 16:9.' },
        { term: 'colour depth', def: 'the bits set aside for each pixel’s colour; 24 bits typically give a palette of 16,777,216 colours.' }
      ]
    },

    // ---------------- monitors and their panels ----------------
    {
      kind: 'heading',
      text: 'Monitors and the Panels Inside Them'
    },
    {
      kind: 'para',
      text: 'The tiny lamps come in families too. And the differences matter more than the marketing suggests. An **LCD panel** — a liquid-crystal display — is a sandwich. Behind it sits one uniform backlight, always shining. In front of it, for every pixel, stands a liquid-crystal shutter. The shutter is a tiny window. It opens, it closes, or it sits anywhere between, letting more or less of the light through. What shops call an “LED monitor” is just an LCD whose backlight is made of light-emitting diodes. The label names the lamps behind the shutters — it is not a different grid. An **OLED panel** goes further: it abolishes the backlight. Every pixel is its own lamp, and a black pixel can switch fully off. That is typically the crisper, more contrasty family — the one your phone most likely carries.'
    },
    {
      kind: 'para',
      text: 'The desks of an older generation held a very different beast: the **CRT** — the cathode-ray tube. A deep, heavy glass bottle, it painted its screen by sweeping a glowing beam across it, like a torch beam drawing lines. CRTs were deeper and heavier than the flat panels that replaced them. They have faded from desks almost everywhere. This book dates that shift only roughly — no year is pinned — which is the honest level for our needs. Meanwhile, the modern touchscreen closes the loop this chapter opened. The capacitive multi-touch era opened in 2007. And the glass you tap is both halves of the handshake at once — an output grid showing, and an input layer listening. The input side of that glass was lesson 2.1’s story. The output side is this one.'
    },
    {
      kind: 'para',
      text: 'Two numbers describe a panel’s workload. One is its **resolution** — the pixel census of its grid. The other is its **refresh rate** — how many complete frames it draws each second. Three grids and three refresh rates cover most of the panels you will meet. And the honest habits are the same for all of them: count the census by multiplication, and check the label by arithmetic. The table below gathers the censuses met so far, plus one more — the same 1080p grid turned sideways into a phone’s portrait shape. Turning it does not change the census.'
    },
    {
      kind: 'table',
      caption: 'The screen census: three common grids, each with its honest note.',
      head: ['Pixel grid', 'Pixel census', 'Honest note'],
      rows: [
        ['1920 × 1080 (1080p, landscape)', '2,073,600', 'exactly 16:9 — 17,280 both ways'],
        ['1080 × 1920 (the same grid, stood up tall)', '2,073,600', 'the same census, just turned'],
        ['1366 × 768 (the honest cousin)', '1,049,088', '“16:9” only after rounding up from 1365⅓']
      ]
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — resolution',
      text: 'The resolution of a display is said to be the count of pixels along its width and height, quoted as width × height. In five-year-old words: the resolution is the size of the lamp crowd — how many lamps across, how many down. Thus “1920 × 1080”, the 1080p grid, names a panel 1920 pixels across and 1080 down — a census of $2{,}073{,}600$ pixels, exactly 16:9.'
    },
    {
      kind: 'para',
      text: 'The refresh rate sets a deadline. And the deadline is where the arithmetic lives. A 60 Hz panel must finish a complete frame every $1000/60 = 16.7$ milliseconds. That is its **frame budget**. Picture a pie: one second is a 1000-millisecond pie, sliced between the frames. A 30 Hz panel gets a lazier $33.3$ ms. A fast 144 Hz panel must polish off each frame in just $6.9$ ms. Divide 1000 by the rate in hertz, and you have the budget in milliseconds. Faster panels mean tighter budgets. And a frame that misses its budget shows up as a visible stutter — one honest reason the number is quoted at all.'
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — refresh rate',
      text: 'The refresh rate of a display is said to be the number of complete frames it draws each second, measured in hertz (Hz). In five-year-old words: the refresh rate is how many fresh pictures the screen paints every second — like flipping the pages of a flip book. Thus a 60 Hz panel draws 60 frames per second, and each frame carries a budget of $1000/60 = 16.7$ milliseconds.'
    },
    {
      kind: 'formula',
      name: 'Frame budget',
      latex: 'T = \\frac{1000}{f}\\ \\text{ms}',
      note: 'the time one frame may take at refresh rate f — the pie-slice rule: 16.7 ms at 60 Hz, 33.3 ms at 30 Hz, 6.9 ms at 144 Hz.'
    },
    {
      kind: 'example',
      title: 'Slice the pie: the frame budget at 60 Hz.',
      steps: [
        'The refresh rate counts the frames drawn each second. The frame budget is the time one frame may take.',
        'Take a 60 Hz panel: it must draw 60 frames inside 1000 milliseconds.',
        'Now, divide: $1000/60 = 16.7$ ms per frame — the typical desktop budget.',
        'So, compare a 30 Hz panel: $1000/30 = 33.3$ ms — twice the wait per frame.',
        'Hence the frame budget is 16.7 ms at 60 Hz, 33.3 ms at 30 Hz, and 6.9 ms at 144 Hz — the faster the panel, the tighter the budget.'
      ]
    },
    {
      kind: 'table',
      caption: 'The frame-budget census: three refresh rates, three pie slices.',
      head: ['Refresh rate', 'Frame budget', 'What it means'],
      rows: [
        ['30 Hz', '33.3 ms', 'each frame may take a whole thirty-third of a second'],
        ['60 Hz', '16.7 ms', 'the typical desktop budget'],
        ['144 Hz', '6.9 ms', 'the fast-panel budget — several frames fit inside one 30 Hz frame']
      ]
    },
    {
      kind: 'para',
      text: 'One more piece of screen arithmetic — and it is the one buyers actually feel: **pixel density**. Two screens can carry the same 1080p census and look wildly different. A 24-inch monitor looks coarse. A 5.5-inch phone looks gem-sharp. Why? Same pixels, different inches to spread them over. Think of butter: the same pat spreads thickly on a small slice of toast and thinly on a big one. Density is counted in pixels per inch — **PPI**. And it is a division, not a property of the pixels. The derivation below finds the law once, by Pythagoras, and then slices the same answer across two screen sizes.'
    },
    {
      kind: 'derivation',
      title: 'The PPI law: density is a division',
      statement: 'A 24-inch, 16:9 panel shows a 1920 × 1080 grid. How many pixels per inch sit on its diagonal? And why does the same grid on a 5.5-inch phone reach about 400?',
      steps: [
        {
          label: 'Pythagoras on the grid',
          formula: '\\sqrt{1920^{2} + 1080^{2}}',
          explanation: 'the pixel grid is a rectangle of lamps, so its diagonal is the longest side of a right triangle. The two legs are 1920 and 1080 — let Pythagoras find the diagonal.'
        },
        {
          label: 'Take the square root',
          formula: '\\sqrt{1920^{2} + 1080^{2}} \\approx 2202.9\\ \\text{pixels}',
          explanation: 'the diagonal carries about $2{,}202.9$ pixels. This count is the same on every 1080p panel, large or small. It belongs to the grid, not the cabinet.'
        },
        {
          label: 'Divide by the diagonal inches',
          formula: '\\frac{2202.9}{24} \\approx 91.79\\ \\text{PPI}',
          explanation: 'a 24-inch monitor spreads that diagonal over 24 inches: about 92 pixels per inch. Say “about” — panel inches are a physical measurement.'
        },
        {
          label: 'Same census, smaller cabinet',
          formula: '\\frac{2202.9}{5.5} \\approx 400.5\\ \\text{PPI}',
          explanation: 'the same $2{,}202.9$-pixel diagonal squeezed onto a 5.5-inch phone screen gives about 400 pixels per inch. Density is a division, not a property of the pixels.'
        }
      ],
      result: 'Hence the pixel density of a screen is P = √(W² + H²) / d pixels per inch — about 92 PPI for a 24-inch 1080p monitor, and about 400 PPI for a 5.5-inch phone showing the very same grid.'
    },
    {
      kind: 'formula',
      name: 'Pixel density (PPI)',
      latex: 'P = \\frac{\\sqrt{W^{2} + H^{2}}}{d}',
      note: 'the diagonal pixel count divided by the diagonal inches — 2,202.9 pixels over 24 inches gives about 92 PPI; over 5.5 inches, about 400.'
    },
    {
      kind: 'para',
      text: 'Read the last two steps of the derivation together. They carry the whole point. The same 2,202.9-pixel diagonal gives about 92 PPI on a 24-inch monitor and about 400 PPI on a 5.5-inch phone. Same census. Same diagonal count. Different inches. The pixels did not shrink — the cabinet did. And here the arithmetic of this section stops, and a whole discipline begins. How those pixels are painted — the rendering pipeline of geometry, lighting and motion — is the province of Computer Graphics, another book on this shelf. This lesson hands you the grid and the census. It sends the painting there.'
    },
    {
      kind: 'terms',
      items: [
        { term: 'LCD panel', def: 'a liquid-crystal display: one light behind, and for every pixel a tiny shutter that passes more or less of it.' },
        { term: 'OLED panel', def: 'a display where every pixel is its own lamp — no backlight — so a black pixel can switch fully off.' },
        { term: 'refresh rate', def: 'how many complete pictures a display draws each second, in hertz (Hz).' },
        { term: 'frame budget', def: 'the time one frame may take: 1000 milliseconds divided by the refresh rate.' },
        { term: 'PPI (pixels per inch)', def: 'pixel density: the diagonal pixel count divided by the diagonal inches — a division, not a trick of the pixels.' }
      ]
    },

    // ---------------- the printers: a census ----------------
    {
      kind: 'heading',
      text: 'The Printers: a Census'
    },
    {
      kind: 'para',
      text: 'Turn now to paper. And begin, as with screens, with a census. The printer family tree has exactly two great branches. The split is mechanical, not electronic. The question is simple: how does the machine get its mark onto the page? The **impact** branch strikes. Some part of the printer physically hits an inked ribbon against the paper — like a stamp thumping down. The **non-impact** branch never strikes at all. It flings ink in droplets, or it fuses dry powder with heat. Every printer you will ever classify falls into one of these two branches. And examinations love the split, precisely because it is this clean.'
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — impact printer',
      text: 'An impact printer is said to be a printer that forms its marks by physical striking — a hammer, pin or wheel pressing ink onto the paper through a ribbon. In five-year-old words: an impact printer hits. Like a rubber stamp thumping onto paper, something must physically strike. Thus the dot matrix printer (pins striking) and the daisy wheel printer (a spinning character wheel striking) are impact printers.'
    },
    {
      kind: 'para',
      text: 'Here is how the two branches sort the classic members:'
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'the impact family: the dot matrix printer, whose pins strike an inked ribbon, and the daisy wheel printer, whose wheel hammers whole characters;',
        'the non-impact family: the inkjet printer, which flings tiny droplets of ink, and the laser printer, which melts toner on with heat.'
      ]
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — non-impact printer',
      text: 'A non-impact printer is said to be a printer that forms its marks without striking anything — ink flung from nozzles, or toner fused by heat. In five-year-old words: a non-impact printer never thumps. The ink arrives by flick, or by melt — nothing strikes. Thus the inkjet printer and the laser printer are the two great non-impact families, and neither one ever touches a ribbon.'
    },
    {
      kind: 'table',
      caption: 'The printer family tree: the impact branch versus the non-impact branch.',
      head: ['Family', 'Marking method', 'Members you will meet'],
      rows: [
        ['Impact', 'physical striking — pins or hammers press ink through a ribbon', 'dot matrix printer, daisy wheel printer'],
        ['Non-impact', 'no striking — ink flung in droplets, or toner fused with heat', 'inkjet printer, laser printer']
      ]
    },
    {
      kind: 'para',
      text: 'The impact branch is the older one and the noisier one. And it has one working trick the quiet branch cannot copy: physical pressure passes through. A dot matrix printer hammers its pins through a ribbon. The strike carries to the layers beneath. So carbon-copy and multi-part forms — the kind typically still found at tills, dispatch counters and warehouses — print legibly on every ply at once. Think of writing on a pad of paper, pressing hard: every sheet underneath gets the mark too. No inkjet or laser can press through a stack of forms. That single property, not nostalgia, is why impact printers survive in those corners of working life — long after the branch lost the desk.'
    },

    // ---------------- inkjet ----------------
    {
      kind: 'heading',
      text: 'The Inkjet Printer: Flinging Tiny Ink Drops'
    },
    {
      kind: 'para',
      text: 'The inkjet is the non-impact printer of the home desk. Its mechanism is exactly what the name says: a jet of ink. A print head sweeps across the paper. It carries a bank of tiny **nozzles** — little ink-flickers. Each nozzle flicks out droplets of ink, many per page, and the machine’s numbers place every droplet onto the paper’s grid of positions. No striking. No pressing. The mark is made by a droplet landing, like a tiny raindrop. The idea is simple to say and hard to build. That is why the droplet-flinging head is the heart — and typically the cost — of every home inkjet.'
    },
    {
      kind: 'para',
      text: 'How does a nozzle fling a droplet small enough to be invisible? There are two families of answers, and both deserve a name at concept level. In a thermal nozzle, a tiny heater boils a micro-bubble of vapour inside the ink chamber. The growing bubble kicks the droplet out of the opening — a small steam-powered flick. The printer still counts as non-impact, because nothing strikes the paper. In a piezoelectric nozzle, a small crystal flexes when electricity tickles it, and the flexing crystal pushes the droplet out — a crystal muscle doing the kicking. The two families coexist on the market. Both deliver droplets far finer than a hair.'
    },
    {
      kind: 'para',
      text: 'The ink itself comes in two households: dye and pigment. Dye inks dissolve their colour right through the liquid — like a fruit drink’s colour mixed into the water. They typically give the brighter, smoother page. Pigment inks hold tiny solid particles in suspension. They typically give the more durable, water-resistant page — the usual choice where a page must survive weather or decades. Both households were rarities until home inkjets arrived in the mid-1980s. The family has owned the home desk ever since. This book dates that arrival no more precisely than “the mid-1980s”. That is the honest level for our needs — no brand dates belong here.'
    },

    // ---------------- laser ----------------
    {
      kind: 'heading',
      text: 'The Laser Printer: Writing with Light'
    },
    {
      kind: 'para',
      text: 'The laser printer begins with a researcher staring at a photocopier. He asks: what could a beam of light do to this machine? In 1969, at Xerox, Gary Starkweather had the idea of using a laser beam to draw onto the copier drum — the same drum a photocopier already used, but written by light instead of by a projected image. The idea became a laboratory machine: EARS, developed at Xerox PARC in 1972. The first commercial implementation was the IBM 3800 in 1976. And the Xerox 9700 brought the family to market in 1977. Those early machines were big, institutional beasts. The mass market had to wait — and the wait ended in the 1980s.'
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The laser printer’s dated witnesses',
      text: 'The chain, in order: the idea — a laser beam drawing onto the copier drum — at Xerox in 1969, credited to Gary Starkweather; EARS, developed at Xerox PARC in 1972; the first commercial implementation, the IBM 3800, in 1976; the Xerox 9700, brought to market in 1977; the HP LaserJet, released in 1984 — the first laser printer meant for the mass market; and the Apple LaserWriter, introduced in 1985, carrying the PostScript page-description language. Dates beyond these you do not need, and this book invents none.'
    },
    {
      kind: 'para',
      text: 'Stripped to its bones, the laser printer is a drum, a laser, a powder and a hot roller. The drum is a cylinder. Its surface can hold an electrostatic charge — a sticky kind of electricity. The laser writes the page onto that charged surface as a pattern of light. The powder — **toner**, a dry ink in particle form — clings wherever the light wrote. The paper carries the powder away. And the hot roller melts it permanently into the fibres. Notice what the laser never does. It never traces letters as strokes, the way a pen would. It writes in dots, and the page it produces is a mosaic, like the screen’s. The whole page walks a six-beat cycle — one beat per transformation — and the machine repeats it for every page it prints. Learn it as the algorithm below, and as the ring drawn beneath it. The drum returns to beat 1 after every page.'
    },
    {
      kind: 'algorithm',
      title: 'The laser printer’s six-beat print cycle',
      lines: [
        { code: 'CHARGE — give the drum a uniform electrostatic charge', note: 'the drum starts every page blank, with the same charge everywhere.' },
        { code: 'WRITE — the laser draws the page on the drum with light', note: 'wherever the beam strikes, the charge is lifted. The image is now invisible — just a pattern of charge.' },
        { code: 'DEVELOP — toner clings where the laser wrote', note: 'the dry powder sticks only where the light wrote.' },
        { code: 'TRANSFER — the toner moves onto the paper', note: 'the paper rolls against the drum, and the pattern hops across.' },
        { code: 'FUSE — heat melts the toner into the page', note: 'a hot roller melts the powder on for good — that is why laser pages come out warm.' },
        { code: 'CLEAN — clear the drum for the next page', note: 'leftover powder is swept away, and the drum goes back to beat 1.' }
      ],
      note: 'six beats, one page: the drum goes round once per printed page, and the beat names are the words examinations ask for.'
    },
    {
      kind: 'figure',
      caption: 'The laser printer’s six beats on a ring: charge, write, develop, transfer, fuse, clean. The drum sits at the centre. Paper enters at transfer, and the warm page exits at fuse.',
      svg: out22PrinterLaserSvg()
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'A Note — why laser pages come out warm',
      text: 'Toner is a dry powder. And powder does not soak into paper — it must be melted on. The fuse beat presses the page through a heated roller. The toner fuses into the fibres as it cools, like cheese melting onto toast. The page you lift from the tray was through a hot press seconds earlier. That gentle warmth is the fingerprint of the fuse beat. And it is an honest way to tell a laser page from an inkjet one by touch alone.'
    },
    {
      kind: 'terms',
      items: [
        { term: 'impact printer', def: 'a printer that marks by physically striking through a ribbon — dot matrix and daisy wheel.' },
        { term: 'non-impact printer', def: 'a printer that marks without any striking — inkjet (flung droplets) and laser (toner melted on).' },
        { term: 'nozzle (thermal / piezoelectric)', def: 'the inkjet’s droplet-flinger: a vapour bubble kicks the drop out (thermal), or a flexing crystal pushes it out (piezoelectric).' },
        { term: 'toner', def: 'the laser printer’s dry ink: a powder that clings where the light wrote, then melts onto the page for good.' },
        { term: 'DPI (dots per inch)', def: 'the printer’s density habit: dots per linear inch — square it for dots per square inch.' }
      ]
    },

    // ---------------- the printer’s mathematics ----------------
    {
      kind: 'heading',
      text: 'The Printer’s Arithmetic'
    },
    {
      kind: 'para',
      text: 'A printer’s quality, like a screen’s, is a census — and the counting unit is the dot. Printer quality is quoted in dots per inch — **dpi**. A 300 dpi printer lays 300 dots on every linear inch of paper, like 300 seeds along one row of a garden bed. The linear number is easy. The honest census is the square one. Why? Because a square inch of paper carries dots in both directions at once. One square inch at 300 dpi is a lattice 300 dots wide and 300 dots tall — $300^{2} = 90{,}000$ dots. Note the naming habit while you are here. Screens say PPI. Printers say dpi. It is the same arithmetic in different work clothes.'
    },
    {
      kind: 'example',
      title: 'Count one square inch at 300 dpi.',
      steps: [
        'A printer’s dpi counts dots along one linear inch. The area census is a square law.',
        'Take 300 dpi: one linear inch of paper carries 300 dots.',
        'Now, square it for the square inch: $300^{2} = 90{,}000$ dots.',
        'Hence one square inch at 300 dpi carries $90{,}000$ dots — and at 600 dpi it carries $360{,}000$: exactly four times more.'
      ]
    },
    {
      kind: 'formula',
      name: 'Dots per square inch',
      latex: 'D = d^{2}',
      note: 'd dots per linear inch give d² dots per square inch — the garden-bed rule: 300 dpi gives 90,000; 600 dpi gives 360,000.'
    },
    {
      kind: 'para',
      text: 'Now double the quality to 600 dpi, and watch the square law bite: $600^{2} = 360{,}000$ dots per square inch. Four times the census, from twice the linear density. You met this exact ×4 law in lesson 2.1, from the scanner’s side of the boundary. Doubling the samples per inch quadruples the census per square inch — whichever direction the numbers cross. The law’s derivation belongs to 2.1, and we do not re-prove it here. This lesson uses it, and uses it honestly: twice the dpi is four times the dots, never “twice as many”. That is the kinship of the whole chapter. One arithmetic, both halves of the handshake.'
    },
    {
      kind: 'para',
      text: 'Now put the census to work on the most familiar printed object there is: the snapshot photograph. A 4 × 6-inch print at 300 dpi carries $4 \\times 300 = 1200$ dots along its short side and $6 \\times 300 = 1800$ along its long one. That makes a census of $1200 \\times 1800 = 2{,}160{,}000$ dots — pleasingly close to the 1080p screen census. And that is one quiet reason a 300 dpi snapshot feels “screen-sharp” in the hand. The worked illustration below runs the arithmetic. Notice how the page census and the square-inch census give the same answer by two different routes — a check worth making a habit.'
    },
    {
      kind: 'example',
      title: 'The snapshot: a 4 × 6-inch photo at 300 dpi.',
      steps: [
        'A snapshot print measures 4 inches by 6 inches, printed at 300 dots per inch.',
        'Take each side: $4 \\times 300 = 1200$ dots along the short side, and $6 \\times 300 = 1800$ dots along the long side.',
        'Now, multiply for the census: $1200 \\times 1800 = 2{,}160{,}000$ dots.',
        'Hence the photo carries $2{,}160{,}000$ dots — pleasingly close to the 1080p screen census, on paper.'
      ]
    },
    {
      kind: 'para',
      text: 'Quality has a twin: speed, quoted in pages per minute — **ppm**. And speed, like pixel density and like the frame budget, is a division. A 20 ppm printer must finish a page every $60/20 = 3$ seconds. A 30 ppm printer finishes one every $60/30 = 2$ seconds. The numbers arrive by division, not by stopwatch. You can carry them in your head the way you carry the frame budget, and for the same reason: both are a pie of time, sliced by a count. The worked illustration below does the slicing for both speeds.'
    },
    {
      kind: 'example',
      title: 'The page budget: slicing a minute by pages.',
      steps: [
        'A printer’s speed is quoted in pages per minute. The page budget is the time one page may take.',
        'Take a 20 ppm printer: it must finish 20 pages inside 60 seconds.',
        'Now, divide: $60/20 = 3$ seconds per page.',
        'So, a 30 ppm printer: $60/30 = 2$ seconds per page.',
        'Hence the page budget is 3 seconds at 20 ppm and 2 seconds at 30 ppm — speed is a division, just like pixel density.'
      ]
    },

    // ---------------- sound output ----------------
    {
      kind: 'heading',
      text: 'Sound Output: from Numbers to Pressure Waves'
    },
    {
      kind: 'para',
      text: 'The third household turns numbers into sound. Its pipeline is short enough to say in one breath. The machine’s finished numbers — a long stream of samples, each one a number — flow into a **DAC**, a digital-to-analogue converter. The DAC turns each number into a voltage level. That voltage is still far too feeble to move anything. So it flows into an **amplifier**, which enlarges it — a megaphone for electricity. The enlarged voltage drives a speaker. The speaker’s cone pushes the air. And the ear catches the pressure wave. Numbers to voltage to motion to pressure: four steps, one direction, outwards. It is the input pipeline of lesson 2.1’s microphone, run backwards.'
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — DAC (digital-to-analogue converter)',
      text: 'A digital-to-analogue converter is said to be the unit that converts the machine’s finished numbers into a continuously varying voltage. In five-year-old words: the DAC is the number-un-picker — it reads a number and makes a matching level of electricity. Thus the DAC is the first beat of the sound pipeline: numbers in, voltage out — and the amplifier and speaker carry the wave the rest of the way to the ear.'
    },
    {
      kind: 'para',
      text: 'The speaker itself, said at concept level, is a magnet and a coil of wire — the **voice coil** — glued to a cone. Send current through the coil and it becomes an electromagnet. It pushes towards the permanent magnet, or pulls away. The signal’s current keeps reversing, so the coil is pushed and pulled — and the cone rides along with it. The cone’s to-and-fro pushes the air in front of it, like a hand fan making wind. And the push travels outward as a pressure wave. That is the whole mechanism at this level. Current pushes the coil. The cone pushes the air. The ear catches the wave. The finer acoustics of cabinets and resonance are a deeper study than this first census needs.'
    },
    {
      kind: 'para',
      text: 'The census of loudspeakers is a census of boxes. A speaker is always a box working on the air around it. Full-size loudspeakers are cabinets tuned to their drivers. Headphones are the same cabinet shrunk to cup your ear. Earbuds shrink it again, down to a seal in the canal. And a phone’s built-in speaker is the whole cabinet collapsed into a slit of the case — a small room, working on a small amount of air. The physics does not change across the census: magnet, coil, cone, air. Only the box changes, and the amount of air it can honestly move. Big boxes move big air. A phone’s slit moves less — and typically thins out at the bass end.'
    },

    // ---------------- the CD’s arithmetic ----------------
    {
      kind: 'heading',
      text: 'The CD’s Sampling Arithmetic'
    },
    {
      kind: 'para',
      text: 'Sound output has one worked arithmetic every computer-literate reader should own. It is the output twin of the microphone arithmetic from lesson 2.1. CD-quality audio samples the wave 44,100 times per second. It keeps 16 bits per sample. And it carries two channels for stereo. One second’s cost is the product of the three: $44{,}100 \\times 16 \\times 2 = 1{,}411{,}200$ bits per second, or 1411.2 kbps. The multiplication sits below as an equation. Learn it as a chain of three honest numbers, not as one big result. Then you can rebuild it whenever you need it.'
    },
    {
      kind: 'equation',
      latex: 'B = 44{,}100 \\times 16 \\times 2 = 1{,}411{,}200\\ \\text{bits per second} = 1411.2\\ \\text{kbps} \\tag{2}',
      note: 'The CD bitrate law: samples per second, times bits per sample, times channels — a chain of three little counts.'
    },
    {
      kind: 'formula',
      name: 'CD bitrate',
      latex: 'B = 44{,}100 \\times 16 \\times 2',
      note: '1,411,200 bits per second — 1411.2 kbps of 16-bit, 44.1 kHz stereo sound.'
    },
    {
      kind: 'para',
      text: 'Why 44,100, and not some rounder number? The honest answer is a ceiling named after **Nyquist**: a **sampling rate** of $f$ samples per second can only carry tones below $f/2$ hertz. Above that ceiling, tones fold down into false, lower ones. Halve the CD’s rate and the ceiling is $44{,}100/2 = 22{,}050$ Hz. The human ear, at its young best, tops out at about 20,000 Hz — a ballpark, honestly labelled. So 44,100 was chosen to overtop hearing with room to spare. And the **Red Book** standard that fixed 44.1 kHz and 16 bits was published in 1980. The margin, not the mystique, is the reason for the number.'
    },
    {
      kind: 'example',
      title: 'The Nyquist ceiling of the CD.',
      steps: [
        'A sampling rate of $f$ samples per second can only carry tones below $f/2$ — the Nyquist ceiling.',
        'Take the CD’s rate: $f = 44{,}100$ samples per second.',
        'Now, halve it: $44{,}100/2 = 22{,}050$ Hz.',
        'So, compare with hearing: the ear tops out at about $20{,}000$ Hz — a ballpark, honestly labelled.',
        'Hence the CD’s Nyquist ceiling of 22,050 Hz sits comfortably above the roughly 20,000 Hz ceiling of human hearing.'
      ]
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'A Note — why 44.1 kHz, and not “40-something”',
      text: 'The Nyquist ceiling halves the sampling rate: 44,100 samples per second carry tones only below 22,050 Hz. And that comfortably overtops the roughly 20,000 Hz ceiling of human hearing — the margin is the whole point. The Red Book standard that fixed 44.1 kHz and 16 bits for the compact disc was published in 1980. Every CD arithmetic in this lesson descends from that pair of numbers.'
    },
    {
      kind: 'para',
      text: 'The 16 bits per sample — the **bit depth** — have their own census. And it is chapter 1’s powers ladder again: $2^{16} = 65{,}536$ possible levels per sample. Compare 8-bit audio’s $2^{8} = 256$ levels. The gap is a factor of exactly 256. Each 16-bit sample distinguishes 256 times more levels than an 8-bit one. That is why 8-bit audio sounds stepped, like a staircase, where CD audio sounds smooth, like a slide. The pixel family keeps the same ladder: a 24-bit colour pixel reaches $2^{24} = 16{,}777{,}216$ colours, as counted earlier. One ladder, pixel and sample alike. Bits are bits, whichever side of the output boundary carries them.'
    },
    {
      kind: 'terms',
      items: [
        { term: 'DAC (digital-to-analogue converter)', def: 'the number-un-picker: it turns each finished number into a voltage level — the first beat of the sound pipeline.' },
        { term: 'amplifier', def: 'the unit that makes the DAC’s feeble voltage strong enough to push a speaker cone.' },
        { term: 'voice coil', def: 'the coil of wire on the speaker’s cone; current in it pushes the coil towards or away from the magnet.' },
        { term: 'sampling rate', def: 'how many samples are taken each second; the CD’s is 44,100, whose Nyquist ceiling is 22,050 Hz.' },
        { term: 'bit depth', def: 'the bits kept per sample; 16 bits give 65,536 possible levels — 256 times the 256 of 8-bit audio.' }
      ]
    },

    // ---------------- the output census: a synthesis ----------------
    {
      kind: 'heading',
      text: 'The Output Census: Putting It All Together'
    },
    {
      kind: 'para',
      text: 'From the census of one pixel to the payload of a 74-minute disc, this lesson has done nothing but count. And the counting deserves one honest gathering. Every output device met here is a transducer in reverse: it turns the machine’s finished numbers into something a human sense can catch. The microphone, camera and keyboard of lesson 2.1 point in. These point out. The table below is the whole lesson in three rows: what each household turns numbers into, and which sense receives. How well each device serves its human — glare, flicker, unreadable fonts, blasting volume — is a question of usability. That belongs to lesson 2.3 “Interacting Well: the First Usability Instincts”, and at full depth to the book Human-Computer Interaction. This lesson built the census. The next lesson asks what the census is for.'
    },
    {
      kind: 'table',
      caption: 'The output census: every output device is a transducer running in reverse.',
      head: ['Output device household', 'What the numbers become', 'Which human sense receives'],
      rows: [
        ['the screen', 'light — a grid of pixels', 'the eye'],
        ['the printer', 'ink or toner on paper', 'the hand and the eye'],
        ['the speaker', 'pressure waves in the air', 'the ear']
      ]
    },
    {
      kind: 'para',
      text: 'From the above discussion, one thing follows: output is the mirror of input. Same boundary. Same censuses. Same arithmetic — crossed in the opposite direction. The trip ends in light, ink and pressure, instead of beginning with keystrokes, photographs and sound.'
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'an output device is a transducer running in reverse — it turns the machine’s finished numbers into light, ink or pressure waves for a human sense;',
        'the pixel is the tiny lamp of every screen, and the 1080p census is $1920 \\times 1080 = 2{,}073{,}600$ pixels — exactly 16:9, since $17{,}280$ comes out both ways;',
        'the honest cousin $1366 \\times 768$ holds $1{,}049{,}088$ pixels and is “16:9” only after rounding up from $1365\\tfrac{1}{3}$ — so check labels with arithmetic;',
        'the frame budget is $1000/f$ milliseconds — 33.3 ms at 30 Hz, 16.7 ms at 60 Hz, 6.9 ms at 144 Hz;',
        'pixel density is a division: the same 2,202.9-pixel diagonal gives about 92 PPI on a 24-inch monitor and about 400 PPI on a 5.5-inch phone;',
        'printers split into impact (dot matrix, daisy wheel) and non-impact (inkjet, laser), and the laser walks six beats — charge, write, develop, transfer, fuse, clean — leaving pages warm;',
        'DPI is a square law: 300 dpi means $90{,}000$ dots per square inch, and doubling to 600 dpi gives exactly four times more — $360{,}000$;',
        'CD-quality sound streams $44{,}100 \\times 16 \\times 2 = 1{,}411{,}200$ bits per second, and its Nyquist ceiling of 22,050 Hz overtops human hearing’s roughly 20,000 Hz.'
      ]
    },

    // ---------------- exam corner ----------------
    {
      kind: 'heading',
      text: 'Exam Corner'
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam Corner — what examinations ask of output devices',
      text: 'Banking, SSC and school/board computer-awareness papers keep five habits around output devices: (i) classify-the-device — which of a listed set is an output device; (ii) the impact-versus-non-impact split — dot matrix and daisy wheel on one side, inkjet and laser on the other; (iii) the laser-printer history chain — 1969 idea, 1972 EARS, 1976 IBM 3800, 1977 Xerox 9700, 1984 HP LaserJet, 1985 Apple LaserWriter; (iv) the panel families — LCD, LED and OLED, and the CRT that faded; (v) DPI arithmetic — dots per square inch and the ×4 law. The exercises below drill all five habits. These are exam-style — original items written in the examination idiom, not real past-paper questions.'
    },

    // ---------------- quiz ----------------
    {
      kind: 'heading',
      text: 'Check Your Understanding'
    },
    {
      kind: 'quiz',
      items: [
        {
          q: 'Which one of these is an output device?',
          options: ['A trackball', 'A computer monitor', 'A flatbed scanner', 'A webcam'],
          answer: 1,
          explain: 'A monitor turns the machine’s finished numbers into light on a grid of pixels, and the eye receives it — so it is an output device. A trackball, a flatbed scanner and a webcam all carry information the other way: from the human to the machine. They are input devices — the material of lesson 2.1.'
        },
        {
          q: 'A screen grid of $1920 \\times 1080$ pixels holds how many pixels?',
          options: ['1,049,088', '1,411,200', '2,073,600', '16,777,216'],
          answer: 2,
          explain: 'The census multiplies width by height: 1920 × 1080 = 2,073,600 pixels. 1,049,088 is the census of the honest cousin, 1366 × 768. 1,411,200 is the CD’s bitrate in bits per second — a sound number, not a screen one. And 16,777,216 is the colour census of a single 24-bit pixel — a different census altogether.'
        },
        {
          q: 'A dot matrix printer belongs to which family?',
          options: [
            'the impact family — its pins strike an inked ribbon',
            'the non-impact family — it flings ink droplets',
            'the non-impact family — it fuses toner with heat',
            'neither family — it is an input device'
          ],
          answer: 0,
          explain: 'A dot matrix printer marks paper physically. Its pins strike through an inked ribbon, so it is an impact printer — the family that survives where carbon-copy forms matter. Flung droplets describe the inkjet. Fused toner describes the laser. Both are non-impact. And a printer of any family hands results out of the machine, so “input device” is simply the wrong side of the boundary.'
        },
        {
          q: 'At a refresh rate of $60$ Hz, what is the frame budget?',
          options: ['33.3 ms', '16.7 ms', '6.9 ms', '60 ms'],
          answer: 1,
          explain: 'The budget is 1000/f milliseconds: 1000/60 ≈ 16.7 ms per frame. 33.3 ms belongs to a 30 Hz panel. 6.9 ms belongs to a 144 Hz one. And 60 ms confuses the rate in hertz with a duration — hertz counts frames per second, not milliseconds.'
        },
        {
          q: 'Which printer was the first laser printer intended for the mass market?',
          options: [
            'the Xerox 9700, brought to market in 1977',
            'the IBM 3800, the first commercial implementation, 1976',
            'the Apple LaserWriter of 1985, carrying PostScript',
            'the HP LaserJet, released in 1984'
          ],
          answer: 3,
          explain: 'The HP LaserJet, released in 1984, was the first laser printer intended for mass-market sales. The Xerox 9700 of 1977 and the IBM 3800 of 1976 were big commercial machines, not mass-market ones. The Apple LaserWriter followed in 1985. It is remembered for carrying the PostScript page-description language, not for being first to the mass market.'
        }
      ]
    },

    // ---------------- exercises ----------------
    {
      kind: 'heading',
      text: 'Exercises'
    },
    {
      kind: 'exercises',
      title: 'Exercises — fifteen questions in six levels',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Here is a list — keyboard, screen, mouse, printer, scanner, speaker. Which of them are output devices? And what do the machine’s finished numbers become in each case?',
              solution: [
                'The lesson’s census names three output households: the screen, the printer and the speaker.',
                'Check each listed device against the boundary. An output device carries the machine’s finished numbers out across the output unit, to a human sense.',
                'So, the screen, the printer and the speaker stand on the output side. The keyboard, the mouse and the scanner are input devices — the material of lesson 2.1.',
                'Hence the output devices are the screen (numbers become light for the eye), the printer (numbers become ink on paper for the hand) and the speaker (numbers become pressure waves for the ear).'
              ],
              answer: 'the screen, the printer and the speaker — light, ink and pressure waves; the keyboard, mouse and scanner are input devices'
            },
            {
              q: 'A commonly sold laptop grid is $1366 \\times 768$. Count its little lamps — how many pixels does it hold?',
              solution: [
                'A pixel census multiplies the grid’s width by its height — the census law of this lesson.',
                'Take the width 1366 and the height 768, and multiply: $1366 \\times 768 = 1{,}049{,}088$.',
                'Check the size of the answer: a million-odd pixels — roughly half the 1080p census of $2{,}073{,}600$.',
                'Hence the $1366 \\times 768$ grid holds $1{,}049{,}088$ pixels — the honest 16:9 cousin counted above, as the census strip below shows.'
              ],
              answer: '1,049,088 pixels',
              figures: [
                {
                  caption: 'The census strip: 1366 across, times 768 down, gives 1,049,088 pixels.',
                  svg: out22CensusStripSvg()
                }
              ]
            }
          ]
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A shop labels a $1366 \\times 768$ screen “16:9”. Is the label exact? Check it.',
              solution: [
                'A grid is exactly 16:9 only when sixteen times its height equals nine times its width — the aspect check.',
                'Take the ideal width for a height of 768: $768 \\times 16/9 = 1365\\tfrac{1}{3}$ pixels.',
                'Now, compare: the ideal width is $1365\\tfrac{1}{3}$ pixels, but the panel is 1366 wide — one pixel more than the ideal.',
                'Hence the label is honest only after rounding up: the grid is nearly 16:9, not exactly 16:9. Check the maker’s arithmetic before trusting the label.'
              ],
              answer: 'not exact — the ideal width is 1365⅓ pixels, and 1366 rounds it up'
            },
            {
              q: 'Work out the frame budget at 30 Hz, 60 Hz and 144 Hz. Then arrange the three budgets in order.',
              solution: [
                'The frame budget is the time one frame may take: $T = 1000/f$ milliseconds for a refresh rate $f$ in hertz.',
                'Take 30 Hz: $1000/30 = 33.3$ ms per frame.',
                'Now, 60 Hz: $1000/60 = 16.7$ ms per frame.',
                'So, 144 Hz: $1000/144 = 6.9$ ms per frame.',
                'Hence the budgets fall in order 33.3 ms, 16.7 ms, 6.9 ms — the faster the refresh, the tighter the budget, as the ladder below shows.'
              ],
              answer: '33.3 ms at 30 Hz; 16.7 ms at 60 Hz; 6.9 ms at 144 Hz — decreasing',
              figures: [
                {
                  caption: 'The frame-budget ladder: each bar’s length is that rate’s frame budget, in milliseconds.',
                  svg: out22FrameLadderSvg()
                }
              ]
            }
          ]
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'A phone shows the same 1080p grid — held portrait, $1080 \\times 1920$ — on a 5.5-inch diagonal. Work out its pixel density.',
              solution: [
                'The grid is the 1080p census turned portrait. So the diagonal pixel count is unchanged: about $2202.9$ pixels — the same hypotenuse from the PPI derivation.',
                'Take that diagonal count: $2202.9$ pixels on the diagonal, however the grid is held.',
                'Now, divide by the phone’s diagonal, 5.5 inches: $2202.9/5.5 \\approx 400.5$ PPI.',
                'Check it honestly: $400.5$ is “about 400 PPI” — the same census the 24-inch monitor spreads to about 92 PPI.',
                'Hence the phone’s density is about 400 pixels per inch — density is a division, not a property of the pixels, as the triangle below shows.'
              ],
              answer: 'about 400.5 PPI — “about 400 pixels per inch”',
              figures: [
                {
                  caption: 'The PPI triangle: legs of 1080 px and 1920 px, hypotenuse 2,202.9 px — divided by the 5.5-inch diagonal.',
                  svg: out22PpiTriangleSvg()
                }
              ]
            },
            {
              q: 'Compare one square inch printed at 300 dpi with one printed at 600 dpi. By what factor does the dot census grow?',
              solution: [
                'Dots per square inch is a square law: $d$ dots per linear inch give $d^{2}$ dots per square inch.',
                'Take 300 dpi: $300^{2} = 90{,}000$ dots per square inch.',
                'Now, 600 dpi: $600^{2} = 360{,}000$ dots per square inch.',
                'So, divide the two: $360{,}000/90{,}000 = 4$ — exactly four.',
                'Hence doubling the dots per inch multiplies the dots per square inch by exactly 4 — the same ×4 law met from the scanner side in lesson 2.1, drawn in the two square inches below.'
              ],
              answer: 'from 90,000 to 360,000 dots per square inch — a factor of exactly 4',
              figures: [
                {
                  caption: 'One square inch at 300 dpi beside one at 600 dpi: twice the dpi, four times the dots.',
                  svg: out22DpiGridsSvg()
                }
              ]
            },
            {
              q: 'A 4 × 6-inch photo is printed at 300 dpi. Count its dots two different ways, and check that both routes agree.',
              solution: [
                'The photo is 4 inches by 6 inches, printed at 300 dots per linear inch.',
                'Take each side: $6 \\times 300 = 1800$ dots along the long side, and $4 \\times 300 = 1200$ dots along the short side.',
                'Now, multiply for the census: $1200 \\times 1800 = 2{,}160{,}000$ dots.',
                'Check it the second way: the photo covers $4 \\times 6 = 24$ square inches, and each square inch at 300 dpi carries $90{,}000$ dots, so $24 \\times 90{,}000 = 2{,}160{,}000$ — the same census.',
                'Hence the 4 × 6 photo at 300 dpi carries $2{,}160{,}000$ dots, by either route.'
              ],
              answer: '1200 × 1800 = 2,160,000 dots — confirmed by 24 square inches × 90,000 dots per square inch'
            }
          ]
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Work out the bitrate of one second of CD-quality stereo: 44,100 samples per second, 16 bits per sample, two channels.',
              solution: [
                'The bitrate multiplies the three quantities: samples per second, bits per sample, and channels.',
                'Take the samples: $44{,}100$ every second, each carrying $16$ bits, on $2$ channels.',
                'Now, multiply: $44{,}100 \\times 16 \\times 2 = 1{,}411{,}200$ bits per second.',
                'So, in kilobits: $1{,}411{,}200/1000 = 1411.2$ kbps.',
                'Hence one second of CD-quality stereo costs $1{,}411{,}200$ bits — 1411.2 kbps — the output twin of the microphone arithmetic of lesson 2.1, laid out on the ruler below.'
              ],
              answer: '1,411,200 bits per second = 1411.2 kbps',
              figures: [
                {
                  caption: 'One second of CD stereo drawn as a labelled ruler: 44,100 samples, 16 bits each, two channels — not to scale.',
                  svg: out22CdStripSvg()
                }
              ]
            },
            {
              q: 'Exam-style (an original item in the examination idiom, not a real past-paper question): put the laser printer’s witnesses in chronological order — (A) the HP LaserJet, released 1984; (B) the laser idea at Xerox, 1969; (C) the IBM 3800, the first commercial implementation, 1976; (D) EARS at Xerox PARC, 1972; (E) the Xerox 9700, brought to market 1977; (F) the Apple LaserWriter, 1985.',
              solution: [
                'The chain runs by year, so check each dated witness in turn.',
                'Take the earliest: the idea itself, at Xerox in 1969 — Gary Starkweather’s laser beam drawing onto the copier drum — so B leads.',
                'Now, order the rest by their pinned years: EARS at Xerox PARC in 1972, the IBM 3800 in 1976, the Xerox 9700 in 1977, the HP LaserJet in 1984, and the Apple LaserWriter in 1985.',
                'Hence the order is B (1969), D (1972), C (1976), E (1977), A (1984), F (1985).'
              ],
              answer: 'B → D → C → E → A → F — 1969, 1972, 1976, 1977, 1984, 1985'
            },
            {
              q: 'Exam-style pair (original items in the examination idiom, not real past-paper questions): (i) which of these is an output device — a barcode reader, a monitor, a light pen, a microphone? (ii) sort the laser printer and the dot matrix printer into impact or non-impact.',
              solution: [
                'Part (i): check each device against the boundary — which one carries the machine’s finished numbers out to a human sense?',
                'So, the monitor is the output device; a barcode reader, a light pen and a microphone all hand information in — input devices of lesson 2.1.',
                'Part (ii): take the marking method. The laser printer melts toner on with heat and strikes nothing, so it is non-impact. The dot matrix pins strike an inked ribbon, so it is impact.',
                'Hence (i) the monitor; (ii) the laser printer is non-impact, the dot matrix printer is impact.'
              ],
              answer: '(i) the monitor; (ii) laser printer — non-impact; dot matrix printer — impact'
            }
          ]
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A US Letter page (8.5 inches by 11 inches) is printed at 300 dpi. Count the dots in one colour layer. Then say honestly why a full colour page’s census is larger.',
              solution: [
                'The page is 8.5 inches by 11 inches, printed at 300 dots per linear inch.',
                'Take each side: $8.5 \\times 300 = 2550$ dots across, and $11 \\times 300 = 3300$ dots down.',
                'Now, multiply: $2550 \\times 3300 = 8{,}415{,}000$ dots in one colour layer.',
                'So, state it honestly: this is the census of one colour layer. A colour page layers several such censuses, one per ink — exactly as 2.1’s scanner arithmetic counted a layer at a time.',
                'Hence one US Letter layer at 300 dpi carries $8{,}415{,}000$ dots.'
              ],
              answer: '2550 × 3300 = 8,415,000 dots per colour layer'
            },
            {
              q: 'A full CD holds 74 minutes of this stereo stream. How many bytes is that? And roughly how many mebibytes?',
              solution: [
                'The stream runs at $1{,}411{,}200$ bits per second, as computed above.',
                'Take the seconds: 74 minutes is $74 \\times 60 = 4440$ seconds.',
                'Now, gather the whole chain in one line, converting bits to bytes at the end: $44{,}100 \\times 16 \\times 2 \\times 74 \\times 60/8 = 783{,}216{,}000$ bytes.',
                'So, in mebibytes: $783{,}216{,}000/2^{20} \\approx 747$ MiB — a mebibyte being $2^{20}$ bytes.',
                'Hence the disc carries $783{,}216{,}000$ bytes, about 747 MiB — roughly three-quarters of a billion bytes.'
              ],
              answer: '783,216,000 bytes ≈ 747 MiB — roughly three-quarters of a billion bytes'
            },
            {
              q: 'How many possible levels can a 16-bit audio sample tell apart? Compare it with 8-bit audio, and state the factor between them.',
              solution: [
                'A sample of $b$ bits distinguishes $2^{b}$ levels — the powers ladder of chapter 1.',
                'Take 16-bit audio: $2^{16} = 65{,}536$ possible levels per sample.',
                'Now, 8-bit audio: $2^{8} = 256$ levels.',
                'So, the factor: $65{,}536/256 = 256$ — exactly 256 times finer.',
                'Hence 16-bit audio carries 65,536 levels per sample — 256 times the 256 levels of 8-bit audio; the pixel’s 24-bit colour cousin reaches $2^{24} = 16{,}777{,}216$ colours on the same ladder.'
              ],
              answer: '65,536 levels; 256 levels at 8 bits; the factor is exactly 256'
            }
          ]
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Argue, via Nyquist, why 44,100 samples per second are enough for music aimed at the human ear.',
              solution: [
                'The claim to argue: 44,100 samples per second is enough to carry any tone the human ear can catch.',
                'Take the Nyquist ceiling: a sampling rate of $f$ samples per second carries only tones below $f/2$ hertz — the ceiling of the rate.',
                'Now, compute the CD’s ceiling: $44{,}100/2 = 22{,}050$ Hz.',
                'So, compare with hearing: the human ear’s ceiling is about $20{,}000$ Hz — a ballpark, honestly labelled.',
                'Check the margin: $22{,}050$ Hz sits comfortably above about $20{,}000$ Hz, leaving headroom before the ceiling bites.',
                'Hence 44.1 kHz suffices: its Nyquist ceiling of 22,050 Hz overtops the roughly 20,000 Hz ceiling of human hearing, so no audible tone escapes the census.'
              ],
              answer: '44,100/2 = 22,050 Hz > about 20,000 Hz — the Nyquist ceiling overtops human hearing'
            },
            {
              q: 'Prove the ×4 law: if a printer’s linear dot density doubles, its dots-per-square-inch census quadruples.',
              solution: [
                'Let the printer lay $d$ dots per linear inch; the claim to prove is that doubling $d$ multiplies the areal census by exactly 4.',
                'Take one square inch: it spans $d$ dot-columns across and $d$ dot-rows down, so its census is $d \\times d = d^{2}$ dots.',
                'Now, double the density to $2d$: the same square inch spans $2d$ columns and $2d$ rows, so its census is $(2d)^{2} = 4d^{2}$.',
                'So, compare: $4d^{2}$ against $d^{2}$ — the ratio is exactly 4, whatever $d$ may be.',
                'Hence doubling the linear density always quadruples the areal census — the ×4 law, proved from area alone.'
              ],
              answer: '(2d)² = 4d² — the areal census grows by exactly 4, whatever d may be'
            }
          ]
        }
      ]
    }
  ]
}



// ------------------------------------------------------------------
// lesson 2.3 — authored by the CS RUN 4 swarm (the cf23 agent), integrated verbatim
// ------------------------------------------------------------------
// (the assembler strips this import line and the `export ` keyword)

// ------------------------------------------------------------------
// BODY FIGURE 1 — the timeline cascade 1945 -> 1985 (with the price
// ladder 16,595 -> 9,995 -> 2,495 visible)
// ------------------------------------------------------------------
function in23TimelineSvg(): string {
  const W = 760
  const H = 316
  const railY = 128
  const ms: { x: number; year: string; name: string }[] = [
    { x: 62, year: '1945', name: 'Memex' },
    { x: 150, year: '1963', name: 'Sketchpad' },
    { x: 238, year: '1968', name: 'the demo' },
    { x: 326, year: '1973', name: 'Alto' },
    { x: 418, year: '1981', name: 'Star 8010' },
    { x: 506, year: '1983', name: 'Lisa' },
    { x: 594, year: '1984', name: 'Macintosh' },
    { x: 688, year: '1985', name: 'Windows 1.0' },
  ]
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The timeline cascade of the easy machine, 1945 to 1985. A horizontal rail carries eight milestones, each marked with its year and name: 1945 Memex, 1963 Sketchpad, 1968 the demo, 1973 Alto, 1981 Star 8010, 1983 Lisa, 1984 Macintosh, 1985 Windows 1.0. A bracket above the rail spans from 1945 to 1984, labelled thirty-nine years from Bush's vision to the Macintosh. Three brackets below the rail label shorter spans: five years from Sketchpad to the demo, eight years from the Alto to the Star, and four years from the Star to Windows 1.0. Beneath the rail a price ladder of three bars, drawn to scale, shows the asking prices in US dollars: the Star at 16,595, the Lisa at 9,995 down 39.77 per cent, and the Macintosh at 2,495 down a further 75.04 per cent; the Macintosh's price is 15.03 per cent of the Star's.">`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="24" text-anchor="middle" font-size="12" font-weight="bold" fill="#059669">the lineage of easy — one rail, eight witnesses, 1945 to 1985</text>`)
  // the 39-year bracket above the rail
  s.push(`<path d="M 62 56 v -6 H 594 v 6" fill="none" stroke="#64748b" stroke-width="1.8"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="328" y="42" text-anchor="middle" font-size="10" fill="#64748b">39 years — Bush's written vision to the Macintosh for the many</text>`)
  // the rail
  s.push(`<line x1="36" y1="${railY}" x2="716" y2="${railY}" stroke="#2563eb" stroke-width="1.8"/>`)
  s.push(`<polygon points="726,${railY} 712,${railY - 6} 712,${railY + 6}" fill="#2563eb"/>`)
  ms.forEach((m) => {
    s.push(`<circle cx="${m.x}" cy="${railY}" r="5.5" fill="#7c3aed" stroke="#1e293b" stroke-width="1.6"/>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m.x}" y="106" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1e293b">${m.year}</text>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m.x}" y="152" text-anchor="middle" font-size="10.5" fill="#334155">${m.name}</text>`)
  })
  // the short-span brackets below the names
  const brk = (x1: number, x2: number, label: string) => {
    s.push(`<path d="M ${x1} 164 v 5 H ${x2} v -5" fill="none" stroke="#d97706" stroke-width="1.6"/>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(x1 + x2) / 2}" y="182" text-anchor="middle" font-size="9.5" fill="#d97706">${label}</text>`)
  }
  brk(150, 238, '5 years')
  brk(326, 418, '8 years')
  brk(418, 688, '4 years (Star to Windows 1.0)')
  // the price ladder (bars to scale)
  const base = 296
  const bars: { x: number; h: number; val: string; name: string }[] = [
    { x: 390, h: 74, val: '16,595', name: 'Star' },
    { x: 478, h: 44.5, val: '9,995', name: 'Lisa' },
    { x: 566, h: 11.2, val: '2,495', name: 'Mac' },
  ]
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="46" y="208" font-size="11" font-weight="bold" fill="#059669">the price ladder</text>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="46" y="226" font-size="9.5" fill="#334155">US dollars for one</text>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="46" y="240" font-size="9.5" fill="#334155">workstation, bars to scale</text>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="46" y="262" font-size="9.5" fill="#334155">the Mac's 2,495 is</text>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="46" y="276" font-size="9.5" fill="#334155">15.03% of the Star's</text>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="46" y="290" font-size="9.5" fill="#334155">16,595</text>`)
  bars.forEach((b) => {
    s.push(`<rect x="${b.x}" y="${base - b.h}" width="56" height="${b.h}" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${b.x + 28}" y="${base - b.h - 7}" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e293b">${b.val}</text>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${b.x + 28}" y="${base + 16}" text-anchor="middle" font-size="9.5" fill="#334155">${b.name}</text>`)
  })
  // the two drop arrows between bar tops
  s.push(`<line x1="450" y1="${base - 74 + 6}" x2="474" y2="${base - 44.5 - 6}" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5 4"/>`)
  s.push(`<polygon points="478,${base - 44.5 - 2} 468,${base - 44.5 - 8} 466,${base - 44.5 + 3}" fill="#7c3aed"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="452" y="${base - 74 - 14}" text-anchor="middle" font-size="9.5" fill="#7c3aed">-39.77%</text>`)
  s.push(`<line x1="538" y1="${base - 44.5 + 6}" x2="562" y2="${base - 11.2 - 6}" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5 4"/>`)
  s.push(`<polygon points="566,${base - 11.2 - 2} 556,${base - 11.2 - 8} 554,${base - 11.2 + 3}" fill="#7c3aed"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="546" y="${base - 44.5 - 12}" text-anchor="middle" font-size="9.5" fill="#7c3aed">-75.04%</text>`)
  s.push('</svg>')
  return s.join('')
}

// ------------------------------------------------------------------
// BODY FIGURE 2 — the Fitts target diagram (wide-near vs narrow-far)
// ------------------------------------------------------------------
function in23FittsTargetsSvg(): string {
  const W = 760
  const H = 330
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Fitts target diagram. Two targets are shown, one above the other, each with a pointer resting at the left. The first target is wide and near: its centre is 200 millimetres from the pointer and it is 20 millimetres wide, so its index of difficulty is 4.3219281 bits. The second target is narrow and far: its centre is 400 millimetres from the pointer and it is only 10 millimetres wide, so its index of difficulty is 6.3219281 bits. The caption reads: bigger and closer is faster, and the index prices the pick-up in bits. Distances and widths are drawn to their own scales, not a common one.">`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="24" text-anchor="middle" font-size="12" font-weight="bold" fill="#059669">two targets, two prices in bits — D and W labelled</text>`)
  // row 1 — the wide, near target (D = 200 mm, W = 20 mm)
  const r1 = 110
  s.push(`<circle cx="100" cy="${r1}" r="7" fill="#7c3aed" stroke="#1e293b" stroke-width="1.6"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="100" y="${r1 - 22}" text-anchor="middle" font-size="10" fill="#334155">the pointer rests here</text>`)
  s.push(`<line x1="110" y1="${r1}" x2="294" y2="${r1}" stroke="#d97706" stroke-width="2" stroke-dasharray="7 5"/>`)
  s.push(`<polygon points="300,${r1} 288,${r1 - 5.5} 288,${r1 + 5.5}" fill="#d97706"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="204" y="${r1 - 10}" text-anchor="middle" font-size="11" font-weight="bold" fill="#d97706">D = 200 mm</text>`)
  s.push(`<rect x="280" y="${r1 - 22}" width="40" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
  s.push(`<path d="M 280 ${r1 + 28} v 6 H 320 v -6" fill="none" stroke="#2563eb" stroke-width="1.8"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="300" y="${r1 + 50}" text-anchor="middle" font-size="10.5" fill="#1e293b">W = 20 mm</text>`)
  s.push(`<rect x="380" y="${r1 - 20}" width="200" height="40" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="480" y="${r1 + 5}" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">ID = 4.3219281 bits</text>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="480" y="${r1 + 36}" text-anchor="middle" font-size="10.5" fill="#334155">the wide, near target — cheap to hit</text>`)
  // row 2 — the narrow, far target (D = 400 mm, W = 10 mm)
  const r2 = 240
  s.push(`<circle cx="100" cy="${r2}" r="7" fill="#7c3aed" stroke="#1e293b" stroke-width="1.6"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="100" y="${r2 - 22}" text-anchor="middle" font-size="10" fill="#334155">the pointer rests here</text>`)
  s.push(`<line x1="110" y1="${r2}" x2="494" y2="${r2}" stroke="#d97706" stroke-width="2" stroke-dasharray="7 5"/>`)
  s.push(`<polygon points="500,${r2} 488,${r2 - 5.5} 488,${r2 + 5.5}" fill="#d97706"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="304" y="${r2 - 10}" text-anchor="middle" font-size="11" font-weight="bold" fill="#d97706">D = 400 mm</text>`)
  s.push(`<rect x="490" y="${r2 - 22}" width="20" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
  s.push(`<path d="M 490 ${r2 + 28} v 6 H 510 v -6" fill="none" stroke="#2563eb" stroke-width="1.8"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="500" y="${r2 + 50}" text-anchor="middle" font-size="10.5" fill="#1e293b">W = 10 mm</text>`)
  s.push(`<rect x="560" y="${r2 - 20}" width="188" height="40" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="2"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="654" y="${r2 + 5}" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">ID = 6.3219281 bits</text>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="654" y="${r2 + 36}" text-anchor="middle" font-size="10.5" fill="#334155">the narrow, far target — costly to hit</text>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="314" text-anchor="middle" font-size="10.5" fill="#334155">bigger and closer is faster — the index prices the pick-up in bits (rows drawn to their own scales)</text>`)
  s.push('</svg>')
  return s.join('')
}

// ------------------------------------------------------------------
// BODY FIGURE 3 — the ergonomic desk scene (eye level, arm's length,
// the 20-20-20 clock)
// ------------------------------------------------------------------
function in23ErgonomicDeskSvg(): string {
  const W = 760
  const H = 350
  const eyeY = 132
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The ergonomic desk scene, drawn from the side. A seated figure's eye level is marked by a dashed line that meets the top of the screen: the top of the monitor sits near eye level. A double-headed arrow between the figure and the screen marks the viewing distance as about an arm's length. The figure sits with feet flat and back supported, hands at the keyboard. At the right a clock carries the 20-20-20 motif: every 20 minutes of screen work, look at something 20 feet — about 6 metres — away for 20 seconds. A strip at the bottom sums up the day's census: an 8-hour day buys 24 breaks totalling 8 minutes.">`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="24" text-anchor="middle" font-size="12" font-weight="bold" fill="#059669">the ergonomic desk — your body is part of the interface</text>`)
  // the eye-level dashed line, meeting the screen top
  s.push(`<line x1="224" y1="${eyeY}" x2="568" y2="${eyeY}" stroke="#64748b" stroke-width="1.8" stroke-dasharray="6 5"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="396" y="${eyeY - 8}" text-anchor="middle" font-size="10" fill="#64748b">eye level — the top of the screen sits near it</text>`)
  // the seated figure (head, spine, lap, shin, foot, arm to the keyboard)
  s.push(`<circle cx="200" cy="${eyeY}" r="20" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
  s.push(`<line x1="200" y1="152" x2="200" y2="215" stroke="#2563eb" stroke-width="2" stroke-linecap="round"/>`)
  s.push(`<line x1="200" y1="215" x2="262" y2="215" stroke="#2563eb" stroke-width="2" stroke-linecap="round"/>`)
  s.push(`<line x1="262" y1="215" x2="262" y2="262" stroke="#2563eb" stroke-width="2" stroke-linecap="round"/>`)
  s.push(`<line x1="262" y1="262" x2="286" y2="262" stroke="#2563eb" stroke-width="2" stroke-linecap="round"/>`)
  s.push(`<polyline points="200,168 246,196 330,238" fill="none" stroke="#2563eb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="222" y="292" text-anchor="middle" font-size="10" fill="#334155">feet flat, back supported</text>`)
  // the desk and the keyboard
  s.push(`<rect x="300" y="246" width="300" height="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
  s.push(`<line x1="322" y1="254" x2="322" y2="300" stroke="#2563eb" stroke-width="2"/>`)
  s.push(`<line x1="578" y1="254" x2="578" y2="300" stroke="#2563eb" stroke-width="2"/>`)
  s.push(`<rect x="312" y="238" width="70" height="8" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>`)
  // the monitor: top edge AT the eye-level line
  s.push(`<rect x="440" y="${eyeY}" width="130" height="114" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>`)
  s.push(`<rect x="492" y="${eyeY + 114}" width="26" height="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
  s.push(`<rect x="476" y="${eyeY + 124}" width="58" height="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="505" y="${eyeY + 62}" text-anchor="middle" font-size="10.5" fill="#334155">the screen</text>`)
  // the arm's-length band
  s.push(`<line x1="236" y1="206" x2="432" y2="206" stroke="#d97706" stroke-width="2"/>`)
  s.push(`<polygon points="230,206 242,201 242,211" fill="#d97706"/>`)
  s.push(`<polygon points="438,206 426,201 426,211" fill="#d97706"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="336" y="198" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#d97706">about an arm's length away</text>`)
  // the 20-20-20 clock motif
  s.push(`<circle cx="664" cy="96" r="34" fill="#ffffff" stroke="#059669" stroke-width="2"/>`)
  s.push(`<line x1="664" y1="64" x2="664" y2="72" stroke="#059669" stroke-width="1.8"/>`)
  s.push(`<line x1="664" y1="120" x2="664" y2="128" stroke="#059669" stroke-width="1.8"/>`)
  s.push(`<line x1="632" y1="96" x2="640" y2="96" stroke="#059669" stroke-width="1.8"/>`)
  s.push(`<line x1="688" y1="96" x2="696" y2="96" stroke="#059669" stroke-width="1.8"/>`)
  s.push(`<line x1="664" y1="96" x2="688" y2="110" stroke="#2563eb" stroke-width="2" stroke-linecap="round"/>`)
  s.push(`<line x1="664" y1="96" x2="676" y2="88" stroke="#7c3aed" stroke-width="2" stroke-linecap="round"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="664" y="150" text-anchor="middle" font-size="10" font-weight="bold" fill="#334155">every 20 minutes</text>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="664" y="165" text-anchor="middle" font-size="10" fill="#334155">look 20 feet — about 6 m — away</text>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="664" y="180" text-anchor="middle" font-size="10" fill="#334155">for 20 seconds</text>`)
  // the day-census strip
  s.push(`<rect x="60" y="312" width="640" height="26" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="329" text-anchor="middle" font-size="11" fill="#1e293b">an 8-hour day buys 24 breaks totalling 8 minutes — the 20-20-20 census</text>`)
  s.push('</svg>')
  return s.join('')
}

// ------------------------------------------------------------------
// SOLUTION FIGURE — the one-bit law, both moves drawn
// ------------------------------------------------------------------
function in23SolOneBitSvg(): string {
  const W = 760
  const H = 218
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The one-bit law drawn as two pairs of mini targets. On the left, doubling the width: a target 10 millimetres wide at 200 millimetres costs 5.3219281 bits, and the same target doubled to 20 millimetres wide at the same distance costs 4.3219281 bits — exactly one bit saved. On the right, halving the distance: a target 20 millimetres wide at 200 millimetres costs 4.3219281 bits, and the same target at 100 millimetres costs 3.3219281 bits — again exactly one bit saved. The note beneath reads: each move saves exactly one bit, since log2(40) minus log2(20) equals 1 and log2(20) minus log2(10) equals 1.">`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="20" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#059669">the one-bit law — two moves, one bit each</text>`)
  const row = (dotX: number, y: number, dPx: number, wPx: number, label: string) => {
    s.push(`<circle cx="${dotX}" cy="${y}" r="5" fill="#7c3aed" stroke="#1e293b" stroke-width="1.4"/>`)
    s.push(`<line x1="${dotX + 7}" y1="${y}" x2="${dotX + dPx - 8}" y2="${y}" stroke="#d97706" stroke-width="1.8" stroke-dasharray="5 4"/>`)
    s.push(`<rect x="${dotX + dPx - wPx / 2}" y="${y - 14}" width="${wPx}" height="28" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${dotX + dPx + 22}" y="${y + 4}" font-size="10.5" fill="#1e293b">${label}</text>`)
  }
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="200" y="46" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e293b">double the width</text>`)
  row(64, 78, 50, 14, 'W = 10, D = 200: 5.3219281 bits')
  s.push(`<line x1="200" y1="96" x2="200" y2="118" stroke="#2563eb" stroke-width="2"/>`)
  s.push(`<polygon points="200,124 195,114 205,114" fill="#2563eb"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="214" y="112" font-size="10" font-weight="bold" fill="#2563eb">one bit saved</text>`)
  row(64, 136, 50, 28, 'W = 20, D = 200: 4.3219281 bits')
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="560" y="46" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e293b">halve the distance</text>`)
  row(424, 78, 50, 28, 'W = 20, D = 200: 4.3219281 bits')
  s.push(`<line x1="560" y1="96" x2="560" y2="118" stroke="#2563eb" stroke-width="2"/>`)
  s.push(`<polygon points="560,124 555,114 565,114" fill="#2563eb"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="574" y="112" font-size="10" font-weight="bold" fill="#2563eb">one bit saved</text>`)
  row(424, 136, 25, 28, 'W = 20, D = 100: 3.3219281 bits')
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="192" text-anchor="middle" font-size="10" fill="#334155">each move saves exactly one bit: log2(40) - log2(20) = 1, and log2(20) - log2(10) = 1</text>`)
  s.push('</svg>')
  return s.join('')
}

// ------------------------------------------------------------------
// SOLUTION FIGURE — the price ladder with both ratios and drops
// ------------------------------------------------------------------
function in23SolPriceLadderSvg(): string {
  const W = 760
  const H = 238
  const base = 196
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The price ladder of the GUI lineage as three bars. The Xerox Star 8010 of 27 April 1981 asked 16,595 US dollars. The Apple Lisa, unveiled 19 January 1983, asked 9,995 dollars — a drop of 39.77 per cent. The Macintosh 128K of 24 January 1984 asked 2,495 dollars — a further drop of 75.04 per cent. Notes above the bars state that the Star-to-Macintosh ratio is 6.65 times, the Lisa-to-Macintosh ratio 4.01 times, and that the Macintosh asked 15.03 per cent of the Star's price.">`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="20" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#059669">the price ladder — three rungs, two drops</text>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="40" text-anchor="middle" font-size="10" fill="#334155">the Macintosh asked 15.03% of the Star's price</text>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="56" text-anchor="middle" font-size="10" fill="#334155">Star/Mac = 6.65x · Lisa/Mac = 4.01x</text>`)
  const bars: { x: number; h: number; val: string; name: string; date: string }[] = [
    { x: 120, h: 110, val: '16,595', name: 'Star 8010', date: '27 April 1981' },
    { x: 340, h: 66, val: '9,995', name: 'Lisa', date: '19 January 1983' },
    { x: 560, h: 16.5, val: '2,495', name: 'Macintosh 128K', date: '24 January 1984' },
  ]
  bars.forEach((b) => {
    s.push(`<rect x="${b.x}" y="${base - b.h}" width="96" height="${b.h}" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${b.x + 48}" y="${base - b.h - 8}" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">${b.val}</text>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${b.x + 48}" y="${base + 17}" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#1e293b">${b.name}</text>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${b.x + 48}" y="${base + 31}" text-anchor="middle" font-size="9" fill="#334155">${b.date}</text>`)
  })
  s.push(`<line x1="222" y1="${base - 104}" x2="334" y2="${base - 66 - 6}" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5 4"/>`)
  s.push(`<polygon points="338,${base - 66 - 1} 327,${base - 66 - 8} 326,${base - 66 + 4}" fill="#7c3aed"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="280" y="${base - 106}" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#7c3aed">-39.77%</text>`)
  s.push(`<line x1="442" y1="${base - 60}" x2="554" y2="${base - 16.5 - 6}" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5 4"/>`)
  s.push(`<polygon points="558,${base - 16.5 - 1} 547,${base - 16.5 - 8} 546,${base - 16.5 + 4}" fill="#7c3aed"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="500" y="${base - 62}" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#7c3aed">-75.04%</text>`)
  s.push('</svg>')
  return s.join('')
}

// ------------------------------------------------------------------
// SOLUTION FIGURE — the 20-20-20 census strip (480 min -> 24 breaks ->
// 480 s -> 8 min)
// ------------------------------------------------------------------
function in23SolClockSvg(): string {
  const W = 760
  const H = 162
  const boxW = 158
  const boxH = 64
  const y0 = 52
  const xs = [22, 210, 398, 586]
  const boxes: { big: string; small: string[] }[] = [
    { big: '480', small: ['minutes in one', '8-hour day'] },
    { big: '24', small: ['breaks — one every', '20 minutes'] },
    { big: '480', small: ['seconds of far focus', '(24 x 20 s)'] },
    { big: '8', small: ['minutes in all', '(480 s / 60)'] },
  ]
  const arrows = ['divide by 20', 'times 20 seconds', 'divide by 60']
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The 20-20-20 census of one 8-hour day, as a chain of four boxes. An 8-hour day holds 480 minutes; divided by the rule's period of 20 minutes that is 24 breaks; each break lasting 20 seconds gives 480 seconds of far focus in all; divided by 60 that is 8 minutes. The note beneath reads: 20 feet — about 6 metres — of distance, 20 seconds of gaze, every 20 minutes.">`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="22" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#059669">the 20-20-20 census of one 8-hour day</text>`)
  const arrowParts: string[] = []
  boxes.forEach((b, k) => {
    s.push(`<rect x="${xs[k]}" y="${y0}" width="${boxW}" height="${boxH}" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${xs[k] + boxW / 2}" y="${y0 + 27}" text-anchor="middle" font-size="19" font-weight="bold" fill="#1e293b">${b.big}</text>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${xs[k] + boxW / 2}" y="${y0 + 45}" text-anchor="middle" font-size="9" fill="#334155">${b.small[0]}</text>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${xs[k] + boxW / 2}" y="${y0 + 56}" text-anchor="middle" font-size="9" fill="#334155">${b.small[1]}</text>`)
    if (k < boxes.length - 1) {
      const ax1 = xs[k] + boxW + 6
      const ax2 = xs[k + 1] - 8
      const ay = y0 + boxH / 2
      arrowParts.push(`<line x1="${ax1}" y1="${ay}" x2="${ax2 - 8}" y2="${ay}" stroke="#d97706" stroke-width="2"/>`)
      arrowParts.push(`<polygon points="${ax2},${ay} ${ax2 - 9},${ay - 5} ${ax2 - 9},${ay + 5}" fill="#d97706"/>`)
      arrowParts.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(ax1 + ax2) / 2}" y="${ay - 9}" text-anchor="middle" font-size="9" fill="#d97706">${arrows[k]}</text>`)
    }
  })
  s.push(...arrowParts)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="146" text-anchor="middle" font-size="10" fill="#334155">20 feet — about 6 metres — of distance, 20 seconds of gaze, every 20 minutes</text>`)
  s.push('</svg>')
  return s.join('')
}

// ------------------------------------------------------------------
// SOLUTION FIGURE — the timeline excerpt with the span brackets
// ------------------------------------------------------------------
function in23SolTimelineSvg(): string {
  const W = 760
  const H = 152
  const railY = 80
  const ms: { x: number; year: string; name: string }[] = [
    { x: 60, year: '1945', name: 'Memex' },
    { x: 150, year: '1963', name: 'Sketchpad' },
    { x: 240, year: '1968', name: 'the demo' },
    { x: 330, year: '1973', name: 'Alto' },
    { x: 430, year: '1981', name: 'Star' },
    { x: 520, year: '1983', name: 'Lisa' },
    { x: 606, year: '1984', name: 'Mac' },
    { x: 696, year: '1985', name: 'Windows' },
  ]
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The timeline excerpt of the GUI lineage with its span brackets. A rail carries eight milestones: 1945 Memex, 1963 Sketchpad, 1968 the demo, 1973 Alto, 1981 Star, 1983 Lisa, 1984 Mac, 1985 Windows. A bracket above spans 1945 to 1984, labelled thirty-nine years from Bush to the Macintosh. Brackets below label the shorter spans: five years from Sketchpad to the demo, eight years from the Alto to the Star, and four years from the Star to Windows 1.0.">`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="20" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#059669">the cascade, braced by its spans</text>`)
  s.push(`<path d="M 60 48 v -6 H 606 v 6" fill="none" stroke="#64748b" stroke-width="1.8"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="333" y="34" text-anchor="middle" font-size="9.5" fill="#64748b">39 years — Bush's vision to the Macintosh</text>`)
  s.push(`<line x1="36" y1="${railY}" x2="716" y2="${railY}" stroke="#2563eb" stroke-width="1.8"/>`)
  s.push(`<polygon points="726,${railY} 712,${railY - 6} 712,${railY + 6}" fill="#2563eb"/>`)
  ms.forEach((m) => {
    s.push(`<circle cx="${m.x}" cy="${railY}" r="4.5" fill="#7c3aed" stroke="#1e293b" stroke-width="1.4"/>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m.x}" y="${railY - 14}" text-anchor="middle" font-size="10" font-weight="bold" fill="#1e293b">${m.year}</text>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m.x}" y="${railY + 20}" text-anchor="middle" font-size="9" fill="#334155">${m.name}</text>`)
  })
  const brk = (x1: number, x2: number, label: string) => {
    s.push(`<path d="M ${x1} 108 v 5 H ${x2} v -5" fill="none" stroke="#d97706" stroke-width="1.6"/>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(x1 + x2) / 2}" y="126" text-anchor="middle" font-size="9.5" fill="#d97706">${label}</text>`)
  }
  brk(150, 240, '5 years')
  brk(330, 430, '8 years')
  brk(430, 696, '4 years (Star to Windows 1.0)')
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="60" y="144" font-size="9" fill="#334155">the demo also sits 5 years after Sketchpad, and the Alto 5 years after the demo</text>`)
  s.push('</svg>')
  return s.join('')
}

// ------------------------------------------------------------------
// SOLUTION FIGURE — the design-instinct mapping sketch (four asks)
// ------------------------------------------------------------------
function in23SolInstinctSvg(): string {
  const W = 760
  const H = 248
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The design-instinct mapping sketch: four rounded boxes in two rows. Visibility asks: can I see what the machine is doing? Feedback asks: did the machine answer my move? Mapping asks: does the control resemble its effect? Affordance asks: does the object show its own use? A note beneath says the instincts come from Norman's The Design of Everyday Things of 1988, at first-meeting level.">`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="20" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#059669">four instincts, four asks</text>`)
  const boxes: { x: number; y: number; name: string; ask: string }[] = [
    { x: 30, y: 40, name: 'visibility', ask: 'can I SEE what the machine is doing?' },
    { x: 400, y: 40, name: 'feedback', ask: 'did the machine ANSWER my move?' },
    { x: 30, y: 146, name: 'mapping', ask: 'does the control RESEMBLE its effect?' },
    { x: 400, y: 146, name: 'affordance', ask: 'does the object SHOW its own use?' },
  ]
  boxes.forEach((b) => {
    s.push(`<rect x="${b.x}" y="${b.y}" width="330" height="82" rx="12" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${b.x + 24}" y="${b.y + 34}" font-size="13.5" font-weight="bold" fill="#1e293b">${b.name}</text>`)
    s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${b.x + 24}" y="${b.y + 60}" font-size="10.5" fill="#334155">${b.ask}</text>`)
  })
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="238" text-anchor="middle" font-size="9.5" fill="#334155">from Norman's The Design of Everyday Things (1988), first-meeting level — six instincts in the lesson, four sketched here</text>`)
  s.push('</svg>')
  return s.join('')
}

// ------------------------------------------------------------------
// the lesson itself
// ------------------------------------------------------------------
const lesson23: Lesson = {
  id: 'cf-interacting-well-the-first-usability-instincts',
  number: '2.3',
  title: 'Interacting Well: the First Usability Instincts',
  concepts: [
    'usability: the quality question of the human–machine conversation',
    'the GUI lineage: Memex, Sketchpad, the Mother of All Demos, Alto, Star, Lisa, Macintosh, Windows',
    'WIMP: windows, icons, menus and the pointer',
    'Fitts’s law: bigger and closer is faster, priced in bits',
    'the design instincts: visibility, feedback, mapping, affordance, consistency',
    'accessibility: the widest door and the WCAG chain',
    'the 20-20-20 rule and the ergonomics of screen time',
    'the doorstep: Human-Computer Interaction',
  ],
  objectives: [
    'By the end of this lesson you can say what usability means and judge any machine on the four census questions: learnability, efficiency, error-tolerance and satisfaction.',
    'By the end of this lesson you can tell the story of the easy machine — from Bush’s Memex to Windows 1.0, with its pinned dates and prices — and say which instinct each witness taught.',
    'By the end of this lesson you can price a target in bits with Fitts’s index of difficulty, prove the one-bit law, and use it on real button sizes and distances.',
    'By the end of this lesson you can hold any interface up against Norman’s design instincts and Nielsen’s heuristics, and name the failure when a machine fights its human.',
    'By the end of this lesson you can open the widest door of all — the WCAG chain and its dated links — and keep your own body part of the interface with the 20-20-20 rule.',
  ],
  prerequisites: ['cf-input-devices-the-human-handshake', 'cf-output-devices-screens-printers-and-sound'],
  sources: ['cs-cf-web-ground'],
  blocks: [
    // ================================================================
    // 1. THE OPENING — the quality question
    // ================================================================
    { kind: 'para', text: 'Think back to lesson 2.1. Your press, your flick, your voice — each act crossed into the machine as numbers. Now think back to lesson 2.2. Numbers crossed back out the other way: light on a grid, ink on a page, pressure waves in the air. Between them, the two lessons finished the census of the handshake. Every device on both sides has a name now. Every census is counted. This lesson asks a different question — the quieter one. Not WHICH devices carry the talk. How WELL does the talk go? Can you guess the question’s name? It is **usability** — how kindly a machine treats the person using it. Here is the surprise. A machine can hold the finest input units and the finest output units ever built. It can still leave its human tired, lost and quietly beaten. The parts are not the talk. This lesson is usability’s first meeting. You will learn what the word honestly means. You will see where the easy machine came from. You will learn why big and close beats small and far, which design instincts sort the usable from the unusable, how the widest door of all gets opened, and what the whole craft owes to the human body in the chair. This is also the chapter’s close. You have studied the handshake from both sides. Now it gets judged — honestly — from the human’s side of the desk.' },
    { kind: 'image', src: '/figures/computer-fundamentals/cf-2-3-usability.webp', alt: 'A traveller at an airport reaching out to tap a touchscreen check-in kiosk.', caption: 'The quality question. Not which devices carry the talk — how well it goes. A machine can hold the finest devices ever built and still leave its human quietly beaten.' },

    // ================================================================
    // 2. WHAT "EASY TO USE" ACTUALLY MEANS
    // ================================================================
    { kind: 'heading', text: 'What “Easy to Use” Really Means' },
    { kind: 'para', text: 'Start with the words themselves. Everyone says “easy to use”. Almost nobody says what it means. In this book, a machine earns the phrase under one strict rule. The human can do the job without fighting the machine. Look where the job of moving sits. It sits on the machine. Never on the human. Why? The machine is new-made and freely changeable. The human arrives with millions of years of eye, hand and habit already installed. You cannot send a person back to the shop for a redesign. So when the two disagree, the machine must move. That one rule hides four small questions. Learn them by name. Every usability judgement you ever make is one of these four in disguise. How fast can a stranger get useful work done? Once trained, how much work flows each minute? When a mistake happens, is it caught, forgiven and undone? And how does the whole talk feel — would the human choose this machine again tomorrow?' },
    { kind: 'callout', tone: 'definition', title: 'Definition — usability', text: 'A machine is said to be `usable` when the human can do the job without fighting the machine — when the interface carries the task across the boundary with learnability, efficiency, error-tolerance and satisfaction. In five-year-old words: a usable machine is a kind machine. You press, it helps. You slip, it forgives. You walk away, you want to come back. Thus usability is a property of the whole conversation, never of any one device: a fast keyboard and a fine screen can still hold a conversation nobody can win.' },
    { kind: 'para', text: 'The four axes just named are this lesson’s census. Each axis is one small question. Hold them up the way you would check a new toy before trusting it. The census asks of any machine:' },
    { kind: 'list', marker: 'roman', items: [
      '(i) **learnability** — can a stranger reach useful work quickly, with no manual? The “how fast can I start?” question;',
      '(ii) **efficiency** — once the human is trained, how much work flows for each bit of effort? The “was the training worth it?” question;',
      '(iii) **error-tolerance** — when the human errs (and the human will), does the machine forgive? The “is the mistake survivable?” question;',
      '(iv) **satisfaction** — how does the talk feel? Would the human come back tomorrow? The “would you choose it again?” question.',
    ] },
    { kind: 'para', text: 'Two honest notes before the census gets used anywhere. First: all four axes are qualitative. This lesson hands you no usability score. No number from zero to a hundred. If someone sells you one, ask to see exactly what they counted. Second: the axes judge the machine against a human pace. That pace deserves one honest number. Lesson 2.1 met the typing-test trick — one word is counted as five characters. A rough average typist keeps up about $40$ words per minute. At five characters a word, that is $40 \\times 5 = 200$ characters per minute. So the human side of the talk offers two hundred characters a minute. The machine side chews millions of characters a second. Feel the gap. A usable design never asks the human side to pretend to be the machine side. That lopsidedness, honestly priced, is where every instinct in this lesson begins. Illustration 1 does the pricing.' },
    { kind: 'example', title: 'Illustration 1. Price the human side of the talk: 40 words per minute, counted in characters.', steps: [
      'Take the rough average typist: about $40$ words per minute — a ballpark, honestly labelled.',
      'Apply the typing-test trick: one word counts as $5$ characters.',
      'Multiply: $40 \\times 5 = 200$ characters per minute.',
      'Check the scale: the machine side chews millions of characters each second. The human side offers $200$ per minute. That is an honest gap of pace.',
      'Hence the human side of the talk runs at about $200$ characters per minute — and a usable design never demands more.',
    ] },
    { kind: 'terms', items: [
      { term: 'Usability', def: 'how kindly the human–machine talk goes: the human does the job without fighting the machine — judged on learnability, efficiency, error-tolerance and satisfaction.' },
      { term: 'Learnability', def: 'the first census question: how quickly a stranger reaches useful work — the “how fast can I start?” question.' },
      { term: 'Efficiency', def: 'the second census question: once the human is trained, how much work flows for each bit of effort.' },
      { term: 'Error-tolerance', def: 'the third census question: how gracefully the machine absorbs the mistakes the human is sure to make.' },
      { term: 'Satisfaction', def: 'the fourth census question: how the talk feels — would the human choose this machine again tomorrow?' },
      { term: 'GUI (graphical user interface)', def: 'a machine you talk to with pictures — windows, icons, menus and a pointer — not by typed commands alone.' },
      { term: 'WIMP', def: 'the GUI’s four furniture pieces: windows, icons, menus, pointer — the classic set of the desktop metaphor.' },
      { term: 'Affordance', def: 'what a thing shows about its own use — the handle that says “pull”, the plate that says “push”; the word was borrowed from the psychologist James J. Gibson.' },
    ] },
    { kind: 'callout', tone: 'insight', title: 'Note — the user is never wrong', text: 'When a human cannot use a machine, the verdict of this whole lesson is that the machine is at fault — not the human. In five-year-old words: if nobody in the house can open the toy box, you do not blame every child — you fix the box. The human cannot be recalled and redesigned; the machine can. The machine is the one being asked to adapt, and every instinct taught below is one direction of that adapting. The instincts have a name and an owner — Don Norman — and he arrives in full later in this lesson; hold the verdict until then.' },

    // ================================================================
    // 3. THE LINEAGE OF "EASY"
    // ================================================================
    { kind: 'heading', text: 'The Family Tree of “Easy”' },
    { kind: 'para', text: 'Usability has a story. Walk it slowly, because every instinct in the rest of this lesson was invented by someone with a name and a date. Here is the strange truth of that story. The “easy” machine took roughly forty years to travel from a page of writing to a box in the shops — an overnight success, four decades long. The walk runs from Vannevar Bush to Windows 1.0, through eight witnesses. Every date in this section is a fact of record, pinned and checked. Anything the section cannot pin, it says “roughly” — or says nothing at all.' },
    { kind: 'para', text: 'The dream came first, and it came on paper. In July 1945 — in The Atlantic Monthly — Vannevar Bush published the essay that imagined the **Memex**: a machine the size of a desk. A reader would build little trails through knowledge, linking one page to the next the way the mind wanders — and walk those trails again later. No such machine existed. No screen. No pointer. Nothing to touch. But the instinct was already whole: knowledge should be arranged the way a human arranges it, not the way a library stacks it. The pointing arrived nearly two decades later. In 1963, Ivan Sutherland’s **Sketchpad** ran on the TX-2 computer at MIT Lincoln Laboratory. For the first time, a human held a light pen and pointed straight at objects on the screen — at a line, at a vertex (a corner) — and the machine answered the pointing. Between Bush and Sutherland, both halves of the graphical interface were on the table: linking pages by association, and reaching out to touch the picture.' },
    { kind: 'para', text: 'Then came the show lesson 2.1 already gave you — and it earns its encore here, because it belongs to this family tree even more than to the input census. On 9 December 1968 — the “Mother of All Demos” — Douglas Engelbart stood before an audience and steered a cursor with the hand-sized device you met as the mouse. Lesson 2.1 catalogued what the mouse IS: a counting device, reporting its motion as numbers. This lesson asks what the audience SAW. For the first time in public, a human talked with a machine by pointing and clicking — and the machine answered back. The whole shape of the modern handshake. On one stage. In one sitting.' },
    { kind: 'callout', tone: 'historical', title: 'Historical note — the family tree of “easy”, pinned', text: 'The dream: Bush’s Memex, The Atlantic Monthly, July 1945 — trails through knowledge. The pointing: Sutherland’s Sketchpad, 1963 — the TX-2’s light pen at MIT Lincoln Laboratory. The show: Engelbart’s, 9 December 1968 — the mouse, back again from lesson 2.1. The desk game — the desktop metaphor: the Xerox Alto, first machines 1 March 1973 — a 606 × 808-pixel black-and-white display, never sold in shops. The first GUI computer you could buy: the Xerox Star 8010, 27 April 1981, at 16,595 US dollars for one workstation. The next rung down: the Apple Lisa, unveiled 19 January 1983, at 9,995 US dollars; then the Macintosh 128K, 24 January 1984, at 2,495 US dollars — introduced with the “1984” commercial during Super Bowl XVIII on 22 January 1984. The era when it became normal: Windows 1.0, 20 November 1985.' },
    { kind: 'para', text: 'Inside Xerox’s research laboratory, the desk game found its furniture. The Alto — first machines on 1 March 1973 — carried a black-and-white bitmap screen of $606 \\times 808$ pixels. Count the census: $606 \\times 808 = 489{,}648$ picture elements, each one told to be light or dark. On that modest grid, the desktop metaphor was first drawn whole. The screen became a desk top. Documents sat on it as icons. The pointer moved them about. The Alto was never sold in shops — a laboratory witness, seen by few. Its commercial heir, the Xerox Star 8010, reached the market on 27 April 1981 at $16{,}595$ US dollars for one workstation. It earns its line in every history for one reason: it was the first commercial GUI personal computer — the first time the picture-talk could be bought. The instinct it taught was sobering. Easy costs. Sixteen thousand five hundred ninety-five dollars for ONE workstation put picture-talk beyond nearly every desk it might have served.' },
    { kind: 'para', text: 'Then the price ladder fell, rung by rung — and the falling is the story. The Apple Lisa — unveiled 19 January 1983 — asked $9{,}995$ US dollars. A lower rung, still far above the family desk. The Macintosh 128K followed on 24 January 1984 at $2{,}495$ US dollars. It was introduced with the “1984” commercial during Super Bowl XVIII, broadcast on 22 January 1984 — two days before the machine itself. At that rung, picture-talk finally reached the many. The ladder’s arithmetic belongs to this lesson, and it is kept honest: the Macintosh asked $2495 \\div 16595 = 0.1503465$ of the Star’s price — about $15.03$ per cent, roughly fifteen cents on the Star’s dollar. And when Windows 1.0 arrived on 20 November 1985, picture-talk stopped being one maker’s idea. It became the normal way a human meets a machine. Table 1 files the eight witnesses. Figure 1 draws the rail they hang from.' },
    { kind: 'table', caption: 'Table 1. The family tree of “easy” — eight witnesses, each teaching one instinct.', head: ['Witness', 'Date', 'Price (US dollars)', 'The instinct it taught'], rows: [
      ['Bush’s Memex (a vision)', 'July 1945', '— (never built)', 'knowledge can wear trails the human chooses'],
      ['Sutherland’s Sketchpad', '1963', '— (laboratory)', 'you can point AT objects on the screen'],
      ['Engelbart’s demonstration', '9 December 1968', '— (a demonstration)', 'the mouse and the whole show, live'],
      ['Xerox Alto', '1 March 1973', 'never sold commercially', 'the desktop metaphor on a 606 × 808 screen'],
      ['Xerox Star 8010', '27 April 1981', '16,595 (one workstation)', 'the first commercial GUI personal computer'],
      ['Apple Lisa', 'unveiled 19 January 1983', '9,995', 'the GUI at a lower rung of the ladder'],
      ['Macintosh 128K', '24 January 1984', '2,495', 'the GUI priced for the many'],
      ['Windows 1.0', '20 November 1985', '—', 'the graphical conversation becomes the default'],
    ] },
    { kind: 'figure', caption: 'Figure 1. The timeline cascade, 1945 to 1985. Eight witnesses ride one rail: Memex, Sketchpad, the demo, the Alto, the Star, the Lisa, the Macintosh, Windows 1.0. The bracket above spans 39 years, from Bush’s dream to the Macintosh. The short brackets beneath mark the smaller gaps. And at the bottom stands the price ladder, drawn to scale: 16,595 US dollars falling to 9,995, falling again to 2,495.', svg: in23TimelineSvg() },
    { kind: 'para', text: 'Read Figure 1 slowly. It holds the whole section in one drawing. The rail runs left to right — forty years of it. The eight milestones crowd closer as they go. The cascade speeds up as it nears the shops. The bracket above spans Bush’s 1945 essay to the 1984 Macintosh: $1984 - 1945 = 39$ years, from the written dream to the machine on the many desks. The brackets beneath date the shorter gaps. Sketchpad to the demonstration: $1968 - 1963 = 5$ years. The Alto to the Star: $1981 - 1973 = 8$ years. The Star to Windows 1.0: $1985 - 1981 = 4$ years. And at the bottom the price ladder stands in three bars, drawn to scale. $16{,}595$ dollars for the Star. Falling $39.77$ per cent to the Lisa’s $9{,}995$. Falling a further $75.04$ per cent to the Macintosh’s $2{,}495$. The Star asked $6.65$ times the Macintosh’s price; the Lisa, $4.01$ times it. Illustrations 2 and 3 work the two censuses — prices and spans — as chains.' },
    { kind: 'example', title: 'Illustration 2. The Macintosh’s 2,495 dollars next to the Star’s 16,595: what percentage?', steps: [
      'Take the two pinned prices: the Star 8010 at $16{,}595$ US dollars, the Macintosh 128K at $2{,}495$ US dollars.',
      'Divide the later by the earlier: $2495 \\div 16595 = 0.1503465$.',
      'Express as a percentage: $0.1503465 \\times 100 \\approx 15.03$ per cent.',
      'Check the scale: about fifteen cents on the Star’s dollar — by far the steepest step of the ladder.',
      'Hence the Macintosh asked about $15.03$ per cent of the Star’s price — and picture-talk became affordable.',
    ] },
    { kind: 'example', title: 'Illustration 3. Date the cascade: four gaps in the family tree.', steps: [
      'Take the pinned dates and subtract, pair by pair.',
      'Sketchpad (1963) to the demonstration (9 December 1968): $5$ years.',
      'The Alto (1 March 1973) to the Star (27 April 1981): $8$ years.',
      'Now, the Star (1981) to Windows 1.0 (20 November 1985): $4$ years.',
      'And Bush’s vision (July 1945) to the Macintosh (24 January 1984): $39$ years.',
      'Hence the gaps run $5$, $8$, $4$ and $39$ years — the last one the whole walk, from the written dream to the machine for the many.',
    ] },

    // ================================================================
    // 4. WIMP AND THE DESKTOP METAPHOR
    // ================================================================
    { kind: 'heading', text: 'WIMP and the Make-Believe Desk' },
    { kind: 'para', text: 'What did the family tree buy? By the time the cascade reached the shops, the graphical interface had settled on four pieces of furniture. The four go by an honest acronym: **WIMP** — windows, icons, menus, pointer. A **window** is a rectangle of the screen given to one running talk. It can grow, shrink and move, so several talks can share one desk. An **icon** is a small picture standing for a thing — a document, a folder, a wastebasket, a program. Compact, and known at a glance. A **menu** is a list of choices, shown when you ask for it. The machine holds out its choices instead of waiting to be told a secret word. And the **pointer** is the arrow you steer — with lesson 2.1’s mouse, or with a touch — so the human can point at things instead of describing them. Four pieces. Every desktop you have ever used is some dialect of them.' },
    { kind: 'terms', items: [
      { term: 'Window', def: 'a rectangle of the screen given to one running talk — it grows, shrinks and moves, and several share the desk.' },
      { term: 'Icon', def: 'a small picture standing for a thing — a document, a folder, a program — compact and known at a glance.' },
      { term: 'Menu', def: 'a list of choices shown when you ask, so the machine offers its options instead of waiting for a secret word.' },
      { term: 'Pointer', def: 'the steerable mark of where the human is pointing — the mouse’s arrow, or the finger’s touch.' },
      { term: 'Desktop metaphor', def: 'the interface’s big game of make-believe: the screen plays a desk top, documents play paper, storage plays folders — first drawn on the Xerox Alto’s 606 × 808 screen.' },
      { term: 'Recognition over recall', def: 'the make-believe’s power: it is easier to know a pictured thing when you see it than to remember a typed command — pointing at a menu instead of recalling a word.' },
    ] },
    { kind: 'para', text: 'The four pieces ride on one big game of make-believe. The game has a formal name: the **desktop metaphor**. The screen pretends to be the top of a desk. Documents pretend to be sheets of paper. Storage pretends to be folders that hold them. Deleting pretends to be dropping a paper in a wastebasket. Why pretend at all? Because of the best trade in interface design — the one the family tree had been buying since 1945. Its name: **recognition over recall**. Show a human a picture of a folder. No training needed. No manual. No word-list to learn by heart. The years of desk-life already installed do the work. A typed command demands recall — the human must hold the word in the head and produce it exactly. A pictured thing demands only recognition — the human just has to know it when shown. Learnability, the first census question, is what the make-believe buys. And it buys it wholesale.' },
    { kind: 'para', text: 'But the make-believe has honest limits. A book that teaches the game without teaching its lies would be teaching advertising. Underneath, the machine is not a desk. And the game trains habits that are — precisely — lies about the machine. This lesson flags three of its own:' },
    { kind: 'list', marker: 'roman', items: [
      '(i) the wastebasket that quietly empties itself. A paper basket waits for the hand that owns it. The on-screen basket may empty itself on a timetable the human never set. The habit it trains — “the bin holds my deleted things” — is a lie the machine tells for tidiness;',
      '(ii) the folder that “contains”. The machine really stores a list of names, plus a note of where each file’s bytes live. “Moving” a file into a folder only edits the list. Nothing moves. The habit it trains — “the file is IN the folder” — is a lie about a list entry;',
      '(iii) the file icon that seems to BE the document. The icon is only a label — a picture standing for one entry in the list. Dragging it to the wastebasket removes the entry. It need not at once destroy the bytes it named. The habit it trains — “the picture is the thing” — is the deepest lie of the three.',
    ] },
    { kind: 'para', text: 'None of this condemns the make-believe. A usable lie that admits it is a lie is a fine tool. The census below files what the machine really does under each picture. Read it twice. Once, as a table of translations. Twice, as a lesson in how far the screen’s pretty poetry sits from the machine’s plain prose. From the above discussion, it follows that the desktop metaphor is the first great act of usability engineering in this book’s story. It bought learnability at the price of honesty about the machine. And the trade has held for four decades — because recognition is worth that price.' },
    { kind: 'table', caption: 'Table 2. The make-believe desk, translated — what each picture really is underneath.', head: ['Desktop object', 'What the machine really does'], rows: [
      ['the file icon', 'a name plus a place in a list; the picture is a label, not the data'],
      ['the folder', 'a list of names; opening it asks software to read the list'],
      ['the wastebasket', 'a holding list; emptying it is a scheduled rewrite, not a bin carried out'],
      ['the window', 'a rectangle the software repaints; “stacking” is a painting order, not paper piling'],
      ['the menu', 'a list of choices shown when asked; choosing one runs a piece of code'],
      ['the desktop itself', 'the screen’s root drawing; there is no desk under the icons'],
    ] },

    // ================================================================
    // 5. WHY BIG AND CLOSE WINS: FITTS'S LAW
    // ================================================================
    { kind: 'heading', text: 'Why Big and Close Wins: Fitts’s Law' },
    { kind: 'para', text: 'The family tree gave the talk its furniture. One researcher gave it a law of aiming. In 1954 — years before any of it shipped — Paul M. Fitts published a paper in the Journal of Experimental Psychology, named “The information capacity of the human motor system in controlling the amplitude of movement”. Its question was so plain it sounds like a child asking: how hard is it to hit a target? Hold a pointer a little way from a button. Now move, and tap. Everyone knows the playground answer. A big button is easier to hit than a small one. A near button is easier than a far one. Fitts’s gift was to PRICE the folk answer. He showed that a movement’s difficulty can be measured in the very money this whole book trades in — bits.' },
    { kind: 'para', text: 'Meet the law gently, at first-meeting level. Two numbers describe any aiming job. $D$: the distance from where the pointer starts to the target’s middle. $W$: the target’s width — how much room you have to land in. Everything the law says lives in those two letters. Double the width? Easier to hit. Halve the distance? Easier again. And here is the beautiful part: each of those moves buys back exactly the same amount — one bit’s worth. The derivation below prices the landing in bits. One honesty note rides along. The law is empirical: it grew out of experiments, not out of proofs. This lesson prices the index without teaching the full theory behind it. The full theory waits behind the doorstep named at this lesson’s end.' },
    { kind: 'derivation', title: 'Pricing a target in bits', statement: 'Given a target of width W whose centre lies a distance D from the pointer, price the difficulty of the aiming movement as an index in bits.', steps: [
      { label: 'Name the two measurements', formula: 'D = \\text{distance to the target’s centre}, \\quad W = \\text{target width}', explanation: 'Everything the law needs lives in these two letters: how far to go, and how much room to land in. The 1954 form doubles the distance inside the ratio.' },
      { label: 'Form the ratio', formula: '\\frac{2D}{W}', explanation: 'The ratio weighs the length of the journey against the size of the landing zone. A far target makes it large. A narrow target makes it large too. Both are hard, priced in the same money.' },
      { label: 'Take the binary logarithm', formula: 'ID = \\log_{2}\\!\\left(\\frac{2D}{W}\\right)', explanation: 'The logarithm turns the ratio into bits — the **index of difficulty**, the price tag of the aim. Double the ratio and the price rises by exactly one bit. Halve it and the price falls by exactly one.' },
      { label: 'Check the one-bit law', formula: 'ID = \\log_{2}(2D) - \\log_{2}(W)', explanation: 'Split the logarithm and the law falls out by itself. Double $W$ and the subtracted part grows by exactly one bit. Halve $D$ and the first part shrinks by exactly one bit. Either move saves one bit. Always.' },
    ], result: 'Thus, the index of difficulty is $ID = \\log_{2}(2D/W)$ bits — bigger or nearer is cheaper, and doubling $W$ or halving $D$ saves exactly one bit, always.' },
    { kind: 'equation', latex: 'ID = \\log_{2}\\!\\left(\\frac{2D}{W}\\right) \\tag{1}', note: 'Fitts’s index of difficulty, in its 1954 form. D is the distance to the target’s middle. W is the target’s width. The price is in bits.' },
    { kind: 'formula', name: 'Fitts’s index of difficulty', latex: 'ID = \\log_{2}\\!\\left(\\frac{2D}{W}\\right)', note: 'The 1954 form. A target 20 mm wide at 200 mm costs log2(20) = 4.3219281 bits. A target 10 mm wide at 400 mm costs log2(80) = 6.3219281 bits.' },
    { kind: 'para', text: 'Now watch the law price two honest targets. Figure 2 draws them. The first is wide and near: $W = 20$ millimetres, $D = 200$ millimetres — about a menu-bar button at the top of a handheld screen. The second is narrow and far: $W = 10$ millimetres, $D = 400$ millimetres — a shrunken button sent to a corner. The index does the sorting. The first target costs $\\log_{2}(2 \\times 200/20) = \\log_{2}(20) = 4.3219281$ bits. The second costs $\\log_{2}(2 \\times 400/10) = \\log_{2}(80) = 6.3219281$ bits. Read the prices the way this lesson reads every price. The narrow, far target is two full bits dearer than the wide, near one. Half the width cost one bit. Twice the distance cost one bit. And the costs stack. Illustrations 4 and 5 work each target as a chain.' },
    { kind: 'figure', caption: 'Figure 2. Two targets, priced. The wide, near one (W = 20 mm at D = 200 mm) costs 4.3219281 bits. The narrow, far one (W = 10 mm at D = 400 mm) costs 6.3219281 bits. D and W are labelled on both — and the two-bit gap shows at a glance.', svg: in23FittsTargetsSvg() },
    { kind: 'example', title: 'Illustration 4. Price the wide, near target: W = 20 mm at D = 200 mm.', steps: [
      'Take the two measurements: width $W = 20$ mm, distance $D = 200$ mm.',
      'Substitute into the index: $ID = \\log_{2}(2 \\times 200/20) = \\log_{2}(20)$.',
      'Now, take the logarithm: $\\log_{2}(20) = 4.3219281$ bits.',
      'Check the folk answer: big and near — and the price is indeed this lesson’s cheaper target.',
      'Hence the wide, near target costs $4.3219281$ bits.',
    ] },
    { kind: 'example', title: 'Illustration 5. Price the narrow, far target: W = 10 mm at D = 400 mm.', steps: [
      'Take the two measurements: width $W = 10$ mm, distance $D = 400$ mm.',
      'Substitute into the index: $ID = \\log_{2}(2 \\times 400/10) = \\log_{2}(80)$.',
      'Now, take the logarithm: $\\log_{2}(80) = 6.3219281$ bits.',
      'Compare with Illustration 4: $6.3219281 - 4.3219281 = 2$ bits dearer — half the width and twice the distance, one bit each.',
      'Hence the narrow, far target costs $6.3219281$ bits, a full two bits more than the wide, near one.',
    ] },
    { kind: 'callout', tone: 'theorem', title: 'Theorem — the one-bit law', text: 'Doubling a target’s width, or halving the distance to it, drops the index of difficulty by exactly one bit. In five-year-old words: make the button twice as wide, or bring it half as near — either way you save one whole bit, every time. For at fixed $D$, doubling $W$ halves the ratio $2D/W$, and $\\log_{2}$ of half a thing is one bit less; at fixed $W$, halving $D$ halves the ratio the same way. Thus $5.3219281 \\to 4.3219281$ bits ($W$ doubled from 10 to 20 mm at $D = 200$ mm) and $4.3219281 \\to 3.3219281$ bits ($D$ halved from 200 to 100 mm at $W = 20$ mm) — each move worth exactly one bit, whatever the target.' },
    { kind: 'para', text: 'The one-bit law is the designer’s exchange rate. It deserves one worked walk before you trust it. Take the width doubling first. At $D = 200$ mm, a $10$-mm-wide target costs $\\log_{2}(40) = 5.3219281$ bits. Double the width to $20$ mm. The cost falls to $\\log_{2}(20) = 4.3219281$ bits. One bit saved — exactly. Take the distance halving next. At $W = 20$ mm, a target $200$ mm away costs $4.3219281$ bits. Halve the distance to $100$ mm. The cost falls to $\\log_{2}(10) = 3.3219281$ bits. One bit again — exactly. Why does the starting size not matter? Because the saving is a difference of logarithms. One doubling, one halving, one bit. Illustration 6 works both moves as chains. Illustration 7 spends them on a redesign you have met on every phone.' },
    { kind: 'example', title: 'Illustration 6. Prove the one-bit law with the pinned arithmetic: both moves.', steps: [
      'Take the width move: $W = 10$ mm at $D = 200$ mm costs $\\log_{2}(40) = 5.3219281$ bits.',
      'Double the width: $W = 20$ mm at the same distance costs $\\log_{2}(20) = 4.3219281$ bits.',
      'Subtract: $5.3219281 - 4.3219281 = 1$ bit exactly.',
      'Now, the distance move: $W = 20$ mm at $D = 200$ mm costs $4.3219281$ bits; halve the distance to $D = 100$ mm and the cost is $\\log_{2}(10) = 3.3219281$ bits.',
      'Subtract again: $4.3219281 - 3.3219281 = 1$ bit exactly.',
      'Hence each doubling of width and each halving of distance saves exactly one bit — the one-bit law, checked on both moves.',
    ] },
    { kind: 'example', title: 'Illustration 7. Redesign a phone’s icons: 6 mm at 240 mm, doubled and moved nearer.', steps: [
      'Take the awkward design: icons $W = 6$ mm wide, thumb resting $D = 240$ mm away.',
      'Price it: $ID = \\log_{2}(2 \\times 240/6) = \\log_{2}(80) = 6.3219281$ bits — as costly as the narrow, far target of Figure 2.',
      'Now, take the redesign: double the icons to $W = 12$ mm and move them nearer, to $D = 120$ mm.',
      'Price the redesign: $ID = \\log_{2}(2 \\times 120/12) = \\log_{2}(20) = 4.3219281$ bits.',
      'Subtract: $6.3219281 - 4.3219281 = 2$ bits saved — one for the doubled width, one for the halved distance, by the one-bit law.',
      'Hence the redesign saves exactly $2$ bits — and the saving is why phone icons grow bigger and creep nearer to the thumb as designs grow up.',
    ] },
    { kind: 'callout', tone: 'insight', title: 'Note — the screen’s edge is infinitely deep', text: 'A target parked at the very edge of the screen acts as if it were endlessly deep in that direction. The pointer cannot slide past the edge. However far the hand travels, it lands. In Fitts’s money, the edge target is priced as if only a fraction of its width — the room beyond the screen costs nothing. That is why menu bars live at the TOP edge of desktop screens, and thumb controls at the BOTTOM edge of phones: the frame does half the aiming. No number is needed for the observation. The edge itself is the affordance.' },
    { kind: 'para', text: 'One more honesty note, and this section closes. The index above is Fitts’s 1954 form. A later cousin — the Shannon form — prices the same job as $\\log_{2}(D/W + 1)$, always a shade lower: the wide, near target at $\\log_{2}(11) = 3.4594316$ bits, the narrow, far one at $\\log_{2}(41) = 5.3575520$ bits. The two forms rank every pair of targets the same way. Wider and nearer always wins. Which form a study uses is just that study’s own bookkeeping. This lesson prices with the 1954 form and says so. A first meeting owes you the shape of the law and its honest edges — not its scholarly squabbles. Those belong to the book behind the doorstep.' },
    { kind: 'terms', items: [
      { term: 'Fitts’s law', def: 'the experimenter’s law of aiming (Paul M. Fitts, 1954): aim difficulty grows with the logarithm of distance over width — bigger and closer is faster.' },
      { term: 'Index of difficulty (ID)', def: 'Fitts’s price of an aim, in bits: the 1954 form $\\log_{2}(2D/W)$, with D the distance to the target’s middle and W the target’s width.' },
      { term: 'The one-bit law', def: 'the trade-in price inside Fitts’s index: double the width or halve the distance, and the index drops by exactly one bit, whatever the target.' },
    ] },

    // ================================================================
    // 6. THE DESIGN INSTINCTS
    // ================================================================
    { kind: 'heading', text: 'The Design Instincts' },
    { kind: 'para', text: 'Fitts priced the aiming. The instincts price everything else. The words belong to Don Norman. He gathered them in The Design of Everyday Things (1988) — a book about doors, kettles and light switches that happened to change how software is judged. One of Norman’s words is borrowed. **Affordance** — taken from the psychologist James J. Gibson — names what a thing SHOWS about its own use. The handle that says “pull”. The plate that says “push”. The button-shaped thing that begs to be pressed. Around that borrowed word, Norman built a first-aid kit of instincts. Each is one question you can hold up to any machine, kettle or computer. Each can be answered at a glance. This lesson walks six of them, first-meeting level:' },
    { kind: 'list', items: [
      '**visibility** — can the human SEE what the machine is doing, and what can be done next? A print job that shows its own progress bar answers. One that vanishes into silence does not.',
      '**feedback** — does the machine ANSWER every move, at once? The keypress that echoes on screen (lesson 2.1’s chain) is feedback in its purest form.',
      '**mapping** — does the control RESEMBLE its effect? Stove knobs laid out in the same shape as the burners map well. A row of identical switches for four far-away lamps does not.',
      '**affordance** — does the object SHOW its own use? The scrollbar’s thumb says “drag me”. The underlined word says “press me”. Gibson’s word, Norman’s use.',
      '**consistency** — do the same words and the same moves mean the same things everywhere? One window’s “Close” and another’s “Quit” — both throwing away your work — break it.',
      '**constraints** — does the machine make the wrong move impossible, or at least hard? The greyed-out button that waits for the last required box is a constraint being polite.',
    ] },
    { kind: 'para', text: 'Hold the six against the census of section 2. You will see they are its instruments. Learnability is mostly visibility plus affordance. Efficiency is feedback plus mapping. Error-tolerance is constraints plus forgiveness. Satisfaction is all six added up, felt. Norman later carried the kit into the computer world itself. He joined Apple in 1993. His first title there — so the story of the naming goes, and it is his own — was **User Experience Architect**. That was the first time “user experience” appeared on a job title. The title matters for this lesson’s census. “Experience” names the whole talk again — the very thing “usability” names — felt from the human’s chair.' },
    { kind: 'para', text: 'A kit of instincts wants a checklist to run with. The industry’s most-quoted checklist is Jakob Nielsen’s. It grew out of the **heuristic-evaluation** work Nielsen began with Rolf Molich in 1990. In 1994 he published his ten usability heuristics: ten questions, sharp enough to ask of any machine in one afternoon, general enough to outlive any fashion. They are cousins of Norman’s instincts — visibility walks in both. Table 3 files them as a checklist, with the one-line question each asks. Treat the table as an inspector’s card. Walk any screen down the ten rows. Mark where it fails. The marks are your to-fix list.' },
    { kind: 'table', caption: 'Table 3. Nielsen’s ten usability heuristics (1994) as a checklist — the one-line question each one asks.', head: ['Heuristic', 'What it asks'], rows: [
      ['visibility of system status', 'can I see, right now, what the machine is doing?'],
      ['match between system and real world', 'does it speak the human’s language, not the machine’s?'],
      ['user control and freedom', 'can I back out of a wrong turn — undo, cancel, escape?'],
      ['consistency and standards', 'do the same words and moves mean the same things everywhere?'],
      ['error prevention', 'is the wrong move made hard before it is made?'],
      ['recognition rather than recall', 'are the choices shown, not remembered?'],
      ['flexibility and efficiency of use', 'can the expert speed up without breaking the beginner?'],
      ['aesthetic and minimalist design', 'does every visible thing carry information?'],
      ['help users recognise, diagnose, recover from errors', 'are errors plain-spoken, and is the way out shown?'],
      ['help and documentation', 'when help is needed, can it be found and used?'],
    ] },
    { kind: 'para', text: 'Notice how much of the table you have already met in the wild. Recognition rather than recall is the desktop make-believe’s whole trade (section 4). Visibility of system status is lesson 2.1’s keypress echo, grown up. Error prevention is the greyed-out button. Consistency is the WIMP dialect holding steady across every window. The heuristics are not new laws. They are the same instincts, arranged as a checklist a busy team can really run. And a checklist is only as good as its sharpest failure. So one classic failure gets its own caution box.' },
    { kind: 'callout', tone: 'warn', title: 'Caution — the silent button', text: 'The classic failure is the button that gives no answer. You press it. Nothing you can see or hear changes — no motion, no message, no mark — while the work quietly begins behind the glass. So you press it again. And again. The machine, already three requests deep, may politely obey all three. One instinct failed: feedback. And every other instinct pays the bill. The double-submit is not impatience. It is the machine’s silence, charged to the human. Cure: answer EVERY move inside a blink — even if the honest answer is only “working…”.' },
    { kind: 'terms', items: [
      { term: 'Visibility', def: 'the instinct that asks: can the human see what the machine is doing, and what can be done next?' },
      { term: 'Feedback', def: 'the instinct that asks: does every human move get a prompt answer the human can notice?' },
      { term: 'Mapping', def: 'the instinct that asks: do the controls look like their effects — shape against shape, move against move?' },
      { term: 'Consistency', def: 'the instinct that asks: do the same words and the same moves mean the same things everywhere?' },
      { term: 'Constraints', def: 'the instinct that asks: has the wrong move been made impossible, or at least hard?' },
      { term: 'User experience', def: 'the whole talk, felt from the human’s chair — the phrase first appeared as a job title, User Experience Architect, at Apple in 1993.' },
      { term: 'Heuristic evaluation', def: 'checking a machine against a checklist of instincts — Nielsen’s ten heuristics of 1994, grown from the 1990 Molich–Nielsen work.' },
    ] },

    // ================================================================
    // 7. THE WIDEST DOOR: ACCESSIBILITY
    // ================================================================
    { kind: 'heading', text: 'The Widest Door: Accessibility' },
    { kind: 'para', text: 'Every instinct so far serves the human in the chair. One human. This human. Whoever is guessed to be sitting there. This section widens the chair. **Accessibility** is usability with no guesses about the human. The machine must carry the talk for a reader who cannot see the screen. For a viewer who cannot hear the sound. For a user who cannot hold a pointer, or press two keys at once. In this book’s terms it is not a kindness bolted on after the design is finished. It is a first-class usability instinct, tested with the same census as all the others: can the stranger reach useful work? The practical census is short, and worth naming. **Captions**, so the sound carries a written twin. **Sufficient contrast**, so light against dark survives every eye. **Screen readers**, so the picture carries a spoken description. And **keyboard-only operation**, so every talk can be held with no mouse at all.' },
    { kind: 'para', text: 'Accessibility has a shared rulebook. Its chain of versions is pinned fact. The **Web Content Accessibility Guidelines — WCAG** — are published by the W3C, the web’s standards house. The chain runs like this. Version 1.0 on 5 May 1999. Version 2.0 on 11 December 2008. Version 2.1 on 5 June 2018. Version 2.2 on 5 October 2023. The gaps between the links are a small sum worth doing once. They measure how slowly shared honesty improves. $2008 - 1999 = 9$ years between 1.0 and 2.0. $2018 - 2008 = 10$ years between 2.0 and 2.1. $2023 - 2018 = 5$ years between 2.1 and 2.2. And $2023 - 1999 = 24$ years from the first link to the latest. Table 4 files the chain.' },
    { kind: 'table', caption: 'Table 4. The WCAG chain — four links in twenty-four years.', head: ['Version', 'Dated', 'Gap since the previous link'], rows: [
      ['WCAG 1.0', '5 May 1999', '— (the first link)'],
      ['WCAG 2.0', '11 December 2008', '9 years'],
      ['WCAG 2.1', '5 June 2018', '10 years'],
      ['WCAG 2.2', '5 October 2023', '5 years'],
      ['the whole chain', '1999 to 2023', '24 years'],
    ] },
    { kind: 'para', text: 'Why does this section’s census deserve a seat beside Fitts’s bits? Because of something the built world proved long before screens existed. This lesson calls it the **curb-cut instinct**. Curb cuts — the little sloped ramps where a pavement meets a road — were cut for wheelchair riders. Who uses them most today? Parents with prams. Travellers with suitcases. Workers with trolleys. Designs made for the few end up serving everyone. The screen’s curb cuts behave the same way. Captions serve a deaf viewer in a noisy kitchen. Keyboard-only operation serves a power user who never touches the mouse. Contrast that survives a weak eye also survives bright sunlight on a phone. The widest door is the one everyone walks through. And a machine unusable without eyes, ears and a mouse is unusable in a noisy street at noon — whoever is holding it.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner — what the papers ask', text: 'School and board “computer awareness” papers — and the banking and SSC families of competitive exams — keep a small, steady set of asks on this lesson’s ground. All exam-style: original items in the examination idiom, not real past-paper questions. (i) Define usability and name its axes — learnability, efficiency, error-tolerance, satisfaction. (ii) Expand WIMP and name the desktop metaphor’s pieces. (iii) The GUI lineage’s dated chain — Memex July 1945, Sketchpad 1963, the demo 9 December 1968, Alto 1 March 1973, Star 27 April 1981, Lisa 19 January 1983, Macintosh 24 January 1984, Windows 1.0 20 November 1985 — often as an “arrange in chronological order” item. (iv) Fitts’s law stated qualitatively — bigger and closer is faster. (v) The 20-20-20 rule and one line of ergonomic advice. Master this lesson’s tables, and each ask shrinks to a lookup.' },
    { kind: 'terms', items: [
      { term: 'Accessibility', def: 'usability with no guesses about the human: the talk must carry for readers who cannot see, viewers who cannot hear, and users who cannot hold a pointer.' },
      { term: 'WCAG', def: 'the Web Content Accessibility Guidelines, published by the W3C — version 1.0 on 5 May 1999, 2.0 on 11 December 2008, 2.1 on 5 June 2018, 2.2 on 5 October 2023.' },
      { term: 'Screen reader', def: 'software that reads the screen aloud — the picture’s spoken twin, and the reason a page must make sense as plain words.' },
      { term: 'The curb-cut instinct', def: 'designs made for the few end up serving everyone: the ramp cut for wheelchair riders is walked by prams, suitcases and trolleys — and captions, contrast and keyboard-only operation behave the same way.' },
    ] },

    // ================================================================
    // 8. YOUR BODY IS PART OF THE INTERFACE
    // ================================================================
    { kind: 'heading', text: 'Your Body Is Part of the Interface' },
    { kind: 'para', text: 'One part of the interface has not been catalogued yet. It is the one part you cannot take back to the shop: your body. **Ergonomics** is the study — and the honest habit — of fitting the work to the body, not the body to the work. It is the usability instinct turned inward, onto the human in the chair. Lesson 2.1 catalogued the input devices of the handshake. This section catalogues the animal that works them. And it asks: what does that animal need, to survive a working day at the screen?' },
    { kind: 'para', text: 'The best-known rule answers the screen itself, because the eye is the interface’s busiest border. It is the **20-20-20 rule** — proposed by Dr Jeffrey Anshel in the late 1990s, and recommended by the American Optometric Association. It asks very little. Every 20 minutes of screen work, look at something 20 feet — about 6 metres — away. Hold it for 20 seconds. The three twenties are one small habit. The eye’s far-focus muscles, held tight at screen distance, get their stretch. The blink rate, forgotten at the glass, remembers itself. Now price the habit over an honest working day. It costs almost nothing — Illustration 8 counts it. An 8-hour day holds $8 \\times 60 = 480$ minutes. One break every 20 minutes gives $480 \\div 20 = 24$ breaks. At 20 seconds each, that is $24 \\times 20 = 480$ seconds — which is $480 \\div 60 = 8$ minutes. Twenty-four breaks, eight minutes. The whole day’s far focus costs one slow sip of juice.' },
    { kind: 'example', title: 'Illustration 8. Count the 20-20-20 census of an 8-hour day.', steps: [
      'Take the working day: $8$ hours is $8 \\times 60 = 480$ minutes.',
      'Divide by the rule’s period: $480 \\div 20 = 24$ breaks.',
      'Now, price each break: $24 \\times 20 = 480$ seconds of far focus in all.',
      'Convert: $480 \\div 60 = 8$ minutes.',
      'Hence an 8-hour day buys $24$ breaks totalling $8$ minutes of far focus — a cheap habit, honestly priced.',
    ] },
    { kind: 'para', text: 'The rest of the ergonomic census is drawn in Figure 3. Its headline settings are deliberately rough — distances your own arm and eye should check, not numbers a book should invent. The screen sits about an arm’s length away. Its top sits near eye level: high enough that the neck does not crane up, low enough that it does not fold down. Far enough that the eye is not pressed against the pixels it reads. The chair holds the back. The feet rest flat. The keyboard sits low enough that the shoulders need not shrug to reach it. None of this is furniture snobbery. Each setting is a constraint in Norman’s sense — arranged so the wrong posture is the awkward one.' },
    { kind: 'figure', caption: 'Figure 3. The comfortable desk scene. The top of the screen sits near eye level. The viewing distance is about an arm’s length. The seated figure works with feet flat and back held. And the 20-20-20 clock marks the habit: every 20 minutes, 20 seconds of far focus at 20 feet (about 6 metres).', svg: in23ErgonomicDeskSvg() },
    { kind: 'para', text: 'Read the figure against its two honest cautions. First: repetition. The hands of lesson 2.1’s typist make the same tiny moves again and again — about $200$ characters’ worth every minute at the average pace. Repeated tiny moves under strain can injure. This family of injuries was once lumped together as **repetitive strain**. The honest note: this lesson offers no statistics and invents none. The practical instinct is the one every clinic gives. Take the breaks. Vary the tasks. And let pain be the verdict it is: a signal to stop, not to push through. Second: sitting. The posture drawn is a good default, not a law of nature. The body is allowed to move. And the 24 breaks of the 20-20-20 census are 24 excuses to take one.' },
    { kind: 'terms', items: [
      { term: 'Ergonomics', def: 'fitting the work to the body, not the body to the work — the usability instinct turned inward, onto the human in the chair.' },
      { term: 'The 20-20-20 rule', def: 'every 20 minutes of screen work, look at something 20 feet — about 6 metres — away for 20 seconds; proposed by Dr Jeffrey Anshel in the late 1990s and recommended by the American Optometric Association.' },
      { term: 'Repetitive strain', def: 'the family of injuries from repeated tiny moves under strain — the typist’s and the mouser’s work risk; no statistics offered here, only the instinct to take the breaks.' },
    ] },

    // ================================================================
    // 9. THE DOORSTEP
    // ================================================================
    { kind: 'heading', text: 'The Doorstep' },
    { kind: 'para', text: 'One door still needs naming — and lesson 2.2 showed you how to name one. When that lesson hit the edge of its own arithmetic, it handed the painting of pixels to Computer Graphics, another book on this shelf, and stopped honestly. This lesson stands at the same kind of door. Everything above is practice. A definition. A family tree. A law of aiming. A kit of instincts. A rulebook chain. A set of habits for the body. The THEORY of the whole talk — how humans and machines are studied together, measured together, judged and designed together — is a discipline of its own. It has its own methods, its own experiments and its own literature: **Human-Computer Interaction**, the later book on this shelf. This lesson is its doorstep, no further. Step across when the shelf sends you. From the above discussion, the chapter’s work is complete:' },
    { kind: 'list', marker: 'roman', items: [
      '(i) the handshake is whole: lesson 2.1 carried the human’s acts in, lesson 2.2 carried the machine’s answers out, and this lesson asked how well the whole talk goes — usability;',
      '(ii) usability is judged on four qualitative axes — learnability, efficiency, error-tolerance, satisfaction — and the user is never wrong;',
      '(iii) the easy machine has a dated family tree — Memex (July 1945) to Windows 1.0 (20 November 1985) — and a price ladder that fell from $16{,}595$ to $2{,}495$ US dollars before picture-talk became the normal way;',
      '(iv) WIMP — windows, icons, menus, pointer — rides the desktop metaphor, which buys recognition over recall and trains a few honest lies;',
      '(v) Fitts’s index prices a target in bits, $ID = \\log_{2}(2D/W)$, and the one-bit law makes doubling width and halving distance the designer’s exchange rate;',
      '(vi) Norman’s instincts — visibility, feedback, mapping, affordance, consistency, constraints — and Nielsen’s ten heuristics (1994) turn the census into a checklist;',
      '(vii) accessibility is the widest door — the WCAG chain of 1999, 2008, 2018 and 2023 — and its curb cuts serve everyone;',
      '(viii) the body is part of the interface: arm’s length, top near eye level, and the 20-20-20 rule’s 24 breaks totalling 8 minutes a day;',
      '(ix) the theory door is Human-Computer Interaction, the shelf’s later book — this chapter stops honestly at its doorstep.',
    ] },

    // ================================================================
    // 10. EXERCISES + QUIZ (the graded close)
    // ================================================================
    { kind: 'heading', text: 'Practice Sets' },
    { kind: 'para', text: 'The sets below climb four rungs, L1 to L4. L1 begins. L2 consolidates. L3 advances. L4 trains the examination idiom — every L4 item is exam-style: an original item in the examination idiom, not a real past-paper question. Work every solution chain with a pencil. The connectives ARE the method. And the figures inside the solutions are the arithmetic, drawn.' },
    { kind: 'exercises', sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'The Xerox Star 8010 went on sale on 27 April 1981, at 16,595 US dollars for one workstation. The Macintosh 128K was introduced on 24 January 1984, at 2,495 US dollars. Express the Macintosh’s price as a percentage of the Star’s.',
            solution: [
              'Take the two pinned prices: the Star at $16{,}595$ dollars, the Macintosh at $2{,}495$ dollars.',
              'Divide the later by the earlier: $2495 \\div 16595 = 0.1503465$.',
              'Now, express as a percentage: $0.1503465 \\times 100 \\approx 15.03$ per cent.',
              'Check the scale: about fifteen cents on the Star’s dollar — the steepest step of the whole ladder.',
              'Hence the Macintosh asked about $15.03$ per cent of the Star’s price. (The ladder figure draws the three rungs.)',
            ],
            answer: '2495 ÷ 16595 = 0.1503465 ≈ 15.03 per cent of the Star’s price',
            figures: [
              { caption: 'The price ladder, both drops marked: 16,595 dollars falls 39.77 per cent to 9,995, then 75.04 per cent to 2,495. The ratios stand at Star/Mac = 6.65× and Lisa/Mac = 4.01×.', svg: in23SolPriceLadderSvg() },
            ],
          },
          {
            q: 'A button on a screen is 20 mm wide. The pointer rests 200 mm from its centre. Compute the index of difficulty by Fitts’s 1954 form.',
            solution: [
              'Take the two measurements: width $W = 20$ mm, distance $D = 200$ mm.',
              'Substitute into the index: $ID = \\log_{2}(2 \\times 200/20) = \\log_{2}(20)$.',
              'Simplify the fraction first: $2 \\times 200/20 = 400/20 = 20$.',
              'Now, take the logarithm: $\\log_{2}(20) = 4.3219281$ bits.',
              'Hence the wide, near target costs $4.3219281$ bits.',
            ],
            answer: 'ID = log2(20) = 4.3219281 bits',
          },
          {
            q: 'The 20-20-20 rule asks for twenty seconds of far focus every twenty minutes. Across an 8-hour working day, how many breaks does that buy? And how many minutes of far focus in all?',
            solution: [
              'Take the working day: $8$ hours is $8 \\times 60 = 480$ minutes.',
              'Divide by the rule’s period: $480 \\div 20 = 24$ breaks.',
              'Now, price the breaks: $24 \\times 20 = 480$ seconds of far focus.',
              'Convert: $480 \\div 60 = 8$ minutes.',
              'Hence the day buys $24$ breaks totalling $8$ minutes. (The strip figure draws the chain.)',
            ],
            answer: '24 breaks totalling 480 seconds = 8 minutes of far focus',
            figures: [
              { caption: 'The 20-20-20 census strip: 480 minutes become 24 breaks, each 20 seconds long, totalling 480 seconds — 8 minutes in all.', svg: in23SolClockSvg() },
            ],
          },
          {
            q: 'Name the four census questions by which this lesson judges usability, and give the one-line question each asks.',
            solution: [
              'Take the census as defined in this lesson: learnability, efficiency, error-tolerance and satisfaction.',
              'Learnability asks: how fast can a stranger reach useful work?',
              'Efficiency asks: once trained, how much work flows for each bit of effort?',
              'Error-tolerance asks: when the human errs, does the machine forgive?',
              'Satisfaction asks: would the human choose this machine again tomorrow?',
              'Hence the four axes are learnability, efficiency, error-tolerance and satisfaction — all qualitative, none honestly squeezed into one number.',
            ],
            answer: 'learnability, efficiency, error-tolerance, satisfaction',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A second target is 10 mm wide and 400 mm from the pointer. Compute its index of difficulty. How does it compare with the 20 mm, 200 mm target?',
            solution: [
              'Take the measurements: $W = 10$ mm, $D = 400$ mm.',
              'Substitute into the index: $ID = \\log_{2}(2 \\times 400/10) = \\log_{2}(80)$.',
              'Now, the logarithm: $\\log_{2}(80) = 6.3219281$ bits.',
              'Compare with the wide, near target: $6.3219281 - 4.3219281 = 2$ bits more.',
              'Hence the narrow, far target costs $6.3219281$ bits — two full bits dearer: half the width cost one bit, twice the distance cost the other.',
            ],
            answer: 'ID = log2(80) = 6.3219281 bits — 2 bits more than the wide near target',
          },
          {
            q: 'Here are the pinned prices: Star 16,595 dollars, Lisa 9,995 dollars, Macintosh 2,495 dollars. Compute (i) the Star-to-Macintosh ratio, (ii) the Lisa-to-Macintosh ratio, and (iii) the two step drops as percentages.',
            solution: [
              'Take the ladder: $16{,}595 \\to 9{,}995 \\to 2{,}495$ dollars.',
              '(i) Star over Mac: $16595 \\div 2495 = 6.6513026 \\approx 6.65$ times.',
              '(ii) Lisa over Mac: $9995 \\div 2495 = 4.0060120 \\approx 4.01$ times.',
              'Now, (iii) the Star-to-Lisa drop: $(16595 - 9995) \\div 16595 = 6600/16595 = 0.3977104$, about $39.77$ per cent.',
              'And the Lisa-to-Mac drop: $(9995 - 2495) \\div 9995 = 7500/9995 = 0.7503752$, about $75.04$ per cent.',
              'Hence the Macintosh was about $6.65$ times cheaper than the Star and $4.01$ times cheaper than the Lisa; the ladder fell $39.77$ per cent, then $75.04$ per cent.',
            ],
            answer: 'Star/Mac = 6.65×; Lisa/Mac = 4.01×; drops 39.77% then 75.04%',
          },
          {
            q: 'Date the cascade’s gaps: (i) Sketchpad to the demonstration, (ii) the Alto to the Star, (iii) the Star to Windows 1.0, (iv) Bush’s dream to the Macintosh.',
            solution: [
              'Take the pinned dates and subtract, pair by pair.',
              '(i) Sketchpad 1963 to the demonstration 9 December 1968: $5$ years.',
              '(ii) Alto 1 March 1973 to Star 27 April 1981: $8$ years.',
              'Now, (iii) Star 1981 to Windows 1.0 20 November 1985: $4$ years.',
              'And (iv) Bush July 1945 to Macintosh 24 January 1984: $39$ years.',
              'Hence the spans run $5$, $8$, $4$ and $39$ years. (The excerpt figure brackets the rail.)',
            ],
            answer: '5 years; 8 years; 4 years; 39 years',
            figures: [
              { caption: 'The cascade braced by its spans: the 39-year bracket from Bush to the Macintosh rides above the rail; the 5-, 8- and 4-year brackets sit beneath it.', svg: in23SolTimelineSvg() },
            ],
          },
          {
            q: 'Spell out the WIMP census, and flag two honest lies the desktop make-believe teaches its users.',
            solution: [
              'Take the census: windows, icons, menus and the pointer — the four furniture pieces of the graphical interface.',
              'Now, the first lie: the wastebasket that quietly empties itself. A paper basket waits for its owner. The on-screen one may empty itself on a timetable the human never set.',
              'The second lie: the folder that “contains”. The machine keeps a list of names and where each file’s bytes live; moving a file edits the list and moves nothing.',
              'So, for good measure: the file icon is a label standing for a catalogue entry, not the data itself.',
              'Hence WIMP is windows, icons, menus, pointer — and the metaphor, for all its power, trains habits that are lies about the machine.',
            ],
            answer: 'windows, icons, menus, pointer; e.g. the self-emptying wastebasket and the folder that only seems to contain',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Show, with the pinned arithmetic, that doubling the width or halving the distance drops the index of difficulty by exactly one bit.',
            solution: [
              'Take the width doubling first: $W = 10$ mm at $D = 200$ mm gives $ID = \\log_{2}(40) = 5.3219281$ bits.',
              'Double the width to $W = 20$ mm at the same distance: $ID = \\log_{2}(20) = 4.3219281$ bits.',
              'Subtract: $5.3219281 - 4.3219281 = 1$ bit exactly.',
              'Now, the distance halving: $W = 20$ mm at $D = 200$ mm gives $4.3219281$ bits; halve the distance to $D = 100$ mm and $ID = \\log_{2}(10) = 3.3219281$ bits.',
              'Subtract again: $4.3219281 - 3.3219281 = 1$ bit exactly.',
              'Hence each doubling of width and each halving of distance saves exactly one bit — the one-bit law. (The pair figure draws both moves.)',
            ],
            answer: '5.3219281 → 4.3219281 (double W) and 4.3219281 → 3.3219281 (halve D): exactly −1 bit each',
            figures: [
              { caption: 'The one-bit law, both moves drawn: doubling W from 10 to 20 mm saves one bit; halving D from 200 to 100 mm saves one bit.', svg: in23SolOneBitSvg() },
            ],
          },
          {
            q: 'A phone’s icons are 6 mm wide and the thumb rests 240 mm from them. The icons are doubled to 12 mm and moved to 120 mm. Price both designs and state the saving.',
            solution: [
              'Take the first design: $W = 6$ mm, $D = 240$ mm.',
              'Price it: $ID = \\log_{2}(2 \\times 240/6) = \\log_{2}(80)$, which is $6.3219281$ bits.',
              'Now, the redesign: $W = 12$ mm, $D = 120$ mm.',
              'Price the redesign: $ID = \\log_{2}(2 \\times 120/12) = \\log_{2}(20)$, which is $4.3219281$ bits.',
              'Subtract: $6.3219281 - 4.3219281 = 2$ bits saved.',
              'Hence the redesign saves exactly $2$ bits — one for the doubled width, one for the halved distance, by the one-bit law.',
            ],
            answer: '6.3219281 bits → 4.3219281 bits: exactly 2 bits saved',
          },
          {
            q: 'The Lisa was unveiled on 19 January 1983. The Macintosh 128K followed on 24 January 1984. How many days separate the two introductions? The “1984” commercial ran during Super Bowl XVIII on 22 January 1984 — how long after it did the Macintosh itself arrive?',
            solution: [
              'Take the two dates: 19 January 1983 and 24 January 1984.',
              'Count the first stretch: 19 January 1983 to 19 January 1984 is one full year, and 1983 is not a leap year — $365$ days.',
              'Now, add the rest: 19 January 1984 to 24 January 1984 is $5$ days.',
              'Add: $365 + 5 = 370$ days.',
              'Take the commercial next: 22 January 1984 to 24 January 1984 is $2$ days.',
              'Hence the Lisa led the Macintosh by $370$ days, and the Macintosh arrived two days after its own commercial.',
            ],
            answer: '370 days between the introductions; the Macintosh followed its commercial by 2 days',
          },
          {
            q: 'The Shannon form of Fitts’s index is log2(D/W + 1). Price the two pinned targets — 20 mm at 200 mm, and 10 mm at 400 mm — under both forms, then compare.',
            solution: [
              'Take the first target: $W = 20$ mm, $D = 200$ mm.',
              'The 1954 form: $\\log_{2}(2 \\times 200/20) = \\log_{2}(20) = 4.3219281$ bits.',
              'Now, the Shannon form: $\\log_{2}(200/20 + 1) = \\log_{2}(11) = 3.4594316$ bits.',
              'Take the second target: $W = 10$ mm, $D = 400$ mm.',
              'The 1954 form: $\\log_{2}(80) = 6.3219281$ bits; the Shannon form: $\\log_{2}(41) = 5.3575520$ bits.',
              'Hence both forms rank the targets identically — wide and near beats narrow and far — with the Shannon form pricing each a little lower.',
            ],
            answer: '1954 form: 4.3219281 and 6.3219281 bits; Shannon form: 3.4594316 and 5.3575520 bits — same ranking, slightly lower prices',
          },
        ],
      },
      {
        level: 'L4',
        questions: [
          {
            q: 'Exam-style (an original item in the examination idiom, not a real past-paper question): arrange the eight witnesses of the GUI lineage in correct chronological order — (A) Windows 1.0, 20 November 1985; (B) Bush’s Memex, July 1945; (C) the Apple Lisa, unveiled 19 January 1983; (D) Sutherland’s Sketchpad, 1963; (E) the Xerox Alto, 1 March 1973; (F) the Macintosh 128K, 24 January 1984; (G) Engelbart’s demonstration, 9 December 1968; (H) the Xerox Star 8010, 27 April 1981.',
            solution: [
              'The chain runs by date, so check each witness’s pinned year in turn.',
              'Take the earliest: the Memex vision, July 1945 — B leads.',
              'Now, order the rest: Sketchpad 1963 (D), the demonstration 9 December 1968 (G), the Alto 1 March 1973 (E), the Star 27 April 1981 (H), the Lisa 19 January 1983 (C), the Macintosh 24 January 1984 (F), Windows 1.0 20 November 1985 (A).',
              'Hence the order is B → D → G → E → H → C → F → A.',
            ],
            answer: 'B → D → G → E → H → C → F → A (1945, 1963, 1968, 1973, 1981, 1983, 1984, 1985)',
          },
          {
            q: 'Exam-style (an original item in the examination idiom, not a real past-paper question): match each link of the WCAG chain to its date — versions 1.0, 2.0, 2.1, 2.2 against 5 June 2018, 5 May 1999, 5 October 2023, 11 December 2008 — and state the gap in years between successive links, and the whole span.',
            solution: [
              'Take the chain in order: the Web Content Accessibility Guidelines are published by the W3C.',
              'Version 1.0 is dated 5 May 1999; version 2.0, 11 December 2008.',
              'Now, version 2.1 is dated 5 June 2018, and version 2.2, 5 October 2023.',
              'So, the gaps: $2008 - 1999 = 9$ years; $2018 - 2008 = 10$ years; $2023 - 2018 = 5$ years.',
              'And the whole span: $2023 - 1999 = 24$ years — and the gaps check, for $9 + 10 + 5 = 24$.',
              'Hence 1.0 → 5 May 1999, 2.0 → 11 December 2008, 2.1 → 5 June 2018, 2.2 → 5 October 2023; gaps 9, 10 and 5 years; span 24 years.',
            ],
            answer: '1.0: 5 May 1999; 2.0: 11 December 2008; 2.1: 5 June 2018; 2.2: 5 October 2023 — gaps 9, 10, 5 years; span 24 years',
          },
          {
            q: 'Exam-style (an original item in the examination idiom, not a real past-paper question): name the design instinct at work in each situation — (i) a lift’s floor buttons light up when pressed; (ii) a door with a flat plate and no handle; (iii) a stove whose burner knobs sit in the same layout as the burners themselves; (iv) a form that greys out its submit button until every required field is filled.',
            solution: [
              'Take each situation against the six-instinct census of this lesson.',
              '(i) The button lighting on press: the machine shows it heard — feedback.',
              '(ii) The plate with no handle: the object shows its own use — push, not pull — affordance.',
              'Now, (iii) the knobs arranged like the burners: the control’s layout resembles the effect’s layout — mapping.',
              'And (iv) the greyed button: the wrong move is made impossible before it is made — constraints.',
              'Hence (i) feedback, (ii) affordance, (iii) mapping, (iv) constraints. (The sketch figure files the four asks.)',
            ],
            answer: '(i) feedback; (ii) affordance; (iii) mapping; (iv) constraints',
            figures: [
              { caption: 'The instinct-mapping sketch: visibility, feedback, mapping and affordance as four boxes, each carrying its one-line question.', svg: in23SolInstinctSvg() },
            ],
          },
        ],
      },
    ] },

    { kind: 'heading', text: 'Check Your Understanding' },
    { kind: 'quiz', items: [
      {
        q: 'The new question this lesson adds to the chapter’s handshake is best named —',
        options: [
          'which devices stand on each side of the boundary',
          'usability — how well the human–machine conversation goes',
          'how many pixels a screen carries',
          'how fast the processor chews its numbers',
        ],
        answer: 1,
        explain: 'Lessons 2.1 and 2.2 catalogued the devices on both sides of the boundary and counted their censuses. This lesson asks a different thing: how well does the talk between them go? That quality question is named usability. The pixel census belongs to 2.2’s screens. The processor’s pace belongs to chapter 1’s units. Neither is the quality of the talk.',
      },
      {
        q: 'A target is 20 mm wide. Its centre sits 200 mm from the pointer. By Fitts’s 1954 form, its index of difficulty is about —',
        options: ['4.32 bits', '6.32 bits', '3.46 bits', '5.32 bits'],
        answer: 0,
        explain: 'The index is $\\log_{2}(2 \\times 200/20) = \\log_{2}(20) = 4.3219281$ bits — about 4.32. 6.32 bits is the narrow, far target (10 mm at 400 mm). 3.46 bits is the Shannon form $\\log_{2}(11)$ of the SAME target. And 5.32 bits is what a 10-mm width at the same 200-mm distance would cost before any doubling.',
      },
      {
        q: 'The Macintosh 128K, introduced on 24 January 1984, asked —',
        options: [
          '16,595 US dollars, like the Star',
          '9,995 US dollars, like the Lisa',
          '995 US dollars',
          '2,495 US dollars',
        ],
        answer: 3,
        explain: 'The Macintosh 128K asked 2,495 US dollars — the ladder’s low rung, about 15.03 per cent of the Star’s 16,595. 16,595 was the Star 8010’s price for one workstation (27 April 1981). 9,995 was the Lisa’s (unveiled 19 January 1983). And 995 matches no rung of the pinned ladder at all.',
      },
      {
        q: 'WCAG 2.2, the latest link of the W3C accessibility chain met in this lesson, is dated —',
        options: ['5 May 1999', '11 December 2008', '5 October 2023', '5 June 2018'],
        answer: 2,
        explain: 'The chain runs: 1.0 on 5 May 1999, 2.0 on 11 December 2008, 2.1 on 5 June 2018, 2.2 on 5 October 2023. So 5 October 2023 is the 2.2 link — five years after 2.1, twenty-four years after 1.0. The other three dates are earlier links, not the latest.',
      },
      {
        q: 'By the 20-20-20 rule, a full 8-hour screen day buys —',
        options: [
          '8 breaks totalling 24 minutes',
          '24 breaks totalling 8 minutes',
          '20 breaks totalling 20 minutes',
          '480 breaks totalling 24 minutes',
        ],
        answer: 1,
        explain: 'Eight hours is 480 minutes. One break per 20 minutes gives $480 \\div 20 = 24$ breaks. At 20 seconds each, that is $480$ seconds — 8 minutes of far focus in all. 8 breaks of 24 minutes just swaps the two numbers. 20-and-20 reads the rule’s name as if it were a census. And 480 breaks would need one every minute — the rule asks for one every twenty.',
      },
    ] },
  ],
}


// ------------------------------------------------------------------
// lesson 2.R — authored by the CS RUN 4 swarm (the cf2R agent), integrated verbatim
// ------------------------------------------------------------------
// (the assembler strips this import line and the `export ` keyword)

// ==================================================================
// BODY FIGURE 1 — the chapter in one map: the interaction loop
// ==================================================================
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


export const chapter02: Chapter = {
  number: 2,
  slug: 'interacting-with-your-computer',
  title: 'Interacting with Your Computer',
  summary:
    'How you and the machine talk to each other, told simply: the input side — keyboards, pointing devices, scanners, cameras, microphones — and the output side — screens and their panels, printers, speakers — each opened up to see how it really works; then the first kindness rules of design, the usability instincts, which the Human-Computer Interaction book takes up later on the shelf.',
  status: 'complete',
  lessons: [lesson21, lesson22, lesson23, lesson2R],
  plannedLessons: [],
}
