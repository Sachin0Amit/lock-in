import type { Block } from '../../../src/data/library/types'

function os23MulticorePanelSvg(): string {
  const x0 = 66
  const step = 67
  const w = 59
  const cores = [
    { name: 'core 0', y: 64 },
    { name: 'core 1', y: 110 },
    { name: 'core 2', y: 156 },
    { name: 'core 3', y: 202 },
  ]
  const style: Record<string, { fill: string; stroke: string }> = {
    U: { fill: '#fef3c7', stroke: '#16a34a' },
    F: { fill: '#ffedd5', stroke: '#ea580c' },
    R: { fill: '#fef3c7', stroke: '#0f766e' },
    os: { fill: '#fef3c7', stroke: '#d97706' },
  }
  const panel: { core: number; cols: number[]; k: string }[] = [
    { core: 0, cols: [1, 2, 3, 5, 6, 8, 10], k: 'U' },
    { core: 1, cols: [1, 2, 3, 4, 5, 9, 10], k: 'F' },
    { core: 2, cols: [2, 3, 4, 6, 7, 9, 10], k: 'R' },
    { core: 3, cols: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], k: 'os' },
  ]
  const coreLabels = cores
    .map(
      (c) =>
        `<text x="54" y="${c.y + 21}" text-anchor="end" font-size="12.5" fill="#166534">${c.name}</text><rect x="${x0}" y="${c.y}" width="678" height="34" fill="none" stroke="#5eead4" stroke-width="1"/>`,
    )
    .join('')
  const sliceRects = panel
    .map((p) =>
      p.cols
        .map((c) => {
          const s = style[p.k]
          const x = x0 + (c - 1) * step
          return `<rect x="${x}" y="${cores[p.core].y}" width="${w}" height="34" fill="${s.fill}" stroke="${s.stroke}" stroke-width="1.6"/><text x="${x + w / 2}" y="${cores[p.core].y + 21}" text-anchor="middle" font-size="12" fill="#166534">${p.k}</text>`
        })
        .join(''),
    )
    .join('')
  const colNums = Array.from({ length: 10 }, (_, i) => i + 1)
    .map(
      (c) =>
        `<text x="${x0 + (c - 1) * step + w / 2}" y="252" text-anchor="middle" font-size="12" fill="#0d9488">${c}</text>`,
    )
    .join('')
  const legend = [
    { x: 240, k: 'U', label: 'U = UI' },
    { x: 330, k: 'F', label: 'F = fetch' },
    { x: 425, k: 'R', label: 'R = render' },
    { x: 515, k: 'os', label: 'os = other processes' },
  ]
    .map(
      (l) =>
        `<rect x="${l.x}" y="32" width="14" height="14" fill="${style[l.k].fill}" stroke="${style[l.k].stroke}" stroke-width="1.5"/><text x="${l.x + 20}" y="44" font-size="12" fill="#166534">${l.label}</text>`,
    )
    .join('')
  const instantX = x0 + 2 * step - 4
  return `<svg viewBox="0 0 780 292" role="img" aria-label="Multicore panel: four core timelines. The UI thread runs on core 0, the fetch thread on core 1 where it is blocked on the network through the middle columns until the reply arrives, the render thread on core 2, and other processes on core 3. A highlighted instant shows three browser threads executing simultaneously.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="390" y="22" text-anchor="middle" font-size="14" font-weight="bold" fill="#166534">The same three threads on four cores — truly parallel</text>
    ${legend}
    <rect x="${instantX - 4}" y="54" width="${w + 8}" height="190" fill="#5eead4" fill-opacity="0.18"/>
    ${coreLabels}
    ${sliceRects}
    <rect x="399" y="108" width="197" height="38" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 3"/>
    <text x="497" y="124" text-anchor="middle" font-size="12" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">fetch blocked</text>
    <text x="497" y="140" text-anchor="middle" font-size="12" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">on the network</text>
    ${colNums}
    <text x="${instantX + w / 2}" y="272" text-anchor="middle" font-size="12" fill="#0f766e">one instant — three browser threads executing at the same time</text>
    <text x="740" y="272" text-anchor="end" font-size="12" fill="#0d9488">time →</text>
  </g>
</svg>`
}

function os23SwitchCostSvg(): string {
  const segA = { x: 70, w: 190 }
  const segB = { x: 268, w: 230 }
  const segC = { x: 506, w: 210 }
  const bar1Y = 80
  const bar2Y = 166
  return `<svg viewBox="0 0 760 296" role="img" aria-label="Switch cost comparison: a thread switch saves and reloads the private kit while the address space stays mapped with no page-table swap; a process switch pays the same register work and then swaps the page tables to a whole new address space.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="380" y="22" text-anchor="middle" font-size="14" font-weight="bold" fill="#166534">What a switch pays — thread switch vs process switch</text>
    <text x="70" y="72" font-size="13" font-weight="bold" fill="#0f766e">a thread switch (two threads, same process)</text>
    <rect x="${segA.x}" y="${bar1Y}" width="${segA.w}" height="44" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
    <text x="${segA.x + segA.w / 2}" y="${bar1Y + 26}" text-anchor="middle" font-size="11.5" fill="#166534">save registers · PC · SP</text>
    <rect x="${segB.x}" y="${bar1Y}" width="${segB.w}" height="44" fill="#ffedd5" stroke="#d97706" stroke-width="1.5"/>
    <text x="${segB.x + segB.w / 2}" y="${bar1Y + 26}" text-anchor="middle" font-size="11.5" fill="#166534">reload the next thread’s registers</text>
    <text x="512" y="${bar1Y + 22}" font-size="11.5" fill="#0f766e">address space unchanged</text>
    <text x="512" y="${bar1Y + 38}" font-size="11.5" fill="#0f766e">— no page-table swap</text>
    <line x1="${segA.x + segA.w + 2}" y1="${bar1Y}" x2="${segA.x + segA.w + 2}" y2="${bar2Y + 44}" stroke="#fcd34d" stroke-width="1" stroke-dasharray="4 4"/>
    <line x1="${segB.x + segB.w + 2}" y1="${bar1Y}" x2="${segB.x + segB.w + 2}" y2="${bar2Y + 44}" stroke="#fcd34d" stroke-width="1" stroke-dasharray="4 4"/>
    <text x="281" y="148" text-anchor="middle" font-size="11.5" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">same register work</text>
    <text x="70" y="158" font-size="13" font-weight="bold" fill="#dc2626">a process switch (two processes)</text>
    <rect x="${segA.x}" y="${bar2Y}" width="${segA.w}" height="44" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
    <text x="${segA.x + segA.w / 2}" y="${bar2Y + 26}" text-anchor="middle" font-size="11.5" fill="#166534">save registers · PC · SP</text>
    <rect x="${segB.x}" y="${bar2Y}" width="${segB.w}" height="44" fill="#ffedd5" stroke="#d97706" stroke-width="1.5"/>
    <text x="${segB.x + segB.w / 2}" y="${bar2Y + 26}" text-anchor="middle" font-size="11.5" fill="#166534">reload the next process’s registers</text>
    <rect x="${segC.x}" y="${bar2Y}" width="${segC.w}" height="44" fill="#ffedd5" stroke="#dc2626" stroke-width="1.8"/>
    <text x="${segC.x + segC.w / 2}" y="${bar2Y + 18}" text-anchor="middle" font-size="11.5" fill="#dc2626">swap the page tables</text>
    <text x="${segC.x + segC.w / 2}" y="${bar2Y + 34}" text-anchor="middle" font-size="11.5" fill="#dc2626">— a whole new address space</text>
    <text x="${segC.x + segC.w / 2}" y="232" text-anchor="middle" font-size="12" fill="#dc2626">↑ the extra block is the whole story</text>
    <text x="380" y="258" text-anchor="middle" font-size="12" fill="#65a30d">not to scale — a census of what is paid, not a timing chart</text>
    <text x="380" y="276" text-anchor="middle" font-size="12" fill="#0d9488">gauging the real overhead empirically is notoriously difficult</text>
  </g>
</svg>`
}

export const blocks23b: Block[] = [
  {
    kind: 'heading',
    text: 'Concurrent or Parallel: The Machine’s Honesty',
  },
  {
    kind: 'para',
    text: 'Stand back from the ladder for one moment and ask what the single core was actually doing in Illustration 2. It was not executing three things — it cannot. It was executing one thing at a time, and choosing so quickly and so fairly that three stories all moved forward at once. That behaviour — many tasks making progress on hardware that holds fewer of them than there are tasks — is the thing worth a name, and the name is the point of this section.',
  },
  {
    kind: 'para',
    text: 'The census, stated flat. A concurrent system supports more than one task by allowing all the tasks to make progress: the appearance of simultaneous execution. A parallel system performs more than one task simultaneously: actual simultaneous execution, at the same instant, on different cores. Concurrency is about structure — many tasks in flight. Parallelism is about hardware — many cores to fly them on. And the two are independent: you can have concurrency without parallelism, which is exactly what a single core manufactures by interleaving; and — the quieter half of the truth — a program can be spread over many cores and still gain little, if the work itself does not divide.',
  },
  {
    kind: 'para',
    text: 'Notice carefully what the distinction does NOT say. It does not say a single core runs threads simultaneously by slicing them thinly enough — no slice is thin enough to make one core into two. It does not say a multicore machine always runs your four threads in parallel — the scheduler may have other processes to serve, other priorities to honour, or no reason to spread you around. And it does not say concurrency is a consolation prize: a single-core machine running your UI, fetch and render concurrently is doing exactly what you hired the threads for — keeping every lane alive. Concurrency is the program’s property; parallelism is the machine’s gift.',
  },
  {
    kind: 'para',
    text: 'The distinction has history, and the history explains why the vocabulary is so careful. Before multiprocessor and multicore architectures arrived, virtually every computer system had a single processor, and CPU schedulers were designed to provide a specific illusion: parallelism manufactured by rapidly switching between processes, so that each one makes progress. Those processes were running concurrently, but never in parallel. The old honesty is worth repeating precisely because it is still the single-core honesty — the ladder of Illustration 2 is the whole trick, and it predates multicore machines by decades.',
  },
  {
    kind: 'para',
    text: 'Now run the reference scenario and watch the same program meet two machines. An application with four threads — T1, T2, T3, T4 — runs on a system with a single computing core: the execution of the threads is interleaved over time, T1 then T2 then T3 then T4 then T1 again, around and around, because the core is capable of executing only one thread at a time. The same four threads run on a system with multiple cores: the system assigns a separate thread to each core, and the threads execute genuinely at once. Same program, same four threads, two machines, two different truths. Which one you get is a fact about hardware; whether you can use it is a fact about the program.',
  },
  {
    kind: 'table',
    caption: 'Table 2. Concurrency versus parallelism — the census that examiners re-test.',
    head: ['', 'Concurrent', 'Parallel'],
    rows: [
      ['the census', 'the appearance of simultaneous execution', 'actual simultaneous execution'],
      ['the machine', 'a single core suffices', 'multiple cores required'],
      ['the mechanism', 'the manager interleaves the threads', 'one thread runs on each core'],
      ['what the user sees', 'an illusion, if the interleaving is fast enough', 'no illusion — it is truly simultaneous'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Insight — one word, two claims',
    text: '“The threads run concurrently” is a claim about the program: several tasks are in flight, each making progress. “The threads run in parallel” is a claim about the machine: several cores held them at the same instant. Exam questions live on the gap between the claims — a multithreaded program on one core is always concurrent, never parallel; on four cores it is concurrent and parallel precisely for the instants its threads hold distinct cores. Read every option with the two claims separate, and the trap options — usually the word “simultaneous” attached to a single core — fall away on their own.',
  },
  {
    kind: 'para',
    text: 'Parallelism itself comes in two named flavours, and the census wants both, because they name the two axes on which work can be spread. Data parallelism distributes subsets of the same data across multiple computing cores and performs the same operation on each core. Task parallelism distributes not the data but the tasks — the threads themselves — across the cores, each thread performing a unique operation; the threads may be operating on the same data or on different data. The two flavours are not mutually exclusive, and a real application may in fact run a hybrid of both.',
  },
  {
    kind: 'para',
    text: 'Make the two flavours concrete with one array, walked twice. Version one — data parallelism: the array of elements is split in half; thread A, on core 0, sums the first half while thread B, on core 1, sums the second half; the two partial results are added at the end. One operation, distributed data — the axis of distribution is the data itself. Version two — task parallelism: one thread walks the array computing its average while a second thread, on another core, walks the same array computing its spread — two different operations, possibly over the very same data, two answers for the price of one pass. The axis of distribution is the task. When an examiner hands you a scenario, first ask which axis was cut — the data, or the task list — and the label follows immediately.',
  },
  {
    kind: 'para',
    text: 'And the multicore gift is not free. The reference text prices the programming challenge in five areas, and we name them because they are the honest invoice that ships with every core count. Identifying tasks: examining applications to find areas that can be divided into separate, concurrent — ideally independent — tasks that can run in parallel on individual cores. Balance: ensuring the divided tasks perform equal work of equal value, since a core spent on a trivial task is a core wasted. Data splitting: dividing the data the tasks access and manipulate. Data dependency: when one task depends on another’s data, their execution must be arranged to respect that order — chapter 4’s rendezvous, named here, solved there. Testing and debugging: a parallel program has many different possible execution paths, and a bug that appears on only one interleaving of them is its own discipline to reproduce. And beyond all five, the serial remainder of a program caps the gain from added cores — the more cores you buy, the more the undivided fraction dominates the runtime. That cap is the principle Amdahl’s Law makes precise; we state it qualitatively, and leave the formula to the moment you need it.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Exam lens — the distinction examiners re-test',
    text: 'The GATE CSE operating-systems line and the UGC NET unit that carries it both re-ask this pair, usually as a scenario: “a four-thread program on a dual-core machine — concurrent, parallel, or both?” The honest answer: concurrent always, because four tasks are in flight making progress; parallel only for the instants when two of them hold the two cores at once. On a single core the same program is concurrent and never parallel — interleaving is not simultaneity, however fast the slices. Any option that claims a single core “runs threads in parallel” is bait; take the census reading instead.',
  },
  {
    kind: 'heading',
    text: 'The Switch-Cost Honesty, Priced on a Browser',
  },
  {
    kind: 'para',
    text: 'Now the accountant’s question: what does a switch between two threads of the same process actually pay, compared with a switch between two processes? The census again, and it turns on one word — address space. A thread context switch must save the outgoing thread’s registers, program counter, and stack pointer, and load the incoming thread’s — and that is essentially the whole bill, because the address space does not change. The page tables stay as they are: the same code section, the same data section, the same heap remain mapped, and the incoming thread is already standing inside them. A process switch pays everything a thread switch pays — registers, program counter, stack pointer — and then pays the address-space change too: the kernel must swap the page tables over to the new process’s mapping before the new process’s first instruction can even make sense. It is the difference between changing drivers in a parked car and changing cars entirely.',
  },
  {
    kind: 'formula',
    name: 'The switch-cost ledger',
    latex: 'C_{\\text{process switch}} \\;=\\; C_{\\text{thread switch}} \\;+\\; C_{\\text{address-space change}}',
    note: 'A qualitative census, not a timing chart: the process switch pays the whole thread-switch bill and then the address-space change — the page-table swap — on top.',
  },
  {
    kind: 'figure',
    caption: 'Figure 3. What a switch pays. The thread switch (top) saves and reloads the private kit while the address space stays mapped; the process switch (bottom) pays the same register work and then swaps the page tables to a whole new address space. Not to scale — the census is about what is paid, not how long it takes.',
    svg: os23SwitchCostSvg(),
  },
  {
    kind: 'derivation',
    title: 'What exactly gets saved: the switch walked',
    statement: 'Follow the kernel’s hands through one thread switch inside one process, from the moment the outgoing thread’s turn ends to the moment the incoming thread is running.',
    steps: [
      {
        label: 'The slice ends',
        explanation:
          'The timer, or a blocking call like the fetch thread’s network read, ends the outgoing thread’s turn. The thread is not destroyed — it is merely off the core, its lane parked with its state intact.',
      },
      {
        label: 'Save the private kit',
        formula: 'save: registers · PC · SP',
        explanation:
          'The kernel copies the outgoing thread’s register set, program counter and stack pointer into that thread’s own small control structure — the own column written down, the analogue of the PCB one level down.',
      },
      {
        label: 'Point at the same house',
        explanation:
          'The address space is untouched. The page tables still describe this process’s code, data and heap — no swap, no new mapping — because the incoming thread lives in the same process and shares all of it.',
      },
      {
        label: 'Load the next kit',
        formula: 'load: registers · PC · SP',
        explanation:
          'The incoming thread’s saved kit is restored into the hardware, and the core resumes at that thread’s saved program counter — mid-function, mid-call-chain, as if nothing had happened.',
      },
      {
        label: 'Count the bill',
        explanation:
          'The whole transaction touched the private kit only. A process switch repeats every one of these steps and adds the address-space change — the page-table swap — which is the heavy line item the thread switch never pays.',
      },
    ],
    result: 'A thread switch saves and restores the own column and leaves the share column mapped; a process switch pays the same bill and then the address-space change on top.',
  },
  {
    kind: 'para',
    text: 'Why is the address-space change the heavy line item? Because the page tables are the process’s fingerprint on the machine: the mapping that says which virtual addresses land in which physical pages. After a swap, addresses that were warm are suddenly meaningless, and the memory system starts cold — every first touch of the new space has to be re-established through the new mapping. We will not print a timing ratio; the reference text itself cautions that gauging the difference empirically is difficult. The direction of the census is what matters, and it is pinned: a thread context switch does not change the address space, so it is cheaper than a process switch — and the process switch pays the address-space change too.',
  },
  {
    kind: 'para',
    text: 'One clarifying honesty, because students trip on it: “cheaper” does not mean “free”, and it does not mean thread switches are rare. A busy multithreaded browser switches lanes constantly — that is the very mechanism of its concurrency — and every switch pays the save-and-restore of the private kit. The claim is comparative, not absolute: for the same two pieces of work, moving between them inside one address space is cheaper than moving between them across two address spaces. The economy benefit and the switch-cost honesty are the same sentence said twice — once at creation time, once at switch time.',
  },
  {
    kind: 'para',
    text: 'The same ledger gives us the heavyweight/lightweight census, and it is a pair to recite under exam pressure. A process is the heavyweight: an address space, plus the resources that hang off it — the files, the signals, the whole inventory 2.1 catalogued in the process control block. A thread is a lightweight execution unit inside that address space: it carries its own private kit — stack, registers, program counter, stack pointer — and borrows every heavy thing. This is why 2.2’s economics flip when threads enter the story: forking duplicates the heavyweight, while creating a thread duplicates almost nothing, because there is almost nothing in the own column to duplicate.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Insight — the address space is the house; the thread just lives there',
    text: 'Keep the two ledgers separate in your head. The creation ledger: a new process needs a new address space — a copy under fork(), a fresh load under CreateProcess() — while a new thread needs only a new stack and register kit, because the house is already built. The switching ledger: moving between processes re-fingerprints the machine; moving between threads does not. When an examiner asks why threads are called lightweight, the full answer is both ledgers, not just one.',
  },
  {
    kind: 'para',
    text: 'A forward pointer, so the border stays honest: we have treated threads as the machine simply hands them to you. How user threads map onto kernel threads — whether many ride on one kernel thread, or each gets its own — is 2.4’s census of the multithreading models, and it changes who does the interleaving and what can run in parallel, but not the distinction itself. Keep the vocabulary of this section; 2.4 will reuse every word of it.',
  },
  {
    kind: 'para',
    text: 'Time to pay the browser twice. We left it on the single-core ladder of Illustration 2: UI, fetch, render interleaved, one thread per instant, the illusion holding perfectly. The question the multicore machine asks is the pinned one: what changes when the same three threads meet four cores — and what, honestly, does not?',
  },
  {
    kind: 'para',
    text: 'First, the lesson the single core teaches, stated so it cannot be misread: the browser stayed responsive on one core BECAUSE the fetch blocked a thread, not the process. When the network read stalled, only the fetch lane parked; the process — the address space, the files, the other two lanes — kept its standing, and the core simply switched to the UI thread. In a single-threaded browser the same stall would have blocked the whole process: no UI, no repaints, a frozen window for the entire round trip. The thread boundary is what quarantined the wait. That is responsiveness priced to the cent — not any magic parallelism on one core, of which there is none, but containment of blocking inside one lane while the rest of the house stays standing.',
  },
  {
    kind: 'figure',
    caption: 'Figure 4. The same browser on a four-core machine. The UI thread runs on core 0, the fetch thread on core 1 (blocked on the network through the middle columns until the reply arrives), the render thread on core 2, and other processes own core 3. The highlighted column marks one instant in which three browser threads execute at the same time — parallelism, not interleaving.',
    svg: os23MulticorePanelSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 3. The same browser, four cores, truly parallel',
    steps: [
      'Take the four lanes of the panel. Nothing about the program changed — the same three threads, the same shared address space, the same own/share census. What changed is the machine underneath: four cores, each appearing to the operating system as a separate CPU it can schedule onto.',
      'So follow the highlighted instant: the UI thread executes on core 0, the fetch thread on core 1, and the render thread on core 2 — all at the same instant. That moment was impossible on the ladder; here it is an ordinary moment. This is actual simultaneous execution, the definition of parallelism, and it is what the scalability benefit was promising all along.',
      'Now the middle columns: the fetch thread blocks on the network just as before, and core 1 simply serves other work until the reply arrives — blocking still quarantines to the lane, and on a multicore machine the quarantine costs even less, because the other threads were never waiting behind it anyway.',
      'Check core 3: the browser does not own the machine. Other processes hold that core, exactly as the single-core law of 2.1 requires — only one process running on any core at any instant, and many more ready and waiting behind it.',
      'Hence the pair of pictures that closes the census: one core gave us interleaving — an illusion of simultaneity, however fast; four cores give us parallelism — the real thing, for every instant the scheduler grants it.',
    ],
  },
  {
    kind: 'para',
    text: 'Look closely at what the cores buy the browser at the highlighted instant. The render thread is repainting while the fetch thread is copying bytes while the UI thread is answering a click — three genuine instruction streams at one genuine moment. On the ladder, render could only run in the gaps that fetch and UI left; on the panel it runs regardless. For CPU-heavy work — the photo editor’s filter, a video decoder’s colour pass — that difference is the whole product: the same program that interleaved on one core occupies several at once, and the elapsed time falls accordingly. Data parallelism and task parallelism, the two flavours above, are simply the two ways of spending those cores deliberately.',
  },
  {
    kind: 'para',
    text: 'Price it from the user’s chair as well, because two pictures deserve two readings. On the single-core ladder the browser was never dead, but it was never more than one thing at a time: every paint waited for its slice, every slice waited its turn, and a long render pass made everything else queue behind it. On the four-core panel the same actions overlap: the paint proceeds while the fetch streams, and the click lands immediately. The user experiences this as smoothness; the census identifies it as parallelism — several streams executing in the same instant, which no interleaving, however fast, can fake.',
  },
  {
    kind: 'para',
    text: 'Two honest footnotes before we close the territory. First, parallel instants are granted, not guaranteed: how many of the four cores the browser’s threads hold at any moment is the scheduler’s business, and the discipline of scheduling belongs to chapter 3 — we name its queues and go no further. Second, even granted cores, a program divides only as well as it divides: the browser’s three threads parallelize nicely because they are largely independent, but a program whose parts must run in step gains little from extra cores. The census never promised that multicore was a multiplier; it promised that multicore was an opportunity — and the program decides whether the opportunity is taken.',
  },
]
