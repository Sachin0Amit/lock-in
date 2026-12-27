import type { Lesson } from '../../src/data/library/types'

const lesson1R: Lesson = {
  id: 'cf-unit-1-completion-review',
  number: '1.R',
  title: 'Unit 1 Completion Review',
  concepts: [
    'the whole-machine map: hardware, census and the invisible half in one view',
    'the information processing cycle and the five von Neumann units, revisited',
    'the stored-program concept as the chapter’s hinge',
    'the hardware census: axes, families, generations and Moore’s law',
    'the software half: the operating system as manager',
    'the chapter’s formula and vocabulary harvest',
  ],
  objectives: [
    'by the end you can draw the whole-machine map again from memory — the IPOS spine, the five von Neumann units, the software half riding above',
    'by the end you can say the chapter’s engine-pinned numbers cold: the $2^{n}$ ladder, the cycle-time law, the Moore arithmetic',
    'by the end you can file any machine you meet into the eleven families and the five generations, axis by axis',
    'by the end you can name the software families and walk the boot sequence from power to login',
    'by the end you can trace one program’s life across hardware and software in one breath, and argue the chapter’s essay honestly',
  ],
  prerequisites: [
    'cf-the-basic-structure-and-operation-of-the-computer',
    'cf-a-census-of-hardware-desktops-to-embedded-chips',
    'cf-software-the-invisible-half-of-the-machine',
  ],
  sources: ['cs-cf-web-ground'],
  blocks: [
    // ---------- the opening ----------
    { kind: 'para', text: 'Three lessons ago, the word *computer* was just a box to you. A box that hummed on a desk. A box doing things you could not see. This chapter spent its whole length making that word bigger, until it cracked open. Lesson 1.1, ‘The Basic Structure and Operation of the Computer’, went inside the box. It found a *structure*: the information processing cycle, five functional units, the stored program, the fetch–decode–execute dance, and the measurable machine — clock, word, bus, address space. Lesson 1.2, ‘A Census of Hardware: Desktops to Embedded Chips’, stepped outside the box. It found a *family tree*: four census axes, eleven families, five generations, Moore’s law — from a room of tubes to chips hiding in car doors. Lesson 1.3, ‘Software: the Invisible Half of the Machine’, found the *invisible half* riding on both. It names the parts: the operating system as manager, the utilities and drivers, the boot sequence, the license families. So the word *computer* now means three things. A structure. A census. An invisible half. This review has two jobs. First, put the whole chapter back together into ONE map you can draw again from memory. Second, make you USE it — because a chapter’s facts that cannot be used were never really learned. Can you say the five units out loud already? Try it. Then read on. Every number below was engine-pinned before this prose was written; the recap is the chapter, restated at bench speed.' },

    // ---------- the one map ----------
    { kind: 'heading', text: 'The Chapter in One Map' },
    { kind: 'figure', caption: 'The whole machine in one map. The spine is the information processing cycle: data in through the input unit (I), work inside the CPU’s control unit and ALU (P), meaning out through the output unit (O), keeping in primary memory (S). Above it rides the software half — the applications you choose, riding the operating system, the manager that arbitrates every lap. The three buses join every unit to every other. And the loop closes, as stored results come back around as new input.', svg: wholeMachineMapSvg() },
    { kind: 'para', text: 'Read the map top to bottom, like a picture-book page. At the top sits the invisible half of lesson 1.3. The *applications* are the programs you pick yourself — browser, editor, game. They ride on the *operating system*, the manager. Its five duties — process management, memory management, file management, device management, plus the user interface — let one machine be shared fairly among many programs. See the dashed arrow? It says it plainly: the OS arbitrates every lap the hardware takes. In the middle sits the von Neumann census of lesson 1.1. The **input unit** waits at the left — keyboard, mouse, touchscreen, sensors — and data crosses in there. The **CPU** sits in the middle, with the control unit directing from above and the arithmetic and logic unit computing below. The **output unit** sits at the right — screen, printer, speakers — handing meaning out. And **primary memory** sits below, holding the running program and its data. Remember the toy box? That was memory — the seat the stored-program concept made central. The three **buses** join every unit to every other: the address bus names *where*, the data bus carries *what*, the control bus commands *when*. And over the whole machine runs the spine: the information processing cycle, $I \\to P \\to O \\to S$. Input through the input unit. Processing inside the CPU. Output through the output unit. Storage in memory. It closes into a loop, because stored results can be taken as input again. And the census of lesson 1.2? That is the world outside the map: the eleven families and five generations this one structure wears at every size — from a warehouse of racks to a chip in a door.' },
    { kind: 'callout', tone: 'definition', title: 'The whole machine, defined once', text: 'A computer is said to be a machine that runs the information processing cycle — input, processing, output, storage — on a structure of five von Neumann units (the input unit, the output unit, primary memory, and the CPU’s control unit and arithmetic and logic unit) joined by buses, under the direction of a stored program, with the software half — the operating system and its applications — riding the hardware. Thus the one map is the chapter in a single drawing: the structure, the invisible half, and the census of families waiting outside. In five-year-old words: a computer takes things in, works on them, hands meaning out, and keeps the rest for later. And a kindly manager called the OS rides on top, so every program gets its turn.' },

    // ---------- lesson 1.1 recap ----------
    { kind: 'heading', text: 'Lesson 1.1 Recap: the Structure and Operation' },
    { kind: 'para', text: 'The first lesson asked a lovely question. How does a box of switches come to seem thoughtful? It answered with parts and measures. First, the *cycle* — the rhythm. Every run, on any machine, follows $I \\to P \\to O \\to S$: data in, meaning out, kept for later, ready to come back round. Next, the *five units* — the team that carries the rhythm. The arithmetic and logic unit (ALU) is where $62 + 48$ physically happens. The control unit fetches, decodes and directs — but it never computes. Primary memory is the working desk that holds the running program and its data. And the input unit and the output unit are the cycle’s first and third beats, made of hardware. Then the *stored-program concept* — the hinge of the whole chapter. Instructions live in memory exactly as data does. So a program *is* data. Swap the memory and the machine has a new job — never a change of wiring. Remember ENIAC? It was announced on 14 February 1946, and it filled a room: 17,468 vacuum tubes, ~30 tons, ~150 kW, 5,000 additions per second. Yet it was re-wired by hand for every new job. Then UNIVAC I arrived — accepted 31 March 1951 as the first commercial computer — carrying the fix. Next, the *fetch–decode–execute cycle* — the machine’s only dance. The control unit fetches the instruction the program counter names. It decodes it. The named unit executes it. And the PC walks 100, 101, 102 — one lap per instruction. Last, the *measurable machine* gave you your first number words. The clock: cycle time $T = 1/f$ — the IBM PC 5150’s 4.77 MHz means each beat lasted about 209.6 ns, while 2 GHz gives 0.5 ns. The word: the fixed-width parcel — a 64-bit word is 8 bytes. The three buses. And the address space, where $n$ lines name $2^{n}$ locations.' },
    { kind: 'table', caption: 'The lesson 1.1 harvest, one row per idea: the concept, its one-line essence, and the engine-pinned witness that proves it.', head: ['Concept', 'One-line essence', 'The engine-pinned witness'], rows: [
      ['Information processing cycle', 'Input, processing, output, storage, looping', 'Every run, $I \\to P \\to O \\to S$'],
      ['Five functional units', 'ALU, control unit, memory, input, output', 'The 1945 EDVAC report’s five parts'],
      ['Stored-program concept', 'Instructions live in memory as data', 'UNIVAC I, 31 March 1951'],
      ['Fetch–decode–execute', 'The machine’s only dance, one lap per instruction', 'The PC walks 100 → 101 → 102'],
      ['Clock and cycle time', '$T = 1/f$, seconds per beat', '4.77 MHz ≈ 209.6 ns; 2 GHz → 0.5 ns'],
      ['Word', 'The fixed-width parcel of one move', 'A 64-bit word is 8 bytes'],
      ['Bus', 'Address names where, data carries what', 'Three buses join all five units'],
      ['Address space', '$n$ lines name $2^{n}$ locations', '16 lines → 65,536'],
    ] },
    { kind: 'para', text: 'Here come three worked recaps, to keep the numbers honest. Same mark list. Same ladder. Same PC walk. These are the very numbers the lesson’s engines pinned before any prose was declared done. Think of them as your warm-up laps.' },
    { kind: 'example', title: 'Recap Illustration: run the mark list 62, 48, 91, 77, 54 through the whole cycle one more time — count, sum, average, highest.', steps: [
      'Take the list as data first: five marks, sitting there, meaning nothing yet.',
      'So, add them up: $62 + 48 + 91 + 77 + 54 = 332$. The count is 5.',
      'Now, share fairly: $332 \\div 5 = 66.4$. Compare the marks, and the highest is 91 — look, five bare facts have become information.',
      'Hence the summary goes out at the output stage, and the file is kept in storage — the earned result, ready to come back as input.',
    ] },
    { kind: 'example', title: 'Recap Illustration: an address bus of 12 lines reaches how many locations? And one of 16?', steps: [
      'Take the address-space law: $n$ lines name $2^{n}$ locations — and every new line doubles the reach.',
      'So, with 12 lines: $2^{12} = 4{,}096$ locations — 4 KB exactly, one byte per location.',
      'Now, with 16 lines: $2^{16} = 65{,}536$ locations — the 64 KB rung of the ladder.',
      'Hence the jump from 12 to 16 lines is ×16. Four more lines buy sixteen times the reach — 4,096 to 65,536, engine-checked.',
    ] },
    { kind: 'example', title: 'Recap Illustration: walk the three-instruction program — load, add, store — through fetch–decode–execute, with the PC starting at 100.', steps: [
      'Take the program as it is stored: load at 100, add at 101, store at 102. The instructions sit in memory like data — the stored program at work.',
      'So, lap one: the control unit fetches memory[100], decodes load, and executes it — the PC steps forward to 101.',
      'Now, lap two: fetch at 101, decode add, and the ALU does the work — the PC steps to 102.',
      'Hence lap three: fetch at 102, decode store, and memory keeps the result. The PC walks on past — 100 → 101 → 102, one lap per instruction.',
    ] },
    { kind: 'example', title: 'Recap Illustration: the two clock witnesses — the 8088 at 4.77 MHz and a modern 2 GHz machine.', steps: [
      'Take the cycle-time law: $T = 1/f$ — beats per second in, seconds per beat out.',
      'So, the IBM PC 5150’s 8088 at 4.77 MHz: each beat lasted about 209.6 ns — the witness the chapter pinned.',
      'Now, a 2 GHz machine: $T = 0.5$ ns per beat. Double the rate, and the beat halves.',
      'Hence the honest comparison: each number is tempo, not speed. The law prices the pulse, never the program.',
    ] },
    { kind: 'callout', tone: 'warn', title: 'The two cautions you must carry forward', text: 'Two cautions travel with you from here. First: clock rate is tempo, not speed. A machine that finishes more work per beat can beat a faster-clocked one. The honest first guess is $\\text{instructions per second} \\approx f \\times \\text{IPC}$ — and that is a ballpark, labelled as one, never a measurement. Second: the machine does not understand. It fetches, decodes, executes, repeats — perfect discipline, zero comprehension. Whatever thoughtfulness you meet at a screen is speed plus structure plus the stored program’s reach. Not insight. Never insight.' },

    // ---------- lesson 1.2 recap ----------
    { kind: 'heading', text: 'Lesson 1.2 Recap: the Hardware Census' },
    { kind: 'para', text: 'The second lesson stepped outside the box and counted. What had the word *computer* grown into? Four *census axes* do the sorting. **Form factor**: the shape and size class. **Performance**: the work per second. **Power budget**: the watts allowed — wall or battery. **Dedication**: one job forever, or anything you ask. A classification that cannot cite its axis is an opinion, not a census. The *eleven families* run from the desktop tower to the embedded microcontroller, and every row is a trade — like swapping snacks in a lunchbox. The laptop trades performance for portability. The smartphone trades raw performance for a 3–8 W battery budget. The server trades the single user for many. The mainframe banks on dependable volume. The supercomputer spends everything for peak speed. And the games console sits honestly between families. *Moore’s law* is the growth census: observed 1965, revised 1975 to a doubling every two years — the arithmetic the recap below prices. The *five generations* are the era census: vacuum tubes 1946–1956, transistors about 1956–1964, integrated circuits 1964–1971, microprocessors 1971 onward. And the honest fifth? A label with fuzzy edges — never a crisp switch. The *personal-computing arc* rides the fourth generation. It starts with the Altair 8800 (the January 1975 Popular Electronics cover). Then come the Apple II (1977), the IBM PC 5150 (1981), and the Macintosh (1984). Then the iPhone (announced 9 January 2007). And the Raspberry Pi (29 February 2012, at 35 dollars). And the *embedded census* is the quiet majority. A typical modern car carries roughly 50–100 electronic control units. Premium vehicles? Up to about 150. The engine, the brakes, the battery and each door own one computer apiece.' },
    { kind: 'table', caption: 'The families census recap — one row per family: the axis it gives up, and why. Read each row like a trade: which prize did this family buy, and which did it sell?', head: ['Family', 'The axis it sacrifices (and why)'], rows: [
      ['Desktop tower', 'Portability — wall power buys raw performance'],
      ['All-in-one desktop', 'Upgradability — fewer cables, sealed slab'],
      ['Laptop', 'Some performance — the battery caps the watts'],
      ['Tablet', 'Creation heft — reading and browsing first'],
      ['Smartphone', 'Raw performance — a 3–8 W budget rules all'],
      ['Workstation', 'Price — one desk buys the heavy jobs'],
      ['Server', 'The single user — it serves many instead'],
      ['Mainframe', 'Flexibility — it banks on dependable volume'],
      ['Supercomputer', 'Everything but speed — a hall, a crew, a bill'],
      ['Games console', 'Dedication wobbles — locked to games, yet desktop-class'],
      ['Embedded MCU / SBC', 'General-purpose use — one job, hidden forever'],
    ] },
    { kind: 'para', text: 'Want to try the filing yourself? Place these everyday machines by the axis each one gives up. The test is always the compromise — never a single ranking:' },
    { kind: 'list', marker: 'roman', items: [
      'the phone in your pocket gives up raw performance to its battery — the 3–8 W budget shapes its whole personality;',
      'the rack in the machine room gives up the single user — it exists to serve thousands who arrive at once;',
      'the room-sized batch machine gives up flexibility — it banks on dependable volume, with its own engineers on call;',
      'the set-top box under the television gives up full freedom — desktop-class parts, locked to games and one curated store;',
      'the chip timing the washing drum gives up general-purpose use — one job, hidden forever.',
    ] },
    { kind: 'example', title: 'Recap Illustration: match each machine to its generation — ENIAC, UNIVAC I, System/360, the Intel 4004, the IBM PC 5150.', steps: [
      'Take the generation edges as your ruler: tubes 1946–1956, transistors 1956–1964, integrated circuits 1964–1971, microprocessors 1971 onward.',
      'So, ENIAC (1946) and UNIVAC I (1951) sit in the first generation — the vacuum-tube era.',
      'Now, System/360 (1964) sits in the third — the integrated-circuit era — and the Intel 4004 (15 November 1971) opens the fourth.',
      'Hence the IBM PC 5150 (12 August 1981) rides the fourth too — the microprocessor generation that still runs today.',
    ] },
    { kind: 'example', title: 'Recap Illustration: Moore arithmetic — from the 4004’s 2,300 transistors (1971), what does the revised cadence force by 2011?', steps: [
      'Take the revised cadence: one doubling every two years (Moore, 1965; revised 1975).',
      'So, count the span: $2011 - 1971 = 40$ years.',
      'Now, the growth factor: $2^{20} = 1{,}048{,}576$ — twenty doublings, engine-built by doubling from one.',
      'Hence the count: 2,300 × 1,048,576 = 2,411,724,800 — about 2.4 billion transistors, engine-checked digit by digit.',
    ] },
    { kind: 'callout', tone: 'insight', title: 'The one discipline behind the census', text: 'Every family is a compromise. A machine can lose on one axis and win on another. That is why eleven families live side by side, instead of one winner sweeping the board. When you sort a machine, cite the axis. Say *a smartphone sacrifices raw performance to a 3–8 W battery budget* — that is a census. Say *a smartphone is worse than a desktop* — that is an opinion wearing a census badge. The same discipline dates the generations. The first four are switches of the switching technology, each with a pinned witness. The fifth is branding plus continued scaling — a label with fuzzy edges, drawn dashed and never banded.' },

    // ---------- lesson 1.3 recap ----------
    { kind: 'heading', text: 'Lesson 1.3 Recap: the Invisible Half' },
    { kind: 'para', text: 'The third lesson crossed the line the first two had drawn. Hardware is structure. Software is behaviour. And the stored program is the bridge that lets one fixed structure carry endless behaviours — one toy box, a new toy every day. The census of the invisible half has two great families. *System software* manages the machine itself: the operating system, the utilities, the device drivers. *Application software* is the half you choose for your own work. The *operating system* is the manager, and its five duties are worth saying cold, like a rhyme. **Process management**: fair turns at the CPU for every running program. **Memory management**: each program’s parcel kept apart, so nobody steps on anyone’s toys. **File management**: named storage, found again. **Device management**: every keyboard, disk and screen reached through its drivers. And the *user interface* — the UI — without which the machine would be unusable. *Utilities* do the housekeeping: cleanup, backup, antivirus. *Drivers* are the small programs that teach the manager one device’s language. The *boot sequence* is the waking order. It is fixed, because each stage knows only enough to build the next one’s seat: firmware → bootloader → kernel → login. The *platform question* asks which operating system — and which hardware beneath it — a program depends on. And the *license families* are the honesty census of the software world. Proprietary: buy permission, source closed. Freeware: free to use, source closed. Shareware: free to try, pay to keep. Open source: source public, licensed to study, change and share.' },
    { kind: 'table', caption: 'The software families recap — one row per member of the invisible half, with its one-line essence.', head: ['Software family', 'One-line essence'], rows: [
      ['System software', 'Manages the machine itself — the OS, utilities, drivers'],
      ['Operating system', 'The manager: process, memory, file, device + the UI'],
      ['Utility', 'Housekeeping — cleanup, backup, antivirus'],
      ['Device driver', 'Teaches the OS one device’s language'],
      ['Application software', 'The programs you choose — browser, editor, game'],
      ['Firmware / bootloader', 'The first code that runs, waking the machine'],
      ['Proprietary license', 'Buy permission, source closed, per-seat fees'],
      ['Freeware', 'Free to use, source closed'],
      ['Shareware', 'Free to try, pay to keep'],
      ['Open source', 'Source public — licensed to study, change, share'],
    ] },
    { kind: 'algorithm', title: 'The Boot Sequence, Recalled', lines: [
      { code: 'power arrives — the firmware wakes first', note: 'the factory-fixed code on the board, too small to see' },
      { code: 'the firmware checks the hardware, then hands control to the bootloader', note: 'the check that everything essential answers' },
      { code: 'the bootloader loads the kernel from storage', note: 'the hand-off from the machine’s fixed code to the chosen system' },
      { code: 'the kernel initialises processes, memory, files and devices', note: 'the manager’s duties coming alive one by one' },
      { code: 'login appears — the UI is ready', note: 'the OS begins arbitrating; your programs may now ask' },
    ], note: 'The order is fixed because each stage knows only enough to hand control to the next — nothing later exists until the earlier stage builds its seat. The fetch–decode–execute loop of lesson 1.1 begins its endless laps only when this staircase ends.' },
    { kind: 'example', title: 'Recap Illustration: a user presses the power button. Put the four boot stages in order, and say each stage’s one job.', steps: [
      'Take the stages as they are named: the firmware, the bootloader, the kernel, the login screen.',
      'So, first comes the firmware — the factory-fixed code wakes up and checks the hardware.',
      'Now, the bootloader loads the kernel from storage, and the kernel brings processes, memory, files and devices to life.',
      'Hence login appears last — the UI is ready, and from here the OS arbitrates every lap.',
    ] },
    { kind: 'example', title: 'Recap Illustration: sort each program into its family — (a) the manager giving every program fair turns; (b) the antivirus; (c) the program teaching the manager a new printer’s language; (d) the word processor.', steps: [
      'Take the family test first: does the program manage the machine, or serve the user? One question, and you have it.',
      'So, (a) is the operating system — the head of system software — and (b) the antivirus is a utility.',
      'Now, (c) is a device driver — it teaches the OS the printer’s language.',
      'Hence (d) the word processor is application software — the visible half, chosen by you.',
    ] },
    { kind: 'callout', tone: 'historical', title: 'The invisible half’s witnesses', text: 'Two numbers show how huge the invisible half is. The Linux kernel — begun by Linus Torvalds in August 1991 — crossed about 40,000,000 lines early in 2025. One program! An encyclopaedia of code, built in public, under an open-source license. And Android 1.0, released 23 September 2008, rode that kernel onto billions of pocket machines. The invisible half decided what a *phone* would mean. The invisible half is invisible the way an iceberg’s mass is: the larger part sits below the waterline of the screen.' },

    // ---------- the formula harvest ----------
    { kind: 'heading', text: 'The Formula Harvest' },
    { kind: 'para', text: 'A chapter ends by packing the bag for the next trip. What goes in? The things you must know cold. Here are six cards from the chapter’s formula sheet, restated once. Then one derivation, recalled in a chain — because the Moore arithmetic is the chapter’s own engine at work. Pick each card up. Say it out loud. Then put it in the bag.' },
    { kind: 'formula', name: 'The address-space law', latex: '2^{n} \\text{ locations from } n \\text{ address lines}', note: 'every line you add doubles the reach: 12 lines reach 4,096; 16 reach 65,536; 20 reach 1,048,576; 24 reach 16,777,216.' },
    { kind: 'formula', name: 'The cycle-time law', latex: 'T = \\frac{1}{f}', note: 'seconds per beat, from beats per second: 2 GHz gives 0.5 ns, and the IBM PC 5150’s 4.77 MHz gave about 209.6 ns.' },
    { kind: 'formula', name: 'The Moore growth law', latex: 'N(t) = N_0 \\cdot 2^{\\Delta t/2}', note: 'the 1965 observation, revised in 1975: one doubling every two years — twenty doublings in the forty years from the 4004 to 2011.' },
    { kind: 'formula', name: 'The boot order', latex: '\\text{firmware} \\to \\text{bootloader} \\to \\text{kernel} \\to \\text{login}', note: 'the waking order — fixed, because each stage knows only enough to build the next one’s seat.' },
    { kind: 'formula', name: 'The IPOS recap', latex: '\\text{input} \\to \\text{processing} \\to \\text{output} \\to \\text{storage}', note: 'the four beats of every run, closing into a loop — stored results can come back as input again.' },
    { kind: 'formula', name: 'The stored-program identity', latex: '\\text{instructions} \\equiv \\text{data in the one memory}', note: 'the chapter’s hinge: the machine is re-tasked by a change of memory — never by a change of wiring.' },
    { kind: 'derivation', title: 'The Moore growth, recalled in one chain', statement: 'Start from the Intel 4004’s 2,300 transistors (released 15 November 1971). The revised Moore cadence — one doubling every two years — now forces the transistor count after forty years. Watch the chain run.', steps: [
      { label: 'Span', formula: '\\Delta t = 2011 - 1971 = 40 \\text{ years}', explanation: 'the honest span, pinned at both ends: the 4004’s release year, and the census year of the lesson 1.2 computation.' },
      { label: 'Doublings', formula: '20 = \\frac{40}{2}', explanation: 'the revised 1975 cadence — one doubling every two years — turns forty years into twenty doublings.' },
      { label: 'Growth factor', formula: '2^{20} = 1{,}048{,}576', explanation: 'twenty doublings, built by doubling from one — the same ladder the address bus rides.' },
      { label: 'The count', formula: 'N = 2{,}300 \\times 1{,}048{,}576 = 2{,}411{,}724{,}800', explanation: 'the engine-computed product, checked digit by digit: 2,411,724,800 in plain digits.' },
    ], result: 'so forty years of the revised cadence force $2{,}300 \\times 2^{20} = 2{,}411{,}724{,}800 \\approx 2.4 \\times 10^{9}$ — about 2.4 billion transistors.' },
    { kind: 'callout', tone: 'insight', title: 'What to carry to chapter 2', text: 'Chapter 2 is called ‘Interacting with Your Computer’. It takes the human side of the map: the input and output devices that carry the cycle’s first and third beats. What goes in your bag? The $I \\to P \\to O \\to S$ spine — every device chapter 2 meets serves one beat of it. The OS’s device management — the manager’s fourth duty is exactly what those devices plug into. The census axes — devices get filed by the same four questions. And the two laws, $2^{n}$ and $1/f$, which price reach and tempo wherever you meet a bus or a clock.' },

    // ---------- the chapter timeline ----------
    { kind: 'heading', text: 'The Chapter Timeline' },
    { kind: 'figure', caption: 'The chapter timeline: the chapter’s ten pinned machines, placed by their years across 1940–2020. ENIAC 1946 and UNIVAC I 1951 ride the tube era; the Intel 4004 (1971) opens the microprocessor band, where the Altair 8800 (1975), Apple II (1977), IBM PC 5150 (1981), Macintosh (1984), Linux kernel (1991), iPhone (2007) and Raspberry Pi (2012) follow. Above the axis: the four solid generation bands. At the right: the honest fifth, drawn dashed with fuzzy edges. Below: the three lessons’ eras, bracketed.', svg: chapterTimelineSvg() },
    { kind: 'para', text: 'The timeline lines the chapter’s witnesses up, left to right — walk it like a picture on a wall. ENIAC (14 February 1946) and UNIVAC I (31 March 1951) ride the vacuum-tube first generation: the founding structure, lesson 1.1’s witnesses, the era the first bracket names. The Intel 4004 (15 November 1971, 2,300 transistors) opens the microprocessor fourth generation. The personal-computing arc rides it. The Altair 8800’s January 1975 cover came first, then the Apple II 1977, the IBM PC 5150 (12 August 1981, 4.77 MHz, 16 KB), and the Macintosh 1984. Then the invisible half comes of age — that is the third bracket. The Linux kernel (August 1991). The iPhone (announced 9 January 2007). And the Raspberry Pi (29 February 2012, at 35 dollars). Above the axis sit the four solid generation bands. At the right, the dashed red box is the honest fifth — a label with fuzzy edges, drawn dashed, never banded. Below the axis, the three brackets band the three lessons’ eras. Every date on the line was banked in the lesson that earned it; the review only re-arranges the witnesses on the shelf.' },
    { kind: 'callout', tone: 'historical', title: 'The arc in one breath', text: 'Say it in one breath. From a room drawing ~150 kW to a 35-dollar credit-card board — in sixty-six years. Moore’s cadence, observed 1965 and revised 1975 to a doubling every two years, is the engine of the sweep. Twenty doublings from the 4004’s 2,300 transistors force about 2.4 billion — the arithmetic the harvest above pins. And the honest note that keeps the timeline true: it is the chapter’s own witness list, nothing more. That restraint is exactly what a review is for.' },

    // ---------- the vocabulary harvest ----------
    { kind: 'heading', text: 'The Vocabulary Harvest' },
    { kind: 'para', text: 'The chapter’s vocabulary, harvested once. Fifteen words a computer-literate reader owns after unit 1. Each definition is one self-contained sentence, just as the lessons boxed them. Tick each one off as you read — do you own it yet?' },
    { kind: 'terms', items: [
      { term: 'Information processing cycle', def: 'The information processing cycle is the rhythm of every computer run — data in (input), work done (processing), meaning out (output), kept for later (storage) — and it loops, because stored results can come back as input again.' },
      { term: 'Stored-program concept', def: 'The stored-program concept is the design that keeps a program’s instructions in memory exactly like data, so the control unit can fetch and execute them one by one.' },
      { term: 'Arithmetic and logic unit', def: 'The arithmetic and logic unit (ALU) is the part whose circuits do the machine’s adding and its comparing — the calculator inside.' },
      { term: 'Control unit', def: 'The control unit is the part that fetches each instruction, decodes it, and tells the other units what to do — the traffic guard that never computes itself.' },
      { term: 'Bus', def: 'A bus is a shared road for bits between the units — the address bus says where, the data bus carries what, the control bus says when.' },
      { term: 'Address space', def: 'The address space is the set of memory boxes the address bus can name — $2^{n}$ of them for $n$ address lines, so every added line doubles the reach.' },
      { term: 'Clock rate', def: 'The clock rate is how many pulses the machine’s clock beats each second, measured in hertz, and the cycle time $T = 1/f$ is its flip-side.' },
      { term: 'Word', def: 'A word is the machine’s parcel of data — the fixed number of bits its registers, buses and memory move in one go.' },
      { term: 'Moore’s law', def: 'Moore’s law is the 1965 observation, revised in 1975 to a doubling every two years, that an affordable chip’s transistor count keeps doubling on schedule.' },
      { term: 'Embedded system', def: 'An embedded system is a small computer hidden inside a bigger product to run just that one thing, never seen by its user.' },
      { term: 'Electronic control unit', def: 'An electronic control unit (ECU) is one small one-job computer inside a car, and a typical modern car carries roughly 50–100 of them — up to about 150 in premium vehicles.' },
      { term: 'System software', def: 'System software is the family that manages the machine itself — the operating system, the utilities, and the device drivers.' },
      { term: 'Operating system', def: 'The operating system is the system software that manages the machine’s processes, memory, files and devices, giving every program fair turns through its drivers.' },
      { term: 'Device driver', def: 'A device driver is the small system program that teaches the operating system one device’s language so the manager can run it fairly.' },
      { term: 'Software license', def: 'A software license is the legal statement of what you may do with a program — the honest families being proprietary, freeware, shareware and open source.' },
    ] },

    // ---------- mixed synthesis ----------
    { kind: 'heading', text: 'Mixed Synthesis' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner — the chapter’s typology, honestly labelled', text: 'This corner is honest about what exams ask. Banking and SSC computer-awareness papers, and school and board computer-science papers, draw on this chapter with a stable typology across all three lessons. Count the nine shapes on your fingers. (i) Ordering the information processing cycle. (ii) Unit identification — which unit computes (the ALU), which directs (the control unit), which holds the running program (primary memory). (iii) The stored-program concept — instructions in the same memory as data. (iv) Address arithmetic — $2^{n}$ locations from $n$ lines, with $2^{16} = 65{,}536$ the perennial favourite. (v) Generation matching — ENIAC the tube witness, the 4004 the microprocessor door. (vi) Census counts — roughly 50–100 ECUs in a typical car, up to about 150 in premium vehicles. (vii) Software classification — the OS, a utility, a driver, an application. (viii) The boot order. (ix) The license families. The exercise sets below include items in exactly this style, labelled exam-style — original items in the examination idiom, not real past-paper questions.' },
    { kind: 'para', text: 'From the above discussion, it follows that the word *computer* now names three things at once. First, a **structure**: the information processing cycle, running on five von Neumann units joined by three buses. The program counter points it through the fetch–decode–execute loop. It is measured by clock rate ($T = 1/f$), word, bus width and address space ($2^{n}$ locations). Second, a **census**: eleven families sorted by four axes, five generations dated from tubes to microprocessors, Moore’s two-year doubling behind the sweep, embedded machines the quiet majority. Third, an **invisible half**: the operating system managing processes, memory, files and devices through drivers, booted in a fixed order, licensed in four honest families. And the chapter’s own essay question — how does a box of switches come to seem thoughtful? — gets the same answer three ways: it is fast, structured and re-taskable; it is shareable; it is everywhere. Not one word of that answer is *understands*. Do you see it? The box never thinks. The thinking was deposited, by people, into the program.' },
    { kind: 'list', marker: 'roman', items: [
      'the machine is the cycle on a structure — $I \\to P \\to O \\to S$ running on five units joined by buses;',
      'behaviour lives in memory, not wiring — the stored program is the hinge that gives the box a new job overnight;',
      'the measurable machine is tempo, parcel and reach — $T = 1/f$ for the clock, the word for the parcel, $2^{n}$ for the reach;',
      'the census is compromise — four axes, eleven families, and every row must name the axis it gives up;',
      'the generations are switches with witnesses — tubes, transistors, ICs, microprocessors — while the fifth is only a label with fuzzy edges;',
      'the invisible half is the manager — five duties, a fixed boot order, and drivers teaching each device its words;',
      'the licenses are honesty families — proprietary, freeware, shareware, open source;',
      'the box seems thoughtful because it is fast, structured, re-taskable, shareable and everywhere — never because it understands.',
    ] },

    // ---------- quiz ----------
    { kind: 'quiz', title: 'Check yourself — the chapter in five questions', items: [
      { q: 'Which sequence is the information processing cycle? Say the four beats in order.', options: ['Processing → input → storage → output', 'Input → processing → output → storage', 'Output → storage → input → processing', 'Storage → processing → output → input'], answer: 1, explain: 'Option 2 is the cycle: data comes in (input), gets changed (processing), is handed out as meaning (output), and is kept for later (storage) — $I \\to P \\to O \\to S$, the four beats of every run, closing into a loop. Option 1 starts at processing — impossible, because no data has entered yet to be worked on. Option 3 starts at output — but output hands out finished results, and nothing can come out before something went in. Option 4 starts at storage — but storage keeps earned results, and in the first beat of a run nothing has been earned yet.' },
      { q: 'A machine’s address bus carries 20 lines. How many different memory locations can it name?', options: ['512', '20,000', '2,048', '1,048,576'], answer: 3, explain: 'Option 4 is the address-space law: $n$ lines name $2^{n}$ locations, and $2^{20} = 1{,}048{,}576$ — a full MB at one byte per location, the ladder rung the chapter pinned. Option 1’s 512 is $2^{9}$ — the nine-line rung, miscounted on a twenty-line bus. Option 2’s 20,000 just sticks three zeros on the line count — but the ladder doubles with every line; it never counts by tens. Option 3’s 2,048 is $2^{11}$, the eleven-line rung — nine doublings short.' },
      { q: 'Which machine opens the microprocessor (fourth) generation?', options: ['The Intel 4004, released 15 November 1971', 'ENIAC, announced 14 February 1946', 'UNIVAC I, accepted 31 March 1951', 'The IBM System/360, announced 1964'], answer: 0, explain: 'Option 1 opens the fourth generation: the Intel 4004, released 15 November 1971 with 2,300 transistors — the first commercial microprocessor, the door the census dates from. Option 2’s ENIAC is the first generation’s witness — 17,468 vacuum tubes in a room-sized machine. Option 3’s UNIVAC I (1951) rides the tube generation too, even though it held the first commercial title. Option 4’s System/360 (1964) is the third generation’s witness — integrated circuits, not microprocessors.' },
      { q: 'What does the operating system’s device management really do?', options: ['It counts the ECUs hiding in a modern car', 'It stores each program’s files as bytes on disk', 'It hands running programs fair turns at the keyboard, disk and screen through drivers', 'It performs the machine’s arithmetic inside the ALU'], answer: 2, explain: 'Option 3 is the duty: device management is the manager’s traffic control — every program gets fair turns at the keyboard, the disk and the screen, and each device is reached through the driver that teaches the OS its language. Option 1 counts ECUs — that is the hardware census of lesson 1.2, a fact about cars, not a duty of any OS. Option 2 describes file management — the named-storage duty, a next-door duty, but not this one. Option 4 sends arithmetic to the ALU — that is hardware’s job; the OS never computes, it manages.' },
      { q: 'Which one of these belongs to the system software family?', options: ['A photo editor', 'The operating system', 'A web browser', 'A spreadsheet program'], answer: 1, explain: 'Option 2 heads the family: the operating system is the chief of system software — the manager that runs the machine itself, with utilities and drivers as its relations. Option 1’s photo editor is application software — a program you pick for a job you want done. Option 3’s browser is the most-used application of all, not a manager of machines. Option 4’s spreadsheet is an application too; remember, the family test is one question — does it manage the machine, or serve the user?' },
    ] },

    // ---------- exercises ----------
    { kind: 'exercises', title: 'Exercises 1.R — the mixed bench', sets: [
      { level: 'L1', questions: [
        { q: 'Sort each machine into its hardware family. (a) A pocket slab whose whole personality bends around a 3–8 W battery budget. (b) A room-sized machine with its own engineers, bought for dependable batch volume. (c) A chip hidden inside a washing machine, timing the drum. (d) A rack shelf in a machine room, serving thousands of arriving users. Name the family for each.', solution: [
          'Take the four census axes as your checklist: form factor, performance, power budget, dedication.',
          'Now, the pocket slab ruled by its watts is the smartphone, and the room with its own engineers is the mainframe.',
          'So, the hidden chip with one job is the embedded microcontroller, and the rack serving many is the server.',
          'Hence four machines, four families — and each verdict names its axis.',
        ], answer: '(a) smartphone, (b) mainframe, (c) embedded microcontroller, (d) server.' },
        { q: 'Sort each program into its software family from lesson 1.3. (a) The manager that gives every running program fair turns at the machine’s units. (b) A disk-cleanup and backup tool. (c) The small program that teaches the manager a new printer’s language. (d) The word processor this exercise was drafted in.', solution: [
          'Take the family test: does the program manage the machine, or serve the user?',
          'Now, the fair-turns manager is the operating system — the head of system software.',
          'So, the cleanup tool is a utility, and the printer-teacher is a device driver — both system software.',
          'Hence the word processor is application software — the visible half that you choose.',
        ], answer: '(a) operating system, (b) utility, (c) device driver, (d) application software.' },
      ] },
      { level: 'L2', questions: [
        { q: 'IPOS stage identification. A studio run: (a) the microphone takes in the sung take; (b) the processor corrects the pitch of every note; (c) the corrected track plays from the speakers; (d) the take is saved into the session file. Name the stage each act carries.', solution: [
          'Take the four stages as your checklist: input, processing, output, storage.',
          'Now, the microphone taking in the take is input — data crossing in.',
          'So, the pitch correction is processing, and the speakers are output.',
          'Hence the saved take is storage — the earned result, kept as future input.',
        ], answer: '(a) input, (b) processing, (c) output, (d) storage — the cycle in order.' },
        { q: 'Unit identification, one line each: (a) which unit holds the running program and its data; (b) which unit does the arithmetic and the comparisons; (c) which unit fetches and sequences the instructions; (d) which shared roads carry the bits between them all.', solution: [
          'Take the five units in census order: memory, the ALU, the control unit, and the buses.',
          'Now, the running program’s home is primary memory — the seat the stored program made central.',
          'So, the arithmetic and the comparisons belong to the arithmetic and logic unit (ALU).',
          'Hence the fetch-and-sequence duty is the control unit’s, and the roads are the three buses.',
        ], answer: '(a) primary memory, (b) the arithmetic and logic unit (ALU), (c) the control unit, (d) the three buses — address, data, control.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Address arithmetic drill: a controller board carries a 16-line address bus, and a games console carries 24 lines. How many different memory locations can each one name?', solution: [
          'Take the address-space law: $n$ lines name $2^{n}$ locations.',
          'So, at $n = 16$: $2^{16} = 65{,}536$ locations.',
          'Now, at $n = 24$: $2^{24} = 16{,}777{,}216$ locations.',
          'Hence the board reaches 65,536 and the console 16,777,216 — eight more lines buy a ×256 jump, as the strip below shows.',
        ], answer: '65,536 locations; 16,777,216 locations.', figures: [
          { caption: 'The doubling ladder strip: 12 lines reach 4,096, 16 lines reach 65,536, and 24 lines reach 16,777,216 — four more lines always buy ×16.', svg: ladderStripSvg() },
        ] },
        { q: 'Moore arithmetic drill: from the Intel 4004’s 2,300 transistors (15 November 1971), how many doublings does the revised cadence force across the forty years to 2011 — and what growth factor is that?', solution: [
          'Take the revised cadence: one doubling every two years.',
          'So, the span: $2011 - 1971 = 40$ years.',
          'Now, count the doublings: $40 \\div 2 = 20$ of them.',
          'Hence the growth factor: $2^{20} = 1{,}048{,}576$ — the number the full computation rides on.',
        ], answer: '20 doublings; a growth factor of 2²⁰ = 1,048,576.' },
        { q: 'Clock drill: a modern machine runs at 2 GHz. (i) What is its cycle time? (ii) A short program runs 200 instructions, and each needs 2 clock cycles — how long does the whole program take?', solution: [
          'Take the cycle-time law: $T = 1/f$.',
          'So, at $f = 2$ GHz: one beat lasts $T = 0.5$ ns.',
          'Now, the program’s work: $200 \\times 2 = 400$ cycles in all.',
          'Hence the total: $400 \\times 0.5 = 200$ ns — engine-checked as $200 \\times 2 \\times 0.5$.',
        ], answer: '(i) 0.5 ns; (ii) 200 ns in total.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Exam-style MCQ chain (original items in the bank/SSC computer-awareness idiom — not a real past paper): (i) match each machine to its generation and name the switching technology — ENIAC; (ii) UNIVAC I; (iii) the IBM System/360; (iv) the Intel 4004; (v) the IBM PC 5150; (vi) name the OS duty that hands running programs fair turns at the keyboard, the disk and the screen.', solution: [
          'Take the generation edges as your ruler: 1946, 1956, 1964, 1971 — tubes, transistors, integrated circuits, microprocessors.',
          'So, ENIAC (1946) and UNIVAC I (1951) sit in the first generation — vacuum tubes.',
          'Now, System/360 (1964) sits in the third — integrated circuits — and the 4004 (15 November 1971) opens the fourth: microprocessors.',
          'So, the IBM PC 5150 (12 August 1981, 4.77 MHz, 16 KB) rides the fourth generation too — see the strip below.',
          'And (vi) is device management — the OS duty that reaches every device through its drivers and arbitrates fair turns.',
          'Hence five machine matches plus one duty named — the census and the manager, both in the examination idiom.',
        ], answer: 'ENIAC and UNIVAC I → 1st (tubes); System/360 → 3rd (integrated circuits); the 4004 and the IBM PC 5150 → 4th (microprocessors); (vi) device management.', figures: [
          { caption: 'The generation-matching strip: ENIAC 1946 and UNIVAC I 1951 drop into the vacuum-tube first band, System/360 1964 into the integrated-circuit third, and the 4004 1971 plus the IBM PC 5150 1981 into the microprocessor fourth.', svg: generationMatchStripSvg() },
        ] },
        { q: 'A described machine, filed honestly: a credit-card-sized board with its ports showing, sold for 35 dollars for learning — the Raspberry Pi of 29 February 2012. File it by family, by generation, and by the axis it gives up.', solution: [
          'Take the four axes one at a time: form factor — a credit-card board with its ports showing; performance — modest, honest learning speed; power budget — a few watts from a small supply; dedication — open to anything.',
          'Now, the family: the census’s eleventh seat — the single-board computer, the embedded family’s teaching door.',
          'So, the generation: born 29 February 2012, deep in the microprocessor (fourth) generation.',
          'Hence the axis given up: raw performance — a 35-dollar board buys a doorway into computing, not a workstation.',
        ], answer: 'family: single-board computer; generation: fourth (microprocessors); axis sacrificed: raw performance.' },
        { q: 'Exam-style boot-order item (original item, labelled honestly — not a real past paper): a user presses the power button. Put the four boot stages in honest order, and say each stage’s one job.', solution: [
          'Take the stages as they are named: the firmware, the bootloader, the kernel, the login screen.',
          'So, the firmware comes first — the factory-fixed code wakes up and checks the hardware.',
          'Now, the bootloader loads the kernel from storage, and the kernel brings processes, memory, files and devices to life.',
          'Hence login appears last — the UI is ready, and from here the OS arbitrates every lap.',
        ], answer: 'firmware → bootloader → kernel → login.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The whole-machine trace: walk ONE program’s life through the map — a teacher’s five-mark summary program (marks 62, 48, 91, 77, 54; the program’s three instructions stored at addresses 100, 101 and 102) — naming the unit at work at every stage, while the OS arbitrates.', solution: [
          'Take the program’s life in map order: the keystrokes cross in at the input unit — and the OS arbitrates the turn.',
          'So, primary memory holds the program (at 100, 101, 102) and the marks — the stored program at work.',
          'Now, the control unit walks the fetch–decode–execute laps: PC = 100 (fetch the load), PC = 101 (fetch the add), PC = 102 (fetch the store) — the PC stepping one per lap.',
          'Then the ALU does the arithmetic: $62 + 48 + 91 + 77 + 54 = 332$, and $332 \\div 5 = 66.4$, with the highest mark 91 found by comparing.',
          'Hence the summary reaches the screen at the output unit, and the file is kept in storage — one program, five doors, as the strip below shows.',
        ], answer: 'the input unit (marks in) → primary memory (program at 100–102) → fetch–decode–execute (PC 100 → 101 → 102) → the ALU (sum 332, average 66.4, highest 91) → the output unit (the summary) — storage keeps the file, and the OS arbitrates throughout.', figures: [
          { caption: 'One program’s life through the five unit doors: keystrokes in at the input unit, the program held at 100–102 in memory, the control unit’s PC walk, the ALU’s sum 332 and average 66.4, the summary out — with the OS arbitrating from above.', svg: programLifeStripSvg() },
        ] },
        { q: 'Licensing and platform synthesis: three software products. (a) A bank buys a teller program — one vendor, paid per seat, source closed. (b) A studio gives away a painting tool — source closed, no charge. (c) A community publishes an operating system’s kernel source under a public licence — free to study, change and share. Name each license family, and say what the platform question asks of the bank’s tellers.', solution: [
          'Take the license families as your checklist: proprietary, freeware, shareware, open source.',
          'So, (a) is the proprietary family — bought per seat, source closed — and (b) is freeware — free of charge, but still closed.',
          'Now, (c) is open source — the source public, with the rights to study, change and share guaranteed — the Linux kernel’s road.',
          'Hence the platform question: the teller program runs only on the operating system it was built for — its answer rides on the platform underneath, hardware and OS together.',
        ], answer: '(a) proprietary, (b) freeware, (c) open source; the platform question asks which operating system — and which hardware under it — the software depends on.' },
        { q: 'The census applied to two machines: ENIAC (announced 14 February 1946, ~30 tons, ~150 kW, 5,000 additions per second) and a smartphone (a pocket slab on a 3–8 W budget). Say what can be compared honestly — and what must stay qualitative.', solution: [
          'Take the census axes as your honest ruler: form factor, performance, power budget, dedication.',
          'So, the honest contrasts: a room-sized, wall-powered machine against a pocket slab on a battery — form factor and power budget, both banked as ballparks.',
          'Now, performance: ENIAC’s 5,000 additions per second is pinned, but the chapter pinned no pocket figure — so no invented ratio; that comparison stays qualitative.',
          'Hence dedication flips the story last: both machines are general-purpose — the census says which axes moved, never a single ranking.',
        ], answer: 'honest contrasts: form factor (room vs pocket) and power budget (~150 kW from the wall vs a 3–8 W battery); performance stays qualitative — only ENIAC’s 5,000 additions per second is pinned; both are general-purpose.' },
      ] },
      { level: 'L6', questions: [
        { q: 'THE chapter essay: ‘How does a box of switches come to seem thoughtful?’ Argue it through the three lessons, with each lesson carrying one move.', solution: [
          'Take the essay’s three moves in chapter order: the structure, the manager, the census.',
          'First move (lesson 1.1): the stored program — behaviour lives in memory, not wiring, so one fixed box of switches can become a different machine overnight; then the fetch–decode–execute loop runs any program with perfect discipline and zero comprehension.',
          'Now, the second move (lesson 1.3): the manager — the operating system makes one machine shareable, arbitrating fair turns at every unit and hiding the hardware’s rough edges behind a usable face.',
          'So, the third move (lesson 1.2): the census — the same stored-program design scales from a room of tubes to a chip in a door, so the machine is everywhere a person turns.',
          'Hence the thesis: fast, structured, re-taskable, shareable, everywhere — the thoughtfulness is ours, deposited in the program, and never the box’s own.',
        ], answer: 'the box seems thoughtful because the stored program makes it re-taskable, the OS makes it shareable, and the census makes it everywhere — speed plus structure plus reach, never comprehension.' },
        { q: 'The honest-label essay: why is the ‘fifth generation’ a label with fuzzy edges, while the first four are census-grade switches? Argue it from the chapter’s own criterion.', solution: [
          'Take the chapter’s criterion first: a generation is a switch of the switching TECHNOLOGY — a measurable change in the physical thing that computes.',
          'So, generations one to four pass the test: tubes, transistors, integrated circuits, microprocessors — each a dated physical switch with a pinned witness (ENIAC 1946, the transistor era, System/360 1964, the 4004 of 15 November 1971).',
          'Now, the ‘fifth’ offers AI-era branding and ULSI scale — but continued scaling is a trend, and branding names a hope; neither is a crisp physical switch with a dated witness.',
          'Hence the honest verdict: the first four are switches, and the fifth is a label with fuzzy edges — drawn dashed, never banded — and the honesty itself is part of what the chapter teaches.',
        ], answer: 'the first four generations are technology switches with pinned witnesses; the ‘fifth’ is a label with fuzzy edges — branding plus continued scaling, not a crisp switch — so the chapter draws it dashed, never banded.' },
      ] },
    ] },

    // ---------- the closing ----------
    { kind: 'para', text: 'Which door opens next? Chapter 2, ‘Interacting with Your Computer’, takes the human side of the map: the input and output devices that carry the cycle’s first and third beats. Keyboards and pointing devices. Scanners, cameras and microphones. Monitors and their panels. Printers and speakers. You will meet how each one really works, and your first usability instincts — handing off later to Human-Computer Interaction on the shelf. And two doorsteps keep their promises from here. *Operating Systems* takes the manager’s full story — the five duties met as theory and design. *Computer Organization and Architecture* takes the machine’s story — the stored-program structure met as engineering. So look at what you now hold. The map is drawn. The census is counted. The invisible half has a name. The word *computer* has earned its width. Pack it all up, carry it whole, and step through the door into chapter 2.' },
  ],
}

