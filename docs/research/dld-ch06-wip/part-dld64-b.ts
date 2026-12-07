import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Seat 6.4 — part B (sections 4-5): self-correction and lockout; the D-route.
// CS RUN 29 swarm.
// ---------------------------------------------------------------------------

// The K-map pair for the flagship's bit-2 inputs, J2 and K2, in the standard
// three-variable frame (columns Q1Q0 in Gray order, rows Q2), with the chosen
// pinned groups banded: J2 over {011, 111} and K2 over {000, 100}.
export function dld64KmapsSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const sub = (m: string, s: string) => `<tspan font-size="12">${m}</tspan><tspan dy="3" font-size="9">${s}</tspan>`
  const up = (m: string) => `<tspan dy="-3" font-size="12">${m}</tspan>`
  const cols = ['00', '01', '11', '10']
  const mids = [[0, 1, 3, 2], [4, 5, 7, 6]]
  const panel = (ox: number, title: string, cells: string[][], bandCol: number, note1: string, eq: string): string => {
    let p = ''
    p += `<text x="${ox + 96}" y="22" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>${title}</text>`
    p += `<text x="${ox + 96}" y="44" text-anchor="middle" ${font} font-size="12" font-style="italic" fill="${muted}" ${halo}>${sub('Q', '1')}${up('Q')}${sub('Q', '0')}</text>`
    for (let k = 0; k < 4; k++) {
      p += `<text x="${f(ox + 48 * k + 24)}" y="60" text-anchor="middle" ${font} font-size="12" fill="${ink}" ${halo}>${cols[k]}</text>`
    }
    p += `<text x="${ox - 10}" y="94" text-anchor="middle" ${font} font-size="12" fill="${ink}" ${halo}>0</text>`
    p += `<text x="${ox - 10}" y="138" text-anchor="middle" ${font} font-size="12" fill="${ink}" ${halo}>1</text>`
    p += `<text x="${ox - 34}" y="118" text-anchor="middle" ${font} font-size="12" font-style="italic" fill="${muted}" ${halo}>${sub('Q', '2')}</text>`
    p += `<rect x="${f(ox + 48 * bandCol - 2.5)}" y="65.5" width="53" height="93" rx="5" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.8"></rect>`
    p += `<rect x="${ox}" y="68" width="192" height="88" fill="none" stroke="${ink}" stroke-width="1.4"></rect>`
    for (let k = 1; k < 4; k++) {
      p += `<line x1="${ox + 48 * k}" y1="68" x2="${ox + 48 * k}" y2="156" stroke="${grid}" stroke-width="0.9"></line>`
    }
    p += `<line x1="${ox}" y1="112" x2="${ox + 192}" y2="112" stroke="${grid}" stroke-width="0.9"></line>`
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 4; c++) {
        const left = ox + 48 * c
        const top = 68 + 44 * r
        const v = cells[r][c]
        p += `<text x="${f(left + 5)}" y="${top + 11}" ${font} font-size="8" fill="${muted}">m${mids[r][c]}</text>`
        const fill = v === 'X' ? accent2 : ink
        const weight = v === '1' ? '700' : v === 'X' ? '600' : '400'
        p += `<text x="${f(left + 24)}" y="${top + 27}" text-anchor="middle" ${font} font-size="13.5" font-weight="${weight}" fill="${fill}" ${halo}>${v}</text>`
      }
    }
    p += `<text x="${ox + 96}" y="178" text-anchor="middle" ${font} font-size="11.5" fill="${ink}" ${halo}>${note1}</text>`
    p += `<text x="${ox + 96}" y="198" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${accent}" ${halo}>${eq}</text>`
    return p
  }
  const titleJ = `The ${sub('J', '2')}${up(' map')}`
  const titleK = `The ${sub('K', '2')}${up(' map')}`
  const eqJ = `${sub('J', '2')}${up(' = ')}${sub('Q', '1')}${up('Q')}${sub('Q', '0')}${up(' — two literals')}`
  const eqK = `${sub('K', '2')}${up(' = ')}${sub('Q', '1')}${up('′')}${sub('Q', '0')}${up('′ — two literals')}`
  const j2Cells = [['0', '0', '1', 'X'], ['X', 'X', 'X', 'X']]
  const k2Cells = [['X', 'X', 'X', 'X'], ['1', 'X', '0', '0']]
  let s = ''
  s += `<svg viewBox="0 0 660 240" role="img" aria-label="Two three-variable Karnaugh maps for the reflected-Gray counter's bit-2 inputs, columns Q1Q0 in Gray order 00, 01, 11, 10 and rows Q2: the J2 map with one forced 1 at 011, forced 0s at 000 and 001, five don't-care X's, and the chosen group cells 011 and 111 banded, reading J2 = Q1Q0; the K2 map with one forced 1 at 100, forced 0s at 110 and 111, five don't-cares, and the chosen group cells 000 and 100 banded, reading K2 = Q1'Q0'.">`
  s += panel(116, titleJ, j2Cells, 2, 'chosen group {011, 111} — a full column', eqJ)
  s += panel(366, titleK, k2Cells, 0, 'chosen group {000, 100} — a full column', eqK)
  s += `<text x="330" y="226" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>1 = forced by the count · 0 = forbidden · X = spendable don’t-care · banded column = the chosen group</text>`
  s += `</svg>`
  return s
}

// The lockout panel: the closed invalid 2-cycle 010 -> 101 -> 010 that a bad
// don't-care resolution would trap, contrasted with the chosen cover's open
// one-pulse corrections 010 -> 001 and 101 -> 111 into the main cycle.
export function dld64LockoutSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const success = '#059669'
  const warn = '#d97706'
  const danger = '#dc2626'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const state = (x: number, y: number, r: number, code: string, color: string) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" fill-opacity="0.10" stroke="${color}" stroke-width="1.8"></circle>` +
    `<text x="${x}" y="${f(y + 4.5)}" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>${code}</text>`
  const arrow = (ax: number, ay: number, bx: number, by: number, color: string) => {
    const dx = bx - ax
    const dy = by - ay
    const len = Math.hypot(dx, dy)
    const ux = dx / len
    const uy = dy / len
    const basex = bx - ux * 10
    const basey = by - uy * 10
    const px = -uy
    const py = ux
    return (
      `<line x1="${f(ax)}" y1="${f(ay)}" x2="${f(basex)}" y2="${f(basey)}" stroke="${color}" stroke-width="1.8"></line>` +
      `<polygon points="${f(bx)},${f(by)} ${f(basex + px * 4.5)},${f(basey + py * 4.5)} ${f(basex - px * 4.5)},${f(basey - py * 4.5)}" fill="${color}"></polygon>`
    )
  }
  const curved = (sx: number, sy: number, cx: number, cy: number, ex: number, ey: number, color: string) => {
    const tx = ex - cx
    const ty = ey - cy
    const len = Math.hypot(tx, ty)
    const ux = tx / len
    const uy = ty / len
    const basex = ex - ux * 10
    const basey = ey - uy * 10
    const px = -uy
    const py = ux
    return (
      `<path d="M ${f(sx)} ${f(sy)} Q ${f(cx)} ${f(cy)} ${f(ex)} ${f(ey)}" fill="none" stroke="${color}" stroke-width="1.8"></path>` +
      `<polygon points="${f(ex)},${f(ey)} ${f(basex + px * 4.5)},${f(basey + py * 4.5)} ${f(basex - px * 4.5)},${f(basey - py * 4.5)}" fill="${color}"></polygon>`
    )
  }
  let s = ''
  s += `<svg viewBox="0 0 680 328" role="img" aria-label="Lockout contrast: on the left, a bad don't-care resolution where the unused codes 010 and 101 swap into each other on every count pulse, a closed invalid two-cycle the machine can never leave; on the right, the chosen cover sends 010 to 001 and 101 to 111, both cycle states, in one pulse each, and the count sequence resumes.">`
  // left panel: the closed invalid 2-cycle
  s += `<text x="175" y="24" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${danger}" ${halo}>A bad resolution — lockout</text>`
  s += `<text x="175" y="52" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>every count pulse swaps the pair</text>`
  s += curved(199, 124, 240, 164, 199, 204, danger)
  s += curved(151, 204, 110, 164, 151, 124, danger)
  s += state(175, 100, 34, '010', danger)
  s += state(175, 228, 34, '101', danger)
  s += `<text x="175" y="168" text-anchor="middle" ${font} font-size="13" font-style="italic" font-weight="600" fill="${danger}" ${halo}>forever</text>`
  s += `<text x="175" y="292" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>the two don’t-cares, resolved into each other:</text>`
  s += `<text x="175" y="308" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>a closed invalid 2-cycle — the count never resumes</text>`
  // divider
  s += `<line x1="340" y1="40" x2="340" y2="300" stroke="${muted}" stroke-width="1" stroke-dasharray="4 4" opacity="0.6"></line>`
  // right panel: the chosen cover's open corrections
  s += `<text x="505" y="24" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${success}" ${halo}>The chosen cover — self-correction</text>`
  s += state(410, 96, 30, '010', warn)
  s += state(545, 96, 30, '001', accent)
  s += arrow(444, 96, 513, 96, success)
  s += `<text x="478" y="80" text-anchor="middle" ${font} font-size="11" fill="${success}" ${halo}>one pulse</text>`
  s += `<text x="410" y="142" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>unused</text>`
  s += `<text x="583" y="100" text-anchor="start" ${font} font-size="10.5" fill="${muted}" ${halo}>→ 011 → …</text>`
  s += state(410, 224, 30, '101', warn)
  s += state(545, 224, 30, '111', accent)
  s += arrow(444, 224, 513, 224, success)
  s += `<text x="478" y="208" text-anchor="middle" ${font} font-size="11" fill="${success}" ${halo}>one pulse</text>`
  s += `<text x="410" y="270" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>unused</text>`
  s += `<text x="583" y="228" text-anchor="start" ${font} font-size="10.5" fill="${muted}" ${halo}>→ 110 → …</text>`
  s += `<text x="505" y="292" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>both unused codes reach a cycle state in one pulse</text>`
  s += `<text x="505" y="308" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>001 then walks to 011, 111 to 110 — the count resumes</text>`
  s += `</svg>`
  return s
}

export const blocks64b: Block[] = [
  { kind: 'heading', text: 'The audit: self-correction and lockout' },
  { kind: 'para', text: 'Step 8 of the procedure is the one the shortcuts quietly drop, and the one this section exists to defend. Three flip-flops own eight codes, the cycle uses six, and the remaining two — 010 and 101 — were spent on the maps as don’t-cares. A spent don’t-care is a next state assigned in the dark: the synthesis never asked where 010 should go, it only asked which grouping was cheapest, and the grouping silently decided. Part A drew the two dashed correction edges of the state diagram on credit; the audit is the redemption, and its method is nothing new — it is 6.2’s analysis procedure run forwards on our own finished product. Evaluate the six input functions at a stray code, read each flip-flop’s move off the excitation law, and see where the machine actually steps. We will walk both strays by hand, take the full eight-code census, meet the cover that locks out, and adopt the two habits that make that failure impossible in practice.' },
  { kind: 'para', text: 'A spending census first, because not every map dipped into the unused codes. The two maps that command bit 2 spent none: the chosen group of $J_2$ is the pair $\\{011, 111\\}$ and the chosen group of $K_2$ the pair $\\{000, 100\\}$ — cycle states only, their X’s donated by the excitation law itself, since a hold never constrains one of a flip-flop’s two inputs. The unused codes were spent lower down: 010 donated its X to the groups of $K_1$ and $J_0$, and 101 to the group of $J_1$. The two bit-2 maps are laid out below in the standard three-variable frame — columns $Q_1Q_0$ in Gray order $00, 01, 11, 10$, rows $Q_2$ — with the chosen groups banded; they are the cleanest of the six maps, and the audit’s drama lives elsewhere.' },
  { kind: 'figure', caption: "The two bit-2 maps of the flagship in the standard three-variable frame: columns $Q_1Q_0$ in Gray order, rows $Q_2$. Each map carries one forced 1, two forced 0s and five X’s; the banded columns are the chosen groups — $\\{011, 111\\}$ reading $J_2 = Q_1Q_0$, and $\\{000, 100\\}$ reading $K_2 = Q_1'Q_0'$. Neither group spends an unused code: 111 and 000 are cycle states whose X’s were the excitation law’s own gift.", svg: dld64KmapsSvg() },
  { kind: 'example', title: 'Illustration 2. The unused-state audit: both codes walked', steps: [
    "Take the first unused code, $010$ — that is $Q_2 = 0$, $Q_1 = 1$, $Q_0 = 0$ — and ask the six pinned equations what they command there.",
    "So, bit 2 first: $J_2 = Q_1Q_0 = 1 \\cdot 0 = 0$ and $K_2 = Q_1'Q_0' = 0 \\cdot 1 = 0$ — a hold, $0 \\to 0$. Bit 2 stays low.",
    "Now, bit 1: $J_1 = Q_0 = 0$ and $K_1 = Q_1Q_0' = 1 \\cdot 1 = 1$ — a reset, $1 \\to 0$. And bit 0: $J_0 = Q_2' = 1$ and $K_0 = Q_2Q_1 = 0 \\cdot 1 = 0$ — a set, $0 \\to 1$.",
    "Hence $010 \\to 001$: the stray code steps onto the ring — landing, as it happens, on the cycle’s own first state — in one pulse.",
    "Take the second stray, $101$ ($Q_2 = 1$, $Q_1 = 0$, $Q_0 = 1$): $J_2 = Q_1Q_0 = 0 \\cdot 1 = 0$ and $K_2 = Q_1'Q_0' = 1 \\cdot 0 = 0$ — bit 2 holds at 1; $J_1 = Q_0 = 1$ and $K_1 = Q_1Q_0' = 0 \\cdot 0 = 0$ — a set, $0 \\to 1$; $J_0 = Q_2' = 0$ and $K_0 = Q_2Q_1 = 1 \\cdot 0 = 0$ — a hold at 1.",
    "Hence $101 \\to 111$: the second stray also reaches the ring in one pulse, stepping straight onto the cycle’s fourth state. Both dashed edges of the state diagram are now computed facts, not promises — the audit of the chosen cover passes.",
  ], answer: 'Under the chosen cover, 010 steps to 001 and 101 steps to 111 — one pulse each, and the count resumes from a cycle state.' },
  { kind: 'para', text: 'Both walks land home, and notice how cheap the ticket was: no gate changes, no extra input, no redesign — the same ten literals that walk the cycle also absorb the strays. That is what makes the census worth taking to all eight codes: behaviour off the cycle costs nothing to compute and everything to skip. Compile the successor of every code under the chosen equations and the state diagram closes its books. The six cycle states step along the ring by construction — the engine verified all 6 of 6 transitions — and the two strays step onto it, so every code the machine can ever hold, all eight of them, is inside the count sequence within one pulse.' },
  { kind: 'table', caption: "The successor census of the chosen cover: all eight codes, one pulse each — the engine’s lockout census, code by code.", head: ['Present code', 'Next code', 'Verdict'], rows: [
    ['000', '001', 'on the cycle'],
    ['001', '011', 'on the cycle'],
    ['011', '111', 'on the cycle'],
    ['111', '110', 'on the cycle'],
    ['110', '100', 'on the cycle'],
    ['100', '000', 'on the cycle'],
    ['010', '001', 'onto the cycle in one pulse'],
    ['101', '111', 'onto the cycle in one pulse'],
  ] },
  { kind: 'callout', tone: 'theorem', title: 'The lockout census', text: "All eight codes step into the six-state cycle within one pulse, and no closed loop exists outside the count sequence — the state diagram’s only cycle is the count itself. A machine with this property is **self-starting**: any code it can power up in begins counting within a pulse. It is simultaneously **self-correcting**: a noise hit that knocks it into any code whatever is healed by the very next pulse. The engine verified this census mechanically, code by code; the minutes the audit costs are the difference between a counter and a counter that recovers." },
  { kind: 'para', text: "Redemption, however, was never guaranteed, and the cheapest way to feel the danger is to build the trap honestly. The flagship’s maps offer a greedier reading than the one we pinned: enlarge every group to a half-map. Take $J_2 = Q_1$ over the four cells $\\{010, 011, 110, 111\\}$, $K_2 = Q_1'$ over $\\{000, 001, 100, 101\\}$, $K_1 = Q_0'$, $K_0 = Q_2$, and leave $J_1 = Q_0$ and $J_0 = Q_2'$ exactly as they were. Check the legality before flinching, because it passes: this twin cover respects every forced entry of the excitation table, walks the count sequence on all 6 of 6 transitions, and costs six literals — four fewer than ours. On the bench it is the better machine." },
  { kind: 'para', text: "Now audit the twin. At 010 it commands bit 2 to set ($J_2 = Q_1 = 1$), bit 1 to reset ($K_1 = Q_0' = 1$) and bit 0 to set ($J_0 = Q_2' = 1$): the code steps to 101. At 101 the commands turn over — bit 2 resets ($K_2 = Q_1' = 1$), bit 1 sets ($J_1 = Q_0 = 1$), bit 0 resets ($K_0 = Q_2 = 1$): the code steps back to 010. Each unused code resolves into the other — 010 → 101 → 010 → … — a closed invalid 2-cycle. Power the twin up in either stray code, or knock it into one with a glitch, and it will swap between the two dead codes on every pulse for as long as the clock runs; not one pulse in the machine’s remaining life reaches the count sequence. The failure is total, permanent and — this is the bitter part — invisible to every functional bench test, because the bench only ever visits the six states the specification names." },
  { kind: 'figure', caption: 'Left: the twin cover’s resolution — each unused code steps into the other, every count pulse swaps the pair, and the closed invalid 2-cycle has no edge leading out. Right: the chosen cover’s resolution — 010 steps to 001 and 101 to 111, both cycle states, in one pulse apiece; the count resumes, with 001 walking on to 011 and 111 on to 110.', svg: dld64LockoutSvg() },
  { kind: 'callout', tone: 'warn', title: 'The step designers skip', text: "A locked-out counter passes every functional test you can think to run, because the tests clock the machine through its count sequence — the six states the specification mentions. The two codes that kill it are exactly the two the specification never mentions. When a circuit works on the bench and dies in the field, an unaudited don’t-care is the post-mortem’s first suspect. The audit costs minutes; skipping it costs the machine." },
  { kind: 'terms', items: [
    { term: 'Lockout', def: 'the failure in which one or more unused codes form a closed cycle among themselves — reachable at power-up or after a disturbance, yet with no path to any valid state. The counter counts nothing, forever, while passing every test that only clocks the count sequence.' },
    { term: 'Self-starting', def: 'the property that every code the machine can hold at power-up reaches the count sequence — for the chosen cover, within one pulse.' },
    { term: 'Self-correcting', def: 'the property that any departure from the count sequence is healed by the next pulses — for the chosen cover, one pulse suffices from any of the eight codes.' },
    { term: 'Master reset', def: 'the ritual of asserting the asynchronous clear (or preset) before clocked operation, forcing a chosen starting state regardless of what the flip-flops happen to hold — belt-and-braces on top of self-correction.' },
  ] },
  { kind: 'para', text: "If an audit ever does find a lockout, the cure is to decline the gift — don’t-cares are a budget, not an obligation. Return to the excitation table and re-specify the offending rows: write a valid cycle state into the next-state column of every unused code that would otherwise circulate among invalid states. The X’s in that row’s input cells turn into forced 0s and 1s, read off the excitation law from the transition you just demanded; the maps lose their freedom exactly there; the re-minimized cover may grow a literal or two dearer, and it can no longer lock out. Our flagship needed no repair — the pinned cover audits clean on the first pass — but the craft move belongs in the repertoire: specify a valid next state, don’t hope for one." },
  { kind: 'algorithm', title: 'The unused-state audit, in full', lines: [
    { code: 'for each unused code u — every code the assignment never visits', note: 'the flagship: exactly 010 and 101' },
    { code: 'evaluate every flip-flop input function at u' },
    { code: "read each flip-flop’s move off the excitation law; assemble successor(u)" },
    { code: 'if successor(u) is again an unused code, follow the chain onward' },
    { code: 'a chain that closes among unused codes is a lockout' },
    { code: "cure it: demand a cycle successor for the offending codes, retire their X’s, re-minimize, re-audit" },
    { code: 'pass when every code reaches the count sequence' },
  ], note: 'The flagship’s verdict: 010 → 001 and 101 → 111, one pulse each; all eight codes pass, so no closed invalid loop exists.' },
  { kind: 'para', text: 'Belt-and-braces, finally: the master-reset ritual. Self-correction is a property of the cover; the ritual is a property of discipline, and 6.1 already stocked the parts — the asynchronous direct inputs that override the clocked world entirely. The engine’s census showed clear = 0 forcing $Q = 0$ on all eight (J, K, CP) combinations; wire the three clear pins to one RESET line, pulse it low before clocked operation begins, and the machine stands at 000 — a cycle state, and the natural origin of the count. The ritual buys what self-correction cannot: a defined state at time zero, before the first pulse falls, so no consumer ever reads a stray code even once; and a clean, operator-commanded restart after maintenance or a fault. Notice the honest division of labour — the reset chooses where the machine starts, the cover chooses where it goes from wherever it finds itself. The locked-out twin has no second chance between resets; the audited cover never needed one.' },
  { kind: 'heading', text: 'The D-route: designing from state equations' },
  { kind: 'para', text: "Step 4 of the procedure called the flip-flop type a genuine design freedom, and the flagship has exercised it once — JK, chosen because its excitation law is the one that pays don’t-cares. Now exercise it the other way, on the very same cycle, because the comparison prices the freedom honestly. Of the four characteristic laws from 6.1, the D flip-flop’s is the bluntest: $Q(t+1) = D$, with no dependence on the present state at all. Read backwards — the designer’s direction — it says $D_i = Q_i(t+1)$: the input you must drive is the next state itself, written out in full. The excitation table therefore degenerates into a copy: its D columns are the next-state columns, verbatim, and the design collapses to two moves — write each next-state bit as a function of the present code, then minimize. 6.1’s conversion census whispered as much all along: $D = JQ' + K'Q$ is the JK’s own next state expressed in its inputs — the D-route simply asks for the next state directly and skips the middleman." },
  { kind: 'formula', name: 'The D excitation law, design form', latex: 'D_i = Q_i(t+1)', note: "The excitation table of a D design is the state table’s next-state columns copied verbatim — no lookup, and no X’s on any cycle row." },
  { kind: 'para', text: 'The state equations read straight off the cycle. $Q_2$ must stand at 1 after 011, after 111 and after 110 — the three states whose successors carry bit 2 high; $Q_1$ after 001, 011 and 111; $Q_0$ after 000, 001 and 011. In 2.3’s minterm shorthand: $Q_2(t+1) = \\Sigma m(3, 6, 7) + d(2, 5)$, $Q_1(t+1) = \\Sigma m(1, 3, 7) + d(2, 5)$, $Q_0(t+1) = \\Sigma m(0, 1, 3) + d(2, 5)$ — the d-list being the two unused codes, the same don’t-cares as before. And here the audit’s lesson is spent in advance: we already know which machine we want, the one whose successor census just passed all eight codes. So the X’s are resolved deliberately — 010 to 001 and 101 to 111, exactly as the JK cover resolves them — and the D machine will realize the same successor as the JK machine on every code. The price comparison at the end will therefore be honest: same behaviour, two pricings, the discipline 6.3 taught on state assignments.' },
  { kind: 'derivation', title: 'Reading the D2 map', statement: 'Cover the three cycle 1s of $Q_2(t+1)$ — at 011, 111 and 110 — without touching the forced 0s at 000, 001 and 100, resolving the two X’s exactly as the audit decided: 010 keeps bit 2 low on its way to 001, and 101 raises it on its way to 111.', steps: [
    { label: 'Lay out the map', explanation: 'columns $Q_1Q_0 = 00, 01, 11, 10$; rows $Q_2 = 0, 1$. With the resolutions in, every cell is fixed: 1s at 011, 101, 110 and 111; 0s at 000, 001, 010 and 100.' },
    { label: 'Pair the 1s through 111', formula: '\\{011,111\\},\\; \\{110,111\\},\\; \\{101,111\\}', explanation: 'cell 111 is adjacent to each of the other three 1s, and none of them has any other legal partner: 011 borders the 0s at 001 and 010; 110 borders 010 and 100; 101 borders 001 and 100. The three pairs are forced, not chosen.' },
    { label: 'Read the pairs', formula: 'Q_1Q_0,\\; Q_2Q_1,\\; Q_2Q_0', explanation: 'in $\\{011, 111\\}$, $Q_1 = Q_0 = 1$ while $Q_2$ varies, so $Q_2$ drops out of the reading; likewise $\\{110, 111\\}$ reads $Q_2Q_1$ and $\\{101, 111\\}$ reads $Q_2Q_0$.' },
    { label: 'Check the 0s', explanation: 'at 000, 001 and 100 at most one of the three bits stands at 1, so no product fires — the forced 0s are untouched, and the cover stands.' },
  ], result: "$D_2 = Q_2Q_1 + Q_2Q_0 + Q_1Q_0$ — the majority function: bit 2’s next value is 1 exactly when at least two of the three present bits are 1." },
  { kind: 'para', text: 'The middle map is the free gift of the design. With the resolutions in place, the 1s of $Q_1(t+1)$ sit exactly at 001, 011, 101 and 111 — the entire $Q_0 = 1$ column — and the 0s exactly at 000, 010, 100 and 110, the $Q_0 = 0$ column. The map is the function: $D_1 = Q_0$, one literal, no gate, nothing left to minimize. And read what it says: bit 1’s next value is bit 0’s present value — the register slides its low bit upward one place per pulse. That single equation is a shift, and a shift is the seed of chapter 7’s entire register family; hold the thought for the doorstep below.' },
  { kind: 'para', text: "The twist bit is the crowded corner. With the resolutions in, five of the eight cells carry a 1 — 000, 001, 010, 011 and 101, three forced by the cycle and two by the resolution — and the engine-pinned cover reads the map in three pairs, each leaning on a complemented literal: $D_0 = Q_1'Q_0 + Q_2'Q_1 + Q_2'Q_0'$. Verify rather than trust: at 000 the third product fires ($Q_2'Q_0'$), at 001 the first ($Q_1'Q_0$), at 011 the second ($Q_2'Q_1$), at 010 the second and third together, at 101 the first; at 100, 110 and 111 nothing fires, exactly the three states whose successors carry bit 0 low. The cover fits the cycle cell for cell — and note how 010’s X is spent twice, once in each of two pairs: an X may join as many groups as it likes." },
  { kind: 'formula', name: 'The reflected-Gray counter, D-route', latex: "D_2 = Q_2Q_1 + Q_2Q_0 + Q_1Q_0, \\quad D_1 = Q_0, \\quad D_0 = Q_1'Q_0 + Q_2'Q_1 + Q_2'Q_0'", note: "Engine-verified: the cycle walks 6 of 6, both unused codes re-enter in one pulse — 010 → 001 and 101 → 111, the same successors as the JK flagship. Literal bill: $6 + 1 + 6 = 13$." },
  { kind: 'derivation', title: 'The D-route audit at 101', statement: 'Push the worse of the two stray codes through the trio and see where it lands — the D-route owes the same audit as the JK route, and pays it in one derivation.', steps: [
    { label: 'Bit 2 holds', formula: "D_2 = 1\\cdot0 + 1\\cdot1 + 0\\cdot1 = 1", explanation: 'only the middle product fires at 101: $Q_2Q_0 = 1$ because the top and low bits stand at 1. The successor keeps bit 2 high, exactly as the audited JK machine demanded.' },
    { label: 'The low bits', formula: "D_1 = Q_0 = 1, \\quad D_0 = Q_1'Q_0 = 1", explanation: 'bit 1 copies bit 0 — the shift — and the first product of $D_0$ fires because $Q_1 = 0$ with $Q_0 = 1$.' },
    { label: 'Assemble the successor', formula: '(Q_2Q_1Q_0)(t+1) = 111', explanation: 'all three bits stand at 1: 101 steps to 111, a cycle state, in one pulse. The twin walk at 010 gives $D_2 = 0$, $D_1 = 0$, $D_0 = 1$ — the code 001, also home in one pulse.' },
  ], result: 'The D-route audit passes: 010 → 001 and 101 → 111 — the same one-pulse corrections as the JK flagship, because it is the same machine.' },
  { kind: 'para', text: "Now the bill, and the honest comparison. The D-route’s cover costs thirteen literals — $6 + 1 + 6$ across its three functions — against the JK’s ten: a three-literal premium for the same cycle, the same corrections, the same successor on all eight codes. The census explains the premium at its source, and the source is the excitation law. The JK’s law leaves one input free on every move: across the flagship’s eighteen cycle (state, bit) pairs — 6 states × 3 bits — it paid eighteen X’s, and the two pure-X unused rows added twelve more: thirty X’s over six maps, five to a map. The D’s law pays nothing on a cycle row — $D$ is the next state, no discount — so its three maps share only the unused rows’ six X’s: two to a map. Starved maps grow small groups, and small groups grow long sums; that is where the three literals went. The JK’s don’t-care-rich excitation table earned them." },
  { kind: 'table', caption: "The honest comparison: one machine — the same cycle, the same one-pulse corrections, the same successor on all eight codes — priced in two flip-flop technologies.", head: ['Census', 'The JK route', 'The D route'], rows: [
    ['Input functions', 'six — a $J$ and a $K$ per bit', 'three — one $D$ per bit'],
    ['Pinned cover', '10 literals', '13 literals ($6 + 1 + 6$)'],
    ['Gates beyond the flip-flops', 'four 2-input ANDs, two wires', 'six 2-input ANDs, two 3-input ORs, one wire'],
    ["X’s per map, of eight cells", 'five', 'two'],
    ['The count sequence', '6 of 6 transitions', '6 of 6 transitions'],
    ['Unused codes 010 and 101', '001 and 111 — one pulse each', '001 and 111 — one pulse each'],
  ] },
  { kind: 'callout', tone: 'insight', title: 'The same machine in two pricings', text: "The D trio and the JK cover realize the identical successor on all eight codes — which is why their audits agree edge for edge. The three-literal difference is a fact about excitation tables, not about behaviour: the JK’s law subsidizes its designer with thirty X’s, the D’s law with six. When the inputs are free, JK wins; when they are pinned, nothing wins. 6.3 found the same moral on state assignments — one machine, three codings, literal bills of 15, 10 and 13 — the freedom moves, the pricing discipline stays." },
  { kind: 'para', text: "When is the D-route preferred anyway? Three honest cases. First, when the specification arrives as state equations — implement these next-state functions, the ask says — the excitation table is busywork: $D_i$ is $Q_i(t+1)$ verbatim, and the design is a minimization exercise, exactly the shape of the work above. Second, when the machine is shift-register-like: our own $D_1 = Q_0$ is a shift, one bit sliding into the next each pulse, and machines dominated by copies and twists of their own bits are D machines by nature — chapter 7’s register family, shift registers first among them, is designed almost entirely this way, and the memory unit beyond it speaks D as its native dialect. Third, pragmatically: the flip-flop menu of a real cell library is mostly D parts, so in silicon the excitation-table route is a luxury of a full parts bin. The craft judgement underneath all three: count the don’t-cares before choosing the flip-flop — a rich excitation table pays for itself in literals, and a poor one makes the choice for you." },
  { kind: 'callout', tone: 'exam', title: 'The flip-flop-menu variant', text: "“Repeat the design with D (or T, or SR) flip-flops” is a standard examination move on exactly this pattern, and the marks are distributed exactly as this lesson: the excitation table built from 6.1’s characteristic laws read backwards, the maps with every spent don’t-care stated, the input equations, and — the separator between grades — the unused-state audit. The conversion census of 6.1 is the toolkit: it already told you that $J = K = T$ turns a JK into a T, so a T-based re-design can reuse everything but the maps." },
  { kind: 'para', text: 'The craft cycle has now closed twice on one machine — specification to state table to excitation to maps to diagram to audit, once in JK and once in D — and the flip-flop freedom is priced: ten literals against thirteen for identical behaviour. One question of sizing remains before the lesson can close: how many flip-flops does a count of $N$ states oblige, and what ledger of unused codes does each choice leave open? That census — $m = \\lceil \\log_2 N \\rceil$, with the unused-state audit this section has armed you for — is the next stop.' },
]
