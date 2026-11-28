# WH_CH02_MASTER_PLAN — world-history ch.2 'The World Before 1200' (HSS RUN 3, the 22:35 IST fire 2026-11-28)

## Census reconcile (pointer step a, DONE)

book.ts carried two leak lines; both TRIMMED per the pointer:
- 'Consequences of Industrialization' — the AP World unit-6 NAME mis-folded into
  the pre-1200 chapter; industrialization is ch.7 'Industry and Capital' register.
- 'Gs-iii: Agriculture - Major Crops And Cropping Patterns, Irrigation' — a UPSC
  GS-III syllabus leak; agriculture geography belongs to the Geography book.

HONEST CENSUS = 3 lessons (the reference scan argues no addition: the summary's
'1200 starting line' beat — Song China, the Abbasid twilight, feudal Europe, the
African kingdoms, the Americas apart — is the natural closing load of lesson 2.3
'The Silk Roads and the Medieval World', not a separate lesson; a 4th lesson would
double-cover and strain the run budget):

1. 2.1 'The First Farmers and Cities' — id wh-first-farmers-and-cities
   Neolithic revolution -> first cities: Uruk/Mesopotamia, Egypt, the Indus, Shang
   China; writing as urban administration; Hammurabi; the Great Pyramid.
2. 2.2 'The Classical World: Greece and Rome' — id wh-classical-world-greece-and-rome
   polis and demokratia 508/507; Alexander; the Republic 509 -> Augustus 27 BCE;
   Trajan's 117 peak (5M km2, 55-60M); the Han mirror; the 476 fall.
3. 2.3 'The Silk Roads and the Medieval World' — id wh-silk-roads-and-the-medieval-world
   Zhang Qian 138 -> the 130 BCE opening; goods/religions/technologies in motion;
   Tang -> Abbasid -> Talas 751; and the 1200 starting line: Song China (Champa
   rice, Bi Sheng), feudal Europe, Ghana, the Maya apart. CHAPTER-CLOSING lesson.

Quiz keys (5-digit, digits 0-3, pairwise distinct, disjoint from ch.1's
10231/23102/02310): 2.1 = 21032, 2.2 = 03210, 2.3 = 32103.

## Ground (wh-ch02-references.md + SOURCE_LOG HSS RUN 3 block)

NCERT Themes in World History (class 11, open canon; curl blocked -> ground via
official NCERT text in search) + Strayer & Nelson Ways of the World Vol-1 arc
(banked survey record) = the real-book pole; metmuseum/worldhistory/getty/
wikipedia/britannica/history.com/historyhit/medievalists = the internet pole.
Pin engine: pin_check_wh201.py 39/39 ALL GREEN (the span() helper bug caught and
fixed — BCE pairs needed abs()).

## Seat map (swarm, one agent per lesson, staged saves, write-early-often)

- seat wh201 -> part-wh201.ts + v-wh201.ts (lesson 2.1)
- seat wh202 -> part-wh202.ts + v-wh202.ts (lesson 2.2)
- seat wh203 -> part-wh203.ts + v-wh203.ts (lesson 2.3)
Each part: first line `import type { Lesson } from '../../../src/data/library/types'`,
export lessonWh20X: Lesson, palette const c2X = the same 14 hex values as ch.1,
font f2X, helper prefix wh2A/wh2B/wh2C, figure functions wh2XF1..F6, quiz keys as
pinned, 15 exercises L1-L6 with 5-step solutions, >=3 solution figures, word floor
6000 (target 7-9k). If the swarm wall returns (empty responses), the amendment-5
solo relaunch precedent stands; the 35-minute law binds.

## Integration (assemble_hss2.py, on the assemble_hss1.py pattern)

JOB 1 ch-02.ts (three parts + chapter tail: status complete, plannedLessons []);
JOB 2 scripts/verify-wh-ch02.ts (three v-files wrapped as sections + the CLOSED
3-of-3 Z census on the ch-02 import); JOB 3 book.ts: import chapter2, insert the
chapter2 slot before ch.3, trim plannedLessons to the honest three, STATUS comment
refresh. Gates: verify-wh-ch02 green, tsc lane-scoped, lint, lib:pack + lib:check,
routes 200, e2e x3 viewports (set-viewport fix), VLM light+dark sweep. Ledgers,
pointer re-point (ch.3 'Land-Based Empires' next), commit EARLY on all green, PAT
push all unpushed commits. NEVER touch the ENG lane's mech-ch01-wip files.
