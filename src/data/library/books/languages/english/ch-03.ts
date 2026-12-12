/* ==================================================================
 * English — chapter 3 "The Grammar Core II" — CLOSED COMPLETE 4 of 4.
 *
 * Authored by LANG RUN 5 (seats 3.2 + 3.3, orchestrator-written after the
 * mid-run snapshot rollback and the empty-response wall, per the RUN 3/4
 * precedents), LANG RUN 6 (seat 3.1 'The Modals' Register' banked whole on
 * the first solo relaunch; the four chapter rasters generated and
 * VLM-gated under the NO-WATERMARK gate) and LANG RUN 7 (seat 3.4
 * 'The Articles and the Prepositions' written by the orchestrator from
 * spec-eng304.md after the RUN 6 agent deaths, per the RUN 5/6 law).
 *
 * The seats: 3.1 'The Modals' Register' (the nine-modal census, the
 * four-rung politeness ladder, the six-rung commitment scale, the
 * negation trap, the two-job map); 3.2 'The Conditional Ladder' (zero/
 * first/second/third, the subjunctive were, the mixed named honestly);
 * 3.3 'The Reported Speech and the Tags' (the eight-cell backshift
 * staircase, the honest collision, the six deictic shifts, the vantage
 * law, the three tag laws and the four specials); 3.4 'The Articles and
 * the Prepositions' (the four-cell wheel, the sound law, the mention
 * rhythm, the zero article's eight families, the-the's seven families,
 * the in/on/at twin towers, the 6+6 collocation register, the six-slip
 * Indian census — the 'Relatives' tail of planned line 4 DEFERRED
 * honestly, named in 3.4's close).
 *
 * PROVENANCE: ground = the RUN 1 bank (Murphy EGU 5e 145 units, Swan PEU,
 * CEFR coe.int Table 3's B2 grammatical-control row) + the ch.3 web
 * ground (Cambridge Dictionary Grammar 'Modals and modality'; British
 * Council LearnEnglish conditionals pages; SOURCE_LOG
 * lang-eng-web-ground-ch03). Every ARITHMETIC fact is brute-force pinned
 * in docs/research/english-ch03-wip/pin_check_eng301.py (59/59 GREEN)
 * and re-checked by scripts/verify-english-ch03.ts against THIS file.
 * STUDY-NEVER-REPRODUCE absolute: every example, figure, quiz item and
 * exercise below is OUR OWN.
 *
 * PALETTE: the seats were banked in the pre-migration warm scheme; the
 * 2284c81f library-wide DLD slate migration pass is applied here at
 * assembly (role-mapped exactly as the shipped ch-02.ts was mapped) —
 * the file lands in the 11-color census.
 *
 * Assembled by scripts/assemble_eng3_close.py from
 * docs/research/english-ch03-wip/part-eng301.ts / part-eng302.ts /
 * part-eng303.ts / part-eng304.ts.
 * ================================================================== */
import type { Block, Chapter, Lesson } from '../../../types'

const c31 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f31 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const eng3T = (x: number, y: number, s: string, size = 13, color = c31.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f31}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const eng3Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const eng3Line = (x1: number, y1: number, x2: number, y2: number, color = c31.ink, w = 1.5): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/>`
const eng3Dot = (cx: number, cy: number, r: number, fill: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`
const eng3Svg = (w: number, h: number, label: string, parts: string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${parts.join('')}</svg>`
const rungDisc = (cx: number, cy: number, n: string, ring: string): string =>
  eng3Dot(cx, cy, 11, c31.white).replace('/>', ` stroke="${ring}" stroke-width="2"/>`) + eng3T(cx, cy + 4, n, 11.5, c31.ink, 'middle', '700')

/* F1 — the politeness ladder: four ascending rungs, each with its worked ask */
const svgPoliteness = eng3Svg(720, 300, 'The politeness ladder as four ascending rungs from can through could and would to might, each rung a rounded box carrying its worked ask, each numbered with a light disc and dark digit, each step further from the own want of the speaker and therefore more polite', [
  eng3Box(10, 10, 700, 280, c31.paper, c31.teal, 12),
  eng3T(360, 40, 'THE POLITENESS LADDER \u2014 DISTANCE IS POLITENESS', 14, c31.tealInk, 'middle', '700'),
  eng3T(360, 62, 'each rung steps further from the speaker\u2019s own want \u2014 and the ask grows gentler', 11, c31.tealInk),
  eng3Box(25, 210, 150, 56, c31.white, c31.mid, 8), rungDisc(41, 227, '1', c31.mid),
  eng3T(100, 244, 'CAN', 12.5, c31.ink, 'middle', '700'), eng3T(100, 258, '"Can you pass the salt?"', 10.5, c31.tealInk),
  eng3Box(185, 162, 165, 56, c31.white, c31.mid, 8), rungDisc(201, 179, '2', c31.mid),
  eng3T(267, 196, 'COULD', 12.5, c31.ink, 'middle', '700'), eng3T(267, 210, '"Could you open the window?"', 10.5, c31.tealInk),
  eng3Box(360, 114, 180, 56, c31.white, c31.amber, 8), rungDisc(376, 131, '3', c31.amber),
  eng3T(450, 148, 'WOULD', 12.5, c31.ink, 'middle', '700'), eng3T(450, 162, '"Would you mind helping me?"', 10.5, c31.amber),
  eng3Box(550, 66, 150, 56, c31.white, c31.orange, 8), rungDisc(566, 83, '4', c31.orange),
  eng3T(625, 100, 'MIGHT', 12.5, c31.ink, 'middle', '700'), eng3T(625, 114, '"Might I borrow your pen?"', 10.5, c31.orange),
  eng3T(360, 286, 'distance from your own want buys politeness \u2014 four rungs, four asks', 10.5, c31.tealInk),
])

/* F2 — the commitment scale: vertical 100 down to 0, six tick rows */
const svgScale = eng3Svg(720, 280, 'The commitment scale as a vertical axis falling from 100 to 0 with six tick rows, each carrying a modal chip and an example sentence, the can-t row ringed in red, footnoted as a teaching scale of the speaker commitment and not an oracle of probability', [
  eng3Box(10, 10, 700, 260, c31.paper, c31.teal, 12),
  eng3T(360, 40, 'THE COMMITMENT SCALE \u2014 SIX RUNGS DOWN', 14, c31.tealInk, 'middle', '700'),
  eng3Line(120, 58, 120, 238, c31.ink, 2.5),
  eng3Line(114, 64, 120, 56, c31.ink, 2.5), eng3Line(126, 64, 120, 56, c31.ink, 2.5),
  eng3Line(112, 66, 128, 66, c31.ink, 1.5), eng3T(106, 70, '100', 11, c31.ink, 'end', '700'),
  eng3Box(140, 53, 64, 26, c31.white, c31.mid, 6), eng3T(172, 70, 'will', 11.5, c31.ink, 'middle', '700'),
  eng3T(216, 70, 'He will be home by nine.', 10.5, c31.ink, 'start'), eng3T(470, 70, 'the full stake', 10, c31.tealInk, 'start'),
  eng3Line(112, 98, 128, 98, c31.ink, 1.5), eng3T(106, 102, '95', 11, c31.ink, 'end', '700'),
  eng3Box(140, 85, 64, 26, c31.white, c31.green, 6), eng3T(172, 102, 'must', 11.5, c31.ink, 'middle', '700'),
  eng3T(216, 102, 'He must be the new warden.', 10.5, c31.ink, 'start'), eng3T(470, 102, 'near-certain deduction', 10, c31.tealInk, 'start'),
  eng3Line(112, 130, 128, 130, c31.ink, 1.5), eng3T(106, 134, '75', 11, c31.ink, 'end', '700'),
  eng3Box(140, 117, 64, 26, c31.white, c31.teal, 6), eng3T(172, 134, 'should', 11.5, c31.ink, 'middle', '700'),
  eng3T(216, 134, 'He should reach Amritsar by noon.', 10.5, c31.ink, 'start'), eng3T(470, 134, 'confident expectation', 10, c31.tealInk, 'start'),
  eng3Line(112, 162, 128, 162, c31.ink, 1.5), eng3T(106, 166, '50', 11, c31.ink, 'end', '700'),
  eng3Box(140, 149, 64, 26, c31.white, c31.amber, 6), eng3T(172, 166, 'may', 11.5, c31.ink, 'middle', '700'),
  eng3T(216, 166, 'He may take the later train.', 10.5, c31.ink, 'start'), eng3T(470, 166, 'even odds', 10, c31.tealInk, 'start'),
  eng3Line(112, 194, 128, 194, c31.ink, 1.5), eng3T(106, 198, '30', 11, c31.ink, 'end', '700'),
  eng3Box(140, 181, 64, 26, c31.white, c31.orange, 6), eng3T(172, 198, 'might', 11.5, c31.ink, 'middle', '700'),
  eng3T(216, 198, 'He might have missed the bus.', 10.5, c31.ink, 'start'), eng3T(470, 198, 'a real doubt', 10, c31.tealInk, 'start'),
  eng3Line(112, 226, 128, 226, c31.ink, 1.5), eng3T(106, 230, '0', 11, c31.ink, 'end', '700'), eng3Dot(120, 226, 5, c31.red),
  eng3Box(140, 213, 64, 26, c31.white, c31.red, 6), eng3T(172, 230, 'can\u2019t', 11.5, c31.ink, 'middle', '700'),
  eng3T(216, 230, 'That can\u2019t be the warden \u2014 he is in Delhi.', 10.5, c31.ink, 'start'), eng3T(470, 230, 'certainty of the negative', 10, c31.tealInk, 'start'),
  eng3T(360, 258, 'our teaching scale of the speaker\u2019s commitment \u2014 honest damping, not an oracle of probability', 10.5, c31.tealInk),
])

/* F3 — obligation's twin negations: mustn't locks vs needn't releases */
const svgNegations = eng3Svg(760, 300, 'Twin panels of the negation trap: the left panel shows mustn-t as prohibition with a red ring and school-rule examples, the right panel shows needn-t and don-t have to as release with a green ring, a large not-equal sign between them, and the note that the past of must is had to', [
  eng3Box(10, 10, 740, 280, c31.paper, c31.teal, 12),
  eng3T(380, 40, 'OBLIGATION\u2019S TWO NEGATIONS \u2014 THE LOCK AND THE LEAVE', 14, c31.tealInk, 'middle', '700'),
  eng3Box(36, 62, 320, 190, c31.white, c31.red, 10),
  eng3T(196, 94, 'MUSTN\u2019T', 15, c31.red, 'middle', '700'),
  eng3T(196, 116, 'the door is LOCKED \u2014 the rule forbids', 11, c31.ink),
  eng3Box(56, 130, 280, 34, c31.panel, c31.sep, 6), eng3T(196, 152, 'You mustn\u2019t sign the register twice.', 11, c31.ink),
  eng3T(196, 184, '"Students mustn\u2019t enter the lab alone."', 10.5, c31.ink),
  eng3T(196, 204, 'break it and the rule itself is broken', 10.5, c31.red),
  eng3T(196, 226, 'the speaker\u2019s authority closes the act', 10, c31.tealInk),
  eng3Box(404, 62, 320, 190, c31.white, c31.green, 10),
  eng3T(564, 94, 'NEEDN\u2019T / DON\u2019T HAVE TO', 14, c31.green, 'middle', '700'),
  eng3T(564, 116, 'no lock at all \u2014 the gate stands open', 11, c31.ink),
  eng3Box(424, 130, 280, 34, c31.panel, c31.sep, 6), eng3T(564, 152, 'You needn\u2019t bring the admit card.', 11, c31.ink),
  eng3T(564, 184, '"We don\u2019t have to finish it today."', 10.5, c31.ink),
  eng3T(564, 204, 'no duty hangs on the act at all', 10.5, c31.green),
  eng3T(564, 226, 'the speaker\u2019s authority releases the act', 10, c31.tealInk),
  eng3T(380, 165, '\u2260', 26, c31.ink, 'middle', '700'),
  eng3T(380, 270, 'never print mustn\u2019t as don\u2019t have to \u2014 one locks, the other releases', 11, c31.tealInk),
  eng3T(380, 286, 'and must\u2019s past is had to \u2014 "I had to wear a tie at school."', 10.5, c31.ink),
])

/* F4 — the three-function map: nine chips over three columns, two-job badges */
const svgFunctions = eng3Svg(720, 320, 'The three-function map with three columns for permission, obligation and probability, the nine modal chips distributed across them, two-job chips wearing a small times-two badge of dark digit on a light disc, the semi-modal have to standing beside the obligation column, and a note that can-t closes the scale at zero', [
  eng3Box(10, 10, 700, 300, c31.paper, c31.teal, 12),
  eng3T(360, 38, 'THE THREE FUNCTIONS THE REGISTER PRICES', 14, c31.tealInk, 'middle', '700'),
  eng3Box(60, 54, 160, 28, c31.white, c31.teal, 6), eng3T(140, 73, 'PERMISSION', 12, c31.ink, 'middle', '700'),
  eng3Box(280, 54, 160, 28, c31.white, c31.teal, 6), eng3T(360, 73, 'OBLIGATION', 12, c31.ink, 'middle', '700'),
  eng3Box(500, 54, 160, 28, c31.white, c31.teal, 6), eng3T(580, 73, 'PROBABILITY', 12, c31.ink, 'middle', '700'),
  eng3Box(75, 96, 130, 28, c31.white, c31.mid, 6), eng3T(140, 114, 'can', 11.5, c31.ink, 'middle', '700'),
  eng3Box(75, 132, 130, 28, c31.white, c31.mid, 6), eng3T(140, 150, 'could', 11.5, c31.ink, 'middle', '700'), rungDisc(222, 146, '\u00d72', c31.amber),
  eng3Box(75, 168, 130, 28, c31.white, c31.mid, 6), eng3T(140, 186, 'may', 11.5, c31.ink, 'middle', '700'), rungDisc(222, 182, '\u00d72', c31.amber),
  eng3Box(295, 96, 130, 28, c31.white, c31.amber, 6), eng3T(360, 114, 'must', 11.5, c31.ink, 'middle', '700'), rungDisc(442, 110, '\u00d72', c31.amber),
  eng3Box(295, 132, 130, 28, c31.white, c31.amber, 6), eng3T(360, 150, 'should', 11.5, c31.ink, 'middle', '700'),
  eng3Box(295, 168, 130, 28, c31.white, c31.amber, 6), eng3T(360, 186, 'shall', 11.5, c31.ink, 'middle', '700'), rungDisc(442, 182, '\u00d72', c31.amber),
  eng3Box(295, 204, 130, 28, c31.panel, c31.tealInk, 6), eng3T(360, 222, 'have to \u2014 semi-modal', 10.5, c31.ink, 'middle', '700'),
  eng3Box(515, 96, 130, 28, c31.white, c31.teal, 6), eng3T(580, 114, 'will', 11.5, c31.ink, 'middle', '700'),
  eng3Box(515, 132, 130, 28, c31.white, c31.teal, 6), eng3T(580, 150, 'would', 11.5, c31.ink, 'middle', '700'),
  eng3Box(515, 168, 130, 28, c31.white, c31.teal, 6), eng3T(580, 186, 'might', 11.5, c31.ink, 'middle', '700'),
  eng3Box(70, 214, 140, 40, c31.panel, c31.mid, 6), eng3T(140, 230, 'could = past ability', 10, c31.tealInk), eng3T(140, 246, 'may = possibility', 10, c31.tealInk),
  eng3Box(290, 250, 140, 40, c31.panel, c31.mid, 6), eng3T(360, 266, 'must = deduction, too', 10, c31.tealInk), eng3T(360, 282, 'shall = offers, too', 10, c31.tealInk),
  eng3Box(510, 214, 140, 40, c31.panel, c31.mid, 6), eng3T(580, 230, 'can\u2019t closes the scale', 10, c31.tealInk), eng3T(580, 246, 'at 0 \u2014 negative certain', 10, c31.tealInk),
  eng3T(360, 304, 'need and have to stand beside the nine \u2014 semi-modals, never counted in them', 10.5, c31.tealInk),
])

/* ---------------- the lesson body ---------------- */
const b31Open: Block[] = [
  { kind: 'para', text: 'Chapter 2 sorted the verb system by TIME: which tense names now, which names before, which reaches ahead. This lesson prices the verb system by something sharper \u2014 COMMITMENT. Stand before any fact and English lets you choose how much of yourself to stake on saying it. "He will be home by nine." "He should be home by nine." "He might be home by nine." Three sentences, one fact, three different stakes \u2014 and the machine that prints those stakes is a tiny closed class of nine helpers: can, could, may, might, must, shall, should, will, would. Grammar books call them modal auxiliaries; this chapter calls them what they behave as \u2014 the clerks at the register, each quoting a different price for the same goods.' },
  { kind: 'para', text: 'We will call that pricing machine THE REGISTER, and the name is chosen with care. A register is at once a ledger that records and a counter that quotes \u2014 and the modals do both. When you say "He will be home", you have entered the claim at 100; when you say "He should be home", you have entered it at 75; when you say "He might be home", you have barely opened the ledger, a 30 pencilled at the margin. The fact never changed. What changed is the speaker\u2019s stake, and English asks you to declare it every time you attach one of the nine. There is no neutral way to say the sentence \u2014 even refusing to choose is a choice the listener will price for you.' },
  { kind: 'para', text: 'The lesson runs the register across its three counters \u2014 the three functions it prices: PERMISSION (may I), OBLIGATION (must I), PROBABILITY (will it). Along the way we climb the politeness ladder, where distance from your own want is bought with politeness; we walk the commitment scale, where will stakes 100 and can\u2019t prices a claim at 0; we spring the negation trap that separates mustn\u2019t\u2019s lock from needn\u2019t\u2019s open gate; and we meet the two-job words, modals that rent themselves to two functions at once. Two ground rules before the first section: the scale you will meet is OUR teaching scale of the speaker\u2019s commitment \u2014 an honest damping board, never an oracle of probability; and every example here is ours, built from timetables, school notices and railway counters.' },
  { kind: 'para', text: 'You already run this machine every day without naming it. Track a courier on your phone and the sentences price themselves: "The parcel will reach today" when the app says out for delivery; "It should reach by evening" when the van is two towns away; "It might reach tomorrow" when the tracking has not moved since morning. Nobody taught you those three prices; you heard them, absorbed the stakes, and now you quote them without thinking. This lesson only does for your English eye what you already do with your English ear \u2014 makes the pricing conscious, so that the exam blank, the interview answer and the notice you draft all carry the stake you actually mean.' },
]

const b31Ladder: Block[] = [
  { kind: 'heading', text: 'The politeness ladder' },
  { kind: 'para', text: 'The first counter the register keeps is politeness, and its law fits in one breath: DISTANCE IS POLITENESS. The further an ask sits from the speaker\u2019s own want, the more polite it sounds. English climbs that distance on four rungs: can, then could, then would, then might. Each rung steps the ask one place further from "what I want from you" and closer to "the world in which your granting it would be your own idea" \u2014 and each step costs nothing but a small word. Notice that the rungs are themselves modals; the register prices politeness with the same nine clerks that price probability and duty.' },
  { kind: 'para', text: 'Climb the rungs with four asks of growing distance. At the base: "Can you pass the salt?" \u2014 friendly, direct, the family-dinner rung. One up: "Could you open the window?" \u2014 could adds a thin layer of distance, and the ask now floats slightly free of your wanting. Higher: "Would you mind helping me?" \u2014 would carries the ask into a world where the minding is the listener\u2019s to declare. Highest: "Might I borrow your pen?" \u2014 might barely raises its voice; the request arrives as a possibility the listener is free to refuse. Same grammar family, same favour asked, four different prices \u2014 and the price is paid in distance.' },
  { kind: 'para', text: 'Now the honest word about the Indian classroom, because this is where our learners pay. The schoolroom trains "Give me the book" \u2014 imperative, bare, efficient \u2014 and then the examination board, the interview room and the office front desk demand the ladder instead. The bare command is not wrong English; it is rung-zero English, distance zero, and it prices the relationship at zero too. A student who walks to a professor\u2019s desk with "Give me extension on the assignment" has not been rude in intent \u2014 he has simply quoted the wrong price. Drill the climb until it is reflex: take any demand you would make this week, rewrite it at rung two, then at rung three, and hear the temperature drop with each small word.' },
  { kind: 'para', text: 'Picture the register itself and you will see the ladder at work all day. At a railway enquiry counter the traveller asks and the clerk answers, and every reply on that desk prices a commitment \u2014 the timetable will run, the platform should clear, the wait might stretch past midnight \u2014 while every question the traveller chooses is itself priced, from the bare "When does it leave?" to the cushioned "Might I ask about the sleeper quota?" The counter teaches in nine words what this section teaches in nine hundred: English keeps a price list for asking, and the asker chooses the rung. The photograph below holds the scene without words; the words are yours to price.' },
  { kind: 'para', text: 'Hear the ladder working in the wild and you will never unhear it. The office email that opens "Please could you share the ledger" is the could rung wearing its Sunday best; the customer-care script that says "Would you mind holding while I check" is rung three by the book. And notice the beloved Indian kindly: "Kindly issue the certificate at the earliest." It means well, but kindly is a plaster stuck on rung zero \u2014 the sentence still demands, it only whispers while demanding. The honest climb trades the plaster for distance: "Could you issue the certificate this week?" asks at rung two and lands softer than any kindly ever printed. When your own drafts sound stiff, count the kindlys and climb.' },
  { kind: 'figure', caption: 'The politeness ladder: four rungs rising from can to might, each carrying its own worked ask \u2014 each rung a step further from the speaker\u2019s own want, and therefore more polite', svg: svgPoliteness },
  { kind: 'callout', tone: 'insight', title: 'Distance is the currency', text: 'Politeness is not fancy vocabulary; it is DISTANCE, and the four rungs measure it. When an ask sounds too blunt, do not search for longer words \u2014 climb a rung. Can to could to would to might: four small words, one law, and every front desk in the country will feel the difference.' },
  { kind: 'image', caption: 'The railway enquiry counter \u2014 the traveller asks, the clerk answers: every reply on this desk prices a commitment, and the picture carries no words.', src: '/figures/english/eng-3-1-modals-desk.webp', alt: 'A railway enquiry counter where a traveller asks a question and the clerk answers with the timetable open, a queue waiting behind' },
]

const b31Scale: Block[] = [
  { kind: 'heading', text: 'The probability scale' },
  { kind: 'para', text: 'The register\u2019s second counter prices claims about the world, and it runs on a scale of six rungs falling: will at 100, must at 95, should at 75, may at 50, might at 30, can\u2019t at 0. Each rung is the price of the speaker\u2019s commitment \u2014 how much of yourself you stake that the claim lands. "He will be home by nine" stakes the evening. "He must be the new warden" stakes a deduction on strong evidence. "He should reach Amritsar by noon" stakes a confident expectation. "He may take the later train" splits the stake down the middle, "He might have missed the bus" keeps only a real doubt alive, and "That can\u2019t be the warden" prices the positive claim at nothing at all.' },
  { kind: 'para', text: 'One law before you trust the numbers: the scale is OUR teaching scale of the speaker\u2019s commitment, not an oracle of probability. Nobody has measured that will-statements come true 100 per cent of the time; the digits are a damping board, a way of feeling how far each modal pushes a claim from certainty. The ORDER is real \u2014 no English speaker would swap "He will be home" for "He might be home" in a timetable promise \u2014 but the exact values are ours, chosen so that you can hedge with your eyes open. When the exam asks for the strongest claim, the scale answers; when life asks whether it will actually rain, the scale politely declines.' },
  { kind: 'para', text: 'Look closely at the bottom rung, because it is the surprising one. Can\u2019t sits at 0 \u2014 yet "That can\u2019t be the warden" is said with total confidence. The trick: the scale prices the POSITIVE claim. Can\u2019t is can \u2014 the ability and possibility word \u2014 wearing not, so the possibility of the positive has been priced out entirely; what remains is certainty of the negative. That is why can\u2019t can be the strongest word in a paragraph while standing at the bottom of the scale: it is not doubting, it is dismissing. Learners who read the scale as a confidence-o-meter get this backwards; read it as a price list for the positive and the bottom rung makes perfect sense.' },
  { kind: 'para', text: 'Train the ear on the middle rungs, because that is where real life does its hedging. The doctor says the swelling should subside in three days \u2014 75, confident but not promised. The announcer says fog may delay landings \u2014 50, and nobody in the terminal is suing. Your uncle says the guests might come after dinner \u2014 30, and the kitchen quietly keeps the rotis warm anyway. Misunderstandings between speakers are often price-blindness: a listener who hears should and files it under will builds a disappointment the speaker never priced. Quote the price back when the stake matters \u2014 "should, as in very likely, or should, as in possible?" \u2014 and watch arguments shrink.' },
  { kind: 'para', text: 'The scale is also the writer\u2019s toolkit, and the examination halls pay cash for it. IELTS and TOEFL reward claims damped to what the evidence can pay: "The policy should reduce congestion" (75) reads as measured; "The policy may reduce congestion" (50) reads as careful; "The policy will solve congestion" (100) reads, to a trained examiner, as a claim the evidence cannot cash. Should, may and might are the writer\u2019s damping tools \u2014 keep them within reach in every task-two paragraph \u2014 and can\u2019t is the dismissal tool for evidence that rules a claim out. Hedge too far and the essay goes limp; hedge not at all and it goes boastful. The scale tells you exactly how much you staked \u2014 the discipline is staking honestly.' },
  { kind: 'figure', caption: 'The commitment scale as six falling rungs from will at 100 to can\u2019t at 0, each with its example sentence \u2014 our teaching scale of the speaker\u2019s commitment, not an oracle of probability', svg: svgScale },
  { kind: 'table', caption: 'The commitment scale\u2019s six pinned rows \u2014 the price is the speaker\u2019s stake, not a measured probability', head: ['modal', 'price', 'our example', 'what the speaker stakes'], rows: [
    ['will', '100', 'He will be home by nine.', 'the whole evening \u2014 the full stake'],
    ['must', '95', 'He must be the new warden.', 'a near-certain deduction from the evidence'],
    ['should', '75', 'He should reach Amritsar by noon.', 'a confident expectation, one notch soft'],
    ['may', '50', 'He may take the later train.', 'even odds \u2014 the stake split down the middle'],
    ['might', '30', 'He might have missed the bus.', 'a real doubt, kept alive'],
    ['can\u2019t', '0', 'That can\u2019t be the warden.', 'the positive claim priced out \u2014 certainty of the negative'],
  ] },
  { kind: 'callout', tone: 'exam', title: 'Hedging pays in the writing hall', text: 'IELTS and TOEFL examiners are trained to hear unhedged claims as overreach. Damp with should, may and might \u2014 the scale\u2019s 75, 50 and 30 \u2014 whenever your evidence cannot pay 100, and reserve will for facts and timetables. One hedged claim per paragraph is the cheapest band-score you will ever buy.' },
]

const b31Oblig: Block[] = [
  { kind: 'heading', text: 'Obligation and its two negations' },
  { kind: 'para', text: 'The register\u2019s third counter prices duty, and the positive side is a small family. Must lays the duty from close by \u2014 the speaker or the rule standing behind the speaker: "You must sign the register before the practical." Have to lays it from outside \u2014 an authority already in place: "I have to wear the helmet; the law says so." Should advises rather than commands \u2014 75-worth of duty: "You should revise the notification once more." And shall \u2014 in contracts, notices and the constitution\u2019s own English \u2014 prices legal duty: "The tenant shall give one month\u2019s notice." Four clerks, one counter: the difference is always WHO owns the duty, and how much of it lands on you.' },
  { kind: 'para', text: 'Then the counter\u2019s trapdoor: negation. Two negatives live under obligation and they are NOT the same negative. Mustn\u2019t is prohibition \u2014 the rule itself forbids the deed: "You mustn\u2019t use the staff lift." The door is locked; doing it is breaking the rule. Needn\u2019t \u2014 and its twin don\u2019t have to \u2014 is release: no duty hangs on the deed at all: "You needn\u2019t bring the admit card tomorrow." The gate stands open; do it or don\u2019t, nothing is at stake. One forbids, the other excuses \u2014 and the whole difference is carried by a single small word. Never print mustn\u2019t where you mean don\u2019t have to; the two sentences a school notice can issue are exactly opposite, and learners who swap them write rules their school never made.' },
  { kind: 'para', text: 'Walk the twin panels with school-rules English, the register\u2019s native habitat. "Students mustn\u2019t enter the lab alone" \u2014 prohibition; the notice writes the lock into the world. "Students needn\u2019t wear blazers on Saturdays" \u2014 release; the notice lifts a duty and forbids nothing. "You don\u2019t have to finish the project today" \u2014 release again, in have-to\u2019s own words. "You mustn\u2019t touch the switchboard" \u2014 the hardest lock on the corridor wall. Test every notice with the one-question flow: does the rule FORBID the act, or merely DROP the duty? Forbid, and mustn\u2019t prints; drop, and needn\u2019t prints. The question takes two seconds and catches the trap every time it is sprung.' },
  { kind: 'para', text: 'The exam hall turns the trap into arithmetic, and the arithmetic is learnable. In a gap-fill, the option needn\u2019t belongs only where the sentence says the duty is ABSENT \u2014 the tell-words are optional, no need, it is up to you, if you like. The option mustn\u2019t belongs only where the sentence says the act is FORBIDDEN \u2014 the tells are not allowed, it is against the rules, nobody may. Shouldn\u2019t sits between: advised against, not banned. A sentence like "Visitors ___ feed the animals" is genuinely ambiguous on paper \u2014 and the exam setter knows it \u2014 so the surrounding line decides: "the sign says it is prohibited" prints mustn\u2019t; "it is not necessary" prints needn\u2019t. Read for the tells before you fill anything.' },
  { kind: 'para', text: 'One more wrinkle, small but examined often: must has no past. Yesterday\u2019s duty is carried by had to: "I had to wear a tie at school." You will never write "I musted" \u2014 the form does not exist \u2014 and "I must wear a tie yesterday" clashes its own times. The past of the deduction is a different machine \u2014 "He must have missed the bus" prices a past possibility at 95 with must have plus participle \u2014 but past DUTY belongs to had to, always. Notice how the semi-modal have to takes the past cleanly while its partner cannot: that is one reason examiners like the pair. Obligation, then, travels through three tenses on two clerks \u2014 must for the pressing now, had to for the filed yesterday.' },
  { kind: 'figure', caption: 'The twin panels of obligation\u2019s negation: mustn\u2019t locks the door (prohibition) while needn\u2019t and don\u2019t have to leave the gate open (release) \u2014 never print one for the other', svg: svgNegations },
  { kind: 'callout', tone: 'warn', title: 'The negation trap, stated once', text: 'Mustn\u2019t = the deed is FORBIDDEN. Needn\u2019t / don\u2019t have to = the deed is NOT REQUIRED. They are opposites wearing similar clothes, and "You mustn\u2019t bring your ticket" (leave it at home!) is the exact opposite of "You needn\u2019t bring your ticket" (bring it if you like). Two seconds of flow-checking catches every swap.' },
]

const b31Jobs: Block[] = [
  { kind: 'heading', text: 'The two-job words' },
  { kind: 'para', text: 'Now the register\u2019s honesty clause: some clerks work two counters. COULD is the busiest \u2014 it is at once the past of can and the present\u2019s polite ask. "When I was ten, I could swim the full length underwater" walks in yesterday; "Could you open the window?" walks into your neighbour\u2019s sitting room tonight. Same word, two jobs, and the context picks the reading: a past time frame hands the sentence to ability; a present listener hands it to politeness. Learners who met only one job mistrust the other \u2014 but the word has never changed, only the room it stands in.' },
  { kind: 'para', text: 'MAY runs the same double shift: permission and possibility. "May I leave early?" seeks the teacher\u2019s leave \u2014 permission, the register\u2019s first counter. "It may rain before the toss" prices a sky \u2014 possibility, the second counter, staked near 50. And SHALL splits its week between the offer and the law: "Shall we take the stairs?" proposes, gently, a shared future; "The tenant shall give one month\u2019s notice" binds, in the register English keeps for leases and judgments. Offer-shall and law-shall sound nothing alike, yet the word is one \u2014 the register simply rents it to two clients with very different voices.' },
  { kind: 'para', text: 'MUST, too, keeps a second flat. Its day job is obligation \u2014 the 95-duty you already met \u2014 and its evening job is strong deduction: "He must be the new warden; he has the master\u2019s keys." Notice the difference from "You must sign the register": nobody is commanded to be the warden; the speaker is reading evidence and staking 95 on the reading. Will and would also moonlight \u2014 will prices habits as well as futures ("Boys will be boys"), would softens asks and dreams alike \u2014 but the pattern is now familiar: the nine are a small staff running a large counter, and the register relies on context, not on extra words, to say which job each clerk is doing tonight.' },
  { kind: 'para', text: 'Two seconds of diagnostic keeps the jobs sorted at speed. For could, try the substitution: if "was able to" fits and the sentence survives, the job was ability; if only "please" would fit, the job was the ask. For may, swap in might: if the sentence still means the same, the job was possibility; if it starts sounding like a permission slip, the job was leave-seeking. For shall, swap in let\u2019s: "Shall we dance?" survives the swap (offer); "The buyer shall pay on delivery" does not (legal duty \u2014 nothing is being proposed). For must, ask who commands: a duty laid from outside or within prints obligation; evidence being read prints deduction. The substitutions are rough, but they are fast, and speed is what the paper buys and sells.' },
  { kind: 'para', text: 'Set the whole staff on one wall and the register\u2019s economy appears: nine clerks, three counters, and every clerk at least once promoted. The permission column holds can, could and may; the obligation column holds must, should and shall, with the semi-modal have to standing beside it \u2014 never counted in the nine; the probability column holds will, would and might. The two-job chips wear their small \u00d72 badge: could also walks the past, may also prices possibility, shall also proposes, must also deduces. And can\u2019t closes the whole wall at 0 \u2014 can wearing not, certainty of the negative. Learn the wall as a map, not as nine separate verbs; the map is smaller than the sum of the verbs and stays in the head for life.' },
  { kind: 'figure', caption: 'The three-function map: nine modal chips distributed across permission, obligation and probability, the two-job chips wearing their \u00d72 badge, with the semi-modal have to standing beside the column', svg: svgFunctions },
  { kind: 'callout', tone: 'definition', title: 'Two-job word, defined', text: 'A two-job word is a single modal rented to two functions, with context \u2014 time frame, listener, situation \u2014 picking the reading: could (past ability / polite ask), may (permission / possibility), shall (offer / legal duty), must (obligation / deduction). The form never changes; the room it stands in does.' },
]

const b31Terms: Block = { kind: 'terms', items: [
  { term: 'modal auxiliary', def: 'one of the nine closed-class helpers \u2014 can, could, may, might, must, shall, should, will, would \u2014 which carry the speaker\u2019s attitude, not new time.' },
  { term: 'the register', def: 'our name for the whole pricing system: the same fact said at different commitments, the way one counter quotes different prices for the same goods.' },
  { term: 'commitment scale', def: 'our teaching scale of how much the speaker stakes on a claim: will 100, must 95, should 75, may 50, might 30, can\u2019t 0 \u2014 not an oracle of probability.' },
  { term: 'politeness ladder', def: 'the four rising rungs can, could, would, might \u2014 each a step further from the speaker\u2019s own want, and therefore more polite.' },
  { term: 'semi-modal', def: 'need and have to \u2014 obligation-carriers that stand beside the nine, wear to, and borrow do-support, but are never counted in the closed class.' },
  { term: 'prohibition', def: 'the act mustn\u2019t performs: the rule itself forbids the deed \u2014 the door is locked, not merely discouraged.' },
  { term: 'release', def: 'the act needn\u2019t and don\u2019t have to perform: no duty hangs on the deed \u2014 the gate stands open and the choice is yours.' },
  { term: 'hedge', def: 'a damping modal \u2014 should, may, might \u2014 that prices a claim below certainty; the writer\u2019s honest tool for evidence that cannot pay 100.' },
  { term: 'two-job word', def: 'a modal renting itself to two functions \u2014 could (past ability and polite ask), may (permission and possibility), shall (offer and legal duty), must (duty and deduction) \u2014 with context picking the reading.' },
] }

const b31Formula: Block[] = [
  { kind: 'formula', name: 'Politeness is distance', latex: 'politeness \\uparrow = distance \\uparrow', note: 'each rung of the ladder steps further from the speaker\u2019s own want \u2014 can to could to would to might.' },
  { kind: 'formula', name: 'The negation trap', latex: "mustn't \\neq needn't", note: 'mustn\u2019t forbids; needn\u2019t and don\u2019t have to release \u2014 never print one for the other.' },
  { kind: 'formula', name: 'The commitment scale', latex: "will(100) > must(95) > should(75) > may(50) > might(30) > can't(0)", note: 'our teaching scale of the speaker\u2019s commitment \u2014 honest damping, not an oracle of probability.' },
  { kind: 'formula', name: 'Could\u2019s first job', latex: 'past \\ of \\ can = could', note: 'the time-travelling job: could carries can\u2019s ability into yesterday \u2014 its second job is the present polite ask.' },
]

const b31Quiz: Block = { kind: 'quiz', title: 'The register \u2014 five checks', items: [
  { q: 'Which of these asks climbs to the HIGHEST rung of the politeness ladder?', options: ['"Can you open the window?" \u2014 the bare, friendly base rung', '"Could you open the window?" \u2014 one rung of distance up', '"Might I ask you to open the window?" \u2014 the gentlest knock of the four', '"Would you mind opening the window?" \u2014 the soft conditional ask'], answer: 2, explain: 'The ladder rises can, then could, then would, then might \u2014 each rung a step further from the speaker\u2019s own want, and therefore more polite. Might sits on the fourth rung, beyond would\u2019s third, so the might-ask prices the greatest distance. Options one, two and four are the genuine rungs one, two and three \u2014 correct English, but lower prices.' },
  { q: 'Your neighbour\u2019s son left for the station an hour early and the fog is thin. Which sentence stakes the MOST of the speaker\u2019s commitment?', options: ['"He will catch the 6:10." \u2014 will, 100 on the scale', '"He should catch the 6:10." \u2014 should, 75', '"He may catch the 6:10." \u2014 may, 50', '"He might catch the 6:10." \u2014 might, 30'], answer: 0, explain: 'The scale prices the speaker\u2019s stake, and will is the full stake \u2014 100, the speaker has bet the evening on the outcome. Should damps to 75, may halves to 50, might drops to 30. Remember the honesty law: these are our teaching prices of commitment, not measured probabilities \u2014 but their order is exactly how English ranks a claim\u2019s strength.' },
  { q: 'The principal\u2019s notice reads: "Students ___ bring their hall tickets to the workshop \u2014 it is entirely optional." Which modal fills the blank honestly?', options: ['mustn\u2019t \u2014 the school is forbidding hall tickets', 'needn\u2019t \u2014 no duty hangs on the ticket at all', 'must \u2014 the ticket is being commanded', 'shouldn\u2019t \u2014 the ticket is being discouraged'], answer: 1, explain: 'Optional means released, not forbidden \u2014 and the release modals are needn\u2019t and don\u2019t have to. Mustn\u2019t would prohibit the tickets outright, the exact opposite of optional; must commands; shouldn\u2019t discourages without releasing. The negation trap is precisely this: mustn\u2019t locks the door, needn\u2019t leaves it standing open.' },
  { q: 'In "When I was ten, I could swim the full length of the pool underwater," the word could is working which job?', options: ['a present polite ask to a listener', 'permission granted by the coach right now', 'a possibility priced at 50 on the scale', 'a past ability \u2014 could\u2019s first, time-travelling job'], answer: 3, explain: 'The time frame (when I was ten) and the completed action (swim the full length) make this past ability: could is the past of can, exactly as the formula prints it. The present polite ask is could\u2019s second job, and it needs a present situation ("Could you open the window?") \u2014 the same word, two jobs, and the context picks the reading.' },
  { q: 'Report yesterday\u2019s rule \u2014 "Every rider must wear a helmet" \u2014 about a school trip that has already happened. Which sentence prices the past honestly?', options: ['"Every rider musted wear a helmet." \u2014 must, given a past ending', '"Every rider must wear a helmet yesterday." \u2014 must with a past time word', '"Every rider had to wear a helmet." \u2014 had to, must\u2019s past carrier', '"Every rider will have to wear a helmet." \u2014 the future pushed onto the past'], answer: 2, explain: 'Must has no past form of its own \u2014 past duty borrows had to, so "had to wear" is the honest print. Option one invents a form that does not exist; option two leaves must bare against a past time word, a clash; option four points the wrong way, at a future duty. When must moves into yesterday, had to carries the load.' },
] }

/* Solution figures — the scale as bars, the negation flow, the ladder rewrite */
const svgScaleBars = eng3Svg(720, 240, 'The commitment scale re-drawn as six horizontal bars for one exam sentence about a person at the gate, will longest at 100 down to the tiny red can-t stub at 0, showing that must at 95 is the honest choice', [
  eng3Box(10, 10, 700, 220, c31.paper, c31.teal, 12),
  eng3T(360, 34, 'ONE EXAM SENTENCE AT SIX COMMITMENTS', 13.5, c31.tealInk, 'middle', '700'),
  eng3Box(50, 46, 620, 30, c31.panel, c31.sep, 6),
  eng3T(360, 66, 'The person at the gate must be the vice-chancellor \u2014 the car carries the state flag.', 11, c31.ink),
  eng3T(150, 96, 'will', 11, c31.ink, 'end', '700'), eng3Box(158, 90, 420, 12, c31.mid, c31.mid, 6), eng3T(588, 96, '100', 10.5, c31.ink, 'start', '700'),
  eng3T(150, 118, 'must', 11, c31.ink, 'end', '700'), eng3Box(158, 112, 399, 12, c31.green, c31.green, 6), eng3T(567, 118, '95', 10.5, c31.ink, 'start', '700'),
  eng3T(150, 140, 'should', 11, c31.ink, 'end', '700'), eng3Box(158, 134, 315, 12, c31.teal, c31.teal, 6), eng3T(483, 140, '75', 10.5, c31.ink, 'start', '700'),
  eng3T(150, 162, 'may', 11, c31.ink, 'end', '700'), eng3Box(158, 156, 210, 12, c31.amber, c31.amber, 6), eng3T(378, 162, '50', 10.5, c31.ink, 'start', '700'),
  eng3T(150, 184, 'might', 11, c31.ink, 'end', '700'), eng3Box(158, 178, 126, 12, c31.orange, c31.orange, 6), eng3T(294, 184, '30', 10.5, c31.ink, 'start', '700'),
  eng3T(150, 206, 'can\u2019t', 11, c31.ink, 'end', '700'), eng3Box(158, 200, 6, 12, c31.red, c31.red, 6), eng3T(174, 206, '0', 10.5, c31.ink, 'start', '700'),
  eng3T(360, 224, 'the same sighting, six prices \u2014 must (95) stakes the honest amount here', 10.5, c31.tealInk),
])

const svgDecision = eng3Svg(700, 260, 'The mustn-t and needn-t decision flow: a must-sentence to negate leads to one question, does the rule forbid the act or only drop the duty, with an upward branch to the red lock of mustn-t and a downward branch to the green release of needn-t, each with a worked example', [
  eng3Box(10, 10, 680, 240, c31.paper, c31.teal, 12),
  eng3T(350, 36, 'THE NEGATION DECISION FLOW \u2014 LOCK OR RELEASE?', 13.5, c31.tealInk, 'middle', '700'),
  eng3Box(30, 105, 150, 60, c31.white, c31.teal, 8),
  eng3T(105, 130, 'a must-sentence', 11.5, c31.ink, 'middle', '700'), eng3T(105, 148, 'to negate', 10.5, c31.tealInk),
  eng3Line(180, 135, 238, 135, c31.ink, 2), eng3Line(230, 129, 238, 135, c31.ink, 2), eng3Line(230, 141, 238, 135, c31.ink, 2),
  eng3T(209, 124, 'ask first', 10, c31.tealInk),
  eng3Box(238, 95, 180, 80, c31.panel, c31.amber, 8),
  eng3T(328, 122, 'does the rule FORBID', 11.5, c31.ink, 'middle', '700'), eng3T(328, 140, 'the act itself,', 11, c31.ink), eng3T(328, 158, 'or only drop the duty?', 11, c31.ink),
  eng3Line(418, 118, 462, 96, c31.amber, 2), eng3Line(453, 92, 462, 96, c31.amber, 2), eng3Line(455, 104, 462, 96, c31.amber, 2),
  eng3T(440, 86, 'it forbids', 10, c31.amber, 'middle', '600'),
  eng3Line(418, 152, 462, 174, c31.green, 2), eng3Line(453, 178, 462, 174, c31.green, 2), eng3Line(455, 166, 462, 174, c31.green, 2),
  eng3T(440, 192, 'it releases', 10, c31.green, 'middle', '600'),
  eng3Box(470, 62, 200, 64, c31.white, c31.red, 8),
  eng3T(570, 84, 'MUSTN\u2019T \u2014 the lock', 12, c31.ink, 'middle', '700'), eng3T(570, 102, '"You mustn\u2019t park across the gate."', 10, c31.ink), eng3T(570, 118, 'prohibition', 10, c31.red),
  eng3Box(470, 172, 200, 64, c31.white, c31.green, 8),
  eng3T(570, 194, 'NEEDN\u2019T \u2014 the release', 12, c31.ink, 'middle', '700'), eng3T(570, 212, '"You needn\u2019t bring a vehicle pass."', 10, c31.ink), eng3T(570, 228, 'release', 10, c31.green),
  eng3T(300, 246, 'one question sorts every negated obligation into lock or release', 10.5, c31.tealInk),
])

const svgRewrite = eng3Svg(720, 260, 'The ladder rewrite panel: the bare demand give me your pen stands off the ladder while four ascending step boxes re-price the same request from can through could and would to might, each step numbered with a light disc and dark digit', [
  eng3Box(10, 10, 700, 240, c31.paper, c31.teal, 12),
  eng3T(360, 36, 'THE LADDER REWRITE \u2014 ONE REQUEST, FOUR PRICES', 13.5, c31.tealInk, 'middle', '700'),
  eng3Box(36, 196, 160, 46, c31.white, c31.mid, 8), rungDisc(52, 211, '1', c31.mid),
  eng3T(116, 224, 'CAN', 12, c31.ink, 'middle', '700'), eng3T(116, 238, '"Can you lend me your pen?"', 10.5, c31.tealInk),
  eng3Box(208, 148, 170, 46, c31.white, c31.mid, 8), rungDisc(224, 163, '2', c31.mid),
  eng3T(293, 176, 'COULD', 12, c31.ink, 'middle', '700'), eng3T(293, 190, '"Could you lend me your pen?"', 10.5, c31.tealInk),
  eng3Box(386, 100, 162, 46, c31.white, c31.amber, 8), rungDisc(402, 115, '3', c31.amber),
  eng3T(467, 128, 'WOULD', 12, c31.ink, 'middle', '700'), eng3T(467, 142, '"Would you mind lending it?"', 10.5, c31.amber),
  eng3Box(556, 52, 148, 46, c31.white, c31.orange, 8), rungDisc(572, 67, '4', c31.orange),
  eng3T(630, 80, 'MIGHT', 12, c31.ink, 'middle', '700'), eng3T(630, 94, '"Might I borrow your pen?"', 10.5, c31.orange),
  eng3T(400, 244, 'the bare demand \u2014 "Give me your pen." \u2014 stands OFF the ladder', 10.5, c31.tealInk),
])

const b31Ex: Block = { kind: 'exercises', title: 'The register \u2014 fifteen questions', sets: [
  { level: 'L1', questions: [
    { q: 'Name the nine modals of the register in alphabetical order, and name the two semi-modals that stand beside them without being counted.', solution: ['Sol. \u2014 The closed class holds exactly nine: can, could, may, might, must, shall, should, will, would.', 'Now, \u2014 the two beside them are need and have to, the semi-modals.', 'Then, \u2014 they borrow do-support (does not need, does not have to), which the nine never do.', 'So, \u2014 the nine travel bare before the verb; the semi-modals wear to (have to go).', 'Hence, \u2014 count nine in the class and two beside it \u2014 never ten.'], answer: 'can, could, may, might, must, shall, should, will, would; beside: need, have to' },
    { q: 'Which function is each modal serving: (a) "You can use my laptop", (b) "You must bring your ID", (c) "It should clear by evening"?', solution: ['Sol. \u2014 The register prices three functions: permission, obligation, probability.', 'Now, \u2014 (a) grants permission: the speaker opens the laptop to you.', 'Then, \u2014 (b) lays obligation: the ID is a duty the speaker imposes.', 'So, \u2014 (c) prices probability: the weather, staked at 75.', 'Hence, \u2014 permission, obligation, probability \u2014 the three columns the register keeps.'], answer: '(a) permission, (b) obligation, (c) probability' },
    { q: 'Say the politeness ladder\u2019s four rungs in climbing order and attach a one-word label for what each step adds.', solution: ['Sol. \u2014 The rungs rise: can, could, would, might.', 'Now, \u2014 each rung steps further from the speaker\u2019s own want.', 'Then, \u2014 can adds friendliness; could adds distance; would adds deference; might adds gentleness.', 'So, \u2014 the further the ask sits from your own wanting, the softer it lands.', 'Hence, \u2014 distance is the currency, and the ladder is its price list.'], answer: 'can, could, would, might \u2014 friendliness, distance, deference, gentleness' },
  ] },
  { level: 'L2', questions: [
    { q: 'Fill each blank with the modal named in brackets and read the price aloud: (a) "He ___ be home by nine" (will, 100); (b) "He ___ be home by nine" (should, 75); (c) "He ___ be home by nine" (might, 30).', solution: ['Sol. \u2014 One fact, three entries in the ledger.', 'Now, \u2014 (a) "He will be home by nine" \u2014 the full stake, 100.', 'Then, \u2014 (b) "He should be home by nine" \u2014 a confident expectation, 75.', 'So, \u2014 (c) "He might be home by nine" \u2014 a real doubt, kept alive at 30.', 'Hence, \u2014 the modal is the receipt; read it and you know exactly how much was staked.'], answer: 'will / should / might \u2014 100, 75, 30' },
    { q: 'A guest wants the window shut. Write the ask twice \u2014 once at the can rung, once at the would rung \u2014 and say what the climb buys.', solution: ['Sol. \u2014 Two rungs, one favour.', 'Now, \u2014 the can rung: "Can you shut the window?" \u2014 friendly and direct.', 'Then, \u2014 the would rung: "Would you mind shutting the window?" \u2014 the minding handed to the listener.', 'So, \u2014 the climb buys distance: the same favour, asked further from your own want.', 'Hence, \u2014 when the ask feels blunt, climb a rung rather than add louder words.'], answer: '"Can you shut the window?" / "Would you mind shutting the window?" \u2014 the climb buys distance' },
    { q: 'Put each sentence on the commitment scale with a number: "She must be the new librarian" / "She may be the new librarian" / "She can\u2019t be the new librarian".', solution: ['Sol. \u2014 The scale prices the speaker\u2019s stake in the positive claim.', 'Now, \u2014 must at 95: a near-certain deduction from the evidence.', 'Then, \u2014 may at 50: the even odds of an open possibility.', 'So, \u2014 can\u2019t at 0: certainty of the NEGATIVE \u2014 the positive claim is priced out entirely.', 'Hence, \u2014 one sighting, three prices; the modal is the receipt.'], answer: 'must 95, may 50, can\u2019t 0 \u2014 deduction to dismissal' },
  ] },
  { level: 'L3', questions: [
    { q: 'An exam sentence: "The person at the gate ___ be the vice-chancellor \u2014 the car carries the state flag." Rank all six scale modals by how much commitment each would stake here, and name the honest choice.', solution: ['Sol. \u2014 Draw the commitment scale as bars against this one sighting.', 'Now, \u2014 will (100) overclaims: no plan of ours is at stake, only a deduction.', 'Then, \u2014 must (95) reads the evidence and stakes nearly everything \u2014 the honest pick.', 'So, \u2014 should (75), may (50), might (30) damp the same sighting downward; can\u2019t (0) contradicts the flag.', 'Hence, \u2014 the evidence is strong, so must carries the sentence at 95.'], answer: 'must \u2014 95, the honest near-certain deduction',
      figures: [{ svg: svgScaleBars, caption: 'The commitment scale re-drawn as bars for one exam sentence: each candidate modal prices the same sighting differently' }] },
    { q: 'Rewrite the bare demand "Give me your pen." on the could rung and the would rung of the ladder, keeping the same favour.', solution: ['Sol. \u2014 Two rungs up from the bare demand, one favour unchanged.', 'Now, \u2014 the could rung: "Could you lend me your pen?"', 'Then, \u2014 the would rung: "Would you mind lending me your pen?"', 'So, \u2014 the climb adds distance words \u2014 could, would mind \u2014 while the favour stays fixed.', 'Hence, \u2014 the same ask, two higher prices of politeness.'], answer: '"Could you lend me your pen?" / "Would you mind lending me your pen?"' },
    { q: 'Sort the six school-rule sentences into LOCKS (prohibition) and RELEASES (no duty): (i) You mustn\u2019t run in the corridor. (ii) You needn\u2019t wear blazers on Saturdays. (iii) We don\u2019t have to submit the project today. (iv) You mustn\u2019t use the staff lift. (v) You needn\u2019t answer the last question. (vi) You mustn\u2019t touch the switchboard.', solution: ['Sol. \u2014 The negation trap sorts them in one pass.', 'Now, \u2014 mustn\u2019t is a LOCK: it forbids \u2014 (i), (iv), (vi).', 'Then, \u2014 needn\u2019t and don\u2019t have to are RELEASES: no duty \u2014 (ii), (iii), (v).', 'So, \u2014 three locks, three releases; the form of the negative decides, never the seriousness.', 'Hence, \u2014 read the modal, not the mood: mustn\u2019t locks, needn\u2019t releases.'], answer: 'locks: (i), (iv), (vi); releases: (ii), (iii), (v)' },
  ] },
  { level: 'L4', questions: [
    { q: 'A teacher negates three classroom rules: (a) "You ___ eat in the chemistry lab" (forbidden); (b) "You ___ submit the field form today" (optional); (c) "You ___ share calculators" (forbidden). Run each through the mustn\u2019t/needn\u2019t decision flow and print the three completed rules.', solution: ['Sol. \u2014 One question sorts all three: does the rule FORBID, or drop the duty?', 'Now, \u2014 (a) forbids the act: "You mustn\u2019t eat in the chemistry lab." \u2014 the lock.', 'Then, \u2014 (b) drops the duty: "You needn\u2019t submit the field form today." \u2014 the release.', 'So, \u2014 (c) forbids again: "You mustn\u2019t share calculators." \u2014 the lock, again.', 'Hence, \u2014 locks at (a) and (c), the release at (b); the flow never prints mustn\u2019t where needn\u2019t belongs.'], answer: '(a) mustn\u2019t eat...; (b) needn\u2019t submit...; (c) mustn\u2019t share...',
      figures: [{ svg: svgDecision, caption: 'The mustn\u2019t/needn\u2019t decision flow: one question \u2014 forbid or release \u2014 sorts every negated obligation' }] },
    { q: 'Name BOTH jobs in each, with the context clue that picks the reading: (a) "Could you carry the bench outside?" (b) "As a boy, he could name every star." (c) "May I leave early?" (d) "It may rain before the toss."', solution: ['Sol. \u2014 Four sentences, four jobs, four clues.', 'Now, \u2014 (a) is the present polite ask: no past time, a listener addressed.', 'Then, \u2014 (b) is past ability: "as a boy" pins the time frame.', 'So, \u2014 (c) is permission sought: may with I, asking the teacher\u2019s leave.', 'Hence, \u2014 (d) is possibility: weather talk, staked near 50; the clue, always, is the context around the word.'], answer: '(a) polite ask, (b) past ability, (c) permission, (d) possibility' },
  ] },
  { level: 'L5', questions: [
    { q: 'Take the bare demand "Send me the file." and rewrite it at every rung of the politeness ladder, then say which rewrite you would send to the registrar and why.', solution: ['Sol. \u2014 Four rungs, one demand, four prices.', 'Now, \u2014 rung one: "Can you send me the file?" \u2014 friendly but direct.', 'Then, \u2014 rung two: "Could you send me the file?" and rung three: "Would you mind sending me the file?" \u2014 distance grows.', 'So, \u2014 rung four: "Might I request the file at your convenience?" \u2014 the softest knock of all.', 'Hence, \u2014 to the registrar send rung three or four: the institutional distance is large, so the ask must pay for it.'], answer: 'can / could / would you mind / might I \u2014 send the registrar the third- or fourth-rung rewrite',
      figures: [{ svg: svgRewrite, caption: 'The ladder rewrite panel: one request re-priced at each rung, each step buying distance with one small word' }] },
    { q: 'An IELTS candidate writes: "Tourism will destroy the old quarter within ten years." Rewrite the claim twice \u2014 damped with should and damped with may \u2014 and explain why the damped versions score higher.', solution: ['Sol. \u2014 The scale is the writer\u2019s damping board.', 'Now, \u2014 damped once: "Tourism should erode the old quarter within ten years" \u2014 75.', 'Then, \u2014 damped twice: "Tourism may erode the old quarter within ten years" \u2014 50.', 'So, \u2014 the damped claims hedge honestly: the future is not ours to stake at 100.', 'Hence, \u2014 examiners reward the writer who prices a claim at what the evidence can pay \u2014 and punish the unhedged overclaim.'], answer: '"should erode" (75) / "may erode" (50) \u2014 hedged claims, higher band' },
  ] },
  { level: 'L6', questions: [
    { q: 'The essay: "The register is a machine for pricing honesty." Defend the claim using the commitment scale (and its honesty law), the negation trap and the two-job words; close by naming what the nine modals together let a speaker do.', solution: ['Sol. \u2014 Thesis: the modals are not decoration; they are the price tags of the speaker\u2019s stake.', 'Now, \u2014 ground one: the commitment scale grades claims from will\u2019s 100 to can\u2019t\u2019s 0, and the honesty law keeps it a teaching scale of commitment, never a fake oracle.', 'Then, \u2014 ground two: the negation trap proves the pricing is structural \u2014 mustn\u2019t and needn\u2019t are not two spellings but two opposite acts, lock and release.', 'So, \u2014 ground three: the two-job words (could, may, shall, must) show one form renting itself to two functions, with context as the landlord \u2014 grammar tracking the situation, not a table.', 'Hence, \u2014 the close: together the nine let a speaker say not only WHAT is the case but HOW MUCH of themselves they stake on saying it \u2014 an honesty machine with four rungs of distance and six rungs of stake.'], answer: 'the register prices the speaker\u2019s stake \u2014 scale, trap and two-jobs are its three gears' },
    { q: 'Build a four-line exchange at a railway enquiry counter in which the traveller\u2019s questions and the clerk\u2019s answers between them price at least four different commitments (a certainty, a deduction, a permission, a release), and label each price.', solution: ['Sol. \u2014 The counter is the register\u2019s natural stage \u2014 every reply a price.', 'Line one \u2014 traveller: "Will the Dehradun express leave at six?" \u2014 clerk: "It will." (will, 100 \u2014 the timetable\u2019s full stake).', 'Line two \u2014 traveller: "That crowd on platform two?" \u2014 clerk: "They must be waiting for the Kanpur shuttle." (must, 95 \u2014 the deduction).', 'Line three \u2014 traveller: "Might I take the cycle into the sleeper?" \u2014 clerk: "You may, with the parcel slip." (may \u2014 permission granted).', 'Line four \u2014 traveller: "Must I buy the slip at window one?" \u2014 clerk: "You needn\u2019t \u2014 any counter prints it." (needn\u2019t \u2014 the release).', 'Hence, \u2014 one desk, four prices: 100, 95, permission and release \u2014 the register, spoken aloud.'], answer: 'will (100), must (95), may (permission), needn\u2019t (release) \u2014 across one counter exchange' },
  ] },
] }

const b31Close: Block[] = [
  { kind: 'para', text: 'Count what you now own. Nine clerks recited as a closed class, with need and have to standing honestly beside. A politeness ladder of four rungs \u2014 can, could, would, might \u2014 that converts any bare demand into a priced ask. A commitment scale of six rungs \u2014 will 100, must 95, should 75, may 50, might 30, can\u2019t 0 \u2014 honest about being a teaching scale, not an oracle. A negation trap disarmed: mustn\u2019t locks, needn\u2019t releases, and the two-second flow question sorts every notice you will ever read. And the two-job words named \u2014 could, may, shall, must \u2014 each renting itself to two counters with context as the landlord. That is the register, whole.' },
  { kind: 'para', text: 'One habit carries the whole lesson: before any modal leaves your mouth or pen, ask WHAT AM I STAKING? If the honest answer is everything, will or must prints. If it is a confident expectation, should. If the evidence halves the claim, may; if it is a real doubt, might; if the evidence dismisses the claim, can\u2019t \u2014 and if the sentence carries duty, check the negation trap before the negative prints. The register does not ask you to be certain; it asks you to be PRICED \u2014 to stake exactly what the evidence pays, no more, no less. That is the quiet honesty examiners hear as maturity.' },
  { kind: 'para', text: 'And the exam-day loop, assembled from the whole register. Read the blank or the claim and ask the function question first \u2014 permission, obligation or probability \u2014 because the function narrows the options before grammar does. Price the stake: the strongest honest modal, damped if the evidence halves it. If a negative is in play, run the two-second flow \u2014 forbid or release \u2014 before mustn\u2019t or needn\u2019t prints. If a two-job word is in play, run its substitution and let the context pick the job. Then commit, and do not re-litigate: the register rewards the decisive pricer, and every loop through it takes less than twenty seconds.' },
  { kind: 'para', text: 'Chapter 3\u2019s next lesson takes the register\u2019s best idea one room further. The conditional ladder you are about to climb prices sentences by their DISTANCE FROM REALITY: the zero rung touches the real world directly, the first leans into an open future, the second dreams an unreal now, and the third re-runs a past that closed. The climb is the same climb \u2014 politeness climbed distance from your own want, conditionals climb distance from the world that actually happened \u2014 and the modals you just priced ride the new rungs too: will and would are the two conditional workhorses, and you already know exactly how much each stakes. Take the register with you; the ladder ahead is its next counter.' },
]

export const lessonEng301: Lesson = {
  id: 'eng-modals-register',
  number: '3.1',
  title: 'The Modals\' Register',
  concepts: ['modal auxiliaries', 'the register', 'the politeness ladder', 'the commitment scale', 'prohibition and release', 'the semi-modals', 'two-job words', 'hedged claims'],
  objectives: [
    'Recite the nine modal auxiliaries as a closed class and keep need and have to honestly beside them',
    'Climb the politeness ladder, rewriting one ask across the can, could, would and might rungs',
    'Price a claim on the commitment scale and damp it honestly with should, may and might',
    'Separate mustn\u2019t\u2019s prohibition from needn\u2019t\u2019s release in rules, notices and exam blanks',
    'Name both jobs of could, may, shall and must, and let context pick the reading',
    'Carry must into the past with had to and hedge exam claims without losing the argument',
  ],
  sources: ['murphy-egu-5e', 'swan-peu', 'cefr-coe-table3'],
  prerequisites: ['eng-first-drills-craft'],
  blocks: [...b31Open, ...b31Ladder, ...b31Scale, ...b31Oblig, ...b31Jobs, b31Terms, ...b31Formula, b31Quiz, b31Ex, ...b31Close],
}

/* F1 — the conditional ladder's four rungs, each with its exact tense slots */
const svgLadder = eng3Svg(760, 340, 'The conditional ladder as four climbing rungs: the zero conditional with two present-simple slots, the first with present simple and will, the second with past simple and would, the third with past perfect and would have plus past participle, each rung labelled with its world', [
  eng3Box(10, 10, 740, 320, c31.paper, c31.teal, 12),
  eng3T(380, 40, 'THE CONDITIONAL LADDER \u2014 FOUR RUNGS, FOUR WORLDS', 14, c31.tealInk, 'middle', '700'),
  const0Badge(),
  eng3Box(40, 70, 160, 74, c31.white, c31.mid, 8), eng3T(120, 95, 'ZERO', 13, c31.ink, 'middle', '700'), eng3T(120, 112, 'if + present simple', 11, c31.tealInk), eng3T(120, 128, 'present simple', 11, c31.tealInk),
  eng3Box(230, 70, 160, 74, c31.white, c31.mid, 8), eng3T(310, 95, 'FIRST', 13, c31.ink, 'middle', '700'), eng3T(310, 112, 'if + present simple', 11, c31.tealInk), eng3T(310, 128, 'will + bare', 11, c31.tealInk),
  eng3Box(420, 70, 160, 74, c31.white, c31.amber, 8), eng3T(500, 95, 'SECOND', 13, c31.ink, 'middle', '700'), eng3T(500, 112, 'if + past simple', 11, c31.amber), eng3T(500, 128, 'would + bare', 11, c31.amber),
  eng3Box(610, 70, 110, 74, c31.white, c31.orange, 8), eng3T(665, 95, 'THIRD', 13, c31.ink, 'middle', '700'), eng3T(665, 112, 'if + past perfect', 11, c31.orange), eng3T(665, 128, 'would have + pp', 11, c31.orange),
  eng3Line(120, 150, 120, 196, c31.mid), eng3Line(310, 150, 310, 226, c31.mid), eng3Line(500, 150, 500, 256, c31.amber), eng3Line(665, 150, 665, 286, c31.orange),
  eng3Box(40, 196, 160, 46, c31.panel, c31.mid, 6), eng3T(120, 215, 'always true', 12, c31.ink), eng3T(120, 232, 'laws and habits', 10.5, c31.tealInk),
  eng3Box(230, 226, 160, 46, c31.panel, c31.mid, 6), eng3T(310, 245, 'open future', 12, c31.ink), eng3T(310, 262, 'real and possible', 10.5, c31.tealInk),
  eng3Box(420, 256, 160, 46, c31.panel2, c31.amber, 6), eng3T(500, 275, 'unreal now', 12, c31.ink), eng3T(500, 292, 'a dream, priced', 10.5, c31.amber),
  eng3Box(610, 286, 110, 40, c31.panel2, c31.orange, 6), eng3T(665, 302, 'unreal then', 12, c31.ink), eng3T(665, 318, 'impossible', 10.5, c31.orange),
])
function const0Badge(): string {
  const b = (cx: number, cy: number, n: string, ring: string): string =>
    eng3Dot(cx, cy, 12, c31.white).replace('/>', ` stroke="${ring}" stroke-width="2"/>`) + eng3T(cx, cy + 4, n, 11.5, c31.ink, 'middle', '700')
  return b(120, 62, '0', c31.mid) + b(310, 62, '1', c31.mid) + b(500, 62, '2', c31.amber) + b(665, 62, '3', c31.orange)
}

/* F2 — the distance-from-reality axis 0..3 */
const svgDistance = eng3Svg(720, 260, 'A horizontal distance-from-reality axis from zero to three with the four conditional worlds plotted along it, world labels alternating above and below the axis', [
  eng3Box(10, 10, 700, 240, c31.paper, c31.teal, 12),
  eng3T(360, 40, 'THE DISTANCE-FROM-REALITY AXIS', 14, c31.tealInk, 'middle', '700'),
  eng3Line(70, 150, 650, 150, c31.ink, 2.5),
  eng3Line(650, 144, 664, 150, c31.ink, 2.5), eng3Line(650, 156, 664, 150, c31.ink, 2.5),
  eng3T(684, 133, 'farther', 11.5, c31.ink, 'end'),
  eng3Dot(130, 150, 9, c31.mid), eng3T(130, 136, '0', 11.5, c31.ink, 'middle', '700'),
  eng3Dot(270, 150, 9, c31.mid), eng3T(270, 136, '1', 11.5, c31.ink, 'middle', '700'),
  eng3Dot(410, 150, 9, c31.amber), eng3T(410, 136, '2', 11.5, c31.ink, 'middle', '700'),
  eng3Dot(550, 150, 9, c31.orange), eng3T(550, 136, '3', 11.5, c31.ink, 'middle', '700'),
  eng3Box(70, 58, 120, 44, c31.white, c31.mid, 6), eng3T(130, 76, 'always true', 11.5, c31.ink), eng3T(130, 92, 'the zero world', 10.5, c31.tealInk),
  eng3Box(210, 176, 120, 44, c31.white, c31.mid, 6), eng3T(270, 194, 'open future', 11.5, c31.ink), eng3T(270, 210, 'the first world', 10.5, c31.tealInk),
  eng3Box(350, 58, 120, 44, c31.panel2, c31.amber, 6), eng3T(410, 76, 'unreal now', 11.5, c31.ink), eng3T(410, 92, 'the second world', 10.5, c31.amber),
  eng3Box(490, 176, 120, 44, c31.panel2, c31.orange, 6), eng3T(550, 194, 'unreal then', 11.5, c31.ink), eng3T(550, 210, 'the third world', 10.5, c31.orange),
  eng3T(360, 246, 'every rung of the ladder lives at its own distance \u2014 pick the rung, then pick the tenses', 11, c31.tealInk),
])

/* F3 — the comma law's two branches */
const svgComma = eng3Svg(700, 280, 'The comma law as two branches: when the if-clause comes first a comma joins the clauses, when the main clause comes first no comma appears, with a worked sentence on each branch', [
  eng3Box(10, 10, 680, 260, c31.paper, c31.teal, 12),
  eng3T(350, 40, 'THE COMMA LAW \u2014 WHO GOES FIRST DECIDES', 14, c31.tealInk, 'middle', '700'),
  eng3Box(40, 60, 296, 60, c31.white, c31.mid, 8), eng3T(188, 85, 'if-clause FIRST', 13, c31.ink, 'middle', '700'), eng3T(188, 105, 'comma joins the two halves', 11.5, c31.tealInk),
  eng3Box(364, 60, 296, 60, c31.white, c31.mid, 8), eng3T(512, 85, 'main clause FIRST', 13, c31.ink, 'middle', '700'), eng3T(512, 105, 'no comma anywhere', 11.5, c31.tealInk),
  eng3Box(40, 150, 296, 76, c31.panel, c31.mid, 8), eng3T(188, 174, 'If the pitch is dry,', 12, c31.ink), eng3T(188, 192, 'the spinners will feast.', 12, c31.ink), eng3T(188, 214, 'comma after dry \u2014 the if-half led', 10.5, c31.tealInk),
  eng3Box(364, 150, 296, 76, c31.panel, c31.mid, 8), eng3T(512, 174, 'The spinners will feast', 12, c31.ink), eng3T(512, 192, 'if the pitch is dry.', 12, c31.ink), eng3T(512, 214, 'no comma \u2014 the if-half follows', 10.5, c31.tealInk),
  eng3Line(188, 120, 188, 150, c31.mid), eng3Line(512, 120, 512, 150, c31.mid),
  eng3T(350, 246, 'same sentence, same meaning \u2014 only the comma\u2019s fate changes', 11, c31.tealInk),
])

/* F4 — the third rung's three-piece verb machine */
const svgMachine = eng3Svg(740, 300, 'The third conditional as a three-piece verb machine: the if-side builds had plus past participle, the main side builds would plus have plus past participle, and the arrows show the pieces locking together', [
  eng3Box(10, 10, 720, 280, c31.paper, c31.teal, 12),
  eng3T(370, 40, 'THE THIRD RUNG\u2019S THREE-PIECE MACHINE', 14, c31.tealInk, 'middle', '700'),
  eng3Box(50, 80, 150, 60, c31.white, c31.orange, 8), eng3T(125, 105, 'had', 14, c31.ink, 'middle', '700'), eng3T(125, 124, 'piece one', 10.5, c31.orange),
  eng3Box(230, 80, 150, 60, c31.white, c31.orange, 8), eng3T(305, 105, 'past participle', 13, c31.ink, 'middle', '700'), eng3T(305, 124, 'piece two', 10.5, c31.orange),
  eng3Box(430, 80, 130, 60, c31.white, c31.amber, 8), eng3T(495, 105, 'would', 14, c31.ink, 'middle', '700'), eng3T(495, 124, 'piece three', 10.5, c31.amber),
  eng3Box(590, 80, 110, 60, c31.white, c31.amber, 8), eng3T(645, 105, 'have + pp', 13, c31.ink, 'middle', '700'), eng3T(645, 124, 'locked pair', 10.5, c31.amber),
  eng3Line(200, 110, 230, 110, c31.orange, 2), eng3Line(380, 110, 430, 110, c31.amber, 2), eng3Line(560, 110, 590, 110, c31.amber, 2),
  eng3Box(90, 170, 560, 70, c31.panel2, c31.orange, 8),
  eng3T(370, 196, 'If India had taken that catch, they would have won the match.', 13, c31.ink, 'middle', '700'),
  eng3T(370, 220, 'had taken \u2192 the imagined past; would have won \u2192 the past that never landed', 11, c31.amber),
  eng3T(370, 262, 'two verb pieces on rungs 0-2; THREE pieces on rung 3 \u2014 the ladder\u2019s heaviest step', 11, c31.tealInk),
])

/* ---------------- the lesson body ---------------- */
const b32Open: Block[] = [
  { kind: 'para', text: 'Lesson 3.1 priced the speaker\u2019s commitment: will, must, should, may and might are the same fact said at different strengths. This lesson prices something one room further away \u2014 the sentence\u2019s DISTANCE FROM REALITY. When you say "If the bowler bowls a no-ball, the umpire signals it", you are standing in the world of laws. When you say "If India had taken that catch, they would have won", you are standing outside a past that never happened, looking in. English has a machine for exactly this distance, and the machine is a ladder: four rungs, each with its own tense slots, each with its own world.' },
  { kind: 'para', text: 'The ladder idea deserves a moment of respect before the grammar arrives, because most conditional errors are not tense errors at all \u2014 they are WORLD errors. A learner who wants to dream about the present reaches for the first conditional (the future\u2019s rung) when the second rung is the honest one; a learner who wants to regret the past grabs will have instead of would have. The grammar never broke; the speaker simply stood on the wrong rung. So this lesson teaches the rungs as worlds first and as tense patterns second \u2014 the tenses are only the ladder\u2019s wood.' },
  { kind: 'para', text: 'A preview of the method before the details arrive, because the ladder rewards one habit above all others: ask the WORLD question first. When you meet a conditional sentence \u2014 or need to build one \u2014 do not reach for tenses; reach for the reality behind it. Is this a law that never fails, a plan I believe in, a dream I am pricing honestly, or a re-run of a moment that closed? The answer names the rung, the rung prints its slots, and the sentence assembles itself. Every section below runs that same question, and by the exercises you will run it reflexively.' },
  { kind: 'para', text: 'Everything here builds on ch.2\u2019s tense grid, and the grid repays the visit: the zero rung uses two present-simples, the first rung pairs a present-simple with will, the second rung reaches back to the past simple for an unreal now, and the third rung takes the past perfect \u2014 the two-time trick you already own \u2014 and locks it to would have. Notice what the ladder does NOT do: it never touches the future tense inside an if-clause. "If it will rain" is the ladder\u2019s most famous trespasser, and we will catch it in broad daylight.' },
]

const b32Rungs: Block[] = [
  { kind: 'heading', text: 'The ladder\u2019s four rungs' },
  { kind: 'para', text: 'Here is the whole machine on one page. The ZERO conditional lives in the world of laws and habits: if + present simple in the if-clause, present simple in the main clause, and the sentence stays true every time it is said. "If you heat ice, it melts." "If the pitch is dry, spinners feast." Nothing is imagined; the zero rung states the world\u2019s standing rules. School science, cricket\u2019s Laws, kitchen recipes and the metro\u2019s timetable all speak zero-conditional: it is the register of the dependable.' },
  { kind: 'para', text: 'The FIRST conditional steps into an open future: if + present simple, will + bare. The speaker believes the condition is genuinely possible. "If the train is late, we will miss the connecting bus." "If you finish the derivation tonight, I will quiz you at breakfast." The first rung is the planner\u2019s rung \u2014 timetables, promises, warnings, weather plans. Its one iron rule is the if-clause\u2019s tense: the future stays OUT of the if-half. The will rides only the main clause; the if-half keeps the present simple, even though the meaning is future.' },
  { kind: 'para', text: 'The first rung also deserves a tour of its own habitat, because it is the ladder\u2019s working rung \u2014 the one your day actually runs on. The app\u2019s promise ("if the order ships by six, it reaches tomorrow"), the syllabus\u2019s warning ("if you skip the derivation set, the mid-semester will punish it"), the auto-driver\u2019s bargain ("if you pay by meter, I will take the flyover") \u2014 all of them first-conditional: a real condition, a real result, will earning its seat in the main clause. Notice how the rung handles negatives cleanly: "If you do not reach by seven, we will start without you" keeps the present simple negative in the if-half and never borrows will for it. That discipline \u2014 each tense staying in its own half \u2014 is the whole rung\u2019s craft, and it is worth a full minute of your notice before you climb further.' },
  { kind: 'para', text: 'The SECOND conditional climbs to an unreal now: if + past simple, would + bare. The speaker prices a present that is not true. "If I had a season pass, I would go to every home match." (You do not have one.) "If she were captain, the field would swarm." (She is not.) The past tense here does NOT mean past time \u2014 it means distance. That single insight, once owned, retires half of all conditional errors: in this rung the past simple is a signal flag for "not real", nothing more.' },
  { kind: 'para', text: 'The THIRD conditional reaches the unreal past: if + past perfect, would have + past participle. The speaker re-runs a finished moment and imagines the branch that never grew. "If India had taken that catch, they would have won." The match is over; the catch was dropped; the sentence builds a parallel past for the price of three verb pieces. It is the heaviest rung on the ladder and the examiners\u2019 favourite \u2014 which is why we give it its own machine below.' },
  { kind: 'para', text: 'Listen for the zero rung in the wild and you will hear it everywhere speech becomes dependable: the doctor\u2019s "if you skip the dose, the infection returns", the app\u2019s "if the payment fails, the order cancels", the coach\u2019s "if we defend deep, we invite pressure". None of these speakers is predicting a single event; each is stating how the world runs. That is the zero rung\u2019s fingerprint \u2014 and it is also why the zero conditional sounds so confident. It never argues with reality; it reads the rulebook aloud. When your own writing needs that confidence \u2014 a science answer, a policy note, a match report\u2019s standing pattern \u2014 the zero rung is the register that carries it.' },
  { kind: 'figure', caption: 'The four rungs of the conditional ladder with their exact tense slots, from the zero rung\u2019s two present-simples to the third rung\u2019s three-piece past', svg: svgLadder },
  { kind: 'table', caption: 'The ladder\u2019s five pinned rows \u2014 the tense slots are the law', head: ['rung', 'if-clause', 'main clause', 'world', 'our own example'], rows: [
    ['zero', 'present simple', 'present simple', 'always true', 'If the bowler bowls a no-ball, the umpire signals it.'],
    ['first', 'present simple', 'will + bare', 'open future', 'If the train is late, we will miss the bus.'],
    ['second', 'past simple', 'would + bare', 'unreal now', 'If I had a season pass, I would go to every match.'],
    ['third', 'past perfect', 'would have + past participle', 'unreal then', 'If India had taken that catch, they would have won.'],
    ['mixed', 'past perfect', 'would + bare', 'past cause, present result', 'If I had slept properly, I would be fresh now.'],
  ] },
]

const b32Axis: Block[] = [
  { kind: 'heading', text: 'The distance axis' },
  { kind: 'para', text: 'Lay the four rungs on one line and the ladder\u2019s secret appears: the rungs are a DISTANCE scale. Zero sits at distance 0 \u2014 the sentence touches the real world directly. First sits at distance 1 \u2014 the world is real, the moment has not arrived yet. Second sits at distance 2 \u2014 the world you describe does not exist now. Third sits at distance 3 \u2014 the world you describe existed nowhere, not even as an option. The further you climb, the more grammar you pay: two present-simples at the base, three verb pieces at the top.' },
  { kind: 'para', text: 'The axis is also a diagnostic tool. When a conditional sentence feels wrong but you cannot name why, ask the world question first: which reality am I standing in? If the answer is "a standing law", you need the zero rung\u2019s two presents. If it is "a real plan", the first. If it is "a dream about now", the second. If it is "a re-run of yesterday", the third. Nine times out of ten, once the world is picked, the tenses pick themselves \u2014 the ladder\u2019s slots are just the world\u2019s price list.' },
  { kind: 'para', text: 'The second rung deserves its own honest word, because it is the rung Indian English leans on most. "If I had a crore, I would..." is not a confession of greed; it is the polite-tension rung, where dreams are given grammar so they can be shared without embarrassment. Advice works the same way: "If I were you, I would take the earlier metro" builds a parallel you, and the distance in the tenses is exactly what keeps the advice kind. The softness IS the grammar.' },
  { kind: 'figure', caption: 'The distance-from-reality axis: four worlds plotted at 0, 1, 2 and 3, with the grammar growing heavier as the distance grows', svg: svgDistance },
  { kind: 'para', text: 'Watch the axis earn its keep on one worked sentence. Take "If my brother lived in Pune, we would share the commute" and ask the world question: is this a law, a plan, a dream, or a re-run? The brother genuinely lives elsewhere \u2014 so the sentence stands at distance 2, an unreal now, and the past simple lived plus would share are simply the fare for that distance. Now take "If my brother visits in December, we will share the commute": the visit is genuinely possible \u2014 distance 1, first rung, will rides the main clause. Same brother, same commute, and the ONLY thing that changed is the speaker\u2019s belief about the world. That is the axis\u2019s whole lesson: change your belief, and the ladder changes your grammar for you.' },
  { kind: 'callout', tone: 'insight', title: 'The world question comes first', text: 'Do not start from tenses. Start from the world: law, plan, dream, or re-run. The tense slots are printed on each rung of the ladder \u2014 but you must pick the rung before the slots mean anything. Wrong world, right tenses is still a wrong sentence.' },
  { kind: 'list', items: ['Law (distance 0): is this sentence true every time it is said? \u2014 take the zero rung.', 'Plan (distance 1): do I believe this can still happen? \u2014 take the first rung, will rides the main clause.', 'Dream (distance 2): am I pricing a present that is not true? \u2014 take the second rung, past simple is a distance flag.', 'Re-run (distance 3): am I replaying a closed moment? \u2014 take the third rung, three verb pieces.'] },
  { kind: 'image', caption: 'A ladder resting against a tiled roof \u2014 every rung a different world, and the climb gets steeper as the distance from reality grows. The picture carries no words.', src: '/figures/english/eng-3-2-ladder-roof.webp', alt: 'A wooden ladder leaning against a tiled house roof under a monsoon cloud, its rungs evenly spaced up the climb' },
]

const b32Laws: Block[] = [
  { kind: 'heading', text: 'The were-law and the comma law' },
  { kind: 'para', text: 'Two small laws polish the ladder, and both are one-breath rules. First the WERE-LAW: on the second rung, the formal register uses were for every person \u2014 If I were, If you were, If he were, If she were, If it were, If we were, If they were. All seven persons take the same verb, because the past subjunctive never learned to conjugate. "If I were the coach, I would open with spin." In speech you will hear was constantly \u2014 "if she was here" \u2014 and nobody is wounded; but the exam hall, the editorial page and the formal letter pay were. The trick to keep it loaded: remember the phrase "If I were you", which nobody ever says with was.' },
  { kind: 'para', text: 'Then the COMMA LAW, which is really a word-order law wearing punctuation. If-clause first, comma: "If the pitch is dry, the spinners will feast." Main clause first, no comma: "The spinners will feast if the pitch is dry." The meaning is identical; the comma simply marks the seam where the sentence\u2019s opening half was borrowed from the condition. Examiners love this rule because it can be tested silently \u2014 the comma\u2019s presence or absence is the tell of which clause led.' },
  { kind: 'para', text: 'The contractions ride alongside. I\u2019d, you\u2019d, we\u2019d and they\u2019d all stand for would on rungs two and three, and they\u2019d would have is the third rung\u2019s full machine compressed: "If they\u2019d reviewed the plan, they\u2019d have caught the leak." Be careful with one lookalike: \u2019d can also stand for HAD in the if-clause ("if they\u2019d reviewed" = if they had reviewed). The position decides \u2014 inside the if-half, \u2019d usually means had; after the pronoun in the main half, it means would. Read the whole sentence before you expand anything.' },
  { kind: 'para', text: 'Practise the contractions the way the exam actually meets them \u2014 inside a sentence, under time. Take any third-conditional line and compress it aloud: "If we had reviewed the plan, we would have caught the leak" becomes "If we\u2019d reviewed the plan, we\u2019d have caught the leak" in one breath. Then reverse it: expand the compressed line slowly, naming which \u2019d is had and which is would as you go. Ten sentences a day, compressed and expanded, builds the ear faster than any rule recital \u2014 and the ear is what the exam hall actually uses when the clock is short. The \u2019d-scan (position decides the meaning) should feel like checking a mirror, not translating.' },
  { kind: 'figure', caption: 'The comma law as two branches: the if-clause leading buys a comma, the main clause leading buys none \u2014 the same sentence living both lives', svg: svgComma },
  { kind: 'para', text: 'A word on where these two laws earn marks. The comma law is the silent gatekeeper of every editing section: a sentence with the if-half leading and no comma reads breathless, and a sentence with the main half leading but a comma parked inside reads broken. Practise by listening \u2014 read the sentence aloud and hear the small pause where the condition hands over to the result; if that pause sits at the sentence\u2019s opening seam, the comma belongs there. The were-law\u2019s home is the transformation question: give the examiner "if she was" on a second-rung sentence and the register penalty lands instantly, because the were-law is the one place English still wears its subjunctive in public. Both laws cost ten seconds to check and save whole marks \u2014 the cheapest insurance on the ladder.' },
  { kind: 'callout', tone: 'definition', title: 'The two laws, stated once', text: 'Were-law: on the unreal-now rung the formal register uses were for all seven persons. Comma-law: if-clause first takes a comma; main clause first takes none. Both laws are silent in meaning and loud in the exam hall.' },
]

const b32Third: Block[] = [
  { kind: 'heading', text: 'The third rung\u2019s three pieces and the mixed ladder' },
  { kind: 'para', text: 'The third conditional is the ladder\u2019s engineering challenge, so build it like a machine. Piece one: had. Piece two: the past participle. Those two lock into the if-half\u2019s past perfect. Piece three: would have + past participle, the main half\u2019s unreal past. "If we had left at six, we would have caught the overnight bus." Two past participles, one had, one would have \u2014 and every piece earns its seat. The classic exam slip is dropping a piece: "If we had left, we would caught the bus" (would have went missing) or "If we left at six, we would have caught the bus" (the if-half lost its past perfect and slid to the second rung). Count the pieces before you submit anything.' },
  { kind: 'para', text: 'The third rung is also the REGRET register, and it carries a family of neighbours you will meet in the wild. Would have is the neutral re-run; should have prices a missed duty ("I should have revised the chapter"); could have prices a missed possibility ("we could have won"). None of them changes the past \u2014 that is the rung\u2019s honesty \u2014 but each one scores it differently. In IELTS and TOEFL speaking, a well-placed third conditional is a Band-gain move: it shows the examiner a speaker who can walk into an unreal past and come back with a complete sentence.' },
  { kind: 'para', text: 'And then the ladder does something the tidy four-rung chart hides: it mixes. The MIXED conditional joins a past cause to a present result \u2014 if + past perfect, would + bare: "If I had slept properly, I would be fresh now." The sleep was skipped last night (unreal then); the tiredness is sitting in the room right now (real consequence). British Council\u2019s own teaching pages name this register exactly: a past change with a result in the present. The mixed rung is not a fifth rung; it is rungs three and two shaking hands. When the exam asks for the result of a past cause LIVING NOW, reach for the mixed pair and say so out loud.' },
  { kind: 'para', text: 'The third rung\u2019s finest hour is COMMENTARY \u2014 the moment a match reporter re-runs the game\u2019s turning points. Listen to any post-match wrap and the would-have family arrives within a minute: "If the review had gone India\u2019s way, the innings would have taken a different shape." The reporter is not fantasising; the third conditional is the professional instrument for weighing what the scoreboard hides. The same register runs history essays ("if the monsoon had arrived on time, the fleet would have sailed"), accident reports ("if the guard had signalled, the crossing would have held"), and every exam question that begins with "what would have happened if". When you meet that phrase, your grammar tells the examiner you can hold two pasts in one sentence \u2014 the one that happened and the one you are visiting \u2014 without letting either collapse into the other.' },
  { kind: 'figure', caption: 'The third rung\u2019s three-piece machine with our own cricket re-run, and the honest note that only this rung pays three verb pieces', svg: svgMachine },
  { kind: 'para', text: 'Two neighbours of the if-family ride the same ladder and deserve their honest naming. UNLESS means "if... not" and keeps the rung it stands on: "Unless the train is early, we will miss the connection" is the first rung in disguise \u2014 present simple after unless, will in the main clause. PROVIDED THAT and AS LONG AS are the first rung\u2019s careful cousins \u2014 they add a condition on the condition: "You can break the lease provided that the landlord agrees in writing." None of these words changes the rung\u2019s slots; they only dress the if. Do not let a dressed-up if tempt you into tense changes \u2014 the ladder prices distance, not vocabulary.' },
  { kind: 'callout', tone: 'exam', title: 'The error-analysis favourite', text: 'Third-conditional questions grade exactly three slips: a missing had, a missing have, or a present simple trespassing in the if-half. And the mixed conditional \u2014 past perfect with would + bare \u2014 is the examiner\u2019s test of whether you know the past cause can still be paying rent in the present. Count the pieces; check the rent.' },
]

const b32Terms: Block = { kind: 'terms', items: [
  { term: 'conditional sentence', def: 'a two-half sentence: the if-clause states the condition, the main clause states the result \u2014 either half may lead.' },
  { term: 'the ladder', def: 'our name for the four conditional rungs, ordered by their distance from reality: zero, first, second, third.' },
  { term: 'the zero conditional', def: 'if + present simple, present simple \u2014 the register of laws, habits and standing rules; always true when said.' },
  { term: 'the first conditional', def: 'if + present simple, will + bare \u2014 the planner\u2019s open future; the will never trespasses into the if-half.' },
  { term: 'the second conditional', def: 'if + past simple, would + bare \u2014 an unreal NOW; the past tense signals distance, not past time.' },
  { term: 'the third conditional', def: 'if + past perfect, would have + past participle \u2014 an unreal THEN; three verb pieces, the ladder\u2019s heaviest rung.' },
  { term: 'subjunctive were', def: 'the formal second-rung were used for all seven persons \u2014 If I were, If she were \u2014 with was as the spoken informal.' },
  { term: 'the mixed conditional', def: 'if + past perfect with would + bare \u2014 a past cause paying rent in the present result.' },
  { term: 'main clause', def: 'the result half of a conditional; it may lead or follow, and its position decides the comma\u2019s fate.' },
  { term: 'unless', def: 'the dressed-up if \u2014 "if... not" \u2014 which keeps whatever rung it stands on: unless + present simple, will + bare is still the first rung.' },
  { term: 'provided that / as long as', def: 'the careful first-rung cousins \u2014 a condition on the condition; they change the dress, never the slots.' },
] }

const b32Formula: Block[] = [
  { kind: 'formula', name: 'The zero rung', latex: 'if + present\\ simple \\rightarrow present\\ simple', note: 'laws and habits \u2014 two present-simples, zero imagination.' },
  { kind: 'formula', name: 'The first rung', latex: 'if + present\\ simple \\rightarrow will + bare', note: 'the open future \u2014 the will stays in the main clause only.' },
  { kind: 'formula', name: 'The second rung', latex: 'if + past\\ simple \\rightarrow would + bare', note: 'unreal now \u2014 the past simple is a distance flag, not a time stamp.' },
  { kind: 'formula', name: 'The third rung', latex: 'if + past\\ perfect \\rightarrow would\\ have + pp', note: 'unreal then \u2014 three verb pieces; the mixed rung borrows this if-half with would + bare.' },
]

const b32Quiz: Block = { kind: 'quiz', title: 'The conditional ladder \u2014 five checks', items: [
  { q: 'Which rung owns this sentence: "If the metro is late, we will take an auto"?', options: ['the zero conditional \u2014 it states a law', 'the first conditional \u2014 an open future with will in the main clause', 'the second conditional \u2014 an unreal now', 'the third conditional \u2014 an unreal past'], answer: 1, explain: 'The if-half carries a present simple and the main half carries will + bare \u2014 the first rung\u2019s exact slots. The situation is a real, open future: the metro genuinely might be late. Zero would need two presents; second would need a past simple and would; third would need three verb pieces.' },
  { q: 'In "If she ___ the coach, the field would swarm with spinners", the formal register demands:', options: ['was \u2014 the past simple of is', 'is \u2014 the present of the unreal now', 'will be \u2014 the open future', 'were \u2014 the subjunctive were for all persons'], answer: 3, explain: 'The main clause\u2019s would prices an unreal now, so the if-half takes the second rung, and the formal were-law applies to all seven persons \u2014 If she were. Was is acceptable in speech, but the exam hall and the editorial page pay were. "If I were you" is the memory anchor.' },
  { q: 'Which sentence is the ladder\u2019s most famous trespasser?', options: ['If it will rain, the match will be abandoned.', 'If it rains, the match will be abandoned.', 'If it rained, the match would be abandoned.', 'If it had rained, the match would have been abandoned.'], answer: 0, explain: 'The first rung\u2019s iron rule keeps the future OUT of the if-half: the condition half takes present simple (if it rains) while will rides only the main clause. The other three sentences are \u2014 in order \u2014 the correct first, second and third rungs, each with its own slots intact.' },
  { q: '"If I had revised the chapter, I ___ the quiz cold." Complete it on the third rung:', options: ['would revise', 'will revise', 'would have revised', 'had revised'], answer: 2, explain: 'The if-half\u2019s past perfect (had revised) puts the sentence on the third rung, so the main clause must pay the full three-piece machine: would have + past participle \u2014 would have revised. Would alone would slide the result into the unreal now, which no longer matches the if-half\u2019s world.' },
  { q: 'The mixed conditional in "If I had slept properly, I would be fresh now" earns its name because:', options: ['it mixes the zero and first rungs\u2019 presents', 'it joins a past cause (unreal then) to a present result (living now)', 'it mixes tenses inside the if-clause', 'it mixes formal were with informal was'], answer: 1, explain: 'The if-half re-runs a finished past (the skipped sleep \u2014 unreal then) while the main clause prices a consequence standing in the room right now (would be fresh \u2014 unreal now). British Council\u2019s register names it exactly: a past change with a result in the present. Rungs three and two, shaking hands.' },
] }

const b32Ex: Block = { kind: 'exercises', title: 'The conditional ladder \u2014 fifteen questions', sets: [
  { level: 'L1', questions: [
    { q: 'Name the four rungs of the conditional ladder in climbing order, and give each one\u2019s world in three words.', solution: ['Sol. \u2014 The ladder climbs: zero, first, second, third.', 'Now, \u2014 zero lives in the world of "always true"; first in "open future".', 'Then, \u2014 second lives in "unreal now"; third in "unreal then".', 'So, \u2014 distance grows by one world per rung.', 'Hence, \u2014 the rung you stand on IS the distance you mean.'], answer: 'zero / first / second / third \u2014 always true, open future, unreal now, unreal then' },
    { q: 'Match each rung to its tense slots: (a) if + past perfect, (b) if + present simple, (c) if + past simple, and the main halves will + bare, present simple, would + bare.', solution: ['Sol. \u2014 The zero rung takes two present-simples \u2014 (b) with present simple.', 'Now, \u2014 the first rung takes if + present simple with will + bare.', 'Then, \u2014 the second takes if + past simple with would + bare; the third takes (a) with would have + pp.', 'So, \u2014 (b) serves both zero and first; (c) is the second; (a) is the third.', 'Hence, \u2014 the if-half\u2019s tense alone already tells you the floor.'], answer: 'zero/first: (b); second: (c); third: (a)' },
    { q: 'Which rung is this, and why: "If you press the red button, the alarm rings"?', solution: ['Sol. \u2014 Two present-simples: press... rings.', 'Now, \u2014 nothing is imagined; the button always rings.', 'Then, \u2014 that is the zero rung\u2019s always-true world.', 'So, \u2014 no will, no would, no distance at all.', 'Hence, \u2014 zero conditional, the register of laws.'], answer: 'the zero conditional \u2014 two present-simples, always true' },
  ] },
  { level: 'L2', questions: [
    { q: 'Sort these four sentences onto their rungs: (1) If we plant now, the terrace will bloom by March. (2) If we had planted in June, the terrace would have bloomed by winter. (3) If monsoon fails, the lake falls. (4) If we had a greenhouse, we would grow saffron.', solution: ['Sol. \u2014 Sentence (3) carries two present-simples \u2014 the zero rung.', 'Now, \u2014 sentence (1) carries if + present with will + bare \u2014 the first rung.', 'Then, \u2014 sentence (4) carries if + past simple with would + bare \u2014 the second rung, an unreal now.', 'So, \u2014 sentence (2) carries if + past perfect with would have + pp \u2014 the third rung, an unreal then.', 'Hence, \u2014 the four sentences walk the full ladder: 3 \u2192 1 \u2192 4 \u2192 2 as zero \u2192 first \u2192 second \u2192 third.'], answer: '(3) zero, (1) first, (4) second, (2) third',
      figures: [{ svg: eng3Svg(760, 280, 'A rung-matcher board sorting four sentences onto the four conditional rungs with connecting lines from sentence cards to their rung boxes', [
        eng3Box(10, 10, 740, 260, c31.paper, c31.teal, 12),
        eng3T(380, 38, 'THE RUNG-MATCHER \u2014 FOUR SENTENCES, FOUR RUNGS', 14, c31.tealInk, 'middle', '700'),
        eng3Box(40, 60, 300, 40, c31.white, c31.mid, 6), eng3T(190, 84, '(3) If monsoon fails, the lake falls.', 11, c31.ink),
        eng3Box(40, 110, 300, 40, c31.white, c31.mid, 6), eng3T(190, 134, '(1) If we plant now, ... will bloom.', 11, c31.ink),
        eng3Box(40, 160, 300, 40, c31.panel2, c31.amber, 6), eng3T(190, 184, '(4) If we had a greenhouse, ... would grow.', 11, c31.ink),
        eng3Box(40, 210, 300, 40, c31.panel2, c31.orange, 6), eng3T(190, 234, '(2) If we had planted in June, ... would have bloomed.', 10.5, c31.ink),
        eng3Box(430, 62, 130, 34, c31.panel, c31.mid, 6), eng3T(495, 84, 'ZERO', 12, c31.ink, 'middle', '700'),
        eng3Box(430, 112, 130, 34, c31.panel, c31.mid, 6), eng3T(495, 134, 'FIRST', 12, c31.ink, 'middle', '700'),
        eng3Box(430, 162, 130, 34, c31.panel2, c31.amber, 6), eng3T(495, 184, 'SECOND', 12, c31.ink, 'middle', '700'),
        eng3Box(430, 212, 130, 34, c31.panel2, c31.orange, 6), eng3T(495, 234, 'THIRD', 12, c31.ink, 'middle', '700'),
        eng3Line(340, 80, 430, 80, c31.mid, 2), eng3Line(340, 130, 430, 130, c31.mid, 2), eng3Line(340, 180, 430, 180, c31.amber, 2), eng3Line(340, 230, 430, 230, c31.orange, 2),
      ]), caption: 'The rung-matcher at work: the tense slots of each sentence decide its rung' }] },
    { q: 'Write the first-conditional version of: "If you heat the ghee too long, it will smoke" \u2014 then say which tense stays OUT of the if-half.', solution: ['Sol. \u2014 The sentence already IS first conditional: heat (present simple) + will smoke.', 'Now, \u2014 the rule under test: the future stays out of the if-half.', 'Then, \u2014 a trespasser would read "If the ghee will heat too long...", which the ladder forbids.', 'So, \u2014 will belongs to the main clause alone.', 'Hence, \u2014 the if-half keeps present simple even when the meaning is future.'], answer: 'already correct \u2014 will never enters the if-half' },
    { q: 'Give the zero-conditional line a cook would say about curdling, using two present-simples.', solution: ['Sol. \u2014 A law of the kitchen, not a plan: two presents.', 'Now, \u2014 "If the milk boils over, the paneer turns grainy."', 'Then, \u2014 or the classic: "If you stir too hard, the custard splits."', 'So, \u2014 both halves carry present simple; no will, no would.', 'Hence, \u2014 the zero rung speaks the standing rule.'], answer: 'e.g. If the milk boils over, the paneer turns grainy.' },
  ] },
  { level: 'L3', questions: [
    { q: 'Convert through the ladder: start with "If she studies, she clears the cutoff" (first rung) and rewrite it on the second rung, keeping the person and the exam.', solution: ['Sol. \u2014 The first rung\u2019s slots: studies (present) + will clear.', 'Now, \u2014 the second rung pulls both halves one room back: studied + would clear.', 'Then, \u2014 "If she studied harder, she would clear the cutoff."', 'So, \u2014 the meaning shifts from open future to unreal now \u2014 the speaker now believes she is NOT studying hard enough.', 'Hence, \u2014 the ladder\u2019s climb is also a change of belief, not just of tense.'], answer: 'If she studied harder, she would clear the cutoff.' },
    { q: 'Apply the were-law: rewrite "If he was the captain, he would declare at 400" in the formal register, and name the persons the were-law covers.', solution: ['Sol. \u2014 The second rung\u2019s were-law: were for ALL seven persons.', 'Now, \u2014 "If he were the captain, he would declare at 400."', 'Then, \u2014 the seven persons: I, you, he, she, it, we, they \u2014 every one takes were in the formal register.', 'So, \u2014 was remains the spoken informal; were wins the exam hall.', 'Hence, \u2014 anchor it with "If I were you", which nobody says with was.'], answer: 'If he were the captain... \u2014 were for all seven persons.',
      figures: [{ svg: eng3Svg(700, 240, 'The were-law panel listing all seven persons each taking were on the second conditional rung, with the informal was noted beside', [
        eng3Box(10, 10, 680, 220, c31.paper, c31.teal, 12),
        eng3T(350, 38, 'THE WERE-LAW \u2014 SEVEN PERSONS, ONE VERB', 14, c31.tealInk, 'middle', '700'),
        const7Persons(),
        eng3T(350, 202, 'formal register: were everywhere \u2014 was is the spoken informal', 11, c31.tealInk),
      ]), caption: 'The were-law\u2019s seven-person sweep \u2014 the subjunctive never conjugates' }] },
    { q: 'A friend writes: "If they\u2019d reviewed the plan, they\u2019d have caught the leak." Expand both contractions and name the rung.', solution: ['Sol. \u2014 Two \u2019d\u2019s, two different words.', 'Now, \u2014 in the if-half, \u2019d = had: "if they had reviewed the plan".', 'Then, \u2014 in the main half, \u2019d = would: "they would have caught the leak".', 'So, \u2014 had + reviewed builds the past perfect; would have + caught pays the three-piece machine.', 'Hence, \u2014 third rung whole \u2014 and position is what tells the two \u2019d\u2019s apart.'], answer: 'if they had reviewed... they would have caught... \u2014 the third rung' },
  ] },
  { level: 'L4', questions: [
    { q: 'Count the pieces: which of these are third-conditional legal? (a) If we had left at six, we would caught the bus. (b) If we had left at six, we would have caught the bus. (c) If we left at six, we would have caught the bus.', solution: ['Sol. \u2014 The third rung demands three pieces: had + pp, would + have + pp.', 'Now, \u2014 (a) drops the have: "would caught" is missing a piece \u2014 illegal.', 'Then, \u2014 (b) carries every piece \u2014 legal.', 'So, \u2014 (c) lets the if-half slide to past simple \u2014 the second rung\u2019s slot under the third\u2019s main half, a mixed illegal.', 'Hence, \u2014 only (b) stands; count had, have, and the if-half\u2019s depth every time.'], answer: 'only (b) is legal \u2014 (a) loses have, (c) loses the past perfect' },
    { q: 'Rewrite on the third rung with a regret register: "I did not revise, so I lost the one-mark question." Use should have in the main clause.', solution: ['Sol. \u2014 Regret prices a missed duty: should have + pp.', 'Now, \u2014 the if-half still pays the past perfect: "If I had revised the chapter...".', 'Then, \u2014 "...I should not have lost the one-mark question."', 'So, \u2014 should have scores the past; it does not change it.', 'Hence, \u2014 the third rung with should have is the exam hall\u2019s honest sigh.'], answer: 'If I had revised the chapter, I should not have lost the one-mark question.' },
  ] },
  { level: 'L5', questions: [
    { q: 'The mixed ladder: convert "I skipped breakfast, so I am hungry now" into a mixed conditional, and say which two rungs shake hands.', solution: ['Sol. \u2014 A past cause paying rent in a present result.', 'Now, \u2014 the if-half takes the third rung\u2019s past perfect: "If I had skipped...".', 'Then, \u2014 the main half takes the second rung\u2019s would + bare: "I would not be hungry now."', 'So, \u2014 "If I had not skipped breakfast, I would not be hungry now."', 'Hence, \u2014 rungs three and two shake hands: past perfect up, would + bare down.'],
      answer: 'If I had not skipped breakfast, I would not be hungry now.',
      figures: [{ svg: eng3Svg(740, 260, 'A mixed-conditional timeline showing the past cause node on the left with a dashed unreal-branch and the present result node on the right, connected by a long arrow', [
        eng3Box(10, 10, 720, 240, c31.paper, c31.teal, 12),
        eng3T(370, 38, 'THE MIXED LADDER \u2014 PAST CAUSE, LIVING RESULT', 14, c31.tealInk, 'middle', '700'),
        eng3Line(80, 170, 660, 170, c31.ink, 2),
        eng3Dot(180, 170, 10, c31.orange), eng3T(180, 150, 'the skipped breakfast', 11.5, c31.ink), eng3T(180, 196, 'unreal then \u2014 had not skipped', 10.5, c31.orange),
        eng3Dot(540, 170, 10, c31.amber), eng3T(540, 150, 'the hunger, now', 11.5, c31.ink), eng3T(540, 196, 'living result \u2014 would not be hungry', 10.5, c31.amber),
        eng3Line(180, 170, 540, 170, c31.amber, 2),
        eng3T(370, 92, 'if + past perfect', 12, c31.orange, 'middle', '700'), eng3T(370, 112, 'would + bare', 12, c31.amber, 'middle', '700'),
        eng3T(370, 232, 'rungs three and two shaking hands \u2014 the past cause\u2019s rent is due now', 11, c31.tealInk),
      ]), caption: 'The mixed conditional\u2019s timeline: the unreal past still paying rent in the present' }] },
    { q: 'An IELTS candidate writes: "If the government will invest in metro lines, the city would breathe." Find BOTH ladder errors and rewrite.', solution: ['Sol. \u2014 Two errors, two rungs crossed.', 'Now, \u2014 error one: will trespasses into the if-half; the if-half must carry present simple \u2014 invest.', 'Then, \u2014 error two: the halves disagree \u2014 will prices an open future while would prices an unreal now.', 'So, \u2014 pick one rung: first = "If the government invests..., the city will breathe."; second = "If the government invested..., the city would breathe."', 'Hence, \u2014 one rung per sentence; the halves must live in the same world.'], answer: 'will \u2192 invests (if-half); will/would must agree on one rung' },
  ] },
  { level: 'L6', questions: [
    { q: 'The essay: "The ladder as an honesty machine." Defend the claim that conditional grammar encodes a speaker\u2019s beliefs about reality \u2014 using the world question, the were-law\u2019s politeness and the mixed rung\u2019s living result \u2014 and close by naming what the four rungs together let a speaker do.', solution: ['Thesis \u2014 the ladder is not four arbitrary patterns; it is a graded map of what the speaker believes is possible.', 'Ground one \u2014 the world question: pick the world (law, plan, dream, re-run) and the tenses follow; the grammar is downstream of belief.', 'Ground two \u2014 the were-law: "If I were you" builds a parallel person precisely so advice can land without violence \u2014 distance IS politeness.', 'Ground three \u2014 the mixed rung: a past cause still paying rent in the present shows grammar tracking consequences across time, not just states.', 'Synthesis \u2014 the rungs price belief: zero states the world, first plans it, second dreams it, third re-runs it \u2014 and the mixed rung shows the pricing runs across time, not just across worlds.', 'Objection answered \u2014 one might say the rungs are mere patterns to memorise; but the were-law proves the opposite: English keeps a special form alive precisely because distance-from-real deserves its own signal, and no pure pattern-memory explains why.', 'The close \u2014 together, the four rungs let a speaker say not just WHAT will happen but HOW FAR the saying is from the happening \u2014 an honesty machine with four gears.'], answer: 'the ladder grades belief: laws, plans, dreams, re-runs \u2014 distance made visible in tense' },
    { q: 'Build a four-line dialogue at a railway enquiry counter \u2014 one sentence per rung \u2014 where the clerk and the passenger move down the ladder from law to re-run, and label each rung.', solution: ['Sol. \u2014 The counter is the ladder\u2019s natural stage.', 'Line one (zero) \u2014 clerk: "If the signal turns red, the train halts." (the law).', 'Line two (first) \u2014 passenger: "If the 6:10 runs late, I will miss the connection." (the plan).', 'Line three (second) \u2014 passenger: "If I had a faster train, I would reach by nine." (the dream).', 'Line four (third) \u2014 passenger, leaving: "If I had booked the express, I would have slept in Pune tonight." (the re-run).', 'Hence, \u2014 four rungs, one counter, and every sentence\u2019s distance from reality priced in its tenses.'], answer: 'zero \u2192 first \u2192 second \u2192 third across one counter conversation' },
  ] },
] }

const b32Close: Block[] = [
  { kind: 'para', text: 'The ladder is owned when you can hear the distance in a sentence before you can name the tenses. "If monsoon fails, the lake falls" sits flat on the ground; "If we plant now, the terrace will bloom by March" leans forward into a real spring; "If we had a greenhouse..." drifts off the ground entirely; "If we had planted in June..." looks back through a window that will not open. Four sentences, four worlds, and the tense slots were never the point \u2014 they were the fare.' },
  { kind: 'para', text: 'One honest habit to carry out of this lesson: when a conditional feels wrong, ask the world question before the tense question. Which reality am I standing in \u2014 law, plan, dream, or re-run? The answer picks the rung, the rung prints its slots, and the sentence builds itself. The tenses are never arbitrary on this ladder; they are the exact price of the distance you chose.' },
  { kind: 'para', text: 'Chapter 3\u2019s next room moves the distance into somebody else\u2019s mouth. When you report what another person said, the tense grid steps BACK one room \u2014 present becomes past, will becomes would, today becomes that day \u2014 and at the end of every reported sentence sits a small echo, the question tag, asking the listener to confirm the room. The shift and the tag are 3.3\u2019s two machines; the ladder you just climbed is what makes the shift feel natural rather than strange.' },
  { kind: 'para', text: 'And the exam-day workflow, assembled from everything this lesson built. Read the conditional question and ask the world question in the margin \u2014 law, plan, dream, re-run \u2014 one word, two seconds. Print the rung\u2019s slots from memory (two presents, present-plus-will, past-plus-would, three pieces). Build the sentence, then run the two silent checks: the comma law\u2019s tell and the \u2019d-scan on any contraction. For error-spotting questions, run the same loop in reverse \u2014 count the pieces, check the if-half\u2019s depth, and refuse every future tense that tried to climb into a condition. Twenty seconds of discipline, and the ladder hands you marks that look like luck to everyone who never met the machine \u2014 which is exactly how a craft this quiet is supposed to work.' },
]

function const7Persons(): string {
  const persons: Array<[string, number, number]> = [
    ['I', 80, 70], ['you', 210, 70], ['he', 340, 70], ['she', 470, 70], ['it', 600, 70], ['we', 270, 130], ['they', 430, 130],
  ]
  return persons.map(([pr, x, y]) => eng3Box(x - 52, y - 18, 104, 34, c31.white, c31.mid, 6) + eng3T(x, y + 3, `If ${pr} were`, 11.5, c31.ink)).join('')
}

export const lessonEng302: Lesson = {
  id: 'eng-conditional-ladder',
  number: '3.2',
  title: 'The Conditional Ladder',
  concepts: ['conditional sentences', 'the four rungs', 'distance from reality', 'the were-law', 'the comma law', 'the three-piece third', 'the mixed conditional', 'the world question'],
  objectives: [
    'Name the four rungs of the conditional ladder with their exact tense slots and worlds',
    'Pick the rung by asking the world question before the tense question',
    'Apply the were-law to all seven persons on the unreal-now rung in the formal register',
    'Place commas by word order: if-clause first takes the comma, main clause first takes none',
    'Build third-conditional sentences by counting all three verb pieces',
    'Recognise and build the mixed conditional \u2014 a past cause paying rent in the present',
  ],
  sources: ['murphy-egu-5e', 'swan-peu', 'cefr-coe-table3', 'bc-conditionals-third-mixed'],
  prerequisites: ['eng-modals-register'],
  blocks: [...b32Open, ...b32Rungs, ...b32Axis, ...b32Laws, ...b32Third, b32Terms, ...b32Formula, b32Quiz, b32Ex, ...b32Close],
}

/* F1 — the backshift staircase: three steps, eight cells landing */
const svgStaircase = eng3Svg(740, 320, 'The backshift staircase with three steps, present at the top, past in the middle and past perfect at the bottom, and the eight backshift cells arriving as labelled arrows onto the correct step', [
  eng3Box(10, 10, 720, 300, c31.paper, c31.teal, 12),
  eng3T(370, 40, 'THE BACKSHIFT STAIRCASE \u2014 EIGHT CELLS, THREE STEPS', 14, c31.tealInk, 'middle', '700'),
  eng3Box(60, 60, 200, 44, c31.white, c31.mid, 6), eng3T(160, 86, 'present \u2014 the top step', 12.5, c31.ink, 'middle', '700'),
  eng3Box(280, 128, 200, 44, c31.white, c31.amber, 6), eng3T(380, 154, 'past \u2014 the middle step', 12.5, c31.ink, 'middle', '700'),
  eng3Box(500, 196, 200, 44, c31.white, c31.orange, 6), eng3T(600, 222, 'past perfect \u2014 the floor', 12.5, c31.ink, 'middle', '700'),
  eng3Line(260, 82, 280, 146, c31.mid), eng3Line(480, 150, 500, 214, c31.amber),
  eng3T(160, 122, 'present simple \u2192 past simple', 10.5, c31.tealInk),
  eng3T(160, 136, 'present continuous \u2192 past continuous', 10.5, c31.tealInk),
  eng3T(380, 190, 'past simple \u2192 past perfect', 10.5, c31.amber),
  eng3T(380, 204, 'present perfect \u2192 past perfect', 10.5, c31.amber),
  eng3T(600, 258, 'will \u2192 would;  can \u2192 could', 10.5, c31.orange),
  eng3T(600, 272, 'may \u2192 might;  must \u2192 had to', 10.5, c31.orange),
  eng3T(370, 296, 'the honest collision: past simple AND present perfect both land on the floor', 11, c31.tealInk),
])

/* F2 — the six deictic shifts */
const svgShiftMap = eng3Svg(740, 260, 'The six time-and-place shifts as arrow pairs between a left column of near words and a right column of distant words', [
  eng3Box(10, 10, 720, 240, c31.paper, c31.teal, 12),
  eng3T(370, 40, 'THE SIX SHIFTS \u2014 NEAR WORDS GO DISTANT', 14, c31.tealInk, 'middle', '700'),
  eng3T(180, 72, 'NEAR (the original room)', 12, c31.ink, 'middle', '700'),
  eng3T(560, 72, 'DISTANT (the reporting room)', 12, c31.ink, 'middle', '700'),
  const6Shifts(),
  eng3T(370, 238, 'the reporter stands one room away \u2014 every near word walks the same direction', 11, c31.tealInk),
])
function const6Shifts(): string {
  const rows: Array<[string, string, number]> = [
    ['now', 'then', 92], ['today', 'that day', 116], ['here', 'there', 140],
    ['this', 'that', 164], ['tomorrow', 'the next day', 188], ['yesterday', 'the day before', 212],
  ]
  return rows.map(([a, b, y]) =>
    eng3Box(90, y - 14, 120, 26, c31.white, c31.mid, 6) + eng3T(150, y + 4, a, 12, c31.ink)
      + eng3Line(210, y, 430, y, c31.amber, 2) + eng3Line(430, y - 4, 442, y, c31.amber, 2) + eng3Line(430, y + 4, 442, y, c31.amber, 2)
      + eng3Box(450, y - 14, 160, 26, c31.panel, c31.amber, 6) + eng3T(530, y + 4, b, 12, c31.ink)).join('')
}

/* F3 — the polarity seesaw */
const svgSeesaw = eng3Svg(700, 280, 'The polarity seesaw with two beams: a positive statement tips to a negative tag and a negative statement tips to a positive tag, with the three tag laws listed beside', [
  eng3Box(10, 10, 680, 260, c31.paper, c31.teal, 12),
  eng3T(350, 40, 'THE POLARITY SEESAW \u2014 THE TAG ALWAYS TIPS', 14, c31.tealInk, 'middle', '700'),
  eng3Line(150, 120, 330, 120, c31.mid, 2.5), eng3Dot(240, 132, 6, c31.mid),
  eng3Box(60, 80, 120, 30, c31.white, c31.mid, 6), eng3T(120, 100, 'You are ready', 11, c31.ink),
  eng3Box(280, 80, 120, 30, c31.panel, c31.amber, 6), eng3T(340, 100, 'aren\u2019t you?', 11, c31.ink),
  eng3T(240, 66, '+ statement \u2192 \u2212 tag', 11.5, c31.ink, 'middle', '700'),
  eng3Line(370, 190, 550, 190, c31.amber, 2.5), eng3Dot(460, 202, 6, c31.amber),
  eng3Box(280, 216, 120, 30, c31.white, c31.amber, 6), eng3T(340, 236, 'You aren\u2019t late', 11, c31.ink),
  eng3Box(490, 216, 120, 30, c31.panel, c31.mid, 6), eng3T(550, 236, 'are you?', 11, c31.ink),
  eng3T(460, 176, '\u2212 statement \u2192 + tag', 11.5, c31.ink, 'middle', '700'),
  const3Laws(),
])
function const3Laws(): string {
  const laws: Array<[string, number]> = [
    ['1. polarity flips', 74], ['2. copy the auxiliary (or do/does/did)', 92], ['3. pronoun matches the subject', 110],
  ]
  return eng3Box(470, 56, 200, 60, c31.panel, c31.mid, 6) + laws.map(([s, y]) => eng3T(478, y, s, 10, c31.ink, 'start')).join('')
}

/* F4 — the four specials panel */
const svgSpecials = eng3Svg(720, 260, 'The four tag specials as four boxes with their triggers and fixed echoes', [
  eng3Box(10, 10, 700, 240, c31.paper, c31.teal, 12),
  eng3T(360, 40, 'THE FOUR SPECIALS \u2014 WHERE THE LAWS BEND', 14, c31.tealInk, 'middle', '700'),
  const4Specials(),
  eng3T(360, 238, 'memorise the four as a family \u2014 they are the tag system\u2019s only honest exceptions', 11, c31.tealInk),
])
function const4Specials(): string {
  const cards: Array<[string, string, string, number, number, string]> = [
    ['I am on the list,', 'aren\u2019t I?', 'am never becomes isn\u2019t in a tag', 40, 70, c31.mid],
    ['Let\u2019s take the metro,', 'shall we?', 'the suggestion\u2019s built-in echo', 370, 70, c31.mid],
    ['Open the window,', 'will you?', 'the polite demand\u2019s check', 40, 150, c31.amber],
    ['Nobody called,', 'did they?', 'nobody rides they \u2014 positive tag', 370, 150, c31.orange],
  ]
  return cards.map(([a, b, n, x, y, ring]) =>
    eng3Box(x, y, 290, 62, c31.white, ring, 8) + eng3T(x + 145, y + 22, a + ' ' + b, 12, c31.ink, 'middle', '700') + eng3T(x + 145, y + 44, n, 9.5, c31.tealInk)).join('')
}

/* ---------------- the lesson body ---------------- */
const b33Open: Block[] = [
  { kind: 'para', text: 'Speech does not stay where it was said. A sentence your friend utters at the gate \u2014 "I am taking the early train" \u2014 travels to your family over dinner, to your teacher in a note, to the office in a message. English has a machine for carrying another person\u2019s words to a new room, and the machine does two things at once: it steps the tense grid BACK one room (the reported speech shift), and it ends the carry with a small echo that asks the listener to confirm the room (the question tag). This lesson owns both machines, because in real conversation they almost never travel apart.' },
  { kind: 'para', text: 'The shift is ch.2\u2019s tense grid working in reverse gear. You already own the grid \u2014 twelve cells, four aspects, the two-time trick. Reported speech asks one question of that grid: if the moment of speaking has moved into the past, what does each cell become? Present becomes past; past becomes past perfect; will becomes would; can becomes could. Nothing new is invented \u2014 the grid simply walks one step down its own staircase. That is why the shift feels mysterious only to learners who never owned the grid; you did, so this is a homecoming.' },
  { kind: 'para', text: 'One register distinction frames the whole lesson before the machinery starts. DIRECT speech quotes the original words inside their marks \u2014 She said, \u201cI am taking the early train\u201d \u2014 and preserves everything: tense, pronouns, anchors, even the speaker\u2019s hesitations. REPORTED speech carries the MEANING into the reporter\u2019s own sentence and pays the shift. Neither is more correct; they are different instruments. The court record wants direct; the dinner-table retelling wants reported. The exam\u2019s transformation section is simply the bridge between the two instruments \u2014 and this lesson builds that bridge plank by plank.' },
  { kind: 'para', text: 'The tag is the listener\u2019s half of the machine. "You are coming, aren\u2019t you?" is one sentence wearing two faces: a statement that declares, and a two-word echo that asks the listener to nod. The echo obeys three small laws \u2014 polarity flips, the auxiliary is copied, the pronoun matches \u2014 and it bends in exactly four honest places. By the end of this lesson you will build tags that never stumble, and you will recognise the one habit this chapter\u2019s home learners carry that the laws do not sanction: the universal isn\u2019t-it.' },
]

const b33Stair: Block[] = [
  { kind: 'heading', text: 'The backshift staircase' },
  { kind: 'para', text: 'Here is the shift\u2019s whole engine. When the reporting verb sits in the past \u2014 she said, he asked, they told us \u2014 every tense inside the carried words steps DOWN one floor of the staircase. Present simple lands on past simple: "I am tired" becomes "She said she was tired". Present continuous lands on past continuous: "We are waiting" becomes "They said they were waiting". Will becomes would, can becomes could, may becomes might, must becomes had to. Eight cells in all, and every one of them is a cell you already own from ch.2 \u2014 the shift introduces no new tense, it only re-floors the ones you know.' },
  { kind: 'para', text: 'The staircase\u2019s honest collision needs saying out loud. Past simple AND present perfect both land on the same floor \u2014 past perfect. "I called yesterday" and "I have already called" both report as "She said she had called." The distinction the two tenses carried in the direct room (the finished-time difference you drilled in ch.2) is erased by the shift\u2019s one-step descent. Professional reporters live with this: if the time genuinely matters, they add it back with words \u2014 "she said she had called the previous day" \u2014 not with tense heroics. Know the collision; refuse to pretend the shift preserves what it does not.' },
  { kind: 'para', text: 'Three moments legitimately refuse to shift, and naming them keeps the machine honest. First, universal truths: "The teacher said the Ganga rises in the Himalayas" keeps the present simple because the river has not moved. Second, a present-tense reporter: "She says she is tired" shifts nothing because the room never changed \u2014 the reporting verb is still in the now. Third, modals with no further past: would, should, might and ought to are already the staircase\u2019s lower floors; there is nowhere below to step. Everything else descends \u2014 and the descent is not a correction of the speaker, it is the grammar of distance, the same distance the conditional ladder priced in 3.2.' },
  { kind: 'para', text: 'Newsrooms are the staircase\u2019s professional tenants, and reading them is free practice. A press note that said "the board will meet on Thursday" becomes, in the evening\u2019s report, "the board said it would meet on Thursday" \u2014 will descended to would, and the named day survived because named days resist the walk. Announcements, match briefings and exam notifications all carry this register; when you read them, trace each quoted clause\u2019s descent and you are drilling the eight cells without a worksheet. The habit costs nothing and it keeps the staircase warm between study sessions.' },
  { kind: 'para', text: 'The reporting verbs themselves deserve a short census, because choosing them well is half the carry\u2019s craft. SAY is the neutral workhorse (she said she was tired); TELL needs its listener attached (she told ME she was tired \u2014 never \u201cshe told she was tired\u201d); ASK carries questions and requests (he asked whether the gate was open); WARN, PROMISE, SUGGEST and EXPLAIN each colour the carry with the speaker\u2019s intent, and the exam\u2019s transformation section rewards the exact choice. One small law rides along: tell takes the listener, say does not \u2014 the fastest correction in Indian English\u2019s exam hall, where \u201cshe told to me\u201d appears with affectionate regularity and leaves without one.' },
  { kind: 'figure', caption: 'The backshift staircase with its eight cells landing \u2014 and the one honest collision where two source floors share the bottom step', svg: svgStaircase },
  { kind: 'table', caption: 'The eight pinned cells of the backshift grid', head: ['direct room', 'reported room', 'our own carry'], rows: [
    ['present simple', 'past simple', 'I am tired \u2192 she said she was tired'],
    ['past simple', 'past perfect', 'I called yesterday \u2192 she said she had called'],
    ['present continuous', 'past continuous', 'we are waiting \u2192 they said they were waiting'],
    ['present perfect', 'past perfect', 'I have finished \u2192 she said she had finished'],
    ['will', 'would', 'the train will halt \u2192 he said the train would halt'],
    ['can', 'could', 'I can swim \u2192 she said she could swim'],
    ['may', 'might', 'it may rain \u2192 they said it might rain'],
    ['must', 'had to', 'you must sign \u2192 the clerk said I had to sign'],
  ] },
]

const b33Shifts: Block[] = [
  { kind: 'heading', text: 'The time-place shifts and the vantage' },
  { kind: 'para', text: 'The tenses are not the only words that walk down the staircase. The little room-anchors \u2014 now, here, this, today, tomorrow, yesterday \u2014 all point at the ORIGINAL room, and when the sentence moves to the reporting room, its anchors must point there instead. Now becomes then; today becomes that day; here becomes there; this becomes that; tomorrow becomes the next day; yesterday becomes the day before. Six shifts, one direction: near words go distant. The pattern is not six rules to memorise but one law repeated \u2014 the reporter stands one room away, and every near word walks with the sentence.' },
  { kind: 'para', text: 'The pronouns walk the same direction, but they walk by VANTAGE, not by table. "I am tired" reported by me about my sister becomes "She said she was tired" \u2014 the I became she because the person holding the tiredness changed vantage. Reported by me about myself, it stays first person: "I said I was tired." Reported by her about me, the I lands as he or you depending on who listens. There is no table to memorise; there is a question to ask at every pronoun: WHO is speaking NOW, and to WHOM? The vantage law answers every case \u2014 which is why this lesson teaches the question and not the cases.' },
  { kind: 'para', text: 'Put the three machines together and a full carry reads like a small translation into the past\u2019s dialect. Direct: "I will show you my project here tomorrow," Meena said. Reported: "Meena said she would show us her project there the next day." will stepped to would; I stepped to she by vantage; you became us because the listeners moved into the sentence; here became there; tomorrow became the next day. Five shifts, one sentence, and none of them optional \u2014 a carry that leaves even one anchor in the original room reads as direct speech wearing a fake moustache, and examiners spot fake moustaches instantly.' },
  { kind: 'para', text: 'One practice habit ties the six shifts together: the ANCHOR AUDIT. After writing any reported sentence, point at every small pointer word \u2014 now, here, this, that, today, tomorrow, yesterday, these \u2014 and ask which room it currently faces. If it still faces the original room, walk it: now to then, here to there, this to that, today to that day, tomorrow to the next day, yesterday to the day before. The audit takes ten seconds and it catches the single most common carry-error in real writing \u2014 the half-shifted sentence, where the tenses walked but the anchors stayed home. The exam hunts half-shifts; the audit retires them.' },
  { kind: 'figure', caption: 'The six shifts as arrows walking one direction \u2014 near words to distant words, the reporter\u2019s room deciding every landing', svg: svgShiftMap },
  { kind: 'callout', tone: 'insight', title: 'The vantage question replaces the pronoun table', text: 'At every pronoun in a reported sentence, ask: who is speaking now, and to whom? The answer re-seats the pronoun automatically. No table survives contact with a real conversation; the question does.' },
  { kind: 'image', caption: 'The office relay \u2014 one colleague speaks, another carries the words to a third: the shift\u2019s three rooms made visible. The picture carries no words.', src: '/figures/english/eng-3-3-message-relay.webp', alt: 'One colleague speaking on a phone while another carries a printed note across an office desk toward a listening teammate' },
]

const b33Tags: Block[] = [
  { kind: 'heading', text: 'The question tag\u2019s three laws' },
  { kind: 'para', text: 'Now the echo. A question tag is a two-word engine bolted to the end of a statement, and it runs on three laws. LAW ONE, the polarity flips: a positive statement takes a negative tag and a negative statement takes a positive tag \u2014 "You are ready, aren\u2019t you?" against "You aren\u2019t late, are you?" The seesaw never rests level; the tag exists to test the opposite of what was declared. LAW TWO, copy the auxiliary: the tag uses the statement\u2019s own auxiliary \u2014 are takes aren\u2019t, can takes can\u2019t, will takes won\u2019t, have takes haven\u2019t \u2014 and if the statement has no auxiliary at all, do, does or did steps in: "She plays well, doesn\u2019t she?" "They went home, didn\u2019t they?" LAW THREE, the pronoun matches the subject, always lowered to its pronoun form: "Meena plays" becomes doesn\u2019t SHE; "the train halts" becomes doesn\u2019t IT.' },
  { kind: 'para', text: 'Twelve worked tags pin the laws, and they deserve reading as a family because together they cover every auxiliary you will meet. Six positive statements tipping negative: You are ready, aren\u2019t you? \u2014 She plays well, doesn\u2019t she? \u2014 They went home, didn\u2019t they? \u2014 He can swim, can\u2019t he? \u2014 It will rain, won\u2019t it? \u2014 We have finished, haven\u2019t we? Six negative statements tipping positive: You aren\u2019t late, are you? \u2014 She doesn\u2019t know, does she? \u2014 They didn\u2019t call, did they? \u2014 He can\u2019t drive, can he? \u2014 plus the two specials the next section owns: I am on the list, aren\u2019t I? and Nobody called, did they? Read them aloud; the rhythm of the flip is the fastest way to own it.' },
  { kind: 'para', text: 'Why does English bolt this echo onto sentences at all? Because a tag converts a declaration into an invitation. "The report is ready" informs; "The report is ready, isn\u2019t it?" hands the listener the pen \u2014 confirm, correct, or add. Tags are the conversational handshake: in the office, on the train, in the exam\u2019s speaking test, the speaker who tags correctly sounds collaborative rather than bossy. The grammar is tiny \u2014 two words \u2014 but the social engineering inside it is enormous, which is why examiners drill it and why fluency examiners listen for it specifically.' },
  { kind: 'para', text: 'Intonation is the tag\u2019s secret third law, and it is worth a paragraph even though no exam prints it. A tag spoken with a FALLING tone \u2014 "You are ready, aren\u2019t you?" with the voice dropping \u2014 expects agreement; it is a confirmation dressed as a question. The same two words with a RISING tone genuinely ask; the speaker does not know the answer. Read the twelve worked tags both ways aloud and you will hear two different sentences wearing one spelling. In the speaking test, choosing the right tune for the right purpose \u2014 falling when you expect the nod, rising when you truly ask \u2014 is the fluency examiner\u2019s quiet tell of a speaker who owns the machine, not just its grammar.' },
  { kind: 'para', text: 'The do-support law also has a rhythm you can feel. Say the bare-verb statements aloud with their tags \u2014 \u201cShe plays well, doesn\u2019t she?\u201d, \u201cThey went home, didn\u2019t they?\u201d, \u201cYou take the metro, don\u2019t you?\u201d \u2014 and the do/does/did arrives half a beat before you think about it, because the English ear expects ONE auxiliary per clause: if the statement owned none, the tag must rent one, and rent is paid in tense. Does for the present-she, do for the present-you, did for any past. The rented auxiliary is the tag\u2019s only borrowed part; everything else \u2014 polarity, pronoun \u2014 is copied from the statement\u2019s own furniture.' },
  { kind: 'figure', caption: 'The polarity seesaw with the three tag laws \u2014 positive tips negative, negative tips positive, and the auxiliary always rides along', svg: svgSeesaw },
  { kind: 'table', caption: 'The twelve worked tags \u2014 the polarity engine\u2019s full family', head: ['statement', 'polarity', 'tag', 'the law at work'], rows: [
    ['You are ready', '+', 'aren\u2019t you?', 'copy are, flip, match you'],
    ['She plays well', '+', 'doesn\u2019t she?', 'no auxiliary \u2192 does steps in'],
    ['They went home', '+', 'didn\u2019t they?', 'no auxiliary \u2192 did steps in'],
    ['He can swim', '+', 'can\u2019t he?', 'copy can, flip'],
    ['It will rain', '+', 'won\u2019t it?', 'copy will, flip (will\u2019s negative is won\u2019t)'],
    ['We have finished', '+', 'haven\u2019t we?', 'copy have, flip'],
    ['You aren\u2019t late', '\u2212', 'are you?', 'negative statement, positive tag'],
    ['She doesn\u2019t know', '\u2212', 'does she?', 'flip back to positive'],
    ['They didn\u2019t call', '\u2212', 'did they?', 'flip; did returns alone'],
    ['He can\u2019t drive', '\u2212', 'can he?', 'flip; can returns alone'],
    ['I am on the list', '+', 'aren\u2019t I?', 'the am-special (never isn\u2019t)'],
    ['Nobody called', '+ form', 'did they?', 'nobody rides they + positive tag'],
  ] },
]

const b33Specials: Block[] = [
  { kind: 'heading', text: 'The four specials and the universal-tag habit' },
  { kind: 'para', text: 'The three laws bend in exactly four places, and each bend has a story. SPECIAL ONE: "I am on the list" takes "aren\u2019t I?" \u2014 never "isn\u2019t I", which no English speaker has ever said with a straight face; am simply has no natural negative contraction that fits the tag slot, and aren\u2019t was elected centuries ago and never stood down. SPECIAL TWO: "Let\u2019s take the metro" takes "shall we?" \u2014 the suggestion already carries its we, and shall is the old agreeable auxiliary that still works for a living in exactly this one sentence pattern. SPECIAL THREE: the imperative takes "will you?" (or won\u2019t you for emphasis) \u2014 "Open the window, will you?" \u2014 because a command politely checks the listener\u2019s willingness. SPECIAL FOUR: nobody, everybody, someone and their family ride they as their tag pronoun, and a semantically-negative subject with a positive FORM ("Nobody called") takes the POSITIVE tag: "Nobody called, did they?" \u2014 the form\u2019s polarity drives the engine, the meaning sits quietly in the pronoun.' },
  { kind: 'para', text: 'And now the affectionate census. Indian English carries a beloved habit: "isn\u2019t it?" as THE universal tag, bolted onto every statement regardless of its auxiliary \u2014 "You are coming, isn\u2019t it?", "She plays well, isn\u2019t it?", "They went home, isn\u2019t it?" The habit is democratic to a fault: every statement gets the same echo. The laws above are kinder to the listener: the auxiliary-copy law lets the tag echo the statement\u2019s own engine, which is why "You are coming, aren\u2019t you?" confirms more precisely and "They went home, didn\u2019t they?" sounds effortlessly native. Nobody is mocked here \u2014 the universal tag is a system, just not THIS system. Drill the twelve tags aloud for a week and the per-auxiliary echo starts arriving before you think about it; that is the whole method.' },
  { kind: 'para', text: 'The tag also closes this chapter\u2019s arc with the shift, because reported questions are where the two machines meet. A reported yes/no question drops into statement order and, in speech, often lands with a tag: "He asked if the report was ready" on paper; "He asked if the report was ready, didn\u2019t he?" in the corridor \u2014 the tag now reporting the ASKER\u2019S confidence, not the statement\u2019s content. And a reported wh-question never keeps the question\u2019s word order: "Where do you live?" becomes "He asked where I lived" \u2014 statement order, backshifted tense, vantage-shifted pronoun, no do-support anywhere. The shift and the tag, both owned, make the whole family of carried speech read like one machine instead of five exceptions.' },
  { kind: 'para', text: 'The specials also grade POLITENESS, and knowing their temperatures makes them useful rather than merely correct. "Let\u2019s..., shall we?" is the warmest invitation in the family \u2014 nobody refuses a shall-we; "Open the window, will you?" sits mid-scale, the polite demand between colleague-friends; "Open the window, won\u2019t you?" adds insistence \u2014 the speaker fully expects the window to open. And "aren\u2019t I?" carries no temperature at all: it is simply the only key that fits the am-lock. Match the tag to the moment and the listener feels the difference before they can name it \u2014 which is the whole craft of the small echo.' },
  { kind: 'para', text: 'Commands carry differently, and the difference is worth its own paragraph because the exam tests it. A reported command does NOT backshift into a that-clause; it walks into the to-infinitive with tell: \u201cClose the door\u201d becomes \u201cShe told me to close the door\u201d \u2014 and the negative rides the infinitive: \u201cShe told me not to close it.\u201d The tense never changes because the infinitive has none to lose; the machine here is verb PATTERN, not the staircase. Requests soften the same frame with ask: \u201cPlease pass the salt\u201d reports as \u201che asked me to pass the salt\u201d \u2014 the please dissolving into the politeness of ask. A learner who owns both frames \u2014 that-clauses for statements and questions, to-infinitives for commands and requests \u2014 owns the transformation section\u2019s whole answer key.' },
  { kind: 'figure', caption: 'The four specials \u2014 the only honest exceptions the tag system owns, each with its trigger and its fixed echo', svg: svgSpecials },
  { kind: 'callout', tone: 'warn', title: 'The two catches the exam hunts', text: 'One: "I am..." takes aren\u2019t I, never isn\u2019t I. Two: nobody/everybody take THEY \u2014 and a positive-form subject with negative meaning (Nobody called) takes the POSITIVE tag. Everything else runs the three laws straight.' },
]

const b33Terms: Block = { kind: 'terms', items: [
  { term: 'reported speech', def: 'carrying another speaker\u2019s words into a new room \u2014 the tenses, pronouns and room-anchors all re-seated by one machine.' },
  { term: 'reporting verb', def: 'the verb that does the carrying \u2014 said, asked, told, warned; a past-tense reporter pulls the shift, a present-tense one does not.' },
  { term: 'the backshift', def: 'the one-step descent of every tense on the staircase \u2014 present to past, past to past perfect, will to would, can to could, may to might, must to had to.' },
  { term: 'the collision', def: 'the shift\u2019s honest cost: past simple and present perfect both land on past perfect, so the direct room\u2019s distinction is erased and time must be re-added with words.' },
  { term: 'no-shift moments', def: 'universal truths, a present-tense reporter, and modals with no further past \u2014 the three legitimate refusals.' },
  { term: 'deictic shift', def: 'the room-anchors\u2019 walk: now-then, today-that day, here-there, this-that, tomorrow-the next day, yesterday-the day before.' },
  { term: 'vantage', def: 'the pronoun law\u2019s engine: who is speaking now, and to whom \u2014 the question that re-seats every pronoun without a table.' },
  { term: 'question tag', def: 'the two-word echo at a statement\u2019s end \u2014 polarity flipped, auxiliary copied, pronoun matched \u2014 turning a declaration into an invitation.' },
  { term: 'the universal tag', def: 'the Indian English habit of isn\u2019t-it on every statement \u2014 named with affection, drilled back to the per-auxiliary echo.' },
  { term: 'tell vs say', def: 'tell carries its listener (told ME), say stands alone (said TO me at most) \u2014 the transformation section\u2019s fastest correction.' },
  { term: 'do-support', def: 'the rented auxiliary: a statement with no engine of its own borrows do/does/did for its tag, paid in tense.' },
] }

const b33Formula: Block[] = [
  { kind: 'formula', name: 'The staircase', latex: 'present \\rightarrow past \\rightarrow past\\ perfect', note: 'every tense descends one floor when the reporter stands in the past.' },
  { kind: 'formula', name: 'The polarity law', latex: 'tag\\ polarity = \\neg\\ statement\\ polarity', note: 'the seesaw never rests level \u2014 positive tips negative and back.' },
  { kind: 'formula', name: 'The auxiliary-copy law', latex: 'no\\ auxiliary \\rightarrow do/does/did', note: 'the tag borrows the statement\u2019s engine; bare verbs borrow do-support.' },
  { kind: 'formula', name: 'The vantage law', latex: 'pronoun = f(reporter,\\ listener)', note: 'who is speaking now, and to whom \u2014 the question replaces the table.' },
]

const b33Quiz: Block = { kind: 'quiz', title: 'The shift and the tag \u2014 five checks', items: [
  { q: '"I have already eaten," Rahul said. Reported:', options: ['Rahul said he has already eaten.', 'Rahul said he ate already.', 'Rahul said he would have eaten.', 'Rahul said he had already eaten.'], answer: 3, explain: 'The reporting verb said stands in the past, so the present perfect descends one floor to past perfect \u2014 had already eaten. The eight-cell grid pins this landing exactly, and it is the same floor the past simple reaches \u2014 the staircase\u2019s honest collision.' },
  { q: 'Which statement\u2019s tag is built correctly?', options: ['She plays well, isn\u2019t it?', 'They went home, didn\u2019t they?', 'He can\u2019t drive, can\u2019t he?', 'It will rain, isn\u2019t it?'], answer: 1, explain: 'They went home has no auxiliary, so did steps in, the polarity flips (positive statement into negative tag didn\u2019t), and the pronoun they matches the subject \u2014 all three laws honoured. The universal isn\u2019t-it ignores the auxiliary-copy law; the can\u2019t-can pair forgot to flip; and will\u2019s tag is won\u2019t it.' },
  { q: '"Nobody called, ___?" The correct completion:', options: ['didn\u2019t they? \u2014 to match the negative meaning', 'did nobody? \u2014 copying the subject word', 'did they? \u2014 the positive tag the positive FORM demands', 'doesn\u2019t it? \u2014 the universal echo'], answer: 2, explain: 'Nobody is semantically negative but grammatically positive, and the polarity engine runs on FORM: a positive-form statement takes the positive tag. The pronoun law seats nobody\u2019s tag on they. The four specials\u2019 fourth case, pinned and drilled.' },
  { q: '"We are waiting here for the results," they said. Which reported version shifts EVERY anchor correctly?', options: ['They said they were waiting there for the results.', 'They said they are waiting here for the results.', 'They said they were waiting here for the results.', 'They said they had waited there for the results.'], answer: 0, explain: 'Three shifts in one: are descends to were, here walks to there, and the present continuous lands on past continuous. Option three leaves the anchor in the original room; option four over-shifts into the past perfect and changes the aspect; option one never shifts at all.' },
  { q: 'The no-shift moment in "The teacher said the Ganga rises in the Himalayas" survives because:', options: ['the reporting verb is said, and all said-sentences skip the shift', 'geography words are exempt from tense rules', 'the present simple has no past form', 'universal truths keep the present \u2014 the river has not moved'], answer: 3, explain: 'Universal truths are the first of the three honest no-shift moments: the fact holds in every room, so the descent would only lie. The other two refusals are the present-tense reporter and modals already parked on the lower floors \u2014 would, should, might, ought to.' },
] }

const svgDescentGrid = eng3Svg(720, 240, 'The eight-cell backshift descent as eight paired chips in four rows, with the collision row ringed where past simple and present perfect both land on past perfect', [
  eng3Box(10, 10, 700, 220, c31.paper, c31.teal, 12),
  eng3T(360, 30, 'THE EIGHT-CELL DESCENT \u2014 EVERY BACKSHIFT AS ONE PAIR', 12.5, c31.tealInk, 'middle', '700'),
  eng3Box(30, 48, 335, 30, c31.white, c31.mid, 6), eng3T(197, 68, 'present simple \u2192 past simple', 10.5, c31.ink),
  eng3Box(365, 48, 335, 30, c31.white, c31.mid, 6), eng3T(532, 68, 'present continuous \u2192 past continuous', 10.5, c31.ink),
  eng3Box(30, 84, 335, 30, c31.panel2, c31.red, 6), eng3T(197, 104, 'past simple \u2192 past perfect', 10.5, c31.ink),
  eng3Box(365, 84, 335, 30, c31.panel2, c31.red, 6), eng3T(532, 104, 'present perfect \u2192 past perfect', 10.5, c31.ink),
  eng3Box(30, 120, 335, 30, c31.white, c31.mid, 6), eng3T(197, 140, 'will \u2192 would', 10.5, c31.ink),
  eng3Box(365, 120, 335, 30, c31.white, c31.mid, 6), eng3T(532, 140, 'can \u2192 could', 10.5, c31.ink),
  eng3Box(30, 156, 335, 30, c31.white, c31.mid, 6), eng3T(197, 176, 'may \u2192 might', 10.5, c31.ink),
  eng3Box(365, 156, 335, 30, c31.white, c31.mid, 6), eng3T(532, 176, 'must \u2192 had to', 10.5, c31.ink),
  eng3T(360, 212, 'the ringed row is the honest collision \u2014 both cells land on past perfect, time re-added with words', 9.5, c31.tealInk),
])

const b33Ex: Block = { kind: 'exercises', title: 'The shift and the tag \u2014 fifteen questions', sets: [
  { level: 'L1', questions: [
    { q: 'Name the three laws every question tag runs on, in one breath each.', solution: ['Sol. \u2014 The three laws: polarity flips, auxiliary copies, pronoun matches.', 'Now, \u2014 polarity: a positive statement tips to a negative tag and the reverse.', 'Then, \u2014 the auxiliary: the tag reuses the statement\u2019s own engine, or do/does/did steps in.', 'So, \u2014 the pronoun: lowered to match the subject every time.', 'Hence, \u2014 three checks, two words, one echo that always tips.', 'And the speed \u2014 the three checks run in one breath once the auxiliary is spotted; the whole tag costs under five seconds of attention.'], answer: 'polarity flips; auxiliary copied (or do-support); pronoun matched' },
    { q: 'Give the eight backshift cells for: present simple, past simple, present continuous, present perfect, will, can, may, must.', solution: ['Sol. \u2014 The staircase descends floor by floor.', 'Now, \u2014 present simple lands on past simple; present continuous on past continuous.', 'Then, \u2014 past simple and present perfect BOTH land on past perfect (the collision).', 'So, \u2014 will becomes would, can becomes could, may becomes might, must becomes had to.', 'Hence, \u2014 eight cells, three floors, no new tense invented.'], answer: 'past simple / past perfect / past continuous / past perfect / would / could / might / had to',
      figures: [{ svg: svgDescentGrid, caption: 'The eight-cell descent \u2014 every backshift cell as one paired chip, the collision row ringed' }] },
    { q: 'Report this with the shift: "I am locking the office," the guard said.', solution: ['Sol. \u2014 The reporter (said) stands in the past, so the shift runs.', 'Now, \u2014 the present continuous descends to past continuous: was locking.', 'Then, \u2014 the vantage law re-seats I as he: the guard said he...', 'So, \u2014 "The guard said he was locking the office."', 'Hence, \u2014 two shifts, one sentence, no anchor left behind.',
    'And the read-aloud test \u2014 say the reported line into the room you are actually in; if any word still points at the guard\u2019s gate, it has not walked yet.'], answer: 'The guard said he was locking the office.' },
  ] },
  { level: 'L2', questions: [
    { q: 'Build the tags: (a) You are ready, (b) She plays well, (c) They went home, (d) He can swim, (e) It will rain.', solution: ['Sol. \u2014 Run the three laws on each engine.', 'Now, \u2014 (a) aren\u2019t you? (copy are, flip), (b) doesn\u2019t she? (do-support), (c) didn\u2019t they? (do-support).', 'Then, \u2014 (d) can\u2019t he? (copy can, flip), (e) won\u2019t it? (will\u2019s negative is won\u2019t).', 'So, \u2014 five tags, five flips, every auxiliary echoing its own statement.', 'Hence, \u2014 the per-auxiliary echo, not the universal one.'], answer: 'aren\u2019t you? / doesn\u2019t she? / didn\u2019t they? / can\u2019t he? / won\u2019t it?',
      figures: [{ svg: eng3Svg(740, 280, 'A backshift grid with four arrows carrying direct sentences onto their reported landings, each arrow labelled with the cell it rides', [
        eng3Box(10, 10, 720, 260, c31.paper, c31.teal, 12),
        eng3T(370, 38, 'THE GRID AT WORK \u2014 FOUR CARRIES, FOUR CELLS', 14, c31.tealInk, 'middle', '700'),
        eng3Box(40, 62, 300, 34, c31.white, c31.mid, 6), eng3T(190, 84, '"I am tired" \u2192 she said she WAS tired', 10.5, c31.ink),
        eng3Box(40, 106, 300, 34, c31.white, c31.mid, 6), eng3T(190, 128, '"We are waiting" \u2192 they said they WERE waiting', 10.5, c31.ink),
        eng3Box(40, 150, 300, 34, c31.panel2, c31.amber, 6), eng3T(190, 172, '"I called yesterday" \u2192 she said she HAD called', 10.5, c31.ink),
        eng3Box(40, 194, 300, 34, c31.panel2, c31.amber, 6), eng3T(190, 216, '"I have finished" \u2192 she said she HAD finished', 10.5, c31.ink),
        eng3Box(430, 66, 250, 46, c31.panel, c31.mid, 6), eng3T(555, 84, 'present simple \u2192 past simple', 11, c31.ink, 'middle', '700'), eng3T(555, 102, 'present continuous \u2192 past continuous', 10.5, c31.tealInk),
        eng3Box(430, 158, 250, 46, c31.panel2, c31.amber, 6), eng3T(555, 176, 'past simple \u2192 past perfect', 11, c31.ink, 'middle', '700'), eng3T(555, 194, 'present perfect \u2192 past perfect', 10.5, c31.amber),
        eng3Line(340, 79, 430, 84, c31.mid, 2), eng3Line(340, 123, 430, 127, c31.mid, 2), eng3Line(340, 167, 430, 172, c31.amber, 2), eng3Line(340, 211, 430, 216, c31.amber, 2),
        eng3T(370, 246, 'two cells share the floor \u2014 the collision the staircase honestly owns', 11, c31.tealInk),
      ]), caption: 'The backshift grid at work: four carries, four cells, one shared floor' }] },
    { q: 'Report with ALL anchors shifted: "I will show you my project here tomorrow," Meena said.', solution: ['Sol. \u2014 Five anchors, five walks.', 'Now, \u2014 will descends to would; the vantage law re-seats I as she and you as us (the listeners move into the sentence).', 'Then, \u2014 here walks to there; tomorrow walks to the next day.', 'So, \u2014 "Meena said she would show us her project there the next day."', 'Hence, \u2014 every near word went distant; nothing wears the original room anymore.'], answer: 'Meena said she would show us her project there the next day.' },
    { q: 'Tag these negatives: (a) You aren\u2019t late, (b) She doesn\u2019t know, (c) They didn\u2019t call, (d) He can\u2019t drive.', solution: ['Sol. \u2014 Negative statements tip positive tags.', 'Now, \u2014 (a) are you? \u2014 are returns alone.', 'Then, \u2014 (b) does she? and (c) did they? \u2014 do-support without the n\u2019t.', 'So, \u2014 (d) can he? \u2014 can returns alone.', 'Hence, \u2014 the seesaw levels only when the polarity flips.'], answer: 'are you? / does she? / did they? / can he?' },
  ] },
  { level: 'L3', questions: [
    { q: 'Report the question without question order: "Where do you live?" he asked her.', solution: ['Sol. \u2014 Reported questions drop into statement order \u2014 no do-support survives.', 'Now, \u2014 do disappears; the main verb descends: live becomes lived.', 'Then, \u2014 the vantage law re-seats you as she.', 'So, \u2014 "He asked her where she lived."', 'Hence, \u2014 statement order, backshift, vantage \u2014 the question\u2019s shape stays, its grammar walks.',
    'And the check \u2014 reread the reported line and confirm it can end with a full stop: if it still wants a question mark or a do-support, the question\u2019s old clothes are still on; strip them again.'], answer: 'He asked her where she lived.' },
    { q: 'Explain the collision with your own pair: give a direct past-simple sentence and a direct present-perfect sentence that report IDENTICALLY, then repair the ambiguity with words.', solution: ['Sol. \u2014 Two floors, one landing.', 'Now, \u2014 "I called yesterday" and "I have already called" both report as she said she had called.', 'Then, \u2014 the direct room\u2019s finished-time difference is erased by the one-step descent.', 'So, \u2014 repair with words, not tense heroics: "...she had called the previous day" or "...she had already called."', 'Hence, \u2014 know the collision; never pretend the shift preserves what it flattens.'], answer: 'both land on had called; the time walks back in with words' },
    { q: 'Tag the specials: (a) I am on the list, (b) Let\u2019s take the metro, (c) Open the window, (d) Nobody called.', solution: ['Sol. \u2014 The four bends of the three laws.', 'Now, \u2014 (a) aren\u2019t I? \u2014 am never contracts to isn\u2019t in a tag.', 'Then, \u2014 (b) shall we? \u2014 the suggestion\u2019s built-in echo; (c) will you? \u2014 the command\u2019s polite check.', 'So, \u2014 (d) did they? \u2014 nobody rides they, and the positive FORM takes the positive tag.', 'Hence, \u2014 four specials, memorised as a family, never as exceptions to fear.', 'And the lock \u2014 only the am-special and the nobody-special truly bend the three laws; shall-we and will-you merely plug empty slots, which is why the family stays small enough to carry.'], answer: 'aren\u2019t I? / shall we? / will you? / did they?' },
  ] },
  { level: 'L4', questions: [
    { q: 'A colleague writes: "She said she will submit the report tomorrow." Find both shift-errors and repair.', solution: ['Sol. \u2014 Two anchors refused to walk.', 'Now, \u2014 will must descend to would (said is past); tomorrow must walk to the next day (or that day).', 'Then, \u2014 repaired: "She said she would submit the report the next day."', 'So, \u2014 a carry that leaves one anchor behind reads as direct speech in disguise.', 'Hence, \u2014 audit tense and room-anchors as one pass, not two.'], answer: 'will becomes would; tomorrow becomes the next day' },
    { q: 'Convert to reported speech with the vantage law shown: "You must sign here before Friday," the clerk told me. Report it to your family.', solution: ['Sol. \u2014 The vantage question: who speaks now, to whom?', 'Now, \u2014 must descends to had to; here walks to there.', 'Then, \u2014 you becomes I (the family hears about ME); Friday survives as a named day \u2014 named dates are the anchors that resist the walk.', 'So, \u2014 "The clerk told me I had to sign there before Friday."', 'Hence, \u2014 vantage decides the pronoun; named dates are the anchors that may stay.'], answer: 'The clerk told me I had to sign there before Friday.' },
  ] },
  { level: 'L5', questions: [
    { q: 'Diagnose the classroom line: "You are coming, isn\u2019t it?" \u2014 name the habit, state which law it breaks, and give the two correct versions (statement tagged, and the whole line reported).',
      solution: ['Sol. \u2014 The universal-tag habit, named with affection.', 'Now, \u2014 isn\u2019t-it copies NO auxiliary: the statement\u2019s engine is are, so the tag must be aren\u2019t you.', 'Then, \u2014 correct as a tag: "You are coming, aren\u2019t you?"', 'So, \u2014 correct as a carry: "She asked if I was coming."', 'Hence, \u2014 the habit is a system, but not this system; the per-auxiliary echo is a week of drills away.'], answer: 'isn\u2019t-it breaks auxiliary-copy; aren\u2019t you? is the lawful echo' },
    { q: 'An editor\u2019s page: report these three at once, keeping every anchor honest \u2014 (1) "We may announce the results today," the principal said. (2) "I cannot open the portal," the student said. (3) "Have you seen my spectacles?" grandmother asked.',
      solution: ['Sol. \u2014 Three carries: a modal, a cannot, a yes/no question.', 'Now, \u2014 (1) may descends to might; today walks to that day: "...the principal said they might announce the results that day."', 'Then, \u2014 (2) can descends to could: "...the student said she could not open the portal."', 'So, \u2014 (3) statement order + vantage + backshift: "...grandmother asked whether I had seen her spectacles." (whether for the yes/no frame.)', 'Hence, \u2014 three machines, one pass, no anchor left in the direct room.'], answer: '(1) the principal said they might announce the results that day. (2) the student said she could not open the portal. (3) grandmother asked whether I had seen her spectacles.',
      figures: [{ svg: eng3Svg(760, 260, 'A relay carrying three sentences from the direct room through the reporting verb to their reported landings, with the shifts labelled on each lane', [
        eng3Box(10, 10, 740, 240, c31.paper, c31.teal, 12),
        eng3T(380, 38, 'THE RELAY \u2014 THREE CARRIES, ONE PASS', 14, c31.tealInk, 'middle', '700'),
        const3Lanes(),
        eng3T(380, 232, 'every lane walks tense, pronoun and anchor in the same pass', 11, c31.tealInk),
      ]), caption: 'The relay\u2019s three lanes: modal, negative modal, yes/no question \u2014 each carried whole' }] },
  ] },
  { level: 'L6', questions: [
    { q: 'The essay: "The echo and the staircase." Argue that reported speech and question tags are one social machine \u2014 the staircase carrying distance, the echo carrying invitation \u2014 using the collision\u2019s honesty, the vantage law and the universal-tag habit as your three grounds, and close on what a learner who owns both can do in a real conversation.', solution: ['Thesis \u2014 the shift and the tag are the same machine facing two directions: one carries words across rooms, the other invites the listener into the room.', 'Ground one \u2014 the collision: the staircase flattens past simple and present perfect, and the honest reporter re-adds time with words \u2014 grammar serves truth, not the other way round.', 'Ground two \u2014 the vantage law: pronouns re-seat by who-speaks-now, proof that reported speech is perspective management, not tense arithmetic.', 'Ground three \u2014 the universal tag: the isn\u2019t-it habit is a real system of a real speech community, and the per-auxiliary laws are the precision upgrade \u2014 grammar grows by refinement, not by mockery.', 'Synthesis \u2014 a learner who owns both machines can carry anyone\u2019s words to any room AND hand the listener the pen at every sentence\u2019s end.', 'The close \u2014 that double power is fluency\u2019s quiet signature: the staircase keeps the story honest, the echo keeps the conversation alive.',
    'And the method note \u2014 none of this mastery came from reading rules; it came from carrying real lines and reading real tags aloud, the same evidence-first discipline the tracker has been enforcing since ch.2 \u2014 grammar, too, is a craft kept on dates.'], answer: 'the staircase carries distance, the echo carries invitation \u2014 one machine, two faces' },
    { q: 'Stage the machine: write a six-line family WhatsApp exchange where a message is forwarded twice \u2014 once with the shift intact and once with the shift broken \u2014 then label every shift and tag decision, and state the rule the broken forward violated.', solution: ['Sol. \u2014 The forward chain is the shift\u2019s natural habitat.', 'Line one (original) \u2014 Dev: "I am reaching tonight; can you pick me up?"', 'Line two (forwarded intact) \u2014 Mausi: "Dev said he was reaching tonight and asked if I could pick him up." (am becomes was, can becomes could, vantage re-seats.)', 'Line three (forwarded broken) \u2014 Mama: "Dev said he is reaching tonight and asked if you can pick him up." (no backshift, no vantage walk.)', 'Line four (the repair) \u2014 the rule violated: the reporting verb\u2019s past pulls the staircase \u2014 said demands was and could.', 'Line five (the tag) \u2014 Dev\u2019s closing echo: "You\u2019re still coming, aren\u2019t you?"', 'Hence, \u2014 six lines, every shift and tag visible, and the broken forward shows why the laws exist.'], answer: 'the broken forward skipped the backshift and the vantage walk \u2014 said demands was and could' },
  ] },
] }

function const3Lanes(): string {
  const lanes: Array<[string, string, number, string]> = [
    ['"We may announce the results today,"', '...said they might announce the results that day.', 66, c31.mid],
    ['"I cannot open the portal,"', '...said she could not open the portal.', 134, c31.amber],
    ['"Have you seen my spectacles?"', '...asked whether I had seen her spectacles.', 202, c31.orange],
  ]
  return lanes.map(([a, b, y, ring]) =>
    eng3Box(40, y - 16, 320, 32, c31.white, ring, 6) + eng3T(200, y + 4, a, 10.5, c31.ink)
    + eng3Line(360, y, 420, y, ring, 2) + eng3Line(420, y - 4, 432, y, ring, 2) + eng3Line(420, y + 4, 432, y, ring, 2)
    + eng3Box(440, y - 16, 270, 32, c31.panel, ring, 6) + eng3T(575, y + 4, b, 10, c31.ink)).join('')
}

const b33Close: Block[] = [
  { kind: 'para', text: 'The relay is owned when a carried sentence reads like it was BORN in the reporting room \u2014 tense descended, pronouns re-seated by vantage, every near anchor walked distant, and not one room-word left behind. The staircase gave the shift its map, the collision taught its honesty, and the vantage question replaced the pronoun table you were dreading. None of it is new grammar; it is ch.2\u2019s grid running its reverse gear with the room changed.' },
  { kind: 'para', text: 'The echo closed the loop. Three laws \u2014 polarity flips, auxiliary copies, pronoun matches \u2014 build every lawful tag; four specials bend them in the places English itself bends; and the universal isn\u2019t-it, met with affection, retires after a week of per-auxiliary drills. A tag is two words, but it is the difference between informing and inviting \u2014 and examiners in every register, from the board paper to the fluency test, listen for exactly that difference.' },
  { kind: 'para', text: 'Chapter 3 has one room left, and it is the smallest: the articles and the prepositions \u2014 a, an, the, the zero article, and the in-on-at towers. The big machines you now own (the register, the ladder, the shift, the tag) all ride on these small words; the fluent hand is marked less by its conditionals than by its willingness to put THE in the right place and leave it out in the right place. 3.4 pays the small words their full due \u2014 bring the tracker, the log and the tag drills with you.' },
  { kind: 'para', text: 'One more para of honesty before the exercises: the shift and the tag reward the SAME study method the whole book has been building \u2014 drill on evidence, not on vibes. Take ten lines from a real conversation (a film, a family call, a match interview), carry them on paper, audit the anchors, and read the tags aloud in both tunes. The ten-line drill costs fifteen minutes; a week of them retires the universal-tag habit and the half-shift both. The staircase and the echo are not hard grammar \u2014 they are precise grammar, and precision responds to exactly this kind of small, honest repetition. Twenty more honest minutes and this lesson\u2019s machines are yours for keeps.' },
]

export const lessonEng303: Lesson = {
  id: 'eng-reported-speech-tags',
  number: '3.3',
  title: 'The Reported Speech and the Tags',
  concepts: ['reported speech', 'the backshift', 'the collision', 'no-shift moments', 'deictic shifts', 'the vantage law', 'question tags', 'the four specials'],
  objectives: [
    'Backshift every tense correctly along the eight-cell staircase, naming the past/perfect collision',
    'Apply the three honest no-shift moments instead of shifting reflexively',
    'Walk the six deictic shifts and re-seat pronouns by the vantage question',
    'Build lawful question tags with the polarity, auxiliary-copy and pronoun laws',
    'Deploy the four tag specials \u2014 aren\u2019t I, shall we, will you, did they \u2014 on demand',
    'Replace the universal isn\u2019t-it habit with the per-auxiliary echo',
  ],
  sources: ['murphy-egu-5e', 'swan-peu', 'cefr-coe-table3'],
  prerequisites: ['eng-conditional-ladder'],
  blocks: [...b33Open, ...b33Stair, ...b33Shifts, ...b33Tags, ...b33Specials, b33Terms, ...b33Formula, b33Quiz, b33Ex, ...b33Close],
}

const eng4Tri = (x: number, y: number, dir: string, color: string): string => {
  const t: Record<string, string> = {
    down: `${x - 4},${y - 7} ${x + 4},${y - 7} ${x},${y}`,
    up: `${x - 4},${y + 7} ${x + 4},${y + 7} ${x},${y}`,
    right: `${x - 7},${y - 4} ${x - 7},${y + 4} ${x},${y}`,
    left: `${x + 7},${y - 4} ${x + 7},${y + 4} ${x},${y}`,
  }
  return `<polygon points="${t[dir]}" fill="${color}"/>`
}

/* F1 — the four-cell wheel: four annular quarters around a hub, corner job cards */
const svgFourCells = eng3Svg(720, 300, 'The four-cell wheel of the English article: four quarters for a, an, the and the zero article around a centre hub reading one noun one decision, with four corner cards carrying the job of each cell', [
  eng3Box(10, 10, 700, 280, c31.paper, c31.teal, 12),
  eng3T(360, 30, 'THE ARTICLE\u2019S FOUR CELLS \u2014 ONE DECISION PER NOUN', 12.5, c31.tealInk, 'middle', '700'),
  `<path d="M 360 42 A 118 118 0 0 1 478 160 L 402 160 A 42 42 0 0 0 360 118 Z" fill="${c31.panel}" stroke="${c31.green}" stroke-width="2"/>`,
  `<path d="M 478 160 A 118 118 0 0 1 360 278 L 360 202 A 42 42 0 0 0 402 160 Z" fill="${c31.panel2}" stroke="${c31.orange}" stroke-width="2"/>`,
  `<path d="M 360 278 A 118 118 0 0 1 242 160 L 298 160 A 42 42 0 0 0 360 202 Z" fill="${c31.white}" stroke="${c31.mid}" stroke-width="2"/>`,
  `<path d="M 242 160 A 118 118 0 0 1 360 42 L 360 118 A 42 42 0 0 0 298 160 Z" fill="${c31.panel}" stroke="${c31.teal}" stroke-width="2"/>`,
  `<circle cx="360" cy="160" r="42" fill="${c31.white}" stroke="${c31.teal}" stroke-width="2"/>`,
  eng3T(360, 156, 'one noun,', 11, c31.ink),
  eng3T(360, 172, 'one decision', 11, c31.ink),
  eng3T(420, 104, 'a', 15, c31.ink, 'middle', '700'),
  eng3T(300, 104, 'an', 15, c31.ink, 'middle', '700'),
  eng3T(420, 224, 'the', 15, c31.ink, 'middle', '700'),
  eng3T(300, 224, 'zero', 15, c31.ink, 'middle', '700'),
  eng3Box(24, 38, 168, 54, c31.white, c31.teal, 6),
  eng3T(108, 52, 'an \u2014 the same job as a,', 9.5, c31.ink),
  eng3T(108, 66, 'but the first sound', 9.5, c31.ink),
  eng3T(108, 80, 'is a vowel', 9.5, c31.ink),
  eng3Box(528, 38, 168, 54, c31.white, c31.green, 6),
  eng3T(612, 52, 'a \u2014 one countable noun,', 9.5, c31.ink),
  eng3T(612, 66, 'new to the listener,', 9.5, c31.ink),
  eng3T(612, 80, 'consonant sound', 9.5, c31.ink),
  eng3Box(24, 196, 168, 54, c31.white, c31.mid, 6),
  eng3T(108, 52 + 162, 'zero \u2014 no word at all:', 9.5, c31.ink),
  eng3T(108, 66 + 162, 'uncountable, general,', 9.5, c31.ink),
  eng3T(108, 80 + 162, 'plural', 9.5, c31.ink),
  eng3Box(528, 196, 168, 54, c31.white, c31.orange, 6),
  eng3T(612, 52 + 162, 'the \u2014 already known,', 9.5, c31.ink),
  eng3T(612, 66 + 162, 'specific, or the', 9.5, c31.ink),
  eng3T(612, 80 + 162, 'second mention', 9.5, c31.ink),
])

/* F2 — the sound panel: six pinned word cards under the an / a headers, first sound chipped */
const svgSoundPanel = eng3Svg(740, 260, 'The sound panel: three an words on the left, hour honest man and MBA, and three a words on the right, university European trip and one-rupee coin, each carrying a chip that spells its first sound, vowel sounds under an on the left and consonant sounds under a on the right', [
  eng3Box(10, 10, 720, 240, c31.paper, c31.teal, 12),
  eng3T(370, 32, 'THE SOUND LAW \u2014 THE FIRST SOUND DECIDES, THE LETTER DECIDES NOTHING', 12.5, c31.tealInk, 'middle', '700'),
  eng3Box(70, 46, 260, 30, c31.panel, c31.teal, 6),
  eng3T(200, 65, 'an \u2014 the VOWEL sounds', 11.5, c31.tealInk, 'middle', '700'),
  eng3Box(430, 46, 260, 30, c31.panel, c31.amber, 6),
  eng3T(560, 65, 'a \u2014 the CONSONANT sounds', 11.5, c31.ink, 'middle', '700'),
  eng3Box(70, 86, 260, 44, c31.white, c31.teal, 6),
  eng3T(180, 104, 'an hour', 13, c31.ink, 'middle', '700'),
  eng3T(180, 122, 'the h sleeps \u2014 a vowel sound first', 9.5, c31.tealInk),
  `<circle cx="295" cy="108" r="14" fill="${c31.panel}" stroke="${c31.teal}" stroke-width="2"/>`,
  eng3T(295, 112, 'ow', 10.5, c31.tealInk, 'middle', '700'),
  eng3Box(70, 138, 260, 44, c31.white, c31.teal, 6),
  eng3T(180, 156, 'an honest man', 13, c31.ink, 'middle', '700'),
  eng3T(180, 174, 'the h sleeps \u2014 a vowel sound first', 9.5, c31.tealInk),
  `<circle cx="295" cy="160" r="14" fill="${c31.panel}" stroke="${c31.teal}" stroke-width="2"/>`,
  eng3T(295, 164, 'o', 10.5, c31.tealInk, 'middle', '700'),
  eng3Box(70, 190, 260, 44, c31.white, c31.teal, 6),
  eng3T(180, 208, 'an MBA', 13, c31.ink, 'middle', '700'),
  eng3T(180, 226, 'M sounds like em \u2014 a vowel sound first', 9.5, c31.tealInk),
  `<circle cx="295" cy="212" r="14" fill="${c31.panel}" stroke="${c31.teal}" stroke-width="2"/>`,
  eng3T(295, 216, 'em', 10.5, c31.tealInk, 'middle', '700'),
  eng3Box(430, 86, 260, 44, c31.white, c31.amber, 6),
  eng3T(540, 104, 'a university', 13, c31.ink, 'middle', '700'),
  eng3T(535, 122, 'u sounds like yoo \u2014 a consonant first', 9.5, c31.amber),
  `<circle cx="655" cy="108" r="14" fill="${c31.panel}" stroke="${c31.amber}" stroke-width="2"/>`,
  eng3T(655, 112, 'yoo', 10.5, c31.amber, 'middle', '700'),
  eng3Box(430, 138, 260, 44, c31.white, c31.amber, 6),
  eng3T(540, 156, 'a European trip', 13, c31.ink, 'middle', '700'),
  eng3T(535, 174, 'Eu sounds like yoo \u2014 a consonant first', 9.5, c31.amber),
  `<circle cx="655" cy="160" r="14" fill="${c31.panel}" stroke="${c31.amber}" stroke-width="2"/>`,
  eng3T(655, 164, 'yoo', 10.5, c31.amber, 'middle', '700'),
  eng3Box(430, 190, 260, 44, c31.white, c31.amber, 6),
  eng3T(540, 208, 'a one-rupee coin', 13, c31.ink, 'middle', '700'),
  eng3T(535, 226, 'on- sounds like wun \u2014 a consonant first', 9.5, c31.amber),
  `<circle cx="655" cy="212" r="14" fill="${c31.panel}" stroke="${c31.amber}" stroke-width="2"/>`,
  eng3T(655, 216, 'w', 10.5, c31.amber, 'middle', '700'),
  eng3T(370, 246, 'six words, one question \u2014 what SOUND comes first? never what letter comes first', 10, c31.ink),
])

const b34Open: Block[] = [
  { kind: 'para', text: 'Fluency has a signature, and it is not the big machinery. Examiners, editors and patient listeners hear it in the smallest slots of a sentence: whether THE arrives exactly where knowledge lives, whether A yields to AN when a vowel sound leads, whether the word after depend is on and never of. Chapter 3 built the loud machines first \u2014 the register of the modals, the ladder of the conditionals, the shift of the reported speech, the echo of the tags \u2014 and every one of those machines rides on these small words. This closing lesson pays the small words their full due, because they are the last thing a learner masters and the first thing a listener hears.' },
  { kind: 'para', text: 'The lesson owns two crafts. The first is the article\u2019s four cells: a, an, the, and the zero article \u2014 no word at all \u2014 with the sound law that separates a from an and the mention rhythm that separates a from the. The second is the preposition\u2019s twin towers: the time tower and the place tower, each stacking in above on above at as the span shrinks, plus the collocation register where verbs and adjectives keep fixed preposition partners. Six slips close the lesson \u2014 the system errors Indian English carries in from the mother tongue\u2019s map, named with affection and repaired with method.' },
  { kind: 'para', text: 'The method stays the one this book has drilled since chapter 1: evidence on dates, not vibes in the air. Every rule below is a decision procedure you can run in under two seconds, every figure is a map of that procedure, and every exercise makes you run it on real sentences \u2014 a spice stall in the morning market, a courier at the door, a results meeting at 4 pm. By the close you will place any noun in its cell and any phrase on its tier, and within a week you will hear the difference in your own speech without checking.' },
]

const b34Cells: Block[] = [
  { kind: 'heading', text: 'The article\u2019s four cells' },
  { kind: 'para', text: 'Picture the morning spice stall: rows of sealed jars on the shelf \u2014 one jar of cardamom, two jars, three \u2014 and open sacks below them holding loose ground spice sold by weight. The stall is the article system made physical, because English sorts every noun through one question first: can you count it? A jar is countable; the cardamom inside it is not. Then comes the second question: does your listener already know WHICH one \u2014 the jar you both saw yesterday, or just any jar from the shelf? The picture below carries no words because the sorting happens in your head, not on the stall; carry the stall with you and every article decision in this lesson has a picture.' },
  { kind: 'image', caption: 'The morning spice stall \u2014 jars you can count, spices you cannot: the article\u2019s countability engine made visible. The picture carries no words.', src: '/figures/english/eng-3-4-spice-stall.webp', alt: 'A market spice stall with rows of sealed glass jars of whole spices on shelves beside open sacks of loose ground spices with scoops' },
  { kind: 'para', text: 'The four cells now take their seats on a wheel. The wheel in the figure puts a and an in one family \u2014 the first-mention job for one countable noun, splitting only on sound \u2014 the in its own quadrant for what is already known, specific or second-mentioned, and the zero article in the last quadrant for the uncountable and the general. One noun, one decision: the wheel spins once and lands. Most article errors are not missing knowledge; they are skipped spins \u2014 the noun was placed by habit instead of by the two questions.' },
  { kind: 'figure', caption: 'The four-cell wheel \u2014 a and an share the first-mention job, the takes the known and the specific, zero covers the uncountable and the general', svg: svgFourCells },
  { kind: 'para', text: 'a and an are one cell wearing two coats, and the fitting room is the ear, not the eye. The law is sound, not spelling: an before a vowel SOUND, a before a consonant SOUND. Six pinned words settle every hard case you will meet this year. an hour and an honest man \u2014 the h sleeps, so a vowel sound leads. an MBA \u2014 M sounds like em, a vowel. a university and a European trip \u2014 the u and the E open with a yoo glide, which is a consonant sound. a one-rupee coin \u2014 one opens with a w sound. Say all six aloud twice and the law stops being a rule and becomes a reflex; the panel in the next section pins them as a set.' },
  { kind: 'para', text: 'The second engine is the mention rhythm, and it is the storytelling engine of the whole language. A snake slid into the garden this morning \u2014 a, because the listener is meeting this snake for the first time. By evening, the snake was gone \u2014 the, because now there is exactly one snake in the story and both speakers know it. a introduces; the keeps track. Every narrative you will ever tell or read runs on this handoff, which is why examiners can hear an article error from across the room: the wrong cell breaks the chain of who-knows-what, and the listener loses the thread.' },
  { kind: 'para', text: 'A register note before the wheel closes, because the cells are a law for PROSE and SPEECH, not for every flat surface words land on. Headlines, signboards and shopping lists drop articles lawfully \u2014 Snake escapes city zoo, Missing parcel found, Buy jar of cardamom \u2014 because the telegraphic register trades grammar for space and every reader fills the gaps by habit. The law survives the drop: no reader genuinely believes a snake without an article wandered loose in the grammar. Never carry the headline habit into your sentences; in speech and writing, the cells always spin, and the examiner\u2019s ear is tuned to exactly this difference.' },
  { kind: 'callout', tone: 'insight', title: 'The wheel is one spin, not a lookup', text: 'Run the wheel as a question chain, never as a lookup table: countable? known? which sound? The chain takes under two seconds, and it is the same chain the picker figure in the exercises walks \u2014 learn it once here and the L1 answers answer themselves.' },
]

/* F3 — the twin towers: time (in/on/at by shrinking span) beside place (in/on/at by shrinking area) */
const svgTwinTowers = eng3Svg(760, 320, 'The twin towers of in on and at: the time tower stacking at clock times above on days and dates above in months years and centuries, beside the place tower stacking at points above on surfaces and lines above in enclosed spaces and large areas, with the sense note on in bed versus on the bed', [
  eng3Box(10, 10, 740, 300, c31.paper, c31.teal, 12),
  eng3T(380, 32, 'THE TWIN TOWERS \u2014 IN, ON, AT', 12.5, c31.tealInk, 'middle', '700'),
  eng3Box(120, 52, 180, 28, c31.panel, c31.teal, 6),
  eng3T(210, 71, 'THE TIME TOWER', 11, c31.tealInk, 'middle', '700'),
  eng3Box(460, 52, 180, 28, c31.panel, c31.amber, 6),
  eng3T(550, 71, 'THE PLACE TOWER', 11, c31.ink, 'middle', '700'),
  eng3Box(120, 96, 180, 44, c31.white, c31.amber, 6),
  eng3T(210, 113, 'at \u2014 clock times', 11.5, c31.ink, 'middle', '700'),
  eng3T(210, 131, 'at six, at noon, at midnight', 9.5, c31.tealInk),
  eng3Box(85, 148, 250, 44, c31.white, c31.green, 6),
  eng3T(210, 165, 'on \u2014 days and dates', 11.5, c31.ink, 'middle', '700'),
  eng3T(210, 183, 'on Monday, on 15 August, on Diwali', 9.5, c31.tealInk),
  eng3Box(50, 200, 320, 44, c31.white, c31.teal, 6),
  eng3T(210, 217, 'in \u2014 months, years, centuries', 11.5, c31.ink, 'middle', '700'),
  eng3T(210, 235, 'in December, in 2027, in this century', 9.5, c31.tealInk),
  eng3Box(460, 96, 180, 44, c31.white, c31.amber, 6),
  eng3T(550, 113, 'at \u2014 points', 11.5, c31.ink, 'middle', '700'),
  eng3T(550, 131, 'at the door, at the bus stop', 9.5, c31.amber),
  eng3Box(425, 148, 250, 44, c31.white, c31.green, 6),
  eng3T(550, 165, 'on \u2014 surfaces and lines', 11.5, c31.ink, 'middle', '700'),
  eng3T(550, 183, 'on the table, on the wall, on Station Road', 9.5, c31.amber),
  eng3Box(390, 200, 320, 44, c31.white, c31.teal, 6),
  eng3T(550, 217, 'in \u2014 enclosed spaces, large areas', 11.5, c31.ink, 'middle', '700'),
  eng3T(550, 235, 'in Delhi, in the kitchen, in India', 9.5, c31.amber),
  eng3T(380, 262, 'the tier narrows as the span shrinks \u2014 century to clock, city to doorstep', 9.5, c31.ink),
  eng3T(380, 286, 'the sense picks the word: in bed (asleep) \u00b7 on the bed (the book rests on it) \u00b7 at the table (seated to eat)', 9.5, c31.ink),
])

/* F4 — the collocation arcs: six verb+prep pairs and six adjective+prep pairs on twin baselines */
const svgCollocations = eng3Svg(720, 280, 'The collocation register as twelve arcs: six verb plus preposition pairs, depend on believe in wait for listen to agree with and apologise for, and six adjective plus preposition pairs, afraid of good at proud of interested in angry with and different from, each pair joined by an arc over its baseline', [
  eng3Box(10, 10, 700, 260, c31.paper, c31.teal, 12),
  eng3T(360, 30, 'THE COLLOCATION REGISTER \u2014 TWELVE FIXED PARTNERSHIPS', 12.5, c31.tealInk, 'middle', '700'),
  eng3T(360, 50, 'VERB + PREPOSITION', 10.5, c31.tealInk, 'middle', '700'),
  eng3Line(60, 110, 660, 110, c31.mid, 1.5),
  eng3Dot(82, 110, 3, c31.tealInk), eng3Dot(138, 110, 3, c31.tealInk),
  `<path d="M 82 110 A 28 28 0 0 1 138 110" fill="none" stroke="${c31.teal}" stroke-width="2"/>`,
  eng3T(110, 74, 'depend', 10.5, c31.ink, 'middle', '700'),
  eng3T(110, 132, 'on', 10.5, c31.tealInk, 'middle', '700'),
  eng3Dot(187, 110, 3, c31.tealInk), eng3Dot(243, 110, 3, c31.tealInk),
  `<path d="M 187 110 A 28 28 0 0 1 243 110" fill="none" stroke="${c31.teal}" stroke-width="2"/>`,
  eng3T(215, 74, 'believe', 10.5, c31.ink, 'middle', '700'),
  eng3T(215, 132, 'in', 10.5, c31.tealInk, 'middle', '700'),
  eng3Dot(292, 110, 3, c31.tealInk), eng3Dot(348, 110, 3, c31.tealInk),
  `<path d="M 292 110 A 28 28 0 0 1 348 110" fill="none" stroke="${c31.teal}" stroke-width="2"/>`,
  eng3T(320, 74, 'wait', 10.5, c31.ink, 'middle', '700'),
  eng3T(320, 132, 'for', 10.5, c31.tealInk, 'middle', '700'),
  eng3Dot(397, 110, 3, c31.tealInk), eng3Dot(453, 110, 3, c31.tealInk),
  `<path d="M 397 110 A 28 28 0 0 1 453 110" fill="none" stroke="${c31.teal}" stroke-width="2"/>`,
  eng3T(425, 74, 'listen', 10.5, c31.ink, 'middle', '700'),
  eng3T(425, 132, 'to', 10.5, c31.tealInk, 'middle', '700'),
  eng3Dot(502, 110, 3, c31.tealInk), eng3Dot(558, 110, 3, c31.tealInk),
  `<path d="M 502 110 A 28 28 0 0 1 558 110" fill="none" stroke="${c31.teal}" stroke-width="2"/>`,
  eng3T(530, 74, 'agree', 10.5, c31.ink, 'middle', '700'),
  eng3T(530, 132, 'with', 10.5, c31.tealInk, 'middle', '700'),
  eng3Dot(607, 110, 3, c31.tealInk), eng3Dot(663, 110, 3, c31.tealInk),
  `<path d="M 607 110 A 28 28 0 0 1 663 110" fill="none" stroke="${c31.teal}" stroke-width="2"/>`,
  eng3T(635, 74, 'apologise', 10.5, c31.ink, 'middle', '700'),
  eng3T(635, 132, 'for', 10.5, c31.tealInk, 'middle', '700'),
  eng3T(360, 156, 'ADJECTIVE + PREPOSITION', 10.5, c31.orange, 'middle', '700'),
  eng3Line(60, 212, 660, 212, c31.mid, 1.5),
  eng3Dot(82, 212, 3, c31.orange), eng3Dot(138, 212, 3, c31.orange),
  `<path d="M 82 212 A 28 28 0 0 1 138 212" fill="none" stroke="${c31.orange}" stroke-width="2"/>`,
  eng3T(110, 176, 'afraid', 10.5, c31.ink, 'middle', '700'),
  eng3T(110, 234, 'of', 10.5, c31.orange, 'middle', '700'),
  eng3Dot(187, 212, 3, c31.orange), eng3Dot(243, 212, 3, c31.orange),
  `<path d="M 187 212 A 28 28 0 0 1 243 212" fill="none" stroke="${c31.orange}" stroke-width="2"/>`,
  eng3T(215, 176, 'good', 10.5, c31.ink, 'middle', '700'),
  eng3T(215, 234, 'at', 10.5, c31.orange, 'middle', '700'),
  eng3Dot(292, 212, 3, c31.orange), eng3Dot(348, 212, 3, c31.orange),
  `<path d="M 292 212 A 28 28 0 0 1 348 212" fill="none" stroke="${c31.orange}" stroke-width="2"/>`,
  eng3T(320, 176, 'proud', 10.5, c31.ink, 'middle', '700'),
  eng3T(320, 234, 'of', 10.5, c31.orange, 'middle', '700'),
  eng3Dot(397, 212, 3, c31.orange), eng3Dot(453, 212, 3, c31.orange),
  `<path d="M 397 212 A 28 28 0 0 1 453 212" fill="none" stroke="${c31.orange}" stroke-width="2"/>`,
  eng3T(425, 176, 'interested', 10.5, c31.ink, 'middle', '700'),
  eng3T(425, 234, 'in', 10.5, c31.orange, 'middle', '700'),
  eng3Dot(502, 212, 3, c31.orange), eng3Dot(558, 212, 3, c31.orange),
  `<path d="M 502 212 A 28 28 0 0 1 558 212" fill="none" stroke="${c31.orange}" stroke-width="2"/>`,
  eng3T(530, 176, 'angry', 10.5, c31.ink, 'middle', '700'),
  eng3T(530, 234, 'with', 10.5, c31.orange, 'middle', '700'),
  eng3Dot(607, 212, 3, c31.orange), eng3Dot(663, 212, 3, c31.orange),
  `<path d="M 607 212 A 28 28 0 0 1 663 212" fill="none" stroke="${c31.orange}" stroke-width="2"/>`,
  eng3T(635, 176, 'different', 10.5, c31.ink, 'middle', '700'),
  eng3T(635, 234, 'from', 10.5, c31.orange, 'middle', '700'),
  eng3T(360, 256, 'learned as whole units \u2014 the partner is fixed, so the pair is memorised, never rebuilt', 9.5, c31.ink),
])

const b34Zero: Block[] = [
  { kind: 'heading', text: 'The zero article\u2019s eight families' },
  { kind: 'para', text: 'One panel before the families, to retire the a-an question for good. The panel below pins the six hard words as a set: hour, honest man and MBA ride an because their first sounds are vowels \u2014 ow, o, em; university, European trip and one-rupee coin ride a because their first sounds are consonants \u2014 the yoo glide and the w. Notice what the panel does NOT say: it never asks what letter comes first. The letter decides nothing; English has been misspelling its own sounds for a thousand years, and the ear is the only referee. Drill the six aloud tonight and the a-an half of the wheel closes forever.' },
  { kind: 'figure', caption: 'The sound panel \u2014 six pinned words sorted under an and a by their first sounds, the letter ruled out loud and clear', svg: svgSoundPanel },
  { kind: 'para', text: 'Now the strangest cell of the four \u2014 the article that is not there. English speaks whole forests of nouns with no article at all, and the silence is lawful, not lazy. The eight families in the table cover almost every zero you will ever need, and they read as one shape: in every family the noun is either uncountable, or plural-and-general, or bent toward its PURPOSE \u2014 and in each case the noun is a concept, not one particular thing you and your listener have picked out of the world.' },
  { kind: 'table', head: ['family', 'the noun is', 'hear it'], rows: [
    ['uncountables in general', 'a mass, not pieces', 'Sugar dissolves in warm milk.'],
    ['plural generics', 'all of them, any of them', 'Monsoons arrive late in Kerala.'],
    ['meals', 'the daily ritual, not one feast', 'We talk after dinner.'],
    ['languages', 'the language as a whole', 'Telugu has a film industry of its own.'],
    ['sports', 'the game as a whole', 'She plays hockey for her college.'],
    ['bed, school, church (purpose)', 'the place as a purpose', 'He is still in school.'],
    ['most streets', 'the street as an address', 'We live on MG Road.'],
    ['most countries', 'the country as a whole', 'They shifted to Canada last spring.'],
  ], caption: 'The eight zero-article families \u2014 concept, not a picked-out thing' },
  { kind: 'para', text: 'The purpose sense deserves its own paragraph, because it is the family Indian English bends most often. He is in school means he studies there \u2014 school as a purpose; he is in THE school means he is physically inside the building \u2014 school as a structure. Same word, two cells, and the article is the switch between them. The test is always the same: are you describing the noun\u2019s purpose or its location? Purpose takes zero; a particular building takes the. Once the ear owns this switch, half of the the-errors in everyday speech simply stop being made.' },
  { kind: 'para', text: 'The zero article is also the note-writer\u2019s friend, which is why it feels so natural to Indian English \u2014 the languages around us run the same silence. Recipes whisper Add sugar, stir once. Signboards state School ahead, Temple road. Timetables print Train departs at six. In every case the noun is a concept doing its job, not one picked-out thing, and the lawful silence is what makes the note fast. The register law stays the same as the headline law: the drop belongs to the telegraphic register; the moment you write a full sentence, the wheel pays in full again. Hear the difference in your own week and the eight families stop being a list and become an instinct.' },
  { kind: 'callout', tone: 'warn', title: 'The hospital sentence, read kindly', text: 'The market sentence where Indian English and British English differ kindly: Indian English says he is in hospital \u2014 purpose, zero article \u2014 and so does British English, while American English adds the. Neither is an error; they are dialects of the same law. What IS an error everywhere is the sugar is cheap today when you mean sugar in general \u2014 the zero article, not the.' },
]

const b34The: Block[] = [
  { kind: 'heading', text: 'The-the\u2019s seven families' },
  { kind: 'para', text: 'the is the smallest word with the biggest job: it points. It tells the listener you are already inside the circle of what is being discussed. The seven families below are the lawful circles. Already-known reference is the family the mention rhythm built (the snake, the parcel). Uniques are the family of exactly one: the sun, the moon, the sky \u2014 there is only one, so the listener need not ask which. Superlatives and ordinals are circles with exactly one member: the best, the tallest, the first, the twenty-first \u2014 one of a kind, so the arrives even at first mention.' },
  { kind: 'para', text: 'The geographic and cultural families complete the set. Rivers, seas and mountain ranges ride the: the Ganga, the Indian Ocean, the Himalayas \u2014 while single peaks famously stand bare (Mount Everest rides alone). Musical instruments ride the in the play sense: she plays the tabla \u2014 the instrument stands for the whole skill, not one drum among many. And the family plural \u2014 the Sharmas, the Kulkarnis \u2014 turns one household into a named tribe: the arrives because the listener can identify exactly which family is meant. Notice the pattern across all seven: the appears wherever the listener can, in principle, answer WHICH ONE.' },
  { kind: 'table', head: ['family', 'why the fits', 'hear it'], rows: [
    ['already-known reference', 'you both know which one', 'The parcel had no sender name.'],
    ['uniques', 'only one exists', 'The sun rose over the ghats.'],
    ['superlatives', 'exactly one member', 'This is the best filter coffee in town.'],
    ['ordinals', 'exactly one position', 'She finished the first lap strong.'],
    ['rivers, seas, ranges', 'one named body', 'The Ganga swells every monsoon.'],
    ['musical instruments', 'the skill, not one box', 'He plays the tabla at weddings.'],
    ['the + family plural', 'one identifiable household', 'The Sharmas host every Diwali.'],
  ], caption: 'The seven the-families \u2014 the appears where WHICH ONE has an answer' },
  { kind: 'para', text: 'Two boundary notes keep the seven honest. First, the famous exceptions are few and learnable: most countries take zero (India grows) but the named-united ones take the (the United States, the United Kingdom); most streets take zero but seas take the; Mount Everest stands bare while the Himalayas do not. Second, the superlative and ordinal families are the ones exams drill hardest \u2014 error-spotting lives here \u2014 because the wrong cell looks almost right: a best friend is a real phrase with a different meaning, but the best score in the class has exactly one referent, and the paper knows it.' },
  { kind: 'para', text: 'One wider census turns the boundary into a habit, because geography prepositions and articles travel in packs. Seas, rivers, ocean currents and mountain ranges ride the (the Bay of Bengal, the Krishna, the Western Ghats); single lakes and single peaks mostly stand bare (Dal Lake, Mount Abu); deserts ride the (the Thar); islands usually stand bare (Sri Lanka, Madagascar) but island groups ride the (the Andamans, the Lakshadwigs). Read the pairs aloud and the pattern behind the pattern shows itself: the rides on named uniques with a shared cultural story, while bare nouns are named points. Two weeks of hearing these pairs in travel talk and the census runs itself.' },
  { kind: 'callout', tone: 'exam', title: 'Where the error-spotting lives', text: 'Exam law: superlatives and ordinals ALWAYS pull the \u2014 the best, the first, the last. Error-spotting items hide the slip in exactly two places: the dropped the before a superlative (He is best boy in class) and the smuggled the before a generic (The man is mortal). Repair both and the family is yours.' },
]

const b34Towers: Block[] = [
  { kind: 'heading', text: 'The preposition\u2019s twin towers' },
  { kind: 'para', text: 'Prepositions are the joints of a sentence \u2014 small, load-bearing, and impossible to fake. Three of them, in, on and at, each serve two masters at once: time and place. The towers in the figure stack all three by shrinkage. The time tower: in holds the largest span \u2014 months, years, centuries; on holds the middle \u2014 days and dates; at holds the point \u2014 clock times. The place tower: in holds the largest area \u2014 enclosed spaces, whole cities, countries; on holds surfaces and lines; at holds the exact point \u2014 the door, the bus stop, the traffic signal. One ladder, two rooms: learn the shape once and both towers climb in the same order, from the widest span down to the sharpest point.' },
  { kind: 'figure', caption: 'The twin towers \u2014 in, on, at stacked by shrinking span in time and shrinking area in place, with example phrases on every tier', svg: svgTwinTowers },
  { kind: 'para', text: 'One honesty note keeps the towers from lying to you: the SENSE of the noun picks the tier, and the pairs you will actually confuse are pairs of different senses, not different sizes. in bed means asleep \u2014 the purpose sense; on the bed means the book is lying on its surface. at the table means seated to eat; beside the table means standing near it. in school means studying; in the school means inside the building. When a sentence feels wrong, ask which SENSE you intend, then let the sense pick the tier \u2014 this single question repairs more preposition errors than any table ever printed.' },
  { kind: 'para', text: 'Beyond the towers, prepositions are chosen by partnership, not by logic \u2014 and the partnerships are fixed. The register in the figure carries twelve: six verb partnerships (depend on, believe in, wait for, listen to, agree with, apologise for) and six adjective partnerships (afraid of, good at, proud of, interested in, angry with, different from). Nothing governs which partner a verb takes; English simply hired these pairs long ago and never re-advertises the post. So the method is the memorist\u2019s method: learn each pair as ONE unit \u2014 depend-on, not depend-plus-something \u2014 and drill them in sentences until the partner arrives before you finish the thought.' },
  { kind: 'figure', caption: 'The collocation register \u2014 six verb partnerships and six adjective partnerships, each pair joined as one fixed unit', svg: svgCollocations },
  { kind: 'para', text: 'One sentence shows both towers working in a single breath: The results meeting is at 4 pm on Saturday in the hall on the third floor at the far end. Read it aloud and count the landings \u2014 at 4 pm (a clock time), on Saturday (a day), in the hall (an enclosed space), on the third floor (a line of levels), at the far end (a point). Five prepositions, five lawful tiers, two towers crossed without a stumble. This is what an earned preposition chain feels like: no tier was guessed, each phrase was span-tested in under a second. Write one such sentence about your own week tonight \u2014 five phrases, two towers \u2014 and read it aloud; the ear that hears a wrong tier in this sentence is the same ear that will keep it right forever.' },
]

const b34Slips: Block[] = [
  { kind: 'heading', text: 'The slip census \u2014 six repairs, named with affection' },
  { kind: 'para', text: 'The six slips below are the most common article-and-preposition errors in Indian English, and this lesson treats them with the respect they deserve: they are not carelessness, and they are not random. Each one is a SYSTEM slip \u2014 the mother tongue\u2019s own map writing itself over English\u2019s map, a process linguists call L1 transfer. Hindi and Kannada and Tamil structure these sentences differently, so the English learner\u2019s hand reaches for the home pattern: discuss about mirrors a verb-plus-postposition habit, in Monday mirrors the day-words sitting inside one broad time word, the man is mortal mirrors a generic built with a definite. Name the system and the slip loses its shame; drill the repair and the system rewrites itself.' },
  { kind: 'table', head: ['the slip', 'the repair', 'why'], rows: [
    ['discuss about the plan', 'discuss the plan', 'discuss takes NO about'],
    ['enter into the room', 'enter the room', 'enter takes NO into'],
    ['married with her', 'married to her', 'married pairs with to'],
    ['depend of the weather', 'depend on the weather', 'the collocation register pins on'],
    ['in Monday', 'on Monday', 'days ride on'],
    ['the man is mortal', 'Man is mortal', 'generics take the zero article'],
  ], caption: 'The six system slips \u2014 each a transfer from the mother tongue\u2019s map, each lawfully repaired' },
  { kind: 'para', text: 'A note of affection before the drills, because the slip census is where learners quit and this book refuses to let them. These six lines survive years of schooling precisely because nobody names them as systems \u2014 they get corrected one by one, silently, and the learner hears only an endless drone of no, not like that. So do it differently: catch ONE slip per day in your own speech, write it in the ch.2 error log with its repair, and say the corrected line aloud three times. Six honest days retire the census. The slips are not your failures; they are the fingerprints of two grammars negotiating \u2014 and the negotiation always ends in fluency.' },
  { kind: 'para', text: 'The three-day drill that makes the census stick, in case six days feels long. Day one, HEAR: read the six repairs aloud with their slips \u2014 discuss about the plan, discuss the plan \u2014 until the lawful line sounds physically heavier, the way a correct chord sounds fuller. Day two, CATCH: hunt one live slip in your own speech or chat, and log it with its repair in the tracker; catching your own slip is worth five caught in a workbook. Day three, TEACH: explain one slip to a friend, a sibling or a mirror as a SYSTEM \u2014 not a scolding \u2014 and you will hear your own understanding click into place. Three days, one census retired; the method is the book\u2019s oldest one: evidence on dates.' },
]

const b34Terms: Block = { kind: 'terms', items: [
  { term: 'article', def: 'the small pointing word before a noun \u2014 a, an, the \u2014 or its lawful absence, the zero article; four cells, one decision per noun.' },
  { term: 'zero article', def: 'no word at all, and a lawful cell: uncountables in general, plural generics, meals, languages, sports, purpose places, most streets, most countries.' },
  { term: 'the sound law', def: 'an before a vowel SOUND, a before a consonant SOUND \u2014 the ear decides and the letter decides nothing: an hour, an honest man, an MBA; a university, a European trip, a one-rupee coin.' },
  { term: 'first/second mention', def: 'the storytelling handoff \u2014 a introduces a noun new to the listener, the keeps track of it from the second mention on.' },
  { term: 'countability', def: 'the wheel\u2019s first question: can you count it? jars yes, spices no \u2014 the answer opens or closes the article cells.' },
  { term: 'the time tower', def: 'in over on over at by shrinking span: months and years, then days and dates, then clock times.' },
  { term: 'the place tower', def: 'in over on over at by shrinking area: enclosed spaces and large areas, then surfaces and lines, then points.' },
  { term: 'collocation', def: 'a fixed word partnership \u2014 depend on, good at \u2014 learned as one unit and never rebuilt word by word.' },
  { term: 'L1 transfer', def: 'the mother tongue\u2019s map writing itself over the new language \u2014 the honest name for the six system slips, corrected with affection.' },
] }

const b34Formula: Block[] = [
  { kind: 'formula', name: 'The sound law', latex: 'vowel\\ sound \\rightarrow an', note: 'the ear, not the eye \u2014 an hour, an honest man, an MBA; a university, a European trip, a one-rupee coin.' },
  { kind: 'formula', name: 'The mention rhythm', latex: 'first:\\ a,\\ second:\\ the', note: 'a introduces the story noun, the keeps track of it ever after.' },
  { kind: 'formula', name: 'The time tower', latex: 'in > on > at (time\\ span)', note: 'months and years, then days and dates, then clock times \u2014 the span shrinks, the word steps down.' },
  { kind: 'formula', name: 'The place tower', latex: 'in > on > at (place\\ area)', note: 'enclosed spaces and areas, then surfaces and lines, then points \u2014 the area shrinks, the word steps down.' },
]

const b34Quiz: Block = { kind: 'quiz', title: 'The small words \u2014 five checks', items: [
  { q: 'She has ___ MBA from a Pune institute.', options: ['an \u2014 the first sound is the vowel em', 'a \u2014 M is a consonant letter', 'the \u2014 degrees always take the', 'no article \u2014 abbreviations take zero'], answer: 0, explain: 'The sound law reads the first SOUND, not the letter: M sounds like em, a vowel, so an rides. The letter M being a consonant on paper is exactly the trap the panel drills; and degrees are not a the-family, so the other three cells all fail.' },
  { q: 'A snake slid into the garden this morning. By evening, ___ was gone.', options: ['a snake \u2014 repeating the first mention', 'one snake \u2014 counting needs a number word', 'the snake \u2014 the second mention rides the', 'snake \u2014 generics take the zero article'], answer: 2, explain: 'The mention rhythm: a introduces the story noun at first mention, the keeps track from the second mention on. By evening the listener knows exactly which snake \u2014 the already-known family \u2014 so the, and only the, is lawful here.' },
  { q: 'Which sentence is lawful exactly as written?', options: ['The man is mortal.', 'She goes to the bed at ten.', 'The honesty is the best policy.', 'Man is mortal.'], answer: 3, explain: 'Man is mortal builds the generic with the zero article \u2014 the sixth pinned slip, repaired. The man is mortal smuggles a definite before a generic; in the bed breaks the purpose sense; and honesty as a general quality takes zero even when the sentence praises it.' },
  { q: 'The results meeting is ___ 4 pm ___ Saturday.', options: ['in 4 pm in Saturday', 'at 4 pm on Saturday', 'on 4 pm at Saturday', 'at 4 pm in Saturday'], answer: 1, explain: 'The time tower places clock times on at (4 pm) and days on on (Saturday); in holds months and years and never reaches either tier. Read the ladder bottom-up \u2014 span shrinks, word steps down \u2014 and the pair lands in one pass.' },
  { q: 'The whole village ___ the monsoon for its water.', options: ['depends on', 'depends of', 'depends from', 'depends at'], answer: 0, explain: 'The collocation register fixes the verb partnership: depend rides on \u2014 depend of is the fourth pinned slip, and from and at are partners English never hired. Learned as the one unit depend-on, the pair arrives whole and the sentence stands.' },
] }

/* solution figures — S1 the article picker flow, S2 the slip board, S3 the tower placement */
const svgPickerFlow = eng3Svg(700, 320, 'The article picker flowchart: from the noun, ask countable; if no ask general or specific to land on the zero article or the; if yes ask known already, and if yes land on the, if no ask first sound vowel to land on an or a', [
  eng3Box(10, 10, 680, 300, c31.paper, c31.teal, 12),
  eng3T(350, 30, 'THE ARTICLE PICKER \u2014 FOUR QUESTIONS, FOUR LANDING PADS', 12.5, c31.tealInk, 'middle', '700'),
  eng3Box(260, 42, 180, 26, c31.white, c31.teal, 6),
  eng3T(350, 59, 'the noun in your sentence', 10, c31.ink),
  eng3Line(350, 68, 350, 86, c31.teal, 2), eng4Tri(350, 90, 'down', c31.teal),
  `<polygon points="350,92 430,114 350,136 270,114" fill="${c31.panel}" stroke="${c31.teal}" stroke-width="2"/>`,
  eng3T(350, 118, 'countable?', 10, c31.ink, 'middle', '700'),
  eng3Line(270, 114, 160, 114, c31.teal, 2), eng3Line(160, 114, 160, 142, c31.teal, 2), eng4Tri(160, 146, 'down', c31.teal),
  eng3T(215, 106, 'no', 9.5, c31.tealInk),
  `<polygon points="160,146 240,168 160,190 80,168" fill="${c31.panel}" stroke="${c31.teal}" stroke-width="2"/>`,
  eng3T(160, 164, 'general or', 10, c31.ink, 'middle', '700'),
  eng3T(160, 178, 'specific?', 10, c31.ink, 'middle', '700'),
  eng3Line(430, 114, 520, 114, c31.teal, 2), eng3Line(520, 114, 520, 142, c31.teal, 2), eng4Tri(520, 146, 'down', c31.teal),
  eng3T(475, 106, 'yes', 9.5, c31.tealInk),
  `<polygon points="520,146 600,168 520,190 440,168" fill="${c31.panel}" stroke="${c31.teal}" stroke-width="2"/>`,
  eng3T(520, 164, 'known', 10, c31.ink, 'middle', '700'),
  eng3T(520, 178, 'already?', 10, c31.ink, 'middle', '700'),
  eng3Line(160, 190, 160, 224, c31.teal, 2), eng4Tri(160, 226, 'down', c31.teal),
  eng3T(196, 212, 'general', 9.5, c31.tealInk),
  eng3Box(95, 228, 130, 28, c31.white, c31.mid, 6),
  eng3T(160, 246, 'ZERO ARTICLE', 10.5, c31.ink, 'middle', '700'),
  eng3Line(240, 168, 310, 168, c31.orange, 2), eng3Line(310, 168, 310, 226, c31.orange, 2), eng4Tri(310, 228, 'down', c31.orange),
  eng3T(275, 160, 'specific', 9.5, c31.orange),
  eng3Box(250, 228, 124, 28, c31.white, c31.orange, 6),
  eng3T(310, 246, 'THE', 10.5, c31.ink, 'middle', '700'),
  eng3Line(440, 168, 365, 168, c31.orange, 2), eng3Line(365, 168, 365, 226, c31.orange, 2), eng4Tri(365, 228, 'down', c31.orange),
  eng3T(405, 160, 'yes', 9.5, c31.orange),
  eng3Line(520, 190, 520, 222, c31.teal, 2), eng4Tri(520, 224, 'down', c31.teal),
  eng3T(528, 208, 'no \u2014 brand new', 9.5, c31.tealInk, 'start'),
  `<polygon points="520,224 600,246 520,268 440,246" fill="${c31.panel}" stroke="${c31.amber}" stroke-width="2"/>`,
  eng3T(520, 242, 'first sound', 10, c31.ink, 'middle', '700'),
  eng3T(520, 256, 'vowel?', 10, c31.ink, 'middle', '700'),
  eng3Line(440, 246, 395, 246, c31.amber, 2), eng3Line(395, 246, 395, 266, c31.amber, 2), eng4Tri(395, 268, 'down', c31.amber),
  eng3T(415, 240, 'yes', 9.5, c31.amber),
  eng3Box(350, 270, 90, 26, c31.white, c31.teal, 6),
  eng3T(395, 287, 'an', 11, c31.ink, 'middle', '700'),
  eng3Line(600, 246, 645, 246, c31.amber, 2), eng3Line(645, 246, 645, 266, c31.amber, 2), eng4Tri(645, 268, 'down', c31.amber),
  eng3T(625, 240, 'no', 9.5, c31.amber),
  eng3Box(595, 270, 90, 26, c31.white, c31.amber, 6),
  eng3T(645, 287, 'a', 11, c31.ink, 'middle', '700'),
])

const svgSlipBoard = eng3Svg(760, 280, 'The slip board: six rows pairing a common slip with its lawful repair, from discuss about the plan to Man is mortal, each slip ringed red and each repaired line ringed dark', [
  eng3Box(10, 10, 740, 260, c31.paper, c31.teal, 12),
  eng3T(380, 30, 'THE SLIP BOARD \u2014 SIX SYSTEM SLIPS, SIX LAWFUL REPAIRS', 12.5, c31.tealInk, 'middle', '700'),
  eng3Box(40, 46, 320, 28, c31.white, c31.red, 6), eng3T(200, 64, 'discuss about the plan', 10, c31.ink),
  eng3Line(365, 60, 408, 60, c31.mid, 2), eng4Tri(410, 60, 'right', c31.mid),
  eng3Box(415, 46, 305, 28, c31.white, c31.tealInk, 6), eng3T(567, 64, 'discuss the plan \u2014 discuss takes NO about', 10, c31.ink),
  eng3Box(40, 80, 320, 28, c31.white, c31.red, 6), eng3T(200, 98, 'enter into the room', 10, c31.ink),
  eng3Line(365, 94, 408, 94, c31.mid, 2), eng4Tri(410, 94, 'right', c31.mid),
  eng3Box(415, 80, 305, 28, c31.white, c31.tealInk, 6), eng3T(567, 98, 'enter the room \u2014 enter takes NO into', 10, c31.ink),
  eng3Box(40, 114, 320, 28, c31.white, c31.red, 6), eng3T(200, 132, 'married with her', 10, c31.ink),
  eng3Line(365, 128, 408, 128, c31.mid, 2), eng4Tri(410, 128, 'right', c31.mid),
  eng3Box(415, 114, 305, 28, c31.white, c31.tealInk, 6), eng3T(567, 132, 'married to her \u2014 to is the bond-word', 10, c31.ink),
  eng3Box(40, 148, 320, 28, c31.white, c31.red, 6), eng3T(200, 166, 'depend of the weather', 10, c31.ink),
  eng3Line(365, 162, 408, 162, c31.mid, 2), eng4Tri(410, 162, 'right', c31.mid),
  eng3Box(415, 148, 305, 28, c31.white, c31.tealInk, 6), eng3T(567, 166, 'depend on the weather', 10, c31.ink),
  eng3Box(40, 182, 320, 28, c31.white, c31.red, 6), eng3T(200, 200, 'in Monday', 10, c31.ink),
  eng3Line(365, 196, 408, 196, c31.mid, 2), eng4Tri(410, 196, 'right', c31.mid),
  eng3Box(415, 182, 305, 28, c31.white, c31.tealInk, 6), eng3T(567, 200, 'on Monday \u2014 days ride on', 10, c31.ink),
  eng3Box(40, 216, 320, 28, c31.white, c31.red, 6), eng3T(200, 234, 'the man is mortal', 10, c31.ink),
  eng3Line(365, 230, 408, 230, c31.mid, 2), eng4Tri(410, 230, 'right', c31.mid),
  eng3Box(415, 216, 305, 28, c31.white, c31.tealInk, 6), eng3T(567, 234, 'Man is mortal \u2014 generics take zero', 10, c31.ink),
  eng3T(380, 260, 'system slips from the mother tongue\u2019s map (L1 transfer) \u2014 corrected with affection, drilled with method', 9.5, c31.ink),
])

const svgTowerPlace = eng3Svg(740, 260, 'Six time phrases dropped onto their tiers: at dawn and at noon on the clock-times tier, on Friday and on 15 August on the days tier, in December and in 2027 on the months tier, the span of each phrase picking its tier', [
  eng3Box(10, 10, 720, 240, c31.paper, c31.teal, 12),
  eng3T(370, 30, 'SIX TIME PHRASES PLACED \u2014 THE SPAN PICKS THE TIER', 12.5, c31.tealInk, 'middle', '700'),
  eng3Box(120, 48, 480, 52, c31.white, c31.amber, 6),
  eng3T(85, 72, 'AT', 13, c31.ink, 'middle', '700'),
  eng3T(85, 88, 'clock times', 9.5, c31.tealInk),
  eng3Box(145, 59, 130, 30, c31.panel, c31.amber, 6), eng3T(210, 78, 'at dawn', 10.5, c31.ink),
  eng3Box(295, 59, 130, 30, c31.panel, c31.amber, 6), eng3T(360, 78, 'at noon', 10.5, c31.ink),
  eng3Box(120, 112, 480, 52, c31.white, c31.green, 6),
  eng3T(85, 136, 'ON', 13, c31.ink, 'middle', '700'),
  eng3T(85, 152, 'days, dates', 9.5, c31.tealInk),
  eng3Box(145, 123, 130, 30, c31.panel, c31.green, 6), eng3T(210, 142, 'on Friday', 10.5, c31.ink),
  eng3Box(295, 123, 150, 30, c31.panel, c31.green, 6), eng3T(370, 142, 'on 15 August', 10.5, c31.ink),
  eng3Box(120, 176, 480, 52, c31.white, c31.teal, 6),
  eng3T(85, 200, 'IN', 13, c31.ink, 'middle', '700'),
  eng3T(85, 216, 'months, years', 9.5, c31.tealInk),
  eng3Box(165, 187, 140, 30, c31.panel, c31.teal, 6), eng3T(235, 206, 'in December', 10.5, c31.ink),
  eng3Box(325, 187, 120, 30, c31.panel, c31.teal, 6), eng3T(385, 206, 'in 2027', 10.5, c31.ink),
  eng3T(370, 238, 'shrink the span from century to clock and in walks down to on, then to at', 9.5, c31.ink),
])

const b34Ex: Block = { kind: 'exercises', title: 'The small words \u2014 fifteen questions', sets: [
  { level: 'L1', questions: [
    { q: 'Walk the picker aloud: choose the article for each and say which question decided it \u2014 (a) ___ umbrella (b) ___ university (c) ___ hour (d) ___ one-rupee coin.',
      solution: ['Sol. \u2014 The picker runs one noun at a time: countable? known? which sound?', 'Now, \u2014 (a) an umbrella: countable, first mention, first sound a vowel \u2192 an.', 'Then, \u2014 (b) a university: countable, first mention, but the u sounds like yoo \u2192 consonant \u2192 a.', 'So, \u2014 (c) an hour: the h sleeps, a vowel leads \u2192 an; (d) a one-rupee coin: one opens with w \u2192 a.', 'Hence, \u2014 four spins of the wheel, four earned cells, zero guesses.',
        'And the ear test \u2014 say each phrase aloud once more; the article that feels natural IS the one whose sound law runs clean.'],
      answer: 'an, a, an, a',
      figures: [{ svg: svgPickerFlow, caption: 'The picker flow \u2014 the walk each of the four nouns takes' }] },
    { q: 'First or second mention? Fill and name the engine: A courier delivered ___ parcel at noon. ___ parcel had no sender name.',
      solution: ['Sol. \u2014 The mention rhythm runs the story: a introduces, the keeps track.', 'Now, \u2014 first sentence: the parcel is new to the listener \u2192 a parcel.', 'Then, \u2014 second sentence: exactly one parcel is in the story now \u2192 The parcel.', 'So, \u2014 the handoff is the whole engine; no rule about couriers is needed.', 'Hence, \u2014 a parcel ... The parcel \u2014 the chain of who-knows-what stays unbroken.'],
      answer: 'a parcel; The parcel (the second mention rides the)' },
    { q: 'Zero or the? Choose and defend: (a) ___ sugar is cheap today. (b) ___ sugar you bought yesterday is finished.',
      solution: ['Sol. \u2014 Ask the wheel: is this sugar-in-general or a picked-out sugar?', 'Now, \u2014 (a) a general truth about the commodity \u2192 zero: Sugar is cheap today.', 'Then, \u2014 (b) you both know WHICH sugar \u2192 the: The sugar you bought yesterday.', 'So, \u2014 same word, two cells, and the listener\u2019s knowledge picks.', 'Hence, \u2014 zero for the concept, the for the identified thing.'],
      answer: 'zero (Sugar is cheap); the (The sugar you bought)' },
  ] },
  { level: 'L2', questions: [
    { q: 'Correct or not? Repair the unlawful ones: (a) She goes to the school every day (as a student). (b) He is in the bed. (c) The honesty is the best policy.',
      solution: ['Sol. \u2014 Test each noun against the purpose sense and the generic law.', 'Now, \u2014 (a) student-purpose \u2192 zero: She goes to school every day.', 'Then, \u2014 (b) asleep is the purpose sense \u2192 He is in bed.', 'So, \u2014 (c) honesty as a general quality takes zero: Honesty is the best policy \u2014 and note the best still rides the (superlative family).', 'Hence, \u2014 purpose takes zero, generics take zero, superlatives keep the.'],
      answer: '(a) goes to school; (b) in bed; (c) Honesty is the best policy' },
    { q: 'Fill the towers: (a) The train leaves ___ 6:40. (b) We met ___ Monday. (c) She was born ___ 2009 ___ March.',
      solution: ['Sol. \u2014 Span-test each time word: clock, day, month, year.', 'Now, \u2014 (a) 6:40 is a clock time \u2192 at 6:40.', 'Then, \u2014 (b) Monday is a day \u2192 on Monday.', 'So, \u2014 (c) 2009 is a year \u2192 in 2009; March is a month \u2192 in March.', 'Hence, \u2014 at, on, in, in \u2014 the ladder read straight down.'],
      answer: 'at; on; in 2009, in March' },
    { q: 'Match the partner without hesitating: believe ___, depend ___, wait ___, listen ___, agree ___, apologise ___.',
      solution: ['Sol. \u2014 The register\u2019s six verb partnerships, recalled as whole units.', 'Now, \u2014 believe in, depend on, wait for.', 'Then, \u2014 listen to, agree with, apologise for.', 'So, \u2014 six pairs, no logic required \u2014 the pairs were hired, not derived.', 'Hence, \u2014 say each aloud as one word-hyphen-word until it arrives whole.'],
      answer: 'in, on, for, to, with, for' },
  ] },
  { level: 'L3', questions: [
    { q: 'The slip board: diagnose and repair each \u2014 (a) discuss about the plan (b) enter into the room (c) married with her \u2014 and name the system each slip serves.',
      solution: ['Sol. \u2014 Each is an L1 transfer, not a typo \u2014 name the system, then repair.', 'Now, \u2014 (a) discuss takes NO about: discuss the plan.', 'Then, \u2014 (b) enter takes NO into: enter the room.', 'So, \u2014 (c) married pairs with to: married to her \u2014 with is the company-word, to is the bond-word.', 'Hence, \u2014 three verbs that hire no preposition or a different one \u2014 the register, not the mother tongue, decides.'],
      answer: 'discuss the plan; enter the room; married to her',
      figures: [{ svg: svgSlipBoard, caption: 'The slip board \u2014 all six slips and their lawful repairs side by side' }] },
    { q: 'Spot the slip and name its family: an essay opens The man is mortal and later prints He goes to the temple on Sundays \u2014 which line is lawful, which slips, and why?',
      solution: ['Sol. \u2014 Ask the wheel of each noun phrase: generic or identified?', 'Now, \u2014 the man is mortal smuggles a definite before a generic \u2192 slip; Man is mortal is the lawful generic (zero family).', 'Then, \u2014 the temple is lawful: a specific temple both speakers know \u2014 the already-known family.', 'So, \u2014 Sundays rides on (the days tier) \u2014 the second line is fully lawful.', 'Hence, \u2014 one generic slip in line one; line two stands as written.'],
      answer: 'the man is mortal slips (generics take zero); He goes to the temple on Sundays is lawful' },
    { q: 'Two towers, one walk: place each \u2014 (a) The keys are ___ the table. (b) Meet me ___ the station entrance. (c) The match was ___ Sunday ___ 5 pm ___ the evening.',
      solution: ['Sol. \u2014 Place tower for places, time tower for times; the sense picks the tier.', 'Now, \u2014 (a) the table\u2019s top is a surface \u2192 on the table.', 'Then, \u2014 (b) the entrance is a point \u2192 at the station entrance.', 'So, \u2014 (c) Sunday rides on; 5 pm is a clock time \u2192 at; in the evening is a broad span \u2192 in.', 'Hence, \u2014 on, at, then on-at-in: two towers, one walk, five tiers hit.'],
      answer: 'on the table; at the station entrance; on Sunday, at 5 pm, in the evening' },
  ] },
  { level: 'L4', questions: [
    { q: 'The exam line: choose the lawful sentence and defend it: (a) She plays the tabla well. (b) She plays tabla well. (c) She plays a tabla well.',
      solution: ['Sol. \u2014 Musical instruments ride the in the play sense \u2014 the skill, not one box.', 'Now, \u2014 (a) is lawful: plays the tabla \u2014 the instrument stands for the whole skill.', 'Then, \u2014 (b) is the common spoken shortcut; the standard written register adds the.', 'So, \u2014 (c) is unlawful: a tabla counts boxes, and counting is not the play-sense reading.', 'Hence, \u2014 the family law beats habit in the exam register: plays the tabla.'],
      answer: '(a) She plays the tabla well' },
    { q: 'Rewrite with every cell earned: I waited for the bus for an hour. Bus was late. \u2014 and explain each article decision in your rewrite.',
      solution: ['Sol. \u2014 The rewrite: I waited for the bus for an hour. The bus was late.', 'Now, \u2014 the bus (first sentence): you and the listener both know WHICH bus \u2192 the (already-known).', 'Then, \u2014 an hour: countable span, first mention, vowel sound \u2192 an.', 'So, \u2014 second sentence: the bus again \u2192 the (second mention). Bus was late drops the chain and reads telegraphic.', 'Hence, \u2014 three decisions, all three cells earned: the, an, the.'],
      answer: 'I waited for the bus for an hour. The bus was late.' },
  ] },
  { level: 'L5', questions: [
    { q: 'Tower placement: drop each onto its tier and read the ladder \u2014 at dawn, at noon, on Friday, on 15 August, in December, in 2027.',
      solution: ['Sol. \u2014 Span-test each phrase, then let it land on its tier.', 'Now, \u2014 clock points: at dawn, at noon (the AT tier).', 'Then, \u2014 days: on Friday, on 15 August (the ON tier).', 'So, \u2014 spans: in December, in 2027 (the IN tier).', 'Hence, \u2014 two per tier, six placements, one ladder read from month down to clock.'],
      answer: 'at: dawn, noon; on: Friday, 15 August; in: December, 2027',
      figures: [{ svg: svgTowerPlace, caption: 'The tower placement \u2014 six phrases on their three tiers' }] },
    { q: 'Collocation census: a friend says I am not good in maths and I depend of my notes. Repair both partners and name the register each belongs to.',
      solution: ['Sol. \u2014 Two broken partnerships \u2014 one adjective register, one verb register.', 'Now, \u2014 good pairs with at \u2192 not good at maths (adjective + preposition).', 'Then, \u2014 depend pairs with on \u2192 depend on my notes (verb + preposition).', 'So, \u2014 in and of are unhired partners; the register, not logic, decides.', 'Hence, \u2014 two repairs, two registers named, one habit: memorise the pair whole.'],
      answer: 'good at maths (adjective register); depend on my notes (verb register)' },
  ] },
  { level: 'L6', questions: [
    { q: 'The essay: The smallest words carry the most fluency. Argue the claim from the four-cell wheel, the twin towers and the slip census, and close on what an examiner actually hears.',
      solution: ['Thesis \u2014 the article and the preposition are the smallest machines with the loudest signal: they are heard before any clause is parsed.', 'Ground one \u2014 the wheel: four cells, one decision per noun, and every skipped spin is audible as a broken who-knows-what chain.', 'Ground two \u2014 the towers: in-on-at by span and area; the wrong tier misplaces the listener in time or space, and the sentence loses its address.', 'Ground three \u2014 the slip census: six system slips, named with affection, show fluency is a negotiation between grammars, not a talent test.', 'The close \u2014 the examiner hears the small words FIRST: an earned the or a lawful zero signals a writer who decides rather than guesses, and that signal outranks any long word.',
        'And the method note \u2014 none of this arrived by reading; it arrived by spinning the wheel on real nouns and catching real slips on dates \u2014 the tracker discipline the whole book has kept since ch.2.'],
      answer: 'the smallest words signal decision over guessing \u2014 fluency is heard in a, an, the, zero, in, on and at first' },
    { q: 'Stage the craft: write a six-line market dialogue (a buyer and the spice-stall seller) in which one noun gets a, one gets an, one gets the, one takes the zero article, and one second mention returns with the \u2014 then label each decision.',
      solution: ['Sol. \u2014 The stage: two speakers, six lines, five cells earned.', 'Line one \u2014 Buyer: I need a jar of cardamom. (a: countable, first mention.)', 'Line two \u2014 Seller: an hour ago the last jar went; wait a moment. (an: vowel sound; the: the known jar.)', 'Line three \u2014 Buyer: The jar on the top shelf? I will take it. (the: already-known reference.)', 'Line four \u2014 Seller: Cardamom is dear this week \u2014 zero (uncountable, general); but this jar is fresh \u2014 the, second mention.', 'Hence, \u2014 five labelled decisions in four lines; the buyer walks off with the jar and the wheel fully spun.'],
      answer: 'a jar (first mention); an hour (vowel sound); the last jar and The jar (known); Cardamom (zero); the jar again (second mention)' },
  ] },
] }

const b34Close: Block[] = [
  { kind: 'para', text: 'The craft is owned when the small words stop being guesses. The wheel spins once per noun \u2014 countable? known? which sound? \u2014 and lands in a, an, the or a lawful zero; the towers place every time and every place by span and area; the register hands every verb and every adjective its fixed partner; and the six slips, caught one per day, rewrite the mother tongue\u2019s map without shame. Two seconds per decision, six days of slips, one week of listening \u2014 that is the whole price, and it is the cheapest fluency you will ever buy.' },
  { kind: 'para', text: 'A week of small-word drills, priced honestly, for the calendar. Monday: spin the wheel on ten nouns from your own kitchen and street \u2014 jars, dals, buses, temples \u2014 and write each landing with its question chain. Tuesday: the six sound-law words aloud, twice, then three new ones hunted from a newspaper. Wednesday: the towers on your own timetable \u2014 every commitment in your week dropped on its tier. Thursday: the twelve partnerships in twelve spoken sentences about real people. Friday: the slip hunt in one real chat, one catch logged. The weekend: one page of any book, every article decision marked and asked WHY. Twenty honest minutes a day, and the smallest words in English become the steadiest ones you own.' },
  { kind: 'para', text: 'Chapter 3 is now closed, and it closes as one machine. The register of the modals priced every ask and every guess; the conditional ladder walked every distance from reality; the reported-speech shift carried words across rooms while the tags echoed the invitation back; and this lesson tuned the smallest joints the whole machine runs on. Four seats, one grammar, zero secrets \u2014 the book\u2019s engine room is finished, and from here the chapters build on top of it rather than beneath it.' },
  { kind: 'para', text: 'One honest note and one bridge. The honest note: this chapter\u2019s planned fourth line once promised the relatives \u2014 the who-whom-which joinery of relative clauses \u2014 and that promise is DEFERRED, not buried: the joinery deserves a whole lesson of its own, and it will be taught in full when the book reaches it. The bridge: chapter 4 opens the vocabulary craft \u2014 the roots and affixes engine, the collocation habit widened from prepositions into whole phrases, and the spaced-repetition sail you already own doing the hauling. Bring the tracker, the log and this lesson\u2019s ear; the words are about to get bigger, and the smallest ones just made that possible.' },
]

export const lessonEng304: Lesson = {
  id: 'eng-article-preposition-craft',
  number: '3.4',
  title: 'The Articles and the Prepositions',
  concepts: ['the four cells', 'the sound law', 'first and second mention', 'the zero article', 'the the-families', 'the twin towers', 'collocation', 'L1 transfer'],
  objectives: [
    'Place any noun in its lawful article cell with the two-question wheel and the sound law',
    'Run the a-to-the mention rhythm so every story keeps its who-knows-what chain',
    'Name the eight zero families and the seven the families, with the purpose-sense switch',
    'Drop any time or place phrase on its tower tier by span and area',
    'Produce the twelve collocation partnerships as fixed units on demand',
    'Diagnose the six Indian slips as L1 transfer systems and repair each on sight',
  ],
  sources: ['murphy-egu-5e', 'swan-peu', 'cefr-coe-table3'],
  prerequisites: ['eng-reported-speech-tags'],
  blocks: [...b34Open, ...b34Cells, ...b34Zero, ...b34The, ...b34Towers, ...b34Slips, b34Terms, ...b34Formula, b34Quiz, b34Ex, ...b34Close],
}

export const chapter3: Chapter = {
  number: 3,
  slug: 'grammar-core-ii',
  title: 'The Grammar Core II',
  summary:
    'The engine\u2019s second shift: the modal\u2019s register (the can-could-may-might-must-shall-should-will-would census with the politeness and the probability scales); the conditional\u2019s ladder (the zero, first, second and third — the unreal\u2019s grammar priced honestly); the reported speech\u2019s shift (the backshift\u2019s rule and its honest exceptions); the question tag\u2019s craft and the inversion\u2019s moments; the article\u2019s deep craft (the a-an-the and the zero article\u2019s Indian difficulty priced with the method); the preposition\u2019s collocation register (the verb + preposition, the adjective + preposition families); and the relative clause\u2019s joinery.',
  status: 'complete',
  lessons: [lessonEng301, lessonEng302, lessonEng303, lessonEng304],
  plannedLessons: [],
}
