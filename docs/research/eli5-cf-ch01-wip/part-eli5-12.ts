import type { Lesson } from '../../src/data/library/types'

function tradeOffTriangleSvg(): string {
  // The trade-off triangle: raw performance (top vertex), untethered
  // portability (lower left), frugal watts (lower right). Twelve families
  // placed at engine-computed barycentric positions (each weight triple sums
  // to 1); label offsets fan left / right / above / below so no two labels
  // collide, and the labels carry a cream halo so they stay readable where
  // they cross the triangle's edges.
  const A = { x: 360, y: 96 }
  const B = { x: 96, y: 400 }
  const C = { x: 624, y: 400 }
  const fam: { name: string; w: number[]; dir: 'l' | 'r' | 'a' | 'b' }[] = [
    { name: 'desktop tower', w: [0.62, 0.08, 0.3], dir: 'r' },
    { name: 'all-in-one', w: [0.5, 0.16, 0.34], dir: 'r' },
    { name: 'laptop', w: [0.42, 0.44, 0.14], dir: 'l' },
    { name: 'tablet', w: [0.24, 0.6, 0.16], dir: 'l' },
    { name: 'smartphone', w: [0.16, 0.68, 0.16], dir: 'l' },
    { name: 'workstation', w: [0.74, 0.06, 0.2], dir: 'r' },
    { name: 'server', w: [0.68, 0.04, 0.28], dir: 'r' },
    { name: 'mainframe', w: [0.8, 0.02, 0.18], dir: 'r' },
    { name: 'supercomputer', w: [0.9, 0.01, 0.09], dir: 'a' },
    { name: 'games console', w: [0.56, 0.18, 0.26], dir: 'l' },
    { name: 'embedded MCU', w: [0.06, 0.16, 0.78], dir: 'a' },
    { name: 'single-board computer', w: [0.1, 0.52, 0.38], dir: 'b' },
  ]
  const pt = (w: number[]) => ({
    x: A.x * w[0] + B.x * w[1] + C.x * w[2],
    y: A.y * w[0] + B.y * w[1] + C.y * w[2],
  })
  let dots = ''
  fam.forEach((f) => {
    const p = pt(f.w)
    dots += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5.5" fill="#2563eb" stroke="#1e293b" stroke-width="1.4"/>`
    let lx = 0, ly = 0, anchor = 'start', line = ''
    if (f.dir === 'r') {
      lx = p.x + 14; ly = p.y + 5; anchor = 'start'
      line = `<line x1="${(p.x + 6).toFixed(1)}" y1="${p.y.toFixed(1)}" x2="${(p.x + 12).toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="#d97706" stroke-width="1.2"/>`
    } else if (f.dir === 'l') {
      lx = p.x - 14; ly = p.y + 5; anchor = 'end'
      line = `<line x1="${(p.x - 6).toFixed(1)}" y1="${p.y.toFixed(1)}" x2="${(p.x - 12).toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="#d97706" stroke-width="1.2"/>`
    } else if (f.dir === 'a') {
      lx = p.x; ly = p.y - 14; anchor = 'middle'
      line = `<line x1="${p.x.toFixed(1)}" y1="${(p.y - 6).toFixed(1)}" x2="${p.x.toFixed(1)}" y2="${(p.y - 11).toFixed(1)}" stroke="#d97706" stroke-width="1.2"/>`
    } else {
      lx = p.x; ly = p.y + 20; anchor = 'middle'
      line = `<line x1="${p.x.toFixed(1)}" y1="${(p.y + 6).toFixed(1)}" x2="${p.x.toFixed(1)}" y2="${(p.y + 14).toFixed(1)}" stroke="#d97706" stroke-width="1.2"/>`
    }
    dots += line + `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" font-size="11" font-weight="700" fill="#1e293b" stroke="#ffffff" stroke-width="3" paint-order="stroke" text-anchor="${anchor}">${f.name}</text>`
  })
  const vertex = (p: { x: number; y: number }, label: string, dy: number) =>
    `<circle cx="${p.x}" cy="${p.y}" r="7" fill="#059669" stroke="#334155" stroke-width="1.6"/><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${p.x}" y="${p.y + dy}" font-size="12" font-weight="800" fill="#334155" text-anchor="middle">${label}</text>`
  return `<svg viewBox="0 0 720 470" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The trade-off triangle of the hardware census. A large green triangle has three teal vertex markers: raw performance at the top, untethered portability at the lower left, and frugal watts at the lower right. Twelve family dots sit at engine-computed positions inside the triangle. Climbing toward the performance vertex: the supercomputer highest, then mainframe, workstation, server, desktop tower and the all-in-one. Balanced near the middle: the games console between families. Along the left slope toward portability: the laptop, then the tablet, then the smartphone hugging the pocket corner between portability and frugal watts. Near the frugal corner: the embedded microcontroller, the frugalest family. The single-board computer sits between portability and frugality at the bottom. Each dot is joined by a short amber leader line to its label. The footer states that every family is a compromise on this triangle: a machine that maximises one prize gives up the others, and the laptop carries the smallest spread — the most balanced compromise.">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="24" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">the trade-off triangle: every family is a compromise</text>
  <line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="#2563eb" stroke-width="2"/>
  <line x1="${A.x}" y1="${A.y}" x2="${C.x}" y2="${C.y}" stroke="#2563eb" stroke-width="2"/>
  <line x1="${B.x}" y1="${B.y}" x2="${C.x}" y2="${C.y}" stroke="#2563eb" stroke-width="2"/>
  ${vertex(A, 'raw performance', -22)}
  ${vertex(B, 'untethered portability', 24)}
  ${vertex(C, 'frugal watts', 24)}
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="140" y="258" font-size="9.5" font-weight="700" fill="#059669" text-anchor="middle">performance vs portability</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="585" y="258" font-size="9.5" font-weight="700" fill="#059669" text-anchor="middle">performance vs frugality</text>
  ${dots}
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="456" font-size="10" font-weight="700" fill="#334155" text-anchor="middle">engine-computed compromise coordinates — a qualitative map: bands, not promises</text>
</svg>`
}

function generationsTimelineSvg(): string {
  // The five-generation ladder as timeline bands with the eleven pinned
  // machines at engine-computed x positions (linear map, 8.4 px per year over
  // 1940–2015). The label rows are assigned greedily so that same-row
  // neighbours keep at least 88 px of horizontal separation; the fifth
  // generation is drawn as a dashed band with deliberately fuzzy edges.
  const X0 = 60, X1 = 690, Y0 = 1940, Y1 = 2015
  const x = (year: number) => X0 + ((year - Y0) / (Y1 - Y0)) * (X1 - X0)
  const machines: { name: string; year: number }[] = [
    { name: 'ENIAC', year: 1946 },
    { name: 'transistor', year: 1947 },
    { name: 'UNIVAC I', year: 1951 },
    { name: 'the IC', year: 1958 },
    { name: 'System/360', year: 1964 },
    { name: 'Intel 4004', year: 1971 },
    { name: 'Altair 8800', year: 1975 },
    { name: 'Apple II', year: 1977 },
    { name: 'IBM PC 5150', year: 1981 },
    { name: 'iPhone', year: 2007 },
    { name: 'Raspberry Pi', year: 2012 },
  ]
  const GAP = 88
  const rows: number[][] = []
  machines.forEach((m, idx) => {
    let placed = false
    for (let r = 0; r < rows.length && !placed; r++) {
      const last = rows[r][rows[r].length - 1]
      if (x(m.year) - x(machines[last].year) >= GAP) { rows[r].push(idx); placed = true }
    }
    if (!placed) rows.push([idx])
  })
  const rowNameY = [48, 74, 100, 126]
  let labels = ''
  rows.forEach((row, r) => {
    row.forEach((idx) => {
      const m = machines[idx]
      const cx = x(m.year)
      labels += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx.toFixed(1)}" y="${rowNameY[r]}" font-size="11" font-weight="700" fill="#1e293b" text-anchor="middle">${m.name}</text>`
      labels += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx.toFixed(1)}" y="${rowNameY[r] + 12}" font-size="9.5" font-weight="700" fill="#64748b" text-anchor="middle">${m.year}</text>`
      labels += `<line x1="${cx.toFixed(1)}" y1="${rowNameY[r] + 16}" x2="${cx.toFixed(1)}" y2="152" stroke="#d97706" stroke-width="1.2"/>`
    })
  })
  let guides = ''
  machines.forEach((m) => {
    guides += `<line x1="${x(m.year).toFixed(1)}" y1="164" x2="${x(m.year).toFixed(1)}" y2="294" stroke="#94a3b8" stroke-width="1" stroke-dasharray="1 4"/>`
  })
  const edges = [1946, 1956, 1964, 1971]
  const bandY = 168, bandH = 32
  let bands = ''
  edges.forEach((e, i) => {
    const bx0 = x(e)
    const bx1 = i === 3 ? 690 : x(edges[i + 1])
    bands += `<rect x="${bx0.toFixed(1)}" y="${bandY}" width="${(bx1 - bx0).toFixed(1)}" height="${bandH}" fill="${i % 2 === 0 ? '#e2e8f0' : '#e2e8f0'}" stroke="#d97706" stroke-width="1.5"/>`
  })
  const captions: { text: string; cx: number; y: number }[] = [
    { text: '1st · tubes 1946–1956', cx: (x(1946) + x(1956)) / 2, y: 216 },
    { text: '2nd · transistors 1956–1964', cx: (x(1956) + x(1964)) / 2, y: 232 },
    { text: '3rd · ICs 1964–1971', cx: (x(1964) + x(1971)) / 2, y: 216 },
    { text: '4th · microprocessors 1971 →', cx: (x(1971) + 690) / 2, y: 232 },
  ]
  let caps = ''
  captions.forEach((cap) => {
    caps += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cap.cx.toFixed(1)}" y="${cap.y}" font-size="9.5" font-weight="700" fill="#334155" text-anchor="middle">${cap.text}</text>`
  })
  let ticks = ''
  for (let yr = 1950; yr <= 2010; yr += 10) {
    const tx = x(yr)
    ticks += `<line x1="${tx.toFixed(1)}" y1="295" x2="${tx.toFixed(1)}" y2="305" stroke="#334155" stroke-width="1.6"/><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${tx.toFixed(1)}" y="322" font-size="10" font-weight="700" fill="#334155" text-anchor="middle">${yr}</text>`
  }
  let dots = ''
  machines.forEach((m) => {
    dots += `<circle cx="${x(m.year).toFixed(1)}" cy="158" r="5" fill="#2563eb" stroke="#1e293b" stroke-width="1.4"/>`
  })
  return `<svg viewBox="0 0 720 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The five-generation ladder from 1946 to the present, drawn as timeline bands with eleven pinned machines at engine-computed positions. The Intel 4004 was released on 15 November 1971 with 2,300 transistors, 4 bits, priced at $60; the Apple II went on sale on 10 June 1977, its 6502 running at 1.023 MHz with 4 KB of RAM, priced at $1,298; the IBM PC 5150 debuted on 12 August 1981, its Intel 8088 running at 4.77 MHz with 16 KB of RAM, priced at $1,565; the Raspberry Pi Model B launched on 29 February 2012 priced at $35. In the first band, vacuum tubes 1946 to 1956, sit ENIAC of 1946 and UNIVAC I of 1951, with the transistor of December 1947 invented inside that band. The integrated circuit of 12 September 1958 sits inside the second band, transistors 1956 to 1964. IBM System/360, announced 7 April 1964, sits exactly on the third door, integrated circuits 1964 to 1971. The Intel 4004 sits exactly on the fourth door, microprocessors from 1971 onward, where the Altair of the January 1975 Popular Electronics cover, the Apple II, the IBM PC 5150, the iPhone of 2007 and the Raspberry Pi of 2012 all ride. Below, a dashed band with fuzzy edges marks the so-called fifth generation — a label, not a crisp switch. The footer states that the band edges are teaching conventions and the fifth is a label with fuzzy edges.">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="22" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">the five generations: a census of the machine eras, 1946 to the present</text>
  ${guides}
  ${bands}
  ${labels}
  ${dots}
  ${caps}
  <rect x="480" y="248" width="226" height="26" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="6 4"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="593" y="260" font-size="9.2" font-weight="700" fill="#dc2626" text-anchor="middle">the "fifth generation": AI / ULSI</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="590" y="271" font-size="9.2" font-weight="700" fill="#dc2626" text-anchor="middle">a label with fuzzy edges — not a crisp switch</text>
  <line x1="50" y1="300" x2="705" y2="300" stroke="#059669" stroke-width="1.8"/>
  <path d="M 705 300 l -10 -5 v 10 z" fill="#059669"/>
  ${ticks}
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="352" font-size="10.5" font-weight="700" fill="#334155" text-anchor="middle">the ladder is a teaching census: band edges are conventions, and the "fifth" is a label with fuzzy edges</text>
</svg>`
}

function powerPerformanceSvg(): string {
  // The power–performance census on a log-scale watt axis. The four pinned
  // ballpark bands (MCU mW–1 W, phone SoC 3–8 W, laptop 15–45 W, desktop
  // 65–125 W) are placed by the engine from the pinned band edges; server,
  // mainframe and supercomputer are drawn as open-ended dashed bands anchored
  // at the desktop band's floor and pointing upward — no exact figure is
  // claimed for them (estimates vary).
  const YBOT = 390, YTOP = 60, LOGMIN = -3, LOGMAX = 3
  const y = (w: number) => YBOT - ((Math.log10(w) - LOGMIN) / (LOGMAX - LOGMIN)) * (YBOT - YTOP)
  const px = [150, 240, 330, 420, 510, 590, 665]
  const bandW = 56
  const pinned: { name: string; lo: number; hi: number; label: string; x: number }[] = [
    { name: 'microcontroller', lo: 0.001, hi: 1, label: 'mW–1 W', x: px[0] },
    { name: 'smartphone', lo: 3, hi: 8, label: '3–8 W', x: px[1] },
    { name: 'laptop', lo: 15, hi: 45, label: '15–45 W', x: px[2] },
    { name: 'desktop', lo: 65, hi: 125, label: '65–125 W', x: px[3] },
  ]
  let pinnedBands = ''
  pinned.forEach((b, i) => {
    const yHi = y(b.hi), yLo = y(b.lo)
    pinnedBands += `<rect x="${b.x - bandW / 2}" y="${yHi.toFixed(1)}" width="${bandW}" height="${(yLo - yHi).toFixed(1)}" fill="${i % 2 === 0 ? '#e2e8f0' : '#e2e8f0'}" stroke="#d97706" stroke-width="1.5"/>`
    pinnedBands += `<circle cx="${b.x}" cy="${y(Math.sqrt(b.lo * b.hi)).toFixed(1)}" r="5" fill="#2563eb" stroke="#1e293b" stroke-width="1.4"/>`
    const labX = i === 0 ? b.x + bandW / 2 + 6 : b.x - bandW / 2 - 6
    pinnedBands += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${labX}" y="${(y(Math.sqrt(b.lo * b.hi)) + 3.5).toFixed(1)}" font-size="9.5" font-weight="700" fill="#1e293b" text-anchor="${i === 0 ? 'start' : 'end'}">${b.label}</text>`
  })
  const openTops = [78, 72, 66]
  const openNames = ['server', 'mainframe', 'supercomputer']
  let openBands = ''
  openTops.forEach((top, i) => {
    const cx = px[4 + i]
    const yAnchor = y(65)
    openBands += `<rect x="${cx - bandW / 2}" y="${top}" width="${bandW}" height="${(yAnchor - top).toFixed(1)}" fill="none" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5 4"/>`
    openBands += `<path d="M ${cx - 8} ${top + 10} L ${cx} ${top - 4} L ${cx + 8} ${top + 10}" fill="none" stroke="#7c3aed" stroke-width="1.8"/>`
    openBands += `<circle cx="${cx}" cy="${yAnchor.toFixed(1)}" r="4.5" fill="#7c3aed"/>`
  })
  const decades: { w: number; label: string }[] = [
    { w: 0.001, label: '1 mW' }, { w: 0.01, label: '10 mW' }, { w: 0.1, label: '100 mW' },
    { w: 1, label: '1 W' }, { w: 10, label: '10 W' }, { w: 100, label: '100 W' }, { w: 1000, label: '1000 W' },
  ]
  let axis = ''
  decades.forEach((d) => {
    axis += `<line x1="100" y1="${y(d.w).toFixed(1)}" x2="110" y2="${y(d.w).toFixed(1)}" stroke="#334155" stroke-width="1.6"/><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="96" y="${(y(d.w) + 3.5).toFixed(1)}" font-size="9.5" font-weight="700" fill="#334155" text-anchor="end">${d.label}</text>`
  })
  const famLabels = [...pinned.map((b) => b.name), ...openNames]
  let xlabels = ''
  famLabels.forEach((name, i) => {
    xlabels += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${px[i]}" y="408" font-size="10" font-weight="700" fill="#1e293b" text-anchor="middle">${name}</text>`
  })
  return `<svg viewBox="0 0 720 450" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The power and performance census plotted with power on a logarithmic axis from one milliwatt to one thousand watts. Four honest ballpark bands are drawn with their pinned edges: an embedded microcontroller from thousandths of a watt up to about one watt; a smartphone system on a chip from three to eight watts; a laptop from fifteen to forty-five watts; a desktop processor from sixty-five to one hundred twenty-five watts. Each carries a green dot at its log-midpoint. Server, mainframe and supercomputer are drawn as open-ended dashed orange bands anchored at the desktop band's floor of sixty-five watts and pointing upward with arrows, because their installed power varies wildly with configuration and no exact figure is claimed. The horizontal axis is raw performance rising to the right, an ordinal ranking rather than a measurement. The footer states these are honest ballparks, bands and not promises.">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="22" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">the power–performance census: honest ballpark bands on a log scale</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="585" y="42" font-size="9.2" font-weight="700" fill="#7c3aed" text-anchor="middle">from the pinned desktop band upward — estimates vary</text>
  <line x1="104" y1="48" x2="104" y2="390" stroke="#059669" stroke-width="2"/>
  <path d="M 104 48 l -5 10 h 10 z" fill="#059669"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="58" y="210" font-size="10" font-weight="700" fill="#334155" text-anchor="middle" transform="rotate(-90 58 210)">watts drawn (log scale)</text>
  ${axis}
  ${pinnedBands}
  ${openBands}
  <line x1="104" y1="390" x2="706" y2="390" stroke="#059669" stroke-width="2"/>
  <path d="M 706 390 l -10 -5 v 10 z" fill="#059669"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="660" y="378" font-size="10" font-weight="700" fill="#334155" text-anchor="end">raw performance →</text>
  ${xlabels}
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="432" font-size="10" font-weight="700" fill="#334155" text-anchor="middle">honest ballparks — bands, not promises; server, mainframe and supercomputer are drawn open-ended (estimates vary)</text>
</svg>`
}

/* ------------------------------------------------------------------ */
/* solution figures — compact diagrams for the worked solutions       */
/* ------------------------------------------------------------------ */

function generationsStripSvg(): string {
  // The generations strip for the generation-matching drill: five pinned
  // machines on the four solid generation bands, x positions computed by a
  // linear map (50 + 8.667 px per year over 1940–2015), labels staggered in
  // two rows so no pair collides.
  const sx = (year: number) => 50 + ((year - 1940) / 75) * 650
  const machines: { name: string; year: number; row: number }[] = [
    { name: 'ENIAC', year: 1946, row: 0 },
    { name: 'UNIVAC I', year: 1951, row: 1 },
    { name: 'System/360', year: 1964, row: 0 },
    { name: 'Intel 4004', year: 1971, row: 1 },
    { name: 'Altair 8800', year: 1975, row: 0 },
  ]
  const edges = [1946, 1956, 1964, 1971]
  let bands = ''
  edges.forEach((e, i) => {
    const bx0 = sx(e), bx1 = i === 3 ? 700 : sx(edges[i + 1])
    bands += `<rect x="${bx0.toFixed(1)}" y="64" width="${(bx1 - bx0).toFixed(1)}" height="32" fill="${i % 2 === 0 ? '#e2e8f0' : '#e2e8f0'}" stroke="#d97706" stroke-width="1.5"/>`
  })
  let dots = ''
  machines.forEach((m) => {
    const cx = sx(m.year)
    dots += `<circle cx="${cx.toFixed(1)}" cy="64" r="5" fill="#2563eb" stroke="#1e293b" stroke-width="1.4"/>`
  })
  let labels = ''
  machines.forEach((m) => {
    const cx = sx(m.year)
    const ny = m.row === 0 ? 30 : 48
    labels += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx.toFixed(1)}" y="${ny}" font-size="10" font-weight="700" fill="#1e293b" text-anchor="middle">${m.name}</text>`
    labels += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx.toFixed(1)}" y="${ny + 11}" font-size="9" font-weight="700" fill="#64748b" text-anchor="middle">${m.year}</text>`
    labels += `<line x1="${cx.toFixed(1)}" y1="${ny + 18}" x2="${cx.toFixed(1)}" y2="${m.row === 0 ? 57 : 68}" stroke="#d97706" stroke-width="1.2"/>`
  })
  const caps: { text: string; cx: number; y: number }[] = [
    { text: '1st · tubes 1946–56', cx: (sx(1946) + sx(1956)) / 2, y: 112 },
    { text: '2nd · transistors 1956–64', cx: (sx(1956) + sx(1964)) / 2, y: 128 },
    { text: '3rd · ICs 1964–71', cx: (sx(1964) + sx(1971)) / 2, y: 112 },
    { text: '4th · microprocessors 1971 →', cx: (sx(1971) + 700) / 2, y: 128 },
  ]
  let capText = ''
  caps.forEach((cap) => {
    capText += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cap.cx.toFixed(1)}" y="${cap.y}" font-size="9.5" font-weight="700" fill="#334155" text-anchor="middle">${cap.text}</text>`
  })
  return `<svg viewBox="0 0 720 168" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The five-generation ladder strip for the matching drill: four solid bands — vacuum tubes 1946 to 1956, transistors 1956 to 1964, integrated circuits 1964 to 1971, microprocessors from 1971 onward — with five pinned machines placed at computed positions. ENIAC of 1946 and UNIVAC I of 1951 sit inside the first tube band; IBM System/360 of 1964 sits exactly at the third door; the Intel 4004 of 1971 sits exactly at the fourth door; the Altair 8800 of 1975 rides inside the microprocessor band. A note states that the honest fifth generation is a label with fuzzy edges and no crisp band is drawn for it.">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="16" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">the five-generation ladder: where each pinned machine sits</text>
  ${bands}
  ${dots}
  ${labels}
  ${capText}
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="152" font-size="9.2" font-weight="700" fill="#dc2626" text-anchor="middle">the honest fifth: a label with fuzzy edges — no crisp band drawn for it</text>
</svg>`
}

function mooreStaircaseSvg(): string {
  // The Moore staircase for the growth computation: bars of 2^k at even k,
  // bar height proportional to k (the ladder is drawn on a logarithmic
  // height scale, so the bars step evenly), the k = 20 bar highlighted as
  // the arrival point of the drill.
  const ks = Array.from({ length: 11 }, (_, i) => i * 2)
  const barW = 44, gap = 12, startX = 58, base = 252, unit = 9.5
  const supDigits = (v: number | string): string => String(v).replace(/[0-9]/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)])
  let bars = ''
  ks.forEach((k, i) => {
    const bx = startX + i * (barW + gap)
    const h = k * unit
    const isLast = k === 20
    bars += `<rect x="${bx}" y="${(base - Math.max(h, 3)).toFixed(1)}" width="${barW}" height="${Math.max(h, 3).toFixed(1)}" fill="${isLast ? '#e2e8f0' : '#e2e8f0'}" stroke="${isLast ? '#7c3aed' : '#d97706'}" stroke-width="1.4"/>`
    bars += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${bx + barW / 2}" y="${(base - Math.max(h, 3) - 6).toFixed(1)}" font-size="9.2" font-weight="700" fill="${isLast ? '#7c3aed' : '#1e293b'}" text-anchor="middle">${Math.pow(2, k).toLocaleString('en-US')}</text>`
    bars += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${bx + barW / 2}" y="268" font-size="9.5" font-weight="700" fill="#64748b" text-anchor="middle">2${supDigits(k)}</text>`
  })
  return `<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Moore staircase: eleven bars, one for each even k from zero to twenty, with bar height proportional to k because the ladder is drawn on a logarithmic height scale. The bar values climb 1, 4, 16, 64, 256, 1,024, 4,096, 16,384, 65,536, 262,144 and 1,048,576, the last bar highlighted in orange as the arrival point. The footer states twenty doublings from 1971 to 2011 multiply the 4004's 2,300 transistors by 1,048,576, landing at 2,411,724,800, about 2.4 billion.">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="18" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">the Moore staircase: 2ᵏ for k = 0, 2, 4 … 20 — one bar per doubling step</text>
  ${bars}
  <line x1="50" y1="252" x2="670" y2="252" stroke="#059669" stroke-width="2"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="290" font-size="10" font-weight="700" fill="#334155" text-anchor="middle">twenty doublings, 1971 → 2011: 2,300 × 1,048,576 = 2,411,724,800 ≈ 2.4 billion</text>
</svg>`
}

function batteryStripSvg(): string {
  // The battery strip for the power-budget drill: one 40 Wh pack, two draws.
  // The hour axis maps 0–8 h to x = 120–680 (70 px per hour), so the 5 W run
  // spans the full 8 h bar and the 8 W run spans 5 h — drawn, not asserted.
  const hPx = 70, x0 = 120
  const hx = (h: number) => x0 + h * hPx
  let ticks = ''
  for (let h = 0; h <= 8; h++) {
    ticks += `<line x1="${hx(h)}" y1="176" x2="${hx(h)}" y2="182" stroke="#334155" stroke-width="1.5"/><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${hx(h)}" y="196" font-size="9.5" font-weight="700" fill="#334155" text-anchor="middle">${h}h</text>`
  }
  return `<svg viewBox="0 0 720 236" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The battery strip for a 40 watt-hour pack. A rounded tile at the top states the pack as 5 watts times 8 hours equals 40 watt-hours. Below, two horizontal time bars on an hour axis from zero to eight: the first bar, spanning the full eight hours, is labelled draw 5 watts, the pack runs the full 8 hours; the second bar, spanning only five hours, is labelled draw 8 watts, the same pack empties in 5 hours. The footer states battery life equals capacity divided by draw: 40 watt-hours over 5 watts gives 8 hours, and 40 watt-hours over 8 watts gives 5 hours — a lighter draw buys a longer day.">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="18" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">the battery strip: one 40 Wh pack, two draws</text>
  <rect x="170" y="34" width="380" height="28" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="53" font-size="11" font-weight="800" fill="#1e293b" text-anchor="middle">the pack: 5 W × 8 h = 40 Wh</text>
  <rect x="${x0}" y="88" width="${hx(8) - x0}" height="28" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>
  <line x1="${hx(8)}" y1="88" x2="${hx(8)}" y2="116" stroke="#2563eb" stroke-width="2"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="126" y="107" font-size="10" font-weight="700" fill="#1e293b" text-anchor="start">draw 5 W → the pack runs the full 8 h</text>
  <rect x="${x0}" y="128" width="${hx(5) - x0}" height="28" fill="#e2e8f0" stroke="#d97706" stroke-width="1.8"/>
  <line x1="${hx(5)}" y1="128" x2="${hx(5)}" y2="156" stroke="#7c3aed" stroke-width="2"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="126" y="147" font-size="10" font-weight="700" fill="#1e293b" text-anchor="start">draw 8 W → the same pack empties in 5 h</text>
  <line x1="110" y1="176" x2="690" y2="176" stroke="#059669" stroke-width="2"/>
  <path d="M 690 176 l -10 -5 v 10 z" fill="#059669"/>
  ${ticks}
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="222" font-size="10" font-weight="700" fill="#334155" text-anchor="middle">battery life ≈ capacity ÷ draw: 40 Wh ÷ 5 W = 8 h, and 40 Wh ÷ 8 W = 5 h — a lighter draw buys a longer day</text>
</svg>`
}

const lesson12: Lesson = {
  id: 'cf-a-census-of-hardware-desktops-to-embedded-chips',
  number: '1.2',
  title: 'A Census of Hardware: Desktops to Embedded Chips',
  concepts: [
    'the hardware families census',
    'the four census axes: form factor, performance, power budget, dedication',
    "Moore's law as the growth census",
    'the five generations of computers',
    'the personal-computing arc',
    'the embedded world: microcontroller, SoC and ECU',
    'choosing a family honestly',
  ],
  objectives: [
    'by the end you can sort any machine you meet into one of the eleven hardware families, and say WHY, one axis at a time',
    'by the end you can ask the four census axes — form factor, performance, power budget and dedication — like a little four-question checklist',
    'by the end you can work out Moore\u2019s-law growth with $2^k$, and do the battery-life sums of a power budget',
    'by the end you can date the five generations and the personal-computing arc, all the way from ENIAC to the Raspberry Pi',
    'by the end you can tell an embedded microcontroller apart from a general-purpose machine, and count the ECUs hiding in a modern car',
  ],
  sources: ['cs-cf-web-ground'],
  blocks: [
    // ---------- the opening motivation (cold open, no heading) ----------
    {
      kind: 'para',
      text: 'One little word now covers a huge range. The noun that names a warehouse of blinking racks also names a chip hiding inside a washing machine, quietly timing the drum. Funny, is it not? Lesson 1.1, "The Basic Structure and Operation of the Computer", showed that every machine runs the same cycle: input, then processing, then output, with storage keeping the rest. So the word alone cannot tell the machines apart. A **census** can — a census is a careful count of everyone, family by family, with an honest look at what separates them. By the end you will place any machine you meet in an honest family, and you will say the axis that put it there.',
    },
    { kind: 'image', src: '/figures/computer-fundamentals/cf-1-2-census.webp', alt: 'A data-centre aisle with tall server racks and rows of small status lights.', caption: 'One noun, two worlds: aisles of blinking racks like these, and a silent chip timing a washing-machine drum. Both answer to the word *computer*. This lesson takes a census of that whole family album, and counts every member honestly.' },

    // ---------- the census axes ----------
    { kind: 'heading', text: 'The Census Axes' },
    {
      kind: 'para',
      text: 'A bug collector measures first and names later. We copy her. Four honest **axes** — an axis is one question you ask every machine — separate the computing animals. Here they are: **form factor**, **performance**, **power budget**, and the dedication question — general-purpose versus dedicated. A sort that cannot name its axis is just an opinion, not a census.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Form factor',
      text: 'The physical shape and size class a machine belongs to is said to be its **form factor** — from a room-sized mainframe through a desk-side tower to a pocket slab. In five-year-old words: form factor asks, how big is the box, and who carries it? A tower sits under a desk. A slab rides in a pocket.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Performance',
      text: 'The useful work a machine does per second is said to be its **performance** — pinned where figures exist, ballpark where they do not. In five-year-old words: performance is how much work the machine finishes in one second, like how many cookies you can decorate in a minute. A real figure gets pinned; no real figure gets an honest ballpark — a rough neighbourhood, not an exact house.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Power budget',
      text: 'The watts a machine may draw, and the battery mass those watts imply, are said to be its **power budget**: wall power makes it generous, a battery makes it a constraint. In five-year-old words: the power budget is the pocket money for electricity. A wall socket is an endless allowance; a battery is a small purse, so every single watt counts.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'General-purpose versus dedicated',
      text: 'A computer is said to be **general-purpose** if it runs whatever programs its owner loads, and **dedicated** if it runs one fixed program for its whole life. In five-year-old words: general-purpose is a toy box — you may play anything today. Dedicated is a one-trick toy train — it does its one job, forever, quite happily.',
    },
    {
      kind: 'para',
      text: 'Why four axes, and not one big winner list? Because a machine can lose on one axis and win on another. That is exactly how several families survive side by side. A phone loses to a desktop on raw performance. But it wins on the power budget. No family wins everywhere. Every family is a compromise, and Figure 1 draws those compromises as a triangle. Can you guess who sits nearest the top before you look?',
    },
    {
      kind: 'figure',
      caption:
        'The trade-off triangle. Each corner holds one prize — raw performance at the top, untethered portability at the lower left, frugal watts at the lower right — and every family dot sits at its engine-computed compromise spot: the dot\u2019s position is the weighted mix of prizes its family buys. Watch the desktop tower, workstation, server, mainframe and supercomputer climb toward performance; the tablet and smartphone hug the pocket corner; the embedded microcontroller camps by the frugal corner; the laptop carries the smallest spread of all, the most balanced compromise. A qualitative map: bands, not promises.',
      svg: tradeOffTriangleSvg(),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Every family is a compromise on the triangle',
      text: 'Grab one prize and you drop the others. Speed costs watts and portability. Portability caps speed under a tight budget. Frugality caps both. That is why eleven families live side by side: each one parks at a different spot of the same triangle, and no dot sits on a corner.',
    },
    {
      kind: 'para',
      text: 'The triangle is a sketch on purpose. Dot positions come from compromise weights, not measurements. But its axes are exactly the ones a buyer — or an examiner — asks about. The table below fixes each axis with one honest, verified instance.',
    },
    {
      kind: 'table',
      caption: 'The four census axes, one verified instance each — the kinds of proof a census accepts: a pinned figure, an honest ballpark, or a role you can point at.',
      head: ['Census axis', 'The question it asks', 'One verified instance'],
      rows: [
        ['Form factor', 'How big is it, and who carries it?', 'A tower under a desk against a slab in a pocket'],
        ['Performance', 'How much work per second?', 'ENIAC managed 5,000 additions per second (1946); today\u2019s figures stay qualitative'],
        ['Power budget', 'How many watts may it draw?', 'A desktop CPU\u2019s ballpark of 65–125 W against a phone SoC\u2019s 3–8 W'],
        ['General-purpose vs dedicated', 'One fixed program, or any program?', 'A laptop runs anything; a washing machine\u2019s controller runs one program forever'],
      ],
    },
    {
      kind: 'para',
      text: 'Hold the four axes in your hand as the census walks on. For every family, ask the little questions: what shape? How fast, honestly? How many watts? One job, or any job?',
    },

    // ---------- the families census ----------
    { kind: 'heading', text: 'The Families Census' },
    {
      kind: 'para',
      text: 'Now the count itself. Eleven families: from the machine you are probably reading this on, down to chips you will never see. The table is the whole census in one view. The paragraphs after it walk each family with honest ballparks — bands, not promises, because wattages vary with the exact parts inside the box.',
    },
    {
      kind: 'table',
      caption: 'The families census — eleven families filed by purpose, form factor and typical role. Read one row, then ask which axis that family gave up. Every row is a compromise somewhere on the triangle of Figure 1.',
      head: ['Family', 'What it is for', 'Form factor', 'Typical role'],
      rows: [
        ['Desktop tower', 'General-purpose work at one desk', 'Separate tower and monitor', 'The home and office workhorse'],
        ['All-in-one desktop', 'The same duties, fewer cables', 'Screen and parts in one slab', 'Family and reception machines'],
        ['Laptop', 'General-purpose work anywhere', 'Hinged slab, battery plus wall', 'Student and traveller machine'],
        ['Tablet', 'Reading, browsing, light creation', 'Touch slab, battery', 'Couch and classroom machine'],
        ['Smartphone', 'Communication, camera, pocket apps', 'Pocket slab, battery', 'The machine most people own'],
        ['Workstation', 'One professional\u2019s heavy jobs', 'Desk-side, tower-class', 'Engineering and media desks'],
        ['Server', 'Serving many users at once', 'Rack shelf in a machine room', 'Websites, files, shared work'],
        ['Mainframe', 'Enormous dependable batch volume', 'A room, serviced by engineers', 'Banks and airline systems'],
        ['Supercomputer', 'Peak speed on hard simulation', 'Racks of cabinets in a hall', 'Weather, climate and research'],
        ['Games console', 'Games on the family television', 'Set-top box under the TV', 'The living-room machine'],
        ['Embedded microcontroller', 'One dedicated job inside a product', 'Hidden chip or credit-card board', 'Washers, car doors, robots'],
      ],
    },
    {
      kind: 'para',
      text: 'The **desktop tower** is the classic shape. Picture it: a box beside a desk, a separate monitor, wall power, keyboard and mouse. It never needs a battery. Its parts may draw tens of watts — an honest ballpark of 65–125 W for the processor — under fans no pocket could forgive. One tower edits video, browses, plays, hosts files, all day long. The **all-in-one desktop** folds the tower away behind the screen: you trade easy upgrades for fewer cables.',
    },
    {
      kind: 'para',
      text: 'The **laptop** makes the first real move on the triangle. It trades performance and budget for portability: a hinged slab in a school bag, with a processor ballpark of 15–45 W — roughly a third of a desktop\u2019s draw. The **tablet** pushes further: touch first, no hinge, a thinner body. The **smartphone** finishes the climb. It is a pocket slab whose whole personality bends around a 3–8 W budget for its system on a chip. Every watt spent is a battery hour lost. That is the whole trick of the pocket world. Really.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Server',
      text: 'A **server** is a computer built to serve many users over a network at once — files, web pages, shared work — typically racked by the hundreds and valued for staying up. In five-year-old words: a server is the school kitchen. It cooks for everybody, all day, and it is never allowed to close. Your own machine is a home kitchen — one cook, one plate at a time.',
    },
    {
      kind: 'para',
      text: 'A **server** is the general-purpose machine with the audience changed. Instead of one user at a keyboard, thousands arrive over a network. Its form factor is a rack shelf. Its role is duty: a website, a file share, an app backend, kept running around the clock. A startup\u2019s web application lives on servers. The duty shapes the machine. That is what earns it a family of its own.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Workstation',
      text: 'A **workstation** is a high-performance desktop-class machine built for one professional user\u2019s heavy jobs — design, simulation, media. In five-year-old words: a workstation is a desktop that goes to the gym. Same friendly shape, stronger muscles, for one grown-up\u2019s heavy lifting.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Mainframe',
      text: 'A **mainframe** is the room-sized batch and transaction specialist that banks, airline reservation systems and national censuses still run — very much alive — prized for dependable enormous volume rather than peak speed. In five-year-old words: a mainframe is a giant sorting office. Nobody races the mail. But every single letter arrives, every night, for years and years.',
    },
    {
      kind: 'para',
      text: 'The **workstation** and the **mainframe** are both wall-powered and expensive. Only the axes separate them. The workstation is a one-user machine at the top of the desktop band — an engineer\u2019s simulation box. The mainframe is a different animal. It fills a room. Its pride is *throughput with dependability*: millions of records chewed overnight, every night, for years. Banks still run mainframes. Airline reservation systems still do. So when the brief says "enormous dependable volume", the census answer is: mainframe.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Supercomputer',
      text: 'A **supercomputer** is the top of the performance census — bought for peak speed on hard scientific simulations such as weather, climate and cryptographic research, housed in dedicated halls. In five-year-old words: the supercomputer is the fastest runner on sports day. It wins one very hard race — weather and climate research — and nothing else is asked of it.',
    },
    {
      kind: 'para',
      text: 'The **supercomputer** is the peak-performance corner. Picture racks of cabinets in a hall of their own, bought to simulate weather and climate and crack research problems. Its power draw is another league from anything battery-powered. We claim no figure here, because installed power varies wildly with configuration — estimates vary. And here is the examination distinction, said plainly: a supercomputer maximises peak speed on hard problems. A mainframe maximises dependable volume on transactions. Research speed against bank duty.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Embedded system',
      text: 'A system is said to be **embedded** when a small computer hides inside a larger product to run that product, unseen by its user — the washing machine\u2019s cycle brain, the car\u2019s door controller, the microwave\u2019s clock. In five-year-old words: embedded means the computer is playing hide-and-seek inside a thing you own. You never see it. It quietly runs the one job that thing needs, forever.',
    },
    {
      kind: 'para',
      text: 'The **embedded system** is the quiet majority of the census. It flips every desktop assumption upside down. No screen of its own. No keyboard. No owner who even knows it is a computer. It is a chip or small board inside a product, running the one program that product needs, forever, on the frugal corner of Figure 3 — from thousandths of a watt (mW) up to about 1 W. This world gets a census of its own later in the lesson.',
    },
    {
      kind: 'figure',
      caption:
        'The power–performance census, drawn on a log-scale watt axis. Four honest ballpark bands are pinned: an embedded microcontroller from mW to about 1 W, a smartphone SoC at 3–8 W, a laptop at 15–45 W, a desktop CPU at 65–125 W — bands, not promises. Server, mainframe and supercomputer stay open-ended, anchored at the desktop band\u2019s floor and pointing upward, because their installed power varies wildly with configuration (estimates vary) — no exact figure is claimed for them. The x-axis is ordinal: raw performance rises to the right — a ranking, not a measurement.',
      svg: powerPerformanceSvg(),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'A games console sits between families',
      text: 'Run the four axes on a games console and it will not file cleanly. Set-top form factor. Desktop-class performance and power. And dedication? Half and half — sold locked to games and a curated store, yet built from general-purpose parts. The honest verdict is "it depends on the axis". That is a finding, not a shrug. Name the axis, and the console files itself.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Ballparks, not promises',
      text: 'Every wattage here — desktop 65–125 W, laptop 15–45 W, phone SoC 3–8 W, microcontroller mW–1 W — is an honest ballpark band, not a specification. Real parts sit above or below their band. A ballpark is a big friendly fence, not a tight promise: you know roughly where the ball lands, never exactly.',
    },
    {
      kind: 'para',
      text: 'A census earns its keep the moment you run it on a real machine. The three Illustrations below do exactly that: one verdict each, with the deciding axis named out loud.',
    },
    {
      kind: 'example',
      title: 'Classify the machine: the school computer-lab tower',
      steps: [
        'Take the four census axes in order: form factor, performance, power budget, dedication.',
        'Check form factor: a separate tower and monitor under a library desk — stationary, wall-powered.',
        'Check performance and power: desktop-class parts, free to draw tens of watts all day.',
        'Check dedication: it runs whatever the timetable loads — general-purpose.',
        'Hence the verdict: the desktop tower family, with all four axes agreeing.',
      ],
    },
    {
      kind: 'example',
      title: 'Classify the machine: the bank\u2019s overnight batch engine',
      steps: [
        'Take the axes: the machine fills a room, is serviced by engineers, and runs while the branch sleeps.',
        'Check performance: not peak speed on one problem — enormous dependable volume, millions of records, every night.',
        'Check power and dedication: wall power on a hall scale (kept qualitative; estimates vary), running the bank\u2019s batch workloads.',
        'So the verdict: the mainframe family — still alive in banks and airline reservation systems. The deciding axis is dependable volume.',
      ],
    },
    {
      kind: 'example',
      title: 'Classify the machine: the car\u2019s door controller',
      steps: [
        'Take the axes: the machine is a chip hidden inside a door-latch module.',
        'Check form factor: invisible — no screen, no keyboard, no owner awareness.',
        'Check performance and power: enough to time a latch on thousandths of a watt up to about a watt — the frugal corner.',
        'Check dedication: one fixed program for the car\u2019s whole life.',
        'Hence the verdict: an embedded system around a microcontroller — one of roughly 50–100 hiding in a typical modern car.',
      ],
    },
    {
      kind: 'para',
      text: 'Three machines. Three families. One checklist. Every verdict named its axis: *stationary generality*, *dependable volume*, *dedication at the frugal corner*. The exercise bench drills the habit until it is automatic.',
    },

    // ---------- Moore's law ----------
    { kind: 'heading', text: "Moore's Law: The Growth Census" },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Gordon Moore counts transistors',
      text: 'In 1965 Gordon Moore counted **transistors** — the tiny electronic switches inside a chip — on integrated circuits and watched them double roughly every year. In 1975 he looked again and revised the cadence: doubling about every **two years** — compound growth near 41% per year. Moore\u2019s law is an observation about an industry\u2019s track record, **not a law of nature**. It is a census of growth: it describes what happened, never what must.',
    },
    {
      kind: 'para',
      text: 'Why does a hardware census need a growth observation? Because the families table is a snapshot of a world that keeps changing under your feet. The machine "desktop" meant in 1981 and the machine it means today differ by a factor in the millions. Moore\u2019s observation is how that factor gets counted. Written as a growth law, the transistor headcount $N$ after $\\Delta t$ years obeys',
    },
    { kind: 'equation', latex: 'N(t) = N_0 \\cdot 2^{\\Delta t / 2} \\tag{1}', note: 'the revised (1975) cadence: $N_0$ is the starting headcount, $\\Delta t$ the years elapsed — one doubling every two years.' },
    { kind: 'equation', latex: '2^{1/2} - 1 \\approx 0.4142 \\approx 41\\% \\text{ per year} \\tag{2}', note: 'the cadence restated as a compound growth rate — what "doubling every two years" means per year.' },
    {
      kind: 'derivation',
      title: 'The doubling arithmetic',
      statement: 'Start from the Intel 4004\u2019s 2,300 transistors, released 15 November 1971. Apply the revised Moore cadence — one doubling every two years — across the forty years to the early 2010s. Now watch what size the arithmetic forces. Ready?',
      steps: [
        {
          label: 'Count the doublings',
          formula: '\\frac{2011 - 1971}{2} = \\frac{40}{2} = 20',
          explanation: 'a doubling every two years, across forty years, stacks exactly twenty doublings.',
        },
        {
          label: 'Stack the growth factor',
          formula: '2^{20} = 1{,}048{,}576',
          explanation: 'twenty doublings multiply the count by just over a million — $\\log_{10} 2^{20} \\approx 6.02$, so the headcount grows six decimal digits.',
        },
        {
          label: 'Apply it to the 4004',
          formula: '2{,}300 \\times 2^{20} = 2{,}411{,}724{,}800',
          explanation: 'the 1971 headcount grows to 2,411,724,800 transistors — a product our engine computed and checked, digit by digit, before this prose was written.',
        },
        {
          label: 'Round honestly',
          formula: '2{,}411{,}724{,}800 \\approx 2.4 \\times 10^{9}',
          explanation: 'about 2.4 billion transistors — exactly what the census found inside early-2010s chips.',
        },
      ],
      result: 'from $2{,}300$ transistors in 1971, forty years of two-year doublings force $2{,}300 \\times 2^{20} = 2{,}411{,}724{,}800 \\approx 2.4 \\times 10^{9}$ — about 2.4 billion transistors, which matches the early-2010s chips the census found.',
    },
    {
      kind: 'para',
      text: 'Sit with that arithmetic for a moment. Twenty doublings is a factor of $1{,}048{,}576$ — a million-fold headcount growth inside one working lifetime. The 4004 carried 2,300 transistors, was 4-bit, and sold for 60 US dollars. Forty observed years later, chips carried about 2.4 billion. Equation (1) promises none of this forever — it is only an observation. But as a census of what happened, it is hardware history\u2019s most useful number.',
    },
    {
      kind: 'figure',
      caption:
        'The five-generation ladder, 1946 to the present. The four solid bands are the census itself — vacuum tubes, transistors, integrated circuits, microprocessors — and every pinned machine sits at its engine-computed x position: ENIAC and UNIVAC I in the tube band; the transistor (December 1947) invented inside generation 1; the integrated circuit (12 September 1958) inside generation 2; System/360 standing exactly on the third door; the 4004 (15 November 1971) exactly on the fourth; then the Altair (the January 1975 Popular Electronics cover), the Apple II, the IBM PC, the iPhone and the Raspberry Pi all riding inside the microprocessor era. The dashed fifth band is drawn with fuzzy edges on purpose — it is a label, not a switch.',
      svg: generationsTimelineSvg(),
    },
    {
      kind: 'para',
      text: 'Read the timeline as a census with three kinds of entry. The *band edges* are teaching conventions — history does not knock politely on doors. The *machines* are pinned witnesses, sitting at computed positions. The *fifth band* is dashed on purpose — the honest label, treated below.',
    },

    // ---------- the five generations ----------
    { kind: 'heading', text: 'The Five Generations' },
    {
      kind: 'table',
      caption: 'The five generations of the census. Generations 1–4 are hardware switches — a new switching technology measurably changed the machines. The fifth row is the honest label, drawn with fuzzy edges, because no single switching device marks it.',
      head: ['Generation', 'Years', 'Switching technology', 'The pinned witness'],
      rows: [
        ['First', '1946–1956', 'Vacuum tubes', 'ENIAC 1946: 17,468 tubes; UNIVAC I 1951, first commercial'],
        ['Second', 'about 1956–1964', 'Transistors', 'Bell Labs transistor, December 1947; FORTRAN, 1957'],
        ['Third', '1964–1971', 'Integrated circuits', 'Kilby IC demo 1958; System/360, 7 April 1964'],
        ['Fourth', '1971–present', 'Microprocessors', 'Intel 4004, 15 November 1971: 2,300 transistors, 4-bit'],
        ['"Fifth" (the honest label)', 'a label, not a switch', 'AI-era branding, ULSI scale', 'The 1982 FGCS branding; today’s AI era, fuzzy edges'],
      ],
    },
    {
      kind: 'para',
      text: 'The **first generation** (1946–1956) is the vacuum-tube era. ENIAC was announced on 14 February 1946. It carried 17,468 vacuum tubes, weighed about 30 tons, drew about 150 kW, and managed 5,000 additions per second. UNIVAC I was accepted by the US Census Bureau on 31 March 1951, with about 5,000 tubes and 16,000 pounds, and it became the first commercial computer — the census bureau buying the machine that would count censuses. And the tubes? They burned out like light bulbs.',
    },
    {
      kind: 'para',
      text: 'The **second generation** (about 1956–1964) is the transistor era. The transistor was invented at Bell Labs in December 1947. And here is an honest note: the invention sits inside the *first* band. Inventions arrive before their eras do. Transistor machines were smaller, cooler and far more reliable. The era also brought the first high-level languages — languages written closer to human words — with FORTRAN arriving in 1957.',
    },
    {
      kind: 'para',
      text: 'The **third generation** (1964–1971) is the integrated-circuit era. Jack Kilby demonstrated the integrated circuit on 12 September 1958 — again inside the *previous* band; the census keeps the honest dates. The era\u2019s monument is IBM System/360, announced on 7 April 1964: one architecture sold as a compatible family. This lesson\u2019s very word "family" descends from that idea.',
    },
    {
      kind: 'para',
      text: 'The **fourth generation** (1971 to the present) is the microprocessor era. Its door is pinned to the day: the Intel 4004, released on 15 November 1971, put a whole CPU on one chip — 2,300 transistors, 4-bit, sold at 60 US dollars. Everything on your desk, in your bag and in your pocket descends from that one little chip.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The honest fifth generation',
      text: 'Syllabi name a "fifth generation" of AI and ULSI (ULSI means ultra-large-scale integration — chips packed with unbelievably many parts). Treat it as a label with fuzzy edges — never a crisp machine switch. The phrase began as the branding of the 1982 Japanese Fifth Generation Computer Systems project: a research programme\u2019s name, not a circuit change. Today\u2019s "AI era" usage inherits exactly that fuzziness. Underneath, the machines are still fourth-generation microprocessors. So: generations 1–4 are hardware switches; the fifth is a conversation label. An honest census says so out loud.',
    },
    {
      kind: 'para',
      text: 'For an examination, the table is a matching drill. You get a named machine; you name its band; you give one line of why. The Illustration below rehearses that move with four pinned machines. The exercise bench repeats it until it sticks.',
    },
    {
      kind: 'example',
      title: 'Place each machine in its generation',
      steps: [
        'Take ENIAC (announced 14 February 1946): 17,468 vacuum tubes — the first generation, the tube era itself.',
        'Take UNIVAC I (accepted 31 March 1951): about 5,000 tubes, the first commercial computer — first generation again.',
        'Take IBM System/360 (announced 7 April 1964): built from integrated circuits — the third generation, sitting exactly on its door.',
        'Take the Intel 4004 (released 15 November 1971): a whole CPU on one chip — the fourth generation, and its door opener.',
        'Hence the drill files: tubes, tubes, ICs, microprocessor — four machines, three bands, two doors.',
      ],
    },

    // ---------- the personal-computing arc ----------
    { kind: 'heading', text: 'The Personal-Computing Arc' },
    {
      kind: 'para',
      text: 'Inside the fourth generation runs a little story arc: the arc that put a computer on your desk, and then in your pocket. It is short enough to memorise. It is important enough to be examined. Its hinge is the kit. The moment a computer became something a person could *buy and build*, the machine stopped belonging only to institutions.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The Altair cover',
      text: 'The Altair 8800, introduced in 1974, made the cover of Popular Electronics in January 1975. It became the first commercially successful personal computer — sold as a kit you built yourself, like a model aeroplane for grown-ups. By default it had no screen and no keyboard. Yet that humble kit started the industry that now ships a supercomputer-class slab to every pocket.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) The **Altair 8800** — introduced in 1974, on the January 1975 Popular Electronics cover: the first commercially successful personal computer, sold as a kit you built yourself.',
        '(ii) The **Apple II** — on sale 10 June 1977: a 6502 running at 1.023 MHz, 4 KB of RAM, priced at 1,298 US dollars. The ready-built family computer — no soldering this time.',
        '(iii) The **IBM PC 5150** — debuted 12 August 1981: an Intel 8088 at 4.77 MHz, 16 KB of RAM, priced at 1,565 US dollars. The grown-up establishment walking in.',
        '(iv) The **clones and the commodity PC** — the IBM PC\u2019s parts were bought, not secret. So other companies built compatible machines, the market flooded, and prices fell for decades.',
        '(v) **Laptops** — the portability move: the general-purpose machine folding into a school bag.',
        '(vi) The **Macintosh** in 1984 — the friendly face: a graphical desktop and a mouse, welcoming people who never read a manual.',
        '(vii) The **iPhone** — announced 9 January 2007, on sale June 2007: the pocket pivot. A general-purpose computer that happens to make calls.',
        '(viii) The **pocket-computer era** — the smartphone census: the machine most of humanity meets computing through, every single day.',
      ],
    },
    {
      kind: 'para',
      text: 'Now read the arc on the census axes and watch it tighten. Altair to IBM PC is the price-and-assembly question: a kit becomes a ready product, and 1,298 US dollars becomes 1,565 US dollars. What did the extra money buy? Four times the RAM ($16\\ \\text{KB}$ against $4\\ \\text{KB}$) and roughly four-and-two-thirds times the clock ($4.77\\ \\text{MHz}$ against $1.023\\ \\text{MHz}$). The Macintosh is the usability axis. The iPhone is the portability-and-frugality corner winning at last, thirty-two years after the kit.',
    },
    {
      kind: 'example',
      title: 'Date-order the pocket arc',
      steps: [
        'Take the five shuffled witnesses: the iPhone (announced 9 January 2007), the Altair 8800 (the January 1975 Popular Electronics cover), the Macintosh (1984), the Apple II (on sale 10 June 1977), the IBM PC 5150 (debuted 12 August 1981).',
        'Check the earliest: the Altair cover, January 1975 — the kit starts the arc.',
        'Now, order the ready-built machines: Apple II (10 June 1977), then IBM PC 5150 (12 August 1981).',
        'Check the friendly face and the pivot: Macintosh (1984), then iPhone (9 January 2007).',
        'Hence the engine-pinned order: Altair 8800, Apple II, IBM PC 5150, Macintosh, iPhone.',
      ],
    },

    // ---------- the embedded census ----------
    { kind: 'heading', text: 'The Embedded Census' },
    {
      kind: 'para',
      text: 'Here is the census\u2019s biggest surprise. The world\u2019s computer majority is not general-purpose at all. Small dedicated computers hide inside products, and they outnumber every desktop and laptop many times over. That embedded world runs on a census of its own. Three nouns deserve a careful hello.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Microprocessor',
      text: 'A **microprocessor** is a CPU on a single chip — the part a general-purpose machine builds the rest of itself around, with separate memory and separate input/output parts. In five-year-old words: the microprocessor is the engine alone, like a toy motor on the table. It goes nowhere until you add wheels (memory) and a steering wheel (input/output).',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Microcontroller',
      text: 'A **microcontroller** is a single chip carrying a CPU, its memory and its input/output together — a whole small computer in one package, built to run one dedicated job such as timing a wash cycle or a door latch. In five-year-old words: the microcontroller is a whole toy car in one box — motor, wheels and steering all inside. It does its one job, forever, and never asks for another.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'System on a chip',
      text: 'A **system on a chip** — an SoC — is a single chip integrating a whole computer: processor, memory controllers, graphics, radio. A smartphone\u2019s engine is the textbook case, living on the 3–8 W ballpark band. In five-year-old words: an SoC packs a whole computer into one chip, like a lunchbox holding everything you need for the day. Your phone holds one, and it eats only 3–8 W.',
    },
    {
      kind: 'para',
      text: 'The three-part distinction is honest and simple. A *microprocessor* is the engine alone. A *microcontroller* is a whole small computer on one chip — cheap, frugal, married forever to one job, never a general-purpose computer. And a *system on a chip* is a whole *general-purpose* computer integrated on one chip — the phone\u2019s way of packing a big machine into a pocket budget.',
    },
    {
      kind: 'para',
      text: 'Two real machines make the embedded world easy to touch. The **Arduino** — born in 2005 in Ivrea, Italy — is the hobbyist\u2019s microcontroller board: small, rugged, inexpensive. The **Raspberry Pi** — its Model B launched on 29 February 2012 at 35 US dollars — is the opposite noun on purpose: a *single-board computer*, a full SoC running a desktop operating system. One is a microcontroller with one job. The other is a whole general-purpose computer the size of a credit card.',
    },
    {
      kind: 'para',
      text: 'The embedded census scales up as well as down, and its flagship is the modern car. A typical model carries roughly **50–100 electronic control units** — each one a small dedicated computer. Premium vehicles climb to about **150**. The engine has its own computer. So do the brakes, the battery, and each door. The ECU census is the cleanest proof that "computer" stopped being a desk object long ago.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) The **washing machine** — a microcontroller runs the whole cycle: water level, drum speed, the order of the stages.',
        '(ii) The **microwave oven** — a dedicated computer keeps the clock, times the cooking, and guards the door interlock — the switch that stops the cooking if the door opens.',
        '(iii) The **TV remote** — a small controller turns each key press into an infrared flash — light your eyes cannot see — on one battery that lasts for years.',
        '(iv) The **keyboard** — its own small computer scans the grid of keys and reports each press: an mW-class worker on a frugal budget.',
        '(v) Each one is one program, one product, one chip — that is the household census of embedded systems.',
      ],
    },
    {
      kind: 'para',
      text: 'Step past the household doorstep and you meet the **Internet of Things** — the billions of small connected devices now being counted. Keep that census qualitative, please: estimates vary widely between counters. The honest statement is "billions of connected devices, counting methods differ". The dedicated book on this shelf, *Internet of Things*, takes the full census later.',
    },
    {
      kind: 'para',
      text: 'Two cross-references close the section. Chapter 4 of this book, **Inside the Box**, opens the desktop\u2019s case and names the parts honestly — motherboard, processor, the first memory hierarchy. And when the embedded world\u2019s logic needs the gate level, the shelf\u2019s **Digital Logic Design** is the door. A washing machine\u2019s decisions are, at bottom, the same switches Lesson 1.1 promised to explain.',
    },
    {
      kind: 'example',
      title: 'Choose the board: the drum timer and the hobby weather station',
      steps: [
        'Take the first job: timing a washing machine drum — one fixed program, mW-class patience, married to the appliance forever.',
        'Check the census: a dedicated program on a frugal budget — the microcontroller family; an Arduino-class board is the learner\u2019s stand-in.',
        'Now, take the second job: a hobby weather station graphing a week of readings, running a screen and Python.',
        'Check the census: a general-purpose workload — an operating system, files, a display — which needs a system on a chip.',
        'So the verdict: the drum timer takes a microcontroller; the weather station takes a single-board computer built on an SoC — the Raspberry Pi\u2019s home ground.',
      ],
    },

    // ---------- choosing honestly ----------
    { kind: 'heading', text: 'Choosing Honestly' },
    {
      kind: 'para',
      text: 'The census ends in a craft: choose a family for a job, then say why. The procedure below asks the same four axes, in the same order, every single time. That is the honest power of a census — anyone can run it and land on the same verdict. Three briefs follow. Read each like a little detective story.',
    },
    {
      kind: 'algorithm',
      title: 'The family-choosing procedure',
      lines: [
        { code: 'read the brief: what must the machine DO all day?', note: 'the job first, the machine second' },
        { code: 'ask form factor: carried, desk-side, racked, or hidden inside a product?', note: 'a pocket slab, a tower, a rack shelf and a hidden chip are four different lives' },
        { code: 'ask performance: how much work per second does the job honestly need?', note: 'door-timing needs mW-class patience; weather research needs the top of the census' },
        { code: 'ask power budget: wall power, or a battery for the stated hours?', note: 'if untethered, compute battery life ≈ capacity ÷ draw first' },
        { code: 'ask dedication: one fixed program forever, or whatever the owner loads?', note: 'this axis alone separates the embedded world from the general-purpose world' },
        { code: 'match the four answers to a family and STATE THE DECIDING AXIS', note: 'an honest verdict names its axis — "server, because many users at once" — never just "server"' },
      ],
      note: 'the procedure ends after four little questions. When two families tie, the honest output is "it depends on the axis" — say exactly that, out loud.',
    },
    {
      kind: 'example',
      title: 'Choose the family: the airport check-in kiosk',
      steps: [
        'Read the brief: one fixed program — check people in, print a boarding pass — running all day in a busy public place.',
        'Check form factor and power: a bolted enclosure in a concourse, wall power.',
        'Check dedication: one program, forever — dedicated, though usually built from desktop-class parts.',
        'Hence the verdict: a dedicated kiosk — embedded in dedication, desktop-class in parts; the deciding axis is dedication.',
      ],
    },
    {
      kind: 'example',
      title: 'Choose the family: the weather research centre',
      steps: [
        'Read the brief: simulate a season of atmosphere in days, not months — peak speed on a hard problem.',
        'Check performance: the job needs the very top of the performance census; a smaller machine finishes after the storm has passed.',
        'Check power and dedication: wall power on a hall scale (estimates vary, so no figure), a dedicated research installation.',
        'So the verdict: the supercomputer family — weather and climate simulation is its textbook duty; the deciding axis is performance.',
      ],
    },
    {
      kind: 'example',
      title: 'Choose the family: the startup\u2019s web app',
      steps: [
        'Read the brief: serve thousands of users arriving over the network, around the clock.',
        'Check form factor: nobody carries this machine — it lives on a rack shelf in a machine room.',
        'Check performance: per-request work is modest; the load is *many users at once* — concurrency, not peak speed.',
        'Check dedication: the software changes weekly, so the machine must stay general-purpose underneath.',
        'Hence the verdict: the server family — the deciding axis is the role; a games console would fail the brief because it is not built to be racked and served.',
      ],
    },

    // ---------- exam corner + summary ----------
    { kind: 'heading', text: 'Exam Corner' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'What the examinations actually ask',
      text: 'Banking and SSC computer-awareness papers, and school and board papers, ask this material in three shapes. First, **types of computers**: match a described machine to a family. Second, generation matching: name a machine, name its band — tubes, transistors, ICs, microprocessors. Third, embedded-versus-general-purpose distinctions. Every item in this lesson is exam-*style* practice written fresh — not a reproduced past paper. Answer with the census habit: verdict first, deciding axis second, pinned dates where they apply.',
    },
    {
      kind: 'para',
      text: 'From the above discussion, it follows that a hardware census stands on four honest axes — form factor, performance, power budget, dedication. Every one of the eleven families is a compromise on the triangle those axes draw. The growth census — Moore\u2019s observation, revised in 1975 to a doubling about every two years — explains how the bands moved from ENIAC\u2019s tubes to billion-transistor chips inside one working lifetime. And the embedded census shows where the majority of the world\u2019s computers really live: one program at a time, inside products, hidden from view.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) Four census axes — form factor, performance, power budget, dedication — file any machine honestly. A verdict without its axis is just an opinion.',
        '(ii) Eleven families, from desktop tower to embedded microcontroller. Each is a compromise; none wins every axis.',
        '(iii) Moore\u2019s law is the growth census: $N(t) = N_0 \\cdot 2^{\\Delta t/2}$ — an observation, not a law of nature, revised in 1975. Twenty doublings in forty years is a factor of $1{,}048{,}576$.',
        '(iv) The five generations: tubes, transistors, integrated circuits, microprocessors — then a "fifth generation" that is only a label with fuzzy edges, born as 1982 project branding.',
        '(v) The personal-computing arc: Altair 8800, Apple II (10 June 1977), IBM PC 5150 (12 August 1981), Macintosh (1984), iPhone (2007) — from kit, to commodity, to pocket.',
        '(vi) The embedded world is the majority: a microcontroller for one job, an SoC for a pocket computer, roughly 50–100 ECUs in a typical modern car, up to about 150 in premium vehicles.',
        '(vii) Choosing honestly is a four-question procedure, and one honest output is "it depends on the axis" — that is the games console\u2019s permanent address.',
      ],
    },

    // ---------- the glossary ----------
    {
      kind: 'terms',
      items: [
        { term: 'Form factor', def: 'The shape and size class a machine belongs to. From a room-sized mainframe through a desk-side tower down to a pocket slab — how big is the box, and who carries it?' },
        { term: 'Performance', def: 'The useful work a machine finishes per second. Pinned where real figures exist; honest ballpark where they do not.' },
        { term: 'Power budget', def: 'The watts a machine may draw, and the battery size those watts force. Wall power makes it generous; a battery makes it a pocket-money constraint.' },
        { term: 'General-purpose computer', def: 'A computer that runs whatever programs its owner loads — a toy box, not a one-trick toy.' },
        { term: 'Dedicated computer', def: 'A computer that runs one fixed program for its whole working life, as a washing machine\u2019s controller does.' },
        { term: 'Server', def: 'A computer built to serve many users over a network at once — files, web pages, shared work — racked by the hundreds and prized for staying up.' },
        { term: 'Workstation', def: 'A high-performance desktop-class machine built for one professional user\u2019s heavy jobs, such as design or simulation — a desktop that goes to the gym.' },
        { term: 'Mainframe', def: 'The room-sized batch and transaction specialist that banks, airline reservation systems and national censuses still run — prized for dependable enormous volume, not peak speed.' },
        { term: 'Supercomputer', def: 'The top of the performance census — bought for peak speed on hard scientific simulations such as weather, climate and cryptographic research, housed in dedicated halls.' },
        { term: 'Embedded system', def: 'A small computer hiding inside a larger product to run that product, unseen by its user — the washing machine\u2019s cycle brain, the car\u2019s door controller, the microwave\u2019s clock.' },
        { term: 'Microcontroller', def: 'A single chip carrying a CPU, its memory and its input/output together — a whole small computer in one package, built for one dedicated job.' },
        { term: 'Microprocessor', def: 'A CPU on a single chip — the engine a general-purpose machine builds the rest of itself around, with separate memory and separate input/output parts.' },
        { term: 'System on a chip', def: 'A single chip integrating a whole computer — processor, memory controllers, graphics, radio — as a smartphone\u2019s engine does.' },
        { term: "Moore's law", def: 'Gordon Moore\u2019s 1965 observation, revised in 1975: transistor counts double roughly every two years — an industry track record, not a law of nature.' },
        { term: 'Electronic control unit', def: 'One small dedicated computer inside a car, or ECU. A typical modern car carries roughly 50–100 of them, up to about 150 in premium vehicles.' },
        { term: 'Single-board computer', def: 'A complete general-purpose computer — SoC and all — built on one small circuit board, such as the Raspberry Pi.' },
        { term: 'Generation', def: 'A census band named for its switching technology: vacuum tubes first, then transistors, then integrated circuits, then microprocessors.' },
        { term: 'Internet of Things', def: 'The billions of small connected devices now being counted. Estimates vary between counters, so the census stays qualitative.' },
      ],
    },

    // ---------- the quiz ----------
    {
      kind: 'quiz',
      title: 'Check yourself: the hardware census',
      items: [
        {
          q: 'A bank needs a machine that chews through millions of records overnight — every night, never failing. Which family is the honest specialist for that job?',
          options: ['A supercomputer', 'A mainframe', 'An embedded microcontroller', 'A games console'],
          answer: 1,
          explain: 'Option 1 (a supercomputer) is bought for peak speed on hard simulations such as weather and climate — the wrong axis for dependable overnight volume. Option 2, the mainframe, is exactly the room-sized batch and transaction specialist that banks and airline reservation systems still run — correct. Option 3 (an embedded microcontroller) runs one fixed program inside a product such as a door; it cannot face a bank\u2019s mountain of transactions. Option 4 (a games console) sits between families on purpose — it is built for a living room, not a machine hall.',
        },
        {
          q: 'Which machine opened the fourth generation — the microprocessor era? One little chip swung the door.',
          options: ['ENIAC, announced 14 February 1946', 'IBM System/360, announced 7 April 1964', 'the Intel 4004, released 15 November 1971', 'the Apple II, on sale 10 June 1977'],
          answer: 2,
          explain: 'Option 1, ENIAC, opens the first generation — 17,468 vacuum tubes in 1946. Option 2, System/360 (7 April 1964), opens the third, integrated-circuit generation. Option 3, the Intel 4004 — released 15 November 1971 with 2,300 transistors on one 4-bit chip at 60 US dollars — is the microprocessor that opens generation four; correct. Option 4, the Apple II, is a personal computer riding *inside* generation four, not the band\u2019s door.',
        },
        {
          q: 'Gordon Moore counted again in 1975 and revised his observation. Transistor counts double roughly every:',
          options: ['year', 'six months', 'two years', 'ten years'],
          answer: 2,
          explain: 'Option 1 (year) was the original 1965 wording, which Moore himself revised. Option 2 (six months) matches no Moore text — an invented cadence. Option 3, every two years — compound growth of about 41% per year — is the 1975 revision; correct. Option 4 (ten years) would make the cadence five times slower: forty years would stack only four doublings, not twenty.',
        },
        {
          q: 'On which census axis does a smartphone clearly beat a desktop tower? There is one honest winner.',
          options: ['power budget — frugal watts', 'raw performance', 'form-factor bulk', 'none — the phone loses on every axis'],
          answer: 0,
          explain: 'Option 1, the power budget, is the phone\u2019s home ground: its SoC lives in the 3–8 W ballpark while a desktop CPU draws 65–125 W — correct. Option 2 (raw performance) belongs to the desktop, which can spend watts and cool big parts. Option 3 (form-factor bulk) — if bulk were the prize the tower would win it; the phone\u2019s prize is portability, the other reading of the same axis. Option 4 is false: every family wins somewhere on the triangle — the entire point of a census.',
        },
        {
          q: 'Here is the ECU census of a modern car. How many small computers ride inside?',
          options: ['one or two ECUs', 'about ten ECUs', 'about a thousand ECUs', 'roughly 50–100 ECUs in a typical car, up to about 150 in premium vehicles'],
          answer: 3,
          explain: 'Option 1 (one or two) is a 1980s census, not today\u2019s. Option 2 (about ten) is an order of magnitude short of the pinned count. Option 3 (about a thousand) is pure invention — no honest census says that. Option 4 — roughly 50–100 electronic control units in a typical modern car, rising to about 150 in premium vehicles, with engine, brakes, battery and doors each owning one — is the pinned ballpark; correct.',
        },
      ],
    },

    // ---------- the formula cards ----------
    { kind: 'formula', name: 'The Moore headcount', latex: 'N(t) = N_0 \\cdot 2^{\\Delta t / 2}', note: 'the revised (1975) cadence: one doubling every two years; $N_0$ is the starting count and $\\Delta t$ the years elapsed — forty years stack $2^{20}$.' },
    { kind: 'formula', name: 'Battery life from the power budget', latex: '\\text{life} \\approx \\frac{\\text{capacity (Wh)}}{\\text{draw (W)}}', note: 'read it either way: $5\\ \\text{W} \\times 8\\ \\text{h} = 40\\ \\text{Wh}$ of capacity needed, and $40\\ \\text{Wh} \\div 8\\ \\text{W} = 5\\ \\text{h}$ of life delivered.' },
    { kind: 'formula', name: 'The growth factor after k doublings', latex: '2^{k}, \\quad k = \\frac{\\Delta t}{2}', note: '$2^{10} = 1{,}024$ and $2^{20} = 1{,}048{,}576$ — twenty doublings is just above a million-fold.' },
    { kind: 'formula', name: 'The census axes recap', latex: '\\text{family} = (\\text{form factor},\\ \\text{performance},\\ \\text{power budget},\\ \\text{dedication})', note: 'four honest questions, one verdict: file any machine by all four axes and say WHY on each.' },
    { kind: 'formula', name: 'The doubling cadence as a growth rate', latex: '2^{1/2} - 1 \\approx 0.4142 \\approx 41\\%\\ \\text{per year}', note: 'one doubling every two years is compound growth of about 41% a year — Moore\u2019s observation, not a law of nature.' },

    // ---------- the exercises ----------
    {
      kind: 'exercises',
      title: 'Exercises 1.2',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'A machine hides under a village office reception desk: a separate tower and monitor, wall power, keyboard and mouse. In the morning it runs the notices-board software; all afternoon it browses. Classify it, and name the family.',
              solution: [
                'Take the four axes: form factor, performance, power budget, dedication.',
                'Check form factor and power: a separate tower and monitor under a desk — stationary, wall-powered, free to draw tens of watts.',
                'Check dedication: different programs through the day — general-purpose.',
                'Hence the verdict: a desktop tower, with all four axes agreeing.',
              ],
              answer: 'the desktop tower family — stationary, wall-powered, general-purpose.',
            },
            {
              q: 'A chip inside a smart television\u2019s remote receiver runs one program its whole life. It decodes infrared pulses and tells the television which button you pressed. Classify it, and name the family.',
              solution: [
                'Take the axes: a chip hidden inside a product, modest work, tiny power.',
                'Check dedication — the sharpest axis: one fixed program, forever, on thousandths of a watt up to about a watt.',
                'So the verdict: an embedded system built around a microcontroller.',
              ],
              answer: 'an embedded system — a microcontroller running one dedicated program inside the product.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Exam-style census drill: put each machine on the five-generation ladder and name the band\u2019s technology — ENIAC (announced 14 February 1946), UNIVAC I (accepted 31 March 1951), IBM System/360 (announced 7 April 1964), the Intel 4004 (released 15 November 1971), and the Altair 8800 kit (the January 1975 Popular Electronics cover).',
              solution: [
                'Split the ladder: tubes (1946–1956), transistors (about 1956–1964), integrated circuits (1964–1971), microprocessors (1971 to the present).',
                'Check ENIAC and UNIVAC I: tubes and the first commercial computer — both generation 1.',
                'Check System/360: announced 7 April 1964, built from integrated circuits — generation 3, exactly on its door.',
                'Check the 4004: released 15 November 1971, a whole CPU on one chip — generation 4, the door opener.',
                'Check the Altair: a 1974–1975 kit personal computer — inside generation 4, riding its personal-computing arc.',
              ],
              answer: 'ENIAC and UNIVAC I → 1st (tubes); System/360 → 3rd (ICs, the door); the 4004 → 4th (microprocessors, the door); the Altair → 4th (the personal-computing arc).',
              figures: [
                {
                  caption: 'The five-generation ladder strip for this drill. ENIAC (1946) and UNIVAC I (1951) sit inside the vacuum-tube first band; System/360 (1964) sits exactly on the integrated-circuit third door; the 4004 (1971) sits exactly on the microprocessor fourth door; and the Altair (1975) rides inside it — x positions computed linearly from the years.',
                  svg: generationsStripSvg(),
                },
              ],
            },
            {
              q: "Moore\u2019s observation, revised in 1975, says transistor counts double roughly every two years. Count the doublings between the Intel 4004\u2019s release (15 November 1971) and the early-2010s (2011). Then give the growth factor.",
              solution: [
                'Take the run length: $2011 - 1971 = 40$ years.',
                'Split by the cadence: $40 \\div 2 = 20$ doublings.',
                'Now, stack the factor: $2^{20}$ — literally 1,048,576, just above a million.',
                'So the growth factor is roughly $10^6$, since $\\log_{10} 2^{20} \\approx 6.02$.',
              ],
              answer: '20 doublings; growth factor $2^{20} = 1{,}048{,}576$ — literally 1,048,576, roughly a factor of $10^6$.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'A friend says "a smartphone is just a pocket mainframe." Show the friend is wrong, using the four census axes — one honest axis at a time.',
              solution: [
                'Split the claim into the four axes and test each.',
                'Check form factor and performance: a mainframe fills a room and runs enormous transaction volume; a phone is a pocket slab built for one person\u2019s day.',
                'Check power budget: a mainframe draws wall power on a hall scale (estimates vary), while a phone SoC lives on the 3–8 W ballpark band.',
                'Check dedication: the one axis the friend keeps — both are general-purpose.',
                'Hence three of four axes separate them: pocket-frugal-general against room-walled-volume-general.',
              ],
              answer: 'not a pocket mainframe — the two share only the dedication axis; form factor, performance and power budget all differ.',
            },
            {
              q: 'A premium car carries about 120 electronic control units, each drawing roughly 0.5 W. Estimate the power spent on control alone. Then set it against the honest ballpark band of a desktop CPU.',
              solution: [
                'Take the census: about 120 ECUs at roughly 0.5 W each — both numbers ballpark inputs.',
                'Multiply: $120 \\times 0.5 = 60$ W on control alone.',
                'Check the scale: 60 W sits just under the desktop CPU band of 65–125 W — the same order of magnitude.',
                'So label the estimate honestly: a ballpark, and the comparison an order-of-magnitude remark, not a race.',
              ],
              answer: 'about 60 W on control alone (ballpark: $120 \\times 0.5$ W) — the same order as a desktop CPU\u2019s 65–125 W band.',
            },
            {
              q: 'A startup wants to run its web application on a rack of games consoles. Using the census axes, give an honest verdict: where does a console sit, and is the brief served?',
              solution: [
                'Take the axes for the console: set-top form factor under a television; desktop-class performance and power.',
                'Check dedication — the interesting axis: sold locked to games and a curated store, yet built from general-purpose parts.',
                'Now, take the brief: many users at once, racking, servicing, around-the-clock duty — the server family\u2019s shape, and consoles are not built for it.',
                'So the honest verdict: hardware-wise a console files near the desktop family, but the job belongs to the server family — it depends on the axis, and the brief is not served.',
              ],
              answer: 'it depends on the axis: hardware-wise a desktop-class machine, but the web-app duty belongs to the server family — consoles would not serve the brief.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Exam-style: give two census-axis differences between a supercomputer and a mainframe, and name a typical customer of each.',
              solution: [
                'Split the roles: a supercomputer is bought for peak speed on hard simulations (weather, climate); a mainframe for dependable enormous volume (banks, airline reservation systems).',
                'Check performance: the supercomputer tops the performance census on single hard problems; the mainframe trades peak speed for throughput that never stops.',
                'Check duty: a research hall against a machine room with engineers on call — simulation speed against transaction duty.',
              ],
              answer: 'supercomputer = peak performance on research simulations (weather and climate centres); mainframe = dependable high-volume transactions (banks, airline reservation systems).',
            },
            {
              q: 'Exam-style: give three census-axis differences between an embedded microcontroller and a general-purpose desktop.',
              solution: [
                'Check dedication: the microcontroller runs one fixed program its whole life; the desktop runs whatever the owner loads.',
                'Check power budget: the microcontroller lives from thousandths of a watt (mW) up to about 1 W; the desktop CPU\u2019s honest ballpark is 65–125 W.',
                'Check form factor and integration: the microcontroller is a single chip — CPU, memory, input/output together — hidden inside a product; the desktop is a visible tower you set up and open.',
                'Hence the census: dedicated against general, mW-class against tens of watts, hidden against visible.',
              ],
              answer: 'dedication (one fixed program against any program), power budget (mW–1 W against 65–125 W), form factor (a hidden single chip against a visible tower).',
            },
            {
              q: 'Using the revised Moore cadence (one doubling every two years), work out how many transistors a chip carries forty years after the Intel 4004\u2019s 2,300. Then check the answer against the early-2010s chips it matches.',
              solution: [
                'Take the run: $1971 \\to 2011$ is 40 years.',
                'Split it: $40 \\div 2 = 20$ doublings.',
                'Stack the factor: $2^{20}$, literally 1,048,576.',
                'Now, apply it: $2{,}300 \\times 1{,}048{,}576$ — the engine-computed product is 2,411,724,800.',
                'Round honestly: 2,411,724,800 ≈ 2.4 billion transistors, and early-2010s chips indeed carried billions — the arithmetic lands on the era it claims.',
              ],
              answer: '$2{,}300 \\times 2^{20} = 2{,}411{,}724{,}800$ — literally 2,411,724,800, about 2.4 billion transistors, matching the early-2010s chips.',
              figures: [
                {
                  caption: 'The Moore staircase for the forty-year run 1971 to 2011: doubling bars of $2^k$ at even $k$, climbing to $2^{20} = 1{,}048{,}576$ — the factor that lifts the 4004\u2019s 2,300 transistors to 2,411,724,800 ≈ 2.4 billion; the bars step evenly because the height scale is logarithmic.',
                  svg: mooreStaircaseSvg(),
                },
              ],
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A phone draws an average of 5 W and must run for 8 hours. What capacity must its battery carry? And how long does the same pack last if the draw rises to 8 W?',
              solution: [
                'Take the power budget: capacity equals draw times time — $5\\ \\text{W} \\times 8\\ \\text{h} = 40\\ \\text{Wh}$.',
                'Now, run the battery-life formula the other way: life ≈ capacity ÷ draw.',
                'Check the heavier draw: $40\\ \\text{Wh} \\div 8\\ \\text{W} = 5\\ \\text{h}$.',
                'So the same 40 Wh pack buys 8 hours at 5 W but only 5 at 8 W — a lighter draw buys a longer day.',
              ],
              answer: 'the battery must carry 40 Wh; at an 8 W draw the same pack lasts 5 h.',
              figures: [
                {
                  caption: 'The battery strip for the 40 Wh pack: at a 5 W draw the pack runs the full 8 h ($40 = 5 \\times 8$); at an 8 W draw the same pack empties in 5 h — battery life ≈ capacity ÷ draw.',
                  svg: batteryStripSvg(),
                },
              ],
            },
            {
              q: 'An engineering team wants a microcontroller-based sensor node to run a full 8-hour shift on a 40 Wh cell. What average draw does that allow? And how does it sit against the honest microcontroller ballpark?',
              solution: [
                'Take the budget: allowed draw equals capacity over time.',
                'Split it: $40\\ \\text{Wh} \\div 8\\ \\text{h} = 5\\ \\text{W}$.',
                'Check the ballpark: the honest microcontroller band runs from thousandths of a watt (mW) up to about 1 W.',
                'So 5 W sits far above the band — the cell is oversized for a microcontroller node; an MCU drawing inside its ballpark would run vastly longer than the shift (kept qualitative).',
              ],
              answer: '5 W average draw — far above the mW–1 W microcontroller ballpark, so the 40 Wh cell is oversized for the node.',
            },
            {
              q: 'A tablet is designed to draw 8 W and must deliver 5 hours of use. What pack capacity does the design need? And what life would the same pack give at a gentler 5 W draw?',
              solution: [
                'Take the requirement: capacity equals draw times time.',
                'Multiply: $8\\ \\text{W} \\times 5\\ \\text{h} = 40\\ \\text{Wh}$.',
                'Now, re-read the same pack at the gentler draw: life ≈ capacity ÷ draw.',
                'Check: $40\\ \\text{Wh} \\div 5\\ \\text{W} = 8\\ \\text{h}$ — hence the design needs a 40 Wh pack, running 8 h at the gentler draw.',
              ],
              answer: 'a 40 Wh pack; at a 5 W draw the same pack runs 8 h.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Essay: defend the four census axes as a way to sort hardware, and argue where a games console sits among the families. End with an honest "it depends on the axis" verdict.',
              solution: [
                'Split the taxonomy question: what must a census measure so any machine files honestly and reproducibly?',
                'Check form factor: size and carriage decide whether a machine is a pocket slab, a desk tower, a rack shelf or a hidden chip — the axis a hand can verify.',
                'Check performance: work per second separates a door-timer from a weather simulator, and buyers pay per axis point.',
                'Check power budget: watts available decide battery life and battery mass — the axis a whole phone design bends around.',
                'Check dedication: one fixed program against any program — the axis the washing machine and the laptop never cross.',
                'Now, the console: a set-top form factor, desktop-class performance and power, and a half-dedicated soul — sold for games, built from general-purpose parts.',
                'Hence the verdict: on hardware axes the console files near the desktop family; on dedication it sits between; the census files it only with a stated axis — "it depends on the axis" is the taxonomist\u2019s honest answer, not a dodge.',
              ],
              answer: 'the four axes each answer a different verifiable question; a console files as desktop-class hardware with a curated, semi-dedicated role — it depends on the axis.',
            },
            {
              q: 'Essay: argue why "the fifth generation" is a label with fuzzy edges rather than a crisp hardware switch, as the 1946, 1964 and 1971 switches were.',
              solution: [
                'Split the earlier switches: tubes (1946), transistors (about 1956), integrated circuits (1964) and microprocessors (1971) each name a physical switching technology that measurably changed the machines.',
                'Check the label\u2019s birth: the phrase began as the branding of the 1982 Japanese Fifth Generation Computer Systems project — a research programme\u2019s name, not a circuit change.',
                'Check today\u2019s use: syllabi attach "AI era" and ULSI to the fifth slot, but no single new switching device marks it, and the machines of the 1990s and the 2020s are all still microprocessor machines underneath.',
                'So the honest census: generations 1–4 are hardware switches; the fifth is a label with fuzzy edges — useful in conversation, unusable as a machine boundary.',
              ],
              answer: 'generations 1–4 are crisp hardware switches (tubes to transistors to ICs to microprocessors); the "fifth" is a 1982-born label with fuzzy edges, not a machine switch.',
            },
          ],
        },
      ],
    },
  ],
}

// ------------------------------------------------------------------
// lesson 1.3 — authored by the CS RUN 2 swarm (the cf13 agent), integrated verbatim
// ------------------------------------------------------------------

