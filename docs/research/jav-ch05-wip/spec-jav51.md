# SPEC seat 51 — 'Checked versus Unchecked, Priced' (part files part-jav51-a/b/c.ts, blocks51a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-checked-unchecked-priced, number 5.1. Sources: cs-jav-cj12e + cs-jav-ej3e.

**Arc (sections):**
1. Opening — the van leaves at dawn: a member cancels the day of departure. The return-code world priced honestly (return -1? a null? the ambiguity when -1 is a legal fee) → Java's alternative exit path: the method throws. The mission: transfer control from where the error occurred to a handler that can deal with it.
2. THE HIERARCHY: Throwable → Error + Exception; Exception → RuntimeException + the checked rest. Error = the runtime's internal failures (not yours to throw); RuntimeException = YOUR fault (bad cast, out-of-bounds, null dereference); the checked rest = a bad thing happened to an otherwise good program (the file missing, the network down). The JLS verdict: Error + RuntimeException = unchecked, everything else checked.
3. CHECKED, PRICED: the club's own class RefundDeniedException extends Exception; the header advertises it — public int refund(int daysBefore) throws RefundDeniedException; THE COMPILER'S RULE: catch or declare — an unhandled checked exception is a compile error. The refund walk on a Kalsubai seat (500): 8 days before departure → 100 percent → 500 back; 3 days → 50 percent → 250 back; 0 days → REFUSED (the van leaves, the seat released, no rupees back).
4. UNCHECKED, PRICED: class RatingBugException extends RuntimeException — a programming error, the fix is code not a handler; the ratings census {4, 5, 4, 5, 3} (sum 21, mean 4.2); the index-5 walk on a length-5 array refused: ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5. The catch-or-declare rule does NOT apply — unchecked means the compiler trusts you, the run time does not.
5. THE CRAFT CLOSE: the multi-catch (catch (RefundDeniedException | RatingBugException e) — one handler, two unrelated types); the exception chaining (new RefundDeniedException("seat 500 lost: the van is full", cause); getCause()); the EJ verdicts — item 69 exceptions only for exceptional conditions, item 70 checked for recoverable / runtime for programming errors, item 72 favor the standard exceptions (the five doors: IllegalArgumentException, IllegalStateException, NullPointerException, IndexOutOfBoundsException, UnsupportedOperationException), item 75 failure-capture information in the detail message, item 77 never ignore (the empty catch block priced). OCA lens: the hierarchy trivia, the catch-or-declare predict-the-compile, the standard-exception recognition are standing exams.

**Pinned witnesses (pins-jav5.txt PIN A):** the hierarchy census; the checked RefundDeniedException / unchecked RatingBugException; the refund walk 500 / 250 / refused; the throws declaration; the multi-catch; the ratings census 21 / 4.2; the index-5 refusal; the EJ items 69/70/72/75/77; the five standard doors; getCause.

**Quiz key (V-JAV51): [3, 2, 0, 4, 1]**

**Figure plan:** body: (1) THE EXCEPTION TREE — Throwable at the root, Error and Exception splitting, RuntimeException's branch and the checked rest, the club's two classes hung on the right branches; (2) THE REFUND LADDER — the three windows (8 days → 500, 3 days → 250, 0 days → the refusal plate) on the 500-rupee seat; (3) THE CATCH-OR-DECLARE GATE — the compiler at the gate, the checked path forced through catch or declare, the unchecked path passing free (to die at run time). SOLUTION figures: the multi-catch bench (two types, one handler); the five standard doors plate (which EJ door for which mistake).

**Illustrations:** Illustration 1 walk the refund ladder on all three windows and say which throws; Illustration 2 predict the compile verdict on five unhandled calls. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav51TreeSvg()`; part-b: `jav51RefundSvg()`; part-c: `jav51GateSvg()`.

---
