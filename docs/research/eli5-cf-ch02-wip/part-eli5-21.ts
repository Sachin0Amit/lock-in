import type { Lesson } from '../../src/data/library/types'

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
