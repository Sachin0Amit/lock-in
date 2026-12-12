# SPEC seat 41 — 'The Stack: LIFO, PUSH and POP' (part files part-ds41-a/b/c.ts, blocks41a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id ds-the-stack-lifo-push-pop, number 4.1. Sources: cs-ds-clrs3e + cs-ds-skiena3e + cs-ds-gate-s4. Prerequisites: ds-the-linked-idea, ds-unit-3-completion-review.

**Arc (sections):**
1. Opening — the discipline named: the stack is the list with ONE open end (the top); LIFO — last in, first out; the buffet coach's plate dispenser walked as a real structure: push t1 t2 t3 t4, pop four serves t4 t3 t2 t1 (ch.1's exemplar made a structure).
2. THE OPERATION CENSUS: push (O(1) — the top index moves), pop (O(1)), peek (reads thali-4 WITHOUT removing — top 4, length stays 4), isEmpty; the top-index arithmetic (after 4 pushes top = 4; after 2 pops top = 2 — the array implementation's whole state is ONE index); THE OVERFLOW WITNESS (the 6-plate dispenser refuses a 7th push — the fixed capacity inherited from the array) and THE UNDERFLOW WITNESS (pop on empty hands the attendant the spring base — the honest refusal).
3. THE O(1) CENSUS: push and pop touch ONLY the top — no shifts ever (the array's 67-shift insert never happens at an open end); the linked implementation prices the same O(1) at the head.
4. THE APPLICATION CENSUS: THE SIDING REVERSAL (the maintenance rake pushed M1 M2 M3 M4, popped M4 M3 M2 M1 — ch.3's pointer craft re-imagined: 8 moves on 4 coaches); the call stack (the guard's clipboard: each station's checks pushed at boarding, popped at the return leg, the cancellation popping in reverse); the bracket matching (the ticket gate's opener/closer check: every opener pushed, every closer must match the popped opener).
5. Close — the GATE S4 lens (push/pop traces and after-states are standing MCQs); close forward — the FIFO family (4.2): what changes when BOTH ends live.

**Pinned witnesses (pins-ds4.txt PIN A01-A10):** the plate walk t4-first; the peek law; top 4→2; the 6-plate overflow; the underflow; the siding reversal M4-M3-M2-M1 (8 moves); the clipboard discipline.

**Quiz key (V-DS41): [2, 4, 0, 3, 2]**

**Figure plan:** body: (1) THE DISPENSER — the plate stack drawn as the spring-loaded dispenser: four pushes counted, the top index marked, the peek arrow reading t4 without removing, the pop serving t4 first; (2) THE SIDING REVERSAL — the maintenance rake pushed onto the siding and popped reversed (M4 M3 M2 M1 walking out). SOLUTION figures: the top-index ladder (push/pop arithmetic on one axis); the clipboard plate (the call-stack push/pop with the cancellation's reverse unwind).

**Illustrations:** Illustration 1 walk the dispenser; Illustration 2 walk the siding reversal. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `ds41DispenserSvg()`; part-b: `ds41SidingReversalSvg()`; part-c: `ds41TopIndexLadderSvg()` (solution) and `ds41ClipboardSvg()` (solution).
