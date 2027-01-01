# COA ch.1 SPEC — 'The Architect's View' (CS RUN 81, 4 lessons, whole-book law)

Book: computer-organization-architecture (the CS shelf's next registry-order book, 11 chapters / 44 planned, prefix `coa-`). ch.1 number 1, slug `the-architects-view`, plannedLessons in order below. Every register below is engine-pinned by docs/research/coa-ch01-wip/pin_check_coa1.py (28/28 ALL GREEN before prose) — recompute, never copy. STUDY-NEVER-REPRODUCE: Stallings 11e ch.1 + CS:APP 3e ch.1 are the GROUND, never the source of sentences, tables or figures; every witness is our own.

## Seat 1.1 — 'Organization versus Architecture' (id coa-organization-versus-architecture)
- The two-lens contract: ARCHITECTURE = the attributes a programmer may rely on (is there a multiply instruction? how many bits per word? which addressing modes exist?); ORGANISATION = how the machine actually builds them (a dedicated multiply unit, or repeated addition, or a shift-and-add wall).
- The engine witness: a 39-bit repeated-addition multiply costs up to 39 add cycles; a dedicated unit can do it in one — SAME architecture, different organisation, different price. One architecture can carry many organisations (the family concept): the contract survives while the price changes.
- The exam framing (S3/U2 ledger lines seed here, uncovered): machine instructions and addressing modes sit on the architecture side; ALU/data-path/control sit on the organisation side.
- Quiz key: probe FREE vs the live bank; 5 questions x 5 options.
- Figures: >= 6 body + >= 2 solution. A two-lens split diagram; a one-architecture-many-organisations family tree; the multiply-price bar (1 unit vs 39).

## Seat 1.2 — 'The IAS Machine: the Stored-Program Ancestor' (id coa-ias-machine-stored-program-ancestor)
- PINNED (all text-pinned in the engine): von Neumann's 1946 EDVAC proposal -> the stored-program concept; the IAS machine at the Princeton Institute for Advanced Studies.
- Memory: 4,096 words x 40 bits = 163,840 bits total; a word is EITHER a number (sign + 39-bit value) OR two 20-bit instructions; a 20-bit instruction = 8-bit opcode + 12-bit address; the 12-bit field addresses exactly 4,096 locations (2^12 = 4096 — the address space and the memory size MATCH BY DESIGN).
- 21 instructions total. AC + MQ hold operands/results; multiplying two 40-bit numbers yields an 80-bit product split 40+40 across AC:MQ.
- Figures: the IAS structure diagram (CPU: control unit + ALU + AC/MQ; memory; I/O, one bus set); the word-format twin diagram (number word vs two-instruction word); the address-math strip (2^12 = 4096).
- Born-ELI5 throughout: 'the recipe lives in the same kitchen as the ingredients'.

## Seat 1.3 — 'The Tour: from Bits to a Running Program' (id coa-the-tour-from-bits-to-running-program)
- The CS:APP-shaped tour, re-voiced as our own walk: a source file becomes (1) preprocessed, (2) compiled to assembly, (3) assembled to object code, (4) linked with libraries into an executable, (5) loaded and run as a PROCESS. Four stages before the OS takes over.
- The hardware census on the way: buses carry address/data/control; the storage hierarchy sits between registers and disk (latency ladder ordering pinned: regs < cache < DRAM < disk); a 64-bit machine moves 8-byte words.
- The three OS abstractions the tour ends on: processes, virtual memory, files. The chapter's honest promise: lessons 2-11 of the book re-walk this tour machine-first.
- Figures: the compile-chain pipeline (5 stations); the storage-hierarchy ladder; the three-abstraction umbrella diagram.

## Seat 1.4 — 'The Generations and the Census' (id coa-generations-and-the-census)
- The pinned generation census: gen 1 vacuum tubes (1946-57), gen 2 transistors (1958-64), gen 3 integrated circuits (1965-71), gen 4 LSI/VLSI (1972-present); spans strictly increase and never overlap (engine-asserted).
- ENIAC's decimal honesty: a ring of 10 vacuum tubes per decimal digit (from the text's own problem) — the tube-price of a digit.
- Moore's-law arithmetic, computed live: 2-year doubling gives 32x in 10 years and 1024x in 20; the doubling chain reaches 128 in 7 steps.
- The census lands on the doorstep: every later chapter (performance ch.2, arithmetic ch.11, logic ch.12, the ISA ch.13-15) lives inside a generation this lesson names.
- Figures: the four-generation timeline bar; the tube-ring digit diagram; the doubling curve (2^(t/2)).

## Seat-wide laws (protocol v9.6+)
- Born-ELI5: every concept opens with 'In five-year-old words:'.
- 4,000+ words per lesson; >= 6 body figures + >= 2 solution figures per lesson; SVG palette law (16 sanctioned colors); SVG '<' as &lt;; caret law (no ^ in plain text; KaTeX spans for powers); formula fields BARE LaTeX; keys probed FREE vs the live bank with pairwise Hamming >= 3; exercises 4 per set x 3 levels with Sol./Now,/So,/Hence chains; one spec per lesson (this file); the opus swarm with the orchestrator direct-write fallback; assemble via the part-file block-scope pattern (block-scoped consts + hoisted lets), then verify-cs-coa-ch01.ts, scoped tsc/eslint, lib:pack + lib:check, chapter close = ledgers + PAT push.
- The banked ground: docs/research/coa-ch01-wip/ (stallings-coa11e-ch01-ref.txt 80,970 chars + pin_check_coa1.py + this spec).
