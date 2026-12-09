import type { Block } from '../../../src/data/library/types'

// Seat 6.4 — part a: SVG builder (the allocation ladder) + the FIRST third of the lesson.
// Pinned ground: pins-os6.txt §D (the frame-allocation census — equal: simple, ignores
// need; proportional: by size, still ignores locality; the working-set model: actual
// demand — the honest ladder). House palette (vivid warm only): structure strokes
// #16a34a, primary ink #166534, mid text #65a30d, captions/teals #0d9488 / #0f766e,
// connectors/ticks #d97706, accents #ea580c, warning #dc2626, panels #fef3c7 / #ffedd5,
// separators #fcd34d, faint grids #5eead4; white only inside filled shapes.

function os64AllocationLadderSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string): string => {
    const ang = Math.atan2(y2 - y1, x2 - x1)
    const hx = x2 - 7 * Math.cos(ang)
    const hy = y2 - 7 * Math.sin(ang)
    const p2x = hx - 4.2 * Math.sin(ang)
    const p2y = hy + 4.2 * Math.cos(ang)
    const p3x = hx + 4.2 * Math.sin(ang)
    const p3y = hy - 4.2 * Math.cos(ang)
    return (
      `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="1.8"/>` +
      `<polygon points="${x2},${y2} ${p2x},${p2y} ${p3x},${p3y}" fill="${color}"/>`
    )
  }
  const rung = (
    x: number,
    y: number,
    n: string,
    title: string,
    b1: string,
    b2: string,
    knows: string,
    verdict: string,
    verdictFill: string,
  ): string =>
    `<rect x="${x}" y="${y}" width="216" height="124" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>` +
    `<circle cx="${x + 24}" cy="${y + 24}" r="12" fill="#ea580c"/>` +
    `<text x="${x + 24}" y="${y + 28.5}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">${n}</text>` +
    `<text x="${x + 44}" y="${y + 29}" font-size="12" font-weight="700" fill="#166534" ${halo}>${title}</text>` +
    `<text x="${x + 14}" y="${y + 56}" font-size="11.5" fill="#0f766e" ${halo}>${b1}</text>` +
    `<text x="${x + 14}" y="${y + 74}" font-size="11.5" fill="#0f766e" ${halo}>${b2}</text>` +
    `<text x="${x + 14}" y="${y + 98}" font-size="11.5" font-weight="700" fill="#0f766e" ${halo}>${knows}</text>` +
    `<text x="${x + 14}" y="${y + 116}" font-size="11.5" font-weight="700" fill="${verdictFill}" ${halo}>${verdict}</text>`
  return `<svg viewBox="0 0 780 396" role="img" aria-label="The allocation ladder with three rungs: equal allocation gives every process the same share, m over n frames, and ignores need; proportional allocation divides by declared size and still ignores locality; the working-set model divides by measured demand WSS, the pages actually in use — the honest rung." ${font}>
<text x="390" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#166534">THE ALLOCATION LADDER — WHO GETS HOW MANY FRAMES?</text>
<text x="390" y="45" text-anchor="middle" font-size="11.5" fill="#0f766e">three ways to divide a fixed pile of m frames among n processes — each rung knows more than the one below</text>
${rung(28, 232, '1', 'EQUAL ALLOCATION', 'every process receives the same', 'count: m / n frames', 'KNOWS: the head-count (n)', 'IGNORES: need entirely', '#dc2626')}
${arrow(246, 257, 278, 257, '#d97706')}
${rung(282, 158, '2', 'PROPORTIONAL ALLOCATION', 'shares follow the declared', 'size sᵢ: aᵢ = m · sᵢ / Σ sᵢ', 'KNOWS: the declared size', 'IGNORES: locality', '#dc2626')}
${arrow(500, 183, 532, 183, '#d97706')}
${rung(536, 84, '3', 'THE WORKING-SET MODEL', 'shares follow the measured', 'demand: WSSᵢ — pages in use', 'KNOWS: the measured demand', 'IGNORES: nothing it can see', '#166534')}
<rect x="560" y="62" width="140" height="20" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
<text x="630" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c">the honest rung</text>
<text x="390" y="384" text-anchor="middle" font-size="11" font-style="italic" fill="#0f766e">the ladder climbs from counting heads to weighing declarations to measuring use — only the top rung sees the process</text>
</svg>`
}

export const blocks64a: Block[] = [
  { kind: 'heading', text: 'The Question the Census Left Open: Who Gets How Many Frames?' },
  {
    kind: 'para',
    text: 'Lesson 6.3 ended with a debt. Its replacement census priced the policies — FIFO 12 faults, LRU 15, clock 15 on our string, with LRU falling to 12 on four frames — but every one of those walks ran at a fixed frame count, as though the number had fallen from the sky. It fell from nowhere: somebody chose it. Where 6.3 priced the policies per process, this seat prices the frames — who gets how many of them, and what happens when the honest answer is “not enough to go around.” The question sounds administrative. It is the most dangerous question in the chapter.',
  },
  {
    kind: 'para',
    text: 'Start from what the pile actually is. The machine owns a fixed number of frames; the operating system claims the first share for its own code, its data and the page tables themselves; what remains is the shareable pool that 6.3’s free-frame list drew from. Chapter 3 supplies the other half of the arithmetic: the degree of multiprogramming — how many processes the long-term scheduler keeps resident at once — is a dial the system turns, trading coverage and switch overhead against the memory each resident process consumes. Raise the degree and the same pile divides thinner; lower it and frames go begging. Frame allocation is where those two levers meet: the scheduler decides how many hands reach for the pile, and the allocator decides how the pile is divided among them.',
  },
  {
    kind: 'para',
    text: 'The question is also newer than it looks. In 6.1’s world — contiguous allocation — the division was written on the wall of memory itself: one block per process, holes between them, and the disease was fragmentation. Paging chopped that world into frames, and virtual memory made residency optional, so the division became a running decision: not “where does this process’s block sit?” but “how many frames does it hold this instant, and who decided?” The allocator is the heir of 6.1’s placement question, translated from space to count — and the disease it can now catch is the mirror of fragmentation: not memory wasted between processes, but memory spread too thin across them.',
  },
  {
    kind: 'para',
    text: 'The allocator also inherits a promise 6.3 made lightly: over-commitment. Virtual memory’s opening bet was that the sum of the address spaces may exceed physical memory precisely because the sum of the needs rarely does — the system admits more processes than could ever be fully resident and trusts locality to keep the resident sets sufficient. The bet is sound exactly as long as the resident sets cover the neighborhoods; the moment they stop covering them, the same over-commitment becomes the precondition of a collapse. Frame allocation is where that promise is kept or broken — the arithmetic of “enough.”',
  },
  {
    kind: 'para',
    text: 'The census we are about to take has three rungs, and the rungs differ in what the allocator knows. Equal allocation knows only how many processes there are; proportional allocation adds one fact — how large each process declares itself — and divides accordingly; the working-set model goes further and measures what each process actually uses. That third fact is the only one that can keep a process out of the disease this lesson is named for. The ladder climbs from counting heads to weighing declarations to measuring use, and the view from the top is the only honest one.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'A census of knowledge',
    text: 'Every allocation scheme is a census of what the allocator knows about the processes it serves. Equal allocation counts heads. Proportional allocation weighs declarations. The working-set model reads the reference stream itself — the only witness that cannot lie about need. When you meet an allocator in the wild, do not ask whether it is fair; ask what it knows.',
  },
  { kind: 'heading', text: 'The Allocation Ladder: Three Answers to One Division' },
  {
    kind: 'para',
    text: '**Equal allocation** is the simplest division imaginable: with $m$ shareable frames and $n$ resident processes, every process receives $m/n$ frames, and any remainder stays on the free-frame list for faults to consume. The scheme costs nothing to compute, offends nobody, and fails quietly whenever needs differ — a text editor and a database engine receive identical shares of a pile one of them barely touches and the other starves for. Fairness of shares is not fitness of shares: the census verdict is that equal allocation ignores need entirely, dividing by head-count as though every process were every other process. Its honest use is as the floor of simplicity — the rung that works only when all processes happen to want roughly the same.',
  },
  {
    kind: 'para',
    text: '**Proportional allocation** adds one fact: size. Each process declares an address space of $s_i$ pages, and the frames follow the declarations — process $i$ receives $a_i = m \\cdot s_i / \\sum s_i$ frames, so a process that declares twice the space receives twice the share, and a priority refinement can tilt the same formula by importance instead. Yet the fact it adds is the wrong one. A declaration is a promise about capacity, not a measurement of use, and 6.3’s opening bet — that most of most address spaces is idle — makes declared size a poor proxy for demand: a huge program touching five pages receives a huge share it will never touch, while a small hot program receives a small share it cannot live without. The census verdict: proportional allocation still ignores locality — it weighs promises where the honest rung weighs pages.',
  },
  {
    kind: 'para',
    text: 'Before any division happens, the architecture sets a floor beneath it. A single machine instruction may touch several pages at once — the fetched instruction can straddle a page boundary, and an instruction with two memory operands can pull on two more pages — so there is a **minimum frame count** below which an instruction cannot complete even when its process holds every frame it was granted. Allocate below the floor and the process faults to fetch, evicts what it just fetched to serve the fault, and faults on it again: a loop with no exit, because no replacement policy can supply frames that were never granted. 6.3’s restartability discussion — the instruction that must run identically a second time — is exactly why the floor is architecture-set rather than policy-set. Every scheme in the census therefore allocates at least the minimum to each process, and the interesting division happens above that floor.',
  },
  {
    kind: 'figure',
    caption:
      'The allocation ladder: equal allocation divides the m shareable frames by head-count — m/n each — and ignores need; proportional allocation divides by declared size, $a_i = m \\cdot s_i / \\sum s_i$, and still ignores locality; the working-set model divides by measured demand, the pages the window says are actually in use — the honest rung, the only one that sees the process.',
    svg: os64AllocationLadderSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read all three rungs on the pinned trace.',
    steps: [
      'Take our pinned trace — twenty references touching five distinct pages — and ask each rung of the ladder how many frames this process should receive.',
      'So, the equal rung answers before it hears the question: $m/n$, whatever the trace does, whatever the process is — head-count is its only input.',
      'Now, the proportional rung answers by declaration: the trace touches five pages, but the declared address space may be any size at all, and declarations measure capacity — capacity says nothing about which pages the run actually touches.',
      'Check the working-set rung, the one that reads the reference stream itself: measured over a window of $\\Delta = 10$ references, this trace’s demand peaks at five pages — the number this lesson computes in full below.',
      'Hence the verdict: only the third rung’s answer meets the trace’s actual need — the first two can be right only by accident.',
    ],
    answer:
      'equal: $m/n$ regardless of need · proportional: a share of the declaration · the working set: 5 — the measured peak.',
  },
  {
    kind: 'table',
    caption: 'The frame-allocation census',
    head: ['Rung', 'Divides by', 'Ignores', 'The honest reading'],
    rows: [
      ['Equal allocation', 'head-count — m/n each', 'need entirely', 'simple, and blind by design'],
      ['Proportional allocation', 'declared size — $a_i = m \\cdot s_i / \\sum s_i$', 'locality', 'weighs promises, not use'],
      ['The working-set model', 'measured demand — $WSS_i$', 'nothing the window can see', 'the honest ladder'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Fair shares are not fitting shares',
    text: 'Equal division has a seductive defense — it is fair. But fairness between processes is not fitness for processes: when needs differ, an equal division starves the needy and over-feeds the idle, and the over-fed share is not harmless, because every frame parked on a cold process is a frame denied to a hot one. The disease this invites has a name, and the next section gives it. Treat $m/n$ as what it is — the simplest census, not the honest one.',
  },
  {
    kind: 'para',
    text: 'One census column remains: where may a replacement policy find its victims? Under **local replacement**, a faulting process can evict only its own pages, so whatever it suffers stays its own; under **global replacement**, the hunt is system-wide, and a starving process can steal frames from anyone. Global is the common default because it uses the whole pile flexibly — a fault grabs the best victim wherever the page sits. But when allocation goes wrong and a process falls below its working set, global replacement turns one process’s starvation into everybody’s: each theft pushes another process below its own set, and the storm spreads process to process. Local replacement contains the fire — a thrashing process thrashes alone — at the price of leaving cold frames stranded inside cold processes.',
  },
  {
    kind: 'para',
    text: 'Allocation is not a one-time handshake, either. The population changes hour by hour — processes exit and surrender their frames, processes fork and copy-on-write demands fresh ones, phases end and needs shrink — so the allocator is forever re-dividing: the census runs at every admission, every exit, every re-sizing of a share. On modern machines the census also grows a WHERE column: under **non-uniform memory access** (NUMA), frames are not all equal — a frame near the process’s CPU costs less to touch than one across the interconnect — so the allocator must mind distance as well as count. The three rungs survive every one of these extensions; only the arithmetic gains a place.',
  },
  {
    kind: 'para',
    text: 'Even the honest rung, then, needs a measurement before it can act: “what the process actually uses” must become something countable. That measurement is the working set — but watching the disease before measuring the cure is this lesson’s honest order. The next section follows a healthy machine as it talks itself into collapse, one reasonable decision at a time. The collapse is not bad luck; it is what the ladder’s blind rungs do when the degree climbs.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'degree of multiprogramming',
        def: 'the number of processes the long-term scheduler keeps resident at once — chapter 3’s dial, traded against the memory each resident process consumes; raise it and the same pile of frames divides thinner.',
      },
      {
        term: 'equal allocation',
        def: 'the division that gives each of $n$ processes $m/n$ of the $m$ shareable frames, regardless of need — simple, and blind to demand.',
      },
      {
        term: 'proportional allocation',
        def: 'the division that scales each process’s share to its declared address-space size, $a_i = m \\cdot s_i / \\sum s_i$ — it weighs declarations, not locality.',
      },
      {
        term: 'minimum frame count',
        def: 'the architecture-set floor of frames below which a single instruction cannot complete; no allocation may divide below it.',
      },
      {
        term: 'local replacement',
        def: 'a replacement policy whose victims come only from the faulting process’s own pages — a starving process suffers alone.',
      },
      {
        term: 'global replacement',
        def: 'a replacement policy free to evict any page in the system — flexible in health, contagious in a storm.',
      },
    ],
  },
]
