import type { Lesson } from '../../src/data/library/types'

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
