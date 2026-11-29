# SEAT cf83 — CS RUN 15 swarm, chapter 8 'The Synthesis and the Doorstep'
## Lesson 8.3 'The Whole-Machine Map and the Shelf Doorstep'

Read `docs/research/cf-ch08-wip/SPEC_CORE.md` FULLY first — it is the shared
contract (engine-first discipline, part-file shape, block vocabulary, SVG
rules, raw-TeX law, voice). THIS file pins your unique content. You touch
ONLY your two files:
- engine: `docs/research/cf-ch08-wip/v-cf83.ts` (>= 45 checks, ALL GREEN
  before prose; final >= 5 re-read checks import your part)
- part:   `docs/research/cf-ch08-wip/part-cf83.ts`
Unique prefix for EVERY helper/palette/const: `cf83` / `c83` / `f83` (the
assembler concatenates four seats verbatim — collisions are fatal).

## Identity (pinned, stable forever)
- `id: 'cf-the-whole-machine-map-and-the-shelf-doorstep'`,
  `number: '8.3'`,
  `title: 'The Whole-Machine Map and the Shelf Doorstep'` (VERBATIM)
- `prerequisites: ['cf-security-basics-for-every-user', 'cf-the-computer-in-society-an-honest-look']`
- `sources: ['cs-cf-web-ground-ch08']`
- `quiz` key (5 items): `[2, 1, 0, 4, 3]` — the engine pins it and the
  explain lines say why EACH wrong option fails.

## The lesson you are writing (verified fact bank — carry EXACTLY)

1. **Opening frame**: seven chapters ago you met a machine you could only
   switch on. This lesson puts the WHOLE machine back together in one map
   you can redraw from memory — every stop a chapter you own, every
   witness a number you can re-derive — and then opens the corridor of
   doors the shelf has been naming all along.
2. **THE WHOLE-MACHINE MAP** (the chapter's flagship; ONE STOP PER
   CHAPTER, 8 stops):
   - STOP 1 'The cycle' (ch.1 The Computing Machine): the information
     processing cycle $=$ **I-P-O-S** — input, process, output, storage;
     every chapter of this book was one more stop on that loop.
   - STOP 2 'The devices' (ch.2 Interacting with Your Computer): the
     input/output census; the usability instincts; the assistive devices
     the same census names.
   - STOP 3 'The bits' (ch.3 Data Representation: a First Meeting): one
     hex digit $=$ **4 bits**, two $=$ one byte; **ASCII 7-bit = 128
     codes**, Unicode names every character; the base-conversion ladders;
     compression lossless vs lossy.
   - STOP 4 'The box' (ch.4 Inside the Box): motherboard, processor, the
     memory hierarchy, buses and ports, the clock.
   - STOP 5 'The software' (ch.5 Software Families): system vs
     application; the OS as the manager layer; licensing honestly.
   - STOP 6 'The network' (ch.6 Connecting Computers): the network idea;
     the internet as a network of networks; the byte-vs-bit rate witness
     ($4 \times 8 = 32$ Mbps); the browsing vocabulary.
   - STOP 7 'The files' (ch.7 Files and Your Digital Space): the pinned
     tree **5 files / 6 folders**; the **8 format families holding 37
     extensions**; magic numbers (**PNG 89 50 4E 47**, JPEG **FF D8 FF**,
     PDF **25 50 44 46**); the **1024 rung** ($2^{10} = 1024$, ladder to
     $2^{40}$); 3-2-1; the malware census of **6**; entropy
     $E = L \log_2 N$.
   - STOP 8 'The steward' (ch.8): the security habits of 8.1 and the
     honest social register of 8.2 — the user completes the machine.
   THE CARRIED WITNESS LAW: every number above is re-derived in your
   engine and restated from the SHIPPED chapters — this lesson invents
   nothing; it re-derives the book at bench speed (the 7.R ritual,
   promoted to a body lesson).
3. **The vertical slice** (the book used as one machine, OUR OWN worked
   journey): follow ONE photo from camera card to cloud — a file on
   removable storage (ch.2 input, ch.7 files) -> its format and magic
   number read at the extension contract (ch.7) -> megapixels as bits
   and the size arithmetic (ch.3) -> opened by an application the OS
   manages (ch.5, ch.4 for the memory it fills) -> uploaded over the
   network at a rate in bits per second (ch.6) -> stored offsite by the
   3-2-1 discipline (ch.7) -> shared by a user who checked the link and
   locked the screen (ch.8). One photo, all eight stops, the map made
   concrete.
4. **THE SHELF DOORSTEP** (the corridor of 9 named doors, each labelled
   with its feeding chapter):
   1. **Digital Logic Design** — the registry's next book; fed by ch.3's
      bits and bases.
   2. **Computer Organization and Architecture** — fed by ch.4's box.
   3. **Assembly and Microprocessors** — fed by ch.4's processor and
      registers.
   4. **Operating Systems** — fed by ch.5's manager layer and ch.7's
      files.
   5. **Database Management Systems** — fed by ch.7's data files.
   6. **Computer Networks** — fed by ch.6.
   7. **Cybersecurity** — fed by ch.7's protection census and 8.1.
   8. **Cryptography** — fed by 8.1's key-and-ciphertext meeting.
   9. **The AI family** (Artificial Intelligence, then Machine
      Learning, Deep Learning, NLP, Computer Vision, Generative AI and
      LLMs) — fed by 8.2's honest register.
   Plus the maths-shelf door named in ch.3: **Arithmetic and Number
   Systems** owns the base-conversion theory the first meeting only
   borrowed. The CS shelf holds **44 planned books**; this book is the
   first, and it completes with this chapter (**8 chapters, 38 written
   lessons**).
5. **The reader's three honest paths**: (i) the registry order (DLD
   next — the hardware spine before the software arc); (ii) the
   interest-led path (name which door each stop made you curious about);
   (iii) the exam-led path (school boards and banking/SSC computer
   awareness draw most directly from THIS book — say it honestly).
   Recommend (i) as the default, (ii) as the fuel, (iii) as the
   checkpoint.
6. **The book-complete ritual**: what you can now DO that you could not
   eight chapters ago — name every layer of the machine you are touching
   right now, in order, with a number attached to each. Close with the
   map redrawn in five sentences.

## Figure plan (body >= 3, computed SVG, SPEC_CORE rules)
- FIG A (body) 'THE WHOLE-MACHINE MAP' (THE FLAGSHIP): a vertical stack of
  the 8 stops, one row per chapter, each row labelled with the chapter
  number + name + its carried witness (I-P-O-S / the I-O census / hex 4
  bits + ASCII 128 / the box census / system-vs-application / 8 families
  37 extensions / 5+6 tree + 3-2-1 / the steward); generous vertical
  pitch, computed layout.
- FIG B (body) 'THE DOORSTEP CORRIDOR': 9 doors in a corridor
  (computed grid, 3x3), each labelled with the door's name and its
  feeding chapter(s); the registry-order arrow through DLD.
- FIG C (body) 'THE VERTICAL SLICE': the photo's journey as a path
  visiting all 8 stops in order, arrows computed, one waypoint label
  per stop.
- SOLUTION figures (>= 4): a witness-rederivation grid (the carried
  census as a table-figure); a door-choice flow (which door for a named
  curiosity); a chapter-to-door wiring diagram; an I-P-O-S round-trip
  diagram for a named action (saving a document).

## Exercises
15 questions across graded sets (L1..L3+, honest 'exam-style' labels):
place a named fact at its stop (which chapter owns it), re-derive
carried witnesses (byte arithmetic, the 1024 rung, entropy rows, the
magic-number census), map curiosities to doors, order the three reader
paths, spot the intruder fact (one the book never taught — honestly
labelled), complete the vertical slice for a DIFFERENT artefact (a song
file). Include a `terms` bank (information processing cycle, memory
hierarchy, operating system, file system, magic number, digital divide
recap, doorstep) and an `exam` callout (banking/SSC computer awareness
'fundamentals of computers, full-syllabus mixed revision' + CBSE IX-X
'basics of IT revision', honestly labelled as end-of-book mixed asks).
