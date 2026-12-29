# SEAT jav53 — chapter 05 — lesson 5.3 "Annotations: the Wiring Layer"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-jav-ch05-wip/part-eli5-jav53.ts
PINS: /home/z/my-project/docs/research/eli5-jav-ch05-wip/pins-jav53.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-jav-ch05-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the roster tool’s old answer was a naming convention: any method spelled lead-something means lead-capable — THE NAMING-PATTERN LIE: the old roster carried 3 methods spelled lead-something (leadKalsubai, leadRajgad, leadCleanup) but only 2 meant it; a misspelled convention fails SILENTLY
  - THE STANDING CENSUS CASHED: @Override (the typo-catcher), @FunctionalInterface (the one-abstract-method verifier), @SuppressWarnings (the raw-type silencer), @Deprecated (the sunset marker — the compiler warns at every use) — four standing annotations, each doing work the naming convention cannot
  - THE DECLARATION: @interface LedCapable { int maxSeats() default 24; } — the annotation TYPE declared like an interface with an @; the elements look like methods with defaults; the use @LedCapable(maxSeats = 24) on class Guide
  - THE WIRING: reflection reads runtime annotations — Guide.class.isAnnotationPresent(LedCapable.class) true; the ordinary Trekker false; LedCapable led = Guide.class.getAnnotation(LedCapable.class); led.maxSeats() == 24; THE RETENTION CENSUS: SOURCE / CLASS / RUNTIME; THE TARGETS census: @Target({ElementType.METHOD, ElementType.TYPE}) — the misplaced use a compile error
  - the craft close: the EJ verdicts — item 39 prefer annotations to naming patterns; item 40 consistently use @Override; item 41 marker interfaces (Serializable) versus annotations — both keep their jobs; the ecosystem wiring named as doorsteps only: @Test, @Entity / @Table, @Component

MECHANICAL FACTS: 65 blocks, quiz key [4, 3, 2, 0, 1], 7 exercise answers pinned, 17 terms.
WORD FLOOR: 9439 (aim +2-5%, ~9722).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_jav_check_seat.py 05 53
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-jav-ch05-wip/part-eli5-jav53.ts
