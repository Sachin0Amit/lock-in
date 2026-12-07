import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Seat 6.4 — part C (sections 6-7): the mod-N census; the craft cycle, closed.
// CS RUN 29 swarm.
// ---------------------------------------------------------------------------

// The 4-bit T-carry chain: A0 tied to logic 1 (toggles every pulse), the wire
// T_A1 = A0, the 2-input AND T_A2 = A1A0 and the 3-input AND T_A3 = A2A1A0 —
// the AND ladder is the carry chain made visible, one gate per column.
export function dld64TChainSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const arrowR = (x: number, y: number, c: string) =>
    `<polygon points="${x},${y} ${x - 7},${y - 3.5} ${x - 7},${y + 3.5}" fill="${c}"></polygon>`
  const arrowD = (x: number, y: number, c: string) =>
    `<polygon points="${x},${y} ${x - 3.5},${y - 7} ${x + 3.5},${y - 7}" fill="${c}"></polygon>`
  const dot = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="2.5" fill="${ink}"></circle>`
  const wire = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ink}" stroke-width="1.4"></line>`
  let s = ''
  s += `<svg viewBox="0 0 720 330" role="img" aria-label="The 4-bit synchronous binary counter built from T flip-flops: one count-pulse rail clocks A0 through A3; T of A0 is tied to logic 1, T of A1 is the wire A0, T of A2 comes from a 2-input AND of A1 and A0, and T of A3 from a 3-input AND of A2, A1 and A0 — the AND ladder is the carry chain.">`
  s += `<text x="360" y="22" text-anchor="middle" ${font} font-size="12.5" fill="${ink}" ${halo}>the 4-bit T-carry chain — the AND ladder is the carry made visible</text>`
  // the count-pulse rail and its four drops
  s += `<line x1="64" y1="52" x2="696" y2="52" stroke="${accent}" stroke-width="1.8"></line>`
  s += `<text x="64" y="44" ${font} font-size="11" fill="${muted}" ${halo}>count pulse</text>`
  for (const x of [108, 278, 448, 618]) {
    s += `<line x1="${x}" y1="52" x2="${x}" y2="78" stroke="${accent}" stroke-width="1.6"></line>`
    s += arrowD(x, 84, accent)
  }
  // four T flip-flop boxes, A0 left to A3 right, with T and Q pin marks
  const subs = ['0', '1', '2', '3']
  ;[70, 240, 410, 580].forEach((bx, i) => {
    s += `<rect x="${bx}" y="84" width="76" height="64" rx="6" fill="${accent}" fill-opacity="0.07" stroke="${ink}" stroke-width="1.6"></rect>`
    s += `<text x="${bx + 38}" y="108" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="${ink}">A<tspan dy="3" font-size="10">${subs[i]}</tspan></text>`
    s += `<text x="${bx + 12}" y="134" text-anchor="middle" ${font} font-size="9.5" fill="${muted}">T</text>`
    s += `<text x="${bx + 64}" y="134" text-anchor="middle" ${font} font-size="9.5" fill="${muted}">Q</text>`
  })
  // T of A0 tied to logic 1 — the unit bit toggles on every pulse
  s += `<text x="16" y="134" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>1</text>`
  s += wire(28, 130, 70, 130) + arrowR(70, 130, ink)
  s += `<text x="24" y="156" ${font} font-size="10.5" fill="${ink}" ${halo}>T<tspan dy="3" font-size="8">A0</tspan><tspan dy="-3"> = 1</tspan></text>`
  // A0's output: the direct wire to T of A1, tapped by a junction dot below
  s += wire(146, 130, 240, 130) + arrowR(240, 130, ink) + dot(158, 130)
  s += `<text x="193" y="154" text-anchor="middle" ${font} font-size="10.5" fill="${ink}" ${halo}>T<tspan dy="3" font-size="8">A1</tspan><tspan dy="-3"> = A</tspan><tspan dy="3" font-size="8">0</tspan></text>`
  // A1's output: stub, tap, one branch to each AND
  s += wire(316, 130, 328, 130) + dot(328, 130)
  s += wire(328, 130, 328, 258) + dot(328, 215)
  s += wire(328, 215, 340, 215) + arrowR(340, 215, ink)
  s += wire(328, 258, 490, 258) + wire(490, 258, 490, 218) + wire(490, 218, 510, 218) + arrowR(510, 218, ink)
  // A2's output: stub, tap, down to the top input of the 3-input AND
  s += wire(486, 130, 498, 130) + dot(498, 130)
  s += wire(498, 130, 498, 206) + wire(498, 206, 510, 206) + arrowR(510, 206, ink)
  // A3's output: the top bit of the count
  s += wire(656, 130, 696, 130) + arrowR(696, 130, ink)
  s += `<text x="676" y="122" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>A<tspan dy="3" font-size="8">3</tspan></text>`
  // A0's ladder branch: down, one leg into each AND
  s += wire(158, 130, 158, 290) + dot(158, 233)
  s += wire(158, 233, 340, 233) + arrowR(340, 233, ink)
  s += wire(158, 290, 504, 290) + wire(504, 290, 504, 230) + wire(504, 230, 510, 230) + arrowR(510, 230, ink)
  // the 2-input AND: T_A2 = A1A0
  s += `<path d="M340,206 L376,206 A18,18 0 0 1 376,242 L340,242 Z" fill="${accent2}" fill-opacity="0.08" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<text x="360" y="228" text-anchor="middle" ${font} font-size="9.5" fill="${ink}" ${halo}>A<tspan dy="3" font-size="7.5">1</tspan><tspan dy="-3">A</tspan><tspan dy="3" font-size="7.5">0</tspan></text>`
  s += wire(394, 224, 394, 130) + wire(394, 130, 410, 130) + arrowR(410, 130, ink)
  s += `<text x="400" y="168" ${font} font-size="10.5" fill="${ink}" ${halo}>T<tspan dy="3" font-size="8">A2</tspan><tspan dy="-3"> = A</tspan><tspan dy="3" font-size="8">1</tspan><tspan dy="-3">A</tspan><tspan dy="3" font-size="8">0</tspan></text>`
  // the 3-input AND: T_A3 = A2A1A0
  s += `<path d="M510,196 L546,196 A22,22 0 0 1 546,240 L510,240 Z" fill="${accent2}" fill-opacity="0.08" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<text x="540" y="222" text-anchor="middle" ${font} font-size="9.5" fill="${ink}" ${halo}>A<tspan dy="3" font-size="7.5">2</tspan><tspan dy="-3">A</tspan><tspan dy="3" font-size="7.5">1</tspan><tspan dy="-3">A</tspan><tspan dy="3" font-size="7.5">0</tspan></text>`
  s += wire(568, 218, 568, 130) + wire(568, 130, 580, 130) + arrowR(580, 130, ink)
  s += `<text x="576" y="168" ${font} font-size="10.5" fill="${ink}" ${halo}>T<tspan dy="3" font-size="8">A3</tspan><tspan dy="-3"> = A</tspan><tspan dy="3" font-size="8">2</tspan><tspan dy="-3">A</tspan><tspan dy="3" font-size="8">1</tspan><tspan dy="-3">A</tspan><tspan dy="3" font-size="8">0</tspan></text>`
  s += `<text x="360" y="314" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>each AND watches all lower bits — A0 toggles on every pulse, the carry climbs the ladder</text>`
  s += `</svg>`
  return s
}

// The flagship wiring panel: three JK boxes Q2/Q1/Q0 on one count-pulse rail;
// four violet 2-input ANDs and two green direct wires deliver the six input
// functions, every input tapped from a Q or Q′ rail — zero external inverters.
export function dld64JkPanelSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const arrowL = (x: number, y: number, c: string) =>
    `<polygon points="${x},${y} ${x + 7},${y - 3.5} ${x + 7},${y + 3.5}" fill="${c}"></polygon>`
  const arrowR = (x: number, y: number, c: string) =>
    `<polygon points="${x},${y} ${x - 7},${y - 3.5} ${x - 7},${y + 3.5}" fill="${c}"></polygon>`
  const dot = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="2.5" fill="${ink}"></circle>`
  const wire = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ink}" stroke-width="1.4"></line>`
  const t2 = (t: string) => `<tspan dy="3" font-size="8">${t}</tspan>`
  const tm = (t: string) => `<tspan dy="-3">${t}</tspan>`
  let s = ''
  s += `<svg viewBox="0 0 760 482" role="img" aria-label="Wiring panel of the reflected-Gray counter: three JK flip-flops Q2, Q1, Q0 share one count-pulse rail; the input functions J2 = Q1Q0, K2 = Q1′Q0′, J1 = Q0, K1 = Q1Q0′, J0 = Q2′ and K0 = Q2Q1 are delivered by four 2-input AND gates and two direct wires, every input tapped from a flip-flop output or its complement — no external inverters.">`
  s += `<text x="380" y="23" text-anchor="middle" ${font} font-size="12.5" fill="${ink}" ${halo}>the flagship wiring panel — six input functions, zero inverters</text>`
  // the shared count-pulse rail on the left
  s += `<line x1="120" y1="64" x2="120" y2="400" stroke="${accent}" stroke-width="1.8"></line>`
  for (const y of [100, 224, 348]) {
    s += `<line x1="120" y1="${y}" x2="163" y2="${y}" stroke="${accent}" stroke-width="1.6"></line>`
    s += arrowR(170, y, accent)
  }
  s += `<text x="120" y="424" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>count pulse</text>`
  // three JK boxes: pins Q, Q′, J, K on the right edge
  const ffs = [
    { y0: 52, sub: '2' },
    { y0: 176, sub: '1' },
    { y0: 300, sub: '0' },
  ]
  for (const ff of ffs) {
    s += `<rect x="170" y="${ff.y0}" width="140" height="96" rx="6" fill="${accent}" fill-opacity="0.07" stroke="${ink}" stroke-width="1.6"></rect>`
    s += `<text x="240" y="${ff.y0 + 50}" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="${ink}">Q<tspan dy="3" font-size="10">${ff.sub}</tspan></text>`
    s += `<text x="298" y="${ff.y0 + 26}" text-anchor="end" ${font} font-size="10" fill="${ink}" ${halo}>Q</text>`
    s += `<text x="298" y="${ff.y0 + 46}" text-anchor="end" ${font} font-size="10" fill="${ink}" ${halo}>Q′</text>`
    s += `<text x="298" y="${ff.y0 + 68}" text-anchor="end" ${font} font-size="10" fill="${ink}" ${halo}>J</text>`
    s += `<text x="298" y="${ff.y0 + 86}" text-anchor="end" ${font} font-size="10" fill="${ink}" ${halo}>K</text>`
  }
  // six vertical source rails: Q2, Q2′, Q1, Q1′, Q0, Q0′
  const rails = [
    { x: 596, sub: '2', prime: false },
    { x: 622, sub: '2', prime: true },
    { x: 648, sub: '1', prime: false },
    { x: 672, sub: '1', prime: true },
    { x: 696, sub: '0', prime: false },
    { x: 726, sub: '0', prime: true },
  ]
  for (const r of rails) {
    s += `<line x1="${r.x}" y1="60" x2="${r.x}" y2="426" stroke="${muted}" stroke-width="1.3"></line>`
    s += `<text x="${r.x}" y="54" text-anchor="middle" ${font} font-size="9.5" fill="${ink}" ${halo}>Q<tspan dy="3" font-size="7.5">${r.sub}</tspan>${r.prime ? `<tspan dy="-3">′</tspan>` : ''}</text>`
  }
  // Q and Q′ stubs from the boxes out to their rails
  s += wire(310, 74, 596, 74) + dot(596, 74)
  s += wire(310, 94, 622, 94) + dot(622, 94)
  s += wire(310, 198, 648, 198) + dot(648, 198)
  s += wire(310, 218, 672, 218) + dot(672, 218)
  s += wire(310, 322, 696, 322) + dot(696, 322)
  s += wire(310, 342, 726, 342) + dot(726, 342)
  // six function chips: violet = one 2-input AND, green = direct wire
  const chips = [
    {
      y: 103, and: true,
      txt: `J${t2('2')}${tm(' = Q')}${t2('1')}${tm('·Q')}${t2('0')}`,
      feed: [[420, 116], [310, 116]],
      inputs: [[110, 648], [122, 696]],
    },
    {
      y: 145, and: true,
      txt: `K${t2('2')}${tm(' = Q')}${t2('1')}${tm('′·Q')}${t2('0')}${tm('′')}`,
      feed: [[420, 158], [404, 158], [404, 134], [310, 134]],
      inputs: [[152, 672], [164, 726]],
    },
    {
      y: 227, and: false,
      txt: `J${t2('1')}${tm(' = Q')}${t2('0')}`,
      feed: [[420, 240], [310, 240]],
      inputs: [[240, 696]],
    },
    {
      y: 269, and: true,
      txt: `K${t2('1')}${tm(' = Q')}${t2('1')}${tm('·Q')}${t2('0')}${tm('′')}`,
      feed: [[420, 282], [404, 282], [404, 258], [310, 258]],
      inputs: [[276, 648], [288, 726]],
    },
    {
      y: 351, and: false,
      txt: `J${t2('0')}${tm(' = Q')}${t2('2')}${tm('′')}`,
      feed: [[420, 364], [310, 364]],
      inputs: [[364, 622]],
    },
    {
      y: 393, and: true,
      txt: `K${t2('0')}${tm(' = Q')}${t2('2')}${tm('·Q')}${t2('1')}`,
      feed: [[420, 406], [404, 406], [404, 382], [310, 382]],
      inputs: [[400, 596], [412, 648]],
    },
  ]
  for (const c of chips) {
    const col = c.and ? accent2 : success
    s += `<rect x="420" y="${c.y}" width="128" height="26" rx="7" fill="${col}" fill-opacity="0.1" stroke="${col}" stroke-width="1.4"></rect>`
    s += `<text x="484" y="${c.y + 17.5}" text-anchor="middle" ${font} font-size="10.5" fill="${ink}" ${halo}>${c.txt}</text>`
    for (let i = 0; i < c.feed.length - 1; i++)
      s += wire(c.feed[i][0], c.feed[i][1], c.feed[i + 1][0], c.feed[i + 1][1])
    const end = c.feed[c.feed.length - 1]
    s += arrowL(end[0], end[1], ink)
    for (const inp of c.inputs) {
      s += wire(548, inp[0], inp[1], inp[0])
      s += dot(inp[1], inp[0])
    }
  }
  s += `<text x="380" y="446" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>violet = one 2-input AND · green = direct wire (no gate)</text>`
  s += `<text x="380" y="464" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>census: 4 ANDs + 2 wires = 10 literals · every input a raw flip-flop output or its complement — zero external inverters</text>`
  s += `</svg>`
  return s
}

// The D-route wiring panel: the same Gray cycle in D flip-flops —
// D2 = Q2Q1+Q2Q0+Q1Q0 and D0 = Q1′Q0+Q2′Q1+Q2′Q0′ as AND-OR networks,
// D1 = Q0 a single wire: the 13-literal bill against the JK's 10.
export function dld64DRouteSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const arrowL = (x: number, y: number, c: string) =>
    `<polygon points="${x},${y} ${x + 7},${y - 3.5} ${x + 7},${y + 3.5}" fill="${c}"></polygon>`
  const arrowR = (x: number, y: number, c: string) =>
    `<polygon points="${x},${y} ${x - 7},${y - 3.5} ${x - 7},${y + 3.5}" fill="${c}"></polygon>`
  const dot = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="2.5" fill="${ink}"></circle>`
  const wire = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ink}" stroke-width="1.4"></line>`
  const t2 = (t: string) => `<tspan dy="3" font-size="8">${t}</tspan>`
  const tm = (t: string) => `<tspan dy="-3">${t}</tspan>`
  let s = ''
  s += `<svg viewBox="0 0 760 482" role="img" aria-label="Wiring panel of the D-route design: three D flip-flops Q2, Q1, Q0 driven by D2 = Q2Q1 + Q2Q0 + Q1Q0, D1 = Q0 and D0 = Q1′Q0 + Q2′Q1 + Q2′Q0′ — thirteen literals against the JK route's ten.">`
  s += `<text x="380" y="23" text-anchor="middle" ${font} font-size="12.5" fill="${ink}" ${halo}>the D-route wiring panel — the same cycle at a thirteen-literal price</text>`
  // the shared count-pulse rail on the left
  s += `<line x1="120" y1="64" x2="120" y2="400" stroke="${accent}" stroke-width="1.8"></line>`
  for (const y of [100, 224, 348]) {
    s += `<line x1="120" y1="${y}" x2="163" y2="${y}" stroke="${accent}" stroke-width="1.6"></line>`
    s += arrowR(170, y, accent)
  }
  s += `<text x="120" y="424" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>count pulse</text>`
  // three D boxes: pins Q, Q′, D on the right edge
  const ffs = [
    { y0: 52, sub: '2' },
    { y0: 176, sub: '1' },
    { y0: 300, sub: '0' },
  ]
  for (const ff of ffs) {
    s += `<rect x="170" y="${ff.y0}" width="140" height="96" rx="6" fill="${accent}" fill-opacity="0.07" stroke="${ink}" stroke-width="1.6"></rect>`
    s += `<text x="240" y="${ff.y0 + 50}" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="${ink}">Q<tspan dy="3" font-size="10">${ff.sub}</tspan></text>`
    s += `<text x="298" y="${ff.y0 + 26}" text-anchor="end" ${font} font-size="10" fill="${ink}" ${halo}>Q</text>`
    s += `<text x="298" y="${ff.y0 + 46}" text-anchor="end" ${font} font-size="10" fill="${ink}" ${halo}>Q′</text>`
    s += `<text x="298" y="${ff.y0 + 76}" text-anchor="end" ${font} font-size="10" fill="${ink}" ${halo}>D</text>`
  }
  // six vertical source rails: Q2, Q2′, Q1, Q1′, Q0, Q0′
  const rails = [
    { x: 596, sub: '2', prime: false },
    { x: 622, sub: '2', prime: true },
    { x: 648, sub: '1', prime: false },
    { x: 672, sub: '1', prime: true },
    { x: 696, sub: '0', prime: false },
    { x: 726, sub: '0', prime: true },
  ]
  for (const r of rails) {
    s += `<line x1="${r.x}" y1="60" x2="${r.x}" y2="426" stroke="${muted}" stroke-width="1.3"></line>`
    s += `<text x="${r.x}" y="54" text-anchor="middle" ${font} font-size="9.5" fill="${ink}" ${halo}>Q<tspan dy="3" font-size="7.5">${r.sub}</tspan>${r.prime ? `<tspan dy="-3">′</tspan>` : ''}</text>`
  }
  // Q and Q′ stubs out to the rails
  s += wire(310, 74, 596, 74) + dot(596, 74)
  s += wire(310, 94, 622, 94) + dot(622, 94)
  s += wire(310, 198, 648, 198) + dot(648, 198)
  s += wire(310, 218, 672, 218) + dot(672, 218)
  s += wire(310, 322, 696, 322) + dot(696, 322)
  s += wire(310, 342, 726, 342) + dot(726, 342)
  // three D-input chips: violet = AND-OR network, green = direct wire
  const chips = [
    {
      y: 109, h: 30, and: true,
      txt: `D${t2('2')}${tm(' = Q')}${t2('2')}${tm('Q')}${t2('1')}${tm('+Q')}${t2('2')}${tm('Q')}${t2('0')}${tm('+Q')}${t2('1')}${tm('Q')}${t2('0')}`,
      feedY: 124,
      inputs: [[116, 596], [124, 648], [132, 696]],
    },
    {
      y: 237, h: 22, and: false,
      txt: `D${t2('1')}${tm(' = Q')}${t2('0')}`,
      feedY: 248,
      inputs: [[248, 696]],
    },
    {
      y: 349, h: 46, and: true,
      txt: `D${t2('0')}${tm(' = Q')}${t2('1')}${tm('′Q')}${t2('0')}${tm('+Q')}${t2('2')}${tm('′Q')}${t2('1')}${tm('+Q')}${t2('2')}${tm('′Q')}${t2('0')}${tm('′')}`,
      feedY: 372,
      inputs: [[356, 672], [364, 696], [372, 622], [380, 648], [388, 726]],
    },
  ]
  for (const c of chips) {
    const col = c.and ? accent2 : success
    s += `<rect x="420" y="${c.y}" width="160" height="${c.h}" rx="7" fill="${col}" fill-opacity="0.1" stroke="${col}" stroke-width="1.4"></rect>`
    s += `<text x="500" y="${c.y + c.h / 2 + 4}" text-anchor="middle" ${font} font-size="10" fill="${ink}" ${halo}>${c.txt}</text>`
    s += wire(420, c.feedY, 310, c.feedY)
    s += arrowL(310, c.feedY, ink)
    for (const inp of c.inputs) {
      s += wire(580, inp[0], inp[1], inp[0])
      s += dot(inp[1], inp[0])
    }
  }
  s += `<text x="380" y="446" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>violet = three 2-input ANDs into one 3-input OR · green = direct wire (no gate)</text>`
  s += `<text x="380" y="464" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>the honest bill: 6 + 1 + 6 = 13 literals against the JK route′s 10 — the don′t-care dividend</text>`
  s += `</svg>`
  return s
}

export const blocks64c: Block[] = [
  { kind: 'heading', text: 'The mod-N census: sizing the register, booking the ledger' },
  { kind: 'para', text: "Section 5 closed with two price tags on one machine — 10 literals in JK, 13 in D — and behind both sat the same purchase: three flip-flops, bought because six states demanded them. That purchase is the first cost question of every counter design, and it is asked in powers of two. A register of $m$ flip-flops owns exactly $2^m$ distinct codes — 1.6's storage register, no more and no less — so a cycle of $N$ states can live on it only when $2^m \\ge N$, and the smallest $m$ that qualifies is the ceiling $m = \\lceil \\log_2 N \\rceil$ of step 4. A mod-5 counter cannot squeeze onto two flip-flops, because $2^2 = 4 < 5$: the fifth state would be homeless, and a register cannot hold a state it has no code for. A mod-9 counter cannot squeeze onto three, because $2^3 = 8 < 9$. The engine pinned the census on four lines — $5 \\to 3$, $6 \\to 3$, $9 \\to 4$, $16 \\to 4$ — and the last line repays a second look: mod-16 is the only one of the four where nothing is left over, sixteen states on sixteen codes, a register in full employment. It is no accident that this is also the binary canon." },
  { kind: 'formula', name: 'The mod-N flip-flop census', latex: 'm = \\lceil \\log_2 N \\rceil', note: "The smallest register owning $2^m \\ge N$ codes. Engine-pinned lines: $5 \\to 3$, $6 \\to 3$, $9 \\to 4$, $16 \\to 4$ — with the BCD decade's $10 \\to 4$ beside them." },
  { kind: 'table', caption: 'The mod-N census with its unused-state ledger: every line but the last leaves spare codes, and every spare code is a next state the covers will choose in the dark.', head: ['Counter', 'States $N$', 'Flip-flops $m$', 'Codes owned $2^m$', 'Spare codes $2^m - N$'], rows: [
    ['mod-5', '5', '3', '8', '3'],
    ['mod-6 — the Gray flagship', '6', '3', '8', '2 — the codes 010 and 101'],
    ['mod-9', '9', '4', '16', '7'],
    ['BCD decade', '10', '4', '16', '6 — the codes 1010 through 1111'],
    ['mod-16 binary — the canon', '16', '4', '16', '0 — the ledger is empty'],
  ] },
  { kind: 'para', text: "The rightmost column is the **unused-state ledger**, and section 4 has already taught you to read it as credit rather than as zeros. A spare code is a row the state table never mentions — yet the moment a map spends it as a don't-care, the shipped cover silently assigns it a successor. Our flagship's ledger held exactly two entries, 010 and 101, and you know their fates by heart: the chosen cover sent them to 001 and 111, one pulse each, so all 8 codes step into the cycle — self-starting and self-correcting, with no closed invalid loop anywhere in the code space. A mod-9 counter's ledger holds seven such entries, a decade's six: the bigger the ledger, the richer the maps and the longer the audit, and both grow together, code for code. Read the two columns as one decision — $m$ is the purchase order, and $2^m - N$ is the maintenance contract that comes with it." },
  { kind: 'callout', tone: 'insight', title: "Two don't-care accounts, one audit", text: "The X's on a counter's maps are paid from two different banks. The excitation law pays one X per bit per transition — the JK family's standing offer, eighteen X's across our six cycle rows. The state count pays the rest: each unused code donates a pure-X row, twelve more for our flagship's two spares. Thirty X's bought the 10-literal cover, and the audit is the receipt for both accounts at once. And when $N = 2^m$ — the canon's census line — the second bank is closed: the binary counter's T law was forced on every one of its 16 transitions, with no spare codes to spend and none to chase." },
  { kind: 'para', text: "Follow the census to its one fully employed line and you are back at the canon of section 2 — the 4-bit binary counter, sixteen states, sixteen codes, ledger empty. With nothing to spend and nothing to audit, the design was forced everywhere, and the T law settled it: $T_{A_0} = 1$, $T_{A_1} = A_0$, $T_{A_2} = A_1A_0$, $T_{A_3} = A_2A_1A_0$. The diagram below is that law wired. The unit bit's toggle input is tied to logic 1, so it dances on every pulse; bit 1's input is a single wire from $A_0$; bit 2's input is one 2-input AND; bit 3's is one 3-input AND. The AND ladder is the carry chain made visible, each gate reporting that a carry has climbed through all the bits below it — $0+1+2+3$ is six literals and two gates, and a quiet lesson about width besides: the widest AND in a 16-bit machine would watch fifteen inputs, which is why very wide synchronous counters are built in stages." },
  { kind: 'figure', caption: "The 4-bit T-carry chain — the census's one fully employed line, wired. A single count-pulse rail clocks $A_0$ through $A_3$; $T_{A_0}$ is tied to logic 1, $T_{A_1}$ is the wire $A_0$, and the AND ladder delivers $T_{A_2} = A_1A_0$ and $T_{A_3} = A_2A_1A_0$. Each AND reports that a carry has climbed through all the bits below it.", svg: dld64TChainSvg() },
  { kind: 'para', text: "One census line deserves a name of its own, because it is the classic counter whose cycle is not a power of two: the **BCD counter** — the decade — the machine that counts decimal digits in binary costume. It walks $0000 \\to 0001 \\to \\cdots \\to 1001$ and wraps to $0000$: ten states, so $8 < 10 \\le 16$ forces $m = 4$ flip-flops, and the ledger reads $16 - 10 = 6$ unused codes, 1010 through 1111. Decades earn their keep wherever a machine must talk to a human in decimal — a display digit wants 0 through 9, not 0 through 15 — so every clock face, every meter and every pocket calculator owns a row of them. The decade is also the standard specimen for exactly the craft this lesson has drilled: a small ledger, a forced excitation table, and a six-entry audit. Chapter 7 builds it in timing-diagram costume; we census it here — $10 \\to 4$, with 6 unused — and design it there." },
  { kind: 'para', text: "Which leaves the question this lesson has deliberately left open, and honesty demands that the deferral be explicit. Every machine designed here is **synchronous**: one count-pulse rail drives every flip-flop's clock directly, all bits move on the same edge, and the input functions are the whole truth about behaviour. There is another family. Let the count **ripple**: clock bit $k$ from the output of bit $k-1$, and the AND ladder vanishes — a ripple counter is cheaper than its synchronous twin, wire for wire. But the bits settle in cascade: a ripple register leaving 0111 momentarily reads 0110, then 0100, then 0000, before arriving at 1000 — transient codes that a fast reader can catch between the cracks. The two families walk the same state sequence in the end; what differs is timing — when each bit settles, how fast the register may be pulsed, what a mid-flight reader sees. That is a timing question, not a logic question, and it belongs to chapter 7's timing diagrams; we flag it here so the deferral reads as a decision, not an omission. The eight-step procedure builds the synchronous machine, and it is the right default: predictable, analyzable, and the one the audit can vouch for." },
  { kind: 'terms', items: [
    { term: 'BCD (decade) counter', def: 'a mod-10 counter that walks the codes $0000$ through $1001$ and wraps to $0000$; ten states on four flip-flops leave six unused codes — the classic census line whose cycle is not a power of two.' },
    { term: 'Synchronous counter', def: 'a counter whose every flip-flop shares the one count-pulse rail, so all bits change on the same clock edge — the discipline the eight-step procedure produces.' },
    { term: 'Ripple (asynchronous) counter', def: 'a counter in which bit $k$ is clocked by the output of bit $k-1$: no AND ladder, but the count settles in cascade through transient codes — the timing comparison chapter 7 owes us.' },
  ] },
  { kind: 'heading', text: 'The craft cycle, closed' },
  { kind: 'para', text: "This lesson ran the full procedure twice on one machine, and the arrow deserves one slow pass before the chapter lets it go. It began with a specification that was already a state diagram — for a counter, the count sequence is the specification and the states are the outputs, so there were no edge labels to invent and no output equations to write. The state table was the sequence read downward, and 6.3's reduction machinery stood down: a counter's states are its terminals, all six observable, all six successors distinct — no two rows offer 6.3's identical-behaviour merger. The assignment was dictated by the Gray codes; had it been free, 6.3's pricing table — 15, 10 and 13 literals on the same behaviour — was the instrument. Then the two organs that make the design sequential: the flip-flop census, $m = \\lceil \\log_2 6 \\rceil = 3$, with a genuine type choice at the till; and the excitation table, the characteristic table read backwards, filled row by row until all 18 (state, bit) pairs had spoken and the two spare codes had paid their twelve X's. From there the work turned combinational again — six maps under 3.4's don't-care discipline, ten literals, four 2-input ANDs and two wires — and the audit turned analysis forwards on our own finished product." },
  { kind: 'table', caption: 'The craft cycle as this lesson walked it — each step, its instrument, and the witness the flagship left behind.', head: ['Step', 'Instrument', 'The flagship’s witness'], rows: [
    ['Specification → diagram', 'the count sequence is the spec', 'the six-code ring, one bit flipped per edge'],
    ['State table', 'no reduction applies — the states are the outputs', 'six rows, six distinct successors'],
    ['Codes and census', '$m = \\lceil \\log_2 N \\rceil$', '3 JK flip-flops; 2 spare codes — 010 and 101'],
    ['Excitation table', 'the characteristic table, read backwards', "18 forced entries, 30 X's in 48 cells"],
    ['Maps → functions', "Karnaugh maps, 3.4's don't-care discipline", "$J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $J_1 = Q_0$, $K_1 = Q_1Q_0'$, $J_0 = Q_2'$, $K_0 = Q_2Q_1$"],
    ['Diagram', 'gates, wires, one clock rail', '4 ANDs + 2 wires = 10 literals, zero inverters'],
    ['Unused-state audit', 'analysis run forwards on the product', '$010 \\to 001$, $101 \\to 111$ — all 8 codes home in one pulse'],
  ] },
  { kind: 'para', text: "Run twice, the cycle also priced its own freedoms, and the panels are where the price shows. The JK route cost 10 literals — $2+2+1+2+1+2$ across its six functions, four ANDs and two wires, zero external inverters, with every complement taken from a flip-flop's own output pin. The D route cost 13 on the identical cycle — $6 + 1 + 6$ — and the three-literal gap is not a mystery but a bill: the cash value of the excitation don't-cares, paid to the JK family and denied to the D, whose law forces the full next state on every row. The same lever had a rhyme in 6.3, where the coding alone moved one machine between 15, 10 and 13 literals; here the flip-flop type moves one cycle between 10 and 13. Two design freedoms — how the states are named, and which flip-flop family is wired — and both are priced on maps, in literals, before any hardware is bought. Price the JK panel the way 2.4's gate census and 5.5's package census taught: one quad two-input AND package holds the entire excitation logic of a six-state counter." },
  { kind: 'figure', caption: "The step-7 deliverable, wired: three JK flip-flops on one count-pulse rail, four violet 2-input ANDs delivering $J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $K_1 = Q_1Q_0'$ and $K_0 = Q_2Q_1$, and two green direct wires delivering $J_1 = Q_0$ and $J_0 = Q_2'$. Every input is a raw flip-flop output or its complement — zero external inverters.", svg: dld64JkPanelSvg() },
  { kind: 'para', text: "And the D route is nobody's consolation prize. When the specification arrives as state equations, its excitation table is a copy — $D_i = Q_i(t+1)$ verbatim — and the design collapses to two moves: write each next-state function, then minimize. When the machine is shift-register-like, the D route is the natural dialect — our own $D_1 = Q_0$ is a shift, one bit sliding into the next per pulse — and chapter 7's register family is designed almost entirely this way, with the memory unit beyond it speaking D natively. The craft judgement underneath both cases: price the don't-cares before choosing the flip-flop. A rich excitation table pays for itself in literals; a poor one makes the choice for you." },
  { kind: 'figure', caption: "The D-route wiring panel: the same Gray cycle in D flip-flops — $D_2 = Q_2Q_1 + Q_2Q_0 + Q_1Q_0$ and $D_0 = Q_1'Q_0 + Q_2'Q_1 + Q_2'Q_0'$ as three-term AND-OR networks, $D_1 = Q_0$ a single wire. The honest bill: $6 + 1 + 6 = 13$ literals against the JK panel's 10.", svg: dld64DRouteSvg() },
  { kind: 'para', text: "Chapter 7 gathers what this chapter built into working organs. The storage register of 1.6 grows a family: shift registers walking bits along the row, ripple and synchronous counters wearing the T law in timing-diagram costume — where the deferred question of the ripple family finally gets its hearing — registers with mode control that can load what they count, BCD decades, and the memory unit that scales the same ideas by the thousand. Computer Organization and Architecture fetches every instruction with one of them: the program counter is the binary canon widened, its AND ladder the incrementer, its load path the jump. The exercises below close on exactly that machine." },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens: counters are repeat marks', text: "The Digital Logic section of the examination returns to counters in four costumes. (1) The census ask — how many flip-flops for a mod-$N$ counter — is a thirty-second mark: $m = \\lceil \\log_2 N \\rceil$, the spare count $2^m - N$, and the pinned lines $5 \\to 3$, $6 \\to 3$, $9 \\to 4$, $16 \\to 4$, with the BCD decade at $10 \\to 4$ leaving 6 unused. (2) The design ask — build a mod-$N$ counter in JK, T or D flip-flops — wants the eight steps with the excitation table visible; the marks live in the table and the maps, never in a remembered answer. (3) The audit ask — is the counter self-correcting? — wants every unused code chased home, and the favourite trap is the cover that closes the spares into each other, our $010 \\to 101 \\to 010$ witness. (4) The timing ask — ripple versus synchronous, transient codes, maximum counting speed — is chapter 7's costume; study it there, but expect its spirit here." },
  { kind: 'para', text: "The chapter's arc closes on this lesson. 6.1 built the bit-storage cell and taught it to trigger; 6.2 ran machines forwards — tables, diagrams, equations, the audit; 6.3 found the levers that shrink a machine before it is built; and this lesson ran the whole arrow backwards, from a sentence about a count to a shipped, audited circuit. Behind it stand the memoryless chapters — the minterms of 2.3, the map readings of 3.2, the don't-cares of 3.4, the procedure of 4.1, the logic-as-memory of 5.4 — every one re-employed here with time added. Ahead stand registers, the memory unit, and machines that count instructions. And the whole procedure compresses to one line worth saying aloud: specification → table → excitation → maps → diagram → audit. Design is analysis run backwards; the audit is what makes it honest." },
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'A counter must walk a cycle of 9 states. What does the flip-flop census demand?',
      options: [
        '4 flip-flops — $2^3 = 8 < 9 \\le 16 = 2^4$, so the ceiling lands on four',
        '3 flip-flops — nine states nearly fit the eight codes three flip-flops offer',
        '9 flip-flops — binary coding spends one flip-flop per state',
        '4 with JK, but 5 with D — the D route pays a flip-flop for its higher literal bill',
        '5 flip-flops — four to hold the count and a fifth to force the wrap at nine',
      ],
      answer: 0,
      explain: "Correct: $m$ flip-flops own $2^m$ codes, so nine states demand the smallest $m$ with $2^m \\ge 9$ — and $2^3 = 8$ falls one code short, so $m = 4$: the census line $9 \\to 4$, pinned beside $5 \\to 3$, $6 \\to 3$ and $16 \\to 4$. Option 1 is the near miss — eight codes cannot name nine states; the ninth would be homeless, and a register cannot hold a state it has no code for. Option 2 is unary thinking: binary coding shares flip-flops across states, which is the census's whole point — sixteen states live on four. Option 3 confuses literals with flip-flops — the 13-versus-10 bill prices a design's wiring, never its register, and both routes use exactly $m$ flip-flops. Option 4 invents a wrap-around flip-flop — the wrap at nine is enforced by the input functions on the existing bits, exactly what the excitation maps did for the Gray ring.",
    },
    {
      q: 'A BCD decade counter walks $0000$ through $1001$ and wraps to $0000$. What does its unused-state ledger read, and what is the status of the entries?',
      options: [
        'Zero unused codes — the decade employs all sixteen codes of its four flip-flops',
        'Six unused codes — mandatory states the excitation table must force to $0000$',
        'Four unused codes — one per flip-flop not fully used',
        'Ten unused codes — one per decimal digit counted',
        "Six unused codes — don't-cares on the maps, then successors the shipped covers assign silently and the audit must chase home",
      ],
      answer: 4,
      explain: "Correct: ten states on four flip-flops — $8 < 10 \\le 16$ — leave $16 - 10 = 6$ unused codes, 1010 through 1111. On the maps they are don't-cares exactly like our flagship's 010 and 101; but a spent don't-care is a successor chosen in the dark, and the audit must chase all six codes home before the decade ships. Option 0 describes the mod-16 binary counter — the one census line with full employment and an empty ledger, not the decade. Option 1 has the count but the wrong status: forcing the spares to $0000$ is one possible spending of the don't-cares, a design choice among others — not a requirement of the excitation table. Option 2 mistakes the flip-flop count for the spare count — four is $m$, the register width. Option 3 transposes the two numbers of the line — ten is the state count $N$, six the spare count $2^m - N$ — a transposition the examination loves to test.",
    },
    {
      q: 'In the 4-bit binary canon, the toggle input of the most significant bit must be:',
      options: [
        'the constant 1 — every bit of a binary counter toggles on every pulse',
        '$A_2$ alone — the carry into bit 3 needs only the neighbouring bit',
        '$A_2A_1A_0$ — bit 3 toggles exactly when ALL three lower bits are 1',
        '$A_2 + A_1 + A_0$ — any lower 1 hands a carry upward',
        '$A_2 \\oplus A_1 \\oplus A_0$ — the parity of the lower bits',
      ],
      answer: 2,
      explain: "Correct: the T law $T_{A_k} = A_{k-1}A_{k-2}\\cdots A_1A_0$ — bit $k$ toggles exactly when every lower bit is 1, because adding 1 flips bit $k$ only when the carry has climbed through the whole tail of 1s below it; engine-verified on 16 of 16 transitions, and for bit 3 the product is $A_2A_1A_0$. Option 0 states the law of the unit bit alone, $T_{A_0} = 1$ — the only bit that toggles unconditionally. Option 1 copies the bit-1 pattern one level up and forgets that the carry must climb through ALL lower bits: at the count 0100 the bit $A_2$ is 1, yet bit 3 must hold through $0100 \\to 0101$. Option 3 picks OR where the law is AND — OR fires far too eagerly, toggling bit 3 at every count that holds any lower 1. Option 4 substitutes parity: XOR is the T flip-flop's characteristic operator, $Q(t+1) = T \\oplus Q$, describing what toggling does once commanded — not the carry condition that commands it.",
    },
    {
      q: "The flagship's two unused codes were spent as don't-cares by the chosen cover. What does the shipped design actually do with them?",
      options: [
        'Trades them forever: $010 \\to 101$ and $101 \\to 010$, a closed invalid cycle no pulse can leave',
        'Holds them: no count pulse moves the machine off 010 or 101',
        'Sends them to $000$ and $110$ — the nearest ring states by code distance',
        'Sends them home in one pulse: $010 \\to 001$ and $101 \\to 111$, so all 8 codes step into the cycle',
        "Nothing — a don't-care has no successor until the master clear is pressed",
      ],
      answer: 3,
      explain: "Correct: substituting each spare code into the six pinned functions gives $010 \\to 001$ and $101 \\to 111$ — both re-enter the ring in one pulse — so with the six cycle states the census reads: all 8 codes step into the cycle within one pulse, self-starting and self-correcting. Option 0 is the lockout witness — a different cover that resolved the two don't-cares into each other would trap its machine in exactly that closed invalid 2-cycle forever; ours does not, which is what the audit earned. Option 1 invents a hold — the covers assign definite successors to every code, and holding is one possible spending that ours did not take. Option 2 offers plausible-looking but invented numbers — the audit is a computation (substitute and read off), never a guess from code distance. Option 4 confuses the belt with the braces — the master-clear direct input is the last-resort ritual, but the covers' own arithmetic already fixed the successors; the audit merely reads what was chosen in the dark.",
    },
    {
      q: 'The same Gray cycle costs 13 literals in D flip-flops and cost 10 in JK. What is the honest reading of the three-literal gap?',
      options: [
        'The D design must be wrong — both machines walk the same cycle, so the bills must match',
        "It is the cash value of the excitation don't-cares: the JK's X-cells buy cheaper covers, while the D — every row a forced value — pays full price",
        'The JK maps were misread — a better D cover would also reach 10',
        'No meaning at all — literal counts are a matter of style, not price',
        'The gap buys the D machine speed — three literals pay for a faster clock',
      ],
      answer: 1,
      explain: "Correct: the D law $Q(t+1) = D$ forces the full next-state value on every row — no X anywhere in its excitation table — so every D map covers its forced 1s at full price; the JK law frees one input per transition, thirty X's to the JK against six to the D, and those X's enlarged the JK groups into the 10-literal set. Both machines walk the identical cycle on 6 of 6 transitions and self-correct identically — equal behaviour, unequal price, the difference being precisely the don't-care dividend. Option 0 is backwards — equal behaviour with unequal bills is the lesson, not a contradiction; the price depends on the flip-flop family's freedom. Option 2 denies the pin: 13 and 10 are the honest minimal bills for the two routes. Option 3 dismisses the currency 2.4's gate census taught — literals are gates and wires, the realest price there is. Option 4 invents a timing claim — speed is a question of triggering and propagation, not of cover size.",
    },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'Run the mod-N census for four counters — mod-5, mod-6, mod-9 and mod-16. For each, give the flip-flop count and the unused-code count, and say which of the four owes no unused-state audit at all.',
        solution: [
          'Take the law: $m$ flip-flops own $2^m$ codes, so a cycle of $N$ states needs the smallest $m$ with $2^m \\ge N$ — that is $m = \\lceil \\log_2 N \\rceil$.',
          'So, mod-5: $2^2 = 4 < 5 \\le 8 = 2^3$, hence $m = 3$ — eight codes bought, five spent, three unused.',
          'Now, mod-6: $m = 3$ again ($4 < 6 \\le 8$), and the ledger reads $8 - 6 = 2$ unused codes — exactly our reflected-Gray flagship, whose spares were 010 and 101.',
          'Check mod-9: $2^3 = 8 < 9 \\le 16 = 2^4$, hence $m = 4$ — sixteen codes, seven unused; and mod-16: $m = 4$ with $16 = 2^4$, so every code is a state and the ledger is empty.',
          'Hence mod-16 alone owes no unused-state audit: no spare codes for the covers to spend, no next states chosen in the dark, nothing to redeem — the one census line where the register is fully employed.',
        ],
        answer: 'mod-5: 3 flip-flops, 3 unused · mod-6: 3, 2 unused (010, 101) · mod-9: 4, 7 unused · mod-16: 4, 0 unused — only mod-16 owes no audit.',
      },
      {
        q: 'Write the four toggle equations of the 4-bit binary counter, and verify the widest of them on the two transitions of the sixteen that fire it.',
        figures: [{ caption: "The 4-bit T-carry chain for this exercise: $T_{A_0} = 1$ wired to logic 1, the direct wire $T_{A_1} = A_0$, the 2-input AND $T_{A_2} = A_1A_0$ and the 3-input AND $T_{A_3} = A_2A_1A_0$ — read each AND as one column of the addition.", svg: dld64TChainSvg() }],
        solution: [
          'Take the law of the canon: bit $k$ of a binary counter toggles exactly when every lower bit is 1 — $T_{A_k} = A_{k-1}\\cdots A_1A_0$, engine-verified on all 16 of 16 transitions.',
          'So, the canonical set reads: $T_{A_0} = 1$ (the unit bit toggles on every pulse), $T_{A_1} = A_0$ (a single wire), $T_{A_2} = A_1A_0$ (one 2-input AND), $T_{A_3} = A_2A_1A_0$ (one 3-input AND).',
          'Now, verify the widest product on its first firing: at $0111 \\to 1000$ the count goes $7 + 1 = 8$, so bit 3 must flip, and indeed $A_2A_1A_0 = 111 = 1$ — the carry has climbed through all three lower bits.',
          'Check the second firing: at $1111 \\to 0000$ the count $15 + 1$ overflows through all four bits, $A_2A_1A_0 = 111 = 1$ again, and bit 3 toggles $1 \\to 0$.',
          'Hence the census holds on the wide gate: $T_{A_3}$ fires exactly twice per sixteen transitions — at precisely the two counts whose lower tail is all ones. The carry ladder, in action.',
        ],
        answer: '$T_{A_0} = 1$, $T_{A_1} = A_0$, $T_{A_2} = A_1A_0$, $T_{A_3} = A_2A_1A_0$; the 3-input AND fires at $0111 \\to 1000$ and $1111 \\to 0000$ — twice per lap.',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Price the finished flagship as hardware: list the six input functions, sort them into gates and wires, count the literals, and audit the inverter bill.',
        figures: [{ caption: "The flagship wiring panel as priced in this solution: four violet 2-input ANDs ($J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $K_1 = Q_1Q_0'$, $K_0 = Q_2Q_1$) and two green direct wires ($J_1 = Q_0$, $J_0 = Q_2'$) — every input tapped from a flip-flop output or its complement.", svg: dld64JkPanelSvg() }],
        solution: [
          "Take the six pinned equations: $J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $J_1 = Q_0$, $K_1 = Q_1Q_0'$, $J_0 = Q_2'$, $K_0 = Q_2Q_1$.",
          "So, sort them by hardware: four are 2-input products — $J_2$, $K_2$, $K_1$, $K_0$ — one AND gate each; two are single literals — $J_1 = Q_0$ and $J_0 = Q_2'$ — plain wires, no gate at all.",
          'Now, the literal census: $2 + 2 + 1 + 2 + 1 + 2 = 10$ literals — the engine-pinned bill.',
          "Check the inverter audit: every input of every function is a raw flip-flop output or its complement — $Q_2'$ comes from the flip-flop's own complement pin — so the design needs zero external inverters.",
          "Hence price it the way 2.4's gate census and 5.5's package census taught: the four 2-input ANDs fit one quad two-input AND package, the two wires are free, and the entire excitation logic of a six-state counter ships in a single package beside three flip-flops.",
        ],
        answer: 'Four 2-input ANDs + two direct wires = 10 literals, zero external inverters — one quad AND package holds the whole excitation logic.',
      },
      {
        q: "The same reflected-Gray cycle in D flip-flops pins $D_2 = Q_2Q_1 + Q_2Q_0 + Q_1Q_0$, $D_1 = Q_0$, $D_0 = Q_1'Q_0 + Q_2'Q_1 + Q_2'Q_0'$. Count the bill, verify the walk, and state honestly what the JK route's three-literal win was worth.",
        figures: [{ caption: "The D-route wiring panel as priced in this solution: $D_2$ and $D_0$ each cost a three-term AND-OR network (violet), $D_1 = Q_0$ is a single wire (green) — the honest bill is 13 literals against the JK panel's 10.", svg: dld64DRouteSvg() }],
        solution: [
          'Take the D law: $Q(t+1) = D$, so each input function must equal the full next state of its bit — the input equations are the state equations themselves.',
          'So, count: $D_2$ costs three 2-input products into one 3-input OR — six literals; $D_1$ costs one — a wire; $D_0$ costs three products — six literals again. Total $6 + 1 + 6 = 13$.',
          'Now, verify the walk: the engine pushed all six cycle states through the trio and it walks $000 \\to 001 \\to 011 \\to 111 \\to 110 \\to 100 \\to 000$ on 6 of 6 — and both unused codes come home in one pulse, $010 \\to 001$ and $101 \\to 111$, the same audit verdict as the JK route.',
          "Check the comparison: the JK route delivered the identical behaviour in 10 literals with zero inverters, and the gap of three is exactly the cash value of the excitation don't-cares — the JK table's thirty X's against the D's six, its every excitation row being a forced value.",
          "Hence the D route is not wrong — it is honest at a price; and it wins anyway when the state equations arrive ready-made or the machine is shift-register-like, the register family of chapter 7.",
        ],
        answer: "13 literals ($6 + 1 + 6$) against the JK route's 10 — a three-literal don't-care dividend; same cycle 6 of 6, same one-pulse self-correction.",
      },
      {
        q: 'Run the unused-state audit by hand on the shipped JK cover: compute the successors of 010 and 101, and state the census over all eight codes.',
        solution: [
          "Take the first unused code, $010$ — that is $Q_2 = 0$, $Q_1 = 1$, $Q_0 = 0$ — and substitute into the six equations: $J_2 = Q_1Q_0 = 1 \\cdot 0 = 0$ and $K_2 = Q_1'Q_0' = 0 \\cdot 1 = 0$ — bit 2 holds; $J_1 = Q_0 = 0$ and $K_1 = Q_1Q_0' = 1 \\cdot 1 = 1$ — bit 1 resets; $J_0 = Q_2' = 1$ and $K_0 = Q_2Q_1 = 0 \\cdot 1 = 0$ — bit 0 sets.",
          'So, the successor of 010 is $001$ — an unused code stepping straight onto the ring in one pulse.',
          "Now, the second stray, $101$ ($Q_2 = 1$, $Q_1 = 0$, $Q_0 = 1$): $J_2 = 0 \\cdot 1 = 0$ and $K_2 = 1 \\cdot 0 = 0$ — bit 2 holds at 1; $J_1 = Q_0 = 1$ and $K_1 = 0 \\cdot 0 = 0$ — bit 1 sets; $J_0 = Q_2' = 0$ and $K_0 = 1 \\cdot 0 = 0$ — bit 0 holds at 1.",
          'Check: the successor of 101 is $111$ — also home in one pulse. Neither stray holds, and neither wanders: both are pinned to ring states by the very covers the maps chose.',
          'Hence the census: the six cycle states step along the ring by construction, and the two strays step onto it — all 8 codes reach the cycle within one pulse. The machine is self-starting and self-correcting, and the engine’s lockout census confirms no closed invalid loop exists anywhere in the code space.',
        ],
        answer: '010 → 001 and 101 → 111; all 8 codes step into the cycle within one pulse — self-starting and self-correcting.',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Exhibit the lockout trap on the same two spare codes: write the excitation demands of the transitions $010 \\to 101$ and $101 \\to 010$, argue that the excitation table’s freedom allows a cover to satisfy both, and state the consequence for a machine that passes every cycle test.',
        solution: [
          'Take the demand of $010 \\to 101$: bit 2 must set ($0 \\to 1$), which asks $J_2 = 1$, $K_2 = X$; bit 1 must reset ($1 \\to 0$): $J_1 = X$, $K_1 = 1$; bit 0 must set ($0 \\to 1$): $J_0 = 1$, $K_0 = X$.',
          'So, the demand of $101 \\to 010$ is the mirror: bit 2 resets ($J_2 = X$, $K_2 = 1$), bit 1 sets ($J_1 = 1$, $K_1 = X$), bit 0 resets ($J_0 = X$, $K_0 = 1$).',
          "Now, the freedom: both rows are pure don't-care rows — every one of the six cells is X on each — so the map groupings may place exactly these 1s without touching any forced cycle entry; a cover that does so still walks the ring on all 6 of 6 transitions.",
          'Check the consequence: power the machine up in 010 — or knock it there with a glitch — and it answers 101; from 101 it answers 010. A closed invalid 2-cycle, $010 \\to 101 \\to 010$, that no count pulse can leave, because the pulse is the machine’s only input and the pulse only says next.',
          "Hence the craft rule: a counter is not finished when the cycle works — it is finished when every code the register can spell has been chased home. Specify a valid next state for any unused state that would otherwise circulate among invalid states, and keep the master-clear direct input as the belt-and-braces.",
        ],
        answer: 'The trap demands $J_2 = K_1 = J_0 = 1$ from 010 and $K_2 = J_1 = K_0 = 1$ from 101 — all X-cells, so a legal cover exists that closes $010 \\to 101 \\to 010$ forever: lockout, invisible to any cycle-only bench test.',
      },
      {
        q: "The program counter of a stored-program machine is a binary counter that can also be loaded. Using the T law of this lesson's canon, explain how the PC increments, why the AND ladder is the incrementer, and what extra path a jump instruction must add.",
        solution: [
          'Take the PC as the canon widened: a register of bits $P_{w-1} \\cdots P_1P_0$ holding the address of the next instruction, stepping $+1$ at the end of every fetch — the state sequence is the binary count itself, and for a counter the states are the outputs.',
          'So, the increment follows the T law: $T_{P_0} = 1$ (the low address bit flips on every fetch), $T_{P_1} = P_0$, and in general $T_{P_k} = P_{k-1} \\cdots P_1P_0$ — each AND of the ladder reports that a carry has climbed through all lower address bits, schoolchild column addition at one gate per column.',
          'Now, the jump: an instruction that transfers control — a jump, a branch, a call — cannot get there by $+1$ steps; it must overwrite the count with a target address. That is the storage register of 1.6, a row of bits updated by loading instead of by the counting rule.',
          'Check the synthesis shape: the T functions above implement the count mode; the load mode multiplexes each flip-flop’s excitation between the count logic and the target bits under a mode control — the register with mode control that chapter 7 builds formally.',
          'Hence the honest scope line: our eight-step procedure designed the counting mode of the PC; chapter 7’s register family and the register-transfer view of Computer Organization and Architecture add the load path and the instruction semantics on top. The program counter is a counter first.',
        ],
        answer: 'PC increment = the T law widened ($T_{P_k} = P_{k-1} \\cdots P_0$, one AND per column); a jump adds a parallel-load path that overrides the count — chapter 7’s register with mode control.',
      },
    ] },
  ] },
]
