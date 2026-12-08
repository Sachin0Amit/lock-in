import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Seat 8.2 — part A (sections 1-2): the race defined — one input change can
// command two secondaries at once; unequal gate-and-wire delays make the
// order physical; the two witnesses (non-critical convergence 00→10→11 /
// 00→01→11 versus the critical diversion 00→10 / 00→01) and the honest
// taxonomy. CS RUN 31 swarm.
// ---------------------------------------------------------------------------

// The race-paths panel: the two variable orders drawn as two paths through
// the state plane of the secondary pair. Left — the non-critical witness:
// from y = 00 with both excitations commanded Y = 11, the y1-first order
// walks 00 → 10 → 11 and the y0-first order walks 00 → 01 → 11 — both rest
// at the stable 11. Right — the critical diversion: the same start and the
// same command, but the middle states are stable traps; the y1-first order
// settles 10 (basin A) while the y0-first order settles 01 (basin B) — the
// final state depends on the race order.
export function dld82RacePathsSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const good = '#059669'
  const bad = '#dc2626'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  // arrow: a line whose triangular head lands with its tip at (x2, y2)
  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string, dash = ''): string => {
    const dx = x2 - x1, dy = y2 - y1
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len, uy = dy / len
    const bx = x2 - 10 * ux, by = y2 - 10 * uy
    const px = -uy, py = ux
    const h = 4.4
    const dashAttr = dash ? `stroke-dasharray="${dash}"` : ''
    return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(bx)}" y2="${f(by)}" stroke="${color}" stroke-width="2" ${dashAttr}></line>` +
      `<polygon points="${f(x2)},${f(y2)} ${f(bx + h * px)},${f(by + h * py)} ${f(bx - h * px)},${f(by - h * py)}" fill="${color}"></polygon>`
  }
  // state circle with the code and a role tag inside
  const node = (cx: number, cy: number, code: string, tag: string, stroke: string, fill: string, op: number, codeFill: string, dashed = false): string => {
    const dashAttr = dashed ? 'stroke-dasharray="4 4"' : ''
    return `<circle cx="${cx}" cy="${cy}" r="32" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-width="1.8" ${dashAttr}></circle>` +
      `<text x="${cx}" y="${f(cy + 2)}" text-anchor="middle" ${font} font-size="15" font-weight="600" fill="${codeFill}" ${halo}>${code}</text>` +
      `<text x="${cx}" y="${f(cy + 18)}" text-anchor="middle" ${font} font-size="9" font-style="italic" fill="${muted}" ${halo}>${tag}</text>`
  }
  let s = ''
  s += `<svg viewBox="0 0 880 460" role="img" aria-label="Two state planes of the secondary pair side by side. Left, the non-critical race: from the state 00 with both excitations commanded 11, the y1-first order walks 00 to 10 to 11 and the y0-first order walks 00 to 01 to 11; the middle states are unstable and both orders rest at the stable 11. Right, the critical race: from the same start and the same command, the middle states are stable traps; the y1-first order settles at 10 in basin A while the y0-first order settles at 01 in basin B — the final state depends on the race order.">`
  s += `<text x="440" y="26" text-anchor="middle" ${font} font-size="13.5" font-weight="600" fill="${ink}" ${halo}>One input change, two secondaries commanded: the two race witnesses</text>`
  s += `<text x="440" y="46" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>the state plane of the secondary pair — from y = 00 both excitations are commanded to 11; up flips y1, right flips y0</text>`
  s += `<line x1="440" y1="62" x2="440" y2="404" stroke="${muted}" stroke-width="1" stroke-dasharray="3 5"></line>`
  // ---------------- left panel: the non-critical witness ----------------
  s += `<text x="230" y="80" text-anchor="middle" ${font} font-size="12.5" font-weight="600" fill="${good}" ${halo}>NON-CRITICAL — both orders reach 11</text>`
  s += `<text x="230" y="97" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>the middle states are unstable — each is pushed onward to 11</text>`
  s += node(140, 345, '00', 'start', ink, 'none', 0, ink)
  s += node(140, 195, '10', 'unstable', accent, accent, 0.08, ink)
  s += node(330, 345, '01', 'unstable', accent2, accent2, 0.08, ink)
  s += node(330, 195, '11', 'stable', good, good, 0.15, ink)
  s += arrow(140, 313, 140, 229, accent)
  s += arrow(178, 195, 298, 195, accent)
  s += arrow(178, 345, 298, 345, accent2)
  s += arrow(330, 313, 330, 229, accent2)
  s += `<text x="94" y="277" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${accent}" ${halo}>y1 first</text>`
  s += `<text x="238" y="177" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${accent}" ${halo}>then y0</text>`
  s += `<text x="238" y="369" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${accent2}" ${halo}>y0 first</text>`
  s += `<text x="346" y="277" text-anchor="start" ${font} font-size="10.5" font-weight="600" fill="${accent2}" ${halo}>then y1</text>`
  s += `<text x="230" y="405" text-anchor="middle" ${font} font-size="10.5" fill="${ink}" ${halo}>different itineraries, one destination — the order does not matter</text>`
  s += `<rect x="52" y="414" width="356" height="30" rx="4" fill="${good}" fill-opacity="0.10" stroke="${good}" stroke-width="1.2"></rect>`
  s += `<text x="230" y="433" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>both orders rest at the same state 11 — NON-CRITICAL</text>`
  // ---------------- right panel: the critical diversion ----------------
  s += `<text x="675" y="80" text-anchor="middle" ${font} font-size="12.5" font-weight="600" fill="${bad}" ${halo}>CRITICAL — the order picks the final state</text>`
  s += `<text x="675" y="97" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>the middle states are traps — each order is captured where it lands</text>`
  s += node(580, 345, '00', 'start', ink, 'none', 0, ink)
  s += node(580, 195, '10', 'stable', accent, accent, 0.12, ink)
  s += node(770, 345, '01', 'stable', accent2, accent2, 0.12, ink)
  s += node(770, 195, '11', 'not reached', muted, 'none', 0, muted, true)
  s += arrow(580, 313, 580, 229, accent)
  s += arrow(612, 345, 738, 345, accent2)
  s += `<text x="534" y="277" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${accent}" ${halo}>y1 first</text>`
  s += `<text x="675" y="369" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${accent2}" ${halo}>y0 first</text>`
  s += `<text x="540" y="199" text-anchor="end" ${font} font-size="10.5" font-weight="600" fill="${accent}" ${halo}>basin A</text>`
  s += `<text x="810" y="349" text-anchor="start" ${font} font-size="10.5" font-weight="600" fill="${accent2}" ${halo}>basin B</text>`
  s += `<text x="700" y="262" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${ink}" ${halo}>the two orders settle in different states —</text>`
  s += `<text x="700" y="281" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${ink}" ${halo}>the final state depends on which wire won</text>`
  s += `<text x="675" y="405" text-anchor="middle" ${font} font-size="10.5" fill="${ink}" ${halo}>same start 00, same command Y = 11 — only the middle cells differ</text>`
  s += `<rect x="492" y="414" width="356" height="30" rx="4" fill="${bad}" fill-opacity="0.10" stroke="${bad}" stroke-width="1.2"></rect>`
  s += `<text x="670" y="433" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>different resting states — the order decides: CRITICAL</text>`
  s += `</svg>`
  return s
}

// The assignment pair: the same four-state cycle a → b → d → c → a coded two
// ways on the state square of the secondary pair. Left — the race-free
// coding a = 00, b = 01, d = 11, c = 10: every required transition sits on
// an edge at Hamming distance 1 — one secondary flips per step. Right — the
// racing coding a = 00, b = 11: the required a → b transition spans the
// diagonal at Hamming distance 2, commanding both secondaries at once.
export function dld82AssignmentSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const good = '#059669'
  const bad = '#dc2626'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string, dash = ''): string => {
    const dx = x2 - x1, dy = y2 - y1
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len, uy = dy / len
    const bx = x2 - 10 * ux, by = y2 - 10 * uy
    const px = -uy, py = ux
    const h = 4.4
    const dashAttr = dash ? `stroke-dasharray="${dash}"` : ''
    return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(bx)}" y2="${f(by)}" stroke="${color}" stroke-width="1.8" ${dashAttr}></line>` +
      `<polygon points="${f(x2)},${f(y2)} ${f(bx + h * px)},${f(by + h * py)} ${f(bx - h * px)},${f(by - h * py)}" fill="${color}"></polygon>`
  }
  // a state node: the flow-table letter with its secondary code beneath
  const node = (cx: number, cy: number, letter: string, code: string, stroke: string, fill: string, op: number): string =>
    `<circle cx="${cx}" cy="${cy}" r="30" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-width="1.8"></circle>` +
    `<text x="${cx}" y="${f(cy - 2)}" text-anchor="middle" ${font} font-size="15" font-weight="600" fill="${ink}" ${halo}>${letter}</text>` +
    `<text x="${cx}" y="${f(cy + 16)}" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>${code}</text>`
  let s = ''
  s += `<svg viewBox="0 0 880 460" role="img" aria-label="Two code squares of the secondary pair side by side. Left, the race-free coding: a = 00, b = 01, d = 11 and c = 10 place every required transition of the four-state cycle a to b to d to c to a on an edge of the square at Hamming distance 1 — one secondary flips per transition, no race possible. Right, the racing coding: a = 00 and b = 11 sit on a diagonal, so the required a to b transition spans Hamming distance 2 — both secondaries must change simultaneously, the race the race-free coding eliminates.">`
  s += `<text x="440" y="26" text-anchor="middle" ${font} font-size="13.5" font-weight="600" fill="${ink}" ${halo}>The state coding decides whether a race exists</text>`
  s += `<text x="440" y="46" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>the four-state cycle a → b → d → c → a on the code square of the secondary pair — y1 up, y0 right</text>`
  s += `<line x1="440" y1="62" x2="440" y2="404" stroke="${muted}" stroke-width="1" stroke-dasharray="3 5"></line>`
  // ---------------- left panel: the race-free coding ----------------
  s += `<text x="230" y="80" text-anchor="middle" ${font} font-size="12.5" font-weight="600" fill="${good}" ${halo}>RACE-FREE — the cycle walks the edges</text>`
  s += `<text x="230" y="97" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>codes a = 00, b = 01, d = 11, c = 10</text>`
  s += node(140, 350, 'a', '00', ink, accent, 0.10)
  s += node(330, 350, 'b', '01', ink, accent, 0.10)
  s += node(330, 200, 'd', '11', ink, accent, 0.10)
  s += node(140, 200, 'c', '10', ink, accent, 0.10)
  s += arrow(172, 350, 298, 350, ink)
  s += arrow(330, 318, 330, 232, ink)
  s += arrow(298, 200, 172, 200, ink)
  s += arrow(140, 232, 140, 318, ink)
  s += `<text x="235" y="371" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${ink}" ${halo}>flips y0</text>`
  s += `<text x="368" y="275" text-anchor="start" ${font} font-size="10.5" font-weight="600" fill="${ink}" ${halo}>flips y1</text>`
  s += `<text x="235" y="187" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${ink}" ${halo}>flips y0</text>`
  s += `<text x="102" y="275" text-anchor="end" ${font} font-size="10.5" font-weight="600" fill="${ink}" ${halo}>flips y1</text>`
  s += `<text x="235" y="266" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${ink}" ${halo}>every required transition</text>`
  s += `<text x="235" y="284" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${ink}" ${halo}>flips exactly ONE secondary</text>`
  s += `<text x="230" y="405" text-anchor="middle" ${font} font-size="10.5" fill="${ink}" ${halo}>all four required pairs sit at Hamming distance 1</text>`
  s += `<rect x="52" y="414" width="356" height="30" rx="4" fill="${good}" fill-opacity="0.10" stroke="${good}" stroke-width="1.2"></rect>`
  s += `<text x="230" y="433" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>one flip per transition — no race: RACE-FREE</text>`
  // ---------------- right panel: the racing coding ----------------
  s += `<text x="675" y="80" text-anchor="middle" ${font} font-size="12.5" font-weight="600" fill="${bad}" ${halo}>RACING — a required pair sits on the diagonal</text>`
  s += `<text x="675" y="97" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>codes a = 00, b = 11 — the required transition a→b spans the diagonal</text>`
  s += `<rect x="580" y="200" width="190" height="150" fill="none" stroke="${muted}" stroke-width="1.2"></rect>`
  s += `<circle cx="770" cy="350" r="24" fill="none" stroke="${muted}" stroke-width="1.4" stroke-dasharray="4 4"></circle>`
  s += `<text x="770" y="354" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>01</text>`
  s += `<text x="770" y="388" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>c or d</text>`
  s += `<circle cx="580" cy="200" r="24" fill="none" stroke="${muted}" stroke-width="1.4" stroke-dasharray="4 4"></circle>`
  s += `<text x="580" y="204" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>10</text>`
  s += `<text x="580" y="168" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>c or d</text>`
  s += node(580, 350, 'a', '00', accent, accent, 0.12)
  s += node(770, 200, 'b', '11', accent2, accent2, 0.12)
  s += arrow(607, 329, 739, 225, bad, '6 5')
  s += `<text x="690" y="262" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${bad}" ${halo}>a → b: Hamming distance 2</text>`
  s += `<text x="675" y="281" text-anchor="middle" ${font} font-size="10.5" fill="${bad}" ${halo}>both secondaries commanded at once</text>`
  s += `<text x="675" y="405" text-anchor="middle" ${font} font-size="10.5" fill="${ink}" ${halo}>c and d must take 01 and 10 in some order — a→b already races</text>`
  s += `<rect x="492" y="414" width="356" height="30" rx="4" fill="${bad}" fill-opacity="0.10" stroke="${bad}" stroke-width="1.2"></rect>`
  s += `<text x="670" y="433" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>two flips demanded at once — the RACE</text>`
  s += `</svg>`
  return s
}

export const blocks82a: Block[] = [
  { kind: 'heading', text: '8.2 Races and the Essential Hazards' },
  { kind: 'para', text: 'Lesson 8.1 closed with a promise, and the promise was about *inputs*. Fundamental mode, you will recall, demands exactly two disciplines of the circuit and its operator: only one input changes at a time, and it changes only while the circuit stands stable in its current total state — both laws were pinned in 8.1’s census, and together they shrink the analytic universe to one total state per step, the $4 \times 4 = 16$-cell table of our two-input, two-secondary running example. What the promise never addressed is the *response*. A single input change — perfectly legal, perfectly timed, on a perfectly stable machine — can deposit the circuit in a total state whose excitation differs from the present secondary state in **two** positions at once. Both secondary variables are then commanded to change *simultaneously*. Nothing in the fundamental-mode contract says what the metal does with that word, and this whole lesson is the answer.' },
  { kind: 'para', text: 'The mechanism takes one sentence in 8.1’s vocabulary. The transition table is drawn over input columns and secondary rows; each cell holds the excitation vector $Y$, and a total state is stable exactly where $Y = y$ — excitation equal to secondary, the machine at rest. Now start the machine in such a stable cell, change one input, and suppose the new column’s cell at $y = 00$ commands $Y = 11$: both secondaries are due to rise. In the synchronous world this was unremarkable. The clock edge of chapter 6 commanded every flip-flop at the same instant, and the next edge sampled the settled result; between the edges, nobody cared in what order the flip-flops had moved. That is why 6.3’s assignment-orbit census could judge a state coding purely by its price in gates and literals — *whether* the secondaries moved together was settled by the edge, never by the coding. Chapter 8 removes the clock, and with it that settlement: each secondary is now its own feedback latch, refreshed through its own excitation path, at whatever instant its own path happens to deliver the command.' },
  { kind: 'para', text: 'Here is the physical confession: those paths are never equal, and no amount of engineering care makes them equal. $Y_1$ and $Y_0$ are computed by different gates — and 2.4’s gate census is the standing reminder that different gate counts mean different accumulated delays — and are then carried to their latches by different wires. Wire lengths differ because routes differ: one signal detours around an occupied region of the die or a crowded trace on the board while its neighbour runs straight, and the two commands arrive separated by whatever that detour cost. Layer on the ordinary scatter of manufacture — no two transistors on the same die are truly identical, and the same die does not sit at the same temperature at both ends — and “simultaneously” becomes a word the metal has never once honoured. The machine, for its part, does not average the arrivals and does not wait for stragglers: at every instant it obeys whatever commands have already landed, and only those.' },
  { kind: 'para', text: 'So the secondaries race, and the race leaves a visible trail. The machine does not jump from $00$ to $11$ in one ideal hop; it occupies, briefly but genuinely, whichever total states the delay ordering hands it. Those intermediate states are real conduct — the output pins really do hold them, exactly as the ripple counter of 7.2 really displayed $0110$, $0100$ and $0000$ on its way from $0111$ to $1000$. There the interim codes were the architecture made visible; here the interim states are the *delays* made visible. And the word “race” itself we have already met, in a smaller room: 6.1’s race-around condition set a level input against the gate’s own delay, and its three cures were three ways of refusing the contest. The secondary race of this section is that same contest promoted to the state level — and its cures, when they arrive, will rhyme with 6.1’s: do not let the contest be run at all.' },
  { kind: 'list', items: [
    '**Pulse-width discipline** (6.1) kept the input high for less than the loop delay so the level could never chase itself; 8.1’s pulse mode is the same refusal at system scale — deliver changes as pulses, never as lingering levels.',
    '**The master-slave pair** (6.1) broke the feedback loop so that no level could circulate; the asynchronous rhyme is breaking the *demand* for simultaneous secondaries — the race-free state assignment that section 3 builds.',
    '**Edge triggering** (6.1) sampled once per event and ignored everything between; fundamental mode’s two laws — one change at a time, on a stable machine — are its level-side cousins, and they tame the inputs. But only the inputs: the response is still ours to police.',
  ] },
  { kind: 'callout', tone: 'insight', title: 'The clock was hiding the race', text: 'Chapters 6 and 7 never asked in which order two flip-flops arrived, because they never needed to: the shared edge commanded all of them at once, and the next edge sampled the settled result. Delay inequality between secondaries cost setup margin — 7.5’s timing ledger — but never the correctness of the final state. Chapter 8 removes the clock and inherits every timing question it was hiding: from here on, *which secondary lands first* is part of the machine’s logic, whether we wrote that logic or not.' },
  { kind: 'terms', items: [
    { term: 'Race', def: 'the situation in which a single input change commands two or more secondary variables to change at the same time; because the secondaries travel unequal gate-and-wire paths, they cannot actually change together, and the machine passes through whichever intermediate total states the delay ordering produces.' },
    { term: 'Non-critical race', def: 'a race in which every possible order of the secondary changes settles the machine in the same stable state; the orders may tour different intermediate states on the way, but the destination is independent of the order.' },
    { term: 'Critical race', def: 'a race in which the possible orders of the secondary changes do not all settle in the same stable state — at least one order is captured by a different stable state, so the final state of the machine depends on which path delay won.' },
    { term: 'Race-free assignment', def: 'a choice of secondary codes for the flow-table states under which every required state transition changes exactly one secondary variable — every required pair of states sits at Hamming distance 1 — so that no transition ever commands two secondaries at once and no race can occur.' },
  ] },
  { kind: 'heading', text: 'Non-critical versus critical: the two witnesses' },
  { kind: 'para', text: 'Both witnesses begin identically, and that is exactly why they are worth showing as a pair. The machine rests in a stable state of some input column; the input changes; and the new column’s cell at $y = 00$ reads $Y = 11$ — both secondaries commanded to rise, neither delay yet known. The code convention is the one we keep for the whole lesson: the pair is written $y_1y_0$, $y_1$ first, so the code $10$ means $y_1 = 1$ and $y_0 = 0$. From this one start, under this one command, the two witnesses differ in a single respect: what the *middle* cells of the column command. In the benign column the middle states are commanded onward toward $11$; in the diversion column each middle state is commanded to stay exactly where it is. That is the whole difference between a harmless race and a treacherous one — the middle cells decide every final behaviour of the machine, while the delays decide only which of them gets visited.' },
  { kind: 'para', text: 'Walk the benign column first — the non-critical witness. If the $y_1$ excitation path wins the race, the machine leaves $00$ and enters $10$; but the cell at $y = 10$ in this column also reads $Y = 11$, so $y_0$ is still commanded, the middle state cannot hold, and the machine moves on to $11$ — where excitation finally equals secondary, and it rests. If instead the $y_0$ path wins, the machine enters $01$ and finds the very same command, $Y = 11$, pushing it onward to the same destination. Both orders — $00 \to 10 \to 11$ and $00 \to 01 \to 11$ — land at the stable $11$. The middle states are springs, not traps: whichever one the race visits, it is ejected toward the common destination. The order changed the itinerary; it did not change the address.' },
  { kind: 'example', title: 'Illustration 1. Both race orders walked step by step', steps: [
    'Take the benign column first: the machine rests at $y = 00$, the input changes, and the new cell commands $Y = 11$ — both secondaries are due to rise, and nobody knows which path will deliver first.',
    'Now, let the $y_1$ path win: $y_1$ rises first, and the machine enters the total state $y = 10$.',
    'So, the cell at $y = 10$ in this column also commands $Y = 11$ — the middle state is unstable, $y_0$ is still commanded — and the machine moves on: $10 \to 11$.',
    'Check the resting condition at $11$: the column commands $Y = 11$ there, excitation equals secondary, so the machine rests — the $y_1$-first order is home.',
    'Now, rerun the race with the other winner: the $y_0$ path is faster, so the machine leaves $00$ into $y = 01$ instead.',
    'So, the cell at $y = 01$ commands the same $Y = 11$ — the same spring — and the machine moves $01 \to 11$, arriving at the very same stable state.',
    'Hence the first witness: the orders $00 \to 10 \to 11$ and $00 \to 01 \to 11$ share the destination $11$ — order does not matter, and this race is non-critical.',
    'Now, edit only the middle cells of the column — the diversion: let the cell at $y = 10$ command $Y = 10$, and the cell at $y = 01$ command $Y = 01$. The start cell is untouched; it still commands $Y = 11$.',
    'Take the $y_1$-first order again: the machine enters $10$, finds excitation equal to secondary — $Y = 10$ at $y = 10$ — and stops there: basin A.',
    'So, with the $y_0$-first order the machine enters $01$, finds $Y = 01$, and stops there instead: basin B.',
    'Hence the second witness: same start, same command $Y = 11$, two different resting states — the race is critical, and the final state is whichever delay happened to win.',
    'Check the taxonomy against both walks: in the first, every order reached the same stable $11$ — non-critical; in the second, the two orders settled apart — critical. The middle cells decided everything.',
  ], answer: 'The middle cells are the whole story. Unstable middles ($Y = 11$ throughout the column) push every order onward to the common stable $11$ — non-critical. Stable middles ($Y = 10$ at $y = 10$, $Y = 01$ at $y = 01$) trap each order in its own basin — critical, and the final state depends on the race order.' },
  { kind: 'figure', caption: 'The two race witnesses in the state plane of the secondary pair $y_1y_0$ (up flips $y_1$, right flips $y_0$). Left, the non-critical witness: from $y = 00$ with both excitations commanded $Y = 11$, the $y_1$-first order walks $00 \to 10 \to 11$ and the $y_0$-first order walks $00 \to 01 \to 11$ — the middle states are unstable springs, and both orders rest at the stable $11$. Right, the critical witness: same start, same command, but the middle states are stable traps; the $y_1$-first order settles in $10$ (basin A), the $y_0$-first order settles in $01$ (basin B), and the final state depends on the race order.', svg: dld82RacePathsSvg() },
  { kind: 'para', text: 'The critical witness deserves its own reading, because its failure is silent. Nothing oscillates, and nothing glitches for a few nanoseconds and then settles: the machine works *flawlessly* in whichever basin the race delivers it. A basin is a resting region of the state behaviour — the set of total states that drain into one particular stable state — and here there are two of them, basin A owned by the stable $10$ and basin B owned by the stable $01$. From either one, the machine will answer every subsequent input coherently and correctly, forever. The fault is that the flow table promised one machine and the metal built two: which of them you actually own was decided by a delay difference between two wires. The idealised analysis even admits a third outcome — the perfectly simultaneous change, $00 \to 11$ in a single hop — but that requires the two paths to be exactly equal, and we have already confessed that no two physical paths are. The tie is a mathematical limit the metal refuses to deliver; the race is always decided, always by physics, never by the logic we wrote.' },
  { kind: 'para', text: 'Read the two panels of the figure as one sentence and the whole classification falls out. Both witnesses start at $y = 00$; both are commanded $Y = 11$; both races run through the same two candidate orders — $y_1$ first or $y_0$ first. The panels differ only in the middle cells: springs on the left, traps on the right, and that difference alone separates the benign from the dangerous. The honest taxonomy follows at once, and the direction of the “if” matters. A race is non-critical exactly when **every possible order** of the secondary changes reaches the same stable state. It is not enough that some order behaves, nor that the faster wire won on the prototype: the audit is exhaustive or it is worthless. With two racing secondaries there are two orders to enumerate; with three secondaries racing there are more interleavings still — and the one order you declined to check is precisely the one the production batch will exercise.' },
  { kind: 'callout', tone: 'theorem', title: 'The honest taxonomy', text: 'A race is non-critical if and only if every possible order in which the racing secondary variables can change settles the machine in the same stable state. If even one order settles elsewhere, the race is critical, and the final state is decided by path delays rather than by logic. Classifying races from a transition table — enumerate the orders, never sample them — is a repeat mark in the GATE Digital Logic syllabus.' },
  { kind: 'table', caption: 'The two witnesses side by side: same start, same command, different middle cells — and that alone changes the verdict.', head: ['Witness', 'The middle cells of the column', '$y_1$-first order', '$y_0$-first order', 'Verdict'], rows: [
    ['Non-critical', 'at $10$: $Y = 11$; at $01$: $Y = 11$ — both unstable, commanded onward', '$00 \to 10 \to 11$', '$00 \to 01 \to 11$', 'both orders rest at $11$ — order does not matter'],
    ['Critical (the diversion)', 'at $10$: $Y = 10$; at $01$: $Y = 01$ — both middle states stable', '$00 \to 10$, and it stops', '$00 \to 01$, and it stops', 'rests at $10$ or at $01$ — the order decides the final state'],
  ] },
  { kind: 'callout', tone: 'warn', title: 'Order-sensitivity is physics writing your truth table', text: 'A critical race does not announce itself in the lab. If one path is reliably faster on your prototype, every test passes and the design review sees a working machine; change the manufacturing batch, the temperature or the routing, and the other path wins — same circuit, same input sequence, different final state. The audit question is therefore never “does this machine work?” but “does every order work?”. Lesson 8.3’s six-step analysis procedure turns the audit into a mechanical walk of the table; the examination hall asks exactly this question with a transition table in hand.' },
  { kind: 'para', text: 'The taxonomy is a diagnosis, and this diagnosis prescribes its own cure: since the delays cannot be equalised, refuse to demand simultaneity in the first place. That is a decision about *codes*, not about gates. Choose the secondary codes for the flow-table states so that every required transition changes exactly one secondary — in code terms, every required pair of states must sit at Hamming distance 1, the distance that counts the differing positions between two equal-length codes. Chapter 6.3 taught the same lesson in the synchronous dialect — the coding is logic, and there the assignment orbits moved the gate bill; here the coding decides whether a race exists at all. The figure below codes our four-state cycle $a \to b \to d \to c \to a$ both ways. The race-free coding — $a = 00$, $b = 01$, $d = 11$, $c = 10$ — walks the perimeter of the state square, every required pair an edge away, every step a single flip. The racing coding — $a = 00$, $b = 11$ — places one required transition on the diagonal at distance 2, and that transition must command both secondaries at once: the very race the first coding eliminates. The next section builds the adjacency requirement into a design procedure, and the section after it meets the hazard that no coding can remove — a single input reaching the machine along two unequal paths.' },
  { kind: 'figure', caption: 'The same four-state cycle $a \to b \to d \to c \to a$ coded two ways on the state square of the secondary pair. Left, the race-free coding $a = 00$, $b = 01$, $d = 11$, $c = 10$: every required transition sits on an edge of the square — Hamming distance 1 — so each step flips exactly one secondary and no race can occur. Right, the racing coding $a = 00$, $b = 11$: the required $a \to b$ transition spans the diagonal at Hamming distance 2, commanding both secondaries at once — the race the race-free coding eliminates.', svg: dld82AssignmentSvg() },
]
