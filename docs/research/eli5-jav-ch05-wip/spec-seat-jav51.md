# SEAT jav51 — chapter 05 — lesson 5.1 "Checked versus Unchecked, Priced"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-jav-ch05-wip/part-eli5-jav51.ts
PINS: /home/z/my-project/docs/research/eli5-jav-ch05-wip/pins-jav51.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-jav-ch05-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the van leaves at dawn: a member cancels the day of departure — the return-code world priced honestly (return -1? a null? the ambiguity when -1 is a legal fee) → Java’s alternative exit path: the method throws; the mission: transfer control from where the error occurred to a handler that can deal with it
  - THE HIERARCHY: Throwable → Error + Exception; Exception → RuntimeException + the checked rest; Error = the runtime’s internal failures; RuntimeException = YOUR fault (bad cast, out-of-bounds, null dereference); the checked rest = a bad thing happened to an otherwise good program; the JLS verdict: Error + RuntimeException unchecked, everything else checked
  - CHECKED, PRICED: the club’s own class RefundDeniedException extends Exception; the header advertises it — public int refund(int daysBefore) throws RefundDeniedException; THE COMPILER’S RULE: catch or declare; the refund walk on a Kalsubai seat (500): 8 days → 100 percent → 500 back; 3 days → 50 percent → 250 back; 0 days → REFUSED (the van leaves, the seat released, no rupees back)
  - UNCHECKED, PRICED: class RatingBugException extends RuntimeException — a programming error, the fix is code not a handler; the ratings census {4, 5, 4, 5, 3} sum 21 mean 4.2; the index-5 walk on a length-5 array refused: ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5
  - the craft close: the multi-catch (one handler, two unrelated types); the exception chaining with getCause(); the EJ verdicts — item 69 exceptions only for exceptional conditions, item 70 checked for recoverable / runtime for programming errors, item 72 favor the standard exceptions (the five doors), item 75 failure-capture information in the message, item 77 never ignore (the empty catch block priced)

MECHANICAL FACTS: 64 blocks, quiz key [3, 2, 0, 4, 1], 6 exercise answers pinned, 16 terms.
WORD FLOOR: 10511 (aim +2-5%, ~10826).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_jav_check_seat.py 05 51
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-jav-ch05-wip/part-eli5-jav51.ts
