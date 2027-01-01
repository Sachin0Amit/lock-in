
// ==================== seat 82 — part-dld82-a.ts ====================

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
  { kind: 'para', text: 'Lesson 8.1 closed with a promise. The promise was about *inputs*. Here is the game those rules play. You may move only one piece at a time, and you may move it only while the board is calm. Fundamental mode, the grown-up name, gives a circuit the same two disciplines of the circuit and its operator: only one input changes at a time, and it changes only while the circuit stands stable in its current total state. Both laws were pinned in 8.1’s census. Together they shrink the world we must study to one total state per step — the $4 \\times 4 = 16$-cell table of our two-input, two-secondary running example. But the promise never addressed the *response*. Watch closely. A single input change — perfectly legal, perfectly timed, on a perfectly stable machine — can deposit the circuit in a total state whose excitation differs from the present secondary state in **two** positions at once. Both secondary variables are then commanded to change *simultaneously*. What does the metal do with that word? Nothing in the fundamental-mode contract says. This whole lesson is the answer.' },
  { kind: 'para', text: 'The mechanism takes one sentence in 8.1’s vocabulary, so let me build it slowly. The transition table is drawn over input columns and secondary rows. Each cell holds the excitation vector $Y$. A total state is stable exactly where $Y = y$ — excitation equal to secondary, the machine at rest, like a see-saw that has finally stopped moving. Now start the machine in such a stable cell. Change one input. And suppose the new column’s cell at $y = 00$ commands $Y = 11$: both secondaries are due to rise at once. In the synchronous world this was unremarkable. The clock edge of chapter 6 commanded every flip-flop at the same instant, and the next edge sampled the settled result. Between the edges, nobody cared in what order the flip-flops had moved. That is why 6.3’s assignment-orbit census could judge a state coding purely by its price in gates and literals — *whether* the secondaries moved together was settled by the edge, never by the coding. Chapter 8 removes the clock, and with it that settlement. Each secondary is now its own feedback latch, refreshed through its own excitation path, at whatever instant its own path happens to deliver the command.' },
  { kind: 'para', text: 'Here is the physical confession: those paths are never equal, and no amount of engineering care makes them equal. $Y_1$ and $Y_0$ are computed by different gates. And 2.4’s gate census is the standing reminder that different gate counts mean different accumulated delays. Then different wires carry the two commands to their latches. Why do wire lengths differ? Because routes differ. One signal detours around an occupied region of the die or a crowded trace on the board, while its neighbour runs straight — and the two commands arrive separated by whatever that detour cost. Layer on the ordinary scatter of manufacture. No two transistors on the same die are truly identical, and the same die does not sit at the same temperature at both ends. So “simultaneously” becomes a word the metal has never once honoured. The machine, for its part, does not average the arrivals and does not wait for stragglers. At every instant it obeys whatever commands have already landed, and only those.' },
  { kind: 'para', text: 'So the secondaries race, and the race leaves a visible trail. The machine does not jump from $00$ to $11$ in one ideal hop. It occupies, briefly but genuinely, whichever total states the delay ordering hands it. Those intermediate states are real conduct — the output pins really do hold them. Exactly as the ripple counter of 7.2 really displayed $0110$, $0100$ and $0000$ on its way from $0111$ to $1000$. There the interim codes were the architecture made visible; here the interim states are the *delays* made visible. And the word “race” itself we have already met, in a smaller room. 6.1’s race-around condition set a level input against the gate’s own delay, and its three cures were three ways of refusing the contest. The secondary race of this section is that same contest promoted to the state level. Its cures, when they arrive, will rhyme with 6.1’s: do not let the contest be run at all.' },
  { kind: 'list', items: [
    '**Pulse-width discipline** (6.1) kept the input high for less than the loop delay, so the level could never chase itself. 8.1’s pulse mode is the same refusal at system scale — deliver changes as pulses, never as lingering levels.',
    '**The master-slave pair** (6.1) broke the feedback loop, so that no level could circulate. The asynchronous rhyme is breaking the *demand* for simultaneous secondaries — the race-free state assignment that section 3 builds.',
    '**Edge triggering** (6.1) sampled once per event and ignored everything between. Fundamental mode’s two laws — one change at a time, on a stable machine — are its level-side cousins, and they tame the inputs. But only the inputs. The response is still ours to police.',
  ] },
  { kind: 'callout', tone: 'insight', title: 'The clock was hiding the race', text: 'Chapters 6 and 7 never asked in which order two flip-flops arrived. They never needed to: the shared edge commanded all of them at once, and the next edge sampled the settled result. Delay inequality between secondaries cost setup margin — 7.5’s timing ledger — but never the correctness of the final state. Chapter 8 removes the clock and inherits every timing question it was hiding. From here on, *which secondary lands first* is part of the machine’s logic, whether we wrote that logic or not.' },
  { kind: 'terms', items: [
    { term: 'Race', def: 'the situation in which a single input change commands two or more secondary variables to change at the same time. The secondaries travel unequal gate-and-wire paths, so they cannot actually change together; the machine passes through whichever intermediate total states the delay ordering produces. In five-year-old words: two runners are told to leave together, they never quite do, and whoever leaves first picks the road.' },
    { term: 'Non-critical race', def: 'a race in which every possible order of the secondary changes settles the machine in the same stable state. The orders may tour different intermediate states on the way; the destination is independent of the order.' },
    { term: 'Critical race', def: 'a race in which the possible orders of the secondary changes do not all settle in the same stable state. At least one order is captured by a different stable state, so the final state of the machine depends on which path delay won.' },
    { term: 'Race-free assignment', def: 'a choice of secondary codes for the flow-table states under which every required state transition changes exactly one secondary variable. Every required pair of states sits at Hamming distance 1 — the codes differ in exactly one position — so no transition ever commands two secondaries at once, and no race can occur.' },
  ] },
  { kind: 'heading', text: 'Non-critical versus critical: meet the two witnesses' },
  { kind: 'para', text: 'Both witnesses begin identically, and that is exactly why they are worth showing as a pair. The machine rests in a stable state of some input column. The input changes. And the new column’s cell at $y = 00$ reads $Y = 11$ — both secondaries commanded to rise, neither delay yet known. Here is the code convention, and we keep it for the whole lesson: the pair is written $y_1y_0$, $y_1$ first. So the code $10$ means $y_1 = 1$ and $y_0 = 0$. From this one start, under this one command, the two witnesses differ in a single respect: what the *middle* cells of the column command. In the benign column the middle states are commanded onward toward $11$. In the diversion column each middle state is commanded to stay exactly where it is. That is the whole difference between a harmless race and a treacherous one. The middle cells decide every final behaviour of the machine; the delays decide only which of them gets visited.' },
  { kind: 'para', text: 'Walk the benign column first — the non-critical witness. Suppose the $y_1$ excitation path wins the race. The machine leaves $00$ and enters $10$. But the cell at $y = 10$ in this column also reads $Y = 11$, so $y_0$ is still commanded. The middle state cannot hold, and the machine moves on to $11$ — where excitation finally equals secondary, and it rests. Now rerun the race with the other winner. The $y_0$ path wins, so the machine enters $01$ and finds the very same command, $Y = 11$, pushing it onward to the same destination. Both orders — $00 \\to 10 \\to 11$ and $00 \\to 01 \\to 11$ — land at the stable $11$. Can you see the shape of it? The middle states are springs, not traps: whichever one the race visits, it is ejected toward the common destination. The order changed the itinerary; it did not change the address.' },
  { kind: 'example', title: 'Illustration 1. Both race orders walked step by step', steps: [
    'Take the benign column first: the machine rests at $y = 00$, the input changes, and the new cell commands $Y = 11$ — both secondaries are due to rise, and nobody knows which path will deliver first.',
    'Now, let the $y_1$ path win: $y_1$ rises first, and the machine enters the total state $y = 10$.',
    'So, the cell at $y = 10$ in this column also commands $Y = 11$ — the middle state is unstable, $y_0$ is still commanded — and the machine moves on: $10 \\to 11$.',
    'Check the resting condition at $11$: the column commands $Y = 11$ there, excitation equals secondary, so the machine rests — the $y_1$-first order is home.',
    'Now, rerun the race with the other winner: the $y_0$ path is faster, so the machine leaves $00$ into $y = 01$ instead.',
    'So, the cell at $y = 01$ commands the same $Y = 11$ — the same spring — and the machine moves $01 \\to 11$, arriving at the very same stable state.',
    'Hence the first witness: the orders $00 \\to 10 \\to 11$ and $00 \\to 01 \\to 11$ share the destination $11$ — order does not matter, and this race is non-critical.',
    'Now, edit only the middle cells of the column — the diversion: let the cell at $y = 10$ command $Y = 10$, and the cell at $y = 01$ command $Y = 01$. The start cell is untouched; it still commands $Y = 11$.',
    'Take the $y_1$-first order again: the machine enters $10$, finds excitation equal to secondary — $Y = 10$ at $y = 10$ — and stops there: basin A.',
    'So, with the $y_0$-first order the machine enters $01$, finds $Y = 01$, and stops there instead: basin B.',
    'Hence the second witness: same start, same command $Y = 11$, two different resting states — the race is critical, and the final state is whichever delay happened to win.',
    'Check the taxonomy against both walks: in the first, every order reached the same stable $11$ — non-critical; in the second, the two orders settled apart — critical. The middle cells decided everything.',
  ], answer: 'The middle cells are the whole story. Unstable middles ($Y = 11$ throughout the column) push every order onward to the common stable $11$ — non-critical. Stable middles ($Y = 10$ at $y = 10$, $Y = 01$ at $y = 01$) trap each order in its own basin — critical, and the final state depends on the race order.' },
  { kind: 'figure', caption: 'The two race witnesses in the state plane of the secondary pair $y_1y_0$ (up flips $y_1$, right flips $y_0$). Left, the non-critical witness: from $y = 00$ with both excitations commanded $Y = 11$, the $y_1$-first order walks $00 \\to 10 \\to 11$ and the $y_0$-first order walks $00 \\to 01 \\to 11$ — the middle states are unstable springs, and both orders rest at the stable $11$. Right, the critical witness: same start, same command, but the middle states are stable traps; the $y_1$-first order settles in $10$ (basin A), the $y_0$-first order settles in $01$ (basin B), and the final state depends on the race order.', svg: dld82RacePathsSvg() },
  { kind: 'para', text: 'The critical witness deserves its own reading, because its failure is silent. Nothing oscillates. Nothing glitches for a few nanoseconds and then settles. The machine works *flawlessly* in whichever basin the race delivers it. Picture a valley: rain that falls anywhere in it all drains to the same pond. A basin is that resting region of the state behaviour — the set of total states that drain into one particular stable state. Here there are two of them: basin A owned by the stable $10$, and basin B owned by the stable $01$. From either one, the machine will answer every subsequent input coherently and correctly, forever. So where is the fault? The flow table promised one machine, and the metal built two. Which of them you actually own was decided by a delay difference between two wires. The idealised analysis even admits a third outcome — the perfectly simultaneous change, $00 \\to 11$ in a single hop. But that requires the two paths to be exactly equal, and we have already confessed that no two physical paths are. The tie is a mathematical limit the metal refuses to deliver. The race is always decided, always by physics, never by the logic we wrote.' },
  { kind: 'para', text: 'Read the two panels of the figure as one sentence, and the whole classification falls out. Both witnesses start at $y = 00$. Both are commanded $Y = 11$. Both races run through the same two candidate orders — $y_1$ first or $y_0$ first. The panels differ only in the middle cells: springs on the left, traps on the right. That difference alone separates the benign from the dangerous. The honest taxonomy follows at once, and the direction of the “if” matters. A race is non-critical exactly when **every possible order** of the secondary changes reaches the same stable state. It is not enough that some order behaves. It is not enough that the faster wire won on the prototype. The audit is exhaustive, or it is worthless. With two racing secondaries there are two orders to enumerate. With three secondaries racing there are more interleavings still — and the one order you declined to check is precisely the one the production batch will exercise.' },
  { kind: 'callout', tone: 'theorem', title: 'The honest taxonomy', text: 'A race is non-critical if and only if every possible order in which the racing secondary variables can change settles the machine in the same stable state. If even one order settles elsewhere, the race is critical, and the final state is decided by path delays rather than by logic. In five-year-old words: two runners are told to start together. If every way of running the race ends at the same tree, the race was harmless. If one way ends at a different tree, the race is dangerous — the paths, not your logic, chose the tree. Classifying races from a transition table — enumerate the orders, never sample them — is a repeat mark in the GATE Digital Logic syllabus.' },
  { kind: 'table', caption: 'The two witnesses side by side: same start, same command, different middle cells — and that alone changes the verdict.', head: ['Witness', 'The middle cells of the column', '$y_1$-first order', '$y_0$-first order', 'Verdict'], rows: [
    ['Non-critical', 'at $10$: $Y = 11$; at $01$: $Y = 11$ — both unstable, commanded onward', '$00 \\to 10 \\to 11$', '$00 \\to 01 \\to 11$', 'both orders rest at $11$ — order does not matter'],
    ['Critical (the diversion)', 'at $10$: $Y = 10$; at $01$: $Y = 01$ — both middle states stable', '$00 \\to 10$, and it stops', '$00 \\to 01$, and it stops', 'rests at $10$ or at $01$ — the order decides the final state'],
  ] },
  { kind: 'callout', tone: 'warn', title: 'Order-sensitivity is physics writing your truth table', text: 'A critical race does not announce itself in the lab. If one path is reliably faster on your prototype, every test passes and the design review sees a working machine. Then change the manufacturing batch, the temperature or the routing, and the other path wins — same circuit, same input sequence, different final state. So the audit question is never “does this machine work?”. It is “does every order work?”. Lesson 8.3’s six-step analysis procedure turns the audit into a mechanical walk of the table. The examination hall asks exactly this question, with a transition table in hand.' },
  { kind: 'para', text: 'The taxonomy is a diagnosis, and this diagnosis prescribes its own cure. Since the delays cannot be equalised, refuse to demand simultaneity in the first place. That is a decision about *codes*, not about gates. Choose the secondary codes for the flow-table states so that every required transition changes exactly one secondary. In code terms: every required pair of states must sit at Hamming distance 1 — the distance that counts the differing positions between two equal-length codes. Chapter 6.3 taught the same lesson in the synchronous dialect. There the coding is logic, and the assignment orbits moved the gate bill; here the coding decides whether a race exists at all. The figure below codes our four-state cycle $a \\to b \\to d \\to c \\to a$ both ways. The race-free coding — $a = 00$, $b = 01$, $d = 11$, $c = 10$ — walks the perimeter of the state square. Every required pair sits an edge away, and every step is a single flip. The racing coding — $a = 00$, $b = 11$ — places one required transition on the diagonal at distance 2. That transition must command both secondaries at once: the very race the first coding eliminates. The next section builds the adjacency requirement into a design procedure. And the section after it meets the hazard that no coding can remove — a single input reaching the machine along two unequal paths.' },
  { kind: 'figure', caption: 'The same four-state cycle $a \\to b \\to d \\to c \\to a$ coded two ways on the state square of the secondary pair. Left, the race-free coding $a = 00$, $b = 01$, $d = 11$, $c = 10$: every required transition sits on an edge of the square — Hamming distance 1 — so each step flips exactly one secondary and no race can occur. Right, the racing coding $a = 00$, $b = 11$: the required $a \\to b$ transition spans the diagonal at Hamming distance 2, commanding both secondaries at once — the race the race-free coding eliminates.', svg: dld82AssignmentSvg() },
]

// ==================== seat 82 — part-dld82-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 8.2 — PART b (the middle third: 'Race-free state assignment',
// 'Essential hazards: the sequential hazard').
// Builders assigned to this part: dld82EssentialSvg (the essential-hazard
// delay diagram — two paths from one input, the walk 0 → 1 → 0, and the
// 3-vs-1 delay-order cure) and dld82StaticHazardSvg (the static-1 hazard
// timing chart — the 1 → 0 → 1 glitch with the gate traces).
// ---------------------------------------------------------------------------

/**
 * The essential-hazard delay diagram. Top panel: one input change
 * X: 0 → 1 reaches the excitation logic by two paths — the row-flip path
 * at delay 1 (arrives first) and the X-view path at delay 3 (the old X
 * lingers, arrives last) — so the logic computes on the stale mix (new row,
 * old X) and the secondary walks 0 → 1 → 0: two transitions from one
 * change. Bottom panel: the cure — the delay order enforced 3 vs 1 the safe
 * round, the row-flip path made the longest — and the single transition
 * 0 → 1 survives.
 */
export function dld82EssentialSvg(): string {
  return `<svg viewBox="0 0 780 700" role="img" aria-label="Two panels. Top: the essential hazard — one input change, X rising from 0 to 1, reaches the excitation logic by two paths, the row-flip path at delay 1 arriving first and the X-view path at delay 3 arriving last, so the secondary y walks 0 to 1 and back to 0, two transitions from one change. Bottom: the cure — the delay order enforced 3 versus 1 the safe round, the row-flip path made the longest, so the secondary moves 0 to 1 once and rests at 1." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="390" y="44" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">THE ESSENTIAL HAZARD — one input change, two paths, the order inverted</text>
  <rect x="52" y="74" width="88" height="44" rx="6" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1"/>
  <text x="96" y="93" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">input X</text>
  <text x="96" y="109" text-anchor="middle" font-size="12" fill="#1e293b">0 → 1</text>
  <rect x="480" y="68" width="200" height="84" rx="6" fill="#7c3aed" fill-opacity="0.10" stroke="#7c3aed" stroke-width="1"/>
  <text x="580" y="92" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">excitation logic</text>
  <text x="580" y="112" text-anchor="middle" font-size="11" fill="#64748b">computes Y from both views</text>
  <text x="580" y="134" text-anchor="middle" font-size="11" fill="#64748b">secondary: y</text>
  <path d="M 680 110 H 706" fill="none" stroke="#1e293b" stroke-width="2"/>
  <polygon points="706,106 706,114 714,110" fill="#1e293b"/>
  <text x="722" y="114" font-size="12" font-weight="600" fill="#1e293b">y</text>
  <path d="M 140 88 H 220 V 80 H 472" fill="none" stroke="#2563eb" stroke-width="2"/>
  <polygon points="472,76 472,84 480,80" fill="#2563eb"/>
  <path d="M 330 76 V 84" stroke="#2563eb" stroke-width="1.5"/>
  <text x="350" y="70" text-anchor="middle" font-size="11.5" fill="#2563eb">row-flip path — delay 1, arrives FIRST</text>
  <path d="M 140 104 H 170 V 200 H 540 V 160" fill="none" stroke="#d97706" stroke-width="2"/>
  <polygon points="536,160 544,160 540,152" fill="#d97706"/>
  <path d="M 250 196 V 204 M 350 196 V 204 M 450 196 V 204" stroke="#d97706" stroke-width="1.5"/>
  <text x="355" y="216" text-anchor="middle" font-size="11.5" fill="#d97706">X-view path — delay 3, the old X lingers, arrives LAST</text>
  <text x="142" y="286" text-anchor="end" font-size="11" fill="#64748b">y = 1</text>
  <text x="142" y="314" text-anchor="end" font-size="11" fill="#64748b">y = 0</text>
  <path d="M 150 310 H 300 V 282 H 470 V 310 H 690" fill="none" stroke="#1e293b" stroke-width="2"/>
  <circle cx="300" cy="282" r="3.5" fill="#2563eb"/>
  <circle cx="470" cy="310" r="3.5" fill="#dc2626"/>
  <text x="300" y="266" text-anchor="middle" font-size="11.5" fill="#2563eb">the intended 0 → 1</text>
  <text x="470" y="266" text-anchor="middle" font-size="11.5" fill="#dc2626">the spurious 1 → 0</text>
  <text x="595" y="302" text-anchor="middle" font-size="11.5" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">one change, two transitions — rests at 0</text>
  <path d="M 150 336 H 700" stroke="#1e293b" stroke-width="1.5"/>
  <path d="M 150 336 V 342 M 300 336 V 342 M 470 336 V 342" stroke="#1e293b" stroke-width="1.5"/>
  <text x="150" y="356" text-anchor="middle" font-size="11" fill="#64748b">t0 — X changes</text>
  <text x="300" y="356" text-anchor="middle" font-size="11" fill="#64748b">t1 — row flips</text>
  <text x="470" y="356" text-anchor="middle" font-size="11" fill="#64748b">t3 — X view lands</text>
  <text x="390" y="384" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">THE CURE — the delay order enforced, 3 vs 1 the safe round</text>
  <rect x="52" y="414" width="88" height="44" rx="6" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1"/>
  <text x="96" y="433" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">input X</text>
  <text x="96" y="449" text-anchor="middle" font-size="12" fill="#1e293b">0 → 1</text>
  <rect x="480" y="408" width="200" height="84" rx="6" fill="#7c3aed" fill-opacity="0.10" stroke="#7c3aed" stroke-width="1"/>
  <text x="580" y="432" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">excitation logic</text>
  <text x="580" y="452" text-anchor="middle" font-size="11" fill="#64748b">computes Y from both views</text>
  <text x="580" y="474" text-anchor="middle" font-size="11" fill="#64748b">secondary: y</text>
  <path d="M 680 452 H 706" fill="none" stroke="#1e293b" stroke-width="2"/>
  <polygon points="706,448 706,456 714,452" fill="#1e293b"/>
  <text x="722" y="456" font-size="12" font-weight="600" fill="#1e293b">y</text>
  <path d="M 140 428 H 220 V 420 H 472" fill="none" stroke="#d97706" stroke-width="2"/>
  <polygon points="472,416 472,424 480,420" fill="#d97706"/>
  <path d="M 330 416 V 424" stroke="#d97706" stroke-width="1.5"/>
  <text x="330" y="406" text-anchor="middle" font-size="11.5" fill="#d97706">X-view path — delay 1: the new X lands FIRST</text>
  <path d="M 140 444 H 170 V 540 H 540 V 500" fill="none" stroke="#2563eb" stroke-width="2"/>
  <polygon points="536,500 544,500 540,492" fill="#2563eb"/>
  <path d="M 250 536 V 544 M 350 536 V 544 M 450 536 V 544" stroke="#2563eb" stroke-width="1.5"/>
  <text x="355" y="556" text-anchor="middle" font-size="11.5" fill="#2563eb">row-flip path — delay 3: the affected path made the LONGEST</text>
  <text x="142" y="622" text-anchor="end" font-size="11" fill="#64748b">y = 1</text>
  <text x="142" y="650" text-anchor="end" font-size="11" fill="#64748b">y = 0</text>
  <path d="M 150 646 H 470 V 618 H 690" fill="none" stroke="#1e293b" stroke-width="2"/>
  <circle cx="470" cy="618" r="3.5" fill="#059669"/>
  <text x="560" y="604" text-anchor="middle" font-size="11.5" fill="#059669">the single transition 0 → 1 survives</text>
  <text x="300" y="634" text-anchor="middle" font-size="11.5" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">at t1 the new X is everywhere — no stale mix can form</text>
  <path d="M 150 668 H 700" stroke="#1e293b" stroke-width="1.5"/>
  <path d="M 150 668 V 674 M 300 668 V 674 M 470 668 V 674" stroke="#1e293b" stroke-width="1.5"/>
  <text x="150" y="688" text-anchor="middle" font-size="11" fill="#64748b">t0 — X changes</text>
  <text x="300" y="688" text-anchor="middle" font-size="11" fill="#64748b">t1 — new X seen</text>
  <text x="470" y="688" text-anchor="middle" font-size="11" fill="#64748b">t3 — row flips</text>
</svg>`
}

/**
 * The static-1 hazard timing chart. The input x falls 1 → 0 while y and z
 * are held at 1; the xy term drops at t1 (one AND delay), while x′ — and
 * then the x′z term — needs until t2 (inverter plus AND), so for one
 * gate delay the OR gate sees two zeros and the output f walks
 * 1 → 0 → 1: the 3-instant census [1, 0, 1] on a constant-1 function.
 */
export function dld82StaticHazardSvg(): string {
  return `<svg viewBox="0 0 780 460" role="img" aria-label="The static-1 hazard timing diagram. The input x falls from 1 to 0 while y and z are held at 1. The xy term drops at t1, while the inverted term x-prime-z rises only at t2 after the inverter and its AND gate respond, so the output f walks 1 to 0 to 1 — a zero-glitch one gate delay wide on a function that never changes value." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="390" y="38" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">THE STATIC-1 HAZARD — f = xy + x′z, held at y = z = 1, walks 1 → 0 → 1</text>
  <text x="390" y="58" text-anchor="middle" font-size="12" fill="#64748b">the 2-level delay model — one input change, three instants, a 0-glitch on a constant-1 function</text>
  <path d="M 250 76 V 374" stroke="#64748b" stroke-width="1" stroke-dasharray="3 4" opacity="0.5"/>
  <path d="M 340 76 V 374" stroke="#64748b" stroke-width="1" stroke-dasharray="3 4" opacity="0.5"/>
  <path d="M 430 76 V 374" stroke="#64748b" stroke-width="1" stroke-dasharray="3 4" opacity="0.5"/>
  <text x="142" y="106" text-anchor="end" font-size="12" fill="#1e293b">x — the input</text>
  <path d="M 150 92 H 250 V 112 H 700" fill="none" stroke="#1e293b" stroke-width="2"/>
  <circle cx="250" cy="112" r="3" fill="#2563eb"/>
  <text x="142" y="138" text-anchor="end" font-size="12" fill="#1e293b">y = 1 (held)</text>
  <path d="M 150 134 H 700" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <text x="142" y="180" text-anchor="end" font-size="12" fill="#1e293b">z = 1 (held)</text>
  <path d="M 150 176 H 700" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <text x="142" y="232" text-anchor="end" font-size="12" fill="#1e293b">x′ — rises at t1</text>
  <path d="M 150 238 H 340 V 218 H 700" fill="none" stroke="#1e293b" stroke-width="2"/>
  <text x="142" y="274" text-anchor="end" font-size="12" fill="#1e293b">xy — drops at t1</text>
  <path d="M 150 260 H 340 V 280 H 700" fill="none" stroke="#1e293b" stroke-width="2"/>
  <circle cx="340" cy="280" r="2.5" fill="#dc2626"/>
  <text x="142" y="316" text-anchor="end" font-size="12" fill="#1e293b">x′z — rises at t2</text>
  <path d="M 150 322 H 430 V 302 H 700" fill="none" stroke="#1e293b" stroke-width="2"/>
  <circle cx="430" cy="302" r="2.5" fill="#059669"/>
  <rect x="340" y="336" width="90" height="36" fill="#dc2626" fill-opacity="0.10"/>
  <text x="385" y="330" text-anchor="middle" font-size="11.5" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">the 0-glitch — one gate-delay wide</text>
  <text x="142" y="358" text-anchor="end" font-size="12" font-weight="600" fill="#2563eb">f — the output</text>
  <path d="M 150 344 H 340 V 364 H 430 V 344 H 700" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <circle cx="250" cy="344" r="3" fill="#2563eb"/>
  <circle cx="385" cy="364" r="3" fill="#dc2626"/>
  <circle cx="500" cy="344" r="3" fill="#059669"/>
  <path d="M 150 392 H 700" stroke="#1e293b" stroke-width="1.5"/>
  <path d="M 250 392 V 398 M 340 392 V 398 M 430 392 V 398" stroke="#1e293b" stroke-width="1.5"/>
  <text x="250" y="412" text-anchor="middle" font-size="11" fill="#64748b">t0 — x falls</text>
  <text x="344" y="412" text-anchor="middle" font-size="11" fill="#64748b">t1 — xy drops</text>
  <text x="434" y="412" text-anchor="middle" font-size="11" fill="#64748b">t2 — x′z rises</text>
  <text x="390" y="436" text-anchor="middle" font-size="12" fill="#1e293b">the function value never changes — both x values give f = 1 — yet the wire reads [1, 0, 1]</text>
</svg>`
}

// ---------------------------------------------------------------------------
// Blocks — the middle third of seat 8.2 (sections 3 and 4).
// ---------------------------------------------------------------------------

export const blocks82b: Block[] = [
  { kind: 'heading', text: 'Race-free state assignment: the adjacency requirement' },

  { kind: 'para', text: 'The critical race of the previous section is ugly, but it arrives with a gift: it is a design defect, not a fact of nature. We can never make two gate delays equal. Wire lengths differ, loads differ, no two fabricated gates are twins. So the race cannot be cured by wishing the delays into symmetry. It can be cured by making the race structurally impossible. Here is the lever: notice what a race actually needs. It needs two or more secondary variables changing at the same time. Remove that coincidence, and the race starves. Hence the load-bearing rule of asynchronous synthesis, the adjacency requirement: every required state transition — every arc of the state diagram — must be assigned codes that sit at Hamming distance 1, so that exactly one secondary variable changes on the move. The fundamental-mode contract of 8.1 promised one input change at a time. The assignment discipline now extends the same courtesy to the secondaries. One input change, one secondary change. And a single variable cannot race against itself, because there is no second runner on the track.' },

  { kind: 'terms', items: [
    { term: 'Race-free state assignment', def: 'A choice of binary codes for the states under which every required transition pair sits at Hamming distance 1, so exactly one secondary variable changes per transition and no race can form.' },
    { term: 'Adjacency requirement', def: 'The rule the assignment must obey: for every arc of the state diagram, the two codes it joins must differ in exactly one bit — adjacent corners of the secondary-variable cube.' },
    { term: 'Hamming distance', def: 'The number of bit positions in which two equal-length codes differ; two codes at Hamming distance 1 differ in exactly one position.' },
  ] },

  { kind: 'para', text: 'Now watch the rule do its work on the four-state cycle this lesson has been carrying: a → b → d → c → a. Assign the codes a = 00, b = 01, d = 11, c = 10, reading each pair as the secondary pair $(y_1, y_0)$. Then walk the cycle arc by arc. The a → b transition is 00 → 01: only $y_0$ moves. The b → d transition is 01 → 11: only $y_1$ moves. The d → c transition is 11 → 10: only $y_0$ moves again. The c → a transition is 10 → 00: only $y_1$ moves again. Every required pair sits at distance 1. Every move the machine is ever asked to make is a single-variable move. So the excitation logic re-settles one gate path at a time, and no second variable is ever racing the first toward a different corner. The four codes occupy the four corners of the state square, and the cycle runs the square’s perimeter: each step lands on an adjacent corner. The audit table below is the whole inspection, and it is short because the coding is good — four required transitions, four single-bit moves, zero simultaneous changes.' },

  { kind: 'table', caption: 'The race-free coding audit: a = 00, b = 01, d = 11, c = 10 on the cycle a → b → d → c → a — every required arc at Hamming distance 1',
    head: ['Required transition', 'Code move', 'Secondaries that change', 'Hamming distance'],
    rows: [
      ['a → b', '00 → 01', '$y_0$ only', '1'],
      ['b → d', '01 → 11', '$y_1$ only', '1'],
      ['d → c', '11 → 10', '$y_0$ only', '1'],
      ['c → a', '10 → 00', '$y_1$ only', '1'],
      ['the whole cycle', 'four arcs', 'never two at once', 'every arc at 1'],
    ] },

  { kind: 'formula', name: 'The adjacency requirement', latex: 'd(s_i,\\, s_j) \\;=\\; 1 \\quad \\text{for every required arc } s_i \\to s_j \\text{ of the state diagram}', note: 'The codes joined by any required transition must differ in exactly one bit. With one secondary changing per move, no two secondaries ever race — the coding itself is the cure.' },

  { kind: 'para', text: 'Now commit the sin deliberately, so you can watch it happen. Keep the same state cycle, the same flow table, the same intended behaviour — and assign the codes lazily, wiring a = 00 and b = 11. The a → b transition now sits at Hamming distance 2: both secondaries must change simultaneously. A machine leaving a is ordered to flip $y_0$ and $y_1$ at once. What happens next? The previous section has already shown it: one gate wins the delay race, the other loses, and the machine drifts through whichever intermediate corner the winner opens — 00 → 10 → 11 on one order, 00 → 01 → 11 on the other — settling wherever the silicon happens to steer it. Nothing in the state diagram changed between the two designs; only the codes moved. The race was manufactured by the coding choice, and a better coding unmakes it. That is the honest lesson of this whole step: the state assignment is not bookkeeping performed after the design. It is logic, in the strict sense that the excitation equations are functions of the codes. Change the codes and you have built a different machine, with different dynamics — not the same machine wearing different labels. And note how little it takes to hang the design: one arc at distance 2 — a single lazy pair of codes — is enough, because the machine is only as race-free as its worst required arc.' },

  { kind: 'para', text: 'The synchronous chapter taught this coding-is-logic lesson first. In 6.3’s assignment-orbit census we counted the ways to hang binary codes on a counter’s states. The 24 assignments of a four-state machine fold into a small census of orbits under the cube’s symmetries. The orbit you choose fixes the excitation logic wired between the flip-flops: some orbits give cheap gates, some give expensive ones. And not one of them changes the sequence the counter walks, because the clock walks it. The asynchronous edition of the lesson is harsher. Here the coding does not merely price the logic; it decides whether the machine races at all. An orbit choice that was an economy in chapter 6 is a correctness condition in chapter 8. Remove the clock, and the labels pasted on the states become the roads the machine must physically travel between them. The same census, read without a clock, turns from a cost table into a safety table.' },

  { kind: 'para', text: 'The honest footnote is that adjacency is a scarce resource. On the two-secondary state square, each corner touches only two neighbours. So a state that must reach three other states directly can never obtain all three transitions at distance 1 — the geometry refuses, no matter how the codes are shuffled. The standard escapes are exactly what they sound like. Grow a third secondary variable, and the cube gains a dimension: every corner gains a neighbour. Or route the crowded transition through an unused code as a planned transient stop, one single-bit move at a time. Both escapes cost hardware, and both enlarge the flow table — race freedom is bought, never free. Our four-state cycle is the friendly case. The cycle is exactly the perimeter of the state square, so the good coding exists, and the audit closes with every arc at 1. Bigger state graphs demand the same audit, with a growing risk that some arc will not fit. That is where the assignment step stops being routine and becomes design.' },

  { kind: 'heading', text: 'Essential hazards: the sequential hazard' },

  { kind: 'para', text: 'A race-free coding settles where the secondaries must go. But it says nothing about how the input’s own change travels through the network — and in that silence hides the last hazard of fundamental mode. Here is the picture. An input lead is not a single point; it is a fan of corridors, the fan-out the gate census of 2.4 priced gate by gate. The single change of X reaches many gates through many wires of different lengths. If two of those routes reconverge at the excitation logic carrying different delays, the logic briefly computes on a mixture the flow table never specified — part new view, part old. The census definition is precise: an essential hazard is caused by unequal delays along two or more paths from the same input. It is called essential because it belongs to the flow table itself. The excitation equations are correct at every stable total state; no rearrangement of the Boolean cover removes the defect. The combinational hazards of the next section are cover defects, and they take logic cures. This one is a timing defect in a machine whose logic is already right — and that distinction decides the cure before the witness even runs.' },

  { kind: 'terms', items: [
    { term: 'Essential hazard', def: 'The sequential hazard of fundamental mode: unequal delays along two or more paths from the same input make the machine execute a spurious extra transition — one input change, the walk 0 → 1 → 0. In five-year-old words: one shout travels two corridors of different length; if the wrong shout arrives first, the machine does the move twice.' },
    { term: 'Delay order', def: 'The enforced ranking of path delays that cures the essential hazard: the affected path is made the longest — 3 against 1 — so the new input view settles everywhere before the state row responds. In five-year-old words: send the important letter by the slowest post, so every door hears the news in the right order.' },
    { term: 'Static-1 hazard', def: 'The combinational cousin: a function that must hold 1 across an input change briefly reads 0 — the three-instant census [1, 0, 1] — because one cover term drops before the other rises.' },
  ] },

  { kind: 'para', text: 'The engine witness is almost embarrassingly small, and that is what makes it frightening. A fundamental-mode machine sits in a stable total state with input X = 0 and secondary y = 0. The design’s order reads: when X rises to 1, the secondary moves 0 → 1 once and rests. But the lead carrying X fans into two routes of different length. The short route — the row-flip path, delay 1 — carries the change into the logic that selects the state row. The long route — the X-view path, delay 3 — carries the same change into the gates that read the input itself, and it delivers late. While it lags, those gates still hold the old view of X as 0. So the machine computes, for one fatal interval, on the pair (new row, old X) — a combination no flow-table row ever specified. That unsolicited pair orders a second transition. The walk the engine records: 0 → 1 → 0. Two executed transitions from one intended change. The figure draws both routes, the inverted order that produces the double transition, and the enforced order that cures it.' },

  { kind: 'figure', caption: 'The essential hazard and its cure. Top: the one input change X: 0 → 1 reaches the excitation logic by two paths — the row-flip path at delay 1 and the X-view path at delay 3 — so the row flips before the new X view lands, the logic computes on the stale mix (new row, old X), and the secondary walks 0 → 1 → 0: two transitions from one change. Bottom: the cure enforces the delay order the safe round, 3 vs 1 — the row-flip path made the longest — and the single transition 0 → 1 survives.', svg: dld82EssentialSvg() },

  { kind: 'example', title: 'Illustration 2. The essential-hazard double transition, narrated instant by instant',
    steps: [
      'Take the machine at rest: input $X = 0$, secondary $y = 0$, and the excitation agrees with the state, $Y = 0$ — a stable total state. The design\'s order is explicit: when $X$ rises to 1, the secondary moves $0 \\to 1$ once and rests there.',
      'So $X$ rises — one change, on one lead, in a machine whose coding is race-free and whose excitation equations are correct at every stable point. The lead fans into two routes: the row-flip path, short, delay 1, into the row-selection logic; the X-view path, long, delay 3, into the gates that read $X$ itself.',
      'Now the first delivery, at time 1: the row-flip path arrives. The excitation logic sees the new row and drives the secondary upward: $0 \\to 1$ — exactly the intended move, on time and correct.',
      'Check what the logic computes at that instant: the row is new, but the X-view path still delivers the old view — it needs 3 units and only 1 has passed — so the gates read the pair (new row, old $X$), a combination the flow table never specified. That stale mix yields an excitation of 0, and the secondary is driven back down: $1 \\to 0$.',
      'Hence the ledger: one physical change of the input, two executed transitions of the secondary — the walk $0 \\to 1 \\to 0$ — and the machine settles at 0, the state that two changes of $X$ would have produced. The circuit has counted a single change as two; the intended single move $0 \\to 1$ never gets to rest.',
    ],
    answer: 'Intended walk 0 → 1; actual walk 0 → 1 → 0 — the spurious second transition fires because the old X view (delay 3) arrives after the state-row flip (delay 1), and the machine rests at 0, the state two input changes would give.' },

  { kind: 'para', text: 'The cure is the honest surprise of the topic: nothing in the logic changes. The excitation equations were correct at every stable point before the fix, and they remain correct after it. What was wrong was the order in which the two views arrived. So the fix enforces that order: make the affected path the longest. Slow the row-flip route to 3 units while the X-view route answers in 1. Now every gate holds the new X view before the row is allowed to flip; the stale mix can never form; the single intended transition 0 → 1 survives, exactly as ordered. The pinned delay order is 3 vs 1, and the trade it encodes is real: the cure is controlling delays, not adding logic. In practice that means buffer delay on the affected route, a deliberately lengthened wire, or a topology in which the safe order holds by construction. And it means accepting that the row flip now waits three units where one used to do. An asynchronous machine sells speed as its whole advantage over the clocked discipline of chapters 6 and 7. The essential-hazard cure spends some of that speed to buy correctness. Every handshake interface on COA’s doorstep encodes the same discipline: wire the views so the order can never invert.' },

  { kind: 'callout', tone: 'warn', title: 'The hazard you cannot gate out', text: 'An essential hazard survives every rewrite of the excitation equations. The cover is already correct at every stable total state; what is wrong is the arrival order of two views of one input. Before signing off a fundamental-mode design, trace every input to every secondary through every path and check the delay order: the input’s own view must settle everywhere before the state row responds. If one route can outrun another, no Karnaugh cleverness and no added gate will save the machine. Slow the affected path (the pinned order 3 vs 1), or redraw the topology. The GATE exam’s hazard questions bank on exactly this distinction: cover defects take logic cures, timing defects take delay cures.' },

  { kind: 'para', text: 'The essential hazard has a combinational cousin, and setting the two side by side shows exactly what the feedback loop adds. Hold $f = xy + x\'z$ at $y = z = 1$: for both values of $x$ the function evaluates to 1, so the wire must simply stay 1 through an $x$ change. Yet when $x$ falls, the $xy$ term drops promptly, while the $x\'z$ term waits out the inverter and then its own AND gate. For that gap the OR gate sees two zeros: the wire walks 1 → 0 → 1, the three-instant census [1, 0, 1], a 0-glitch on a function that never changed value. Now compare the two defects. The static-1 glitch is a wire event that recovers to the correct 1. The essential hazard is a state event that does not recover, because the feedback loop remembers the mis-step and settles the machine in the wrong place. Store a glitch, and it becomes an error. The next section finishes the family portrait: the consensus cure (the redundant term $yz$, agreeable with $f$ on all 8 rows yet holding the wire at 1 through the gap), the static-0 dual on $g = (x + y)(x\' + z)$, and the dynamic hazards named. The timing diagram below draws the static-1 witness at gate level — read it against the essential-hazard figure above. It is the same two-unequal-routes story, but the combinational wire forgives what the sequential loop does not.' },

  { kind: 'figure', caption: 'The static-1 hazard in the two-level delay model. With y = z = 1 held constant, the input x falls at t0; the xy term drops at t1 while x′ — and then the x′z term — needs until t2, so the output f walks 1 → 0 → 1: the three-instant census [1, 0, 1] on a function that never changes value. The wire recovers to the correct 1 — the essential-hazard machine of the previous figure does not.', svg: dld82StaticHazardSvg() },
]

// ==================== seat 82 — part-dld82-c.ts ====================

// CS RUN 31 · seat 8.2 Races and the Essential Hazards · PART c
// Sections 5-7 + the quiz block (V-DLD82) + the exercises block.
// Builders assigned by the orchestrator: dld82ConsensusSvg(), dld82StaticZeroSvg().


/* ------------------------------------------------------------------ */
/* Solution-figure builders (part-c registry names — must match)      */
/* ------------------------------------------------------------------ */

/**
 * The consensus bridge panel. Top: the uncovered wire of f = xy + x'z
 * walks 1 -> 0 -> 1 (the census [1, 0, 1]) because the xy gate drops
 * before the x'z gate answers. Bottom: the yz term holds the wire at 1
 * through the gap.
 */
export function dld82ConsensusSvg(): string {
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  return `<svg viewBox="0 0 680 400" role="img" aria-label="Two timing panels. Top: without the cover, the output of f = xy + x′z walks 1, 0, 1 across the x-change gap. Bottom: with the yz term added, the wire holds 1 throughout.">
<text x="120" y="34" ${font} font-size="13" font-weight="600" fill="#1e293b">No cover: f = xy + x′z walks 1 → 0 → 1</text>
<line x1="200" y1="48" x2="200" y2="252" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="290" y1="48" x2="290" y2="252" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="430" y1="48" x2="430" y2="252" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<rect x="290" y="206" width="140" height="36" fill="#dc2626" opacity="0.12"/>
<path d="M 120 70 H 200 V 90 H 660" fill="none" stroke="#64748b" stroke-width="2"/>
<path d="M 120 118 H 290 V 138 H 660" fill="none" stroke="#1e293b" stroke-width="2"/>
<path d="M 120 186 H 430 V 166 H 660" fill="none" stroke="#1e293b" stroke-width="2"/>
<path d="M 120 214 H 290 V 234 H 430 V 214 H 660" fill="none" stroke="#dc2626" stroke-width="2"/>
<text x="112" y="84" text-anchor="end" ${font} font-size="12" fill="#1e293b">x</text>
<text x="112" y="132" text-anchor="end" ${font} font-size="12" fill="#1e293b">xy gate</text>
<text x="112" y="180" text-anchor="end" ${font} font-size="12" fill="#1e293b">x′z gate</text>
<text x="112" y="228" text-anchor="end" ${font} font-size="12" fill="#1e293b">f = xy + x′z</text>
<circle cx="255" cy="214" r="3.5" fill="#dc2626"/>
<circle cx="360" cy="234" r="3.5" fill="#dc2626"/>
<circle cx="470" cy="214" r="3.5" fill="#dc2626"/>
<text x="255" y="206" text-anchor="middle" ${font} font-size="11" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">1</text>
<text x="360" y="252" text-anchor="middle" ${font} font-size="11" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">0</text>
<text x="470" y="206" text-anchor="middle" ${font} font-size="11" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">1</text>
<text x="200" y="270" text-anchor="middle" ${font} font-size="11" fill="#64748b">x falls</text>
<text x="290" y="270" text-anchor="middle" ${font} font-size="11" fill="#64748b">xy drops</text>
<text x="430" y="270" text-anchor="middle" ${font} font-size="11" fill="#64748b">x′z rises</text>
<text x="560" y="270" text-anchor="middle" ${font} font-size="11" fill="#64748b">the census [1, 0, 1]</text>
<line x1="120" y1="290" x2="660" y2="290" stroke="#64748b" stroke-width="1" stroke-dasharray="2 4"/>
<text x="120" y="312" ${font} font-size="13" font-weight="600" fill="#1e293b">With the yz cover: the wire holds 1 through the gap</text>
<line x1="290" y1="320" x2="290" y2="384" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="430" y1="320" x2="430" y2="384" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<rect x="290" y="326" width="140" height="58" fill="#059669" opacity="0.10"/>
<line x1="120" y1="338" x2="660" y2="338" stroke="#d97706" stroke-width="2"/>
<line x1="120" y1="374" x2="660" y2="374" stroke="#059669" stroke-width="2"/>
<text x="112" y="342" text-anchor="end" ${font} font-size="12" fill="#1e293b">yz = 1</text>
<text x="112" y="378" text-anchor="end" ${font} font-size="12" fill="#1e293b">cured f = 1</text>
<text x="360" y="360" text-anchor="middle" ${font} font-size="11" fill="#059669" paint-order="stroke" stroke="#ffffff" stroke-width="3">yz holds 1 through the gap</text>
</svg>`
}

/**
 * The static-0 dual. Top: the uncovered wire of g = (x + y)(x' + z) with
 * y = z = 0 walks 0 -> 1 -> 0 (the dual census [0, 1, 0]) because both OR
 * gates read 1 mid-transition. Bottom: the consensus factor (y + z) clamps
 * the wire at 0 through the gap.
 */
export function dld82StaticZeroSvg(): string {
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  return `<svg viewBox="0 0 680 400" role="img" aria-label="Two timing panels. Top: without the cover, the output of g = (x + y)(x′ + z) walks 0, 1, 0 across the x-change gap. Bottom: with the (y + z) factor multiplied in, the wire stays 0 throughout.">
<text x="120" y="34" ${font} font-size="13" font-weight="600" fill="#1e293b">No cover: g = (x + y)(x′ + z) walks 0 → 1 → 0</text>
<line x1="200" y1="48" x2="200" y2="252" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="290" y1="48" x2="290" y2="252" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="430" y1="48" x2="430" y2="252" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<rect x="290" y="206" width="140" height="36" fill="#dc2626" opacity="0.12"/>
<path d="M 120 90 H 200 V 70 H 660" fill="none" stroke="#64748b" stroke-width="2"/>
<path d="M 120 138 H 290 V 118 H 660" fill="none" stroke="#1e293b" stroke-width="2"/>
<path d="M 120 166 H 430 V 186 H 660" fill="none" stroke="#1e293b" stroke-width="2"/>
<path d="M 120 234 H 290 V 214 H 430 V 234 H 660" fill="none" stroke="#dc2626" stroke-width="2"/>
<text x="112" y="84" text-anchor="end" ${font} font-size="12" fill="#1e293b">x</text>
<text x="112" y="132" text-anchor="end" ${font} font-size="12" fill="#1e293b">(x + y) gate</text>
<text x="112" y="180" text-anchor="end" ${font} font-size="12" fill="#1e293b">(x′ + z) gate</text>
<text x="112" y="228" text-anchor="end" ${font} font-size="12" fill="#1e293b">g (no cover)</text>
<circle cx="255" cy="234" r="3.5" fill="#dc2626"/>
<circle cx="360" cy="214" r="3.5" fill="#dc2626"/>
<circle cx="470" cy="234" r="3.5" fill="#dc2626"/>
<text x="255" y="252" text-anchor="middle" ${font} font-size="11" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">0</text>
<text x="360" y="206" text-anchor="middle" ${font} font-size="11" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">1</text>
<text x="470" y="252" text-anchor="middle" ${font} font-size="11" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">0</text>
<text x="200" y="270" text-anchor="middle" ${font} font-size="11" fill="#64748b">x rises</text>
<text x="290" y="270" text-anchor="middle" ${font} font-size="11" fill="#64748b">(x + y) rises</text>
<text x="430" y="270" text-anchor="middle" ${font} font-size="11" fill="#64748b">(x′ + z) falls</text>
<text x="560" y="270" text-anchor="middle" ${font} font-size="11" fill="#64748b">the dual census [0, 1, 0]</text>
<line x1="120" y1="290" x2="660" y2="290" stroke="#64748b" stroke-width="1" stroke-dasharray="2 4"/>
<text x="120" y="312" ${font} font-size="13" font-weight="600" fill="#1e293b">With the (y + z) factor: the wire stays 0</text>
<line x1="290" y1="320" x2="290" y2="384" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="430" y1="320" x2="430" y2="384" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<rect x="290" y="326" width="140" height="58" fill="#059669" opacity="0.10"/>
<line x1="120" y1="338" x2="660" y2="338" stroke="#d97706" stroke-width="2"/>
<line x1="120" y1="374" x2="660" y2="374" stroke="#059669" stroke-width="2"/>
<text x="112" y="342" text-anchor="end" ${font} font-size="12" fill="#1e293b">(y + z) = 0</text>
<text x="112" y="378" text-anchor="end" ${font} font-size="12" fill="#1e293b">cured g = 0</text>
<text x="360" y="360" text-anchor="middle" ${font} font-size="11" fill="#059669" paint-order="stroke" stroke="#ffffff" stroke-width="3">(y + z) = 0 clamps the wire</text>
</svg>`
}

/* ------------------------------------------------------------------ */
/* Blocks — sections 5, 6, 7, then the quiz and the exercises           */
/* ------------------------------------------------------------------ */

export const blocks82c: Block[] = [
  { kind: 'heading', text: 'Combinational hazards recap (the level cousins)' },

  {
    kind: 'para',
    text: 'Strip the feedback loop out of an asynchronous machine, and the delay physics keeps misbehaving. Picture a doorbell that rings, hushes for one blink, and rings again — all from one press. That is the kind of mischief this section names. A **hazard** is a momentary output glitch — a spurious 0, a spurious 1, or a spurious extra transition — produced by unequal path delays inside a combinational network whose steady-state truth table is perfectly correct. The qualifier matters, and it is the whole personality of this section: nothing here is wrong at rest; everything here is wrong in motion. It is the same correct-at-rest, defective-in-transition theme the race witnesses and the essential hazard of the previous section already exposed. The census names three kinds. A **static-1 hazard** dips a should-stay-1 wire down to 0. A **static-0 hazard** spikes a should-stay-0 wire up to 1. And a **dynamic hazard** delivers three output transitions where one was intended. Chapter 2 built these two-level AND-OR and OR-AND networks as the standard forms. Chapter 8 is where their hidden timing bill comes due, because an asynchronous machine — unlike the clocked machines of chapter 7 — reads the wire at every instant.',
  },
  {
    kind: 'para',
    text: 'The static-1 witness fits in one hand. Take $f = xy + x\'z$ with $y = z = 1$ pinned high: the steady-state function collapses to $f = x + x\' = 1$, a constant 1 for both values of $x$. So the wire is not supposed to move at all when $x$ changes. Now build $f$ as the natural two-level AND-OR network, and let $x$ fall from 1 to 0. The $xy$ gate sees the new level after one gate delay and drops to 0. The $x\'z$ path is slower — the inverter must flip first, and only then can its AND gate answer. So there is an interval in which the $xy$ gate has already dropped, the $x\'z$ gate has not yet risen, both product gates read 0, and the OR gate faithfully reports $0 + 0 = 0$. The wire walks 1 → 0 → 1. Sample it at the three instants — before the fall, inside the gap, after the slow gate answers — and the census reads $[1, 0, 1]$: a 0-glitch on a constant-1 function. The truth table cannot see it. A machine that is watching the wire certainly can.',
  },
  {
    kind: 'table',
    caption: 'The 8-row consensus identity — the cover column never disagrees with the original, and the $yz$ column is never the sole 1.',
    head: ['$x$', '$y$', '$z$', '$xy$', "$x'z$", '$yz$', "$xy + x'z$", "$xy + x'z + yz$"],
    rows: [
      ['0', '0', '0', '0', '0', '0', '0', '0'],
      ['0', '0', '1', '0', '1', '0', '1', '1'],
      ['0', '1', '0', '0', '0', '0', '0', '0'],
      ['0', '1', '1', '0', '1', '1', '1', '1'],
      ['1', '0', '0', '0', '0', '0', '0', '0'],
      ['1', '0', '1', '0', '0', '0', '0', '0'],
      ['1', '1', '0', '1', '0', '0', '1', '1'],
      ['1', '1', '1', '1', '0', '1', '1', '1'],
    ],
  },
  {
    kind: 'para',
    text: 'The cure is one redundant gate, and its name is the **consensus term**. Two product terms that disagree on exactly one variable and agree on the rest have a consensus: the product of the literals they share. Here $xy$ and $x\'z$ disagree on $x$, so their consensus is $yz$. Add it, and the cover becomes $f = xy + x\'z + yz$. The table above prices the addition in logic: nothing, on all 8 rows. The two function columns agree everywhere, because $yz$ reads 1 only on rows where one of the original terms already reads 1. But now watch the gap. With $y = z = 1$ the new gate outputs 1 for both values of $x$, so through the transition gap the OR gate reads $0 + 0 + 1$ instead of $0 + 0$: the consensus term bridges the gap, and the wire never dips. Notice the honest contrast with the essential hazard of the previous section. There, no added logic helped, and the cure was delay ordering — making the affected path the longest. Here the delays are left alone, and logic does the work. The two cures are duals of engineering intent, not of algebra.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. the consensus cure on the static-1 witness',
    steps: [
      "Take $f = xy + x'z$ built as a two-level AND-OR network, with $y = z = 1$ pinned high, and let $x$ fall from 1 to 0.",
      "So, while $x = 1$ the $xy$ gate reads 1 and the $x'z$ gate reads 0 — the OR holds the wire at 1, and the steady-state function is $x + x' = 1$ either way.",
      "Now, the fall reaches the two product gates at different times: the $xy$ gate drops after one gate delay, while the $x'z$ path must wait for the inverter to flip and then for its AND gate to answer.",
      "Check the three instants: before the fall the wire reads 1; inside the gap both product gates read 0, so the wire reads 0; after the slow path answers it reads 1 — the census $[1, 0, 1]$, a 0-glitch on a constant-1 function.",
      "Now, add the consensus term: $f = xy + x'z + yz$. With $y = z = 1$ the new gate outputs 1 for both values of $x$ — it cannot blink while $x$ changes.",
      "Hence through the gap the OR reads $0 + 0 + 1 = 1$ and the wire holds 1 at all three instants: the hazard is gone, and the 8-row identity promises the function never changed at all.",
    ],
    answer:
      "The consensus term $yz$ is redundant on all 8 rows yet holds the wire at 1 through the x-change gap — the static-1 hazard is removed without touching the function.",
  },
  {
    kind: 'derivation',
    title: 'Why the consensus term is redundant',
    statement:
      "The cover $xy + x'z + yz$ equals the original $xy + x'z$ on every input row — the algebra behind the 8-row identity in the table.",
    steps: [
      {
        label: 'Start from the cover',
        formula: "xy + x'z + yz",
        explanation:
          "The added term is the consensus of the pair $xy$ and $x'z$: the two products disagree on $x$ and share the literals $y$ and $z$.",
      },
      {
        label: 'Multiply the new term by 1',
        formula: "yz = yz(x + x') = xyz + x'yz",
        explanation:
          "Split $yz$ on the identity $x + x' = 1$ — a step that changes nothing, since the multiplier is identically 1.",
      },
      {
        label: 'Absorb the pieces',
        formula: "xy + xyz = xy(1 + z) = xy",
        explanation:
          "Each new piece is covered by an old one: $xy + xyz = xy(1 + z) = xy$, and likewise $x'z + x'yz = x'z(1 + y) = x'z$.",
      },
      {
        label: 'Collect the survivors',
        formula: "xy + x'z",
        explanation: 'Nothing new survives the absorption — the cover collapses back to the original expression.',
      },
    ],
    result:
      "Hence $xy + x'z + yz = xy + x'z$: the $yz$ term is redundant on all 8 rows — logically free, yet with $y = z = 1$ it is the bridge that holds the wire at 1 through the gap.",
  },
  {
    kind: 'para',
    text: "Every SOP story has a POS mirror, and duality writes this one for free. Take $g = (x + y)(x' + z)$ with $y = z = 0$ pinned low: the steady-state function collapses to $g = x \\cdot x' = 0$, a constant 0 for both values of $x$. Let $x$ rise from 0 to 1. The $(x + y)$ OR gate answers after one gate delay and reads 1. The $(x' + z)$ path — waiting behind the inverter — still reads its old 1. For one interval both sum gates read 1, the AND gate faithfully reports $1 \\cdot 1 = 1$, and the wire walks 0 → 1 → 0: the dual census $[0, 1, 0]$, a 1-glitch on a constant-0 function. The cure is the dual of the cure. Multiply in the consensus **factor** $(y + z)$, giving $g = (x + y)(x' + z)(y + z)$. With $y = z = 0$ the factor reads 0 for both values of $x$ and clamps the product at 0 through the gap. The third cousin needs only a name here: a **dynamic hazard** shows three output transitions where one was intended — 1 → 0 → 1 → 0 when a single 1 → 0 was meant. It requires at least three unequally delayed paths reconverging on one gate. The consensus covers tame the static pair; the dynamic case resists a one-gate fix. That is one more reason the discipline of the next section exists.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The hazard taxonomy is a repeat mark',
    text: "The Digital Logic section of GATE returns to this table, and the marks go to clean classification. Static-1: a 0-glitch on a wire that should hold 1 — SOP territory; the cure is to add the consensus term. Static-0: a 1-glitch on a wire that should hold 0 — POS territory; the cure is to multiply in the consensus factor. Dynamic: three transitions where one was intended. Essential: the sequential kind — unequal delays along two paths from one input, cured by delay ordering, not by logic. Here is the classic trap: calling every glitch a race. Races run between secondary variables inside a feedback machine, while hazards live in the combinational cloud. And when a paper asks why a useless-looking gate sits in a netlist, the pinned answer travels well: the consensus term is redundant on all 8 rows — its entire job is the transient.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Static-1 hazard',
        def: "A transient 0-glitch on a combinational wire whose steady-state value should stay 1 across an input change. The witness $f = xy + x'z$ with $y = z = 1$ walks the census $[1, 0, 1]$; the cure is the consensus term $yz$.",
      },
      {
        term: 'Static-0 hazard',
        def: "The dual: a transient 1-glitch on a wire that should stay 0. The witness $g = (x + y)(x' + z)$ with $y = z = 0$ walks $[0, 1, 0]$; the cure is the consensus factor $(y + z)$. In five-year-old words: the wire should lie flat at 0, but for one blink it pops up to 1.",
      },
      {
        term: 'Dynamic hazard',
        def: 'Three output transitions where one was intended; it needs three or more unequally delayed paths reconverging on one gate, and a consensus cover does not automatically remove it. In five-year-old words: one nudge, and the wire wobbles three times before it settles.',
      },
      {
        term: 'Consensus term',
        def: "The redundant product of the literals shared by two product terms that disagree on exactly one variable: for $xy$ and $x'z$ the consensus is $yz$ — logically free on all 8 rows, physically the bridge that holds the wire through the transition. In five-year-old words: a spare bridge the map never needs — until the river swells.",
      },
      {
        term: 'Consensus factor',
        def: "The POS dual of the consensus term: for $(x + y)$ and $(x' + z)$ the consensus factor is $(y + z)$; multiplying it in removes the static-0 hazard without changing the function.",
      },
    ],
  },
  {
    kind: 'formula',
    name: 'The consensus cover law',
    latex: "xy + x'z = xy + x'z + yz",
    note: 'Redundant on all 8 rows of the truth table, yet with $y = z = 1$ the $yz$ term holds the wire at 1 through the x-change gap — the static-1 cover.',
  },

  { kind: 'heading', text: 'Why the clock won (the honest close)' },

  {
    kind: 'para',
    text: 'Now the honest close, and it is a story about blindness. In 6.1 the race-around condition had three cures — pulse-width discipline, the master-slave pair, edge triggering — and edge triggering won. Why? Because it turned the question of when the state may change into one global decision. Scaled to whole machines, that decision is the clock, and its power is a blind window. Think of a teacher who checks the room only at fixed moments: between the checks, anything can happen unseen. The flip-flops of a synchronous machine sample only inside the setup-and-hold window of 7.5 around each clock edge. Between edges, the combinational cloud may glitch as wildly as it pleases, because no storage element is looking. The design obligation shrinks to timing closure — every path settles before the next edge — and every hazard of this chapter is thereby rendered harmless. The asynchronous machine enjoys no blind window. It is level-sensitive, correct in fundamental mode at every instant, so every glitch on a feedback-relevant wire is a real event — a captured 0-glitch, a spurious spike, an essential-hazard double move. Races, essential hazards, static glitches: the itemized bill the clock was quietly paying all along.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The engineering ledger',
    text: 'Asynchronous logic buys speed: it responds the moment its gates settle — no clock period, no idle waiting, no clock tree to feed. The clock buys correctness-by-construction: storage reads only at edges, so any transient that settles before the edge never happened. Neither column is free. The asynchronous designer pays in verification. The machine must be right at every instant, and its races, essential hazards and static glitches must be cured by hand — one adjacency coding, one delay order, one consensus cover at a time. The synchronous designer pays in speed — the period is set by the slowest path — and in the power and skew of the clock network itself. Read both columns before choosing. The honest answer is usually both, in different corners of the same system.',
  },
  {
    kind: 'para',
    text: 'None of this makes asynchronous design a museum piece; it earns its keep exactly where a clock cannot reach. Picture the corners. An **arbiter corner** — two requesters, one resource, and no clock on hand to serialize the requests — must decide in fundamental mode, and the arbiter problem you will meet again in computer organization is built right there. A **low-power wait** — a clocked machine burns its clock tree while polling a flag that changes once a second, while an asynchronous waiter sits perfectly still until the request arrives — spends nothing while idle. A **handshake interface** — a request and an acknowledge crossing between two domains that no single clock governs — is asynchronous by definition, and it stands on the doorstep of computer organization. Fundamental mode, races, race-free coding, hazard covers: the toolkit of this chapter is the working toolkit for precisely these corners.',
  },

  { kind: 'heading', text: 'Close' },

  {
    kind: 'para',
    text: 'This lesson took the clock away and watched what fell out: races critical and non-critical, the race-free assignment that removes them, the essential hazard with its delay-order cure, and the combinational cousins with their consensus covers. The next lesson, 8.3, turns the inventory into a procedure — the six-step analysis that labels the feedback paths, writes the excitation equations, plots the transition table, circles the stable cells, names the states into a flow table, and writes the output equations. Auditing a fundamental-mode circuit for races and hazards stops being an art and becomes a checklist — the same disciplined census spirit as the six-step procedure of 4.1. Chapter 9 then hands the whole problem to the synthesis flow: the tool inserts hazard covers automatically, and the consensus term you added by hand in this lesson appears in its netlist by construction. For the GATE lens, keep the classification cold. Critical versus non-critical races, the Hamming-distance-1 requirement, and the static, dynamic and essential hazard taxonomy are repeat marks. And the favorite exam question is which cure fits which defect — answered by the list below.',
  },
  {
    kind: 'list',
    items: [
      'A critical race — the final state depends on the order the secondaries flip: re-code the states so every required transition sits at Hamming distance 1 (the race-free assignment).',
      'An essential hazard — unequal delays along two paths from the same input: enforce the delay order and make the affected path the longest; no added logic helps.',
      "A static-1 hazard — the wire dips to 0 where it should hold 1: add the consensus term ($yz$ on the witness $xy + x'z$).",
      "A static-0 hazard — the wire spikes to 1 where it should hold 0: multiply in the consensus factor ($(y + z)$ on the dual $(x + y)(x' + z)$).",
      'A dynamic hazard — three transitions where one was intended: balance the reconvergent paths, or let the sampling discipline of the clock hide the transient.',
      'A glitch between clock edges — invisible to a synchronous machine, fatal to a fundamental-mode machine that must be right at every instant.',
    ],
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: "In the 2-level delay model, the wire of $f = xy + x'z$ with $y = z = 1$ is sampled at three instants as $x$ falls from 1 to 0. What is the census?",
        options: ['$[0, 1, 0]$', '$[1, 0, 1]$', '$[1, 1, 0]$', '$[0, 0, 1]$', '$[1, 0, 0]$'],
        answer: 1,
        explain:
          "Correct is $[1, 0, 1]$. Before the fall, the $xy$ gate holds the wire at 1. Inside the gap, the $xy$ gate has already dropped, while the slower $x'z$ path (inverter, then AND) has not yet answered — so both product gates read 0. Once the slow gate rises, the wire returns to 1. That is a 0-glitch on a constant-1 function, since with $y = z = 1$ the steady-state value is $x + x' = 1$ for both values of $x$. $[0, 1, 0]$ is the census of the static-0 dual, not of this witness. $[1, 1, 0]$ and $[0, 0, 1]$ end or begin at the wrong level — the steady state is 1 on both sides of the change. $[1, 0, 0]$ would mean the slow path never answers, but the $x'z$ gate does rise once the inverter settles.",
      },
      {
        q: "The consensus cure for the static-1 hazard on $f = xy + x'z$ adds which term?",
        options: ['$xz$', "$x'y$", '$y + z$', "$y'z'$", '$yz$'],
        answer: 4,
        explain:
          "Correct is $yz$: the consensus of the pair $xy$ and $x'z$ — product terms that disagree on $x$ and share $y$ and $z$ — is the product of the shared literals. With $y = z = 1$ it reads 1 for both values of $x$, so it holds the wire at 1 through the gap. And it is redundant on all 8 rows, so the function is untouched. $xz$ changes the function — it is 1 on the row $x = 1, z = 1, y = 0$ where $f = 0$. $x'y$ likewise changes it — 1 on the row $x = 0, y = 1, z = 0$ where $f = 0$. $y + z$ is the cure of the dual, a consensus factor for the POS form; an OR of two literals is not a product term at all. $y'z'$ reads 1 only when $y = z = 0$, exactly when the witness is not on stage — it never bridges anything.",
      },
      {
        q: "The static-0 dual is $g = (x + y)(x' + z)$ with $y = z = 0$. What does the wire do when $x$ rises from 0 to 1, and what is the cure?",
        options: [
          "It walks $0 \\to 1 \\to 0$; multiply in the consensus factor $(y + z)$",
          "It walks $1 \\to 0 \\to 1$; add the consensus term $yz$",
          "It walks $0 \\to 1 \\to 0$; add the consensus term $yz$",
          "It walks $1 \\to 0 \\to 1$; multiply in the consensus factor $(y + z)$",
          'It stays $0$ throughout; no cure is needed',
        ],
        answer: 0,
        explain:
          "Correct: with $y = z = 0$ the steady-state function is $g = x \\cdot x' = 0$. The $(x + y)$ OR gate rises as soon as $x$ does, while the $(x' + z)$ path — waiting behind the inverter — still reads its old 1. For one interval both sum gates read 1, the AND emits 1, and the wire walks 0 → 1 → 0: the dual census $[0, 1, 0]$. The cure is the dual cure: multiply in the consensus factor $(y + z)$, which reads 0 for both values of $x$ when $y = z = 0$ and clamps the wire at 0. The two options that walk $1 \\to 0 \\to 1$ quote the static-1 census — backwards for a constant-0 wire. Adding the term $yz$ is the wrong algebra. As a factor here it is not redundant, because it forces 0 on the row $x = 0, y = 1, z = 0$ where $g = 1$, so it would change the function instead of merely bridging the gap. And the wire does not stay 0 — the glitch is real between the two gate responses.",
      },
      {
        q: 'A dynamic hazard is best described as:',
        options: [
          'A hazard that appears only in circuits whose inputs change while a clock is high',
          'A 0-glitch on a wire whose steady-state value should be 1',
          'A 1-glitch on a wire whose steady-state value should be 0',
          'Three output transitions where one was intended',
          'A race between two secondary variables inside a feedback loop',
        ],
        answer: 3,
        explain:
          'Correct: a dynamic hazard is three output transitions where one was intended — for instance 1 → 0 → 1 → 0 when a single 1 → 0 was meant. It needs three or more unequally delayed paths reconverging on one gate. The 0-glitch on a should-stay-1 wire is the static-1 hazard, the $[1, 0, 1]$ witness of this section. The 1-glitch on a should-stay-0 wire is the static-0 dual — those are the level cousins, where the intended output level never changes. A race between two secondary variables inside a feedback loop is the sequential defect this lesson opened with — races live in the machine, hazards in the combinational cloud. And a dynamic hazard needs no clock at all: it is a delay phenomenon. That is exactly why the asynchronous machine must respect it at every instant, while a synchronous one can sample it away.',
      },
      {
        q: 'Which line of the engineering ledger between asynchronous and synchronous design is the honest one?',
        options: [
          'Asynchronous logic is strictly faster, so the clock is obsolete',
          'The clock buys speed and asynchronous logic buys correctness',
          'Asynchronous logic buys speed by responding as soon as gates settle; the clock buys correctness-by-construction at its edges',
          'Asynchronous machines are hazard-free because they have no clock to glitch',
          'A synchronous machine must be correct at every instant, like an asynchronous one',
        ],
        answer: 2,
        explain:
          'Correct: that is the ledger. The asynchronous machine reacts the moment its gates settle — no clock period, no idle waiting — but it must be correct at every instant, because every glitch is a real event. The clocked machine hands correctness to the sampling discipline: flip-flops read only at edges, so any transient that settles before the edge is invisible. The claim that asynchronous logic is strictly faster overstates one column. The speed is real, but so is the verification bill — which is why the clock dominates general-purpose machines. The option that gives the clock speed and asynchronous logic correctness swaps the ledger: the clock buys correctness-by-construction and pays in speed, since the period is set by the slowest path. Asynchronous machines are not hazard-free — they are the designs that must live with every hazard. And it is the asynchronous machine that must be right at every instant; the synchronous one only at its edges.',
      },
    ],
  },

  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: "Walk the static-1 witness. For $f = xy + x'z$ built as a two-level AND-OR network with $y = z = 1$, let $x$ fall from 1 to 0. Give the wire census at the three instants and name the defect.",
            solution: [
              "Take $f = xy + x'z$ with $y = z = 1$ pinned high, so the steady-state function is $f = x + x' = 1$ for both values of $x$ — the wire is meant to sit at a constant 1 through the change.",
              "So, while $x = 1$ the $xy$ gate reads 1, the $x'z$ gate reads 0, and the OR holds the wire at 1.",
              "Now, let $x$ fall: the $xy$ gate sees the new level after one gate delay and drops to 0, but the $x'z$ path must wait for the inverter to flip and then for its AND gate to answer — it is the slower path.",
              "Check the three instants: before the fall the wire reads 1; inside the gap both product gates read 0, so the wire reads 0; after the slow path answers the wire reads 1 — the census $[1, 0, 1]$.",
              "Hence the defect is a 0-glitch on a constant-1 function — a static-1 hazard, caught by the 3-instant census even though the steady-state truth is perfect.",
            ],
            answer: 'The census is $[1, 0, 1]$ — a static-1 hazard on the constant-1 witness.',
            figures: [
              {
                caption:
                  "the top panel — the $xy$ gate drops before the $x'z$ gate answers, and the wire walks $[1, 0, 1]$ across the gap",
                svg: dld82ConsensusSvg(),
              },
            ],
          },
          {
            q: "Apply the consensus cure to the witness of the previous question: add the consensus term, verify the 8-row identity, and explain why the bridge works only in motion.",
            solution: [
              "Take the cover $f = xy + x'z + yz$; the new term is the consensus of the pair $xy$ and $x'z$ — the two products disagree on $x$ and share $y$ and $z$, so the consensus is the product of the shared literals.",
              "So, check redundancy row by row: $yz$ reads 1 only where $y = z = 1$, that is on the rows $011$ and $111$ — and on both rows the original already reads 1 (via $x'z$ on $011$, via $xy$ on $111$), so the two function columns agree on all 8 rows.",
              "Now, check the bridge in motion: with $y = z = 1$ the $yz$ gate outputs 1 for both values of $x$, so it cannot blink while $x$ changes.",
              "Check the gap instant: when the $xy$ gate has dropped and the $x'z$ gate has not yet answered, the OR reads $0 + 0 + 1 = 1$ instead of $0 + 0$ — the wire never dips.",
              "Hence the cover is logically free and dynamically decisive: the function is untouched on all 8 rows, and the transient glitch is gone — one extra gate buys correctness at every instant.",
            ],
            answer:
              "The cover $xy + x'z + yz$ equals $xy + x'z$ on all 8 rows, and with $y = z = 1$ the $yz$ term holds the wire at 1 through the gap.",
            figures: [
              {
                caption:
                  'the bottom panel — the $yz$ term holds the wire at 1 while the two original gates swap roles across the gap',
                svg: dld82ConsensusSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "The static-0 dual. For $g = (x + y)(x' + z)$ with $y = z = 0$, let $x$ rise from 0 to 1. Derive the wire census and the cure by duality.",
            solution: [
              "Take $g = (x + y)(x' + z)$ with $y = z = 0$ pinned low, so the steady-state function is $g = x \\cdot x' = 0$ for both values of $x$ — the wire is meant to sit at a constant 0.",
              "So, while $x = 0$ the $(x + y)$ gate reads 0 and the $(x' + z)$ gate reads 1; the AND holds the wire at 0.",
              "Now, let $x$ rise: the $(x + y)$ OR gate answers after one gate delay, while the $(x' + z)$ path — waiting behind the inverter — still reads its old 1; for one interval both sum gates read 1 and the AND emits $1 \\cdot 1 = 1$.",
              "Check the three instants: 0 before the rise, 1 inside the interval where both sum gates read 1, 0 after the slow gate falls — the dual census $[0, 1, 0]$, a 1-glitch on a constant-0 function.",
              "Now, the cure by duality: multiply in the consensus factor, giving $g = (x + y)(x' + z)(y + z)$; with $y = z = 0$ the factor reads 0 for both values of $x$ and clamps the wire at 0 through the gap.",
              "Hence the static-0 hazard is removed without changing the function on any row — the mirror image of the term-shaped cure on the SOP side.",
            ],
            answer: 'The census is $[0, 1, 0]$; the cure is the consensus factor $(y + z)$ multiplied into the product.',
            figures: [
              {
                caption:
                  'the dual walk and its clamp — both sum gates read 1 mid-transition, and the $(y + z)$ factor holds the wire at 0',
                svg: dld82StaticZeroSvg(),
              },
            ],
          },
          {
            q: 'Classify the four defects and give each cure in one line. (a) From $y = 00$ with excitations $Y = 11$, the order 00 → 10 → 11 and the order 00 → 01 → 11 both settle at the stable 11. (b) One input change should move a secondary from 0 to 1 once; unequal delays from that single input make the machine walk 0 → 1 → 0. (c) $f = xy + x\'z$ with $y = z = 1$ walks $[1, 0, 1]$ when $x$ changes. (d) $g = (x + y)(x\' + z)$ with $y = z = 0$ walks $[0, 1, 0]$ when $x$ changes.',
            solution: [
              'Take (a): the final state is the same stable 11 whichever secondary flips first, so the order does not matter — a non-critical race; the cure is nothing at all, or a race-free assignment (every required transition at Hamming distance 1) to banish the whole class.',
              'So, take (b): a single input change produces the spurious double move 0 → 1 → 0 because two paths from the same input deliver their views in the wrong order — an essential hazard; the cure is delay ordering, making the affected path the longest.',
              "Now, (c): a 0-glitch on a constant-1 combinational wire — a static-1 hazard; the cure is the consensus term $yz$, redundant on all 8 rows yet bridging the gap.",
              "Check (d): a 1-glitch on a constant-0 combinational wire — the static-0 dual; the cure is the consensus factor $(y + z)$ multiplied into the product.",
              'Hence the taxonomy sorts by where the defect lives (feedback machine versus combinational cloud) and by what moves (secondary variables versus one wire level); the dynamic hazard — three transitions where one was intended — appears in none of the four, which is exactly why it is the odd cousin of the census.',
            ],
            answer:
              '(a) non-critical race; (b) essential hazard, delay-order cure; (c) static-1 hazard, consensus term; (d) static-0 hazard, consensus factor.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "Prove the cover is free. Starting from $xy + x'z + yz$, show algebraically that the consensus term is redundant, and explain why a term that never changes the function is still worth a gate.",
            solution: [
              "Take the cover $xy + x'z + yz$ and isolate the new term: write $yz = yz \\cdot 1 = yz(x + x') = xyz + x'yz$, using the identity $x + x' = 1$.",
              "So, the cover becomes $xy + x'z + xyz + x'yz$; now absorb each new piece into an old one: $xy + xyz = xy(1 + z) = xy$ and $x'z + x'yz = x'z(1 + y) = x'z$.",
              "Now, collect the survivors: nothing new is left — the cover collapses back to $xy + x'z$, so the identity $xy + x'z = xy + x'z + yz$ holds on every row.",
              'Check the count: the truth table has 8 rows, and on all 8 the two columns agree — the census that pins the term as logically free.',
              "Hence the engineering point: redundancy is a statement about steady states, but the hazard is a transient — with $y = z = 1$ the $yz$ gate outputs 1 for both values of $x$ and never blinks while the two original gates swap, so the gate buys correctness at every instant at the price of one product term.",
            ],
            answer:
              "The identity $xy + x'z = xy + x'z + yz$ makes the term redundant on all 8 rows; its value is transient — it bridges the gap.",
          },
          {
            q: 'The blind window. A synchronous controller shows a visible glitch on the scope between clock edges, yet every functional test passes. Explain why, and what changes if the same combinational cloud feeds the level-sensitive input of a fundamental-mode machine instead.',
            solution: [
              'Take the scope trace at face value: the wire really does walk $1 \\to 0 \\to 1$ (or the dual) between edges — the static hazard is present in the hardware, not an artifact of the instrument.',
              'So, ask what samples it: the flip-flops of the controller are edge-triggered, and by the setup-and-hold discipline of 7.5 they read the cloud only in the window around each clock edge.',
              'Now, check the glitch against the window: it appears and settles well before the next edge, so no storage element ever sees it — between edges the synchronous machine is blind, which is why every test passes.',
              'Now, the asynchronous contrast: the fundamental-mode machine is level-sensitive at every instant — its latches and feedback loops treat the glitch as a real input event, and the machinery of this chapter (races, essential hazards) says exactly how that turns into a spurious state change.',
              "So, the asynchronous designer must fix the cloud itself: add the consensus cover (the term $yz$ or the dual factor $(y + z)$) so the wire never blinks, or enforce the delay order on the offending paths.",
              'Hence the ledger in one line: the clock buys correctness-by-construction by refusing to look between edges; the asynchronous machine earns its speed by agreeing to be right at every instant.',
            ],
            answer:
              'The edge-triggered sampler never looks between edges, so the settled glitch is invisible; the level-sensitive machine would capture it, so the cloud itself must be cured.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 8.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson82: Lesson = {
  id: 'dld-races-essential-hazards',
  number: '8.2',
  title: 'Races and the Essential Hazards',
  concepts: ['the race defined: two secondaries commanded to change simultaneously', 'non-critical versus critical: the order-sensitivity taxonomy', 'the two witnesses: both orders to 11 versus the diversion to different basins', 'the race-free assignment: adjacency at Hamming distance 1', 'the essential hazard: unequal delays along two paths from one input', 'the essential-hazard cure: make the affected path the longest', 'the combinational cousins: static-1, static-0 and dynamic hazards with the consensus cure'],
  objectives: ['define a race, and explain why no two physical delays can ever be made equal', 'classify a race from its two variable orders, using the honest taxonomy', 'build a race-free coding for a state-transition cycle', 'narrate the essential-hazard double transition, and its delay-order cure', 'apply the consensus term to a static-1 hazard, and prove its 8-row redundancy', 'state the static-0 dual, and name the dynamic hazard'],
  prerequisites: ['dld-designing-without-the-clock', 'dld-state-reduction-assignment', 'dld-flip-flops-triggering'],
  sources: ['cs-dld-mano-ch6', 'cs-dld-async-census'],
  blocks: [...blocks82a, ...blocks82b, ...blocks82c],
}
