import type { Lesson } from '../../../src/data/library/types'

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
