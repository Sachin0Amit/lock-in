import type { Block } from '../../../src/data/library/types'

/*
 * Seat 1.3 — The Structures Census (os-the-structures-census).
 * Section A: self-contained SVG builders (prefix os13…) + the FIRST third
 * of the lesson blocks (opening + the monolithic structure).
 * Palette law: structure strokes #16a34a · primary ink #166534 · mid text
 * #65a30d · captions/light strokes #0d9488 · teal text #0f766e · connectors
 * #d97706 · accent #ea580c · warning #dc2626 · panel fills #fef3c7/#ffedd5 ·
 * separators #fcd34d · faint dots #5eead4 · white only inside filled shapes.
 */

/* Figure 1 — THE's six-level ladder (Dijkstra 1968, EWD196). */
export function os13LadderSvg(): string {
  const band = (y: number, fill: string, stroke: string, sw: number, main: string, sub: string): string =>
    `<rect x="100" y="${y}" width="410" height="56" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>` +
    `<text x="305" y="${y + 23}" text-anchor="middle" font-size="13.5" font-weight="600" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">${main}</text>` +
    `<text x="305" y="${y + 42}" text-anchor="middle" font-size="11.5" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">${sub}</text>`
  return `<svg viewBox="0 0 620 484" role="img" aria-label="THE multiprogramming system, Dijkstra 1968: six levels stacked above the hardware, from level 0 processor allocation at the bottom to level 5 the system operator at the top, with side rails noting that each level uses only the levels below and offers services upward.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="310" y="18" text-anchor="middle" font-size="13" font-weight="600" fill="#0f766e">THE multiprogramming system · Dijkstra 1968 (EWD196)</text>
    ${band(32, '#fef3c7', '#16a34a', 1.5, 'level 5 · the system operator', 'the human at the top — the machine&#8217;s most privileged caller')}
    ${band(96, '#ffedd5', '#16a34a', 1.5, 'level 4 · user programs', 'user jobs — ALGOL programs among them — execute here')}
    ${band(160, '#fef3c7', '#16a34a', 1.5, 'level 3 · I/O and buffering', 'drivers and buffers below; abstract devices offered above')}
    ${band(224, '#ffedd5', '#16a34a', 1.5, 'level 2 · operator-console communication', 'orderly streams between the machine and the console')}
    ${band(288, '#fef3c7', '#16a34a', 1.5, 'level 1 · memory management', 'allocation and protection, with the drum as backing store')}
    ${band(352, '#ffedd5', '#ea580c', 2, 'level 0 · processor allocation', 'the multiprogramming nucleus — the CPU switch itself')}
    <rect x="100" y="416" width="410" height="52" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
    <text x="305" y="437" text-anchor="middle" font-size="13" font-weight="600" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">hardware</text>
    <text x="305" y="456" text-anchor="middle" font-size="11.5" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">the machine beneath — DLD built the gates, COA maps it</text>
    <line x1="66" y1="100" x2="66" y2="428" stroke="#d97706" stroke-width="1.5"/>
    <polygon points="60,428 72,428 66,442" fill="#d97706"/>
    <text transform="rotate(-90 34 265)" x="34" y="265" text-anchor="middle" font-size="11.5" fill="#0f766e">each level uses only the levels below it</text>
    <line x1="560" y1="430" x2="560" y2="102" stroke="#d97706" stroke-width="1.5"/>
    <polygon points="554,102 566,102 560,88" fill="#d97706"/>
    <text transform="rotate(90 590 265)" x="590" y="265" text-anchor="middle" font-size="11.5" fill="#0f766e">each level offers services to the levels above</text>
  </g>
</svg>`
}

/* Figure 2 — the monolithic-versus-microkernel mirror panel. */
export function os13MirrorSvg(): string {
  return `<svg viewBox="0 0 640 360" role="img" aria-label="Mirror panel comparing structures: a monolithic kernel holds the file system, CPU scheduler, memory manager and device drivers in one kernel-space address space, entered by a single trap from user applications; a microkernel keeps only IPC, scheduling and basic memory inside, while file, driver and network servers run in user space and every service travels as messages that cross the boundary twice.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="164" y="24" text-anchor="middle" font-size="13" font-weight="600" letter-spacing="1" fill="#0f766e">MONOLITHIC</text>
    <rect x="28" y="40" width="272" height="64" rx="5" fill="none" stroke="#d97706" stroke-width="1.2" stroke-dasharray="5 4"/>
    <text x="36" y="54" font-size="10.5" fill="#0f766e">user space</text>
    <rect x="40" y="58" width="116" height="34" rx="5" fill="#fef3c7" stroke="#16a34a" stroke-width="1.3"/>
    <text x="98" y="79" text-anchor="middle" font-size="11.5" fill="#166534">application</text>
    <rect x="172" y="58" width="116" height="34" rx="5" fill="#fef3c7" stroke="#16a34a" stroke-width="1.3"/>
    <text x="230" y="79" text-anchor="middle" font-size="11.5" fill="#166534">application</text>
    <line x1="28" y1="118" x2="300" y2="118" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/>
    <rect x="28" y="130" width="272" height="170" rx="5" fill="#ffedd5" stroke="#16a34a" stroke-width="1.6"/>
    <text x="164" y="146" text-anchor="middle" font-size="10.5" fill="#0f766e">kernel space — one address space</text>
    <rect x="40" y="154" width="120" height="30" rx="4" fill="#fef3c7" stroke="#16a34a" stroke-width="1.2"/>
    <text x="100" y="173" text-anchor="middle" font-size="11" fill="#166534">file system</text>
    <rect x="172" y="154" width="120" height="30" rx="4" fill="#fef3c7" stroke="#16a34a" stroke-width="1.2"/>
    <text x="232" y="173" text-anchor="middle" font-size="11" fill="#166534">CPU scheduler</text>
    <rect x="40" y="192" width="120" height="30" rx="4" fill="#fef3c7" stroke="#16a34a" stroke-width="1.2"/>
    <text x="100" y="211" text-anchor="middle" font-size="11" fill="#166534">memory manager</text>
    <rect x="172" y="192" width="120" height="30" rx="4" fill="#fef3c7" stroke="#16a34a" stroke-width="1.2"/>
    <text x="232" y="211" text-anchor="middle" font-size="11" fill="#166534">device drivers</text>
    <text x="164" y="238" text-anchor="middle" font-size="11" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">one trap — then plain function calls</text>
    <text x="164" y="256" text-anchor="middle" font-size="11" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">a buggy driver can kill the whole machine</text>
    <text x="164" y="274" text-anchor="middle" font-size="10.5" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">≈ 40,000,000 lines in Linux</text>
    <text x="164" y="289" text-anchor="middle" font-size="10.5" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">(39,819,522 at end-2024)</text>
    <line x1="98" y1="96" x2="98" y2="122" stroke="#ea580c" stroke-width="1.8"/>
    <polygon points="92,122 104,122 98,130" fill="#ea580c"/>
    <text x="90" y="110" text-anchor="end" font-size="10.5" fill="#ea580c" paint-order="stroke" stroke="#ffffff" stroke-width="3">one trap</text>
    <rect x="28" y="318" width="272" height="30" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
    <text x="164" y="337" text-anchor="middle" font-size="11.5" fill="#0f766e">hardware</text>
    <line x1="164" y1="300" x2="164" y2="310" stroke="#d97706" stroke-width="1.5"/>
    <polygon points="158,310 170,310 164,318" fill="#d97706"/>
    <text x="476" y="24" text-anchor="middle" font-size="13" font-weight="600" letter-spacing="1" fill="#0f766e">MICROKERNEL</text>
    <rect x="340" y="40" width="272" height="144" rx="5" fill="none" stroke="#d97706" stroke-width="1.2" stroke-dasharray="5 4"/>
    <text x="604" y="54" text-anchor="end" font-size="10.5" fill="#0f766e">user space</text>
    <rect x="352" y="58" width="116" height="34" rx="5" fill="#ffedd5" stroke="#16a34a" stroke-width="1.3"/>
    <text x="410" y="79" text-anchor="middle" font-size="11.5" fill="#166534">driver server</text>
    <rect x="352" y="112" width="116" height="34" rx="5" fill="#ffedd5" stroke="#16a34a" stroke-width="1.3"/>
    <text x="410" y="133" text-anchor="middle" font-size="11.5" fill="#166534">file server</text>
    <rect x="484" y="78" width="116" height="34" rx="5" fill="#fef3c7" stroke="#16a34a" stroke-width="1.3"/>
    <text x="542" y="99" text-anchor="middle" font-size="11.5" fill="#166534">application</text>
    <line x1="340" y1="196" x2="612" y2="196" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/>
    <rect x="340" y="208" width="272" height="84" rx="5" fill="#ffedd5" stroke="#16a34a" stroke-width="1.6"/>
    <text x="476" y="224" text-anchor="middle" font-size="10.5" fill="#0f766e">kernel space — the microkernel</text>
    <text x="476" y="250" text-anchor="middle" font-size="12" font-weight="600" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">IPC · scheduling · basic memory</text>
    <text x="476" y="270" text-anchor="middle" font-size="10.5" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">nothing else lives here</text>
    <line x1="410" y1="204" x2="410" y2="156" stroke="#ea580c" stroke-width="1.8"/>
    <polygon points="404,156 416,156 410,147" fill="#ea580c"/>
    <text x="396" y="172" text-anchor="end" font-size="11" fill="#ea580c" paint-order="stroke" stroke="#ffffff" stroke-width="3">message</text>
    <line x1="542" y1="116" x2="542" y2="200" stroke="#ea580c" stroke-width="1.8"/>
    <polygon points="536,200 548,200 542,208" fill="#ea580c"/>
    <text x="556" y="172" text-anchor="start" font-size="11" fill="#ea580c" paint-order="stroke" stroke="#ffffff" stroke-width="3">message</text>
    <rect x="340" y="318" width="272" height="30" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
    <text x="476" y="337" text-anchor="middle" font-size="11.5" fill="#0f766e">hardware</text>
    <line x1="360" y1="294" x2="360" y2="310" stroke="#d97706" stroke-width="1.5"/>
    <polygon points="354,310 366,310 360,318" fill="#d97706"/>
    <text x="486" y="306" text-anchor="middle" font-size="10.5" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">messages: copies + context switches per hop</text>
  </g>
</svg>`
}

/* Figure 3 — the census map: kernel-side footprint spectrum. */
export function os13CensusMapSvg(): string {
  const marker = (cx: number, boxY: number, w: number, fill: string, name: string, tag: string): string => {
    const x = cx - w / 2
    return `<rect x="${x}" y="${boxY}" width="${w}" height="34" rx="5" fill="${fill}" stroke="#16a34a" stroke-width="1.4"/>` +
      `<text x="${cx}" y="${boxY + 14}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">${name}</text>` +
      `<text x="${cx}" y="${boxY + 27}" text-anchor="middle" font-size="10.5" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">${tag}</text>`
  }
  const stem = (cx: number, fromY: number): string =>
    `<line x1="${cx}" y1="${fromY}" x2="${cx}" y2="153" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    `<circle cx="${cx}" cy="160" r="5" fill="#ea580c"/>`
  return `<svg viewBox="0 0 640 280" role="img" aria-label="The structures census as a spectrum of kernel-side footprint: Linux far left as a monolithic system with loadable modules, THE left of center as the layered system, Windows NT and macOS mid-spectrum as hybrids, and QNX far right as the microkernel; performance pulls systems left, reliability pushes them right.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="320" y="20" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f766e">the structures census — kernel-side footprint from left to right</text>
    ${marker(120, 44, 124, '#fef3c7', 'Linux', 'monolithic · modules')}
    ${marker(340, 44, 104, '#fef3c7', 'Windows NT', 'hybrid')}
    ${marker(545, 44, 92, '#fef3c7', 'QNX', 'microkernel')}
    ${marker(215, 92, 128, '#ffedd5', 'THE · 1968', 'layered · six levels')}
    ${marker(420, 92, 136, '#ffedd5', 'macOS · XNU', 'hybrid · Mach inside')}
    ${stem(120, 78)}
    ${stem(340, 78)}
    ${stem(545, 78)}
    ${stem(215, 126)}
    ${stem(420, 126)}
    <line x1="68" y1="160" x2="572" y2="160" stroke="#16a34a" stroke-width="2"/>
    <polygon points="68,155 54,160 68,165" fill="#16a34a"/>
    <polygon points="572,155 586,160 572,165" fill="#16a34a"/>
    <text x="68" y="184" text-anchor="start" font-size="11.5" fill="#0f766e">everything in the kernel</text>
    <text x="572" y="184" text-anchor="end" font-size="11.5" fill="#0f766e">minimum kernel</text>
    <text x="68" y="202" text-anchor="start" font-size="10.5" fill="#65a30d">the monolithic pole — one address space</text>
    <text x="572" y="202" text-anchor="end" font-size="10.5" fill="#65a30d">the microkernel pole — servers in user space</text>
    <text x="320" y="232" text-anchor="middle" font-size="12" font-weight="600" fill="#166534">performance pulls left · reliability pushes right</text>
    <text x="320" y="252" text-anchor="middle" font-size="11" fill="#65a30d">every shipped system is a settlement between the poles</text>
  </g>
</svg>`
}

/* Solution figure — THE level-placement strip. */
export function os13LevelStripSvg(): string {
  const cell = (x: number, cx: number, fill: string, stroke: string, sw: number, lv: string, d1: string, d2: string): string =>
    `<rect x="${x}" y="96" width="92" height="52" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>` +
    `<text x="${cx}" y="112" text-anchor="middle" font-size="11.5" font-weight="600" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">${lv}</text>` +
    `<text x="${cx}" y="129" text-anchor="middle" font-size="10.5" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">${d1}</text>` +
    `<text x="${cx}" y="143" text-anchor="middle" font-size="10.5" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">${d2}</text>`
  const tag = (cx: number, y: number, label: string): string =>
    `<text x="${cx}" y="${y}" text-anchor="middle" font-size="11" font-weight="600" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">${label}</text>`
  const arrow = (cx: number, fromY: number): string =>
    `<line x1="${cx}" y1="${fromY}" x2="${cx}" y2="90" stroke="#ea580c" stroke-width="1.4"/>` +
    `<polygon points="${cx - 6},90 ${cx + 6},90 ${cx},97" fill="#ea580c"/>`
  return `<svg viewBox="0 0 640 200" role="img" aria-label="A placement strip for THE: six level cells from level 0 processor allocation to level 5 the system operator, with five duties mapped above them — page fault service to level 1, console read to level 2, disk buffering to level 3, an ALGOL program to level 4, and an operator command to level 5.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    ${tag(173, 44, 'page fault service')}
    ${tag(369, 44, 'disk buffering')}
    ${tag(565, 44, 'operator command')}
    ${tag(271, 72, 'console read')}
    ${tag(467, 72, 'ALGOL program')}
    ${arrow(173, 50)}
    ${arrow(369, 50)}
    ${arrow(565, 50)}
    ${arrow(271, 78)}
    ${arrow(467, 78)}
    ${cell(29, 75, '#fef3c7', '#ea580c', 1.8, 'level 0', 'processor', 'allocation')}
    ${cell(127, 173, '#ffedd5', '#16a34a', 1.4, 'level 1', 'memory', 'management')}
    ${cell(225, 271, '#fef3c7', '#16a34a', 1.4, 'level 2', 'operator-console', 'communication')}
    ${cell(323, 369, '#ffedd5', '#16a34a', 1.4, 'level 3', 'I/O and', 'buffering')}
    ${cell(421, 467, '#fef3c7', '#16a34a', 1.4, 'level 4', 'user', 'programs')}
    ${cell(519, 565, '#ffedd5', '#16a34a', 1.4, 'level 5', 'the system', 'operator')}
    <text x="320" y="176" text-anchor="middle" font-size="11" fill="#0f766e">each duty rides at the level that owns its resources — the level law</text>
  </g>
</svg>`
}

/* Solution figure — the LKM lifecycle strip. */
export function os13LkmStripSvg(): string {
  const box = (x: number, cx: number, fill: string, title: string, l1: string, l2: string, l3: string): string =>
    `<rect x="${x}" y="60" width="112" height="88" rx="6" fill="${fill}" stroke="#16a34a" stroke-width="1.4"/>` +
    `<text x="${cx}" y="84" text-anchor="middle" font-size="12.5" font-weight="600" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">${title}</text>` +
    `<text x="${cx}" y="104" text-anchor="middle" font-size="11" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">${l1}</text>` +
    `<text x="${cx}" y="118" text-anchor="middle" font-size="11" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">${l2}</text>` +
    `<text x="${cx}" y="132" text-anchor="middle" font-size="11" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">${l3}</text>`
  const hop = (fromX: number, toX: number): string =>
    `<line x1="${fromX}" y1="104" x2="${toX - 6}" y2="104" stroke="#ea580c" stroke-width="1.6"/>` +
    `<polygon points="${toX - 6},99 ${toX - 6},109 ${toX},104" fill="#ea580c"/>`
  return `<svg viewBox="0 0 660 196" role="img" aria-label="The loadable kernel module lifecycle as five stages: a need arises when new hardware lacks a driver, modprobe resolves the module dependencies, insmod links the object code into the running kernel, lsmod lists the loaded modules, and the module can later be unloaded without a reboot.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="330" y="24" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f766e">the loadable-kernel-module lifecycle — Linux at run time</text>
    ${box(18, 74, '#ffedd5', 'the need', 'new hardware,', 'no driver yet', 'in the kernel')}
    ${box(146, 202, '#fef3c7', 'modprobe', 'resolves the', 'module&#8217;s', 'dependencies')}
    ${box(274, 330, '#fef3c7', 'insmod', 'links object', 'code into the', 'running kernel')}
    ${box(402, 458, '#fef3c7', 'lsmod', 'lists every', 'module now', 'loaded')}
    ${box(530, 586, '#ffedd5', 'unload', 'module leaves', 'kernel space —', 'no reboot')}
    ${hop(130, 146)}
    ${hop(258, 274)}
    ${hop(386, 402)}
    ${hop(514, 530)}
    <text x="330" y="180" text-anchor="middle" font-size="11.5" fill="#0f766e">no kernel rebuild · no reboot · monolithic speed once loaded</text>
  </g>
</svg>`
}

export const blocks13a: Block[] = [
  {
    kind: 'heading',
    text: 'The floor plan: what lives on the kernel side?',
  },
  {
    kind: 'para',
    text: 'Lesson 1.2 built a door. The dual-mode mechanism — a hardware mode bit reading 0 for kernel mode and 1 for user mode, the trap family of system call, exception and interrupt, the numbered syscall census — established a trust boundary with **kernel space** on one side and **user space** on the other. A door, however, is not a floor plan. Once the boundary exists, the designer faces the question that has organized sixty years of operating-system argument: what, exactly, belongs on the kernel side of it? Which services should live behind the boundary, where a bug is fatal and a change demands the care owed to the most trusted code on the machine — and which should live outside it, where a bug is merely an inconvenience and a change is just a software update?',
  },
  {
    kind: 'para',
    text: 'Two extreme settlements of that question are easy to state, and their tension never leaves this lesson. At one pole you put everything inside: the file system, the memory manager, the scheduler, every device driver — the whole operating system becomes one program running in kernel space, and a service request is nothing more than a function call inside a single address space. This buys raw speed, because the expensive boundary crossing is paid once per request and never again, but it welds the machine\'s fate to its least trustworthy component: one buggy driver and the entire system dies. At the other pole you put almost nothing inside: the kernel shrinks to a bare minimum — interprocess communication, scheduling and basic memory management — while file systems and drivers run as ordinary user-space programs. This buys safety, since a failed service can be restarted like any crashed program, but every service request must now travel between separate address spaces, and travel costs time. The entire subject of operating-system structure is the territory between these poles: performance pulls code into the kernel, and reliability pushes it out.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One axis, two pulls',
    text: 'Every structure in this lesson — monolithic, layered, microkernel, modules, hybrid — is a different settlement of a single tug-of-war. Performance whispers: come inside, where a call is a plain call and nothing is ever copied. Reliability answers: stay outside, where a crash is a restart and not a funeral. No shipped system has ever chosen a pure side, and by the end of this lesson you will be able to say precisely why.',
  },
  {
    kind: 'para',
    text: 'We take the five answers in historical order. The monolith begins the story, because it is where UNIX began. The layered approach first imposed discipline on the interior, and its founding monument — Dijkstra\'s THE system of 1968 — supplies this lesson\'s most quotable table. The microkernel inverted the question entirely, exiling the services to user space. The module discipline patched the monolith at run time, and the hybrids finally admitted what the industry had learned the hard way: purity loses. The lesson ends with a census table and a spectrum map you should be able to rebuild from memory, because the examination lines this book serves — GATE CSE section 8 and the UGC NET unit 5 phrase \'structure, operations and services\' — reward exactly these comparisons. By the end, Linux\'s roughly 40,000,000 lines, macOS\'s double ancestry and QNX\'s tiny kernel will each have an exact address on one map.',
  },
  {
    kind: 'para',
    text: 'A word on the neighbors before we descend. The computer-fundamentals shelf already named system software — the operating system plus utility programs plus device drivers — in its own chapter 5; this book\'s job is to take that manager apart, and this lesson is the moment the middle term acquires an interior. Digital logic design built the gates, and computer organization maps the machine beneath; both are silently present in everything that follows, because every structure in the census is a strategy for governing exactly that machine. The standing prerequisite is lesson 1.2: keep its door in view — the trap, the mode bit, the numbered syscalls — because every structure below is a different answer to the question of what stands behind that door.',
  },
  {
    kind: 'heading',
    text: 'The monolith: one address space, one mistake domain',
  },
  {
    kind: 'para',
    text: 'A **monolithic structure** is the simplest answer to the floor-plan question — so simple that the reference texts describe it as no structure at all. All of the kernel\'s functionality is placed in a single static binary that runs in one address space. A **single address space** means one collection of memory regions visible to the kernel as a whole, with no internal protection walls between subsystems: the file-system code, the scheduler and the drivers all see one another\'s data directly. The archetype is traditional UNIX, which separated cleanly into two parts — the kernel below, and the system programs (shells, compilers, the utilities whose behavior lesson 1.2 traced) running above it as ordinary user programs. Everything below the system-call interface and above the physical hardware is the kernel: file system, CPU scheduling, memory management, device drivers. That is an enormous amount of functionality to combine into a single address space, and Linux, which inherited the UNIX design, is structured the same way — it runs entirely in kernel mode in a single address space, with applications typically reaching the system-call interface through the glibc standard C library.',
  },
  {
    kind: 'para',
    text: 'It is worth pausing on how much \'everything\' means, because each subsystem inside the monolith is a full course topic later in this book. The file system (chapter 7) turns unnamed disk blocks into the durable, named, protected files of lesson 1.1\'s third illusion. The CPU scheduler (chapters 2 and 3) decides which runnable program receives the processor next. The memory manager (chapter 6) hands out physical memory and upholds the endless-memory illusion. The device drivers (chapter 7 again, with the rest of I/O) speak the private register dialects of a thousand controllers. The network stack ships bytes between machines. In a monolith, all of these share one address space and call one another directly, exactly as functions in one program do — which is not a defect of the design but its entire thesis.',
  },
  {
    kind: 'para',
    text: 'What the monolith buys is speed, and the reason is worth tracing through the trap walk from lesson 1.2. A user program requesting service executes a trap instruction; the hardware switches the CPU from user mode to kernel mode — the mode bit flipping from 1 to 0 — saves the return state, and enters the kernel at a numbered entry (on x86-64 Linux, read is syscall 0, write 1, open 2, close 3). That single boundary crossing is the only expensive step in the whole request. Once inside, the kernel\'s file-system code calls the buffer cache, which calls the driver, which programs the device: every one of those hops is a plain function call operating on shared data structures, with no further mode switches, no address-space changes and no message copies. The monolith therefore has very little overhead in its system-call interface, and communication within the kernel is fast. That speed is why, despite every cost about to be listed, monolithic evidence survives in every major bloodline — UNIX, Linux and Windows all carry it.',
  },
  {
    kind: 'para',
    text: 'What the monolith costs is maintainability and fault tolerance, and the verdict of the operating-system canon is blunt: such kernels are difficult to maintain. The technical name for the underlying disease is **tight coupling** — a design in which a change to one part can have wide-ranging effects on other parts. Inside one address space nothing enforces modularity: any code may touch any data structure, so a redesign of, say, the buffer cache can ripple through the file system, the drivers and the network stack in a single editing session. Worse, every line of kernel code shares one fate. A buggy driver running in kernel space can take the whole machine down — the event UNIX users call a **kernel panic**, the kernel\'s discovery of a state it cannot safely repair, ending in a deliberate halt of the entire system. The monolith\'s mistake domain is the whole machine: whatever any subsystem gets wrong, every program running on the computer pays for it.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'A monolith is not a small thing',
    text: 'The Linux kernel crossed roughly 40,000,000 lines of source early in 2025 — the banked census figure is 39,819,522 lines at the end of 2024 — and every one of those lines runs in kernel mode, in one address space, with full privilege. Monolithic does not mean miniature; it means undivided. The honest question about a structure that size is not \'why is it fast?\' — a call is a call — but \'how is it maintained at all?\' Hold that question: the module discipline later in this lesson is the beginning of the answer, and it is a discipline laid on top of the structure, not a replacement for it.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Monolithic is not an insult',
    text: 'Students often read \'monolithic\' as a criticism, as if the term meant badly built. It does not. The term names a property — one address space, everything kernel-side — and a brilliantly engineered system can hold that property, as Linux\'s scale and longevity prove. When an examination asks you to classify a kernel as monolithic, it is asking where the code runs, not how well it was written. Save your judgment for the trade-offs, which is where the marks live.',
  },
  {
    kind: 'para',
    text: 'Why, with costs like these, does the monolith survive everywhere? Because its costs are paid by maintainers — a slow, human-scale tax of care, review and regression testing — while its benefit is collected by users on every single request, at machine speed. Users feel speed every day; they feel architecture only on the day something breaks, and by then the choice was made decades ago. That asymmetry explains the shape of the counter-revolution that followed. The first serious alternative did not attack the monolith\'s speed at all, since speed was its virtue; it attacked the monolith\'s discipline. The layered approach kept everything in the kernel and instead insisted that the interior be built as an ordered stack — the subject of the next section. Before we climb that stack, fix the vocabulary.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'monolithic structure',
        def: 'An operating-system organization in which all kernel functionality — file system, scheduling, memory management, drivers — is compiled into a single static binary running in one kernel address space, with the system-call interface as its only published boundary. Traditional UNIX is the archetype.',
      },
      {
        term: 'single address space',
        def: 'One shared collection of memory regions with no internal protection walls: every component inside can call and modify every other directly, as functions in one program.',
      },
      {
        term: 'tight coupling',
        def: 'A design property in which a change to one component forces changes in others; the monolith\'s signature cost, making the system difficult to maintain and extend.',
      },
      {
        term: 'kernel panic',
        def: 'The kernel\'s discovery of an internal state it cannot safely repair, ending in a deliberate halt of the whole system; in a monolith, the shared fate of every buggy kernel-side component.',
      },
    ],
  },
]
